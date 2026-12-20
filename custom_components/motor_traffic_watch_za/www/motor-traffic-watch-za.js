(()=>{var ws=Object.create;var Dn=Object.defineProperty;var Ps=Object.getOwnPropertyDescriptor;var Ls=Object.getOwnPropertyNames;var ks=Object.getPrototypeOf,Ts=Object.prototype.hasOwnProperty;var Ms=(c,r)=>()=>(r||c((r={exports:{}}).exports,r),r.exports);var zs=(c,r,a,h)=>{if(r&&typeof r=="object"||typeof r=="function")for(let d of Ls(r))!Ts.call(c,d)&&d!==a&&Dn(c,d,{get:()=>r[d],enumerable:!(h=Ps(r,d))||h.enumerable});return c};var Ss=(c,r,a)=>(a=c!=null?ws(ks(c)):{},zs(r||!c||!c.__esModule?Dn(a,"default",{value:c,enumerable:!0}):a,c));var Fn=Ms((Te,Hn)=>{(function(c,r){typeof Te=="object"&&typeof Hn<"u"?r(Te):typeof define=="function"&&define.amd?define(["exports"],r):(c=typeof globalThis<"u"?globalThis:c||self,r(c.leaflet={}))})(Te,(function(c){"use strict";var r="1.9.4";function a(t){var e,i,n,o;for(i=1,n=arguments.length;i<n;i++){o=arguments[i];for(e in o)t[e]=o[e]}return t}var h=Object.create||(function(){function t(){}return function(e){return t.prototype=e,new t}})();function d(t,e){var i=Array.prototype.slice;if(t.bind)return t.bind.apply(t,i.call(arguments,1));var n=i.call(arguments,2);return function(){return t.apply(e,n.length?n.concat(i.call(arguments)):arguments)}}var g=0;function p(t){return"_leaflet_id"in t||(t._leaflet_id=++g),t._leaflet_id}function v(t,e,i){var n,o,s,l;return l=function(){n=!1,o&&(s.apply(i,o),o=!1)},s=function(){n?o=arguments:(t.apply(i,arguments),setTimeout(l,e),n=!0)},s}function x(t,e,i){var n=e[1],o=e[0],s=n-o;return t===n&&i?t:((t-o)%s+s)%s+o}function _(){return!1}function I(t,e){if(e===!1)return t;var i=Math.pow(10,e===void 0?6:e);return Math.round(t*i)/i}function K(t){return t.trim?t.trim():t.replace(/^\s+|\s+$/g,"")}function R(t){return K(t).split(/\s+/)}function T(t,e){Object.prototype.hasOwnProperty.call(t,"options")||(t.options=t.options?h(t.options):{});for(var i in e)t.options[i]=e[i];return t.options}function dt(t,e,i){var n=[];for(var o in t)n.push(encodeURIComponent(i?o.toUpperCase():o)+"="+encodeURIComponent(t[o]));return(!e||e.indexOf("?")===-1?"?":"&")+n.join("&")}var Ze=/\{ *([\w_ -]+) *\}/g;function Li(t,e){return t.replace(Ze,function(i,n){var o=e[n];if(o===void 0)throw new Error("No value provided for variable "+i);return typeof o=="function"&&(o=o(e)),o})}var ht=Array.isArray||function(t){return Object.prototype.toString.call(t)==="[object Array]"};function Ie(t,e){for(var i=0;i<t.length;i++)if(t[i]===e)return i;return-1}var ae="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";function Be(t){return window["webkit"+t]||window["moz"+t]||window["ms"+t]}var ki=0;function Ti(t){var e=+new Date,i=Math.max(0,16-(e-ki));return ki=e+i,window.setTimeout(t,i)}var $e=window.requestAnimationFrame||Be("RequestAnimationFrame")||Ti,Mi=window.cancelAnimationFrame||Be("CancelAnimationFrame")||Be("CancelRequestAnimationFrame")||function(t){window.clearTimeout(t)};function Q(t,e,i){if(i&&$e===Ti)t.call(e);else return $e.call(window,d(t,e))}function ot(t){t&&Mi.call(window,t)}var Kn={__proto__:null,extend:a,create:h,bind:d,get lastId(){return g},stamp:p,throttle:v,wrapNum:x,falseFn:_,formatNum:I,trim:K,splitWords:R,setOptions:T,getParamString:dt,template:Li,isArray:ht,indexOf:Ie,emptyImageUrl:ae,requestFn:$e,cancelFn:Mi,requestAnimFrame:Q,cancelAnimFrame:ot};function vt(){}vt.extend=function(t){var e=function(){T(this),this.initialize&&this.initialize.apply(this,arguments),this.callInitHooks()},i=e.__super__=this.prototype,n=h(i);n.constructor=e,e.prototype=n;for(var o in this)Object.prototype.hasOwnProperty.call(this,o)&&o!=="prototype"&&o!=="__super__"&&(e[o]=this[o]);return t.statics&&a(e,t.statics),t.includes&&(Yn(t.includes),a.apply(null,[n].concat(t.includes))),a(n,t),delete n.statics,delete n.includes,n.options&&(n.options=i.options?h(i.options):{},a(n.options,t.options)),n._initHooks=[],n.callInitHooks=function(){if(!this._initHooksCalled){i.callInitHooks&&i.callInitHooks.call(this),this._initHooksCalled=!0;for(var s=0,l=n._initHooks.length;s<l;s++)n._initHooks[s].call(this)}},e},vt.include=function(t){var e=this.prototype.options;return a(this.prototype,t),t.options&&(this.prototype.options=e,this.mergeOptions(t.options)),this},vt.mergeOptions=function(t){return a(this.prototype.options,t),this},vt.addInitHook=function(t){var e=Array.prototype.slice.call(arguments,1),i=typeof t=="function"?t:function(){this[t].apply(this,e)};return this.prototype._initHooks=this.prototype._initHooks||[],this.prototype._initHooks.push(i),this};function Yn(t){if(!(typeof L>"u"||!L||!L.Mixin)){t=ht(t)?t:[t];for(var e=0;e<t.length;e++)t[e]===L.Mixin.Events&&console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.",new Error().stack)}}var nt={on:function(t,e,i){if(typeof t=="object")for(var n in t)this._on(n,t[n],e);else{t=R(t);for(var o=0,s=t.length;o<s;o++)this._on(t[o],e,i)}return this},off:function(t,e,i){if(!arguments.length)delete this._events;else if(typeof t=="object")for(var n in t)this._off(n,t[n],e);else{t=R(t);for(var o=arguments.length===1,s=0,l=t.length;s<l;s++)o?this._off(t[s]):this._off(t[s],e,i)}return this},_on:function(t,e,i,n){if(typeof e!="function"){console.warn("wrong listener type: "+typeof e);return}if(this._listens(t,e,i)===!1){i===this&&(i=void 0);var o={fn:e,ctx:i};n&&(o.once=!0),this._events=this._events||{},this._events[t]=this._events[t]||[],this._events[t].push(o)}},_off:function(t,e,i){var n,o,s;if(this._events&&(n=this._events[t],!!n)){if(arguments.length===1){if(this._firingCount)for(o=0,s=n.length;o<s;o++)n[o].fn=_;delete this._events[t];return}if(typeof e!="function"){console.warn("wrong listener type: "+typeof e);return}var l=this._listens(t,e,i);if(l!==!1){var u=n[l];this._firingCount&&(u.fn=_,this._events[t]=n=n.slice()),n.splice(l,1)}}},fire:function(t,e,i){if(!this.listens(t,i))return this;var n=a({},e,{type:t,target:this,sourceTarget:e&&e.sourceTarget||this});if(this._events){var o=this._events[t];if(o){this._firingCount=this._firingCount+1||1;for(var s=0,l=o.length;s<l;s++){var u=o[s],f=u.fn;u.once&&this.off(t,f,u.ctx),f.call(u.ctx||this,n)}this._firingCount--}}return i&&this._propagateEvent(n),this},listens:function(t,e,i,n){typeof t!="string"&&console.warn('"string" type argument expected');var o=e;typeof e!="function"&&(n=!!e,o=void 0,i=void 0);var s=this._events&&this._events[t];if(s&&s.length&&this._listens(t,o,i)!==!1)return!0;if(n){for(var l in this._eventParents)if(this._eventParents[l].listens(t,e,i,n))return!0}return!1},_listens:function(t,e,i){if(!this._events)return!1;var n=this._events[t]||[];if(!e)return!!n.length;i===this&&(i=void 0);for(var o=0,s=n.length;o<s;o++)if(n[o].fn===e&&n[o].ctx===i)return o;return!1},once:function(t,e,i){if(typeof t=="object")for(var n in t)this._on(n,t[n],e,!0);else{t=R(t);for(var o=0,s=t.length;o<s;o++)this._on(t[o],e,i,!0)}return this},addEventParent:function(t){return this._eventParents=this._eventParents||{},this._eventParents[p(t)]=t,this},removeEventParent:function(t){return this._eventParents&&delete this._eventParents[p(t)],this},_propagateEvent:function(t){for(var e in this._eventParents)this._eventParents[e].fire(t.type,a({layer:t.target,propagatedFrom:t.target},t),!0)}};nt.addEventListener=nt.on,nt.removeEventListener=nt.clearAllEventListeners=nt.off,nt.addOneTimeEventListener=nt.once,nt.fireEvent=nt.fire,nt.hasEventListeners=nt.listens;var qt=vt.extend(nt);function M(t,e,i){this.x=i?Math.round(t):t,this.y=i?Math.round(e):e}var zi=Math.trunc||function(t){return t>0?Math.floor(t):Math.ceil(t)};M.prototype={clone:function(){return new M(this.x,this.y)},add:function(t){return this.clone()._add(k(t))},_add:function(t){return this.x+=t.x,this.y+=t.y,this},subtract:function(t){return this.clone()._subtract(k(t))},_subtract:function(t){return this.x-=t.x,this.y-=t.y,this},divideBy:function(t){return this.clone()._divideBy(t)},_divideBy:function(t){return this.x/=t,this.y/=t,this},multiplyBy:function(t){return this.clone()._multiplyBy(t)},_multiplyBy:function(t){return this.x*=t,this.y*=t,this},scaleBy:function(t){return new M(this.x*t.x,this.y*t.y)},unscaleBy:function(t){return new M(this.x/t.x,this.y/t.y)},round:function(){return this.clone()._round()},_round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},floor:function(){return this.clone()._floor()},_floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this},ceil:function(){return this.clone()._ceil()},_ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this},trunc:function(){return this.clone()._trunc()},_trunc:function(){return this.x=zi(this.x),this.y=zi(this.y),this},distanceTo:function(t){t=k(t);var e=t.x-this.x,i=t.y-this.y;return Math.sqrt(e*e+i*i)},equals:function(t){return t=k(t),t.x===this.x&&t.y===this.y},contains:function(t){return t=k(t),Math.abs(t.x)<=Math.abs(this.x)&&Math.abs(t.y)<=Math.abs(this.y)},toString:function(){return"Point("+I(this.x)+", "+I(this.y)+")"}};function k(t,e,i){return t instanceof M?t:ht(t)?new M(t[0],t[1]):t==null?t:typeof t=="object"&&"x"in t&&"y"in t?new M(t.x,t.y):new M(t,e,i)}function N(t,e){if(t)for(var i=e?[t,e]:t,n=0,o=i.length;n<o;n++)this.extend(i[n])}N.prototype={extend:function(t){var e,i;if(!t)return this;if(t instanceof M||typeof t[0]=="number"||"x"in t)e=i=k(t);else if(t=tt(t),e=t.min,i=t.max,!e||!i)return this;return!this.min&&!this.max?(this.min=e.clone(),this.max=i.clone()):(this.min.x=Math.min(e.x,this.min.x),this.max.x=Math.max(i.x,this.max.x),this.min.y=Math.min(e.y,this.min.y),this.max.y=Math.max(i.y,this.max.y)),this},getCenter:function(t){return k((this.min.x+this.max.x)/2,(this.min.y+this.max.y)/2,t)},getBottomLeft:function(){return k(this.min.x,this.max.y)},getTopRight:function(){return k(this.max.x,this.min.y)},getTopLeft:function(){return this.min},getBottomRight:function(){return this.max},getSize:function(){return this.max.subtract(this.min)},contains:function(t){var e,i;return typeof t[0]=="number"||t instanceof M?t=k(t):t=tt(t),t instanceof N?(e=t.min,i=t.max):e=i=t,e.x>=this.min.x&&i.x<=this.max.x&&e.y>=this.min.y&&i.y<=this.max.y},intersects:function(t){t=tt(t);var e=this.min,i=this.max,n=t.min,o=t.max,s=o.x>=e.x&&n.x<=i.x,l=o.y>=e.y&&n.y<=i.y;return s&&l},overlaps:function(t){t=tt(t);var e=this.min,i=this.max,n=t.min,o=t.max,s=o.x>e.x&&n.x<i.x,l=o.y>e.y&&n.y<i.y;return s&&l},isValid:function(){return!!(this.min&&this.max)},pad:function(t){var e=this.min,i=this.max,n=Math.abs(e.x-i.x)*t,o=Math.abs(e.y-i.y)*t;return tt(k(e.x-n,e.y-o),k(i.x+n,i.y+o))},equals:function(t){return t?(t=tt(t),this.min.equals(t.getTopLeft())&&this.max.equals(t.getBottomRight())):!1}};function tt(t,e){return!t||t instanceof N?t:new N(t,e)}function et(t,e){if(t)for(var i=e?[t,e]:t,n=0,o=i.length;n<o;n++)this.extend(i[n])}et.prototype={extend:function(t){var e=this._southWest,i=this._northEast,n,o;if(t instanceof B)n=t,o=t;else if(t instanceof et){if(n=t._southWest,o=t._northEast,!n||!o)return this}else return t?this.extend(A(t)||F(t)):this;return!e&&!i?(this._southWest=new B(n.lat,n.lng),this._northEast=new B(o.lat,o.lng)):(e.lat=Math.min(n.lat,e.lat),e.lng=Math.min(n.lng,e.lng),i.lat=Math.max(o.lat,i.lat),i.lng=Math.max(o.lng,i.lng)),this},pad:function(t){var e=this._southWest,i=this._northEast,n=Math.abs(e.lat-i.lat)*t,o=Math.abs(e.lng-i.lng)*t;return new et(new B(e.lat-n,e.lng-o),new B(i.lat+n,i.lng+o))},getCenter:function(){return new B((this._southWest.lat+this._northEast.lat)/2,(this._southWest.lng+this._northEast.lng)/2)},getSouthWest:function(){return this._southWest},getNorthEast:function(){return this._northEast},getNorthWest:function(){return new B(this.getNorth(),this.getWest())},getSouthEast:function(){return new B(this.getSouth(),this.getEast())},getWest:function(){return this._southWest.lng},getSouth:function(){return this._southWest.lat},getEast:function(){return this._northEast.lng},getNorth:function(){return this._northEast.lat},contains:function(t){typeof t[0]=="number"||t instanceof B||"lat"in t?t=A(t):t=F(t);var e=this._southWest,i=this._northEast,n,o;return t instanceof et?(n=t.getSouthWest(),o=t.getNorthEast()):n=o=t,n.lat>=e.lat&&o.lat<=i.lat&&n.lng>=e.lng&&o.lng<=i.lng},intersects:function(t){t=F(t);var e=this._southWest,i=this._northEast,n=t.getSouthWest(),o=t.getNorthEast(),s=o.lat>=e.lat&&n.lat<=i.lat,l=o.lng>=e.lng&&n.lng<=i.lng;return s&&l},overlaps:function(t){t=F(t);var e=this._southWest,i=this._northEast,n=t.getSouthWest(),o=t.getNorthEast(),s=o.lat>e.lat&&n.lat<i.lat,l=o.lng>e.lng&&n.lng<i.lng;return s&&l},toBBoxString:function(){return[this.getWest(),this.getSouth(),this.getEast(),this.getNorth()].join(",")},equals:function(t,e){return t?(t=F(t),this._southWest.equals(t.getSouthWest(),e)&&this._northEast.equals(t.getNorthEast(),e)):!1},isValid:function(){return!!(this._southWest&&this._northEast)}};function F(t,e){return t instanceof et?t:new et(t,e)}function B(t,e,i){if(isNaN(t)||isNaN(e))throw new Error("Invalid LatLng object: ("+t+", "+e+")");this.lat=+t,this.lng=+e,i!==void 0&&(this.alt=+i)}B.prototype={equals:function(t,e){if(!t)return!1;t=A(t);var i=Math.max(Math.abs(this.lat-t.lat),Math.abs(this.lng-t.lng));return i<=(e===void 0?1e-9:e)},toString:function(t){return"LatLng("+I(this.lat,t)+", "+I(this.lng,t)+")"},distanceTo:function(t){return kt.distance(this,A(t))},wrap:function(){return kt.wrapLatLng(this)},toBounds:function(t){var e=180*t/40075017,i=e/Math.cos(Math.PI/180*this.lat);return F([this.lat-e,this.lng-i],[this.lat+e,this.lng+i])},clone:function(){return new B(this.lat,this.lng,this.alt)}};function A(t,e,i){return t instanceof B?t:ht(t)&&typeof t[0]!="object"?t.length===3?new B(t[0],t[1],t[2]):t.length===2?new B(t[0],t[1]):null:t==null?t:typeof t=="object"&&"lat"in t?new B(t.lat,"lng"in t?t.lng:t.lon,t.alt):e===void 0?null:new B(t,e,i)}var yt={latLngToPoint:function(t,e){var i=this.projection.project(t),n=this.scale(e);return this.transformation._transform(i,n)},pointToLatLng:function(t,e){var i=this.scale(e),n=this.transformation.untransform(t,i);return this.projection.unproject(n)},project:function(t){return this.projection.project(t)},unproject:function(t){return this.projection.unproject(t)},scale:function(t){return 256*Math.pow(2,t)},zoom:function(t){return Math.log(t/256)/Math.LN2},getProjectedBounds:function(t){if(this.infinite)return null;var e=this.projection.bounds,i=this.scale(t),n=this.transformation.transform(e.min,i),o=this.transformation.transform(e.max,i);return new N(n,o)},infinite:!1,wrapLatLng:function(t){var e=this.wrapLng?x(t.lng,this.wrapLng,!0):t.lng,i=this.wrapLat?x(t.lat,this.wrapLat,!0):t.lat,n=t.alt;return new B(i,e,n)},wrapLatLngBounds:function(t){var e=t.getCenter(),i=this.wrapLatLng(e),n=e.lat-i.lat,o=e.lng-i.lng;if(n===0&&o===0)return t;var s=t.getSouthWest(),l=t.getNorthEast(),u=new B(s.lat-n,s.lng-o),f=new B(l.lat-n,l.lng-o);return new et(u,f)}},kt=a({},yt,{wrapLng:[-180,180],R:6371e3,distance:function(t,e){var i=Math.PI/180,n=t.lat*i,o=e.lat*i,s=Math.sin((e.lat-t.lat)*i/2),l=Math.sin((e.lng-t.lng)*i/2),u=s*s+Math.cos(n)*Math.cos(o)*l*l,f=2*Math.atan2(Math.sqrt(u),Math.sqrt(1-u));return this.R*f}}),Si=6378137,Re={R:Si,MAX_LATITUDE:85.0511287798,project:function(t){var e=Math.PI/180,i=this.MAX_LATITUDE,n=Math.max(Math.min(i,t.lat),-i),o=Math.sin(n*e);return new M(this.R*t.lng*e,this.R*Math.log((1+o)/(1-o))/2)},unproject:function(t){var e=180/Math.PI;return new B((2*Math.atan(Math.exp(t.y/this.R))-Math.PI/2)*e,t.x*e/this.R)},bounds:(function(){var t=Si*Math.PI;return new N([-t,-t],[t,t])})()};function Ne(t,e,i,n){if(ht(t)){this._a=t[0],this._b=t[1],this._c=t[2],this._d=t[3];return}this._a=t,this._b=e,this._c=i,this._d=n}Ne.prototype={transform:function(t,e){return this._transform(t.clone(),e)},_transform:function(t,e){return e=e||1,t.x=e*(this._a*t.x+this._b),t.y=e*(this._c*t.y+this._d),t},untransform:function(t,e){return e=e||1,new M((t.x/e-this._b)/this._a,(t.y/e-this._d)/this._c)}};function jt(t,e,i,n){return new Ne(t,e,i,n)}var De=a({},kt,{code:"EPSG:3857",projection:Re,transformation:(function(){var t=.5/(Math.PI*Re.R);return jt(t,.5,-t,.5)})()}),Jn=a({},De,{code:"EPSG:900913"});function Ci(t){return document.createElementNS("http://www.w3.org/2000/svg",t)}function Ei(t,e){var i="",n,o,s,l,u,f;for(n=0,s=t.length;n<s;n++){for(u=t[n],o=0,l=u.length;o<l;o++)f=u[o],i+=(o?"L":"M")+f.x+" "+f.y;i+=e?w.svg?"z":"x":""}return i||"M0 0"}var He=document.documentElement.style,re="ActiveXObject"in window,Xn=re&&!document.addEventListener,Ai="msLaunchUri"in navigator&&!("documentMode"in document),Fe=ft("webkit"),Oi=ft("android"),Zi=ft("android 2")||ft("android 3"),Qn=parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1],10),to=Oi&&ft("Google")&&Qn<537&&!("AudioNode"in window),We=!!window.opera,Ii=!Ai&&ft("chrome"),Bi=ft("gecko")&&!Fe&&!We&&!re,eo=!Ii&&ft("safari"),$i=ft("phantom"),Ri="OTransition"in He,io=navigator.platform.indexOf("Win")===0,Ni=re&&"transition"in He,qe="WebKitCSSMatrix"in window&&"m11"in new window.WebKitCSSMatrix&&!Zi,Di="MozPerspective"in He,no=!window.L_DISABLE_3D&&(Ni||qe||Di)&&!Ri&&!$i,Ut=typeof orientation<"u"||ft("mobile"),oo=Ut&&Fe,so=Ut&&qe,Hi=!window.PointerEvent&&window.MSPointerEvent,Fi=!!(window.PointerEvent||Hi),Wi="ontouchstart"in window||!!window.TouchEvent,ao=!window.L_NO_TOUCH&&(Wi||Fi),ro=Ut&&We,lo=Ut&&Bi,ho=(window.devicePixelRatio||window.screen.deviceXDPI/window.screen.logicalXDPI)>1,uo=(function(){var t=!1;try{var e=Object.defineProperty({},"passive",{get:function(){t=!0}});window.addEventListener("testPassiveEventSupport",_,e),window.removeEventListener("testPassiveEventSupport",_,e)}catch{}return t})(),co=(function(){return!!document.createElement("canvas").getContext})(),je=!!(document.createElementNS&&Ci("svg").createSVGRect),fo=!!je&&(function(){var t=document.createElement("div");return t.innerHTML="<svg/>",(t.firstChild&&t.firstChild.namespaceURI)==="http://www.w3.org/2000/svg"})(),po=!je&&(function(){try{var t=document.createElement("div");t.innerHTML='<v:shape adj="1"/>';var e=t.firstChild;return e.style.behavior="url(#default#VML)",e&&typeof e.adj=="object"}catch{return!1}})(),mo=navigator.platform.indexOf("Mac")===0,_o=navigator.platform.indexOf("Linux")===0;function ft(t){return navigator.userAgent.toLowerCase().indexOf(t)>=0}var w={ie:re,ielt9:Xn,edge:Ai,webkit:Fe,android:Oi,android23:Zi,androidStock:to,opera:We,chrome:Ii,gecko:Bi,safari:eo,phantom:$i,opera12:Ri,win:io,ie3d:Ni,webkit3d:qe,gecko3d:Di,any3d:no,mobile:Ut,mobileWebkit:oo,mobileWebkit3d:so,msPointer:Hi,pointer:Fi,touch:ao,touchNative:Wi,mobileOpera:ro,mobileGecko:lo,retina:ho,passiveEvents:uo,canvas:co,svg:je,vml:po,inlineSvg:fo,mac:mo,linux:_o},qi=w.msPointer?"MSPointerDown":"pointerdown",ji=w.msPointer?"MSPointerMove":"pointermove",Ui=w.msPointer?"MSPointerUp":"pointerup",Gi=w.msPointer?"MSPointerCancel":"pointercancel",Ue={touchstart:qi,touchmove:ji,touchend:Ui,touchcancel:Gi},Vi={touchstart:wo,touchmove:le,touchend:le,touchcancel:le},It={},Ki=!1;function go(t,e,i){return e==="touchstart"&&bo(),Vi[e]?(i=Vi[e].bind(this,i),t.addEventListener(Ue[e],i,!1),i):(console.warn("wrong event specified:",e),_)}function vo(t,e,i){if(!Ue[e]){console.warn("wrong event specified:",e);return}t.removeEventListener(Ue[e],i,!1)}function yo(t){It[t.pointerId]=t}function xo(t){It[t.pointerId]&&(It[t.pointerId]=t)}function Yi(t){delete It[t.pointerId]}function bo(){Ki||(document.addEventListener(qi,yo,!0),document.addEventListener(ji,xo,!0),document.addEventListener(Ui,Yi,!0),document.addEventListener(Gi,Yi,!0),Ki=!0)}function le(t,e){if(e.pointerType!==(e.MSPOINTER_TYPE_MOUSE||"mouse")){e.touches=[];for(var i in It)e.touches.push(It[i]);e.changedTouches=[e],t(e)}}function wo(t,e){e.MSPOINTER_TYPE_TOUCH&&e.pointerType===e.MSPOINTER_TYPE_TOUCH&&U(e),le(t,e)}function Po(t){var e={},i,n;for(n in t)i=t[n],e[n]=i&&i.bind?i.bind(t):i;return t=e,e.type="dblclick",e.detail=2,e.isTrusted=!1,e._simulated=!0,e}var Lo=200;function ko(t,e){t.addEventListener("dblclick",e);var i=0,n;function o(s){if(s.detail!==1){n=s.detail;return}if(!(s.pointerType==="mouse"||s.sourceCapabilities&&!s.sourceCapabilities.firesTouchEvents)){var l=en(s);if(!(l.some(function(f){return f instanceof HTMLLabelElement&&f.attributes.for})&&!l.some(function(f){return f instanceof HTMLInputElement||f instanceof HTMLSelectElement}))){var u=Date.now();u-i<=Lo?(n++,n===2&&e(Po(s))):n=1,i=u}}}return t.addEventListener("click",o),{dblclick:e,simDblclick:o}}function To(t,e){t.removeEventListener("dblclick",e.dblclick),t.removeEventListener("click",e.simDblclick)}var Ge=ce(["transform","webkitTransform","OTransform","MozTransform","msTransform"]),Gt=ce(["webkitTransition","transition","OTransition","MozTransition","msTransition"]),Ji=Gt==="webkitTransition"||Gt==="OTransition"?Gt+"End":"transitionend";function Xi(t){return typeof t=="string"?document.getElementById(t):t}function Vt(t,e){var i=t.style[e]||t.currentStyle&&t.currentStyle[e];if((!i||i==="auto")&&document.defaultView){var n=document.defaultView.getComputedStyle(t,null);i=n?n[e]:null}return i==="auto"?null:i}function Z(t,e,i){var n=document.createElement(t);return n.className=e||"",i&&i.appendChild(n),n}function D(t){var e=t.parentNode;e&&e.removeChild(t)}function he(t){for(;t.firstChild;)t.removeChild(t.firstChild)}function Bt(t){var e=t.parentNode;e&&e.lastChild!==t&&e.appendChild(t)}function $t(t){var e=t.parentNode;e&&e.firstChild!==t&&e.insertBefore(t,e.firstChild)}function Ve(t,e){if(t.classList!==void 0)return t.classList.contains(e);var i=ue(t);return i.length>0&&new RegExp("(^|\\s)"+e+"(\\s|$)").test(i)}function S(t,e){if(t.classList!==void 0)for(var i=R(e),n=0,o=i.length;n<o;n++)t.classList.add(i[n]);else if(!Ve(t,e)){var s=ue(t);Ke(t,(s?s+" ":"")+e)}}function H(t,e){t.classList!==void 0?t.classList.remove(e):Ke(t,K((" "+ue(t)+" ").replace(" "+e+" "," ")))}function Ke(t,e){t.className.baseVal===void 0?t.className=e:t.className.baseVal=e}function ue(t){return t.correspondingElement&&(t=t.correspondingElement),t.className.baseVal===void 0?t.className:t.className.baseVal}function st(t,e){"opacity"in t.style?t.style.opacity=e:"filter"in t.style&&Mo(t,e)}function Mo(t,e){var i=!1,n="DXImageTransform.Microsoft.Alpha";try{i=t.filters.item(n)}catch{if(e===1)return}e=Math.round(e*100),i?(i.Enabled=e!==100,i.Opacity=e):t.style.filter+=" progid:"+n+"(opacity="+e+")"}function ce(t){for(var e=document.documentElement.style,i=0;i<t.length;i++)if(t[i]in e)return t[i];return!1}function St(t,e,i){var n=e||new M(0,0);t.style[Ge]=(w.ie3d?"translate("+n.x+"px,"+n.y+"px)":"translate3d("+n.x+"px,"+n.y+"px,0)")+(i?" scale("+i+")":"")}function W(t,e){t._leaflet_pos=e,w.any3d?St(t,e):(t.style.left=e.x+"px",t.style.top=e.y+"px")}function Ct(t){return t._leaflet_pos||new M(0,0)}var Kt,Yt,Ye;if("onselectstart"in document)Kt=function(){z(window,"selectstart",U)},Yt=function(){$(window,"selectstart",U)};else{var Jt=ce(["userSelect","WebkitUserSelect","OUserSelect","MozUserSelect","msUserSelect"]);Kt=function(){if(Jt){var t=document.documentElement.style;Ye=t[Jt],t[Jt]="none"}},Yt=function(){Jt&&(document.documentElement.style[Jt]=Ye,Ye=void 0)}}function Je(){z(window,"dragstart",U)}function Xe(){$(window,"dragstart",U)}var de,Qe;function ti(t){for(;t.tabIndex===-1;)t=t.parentNode;t.style&&(fe(),de=t,Qe=t.style.outlineStyle,t.style.outlineStyle="none",z(window,"keydown",fe))}function fe(){de&&(de.style.outlineStyle=Qe,de=void 0,Qe=void 0,$(window,"keydown",fe))}function Qi(t){do t=t.parentNode;while((!t.offsetWidth||!t.offsetHeight)&&t!==document.body);return t}function ei(t){var e=t.getBoundingClientRect();return{x:e.width/t.offsetWidth||1,y:e.height/t.offsetHeight||1,boundingClientRect:e}}var zo={__proto__:null,TRANSFORM:Ge,TRANSITION:Gt,TRANSITION_END:Ji,get:Xi,getStyle:Vt,create:Z,remove:D,empty:he,toFront:Bt,toBack:$t,hasClass:Ve,addClass:S,removeClass:H,setClass:Ke,getClass:ue,setOpacity:st,testProp:ce,setTransform:St,setPosition:W,getPosition:Ct,get disableTextSelection(){return Kt},get enableTextSelection(){return Yt},disableImageDrag:Je,enableImageDrag:Xe,preventOutline:ti,restoreOutline:fe,getSizedParentNode:Qi,getScale:ei};function z(t,e,i,n){if(e&&typeof e=="object")for(var o in e)ni(t,o,e[o],i);else{e=R(e);for(var s=0,l=e.length;s<l;s++)ni(t,e[s],i,n)}return this}var pt="_leaflet_events";function $(t,e,i,n){if(arguments.length===1)tn(t),delete t[pt];else if(e&&typeof e=="object")for(var o in e)oi(t,o,e[o],i);else if(e=R(e),arguments.length===2)tn(t,function(u){return Ie(e,u)!==-1});else for(var s=0,l=e.length;s<l;s++)oi(t,e[s],i,n);return this}function tn(t,e){for(var i in t[pt]){var n=i.split(/\d/)[0];(!e||e(n))&&oi(t,n,null,null,i)}}var ii={mouseenter:"mouseover",mouseleave:"mouseout",wheel:!("onwheel"in window)&&"mousewheel"};function ni(t,e,i,n){var o=e+p(i)+(n?"_"+p(n):"");if(t[pt]&&t[pt][o])return this;var s=function(u){return i.call(n||t,u||window.event)},l=s;!w.touchNative&&w.pointer&&e.indexOf("touch")===0?s=go(t,e,s):w.touch&&e==="dblclick"?s=ko(t,s):"addEventListener"in t?e==="touchstart"||e==="touchmove"||e==="wheel"||e==="mousewheel"?t.addEventListener(ii[e]||e,s,w.passiveEvents?{passive:!1}:!1):e==="mouseenter"||e==="mouseleave"?(s=function(u){u=u||window.event,ai(t,u)&&l(u)},t.addEventListener(ii[e],s,!1)):t.addEventListener(e,l,!1):t.attachEvent("on"+e,s),t[pt]=t[pt]||{},t[pt][o]=s}function oi(t,e,i,n,o){o=o||e+p(i)+(n?"_"+p(n):"");var s=t[pt]&&t[pt][o];if(!s)return this;!w.touchNative&&w.pointer&&e.indexOf("touch")===0?vo(t,e,s):w.touch&&e==="dblclick"?To(t,s):"removeEventListener"in t?t.removeEventListener(ii[e]||e,s,!1):t.detachEvent("on"+e,s),t[pt][o]=null}function Et(t){return t.stopPropagation?t.stopPropagation():t.originalEvent?t.originalEvent._stopped=!0:t.cancelBubble=!0,this}function si(t){return ni(t,"wheel",Et),this}function Xt(t){return z(t,"mousedown touchstart dblclick contextmenu",Et),t._leaflet_disable_click=!0,this}function U(t){return t.preventDefault?t.preventDefault():t.returnValue=!1,this}function At(t){return U(t),Et(t),this}function en(t){if(t.composedPath)return t.composedPath();for(var e=[],i=t.target;i;)e.push(i),i=i.parentNode;return e}function nn(t,e){if(!e)return new M(t.clientX,t.clientY);var i=ei(e),n=i.boundingClientRect;return new M((t.clientX-n.left)/i.x-e.clientLeft,(t.clientY-n.top)/i.y-e.clientTop)}var So=w.linux&&w.chrome?window.devicePixelRatio:w.mac?window.devicePixelRatio*3:window.devicePixelRatio>0?2*window.devicePixelRatio:1;function on(t){return w.edge?t.wheelDeltaY/2:t.deltaY&&t.deltaMode===0?-t.deltaY/So:t.deltaY&&t.deltaMode===1?-t.deltaY*20:t.deltaY&&t.deltaMode===2?-t.deltaY*60:t.deltaX||t.deltaZ?0:t.wheelDelta?(t.wheelDeltaY||t.wheelDelta)/2:t.detail&&Math.abs(t.detail)<32765?-t.detail*20:t.detail?t.detail/-32765*60:0}function ai(t,e){var i=e.relatedTarget;if(!i)return!0;try{for(;i&&i!==t;)i=i.parentNode}catch{return!1}return i!==t}var Co={__proto__:null,on:z,off:$,stopPropagation:Et,disableScrollPropagation:si,disableClickPropagation:Xt,preventDefault:U,stop:At,getPropagationPath:en,getMousePosition:nn,getWheelDelta:on,isExternalTarget:ai,addListener:z,removeListener:$},sn=qt.extend({run:function(t,e,i,n){this.stop(),this._el=t,this._inProgress=!0,this._duration=i||.25,this._easeOutPower=1/Math.max(n||.5,.2),this._startPos=Ct(t),this._offset=e.subtract(this._startPos),this._startTime=+new Date,this.fire("start"),this._animate()},stop:function(){this._inProgress&&(this._step(!0),this._complete())},_animate:function(){this._animId=Q(this._animate,this),this._step()},_step:function(t){var e=+new Date-this._startTime,i=this._duration*1e3;e<i?this._runFrame(this._easeOut(e/i),t):(this._runFrame(1),this._complete())},_runFrame:function(t,e){var i=this._startPos.add(this._offset.multiplyBy(t));e&&i._round(),W(this._el,i),this.fire("step")},_complete:function(){ot(this._animId),this._inProgress=!1,this.fire("end")},_easeOut:function(t){return 1-Math.pow(1-t,this._easeOutPower)}}),O=qt.extend({options:{crs:De,center:void 0,zoom:void 0,minZoom:void 0,maxZoom:void 0,layers:[],maxBounds:void 0,renderer:void 0,zoomAnimation:!0,zoomAnimationThreshold:4,fadeAnimation:!0,markerZoomAnimation:!0,transform3DLimit:8388608,zoomSnap:1,zoomDelta:1,trackResize:!0},initialize:function(t,e){e=T(this,e),this._handlers=[],this._layers={},this._zoomBoundLayers={},this._sizeChanged=!0,this._initContainer(t),this._initLayout(),this._onResize=d(this._onResize,this),this._initEvents(),e.maxBounds&&this.setMaxBounds(e.maxBounds),e.zoom!==void 0&&(this._zoom=this._limitZoom(e.zoom)),e.center&&e.zoom!==void 0&&this.setView(A(e.center),e.zoom,{reset:!0}),this.callInitHooks(),this._zoomAnimated=Gt&&w.any3d&&!w.mobileOpera&&this.options.zoomAnimation,this._zoomAnimated&&(this._createAnimProxy(),z(this._proxy,Ji,this._catchTransitionEnd,this)),this._addLayers(this.options.layers)},setView:function(t,e,i){if(e=e===void 0?this._zoom:this._limitZoom(e),t=this._limitCenter(A(t),e,this.options.maxBounds),i=i||{},this._stop(),this._loaded&&!i.reset&&i!==!0){i.animate!==void 0&&(i.zoom=a({animate:i.animate},i.zoom),i.pan=a({animate:i.animate,duration:i.duration},i.pan));var n=this._zoom!==e?this._tryAnimatedZoom&&this._tryAnimatedZoom(t,e,i.zoom):this._tryAnimatedPan(t,i.pan);if(n)return clearTimeout(this._sizeTimer),this}return this._resetView(t,e,i.pan&&i.pan.noMoveStart),this},setZoom:function(t,e){return this._loaded?this.setView(this.getCenter(),t,{zoom:e}):(this._zoom=t,this)},zoomIn:function(t,e){return t=t||(w.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom+t,e)},zoomOut:function(t,e){return t=t||(w.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom-t,e)},setZoomAround:function(t,e,i){var n=this.getZoomScale(e),o=this.getSize().divideBy(2),s=t instanceof M?t:this.latLngToContainerPoint(t),l=s.subtract(o).multiplyBy(1-1/n),u=this.containerPointToLatLng(o.add(l));return this.setView(u,e,{zoom:i})},_getBoundsCenterZoom:function(t,e){e=e||{},t=t.getBounds?t.getBounds():F(t);var i=k(e.paddingTopLeft||e.padding||[0,0]),n=k(e.paddingBottomRight||e.padding||[0,0]),o=this.getBoundsZoom(t,!1,i.add(n));if(o=typeof e.maxZoom=="number"?Math.min(e.maxZoom,o):o,o===1/0)return{center:t.getCenter(),zoom:o};var s=n.subtract(i).divideBy(2),l=this.project(t.getSouthWest(),o),u=this.project(t.getNorthEast(),o),f=this.unproject(l.add(u).divideBy(2).add(s),o);return{center:f,zoom:o}},fitBounds:function(t,e){if(t=F(t),!t.isValid())throw new Error("Bounds are not valid.");var i=this._getBoundsCenterZoom(t,e);return this.setView(i.center,i.zoom,e)},fitWorld:function(t){return this.fitBounds([[-90,-180],[90,180]],t)},panTo:function(t,e){return this.setView(t,this._zoom,{pan:e})},panBy:function(t,e){if(t=k(t).round(),e=e||{},!t.x&&!t.y)return this.fire("moveend");if(e.animate!==!0&&!this.getSize().contains(t))return this._resetView(this.unproject(this.project(this.getCenter()).add(t)),this.getZoom()),this;if(this._panAnim||(this._panAnim=new sn,this._panAnim.on({step:this._onPanTransitionStep,end:this._onPanTransitionEnd},this)),e.noMoveStart||this.fire("movestart"),e.animate!==!1){S(this._mapPane,"leaflet-pan-anim");var i=this._getMapPanePos().subtract(t).round();this._panAnim.run(this._mapPane,i,e.duration||.25,e.easeLinearity)}else this._rawPanBy(t),this.fire("move").fire("moveend");return this},flyTo:function(t,e,i){if(i=i||{},i.animate===!1||!w.any3d)return this.setView(t,e,i);this._stop();var n=this.project(this.getCenter()),o=this.project(t),s=this.getSize(),l=this._zoom;t=A(t),e=e===void 0?l:e;var u=Math.max(s.x,s.y),f=u*this.getZoomScale(l,e),m=o.distanceTo(n)||1,y=1.42,P=y*y;function C(q){var ke=q?-1:1,vs=q?f:u,ys=f*f-u*u+ke*P*P*m*m,xs=2*vs*P*m,gi=ys/xs,Nn=Math.sqrt(gi*gi+1)-gi,bs=Nn<1e-9?-18:Math.log(Nn);return bs}function J(q){return(Math.exp(q)-Math.exp(-q))/2}function j(q){return(Math.exp(q)+Math.exp(-q))/2}function rt(q){return J(q)/j(q)}var it=C(0);function Wt(q){return u*(j(it)/j(it+y*q))}function ps(q){return u*(j(it)*rt(it+y*q)-J(it))/P}function ms(q){return 1-Math.pow(1-q,1.5)}var _s=Date.now(),$n=(C(1)-it)/y,gs=i.duration?1e3*i.duration:1e3*$n*.8;function Rn(){var q=(Date.now()-_s)/gs,ke=ms(q)*$n;q<=1?(this._flyToFrame=Q(Rn,this),this._move(this.unproject(n.add(o.subtract(n).multiplyBy(ps(ke)/m)),l),this.getScaleZoom(u/Wt(ke),l),{flyTo:!0})):this._move(t,e)._moveEnd(!0)}return this._moveStart(!0,i.noMoveStart),Rn.call(this),this},flyToBounds:function(t,e){var i=this._getBoundsCenterZoom(t,e);return this.flyTo(i.center,i.zoom,e)},setMaxBounds:function(t){return t=F(t),this.listens("moveend",this._panInsideMaxBounds)&&this.off("moveend",this._panInsideMaxBounds),t.isValid()?(this.options.maxBounds=t,this._loaded&&this._panInsideMaxBounds(),this.on("moveend",this._panInsideMaxBounds)):(this.options.maxBounds=null,this)},setMinZoom:function(t){var e=this.options.minZoom;return this.options.minZoom=t,this._loaded&&e!==t&&(this.fire("zoomlevelschange"),this.getZoom()<this.options.minZoom)?this.setZoom(t):this},setMaxZoom:function(t){var e=this.options.maxZoom;return this.options.maxZoom=t,this._loaded&&e!==t&&(this.fire("zoomlevelschange"),this.getZoom()>this.options.maxZoom)?this.setZoom(t):this},panInsideBounds:function(t,e){this._enforcingBounds=!0;var i=this.getCenter(),n=this._limitCenter(i,this._zoom,F(t));return i.equals(n)||this.panTo(n,e),this._enforcingBounds=!1,this},panInside:function(t,e){e=e||{};var i=k(e.paddingTopLeft||e.padding||[0,0]),n=k(e.paddingBottomRight||e.padding||[0,0]),o=this.project(this.getCenter()),s=this.project(t),l=this.getPixelBounds(),u=tt([l.min.add(i),l.max.subtract(n)]),f=u.getSize();if(!u.contains(s)){this._enforcingBounds=!0;var m=s.subtract(u.getCenter()),y=u.extend(s).getSize().subtract(f);o.x+=m.x<0?-y.x:y.x,o.y+=m.y<0?-y.y:y.y,this.panTo(this.unproject(o),e),this._enforcingBounds=!1}return this},invalidateSize:function(t){if(!this._loaded)return this;t=a({animate:!1,pan:!0},t===!0?{animate:!0}:t);var e=this.getSize();this._sizeChanged=!0,this._lastCenter=null;var i=this.getSize(),n=e.divideBy(2).round(),o=i.divideBy(2).round(),s=n.subtract(o);return!s.x&&!s.y?this:(t.animate&&t.pan?this.panBy(s):(t.pan&&this._rawPanBy(s),this.fire("move"),t.debounceMoveend?(clearTimeout(this._sizeTimer),this._sizeTimer=setTimeout(d(this.fire,this,"moveend"),200)):this.fire("moveend")),this.fire("resize",{oldSize:e,newSize:i}))},stop:function(){return this.setZoom(this._limitZoom(this._zoom)),this.options.zoomSnap||this.fire("viewreset"),this._stop()},locate:function(t){if(t=this._locateOptions=a({timeout:1e4,watch:!1},t),!("geolocation"in navigator))return this._handleGeolocationError({code:0,message:"Geolocation not supported."}),this;var e=d(this._handleGeolocationResponse,this),i=d(this._handleGeolocationError,this);return t.watch?this._locationWatchId=navigator.geolocation.watchPosition(e,i,t):navigator.geolocation.getCurrentPosition(e,i,t),this},stopLocate:function(){return navigator.geolocation&&navigator.geolocation.clearWatch&&navigator.geolocation.clearWatch(this._locationWatchId),this._locateOptions&&(this._locateOptions.setView=!1),this},_handleGeolocationError:function(t){if(this._container._leaflet_id){var e=t.code,i=t.message||(e===1?"permission denied":e===2?"position unavailable":"timeout");this._locateOptions.setView&&!this._loaded&&this.fitWorld(),this.fire("locationerror",{code:e,message:"Geolocation error: "+i+"."})}},_handleGeolocationResponse:function(t){if(this._container._leaflet_id){var e=t.coords.latitude,i=t.coords.longitude,n=new B(e,i),o=n.toBounds(t.coords.accuracy*2),s=this._locateOptions;if(s.setView){var l=this.getBoundsZoom(o);this.setView(n,s.maxZoom?Math.min(l,s.maxZoom):l)}var u={latlng:n,bounds:o,timestamp:t.timestamp};for(var f in t.coords)typeof t.coords[f]=="number"&&(u[f]=t.coords[f]);this.fire("locationfound",u)}},addHandler:function(t,e){if(!e)return this;var i=this[t]=new e(this);return this._handlers.push(i),this.options[t]&&i.enable(),this},remove:function(){if(this._initEvents(!0),this.options.maxBounds&&this.off("moveend",this._panInsideMaxBounds),this._containerId!==this._container._leaflet_id)throw new Error("Map container is being reused by another instance");try{delete this._container._leaflet_id,delete this._containerId}catch{this._container._leaflet_id=void 0,this._containerId=void 0}this._locationWatchId!==void 0&&this.stopLocate(),this._stop(),D(this._mapPane),this._clearControlPos&&this._clearControlPos(),this._resizeRequest&&(ot(this._resizeRequest),this._resizeRequest=null),this._clearHandlers(),this._loaded&&this.fire("unload");var t;for(t in this._layers)this._layers[t].remove();for(t in this._panes)D(this._panes[t]);return this._layers=[],this._panes=[],delete this._mapPane,delete this._renderer,this},createPane:function(t,e){var i="leaflet-pane"+(t?" leaflet-"+t.replace("Pane","")+"-pane":""),n=Z("div",i,e||this._mapPane);return t&&(this._panes[t]=n),n},getCenter:function(){return this._checkIfLoaded(),this._lastCenter&&!this._moved()?this._lastCenter.clone():this.layerPointToLatLng(this._getCenterLayerPoint())},getZoom:function(){return this._zoom},getBounds:function(){var t=this.getPixelBounds(),e=this.unproject(t.getBottomLeft()),i=this.unproject(t.getTopRight());return new et(e,i)},getMinZoom:function(){return this.options.minZoom===void 0?this._layersMinZoom||0:this.options.minZoom},getMaxZoom:function(){return this.options.maxZoom===void 0?this._layersMaxZoom===void 0?1/0:this._layersMaxZoom:this.options.maxZoom},getBoundsZoom:function(t,e,i){t=F(t),i=k(i||[0,0]);var n=this.getZoom()||0,o=this.getMinZoom(),s=this.getMaxZoom(),l=t.getNorthWest(),u=t.getSouthEast(),f=this.getSize().subtract(i),m=tt(this.project(u,n),this.project(l,n)).getSize(),y=w.any3d?this.options.zoomSnap:1,P=f.x/m.x,C=f.y/m.y,J=e?Math.max(P,C):Math.min(P,C);return n=this.getScaleZoom(J,n),y&&(n=Math.round(n/(y/100))*(y/100),n=e?Math.ceil(n/y)*y:Math.floor(n/y)*y),Math.max(o,Math.min(s,n))},getSize:function(){return(!this._size||this._sizeChanged)&&(this._size=new M(this._container.clientWidth||0,this._container.clientHeight||0),this._sizeChanged=!1),this._size.clone()},getPixelBounds:function(t,e){var i=this._getTopLeftPoint(t,e);return new N(i,i.add(this.getSize()))},getPixelOrigin:function(){return this._checkIfLoaded(),this._pixelOrigin},getPixelWorldBounds:function(t){return this.options.crs.getProjectedBounds(t===void 0?this.getZoom():t)},getPane:function(t){return typeof t=="string"?this._panes[t]:t},getPanes:function(){return this._panes},getContainer:function(){return this._container},getZoomScale:function(t,e){var i=this.options.crs;return e=e===void 0?this._zoom:e,i.scale(t)/i.scale(e)},getScaleZoom:function(t,e){var i=this.options.crs;e=e===void 0?this._zoom:e;var n=i.zoom(t*i.scale(e));return isNaN(n)?1/0:n},project:function(t,e){return e=e===void 0?this._zoom:e,this.options.crs.latLngToPoint(A(t),e)},unproject:function(t,e){return e=e===void 0?this._zoom:e,this.options.crs.pointToLatLng(k(t),e)},layerPointToLatLng:function(t){var e=k(t).add(this.getPixelOrigin());return this.unproject(e)},latLngToLayerPoint:function(t){var e=this.project(A(t))._round();return e._subtract(this.getPixelOrigin())},wrapLatLng:function(t){return this.options.crs.wrapLatLng(A(t))},wrapLatLngBounds:function(t){return this.options.crs.wrapLatLngBounds(F(t))},distance:function(t,e){return this.options.crs.distance(A(t),A(e))},containerPointToLayerPoint:function(t){return k(t).subtract(this._getMapPanePos())},layerPointToContainerPoint:function(t){return k(t).add(this._getMapPanePos())},containerPointToLatLng:function(t){var e=this.containerPointToLayerPoint(k(t));return this.layerPointToLatLng(e)},latLngToContainerPoint:function(t){return this.layerPointToContainerPoint(this.latLngToLayerPoint(A(t)))},mouseEventToContainerPoint:function(t){return nn(t,this._container)},mouseEventToLayerPoint:function(t){return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(t))},mouseEventToLatLng:function(t){return this.layerPointToLatLng(this.mouseEventToLayerPoint(t))},_initContainer:function(t){var e=this._container=Xi(t);if(e){if(e._leaflet_id)throw new Error("Map container is already initialized.")}else throw new Error("Map container not found.");z(e,"scroll",this._onScroll,this),this._containerId=p(e)},_initLayout:function(){var t=this._container;this._fadeAnimated=this.options.fadeAnimation&&w.any3d,S(t,"leaflet-container"+(w.touch?" leaflet-touch":"")+(w.retina?" leaflet-retina":"")+(w.ielt9?" leaflet-oldie":"")+(w.safari?" leaflet-safari":"")+(this._fadeAnimated?" leaflet-fade-anim":""));var e=Vt(t,"position");e!=="absolute"&&e!=="relative"&&e!=="fixed"&&e!=="sticky"&&(t.style.position="relative"),this._initPanes(),this._initControlPos&&this._initControlPos()},_initPanes:function(){var t=this._panes={};this._paneRenderers={},this._mapPane=this.createPane("mapPane",this._container),W(this._mapPane,new M(0,0)),this.createPane("tilePane"),this.createPane("overlayPane"),this.createPane("shadowPane"),this.createPane("markerPane"),this.createPane("tooltipPane"),this.createPane("popupPane"),this.options.markerZoomAnimation||(S(t.markerPane,"leaflet-zoom-hide"),S(t.shadowPane,"leaflet-zoom-hide"))},_resetView:function(t,e,i){W(this._mapPane,new M(0,0));var n=!this._loaded;this._loaded=!0,e=this._limitZoom(e),this.fire("viewprereset");var o=this._zoom!==e;this._moveStart(o,i)._move(t,e)._moveEnd(o),this.fire("viewreset"),n&&this.fire("load")},_moveStart:function(t,e){return t&&this.fire("zoomstart"),e||this.fire("movestart"),this},_move:function(t,e,i,n){e===void 0&&(e=this._zoom);var o=this._zoom!==e;return this._zoom=e,this._lastCenter=t,this._pixelOrigin=this._getNewPixelOrigin(t),n?i&&i.pinch&&this.fire("zoom",i):((o||i&&i.pinch)&&this.fire("zoom",i),this.fire("move",i)),this},_moveEnd:function(t){return t&&this.fire("zoomend"),this.fire("moveend")},_stop:function(){return ot(this._flyToFrame),this._panAnim&&this._panAnim.stop(),this},_rawPanBy:function(t){W(this._mapPane,this._getMapPanePos().subtract(t))},_getZoomSpan:function(){return this.getMaxZoom()-this.getMinZoom()},_panInsideMaxBounds:function(){this._enforcingBounds||this.panInsideBounds(this.options.maxBounds)},_checkIfLoaded:function(){if(!this._loaded)throw new Error("Set map center and zoom first.")},_initEvents:function(t){this._targets={},this._targets[p(this._container)]=this;var e=t?$:z;e(this._container,"click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup",this._handleDOMEvent,this),this.options.trackResize&&e(window,"resize",this._onResize,this),w.any3d&&this.options.transform3DLimit&&(t?this.off:this.on).call(this,"moveend",this._onMoveEnd)},_onResize:function(){ot(this._resizeRequest),this._resizeRequest=Q(function(){this.invalidateSize({debounceMoveend:!0})},this)},_onScroll:function(){this._container.scrollTop=0,this._container.scrollLeft=0},_onMoveEnd:function(){var t=this._getMapPanePos();Math.max(Math.abs(t.x),Math.abs(t.y))>=this.options.transform3DLimit&&this._resetView(this.getCenter(),this.getZoom())},_findEventTargets:function(t,e){for(var i=[],n,o=e==="mouseout"||e==="mouseover",s=t.target||t.srcElement,l=!1;s;){if(n=this._targets[p(s)],n&&(e==="click"||e==="preclick")&&this._draggableMoved(n)){l=!0;break}if(n&&n.listens(e,!0)&&(o&&!ai(s,t)||(i.push(n),o))||s===this._container)break;s=s.parentNode}return!i.length&&!l&&!o&&this.listens(e,!0)&&(i=[this]),i},_isClickDisabled:function(t){for(;t&&t!==this._container;){if(t._leaflet_disable_click)return!0;t=t.parentNode}},_handleDOMEvent:function(t){var e=t.target||t.srcElement;if(!(!this._loaded||e._leaflet_disable_events||t.type==="click"&&this._isClickDisabled(e))){var i=t.type;i==="mousedown"&&ti(e),this._fireDOMEvent(t,i)}},_mouseEvents:["click","dblclick","mouseover","mouseout","contextmenu"],_fireDOMEvent:function(t,e,i){if(t.type==="click"){var n=a({},t);n.type="preclick",this._fireDOMEvent(n,n.type,i)}var o=this._findEventTargets(t,e);if(i){for(var s=[],l=0;l<i.length;l++)i[l].listens(e,!0)&&s.push(i[l]);o=s.concat(o)}if(o.length){e==="contextmenu"&&U(t);var u=o[0],f={originalEvent:t};if(t.type!=="keypress"&&t.type!=="keydown"&&t.type!=="keyup"){var m=u.getLatLng&&(!u._radius||u._radius<=10);f.containerPoint=m?this.latLngToContainerPoint(u.getLatLng()):this.mouseEventToContainerPoint(t),f.layerPoint=this.containerPointToLayerPoint(f.containerPoint),f.latlng=m?u.getLatLng():this.layerPointToLatLng(f.layerPoint)}for(l=0;l<o.length;l++)if(o[l].fire(e,f,!0),f.originalEvent._stopped||o[l].options.bubblingMouseEvents===!1&&Ie(this._mouseEvents,e)!==-1)return}},_draggableMoved:function(t){return t=t.dragging&&t.dragging.enabled()?t:this,t.dragging&&t.dragging.moved()||this.boxZoom&&this.boxZoom.moved()},_clearHandlers:function(){for(var t=0,e=this._handlers.length;t<e;t++)this._handlers[t].disable()},whenReady:function(t,e){return this._loaded?t.call(e||this,{target:this}):this.on("load",t,e),this},_getMapPanePos:function(){return Ct(this._mapPane)||new M(0,0)},_moved:function(){var t=this._getMapPanePos();return t&&!t.equals([0,0])},_getTopLeftPoint:function(t,e){var i=t&&e!==void 0?this._getNewPixelOrigin(t,e):this.getPixelOrigin();return i.subtract(this._getMapPanePos())},_getNewPixelOrigin:function(t,e){var i=this.getSize()._divideBy(2);return this.project(t,e)._subtract(i)._add(this._getMapPanePos())._round()},_latLngToNewLayerPoint:function(t,e,i){var n=this._getNewPixelOrigin(i,e);return this.project(t,e)._subtract(n)},_latLngBoundsToNewLayerBounds:function(t,e,i){var n=this._getNewPixelOrigin(i,e);return tt([this.project(t.getSouthWest(),e)._subtract(n),this.project(t.getNorthWest(),e)._subtract(n),this.project(t.getSouthEast(),e)._subtract(n),this.project(t.getNorthEast(),e)._subtract(n)])},_getCenterLayerPoint:function(){return this.containerPointToLayerPoint(this.getSize()._divideBy(2))},_getCenterOffset:function(t){return this.latLngToLayerPoint(t).subtract(this._getCenterLayerPoint())},_limitCenter:function(t,e,i){if(!i)return t;var n=this.project(t,e),o=this.getSize().divideBy(2),s=new N(n.subtract(o),n.add(o)),l=this._getBoundsOffset(s,i,e);return Math.abs(l.x)<=1&&Math.abs(l.y)<=1?t:this.unproject(n.add(l),e)},_limitOffset:function(t,e){if(!e)return t;var i=this.getPixelBounds(),n=new N(i.min.add(t),i.max.add(t));return t.add(this._getBoundsOffset(n,e))},_getBoundsOffset:function(t,e,i){var n=tt(this.project(e.getNorthEast(),i),this.project(e.getSouthWest(),i)),o=n.min.subtract(t.min),s=n.max.subtract(t.max),l=this._rebound(o.x,-s.x),u=this._rebound(o.y,-s.y);return new M(l,u)},_rebound:function(t,e){return t+e>0?Math.round(t-e)/2:Math.max(0,Math.ceil(t))-Math.max(0,Math.floor(e))},_limitZoom:function(t){var e=this.getMinZoom(),i=this.getMaxZoom(),n=w.any3d?this.options.zoomSnap:1;return n&&(t=Math.round(t/n)*n),Math.max(e,Math.min(i,t))},_onPanTransitionStep:function(){this.fire("move")},_onPanTransitionEnd:function(){H(this._mapPane,"leaflet-pan-anim"),this.fire("moveend")},_tryAnimatedPan:function(t,e){var i=this._getCenterOffset(t)._trunc();return(e&&e.animate)!==!0&&!this.getSize().contains(i)?!1:(this.panBy(i,e),!0)},_createAnimProxy:function(){var t=this._proxy=Z("div","leaflet-proxy leaflet-zoom-animated");this._panes.mapPane.appendChild(t),this.on("zoomanim",function(e){var i=Ge,n=this._proxy.style[i];St(this._proxy,this.project(e.center,e.zoom),this.getZoomScale(e.zoom,1)),n===this._proxy.style[i]&&this._animatingZoom&&this._onZoomTransitionEnd()},this),this.on("load moveend",this._animMoveEnd,this),this._on("unload",this._destroyAnimProxy,this)},_destroyAnimProxy:function(){D(this._proxy),this.off("load moveend",this._animMoveEnd,this),delete this._proxy},_animMoveEnd:function(){var t=this.getCenter(),e=this.getZoom();St(this._proxy,this.project(t,e),this.getZoomScale(e,1))},_catchTransitionEnd:function(t){this._animatingZoom&&t.propertyName.indexOf("transform")>=0&&this._onZoomTransitionEnd()},_nothingToAnimate:function(){return!this._container.getElementsByClassName("leaflet-zoom-animated").length},_tryAnimatedZoom:function(t,e,i){if(this._animatingZoom)return!0;if(i=i||{},!this._zoomAnimated||i.animate===!1||this._nothingToAnimate()||Math.abs(e-this._zoom)>this.options.zoomAnimationThreshold)return!1;var n=this.getZoomScale(e),o=this._getCenterOffset(t)._divideBy(1-1/n);return i.animate!==!0&&!this.getSize().contains(o)?!1:(Q(function(){this._moveStart(!0,i.noMoveStart||!1)._animateZoom(t,e,!0)},this),!0)},_animateZoom:function(t,e,i,n){this._mapPane&&(i&&(this._animatingZoom=!0,this._animateToCenter=t,this._animateToZoom=e,S(this._mapPane,"leaflet-zoom-anim")),this.fire("zoomanim",{center:t,zoom:e,noUpdate:n}),this._tempFireZoomEvent||(this._tempFireZoomEvent=this._zoom!==this._animateToZoom),this._move(this._animateToCenter,this._animateToZoom,void 0,!0),setTimeout(d(this._onZoomTransitionEnd,this),250))},_onZoomTransitionEnd:function(){this._animatingZoom&&(this._mapPane&&H(this._mapPane,"leaflet-zoom-anim"),this._animatingZoom=!1,this._move(this._animateToCenter,this._animateToZoom,void 0,!0),this._tempFireZoomEvent&&this.fire("zoom"),delete this._tempFireZoomEvent,this.fire("move"),this._moveEnd(!0))}});function Eo(t,e){return new O(t,e)}var ut=vt.extend({options:{position:"topright"},initialize:function(t){T(this,t)},getPosition:function(){return this.options.position},setPosition:function(t){var e=this._map;return e&&e.removeControl(this),this.options.position=t,e&&e.addControl(this),this},getContainer:function(){return this._container},addTo:function(t){this.remove(),this._map=t;var e=this._container=this.onAdd(t),i=this.getPosition(),n=t._controlCorners[i];return S(e,"leaflet-control"),i.indexOf("bottom")!==-1?n.insertBefore(e,n.firstChild):n.appendChild(e),this._map.on("unload",this.remove,this),this},remove:function(){return this._map?(D(this._container),this.onRemove&&this.onRemove(this._map),this._map.off("unload",this.remove,this),this._map=null,this):this},_refocusOnMap:function(t){this._map&&t&&t.screenX>0&&t.screenY>0&&this._map.getContainer().focus()}}),Qt=function(t){return new ut(t)};O.include({addControl:function(t){return t.addTo(this),this},removeControl:function(t){return t.remove(),this},_initControlPos:function(){var t=this._controlCorners={},e="leaflet-",i=this._controlContainer=Z("div",e+"control-container",this._container);function n(o,s){var l=e+o+" "+e+s;t[o+s]=Z("div",l,i)}n("top","left"),n("top","right"),n("bottom","left"),n("bottom","right")},_clearControlPos:function(){for(var t in this._controlCorners)D(this._controlCorners[t]);D(this._controlContainer),delete this._controlCorners,delete this._controlContainer}});var an=ut.extend({options:{collapsed:!0,position:"topright",autoZIndex:!0,hideSingleBase:!1,sortLayers:!1,sortFunction:function(t,e,i,n){return i<n?-1:n<i?1:0}},initialize:function(t,e,i){T(this,i),this._layerControlInputs=[],this._layers=[],this._lastZIndex=0,this._handlingClick=!1,this._preventClick=!1;for(var n in t)this._addLayer(t[n],n);for(n in e)this._addLayer(e[n],n,!0)},onAdd:function(t){this._initLayout(),this._update(),this._map=t,t.on("zoomend",this._checkDisabledLayers,this);for(var e=0;e<this._layers.length;e++)this._layers[e].layer.on("add remove",this._onLayerChange,this);return this._container},addTo:function(t){return ut.prototype.addTo.call(this,t),this._expandIfNotCollapsed()},onRemove:function(){this._map.off("zoomend",this._checkDisabledLayers,this);for(var t=0;t<this._layers.length;t++)this._layers[t].layer.off("add remove",this._onLayerChange,this)},addBaseLayer:function(t,e){return this._addLayer(t,e),this._map?this._update():this},addOverlay:function(t,e){return this._addLayer(t,e,!0),this._map?this._update():this},removeLayer:function(t){t.off("add remove",this._onLayerChange,this);var e=this._getLayer(p(t));return e&&this._layers.splice(this._layers.indexOf(e),1),this._map?this._update():this},expand:function(){S(this._container,"leaflet-control-layers-expanded"),this._section.style.height=null;var t=this._map.getSize().y-(this._container.offsetTop+50);return t<this._section.clientHeight?(S(this._section,"leaflet-control-layers-scrollbar"),this._section.style.height=t+"px"):H(this._section,"leaflet-control-layers-scrollbar"),this._checkDisabledLayers(),this},collapse:function(){return H(this._container,"leaflet-control-layers-expanded"),this},_initLayout:function(){var t="leaflet-control-layers",e=this._container=Z("div",t),i=this.options.collapsed;e.setAttribute("aria-haspopup",!0),Xt(e),si(e);var n=this._section=Z("section",t+"-list");i&&(this._map.on("click",this.collapse,this),z(e,{mouseenter:this._expandSafely,mouseleave:this.collapse},this));var o=this._layersLink=Z("a",t+"-toggle",e);o.href="#",o.title="Layers",o.setAttribute("role","button"),z(o,{keydown:function(s){s.keyCode===13&&this._expandSafely()},click:function(s){U(s),this._expandSafely()}},this),i||this.expand(),this._baseLayersList=Z("div",t+"-base",n),this._separator=Z("div",t+"-separator",n),this._overlaysList=Z("div",t+"-overlays",n),e.appendChild(n)},_getLayer:function(t){for(var e=0;e<this._layers.length;e++)if(this._layers[e]&&p(this._layers[e].layer)===t)return this._layers[e]},_addLayer:function(t,e,i){this._map&&t.on("add remove",this._onLayerChange,this),this._layers.push({layer:t,name:e,overlay:i}),this.options.sortLayers&&this._layers.sort(d(function(n,o){return this.options.sortFunction(n.layer,o.layer,n.name,o.name)},this)),this.options.autoZIndex&&t.setZIndex&&(this._lastZIndex++,t.setZIndex(this._lastZIndex)),this._expandIfNotCollapsed()},_update:function(){if(!this._container)return this;he(this._baseLayersList),he(this._overlaysList),this._layerControlInputs=[];var t,e,i,n,o=0;for(i=0;i<this._layers.length;i++)n=this._layers[i],this._addItem(n),e=e||n.overlay,t=t||!n.overlay,o+=n.overlay?0:1;return this.options.hideSingleBase&&(t=t&&o>1,this._baseLayersList.style.display=t?"":"none"),this._separator.style.display=e&&t?"":"none",this},_onLayerChange:function(t){this._handlingClick||this._update();var e=this._getLayer(p(t.target)),i=e.overlay?t.type==="add"?"overlayadd":"overlayremove":t.type==="add"?"baselayerchange":null;i&&this._map.fire(i,e)},_createRadioElement:function(t,e){var i='<input type="radio" class="leaflet-control-layers-selector" name="'+t+'"'+(e?' checked="checked"':"")+"/>",n=document.createElement("div");return n.innerHTML=i,n.firstChild},_addItem:function(t){var e=document.createElement("label"),i=this._map.hasLayer(t.layer),n;t.overlay?(n=document.createElement("input"),n.type="checkbox",n.className="leaflet-control-layers-selector",n.defaultChecked=i):n=this._createRadioElement("leaflet-base-layers_"+p(this),i),this._layerControlInputs.push(n),n.layerId=p(t.layer),z(n,"click",this._onInputClick,this);var o=document.createElement("span");o.innerHTML=" "+t.name;var s=document.createElement("span");e.appendChild(s),s.appendChild(n),s.appendChild(o);var l=t.overlay?this._overlaysList:this._baseLayersList;return l.appendChild(e),this._checkDisabledLayers(),e},_onInputClick:function(){if(!this._preventClick){var t=this._layerControlInputs,e,i,n=[],o=[];this._handlingClick=!0;for(var s=t.length-1;s>=0;s--)e=t[s],i=this._getLayer(e.layerId).layer,e.checked?n.push(i):e.checked||o.push(i);for(s=0;s<o.length;s++)this._map.hasLayer(o[s])&&this._map.removeLayer(o[s]);for(s=0;s<n.length;s++)this._map.hasLayer(n[s])||this._map.addLayer(n[s]);this._handlingClick=!1,this._refocusOnMap()}},_checkDisabledLayers:function(){for(var t=this._layerControlInputs,e,i,n=this._map.getZoom(),o=t.length-1;o>=0;o--)e=t[o],i=this._getLayer(e.layerId).layer,e.disabled=i.options.minZoom!==void 0&&n<i.options.minZoom||i.options.maxZoom!==void 0&&n>i.options.maxZoom},_expandIfNotCollapsed:function(){return this._map&&!this.options.collapsed&&this.expand(),this},_expandSafely:function(){var t=this._section;this._preventClick=!0,z(t,"click",U),this.expand();var e=this;setTimeout(function(){$(t,"click",U),e._preventClick=!1})}}),Ao=function(t,e,i){return new an(t,e,i)},ri=ut.extend({options:{position:"topleft",zoomInText:'<span aria-hidden="true">+</span>',zoomInTitle:"Zoom in",zoomOutText:'<span aria-hidden="true">&#x2212;</span>',zoomOutTitle:"Zoom out"},onAdd:function(t){var e="leaflet-control-zoom",i=Z("div",e+" leaflet-bar"),n=this.options;return this._zoomInButton=this._createButton(n.zoomInText,n.zoomInTitle,e+"-in",i,this._zoomIn),this._zoomOutButton=this._createButton(n.zoomOutText,n.zoomOutTitle,e+"-out",i,this._zoomOut),this._updateDisabled(),t.on("zoomend zoomlevelschange",this._updateDisabled,this),i},onRemove:function(t){t.off("zoomend zoomlevelschange",this._updateDisabled,this)},disable:function(){return this._disabled=!0,this._updateDisabled(),this},enable:function(){return this._disabled=!1,this._updateDisabled(),this},_zoomIn:function(t){!this._disabled&&this._map._zoom<this._map.getMaxZoom()&&this._map.zoomIn(this._map.options.zoomDelta*(t.shiftKey?3:1))},_zoomOut:function(t){!this._disabled&&this._map._zoom>this._map.getMinZoom()&&this._map.zoomOut(this._map.options.zoomDelta*(t.shiftKey?3:1))},_createButton:function(t,e,i,n,o){var s=Z("a",i,n);return s.innerHTML=t,s.href="#",s.title=e,s.setAttribute("role","button"),s.setAttribute("aria-label",e),Xt(s),z(s,"click",At),z(s,"click",o,this),z(s,"click",this._refocusOnMap,this),s},_updateDisabled:function(){var t=this._map,e="leaflet-disabled";H(this._zoomInButton,e),H(this._zoomOutButton,e),this._zoomInButton.setAttribute("aria-disabled","false"),this._zoomOutButton.setAttribute("aria-disabled","false"),(this._disabled||t._zoom===t.getMinZoom())&&(S(this._zoomOutButton,e),this._zoomOutButton.setAttribute("aria-disabled","true")),(this._disabled||t._zoom===t.getMaxZoom())&&(S(this._zoomInButton,e),this._zoomInButton.setAttribute("aria-disabled","true"))}});O.mergeOptions({zoomControl:!0}),O.addInitHook(function(){this.options.zoomControl&&(this.zoomControl=new ri,this.addControl(this.zoomControl))});var Oo=function(t){return new ri(t)},rn=ut.extend({options:{position:"bottomleft",maxWidth:100,metric:!0,imperial:!0},onAdd:function(t){var e="leaflet-control-scale",i=Z("div",e),n=this.options;return this._addScales(n,e+"-line",i),t.on(n.updateWhenIdle?"moveend":"move",this._update,this),t.whenReady(this._update,this),i},onRemove:function(t){t.off(this.options.updateWhenIdle?"moveend":"move",this._update,this)},_addScales:function(t,e,i){t.metric&&(this._mScale=Z("div",e,i)),t.imperial&&(this._iScale=Z("div",e,i))},_update:function(){var t=this._map,e=t.getSize().y/2,i=t.distance(t.containerPointToLatLng([0,e]),t.containerPointToLatLng([this.options.maxWidth,e]));this._updateScales(i)},_updateScales:function(t){this.options.metric&&t&&this._updateMetric(t),this.options.imperial&&t&&this._updateImperial(t)},_updateMetric:function(t){var e=this._getRoundNum(t),i=e<1e3?e+" m":e/1e3+" km";this._updateScale(this._mScale,i,e/t)},_updateImperial:function(t){var e=t*3.2808399,i,n,o;e>5280?(i=e/5280,n=this._getRoundNum(i),this._updateScale(this._iScale,n+" mi",n/i)):(o=this._getRoundNum(e),this._updateScale(this._iScale,o+" ft",o/e))},_updateScale:function(t,e,i){t.style.width=Math.round(this.options.maxWidth*i)+"px",t.innerHTML=e},_getRoundNum:function(t){var e=Math.pow(10,(Math.floor(t)+"").length-1),i=t/e;return i=i>=10?10:i>=5?5:i>=3?3:i>=2?2:1,e*i}}),Zo=function(t){return new rn(t)},Io='<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>',li=ut.extend({options:{position:"bottomright",prefix:'<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">'+(w.inlineSvg?Io+" ":"")+"Leaflet</a>"},initialize:function(t){T(this,t),this._attributions={}},onAdd:function(t){t.attributionControl=this,this._container=Z("div","leaflet-control-attribution"),Xt(this._container);for(var e in t._layers)t._layers[e].getAttribution&&this.addAttribution(t._layers[e].getAttribution());return this._update(),t.on("layeradd",this._addAttribution,this),this._container},onRemove:function(t){t.off("layeradd",this._addAttribution,this)},_addAttribution:function(t){t.layer.getAttribution&&(this.addAttribution(t.layer.getAttribution()),t.layer.once("remove",function(){this.removeAttribution(t.layer.getAttribution())},this))},setPrefix:function(t){return this.options.prefix=t,this._update(),this},addAttribution:function(t){return t?(this._attributions[t]||(this._attributions[t]=0),this._attributions[t]++,this._update(),this):this},removeAttribution:function(t){return t?(this._attributions[t]&&(this._attributions[t]--,this._update()),this):this},_update:function(){if(this._map){var t=[];for(var e in this._attributions)this._attributions[e]&&t.push(e);var i=[];this.options.prefix&&i.push(this.options.prefix),t.length&&i.push(t.join(", ")),this._container.innerHTML=i.join(' <span aria-hidden="true">|</span> ')}}});O.mergeOptions({attributionControl:!0}),O.addInitHook(function(){this.options.attributionControl&&new li().addTo(this)});var Bo=function(t){return new li(t)};ut.Layers=an,ut.Zoom=ri,ut.Scale=rn,ut.Attribution=li,Qt.layers=Ao,Qt.zoom=Oo,Qt.scale=Zo,Qt.attribution=Bo;var mt=vt.extend({initialize:function(t){this._map=t},enable:function(){return this._enabled?this:(this._enabled=!0,this.addHooks(),this)},disable:function(){return this._enabled?(this._enabled=!1,this.removeHooks(),this):this},enabled:function(){return!!this._enabled}});mt.addTo=function(t,e){return t.addHandler(e,this),this};var $o={Events:nt},ln=w.touch?"touchstart mousedown":"mousedown",Tt=qt.extend({options:{clickTolerance:3},initialize:function(t,e,i,n){T(this,n),this._element=t,this._dragStartTarget=e||t,this._preventOutline=i},enable:function(){this._enabled||(z(this._dragStartTarget,ln,this._onDown,this),this._enabled=!0)},disable:function(){this._enabled&&(Tt._dragging===this&&this.finishDrag(!0),$(this._dragStartTarget,ln,this._onDown,this),this._enabled=!1,this._moved=!1)},_onDown:function(t){if(this._enabled&&(this._moved=!1,!Ve(this._element,"leaflet-zoom-anim"))){if(t.touches&&t.touches.length!==1){Tt._dragging===this&&this.finishDrag();return}if(!(Tt._dragging||t.shiftKey||t.which!==1&&t.button!==1&&!t.touches)&&(Tt._dragging=this,this._preventOutline&&ti(this._element),Je(),Kt(),!this._moving)){this.fire("down");var e=t.touches?t.touches[0]:t,i=Qi(this._element);this._startPoint=new M(e.clientX,e.clientY),this._startPos=Ct(this._element),this._parentScale=ei(i);var n=t.type==="mousedown";z(document,n?"mousemove":"touchmove",this._onMove,this),z(document,n?"mouseup":"touchend touchcancel",this._onUp,this)}}},_onMove:function(t){if(this._enabled){if(t.touches&&t.touches.length>1){this._moved=!0;return}var e=t.touches&&t.touches.length===1?t.touches[0]:t,i=new M(e.clientX,e.clientY)._subtract(this._startPoint);!i.x&&!i.y||Math.abs(i.x)+Math.abs(i.y)<this.options.clickTolerance||(i.x/=this._parentScale.x,i.y/=this._parentScale.y,U(t),this._moved||(this.fire("dragstart"),this._moved=!0,S(document.body,"leaflet-dragging"),this._lastTarget=t.target||t.srcElement,window.SVGElementInstance&&this._lastTarget instanceof window.SVGElementInstance&&(this._lastTarget=this._lastTarget.correspondingUseElement),S(this._lastTarget,"leaflet-drag-target")),this._newPos=this._startPos.add(i),this._moving=!0,this._lastEvent=t,this._updatePosition())}},_updatePosition:function(){var t={originalEvent:this._lastEvent};this.fire("predrag",t),W(this._element,this._newPos),this.fire("drag",t)},_onUp:function(){this._enabled&&this.finishDrag()},finishDrag:function(t){H(document.body,"leaflet-dragging"),this._lastTarget&&(H(this._lastTarget,"leaflet-drag-target"),this._lastTarget=null),$(document,"mousemove touchmove",this._onMove,this),$(document,"mouseup touchend touchcancel",this._onUp,this),Xe(),Yt();var e=this._moved&&this._moving;this._moving=!1,Tt._dragging=!1,e&&this.fire("dragend",{noInertia:t,distance:this._newPos.distanceTo(this._startPos)})}});function hn(t,e,i){var n,o=[1,4,2,8],s,l,u,f,m,y,P,C;for(s=0,y=t.length;s<y;s++)t[s]._code=Ot(t[s],e);for(u=0;u<4;u++){for(P=o[u],n=[],s=0,y=t.length,l=y-1;s<y;l=s++)f=t[s],m=t[l],f._code&P?m._code&P||(C=pe(m,f,P,e,i),C._code=Ot(C,e),n.push(C)):(m._code&P&&(C=pe(m,f,P,e,i),C._code=Ot(C,e),n.push(C)),n.push(f));t=n}return t}function un(t,e){var i,n,o,s,l,u,f,m,y;if(!t||t.length===0)throw new Error("latlngs not passed");at(t)||(console.warn("latlngs are not flat! Only the first ring will be used"),t=t[0]);var P=A([0,0]),C=F(t),J=C.getNorthWest().distanceTo(C.getSouthWest())*C.getNorthEast().distanceTo(C.getNorthWest());J<1700&&(P=hi(t));var j=t.length,rt=[];for(i=0;i<j;i++){var it=A(t[i]);rt.push(e.project(A([it.lat-P.lat,it.lng-P.lng])))}for(u=f=m=0,i=0,n=j-1;i<j;n=i++)o=rt[i],s=rt[n],l=o.y*s.x-s.y*o.x,f+=(o.x+s.x)*l,m+=(o.y+s.y)*l,u+=l*3;u===0?y=rt[0]:y=[f/u,m/u];var Wt=e.unproject(k(y));return A([Wt.lat+P.lat,Wt.lng+P.lng])}function hi(t){for(var e=0,i=0,n=0,o=0;o<t.length;o++){var s=A(t[o]);e+=s.lat,i+=s.lng,n++}return A([e/n,i/n])}var Ro={__proto__:null,clipPolygon:hn,polygonCenter:un,centroid:hi};function cn(t,e){if(!e||!t.length)return t.slice();var i=e*e;return t=Ho(t,i),t=Do(t,i),t}function dn(t,e,i){return Math.sqrt(te(t,e,i,!0))}function No(t,e,i){return te(t,e,i)}function Do(t,e){var i=t.length,n=typeof Uint8Array<"u"?Uint8Array:Array,o=new n(i);o[0]=o[i-1]=1,ui(t,o,e,0,i-1);var s,l=[];for(s=0;s<i;s++)o[s]&&l.push(t[s]);return l}function ui(t,e,i,n,o){var s=0,l,u,f;for(u=n+1;u<=o-1;u++)f=te(t[u],t[n],t[o],!0),f>s&&(l=u,s=f);s>i&&(e[l]=1,ui(t,e,i,n,l),ui(t,e,i,l,o))}function Ho(t,e){for(var i=[t[0]],n=1,o=0,s=t.length;n<s;n++)Fo(t[n],t[o])>e&&(i.push(t[n]),o=n);return o<s-1&&i.push(t[s-1]),i}var fn;function pn(t,e,i,n,o){var s=n?fn:Ot(t,i),l=Ot(e,i),u,f,m;for(fn=l;;){if(!(s|l))return[t,e];if(s&l)return!1;u=s||l,f=pe(t,e,u,i,o),m=Ot(f,i),u===s?(t=f,s=m):(e=f,l=m)}}function pe(t,e,i,n,o){var s=e.x-t.x,l=e.y-t.y,u=n.min,f=n.max,m,y;return i&8?(m=t.x+s*(f.y-t.y)/l,y=f.y):i&4?(m=t.x+s*(u.y-t.y)/l,y=u.y):i&2?(m=f.x,y=t.y+l*(f.x-t.x)/s):i&1&&(m=u.x,y=t.y+l*(u.x-t.x)/s),new M(m,y,o)}function Ot(t,e){var i=0;return t.x<e.min.x?i|=1:t.x>e.max.x&&(i|=2),t.y<e.min.y?i|=4:t.y>e.max.y&&(i|=8),i}function Fo(t,e){var i=e.x-t.x,n=e.y-t.y;return i*i+n*n}function te(t,e,i,n){var o=e.x,s=e.y,l=i.x-o,u=i.y-s,f=l*l+u*u,m;return f>0&&(m=((t.x-o)*l+(t.y-s)*u)/f,m>1?(o=i.x,s=i.y):m>0&&(o+=l*m,s+=u*m)),l=t.x-o,u=t.y-s,n?l*l+u*u:new M(o,s)}function at(t){return!ht(t[0])||typeof t[0][0]!="object"&&typeof t[0][0]<"u"}function mn(t){return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."),at(t)}function _n(t,e){var i,n,o,s,l,u,f,m;if(!t||t.length===0)throw new Error("latlngs not passed");at(t)||(console.warn("latlngs are not flat! Only the first ring will be used"),t=t[0]);var y=A([0,0]),P=F(t),C=P.getNorthWest().distanceTo(P.getSouthWest())*P.getNorthEast().distanceTo(P.getNorthWest());C<1700&&(y=hi(t));var J=t.length,j=[];for(i=0;i<J;i++){var rt=A(t[i]);j.push(e.project(A([rt.lat-y.lat,rt.lng-y.lng])))}for(i=0,n=0;i<J-1;i++)n+=j[i].distanceTo(j[i+1])/2;if(n===0)m=j[0];else for(i=0,s=0;i<J-1;i++)if(l=j[i],u=j[i+1],o=l.distanceTo(u),s+=o,s>n){f=(s-n)/o,m=[u.x-f*(u.x-l.x),u.y-f*(u.y-l.y)];break}var it=e.unproject(k(m));return A([it.lat+y.lat,it.lng+y.lng])}var Wo={__proto__:null,simplify:cn,pointToSegmentDistance:dn,closestPointOnSegment:No,clipSegment:pn,_getEdgeIntersection:pe,_getBitCode:Ot,_sqClosestPointOnSegment:te,isFlat:at,_flat:mn,polylineCenter:_n},ci={project:function(t){return new M(t.lng,t.lat)},unproject:function(t){return new B(t.y,t.x)},bounds:new N([-180,-90],[180,90])},di={R:6378137,R_MINOR:6356752314245179e-9,bounds:new N([-2003750834279e-5,-1549657073972e-5],[2003750834279e-5,1876465623138e-5]),project:function(t){var e=Math.PI/180,i=this.R,n=t.lat*e,o=this.R_MINOR/i,s=Math.sqrt(1-o*o),l=s*Math.sin(n),u=Math.tan(Math.PI/4-n/2)/Math.pow((1-l)/(1+l),s/2);return n=-i*Math.log(Math.max(u,1e-10)),new M(t.lng*e*i,n)},unproject:function(t){for(var e=180/Math.PI,i=this.R,n=this.R_MINOR/i,o=Math.sqrt(1-n*n),s=Math.exp(-t.y/i),l=Math.PI/2-2*Math.atan(s),u=0,f=.1,m;u<15&&Math.abs(f)>1e-7;u++)m=o*Math.sin(l),m=Math.pow((1-m)/(1+m),o/2),f=Math.PI/2-2*Math.atan(s*m)-l,l+=f;return new B(l*e,t.x*e/i)}},qo={__proto__:null,LonLat:ci,Mercator:di,SphericalMercator:Re},jo=a({},kt,{code:"EPSG:3395",projection:di,transformation:(function(){var t=.5/(Math.PI*di.R);return jt(t,.5,-t,.5)})()}),gn=a({},kt,{code:"EPSG:4326",projection:ci,transformation:jt(1/180,1,-1/180,.5)}),Uo=a({},yt,{projection:ci,transformation:jt(1,0,-1,0),scale:function(t){return Math.pow(2,t)},zoom:function(t){return Math.log(t)/Math.LN2},distance:function(t,e){var i=e.lng-t.lng,n=e.lat-t.lat;return Math.sqrt(i*i+n*n)},infinite:!0});yt.Earth=kt,yt.EPSG3395=jo,yt.EPSG3857=De,yt.EPSG900913=Jn,yt.EPSG4326=gn,yt.Simple=Uo;var ct=qt.extend({options:{pane:"overlayPane",attribution:null,bubblingMouseEvents:!0},addTo:function(t){return t.addLayer(this),this},remove:function(){return this.removeFrom(this._map||this._mapToAdd)},removeFrom:function(t){return t&&t.removeLayer(this),this},getPane:function(t){return this._map.getPane(t?this.options[t]||t:this.options.pane)},addInteractiveTarget:function(t){return this._map._targets[p(t)]=this,this},removeInteractiveTarget:function(t){return delete this._map._targets[p(t)],this},getAttribution:function(){return this.options.attribution},_layerAdd:function(t){var e=t.target;if(e.hasLayer(this)){if(this._map=e,this._zoomAnimated=e._zoomAnimated,this.getEvents){var i=this.getEvents();e.on(i,this),this.once("remove",function(){e.off(i,this)},this)}this.onAdd(e),this.fire("add"),e.fire("layeradd",{layer:this})}}});O.include({addLayer:function(t){if(!t._layerAdd)throw new Error("The provided object is not a Layer.");var e=p(t);return this._layers[e]?this:(this._layers[e]=t,t._mapToAdd=this,t.beforeAdd&&t.beforeAdd(this),this.whenReady(t._layerAdd,t),this)},removeLayer:function(t){var e=p(t);return this._layers[e]?(this._loaded&&t.onRemove(this),delete this._layers[e],this._loaded&&(this.fire("layerremove",{layer:t}),t.fire("remove")),t._map=t._mapToAdd=null,this):this},hasLayer:function(t){return p(t)in this._layers},eachLayer:function(t,e){for(var i in this._layers)t.call(e,this._layers[i]);return this},_addLayers:function(t){t=t?ht(t)?t:[t]:[];for(var e=0,i=t.length;e<i;e++)this.addLayer(t[e])},_addZoomLimit:function(t){(!isNaN(t.options.maxZoom)||!isNaN(t.options.minZoom))&&(this._zoomBoundLayers[p(t)]=t,this._updateZoomLevels())},_removeZoomLimit:function(t){var e=p(t);this._zoomBoundLayers[e]&&(delete this._zoomBoundLayers[e],this._updateZoomLevels())},_updateZoomLevels:function(){var t=1/0,e=-1/0,i=this._getZoomSpan();for(var n in this._zoomBoundLayers){var o=this._zoomBoundLayers[n].options;t=o.minZoom===void 0?t:Math.min(t,o.minZoom),e=o.maxZoom===void 0?e:Math.max(e,o.maxZoom)}this._layersMaxZoom=e===-1/0?void 0:e,this._layersMinZoom=t===1/0?void 0:t,i!==this._getZoomSpan()&&this.fire("zoomlevelschange"),this.options.maxZoom===void 0&&this._layersMaxZoom&&this.getZoom()>this._layersMaxZoom&&this.setZoom(this._layersMaxZoom),this.options.minZoom===void 0&&this._layersMinZoom&&this.getZoom()<this._layersMinZoom&&this.setZoom(this._layersMinZoom)}});var Rt=ct.extend({initialize:function(t,e){T(this,e),this._layers={};var i,n;if(t)for(i=0,n=t.length;i<n;i++)this.addLayer(t[i])},addLayer:function(t){var e=this.getLayerId(t);return this._layers[e]=t,this._map&&this._map.addLayer(t),this},removeLayer:function(t){var e=t in this._layers?t:this.getLayerId(t);return this._map&&this._layers[e]&&this._map.removeLayer(this._layers[e]),delete this._layers[e],this},hasLayer:function(t){var e=typeof t=="number"?t:this.getLayerId(t);return e in this._layers},clearLayers:function(){return this.eachLayer(this.removeLayer,this)},invoke:function(t){var e=Array.prototype.slice.call(arguments,1),i,n;for(i in this._layers)n=this._layers[i],n[t]&&n[t].apply(n,e);return this},onAdd:function(t){this.eachLayer(t.addLayer,t)},onRemove:function(t){this.eachLayer(t.removeLayer,t)},eachLayer:function(t,e){for(var i in this._layers)t.call(e,this._layers[i]);return this},getLayer:function(t){return this._layers[t]},getLayers:function(){var t=[];return this.eachLayer(t.push,t),t},setZIndex:function(t){return this.invoke("setZIndex",t)},getLayerId:function(t){return p(t)}}),Go=function(t,e){return new Rt(t,e)},xt=Rt.extend({addLayer:function(t){return this.hasLayer(t)?this:(t.addEventParent(this),Rt.prototype.addLayer.call(this,t),this.fire("layeradd",{layer:t}))},removeLayer:function(t){return this.hasLayer(t)?(t in this._layers&&(t=this._layers[t]),t.removeEventParent(this),Rt.prototype.removeLayer.call(this,t),this.fire("layerremove",{layer:t})):this},setStyle:function(t){return this.invoke("setStyle",t)},bringToFront:function(){return this.invoke("bringToFront")},bringToBack:function(){return this.invoke("bringToBack")},getBounds:function(){var t=new et;for(var e in this._layers){var i=this._layers[e];t.extend(i.getBounds?i.getBounds():i.getLatLng())}return t}}),Vo=function(t,e){return new xt(t,e)},Nt=vt.extend({options:{popupAnchor:[0,0],tooltipAnchor:[0,0],crossOrigin:!1},initialize:function(t){T(this,t)},createIcon:function(t){return this._createIcon("icon",t)},createShadow:function(t){return this._createIcon("shadow",t)},_createIcon:function(t,e){var i=this._getIconUrl(t);if(!i){if(t==="icon")throw new Error("iconUrl not set in Icon options (see the docs).");return null}var n=this._createImg(i,e&&e.tagName==="IMG"?e:null);return this._setIconStyles(n,t),(this.options.crossOrigin||this.options.crossOrigin==="")&&(n.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),n},_setIconStyles:function(t,e){var i=this.options,n=i[e+"Size"];typeof n=="number"&&(n=[n,n]);var o=k(n),s=k(e==="shadow"&&i.shadowAnchor||i.iconAnchor||o&&o.divideBy(2,!0));t.className="leaflet-marker-"+e+" "+(i.className||""),s&&(t.style.marginLeft=-s.x+"px",t.style.marginTop=-s.y+"px"),o&&(t.style.width=o.x+"px",t.style.height=o.y+"px")},_createImg:function(t,e){return e=e||document.createElement("img"),e.src=t,e},_getIconUrl:function(t){return w.retina&&this.options[t+"RetinaUrl"]||this.options[t+"Url"]}});function Ko(t){return new Nt(t)}var ee=Nt.extend({options:{iconUrl:"marker-icon.png",iconRetinaUrl:"marker-icon-2x.png",shadowUrl:"marker-shadow.png",iconSize:[25,41],iconAnchor:[12,41],popupAnchor:[1,-34],tooltipAnchor:[16,-28],shadowSize:[41,41]},_getIconUrl:function(t){return typeof ee.imagePath!="string"&&(ee.imagePath=this._detectIconPath()),(this.options.imagePath||ee.imagePath)+Nt.prototype._getIconUrl.call(this,t)},_stripUrl:function(t){var e=function(i,n,o){var s=n.exec(i);return s&&s[o]};return t=e(t,/^url\((['"])?(.+)\1\)$/,2),t&&e(t,/^(.*)marker-icon\.png$/,1)},_detectIconPath:function(){var t=Z("div","leaflet-default-icon-path",document.body),e=Vt(t,"background-image")||Vt(t,"backgroundImage");if(document.body.removeChild(t),e=this._stripUrl(e),e)return e;var i=document.querySelector('link[href$="leaflet.css"]');return i?i.href.substring(0,i.href.length-11-1):""}}),vn=mt.extend({initialize:function(t){this._marker=t},addHooks:function(){var t=this._marker._icon;this._draggable||(this._draggable=new Tt(t,t,!0)),this._draggable.on({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).enable(),S(t,"leaflet-marker-draggable")},removeHooks:function(){this._draggable.off({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).disable(),this._marker._icon&&H(this._marker._icon,"leaflet-marker-draggable")},moved:function(){return this._draggable&&this._draggable._moved},_adjustPan:function(t){var e=this._marker,i=e._map,n=this._marker.options.autoPanSpeed,o=this._marker.options.autoPanPadding,s=Ct(e._icon),l=i.getPixelBounds(),u=i.getPixelOrigin(),f=tt(l.min._subtract(u).add(o),l.max._subtract(u).subtract(o));if(!f.contains(s)){var m=k((Math.max(f.max.x,s.x)-f.max.x)/(l.max.x-f.max.x)-(Math.min(f.min.x,s.x)-f.min.x)/(l.min.x-f.min.x),(Math.max(f.max.y,s.y)-f.max.y)/(l.max.y-f.max.y)-(Math.min(f.min.y,s.y)-f.min.y)/(l.min.y-f.min.y)).multiplyBy(n);i.panBy(m,{animate:!1}),this._draggable._newPos._add(m),this._draggable._startPos._add(m),W(e._icon,this._draggable._newPos),this._onDrag(t),this._panRequest=Q(this._adjustPan.bind(this,t))}},_onDragStart:function(){this._oldLatLng=this._marker.getLatLng(),this._marker.closePopup&&this._marker.closePopup(),this._marker.fire("movestart").fire("dragstart")},_onPreDrag:function(t){this._marker.options.autoPan&&(ot(this._panRequest),this._panRequest=Q(this._adjustPan.bind(this,t)))},_onDrag:function(t){var e=this._marker,i=e._shadow,n=Ct(e._icon),o=e._map.layerPointToLatLng(n);i&&W(i,n),e._latlng=o,t.latlng=o,t.oldLatLng=this._oldLatLng,e.fire("move",t).fire("drag",t)},_onDragEnd:function(t){ot(this._panRequest),delete this._oldLatLng,this._marker.fire("moveend").fire("dragend",t)}}),me=ct.extend({options:{icon:new ee,interactive:!0,keyboard:!0,title:"",alt:"Marker",zIndexOffset:0,opacity:1,riseOnHover:!1,riseOffset:250,pane:"markerPane",shadowPane:"shadowPane",bubblingMouseEvents:!1,autoPanOnFocus:!0,draggable:!1,autoPan:!1,autoPanPadding:[50,50],autoPanSpeed:10},initialize:function(t,e){T(this,e),this._latlng=A(t)},onAdd:function(t){this._zoomAnimated=this._zoomAnimated&&t.options.markerZoomAnimation,this._zoomAnimated&&t.on("zoomanim",this._animateZoom,this),this._initIcon(),this.update()},onRemove:function(t){this.dragging&&this.dragging.enabled()&&(this.options.draggable=!0,this.dragging.removeHooks()),delete this.dragging,this._zoomAnimated&&t.off("zoomanim",this._animateZoom,this),this._removeIcon(),this._removeShadow()},getEvents:function(){return{zoom:this.update,viewreset:this.update}},getLatLng:function(){return this._latlng},setLatLng:function(t){var e=this._latlng;return this._latlng=A(t),this.update(),this.fire("move",{oldLatLng:e,latlng:this._latlng})},setZIndexOffset:function(t){return this.options.zIndexOffset=t,this.update()},getIcon:function(){return this.options.icon},setIcon:function(t){return this.options.icon=t,this._map&&(this._initIcon(),this.update()),this._popup&&this.bindPopup(this._popup,this._popup.options),this},getElement:function(){return this._icon},update:function(){if(this._icon&&this._map){var t=this._map.latLngToLayerPoint(this._latlng).round();this._setPos(t)}return this},_initIcon:function(){var t=this.options,e="leaflet-zoom-"+(this._zoomAnimated?"animated":"hide"),i=t.icon.createIcon(this._icon),n=!1;i!==this._icon&&(this._icon&&this._removeIcon(),n=!0,t.title&&(i.title=t.title),i.tagName==="IMG"&&(i.alt=t.alt||"")),S(i,e),t.keyboard&&(i.tabIndex="0",i.setAttribute("role","button")),this._icon=i,t.riseOnHover&&this.on({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&z(i,"focus",this._panOnFocus,this);var o=t.icon.createShadow(this._shadow),s=!1;o!==this._shadow&&(this._removeShadow(),s=!0),o&&(S(o,e),o.alt=""),this._shadow=o,t.opacity<1&&this._updateOpacity(),n&&this.getPane().appendChild(this._icon),this._initInteraction(),o&&s&&this.getPane(t.shadowPane).appendChild(this._shadow)},_removeIcon:function(){this.options.riseOnHover&&this.off({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&$(this._icon,"focus",this._panOnFocus,this),D(this._icon),this.removeInteractiveTarget(this._icon),this._icon=null},_removeShadow:function(){this._shadow&&D(this._shadow),this._shadow=null},_setPos:function(t){this._icon&&W(this._icon,t),this._shadow&&W(this._shadow,t),this._zIndex=t.y+this.options.zIndexOffset,this._resetZIndex()},_updateZIndex:function(t){this._icon&&(this._icon.style.zIndex=this._zIndex+t)},_animateZoom:function(t){var e=this._map._latLngToNewLayerPoint(this._latlng,t.zoom,t.center).round();this._setPos(e)},_initInteraction:function(){if(this.options.interactive&&(S(this._icon,"leaflet-interactive"),this.addInteractiveTarget(this._icon),vn)){var t=this.options.draggable;this.dragging&&(t=this.dragging.enabled(),this.dragging.disable()),this.dragging=new vn(this),t&&this.dragging.enable()}},setOpacity:function(t){return this.options.opacity=t,this._map&&this._updateOpacity(),this},_updateOpacity:function(){var t=this.options.opacity;this._icon&&st(this._icon,t),this._shadow&&st(this._shadow,t)},_bringToFront:function(){this._updateZIndex(this.options.riseOffset)},_resetZIndex:function(){this._updateZIndex(0)},_panOnFocus:function(){var t=this._map;if(t){var e=this.options.icon.options,i=e.iconSize?k(e.iconSize):k(0,0),n=e.iconAnchor?k(e.iconAnchor):k(0,0);t.panInside(this._latlng,{paddingTopLeft:n,paddingBottomRight:i.subtract(n)})}},_getPopupAnchor:function(){return this.options.icon.options.popupAnchor},_getTooltipAnchor:function(){return this.options.icon.options.tooltipAnchor}});function Yo(t,e){return new me(t,e)}var Mt=ct.extend({options:{stroke:!0,color:"#3388ff",weight:3,opacity:1,lineCap:"round",lineJoin:"round",dashArray:null,dashOffset:null,fill:!1,fillColor:null,fillOpacity:.2,fillRule:"evenodd",interactive:!0,bubblingMouseEvents:!0},beforeAdd:function(t){this._renderer=t.getRenderer(this)},onAdd:function(){this._renderer._initPath(this),this._reset(),this._renderer._addPath(this)},onRemove:function(){this._renderer._removePath(this)},redraw:function(){return this._map&&this._renderer._updatePath(this),this},setStyle:function(t){return T(this,t),this._renderer&&(this._renderer._updateStyle(this),this.options.stroke&&t&&Object.prototype.hasOwnProperty.call(t,"weight")&&this._updateBounds()),this},bringToFront:function(){return this._renderer&&this._renderer._bringToFront(this),this},bringToBack:function(){return this._renderer&&this._renderer._bringToBack(this),this},getElement:function(){return this._path},_reset:function(){this._project(),this._update()},_clickTolerance:function(){return(this.options.stroke?this.options.weight/2:0)+(this._renderer.options.tolerance||0)}}),_e=Mt.extend({options:{fill:!0,radius:10},initialize:function(t,e){T(this,e),this._latlng=A(t),this._radius=this.options.radius},setLatLng:function(t){var e=this._latlng;return this._latlng=A(t),this.redraw(),this.fire("move",{oldLatLng:e,latlng:this._latlng})},getLatLng:function(){return this._latlng},setRadius:function(t){return this.options.radius=this._radius=t,this.redraw()},getRadius:function(){return this._radius},setStyle:function(t){var e=t&&t.radius||this._radius;return Mt.prototype.setStyle.call(this,t),this.setRadius(e),this},_project:function(){this._point=this._map.latLngToLayerPoint(this._latlng),this._updateBounds()},_updateBounds:function(){var t=this._radius,e=this._radiusY||t,i=this._clickTolerance(),n=[t+i,e+i];this._pxBounds=new N(this._point.subtract(n),this._point.add(n))},_update:function(){this._map&&this._updatePath()},_updatePath:function(){this._renderer._updateCircle(this)},_empty:function(){return this._radius&&!this._renderer._bounds.intersects(this._pxBounds)},_containsPoint:function(t){return t.distanceTo(this._point)<=this._radius+this._clickTolerance()}});function Jo(t,e){return new _e(t,e)}var fi=_e.extend({initialize:function(t,e,i){if(typeof e=="number"&&(e=a({},i,{radius:e})),T(this,e),this._latlng=A(t),isNaN(this.options.radius))throw new Error("Circle radius cannot be NaN");this._mRadius=this.options.radius},setRadius:function(t){return this._mRadius=t,this.redraw()},getRadius:function(){return this._mRadius},getBounds:function(){var t=[this._radius,this._radiusY||this._radius];return new et(this._map.layerPointToLatLng(this._point.subtract(t)),this._map.layerPointToLatLng(this._point.add(t)))},setStyle:Mt.prototype.setStyle,_project:function(){var t=this._latlng.lng,e=this._latlng.lat,i=this._map,n=i.options.crs;if(n.distance===kt.distance){var o=Math.PI/180,s=this._mRadius/kt.R/o,l=i.project([e+s,t]),u=i.project([e-s,t]),f=l.add(u).divideBy(2),m=i.unproject(f).lat,y=Math.acos((Math.cos(s*o)-Math.sin(e*o)*Math.sin(m*o))/(Math.cos(e*o)*Math.cos(m*o)))/o;(isNaN(y)||y===0)&&(y=s/Math.cos(Math.PI/180*e)),this._point=f.subtract(i.getPixelOrigin()),this._radius=isNaN(y)?0:f.x-i.project([m,t-y]).x,this._radiusY=f.y-l.y}else{var P=n.unproject(n.project(this._latlng).subtract([this._mRadius,0]));this._point=i.latLngToLayerPoint(this._latlng),this._radius=this._point.x-i.latLngToLayerPoint(P).x}this._updateBounds()}});function Xo(t,e,i){return new fi(t,e,i)}var bt=Mt.extend({options:{smoothFactor:1,noClip:!1},initialize:function(t,e){T(this,e),this._setLatLngs(t)},getLatLngs:function(){return this._latlngs},setLatLngs:function(t){return this._setLatLngs(t),this.redraw()},isEmpty:function(){return!this._latlngs.length},closestLayerPoint:function(t){for(var e=1/0,i=null,n=te,o,s,l=0,u=this._parts.length;l<u;l++)for(var f=this._parts[l],m=1,y=f.length;m<y;m++){o=f[m-1],s=f[m];var P=n(t,o,s,!0);P<e&&(e=P,i=n(t,o,s))}return i&&(i.distance=Math.sqrt(e)),i},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return _n(this._defaultShape(),this._map.options.crs)},getBounds:function(){return this._bounds},addLatLng:function(t,e){return e=e||this._defaultShape(),t=A(t),e.push(t),this._bounds.extend(t),this.redraw()},_setLatLngs:function(t){this._bounds=new et,this._latlngs=this._convertLatLngs(t)},_defaultShape:function(){return at(this._latlngs)?this._latlngs:this._latlngs[0]},_convertLatLngs:function(t){for(var e=[],i=at(t),n=0,o=t.length;n<o;n++)i?(e[n]=A(t[n]),this._bounds.extend(e[n])):e[n]=this._convertLatLngs(t[n]);return e},_project:function(){var t=new N;this._rings=[],this._projectLatlngs(this._latlngs,this._rings,t),this._bounds.isValid()&&t.isValid()&&(this._rawPxBounds=t,this._updateBounds())},_updateBounds:function(){var t=this._clickTolerance(),e=new M(t,t);this._rawPxBounds&&(this._pxBounds=new N([this._rawPxBounds.min.subtract(e),this._rawPxBounds.max.add(e)]))},_projectLatlngs:function(t,e,i){var n=t[0]instanceof B,o=t.length,s,l;if(n){for(l=[],s=0;s<o;s++)l[s]=this._map.latLngToLayerPoint(t[s]),i.extend(l[s]);e.push(l)}else for(s=0;s<o;s++)this._projectLatlngs(t[s],e,i)},_clipPoints:function(){var t=this._renderer._bounds;if(this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(t))){if(this.options.noClip){this._parts=this._rings;return}var e=this._parts,i,n,o,s,l,u,f;for(i=0,o=0,s=this._rings.length;i<s;i++)for(f=this._rings[i],n=0,l=f.length;n<l-1;n++)u=pn(f[n],f[n+1],t,n,!0),u&&(e[o]=e[o]||[],e[o].push(u[0]),(u[1]!==f[n+1]||n===l-2)&&(e[o].push(u[1]),o++))}},_simplifyPoints:function(){for(var t=this._parts,e=this.options.smoothFactor,i=0,n=t.length;i<n;i++)t[i]=cn(t[i],e)},_update:function(){this._map&&(this._clipPoints(),this._simplifyPoints(),this._updatePath())},_updatePath:function(){this._renderer._updatePoly(this)},_containsPoint:function(t,e){var i,n,o,s,l,u,f=this._clickTolerance();if(!this._pxBounds||!this._pxBounds.contains(t))return!1;for(i=0,s=this._parts.length;i<s;i++)for(u=this._parts[i],n=0,l=u.length,o=l-1;n<l;o=n++)if(!(!e&&n===0)&&dn(t,u[o],u[n])<=f)return!0;return!1}});function Qo(t,e){return new bt(t,e)}bt._flat=mn;var Dt=bt.extend({options:{fill:!0},isEmpty:function(){return!this._latlngs.length||!this._latlngs[0].length},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return un(this._defaultShape(),this._map.options.crs)},_convertLatLngs:function(t){var e=bt.prototype._convertLatLngs.call(this,t),i=e.length;return i>=2&&e[0]instanceof B&&e[0].equals(e[i-1])&&e.pop(),e},_setLatLngs:function(t){bt.prototype._setLatLngs.call(this,t),at(this._latlngs)&&(this._latlngs=[this._latlngs])},_defaultShape:function(){return at(this._latlngs[0])?this._latlngs[0]:this._latlngs[0][0]},_clipPoints:function(){var t=this._renderer._bounds,e=this.options.weight,i=new M(e,e);if(t=new N(t.min.subtract(i),t.max.add(i)),this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(t))){if(this.options.noClip){this._parts=this._rings;return}for(var n=0,o=this._rings.length,s;n<o;n++)s=hn(this._rings[n],t,!0),s.length&&this._parts.push(s)}},_updatePath:function(){this._renderer._updatePoly(this,!0)},_containsPoint:function(t){var e=!1,i,n,o,s,l,u,f,m;if(!this._pxBounds||!this._pxBounds.contains(t))return!1;for(s=0,f=this._parts.length;s<f;s++)for(i=this._parts[s],l=0,m=i.length,u=m-1;l<m;u=l++)n=i[l],o=i[u],n.y>t.y!=o.y>t.y&&t.x<(o.x-n.x)*(t.y-n.y)/(o.y-n.y)+n.x&&(e=!e);return e||bt.prototype._containsPoint.call(this,t,!0)}});function ts(t,e){return new Dt(t,e)}var wt=xt.extend({initialize:function(t,e){T(this,e),this._layers={},t&&this.addData(t)},addData:function(t){var e=ht(t)?t:t.features,i,n,o;if(e){for(i=0,n=e.length;i<n;i++)o=e[i],(o.geometries||o.geometry||o.features||o.coordinates)&&this.addData(o);return this}var s=this.options;if(s.filter&&!s.filter(t))return this;var l=ge(t,s);return l?(l.feature=xe(t),l.defaultOptions=l.options,this.resetStyle(l),s.onEachFeature&&s.onEachFeature(t,l),this.addLayer(l)):this},resetStyle:function(t){return t===void 0?this.eachLayer(this.resetStyle,this):(t.options=a({},t.defaultOptions),this._setLayerStyle(t,this.options.style),this)},setStyle:function(t){return this.eachLayer(function(e){this._setLayerStyle(e,t)},this)},_setLayerStyle:function(t,e){t.setStyle&&(typeof e=="function"&&(e=e(t.feature)),t.setStyle(e))}});function ge(t,e){var i=t.type==="Feature"?t.geometry:t,n=i?i.coordinates:null,o=[],s=e&&e.pointToLayer,l=e&&e.coordsToLatLng||pi,u,f,m,y;if(!n&&!i)return null;switch(i.type){case"Point":return u=l(n),yn(s,t,u,e);case"MultiPoint":for(m=0,y=n.length;m<y;m++)u=l(n[m]),o.push(yn(s,t,u,e));return new xt(o);case"LineString":case"MultiLineString":return f=ve(n,i.type==="LineString"?0:1,l),new bt(f,e);case"Polygon":case"MultiPolygon":return f=ve(n,i.type==="Polygon"?1:2,l),new Dt(f,e);case"GeometryCollection":for(m=0,y=i.geometries.length;m<y;m++){var P=ge({geometry:i.geometries[m],type:"Feature",properties:t.properties},e);P&&o.push(P)}return new xt(o);case"FeatureCollection":for(m=0,y=i.features.length;m<y;m++){var C=ge(i.features[m],e);C&&o.push(C)}return new xt(o);default:throw new Error("Invalid GeoJSON object.")}}function yn(t,e,i,n){return t?t(e,i):new me(i,n&&n.markersInheritOptions&&n)}function pi(t){return new B(t[1],t[0],t[2])}function ve(t,e,i){for(var n=[],o=0,s=t.length,l;o<s;o++)l=e?ve(t[o],e-1,i):(i||pi)(t[o]),n.push(l);return n}function mi(t,e){return t=A(t),t.alt!==void 0?[I(t.lng,e),I(t.lat,e),I(t.alt,e)]:[I(t.lng,e),I(t.lat,e)]}function ye(t,e,i,n){for(var o=[],s=0,l=t.length;s<l;s++)o.push(e?ye(t[s],at(t[s])?0:e-1,i,n):mi(t[s],n));return!e&&i&&o.length>0&&o.push(o[0].slice()),o}function Ht(t,e){return t.feature?a({},t.feature,{geometry:e}):xe(e)}function xe(t){return t.type==="Feature"||t.type==="FeatureCollection"?t:{type:"Feature",properties:{},geometry:t}}var _i={toGeoJSON:function(t){return Ht(this,{type:"Point",coordinates:mi(this.getLatLng(),t)})}};me.include(_i),fi.include(_i),_e.include(_i),bt.include({toGeoJSON:function(t){var e=!at(this._latlngs),i=ye(this._latlngs,e?1:0,!1,t);return Ht(this,{type:(e?"Multi":"")+"LineString",coordinates:i})}}),Dt.include({toGeoJSON:function(t){var e=!at(this._latlngs),i=e&&!at(this._latlngs[0]),n=ye(this._latlngs,i?2:e?1:0,!0,t);return e||(n=[n]),Ht(this,{type:(i?"Multi":"")+"Polygon",coordinates:n})}}),Rt.include({toMultiPoint:function(t){var e=[];return this.eachLayer(function(i){e.push(i.toGeoJSON(t).geometry.coordinates)}),Ht(this,{type:"MultiPoint",coordinates:e})},toGeoJSON:function(t){var e=this.feature&&this.feature.geometry&&this.feature.geometry.type;if(e==="MultiPoint")return this.toMultiPoint(t);var i=e==="GeometryCollection",n=[];return this.eachLayer(function(o){if(o.toGeoJSON){var s=o.toGeoJSON(t);if(i)n.push(s.geometry);else{var l=xe(s);l.type==="FeatureCollection"?n.push.apply(n,l.features):n.push(l)}}}),i?Ht(this,{geometries:n,type:"GeometryCollection"}):{type:"FeatureCollection",features:n}}});function xn(t,e){return new wt(t,e)}var es=xn,be=ct.extend({options:{opacity:1,alt:"",interactive:!1,crossOrigin:!1,errorOverlayUrl:"",zIndex:1,className:""},initialize:function(t,e,i){this._url=t,this._bounds=F(e),T(this,i)},onAdd:function(){this._image||(this._initImage(),this.options.opacity<1&&this._updateOpacity()),this.options.interactive&&(S(this._image,"leaflet-interactive"),this.addInteractiveTarget(this._image)),this.getPane().appendChild(this._image),this._reset()},onRemove:function(){D(this._image),this.options.interactive&&this.removeInteractiveTarget(this._image)},setOpacity:function(t){return this.options.opacity=t,this._image&&this._updateOpacity(),this},setStyle:function(t){return t.opacity&&this.setOpacity(t.opacity),this},bringToFront:function(){return this._map&&Bt(this._image),this},bringToBack:function(){return this._map&&$t(this._image),this},setUrl:function(t){return this._url=t,this._image&&(this._image.src=t),this},setBounds:function(t){return this._bounds=F(t),this._map&&this._reset(),this},getEvents:function(){var t={zoom:this._reset,viewreset:this._reset};return this._zoomAnimated&&(t.zoomanim=this._animateZoom),t},setZIndex:function(t){return this.options.zIndex=t,this._updateZIndex(),this},getBounds:function(){return this._bounds},getElement:function(){return this._image},_initImage:function(){var t=this._url.tagName==="IMG",e=this._image=t?this._url:Z("img");if(S(e,"leaflet-image-layer"),this._zoomAnimated&&S(e,"leaflet-zoom-animated"),this.options.className&&S(e,this.options.className),e.onselectstart=_,e.onmousemove=_,e.onload=d(this.fire,this,"load"),e.onerror=d(this._overlayOnError,this,"error"),(this.options.crossOrigin||this.options.crossOrigin==="")&&(e.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),this.options.zIndex&&this._updateZIndex(),t){this._url=e.src;return}e.src=this._url,e.alt=this.options.alt},_animateZoom:function(t){var e=this._map.getZoomScale(t.zoom),i=this._map._latLngBoundsToNewLayerBounds(this._bounds,t.zoom,t.center).min;St(this._image,i,e)},_reset:function(){var t=this._image,e=new N(this._map.latLngToLayerPoint(this._bounds.getNorthWest()),this._map.latLngToLayerPoint(this._bounds.getSouthEast())),i=e.getSize();W(t,e.min),t.style.width=i.x+"px",t.style.height=i.y+"px"},_updateOpacity:function(){st(this._image,this.options.opacity)},_updateZIndex:function(){this._image&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._image.style.zIndex=this.options.zIndex)},_overlayOnError:function(){this.fire("error");var t=this.options.errorOverlayUrl;t&&this._url!==t&&(this._url=t,this._image.src=t)},getCenter:function(){return this._bounds.getCenter()}}),is=function(t,e,i){return new be(t,e,i)},bn=be.extend({options:{autoplay:!0,loop:!0,keepAspectRatio:!0,muted:!1,playsInline:!0},_initImage:function(){var t=this._url.tagName==="VIDEO",e=this._image=t?this._url:Z("video");if(S(e,"leaflet-image-layer"),this._zoomAnimated&&S(e,"leaflet-zoom-animated"),this.options.className&&S(e,this.options.className),e.onselectstart=_,e.onmousemove=_,e.onloadeddata=d(this.fire,this,"load"),t){for(var i=e.getElementsByTagName("source"),n=[],o=0;o<i.length;o++)n.push(i[o].src);this._url=i.length>0?n:[e.src];return}ht(this._url)||(this._url=[this._url]),!this.options.keepAspectRatio&&Object.prototype.hasOwnProperty.call(e.style,"objectFit")&&(e.style.objectFit="fill"),e.autoplay=!!this.options.autoplay,e.loop=!!this.options.loop,e.muted=!!this.options.muted,e.playsInline=!!this.options.playsInline;for(var s=0;s<this._url.length;s++){var l=Z("source");l.src=this._url[s],e.appendChild(l)}}});function ns(t,e,i){return new bn(t,e,i)}var wn=be.extend({_initImage:function(){var t=this._image=this._url;S(t,"leaflet-image-layer"),this._zoomAnimated&&S(t,"leaflet-zoom-animated"),this.options.className&&S(t,this.options.className),t.onselectstart=_,t.onmousemove=_}});function os(t,e,i){return new wn(t,e,i)}var _t=ct.extend({options:{interactive:!1,offset:[0,0],className:"",pane:void 0,content:""},initialize:function(t,e){t&&(t instanceof B||ht(t))?(this._latlng=A(t),T(this,e)):(T(this,t),this._source=e),this.options.content&&(this._content=this.options.content)},openOn:function(t){return t=arguments.length?t:this._source._map,t.hasLayer(this)||t.addLayer(this),this},close:function(){return this._map&&this._map.removeLayer(this),this},toggle:function(t){return this._map?this.close():(arguments.length?this._source=t:t=this._source,this._prepareOpen(),this.openOn(t._map)),this},onAdd:function(t){this._zoomAnimated=t._zoomAnimated,this._container||this._initLayout(),t._fadeAnimated&&st(this._container,0),clearTimeout(this._removeTimeout),this.getPane().appendChild(this._container),this.update(),t._fadeAnimated&&st(this._container,1),this.bringToFront(),this.options.interactive&&(S(this._container,"leaflet-interactive"),this.addInteractiveTarget(this._container))},onRemove:function(t){t._fadeAnimated?(st(this._container,0),this._removeTimeout=setTimeout(d(D,void 0,this._container),200)):D(this._container),this.options.interactive&&(H(this._container,"leaflet-interactive"),this.removeInteractiveTarget(this._container))},getLatLng:function(){return this._latlng},setLatLng:function(t){return this._latlng=A(t),this._map&&(this._updatePosition(),this._adjustPan()),this},getContent:function(){return this._content},setContent:function(t){return this._content=t,this.update(),this},getElement:function(){return this._container},update:function(){this._map&&(this._container.style.visibility="hidden",this._updateContent(),this._updateLayout(),this._updatePosition(),this._container.style.visibility="",this._adjustPan())},getEvents:function(){var t={zoom:this._updatePosition,viewreset:this._updatePosition};return this._zoomAnimated&&(t.zoomanim=this._animateZoom),t},isOpen:function(){return!!this._map&&this._map.hasLayer(this)},bringToFront:function(){return this._map&&Bt(this._container),this},bringToBack:function(){return this._map&&$t(this._container),this},_prepareOpen:function(t){var e=this._source;if(!e._map)return!1;if(e instanceof xt){e=null;var i=this._source._layers;for(var n in i)if(i[n]._map){e=i[n];break}if(!e)return!1;this._source=e}if(!t)if(e.getCenter)t=e.getCenter();else if(e.getLatLng)t=e.getLatLng();else if(e.getBounds)t=e.getBounds().getCenter();else throw new Error("Unable to get source layer LatLng.");return this.setLatLng(t),this._map&&this.update(),!0},_updateContent:function(){if(this._content){var t=this._contentNode,e=typeof this._content=="function"?this._content(this._source||this):this._content;if(typeof e=="string")t.innerHTML=e;else{for(;t.hasChildNodes();)t.removeChild(t.firstChild);t.appendChild(e)}this.fire("contentupdate")}},_updatePosition:function(){if(this._map){var t=this._map.latLngToLayerPoint(this._latlng),e=k(this.options.offset),i=this._getAnchor();this._zoomAnimated?W(this._container,t.add(i)):e=e.add(t).add(i);var n=this._containerBottom=-e.y,o=this._containerLeft=-Math.round(this._containerWidth/2)+e.x;this._container.style.bottom=n+"px",this._container.style.left=o+"px"}},_getAnchor:function(){return[0,0]}});O.include({_initOverlay:function(t,e,i,n){var o=e;return o instanceof t||(o=new t(n).setContent(e)),i&&o.setLatLng(i),o}}),ct.include({_initOverlay:function(t,e,i,n){var o=i;return o instanceof t?(T(o,n),o._source=this):(o=e&&!n?e:new t(n,this),o.setContent(i)),o}});var we=_t.extend({options:{pane:"popupPane",offset:[0,7],maxWidth:300,minWidth:50,maxHeight:null,autoPan:!0,autoPanPaddingTopLeft:null,autoPanPaddingBottomRight:null,autoPanPadding:[5,5],keepInView:!1,closeButton:!0,autoClose:!0,closeOnEscapeKey:!0,className:""},openOn:function(t){return t=arguments.length?t:this._source._map,!t.hasLayer(this)&&t._popup&&t._popup.options.autoClose&&t.removeLayer(t._popup),t._popup=this,_t.prototype.openOn.call(this,t)},onAdd:function(t){_t.prototype.onAdd.call(this,t),t.fire("popupopen",{popup:this}),this._source&&(this._source.fire("popupopen",{popup:this},!0),this._source instanceof Mt||this._source.on("preclick",Et))},onRemove:function(t){_t.prototype.onRemove.call(this,t),t.fire("popupclose",{popup:this}),this._source&&(this._source.fire("popupclose",{popup:this},!0),this._source instanceof Mt||this._source.off("preclick",Et))},getEvents:function(){var t=_t.prototype.getEvents.call(this);return(this.options.closeOnClick!==void 0?this.options.closeOnClick:this._map.options.closePopupOnClick)&&(t.preclick=this.close),this.options.keepInView&&(t.moveend=this._adjustPan),t},_initLayout:function(){var t="leaflet-popup",e=this._container=Z("div",t+" "+(this.options.className||"")+" leaflet-zoom-animated"),i=this._wrapper=Z("div",t+"-content-wrapper",e);if(this._contentNode=Z("div",t+"-content",i),Xt(e),si(this._contentNode),z(e,"contextmenu",Et),this._tipContainer=Z("div",t+"-tip-container",e),this._tip=Z("div",t+"-tip",this._tipContainer),this.options.closeButton){var n=this._closeButton=Z("a",t+"-close-button",e);n.setAttribute("role","button"),n.setAttribute("aria-label","Close popup"),n.href="#close",n.innerHTML='<span aria-hidden="true">&#215;</span>',z(n,"click",function(o){U(o),this.close()},this)}},_updateLayout:function(){var t=this._contentNode,e=t.style;e.width="",e.whiteSpace="nowrap";var i=t.offsetWidth;i=Math.min(i,this.options.maxWidth),i=Math.max(i,this.options.minWidth),e.width=i+1+"px",e.whiteSpace="",e.height="";var n=t.offsetHeight,o=this.options.maxHeight,s="leaflet-popup-scrolled";o&&n>o?(e.height=o+"px",S(t,s)):H(t,s),this._containerWidth=this._container.offsetWidth},_animateZoom:function(t){var e=this._map._latLngToNewLayerPoint(this._latlng,t.zoom,t.center),i=this._getAnchor();W(this._container,e.add(i))},_adjustPan:function(){if(this.options.autoPan){if(this._map._panAnim&&this._map._panAnim.stop(),this._autopanning){this._autopanning=!1;return}var t=this._map,e=parseInt(Vt(this._container,"marginBottom"),10)||0,i=this._container.offsetHeight+e,n=this._containerWidth,o=new M(this._containerLeft,-i-this._containerBottom);o._add(Ct(this._container));var s=t.layerPointToContainerPoint(o),l=k(this.options.autoPanPadding),u=k(this.options.autoPanPaddingTopLeft||l),f=k(this.options.autoPanPaddingBottomRight||l),m=t.getSize(),y=0,P=0;s.x+n+f.x>m.x&&(y=s.x+n-m.x+f.x),s.x-y-u.x<0&&(y=s.x-u.x),s.y+i+f.y>m.y&&(P=s.y+i-m.y+f.y),s.y-P-u.y<0&&(P=s.y-u.y),(y||P)&&(this.options.keepInView&&(this._autopanning=!0),t.fire("autopanstart").panBy([y,P]))}},_getAnchor:function(){return k(this._source&&this._source._getPopupAnchor?this._source._getPopupAnchor():[0,0])}}),ss=function(t,e){return new we(t,e)};O.mergeOptions({closePopupOnClick:!0}),O.include({openPopup:function(t,e,i){return this._initOverlay(we,t,e,i).openOn(this),this},closePopup:function(t){return t=arguments.length?t:this._popup,t&&t.close(),this}}),ct.include({bindPopup:function(t,e){return this._popup=this._initOverlay(we,this._popup,t,e),this._popupHandlersAdded||(this.on({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!0),this},unbindPopup:function(){return this._popup&&(this.off({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!1,this._popup=null),this},openPopup:function(t){return this._popup&&(this instanceof xt||(this._popup._source=this),this._popup._prepareOpen(t||this._latlng)&&this._popup.openOn(this._map)),this},closePopup:function(){return this._popup&&this._popup.close(),this},togglePopup:function(){return this._popup&&this._popup.toggle(this),this},isPopupOpen:function(){return this._popup?this._popup.isOpen():!1},setPopupContent:function(t){return this._popup&&this._popup.setContent(t),this},getPopup:function(){return this._popup},_openPopup:function(t){if(!(!this._popup||!this._map)){At(t);var e=t.layer||t.target;if(this._popup._source===e&&!(e instanceof Mt)){this._map.hasLayer(this._popup)?this.closePopup():this.openPopup(t.latlng);return}this._popup._source=e,this.openPopup(t.latlng)}},_movePopup:function(t){this._popup.setLatLng(t.latlng)},_onKeyPress:function(t){t.originalEvent.keyCode===13&&this._openPopup(t)}});var Pe=_t.extend({options:{pane:"tooltipPane",offset:[0,0],direction:"auto",permanent:!1,sticky:!1,opacity:.9},onAdd:function(t){_t.prototype.onAdd.call(this,t),this.setOpacity(this.options.opacity),t.fire("tooltipopen",{tooltip:this}),this._source&&(this.addEventParent(this._source),this._source.fire("tooltipopen",{tooltip:this},!0))},onRemove:function(t){_t.prototype.onRemove.call(this,t),t.fire("tooltipclose",{tooltip:this}),this._source&&(this.removeEventParent(this._source),this._source.fire("tooltipclose",{tooltip:this},!0))},getEvents:function(){var t=_t.prototype.getEvents.call(this);return this.options.permanent||(t.preclick=this.close),t},_initLayout:function(){var t="leaflet-tooltip",e=t+" "+(this.options.className||"")+" leaflet-zoom-"+(this._zoomAnimated?"animated":"hide");this._contentNode=this._container=Z("div",e),this._container.setAttribute("role","tooltip"),this._container.setAttribute("id","leaflet-tooltip-"+p(this))},_updateLayout:function(){},_adjustPan:function(){},_setPosition:function(t){var e,i,n=this._map,o=this._container,s=n.latLngToContainerPoint(n.getCenter()),l=n.layerPointToContainerPoint(t),u=this.options.direction,f=o.offsetWidth,m=o.offsetHeight,y=k(this.options.offset),P=this._getAnchor();u==="top"?(e=f/2,i=m):u==="bottom"?(e=f/2,i=0):u==="center"?(e=f/2,i=m/2):u==="right"?(e=0,i=m/2):u==="left"?(e=f,i=m/2):l.x<s.x?(u="right",e=0,i=m/2):(u="left",e=f+(y.x+P.x)*2,i=m/2),t=t.subtract(k(e,i,!0)).add(y).add(P),H(o,"leaflet-tooltip-right"),H(o,"leaflet-tooltip-left"),H(o,"leaflet-tooltip-top"),H(o,"leaflet-tooltip-bottom"),S(o,"leaflet-tooltip-"+u),W(o,t)},_updatePosition:function(){var t=this._map.latLngToLayerPoint(this._latlng);this._setPosition(t)},setOpacity:function(t){this.options.opacity=t,this._container&&st(this._container,t)},_animateZoom:function(t){var e=this._map._latLngToNewLayerPoint(this._latlng,t.zoom,t.center);this._setPosition(e)},_getAnchor:function(){return k(this._source&&this._source._getTooltipAnchor&&!this.options.sticky?this._source._getTooltipAnchor():[0,0])}}),as=function(t,e){return new Pe(t,e)};O.include({openTooltip:function(t,e,i){return this._initOverlay(Pe,t,e,i).openOn(this),this},closeTooltip:function(t){return t.close(),this}}),ct.include({bindTooltip:function(t,e){return this._tooltip&&this.isTooltipOpen()&&this.unbindTooltip(),this._tooltip=this._initOverlay(Pe,this._tooltip,t,e),this._initTooltipInteractions(),this._tooltip.options.permanent&&this._map&&this._map.hasLayer(this)&&this.openTooltip(),this},unbindTooltip:function(){return this._tooltip&&(this._initTooltipInteractions(!0),this.closeTooltip(),this._tooltip=null),this},_initTooltipInteractions:function(t){if(!(!t&&this._tooltipHandlersAdded)){var e=t?"off":"on",i={remove:this.closeTooltip,move:this._moveTooltip};this._tooltip.options.permanent?i.add=this._openTooltip:(i.mouseover=this._openTooltip,i.mouseout=this.closeTooltip,i.click=this._openTooltip,this._map?this._addFocusListeners():i.add=this._addFocusListeners),this._tooltip.options.sticky&&(i.mousemove=this._moveTooltip),this[e](i),this._tooltipHandlersAdded=!t}},openTooltip:function(t){return this._tooltip&&(this instanceof xt||(this._tooltip._source=this),this._tooltip._prepareOpen(t)&&(this._tooltip.openOn(this._map),this.getElement?this._setAriaDescribedByOnLayer(this):this.eachLayer&&this.eachLayer(this._setAriaDescribedByOnLayer,this))),this},closeTooltip:function(){if(this._tooltip)return this._tooltip.close()},toggleTooltip:function(){return this._tooltip&&this._tooltip.toggle(this),this},isTooltipOpen:function(){return this._tooltip.isOpen()},setTooltipContent:function(t){return this._tooltip&&this._tooltip.setContent(t),this},getTooltip:function(){return this._tooltip},_addFocusListeners:function(){this.getElement?this._addFocusListenersOnLayer(this):this.eachLayer&&this.eachLayer(this._addFocusListenersOnLayer,this)},_addFocusListenersOnLayer:function(t){var e=typeof t.getElement=="function"&&t.getElement();e&&(z(e,"focus",function(){this._tooltip._source=t,this.openTooltip()},this),z(e,"blur",this.closeTooltip,this))},_setAriaDescribedByOnLayer:function(t){var e=typeof t.getElement=="function"&&t.getElement();e&&e.setAttribute("aria-describedby",this._tooltip._container.id)},_openTooltip:function(t){if(!(!this._tooltip||!this._map)){if(this._map.dragging&&this._map.dragging.moving()&&!this._openOnceFlag){this._openOnceFlag=!0;var e=this;this._map.once("moveend",function(){e._openOnceFlag=!1,e._openTooltip(t)});return}this._tooltip._source=t.layer||t.target,this.openTooltip(this._tooltip.options.sticky?t.latlng:void 0)}},_moveTooltip:function(t){var e=t.latlng,i,n;this._tooltip.options.sticky&&t.originalEvent&&(i=this._map.mouseEventToContainerPoint(t.originalEvent),n=this._map.containerPointToLayerPoint(i),e=this._map.layerPointToLatLng(n)),this._tooltip.setLatLng(e)}});var Pn=Nt.extend({options:{iconSize:[12,12],html:!1,bgPos:null,className:"leaflet-div-icon"},createIcon:function(t){var e=t&&t.tagName==="DIV"?t:document.createElement("div"),i=this.options;if(i.html instanceof Element?(he(e),e.appendChild(i.html)):e.innerHTML=i.html!==!1?i.html:"",i.bgPos){var n=k(i.bgPos);e.style.backgroundPosition=-n.x+"px "+-n.y+"px"}return this._setIconStyles(e,"icon"),e},createShadow:function(){return null}});function rs(t){return new Pn(t)}Nt.Default=ee;var ie=ct.extend({options:{tileSize:256,opacity:1,updateWhenIdle:w.mobile,updateWhenZooming:!0,updateInterval:200,zIndex:1,bounds:null,minZoom:0,maxZoom:void 0,maxNativeZoom:void 0,minNativeZoom:void 0,noWrap:!1,pane:"tilePane",className:"",keepBuffer:2},initialize:function(t){T(this,t)},onAdd:function(){this._initContainer(),this._levels={},this._tiles={},this._resetView()},beforeAdd:function(t){t._addZoomLimit(this)},onRemove:function(t){this._removeAllTiles(),D(this._container),t._removeZoomLimit(this),this._container=null,this._tileZoom=void 0},bringToFront:function(){return this._map&&(Bt(this._container),this._setAutoZIndex(Math.max)),this},bringToBack:function(){return this._map&&($t(this._container),this._setAutoZIndex(Math.min)),this},getContainer:function(){return this._container},setOpacity:function(t){return this.options.opacity=t,this._updateOpacity(),this},setZIndex:function(t){return this.options.zIndex=t,this._updateZIndex(),this},isLoading:function(){return this._loading},redraw:function(){if(this._map){this._removeAllTiles();var t=this._clampZoom(this._map.getZoom());t!==this._tileZoom&&(this._tileZoom=t,this._updateLevels()),this._update()}return this},getEvents:function(){var t={viewprereset:this._invalidateAll,viewreset:this._resetView,zoom:this._resetView,moveend:this._onMoveEnd};return this.options.updateWhenIdle||(this._onMove||(this._onMove=v(this._onMoveEnd,this.options.updateInterval,this)),t.move=this._onMove),this._zoomAnimated&&(t.zoomanim=this._animateZoom),t},createTile:function(){return document.createElement("div")},getTileSize:function(){var t=this.options.tileSize;return t instanceof M?t:new M(t,t)},_updateZIndex:function(){this._container&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._container.style.zIndex=this.options.zIndex)},_setAutoZIndex:function(t){for(var e=this.getPane().children,i=-t(-1/0,1/0),n=0,o=e.length,s;n<o;n++)s=e[n].style.zIndex,e[n]!==this._container&&s&&(i=t(i,+s));isFinite(i)&&(this.options.zIndex=i+t(-1,1),this._updateZIndex())},_updateOpacity:function(){if(this._map&&!w.ielt9){st(this._container,this.options.opacity);var t=+new Date,e=!1,i=!1;for(var n in this._tiles){var o=this._tiles[n];if(!(!o.current||!o.loaded)){var s=Math.min(1,(t-o.loaded)/200);st(o.el,s),s<1?e=!0:(o.active?i=!0:this._onOpaqueTile(o),o.active=!0)}}i&&!this._noPrune&&this._pruneTiles(),e&&(ot(this._fadeFrame),this._fadeFrame=Q(this._updateOpacity,this))}},_onOpaqueTile:_,_initContainer:function(){this._container||(this._container=Z("div","leaflet-layer "+(this.options.className||"")),this._updateZIndex(),this.options.opacity<1&&this._updateOpacity(),this.getPane().appendChild(this._container))},_updateLevels:function(){var t=this._tileZoom,e=this.options.maxZoom;if(t!==void 0){for(var i in this._levels)i=Number(i),this._levels[i].el.children.length||i===t?(this._levels[i].el.style.zIndex=e-Math.abs(t-i),this._onUpdateLevel(i)):(D(this._levels[i].el),this._removeTilesAtZoom(i),this._onRemoveLevel(i),delete this._levels[i]);var n=this._levels[t],o=this._map;return n||(n=this._levels[t]={},n.el=Z("div","leaflet-tile-container leaflet-zoom-animated",this._container),n.el.style.zIndex=e,n.origin=o.project(o.unproject(o.getPixelOrigin()),t).round(),n.zoom=t,this._setZoomTransform(n,o.getCenter(),o.getZoom()),_(n.el.offsetWidth),this._onCreateLevel(n)),this._level=n,n}},_onUpdateLevel:_,_onRemoveLevel:_,_onCreateLevel:_,_pruneTiles:function(){if(this._map){var t,e,i=this._map.getZoom();if(i>this.options.maxZoom||i<this.options.minZoom){this._removeAllTiles();return}for(t in this._tiles)e=this._tiles[t],e.retain=e.current;for(t in this._tiles)if(e=this._tiles[t],e.current&&!e.active){var n=e.coords;this._retainParent(n.x,n.y,n.z,n.z-5)||this._retainChildren(n.x,n.y,n.z,n.z+2)}for(t in this._tiles)this._tiles[t].retain||this._removeTile(t)}},_removeTilesAtZoom:function(t){for(var e in this._tiles)this._tiles[e].coords.z===t&&this._removeTile(e)},_removeAllTiles:function(){for(var t in this._tiles)this._removeTile(t)},_invalidateAll:function(){for(var t in this._levels)D(this._levels[t].el),this._onRemoveLevel(Number(t)),delete this._levels[t];this._removeAllTiles(),this._tileZoom=void 0},_retainParent:function(t,e,i,n){var o=Math.floor(t/2),s=Math.floor(e/2),l=i-1,u=new M(+o,+s);u.z=+l;var f=this._tileCoordsToKey(u),m=this._tiles[f];return m&&m.active?(m.retain=!0,!0):(m&&m.loaded&&(m.retain=!0),l>n?this._retainParent(o,s,l,n):!1)},_retainChildren:function(t,e,i,n){for(var o=2*t;o<2*t+2;o++)for(var s=2*e;s<2*e+2;s++){var l=new M(o,s);l.z=i+1;var u=this._tileCoordsToKey(l),f=this._tiles[u];if(f&&f.active){f.retain=!0;continue}else f&&f.loaded&&(f.retain=!0);i+1<n&&this._retainChildren(o,s,i+1,n)}},_resetView:function(t){var e=t&&(t.pinch||t.flyTo);this._setView(this._map.getCenter(),this._map.getZoom(),e,e)},_animateZoom:function(t){this._setView(t.center,t.zoom,!0,t.noUpdate)},_clampZoom:function(t){var e=this.options;return e.minNativeZoom!==void 0&&t<e.minNativeZoom?e.minNativeZoom:e.maxNativeZoom!==void 0&&e.maxNativeZoom<t?e.maxNativeZoom:t},_setView:function(t,e,i,n){var o=Math.round(e);this.options.maxZoom!==void 0&&o>this.options.maxZoom||this.options.minZoom!==void 0&&o<this.options.minZoom?o=void 0:o=this._clampZoom(o);var s=this.options.updateWhenZooming&&o!==this._tileZoom;(!n||s)&&(this._tileZoom=o,this._abortLoading&&this._abortLoading(),this._updateLevels(),this._resetGrid(),o!==void 0&&this._update(t),i||this._pruneTiles(),this._noPrune=!!i),this._setZoomTransforms(t,e)},_setZoomTransforms:function(t,e){for(var i in this._levels)this._setZoomTransform(this._levels[i],t,e)},_setZoomTransform:function(t,e,i){var n=this._map.getZoomScale(i,t.zoom),o=t.origin.multiplyBy(n).subtract(this._map._getNewPixelOrigin(e,i)).round();w.any3d?St(t.el,o,n):W(t.el,o)},_resetGrid:function(){var t=this._map,e=t.options.crs,i=this._tileSize=this.getTileSize(),n=this._tileZoom,o=this._map.getPixelWorldBounds(this._tileZoom);o&&(this._globalTileRange=this._pxBoundsToTileRange(o)),this._wrapX=e.wrapLng&&!this.options.noWrap&&[Math.floor(t.project([0,e.wrapLng[0]],n).x/i.x),Math.ceil(t.project([0,e.wrapLng[1]],n).x/i.y)],this._wrapY=e.wrapLat&&!this.options.noWrap&&[Math.floor(t.project([e.wrapLat[0],0],n).y/i.x),Math.ceil(t.project([e.wrapLat[1],0],n).y/i.y)]},_onMoveEnd:function(){!this._map||this._map._animatingZoom||this._update()},_getTiledPixelBounds:function(t){var e=this._map,i=e._animatingZoom?Math.max(e._animateToZoom,e.getZoom()):e.getZoom(),n=e.getZoomScale(i,this._tileZoom),o=e.project(t,this._tileZoom).floor(),s=e.getSize().divideBy(n*2);return new N(o.subtract(s),o.add(s))},_update:function(t){var e=this._map;if(e){var i=this._clampZoom(e.getZoom());if(t===void 0&&(t=e.getCenter()),this._tileZoom!==void 0){var n=this._getTiledPixelBounds(t),o=this._pxBoundsToTileRange(n),s=o.getCenter(),l=[],u=this.options.keepBuffer,f=new N(o.getBottomLeft().subtract([u,-u]),o.getTopRight().add([u,-u]));if(!(isFinite(o.min.x)&&isFinite(o.min.y)&&isFinite(o.max.x)&&isFinite(o.max.y)))throw new Error("Attempted to load an infinite number of tiles");for(var m in this._tiles){var y=this._tiles[m].coords;(y.z!==this._tileZoom||!f.contains(new M(y.x,y.y)))&&(this._tiles[m].current=!1)}if(Math.abs(i-this._tileZoom)>1){this._setView(t,i);return}for(var P=o.min.y;P<=o.max.y;P++)for(var C=o.min.x;C<=o.max.x;C++){var J=new M(C,P);if(J.z=this._tileZoom,!!this._isValidTile(J)){var j=this._tiles[this._tileCoordsToKey(J)];j?j.current=!0:l.push(J)}}if(l.sort(function(it,Wt){return it.distanceTo(s)-Wt.distanceTo(s)}),l.length!==0){this._loading||(this._loading=!0,this.fire("loading"));var rt=document.createDocumentFragment();for(C=0;C<l.length;C++)this._addTile(l[C],rt);this._level.el.appendChild(rt)}}}},_isValidTile:function(t){var e=this._map.options.crs;if(!e.infinite){var i=this._globalTileRange;if(!e.wrapLng&&(t.x<i.min.x||t.x>i.max.x)||!e.wrapLat&&(t.y<i.min.y||t.y>i.max.y))return!1}if(!this.options.bounds)return!0;var n=this._tileCoordsToBounds(t);return F(this.options.bounds).overlaps(n)},_keyToBounds:function(t){return this._tileCoordsToBounds(this._keyToTileCoords(t))},_tileCoordsToNwSe:function(t){var e=this._map,i=this.getTileSize(),n=t.scaleBy(i),o=n.add(i),s=e.unproject(n,t.z),l=e.unproject(o,t.z);return[s,l]},_tileCoordsToBounds:function(t){var e=this._tileCoordsToNwSe(t),i=new et(e[0],e[1]);return this.options.noWrap||(i=this._map.wrapLatLngBounds(i)),i},_tileCoordsToKey:function(t){return t.x+":"+t.y+":"+t.z},_keyToTileCoords:function(t){var e=t.split(":"),i=new M(+e[0],+e[1]);return i.z=+e[2],i},_removeTile:function(t){var e=this._tiles[t];e&&(D(e.el),delete this._tiles[t],this.fire("tileunload",{tile:e.el,coords:this._keyToTileCoords(t)}))},_initTile:function(t){S(t,"leaflet-tile");var e=this.getTileSize();t.style.width=e.x+"px",t.style.height=e.y+"px",t.onselectstart=_,t.onmousemove=_,w.ielt9&&this.options.opacity<1&&st(t,this.options.opacity)},_addTile:function(t,e){var i=this._getTilePos(t),n=this._tileCoordsToKey(t),o=this.createTile(this._wrapCoords(t),d(this._tileReady,this,t));this._initTile(o),this.createTile.length<2&&Q(d(this._tileReady,this,t,null,o)),W(o,i),this._tiles[n]={el:o,coords:t,current:!0},e.appendChild(o),this.fire("tileloadstart",{tile:o,coords:t})},_tileReady:function(t,e,i){e&&this.fire("tileerror",{error:e,tile:i,coords:t});var n=this._tileCoordsToKey(t);i=this._tiles[n],i&&(i.loaded=+new Date,this._map._fadeAnimated?(st(i.el,0),ot(this._fadeFrame),this._fadeFrame=Q(this._updateOpacity,this)):(i.active=!0,this._pruneTiles()),e||(S(i.el,"leaflet-tile-loaded"),this.fire("tileload",{tile:i.el,coords:t})),this._noTilesToLoad()&&(this._loading=!1,this.fire("load"),w.ielt9||!this._map._fadeAnimated?Q(this._pruneTiles,this):setTimeout(d(this._pruneTiles,this),250)))},_getTilePos:function(t){return t.scaleBy(this.getTileSize()).subtract(this._level.origin)},_wrapCoords:function(t){var e=new M(this._wrapX?x(t.x,this._wrapX):t.x,this._wrapY?x(t.y,this._wrapY):t.y);return e.z=t.z,e},_pxBoundsToTileRange:function(t){var e=this.getTileSize();return new N(t.min.unscaleBy(e).floor(),t.max.unscaleBy(e).ceil().subtract([1,1]))},_noTilesToLoad:function(){for(var t in this._tiles)if(!this._tiles[t].loaded)return!1;return!0}});function ls(t){return new ie(t)}var Ft=ie.extend({options:{minZoom:0,maxZoom:18,subdomains:"abc",errorTileUrl:"",zoomOffset:0,tms:!1,zoomReverse:!1,detectRetina:!1,crossOrigin:!1,referrerPolicy:!1},initialize:function(t,e){this._url=t,e=T(this,e),e.detectRetina&&w.retina&&e.maxZoom>0?(e.tileSize=Math.floor(e.tileSize/2),e.zoomReverse?(e.zoomOffset--,e.minZoom=Math.min(e.maxZoom,e.minZoom+1)):(e.zoomOffset++,e.maxZoom=Math.max(e.minZoom,e.maxZoom-1)),e.minZoom=Math.max(0,e.minZoom)):e.zoomReverse?e.minZoom=Math.min(e.maxZoom,e.minZoom):e.maxZoom=Math.max(e.minZoom,e.maxZoom),typeof e.subdomains=="string"&&(e.subdomains=e.subdomains.split("")),this.on("tileunload",this._onTileRemove)},setUrl:function(t,e){return this._url===t&&e===void 0&&(e=!0),this._url=t,e||this.redraw(),this},createTile:function(t,e){var i=document.createElement("img");return z(i,"load",d(this._tileOnLoad,this,e,i)),z(i,"error",d(this._tileOnError,this,e,i)),(this.options.crossOrigin||this.options.crossOrigin==="")&&(i.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),typeof this.options.referrerPolicy=="string"&&(i.referrerPolicy=this.options.referrerPolicy),i.alt="",i.src=this.getTileUrl(t),i},getTileUrl:function(t){var e={r:w.retina?"@2x":"",s:this._getSubdomain(t),x:t.x,y:t.y,z:this._getZoomForUrl()};if(this._map&&!this._map.options.crs.infinite){var i=this._globalTileRange.max.y-t.y;this.options.tms&&(e.y=i),e["-y"]=i}return Li(this._url,a(e,this.options))},_tileOnLoad:function(t,e){w.ielt9?setTimeout(d(t,this,null,e),0):t(null,e)},_tileOnError:function(t,e,i){var n=this.options.errorTileUrl;n&&e.getAttribute("src")!==n&&(e.src=n),t(i,e)},_onTileRemove:function(t){t.tile.onload=null},_getZoomForUrl:function(){var t=this._tileZoom,e=this.options.maxZoom,i=this.options.zoomReverse,n=this.options.zoomOffset;return i&&(t=e-t),t+n},_getSubdomain:function(t){var e=Math.abs(t.x+t.y)%this.options.subdomains.length;return this.options.subdomains[e]},_abortLoading:function(){var t,e;for(t in this._tiles)if(this._tiles[t].coords.z!==this._tileZoom&&(e=this._tiles[t].el,e.onload=_,e.onerror=_,!e.complete)){e.src=ae;var i=this._tiles[t].coords;D(e),delete this._tiles[t],this.fire("tileabort",{tile:e,coords:i})}},_removeTile:function(t){var e=this._tiles[t];if(e)return e.el.setAttribute("src",ae),ie.prototype._removeTile.call(this,t)},_tileReady:function(t,e,i){if(!(!this._map||i&&i.getAttribute("src")===ae))return ie.prototype._tileReady.call(this,t,e,i)}});function Ln(t,e){return new Ft(t,e)}var kn=Ft.extend({defaultWmsParams:{service:"WMS",request:"GetMap",layers:"",styles:"",format:"image/jpeg",transparent:!1,version:"1.1.1"},options:{crs:null,uppercase:!1},initialize:function(t,e){this._url=t;var i=a({},this.defaultWmsParams);for(var n in e)n in this.options||(i[n]=e[n]);e=T(this,e);var o=e.detectRetina&&w.retina?2:1,s=this.getTileSize();i.width=s.x*o,i.height=s.y*o,this.wmsParams=i},onAdd:function(t){this._crs=this.options.crs||t.options.crs,this._wmsVersion=parseFloat(this.wmsParams.version);var e=this._wmsVersion>=1.3?"crs":"srs";this.wmsParams[e]=this._crs.code,Ft.prototype.onAdd.call(this,t)},getTileUrl:function(t){var e=this._tileCoordsToNwSe(t),i=this._crs,n=tt(i.project(e[0]),i.project(e[1])),o=n.min,s=n.max,l=(this._wmsVersion>=1.3&&this._crs===gn?[o.y,o.x,s.y,s.x]:[o.x,o.y,s.x,s.y]).join(","),u=Ft.prototype.getTileUrl.call(this,t);return u+dt(this.wmsParams,u,this.options.uppercase)+(this.options.uppercase?"&BBOX=":"&bbox=")+l},setParams:function(t,e){return a(this.wmsParams,t),e||this.redraw(),this}});function hs(t,e){return new kn(t,e)}Ft.WMS=kn,Ln.wms=hs;var Pt=ct.extend({options:{padding:.1},initialize:function(t){T(this,t),p(this),this._layers=this._layers||{}},onAdd:function(){this._container||(this._initContainer(),S(this._container,"leaflet-zoom-animated")),this.getPane().appendChild(this._container),this._update(),this.on("update",this._updatePaths,this)},onRemove:function(){this.off("update",this._updatePaths,this),this._destroyContainer()},getEvents:function(){var t={viewreset:this._reset,zoom:this._onZoom,moveend:this._update,zoomend:this._onZoomEnd};return this._zoomAnimated&&(t.zoomanim=this._onAnimZoom),t},_onAnimZoom:function(t){this._updateTransform(t.center,t.zoom)},_onZoom:function(){this._updateTransform(this._map.getCenter(),this._map.getZoom())},_updateTransform:function(t,e){var i=this._map.getZoomScale(e,this._zoom),n=this._map.getSize().multiplyBy(.5+this.options.padding),o=this._map.project(this._center,e),s=n.multiplyBy(-i).add(o).subtract(this._map._getNewPixelOrigin(t,e));w.any3d?St(this._container,s,i):W(this._container,s)},_reset:function(){this._update(),this._updateTransform(this._center,this._zoom);for(var t in this._layers)this._layers[t]._reset()},_onZoomEnd:function(){for(var t in this._layers)this._layers[t]._project()},_updatePaths:function(){for(var t in this._layers)this._layers[t]._update()},_update:function(){var t=this.options.padding,e=this._map.getSize(),i=this._map.containerPointToLayerPoint(e.multiplyBy(-t)).round();this._bounds=new N(i,i.add(e.multiplyBy(1+t*2)).round()),this._center=this._map.getCenter(),this._zoom=this._map.getZoom()}}),Tn=Pt.extend({options:{tolerance:0},getEvents:function(){var t=Pt.prototype.getEvents.call(this);return t.viewprereset=this._onViewPreReset,t},_onViewPreReset:function(){this._postponeUpdatePaths=!0},onAdd:function(){Pt.prototype.onAdd.call(this),this._draw()},_initContainer:function(){var t=this._container=document.createElement("canvas");z(t,"mousemove",this._onMouseMove,this),z(t,"click dblclick mousedown mouseup contextmenu",this._onClick,this),z(t,"mouseout",this._handleMouseOut,this),t._leaflet_disable_events=!0,this._ctx=t.getContext("2d")},_destroyContainer:function(){ot(this._redrawRequest),delete this._ctx,D(this._container),$(this._container),delete this._container},_updatePaths:function(){if(!this._postponeUpdatePaths){var t;this._redrawBounds=null;for(var e in this._layers)t=this._layers[e],t._update();this._redraw()}},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){Pt.prototype._update.call(this);var t=this._bounds,e=this._container,i=t.getSize(),n=w.retina?2:1;W(e,t.min),e.width=n*i.x,e.height=n*i.y,e.style.width=i.x+"px",e.style.height=i.y+"px",w.retina&&this._ctx.scale(2,2),this._ctx.translate(-t.min.x,-t.min.y),this.fire("update")}},_reset:function(){Pt.prototype._reset.call(this),this._postponeUpdatePaths&&(this._postponeUpdatePaths=!1,this._updatePaths())},_initPath:function(t){this._updateDashArray(t),this._layers[p(t)]=t;var e=t._order={layer:t,prev:this._drawLast,next:null};this._drawLast&&(this._drawLast.next=e),this._drawLast=e,this._drawFirst=this._drawFirst||this._drawLast},_addPath:function(t){this._requestRedraw(t)},_removePath:function(t){var e=t._order,i=e.next,n=e.prev;i?i.prev=n:this._drawLast=n,n?n.next=i:this._drawFirst=i,delete t._order,delete this._layers[p(t)],this._requestRedraw(t)},_updatePath:function(t){this._extendRedrawBounds(t),t._project(),t._update(),this._requestRedraw(t)},_updateStyle:function(t){this._updateDashArray(t),this._requestRedraw(t)},_updateDashArray:function(t){if(typeof t.options.dashArray=="string"){var e=t.options.dashArray.split(/[, ]+/),i=[],n,o;for(o=0;o<e.length;o++){if(n=Number(e[o]),isNaN(n))return;i.push(n)}t.options._dashArray=i}else t.options._dashArray=t.options.dashArray},_requestRedraw:function(t){this._map&&(this._extendRedrawBounds(t),this._redrawRequest=this._redrawRequest||Q(this._redraw,this))},_extendRedrawBounds:function(t){if(t._pxBounds){var e=(t.options.weight||0)+1;this._redrawBounds=this._redrawBounds||new N,this._redrawBounds.extend(t._pxBounds.min.subtract([e,e])),this._redrawBounds.extend(t._pxBounds.max.add([e,e]))}},_redraw:function(){this._redrawRequest=null,this._redrawBounds&&(this._redrawBounds.min._floor(),this._redrawBounds.max._ceil()),this._clear(),this._draw(),this._redrawBounds=null},_clear:function(){var t=this._redrawBounds;if(t){var e=t.getSize();this._ctx.clearRect(t.min.x,t.min.y,e.x,e.y)}else this._ctx.save(),this._ctx.setTransform(1,0,0,1,0,0),this._ctx.clearRect(0,0,this._container.width,this._container.height),this._ctx.restore()},_draw:function(){var t,e=this._redrawBounds;if(this._ctx.save(),e){var i=e.getSize();this._ctx.beginPath(),this._ctx.rect(e.min.x,e.min.y,i.x,i.y),this._ctx.clip()}this._drawing=!0;for(var n=this._drawFirst;n;n=n.next)t=n.layer,(!e||t._pxBounds&&t._pxBounds.intersects(e))&&t._updatePath();this._drawing=!1,this._ctx.restore()},_updatePoly:function(t,e){if(this._drawing){var i,n,o,s,l=t._parts,u=l.length,f=this._ctx;if(u){for(f.beginPath(),i=0;i<u;i++){for(n=0,o=l[i].length;n<o;n++)s=l[i][n],f[n?"lineTo":"moveTo"](s.x,s.y);e&&f.closePath()}this._fillStroke(f,t)}}},_updateCircle:function(t){if(!(!this._drawing||t._empty())){var e=t._point,i=this._ctx,n=Math.max(Math.round(t._radius),1),o=(Math.max(Math.round(t._radiusY),1)||n)/n;o!==1&&(i.save(),i.scale(1,o)),i.beginPath(),i.arc(e.x,e.y/o,n,0,Math.PI*2,!1),o!==1&&i.restore(),this._fillStroke(i,t)}},_fillStroke:function(t,e){var i=e.options;i.fill&&(t.globalAlpha=i.fillOpacity,t.fillStyle=i.fillColor||i.color,t.fill(i.fillRule||"evenodd")),i.stroke&&i.weight!==0&&(t.setLineDash&&t.setLineDash(e.options&&e.options._dashArray||[]),t.globalAlpha=i.opacity,t.lineWidth=i.weight,t.strokeStyle=i.color,t.lineCap=i.lineCap,t.lineJoin=i.lineJoin,t.stroke())},_onClick:function(t){for(var e=this._map.mouseEventToLayerPoint(t),i,n,o=this._drawFirst;o;o=o.next)i=o.layer,i.options.interactive&&i._containsPoint(e)&&(!(t.type==="click"||t.type==="preclick")||!this._map._draggableMoved(i))&&(n=i);this._fireEvent(n?[n]:!1,t)},_onMouseMove:function(t){if(!(!this._map||this._map.dragging.moving()||this._map._animatingZoom)){var e=this._map.mouseEventToLayerPoint(t);this._handleMouseHover(t,e)}},_handleMouseOut:function(t){var e=this._hoveredLayer;e&&(H(this._container,"leaflet-interactive"),this._fireEvent([e],t,"mouseout"),this._hoveredLayer=null,this._mouseHoverThrottled=!1)},_handleMouseHover:function(t,e){if(!this._mouseHoverThrottled){for(var i,n,o=this._drawFirst;o;o=o.next)i=o.layer,i.options.interactive&&i._containsPoint(e)&&(n=i);n!==this._hoveredLayer&&(this._handleMouseOut(t),n&&(S(this._container,"leaflet-interactive"),this._fireEvent([n],t,"mouseover"),this._hoveredLayer=n)),this._fireEvent(this._hoveredLayer?[this._hoveredLayer]:!1,t),this._mouseHoverThrottled=!0,setTimeout(d(function(){this._mouseHoverThrottled=!1},this),32)}},_fireEvent:function(t,e,i){this._map._fireDOMEvent(e,i||e.type,t)},_bringToFront:function(t){var e=t._order;if(e){var i=e.next,n=e.prev;if(i)i.prev=n;else return;n?n.next=i:i&&(this._drawFirst=i),e.prev=this._drawLast,this._drawLast.next=e,e.next=null,this._drawLast=e,this._requestRedraw(t)}},_bringToBack:function(t){var e=t._order;if(e){var i=e.next,n=e.prev;if(n)n.next=i;else return;i?i.prev=n:n&&(this._drawLast=n),e.prev=null,e.next=this._drawFirst,this._drawFirst.prev=e,this._drawFirst=e,this._requestRedraw(t)}}});function Mn(t){return w.canvas?new Tn(t):null}var ne=(function(){try{return document.namespaces.add("lvml","urn:schemas-microsoft-com:vml"),function(t){return document.createElement("<lvml:"+t+' class="lvml">')}}catch{}return function(t){return document.createElement("<"+t+' xmlns="urn:schemas-microsoft.com:vml" class="lvml">')}})(),us={_initContainer:function(){this._container=Z("div","leaflet-vml-container")},_update:function(){this._map._animatingZoom||(Pt.prototype._update.call(this),this.fire("update"))},_initPath:function(t){var e=t._container=ne("shape");S(e,"leaflet-vml-shape "+(this.options.className||"")),e.coordsize="1 1",t._path=ne("path"),e.appendChild(t._path),this._updateStyle(t),this._layers[p(t)]=t},_addPath:function(t){var e=t._container;this._container.appendChild(e),t.options.interactive&&t.addInteractiveTarget(e)},_removePath:function(t){var e=t._container;D(e),t.removeInteractiveTarget(e),delete this._layers[p(t)]},_updateStyle:function(t){var e=t._stroke,i=t._fill,n=t.options,o=t._container;o.stroked=!!n.stroke,o.filled=!!n.fill,n.stroke?(e||(e=t._stroke=ne("stroke")),o.appendChild(e),e.weight=n.weight+"px",e.color=n.color,e.opacity=n.opacity,n.dashArray?e.dashStyle=ht(n.dashArray)?n.dashArray.join(" "):n.dashArray.replace(/( *, *)/g," "):e.dashStyle="",e.endcap=n.lineCap.replace("butt","flat"),e.joinstyle=n.lineJoin):e&&(o.removeChild(e),t._stroke=null),n.fill?(i||(i=t._fill=ne("fill")),o.appendChild(i),i.color=n.fillColor||n.color,i.opacity=n.fillOpacity):i&&(o.removeChild(i),t._fill=null)},_updateCircle:function(t){var e=t._point.round(),i=Math.round(t._radius),n=Math.round(t._radiusY||i);this._setPath(t,t._empty()?"M0 0":"AL "+e.x+","+e.y+" "+i+","+n+" 0,"+65535*360)},_setPath:function(t,e){t._path.v=e},_bringToFront:function(t){Bt(t._container)},_bringToBack:function(t){$t(t._container)}},Le=w.vml?ne:Ci,oe=Pt.extend({_initContainer:function(){this._container=Le("svg"),this._container.setAttribute("pointer-events","none"),this._rootGroup=Le("g"),this._container.appendChild(this._rootGroup)},_destroyContainer:function(){D(this._container),$(this._container),delete this._container,delete this._rootGroup,delete this._svgSize},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){Pt.prototype._update.call(this);var t=this._bounds,e=t.getSize(),i=this._container;(!this._svgSize||!this._svgSize.equals(e))&&(this._svgSize=e,i.setAttribute("width",e.x),i.setAttribute("height",e.y)),W(i,t.min),i.setAttribute("viewBox",[t.min.x,t.min.y,e.x,e.y].join(" ")),this.fire("update")}},_initPath:function(t){var e=t._path=Le("path");t.options.className&&S(e,t.options.className),t.options.interactive&&S(e,"leaflet-interactive"),this._updateStyle(t),this._layers[p(t)]=t},_addPath:function(t){this._rootGroup||this._initContainer(),this._rootGroup.appendChild(t._path),t.addInteractiveTarget(t._path)},_removePath:function(t){D(t._path),t.removeInteractiveTarget(t._path),delete this._layers[p(t)]},_updatePath:function(t){t._project(),t._update()},_updateStyle:function(t){var e=t._path,i=t.options;e&&(i.stroke?(e.setAttribute("stroke",i.color),e.setAttribute("stroke-opacity",i.opacity),e.setAttribute("stroke-width",i.weight),e.setAttribute("stroke-linecap",i.lineCap),e.setAttribute("stroke-linejoin",i.lineJoin),i.dashArray?e.setAttribute("stroke-dasharray",i.dashArray):e.removeAttribute("stroke-dasharray"),i.dashOffset?e.setAttribute("stroke-dashoffset",i.dashOffset):e.removeAttribute("stroke-dashoffset")):e.setAttribute("stroke","none"),i.fill?(e.setAttribute("fill",i.fillColor||i.color),e.setAttribute("fill-opacity",i.fillOpacity),e.setAttribute("fill-rule",i.fillRule||"evenodd")):e.setAttribute("fill","none"))},_updatePoly:function(t,e){this._setPath(t,Ei(t._parts,e))},_updateCircle:function(t){var e=t._point,i=Math.max(Math.round(t._radius),1),n=Math.max(Math.round(t._radiusY),1)||i,o="a"+i+","+n+" 0 1,0 ",s=t._empty()?"M0 0":"M"+(e.x-i)+","+e.y+o+i*2+",0 "+o+-i*2+",0 ";this._setPath(t,s)},_setPath:function(t,e){t._path.setAttribute("d",e)},_bringToFront:function(t){Bt(t._path)},_bringToBack:function(t){$t(t._path)}});w.vml&&oe.include(us);function zn(t){return w.svg||w.vml?new oe(t):null}O.include({getRenderer:function(t){var e=t.options.renderer||this._getPaneRenderer(t.options.pane)||this.options.renderer||this._renderer;return e||(e=this._renderer=this._createRenderer()),this.hasLayer(e)||this.addLayer(e),e},_getPaneRenderer:function(t){if(t==="overlayPane"||t===void 0)return!1;var e=this._paneRenderers[t];return e===void 0&&(e=this._createRenderer({pane:t}),this._paneRenderers[t]=e),e},_createRenderer:function(t){return this.options.preferCanvas&&Mn(t)||zn(t)}});var Sn=Dt.extend({initialize:function(t,e){Dt.prototype.initialize.call(this,this._boundsToLatLngs(t),e)},setBounds:function(t){return this.setLatLngs(this._boundsToLatLngs(t))},_boundsToLatLngs:function(t){return t=F(t),[t.getSouthWest(),t.getNorthWest(),t.getNorthEast(),t.getSouthEast()]}});function cs(t,e){return new Sn(t,e)}oe.create=Le,oe.pointsToPath=Ei,wt.geometryToLayer=ge,wt.coordsToLatLng=pi,wt.coordsToLatLngs=ve,wt.latLngToCoords=mi,wt.latLngsToCoords=ye,wt.getFeature=Ht,wt.asFeature=xe,O.mergeOptions({boxZoom:!0});var Cn=mt.extend({initialize:function(t){this._map=t,this._container=t._container,this._pane=t._panes.overlayPane,this._resetStateTimeout=0,t.on("unload",this._destroy,this)},addHooks:function(){z(this._container,"mousedown",this._onMouseDown,this)},removeHooks:function(){$(this._container,"mousedown",this._onMouseDown,this)},moved:function(){return this._moved},_destroy:function(){D(this._pane),delete this._pane},_resetState:function(){this._resetStateTimeout=0,this._moved=!1},_clearDeferredResetState:function(){this._resetStateTimeout!==0&&(clearTimeout(this._resetStateTimeout),this._resetStateTimeout=0)},_onMouseDown:function(t){if(!t.shiftKey||t.which!==1&&t.button!==1)return!1;this._clearDeferredResetState(),this._resetState(),Kt(),Je(),this._startPoint=this._map.mouseEventToContainerPoint(t),z(document,{contextmenu:At,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseMove:function(t){this._moved||(this._moved=!0,this._box=Z("div","leaflet-zoom-box",this._container),S(this._container,"leaflet-crosshair"),this._map.fire("boxzoomstart")),this._point=this._map.mouseEventToContainerPoint(t);var e=new N(this._point,this._startPoint),i=e.getSize();W(this._box,e.min),this._box.style.width=i.x+"px",this._box.style.height=i.y+"px"},_finish:function(){this._moved&&(D(this._box),H(this._container,"leaflet-crosshair")),Yt(),Xe(),$(document,{contextmenu:At,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseUp:function(t){if(!(t.which!==1&&t.button!==1)&&(this._finish(),!!this._moved)){this._clearDeferredResetState(),this._resetStateTimeout=setTimeout(d(this._resetState,this),0);var e=new et(this._map.containerPointToLatLng(this._startPoint),this._map.containerPointToLatLng(this._point));this._map.fitBounds(e).fire("boxzoomend",{boxZoomBounds:e})}},_onKeyDown:function(t){t.keyCode===27&&(this._finish(),this._clearDeferredResetState(),this._resetState())}});O.addInitHook("addHandler","boxZoom",Cn),O.mergeOptions({doubleClickZoom:!0});var En=mt.extend({addHooks:function(){this._map.on("dblclick",this._onDoubleClick,this)},removeHooks:function(){this._map.off("dblclick",this._onDoubleClick,this)},_onDoubleClick:function(t){var e=this._map,i=e.getZoom(),n=e.options.zoomDelta,o=t.originalEvent.shiftKey?i-n:i+n;e.options.doubleClickZoom==="center"?e.setZoom(o):e.setZoomAround(t.containerPoint,o)}});O.addInitHook("addHandler","doubleClickZoom",En),O.mergeOptions({dragging:!0,inertia:!0,inertiaDeceleration:3400,inertiaMaxSpeed:1/0,easeLinearity:.2,worldCopyJump:!1,maxBoundsViscosity:0});var An=mt.extend({addHooks:function(){if(!this._draggable){var t=this._map;this._draggable=new Tt(t._mapPane,t._container),this._draggable.on({dragstart:this._onDragStart,drag:this._onDrag,dragend:this._onDragEnd},this),this._draggable.on("predrag",this._onPreDragLimit,this),t.options.worldCopyJump&&(this._draggable.on("predrag",this._onPreDragWrap,this),t.on("zoomend",this._onZoomEnd,this),t.whenReady(this._onZoomEnd,this))}S(this._map._container,"leaflet-grab leaflet-touch-drag"),this._draggable.enable(),this._positions=[],this._times=[]},removeHooks:function(){H(this._map._container,"leaflet-grab"),H(this._map._container,"leaflet-touch-drag"),this._draggable.disable()},moved:function(){return this._draggable&&this._draggable._moved},moving:function(){return this._draggable&&this._draggable._moving},_onDragStart:function(){var t=this._map;if(t._stop(),this._map.options.maxBounds&&this._map.options.maxBoundsViscosity){var e=F(this._map.options.maxBounds);this._offsetLimit=tt(this._map.latLngToContainerPoint(e.getNorthWest()).multiplyBy(-1),this._map.latLngToContainerPoint(e.getSouthEast()).multiplyBy(-1).add(this._map.getSize())),this._viscosity=Math.min(1,Math.max(0,this._map.options.maxBoundsViscosity))}else this._offsetLimit=null;t.fire("movestart").fire("dragstart"),t.options.inertia&&(this._positions=[],this._times=[])},_onDrag:function(t){if(this._map.options.inertia){var e=this._lastTime=+new Date,i=this._lastPos=this._draggable._absPos||this._draggable._newPos;this._positions.push(i),this._times.push(e),this._prunePositions(e)}this._map.fire("move",t).fire("drag",t)},_prunePositions:function(t){for(;this._positions.length>1&&t-this._times[0]>50;)this._positions.shift(),this._times.shift()},_onZoomEnd:function(){var t=this._map.getSize().divideBy(2),e=this._map.latLngToLayerPoint([0,0]);this._initialWorldOffset=e.subtract(t).x,this._worldWidth=this._map.getPixelWorldBounds().getSize().x},_viscousLimit:function(t,e){return t-(t-e)*this._viscosity},_onPreDragLimit:function(){if(!(!this._viscosity||!this._offsetLimit)){var t=this._draggable._newPos.subtract(this._draggable._startPos),e=this._offsetLimit;t.x<e.min.x&&(t.x=this._viscousLimit(t.x,e.min.x)),t.y<e.min.y&&(t.y=this._viscousLimit(t.y,e.min.y)),t.x>e.max.x&&(t.x=this._viscousLimit(t.x,e.max.x)),t.y>e.max.y&&(t.y=this._viscousLimit(t.y,e.max.y)),this._draggable._newPos=this._draggable._startPos.add(t)}},_onPreDragWrap:function(){var t=this._worldWidth,e=Math.round(t/2),i=this._initialWorldOffset,n=this._draggable._newPos.x,o=(n-e+i)%t+e-i,s=(n+e+i)%t-e-i,l=Math.abs(o+i)<Math.abs(s+i)?o:s;this._draggable._absPos=this._draggable._newPos.clone(),this._draggable._newPos.x=l},_onDragEnd:function(t){var e=this._map,i=e.options,n=!i.inertia||t.noInertia||this._times.length<2;if(e.fire("dragend",t),n)e.fire("moveend");else{this._prunePositions(+new Date);var o=this._lastPos.subtract(this._positions[0]),s=(this._lastTime-this._times[0])/1e3,l=i.easeLinearity,u=o.multiplyBy(l/s),f=u.distanceTo([0,0]),m=Math.min(i.inertiaMaxSpeed,f),y=u.multiplyBy(m/f),P=m/(i.inertiaDeceleration*l),C=y.multiplyBy(-P/2).round();!C.x&&!C.y?e.fire("moveend"):(C=e._limitOffset(C,e.options.maxBounds),Q(function(){e.panBy(C,{duration:P,easeLinearity:l,noMoveStart:!0,animate:!0})}))}}});O.addInitHook("addHandler","dragging",An),O.mergeOptions({keyboard:!0,keyboardPanDelta:80});var On=mt.extend({keyCodes:{left:[37],right:[39],down:[40],up:[38],zoomIn:[187,107,61,171],zoomOut:[189,109,54,173]},initialize:function(t){this._map=t,this._setPanDelta(t.options.keyboardPanDelta),this._setZoomDelta(t.options.zoomDelta)},addHooks:function(){var t=this._map._container;t.tabIndex<=0&&(t.tabIndex="0"),z(t,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.on({focus:this._addHooks,blur:this._removeHooks},this)},removeHooks:function(){this._removeHooks(),$(this._map._container,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.off({focus:this._addHooks,blur:this._removeHooks},this)},_onMouseDown:function(){if(!this._focused){var t=document.body,e=document.documentElement,i=t.scrollTop||e.scrollTop,n=t.scrollLeft||e.scrollLeft;this._map._container.focus(),window.scrollTo(n,i)}},_onFocus:function(){this._focused=!0,this._map.fire("focus")},_onBlur:function(){this._focused=!1,this._map.fire("blur")},_setPanDelta:function(t){var e=this._panKeys={},i=this.keyCodes,n,o;for(n=0,o=i.left.length;n<o;n++)e[i.left[n]]=[-1*t,0];for(n=0,o=i.right.length;n<o;n++)e[i.right[n]]=[t,0];for(n=0,o=i.down.length;n<o;n++)e[i.down[n]]=[0,t];for(n=0,o=i.up.length;n<o;n++)e[i.up[n]]=[0,-1*t]},_setZoomDelta:function(t){var e=this._zoomKeys={},i=this.keyCodes,n,o;for(n=0,o=i.zoomIn.length;n<o;n++)e[i.zoomIn[n]]=t;for(n=0,o=i.zoomOut.length;n<o;n++)e[i.zoomOut[n]]=-t},_addHooks:function(){z(document,"keydown",this._onKeyDown,this)},_removeHooks:function(){$(document,"keydown",this._onKeyDown,this)},_onKeyDown:function(t){if(!(t.altKey||t.ctrlKey||t.metaKey)){var e=t.keyCode,i=this._map,n;if(e in this._panKeys){if(!i._panAnim||!i._panAnim._inProgress)if(n=this._panKeys[e],t.shiftKey&&(n=k(n).multiplyBy(3)),i.options.maxBounds&&(n=i._limitOffset(k(n),i.options.maxBounds)),i.options.worldCopyJump){var o=i.wrapLatLng(i.unproject(i.project(i.getCenter()).add(n)));i.panTo(o)}else i.panBy(n)}else if(e in this._zoomKeys)i.setZoom(i.getZoom()+(t.shiftKey?3:1)*this._zoomKeys[e]);else if(e===27&&i._popup&&i._popup.options.closeOnEscapeKey)i.closePopup();else return;At(t)}}});O.addInitHook("addHandler","keyboard",On),O.mergeOptions({scrollWheelZoom:!0,wheelDebounceTime:40,wheelPxPerZoomLevel:60});var Zn=mt.extend({addHooks:function(){z(this._map._container,"wheel",this._onWheelScroll,this),this._delta=0},removeHooks:function(){$(this._map._container,"wheel",this._onWheelScroll,this)},_onWheelScroll:function(t){var e=on(t),i=this._map.options.wheelDebounceTime;this._delta+=e,this._lastMousePos=this._map.mouseEventToContainerPoint(t),this._startTime||(this._startTime=+new Date);var n=Math.max(i-(+new Date-this._startTime),0);clearTimeout(this._timer),this._timer=setTimeout(d(this._performZoom,this),n),At(t)},_performZoom:function(){var t=this._map,e=t.getZoom(),i=this._map.options.zoomSnap||0;t._stop();var n=this._delta/(this._map.options.wheelPxPerZoomLevel*4),o=4*Math.log(2/(1+Math.exp(-Math.abs(n))))/Math.LN2,s=i?Math.ceil(o/i)*i:o,l=t._limitZoom(e+(this._delta>0?s:-s))-e;this._delta=0,this._startTime=null,l&&(t.options.scrollWheelZoom==="center"?t.setZoom(e+l):t.setZoomAround(this._lastMousePos,e+l))}});O.addInitHook("addHandler","scrollWheelZoom",Zn);var ds=600;O.mergeOptions({tapHold:w.touchNative&&w.safari&&w.mobile,tapTolerance:15});var In=mt.extend({addHooks:function(){z(this._map._container,"touchstart",this._onDown,this)},removeHooks:function(){$(this._map._container,"touchstart",this._onDown,this)},_onDown:function(t){if(clearTimeout(this._holdTimeout),t.touches.length===1){var e=t.touches[0];this._startPos=this._newPos=new M(e.clientX,e.clientY),this._holdTimeout=setTimeout(d(function(){this._cancel(),this._isTapValid()&&(z(document,"touchend",U),z(document,"touchend touchcancel",this._cancelClickPrevent),this._simulateEvent("contextmenu",e))},this),ds),z(document,"touchend touchcancel contextmenu",this._cancel,this),z(document,"touchmove",this._onMove,this)}},_cancelClickPrevent:function t(){$(document,"touchend",U),$(document,"touchend touchcancel",t)},_cancel:function(){clearTimeout(this._holdTimeout),$(document,"touchend touchcancel contextmenu",this._cancel,this),$(document,"touchmove",this._onMove,this)},_onMove:function(t){var e=t.touches[0];this._newPos=new M(e.clientX,e.clientY)},_isTapValid:function(){return this._newPos.distanceTo(this._startPos)<=this._map.options.tapTolerance},_simulateEvent:function(t,e){var i=new MouseEvent(t,{bubbles:!0,cancelable:!0,view:window,screenX:e.screenX,screenY:e.screenY,clientX:e.clientX,clientY:e.clientY});i._simulated=!0,e.target.dispatchEvent(i)}});O.addInitHook("addHandler","tapHold",In),O.mergeOptions({touchZoom:w.touch,bounceAtZoomLimits:!0});var Bn=mt.extend({addHooks:function(){S(this._map._container,"leaflet-touch-zoom"),z(this._map._container,"touchstart",this._onTouchStart,this)},removeHooks:function(){H(this._map._container,"leaflet-touch-zoom"),$(this._map._container,"touchstart",this._onTouchStart,this)},_onTouchStart:function(t){var e=this._map;if(!(!t.touches||t.touches.length!==2||e._animatingZoom||this._zooming)){var i=e.mouseEventToContainerPoint(t.touches[0]),n=e.mouseEventToContainerPoint(t.touches[1]);this._centerPoint=e.getSize()._divideBy(2),this._startLatLng=e.containerPointToLatLng(this._centerPoint),e.options.touchZoom!=="center"&&(this._pinchStartLatLng=e.containerPointToLatLng(i.add(n)._divideBy(2))),this._startDist=i.distanceTo(n),this._startZoom=e.getZoom(),this._moved=!1,this._zooming=!0,e._stop(),z(document,"touchmove",this._onTouchMove,this),z(document,"touchend touchcancel",this._onTouchEnd,this),U(t)}},_onTouchMove:function(t){if(!(!t.touches||t.touches.length!==2||!this._zooming)){var e=this._map,i=e.mouseEventToContainerPoint(t.touches[0]),n=e.mouseEventToContainerPoint(t.touches[1]),o=i.distanceTo(n)/this._startDist;if(this._zoom=e.getScaleZoom(o,this._startZoom),!e.options.bounceAtZoomLimits&&(this._zoom<e.getMinZoom()&&o<1||this._zoom>e.getMaxZoom()&&o>1)&&(this._zoom=e._limitZoom(this._zoom)),e.options.touchZoom==="center"){if(this._center=this._startLatLng,o===1)return}else{var s=i._add(n)._divideBy(2)._subtract(this._centerPoint);if(o===1&&s.x===0&&s.y===0)return;this._center=e.unproject(e.project(this._pinchStartLatLng,this._zoom).subtract(s),this._zoom)}this._moved||(e._moveStart(!0,!1),this._moved=!0),ot(this._animRequest);var l=d(e._move,e,this._center,this._zoom,{pinch:!0,round:!1},void 0);this._animRequest=Q(l,this,!0),U(t)}},_onTouchEnd:function(){if(!this._moved||!this._zooming){this._zooming=!1;return}this._zooming=!1,ot(this._animRequest),$(document,"touchmove",this._onTouchMove,this),$(document,"touchend touchcancel",this._onTouchEnd,this),this._map.options.zoomAnimation?this._map._animateZoom(this._center,this._map._limitZoom(this._zoom),!0,this._map.options.zoomSnap):this._map._resetView(this._center,this._map._limitZoom(this._zoom))}});O.addInitHook("addHandler","touchZoom",Bn),O.BoxZoom=Cn,O.DoubleClickZoom=En,O.Drag=An,O.Keyboard=On,O.ScrollWheelZoom=Zn,O.TapHold=In,O.TouchZoom=Bn,c.Bounds=N,c.Browser=w,c.CRS=yt,c.Canvas=Tn,c.Circle=fi,c.CircleMarker=_e,c.Class=vt,c.Control=ut,c.DivIcon=Pn,c.DivOverlay=_t,c.DomEvent=Co,c.DomUtil=zo,c.Draggable=Tt,c.Evented=qt,c.FeatureGroup=xt,c.GeoJSON=wt,c.GridLayer=ie,c.Handler=mt,c.Icon=Nt,c.ImageOverlay=be,c.LatLng=B,c.LatLngBounds=et,c.Layer=ct,c.LayerGroup=Rt,c.LineUtil=Wo,c.Map=O,c.Marker=me,c.Mixin=$o,c.Path=Mt,c.Point=M,c.PolyUtil=Ro,c.Polygon=Dt,c.Polyline=bt,c.Popup=we,c.PosAnimation=sn,c.Projection=qo,c.Rectangle=Sn,c.Renderer=Pt,c.SVG=oe,c.SVGOverlay=wn,c.TileLayer=Ft,c.Tooltip=Pe,c.Transformation=Ne,c.Util=Kn,c.VideoOverlay=bn,c.bind=d,c.bounds=tt,c.canvas=Mn,c.circle=Xo,c.circleMarker=Jo,c.control=Qt,c.divIcon=rs,c.extend=a,c.featureGroup=Vo,c.geoJSON=xn,c.geoJson=es,c.gridLayer=ls,c.icon=Ko,c.imageOverlay=is,c.latLng=A,c.latLngBounds=F,c.layerGroup=Go,c.map=Eo,c.marker=Yo,c.point=k,c.polygon=ts,c.polyline=Qo,c.popup=ss,c.rectangle=cs,c.setOptions=T,c.stamp=p,c.svg=zn,c.svgOverlay=os,c.tileLayer=Ln,c.tooltip=as,c.transformation=jt,c.version=r,c.videoOverlay=ns;var fs=window.L;c.noConflict=function(){return window.L=fs,this},window.L=c}))});var G=Ss(Fn(),1);var Wn=`/* required styles */\r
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
`;var qn=`.expanded .zoomed {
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
`;var vi=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96"><defs><linearGradient id="mtw" x2=".8" y2="1"><stop stop-color="#228aff"/><stop offset="1" stop-color="#093489"/></linearGradient></defs><rect width="96" height="96" rx="23" fill="url(#mtw)"/><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M36 11 9 85M60 11l27 74" stroke="#84ffde" stroke-width="5"/><path d="M48 12v8m0 53v10" stroke="white" stroke-width="5"/><path d="M19 50 25 34Q27 26 36 26H60Q69 26 71 34L77 50V66H19Z" fill="#081e43" stroke="#081e43" stroke-width="10"/><path d="M18 62V50L24 43 29 31Q30 28 35 28H61Q66 28 67 31L72 43 78 50V62ZM25 44H71M24 63v4m48-4v4" stroke="white" stroke-width="5"/><path d="m26 52 7 2m30 0 7-2" stroke="#72ffcd" stroke-width="5"/></g></svg>
`;var jn="motor_traffic_watch_za",se="motor-traffic-watch-za",xi=["Overview","Live Traffic","My Routes","Incidents","Cameras","Statistics","Settings"],Ee=["M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z","M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15","M5 15a3 3 0 1 1 0 6 3 3 0 1 1 0-6M19 3a3 3 0 1 1 0 6 3 3 0 1 1 0-6M8 18h9a3 3 0 0 0 0-6H7a3 3 0 0 1 0-6h9","M12 3 1 21h22zM12 10v4m0 3v.2","M3 6h12v12H3zM15 10l6-3v10l-6-3z","M4 21V12m8 9V3m8 18V8","M4 6h4m4 0h8M4 12h10m4 0h2M4 18h2m4 0h10M8 4h4v4H8zM14 10h4v4h-4zM6 16h4v4H6z","M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5","M12 3v18M3 12h18","M4 9h16v7H4zM5 16v4m14-4v4M4 9l3-5h10l3 5M7 12h1m8 0h1","M10 4 6 20m8-16 4 16M12 4v4m0 4v2m0 4v2"],Os=["view-dashboard-outline","map-outline","map-marker-path","alert-outline","cctv","chart-bar","tune","fullscreen","plus","car-outline","road-variant","dots-horizontal","crosshairs-gps","layers-outline","star-outline","home-outline","magnify","car-emergency","minus-circle-outline","traffic-cone","traffic-light","weather-pouring","car-multiple","clock-outline","star","road-variant"];Ee.push("M4 12h1m6 0h1m6 0h1","M12 2v4m0 12v4M2 12h4m12 0h4M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M13 12h-2","M2 8l10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5","M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z","M2 11l10-8 10 8M5 10v11h14V10M10 21v-7h4v7","M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6","M3 12h18v7H3zM4 12l3-5h10l3 5M12 5V2M4 4l1 1m15-1-1 1M6 15h1m10 0h1","M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M6 12h12","M3 21h18M5 21l6-18h2l6 18M9 10h6M7 15h10","M7 2h10v20H7zM12 6h.1M12 12h.1M12 18h.1","M6 14a4 4 0 0 1 0-8 6 6 0 0 1 11 1 4 4 0 0 1 0 8M8 16l-2 5m7-5-2 5m7-5-2 5",Ee[9],"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2","M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z",Ee[10]);var Me=c=>({Accident:17,"Road closure":18,"Lane closure":25,Roadworks:19,"Traffic light failure":20,Weather:21,Flood:21,Congestion:22,"Broken-down vehicle":9})[c]??3,bi={auto:"Home Assistant (default)",midnight:"Midnight",light:"Light",charcoal:"Dark"},Vn=c=>({...Oe.getStubConfig(),...c,theme:c.theme==="dark"?"midnight":Object.hasOwn(bi,c.theme)?c.theme:"auto"}),Lt=c=>customElements.get("ha-icon")?`<ha-icon aria-hidden="true" class="ico" icon="mdi:${Os[c]}"></ha-icon>`:'<svg aria-hidden="true" class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+Ee[c]+'"/></svg>',b=c=>String(c??"\u2014").replace(/[&<>"']/g,r=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[r]),X=(c,r=!1)=>{if(!c)return"\u2014";let a=new Date(typeof c=="number"?c*1e3:c);return isNaN(+a)?b(c):a.toLocaleString("en-ZA",{timeZone:"Africa/Johannesburg",hour:"2-digit",minute:"2-digit",hourCycle:"h23",...r?{day:"numeric",month:"short"}:{}})},Ae={"Free flow":"#14bf8d",Moderate:"#f6ab27",Heavy:"#ee4c49",Severe:"#9c113a",Unknown:"#8694a8"},wi=c=>({"Free flow":"mint",Moderate:"amber",Heavy:"red",Severe:"severe",Unknown:"muted",Available:"mint",Idle:"muted",Major:"red","Road closure":"red",Accident:"red"})[c]||"blue",gt=(c,r=wi(c))=>'<span class="tag" style="--t:var(--'+r+')"><i class="dot"></i>'+b(c)+"</span>",V=c=>c==null?"\u2014":Math.round(c*10)/10+" min",E=(c,r,a="",h=-1)=>'<button type="button" data-do="'+b(c)+'" class="'+a+'">'+(h<0?"":Lt(h))+r+"</button>",ze=(c,r="blue")=>'<span class="tile" style="--t:var(--'+r+')">'+Lt(c)+"</span>",Y=c=>'<div class="empty">'+c+"</div>",Zt=c=>'<div class="info">'+Object.entries(c).map(([r,a])=>"<div><small>"+b(r)+"</small><b>"+b(a)+"</b></div>").join("")+"</div>",Un=c=>`<div class="gauge"><svg viewBox="0 0 110 94"><path d="M22 81a42 42 0 1 1 66 0" stroke="var(--line)" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M22 81a42 42 0 1 1 66 0" pathLength="100" stroke="${Ae[c.level]}" stroke-dasharray="${Math.min(100,(c.speed||0)/1.2)} 100" stroke-width="9" stroke-linecap="round" fill="none"/></svg><b>${c.speed??"\u2014"}</b><small>km/h avg</small></div>`,Se=c=>{let r=Math.floor((Date.now()/1e3-c)/60);return c?r<1?"just now":r<60?r+" min ago":r<1440?Math.floor(r/60)+" h ago":Math.floor(r/1440)+" d ago":"unknown"},yi=c=>c==null?"":gt(c>0?"+"+V(c):"No delay",c>=10?"red":c>0?"amber":"mint"),Gn='<div class="skeleton" aria-hidden="true"><i></i><i></i><i></i><i></i></div>',lt=c=>c?c.join(", "):"Home",zt=(c,r,a,h="text",d="")=>`<label>${r}<input name="${c}" type="${h}" value="${b(a)}" ${d} required></label>`,Ce=c=>{if(!c||c.toLowerCase().trim()==="home")return null;let r=c.split(",").map(Number);if(r.length!==2||!r.every(Number.isFinite))throw Error("Use latitude, longitude or Home");return r},Oe=class extends HTMLElement{static getConfigElement(){return document.createElement(se+"-editor")}static getStubConfig(){return{theme:"auto",compact:!1,home:!0,tiles:!0,tab:"Overview"}}getCardSize(){return 12}getGridOptions(){return{columns:36,rows:"auto",min_columns:6}}constructor(){super(),this.attachShadow({mode:"open"}),this.tab=0,this.layers={routes:!0,roads:!0,events:!0,cameras:!0,radius:!0},this.hiddenKinds=new Set,this.mapStyle="auto",this.photos=new Map,this.filter="All",this.origin="home",this.nearMode=!1,this.gpsPending=!1,this.resumeNear=()=>{!document.hidden&&this.nearMode&&this.read()},this.revision=0,this.shadowRoot.innerHTML="<style>"+Wn.replace(/url\([^)]+\)/g,"none")+`
`+qn+"</style><main></main>",this.main=this.shadowRoot.querySelector("main"),this.main.addEventListener("click",r=>{let a=r.target.closest("[data-do]");a&&this.action(a.dataset.do,a)}),this.main.addEventListener("submit",r=>{r.preventDefault(),this.submit(r.target)}),this.main.addEventListener("input",r=>{r.target.name==="query"&&(this.query=r.target.value)}),this.main.addEventListener("change",r=>{let a=r.target;if(a.dataset.layer){this.layers[a.dataset.layer]=a.checked;let h=this.main.querySelector("fieldset");h&&(h.disabled=!this.layers.events),this.draw()}a.dataset.kind&&(a.checked?this.hiddenKinds.delete(a.dataset.kind):this.hiddenKinds.add(a.dataset.kind),this.draw()),a.name==="mapStyle"&&(this.mapStyle=a.value,this.theme()),a.name==="radius"&&!this.busy&&(this.nearRadius=Number(a.value)||void 0,this.revision++,this.view=this.nearData=this.nearError=null,this.render(),this.readNear()),a.name==="origin"&&!this.busy&&(this.origin=a.value),a.name==="filter"&&(this.filter=a.value,this.render())})}setConfig(r){this.config=Vn(r),this.toggleAttribute("compact",!!this.config.compact),this.tab=Math.max(0,xi.indexOf(r.tab)),this.resetMode(!1),this.theme(),this.render()}set hass(r){this._h&&this._h.user?.id!==r.user?.id&&(this.resetMode(!1),this.photos.clear(),this.data=null,this.tab=0,this.started=!1,this.render()),this._h=r,this.theme(),!this.started&&this.isConnected&&this.start()}theme(){let r=this.config?.theme??"auto";this.dataset.theme!==r&&(this.dataset.theme=r);let a=r==="light"||r==="auto"&&this._h?.themes?.darkMode!==!0;this.toggleAttribute("light",a),this.toggleAttribute("dark-map",this.mapStyle==="dark"||this.mapStyle==="auto"&&!a)}connectedCallback(){this._h&&this.start()}disconnectedCallback(){this.started=!1,document.removeEventListener("visibilitychange",this.resumeNear),this.resetMode(!1),clearInterval(this.timer),this.cleanup()}cleanup(){this.resize?.disconnect(),this.map?.remove(),this.group=this.incidentGroup=null,this.map=null}start(){this.started||(this.started=!0,document.addEventListener("visibilitychange",this.resumeNear),this.read(),this.scheduleReads())}scheduleReads(){clearInterval(this.timer),this.started&&(this.timer=setInterval(()=>{document.hidden||(this.updateTimes(),this.read())},this.gpsPending?5e3:3e4))}setPending(r){this.gpsPending!==r&&(this.gpsPending=r,this.scheduleReads())}call(r,a={}){return this._h.callWS({type:jn+"/card",action:r,item:a})}async read(){if(this.busy||this.editing||this.shadowRoot.activeElement?.matches("input:not([type=checkbox]),select:not([name=mapStyle])")||this.shadowRoot.fullscreenElement||this.main.classList.contains("expanded")||this.preview||this.results?.length||this.selected&&this.tab===1)return;if(this.nearMode)return this.readNear();let r=this.revision;try{let a=await this.call("read");if(r!==this.revision||this.preview||this.results?.length||this.busy||this.editing||!this.isConnected||this.shadowRoot.activeElement?.matches("input:not([type=checkbox]),select:not([name=mapStyle])")||this.shadowRoot.fullscreenElement||this.main.classList.contains("expanded"))return;let h=this.data?.checked!==a.checked||Date.now()/1e3-a.checked>180||this.tab===6||this.offline||!this.map&&this.tab<2;this.data=a,this.offline=!1,h&&this.render()}catch{if(r!==this.revision)return;this.offline=!0,this.render()}}resetMode(r){this.revision++,this.setPending(!1),this.nearMode=r,this.nearRadius=void 0,this.more=!1,this.activeOnly=!1,this.query=this.nearData=this.nearError=this.preview=this.results=this.selected=this.destName=this.view=this.focus=this.editing=null,this.filter="All",this.origin=r?"gps":"home"}async readNear(){if(!this.nearMode||!this.data?.near_enabled||this.nearRead===this.revision)return;let r=++this.revision;this.nearRead=r;try{let a=await this.call("near",{near_view:!document.hidden,...this.nearRadius?{radius:this.nearRadius}:{}});if(r!==this.revision||this.busy||this.preview||this.selected||this.results?.length||!this.isConnected)return;let h=this.nearData;if(this.setPending(!1),h?.updated===a.updated&&h?.last===a.last&&h?.notice===a.notice&&h?.radius===a.radius&&h?.configured_radius===a.configured_radius&&h?.accuracy===a.accuracy&&h?.notifications===a.notifications)return;(h?.updated!==a.updated||h?.radius!==a.radius)&&(this.view=null),this.nearData=a,this.nearError=null}catch(a){if(r!==this.revision)return;let h=a.code==="gps_pending";if(h&&this.gpsPending&&this.nearError===a.message)return;this.setPending(h),this.nearData=null,this.nearError=a.message||"Near Me unavailable"}finally{this.nearRead===r&&(this.nearRead=null)}this.render()}updateTimes(){for(let r of this.main.querySelectorAll("[data-ts]")){let a=+r.dataset.ts,h=r.classList.contains("gps-age")&&Date.now()/1e3-a>900;r.textContent=h?"Expired \xB7 "+Se(a):Se(a),r.classList.toggle("expired",h)}}header(r,a,h,d){return`<header>${vi}<div class="grow"><h1>Motor Traffic Watch ZA</h1><div class="sub status"><span style="--t:var(--${a})"><i class="dot"></i> ${r}</span>${h?`<span title="${X(h,!0)} SAST">Updated <span data-ts="${h}">${Se(h)}</span></span>`:""}${d?`<span>${d} km</span>`:""}</div></div>${this.modeSwitch()}</header>`}navigation(r){let a=(d,g=xi[d])=>E("tab:"+d,g,this.tab===d?"active":"",d),h=[...r.camera_access?[4]:[],5,6].map(d=>a(d)).join("");return`<nav aria-label="Traffic views">${a(0)}${a(1,'<span class="wide">Live Traffic</span><span class="narrow">Map</span>')}${a(2,'<span class="wide">My Routes</span><span class="narrow">Routes</span>')}${a(3)}<div class="wide">${h}</div><button class="narrow ${this.tab>=4||this.more?"active":""}" aria-expanded="${!!this.more}" data-do="more">${Lt(11)}More</button></nav>${this.more?`<div class="narrow extras">${h}</div>`:""}`}modeSwitch(){return`<div class="modes" role="group" aria-label="Monitoring area"><button data-do="mode:home" aria-pressed="${!this.nearMode}">${Lt(15)}Home</button><button data-do="mode:near" aria-pressed="${this.nearMode}">${Lt(12)} Near Me</button></div>`}renderNear(){let r=this.nearData,a=this.data.gps_refresh,h=this.nearError||(this.data.near_enabled?a?"Checking GPS and waiting for a fresh phone report if needed\u2026":"Checking phone location\u2026":"Choose your Companion App tracker in the integration options. Near Me requires permission to read that tracker."),d=[...this.main.querySelectorAll("details[open]")].map(v=>v.dataset.key),g=r?.configured_radius??r?.radius,p=this.gpsPending||!this.nearError&&!r&&this.data.near_enabled;if(this.main.innerHTML=`${this.header(r?"Near Me":p?"Checking GPS":"Near Me unavailable",r?"mint":"amber",r?.last,r?.radius)}
      <div class="error" role="alert" style="color:var(--amber)"></div>
      ${typeof a=="boolean"?`<div class="row"><button type="button" data-do="gps-refresh" aria-pressed="${a}">Silent GPS refresh \xB7 ${a?"On":"Off"}</button><small class="grow">Requests a fresh location when GPS expires. Alert settings stay separate.</small></div>`:""}
      ${r?`<div class="stack">
        <div class="row gps">
          <div><strong>${r.events.length} nearby report${r.events.length===1?"":"s"}</strong>
          <small>GPS \xB7 ${X(r.updated)} SAST${r.accuracy?" \xB7 \xB1"+Math.round(r.accuracy)+" m":""} \xB7 <span class="gps-age" data-ts="${r.updated}">${Se(r.updated)}</span></small>
          <small>Traffic \xB7 ${X(r.last)} SAST</small></div>
          ${this.preview||this.selected||this.results?.length?"":`<label>View radius<select name="radius"><option value="">Default (${g} km)</option>${Array.from({length:45},(v,x)=>`<option value="${x+1}" ${this.nearRadius===x+1?"selected":""}>${x+1} km</option>`).join("")}</select></label>`}
          ${gt(r.notifications?"Proximity alerts on \xB7 "+g+" km":"Proximity alerts off",r.notifications?"mint":"muted")}
        </div>
        ${r.notice?Y(b(r.notice)):""}
        ${this.mapBox(!0)}
        ${this.preview?"":this.incidents(r)}
      </div><footer><span>${r.provider==="tomtom"?"\xA9 TomTom":"SANRAL i-TRAFFIC"}${this.preview&&r.provider!=="tomtom"?" \xB7 \xA9 TomTom Routing":""}</span><span>v${b(this.data.version)}</span></footer>`:`<div class="message ${p?"waiting":""}" role="status">${b(h)}${this.gpsPending?"<br>Near Me checks Home Assistant every 5 seconds while visible. The map will return automatically.":""}</div>${p?Gn:""}<div class="actions">${this.nearRadius?E("reset-radius","Use configured radius"):""}${this.nearError&&!this.gpsPending?E("retry","Retry"):""}<a href="/config/integrations/integration/motor_traffic_watch_za">Integration options</a></div>`}`,r){this.updateTimes();for(let v of this.main.querySelectorAll("details"))v.open=d.includes(v.dataset.key);this.initMap()}}error(r){let a=this.main.querySelector(".error");a&&(a.textContent=r.message||"Request failed")}async save(r,a){this.busy=!0;try{this.data=await this.call(r,a),this.editing=null,this.render()}finally{this.busy=!1}}async action(r,a){if(this.busy)return;let[h,d]=r.split(":"),g=this.data;try{if(h==="reset-radius"){this.nearRadius=void 0,this.nearError=null,this.render(),await this.readNear();return}if(h==="more"){this.more=!this.more;let p=this.main.querySelector("nav");p.nextElementSibling?.matches(".extras")&&p.nextElementSibling.remove(),p.outerHTML=this.navigation(g),this.main.querySelector("[data-do=more]").focus({preventScroll:!0});return}if(h==="mode"){if(d==="near"===this.nearMode)return;this.resetMode(d==="near"),this.tab=this.nearMode?1:0,this.render(),await this.read();return}if(h==="gps-refresh"){let p=++this.revision;this.busy=!0;try{let v=await this.call("set_gps_refresh",{enabled:!g.gps_refresh});if(p!==this.revision||!this.isConnected)return;g.gps_refresh=v.gps_refresh,this.setPending(!1),this.nearError=null,this.render()}finally{this.busy=!1}await this.read();return}if(h==="check"){this.busy=!0;let p=++this.revision;this.main.querySelector(".error").textContent="Checking route\u2026";try{let v=await this.call("check_route",{origin:this.origin,destination:this.selected,near_view:this.nearMode&&!document.hidden});if(p!==this.revision||!this.isConnected)return;this.preview=v,this.view=null,this.render()}finally{this.busy=!1}return}if(h==="cleartrip"){this.query=null,this.preview=this.selected=this.destName=this.results=this.view=null,this.render(),await this.read();return}if(h==="hazard"){let p=this.preview.hazards[d];this.map.fitBounds(p.line,{maxZoom:15,padding:[30,30]}),this.map.getContainer().scrollIntoView({block:"center"});return}if(h==="tab"&&(this.preview=this.destName=null,this.results=null,this.more=!1,this.query=null,this.activeOnly=r==="tab:2:active",this.tab=+d,this.editing=null,this.focus=null,this.selected=null,this.view=null,this.filter=r==="tab:3:closures"?g.provider==="tomtom"&&g.closures?.certain_sections!=null?"Certain closures":"Road closure":r==="tab:3:probable"?"Probable closures":"All"),h==="retry"){await this.read();return}if(h==="exit"){this.main.classList.remove("expanded"),this.main.querySelector(".zoomed")?.classList.remove("zoomed"),a.remove();return}if(h==="full"){let p=d==="map"?this.map.getContainer():a;p.requestFullscreen&&document.fullscreenEnabled?await p.requestFullscreen():(this.main.classList.add("expanded"),p.classList.add("zoomed"),this.main.insertAdjacentHTML("beforeend",E("exit","Close","exit")));return}if(h==="fit"){if(this.view=null,this.preview){this.render();return}this.query=this.results=this.destName=null,this.focus=null,this.selected=null}if(h==="view"&&(this.tab=1,this.layers.routes=!0,this.selected=null,this.focus=g.routes[d],this.view=null),h==="pin"){this.tab=1;let p=(this.nearMode?this.nearData:g).events[d];this.selected=p.point,this.destName=p.road,this.view=null}if(h==="layers"){this.showLayers=!this.showLayers,this.main.querySelector(".layer-options").hidden=!this.showLayers,a.setAttribute("aria-expanded",this.showLayers);return}if(h==="cancel-place"){this.selection();return}if(h==="favourite"){let p=this.places(),v=p.findIndex(x=>lt(x.point)===lt(this.selected));if(v>=0)p.splice(v,1),this.savePlaces(p);else{let x=this.main.querySelector(".selection");x.innerHTML=`<form class="actions maptools" id="place">${zt("name","Favourite name \xB7 this browser only",(this.destName||"").slice(0,80),"text",'maxlength="80" autocomplete="off"')}<button class="primary">Save</button>${E("cancel-place","Cancel","plain")}</form>`,x.querySelector("input").select()}return}if(h==="place"){let p=this.places()[d];if(!p)throw Error("Favourite unavailable. Refresh the card.");this.selected=p.point,this.destName=p.name,this.results=this.view=this.query=null}if(h==="found"&&(this.query=null,this.selected=this.results[d].point,this.destName=this.results[d].name,this.results=null,this.view=null),(h==="road"||h==="route")&&(this.activeOnly=!1,this.tab=2,this.editing={type:h,value:d==="here"?h==="route"?{destination:this.selected}:{point:this.selected}:g[h+"s"][d]||{}}),h==="cancel"&&(this.editing=null),h==="delroute"||h==="delroad"){confirm("Remove this favourite and its history?")&&await this.save("delete_"+h.slice(3),{id:d});return}if(h==="trip"){let p=prompt("Completed journey in minutes");if(!p)return;let v=prompt("Minutes lost to congestion during this trip");if(v===null)return;if(!Number.isInteger(+p)||!Number.isInteger(+v)||+p<=0||+p>1440||+v<0||+v>+p)throw Error("Use whole minutes, with delay no longer than the trip");this.tab=5,await this.save("trip",{id:d,duration:+p,delay:+v});return}if(h==="star"){await this.save("camera",{id:g.cameras[d].id});return}if(h==="photo"){await this.photo(g.cameras[d]);return}h==="cam"&&(this.tab=4,this.cam=g.cameras[d].id),this.render(),(h==="pin"||h==="view")&&this.map?.getContainer().scrollIntoView({block:"nearest"})}catch(p){this.error(p)}}async photo(r){let a=this.main.querySelector('[data-photo="'+this.data.cameras.indexOf(r)+'"]');if(!(!a||!r.enabled))try{let h=this.photos.get(r.id);(!h||Date.now()/1e3-h.checked>=180)&&(a.textContent="Checking image\u2026",h=await this.call("snapshot",{id:r.id}),this.photos.set(r.id,h)),a.innerHTML=`<button type="button" class="plain" data-do="full:photo" aria-label="Fullscreen snapshot"><img class="photo" alt="${b(r.name)}" src="${b(h.src)}"></button><small>${h.stale?"Possibly stale \xB7 ":""}Modified ${X(h.modified,!0)} \xB7 checked ${X(h.checked)}</small>`,a.querySelector("img").onerror=()=>{a.textContent="Image unavailable"}}catch(h){a.textContent=h.message||"Image unavailable"}}async submit(r){if(this.busy)return;let a=new FormData(r),h=Object.fromEntries(a);try{if(r.id==="place"){let d=h.name.trim();if(!d)throw Error("Enter a favourite name.");let g=this.places().filter(p=>lt(p.point)!==lt(this.selected));this.destName=d,this.savePlaces([...g,{name:d,point:this.selected}]);return}if(r.id==="search"){if(this.results=this.destName=this.selected=null,this.origin=h.origin||this.origin,/^-?[\d.]+\s*,/.test(h.query))this.selected=Ce(h.query),this.view=null;else{this.busy=!0;let d=++this.revision;this.main.querySelector(".error").textContent="Searching\u2026";let g=await this.call("search",{...h,near_view:this.nearMode&&!document.hidden});if(d!==this.revision||!this.isConnected)return;this.results=g}this.render();return}this.editing.value.id&&(h.id=this.editing.value.id),r.id==="route"?(h.origin=Ce(h.origin),h.destination=Ce(h.destination),h.days=a.getAll("day").map(Number)):h.point=Ce(h.point),await this.save(r.id,h)}catch(d){this.error(d)}finally{this.busy=!1}}render(){this.main.classList.remove("expanded");let r=this.data;if(this.cleanup(),!r||this.offline){this.main.innerHTML="<header>"+vi+"<h1>Motor Traffic Watch ZA</h1></header>"+Y(this.offline?"Traffic unavailable \xB7 Check Home Assistant and the integration.":"Connecting to Home Assistant\u2026")+(this.offline?E("retry","Retry"):Gn);return}if(this.nearMode)return this.renderNear();this.tab===4&&!r.camera_access&&(this.tab=0);let a=Date.now()/1e3-r.checked>180,h=a?"Delayed":r.errors.length?"Partial data":r.covered?"Monitoring":r.routes.some(g=>g.at)?"Routes only":"Map only",d=[...this.main.querySelectorAll("details[open]")].map(g=>g.dataset.key);this.main.innerHTML=`${this.header(h,a||r.errors.length?"amber":h==="Map only"?"blue":"mint",r.checked,r.radius)}
    ${this.navigation(r)}
    <div class="error" role="alert" style="color:var(--amber)"></div>
    ${a?'<div class="message">Refresh delayed. Values below are from the last check.</div>':""}
    ${r.errors.length?'<div class="message">'+r.errors.map(b).join(" \xB7 ")+"</div>":""}
    ${[()=>this.overview(r),()=>this.mapBox(!0),()=>this.routes(r),()=>this.incidents(r),()=>this.cameras(r),()=>this.stats(r),()=>this.settings(r)][this.tab]()}
    <footer><span>Last successful request \xB7 ${X(r.last,!0)} SAST</span><span>${r.routing?"\xA9 TomTom \xB7 ":""}${r.provider==="itraffic"||r.camera_access?"SANRAL i-TRAFFIC \xB7 ":""}v${b(r.version)}</span></footer>`;for(let g of this.main.querySelectorAll("details"))d.includes(g.dataset.key)&&(g.open=!0);if(this.tab<2&&this.initMap(),this.tab===4)for(let g of r.cameras)(r.favourites.includes(g.id)||this.photos.has(g.id))&&this.photo(g)}overview(r){let a=(x,_,I,K,R)=>`<button class="box metric" data-do="tab:${x}">${ze(_,R)}<div><b>${I}</b><span>${K}</span></div></button>`,h=x=>r.covered?r.events.filter(_=>!x||x===_.kind).length:"\u2014",d=r.closures,g=r.provider==="tomtom"&&d?.probable_sections!=null,p=g?"Certain closures":"Road closures",v=[a("2:active",9,r.routes.filter(x=>x.at).length,"Active routes"),a(3,3,h(),"Incidents","amber"),a("3:closures",18,g?d.certain_sections:d?.sections??h("Road closure"),p,"red")];return g&&v.push(a("3:probable",3,d.probable_sections,"Probable closures","amber")),`<div class="metrics${g?" four":""}">${v.join("")}</div>
    <div class="split"><div class="stack">${this.mapBox(!1)}
    <section><div class="row"><h2>Nearby incidents</h2>${E("tab:3","View all \u2192","plain")}</div>${r.events.slice(0,4).map((x,_)=>`<button class="item" data-do="pin:${_}">${ze(Me(x.kind),wi(x.kind))}<div class="grow">${b(x.kind)} \xB7 ${b(x.road)}<small>${b(x.location)}</small></div><small>${x.km} km</small></button>`).join("")||this.noReports()}</section></div>
    <div class="stack"><section><div class="row"><h2>My routes</h2>${E("tab:2","Manage","plain")}</div>
    ${r.routes.slice(0,3).map((x,_)=>`<button class="item" data-do="view:${_}">${Un(x)}<div class="grow">${b(x.name)}<div class="num">${V(x.minutes)}</div><small>${x.error?b(x.error):"ETA "+X(x.arrival)+" "}</small><div class="actions">${gt(x.level)}${x.error?"":yi(x.delay)}</div></div></button>`).join("")||Y("Save a journey to monitor its travel time.")+E("route","Add route","primary",8)}</section>
    <section><div class="row"><h2>Favourite roads</h2>${E("road","Add","plain",8)}</div>${this.roadList(!1)}</section></div></div>`}noReports(){return Y((this.nearMode?this.nearData:this.data).covered?"No reports returned in this radius.":"Incident data unavailable. Check your provider in Settings.")}roadList(r){return this.data.roads.map((a,h)=>`<div class="item">${ze(10)}<div class="grow"><b>${b(a.name)}</b><small>${a.speed!=null?a.speed+" km/h \xB7 ":""}${a.count??"\u2014"} ${a.count===1?"report":"reports"}</small></div>${gt(a.status)}${r?E("road:"+h,"Edit","plain"):""}</div>`).join("")||Y("Track a highway, local road or interchange.")}tripPanel(){let r=this.preview;return`<div class="stack journey">
      <div class="row"><h3>${this.origin==="gps"?"Companion GPS":"Home"} \u2192 ${b(this.destName||lt(this.selected))}</h3><div class="actions">${E("check","Recheck")}${E("cleartrip","Close route")}</div></div>
      ${yi(r.traffic_delay??r.delay)}
      ${Zt({Distance:r.km+" km","Travel time":V(r.minutes),Arrival:X(r.arrival)+" SAST",[r.traffic_delay!=null?"Traffic delay":"Extra vs "+(r.baseline||"normal")]:V(r.traffic_delay??r.delay)})}
      <small>TomTom Routing \xB7 ${X(r.at,!0)} SAST \xB7 Snapshot of the primary route</small>
      <h3>On this route \xB7 ${r.hazards.length}</h3>
      ${r.hazards.map((a,h)=>E("hazard:"+h,`<b>${h+1} \xB7 ${b(a.kind)}</b><span>${a.start_km} km from start${a.delay!=null?" \xB7 "+V(a.delay)+" delay":""}</span>`,"item")).join("")||Y("TomTom reported no traffic sections on this route.")}
      <small>Only issues assigned to the suggested route are shown. Nearby roads and closures the route avoids are excluded.</small>
    </div>`}get favouritesKey(){return this._h.user?.id?jn+".places."+this._h.user.id:null}places(){try{return JSON.parse(localStorage.getItem(this.favouritesKey)||"[]").filter(a=>typeof a?.name=="string"&&Array.isArray(a.point)&&a.point.length===2&&a.point.every(Number.isFinite))}catch{return[]}}savePlaces(r){try{localStorage.setItem(this.favouritesKey,JSON.stringify(r))}catch{throw Error("This browser could not save favourites. Check site storage.")}this.main.querySelector(".error").textContent="",this.main.querySelector(".places").innerHTML=this.placeList(),this.selection()}placeList(){return this.favouritesKey?this.places().map((r,a)=>E("place:"+a,b(r.name),"place",24)).join(""):""}layerOptions(){let r=this.nearMode?this.nearData:this.data,a={events:"Incidents",radius:"Radius"};this.nearMode||(a.routes="Routes",a.roads="Watched roads",r.camera_access&&(a.cameras="Cameras"));let h=new Set(r.events.map(d=>d.kind));if(!this.nearMode)for(let d of r.routes)for(let g of d.hazards||[])h.add(g.kind);return`<div class="layer-options maptools" ${this.showLayers?"":"hidden"}>
    <div class="actions">${Object.entries(a).map(([d,g])=>`<label><input type="checkbox" data-layer="${d}" ${this.layers[d]?"checked":""}>${g}</label>`).join("")}
    ${this.config.tiles?`<label>Map style<select name="mapStyle">${["auto","light","dark"].map(d=>`<option value="${d}" ${this.mapStyle===d?"selected":""}>${d==="auto"?"Follow card":d==="dark"?"Dark":"Light"}</option>`).join("")}</select></label>`:""}</div>
    ${h.size?`<fieldset class="actions" ${this.layers.events?"":"disabled"}><legend>Incident types</legend>${[...h].sort().map(d=>`<label><input type="checkbox" data-kind="${b(d)}" ${this.hiddenKinds.has(d)?"":"checked"}>${Lt(Me(d))}${b(d)}</label>`).join("")}</fieldset>`:""}
    </div>`}mapBox(r){let a=this.preview?"":`<button type="button" data-do="layers" class="plain" aria-expanded="${!!this.showLayers}">${Lt(13)}Layers</button>`;return`<section class="${r?"live":""}"><div class="row maphead"><h2>${this.preview?"Route check":"Traffic map"}</h2><div class="actions">${a}${r?E("fit",this.nearMode&&!this.preview?"Centre on me":"Recenter","plain",12):E("tab:1","Explore","plain",1)}${E("full:map","Full","",7)}</div></div>
    ${r&&!this.preview?`<form id="search" class="actions maptools">
        <label>From <select name="origin" aria-label="Start location"><option value="home">Home</option>${this.data.near_enabled?`<option value="gps" ${this.origin==="gps"?"selected":""}>Companion GPS</option>`:""}</select></label>
        <input class="grow" aria-label="Search" placeholder="Destination or lat, lon" name="query" required maxlength="120" value="${b(this.query||"")}"><button class="primary">${Lt(16)}Search</button></form>
    ${this.results?this.results.map((h,d)=>E("found:"+d,b(h.name),"item")).join("")||Y("No results"):""}
    <div class="actions places">${this.placeList()}</div>
    <div class="selection"></div>`:""}
    ${this.preview?"":this.layerOptions()}
    <div class="map"></div>
    ${this.preview?this.tripPanel():`<div class="legend">${this.nearMode?"Blue marker \xB7 Companion GPS":Object.entries(Ae).map(([h,d])=>'<span><i style="background:'+d+'"></i>'+h+"</span>").join("")}</div>
    <p class="sub">${this.nearMode?"Distances are measured to the nearest reported road segment.":"Colours show route averages and sampled segments only."}${r?" Tap the map to select a destination.":""}</p>`}
    </section>`}selection(){if(this.tab!==1||this.preview)return;let r=this.main.querySelector(".selection"),a=this.favouritesKey&&this.selected&&this.places().some(h=>lt(h.point)===lt(this.selected));r.innerHTML=this.selected?`<div class="row maptools"><small>${b(this.destName||lt(this.selected))}</small><div class="actions">${E("check","Check route","primary",2)}${this.favouritesKey?E("favourite",a?"Remove favourite":"Save favourite","",a?24:14):""}${this.nearMode?"":E("route:here","Route here","",1)+E("road:here","Watch segment","",8)}${E("cleartrip","Clear","plain")}</div></div>`:""}addBaseMap(r){let a=g=>{if(this.map!==r)return;let p=r.getContainer(),v=p.parentElement.querySelector(".maperr");v||(v=document.createElement("small"),v.className="maperr",v.setAttribute("role","status"),p.after(v)),v.textContent=g};if(this.tileDenial){a(this.tileDenial);return}let h=G.default.gridLayer({maxZoom:19,updateWhenIdle:!0,updateWhenZooming:!1,attribution:'\xA9 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'}),d=new Map;h.on("tileunload",({tile:g})=>d.get(g)?.abort()),h.createTile=({x:g,y:p,z:v},x)=>{let _=document.createElement("img");_.alt="";let I=new AbortController;return d.set(_,I),(async()=>{let R;try{let T=await fetch(`https://tile.openstreetmap.org/${v}/${g}/${p}.png`,{referrerPolicy:"strict-origin",credentials:"omit",signal:I.signal});if(!T.ok){if([403,429].includes(T.status)){this.tileDenial=`OpenStreetMap declined map tiles (HTTP ${T.status}). Tile requests paused. Traffic markers remain available. Check browser filtering before reloading.`,a(this.tileDenial),h.remove();return}throw new Error("Map tile request failed")}R=URL.createObjectURL(await T.blob()),_.src=R,await _.decode(),I.signal.aborted||x(null,_)}catch(T){I.signal.aborted||(a("Base tiles unavailable. Check browser connectivity and tile permissions. Traffic markers remain available."),x(T,_))}finally{R&&URL.revokeObjectURL(R),d.delete(_)}})(),_},h.addTo(r)}initMap(){let r=this.nearMode?this.nearData:this.data,a=this.map=G.default.map(this.main.querySelector(".map"),{maxZoom:19,trackResize:!1,scrollWheelZoom:!1,attributionControl:!1,zoomAnimation:!1});G.default.control.attribution({prefix:!1}).addTo(a),this.config.tiles&&this.addBaseMap(a),this.view?a.setView(...this.view):this.preview?a.fitBounds(this.preview.line,{padding:[28,28],maxZoom:15}):this.selected&&this.tab===1?a.setView(this.selected,14):this.focus?.line&&this.tab===1?a.fitBounds(this.focus.line,{padding:[24,24]}):a.fitBounds(G.default.latLng(r.center??r.home).toBounds(r.radius*2e3),{maxZoom:15}),a.on("zoomend",()=>this.drawIncidents()),a.on("moveend",()=>{this.view=[a.getCenter(),a.getZoom()]}),this.tab===1&&!this.preview&&a.on("click",h=>{this.busy||(this.destName=null,this.selected=[h.latlng.lat,h.latlng.lng],this.draw())}),this.resize=new ResizeObserver(()=>{this.map===a&&a.invalidateSize({pan:!1})}),this.resize.observe(a.getContainer()),this.draw()}drawIncidents(){let r=this.map;if(this.incidentGroup?.remove(),this.preview||!this.layers.events)return;let a=this.incidentGroup=G.default.layerGroup().addTo(r),h=this.nearMode?this.nearData:this.data,d=new Map,g=[],p=(v,x)=>{if(this.hiddenKinds.has(v.kind))return;let _=r.project(v.point),I=Math.floor(_.x/44),K=Math.floor(_.y/44),R;for(let T=I-1;T<=I+1&&!R;T++)for(let dt=K-1;dt<=K+1&&!R;dt++)R=d.get(T+","+dt)?.find(Ze=>Ze.anchor.distanceTo(_)<44);if(!R){let T=I+","+K;R={anchor:_,items:[]},d.has(T)||d.set(T,[]),d.get(T).push(R),g.push(R)}R.items.push({point:v.point,kind:v.kind,html:x})};for(let v of h.events)p(v,`<b>${b(v.kind)} \xB7 ${b(v.road)}</b><br>${b(v.description)}<br>${b(v.location)}<br>${v.km} km \xB7 ${b(v.source)}`);if(!this.nearMode&&this.layers.routes)for(let v of h.routes)for(let x of v.hazards||[])p(x,b(x.kind)+" \xB7 "+V(x.delay)+" \xB7 TomTom Routing");for(let{items:v}of g){let x=v[0],_=v.length,I=G.default.latLngBounds(v.map(dt=>dt.point)),K=_>1,R=K?"#2456a6":x.kind==="Road closure"?"#9c113a":x.kind==="Accident"?"#c03333":"#b74d00",T=G.default.marker(x.point,{title:K?_+" reports":x.kind,icon:G.default.divIcon({className:"",iconSize:[36,36],html:`<span class="pin ${K?"cluster":"incident"}" style="--pin:${R}">${K?_:Lt(Me(x.kind))}</span>`})}).addTo(a);K&&r.getZoom()<r.getMaxZoom()&&!I.getNorthEast().equals(I.getSouthWest())?T.on("click",()=>r.setView(I.getCenter(),Math.max(r.getZoom()+1,Math.min(r.getZoom()+3,r.getBoundsZoom(I,!1,[64,64]))))):T.bindPopup(v.map(dt=>dt.html).join("<hr>"),{maxHeight:190,maxWidth:230})}}draw(){let r=this.nearMode?this.nearData:this.data,a=this.map,h=this.layers;this.group?.remove();let d=this.group=G.default.layerGroup().addTo(a),g=(p,v,x,_)=>G.default.marker(p,{title:v,icon:G.default.divIcon({className:"",iconSize:[29,29],html:'<span class="pin" style="--pin:'+x+';width:29px;height:29px">'+v+"</span>"})}).bindPopup(_).addTo(d);if(this.preview){let p=this.preview;G.default.polyline(p.line,{color:"#258aff",weight:6}).addTo(d),g(p.line[0],"A","#1462dc",this.origin==="gps"?"Companion GPS":"Home"),g(p.line.at(-1),"B","#1164d7",b(this.destName||"Destination")),p.hazards.forEach((v,x)=>{let _=b(v.kind)+" \xB7 "+v.start_km+" km from start";G.default.polyline(v.line,{color:"#d93845",weight:8}).bindPopup(_).addTo(d),g(v.point,String(x+1),"#a6173c",_)});return}if(this.nearMode&&g(r.center,"\u25CE","#1462dc","Companion GPS").setZIndexOffset(500),h.radius&&G.default.circle(r.center??r.home,{radius:r.radius*1e3,color:"#258aff",weight:1.7,dashArray:"6 6",fillOpacity:.045,interactive:!1}).addTo(d),!this.nearMode&&h.routes)for(let p of r.routes){if(!p.line){p.destination&&g(p.destination,"\u2022","#677588",b(p.name)+" \xB7 Unavailable");continue}for(let v of[p,...p.alternatives])G.default.polyline(v.line,{color:Ae[v.level],weight:v===p?6:4,dashArray:v===p?null:"6 8",opacity:v===p?.95:.72}).bindPopup(b(p.name)+(v===p?"":" \xB7 Alternative")+"<br>"+V(v.minutes)+" \xB7 "+v.km+" km").addTo(d);g(p.line.at(-1),"\u2691","#1164d7",b(p.name))}if(!this.nearMode&&h.roads)for(let p of r.roads)p.line?G.default.polyline(p.line,{color:Ae[p.level],weight:8}).bindPopup(b(p.name)+" \xB7 "+p.speed+" km/h").addTo(d):p.point&&g(p.point,"?","#677588",b(p.name));!this.nearMode&&this.config.home&&g(r.home,"\u2302","#1462dc","Home"),!this.nearMode&&r.camera_access&&h.cameras&&r.cameras.forEach((p,v)=>g(p.point,"\u25C9","#325a84",b(p.name)+E("cam:"+v,"View camera"))),this.drawIncidents(),this.selected&&this.tab===1&&g(this.selected,"+","#1462dc","Selected location").setZIndexOffset(600),this.selection()}routes(r){if(this.editing){let{type:a,value:h}=this.editing;return`<section><h2>${h.id?"Edit":"Add"} ${a}</h2><form class="stack" id="${a}">
      ${zt("name",a==="route"?"Route name":"Road, section or interchange",h.name||"","text",'maxlength="64"')}
      ${a==="route"?`<small>Use Home or decimal latitude, longitude. Find coordinates in Live Traffic.</small>
      <div class="grid">${zt("origin","From",lt(h.origin))}${zt("destination","To",h.destination===void 0?"":lt(h.destination))}</div>
      <div class="info">${zt("start","Monitor from",h.start||"06:00","time")}${zt("end","Until",h.end||"09:00","time")}${zt("depart","Usual departure",h.depart||"07:30","time")}${zt("threshold","Alert above (min)",h.threshold||45,"number",'min="1" max="1440"')}</div>
      <div class="actions maptools">${"Mon Tue Wed Thu Fri Sat Sun".split(" ").map((d,g)=>`<label><input name="day" type="checkbox" value="${g}" ${(h.days||[0,1,2,3,4]).includes(g)?"checked":""}>${d}</label>`).join("")}</div>
      <small>SAST \xB7 Equal start and end monitor all day. Saving resets this route\u2019s recorded samples.</small>`:`<label>Optional flow sample \xB7 latitude, longitude<input name="point" value="${h.point?b(lt(h.point)):""}"></label><small>Reports match the exact road name or route number near home. A sample measures the nearest mapped segment.</small>`}
      <div class="actions"><button class="primary">Save ${a}</button>${E("cancel","Cancel")}${h.id?E("del"+a+":"+h.id,"Delete","danger"):""}</div>
      </form></section>`}return`<div class="stack"><div class="row"><h2>${this.activeOnly?"Active routes":"My routes"}</h2>${this.activeOnly?E("tab:2","Show all routes","plain"):""}${E("route","Add route","primary",8)}</div>
    <div class="grid">${r.routes.map((a,h)=>this.activeOnly&&!a.at?"":`<section><div class="row"><h3>${b(a.name)}</h3><div class="actions">${r.history?E("trip:"+a.id,"Log trip"):""}${E("route:"+h,"Edit","plain")}</div></div>
    <small>${a.start}\u2013${a.end} SAST \xB7 Usual departure ${a.depart}</small>
    ${a.error?Y(b(a.error)):`<div class="row">${Un(a)}<div><b class="num">${V(a.minutes)}</b>${gt(a.level)}${yi(a.delay)}</div></div>
    ${Zt({[a.baseline+" normal"]:V(a.normal),"Extra delay":V(a.delay),Distance:a.km+" km",Arrival:X(a.arrival),"Leave by":X(a.leave,!0),"Estimated at":X(a.at)})}
    <p class="sub">TomTom estimate \xB7 Route sections and nearby reports</p>
    ${a.events.map(d=>"<p>"+b(d.kind)+" \xB7 "+b(d.road)+"</p>").join("")||"<small>"+(r.covered?"No matches":"Unavailable")+"</small>"}
    ${a.alternatives.map(d=>'<p class="sub">Alternative \xB7 '+V(d.minutes)+" \xB7 "+d.km+" km</p>").join("")}
    ${E("view:"+h,"See on map","plain",1)}`}</section>`).join("")||Y(this.activeOnly?"No active estimates right now. Choose Show all routes to see your schedules.":"Add a journey or select a point in Live Traffic.")}</div>
    <section><div class="row"><h2>Favourite roads</h2>${E("road","Add road","",8)}</div>${this.roadList(!0)}</section></div>`}incidents(r){let a=r.closures,h=r.provider==="tomtom"&&a?.probable_sections!=null,d=new Map;h&&(d.set("Certain closures","certain"),d.set("Probable closures","probable"),a.other_sections&&d.set("Other closures","other"));let g=new Set(["All",...r.events.map(_=>_.kind)]);a&&g.add("Road closure");for(let _ of d.keys())g.add(_);g.has(this.filter)||(this.filter="All");let p=d.get(this.filter),v=_=>p?_.kind==="Road closure"&&_.section_confidence===p:this.filter==="All"||this.filter===_.kind,x=a&&(p||["All","Road closure"].includes(this.filter))?`<div class="box"><b>${a.sections} closed road section${a.sections===1?"":"s"} \xB7 ${a.reports} closure report${a.reports===1?"":"s"}</b>
        ${h?`<div class="actions">${gt(a.certain_sections+" certain","red")}${gt(a.probable_sections+" probable","amber")}${a.other_sections?gt(a.other_sections+" other","muted"):""}</div>
        <p class="sub">${this.nearMode?"Phone radius only.":a.certain_only?"The sensor counts only certain sections.":"The sensor includes all sections."} A section with both certain and probable reports counts once as certain.</p>`:""}
        <small>Repeated IDs ${a.repeated_ids} \xB7 Additional reports on matching sections ${a.additional_reports}</small></div>`:"";return`<div class="stack"><div class="row"><h2>Incidents \xB7 ${r.radius} km</h2><select style="width:auto" aria-label="Category" name="filter">${[...g].map(_=>"<option "+(this.filter===_?"selected":"")+">"+b(_)+"</option>").join("")}</select></div>${x}
    ${r.events.map((_,I)=>v(_)?`<details class="report" data-key="${b(_.id)}"><summary>${ze(Me(_.kind),wi(_.kind))}<span class="grow">${b(_.kind)} \xB7 ${b(_.road)}<small>${b(_.location||_.source)}</small></span><span>${_.km} km</span> ${h&&_.section_confidence?gt(_.section_confidence+" section",_.section_confidence==="certain"?"red":_.section_confidence==="probable"?"amber":"muted"):""}</summary><p>${b(_.description)}</p>
    ${Zt({Location:_.location||lt(_.point),Direction:_.direction,Severity:_.severity,Delay:V(_.delay),Source:_.source,Verification:_.verification,"Reported / start":_.source==="TomTom"?X(_.reported,!0):_.reported,"Last report":_.source==="TomTom"?X(_.updated,!0):_.updated,Status:_.status})}
    ${E("pin:"+I,"Show on map","",1)}</details>`:"").join("")||(r.covered&&this.filter!=="All"?Y("No matching closures in this radius."):this.noReports())}</div>`}cameras(r){let a=h=>r.favourites.includes(h.id);return`<div class="grid">${[...r.cameras].sort((h,d)=>(d.id===this.cam)*2+a(d)-(h.id===this.cam)*2-a(h)).map(h=>{let d=r.cameras.indexOf(h);return`<section><div class="row"><h3>${b(h.name)}</h3>${E("star:"+d,a(h)?"\u2605 Saved":"\u2606 Save","plain")}</div><small>${b(h.road)} \xB7 ${b(h.direction)} \xB7 ${h.km} km</small>
      <div data-photo="${d}"></div>${h.enabled?E("photo:"+d,"Check snapshot","",4):Y("Unavailable or restricted")}</section>`}).join("")||Y(r.camera_access?"No authorised cameras returned in this area.":"Camera display is off. Enable only with i-TRAFFIC display permission in integration options.")}</div>`}stats(r){let a=(h,d=" min")=>Object.entries(h).map(([g,p])=>`<div class="row"><span>${b(g)}</span><b>${p}${d}</b></div><div class="bar"><div style="width:${100*p/Math.max(1,...Object.values(h))}%"></div></div>`).join("");return r.history?`<div class="stack"><h2>Last 28 days \xB7 SAST</h2><div class="grid">${r.routes.map(h=>{let d=r.stats.routes[h.id],g=r.stats.journeys?.[h.id],p=g?Zt({"Trips logged":g.total,"Average trip":V(g.average),"Total time lost":V(g.lost)}):"<small>Use Log trip in My Routes to record actual time lost.</small>";return d?`<section><h2>${b(h.name)}</h2>${p}${Zt({Current:V(h.minutes),"Recorded average":V(d.average),"Best sampled hour":d.best+":00","Avg sampled delay":V(d.average_delay)})}<small>${d.count} samples \xB7 Background estimates are shown separately from logged trips.</small><h3>Average by hour</h3>${a(d.hours)}<h3>Average by weekday</h3>${a(d.days)}<details data-key="${h.id}"><summary>Daily history</summary>${a(d.dates)}</details></section>`:"<section><h2>"+b(h.name)+"</h2>"+p+Y("Waiting for estimates")+"</section>"}).join("")}</div><section><h2>Unique reports by road</h2>${a(r.stats.roads,"")||Y("No history yet")}</section></div>`:Y("History is off. Enable statistics in integration options if your licence permits retention.")}settings(r){return`<div class="stack"><div class="row"><h2>Provider usage</h2>${E("retry","Refresh")}</div>
    <small>Calendar month \xB7 SAST \xB7 Local request caps only. Other applications and provider billing are excluded.</small>
    <div class="grid">${r.usage.map(a=>`<section><div class="row"><h3>${a.name==="i-TRAFFIC"?"":"TomTom \xB7 "}${b(a.name)}</h3>${gt(a.status,a.status==="Available"?"mint":a.status==="Idle"?"muted":"amber")}</div>
    ${Zt({Requests:a.used,"Local remaining":a.remaining??"Unknown",Interval:a.interval?a.interval+" min":"On demand","Retry after":a.retry>Date.now()/1e3?X(a.retry,!0):"\u2014"})}
    ${a.remaining!==null?'<div class="bar"><div style="width:'+100*a.used/Math.max(1,a.used+a.remaining)+'%"></div></div>':"<small>10 calls / 60 seconds including snapshots</small>"}</section>`).join("")||Y("No traffic providers configured.")}</div>
    <section><h2>Integration settings</h2>${Zt({"Home radius":r.radius+" km",Incidents:r.provider,Cameras:r.camera_access?"Enabled":"Off",History:r.history?"28 days":"Off"})}<p class="sub">Manage credentials, request limits, monitoring intervals, quiet hours and Companion notifications in Home Assistant.</p><p><a href="/config/integrations/integration/motor_traffic_watch_za">Open integration options \u2192</a></p></section></div>`}},Pi=class extends HTMLElement{setConfig(r){this.v=Vn(r),this.innerHTML='<div style="display:grid;gap:14px;padding:14px">'+[["theme",Object.keys(bi)],["tab",xi]].map(([a,h])=>"<label>"+(a==="tab"?"Opening tab":"Theme")+' <select name="'+a+'">'+h.map(d=>'<option value="'+d+'" '+(this.v[a]===d?"selected":"")+">"+(a==="theme"?bi[d]:d)+"</option>").join("")+"</select></label>").join("")+[["compact","Compact layout for wall tablets"],["home","Show home marker"],["tiles","Load public OpenStreetMap tiles (shares site origin and visible area)"]].map(([a,h])=>'<label><input name="'+a+'" type="checkbox" '+(this.v[a]?"checked":"")+"> "+h+"</label>").join("")+"</div>",this.onchange=a=>{let h=a.target;this.v={...this.v,[h.name]:h.type==="checkbox"?h.checked:h.value},this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this.v},bubbles:!0,composed:!0}))}}};customElements.get(se)||(customElements.define(se,Oe),customElements.define(se+"-editor",Pi),window.customCards=window.customCards||[],window.customCards.push({type:se,name:"Motor Traffic Watch ZA",description:"South African routes, traffic and road incidents",preview:!0}));})();
/*! Bundled license information:

leaflet/dist/leaflet-src.js:
  (* @preserve
   * Leaflet 1.9.4, a JS library for interactive maps. https://leafletjs.com
   * (c) 2010-2023 Vladimir Agafonkin, (c) 2010-2011 CloudMade
   *)
*/
