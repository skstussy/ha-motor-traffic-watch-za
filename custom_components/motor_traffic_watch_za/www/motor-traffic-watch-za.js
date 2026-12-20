(()=>{var zs=Object.create;var Wn=Object.defineProperty;var Ss=Object.getOwnPropertyDescriptor;var Cs=Object.getOwnPropertyNames;var Es=Object.getPrototypeOf,As=Object.prototype.hasOwnProperty;var Os=(u,a)=>()=>(a||u((a={exports:{}}).exports,a),a.exports);var Zs=(u,a,r,l)=>{if(a&&typeof a=="object"||typeof a=="function")for(let c of Cs(a))!As.call(u,c)&&c!==r&&Wn(u,c,{get:()=>a[c],enumerable:!(l=Ss(a,c))||l.enumerable});return u};var Is=(u,a,r)=>(r=u!=null?zs(Es(u)):{},Zs(a||!u||!u.__esModule?Wn(r,"default",{value:u,enumerable:!0}):r,u));var jn=Os((Ce,qn)=>{(function(u,a){typeof Ce=="object"&&typeof qn<"u"?a(Ce):typeof define=="function"&&define.amd?define(["exports"],a):(u=typeof globalThis<"u"?globalThis:u||self,a(u.leaflet={}))})(Ce,(function(u){"use strict";var a="1.9.4";function r(t){var e,i,n,o;for(i=1,n=arguments.length;i<n;i++){o=arguments[i];for(e in o)t[e]=o[e]}return t}var l=Object.create||(function(){function t(){}return function(e){return t.prototype=e,new t}})();function c(t,e){var i=Array.prototype.slice;if(t.bind)return t.bind.apply(t,i.call(arguments,1));var n=i.call(arguments,2);return function(){return t.apply(e,n.length?n.concat(i.call(arguments)):arguments)}}var g=0;function f(t){return"_leaflet_id"in t||(t._leaflet_id=++g),t._leaflet_id}function _(t,e,i){var n,o,s,h;return h=function(){n=!1,o&&(s.apply(i,o),o=!1)},s=function(){n?o=arguments:(t.apply(i,arguments),setTimeout(h,e),n=!0)},s}function y(t,e,i){var n=e[1],o=e[0],s=n-o;return t===n&&i?t:((t-o)%s+s)%s+o}function m(){return!1}function S(t,e){if(e===!1)return t;var i=Math.pow(10,e===void 0?6:e);return Math.round(t*i)/i}function B(t){return t.trim?t.trim():t.replace(/^\s+|\s+$/g,"")}function E(t){return B(t).split(/\s+/)}function P(t,e){Object.prototype.hasOwnProperty.call(t,"options")||(t.options=t.options?l(t.options):{});for(var i in e)t.options[i]=e[i];return t.options}function D(t,e,i){var n=[];for(var o in t)n.push(encodeURIComponent(i?o.toUpperCase():o)+"="+encodeURIComponent(t[o]));return(!e||e.indexOf("?")===-1?"?":"&")+n.join("&")}var H=/\{ *([\w_ -]+) *\}/g;function at(t,e){return t.replace(H,function(i,n){var o=e[n];if(o===void 0)throw new Error("No value provided for variable "+i);return typeof o=="function"&&(o=o(e)),o})}var q=Array.isArray||function(t){return Object.prototype.toString.call(t)==="[object Array]"};function Mt(t,e){for(var i=0;i<t.length;i++)if(t[i]===e)return i;return-1}var ue="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";function Ne(t){return window["webkit"+t]||window["moz"+t]||window["ms"+t]}var zi=0;function Si(t){var e=+new Date,i=Math.max(0,16-(e-zi));return zi=e+i,window.setTimeout(t,i)}var De=window.requestAnimationFrame||Ne("RequestAnimationFrame")||Si,Ci=window.cancelAnimationFrame||Ne("CancelAnimationFrame")||Ne("CancelRequestAnimationFrame")||function(t){window.clearTimeout(t)};function it(t,e,i){if(i&&De===Si)t.call(e);else return De.call(window,c(t,e))}function lt(t){t&&Ci.call(window,t)}var eo={__proto__:null,extend:r,create:l,bind:c,get lastId(){return g},stamp:f,throttle:_,wrapNum:y,falseFn:m,formatNum:S,trim:B,splitWords:E,setOptions:P,getParamString:D,template:at,isArray:q,indexOf:Mt,emptyImageUrl:ue,requestFn:De,cancelFn:Ci,requestAnimFrame:it,cancelAnimFrame:lt};function bt(){}bt.extend=function(t){var e=function(){P(this),this.initialize&&this.initialize.apply(this,arguments),this.callInitHooks()},i=e.__super__=this.prototype,n=l(i);n.constructor=e,e.prototype=n;for(var o in this)Object.prototype.hasOwnProperty.call(this,o)&&o!=="prototype"&&o!=="__super__"&&(e[o]=this[o]);return t.statics&&r(e,t.statics),t.includes&&(io(t.includes),r.apply(null,[n].concat(t.includes))),r(n,t),delete n.statics,delete n.includes,n.options&&(n.options=i.options?l(i.options):{},r(n.options,t.options)),n._initHooks=[],n.callInitHooks=function(){if(!this._initHooksCalled){i.callInitHooks&&i.callInitHooks.call(this),this._initHooksCalled=!0;for(var s=0,h=n._initHooks.length;s<h;s++)n._initHooks[s].call(this)}},e},bt.include=function(t){var e=this.prototype.options;return r(this.prototype,t),t.options&&(this.prototype.options=e,this.mergeOptions(t.options)),this},bt.mergeOptions=function(t){return r(this.prototype.options,t),this},bt.addInitHook=function(t){var e=Array.prototype.slice.call(arguments,1),i=typeof t=="function"?t:function(){this[t].apply(this,e)};return this.prototype._initHooks=this.prototype._initHooks||[],this.prototype._initHooks.push(i),this};function io(t){if(!(typeof L>"u"||!L||!L.Mixin)){t=q(t)?t:[t];for(var e=0;e<t.length;e++)t[e]===L.Mixin.Events&&console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.",new Error().stack)}}var rt={on:function(t,e,i){if(typeof t=="object")for(var n in t)this._on(n,t[n],e);else{t=E(t);for(var o=0,s=t.length;o<s;o++)this._on(t[o],e,i)}return this},off:function(t,e,i){if(!arguments.length)delete this._events;else if(typeof t=="object")for(var n in t)this._off(n,t[n],e);else{t=E(t);for(var o=arguments.length===1,s=0,h=t.length;s<h;s++)o?this._off(t[s]):this._off(t[s],e,i)}return this},_on:function(t,e,i,n){if(typeof e!="function"){console.warn("wrong listener type: "+typeof e);return}if(this._listens(t,e,i)===!1){i===this&&(i=void 0);var o={fn:e,ctx:i};n&&(o.once=!0),this._events=this._events||{},this._events[t]=this._events[t]||[],this._events[t].push(o)}},_off:function(t,e,i){var n,o,s;if(this._events&&(n=this._events[t],!!n)){if(arguments.length===1){if(this._firingCount)for(o=0,s=n.length;o<s;o++)n[o].fn=m;delete this._events[t];return}if(typeof e!="function"){console.warn("wrong listener type: "+typeof e);return}var h=this._listens(t,e,i);if(h!==!1){var d=n[h];this._firingCount&&(d.fn=m,this._events[t]=n=n.slice()),n.splice(h,1)}}},fire:function(t,e,i){if(!this.listens(t,i))return this;var n=r({},e,{type:t,target:this,sourceTarget:e&&e.sourceTarget||this});if(this._events){var o=this._events[t];if(o){this._firingCount=this._firingCount+1||1;for(var s=0,h=o.length;s<h;s++){var d=o[s],p=d.fn;d.once&&this.off(t,p,d.ctx),p.call(d.ctx||this,n)}this._firingCount--}}return i&&this._propagateEvent(n),this},listens:function(t,e,i,n){typeof t!="string"&&console.warn('"string" type argument expected');var o=e;typeof e!="function"&&(n=!!e,o=void 0,i=void 0);var s=this._events&&this._events[t];if(s&&s.length&&this._listens(t,o,i)!==!1)return!0;if(n){for(var h in this._eventParents)if(this._eventParents[h].listens(t,e,i,n))return!0}return!1},_listens:function(t,e,i){if(!this._events)return!1;var n=this._events[t]||[];if(!e)return!!n.length;i===this&&(i=void 0);for(var o=0,s=n.length;o<s;o++)if(n[o].fn===e&&n[o].ctx===i)return o;return!1},once:function(t,e,i){if(typeof t=="object")for(var n in t)this._on(n,t[n],e,!0);else{t=E(t);for(var o=0,s=t.length;o<s;o++)this._on(t[o],e,i,!0)}return this},addEventParent:function(t){return this._eventParents=this._eventParents||{},this._eventParents[f(t)]=t,this},removeEventParent:function(t){return this._eventParents&&delete this._eventParents[f(t)],this},_propagateEvent:function(t){for(var e in this._eventParents)this._eventParents[e].fire(t.type,r({layer:t.target,propagatedFrom:t.target},t),!0)}};rt.addEventListener=rt.on,rt.removeEventListener=rt.clearAllEventListeners=rt.off,rt.addOneTimeEventListener=rt.once,rt.fireEvent=rt.fire,rt.hasEventListeners=rt.listens;var Gt=bt.extend(rt);function M(t,e,i){this.x=i?Math.round(t):t,this.y=i?Math.round(e):e}var Ei=Math.trunc||function(t){return t>0?Math.floor(t):Math.ceil(t)};M.prototype={clone:function(){return new M(this.x,this.y)},add:function(t){return this.clone()._add(T(t))},_add:function(t){return this.x+=t.x,this.y+=t.y,this},subtract:function(t){return this.clone()._subtract(T(t))},_subtract:function(t){return this.x-=t.x,this.y-=t.y,this},divideBy:function(t){return this.clone()._divideBy(t)},_divideBy:function(t){return this.x/=t,this.y/=t,this},multiplyBy:function(t){return this.clone()._multiplyBy(t)},_multiplyBy:function(t){return this.x*=t,this.y*=t,this},scaleBy:function(t){return new M(this.x*t.x,this.y*t.y)},unscaleBy:function(t){return new M(this.x/t.x,this.y/t.y)},round:function(){return this.clone()._round()},_round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},floor:function(){return this.clone()._floor()},_floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this},ceil:function(){return this.clone()._ceil()},_ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this},trunc:function(){return this.clone()._trunc()},_trunc:function(){return this.x=Ei(this.x),this.y=Ei(this.y),this},distanceTo:function(t){t=T(t);var e=t.x-this.x,i=t.y-this.y;return Math.sqrt(e*e+i*i)},equals:function(t){return t=T(t),t.x===this.x&&t.y===this.y},contains:function(t){return t=T(t),Math.abs(t.x)<=Math.abs(this.x)&&Math.abs(t.y)<=Math.abs(this.y)},toString:function(){return"Point("+S(this.x)+", "+S(this.y)+")"}};function T(t,e,i){return t instanceof M?t:q(t)?new M(t[0],t[1]):t==null?t:typeof t=="object"&&"x"in t&&"y"in t?new M(t.x,t.y):new M(t,e,i)}function F(t,e){if(t)for(var i=e?[t,e]:t,n=0,o=i.length;n<o;n++)this.extend(i[n])}F.prototype={extend:function(t){var e,i;if(!t)return this;if(t instanceof M||typeof t[0]=="number"||"x"in t)e=i=T(t);else if(t=nt(t),e=t.min,i=t.max,!e||!i)return this;return!this.min&&!this.max?(this.min=e.clone(),this.max=i.clone()):(this.min.x=Math.min(e.x,this.min.x),this.max.x=Math.max(i.x,this.max.x),this.min.y=Math.min(e.y,this.min.y),this.max.y=Math.max(i.y,this.max.y)),this},getCenter:function(t){return T((this.min.x+this.max.x)/2,(this.min.y+this.max.y)/2,t)},getBottomLeft:function(){return T(this.min.x,this.max.y)},getTopRight:function(){return T(this.max.x,this.min.y)},getTopLeft:function(){return this.min},getBottomRight:function(){return this.max},getSize:function(){return this.max.subtract(this.min)},contains:function(t){var e,i;return typeof t[0]=="number"||t instanceof M?t=T(t):t=nt(t),t instanceof F?(e=t.min,i=t.max):e=i=t,e.x>=this.min.x&&i.x<=this.max.x&&e.y>=this.min.y&&i.y<=this.max.y},intersects:function(t){t=nt(t);var e=this.min,i=this.max,n=t.min,o=t.max,s=o.x>=e.x&&n.x<=i.x,h=o.y>=e.y&&n.y<=i.y;return s&&h},overlaps:function(t){t=nt(t);var e=this.min,i=this.max,n=t.min,o=t.max,s=o.x>e.x&&n.x<i.x,h=o.y>e.y&&n.y<i.y;return s&&h},isValid:function(){return!!(this.min&&this.max)},pad:function(t){var e=this.min,i=this.max,n=Math.abs(e.x-i.x)*t,o=Math.abs(e.y-i.y)*t;return nt(T(e.x-n,e.y-o),T(i.x+n,i.y+o))},equals:function(t){return t?(t=nt(t),this.min.equals(t.getTopLeft())&&this.max.equals(t.getBottomRight())):!1}};function nt(t,e){return!t||t instanceof F?t:new F(t,e)}function ot(t,e){if(t)for(var i=e?[t,e]:t,n=0,o=i.length;n<o;n++)this.extend(i[n])}ot.prototype={extend:function(t){var e=this._southWest,i=this._northEast,n,o;if(t instanceof R)n=t,o=t;else if(t instanceof ot){if(n=t._southWest,o=t._northEast,!n||!o)return this}else return t?this.extend(Z(t)||G(t)):this;return!e&&!i?(this._southWest=new R(n.lat,n.lng),this._northEast=new R(o.lat,o.lng)):(e.lat=Math.min(n.lat,e.lat),e.lng=Math.min(n.lng,e.lng),i.lat=Math.max(o.lat,i.lat),i.lng=Math.max(o.lng,i.lng)),this},pad:function(t){var e=this._southWest,i=this._northEast,n=Math.abs(e.lat-i.lat)*t,o=Math.abs(e.lng-i.lng)*t;return new ot(new R(e.lat-n,e.lng-o),new R(i.lat+n,i.lng+o))},getCenter:function(){return new R((this._southWest.lat+this._northEast.lat)/2,(this._southWest.lng+this._northEast.lng)/2)},getSouthWest:function(){return this._southWest},getNorthEast:function(){return this._northEast},getNorthWest:function(){return new R(this.getNorth(),this.getWest())},getSouthEast:function(){return new R(this.getSouth(),this.getEast())},getWest:function(){return this._southWest.lng},getSouth:function(){return this._southWest.lat},getEast:function(){return this._northEast.lng},getNorth:function(){return this._northEast.lat},contains:function(t){typeof t[0]=="number"||t instanceof R||"lat"in t?t=Z(t):t=G(t);var e=this._southWest,i=this._northEast,n,o;return t instanceof ot?(n=t.getSouthWest(),o=t.getNorthEast()):n=o=t,n.lat>=e.lat&&o.lat<=i.lat&&n.lng>=e.lng&&o.lng<=i.lng},intersects:function(t){t=G(t);var e=this._southWest,i=this._northEast,n=t.getSouthWest(),o=t.getNorthEast(),s=o.lat>=e.lat&&n.lat<=i.lat,h=o.lng>=e.lng&&n.lng<=i.lng;return s&&h},overlaps:function(t){t=G(t);var e=this._southWest,i=this._northEast,n=t.getSouthWest(),o=t.getNorthEast(),s=o.lat>e.lat&&n.lat<i.lat,h=o.lng>e.lng&&n.lng<i.lng;return s&&h},toBBoxString:function(){return[this.getWest(),this.getSouth(),this.getEast(),this.getNorth()].join(",")},equals:function(t,e){return t?(t=G(t),this._southWest.equals(t.getSouthWest(),e)&&this._northEast.equals(t.getNorthEast(),e)):!1},isValid:function(){return!!(this._southWest&&this._northEast)}};function G(t,e){return t instanceof ot?t:new ot(t,e)}function R(t,e,i){if(isNaN(t)||isNaN(e))throw new Error("Invalid LatLng object: ("+t+", "+e+")");this.lat=+t,this.lng=+e,i!==void 0&&(this.alt=+i)}R.prototype={equals:function(t,e){if(!t)return!1;t=Z(t);var i=Math.max(Math.abs(this.lat-t.lat),Math.abs(this.lng-t.lng));return i<=(e===void 0?1e-9:e)},toString:function(t){return"LatLng("+S(this.lat,t)+", "+S(this.lng,t)+")"},distanceTo:function(t){return zt.distance(this,Z(t))},wrap:function(){return zt.wrapLatLng(this)},toBounds:function(t){var e=180*t/40075017,i=e/Math.cos(Math.PI/180*this.lat);return G([this.lat-e,this.lng-i],[this.lat+e,this.lng+i])},clone:function(){return new R(this.lat,this.lng,this.alt)}};function Z(t,e,i){return t instanceof R?t:q(t)&&typeof t[0]!="object"?t.length===3?new R(t[0],t[1],t[2]):t.length===2?new R(t[0],t[1]):null:t==null?t:typeof t=="object"&&"lat"in t?new R(t.lat,"lng"in t?t.lng:t.lon,t.alt):e===void 0?null:new R(t,e,i)}var wt={latLngToPoint:function(t,e){var i=this.projection.project(t),n=this.scale(e);return this.transformation._transform(i,n)},pointToLatLng:function(t,e){var i=this.scale(e),n=this.transformation.untransform(t,i);return this.projection.unproject(n)},project:function(t){return this.projection.project(t)},unproject:function(t){return this.projection.unproject(t)},scale:function(t){return 256*Math.pow(2,t)},zoom:function(t){return Math.log(t/256)/Math.LN2},getProjectedBounds:function(t){if(this.infinite)return null;var e=this.projection.bounds,i=this.scale(t),n=this.transformation.transform(e.min,i),o=this.transformation.transform(e.max,i);return new F(n,o)},infinite:!1,wrapLatLng:function(t){var e=this.wrapLng?y(t.lng,this.wrapLng,!0):t.lng,i=this.wrapLat?y(t.lat,this.wrapLat,!0):t.lat,n=t.alt;return new R(i,e,n)},wrapLatLngBounds:function(t){var e=t.getCenter(),i=this.wrapLatLng(e),n=e.lat-i.lat,o=e.lng-i.lng;if(n===0&&o===0)return t;var s=t.getSouthWest(),h=t.getNorthEast(),d=new R(s.lat-n,s.lng-o),p=new R(h.lat-n,h.lng-o);return new ot(d,p)}},zt=r({},wt,{wrapLng:[-180,180],R:6371e3,distance:function(t,e){var i=Math.PI/180,n=t.lat*i,o=e.lat*i,s=Math.sin((e.lat-t.lat)*i/2),h=Math.sin((e.lng-t.lng)*i/2),d=s*s+Math.cos(n)*Math.cos(o)*h*h,p=2*Math.atan2(Math.sqrt(d),Math.sqrt(1-d));return this.R*p}}),Ai=6378137,He={R:Ai,MAX_LATITUDE:85.0511287798,project:function(t){var e=Math.PI/180,i=this.MAX_LATITUDE,n=Math.max(Math.min(i,t.lat),-i),o=Math.sin(n*e);return new M(this.R*t.lng*e,this.R*Math.log((1+o)/(1-o))/2)},unproject:function(t){var e=180/Math.PI;return new R((2*Math.atan(Math.exp(t.y/this.R))-Math.PI/2)*e,t.x*e/this.R)},bounds:(function(){var t=Ai*Math.PI;return new F([-t,-t],[t,t])})()};function Fe(t,e,i,n){if(q(t)){this._a=t[0],this._b=t[1],this._c=t[2],this._d=t[3];return}this._a=t,this._b=e,this._c=i,this._d=n}Fe.prototype={transform:function(t,e){return this._transform(t.clone(),e)},_transform:function(t,e){return e=e||1,t.x=e*(this._a*t.x+this._b),t.y=e*(this._c*t.y+this._d),t},untransform:function(t,e){return e=e||1,new M((t.x/e-this._b)/this._a,(t.y/e-this._d)/this._c)}};function Vt(t,e,i,n){return new Fe(t,e,i,n)}var We=r({},zt,{code:"EPSG:3857",projection:He,transformation:(function(){var t=.5/(Math.PI*He.R);return Vt(t,.5,-t,.5)})()}),no=r({},We,{code:"EPSG:900913"});function Oi(t){return document.createElementNS("http://www.w3.org/2000/svg",t)}function Zi(t,e){var i="",n,o,s,h,d,p;for(n=0,s=t.length;n<s;n++){for(d=t[n],o=0,h=d.length;o<h;o++)p=d[o],i+=(o?"L":"M")+p.x+" "+p.y;i+=e?w.svg?"z":"x":""}return i||"M0 0"}var qe=document.documentElement.style,ce="ActiveXObject"in window,oo=ce&&!document.addEventListener,Ii="msLaunchUri"in navigator&&!("documentMode"in document),je=_t("webkit"),$i=_t("android"),Bi=_t("android 2")||_t("android 3"),so=parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1],10),ao=$i&&_t("Google")&&so<537&&!("AudioNode"in window),Ue=!!window.opera,Ri=!Ii&&_t("chrome"),Ni=_t("gecko")&&!je&&!Ue&&!ce,ro=!Ri&&_t("safari"),Di=_t("phantom"),Hi="OTransition"in qe,lo=navigator.platform.indexOf("Win")===0,Fi=ce&&"transition"in qe,Ge="WebKitCSSMatrix"in window&&"m11"in new window.WebKitCSSMatrix&&!Bi,Wi="MozPerspective"in qe,ho=!window.L_DISABLE_3D&&(Fi||Ge||Wi)&&!Hi&&!Di,Kt=typeof orientation<"u"||_t("mobile"),uo=Kt&&je,co=Kt&&Ge,qi=!window.PointerEvent&&window.MSPointerEvent,ji=!!(window.PointerEvent||qi),Ui="ontouchstart"in window||!!window.TouchEvent,fo=!window.L_NO_TOUCH&&(Ui||ji),po=Kt&&Ue,mo=Kt&&Ni,_o=(window.devicePixelRatio||window.screen.deviceXDPI/window.screen.logicalXDPI)>1,go=(function(){var t=!1;try{var e=Object.defineProperty({},"passive",{get:function(){t=!0}});window.addEventListener("testPassiveEventSupport",m,e),window.removeEventListener("testPassiveEventSupport",m,e)}catch{}return t})(),vo=(function(){return!!document.createElement("canvas").getContext})(),Ve=!!(document.createElementNS&&Oi("svg").createSVGRect),yo=!!Ve&&(function(){var t=document.createElement("div");return t.innerHTML="<svg/>",(t.firstChild&&t.firstChild.namespaceURI)==="http://www.w3.org/2000/svg"})(),xo=!Ve&&(function(){try{var t=document.createElement("div");t.innerHTML='<v:shape adj="1"/>';var e=t.firstChild;return e.style.behavior="url(#default#VML)",e&&typeof e.adj=="object"}catch{return!1}})(),bo=navigator.platform.indexOf("Mac")===0,wo=navigator.platform.indexOf("Linux")===0;function _t(t){return navigator.userAgent.toLowerCase().indexOf(t)>=0}var w={ie:ce,ielt9:oo,edge:Ii,webkit:je,android:$i,android23:Bi,androidStock:ao,opera:Ue,chrome:Ri,gecko:Ni,safari:ro,phantom:Di,opera12:Hi,win:lo,ie3d:Fi,webkit3d:Ge,gecko3d:Wi,any3d:ho,mobile:Kt,mobileWebkit:uo,mobileWebkit3d:co,msPointer:qi,pointer:ji,touch:fo,touchNative:Ui,mobileOpera:po,mobileGecko:mo,retina:_o,passiveEvents:go,canvas:vo,svg:Ve,vml:xo,inlineSvg:yo,mac:bo,linux:wo},Gi=w.msPointer?"MSPointerDown":"pointerdown",Vi=w.msPointer?"MSPointerMove":"pointermove",Ki=w.msPointer?"MSPointerUp":"pointerup",Yi=w.msPointer?"MSPointerCancel":"pointercancel",Ke={touchstart:Gi,touchmove:Vi,touchend:Ki,touchcancel:Yi},Ji={touchstart:zo,touchmove:de,touchend:de,touchcancel:de},Rt={},Xi=!1;function Po(t,e,i){return e==="touchstart"&&Mo(),Ji[e]?(i=Ji[e].bind(this,i),t.addEventListener(Ke[e],i,!1),i):(console.warn("wrong event specified:",e),m)}function Lo(t,e,i){if(!Ke[e]){console.warn("wrong event specified:",e);return}t.removeEventListener(Ke[e],i,!1)}function ko(t){Rt[t.pointerId]=t}function To(t){Rt[t.pointerId]&&(Rt[t.pointerId]=t)}function Qi(t){delete Rt[t.pointerId]}function Mo(){Xi||(document.addEventListener(Gi,ko,!0),document.addEventListener(Vi,To,!0),document.addEventListener(Ki,Qi,!0),document.addEventListener(Yi,Qi,!0),Xi=!0)}function de(t,e){if(e.pointerType!==(e.MSPOINTER_TYPE_MOUSE||"mouse")){e.touches=[];for(var i in Rt)e.touches.push(Rt[i]);e.changedTouches=[e],t(e)}}function zo(t,e){e.MSPOINTER_TYPE_TOUCH&&e.pointerType===e.MSPOINTER_TYPE_TOUCH&&X(e),de(t,e)}function So(t){var e={},i,n;for(n in t)i=t[n],e[n]=i&&i.bind?i.bind(t):i;return t=e,e.type="dblclick",e.detail=2,e.isTrusted=!1,e._simulated=!0,e}var Co=200;function Eo(t,e){t.addEventListener("dblclick",e);var i=0,n;function o(s){if(s.detail!==1){n=s.detail;return}if(!(s.pointerType==="mouse"||s.sourceCapabilities&&!s.sourceCapabilities.firesTouchEvents)){var h=sn(s);if(!(h.some(function(p){return p instanceof HTMLLabelElement&&p.attributes.for})&&!h.some(function(p){return p instanceof HTMLInputElement||p instanceof HTMLSelectElement}))){var d=Date.now();d-i<=Co?(n++,n===2&&e(So(s))):n=1,i=d}}}return t.addEventListener("click",o),{dblclick:e,simDblclick:o}}function Ao(t,e){t.removeEventListener("dblclick",e.dblclick),t.removeEventListener("click",e.simDblclick)}var Ye=me(["transform","webkitTransform","OTransform","MozTransform","msTransform"]),Yt=me(["webkitTransition","transition","OTransition","MozTransition","msTransition"]),tn=Yt==="webkitTransition"||Yt==="OTransition"?Yt+"End":"transitionend";function en(t){return typeof t=="string"?document.getElementById(t):t}function Jt(t,e){var i=t.style[e]||t.currentStyle&&t.currentStyle[e];if((!i||i==="auto")&&document.defaultView){var n=document.defaultView.getComputedStyle(t,null);i=n?n[e]:null}return i==="auto"?null:i}function $(t,e,i){var n=document.createElement(t);return n.className=e||"",i&&i.appendChild(n),n}function W(t){var e=t.parentNode;e&&e.removeChild(t)}function fe(t){for(;t.firstChild;)t.removeChild(t.firstChild)}function Nt(t){var e=t.parentNode;e&&e.lastChild!==t&&e.appendChild(t)}function Dt(t){var e=t.parentNode;e&&e.firstChild!==t&&e.insertBefore(t,e.firstChild)}function Je(t,e){if(t.classList!==void 0)return t.classList.contains(e);var i=pe(t);return i.length>0&&new RegExp("(^|\\s)"+e+"(\\s|$)").test(i)}function C(t,e){if(t.classList!==void 0)for(var i=E(e),n=0,o=i.length;n<o;n++)t.classList.add(i[n]);else if(!Je(t,e)){var s=pe(t);Xe(t,(s?s+" ":"")+e)}}function j(t,e){t.classList!==void 0?t.classList.remove(e):Xe(t,B((" "+pe(t)+" ").replace(" "+e+" "," ")))}function Xe(t,e){t.className.baseVal===void 0?t.className=e:t.className.baseVal=e}function pe(t){return t.correspondingElement&&(t=t.correspondingElement),t.className.baseVal===void 0?t.className:t.className.baseVal}function ht(t,e){"opacity"in t.style?t.style.opacity=e:"filter"in t.style&&Oo(t,e)}function Oo(t,e){var i=!1,n="DXImageTransform.Microsoft.Alpha";try{i=t.filters.item(n)}catch{if(e===1)return}e=Math.round(e*100),i?(i.Enabled=e!==100,i.Opacity=e):t.style.filter+=" progid:"+n+"(opacity="+e+")"}function me(t){for(var e=document.documentElement.style,i=0;i<t.length;i++)if(t[i]in e)return t[i];return!1}function At(t,e,i){var n=e||new M(0,0);t.style[Ye]=(w.ie3d?"translate("+n.x+"px,"+n.y+"px)":"translate3d("+n.x+"px,"+n.y+"px,0)")+(i?" scale("+i+")":"")}function V(t,e){t._leaflet_pos=e,w.any3d?At(t,e):(t.style.left=e.x+"px",t.style.top=e.y+"px")}function Ot(t){return t._leaflet_pos||new M(0,0)}var Xt,Qt,Qe;if("onselectstart"in document)Xt=function(){z(window,"selectstart",X)},Qt=function(){N(window,"selectstart",X)};else{var te=me(["userSelect","WebkitUserSelect","OUserSelect","MozUserSelect","msUserSelect"]);Xt=function(){if(te){var t=document.documentElement.style;Qe=t[te],t[te]="none"}},Qt=function(){te&&(document.documentElement.style[te]=Qe,Qe=void 0)}}function ti(){z(window,"dragstart",X)}function ei(){N(window,"dragstart",X)}var _e,ii;function ni(t){for(;t.tabIndex===-1;)t=t.parentNode;t.style&&(ge(),_e=t,ii=t.style.outlineStyle,t.style.outlineStyle="none",z(window,"keydown",ge))}function ge(){_e&&(_e.style.outlineStyle=ii,_e=void 0,ii=void 0,N(window,"keydown",ge))}function nn(t){do t=t.parentNode;while((!t.offsetWidth||!t.offsetHeight)&&t!==document.body);return t}function oi(t){var e=t.getBoundingClientRect();return{x:e.width/t.offsetWidth||1,y:e.height/t.offsetHeight||1,boundingClientRect:e}}var Zo={__proto__:null,TRANSFORM:Ye,TRANSITION:Yt,TRANSITION_END:tn,get:en,getStyle:Jt,create:$,remove:W,empty:fe,toFront:Nt,toBack:Dt,hasClass:Je,addClass:C,removeClass:j,setClass:Xe,getClass:pe,setOpacity:ht,testProp:me,setTransform:At,setPosition:V,getPosition:Ot,get disableTextSelection(){return Xt},get enableTextSelection(){return Qt},disableImageDrag:ti,enableImageDrag:ei,preventOutline:ni,restoreOutline:ge,getSizedParentNode:nn,getScale:oi};function z(t,e,i,n){if(e&&typeof e=="object")for(var o in e)ai(t,o,e[o],i);else{e=E(e);for(var s=0,h=e.length;s<h;s++)ai(t,e[s],i,n)}return this}var gt="_leaflet_events";function N(t,e,i,n){if(arguments.length===1)on(t),delete t[gt];else if(e&&typeof e=="object")for(var o in e)ri(t,o,e[o],i);else if(e=E(e),arguments.length===2)on(t,function(d){return Mt(e,d)!==-1});else for(var s=0,h=e.length;s<h;s++)ri(t,e[s],i,n);return this}function on(t,e){for(var i in t[gt]){var n=i.split(/\d/)[0];(!e||e(n))&&ri(t,n,null,null,i)}}var si={mouseenter:"mouseover",mouseleave:"mouseout",wheel:!("onwheel"in window)&&"mousewheel"};function ai(t,e,i,n){var o=e+f(i)+(n?"_"+f(n):"");if(t[gt]&&t[gt][o])return this;var s=function(d){return i.call(n||t,d||window.event)},h=s;!w.touchNative&&w.pointer&&e.indexOf("touch")===0?s=Po(t,e,s):w.touch&&e==="dblclick"?s=Eo(t,s):"addEventListener"in t?e==="touchstart"||e==="touchmove"||e==="wheel"||e==="mousewheel"?t.addEventListener(si[e]||e,s,w.passiveEvents?{passive:!1}:!1):e==="mouseenter"||e==="mouseleave"?(s=function(d){d=d||window.event,hi(t,d)&&h(d)},t.addEventListener(si[e],s,!1)):t.addEventListener(e,h,!1):t.attachEvent("on"+e,s),t[gt]=t[gt]||{},t[gt][o]=s}function ri(t,e,i,n,o){o=o||e+f(i)+(n?"_"+f(n):"");var s=t[gt]&&t[gt][o];if(!s)return this;!w.touchNative&&w.pointer&&e.indexOf("touch")===0?Lo(t,e,s):w.touch&&e==="dblclick"?Ao(t,s):"removeEventListener"in t?t.removeEventListener(si[e]||e,s,!1):t.detachEvent("on"+e,s),t[gt][o]=null}function Zt(t){return t.stopPropagation?t.stopPropagation():t.originalEvent?t.originalEvent._stopped=!0:t.cancelBubble=!0,this}function li(t){return ai(t,"wheel",Zt),this}function ee(t){return z(t,"mousedown touchstart dblclick contextmenu",Zt),t._leaflet_disable_click=!0,this}function X(t){return t.preventDefault?t.preventDefault():t.returnValue=!1,this}function It(t){return X(t),Zt(t),this}function sn(t){if(t.composedPath)return t.composedPath();for(var e=[],i=t.target;i;)e.push(i),i=i.parentNode;return e}function an(t,e){if(!e)return new M(t.clientX,t.clientY);var i=oi(e),n=i.boundingClientRect;return new M((t.clientX-n.left)/i.x-e.clientLeft,(t.clientY-n.top)/i.y-e.clientTop)}var Io=w.linux&&w.chrome?window.devicePixelRatio:w.mac?window.devicePixelRatio*3:window.devicePixelRatio>0?2*window.devicePixelRatio:1;function rn(t){return w.edge?t.wheelDeltaY/2:t.deltaY&&t.deltaMode===0?-t.deltaY/Io:t.deltaY&&t.deltaMode===1?-t.deltaY*20:t.deltaY&&t.deltaMode===2?-t.deltaY*60:t.deltaX||t.deltaZ?0:t.wheelDelta?(t.wheelDeltaY||t.wheelDelta)/2:t.detail&&Math.abs(t.detail)<32765?-t.detail*20:t.detail?t.detail/-32765*60:0}function hi(t,e){var i=e.relatedTarget;if(!i)return!0;try{for(;i&&i!==t;)i=i.parentNode}catch{return!1}return i!==t}var $o={__proto__:null,on:z,off:N,stopPropagation:Zt,disableScrollPropagation:li,disableClickPropagation:ee,preventDefault:X,stop:It,getPropagationPath:sn,getMousePosition:an,getWheelDelta:rn,isExternalTarget:hi,addListener:z,removeListener:N},ln=Gt.extend({run:function(t,e,i,n){this.stop(),this._el=t,this._inProgress=!0,this._duration=i||.25,this._easeOutPower=1/Math.max(n||.5,.2),this._startPos=Ot(t),this._offset=e.subtract(this._startPos),this._startTime=+new Date,this.fire("start"),this._animate()},stop:function(){this._inProgress&&(this._step(!0),this._complete())},_animate:function(){this._animId=it(this._animate,this),this._step()},_step:function(t){var e=+new Date-this._startTime,i=this._duration*1e3;e<i?this._runFrame(this._easeOut(e/i),t):(this._runFrame(1),this._complete())},_runFrame:function(t,e){var i=this._startPos.add(this._offset.multiplyBy(t));e&&i._round(),V(this._el,i),this.fire("step")},_complete:function(){lt(this._animId),this._inProgress=!1,this.fire("end")},_easeOut:function(t){return 1-Math.pow(1-t,this._easeOutPower)}}),I=Gt.extend({options:{crs:We,center:void 0,zoom:void 0,minZoom:void 0,maxZoom:void 0,layers:[],maxBounds:void 0,renderer:void 0,zoomAnimation:!0,zoomAnimationThreshold:4,fadeAnimation:!0,markerZoomAnimation:!0,transform3DLimit:8388608,zoomSnap:1,zoomDelta:1,trackResize:!0},initialize:function(t,e){e=P(this,e),this._handlers=[],this._layers={},this._zoomBoundLayers={},this._sizeChanged=!0,this._initContainer(t),this._initLayout(),this._onResize=c(this._onResize,this),this._initEvents(),e.maxBounds&&this.setMaxBounds(e.maxBounds),e.zoom!==void 0&&(this._zoom=this._limitZoom(e.zoom)),e.center&&e.zoom!==void 0&&this.setView(Z(e.center),e.zoom,{reset:!0}),this.callInitHooks(),this._zoomAnimated=Yt&&w.any3d&&!w.mobileOpera&&this.options.zoomAnimation,this._zoomAnimated&&(this._createAnimProxy(),z(this._proxy,tn,this._catchTransitionEnd,this)),this._addLayers(this.options.layers)},setView:function(t,e,i){if(e=e===void 0?this._zoom:this._limitZoom(e),t=this._limitCenter(Z(t),e,this.options.maxBounds),i=i||{},this._stop(),this._loaded&&!i.reset&&i!==!0){i.animate!==void 0&&(i.zoom=r({animate:i.animate},i.zoom),i.pan=r({animate:i.animate,duration:i.duration},i.pan));var n=this._zoom!==e?this._tryAnimatedZoom&&this._tryAnimatedZoom(t,e,i.zoom):this._tryAnimatedPan(t,i.pan);if(n)return clearTimeout(this._sizeTimer),this}return this._resetView(t,e,i.pan&&i.pan.noMoveStart),this},setZoom:function(t,e){return this._loaded?this.setView(this.getCenter(),t,{zoom:e}):(this._zoom=t,this)},zoomIn:function(t,e){return t=t||(w.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom+t,e)},zoomOut:function(t,e){return t=t||(w.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom-t,e)},setZoomAround:function(t,e,i){var n=this.getZoomScale(e),o=this.getSize().divideBy(2),s=t instanceof M?t:this.latLngToContainerPoint(t),h=s.subtract(o).multiplyBy(1-1/n),d=this.containerPointToLatLng(o.add(h));return this.setView(d,e,{zoom:i})},_getBoundsCenterZoom:function(t,e){e=e||{},t=t.getBounds?t.getBounds():G(t);var i=T(e.paddingTopLeft||e.padding||[0,0]),n=T(e.paddingBottomRight||e.padding||[0,0]),o=this.getBoundsZoom(t,!1,i.add(n));if(o=typeof e.maxZoom=="number"?Math.min(e.maxZoom,o):o,o===1/0)return{center:t.getCenter(),zoom:o};var s=n.subtract(i).divideBy(2),h=this.project(t.getSouthWest(),o),d=this.project(t.getNorthEast(),o),p=this.unproject(h.add(d).divideBy(2).add(s),o);return{center:p,zoom:o}},fitBounds:function(t,e){if(t=G(t),!t.isValid())throw new Error("Bounds are not valid.");var i=this._getBoundsCenterZoom(t,e);return this.setView(i.center,i.zoom,e)},fitWorld:function(t){return this.fitBounds([[-90,-180],[90,180]],t)},panTo:function(t,e){return this.setView(t,this._zoom,{pan:e})},panBy:function(t,e){if(t=T(t).round(),e=e||{},!t.x&&!t.y)return this.fire("moveend");if(e.animate!==!0&&!this.getSize().contains(t))return this._resetView(this.unproject(this.project(this.getCenter()).add(t)),this.getZoom()),this;if(this._panAnim||(this._panAnim=new ln,this._panAnim.on({step:this._onPanTransitionStep,end:this._onPanTransitionEnd},this)),e.noMoveStart||this.fire("movestart"),e.animate!==!1){C(this._mapPane,"leaflet-pan-anim");var i=this._getMapPanePos().subtract(t).round();this._panAnim.run(this._mapPane,i,e.duration||.25,e.easeLinearity)}else this._rawPanBy(t),this.fire("move").fire("moveend");return this},flyTo:function(t,e,i){if(i=i||{},i.animate===!1||!w.any3d)return this.setView(t,e,i);this._stop();var n=this.project(this.getCenter()),o=this.project(t),s=this.getSize(),h=this._zoom;t=Z(t),e=e===void 0?h:e;var d=Math.max(s.x,s.y),p=d*this.getZoomScale(h,e),v=o.distanceTo(n)||1,x=1.42,k=x*x;function A(K){var Se=K?-1:1,Ls=K?p:d,ks=p*p-d*d+Se*k*k*v*v,Ts=2*Ls*k*v,xi=ks/Ts,Fn=Math.sqrt(xi*xi+1)-xi,Ms=Fn<1e-9?-18:Math.log(Fn);return Ms}function et(K){return(Math.exp(K)-Math.exp(-K))/2}function Y(K){return(Math.exp(K)+Math.exp(-K))/2}function ct(K){return et(K)/Y(K)}var st=A(0);function Ut(K){return d*(Y(st)/Y(st+x*K))}function xs(K){return d*(Y(st)*ct(st+x*K)-et(st))/k}function bs(K){return 1-Math.pow(1-K,1.5)}var ws=Date.now(),Dn=(A(1)-st)/x,Ps=i.duration?1e3*i.duration:1e3*Dn*.8;function Hn(){var K=(Date.now()-ws)/Ps,Se=bs(K)*Dn;K<=1?(this._flyToFrame=it(Hn,this),this._move(this.unproject(n.add(o.subtract(n).multiplyBy(xs(Se)/v)),h),this.getScaleZoom(d/Ut(Se),h),{flyTo:!0})):this._move(t,e)._moveEnd(!0)}return this._moveStart(!0,i.noMoveStart),Hn.call(this),this},flyToBounds:function(t,e){var i=this._getBoundsCenterZoom(t,e);return this.flyTo(i.center,i.zoom,e)},setMaxBounds:function(t){return t=G(t),this.listens("moveend",this._panInsideMaxBounds)&&this.off("moveend",this._panInsideMaxBounds),t.isValid()?(this.options.maxBounds=t,this._loaded&&this._panInsideMaxBounds(),this.on("moveend",this._panInsideMaxBounds)):(this.options.maxBounds=null,this)},setMinZoom:function(t){var e=this.options.minZoom;return this.options.minZoom=t,this._loaded&&e!==t&&(this.fire("zoomlevelschange"),this.getZoom()<this.options.minZoom)?this.setZoom(t):this},setMaxZoom:function(t){var e=this.options.maxZoom;return this.options.maxZoom=t,this._loaded&&e!==t&&(this.fire("zoomlevelschange"),this.getZoom()>this.options.maxZoom)?this.setZoom(t):this},panInsideBounds:function(t,e){this._enforcingBounds=!0;var i=this.getCenter(),n=this._limitCenter(i,this._zoom,G(t));return i.equals(n)||this.panTo(n,e),this._enforcingBounds=!1,this},panInside:function(t,e){e=e||{};var i=T(e.paddingTopLeft||e.padding||[0,0]),n=T(e.paddingBottomRight||e.padding||[0,0]),o=this.project(this.getCenter()),s=this.project(t),h=this.getPixelBounds(),d=nt([h.min.add(i),h.max.subtract(n)]),p=d.getSize();if(!d.contains(s)){this._enforcingBounds=!0;var v=s.subtract(d.getCenter()),x=d.extend(s).getSize().subtract(p);o.x+=v.x<0?-x.x:x.x,o.y+=v.y<0?-x.y:x.y,this.panTo(this.unproject(o),e),this._enforcingBounds=!1}return this},invalidateSize:function(t){if(!this._loaded)return this;t=r({animate:!1,pan:!0},t===!0?{animate:!0}:t);var e=this.getSize();this._sizeChanged=!0,this._lastCenter=null;var i=this.getSize(),n=e.divideBy(2).round(),o=i.divideBy(2).round(),s=n.subtract(o);return!s.x&&!s.y?this:(t.animate&&t.pan?this.panBy(s):(t.pan&&this._rawPanBy(s),this.fire("move"),t.debounceMoveend?(clearTimeout(this._sizeTimer),this._sizeTimer=setTimeout(c(this.fire,this,"moveend"),200)):this.fire("moveend")),this.fire("resize",{oldSize:e,newSize:i}))},stop:function(){return this.setZoom(this._limitZoom(this._zoom)),this.options.zoomSnap||this.fire("viewreset"),this._stop()},locate:function(t){if(t=this._locateOptions=r({timeout:1e4,watch:!1},t),!("geolocation"in navigator))return this._handleGeolocationError({code:0,message:"Geolocation not supported."}),this;var e=c(this._handleGeolocationResponse,this),i=c(this._handleGeolocationError,this);return t.watch?this._locationWatchId=navigator.geolocation.watchPosition(e,i,t):navigator.geolocation.getCurrentPosition(e,i,t),this},stopLocate:function(){return navigator.geolocation&&navigator.geolocation.clearWatch&&navigator.geolocation.clearWatch(this._locationWatchId),this._locateOptions&&(this._locateOptions.setView=!1),this},_handleGeolocationError:function(t){if(this._container._leaflet_id){var e=t.code,i=t.message||(e===1?"permission denied":e===2?"position unavailable":"timeout");this._locateOptions.setView&&!this._loaded&&this.fitWorld(),this.fire("locationerror",{code:e,message:"Geolocation error: "+i+"."})}},_handleGeolocationResponse:function(t){if(this._container._leaflet_id){var e=t.coords.latitude,i=t.coords.longitude,n=new R(e,i),o=n.toBounds(t.coords.accuracy*2),s=this._locateOptions;if(s.setView){var h=this.getBoundsZoom(o);this.setView(n,s.maxZoom?Math.min(h,s.maxZoom):h)}var d={latlng:n,bounds:o,timestamp:t.timestamp};for(var p in t.coords)typeof t.coords[p]=="number"&&(d[p]=t.coords[p]);this.fire("locationfound",d)}},addHandler:function(t,e){if(!e)return this;var i=this[t]=new e(this);return this._handlers.push(i),this.options[t]&&i.enable(),this},remove:function(){if(this._initEvents(!0),this.options.maxBounds&&this.off("moveend",this._panInsideMaxBounds),this._containerId!==this._container._leaflet_id)throw new Error("Map container is being reused by another instance");try{delete this._container._leaflet_id,delete this._containerId}catch{this._container._leaflet_id=void 0,this._containerId=void 0}this._locationWatchId!==void 0&&this.stopLocate(),this._stop(),W(this._mapPane),this._clearControlPos&&this._clearControlPos(),this._resizeRequest&&(lt(this._resizeRequest),this._resizeRequest=null),this._clearHandlers(),this._loaded&&this.fire("unload");var t;for(t in this._layers)this._layers[t].remove();for(t in this._panes)W(this._panes[t]);return this._layers=[],this._panes=[],delete this._mapPane,delete this._renderer,this},createPane:function(t,e){var i="leaflet-pane"+(t?" leaflet-"+t.replace("Pane","")+"-pane":""),n=$("div",i,e||this._mapPane);return t&&(this._panes[t]=n),n},getCenter:function(){return this._checkIfLoaded(),this._lastCenter&&!this._moved()?this._lastCenter.clone():this.layerPointToLatLng(this._getCenterLayerPoint())},getZoom:function(){return this._zoom},getBounds:function(){var t=this.getPixelBounds(),e=this.unproject(t.getBottomLeft()),i=this.unproject(t.getTopRight());return new ot(e,i)},getMinZoom:function(){return this.options.minZoom===void 0?this._layersMinZoom||0:this.options.minZoom},getMaxZoom:function(){return this.options.maxZoom===void 0?this._layersMaxZoom===void 0?1/0:this._layersMaxZoom:this.options.maxZoom},getBoundsZoom:function(t,e,i){t=G(t),i=T(i||[0,0]);var n=this.getZoom()||0,o=this.getMinZoom(),s=this.getMaxZoom(),h=t.getNorthWest(),d=t.getSouthEast(),p=this.getSize().subtract(i),v=nt(this.project(d,n),this.project(h,n)).getSize(),x=w.any3d?this.options.zoomSnap:1,k=p.x/v.x,A=p.y/v.y,et=e?Math.max(k,A):Math.min(k,A);return n=this.getScaleZoom(et,n),x&&(n=Math.round(n/(x/100))*(x/100),n=e?Math.ceil(n/x)*x:Math.floor(n/x)*x),Math.max(o,Math.min(s,n))},getSize:function(){return(!this._size||this._sizeChanged)&&(this._size=new M(this._container.clientWidth||0,this._container.clientHeight||0),this._sizeChanged=!1),this._size.clone()},getPixelBounds:function(t,e){var i=this._getTopLeftPoint(t,e);return new F(i,i.add(this.getSize()))},getPixelOrigin:function(){return this._checkIfLoaded(),this._pixelOrigin},getPixelWorldBounds:function(t){return this.options.crs.getProjectedBounds(t===void 0?this.getZoom():t)},getPane:function(t){return typeof t=="string"?this._panes[t]:t},getPanes:function(){return this._panes},getContainer:function(){return this._container},getZoomScale:function(t,e){var i=this.options.crs;return e=e===void 0?this._zoom:e,i.scale(t)/i.scale(e)},getScaleZoom:function(t,e){var i=this.options.crs;e=e===void 0?this._zoom:e;var n=i.zoom(t*i.scale(e));return isNaN(n)?1/0:n},project:function(t,e){return e=e===void 0?this._zoom:e,this.options.crs.latLngToPoint(Z(t),e)},unproject:function(t,e){return e=e===void 0?this._zoom:e,this.options.crs.pointToLatLng(T(t),e)},layerPointToLatLng:function(t){var e=T(t).add(this.getPixelOrigin());return this.unproject(e)},latLngToLayerPoint:function(t){var e=this.project(Z(t))._round();return e._subtract(this.getPixelOrigin())},wrapLatLng:function(t){return this.options.crs.wrapLatLng(Z(t))},wrapLatLngBounds:function(t){return this.options.crs.wrapLatLngBounds(G(t))},distance:function(t,e){return this.options.crs.distance(Z(t),Z(e))},containerPointToLayerPoint:function(t){return T(t).subtract(this._getMapPanePos())},layerPointToContainerPoint:function(t){return T(t).add(this._getMapPanePos())},containerPointToLatLng:function(t){var e=this.containerPointToLayerPoint(T(t));return this.layerPointToLatLng(e)},latLngToContainerPoint:function(t){return this.layerPointToContainerPoint(this.latLngToLayerPoint(Z(t)))},mouseEventToContainerPoint:function(t){return an(t,this._container)},mouseEventToLayerPoint:function(t){return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(t))},mouseEventToLatLng:function(t){return this.layerPointToLatLng(this.mouseEventToLayerPoint(t))},_initContainer:function(t){var e=this._container=en(t);if(e){if(e._leaflet_id)throw new Error("Map container is already initialized.")}else throw new Error("Map container not found.");z(e,"scroll",this._onScroll,this),this._containerId=f(e)},_initLayout:function(){var t=this._container;this._fadeAnimated=this.options.fadeAnimation&&w.any3d,C(t,"leaflet-container"+(w.touch?" leaflet-touch":"")+(w.retina?" leaflet-retina":"")+(w.ielt9?" leaflet-oldie":"")+(w.safari?" leaflet-safari":"")+(this._fadeAnimated?" leaflet-fade-anim":""));var e=Jt(t,"position");e!=="absolute"&&e!=="relative"&&e!=="fixed"&&e!=="sticky"&&(t.style.position="relative"),this._initPanes(),this._initControlPos&&this._initControlPos()},_initPanes:function(){var t=this._panes={};this._paneRenderers={},this._mapPane=this.createPane("mapPane",this._container),V(this._mapPane,new M(0,0)),this.createPane("tilePane"),this.createPane("overlayPane"),this.createPane("shadowPane"),this.createPane("markerPane"),this.createPane("tooltipPane"),this.createPane("popupPane"),this.options.markerZoomAnimation||(C(t.markerPane,"leaflet-zoom-hide"),C(t.shadowPane,"leaflet-zoom-hide"))},_resetView:function(t,e,i){V(this._mapPane,new M(0,0));var n=!this._loaded;this._loaded=!0,e=this._limitZoom(e),this.fire("viewprereset");var o=this._zoom!==e;this._moveStart(o,i)._move(t,e)._moveEnd(o),this.fire("viewreset"),n&&this.fire("load")},_moveStart:function(t,e){return t&&this.fire("zoomstart"),e||this.fire("movestart"),this},_move:function(t,e,i,n){e===void 0&&(e=this._zoom);var o=this._zoom!==e;return this._zoom=e,this._lastCenter=t,this._pixelOrigin=this._getNewPixelOrigin(t),n?i&&i.pinch&&this.fire("zoom",i):((o||i&&i.pinch)&&this.fire("zoom",i),this.fire("move",i)),this},_moveEnd:function(t){return t&&this.fire("zoomend"),this.fire("moveend")},_stop:function(){return lt(this._flyToFrame),this._panAnim&&this._panAnim.stop(),this},_rawPanBy:function(t){V(this._mapPane,this._getMapPanePos().subtract(t))},_getZoomSpan:function(){return this.getMaxZoom()-this.getMinZoom()},_panInsideMaxBounds:function(){this._enforcingBounds||this.panInsideBounds(this.options.maxBounds)},_checkIfLoaded:function(){if(!this._loaded)throw new Error("Set map center and zoom first.")},_initEvents:function(t){this._targets={},this._targets[f(this._container)]=this;var e=t?N:z;e(this._container,"click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup",this._handleDOMEvent,this),this.options.trackResize&&e(window,"resize",this._onResize,this),w.any3d&&this.options.transform3DLimit&&(t?this.off:this.on).call(this,"moveend",this._onMoveEnd)},_onResize:function(){lt(this._resizeRequest),this._resizeRequest=it(function(){this.invalidateSize({debounceMoveend:!0})},this)},_onScroll:function(){this._container.scrollTop=0,this._container.scrollLeft=0},_onMoveEnd:function(){var t=this._getMapPanePos();Math.max(Math.abs(t.x),Math.abs(t.y))>=this.options.transform3DLimit&&this._resetView(this.getCenter(),this.getZoom())},_findEventTargets:function(t,e){for(var i=[],n,o=e==="mouseout"||e==="mouseover",s=t.target||t.srcElement,h=!1;s;){if(n=this._targets[f(s)],n&&(e==="click"||e==="preclick")&&this._draggableMoved(n)){h=!0;break}if(n&&n.listens(e,!0)&&(o&&!hi(s,t)||(i.push(n),o))||s===this._container)break;s=s.parentNode}return!i.length&&!h&&!o&&this.listens(e,!0)&&(i=[this]),i},_isClickDisabled:function(t){for(;t&&t!==this._container;){if(t._leaflet_disable_click)return!0;t=t.parentNode}},_handleDOMEvent:function(t){var e=t.target||t.srcElement;if(!(!this._loaded||e._leaflet_disable_events||t.type==="click"&&this._isClickDisabled(e))){var i=t.type;i==="mousedown"&&ni(e),this._fireDOMEvent(t,i)}},_mouseEvents:["click","dblclick","mouseover","mouseout","contextmenu"],_fireDOMEvent:function(t,e,i){if(t.type==="click"){var n=r({},t);n.type="preclick",this._fireDOMEvent(n,n.type,i)}var o=this._findEventTargets(t,e);if(i){for(var s=[],h=0;h<i.length;h++)i[h].listens(e,!0)&&s.push(i[h]);o=s.concat(o)}if(o.length){e==="contextmenu"&&X(t);var d=o[0],p={originalEvent:t};if(t.type!=="keypress"&&t.type!=="keydown"&&t.type!=="keyup"){var v=d.getLatLng&&(!d._radius||d._radius<=10);p.containerPoint=v?this.latLngToContainerPoint(d.getLatLng()):this.mouseEventToContainerPoint(t),p.layerPoint=this.containerPointToLayerPoint(p.containerPoint),p.latlng=v?d.getLatLng():this.layerPointToLatLng(p.layerPoint)}for(h=0;h<o.length;h++)if(o[h].fire(e,p,!0),p.originalEvent._stopped||o[h].options.bubblingMouseEvents===!1&&Mt(this._mouseEvents,e)!==-1)return}},_draggableMoved:function(t){return t=t.dragging&&t.dragging.enabled()?t:this,t.dragging&&t.dragging.moved()||this.boxZoom&&this.boxZoom.moved()},_clearHandlers:function(){for(var t=0,e=this._handlers.length;t<e;t++)this._handlers[t].disable()},whenReady:function(t,e){return this._loaded?t.call(e||this,{target:this}):this.on("load",t,e),this},_getMapPanePos:function(){return Ot(this._mapPane)||new M(0,0)},_moved:function(){var t=this._getMapPanePos();return t&&!t.equals([0,0])},_getTopLeftPoint:function(t,e){var i=t&&e!==void 0?this._getNewPixelOrigin(t,e):this.getPixelOrigin();return i.subtract(this._getMapPanePos())},_getNewPixelOrigin:function(t,e){var i=this.getSize()._divideBy(2);return this.project(t,e)._subtract(i)._add(this._getMapPanePos())._round()},_latLngToNewLayerPoint:function(t,e,i){var n=this._getNewPixelOrigin(i,e);return this.project(t,e)._subtract(n)},_latLngBoundsToNewLayerBounds:function(t,e,i){var n=this._getNewPixelOrigin(i,e);return nt([this.project(t.getSouthWest(),e)._subtract(n),this.project(t.getNorthWest(),e)._subtract(n),this.project(t.getSouthEast(),e)._subtract(n),this.project(t.getNorthEast(),e)._subtract(n)])},_getCenterLayerPoint:function(){return this.containerPointToLayerPoint(this.getSize()._divideBy(2))},_getCenterOffset:function(t){return this.latLngToLayerPoint(t).subtract(this._getCenterLayerPoint())},_limitCenter:function(t,e,i){if(!i)return t;var n=this.project(t,e),o=this.getSize().divideBy(2),s=new F(n.subtract(o),n.add(o)),h=this._getBoundsOffset(s,i,e);return Math.abs(h.x)<=1&&Math.abs(h.y)<=1?t:this.unproject(n.add(h),e)},_limitOffset:function(t,e){if(!e)return t;var i=this.getPixelBounds(),n=new F(i.min.add(t),i.max.add(t));return t.add(this._getBoundsOffset(n,e))},_getBoundsOffset:function(t,e,i){var n=nt(this.project(e.getNorthEast(),i),this.project(e.getSouthWest(),i)),o=n.min.subtract(t.min),s=n.max.subtract(t.max),h=this._rebound(o.x,-s.x),d=this._rebound(o.y,-s.y);return new M(h,d)},_rebound:function(t,e){return t+e>0?Math.round(t-e)/2:Math.max(0,Math.ceil(t))-Math.max(0,Math.floor(e))},_limitZoom:function(t){var e=this.getMinZoom(),i=this.getMaxZoom(),n=w.any3d?this.options.zoomSnap:1;return n&&(t=Math.round(t/n)*n),Math.max(e,Math.min(i,t))},_onPanTransitionStep:function(){this.fire("move")},_onPanTransitionEnd:function(){j(this._mapPane,"leaflet-pan-anim"),this.fire("moveend")},_tryAnimatedPan:function(t,e){var i=this._getCenterOffset(t)._trunc();return(e&&e.animate)!==!0&&!this.getSize().contains(i)?!1:(this.panBy(i,e),!0)},_createAnimProxy:function(){var t=this._proxy=$("div","leaflet-proxy leaflet-zoom-animated");this._panes.mapPane.appendChild(t),this.on("zoomanim",function(e){var i=Ye,n=this._proxy.style[i];At(this._proxy,this.project(e.center,e.zoom),this.getZoomScale(e.zoom,1)),n===this._proxy.style[i]&&this._animatingZoom&&this._onZoomTransitionEnd()},this),this.on("load moveend",this._animMoveEnd,this),this._on("unload",this._destroyAnimProxy,this)},_destroyAnimProxy:function(){W(this._proxy),this.off("load moveend",this._animMoveEnd,this),delete this._proxy},_animMoveEnd:function(){var t=this.getCenter(),e=this.getZoom();At(this._proxy,this.project(t,e),this.getZoomScale(e,1))},_catchTransitionEnd:function(t){this._animatingZoom&&t.propertyName.indexOf("transform")>=0&&this._onZoomTransitionEnd()},_nothingToAnimate:function(){return!this._container.getElementsByClassName("leaflet-zoom-animated").length},_tryAnimatedZoom:function(t,e,i){if(this._animatingZoom)return!0;if(i=i||{},!this._zoomAnimated||i.animate===!1||this._nothingToAnimate()||Math.abs(e-this._zoom)>this.options.zoomAnimationThreshold)return!1;var n=this.getZoomScale(e),o=this._getCenterOffset(t)._divideBy(1-1/n);return i.animate!==!0&&!this.getSize().contains(o)?!1:(it(function(){this._moveStart(!0,i.noMoveStart||!1)._animateZoom(t,e,!0)},this),!0)},_animateZoom:function(t,e,i,n){this._mapPane&&(i&&(this._animatingZoom=!0,this._animateToCenter=t,this._animateToZoom=e,C(this._mapPane,"leaflet-zoom-anim")),this.fire("zoomanim",{center:t,zoom:e,noUpdate:n}),this._tempFireZoomEvent||(this._tempFireZoomEvent=this._zoom!==this._animateToZoom),this._move(this._animateToCenter,this._animateToZoom,void 0,!0),setTimeout(c(this._onZoomTransitionEnd,this),250))},_onZoomTransitionEnd:function(){this._animatingZoom&&(this._mapPane&&j(this._mapPane,"leaflet-zoom-anim"),this._animatingZoom=!1,this._move(this._animateToCenter,this._animateToZoom,void 0,!0),this._tempFireZoomEvent&&this.fire("zoom"),delete this._tempFireZoomEvent,this.fire("move"),this._moveEnd(!0))}});function Bo(t,e){return new I(t,e)}var ft=bt.extend({options:{position:"topright"},initialize:function(t){P(this,t)},getPosition:function(){return this.options.position},setPosition:function(t){var e=this._map;return e&&e.removeControl(this),this.options.position=t,e&&e.addControl(this),this},getContainer:function(){return this._container},addTo:function(t){this.remove(),this._map=t;var e=this._container=this.onAdd(t),i=this.getPosition(),n=t._controlCorners[i];return C(e,"leaflet-control"),i.indexOf("bottom")!==-1?n.insertBefore(e,n.firstChild):n.appendChild(e),this._map.on("unload",this.remove,this),this},remove:function(){return this._map?(W(this._container),this.onRemove&&this.onRemove(this._map),this._map.off("unload",this.remove,this),this._map=null,this):this},_refocusOnMap:function(t){this._map&&t&&t.screenX>0&&t.screenY>0&&this._map.getContainer().focus()}}),ie=function(t){return new ft(t)};I.include({addControl:function(t){return t.addTo(this),this},removeControl:function(t){return t.remove(),this},_initControlPos:function(){var t=this._controlCorners={},e="leaflet-",i=this._controlContainer=$("div",e+"control-container",this._container);function n(o,s){var h=e+o+" "+e+s;t[o+s]=$("div",h,i)}n("top","left"),n("top","right"),n("bottom","left"),n("bottom","right")},_clearControlPos:function(){for(var t in this._controlCorners)W(this._controlCorners[t]);W(this._controlContainer),delete this._controlCorners,delete this._controlContainer}});var hn=ft.extend({options:{collapsed:!0,position:"topright",autoZIndex:!0,hideSingleBase:!1,sortLayers:!1,sortFunction:function(t,e,i,n){return i<n?-1:n<i?1:0}},initialize:function(t,e,i){P(this,i),this._layerControlInputs=[],this._layers=[],this._lastZIndex=0,this._handlingClick=!1,this._preventClick=!1;for(var n in t)this._addLayer(t[n],n);for(n in e)this._addLayer(e[n],n,!0)},onAdd:function(t){this._initLayout(),this._update(),this._map=t,t.on("zoomend",this._checkDisabledLayers,this);for(var e=0;e<this._layers.length;e++)this._layers[e].layer.on("add remove",this._onLayerChange,this);return this._container},addTo:function(t){return ft.prototype.addTo.call(this,t),this._expandIfNotCollapsed()},onRemove:function(){this._map.off("zoomend",this._checkDisabledLayers,this);for(var t=0;t<this._layers.length;t++)this._layers[t].layer.off("add remove",this._onLayerChange,this)},addBaseLayer:function(t,e){return this._addLayer(t,e),this._map?this._update():this},addOverlay:function(t,e){return this._addLayer(t,e,!0),this._map?this._update():this},removeLayer:function(t){t.off("add remove",this._onLayerChange,this);var e=this._getLayer(f(t));return e&&this._layers.splice(this._layers.indexOf(e),1),this._map?this._update():this},expand:function(){C(this._container,"leaflet-control-layers-expanded"),this._section.style.height=null;var t=this._map.getSize().y-(this._container.offsetTop+50);return t<this._section.clientHeight?(C(this._section,"leaflet-control-layers-scrollbar"),this._section.style.height=t+"px"):j(this._section,"leaflet-control-layers-scrollbar"),this._checkDisabledLayers(),this},collapse:function(){return j(this._container,"leaflet-control-layers-expanded"),this},_initLayout:function(){var t="leaflet-control-layers",e=this._container=$("div",t),i=this.options.collapsed;e.setAttribute("aria-haspopup",!0),ee(e),li(e);var n=this._section=$("section",t+"-list");i&&(this._map.on("click",this.collapse,this),z(e,{mouseenter:this._expandSafely,mouseleave:this.collapse},this));var o=this._layersLink=$("a",t+"-toggle",e);o.href="#",o.title="Layers",o.setAttribute("role","button"),z(o,{keydown:function(s){s.keyCode===13&&this._expandSafely()},click:function(s){X(s),this._expandSafely()}},this),i||this.expand(),this._baseLayersList=$("div",t+"-base",n),this._separator=$("div",t+"-separator",n),this._overlaysList=$("div",t+"-overlays",n),e.appendChild(n)},_getLayer:function(t){for(var e=0;e<this._layers.length;e++)if(this._layers[e]&&f(this._layers[e].layer)===t)return this._layers[e]},_addLayer:function(t,e,i){this._map&&t.on("add remove",this._onLayerChange,this),this._layers.push({layer:t,name:e,overlay:i}),this.options.sortLayers&&this._layers.sort(c(function(n,o){return this.options.sortFunction(n.layer,o.layer,n.name,o.name)},this)),this.options.autoZIndex&&t.setZIndex&&(this._lastZIndex++,t.setZIndex(this._lastZIndex)),this._expandIfNotCollapsed()},_update:function(){if(!this._container)return this;fe(this._baseLayersList),fe(this._overlaysList),this._layerControlInputs=[];var t,e,i,n,o=0;for(i=0;i<this._layers.length;i++)n=this._layers[i],this._addItem(n),e=e||n.overlay,t=t||!n.overlay,o+=n.overlay?0:1;return this.options.hideSingleBase&&(t=t&&o>1,this._baseLayersList.style.display=t?"":"none"),this._separator.style.display=e&&t?"":"none",this},_onLayerChange:function(t){this._handlingClick||this._update();var e=this._getLayer(f(t.target)),i=e.overlay?t.type==="add"?"overlayadd":"overlayremove":t.type==="add"?"baselayerchange":null;i&&this._map.fire(i,e)},_createRadioElement:function(t,e){var i='<input type="radio" class="leaflet-control-layers-selector" name="'+t+'"'+(e?' checked="checked"':"")+"/>",n=document.createElement("div");return n.innerHTML=i,n.firstChild},_addItem:function(t){var e=document.createElement("label"),i=this._map.hasLayer(t.layer),n;t.overlay?(n=document.createElement("input"),n.type="checkbox",n.className="leaflet-control-layers-selector",n.defaultChecked=i):n=this._createRadioElement("leaflet-base-layers_"+f(this),i),this._layerControlInputs.push(n),n.layerId=f(t.layer),z(n,"click",this._onInputClick,this);var o=document.createElement("span");o.innerHTML=" "+t.name;var s=document.createElement("span");e.appendChild(s),s.appendChild(n),s.appendChild(o);var h=t.overlay?this._overlaysList:this._baseLayersList;return h.appendChild(e),this._checkDisabledLayers(),e},_onInputClick:function(){if(!this._preventClick){var t=this._layerControlInputs,e,i,n=[],o=[];this._handlingClick=!0;for(var s=t.length-1;s>=0;s--)e=t[s],i=this._getLayer(e.layerId).layer,e.checked?n.push(i):e.checked||o.push(i);for(s=0;s<o.length;s++)this._map.hasLayer(o[s])&&this._map.removeLayer(o[s]);for(s=0;s<n.length;s++)this._map.hasLayer(n[s])||this._map.addLayer(n[s]);this._handlingClick=!1,this._refocusOnMap()}},_checkDisabledLayers:function(){for(var t=this._layerControlInputs,e,i,n=this._map.getZoom(),o=t.length-1;o>=0;o--)e=t[o],i=this._getLayer(e.layerId).layer,e.disabled=i.options.minZoom!==void 0&&n<i.options.minZoom||i.options.maxZoom!==void 0&&n>i.options.maxZoom},_expandIfNotCollapsed:function(){return this._map&&!this.options.collapsed&&this.expand(),this},_expandSafely:function(){var t=this._section;this._preventClick=!0,z(t,"click",X),this.expand();var e=this;setTimeout(function(){N(t,"click",X),e._preventClick=!1})}}),Ro=function(t,e,i){return new hn(t,e,i)},ui=ft.extend({options:{position:"topleft",zoomInText:'<span aria-hidden="true">+</span>',zoomInTitle:"Zoom in",zoomOutText:'<span aria-hidden="true">&#x2212;</span>',zoomOutTitle:"Zoom out"},onAdd:function(t){var e="leaflet-control-zoom",i=$("div",e+" leaflet-bar"),n=this.options;return this._zoomInButton=this._createButton(n.zoomInText,n.zoomInTitle,e+"-in",i,this._zoomIn),this._zoomOutButton=this._createButton(n.zoomOutText,n.zoomOutTitle,e+"-out",i,this._zoomOut),this._updateDisabled(),t.on("zoomend zoomlevelschange",this._updateDisabled,this),i},onRemove:function(t){t.off("zoomend zoomlevelschange",this._updateDisabled,this)},disable:function(){return this._disabled=!0,this._updateDisabled(),this},enable:function(){return this._disabled=!1,this._updateDisabled(),this},_zoomIn:function(t){!this._disabled&&this._map._zoom<this._map.getMaxZoom()&&this._map.zoomIn(this._map.options.zoomDelta*(t.shiftKey?3:1))},_zoomOut:function(t){!this._disabled&&this._map._zoom>this._map.getMinZoom()&&this._map.zoomOut(this._map.options.zoomDelta*(t.shiftKey?3:1))},_createButton:function(t,e,i,n,o){var s=$("a",i,n);return s.innerHTML=t,s.href="#",s.title=e,s.setAttribute("role","button"),s.setAttribute("aria-label",e),ee(s),z(s,"click",It),z(s,"click",o,this),z(s,"click",this._refocusOnMap,this),s},_updateDisabled:function(){var t=this._map,e="leaflet-disabled";j(this._zoomInButton,e),j(this._zoomOutButton,e),this._zoomInButton.setAttribute("aria-disabled","false"),this._zoomOutButton.setAttribute("aria-disabled","false"),(this._disabled||t._zoom===t.getMinZoom())&&(C(this._zoomOutButton,e),this._zoomOutButton.setAttribute("aria-disabled","true")),(this._disabled||t._zoom===t.getMaxZoom())&&(C(this._zoomInButton,e),this._zoomInButton.setAttribute("aria-disabled","true"))}});I.mergeOptions({zoomControl:!0}),I.addInitHook(function(){this.options.zoomControl&&(this.zoomControl=new ui,this.addControl(this.zoomControl))});var No=function(t){return new ui(t)},un=ft.extend({options:{position:"bottomleft",maxWidth:100,metric:!0,imperial:!0},onAdd:function(t){var e="leaflet-control-scale",i=$("div",e),n=this.options;return this._addScales(n,e+"-line",i),t.on(n.updateWhenIdle?"moveend":"move",this._update,this),t.whenReady(this._update,this),i},onRemove:function(t){t.off(this.options.updateWhenIdle?"moveend":"move",this._update,this)},_addScales:function(t,e,i){t.metric&&(this._mScale=$("div",e,i)),t.imperial&&(this._iScale=$("div",e,i))},_update:function(){var t=this._map,e=t.getSize().y/2,i=t.distance(t.containerPointToLatLng([0,e]),t.containerPointToLatLng([this.options.maxWidth,e]));this._updateScales(i)},_updateScales:function(t){this.options.metric&&t&&this._updateMetric(t),this.options.imperial&&t&&this._updateImperial(t)},_updateMetric:function(t){var e=this._getRoundNum(t),i=e<1e3?e+" m":e/1e3+" km";this._updateScale(this._mScale,i,e/t)},_updateImperial:function(t){var e=t*3.2808399,i,n,o;e>5280?(i=e/5280,n=this._getRoundNum(i),this._updateScale(this._iScale,n+" mi",n/i)):(o=this._getRoundNum(e),this._updateScale(this._iScale,o+" ft",o/e))},_updateScale:function(t,e,i){t.style.width=Math.round(this.options.maxWidth*i)+"px",t.innerHTML=e},_getRoundNum:function(t){var e=Math.pow(10,(Math.floor(t)+"").length-1),i=t/e;return i=i>=10?10:i>=5?5:i>=3?3:i>=2?2:1,e*i}}),Do=function(t){return new un(t)},Ho='<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>',ci=ft.extend({options:{position:"bottomright",prefix:'<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">'+(w.inlineSvg?Ho+" ":"")+"Leaflet</a>"},initialize:function(t){P(this,t),this._attributions={}},onAdd:function(t){t.attributionControl=this,this._container=$("div","leaflet-control-attribution"),ee(this._container);for(var e in t._layers)t._layers[e].getAttribution&&this.addAttribution(t._layers[e].getAttribution());return this._update(),t.on("layeradd",this._addAttribution,this),this._container},onRemove:function(t){t.off("layeradd",this._addAttribution,this)},_addAttribution:function(t){t.layer.getAttribution&&(this.addAttribution(t.layer.getAttribution()),t.layer.once("remove",function(){this.removeAttribution(t.layer.getAttribution())},this))},setPrefix:function(t){return this.options.prefix=t,this._update(),this},addAttribution:function(t){return t?(this._attributions[t]||(this._attributions[t]=0),this._attributions[t]++,this._update(),this):this},removeAttribution:function(t){return t?(this._attributions[t]&&(this._attributions[t]--,this._update()),this):this},_update:function(){if(this._map){var t=[];for(var e in this._attributions)this._attributions[e]&&t.push(e);var i=[];this.options.prefix&&i.push(this.options.prefix),t.length&&i.push(t.join(", ")),this._container.innerHTML=i.join(' <span aria-hidden="true">|</span> ')}}});I.mergeOptions({attributionControl:!0}),I.addInitHook(function(){this.options.attributionControl&&new ci().addTo(this)});var Fo=function(t){return new ci(t)};ft.Layers=hn,ft.Zoom=ui,ft.Scale=un,ft.Attribution=ci,ie.layers=Ro,ie.zoom=No,ie.scale=Do,ie.attribution=Fo;var vt=bt.extend({initialize:function(t){this._map=t},enable:function(){return this._enabled?this:(this._enabled=!0,this.addHooks(),this)},disable:function(){return this._enabled?(this._enabled=!1,this.removeHooks(),this):this},enabled:function(){return!!this._enabled}});vt.addTo=function(t,e){return t.addHandler(e,this),this};var Wo={Events:rt},cn=w.touch?"touchstart mousedown":"mousedown",St=Gt.extend({options:{clickTolerance:3},initialize:function(t,e,i,n){P(this,n),this._element=t,this._dragStartTarget=e||t,this._preventOutline=i},enable:function(){this._enabled||(z(this._dragStartTarget,cn,this._onDown,this),this._enabled=!0)},disable:function(){this._enabled&&(St._dragging===this&&this.finishDrag(!0),N(this._dragStartTarget,cn,this._onDown,this),this._enabled=!1,this._moved=!1)},_onDown:function(t){if(this._enabled&&(this._moved=!1,!Je(this._element,"leaflet-zoom-anim"))){if(t.touches&&t.touches.length!==1){St._dragging===this&&this.finishDrag();return}if(!(St._dragging||t.shiftKey||t.which!==1&&t.button!==1&&!t.touches)&&(St._dragging=this,this._preventOutline&&ni(this._element),ti(),Xt(),!this._moving)){this.fire("down");var e=t.touches?t.touches[0]:t,i=nn(this._element);this._startPoint=new M(e.clientX,e.clientY),this._startPos=Ot(this._element),this._parentScale=oi(i);var n=t.type==="mousedown";z(document,n?"mousemove":"touchmove",this._onMove,this),z(document,n?"mouseup":"touchend touchcancel",this._onUp,this)}}},_onMove:function(t){if(this._enabled){if(t.touches&&t.touches.length>1){this._moved=!0;return}var e=t.touches&&t.touches.length===1?t.touches[0]:t,i=new M(e.clientX,e.clientY)._subtract(this._startPoint);!i.x&&!i.y||Math.abs(i.x)+Math.abs(i.y)<this.options.clickTolerance||(i.x/=this._parentScale.x,i.y/=this._parentScale.y,X(t),this._moved||(this.fire("dragstart"),this._moved=!0,C(document.body,"leaflet-dragging"),this._lastTarget=t.target||t.srcElement,window.SVGElementInstance&&this._lastTarget instanceof window.SVGElementInstance&&(this._lastTarget=this._lastTarget.correspondingUseElement),C(this._lastTarget,"leaflet-drag-target")),this._newPos=this._startPos.add(i),this._moving=!0,this._lastEvent=t,this._updatePosition())}},_updatePosition:function(){var t={originalEvent:this._lastEvent};this.fire("predrag",t),V(this._element,this._newPos),this.fire("drag",t)},_onUp:function(){this._enabled&&this.finishDrag()},finishDrag:function(t){j(document.body,"leaflet-dragging"),this._lastTarget&&(j(this._lastTarget,"leaflet-drag-target"),this._lastTarget=null),N(document,"mousemove touchmove",this._onMove,this),N(document,"mouseup touchend touchcancel",this._onUp,this),ei(),Qt();var e=this._moved&&this._moving;this._moving=!1,St._dragging=!1,e&&this.fire("dragend",{noInertia:t,distance:this._newPos.distanceTo(this._startPos)})}});function dn(t,e,i){var n,o=[1,4,2,8],s,h,d,p,v,x,k,A;for(s=0,x=t.length;s<x;s++)t[s]._code=$t(t[s],e);for(d=0;d<4;d++){for(k=o[d],n=[],s=0,x=t.length,h=x-1;s<x;h=s++)p=t[s],v=t[h],p._code&k?v._code&k||(A=ve(v,p,k,e,i),A._code=$t(A,e),n.push(A)):(v._code&k&&(A=ve(v,p,k,e,i),A._code=$t(A,e),n.push(A)),n.push(p));t=n}return t}function fn(t,e){var i,n,o,s,h,d,p,v,x;if(!t||t.length===0)throw new Error("latlngs not passed");ut(t)||(console.warn("latlngs are not flat! Only the first ring will be used"),t=t[0]);var k=Z([0,0]),A=G(t),et=A.getNorthWest().distanceTo(A.getSouthWest())*A.getNorthEast().distanceTo(A.getNorthWest());et<1700&&(k=di(t));var Y=t.length,ct=[];for(i=0;i<Y;i++){var st=Z(t[i]);ct.push(e.project(Z([st.lat-k.lat,st.lng-k.lng])))}for(d=p=v=0,i=0,n=Y-1;i<Y;n=i++)o=ct[i],s=ct[n],h=o.y*s.x-s.y*o.x,p+=(o.x+s.x)*h,v+=(o.y+s.y)*h,d+=h*3;d===0?x=ct[0]:x=[p/d,v/d];var Ut=e.unproject(T(x));return Z([Ut.lat+k.lat,Ut.lng+k.lng])}function di(t){for(var e=0,i=0,n=0,o=0;o<t.length;o++){var s=Z(t[o]);e+=s.lat,i+=s.lng,n++}return Z([e/n,i/n])}var qo={__proto__:null,clipPolygon:dn,polygonCenter:fn,centroid:di};function pn(t,e){if(!e||!t.length)return t.slice();var i=e*e;return t=Go(t,i),t=Uo(t,i),t}function mn(t,e,i){return Math.sqrt(ne(t,e,i,!0))}function jo(t,e,i){return ne(t,e,i)}function Uo(t,e){var i=t.length,n=typeof Uint8Array<"u"?Uint8Array:Array,o=new n(i);o[0]=o[i-1]=1,fi(t,o,e,0,i-1);var s,h=[];for(s=0;s<i;s++)o[s]&&h.push(t[s]);return h}function fi(t,e,i,n,o){var s=0,h,d,p;for(d=n+1;d<=o-1;d++)p=ne(t[d],t[n],t[o],!0),p>s&&(h=d,s=p);s>i&&(e[h]=1,fi(t,e,i,n,h),fi(t,e,i,h,o))}function Go(t,e){for(var i=[t[0]],n=1,o=0,s=t.length;n<s;n++)Vo(t[n],t[o])>e&&(i.push(t[n]),o=n);return o<s-1&&i.push(t[s-1]),i}var _n;function gn(t,e,i,n,o){var s=n?_n:$t(t,i),h=$t(e,i),d,p,v;for(_n=h;;){if(!(s|h))return[t,e];if(s&h)return!1;d=s||h,p=ve(t,e,d,i,o),v=$t(p,i),d===s?(t=p,s=v):(e=p,h=v)}}function ve(t,e,i,n,o){var s=e.x-t.x,h=e.y-t.y,d=n.min,p=n.max,v,x;return i&8?(v=t.x+s*(p.y-t.y)/h,x=p.y):i&4?(v=t.x+s*(d.y-t.y)/h,x=d.y):i&2?(v=p.x,x=t.y+h*(p.x-t.x)/s):i&1&&(v=d.x,x=t.y+h*(d.x-t.x)/s),new M(v,x,o)}function $t(t,e){var i=0;return t.x<e.min.x?i|=1:t.x>e.max.x&&(i|=2),t.y<e.min.y?i|=4:t.y>e.max.y&&(i|=8),i}function Vo(t,e){var i=e.x-t.x,n=e.y-t.y;return i*i+n*n}function ne(t,e,i,n){var o=e.x,s=e.y,h=i.x-o,d=i.y-s,p=h*h+d*d,v;return p>0&&(v=((t.x-o)*h+(t.y-s)*d)/p,v>1?(o=i.x,s=i.y):v>0&&(o+=h*v,s+=d*v)),h=t.x-o,d=t.y-s,n?h*h+d*d:new M(o,s)}function ut(t){return!q(t[0])||typeof t[0][0]!="object"&&typeof t[0][0]<"u"}function vn(t){return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."),ut(t)}function yn(t,e){var i,n,o,s,h,d,p,v;if(!t||t.length===0)throw new Error("latlngs not passed");ut(t)||(console.warn("latlngs are not flat! Only the first ring will be used"),t=t[0]);var x=Z([0,0]),k=G(t),A=k.getNorthWest().distanceTo(k.getSouthWest())*k.getNorthEast().distanceTo(k.getNorthWest());A<1700&&(x=di(t));var et=t.length,Y=[];for(i=0;i<et;i++){var ct=Z(t[i]);Y.push(e.project(Z([ct.lat-x.lat,ct.lng-x.lng])))}for(i=0,n=0;i<et-1;i++)n+=Y[i].distanceTo(Y[i+1])/2;if(n===0)v=Y[0];else for(i=0,s=0;i<et-1;i++)if(h=Y[i],d=Y[i+1],o=h.distanceTo(d),s+=o,s>n){p=(s-n)/o,v=[d.x-p*(d.x-h.x),d.y-p*(d.y-h.y)];break}var st=e.unproject(T(v));return Z([st.lat+x.lat,st.lng+x.lng])}var Ko={__proto__:null,simplify:pn,pointToSegmentDistance:mn,closestPointOnSegment:jo,clipSegment:gn,_getEdgeIntersection:ve,_getBitCode:$t,_sqClosestPointOnSegment:ne,isFlat:ut,_flat:vn,polylineCenter:yn},pi={project:function(t){return new M(t.lng,t.lat)},unproject:function(t){return new R(t.y,t.x)},bounds:new F([-180,-90],[180,90])},mi={R:6378137,R_MINOR:6356752314245179e-9,bounds:new F([-2003750834279e-5,-1549657073972e-5],[2003750834279e-5,1876465623138e-5]),project:function(t){var e=Math.PI/180,i=this.R,n=t.lat*e,o=this.R_MINOR/i,s=Math.sqrt(1-o*o),h=s*Math.sin(n),d=Math.tan(Math.PI/4-n/2)/Math.pow((1-h)/(1+h),s/2);return n=-i*Math.log(Math.max(d,1e-10)),new M(t.lng*e*i,n)},unproject:function(t){for(var e=180/Math.PI,i=this.R,n=this.R_MINOR/i,o=Math.sqrt(1-n*n),s=Math.exp(-t.y/i),h=Math.PI/2-2*Math.atan(s),d=0,p=.1,v;d<15&&Math.abs(p)>1e-7;d++)v=o*Math.sin(h),v=Math.pow((1-v)/(1+v),o/2),p=Math.PI/2-2*Math.atan(s*v)-h,h+=p;return new R(h*e,t.x*e/i)}},Yo={__proto__:null,LonLat:pi,Mercator:mi,SphericalMercator:He},Jo=r({},zt,{code:"EPSG:3395",projection:mi,transformation:(function(){var t=.5/(Math.PI*mi.R);return Vt(t,.5,-t,.5)})()}),xn=r({},zt,{code:"EPSG:4326",projection:pi,transformation:Vt(1/180,1,-1/180,.5)}),Xo=r({},wt,{projection:pi,transformation:Vt(1,0,-1,0),scale:function(t){return Math.pow(2,t)},zoom:function(t){return Math.log(t)/Math.LN2},distance:function(t,e){var i=e.lng-t.lng,n=e.lat-t.lat;return Math.sqrt(i*i+n*n)},infinite:!0});wt.Earth=zt,wt.EPSG3395=Jo,wt.EPSG3857=We,wt.EPSG900913=no,wt.EPSG4326=xn,wt.Simple=Xo;var pt=Gt.extend({options:{pane:"overlayPane",attribution:null,bubblingMouseEvents:!0},addTo:function(t){return t.addLayer(this),this},remove:function(){return this.removeFrom(this._map||this._mapToAdd)},removeFrom:function(t){return t&&t.removeLayer(this),this},getPane:function(t){return this._map.getPane(t?this.options[t]||t:this.options.pane)},addInteractiveTarget:function(t){return this._map._targets[f(t)]=this,this},removeInteractiveTarget:function(t){return delete this._map._targets[f(t)],this},getAttribution:function(){return this.options.attribution},_layerAdd:function(t){var e=t.target;if(e.hasLayer(this)){if(this._map=e,this._zoomAnimated=e._zoomAnimated,this.getEvents){var i=this.getEvents();e.on(i,this),this.once("remove",function(){e.off(i,this)},this)}this.onAdd(e),this.fire("add"),e.fire("layeradd",{layer:this})}}});I.include({addLayer:function(t){if(!t._layerAdd)throw new Error("The provided object is not a Layer.");var e=f(t);return this._layers[e]?this:(this._layers[e]=t,t._mapToAdd=this,t.beforeAdd&&t.beforeAdd(this),this.whenReady(t._layerAdd,t),this)},removeLayer:function(t){var e=f(t);return this._layers[e]?(this._loaded&&t.onRemove(this),delete this._layers[e],this._loaded&&(this.fire("layerremove",{layer:t}),t.fire("remove")),t._map=t._mapToAdd=null,this):this},hasLayer:function(t){return f(t)in this._layers},eachLayer:function(t,e){for(var i in this._layers)t.call(e,this._layers[i]);return this},_addLayers:function(t){t=t?q(t)?t:[t]:[];for(var e=0,i=t.length;e<i;e++)this.addLayer(t[e])},_addZoomLimit:function(t){(!isNaN(t.options.maxZoom)||!isNaN(t.options.minZoom))&&(this._zoomBoundLayers[f(t)]=t,this._updateZoomLevels())},_removeZoomLimit:function(t){var e=f(t);this._zoomBoundLayers[e]&&(delete this._zoomBoundLayers[e],this._updateZoomLevels())},_updateZoomLevels:function(){var t=1/0,e=-1/0,i=this._getZoomSpan();for(var n in this._zoomBoundLayers){var o=this._zoomBoundLayers[n].options;t=o.minZoom===void 0?t:Math.min(t,o.minZoom),e=o.maxZoom===void 0?e:Math.max(e,o.maxZoom)}this._layersMaxZoom=e===-1/0?void 0:e,this._layersMinZoom=t===1/0?void 0:t,i!==this._getZoomSpan()&&this.fire("zoomlevelschange"),this.options.maxZoom===void 0&&this._layersMaxZoom&&this.getZoom()>this._layersMaxZoom&&this.setZoom(this._layersMaxZoom),this.options.minZoom===void 0&&this._layersMinZoom&&this.getZoom()<this._layersMinZoom&&this.setZoom(this._layersMinZoom)}});var Ht=pt.extend({initialize:function(t,e){P(this,e),this._layers={};var i,n;if(t)for(i=0,n=t.length;i<n;i++)this.addLayer(t[i])},addLayer:function(t){var e=this.getLayerId(t);return this._layers[e]=t,this._map&&this._map.addLayer(t),this},removeLayer:function(t){var e=t in this._layers?t:this.getLayerId(t);return this._map&&this._layers[e]&&this._map.removeLayer(this._layers[e]),delete this._layers[e],this},hasLayer:function(t){var e=typeof t=="number"?t:this.getLayerId(t);return e in this._layers},clearLayers:function(){return this.eachLayer(this.removeLayer,this)},invoke:function(t){var e=Array.prototype.slice.call(arguments,1),i,n;for(i in this._layers)n=this._layers[i],n[t]&&n[t].apply(n,e);return this},onAdd:function(t){this.eachLayer(t.addLayer,t)},onRemove:function(t){this.eachLayer(t.removeLayer,t)},eachLayer:function(t,e){for(var i in this._layers)t.call(e,this._layers[i]);return this},getLayer:function(t){return this._layers[t]},getLayers:function(){var t=[];return this.eachLayer(t.push,t),t},setZIndex:function(t){return this.invoke("setZIndex",t)},getLayerId:function(t){return f(t)}}),Qo=function(t,e){return new Ht(t,e)},Pt=Ht.extend({addLayer:function(t){return this.hasLayer(t)?this:(t.addEventParent(this),Ht.prototype.addLayer.call(this,t),this.fire("layeradd",{layer:t}))},removeLayer:function(t){return this.hasLayer(t)?(t in this._layers&&(t=this._layers[t]),t.removeEventParent(this),Ht.prototype.removeLayer.call(this,t),this.fire("layerremove",{layer:t})):this},setStyle:function(t){return this.invoke("setStyle",t)},bringToFront:function(){return this.invoke("bringToFront")},bringToBack:function(){return this.invoke("bringToBack")},getBounds:function(){var t=new ot;for(var e in this._layers){var i=this._layers[e];t.extend(i.getBounds?i.getBounds():i.getLatLng())}return t}}),ts=function(t,e){return new Pt(t,e)},Ft=bt.extend({options:{popupAnchor:[0,0],tooltipAnchor:[0,0],crossOrigin:!1},initialize:function(t){P(this,t)},createIcon:function(t){return this._createIcon("icon",t)},createShadow:function(t){return this._createIcon("shadow",t)},_createIcon:function(t,e){var i=this._getIconUrl(t);if(!i){if(t==="icon")throw new Error("iconUrl not set in Icon options (see the docs).");return null}var n=this._createImg(i,e&&e.tagName==="IMG"?e:null);return this._setIconStyles(n,t),(this.options.crossOrigin||this.options.crossOrigin==="")&&(n.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),n},_setIconStyles:function(t,e){var i=this.options,n=i[e+"Size"];typeof n=="number"&&(n=[n,n]);var o=T(n),s=T(e==="shadow"&&i.shadowAnchor||i.iconAnchor||o&&o.divideBy(2,!0));t.className="leaflet-marker-"+e+" "+(i.className||""),s&&(t.style.marginLeft=-s.x+"px",t.style.marginTop=-s.y+"px"),o&&(t.style.width=o.x+"px",t.style.height=o.y+"px")},_createImg:function(t,e){return e=e||document.createElement("img"),e.src=t,e},_getIconUrl:function(t){return w.retina&&this.options[t+"RetinaUrl"]||this.options[t+"Url"]}});function es(t){return new Ft(t)}var oe=Ft.extend({options:{iconUrl:"marker-icon.png",iconRetinaUrl:"marker-icon-2x.png",shadowUrl:"marker-shadow.png",iconSize:[25,41],iconAnchor:[12,41],popupAnchor:[1,-34],tooltipAnchor:[16,-28],shadowSize:[41,41]},_getIconUrl:function(t){return typeof oe.imagePath!="string"&&(oe.imagePath=this._detectIconPath()),(this.options.imagePath||oe.imagePath)+Ft.prototype._getIconUrl.call(this,t)},_stripUrl:function(t){var e=function(i,n,o){var s=n.exec(i);return s&&s[o]};return t=e(t,/^url\((['"])?(.+)\1\)$/,2),t&&e(t,/^(.*)marker-icon\.png$/,1)},_detectIconPath:function(){var t=$("div","leaflet-default-icon-path",document.body),e=Jt(t,"background-image")||Jt(t,"backgroundImage");if(document.body.removeChild(t),e=this._stripUrl(e),e)return e;var i=document.querySelector('link[href$="leaflet.css"]');return i?i.href.substring(0,i.href.length-11-1):""}}),bn=vt.extend({initialize:function(t){this._marker=t},addHooks:function(){var t=this._marker._icon;this._draggable||(this._draggable=new St(t,t,!0)),this._draggable.on({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).enable(),C(t,"leaflet-marker-draggable")},removeHooks:function(){this._draggable.off({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).disable(),this._marker._icon&&j(this._marker._icon,"leaflet-marker-draggable")},moved:function(){return this._draggable&&this._draggable._moved},_adjustPan:function(t){var e=this._marker,i=e._map,n=this._marker.options.autoPanSpeed,o=this._marker.options.autoPanPadding,s=Ot(e._icon),h=i.getPixelBounds(),d=i.getPixelOrigin(),p=nt(h.min._subtract(d).add(o),h.max._subtract(d).subtract(o));if(!p.contains(s)){var v=T((Math.max(p.max.x,s.x)-p.max.x)/(h.max.x-p.max.x)-(Math.min(p.min.x,s.x)-p.min.x)/(h.min.x-p.min.x),(Math.max(p.max.y,s.y)-p.max.y)/(h.max.y-p.max.y)-(Math.min(p.min.y,s.y)-p.min.y)/(h.min.y-p.min.y)).multiplyBy(n);i.panBy(v,{animate:!1}),this._draggable._newPos._add(v),this._draggable._startPos._add(v),V(e._icon,this._draggable._newPos),this._onDrag(t),this._panRequest=it(this._adjustPan.bind(this,t))}},_onDragStart:function(){this._oldLatLng=this._marker.getLatLng(),this._marker.closePopup&&this._marker.closePopup(),this._marker.fire("movestart").fire("dragstart")},_onPreDrag:function(t){this._marker.options.autoPan&&(lt(this._panRequest),this._panRequest=it(this._adjustPan.bind(this,t)))},_onDrag:function(t){var e=this._marker,i=e._shadow,n=Ot(e._icon),o=e._map.layerPointToLatLng(n);i&&V(i,n),e._latlng=o,t.latlng=o,t.oldLatLng=this._oldLatLng,e.fire("move",t).fire("drag",t)},_onDragEnd:function(t){lt(this._panRequest),delete this._oldLatLng,this._marker.fire("moveend").fire("dragend",t)}}),ye=pt.extend({options:{icon:new oe,interactive:!0,keyboard:!0,title:"",alt:"Marker",zIndexOffset:0,opacity:1,riseOnHover:!1,riseOffset:250,pane:"markerPane",shadowPane:"shadowPane",bubblingMouseEvents:!1,autoPanOnFocus:!0,draggable:!1,autoPan:!1,autoPanPadding:[50,50],autoPanSpeed:10},initialize:function(t,e){P(this,e),this._latlng=Z(t)},onAdd:function(t){this._zoomAnimated=this._zoomAnimated&&t.options.markerZoomAnimation,this._zoomAnimated&&t.on("zoomanim",this._animateZoom,this),this._initIcon(),this.update()},onRemove:function(t){this.dragging&&this.dragging.enabled()&&(this.options.draggable=!0,this.dragging.removeHooks()),delete this.dragging,this._zoomAnimated&&t.off("zoomanim",this._animateZoom,this),this._removeIcon(),this._removeShadow()},getEvents:function(){return{zoom:this.update,viewreset:this.update}},getLatLng:function(){return this._latlng},setLatLng:function(t){var e=this._latlng;return this._latlng=Z(t),this.update(),this.fire("move",{oldLatLng:e,latlng:this._latlng})},setZIndexOffset:function(t){return this.options.zIndexOffset=t,this.update()},getIcon:function(){return this.options.icon},setIcon:function(t){return this.options.icon=t,this._map&&(this._initIcon(),this.update()),this._popup&&this.bindPopup(this._popup,this._popup.options),this},getElement:function(){return this._icon},update:function(){if(this._icon&&this._map){var t=this._map.latLngToLayerPoint(this._latlng).round();this._setPos(t)}return this},_initIcon:function(){var t=this.options,e="leaflet-zoom-"+(this._zoomAnimated?"animated":"hide"),i=t.icon.createIcon(this._icon),n=!1;i!==this._icon&&(this._icon&&this._removeIcon(),n=!0,t.title&&(i.title=t.title),i.tagName==="IMG"&&(i.alt=t.alt||"")),C(i,e),t.keyboard&&(i.tabIndex="0",i.setAttribute("role","button")),this._icon=i,t.riseOnHover&&this.on({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&z(i,"focus",this._panOnFocus,this);var o=t.icon.createShadow(this._shadow),s=!1;o!==this._shadow&&(this._removeShadow(),s=!0),o&&(C(o,e),o.alt=""),this._shadow=o,t.opacity<1&&this._updateOpacity(),n&&this.getPane().appendChild(this._icon),this._initInteraction(),o&&s&&this.getPane(t.shadowPane).appendChild(this._shadow)},_removeIcon:function(){this.options.riseOnHover&&this.off({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&N(this._icon,"focus",this._panOnFocus,this),W(this._icon),this.removeInteractiveTarget(this._icon),this._icon=null},_removeShadow:function(){this._shadow&&W(this._shadow),this._shadow=null},_setPos:function(t){this._icon&&V(this._icon,t),this._shadow&&V(this._shadow,t),this._zIndex=t.y+this.options.zIndexOffset,this._resetZIndex()},_updateZIndex:function(t){this._icon&&(this._icon.style.zIndex=this._zIndex+t)},_animateZoom:function(t){var e=this._map._latLngToNewLayerPoint(this._latlng,t.zoom,t.center).round();this._setPos(e)},_initInteraction:function(){if(this.options.interactive&&(C(this._icon,"leaflet-interactive"),this.addInteractiveTarget(this._icon),bn)){var t=this.options.draggable;this.dragging&&(t=this.dragging.enabled(),this.dragging.disable()),this.dragging=new bn(this),t&&this.dragging.enable()}},setOpacity:function(t){return this.options.opacity=t,this._map&&this._updateOpacity(),this},_updateOpacity:function(){var t=this.options.opacity;this._icon&&ht(this._icon,t),this._shadow&&ht(this._shadow,t)},_bringToFront:function(){this._updateZIndex(this.options.riseOffset)},_resetZIndex:function(){this._updateZIndex(0)},_panOnFocus:function(){var t=this._map;if(t){var e=this.options.icon.options,i=e.iconSize?T(e.iconSize):T(0,0),n=e.iconAnchor?T(e.iconAnchor):T(0,0);t.panInside(this._latlng,{paddingTopLeft:n,paddingBottomRight:i.subtract(n)})}},_getPopupAnchor:function(){return this.options.icon.options.popupAnchor},_getTooltipAnchor:function(){return this.options.icon.options.tooltipAnchor}});function is(t,e){return new ye(t,e)}var Ct=pt.extend({options:{stroke:!0,color:"#3388ff",weight:3,opacity:1,lineCap:"round",lineJoin:"round",dashArray:null,dashOffset:null,fill:!1,fillColor:null,fillOpacity:.2,fillRule:"evenodd",interactive:!0,bubblingMouseEvents:!0},beforeAdd:function(t){this._renderer=t.getRenderer(this)},onAdd:function(){this._renderer._initPath(this),this._reset(),this._renderer._addPath(this)},onRemove:function(){this._renderer._removePath(this)},redraw:function(){return this._map&&this._renderer._updatePath(this),this},setStyle:function(t){return P(this,t),this._renderer&&(this._renderer._updateStyle(this),this.options.stroke&&t&&Object.prototype.hasOwnProperty.call(t,"weight")&&this._updateBounds()),this},bringToFront:function(){return this._renderer&&this._renderer._bringToFront(this),this},bringToBack:function(){return this._renderer&&this._renderer._bringToBack(this),this},getElement:function(){return this._path},_reset:function(){this._project(),this._update()},_clickTolerance:function(){return(this.options.stroke?this.options.weight/2:0)+(this._renderer.options.tolerance||0)}}),xe=Ct.extend({options:{fill:!0,radius:10},initialize:function(t,e){P(this,e),this._latlng=Z(t),this._radius=this.options.radius},setLatLng:function(t){var e=this._latlng;return this._latlng=Z(t),this.redraw(),this.fire("move",{oldLatLng:e,latlng:this._latlng})},getLatLng:function(){return this._latlng},setRadius:function(t){return this.options.radius=this._radius=t,this.redraw()},getRadius:function(){return this._radius},setStyle:function(t){var e=t&&t.radius||this._radius;return Ct.prototype.setStyle.call(this,t),this.setRadius(e),this},_project:function(){this._point=this._map.latLngToLayerPoint(this._latlng),this._updateBounds()},_updateBounds:function(){var t=this._radius,e=this._radiusY||t,i=this._clickTolerance(),n=[t+i,e+i];this._pxBounds=new F(this._point.subtract(n),this._point.add(n))},_update:function(){this._map&&this._updatePath()},_updatePath:function(){this._renderer._updateCircle(this)},_empty:function(){return this._radius&&!this._renderer._bounds.intersects(this._pxBounds)},_containsPoint:function(t){return t.distanceTo(this._point)<=this._radius+this._clickTolerance()}});function ns(t,e){return new xe(t,e)}var _i=xe.extend({initialize:function(t,e,i){if(typeof e=="number"&&(e=r({},i,{radius:e})),P(this,e),this._latlng=Z(t),isNaN(this.options.radius))throw new Error("Circle radius cannot be NaN");this._mRadius=this.options.radius},setRadius:function(t){return this._mRadius=t,this.redraw()},getRadius:function(){return this._mRadius},getBounds:function(){var t=[this._radius,this._radiusY||this._radius];return new ot(this._map.layerPointToLatLng(this._point.subtract(t)),this._map.layerPointToLatLng(this._point.add(t)))},setStyle:Ct.prototype.setStyle,_project:function(){var t=this._latlng.lng,e=this._latlng.lat,i=this._map,n=i.options.crs;if(n.distance===zt.distance){var o=Math.PI/180,s=this._mRadius/zt.R/o,h=i.project([e+s,t]),d=i.project([e-s,t]),p=h.add(d).divideBy(2),v=i.unproject(p).lat,x=Math.acos((Math.cos(s*o)-Math.sin(e*o)*Math.sin(v*o))/(Math.cos(e*o)*Math.cos(v*o)))/o;(isNaN(x)||x===0)&&(x=s/Math.cos(Math.PI/180*e)),this._point=p.subtract(i.getPixelOrigin()),this._radius=isNaN(x)?0:p.x-i.project([v,t-x]).x,this._radiusY=p.y-h.y}else{var k=n.unproject(n.project(this._latlng).subtract([this._mRadius,0]));this._point=i.latLngToLayerPoint(this._latlng),this._radius=this._point.x-i.latLngToLayerPoint(k).x}this._updateBounds()}});function os(t,e,i){return new _i(t,e,i)}var Lt=Ct.extend({options:{smoothFactor:1,noClip:!1},initialize:function(t,e){P(this,e),this._setLatLngs(t)},getLatLngs:function(){return this._latlngs},setLatLngs:function(t){return this._setLatLngs(t),this.redraw()},isEmpty:function(){return!this._latlngs.length},closestLayerPoint:function(t){for(var e=1/0,i=null,n=ne,o,s,h=0,d=this._parts.length;h<d;h++)for(var p=this._parts[h],v=1,x=p.length;v<x;v++){o=p[v-1],s=p[v];var k=n(t,o,s,!0);k<e&&(e=k,i=n(t,o,s))}return i&&(i.distance=Math.sqrt(e)),i},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return yn(this._defaultShape(),this._map.options.crs)},getBounds:function(){return this._bounds},addLatLng:function(t,e){return e=e||this._defaultShape(),t=Z(t),e.push(t),this._bounds.extend(t),this.redraw()},_setLatLngs:function(t){this._bounds=new ot,this._latlngs=this._convertLatLngs(t)},_defaultShape:function(){return ut(this._latlngs)?this._latlngs:this._latlngs[0]},_convertLatLngs:function(t){for(var e=[],i=ut(t),n=0,o=t.length;n<o;n++)i?(e[n]=Z(t[n]),this._bounds.extend(e[n])):e[n]=this._convertLatLngs(t[n]);return e},_project:function(){var t=new F;this._rings=[],this._projectLatlngs(this._latlngs,this._rings,t),this._bounds.isValid()&&t.isValid()&&(this._rawPxBounds=t,this._updateBounds())},_updateBounds:function(){var t=this._clickTolerance(),e=new M(t,t);this._rawPxBounds&&(this._pxBounds=new F([this._rawPxBounds.min.subtract(e),this._rawPxBounds.max.add(e)]))},_projectLatlngs:function(t,e,i){var n=t[0]instanceof R,o=t.length,s,h;if(n){for(h=[],s=0;s<o;s++)h[s]=this._map.latLngToLayerPoint(t[s]),i.extend(h[s]);e.push(h)}else for(s=0;s<o;s++)this._projectLatlngs(t[s],e,i)},_clipPoints:function(){var t=this._renderer._bounds;if(this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(t))){if(this.options.noClip){this._parts=this._rings;return}var e=this._parts,i,n,o,s,h,d,p;for(i=0,o=0,s=this._rings.length;i<s;i++)for(p=this._rings[i],n=0,h=p.length;n<h-1;n++)d=gn(p[n],p[n+1],t,n,!0),d&&(e[o]=e[o]||[],e[o].push(d[0]),(d[1]!==p[n+1]||n===h-2)&&(e[o].push(d[1]),o++))}},_simplifyPoints:function(){for(var t=this._parts,e=this.options.smoothFactor,i=0,n=t.length;i<n;i++)t[i]=pn(t[i],e)},_update:function(){this._map&&(this._clipPoints(),this._simplifyPoints(),this._updatePath())},_updatePath:function(){this._renderer._updatePoly(this)},_containsPoint:function(t,e){var i,n,o,s,h,d,p=this._clickTolerance();if(!this._pxBounds||!this._pxBounds.contains(t))return!1;for(i=0,s=this._parts.length;i<s;i++)for(d=this._parts[i],n=0,h=d.length,o=h-1;n<h;o=n++)if(!(!e&&n===0)&&mn(t,d[o],d[n])<=p)return!0;return!1}});function ss(t,e){return new Lt(t,e)}Lt._flat=vn;var Wt=Lt.extend({options:{fill:!0},isEmpty:function(){return!this._latlngs.length||!this._latlngs[0].length},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return fn(this._defaultShape(),this._map.options.crs)},_convertLatLngs:function(t){var e=Lt.prototype._convertLatLngs.call(this,t),i=e.length;return i>=2&&e[0]instanceof R&&e[0].equals(e[i-1])&&e.pop(),e},_setLatLngs:function(t){Lt.prototype._setLatLngs.call(this,t),ut(this._latlngs)&&(this._latlngs=[this._latlngs])},_defaultShape:function(){return ut(this._latlngs[0])?this._latlngs[0]:this._latlngs[0][0]},_clipPoints:function(){var t=this._renderer._bounds,e=this.options.weight,i=new M(e,e);if(t=new F(t.min.subtract(i),t.max.add(i)),this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(t))){if(this.options.noClip){this._parts=this._rings;return}for(var n=0,o=this._rings.length,s;n<o;n++)s=dn(this._rings[n],t,!0),s.length&&this._parts.push(s)}},_updatePath:function(){this._renderer._updatePoly(this,!0)},_containsPoint:function(t){var e=!1,i,n,o,s,h,d,p,v;if(!this._pxBounds||!this._pxBounds.contains(t))return!1;for(s=0,p=this._parts.length;s<p;s++)for(i=this._parts[s],h=0,v=i.length,d=v-1;h<v;d=h++)n=i[h],o=i[d],n.y>t.y!=o.y>t.y&&t.x<(o.x-n.x)*(t.y-n.y)/(o.y-n.y)+n.x&&(e=!e);return e||Lt.prototype._containsPoint.call(this,t,!0)}});function as(t,e){return new Wt(t,e)}var kt=Pt.extend({initialize:function(t,e){P(this,e),this._layers={},t&&this.addData(t)},addData:function(t){var e=q(t)?t:t.features,i,n,o;if(e){for(i=0,n=e.length;i<n;i++)o=e[i],(o.geometries||o.geometry||o.features||o.coordinates)&&this.addData(o);return this}var s=this.options;if(s.filter&&!s.filter(t))return this;var h=be(t,s);return h?(h.feature=Le(t),h.defaultOptions=h.options,this.resetStyle(h),s.onEachFeature&&s.onEachFeature(t,h),this.addLayer(h)):this},resetStyle:function(t){return t===void 0?this.eachLayer(this.resetStyle,this):(t.options=r({},t.defaultOptions),this._setLayerStyle(t,this.options.style),this)},setStyle:function(t){return this.eachLayer(function(e){this._setLayerStyle(e,t)},this)},_setLayerStyle:function(t,e){t.setStyle&&(typeof e=="function"&&(e=e(t.feature)),t.setStyle(e))}});function be(t,e){var i=t.type==="Feature"?t.geometry:t,n=i?i.coordinates:null,o=[],s=e&&e.pointToLayer,h=e&&e.coordsToLatLng||gi,d,p,v,x;if(!n&&!i)return null;switch(i.type){case"Point":return d=h(n),wn(s,t,d,e);case"MultiPoint":for(v=0,x=n.length;v<x;v++)d=h(n[v]),o.push(wn(s,t,d,e));return new Pt(o);case"LineString":case"MultiLineString":return p=we(n,i.type==="LineString"?0:1,h),new Lt(p,e);case"Polygon":case"MultiPolygon":return p=we(n,i.type==="Polygon"?1:2,h),new Wt(p,e);case"GeometryCollection":for(v=0,x=i.geometries.length;v<x;v++){var k=be({geometry:i.geometries[v],type:"Feature",properties:t.properties},e);k&&o.push(k)}return new Pt(o);case"FeatureCollection":for(v=0,x=i.features.length;v<x;v++){var A=be(i.features[v],e);A&&o.push(A)}return new Pt(o);default:throw new Error("Invalid GeoJSON object.")}}function wn(t,e,i,n){return t?t(e,i):new ye(i,n&&n.markersInheritOptions&&n)}function gi(t){return new R(t[1],t[0],t[2])}function we(t,e,i){for(var n=[],o=0,s=t.length,h;o<s;o++)h=e?we(t[o],e-1,i):(i||gi)(t[o]),n.push(h);return n}function vi(t,e){return t=Z(t),t.alt!==void 0?[S(t.lng,e),S(t.lat,e),S(t.alt,e)]:[S(t.lng,e),S(t.lat,e)]}function Pe(t,e,i,n){for(var o=[],s=0,h=t.length;s<h;s++)o.push(e?Pe(t[s],ut(t[s])?0:e-1,i,n):vi(t[s],n));return!e&&i&&o.length>0&&o.push(o[0].slice()),o}function qt(t,e){return t.feature?r({},t.feature,{geometry:e}):Le(e)}function Le(t){return t.type==="Feature"||t.type==="FeatureCollection"?t:{type:"Feature",properties:{},geometry:t}}var yi={toGeoJSON:function(t){return qt(this,{type:"Point",coordinates:vi(this.getLatLng(),t)})}};ye.include(yi),_i.include(yi),xe.include(yi),Lt.include({toGeoJSON:function(t){var e=!ut(this._latlngs),i=Pe(this._latlngs,e?1:0,!1,t);return qt(this,{type:(e?"Multi":"")+"LineString",coordinates:i})}}),Wt.include({toGeoJSON:function(t){var e=!ut(this._latlngs),i=e&&!ut(this._latlngs[0]),n=Pe(this._latlngs,i?2:e?1:0,!0,t);return e||(n=[n]),qt(this,{type:(i?"Multi":"")+"Polygon",coordinates:n})}}),Ht.include({toMultiPoint:function(t){var e=[];return this.eachLayer(function(i){e.push(i.toGeoJSON(t).geometry.coordinates)}),qt(this,{type:"MultiPoint",coordinates:e})},toGeoJSON:function(t){var e=this.feature&&this.feature.geometry&&this.feature.geometry.type;if(e==="MultiPoint")return this.toMultiPoint(t);var i=e==="GeometryCollection",n=[];return this.eachLayer(function(o){if(o.toGeoJSON){var s=o.toGeoJSON(t);if(i)n.push(s.geometry);else{var h=Le(s);h.type==="FeatureCollection"?n.push.apply(n,h.features):n.push(h)}}}),i?qt(this,{geometries:n,type:"GeometryCollection"}):{type:"FeatureCollection",features:n}}});function Pn(t,e){return new kt(t,e)}var rs=Pn,ke=pt.extend({options:{opacity:1,alt:"",interactive:!1,crossOrigin:!1,errorOverlayUrl:"",zIndex:1,className:""},initialize:function(t,e,i){this._url=t,this._bounds=G(e),P(this,i)},onAdd:function(){this._image||(this._initImage(),this.options.opacity<1&&this._updateOpacity()),this.options.interactive&&(C(this._image,"leaflet-interactive"),this.addInteractiveTarget(this._image)),this.getPane().appendChild(this._image),this._reset()},onRemove:function(){W(this._image),this.options.interactive&&this.removeInteractiveTarget(this._image)},setOpacity:function(t){return this.options.opacity=t,this._image&&this._updateOpacity(),this},setStyle:function(t){return t.opacity&&this.setOpacity(t.opacity),this},bringToFront:function(){return this._map&&Nt(this._image),this},bringToBack:function(){return this._map&&Dt(this._image),this},setUrl:function(t){return this._url=t,this._image&&(this._image.src=t),this},setBounds:function(t){return this._bounds=G(t),this._map&&this._reset(),this},getEvents:function(){var t={zoom:this._reset,viewreset:this._reset};return this._zoomAnimated&&(t.zoomanim=this._animateZoom),t},setZIndex:function(t){return this.options.zIndex=t,this._updateZIndex(),this},getBounds:function(){return this._bounds},getElement:function(){return this._image},_initImage:function(){var t=this._url.tagName==="IMG",e=this._image=t?this._url:$("img");if(C(e,"leaflet-image-layer"),this._zoomAnimated&&C(e,"leaflet-zoom-animated"),this.options.className&&C(e,this.options.className),e.onselectstart=m,e.onmousemove=m,e.onload=c(this.fire,this,"load"),e.onerror=c(this._overlayOnError,this,"error"),(this.options.crossOrigin||this.options.crossOrigin==="")&&(e.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),this.options.zIndex&&this._updateZIndex(),t){this._url=e.src;return}e.src=this._url,e.alt=this.options.alt},_animateZoom:function(t){var e=this._map.getZoomScale(t.zoom),i=this._map._latLngBoundsToNewLayerBounds(this._bounds,t.zoom,t.center).min;At(this._image,i,e)},_reset:function(){var t=this._image,e=new F(this._map.latLngToLayerPoint(this._bounds.getNorthWest()),this._map.latLngToLayerPoint(this._bounds.getSouthEast())),i=e.getSize();V(t,e.min),t.style.width=i.x+"px",t.style.height=i.y+"px"},_updateOpacity:function(){ht(this._image,this.options.opacity)},_updateZIndex:function(){this._image&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._image.style.zIndex=this.options.zIndex)},_overlayOnError:function(){this.fire("error");var t=this.options.errorOverlayUrl;t&&this._url!==t&&(this._url=t,this._image.src=t)},getCenter:function(){return this._bounds.getCenter()}}),ls=function(t,e,i){return new ke(t,e,i)},Ln=ke.extend({options:{autoplay:!0,loop:!0,keepAspectRatio:!0,muted:!1,playsInline:!0},_initImage:function(){var t=this._url.tagName==="VIDEO",e=this._image=t?this._url:$("video");if(C(e,"leaflet-image-layer"),this._zoomAnimated&&C(e,"leaflet-zoom-animated"),this.options.className&&C(e,this.options.className),e.onselectstart=m,e.onmousemove=m,e.onloadeddata=c(this.fire,this,"load"),t){for(var i=e.getElementsByTagName("source"),n=[],o=0;o<i.length;o++)n.push(i[o].src);this._url=i.length>0?n:[e.src];return}q(this._url)||(this._url=[this._url]),!this.options.keepAspectRatio&&Object.prototype.hasOwnProperty.call(e.style,"objectFit")&&(e.style.objectFit="fill"),e.autoplay=!!this.options.autoplay,e.loop=!!this.options.loop,e.muted=!!this.options.muted,e.playsInline=!!this.options.playsInline;for(var s=0;s<this._url.length;s++){var h=$("source");h.src=this._url[s],e.appendChild(h)}}});function hs(t,e,i){return new Ln(t,e,i)}var kn=ke.extend({_initImage:function(){var t=this._image=this._url;C(t,"leaflet-image-layer"),this._zoomAnimated&&C(t,"leaflet-zoom-animated"),this.options.className&&C(t,this.options.className),t.onselectstart=m,t.onmousemove=m}});function us(t,e,i){return new kn(t,e,i)}var yt=pt.extend({options:{interactive:!1,offset:[0,0],className:"",pane:void 0,content:""},initialize:function(t,e){t&&(t instanceof R||q(t))?(this._latlng=Z(t),P(this,e)):(P(this,t),this._source=e),this.options.content&&(this._content=this.options.content)},openOn:function(t){return t=arguments.length?t:this._source._map,t.hasLayer(this)||t.addLayer(this),this},close:function(){return this._map&&this._map.removeLayer(this),this},toggle:function(t){return this._map?this.close():(arguments.length?this._source=t:t=this._source,this._prepareOpen(),this.openOn(t._map)),this},onAdd:function(t){this._zoomAnimated=t._zoomAnimated,this._container||this._initLayout(),t._fadeAnimated&&ht(this._container,0),clearTimeout(this._removeTimeout),this.getPane().appendChild(this._container),this.update(),t._fadeAnimated&&ht(this._container,1),this.bringToFront(),this.options.interactive&&(C(this._container,"leaflet-interactive"),this.addInteractiveTarget(this._container))},onRemove:function(t){t._fadeAnimated?(ht(this._container,0),this._removeTimeout=setTimeout(c(W,void 0,this._container),200)):W(this._container),this.options.interactive&&(j(this._container,"leaflet-interactive"),this.removeInteractiveTarget(this._container))},getLatLng:function(){return this._latlng},setLatLng:function(t){return this._latlng=Z(t),this._map&&(this._updatePosition(),this._adjustPan()),this},getContent:function(){return this._content},setContent:function(t){return this._content=t,this.update(),this},getElement:function(){return this._container},update:function(){this._map&&(this._container.style.visibility="hidden",this._updateContent(),this._updateLayout(),this._updatePosition(),this._container.style.visibility="",this._adjustPan())},getEvents:function(){var t={zoom:this._updatePosition,viewreset:this._updatePosition};return this._zoomAnimated&&(t.zoomanim=this._animateZoom),t},isOpen:function(){return!!this._map&&this._map.hasLayer(this)},bringToFront:function(){return this._map&&Nt(this._container),this},bringToBack:function(){return this._map&&Dt(this._container),this},_prepareOpen:function(t){var e=this._source;if(!e._map)return!1;if(e instanceof Pt){e=null;var i=this._source._layers;for(var n in i)if(i[n]._map){e=i[n];break}if(!e)return!1;this._source=e}if(!t)if(e.getCenter)t=e.getCenter();else if(e.getLatLng)t=e.getLatLng();else if(e.getBounds)t=e.getBounds().getCenter();else throw new Error("Unable to get source layer LatLng.");return this.setLatLng(t),this._map&&this.update(),!0},_updateContent:function(){if(this._content){var t=this._contentNode,e=typeof this._content=="function"?this._content(this._source||this):this._content;if(typeof e=="string")t.innerHTML=e;else{for(;t.hasChildNodes();)t.removeChild(t.firstChild);t.appendChild(e)}this.fire("contentupdate")}},_updatePosition:function(){if(this._map){var t=this._map.latLngToLayerPoint(this._latlng),e=T(this.options.offset),i=this._getAnchor();this._zoomAnimated?V(this._container,t.add(i)):e=e.add(t).add(i);var n=this._containerBottom=-e.y,o=this._containerLeft=-Math.round(this._containerWidth/2)+e.x;this._container.style.bottom=n+"px",this._container.style.left=o+"px"}},_getAnchor:function(){return[0,0]}});I.include({_initOverlay:function(t,e,i,n){var o=e;return o instanceof t||(o=new t(n).setContent(e)),i&&o.setLatLng(i),o}}),pt.include({_initOverlay:function(t,e,i,n){var o=i;return o instanceof t?(P(o,n),o._source=this):(o=e&&!n?e:new t(n,this),o.setContent(i)),o}});var Te=yt.extend({options:{pane:"popupPane",offset:[0,7],maxWidth:300,minWidth:50,maxHeight:null,autoPan:!0,autoPanPaddingTopLeft:null,autoPanPaddingBottomRight:null,autoPanPadding:[5,5],keepInView:!1,closeButton:!0,autoClose:!0,closeOnEscapeKey:!0,className:""},openOn:function(t){return t=arguments.length?t:this._source._map,!t.hasLayer(this)&&t._popup&&t._popup.options.autoClose&&t.removeLayer(t._popup),t._popup=this,yt.prototype.openOn.call(this,t)},onAdd:function(t){yt.prototype.onAdd.call(this,t),t.fire("popupopen",{popup:this}),this._source&&(this._source.fire("popupopen",{popup:this},!0),this._source instanceof Ct||this._source.on("preclick",Zt))},onRemove:function(t){yt.prototype.onRemove.call(this,t),t.fire("popupclose",{popup:this}),this._source&&(this._source.fire("popupclose",{popup:this},!0),this._source instanceof Ct||this._source.off("preclick",Zt))},getEvents:function(){var t=yt.prototype.getEvents.call(this);return(this.options.closeOnClick!==void 0?this.options.closeOnClick:this._map.options.closePopupOnClick)&&(t.preclick=this.close),this.options.keepInView&&(t.moveend=this._adjustPan),t},_initLayout:function(){var t="leaflet-popup",e=this._container=$("div",t+" "+(this.options.className||"")+" leaflet-zoom-animated"),i=this._wrapper=$("div",t+"-content-wrapper",e);if(this._contentNode=$("div",t+"-content",i),ee(e),li(this._contentNode),z(e,"contextmenu",Zt),this._tipContainer=$("div",t+"-tip-container",e),this._tip=$("div",t+"-tip",this._tipContainer),this.options.closeButton){var n=this._closeButton=$("a",t+"-close-button",e);n.setAttribute("role","button"),n.setAttribute("aria-label","Close popup"),n.href="#close",n.innerHTML='<span aria-hidden="true">&#215;</span>',z(n,"click",function(o){X(o),this.close()},this)}},_updateLayout:function(){var t=this._contentNode,e=t.style;e.width="",e.whiteSpace="nowrap";var i=t.offsetWidth;i=Math.min(i,this.options.maxWidth),i=Math.max(i,this.options.minWidth),e.width=i+1+"px",e.whiteSpace="",e.height="";var n=t.offsetHeight,o=this.options.maxHeight,s="leaflet-popup-scrolled";o&&n>o?(e.height=o+"px",C(t,s)):j(t,s),this._containerWidth=this._container.offsetWidth},_animateZoom:function(t){var e=this._map._latLngToNewLayerPoint(this._latlng,t.zoom,t.center),i=this._getAnchor();V(this._container,e.add(i))},_adjustPan:function(){if(this.options.autoPan){if(this._map._panAnim&&this._map._panAnim.stop(),this._autopanning){this._autopanning=!1;return}var t=this._map,e=parseInt(Jt(this._container,"marginBottom"),10)||0,i=this._container.offsetHeight+e,n=this._containerWidth,o=new M(this._containerLeft,-i-this._containerBottom);o._add(Ot(this._container));var s=t.layerPointToContainerPoint(o),h=T(this.options.autoPanPadding),d=T(this.options.autoPanPaddingTopLeft||h),p=T(this.options.autoPanPaddingBottomRight||h),v=t.getSize(),x=0,k=0;s.x+n+p.x>v.x&&(x=s.x+n-v.x+p.x),s.x-x-d.x<0&&(x=s.x-d.x),s.y+i+p.y>v.y&&(k=s.y+i-v.y+p.y),s.y-k-d.y<0&&(k=s.y-d.y),(x||k)&&(this.options.keepInView&&(this._autopanning=!0),t.fire("autopanstart").panBy([x,k]))}},_getAnchor:function(){return T(this._source&&this._source._getPopupAnchor?this._source._getPopupAnchor():[0,0])}}),cs=function(t,e){return new Te(t,e)};I.mergeOptions({closePopupOnClick:!0}),I.include({openPopup:function(t,e,i){return this._initOverlay(Te,t,e,i).openOn(this),this},closePopup:function(t){return t=arguments.length?t:this._popup,t&&t.close(),this}}),pt.include({bindPopup:function(t,e){return this._popup=this._initOverlay(Te,this._popup,t,e),this._popupHandlersAdded||(this.on({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!0),this},unbindPopup:function(){return this._popup&&(this.off({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!1,this._popup=null),this},openPopup:function(t){return this._popup&&(this instanceof Pt||(this._popup._source=this),this._popup._prepareOpen(t||this._latlng)&&this._popup.openOn(this._map)),this},closePopup:function(){return this._popup&&this._popup.close(),this},togglePopup:function(){return this._popup&&this._popup.toggle(this),this},isPopupOpen:function(){return this._popup?this._popup.isOpen():!1},setPopupContent:function(t){return this._popup&&this._popup.setContent(t),this},getPopup:function(){return this._popup},_openPopup:function(t){if(!(!this._popup||!this._map)){It(t);var e=t.layer||t.target;if(this._popup._source===e&&!(e instanceof Ct)){this._map.hasLayer(this._popup)?this.closePopup():this.openPopup(t.latlng);return}this._popup._source=e,this.openPopup(t.latlng)}},_movePopup:function(t){this._popup.setLatLng(t.latlng)},_onKeyPress:function(t){t.originalEvent.keyCode===13&&this._openPopup(t)}});var Me=yt.extend({options:{pane:"tooltipPane",offset:[0,0],direction:"auto",permanent:!1,sticky:!1,opacity:.9},onAdd:function(t){yt.prototype.onAdd.call(this,t),this.setOpacity(this.options.opacity),t.fire("tooltipopen",{tooltip:this}),this._source&&(this.addEventParent(this._source),this._source.fire("tooltipopen",{tooltip:this},!0))},onRemove:function(t){yt.prototype.onRemove.call(this,t),t.fire("tooltipclose",{tooltip:this}),this._source&&(this.removeEventParent(this._source),this._source.fire("tooltipclose",{tooltip:this},!0))},getEvents:function(){var t=yt.prototype.getEvents.call(this);return this.options.permanent||(t.preclick=this.close),t},_initLayout:function(){var t="leaflet-tooltip",e=t+" "+(this.options.className||"")+" leaflet-zoom-"+(this._zoomAnimated?"animated":"hide");this._contentNode=this._container=$("div",e),this._container.setAttribute("role","tooltip"),this._container.setAttribute("id","leaflet-tooltip-"+f(this))},_updateLayout:function(){},_adjustPan:function(){},_setPosition:function(t){var e,i,n=this._map,o=this._container,s=n.latLngToContainerPoint(n.getCenter()),h=n.layerPointToContainerPoint(t),d=this.options.direction,p=o.offsetWidth,v=o.offsetHeight,x=T(this.options.offset),k=this._getAnchor();d==="top"?(e=p/2,i=v):d==="bottom"?(e=p/2,i=0):d==="center"?(e=p/2,i=v/2):d==="right"?(e=0,i=v/2):d==="left"?(e=p,i=v/2):h.x<s.x?(d="right",e=0,i=v/2):(d="left",e=p+(x.x+k.x)*2,i=v/2),t=t.subtract(T(e,i,!0)).add(x).add(k),j(o,"leaflet-tooltip-right"),j(o,"leaflet-tooltip-left"),j(o,"leaflet-tooltip-top"),j(o,"leaflet-tooltip-bottom"),C(o,"leaflet-tooltip-"+d),V(o,t)},_updatePosition:function(){var t=this._map.latLngToLayerPoint(this._latlng);this._setPosition(t)},setOpacity:function(t){this.options.opacity=t,this._container&&ht(this._container,t)},_animateZoom:function(t){var e=this._map._latLngToNewLayerPoint(this._latlng,t.zoom,t.center);this._setPosition(e)},_getAnchor:function(){return T(this._source&&this._source._getTooltipAnchor&&!this.options.sticky?this._source._getTooltipAnchor():[0,0])}}),ds=function(t,e){return new Me(t,e)};I.include({openTooltip:function(t,e,i){return this._initOverlay(Me,t,e,i).openOn(this),this},closeTooltip:function(t){return t.close(),this}}),pt.include({bindTooltip:function(t,e){return this._tooltip&&this.isTooltipOpen()&&this.unbindTooltip(),this._tooltip=this._initOverlay(Me,this._tooltip,t,e),this._initTooltipInteractions(),this._tooltip.options.permanent&&this._map&&this._map.hasLayer(this)&&this.openTooltip(),this},unbindTooltip:function(){return this._tooltip&&(this._initTooltipInteractions(!0),this.closeTooltip(),this._tooltip=null),this},_initTooltipInteractions:function(t){if(!(!t&&this._tooltipHandlersAdded)){var e=t?"off":"on",i={remove:this.closeTooltip,move:this._moveTooltip};this._tooltip.options.permanent?i.add=this._openTooltip:(i.mouseover=this._openTooltip,i.mouseout=this.closeTooltip,i.click=this._openTooltip,this._map?this._addFocusListeners():i.add=this._addFocusListeners),this._tooltip.options.sticky&&(i.mousemove=this._moveTooltip),this[e](i),this._tooltipHandlersAdded=!t}},openTooltip:function(t){return this._tooltip&&(this instanceof Pt||(this._tooltip._source=this),this._tooltip._prepareOpen(t)&&(this._tooltip.openOn(this._map),this.getElement?this._setAriaDescribedByOnLayer(this):this.eachLayer&&this.eachLayer(this._setAriaDescribedByOnLayer,this))),this},closeTooltip:function(){if(this._tooltip)return this._tooltip.close()},toggleTooltip:function(){return this._tooltip&&this._tooltip.toggle(this),this},isTooltipOpen:function(){return this._tooltip.isOpen()},setTooltipContent:function(t){return this._tooltip&&this._tooltip.setContent(t),this},getTooltip:function(){return this._tooltip},_addFocusListeners:function(){this.getElement?this._addFocusListenersOnLayer(this):this.eachLayer&&this.eachLayer(this._addFocusListenersOnLayer,this)},_addFocusListenersOnLayer:function(t){var e=typeof t.getElement=="function"&&t.getElement();e&&(z(e,"focus",function(){this._tooltip._source=t,this.openTooltip()},this),z(e,"blur",this.closeTooltip,this))},_setAriaDescribedByOnLayer:function(t){var e=typeof t.getElement=="function"&&t.getElement();e&&e.setAttribute("aria-describedby",this._tooltip._container.id)},_openTooltip:function(t){if(!(!this._tooltip||!this._map)){if(this._map.dragging&&this._map.dragging.moving()&&!this._openOnceFlag){this._openOnceFlag=!0;var e=this;this._map.once("moveend",function(){e._openOnceFlag=!1,e._openTooltip(t)});return}this._tooltip._source=t.layer||t.target,this.openTooltip(this._tooltip.options.sticky?t.latlng:void 0)}},_moveTooltip:function(t){var e=t.latlng,i,n;this._tooltip.options.sticky&&t.originalEvent&&(i=this._map.mouseEventToContainerPoint(t.originalEvent),n=this._map.containerPointToLayerPoint(i),e=this._map.layerPointToLatLng(n)),this._tooltip.setLatLng(e)}});var Tn=Ft.extend({options:{iconSize:[12,12],html:!1,bgPos:null,className:"leaflet-div-icon"},createIcon:function(t){var e=t&&t.tagName==="DIV"?t:document.createElement("div"),i=this.options;if(i.html instanceof Element?(fe(e),e.appendChild(i.html)):e.innerHTML=i.html!==!1?i.html:"",i.bgPos){var n=T(i.bgPos);e.style.backgroundPosition=-n.x+"px "+-n.y+"px"}return this._setIconStyles(e,"icon"),e},createShadow:function(){return null}});function fs(t){return new Tn(t)}Ft.Default=oe;var se=pt.extend({options:{tileSize:256,opacity:1,updateWhenIdle:w.mobile,updateWhenZooming:!0,updateInterval:200,zIndex:1,bounds:null,minZoom:0,maxZoom:void 0,maxNativeZoom:void 0,minNativeZoom:void 0,noWrap:!1,pane:"tilePane",className:"",keepBuffer:2},initialize:function(t){P(this,t)},onAdd:function(){this._initContainer(),this._levels={},this._tiles={},this._resetView()},beforeAdd:function(t){t._addZoomLimit(this)},onRemove:function(t){this._removeAllTiles(),W(this._container),t._removeZoomLimit(this),this._container=null,this._tileZoom=void 0},bringToFront:function(){return this._map&&(Nt(this._container),this._setAutoZIndex(Math.max)),this},bringToBack:function(){return this._map&&(Dt(this._container),this._setAutoZIndex(Math.min)),this},getContainer:function(){return this._container},setOpacity:function(t){return this.options.opacity=t,this._updateOpacity(),this},setZIndex:function(t){return this.options.zIndex=t,this._updateZIndex(),this},isLoading:function(){return this._loading},redraw:function(){if(this._map){this._removeAllTiles();var t=this._clampZoom(this._map.getZoom());t!==this._tileZoom&&(this._tileZoom=t,this._updateLevels()),this._update()}return this},getEvents:function(){var t={viewprereset:this._invalidateAll,viewreset:this._resetView,zoom:this._resetView,moveend:this._onMoveEnd};return this.options.updateWhenIdle||(this._onMove||(this._onMove=_(this._onMoveEnd,this.options.updateInterval,this)),t.move=this._onMove),this._zoomAnimated&&(t.zoomanim=this._animateZoom),t},createTile:function(){return document.createElement("div")},getTileSize:function(){var t=this.options.tileSize;return t instanceof M?t:new M(t,t)},_updateZIndex:function(){this._container&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._container.style.zIndex=this.options.zIndex)},_setAutoZIndex:function(t){for(var e=this.getPane().children,i=-t(-1/0,1/0),n=0,o=e.length,s;n<o;n++)s=e[n].style.zIndex,e[n]!==this._container&&s&&(i=t(i,+s));isFinite(i)&&(this.options.zIndex=i+t(-1,1),this._updateZIndex())},_updateOpacity:function(){if(this._map&&!w.ielt9){ht(this._container,this.options.opacity);var t=+new Date,e=!1,i=!1;for(var n in this._tiles){var o=this._tiles[n];if(!(!o.current||!o.loaded)){var s=Math.min(1,(t-o.loaded)/200);ht(o.el,s),s<1?e=!0:(o.active?i=!0:this._onOpaqueTile(o),o.active=!0)}}i&&!this._noPrune&&this._pruneTiles(),e&&(lt(this._fadeFrame),this._fadeFrame=it(this._updateOpacity,this))}},_onOpaqueTile:m,_initContainer:function(){this._container||(this._container=$("div","leaflet-layer "+(this.options.className||"")),this._updateZIndex(),this.options.opacity<1&&this._updateOpacity(),this.getPane().appendChild(this._container))},_updateLevels:function(){var t=this._tileZoom,e=this.options.maxZoom;if(t!==void 0){for(var i in this._levels)i=Number(i),this._levels[i].el.children.length||i===t?(this._levels[i].el.style.zIndex=e-Math.abs(t-i),this._onUpdateLevel(i)):(W(this._levels[i].el),this._removeTilesAtZoom(i),this._onRemoveLevel(i),delete this._levels[i]);var n=this._levels[t],o=this._map;return n||(n=this._levels[t]={},n.el=$("div","leaflet-tile-container leaflet-zoom-animated",this._container),n.el.style.zIndex=e,n.origin=o.project(o.unproject(o.getPixelOrigin()),t).round(),n.zoom=t,this._setZoomTransform(n,o.getCenter(),o.getZoom()),m(n.el.offsetWidth),this._onCreateLevel(n)),this._level=n,n}},_onUpdateLevel:m,_onRemoveLevel:m,_onCreateLevel:m,_pruneTiles:function(){if(this._map){var t,e,i=this._map.getZoom();if(i>this.options.maxZoom||i<this.options.minZoom){this._removeAllTiles();return}for(t in this._tiles)e=this._tiles[t],e.retain=e.current;for(t in this._tiles)if(e=this._tiles[t],e.current&&!e.active){var n=e.coords;this._retainParent(n.x,n.y,n.z,n.z-5)||this._retainChildren(n.x,n.y,n.z,n.z+2)}for(t in this._tiles)this._tiles[t].retain||this._removeTile(t)}},_removeTilesAtZoom:function(t){for(var e in this._tiles)this._tiles[e].coords.z===t&&this._removeTile(e)},_removeAllTiles:function(){for(var t in this._tiles)this._removeTile(t)},_invalidateAll:function(){for(var t in this._levels)W(this._levels[t].el),this._onRemoveLevel(Number(t)),delete this._levels[t];this._removeAllTiles(),this._tileZoom=void 0},_retainParent:function(t,e,i,n){var o=Math.floor(t/2),s=Math.floor(e/2),h=i-1,d=new M(+o,+s);d.z=+h;var p=this._tileCoordsToKey(d),v=this._tiles[p];return v&&v.active?(v.retain=!0,!0):(v&&v.loaded&&(v.retain=!0),h>n?this._retainParent(o,s,h,n):!1)},_retainChildren:function(t,e,i,n){for(var o=2*t;o<2*t+2;o++)for(var s=2*e;s<2*e+2;s++){var h=new M(o,s);h.z=i+1;var d=this._tileCoordsToKey(h),p=this._tiles[d];if(p&&p.active){p.retain=!0;continue}else p&&p.loaded&&(p.retain=!0);i+1<n&&this._retainChildren(o,s,i+1,n)}},_resetView:function(t){var e=t&&(t.pinch||t.flyTo);this._setView(this._map.getCenter(),this._map.getZoom(),e,e)},_animateZoom:function(t){this._setView(t.center,t.zoom,!0,t.noUpdate)},_clampZoom:function(t){var e=this.options;return e.minNativeZoom!==void 0&&t<e.minNativeZoom?e.minNativeZoom:e.maxNativeZoom!==void 0&&e.maxNativeZoom<t?e.maxNativeZoom:t},_setView:function(t,e,i,n){var o=Math.round(e);this.options.maxZoom!==void 0&&o>this.options.maxZoom||this.options.minZoom!==void 0&&o<this.options.minZoom?o=void 0:o=this._clampZoom(o);var s=this.options.updateWhenZooming&&o!==this._tileZoom;(!n||s)&&(this._tileZoom=o,this._abortLoading&&this._abortLoading(),this._updateLevels(),this._resetGrid(),o!==void 0&&this._update(t),i||this._pruneTiles(),this._noPrune=!!i),this._setZoomTransforms(t,e)},_setZoomTransforms:function(t,e){for(var i in this._levels)this._setZoomTransform(this._levels[i],t,e)},_setZoomTransform:function(t,e,i){var n=this._map.getZoomScale(i,t.zoom),o=t.origin.multiplyBy(n).subtract(this._map._getNewPixelOrigin(e,i)).round();w.any3d?At(t.el,o,n):V(t.el,o)},_resetGrid:function(){var t=this._map,e=t.options.crs,i=this._tileSize=this.getTileSize(),n=this._tileZoom,o=this._map.getPixelWorldBounds(this._tileZoom);o&&(this._globalTileRange=this._pxBoundsToTileRange(o)),this._wrapX=e.wrapLng&&!this.options.noWrap&&[Math.floor(t.project([0,e.wrapLng[0]],n).x/i.x),Math.ceil(t.project([0,e.wrapLng[1]],n).x/i.y)],this._wrapY=e.wrapLat&&!this.options.noWrap&&[Math.floor(t.project([e.wrapLat[0],0],n).y/i.x),Math.ceil(t.project([e.wrapLat[1],0],n).y/i.y)]},_onMoveEnd:function(){!this._map||this._map._animatingZoom||this._update()},_getTiledPixelBounds:function(t){var e=this._map,i=e._animatingZoom?Math.max(e._animateToZoom,e.getZoom()):e.getZoom(),n=e.getZoomScale(i,this._tileZoom),o=e.project(t,this._tileZoom).floor(),s=e.getSize().divideBy(n*2);return new F(o.subtract(s),o.add(s))},_update:function(t){var e=this._map;if(e){var i=this._clampZoom(e.getZoom());if(t===void 0&&(t=e.getCenter()),this._tileZoom!==void 0){var n=this._getTiledPixelBounds(t),o=this._pxBoundsToTileRange(n),s=o.getCenter(),h=[],d=this.options.keepBuffer,p=new F(o.getBottomLeft().subtract([d,-d]),o.getTopRight().add([d,-d]));if(!(isFinite(o.min.x)&&isFinite(o.min.y)&&isFinite(o.max.x)&&isFinite(o.max.y)))throw new Error("Attempted to load an infinite number of tiles");for(var v in this._tiles){var x=this._tiles[v].coords;(x.z!==this._tileZoom||!p.contains(new M(x.x,x.y)))&&(this._tiles[v].current=!1)}if(Math.abs(i-this._tileZoom)>1){this._setView(t,i);return}for(var k=o.min.y;k<=o.max.y;k++)for(var A=o.min.x;A<=o.max.x;A++){var et=new M(A,k);if(et.z=this._tileZoom,!!this._isValidTile(et)){var Y=this._tiles[this._tileCoordsToKey(et)];Y?Y.current=!0:h.push(et)}}if(h.sort(function(st,Ut){return st.distanceTo(s)-Ut.distanceTo(s)}),h.length!==0){this._loading||(this._loading=!0,this.fire("loading"));var ct=document.createDocumentFragment();for(A=0;A<h.length;A++)this._addTile(h[A],ct);this._level.el.appendChild(ct)}}}},_isValidTile:function(t){var e=this._map.options.crs;if(!e.infinite){var i=this._globalTileRange;if(!e.wrapLng&&(t.x<i.min.x||t.x>i.max.x)||!e.wrapLat&&(t.y<i.min.y||t.y>i.max.y))return!1}if(!this.options.bounds)return!0;var n=this._tileCoordsToBounds(t);return G(this.options.bounds).overlaps(n)},_keyToBounds:function(t){return this._tileCoordsToBounds(this._keyToTileCoords(t))},_tileCoordsToNwSe:function(t){var e=this._map,i=this.getTileSize(),n=t.scaleBy(i),o=n.add(i),s=e.unproject(n,t.z),h=e.unproject(o,t.z);return[s,h]},_tileCoordsToBounds:function(t){var e=this._tileCoordsToNwSe(t),i=new ot(e[0],e[1]);return this.options.noWrap||(i=this._map.wrapLatLngBounds(i)),i},_tileCoordsToKey:function(t){return t.x+":"+t.y+":"+t.z},_keyToTileCoords:function(t){var e=t.split(":"),i=new M(+e[0],+e[1]);return i.z=+e[2],i},_removeTile:function(t){var e=this._tiles[t];e&&(W(e.el),delete this._tiles[t],this.fire("tileunload",{tile:e.el,coords:this._keyToTileCoords(t)}))},_initTile:function(t){C(t,"leaflet-tile");var e=this.getTileSize();t.style.width=e.x+"px",t.style.height=e.y+"px",t.onselectstart=m,t.onmousemove=m,w.ielt9&&this.options.opacity<1&&ht(t,this.options.opacity)},_addTile:function(t,e){var i=this._getTilePos(t),n=this._tileCoordsToKey(t),o=this.createTile(this._wrapCoords(t),c(this._tileReady,this,t));this._initTile(o),this.createTile.length<2&&it(c(this._tileReady,this,t,null,o)),V(o,i),this._tiles[n]={el:o,coords:t,current:!0},e.appendChild(o),this.fire("tileloadstart",{tile:o,coords:t})},_tileReady:function(t,e,i){e&&this.fire("tileerror",{error:e,tile:i,coords:t});var n=this._tileCoordsToKey(t);i=this._tiles[n],i&&(i.loaded=+new Date,this._map._fadeAnimated?(ht(i.el,0),lt(this._fadeFrame),this._fadeFrame=it(this._updateOpacity,this)):(i.active=!0,this._pruneTiles()),e||(C(i.el,"leaflet-tile-loaded"),this.fire("tileload",{tile:i.el,coords:t})),this._noTilesToLoad()&&(this._loading=!1,this.fire("load"),w.ielt9||!this._map._fadeAnimated?it(this._pruneTiles,this):setTimeout(c(this._pruneTiles,this),250)))},_getTilePos:function(t){return t.scaleBy(this.getTileSize()).subtract(this._level.origin)},_wrapCoords:function(t){var e=new M(this._wrapX?y(t.x,this._wrapX):t.x,this._wrapY?y(t.y,this._wrapY):t.y);return e.z=t.z,e},_pxBoundsToTileRange:function(t){var e=this.getTileSize();return new F(t.min.unscaleBy(e).floor(),t.max.unscaleBy(e).ceil().subtract([1,1]))},_noTilesToLoad:function(){for(var t in this._tiles)if(!this._tiles[t].loaded)return!1;return!0}});function ps(t){return new se(t)}var jt=se.extend({options:{minZoom:0,maxZoom:18,subdomains:"abc",errorTileUrl:"",zoomOffset:0,tms:!1,zoomReverse:!1,detectRetina:!1,crossOrigin:!1,referrerPolicy:!1},initialize:function(t,e){this._url=t,e=P(this,e),e.detectRetina&&w.retina&&e.maxZoom>0?(e.tileSize=Math.floor(e.tileSize/2),e.zoomReverse?(e.zoomOffset--,e.minZoom=Math.min(e.maxZoom,e.minZoom+1)):(e.zoomOffset++,e.maxZoom=Math.max(e.minZoom,e.maxZoom-1)),e.minZoom=Math.max(0,e.minZoom)):e.zoomReverse?e.minZoom=Math.min(e.maxZoom,e.minZoom):e.maxZoom=Math.max(e.minZoom,e.maxZoom),typeof e.subdomains=="string"&&(e.subdomains=e.subdomains.split("")),this.on("tileunload",this._onTileRemove)},setUrl:function(t,e){return this._url===t&&e===void 0&&(e=!0),this._url=t,e||this.redraw(),this},createTile:function(t,e){var i=document.createElement("img");return z(i,"load",c(this._tileOnLoad,this,e,i)),z(i,"error",c(this._tileOnError,this,e,i)),(this.options.crossOrigin||this.options.crossOrigin==="")&&(i.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),typeof this.options.referrerPolicy=="string"&&(i.referrerPolicy=this.options.referrerPolicy),i.alt="",i.src=this.getTileUrl(t),i},getTileUrl:function(t){var e={r:w.retina?"@2x":"",s:this._getSubdomain(t),x:t.x,y:t.y,z:this._getZoomForUrl()};if(this._map&&!this._map.options.crs.infinite){var i=this._globalTileRange.max.y-t.y;this.options.tms&&(e.y=i),e["-y"]=i}return at(this._url,r(e,this.options))},_tileOnLoad:function(t,e){w.ielt9?setTimeout(c(t,this,null,e),0):t(null,e)},_tileOnError:function(t,e,i){var n=this.options.errorTileUrl;n&&e.getAttribute("src")!==n&&(e.src=n),t(i,e)},_onTileRemove:function(t){t.tile.onload=null},_getZoomForUrl:function(){var t=this._tileZoom,e=this.options.maxZoom,i=this.options.zoomReverse,n=this.options.zoomOffset;return i&&(t=e-t),t+n},_getSubdomain:function(t){var e=Math.abs(t.x+t.y)%this.options.subdomains.length;return this.options.subdomains[e]},_abortLoading:function(){var t,e;for(t in this._tiles)if(this._tiles[t].coords.z!==this._tileZoom&&(e=this._tiles[t].el,e.onload=m,e.onerror=m,!e.complete)){e.src=ue;var i=this._tiles[t].coords;W(e),delete this._tiles[t],this.fire("tileabort",{tile:e,coords:i})}},_removeTile:function(t){var e=this._tiles[t];if(e)return e.el.setAttribute("src",ue),se.prototype._removeTile.call(this,t)},_tileReady:function(t,e,i){if(!(!this._map||i&&i.getAttribute("src")===ue))return se.prototype._tileReady.call(this,t,e,i)}});function Mn(t,e){return new jt(t,e)}var zn=jt.extend({defaultWmsParams:{service:"WMS",request:"GetMap",layers:"",styles:"",format:"image/jpeg",transparent:!1,version:"1.1.1"},options:{crs:null,uppercase:!1},initialize:function(t,e){this._url=t;var i=r({},this.defaultWmsParams);for(var n in e)n in this.options||(i[n]=e[n]);e=P(this,e);var o=e.detectRetina&&w.retina?2:1,s=this.getTileSize();i.width=s.x*o,i.height=s.y*o,this.wmsParams=i},onAdd:function(t){this._crs=this.options.crs||t.options.crs,this._wmsVersion=parseFloat(this.wmsParams.version);var e=this._wmsVersion>=1.3?"crs":"srs";this.wmsParams[e]=this._crs.code,jt.prototype.onAdd.call(this,t)},getTileUrl:function(t){var e=this._tileCoordsToNwSe(t),i=this._crs,n=nt(i.project(e[0]),i.project(e[1])),o=n.min,s=n.max,h=(this._wmsVersion>=1.3&&this._crs===xn?[o.y,o.x,s.y,s.x]:[o.x,o.y,s.x,s.y]).join(","),d=jt.prototype.getTileUrl.call(this,t);return d+D(this.wmsParams,d,this.options.uppercase)+(this.options.uppercase?"&BBOX=":"&bbox=")+h},setParams:function(t,e){return r(this.wmsParams,t),e||this.redraw(),this}});function ms(t,e){return new zn(t,e)}jt.WMS=zn,Mn.wms=ms;var Tt=pt.extend({options:{padding:.1},initialize:function(t){P(this,t),f(this),this._layers=this._layers||{}},onAdd:function(){this._container||(this._initContainer(),C(this._container,"leaflet-zoom-animated")),this.getPane().appendChild(this._container),this._update(),this.on("update",this._updatePaths,this)},onRemove:function(){this.off("update",this._updatePaths,this),this._destroyContainer()},getEvents:function(){var t={viewreset:this._reset,zoom:this._onZoom,moveend:this._update,zoomend:this._onZoomEnd};return this._zoomAnimated&&(t.zoomanim=this._onAnimZoom),t},_onAnimZoom:function(t){this._updateTransform(t.center,t.zoom)},_onZoom:function(){this._updateTransform(this._map.getCenter(),this._map.getZoom())},_updateTransform:function(t,e){var i=this._map.getZoomScale(e,this._zoom),n=this._map.getSize().multiplyBy(.5+this.options.padding),o=this._map.project(this._center,e),s=n.multiplyBy(-i).add(o).subtract(this._map._getNewPixelOrigin(t,e));w.any3d?At(this._container,s,i):V(this._container,s)},_reset:function(){this._update(),this._updateTransform(this._center,this._zoom);for(var t in this._layers)this._layers[t]._reset()},_onZoomEnd:function(){for(var t in this._layers)this._layers[t]._project()},_updatePaths:function(){for(var t in this._layers)this._layers[t]._update()},_update:function(){var t=this.options.padding,e=this._map.getSize(),i=this._map.containerPointToLayerPoint(e.multiplyBy(-t)).round();this._bounds=new F(i,i.add(e.multiplyBy(1+t*2)).round()),this._center=this._map.getCenter(),this._zoom=this._map.getZoom()}}),Sn=Tt.extend({options:{tolerance:0},getEvents:function(){var t=Tt.prototype.getEvents.call(this);return t.viewprereset=this._onViewPreReset,t},_onViewPreReset:function(){this._postponeUpdatePaths=!0},onAdd:function(){Tt.prototype.onAdd.call(this),this._draw()},_initContainer:function(){var t=this._container=document.createElement("canvas");z(t,"mousemove",this._onMouseMove,this),z(t,"click dblclick mousedown mouseup contextmenu",this._onClick,this),z(t,"mouseout",this._handleMouseOut,this),t._leaflet_disable_events=!0,this._ctx=t.getContext("2d")},_destroyContainer:function(){lt(this._redrawRequest),delete this._ctx,W(this._container),N(this._container),delete this._container},_updatePaths:function(){if(!this._postponeUpdatePaths){var t;this._redrawBounds=null;for(var e in this._layers)t=this._layers[e],t._update();this._redraw()}},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){Tt.prototype._update.call(this);var t=this._bounds,e=this._container,i=t.getSize(),n=w.retina?2:1;V(e,t.min),e.width=n*i.x,e.height=n*i.y,e.style.width=i.x+"px",e.style.height=i.y+"px",w.retina&&this._ctx.scale(2,2),this._ctx.translate(-t.min.x,-t.min.y),this.fire("update")}},_reset:function(){Tt.prototype._reset.call(this),this._postponeUpdatePaths&&(this._postponeUpdatePaths=!1,this._updatePaths())},_initPath:function(t){this._updateDashArray(t),this._layers[f(t)]=t;var e=t._order={layer:t,prev:this._drawLast,next:null};this._drawLast&&(this._drawLast.next=e),this._drawLast=e,this._drawFirst=this._drawFirst||this._drawLast},_addPath:function(t){this._requestRedraw(t)},_removePath:function(t){var e=t._order,i=e.next,n=e.prev;i?i.prev=n:this._drawLast=n,n?n.next=i:this._drawFirst=i,delete t._order,delete this._layers[f(t)],this._requestRedraw(t)},_updatePath:function(t){this._extendRedrawBounds(t),t._project(),t._update(),this._requestRedraw(t)},_updateStyle:function(t){this._updateDashArray(t),this._requestRedraw(t)},_updateDashArray:function(t){if(typeof t.options.dashArray=="string"){var e=t.options.dashArray.split(/[, ]+/),i=[],n,o;for(o=0;o<e.length;o++){if(n=Number(e[o]),isNaN(n))return;i.push(n)}t.options._dashArray=i}else t.options._dashArray=t.options.dashArray},_requestRedraw:function(t){this._map&&(this._extendRedrawBounds(t),this._redrawRequest=this._redrawRequest||it(this._redraw,this))},_extendRedrawBounds:function(t){if(t._pxBounds){var e=(t.options.weight||0)+1;this._redrawBounds=this._redrawBounds||new F,this._redrawBounds.extend(t._pxBounds.min.subtract([e,e])),this._redrawBounds.extend(t._pxBounds.max.add([e,e]))}},_redraw:function(){this._redrawRequest=null,this._redrawBounds&&(this._redrawBounds.min._floor(),this._redrawBounds.max._ceil()),this._clear(),this._draw(),this._redrawBounds=null},_clear:function(){var t=this._redrawBounds;if(t){var e=t.getSize();this._ctx.clearRect(t.min.x,t.min.y,e.x,e.y)}else this._ctx.save(),this._ctx.setTransform(1,0,0,1,0,0),this._ctx.clearRect(0,0,this._container.width,this._container.height),this._ctx.restore()},_draw:function(){var t,e=this._redrawBounds;if(this._ctx.save(),e){var i=e.getSize();this._ctx.beginPath(),this._ctx.rect(e.min.x,e.min.y,i.x,i.y),this._ctx.clip()}this._drawing=!0;for(var n=this._drawFirst;n;n=n.next)t=n.layer,(!e||t._pxBounds&&t._pxBounds.intersects(e))&&t._updatePath();this._drawing=!1,this._ctx.restore()},_updatePoly:function(t,e){if(this._drawing){var i,n,o,s,h=t._parts,d=h.length,p=this._ctx;if(d){for(p.beginPath(),i=0;i<d;i++){for(n=0,o=h[i].length;n<o;n++)s=h[i][n],p[n?"lineTo":"moveTo"](s.x,s.y);e&&p.closePath()}this._fillStroke(p,t)}}},_updateCircle:function(t){if(!(!this._drawing||t._empty())){var e=t._point,i=this._ctx,n=Math.max(Math.round(t._radius),1),o=(Math.max(Math.round(t._radiusY),1)||n)/n;o!==1&&(i.save(),i.scale(1,o)),i.beginPath(),i.arc(e.x,e.y/o,n,0,Math.PI*2,!1),o!==1&&i.restore(),this._fillStroke(i,t)}},_fillStroke:function(t,e){var i=e.options;i.fill&&(t.globalAlpha=i.fillOpacity,t.fillStyle=i.fillColor||i.color,t.fill(i.fillRule||"evenodd")),i.stroke&&i.weight!==0&&(t.setLineDash&&t.setLineDash(e.options&&e.options._dashArray||[]),t.globalAlpha=i.opacity,t.lineWidth=i.weight,t.strokeStyle=i.color,t.lineCap=i.lineCap,t.lineJoin=i.lineJoin,t.stroke())},_onClick:function(t){for(var e=this._map.mouseEventToLayerPoint(t),i,n,o=this._drawFirst;o;o=o.next)i=o.layer,i.options.interactive&&i._containsPoint(e)&&(!(t.type==="click"||t.type==="preclick")||!this._map._draggableMoved(i))&&(n=i);this._fireEvent(n?[n]:!1,t)},_onMouseMove:function(t){if(!(!this._map||this._map.dragging.moving()||this._map._animatingZoom)){var e=this._map.mouseEventToLayerPoint(t);this._handleMouseHover(t,e)}},_handleMouseOut:function(t){var e=this._hoveredLayer;e&&(j(this._container,"leaflet-interactive"),this._fireEvent([e],t,"mouseout"),this._hoveredLayer=null,this._mouseHoverThrottled=!1)},_handleMouseHover:function(t,e){if(!this._mouseHoverThrottled){for(var i,n,o=this._drawFirst;o;o=o.next)i=o.layer,i.options.interactive&&i._containsPoint(e)&&(n=i);n!==this._hoveredLayer&&(this._handleMouseOut(t),n&&(C(this._container,"leaflet-interactive"),this._fireEvent([n],t,"mouseover"),this._hoveredLayer=n)),this._fireEvent(this._hoveredLayer?[this._hoveredLayer]:!1,t),this._mouseHoverThrottled=!0,setTimeout(c(function(){this._mouseHoverThrottled=!1},this),32)}},_fireEvent:function(t,e,i){this._map._fireDOMEvent(e,i||e.type,t)},_bringToFront:function(t){var e=t._order;if(e){var i=e.next,n=e.prev;if(i)i.prev=n;else return;n?n.next=i:i&&(this._drawFirst=i),e.prev=this._drawLast,this._drawLast.next=e,e.next=null,this._drawLast=e,this._requestRedraw(t)}},_bringToBack:function(t){var e=t._order;if(e){var i=e.next,n=e.prev;if(n)n.next=i;else return;i?i.prev=n:n&&(this._drawLast=n),e.prev=null,e.next=this._drawFirst,this._drawFirst.prev=e,this._drawFirst=e,this._requestRedraw(t)}}});function Cn(t){return w.canvas?new Sn(t):null}var ae=(function(){try{return document.namespaces.add("lvml","urn:schemas-microsoft-com:vml"),function(t){return document.createElement("<lvml:"+t+' class="lvml">')}}catch{}return function(t){return document.createElement("<"+t+' xmlns="urn:schemas-microsoft.com:vml" class="lvml">')}})(),_s={_initContainer:function(){this._container=$("div","leaflet-vml-container")},_update:function(){this._map._animatingZoom||(Tt.prototype._update.call(this),this.fire("update"))},_initPath:function(t){var e=t._container=ae("shape");C(e,"leaflet-vml-shape "+(this.options.className||"")),e.coordsize="1 1",t._path=ae("path"),e.appendChild(t._path),this._updateStyle(t),this._layers[f(t)]=t},_addPath:function(t){var e=t._container;this._container.appendChild(e),t.options.interactive&&t.addInteractiveTarget(e)},_removePath:function(t){var e=t._container;W(e),t.removeInteractiveTarget(e),delete this._layers[f(t)]},_updateStyle:function(t){var e=t._stroke,i=t._fill,n=t.options,o=t._container;o.stroked=!!n.stroke,o.filled=!!n.fill,n.stroke?(e||(e=t._stroke=ae("stroke")),o.appendChild(e),e.weight=n.weight+"px",e.color=n.color,e.opacity=n.opacity,n.dashArray?e.dashStyle=q(n.dashArray)?n.dashArray.join(" "):n.dashArray.replace(/( *, *)/g," "):e.dashStyle="",e.endcap=n.lineCap.replace("butt","flat"),e.joinstyle=n.lineJoin):e&&(o.removeChild(e),t._stroke=null),n.fill?(i||(i=t._fill=ae("fill")),o.appendChild(i),i.color=n.fillColor||n.color,i.opacity=n.fillOpacity):i&&(o.removeChild(i),t._fill=null)},_updateCircle:function(t){var e=t._point.round(),i=Math.round(t._radius),n=Math.round(t._radiusY||i);this._setPath(t,t._empty()?"M0 0":"AL "+e.x+","+e.y+" "+i+","+n+" 0,"+65535*360)},_setPath:function(t,e){t._path.v=e},_bringToFront:function(t){Nt(t._container)},_bringToBack:function(t){Dt(t._container)}},ze=w.vml?ae:Oi,re=Tt.extend({_initContainer:function(){this._container=ze("svg"),this._container.setAttribute("pointer-events","none"),this._rootGroup=ze("g"),this._container.appendChild(this._rootGroup)},_destroyContainer:function(){W(this._container),N(this._container),delete this._container,delete this._rootGroup,delete this._svgSize},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){Tt.prototype._update.call(this);var t=this._bounds,e=t.getSize(),i=this._container;(!this._svgSize||!this._svgSize.equals(e))&&(this._svgSize=e,i.setAttribute("width",e.x),i.setAttribute("height",e.y)),V(i,t.min),i.setAttribute("viewBox",[t.min.x,t.min.y,e.x,e.y].join(" ")),this.fire("update")}},_initPath:function(t){var e=t._path=ze("path");t.options.className&&C(e,t.options.className),t.options.interactive&&C(e,"leaflet-interactive"),this._updateStyle(t),this._layers[f(t)]=t},_addPath:function(t){this._rootGroup||this._initContainer(),this._rootGroup.appendChild(t._path),t.addInteractiveTarget(t._path)},_removePath:function(t){W(t._path),t.removeInteractiveTarget(t._path),delete this._layers[f(t)]},_updatePath:function(t){t._project(),t._update()},_updateStyle:function(t){var e=t._path,i=t.options;e&&(i.stroke?(e.setAttribute("stroke",i.color),e.setAttribute("stroke-opacity",i.opacity),e.setAttribute("stroke-width",i.weight),e.setAttribute("stroke-linecap",i.lineCap),e.setAttribute("stroke-linejoin",i.lineJoin),i.dashArray?e.setAttribute("stroke-dasharray",i.dashArray):e.removeAttribute("stroke-dasharray"),i.dashOffset?e.setAttribute("stroke-dashoffset",i.dashOffset):e.removeAttribute("stroke-dashoffset")):e.setAttribute("stroke","none"),i.fill?(e.setAttribute("fill",i.fillColor||i.color),e.setAttribute("fill-opacity",i.fillOpacity),e.setAttribute("fill-rule",i.fillRule||"evenodd")):e.setAttribute("fill","none"))},_updatePoly:function(t,e){this._setPath(t,Zi(t._parts,e))},_updateCircle:function(t){var e=t._point,i=Math.max(Math.round(t._radius),1),n=Math.max(Math.round(t._radiusY),1)||i,o="a"+i+","+n+" 0 1,0 ",s=t._empty()?"M0 0":"M"+(e.x-i)+","+e.y+o+i*2+",0 "+o+-i*2+",0 ";this._setPath(t,s)},_setPath:function(t,e){t._path.setAttribute("d",e)},_bringToFront:function(t){Nt(t._path)},_bringToBack:function(t){Dt(t._path)}});w.vml&&re.include(_s);function En(t){return w.svg||w.vml?new re(t):null}I.include({getRenderer:function(t){var e=t.options.renderer||this._getPaneRenderer(t.options.pane)||this.options.renderer||this._renderer;return e||(e=this._renderer=this._createRenderer()),this.hasLayer(e)||this.addLayer(e),e},_getPaneRenderer:function(t){if(t==="overlayPane"||t===void 0)return!1;var e=this._paneRenderers[t];return e===void 0&&(e=this._createRenderer({pane:t}),this._paneRenderers[t]=e),e},_createRenderer:function(t){return this.options.preferCanvas&&Cn(t)||En(t)}});var An=Wt.extend({initialize:function(t,e){Wt.prototype.initialize.call(this,this._boundsToLatLngs(t),e)},setBounds:function(t){return this.setLatLngs(this._boundsToLatLngs(t))},_boundsToLatLngs:function(t){return t=G(t),[t.getSouthWest(),t.getNorthWest(),t.getNorthEast(),t.getSouthEast()]}});function gs(t,e){return new An(t,e)}re.create=ze,re.pointsToPath=Zi,kt.geometryToLayer=be,kt.coordsToLatLng=gi,kt.coordsToLatLngs=we,kt.latLngToCoords=vi,kt.latLngsToCoords=Pe,kt.getFeature=qt,kt.asFeature=Le,I.mergeOptions({boxZoom:!0});var On=vt.extend({initialize:function(t){this._map=t,this._container=t._container,this._pane=t._panes.overlayPane,this._resetStateTimeout=0,t.on("unload",this._destroy,this)},addHooks:function(){z(this._container,"mousedown",this._onMouseDown,this)},removeHooks:function(){N(this._container,"mousedown",this._onMouseDown,this)},moved:function(){return this._moved},_destroy:function(){W(this._pane),delete this._pane},_resetState:function(){this._resetStateTimeout=0,this._moved=!1},_clearDeferredResetState:function(){this._resetStateTimeout!==0&&(clearTimeout(this._resetStateTimeout),this._resetStateTimeout=0)},_onMouseDown:function(t){if(!t.shiftKey||t.which!==1&&t.button!==1)return!1;this._clearDeferredResetState(),this._resetState(),Xt(),ti(),this._startPoint=this._map.mouseEventToContainerPoint(t),z(document,{contextmenu:It,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseMove:function(t){this._moved||(this._moved=!0,this._box=$("div","leaflet-zoom-box",this._container),C(this._container,"leaflet-crosshair"),this._map.fire("boxzoomstart")),this._point=this._map.mouseEventToContainerPoint(t);var e=new F(this._point,this._startPoint),i=e.getSize();V(this._box,e.min),this._box.style.width=i.x+"px",this._box.style.height=i.y+"px"},_finish:function(){this._moved&&(W(this._box),j(this._container,"leaflet-crosshair")),Qt(),ei(),N(document,{contextmenu:It,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseUp:function(t){if(!(t.which!==1&&t.button!==1)&&(this._finish(),!!this._moved)){this._clearDeferredResetState(),this._resetStateTimeout=setTimeout(c(this._resetState,this),0);var e=new ot(this._map.containerPointToLatLng(this._startPoint),this._map.containerPointToLatLng(this._point));this._map.fitBounds(e).fire("boxzoomend",{boxZoomBounds:e})}},_onKeyDown:function(t){t.keyCode===27&&(this._finish(),this._clearDeferredResetState(),this._resetState())}});I.addInitHook("addHandler","boxZoom",On),I.mergeOptions({doubleClickZoom:!0});var Zn=vt.extend({addHooks:function(){this._map.on("dblclick",this._onDoubleClick,this)},removeHooks:function(){this._map.off("dblclick",this._onDoubleClick,this)},_onDoubleClick:function(t){var e=this._map,i=e.getZoom(),n=e.options.zoomDelta,o=t.originalEvent.shiftKey?i-n:i+n;e.options.doubleClickZoom==="center"?e.setZoom(o):e.setZoomAround(t.containerPoint,o)}});I.addInitHook("addHandler","doubleClickZoom",Zn),I.mergeOptions({dragging:!0,inertia:!0,inertiaDeceleration:3400,inertiaMaxSpeed:1/0,easeLinearity:.2,worldCopyJump:!1,maxBoundsViscosity:0});var In=vt.extend({addHooks:function(){if(!this._draggable){var t=this._map;this._draggable=new St(t._mapPane,t._container),this._draggable.on({dragstart:this._onDragStart,drag:this._onDrag,dragend:this._onDragEnd},this),this._draggable.on("predrag",this._onPreDragLimit,this),t.options.worldCopyJump&&(this._draggable.on("predrag",this._onPreDragWrap,this),t.on("zoomend",this._onZoomEnd,this),t.whenReady(this._onZoomEnd,this))}C(this._map._container,"leaflet-grab leaflet-touch-drag"),this._draggable.enable(),this._positions=[],this._times=[]},removeHooks:function(){j(this._map._container,"leaflet-grab"),j(this._map._container,"leaflet-touch-drag"),this._draggable.disable()},moved:function(){return this._draggable&&this._draggable._moved},moving:function(){return this._draggable&&this._draggable._moving},_onDragStart:function(){var t=this._map;if(t._stop(),this._map.options.maxBounds&&this._map.options.maxBoundsViscosity){var e=G(this._map.options.maxBounds);this._offsetLimit=nt(this._map.latLngToContainerPoint(e.getNorthWest()).multiplyBy(-1),this._map.latLngToContainerPoint(e.getSouthEast()).multiplyBy(-1).add(this._map.getSize())),this._viscosity=Math.min(1,Math.max(0,this._map.options.maxBoundsViscosity))}else this._offsetLimit=null;t.fire("movestart").fire("dragstart"),t.options.inertia&&(this._positions=[],this._times=[])},_onDrag:function(t){if(this._map.options.inertia){var e=this._lastTime=+new Date,i=this._lastPos=this._draggable._absPos||this._draggable._newPos;this._positions.push(i),this._times.push(e),this._prunePositions(e)}this._map.fire("move",t).fire("drag",t)},_prunePositions:function(t){for(;this._positions.length>1&&t-this._times[0]>50;)this._positions.shift(),this._times.shift()},_onZoomEnd:function(){var t=this._map.getSize().divideBy(2),e=this._map.latLngToLayerPoint([0,0]);this._initialWorldOffset=e.subtract(t).x,this._worldWidth=this._map.getPixelWorldBounds().getSize().x},_viscousLimit:function(t,e){return t-(t-e)*this._viscosity},_onPreDragLimit:function(){if(!(!this._viscosity||!this._offsetLimit)){var t=this._draggable._newPos.subtract(this._draggable._startPos),e=this._offsetLimit;t.x<e.min.x&&(t.x=this._viscousLimit(t.x,e.min.x)),t.y<e.min.y&&(t.y=this._viscousLimit(t.y,e.min.y)),t.x>e.max.x&&(t.x=this._viscousLimit(t.x,e.max.x)),t.y>e.max.y&&(t.y=this._viscousLimit(t.y,e.max.y)),this._draggable._newPos=this._draggable._startPos.add(t)}},_onPreDragWrap:function(){var t=this._worldWidth,e=Math.round(t/2),i=this._initialWorldOffset,n=this._draggable._newPos.x,o=(n-e+i)%t+e-i,s=(n+e+i)%t-e-i,h=Math.abs(o+i)<Math.abs(s+i)?o:s;this._draggable._absPos=this._draggable._newPos.clone(),this._draggable._newPos.x=h},_onDragEnd:function(t){var e=this._map,i=e.options,n=!i.inertia||t.noInertia||this._times.length<2;if(e.fire("dragend",t),n)e.fire("moveend");else{this._prunePositions(+new Date);var o=this._lastPos.subtract(this._positions[0]),s=(this._lastTime-this._times[0])/1e3,h=i.easeLinearity,d=o.multiplyBy(h/s),p=d.distanceTo([0,0]),v=Math.min(i.inertiaMaxSpeed,p),x=d.multiplyBy(v/p),k=v/(i.inertiaDeceleration*h),A=x.multiplyBy(-k/2).round();!A.x&&!A.y?e.fire("moveend"):(A=e._limitOffset(A,e.options.maxBounds),it(function(){e.panBy(A,{duration:k,easeLinearity:h,noMoveStart:!0,animate:!0})}))}}});I.addInitHook("addHandler","dragging",In),I.mergeOptions({keyboard:!0,keyboardPanDelta:80});var $n=vt.extend({keyCodes:{left:[37],right:[39],down:[40],up:[38],zoomIn:[187,107,61,171],zoomOut:[189,109,54,173]},initialize:function(t){this._map=t,this._setPanDelta(t.options.keyboardPanDelta),this._setZoomDelta(t.options.zoomDelta)},addHooks:function(){var t=this._map._container;t.tabIndex<=0&&(t.tabIndex="0"),z(t,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.on({focus:this._addHooks,blur:this._removeHooks},this)},removeHooks:function(){this._removeHooks(),N(this._map._container,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.off({focus:this._addHooks,blur:this._removeHooks},this)},_onMouseDown:function(){if(!this._focused){var t=document.body,e=document.documentElement,i=t.scrollTop||e.scrollTop,n=t.scrollLeft||e.scrollLeft;this._map._container.focus(),window.scrollTo(n,i)}},_onFocus:function(){this._focused=!0,this._map.fire("focus")},_onBlur:function(){this._focused=!1,this._map.fire("blur")},_setPanDelta:function(t){var e=this._panKeys={},i=this.keyCodes,n,o;for(n=0,o=i.left.length;n<o;n++)e[i.left[n]]=[-1*t,0];for(n=0,o=i.right.length;n<o;n++)e[i.right[n]]=[t,0];for(n=0,o=i.down.length;n<o;n++)e[i.down[n]]=[0,t];for(n=0,o=i.up.length;n<o;n++)e[i.up[n]]=[0,-1*t]},_setZoomDelta:function(t){var e=this._zoomKeys={},i=this.keyCodes,n,o;for(n=0,o=i.zoomIn.length;n<o;n++)e[i.zoomIn[n]]=t;for(n=0,o=i.zoomOut.length;n<o;n++)e[i.zoomOut[n]]=-t},_addHooks:function(){z(document,"keydown",this._onKeyDown,this)},_removeHooks:function(){N(document,"keydown",this._onKeyDown,this)},_onKeyDown:function(t){if(!(t.altKey||t.ctrlKey||t.metaKey)){var e=t.keyCode,i=this._map,n;if(e in this._panKeys){if(!i._panAnim||!i._panAnim._inProgress)if(n=this._panKeys[e],t.shiftKey&&(n=T(n).multiplyBy(3)),i.options.maxBounds&&(n=i._limitOffset(T(n),i.options.maxBounds)),i.options.worldCopyJump){var o=i.wrapLatLng(i.unproject(i.project(i.getCenter()).add(n)));i.panTo(o)}else i.panBy(n)}else if(e in this._zoomKeys)i.setZoom(i.getZoom()+(t.shiftKey?3:1)*this._zoomKeys[e]);else if(e===27&&i._popup&&i._popup.options.closeOnEscapeKey)i.closePopup();else return;It(t)}}});I.addInitHook("addHandler","keyboard",$n),I.mergeOptions({scrollWheelZoom:!0,wheelDebounceTime:40,wheelPxPerZoomLevel:60});var Bn=vt.extend({addHooks:function(){z(this._map._container,"wheel",this._onWheelScroll,this),this._delta=0},removeHooks:function(){N(this._map._container,"wheel",this._onWheelScroll,this)},_onWheelScroll:function(t){var e=rn(t),i=this._map.options.wheelDebounceTime;this._delta+=e,this._lastMousePos=this._map.mouseEventToContainerPoint(t),this._startTime||(this._startTime=+new Date);var n=Math.max(i-(+new Date-this._startTime),0);clearTimeout(this._timer),this._timer=setTimeout(c(this._performZoom,this),n),It(t)},_performZoom:function(){var t=this._map,e=t.getZoom(),i=this._map.options.zoomSnap||0;t._stop();var n=this._delta/(this._map.options.wheelPxPerZoomLevel*4),o=4*Math.log(2/(1+Math.exp(-Math.abs(n))))/Math.LN2,s=i?Math.ceil(o/i)*i:o,h=t._limitZoom(e+(this._delta>0?s:-s))-e;this._delta=0,this._startTime=null,h&&(t.options.scrollWheelZoom==="center"?t.setZoom(e+h):t.setZoomAround(this._lastMousePos,e+h))}});I.addInitHook("addHandler","scrollWheelZoom",Bn);var vs=600;I.mergeOptions({tapHold:w.touchNative&&w.safari&&w.mobile,tapTolerance:15});var Rn=vt.extend({addHooks:function(){z(this._map._container,"touchstart",this._onDown,this)},removeHooks:function(){N(this._map._container,"touchstart",this._onDown,this)},_onDown:function(t){if(clearTimeout(this._holdTimeout),t.touches.length===1){var e=t.touches[0];this._startPos=this._newPos=new M(e.clientX,e.clientY),this._holdTimeout=setTimeout(c(function(){this._cancel(),this._isTapValid()&&(z(document,"touchend",X),z(document,"touchend touchcancel",this._cancelClickPrevent),this._simulateEvent("contextmenu",e))},this),vs),z(document,"touchend touchcancel contextmenu",this._cancel,this),z(document,"touchmove",this._onMove,this)}},_cancelClickPrevent:function t(){N(document,"touchend",X),N(document,"touchend touchcancel",t)},_cancel:function(){clearTimeout(this._holdTimeout),N(document,"touchend touchcancel contextmenu",this._cancel,this),N(document,"touchmove",this._onMove,this)},_onMove:function(t){var e=t.touches[0];this._newPos=new M(e.clientX,e.clientY)},_isTapValid:function(){return this._newPos.distanceTo(this._startPos)<=this._map.options.tapTolerance},_simulateEvent:function(t,e){var i=new MouseEvent(t,{bubbles:!0,cancelable:!0,view:window,screenX:e.screenX,screenY:e.screenY,clientX:e.clientX,clientY:e.clientY});i._simulated=!0,e.target.dispatchEvent(i)}});I.addInitHook("addHandler","tapHold",Rn),I.mergeOptions({touchZoom:w.touch,bounceAtZoomLimits:!0});var Nn=vt.extend({addHooks:function(){C(this._map._container,"leaflet-touch-zoom"),z(this._map._container,"touchstart",this._onTouchStart,this)},removeHooks:function(){j(this._map._container,"leaflet-touch-zoom"),N(this._map._container,"touchstart",this._onTouchStart,this)},_onTouchStart:function(t){var e=this._map;if(!(!t.touches||t.touches.length!==2||e._animatingZoom||this._zooming)){var i=e.mouseEventToContainerPoint(t.touches[0]),n=e.mouseEventToContainerPoint(t.touches[1]);this._centerPoint=e.getSize()._divideBy(2),this._startLatLng=e.containerPointToLatLng(this._centerPoint),e.options.touchZoom!=="center"&&(this._pinchStartLatLng=e.containerPointToLatLng(i.add(n)._divideBy(2))),this._startDist=i.distanceTo(n),this._startZoom=e.getZoom(),this._moved=!1,this._zooming=!0,e._stop(),z(document,"touchmove",this._onTouchMove,this),z(document,"touchend touchcancel",this._onTouchEnd,this),X(t)}},_onTouchMove:function(t){if(!(!t.touches||t.touches.length!==2||!this._zooming)){var e=this._map,i=e.mouseEventToContainerPoint(t.touches[0]),n=e.mouseEventToContainerPoint(t.touches[1]),o=i.distanceTo(n)/this._startDist;if(this._zoom=e.getScaleZoom(o,this._startZoom),!e.options.bounceAtZoomLimits&&(this._zoom<e.getMinZoom()&&o<1||this._zoom>e.getMaxZoom()&&o>1)&&(this._zoom=e._limitZoom(this._zoom)),e.options.touchZoom==="center"){if(this._center=this._startLatLng,o===1)return}else{var s=i._add(n)._divideBy(2)._subtract(this._centerPoint);if(o===1&&s.x===0&&s.y===0)return;this._center=e.unproject(e.project(this._pinchStartLatLng,this._zoom).subtract(s),this._zoom)}this._moved||(e._moveStart(!0,!1),this._moved=!0),lt(this._animRequest);var h=c(e._move,e,this._center,this._zoom,{pinch:!0,round:!1},void 0);this._animRequest=it(h,this,!0),X(t)}},_onTouchEnd:function(){if(!this._moved||!this._zooming){this._zooming=!1;return}this._zooming=!1,lt(this._animRequest),N(document,"touchmove",this._onTouchMove,this),N(document,"touchend touchcancel",this._onTouchEnd,this),this._map.options.zoomAnimation?this._map._animateZoom(this._center,this._map._limitZoom(this._zoom),!0,this._map.options.zoomSnap):this._map._resetView(this._center,this._map._limitZoom(this._zoom))}});I.addInitHook("addHandler","touchZoom",Nn),I.BoxZoom=On,I.DoubleClickZoom=Zn,I.Drag=In,I.Keyboard=$n,I.ScrollWheelZoom=Bn,I.TapHold=Rn,I.TouchZoom=Nn,u.Bounds=F,u.Browser=w,u.CRS=wt,u.Canvas=Sn,u.Circle=_i,u.CircleMarker=xe,u.Class=bt,u.Control=ft,u.DivIcon=Tn,u.DivOverlay=yt,u.DomEvent=$o,u.DomUtil=Zo,u.Draggable=St,u.Evented=Gt,u.FeatureGroup=Pt,u.GeoJSON=kt,u.GridLayer=se,u.Handler=vt,u.Icon=Ft,u.ImageOverlay=ke,u.LatLng=R,u.LatLngBounds=ot,u.Layer=pt,u.LayerGroup=Ht,u.LineUtil=Ko,u.Map=I,u.Marker=ye,u.Mixin=Wo,u.Path=Ct,u.Point=M,u.PolyUtil=qo,u.Polygon=Wt,u.Polyline=Lt,u.Popup=Te,u.PosAnimation=ln,u.Projection=Yo,u.Rectangle=An,u.Renderer=Tt,u.SVG=re,u.SVGOverlay=kn,u.TileLayer=jt,u.Tooltip=Me,u.Transformation=Fe,u.Util=eo,u.VideoOverlay=Ln,u.bind=c,u.bounds=nt,u.canvas=Cn,u.circle=os,u.circleMarker=ns,u.control=ie,u.divIcon=fs,u.extend=r,u.featureGroup=ts,u.geoJSON=Pn,u.geoJson=rs,u.gridLayer=ps,u.icon=es,u.imageOverlay=ls,u.latLng=Z,u.latLngBounds=G,u.layerGroup=Qo,u.map=Bo,u.marker=is,u.point=T,u.polygon=as,u.polyline=ss,u.popup=cs,u.rectangle=gs,u.setOptions=P,u.stamp=f,u.svg=En,u.svgOverlay=us,u.tileLayer=Mn,u.tooltip=ds,u.transformation=Vt,u.version=a,u.videoOverlay=hs;var ys=window.L;u.noConflict=function(){return window.L=ys,this},window.L=u}))});var U=Is(jn(),1);function Un(u){return Array.isArray(u)&&u.length>=2&&u.every(a=>Array.isArray(a)&&a.length===2&&a.every(Number.isFinite))&&u.some(a=>a[0]!==u[0][0]||a[1]!==u[0][1])}function Ee(u,a,r){return(a[0]-u[0])*(r[1]-u[1])-(a[1]-u[1])*(r[0]-u[0])}function Ae(u,a,r){let l=r[0]-a[0],c=r[1]-a[1],g=Math.min(1,Math.max(0,((u[0]-a[0])*l+(u[1]-a[1])*c)/(l*l+c*c||1)));return Math.hypot(u[0]-a[0]-g*l,u[1]-a[1]-g*c)}function $s(u,a,r){let l=1/0,c;for(let g=1;g<a.length;g++){let f=a[g-1],_=a[g],y=Math.min(f[0],_[0])-r,m=Math.max(f[0],_[0])+r,S=Math.min(f[1],_[1])-r,B=Math.max(f[1],_[1])+r;for(let E=1;E<u.length;E++){let P=u[E-1],D=u[E];if(Math.max(P[0],D[0])<y||Math.min(P[0],D[0])>m||Math.max(P[1],D[1])<S||Math.min(P[1],D[1])>B)continue;if(Ee(f,_,P)*Ee(f,_,D)<0&&Ee(P,D,f)*Ee(P,D,_)<0)return null;let H=Math.min(Ae(f,P,D),Ae(_,P,D),Ae(P,f,_),Ae(D,f,_));if(H<=.25)return null;H<l&&(l=H,c=E-1)}}return{km:l,segment:c}}function Gn(u,a,r,l){let c=a?.incidents_at,g=r-c,f=Math.min(2,u.km/4);if(!a?.covered||a.provider!=="tomtom"||!c||!(g>=-60&&g<=l*60)||!(f>.25)||!Un(u.line))return[];let _=new Set(u.hazards.map(H=>H.id).filter(Boolean)),y=new Map;for(let H of a.events)H.kind!=="Road closure"||H.section_confidence!=="certain"||!Number.isInteger(H.section_index)||(y.has(H.section_index)||y.set(H.section_index,[]),y.get(H.section_index).push(H));if(!y.size)return[];let[m,S]=a.center??a.home,B=111.195*Math.cos(m*Math.PI/180),E=([H,at])=>[(at-S)*B,(H-m)*111.195],P=u.line.map(E),D=[];for(let H of y.values()){if(H.some(q=>_.has(q.id)||!Un(q.line)))continue;let at;for(let q of H){let Mt=$s(P,q.line.map(E),f);if(!Mt){at=null;break}q.status==="Present"&&q.source==="TomTom"&&String(q.verification).trim().toLowerCase()==="certain"&&Mt.km<=f&&(!at||Mt.km<at.km)&&(at={road:q.road,location:q.location,line:q.line,...Mt})}at&&D.push(at)}return D.sort((H,at)=>H.km-at.km)}var Vn=`/* required styles */\r
\r
.leaflet-pane,\r
.leaflet-tile,\r
.leaflet-marker-icon,\r
.leaflet-marker-shadow,\r
.leaflet-tile-container,\r
.leaflet-pane > svg,\r
.leaflet-pane > canvas,\r
.leaflet-zoom-box,\r
.leaflet-image-layer,\r
.leaflet-layer {\r
	position: absolute;\r
	left: 0;\r
	top: 0;\r
	}\r
.leaflet-container {\r
	overflow: hidden;\r
	}\r
.leaflet-tile,\r
.leaflet-marker-icon,\r
.leaflet-marker-shadow {\r
	-webkit-user-select: none;\r
	   -moz-user-select: none;\r
	        user-select: none;\r
	  -webkit-user-drag: none;\r
	}\r
/* Prevents IE11 from highlighting tiles in blue */\r
.leaflet-tile::selection {\r
	background: transparent;\r
}\r
/* Safari renders non-retina tile on retina better with this, but Chrome is worse */\r
.leaflet-safari .leaflet-tile {\r
	image-rendering: -webkit-optimize-contrast;\r
	}\r
/* hack that prevents hw layers "stretching" when loading new tiles */\r
.leaflet-safari .leaflet-tile-container {\r
	width: 1600px;\r
	height: 1600px;\r
	-webkit-transform-origin: 0 0;\r
	}\r
.leaflet-marker-icon,\r
.leaflet-marker-shadow {\r
	display: block;\r
	}\r
/* .leaflet-container svg: reset svg max-width decleration shipped in Joomla! (joomla.org) 3.x */\r
/* .leaflet-container img: map is broken in FF if you have max-width: 100% on tiles */\r
.leaflet-container .leaflet-overlay-pane svg {\r
	max-width: none !important;\r
	max-height: none !important;\r
	}\r
.leaflet-container .leaflet-marker-pane img,\r
.leaflet-container .leaflet-shadow-pane img,\r
.leaflet-container .leaflet-tile-pane img,\r
.leaflet-container img.leaflet-image-layer,\r
.leaflet-container .leaflet-tile {\r
	max-width: none !important;\r
	max-height: none !important;\r
	width: auto;\r
	padding: 0;\r
	}\r
\r
.leaflet-container img.leaflet-tile {\r
	/* See: https://bugs.chromium.org/p/chromium/issues/detail?id=600120 */\r
	mix-blend-mode: plus-lighter;\r
}\r
\r
.leaflet-container.leaflet-touch-zoom {\r
	-ms-touch-action: pan-x pan-y;\r
	touch-action: pan-x pan-y;\r
	}\r
.leaflet-container.leaflet-touch-drag {\r
	-ms-touch-action: pinch-zoom;\r
	/* Fallback for FF which doesn't support pinch-zoom */\r
	touch-action: none;\r
	touch-action: pinch-zoom;\r
}\r
.leaflet-container.leaflet-touch-drag.leaflet-touch-zoom {\r
	-ms-touch-action: none;\r
	touch-action: none;\r
}\r
.leaflet-container {\r
	-webkit-tap-highlight-color: transparent;\r
}\r
.leaflet-container a {\r
	-webkit-tap-highlight-color: rgba(51, 181, 229, 0.4);\r
}\r
.leaflet-tile {\r
	filter: inherit;\r
	visibility: hidden;\r
	}\r
.leaflet-tile-loaded {\r
	visibility: inherit;\r
	}\r
.leaflet-zoom-box {\r
	width: 0;\r
	height: 0;\r
	-moz-box-sizing: border-box;\r
	     box-sizing: border-box;\r
	z-index: 800;\r
	}\r
/* workaround for https://bugzilla.mozilla.org/show_bug.cgi?id=888319 */\r
.leaflet-overlay-pane svg {\r
	-moz-user-select: none;\r
	}\r
\r
.leaflet-pane         { z-index: 400; }\r
\r
.leaflet-tile-pane    { z-index: 200; }\r
.leaflet-overlay-pane { z-index: 400; }\r
.leaflet-shadow-pane  { z-index: 500; }\r
.leaflet-marker-pane  { z-index: 600; }\r
.leaflet-tooltip-pane   { z-index: 650; }\r
.leaflet-popup-pane   { z-index: 700; }\r
\r
.leaflet-map-pane canvas { z-index: 100; }\r
.leaflet-map-pane svg    { z-index: 200; }\r
\r
.leaflet-vml-shape {\r
	width: 1px;\r
	height: 1px;\r
	}\r
.lvml {\r
	behavior: url(#default#VML);\r
	display: inline-block;\r
	position: absolute;\r
	}\r
\r
\r
/* control positioning */\r
\r
.leaflet-control {\r
	position: relative;\r
	z-index: 800;\r
	pointer-events: visiblePainted; /* IE 9-10 doesn't have auto */\r
	pointer-events: auto;\r
	}\r
.leaflet-top,\r
.leaflet-bottom {\r
	position: absolute;\r
	z-index: 1000;\r
	pointer-events: none;\r
	}\r
.leaflet-top {\r
	top: 0;\r
	}\r
.leaflet-right {\r
	right: 0;\r
	}\r
.leaflet-bottom {\r
	bottom: 0;\r
	}\r
.leaflet-left {\r
	left: 0;\r
	}\r
.leaflet-control {\r
	float: left;\r
	clear: both;\r
	}\r
.leaflet-right .leaflet-control {\r
	float: right;\r
	}\r
.leaflet-top .leaflet-control {\r
	margin-top: 10px;\r
	}\r
.leaflet-bottom .leaflet-control {\r
	margin-bottom: 10px;\r
	}\r
.leaflet-left .leaflet-control {\r
	margin-left: 10px;\r
	}\r
.leaflet-right .leaflet-control {\r
	margin-right: 10px;\r
	}\r
\r
\r
/* zoom and fade animations */\r
\r
.leaflet-fade-anim .leaflet-popup {\r
	opacity: 0;\r
	-webkit-transition: opacity 0.2s linear;\r
	   -moz-transition: opacity 0.2s linear;\r
	        transition: opacity 0.2s linear;\r
	}\r
.leaflet-fade-anim .leaflet-map-pane .leaflet-popup {\r
	opacity: 1;\r
	}\r
.leaflet-zoom-animated {\r
	-webkit-transform-origin: 0 0;\r
	    -ms-transform-origin: 0 0;\r
	        transform-origin: 0 0;\r
	}\r
svg.leaflet-zoom-animated {\r
	will-change: transform;\r
}\r
\r
.leaflet-zoom-anim .leaflet-zoom-animated {\r
	-webkit-transition: -webkit-transform 0.25s cubic-bezier(0,0,0.25,1);\r
	   -moz-transition:    -moz-transform 0.25s cubic-bezier(0,0,0.25,1);\r
	        transition:         transform 0.25s cubic-bezier(0,0,0.25,1);\r
	}\r
.leaflet-zoom-anim .leaflet-tile,\r
.leaflet-pan-anim .leaflet-tile {\r
	-webkit-transition: none;\r
	   -moz-transition: none;\r
	        transition: none;\r
	}\r
\r
.leaflet-zoom-anim .leaflet-zoom-hide {\r
	visibility: hidden;\r
	}\r
\r
\r
/* cursors */\r
\r
.leaflet-interactive {\r
	cursor: pointer;\r
	}\r
.leaflet-grab {\r
	cursor: -webkit-grab;\r
	cursor:    -moz-grab;\r
	cursor:         grab;\r
	}\r
.leaflet-crosshair,\r
.leaflet-crosshair .leaflet-interactive {\r
	cursor: crosshair;\r
	}\r
.leaflet-popup-pane,\r
.leaflet-control {\r
	cursor: auto;\r
	}\r
.leaflet-dragging .leaflet-grab,\r
.leaflet-dragging .leaflet-grab .leaflet-interactive,\r
.leaflet-dragging .leaflet-marker-draggable {\r
	cursor: move;\r
	cursor: -webkit-grabbing;\r
	cursor:    -moz-grabbing;\r
	cursor:         grabbing;\r
	}\r
\r
/* marker & overlays interactivity */\r
.leaflet-marker-icon,\r
.leaflet-marker-shadow,\r
.leaflet-image-layer,\r
.leaflet-pane > svg path,\r
.leaflet-tile-container {\r
	pointer-events: none;\r
	}\r
\r
.leaflet-marker-icon.leaflet-interactive,\r
.leaflet-image-layer.leaflet-interactive,\r
.leaflet-pane > svg path.leaflet-interactive,\r
svg.leaflet-image-layer.leaflet-interactive path {\r
	pointer-events: visiblePainted; /* IE 9-10 doesn't have auto */\r
	pointer-events: auto;\r
	}\r
\r
/* visual tweaks */\r
\r
.leaflet-container {\r
	background: #ddd;\r
	outline-offset: 1px;\r
	}\r
.leaflet-container a {\r
	color: #0078A8;\r
	}\r
.leaflet-zoom-box {\r
	border: 2px dotted #38f;\r
	background: rgba(255,255,255,0.5);\r
	}\r
\r
\r
/* general typography */\r
.leaflet-container {\r
	font-family: "Helvetica Neue", Arial, Helvetica, sans-serif;\r
	font-size: 12px;\r
	font-size: 0.75rem;\r
	line-height: 1.5;\r
	}\r
\r
\r
/* general toolbar styles */\r
\r
.leaflet-bar {\r
	box-shadow: 0 1px 5px rgba(0,0,0,0.65);\r
	border-radius: 4px;\r
	}\r
.leaflet-bar a {\r
	background-color: #fff;\r
	border-bottom: 1px solid #ccc;\r
	width: 26px;\r
	height: 26px;\r
	line-height: 26px;\r
	display: block;\r
	text-align: center;\r
	text-decoration: none;\r
	color: black;\r
	}\r
.leaflet-bar a,\r
.leaflet-control-layers-toggle {\r
	background-position: 50% 50%;\r
	background-repeat: no-repeat;\r
	display: block;\r
	}\r
.leaflet-bar a:hover,\r
.leaflet-bar a:focus {\r
	background-color: #f4f4f4;\r
	}\r
.leaflet-bar a:first-child {\r
	border-top-left-radius: 4px;\r
	border-top-right-radius: 4px;\r
	}\r
.leaflet-bar a:last-child {\r
	border-bottom-left-radius: 4px;\r
	border-bottom-right-radius: 4px;\r
	border-bottom: none;\r
	}\r
.leaflet-bar a.leaflet-disabled {\r
	cursor: default;\r
	background-color: #f4f4f4;\r
	color: #bbb;\r
	}\r
\r
.leaflet-touch .leaflet-bar a {\r
	width: 30px;\r
	height: 30px;\r
	line-height: 30px;\r
	}\r
.leaflet-touch .leaflet-bar a:first-child {\r
	border-top-left-radius: 2px;\r
	border-top-right-radius: 2px;\r
	}\r
.leaflet-touch .leaflet-bar a:last-child {\r
	border-bottom-left-radius: 2px;\r
	border-bottom-right-radius: 2px;\r
	}\r
\r
/* zoom control */\r
\r
.leaflet-control-zoom-in,\r
.leaflet-control-zoom-out {\r
	font: bold 18px 'Lucida Console', Monaco, monospace;\r
	text-indent: 1px;\r
	}\r
\r
.leaflet-touch .leaflet-control-zoom-in, .leaflet-touch .leaflet-control-zoom-out  {\r
	font-size: 22px;\r
	}\r
\r
\r
/* layers control */\r
\r
.leaflet-control-layers {\r
	box-shadow: 0 1px 5px rgba(0,0,0,0.4);\r
	background: #fff;\r
	border-radius: 5px;\r
	}\r
.leaflet-control-layers-toggle {\r
	background-image: url(images/layers.png);\r
	width: 36px;\r
	height: 36px;\r
	}\r
.leaflet-retina .leaflet-control-layers-toggle {\r
	background-image: url(images/layers-2x.png);\r
	background-size: 26px 26px;\r
	}\r
.leaflet-touch .leaflet-control-layers-toggle {\r
	width: 44px;\r
	height: 44px;\r
	}\r
.leaflet-control-layers .leaflet-control-layers-list,\r
.leaflet-control-layers-expanded .leaflet-control-layers-toggle {\r
	display: none;\r
	}\r
.leaflet-control-layers-expanded .leaflet-control-layers-list {\r
	display: block;\r
	position: relative;\r
	}\r
.leaflet-control-layers-expanded {\r
	padding: 6px 10px 6px 6px;\r
	color: #333;\r
	background: #fff;\r
	}\r
.leaflet-control-layers-scrollbar {\r
	overflow-y: scroll;\r
	overflow-x: hidden;\r
	padding-right: 5px;\r
	}\r
.leaflet-control-layers-selector {\r
	margin-top: 2px;\r
	position: relative;\r
	top: 1px;\r
	}\r
.leaflet-control-layers label {\r
	display: block;\r
	font-size: 13px;\r
	font-size: 1.08333em;\r
	}\r
.leaflet-control-layers-separator {\r
	height: 0;\r
	border-top: 1px solid #ddd;\r
	margin: 5px -10px 5px -6px;\r
	}\r
\r
/* Default icon URLs */\r
.leaflet-default-icon-path { /* used only in path-guessing heuristic, see L.Icon.Default */\r
	background-image: url(images/marker-icon.png);\r
	}\r
\r
\r
/* attribution and scale controls */\r
\r
.leaflet-container .leaflet-control-attribution {\r
	background: #fff;\r
	background: rgba(255, 255, 255, 0.8);\r
	margin: 0;\r
	}\r
.leaflet-control-attribution,\r
.leaflet-control-scale-line {\r
	padding: 0 5px;\r
	color: #333;\r
	line-height: 1.4;\r
	}\r
.leaflet-control-attribution a {\r
	text-decoration: none;\r
	}\r
.leaflet-control-attribution a:hover,\r
.leaflet-control-attribution a:focus {\r
	text-decoration: underline;\r
	}\r
.leaflet-attribution-flag {\r
	display: inline !important;\r
	vertical-align: baseline !important;\r
	width: 1em;\r
	height: 0.6669em;\r
	}\r
.leaflet-left .leaflet-control-scale {\r
	margin-left: 5px;\r
	}\r
.leaflet-bottom .leaflet-control-scale {\r
	margin-bottom: 5px;\r
	}\r
.leaflet-control-scale-line {\r
	border: 2px solid #777;\r
	border-top: none;\r
	line-height: 1.1;\r
	padding: 2px 5px 1px;\r
	white-space: nowrap;\r
	-moz-box-sizing: border-box;\r
	     box-sizing: border-box;\r
	background: rgba(255, 255, 255, 0.8);\r
	text-shadow: 1px 1px #fff;\r
	}\r
.leaflet-control-scale-line:not(:first-child) {\r
	border-top: 2px solid #777;\r
	border-bottom: none;\r
	margin-top: -2px;\r
	}\r
.leaflet-control-scale-line:not(:first-child):not(:last-child) {\r
	border-bottom: 2px solid #777;\r
	}\r
\r
.leaflet-touch .leaflet-control-attribution,\r
.leaflet-touch .leaflet-control-layers,\r
.leaflet-touch .leaflet-bar {\r
	box-shadow: none;\r
	}\r
.leaflet-touch .leaflet-control-layers,\r
.leaflet-touch .leaflet-bar {\r
	border: 2px solid rgba(0,0,0,0.2);\r
	background-clip: padding-box;\r
	}\r
\r
\r
/* popup */\r
\r
.leaflet-popup {\r
	position: absolute;\r
	text-align: center;\r
	margin-bottom: 20px;\r
	}\r
.leaflet-popup-content-wrapper {\r
	padding: 1px;\r
	text-align: left;\r
	border-radius: 12px;\r
	}\r
.leaflet-popup-content {\r
	margin: 13px 24px 13px 20px;\r
	line-height: 1.3;\r
	font-size: 13px;\r
	font-size: 1.08333em;\r
	min-height: 1px;\r
	}\r
.leaflet-popup-content p {\r
	margin: 17px 0;\r
	margin: 1.3em 0;\r
	}\r
.leaflet-popup-tip-container {\r
	width: 40px;\r
	height: 20px;\r
	position: absolute;\r
	left: 50%;\r
	margin-top: -1px;\r
	margin-left: -20px;\r
	overflow: hidden;\r
	pointer-events: none;\r
	}\r
.leaflet-popup-tip {\r
	width: 17px;\r
	height: 17px;\r
	padding: 1px;\r
\r
	margin: -10px auto 0;\r
	pointer-events: auto;\r
\r
	-webkit-transform: rotate(45deg);\r
	   -moz-transform: rotate(45deg);\r
	    -ms-transform: rotate(45deg);\r
	        transform: rotate(45deg);\r
	}\r
.leaflet-popup-content-wrapper,\r
.leaflet-popup-tip {\r
	background: white;\r
	color: #333;\r
	box-shadow: 0 3px 14px rgba(0,0,0,0.4);\r
	}\r
.leaflet-container a.leaflet-popup-close-button {\r
	position: absolute;\r
	top: 0;\r
	right: 0;\r
	border: none;\r
	text-align: center;\r
	width: 24px;\r
	height: 24px;\r
	font: 16px/24px Tahoma, Verdana, sans-serif;\r
	color: #757575;\r
	text-decoration: none;\r
	background: transparent;\r
	}\r
.leaflet-container a.leaflet-popup-close-button:hover,\r
.leaflet-container a.leaflet-popup-close-button:focus {\r
	color: #585858;\r
	}\r
.leaflet-popup-scrolled {\r
	overflow: auto;\r
	}\r
\r
.leaflet-oldie .leaflet-popup-content-wrapper {\r
	-ms-zoom: 1;\r
	}\r
.leaflet-oldie .leaflet-popup-tip {\r
	width: 24px;\r
	margin: 0 auto;\r
\r
	-ms-filter: "progid:DXImageTransform.Microsoft.Matrix(M11=0.70710678, M12=0.70710678, M21=-0.70710678, M22=0.70710678)";\r
	filter: progid:DXImageTransform.Microsoft.Matrix(M11=0.70710678, M12=0.70710678, M21=-0.70710678, M22=0.70710678);\r
	}\r
\r
.leaflet-oldie .leaflet-control-zoom,\r
.leaflet-oldie .leaflet-control-layers,\r
.leaflet-oldie .leaflet-popup-content-wrapper,\r
.leaflet-oldie .leaflet-popup-tip {\r
	border: 1px solid #999;\r
	}\r
\r
\r
/* div icon */\r
\r
.leaflet-div-icon {\r
	background: #fff;\r
	border: 1px solid #666;\r
	}\r
\r
\r
/* Tooltip */\r
/* Base styles for the element that has a tooltip */\r
.leaflet-tooltip {\r
	position: absolute;\r
	padding: 6px;\r
	background-color: #fff;\r
	border: 1px solid #fff;\r
	border-radius: 3px;\r
	color: #222;\r
	white-space: nowrap;\r
	-webkit-user-select: none;\r
	-moz-user-select: none;\r
	-ms-user-select: none;\r
	user-select: none;\r
	pointer-events: none;\r
	box-shadow: 0 1px 3px rgba(0,0,0,0.4);\r
	}\r
.leaflet-tooltip.leaflet-interactive {\r
	cursor: pointer;\r
	pointer-events: auto;\r
	}\r
.leaflet-tooltip-top:before,\r
.leaflet-tooltip-bottom:before,\r
.leaflet-tooltip-left:before,\r
.leaflet-tooltip-right:before {\r
	position: absolute;\r
	pointer-events: none;\r
	border: 6px solid transparent;\r
	background: transparent;\r
	content: "";\r
	}\r
\r
/* Directions */\r
\r
.leaflet-tooltip-bottom {\r
	margin-top: 6px;\r
}\r
.leaflet-tooltip-top {\r
	margin-top: -6px;\r
}\r
.leaflet-tooltip-bottom:before,\r
.leaflet-tooltip-top:before {\r
	left: 50%;\r
	margin-left: -6px;\r
	}\r
.leaflet-tooltip-top:before {\r
	bottom: 0;\r
	margin-bottom: -12px;\r
	border-top-color: #fff;\r
	}\r
.leaflet-tooltip-bottom:before {\r
	top: 0;\r
	margin-top: -12px;\r
	margin-left: -6px;\r
	border-bottom-color: #fff;\r
	}\r
.leaflet-tooltip-left {\r
	margin-left: -6px;\r
}\r
.leaflet-tooltip-right {\r
	margin-left: 6px;\r
}\r
.leaflet-tooltip-left:before,\r
.leaflet-tooltip-right:before {\r
	top: 50%;\r
	margin-top: -6px;\r
	}\r
.leaflet-tooltip-left:before {\r
	right: 0;\r
	margin-right: -12px;\r
	border-left-color: #fff;\r
	}\r
.leaflet-tooltip-right:before {\r
	left: 0;\r
	margin-left: -12px;\r
	border-right-color: #fff;\r
	}\r
\r
/* Printing */\r
\r
@media print {\r
	/* Prevent printers from removing background-images of controls. */\r
	.leaflet-control {\r
		-webkit-print-color-adjust: exact;\r
		print-color-adjust: exact;\r
		}\r
	}\r
`;var Kn=`.expanded .zoomed {
  position: fixed !important;
  inset: 0;
  z-index: 99999;
  width: 100vw;
  height: 100dvh;
  background: var(--paper);
  border-radius: 0;
}
.expanded .exit {
  position: fixed;
  top: calc(10px + env(safe-area-inset-top));
  right: 10px;
  z-index: 100000;
}
:host {
  display: block;
  container-type: inline-size;
  font-family: var(
    --ha-font-family-body,
    var(
      --primary-font-family,
      var(--paper-font-body1_-_font-family, system-ui, sans-serif)
    )
  );
  line-height: 1.45;
  --radius: 16px;
  --border: 1px;
  --selected: #1061d7;
  --on-selected: white;
  --blue: #71b6ff;
  --mint: #50e3b4;
  --amber: #ffc264;
  --red: #ff747c;
  --severe: #ff8ca7;
  --muted: #abbfd9;
  --paper: #081325;
  --panel: #101f36;
  --ink: #f1f6ff;
  --line: #263b55;
  --soft: #193153;
  --shadow: 0 6px 18px #0107132c;
}
:host([light]) {
  --blue: #075aca;
  --mint: #007356;
  --amber: #925100;
  --red: #be241c;
  --severe: #900323;
  --muted: #48617e;
  --paper: #eaf1fa;
  --panel: white;
  --ink: #102341;
  --line: #ccdcec;
  --soft: #dfedff;
  --shadow: 0 6px 18px #17314c10;
}
:host([data-theme="charcoal"]) {
  --paper: #121315;
  --panel: #202225;
  --soft: #313439;
  --line: #3c4045;
  --ink: #f1f2f3;
  --muted: #bfc3c9;
  --blue: #96caff;
}
:host([data-theme="auto"]) {
  --paper: var(--primary-background-color, light-dark(#f5f5f5, #111));
  --panel: var(
    --ha-card-background,
    var(--card-background-color, light-dark(#fff, #1c1c1c))
  );
  --ink: var(--primary-text-color, light-dark(#212121, #e1e1e1));
  --muted: var(--secondary-text-color, light-dark(#616161, #bdbdbd));
  --line: var(
    --ha-card-border-color,
    var(--divider-color, color-mix(in srgb, var(--ink) 16%, transparent))
  );
  --soft: color-mix(in srgb, var(--ink) 7%, var(--panel));
  --blue: var(--primary-color, light-dark(#007ba5, #50c7ee));
  --selected: var(--blue);
  --on-selected: var(--text-primary-color, white);
  --radius: var(--ha-card-border-radius, 12px);
  --border: var(--ha-card-border-width, 1px);
  --shadow: var(--ha-card-box-shadow, none);
}
* {
  box-sizing: border-box;
}
main {
  background: var(--paper);
  color: var(--ink);
  border: var(--border) solid var(--line);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: clamp(12px, 2.2cqi, 28px);
  font-size: var(--ha-font-size-m, 14px);
  overflow-wrap: anywhere;
  overflow: hidden;
  position: relative;
  color-scheme: dark;
}
:host([light]) main {
  color-scheme: light;
}
header,
.row,
nav,
button,
.actions,
.tag,
.legend,
.pill {
  display: flex;
  align-items: center;
  gap: 9px;
}
header {
  gap: 12px;
  margin-bottom: 14px;
}
header > svg {
  width: 42px;
  height: 42px;
  flex: none;
}
h1,
h2,
h3,
p {
  margin: 0;
}
h1 {
  font-weight: 750;
  font-family: var(--ha-font-family-heading, inherit);
  font-size: clamp(17px, 2.4cqi, 22px);
  letter-spacing: -0.65px;
}
h2 {
  font-size: 17px;
  letter-spacing: -0.3px;
}
h3 {
  font-size: 16px;
}
small,
.sub {
  color: var(--muted);
  font-size: 12px;
}
small {
  display: block;
}
.push {
  margin-left: auto;
}
.grow {
  flex: 1;
  min-width: 0;
}
.row {
  justify-content: space-between;
  flex-wrap: wrap;
}
.actions,
.legend {
  flex-wrap: wrap;
}
button,
input,
select {
  font: inherit;
  color: inherit;
  background: var(--soft);
  border-radius: min(10px, var(--radius));
  padding: 9px 12px;
  border: 1px solid transparent;
  min-height: 44px;
  min-width: 0;
}
button {
  justify-content: center;
  cursor: pointer;
  transition:
    background 0.15s,
    transform 0.15s;
  line-height: 1.2;
  font-weight: 600;
}
button:hover,
button:focus-visible {
  border-color: var(--blue);
  transform: translateY(-1px);
}
button:disabled {
  opacity: 0.5;
  cursor: default;
}
button.primary,
nav .active {
  background: var(--selected);
  color: var(--on-selected);
}
button.plain {
  background: transparent;
  color: var(--blue);
  padding: 6px;
}
button.danger {
  color: var(--red);
}
nav {
  padding: 5px;
  border-radius: var(--radius);
  background: var(--panel);
  border: var(--border) solid var(--line);
  gap: 3px;
  overflow-x: auto;
  scrollbar-width: thin;
  margin-bottom: 18px;
}
nav button {
  flex: 1;
  white-space: nowrap;
  color: var(--muted);
  background: transparent;
  font-size: 13px;
  padding: 10px;
}
.ico {
  --mdc-icon-size: 18px;
  width: 18px;
  height: 18px;
  flex: none;
  vertical-align: middle;
}
.pill,
.tag {
  font-size: 12px;
  font-weight: 650;
  padding: 6px 10px;
  border-radius: 24px;
  width: fit-content;
  background: color-mix(in srgb, currentColor 10%, transparent);
  color: var(--t, var(--blue));
}
.dot {
  display: inline-block;
  width: 9px;
  height: 9px;
  background: var(--t, currentColor);
  border-radius: 50%;
  flex: none;
}
.pill .dot {
  box-shadow: 0 0 10px currentColor;
}
.grid,
.metrics,
.split,
.stack {
  display: grid;
  gap: 14px;
  min-width: 0;
}
.metrics {
  grid-template-columns: repeat(3, minmax(0, 1fr));
  margin-bottom: 14px;
}
.metrics.four {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}
@container (max-width: 820px) {
  .metrics.four {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
.grid {
  grid-template-columns: repeat(auto-fit, minmax(min(310px, 100%), 1fr));
}
.split {
  grid-template-columns: minmax(0, 1.8fr) minmax(280px, 1fr);
  align-items: start;
}
section,
.box,
details,
.message {
  background: var(--panel);
  padding: 16px;
  border: var(--border) solid var(--line);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  min-width: 0;
  overflow-wrap: anywhere;
}
section > h2,
section > .row:first-child {
  margin-bottom: 13px;
}
.metric {
  display: flex;
  align-items: center;
  gap: 12px;
  text-align: left;
  justify-content: flex-start;
  padding: 16px;
  overflow: hidden;
}
.metric b,
.num {
  display: block;
  font-size: 26px;
  line-height: 1.2;
  letter-spacing: -0.5px;
  font-variant-numeric: tabular-nums;
}
.metric span:not(.tile) {
  font-size: 13px;
  color: var(--muted);
}
.tile {
  width: 42px;
  height: 42px;
  background: color-mix(in srgb, currentColor 12%, transparent);
  color: var(--t, var(--blue));
  border-radius: 13px;
  display: grid;
  place-items: center;
  flex: none;
}
.tile .ico {
  --mdc-icon-size: 23px;
  width: 23px;
  height: 23px;
}
.message {
  padding: 12px;
  color: var(--amber);
  margin-bottom: 12px;
}
.map {
  height: clamp(325px, 41cqi, 510px);
  border-radius: min(12px, var(--radius));
  isolation: isolate;
  background: light-dark(#e2e9ef, #17232f);
}
.live .map {
  height: clamp(390px, 61vh, 820px);
}
:host([dark-map]) .leaflet-tile-pane {
  filter: invert(100%) hue-rotate(183deg) saturate(0.66) brightness(1.3)
    contrast(0.82);
}
.map:fullscreen,
.photo:fullscreen {
  height: 100%;
  width: 100%;
  border-radius: 0;
}
.map .leaflet-control-attribution {
  font-size: 10px;
  background: #fffffff0;
  color: #182d43;
}
.map .leaflet-popup-content {
  font-size: 13px;
  line-height: 1.5;
}
.map .pin {
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
  border-radius: 50%;
  color: white;
  background: var(--pin);
  border: 2px solid white;
  box-shadow: 0 3px 10px #02132d80;
  font-weight: 800;
  font-size: 16px;
}
.legend {
  font-size: 11px;
  gap: 7px 11px;
  color: var(--muted);
  margin-top: 12px;
}
.legend i {
  display: inline-block;
  width: 14px;
  height: 5px;
  border-radius: 4px;
  vertical-align: middle;
  margin-right: 4px;
}
.modes {
  display: inline-flex;
  flex-shrink: 0;
  gap: 2px;
  padding: 3px;
  border: var(--border) solid var(--line);
  border-radius: var(--radius);
  background: var(--panel);
}
.modes button {
  background: transparent;
  border: 0;
  padding: 7px 12px;
  font-size: 13px;
}
.modes [aria-pressed="true"] {
  background: var(--selected);
  color: var(--on-selected);
}
.journey {
  margin-top: 14px;
}
.estimate [data-refresh] {
  display: block;
  color: var(--blue);
  margin-top: 3px;
}
.saved-reports h3 {
  border-top: 1px solid var(--line);
  margin: 12px 0 5px;
  padding-top: 12px;
}
.saved-reports p {
  margin: 6px 0;
}
.avoidance {
  padding: 14px;
  border-inline-start: 4px solid var(--amber);
  border-radius: min(10px, var(--radius));
  background: color-mix(in srgb, var(--amber) 8%, var(--panel));
}
.avoidance h3 {
  color: var(--amber);
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 5px;
}
.avoidance .item .grow {
  flex-basis: min(200px, 100%);
}
.avoidance .item span + span {
  font-size: 13px;
  color: var(--muted);
}
.avoidance > small {
  margin-top: 10px;
}
.journey .item {
  justify-content: space-between;
  flex-wrap: wrap;
}
#search label {
  white-space: nowrap;
  flex-shrink: 0;
}
#search select {
  width: auto;
}
#search input {
  flex: 1 1 180px;
  min-width: 115px;
}
@container (max-width:680px) {
  header {
    flex-wrap: wrap;
  }
  header .modes {
    order: 3;
    width: 100%;
  }
  header .modes button {
    flex: 1;
  }
}
.maptools {
  margin-bottom: 10px;
}
.maptools label {
  display: flex;
  align-items: center;
  gap: 5px;
}
.item {
  padding: 12px 0;
  border-bottom: 1px solid var(--line);
  display: flex;
  gap: 10px;
  align-items: center;
  width: 100%;
  text-align: left;
  justify-content: flex-start;
  color: var(--ink);
  background: none;
  border-radius: 0;
}
.item:last-child {
  border-bottom: 0;
  padding-bottom: 0;
}
.item:first-child {
  padding-top: 0;
}
.item small {
  margin-top: 4px;
  font-weight: 400;
}
.gauge {
  width: 104px;
  position: relative;
  text-align: center;
  flex: none;
}
.gauge svg {
  display: block;
  width: 100%;
}
.gauge b {
  position: absolute;
  top: 35%;
  left: 0;
  width: 100%;
  font-size: 24px;
}
.gauge small {
  margin-top: -8px;
}
.info {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin: 12px 0;
}
.info b {
  font-size: 15px;
}
summary {
  cursor: pointer;
  font-weight: 650;
}
details > p,
p.sub {
  margin-top: 10px;
}
label {
  display: grid;
  gap: 5px;
  color: var(--muted);
  font-weight: 600;
  font-size: 13px;
}
input,
select {
  color: var(--ink);
  width: 100%;
  border-color: var(--line);
  background: var(--paper);
  font-size: 15px;
}
input[type="checkbox"] {
  min-height: 17px;
  width: 17px;
  margin: 0;
  accent-color: var(--selected);
}
.photo {
  width: 100%;
  object-fit: contain;
  border-radius: min(10px, var(--radius));
  background: #040b18;
  margin: 8px 0;
  cursor: zoom-in;
}
.bar {
  height: 7px;
  background: var(--line);
  border-radius: 8px;
  overflow: hidden;
  margin: 7px 0 12px;
}
.bar div {
  height: 100%;
  background: var(--blue);
}
footer {
  color: var(--muted);
  font-size: 11px;
  margin-top: 16px;
  display: flex;
  justify-content: space-between;
  gap: 6px;
  flex-wrap: wrap;
}
.empty {
  padding: 20px;
  text-align: center;
  color: var(--muted);
  font-size: 14px;
}
a {
  color: var(--blue);
}
.leaflet-container a {
  color: #145593;
}
@container (max-width:870px) {
  .split {
    grid-template-columns: 1fr;
  }
  .metric {
    padding: 12px;
    gap: 8px;
  }
  .metric .tile {
    width: 33px;
    height: 33px;
  }
  .metric b {
    font-size: 22px;
  }
}
@container (max-width:600px) {
  .metrics {
    gap: 6px;
  }
  .metric b {
    font-size: 20px;
  }
  section,
  details,
  .box {
    padding: 12px;
  }
  .split,
  .stack,
  .grid {
    gap: 10px;
  }
  header > svg {
    width: 41px;
    height: 41px;
  }
  header {
    gap: 9px;
    flex-wrap: wrap;
    margin-bottom: 12px;
  }
  header .sub {
    font-size: 11px;
  }
  nav {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    padding: 4px;
    gap: 1px;
    margin-bottom: 10px;
  }

  .map {
    height: clamp(360px, 52dvh, 480px);
  }
  h2 {
    font-size: 17px;
  }
  .info {
    gap: 9px;
  }
  .maptools {
    font-size: 12px;
  }
}

:host([data-theme="midnight"]) main,
:host([data-theme="light"]) main {
  background:
    radial-gradient(ellipse at 5% 0%, #2079fa23, transparent 46%), var(--paper);
  border-radius: 22px;
}
:host([data-theme="auto"])
  :is(nav, .modes)
  button:is(.active, [aria-pressed="true"]) {
  color: var(--ink);
  background: color-mix(in srgb, var(--blue) 18%, var(--panel));
  box-shadow: inset 0 -3px var(--blue);
}
.status {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 2px 10px;
}
.status .dot {
  width: 8px;
  height: 8px;
  margin-right: 2px;
}
.status > span + span {
  border-left: 1px solid var(--line);
  padding-left: 10px;
}
.traffic-age {
  font-weight: 700;
  color: var(--ink);
}
.gps-age {
  color: var(--mint);
  font-weight: 650;
}
.expired {
  color: var(--amber);
}
.gps {
  margin-top: 8px;
  border-top: 1px solid var(--line);
  padding-top: 10px;
}
.gps small {
  margin-top: 3px;
}
.gps label {
  display: flex;
  align-items: center;
}
.gps select,
.layer-options select {
  width: auto;
}
.error:not(:empty) {
  padding: 10px 0;
}
.waiting:before {
  content: "";
  display: inline-block;
  width: 14px;
  height: 14px;
  border: 2px solid currentColor;
  border-top-color: transparent;
  border-radius: 100%;
  margin-right: 8px;
  vertical-align: middle;
  animation: spin 1s linear infinite;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
.skeleton {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin: 10px 0;
}
.skeleton i {
  background: var(--soft);
  border-radius: var(--radius);
  height: 70px;
  animation: pulse 1s ease-in-out infinite alternate;
}
.skeleton i:last-child {
  grid-column: 1/-1;
  height: 240px;
}
@keyframes pulse {
  to {
    opacity: 0.45;
  }
}
.wide {
  display: contents;
}
.narrow {
  display: none;
}
.extras {
  gap: 6px;
  margin: 0 0 12px;
  flex-wrap: wrap;
}
.extras button {
  flex: 1;
}
.extras .active {
  box-shadow: inset 0 -3px var(--blue);
}
.layer-options {
  background: var(--paper);
  padding: 6px 12px;
  border-radius: min(var(--radius), 10px);
}
.layer-options label,
.maptools label:has([type="checkbox"]) {
  min-height: 44px;
  cursor: pointer;
}
.layer-options .actions {
  gap: 0 16px;
}
.layer-options fieldset {
  border: 0;
  border-top: 1px solid var(--line);
  margin: 4px 0 0;
  padding: 3px 0;
  min-width: 0;
}
.layer-options legend {
  font-size: 12px;
  color: var(--muted);
  padding-right: 8px;
}
.places:not(:empty) {
  margin: 0 0 10px;
  gap: 6px;
}
#place label {
  flex: 1 1 220px;
  display: grid;
}
#place {
  align-items: end;
}
.place {
  max-width: 100%;
  font-size: 13px;
}
.map .pin.cluster {
  border-width: 3px;
  font-size: 14px;
  box-shadow:
    0 0 0 4px #2456a643,
    0 2px 8px #0006;
}
.map .leaflet-control-zoom a {
  width: 40px;
  height: 40px;
  line-height: 40px;
}
.map .leaflet-popup-content-wrapper,
.map .leaflet-popup-tip {
  background: var(--panel);
  color: var(--ink);
}
.map a.leaflet-popup-close-button {
  color: var(--ink);
}
.map .leaflet-popup-content button {
  margin-top: 6px;
  color: var(--on-selected);
  background: var(--selected);
}
.report {
  padding: 0;
}
.report summary {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  padding: 12px 16px;
  list-style: none;
}
.report summary::-webkit-details-marker {
  display: none;
}
.report summary:after {
  content: "";
  border: solid currentColor;
  border-width: 0 2px 2px 0;
  width: 7px;
  height: 7px;
  transform: rotate(45deg);
  margin: 0 4px 4px;
}
.report[open] summary:after {
  transform: rotate(225deg);
  margin-top: 6px;
}
.report summary small {
  font-weight: 400;
}
.report[open] {
  padding: 0 16px 14px;
}
.report[open] summary {
  padding-inline: 0;
  border-bottom: 1px solid var(--line);
}
summary:focus-visible,
button:focus-visible,
input:focus-visible,
select:focus-visible {
  outline: 2px solid var(--blue);
  outline-offset: -2px;
}
:host([compact]) main {
  padding: 9px;
}
:host([compact]) :is(.stack, .metrics, .split, .grid) {
  gap: 8px;
}
:host([compact]) :is(header, nav, .metrics, section > .row:first-child) {
  margin-bottom: 8px;
}
:host([compact]) :is(section, .metric, .box) {
  padding: 9px;
}
:host([compact]) .item {
  padding-block: 6px;
}
:host([compact]) .gauge {
  width: 80px;
}
:host([compact]) .gauge b {
  font-size: 19px;
}
:host([compact]) section:not(.live) .map {
  height: clamp(255px, 34cqi, 360px);
}
@container (max-width:960px) {
  .wide {
    display: none;
  }
  .narrow {
    display: flex;
  }
  nav button {
    flex-direction: column;
    gap: 4px;
    padding: 7px 2px;
    font-size: 12px;
  }
}
@container (max-width:600px) {
  .maphead {
    gap: 3px;
  }
  .maphead .actions {
    justify-content: space-between;
    width: 100%;
    gap: 3px;
  }
  .maphead .actions button {
    gap: 4px;
    padding: 6px;
    font-size: 13px;
  }
  .live .map {
    height: clamp(420px, 64dvh, 700px);
  }
  .metric {
    padding: 10px;
    gap: 8px;
  }
  .metric .tile {
    display: grid;
    width: 31px;
    height: 31px;
  }
  .metric .tile .ico {
    --mdc-icon-size: 19px;
    width: 19px;
    height: 19px;
  }
  .metrics:not(.four) .tile {
    display: none;
  }
  .metrics .metric span:not(.tile) {
    font-size: 12px;
  }
  .report summary {
    padding: 11px;
    gap: 8px;
  }
  .report summary .grow {
    min-width: 45%;
  }
  .report summary .tag {
    order: 4;
    margin-left: 40px;
  }
  .report .tile {
    width: 32px;
    height: 32px;
  }
  .report[open] {
    padding: 0 11px 11px;
  }
  #search {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 6px;
  }
  #search label {
    grid-column: 1/-1;
  }
  #search select {
    flex: 1;
  }
  #search input {
    min-width: 0;
  }
  #search button {
    gap: 4px;
    padding-inline: 9px;
  }
  input,
  select {
    font-size: 16px;
  }
  nav button {
    font-size: clamp(9px, 3cqi, 12px);
  }
  .item .gauge {
    width: 84px;
  }
  .item .gauge b {
    font-size: 20px;
  }
  .actions {
    gap: 6px;
  }
}
@container (max-width:350px) {
  .metrics .tile,
  .maphead .actions .ico,
  #search .ico {
    display: none;
  }
  .metric {
    padding: 8px;
  }
  .status {
    gap: 3px 6px;
  }
  .status > span + span {
    padding-left: 6px;
  }
  .metrics .metric span:not(.tile) {
    font-size: 11px;
  }
}
@media (prefers-reduced-motion: reduce) {
  * {
    transition: none !important;
    animation: none !important;
  }
}
`;var bi=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96"><defs><linearGradient id="mtw" x2=".8" y2="1"><stop stop-color="#228aff"/><stop offset="1" stop-color="#093489"/></linearGradient></defs><rect width="96" height="96" rx="23" fill="url(#mtw)"/><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M36 11 9 85M60 11l27 74" stroke="#84ffde" stroke-width="5"/><path d="M48 12v8m0 53v10" stroke="white" stroke-width="5"/><path d="M19 50 25 34Q27 26 36 26H60Q69 26 71 34L77 50V66H19Z" fill="#081e43" stroke="#081e43" stroke-width="10"/><path d="M18 62V50L24 43 29 31Q30 28 35 28H61Q66 28 67 31L72 43 78 50V62ZM25 44H71M24 63v4m48-4v4" stroke="white" stroke-width="5"/><path d="m26 52 7 2m30 0 7-2" stroke="#72ffcd" stroke-width="5"/></g></svg>
`;var Yn="motor_traffic_watch_za",le="motor-traffic-watch-za",Pi=["Overview","Live Traffic","My Routes","Incidents","Cameras","Statistics","Settings"],$e=["M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z","M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15","M5 15a3 3 0 1 1 0 6 3 3 0 1 1 0-6M19 3a3 3 0 1 1 0 6 3 3 0 1 1 0-6M8 18h9a3 3 0 0 0 0-6H7a3 3 0 0 1 0-6h9","M12 3 1 21h22zM12 10v4m0 3v.2","M3 6h12v12H3zM15 10l6-3v10l-6-3z","M4 21V12m8 9V3m8 18V8","M4 6h4m4 0h8M4 12h10m4 0h2M4 18h2m4 0h10M8 4h4v4H8zM14 10h4v4h-4zM6 16h4v4H6z","M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5","M12 3v18M3 12h18","M4 9h16v7H4zM5 16v4m14-4v4M4 9l3-5h10l3 5M7 12h1m8 0h1","M10 4 6 20m8-16 4 16M12 4v4m0 4v2m0 4v2"],Ds=["view-dashboard-outline","map-outline","map-marker-path","alert-outline","cctv","chart-bar","tune","fullscreen","plus","car-outline","road-variant","dots-horizontal","crosshairs-gps","layers-outline","star-outline","home-outline","magnify","car-emergency","minus-circle-outline","traffic-cone","traffic-light","weather-pouring","car-multiple","clock-outline","star","road-variant"];$e.push("M4 12h1m6 0h1m6 0h1","M12 2v4m0 12v4M2 12h4m12 0h4M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M13 12h-2","M2 8l10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5","M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z","M2 11l10-8 10 8M5 10v11h14V10M10 21v-7h4v7","M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6","M3 12h18v7H3zM4 12l3-5h10l3 5M12 5V2M4 4l1 1m15-1-1 1M6 15h1m10 0h1","M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M6 12h12","M3 21h18M5 21l6-18h2l6 18M9 10h6M7 15h10","M7 2h10v20H7zM12 6h.1M12 12h.1M12 18h.1","M6 14a4 4 0 0 1 0-8 6 6 0 0 1 11 1 4 4 0 0 1 0 8M8 16l-2 5m7-5-2 5m7-5-2 5",$e[9],"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2","M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z",$e[10]);var Oe=u=>({Accident:17,"Road closure":18,"Lane closure":25,Roadworks:19,"Traffic light failure":20,Weather:21,Flood:21,Congestion:22,"Broken-down vehicle":9})[u]??3,Li={auto:"Home Assistant (default)",midnight:"Midnight",light:"Light",charcoal:"Dark"},to=u=>({...Re.getStubConfig(),...u,theme:u.theme==="dark"?"midnight":Object.hasOwn(Li,u.theme)?u.theme:"auto"}),mt=u=>customElements.get("ha-icon")?`<ha-icon aria-hidden="true" class="ico" icon="mdi:${Ds[u]}"></ha-icon>`:'<svg aria-hidden="true" class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+$e[u]+'"/></svg>',b=u=>String(u??"\u2014").replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a]),J=(u,a=!1,r=!1)=>{if(!u)return"\u2014";let l=new Date(typeof u=="number"?u*1e3:u);return isNaN(+l)?b(u):l.toLocaleString("en-ZA",{timeZone:"Africa/Johannesburg",hour:"2-digit",minute:"2-digit",...r?{second:"2-digit"}:{},hourCycle:"h23",...a?{day:"numeric",month:"short"}:{}})},Be={"Free flow":"#14bf8d",Moderate:"#f6ab27",Heavy:"#ee4c49",Severe:"#9c113a",Unknown:"#8694a8"},ki=u=>({"Free flow":"mint",Moderate:"amber",Heavy:"red",Severe:"severe",Unknown:"muted",Available:"mint",Idle:"muted",Major:"red","Road closure":"red",Accident:"red"})[u]||"blue",xt=(u,a=ki(u))=>'<span class="tag" style="--t:var(--'+a+')"><i class="dot"></i>'+b(u)+"</span>",Q=u=>u==null?"\u2014":Math.round(u*10)/10+" min",Ti=u=>!Number.isFinite(u)||u<0?"Delay unavailable":u===0?"No delay":"+"+Q(u)+" delay",O=(u,a,r="",l=-1)=>'<button type="button" data-do="'+b(u)+'" class="'+r+'">'+(l<0?"":mt(l))+a+"</button>",Ze=(u,a="blue")=>'<span class="tile" style="--t:var(--'+a+')">'+mt(u)+"</span>",tt=u=>'<div class="empty">'+u+"</div>",Bt=u=>'<div class="info">'+Object.entries(u).map(([a,r])=>"<div><small>"+b(a)+"</small><b>"+b(r)+"</b></div>").join("")+"</div>",Jn=u=>`<div class="gauge"><svg viewBox="0 0 110 94"><path d="M22 81a42 42 0 1 1 66 0" stroke="var(--line)" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M22 81a42 42 0 1 1 66 0" pathLength="100" stroke="${Be[u.level]}" stroke-dasharray="${Math.min(100,(u.speed||0)/1.2)} 100" stroke-width="9" stroke-linecap="round" fill="none"/></svg><b>${u.speed??"\u2014"}</b><small>km/h avg</small></div>`,he=u=>{let a=Math.floor((Date.now()/1e3-u)/60);return u?a<1?"just now":a<60?a+" min ago":a<1440?Math.floor(a/60)+" h ago":Math.floor(a/1440)+" d ago":"unknown"},Xn=u=>`<small class="estimate"><strong>${u.cached?"Cached estimate":"TomTom estimate"}</strong> \xB7 <span data-ts="${u.at}">${he(u.at)}</span> \xB7 ${J(u.at,!0)} SAST${u.refresh_at?`<span data-refresh="${u.refresh_at}"></span>`:""}</small>`,Hs=(u,a)=>{let r=u.hazards||[],l=new Set(r.map(g=>g.id).filter(Boolean)),c=u.events.filter(g=>g.source!=="TomTom Routing"&&!l.has(g.id));return`<div class="saved-reports">
    <h3>On this route \xB7 ${r.length}</h3>
    ${r.map(g=>`<p>${b(g.kind)} \xB7 ${b(g.start_km)} km from start \xB7 ${Ti(g.delay)}</p>`).join("")||"<small>No traffic sections reported by TomTom Routing</small>"}
    <h3>Nearby reports \xB7 ${a?c.length:"Unavailable"}</h3>
    ${a?`<small>Within 250 m of the route \xB7 Impact unconfirmed</small>${c.map(g=>`<p>${b(g.kind)} \xB7 ${b(g.road)}</p>`).join("")}`:""}
  </div>`},wi=u=>u==null?"":xt(u>0?"+"+Q(u):"No delay",u>=10?"red":u>0?"amber":"mint"),Qn='<div class="skeleton" aria-hidden="true"><i></i><i></i><i></i><i></i></div>',dt=u=>u?u.join(", "):"Home",Et=(u,a,r,l="text",c="")=>`<label>${a}<input name="${u}" type="${l}" value="${b(r)}" ${c} required></label>`,Ie=u=>{if(!u||u.toLowerCase().trim()==="home")return null;let a=u.split(",").map(Number);if(a.length!==2||!a.every(Number.isFinite))throw Error("Use latitude, longitude or Home");return a},Re=class extends HTMLElement{static getConfigElement(){return document.createElement(le+"-editor")}static getStubConfig(){return{theme:"auto",compact:!1,home:!0,tiles:!0,tab:"Overview"}}getCardSize(){return 12}getGridOptions(){return{columns:36,rows:"auto",min_columns:6}}constructor(){super(),this.attachShadow({mode:"open"}),this.tab=0,this.layers={routes:!0,roads:!0,events:!0,cameras:!0,radius:!0},this.hiddenKinds=new Set,this.mapStyle="auto",this.photos=new Map,this.filter="All",this.origin="home",this.nearMode=!1,this.gpsPending=!1,this.resumeNear=()=>{!document.hidden&&this.nearMode&&this.read()},this.revision=0,this.shadowRoot.innerHTML="<style>"+Vn.replace(/url\([^)]+\)/g,"none")+`
`+Kn+"</style><main></main>",this.main=this.shadowRoot.querySelector("main"),this.main.addEventListener("click",a=>{let r=a.target.closest("[data-do]");r&&this.action(r.dataset.do,r)}),this.main.addEventListener("submit",a=>{a.preventDefault(),this.submit(a.target)}),this.main.addEventListener("input",a=>{a.target.name==="query"&&(this.query=a.target.value)}),this.main.addEventListener("change",a=>{let r=a.target;if(r.dataset.layer){this.layers[r.dataset.layer]=r.checked;let l=this.main.querySelector("fieldset");l&&(l.disabled=!this.layers.events),this.draw()}r.dataset.kind&&(r.checked?this.hiddenKinds.delete(r.dataset.kind):this.hiddenKinds.add(r.dataset.kind),this.draw()),r.name==="mapStyle"&&(this.mapStyle=r.value,this.theme()),r.name==="radius"&&!this.busy&&(this.nearRadius=Number(r.value)||void 0,this.revision++,this.view=this.nearData=this.nearError=null,this.render(),this.readNear()),r.name==="origin"&&!this.busy&&(this.origin=r.value),r.name==="filter"&&(this.filter=r.value,this.render())})}setConfig(a){this.config=to(a),this.toggleAttribute("compact",!!this.config.compact),this.tab=Math.max(0,Pi.indexOf(a.tab)),this.resetMode(!1),this.theme(),this.render()}set hass(a){this._h&&this._h.user?.id!==a.user?.id&&(this.resetMode(!1),this.photos.clear(),this.data=null,this.tab=0,this.started=!1,this.render()),this._h=a,this.theme(),!this.started&&this.isConnected&&this.start()}theme(){let a=this.config?.theme??"auto";this.dataset.theme!==a&&(this.dataset.theme=a);let r=a==="light"||a==="auto"&&this._h?.themes?.darkMode!==!0;this.toggleAttribute("light",r),this.toggleAttribute("dark-map",this.mapStyle==="dark"||this.mapStyle==="auto"&&!r)}connectedCallback(){this._h&&this.start()}disconnectedCallback(){this.started=!1,document.removeEventListener("visibilitychange",this.resumeNear),this.resetMode(!1),clearInterval(this.timer),this.cleanup()}cleanup(){this.resize?.disconnect(),this.map?.remove(),this.group=this.incidentGroup=null,this.routePins=this.leaders=null,this.map=null}start(){this.started||(this.started=!0,document.addEventListener("visibilitychange",this.resumeNear),this.read(),this.scheduleReads())}scheduleReads(){clearInterval(this.timer),this.started&&(this.timer=setInterval(()=>{document.hidden||(this.updateTimes(),this.read())},this.gpsPending?5e3:3e4))}setPending(a){this.gpsPending!==a&&(this.gpsPending=a,this.scheduleReads())}call(a,r={}){return this._h.callWS({type:Yn+"/card",action:a,item:r})}async read(){if(this.busy||this.editing||this.shadowRoot.activeElement?.matches("input:not([type=checkbox]),select:not([name=mapStyle])")||this.shadowRoot.fullscreenElement||this.main.classList.contains("expanded")||this.preview||this.results?.length||this.selected&&this.tab===1)return;if(this.nearMode)return this.readNear();let a=this.revision;try{let r=await this.call("read");if(a!==this.revision||this.preview||this.results?.length||this.busy||this.editing||!this.isConnected||this.shadowRoot.activeElement?.matches("input:not([type=checkbox]),select:not([name=mapStyle])")||this.shadowRoot.fullscreenElement||this.main.classList.contains("expanded"))return;let l=this.data?.checked!==r.checked||Date.now()/1e3-r.checked>180||this.tab===6||this.offline||!this.map&&this.tab<2;this.data=r,this.offline=!1,l&&this.render()}catch{if(a!==this.revision)return;this.offline=!0,this.render()}}resetMode(a){this.revision++,this.setPending(!1),this.nearMode=a,this.nearRadius=void 0,this.more=!1,this.activeOnly=!1,this.query=this.nearData=this.nearError=this.preview=this.results=this.selected=this.destName=this.view=this.focus=this.editing=null,this.filter="All",this.origin=a?"gps":"home"}async readNear(){if(!this.nearMode||!this.data?.near_enabled||this.nearRead===this.revision)return;let a=++this.revision;this.nearRead=a;try{let r=await this.call("near",{near_view:!document.hidden,...this.nearRadius?{radius:this.nearRadius}:{}});if(a!==this.revision||this.busy||this.preview||this.selected||this.results?.length||!this.isConnected)return;let l=this.nearData;if(this.setPending(!1),l?.updated===r.updated&&l?.last===r.last&&l?.notice===r.notice&&l?.radius===r.radius&&l?.configured_radius===r.configured_radius&&l?.accuracy===r.accuracy&&l?.notifications===r.notifications)return;(l?.updated!==r.updated||l?.radius!==r.radius)&&(this.view=null),this.nearData=r,this.nearError=null}catch(r){if(a!==this.revision)return;let l=r.code==="gps_pending";if(l&&this.gpsPending&&this.nearError===r.message)return;this.setPending(l),this.nearData=null,this.nearError=r.message||"Near Me unavailable"}finally{this.nearRead===a&&(this.nearRead=null)}this.render()}updateTimes(){let a=Date.now()/1e3;for(let r of this.main.querySelectorAll("[data-ts]")){let l=+r.dataset.ts,c=r.classList.contains("gps-age")&&a-l>900,g=r.hasAttribute("data-ttl")&&a-l>=+r.dataset.ttl;r.textContent=(c?"Expired \xB7 ":"")+he(l)+(g?" \xB7 Stale":""),r.classList.toggle("expired",c||g)}for(let r of this.main.querySelectorAll("[data-refresh]")){let l=+r.dataset.refresh;r.textContent=a>=l?this.preview?"Refresh available":"Awaiting scheduled check":`Cache expires at ${J(l,!1,!0)} SAST`}}header(a,r,l){let c=l?.incidents_at,g=l?.provider==="itraffic"?"i-TRAFFIC":"Incidents",f=this.data.usage?.find(_=>_.name===g)?.interval;return`<header>${bi}<div class="grow"><h1>Motor Traffic Watch ZA</h1><div class="sub status">
      <span style="--t:var(--${r})"><i class="dot"></i> ${a}</span>
      ${l?.provider&&l.provider!=="none"?`<span class="traffic-age">Traffic ${c?`<span title="${J(c,!0)} SAST" data-ts="${c}" data-ttl="${f?f*60:1/0}">${he(c)}</span>`:"unavailable"}</span>`:""}
      ${l?.radius?`<span>${l.radius} km</span>`:""}
      ${!this.nearMode&&l?.checked?`<span title="${J(l.checked,!0)} SAST">Checked <span data-ts="${l.checked}">${he(l.checked)}</span></span>`:""}
      </div></div>${this.modeSwitch()}</header>`}navigation(a){let r=(c,g=Pi[c])=>O("tab:"+c,g,this.tab===c?"active":"",c),l=[...a.camera_access?[4]:[],5,6].map(c=>r(c)).join("");return`<nav aria-label="Traffic views">${r(0)}${r(1,'<span class="wide">Live Traffic</span><span class="narrow">Map</span>')}${r(2,'<span class="wide">My Routes</span><span class="narrow">Routes</span>')}${r(3)}<div class="wide">${l}</div><button class="narrow ${this.tab>=4||this.more?"active":""}" aria-expanded="${!!this.more}" data-do="more">${mt(11)}More</button></nav>${this.more?`<div class="narrow extras">${l}</div>`:""}`}modeSwitch(){return`<div class="modes" role="group" aria-label="Monitoring area"><button data-do="mode:home" aria-pressed="${!this.nearMode}">${mt(15)}Home</button><button data-do="mode:near" aria-pressed="${this.nearMode}">${mt(12)} Near Me</button></div>`}renderNear(){let a=this.nearData,r=this.data.gps_refresh,l=this.nearError||(this.data.near_enabled?r?"Checking GPS and waiting for a fresh phone report if needed\u2026":"Checking phone location\u2026":"Choose your Companion App tracker in the integration options. Near Me requires permission to read that tracker."),c=[...this.main.querySelectorAll("details[open]")].map(_=>_.dataset.key),g=a?.configured_radius??a?.radius,f=this.gpsPending||!this.nearError&&!a&&this.data.near_enabled;if(this.main.innerHTML=`${this.header(a?"Near Me":f?"Checking GPS":"Near Me unavailable",a?"mint":"amber",a)}
      <div class="error" role="alert" style="color:var(--amber)"></div>
      ${typeof r=="boolean"?`<div class="row"><button type="button" data-do="gps-refresh" aria-pressed="${r}">Silent GPS refresh \xB7 ${r?"On":"Off"}</button><small class="grow">Requests a fresh location when GPS expires. Alert settings stay separate.</small></div>`:""}
      ${a?`<div class="stack">
        <div class="row gps">
          <div><strong>${a.events.length} nearby report${a.events.length===1?"":"s"}</strong>
          <small>GPS \xB7 ${J(a.updated)} SAST${a.accuracy?" \xB7 \xB1"+Math.round(a.accuracy)+" m":""} \xB7 <span class="gps-age" data-ts="${a.updated}">${he(a.updated)}</span></small>
          <small>Traffic \xB7 ${J(a.last)} SAST</small></div>
          ${this.preview||this.selected||this.results?.length?"":`<label>View radius<select name="radius"><option value="">Default (${g} km)</option>${Array.from({length:45},(_,y)=>`<option value="${y+1}" ${this.nearRadius===y+1?"selected":""}>${y+1} km</option>`).join("")}</select></label>`}
          ${xt(a.notifications?"Proximity alerts on \xB7 "+g+" km":"Proximity alerts off",a.notifications?"mint":"muted")}
        </div>
        ${a.notice?tt(b(a.notice)):""}
        ${this.mapBox(!0)}
        ${this.preview?"":this.incidents(a)}
      </div><footer><span>${a.provider==="tomtom"?"\xA9 TomTom":"SANRAL i-TRAFFIC"}${this.preview&&a.provider!=="tomtom"?" \xB7 \xA9 TomTom Routing":""}</span><span>v${b(this.data.version)}</span></footer>`:`<div class="message ${f?"waiting":""}" role="status">${b(l)}${this.gpsPending?"<br>Near Me checks Home Assistant every 5 seconds while visible. The map will return automatically.":""}</div>${f?Qn:""}<div class="actions">${this.nearRadius?O("reset-radius","Use configured radius"):""}${this.nearError&&!this.gpsPending?O("retry","Retry"):""}<a href="/config/integrations/integration/motor_traffic_watch_za">Integration options</a></div>`}`,a){this.updateTimes();for(let _ of this.main.querySelectorAll("details"))_.open=c.includes(_.dataset.key);this.initMap()}}error(a){let r=this.main.querySelector(".error");r&&(r.textContent=a.message||"Request failed")}async save(a,r){this.busy=!0;try{this.data=await this.call(a,r),this.editing=null,this.render()}finally{this.busy=!1}}async action(a,r){if(this.busy)return;let[l,c]=a.split(":"),g=this.data;try{if(l==="reset-radius"){this.nearRadius=void 0,this.nearError=null,this.render(),await this.readNear();return}if(l==="more"){this.more=!this.more;let f=this.main.querySelector("nav");f.nextElementSibling?.matches(".extras")&&f.nextElementSibling.remove(),f.outerHTML=this.navigation(g),this.main.querySelector("[data-do=more]").focus({preventScroll:!0});return}if(l==="mode"){if(c==="near"===this.nearMode)return;this.resetMode(c==="near"),this.tab=this.nearMode?1:0,this.render(),await this.read();return}if(l==="gps-refresh"){let f=++this.revision;this.busy=!0;try{let _=await this.call("set_gps_refresh",{enabled:!g.gps_refresh});if(f!==this.revision||!this.isConnected)return;g.gps_refresh=_.gps_refresh,this.setPending(!1),this.nearError=null,this.render()}finally{this.busy=!1}await this.read();return}if(l==="check"){this.busy=!0;let f=++this.revision;this.main.querySelector(".error").textContent="Checking route\u2026";try{let _=await this.call("check_route",{origin:this.origin,destination:this.selected,near_view:this.nearMode&&!document.hidden});if(f!==this.revision||!this.isConnected)return;let y=this.nearMode?this.nearData:g,m=g.usage?.find(S=>S.name==="Incidents")?.interval;this.preview={..._,avoided:Gn(_,y,Date.now()/1e3,m)},this.view=null,this.render()}finally{this.busy=!1}return}if(l==="cleartrip"){this.query=null,this.preview=this.selected=this.destName=this.results=this.view=null,this.render(),await this.read();return}if(l==="hazard"||l==="avoided"){let f=(l==="hazard"?this.preview.hazards:this.preview.avoided)[c],_=U.default.latLngBounds(f.line);l==="avoided"&&_.extend(this.preview.line[f.segment]).extend(this.preview.line[f.segment+1]),this.map.fitBounds(_,{maxZoom:15,padding:[30,30]}),this.map.getContainer().scrollIntoView({block:"center"});return}if(l==="tab"&&(this.preview=this.destName=null,this.results=null,this.more=!1,this.query=null,this.activeOnly=a==="tab:2:active",this.tab=+c,this.editing=null,this.focus=null,this.selected=null,this.view=null,this.filter=a==="tab:3:closures"?g.provider==="tomtom"&&g.closures?.certain_sections!=null?"Certain closures":"Road closure":a==="tab:3:probable"?"Probable closures":"All"),l==="retry"){await this.read();return}if(l==="exit"){this.main.classList.remove("expanded"),this.main.querySelector(".zoomed")?.classList.remove("zoomed"),r.remove();return}if(l==="full"){let f=c==="map"?this.map.getContainer():r;f.requestFullscreen&&document.fullscreenEnabled?await f.requestFullscreen():(this.main.classList.add("expanded"),f.classList.add("zoomed"),this.main.insertAdjacentHTML("beforeend",O("exit","Close","exit")));return}if(l==="fit"){if(this.view=null,this.preview){this.render();return}this.query=this.results=this.destName=null,this.focus=null,this.selected=null}if(l==="view"&&(this.tab=1,this.layers.routes=!0,this.selected=null,this.focus=g.routes[c],this.view=null),l==="pin"){this.tab=1;let f=(this.nearMode?this.nearData:g).events[c];this.selected=f.point,this.destName=f.road,this.view=null}if(l==="layers"){this.showLayers=!this.showLayers,this.main.querySelector(".layer-options").hidden=!this.showLayers,r.setAttribute("aria-expanded",this.showLayers);return}if(l==="cancel-place"){this.selection();return}if(l==="favourite"){let f=this.places(),_=f.findIndex(y=>dt(y.point)===dt(this.selected));if(_>=0)f.splice(_,1),this.savePlaces(f);else{let y=this.main.querySelector(".selection");y.innerHTML=`<form class="actions maptools" id="place">${Et("name","Favourite name \xB7 this browser only",(this.destName||"").slice(0,80),"text",'maxlength="80" autocomplete="off"')}<button class="primary">Save</button>${O("cancel-place","Cancel","plain")}</form>`,y.querySelector("input").select()}return}if(l==="place"){let f=this.places()[c];if(!f)throw Error("Favourite unavailable. Refresh the card.");this.selected=f.point,this.destName=f.name,this.results=this.view=this.query=null}if(l==="found"&&(this.query=null,this.selected=this.results[c].point,this.destName=this.results[c].name,this.results=null,this.view=null),(l==="road"||l==="route")&&(this.activeOnly=!1,this.tab=2,this.editing={type:l,value:c==="here"?l==="route"?{destination:this.selected}:{point:this.selected}:g[l+"s"][c]||{}}),l==="cancel"&&(this.editing=null),l==="delroute"||l==="delroad"){confirm("Remove this favourite and its history?")&&await this.save("delete_"+l.slice(3),{id:c});return}if(l==="trip"){let f=prompt("Completed journey in minutes");if(!f)return;let _=prompt("Minutes lost to congestion during this trip");if(_===null)return;if(!Number.isInteger(+f)||!Number.isInteger(+_)||+f<=0||+f>1440||+_<0||+_>+f)throw Error("Use whole minutes, with delay no longer than the trip");this.tab=5,await this.save("trip",{id:c,duration:+f,delay:+_});return}if(l==="star"){await this.save("camera",{id:g.cameras[c].id});return}if(l==="photo"){await this.photo(g.cameras[c]);return}l==="cam"&&(this.tab=4,this.cam=g.cameras[c].id),this.render(),(l==="pin"||l==="view")&&this.map?.getContainer().scrollIntoView({block:"nearest"})}catch(f){this.error(f)}}async photo(a){let r=this.main.querySelector('[data-photo="'+this.data.cameras.indexOf(a)+'"]');if(!(!r||!a.enabled))try{let l=this.photos.get(a.id);(!l||Date.now()/1e3-l.checked>=180)&&(r.textContent="Checking image\u2026",l=await this.call("snapshot",{id:a.id}),this.photos.set(a.id,l)),r.innerHTML=`<button type="button" class="plain" data-do="full:photo" aria-label="Fullscreen snapshot"><img class="photo" alt="${b(a.name)}" src="${b(l.src)}"></button><small>${l.stale?"Possibly stale \xB7 ":""}Modified ${J(l.modified,!0)} \xB7 checked ${J(l.checked)}</small>`,r.querySelector("img").onerror=()=>{r.textContent="Image unavailable"}}catch(l){r.textContent=l.message||"Image unavailable"}}async submit(a){if(this.busy)return;let r=new FormData(a),l=Object.fromEntries(r);try{if(a.id==="place"){let c=l.name.trim();if(!c)throw Error("Enter a favourite name.");let g=this.places().filter(f=>dt(f.point)!==dt(this.selected));this.destName=c,this.savePlaces([...g,{name:c,point:this.selected}]);return}if(a.id==="search"){if(this.results=this.destName=this.selected=null,this.origin=l.origin||this.origin,/^-?[\d.]+\s*,/.test(l.query))this.selected=Ie(l.query),this.view=null;else{this.busy=!0;let c=++this.revision;this.main.querySelector(".error").textContent="Searching\u2026";let g=await this.call("search",{...l,near_view:this.nearMode&&!document.hidden});if(c!==this.revision||!this.isConnected)return;this.results=g}this.render();return}this.editing.value.id&&(l.id=this.editing.value.id),a.id==="route"?(l.origin=Ie(l.origin),l.destination=Ie(l.destination),l.days=r.getAll("day").map(Number)):l.point=Ie(l.point),await this.save(a.id,l)}catch(c){this.error(c)}finally{this.busy=!1}}render(){this.main.classList.remove("expanded");let a=this.data;if(this.cleanup(),!a||this.offline){this.main.innerHTML="<header>"+bi+"<h1>Motor Traffic Watch ZA</h1></header>"+tt(this.offline?"Traffic unavailable \xB7 Check Home Assistant and the integration.":"Connecting to Home Assistant\u2026")+(this.offline?O("retry","Retry"):Qn);return}if(this.nearMode)return this.renderNear();this.tab===4&&!a.camera_access&&(this.tab=0);let r=Date.now()/1e3-a.checked>180,l=r?"Delayed":a.errors.length?"Partial data":a.covered?"Monitoring":a.routes.some(g=>g.at)?"Routes only":"Map only",c=[...this.main.querySelectorAll("details[open]")].map(g=>g.dataset.key);this.main.innerHTML=`${this.header(l,r||a.errors.length?"amber":l==="Map only"?"blue":"mint",a)}
    ${this.navigation(a)}
    <div class="error" role="alert" style="color:var(--amber)"></div>
    ${r?'<div class="message">Refresh delayed. Values below are from the last check.</div>':""}
    ${a.errors.length?'<div class="message">'+a.errors.map(b).join(" \xB7 ")+"</div>":""}
    ${[()=>this.overview(a),()=>this.mapBox(!0),()=>this.routes(a),()=>this.incidents(a),()=>this.cameras(a),()=>this.stats(a),()=>this.settings(a)][this.tab]()}
    <footer><span>Last successful request \xB7 ${J(a.last,!0)} SAST</span><span>${a.routing?"\xA9 TomTom \xB7 ":""}${a.provider==="itraffic"||a.camera_access?"SANRAL i-TRAFFIC \xB7 ":""}v${b(a.version)}</span></footer>`;for(let g of this.main.querySelectorAll("details"))c.includes(g.dataset.key)&&(g.open=!0);if(this.updateTimes(),this.tab<2&&this.initMap(),this.tab===4)for(let g of a.cameras)(a.favourites.includes(g.id)||this.photos.has(g.id))&&this.photo(g)}overview(a){let r=(y,m,S,B,E)=>`<button class="box metric" data-do="tab:${y}">${Ze(m,E)}<div><b>${S}</b><span>${B}</span></div></button>`,l=y=>a.covered?a.events.filter(m=>!y||y===m.kind).length:"\u2014",c=a.closures,g=a.provider==="tomtom"&&c?.probable_sections!=null,f=g?"Certain closures":"Road closures",_=[r("2:active",9,a.routes.filter(y=>y.at).length,"Active routes"),r(3,3,l(),"Incidents","amber"),r("3:closures",18,g?c.certain_sections:c?.sections??l("Road closure"),f,"red")];return g&&_.push(r("3:probable",3,c.probable_sections,"Probable closures","amber")),`<div class="metrics${g?" four":""}">${_.join("")}</div>
    <div class="split"><div class="stack">${this.mapBox(!1)}
    <section><div class="row"><h2>Nearby incidents</h2>${O("tab:3","View all \u2192","plain")}</div>${a.events.slice(0,4).map((y,m)=>`<button class="item" data-do="pin:${m}">${Ze(Oe(y.kind),ki(y.kind))}<div class="grow">${b(y.kind)} \xB7 ${b(y.road)}<small>${b(y.location)}</small></div><small>${y.km} km</small></button>`).join("")||this.noReports()}</section></div>
    <div class="stack"><section><div class="row"><h2>My routes</h2>${O("tab:2","Manage","plain")}</div>
    ${a.routes.slice(0,3).map((y,m)=>`<button class="item" data-do="view:${m}">${Jn(y)}<div class="grow">${b(y.name)}<div class="num">${Q(y.minutes)}</div><small>${y.error?b(y.error):"ETA "+J(y.arrival)+" "}</small><div class="actions">${xt(y.level)}${y.error?"":wi(y.delay)}</div></div></button>`).join("")||tt("Save a journey to monitor its travel time.")+O("route","Add route","primary",8)}</section>
    <section><div class="row"><h2>Favourite roads</h2>${O("road","Add","plain",8)}</div>${this.roadList(!1)}</section></div></div>`}noReports(){return tt((this.nearMode?this.nearData:this.data).covered?"No reports returned in this radius.":"Incident data unavailable. Check your provider in Settings.")}roadList(a){return this.data.roads.map((r,l)=>`<div class="item">${Ze(10)}<div class="grow"><b>${b(r.name)}</b><small>${r.speed!=null?r.speed+" km/h \xB7 ":""}${r.count??"\u2014"} ${r.count===1?"report":"reports"}</small></div>${xt(r.status)}${a?O("road:"+l,"Edit","plain"):""}</div>`).join("")||tt("Track a highway, local road or interchange.")}avoidancePanel(a){if(!a.length)return"";let r=this.nearMode?this.nearData:this.data;return`<aside class="avoidance" aria-label="Nearby road closures">
      <h3>${mt(18)} ${a.length===1?"Nearby road closure":"Nearby road closures \xB7 "+a.length}</h3>
      <p>${a.length===1?"Your suggested route avoids this reported section.":"Your suggested route avoids these reported sections."}</p>
      ${a.map((l,c)=>O("avoided:"+c,`<span class="grow"><b>${b(l.road)}</b>${l.location&&l.location!==l.road?`<small>${b(l.location)}</small>`:""}</span><span>\u2248 ${l.km.toFixed(1)} km from route</span>${mt(1)}`,"item")).join("")}
      <small>TomTom \xB7 Certain closures \xB7 ${this.nearMode?"Near Me":"Home"} reports at ${J(r.incidents_at)} SAST. Select a road to see the dashed amber section. TomTom does not specify why it chose this route.</small>
    </aside>`}tripPanel(){let a=this.preview;return`<div class="stack journey">
      <div class="row"><h3>${this.origin==="gps"?"Companion GPS":"Home"} \u2192 ${b(this.destName||dt(this.selected))}</h3><div class="actions">${O("check","Recheck")}${O("cleartrip","Close route")}</div></div>
      ${wi(a.traffic_delay??a.delay)}
      ${Bt({Distance:a.km+" km","Travel time":Q(a.minutes),Arrival:J(a.arrival)+" SAST",[a.traffic_delay!=null?"Traffic delay":"Extra vs "+(a.baseline||"normal")]:Q(a.traffic_delay??a.delay)})}
      ${Xn(a)}
      <h3>On this route \xB7 ${a.hazards.length}</h3>
      ${a.hazards.map((r,l)=>O("hazard:"+l,`<b>${l+1} \xB7 ${b(r.kind)}</b><span>${r.start_km} km from start${r.delay!=null?" \xB7 "+Q(r.delay)+" delay":""}</span>`,"item")).join("")||tt("TomTom reported no traffic sections on this route.")}
      <small>Only traffic sections assigned to the suggested route count here.</small>
      ${this.avoidancePanel(a.avoided)}
    </div>`}get favouritesKey(){return this._h.user?.id?Yn+".places."+this._h.user.id:null}places(){try{return JSON.parse(localStorage.getItem(this.favouritesKey)||"[]").filter(r=>typeof r?.name=="string"&&Array.isArray(r.point)&&r.point.length===2&&r.point.every(Number.isFinite))}catch{return[]}}savePlaces(a){try{localStorage.setItem(this.favouritesKey,JSON.stringify(a))}catch{throw Error("This browser could not save favourites. Check site storage.")}this.main.querySelector(".error").textContent="",this.main.querySelector(".places").innerHTML=this.placeList(),this.selection()}placeList(){return this.favouritesKey?this.places().map((a,r)=>O("place:"+r,b(a.name),"place",24)).join(""):""}layerOptions(){let a=this.nearMode?this.nearData:this.data,r={events:"Incidents",radius:"Radius"};this.nearMode||(r.routes="Routes",r.roads="Watched roads",a.camera_access&&(r.cameras="Cameras"));let l=new Set(a.events.map(c=>c.kind));if(!this.nearMode)for(let c of a.routes)for(let g of c.hazards||[])l.add(g.kind);return`<div class="layer-options maptools" ${this.showLayers?"":"hidden"}>
    <div class="actions">${Object.entries(r).map(([c,g])=>`<label><input type="checkbox" data-layer="${c}" ${this.layers[c]?"checked":""}>${g}</label>`).join("")}
    ${this.config.tiles?`<label>Map style<select name="mapStyle">${["auto","light","dark"].map(c=>`<option value="${c}" ${this.mapStyle===c?"selected":""}>${c==="auto"?"Follow card":c==="dark"?"Dark":"Light"}</option>`).join("")}</select></label>`:""}</div>
    ${l.size?`<fieldset class="actions" ${this.layers.events?"":"disabled"}><legend>Incident types</legend>${[...l].sort().map(c=>`<label><input type="checkbox" data-kind="${b(c)}" ${this.hiddenKinds.has(c)?"":"checked"}>${mt(Oe(c))}${b(c)}</label>`).join("")}</fieldset>`:""}
    </div>`}mapBox(a){let r=this.preview?"":`<button type="button" data-do="layers" class="plain" aria-expanded="${!!this.showLayers}">${mt(13)}Layers</button>`;return`<section class="${a?"live":""}"><div class="row maphead"><h2>${this.preview?"Route check":"Traffic map"}</h2><div class="actions">${r}${a?O("fit",this.nearMode&&!this.preview?"Centre on me":"Recenter","plain",12):O("tab:1","Explore","plain",1)}${O("full:map","Full","",7)}</div></div>
    ${a&&!this.preview?`<form id="search" class="actions maptools">
        <label>From <select name="origin" aria-label="Start location"><option value="home">Home</option>${this.data.near_enabled?`<option value="gps" ${this.origin==="gps"?"selected":""}>Companion GPS</option>`:""}</select></label>
        <input class="grow" aria-label="Search" placeholder="Destination or lat, lon" name="query" required maxlength="120" value="${b(this.query||"")}"><button class="primary">${mt(16)}Search</button></form>
    ${this.results?this.results.map((l,c)=>O("found:"+c,b(l.name),"item")).join("")||tt("No results"):""}
    <div class="actions places">${this.placeList()}</div>
    <div class="selection"></div>`:""}
    ${this.preview?"":this.layerOptions()}
    <div class="map"></div>
    ${this.preview?this.tripPanel():`<div class="legend">${this.nearMode?"Blue marker \xB7 Companion GPS":Object.entries(Be).map(([l,c])=>'<span><i style="background:'+c+'"></i>'+l+"</span>").join("")}</div>
    <p class="sub">${this.nearMode?"Distances are measured to the nearest reported road segment.":"Colours show route averages and sampled segments only."}${a?" Tap the map to select a destination.":""}</p>`}
    </section>`}selection(){if(this.tab!==1||this.preview)return;let a=this.main.querySelector(".selection"),r=this.favouritesKey&&this.selected&&this.places().some(l=>dt(l.point)===dt(this.selected));a.innerHTML=this.selected?`<div class="row maptools"><small>${b(this.destName||dt(this.selected))}</small><div class="actions">${O("check","Check route","primary",2)}${this.favouritesKey?O("favourite",r?"Remove favourite":"Save favourite","",r?24:14):""}${this.nearMode?"":O("route:here","Route here","",1)+O("road:here","Watch segment","",8)}${O("cleartrip","Clear","plain")}</div></div>`:""}addBaseMap(a){let r=g=>{if(this.map!==a)return;let f=a.getContainer(),_=f.parentElement.querySelector(".maperr");_||(_=document.createElement("small"),_.className="maperr",_.setAttribute("role","status"),f.after(_)),_.textContent=g};if(this.tileDenial){r(this.tileDenial);return}let l=U.default.gridLayer({maxZoom:19,updateWhenIdle:!0,updateWhenZooming:!1,attribution:'\xA9 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'}),c=new Map;l.on("tileunload",({tile:g})=>c.get(g)?.abort()),l.createTile=({x:g,y:f,z:_},y)=>{let m=document.createElement("img");m.alt="";let S=new AbortController;return c.set(m,S),(async()=>{let E;try{let P=await fetch(`https://tile.openstreetmap.org/${_}/${g}/${f}.png`,{referrerPolicy:"strict-origin",credentials:"omit",signal:S.signal});if(!P.ok){if([403,429].includes(P.status)){this.tileDenial=`OpenStreetMap declined map tiles (HTTP ${P.status}). Tile requests paused. Traffic markers remain available. Check browser filtering before reloading.`,r(this.tileDenial),l.remove();return}throw new Error("Map tile request failed")}E=URL.createObjectURL(await P.blob()),m.src=E,await m.decode(),S.signal.aborted||y(null,m)}catch(P){S.signal.aborted||(r("Base tiles unavailable. Check browser connectivity and tile permissions. Traffic markers remain available."),y(P,m))}finally{E&&URL.revokeObjectURL(E),c.delete(m)}})(),m},l.addTo(a)}initMap(){let a=this.nearMode?this.nearData:this.data,r=this.map=U.default.map(this.main.querySelector(".map"),{maxZoom:19,trackResize:!1,scrollWheelZoom:!1,attributionControl:!1,zoomAnimation:!1});U.default.control.attribution({prefix:!1}).addTo(r),this.config.tiles&&this.addBaseMap(r),this.view?r.setView(...this.view):this.preview?r.fitBounds(this.preview.line,{padding:[28,28],maxZoom:15}):this.selected&&this.tab===1?r.setView(this.selected,14):this.focus?.line&&this.tab===1?r.fitBounds(this.focus.line,{padding:[24,24]}):r.fitBounds(U.default.latLng(a.center??a.home).toBounds(a.radius*2e3),{maxZoom:15}),this.preview||r.on("zoomend",()=>this.drawIncidents()),r.on("moveend",()=>{this.view=[r.getCenter(),r.getZoom()],this.preview&&this.positionRoutePins()}),this.tab===1&&!this.preview&&r.on("click",l=>{this.busy||(this.destName=null,this.selected=[l.latlng.lat,l.latlng.lng],this.draw())}),this.resize=new ResizeObserver(()=>{this.map===r&&r.invalidateSize({pan:!1})}),this.resize.observe(r.getContainer()),this.draw()}drawIncidents(){let a=this.map;if(this.incidentGroup?.remove(),this.preview||!this.layers.events)return;let r=this.incidentGroup=U.default.layerGroup().addTo(a),l=this.nearMode?this.nearData:this.data,c=new Map,g=[],f=(_,y)=>{if(this.hiddenKinds.has(_.kind))return;let m=a.project(_.point),S=Math.floor(m.x/44),B=Math.floor(m.y/44),E;for(let P=S-1;P<=S+1&&!E;P++)for(let D=B-1;D<=B+1&&!E;D++)E=c.get(P+","+D)?.find(H=>H.anchor.distanceTo(m)<44);if(!E){let P=S+","+B;E={anchor:m,items:[]},c.has(P)||c.set(P,[]),c.get(P).push(E),g.push(E)}E.items.push({point:_.point,kind:_.kind,html:y})};for(let _ of l.events)f(_,`<b>${b(_.kind)} \xB7 ${b(_.road)}</b><br>${b(_.description)}<br>${b(_.location)}<br>${_.km} km \xB7 ${b(_.source)}`);if(!this.nearMode&&this.layers.routes)for(let _ of l.routes)for(let y of _.hazards||[])f(y,`On route \xB7 ${b(_.name)}<br>${b(y.kind)} \xB7 ${Ti(y.delay)} \xB7 TomTom Routing`);for(let{items:_}of g){let y=_[0],m=_.length,S=U.default.latLngBounds(_.map(D=>D.point)),B=m>1,E=B?"#2456a6":y.kind==="Road closure"?"#9c113a":y.kind==="Accident"?"#c03333":"#b74d00",P=U.default.marker(y.point,{title:B?m+" reports":y.kind,icon:U.default.divIcon({className:"",iconSize:[36,36],html:`<span class="pin ${B?"cluster":"incident"}" style="--pin:${E}">${B?m:mt(Oe(y.kind))}</span>`})}).addTo(r);B&&a.getZoom()<a.getMaxZoom()&&!S.getNorthEast().equals(S.getSouthWest())?P.on("click",()=>a.setView(S.getCenter(),Math.max(a.getZoom()+1,Math.min(a.getZoom()+3,a.getBoundsZoom(S,!1,[64,64]))))):P.bindPopup(_.map(D=>D.html).join("<hr>"),{maxHeight:190,maxWidth:230})}}positionRoutePins(){if(!this.routePins)return;this.leaders.clearLayers();let a=this.map,r=a.getSize(),l=[],c=_=>l.every(y=>y.distanceTo(_)>=36),g=_=>_.x>=18&&_.x<=r.x-18&&_.y>=18&&_.y<=r.y-32&&(_.x>=60||_.y>=96),f=_=>{if(g(_)&&c(_))return _;for(let y=1;y<=1+Math.ceil(Math.hypot(r.x,r.y)/40);y++)for(let m=0;m<8*y;m++){let S=m*Math.PI/(4*y),B=_.add([40*y*Math.cos(S),40*y*Math.sin(S)]).round();if(g(B)&&c(B))return B}return _};for(let{point:_,marker:y}of this.routePins){let m=a.latLngToContainerPoint(_),B=m.x>=0&&m.x<=r.x&&m.y>=0&&m.y<=r.y?f(m):m;l.push(B);let E=B===m?_:a.containerPointToLatLng(B);y.getLatLng().equals(E)||y.setLatLng(E),B!==m&&U.default.polyline([_,E],{color:"#602845",weight:2,interactive:!1,className:"route-leader"}).addTo(this.leaders)}}draw(){let a=this.nearMode?this.nearData:this.data,r=this.map,l=this.layers;this.group?.remove();let c=this.group=U.default.layerGroup().addTo(r),g=(f,_,y,m)=>U.default.marker(f,{title:_,icon:U.default.divIcon({className:"",iconSize:[29,29],html:'<span class="pin" style="--pin:'+y+';width:29px;height:29px">'+_+"</span>"})}).bindPopup(m).addTo(c);if(this.preview){let f=this.preview;this.leaders=U.default.layerGroup().addTo(c),this.routePins=[];let _=(y,...m)=>this.routePins.push({point:y,marker:g(y,...m)});for(let y of f.avoided)U.default.polyline(y.line,{color:"#f6ab27",weight:6,dashArray:"9 7",className:"avoided-section"}).bindPopup(`<b>${b(y.road)}</b><br>${b(y.location)}<br>Reported closed \xB7 Off route`).addTo(c);U.default.polyline(f.line,{color:"#258aff",weight:6}).addTo(c),_(f.line[0],"A","#1462dc",this.origin==="gps"?"Companion GPS":"Home"),_(f.line.at(-1),"B","#1164d7",b(this.destName||"Destination")),f.hazards.forEach((y,m)=>{let S=`${b(y.kind)} \xB7 ${b(y.start_km)} km from start<br><strong>${Ti(y.delay)}</strong>`;U.default.polyline(y.line,{color:"#d93845",weight:8}).bindPopup(S).addTo(c),_(y.point,String(m+1),"#a6173c",S)}),this.positionRoutePins();return}if(this.nearMode&&g(a.center,"\u25CE","#1462dc","Companion GPS").setZIndexOffset(500),l.radius&&U.default.circle(a.center??a.home,{radius:a.radius*1e3,color:"#258aff",weight:1.7,dashArray:"6 6",fillOpacity:.045,interactive:!1}).addTo(c),!this.nearMode&&l.routes)for(let f of a.routes){if(!f.line){f.destination&&g(f.destination,"\u2022","#677588",b(f.name)+" \xB7 Unavailable");continue}for(let _ of[f,...f.alternatives])U.default.polyline(_.line,{color:Be[_.level],weight:_===f?6:4,dashArray:_===f?null:"6 8",opacity:_===f?.95:.72}).bindPopup(b(f.name)+(_===f?"":" \xB7 Alternative")+"<br>"+Q(_.minutes)+" \xB7 "+_.km+" km").addTo(c);g(f.line.at(-1),"\u2691","#1164d7",b(f.name))}if(!this.nearMode&&l.roads)for(let f of a.roads)f.line?U.default.polyline(f.line,{color:Be[f.level],weight:8}).bindPopup(b(f.name)+" \xB7 "+f.speed+" km/h").addTo(c):f.point&&g(f.point,"?","#677588",b(f.name));!this.nearMode&&this.config.home&&g(a.home,"\u2302","#1462dc","Home"),!this.nearMode&&a.camera_access&&l.cameras&&a.cameras.forEach((f,_)=>g(f.point,"\u25C9","#325a84",b(f.name)+O("cam:"+_,"View camera"))),this.drawIncidents(),this.selected&&this.tab===1&&g(this.selected,"+","#1462dc","Selected location").setZIndexOffset(600),this.selection()}routes(a){if(this.editing){let{type:r,value:l}=this.editing;return`<section><h2>${l.id?"Edit":"Add"} ${r}</h2><form class="stack" id="${r}">
      ${Et("name",r==="route"?"Route name":"Road, section or interchange",l.name||"","text",'maxlength="64"')}
      ${r==="route"?`<small>Use Home or decimal latitude, longitude. Find coordinates in Live Traffic.</small>
      <div class="grid">${Et("origin","From",dt(l.origin))}${Et("destination","To",l.destination===void 0?"":dt(l.destination))}</div>
      <div class="info">${Et("start","Monitor from",l.start||"06:00","time")}${Et("end","Until",l.end||"09:00","time")}${Et("depart","Usual departure",l.depart||"07:30","time")}${Et("threshold","Alert above (min)",l.threshold||45,"number",'min="1" max="1440"')}</div>
      <div class="actions maptools">${"Mon Tue Wed Thu Fri Sat Sun".split(" ").map((c,g)=>`<label><input name="day" type="checkbox" value="${g}" ${(l.days||[0,1,2,3,4]).includes(g)?"checked":""}>${c}</label>`).join("")}</div>
      <small>SAST \xB7 Equal start and end monitor all day. Saving resets this route\u2019s recorded samples.</small>`:`<label>Optional flow sample \xB7 latitude, longitude<input name="point" value="${l.point?b(dt(l.point)):""}"></label><small>Reports match the exact road name or route number near home. A sample measures the nearest mapped segment.</small>`}
      <div class="actions"><button class="primary">Save ${r}</button>${O("cancel","Cancel")}${l.id?O("del"+r+":"+l.id,"Delete","danger"):""}</div>
      </form></section>`}return`<div class="stack"><div class="row"><h2>${this.activeOnly?"Active routes":"My routes"}</h2>${this.activeOnly?O("tab:2","Show all routes","plain"):""}${O("route","Add route","primary",8)}</div>
    <div class="grid">${a.routes.map((r,l)=>this.activeOnly&&!r.at?"":`<section><div class="row"><h3>${b(r.name)}</h3><div class="actions">${a.history?O("trip:"+r.id,"Log trip"):""}${O("route:"+l,"Edit","plain")}</div></div>
    <small>${r.start}\u2013${r.end} SAST \xB7 Usual departure ${r.depart}</small>
    ${r.error?tt(b(r.error)):`<div class="row">${Jn(r)}<div><b class="num">${Q(r.minutes)}</b>${xt(r.level)}${wi(r.delay)}</div></div>
    ${Bt({[r.baseline+" normal"]:Q(r.normal),"Extra delay":Q(r.delay),Distance:r.km+" km",Arrival:J(r.arrival),"Leave by":J(r.leave,!0),"Estimated at":J(r.at)})}
    ${Xn(r)}
    ${Hs(r,a.covered)}
    ${r.alternatives.map(c=>'<p class="sub">Alternative \xB7 '+Q(c.minutes)+" \xB7 "+c.km+" km</p>").join("")}
    ${O("view:"+l,"See on map","plain",1)}`}</section>`).join("")||tt(this.activeOnly?"No active estimates right now. Choose Show all routes to see your schedules.":"Add a journey or select a point in Live Traffic.")}</div>
    <section><div class="row"><h2>Favourite roads</h2>${O("road","Add road","",8)}</div>${this.roadList(!0)}</section></div>`}incidents(a){let r=a.closures,l=a.provider==="tomtom"&&r?.probable_sections!=null,c=new Map;l&&(c.set("Certain closures","certain"),c.set("Probable closures","probable"),r.other_sections&&c.set("Other closures","other"));let g=new Set(["All",...a.events.map(m=>m.kind)]);r&&g.add("Road closure");for(let m of c.keys())g.add(m);g.has(this.filter)||(this.filter="All");let f=c.get(this.filter),_=m=>f?m.kind==="Road closure"&&m.section_confidence===f:this.filter==="All"||this.filter===m.kind,y=r&&(f||["All","Road closure"].includes(this.filter))?`<div class="box"><b>${r.sections} closed road section${r.sections===1?"":"s"} \xB7 ${r.reports} closure report${r.reports===1?"":"s"}</b>
        ${l?`<div class="actions">${xt(r.certain_sections+" certain","red")}${xt(r.probable_sections+" probable","amber")}${r.other_sections?xt(r.other_sections+" other","muted"):""}</div>
        <p class="sub">${this.nearMode?"Phone radius only.":r.certain_only?"The sensor counts only certain sections.":"The sensor includes all sections."} A section with both certain and probable reports counts once as certain.</p>`:""}
        <small>Repeated IDs ${r.repeated_ids} \xB7 Additional reports on matching sections ${r.additional_reports}</small></div>`:"";return`<div class="stack"><div class="row"><h2>Incidents \xB7 ${a.radius} km</h2><select style="width:auto" aria-label="Category" name="filter">${[...g].map(m=>"<option "+(this.filter===m?"selected":"")+">"+b(m)+"</option>").join("")}</select></div>${y}
    ${a.events.map((m,S)=>_(m)?`<details class="report" data-key="${b(m.id)}"><summary>${Ze(Oe(m.kind),ki(m.kind))}<span class="grow">${b(m.kind)} \xB7 ${b(m.road)}<small>${b(m.location||m.source)}</small></span><span>${m.km} km</span> ${l&&m.section_confidence?xt(m.section_confidence+" section",m.section_confidence==="certain"?"red":m.section_confidence==="probable"?"amber":"muted"):""}</summary><p>${b(m.description)}</p>
    ${Bt({Location:m.location||dt(m.point),Direction:m.direction,Severity:m.severity,Delay:Q(m.delay),Source:m.source,Verification:m.verification,"Reported / start":m.source==="TomTom"?J(m.reported,!0):m.reported,"Last report":m.source==="TomTom"?J(m.updated,!0):m.updated,Status:m.status})}
    ${O("pin:"+S,"Show on map","",1)}</details>`:"").join("")||(a.covered&&this.filter!=="All"?tt("No matching closures in this radius."):this.noReports())}</div>`}cameras(a){let r=l=>a.favourites.includes(l.id);return`<div class="grid">${[...a.cameras].sort((l,c)=>(c.id===this.cam)*2+r(c)-(l.id===this.cam)*2-r(l)).map(l=>{let c=a.cameras.indexOf(l);return`<section><div class="row"><h3>${b(l.name)}</h3>${O("star:"+c,r(l)?"\u2605 Saved":"\u2606 Save","plain")}</div><small>${b(l.road)} \xB7 ${b(l.direction)} \xB7 ${l.km} km</small>
      <div data-photo="${c}"></div>${l.enabled?O("photo:"+c,"Check snapshot","",4):tt("Unavailable or restricted")}</section>`}).join("")||tt(a.camera_access?"No authorised cameras returned in this area.":"Camera display is off. Enable only with i-TRAFFIC display permission in integration options.")}</div>`}stats(a){let r=(l,c=" min")=>Object.entries(l).map(([g,f])=>`<div class="row"><span>${b(g)}</span><b>${f}${c}</b></div><div class="bar"><div style="width:${100*f/Math.max(1,...Object.values(l))}%"></div></div>`).join("");return a.history?`<div class="stack"><h2>Last 28 days \xB7 SAST</h2><div class="grid">${a.routes.map(l=>{let c=a.stats.routes[l.id],g=a.stats.journeys?.[l.id],f=g?Bt({"Trips logged":g.total,"Average trip":Q(g.average),"Total time lost":Q(g.lost)}):"<small>Use Log trip in My Routes to record actual time lost.</small>";return c?`<section><h2>${b(l.name)}</h2>${f}${Bt({Current:Q(l.minutes),"Recorded average":Q(c.average),"Best sampled hour":c.best+":00","Avg sampled delay":Q(c.average_delay)})}<small>${c.count} samples \xB7 Background estimates are shown separately from logged trips.</small><h3>Average by hour</h3>${r(c.hours)}<h3>Average by weekday</h3>${r(c.days)}<details data-key="${l.id}"><summary>Daily history</summary>${r(c.dates)}</details></section>`:"<section><h2>"+b(l.name)+"</h2>"+f+tt("Waiting for estimates")+"</section>"}).join("")}</div><section><h2>Unique reports by road</h2>${r(a.stats.roads,"")||tt("No history yet")}</section></div>`:tt("History is off. Enable statistics in integration options if your licence permits retention.")}settings(a){return`<div class="stack"><div class="row"><h2>Provider usage</h2>${O("retry","Refresh")}</div>
    <small>Calendar month \xB7 SAST \xB7 Local request caps only. Other applications and provider billing are excluded.</small>
    <div class="grid">${a.usage.map(r=>`<section><div class="row"><h3>${r.name==="i-TRAFFIC"?"":"TomTom \xB7 "}${b(r.name)}</h3>${xt(r.status,r.status==="Available"?"mint":r.status==="Idle"?"muted":"amber")}</div>
    ${Bt({Requests:r.used,"Local remaining":r.remaining??"Unknown",Interval:r.interval?r.interval+" min":"On demand","Retry after":r.retry>Date.now()/1e3?J(r.retry,!0):"\u2014"})}
    ${r.remaining!==null?'<div class="bar"><div style="width:'+100*r.used/Math.max(1,r.used+r.remaining)+'%"></div></div>':"<small>10 calls / 60 seconds including snapshots</small>"}</section>`).join("")||tt("No traffic providers configured.")}</div>
    <section><h2>Integration settings</h2>${Bt({"Home radius":a.radius+" km",Incidents:a.provider,Cameras:a.camera_access?"Enabled":"Off",History:a.history?"28 days":"Off"})}<p class="sub">Manage credentials, request limits, monitoring intervals, quiet hours and Companion notifications in Home Assistant.</p><p><a href="/config/integrations/integration/motor_traffic_watch_za">Open integration options \u2192</a></p></section></div>`}},Mi=class extends HTMLElement{setConfig(a){this.v=to(a),this.innerHTML='<div style="display:grid;gap:14px;padding:14px">'+[["theme",Object.keys(Li)],["tab",Pi]].map(([r,l])=>"<label>"+(r==="tab"?"Opening tab":"Theme")+' <select name="'+r+'">'+l.map(c=>'<option value="'+c+'" '+(this.v[r]===c?"selected":"")+">"+(r==="theme"?Li[c]:c)+"</option>").join("")+"</select></label>").join("")+[["compact","Compact layout for wall tablets"],["home","Show home marker"],["tiles","Load public OpenStreetMap tiles (shares site origin and visible area)"]].map(([r,l])=>'<label><input name="'+r+'" type="checkbox" '+(this.v[r]?"checked":"")+"> "+l+"</label>").join("")+"</div>",this.onchange=r=>{let l=r.target;this.v={...this.v,[l.name]:l.type==="checkbox"?l.checked:l.value},this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this.v},bubbles:!0,composed:!0}))}}};customElements.get(le)||(customElements.define(le,Re),customElements.define(le+"-editor",Mi),window.customCards=window.customCards||[],window.customCards.push({type:le,name:"Motor Traffic Watch ZA",description:"South African routes, traffic and road incidents",preview:!0}));})();
/*! Bundled license information:

leaflet/dist/leaflet-src.js:
  (* @preserve
   * Leaflet 1.9.4, a JS library for interactive maps. https://leafletjs.com
   * (c) 2010-2023 Vladimir Agafonkin, (c) 2010-2011 CloudMade
   *)
*/
