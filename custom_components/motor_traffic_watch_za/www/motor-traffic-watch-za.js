(()=>{var ps=Object.create;var An=Object.defineProperty;var ms=Object.getOwnPropertyDescriptor;var _s=Object.getOwnPropertyNames;var gs=Object.getPrototypeOf,vs=Object.prototype.hasOwnProperty;var ys=(c,h)=>()=>(h||c((h={exports:{}}).exports,h),h.exports);var xs=(c,h,a,d)=>{if(h&&typeof h=="object"||typeof h=="function")for(let m of _s(h))!vs.call(c,m)&&m!==a&&An(c,m,{get:()=>h[m],enumerable:!(d=ms(h,m))||d.enumerable});return c};var bs=(c,h,a)=>(a=c!=null?ps(gs(c)):{},xs(h||!c||!c.__esModule?An(a,"default",{value:c,enumerable:!0}):a,c));var Zn=ys((Pe,On)=>{(function(c,h){typeof Pe=="object"&&typeof On<"u"?h(Pe):typeof define=="function"&&define.amd?define(["exports"],h):(c=typeof globalThis<"u"?globalThis:c||self,h(c.leaflet={}))})(Pe,(function(c){"use strict";var h="1.9.4";function a(t){var e,i,n,o;for(i=1,n=arguments.length;i<n;i++){o=arguments[i];for(e in o)t[e]=o[e]}return t}var d=Object.create||(function(){function t(){}return function(e){return t.prototype=e,new t}})();function m(t,e){var i=Array.prototype.slice;if(t.bind)return t.bind.apply(t,i.call(arguments,1));var n=i.call(arguments,2);return function(){return t.apply(e,n.length?n.concat(i.call(arguments)):arguments)}}var v=0;function f(t){return"_leaflet_id"in t||(t._leaflet_id=++v),t._leaflet_id}function k(t,e,i){var n,o,s,r;return r=function(){n=!1,o&&(s.apply(i,o),o=!1)},s=function(){n?o=arguments:(t.apply(i,arguments),setTimeout(r,e),n=!0)},s}function C(t,e,i){var n=e[1],o=e[0],s=n-o;return t===n&&i?t:((t-o)%s+s)%s+o}function _(){return!1}function W(t,e){if(e===!1)return t;var i=Math.pow(10,e===void 0?6:e);return Math.round(t*i)/i}function St(t){return t.trim?t.trim():t.replace(/^\s+|\s+$/g,"")}function V(t){return St(t).split(/\s+/)}function O(t,e){Object.prototype.hasOwnProperty.call(t,"options")||(t.options=t.options?d(t.options):{});for(var i in e)t.options[i]=e[i];return t.options}function mi(t,e,i){var n=[];for(var o in t)n.push(encodeURIComponent(i?o.toUpperCase():o)+"="+encodeURIComponent(t[o]));return(!e||e.indexOf("?")===-1?"?":"&")+n.join("&")}var $n=/\{ *([\w_ -]+) *\}/g;function _i(t,e){return t.replace($n,function(i,n){var o=e[n];if(o===void 0)throw new Error("No value provided for variable "+i);return typeof o=="function"&&(o=o(e)),o})}var st=Array.isArray||function(t){return Object.prototype.toString.call(t)==="[object Array]"};function ze(t,e){for(var i=0;i<t.length;i++)if(t[i]===e)return i;return-1}var ne="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";function Ce(t){return window["webkit"+t]||window["moz"+t]||window["ms"+t]}var gi=0;function vi(t){var e=+new Date,i=Math.max(0,16-(e-gi));return gi=e+i,window.setTimeout(t,i)}var Se=window.requestAnimationFrame||Ce("RequestAnimationFrame")||vi,yi=window.cancelAnimationFrame||Ce("CancelAnimationFrame")||Ce("CancelRequestAnimationFrame")||function(t){window.clearTimeout(t)};function G(t,e,i){if(i&&Se===vi)t.call(e);else return Se.call(window,m(t,e))}function et(t){t&&yi.call(window,t)}var Hn={__proto__:null,extend:a,create:d,bind:m,get lastId(){return v},stamp:f,throttle:k,wrapNum:C,falseFn:_,formatNum:W,trim:St,splitWords:V,setOptions:O,getParamString:mi,template:_i,isArray:st,indexOf:ze,emptyImageUrl:ne,requestFn:Se,cancelFn:yi,requestAnimFrame:G,cancelAnimFrame:et};function pt(){}pt.extend=function(t){var e=function(){O(this),this.initialize&&this.initialize.apply(this,arguments),this.callInitHooks()},i=e.__super__=this.prototype,n=d(i);n.constructor=e,e.prototype=n;for(var o in this)Object.prototype.hasOwnProperty.call(this,o)&&o!=="prototype"&&o!=="__super__"&&(e[o]=this[o]);return t.statics&&a(e,t.statics),t.includes&&(Fn(t.includes),a.apply(null,[n].concat(t.includes))),a(n,t),delete n.statics,delete n.includes,n.options&&(n.options=i.options?d(i.options):{},a(n.options,t.options)),n._initHooks=[],n.callInitHooks=function(){if(!this._initHooksCalled){i.callInitHooks&&i.callInitHooks.call(this),this._initHooksCalled=!0;for(var s=0,r=n._initHooks.length;s<r;s++)n._initHooks[s].call(this)}},e},pt.include=function(t){var e=this.prototype.options;return a(this.prototype,t),t.options&&(this.prototype.options=e,this.mergeOptions(t.options)),this},pt.mergeOptions=function(t){return a(this.prototype.options,t),this},pt.addInitHook=function(t){var e=Array.prototype.slice.call(arguments,1),i=typeof t=="function"?t:function(){this[t].apply(this,e)};return this.prototype._initHooks=this.prototype._initHooks||[],this.prototype._initHooks.push(i),this};function Fn(t){if(!(typeof L>"u"||!L||!L.Mixin)){t=st(t)?t:[t];for(var e=0;e<t.length;e++)t[e]===L.Mixin.Events&&console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.",new Error().stack)}}var tt={on:function(t,e,i){if(typeof t=="object")for(var n in t)this._on(n,t[n],e);else{t=V(t);for(var o=0,s=t.length;o<s;o++)this._on(t[o],e,i)}return this},off:function(t,e,i){if(!arguments.length)delete this._events;else if(typeof t=="object")for(var n in t)this._off(n,t[n],e);else{t=V(t);for(var o=arguments.length===1,s=0,r=t.length;s<r;s++)o?this._off(t[s]):this._off(t[s],e,i)}return this},_on:function(t,e,i,n){if(typeof e!="function"){console.warn("wrong listener type: "+typeof e);return}if(this._listens(t,e,i)===!1){i===this&&(i=void 0);var o={fn:e,ctx:i};n&&(o.once=!0),this._events=this._events||{},this._events[t]=this._events[t]||[],this._events[t].push(o)}},_off:function(t,e,i){var n,o,s;if(this._events&&(n=this._events[t],!!n)){if(arguments.length===1){if(this._firingCount)for(o=0,s=n.length;o<s;o++)n[o].fn=_;delete this._events[t];return}if(typeof e!="function"){console.warn("wrong listener type: "+typeof e);return}var r=this._listens(t,e,i);if(r!==!1){var l=n[r];this._firingCount&&(l.fn=_,this._events[t]=n=n.slice()),n.splice(r,1)}}},fire:function(t,e,i){if(!this.listens(t,i))return this;var n=a({},e,{type:t,target:this,sourceTarget:e&&e.sourceTarget||this});if(this._events){var o=this._events[t];if(o){this._firingCount=this._firingCount+1||1;for(var s=0,r=o.length;s<r;s++){var l=o[s],u=l.fn;l.once&&this.off(t,u,l.ctx),u.call(l.ctx||this,n)}this._firingCount--}}return i&&this._propagateEvent(n),this},listens:function(t,e,i,n){typeof t!="string"&&console.warn('"string" type argument expected');var o=e;typeof e!="function"&&(n=!!e,o=void 0,i=void 0);var s=this._events&&this._events[t];if(s&&s.length&&this._listens(t,o,i)!==!1)return!0;if(n){for(var r in this._eventParents)if(this._eventParents[r].listens(t,e,i,n))return!0}return!1},_listens:function(t,e,i){if(!this._events)return!1;var n=this._events[t]||[];if(!e)return!!n.length;i===this&&(i=void 0);for(var o=0,s=n.length;o<s;o++)if(n[o].fn===e&&n[o].ctx===i)return o;return!1},once:function(t,e,i){if(typeof t=="object")for(var n in t)this._on(n,t[n],e,!0);else{t=V(t);for(var o=0,s=t.length;o<s;o++)this._on(t[o],e,i,!0)}return this},addEventParent:function(t){return this._eventParents=this._eventParents||{},this._eventParents[f(t)]=t,this},removeEventParent:function(t){return this._eventParents&&delete this._eventParents[f(t)],this},_propagateEvent:function(t){for(var e in this._eventParents)this._eventParents[e].fire(t.type,a({layer:t.target,propagatedFrom:t.target},t),!0)}};tt.addEventListener=tt.on,tt.removeEventListener=tt.clearAllEventListeners=tt.off,tt.addOneTimeEventListener=tt.once,tt.fireEvent=tt.fire,tt.hasEventListeners=tt.listens;var Ht=pt.extend(tt);function P(t,e,i){this.x=i?Math.round(t):t,this.y=i?Math.round(e):e}var xi=Math.trunc||function(t){return t>0?Math.floor(t):Math.ceil(t)};P.prototype={clone:function(){return new P(this.x,this.y)},add:function(t){return this.clone()._add(w(t))},_add:function(t){return this.x+=t.x,this.y+=t.y,this},subtract:function(t){return this.clone()._subtract(w(t))},_subtract:function(t){return this.x-=t.x,this.y-=t.y,this},divideBy:function(t){return this.clone()._divideBy(t)},_divideBy:function(t){return this.x/=t,this.y/=t,this},multiplyBy:function(t){return this.clone()._multiplyBy(t)},_multiplyBy:function(t){return this.x*=t,this.y*=t,this},scaleBy:function(t){return new P(this.x*t.x,this.y*t.y)},unscaleBy:function(t){return new P(this.x/t.x,this.y/t.y)},round:function(){return this.clone()._round()},_round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},floor:function(){return this.clone()._floor()},_floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this},ceil:function(){return this.clone()._ceil()},_ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this},trunc:function(){return this.clone()._trunc()},_trunc:function(){return this.x=xi(this.x),this.y=xi(this.y),this},distanceTo:function(t){t=w(t);var e=t.x-this.x,i=t.y-this.y;return Math.sqrt(e*e+i*i)},equals:function(t){return t=w(t),t.x===this.x&&t.y===this.y},contains:function(t){return t=w(t),Math.abs(t.x)<=Math.abs(this.x)&&Math.abs(t.y)<=Math.abs(this.y)},toString:function(){return"Point("+W(this.x)+", "+W(this.y)+")"}};function w(t,e,i){return t instanceof P?t:st(t)?new P(t[0],t[1]):t==null?t:typeof t=="object"&&"x"in t&&"y"in t?new P(t.x,t.y):new P(t,e,i)}function R(t,e){if(t)for(var i=e?[t,e]:t,n=0,o=i.length;n<o;n++)this.extend(i[n])}R.prototype={extend:function(t){var e,i;if(!t)return this;if(t instanceof P||typeof t[0]=="number"||"x"in t)e=i=w(t);else if(t=K(t),e=t.min,i=t.max,!e||!i)return this;return!this.min&&!this.max?(this.min=e.clone(),this.max=i.clone()):(this.min.x=Math.min(e.x,this.min.x),this.max.x=Math.max(i.x,this.max.x),this.min.y=Math.min(e.y,this.min.y),this.max.y=Math.max(i.y,this.max.y)),this},getCenter:function(t){return w((this.min.x+this.max.x)/2,(this.min.y+this.max.y)/2,t)},getBottomLeft:function(){return w(this.min.x,this.max.y)},getTopRight:function(){return w(this.max.x,this.min.y)},getTopLeft:function(){return this.min},getBottomRight:function(){return this.max},getSize:function(){return this.max.subtract(this.min)},contains:function(t){var e,i;return typeof t[0]=="number"||t instanceof P?t=w(t):t=K(t),t instanceof R?(e=t.min,i=t.max):e=i=t,e.x>=this.min.x&&i.x<=this.max.x&&e.y>=this.min.y&&i.y<=this.max.y},intersects:function(t){t=K(t);var e=this.min,i=this.max,n=t.min,o=t.max,s=o.x>=e.x&&n.x<=i.x,r=o.y>=e.y&&n.y<=i.y;return s&&r},overlaps:function(t){t=K(t);var e=this.min,i=this.max,n=t.min,o=t.max,s=o.x>e.x&&n.x<i.x,r=o.y>e.y&&n.y<i.y;return s&&r},isValid:function(){return!!(this.min&&this.max)},pad:function(t){var e=this.min,i=this.max,n=Math.abs(e.x-i.x)*t,o=Math.abs(e.y-i.y)*t;return K(w(e.x-n,e.y-o),w(i.x+n,i.y+o))},equals:function(t){return t?(t=K(t),this.min.equals(t.getTopLeft())&&this.max.equals(t.getBottomRight())):!1}};function K(t,e){return!t||t instanceof R?t:new R(t,e)}function Y(t,e){if(t)for(var i=e?[t,e]:t,n=0,o=i.length;n<o;n++)this.extend(i[n])}Y.prototype={extend:function(t){var e=this._southWest,i=this._northEast,n,o;if(t instanceof Z)n=t,o=t;else if(t instanceof Y){if(n=t._southWest,o=t._northEast,!n||!o)return this}else return t?this.extend(S(t)||$(t)):this;return!e&&!i?(this._southWest=new Z(n.lat,n.lng),this._northEast=new Z(o.lat,o.lng)):(e.lat=Math.min(n.lat,e.lat),e.lng=Math.min(n.lng,e.lng),i.lat=Math.max(o.lat,i.lat),i.lng=Math.max(o.lng,i.lng)),this},pad:function(t){var e=this._southWest,i=this._northEast,n=Math.abs(e.lat-i.lat)*t,o=Math.abs(e.lng-i.lng)*t;return new Y(new Z(e.lat-n,e.lng-o),new Z(i.lat+n,i.lng+o))},getCenter:function(){return new Z((this._southWest.lat+this._northEast.lat)/2,(this._southWest.lng+this._northEast.lng)/2)},getSouthWest:function(){return this._southWest},getNorthEast:function(){return this._northEast},getNorthWest:function(){return new Z(this.getNorth(),this.getWest())},getSouthEast:function(){return new Z(this.getSouth(),this.getEast())},getWest:function(){return this._southWest.lng},getSouth:function(){return this._southWest.lat},getEast:function(){return this._northEast.lng},getNorth:function(){return this._northEast.lat},contains:function(t){typeof t[0]=="number"||t instanceof Z||"lat"in t?t=S(t):t=$(t);var e=this._southWest,i=this._northEast,n,o;return t instanceof Y?(n=t.getSouthWest(),o=t.getNorthEast()):n=o=t,n.lat>=e.lat&&o.lat<=i.lat&&n.lng>=e.lng&&o.lng<=i.lng},intersects:function(t){t=$(t);var e=this._southWest,i=this._northEast,n=t.getSouthWest(),o=t.getNorthEast(),s=o.lat>=e.lat&&n.lat<=i.lat,r=o.lng>=e.lng&&n.lng<=i.lng;return s&&r},overlaps:function(t){t=$(t);var e=this._southWest,i=this._northEast,n=t.getSouthWest(),o=t.getNorthEast(),s=o.lat>e.lat&&n.lat<i.lat,r=o.lng>e.lng&&n.lng<i.lng;return s&&r},toBBoxString:function(){return[this.getWest(),this.getSouth(),this.getEast(),this.getNorth()].join(",")},equals:function(t,e){return t?(t=$(t),this._southWest.equals(t.getSouthWest(),e)&&this._northEast.equals(t.getNorthEast(),e)):!1},isValid:function(){return!!(this._southWest&&this._northEast)}};function $(t,e){return t instanceof Y?t:new Y(t,e)}function Z(t,e,i){if(isNaN(t)||isNaN(e))throw new Error("Invalid LatLng object: ("+t+", "+e+")");this.lat=+t,this.lng=+e,i!==void 0&&(this.alt=+i)}Z.prototype={equals:function(t,e){if(!t)return!1;t=S(t);var i=Math.max(Math.abs(this.lat-t.lat),Math.abs(this.lng-t.lng));return i<=(e===void 0?1e-9:e)},toString:function(t){return"LatLng("+W(this.lat,t)+", "+W(this.lng,t)+")"},distanceTo:function(t){return bt.distance(this,S(t))},wrap:function(){return bt.wrapLatLng(this)},toBounds:function(t){var e=180*t/40075017,i=e/Math.cos(Math.PI/180*this.lat);return $([this.lat-e,this.lng-i],[this.lat+e,this.lng+i])},clone:function(){return new Z(this.lat,this.lng,this.alt)}};function S(t,e,i){return t instanceof Z?t:st(t)&&typeof t[0]!="object"?t.length===3?new Z(t[0],t[1],t[2]):t.length===2?new Z(t[0],t[1]):null:t==null?t:typeof t=="object"&&"lat"in t?new Z(t.lat,"lng"in t?t.lng:t.lon,t.alt):e===void 0?null:new Z(t,e,i)}var mt={latLngToPoint:function(t,e){var i=this.projection.project(t),n=this.scale(e);return this.transformation._transform(i,n)},pointToLatLng:function(t,e){var i=this.scale(e),n=this.transformation.untransform(t,i);return this.projection.unproject(n)},project:function(t){return this.projection.project(t)},unproject:function(t){return this.projection.unproject(t)},scale:function(t){return 256*Math.pow(2,t)},zoom:function(t){return Math.log(t/256)/Math.LN2},getProjectedBounds:function(t){if(this.infinite)return null;var e=this.projection.bounds,i=this.scale(t),n=this.transformation.transform(e.min,i),o=this.transformation.transform(e.max,i);return new R(n,o)},infinite:!1,wrapLatLng:function(t){var e=this.wrapLng?C(t.lng,this.wrapLng,!0):t.lng,i=this.wrapLat?C(t.lat,this.wrapLat,!0):t.lat,n=t.alt;return new Z(i,e,n)},wrapLatLngBounds:function(t){var e=t.getCenter(),i=this.wrapLatLng(e),n=e.lat-i.lat,o=e.lng-i.lng;if(n===0&&o===0)return t;var s=t.getSouthWest(),r=t.getNorthEast(),l=new Z(s.lat-n,s.lng-o),u=new Z(r.lat-n,r.lng-o);return new Y(l,u)}},bt=a({},mt,{wrapLng:[-180,180],R:6371e3,distance:function(t,e){var i=Math.PI/180,n=t.lat*i,o=e.lat*i,s=Math.sin((e.lat-t.lat)*i/2),r=Math.sin((e.lng-t.lng)*i/2),l=s*s+Math.cos(n)*Math.cos(o)*r*r,u=2*Math.atan2(Math.sqrt(l),Math.sqrt(1-l));return this.R*u}}),bi=6378137,Ee={R:bi,MAX_LATITUDE:85.0511287798,project:function(t){var e=Math.PI/180,i=this.MAX_LATITUDE,n=Math.max(Math.min(i,t.lat),-i),o=Math.sin(n*e);return new P(this.R*t.lng*e,this.R*Math.log((1+o)/(1-o))/2)},unproject:function(t){var e=180/Math.PI;return new Z((2*Math.atan(Math.exp(t.y/this.R))-Math.PI/2)*e,t.x*e/this.R)},bounds:(function(){var t=bi*Math.PI;return new R([-t,-t],[t,t])})()};function Ae(t,e,i,n){if(st(t)){this._a=t[0],this._b=t[1],this._c=t[2],this._d=t[3];return}this._a=t,this._b=e,this._c=i,this._d=n}Ae.prototype={transform:function(t,e){return this._transform(t.clone(),e)},_transform:function(t,e){return e=e||1,t.x=e*(this._a*t.x+this._b),t.y=e*(this._c*t.y+this._d),t},untransform:function(t,e){return e=e||1,new P((t.x/e-this._b)/this._a,(t.y/e-this._d)/this._c)}};function Ft(t,e,i,n){return new Ae(t,e,i,n)}var Oe=a({},bt,{code:"EPSG:3857",projection:Ee,transformation:(function(){var t=.5/(Math.PI*Ee.R);return Ft(t,.5,-t,.5)})()}),Wn=a({},Oe,{code:"EPSG:900913"});function wi(t){return document.createElementNS("http://www.w3.org/2000/svg",t)}function Pi(t,e){var i="",n,o,s,r,l,u;for(n=0,s=t.length;n<s;n++){for(l=t[n],o=0,r=l.length;o<r;o++)u=l[o],i+=(o?"L":"M")+u.x+" "+u.y;i+=e?y.svg?"z":"x":""}return i||"M0 0"}var Ze=document.documentElement.style,oe="ActiveXObject"in window,jn=oe&&!document.addEventListener,Li="msLaunchUri"in navigator&&!("documentMode"in document),Ie=ut("webkit"),Ti=ut("android"),ki=ut("android 2")||ut("android 3"),qn=parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1],10),Un=Ti&&ut("Google")&&qn<537&&!("AudioNode"in window),Be=!!window.opera,Mi=!Li&&ut("chrome"),zi=ut("gecko")&&!Ie&&!Be&&!oe,Vn=!Mi&&ut("safari"),Ci=ut("phantom"),Si="OTransition"in Ze,Gn=navigator.platform.indexOf("Win")===0,Ei=oe&&"transition"in Ze,Re="WebKitCSSMatrix"in window&&"m11"in new window.WebKitCSSMatrix&&!ki,Ai="MozPerspective"in Ze,Kn=!window.L_DISABLE_3D&&(Ei||Re||Ai)&&!Si&&!Ci,Wt=typeof orientation<"u"||ut("mobile"),Yn=Wt&&Ie,Xn=Wt&&Re,Oi=!window.PointerEvent&&window.MSPointerEvent,Zi=!!(window.PointerEvent||Oi),Ii="ontouchstart"in window||!!window.TouchEvent,Jn=!window.L_NO_TOUCH&&(Ii||Zi),Qn=Wt&&Be,to=Wt&&zi,eo=(window.devicePixelRatio||window.screen.deviceXDPI/window.screen.logicalXDPI)>1,io=(function(){var t=!1;try{var e=Object.defineProperty({},"passive",{get:function(){t=!0}});window.addEventListener("testPassiveEventSupport",_,e),window.removeEventListener("testPassiveEventSupport",_,e)}catch{}return t})(),no=(function(){return!!document.createElement("canvas").getContext})(),Ne=!!(document.createElementNS&&wi("svg").createSVGRect),oo=!!Ne&&(function(){var t=document.createElement("div");return t.innerHTML="<svg/>",(t.firstChild&&t.firstChild.namespaceURI)==="http://www.w3.org/2000/svg"})(),so=!Ne&&(function(){try{var t=document.createElement("div");t.innerHTML='<v:shape adj="1"/>';var e=t.firstChild;return e.style.behavior="url(#default#VML)",e&&typeof e.adj=="object"}catch{return!1}})(),ro=navigator.platform.indexOf("Mac")===0,ao=navigator.platform.indexOf("Linux")===0;function ut(t){return navigator.userAgent.toLowerCase().indexOf(t)>=0}var y={ie:oe,ielt9:jn,edge:Li,webkit:Ie,android:Ti,android23:ki,androidStock:Un,opera:Be,chrome:Mi,gecko:zi,safari:Vn,phantom:Ci,opera12:Si,win:Gn,ie3d:Ei,webkit3d:Re,gecko3d:Ai,any3d:Kn,mobile:Wt,mobileWebkit:Yn,mobileWebkit3d:Xn,msPointer:Oi,pointer:Zi,touch:Jn,touchNative:Ii,mobileOpera:Qn,mobileGecko:to,retina:eo,passiveEvents:io,canvas:no,svg:Ne,vml:so,inlineSvg:oo,mac:ro,linux:ao},Bi=y.msPointer?"MSPointerDown":"pointerdown",Ri=y.msPointer?"MSPointerMove":"pointermove",Ni=y.msPointer?"MSPointerUp":"pointerup",Di=y.msPointer?"MSPointerCancel":"pointercancel",De={touchstart:Bi,touchmove:Ri,touchend:Ni,touchcancel:Di},$i={touchstart:po,touchmove:se,touchend:se,touchcancel:se},Et={},Hi=!1;function lo(t,e,i){return e==="touchstart"&&fo(),$i[e]?(i=$i[e].bind(this,i),t.addEventListener(De[e],i,!1),i):(console.warn("wrong event specified:",e),_)}function ho(t,e,i){if(!De[e]){console.warn("wrong event specified:",e);return}t.removeEventListener(De[e],i,!1)}function uo(t){Et[t.pointerId]=t}function co(t){Et[t.pointerId]&&(Et[t.pointerId]=t)}function Fi(t){delete Et[t.pointerId]}function fo(){Hi||(document.addEventListener(Bi,uo,!0),document.addEventListener(Ri,co,!0),document.addEventListener(Ni,Fi,!0),document.addEventListener(Di,Fi,!0),Hi=!0)}function se(t,e){if(e.pointerType!==(e.MSPOINTER_TYPE_MOUSE||"mouse")){e.touches=[];for(var i in Et)e.touches.push(Et[i]);e.changedTouches=[e],t(e)}}function po(t,e){e.MSPOINTER_TYPE_TOUCH&&e.pointerType===e.MSPOINTER_TYPE_TOUCH&&q(e),se(t,e)}function mo(t){var e={},i,n;for(n in t)i=t[n],e[n]=i&&i.bind?i.bind(t):i;return t=e,e.type="dblclick",e.detail=2,e.isTrusted=!1,e._simulated=!0,e}var _o=200;function go(t,e){t.addEventListener("dblclick",e);var i=0,n;function o(s){if(s.detail!==1){n=s.detail;return}if(!(s.pointerType==="mouse"||s.sourceCapabilities&&!s.sourceCapabilities.firesTouchEvents)){var r=Vi(s);if(!(r.some(function(u){return u instanceof HTMLLabelElement&&u.attributes.for})&&!r.some(function(u){return u instanceof HTMLInputElement||u instanceof HTMLSelectElement}))){var l=Date.now();l-i<=_o?(n++,n===2&&e(mo(s))):n=1,i=l}}}return t.addEventListener("click",o),{dblclick:e,simDblclick:o}}function vo(t,e){t.removeEventListener("dblclick",e.dblclick),t.removeEventListener("click",e.simDblclick)}var $e=le(["transform","webkitTransform","OTransform","MozTransform","msTransform"]),jt=le(["webkitTransition","transition","OTransition","MozTransition","msTransition"]),Wi=jt==="webkitTransition"||jt==="OTransition"?jt+"End":"transitionend";function ji(t){return typeof t=="string"?document.getElementById(t):t}function qt(t,e){var i=t.style[e]||t.currentStyle&&t.currentStyle[e];if((!i||i==="auto")&&document.defaultView){var n=document.defaultView.getComputedStyle(t,null);i=n?n[e]:null}return i==="auto"?null:i}function A(t,e,i){var n=document.createElement(t);return n.className=e||"",i&&i.appendChild(n),n}function N(t){var e=t.parentNode;e&&e.removeChild(t)}function re(t){for(;t.firstChild;)t.removeChild(t.firstChild)}function At(t){var e=t.parentNode;e&&e.lastChild!==t&&e.appendChild(t)}function Ot(t){var e=t.parentNode;e&&e.firstChild!==t&&e.insertBefore(t,e.firstChild)}function He(t,e){if(t.classList!==void 0)return t.classList.contains(e);var i=ae(t);return i.length>0&&new RegExp("(^|\\s)"+e+"(\\s|$)").test(i)}function M(t,e){if(t.classList!==void 0)for(var i=V(e),n=0,o=i.length;n<o;n++)t.classList.add(i[n]);else if(!He(t,e)){var s=ae(t);Fe(t,(s?s+" ":"")+e)}}function D(t,e){t.classList!==void 0?t.classList.remove(e):Fe(t,St((" "+ae(t)+" ").replace(" "+e+" "," ")))}function Fe(t,e){t.className.baseVal===void 0?t.className=e:t.className.baseVal=e}function ae(t){return t.correspondingElement&&(t=t.correspondingElement),t.className.baseVal===void 0?t.className:t.className.baseVal}function it(t,e){"opacity"in t.style?t.style.opacity=e:"filter"in t.style&&yo(t,e)}function yo(t,e){var i=!1,n="DXImageTransform.Microsoft.Alpha";try{i=t.filters.item(n)}catch{if(e===1)return}e=Math.round(e*100),i?(i.Enabled=e!==100,i.Opacity=e):t.style.filter+=" progid:"+n+"(opacity="+e+")"}function le(t){for(var e=document.documentElement.style,i=0;i<t.length;i++)if(t[i]in e)return t[i];return!1}function Lt(t,e,i){var n=e||new P(0,0);t.style[$e]=(y.ie3d?"translate("+n.x+"px,"+n.y+"px)":"translate3d("+n.x+"px,"+n.y+"px,0)")+(i?" scale("+i+")":"")}function H(t,e){t._leaflet_pos=e,y.any3d?Lt(t,e):(t.style.left=e.x+"px",t.style.top=e.y+"px")}function Tt(t){return t._leaflet_pos||new P(0,0)}var Ut,Vt,We;if("onselectstart"in document)Ut=function(){T(window,"selectstart",q)},Vt=function(){I(window,"selectstart",q)};else{var Gt=le(["userSelect","WebkitUserSelect","OUserSelect","MozUserSelect","msUserSelect"]);Ut=function(){if(Gt){var t=document.documentElement.style;We=t[Gt],t[Gt]="none"}},Vt=function(){Gt&&(document.documentElement.style[Gt]=We,We=void 0)}}function je(){T(window,"dragstart",q)}function qe(){I(window,"dragstart",q)}var he,Ue;function Ve(t){for(;t.tabIndex===-1;)t=t.parentNode;t.style&&(ue(),he=t,Ue=t.style.outlineStyle,t.style.outlineStyle="none",T(window,"keydown",ue))}function ue(){he&&(he.style.outlineStyle=Ue,he=void 0,Ue=void 0,I(window,"keydown",ue))}function qi(t){do t=t.parentNode;while((!t.offsetWidth||!t.offsetHeight)&&t!==document.body);return t}function Ge(t){var e=t.getBoundingClientRect();return{x:e.width/t.offsetWidth||1,y:e.height/t.offsetHeight||1,boundingClientRect:e}}var xo={__proto__:null,TRANSFORM:$e,TRANSITION:jt,TRANSITION_END:Wi,get:ji,getStyle:qt,create:A,remove:N,empty:re,toFront:At,toBack:Ot,hasClass:He,addClass:M,removeClass:D,setClass:Fe,getClass:ae,setOpacity:it,testProp:le,setTransform:Lt,setPosition:H,getPosition:Tt,get disableTextSelection(){return Ut},get enableTextSelection(){return Vt},disableImageDrag:je,enableImageDrag:qe,preventOutline:Ve,restoreOutline:ue,getSizedParentNode:qi,getScale:Ge};function T(t,e,i,n){if(e&&typeof e=="object")for(var o in e)Ye(t,o,e[o],i);else{e=V(e);for(var s=0,r=e.length;s<r;s++)Ye(t,e[s],i,n)}return this}var ct="_leaflet_events";function I(t,e,i,n){if(arguments.length===1)Ui(t),delete t[ct];else if(e&&typeof e=="object")for(var o in e)Xe(t,o,e[o],i);else if(e=V(e),arguments.length===2)Ui(t,function(l){return ze(e,l)!==-1});else for(var s=0,r=e.length;s<r;s++)Xe(t,e[s],i,n);return this}function Ui(t,e){for(var i in t[ct]){var n=i.split(/\d/)[0];(!e||e(n))&&Xe(t,n,null,null,i)}}var Ke={mouseenter:"mouseover",mouseleave:"mouseout",wheel:!("onwheel"in window)&&"mousewheel"};function Ye(t,e,i,n){var o=e+f(i)+(n?"_"+f(n):"");if(t[ct]&&t[ct][o])return this;var s=function(l){return i.call(n||t,l||window.event)},r=s;!y.touchNative&&y.pointer&&e.indexOf("touch")===0?s=lo(t,e,s):y.touch&&e==="dblclick"?s=go(t,s):"addEventListener"in t?e==="touchstart"||e==="touchmove"||e==="wheel"||e==="mousewheel"?t.addEventListener(Ke[e]||e,s,y.passiveEvents?{passive:!1}:!1):e==="mouseenter"||e==="mouseleave"?(s=function(l){l=l||window.event,Qe(t,l)&&r(l)},t.addEventListener(Ke[e],s,!1)):t.addEventListener(e,r,!1):t.attachEvent("on"+e,s),t[ct]=t[ct]||{},t[ct][o]=s}function Xe(t,e,i,n,o){o=o||e+f(i)+(n?"_"+f(n):"");var s=t[ct]&&t[ct][o];if(!s)return this;!y.touchNative&&y.pointer&&e.indexOf("touch")===0?ho(t,e,s):y.touch&&e==="dblclick"?vo(t,s):"removeEventListener"in t?t.removeEventListener(Ke[e]||e,s,!1):t.detachEvent("on"+e,s),t[ct][o]=null}function kt(t){return t.stopPropagation?t.stopPropagation():t.originalEvent?t.originalEvent._stopped=!0:t.cancelBubble=!0,this}function Je(t){return Ye(t,"wheel",kt),this}function Kt(t){return T(t,"mousedown touchstart dblclick contextmenu",kt),t._leaflet_disable_click=!0,this}function q(t){return t.preventDefault?t.preventDefault():t.returnValue=!1,this}function Mt(t){return q(t),kt(t),this}function Vi(t){if(t.composedPath)return t.composedPath();for(var e=[],i=t.target;i;)e.push(i),i=i.parentNode;return e}function Gi(t,e){if(!e)return new P(t.clientX,t.clientY);var i=Ge(e),n=i.boundingClientRect;return new P((t.clientX-n.left)/i.x-e.clientLeft,(t.clientY-n.top)/i.y-e.clientTop)}var bo=y.linux&&y.chrome?window.devicePixelRatio:y.mac?window.devicePixelRatio*3:window.devicePixelRatio>0?2*window.devicePixelRatio:1;function Ki(t){return y.edge?t.wheelDeltaY/2:t.deltaY&&t.deltaMode===0?-t.deltaY/bo:t.deltaY&&t.deltaMode===1?-t.deltaY*20:t.deltaY&&t.deltaMode===2?-t.deltaY*60:t.deltaX||t.deltaZ?0:t.wheelDelta?(t.wheelDeltaY||t.wheelDelta)/2:t.detail&&Math.abs(t.detail)<32765?-t.detail*20:t.detail?t.detail/-32765*60:0}function Qe(t,e){var i=e.relatedTarget;if(!i)return!0;try{for(;i&&i!==t;)i=i.parentNode}catch{return!1}return i!==t}var wo={__proto__:null,on:T,off:I,stopPropagation:kt,disableScrollPropagation:Je,disableClickPropagation:Kt,preventDefault:q,stop:Mt,getPropagationPath:Vi,getMousePosition:Gi,getWheelDelta:Ki,isExternalTarget:Qe,addListener:T,removeListener:I},Yi=Ht.extend({run:function(t,e,i,n){this.stop(),this._el=t,this._inProgress=!0,this._duration=i||.25,this._easeOutPower=1/Math.max(n||.5,.2),this._startPos=Tt(t),this._offset=e.subtract(this._startPos),this._startTime=+new Date,this.fire("start"),this._animate()},stop:function(){this._inProgress&&(this._step(!0),this._complete())},_animate:function(){this._animId=G(this._animate,this),this._step()},_step:function(t){var e=+new Date-this._startTime,i=this._duration*1e3;e<i?this._runFrame(this._easeOut(e/i),t):(this._runFrame(1),this._complete())},_runFrame:function(t,e){var i=this._startPos.add(this._offset.multiplyBy(t));e&&i._round(),H(this._el,i),this.fire("step")},_complete:function(){et(this._animId),this._inProgress=!1,this.fire("end")},_easeOut:function(t){return 1-Math.pow(1-t,this._easeOutPower)}}),E=Ht.extend({options:{crs:Oe,center:void 0,zoom:void 0,minZoom:void 0,maxZoom:void 0,layers:[],maxBounds:void 0,renderer:void 0,zoomAnimation:!0,zoomAnimationThreshold:4,fadeAnimation:!0,markerZoomAnimation:!0,transform3DLimit:8388608,zoomSnap:1,zoomDelta:1,trackResize:!0},initialize:function(t,e){e=O(this,e),this._handlers=[],this._layers={},this._zoomBoundLayers={},this._sizeChanged=!0,this._initContainer(t),this._initLayout(),this._onResize=m(this._onResize,this),this._initEvents(),e.maxBounds&&this.setMaxBounds(e.maxBounds),e.zoom!==void 0&&(this._zoom=this._limitZoom(e.zoom)),e.center&&e.zoom!==void 0&&this.setView(S(e.center),e.zoom,{reset:!0}),this.callInitHooks(),this._zoomAnimated=jt&&y.any3d&&!y.mobileOpera&&this.options.zoomAnimation,this._zoomAnimated&&(this._createAnimProxy(),T(this._proxy,Wi,this._catchTransitionEnd,this)),this._addLayers(this.options.layers)},setView:function(t,e,i){if(e=e===void 0?this._zoom:this._limitZoom(e),t=this._limitCenter(S(t),e,this.options.maxBounds),i=i||{},this._stop(),this._loaded&&!i.reset&&i!==!0){i.animate!==void 0&&(i.zoom=a({animate:i.animate},i.zoom),i.pan=a({animate:i.animate,duration:i.duration},i.pan));var n=this._zoom!==e?this._tryAnimatedZoom&&this._tryAnimatedZoom(t,e,i.zoom):this._tryAnimatedPan(t,i.pan);if(n)return clearTimeout(this._sizeTimer),this}return this._resetView(t,e,i.pan&&i.pan.noMoveStart),this},setZoom:function(t,e){return this._loaded?this.setView(this.getCenter(),t,{zoom:e}):(this._zoom=t,this)},zoomIn:function(t,e){return t=t||(y.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom+t,e)},zoomOut:function(t,e){return t=t||(y.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom-t,e)},setZoomAround:function(t,e,i){var n=this.getZoomScale(e),o=this.getSize().divideBy(2),s=t instanceof P?t:this.latLngToContainerPoint(t),r=s.subtract(o).multiplyBy(1-1/n),l=this.containerPointToLatLng(o.add(r));return this.setView(l,e,{zoom:i})},_getBoundsCenterZoom:function(t,e){e=e||{},t=t.getBounds?t.getBounds():$(t);var i=w(e.paddingTopLeft||e.padding||[0,0]),n=w(e.paddingBottomRight||e.padding||[0,0]),o=this.getBoundsZoom(t,!1,i.add(n));if(o=typeof e.maxZoom=="number"?Math.min(e.maxZoom,o):o,o===1/0)return{center:t.getCenter(),zoom:o};var s=n.subtract(i).divideBy(2),r=this.project(t.getSouthWest(),o),l=this.project(t.getNorthEast(),o),u=this.unproject(r.add(l).divideBy(2).add(s),o);return{center:u,zoom:o}},fitBounds:function(t,e){if(t=$(t),!t.isValid())throw new Error("Bounds are not valid.");var i=this._getBoundsCenterZoom(t,e);return this.setView(i.center,i.zoom,e)},fitWorld:function(t){return this.fitBounds([[-90,-180],[90,180]],t)},panTo:function(t,e){return this.setView(t,this._zoom,{pan:e})},panBy:function(t,e){if(t=w(t).round(),e=e||{},!t.x&&!t.y)return this.fire("moveend");if(e.animate!==!0&&!this.getSize().contains(t))return this._resetView(this.unproject(this.project(this.getCenter()).add(t)),this.getZoom()),this;if(this._panAnim||(this._panAnim=new Yi,this._panAnim.on({step:this._onPanTransitionStep,end:this._onPanTransitionEnd},this)),e.noMoveStart||this.fire("movestart"),e.animate!==!1){M(this._mapPane,"leaflet-pan-anim");var i=this._getMapPanePos().subtract(t).round();this._panAnim.run(this._mapPane,i,e.duration||.25,e.easeLinearity)}else this._rawPanBy(t),this.fire("move").fire("moveend");return this},flyTo:function(t,e,i){if(i=i||{},i.animate===!1||!y.any3d)return this.setView(t,e,i);this._stop();var n=this.project(this.getCenter()),o=this.project(t),s=this.getSize(),r=this._zoom;t=S(t),e=e===void 0?r:e;var l=Math.max(s.x,s.y),u=l*this.getZoomScale(r,e),p=o.distanceTo(n)||1,g=1.42,x=g*g;function z(F){var we=F?-1:1,us=F?u:l,cs=u*u-l*l+we*x*x*p*p,ds=2*us*x*p,ui=cs/ds,En=Math.sqrt(ui*ui+1)-ui,fs=En<1e-9?-18:Math.log(En);return fs}function U(F){return(Math.exp(F)-Math.exp(-F))/2}function j(F){return(Math.exp(F)+Math.exp(-F))/2}function ot(F){return U(F)/j(F)}var X=z(0);function Dt(F){return l*(j(X)/j(X+g*F))}function rs(F){return l*(j(X)*ot(X+g*F)-U(X))/x}function as(F){return 1-Math.pow(1-F,1.5)}var ls=Date.now(),Cn=(z(1)-X)/g,hs=i.duration?1e3*i.duration:1e3*Cn*.8;function Sn(){var F=(Date.now()-ls)/hs,we=as(F)*Cn;F<=1?(this._flyToFrame=G(Sn,this),this._move(this.unproject(n.add(o.subtract(n).multiplyBy(rs(we)/p)),r),this.getScaleZoom(l/Dt(we),r),{flyTo:!0})):this._move(t,e)._moveEnd(!0)}return this._moveStart(!0,i.noMoveStart),Sn.call(this),this},flyToBounds:function(t,e){var i=this._getBoundsCenterZoom(t,e);return this.flyTo(i.center,i.zoom,e)},setMaxBounds:function(t){return t=$(t),this.listens("moveend",this._panInsideMaxBounds)&&this.off("moveend",this._panInsideMaxBounds),t.isValid()?(this.options.maxBounds=t,this._loaded&&this._panInsideMaxBounds(),this.on("moveend",this._panInsideMaxBounds)):(this.options.maxBounds=null,this)},setMinZoom:function(t){var e=this.options.minZoom;return this.options.minZoom=t,this._loaded&&e!==t&&(this.fire("zoomlevelschange"),this.getZoom()<this.options.minZoom)?this.setZoom(t):this},setMaxZoom:function(t){var e=this.options.maxZoom;return this.options.maxZoom=t,this._loaded&&e!==t&&(this.fire("zoomlevelschange"),this.getZoom()>this.options.maxZoom)?this.setZoom(t):this},panInsideBounds:function(t,e){this._enforcingBounds=!0;var i=this.getCenter(),n=this._limitCenter(i,this._zoom,$(t));return i.equals(n)||this.panTo(n,e),this._enforcingBounds=!1,this},panInside:function(t,e){e=e||{};var i=w(e.paddingTopLeft||e.padding||[0,0]),n=w(e.paddingBottomRight||e.padding||[0,0]),o=this.project(this.getCenter()),s=this.project(t),r=this.getPixelBounds(),l=K([r.min.add(i),r.max.subtract(n)]),u=l.getSize();if(!l.contains(s)){this._enforcingBounds=!0;var p=s.subtract(l.getCenter()),g=l.extend(s).getSize().subtract(u);o.x+=p.x<0?-g.x:g.x,o.y+=p.y<0?-g.y:g.y,this.panTo(this.unproject(o),e),this._enforcingBounds=!1}return this},invalidateSize:function(t){if(!this._loaded)return this;t=a({animate:!1,pan:!0},t===!0?{animate:!0}:t);var e=this.getSize();this._sizeChanged=!0,this._lastCenter=null;var i=this.getSize(),n=e.divideBy(2).round(),o=i.divideBy(2).round(),s=n.subtract(o);return!s.x&&!s.y?this:(t.animate&&t.pan?this.panBy(s):(t.pan&&this._rawPanBy(s),this.fire("move"),t.debounceMoveend?(clearTimeout(this._sizeTimer),this._sizeTimer=setTimeout(m(this.fire,this,"moveend"),200)):this.fire("moveend")),this.fire("resize",{oldSize:e,newSize:i}))},stop:function(){return this.setZoom(this._limitZoom(this._zoom)),this.options.zoomSnap||this.fire("viewreset"),this._stop()},locate:function(t){if(t=this._locateOptions=a({timeout:1e4,watch:!1},t),!("geolocation"in navigator))return this._handleGeolocationError({code:0,message:"Geolocation not supported."}),this;var e=m(this._handleGeolocationResponse,this),i=m(this._handleGeolocationError,this);return t.watch?this._locationWatchId=navigator.geolocation.watchPosition(e,i,t):navigator.geolocation.getCurrentPosition(e,i,t),this},stopLocate:function(){return navigator.geolocation&&navigator.geolocation.clearWatch&&navigator.geolocation.clearWatch(this._locationWatchId),this._locateOptions&&(this._locateOptions.setView=!1),this},_handleGeolocationError:function(t){if(this._container._leaflet_id){var e=t.code,i=t.message||(e===1?"permission denied":e===2?"position unavailable":"timeout");this._locateOptions.setView&&!this._loaded&&this.fitWorld(),this.fire("locationerror",{code:e,message:"Geolocation error: "+i+"."})}},_handleGeolocationResponse:function(t){if(this._container._leaflet_id){var e=t.coords.latitude,i=t.coords.longitude,n=new Z(e,i),o=n.toBounds(t.coords.accuracy*2),s=this._locateOptions;if(s.setView){var r=this.getBoundsZoom(o);this.setView(n,s.maxZoom?Math.min(r,s.maxZoom):r)}var l={latlng:n,bounds:o,timestamp:t.timestamp};for(var u in t.coords)typeof t.coords[u]=="number"&&(l[u]=t.coords[u]);this.fire("locationfound",l)}},addHandler:function(t,e){if(!e)return this;var i=this[t]=new e(this);return this._handlers.push(i),this.options[t]&&i.enable(),this},remove:function(){if(this._initEvents(!0),this.options.maxBounds&&this.off("moveend",this._panInsideMaxBounds),this._containerId!==this._container._leaflet_id)throw new Error("Map container is being reused by another instance");try{delete this._container._leaflet_id,delete this._containerId}catch{this._container._leaflet_id=void 0,this._containerId=void 0}this._locationWatchId!==void 0&&this.stopLocate(),this._stop(),N(this._mapPane),this._clearControlPos&&this._clearControlPos(),this._resizeRequest&&(et(this._resizeRequest),this._resizeRequest=null),this._clearHandlers(),this._loaded&&this.fire("unload");var t;for(t in this._layers)this._layers[t].remove();for(t in this._panes)N(this._panes[t]);return this._layers=[],this._panes=[],delete this._mapPane,delete this._renderer,this},createPane:function(t,e){var i="leaflet-pane"+(t?" leaflet-"+t.replace("Pane","")+"-pane":""),n=A("div",i,e||this._mapPane);return t&&(this._panes[t]=n),n},getCenter:function(){return this._checkIfLoaded(),this._lastCenter&&!this._moved()?this._lastCenter.clone():this.layerPointToLatLng(this._getCenterLayerPoint())},getZoom:function(){return this._zoom},getBounds:function(){var t=this.getPixelBounds(),e=this.unproject(t.getBottomLeft()),i=this.unproject(t.getTopRight());return new Y(e,i)},getMinZoom:function(){return this.options.minZoom===void 0?this._layersMinZoom||0:this.options.minZoom},getMaxZoom:function(){return this.options.maxZoom===void 0?this._layersMaxZoom===void 0?1/0:this._layersMaxZoom:this.options.maxZoom},getBoundsZoom:function(t,e,i){t=$(t),i=w(i||[0,0]);var n=this.getZoom()||0,o=this.getMinZoom(),s=this.getMaxZoom(),r=t.getNorthWest(),l=t.getSouthEast(),u=this.getSize().subtract(i),p=K(this.project(l,n),this.project(r,n)).getSize(),g=y.any3d?this.options.zoomSnap:1,x=u.x/p.x,z=u.y/p.y,U=e?Math.max(x,z):Math.min(x,z);return n=this.getScaleZoom(U,n),g&&(n=Math.round(n/(g/100))*(g/100),n=e?Math.ceil(n/g)*g:Math.floor(n/g)*g),Math.max(o,Math.min(s,n))},getSize:function(){return(!this._size||this._sizeChanged)&&(this._size=new P(this._container.clientWidth||0,this._container.clientHeight||0),this._sizeChanged=!1),this._size.clone()},getPixelBounds:function(t,e){var i=this._getTopLeftPoint(t,e);return new R(i,i.add(this.getSize()))},getPixelOrigin:function(){return this._checkIfLoaded(),this._pixelOrigin},getPixelWorldBounds:function(t){return this.options.crs.getProjectedBounds(t===void 0?this.getZoom():t)},getPane:function(t){return typeof t=="string"?this._panes[t]:t},getPanes:function(){return this._panes},getContainer:function(){return this._container},getZoomScale:function(t,e){var i=this.options.crs;return e=e===void 0?this._zoom:e,i.scale(t)/i.scale(e)},getScaleZoom:function(t,e){var i=this.options.crs;e=e===void 0?this._zoom:e;var n=i.zoom(t*i.scale(e));return isNaN(n)?1/0:n},project:function(t,e){return e=e===void 0?this._zoom:e,this.options.crs.latLngToPoint(S(t),e)},unproject:function(t,e){return e=e===void 0?this._zoom:e,this.options.crs.pointToLatLng(w(t),e)},layerPointToLatLng:function(t){var e=w(t).add(this.getPixelOrigin());return this.unproject(e)},latLngToLayerPoint:function(t){var e=this.project(S(t))._round();return e._subtract(this.getPixelOrigin())},wrapLatLng:function(t){return this.options.crs.wrapLatLng(S(t))},wrapLatLngBounds:function(t){return this.options.crs.wrapLatLngBounds($(t))},distance:function(t,e){return this.options.crs.distance(S(t),S(e))},containerPointToLayerPoint:function(t){return w(t).subtract(this._getMapPanePos())},layerPointToContainerPoint:function(t){return w(t).add(this._getMapPanePos())},containerPointToLatLng:function(t){var e=this.containerPointToLayerPoint(w(t));return this.layerPointToLatLng(e)},latLngToContainerPoint:function(t){return this.layerPointToContainerPoint(this.latLngToLayerPoint(S(t)))},mouseEventToContainerPoint:function(t){return Gi(t,this._container)},mouseEventToLayerPoint:function(t){return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(t))},mouseEventToLatLng:function(t){return this.layerPointToLatLng(this.mouseEventToLayerPoint(t))},_initContainer:function(t){var e=this._container=ji(t);if(e){if(e._leaflet_id)throw new Error("Map container is already initialized.")}else throw new Error("Map container not found.");T(e,"scroll",this._onScroll,this),this._containerId=f(e)},_initLayout:function(){var t=this._container;this._fadeAnimated=this.options.fadeAnimation&&y.any3d,M(t,"leaflet-container"+(y.touch?" leaflet-touch":"")+(y.retina?" leaflet-retina":"")+(y.ielt9?" leaflet-oldie":"")+(y.safari?" leaflet-safari":"")+(this._fadeAnimated?" leaflet-fade-anim":""));var e=qt(t,"position");e!=="absolute"&&e!=="relative"&&e!=="fixed"&&e!=="sticky"&&(t.style.position="relative"),this._initPanes(),this._initControlPos&&this._initControlPos()},_initPanes:function(){var t=this._panes={};this._paneRenderers={},this._mapPane=this.createPane("mapPane",this._container),H(this._mapPane,new P(0,0)),this.createPane("tilePane"),this.createPane("overlayPane"),this.createPane("shadowPane"),this.createPane("markerPane"),this.createPane("tooltipPane"),this.createPane("popupPane"),this.options.markerZoomAnimation||(M(t.markerPane,"leaflet-zoom-hide"),M(t.shadowPane,"leaflet-zoom-hide"))},_resetView:function(t,e,i){H(this._mapPane,new P(0,0));var n=!this._loaded;this._loaded=!0,e=this._limitZoom(e),this.fire("viewprereset");var o=this._zoom!==e;this._moveStart(o,i)._move(t,e)._moveEnd(o),this.fire("viewreset"),n&&this.fire("load")},_moveStart:function(t,e){return t&&this.fire("zoomstart"),e||this.fire("movestart"),this},_move:function(t,e,i,n){e===void 0&&(e=this._zoom);var o=this._zoom!==e;return this._zoom=e,this._lastCenter=t,this._pixelOrigin=this._getNewPixelOrigin(t),n?i&&i.pinch&&this.fire("zoom",i):((o||i&&i.pinch)&&this.fire("zoom",i),this.fire("move",i)),this},_moveEnd:function(t){return t&&this.fire("zoomend"),this.fire("moveend")},_stop:function(){return et(this._flyToFrame),this._panAnim&&this._panAnim.stop(),this},_rawPanBy:function(t){H(this._mapPane,this._getMapPanePos().subtract(t))},_getZoomSpan:function(){return this.getMaxZoom()-this.getMinZoom()},_panInsideMaxBounds:function(){this._enforcingBounds||this.panInsideBounds(this.options.maxBounds)},_checkIfLoaded:function(){if(!this._loaded)throw new Error("Set map center and zoom first.")},_initEvents:function(t){this._targets={},this._targets[f(this._container)]=this;var e=t?I:T;e(this._container,"click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup",this._handleDOMEvent,this),this.options.trackResize&&e(window,"resize",this._onResize,this),y.any3d&&this.options.transform3DLimit&&(t?this.off:this.on).call(this,"moveend",this._onMoveEnd)},_onResize:function(){et(this._resizeRequest),this._resizeRequest=G(function(){this.invalidateSize({debounceMoveend:!0})},this)},_onScroll:function(){this._container.scrollTop=0,this._container.scrollLeft=0},_onMoveEnd:function(){var t=this._getMapPanePos();Math.max(Math.abs(t.x),Math.abs(t.y))>=this.options.transform3DLimit&&this._resetView(this.getCenter(),this.getZoom())},_findEventTargets:function(t,e){for(var i=[],n,o=e==="mouseout"||e==="mouseover",s=t.target||t.srcElement,r=!1;s;){if(n=this._targets[f(s)],n&&(e==="click"||e==="preclick")&&this._draggableMoved(n)){r=!0;break}if(n&&n.listens(e,!0)&&(o&&!Qe(s,t)||(i.push(n),o))||s===this._container)break;s=s.parentNode}return!i.length&&!r&&!o&&this.listens(e,!0)&&(i=[this]),i},_isClickDisabled:function(t){for(;t&&t!==this._container;){if(t._leaflet_disable_click)return!0;t=t.parentNode}},_handleDOMEvent:function(t){var e=t.target||t.srcElement;if(!(!this._loaded||e._leaflet_disable_events||t.type==="click"&&this._isClickDisabled(e))){var i=t.type;i==="mousedown"&&Ve(e),this._fireDOMEvent(t,i)}},_mouseEvents:["click","dblclick","mouseover","mouseout","contextmenu"],_fireDOMEvent:function(t,e,i){if(t.type==="click"){var n=a({},t);n.type="preclick",this._fireDOMEvent(n,n.type,i)}var o=this._findEventTargets(t,e);if(i){for(var s=[],r=0;r<i.length;r++)i[r].listens(e,!0)&&s.push(i[r]);o=s.concat(o)}if(o.length){e==="contextmenu"&&q(t);var l=o[0],u={originalEvent:t};if(t.type!=="keypress"&&t.type!=="keydown"&&t.type!=="keyup"){var p=l.getLatLng&&(!l._radius||l._radius<=10);u.containerPoint=p?this.latLngToContainerPoint(l.getLatLng()):this.mouseEventToContainerPoint(t),u.layerPoint=this.containerPointToLayerPoint(u.containerPoint),u.latlng=p?l.getLatLng():this.layerPointToLatLng(u.layerPoint)}for(r=0;r<o.length;r++)if(o[r].fire(e,u,!0),u.originalEvent._stopped||o[r].options.bubblingMouseEvents===!1&&ze(this._mouseEvents,e)!==-1)return}},_draggableMoved:function(t){return t=t.dragging&&t.dragging.enabled()?t:this,t.dragging&&t.dragging.moved()||this.boxZoom&&this.boxZoom.moved()},_clearHandlers:function(){for(var t=0,e=this._handlers.length;t<e;t++)this._handlers[t].disable()},whenReady:function(t,e){return this._loaded?t.call(e||this,{target:this}):this.on("load",t,e),this},_getMapPanePos:function(){return Tt(this._mapPane)||new P(0,0)},_moved:function(){var t=this._getMapPanePos();return t&&!t.equals([0,0])},_getTopLeftPoint:function(t,e){var i=t&&e!==void 0?this._getNewPixelOrigin(t,e):this.getPixelOrigin();return i.subtract(this._getMapPanePos())},_getNewPixelOrigin:function(t,e){var i=this.getSize()._divideBy(2);return this.project(t,e)._subtract(i)._add(this._getMapPanePos())._round()},_latLngToNewLayerPoint:function(t,e,i){var n=this._getNewPixelOrigin(i,e);return this.project(t,e)._subtract(n)},_latLngBoundsToNewLayerBounds:function(t,e,i){var n=this._getNewPixelOrigin(i,e);return K([this.project(t.getSouthWest(),e)._subtract(n),this.project(t.getNorthWest(),e)._subtract(n),this.project(t.getSouthEast(),e)._subtract(n),this.project(t.getNorthEast(),e)._subtract(n)])},_getCenterLayerPoint:function(){return this.containerPointToLayerPoint(this.getSize()._divideBy(2))},_getCenterOffset:function(t){return this.latLngToLayerPoint(t).subtract(this._getCenterLayerPoint())},_limitCenter:function(t,e,i){if(!i)return t;var n=this.project(t,e),o=this.getSize().divideBy(2),s=new R(n.subtract(o),n.add(o)),r=this._getBoundsOffset(s,i,e);return Math.abs(r.x)<=1&&Math.abs(r.y)<=1?t:this.unproject(n.add(r),e)},_limitOffset:function(t,e){if(!e)return t;var i=this.getPixelBounds(),n=new R(i.min.add(t),i.max.add(t));return t.add(this._getBoundsOffset(n,e))},_getBoundsOffset:function(t,e,i){var n=K(this.project(e.getNorthEast(),i),this.project(e.getSouthWest(),i)),o=n.min.subtract(t.min),s=n.max.subtract(t.max),r=this._rebound(o.x,-s.x),l=this._rebound(o.y,-s.y);return new P(r,l)},_rebound:function(t,e){return t+e>0?Math.round(t-e)/2:Math.max(0,Math.ceil(t))-Math.max(0,Math.floor(e))},_limitZoom:function(t){var e=this.getMinZoom(),i=this.getMaxZoom(),n=y.any3d?this.options.zoomSnap:1;return n&&(t=Math.round(t/n)*n),Math.max(e,Math.min(i,t))},_onPanTransitionStep:function(){this.fire("move")},_onPanTransitionEnd:function(){D(this._mapPane,"leaflet-pan-anim"),this.fire("moveend")},_tryAnimatedPan:function(t,e){var i=this._getCenterOffset(t)._trunc();return(e&&e.animate)!==!0&&!this.getSize().contains(i)?!1:(this.panBy(i,e),!0)},_createAnimProxy:function(){var t=this._proxy=A("div","leaflet-proxy leaflet-zoom-animated");this._panes.mapPane.appendChild(t),this.on("zoomanim",function(e){var i=$e,n=this._proxy.style[i];Lt(this._proxy,this.project(e.center,e.zoom),this.getZoomScale(e.zoom,1)),n===this._proxy.style[i]&&this._animatingZoom&&this._onZoomTransitionEnd()},this),this.on("load moveend",this._animMoveEnd,this),this._on("unload",this._destroyAnimProxy,this)},_destroyAnimProxy:function(){N(this._proxy),this.off("load moveend",this._animMoveEnd,this),delete this._proxy},_animMoveEnd:function(){var t=this.getCenter(),e=this.getZoom();Lt(this._proxy,this.project(t,e),this.getZoomScale(e,1))},_catchTransitionEnd:function(t){this._animatingZoom&&t.propertyName.indexOf("transform")>=0&&this._onZoomTransitionEnd()},_nothingToAnimate:function(){return!this._container.getElementsByClassName("leaflet-zoom-animated").length},_tryAnimatedZoom:function(t,e,i){if(this._animatingZoom)return!0;if(i=i||{},!this._zoomAnimated||i.animate===!1||this._nothingToAnimate()||Math.abs(e-this._zoom)>this.options.zoomAnimationThreshold)return!1;var n=this.getZoomScale(e),o=this._getCenterOffset(t)._divideBy(1-1/n);return i.animate!==!0&&!this.getSize().contains(o)?!1:(G(function(){this._moveStart(!0,i.noMoveStart||!1)._animateZoom(t,e,!0)},this),!0)},_animateZoom:function(t,e,i,n){this._mapPane&&(i&&(this._animatingZoom=!0,this._animateToCenter=t,this._animateToZoom=e,M(this._mapPane,"leaflet-zoom-anim")),this.fire("zoomanim",{center:t,zoom:e,noUpdate:n}),this._tempFireZoomEvent||(this._tempFireZoomEvent=this._zoom!==this._animateToZoom),this._move(this._animateToCenter,this._animateToZoom,void 0,!0),setTimeout(m(this._onZoomTransitionEnd,this),250))},_onZoomTransitionEnd:function(){this._animatingZoom&&(this._mapPane&&D(this._mapPane,"leaflet-zoom-anim"),this._animatingZoom=!1,this._move(this._animateToCenter,this._animateToZoom,void 0,!0),this._tempFireZoomEvent&&this.fire("zoom"),delete this._tempFireZoomEvent,this.fire("move"),this._moveEnd(!0))}});function Po(t,e){return new E(t,e)}var rt=pt.extend({options:{position:"topright"},initialize:function(t){O(this,t)},getPosition:function(){return this.options.position},setPosition:function(t){var e=this._map;return e&&e.removeControl(this),this.options.position=t,e&&e.addControl(this),this},getContainer:function(){return this._container},addTo:function(t){this.remove(),this._map=t;var e=this._container=this.onAdd(t),i=this.getPosition(),n=t._controlCorners[i];return M(e,"leaflet-control"),i.indexOf("bottom")!==-1?n.insertBefore(e,n.firstChild):n.appendChild(e),this._map.on("unload",this.remove,this),this},remove:function(){return this._map?(N(this._container),this.onRemove&&this.onRemove(this._map),this._map.off("unload",this.remove,this),this._map=null,this):this},_refocusOnMap:function(t){this._map&&t&&t.screenX>0&&t.screenY>0&&this._map.getContainer().focus()}}),Yt=function(t){return new rt(t)};E.include({addControl:function(t){return t.addTo(this),this},removeControl:function(t){return t.remove(),this},_initControlPos:function(){var t=this._controlCorners={},e="leaflet-",i=this._controlContainer=A("div",e+"control-container",this._container);function n(o,s){var r=e+o+" "+e+s;t[o+s]=A("div",r,i)}n("top","left"),n("top","right"),n("bottom","left"),n("bottom","right")},_clearControlPos:function(){for(var t in this._controlCorners)N(this._controlCorners[t]);N(this._controlContainer),delete this._controlCorners,delete this._controlContainer}});var Xi=rt.extend({options:{collapsed:!0,position:"topright",autoZIndex:!0,hideSingleBase:!1,sortLayers:!1,sortFunction:function(t,e,i,n){return i<n?-1:n<i?1:0}},initialize:function(t,e,i){O(this,i),this._layerControlInputs=[],this._layers=[],this._lastZIndex=0,this._handlingClick=!1,this._preventClick=!1;for(var n in t)this._addLayer(t[n],n);for(n in e)this._addLayer(e[n],n,!0)},onAdd:function(t){this._initLayout(),this._update(),this._map=t,t.on("zoomend",this._checkDisabledLayers,this);for(var e=0;e<this._layers.length;e++)this._layers[e].layer.on("add remove",this._onLayerChange,this);return this._container},addTo:function(t){return rt.prototype.addTo.call(this,t),this._expandIfNotCollapsed()},onRemove:function(){this._map.off("zoomend",this._checkDisabledLayers,this);for(var t=0;t<this._layers.length;t++)this._layers[t].layer.off("add remove",this._onLayerChange,this)},addBaseLayer:function(t,e){return this._addLayer(t,e),this._map?this._update():this},addOverlay:function(t,e){return this._addLayer(t,e,!0),this._map?this._update():this},removeLayer:function(t){t.off("add remove",this._onLayerChange,this);var e=this._getLayer(f(t));return e&&this._layers.splice(this._layers.indexOf(e),1),this._map?this._update():this},expand:function(){M(this._container,"leaflet-control-layers-expanded"),this._section.style.height=null;var t=this._map.getSize().y-(this._container.offsetTop+50);return t<this._section.clientHeight?(M(this._section,"leaflet-control-layers-scrollbar"),this._section.style.height=t+"px"):D(this._section,"leaflet-control-layers-scrollbar"),this._checkDisabledLayers(),this},collapse:function(){return D(this._container,"leaflet-control-layers-expanded"),this},_initLayout:function(){var t="leaflet-control-layers",e=this._container=A("div",t),i=this.options.collapsed;e.setAttribute("aria-haspopup",!0),Kt(e),Je(e);var n=this._section=A("section",t+"-list");i&&(this._map.on("click",this.collapse,this),T(e,{mouseenter:this._expandSafely,mouseleave:this.collapse},this));var o=this._layersLink=A("a",t+"-toggle",e);o.href="#",o.title="Layers",o.setAttribute("role","button"),T(o,{keydown:function(s){s.keyCode===13&&this._expandSafely()},click:function(s){q(s),this._expandSafely()}},this),i||this.expand(),this._baseLayersList=A("div",t+"-base",n),this._separator=A("div",t+"-separator",n),this._overlaysList=A("div",t+"-overlays",n),e.appendChild(n)},_getLayer:function(t){for(var e=0;e<this._layers.length;e++)if(this._layers[e]&&f(this._layers[e].layer)===t)return this._layers[e]},_addLayer:function(t,e,i){this._map&&t.on("add remove",this._onLayerChange,this),this._layers.push({layer:t,name:e,overlay:i}),this.options.sortLayers&&this._layers.sort(m(function(n,o){return this.options.sortFunction(n.layer,o.layer,n.name,o.name)},this)),this.options.autoZIndex&&t.setZIndex&&(this._lastZIndex++,t.setZIndex(this._lastZIndex)),this._expandIfNotCollapsed()},_update:function(){if(!this._container)return this;re(this._baseLayersList),re(this._overlaysList),this._layerControlInputs=[];var t,e,i,n,o=0;for(i=0;i<this._layers.length;i++)n=this._layers[i],this._addItem(n),e=e||n.overlay,t=t||!n.overlay,o+=n.overlay?0:1;return this.options.hideSingleBase&&(t=t&&o>1,this._baseLayersList.style.display=t?"":"none"),this._separator.style.display=e&&t?"":"none",this},_onLayerChange:function(t){this._handlingClick||this._update();var e=this._getLayer(f(t.target)),i=e.overlay?t.type==="add"?"overlayadd":"overlayremove":t.type==="add"?"baselayerchange":null;i&&this._map.fire(i,e)},_createRadioElement:function(t,e){var i='<input type="radio" class="leaflet-control-layers-selector" name="'+t+'"'+(e?' checked="checked"':"")+"/>",n=document.createElement("div");return n.innerHTML=i,n.firstChild},_addItem:function(t){var e=document.createElement("label"),i=this._map.hasLayer(t.layer),n;t.overlay?(n=document.createElement("input"),n.type="checkbox",n.className="leaflet-control-layers-selector",n.defaultChecked=i):n=this._createRadioElement("leaflet-base-layers_"+f(this),i),this._layerControlInputs.push(n),n.layerId=f(t.layer),T(n,"click",this._onInputClick,this);var o=document.createElement("span");o.innerHTML=" "+t.name;var s=document.createElement("span");e.appendChild(s),s.appendChild(n),s.appendChild(o);var r=t.overlay?this._overlaysList:this._baseLayersList;return r.appendChild(e),this._checkDisabledLayers(),e},_onInputClick:function(){if(!this._preventClick){var t=this._layerControlInputs,e,i,n=[],o=[];this._handlingClick=!0;for(var s=t.length-1;s>=0;s--)e=t[s],i=this._getLayer(e.layerId).layer,e.checked?n.push(i):e.checked||o.push(i);for(s=0;s<o.length;s++)this._map.hasLayer(o[s])&&this._map.removeLayer(o[s]);for(s=0;s<n.length;s++)this._map.hasLayer(n[s])||this._map.addLayer(n[s]);this._handlingClick=!1,this._refocusOnMap()}},_checkDisabledLayers:function(){for(var t=this._layerControlInputs,e,i,n=this._map.getZoom(),o=t.length-1;o>=0;o--)e=t[o],i=this._getLayer(e.layerId).layer,e.disabled=i.options.minZoom!==void 0&&n<i.options.minZoom||i.options.maxZoom!==void 0&&n>i.options.maxZoom},_expandIfNotCollapsed:function(){return this._map&&!this.options.collapsed&&this.expand(),this},_expandSafely:function(){var t=this._section;this._preventClick=!0,T(t,"click",q),this.expand();var e=this;setTimeout(function(){I(t,"click",q),e._preventClick=!1})}}),Lo=function(t,e,i){return new Xi(t,e,i)},ti=rt.extend({options:{position:"topleft",zoomInText:'<span aria-hidden="true">+</span>',zoomInTitle:"Zoom in",zoomOutText:'<span aria-hidden="true">&#x2212;</span>',zoomOutTitle:"Zoom out"},onAdd:function(t){var e="leaflet-control-zoom",i=A("div",e+" leaflet-bar"),n=this.options;return this._zoomInButton=this._createButton(n.zoomInText,n.zoomInTitle,e+"-in",i,this._zoomIn),this._zoomOutButton=this._createButton(n.zoomOutText,n.zoomOutTitle,e+"-out",i,this._zoomOut),this._updateDisabled(),t.on("zoomend zoomlevelschange",this._updateDisabled,this),i},onRemove:function(t){t.off("zoomend zoomlevelschange",this._updateDisabled,this)},disable:function(){return this._disabled=!0,this._updateDisabled(),this},enable:function(){return this._disabled=!1,this._updateDisabled(),this},_zoomIn:function(t){!this._disabled&&this._map._zoom<this._map.getMaxZoom()&&this._map.zoomIn(this._map.options.zoomDelta*(t.shiftKey?3:1))},_zoomOut:function(t){!this._disabled&&this._map._zoom>this._map.getMinZoom()&&this._map.zoomOut(this._map.options.zoomDelta*(t.shiftKey?3:1))},_createButton:function(t,e,i,n,o){var s=A("a",i,n);return s.innerHTML=t,s.href="#",s.title=e,s.setAttribute("role","button"),s.setAttribute("aria-label",e),Kt(s),T(s,"click",Mt),T(s,"click",o,this),T(s,"click",this._refocusOnMap,this),s},_updateDisabled:function(){var t=this._map,e="leaflet-disabled";D(this._zoomInButton,e),D(this._zoomOutButton,e),this._zoomInButton.setAttribute("aria-disabled","false"),this._zoomOutButton.setAttribute("aria-disabled","false"),(this._disabled||t._zoom===t.getMinZoom())&&(M(this._zoomOutButton,e),this._zoomOutButton.setAttribute("aria-disabled","true")),(this._disabled||t._zoom===t.getMaxZoom())&&(M(this._zoomInButton,e),this._zoomInButton.setAttribute("aria-disabled","true"))}});E.mergeOptions({zoomControl:!0}),E.addInitHook(function(){this.options.zoomControl&&(this.zoomControl=new ti,this.addControl(this.zoomControl))});var To=function(t){return new ti(t)},Ji=rt.extend({options:{position:"bottomleft",maxWidth:100,metric:!0,imperial:!0},onAdd:function(t){var e="leaflet-control-scale",i=A("div",e),n=this.options;return this._addScales(n,e+"-line",i),t.on(n.updateWhenIdle?"moveend":"move",this._update,this),t.whenReady(this._update,this),i},onRemove:function(t){t.off(this.options.updateWhenIdle?"moveend":"move",this._update,this)},_addScales:function(t,e,i){t.metric&&(this._mScale=A("div",e,i)),t.imperial&&(this._iScale=A("div",e,i))},_update:function(){var t=this._map,e=t.getSize().y/2,i=t.distance(t.containerPointToLatLng([0,e]),t.containerPointToLatLng([this.options.maxWidth,e]));this._updateScales(i)},_updateScales:function(t){this.options.metric&&t&&this._updateMetric(t),this.options.imperial&&t&&this._updateImperial(t)},_updateMetric:function(t){var e=this._getRoundNum(t),i=e<1e3?e+" m":e/1e3+" km";this._updateScale(this._mScale,i,e/t)},_updateImperial:function(t){var e=t*3.2808399,i,n,o;e>5280?(i=e/5280,n=this._getRoundNum(i),this._updateScale(this._iScale,n+" mi",n/i)):(o=this._getRoundNum(e),this._updateScale(this._iScale,o+" ft",o/e))},_updateScale:function(t,e,i){t.style.width=Math.round(this.options.maxWidth*i)+"px",t.innerHTML=e},_getRoundNum:function(t){var e=Math.pow(10,(Math.floor(t)+"").length-1),i=t/e;return i=i>=10?10:i>=5?5:i>=3?3:i>=2?2:1,e*i}}),ko=function(t){return new Ji(t)},Mo='<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>',ei=rt.extend({options:{position:"bottomright",prefix:'<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">'+(y.inlineSvg?Mo+" ":"")+"Leaflet</a>"},initialize:function(t){O(this,t),this._attributions={}},onAdd:function(t){t.attributionControl=this,this._container=A("div","leaflet-control-attribution"),Kt(this._container);for(var e in t._layers)t._layers[e].getAttribution&&this.addAttribution(t._layers[e].getAttribution());return this._update(),t.on("layeradd",this._addAttribution,this),this._container},onRemove:function(t){t.off("layeradd",this._addAttribution,this)},_addAttribution:function(t){t.layer.getAttribution&&(this.addAttribution(t.layer.getAttribution()),t.layer.once("remove",function(){this.removeAttribution(t.layer.getAttribution())},this))},setPrefix:function(t){return this.options.prefix=t,this._update(),this},addAttribution:function(t){return t?(this._attributions[t]||(this._attributions[t]=0),this._attributions[t]++,this._update(),this):this},removeAttribution:function(t){return t?(this._attributions[t]&&(this._attributions[t]--,this._update()),this):this},_update:function(){if(this._map){var t=[];for(var e in this._attributions)this._attributions[e]&&t.push(e);var i=[];this.options.prefix&&i.push(this.options.prefix),t.length&&i.push(t.join(", ")),this._container.innerHTML=i.join(' <span aria-hidden="true">|</span> ')}}});E.mergeOptions({attributionControl:!0}),E.addInitHook(function(){this.options.attributionControl&&new ei().addTo(this)});var zo=function(t){return new ei(t)};rt.Layers=Xi,rt.Zoom=ti,rt.Scale=Ji,rt.Attribution=ei,Yt.layers=Lo,Yt.zoom=To,Yt.scale=ko,Yt.attribution=zo;var dt=pt.extend({initialize:function(t){this._map=t},enable:function(){return this._enabled?this:(this._enabled=!0,this.addHooks(),this)},disable:function(){return this._enabled?(this._enabled=!1,this.removeHooks(),this):this},enabled:function(){return!!this._enabled}});dt.addTo=function(t,e){return t.addHandler(e,this),this};var Co={Events:tt},Qi=y.touch?"touchstart mousedown":"mousedown",wt=Ht.extend({options:{clickTolerance:3},initialize:function(t,e,i,n){O(this,n),this._element=t,this._dragStartTarget=e||t,this._preventOutline=i},enable:function(){this._enabled||(T(this._dragStartTarget,Qi,this._onDown,this),this._enabled=!0)},disable:function(){this._enabled&&(wt._dragging===this&&this.finishDrag(!0),I(this._dragStartTarget,Qi,this._onDown,this),this._enabled=!1,this._moved=!1)},_onDown:function(t){if(this._enabled&&(this._moved=!1,!He(this._element,"leaflet-zoom-anim"))){if(t.touches&&t.touches.length!==1){wt._dragging===this&&this.finishDrag();return}if(!(wt._dragging||t.shiftKey||t.which!==1&&t.button!==1&&!t.touches)&&(wt._dragging=this,this._preventOutline&&Ve(this._element),je(),Ut(),!this._moving)){this.fire("down");var e=t.touches?t.touches[0]:t,i=qi(this._element);this._startPoint=new P(e.clientX,e.clientY),this._startPos=Tt(this._element),this._parentScale=Ge(i);var n=t.type==="mousedown";T(document,n?"mousemove":"touchmove",this._onMove,this),T(document,n?"mouseup":"touchend touchcancel",this._onUp,this)}}},_onMove:function(t){if(this._enabled){if(t.touches&&t.touches.length>1){this._moved=!0;return}var e=t.touches&&t.touches.length===1?t.touches[0]:t,i=new P(e.clientX,e.clientY)._subtract(this._startPoint);!i.x&&!i.y||Math.abs(i.x)+Math.abs(i.y)<this.options.clickTolerance||(i.x/=this._parentScale.x,i.y/=this._parentScale.y,q(t),this._moved||(this.fire("dragstart"),this._moved=!0,M(document.body,"leaflet-dragging"),this._lastTarget=t.target||t.srcElement,window.SVGElementInstance&&this._lastTarget instanceof window.SVGElementInstance&&(this._lastTarget=this._lastTarget.correspondingUseElement),M(this._lastTarget,"leaflet-drag-target")),this._newPos=this._startPos.add(i),this._moving=!0,this._lastEvent=t,this._updatePosition())}},_updatePosition:function(){var t={originalEvent:this._lastEvent};this.fire("predrag",t),H(this._element,this._newPos),this.fire("drag",t)},_onUp:function(){this._enabled&&this.finishDrag()},finishDrag:function(t){D(document.body,"leaflet-dragging"),this._lastTarget&&(D(this._lastTarget,"leaflet-drag-target"),this._lastTarget=null),I(document,"mousemove touchmove",this._onMove,this),I(document,"mouseup touchend touchcancel",this._onUp,this),qe(),Vt();var e=this._moved&&this._moving;this._moving=!1,wt._dragging=!1,e&&this.fire("dragend",{noInertia:t,distance:this._newPos.distanceTo(this._startPos)})}});function tn(t,e,i){var n,o=[1,4,2,8],s,r,l,u,p,g,x,z;for(s=0,g=t.length;s<g;s++)t[s]._code=zt(t[s],e);for(l=0;l<4;l++){for(x=o[l],n=[],s=0,g=t.length,r=g-1;s<g;r=s++)u=t[s],p=t[r],u._code&x?p._code&x||(z=ce(p,u,x,e,i),z._code=zt(z,e),n.push(z)):(p._code&x&&(z=ce(p,u,x,e,i),z._code=zt(z,e),n.push(z)),n.push(u));t=n}return t}function en(t,e){var i,n,o,s,r,l,u,p,g;if(!t||t.length===0)throw new Error("latlngs not passed");nt(t)||(console.warn("latlngs are not flat! Only the first ring will be used"),t=t[0]);var x=S([0,0]),z=$(t),U=z.getNorthWest().distanceTo(z.getSouthWest())*z.getNorthEast().distanceTo(z.getNorthWest());U<1700&&(x=ii(t));var j=t.length,ot=[];for(i=0;i<j;i++){var X=S(t[i]);ot.push(e.project(S([X.lat-x.lat,X.lng-x.lng])))}for(l=u=p=0,i=0,n=j-1;i<j;n=i++)o=ot[i],s=ot[n],r=o.y*s.x-s.y*o.x,u+=(o.x+s.x)*r,p+=(o.y+s.y)*r,l+=r*3;l===0?g=ot[0]:g=[u/l,p/l];var Dt=e.unproject(w(g));return S([Dt.lat+x.lat,Dt.lng+x.lng])}function ii(t){for(var e=0,i=0,n=0,o=0;o<t.length;o++){var s=S(t[o]);e+=s.lat,i+=s.lng,n++}return S([e/n,i/n])}var So={__proto__:null,clipPolygon:tn,polygonCenter:en,centroid:ii};function nn(t,e){if(!e||!t.length)return t.slice();var i=e*e;return t=Oo(t,i),t=Ao(t,i),t}function on(t,e,i){return Math.sqrt(Xt(t,e,i,!0))}function Eo(t,e,i){return Xt(t,e,i)}function Ao(t,e){var i=t.length,n=typeof Uint8Array<"u"?Uint8Array:Array,o=new n(i);o[0]=o[i-1]=1,ni(t,o,e,0,i-1);var s,r=[];for(s=0;s<i;s++)o[s]&&r.push(t[s]);return r}function ni(t,e,i,n,o){var s=0,r,l,u;for(l=n+1;l<=o-1;l++)u=Xt(t[l],t[n],t[o],!0),u>s&&(r=l,s=u);s>i&&(e[r]=1,ni(t,e,i,n,r),ni(t,e,i,r,o))}function Oo(t,e){for(var i=[t[0]],n=1,o=0,s=t.length;n<s;n++)Zo(t[n],t[o])>e&&(i.push(t[n]),o=n);return o<s-1&&i.push(t[s-1]),i}var sn;function rn(t,e,i,n,o){var s=n?sn:zt(t,i),r=zt(e,i),l,u,p;for(sn=r;;){if(!(s|r))return[t,e];if(s&r)return!1;l=s||r,u=ce(t,e,l,i,o),p=zt(u,i),l===s?(t=u,s=p):(e=u,r=p)}}function ce(t,e,i,n,o){var s=e.x-t.x,r=e.y-t.y,l=n.min,u=n.max,p,g;return i&8?(p=t.x+s*(u.y-t.y)/r,g=u.y):i&4?(p=t.x+s*(l.y-t.y)/r,g=l.y):i&2?(p=u.x,g=t.y+r*(u.x-t.x)/s):i&1&&(p=l.x,g=t.y+r*(l.x-t.x)/s),new P(p,g,o)}function zt(t,e){var i=0;return t.x<e.min.x?i|=1:t.x>e.max.x&&(i|=2),t.y<e.min.y?i|=4:t.y>e.max.y&&(i|=8),i}function Zo(t,e){var i=e.x-t.x,n=e.y-t.y;return i*i+n*n}function Xt(t,e,i,n){var o=e.x,s=e.y,r=i.x-o,l=i.y-s,u=r*r+l*l,p;return u>0&&(p=((t.x-o)*r+(t.y-s)*l)/u,p>1?(o=i.x,s=i.y):p>0&&(o+=r*p,s+=l*p)),r=t.x-o,l=t.y-s,n?r*r+l*l:new P(o,s)}function nt(t){return!st(t[0])||typeof t[0][0]!="object"&&typeof t[0][0]<"u"}function an(t){return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."),nt(t)}function ln(t,e){var i,n,o,s,r,l,u,p;if(!t||t.length===0)throw new Error("latlngs not passed");nt(t)||(console.warn("latlngs are not flat! Only the first ring will be used"),t=t[0]);var g=S([0,0]),x=$(t),z=x.getNorthWest().distanceTo(x.getSouthWest())*x.getNorthEast().distanceTo(x.getNorthWest());z<1700&&(g=ii(t));var U=t.length,j=[];for(i=0;i<U;i++){var ot=S(t[i]);j.push(e.project(S([ot.lat-g.lat,ot.lng-g.lng])))}for(i=0,n=0;i<U-1;i++)n+=j[i].distanceTo(j[i+1])/2;if(n===0)p=j[0];else for(i=0,s=0;i<U-1;i++)if(r=j[i],l=j[i+1],o=r.distanceTo(l),s+=o,s>n){u=(s-n)/o,p=[l.x-u*(l.x-r.x),l.y-u*(l.y-r.y)];break}var X=e.unproject(w(p));return S([X.lat+g.lat,X.lng+g.lng])}var Io={__proto__:null,simplify:nn,pointToSegmentDistance:on,closestPointOnSegment:Eo,clipSegment:rn,_getEdgeIntersection:ce,_getBitCode:zt,_sqClosestPointOnSegment:Xt,isFlat:nt,_flat:an,polylineCenter:ln},oi={project:function(t){return new P(t.lng,t.lat)},unproject:function(t){return new Z(t.y,t.x)},bounds:new R([-180,-90],[180,90])},si={R:6378137,R_MINOR:6356752314245179e-9,bounds:new R([-2003750834279e-5,-1549657073972e-5],[2003750834279e-5,1876465623138e-5]),project:function(t){var e=Math.PI/180,i=this.R,n=t.lat*e,o=this.R_MINOR/i,s=Math.sqrt(1-o*o),r=s*Math.sin(n),l=Math.tan(Math.PI/4-n/2)/Math.pow((1-r)/(1+r),s/2);return n=-i*Math.log(Math.max(l,1e-10)),new P(t.lng*e*i,n)},unproject:function(t){for(var e=180/Math.PI,i=this.R,n=this.R_MINOR/i,o=Math.sqrt(1-n*n),s=Math.exp(-t.y/i),r=Math.PI/2-2*Math.atan(s),l=0,u=.1,p;l<15&&Math.abs(u)>1e-7;l++)p=o*Math.sin(r),p=Math.pow((1-p)/(1+p),o/2),u=Math.PI/2-2*Math.atan(s*p)-r,r+=u;return new Z(r*e,t.x*e/i)}},Bo={__proto__:null,LonLat:oi,Mercator:si,SphericalMercator:Ee},Ro=a({},bt,{code:"EPSG:3395",projection:si,transformation:(function(){var t=.5/(Math.PI*si.R);return Ft(t,.5,-t,.5)})()}),hn=a({},bt,{code:"EPSG:4326",projection:oi,transformation:Ft(1/180,1,-1/180,.5)}),No=a({},mt,{projection:oi,transformation:Ft(1,0,-1,0),scale:function(t){return Math.pow(2,t)},zoom:function(t){return Math.log(t)/Math.LN2},distance:function(t,e){var i=e.lng-t.lng,n=e.lat-t.lat;return Math.sqrt(i*i+n*n)},infinite:!0});mt.Earth=bt,mt.EPSG3395=Ro,mt.EPSG3857=Oe,mt.EPSG900913=Wn,mt.EPSG4326=hn,mt.Simple=No;var at=Ht.extend({options:{pane:"overlayPane",attribution:null,bubblingMouseEvents:!0},addTo:function(t){return t.addLayer(this),this},remove:function(){return this.removeFrom(this._map||this._mapToAdd)},removeFrom:function(t){return t&&t.removeLayer(this),this},getPane:function(t){return this._map.getPane(t?this.options[t]||t:this.options.pane)},addInteractiveTarget:function(t){return this._map._targets[f(t)]=this,this},removeInteractiveTarget:function(t){return delete this._map._targets[f(t)],this},getAttribution:function(){return this.options.attribution},_layerAdd:function(t){var e=t.target;if(e.hasLayer(this)){if(this._map=e,this._zoomAnimated=e._zoomAnimated,this.getEvents){var i=this.getEvents();e.on(i,this),this.once("remove",function(){e.off(i,this)},this)}this.onAdd(e),this.fire("add"),e.fire("layeradd",{layer:this})}}});E.include({addLayer:function(t){if(!t._layerAdd)throw new Error("The provided object is not a Layer.");var e=f(t);return this._layers[e]?this:(this._layers[e]=t,t._mapToAdd=this,t.beforeAdd&&t.beforeAdd(this),this.whenReady(t._layerAdd,t),this)},removeLayer:function(t){var e=f(t);return this._layers[e]?(this._loaded&&t.onRemove(this),delete this._layers[e],this._loaded&&(this.fire("layerremove",{layer:t}),t.fire("remove")),t._map=t._mapToAdd=null,this):this},hasLayer:function(t){return f(t)in this._layers},eachLayer:function(t,e){for(var i in this._layers)t.call(e,this._layers[i]);return this},_addLayers:function(t){t=t?st(t)?t:[t]:[];for(var e=0,i=t.length;e<i;e++)this.addLayer(t[e])},_addZoomLimit:function(t){(!isNaN(t.options.maxZoom)||!isNaN(t.options.minZoom))&&(this._zoomBoundLayers[f(t)]=t,this._updateZoomLevels())},_removeZoomLimit:function(t){var e=f(t);this._zoomBoundLayers[e]&&(delete this._zoomBoundLayers[e],this._updateZoomLevels())},_updateZoomLevels:function(){var t=1/0,e=-1/0,i=this._getZoomSpan();for(var n in this._zoomBoundLayers){var o=this._zoomBoundLayers[n].options;t=o.minZoom===void 0?t:Math.min(t,o.minZoom),e=o.maxZoom===void 0?e:Math.max(e,o.maxZoom)}this._layersMaxZoom=e===-1/0?void 0:e,this._layersMinZoom=t===1/0?void 0:t,i!==this._getZoomSpan()&&this.fire("zoomlevelschange"),this.options.maxZoom===void 0&&this._layersMaxZoom&&this.getZoom()>this._layersMaxZoom&&this.setZoom(this._layersMaxZoom),this.options.minZoom===void 0&&this._layersMinZoom&&this.getZoom()<this._layersMinZoom&&this.setZoom(this._layersMinZoom)}});var Zt=at.extend({initialize:function(t,e){O(this,e),this._layers={};var i,n;if(t)for(i=0,n=t.length;i<n;i++)this.addLayer(t[i])},addLayer:function(t){var e=this.getLayerId(t);return this._layers[e]=t,this._map&&this._map.addLayer(t),this},removeLayer:function(t){var e=t in this._layers?t:this.getLayerId(t);return this._map&&this._layers[e]&&this._map.removeLayer(this._layers[e]),delete this._layers[e],this},hasLayer:function(t){var e=typeof t=="number"?t:this.getLayerId(t);return e in this._layers},clearLayers:function(){return this.eachLayer(this.removeLayer,this)},invoke:function(t){var e=Array.prototype.slice.call(arguments,1),i,n;for(i in this._layers)n=this._layers[i],n[t]&&n[t].apply(n,e);return this},onAdd:function(t){this.eachLayer(t.addLayer,t)},onRemove:function(t){this.eachLayer(t.removeLayer,t)},eachLayer:function(t,e){for(var i in this._layers)t.call(e,this._layers[i]);return this},getLayer:function(t){return this._layers[t]},getLayers:function(){var t=[];return this.eachLayer(t.push,t),t},setZIndex:function(t){return this.invoke("setZIndex",t)},getLayerId:function(t){return f(t)}}),Do=function(t,e){return new Zt(t,e)},_t=Zt.extend({addLayer:function(t){return this.hasLayer(t)?this:(t.addEventParent(this),Zt.prototype.addLayer.call(this,t),this.fire("layeradd",{layer:t}))},removeLayer:function(t){return this.hasLayer(t)?(t in this._layers&&(t=this._layers[t]),t.removeEventParent(this),Zt.prototype.removeLayer.call(this,t),this.fire("layerremove",{layer:t})):this},setStyle:function(t){return this.invoke("setStyle",t)},bringToFront:function(){return this.invoke("bringToFront")},bringToBack:function(){return this.invoke("bringToBack")},getBounds:function(){var t=new Y;for(var e in this._layers){var i=this._layers[e];t.extend(i.getBounds?i.getBounds():i.getLatLng())}return t}}),$o=function(t,e){return new _t(t,e)},It=pt.extend({options:{popupAnchor:[0,0],tooltipAnchor:[0,0],crossOrigin:!1},initialize:function(t){O(this,t)},createIcon:function(t){return this._createIcon("icon",t)},createShadow:function(t){return this._createIcon("shadow",t)},_createIcon:function(t,e){var i=this._getIconUrl(t);if(!i){if(t==="icon")throw new Error("iconUrl not set in Icon options (see the docs).");return null}var n=this._createImg(i,e&&e.tagName==="IMG"?e:null);return this._setIconStyles(n,t),(this.options.crossOrigin||this.options.crossOrigin==="")&&(n.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),n},_setIconStyles:function(t,e){var i=this.options,n=i[e+"Size"];typeof n=="number"&&(n=[n,n]);var o=w(n),s=w(e==="shadow"&&i.shadowAnchor||i.iconAnchor||o&&o.divideBy(2,!0));t.className="leaflet-marker-"+e+" "+(i.className||""),s&&(t.style.marginLeft=-s.x+"px",t.style.marginTop=-s.y+"px"),o&&(t.style.width=o.x+"px",t.style.height=o.y+"px")},_createImg:function(t,e){return e=e||document.createElement("img"),e.src=t,e},_getIconUrl:function(t){return y.retina&&this.options[t+"RetinaUrl"]||this.options[t+"Url"]}});function Ho(t){return new It(t)}var Jt=It.extend({options:{iconUrl:"marker-icon.png",iconRetinaUrl:"marker-icon-2x.png",shadowUrl:"marker-shadow.png",iconSize:[25,41],iconAnchor:[12,41],popupAnchor:[1,-34],tooltipAnchor:[16,-28],shadowSize:[41,41]},_getIconUrl:function(t){return typeof Jt.imagePath!="string"&&(Jt.imagePath=this._detectIconPath()),(this.options.imagePath||Jt.imagePath)+It.prototype._getIconUrl.call(this,t)},_stripUrl:function(t){var e=function(i,n,o){var s=n.exec(i);return s&&s[o]};return t=e(t,/^url\((['"])?(.+)\1\)$/,2),t&&e(t,/^(.*)marker-icon\.png$/,1)},_detectIconPath:function(){var t=A("div","leaflet-default-icon-path",document.body),e=qt(t,"background-image")||qt(t,"backgroundImage");if(document.body.removeChild(t),e=this._stripUrl(e),e)return e;var i=document.querySelector('link[href$="leaflet.css"]');return i?i.href.substring(0,i.href.length-11-1):""}}),un=dt.extend({initialize:function(t){this._marker=t},addHooks:function(){var t=this._marker._icon;this._draggable||(this._draggable=new wt(t,t,!0)),this._draggable.on({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).enable(),M(t,"leaflet-marker-draggable")},removeHooks:function(){this._draggable.off({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).disable(),this._marker._icon&&D(this._marker._icon,"leaflet-marker-draggable")},moved:function(){return this._draggable&&this._draggable._moved},_adjustPan:function(t){var e=this._marker,i=e._map,n=this._marker.options.autoPanSpeed,o=this._marker.options.autoPanPadding,s=Tt(e._icon),r=i.getPixelBounds(),l=i.getPixelOrigin(),u=K(r.min._subtract(l).add(o),r.max._subtract(l).subtract(o));if(!u.contains(s)){var p=w((Math.max(u.max.x,s.x)-u.max.x)/(r.max.x-u.max.x)-(Math.min(u.min.x,s.x)-u.min.x)/(r.min.x-u.min.x),(Math.max(u.max.y,s.y)-u.max.y)/(r.max.y-u.max.y)-(Math.min(u.min.y,s.y)-u.min.y)/(r.min.y-u.min.y)).multiplyBy(n);i.panBy(p,{animate:!1}),this._draggable._newPos._add(p),this._draggable._startPos._add(p),H(e._icon,this._draggable._newPos),this._onDrag(t),this._panRequest=G(this._adjustPan.bind(this,t))}},_onDragStart:function(){this._oldLatLng=this._marker.getLatLng(),this._marker.closePopup&&this._marker.closePopup(),this._marker.fire("movestart").fire("dragstart")},_onPreDrag:function(t){this._marker.options.autoPan&&(et(this._panRequest),this._panRequest=G(this._adjustPan.bind(this,t)))},_onDrag:function(t){var e=this._marker,i=e._shadow,n=Tt(e._icon),o=e._map.layerPointToLatLng(n);i&&H(i,n),e._latlng=o,t.latlng=o,t.oldLatLng=this._oldLatLng,e.fire("move",t).fire("drag",t)},_onDragEnd:function(t){et(this._panRequest),delete this._oldLatLng,this._marker.fire("moveend").fire("dragend",t)}}),de=at.extend({options:{icon:new Jt,interactive:!0,keyboard:!0,title:"",alt:"Marker",zIndexOffset:0,opacity:1,riseOnHover:!1,riseOffset:250,pane:"markerPane",shadowPane:"shadowPane",bubblingMouseEvents:!1,autoPanOnFocus:!0,draggable:!1,autoPan:!1,autoPanPadding:[50,50],autoPanSpeed:10},initialize:function(t,e){O(this,e),this._latlng=S(t)},onAdd:function(t){this._zoomAnimated=this._zoomAnimated&&t.options.markerZoomAnimation,this._zoomAnimated&&t.on("zoomanim",this._animateZoom,this),this._initIcon(),this.update()},onRemove:function(t){this.dragging&&this.dragging.enabled()&&(this.options.draggable=!0,this.dragging.removeHooks()),delete this.dragging,this._zoomAnimated&&t.off("zoomanim",this._animateZoom,this),this._removeIcon(),this._removeShadow()},getEvents:function(){return{zoom:this.update,viewreset:this.update}},getLatLng:function(){return this._latlng},setLatLng:function(t){var e=this._latlng;return this._latlng=S(t),this.update(),this.fire("move",{oldLatLng:e,latlng:this._latlng})},setZIndexOffset:function(t){return this.options.zIndexOffset=t,this.update()},getIcon:function(){return this.options.icon},setIcon:function(t){return this.options.icon=t,this._map&&(this._initIcon(),this.update()),this._popup&&this.bindPopup(this._popup,this._popup.options),this},getElement:function(){return this._icon},update:function(){if(this._icon&&this._map){var t=this._map.latLngToLayerPoint(this._latlng).round();this._setPos(t)}return this},_initIcon:function(){var t=this.options,e="leaflet-zoom-"+(this._zoomAnimated?"animated":"hide"),i=t.icon.createIcon(this._icon),n=!1;i!==this._icon&&(this._icon&&this._removeIcon(),n=!0,t.title&&(i.title=t.title),i.tagName==="IMG"&&(i.alt=t.alt||"")),M(i,e),t.keyboard&&(i.tabIndex="0",i.setAttribute("role","button")),this._icon=i,t.riseOnHover&&this.on({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&T(i,"focus",this._panOnFocus,this);var o=t.icon.createShadow(this._shadow),s=!1;o!==this._shadow&&(this._removeShadow(),s=!0),o&&(M(o,e),o.alt=""),this._shadow=o,t.opacity<1&&this._updateOpacity(),n&&this.getPane().appendChild(this._icon),this._initInteraction(),o&&s&&this.getPane(t.shadowPane).appendChild(this._shadow)},_removeIcon:function(){this.options.riseOnHover&&this.off({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&I(this._icon,"focus",this._panOnFocus,this),N(this._icon),this.removeInteractiveTarget(this._icon),this._icon=null},_removeShadow:function(){this._shadow&&N(this._shadow),this._shadow=null},_setPos:function(t){this._icon&&H(this._icon,t),this._shadow&&H(this._shadow,t),this._zIndex=t.y+this.options.zIndexOffset,this._resetZIndex()},_updateZIndex:function(t){this._icon&&(this._icon.style.zIndex=this._zIndex+t)},_animateZoom:function(t){var e=this._map._latLngToNewLayerPoint(this._latlng,t.zoom,t.center).round();this._setPos(e)},_initInteraction:function(){if(this.options.interactive&&(M(this._icon,"leaflet-interactive"),this.addInteractiveTarget(this._icon),un)){var t=this.options.draggable;this.dragging&&(t=this.dragging.enabled(),this.dragging.disable()),this.dragging=new un(this),t&&this.dragging.enable()}},setOpacity:function(t){return this.options.opacity=t,this._map&&this._updateOpacity(),this},_updateOpacity:function(){var t=this.options.opacity;this._icon&&it(this._icon,t),this._shadow&&it(this._shadow,t)},_bringToFront:function(){this._updateZIndex(this.options.riseOffset)},_resetZIndex:function(){this._updateZIndex(0)},_panOnFocus:function(){var t=this._map;if(t){var e=this.options.icon.options,i=e.iconSize?w(e.iconSize):w(0,0),n=e.iconAnchor?w(e.iconAnchor):w(0,0);t.panInside(this._latlng,{paddingTopLeft:n,paddingBottomRight:i.subtract(n)})}},_getPopupAnchor:function(){return this.options.icon.options.popupAnchor},_getTooltipAnchor:function(){return this.options.icon.options.tooltipAnchor}});function Fo(t,e){return new de(t,e)}var Pt=at.extend({options:{stroke:!0,color:"#3388ff",weight:3,opacity:1,lineCap:"round",lineJoin:"round",dashArray:null,dashOffset:null,fill:!1,fillColor:null,fillOpacity:.2,fillRule:"evenodd",interactive:!0,bubblingMouseEvents:!0},beforeAdd:function(t){this._renderer=t.getRenderer(this)},onAdd:function(){this._renderer._initPath(this),this._reset(),this._renderer._addPath(this)},onRemove:function(){this._renderer._removePath(this)},redraw:function(){return this._map&&this._renderer._updatePath(this),this},setStyle:function(t){return O(this,t),this._renderer&&(this._renderer._updateStyle(this),this.options.stroke&&t&&Object.prototype.hasOwnProperty.call(t,"weight")&&this._updateBounds()),this},bringToFront:function(){return this._renderer&&this._renderer._bringToFront(this),this},bringToBack:function(){return this._renderer&&this._renderer._bringToBack(this),this},getElement:function(){return this._path},_reset:function(){this._project(),this._update()},_clickTolerance:function(){return(this.options.stroke?this.options.weight/2:0)+(this._renderer.options.tolerance||0)}}),fe=Pt.extend({options:{fill:!0,radius:10},initialize:function(t,e){O(this,e),this._latlng=S(t),this._radius=this.options.radius},setLatLng:function(t){var e=this._latlng;return this._latlng=S(t),this.redraw(),this.fire("move",{oldLatLng:e,latlng:this._latlng})},getLatLng:function(){return this._latlng},setRadius:function(t){return this.options.radius=this._radius=t,this.redraw()},getRadius:function(){return this._radius},setStyle:function(t){var e=t&&t.radius||this._radius;return Pt.prototype.setStyle.call(this,t),this.setRadius(e),this},_project:function(){this._point=this._map.latLngToLayerPoint(this._latlng),this._updateBounds()},_updateBounds:function(){var t=this._radius,e=this._radiusY||t,i=this._clickTolerance(),n=[t+i,e+i];this._pxBounds=new R(this._point.subtract(n),this._point.add(n))},_update:function(){this._map&&this._updatePath()},_updatePath:function(){this._renderer._updateCircle(this)},_empty:function(){return this._radius&&!this._renderer._bounds.intersects(this._pxBounds)},_containsPoint:function(t){return t.distanceTo(this._point)<=this._radius+this._clickTolerance()}});function Wo(t,e){return new fe(t,e)}var ri=fe.extend({initialize:function(t,e,i){if(typeof e=="number"&&(e=a({},i,{radius:e})),O(this,e),this._latlng=S(t),isNaN(this.options.radius))throw new Error("Circle radius cannot be NaN");this._mRadius=this.options.radius},setRadius:function(t){return this._mRadius=t,this.redraw()},getRadius:function(){return this._mRadius},getBounds:function(){var t=[this._radius,this._radiusY||this._radius];return new Y(this._map.layerPointToLatLng(this._point.subtract(t)),this._map.layerPointToLatLng(this._point.add(t)))},setStyle:Pt.prototype.setStyle,_project:function(){var t=this._latlng.lng,e=this._latlng.lat,i=this._map,n=i.options.crs;if(n.distance===bt.distance){var o=Math.PI/180,s=this._mRadius/bt.R/o,r=i.project([e+s,t]),l=i.project([e-s,t]),u=r.add(l).divideBy(2),p=i.unproject(u).lat,g=Math.acos((Math.cos(s*o)-Math.sin(e*o)*Math.sin(p*o))/(Math.cos(e*o)*Math.cos(p*o)))/o;(isNaN(g)||g===0)&&(g=s/Math.cos(Math.PI/180*e)),this._point=u.subtract(i.getPixelOrigin()),this._radius=isNaN(g)?0:u.x-i.project([p,t-g]).x,this._radiusY=u.y-r.y}else{var x=n.unproject(n.project(this._latlng).subtract([this._mRadius,0]));this._point=i.latLngToLayerPoint(this._latlng),this._radius=this._point.x-i.latLngToLayerPoint(x).x}this._updateBounds()}});function jo(t,e,i){return new ri(t,e,i)}var gt=Pt.extend({options:{smoothFactor:1,noClip:!1},initialize:function(t,e){O(this,e),this._setLatLngs(t)},getLatLngs:function(){return this._latlngs},setLatLngs:function(t){return this._setLatLngs(t),this.redraw()},isEmpty:function(){return!this._latlngs.length},closestLayerPoint:function(t){for(var e=1/0,i=null,n=Xt,o,s,r=0,l=this._parts.length;r<l;r++)for(var u=this._parts[r],p=1,g=u.length;p<g;p++){o=u[p-1],s=u[p];var x=n(t,o,s,!0);x<e&&(e=x,i=n(t,o,s))}return i&&(i.distance=Math.sqrt(e)),i},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return ln(this._defaultShape(),this._map.options.crs)},getBounds:function(){return this._bounds},addLatLng:function(t,e){return e=e||this._defaultShape(),t=S(t),e.push(t),this._bounds.extend(t),this.redraw()},_setLatLngs:function(t){this._bounds=new Y,this._latlngs=this._convertLatLngs(t)},_defaultShape:function(){return nt(this._latlngs)?this._latlngs:this._latlngs[0]},_convertLatLngs:function(t){for(var e=[],i=nt(t),n=0,o=t.length;n<o;n++)i?(e[n]=S(t[n]),this._bounds.extend(e[n])):e[n]=this._convertLatLngs(t[n]);return e},_project:function(){var t=new R;this._rings=[],this._projectLatlngs(this._latlngs,this._rings,t),this._bounds.isValid()&&t.isValid()&&(this._rawPxBounds=t,this._updateBounds())},_updateBounds:function(){var t=this._clickTolerance(),e=new P(t,t);this._rawPxBounds&&(this._pxBounds=new R([this._rawPxBounds.min.subtract(e),this._rawPxBounds.max.add(e)]))},_projectLatlngs:function(t,e,i){var n=t[0]instanceof Z,o=t.length,s,r;if(n){for(r=[],s=0;s<o;s++)r[s]=this._map.latLngToLayerPoint(t[s]),i.extend(r[s]);e.push(r)}else for(s=0;s<o;s++)this._projectLatlngs(t[s],e,i)},_clipPoints:function(){var t=this._renderer._bounds;if(this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(t))){if(this.options.noClip){this._parts=this._rings;return}var e=this._parts,i,n,o,s,r,l,u;for(i=0,o=0,s=this._rings.length;i<s;i++)for(u=this._rings[i],n=0,r=u.length;n<r-1;n++)l=rn(u[n],u[n+1],t,n,!0),l&&(e[o]=e[o]||[],e[o].push(l[0]),(l[1]!==u[n+1]||n===r-2)&&(e[o].push(l[1]),o++))}},_simplifyPoints:function(){for(var t=this._parts,e=this.options.smoothFactor,i=0,n=t.length;i<n;i++)t[i]=nn(t[i],e)},_update:function(){this._map&&(this._clipPoints(),this._simplifyPoints(),this._updatePath())},_updatePath:function(){this._renderer._updatePoly(this)},_containsPoint:function(t,e){var i,n,o,s,r,l,u=this._clickTolerance();if(!this._pxBounds||!this._pxBounds.contains(t))return!1;for(i=0,s=this._parts.length;i<s;i++)for(l=this._parts[i],n=0,r=l.length,o=r-1;n<r;o=n++)if(!(!e&&n===0)&&on(t,l[o],l[n])<=u)return!0;return!1}});function qo(t,e){return new gt(t,e)}gt._flat=an;var Bt=gt.extend({options:{fill:!0},isEmpty:function(){return!this._latlngs.length||!this._latlngs[0].length},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return en(this._defaultShape(),this._map.options.crs)},_convertLatLngs:function(t){var e=gt.prototype._convertLatLngs.call(this,t),i=e.length;return i>=2&&e[0]instanceof Z&&e[0].equals(e[i-1])&&e.pop(),e},_setLatLngs:function(t){gt.prototype._setLatLngs.call(this,t),nt(this._latlngs)&&(this._latlngs=[this._latlngs])},_defaultShape:function(){return nt(this._latlngs[0])?this._latlngs[0]:this._latlngs[0][0]},_clipPoints:function(){var t=this._renderer._bounds,e=this.options.weight,i=new P(e,e);if(t=new R(t.min.subtract(i),t.max.add(i)),this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(t))){if(this.options.noClip){this._parts=this._rings;return}for(var n=0,o=this._rings.length,s;n<o;n++)s=tn(this._rings[n],t,!0),s.length&&this._parts.push(s)}},_updatePath:function(){this._renderer._updatePoly(this,!0)},_containsPoint:function(t){var e=!1,i,n,o,s,r,l,u,p;if(!this._pxBounds||!this._pxBounds.contains(t))return!1;for(s=0,u=this._parts.length;s<u;s++)for(i=this._parts[s],r=0,p=i.length,l=p-1;r<p;l=r++)n=i[r],o=i[l],n.y>t.y!=o.y>t.y&&t.x<(o.x-n.x)*(t.y-n.y)/(o.y-n.y)+n.x&&(e=!e);return e||gt.prototype._containsPoint.call(this,t,!0)}});function Uo(t,e){return new Bt(t,e)}var vt=_t.extend({initialize:function(t,e){O(this,e),this._layers={},t&&this.addData(t)},addData:function(t){var e=st(t)?t:t.features,i,n,o;if(e){for(i=0,n=e.length;i<n;i++)o=e[i],(o.geometries||o.geometry||o.features||o.coordinates)&&this.addData(o);return this}var s=this.options;if(s.filter&&!s.filter(t))return this;var r=pe(t,s);return r?(r.feature=ge(t),r.defaultOptions=r.options,this.resetStyle(r),s.onEachFeature&&s.onEachFeature(t,r),this.addLayer(r)):this},resetStyle:function(t){return t===void 0?this.eachLayer(this.resetStyle,this):(t.options=a({},t.defaultOptions),this._setLayerStyle(t,this.options.style),this)},setStyle:function(t){return this.eachLayer(function(e){this._setLayerStyle(e,t)},this)},_setLayerStyle:function(t,e){t.setStyle&&(typeof e=="function"&&(e=e(t.feature)),t.setStyle(e))}});function pe(t,e){var i=t.type==="Feature"?t.geometry:t,n=i?i.coordinates:null,o=[],s=e&&e.pointToLayer,r=e&&e.coordsToLatLng||ai,l,u,p,g;if(!n&&!i)return null;switch(i.type){case"Point":return l=r(n),cn(s,t,l,e);case"MultiPoint":for(p=0,g=n.length;p<g;p++)l=r(n[p]),o.push(cn(s,t,l,e));return new _t(o);case"LineString":case"MultiLineString":return u=me(n,i.type==="LineString"?0:1,r),new gt(u,e);case"Polygon":case"MultiPolygon":return u=me(n,i.type==="Polygon"?1:2,r),new Bt(u,e);case"GeometryCollection":for(p=0,g=i.geometries.length;p<g;p++){var x=pe({geometry:i.geometries[p],type:"Feature",properties:t.properties},e);x&&o.push(x)}return new _t(o);case"FeatureCollection":for(p=0,g=i.features.length;p<g;p++){var z=pe(i.features[p],e);z&&o.push(z)}return new _t(o);default:throw new Error("Invalid GeoJSON object.")}}function cn(t,e,i,n){return t?t(e,i):new de(i,n&&n.markersInheritOptions&&n)}function ai(t){return new Z(t[1],t[0],t[2])}function me(t,e,i){for(var n=[],o=0,s=t.length,r;o<s;o++)r=e?me(t[o],e-1,i):(i||ai)(t[o]),n.push(r);return n}function li(t,e){return t=S(t),t.alt!==void 0?[W(t.lng,e),W(t.lat,e),W(t.alt,e)]:[W(t.lng,e),W(t.lat,e)]}function _e(t,e,i,n){for(var o=[],s=0,r=t.length;s<r;s++)o.push(e?_e(t[s],nt(t[s])?0:e-1,i,n):li(t[s],n));return!e&&i&&o.length>0&&o.push(o[0].slice()),o}function Rt(t,e){return t.feature?a({},t.feature,{geometry:e}):ge(e)}function ge(t){return t.type==="Feature"||t.type==="FeatureCollection"?t:{type:"Feature",properties:{},geometry:t}}var hi={toGeoJSON:function(t){return Rt(this,{type:"Point",coordinates:li(this.getLatLng(),t)})}};de.include(hi),ri.include(hi),fe.include(hi),gt.include({toGeoJSON:function(t){var e=!nt(this._latlngs),i=_e(this._latlngs,e?1:0,!1,t);return Rt(this,{type:(e?"Multi":"")+"LineString",coordinates:i})}}),Bt.include({toGeoJSON:function(t){var e=!nt(this._latlngs),i=e&&!nt(this._latlngs[0]),n=_e(this._latlngs,i?2:e?1:0,!0,t);return e||(n=[n]),Rt(this,{type:(i?"Multi":"")+"Polygon",coordinates:n})}}),Zt.include({toMultiPoint:function(t){var e=[];return this.eachLayer(function(i){e.push(i.toGeoJSON(t).geometry.coordinates)}),Rt(this,{type:"MultiPoint",coordinates:e})},toGeoJSON:function(t){var e=this.feature&&this.feature.geometry&&this.feature.geometry.type;if(e==="MultiPoint")return this.toMultiPoint(t);var i=e==="GeometryCollection",n=[];return this.eachLayer(function(o){if(o.toGeoJSON){var s=o.toGeoJSON(t);if(i)n.push(s.geometry);else{var r=ge(s);r.type==="FeatureCollection"?n.push.apply(n,r.features):n.push(r)}}}),i?Rt(this,{geometries:n,type:"GeometryCollection"}):{type:"FeatureCollection",features:n}}});function dn(t,e){return new vt(t,e)}var Vo=dn,ve=at.extend({options:{opacity:1,alt:"",interactive:!1,crossOrigin:!1,errorOverlayUrl:"",zIndex:1,className:""},initialize:function(t,e,i){this._url=t,this._bounds=$(e),O(this,i)},onAdd:function(){this._image||(this._initImage(),this.options.opacity<1&&this._updateOpacity()),this.options.interactive&&(M(this._image,"leaflet-interactive"),this.addInteractiveTarget(this._image)),this.getPane().appendChild(this._image),this._reset()},onRemove:function(){N(this._image),this.options.interactive&&this.removeInteractiveTarget(this._image)},setOpacity:function(t){return this.options.opacity=t,this._image&&this._updateOpacity(),this},setStyle:function(t){return t.opacity&&this.setOpacity(t.opacity),this},bringToFront:function(){return this._map&&At(this._image),this},bringToBack:function(){return this._map&&Ot(this._image),this},setUrl:function(t){return this._url=t,this._image&&(this._image.src=t),this},setBounds:function(t){return this._bounds=$(t),this._map&&this._reset(),this},getEvents:function(){var t={zoom:this._reset,viewreset:this._reset};return this._zoomAnimated&&(t.zoomanim=this._animateZoom),t},setZIndex:function(t){return this.options.zIndex=t,this._updateZIndex(),this},getBounds:function(){return this._bounds},getElement:function(){return this._image},_initImage:function(){var t=this._url.tagName==="IMG",e=this._image=t?this._url:A("img");if(M(e,"leaflet-image-layer"),this._zoomAnimated&&M(e,"leaflet-zoom-animated"),this.options.className&&M(e,this.options.className),e.onselectstart=_,e.onmousemove=_,e.onload=m(this.fire,this,"load"),e.onerror=m(this._overlayOnError,this,"error"),(this.options.crossOrigin||this.options.crossOrigin==="")&&(e.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),this.options.zIndex&&this._updateZIndex(),t){this._url=e.src;return}e.src=this._url,e.alt=this.options.alt},_animateZoom:function(t){var e=this._map.getZoomScale(t.zoom),i=this._map._latLngBoundsToNewLayerBounds(this._bounds,t.zoom,t.center).min;Lt(this._image,i,e)},_reset:function(){var t=this._image,e=new R(this._map.latLngToLayerPoint(this._bounds.getNorthWest()),this._map.latLngToLayerPoint(this._bounds.getSouthEast())),i=e.getSize();H(t,e.min),t.style.width=i.x+"px",t.style.height=i.y+"px"},_updateOpacity:function(){it(this._image,this.options.opacity)},_updateZIndex:function(){this._image&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._image.style.zIndex=this.options.zIndex)},_overlayOnError:function(){this.fire("error");var t=this.options.errorOverlayUrl;t&&this._url!==t&&(this._url=t,this._image.src=t)},getCenter:function(){return this._bounds.getCenter()}}),Go=function(t,e,i){return new ve(t,e,i)},fn=ve.extend({options:{autoplay:!0,loop:!0,keepAspectRatio:!0,muted:!1,playsInline:!0},_initImage:function(){var t=this._url.tagName==="VIDEO",e=this._image=t?this._url:A("video");if(M(e,"leaflet-image-layer"),this._zoomAnimated&&M(e,"leaflet-zoom-animated"),this.options.className&&M(e,this.options.className),e.onselectstart=_,e.onmousemove=_,e.onloadeddata=m(this.fire,this,"load"),t){for(var i=e.getElementsByTagName("source"),n=[],o=0;o<i.length;o++)n.push(i[o].src);this._url=i.length>0?n:[e.src];return}st(this._url)||(this._url=[this._url]),!this.options.keepAspectRatio&&Object.prototype.hasOwnProperty.call(e.style,"objectFit")&&(e.style.objectFit="fill"),e.autoplay=!!this.options.autoplay,e.loop=!!this.options.loop,e.muted=!!this.options.muted,e.playsInline=!!this.options.playsInline;for(var s=0;s<this._url.length;s++){var r=A("source");r.src=this._url[s],e.appendChild(r)}}});function Ko(t,e,i){return new fn(t,e,i)}var pn=ve.extend({_initImage:function(){var t=this._image=this._url;M(t,"leaflet-image-layer"),this._zoomAnimated&&M(t,"leaflet-zoom-animated"),this.options.className&&M(t,this.options.className),t.onselectstart=_,t.onmousemove=_}});function Yo(t,e,i){return new pn(t,e,i)}var ft=at.extend({options:{interactive:!1,offset:[0,0],className:"",pane:void 0,content:""},initialize:function(t,e){t&&(t instanceof Z||st(t))?(this._latlng=S(t),O(this,e)):(O(this,t),this._source=e),this.options.content&&(this._content=this.options.content)},openOn:function(t){return t=arguments.length?t:this._source._map,t.hasLayer(this)||t.addLayer(this),this},close:function(){return this._map&&this._map.removeLayer(this),this},toggle:function(t){return this._map?this.close():(arguments.length?this._source=t:t=this._source,this._prepareOpen(),this.openOn(t._map)),this},onAdd:function(t){this._zoomAnimated=t._zoomAnimated,this._container||this._initLayout(),t._fadeAnimated&&it(this._container,0),clearTimeout(this._removeTimeout),this.getPane().appendChild(this._container),this.update(),t._fadeAnimated&&it(this._container,1),this.bringToFront(),this.options.interactive&&(M(this._container,"leaflet-interactive"),this.addInteractiveTarget(this._container))},onRemove:function(t){t._fadeAnimated?(it(this._container,0),this._removeTimeout=setTimeout(m(N,void 0,this._container),200)):N(this._container),this.options.interactive&&(D(this._container,"leaflet-interactive"),this.removeInteractiveTarget(this._container))},getLatLng:function(){return this._latlng},setLatLng:function(t){return this._latlng=S(t),this._map&&(this._updatePosition(),this._adjustPan()),this},getContent:function(){return this._content},setContent:function(t){return this._content=t,this.update(),this},getElement:function(){return this._container},update:function(){this._map&&(this._container.style.visibility="hidden",this._updateContent(),this._updateLayout(),this._updatePosition(),this._container.style.visibility="",this._adjustPan())},getEvents:function(){var t={zoom:this._updatePosition,viewreset:this._updatePosition};return this._zoomAnimated&&(t.zoomanim=this._animateZoom),t},isOpen:function(){return!!this._map&&this._map.hasLayer(this)},bringToFront:function(){return this._map&&At(this._container),this},bringToBack:function(){return this._map&&Ot(this._container),this},_prepareOpen:function(t){var e=this._source;if(!e._map)return!1;if(e instanceof _t){e=null;var i=this._source._layers;for(var n in i)if(i[n]._map){e=i[n];break}if(!e)return!1;this._source=e}if(!t)if(e.getCenter)t=e.getCenter();else if(e.getLatLng)t=e.getLatLng();else if(e.getBounds)t=e.getBounds().getCenter();else throw new Error("Unable to get source layer LatLng.");return this.setLatLng(t),this._map&&this.update(),!0},_updateContent:function(){if(this._content){var t=this._contentNode,e=typeof this._content=="function"?this._content(this._source||this):this._content;if(typeof e=="string")t.innerHTML=e;else{for(;t.hasChildNodes();)t.removeChild(t.firstChild);t.appendChild(e)}this.fire("contentupdate")}},_updatePosition:function(){if(this._map){var t=this._map.latLngToLayerPoint(this._latlng),e=w(this.options.offset),i=this._getAnchor();this._zoomAnimated?H(this._container,t.add(i)):e=e.add(t).add(i);var n=this._containerBottom=-e.y,o=this._containerLeft=-Math.round(this._containerWidth/2)+e.x;this._container.style.bottom=n+"px",this._container.style.left=o+"px"}},_getAnchor:function(){return[0,0]}});E.include({_initOverlay:function(t,e,i,n){var o=e;return o instanceof t||(o=new t(n).setContent(e)),i&&o.setLatLng(i),o}}),at.include({_initOverlay:function(t,e,i,n){var o=i;return o instanceof t?(O(o,n),o._source=this):(o=e&&!n?e:new t(n,this),o.setContent(i)),o}});var ye=ft.extend({options:{pane:"popupPane",offset:[0,7],maxWidth:300,minWidth:50,maxHeight:null,autoPan:!0,autoPanPaddingTopLeft:null,autoPanPaddingBottomRight:null,autoPanPadding:[5,5],keepInView:!1,closeButton:!0,autoClose:!0,closeOnEscapeKey:!0,className:""},openOn:function(t){return t=arguments.length?t:this._source._map,!t.hasLayer(this)&&t._popup&&t._popup.options.autoClose&&t.removeLayer(t._popup),t._popup=this,ft.prototype.openOn.call(this,t)},onAdd:function(t){ft.prototype.onAdd.call(this,t),t.fire("popupopen",{popup:this}),this._source&&(this._source.fire("popupopen",{popup:this},!0),this._source instanceof Pt||this._source.on("preclick",kt))},onRemove:function(t){ft.prototype.onRemove.call(this,t),t.fire("popupclose",{popup:this}),this._source&&(this._source.fire("popupclose",{popup:this},!0),this._source instanceof Pt||this._source.off("preclick",kt))},getEvents:function(){var t=ft.prototype.getEvents.call(this);return(this.options.closeOnClick!==void 0?this.options.closeOnClick:this._map.options.closePopupOnClick)&&(t.preclick=this.close),this.options.keepInView&&(t.moveend=this._adjustPan),t},_initLayout:function(){var t="leaflet-popup",e=this._container=A("div",t+" "+(this.options.className||"")+" leaflet-zoom-animated"),i=this._wrapper=A("div",t+"-content-wrapper",e);if(this._contentNode=A("div",t+"-content",i),Kt(e),Je(this._contentNode),T(e,"contextmenu",kt),this._tipContainer=A("div",t+"-tip-container",e),this._tip=A("div",t+"-tip",this._tipContainer),this.options.closeButton){var n=this._closeButton=A("a",t+"-close-button",e);n.setAttribute("role","button"),n.setAttribute("aria-label","Close popup"),n.href="#close",n.innerHTML='<span aria-hidden="true">&#215;</span>',T(n,"click",function(o){q(o),this.close()},this)}},_updateLayout:function(){var t=this._contentNode,e=t.style;e.width="",e.whiteSpace="nowrap";var i=t.offsetWidth;i=Math.min(i,this.options.maxWidth),i=Math.max(i,this.options.minWidth),e.width=i+1+"px",e.whiteSpace="",e.height="";var n=t.offsetHeight,o=this.options.maxHeight,s="leaflet-popup-scrolled";o&&n>o?(e.height=o+"px",M(t,s)):D(t,s),this._containerWidth=this._container.offsetWidth},_animateZoom:function(t){var e=this._map._latLngToNewLayerPoint(this._latlng,t.zoom,t.center),i=this._getAnchor();H(this._container,e.add(i))},_adjustPan:function(){if(this.options.autoPan){if(this._map._panAnim&&this._map._panAnim.stop(),this._autopanning){this._autopanning=!1;return}var t=this._map,e=parseInt(qt(this._container,"marginBottom"),10)||0,i=this._container.offsetHeight+e,n=this._containerWidth,o=new P(this._containerLeft,-i-this._containerBottom);o._add(Tt(this._container));var s=t.layerPointToContainerPoint(o),r=w(this.options.autoPanPadding),l=w(this.options.autoPanPaddingTopLeft||r),u=w(this.options.autoPanPaddingBottomRight||r),p=t.getSize(),g=0,x=0;s.x+n+u.x>p.x&&(g=s.x+n-p.x+u.x),s.x-g-l.x<0&&(g=s.x-l.x),s.y+i+u.y>p.y&&(x=s.y+i-p.y+u.y),s.y-x-l.y<0&&(x=s.y-l.y),(g||x)&&(this.options.keepInView&&(this._autopanning=!0),t.fire("autopanstart").panBy([g,x]))}},_getAnchor:function(){return w(this._source&&this._source._getPopupAnchor?this._source._getPopupAnchor():[0,0])}}),Xo=function(t,e){return new ye(t,e)};E.mergeOptions({closePopupOnClick:!0}),E.include({openPopup:function(t,e,i){return this._initOverlay(ye,t,e,i).openOn(this),this},closePopup:function(t){return t=arguments.length?t:this._popup,t&&t.close(),this}}),at.include({bindPopup:function(t,e){return this._popup=this._initOverlay(ye,this._popup,t,e),this._popupHandlersAdded||(this.on({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!0),this},unbindPopup:function(){return this._popup&&(this.off({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!1,this._popup=null),this},openPopup:function(t){return this._popup&&(this instanceof _t||(this._popup._source=this),this._popup._prepareOpen(t||this._latlng)&&this._popup.openOn(this._map)),this},closePopup:function(){return this._popup&&this._popup.close(),this},togglePopup:function(){return this._popup&&this._popup.toggle(this),this},isPopupOpen:function(){return this._popup?this._popup.isOpen():!1},setPopupContent:function(t){return this._popup&&this._popup.setContent(t),this},getPopup:function(){return this._popup},_openPopup:function(t){if(!(!this._popup||!this._map)){Mt(t);var e=t.layer||t.target;if(this._popup._source===e&&!(e instanceof Pt)){this._map.hasLayer(this._popup)?this.closePopup():this.openPopup(t.latlng);return}this._popup._source=e,this.openPopup(t.latlng)}},_movePopup:function(t){this._popup.setLatLng(t.latlng)},_onKeyPress:function(t){t.originalEvent.keyCode===13&&this._openPopup(t)}});var xe=ft.extend({options:{pane:"tooltipPane",offset:[0,0],direction:"auto",permanent:!1,sticky:!1,opacity:.9},onAdd:function(t){ft.prototype.onAdd.call(this,t),this.setOpacity(this.options.opacity),t.fire("tooltipopen",{tooltip:this}),this._source&&(this.addEventParent(this._source),this._source.fire("tooltipopen",{tooltip:this},!0))},onRemove:function(t){ft.prototype.onRemove.call(this,t),t.fire("tooltipclose",{tooltip:this}),this._source&&(this.removeEventParent(this._source),this._source.fire("tooltipclose",{tooltip:this},!0))},getEvents:function(){var t=ft.prototype.getEvents.call(this);return this.options.permanent||(t.preclick=this.close),t},_initLayout:function(){var t="leaflet-tooltip",e=t+" "+(this.options.className||"")+" leaflet-zoom-"+(this._zoomAnimated?"animated":"hide");this._contentNode=this._container=A("div",e),this._container.setAttribute("role","tooltip"),this._container.setAttribute("id","leaflet-tooltip-"+f(this))},_updateLayout:function(){},_adjustPan:function(){},_setPosition:function(t){var e,i,n=this._map,o=this._container,s=n.latLngToContainerPoint(n.getCenter()),r=n.layerPointToContainerPoint(t),l=this.options.direction,u=o.offsetWidth,p=o.offsetHeight,g=w(this.options.offset),x=this._getAnchor();l==="top"?(e=u/2,i=p):l==="bottom"?(e=u/2,i=0):l==="center"?(e=u/2,i=p/2):l==="right"?(e=0,i=p/2):l==="left"?(e=u,i=p/2):r.x<s.x?(l="right",e=0,i=p/2):(l="left",e=u+(g.x+x.x)*2,i=p/2),t=t.subtract(w(e,i,!0)).add(g).add(x),D(o,"leaflet-tooltip-right"),D(o,"leaflet-tooltip-left"),D(o,"leaflet-tooltip-top"),D(o,"leaflet-tooltip-bottom"),M(o,"leaflet-tooltip-"+l),H(o,t)},_updatePosition:function(){var t=this._map.latLngToLayerPoint(this._latlng);this._setPosition(t)},setOpacity:function(t){this.options.opacity=t,this._container&&it(this._container,t)},_animateZoom:function(t){var e=this._map._latLngToNewLayerPoint(this._latlng,t.zoom,t.center);this._setPosition(e)},_getAnchor:function(){return w(this._source&&this._source._getTooltipAnchor&&!this.options.sticky?this._source._getTooltipAnchor():[0,0])}}),Jo=function(t,e){return new xe(t,e)};E.include({openTooltip:function(t,e,i){return this._initOverlay(xe,t,e,i).openOn(this),this},closeTooltip:function(t){return t.close(),this}}),at.include({bindTooltip:function(t,e){return this._tooltip&&this.isTooltipOpen()&&this.unbindTooltip(),this._tooltip=this._initOverlay(xe,this._tooltip,t,e),this._initTooltipInteractions(),this._tooltip.options.permanent&&this._map&&this._map.hasLayer(this)&&this.openTooltip(),this},unbindTooltip:function(){return this._tooltip&&(this._initTooltipInteractions(!0),this.closeTooltip(),this._tooltip=null),this},_initTooltipInteractions:function(t){if(!(!t&&this._tooltipHandlersAdded)){var e=t?"off":"on",i={remove:this.closeTooltip,move:this._moveTooltip};this._tooltip.options.permanent?i.add=this._openTooltip:(i.mouseover=this._openTooltip,i.mouseout=this.closeTooltip,i.click=this._openTooltip,this._map?this._addFocusListeners():i.add=this._addFocusListeners),this._tooltip.options.sticky&&(i.mousemove=this._moveTooltip),this[e](i),this._tooltipHandlersAdded=!t}},openTooltip:function(t){return this._tooltip&&(this instanceof _t||(this._tooltip._source=this),this._tooltip._prepareOpen(t)&&(this._tooltip.openOn(this._map),this.getElement?this._setAriaDescribedByOnLayer(this):this.eachLayer&&this.eachLayer(this._setAriaDescribedByOnLayer,this))),this},closeTooltip:function(){if(this._tooltip)return this._tooltip.close()},toggleTooltip:function(){return this._tooltip&&this._tooltip.toggle(this),this},isTooltipOpen:function(){return this._tooltip.isOpen()},setTooltipContent:function(t){return this._tooltip&&this._tooltip.setContent(t),this},getTooltip:function(){return this._tooltip},_addFocusListeners:function(){this.getElement?this._addFocusListenersOnLayer(this):this.eachLayer&&this.eachLayer(this._addFocusListenersOnLayer,this)},_addFocusListenersOnLayer:function(t){var e=typeof t.getElement=="function"&&t.getElement();e&&(T(e,"focus",function(){this._tooltip._source=t,this.openTooltip()},this),T(e,"blur",this.closeTooltip,this))},_setAriaDescribedByOnLayer:function(t){var e=typeof t.getElement=="function"&&t.getElement();e&&e.setAttribute("aria-describedby",this._tooltip._container.id)},_openTooltip:function(t){if(!(!this._tooltip||!this._map)){if(this._map.dragging&&this._map.dragging.moving()&&!this._openOnceFlag){this._openOnceFlag=!0;var e=this;this._map.once("moveend",function(){e._openOnceFlag=!1,e._openTooltip(t)});return}this._tooltip._source=t.layer||t.target,this.openTooltip(this._tooltip.options.sticky?t.latlng:void 0)}},_moveTooltip:function(t){var e=t.latlng,i,n;this._tooltip.options.sticky&&t.originalEvent&&(i=this._map.mouseEventToContainerPoint(t.originalEvent),n=this._map.containerPointToLayerPoint(i),e=this._map.layerPointToLatLng(n)),this._tooltip.setLatLng(e)}});var mn=It.extend({options:{iconSize:[12,12],html:!1,bgPos:null,className:"leaflet-div-icon"},createIcon:function(t){var e=t&&t.tagName==="DIV"?t:document.createElement("div"),i=this.options;if(i.html instanceof Element?(re(e),e.appendChild(i.html)):e.innerHTML=i.html!==!1?i.html:"",i.bgPos){var n=w(i.bgPos);e.style.backgroundPosition=-n.x+"px "+-n.y+"px"}return this._setIconStyles(e,"icon"),e},createShadow:function(){return null}});function Qo(t){return new mn(t)}It.Default=Jt;var Qt=at.extend({options:{tileSize:256,opacity:1,updateWhenIdle:y.mobile,updateWhenZooming:!0,updateInterval:200,zIndex:1,bounds:null,minZoom:0,maxZoom:void 0,maxNativeZoom:void 0,minNativeZoom:void 0,noWrap:!1,pane:"tilePane",className:"",keepBuffer:2},initialize:function(t){O(this,t)},onAdd:function(){this._initContainer(),this._levels={},this._tiles={},this._resetView()},beforeAdd:function(t){t._addZoomLimit(this)},onRemove:function(t){this._removeAllTiles(),N(this._container),t._removeZoomLimit(this),this._container=null,this._tileZoom=void 0},bringToFront:function(){return this._map&&(At(this._container),this._setAutoZIndex(Math.max)),this},bringToBack:function(){return this._map&&(Ot(this._container),this._setAutoZIndex(Math.min)),this},getContainer:function(){return this._container},setOpacity:function(t){return this.options.opacity=t,this._updateOpacity(),this},setZIndex:function(t){return this.options.zIndex=t,this._updateZIndex(),this},isLoading:function(){return this._loading},redraw:function(){if(this._map){this._removeAllTiles();var t=this._clampZoom(this._map.getZoom());t!==this._tileZoom&&(this._tileZoom=t,this._updateLevels()),this._update()}return this},getEvents:function(){var t={viewprereset:this._invalidateAll,viewreset:this._resetView,zoom:this._resetView,moveend:this._onMoveEnd};return this.options.updateWhenIdle||(this._onMove||(this._onMove=k(this._onMoveEnd,this.options.updateInterval,this)),t.move=this._onMove),this._zoomAnimated&&(t.zoomanim=this._animateZoom),t},createTile:function(){return document.createElement("div")},getTileSize:function(){var t=this.options.tileSize;return t instanceof P?t:new P(t,t)},_updateZIndex:function(){this._container&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._container.style.zIndex=this.options.zIndex)},_setAutoZIndex:function(t){for(var e=this.getPane().children,i=-t(-1/0,1/0),n=0,o=e.length,s;n<o;n++)s=e[n].style.zIndex,e[n]!==this._container&&s&&(i=t(i,+s));isFinite(i)&&(this.options.zIndex=i+t(-1,1),this._updateZIndex())},_updateOpacity:function(){if(this._map&&!y.ielt9){it(this._container,this.options.opacity);var t=+new Date,e=!1,i=!1;for(var n in this._tiles){var o=this._tiles[n];if(!(!o.current||!o.loaded)){var s=Math.min(1,(t-o.loaded)/200);it(o.el,s),s<1?e=!0:(o.active?i=!0:this._onOpaqueTile(o),o.active=!0)}}i&&!this._noPrune&&this._pruneTiles(),e&&(et(this._fadeFrame),this._fadeFrame=G(this._updateOpacity,this))}},_onOpaqueTile:_,_initContainer:function(){this._container||(this._container=A("div","leaflet-layer "+(this.options.className||"")),this._updateZIndex(),this.options.opacity<1&&this._updateOpacity(),this.getPane().appendChild(this._container))},_updateLevels:function(){var t=this._tileZoom,e=this.options.maxZoom;if(t!==void 0){for(var i in this._levels)i=Number(i),this._levels[i].el.children.length||i===t?(this._levels[i].el.style.zIndex=e-Math.abs(t-i),this._onUpdateLevel(i)):(N(this._levels[i].el),this._removeTilesAtZoom(i),this._onRemoveLevel(i),delete this._levels[i]);var n=this._levels[t],o=this._map;return n||(n=this._levels[t]={},n.el=A("div","leaflet-tile-container leaflet-zoom-animated",this._container),n.el.style.zIndex=e,n.origin=o.project(o.unproject(o.getPixelOrigin()),t).round(),n.zoom=t,this._setZoomTransform(n,o.getCenter(),o.getZoom()),_(n.el.offsetWidth),this._onCreateLevel(n)),this._level=n,n}},_onUpdateLevel:_,_onRemoveLevel:_,_onCreateLevel:_,_pruneTiles:function(){if(this._map){var t,e,i=this._map.getZoom();if(i>this.options.maxZoom||i<this.options.minZoom){this._removeAllTiles();return}for(t in this._tiles)e=this._tiles[t],e.retain=e.current;for(t in this._tiles)if(e=this._tiles[t],e.current&&!e.active){var n=e.coords;this._retainParent(n.x,n.y,n.z,n.z-5)||this._retainChildren(n.x,n.y,n.z,n.z+2)}for(t in this._tiles)this._tiles[t].retain||this._removeTile(t)}},_removeTilesAtZoom:function(t){for(var e in this._tiles)this._tiles[e].coords.z===t&&this._removeTile(e)},_removeAllTiles:function(){for(var t in this._tiles)this._removeTile(t)},_invalidateAll:function(){for(var t in this._levels)N(this._levels[t].el),this._onRemoveLevel(Number(t)),delete this._levels[t];this._removeAllTiles(),this._tileZoom=void 0},_retainParent:function(t,e,i,n){var o=Math.floor(t/2),s=Math.floor(e/2),r=i-1,l=new P(+o,+s);l.z=+r;var u=this._tileCoordsToKey(l),p=this._tiles[u];return p&&p.active?(p.retain=!0,!0):(p&&p.loaded&&(p.retain=!0),r>n?this._retainParent(o,s,r,n):!1)},_retainChildren:function(t,e,i,n){for(var o=2*t;o<2*t+2;o++)for(var s=2*e;s<2*e+2;s++){var r=new P(o,s);r.z=i+1;var l=this._tileCoordsToKey(r),u=this._tiles[l];if(u&&u.active){u.retain=!0;continue}else u&&u.loaded&&(u.retain=!0);i+1<n&&this._retainChildren(o,s,i+1,n)}},_resetView:function(t){var e=t&&(t.pinch||t.flyTo);this._setView(this._map.getCenter(),this._map.getZoom(),e,e)},_animateZoom:function(t){this._setView(t.center,t.zoom,!0,t.noUpdate)},_clampZoom:function(t){var e=this.options;return e.minNativeZoom!==void 0&&t<e.minNativeZoom?e.minNativeZoom:e.maxNativeZoom!==void 0&&e.maxNativeZoom<t?e.maxNativeZoom:t},_setView:function(t,e,i,n){var o=Math.round(e);this.options.maxZoom!==void 0&&o>this.options.maxZoom||this.options.minZoom!==void 0&&o<this.options.minZoom?o=void 0:o=this._clampZoom(o);var s=this.options.updateWhenZooming&&o!==this._tileZoom;(!n||s)&&(this._tileZoom=o,this._abortLoading&&this._abortLoading(),this._updateLevels(),this._resetGrid(),o!==void 0&&this._update(t),i||this._pruneTiles(),this._noPrune=!!i),this._setZoomTransforms(t,e)},_setZoomTransforms:function(t,e){for(var i in this._levels)this._setZoomTransform(this._levels[i],t,e)},_setZoomTransform:function(t,e,i){var n=this._map.getZoomScale(i,t.zoom),o=t.origin.multiplyBy(n).subtract(this._map._getNewPixelOrigin(e,i)).round();y.any3d?Lt(t.el,o,n):H(t.el,o)},_resetGrid:function(){var t=this._map,e=t.options.crs,i=this._tileSize=this.getTileSize(),n=this._tileZoom,o=this._map.getPixelWorldBounds(this._tileZoom);o&&(this._globalTileRange=this._pxBoundsToTileRange(o)),this._wrapX=e.wrapLng&&!this.options.noWrap&&[Math.floor(t.project([0,e.wrapLng[0]],n).x/i.x),Math.ceil(t.project([0,e.wrapLng[1]],n).x/i.y)],this._wrapY=e.wrapLat&&!this.options.noWrap&&[Math.floor(t.project([e.wrapLat[0],0],n).y/i.x),Math.ceil(t.project([e.wrapLat[1],0],n).y/i.y)]},_onMoveEnd:function(){!this._map||this._map._animatingZoom||this._update()},_getTiledPixelBounds:function(t){var e=this._map,i=e._animatingZoom?Math.max(e._animateToZoom,e.getZoom()):e.getZoom(),n=e.getZoomScale(i,this._tileZoom),o=e.project(t,this._tileZoom).floor(),s=e.getSize().divideBy(n*2);return new R(o.subtract(s),o.add(s))},_update:function(t){var e=this._map;if(e){var i=this._clampZoom(e.getZoom());if(t===void 0&&(t=e.getCenter()),this._tileZoom!==void 0){var n=this._getTiledPixelBounds(t),o=this._pxBoundsToTileRange(n),s=o.getCenter(),r=[],l=this.options.keepBuffer,u=new R(o.getBottomLeft().subtract([l,-l]),o.getTopRight().add([l,-l]));if(!(isFinite(o.min.x)&&isFinite(o.min.y)&&isFinite(o.max.x)&&isFinite(o.max.y)))throw new Error("Attempted to load an infinite number of tiles");for(var p in this._tiles){var g=this._tiles[p].coords;(g.z!==this._tileZoom||!u.contains(new P(g.x,g.y)))&&(this._tiles[p].current=!1)}if(Math.abs(i-this._tileZoom)>1){this._setView(t,i);return}for(var x=o.min.y;x<=o.max.y;x++)for(var z=o.min.x;z<=o.max.x;z++){var U=new P(z,x);if(U.z=this._tileZoom,!!this._isValidTile(U)){var j=this._tiles[this._tileCoordsToKey(U)];j?j.current=!0:r.push(U)}}if(r.sort(function(X,Dt){return X.distanceTo(s)-Dt.distanceTo(s)}),r.length!==0){this._loading||(this._loading=!0,this.fire("loading"));var ot=document.createDocumentFragment();for(z=0;z<r.length;z++)this._addTile(r[z],ot);this._level.el.appendChild(ot)}}}},_isValidTile:function(t){var e=this._map.options.crs;if(!e.infinite){var i=this._globalTileRange;if(!e.wrapLng&&(t.x<i.min.x||t.x>i.max.x)||!e.wrapLat&&(t.y<i.min.y||t.y>i.max.y))return!1}if(!this.options.bounds)return!0;var n=this._tileCoordsToBounds(t);return $(this.options.bounds).overlaps(n)},_keyToBounds:function(t){return this._tileCoordsToBounds(this._keyToTileCoords(t))},_tileCoordsToNwSe:function(t){var e=this._map,i=this.getTileSize(),n=t.scaleBy(i),o=n.add(i),s=e.unproject(n,t.z),r=e.unproject(o,t.z);return[s,r]},_tileCoordsToBounds:function(t){var e=this._tileCoordsToNwSe(t),i=new Y(e[0],e[1]);return this.options.noWrap||(i=this._map.wrapLatLngBounds(i)),i},_tileCoordsToKey:function(t){return t.x+":"+t.y+":"+t.z},_keyToTileCoords:function(t){var e=t.split(":"),i=new P(+e[0],+e[1]);return i.z=+e[2],i},_removeTile:function(t){var e=this._tiles[t];e&&(N(e.el),delete this._tiles[t],this.fire("tileunload",{tile:e.el,coords:this._keyToTileCoords(t)}))},_initTile:function(t){M(t,"leaflet-tile");var e=this.getTileSize();t.style.width=e.x+"px",t.style.height=e.y+"px",t.onselectstart=_,t.onmousemove=_,y.ielt9&&this.options.opacity<1&&it(t,this.options.opacity)},_addTile:function(t,e){var i=this._getTilePos(t),n=this._tileCoordsToKey(t),o=this.createTile(this._wrapCoords(t),m(this._tileReady,this,t));this._initTile(o),this.createTile.length<2&&G(m(this._tileReady,this,t,null,o)),H(o,i),this._tiles[n]={el:o,coords:t,current:!0},e.appendChild(o),this.fire("tileloadstart",{tile:o,coords:t})},_tileReady:function(t,e,i){e&&this.fire("tileerror",{error:e,tile:i,coords:t});var n=this._tileCoordsToKey(t);i=this._tiles[n],i&&(i.loaded=+new Date,this._map._fadeAnimated?(it(i.el,0),et(this._fadeFrame),this._fadeFrame=G(this._updateOpacity,this)):(i.active=!0,this._pruneTiles()),e||(M(i.el,"leaflet-tile-loaded"),this.fire("tileload",{tile:i.el,coords:t})),this._noTilesToLoad()&&(this._loading=!1,this.fire("load"),y.ielt9||!this._map._fadeAnimated?G(this._pruneTiles,this):setTimeout(m(this._pruneTiles,this),250)))},_getTilePos:function(t){return t.scaleBy(this.getTileSize()).subtract(this._level.origin)},_wrapCoords:function(t){var e=new P(this._wrapX?C(t.x,this._wrapX):t.x,this._wrapY?C(t.y,this._wrapY):t.y);return e.z=t.z,e},_pxBoundsToTileRange:function(t){var e=this.getTileSize();return new R(t.min.unscaleBy(e).floor(),t.max.unscaleBy(e).ceil().subtract([1,1]))},_noTilesToLoad:function(){for(var t in this._tiles)if(!this._tiles[t].loaded)return!1;return!0}});function ts(t){return new Qt(t)}var Nt=Qt.extend({options:{minZoom:0,maxZoom:18,subdomains:"abc",errorTileUrl:"",zoomOffset:0,tms:!1,zoomReverse:!1,detectRetina:!1,crossOrigin:!1,referrerPolicy:!1},initialize:function(t,e){this._url=t,e=O(this,e),e.detectRetina&&y.retina&&e.maxZoom>0?(e.tileSize=Math.floor(e.tileSize/2),e.zoomReverse?(e.zoomOffset--,e.minZoom=Math.min(e.maxZoom,e.minZoom+1)):(e.zoomOffset++,e.maxZoom=Math.max(e.minZoom,e.maxZoom-1)),e.minZoom=Math.max(0,e.minZoom)):e.zoomReverse?e.minZoom=Math.min(e.maxZoom,e.minZoom):e.maxZoom=Math.max(e.minZoom,e.maxZoom),typeof e.subdomains=="string"&&(e.subdomains=e.subdomains.split("")),this.on("tileunload",this._onTileRemove)},setUrl:function(t,e){return this._url===t&&e===void 0&&(e=!0),this._url=t,e||this.redraw(),this},createTile:function(t,e){var i=document.createElement("img");return T(i,"load",m(this._tileOnLoad,this,e,i)),T(i,"error",m(this._tileOnError,this,e,i)),(this.options.crossOrigin||this.options.crossOrigin==="")&&(i.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),typeof this.options.referrerPolicy=="string"&&(i.referrerPolicy=this.options.referrerPolicy),i.alt="",i.src=this.getTileUrl(t),i},getTileUrl:function(t){var e={r:y.retina?"@2x":"",s:this._getSubdomain(t),x:t.x,y:t.y,z:this._getZoomForUrl()};if(this._map&&!this._map.options.crs.infinite){var i=this._globalTileRange.max.y-t.y;this.options.tms&&(e.y=i),e["-y"]=i}return _i(this._url,a(e,this.options))},_tileOnLoad:function(t,e){y.ielt9?setTimeout(m(t,this,null,e),0):t(null,e)},_tileOnError:function(t,e,i){var n=this.options.errorTileUrl;n&&e.getAttribute("src")!==n&&(e.src=n),t(i,e)},_onTileRemove:function(t){t.tile.onload=null},_getZoomForUrl:function(){var t=this._tileZoom,e=this.options.maxZoom,i=this.options.zoomReverse,n=this.options.zoomOffset;return i&&(t=e-t),t+n},_getSubdomain:function(t){var e=Math.abs(t.x+t.y)%this.options.subdomains.length;return this.options.subdomains[e]},_abortLoading:function(){var t,e;for(t in this._tiles)if(this._tiles[t].coords.z!==this._tileZoom&&(e=this._tiles[t].el,e.onload=_,e.onerror=_,!e.complete)){e.src=ne;var i=this._tiles[t].coords;N(e),delete this._tiles[t],this.fire("tileabort",{tile:e,coords:i})}},_removeTile:function(t){var e=this._tiles[t];if(e)return e.el.setAttribute("src",ne),Qt.prototype._removeTile.call(this,t)},_tileReady:function(t,e,i){if(!(!this._map||i&&i.getAttribute("src")===ne))return Qt.prototype._tileReady.call(this,t,e,i)}});function _n(t,e){return new Nt(t,e)}var gn=Nt.extend({defaultWmsParams:{service:"WMS",request:"GetMap",layers:"",styles:"",format:"image/jpeg",transparent:!1,version:"1.1.1"},options:{crs:null,uppercase:!1},initialize:function(t,e){this._url=t;var i=a({},this.defaultWmsParams);for(var n in e)n in this.options||(i[n]=e[n]);e=O(this,e);var o=e.detectRetina&&y.retina?2:1,s=this.getTileSize();i.width=s.x*o,i.height=s.y*o,this.wmsParams=i},onAdd:function(t){this._crs=this.options.crs||t.options.crs,this._wmsVersion=parseFloat(this.wmsParams.version);var e=this._wmsVersion>=1.3?"crs":"srs";this.wmsParams[e]=this._crs.code,Nt.prototype.onAdd.call(this,t)},getTileUrl:function(t){var e=this._tileCoordsToNwSe(t),i=this._crs,n=K(i.project(e[0]),i.project(e[1])),o=n.min,s=n.max,r=(this._wmsVersion>=1.3&&this._crs===hn?[o.y,o.x,s.y,s.x]:[o.x,o.y,s.x,s.y]).join(","),l=Nt.prototype.getTileUrl.call(this,t);return l+mi(this.wmsParams,l,this.options.uppercase)+(this.options.uppercase?"&BBOX=":"&bbox=")+r},setParams:function(t,e){return a(this.wmsParams,t),e||this.redraw(),this}});function es(t,e){return new gn(t,e)}Nt.WMS=gn,_n.wms=es;var yt=at.extend({options:{padding:.1},initialize:function(t){O(this,t),f(this),this._layers=this._layers||{}},onAdd:function(){this._container||(this._initContainer(),M(this._container,"leaflet-zoom-animated")),this.getPane().appendChild(this._container),this._update(),this.on("update",this._updatePaths,this)},onRemove:function(){this.off("update",this._updatePaths,this),this._destroyContainer()},getEvents:function(){var t={viewreset:this._reset,zoom:this._onZoom,moveend:this._update,zoomend:this._onZoomEnd};return this._zoomAnimated&&(t.zoomanim=this._onAnimZoom),t},_onAnimZoom:function(t){this._updateTransform(t.center,t.zoom)},_onZoom:function(){this._updateTransform(this._map.getCenter(),this._map.getZoom())},_updateTransform:function(t,e){var i=this._map.getZoomScale(e,this._zoom),n=this._map.getSize().multiplyBy(.5+this.options.padding),o=this._map.project(this._center,e),s=n.multiplyBy(-i).add(o).subtract(this._map._getNewPixelOrigin(t,e));y.any3d?Lt(this._container,s,i):H(this._container,s)},_reset:function(){this._update(),this._updateTransform(this._center,this._zoom);for(var t in this._layers)this._layers[t]._reset()},_onZoomEnd:function(){for(var t in this._layers)this._layers[t]._project()},_updatePaths:function(){for(var t in this._layers)this._layers[t]._update()},_update:function(){var t=this.options.padding,e=this._map.getSize(),i=this._map.containerPointToLayerPoint(e.multiplyBy(-t)).round();this._bounds=new R(i,i.add(e.multiplyBy(1+t*2)).round()),this._center=this._map.getCenter(),this._zoom=this._map.getZoom()}}),vn=yt.extend({options:{tolerance:0},getEvents:function(){var t=yt.prototype.getEvents.call(this);return t.viewprereset=this._onViewPreReset,t},_onViewPreReset:function(){this._postponeUpdatePaths=!0},onAdd:function(){yt.prototype.onAdd.call(this),this._draw()},_initContainer:function(){var t=this._container=document.createElement("canvas");T(t,"mousemove",this._onMouseMove,this),T(t,"click dblclick mousedown mouseup contextmenu",this._onClick,this),T(t,"mouseout",this._handleMouseOut,this),t._leaflet_disable_events=!0,this._ctx=t.getContext("2d")},_destroyContainer:function(){et(this._redrawRequest),delete this._ctx,N(this._container),I(this._container),delete this._container},_updatePaths:function(){if(!this._postponeUpdatePaths){var t;this._redrawBounds=null;for(var e in this._layers)t=this._layers[e],t._update();this._redraw()}},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){yt.prototype._update.call(this);var t=this._bounds,e=this._container,i=t.getSize(),n=y.retina?2:1;H(e,t.min),e.width=n*i.x,e.height=n*i.y,e.style.width=i.x+"px",e.style.height=i.y+"px",y.retina&&this._ctx.scale(2,2),this._ctx.translate(-t.min.x,-t.min.y),this.fire("update")}},_reset:function(){yt.prototype._reset.call(this),this._postponeUpdatePaths&&(this._postponeUpdatePaths=!1,this._updatePaths())},_initPath:function(t){this._updateDashArray(t),this._layers[f(t)]=t;var e=t._order={layer:t,prev:this._drawLast,next:null};this._drawLast&&(this._drawLast.next=e),this._drawLast=e,this._drawFirst=this._drawFirst||this._drawLast},_addPath:function(t){this._requestRedraw(t)},_removePath:function(t){var e=t._order,i=e.next,n=e.prev;i?i.prev=n:this._drawLast=n,n?n.next=i:this._drawFirst=i,delete t._order,delete this._layers[f(t)],this._requestRedraw(t)},_updatePath:function(t){this._extendRedrawBounds(t),t._project(),t._update(),this._requestRedraw(t)},_updateStyle:function(t){this._updateDashArray(t),this._requestRedraw(t)},_updateDashArray:function(t){if(typeof t.options.dashArray=="string"){var e=t.options.dashArray.split(/[, ]+/),i=[],n,o;for(o=0;o<e.length;o++){if(n=Number(e[o]),isNaN(n))return;i.push(n)}t.options._dashArray=i}else t.options._dashArray=t.options.dashArray},_requestRedraw:function(t){this._map&&(this._extendRedrawBounds(t),this._redrawRequest=this._redrawRequest||G(this._redraw,this))},_extendRedrawBounds:function(t){if(t._pxBounds){var e=(t.options.weight||0)+1;this._redrawBounds=this._redrawBounds||new R,this._redrawBounds.extend(t._pxBounds.min.subtract([e,e])),this._redrawBounds.extend(t._pxBounds.max.add([e,e]))}},_redraw:function(){this._redrawRequest=null,this._redrawBounds&&(this._redrawBounds.min._floor(),this._redrawBounds.max._ceil()),this._clear(),this._draw(),this._redrawBounds=null},_clear:function(){var t=this._redrawBounds;if(t){var e=t.getSize();this._ctx.clearRect(t.min.x,t.min.y,e.x,e.y)}else this._ctx.save(),this._ctx.setTransform(1,0,0,1,0,0),this._ctx.clearRect(0,0,this._container.width,this._container.height),this._ctx.restore()},_draw:function(){var t,e=this._redrawBounds;if(this._ctx.save(),e){var i=e.getSize();this._ctx.beginPath(),this._ctx.rect(e.min.x,e.min.y,i.x,i.y),this._ctx.clip()}this._drawing=!0;for(var n=this._drawFirst;n;n=n.next)t=n.layer,(!e||t._pxBounds&&t._pxBounds.intersects(e))&&t._updatePath();this._drawing=!1,this._ctx.restore()},_updatePoly:function(t,e){if(this._drawing){var i,n,o,s,r=t._parts,l=r.length,u=this._ctx;if(l){for(u.beginPath(),i=0;i<l;i++){for(n=0,o=r[i].length;n<o;n++)s=r[i][n],u[n?"lineTo":"moveTo"](s.x,s.y);e&&u.closePath()}this._fillStroke(u,t)}}},_updateCircle:function(t){if(!(!this._drawing||t._empty())){var e=t._point,i=this._ctx,n=Math.max(Math.round(t._radius),1),o=(Math.max(Math.round(t._radiusY),1)||n)/n;o!==1&&(i.save(),i.scale(1,o)),i.beginPath(),i.arc(e.x,e.y/o,n,0,Math.PI*2,!1),o!==1&&i.restore(),this._fillStroke(i,t)}},_fillStroke:function(t,e){var i=e.options;i.fill&&(t.globalAlpha=i.fillOpacity,t.fillStyle=i.fillColor||i.color,t.fill(i.fillRule||"evenodd")),i.stroke&&i.weight!==0&&(t.setLineDash&&t.setLineDash(e.options&&e.options._dashArray||[]),t.globalAlpha=i.opacity,t.lineWidth=i.weight,t.strokeStyle=i.color,t.lineCap=i.lineCap,t.lineJoin=i.lineJoin,t.stroke())},_onClick:function(t){for(var e=this._map.mouseEventToLayerPoint(t),i,n,o=this._drawFirst;o;o=o.next)i=o.layer,i.options.interactive&&i._containsPoint(e)&&(!(t.type==="click"||t.type==="preclick")||!this._map._draggableMoved(i))&&(n=i);this._fireEvent(n?[n]:!1,t)},_onMouseMove:function(t){if(!(!this._map||this._map.dragging.moving()||this._map._animatingZoom)){var e=this._map.mouseEventToLayerPoint(t);this._handleMouseHover(t,e)}},_handleMouseOut:function(t){var e=this._hoveredLayer;e&&(D(this._container,"leaflet-interactive"),this._fireEvent([e],t,"mouseout"),this._hoveredLayer=null,this._mouseHoverThrottled=!1)},_handleMouseHover:function(t,e){if(!this._mouseHoverThrottled){for(var i,n,o=this._drawFirst;o;o=o.next)i=o.layer,i.options.interactive&&i._containsPoint(e)&&(n=i);n!==this._hoveredLayer&&(this._handleMouseOut(t),n&&(M(this._container,"leaflet-interactive"),this._fireEvent([n],t,"mouseover"),this._hoveredLayer=n)),this._fireEvent(this._hoveredLayer?[this._hoveredLayer]:!1,t),this._mouseHoverThrottled=!0,setTimeout(m(function(){this._mouseHoverThrottled=!1},this),32)}},_fireEvent:function(t,e,i){this._map._fireDOMEvent(e,i||e.type,t)},_bringToFront:function(t){var e=t._order;if(e){var i=e.next,n=e.prev;if(i)i.prev=n;else return;n?n.next=i:i&&(this._drawFirst=i),e.prev=this._drawLast,this._drawLast.next=e,e.next=null,this._drawLast=e,this._requestRedraw(t)}},_bringToBack:function(t){var e=t._order;if(e){var i=e.next,n=e.prev;if(n)n.next=i;else return;i?i.prev=n:n&&(this._drawLast=n),e.prev=null,e.next=this._drawFirst,this._drawFirst.prev=e,this._drawFirst=e,this._requestRedraw(t)}}});function yn(t){return y.canvas?new vn(t):null}var te=(function(){try{return document.namespaces.add("lvml","urn:schemas-microsoft-com:vml"),function(t){return document.createElement("<lvml:"+t+' class="lvml">')}}catch{}return function(t){return document.createElement("<"+t+' xmlns="urn:schemas-microsoft.com:vml" class="lvml">')}})(),is={_initContainer:function(){this._container=A("div","leaflet-vml-container")},_update:function(){this._map._animatingZoom||(yt.prototype._update.call(this),this.fire("update"))},_initPath:function(t){var e=t._container=te("shape");M(e,"leaflet-vml-shape "+(this.options.className||"")),e.coordsize="1 1",t._path=te("path"),e.appendChild(t._path),this._updateStyle(t),this._layers[f(t)]=t},_addPath:function(t){var e=t._container;this._container.appendChild(e),t.options.interactive&&t.addInteractiveTarget(e)},_removePath:function(t){var e=t._container;N(e),t.removeInteractiveTarget(e),delete this._layers[f(t)]},_updateStyle:function(t){var e=t._stroke,i=t._fill,n=t.options,o=t._container;o.stroked=!!n.stroke,o.filled=!!n.fill,n.stroke?(e||(e=t._stroke=te("stroke")),o.appendChild(e),e.weight=n.weight+"px",e.color=n.color,e.opacity=n.opacity,n.dashArray?e.dashStyle=st(n.dashArray)?n.dashArray.join(" "):n.dashArray.replace(/( *, *)/g," "):e.dashStyle="",e.endcap=n.lineCap.replace("butt","flat"),e.joinstyle=n.lineJoin):e&&(o.removeChild(e),t._stroke=null),n.fill?(i||(i=t._fill=te("fill")),o.appendChild(i),i.color=n.fillColor||n.color,i.opacity=n.fillOpacity):i&&(o.removeChild(i),t._fill=null)},_updateCircle:function(t){var e=t._point.round(),i=Math.round(t._radius),n=Math.round(t._radiusY||i);this._setPath(t,t._empty()?"M0 0":"AL "+e.x+","+e.y+" "+i+","+n+" 0,"+65535*360)},_setPath:function(t,e){t._path.v=e},_bringToFront:function(t){At(t._container)},_bringToBack:function(t){Ot(t._container)}},be=y.vml?te:wi,ee=yt.extend({_initContainer:function(){this._container=be("svg"),this._container.setAttribute("pointer-events","none"),this._rootGroup=be("g"),this._container.appendChild(this._rootGroup)},_destroyContainer:function(){N(this._container),I(this._container),delete this._container,delete this._rootGroup,delete this._svgSize},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){yt.prototype._update.call(this);var t=this._bounds,e=t.getSize(),i=this._container;(!this._svgSize||!this._svgSize.equals(e))&&(this._svgSize=e,i.setAttribute("width",e.x),i.setAttribute("height",e.y)),H(i,t.min),i.setAttribute("viewBox",[t.min.x,t.min.y,e.x,e.y].join(" ")),this.fire("update")}},_initPath:function(t){var e=t._path=be("path");t.options.className&&M(e,t.options.className),t.options.interactive&&M(e,"leaflet-interactive"),this._updateStyle(t),this._layers[f(t)]=t},_addPath:function(t){this._rootGroup||this._initContainer(),this._rootGroup.appendChild(t._path),t.addInteractiveTarget(t._path)},_removePath:function(t){N(t._path),t.removeInteractiveTarget(t._path),delete this._layers[f(t)]},_updatePath:function(t){t._project(),t._update()},_updateStyle:function(t){var e=t._path,i=t.options;e&&(i.stroke?(e.setAttribute("stroke",i.color),e.setAttribute("stroke-opacity",i.opacity),e.setAttribute("stroke-width",i.weight),e.setAttribute("stroke-linecap",i.lineCap),e.setAttribute("stroke-linejoin",i.lineJoin),i.dashArray?e.setAttribute("stroke-dasharray",i.dashArray):e.removeAttribute("stroke-dasharray"),i.dashOffset?e.setAttribute("stroke-dashoffset",i.dashOffset):e.removeAttribute("stroke-dashoffset")):e.setAttribute("stroke","none"),i.fill?(e.setAttribute("fill",i.fillColor||i.color),e.setAttribute("fill-opacity",i.fillOpacity),e.setAttribute("fill-rule",i.fillRule||"evenodd")):e.setAttribute("fill","none"))},_updatePoly:function(t,e){this._setPath(t,Pi(t._parts,e))},_updateCircle:function(t){var e=t._point,i=Math.max(Math.round(t._radius),1),n=Math.max(Math.round(t._radiusY),1)||i,o="a"+i+","+n+" 0 1,0 ",s=t._empty()?"M0 0":"M"+(e.x-i)+","+e.y+o+i*2+",0 "+o+-i*2+",0 ";this._setPath(t,s)},_setPath:function(t,e){t._path.setAttribute("d",e)},_bringToFront:function(t){At(t._path)},_bringToBack:function(t){Ot(t._path)}});y.vml&&ee.include(is);function xn(t){return y.svg||y.vml?new ee(t):null}E.include({getRenderer:function(t){var e=t.options.renderer||this._getPaneRenderer(t.options.pane)||this.options.renderer||this._renderer;return e||(e=this._renderer=this._createRenderer()),this.hasLayer(e)||this.addLayer(e),e},_getPaneRenderer:function(t){if(t==="overlayPane"||t===void 0)return!1;var e=this._paneRenderers[t];return e===void 0&&(e=this._createRenderer({pane:t}),this._paneRenderers[t]=e),e},_createRenderer:function(t){return this.options.preferCanvas&&yn(t)||xn(t)}});var bn=Bt.extend({initialize:function(t,e){Bt.prototype.initialize.call(this,this._boundsToLatLngs(t),e)},setBounds:function(t){return this.setLatLngs(this._boundsToLatLngs(t))},_boundsToLatLngs:function(t){return t=$(t),[t.getSouthWest(),t.getNorthWest(),t.getNorthEast(),t.getSouthEast()]}});function ns(t,e){return new bn(t,e)}ee.create=be,ee.pointsToPath=Pi,vt.geometryToLayer=pe,vt.coordsToLatLng=ai,vt.coordsToLatLngs=me,vt.latLngToCoords=li,vt.latLngsToCoords=_e,vt.getFeature=Rt,vt.asFeature=ge,E.mergeOptions({boxZoom:!0});var wn=dt.extend({initialize:function(t){this._map=t,this._container=t._container,this._pane=t._panes.overlayPane,this._resetStateTimeout=0,t.on("unload",this._destroy,this)},addHooks:function(){T(this._container,"mousedown",this._onMouseDown,this)},removeHooks:function(){I(this._container,"mousedown",this._onMouseDown,this)},moved:function(){return this._moved},_destroy:function(){N(this._pane),delete this._pane},_resetState:function(){this._resetStateTimeout=0,this._moved=!1},_clearDeferredResetState:function(){this._resetStateTimeout!==0&&(clearTimeout(this._resetStateTimeout),this._resetStateTimeout=0)},_onMouseDown:function(t){if(!t.shiftKey||t.which!==1&&t.button!==1)return!1;this._clearDeferredResetState(),this._resetState(),Ut(),je(),this._startPoint=this._map.mouseEventToContainerPoint(t),T(document,{contextmenu:Mt,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseMove:function(t){this._moved||(this._moved=!0,this._box=A("div","leaflet-zoom-box",this._container),M(this._container,"leaflet-crosshair"),this._map.fire("boxzoomstart")),this._point=this._map.mouseEventToContainerPoint(t);var e=new R(this._point,this._startPoint),i=e.getSize();H(this._box,e.min),this._box.style.width=i.x+"px",this._box.style.height=i.y+"px"},_finish:function(){this._moved&&(N(this._box),D(this._container,"leaflet-crosshair")),Vt(),qe(),I(document,{contextmenu:Mt,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseUp:function(t){if(!(t.which!==1&&t.button!==1)&&(this._finish(),!!this._moved)){this._clearDeferredResetState(),this._resetStateTimeout=setTimeout(m(this._resetState,this),0);var e=new Y(this._map.containerPointToLatLng(this._startPoint),this._map.containerPointToLatLng(this._point));this._map.fitBounds(e).fire("boxzoomend",{boxZoomBounds:e})}},_onKeyDown:function(t){t.keyCode===27&&(this._finish(),this._clearDeferredResetState(),this._resetState())}});E.addInitHook("addHandler","boxZoom",wn),E.mergeOptions({doubleClickZoom:!0});var Pn=dt.extend({addHooks:function(){this._map.on("dblclick",this._onDoubleClick,this)},removeHooks:function(){this._map.off("dblclick",this._onDoubleClick,this)},_onDoubleClick:function(t){var e=this._map,i=e.getZoom(),n=e.options.zoomDelta,o=t.originalEvent.shiftKey?i-n:i+n;e.options.doubleClickZoom==="center"?e.setZoom(o):e.setZoomAround(t.containerPoint,o)}});E.addInitHook("addHandler","doubleClickZoom",Pn),E.mergeOptions({dragging:!0,inertia:!0,inertiaDeceleration:3400,inertiaMaxSpeed:1/0,easeLinearity:.2,worldCopyJump:!1,maxBoundsViscosity:0});var Ln=dt.extend({addHooks:function(){if(!this._draggable){var t=this._map;this._draggable=new wt(t._mapPane,t._container),this._draggable.on({dragstart:this._onDragStart,drag:this._onDrag,dragend:this._onDragEnd},this),this._draggable.on("predrag",this._onPreDragLimit,this),t.options.worldCopyJump&&(this._draggable.on("predrag",this._onPreDragWrap,this),t.on("zoomend",this._onZoomEnd,this),t.whenReady(this._onZoomEnd,this))}M(this._map._container,"leaflet-grab leaflet-touch-drag"),this._draggable.enable(),this._positions=[],this._times=[]},removeHooks:function(){D(this._map._container,"leaflet-grab"),D(this._map._container,"leaflet-touch-drag"),this._draggable.disable()},moved:function(){return this._draggable&&this._draggable._moved},moving:function(){return this._draggable&&this._draggable._moving},_onDragStart:function(){var t=this._map;if(t._stop(),this._map.options.maxBounds&&this._map.options.maxBoundsViscosity){var e=$(this._map.options.maxBounds);this._offsetLimit=K(this._map.latLngToContainerPoint(e.getNorthWest()).multiplyBy(-1),this._map.latLngToContainerPoint(e.getSouthEast()).multiplyBy(-1).add(this._map.getSize())),this._viscosity=Math.min(1,Math.max(0,this._map.options.maxBoundsViscosity))}else this._offsetLimit=null;t.fire("movestart").fire("dragstart"),t.options.inertia&&(this._positions=[],this._times=[])},_onDrag:function(t){if(this._map.options.inertia){var e=this._lastTime=+new Date,i=this._lastPos=this._draggable._absPos||this._draggable._newPos;this._positions.push(i),this._times.push(e),this._prunePositions(e)}this._map.fire("move",t).fire("drag",t)},_prunePositions:function(t){for(;this._positions.length>1&&t-this._times[0]>50;)this._positions.shift(),this._times.shift()},_onZoomEnd:function(){var t=this._map.getSize().divideBy(2),e=this._map.latLngToLayerPoint([0,0]);this._initialWorldOffset=e.subtract(t).x,this._worldWidth=this._map.getPixelWorldBounds().getSize().x},_viscousLimit:function(t,e){return t-(t-e)*this._viscosity},_onPreDragLimit:function(){if(!(!this._viscosity||!this._offsetLimit)){var t=this._draggable._newPos.subtract(this._draggable._startPos),e=this._offsetLimit;t.x<e.min.x&&(t.x=this._viscousLimit(t.x,e.min.x)),t.y<e.min.y&&(t.y=this._viscousLimit(t.y,e.min.y)),t.x>e.max.x&&(t.x=this._viscousLimit(t.x,e.max.x)),t.y>e.max.y&&(t.y=this._viscousLimit(t.y,e.max.y)),this._draggable._newPos=this._draggable._startPos.add(t)}},_onPreDragWrap:function(){var t=this._worldWidth,e=Math.round(t/2),i=this._initialWorldOffset,n=this._draggable._newPos.x,o=(n-e+i)%t+e-i,s=(n+e+i)%t-e-i,r=Math.abs(o+i)<Math.abs(s+i)?o:s;this._draggable._absPos=this._draggable._newPos.clone(),this._draggable._newPos.x=r},_onDragEnd:function(t){var e=this._map,i=e.options,n=!i.inertia||t.noInertia||this._times.length<2;if(e.fire("dragend",t),n)e.fire("moveend");else{this._prunePositions(+new Date);var o=this._lastPos.subtract(this._positions[0]),s=(this._lastTime-this._times[0])/1e3,r=i.easeLinearity,l=o.multiplyBy(r/s),u=l.distanceTo([0,0]),p=Math.min(i.inertiaMaxSpeed,u),g=l.multiplyBy(p/u),x=p/(i.inertiaDeceleration*r),z=g.multiplyBy(-x/2).round();!z.x&&!z.y?e.fire("moveend"):(z=e._limitOffset(z,e.options.maxBounds),G(function(){e.panBy(z,{duration:x,easeLinearity:r,noMoveStart:!0,animate:!0})}))}}});E.addInitHook("addHandler","dragging",Ln),E.mergeOptions({keyboard:!0,keyboardPanDelta:80});var Tn=dt.extend({keyCodes:{left:[37],right:[39],down:[40],up:[38],zoomIn:[187,107,61,171],zoomOut:[189,109,54,173]},initialize:function(t){this._map=t,this._setPanDelta(t.options.keyboardPanDelta),this._setZoomDelta(t.options.zoomDelta)},addHooks:function(){var t=this._map._container;t.tabIndex<=0&&(t.tabIndex="0"),T(t,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.on({focus:this._addHooks,blur:this._removeHooks},this)},removeHooks:function(){this._removeHooks(),I(this._map._container,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.off({focus:this._addHooks,blur:this._removeHooks},this)},_onMouseDown:function(){if(!this._focused){var t=document.body,e=document.documentElement,i=t.scrollTop||e.scrollTop,n=t.scrollLeft||e.scrollLeft;this._map._container.focus(),window.scrollTo(n,i)}},_onFocus:function(){this._focused=!0,this._map.fire("focus")},_onBlur:function(){this._focused=!1,this._map.fire("blur")},_setPanDelta:function(t){var e=this._panKeys={},i=this.keyCodes,n,o;for(n=0,o=i.left.length;n<o;n++)e[i.left[n]]=[-1*t,0];for(n=0,o=i.right.length;n<o;n++)e[i.right[n]]=[t,0];for(n=0,o=i.down.length;n<o;n++)e[i.down[n]]=[0,t];for(n=0,o=i.up.length;n<o;n++)e[i.up[n]]=[0,-1*t]},_setZoomDelta:function(t){var e=this._zoomKeys={},i=this.keyCodes,n,o;for(n=0,o=i.zoomIn.length;n<o;n++)e[i.zoomIn[n]]=t;for(n=0,o=i.zoomOut.length;n<o;n++)e[i.zoomOut[n]]=-t},_addHooks:function(){T(document,"keydown",this._onKeyDown,this)},_removeHooks:function(){I(document,"keydown",this._onKeyDown,this)},_onKeyDown:function(t){if(!(t.altKey||t.ctrlKey||t.metaKey)){var e=t.keyCode,i=this._map,n;if(e in this._panKeys){if(!i._panAnim||!i._panAnim._inProgress)if(n=this._panKeys[e],t.shiftKey&&(n=w(n).multiplyBy(3)),i.options.maxBounds&&(n=i._limitOffset(w(n),i.options.maxBounds)),i.options.worldCopyJump){var o=i.wrapLatLng(i.unproject(i.project(i.getCenter()).add(n)));i.panTo(o)}else i.panBy(n)}else if(e in this._zoomKeys)i.setZoom(i.getZoom()+(t.shiftKey?3:1)*this._zoomKeys[e]);else if(e===27&&i._popup&&i._popup.options.closeOnEscapeKey)i.closePopup();else return;Mt(t)}}});E.addInitHook("addHandler","keyboard",Tn),E.mergeOptions({scrollWheelZoom:!0,wheelDebounceTime:40,wheelPxPerZoomLevel:60});var kn=dt.extend({addHooks:function(){T(this._map._container,"wheel",this._onWheelScroll,this),this._delta=0},removeHooks:function(){I(this._map._container,"wheel",this._onWheelScroll,this)},_onWheelScroll:function(t){var e=Ki(t),i=this._map.options.wheelDebounceTime;this._delta+=e,this._lastMousePos=this._map.mouseEventToContainerPoint(t),this._startTime||(this._startTime=+new Date);var n=Math.max(i-(+new Date-this._startTime),0);clearTimeout(this._timer),this._timer=setTimeout(m(this._performZoom,this),n),Mt(t)},_performZoom:function(){var t=this._map,e=t.getZoom(),i=this._map.options.zoomSnap||0;t._stop();var n=this._delta/(this._map.options.wheelPxPerZoomLevel*4),o=4*Math.log(2/(1+Math.exp(-Math.abs(n))))/Math.LN2,s=i?Math.ceil(o/i)*i:o,r=t._limitZoom(e+(this._delta>0?s:-s))-e;this._delta=0,this._startTime=null,r&&(t.options.scrollWheelZoom==="center"?t.setZoom(e+r):t.setZoomAround(this._lastMousePos,e+r))}});E.addInitHook("addHandler","scrollWheelZoom",kn);var os=600;E.mergeOptions({tapHold:y.touchNative&&y.safari&&y.mobile,tapTolerance:15});var Mn=dt.extend({addHooks:function(){T(this._map._container,"touchstart",this._onDown,this)},removeHooks:function(){I(this._map._container,"touchstart",this._onDown,this)},_onDown:function(t){if(clearTimeout(this._holdTimeout),t.touches.length===1){var e=t.touches[0];this._startPos=this._newPos=new P(e.clientX,e.clientY),this._holdTimeout=setTimeout(m(function(){this._cancel(),this._isTapValid()&&(T(document,"touchend",q),T(document,"touchend touchcancel",this._cancelClickPrevent),this._simulateEvent("contextmenu",e))},this),os),T(document,"touchend touchcancel contextmenu",this._cancel,this),T(document,"touchmove",this._onMove,this)}},_cancelClickPrevent:function t(){I(document,"touchend",q),I(document,"touchend touchcancel",t)},_cancel:function(){clearTimeout(this._holdTimeout),I(document,"touchend touchcancel contextmenu",this._cancel,this),I(document,"touchmove",this._onMove,this)},_onMove:function(t){var e=t.touches[0];this._newPos=new P(e.clientX,e.clientY)},_isTapValid:function(){return this._newPos.distanceTo(this._startPos)<=this._map.options.tapTolerance},_simulateEvent:function(t,e){var i=new MouseEvent(t,{bubbles:!0,cancelable:!0,view:window,screenX:e.screenX,screenY:e.screenY,clientX:e.clientX,clientY:e.clientY});i._simulated=!0,e.target.dispatchEvent(i)}});E.addInitHook("addHandler","tapHold",Mn),E.mergeOptions({touchZoom:y.touch,bounceAtZoomLimits:!0});var zn=dt.extend({addHooks:function(){M(this._map._container,"leaflet-touch-zoom"),T(this._map._container,"touchstart",this._onTouchStart,this)},removeHooks:function(){D(this._map._container,"leaflet-touch-zoom"),I(this._map._container,"touchstart",this._onTouchStart,this)},_onTouchStart:function(t){var e=this._map;if(!(!t.touches||t.touches.length!==2||e._animatingZoom||this._zooming)){var i=e.mouseEventToContainerPoint(t.touches[0]),n=e.mouseEventToContainerPoint(t.touches[1]);this._centerPoint=e.getSize()._divideBy(2),this._startLatLng=e.containerPointToLatLng(this._centerPoint),e.options.touchZoom!=="center"&&(this._pinchStartLatLng=e.containerPointToLatLng(i.add(n)._divideBy(2))),this._startDist=i.distanceTo(n),this._startZoom=e.getZoom(),this._moved=!1,this._zooming=!0,e._stop(),T(document,"touchmove",this._onTouchMove,this),T(document,"touchend touchcancel",this._onTouchEnd,this),q(t)}},_onTouchMove:function(t){if(!(!t.touches||t.touches.length!==2||!this._zooming)){var e=this._map,i=e.mouseEventToContainerPoint(t.touches[0]),n=e.mouseEventToContainerPoint(t.touches[1]),o=i.distanceTo(n)/this._startDist;if(this._zoom=e.getScaleZoom(o,this._startZoom),!e.options.bounceAtZoomLimits&&(this._zoom<e.getMinZoom()&&o<1||this._zoom>e.getMaxZoom()&&o>1)&&(this._zoom=e._limitZoom(this._zoom)),e.options.touchZoom==="center"){if(this._center=this._startLatLng,o===1)return}else{var s=i._add(n)._divideBy(2)._subtract(this._centerPoint);if(o===1&&s.x===0&&s.y===0)return;this._center=e.unproject(e.project(this._pinchStartLatLng,this._zoom).subtract(s),this._zoom)}this._moved||(e._moveStart(!0,!1),this._moved=!0),et(this._animRequest);var r=m(e._move,e,this._center,this._zoom,{pinch:!0,round:!1},void 0);this._animRequest=G(r,this,!0),q(t)}},_onTouchEnd:function(){if(!this._moved||!this._zooming){this._zooming=!1;return}this._zooming=!1,et(this._animRequest),I(document,"touchmove",this._onTouchMove,this),I(document,"touchend touchcancel",this._onTouchEnd,this),this._map.options.zoomAnimation?this._map._animateZoom(this._center,this._map._limitZoom(this._zoom),!0,this._map.options.zoomSnap):this._map._resetView(this._center,this._map._limitZoom(this._zoom))}});E.addInitHook("addHandler","touchZoom",zn),E.BoxZoom=wn,E.DoubleClickZoom=Pn,E.Drag=Ln,E.Keyboard=Tn,E.ScrollWheelZoom=kn,E.TapHold=Mn,E.TouchZoom=zn,c.Bounds=R,c.Browser=y,c.CRS=mt,c.Canvas=vn,c.Circle=ri,c.CircleMarker=fe,c.Class=pt,c.Control=rt,c.DivIcon=mn,c.DivOverlay=ft,c.DomEvent=wo,c.DomUtil=xo,c.Draggable=wt,c.Evented=Ht,c.FeatureGroup=_t,c.GeoJSON=vt,c.GridLayer=Qt,c.Handler=dt,c.Icon=It,c.ImageOverlay=ve,c.LatLng=Z,c.LatLngBounds=Y,c.Layer=at,c.LayerGroup=Zt,c.LineUtil=Io,c.Map=E,c.Marker=de,c.Mixin=Co,c.Path=Pt,c.Point=P,c.PolyUtil=So,c.Polygon=Bt,c.Polyline=gt,c.Popup=ye,c.PosAnimation=Yi,c.Projection=Bo,c.Rectangle=bn,c.Renderer=yt,c.SVG=ee,c.SVGOverlay=pn,c.TileLayer=Nt,c.Tooltip=xe,c.Transformation=Ae,c.Util=Hn,c.VideoOverlay=fn,c.bind=m,c.bounds=K,c.canvas=yn,c.circle=jo,c.circleMarker=Wo,c.control=Yt,c.divIcon=Qo,c.extend=a,c.featureGroup=$o,c.geoJSON=dn,c.geoJson=Vo,c.gridLayer=ts,c.icon=Ho,c.imageOverlay=Go,c.latLng=S,c.latLngBounds=$,c.layerGroup=Do,c.map=Po,c.marker=Fo,c.point=w,c.polygon=Uo,c.polyline=qo,c.popup=Xo,c.rectangle=ns,c.setOptions=O,c.stamp=f,c.svg=xn,c.svgOverlay=Yo,c.tileLayer=_n,c.tooltip=Jo,c.transformation=Ft,c.version=h,c.videoOverlay=Ko;var ss=window.L;c.noConflict=function(){return window.L=ss,this},window.L=c}))});var ht=bs(Zn(),1);var In=`/* required styles */\r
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
`;var Bn=`.expanded .zoomed {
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
  font-family: var(--paper-font-body1_-_font-family, system-ui, sans-serif);
  line-height: 1.45;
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
* {
  box-sizing: border-box;
}
main {
  background:
    radial-gradient(ellipse at 5% 0%, #2079fa23, transparent 46%), var(--paper);
  color: var(--ink);
  border: 1px solid var(--line);
  border-radius: 22px;
  padding: clamp(12px, 2.2cqi, 28px);
  font-size: 14px;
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
  gap: 14px;
  margin-bottom: 20px;
}
header svg {
  width: 52px;
  height: 52px;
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
  font-size: clamp(18px, 3.2cqi, 26px);
  letter-spacing: -0.65px;
}
h2 {
  font-size: 19px;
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
  border-radius: 10px;
  padding: 9px 12px;
  border: 1px solid transparent;
  min-height: 40px;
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
  background: #1061d7;
  color: white;
  box-shadow: 0 3px 15px #006dff30;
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
  border-radius: 15px;
  background: var(--panel);
  border: 1px solid var(--line);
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
  border: 1px solid var(--line);
  border-radius: 16px;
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
.metric span {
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
.tile svg {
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
  border-radius: 12px;
  isolation: isolate;
  background: #172d44;
}
.live .map {
  height: clamp(390px, 61vh, 820px);
}
:host(:not([light])) .leaflet-tile-pane {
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
.map .leaflet-popup-content button {
  background: #145ac0;
  color: white;
  margin-top: 6px;
}
.map .pin {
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
  accent-color: #1877ee;
}
.photo {
  width: 100%;
  object-fit: contain;
  border-radius: 10px;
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
  background: linear-gradient(90deg, #1d74ee, #43cdb7);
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
  nav button {
    flex-direction: column;
    padding: 8px 10px;
    font-size: 12px;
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
  .metric {
    display: block;
    padding: 10px;
    text-align: left;
  }
  .metric .tile {
    display: none;
  }
  .metric span {
    font-size: 11px;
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
  header svg {
    width: 41px;
    height: 41px;
  }
  header {
    gap: 9px;
    flex-wrap: wrap;
    margin-bottom: 12px;
  }
  header .pill {
    font-size: 10px;
    padding: 5px 7px;
  }
  header .sub {
    font-size: 10px;
  }
  nav {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    padding: 4px;
    gap: 1px;
    margin-bottom: 10px;
  }
  nav button {
    font-size: 11px;
    padding: 7px 2px;
    gap: 4px;
  }
  nav button:last-child {
    grid-column: span 2;
  }
  .map {
    height: 320px;
  }
  h2 {
    font-size: 17px;
  }
  .info {
    gap: 9px;
  }
  input {
    font-size: 16px;
  }
  .maptools {
    font-size: 12px;
  }
}
@media (prefers-reduced-motion: reduce) {
  * {
    transition: none !important;
  }
}
`;var ci=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96"><defs><linearGradient id="mtw" x2=".8" y2="1"><stop stop-color="#228aff"/><stop offset="1" stop-color="#093489"/></linearGradient></defs><rect width="96" height="96" rx="23" fill="url(#mtw)"/><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M36 11 9 85M60 11l27 74" stroke="#84ffde" stroke-width="5"/><path d="M48 12v8m0 53v10" stroke="white" stroke-width="5"/><path d="M19 50 25 34Q27 26 36 26H60Q69 26 71 34L77 50V66H19Z" fill="#081e43" stroke="#081e43" stroke-width="10"/><path d="M18 62V50L24 43 29 31Q30 28 35 28H61Q66 28 67 31L72 43 78 50V62ZM25 44H71M24 63v4m48-4v4" stroke="white" stroke-width="5"/><path d="m26 52 7 2m30 0 7-2" stroke="#72ffcd" stroke-width="5"/></g></svg>
`;var Ts="motor_traffic_watch_za",ie="motor-traffic-watch-za",fi=["Overview","Live Traffic","My Routes","Incidents","Cameras","Statistics","Settings"],ks=["M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z","M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15","M5 15a3 3 0 1 1 0 6 3 3 0 1 1 0-6M19 3a3 3 0 1 1 0 6 3 3 0 1 1 0-6M8 18h9a3 3 0 0 0 0-6H7a3 3 0 0 1 0-6h9","M12 3 1 21h22zM12 10v4m0 3v.2","M3 6h12v12H3zM15 10l6-3v10l-6-3z","M4 21V12m8 9V3m8 18V8","M4 6h4m4 0h8M4 12h10m4 0h2M4 18h2m4 0h10M8 4h4v4H8zM14 10h4v4h-4zM6 16h4v4H6z","M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5","M12 3v18M3 12h18","M4 9h16v7H4zM5 16v4m14-4v4M4 9l3-5h10l3 5M7 12h1m8 0h1","M10 4 6 20m8-16 4 16M12 4v4m0 4v2m0 4v2"],Nn=c=>'<svg aria-hidden="true" class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+ks[c]+'"/></svg>',b=c=>String(c??"\u2014").replace(/[&<>"']/g,h=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[h]),lt=(c,h=!1)=>{if(!c)return"\u2014";let a=new Date(typeof c=="number"?c*1e3:c);return isNaN(+a)?b(c):a.toLocaleString("en-ZA",{timeZone:"Africa/Johannesburg",hour:"2-digit",minute:"2-digit",hourCycle:"h23",...h?{day:"numeric",month:"short"}:{}})},ke={"Free flow":"#14bf8d",Moderate:"#f6ab27",Heavy:"#ee4c49",Severe:"#9c113a",Unknown:"#8694a8"},Dn=c=>({"Free flow":"mint",Moderate:"amber",Heavy:"red",Severe:"severe",Unknown:"muted",Available:"mint",Idle:"muted",Major:"red","Road closure":"red",Accident:"red"})[c]||"blue",xt=(c,h=Dn(c))=>'<span class="tag" style="--t:var(--'+h+')"><i class="dot"></i>'+b(c)+"</span>",J=c=>c==null?"\u2014":Math.round(c*10)/10+" min",B=(c,h,a="",d=-1)=>'<button type="button" data-do="'+b(c)+'" class="'+a+'">'+(d<0?"":Nn(d))+h+"</button>",di=(c,h="blue")=>'<span class="tile" style="--t:var(--'+h+')">'+Nn(c)+"</span>",Q=c=>'<div class="empty">'+c+"</div>",$t=c=>'<div class="info">'+Object.entries(c).map(([h,a])=>"<div><small>"+b(h)+"</small><b>"+b(a)+"</b></div>").join("")+"</div>",Rn=c=>`<div class="gauge"><svg viewBox="0 0 110 94"><path d="M22 81a42 42 0 1 1 66 0" stroke="var(--line)" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M22 81a42 42 0 1 1 66 0" pathLength="100" stroke="${ke[c.level]}" stroke-dasharray="${Math.min(100,(c.speed||0)/1.2)} 100" stroke-width="9" stroke-linecap="round" fill="none"/></svg><b>${c.speed??"\u2014"}</b><small>km/h avg</small></div>`,Le=c=>c?c.join(", "):"Home",Ct=(c,h,a,d="text",m="")=>`<label>${h}<input name="${c}" type="${d}" value="${b(a)}" ${m} required></label>`,Te=c=>{if(!c||c.toLowerCase().trim()==="home")return null;let h=c.split(",").map(Number);if(h.length!==2||!h.every(Number.isFinite))throw Error("Use latitude, longitude or Home");return h},Me=class c extends HTMLElement{static getConfigElement(){return document.createElement(ie+"-editor")}static getStubConfig(){return{theme:"auto",home:!0,tiles:!0,tab:"Overview"}}getCardSize(){return 12}getGridOptions(){return{columns:36,rows:"auto",min_columns:6}}constructor(){super(),this.attachShadow({mode:"open"}),this.tab=0,this.layers={routes:!0,roads:!0,events:!0,cameras:!0,radius:!0},this.photos=new Map,this.filter="All",this.shadowRoot.innerHTML="<style>"+In.replace(/url\([^)]+\)/g,"none")+`
`+Bn+"</style><main></main>",this.main=this.shadowRoot.querySelector("main"),this.main.addEventListener("click",h=>{let a=h.target.closest("[data-do]");a&&this.action(a.dataset.do,a)}),this.main.addEventListener("submit",h=>{h.preventDefault(),this.submit(h.target)}),this.main.addEventListener("change",h=>{let a=h.target;a.dataset.layer&&(this.layers[a.dataset.layer]=a.checked,this.draw()),a.name==="filter"&&(this.filter=a.value,this.render())})}setConfig(h){this.config={...c.getStubConfig(),...h},this.tab=Math.max(0,fi.indexOf(h.tab)),this.theme(),this.render()}set hass(h){this._h=h,this.theme(),!this.started&&this.isConnected&&this.start()}theme(){this.toggleAttribute("light",this.config?.theme==="light"||this.config?.theme==="auto"&&this._h?.themes?.darkMode===!1)}connectedCallback(){this._h&&this.start()}disconnectedCallback(){clearInterval(this.timer),this.started=!1,this.cleanup()}cleanup(){this.resize?.disconnect(),this.map?.remove(),this.map=null}start(){this.started||(this.started=!0,this.read(),this.timer=setInterval(()=>{document.hidden||this.read()},3e4))}call(h,a={}){return this._h.callWS({type:Ts+"/card",action:h,item:a})}async read(){if(!(this.busy||this.editing||this.shadowRoot.activeElement?.matches("input,select")||this.shadowRoot.fullscreenElement||this.main.classList.contains("expanded")))try{let h=await this.call("read");if(this.busy||this.editing||!this.isConnected||this.shadowRoot.activeElement?.matches("input,select")||this.shadowRoot.fullscreenElement||this.main.classList.contains("expanded"))return;let a=this.data?.checked!==h.checked||Date.now()/1e3-h.checked>180||this.tab===6||this.offline||!this.map&&this.tab<2;this.data=h,this.offline=!1,a&&this.render()}catch{this.offline=!0,this.render()}}error(h){this.main.querySelector(".error").textContent=h.message||"Request failed"}async save(h,a){this.busy=!0;try{this.data=await this.call(h,a),this.editing=null,this.render()}finally{this.busy=!1}}async action(h,a){if(this.busy)return;let[d,m]=h.split(":"),v=this.data;try{if(d==="tab"&&(this.results=null,this.tab=+m,this.editing=null,this.focus=null,this.selected=null,this.view=null,this.filter=h==="tab:3:closures"?v.closures?.certain_only?"Certain closures":"Road closure":h==="tab:3:probable"?"Probable closures":"All"),d==="retry"){await this.read();return}if(d==="exit"){this.main.classList.remove("expanded"),this.main.querySelector(".zoomed")?.classList.remove("zoomed"),a.remove();return}if(d==="full"){let f=m==="map"?this.map.getContainer():a;f.requestFullscreen&&document.fullscreenEnabled?await f.requestFullscreen():(this.main.classList.add("expanded"),f.classList.add("zoomed"),this.main.insertAdjacentHTML("beforeend",B("exit","Close","exit")));return}if(d==="fit"&&(this.view=null,this.focus=null,this.selected=null),d==="view"&&(this.tab=1,this.selected=null,this.focus=v.routes[m],this.view=null),d==="pin"&&(this.tab=1,this.selected=v.events[m].point,this.view=null),d==="found"&&(this.selected=this.results[m].point,this.results=null,this.view=null),(d==="road"||d==="route")&&(this.tab=2,this.editing={type:d,value:m==="here"?d==="route"?{destination:this.selected}:{point:this.selected}:v[d+"s"][m]||{}}),d==="cancel"&&(this.editing=null),d==="delroute"||d==="delroad"){confirm("Remove this favourite and its history?")&&await this.save("delete_"+d.slice(3),{id:m});return}if(d==="trip"){let f=prompt("Completed journey in minutes");if(!f)return;let k=prompt("Minutes lost to congestion during this trip");if(k===null)return;if(!Number.isInteger(+f)||!Number.isInteger(+k)||+f<=0||+f>1440||+k<0||+k>+f)throw Error("Use whole minutes, with delay no longer than the trip");this.tab=5,await this.save("trip",{id:m,duration:+f,delay:+k});return}if(d==="star"){await this.save("camera",{id:v.cameras[m].id});return}if(d==="photo"){await this.photo(v.cameras[m]);return}d==="cam"&&(this.tab=4,this.cam=v.cameras[m].id),this.render()}catch(f){this.error(f)}}async photo(h){let a=this.main.querySelector('[data-photo="'+this.data.cameras.indexOf(h)+'"]');if(!(!a||!h.enabled))try{let d=this.photos.get(h.id);(!d||Date.now()/1e3-d.checked>=180)&&(a.textContent="Checking image\u2026",d=await this.call("snapshot",{id:h.id}),this.photos.set(h.id,d)),a.innerHTML=`<button type="button" class="plain" data-do="full:photo" aria-label="Fullscreen snapshot"><img class="photo" alt="${b(h.name)}" src="${b(d.src)}"></button><small>${d.stale?"Possibly stale \xB7 ":""}Modified ${lt(d.modified,!0)} \xB7 checked ${lt(d.checked)}</small>`,a.querySelector("img").onerror=()=>{a.textContent="Image unavailable"}}catch(d){a.textContent=d.message||"Image unavailable"}}async submit(h){if(this.busy)return;let a=new FormData(h),d=Object.fromEntries(a);try{if(h.id==="search"){this.results=null,/^-?[\d.]+\s*,/.test(d.query)?(this.selected=Te(d.query),this.view=null):(this.busy=!0,this.results=await this.call("search",d)),this.render();return}this.editing.value.id&&(d.id=this.editing.value.id),h.id==="route"?(d.origin=Te(d.origin),d.destination=Te(d.destination),d.days=a.getAll("day").map(Number)):d.point=Te(d.point),await this.save(h.id,d)}catch(m){this.error(m)}finally{this.busy=!1}}render(){this.main.classList.remove("expanded");let h=this.data;if(this.cleanup(),!h||this.offline){this.main.innerHTML="<header>"+ci+"<h1>Motor Traffic Watch ZA</h1></header>"+Q(this.offline?"Traffic unavailable \xB7 Check Home Assistant and the integration.":"Connecting to Home Assistant\u2026")+B("retry","Retry");return}let a=Date.now()/1e3-h.checked>180,d=a?"Delayed":h.errors.length?"Partial data":h.covered?"Monitoring":h.routes.some(v=>v.at)?"Routes only":"Map only",m=[...this.main.querySelectorAll("details[open]")].map(v=>v.dataset.key);this.main.innerHTML=`<header>${ci}<div class="grow"><h1>Motor Traffic Watch ZA</h1><div class="sub">South Africa \xB7 ${h.radius} km radius \xB7 ${lt(h.checked)} SAST</div></div>${xt(d,a||h.errors.length?"amber":d==="Map only"?"blue":"mint")}</header>
    <nav aria-label="Traffic views">${fi.map((v,f)=>B("tab:"+f,v,this.tab===f?"active":"",f)).join("")}</nav>
    <div class="error" role="alert" style="color:var(--amber)"></div>
    ${a?'<div class="message">Refresh delayed. Values below are from the last check.</div>':""}
    ${h.errors.length?'<div class="message">'+h.errors.map(b).join(" \xB7 ")+"</div>":""}
    ${[()=>this.overview(h),()=>this.mapBox(!0),()=>this.routes(h),()=>this.incidents(h),()=>this.cameras(h),()=>this.stats(h),()=>this.settings(h)][this.tab]()}
    <footer><span>Last successful request \xB7 ${lt(h.last,!0)} SAST</span><span>${h.routing?"\xA9 TomTom \xB7 ":""}${h.provider==="itraffic"||h.camera_access?"SANRAL i-TRAFFIC \xB7 ":""}v${b(h.version)}</span></footer>`;for(let v of this.main.querySelectorAll("details"))m.includes(v.dataset.key)&&(v.open=!0);if(this.tab<2&&this.initMap(),this.tab===4)for(let v of h.cameras)(h.favourites.includes(v.id)||this.photos.has(v.id))&&this.photo(v)}overview(h){let a=(C,_,W,St,V)=>`<button class="box metric" data-do="tab:${C}">${di(_,V)}<div><b>${W}</b><span>${St}</span></div></button>`,d=C=>h.covered?h.events.filter(_=>!C||C===_.kind).length:"\u2014",m=h.closures,v=h.provider==="tomtom"&&m?.probable_sections!=null,f=m?.certain_only?"Certain closures":v?"All closures":"Road closures",k=[a(2,9,h.routes.filter(C=>C.at).length,"Active routes"),a(3,3,d(),"Nearby reports","amber"),a("3:closures",10,m?.counted_sections??m?.sections??d("Road closure"),f,"red")];return v&&k.push(a("3:probable",3,m.probable_sections,"Probable closures","amber")),`<div class="metrics${v?" four":""}">${k.join("")}</div>
    <div class="split"><div class="stack">${this.mapBox(!1)}
    <section><div class="row"><h2>Nearby incidents</h2>${B("tab:3","View all \u2192","plain")}</div>${h.events.slice(0,4).map((C,_)=>`<button class="item" data-do="pin:${_}">${di(3,Dn(C.kind))}<div class="grow">${b(C.kind)} \xB7 ${b(C.road)}<small>${b(C.location)}</small></div><small>${C.km} km</small></button>`).join("")||this.noReports()}</section></div>
    <div class="stack"><section><div class="row"><h2>My routes</h2>${B("tab:2","Manage","plain")}</div>
    ${h.routes.slice(0,3).map((C,_)=>`<button class="item" data-do="view:${_}">${Rn(C)}<div class="grow">${b(C.name)}<div class="num">${J(C.minutes)}</div><small>${C.error?b(C.error):"ETA "+lt(C.arrival)+" \xB7 "+J(C.delay)+" extra"}</small>${xt(C.level)}</div></button>`).join("")||Q("Save a journey to monitor its travel time.")+B("route","Add route","primary",8)}</section>
    <section><div class="row"><h2>Favourite roads</h2>${B("road","Add","plain",8)}</div>${this.roadList(!1)}</section></div></div>`}noReports(){return Q(this.data.covered?"No reports returned in this radius.":"Incident data unavailable. Check your provider in Settings.")}roadList(h){return this.data.roads.map((a,d)=>`<div class="item">${di(10)}<div class="grow"><b>${b(a.name)}</b><small>${a.speed!=null?a.speed+" km/h \xB7 ":""}${a.count??"\u2014"} ${a.count===1?"report":"reports"}</small></div>${xt(a.status)}${h?B("road:"+d,"Edit","plain"):""}</div>`).join("")||Q("Track a highway, local road or interchange.")}mapBox(h){return`<section class="${h?"live":""}"><div class="row"><h2>Traffic map</h2><div class="actions">${h?B("fit","Recenter","plain"):B("tab:1","Explore","plain",1)}${B("full:map","Full","",7)}</div></div>
    ${h?`<form id="search" class="actions maptools"><input class="grow" aria-label="Search" placeholder="Road, suburb, town or lat, lon" name="query" required maxlength="120"><button class="primary">Search</button></form>
    ${this.results?this.results.map((a,d)=>B("found:"+d,b(a.name),"item")).join("")||Q("No results"):""}
    <div class="actions maptools">${Object.keys(this.layers).map(a=>`<label><input type="checkbox" data-layer="${a}" ${this.layers[a]?"checked":""}>${a}</label>`).join("")}</div>`:""}
    <div class="map"></div>
    <div class="legend">${Object.entries(ke).map(([a,d])=>'<span><i style="background:'+d+'"></i>'+a+"</span>").join("")}</div>
    <p class="sub">Colours show route averages and sampled segments only.${h?" Tap the map to select a point.":""}</p>
    <div class="selection"></div></section>`}selection(){if(this.tab!==1)return;let h=this.main.querySelector(".selection");h.innerHTML=this.selected?`<div class="row" style="margin-top:12px"><small>${this.selected.map(a=>a.toFixed(5)).join(", ")}</small><div class="actions">${B("route:here","Route here","primary")}${B("road:here","Watch segment")}</div></div>`:""}addBaseMap(h){let a=v=>{if(this.map!==h)return;let f=h.getContainer(),k=f.parentElement.querySelector(".maperr");k||(k=document.createElement("small"),k.className="maperr",k.setAttribute("role","status"),f.after(k)),k.textContent=v};if(this.tileDenial){a(this.tileDenial);return}let d=ht.default.gridLayer({maxZoom:19,updateWhenIdle:!0,updateWhenZooming:!1,attribution:'\xA9 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'}),m=new Map;d.on("tileunload",({tile:v})=>m.get(v)?.abort()),d.createTile=({x:v,y:f,z:k},C)=>{let _=document.createElement("img");_.alt="";let W=new AbortController;return m.set(_,W),(async()=>{let V;try{let O=await fetch(`https://tile.openstreetmap.org/${k}/${v}/${f}.png`,{referrerPolicy:"strict-origin",credentials:"omit",signal:W.signal});if(!O.ok){if([403,429].includes(O.status)){this.tileDenial=`OpenStreetMap declined map tiles (HTTP ${O.status}). Tile requests paused. Traffic markers remain available. Check browser filtering before reloading.`,a(this.tileDenial),d.remove();return}throw new Error("Map tile request failed")}V=URL.createObjectURL(await O.blob()),_.src=V,await _.decode(),W.signal.aborted||C(null,_)}catch(O){W.signal.aborted||(a("Base tiles unavailable. Check browser connectivity and tile permissions. Traffic markers remain available."),C(O,_))}finally{V&&URL.revokeObjectURL(V),m.delete(_)}})(),_},d.addTo(h)}initMap(){let h=this.data,a=this.map=ht.default.map(this.main.querySelector(".map"),{trackResize:!1,scrollWheelZoom:!1,attributionControl:!1,zoomAnimation:!1});ht.default.control.attribution({prefix:!1}).addTo(a),this.config.tiles&&this.addBaseMap(a),this.view?a.setView(...this.view):this.selected&&this.tab===1?a.setView(this.selected,14):this.focus?.line&&this.tab===1?a.fitBounds(this.focus.line,{padding:[24,24]}):a.fitBounds(ht.default.latLng(h.home).toBounds(h.radius*2e3),{maxZoom:15}),a.on("moveend",()=>{this.view=[a.getCenter(),a.getZoom()]}),this.tab===1&&a.on("click",d=>{this.selected=[d.latlng.lat,d.latlng.lng],this.draw()}),this.resize=new ResizeObserver(()=>{this.map===a&&a.invalidateSize({pan:!1})}),this.resize.observe(a.getContainer()),this.draw()}draw(){let h=this.data,a=this.map,d=this.layers;this.group?.remove();let m=this.group=ht.default.layerGroup().addTo(a),v=(f,k,C,_)=>ht.default.marker(f,{title:k,icon:ht.default.divIcon({className:"",iconSize:[29,29],html:'<span class="pin" style="--pin:'+C+';width:29px;height:29px">'+k+"</span>"})}).bindPopup(_).addTo(m);if(d.radius&&ht.default.circle(h.home,{radius:h.radius*1e3,color:"#258aff",weight:1.7,dashArray:"6 6",fillOpacity:.045,interactive:!1}).addTo(m),d.routes)for(let f of h.routes){if(!f.line){f.destination&&v(f.destination,"\u2022","#677588",b(f.name)+" \xB7 Unavailable");continue}for(let k of[f,...f.alternatives])ht.default.polyline(k.line,{color:ke[k.level],weight:k===f?6:4,dashArray:k===f?null:"6 8",opacity:k===f?.95:.72}).bindPopup(b(f.name)+(k===f?"":" \xB7 Alternative")+"<br>"+J(k.minutes)+" \xB7 "+k.km+" km").addTo(m);if(d.events)for(let k of f.hazards||[])v(k.point,"!","#9c113a",b(k.kind)+" \xB7 "+J(k.delay)+" \xB7 TomTom Routing");v(f.line.at(-1),"\u2691","#1164d7",b(f.name))}if(d.roads)for(let f of h.roads)f.line?ht.default.polyline(f.line,{color:ke[f.level],weight:8}).bindPopup(b(f.name)+" \xB7 "+f.speed+" km/h").addTo(m):f.point&&v(f.point,"?","#677588",b(f.name));this.config.home&&v(h.home,"\u2302","#1462dc","Home"),d.cameras&&h.cameras.forEach((f,k)=>v(f.point,"\u25C9","#325a84",b(f.name)+B("cam:"+k,"View camera"))),d.events&&h.events.forEach(f=>v(f.point,"!",f.kind==="Road closure"?"#9c113a":"#ce5000","<b>"+b(f.kind)+" \xB7 "+b(f.road)+"</b><br>"+b(f.description)+"<br>"+b(f.location)+"<br>"+f.km+" km \xB7 "+b(f.source))),this.selected&&this.tab===1&&v(this.selected,"+","#1462dc","Selected location"),this.selection()}routes(h){if(this.editing){let{type:a,value:d}=this.editing;return`<section><h2>${d.id?"Edit":"Add"} ${a}</h2><form class="stack" id="${a}">
      ${Ct("name",a==="route"?"Route name":"Road, section or interchange",d.name||"","text",'maxlength="64"')}
      ${a==="route"?`<small>Use Home or decimal latitude, longitude. Find coordinates in Live Traffic.</small>
      <div class="grid">${Ct("origin","From",Le(d.origin))}${Ct("destination","To",d.destination===void 0?"":Le(d.destination))}</div>
      <div class="info">${Ct("start","Monitor from",d.start||"06:00","time")}${Ct("end","Until",d.end||"09:00","time")}${Ct("depart","Usual departure",d.depart||"07:30","time")}${Ct("threshold","Alert above (min)",d.threshold||45,"number",'min="1" max="1440"')}</div>
      <div class="actions maptools">${"Mon Tue Wed Thu Fri Sat Sun".split(" ").map((m,v)=>`<label><input name="day" type="checkbox" value="${v}" ${(d.days||[0,1,2,3,4]).includes(v)?"checked":""}>${m}</label>`).join("")}</div>
      <small>SAST \xB7 Equal start and end monitor all day. Saving resets this route\u2019s recorded samples.</small>`:`<label>Optional flow sample \xB7 latitude, longitude<input name="point" value="${d.point?b(Le(d.point)):""}"></label><small>Reports match the exact road name or route number near home. A sample measures the nearest mapped segment.</small>`}
      <div class="actions"><button class="primary">Save ${a}</button>${B("cancel","Cancel")}${d.id?B("del"+a+":"+d.id,"Delete","danger"):""}</div>
      </form></section>`}return`<div class="stack"><div class="row"><h2>My routes</h2>${B("route","Add route","primary",8)}</div>
    <div class="grid">${h.routes.map((a,d)=>`<section><div class="row"><h3>${b(a.name)}</h3><div class="actions">${h.history?B("trip:"+a.id,"Log trip"):""}${B("route:"+d,"Edit","plain")}</div></div>
    <small>${a.start}\u2013${a.end} SAST \xB7 Usual departure ${a.depart}</small>
    ${a.error?Q(b(a.error)):`<div class="row">${Rn(a)}<div><b class="num">${J(a.minutes)}</b>${xt(a.level)}</div></div>
    ${$t({[a.baseline+" normal"]:J(a.normal),"Extra delay":J(a.delay),Distance:a.km+" km",Arrival:lt(a.arrival),"Leave by":lt(a.leave,!0),"Estimated at":lt(a.at)})}
    <p class="sub">TomTom estimate \xB7 Route sections and nearby reports</p>
    ${a.events.map(m=>"<p>"+b(m.kind)+" \xB7 "+b(m.road)+"</p>").join("")||"<small>"+(h.covered?"No matches":"Unavailable")+"</small>"}
    ${a.alternatives.map(m=>'<p class="sub">Alternative \xB7 '+J(m.minutes)+" \xB7 "+m.km+" km</p>").join("")}
    ${B("view:"+d,"See on map","plain",1)}`}</section>`).join("")||Q("Add a journey or select a point in Live Traffic.")}</div>
    <section><div class="row"><h2>Favourite roads</h2>${B("road","Add road","",8)}</div>${this.roadList(!0)}</section></div>`}incidents(h){let a=h.closures,d=h.provider==="tomtom"&&a?.probable_sections!=null,m=new Map;d&&(m.set("Certain closures","certain"),m.set("Probable closures","probable"),a.other_sections&&m.set("Other closures","other"));let v=new Set(["All",...h.events.map(_=>_.kind)]);a&&v.add("Road closure");for(let _ of m.keys())v.add(_);v.has(this.filter)||(this.filter="All");let f=m.get(this.filter),k=_=>f?_.kind==="Road closure"&&_.section_confidence===f:this.filter==="All"||this.filter===_.kind,C=a&&(f||["All","Road closure"].includes(this.filter))?`<div class="box"><b>${a.sections} closed road section${a.sections===1?"":"s"} \xB7 ${a.reports} closure report${a.reports===1?"":"s"}</b>
        ${d?`<div class="actions">${xt(a.certain_sections+" certain","red")}${xt(a.probable_sections+" probable","amber")}${a.other_sections?xt(a.other_sections+" other","muted"):""}</div>
        <p class="sub">${a.certain_only?"The sensor counts only certain sections.":"The sensor includes all sections."} A section with both certain and probable reports counts once as certain.</p>`:""}
        <small>Repeated IDs ${a.repeated_ids} \xB7 Additional reports on matching sections ${a.additional_reports}</small></div>`:"";return`<div class="stack"><div class="row"><h2>Incidents \xB7 ${h.radius} km</h2><select style="width:auto" aria-label="Category" name="filter">${[...v].map(_=>"<option "+(this.filter===_?"selected":"")+">"+b(_)+"</option>").join("")}</select></div>${C}
    ${h.events.map((_,W)=>k(_)?`<details data-key="${b(_.id)}"><summary>${b(_.kind)} \xB7 ${b(_.road)} \xB7 ${_.km} km ${d&&_.section_confidence?xt(_.section_confidence+" section",_.section_confidence==="certain"?"red":_.section_confidence==="probable"?"amber":"muted"):""}</summary><p>${b(_.description)}</p>
    ${$t({Location:_.location||Le(_.point),Direction:_.direction,Severity:_.severity,Delay:J(_.delay),Source:_.source,Verification:_.verification,"Reported / start":_.source==="TomTom"?lt(_.reported,!0):_.reported,"Last report":_.source==="TomTom"?lt(_.updated,!0):_.updated,Status:_.status})}
    ${B("pin:"+W,"Show on map","",1)}</details>`:"").join("")||(h.covered&&this.filter!=="All"?Q("No matching closures in this radius."):this.noReports())}</div>`}cameras(h){let a=d=>h.favourites.includes(d.id);return`<div class="grid">${[...h.cameras].sort((d,m)=>(m.id===this.cam)*2+a(m)-(d.id===this.cam)*2-a(d)).map(d=>{let m=h.cameras.indexOf(d);return`<section><div class="row"><h3>${b(d.name)}</h3>${B("star:"+m,a(d)?"\u2605 Saved":"\u2606 Save","plain")}</div><small>${b(d.road)} \xB7 ${b(d.direction)} \xB7 ${d.km} km</small>
      <div data-photo="${m}"></div>${d.enabled?B("photo:"+m,"Check snapshot","",4):Q("Unavailable or restricted")}</section>`}).join("")||Q(h.camera_access?"No authorised cameras returned in this area.":"Camera display is off. Enable only with i-TRAFFIC display permission in integration options.")}</div>`}stats(h){let a=(d,m=" min")=>Object.entries(d).map(([v,f])=>`<div class="row"><span>${b(v)}</span><b>${f}${m}</b></div><div class="bar"><div style="width:${100*f/Math.max(1,...Object.values(d))}%"></div></div>`).join("");return h.history?`<div class="stack"><h2>Last 28 days \xB7 SAST</h2><div class="grid">${h.routes.map(d=>{let m=h.stats.routes[d.id],v=h.stats.journeys?.[d.id],f=v?$t({"Trips logged":v.total,"Average trip":J(v.average),"Total time lost":J(v.lost)}):"<small>Use Log trip in My Routes to record actual time lost.</small>";return m?`<section><h2>${b(d.name)}</h2>${f}${$t({Current:J(d.minutes),"Recorded average":J(m.average),"Best sampled hour":m.best+":00","Avg sampled delay":J(m.average_delay)})}<small>${m.count} samples \xB7 Background estimates are shown separately from logged trips.</small><h3>Average by hour</h3>${a(m.hours)}<h3>Average by weekday</h3>${a(m.days)}<details data-key="${d.id}"><summary>Daily history</summary>${a(m.dates)}</details></section>`:"<section><h2>"+b(d.name)+"</h2>"+f+Q("Waiting for estimates")+"</section>"}).join("")}</div><section><h2>Unique reports by road</h2>${a(h.stats.roads,"")||Q("No history yet")}</section></div>`:Q("History is off. Enable statistics in integration options if your licence permits retention.")}settings(h){return`<div class="stack"><div class="row"><h2>Provider usage</h2>${B("retry","Refresh")}</div>
    <small>Calendar month \xB7 SAST \xB7 Local request caps only. Other applications and provider billing are excluded.</small>
    <div class="grid">${h.usage.map(a=>`<section><div class="row"><h3>${a.name==="i-TRAFFIC"?"":"TomTom \xB7 "}${b(a.name)}</h3>${xt(a.status,a.status==="Available"?"mint":a.status==="Idle"?"muted":"amber")}</div>
    ${$t({Requests:a.used,"Local remaining":a.remaining??"Unknown",Interval:a.interval?a.interval+" min":"On demand","Retry after":a.retry>Date.now()/1e3?lt(a.retry,!0):"\u2014"})}
    ${a.remaining!==null?'<div class="bar"><div style="width:'+100*a.used/Math.max(1,a.used+a.remaining)+'%"></div></div>':"<small>10 calls / 60 seconds including snapshots</small>"}</section>`).join("")||Q("No traffic providers configured.")}</div>
    <section><h2>Integration settings</h2>${$t({"Home radius":h.radius+" km",Incidents:h.provider,Cameras:h.camera_access?"Enabled":"Off",History:h.history?"28 days":"Off"})}<p class="sub">Manage credentials, request limits, monitoring intervals, quiet hours and Companion notifications in Home Assistant.</p><p><a href="/config/integrations/integration/motor_traffic_watch_za">Open integration options \u2192</a></p></section></div>`}},pi=class extends HTMLElement{setConfig(h){this.v={...Me.getStubConfig(),...h},this.innerHTML='<div style="display:grid;gap:14px;padding:14px">'+[["theme",["auto","dark","light"]],["tab",fi]].map(([a,d])=>"<label>"+(a==="tab"?"Opening tab":"Theme")+' <select name="'+a+'">'+d.map(m=>"<option "+(this.v[a]===m?"selected":"")+">"+m+"</option>").join("")+"</select></label>").join("")+[["home","Show home marker"],["tiles","Load public OpenStreetMap tiles (shares site origin and visible area)"]].map(([a,d])=>'<label><input name="'+a+'" type="checkbox" '+(this.v[a]?"checked":"")+"> "+d+"</label>").join("")+"</div>",this.onchange=a=>{let d=a.target;this.v={...this.v,[d.name]:d.type==="checkbox"?d.checked:d.value},this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this.v},bubbles:!0,composed:!0}))}}};customElements.get(ie)||(customElements.define(ie,Me),customElements.define(ie+"-editor",pi),window.customCards=window.customCards||[],window.customCards.push({type:ie,name:"Motor Traffic Watch ZA",description:"South African routes, traffic and road incidents",preview:!0}));})();
/*! Bundled license information:

leaflet/dist/leaflet-src.js:
  (* @preserve
   * Leaflet 1.9.4, a JS library for interactive maps. https://leafletjs.com
   * (c) 2010-2023 Vladimir Agafonkin, (c) 2010-2011 CloudMade
   *)
*/
