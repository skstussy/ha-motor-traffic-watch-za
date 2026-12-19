"""Build deterministic HA installation and repository archives from allowed paths."""

import hashlib
import json
import zipfile
from pathlib import Path


def archive_bytes(path):
    """Match Git's LF text files even after a Windows checkout or npm rebuild."""
    data = path.read_bytes()
    return data if path.suffix == ".png" else data.replace(b"\r\n", b"\n")


root = Path(__file__).resolve().parents[1]
domain = "motor_traffic_watch_za"
component = root / "custom_components" / domain
manifest = json.loads((component / "manifest.json").read_text())
version = manifest["version"]
assert manifest["domain"] == domain
assert f'VERSION = "{version}"' in (component / "const.py").read_text()
assert json.loads((component / "strings.json").read_text(encoding="utf8")) == json.loads(
    (component / "translations/en.json").read_text(encoding="utf8")
)
assert (component / "www/motor-traffic-watch-za.js").stat().st_size > 100000
assert (component / "brand/icon.png").is_file()
dist = root / "dist"
dist.mkdir(exist_ok=True)
files = [
    p
    for p in component.rglob("*")
    if p.is_file() and p.suffix in {".py", ".json", ".txt", ".js", ".png"}
]
extras = [
    root / name
    for name in (
        "README.md",
        "LICENSE",
        "pyproject.toml",
        "hacs.json",
        "package.json",
        "package-lock.json",
        ".gitignore",
        ".gitattributes",
    )
]
for folder in ("docs", "frontend", "tests", "tools", ".github"):
    extras.extend(
        p
        for p in (root / folder).rglob("*")
        if p.is_file()
        and p.suffix in {".py", ".md", ".png", ".mjs", ".svg", ".css", ".js", ".yml"}
    )
hashes = []
for suffix, items in [("", files), ("-source", files + extras)]:
    target = dist / f"ha-motor-traffic-watch-za-v{version}{suffix}.zip"
    with zipfile.ZipFile(target, "w") as archive:
        for p in sorted(items):
            key = p.relative_to(root).as_posix()
            archive.writestr(
                zipfile.ZipInfo(key), archive_bytes(p), compress_type=zipfile.ZIP_DEFLATED
            )
        if not suffix:
            archive.writestr(
                zipfile.ZipInfo(f"custom_components/{domain}/LICENSE"),
                archive_bytes(root / "LICENSE"),
            )
    with zipfile.ZipFile(target) as archive:
        assert archive.testzip() is None
        assert f"custom_components/{domain}/manifest.json" in archive.namelist()
    hashes.append(hashlib.sha256(target.read_bytes()).hexdigest() + "  " + target.name)
print(*hashes, sep="\n")
(dist / "SHA256SUMS.txt").write_text("\n".join(hashes) + "\n", encoding="utf8")
