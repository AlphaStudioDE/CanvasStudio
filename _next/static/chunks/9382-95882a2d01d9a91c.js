(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[9382],{4449:(e,t,i)=>{"use strict";var n=i(99408);i.n(n)().setLevel("error")},12699:(e,t,i)=>{"use strict";var n,o,s;i.d(t,{F3:()=>l,Ii:()=>r}),function(e){e.Unimplemented="UNIMPLEMENTED",e.Unavailable="UNAVAILABLE"}(n||(n={}));class a extends Error{constructor(e,t,i){super(e),this.message=e,this.code=t,this.data=i}}let r=(e=>e.Capacitor=(e=>{let t=e.CapacitorCustomPlatform||null,i=e.Capacitor||{},o=i.Plugins=i.Plugins||{},s=()=>null!==t?t.name:(e=>{var t,i;return(null==e?void 0:e.androidBridge)?"android":(null==(i=null==(t=null==e?void 0:e.webkit)?void 0:t.messageHandlers)?void 0:i.bridge)?"ios":"web"})(e),r=e=>{var t;return null==(t=i.PluginHeaders)?void 0:t.find(t=>t.name===e)},l=new Map;return i.convertFileSrc||(i.convertFileSrc=e=>e),i.getPlatform=s,i.handleError=t=>e.console.error(t),i.isNativePlatform=()=>"web"!==s(),i.isPluginAvailable=e=>{let t=l.get(e);return!!((null==t?void 0:t.platforms.has(s()))||r(e))},i.registerPlugin=(e,h={})=>{let c,d=l.get(e);if(d)return console.warn(`Capacitor plugin "${e}" already registered. Cannot register plugins twice.`),d.proxy;let u=s(),p=r(e),f=async()=>(!c&&u in h?c=c="function"==typeof h[u]?await h[u]():h[u]:null!==t&&!c&&"web"in h&&(c=c="function"==typeof h.web?await h.web():h.web),c),m=t=>{let o,s=(...s)=>{let r=f().then(r=>{let l=((t,o)=>{var s,r;if(p){let n=null==p?void 0:p.methods.find(e=>o===e.name);if(n)if("promise"===n.rtype)return t=>i.nativePromise(e,o.toString(),t);else return(t,n)=>i.nativeCallback(e,o.toString(),t,n);if(t)return null==(s=t[o])?void 0:s.bind(t)}else if(t)return null==(r=t[o])?void 0:r.bind(t);else throw new a(`"${e}" plugin is not implemented on ${u}`,n.Unimplemented)})(r,t);if(l){let e=l(...s);return o=null==e?void 0:e.remove,e}throw new a(`"${e}.${t}()" is not implemented on ${u}`,n.Unimplemented)});return"addListener"===t&&(r.remove=async()=>o()),r};return s.toString=()=>`${t.toString()}() { [capacitor code] }`,Object.defineProperty(s,"name",{value:t,writable:!1,configurable:!1}),s},g=m("addListener"),v=m("removeListener"),y=(e,t)=>{let i=g({eventName:e},t).then(e=>e),n=async()=>{let t=await i;await v({eventName:e,callbackId:t})},o=new Promise(e=>i.then(()=>e({remove:n})));return o.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await n()},o},_=new Proxy({},{get(e,t){switch(t){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return p?y:g;case"removeListener":return v;default:return m(t)}}});return o[e]=_,l.set(e,{name:e,proxy:_,platforms:new Set([...Object.keys(h),...p?[u]:[]])}),_},i.Exception=a,i.DEBUG=!!i.DEBUG,i.isLoggingEnabled=!!i.isLoggingEnabled,i})(e))("undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:"undefined"!=typeof window?window:void 0!==i.g?i.g:{}),l=r.registerPlugin;class h{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let i=!1;this.listeners[e]||(this.listeners[e]=[],i=!0),this.listeners[e].push(t);let n=this.windowListeners[e];return n&&!n.registered&&this.addWindowListener(n),i&&this.sendRetainedArgumentsForEvent(e),Promise.resolve({remove:async()=>this.removeListener(e,t)})}async removeAllListeners(){for(let e in this.listeners={},this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,i){let n=this.listeners[e];if(!n){if(i){let i=this.retainedEventArguments[e];i||(i=[]),i.push(t),this.retainedEventArguments[e]=i}return}n.forEach(e=>e(t))}hasListeners(e){var t;return!!(null==(t=this.listeners[e])?void 0:t.length)}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:e=>{this.notifyListeners(t,e)}}}unimplemented(e="not implemented"){return new r.Exception(e,n.Unimplemented)}unavailable(e="not available"){return new r.Exception(e,n.Unavailable)}async removeListener(e,t){let i=this.listeners[e];if(!i)return;let n=i.indexOf(t);-1!==n&&this.listeners[e].splice(n,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){let t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(t=>{this.notifyListeners(e,t)}))}}let c=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),d=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class u extends h{async getCookies(){let e=document.cookie,t={};return e.split(";").forEach(e=>{if(e.length<=0)return;let[i,n]=e.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");i=d(i).trim(),n=d(n).trim(),t[i]=n}),t}async setCookie(e){try{let t=c(e.key),i=c(e.value),n=e.expires?`; expires=${e.expires.replace("expires=","")}`:"",o=(e.path||"/").replace("path=",""),s=null!=e.url&&e.url.length>0?`domain=${e.url}`:"";document.cookie=`${t}=${i||""}${n}; path=${o}; ${s};`}catch(e){return Promise.reject(e)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(e){return Promise.reject(e)}}async clearCookies(){try{for(let e of document.cookie.split(";")||[])document.cookie=e.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}}l("CapacitorCookies",{web:()=>new u});let p=async e=>new Promise((t,i)=>{let n=new FileReader;n.onload=()=>{let e=n.result;t(e.indexOf(",")>=0?e.split(",")[1]:e)},n.onerror=e=>i(e),n.readAsDataURL(e)});class f extends h{async request(e){let t,i,n=((e,t={})=>{let i=Object.assign({method:e.method||"GET",headers:e.headers},t),n=((e={})=>{let t=Object.keys(e);return Object.keys(e).map(e=>e.toLocaleLowerCase()).reduce((i,n,o)=>(i[n]=e[t[o]],i),{})})(e.headers)["content-type"]||"";if("string"==typeof e.data)i.body=e.data;else if(n.includes("application/x-www-form-urlencoded")){let t=new URLSearchParams;for(let[i,n]of Object.entries(e.data||{}))t.set(i,n);i.body=t.toString()}else if(n.includes("multipart/form-data")||e.data instanceof FormData){let t=new FormData;if(e.data instanceof FormData)e.data.forEach((e,i)=>{t.append(i,e)});else for(let i of Object.keys(e.data))t.append(i,e.data[i]);i.body=t;let n=new Headers(i.headers);n.delete("content-type"),i.headers=n}else(n.includes("application/json")||"object"==typeof e.data)&&(i.body=JSON.stringify(e.data));return i})(e,e.webFetchExtra),o=((e,t=!0)=>e?Object.entries(e).reduce((e,i)=>{let n,o,[s,a]=i;return Array.isArray(a)?(o="",a.forEach(e=>{n=t?encodeURIComponent(e):e,o+=`${s}=${n}&`}),o.slice(0,-1)):(n=t?encodeURIComponent(a):a,o=`${s}=${n}`),`${e}&${o}`},"").substr(1):null)(e.params,e.shouldEncodeUrlParams),s=o?`${e.url}?${o}`:e.url,a=await fetch(s,n),r=a.headers.get("content-type")||"",{responseType:l="text"}=a.ok?e:{};switch(r.includes("application/json")&&(l="json"),l){case"arraybuffer":case"blob":i=await a.blob(),t=await p(i);break;case"json":t=await a.json();break;default:t=await a.text()}let h={};return a.headers.forEach((e,t)=>{h[t]=e}),{data:t,headers:h,status:a.status,url:a.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:"GET"}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:"POST"}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:"PUT"}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:"PATCH"}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:"DELETE"}))}}l("CapacitorHttp",{web:()=>new f}),function(e){e.Dark="DARK",e.Light="LIGHT",e.Default="DEFAULT"}(o||(o={})),function(e){e.StatusBar="StatusBar",e.NavigationBar="NavigationBar"}(s||(s={}));class m extends h{async setStyle(){this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}}l("SystemBars",{web:()=>new m})},30179:(e,t,i)=>{"use strict";i.d(t,{n:()=>a});var n=i(25956);let o=new n.NRn,s=new n.Pq0;class a extends n.CmU{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry",this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute("position",new n.qtW([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute("uv",new n.qtW([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return void 0!==t&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),null!==this.boundingBox&&this.computeBoundingBox(),null!==this.boundingSphere&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new n.LuO(t,6,1);return this.setAttribute("instanceStart",new n.eHs(i,3,0)),this.setAttribute("instanceEnd",new n.eHs(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new n.LuO(t,6,1);return this.setAttribute("instanceColorStart",new n.eHs(i,3,0)),this.setAttribute("instanceColorEnd",new n.eHs(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new n.XJ7(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){null===this.boundingBox&&(this.boundingBox=new n.NRn);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;void 0!==e&&void 0!==t&&(this.boundingBox.setFromBufferAttribute(e),o.setFromBufferAttribute(t),this.boundingBox.union(o))}computeBoundingSphere(){null===this.boundingSphere&&(this.boundingSphere=new n.iyt),null===this.boundingBox&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(void 0!==e&&void 0!==t){let i=this.boundingSphere.center;this.boundingBox.getCenter(i);let n=0;for(let o=0,a=e.count;o<a;o++)s.fromBufferAttribute(e,o),n=Math.max(n,i.distanceToSquared(s)),s.fromBufferAttribute(t,o),n=Math.max(n,i.distanceToSquared(s));this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}},35098:(e,t,i)=>{"use strict";i.d(t,{HC:()=>U,jI:()=>O});var n=i(68394);function o(){return(o=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var i=arguments[t];for(var n in i)Object.prototype.hasOwnProperty.call(i,n)&&(e[n]=i[n])}return e}).apply(this,arguments)}function s(e,t){if(null==e)return{};var i,n,o={},s=Object.keys(e);for(n=0;n<s.length;n++)t.indexOf(i=s[n])>=0||(o[i]=e[i]);return o}function a(e){var t=(0,n.useRef)(e),i=(0,n.useRef)(function(e){t.current&&t.current(e)});return t.current=e,i.current}var r,l=function(e,t,i){return void 0===t&&(t=0),void 0===i&&(i=1),e>i?i:e<t?t:e},h=function(e){return"touches"in e},c=function(e){return e&&e.ownerDocument.defaultView||self},d=function(e,t,i){var n=e.getBoundingClientRect(),o=h(t)?function(e,t){for(var i=0;i<e.length;i++)if(e[i].identifier===t)return e[i];return e[0]}(t.touches,i):t;return{left:l((o.pageX-(n.left+c(e).pageXOffset))/n.width),top:l((o.pageY-(n.top+c(e).pageYOffset))/n.height)}},u=function(e){h(e)||e.preventDefault()},p=n.memo(function(e){var t=e.onMove,i=e.onKey,r=e.onEnd,l=s(e,["onMove","onKey","onEnd"]),p=(0,n.useRef)(null),f=a(t),m=a(i),g=a(r),v=(0,n.useRef)(null),y=(0,n.useRef)(!1),_=(0,n.useMemo)(function(){var e=function(e){u(e),(h(e)?e.touches.length>0:e.buttons>0)&&p.current?f(d(p.current,e,v.current)):(i(!1),g())},t=function(){i(!1),g()};function i(i){var n=y.current,o=c(p.current),s=i?o.addEventListener:o.removeEventListener;s(n?"touchmove":"mousemove",e),s(n?"touchend":"mouseup",t)}return[function(e){var t=e.nativeEvent,n=p.current;if(n&&(u(t),(!y.current||h(t))&&n)){if(h(t)){y.current=!0;var o=t.changedTouches||[];o.length&&(v.current=o[0].identifier)}n.focus(),f(d(n,t,v.current)),i(!0)}},function(e){var t=e.which||e.keyCode;t<37||t>40||(e.preventDefault(),m({left:39===t?.05:37===t?-.05:0,top:40===t?.05:38===t?-.05:0}))},function(e){var t=e.which||e.keyCode;t>=37&&t<=40&&g()},i]},[m,f,g]),b=_[0],w=_[1],E=_[2],S=_[3];return(0,n.useEffect)(function(){return S},[S]),n.createElement("div",o({},l,{onTouchStart:b,onMouseDown:b,className:"react-colorful__interactive",ref:p,onKeyDown:w,onKeyUp:E,tabIndex:0,role:"slider"}))}),f=function(e){return e.filter(Boolean).join(" ")},m=function(e){var t=e.color,i=e.left,o=e.top,s=f(["react-colorful__pointer",e.className]);return n.createElement("div",{className:s,style:{top:100*(void 0===o?.5:o)+"%",left:100*i+"%"}},n.createElement("div",{className:"react-colorful__pointer-fill",style:{backgroundColor:t}}))},g=function(e,t,i){return void 0===t&&(t=0),void 0===i&&(i=Math.pow(10,t)),Math.round(i*e)/i},v=function(e){return"#"===e[0]&&(e=e.substring(1)),e.length<6?{r:parseInt(e[0]+e[0],16),g:parseInt(e[1]+e[1],16),b:parseInt(e[2]+e[2],16),a:4===e.length?g(parseInt(e[3]+e[3],16)/255,2):1}:{r:parseInt(e.substring(0,2),16),g:parseInt(e.substring(2,4),16),b:parseInt(e.substring(4,6),16),a:8===e.length?g(parseInt(e.substring(6,8),16)/255,2):1}},y=function(e){var t=e.s,i=e.v,n=e.a,o=(200-t)*i/100;return{h:g(e.h),s:g(o>0&&o<200?t*i/100/(o<=100?o:200-o)*100:0),l:g(o/2),a:g(n,2)}},_=function(e){var t=y(e);return"hsl("+t.h+", "+t.s+"%, "+t.l+"%)"},b=function(e){var t=e.h,i=e.s,n=e.v,o=e.a;t=t/360*6,i/=100,n/=100;var s=Math.floor(t),a=n*(1-i),r=n*(1-(t-s)*i),l=n*(1-(1-t+s)*i),h=s%6;return{r:g(255*[n,r,a,a,l,n][h]),g:g(255*[l,n,n,r,a,a][h]),b:g(255*[a,a,l,n,n,r][h]),a:g(o,2)}},w=function(e){var t=e.toString(16);return t.length<2?"0"+t:t},E=function(e){var t=e.r,i=e.g,n=e.b,o=e.a,s=o<1?w(g(255*o)):"";return"#"+w(t)+w(i)+w(n)+s},S=function(e){var t=e.r,i=e.g,n=e.b,o=e.a,s=Math.max(t,i,n),a=s-Math.min(t,i,n),r=a?s===t?(i-n)/a:s===i?2+(n-t)/a:4+(t-i)/a:0;return{h:g(60*(r<0?r+6:r)),s:g(s?a/s*100:0),v:g(s/255*100),a:o}},x=n.memo(function(e){var t=e.hue,i=e.onChange,o=e.onChangeEnd,s=f(["react-colorful__hue",e.className]);return n.createElement("div",{className:s},n.createElement(p,{onMove:function(e){i({h:360*e.left})},onKey:function(e){i({h:l(t+360*e.left,0,360)})},onEnd:o,"aria-label":"Hue","aria-valuenow":g(t),"aria-valuemax":"360","aria-valuemin":"0"},n.createElement(m,{className:"react-colorful__hue-pointer",left:t/360,color:_({h:t,s:100,v:100,a:1})})))}),P=n.memo(function(e){var t=e.hsva,i=e.onChange,o=e.onChangeEnd,s={backgroundColor:_({h:t.h,s:100,v:100,a:1})};return n.createElement("div",{className:"react-colorful__saturation",style:s},n.createElement(p,{onMove:function(e){i({s:100*e.left,v:100-100*e.top})},onKey:function(e){i({s:l(t.s+100*e.left,0,100),v:l(t.v-100*e.top,0,100)})},onEnd:o,"aria-label":"Color","aria-valuetext":"Saturation "+g(t.s)+"%, Brightness "+g(t.v)+"%"},n.createElement(m,{className:"react-colorful__saturation-pointer",top:1-t.v/100,left:t.s/100,color:_(t)})))}),L=function(e,t){if(e===t)return!0;for(var i in e)if(e[i]!==t[i])return!1;return!0},D="undefined"!=typeof window?n.useLayoutEffect:n.useEffect,T=new WeakMap,A=function(e){D(function(){var t=e.current;if("undefined"!=typeof document&&t){var n=t.getRootNode?t.getRootNode():t.ownerDocument,o=n&&("head"in n||"host"in n)?n:t.ownerDocument;if(!T.has(o)){var s="head"in o?o.head:o,a=(s.ownerDocument||document).createElement("style");a.innerHTML='.react-colorful{position:relative;display:flex;flex-direction:column;width:200px;height:200px;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;cursor:default}.react-colorful__saturation{position:relative;flex-grow:1;border-color:transparent;border-bottom:12px solid #000;border-radius:8px 8px 0 0;background-image:linear-gradient(0deg,#000,transparent),linear-gradient(90deg,#fff,hsla(0,0%,100%,0))}.react-colorful__alpha-gradient,.react-colorful__pointer-fill{content:"";position:absolute;left:0;top:0;right:0;bottom:0;pointer-events:none;border-radius:inherit}.react-colorful__alpha-gradient,.react-colorful__saturation{box-shadow:inset 0 0 0 1px rgba(0,0,0,.05)}.react-colorful__alpha,.react-colorful__hue{position:relative;height:24px}.react-colorful__hue{background:linear-gradient(90deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.react-colorful__last-control{border-radius:0 0 8px 8px}.react-colorful__interactive{position:absolute;left:0;top:0;right:0;bottom:0;border-radius:inherit;outline:none;touch-action:none}.react-colorful__pointer{position:absolute;z-index:1;box-sizing:border-box;width:28px;height:28px;transform:translate(-50%,-50%);background-color:#fff;border:2px solid #fff;border-radius:50%;box-shadow:0 2px 4px rgba(0,0,0,.2)}.react-colorful__interactive:focus .react-colorful__pointer{transform:translate(-50%,-50%) scale(1.1)}.react-colorful__alpha,.react-colorful__alpha-pointer{background-color:#fff;background-image:url(\'data:image/svg+xml;charset=utf-8,<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill-opacity=".05"><path d="M8 0h8v8H8zM0 8h8v8H0z"/></svg>\')}.react-colorful__saturation-pointer{z-index:3}.react-colorful__hue-pointer{z-index:2}';var l=r||i.nc;l&&a.setAttribute("nonce",l),T.set(o,a),s.appendChild(a)}}},[])},C=function(e){var t,i,r,l,h,c,d,u=e.className,p=e.colorModel,m=e.color,g=void 0===m?p.defaultColor:m,v=e.onChange,y=e.onChangeEnd,_=s(e,["className","colorModel","color","onChange","onChangeEnd"]),b=(0,n.useRef)(null);A(b);var w=(t=a(v),i=a(y),l=(r=(0,n.useState)(function(){return p.toHsva(g)}))[0],h=r[1],c=(0,n.useRef)({color:g,hsva:l}),d=(0,n.useRef)(!1),(0,n.useEffect)(function(){if(!p.equal(g,c.current.color)){var e=p.toHsva(g);c.current={hsva:e,color:g},h(e),d.current=!1}},[g,p]),(0,n.useEffect)(function(){var e;L(l,c.current.hsva)||p.equal(e=p.fromHsva(l),c.current.color)||(c.current={hsva:l,color:e},t(e),d.current=!0)},[l,p,t]),[l,(0,n.useCallback)(function(e){h(function(t){return Object.assign({},t,e)})},[]),(0,n.useCallback)(function(){d.current&&(d.current=!1,i(c.current.color))},[i])]),E=w[0],S=w[1],D=w[2],T=f(["react-colorful",u]);return n.createElement("div",o({},_,{ref:b,className:T}),n.createElement(P,{hsva:E,onChange:S,onChangeEnd:D}),n.createElement(x,{hue:E.h,onChange:S,onChangeEnd:D,className:"react-colorful__last-control"}))},M={defaultColor:"000",toHsva:function(e){return S(v(e))},fromHsva:function(e){return E(b({h:e.h,s:e.s,v:e.v,a:1}))},equal:function(e,t){return e.toLowerCase()===t.toLowerCase()||L(v(e),v(t))}},O=function(e){return n.createElement(C,o({},e,{colorModel:M}))},R=/^#?([0-9A-F]{3,8})$/i,k=function(e){var t=e.color,i=void 0===t?"":t,r=e.onChange,l=e.onBlur,h=e.escape,c=e.validate,d=e.format,u=e.process,p=s(e,["color","onChange","onBlur","escape","validate","format","process"]),f=(0,n.useState)(function(){return h(i)}),m=f[0],g=f[1],v=a(r),y=a(l),_=(0,n.useCallback)(function(e){var t=h(e.target.value);g(t),c(t)&&v(u?u(t):t)},[h,u,c,v]),b=(0,n.useCallback)(function(e){c(e.target.value)||g(h(i)),y(e)},[i,h,c,y]);return(0,n.useEffect)(function(){g(h(i))},[i,h]),n.createElement("input",o({},p,{value:d?d(m):m,spellCheck:"false",onChange:_,onBlur:b}))},j=function(e){return"#"+e},U=function(e){var t=e.prefixed,i=e.alpha,a=s(e,["prefixed","alpha"]),r=(0,n.useCallback)(function(e){return e.replace(/([^0-9A-F]+)/gi,"").substring(0,i?8:6)},[i]),l=(0,n.useCallback)(function(e){var t,n;return 3===(n=(t=R.exec(e))?t[1].length:0)||6===n||!!i&&4===n||!!i&&8===n},[i]);return n.createElement(k,o({},a,{escape:r,format:t?j:void 0,process:j,validate:l}))}},42036:(e,t,i)=>{"use strict";i.d(t,{N:()=>p});var n=i(25956);let o={type:"change"},s={type:"start"},a={type:"end"},r=new n.RlV,l=new n.Zcv,h=Math.cos(70*n.cj9.DEG2RAD),c=new n.Pq0,d=2*Math.PI,u={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};class p extends n.H2z{constructor(e,t=null){super(e,t),this.state=u.NONE,this.target=new n.Pq0,this.cursor=new n.Pq0,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:n.kBv.ROTATE,MIDDLE:n.kBv.DOLLY,RIGHT:n.kBv.PAN},this.touches={ONE:n.wtR.ROTATE,TWO:n.wtR.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new n.Pq0,this._lastQuaternion=new n.PTz,this._lastTargetPosition=new n.Pq0,this._quat=new n.PTz().setFromUnitVectors(e.up,new n.Pq0(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new n.YHV,this._sphericalDelta=new n.YHV,this._scale=1,this._panOffset=new n.Pq0,this._rotateStart=new n.I9Y,this._rotateEnd=new n.I9Y,this._rotateDelta=new n.I9Y,this._panStart=new n.I9Y,this._panEnd=new n.I9Y,this._panDelta=new n.I9Y,this._dollyStart=new n.I9Y,this._dollyEnd=new n.I9Y,this._dollyDelta=new n.I9Y,this._dollyDirection=new n.Pq0,this._mouse=new n.I9Y,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=m.bind(this),this._onPointerDown=f.bind(this),this._onPointerUp=g.bind(this),this._onContextMenu=S.bind(this),this._onMouseWheel=_.bind(this),this._onKeyDown=b.bind(this),this._onTouchStart=w.bind(this),this._onTouchMove=E.bind(this),this._onMouseDown=v.bind(this),this._onMouseMove=y.bind(this),this._interceptControlDown=x.bind(this),this._interceptControlUp=P.bind(this),null!==this.domElement&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,"grab"===e?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){null!==this._domElementKeyEvents&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(o),this.update(),this.state=u.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;c.copy(t).sub(this.target),c.applyQuaternion(this._quat),this._spherical.setFromVector3(c),this.autoRotate&&this.state===u.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=d:i>Math.PI&&(i-=d),s<-Math.PI?s+=d:s>Math.PI&&(s-=d),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),!0===this.enableDamping?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=e!=this._spherical.radius}if(c.setFromSpherical(this._spherical),c.applyQuaternion(this._quatInverse),t.copy(this.target).add(c),this.object.lookAt(this.target),!0===this.enableDamping?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=c.length();e=this._clampDistance(t*this._scale);let i=t-e;this.object.position.addScaledVector(this._dollyDirection,i),this.object.updateMatrixWorld(),a=!!i}else if(this.object.isOrthographicCamera){let t=new n.Pq0(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let i=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=i!==this.object.zoom;let o=new n.Pq0(this._mouse.x,this._mouse.y,0);o.unproject(this.object),this.object.position.sub(o).add(t),this.object.updateMatrixWorld(),e=c.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;null!==e&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(r.origin.copy(this.object.position),r.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(r.direction))<h?this.object.lookAt(this.target):(l.setFromNormalAndCoplanarPoint(this.object.up,this.target),r.intersectPlane(l,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,!!(a||this._lastPosition.distanceToSquared(this.object.position)>1e-6||8*(1-this._lastQuaternion.dot(this.object.quaternion))>1e-6||this._lastTargetPosition.distanceToSquared(this.target)>1e-6)&&(this.dispatchEvent(o),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0)}_getAutoRotationAngle(e){return null!==e?d/60*this.autoRotateSpeed*e:d/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(.01*e);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){c.setFromMatrixColumn(t,0),c.multiplyScalar(-e),this._panOffset.add(c)}_panUp(e,t){!0===this.screenSpacePanning?c.setFromMatrixColumn(t,1):(c.setFromMatrixColumn(t,0),c.crossVectors(this.object.up,c)),c.multiplyScalar(e),this._panOffset.add(c)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let n=this.object.position;c.copy(n).sub(this.target);let o=c.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*o/i.clientHeight,this.object.matrix),this._panUp(2*t*o/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),n=e-i.left,o=t-i.top,s=i.width,a=i.height;this._mouse.x=n/s*2-1,this._mouse.y=-(o/a*2)+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(d*this._rotateDelta.x/t.clientHeight),this._rotateUp(d*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(d*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-d*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(d*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-d*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(1===this._pointers.length)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._rotateStart.set(i,n)}}_handleTouchStartPan(e){if(1===this._pointers.length)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._panStart.set(i,n)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,n=e.pageY-t.y,o=Math.sqrt(i*i+n*n);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(1==this._pointers.length)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._rotateEnd.set(i,n)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(d*this._rotateDelta.x/t.clientHeight),this._rotateUp(d*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(1===this._pointers.length)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._panEnd.set(i,n)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,n=e.pageY-t.y,o=Math.sqrt(i*i+n*n);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let s=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(s,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return void this._pointers.splice(t,1)}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];void 0===t&&(t=new n.I9Y,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function f(e){!1!==this.enabled&&(0===this._pointers.length&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),"touch"===e.pointerType?this._onTouchStart(e):this._onMouseDown(e),"grab"===this._cursorStyle&&(this.domElement.style.cursor="grabbing")))}function m(e){!1!==this.enabled&&("touch"===e.pointerType?this._onTouchMove(e):this._onMouseMove(e))}function g(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(a),this.state=u.NONE,"grab"===this._cursorStyle&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],i=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:i.x,pageY:i.y})}}function v(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case n.kBv.DOLLY:if(!1===this.enableZoom)return;this._handleMouseDownDolly(e),this.state=u.DOLLY;break;case n.kBv.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(!1===this.enablePan)return;this._handleMouseDownPan(e),this.state=u.PAN}else{if(!1===this.enableRotate)return;this._handleMouseDownRotate(e),this.state=u.ROTATE}break;case n.kBv.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(!1===this.enableRotate)return;this._handleMouseDownRotate(e),this.state=u.ROTATE}else{if(!1===this.enablePan)return;this._handleMouseDownPan(e),this.state=u.PAN}break;default:this.state=u.NONE}this.state!==u.NONE&&this.dispatchEvent(s)}function y(e){switch(this.state){case u.ROTATE:if(!1===this.enableRotate)return;this._handleMouseMoveRotate(e);break;case u.DOLLY:if(!1===this.enableZoom)return;this._handleMouseMoveDolly(e);break;case u.PAN:if(!1===this.enablePan)return;this._handleMouseMovePan(e)}}function _(e){!1!==this.enabled&&!1!==this.enableZoom&&this.state===u.NONE&&(e.preventDefault(),this.dispatchEvent(s),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(a))}function b(e){!1!==this.enabled&&this._handleKeyDown(e)}function w(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case n.wtR.ROTATE:if(!1===this.enableRotate)return;this._handleTouchStartRotate(e),this.state=u.TOUCH_ROTATE;break;case n.wtR.PAN:if(!1===this.enablePan)return;this._handleTouchStartPan(e),this.state=u.TOUCH_PAN;break;default:this.state=u.NONE}break;case 2:switch(this.touches.TWO){case n.wtR.DOLLY_PAN:if(!1===this.enableZoom&&!1===this.enablePan)return;this._handleTouchStartDollyPan(e),this.state=u.TOUCH_DOLLY_PAN;break;case n.wtR.DOLLY_ROTATE:if(!1===this.enableZoom&&!1===this.enableRotate)return;this._handleTouchStartDollyRotate(e),this.state=u.TOUCH_DOLLY_ROTATE;break;default:this.state=u.NONE}break;default:this.state=u.NONE}this.state!==u.NONE&&this.dispatchEvent(s)}function E(e){switch(this._trackPointer(e),this.state){case u.TOUCH_ROTATE:if(!1===this.enableRotate)return;this._handleTouchMoveRotate(e),this.update();break;case u.TOUCH_PAN:if(!1===this.enablePan)return;this._handleTouchMovePan(e),this.update();break;case u.TOUCH_DOLLY_PAN:if(!1===this.enableZoom&&!1===this.enablePan)return;this._handleTouchMoveDollyPan(e),this.update();break;case u.TOUCH_DOLLY_ROTATE:if(!1===this.enableZoom&&!1===this.enableRotate)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=u.NONE}}function S(e){!1!==this.enabled&&e.preventDefault()}function x(e){"Control"===e.key&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function P(e){"Control"===e.key&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}},53208:(e,t,i)=>{"use strict";i.d(t,{A:()=>n});let n=(0,i(78442).A)("shield-check",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]])},62991:(e,t,i)=>{"use strict";let n,o;i.d(t,{b:()=>E});var s=i(25956),a=i(30179),r=i(71132);let l=new s.IUQ,h=new s.Pq0,c=new s.Pq0,d=new s.IUQ,u=new s.IUQ,p=new s.IUQ,f=new s.Pq0,m=new s.kn4,g=new s.cZY,v=new s.Pq0,y=new s.NRn,_=new s.iyt,b=new s.IUQ;function w(e,t,i){return b.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),b.multiplyScalar(1/b.w),b.x=o/i.width,b.y=o/i.height,b.applyMatrix4(e.projectionMatrixInverse),b.multiplyScalar(1/b.w),Math.abs(Math.max(b.x,b.y))}class E extends s.eaF{constructor(e=new a.n,t=new r.G({color:0xffffff*Math.random()})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,n=new Float32Array(2*t.count);for(let e=0,o=0,s=t.count;e<s;e++,o+=2)h.fromBufferAttribute(t,e),c.fromBufferAttribute(i,e),n[o]=0===o?0:n[o-1],n[o+1]=n[o]+h.distanceTo(c);let o=new s.LuO(n,2,1);return e.setAttribute("instanceDistanceStart",new s.eHs(o,1,0)),e.setAttribute("instanceDistanceEnd",new s.eHs(o,1,1)),this}raycast(e,t){let i,a,r=this.material.worldUnits,l=e.camera;null!==l||r||console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let h=void 0!==e.params.Line2&&e.params.Line2.threshold||0;n=e.ray;let c=this.matrixWorld,b=this.geometry,E=this.material;if(o=E.linewidth+h,null===b.boundingSphere&&b.computeBoundingSphere(),_.copy(b.boundingSphere).applyMatrix4(c),r)i=.5*o;else{let e=Math.max(l.near,_.distanceToPoint(n.origin));i=w(l,e,E.resolution)}if(_.radius+=i,!1!==n.intersectsSphere(_)){if(null===b.boundingBox&&b.computeBoundingBox(),y.copy(b.boundingBox).applyMatrix4(c),r)a=.5*o;else{let e=Math.max(l.near,y.distanceToPoint(n.origin));a=w(l,e,E.resolution)}y.expandByScalar(a),!1!==n.intersectsBox(y)&&(r?function(e,t){let i=e.matrixWorld,a=e.geometry,r=a.attributes.instanceStart,l=a.attributes.instanceEnd,h=Math.min(a.instanceCount,r.count);for(let a=0;a<h;a++){g.start.fromBufferAttribute(r,a),g.end.fromBufferAttribute(l,a),g.applyMatrix4(i);let h=new s.Pq0,c=new s.Pq0;n.distanceSqToSegment(g.start,g.end,c,h),c.distanceTo(h)<.5*o&&t.push({point:c,pointOnLine:h,distance:n.origin.distanceTo(c),object:e,face:null,faceIndex:a,uv:null,uv1:null})}}(this,t):function(e,t,i){let a=t.projectionMatrix,r=e.material.resolution,l=e.matrixWorld,h=e.geometry,c=h.attributes.instanceStart,y=h.attributes.instanceEnd,_=Math.min(h.instanceCount,c.count),b=-t.near;n.at(1,p),p.w=1,p.applyMatrix4(t.matrixWorldInverse),p.applyMatrix4(a),p.multiplyScalar(1/p.w),p.x*=r.x/2,p.y*=r.y/2,p.z=0,f.copy(p),m.multiplyMatrices(t.matrixWorldInverse,l);for(let t=0;t<_;t++){if(d.fromBufferAttribute(c,t),u.fromBufferAttribute(y,t),d.w=1,u.w=1,d.applyMatrix4(m),u.applyMatrix4(m),d.z>b&&u.z>b)continue;if(d.z>b){let e=d.z-u.z,t=(d.z-b)/e;d.lerp(u,t)}else if(u.z>b){let e=u.z-d.z,t=(u.z-b)/e;u.lerp(d,t)}d.applyMatrix4(a),u.applyMatrix4(a),d.multiplyScalar(1/d.w),u.multiplyScalar(1/u.w),d.x*=r.x/2,d.y*=r.y/2,u.x*=r.x/2,u.y*=r.y/2,g.start.copy(d),g.start.z=0,g.end.copy(u),g.end.z=0;let h=g.closestPointToPointParameter(f,!0);g.at(h,v);let p=s.cj9.lerp(d.z,u.z,h),_=p>=-1&&p<=1,w=f.distanceTo(v)<.5*o;if(_&&w){g.start.fromBufferAttribute(c,t),g.end.fromBufferAttribute(y,t),g.start.applyMatrix4(l),g.end.applyMatrix4(l);let o=new s.Pq0,a=new s.Pq0;n.distanceSqToSegment(g.start,g.end,a,o),i.push({point:a,pointOnLine:o,distance:n.origin.distanceTo(a),object:e,face:null,faceIndex:t,uv:null,uv1:null})}}}(this,l,t))}}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(l),this.material.uniforms.resolution.value.set(l.z,l.w))}}},67739:(e,t,i)=>{"use strict";i.d(t,{A:()=>n});let n=(0,i(78442).A)("triangle-alert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]])},71132:(e,t,i)=>{"use strict";i.d(t,{G:()=>s});var n=i(16955),o=i(25956);n.fCn.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new o.I9Y(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}},n.zkh.line={uniforms:o.LlO.merge([n.fCn.common,n.fCn.fog,n.fCn.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};class s extends o.BKk{constructor(e){super({type:"LineMaterial",uniforms:o.LlO.clone(n.zkh.line.uniforms),vertexShader:n.zkh.line.vertexShader,fragmentShader:n.zkh.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){!0===e!==this.worldUnits&&(this.needsUpdate=!0),!0===e?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){!0===e!==this.dashed&&(this.needsUpdate=!0),!0===e?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(!0===e!==this.alphaToCoverage&&(this.needsUpdate=!0),!0===e?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}},71268:(e,t,i)=>{"use strict";function n(e,t,i){if(t.has(e))throw TypeError("Cannot initialize the same private elements twice on an object");t.set(e,i)}i.d(t,{_:()=>n})},78442:(e,t,i)=>{"use strict";i.d(t,{A:()=>l});var n=i(68394);let o=e=>{let t=e.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,t,i)=>i?i.toUpperCase():t.toLowerCase());return t.charAt(0).toUpperCase()+t.slice(1)},s=function(){for(var e=arguments.length,t=Array(e),i=0;i<e;i++)t[i]=arguments[i];return t.filter((e,t,i)=>!!e&&""!==e.trim()&&i.indexOf(e)===t).join(" ").trim()};var a={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};let r=(0,n.forwardRef)((e,t)=>{let{color:i="currentColor",size:o=24,strokeWidth:r=2,absoluteStrokeWidth:l,className:h="",children:c,iconNode:d,...u}=e;return(0,n.createElement)("svg",{ref:t,...a,width:o,height:o,stroke:i,strokeWidth:l?24*Number(r)/Number(o):r,className:s("lucide",h),...!c&&!(e=>{for(let t in e)if(t.startsWith("aria-")||"role"===t||"title"===t)return!0})(u)&&{"aria-hidden":"true"},...u},[...d.map(e=>{let[t,i]=e;return(0,n.createElement)(t,i)}),...Array.isArray(c)?c:[c]])}),l=(e,t)=>{let i=(0,n.forwardRef)((i,a)=>{let{className:l,...h}=i;return(0,n.createElement)(r,{ref:a,iconNode:t,className:s("lucide-".concat(o(e).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()),"lucide-".concat(e),l),...h})});return i.displayName=o(e),i}},82941:(e,t,i)=>{"use strict";function n(e,t,i){if(!t.has(e))throw TypeError("attempted to "+i+" private field on non-instance");return t.get(e)}i.d(t,{_:()=>n})},92822:(e,t,i)=>{"use strict";i.d(t,{_:()=>o});var n=i(82941);function o(e,t){var i=(0,n._)(e,t,"get");return i.get?i.get.call(e):i.value}},95049:(e,t,i)=>{"use strict";i.d(t,{_:()=>o});var n=i(82941);function o(e,t,i){var o=(0,n._)(e,t,"set");if(o.set)o.set.call(e,i);else{if(!o.writable)throw TypeError("attempted to set read only private field");o.value=i}return i}},97353:(e,t,i)=>{"use strict";i.d(t,{LO:()=>c,je:()=>d,zQ:()=>l});var n=i(25956),o=i(71869);parseInt(n.sPf);let s={Mesh:n.eaF.prototype.raycast,Line:n.N1A.prototype.raycast,LineSegments:n.DXC.prototype.raycast,LineLoop:n.FCc.prototype.raycast,Points:n.ONl.prototype.raycast,BatchedMesh:n.$Ed.prototype.raycast},a=new n.eaF,r=[];function l(e,t){if(this.isBatchedMesh)h.call(this,e,t);else{let{geometry:i}=this;if(i.boundsTree)i.boundsTree.raycastObject3D(this,e,t);else{let i;if(this instanceof n.eaF)i=s.Mesh;else if(this instanceof n.DXC)i=s.LineSegments;else if(this instanceof n.FCc)i=s.LineLoop;else if(this instanceof n.N1A)i=s.Line;else if(this instanceof n.ONl)i=s.Points;else throw Error("BVH: Fallback raycast function not found.");i.call(this,e,t)}}}function h(e,t){if(this.boundsTrees){let i=this.boundsTrees,o=this._drawInfo||this._instanceInfo,s=this._drawRanges||this._geometryInfo,l=this.matrixWorld;a.material=this.material,a.geometry=this.geometry;let h=a.geometry.boundsTree,c=a.geometry.drawRange;null===a.geometry.boundingSphere&&(a.geometry.boundingSphere=new n.iyt);for(let n=0,h=o.length;n<h;n++){if(!this.getVisibleAt(n))continue;let h=o[n].geometryIndex;if(a.geometry.boundsTree=i[h],this.getMatrixAt(n,a.matrixWorld).premultiply(l),!a.geometry.boundsTree){this.getBoundingBoxAt(h,a.geometry.boundingBox),this.getBoundingSphereAt(h,a.geometry.boundingSphere);let e=s[h];a.geometry.setDrawRange(e.start,e.count)}a.raycast(e,r);for(let e=0,i=r.length;e<i;e++){let i=r[e];i.object=this,i.batchId=n,t.push(i)}r.length=0}a.geometry.boundsTree=h,a.geometry.drawRange=c,a.material=null,a.geometry=null}else s.BatchedMesh.call(this,e,t)}function c(e={}){let{type:t=o.G}=e;return this.boundsTree=new t(this,e),this.boundsTree}function d(){this.boundsTree=null}},99408:function(e,t,i){var n,o;!function(s,a){"use strict";void 0===(o="function"==typeof(n=a)?n.call(t,i,t,e):n)||(e.exports=o)}(0,function(){"use strict";var e=function(){},t="undefined",i=typeof window!==t&&typeof window.navigator!==t&&/Trident\/|MSIE /.test(window.navigator.userAgent),n=["trace","debug","info","warn","error"],o={},s=null;function a(e,t){var i=e[t];if("function"==typeof i.bind)return i.bind(e);try{return Function.prototype.bind.call(i,e)}catch(t){return function(){return Function.prototype.apply.apply(i,[e,arguments])}}}function r(){console.log&&(console.log.apply?console.log.apply(console,arguments):Function.prototype.apply.apply(console.log,[console,arguments])),console.trace&&console.trace()}function l(){for(var i=this.getLevel(),o=0;o<n.length;o++){var s=n[o];this[s]=o<i?e:this.methodFactory(s,i,this.name)}if(this.log=this.debug,typeof console===t&&i<this.levels.SILENT)return"No console available for logging"}function h(e){return function(){typeof console!==t&&(l.call(this),this[e].apply(this,arguments))}}function c(n,o,s){var l;return"debug"===(l=n)&&(l="log"),typeof console!==t&&("trace"===l&&i?r:void 0!==console[l]?a(console,l):void 0!==console.log?a(console,"log"):e)||h.apply(this,arguments)}function d(e,i){var a,r,h,d=this,u="loglevel";function p(){var e;if(typeof window!==t&&u){try{e=window.localStorage[u]}catch(e){}if(typeof e===t)try{var i=window.document.cookie,n=encodeURIComponent(u),o=i.indexOf(n+"=");-1!==o&&(e=/^([^;]+)/.exec(i.slice(o+n.length+1))[1])}catch(e){}return void 0===d.levels[e]&&(e=void 0),e}}function f(e){var t=e;if("string"==typeof t&&void 0!==d.levels[t.toUpperCase()]&&(t=d.levels[t.toUpperCase()]),"number"==typeof t&&t>=0&&t<=d.levels.SILENT)return t;throw TypeError("log.setLevel() called with invalid level: "+e)}"string"==typeof e?u+=":"+e:"symbol"==typeof e&&(u=void 0),d.name=e,d.levels={TRACE:0,DEBUG:1,INFO:2,WARN:3,ERROR:4,SILENT:5},d.methodFactory=i||c,d.getLevel=function(){return null!=h?h:null!=r?r:a},d.setLevel=function(e,i){return h=f(e),!1!==i&&function(e){var i=(n[e]||"silent").toUpperCase();if(typeof window!==t&&u){try{window.localStorage[u]=i;return}catch(e){}try{window.document.cookie=encodeURIComponent(u)+"="+i+";"}catch(e){}}}(h),l.call(d)},d.setDefaultLevel=function(e){r=f(e),p()||d.setLevel(e,!1)},d.resetLevel=function(){if(h=null,typeof window!==t&&u){try{window.localStorage.removeItem(u)}catch(e){}try{window.document.cookie=encodeURIComponent(u)+"=; expires=Thu, 01 Jan 1970 00:00:00 UTC"}catch(e){}}l.call(d)},d.enableAll=function(e){d.setLevel(d.levels.TRACE,e)},d.disableAll=function(e){d.setLevel(d.levels.SILENT,e)},d.rebuild=function(){if(s!==d&&(a=f(s.getLevel())),l.call(d),s===d)for(var e in o)o[e].rebuild()},a=f(s?s.getLevel():"WARN");var m=p();null!=m&&(h=f(m)),l.call(d)}(s=new d).getLogger=function(e){if("symbol"!=typeof e&&"string"!=typeof e||""===e)throw TypeError("You must supply a name when creating a logger.");var t=o[e];return t||(t=o[e]=new d(e,s.methodFactory)),t};var u=typeof window!==t?window.log:void 0;return s.noConflict=function(){return typeof window!==t&&window.log===s&&(window.log=u),s},s.getLoggers=function(){return o},s.default=s,s})}}]);