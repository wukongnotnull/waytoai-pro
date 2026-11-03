/*! Public component previews; source commits and complete licenses: /motion-prompt/components/sources.json and /motion-prompt/components/licenses/. */
(()=>{var pg=Object.create;var ed=Object.defineProperty;var mg=Object.getOwnPropertyDescriptor;var hg=Object.getOwnPropertyNames;var gg=Object.getPrototypeOf,vg=Object.prototype.hasOwnProperty;var Zt=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(a){throw t=0,a}};var bg=(e,t,a,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of hg(t))!vg.call(e,n)&&n!==a&&ed(e,n,{get:()=>t[n],enumerable:!(i=mg(t,n))||i.enumerable});return e};var j=(e,t,a)=>(a=e!=null?pg(gg(e)):{},bg(t||!e||!e.__esModule?ed(a,"default",{value:e,enumerable:!0}):a,e));var pd=Zt(V=>{"use strict";var qc=Symbol.for("react.transitional.element"),yg=Symbol.for("react.portal"),xg=Symbol.for("react.fragment"),_g=Symbol.for("react.strict_mode"),wg=Symbol.for("react.profiler"),Sg=Symbol.for("react.consumer"),Tg=Symbol.for("react.context"),Ng=Symbol.for("react.forward_ref"),Eg=Symbol.for("react.suspense"),zg=Symbol.for("react.memo"),ld=Symbol.for("react.lazy"),Ag=Symbol.for("react.activity"),Cg=Symbol.for("react.view_transition"),td=Symbol.iterator;function Mg(e){return e===null||typeof e!="object"?null:(e=td&&e[td]||e["@@iterator"],typeof e=="function"?e:null)}var ud={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},cd=Object.assign,od={};function Li(e,t,a){this.props=e,this.context=t,this.refs=od,this.updater=a||ud}Li.prototype.isReactComponent={};Li.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Li.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function rd(){}rd.prototype=Li.prototype;function Yc(e,t,a){this.props=e,this.context=t,this.refs=od,this.updater=a||ud}var Gc=Yc.prototype=new rd;Gc.constructor=Yc;cd(Gc,Li.prototype);Gc.isPureReactComponent=!0;var ad=Array.isArray;function Lc(){}var re={H:null,A:null,T:null,S:null},sd=Object.prototype.hasOwnProperty;function jc(e,t,a){var i=a.ref;return{$$typeof:qc,type:e,key:t,ref:i!==void 0?i:null,props:a}}function Og(e,t){return jc(e.type,t,e.props)}function Qc(e){return typeof e=="object"&&e!==null&&e.$$typeof===qc}function Dg(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(a){return t[a]})}var id=/\/+/g;function Vc(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Dg(""+e.key):t.toString(36)}function kg(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Lc,Lc):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Vi(e,t,a,i,n){var l=typeof e;(l==="undefined"||l==="boolean")&&(e=null);var u=!1;if(e===null)u=!0;else switch(l){case"bigint":case"string":case"number":u=!0;break;case"object":switch(e.$$typeof){case qc:case yg:u=!0;break;case ld:return u=e._init,Vi(u(e._payload),t,a,i,n)}}if(u)return n=n(e),u=i===""?"."+Vc(e,0):i,ad(n)?(a="",u!=null&&(a=u.replace(id,"$&/")+"/"),Vi(n,t,a,"",function(s){return s})):n!=null&&(Qc(n)&&(n=Og(n,a+(n.key==null||e&&e.key===n.key?"":(""+n.key).replace(id,"$&/")+"/")+u)),t.push(n)),1;u=0;var c=i===""?".":i+":";if(ad(e))for(var o=0;o<e.length;o++)i=e[o],l=c+Vc(i,o),u+=Vi(i,t,a,l,n);else if(o=Mg(e),typeof o=="function")for(e=o.call(e),o=0;!(i=e.next()).done;)i=i.value,l=c+Vc(i,o++),u+=Vi(i,t,a,l,n);else if(l==="object"){if(typeof e.then=="function")return Vi(kg(e),t,a,i,n);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return u}function Kl(e,t,a){if(e==null)return e;var i=[],n=0;return Vi(e,i,"","",function(l){return t.call(a,l,n++)}),i}function Rg(e){if(e._status===-1){var t=e._result,a=t();a.then(function(i){(e._status===0||e._status===-1)&&(e._status=1,e._result=i,a.status===void 0&&(a.status="fulfilled",a.value=i))},function(i){(e._status===0||e._status===-1)&&(e._status=2,e._result=i,a.status===void 0&&(a.status="rejected",a.reason=i))}),e._status===-1&&(e._status=0,e._result=a)}if(e._status===1)return e._result.default;throw e._result}var nd=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function dd(e){var t=re.T,a={};a.types=t!==null?t.types:null,re.T=a;try{var i=e(),n=re.S;n!==null&&n(a,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(Lc,nd)}catch(l){nd(l)}finally{t!==null&&a.types!==null&&(t.types=a.types),re.T=t}}function fd(e){var t=re.T;if(t!==null){var a=t.types;a===null?t.types=[e]:a.indexOf(e)===-1&&a.push(e)}else dd(fd.bind(null,e))}var Ug={map:Kl,forEach:function(e,t,a){Kl(e,function(){t.apply(this,arguments)},a)},count:function(e){var t=0;return Kl(e,function(){t++}),t},toArray:function(e){return Kl(e,function(t){return t})||[]},only:function(e){if(!Qc(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};V.Activity=Ag;V.Children=Ug;V.Component=Li;V.Fragment=xg;V.Profiler=wg;V.PureComponent=Yc;V.StrictMode=_g;V.Suspense=Eg;V.ViewTransition=Cg;V.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=re;V.__COMPILER_RUNTIME={__proto__:null,c:function(e){return re.H.useMemoCache(e)}};V.addTransitionType=fd;V.cache=function(e){return function(){return e.apply(null,arguments)}};V.cacheSignal=function(){return null};V.cloneElement=function(e,t,a){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=cd({},e.props),n=e.key;if(t!=null)for(l in t.key!==void 0&&(n=""+t.key),t)!sd.call(t,l)||l==="key"||l==="__self"||l==="__source"||l==="ref"&&t.ref===void 0||(i[l]=t[l]);var l=arguments.length-2;if(l===1)i.children=a;else if(1<l){for(var u=Array(l),c=0;c<l;c++)u[c]=arguments[c+2];i.children=u}return jc(e.type,n,i)};V.createContext=function(e){return e={$$typeof:Tg,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:Sg,_context:e},e};V.createElement=function(e,t,a){var i,n={},l=null;if(t!=null)for(i in t.key!==void 0&&(l=""+t.key),t)sd.call(t,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(n[i]=t[i]);var u=arguments.length-2;if(u===1)n.children=a;else if(1<u){for(var c=Array(u),o=0;o<u;o++)c[o]=arguments[o+2];n.children=c}if(e&&e.defaultProps)for(i in u=e.defaultProps,u)n[i]===void 0&&(n[i]=u[i]);return jc(e,l,n)};V.createRef=function(){return{current:null}};V.forwardRef=function(e){return{$$typeof:Ng,render:e}};V.isValidElement=Qc;V.lazy=function(e){return{$$typeof:ld,_payload:{_status:-1,_result:e},_init:Rg}};V.memo=function(e,t){return{$$typeof:zg,type:e,compare:t===void 0?null:t}};V.startTransition=dd;V.unstable_useCacheRefresh=function(){return re.H.useCacheRefresh()};V.use=function(e){return re.H.use(e)};V.useActionState=function(e,t,a){return re.H.useActionState(e,t,a)};V.useCallback=function(e,t){return re.H.useCallback(e,t)};V.useContext=function(e){return re.H.useContext(e)};V.useDebugValue=function(){};V.useDeferredValue=function(e,t){return re.H.useDeferredValue(e,t)};V.useEffect=function(e,t){return re.H.useEffect(e,t)};V.useEffectEvent=function(e){return re.H.useEffectEvent(e)};V.useId=function(){return re.H.useId()};V.useImperativeHandle=function(e,t,a){return re.H.useImperativeHandle(e,t,a)};V.useInsertionEffect=function(e,t){return re.H.useInsertionEffect(e,t)};V.useLayoutEffect=function(e,t){return re.H.useLayoutEffect(e,t)};V.useMemo=function(e,t){return re.H.useMemo(e,t)};V.useOptimistic=function(e,t){return re.H.useOptimistic(e,t)};V.useReducer=function(e,t,a){return re.H.useReducer(e,t,a)};V.useRef=function(e){return re.H.useRef(e)};V.useState=function(e){return re.H.useState(e)};V.useSyncExternalStore=function(e,t,a){return re.H.useSyncExternalStore(e,t,a)};V.useTransition=function(){return re.H.useTransition()};V.version="19.3.1"});var ke=Zt((rx,md)=>{"use strict";md.exports=pd()});var Td=Zt(he=>{"use strict";function Jc(e,t){var a=e.length;e.push(t);e:for(;0<a;){var i=a-1>>>1,n=e[i];if(0<Jl(n,t))e[i]=t,e[a]=n,a=i;else break e}}function Kt(e){return e.length===0?null:e[0]}function Fl(e){if(e.length===0)return null;var t=e[0],a=e.pop();if(a!==t){e[0]=a;e:for(var i=0,n=e.length,l=n>>>1;i<l;){var u=2*(i+1)-1,c=e[u],o=u+1,s=e[o];if(0>Jl(c,a))o<n&&0>Jl(s,c)?(e[i]=s,e[o]=a,i=o):(e[i]=c,e[u]=a,i=u);else if(o<n&&0>Jl(s,a))e[i]=s,e[o]=a,i=o;else break e}}return t}function Jl(e,t){var a=e.sortIndex-t.sortIndex;return a!==0?a:e.id-t.id}he.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(hd=performance,he.unstable_now=function(){return hd.now()}):(Xc=Date,gd=Xc.now(),he.unstable_now=function(){return Xc.now()-gd});var hd,Xc,gd,da=[],ka=[],Hg=1,Nt=null,Je=3,$c=!1,Yn=!1,Gn=!1,Fc=!1,yd=typeof setTimeout=="function"?setTimeout:null,xd=typeof clearTimeout=="function"?clearTimeout:null,vd=typeof setImmediate<"u"?setImmediate:null;function $l(e){for(var t=Kt(ka);t!==null;){if(t.callback===null)Fl(ka);else if(t.startTime<=e)Fl(ka),t.sortIndex=t.expirationTime,Jc(da,t);else break;t=Kt(ka)}}function Wc(e){if(Gn=!1,$l(e),!Yn)if(Kt(da)!==null)Yn=!0,Yi||(Yi=!0,qi());else{var t=Kt(ka);t!==null&&Ic(Wc,t.startTime-e)}}var Yi=!1,jn=-1,_d=5,wd=-1;function Sd(){return Fc?!0:!(he.unstable_now()-wd<_d)}function Zc(){if(Fc=!1,Yi){var e=he.unstable_now();wd=e;var t=!0;try{e:{Yn=!1,Gn&&(Gn=!1,xd(jn),jn=-1),$c=!0;var a=Je;try{t:{for($l(e),Nt=Kt(da);Nt!==null&&!(Nt.expirationTime>e&&Sd());){var i=Nt.callback;if(typeof i=="function"){Nt.callback=null,Je=Nt.priorityLevel;var n=i(Nt.expirationTime<=e);if(e=he.unstable_now(),typeof n=="function"){Nt.callback=n,$l(e),t=!0;break t}Nt===Kt(da)&&Fl(da),$l(e)}else Fl(da);Nt=Kt(da)}if(Nt!==null)t=!0;else{var l=Kt(ka);l!==null&&Ic(Wc,l.startTime-e),t=!1}}break e}finally{Nt=null,Je=a,$c=!1}t=void 0}}finally{t?qi():Yi=!1}}}var qi;typeof vd=="function"?qi=function(){vd(Zc)}:typeof MessageChannel<"u"?(Kc=new MessageChannel,bd=Kc.port2,Kc.port1.onmessage=Zc,qi=function(){bd.postMessage(null)}):qi=function(){yd(Zc,0)};var Kc,bd;function Ic(e,t){jn=yd(function(){e(he.unstable_now())},t)}he.unstable_IdlePriority=5;he.unstable_ImmediatePriority=1;he.unstable_LowPriority=4;he.unstable_NormalPriority=3;he.unstable_Profiling=null;he.unstable_UserBlockingPriority=2;he.unstable_cancelCallback=function(e){e.callback=null};he.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):_d=0<e?Math.floor(1e3/e):5};he.unstable_getCurrentPriorityLevel=function(){return Je};he.unstable_next=function(e){switch(Je){case 1:case 2:case 3:var t=3;break;default:t=Je}var a=Je;Je=t;try{return e()}finally{Je=a}};he.unstable_requestPaint=function(){Fc=!0};he.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var a=Je;Je=e;try{return t()}finally{Je=a}};he.unstable_scheduleCallback=function(e,t,a){var i=he.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?i+a:i):a=i,e){case 1:var n=-1;break;case 2:n=250;break;case 5:n=1073741823;break;case 4:n=1e4;break;default:n=5e3}return n=a+n,e={id:Hg++,callback:t,priorityLevel:e,startTime:a,expirationTime:n,sortIndex:-1},a>i?(e.sortIndex=a,Jc(ka,e),Kt(da)===null&&e===Kt(ka)&&(Gn?(xd(jn),jn=-1):Gn=!0,Ic(Wc,a-i))):(e.sortIndex=n,Jc(da,e),Yn||$c||(Yn=!0,Yi||(Yi=!0,qi()))),e};he.unstable_shouldYield=Sd;he.unstable_wrapCallback=function(e){var t=Je;return function(){var a=Je;Je=t;try{return e.apply(this,arguments)}finally{Je=a}}}});var Ed=Zt((dx,Nd)=>{"use strict";Nd.exports=Td()});var Cd=Zt($e=>{"use strict";var Bg=ke();function Ad(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ra(){}var We={d:{f:Ra,r:function(){throw Error(Ad(522))},D:Ra,C:Ra,L:Ra,m:Ra,X:Ra,S:Ra,M:Ra},p:0,findDOMNode:null},Vg=Symbol.for("react.portal"),Lg=Symbol.for("react.recoverable"),zd=Symbol.for("react.optimistic_key");function qg(e,t,a){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Vg,key:i==null?null:i===zd?zd:""+i,children:e,containerInfo:t,implementation:a}}var Qn=Bg.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Wl(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}$e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=We;$e.browser=function(e){return{$$typeof:Lg,_reason:e}};$e.createPortal=function(e,t){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(Ad(299));return qg(e,t,null,a)};$e.flushSync=function(e){var t=Qn.T,a=We.p;try{if(Qn.T=null,We.p=2,e)return e()}finally{Qn.T=t,We.p=a,We.d.f()}};$e.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,We.d.C(e,t))};$e.prefetchDNS=function(e){typeof e=="string"&&We.d.D(e)};$e.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var a=t.as,i=Wl(a,t.crossOrigin),n=typeof t.integrity=="string"?t.integrity:void 0,l=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;a==="style"?We.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:i,integrity:n,fetchPriority:l}):a==="script"&&We.d.X(e,{crossOrigin:i,integrity:n,fetchPriority:l,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};$e.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var a=Wl(t.as,t.crossOrigin);We.d.M(e,{crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&We.d.M(e)};$e.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var a=t.as,i=Wl(a,t.crossOrigin);We.d.L(e,a,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};$e.preloadModule=function(e,t){if(typeof e=="string")if(t){var a=Wl(t.as,t.crossOrigin);We.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else We.d.m(e)};$e.requestFormReset=function(e){We.d.r(e)};$e.unstable_batchedUpdates=function(e,t){return e(t)};$e.useFormState=function(e,t,a){return Qn.H.useFormState(e,t,a)};$e.useFormStatus=function(){return Qn.H.useHostTransitionStatus()};$e.version="19.3.1"});var Dd=Zt((px,Od)=>{"use strict";function Md(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Md)}catch(e){console.error(e)}}Md(),Od.exports=Cd()});var yh=Zt(Dc=>{"use strict";var Oe=Ed(),b0=ke(),Yg=Dd();function y(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function y0(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Ol(e){for(var t=e,a=t;a&&!a.alternate;)t=a,(t.flags&4098)!==0&&(e=t.return),a=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function x0(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function _0(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function kd(e){if(Ol(e)!==e)throw Error(y(188))}function Gg(e){var t=e.alternate;if(!t){if(t=Ol(e),t===null)throw Error(y(188));return t!==e?null:e}for(var a=e,i=t;;){var n=a.return;if(n===null)break;var l=n.alternate;if(l===null){if(i=n.return,i!==null){a=i;continue}break}if(n.child===l.child){for(l=n.child;l;){if(l===a)return kd(n),e;if(l===i)return kd(n),t;l=l.sibling}throw Error(y(188))}if(a.return!==i.return)a=n,i=l;else{for(var u=!1,c=n.child;c;){if(c===a){u=!0,a=n,i=l;break}if(c===i){u=!0,i=n,a=l;break}c=c.sibling}if(!u){for(c=l.child;c;){if(c===a){u=!0,a=l,i=n;break}if(c===i){u=!0,i=l,a=n;break}c=c.sibling}if(!u)throw Error(y(189))}}if(a.alternate!==i)throw Error(y(190))}if(a.tag!==3)throw Error(y(188));return a.stateNode.current===a?e:t}function w0(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=w0(e),t!==null)return t;e=e.sibling}return null}function st(e,t,a,i,n,l){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,i,n,l)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&st(e.child,t,a,i,n,l))return!0;e=e.sibling}return!1}function Di(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function Rd(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function S0(e){var t=[null,null],a=Di(e);return a===null||T0(t,e,a.child,{foundSelf:!1}),t}function T0(e,t,a,i){for(;a!==null;){if(a===t)i.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(i.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&T0(e,t,a.child,i))return!0;a=a.sibling}return!1}function Me(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(y(559))}}var Ji=null,Oo=null;function jg(e,t,a){return e===a?!0:e===t?(Ji=e,!0):!1}function Qg(e,t,a){return e===a?(Oo=e,!1):e===t?(Oo!==null&&(Ji=e),!0):!1}function Ud(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Do(e,t,a){for(var i=0,n=e;n;n=a(n))i++;n=0;for(var l=t;l;l=a(l))n++;for(;0<i-n;)e=a(e),i--;for(;0<n-i;)t=a(t),n--;for(;i--;){if(e===t||t!==null&&e===t.alternate)return e;e=a(e),t=a(t)}return null}var oe=Object.assign,Xg=Symbol.for("react.element"),Il=Symbol.for("react.transitional.element"),Wn=Symbol.for("react.portal"),$i=Symbol.for("react.fragment"),N0=Symbol.for("react.strict_mode"),ko=Symbol.for("react.profiler"),E0=Symbol.for("react.consumer"),Pt=Symbol.for("react.context"),Gr=Symbol.for("react.forward_ref"),Ro=Symbol.for("react.suspense"),Uo=Symbol.for("react.suspense_list"),jr=Symbol.for("react.memo"),Va=Symbol.for("react.lazy"),Ho=Symbol.for("react.activity"),Zg=Symbol.for("react.legacy_hidden"),Kg=Symbol.for("react.memo_cache_sentinel"),Bo=Symbol.for("react.view_transition"),Jg=Symbol.for("react.recoverable"),Hd=Symbol.iterator;function Xn(e){return e===null||typeof e!="object"?null:(e=Hd&&e[Hd]||e["@@iterator"],typeof e=="function"?e:null)}var $g=Symbol.for("react.client.reference");function Vo(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===$g?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case $i:return"Fragment";case ko:return"Profiler";case N0:return"StrictMode";case Ro:return"Suspense";case Uo:return"SuspenseList";case Ho:return"Activity";case Bo:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Wn:return"Portal";case Pt:return e.displayName||"Context";case E0:return(e._context.displayName||"Context")+".Consumer";case Gr:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case jr:return t=e.displayName||null,t!==null?t:Vo(e.type)||"Memo";case Va:t=e._payload,e=e._init;try{return Vo(e(t))}catch{}}return null}var In=Array.isArray,B=b0.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,I=Yg.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,yi={pending:!1,data:null,method:null,action:null},Lo=[],Fi=-1;function ua(e){return{current:e}}function Ge(e){0>Fi||(e.current=Lo[Fi],Lo[Fi]=null,Fi--)}function fe(e,t){Fi++,Lo[Fi]=e.current,e.current=t}var ia=ua(null),hl=ua(null),Ka=ua(null),Vu=ua(null);function Lu(e,t){switch(fe(Ka,t),fe(hl,e),fe(ia,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Wf(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Wf(t),e=Jm(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Ge(ia),fe(ia,e)}function vn(){Ge(ia),Ge(hl),Ge(Ka)}function qo(e){var t=e.memoizedState;t!==null&&(zn._currentValue=t.memoizedState,fe(Vu,e)),t=ia.current;var a=Jm(t,e.type);t!==a&&(fe(hl,e),fe(ia,a))}function qu(e){hl.current===e&&(Ge(ia),Ge(hl)),Vu.current===e&&(Ge(Vu),zn._currentValue=yi)}var Pc,Bd;function Ha(e){if(Pc===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);Pc=t&&t[1]||"",Bd=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Pc+e+Bd}var eo=!1;function to(e,t){if(!e||eo)return"";eo=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var g=function(){throw Error()};if(Object.defineProperty(g.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(g,[])}catch(x){var f=x}Reflect.construct(e,[],g)}else{try{g.call()}catch(x){f=x}g=!1;try{var h=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),g=!0,new e}finally{g&&(h!==void 0?Object.defineProperty(e.prototype,"props",h):delete e.prototype.props)}}}else{try{throw Error()}catch(x){f=x}(g=e())&&typeof g.catch=="function"&&g.catch(function(){})}}catch(x){if(x&&f&&typeof x.stack=="string")return[x.stack,f.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var n=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");n&&n.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var l=i.DetermineComponentFrameRoot(),u=l[0],c=l[1];if(u&&c){var o=u.split(`
`),s=c.split(`
`);for(n=i=0;i<o.length&&!o[i].includes("DetermineComponentFrameRoot");)i++;for(;n<s.length&&!s[n].includes("DetermineComponentFrameRoot");)n++;if(i===o.length||n===s.length)for(i=o.length-1,n=s.length-1;1<=i&&0<=n&&o[i]!==s[n];)n--;for(;1<=i&&0<=n;i--,n--)if(o[i]!==s[n]){if(i!==1||n!==1)do if(i--,n--,0>n||o[i]!==s[n]){var m=`
`+o[i].replace(" at new "," at ");return e.displayName&&m.includes("<anonymous>")&&(m=m.replace("<anonymous>",e.displayName)),m}while(1<=i&&0<=n);break}}}finally{eo=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?Ha(a):""}function Fg(e,t){switch(e.tag){case 26:case 27:case 5:return Ha(e.type);case 16:return Ha("Lazy");case 13:return e.child!==t&&t!==null?Ha("Suspense Fallback"):Ha("Suspense");case 19:return Ha("SuspenseList");case 0:case 15:return to(e.type,!1);case 11:return to(e.type.render,!1);case 1:return to(e.type,!0);case 31:return Ha("Activity");case 30:return Ha("ViewTransition");default:return""}}function Vd(e){try{var t="",a=null;do t+=Fg(e,a),a=e,e=e.return;while(e);return t}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var Yo=Object.prototype.hasOwnProperty,Qr=Oe.unstable_scheduleCallback,ao=Oe.unstable_cancelCallback,Wg=Oe.unstable_shouldYield,Ig=Oe.unstable_requestPaint,bt=Oe.unstable_now,Pg=Oe.unstable_getCurrentPriorityLevel,z0=Oe.unstable_ImmediatePriority,A0=Oe.unstable_UserBlockingPriority,Yu=Oe.unstable_NormalPriority,e1=Oe.unstable_LowPriority,C0=Oe.unstable_IdlePriority,t1=Oe.log,a1=Oe.unstable_setDisableYieldValue,Dl=null,yt=null;function Ya(e){if(typeof t1=="function"&&a1(e),yt&&typeof yt.setStrictMode=="function")try{yt.setStrictMode(Dl,e)}catch{}}var xt=Math.clz32?Math.clz32:l1,i1=Math.log,n1=Math.LN2;function l1(e){return e>>>=0,e===0?32:31-(i1(e)/n1|0)|0}var Pl=256,eu=262144,tu=4194304;function mi(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function pc(e,t,a){var i=e.pendingLanes;if(i===0)return 0;var n=0,l=e.suspendedLanes,u=e.pingedLanes;e=e.warmLanes;var c=i&134217727;return c!==0?(i=c&~l,i!==0?n=mi(i):(u&=c,u!==0?n=mi(u):a||(a=c&~e,a!==0&&(n=mi(a))))):(c=i&~l,c!==0?n=mi(c):u!==0?n=mi(u):a||(a=i&~e,a!==0&&(n=mi(a)))),n===0?0:t!==0&&t!==n&&(t&l)===0&&(l=n&-n,a=t&-t,l>=a||l===32&&(a&4194048)!==0)?t:n}function kl(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function M0(e,t){(t&8)!==0&&(t|=t&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=t;0<a;){var i=31-xt(a),n=1<<i;t|=e[i],a&=~n}return t}function u1(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function O0(){var e=tu;return tu<<=1,(tu&62914560)===0&&(tu=4194304),e}function io(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function Rl(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function c1(e,t,a,i,n,l){var u=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var c=e.entanglements,o=e.expirationTimes,s=e.hiddenUpdates;for(a=u&~a;0<a;){var m=31-xt(a),g=1<<m;c[m]=0,o[m]=-1;var f=s[m];if(f!==null)for(s[m]=null,m=0;m<f.length;m++){var h=f[m];h!==null&&(h.lane&=-536870913)}a&=~g}i!==0&&D0(e,i,0),l!==0&&n===0&&e.tag!==0&&(e.suspendedLanes|=l&~(u&~t))}function D0(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-xt(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|a&261930}function k0(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var i=31-xt(a),n=1<<i;n&t|e[i]&t&&(e[i]|=t),a&=~n}}function R0(e,t){var a=t&-t;return a=(a&42)!==0?1:Xr(a),(a&(e.suspendedLanes|t))!==0?0:a}function Xr(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Zr(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function U0(){var e=I.p;return e!==0?e:(e=window.event,e===void 0?32:gh(e.type))}function Ld(e,t){var a=I.p;try{return I.p=e,t()}finally{I.p=a}}var Ta=Math.random().toString(36).slice(2),qe="__reactFiber$"+Ta,dt="__reactProps$"+Ta,Mn="__reactContainer$"+Ta,qd="__reactEvents$"+Ta,o1="__reactListeners$"+Ta,r1="__reactHandles$"+Ta,Yd="__reactResources$"+Ta,Ul="__reactMarker$"+Ta,Gu="__reactLoad$"+Ta;function mc(e){delete e[qe],delete e[dt],delete e[o1],delete e[r1]}function vi(e){var t;if(t=e[qe])return t;for(var a=e.parentNode;a;){if(t=a[Mn]||a[qe]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=l0(e);e!==null;){if(a=e[qe])return a;e=l0(e)}return t}e=a,a=e.parentNode}return null}function On(e){if(e=e[qe]||e[Mn]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Pn(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(y(33))}function cn(e){var t=e[Yd];return t||(t=e[Yd]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function He(e){e[Ul]=!0}function H0(e){e[Gu]=void 0}var B0=new Set,V0={};function ki(e,t){bn(e,t),bn(e+"Capture",t)}function bn(e,t){for(V0[e]=t,e=0;e<t.length;e++)B0.add(t[e])}var s1=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Gd={},jd={};function d1(e){return Yo.call(jd,e)?!0:Yo.call(Gd,e)?!1:s1.test(e)?jd[e]=!0:(Gd[e]=!0,!1)}var F=!1;function Qd(){var e=F;return F=!1,e}function yu(e,t,a){if(d1(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,a)}}function au(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,a)}}function fa(e,t,a,i){if(i===null)e.removeAttribute(a);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,i)}}function mt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function L0(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function f1(e,t,a){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var n=i.get,l=i.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return n.call(this)},set:function(u){a=""+u,l.call(this,u)}}),Object.defineProperty(e,t,{enumerable:i.enumerable}),{getValue:function(){return a},setValue:function(u){a=""+u},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Go(e){if(!e._valueTracker){var t=L0(e)?"checked":"value";e._valueTracker=f1(e,t,""+e[t])}}function q0(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),i="";return e&&(i=L0(e)?e.checked?"true":"false":e.value),e=i,e!==a?(t.setValue(e),!0):!1}var p1=/[\n"\\]/g;function Mt(e){return e.replace(p1,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function jo(e,t,a,i,n,l,u,c){e.name="",u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?e.type=u:e.removeAttribute("type"),t!=null?u==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+mt(t)):e.value!==""+mt(t)&&(e.value=""+mt(t)):u!=="submit"&&u!=="reset"||e.removeAttribute("value"),t!=null?u==="number"&&e.value==t?no(e,mt(e.value)):no(e,mt(t)):a!=null?no(e,mt(a)):i!=null&&e.removeAttribute("value"),n==null&&l!=null&&(e.defaultChecked=!!l),n!=null&&(e.checked=n&&typeof n!="function"&&typeof n!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?e.name=""+mt(c):e.removeAttribute("name")}function Y0(e,t,a,i,n,l,u,c){if(l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"&&(e.type=l),t!=null||a!=null){if(!(l!=="submit"&&l!=="reset"||t!=null)){Go(e);return}a=a!=null?""+mt(a):"",t=t!=null?""+mt(t):a,c||t===e.value||(e.value=t),e.defaultValue=t}i=i??n,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=c?e.checked:!!i,e.defaultChecked=!!i,u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.name=u),Go(e)}function no(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function on(e,t,a,i){if(e=e.options,t){t={};for(var n=0;n<a.length;n++)t["$"+a[n]]=!0;for(a=0;a<e.length;a++)n=t.hasOwnProperty("$"+e[a].value),e[a].selected!==n&&(e[a].selected=n),n&&i&&(e[a].defaultSelected=!0)}else{for(a=""+mt(a),t=null,n=0;n<e.length;n++){if(e[n].value===a){e[n].selected=!0,i&&(e[n].defaultSelected=!0);return}t!==null||e[n].disabled||(t=e[n])}t!==null&&(t.selected=!0)}}function G0(e,t,a){if(t!=null&&(t=""+mt(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+mt(a):""}function j0(e,t,a,i){if(t==null){if(i!=null){if(a!=null)throw Error(y(92));if(In(i)){if(1<i.length)throw Error(y(93));i=i[0]}a=i}a==null&&(a=""),t=a}a=mt(t),e.defaultValue=a,i=e.textContent,i===a&&i!==""&&i!==null&&(e.value=i),Go(e)}function yn(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var m1=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Xd(e,t,a){var i=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,a):typeof a!="number"||a===0||m1.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function Q0(e,t,a){if(t!=null&&typeof t!="object")throw Error(y(62));if(e=e.style,a!=null){for(var i in a)!a.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="",F=!0);for(var n in t)i=t[n],t.hasOwnProperty(n)&&a[n]!==i&&(Xd(e,n,i),F=!0)}else for(var l in t)t.hasOwnProperty(l)&&Xd(e,l,t[l])}function Kr(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var h1=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),g1=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function xu(e){return g1.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ea(){}var Qo=null;function Jr(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Wi=null,rn=null;function Zd(e){var t=On(e);if(t&&(e=t.stateNode)){var a=e[dt]||null;e:switch(e=t.stateNode,t.type){case"input":if(jo(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Mt(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var i=a[t];if(i!==e&&i.form===e.form){var n=i[dt]||null;if(!n)throw Error(y(90));jo(i,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name)}}for(t=0;t<a.length;t++)i=a[t],i.form===e.form&&q0(i)}break e;case"textarea":G0(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&on(e,!!a.multiple,t,!1)}}}var lo=!1;function X0(e,t,a){if(lo)return e(t,a);lo=!0;try{var i=e(t);return i}finally{if(lo=!1,(Wi!==null||rn!==null)&&(Ac(),Wi&&(t=Wi,e=rn,rn=Wi=null,Zd(t),e)))for(t=0;t<e.length;t++)Zd(e[t])}}function gl(e,t){var a=e.stateNode;if(a===null)return null;var i=a[dt]||null;if(i===null)return null;a=i[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(y(231,t,typeof a));return a}var ba=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Xo=!1;if(ba)try{Gi={},Object.defineProperty(Gi,"passive",{get:function(){Xo=!0}}),window.addEventListener("test",Gi,Gi),window.removeEventListener("test",Gi,Gi)}catch{Xo=!1}var Gi,Ga=null,$r=null,_u=null;function Z0(){if(_u)return _u;var e,t=$r,a=t.length,i,n="value"in Ga?Ga.value:Ga.textContent,l=n.length;for(e=0;e<a&&t[e]===n[e];e++);var u=a-e;for(i=1;i<=u&&t[a-i]===n[l-i];i++);return _u=n.slice(e,1<i?1-i:void 0)}function wu(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function iu(){return!0}function Kd(){return!1}function tt(e){function t(a,i,n,l,u){this._reactName=a,this._targetInst=n,this.type=i,this.nativeEvent=l,this.target=u,this.currentTarget=null;for(var c in e)e.hasOwnProperty(c)&&(a=e[c],this[c]=a?a(l):l[c]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?iu:Kd,this.isPropagationStopped=Kd,this}return oe(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=iu)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=iu)},persist:function(){},isPersistent:iu}),t}var oi={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},hc=tt(oi),Hl=oe({},oi,{view:0,detail:0}),v1=tt(Hl),uo,co,Zn,gc=oe({},Hl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Fr,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Zn&&(Zn&&e.type==="mousemove"?(uo=e.screenX-Zn.screenX,co=e.screenY-Zn.screenY):co=uo=0,Zn=e),uo)},movementY:function(e){return"movementY"in e?e.movementY:co}}),Jd=tt(gc),b1=oe({},gc,{dataTransfer:0}),y1=tt(b1),x1=oe({},Hl,{relatedTarget:0}),oo=tt(x1),_1=oe({},oi,{animationName:0,elapsedTime:0,pseudoElement:0}),w1=tt(_1),S1=oe({},oi,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),T1=tt(S1),N1=oe({},oi,{data:0}),$d=tt(N1),E1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},z1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},A1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function C1(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=A1[e])?!!t[e]:!1}function Fr(){return C1}var M1=oe({},Hl,{key:function(e){if(e.key){var t=E1[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=wu(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?z1[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Fr,charCode:function(e){return e.type==="keypress"?wu(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?wu(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),O1=tt(M1),D1=oe({},gc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Fd=tt(D1),k1=oe({},oi,{submitter:0}),R1=tt(k1),U1=oe({},Hl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Fr}),H1=tt(U1),B1=oe({},oi,{propertyName:0,elapsedTime:0,pseudoElement:0}),V1=tt(B1),L1=oe({},gc,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),q1=tt(L1),Y1=oe({},oi,{newState:0,oldState:0,source:0}),G1=tt(Y1),j1=[9,13,27,32],Wr=ba&&"CompositionEvent"in window,al=null;ba&&"documentMode"in document&&(al=document.documentMode);var Q1=ba&&"TextEvent"in window&&!al,K0=ba&&(!Wr||al&&8<al&&11>=al),Wd=" ",Id=!1;function J0(e,t){switch(e){case"keyup":return j1.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function $0(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ii=!1;function X1(e,t){switch(e){case"compositionend":return $0(t);case"keypress":return t.which!==32?null:(Id=!0,Wd);case"textInput":return e=t.data,e===Wd&&Id?null:e;default:return null}}function Z1(e,t){if(Ii)return e==="compositionend"||!Wr&&J0(e,t)?(e=Z0(),_u=$r=Ga=null,Ii=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return K0&&t.locale!=="ko"?null:t.data;default:return null}}var K1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Pd(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!K1[e.type]:t==="textarea"}function F0(e,t,a,i){Wi?rn?rn.push(i):rn=[i]:Wi=i,t=sc(t,"onChange"),0<t.length&&(a=new hc("onChange","change",null,a,i),e.push({event:a,listeners:t}))}var il=null,vl=null;function J1(e){Xm(e,0)}function vc(e){var t=Pn(e);if(q0(t))return e}function ef(e,t){if(e==="change")return t}var W0=!1;ba&&(ba?(lu="oninput"in document,lu||(ro=document.createElement("div"),ro.setAttribute("oninput","return;"),lu=typeof ro.oninput=="function"),nu=lu):nu=!1,W0=nu&&(!document.documentMode||9<document.documentMode));var nu,lu,ro;function tf(){il&&(il.detachEvent("onpropertychange",I0),vl=il=null)}function I0(e){if(e.propertyName==="value"&&vc(vl)){var t=[];F0(t,vl,e,Jr(e)),X0(J1,t)}}function $1(e,t,a){e==="focusin"?(tf(),il=t,vl=a,il.attachEvent("onpropertychange",I0)):e==="focusout"&&tf()}function F1(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return vc(vl)}function W1(e,t){if(e==="click")return vc(t)}function I1(e,t){if(e==="input"||e==="change")return vc(t)}function P1(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var wt=typeof Object.is=="function"?Object.is:P1;function bl(e,t){if(wt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),i=Object.keys(t);if(a.length!==i.length)return!1;for(i=0;i<a.length;i++){var n=a[i];if(!Yo.call(t,n)||!wt(e[n],t[n]))return!1}return!0}function Zo(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function af(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function nf(e,t){var a=af(e);e=0;for(var i;a;){if(a.nodeType===3){if(i=e+a.textContent.length,e<=t&&i>=t)return{node:a,offset:t-e};e=i}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=af(a)}}function P0(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?P0(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function ep(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Zo(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=Zo(e.document)}return t}function Ir(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var ev=ba&&"documentMode"in document&&11>=document.documentMode,Pi=null,Ko=null,nl=null,Jo=!1;function lf(e,t,a){var i=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Jo||Pi==null||Pi!==Zo(i)||(i=Pi,"selectionStart"in i&&Ir(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),nl&&bl(nl,i)||(nl=i,i=sc(Ko,"onSelect"),0<i.length&&(t=new hc("onSelect","select",null,t,a),e.push({event:t,listeners:i}),t.target=Pi)))}function fi(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var en={animationend:fi("Animation","AnimationEnd"),animationiteration:fi("Animation","AnimationIteration"),animationstart:fi("Animation","AnimationStart"),transitionrun:fi("Transition","TransitionRun"),transitionstart:fi("Transition","TransitionStart"),transitioncancel:fi("Transition","TransitionCancel"),transitionend:fi("Transition","TransitionEnd")},so={},tp={};ba&&(tp=document.createElement("div").style,"AnimationEvent"in window||(delete en.animationend.animation,delete en.animationiteration.animation,delete en.animationstart.animation),"TransitionEvent"in window||delete en.transitionend.transition);function Ri(e){if(so[e])return so[e];if(!en[e])return e;var t=en[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in tp)return so[e]=t[a];return e}var ap=Ri("animationend"),ip=Ri("animationiteration"),np=Ri("animationstart"),tv=Ri("transitionrun"),av=Ri("transitionstart"),iv=Ri("transitioncancel"),lp=Ri("transitionend"),up=new Map,$o="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");$o.push("scrollEnd");function jt(e,t){up.set(e,t),ki(t,[e])}var nv=0;function ya(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Gt.identifierPrefix;var a=nv++;return e="_"+e+"t_"+a.toString(32)+"_",t.autoName=e}function uf(e){if(e==null||typeof e=="string")return e;var t=null,a=gn;if(a!==null)for(var i=0;i<a.length;i++){var n=e[a[i]];if(n!=null){if(n==="none")return"none";t=t==null?n:t+(" "+n)}}return t??e.default}function Na(e,t){return e=uf(e),t=uf(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var ju=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},zt=[],tn=0,Pr=0;function bc(){for(var e=tn,t=Pr=tn=0;t<e;){var a=zt[t];zt[t++]=null;var i=zt[t];zt[t++]=null;var n=zt[t];zt[t++]=null;var l=zt[t];if(zt[t++]=null,i!==null&&n!==null){var u=i.pending;u===null?n.next=n:(n.next=u.next,u.next=n),i.pending=n}l!==0&&cp(a,n,l)}}function yc(e,t,a,i){zt[tn++]=e,zt[tn++]=t,zt[tn++]=a,zt[tn++]=i,Pr|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function es(e,t,a,i){return yc(e,t,a,i),Qu(e)}function Ui(e,t){return yc(e,null,null,t),Qu(e)}function cp(e,t,a){e.lanes|=a;var i=e.alternate;i!==null&&(i.lanes|=a);for(var n=!1,l=e.return;l!==null;)l.childLanes|=a,i=l.alternate,i!==null&&(i.childLanes|=a),l.tag===22&&(e=l.stateNode,e===null||e._visibility&1||(n=!0)),e=l,l=l.return;return e.tag===3?(l=e.stateNode,n&&t!==null&&(n=31-xt(a),e=l.hiddenUpdates,i=e[n],i===null?e[n]=[t]:i.push(t),t.lane=a|536870912),l):null}function Qu(e){if(50<ml)throw ml=0,Du=null,Error(y(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var an={};function lv(e,t,a,i){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ot(e,t,a,i){return new lv(e,t,a,i)}function ts(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ga(e,t){var a=e.alternate;return a===null?(a=ot(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function op(e,t){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Su(e,t,a,i,n,l){var u=0;if(i=e,typeof i=="function")ts(i)&&(u=1);else if(typeof i=="string")u=Ob(e,a,ia.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(i){case Ho:return e=ot(31,a,t,n),e.elementType=Ho,e.lanes=l,e;case $i:return xi(a.children,n,l,t);case N0:u=8,n|=24;break;case ko:return e=ot(12,a,t,n|2),e.elementType=ko,e.lanes=l,e;case Ro:return e=ot(13,a,t,n),e.elementType=Ro,e.lanes=l,e;case Uo:return e=ot(19,a,t,n),e.elementType=Uo,e.lanes=l,e;case Zg:case Bo:return e=n|32,e=ot(30,a,t,e),e.elementType=Bo,e.lanes=l,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case Pt:u=10;break e;case E0:u=9;break e;case Gr:u=11;break e;case jr:u=14;break e;case Va:u=16,i=null;break e}u=29,a=Error(y(130,e===null?"null":typeof e,"")),i=null}return t=ot(u,a,t,n),t.elementType=e,t.type=i,t.lanes=l,t}function xi(e,t,a,i){return e=ot(7,e,i,t),e.lanes=a,e}function fo(e,t,a){return e=ot(6,e,null,t),e.lanes=a,e}function rp(e){var t=ot(18,null,null,0);return t.stateNode=e,t}function po(e,t,a){return t=ot(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var cf=new WeakMap;function Ot(e,t){if(typeof e=="object"&&e!==null){var a=cf.get(e);return a!==void 0?a:(t={value:e,source:t,stack:Vd(t)},cf.set(e,t),t)}return{value:e,source:t,stack:Vd(t)}}var nn=[],ln=0,Xu=null,yl=0,At=[],Ct=0,ii=null,ta=1,aa="";function ma(e,t){nn[ln++]=yl,nn[ln++]=Xu,Xu=e,yl=t}function sp(e,t,a){At[Ct++]=ta,At[Ct++]=aa,At[Ct++]=ii,ii=e;var i=ta;e=aa;var n=32-xt(i)-1;i&=~(1<<n),a+=1;var l=32-xt(t)+n;if(30<l){var u=n-n%5;l=(i&(1<<u)-1).toString(32),i>>=u,n-=u,ta=1<<32-xt(t)+n|a<<n|i,aa=l+e}else ta=1<<l|a<<n|i,aa=e}function xc(e){e.return!==null&&(ma(e,1),sp(e,1,0))}function as(e){for(;e===Xu;)Xu=nn[--ln],nn[ln]=null,yl=nn[--ln],nn[ln]=null;for(;e===ii;)ii=At[--Ct],At[Ct]=null,aa=At[--Ct],At[Ct]=null,ta=At[--Ct],At[Ct]=null}function dp(e,t){At[Ct++]=ta,At[Ct++]=aa,At[Ct++]=ii,ta=t.id,aa=t.overflow,ii=e}var Be=null,de=null,X=!1,Ja=null,Dt=!1,Fo=Error(y(519));function ni(e){var t=Error(y(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw xl(Ot(t,e)),Fo}function of(e){var t=e.stateNode,a=e.type,i=e.memoizedProps;switch(t[qe]=e,t[dt]=i,a){case"dialog":K("cancel",t),K("close",t);break;case"iframe":case"object":case"embed":K("load",t);break;case"video":case"audio":for(a=0;a<Tl.length;a++)K(Tl[a],t);break;case"source":K("error",t);break;case"img":case"image":case"link":K("error",t),K("load",t);break;case"details":K("toggle",t);break;case"input":K("invalid",t),Y0(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":K("invalid",t);break;case"textarea":K("invalid",t),j0(t,i.value,i.defaultValue,i.children)}a=i.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||i.suppressHydrationWarning===!0||Km(t.textContent,a)?(i.popover!=null&&(K("beforetoggle",t),K("toggle",t)),i.onScroll!=null&&K("scroll",t),i.onScrollEnd!=null&&K("scrollend",t),i.onClick!=null&&(t.onclick=ea),t=!0):t=!1,t||ni(e,!0)}function Zu(e){for(Be=e.return;Be;)switch(Be.tag){case 5:case 31:case 13:Dt=!1;return;case 27:case 3:Dt=!0;return;default:Be=Be.return}}function ji(e){if(e!==Be)return!1;if(!X)return Zu(e),X=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Rr(e.type,e.memoizedProps)),a=!a),a&&de&&ni(e),Zu(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(y(317));de=n0(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(y(317));de=n0(e)}else t===27?(t=de,ri(e.type)?(e=Vr,Vr=null,de=e):de=t):de=Be?kt(e.stateNode.nextSibling):null;return!0}function Ti(){de=Be=null,X=!1}function mo(){var e=Ja;return e!==null&&(ut===null?ut=e:ut.push.apply(ut,e),Ja=null),e}function xl(e){Ja===null?Ja=[e]:Ja.push(e)}var Wo=ua(null),Hi=null,ha=null;function ja(e,t,a){fe(Wo,t._currentValue),t._currentValue=a}function va(e){e._currentValue=Wo.current,Ge(Wo)}function Tu(e,t,a){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===a)break;e=e.return}}function Io(e,t,a,i){var n=e.child;for(n!==null&&(n.return=e);n!==null;){var l=n.dependencies;if(l!==null){var u=n.child;l=l.firstContext;e:for(;l!==null;){var c=l;l=n;for(var o=0;o<t.length;o++)if(c.context===t[o]){l.lanes|=a,c=l.alternate,c!==null&&(c.lanes|=a),Tu(l.return,a,e),i||(u=null);break e}l=c.next}}else if(n.tag===18){if(u=n.return,u===null)throw Error(y(341));u.lanes|=a,l=u.alternate,l!==null&&(l.lanes|=a),Tu(u,a,e),u=null}else n.tag===13&&n.memoizedState!==null&&n.memoizedState.dehydrated===null?(n.lanes|=a,u=n.alternate,u!==null&&(u.lanes|=a),Tu(n.return,a,e),u=n.child,u=u!==null?u.sibling:null):u=n.child;if(u!==null)u.return=n;else for(u=n;u!==null;){if(u===e){u=null;break}if(n=u.sibling,n!==null){n.return=u.return,u=n;break}u=u.return}n=u}}function Ni(e,t,a,i){e=null;for(var n=t,l=!1;n!==null;){if(!l){if((n.flags&524288)!==0)l=!0;else if((n.flags&262144)!==0)break}if(n.tag===10){var u=n.alternate;if(u===null)throw Error(y(387));if(u=u.memoizedProps,u!==null){var c=n.type;wt(n.pendingProps.value,u.value)||(e!==null?e.push(c):e=[c])}}else if(n===Vu.current){if(u=n.alternate,u===null)throw Error(y(387));u.memoizedState.memoizedState!==n.memoizedState.memoizedState&&(e!==null?e.push(zn):e=[zn])}n=n.return}return e!==null&&Io(t,e,a,i),t.flags|=262144,e!==null}function Ku(e){for(e=e.firstContext;e!==null;){if(!wt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ei(e){Hi=e,ha=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ye(e){return fp(Hi,e)}function uu(e,t){return Hi===null&&Ei(e),fp(e,t)}function fp(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},ha===null){if(e===null)throw Error(y(308));ha=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else ha=ha.next=t;return a}var uv=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},cv=Oe.unstable_scheduleCallback,ov=Oe.unstable_NormalPriority,Ee={$$typeof:Pt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function is(){return{controller:new uv,data:new Map,refCount:0}}function Bl(e){e.refCount--,e.refCount===0&&cv(ov,function(){e.controller.abort()})}function rf(e,t){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<t.length;e++){var i=t[e];a.indexOf(i)===-1&&a.push(i)}}}var el=null;function rv(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var ll=null,Po=0,zi=0,sn=null;function sv(e,t){if(ll===null){var a=ll=[];Po=0,zi=Os(),sn={status:"pending",value:void 0,then:function(i){a.push(i)}}}return Po++,t.then(sf,sf),t}function sf(){if(--Po===0&&(el=null,ll!==null)){sn!==null&&(sn.status="fulfilled");var e=ll;ll=null,zi=0,sn=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function dv(e,t){var a=[],i={status:"pending",value:null,reason:null,then:function(n){a.push(n)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var n=0;n<a.length;n++)(0,a[n])(t)},function(n){for(i.status="rejected",i.reason=n,n=0;n<a.length;n++)(0,a[n])(void 0)}),i}var df=B.S;B.S=function(e,t){if(Mm=bt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&sv(e,t),el!==null)for(var a=Tn;a!==null;)rf(a,el),a=a.next;if(a=e.types,a!==null){for(var i=Tn;i!==null;)rf(i,a),i=i.next;if(zi!==0){i=el,i===null&&(i=el=[]);for(var n=0;n<a.length;n++){var l=a[n];i.indexOf(l)===-1&&i.push(l)}}}df!==null&&df(e,t)};var _i=ua(null);function ns(){var e=_i.current;return e!==null?e:ce.pooledCache}function Nu(e,t){t===null?fe(_i,_i.current):fe(_i,t.pool)}function pp(){var e=ns();return e===null?null:{parent:Ee._currentValue,pool:e}}var Dn=Error(y(460)),ls=Error(y(474)),_c=Error(y(542)),Ju={then:function(){}};function ff(e){return e=e.status,e==="fulfilled"||e==="rejected"}function mp(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(ea,ea),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,mf(e),e===void 0&&!("reason"in t)?Error(y(600)):e;default:if(typeof t.status=="string")t.then(ea,ea);else{if(e=ce,e!==null&&100<e.shellSuspendCounter)throw Error(y(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var n=t;n.status="fulfilled",n.value=i}},function(i){if(t.status==="pending"){var n=t;n.status="rejected",n.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,mf(e),e}throw wi=t,Dn}}function hi(e){try{var t=e._init;return t(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(wi=a,Dn):a}}var wi=null;function pf(){if(wi===null)throw Error(y(459));var e=wi;return wi=null,e}function mf(e){if(e===Dn||e===_c)throw Error(y(483))}var dn=null,_l=0;function cu(e){var t=_l;return _l+=1,dn===null&&(dn=[]),mp(dn,e,t)}function Ua(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function ou(e,t){throw t.$$typeof===Xg?Error(y(525)):(e=Object.prototype.toString.call(t),Error(y(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function hp(e){function t(d,r){if(e){var p=d.deletions;p===null?(d.deletions=[r],d.flags|=16):p.push(r)}}function a(d,r){if(!e)return null;for(;r!==null;)t(d,r),r=r.sibling;return null}function i(d){for(var r=new Map;d!==null;)d.key===null?r.set(d.index,d):r.set(d.key,d),d=d.sibling;return r}function n(d,r){return d=ga(d,r),d.index=0,d.sibling=null,d}function l(d,r,p){return d.index=p,e?(p=d.alternate,p!==null?(p=p.index,p<r?(d.flags|=2,r):p):(d.flags|=134217730,r)):(d.flags|=1048576,r)}function u(d){return e&&d.alternate===null&&(d.flags|=134217730),d}function c(d,r,p,v){return r===null||r.tag!==6?(r=fo(p,d.mode,v),r.return=d,r):(r=n(r,p),r.return=d,r)}function o(d,r,p,v){var T=p.type;return T===$i?(d=m(d,r,p.props.children,v,p.key),Ua(d,p),d):r!==null&&(r.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Va&&hi(T)===r.type)?(r=n(r,p.props),Ua(r,p),r.return=d,r):(r=Su(p.type,p.key,p.props,null,d.mode,v),Ua(r,p),r.return=d,r)}function s(d,r,p,v){return r===null||r.tag!==4||r.stateNode.containerInfo!==p.containerInfo||r.stateNode.implementation!==p.implementation?(r=po(p,d.mode,v),r.return=d,r):(r=n(r,p.children||[]),r.return=d,r)}function m(d,r,p,v,T){return r===null||r.tag!==7?(r=xi(p,d.mode,v,T),r.return=d,r):(r=n(r,p),r.return=d,r)}function g(d,r,p){if(typeof r=="string"&&r!==""||typeof r=="number"||typeof r=="bigint")return r=fo(""+r,d.mode,p),r.return=d,r;if(typeof r=="object"&&r!==null){switch(r.$$typeof){case Il:return p=Su(r.type,r.key,r.props,null,d.mode,p),Ua(p,r),p.return=d,p;case Wn:return r=po(r,d.mode,p),r.return=d,r;case Va:return r=hi(r),g(d,r,p)}if(In(r)||Xn(r))return r=xi(r,d.mode,p,null),r.return=d,r;if(typeof r.then=="function")return g(d,cu(r),p);if(r.$$typeof===Pt)return g(d,uu(d,r),p);ou(d,r)}return null}function f(d,r,p,v){var T=r!==null?r.key:null;if(typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint")return T!==null?null:c(d,r,""+p,v);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case Il:return p.key===T?o(d,r,p,v):null;case Wn:return p.key===T?s(d,r,p,v):null;case Va:return p=hi(p),f(d,r,p,v)}if(In(p)||Xn(p))return T!==null?null:m(d,r,p,v,null);if(typeof p.then=="function")return f(d,r,cu(p),v);if(p.$$typeof===Pt)return f(d,r,uu(d,p),v);ou(d,p)}return null}function h(d,r,p,v,T){if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return d=d.get(p)||null,c(r,d,""+v,T);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Il:return d=d.get(v.key===null?p:v.key)||null,o(r,d,v,T);case Wn:return d=d.get(v.key===null?p:v.key)||null,s(r,d,v,T);case Va:return v=hi(v),h(d,r,p,v,T)}if(In(v)||Xn(v))return d=d.get(p)||null,m(r,d,v,T,null);if(typeof v.then=="function")return h(d,r,p,cu(v),T);if(v.$$typeof===Pt)return h(d,r,p,uu(r,v),T);ou(r,v)}return null}function x(d,r,p,v){for(var T=null,D=null,b=r,_=r=0,C=null;b!==null&&_<p.length;_++){b.index>_?(C=b,b=null):C=b.sibling;var R=f(d,b,p[_],v);if(R===null){b===null&&(b=C);break}e&&b&&R.alternate===null&&t(d,b),r=l(R,r,_),D===null?T=R:D.sibling=R,D=R,b=C}if(_===p.length)return a(d,b),X&&ma(d,_),T;if(b===null){for(;_<p.length;_++)b=g(d,p[_],v),b!==null&&(r=l(b,r,_),D===null?T=b:D.sibling=b,D=b);return X&&ma(d,_),T}for(b=i(b);_<p.length;_++)C=h(b,d,_,p[_],v),C!==null&&(e&&(R=C.alternate,R!==null&&b.delete(R.key===null?_:R.key)),r=l(C,r,_),D===null?T=C:D.sibling=C,D=C);return e&&b.forEach(function(le){return t(d,le)}),X&&ma(d,_),T}function S(d,r,p,v){if(p==null)throw Error(y(151));for(var T=null,D=null,b=r,_=r=0,C=null,R=p.next();b!==null&&!R.done;_++,R=p.next()){b.index>_?(C=b,b=null):C=b.sibling;var le=f(d,b,R.value,v);if(le===null){b===null&&(b=C);break}e&&b&&le.alternate===null&&t(d,b),r=l(le,r,_),D===null?T=le:D.sibling=le,D=le,b=C}if(R.done)return a(d,b),X&&ma(d,_),T;if(b===null){for(;!R.done;_++,R=p.next())R=g(d,R.value,v),R!==null&&(r=l(R,r,_),D===null?T=R:D.sibling=R,D=R);return X&&ma(d,_),T}for(b=i(b);!R.done;_++,R=p.next())R=h(b,d,_,R.value,v),R!==null&&(e&&(C=R.alternate,C!==null&&b.delete(C.key===null?_:C.key)),r=l(R,r,_),D===null?T=R:D.sibling=R,D=R);return e&&b.forEach(function(Ae){return t(d,Ae)}),X&&ma(d,_),T}function N(d,r,p,v){if(typeof p=="object"&&p!==null&&p.type===$i&&p.key===null&&p.props.ref===void 0&&(p=p.props.children),typeof p=="object"&&p!==null){switch(p.$$typeof){case Il:e:{for(var T=p.key;r!==null;){if(r.key===T){if(T=p.type,T===$i){if(r.tag===7){a(d,r.sibling),v=n(r,p.props.children),Ua(v,p),v.return=d,d=v;break e}}else if(r.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Va&&hi(T)===r.type){a(d,r.sibling),v=n(r,p.props),Ua(v,p),v.return=d,d=v;break e}a(d,r);break}else t(d,r);r=r.sibling}p.type===$i?(v=xi(p.props.children,d.mode,v,p.key),Ua(v,p),v.return=d,d=v):(v=Su(p.type,p.key,p.props,null,d.mode,v),Ua(v,p),v.return=d,d=v)}return u(d);case Wn:e:{for(T=p.key;r!==null;){if(r.key===T)if(r.tag===4&&r.stateNode.containerInfo===p.containerInfo&&r.stateNode.implementation===p.implementation){a(d,r.sibling),v=n(r,p.children||[]),v.return=d,d=v;break e}else{a(d,r);break}else t(d,r);r=r.sibling}v=po(p,d.mode,v),v.return=d,d=v}return u(d);case Va:return p=hi(p),N(d,r,p,v)}if(In(p))return x(d,r,p,v);if(Xn(p)){if(T=Xn(p),typeof T!="function")throw Error(y(150));return p=T.call(p),S(d,r,p,v)}if(typeof p.then=="function")return N(d,r,cu(p),v);if(p.$$typeof===Pt)return N(d,r,uu(d,p),v);ou(d,p)}return typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint"?(p=""+p,r!==null&&r.tag===6?(a(d,r.sibling),v=n(r,p),v.return=d,d=v):(a(d,r),v=fo(p,d.mode,v),v.return=d,d=v),u(d)):a(d,r)}return function(d,r,p,v){try{_l=0;var T=N(d,r,p,v);return dn=null,T}catch(b){if(b===Dn||b===_c)throw b;var D=ot(29,b,null,d.mode);return D.lanes=v,D.return=d,D}}}var Ai=hp(!0),gp=hp(!1),La=!1;function us(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function er(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function $a(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Fa(e,t,a){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(W&2)!==0){var n=i.pending;return n===null?t.next=t:(t.next=n.next,n.next=t),i.pending=t,t=Qu(e),cp(e,null,a),t}return yc(e,i,t,a),Qu(e)}function ul(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,a|=i,t.lanes=a,k0(e,a)}}function ho(e,t){var a=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,a===i)){var n=null,l=null;if(a=a.firstBaseUpdate,a!==null){do{var u={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};l===null?n=l=u:l=l.next=u,a=a.next}while(a!==null);l===null?n=l=t:l=l.next=t}else n=l=t;a={baseState:i.baseState,firstBaseUpdate:n,lastBaseUpdate:l,shared:i.shared,callbacks:i.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var tr=!1;function cl(){if(tr){var e=sn;if(e!==null)throw e}}function ol(e,t,a,i){tr=!1;var n=e.updateQueue;La=!1;var l=n.firstBaseUpdate,u=n.lastBaseUpdate,c=n.shared.pending;if(c!==null){n.shared.pending=null;var o=c,s=o.next;o.next=null,u===null?l=s:u.next=s,u=o;var m=e.alternate;m!==null&&(m=m.updateQueue,c=m.lastBaseUpdate,c!==u&&(c===null?m.firstBaseUpdate=s:c.next=s,m.lastBaseUpdate=o))}if(l!==null){var g=n.baseState;u=0,m=s=o=null,c=l;do{var f=c.lane&-536870913,h=f!==c.lane;if(h?($&f)===f:(i&f)===f){f!==0&&f===zi&&(tr=!0),m!==null&&(m=m.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});e:{var x=e,S=c;f=t;var N=a;switch(S.tag){case 1:if(x=S.payload,typeof x=="function"){g=x.call(N,g,f);break e}g=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=S.payload,f=typeof x=="function"?x.call(N,g,f):x,f==null)break e;g=oe({},g,f);break e;case 2:La=!0}}f=c.callback,f!==null&&(e.flags|=64,h&&(e.flags|=8192),h=n.callbacks,h===null?n.callbacks=[f]:h.push(f))}else h={lane:f,tag:c.tag,payload:c.payload,callback:c.callback,next:null},m===null?(s=m=h,o=g):m=m.next=h,u|=f;if(c=c.next,c===null){if(c=n.shared.pending,c===null)break;h=c,c=h.next,h.next=null,n.lastBaseUpdate=h,n.shared.pending=null}}while(!0);m===null&&(o=g),n.baseState=o,n.firstBaseUpdate=s,n.lastBaseUpdate=m,l===null&&(n.shared.lanes=0),ci|=u,e.lanes=u,e.memoizedState=g}}function vp(e,t){if(typeof e!="function")throw Error(y(191,e));e.call(t)}function bp(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)vp(a[e],t)}var li=ua(null),$u=ua(0);function hf(e,t){e=Sa,fe($u,e),fe(li,t),Sa=e|t.baseLanes}function ar(){fe($u,Sa),fe(li,li.current)}function cs(){Sa=$u.current,Ge(li),Ge($u)}var Xe=ua(null),Fe=null;function Wa(e){var t=e.alternate;fe(je,je.current&1),fe(Xe,e),Fe===null&&(t===null||li.current!==null||t.memoizedState!==null)&&(Fe=e)}function ir(e){fe(je,je.current),fe(Xe,e),Fe===null&&(Fe=e)}function yp(e){e.tag===22?(fe(je,je.current),fe(Xe,e),Fe===null&&(Fe=e)):Ia()}function Ia(){fe(je,je.current),fe(Xe,Xe.current)}function ht(e){Ge(Xe),Fe===e&&(Fe=null),Ge(je)}var je=ua(0);function wl(e,t){fe(Xe,Xe.current),fe(je,t)}function os(e){Ge(je),Ge(Xe),Fe===e&&(Fe=null)}function Fu(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Br(a)||Us(a)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var xa=0,G=null,ue=null,Ne=null,Wu=!1,fn=!1,Ci=!1,Iu=0,Sl=0,pn=null,fv=0;function ye(){throw Error(y(321))}function rs(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!wt(e[a],t[a]))return!1;return!0}function ss(e,t,a,i,n,l){return xa=l,G=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,B.H=e===null||e.memoizedState===null?Fp:Wp,Ci=!1,l=a(i,n),Ci=!1,fn&&(l=_p(t,a,i,n)),xp(e),l}function xp(e){B.H=Pu;var t=ue!==null&&ue.next!==null;if(xa=0,Ne=ue=G=null,Wu=!1,Sl=0,pn=null,t)throw Error(y(300));e===null||ze||(e=e.dependencies,e!==null&&Ku(e)&&(ze=!0))}function _p(e,t,a,i){G=e;var n=0;do{if(fn&&(pn=null),Sl=0,fn=!1,25<=n)throw Error(y(301));if(n+=1,Ne=ue=null,e.updateQueue!=null){var l=e.updateQueue;l.lastEffect=null,l.events=null,l.stores=null,l.memoCache!=null&&(l.memoCache.index=0)}B.H=xv,l=t(a,i)}while(fn);return l}function pv(){var e=B.H,t=e.useState()[0];return t=typeof t.then=="function"?Vl(t):t,e=e.useState()[0],(ue!==null?ue.memoizedState:null)!==e&&(G.flags|=1024),t}function ds(){var e=Iu!==0;return Iu=0,e}function fs(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function ps(e){if(Wu){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Wu=!1}xa=0,Ne=ue=G=null,fn=!1,Sl=Iu=0,pn=null}function et(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ne===null?G.memoizedState=Ne=e:Ne=Ne.next=e,Ne}function we(){if(ue===null){var e=G.alternate;e=e!==null?e.memoizedState:null}else e=ue.next;var t=Ne===null?G.memoizedState:Ne.next;if(t!==null)Ne=t,ue=e;else{if(e===null)throw G.alternate===null?Error(y(467)):Error(y(310));ue=e,e={memoizedState:ue.memoizedState,baseState:ue.baseState,baseQueue:ue.baseQueue,queue:ue.queue,next:null},Ne===null?G.memoizedState=Ne=e:Ne=Ne.next=e}return Ne}function wc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Vl(e){var t=Sl;return Sl+=1,pn===null&&(pn=[]),e=mp(pn,e,t),t=G,(Ne===null?t.memoizedState:Ne.next)===null&&(t=t.alternate,B.H=t===null||t.memoizedState===null?Fp:Wp),e}function Sc(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Vl(e);if(e.$$typeof===Jg)return;if(e.$$typeof===Pt)return Ye(e)}throw Error(y(438,String(e)))}function ms(e){var t=null,a=G.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var i=G.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(n){return n.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=wc(),G.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),i=0;i<e;i++)a[i]=Kg;return t.index++,a}function _a(e,t){return typeof t=="function"?t(e):t}function Eu(e){var t=we();return hs(t,ue,e)}function hs(e,t,a){var i=e.queue;if(i===null)throw Error(y(311));i.lastRenderedReducer=a;var n=e.baseQueue,l=i.pending;if(l!==null){if(n!==null){var u=n.next;n.next=l.next,l.next=u}t.baseQueue=n=l,i.pending=null}if(l=e.baseState,n===null)e.memoizedState=l;else{t=n.next;var c=u=null,o=null,s=t,m=!1;do{var g=s.lane&-536870913;if(g!==s.lane?($&g)===g:(xa&g)===g){var f=s.revertLane;if(f===0)o!==null&&(o=o.next={lane:0,revertLane:0,gesture:null,action:s.action,hasEagerState:s.hasEagerState,eagerState:s.eagerState,next:null}),g===zi&&(m=!0);else if((xa&f)===f){s=s.next,f===zi&&(m=!0);continue}else g={lane:0,revertLane:s.revertLane,gesture:null,action:s.action,hasEagerState:s.hasEagerState,eagerState:s.eagerState,next:null},o===null?(c=o=g,u=l):o=o.next=g,G.lanes|=f,ci|=f;g=s.action,Ci&&a(l,g),l=s.hasEagerState?s.eagerState:a(l,g)}else f={lane:g,revertLane:s.revertLane,gesture:s.gesture,action:s.action,hasEagerState:s.hasEagerState,eagerState:s.eagerState,next:null},o===null?(c=o=f,u=l):o=o.next=f,G.lanes|=g,ci|=g;s=s.next}while(s!==null&&s!==t);if(o===null?u=l:o.next=c,!wt(l,e.memoizedState)&&(ze=!0,m&&(a=sn,a!==null)))throw a;e.memoizedState=l,e.baseState=u,e.baseQueue=o,i.lastRenderedState=l}return n===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function go(e){var t=we(),a=t.queue;if(a===null)throw Error(y(311));a.lastRenderedReducer=e;var i=a.dispatch,n=a.pending,l=t.memoizedState;if(n!==null){a.pending=null;var u=n=n.next;do l=e(l,u.action),u=u.next;while(u!==n);wt(l,t.memoizedState)||(ze=!0),t.memoizedState=l,t.baseQueue===null&&(t.baseState=l),a.lastRenderedState=l}return[l,i]}function wp(e,t,a){var i=G,n=we(),l=X;if(l){if(a===void 0)throw Error(y(407));a=a()}else a=t();var u=!wt((ue||n).memoizedState,a);if(u&&(n.memoizedState=a,ze=!0),n=n.queue,gs(Np.bind(null,i,n,e),[e]),e=n.getSnapshot!==t||u||Ne!==null&&(Ne.memoizedState.tag&1)!==0,xn(e?9:8,{destroy:void 0},Tp.bind(null,i,n,a,t),null),e){if(i.flags|=2048,ce===null)throw Error(y(349));l||(xa&127)!==0||Sp(i,t,a)}return a}function Sp(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=G.updateQueue,t===null?(t=wc(),G.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function Tp(e,t,a,i){t.value=a,t.getSnapshot=i,Ep(t)&&zp(e)}function Np(e,t,a){return a(function(){Ep(t)&&zp(e)})}function Ep(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!wt(e,a)}catch{return!0}}function zp(e){var t=Ui(e,2);t!==null&&rt(t,e,2)}function nr(e){var t=et();if(typeof e=="function"){var a=e;if(e=a(),Ci){Ya(!0);try{a()}finally{Ya(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:_a,lastRenderedState:e},t}function Ap(e,t,a,i){return e.baseState=a,hs(e,ue,typeof i=="function"?i:_a)}function mv(e,t,a,i,n){if(Nc(e))throw Error(y(485));if(e=t.action,e!==null){var l={payload:n,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(u){l.listeners.push(u)}};B.T!==null?a(!0):l.isTransition=!1,i(l),a=t.pending,a===null?(l.next=t.pending=l,Cp(t,l)):(l.next=a.next,t.pending=a.next=l)}}function Cp(e,t){var a=t.action,i=t.payload,n=e.state;if(t.isTransition){var l=B.T,u={};u.types=l!==null?l.types:null,B.T=u;try{var c=a(n,i),o=B.S;o!==null&&o(u,c),gf(e,t,c)}catch(s){lr(e,t,s)}finally{l!==null&&u.types!==null&&(l.types=u.types),B.T=l}}else try{l=a(n,i),gf(e,t,l)}catch(s){lr(e,t,s)}}function gf(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(i){vf(e,t,i)},function(i){return lr(e,t,i)}):vf(e,t,a)}function vf(e,t,a){t.status="fulfilled",t.value=a,Mp(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,Cp(e,a)))}function lr(e,t,a){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=a,Mp(t),t=t.next;while(t!==i)}e.action=null}function Mp(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Op(e,t){return t}function bf(e,t){if(X){var a=ce.formState;if(a!==null){e:{var i=G;if(X){if(de){t:{for(var n=de,l=Dt;n.nodeType!==8;){if(!l){n=null;break t}if(n=kt(n.nextSibling),n===null){n=null;break t}}l=n.data,n=l==="F!"||l==="F"?n:null}if(n){de=kt(n.nextSibling),i=n.data==="F!";break e}}ni(i)}i=!1}i&&(t=a[0])}}return a=et(),a.memoizedState=a.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Op,lastRenderedState:t},a.queue=i,a=Kp.bind(null,G,i),i.dispatch=a,i=nr(!1),l=xs.bind(null,G,!1,i.queue),i=et(),n={state:t,dispatch:null,action:e,pending:null},i.queue=n,a=mv.bind(null,G,n,l,a),n.dispatch=a,i.memoizedState=e,[t,a,!1]}function yf(e){var t=we();return Dp(t,ue,e)}function Dp(e,t,a){if(t=hs(e,t,Op)[0],e=Eu(_a)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=Vl(t)}catch(u){throw u===Dn?_c:u}else i=t;t=we();var n=t.queue,l=n.dispatch;return a!==t.memoizedState&&(G.flags|=2048,xn(9,{destroy:void 0},hv.bind(null,n,a),null)),[i,l,e]}function hv(e,t){e.action=t}function xf(e){var t=we(),a=ue;if(a!==null)return Dp(t,a,e);we(),t=t.memoizedState,a=we();var i=a.queue.dispatch;return a.memoizedState=e,[t,i,!1]}function xn(e,t,a,i){return e={tag:e,create:a,deps:i,inst:t,next:null},t=G.updateQueue,t===null&&(t=wc(),G.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(i=a.next,a.next=e,e.next=i,t.lastEffect=e),e}function kp(){return we().memoizedState}function zu(e,t,a,i){var n=et();G.flags|=e,n.memoizedState=xn(1|t,{destroy:void 0},a,i===void 0?null:i)}function Tc(e,t,a,i){var n=we();i=i===void 0?null:i;var l=n.memoizedState.inst;ue!==null&&i!==null&&rs(i,ue.memoizedState.deps)?n.memoizedState=xn(t,l,a,i):(G.flags|=e,n.memoizedState=xn(1|t,l,a,i))}function _f(e,t){zu(8390656,8,e,t)}function gs(e,t){Tc(2048,8,e,t)}function gv(e){G.flags|=4;var t=G.updateQueue;if(t===null)t=wc(),G.updateQueue=t,t.events=[e];else{var a=t.events;a===null?t.events=[e]:a.push(e)}}function Rp(e){var t=we().memoizedState;return gv({ref:t,nextImpl:e}),function(){if((W&2)!==0)throw Error(y(440));return t.impl.apply(void 0,arguments)}}function Up(e,t){return Tc(4,2,e,t)}function Hp(e,t){return Tc(4,4,e,t)}function Bp(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Vp(e,t,a){a=a!=null?a.concat([e]):null,Tc(4,4,Bp.bind(null,t,e),a)}function vs(){}function Lp(e,t){var a=we();t=t===void 0?null:t;var i=a.memoizedState;return t!==null&&rs(t,i[1])?i[0]:(a.memoizedState=[e,t],e)}function qp(e,t){var a=we();t=t===void 0?null:t;var i=a.memoizedState;if(t!==null&&rs(t,i[1]))return i[0];if(i=e(),Ci){Ya(!0);try{e()}finally{Ya(!1)}}return a.memoizedState=[i,t],i}function bs(e,t,a){return a===void 0||(xa&1073741824)!==0&&($&261930)===0?e.memoizedState=t:(e.memoizedState=a,e=Dm(),G.lanes|=e,ci|=e,a)}function Yp(e,t,a,i){return wt(a,t)?a:li.current!==null?(e=bs(e,a,i),wt(e,t)||(ze=!0),e):(xa&106)===0||(xa&1073741824)!==0&&($&261930)===0?(ze=!0,e.memoizedState=a):(e=Dm(),G.lanes|=e,ci|=e,t)}function Gp(e,t,a,i,n){var l=I.p;I.p=l!==0&&8>l?l:8;var u=B.T,c={};c.types=u!==null?u.types:null,B.T=c,xs(e,!1,t,a);try{var o=n(),s=B.S;if(s!==null&&s(c,o),o!==null&&typeof o=="object"&&typeof o.then=="function"){var m=dv(o,i);rl(e,t,m,_t(e))}else rl(e,t,i,_t(e))}catch(g){rl(e,t,{then:function(){},status:"rejected",reason:g},_t())}finally{I.p=l,u!==null&&c.types!==null&&(u.types=c.types),B.T=u}}function vv(){}function ur(e,t,a,i){if(e.tag!==5)throw Error(y(476));var n=jp(e).queue;Gp(e,n,t,yi,a===null?vv:function(){return Qp(e),a(i)})}function jp(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:yi,baseState:yi,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:_a,lastRenderedState:yi},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:_a,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Qp(e){var t=jp(e);t.next===null&&(t=e.alternate.memoizedState),rl(e,t.next.queue,{},_t())}function ys(){return Ye(zn)}function Xp(){return we().memoizedState}function Zp(){return we().memoizedState}function bv(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=_t();e=$a(a);var i=Fa(t,e,a);i!==null&&(rt(i,t,a),ul(i,t,a)),t={cache:is()},e.payload=t;return}t=t.return}}function yv(e,t,a){var i=_t();a={lane:i,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Nc(e)?Jp(t,a):(a=es(e,t,a,i),a!==null&&(rt(a,e,i),$p(a,t,i)))}function Kp(e,t,a){var i=_t();rl(e,t,a,i)}function rl(e,t,a,i){var n={lane:i,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Nc(e))Jp(t,n);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=t.lastRenderedReducer,l!==null))try{var u=t.lastRenderedState,c=l(u,a);if(n.hasEagerState=!0,n.eagerState=c,wt(c,u))return yc(e,t,n,0),ce===null&&bc(),!1}catch{}if(a=es(e,t,n,i),a!==null)return rt(a,e,i),$p(a,t,i),!0}return!1}function xs(e,t,a,i){if(i={lane:2,revertLane:Os(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},Nc(e)){if(t)throw Error(y(479))}else t=es(e,a,i,2),t!==null&&rt(t,e,2)}function Nc(e){var t=e.alternate;return e===G||t!==null&&t===G}function Jp(e,t){fn=Wu=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function $p(e,t,a){if((a&4194048)!==0){var i=t.lanes;i&=e.pendingLanes,a|=i,t.lanes=a,k0(e,a)}}var Pu={readContext:Ye,use:Sc,useCallback:ye,useContext:ye,useEffect:ye,useImperativeHandle:ye,useLayoutEffect:ye,useInsertionEffect:ye,useMemo:ye,useReducer:ye,useRef:ye,useState:ye,useDebugValue:ye,useDeferredValue:ye,useTransition:ye,useSyncExternalStore:ye,useId:ye,useHostTransitionStatus:ye,useFormState:ye,useActionState:ye,useOptimistic:ye,useMemoCache:ye,useCacheRefresh:ye,useEffectEvent:ye},Fp={readContext:Ye,use:Sc,useCallback:function(e,t){return et().memoizedState=[e,t===void 0?null:t],e},useContext:Ye,useEffect:_f,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,zu(4194308,4,Bp.bind(null,t,e),a)},useLayoutEffect:function(e,t){return zu(4194308,4,e,t)},useInsertionEffect:function(e,t){zu(4,2,e,t)},useMemo:function(e,t){var a=et();t=t===void 0?null:t;var i=e();if(Ci){Ya(!0);try{e()}finally{Ya(!1)}}return a.memoizedState=[i,t],i},useReducer:function(e,t,a){var i=et();if(a!==void 0){var n=a(t);if(Ci){Ya(!0);try{a(t)}finally{Ya(!1)}}}else n=t;return i.memoizedState=i.baseState=n,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},i.queue=e,e=e.dispatch=yv.bind(null,G,e),[i.memoizedState,e]},useRef:function(e){var t=et();return e={current:e},t.memoizedState=e},useState:function(e){e=nr(e);var t=e.queue,a=Kp.bind(null,G,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:vs,useDeferredValue:function(e,t){var a=et();return bs(a,e,t)},useTransition:function(){var e=nr(!1);return e=Gp.bind(null,G,e.queue,!0,!1),et().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var i=G,n=et();if(X){if(a===void 0)throw Error(y(407));a=a()}else{if(a=t(),ce===null)throw Error(y(349));($&127)!==0||Sp(i,t,a)}n.memoizedState=a;var l={value:a,getSnapshot:t};return n.queue=l,_f(Np.bind(null,i,l,e),[e]),i.flags|=2048,xn(9,{destroy:void 0},Tp.bind(null,i,l,a,t),null),a},useId:function(){var e=et(),t=ce.identifierPrefix;if(X){var a=aa,i=ta;a=(i&~(1<<32-xt(i)-1)).toString(32)+a,t="_"+t+"R_"+a,a=Iu++,0<a&&(t+="H"+a.toString(32)),t+="_"}else a=fv++,t="_"+t+"r_"+a.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:ys,useFormState:bf,useActionState:bf,useOptimistic:function(e){var t=et();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=xs.bind(null,G,!0,a),a.dispatch=t,[e,t]},useMemoCache:ms,useCacheRefresh:function(){return et().memoizedState=bv.bind(null,G)},useEffectEvent:function(e){var t=et(),a={impl:e};return t.memoizedState=a,function(){if((W&2)!==0)throw Error(y(440));return a.impl.apply(void 0,arguments)}}},Wp={readContext:Ye,use:Sc,useCallback:Lp,useContext:Ye,useEffect:gs,useImperativeHandle:Vp,useInsertionEffect:Up,useLayoutEffect:Hp,useMemo:qp,useReducer:Eu,useRef:kp,useState:function(){return Eu(_a)},useDebugValue:vs,useDeferredValue:function(e,t){var a=we();return Yp(a,ue.memoizedState,e,t)},useTransition:function(){var e=Eu(_a)[0],t=we().memoizedState;return[typeof e=="boolean"?e:Vl(e),t]},useSyncExternalStore:wp,useId:Xp,useHostTransitionStatus:ys,useFormState:yf,useActionState:yf,useOptimistic:function(e,t){var a=we();return Ap(a,ue,e,t)},useMemoCache:ms,useCacheRefresh:Zp,useEffectEvent:Rp},xv={readContext:Ye,use:Sc,useCallback:Lp,useContext:Ye,useEffect:gs,useImperativeHandle:Vp,useInsertionEffect:Up,useLayoutEffect:Hp,useMemo:qp,useReducer:go,useRef:kp,useState:function(){return go(_a)},useDebugValue:vs,useDeferredValue:function(e,t){var a=we();return ue===null?bs(a,e,t):Yp(a,ue.memoizedState,e,t)},useTransition:function(){var e=go(_a)[0],t=we().memoizedState;return[typeof e=="boolean"?e:Vl(e),t]},useSyncExternalStore:wp,useId:Xp,useHostTransitionStatus:ys,useFormState:xf,useActionState:xf,useOptimistic:function(e,t){var a=we();return ue!==null?Ap(a,ue,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:ms,useCacheRefresh:Zp,useEffectEvent:Rp};function vo(e,t,a,i){t=e.memoizedState,a=a(i,t),a=a==null?t:oe({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var cr={enqueueSetState:function(e,t,a){e=e._reactInternals;var i=_t(),n=$a(i);n.payload=t,a!=null&&(n.callback=a),t=Fa(e,n,i),t!==null&&(rt(t,e,i),ul(t,e,i))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var i=_t(),n=$a(i);n.tag=1,n.payload=t,a!=null&&(n.callback=a),t=Fa(e,n,i),t!==null&&(rt(t,e,i),ul(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=_t(),i=$a(a);i.tag=2,t!=null&&(i.callback=t),t=Fa(e,i,a),t!==null&&(rt(t,e,a),ul(t,e,a))}};function wf(e,t,a,i,n,l,u){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,l,u):t.prototype&&t.prototype.isPureReactComponent?!bl(a,i)||!bl(n,l):!0}function Sf(e,t,a,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,i),t.state!==e&&cr.enqueueReplaceState(t,t.state,null)}function Mi(e,t){var a=t;if("ref"in t){a={};for(var i in t)i!=="ref"&&(a[i]=t[i])}if(e=e.defaultProps){a===t&&(a=oe({},a));for(var n in e)a[n]===void 0&&(a[n]=e[n])}return a}function Ip(e){ju(e)}function Pp(e){console.error(e)}function em(e){ju(e)}function ec(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function Tf(e,t,a){try{var i=e.onCaughtError;i(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(n){setTimeout(function(){throw n})}}function or(e,t,a){return a=$a(a),a.tag=3,a.payload={element:null},a.callback=function(){ec(e,t)},a}function tm(e){return e=$a(e),e.tag=3,e}function am(e,t,a,i){var n=a.type.getDerivedStateFromError;if(typeof n=="function"){var l=i.value;e.payload=function(){return n(l)},e.callback=function(){Tf(t,a,i)}}var u=a.stateNode;u!==null&&typeof u.componentDidCatch=="function"&&(e.callback=function(){Tf(t,a,i),typeof n!="function"&&(Pa===null?Pa=new Set([this]):Pa.add(this));var c=i.stack;this.componentDidCatch(i.value,{componentStack:c!==null?c:""})})}function _v(e,t,a,i,n){if(a.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=a.alternate,t!==null&&Ni(t,a,n,!0),a=Xe.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Fe===null?oc():a.alternate===null&&xe===0&&(xe=3),a.flags&=-257,a.flags|=65536,a.lanes=n,i===Ju?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([i]):t.add(i),To(e,i,n)),!1;case 22:return a.flags|=65536,i===Ju?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([i]):a.add(i)),To(e,i,n)),!1}throw Error(y(435,a.tag))}return To(e,i,n),oc(),!1}if(X)return t=Xe.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=n,i!==Fo&&(e=Error(y(422),{cause:i}),xl(Ot(e,a)))):(i!==Fo&&(t=Error(y(423),{cause:i}),xl(Ot(t,a))),e=e.current.alternate,e.flags|=65536,n&=-n,e.lanes|=n,i=Ot(i,a),n=or(e.stateNode,i,n),ho(e,n),xe!==4&&(xe=2)),!1;var l=Error(y(520),{cause:i});if(l=Ot(l,a),pl===null?pl=[l]:pl.push(l),xe!==4&&(xe=2),t===null)return!0;i=Ot(i,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=n&-n,a.lanes|=e,e=or(a.stateNode,i,e),ho(a,e),!1;case 1:if(t=a.type,l=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||l!==null&&typeof l.componentDidCatch=="function"&&(Pa===null||!Pa.has(l))))return a.flags|=65536,n&=-n,a.lanes|=n,n=tm(n),am(n,e,a,i),ho(a,n),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var _s=Error(y(461)),ze=!1;function Ce(e,t,a,i){t.child=e===null?gp(t,null,a,i):Ai(t,e.child,a,i)}function Nf(e,t,a,i,n){a=a.render;var l=t.ref;if("ref"in i){var u={};for(var c in i)c!=="ref"&&(u[c]=i[c])}else u=i;return Ei(t),i=ss(e,t,a,u,l,n),c=ds(),e!==null&&!ze?(fs(e,t,n),wa(e,t,n)):(X&&c&&xc(t),t.flags|=1,Ce(e,t,i,n),t.child)}function Ef(e,t,a,i,n){if(e===null){var l=a.type;return typeof l=="function"&&!ts(l)&&l.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=l,im(e,t,l,i,n)):(e=Su(a.type,null,i,t,t.mode,n),e.ref=t.ref,e.return=t,t.child=e)}if(l=e.child,!Ss(e,n)){var u=l.memoizedProps;if(a=a.compare,a=a!==null?a:bl,a(u,i)&&e.ref===t.ref)return wa(e,t,n)}return t.flags|=1,e=ga(l,i),e.ref=t.ref,e.return=t,t.child=e}function im(e,t,a,i,n){if(e!==null){var l=e.memoizedProps;if(bl(l,i)&&e.ref===t.ref)if(ze=!1,t.pendingProps=i=l,Ss(e,n))(e.flags&131072)!==0&&(ze=!0);else return t.lanes=e.lanes,wa(e,t,n)}return rr(e,t,a,i,n)}function nm(e,t,a,i){var n=i.children,l=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((t.flags&128)!==0){if(l=l!==null?l.baseLanes|a:a,e!==null){for(i=t.child=e.child,n=0;i!==null;)n=n|i.lanes|i.childLanes,i=i.sibling;i=n&~l}else i=0,t.child=null;return zf(e,t,l,a,i)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Nu(t,l!==null?l.cachePool:null),l!==null?hf(t,l):ar(),yp(t);else return i=t.lanes=536870912,zf(e,t,l!==null?l.baseLanes|a:a,a,i)}else l!==null?(Nu(t,l.cachePool),hf(t,l),Ia(),t.memoizedState=null):(e!==null&&Nu(t,null),ar(),Ia());return Ce(e,t,n,a),t.child}function sl(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function zf(e,t,a,i,n){var l=ns();return l=l===null?null:{parent:Ee._currentValue,pool:l},t.memoizedState={baseLanes:a,cachePool:l},e!==null&&Nu(t,null),ar(),yp(t),e!==null&&Ni(e,t,i,!0),t.childLanes=n,null}function Au(e,t){return t=Ec({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Af(e,t,a){return Ai(t,e.child,null,a),e=Au(t,t.pendingProps),e.flags|=2,ht(t),t.memoizedState=null,e}function wv(e,t,a){var i=t.pendingProps,n=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(X){if(i.mode==="hidden")return e=Au(t,i),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},sl(null,e);if(ir(t),(e=de)?(e=nh(e,Dt),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ii!==null?{id:ta,overflow:aa}:null,retryLane:536870912,hydrationErrors:null},a=rp(e),a.return=t,t.child=a,Be=t,de=null)):e=null,e===null)throw ni(t);return t.lanes=536870912,null}return Au(t,i)}var l=e.memoizedState;if(l!==null){var u=l.dehydrated;if(ir(t),n)if(t.flags&256)t.flags&=-257,t=Af(e,t,a);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(y(558));else if(ze||Ni(e,t,a,!1),n=(a&e.childLanes)!==0,ze||n){if(li.current===null){if(i=ce,i!==null&&(u=R0(i,a),u!==0&&u!==l.retryLane))throw l.retryLane=u,Ui(e,u),rt(i,e,u),_s;oc()}t=Af(e,t,a)}else e=l.treeContext,de=kt(u.nextSibling),Be=t,X=!0,Ja=null,Dt=!1,e!==null&&dp(t,e),t=Au(t,i),t.flags|=134221824;return t}return e=ga(e.child,{mode:i.mode,children:i.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Xi(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(y(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function rr(e,t,a,i,n){return Ei(t),a=ss(e,t,a,i,void 0,n),i=ds(),e!==null&&!ze?(fs(e,t,n),wa(e,t,n)):(X&&i&&xc(t),t.flags|=1,Ce(e,t,a,n),t.child)}function Cf(e,t,a,i,n,l){return Ei(t),t.updateQueue=null,a=_p(t,i,a,n),xp(e),i=ds(),e!==null&&!ze?(fs(e,t,l),wa(e,t,l)):(X&&i&&xc(t),t.flags|=1,Ce(e,t,a,l),t.child)}function Mf(e,t,a,i,n){if(Ei(t),t.stateNode===null){var l=an,u=a.contextType;typeof u=="object"&&u!==null&&(l=Ye(u)),l=new a(i,l),t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,l.updater=cr,t.stateNode=l,l._reactInternals=t,l=t.stateNode,l.props=i,l.state=t.memoizedState,l.refs={},us(t),u=a.contextType,l.context=typeof u=="object"&&u!==null?Ye(u):an,l.state=t.memoizedState,u=a.getDerivedStateFromProps,typeof u=="function"&&(vo(t,a,u,i),l.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(u=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),u!==l.state&&cr.enqueueReplaceState(l,l.state,null),ol(t,i,l,n),cl(),l.state=t.memoizedState),typeof l.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){l=t.stateNode;var c=t.memoizedProps,o=Mi(a,c);l.props=o;var s=l.context,m=a.contextType;u=an,typeof m=="object"&&m!==null&&(u=Ye(m));var g=a.getDerivedStateFromProps;m=typeof g=="function"||typeof l.getSnapshotBeforeUpdate=="function",c=t.pendingProps!==c,m||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(c||s!==u)&&Sf(t,l,i,u),La=!1;var f=t.memoizedState;l.state=f,ol(t,i,l,n),cl(),s=t.memoizedState,c||f!==s||La?(typeof g=="function"&&(vo(t,a,g,i),s=t.memoizedState),(o=La||wf(t,a,o,i,f,s,u))?(m||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(t.flags|=4194308)):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=s),l.props=i,l.state=s,l.context=u,i=o):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{l=t.stateNode,er(e,t),u=t.memoizedProps,m=Mi(a,u),l.props=m,g=t.pendingProps,f=l.context,s=a.contextType,o=an,typeof s=="object"&&s!==null&&(o=Ye(s)),c=a.getDerivedStateFromProps,(s=typeof c=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(u!==g||f!==o)&&Sf(t,l,i,o),La=!1,f=t.memoizedState,l.state=f,ol(t,i,l,n),cl();var h=t.memoizedState;u!==g||f!==h||La||e!==null&&e.dependencies!==null&&Ku(e.dependencies)?(typeof c=="function"&&(vo(t,a,c,i),h=t.memoizedState),(m=La||wf(t,a,m,i,f,h,o)||e!==null&&e.dependencies!==null&&Ku(e.dependencies))?(s||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(i,h,o),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(i,h,o)),typeof l.componentDidUpdate=="function"&&(t.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof l.componentDidUpdate!="function"||u===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=h),l.props=i,l.state=h,l.context=o,i=m):(typeof l.componentDidUpdate!="function"||u===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),i=!1)}return l=i,Xi(e,t),i=(t.flags&128)!==0,l||i?(l=t.stateNode,a=i&&typeof a.getDerivedStateFromError!="function"?null:l.render(),t.flags|=1,e!==null&&i?(t.child=Ai(t,e.child,null,n),t.child=Ai(t,null,a,n)):Ce(e,t,a,n),t.memoizedState=l.state,e=t.child):e=wa(e,t,n),e}function Of(e,t,a,i){return Ti(),t.flags|=256,Ce(e,t,a,i),t.child}var sr={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function dr(e){return{baseLanes:e,cachePool:pp()}}function fr(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=vt),e}function lm(e,t,a){var i=t.pendingProps,n=!1,l=(t.flags&128)!==0,u;if((u=l)||(u=e!==null&&e.memoizedState===null?!1:(je.current&2)!==0),u&&(n=!0,t.flags&=-129),u=(t.flags&32)!==0,t.flags&=-33,e===null){if(X){if(n?Wa(t):Ia(),(e=de)?(e=nh(e,Dt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ii!==null?{id:ta,overflow:aa}:null,retryLane:536870912,hydrationErrors:null},a=rp(e),a.return=t,t.child=a,Be=t,de=null)):e=null,e===null)throw ni(t);return Us(e)?t.lanes=32:t.lanes=536870912,null}return l=i.children,i=i.fallback,n?(Ia(),n=t.mode,l=Ec({mode:"hidden",children:l},n),i=xi(i,n,a,null),l.return=t,i.return=t,l.sibling=i,t.child=l,i=t.child,i.memoizedState=dr(a),i.childLanes=fr(e,u,a),t.memoizedState=sr,sl(null,i)):(Wa(t),ws(t,l))}var c=e.memoizedState;if(c!==null){var o=c.dehydrated;if(o!==null)return Sv(e,t,l,u,i,o,c,a)}return n?(Ia(),n=i.fallback,l=t.mode,c=e.child,o=c.sibling,i=ga(c,{mode:"hidden",children:i.children}),i.subtreeFlags=c.subtreeFlags&1206910976,o!==null?n=ga(o,n):(n=xi(n,l,a,null),n.flags|=2),n.return=t,i.return=t,i.sibling=n,t.child=i,sl(null,i),i=t.child,n=e.child.memoizedState,n===null?n=dr(a):(l=n.cachePool,l!==null?(c=Ee._currentValue,l=l.parent!==c?{parent:c,pool:c}:l):l=pp(),n={baseLanes:n.baseLanes|a,cachePool:l}),i.memoizedState=n,i.childLanes=fr(e,u,a),t.memoizedState=sr,sl(e.child,i)):(Wa(t),a=e.child,e=a.sibling,a=ga(a,{mode:"visible",children:i.children}),a.return=t,a.sibling=null,e!==null&&(u=t.deletions,u===null?(t.deletions=[e],t.flags|=16):u.push(e)),t.child=a,t.memoizedState=null,a)}function ws(e,t){return t=Ec({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Ec(e,t){return e=ot(22,e,null,t),e.lanes=0,e}function ru(e,t,a){return Ai(t,e.child,null,a),e=ws(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Sv(e,t,a,i,n,l,u,c){if(a)return t.flags&256?(Wa(t),t.flags&=-257,ru(e,t,c)):t.memoizedState!==null?(Ia(),t.child=e.child,t.flags|=128,null):(Ia(),l=n.fallback,u=t.mode,n=Ec({mode:"visible",children:n.children},u),l=xi(l,u,c,null),l.flags|=2,n.return=t,l.return=t,n.sibling=l,t.child=n,Ai(t,e.child,null,c),n=t.child,n.memoizedState=dr(c),n.childLanes=fr(e,i,c),t.memoizedState=sr,sl(null,n));if(Wa(t),Us(l)){if(i=l.nextSibling&&l.nextSibling.dataset,i)var o=i.dgst;return i=o,i!==""&&(n=Error(y(419)),n.stack="",n.digest=i,xl({value:n,source:null,stack:null})),ru(e,t,c)}if(ze||Ni(e,t,c,!1),i=(c&e.childLanes)!==0,ze||i){if(li.current!==null)return ru(e,t,c);if(i=ce,i!==null&&(n=R0(i,c),n!==0&&n!==u.retryLane))throw u.retryLane=n,Ui(e,n),rt(i,e,n),_s;return Br(l)||oc(),ru(e,t,c)}return Br(l)?(t.flags|=192,t.child=e.child,null):(e=u.treeContext,de=kt(l.nextSibling),Be=t,X=!0,Ja=null,Dt=!1,e!==null&&dp(t,e),t=ws(t,n.children),t.flags|=134221824,t)}function Df(e,t,a){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),Tu(e.return,t,a)}function kf(e){for(var t=null;e!==null;){var a=e.alternate;a!==null&&Fu(a)===null&&(t=e),e=e.sibling}return t}function su(e,t,a,i,n,l){var u=e.memoizedState;u===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:a,tailMode:n,treeForkCount:l}:(u.isBackwards=t,u.rendering=null,u.renderingStartTime=0,u.last=i,u.tail=a,u.tailMode=n,u.treeForkCount=l)}function bo(e){var t=e.child;for(e.child=null;t!==null;){var a=t.sibling;t.sibling=e.child,e.child=t,t=a}}function pr(e,t,a){var i=t.pendingProps,n=i.revealOrder,l=i.tail;i=i.children;var u=je.current;if(t.flags&128)return wl(t,u),null;var c=(u&2)!==0;if(c?(u=u&1|2,t.flags|=128):u&=1,wl(t,u),n==="backwards"&&e!==null?(bo(e),Ce(e,t,i,a),bo(e)):Ce(e,t,i,a),i=X?yl:0,!c&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Df(e,a,t);else if(e.tag===19)Df(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(n){case"backwards":a=kf(t.child),a===null?(n=t.child,t.child=null):(n=a.sibling,a.sibling=null,bo(t)),su(t,!0,n,null,l,i);break;case"unstable_legacy-backwards":for(a=null,n=t.child,t.child=null;n!==null;){if(e=n.alternate,e!==null&&Fu(e)===null){t.child=n;break}e=n.sibling,n.sibling=a,a=n,n=e}su(t,!0,a,null,l,i);break;case"together":su(t,!1,null,null,void 0,i);break;case"independent":t.memoizedState=null;break;default:a=kf(t.child),a===null?(n=t.child,t.child=null):(n=a.sibling,a.sibling=null),su(t,!1,n,a,l,i)}return t.child}function Rf(e,t,a){var i=t.pendingProps;return ja(t,t.type,i.value),Ce(e,t,i.children,a),t.child}function wa(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),ci|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(Ni(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(y(153));if(t.child!==null){for(e=t.child,a=ga(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=ga(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function Ss(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Ku(e)))}function Tv(e,t,a){switch(t.tag){case 3:Lu(t,t.stateNode.containerInfo),ja(t,Ee,e.memoizedState.cache),Ti();break;case 27:case 5:qo(t);break;case 4:Lu(t,t.stateNode.containerInfo);break;case 10:ja(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,ir(t),null;break;case 13:var i=t.memoizedState;if(i!==null){if(i.dehydrated!==null)return Wa(t),t.flags|=128,null;i=Ni(e,t,a,!1);var n=t.child.childLanes;return i||(a&n)!==0?lm(e,t,a):(Wa(t),e=wa(e,t,a),e!==null?e.sibling:null)}Wa(t);break;case 19:if(t.flags&128)return pr(e,t,a);if(n=(e.flags&128)!==0,i=(a&t.childLanes)!==0,i||(Ni(e,t,a,!1),i=(a&t.childLanes)!==0),n){if(i)return pr(e,t,a);t.flags|=128}if(n=t.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),wl(t,je.current),i)break;return null;case 22:return t.lanes=0,nm(e,t,a,t.pendingProps);case 24:ja(t,Ee,e.memoizedState.cache)}return wa(e,t,a)}function um(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)ze=!0;else{if(!Ss(e,a)&&(t.flags&128)===0)return ze=!1,Tv(e,t,a);ze=(e.flags&131072)!==0}else ze=!1,X&&(t.flags&1048576)!==0&&sp(t,yl,t.index);switch(t.lanes=0,t.tag){case 16:e:{var i=t.pendingProps;if(e=hi(t.elementType),t.type=e,typeof e=="function")ts(e)?(i=Mi(e,i),t.tag=1,t=Mf(null,t,e,i,a)):(t.tag=0,t=rr(null,t,e,i,a));else{if(e!=null){var n=e.$$typeof;if(n===Gr){t.tag=11,t=Nf(null,t,e,i,a);break e}else if(n===jr){t.tag=14,t=Ef(null,t,e,i,a);break e}else if(n===Pt){t.tag=10,t.type=e,t=Rf(null,t,a);break e}}throw t=Vo(e)||e,Error(y(306,t,""))}}return t;case 0:return rr(e,t,t.type,t.pendingProps,a);case 1:return i=t.type,n=Mi(i,t.pendingProps),Mf(e,t,i,n,a);case 3:e:{if(Lu(t,t.stateNode.containerInfo),e===null)throw Error(y(387));i=t.pendingProps;var l=t.memoizedState;n=l.element,er(e,t),ol(t,i,null,a);var u=t.memoizedState;if(i=u.cache,ja(t,Ee,i),i!==l.cache&&Io(t,[Ee],a,!0),cl(),i=u.element,l.isDehydrated)if(l={element:i,isDehydrated:!1,cache:u.cache},t.updateQueue.baseState=l,t.memoizedState=l,t.flags&256){t=Of(e,t,i,a);break e}else if(i!==n){n=Ot(Error(y(424)),t),xl(n),t=Of(e,t,i,a);break e}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,de=kt(e.firstChild),Be=t,X=!0,Ja=null,Dt=!0,a=gp(t,null,i,a),t.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(Ti(),i===n){t=wa(e,t,a);break e}Ce(e,t,i,a)}t=t.child}return t;case 26:return Xi(e,t),e===null?(a=c0(t.type,null,t.pendingProps,null))?t.memoizedState=a:X||(t.stateNode=$m(t.type,t.pendingProps,Ka.current,t)):t.memoizedState=c0(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return qo(t),e===null&&X&&(i=t.stateNode=lh(t.type,t.pendingProps,Ka.current),Be=t,Dt=!0,n=de,ri(t.type)?(Vr=n,de=kt(i.firstChild)):de=n),Ce(e,t,t.pendingProps.children,a),Xi(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&X&&((n=i=de)&&(i=gb(i,t.type,t.pendingProps,Dt),i!==null?(t.stateNode=i,Be=t,de=kt(i.firstChild),Dt=!1,n=!0):n=!1),n||ni(t)),qo(t),n=t.type,l=t.pendingProps,u=e!==null?e.memoizedProps:null,i=l.children,Rr(n,l)?i=null:u!==null&&Rr(n,u)&&(t.flags|=32),t.memoizedState!==null&&(n=ss(e,t,pv,null,null,a),zn._currentValue=n),Xi(e,t),Ce(e,t,i,a),t.child;case 6:return e===null&&X&&((e=a=de)&&(a=vb(a,t.pendingProps,Dt),a!==null?(t.stateNode=a,Be=t,de=null,e=!0):e=!1),e||ni(t)),null;case 13:return lm(e,t,a);case 4:return Lu(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=Ai(t,null,i,a):Ce(e,t,i,a),t.child;case 11:return Nf(e,t,t.type,t.pendingProps,a);case 7:return i=t.pendingProps,Xi(e,t),Ce(e,t,i,a),t.child;case 8:return Ce(e,t,t.pendingProps.children,a),t.child;case 12:return Ce(e,t,t.pendingProps.children,a),t.child;case 10:return Rf(e,t,a);case 9:return n=t.type._context,i=t.pendingProps.children,Ei(t),n=Ye(n),i=i(n),t.flags|=1,Ce(e,t,i,a),t.child;case 14:return Ef(e,t,t.type,t.pendingProps,a);case 15:return im(e,t,t.type,t.pendingProps,a);case 19:return pr(e,t,a);case 31:return wv(e,t,a);case 22:return nm(e,t,a,t.pendingProps);case 24:return Ei(t),i=Ye(Ee),e===null?(n=ns(),n===null&&(n=ce,l=is(),n.pooledCache=l,l.refCount++,l!==null&&(n.pooledCacheLanes|=a),n=l),t.memoizedState={parent:i,cache:n},us(t),ja(t,Ee,n)):((e.lanes&a)!==0&&(er(e,t),ol(t,null,null,a),cl()),n=e.memoizedState,l=t.memoizedState,n.parent!==i?(n={parent:i,cache:i},t.memoizedState=n,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=n),ja(t,Ee,i)):(i=l.cache,ja(t,Ee,i),i!==n.cache&&Io(t,[Ee],a,!0))),Ce(e,t,t.pendingProps.children,a),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),i=t.pendingProps,i.name!=null&&i.name!=="auto"?t.flags|=e===null?18882560:18874368:X&&xc(t),e!==null&&e.memoizedProps.name!==i.name?t.flags|=4194816:Xi(e,t),Ce(e,t,i.children,a),t.child;case 29:throw t.pendingProps}throw Error(y(156,t.tag))}function pa(e){e.flags|=4}function yo(e,t,a,i,n){var l;if((l=(e.mode&32)!==0)&&(l=a===null?s0(t,i):s0(t,i)&&(i.src!==a.src||i.srcSet!==a.srcSet)),l){if(e.flags|=16777216,(n&335544128)===n)if(e.stateNode.complete)e.flags|=8192;else if(Um())e.flags|=8192;else throw wi=Ju,ls}else e.flags&=-16777217}function Uf(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!rh(t))if(Um())e.flags|=8192;else throw wi=Ju,ls}function du(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?O0():536870912,e.lanes|=t,_n|=t)}function Kn(e,t){if(!X)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,i=null;a!==null;)a.alternate!==null&&(i=a),a=a.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null;break;default:for(t=e.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null}}function se(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,i=0;if(t)for(var n=e.child;n!==null;)a|=n.lanes|n.childLanes,i|=n.subtreeFlags&1206910976,i|=n.flags&1206910976,n.return=e,n=n.sibling;else for(n=e.child;n!==null;)a|=n.lanes|n.childLanes,i|=n.subtreeFlags,i|=n.flags,n.return=e,n=n.sibling;return e.subtreeFlags|=i,e.childLanes=a,t}function Nv(e,t,a){var i=t.pendingProps;switch(as(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return se(t),null;case 1:return se(t),null;case 3:return a=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),va(Ee),vn(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(ji(t)?pa(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,mo())),se(t),null;case 26:var n=t.type,l=t.memoizedState;return e===null?(pa(t),l!==null?(se(t),Uf(t,l)):(se(t),yo(t,n,null,i,a))):l?l!==e.memoizedState?(pa(t),se(t),Uf(t,l)):(se(t),t.flags&=-16777217):(e=e.memoizedProps,e!==i&&pa(t),se(t),yo(t,n,e,i,a)),null;case 27:if(qu(t),a=Ka.current,n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&pa(t);else{if(!i){if(t.stateNode===null)throw Error(y(166));return se(t),t.subtreeFlags&=-33554433,null}e=ia.current,ji(t)?of(t,e):(e=lh(n,i,a),t.stateNode=e,pa(t))}return se(t),t.subtreeFlags&=-33554433,null;case 5:if(qu(t),n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&pa(t);else{if(!i){if(t.stateNode===null)throw Error(y(166));return se(t),t.subtreeFlags&=-33554433,null}if(l=ia.current,ji(t))of(t,l);else{var u=El(Ka.current);switch(l){case 1:l=u.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:l=u.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":l=u.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":l=u.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":l=u.createElement("div"),l.innerHTML="<script><\/script>",l=l.removeChild(l.firstChild);break;case"select":l=typeof i.is=="string"?u.createElement("select",{is:i.is}):u.createElement("select"),i.multiple?l.multiple=!0:i.size&&(l.size=i.size);break;default:l=typeof i.is=="string"?u.createElement(n,{is:i.is}):u.createElement(n)}}l[qe]=t,l[dt]=i;e:for(u=t.child;u!==null;){if(u.tag===5||u.tag===6)l.appendChild(u.stateNode);else if(u.tag!==4&&u.tag!==27&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===t)break e;for(;u.sibling===null;){if(u.return===null||u.return===t)break e;u=u.return}u.sibling.return=u.return,u=u.sibling}t.stateNode=l;e:switch(Qe(l,n,i),n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}i&&pa(t)}}return se(t),t.subtreeFlags&=-33554433,yo(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,a),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&pa(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(y(166));if(e=Ka.current,ji(t)){if(e=t.stateNode,a=t.memoizedProps,i=null,n=Be,n!==null)switch(n.tag){case 27:case 5:i=n.memoizedProps}e[qe]=t,e=!!(e.nodeValue===a||i!==null&&i.suppressHydrationWarning===!0||Km(e.nodeValue,a)),e||ni(t,!0)}else e=El(e).createTextNode(i),e[qe]=t,t.stateNode=e}return se(t),null;case 31:if(a=t.memoizedState,e===null||e.memoizedState!==null){if(i=ji(t),a!==null){if(e===null){if(!i)throw Error(y(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(y(557));e[qe]=t}else Ti(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;se(t),e=!1}else a=mo(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return t.flags&256?(ht(t),t):(ht(t),null);if((t.flags&128)!==0)throw Error(y(558))}return se(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(n=ji(t),i!==null&&i.dehydrated!==null){if(e===null){if(!n)throw Error(y(318));if(n=t.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(y(317));n[qe]=t}else Ti(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;se(t),n=!1}else n=mo(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),n=!0;if(!n)return t.flags&256?(ht(t),t):(ht(t),null)}return ht(t),(t.flags&128)!==0?(t.lanes=a,t):(a=i!==null,e=e!==null&&e.memoizedState!==null,a&&(i=t.child,n=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(n=i.alternate.memoizedState.cachePool.pool),l=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(l=i.memoizedState.cachePool.pool),l!==n&&(i.flags|=2048)),a!==e&&a&&(t.child.flags|=8192),du(t,t.updateQueue),se(t),null);case 4:return vn(),e===null&&Ds(t.stateNode.containerInfo),t.flags|=67108864,se(t),null;case 10:return va(t.type),se(t),null;case 19:if(os(t),i=t.memoizedState,i===null)return se(t),null;if(n=(t.flags&128)!==0,l=i.rendering,l===null)if(n)Kn(i,!1);else{if(xe!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(l=Fu(e),l!==null){for(t.flags|=128,Kn(i,!1),e=l.updateQueue,t.updateQueue=e,du(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)op(a,e),a=a.sibling;return wl(t,je.current&1|2),X&&ma(t,i.treeForkCount),t.child}e=e.sibling}i.tail!==null&&bt()>uc&&(t.flags|=128,n=!0,Kn(i,!1),t.lanes=4194304)}else{if(!n)if(e=Fu(l),e!==null){if(t.flags|=128,n=!0,e=e.updateQueue,t.updateQueue=e,du(t,e),Kn(i,!0),i.tail===null&&i.tailMode!=="collapsed"&&i.tailMode!=="visible"&&!l.alternate&&!X)return se(t),null}else 2*bt()-i.renderingStartTime>uc&&a!==536870912&&(t.flags|=128,n=!0,Kn(i,!1),t.lanes=4194304);i.isBackwards?(l.sibling=t.child,t.child=l):(e=i.last,e!==null?e.sibling=l:t.child=l,i.last=l)}if(i.tail!==null){e=i.tail;e:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return i.rendering=e,i.tail=e.sibling,i.renderingStartTime=bt(),e.sibling=null,l=je.current,l=n?l&1|2:l&1,i.tailMode==="visible"||i.tailMode==="collapsed"||!a||X?wl(t,l):(a=l,fe(Xe,t),fe(je,a),Fe===null&&(Fe=t)),X&&ma(t,i.treeForkCount),e}return se(t),null;case 22:case 23:return ht(t),cs(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?(a&536870912)!==0&&(t.flags&128)===0&&(se(t),t.subtreeFlags&6&&(t.flags|=8192)):se(t),a=t.updateQueue,a!==null&&du(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==a&&(t.flags|=2048),e!==null&&Ge(_i),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),va(Ee),se(t),null;case 25:return null;case 30:return t.flags|=33554432,se(t),null}throw Error(y(156,t.tag))}function Ev(e,t){switch(as(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return va(Ee),vn(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return qu(t),null;case 31:if(t.memoizedState!==null){if(ht(t),t.alternate===null)throw Error(y(340));Ti()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(ht(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(y(340));Ti()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return os(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return vn(),null;case 10:return va(t.type),null;case 22:case 23:return ht(t),cs(),e!==null&&Ge(_i),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return va(Ee),null;case 25:return null;default:return null}}function cm(e,t){switch(as(t),t.tag){case 3:va(Ee),vn();break;case 26:case 27:case 5:qu(t);break;case 4:vn();break;case 31:t.memoizedState!==null&&ht(t);break;case 13:ht(t);break;case 19:os(t);break;case 10:va(t.type);break;case 22:case 23:ht(t),cs(),e!==null&&Ge(_i);break;case 24:va(Ee)}}function Ll(e,t){try{var a=t.updateQueue,i=a!==null?a.lastEffect:null;if(i!==null){var n=i.next;a=n;do{if((a.tag&e)===e){i=void 0;var l=a.create,u=a.inst;i=l(),u.destroy=i}a=a.next}while(a!==n)}}catch(c){ie(t,t.return,c)}}function ui(e,t,a){try{var i=t.updateQueue,n=i!==null?i.lastEffect:null;if(n!==null){var l=n.next;i=l;do{if((i.tag&e)===e){var u=i.inst,c=u.destroy;if(c!==void 0){u.destroy=void 0,n=t;var o=a,s=c;try{s()}catch(m){ie(n,o,m)}}}i=i.next}while(i!==l)}}catch(m){ie(t,t.return,m)}}function om(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{bp(t,a)}catch(i){ie(e,e.return,i)}}}function rm(e,t,a){a.props=Mi(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(i){ie(e,t,i)}}function Wt(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:var n=e.stateNode,l=ya(e.memoizedProps,n);(n.ref===null||n.ref.name!==l)&&(n.ref=Pm(l)),i=n.ref;break;case 7:if(e.stateNode===null){var u=new St(e);st(e.child,!1,mb,u,void 0,void 0),e.stateNode=u}i=e.stateNode;break;default:i=e.stateNode}typeof a=="function"?e.refCleanup=a(i):a.current=i}}catch(c){ie(e,t,c)}}function Le(e,t){var a=e.ref,i=e.refCleanup;if(a!==null)if(typeof i=="function")try{i()}catch(n){ie(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(n){ie(e,t,n)}else a.current=null}function tc(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var a=0;a<t.length;a++)ih(e.stateNode,t[a])}function Hf(e){for(var t=e.return;t!==null&&(Ns(t)&&ih(e.stateNode,t.stateNode),!Ts(t));)t=t.return}function dl(e){for(var t=e.return;t!==null&&(Ns(t)&&hb(e.stateNode,t.stateNode),!Ts(t));)t=t.return}function Ts(e){return e.tag===5||e.tag===3||e.tag===27}function Ns(e){return e&&e.tag===7&&e.stateNode!==null}function mr(e){var t=e.type,a=e.memoizedProps,i=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&i.focus();break e;case"img":a.src?i.src=a.src:a.srcSet&&(i.srcset=a.srcSet)}}catch(n){ie(e,e.return,n)}}function xo(e,t,a){try{var i=e.stateNode;Fv(i,e.type,a,t),i[dt]=t}catch(n){ie(e,e.return,n)}}function sm(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&ri(e.type)||e.tag===4}function _o(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||sm(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&ri(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function hr(e,t,a,i){var n=e.tag;if(n===5||n===6)n=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(n,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(n),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=ea)),tc(e,i),F=!0;else if(n!==4&&(n===27&&(tc(e,i),i=null,ri(e.type)&&(a=e.stateNode,t=null)),e=e.child,e!==null))for(hr(e,t,a,i),e=e.sibling;e!==null;)hr(e,t,a,i),e=e.sibling}function ac(e,t,a,i){var n=e.tag;if(n===5||n===6)n=e.stateNode,t?a.insertBefore(n,t):a.appendChild(n),tc(e,i),F=!0;else if(n!==4&&(n===27&&(tc(e,i),i=null,ri(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(ac(e,t,a,i),e=e.sibling;e!==null;)ac(e,t,a,i),e=e.sibling}function dm(e){var t=e.stateNode,a=e.memoizedProps;try{for(var i=e.type,n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Qe(t,i,a),t[qe]=e,t[dt]=a}catch(l){ie(e,e.return,l)}}var ic=!1,gt=null;function Bf(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(ic=!0)}var It=null;function Vf(){var e=It;return It=null,e}var ct=0;function kn(e,t,a,i,n){return ct=0,fm(e.child,t,a,i,n)}function fm(e,t,a,i,n){for(var l=!1;e!==null;){if(e.tag===5){var u=e.stateNode;if(i!==null){var c=Ur(u);i.push(c),c.view&&(l=!0)}else l||Ur(u).view&&(l=!0);ic=!0,Fm(u,ct===0?t:t+"_"+ct,a),ct++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||fm(e.child,t,a,i,n)&&(l=!0));e=e.sibling}return l}function la(e,t){for(;e!==null;)e.tag===5?Wm(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||la(e.child,t)),e=e.sibling}function Cu(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Cu(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(y(544));var a=t.name;t=Na(t.default,t.share),t!=="none"&&(kn(e,a,t,null,!1)||la(e.child,!1))}e=e.sibling}}function gr(e,t){if(e.tag===30){var a=e.stateNode,i=e.memoizedProps,n=ya(i,a),l=Na(i.default,a.paired?i.share:i.enter);l!=="none"?kn(e,n,l,null,!1)?(Cu(e),a.paired||t||wn(e,i.onEnter)):la(e.child,!1):Cu(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)gr(e,t),e=e.sibling;else Cu(e)}function vr(e){if(gt!==null&&gt.size!==0){var t=gt;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,i=a.name;if(i!=null&&i!=="auto"){var n=t.get(i);if(n!==void 0){var l=Na(a.default,a.share);if(l!=="none"&&(kn(e,i,l,null,!1)?(l=e.stateNode,n.paired=l,l.paired=n,wn(e,a.onShare)):la(e.child,!1)),t.delete(i),t.size===0)break}}}vr(e)}e=e.sibling}}}function br(e){if(e.tag===30){var t=e.memoizedProps,a=ya(t,e.stateNode),i=gt!==null?gt.get(a):void 0,n=Na(t.default,i!==void 0?t.share:t.exit);n!=="none"&&(kn(e,a,n,null,!1)?i!==void 0?(n=e.stateNode,i.paired=n,n.paired=i,gt.delete(a),wn(e,t.onShare)):wn(e,t.onExit):la(e.child,!1)),gt!==null&&vr(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)br(e),e=e.sibling;else gt!==null&&vr(e)}function pm(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,a=ya(t,e.stateNode);t=Na(t.default,t.update),e.flags&=-5,t!=="none"&&kn(e,a,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&pm(e);e=e.sibling}}function yr(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,la(e.child,!1))}yr(e)}e=e.sibling}}function Mu(e){if(e.tag===30)e.stateNode.paired=null,la(e.child,!1),yr(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Mu(e),e=e.sibling;else yr(e)}function mm(e){for(e=e.child;e!==null;)e.tag===30?la(e.child,!1):(e.subtreeFlags&33554432)!==0&&mm(e),e=e.sibling}function Es(e,t,a,i,n,l,u){for(var c=!1;t!==null;){if(t.tag===5){var o=t.stateNode;if(l!==null&&ct<l.length){var s=l[ct],m=Ur(o);(s.view||m.view)&&(c=!0);var g;if(g=(e.flags&4)===0)if(m.clip)g=!0;else{g=s.rect;var f=m.rect;g=g.y!==f.y||g.x!==f.x||g.height!==f.height||g.width!==f.width}g&&(e.flags|=4),m.abs?m=!s.abs:(s=s.rect,m=m.rect,m=s.height!==m.height||s.width!==m.width),m&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Fm(o,ct===0?a:a+"_"+ct,n),c&&(e.flags&4)!==0||(It===null&&(It=[]),It.push(o,ct===0?i:i+"_"+ct,t.memoizedProps)),ct++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u?e.flags|=t.flags&32:Es(e,t.child,a,i,n,l,u)&&(c=!0));t=t.sibling}return c}function hm(e,t){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,i=e.stateNode,n=ya(a,i),l=Na(a.default,a.update);if(t){i=i.clones;var u=i===null?null:i.map(ab)}else u=e.memoizedState,e.memoizedState=null;i=e;var c=e.child;ct=0,n=Es(i,c,n,n,l,u,!1),(e.flags&4)!==0&&n&&(t||wn(e,a.onUpdate))}else(e.subtreeFlags&33554432)!==0&&hm(e,t);e=e.sibling}}var Re=!1,ee=!1,Jt=!1,wo=!1,Lf=typeof WeakSet=="function"?WeakSet:Set,Ue=null,$t=!1,tl=!1,nc=!1,xr=!1;function zv(e,t,a){if(e=e.containerInfo,Dr=An,e=ep(e),Ir(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else e:{i=(i=e.ownerDocument)&&i.defaultView||window;var n=i.getSelection&&i.getSelection();if(n&&n.rangeCount!==0){i=n.anchorNode;var l=n.anchorOffset,u=n.focusNode;n=n.focusOffset;try{i.nodeType,u.nodeType}catch{i=null;break e}var c=0,o=-1,s=-1,m=0,g=0,f=e,h=null;t:for(;;){for(var x;f!==i||l!==0&&f.nodeType!==3||(o=c+l),f!==u||n!==0&&f.nodeType!==3||(s=c+n),f.nodeType===3&&(c+=f.nodeValue.length),(x=f.firstChild)!==null;)h=f,f=x;for(;;){if(f===e)break t;if(h===i&&++m===l&&(o=c),h===u&&++g===n&&(s=c),(x=f.nextSibling)!==null)break;f=h,h=f.parentNode}f=x}i=o===-1||s===-1?null:{start:o,end:s}}else i=null}i=i||{start:0,end:0}}else i=null;for(kr={focusedElem:e,selectionRange:i},An=!1,a=(a&335544064)===a,Ue=t,t=a?9270:1024;Ue!==null;){if(e=Ue,a&&(i=e.deletions,i!==null))for(l=0;l<i.length;l++)a&&br(i[l]);if(e.alternate===null&&(e.flags&2)!==0)a&&Bf(e),fu(a);else{if(e.tag===22){if(i=e.alternate,e.memoizedState!==null){i!==null&&i.memoizedState===null&&a&&br(i),fu(a);continue}else if(i!==null&&i.memoizedState!==null){a&&Bf(e),fu(a);continue}}i=e.child,(e.subtreeFlags&t)!==0&&i!==null?(i.return=e,Ue=i):(a&&pm(e),fu(a))}}gt=null}function fu(e){for(;Ue!==null;){var t=Ue,a=e,i=t.alternate,n=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((n&1024)!==0&&i!==null){a=void 0,n=i.memoizedProps,i=i.memoizedState;var l=t.stateNode;try{var u=Mi(t.type,n);a=l.getSnapshotBeforeUpdate(u,i),l.__reactInternalSnapshotBeforeUpdate=a}catch(c){ie(t,t.return,c)}}break;case 3:if((n&1024)!==0){if(i=t.stateNode.containerInfo,a=i.nodeType,a===9)Hr(i);else if(a===1)switch(i.nodeName){case"HEAD":case"HTML":case"BODY":Hr(i);break;default:i.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&i!==null&&(a=ya(i.memoizedProps,i.stateNode),n=t.memoizedProps,n=Na(n.default,n.update),n!=="none"&&kn(i,a,n,i.memoizedState=[],!0));break;default:if((n&1024)!==0)throw Error(y(163))}if(i=t.sibling,i!==null){i.return=t.return,Ue=i;break}Ue=t.return}}function gm(e,t,a){var i=a.flags;switch(a.tag){case 0:case 11:case 15:Ft(e,a),i&4&&Ll(5,a);break;case 1:if(Ft(e,a),i&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(u){ie(a,a.return,u)}else{var n=Mi(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(n,t,e.__reactInternalSnapshotBeforeUpdate)}catch(u){ie(a,a.return,u)}}i&64&&om(a),i&512&&Wt(a,a.return);break;case 3:if(Ft(e,a),i&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{bp(e,t)}catch(u){ie(a,a.return,u)}}break;case 27:t===null&&i&4&&dm(a);case 26:case 5:Ft(e,a),t===null&&i&4&&mr(a),i&512&&Wt(a,a.return);break;case 12:Ft(e,a);break;case 31:Ft(e,a),i&4&&xm(e,a);break;case 13:Ft(e,a),i&4&&_m(e,a),i&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=Lv.bind(null,a),bb(e,a))));break;case 22:if(i=a.memoizedState!==null||Re,!i){var l=t!==null&&t.memoizedState!==null||ee;t=Re,n=ee,Re=i,(ee=l)&&!n?(i=2,(a.subtreeFlags&8772)!==0&&(i|=1),Lt(e,a,i)):Ft(e,a),Re=t,ee=n}break;case 30:Ft(e,a),i&512&&Wt(a,a.return);break;case 7:i&512&&Wt(a,a.return);default:Ft(e,a)}}function _r(e,t){for(e=e.child;e!==null;)vm(e,t),e=e.sibling}function vm(e,t){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(t){var i=a.style;typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"}else{var n=e.stateNode,l=e.memoizedProps.style,u=l!=null&&l.hasOwnProperty("display")?l.display:null;n.style.display=u==null||typeof u=="boolean"?"":(""+u).trim()}}catch(o){ie(e,e.return,o)}wr(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,F=!0}catch(o){ie(e,e.return,o)}break;case 18:try{var c=e.stateNode;t?t0(c,!0):t0(e.stateNode,!1)}catch(o){ie(e,e.return,o)}break;case 22:case 23:e.memoizedState===null&&_r(e,t);break;default:_r(e,t)}}function wr(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var a=e,i=t;switch(a.tag){case 4:vm(a,i);break e;case 22:a.memoizedState===null&&wr(a,i);break e;default:wr(a,i)}}e=e.sibling}}function bm(e){var t=e.alternate;t!==null&&(e.alternate=null,bm(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&mc(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var ge=null,lt=!1;function Vt(e,t,a){for(a=a.child;a!==null;)ym(e,t,a),a=a.sibling}function ym(e,t,a){if(yt&&typeof yt.onCommitFiberUnmount=="function")try{yt.onCommitFiberUnmount(Dl,a)}catch{}switch(a.tag){case 26:ee||Le(a,t),Vt(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!ee&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:ee||Le(a,t),dl(a);var i=ge,n=lt;ri(a.type)&&(ge=a.stateNode,lt=!1),Vt(e,t,a),uh(a.stateNode,a.type,a.memoizedProps),ge=i,lt=n;break;case 5:ee||Le(a,t),dl(a);case 6:if(a.tag===6&&dl(a),i=ge,n=lt,ge=null,Vt(e,t,a),ge=i,lt=n,ge!==null)if(lt)try{(ge.nodeType===9?ge.body:ge.nodeName==="HTML"?ge.ownerDocument.body:ge).removeChild(a.stateNode),F=!0}catch(l){ie(a,t,l)}else try{ge.removeChild(a.stateNode),F=!0}catch(l){ie(a,t,l)}break;case 18:ge!==null&&(lt?(e=ge,e0(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Cn(e)):e0(ge,a.stateNode));break;case 4:i=ge,n=lt,ge=a.stateNode.containerInfo,lt=!0,Vt(e,t,a),ge=i,lt=n;break;case 0:case 11:case 14:case 15:ui(2,a,t),ee||ui(4,a,t),Vt(e,t,a);break;case 1:ee||(Le(a,t),i=a.stateNode,typeof i.componentWillUnmount=="function"&&rm(a,t,i)),Vt(e,t,a);break;case 21:Vt(e,t,a);break;case 22:ee=(i=ee)||a.memoizedState!==null,Vt(e,t,a),ee=i;break;case 30:Le(a,t),Vt(e,t,a);break;case 7:ee||Le(a,t),Vt(e,t,a);break;default:Vt(e,t,a)}}function xm(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Cn(e)}catch(a){ie(t,t.return,a)}}}function _m(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Cn(e)}catch(a){ie(t,t.return,a)}}function Av(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Lf),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Lf),t;default:throw Error(y(435,e.tag))}}function pu(e,t){var a=Av(e);t.forEach(function(i){if(!a.has(i)){a.add(i);var n=qv.bind(null,e,i);i.then(n,n)}})}function Ie(e,t,a){var i=t.deletions;if(i!==null)for(var n=0;n<i.length;n++){var l=i[n],u=e,c=t,o=c;e:for(;o!==null;){switch(o.tag){case 27:if(ri(o.type)){ge=o.stateNode,lt=!1;break e}break;case 5:ge=o.stateNode,lt=!1;break e;case 3:case 4:ge=o.stateNode.containerInfo,lt=!0;break e}o=o.return}if(ge===null)throw Error(y(160));ym(u,c,l),ge=null,lt=!1,u=l.alternate,u!==null&&(u.return=null),l.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)wm(t,e,a),t=t.sibling}var qt=null;function wm(e,t,a){var i=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(n&4&&(i=e.updateQueue,i=i!==null?i.events:null,i!==null))for(var l=0;l<i.length;l++){var u=i[l];u.ref.impl=u.nextImpl}Ie(t,e,a),Pe(e),n&4&&(ui(3,e,e.return),Ll(3,e),ui(5,e,e.return));break;case 1:Ie(t,e,a),Pe(e),n&512&&(ee||i===null||Le(i,i.return)),n&64&&Re&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?t:a.concat(t))));break;case 26:if(l=qt,Ie(t,e,a),Pe(e),n&512&&(ee||i===null||Le(i,i.return)),n&4)if(n=i!==null?i.memoizedState:null,a=e.memoizedState,i===null)if(a===null)if(e.stateNode===null)if(Re)e.stateNode=$m(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,a=e.memoizedProps,n=l.ownerDocument||l;t:switch(t){case"title":i=n.getElementsByTagName("title")[0],(!i||i[Ul]||i[qe]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=n.createElement(t),n.head.insertBefore(i,n.querySelector("head > title"))),Qe(i,t,a),i[qe]=e,He(i),t=i;break e;case"link":if(l=r0("link","href",n).get(t+(a.href||""))){for(u=0;u<l.length;u++)if(i=l[u],i.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&i.getAttribute("rel")===(a.rel==null?null:a.rel)&&i.getAttribute("title")===(a.title==null?null:a.title)&&i.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){l.splice(u,1);break t}}i=n.createElement(t),Qe(i,t,a),n.head.appendChild(i);break;case"meta":if(l=r0("meta","content",n).get(t+(a.content||""))){for(u=0;u<l.length;u++)if(i=l[u],i.getAttribute("content")===(a.content==null?null:""+a.content)&&i.getAttribute("name")===(a.name==null?null:a.name)&&i.getAttribute("property")===(a.property==null?null:a.property)&&i.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&i.getAttribute("charset")===(a.charSet==null?null:a.charSet)){l.splice(u,1);break t}}i=n.createElement(t),Qe(i,t,a),n.head.appendChild(i);break;default:throw Error(y(468,t))}i[qe]=e,He(i),t=i}e.stateNode=t}else Re||Lr(l,e.type,e.stateNode);else e.stateNode=o0(l,a,e.memoizedProps);else n!==a?(n===null?(t=i.stateNode,t===null||ee||t.parentNode.removeChild(t)):n.count--,a===null?Re||Lr(l,e.type,e.stateNode):o0(l,a,e.memoizedProps)):a===null&&e.stateNode!==null&&xo(e,e.memoizedProps,i.memoizedProps);break;case 27:Ie(t,e,a),Pe(e),n&512&&(ee||i===null||Le(i,i.return)),i!==null&&n&4&&xo(e,e.memoizedProps,i.memoizedProps);break;case 5:if(l=Jt,Jt=!1,Ie(t,e,a),Jt=l,Pe(e),n&512&&(ee||i===null||Le(i,i.return)),e.flags&32){t=e.stateNode;try{yn(t,""),F=!0}catch(m){ie(e,e.return,m)}}n&4&&e.stateNode!=null&&(t=e.memoizedProps,xo(e,t,i!==null?i.memoizedProps:t)),n&1024&&(wo=!0);break;case 6:if(Ie(t,e,a),Pe(e),n&4){if(e.stateNode===null)throw Error(y(162));t=e.memoizedProps,a=e.stateNode;try{a.nodeValue=t,F=!0}catch(m){ie(e,e.return,m)}}break;case 3:if(F=!1,Ru=null,l=qt,qt=zl(t.containerInfo),Ie(t,e,a),qt=l,Pe(e),n&4&&i!==null&&i.memoizedState.isDehydrated)try{Cn(t.containerInfo)}catch(m){ie(e,e.return,m)}wo&&(wo=!1,Sm(e)),F=!1;break;case 4:n=Jt,Jt=Re,i=Qd(),l=qt,qt=zl(e.stateNode.containerInfo),Ie(t,e,a),Pe(e),qt=l,F&&tl&&(nc=!0),F=i,Jt=n;break;case 12:Ie(t,e,a),Pe(e);break;case 31:Ie(t,e,a),Pe(e),n&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,pu(e,t)));break;case 13:Ie(t,e,a),Pe(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(zc=bt()),n&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,pu(e,t)));break;case 22:l=e.memoizedState!==null,u=i!==null&&i.memoizedState!==null;var c=Re,o=ee,s=Jt;Re=c||l,Jt=s||l,ee=o||u,Ie(t,e,a),ee=o,Jt=s,Re=c,Pe(e),n&8192&&(t=e.stateNode,t._visibility=l?t._visibility&-2:t._visibility|1,!l||i===null||u||Re||ee||(t=u||ee,a=Re,i=ee,Re=l||Re,ee=t,Ba(e,2),Re=a,ee=i),!l&&Jt||_r(e,l)),n&4&&(t=e.updateQueue,t!==null&&(a=t.retryQueue,a!==null&&(t.retryQueue=null,pu(e,a))));break;case 19:Ie(t,e,a),Pe(e),n&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,pu(e,t)));break;case 30:n&512&&(ee||i===null||Le(i,i.return)),n=Qd(),l=tl,u=(a&335544064)===a,c=e.memoizedProps,tl=u&&Na(c.default,c.update)!=="none",Ie(t,e,a),Pe(e),u&&i!==null&&F&&(e.flags|=4),tl=l,F=n;break;case 21:break;case 7:n&512&&(ee||i===null||Le(i,i.return)),i&&i.stateNode!==null&&(i.stateNode._fragmentFiber=e);default:Ie(t,e,a),Pe(e)}}function Pe(e){var t=e.flags;if(t&2){try{for(var a,i=e.return;i!==null;){if(sm(i)){a=i;break}i=i.return}i=null;for(var n=e.return;n!==null;){if(Ns(n)){var l=n.stateNode;i===null?i=[l]:i.push(l)}if(Ts(n))break;n=n.return}var u=i;if(a==null)throw Error(y(160));switch(a.tag){case 27:var c=a.stateNode,o=_o(e);ac(e,o,c,u);break;case 5:var s=a.stateNode;a.flags&32&&(yn(s,""),a.flags&=-33);var m=_o(e);ac(e,m,s,u);break;case 3:case 4:var g=a.stateNode.containerInfo,f=_o(e);hr(e,f,g,u);break;default:throw Error(y(161))}}catch(h){ie(e,e.return,h)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Sm(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Sm(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,An=!0,t.reset(),An=!1),e=e.sibling}}function Qi(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Tm(t,e),t=t.sibling;else hm(t,!1)}function Tm(e,t){var a=e.alternate;if(a===null)gr(e,!1);else switch(e.tag){case 3:if(xr=$t=!1,Vf(),Qi(t,e),!$t&&!nc){if(e=It,e!==null)for(var i=0;i<e.length;i+=3){a=e[i];var n=e[i+1];Wm(a,e[i+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+n+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),xr=!0}It=null;break;case 5:Qi(t,e);break;case 4:i=$t,$t=!1,Qi(t,e),$t&&(nc=!0),$t=i;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?gr(e,!1):Qi(t,e));break;case 30:i=$t,n=Vf(),$t=!1,Qi(t,e),$t&&(e.flags|=4);var l=e.memoizedProps,u=e.stateNode;t=ya(l,u),u=ya(a.memoizedProps,u);var c=Na(l.default,l.update);c==="none"?t=!1:(l=a.memoizedState,a.memoizedState=null,a=e.child,ct=0,t=Es(e,a,t,u,c,l,!0),ct!==(l===null?0:l.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(wn(e,e.memoizedProps.onUpdate),It=n):n!==null&&(n.push.apply(n,It),It=n),$t=(e.flags&32)!==0?!0:i;break;default:Qi(t,e)}}function Ft(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)gm(e,t.alternate,t),t=t.sibling}function Ba(e,t){for(e=e.child;e!==null;){var a=e,i=t;switch(a.tag){case 0:case 11:case 14:case 15:ui(4,a,a.return),Ba(a,i);break;case 1:Le(a,a.return);var n=a.stateNode;typeof n.componentWillUnmount=="function"&&rm(a,a.return,n),Ba(a,i);break;case 27:(i&2)!==0&&uh(a.stateNode,a.type,a.memoizedProps);case 5:Le(a,a.return),a.tag!==5&&a.tag!==27||dl(a),Ba(a,i);break;case 6:dl(a);break;case 26:Le(a,a.return),n=a.stateNode,a.memoizedState!==null||n===null||ee||n.parentNode.removeChild(n),Ba(a,i);break;case 22:a.memoizedState===null&&Ba(a,i);break;case 30:Le(a,a.return),Ba(a,i);break;case 7:Le(a,a.return);default:Ba(a,i)}e=e.sibling}}function Lt(e,t,a){for(a=(t.subtreeFlags&8772)!==0?a:a&-2,t=t.child;t!==null;){var i=t.alternate,n=e,l=t,u=l.flags,c=(a&1)!==0;switch(l.tag){case 0:case 11:case 15:Lt(n,l,a),Ll(4,l);break;case 1:if(Lt(n,l,a),i=l,n=i.stateNode,typeof n.componentDidMount=="function")try{n.componentDidMount()}catch(m){ie(i,i.return,m)}if(i=l,n=i.updateQueue,n!==null){var o=i.stateNode;try{var s=n.shared.hiddenCallbacks;if(s!==null)for(n.shared.hiddenCallbacks=null,n=0;n<s.length;n++)vp(s[n],o)}catch(m){ie(i,i.return,m)}}c&&u&64&&om(l),Wt(l,l.return);break;case 27:(a&2)!==0&&dm(l);case 5:l.tag!==5&&l.tag!==27||Hf(l),Lt(n,l,a),c&&i===null&&u&4&&mr(l),Wt(l,l.return);break;case 6:Hf(l);break;case 26:o=l.stateNode,l.memoizedState!==null||o===null||Re||Lr(zl(o.ownerDocument),l.type,o),Lt(n,l,a),c&&i===null&&u&4&&mr(l),Wt(l,l.return);break;case 12:Lt(n,l,a);break;case 31:Lt(n,l,a),c&&u&4&&xm(n,l);break;case 13:Lt(n,l,a),c&&u&4&&_m(n,l);break;case 22:l.memoizedState===null&&Lt(n,l,a),Wt(l,l.return);break;case 30:Lt(n,l,a),Wt(l,l.return);break;case 7:Wt(l,l.return);default:Lt(n,l,a)}t=t.sibling}}function zs(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Bl(a))}function As(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Bl(e))}function Et(e,t,a,i){var n=(a&335544064)===a;if(t.subtreeFlags&(n?10262:10256))for(t=t.child;t!==null;)Nm(e,t,a,i),t=t.sibling;else n&&mm(t)}function Nm(e,t,a,i){var n=(a&335544064)===a;n&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Mu(t);var l=t.flags;switch(t.tag){case 0:case 11:case 15:Et(e,t,a,i),l&2048&&Ll(9,t);break;case 1:Et(e,t,a,i);break;case 3:Et(e,t,a,i),n&&xr&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),l&2048&&(l=null,t.alternate!==null&&(l=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==l&&(t.refCount++,l!=null&&Bl(l)));break;case 12:if(l&2048){Et(e,t,a,i),l=t.stateNode;try{var u=t.memoizedProps,c=u.id,o=u.onPostCommit;typeof o=="function"&&o(c,t.alternate===null?"mount":"update",l.passiveEffectDuration,-0)}catch(s){ie(t,t.return,s)}}else Et(e,t,a,i);break;case 31:Et(e,t,a,i);break;case 13:Et(e,t,a,i);break;case 23:break;case 22:u=t.stateNode,c=t.alternate,t.memoizedState!==null?(n&&c!==null&&c.memoizedState===null&&Mu(c),u._visibility&2?Et(e,t,a,i):fl(e,t)):(n&&c!==null&&c.memoizedState!==null&&Mu(t),u._visibility&2?Et(e,t,a,i):(u._visibility|=2,Zi(e,t,a,i,(t.subtreeFlags&10256)!==0||!1))),l&2048&&zs(c,t);break;case 24:Et(e,t,a,i),l&2048&&As(t.alternate,t);break;case 30:n&&(l=t.alternate,l!==null&&(la(l.child,!0),la(t.child,!0))),Et(e,t,a,i);break;default:Et(e,t,a,i)}}function Zi(e,t,a,i,n){for(n=n&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var l=e,u=t,c=a,o=i,s=u.flags;switch(u.tag){case 0:case 11:case 15:Zi(l,u,c,o,n),Ll(8,u);break;case 23:break;case 22:var m=u.stateNode;u.memoizedState!==null?m._visibility&2?Zi(l,u,c,o,n):fl(l,u):(m._visibility|=2,Zi(l,u,c,o,n)),n&&s&2048&&zs(u.alternate,u);break;case 24:Zi(l,u,c,o,n),n&&s&2048&&As(u.alternate,u);break;default:Zi(l,u,c,o,n)}t=t.sibling}}function fl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,i=t,n=i.flags;switch(i.tag){case 22:fl(a,i),n&2048&&zs(i.alternate,i);break;case 24:fl(a,i),n&2048&&As(i.alternate,i);break;default:fl(a,i)}t=t.sibling}}var gi=8192;function pi(e,t,a){if(e.subtreeFlags&gi)for(e=e.child;e!==null;)Em(e,t,a),e=e.sibling}function Em(e,t,a){switch(e.tag){case 26:pi(e,t,a),e.flags&gi&&(e.memoizedState!==null?Db(a,qt,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&d0(a,e)));break;case 5:pi(e,t,a),e.flags&gi&&(e=e.stateNode,(t&335544128)===t&&d0(a,e));break;case 3:case 4:var i=qt;qt=zl(e.stateNode.containerInfo),pi(e,t,a),qt=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=gi,gi=16777216,pi(e,t,a),gi=i):pi(e,t,a));break;case 30:if((e.flags&gi)!==0&&(i=e.memoizedProps.name,i!=null&&i!=="auto")){var n=e.stateNode;n.paired=null,gt===null&&(gt=new Map),gt.set(i,n)}pi(e,t,a);break;default:pi(e,t,a)}}function zm(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Jn(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var i=t[a];Ue=i,Cm(i,e)}zm(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Am(e),e=e.sibling}function Am(e){switch(e.tag){case 0:case 11:case 15:Jn(e),e.flags&2048&&ui(9,e,e.return);break;case 3:Jn(e);break;case 12:Jn(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Ou(e)):Jn(e);break;default:Jn(e)}}function Ou(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var i=t[a];Ue=i,Cm(i,e)}zm(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:ui(8,t,t.return),Ou(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,Ou(t));break;default:Ou(t)}e=e.sibling}}function Cm(e,t){for(;Ue!==null;){var a=Ue;switch(a.tag){case 0:case 11:case 15:ui(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var i=a.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Bl(a.memoizedState.cache)}if(i=a.child,i!==null)i.return=a,Ue=i;else e:for(a=e;Ue!==null;){i=Ue;var n=i.sibling,l=i.return;if(bm(i),i===a){Ue=null;break e}if(n!==null){n.return=l,Ue=n;break e}Ue=l}}}var Cv={getCacheForType:function(e){var t=Ye(Ee),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a},cacheSignal:function(){return Ye(Ee).controller.signal}},Mv=typeof WeakMap=="function"?WeakMap:Map,W=0,ce=null,J=null,$=0,te=0,pt=null,Qa=!1,Rn=!1,Cs=!1,Sa=0,xe=0,ci=0,Si=0,lc=0,vt=0,_n=0,pl=null,ut=null,Sr=!1,zc=0,Mm=0,uc=1/0,cc=null,Pa=null,ve=0,Gt=null,Oi=null,na=0,Tr=0,Nr=null,Om=null,mn=null,hn=null,gn=null,ml=0,Du=null;function _t(){return(W&2)!==0&&$!==0?$&-$:B.T!==null?Os():U0()}function Dm(){if(vt===0)if(($&536870912)===0||X){var e=eu;eu<<=1,(eu&3932160)===0&&(eu=262144),vt=e}else vt=536870912;return e=Xe.current,e!==null&&(e.flags|=32),vt}function wn(e,t){if(t!=null){var a=e.stateNode,i=a.ref;i===null&&(i=a.ref=Pm(ya(e.memoizedProps,a))),hn===null&&(hn=[]),hn.push(t.bind(null,i))}}function rt(e,t,a){(e===ce&&(te===2||te===9)||e.cancelPendingCommit!==null)&&(Sn(e,0),Xa(e,$,vt,!1)),Rl(e,a),((W&2)===0||e!==ce)&&(e===ce&&((W&2)===0&&(Si|=a),xe===4&&Xa(e,$,vt,!1)),ca(e))}function km(e,t,a){if((W&6)!==0)throw Error(y(327));var i=!a&&(t&127)===0&&(t&e.expiredLanes)===0||kl(e,t),n=i?kv(e,t):So(e,t,!0),l=i;do{if(n===0){Rn&&!i&&Xa(e,t,0,!1);break}else{if(a=e.current.alternate,l&&!Ov(a)){n=So(e,t,!1),l=!1;continue}if(n===2){if(l=t,e.errorRecoveryDisabledLanes&l)var u=0;else u=e.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){t=u;e:{var c=e;n=pl;var o=c.current.memoizedState.isDehydrated;if(o&&(Sn(c,u).flags|=256),u=So(c,u,!1),u!==2&&u!==6){if(Cs&&!o){c.errorRecoveryDisabledLanes|=l,Si|=l,n=4;break e}l=ut,ut=n,l!==null&&(ut===null?ut=l:ut.push.apply(ut,l))}n=u}if(l=!1,n!==2)continue}}if(n===1){Sn(e,0),Xa(e,t,0,!0);break}e:{switch(i=e,l=n,l){case 0:case 1:throw Error(y(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Xa(i,t,vt,!Qa);break e;case 2:ut=null;break;case 3:case 5:break;default:throw Error(y(329))}if((t&62914560)===t&&(n=zc+300-bt(),10<n)){if(Xa(i,t,vt,!Qa),pc(i,0,!0)!==0)break e;na=t,i.timeoutHandle=ks(qf.bind(null,i,a,ut,cc,Sr,t,vt,Si,_n,Qa,l,"Throttled",-0,0),n);break e}qf(i,a,ut,cc,Sr,t,vt,Si,_n,Qa,l,null,-0,0)}}break}while(!0);ca(e)}function qf(e,t,a,i,n,l,u,c,o,s,m,g,f,h){e.timeoutHandle=-1;var x=t.subtreeFlags,S=(l&335544064)===l;if(g=null,(S||x&8192||(x&16785408)===16785408)&&(g={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ea},gt=null,Em(t,l,g),S&&(x=g,S=e.containerInfo,S=(S.nodeType===9?S:S.ownerDocument).__reactViewTransition,S!=null&&(x.count++,x.waitingForViewTransition=!0,x=Al.bind(x),S.finished.then(x,x))),x=(l&62914560)===l?zc-bt():(l&4194048)===l?Mm-bt():0,x=kb(g,x),x!==null)){na=l,e.cancelPendingCommit=x(Gf.bind(null,e,t,l,a,i,n,u,c,o,s,m,g,null,f,h)),Xa(e,l,u,!s);return}Gf(e,t,l,a,i,n,u,c,o,s,m,g)}function Ov(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var i=0;i<a.length;i++){var n=a[i],l=n.getSnapshot;n=n.value;try{if(!wt(l(),n))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Xa(e,t,a,i){t=M0(e,t),t&=~lc,t&=~Si,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var n=t;0<n;){var l=31-xt(n),u=1<<l;i[l]=-1,n&=~u}a!==0&&D0(e,a,t)}function Ac(){return(W&6)===0?(ql(0,!1),!1):!0}function Ms(){if(J!==null){if(te===0)var e=J.return;else e=J,ha=Hi=null,ps(e),dn=null,_l=0,e=J;for(;e!==null;)cm(e.alternate,e),e=e.return;J=null}}function Sn(e,t){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,Pv(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),na=0,Ms(),ce=e,J=a=ga(e.current,null),$=t,te=0,pt=null,Qa=!1,Rn=kl(e,t),Cs=!1,_n=vt=lc=Si=ci=xe=0,ut=pl=null,Sr=!1,Sa=M0(e,t),bc(),a}function Rm(e,t){G=null,B.H=Pu,t===Dn||t===_c?(t=pf(),te=3):t===ls?(t=pf(),te=4):te=t===_s?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,pt=t,J===null&&(xe=1,ec(e,Ot(t,e.current)))}function Um(){var e=Xe.current;return e===null?!0:($&4194048)===$?Fe===null:($&62914560)===$||($&536870912)!==0?e===Fe:!1}function Hm(){var e=B.H;return B.H=Pu,e===null?Pu:e}function Bm(){var e=B.A;return B.A=Cv,e}function oc(){xe=4,Qa||($&4194048)!==$&&Xe.current!==null||(Rn=!0),(ci&134217727)===0&&(Si&134217727)===0||ce===null||Xa(ce,$,vt,!1)}function So(e,t,a){var i=W;W|=2;var n=Hm(),l=Bm();(ce!==e||$!==t)&&(cc=null,Sn(e,t)),t=!1;var u=xe;e:do try{if(te!==0&&J!==null){var c=J,o=pt;switch(te){case 8:Ms(),u=6;break e;case 3:case 2:case 9:case 6:Xe.current===null&&(t=!0);var s=te;if(te=0,pt=null,un(e,c,o,s),a&&Rn){u=0;break e}break;default:s=te,te=0,pt=null,un(e,c,o,s)}}Dv(),u=xe;break}catch(m){Rm(e,m)}while(!0);return t&&e.shellSuspendCounter++,ha=Hi=null,W=i,B.H=n,B.A=l,J===null&&(ce=null,$=0,bc()),u}function Dv(){for(;J!==null;)Vm(J)}function kv(e,t){var a=W;W|=2;var i=Hm(),n=Bm();ce!==e||$!==t?(cc=null,uc=bt()+500,Sn(e,t)):Rn=kl(e,t);e:do try{if(te!==0&&J!==null){t=J;var l=pt;t:switch(te){case 1:te=0,pt=null,un(e,t,l,1);break;case 2:case 9:if(ff(l)){te=0,pt=null,Yf(t);break}t=function(){te!==2&&te!==9||ce!==e||(te=7),ca(e)},l.then(t,t);break e;case 3:te=7;break e;case 4:te=5;break e;case 7:ff(l)?(te=0,pt=null,Yf(t)):(te=0,pt=null,un(e,t,l,7));break;case 5:var u=null;switch(J.tag){case 26:u=J.memoizedState;case 5:case 27:var c=J;if(u?rh(u):c.stateNode.complete){te=0,pt=null;var o=c.sibling;if(o!==null)J=o;else{var s=c.return;s!==null?(J=s,Cc(s)):J=null}break t}}te=0,pt=null,un(e,t,l,5);break;case 6:te=0,pt=null,un(e,t,l,6);break;case 8:Ms(),xe=6;break e;default:throw Error(y(462))}}Rv();break}catch(m){Rm(e,m)}while(!0);return ha=Hi=null,B.H=i,B.A=n,W=a,J!==null?0:(ce=null,$=0,bc(),xe)}function Rv(){for(;J!==null&&!Wg();)Vm(J)}function Vm(e){var t=um(e.alternate,e,Sa);e.memoizedProps=e.pendingProps,t===null?Cc(e):J=t}function Yf(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=Cf(a,t,t.pendingProps,t.type,void 0,$);break;case 11:t=Cf(a,t,t.pendingProps,t.type.render,t.ref,$);break;case 5:ps(t);var i=t;i===Be&&(X?(Zu(i),i.tag===5&&i.stateNode!=null&&(de=i.stateNode)):(Zu(i),X=!0));default:cm(a,t),t=J=op(t,Sa),t=um(a,t,Sa)}e.memoizedProps=e.pendingProps,t===null?Cc(e):J=t}function un(e,t,a,i){ha=Hi=null,ps(t),dn=null,_l=0;var n=t.return;try{if(_v(e,n,t,a,$)){xe=1,ec(e,Ot(a,e.current)),J=null;return}}catch(l){if(n!==null)throw J=n,l;xe=1,ec(e,Ot(a,e.current)),J=null;return}t.flags&32768?(X||i===1?e=!0:Rn||($&536870912)!==0?e=!1:(Qa=e=!0,(i===2||i===9||i===3||i===6)&&(i=Xe.current,i!==null&&i.tag===13&&(i.flags|=16384))),Lm(t,e)):Cc(t)}function Cc(e){var t=e;do{if((t.flags&32768)!==0){Lm(t,Qa);return}e=t.return;var a=Nv(t.alternate,t,Sa);if(a!==null){J=a;return}if(t=t.sibling,t!==null){J=t;return}J=t=e}while(t!==null);xe===0&&(xe=5)}function Lm(e,t){do{var a=Ev(e.alternate,e);if(a!==null){a.flags&=32767,J=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){J=e;return}J=e=a}while(e!==null);xe=6,J=null}function Gf(e,t,a,i,n,l,u,c,o,s,m,g){e.cancelPendingCommit=null;do Mc();while(ve!==0);if((W&6)!==0)throw Error(y(327));if(t!==null){if(t===e.current)throw Error(y(177));e===ce&&(J=ce=null,$=0),Oi=t,Gt=e,na=a,Nr=n,Om=i,Uv(e,t,a,u,c,o,g)}}function Uv(e,t,a,i,n,l,u){var c=t.lanes|t.childLanes;if(Tr=c,c|=Pr,c1(e,a,c,i,n,l),hn=null,(a&335544064)===a?(gn=rv(e),i=10262):(gn=null,i=10256),(t.subtreeFlags&i)!==0||(t.flags&i)!==0?(e.callbackNode=null,e.callbackPriority=0,Yv(Yu,function(){return Cr(),null})):(e.callbackNode=null,e.callbackPriority=0),ic=!1,i=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||i){i=B.T,B.T=null,n=I.p,I.p=2,l=W,W|=4;try{zv(e,t,a)}finally{W=l,I.p=n,B.T=i}}ve=1,ic?mn=lb(u,e.containerInfo,gn,Er,zr,Bv,Ar,Cr,Hv,null,null):(Er(),zr(),Ar())}function Hv(e){if(ve!==0){var t=Gt.onRecoverableError;t(e,{componentStack:null})}}function Bv(){ve===3&&(ve=0,Tm(Oi,Gt),ve=4)}function Er(){if(ve===1){ve=0;var e=Gt,t=Oi,a=na,i=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||i){i=B.T,B.T=null;var n=I.p;I.p=2;var l=W;W|=4;try{tl=nc=!1,wm(t,e,a),a=kr;var u=ep(e.containerInfo),c=a.focusedElem,o=a.selectionRange;if(u!==c&&c&&c.ownerDocument&&P0(c.ownerDocument.documentElement,c)){if(o!==null&&Ir(c)){var s=o.start,m=o.end;if(m===void 0&&(m=s),"selectionStart"in c)c.selectionStart=s,c.selectionEnd=Math.min(m,c.value.length);else{var g=c.ownerDocument||document,f=g&&g.defaultView||window;if(f.getSelection){var h=f.getSelection(),x=c.textContent.length,S=Math.min(o.start,x),N=o.end===void 0?S:Math.min(o.end,x);!h.extend&&S>N&&(u=N,N=S,S=u);var d=nf(c,S),r=nf(c,N);if(d&&r&&(h.rangeCount!==1||h.anchorNode!==d.node||h.anchorOffset!==d.offset||h.focusNode!==r.node||h.focusOffset!==r.offset)){var p=g.createRange();p.setStart(d.node,d.offset),h.removeAllRanges(),S>N?(h.addRange(p),h.extend(r.node,r.offset)):(p.setEnd(r.node,r.offset),h.addRange(p))}}}}for(g=[],h=c;h=h.parentNode;)h.nodeType===1&&g.push({element:h,left:h.scrollLeft,top:h.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<g.length;c++){var v=g[c];v.element.scrollLeft=v.left,v.element.scrollTop=v.top}}An=!!Dr,kr=Dr=null}finally{W=l,I.p=n,B.T=i}}e.current=t,ve=2}}function zr(){if(ve===2){ve=0;var e=Gt,t=Oi,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=B.T,B.T=null;var i=I.p;I.p=2;var n=W;W|=4;try{gm(e,t.alternate,t)}finally{W=n,I.p=i,B.T=a}}ve=3}}function Ar(){if(ve===4||ve===3){ve=0;var e=mn;mn=null,Ig();var t=Gt,a=Oi,i=na,n=Om,l=(i&335544064)===i?10262:10256;if((a.subtreeFlags&l)!==0||(a.flags&l)!==0?ve=5:(ve=0,Oi=Gt=null,qm(t,t.pendingLanes)),l=t.pendingLanes,l===0&&(Pa=null),Zr(i),a=a.stateNode,yt&&typeof yt.onCommitFiberRoot=="function")try{yt.onCommitFiberRoot(Dl,a,void 0,(a.current.flags&128)===128)}catch{}if(n!==null){a=B.T,l=I.p,I.p=2,B.T=null;try{for(var u=t.onRecoverableError,c=0;c<n.length;c++){var o=n[c];u(o.value,{componentStack:o.stack})}}finally{B.T=a,I.p=l}}if(n=hn,u=gn,gn=null,n!==null&&(hn=null,u===null&&(u=[]),e!==null))for(o=0;o<n.length;o++)a=(0,n[o])(u),a!==void 0&&e.finished.finally(a);(na&3)!==0&&Mc(),ca(t),l=t.pendingLanes,(i&261930)!==0&&(l&42)!==0?t===Du?ml++:(ml=0,Du=t):(ml=0,Du=null),ql(0,!1)}}function qm(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Bl(t)))}function Mc(){return mn!==null&&(mn.skipTransition(),mn=null),Er(),zr(),Ar(),Cr()}function Cr(){if(ve!==5)return!1;var e=Gt,t=Tr;Tr=0;var a=Zr(na),i=B.T,n=I.p;try{I.p=32>a?32:a,B.T=null,a=Nr,Nr=null;var l=Gt,u=na;if(ve=0,Oi=Gt=null,na=0,(W&6)!==0)throw Error(y(331));var c=W;if(W|=4,Am(l.current),Nm(l,l.current,u,a),W=c,ql(0,!1),yt&&typeof yt.onPostCommitFiberRoot=="function")try{yt.onPostCommitFiberRoot(Dl,l)}catch{}return!0}finally{I.p=n,B.T=i,qm(e,t)}}function jf(e,t,a){t=Ot(a,t),t=or(e.stateNode,t,2),e=Fa(e,t,2),e!==null&&(Rl(e,2),ca(e))}function ie(e,t,a){if(e.tag===3)jf(e,e,a);else for(;t!==null;){if(t.tag===3){jf(t,e,a);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Pa===null||!Pa.has(i))){e=Ot(a,e),a=tm(2),i=Fa(t,a,2),i!==null&&(am(a,i,t,e),Rl(i,2),ca(i));break}}t=t.return}}function To(e,t,a){var i=e.pingCache;if(i===null){i=e.pingCache=new Mv;var n=new Set;i.set(t,n)}else n=i.get(t),n===void 0&&(n=new Set,i.set(t,n));n.has(a)||(Cs=!0,n.add(a),e=Vv.bind(null,e,t,a),t.then(e,e))}function Vv(e,t,a){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,ce===e&&($&a)===a&&((xe===4||xe===3&&($&62914560)===$&&300>bt()-zc)&&(W&2)===0?Sn(e,0):lc|=a,_n===$&&(_n=0)),ca(e)}function Ym(e,t){t===0&&(t=O0()),e=Ui(e,t),e!==null&&(Rl(e,t),ca(e))}function Lv(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),Ym(e,a)}function qv(e,t){var a=0;switch(e.tag){case 31:case 13:var i=e.stateNode,n=e.memoizedState;n!==null&&(a=n.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(y(314))}i!==null&&i.delete(t),Ym(e,a)}function Yv(e,t){return Qr(e,t)}var Tn=null,Ki=null,Mr=!1,rc=!1,No=!1,Za=0;function ca(e){e!==Ki&&e.next===null&&(Ki===null?Tn=Ki=e:Ki=Ki.next=e),rc=!0,Mr||(Mr=!0,jv())}function ql(e,t){if(!No&&rc){No=!0;do for(var a=!1,i=Tn;i!==null;){if(!t)if(e!==0){var n=i.pendingLanes;if(n===0)var l=0;else{var u=i.suspendedLanes,c=i.pingedLanes;l=(1<<31-xt(42|e)+1)-1,l&=n&~(u&~c),l=l&201326741?l&201326741|1:l?l|2:0}l!==0&&(a=!0,Qf(i,l))}else l=$,l=pc(i,i===ce?l:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(l&3)===0||kl(i,l)||(a=!0,Qf(i,l));i=i.next}while(a);No=!1}}function Gv(){Gm()}function Gm(){rc=Mr=!1;var e=0;Za!==0&&Iv()&&(e=Za);for(var t=bt(),a=null,i=Tn;i!==null;){var n=i.next,l=jm(i,t);l===0?(i.next=null,a===null?Tn=n:a.next=n,n===null&&(Ki=a)):(a=i,(e!==0||(l&3)!==0)&&(rc=!0)),i=n}ve!==0&&ve!==5||ql(e,!1),Za!==0&&(Za=0)}function jm(e,t){for(var a=e.suspendedLanes,i=e.pingedLanes,n=e.expirationTimes,l=e.pendingLanes&-62914561;0<l;){var u=31-xt(l),c=1<<u,o=n[u];o===-1?((c&a)===0||(c&i)!==0)&&(n[u]=u1(c,t)):o<=t&&(e.expiredLanes|=c),l&=~c}if(t=ce,a=$,a=pc(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,a===0||e===t&&(te===2||te===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&ao(i),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||kl(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(i!==null&&ao(i),Zr(a)){case 2:case 8:a=A0;break;case 32:a=Yu;break;case 268435456:a=C0;break;default:a=Yu}return i=Qm.bind(null,e),a=Qr(a,i),e.callbackPriority=t,e.callbackNode=a,t}return i!==null&&i!==null&&ao(i),e.callbackPriority=2,e.callbackNode=null,2}function Qm(e,t){if(ve!==0&&ve!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Mc()&&e.callbackNode!==a)return null;var i=$;return i=pc(e,e===ce?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(km(e,i,t),jm(e,bt()),e.callbackNode!=null&&e.callbackNode===a?Qm.bind(null,e):null)}function Qf(e,t){if(Mc())return null;km(e,t,!0)}function jv(){eb(function(){(W&6)!==0?Qr(z0,Gv):Gm()})}function Os(){if(Za===0){var e=zi;e===0&&(e=Pl,Pl<<=1,(Pl&261888)===0&&(Pl=256)),Za=e}return Za}function Xf(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:xu(e)}function Qv(e,t,a,i,n){if(t==="submit"&&a&&a.stateNode===n){var l=Xf((n[dt]||null).action),u=i.submitter;u&&(t=(t=u[dt]||null)?Xf(t.formAction):u.getAttribute("formAction"),t!==null&&(l=t,u=null));var c=new hc("action","action",null,i,n);e.push({event:c,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(Za!==0){var o=new FormData(n,u);ur(a,{pending:!0,data:o,method:n.method,action:l},null,o)}}else typeof l=="function"&&(c.preventDefault(),o=new FormData(n,u),ur(a,{pending:!0,data:o,method:n.method,action:l},l,o))},currentTarget:n}]})}}for(mu=0;mu<$o.length;mu++)hu=$o[mu],Zf=hu.toLowerCase(),Kf=hu[0].toUpperCase()+hu.slice(1),jt(Zf,"on"+Kf);var hu,Zf,Kf,mu;jt(ap,"onAnimationEnd");jt(ip,"onAnimationIteration");jt(np,"onAnimationStart");jt("dblclick","onDoubleClick");jt("focusin","onFocus");jt("focusout","onBlur");jt(tv,"onTransitionRun");jt(av,"onTransitionStart");jt(iv,"onTransitionCancel");jt(lp,"onTransitionEnd");bn("onMouseEnter",["mouseout","mouseover"]);bn("onMouseLeave",["mouseout","mouseover"]);bn("onPointerEnter",["pointerout","pointerover"]);bn("onPointerLeave",["pointerout","pointerover"]);ki("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ki("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ki("onBeforeInput",["compositionend","keypress","textInput","paste"]);ki("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ki("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ki("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Tl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Xv=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Tl));function Xm(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var i=e[a],n=i.event;i=i.listeners;e:{var l=void 0;if(t)for(var u=i.length-1;0<=u;u--){var c=i[u],o=c.instance,s=c.currentTarget;if(c=c.listener,o!==l&&n.isPropagationStopped())break e;l=c,n.currentTarget=s;try{l(n)}catch(m){ju(m)}n.currentTarget=null,l=o}else for(u=0;u<i.length;u++){if(c=i[u],o=c.instance,s=c.currentTarget,c=c.listener,o!==l&&n.isPropagationStopped())break e;l=c,n.currentTarget=s;try{l(n)}catch(m){ju(m)}n.currentTarget=null,l=o}}}}function K(e,t){var a=t[qd];a===void 0&&(a=t[qd]=new Set);var i=e+"__bubble";a.has(i)||(Zm(t,e,2,!1),a.add(i))}function Eo(e,t,a){var i=0;t&&(i|=4),Zm(a,e,i,t)}var gu="_reactListening"+Math.random().toString(36).slice(2);function Ds(e){if(!e[gu]){e[gu]=!0,B0.forEach(function(a){a!=="selectionchange"&&(Xv.has(a)||Eo(a,!1,e),Eo(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[gu]||(t[gu]=!0,Eo("selectionchange",!1,t))}}function Zm(e,t,a,i){switch(gh(t)){case 2:var n=Bb;break;case 8:n=Vb;break;default:n=Ls}a=n.bind(null,t,a,e),n=void 0,!Xo||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(n=!0),i?n!==void 0?e.addEventListener(t,a,{capture:!0,passive:n}):e.addEventListener(t,a,!0):n!==void 0?e.addEventListener(t,a,{passive:n}):e.addEventListener(t,a,!1)}function zo(e,t,a,i,n){var l=i;if((t&1)===0&&(t&2)===0&&i!==null)e:for(;;){if(i===null)return;var u=i.tag;if(u===3||u===4){var c=i.stateNode.containerInfo;if(c===n)break;if(u===4)for(u=i.return;u!==null;){var o=u.tag;if((o===3||o===4)&&u.stateNode.containerInfo===n)return;u=u.return}for(;c!==null;){if(u=vi(c),u===null)return;if(o=u.tag,o===5||o===6||o===26||o===27){i=l=u;continue e}c=c.parentNode}}i=i.return}X0(function(){var s=l,m=Jr(a),g=[];e:{var f=up.get(e);if(f!==void 0){var h=hc,x=e;switch(e){case"keypress":if(wu(a)===0)break e;case"keydown":case"keyup":h=O1;break;case"focusin":x="focus",h=oo;break;case"focusout":x="blur",h=oo;break;case"beforeblur":case"afterblur":h=oo;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=Jd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=y1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=H1;break;case ap:case ip:case np:h=w1;break;case lp:h=V1;break;case"scroll":case"scrollend":h=v1;break;case"wheel":h=q1;break;case"copy":case"cut":case"paste":h=T1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=Fd;break;case"submit":h=R1;break;case"toggle":case"beforetoggle":h=G1}var S=(t&4)!==0,N=!S&&(e==="scroll"||e==="scrollend"),d=S?f!==null?f+"Capture":null:f;S=[];for(var r=s,p;r!==null;){var v=r;if(p=v.stateNode,v=v.tag,v!==5&&v!==26&&v!==27||p===null||d===null||(v=gl(r,d),v!=null&&S.push(Nl(r,v,p))),N)break;r=r.return}0<S.length&&(f=new h(f,x,null,a,m),g.push({event:f,listeners:S}))}}if((t&7)===0){e:{if(h=e==="mouseover"||e==="pointerover",f=e==="mouseout"||e==="pointerout",h&&a!==Qo&&(x=a.relatedTarget||a.fromElement)&&(vi(x)||x[Mn]))break e;(f||h)&&(x=m.window===m?m:(h=m.ownerDocument)?h.defaultView||h.parentWindow:window,f?(h=a.relatedTarget||a.toElement,f=s,h=h?vi(h):null,h!==null&&(N=Ol(h),S=h.tag,h!==N||S!==5&&S!==27&&S!==6)&&(h=null)):(f=null,h=s),f!==h&&(S=Jd,v="onMouseLeave",d="onMouseEnter",r="mouse",(e==="pointerout"||e==="pointerover")&&(S=Fd,v="onPointerLeave",d="onPointerEnter",r="pointer"),N=f==null?x:Pn(f),p=h==null?x:Pn(h),x=new S(v,r+"leave",f,a,m),x.target=N,x.relatedTarget=p,v=null,vi(m)===s&&(S=new S(d,r+"enter",h,a,m),S.target=p,S.relatedTarget=N,v=S),N=v,S=f&&h?Do(f,h,Zv):null,f!==null&&Jf(g,x,f,S,!1),h!==null&&N!==null&&Jf(g,N,h,S,!0)))}e:{if(f=s?Pn(s):window,h=f.nodeName&&f.nodeName.toLowerCase(),h==="select"||h==="input"&&f.type==="file")var T=ef;else if(Pd(f))if(W0)T=I1;else{T=F1;var D=$1}else h=f.nodeName,!h||h.toLowerCase()!=="input"||f.type!=="checkbox"&&f.type!=="radio"?s&&Kr(s.elementType)&&(T=ef):T=W1;if(T&&(T=T(e,s))){F0(g,T,a,m);break e}D&&D(e,f,s)}switch(D=s?Pn(s):window,e){case"focusin":(Pd(D)||D.contentEditable==="true")&&(Pi=D,Ko=s,nl=null);break;case"focusout":nl=Ko=Pi=null;break;case"mousedown":Jo=!0;break;case"contextmenu":case"mouseup":case"dragend":Jo=!1,lf(g,a,m);break;case"selectionchange":if(ev)break;case"keydown":case"keyup":lf(g,a,m)}var b;if(Wr)e:{switch(e){case"compositionstart":var _="onCompositionStart";break e;case"compositionend":_="onCompositionEnd";break e;case"compositionupdate":_="onCompositionUpdate";break e}_=void 0}else Ii?J0(e,a)&&(_="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(_="onCompositionStart");_&&(K0&&a.locale!=="ko"&&(Ii||_!=="onCompositionStart"?_==="onCompositionEnd"&&Ii&&(b=Z0()):(Ga=m,$r="value"in Ga?Ga.value:Ga.textContent,Ii=!0)),D=sc(s,_),0<D.length&&(_=new $d(_,e,null,a,m),g.push({event:_,listeners:D}),b?_.data=b:(b=$0(a),b!==null&&(_.data=b)))),(b=Q1?X1(e,a):Z1(e,a))&&(_=sc(s,"onBeforeInput"),0<_.length&&(D=new $d("onBeforeInput","beforeinput",null,a,m),g.push({event:D,listeners:_}),D.data=b)),Qv(g,e,s,a,m)}Xm(g,t)})}function Nl(e,t,a){return{instance:e,listener:t,currentTarget:a}}function sc(e,t){for(var a=t+"Capture",i=[];e!==null;){var n=e,l=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||l===null||(n=gl(e,a),n!=null&&i.unshift(Nl(e,n,l)),n=gl(e,t),n!=null&&i.push(Nl(e,n,l))),e.tag===3)return i;e=e.return}return[]}function Zv(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Jf(e,t,a,i,n){for(var l=t._reactName,u=[];a!==null&&a!==i;){var c=a,o=c.alternate,s=c.stateNode;if(c=c.tag,o!==null&&o===i)break;c!==5&&c!==26&&c!==27||s===null||(o=s,n?(s=gl(a,l),s!=null&&u.unshift(Nl(a,s,o))):n||(s=gl(a,l),s!=null&&u.push(Nl(a,s,o)))),a=a.return}u.length!==0&&e.push({event:t,listeners:u})}var Kv=/\r\n?/g,Jv=/\u0000|\uFFFD/g;function $f(e){return(typeof e=="string"?e:""+e).replace(Kv,`
`).replace(Jv,"")}function Km(e,t){return t=$f(t),$f(e)===t}function ae(e,t,a,i,n,l){switch(a){case"children":if(typeof i=="string")t==="body"||t==="textarea"&&i===""||yn(e,i);else if(typeof i=="number"||typeof i=="bigint")t!=="body"&&yn(e,""+i);else return;break;case"className":au(e,"class",i);break;case"tabIndex":au(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":au(e,a,i);break;case"style":Q0(e,i,l);return;case"data":if(t!=="object"){au(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(a);break}i=xu(i),e.setAttribute(a,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof l=="function"&&(a==="formAction"?(t!=="input"&&ae(e,t,"name",n.name,n,null),ae(e,t,"formEncType",n.formEncType,n,null),ae(e,t,"formMethod",n.formMethod,n,null),ae(e,t,"formTarget",n.formTarget,n,null)):(ae(e,t,"encType",n.encType,n,null),ae(e,t,"method",n.method,n,null),ae(e,t,"target",n.target,n,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(a);break}i=xu(i),e.setAttribute(a,i);break;case"onClick":i!=null&&(e.onclick=ea);return;case"onScroll":i!=null&&K("scroll",e);return;case"onScrollEnd":i!=null&&K("scrollend",e);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(y(61));if(a=i.__html,a!=null){if(n.children!=null)throw Error(y(60));l?.__html!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}a=xu(i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(a,i):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":i===!0?e.setAttribute(a,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(a,i):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(a,i):e.removeAttribute(a);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(a):e.setAttribute(a,i);break;case"popover":K("beforetoggle",e),K("toggle",e),yu(e,"popover",i);break;case"xlinkActuate":fa(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":fa(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":fa(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":fa(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":fa(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":fa(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":fa(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":fa(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":fa(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":yu(e,"is",i);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=h1.get(a)||a,yu(e,a,i);else return}F=!0}function Or(e,t,a,i,n,l){switch(a){case"style":Q0(e,i,l);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(y(61));if(a=i.__html,a!=null){if(n.children!=null)throw Error(y(60));l?.__html!==a&&(e.innerHTML=a)}}break;case"children":if(typeof i=="string")yn(e,i);else if(typeof i=="number"||typeof i=="bigint")yn(e,""+i);else return;break;case"onScroll":i!=null&&K("scroll",e);return;case"onScrollEnd":i!=null&&K("scrollend",e);return;case"onClick":i!=null&&(e.onclick=ea);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!V0.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(n=a.endsWith("Capture"),l=a.slice(2,n?a.length-7:void 0),t=e[dt]||null,t=t!=null?t[a]:null,typeof t=="function"&&e.removeEventListener(l,t,n),typeof i=="function")){typeof t!="function"&&t!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(l,i,n);break e}F=!0,a in e?e[a]=i:i===!0?e.setAttribute(a,""):yu(e,a,i)}return}F=!0}function Qe(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":K("error",e),K("load",e);var i=!1,n=!1,l;for(l in a)if(a.hasOwnProperty(l)){var u=a[l];if(u!=null)switch(l){case"src":i=!0;break;case"srcSet":n=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(y(137,t));default:ae(e,t,l,u,a,null)}}n&&ae(e,t,"srcSet",a.srcSet,a,null),i&&ae(e,t,"src",a.src,a,null);return;case"input":K("invalid",e);var c=l=u=n=null,o=null,s=null;for(i in a)if(a.hasOwnProperty(i)){var m=a[i];if(m!=null)switch(i){case"name":n=m;break;case"type":u=m;break;case"checked":o=m;break;case"defaultChecked":s=m;break;case"value":l=m;break;case"defaultValue":c=m;break;case"children":case"dangerouslySetInnerHTML":if(m!=null)throw Error(y(137,t));break;default:ae(e,t,i,m,a,null)}}Y0(e,l,c,o,s,u,n,!1);return;case"select":K("invalid",e),i=u=l=null;for(n in a)if(a.hasOwnProperty(n)&&(c=a[n],c!=null))switch(n){case"value":l=c;break;case"defaultValue":u=c;break;case"multiple":i=c;default:ae(e,t,n,c,a,null)}t=l,a=u,e.multiple=!!i,t!=null?on(e,!!i,t,!1):a!=null&&on(e,!!i,a,!0);return;case"textarea":K("invalid",e),l=n=i=null;for(u in a)if(a.hasOwnProperty(u)&&(c=a[u],c!=null))switch(u){case"value":i=c;break;case"defaultValue":n=c;break;case"children":l=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(y(91));break;default:ae(e,t,u,c,a,null)}j0(e,i,n,l);return;case"option":for(o in a)a.hasOwnProperty(o)&&(i=a[o],i!=null)&&(o==="selected"?e.selected=i&&typeof i!="function"&&typeof i!="symbol":ae(e,t,o,i,a,null));return;case"dialog":K("beforetoggle",e),K("toggle",e),K("cancel",e),K("close",e);break;case"iframe":case"object":K("load",e);break;case"video":case"audio":for(i=0;i<Tl.length;i++)K(Tl[i],e);break;case"image":K("error",e),K("load",e);break;case"details":K("toggle",e);break;case"embed":case"source":case"link":K("error",e),K("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(s in a)if(a.hasOwnProperty(s)&&(i=a[s],i!=null))switch(s){case"children":case"dangerouslySetInnerHTML":throw Error(y(137,t));default:ae(e,t,s,i,a,null)}return;default:if(Kr(t)){for(m in a)a.hasOwnProperty(m)&&(i=a[m],i!==void 0&&Or(e,t,m,i,a,void 0));return}}for(c in a)a.hasOwnProperty(c)&&(i=a[c],i!=null&&ae(e,t,c,i,a,null))}var $v={};function Fv(e,t,a,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var n=null,l=null,u=null,c=null,o=null,s=null,m=null;for(h in a){var g=a[h];if(a.hasOwnProperty(h)&&g!=null)switch(h){case"checked":break;case"value":break;case"defaultValue":o=g;default:i.hasOwnProperty(h)||ae(e,t,h,null,i,g)}}for(var f in i){var h=i[f];if(g=a[f],i.hasOwnProperty(f)&&(h!=null||g!=null))switch(f){case"type":h!==g&&(F=!0),l=h;break;case"name":h!==g&&(F=!0),n=h;break;case"checked":h!==g&&(F=!0),s=h;break;case"defaultChecked":h!==g&&(F=!0),m=h;break;case"value":h!==g&&(F=!0),u=h;break;case"defaultValue":h!==g&&(F=!0),c=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(y(137,t));break;default:h!==g&&ae(e,t,f,h,i,g)}}jo(e,u,c,o,s,m,l,n);return;case"select":h=u=c=f=null;for(l in a)if(o=a[l],a.hasOwnProperty(l)&&o!=null)switch(l){case"value":break;case"multiple":h=o;default:i.hasOwnProperty(l)||ae(e,t,l,null,i,o)}for(n in i)if(l=i[n],o=a[n],i.hasOwnProperty(n)&&(l!=null||o!=null))switch(n){case"value":l!==o&&(F=!0),f=l;break;case"defaultValue":l!==o&&(F=!0),c=l;break;case"multiple":l!==o&&(F=!0),u=l;default:l!==o&&ae(e,t,n,l,i,o)}t=c,a=u,i=h,f!=null?on(e,!!a,f,!1):!!i!=!!a&&(t!=null?on(e,!!a,t,!0):on(e,!!a,a?[]:"",!1));return;case"textarea":h=f=null;for(c in a)if(n=a[c],a.hasOwnProperty(c)&&n!=null&&!i.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:ae(e,t,c,null,i,n)}for(u in i)if(n=i[u],l=a[u],i.hasOwnProperty(u)&&(n!=null||l!=null))switch(u){case"value":n!==l&&(F=!0),f=n;break;case"defaultValue":n!==l&&(F=!0),h=n;break;case"children":break;case"dangerouslySetInnerHTML":if(n!=null)throw Error(y(91));break;default:n!==l&&ae(e,t,u,n,i,l)}G0(e,f,h);return;case"option":for(var x in a)f=a[x],a.hasOwnProperty(x)&&f!=null&&!i.hasOwnProperty(x)&&(x==="selected"?e.selected=!1:ae(e,t,x,null,i,f));for(o in i)f=i[o],h=a[o],i.hasOwnProperty(o)&&f!==h&&(f!=null||h!=null)&&(o==="selected"?(f!==h&&(F=!0),e.selected=f&&typeof f!="function"&&typeof f!="symbol"):ae(e,t,o,f,i,h));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var S in a)f=a[S],a.hasOwnProperty(S)&&f!=null&&!i.hasOwnProperty(S)&&ae(e,t,S,null,i,f);for(s in i)if(f=i[s],h=a[s],i.hasOwnProperty(s)&&f!==h&&(f!=null||h!=null))switch(s){case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(y(137,t));break;default:ae(e,t,s,f,i,h)}return;default:if(Kr(t)){for(var N in a)f=a[N],a.hasOwnProperty(N)&&f!==void 0&&!i.hasOwnProperty(N)&&Or(e,t,N,void 0,i,f);for(m in i)f=i[m],h=a[m],!i.hasOwnProperty(m)||f===h||f===void 0&&h===void 0||Or(e,t,m,f,i,h);return}}for(var d in a)f=a[d],a.hasOwnProperty(d)&&f!=null&&!i.hasOwnProperty(d)&&ae(e,t,d,null,i,f);for(g in i)f=i[g],h=a[g],!i.hasOwnProperty(g)||f===h||f==null&&h==null||ae(e,t,g,f,i,h)}function Ff(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Wv(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,a=performance.getEntriesByType("resource"),i=0;i<a.length;i++){var n=a[i],l=n.transferSize,u=n.initiatorType,c=n.duration;if(l&&c&&Ff(u)){for(u=0,c=n.responseEnd,i+=1;i<a.length;i++){var o=a[i],s=o.startTime;if(s>c)break;var m=o.transferSize,g=o.initiatorType;m&&Ff(g)&&(o=o.responseEnd,u+=m*(o<c?1:(c-s)/(o-s)))}if(--i,t+=8*(l+u)/(n.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Dr=null,kr=null;function El(e){return e.nodeType===9?e:e.ownerDocument}function Wf(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Jm(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function $m(e,t,a,i){return a=El(a).createElement(e),a[qe]=i,a[dt]=t,Qe(a,e,t),He(a),a}function Rr(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Ao=null;function Iv(){var e=window.event;return e&&e.type==="popstate"?e===Ao?!1:(Ao=e,!0):(Ao=null,!1)}var ks=typeof setTimeout=="function"?setTimeout:void 0,Pv=typeof clearTimeout=="function"?clearTimeout:void 0,If=typeof Promise=="function"?Promise:void 0,Pf=typeof requestAnimationFrame=="function"?requestAnimationFrame:ks,eb=typeof queueMicrotask=="function"?queueMicrotask:typeof If<"u"?function(e){return If.resolve(null).then(e).catch(tb)}:ks;function tb(e){setTimeout(function(){throw e})}function ri(e){return e==="head"}function e0(e,t){var a=t,i=0;do{var n=a.nextSibling;if(e.removeChild(a),n&&n.nodeType===8)if(a=n.data,a==="/$"||a==="/&"){if(i===0){e.removeChild(n),Cn(t);return}i--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")i++;else if(a==="html")Mo(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,Mo(a);for(var l=a.firstChild;l;){var u=l.nextSibling,c=l.nodeName;l[Ul]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&l.rel.toLowerCase()==="stylesheet"||a.removeChild(l),l=u}}else a==="body"&&Mo(e.ownerDocument.body);a=n}while(a);Cn(t)}function t0(e,t){var a=e;e=0;do{var i=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),i&&i.nodeType===8)if(a=i.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=i}while(a)}function Fm(e,t,a){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(t=e.getClientRects(),t.length===1)var i=1;else for(var n=i=0;n<t.length;n++){var l=t[n];0<l.width&&0<l.height&&i++}i===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function Wm(e,t){e=e.style,t=t.style;var a=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(a=t.display,e.display=a==null||typeof a=="boolean"?"":a,a=t.margin,a!=null?e.margin=a:(a=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function Im(e,t,a){return a=a.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function Ur(e){var t=e.getBoundingClientRect(),a=getComputedStyle(e);return Im(t,a,e)}function ab(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var a=getComputedStyle(e);return Im(t,a,e)}function ib(e){return e.documentElement.clientHeight}function nb(e){this.addEventListener("load",e),this.addEventListener("error",e)}function lb(e,t,a,i,n,l,u,c,o){var s=t.nodeType===9?t:t.ownerDocument;try{var m=s.startViewTransition({update:function(){var f=s.defaultView,h=f.navigation&&f.navigation.transition,x=s.fonts.status;i();var S=[];if(x==="loaded"&&(ib(s),s.fonts.status==="loading"&&S.push(s.fonts.ready)),x=S.length,e!==null)for(var N=e.suspenseyImages,d=0,r=0;r<N.length;r++){var p=N[r];if(!p.complete){var v=p.getBoundingClientRect();if(0<v.bottom&&0<v.right&&v.top<f.innerHeight&&v.left<f.innerWidth){if(d+=sh(p),d>Uu){S.length=x;break}p=new Promise(nb.bind(p)),S.push(p)}}}if(0<S.length)return f=Promise.race([Promise.all(S),new Promise(function(T){return setTimeout(T,500)})]).then(n,n),(h?Promise.allSettled([h.finished,f]):f).then(l,l);if(n(),h)return h.finished.then(l,l);l()},types:a});s.__reactViewTransition=m;var g=[];return m.ready.then(function(){for(var f=s.documentElement.getAnimations({subtree:!0}),h=0;h<f.length;h++){var x=f[h],S=x.effect,N=S.pseudoElement;if(N!=null&&N.startsWith("::view-transition")){g.push(x),x=S.getKeyframes();for(var d=N=void 0,r=!0,p=0;p<x.length;p++){var v=x[p],T=v.width;if(N===void 0)N=T;else if(N!==T){r=!1;break}if(T=v.height,d===void 0)d=T;else if(d!==T){r=!1;break}delete v.width,delete v.height,v.transform==="none"&&delete v.transform}r&&N!==void 0&&d!==void 0&&(S.setKeyframes(x),r=getComputedStyle(S.target,S.pseudoElement),r.width!==N||r.height!==d)&&(r=x[0],r.width=N,r.height=d,r=x[x.length-1],r.width=N,r.height=d,S.setKeyframes(x))}}u()},function(f){s.__reactViewTransition===m&&(s.__reactViewTransition=null);try{typeof f=="object"&&f!==null&&f.name==="InvalidStateError"&&(f.message==="View transition was skipped because document visibility state is hidden."||f.message==="Skipping view transition because document visibility state has become hidden."||f.message==="Skipping view transition because viewport size changed."||f.message==="Transition was aborted because of invalid state")&&(f=null),f!==null&&o(f)}finally{i(),n(),u()}}),m.finished.finally(function(){for(var f=0;f<g.length;f++)g[f].cancel();s.__reactViewTransition===m&&(s.__reactViewTransition=null),c()}),m}catch{return i(),n(),u(),null}}function bi(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}bi.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:oe({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};bi.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,a=e.getAnimations({subtree:!0}),i=[],n=0;n<a.length;n++){var l=a[n].effect;l!==null&&l.target===e&&l.pseudoElement===t&&i.push(a[n])}return i};bi.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pm(e){return{name:e,group:new bi("group",e),imagePair:new bi("image-pair",e),old:new bi("old",e),new:new bi("new",e)}}function St(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}St.prototype.addEventListener=function(e,t,a){var i=null,n=null;if(!(a!=null&&typeof a!="boolean"&&(i=a.signal||null,i!==null&&i.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var l=this._eventListeners;if(eh(l,e,t,a)===-1){var u=this,c=t;a!=null&&typeof a!="boolean"&&a.once===!0&&(c=function(o){u.removeEventListener(e,t,a),typeof t=="function"?t.call(this,o):t.handleEvent(o)}),i!==null&&(n=u.removeEventListener.bind(u,e,t,a),i.addEventListener("abort",n,{once:!0}),n=i.removeEventListener.bind(i,"abort",n)),i=Nn(a),l.push({type:e,listener:t,optionsOrUseCapture:a,attachedListener:c,cleanup:n}),st(this._fragmentFiber.child,!1,ub,e,c,i)}this._eventListeners=l}};function ub(e,t,a,i){return Me(e).addEventListener(t,a,i),!1}St.prototype.removeEventListener=function(e,t,a){var i=this._eventListeners;if(i!==null&&(t=eh(i,e,t,a),t!==-1)){var n=i[t];a=n.attachedListener;var l=n.cleanup;n=Nn(n.optionsOrUseCapture),st(this._fragmentFiber.child,!1,cb,e,a,n),i.splice(t,1),l!==null&&l()}};function cb(e,t,a,i){return Me(e).removeEventListener(t,a,i),!1}function Nn(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function a0(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function eh(e,t,a,i){if(e.length===0)return-1;i=a0(i);for(var n=0;n<e.length;n++){var l=e[n];if(l.type===t&&l.listener===a&&a0(l.optionsOrUseCapture)===i)return n}return-1}St.prototype.dispatchEvent=function(e){var t=Di(this._fragmentFiber);if(t===null)return!0;t=Me(t);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var i=t.nodeType===9?t.createComment(""):document.createTextNode("");if(a)for(var n=0;n<a.length;n++){var l=a[n];i.addEventListener(l.type,l.attachedListener,Nn(l.optionsOrUseCapture))}if(t.appendChild(i),e=i.dispatchEvent(e),a)for(n=0;n<a.length;n++)l=a[n],i.removeEventListener(l.type,l.attachedListener,Nn(l.optionsOrUseCapture));return t.removeChild(i),e}return t.dispatchEvent(e)};St.prototype.focus=function(e){st(this._fragmentFiber.child,!0,th,e,void 0,void 0)};function th(e,t){return e.tag===6?!1:(e=Me(e),yb(e,t))}St.prototype.focusLast=function(e){var t=[];st(this._fragmentFiber.child,!0,Rs,t,void 0,void 0);for(var a=t.length-1;0<=a&&!th(t[a],e);a--);};function Rs(e,t){return t.push(e),!1}St.prototype.blur=function(){var e=Di(this._fragmentFiber);e!==null&&(e=Me(e),e=El(e).activeElement,e!==null&&st(this._fragmentFiber.child,!1,ob,e,void 0,void 0))};function ob(e,t){return e.tag===6?!1:(e=Me(e),e===t||e.contains(t)?(t.blur(),!0):!1)}St.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),st(this._fragmentFiber.child,!1,rb,e,void 0,void 0)};function rb(e,t){return e.tag===6||(e=Me(e),t.observe(e)),!1}St.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),st(this._fragmentFiber.child,!1,sb,e,void 0,void 0);for(var a=t=0;a<Yt.length;a++){var i=Yt[a];i.fragmentInstance===this&&i.observer===e?e.unobserve(i.instance):Yt[t++]=i}Yt.length=t}};function sb(e,t){return e.tag===6||(e=Me(e),t.unobserve(e)),!1}var Yt=[],Co=!1;function db(e,t,a){Yt.push({fragmentInstance:e,observer:t,instance:a}),Co||(Co=!0,xb(function(){Co=!1;var i=Yt;Yt=[];for(var n=0;n<i.length;n++){var l=i[n];l.observer.unobserve(l.instance)}}))}St.prototype.getClientRects=function(){var e=[];return st(this._fragmentFiber.child,!1,fb,e,void 0,void 0),e};function fb(e,t){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),t.push.apply(t,a.getClientRects())}else e=Me(e),t.push.apply(t,e.getClientRects());return!1}St.prototype.getRootNode=function(e){var t=Di(this._fragmentFiber);return t===null?this:Me(t).getRootNode(e)};St.prototype.compareDocumentPosition=function(e){var t=Di(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];st(this._fragmentFiber.child,!1,Rs,a,void 0,void 0);var i=Me(t);if(a.length===0){if(a=i,Rd(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(a=t)}t=this._fragmentFiber;var n=i=a.compareDocumentPosition(e);return a===e?n=Node.DOCUMENT_POSITION_CONTAINS:i&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=S0(t)[1],a===null?n=Node.DOCUMENT_POSITION_PRECEDING:(e=Me(a).compareDocumentPosition(e),n=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),n|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=Me(a[0]),n=Me(a[a.length-1]);var l=Rd(this._fragmentFiber)?t.parentElement:i;if(l==null)return Node.DOCUMENT_POSITION_DISCONNECTED;i=l.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,l=l.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY;var u=t.compareDocumentPosition(e),c=n.compareDocumentPosition(e),o=u&Node.DOCUMENT_POSITION_CONTAINED_BY||c&Node.DOCUMENT_POSITION_CONTAINED_BY;return c=i&&l&&u&Node.DOCUMENT_POSITION_FOLLOWING&&c&Node.DOCUMENT_POSITION_PRECEDING,t=i&&t===e||l&&n===e||o||c?Node.DOCUMENT_POSITION_CONTAINED_BY:!i&&t===e||!l&&n===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:u,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||pb(t,this._fragmentFiber,a[0],a[a.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function pb(e,t,a,i,n){var l=vi(n);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!l)e:{for(;l!==null;){if(l.tag===7&&(l===t||l.alternate===t)){a=!0;break e}l=l.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(l===null)return l=n.ownerDocument,n===l||n===l.documentElement||n===l.body;e:{for(l=t,t=Di(t);l!==null;){if(!(l.tag!==5&&l.tag!==3&&l.tag!==27||l!==t&&l.alternate!==t)){l=!0;break e}l=l.return}l=!1}return l}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!l)&&!(t=l===a)&&(t=Do(a,l,Ud),t===null?t=!1:(st(t,!0,jg,l,a),l=Ji,Ji=null,t=l!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!l)&&!(t=l===i)&&(t=Do(i,l,Ud),t===null?t=!1:(st(t,!0,Qg,l,i),l=Ji,Oo=Ji=null,t=l!==null)),t):!1}function i0(e,t){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}St.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(y(566));var t=[];st(this._fragmentFiber.child,!1,Rs,t,void 0,void 0);var a=e!==!1;if(t.length===0){var i=S0(this._fragmentFiber);if(i=a?i[1]||i[0]||Di(this._fragmentFiber):i[0]||i[1],i===null)return;if(i.tag===6){e=Me(i),i0(e,a);return}if(i=Me(i),i.nodeType!==9){if(i.nodeType===11){a="host"in i?i.host:null,a!==null&&a.scrollIntoView(e);return}i.scrollIntoView(e)}}for(i=a?t.length-1:0;i!==(a?-1:t.length);){var n=t[i];n.tag===6?(n=Me(n),i0(n,a)):Me(n).scrollIntoView(e),i+=a?-1:1}};function mb(e,t){return e=Me(e),ah(e,t),!1}function ah(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function ih(e,t){var a=t._eventListeners;if(a!==null)for(var i=0;i<a.length;i++){var n=a[i];e.addEventListener(n.type,n.attachedListener,Nn(n.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(l){for(var u=0,c=0;c<Yt.length;c++){var o=Yt[c];(o.fragmentInstance!==t||o.observer!==l||o.instance!==e)&&(Yt[u++]=o)}Yt.length=u,l.observe(e)}),ah(e,t))}function hb(e,t){var a=t._eventListeners;if(a!==null)for(var i=0;i<a.length;i++){var n=a[i];e.removeEventListener(n.type,n.attachedListener,Nn(n.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(l){typeof l.rootMargin=="string"?db(t,l,e):l.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function Hr(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Hr(a),mc(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function gb(e,t,a,i){for(;e.nodeType===1;){var n=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[Ul])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(l=e.getAttribute("rel"),l==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(l!==n.rel||e.getAttribute("href")!==(n.href==null||n.href===""?null:n.href)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin)||e.getAttribute("title")!==(n.title==null?null:n.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(l=e.getAttribute("src"),(l!==(n.src==null?null:n.src)||e.getAttribute("type")!==(n.type==null?null:n.type)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin))&&l&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var l=n.name==null?null:""+n.name;if(n.type==="hidden"&&e.getAttribute("name")===l)return e}else return e;if(e=kt(e.nextSibling),e===null)break}return null}function vb(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=kt(e.nextSibling),e===null))return null;return e}function nh(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=kt(e.nextSibling),e===null))return null;return e}function Br(e){return e.data==="$?"||e.data==="$~"}function Us(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function bb(e,t){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||a.readyState!=="loading")t();else{var i=function(){t(),a.removeEventListener("DOMContentLoaded",i)};a.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function kt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Vr=null;function n0(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(t===0)return kt(e.nextSibling);t--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||t++}e=e.nextSibling}return null}function l0(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(t===0)return e;t--}else a!=="/$"&&a!=="/&"||t++}e=e.previousSibling}return null}function yb(e,t){function a(){i=!0}if(e.ownerDocument.activeElement===e)return!0;var i=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return i}function xb(e){Pf(function(){Pf(function(t){return e(t)})})}function lh(e,t,a){switch(t=El(a),e){case"html":if(e=t.documentElement,!e)throw Error(y(452));return e;case"head":if(e=t.head,!e)throw Error(y(453));return e;case"body":if(e=t.body,!e)throw Error(y(454));return e;default:throw Error(y(451))}}function uh(e,t,a){for(var i in a){var n=a[i];a.hasOwnProperty(i)&&n!=null&&ae(e,t,i,null,$v,n)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===ea&&(e.onclick=null),mc(e)}function Mo(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);mc(e)}var Rt=new Map,u0=new Set;function zl(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Ea=I.d;I.d={f:_b,r:wb,D:Sb,C:Tb,L:Nb,m:Eb,X:Ab,S:zb,M:Cb};function _b(){var e=Ea.f(),t=Ac();return e||t}function wb(e){var t=On(e);t!==null&&t.tag===5&&t.type==="form"?Qp(t):Ea.r(e)}var Un=typeof document>"u"?null:document;function ch(e,t,a){var i=Un;if(i&&typeof t=="string"&&t){var n=Mt(t);n='link[rel="'+e+'"][href="'+n+'"]',typeof a=="string"&&(n+='[crossorigin="'+a+'"]'),u0.has(n)||(u0.add(n),e={rel:e,crossOrigin:a,href:t},i.querySelector(n)===null&&(t=i.createElement("link"),Qe(t,"link",e),He(t),i.head.appendChild(t)))}}function Sb(e){Ea.D(e),ch("dns-prefetch",e,null)}function Tb(e,t){Ea.C(e,t),ch("preconnect",e,t)}function Nb(e,t,a){Ea.L(e,t,a);var i=Un;if(i&&e&&t){var n='link[rel="preload"][as="'+Mt(t)+'"]';t==="image"&&a&&a.imageSrcSet?(n+='[imagesrcset="'+Mt(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(n+='[imagesizes="'+Mt(a.imageSizes)+'"]')):n+='[href="'+Mt(e)+'"]';var l=n;switch(t){case"style":l=En(e);break;case"script":l=Hn(e)}if(!(Rt.has(l)||(e=oe({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),Rt.set(l,e),i.querySelector(n)!==null||t==="style"&&i.querySelector(Yl(l))||t==="script"&&i.querySelector(Gl(l))))){var u=i.createElement("link");Qe(u,"link",e),t==="style"&&(u[Gu]=!0,u.onload=u.onerror=function(){H0(u)}),He(u),i.head.appendChild(u)}}}function Eb(e,t){Ea.m(e,t);var a=Un;if(a&&e){var i=t&&typeof t.as=="string"?t.as:"script",n='link[rel="modulepreload"][as="'+Mt(i)+'"][href="'+Mt(e)+'"]',l=n;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":l=Hn(e)}if(!Rt.has(l)&&(e=oe({rel:"modulepreload",href:e},t),Rt.set(l,e),a.querySelector(n)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Gl(l)))return}i=a.createElement("link"),Qe(i,"link",e),He(i),a.head.appendChild(i)}}}function zb(e,t,a){Ea.S(e,t,a);var i=Un;if(i&&e){var n=cn(i).hoistableStyles,l=En(e);t=t||"default";var u=n.get(l);if(!u){var c={loading:0,preload:null};if(u=i.querySelector(Yl(l)))c.loading=5;else{e=oe({rel:"stylesheet",href:e,"data-precedence":t},a),(a=Rt.get(l))&&Hs(e,a);var o=u=i.createElement("link");He(o),Qe(o,"link",e),o._p=new Promise(function(s,m){o.onload=s,o.onerror=m}),o.addEventListener("load",function(){c.loading|=1}),o.addEventListener("error",function(){c.loading|=2}),c.loading|=4,ku(u,t,i)}u={type:"stylesheet",instance:u,count:1,state:c},n.set(l,u)}}}function Ab(e,t){Ea.X(e,t);var a=Un;if(a&&e){var i=cn(a).hoistableScripts,n=Hn(e),l=i.get(n);l||(l=a.querySelector(Gl(n)),l||(e=oe({src:e,async:!0},t),(t=Rt.get(n))&&Bs(e,t),l=a.createElement("script"),He(l),Qe(l,"link",e),a.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},i.set(n,l))}}function Cb(e,t){Ea.M(e,t);var a=Un;if(a&&e){var i=cn(a).hoistableScripts,n=Hn(e),l=i.get(n);l||(l=a.querySelector(Gl(n)),l||(e=oe({src:e,async:!0,type:"module"},t),(t=Rt.get(n))&&Bs(e,t),l=a.createElement("script"),He(l),Qe(l,"link",e),a.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},i.set(n,l))}}function c0(e,t,a,i){var n=(n=Ka.current)?zl(n):null;if(!n)throw Error(y(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=En(a.href),t=cn(n).hoistableStyles,i=t.get(a),i||(i={type:"style",instance:null,count:0,state:null},t.set(a,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=En(a.href);var l=cn(n).hoistableStyles,u=l.get(e);if(u||(n=n.ownerDocument||n,u={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},l.set(e,u),(l=n.querySelector(Yl(e)))?l._p||(u.instance=l,u.state.loading=5):(l=Rt.get(e),l||(l={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Rt.set(e,l)),Mb(n,e,l,u.state))),t&&i===null)throw Error(y(528,""));return u}if(t&&i!==null)throw Error(y(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(a=Hn(a),t=cn(n).hoistableScripts,i=t.get(a),i||(i={type:"script",instance:null,count:0,state:null},t.set(a,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(y(444,e))}}function En(e){return'href="'+Mt(e)+'"'}function Yl(e){return'link[rel="stylesheet"]['+e+"]"}function oh(e){return oe({},e,{"data-precedence":e.precedence,precedence:null})}function Mb(e,t,a,i){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Gu]!==!0){i.loading=1;return}}else t=e.createElement("link"),t[Gu]=!0,t.onload=t.onerror=H0.bind(null,t),Qe(t,"link",a),He(t),e.head.appendChild(t);i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2})}function Hn(e){return'[src="'+Mt(e)+'"]'}function Gl(e){return"script[async]"+e}function o0(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+Mt(a.href)+'"]');if(i)return t.instance=i,He(i),i;var n=oe({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),He(i),Qe(i,"style",n),ku(i,a.precedence,e),t.instance=i;case"stylesheet":n=En(a.href);var l=e.querySelector(Yl(n));if(l)return t.state.loading|=4,t.instance=l,He(l),l;i=oh(a),(n=Rt.get(n))&&Hs(i,n),l=(e.ownerDocument||e).createElement("link"),He(l);var u=l;return u._p=new Promise(function(c,o){u.onload=c,u.onerror=o}),Qe(l,"link",i),t.state.loading|=4,ku(l,a.precedence,e),t.instance=l;case"script":return l=Hn(a.src),(n=e.querySelector(Gl(l)))?(t.instance=n,He(n),n):(i=a,(n=Rt.get(l))&&(i=oe({},a),Bs(i,n)),e=e.ownerDocument||e,n=e.createElement("script"),He(n),Qe(n,"link",i),e.head.appendChild(n),t.instance=n);case"void":return null;default:throw Error(y(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(i=t.instance,t.state.loading|=4,ku(i,a.precedence,e));return t.instance}function ku(e,t,a){for(var i=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),n=i.length?i[i.length-1]:null,l=n,u=0;u<i.length;u++){var c=i[u];if(c.dataset.precedence===t)l=c;else if(l!==n)break}l?l.parentNode.insertBefore(e,l.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function Hs(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Bs(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Ru=null;function r0(e,t,a){if(Ru===null){var i=new Map,n=Ru=new Map;n.set(a,i)}else n=Ru,i=n.get(a),i||(i=new Map,n.set(a,i));if(i.has(e))return i;for(i.set(e,null),a=a.getElementsByTagName(e),n=0;n<a.length;n++){var l=a[n];if(!(l[Ul]||l[qe]||e==="link"&&l.getAttribute("rel")==="stylesheet")&&l.namespaceURI!=="http://www.w3.org/2000/svg"){var u=l.getAttribute(t)||"";u=e+u;var c=i.get(u);c?c.push(l):i.set(u,[l])}}return i}function Lr(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function Ob(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function s0(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function rh(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function sh(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function d0(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=sh(t),e.suspenseyImages.push(t)),e=Rb.bind(e),t.decode().then(e,e))}function Db(e,t,a,i){if(a.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var n=En(i.href),l=t.querySelector(Yl(n));if(l){t=l._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Al.bind(e),t.then(e,e)),a.state.loading|=4,a.instance=l,He(l);return}l=t.ownerDocument||t,i=oh(i),(n=Rt.get(n))&&Hs(i,n),l=l.createElement("link"),He(l);var u=l;u._p=new Promise(function(c,o){u.onload=c,u.onerror=o}),Qe(l,"link",i),a.instance=l}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,t),(t=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=Al.bind(e),t.addEventListener("load",a),t.addEventListener("error",a))}}var Uu=0;function kb(e,t){return e.stylesheets&&e.count===0&&Hu(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var i=setTimeout(function(){if(e.stylesheets&&Hu(e,e.stylesheets),e.unsuspend){var l=e.unsuspend;e.unsuspend=null,l()}},6e4+t);0<e.imgBytes&&Uu===0&&(Uu=62500*Wv());var n=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Hu(e,e.stylesheets),e.unsuspend)){var l=e.unsuspend;e.unsuspend=null,l()}},(e.imgBytes>Uu?50:800)+t);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(n)}}:null}function dh(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Hu(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function Al(){this.count--,dh(this)}function Rb(){this.imgCount--,dh(this)}var dc=null;function Hu(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,dc=new Map,t.forEach(Ub,e),dc=null,Al.call(e))}function Ub(e,t){if(!(t.state.loading&4)){var a=dc.get(e);if(a)var i=a.get(null);else{a=new Map,dc.set(e,a);for(var n=e.querySelectorAll("link[data-precedence],style[data-precedence]"),l=0;l<n.length;l++){var u=n[l];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(a.set(u.dataset.precedence,u),i=u)}i&&a.set(null,i)}n=t.instance,u=n.getAttribute("data-precedence"),l=a.get(u)||i,l===i&&a.set(null,n),a.set(u,n),this.count++,i=Al.bind(this),n.addEventListener("load",i),n.addEventListener("error",i),l?l.parentNode.insertBefore(n,l.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(n,e.firstChild)),t.state.loading|=4}}var zn={$$typeof:Pt,Provider:null,Consumer:null,_currentValue:yi,_currentValue2:yi,_threadCount:0};function Hb(e,t,a,i,n,l,u,c,o){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=io(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=io(0),this.hiddenUpdates=io(null),this.identifierPrefix=i,this.onUncaughtError=n,this.onCaughtError=l,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=o,this.transitionTypes=null,this.incompleteTransitions=new Map}function fh(e,t,a,i,n,l,u,c,o,s,m,g){return e=new Hb(e,t,a,u,o,s,m,g,c),t=1,l===!0&&(t|=24),l=ot(3,null,null,t),e.current=l,l.stateNode=e,t=is(),t.refCount++,e.pooledCache=t,t.refCount++,l.memoizedState={element:i,isDehydrated:a,cache:t},us(l),e}function ph(e){return e?(e=an,e):an}function mh(e,t,a,i,n,l){n=ph(n),i.context===null?i.context=n:i.pendingContext=n,i=$a(t),i.payload={element:a},l=l===void 0?null:l,l!==null&&(i.callback=l),a=Fa(e,i,t),a!==null&&(rt(a,e,t),ul(a,e,t))}function f0(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function Vs(e,t){f0(e,t),(e=e.alternate)&&f0(e,t)}function hh(e){if(e.tag===13||e.tag===31){var t=Ui(e,67108864);t!==null&&rt(t,e,67108864),Vs(e,67108864)}}function p0(e){if(e.tag===13||e.tag===31){var t=_t();t=Xr(t);var a=Ui(e,t);a!==null&&rt(a,e,t),Vs(e,t)}}var An=!0;function Bb(e,t,a,i){var n=B.T;B.T=null;var l=I.p;try{I.p=2,Ls(e,t,a,i)}finally{I.p=l,B.T=n}}function Vb(e,t,a,i){var n=B.T;B.T=null;var l=I.p;try{I.p=8,Ls(e,t,a,i)}finally{I.p=l,B.T=n}}function Ls(e,t,a,i){if(An){var n=qr(i);if(n===null)zo(e,t,i,fc,a),m0(e,i);else if(qb(n,e,t,a,i))i.stopPropagation();else if(m0(e,i),t&4&&-1<Lb.indexOf(e)){for(;n!==null;){var l=On(n);if(l!==null)switch(l.tag){case 3:if(l=l.stateNode,l.current.memoizedState.isDehydrated){var u=mi(l.pendingLanes);if(u!==0){var c=l;for(c.pendingLanes|=2,c.entangledLanes|=2;u;){var o=1<<31-xt(u);c.entanglements[1]|=o,u&=~o}ca(l),(W&6)===0&&(uc=bt()+500,ql(0,!1))}}break;case 31:case 13:c=Ui(l,2),c!==null&&rt(c,l,2),Ac(),Vs(l,2)}if(l=qr(i),l===null&&zo(e,t,i,fc,a),l===n)break;n=l}n!==null&&i.stopPropagation()}else zo(e,t,i,null,a)}}function qr(e){return e=Jr(e),qs(e)}var fc=null;function qs(e){if(fc=null,e=vi(e),e!==null){var t=Ol(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=x0(t),e!==null)return e;e=null}else if(a===31){if(e=_0(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return fc=e,null}function gh(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Pg()){case z0:return 2;case A0:return 8;case Yu:case e1:return 32;case C0:return 268435456;default:return 32}default:return 32}}var Yr=!1,ei=null,ti=null,ai=null,Cl=new Map,Ml=new Map,qa=[],Lb="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function m0(e,t){switch(e){case"focusin":case"focusout":ei=null;break;case"dragenter":case"dragleave":ti=null;break;case"mouseover":case"mouseout":ai=null;break;case"pointerover":case"pointerout":Cl.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ml.delete(t.pointerId)}}function $n(e,t,a,i,n,l){return e===null||e.nativeEvent!==l?(e={blockedOn:t,domEventName:a,eventSystemFlags:i,nativeEvent:l,targetContainers:[n]},t!==null&&(t=On(t),t!==null&&hh(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,n!==null&&t.indexOf(n)===-1&&t.push(n),e)}function qb(e,t,a,i,n){switch(t){case"focusin":return ei=$n(ei,e,t,a,i,n),!0;case"dragenter":return ti=$n(ti,e,t,a,i,n),!0;case"mouseover":return ai=$n(ai,e,t,a,i,n),!0;case"pointerover":var l=n.pointerId;return Cl.set(l,$n(Cl.get(l)||null,e,t,a,i,n)),!0;case"gotpointercapture":return l=n.pointerId,Ml.set(l,$n(Ml.get(l)||null,e,t,a,i,n)),!0}return!1}function vh(e){var t=vi(e.target);if(t!==null){var a=Ol(t);if(a!==null){if(t=a.tag,t===13){if(t=x0(a),t!==null){e.blockedOn=t,Ld(e.priority,function(){p0(a)});return}}else if(t===31){if(t=_0(a),t!==null){e.blockedOn=t,Ld(e.priority,function(){p0(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Bu(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=qr(e.nativeEvent);if(a===null){a=e.nativeEvent;var i=new a.constructor(a.type,a);Qo=i,a.target.dispatchEvent(i),Qo=null}else return t=On(a),t!==null&&hh(t),e.blockedOn=a,!1;t.shift()}return!0}function h0(e,t,a){Bu(e)&&a.delete(t)}function Yb(){Yr=!1,ei!==null&&Bu(ei)&&(ei=null),ti!==null&&Bu(ti)&&(ti=null),ai!==null&&Bu(ai)&&(ai=null),Cl.forEach(h0),Ml.forEach(h0)}function vu(e,t){e.blockedOn===t&&(e.blockedOn=null,Yr||(Yr=!0,Oe.unstable_scheduleCallback(Oe.unstable_NormalPriority,Yb)))}var bu=null;function g0(e){bu!==e&&(bu=e,Oe.unstable_scheduleCallback(Oe.unstable_NormalPriority,function(){bu===e&&(bu=null);for(var t=0;t<e.length;t+=3){var a=e[t],i=e[t+1],n=e[t+2];if(typeof i!="function"){if(qs(i||a)===null)continue;break}var l=On(a);l!==null&&(e.splice(t,3),t-=3,ur(l,{pending:!0,data:n,method:a.method,action:i},i,n))}}))}function Cn(e){function t(o){return vu(o,e)}ei!==null&&vu(ei,e),ti!==null&&vu(ti,e),ai!==null&&vu(ai,e),Cl.forEach(t),Ml.forEach(t);for(var a=0;a<qa.length;a++){var i=qa[a];i.blockedOn===e&&(i.blockedOn=null)}for(;0<qa.length&&(a=qa[0],a.blockedOn===null);)vh(a),a.blockedOn===null&&qa.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(i=0;i<a.length;i+=3){var n=a[i],l=a[i+1],u=n[dt]||null;if(typeof l=="function")u||g0(a);else if(u){var c=null;if(l&&l.hasAttribute("formAction")){if(n=l,u=l[dt]||null)c=u.formAction;else if(qs(n)!==null)continue}else c=u.action;typeof c=="function"?a[i+1]=c:(a.splice(i,3),i-=3),g0(a)}}}function bh(){function e(l){l.canIntercept&&l.info==="react-transition"&&l.intercept({handler:function(){return new Promise(function(u){return n=u})},focusReset:"manual",scroll:"manual"})}function t(){n!==null&&(n(),n=null),i||setTimeout(a,20)}function a(){if(!i&&!navigation.transition){var l=navigation.currentEntry;l&&l.url!=null&&navigation.navigate(l.url,{state:l.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,n=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(a,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),n!==null&&(n(),n=null)}}}function Ys(e){this._internalRoot=e}Oc.prototype.render=Ys.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(y(409));var a=t.current,i=_t();mh(a,i,e,t,null,null)};Oc.prototype.unmount=Ys.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;mh(e.current,2,null,e,null,null),Ac(),t[Mn]=null}};function Oc(e){this._internalRoot=e}Oc.prototype.unstable_scheduleHydration=function(e){if(e){var t=U0();e={blockedOn:null,target:e,priority:t};for(var a=0;a<qa.length&&t!==0&&t<qa[a].priority;a++);qa.splice(a,0,e),a===0&&vh(e)}};var v0=b0.version;if(v0!=="19.3.1")throw Error(y(527,v0,"19.3.1"));I.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(y(188)):(e=Object.keys(e).join(","),Error(y(268,e)));return e=Gg(t),e=e!==null?w0(e):null,e=e===null?null:e.stateNode,e};var Gb={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:B,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Fn=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Fn.isDisabled&&Fn.supportsFiber))try{Dl=Fn.inject(Gb),yt=Fn}catch{}var Fn;Dc.createRoot=function(e,t){if(!y0(e))throw Error(y(299));var a=!1,i="",n=Ip,l=Pp,u=em;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(n=t.onUncaughtError),t.onCaughtError!==void 0&&(l=t.onCaughtError),t.onRecoverableError!==void 0&&(u=t.onRecoverableError)),t=fh(e,1,!1,null,null,a,i,null,n,l,u,bh),e[Mn]=t.current,Ds(e),new Ys(t)};Dc.hydrateRoot=function(e,t,a){if(!y0(e))throw Error(y(299));var i=!1,n="",l=Ip,u=Pp,c=em,o=null;return a!=null&&(a.unstable_strictMode===!0&&(i=!0),a.identifierPrefix!==void 0&&(n=a.identifierPrefix),a.onUncaughtError!==void 0&&(l=a.onUncaughtError),a.onCaughtError!==void 0&&(u=a.onCaughtError),a.onRecoverableError!==void 0&&(c=a.onRecoverableError),a.formState!==void 0&&(o=a.formState)),t=fh(e,1,!0,t,a??null,i,n,o,l,u,c,bh),t.context=ph(null),a=t.current,i=_t(),i=Xr(i),n=$a(i),n.callback=null,Fa(a,n,i),a=i,t.current.lanes=a,Rl(t,a),ca(t),e[Mn]=t.current,Ds(e),new Oc(t)};Dc.version="19.3.1"});var wh=Zt((hx,_h)=>{"use strict";function xh(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(xh)}catch(e){console.error(e)}}xh(),_h.exports=yh()});var Th=Zt(kc=>{"use strict";var jb=Symbol.for("react.transitional.element"),Qb=Symbol.for("react.fragment");function Sh(e,t,a){var i=null;if(a!==void 0&&(i=""+a),t.key!==void 0&&(i=""+t.key),"key"in t){a={};for(var n in t)n!=="key"&&(a[n]=t[n])}else a=t;return t=a.ref,{$$typeof:jb,type:e,key:i,ref:t!==void 0?t:null,props:a}}kc.Fragment=Qb;kc.jsx=Sh;kc.jsxs=Sh});var pe=Zt((vx,Nh)=>{"use strict";Nh.exports=Th()});var it=j(ke());var jl=j(ke()),Mh=j(wh());var Eh=j(ke(),1);function zh(e){let t=(0,Eh.useRef)(null);return t.current===null&&(t.current=e()),t.current}function Gs(e,t){if(e?.inherit&&t){let{inherit:a,...i}=e;return{...t,...i}}return e}var Ah=j(ke(),1),js=(0,Ah.createContext)({transformPagePoint:e=>e,isStatic:!1,reducedMotion:"never"});var Ch=j(pe(),1),Rc=j(ke(),1);function Qs({children:e,...t}){let a=(0,Rc.useContext)(js);t={...a,...t},t.transition=Gs(t.transition,a.transition),t.isStatic=zh(()=>t.isStatic);let i=(0,Rc.useMemo)(()=>t,[JSON.stringify(t.transition),t.transformPagePoint,t.reducedMotion,t.skipAnimations,t.isValidProp]);return(0,Ch.jsx)(js.Provider,{value:i,children:e})}var Bn=j(pe()),Xs=class extends jl.Component{state={failed:!1};static getDerivedStateFromError(){return{failed:!0}}componentDidCatch(t){console.error("Motion preview failed",t),document.documentElement.dataset.previewStatus="failed"}render(){return this.state.failed?(0,Bn.jsx)("p",{role:"alert",children:"Preview unavailable. Please reload this example."}):this.props.children}};function Xb({children:e}){return(0,jl.useEffect)(()=>{document.documentElement.dataset.previewStatus="ready"},[]),e}function Oh(e){let t=e[document.body.dataset.sample];if(!t)throw new Error("Unknown preview sample");(0,Mh.createRoot)(document.getElementById("root")).render((0,Bn.jsx)(Xs,{children:(0,Bn.jsx)(Xb,{children:(0,Bn.jsx)(Qs,{reducedMotion:"user",children:(0,Bn.jsx)(t,{})})})}))}var Zb=[{pack:"affectui",slug:"decision-inbox",id:"A001",export:"DecisionInboxDemo",component:"DecisionInbox",path:"components/decision-inbox-clean.tsx",taxonomy:["forms","submission"],triggers:["click"],name:{"zh-CN":"\u5F85\u51B3\u4E8B\u9879\u786E\u8BA4\u6298\u53E0\u961F\u5217","zh-TW":"\u5F85\u6C7A\u4E8B\u9805\u78BA\u8A8D\u647A\u758A\u4F47\u5217",en:"Confirm-and-fold Decision Queue"},meaning:{"zh-CN":"\u53CC\u7B54\u6848\u6309\u94AE\u6539\u4E3A\u786E\u8BA4\u884C\uFF0C\u5269\u4F59\u8BA1\u6570\u66F4\u65B0\uFF1B\u5DF2\u7B54\u884C\u6536\u8D77\u5E76\u5C55\u5F00\u4E0B\u4E00\u5F85\u51B3\u884C\u3002","zh-TW":"\u96D9\u7B54\u6848\u6309\u9215\u6539\u70BA\u78BA\u8A8D\u5217\uFF0C\u5269\u9918\u8A08\u6578\u66F4\u65B0\uFF1B\u5DF2\u7B54\u5217\u6536\u8D77\u4E26\u5C55\u958B\u4E0B\u4E00\u5F85\u6C7A\u5217\u3002",en:"Two answer buttons become a confirmation; the remaining count updates, the answered row folds and the next decision opens."},use:{"zh-CN":"\u7528\u4E8E\u672C\u5730\u6F14\u793A\u4EBA\u5DE5\u51B3\u7B56\u961F\u5217\uFF1B\u4E0D\u6267\u884C\u771F\u5B9E\u5BA1\u6279\u6216\u8FDC\u7A0B\u52A8\u4F5C\u3002","zh-TW":"\u7528\u65BC\u672C\u6A5F\u793A\u7BC4\u4EBA\u5DE5\u6C7A\u7B56\u4F47\u5217\uFF1B\u4E0D\u57F7\u884C\u771F\u5BE6\u5BE9\u6279\u6216\u9060\u7AEF\u52D5\u4F5C\u3002",en:"Use for human decision queues. This demo records local choices only."},parameters:{decisions:[{id:"layout",title:"Use the compact layout?",detail:"Choose one option for this local preview.",primary:"Use compact",secondary:"Keep spacious"},{id:"digest",title:"Prepare a weekly digest?",detail:"This choice does not send any message.",primary:"Prepare digest",secondary:"Skip digest",collapsed:!0},{id:"archive",title:"Archive resolved samples?",primary:"Archive samples",secondary:"Keep samples",collapsed:!0}]}},{pack:"affectui",slug:"email-draft",id:"A002",export:"EmailDraftDemo",component:"EmailDraft",path:"components/email-draft-clean.tsx",taxonomy:["forms","submission"],triggers:["click"],name:{"zh-CN":"\u90AE\u4EF6\u8349\u7A3F\u7F16\u8F91\u4E0E\u53EF\u64A4\u9500\u6536\u636E","zh-TW":"\u90F5\u4EF6\u8349\u7A3F\u7DE8\u8F2F\u8207\u53EF\u5FA9\u539F\u6536\u64DA",en:"Editable Email Draft and Undo Receipt"},meaning:{"zh-CN":"\u5207\u6362\u6536\u4EF6\u4EBA\u4E0E\u8BED\u6C14\u3001\u7F16\u8F91\u6B63\u6587\u3001\u79FB\u9664\u9644\u4EF6\uFF1B\u53D1\u9001\u6216\u4E22\u5F03\u65F6\u6298\u4E3A\u6536\u636E\uFF0C\u53EF\u64A4\u9500\u8FD8\u539F\u3002","zh-TW":"\u5207\u63DB\u6536\u4EF6\u8005\u8207\u8A9E\u6C23\u3001\u7DE8\u8F2F\u5167\u6587\u3001\u79FB\u9664\u9644\u4EF6\uFF1B\u50B3\u9001\u6216\u6368\u68C4\u6642\u647A\u70BA\u6536\u64DA\uFF0C\u53EF\u5FA9\u539F\u3002",en:"Switch recipient and tone, edit text and remove attachments; send or discard folds the draft into a reversible receipt."},use:{"zh-CN":"\u7528\u4E8E\u90AE\u4EF6\u8349\u7A3F\u4EBA\u5DE5\u5BA1\u6838\uFF1B\u53D1\u9001\u4EC5\u6539\u53D8\u672C\u5730\u72B6\u6001\uFF0C\u4E0D\u4F20\u9001\u90AE\u4EF6\u3002","zh-TW":"\u7528\u65BC\u90F5\u4EF6\u8349\u7A3F\u4EBA\u5DE5\u5BE9\u95B1\uFF1B\u50B3\u9001\u50C5\u6539\u8B8A\u672C\u6A5F\u72C0\u614B\uFF0C\u4E0D\u50B3\u9001\u90F5\u4EF6\u3002",en:"Use for reviewing drafted email. Send changes local demo state and never sends email."},parameters:{reference:"DRAFT-104",account:"Local design review",amount:"Preview",status:"Ready for review",agent:"Local draft assistant",contacts:[{name:"Sam Lee",email:"sam@example.com"},{name:"Ari Chen",email:"ari@example.com"}],attachment:"design-notes.pdf",link:{label:"Review notes",href:"#local-notes"}}},{pack:"affectui",slug:"smart-recommendation",id:"A003",export:"SmartRecommendationDemo",component:"SmartRecommendation",path:"components/smart-recommendation-clean.tsx",taxonomy:["forms","selection"],triggers:["click"],name:{"zh-CN":"\u4FE1\u53F7\u5206\u7EA7\u5EFA\u8BAE\u4E0E\u66FF\u4EE3\u91C7\u7EB3","zh-TW":"\u8A0A\u865F\u5206\u7D1A\u5EFA\u8B70\u8207\u66FF\u4EE3\u63A1\u7D0D",en:"Signal-ranked Recommendation and Undo"},meaning:{"zh-CN":"\u5C55\u5F00\u7406\u7531\uFF0C\u66FF\u4EE3\u9009\u9879\u66F4\u6362\u8BF4\u660E\u548C\u4FE1\u53F7\u6761\uFF1B\u91C7\u7EB3\u6539\u4E3A\u786E\u8BA4\uFF0C\u53EF\u64A4\u9500\u3002","zh-TW":"\u5C55\u958B\u7406\u7531\uFF0C\u66FF\u4EE3\u9078\u9805\u66F4\u63DB\u8AAA\u660E\u548C\u8A0A\u865F\u689D\uFF1B\u63A1\u7D0D\u6539\u70BA\u78BA\u8A8D\uFF0C\u53EF\u5FA9\u539F\u3002",en:"Open the reason; alternatives replace the reason and signal bars; accept shows confirmation with undo."},use:{"zh-CN":"\u7528\u4E8E\u53EF\u89E3\u91CA\u7684\u4EA7\u54C1\u5EFA\u8BAE\uFF1B\u4FE1\u53F7\u7EA7\u522B\u4E3A\u9884\u8BBE\u6837\u4F8B\uFF0C\u4E0D\u662F\u6A21\u578B\u7F6E\u4FE1\u5EA6\u3002","zh-TW":"\u7528\u65BC\u53EF\u89E3\u91CB\u7684\u7522\u54C1\u5EFA\u8B70\uFF1B\u8A0A\u865F\u7B49\u7D1A\u70BA\u9810\u8A2D\u7BC4\u4F8B\uFF0C\u4E0D\u662F\u6A21\u578B\u4FE1\u8CF4\u5EA6\u3002",en:"Use for explainable recommendations. Signal levels are preset sample data, not model confidence."},parameters:{title:"Choose a sync strategy",options:[{id:"incremental",label:"Incremental sync",reason:"Only a few sample rows changed.",signal:3},{id:"full",label:"Full refresh",reason:"Rebuild every sample row from scratch.",signal:1}]}},{pack:"affectui",slug:"comment-thread",id:"A004",export:"CommentThreadDemo",component:"CommentThread",path:"components/comment-thread-clean.tsx",taxonomy:["pages","apps"],triggers:["click"],name:{"zh-CN":"\u56DE\u590D\u8FFD\u52A0\u4E0E\u6267\u884C\u8BE6\u60C5\u5BF9\u8BDD\u4E32","zh-TW":"\u56DE\u8986\u8FFD\u52A0\u8207\u57F7\u884C\u8A73\u60C5\u8A0E\u8AD6\u4E32",en:"Reply Thread with Expandable Details"},meaning:{"zh-CN":"\u63D0\u4EA4\u672C\u5730\u56DE\u590D\u4F1A\u8FFD\u52A0\u6D88\u606F\u548C\u793A\u4F8B\u7B54\u590D\uFF1B\u52A9\u624B\u72B6\u6001\u53EF\u5C55\u5F00\u6267\u884C\u660E\u7EC6\uFF0C\u5BF9\u8BDD\u9AD8\u5EA6\u968F\u5185\u5BB9\u8C03\u6574\u3002","zh-TW":"\u63D0\u4EA4\u672C\u6A5F\u56DE\u8986\u6703\u8FFD\u52A0\u8A0A\u606F\u548C\u7BC4\u4F8B\u7B54\u8986\uFF1B\u52A9\u624B\u72C0\u614B\u53EF\u5C55\u958B\u57F7\u884C\u660E\u7D30\uFF0C\u5C0D\u8A71\u9AD8\u5EA6\u96A8\u5167\u5BB9\u8ABF\u6574\u3002",en:"Submit a local reply to append messages; assistant status expands execution details while the thread height adapts."},use:{"zh-CN":"\u7528\u4E8E\u8BB0\u5F55\u5185\u7684\u8BA8\u8BBA\u4E0E\u6267\u884C\u62A5\u544A\uFF1B\u7B54\u590D\u662F\u672C\u5730\u56FA\u5B9A\u6837\u4F8B\uFF0C\u4E0D\u8C03\u7528AI\u670D\u52A1\u3002","zh-TW":"\u7528\u65BC\u8A18\u9304\u5167\u7684\u8A0E\u8AD6\u8207\u57F7\u884C\u5831\u544A\uFF1B\u7B54\u8986\u662F\u672C\u6A5F\u56FA\u5B9A\u7BC4\u4F8B\uFF0C\u4E0D\u547C\u53EBAI\u670D\u52D9\u3002",en:"Use for record discussions and execution reports. Replies are fixed local samples without an AI service."},parameters:{title:"Design review",currentUserName:"Sam",assistantName:"Local assistant"}},{pack:"affectui",slug:"tool-call-card",id:"A005",export:"ToolCallCardDemo",component:"ToolCallCard",path:"components/tool-call-card-clean.tsx",taxonomy:["overlays","feedback"],triggers:["click"],name:{"zh-CN":"\u5DE5\u5177\u8C03\u7528\u53C2\u6570\u7ED3\u679C\u4E0E\u91CD\u8BD5","zh-TW":"\u5DE5\u5177\u547C\u53EB\u53C3\u6578\u7D50\u679C\u8207\u91CD\u8A66",en:"Tool Arguments, Results and Retry"},meaning:{"zh-CN":"\u5C55\u5F00\u5DE5\u5177\u8C03\u7528\u7684JSON\u53C2\u6570\u3001\u7ED3\u679C\u548C\u622A\u65AD\u5185\u5BB9\uFF1B\u9519\u8BEF\u53EF\u91CD\u8BD5\u4E3A\u6210\u529F\uFF0C\u72B6\u6001\u56FE\u6807\u5B9E\u9645\u7ED8\u5236\u3002","zh-TW":"\u5C55\u958B\u5DE5\u5177\u547C\u53EB\u7684JSON\u53C3\u6578\u3001\u7D50\u679C\u548C\u622A\u65B7\u5167\u5BB9\uFF1B\u932F\u8AA4\u53EF\u91CD\u8A66\u70BA\u6210\u529F\uFF0C\u72C0\u614B\u5716\u793A\u5BE6\u969B\u7E6A\u88FD\u3002",en:"Expand JSON arguments and results, reveal capped blocks and retry an error into a drawn success state."},use:{"zh-CN":"\u7528\u4E8E\u5F00\u53D1\u8005\u5DE5\u5177\u8C03\u7528\u68C0\u67E5\uFF1B\u91CD\u8BD5\u4EC5\u5207\u6362\u672C\u5730\u6837\u4F8B\uFF0C\u5185\u5C42\u590D\u5236\u5982\u53D7\u9650\u4F1A\u5982\u5B9E\u53CD\u9988\u3002","zh-TW":"\u7528\u65BC\u958B\u767C\u8005\u5DE5\u5177\u547C\u53EB\u6AA2\u67E5\uFF1B\u91CD\u8A66\u50C5\u5207\u63DB\u672C\u6A5F\u7BC4\u4F8B\uFF0C\u5167\u5C64\u8907\u88FD\u82E5\u53D7\u9650\u6703\u5982\u5BE6\u56DE\u994B\u3002",en:"Use for developer tool inspection. Retry switches local samples; restricted inner copying never claims success."},parameters:{name:"inspect_layout",summary:"Inspect a local layout sample",defaultOpen:!0,duration:320,maxCodeHeight:96,args:{sample:"motion-preview",width:390},error:"Local sample failed; retry to inspect the result."}},{pack:"affectui",slug:"message-actions",id:"A006",export:"MessageActionsDemo",component:"MessageActions",path:"components/message-actions-clean.tsx",taxonomy:["actions","buttons"],triggers:["click"],name:{"zh-CN":"\u6D88\u606F\u7248\u672C\u5207\u6362\u4E0E\u5206\u5C42\u53CD\u9988","zh-TW":"\u8A0A\u606F\u7248\u672C\u5207\u63DB\u8207\u5206\u5C64\u56DE\u994B",en:"Message Versions and Feedback Reasons"},meaning:{"zh-CN":"\u518D\u751F\u6210\u589E\u52A0\u672C\u5730\u7248\u672C\uFF0C\u524D\u540E\u6309\u94AE\u4EA4\u53C9\u6DE1\u5165\u6B63\u6587\uFF1B\u8D1F\u53CD\u9988\u5C55\u5F00\u539F\u56E0\u548C\u81EA\u5B9A\u4E49\u5B57\u6BB5\uFF0C\u64AD\u653E\u6309\u94AE\u5207\u6362\u9759\u6001\u7B49\u5316\u5668\u3002","zh-TW":"\u91CD\u65B0\u7522\u751F\u589E\u52A0\u672C\u6A5F\u7248\u672C\uFF0C\u524D\u5F8C\u6309\u9215\u4EA4\u53C9\u6DE1\u5165\u5167\u6587\uFF1B\u8CA0\u56DE\u994B\u5C55\u958B\u539F\u56E0\u548C\u81EA\u8A02\u6B04\u4F4D\uFF0C\u64AD\u653E\u6309\u9215\u5207\u63DB\u975C\u614B\u7B49\u5316\u5668\u3002",en:"Regenerate adds a local version; previous and next crossfade text; negative feedback expands reasons and a custom field; playback toggles an equalizer."},use:{"zh-CN":"\u7528\u4E8EAI\u6D88\u606F\u64CD\u4F5C\u680F\u793A\u610F\uFF1B\u6587\u672C\u7248\u672C\u56FA\u5B9A\u672C\u5730\u751F\u6210\uFF0C\u64AD\u653E\u4EC5\u72B6\u6001\u9884\u89C8\uFF0C\u4E0D\u53D1\u58F0\u3001\u4E0D\u8C03\u7528\u6A21\u578B\u3002","zh-TW":"\u7528\u65BCAI\u8A0A\u606F\u64CD\u4F5C\u5217\u793A\u610F\uFF1B\u6587\u5B57\u7248\u672C\u56FA\u5B9A\u672C\u6A5F\u7522\u751F\uFF0C\u64AD\u653E\u50C5\u72C0\u614B\u9810\u89BD\uFF0C\u4E0D\u767C\u8072\u3001\u4E0D\u547C\u53EB\u6A21\u578B\u3002",en:"Use for AI message action bars. Versions are fixed local samples and playback is silent state preview."},parameters:{actions:["regenerate","feedback","speak"],reasons:["Correctness","Too long","Other"],quiet:!1}},{pack:"affectui",slug:"filter-menu",id:"A007",export:"FilterMenuDemo",component:"FilterMenu",path:"components/filter-menu-clean.tsx",taxonomy:["forms","filters"],triggers:["click"],name:{"zh-CN":"\u952E\u76D8\u5206\u7EC4\u7B5B\u9009\u4E0E\u6EA2\u51FA\u6807\u7B7E","zh-TW":"\u9375\u76E4\u5206\u7D44\u7BE9\u9078\u8207\u6EA2\u51FA\u6A19\u7C64",en:"Keyboard Filter Groups and Overflow Chips"},meaning:{"zh-CN":"\u6298\u53E0\u5206\u7EC4\u590D\u9009\u6846\u53EF\u7528\u65B9\u5411\u952E\u79FB\u52A8\uFF1B\u9009\u4E2D\u9879\u751F\u6210\u5355\u884C\u6807\u7B7E\uFF0C\u8D85\u5BBD\u6298\u4E3A+N\uFF0C\u53EF\u9010\u9879\u79FB\u9664\u6216\u6E05\u7A7A\u3002","zh-TW":"\u647A\u758A\u5206\u7D44\u6838\u53D6\u65B9\u584A\u53EF\u7528\u65B9\u5411\u9375\u79FB\u52D5\uFF1B\u9078\u4E2D\u9805\u76EE\u7522\u751F\u55AE\u884C\u6A19\u7C64\uFF0C\u8D85\u5BEC\u647A\u70BA+N\uFF0C\u53EF\u9010\u9805\u79FB\u9664\u6216\u6E05\u7A7A\u3002",en:"Arrow keys navigate collapsible checkbox groups; selected filters form measured single-line chips with +N overflow, remove and clear."},use:{"zh-CN":"\u7528\u4E8E\u591A\u6761\u4EF6\u7B5B\u9009\u9762\u677F\uFF1B\u672C\u4F8B\u53EA\u5C55\u793A\u9009\u62E9\u503C\uFF0C\u4E0D\u8FC7\u6EE4\u8FDC\u7A0B\u6570\u636E\u3002","zh-TW":"\u7528\u65BC\u591A\u689D\u4EF6\u7BE9\u9078\u9762\u677F\uFF1B\u672C\u4F8B\u53EA\u5C55\u793A\u9078\u64C7\u503C\uFF0C\u4E0D\u7BE9\u9078\u9060\u7AEF\u8CC7\u6599\u3002",en:"Use for compound filter panels. This example exposes chosen values without filtering remote data."},parameters:{title:"Sample filters",groups:[{id:"priority",label:"Priority",chipPrefix:"Priority: ",options:[{id:"high",label:"High"},{id:"low",label:"Low"}]},{id:"state",label:"State",chipPrefix:"State: ",options:[{id:"open",label:"Open"},{id:"closed",label:"Closed"}]}],defaultOpen:["priority","state"]}},{pack:"affectui",slug:"notification-stack",id:"A008",export:"NotificationStackDemo",component:"NotificationStack",path:"components/notification-stack-clean.tsx",taxonomy:["overlays","feedback"],triggers:["click"],name:{"zh-CN":"\u9010\u5F20\u79FB\u9664\u7684\u901A\u77E5\u666F\u6DF1\u6808","zh-TW":"\u9010\u5F35\u79FB\u9664\u7684\u901A\u77E5\u666F\u6DF1\u5806\u758A",en:"Dismissible Depth-stack Notices"},meaning:{"zh-CN":"\u540E\u6392\u901A\u77E5\u7F29\u5C0F\u9732\u8FB9\u4E14\u4E0D\u53EF\u64CD\u4F5C\uFF1B\u5173\u95ED\u524D\u6392\u65F6\u6ED1\u79BB\uFF0C\u4E0B\u4E00\u5F20\u524D\u8FDB\u5E76\u6309\u771F\u5B9E\u9AD8\u5EA6\u8C03\u6574\u5BB9\u5668\u3002","zh-TW":"\u5F8C\u6392\u901A\u77E5\u7E2E\u5C0F\u9732\u908A\u4E14\u4E0D\u53EF\u64CD\u4F5C\uFF1B\u95DC\u9589\u524D\u6392\u6642\u6ED1\u96E2\uFF0C\u4E0B\u4E00\u5F35\u524D\u9032\u4E26\u6309\u771F\u5BE6\u9AD8\u5EA6\u8ABF\u6574\u5BB9\u5668\u3002",en:"Rear notices peek at smaller scale and stay inert; dismissing the front advances the next card and adapts the stack height."},use:{"zh-CN":"\u7528\u4E8E\u9700\u8981\u9010\u5F20\u5904\u7406\u7684\u901A\u77E5\u961F\u5217\uFF1B\u4E0D\u8BF7\u6C42\u901A\u77E5\u6743\u9650\u3001\u4E0D\u53D1\u9001\u7CFB\u7EDF\u901A\u77E5\u3002","zh-TW":"\u7528\u65BC\u9700\u8981\u9010\u5F35\u8655\u7406\u7684\u901A\u77E5\u4F47\u5217\uFF1B\u4E0D\u8ACB\u6C42\u901A\u77E5\u6B0A\u9650\u3001\u4E0D\u50B3\u9001\u7CFB\u7D71\u901A\u77E5\u3002",en:"Use for notices handled one by one. No system notification permission or delivery is involved."},parameters:{notices:[{id:"notice-one",badge:"Local notice",title:"First sample notice",text:"Dismiss this front card to reveal the next one.",pattern:"orbit"},{id:"notice-two",badge:"Update",title:"Second sample notice",text:"This card has moved forward in the stack.",pattern:"grid"},{id:"notice-three",badge:"Ready",title:"Last sample notice",text:"The stack becomes empty after this card.",pattern:"rays"}]}},{pack:"affectui",slug:"tips-panel",id:"A009",export:"TipsPanelDemo",component:"TipsPanel",path:"components/tips-panel-clean.tsx",taxonomy:["overlays","feedback"],triggers:["click"],name:{"zh-CN":"\u64CD\u4F5C\u63D0\u793A\u7F51\u683C\u4E0E\u5B8C\u6210\u8BA1\u6570","zh-TW":"\u64CD\u4F5C\u63D0\u793A\u7DB2\u683C\u8207\u5B8C\u6210\u8A08\u6578",en:"Actionable Tip Grid and Completion Count"},meaning:{"zh-CN":"\u54CD\u5E94\u5F0F\u63D0\u793A\u7F51\u683C\u9519\u65F6\u663E\u73B0\uFF1B\u6BCF\u9879\u64CD\u4F5C\u53D8\u4E3A\u5B8C\u6210\u53CD\u9988\u5E76\u66F4\u65B0\u8BA1\u6570\uFF0C\u6807\u9898\u548C\u5173\u95ED\u884C\u56FA\u5B9A\u3001\u5217\u8868\u72EC\u7ACB\u6EDA\u52A8\u3002","zh-TW":"\u97FF\u61C9\u5F0F\u63D0\u793A\u7DB2\u683C\u932F\u6642\u986F\u73FE\uFF1B\u6BCF\u9805\u64CD\u4F5C\u8B8A\u70BA\u5B8C\u6210\u56DE\u994B\u4E26\u66F4\u65B0\u8A08\u6578\uFF0C\u6A19\u984C\u548C\u95DC\u9589\u5217\u56FA\u5B9A\u3001\u6E05\u55AE\u7368\u7ACB\u6372\u52D5\u3002",en:"A responsive tip grid staggers in; each action becomes a completion state and updates the count while the list scrolls independently."},use:{"zh-CN":"\u7528\u4E8E\u53EF\u72EC\u7ACB\u5B8C\u6210\u7684\u5F15\u5BFC\u5EFA\u8BAE\uFF1B\u52A8\u4F5C\u53EA\u6539\u53D8\u672C\u5730\u5B8C\u6210\u72B6\u6001\u3002","zh-TW":"\u7528\u65BC\u53EF\u7368\u7ACB\u5B8C\u6210\u7684\u5F15\u5C0E\u5EFA\u8B70\uFF1B\u52D5\u4F5C\u53EA\u6539\u8B8A\u672C\u6A5F\u5B8C\u6210\u72C0\u614B\u3002",en:"Use for independent onboarding tips. Actions change local completion state only."},parameters:{title:"Try these local tips",tips:[{id:"shortcuts",title:"Keyboard shortcuts",description:"Enable shortcut hints for this sample.",action:"Enable hints",doneLabel:"Hints enabled",primary:!0},{id:"compact",title:"Compact display",description:"Choose a compact view in this sample.",action:"Use compact view",doneLabel:"Compact selected"},{id:"review",title:"Review notes",description:"Mark the sample notes as reviewed.",action:"Mark reviewed",doneLabel:"Reviewed"}]}},{pack:"affectui",slug:"layer-stack",id:"A010",export:"LayerStackDemo",component:"LayerStack",path:"illustrations/layer-stack.tsx",taxonomy:["graphics","shapes"],triggers:["click"],name:{"zh-CN":"\u9010\u5C42\u63D0\u8D77\u7684\u80FD\u529B\u67B6\u6784\u56FE","zh-TW":"\u9010\u5C64\u63D0\u8D77\u7684\u80FD\u529B\u67B6\u69CB\u5716",en:"Selectable Exploded Capability Layers"},meaning:{"zh-CN":"\u70B9\u51FB\u6216\u65B9\u5411\u952E\u9009\u4E2D\u80FD\u529B\uFF0C\u5BF9\u5E94\u7B49\u8DDD\u5C42\u4E0A\u63D0\u5E76\u53D1\u5149\uFF0C\u5176\u4ED6\u5C42\u8BA9\u4F4D\uFF0C\u53F3\u4FA7\u9009\u4E2D\u6761\u540C\u6B65\u79FB\u52A8\u3002","zh-TW":"\u9EDE\u64CA\u6216\u65B9\u5411\u9375\u9078\u4E2D\u80FD\u529B\uFF0C\u5C0D\u61C9\u7B49\u8DDD\u5716\u5C64\u4E0A\u63D0\u4E26\u767C\u5149\uFF0C\u5176\u4ED6\u5716\u5C64\u8B93\u4F4D\uFF0C\u53F3\u5074\u9078\u4E2D\u689D\u540C\u6B65\u79FB\u52D5\u3002",en:"Click or arrow through capabilities to lift the corresponding isometric layer, open gaps and move the selected-row pill."},use:{"zh-CN":"\u7528\u4E8E\u6700\u591A\u4E94\u5C42\u7684\u4EA7\u54C1\u67B6\u6784\u8BB2\u89E3\uFF1B\u662F\u5C40\u90E8\u4EA4\u4E92\u63D2\u56FE\uFF0C\u4E0D\u662F\u5B9E\u9645\u9875\u9762\u5BFC\u822A\u3002","zh-TW":"\u7528\u65BC\u6700\u591A\u4E94\u5C64\u7684\u7522\u54C1\u67B6\u69CB\u8B1B\u89E3\uFF1B\u662F\u5340\u57DF\u4E92\u52D5\u63D2\u5716\uFF0C\u4E0D\u662F\u5BE6\u969B\u9801\u9762\u5C0E\u89BD\u3002",en:"Use for explaining up to five product layers. This is an interactive illustration, not page navigation."},parameters:{items:[{title:"Events",hint:"Input",icon:"bolt"},{title:"Data",hint:"Context",icon:"database"},{title:"Connections",hint:"APIs",icon:"plug"},{title:"Models",hint:"Routing",icon:"spark"},{title:"Tracing",hint:"Output",icon:"pulse"}],defaultIndex:0,interval:2600}}],Ut=Object.fromEntries(Zb.map(e=>[e.slug,e.parameters]));var Rh=j(ke()),Q=j(pe()),Dh=new Map;function Kb(e,t){let a=window.matchMedia("(prefers-reduced-motion: reduce)");if(a.matches||document.documentElement.dataset.static==="true")return e(),0;let i=!1,n=0,l=()=>{a.removeEventListener("change",c),Dh.delete(n),window.clearTimeout(n)},u=()=>{i||(i=!0,l(),e())},c=()=>{a.matches&&u()};return n=window.setTimeout(u,t),Dh.set(n,l),a.addEventListener("change",c),n}function Uh({decisions:e,onDecide:t,className:a}){let[i,n]=(0,Rh.useState)(()=>Object.fromEntries(e.map(s=>[s.id,{open:!s.collapsed}]))),l=(s,m)=>n(g=>({...g,[s]:{...g[s],...m}})),u=e.filter(s=>!i[s.id]?.answered).length,c=new Intl.NumberFormat("en").format(u),o=(s,m)=>{l(s.id,{answered:m==="primary"?s.primary:s.secondary}),t?.(s,m),Kb(()=>{n(g=>{let f={...g,[s.id]:{...g[s.id],gone:!0}},h=e.find(x=>x.id!==s.id&&!f[x.id]?.open&&!f[x.id]?.answered);return h&&(f[h.id]={...f[h.id],open:!0}),f})},1100)};return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)("style",{href:"ui-decision-inbox-clean",precedence:"default",children:$b}),(0,Q.jsxs)("section",{className:["ui-dic",a].filter(Boolean).join(" "),"data-clear":u===0||void 0,children:[(0,Q.jsx)("header",{className:"ui-dic__head","aria-live":"polite",children:u>0?(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Jb,{}),(0,Q.jsxs)("span",{children:[c," ",u===1?"needs":"need"," your input"]})]}):(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(kh,{}),(0,Q.jsx)("span",{children:"All caught up"})]})}),(0,Q.jsxs)("div",{className:"ui-dic__card",children:[e.map(s=>{let m=i[s.id]??{open:!0};return(0,Q.jsx)("div",{className:"ui-dic__row","data-gone":m.gone||void 0,inert:m.gone,children:(0,Q.jsx)("div",{className:"ui-dic__row-inner",children:(0,Q.jsxs)("div",{className:"ui-dic__item","data-open":m.open||void 0,"data-answered":m.answered?!0:void 0,children:[m.open?(0,Q.jsx)("p",{className:"ui-dic__title",dir:"auto",children:s.title}):(0,Q.jsx)("button",{type:"button",className:"ui-dic__title ui-dic__title--folded",dir:"auto",title:s.title,onClick:()=>l(s.id,{open:!0}),children:s.title}),(0,Q.jsx)("div",{className:"ui-dic__body","data-open":m.open||void 0,children:(0,Q.jsxs)("div",{className:"ui-dic__body-inner",children:[s.detail&&(0,Q.jsx)("p",{className:"ui-dic__detail",dir:"auto",children:s.detail}),(0,Q.jsx)("div",{className:"ui-dic__actions",children:m.answered?(0,Q.jsxs)("span",{className:"ui-dic__done",role:"status",children:[(0,Q.jsx)(kh,{}),(0,Q.jsx)("span",{dir:"auto",children:m.answered})]}):(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)("button",{type:"button",className:"ui-dic__btn ui-dic__btn--primary",dir:"auto",onClick:()=>o(s,"primary"),children:s.primary}),(0,Q.jsx)("button",{type:"button",className:"ui-dic__btn",dir:"auto",onClick:()=>o(s,"secondary"),children:s.secondary})]})})]})})]})})},s.id)}),(0,Q.jsx)("p",{className:"ui-dic__empty",children:"Nothing waiting on you \u2013 new decisions show up here."})]})]})]})}var Jb=()=>(0,Q.jsxs)("svg",{className:"ui-dic__glyph",viewBox:"0 0 16 16",width:"16",height:"16","aria-hidden":"true",children:[(0,Q.jsx)("path",{d:"M6.7 2.3a1.5 1.5 0 0 1 2.6 0l5.4 9.4A1.5 1.5 0 0 1 13.4 14H2.6a1.5 1.5 0 0 1-1.3-2.3Z",fill:"currentColor"}),(0,Q.jsx)("path",{className:"ui-dic__cut",d:"M8 5.8v3.2",strokeWidth:"1.4",strokeLinecap:"round",fill:"none"}),(0,Q.jsx)("circle",{className:"ui-dic__cut-dot",cx:"8",cy:"11.3",r:"0.8"})]}),kh=()=>(0,Q.jsxs)("svg",{className:"ui-dic__glyph",viewBox:"0 0 16 16",width:"16",height:"16","aria-hidden":"true",children:[(0,Q.jsx)("circle",{cx:"8",cy:"8",r:"6.5",fill:"currentColor"}),(0,Q.jsx)("path",{className:"ui-dic__cut",d:"m5.3 8.2 1.8 1.8 3.6-3.8",fill:"none",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round"})]}),$b=`
/* Colors and motion as variables \u2013 override them on .ui-dic */
.ui-dic {
  --ui-dic-card: #ffffff;
  --ui-dic-strong: #000000;
  --ui-dic-ink: rgba(0, 0, 0, 0.88);
  --ui-dic-text: rgba(0, 0, 0, 0.61);
  --ui-dic-muted: rgba(0, 0, 0, 0.45);
  --ui-dic-faint: rgba(0, 0, 0, 0.27);
  --ui-dic-line: rgba(0, 0, 0, 0.06);
  --ui-dic-wash: rgba(0, 0, 0, 0.03);
  --ui-dic-alert: #e8a20c;
  --ui-dic-ok: #1a9a52;
  --ui-dic-ok-bg: rgba(26, 154, 82, 0.08);
  --ui-dic-solid: rgba(0, 0, 0, 0.88);
  --ui-dic-solid-hover: rgba(0, 0, 0, 0.8);
  --ui-dic-on-solid: #fcfcfc;
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-dic-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-dic-shadow-hover: 0 0 0 0.5px rgba(0, 0, 0, 0.1), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 3px 0 rgba(0, 0, 0, 0.07);
  --ui-dic-focus: rgba(0, 96, 226, 0.35);
  --ui-dic-ease: cubic-bezier(0.22, 1, 0.36, 1);
  box-sizing: border-box;
  container-type: inline-size;
  width: 100%;
  max-width: 440px;
  overflow: hidden;
  /* One white card \u2013 the edge is a shadow, not a border */
  border-radius: 10px;
  background: var(--ui-dic-card);
  box-shadow: var(--ui-dic-shadow);
  font-family: "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  color: var(--ui-dic-ink);
  text-align: left;
  -webkit-font-smoothing: antialiased;
}
.ui-dic *, .ui-dic *::before, .ui-dic *::after { box-sizing: border-box; }
:where(.ui-dic) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; }
:where(.ui-dic) svg { display: block; flex: none; }
.ui-dic button:focus-visible { outline: 2px solid var(--ui-dic-focus); outline-offset: 1px; }

.ui-dic__glyph { width: 16px; height: 16px; }
.ui-dic__cut { stroke: var(--ui-dic-card); }
.ui-dic__cut-dot { fill: var(--ui-dic-card); }

/* The heading row at the top of the card: an amber mark while something waits, a green one when all is done */
.ui-dic__head {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 44px;
  padding: 0 16px;
  border-bottom: 0.5px solid var(--ui-dic-line);
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: var(--ui-dic-ink);
}
.ui-dic__head .ui-dic__glyph { color: var(--ui-dic-alert); animation: ui-dic-pop 360ms var(--ui-dic-ease) both; }
.ui-dic[data-clear] .ui-dic__head .ui-dic__glyph { color: var(--ui-dic-ok); }
.ui-dic__head span { animation: ui-dic-in 320ms var(--ui-dic-ease) both; }

/* Rows fold away with a height transition once answered */
.ui-dic__row {
  display: grid;
  grid-template-rows: 1fr;
  transition: grid-template-rows 460ms var(--ui-dic-ease), opacity 300ms ease;
}
.ui-dic__row[data-gone] { grid-template-rows: 0fr; opacity: 0; }
.ui-dic__row-inner { min-height: 0; overflow: hidden; }
.ui-dic__row + .ui-dic__row .ui-dic__item { border-top: 0.5px solid var(--ui-dic-line); }
.ui-dic__row[data-gone] + .ui-dic__row .ui-dic__item { border-top-color: transparent; }

.ui-dic__item { padding: 14px 16px 16px; }
.ui-dic__item:not([data-open]) { padding: 0; }
.ui-dic__title {
  display: block;
  width: 100%;
  margin: 0;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  text-align: start;
  color: var(--ui-dic-strong);
  overflow-wrap: anywhere;
}
/* A folded decision: one muted line that opens on click */
:where(.ui-dic) .ui-dic__title--folded {
  /* Still one line however long the title \u2013 it opens in full on click */
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  padding: 14px 16px;
  font-weight: 400;
  color: var(--ui-dic-muted);
  transition: color 140ms ease, background-color 140ms ease;
}
.ui-dic__title--folded:hover { background: var(--ui-dic-wash); color: var(--ui-dic-ink); }
.ui-dic button.ui-dic__title--folded:focus-visible { outline-offset: -2px; }

.ui-dic__body {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 420ms var(--ui-dic-ease);
}
.ui-dic__body[data-open] { grid-template-rows: 1fr; }
/* Room around the buttons so the clipping for the fold never cuts their focus ring and shadow */
.ui-dic__body-inner {
  min-height: 0;
  overflow: hidden;
  margin: 0 -4px -4px;
  padding: 0 4px 4px;
}
.ui-dic__detail {
  margin: 2px 0 0;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-dic-text);
  white-space: pre-line;
  overflow-wrap: anywhere;
}
.ui-dic__actions {
  display: flex;
  align-items: center;
  /* Long or translated answers go on a second line instead of out of the card */
  flex-wrap: wrap;
  gap: 8px;
  min-height: 28px;
  margin-top: 12px;
}

/* Secondary: white with the card's hairline shadow */
.ui-dic__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  max-width: 100%;
  min-height: 28px;
  padding: 4px 10px;
  border-radius: 6px;
  text-align: center;
  overflow-wrap: anywhere;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  transition: background-color 140ms ease, box-shadow 140ms ease, transform 160ms var(--ui-dic-ease);
}
:where(.ui-dic) .ui-dic__btn { background: var(--ui-dic-card); box-shadow: var(--ui-dic-shadow); color: var(--ui-dic-strong); }
.ui-dic__btn:hover { box-shadow: var(--ui-dic-shadow-hover); }
.ui-dic__btn:active { transform: scale(0.97); }
/* Primary: a dark chip */
:where(.ui-dic) .ui-dic__btn--primary { background: var(--ui-dic-solid); box-shadow: none; color: var(--ui-dic-on-solid); }
.ui-dic__btn--primary:hover { background: var(--ui-dic-solid-hover); box-shadow: none; }

/* The answer: a minimal green fill in the place of the buttons */
.ui-dic__done {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: 100%;
  min-height: 28px;
  padding: 4px 10px 4px 8px;
  border-radius: 6px;
  background: var(--ui-dic-ok-bg);
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: var(--ui-dic-ok);
  overflow-wrap: anywhere;
  animation: ui-dic-in 360ms var(--ui-dic-ease);
}
.ui-dic__done > span { min-width: 0; }

.ui-dic__empty {
  display: none;
  margin: 0;
  padding: 14px 16px;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-dic-muted);
}
.ui-dic[data-clear] .ui-dic__empty { display: block; animation: ui-dic-in 420ms var(--ui-dic-ease) 300ms both; }

@keyframes ui-dic-in {
  from { opacity: 0; transform: translateY(3px); }
}
@keyframes ui-dic-pop {
  from { opacity: 0; transform: scale(0.6); }
}

/* Narrow cards (phones) */
@container (max-width: 340px) {
  .ui-dic__head { padding: 0 14px; }
  .ui-dic__item { padding: 12px 14px 14px; }
  :where(.ui-dic) .ui-dic__title--folded { padding: 14px 14px; }
  .ui-dic__empty { padding: 14px; }
}
/* Touch screens: bigger tap targets */
@media (pointer: coarse) {
  .ui-dic__btn, .ui-dic__done { min-height: 36px; padding: 8px 14px; }
  .ui-dic__done { padding: 8px 14px 8px 12px; }
  .ui-dic__actions { min-height: 36px; }
  :where(.ui-dic) .ui-dic__title--folded { padding-top: 14px; padding-bottom: 14px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-dic__row, .ui-dic__body { transition: none; }
  .ui-dic__done, .ui-dic__empty, .ui-dic__head .ui-dic__glyph, .ui-dic__head span { animation: none !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-dic {
  --ui-dic-card: #1c1c1e;
  --ui-dic-strong: #ffffff;
  --ui-dic-ink: rgba(255, 255, 255, 0.9);
  --ui-dic-text: rgba(255, 255, 255, 0.62);
  --ui-dic-muted: rgba(255, 255, 255, 0.46);
  --ui-dic-faint: rgba(255, 255, 255, 0.3);
  --ui-dic-line: rgba(255, 255, 255, 0.08);
  --ui-dic-wash: rgba(255, 255, 255, 0.04);
  --ui-dic-alert: #f0b232;
  --ui-dic-ok: #3ec27a;
  --ui-dic-ok-bg: rgba(26, 154, 82, 0.14);
  /* The primary inverts: a light chip with dark text */
  --ui-dic-solid: rgba(255, 255, 255, 0.9);
  --ui-dic-solid-hover: rgba(255, 255, 255, 0.82);
  --ui-dic-on-solid: #161618;
  --ui-dic-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-dic-shadow-hover: 0 0 0 0.5px rgba(255, 255, 255, 0.16), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-dic-focus: rgba(77, 141, 255, 0.5);
}
`;var _e=j(ke()),E=j(pe()),Zs=new Map;function Fb(e){Zs.get(e)?.(),window.clearTimeout(e)}function Wb(e,t){let a=window.matchMedia("(prefers-reduced-motion: reduce)");if(a.matches||document.documentElement.dataset.static==="true")return e(),0;let i=!1,n=0,l=()=>{a.removeEventListener("change",c),Zs.delete(n),window.clearTimeout(n)},u=()=>{i||(i=!0,l(),e())},c=()=>{a.matches&&u()};return n=window.setTimeout(u,t),Zs.set(n,l),a.addEventListener("change",c),n}var Ib=[{name:"Jonas Weber",email:"jonas@northwind.io"},{name:"Lena Hart",email:"lena@northwind.io"},{name:"Finance team",email:"billing@northwind.io"}],Xl=e=>e.name.trim().split(/\s+/)[0]??"",Pb=e=>e.trim().split(/\s+/).map(t=>t.match(/[\p{L}\p{N}]/u)?.[0]??"").join("").slice(0,2).toUpperCase(),Hh=e=>e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),ey={name:"",email:""},ty=[{id:"friendly",label:"Friendly",body:e=>`Hi ${Xl(e)}, a heads-up that your Growth plan renews on October 9 for $8,900 a year. If you'd like to add seats or switch to monthly billing, you can review the quote here:`},{id:"short",label:"Short",body:e=>`Hi ${Xl(e)}, your Growth plan renews on October 9 ($8,900/year). Quote for changes:`},{id:"formal",label:"Formal",body:e=>`Dear ${e.name}, this is a reminder that your Growth subscription is scheduled to renew on October 9 at $8,900 per year. Should you wish to adjust seats or billing, please review the attached quote:`}];function Bh({reference:e="SUB-1182",account:t="Northwind Logistics",amount:a="$8,900",status:i="Renews in 5 days",agent:n="Renewal agent",contacts:l=Ib,attachment:u="Renewal-quote.pdf",tones:c=ty,link:o={label:"Review quote",href:"#"},onSend:s,onDiscard:m,className:g}){let[f,h]=(0,_e.useState)(l[0]??ey),[x,S]=(0,_e.useState)(u),[N,d]=(0,_e.useState)(c[0]?.id??""),[r,p]=(0,_e.useState)(null),[v,T]=(0,_e.useState)(!1),[D,b]=(0,_e.useState)(!1),[_,C]=(0,_e.useState)("draft"),[R,le]=(0,_e.useState)(0),Ae=(0,_e.useRef)(null),Bt=ay(Ae),Oa=(0,_e.useRef)(null),si=(0,_e.useRef)(null),Te=(0,_e.useRef)([]),Tt=c.find(M=>M.id===N)?.body(f)??"",Ve=r??Tt;(0,_e.useEffect)(()=>()=>Te.current.forEach(M=>Fb(M)),[]),(0,_e.useEffect)(()=>{if(!D)return;let M=ft=>{si.current?.contains(ft.target)||b(!1)},De=ft=>ft.key==="Escape"&&b(!1);return document.addEventListener("pointerdown",M),document.addEventListener("keydown",De),()=>{document.removeEventListener("pointerdown",M),document.removeEventListener("keydown",De)}},[D]),(0,_e.useLayoutEffect)(()=>{let M=Oa.current;M&&(M.style.height="auto",M.style.height=`${M.scrollHeight}px`)},[v,Ve]),(0,_e.useLayoutEffect)(()=>{if(!v)return;let M=Oa.current;M&&(M.focus(),M.setSelectionRange(M.value.length,M.value.length))},[v]);let sa=()=>{p(Ve),T(!0)},Ln=M=>{M===N&&r===null||(d(M),p(null),T(!1),le(De=>De+1))},w=M=>{h(M),b(!1);let De=f.name.trim(),ft=[De&&Hh(De),Xl(f)&&`\\b${Hh(Xl(f))}\\b`].filter(Boolean);r!==null&&ft.length&&p(r.replace(new RegExp(ft.join("|"),"g"),Xt=>Xt===De?M.name.trim():Xl(M)))},k=()=>{_!=="draft"||!f.email||(T(!1),C("sending"),Te.current.push(Wb(()=>{C("sent"),s?.({to:f,body:`${Ve} ${o.label}: ${o.href}`,attachment:x})},900)))},Z=()=>{T(!1),C("discarded"),m?.()},me=()=>C("draft"),nt=_==="draft"||_==="sending",Ke=_==="sent"?{text:"Sent",tone:"ok"}:_==="discarded"?{text:"Discarded",tone:"muted"}:{text:"Ready for review",tone:"ok"};return(0,E.jsxs)("div",{className:["ui-edc",g].filter(Boolean).join(" "),"data-phase":_,children:[(0,E.jsx)("style",{href:"ui-email-draft-clean",precedence:"default",children:iy}),(0,E.jsxs)("div",{className:"ui-edc__record",children:[(0,E.jsxs)("div",{className:"ui-edc__ref",children:[(0,E.jsx)("span",{className:"ui-edc__id",title:e,children:e}),i&&(0,E.jsx)("span",{className:"ui-edc__status",dir:"auto",title:i,children:i}),(0,E.jsx)("span",{className:"ui-edc__amount",children:a})]}),(0,E.jsx)("span",{className:"ui-edc__account",dir:"auto",children:t})]}),(0,E.jsx)("div",{className:"ui-edc__outer",ref:Bt,"data-menu":D?"":void 0,children:(0,E.jsx)("div",{ref:Ae,children:nt?(0,E.jsxs)("div",{className:"ui-edc__draft","data-sending":_==="sending"?"":void 0,children:[(0,E.jsxs)("div",{className:"ui-edc__meta",children:[(0,E.jsxs)("div",{className:"ui-edc__to",ref:si,children:[(0,E.jsx)("span",{className:"ui-edc__label",children:"To"}),f.email?(0,E.jsxs)("button",{type:"button",className:"ui-edc__recipient","aria-haspopup":"listbox","aria-expanded":D,title:`${f.name} <${f.email}>`,onClick:()=>b(M=>!M),children:[(0,E.jsx)("span",{className:"ui-edc__name",dir:"auto",children:f.name}),(0,E.jsx)("span",{className:"ui-edc__email",children:f.email}),(0,E.jsx)("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:(0,E.jsx)("path",{d:"m8 10 4 4 4-4"})})]}):(0,E.jsx)("span",{className:"ui-edc__email",children:"No recipient"}),D&&(0,E.jsx)("ul",{className:"ui-edc__menu",role:"listbox","aria-label":"Recipient",children:l.map((M,De)=>(0,E.jsx)("li",{children:(0,E.jsxs)("button",{type:"button",role:"option","aria-selected":M.email===f.email,onClick:()=>w(M),children:[(0,E.jsx)("span",{className:"ui-edc__avatar","aria-hidden":"true",children:Pb(M.name)}),(0,E.jsxs)("span",{className:"ui-edc__menu-text",dir:"auto",children:[M.name,(0,E.jsx)("small",{children:M.email})]}),M.email===f.email&&(0,E.jsx)("svg",{className:"ui-edc__tick",viewBox:"0 0 24 24","aria-hidden":"true",children:(0,E.jsx)("path",{d:"m6 12.5 4 4 8-9"})})]})},`${M.email}-${De}`))})]}),x?(0,E.jsxs)("span",{className:"ui-edc__file",children:[(0,E.jsx)(Ql,{children:(0,E.jsx)("path",{d:"m15.5 7.5-6.4 6.4a1.8 1.8 0 0 0 2.5 2.5l6.7-6.7a3.5 3.5 0 0 0-5-5l-6.9 6.9a5.2 5.2 0 0 0 7.4 7.4l6-6"})}),(0,E.jsx)("span",{className:"ui-edc__file-name",title:x,children:x}),(0,E.jsx)("button",{type:"button","aria-label":`Remove ${x}`,onClick:()=>S(null),children:(0,E.jsx)(Ql,{children:(0,E.jsx)("path",{d:"M7 7l10 10M17 7 7 17"})})})]}):u&&(0,E.jsxs)("button",{type:"button",className:"ui-edc__attach",onClick:()=>S(u),children:[(0,E.jsx)(Ql,{children:(0,E.jsx)("path",{d:"M12 6v12M6 12h12"})}),(0,E.jsxs)("span",{className:"ui-edc__file-name",title:u,children:["Attach ",u]})]})]}),(0,E.jsx)("div",{className:"ui-edc__body",children:v?(0,E.jsx)("textarea",{autoFocus:!0,ref:Oa,className:"ui-edc__edit",dir:"auto",value:r??"",onChange:M=>p(M.target.value),onKeyDown:M=>{M.key==="Enter"&&(M.metaKey||M.ctrlKey)&&(M.preventDefault(),k()),M.key==="Escape"&&T(!1)},onBlur:()=>T(!1),"aria-label":"Email text"}):(0,E.jsxs)("p",{className:"ui-edc__text",dir:"auto",onClick:sa,title:"Click to edit",children:[Ve," ",(0,E.jsx)("a",{href:o.href,onClick:M=>M.stopPropagation(),children:o.label})]},R)}),(0,E.jsxs)("div",{className:"ui-edc__tune",children:[(0,E.jsxs)("div",{className:"ui-edc__tones",role:"group","aria-label":"Tone",children:[c.map(M=>(0,E.jsx)("button",{type:"button","aria-pressed":N===M.id&&r===null,onClick:()=>Ln(M.id),children:M.label},M.id)),(0,E.jsx)("button",{type:"button",className:"ui-edc__edit-btn","aria-pressed":v,"aria-label":"Edit text",onClick:sa,children:(0,E.jsx)(Ql,{children:(0,E.jsx)("path",{d:"M14.5 5.5 18.5 9.5M5 19l1-4L15.5 5.5l4 4L10 19l-5 0Z"})})})]}),(0,E.jsx)("span",{className:"ui-edc__hint",children:"\u2318 Enter to send"})]})]}):(0,E.jsxs)("div",{className:"ui-edc__receipt",role:"status",children:[(0,E.jsx)("span",{className:"ui-edc__receipt-icon","data-tone":_==="sent"?"ok":"muted","aria-hidden":"true",children:(0,E.jsx)(Ql,{children:_==="sent"?(0,E.jsx)("path",{d:"m6 12.5 4 4 8-9"}):(0,E.jsx)("path",{d:"M7 7l10 10M17 7 7 17"})})}),(0,E.jsx)("span",{className:"ui-edc__receipt-text",children:_==="sent"?(0,E.jsxs)(E.Fragment,{children:["Sent to ",(0,E.jsx)("b",{dir:"auto",children:f.name}),x?` with ${x}`:""]}):"Draft discarded"}),(0,E.jsx)("button",{type:"button",className:"ui-edc__undo",onClick:me,children:"Undo"})]})})}),(0,E.jsxs)("div",{className:"ui-edc__foot",children:[(0,E.jsx)("span",{className:"ui-edc__agent",title:n,children:n}),(0,E.jsx)("span",{className:"ui-edc__badge","data-tone":Ke.tone,children:Ke.text},Ke.text),nt&&(0,E.jsxs)("div",{className:"ui-edc__buttons",children:[(0,E.jsx)("button",{type:"button",className:"ui-edc__secondary",onClick:Z,disabled:_==="sending",children:"Discard"}),(0,E.jsx)("button",{type:"button",className:"ui-edc__primary",onClick:k,disabled:_==="sending"||!f.email,children:_==="sending"?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)("span",{className:"ui-edc__spinner","aria-hidden":"true"}),"Sending"]}):"Send email"})]})]})]})}var Ql=({children:e})=>(0,E.jsx)("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:e});function ay(e){let t=(0,_e.useRef)(null);return(0,_e.useLayoutEffect)(()=>{let a=t.current,i=e.current;if(!a||!i)return;let n=()=>{a.style.height=`${i.offsetHeight}px`};n();let l=new ResizeObserver(n);l.observe(i);let u=requestAnimationFrame(()=>a.setAttribute("data-smooth",""));return()=>{l.disconnect(),cancelAnimationFrame(u)}},[e]),t}var iy=`
/* Colors and motion as variables \u2013 override them on .ui-edc */
.ui-edc {
  --ui-edc-card: #ffffff;
  --ui-edc-strong: #000000;
  --ui-edc-ink: rgba(0, 0, 0, 0.88);
  --ui-edc-text: rgba(0, 0, 0, 0.61);
  --ui-edc-muted: rgba(0, 0, 0, 0.45);
  --ui-edc-faint: rgba(0, 0, 0, 0.27);
  --ui-edc-icon: rgba(0, 0, 0, 0.447);
  --ui-edc-line: rgba(0, 0, 0, 0.06);
  --ui-edc-fill: rgba(0, 0, 0, 0.06);
  --ui-edc-wash: rgba(0, 0, 0, 0.03);
  --ui-edc-solid: rgba(0, 0, 0, 0.88);
  --ui-edc-on-solid: #fcfcfc;
  --ui-edc-accent: rgba(0, 96, 226, 0.765);
  --ui-edc-ok: #1a9a52;
  --ui-edc-ok-bg: rgba(26, 154, 82, 0.08);
  --ui-edc-warn: #b47a06;
  --ui-edc-warn-bg: rgba(232, 162, 12, 0.12);
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-edc-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-edc-shadow-pop: 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 12px 28px -10px rgba(0, 0, 0, 0.16), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-edc-focus: rgba(0, 96, 226, 0.35);
  --ui-edc-ease: cubic-bezier(0.22, 1, 0.36, 1);
  position: relative;
  box-sizing: border-box;
  container-type: inline-size;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 480px;
  border-radius: 10px;
  background: var(--ui-edc-card);
  box-shadow: var(--ui-edc-shadow);
  font-family: "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  color: var(--ui-edc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-edc *, .ui-edc *::before, .ui-edc *::after { box-sizing: border-box; }
:where(.ui-edc) button {
  appearance: none;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  color: inherit;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.ui-edc button:focus-visible, .ui-edc a:focus-visible { outline: 2px solid var(--ui-edc-focus); outline-offset: 1px; }
:where(.ui-edc) svg {
  display: block;
  width: 16px;
  height: 16px;
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* ---------- The record, heading the card ---------- */

.ui-edc__record { display: grid; padding: 12px 16px; border-bottom: 0.5px solid var(--ui-edc-line); }
.ui-edc__ref { display: flex; align-items: center; gap: 8px; min-width: 0; }
/* The status gives way first, then the reference \u2013 the amount never does */
.ui-edc__id { flex: 0 1 auto; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; font-size: 15px; font-weight: 500; line-height: 24px; color: var(--ui-edc-strong); }
.ui-edc__status {
  flex: 0 100 auto;
  min-width: 0;
  overflow: hidden;
  padding: 2px 6px;
  border-radius: 5px;
  background: var(--ui-edc-warn-bg);
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
  color: var(--ui-edc-warn);
  white-space: nowrap;
  text-overflow: ellipsis;
}
.ui-edc__amount {
  flex: none;
  margin-left: auto;
  font-size: 15px;
  font-weight: 500;
  line-height: 24px;
  font-variant-numeric: tabular-nums;
  color: var(--ui-edc-strong);
}
.ui-edc__account { overflow-wrap: anywhere; font-size: 12px; line-height: 16px; color: var(--ui-edc-text); }

/* ---------- The email: only this part changes height ---------- */

.ui-edc__outer { position: relative; overflow: hidden; overflow: clip; }
/* The recipient menu may reach out of the card while it's open \u2013 the height doesn't move then */
.ui-edc__outer[data-menu] { overflow: visible; z-index: 2; }
.ui-edc__outer[data-smooth] { transition: height 360ms var(--ui-edc-ease); }

.ui-edc__draft { animation: ui-edc-in 320ms var(--ui-edc-ease) both; transition: opacity 220ms ease; }
.ui-edc__draft[data-sending] { opacity: 0.6; pointer-events: none; }

.ui-edc__meta {
  display: flex;
  min-width: 0;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 12px 10px 16px;
  border-bottom: 0.5px solid var(--ui-edc-line);
}
.ui-edc__to { position: relative; display: flex; align-items: center; gap: 8px; min-width: 0; }
.ui-edc__label { flex: none; font-size: 13px; color: var(--ui-edc-muted); }
/* Recipient: the button-switch look \u2013 a hairline, the address in gray */
.ui-edc__recipient {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  height: 28px;
  padding: 0 6px 0 10px;
  border-radius: 6px;
  box-shadow: inset 0 0 0 0.5px var(--ui-edc-line);
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
  color: var(--ui-edc-ink);
  transition: background-color 160ms ease;
}
.ui-edc__recipient:hover,
.ui-edc__recipient[aria-expanded="true"] { background: var(--ui-edc-wash); }
/* A long name shortens; the address gives way before it */
.ui-edc__name { flex: 0 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.ui-edc__email { flex: 0 100 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; font-weight: 400; color: var(--ui-edc-muted); }
.ui-edc__recipient svg { color: var(--ui-edc-icon); transition: transform 220ms var(--ui-edc-ease); }
.ui-edc__recipient[aria-expanded="true"] svg { transform: rotate(180deg); }

/* Recipient menu: a white popover */
.ui-edc__menu {
  position: absolute;
  top: calc(100% + 6px);
  left: 26px;
  z-index: 5;
  display: grid;
  gap: 2px;
  width: 260px;
  max-width: calc(100cqw - 40px);
  max-height: 288px;
  overflow-y: auto;
  overscroll-behavior: contain;
  margin: 0;
  padding: 4px;
  list-style: none;
  border-radius: 10px;
  background: var(--ui-edc-card);
  box-shadow: var(--ui-edc-shadow-pop);
  animation: ui-edc-menu 200ms var(--ui-edc-ease) both;
  transform-origin: top left;
}
.ui-edc__menu button {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 6px 8px;
  border-radius: 6px;
  text-align: left;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-edc-ink);
}
.ui-edc__menu button:hover { background: var(--ui-edc-fill); }
.ui-edc__avatar {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  flex: none;
  border-radius: 6px;
  background: var(--ui-edc-fill);
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.5px;
  color: var(--ui-edc-text);
}
.ui-edc__menu-text { display: grid; flex: 1; min-width: 0; overflow-wrap: anywhere; }
.ui-edc__menu-text small { overflow: hidden; font-size: 12px; line-height: 16px; white-space: nowrap; text-overflow: ellipsis; color: var(--ui-edc-muted); }
.ui-edc__tick { color: var(--ui-edc-accent); stroke-width: 1.8; }

/* Attachment */
.ui-edc__file {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  font-size: 13px;
  white-space: nowrap;
  color: var(--ui-edc-text);
}
.ui-edc__file > svg { color: var(--ui-edc-icon); }
.ui-edc__file-name { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.ui-edc__file button {
  display: grid;
  place-items: center;
  flex: none;
  width: 24px;
  height: 24px;
  margin-left: -2px;
  border-radius: 6px;
  color: var(--ui-edc-icon);
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-edc__file button svg { width: 14px; height: 14px; }
.ui-edc__file button:hover { background: var(--ui-edc-wash); color: var(--ui-edc-ink); }
.ui-edc__attach {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  height: 28px;
  padding: 0 8px 0 6px;
  border-radius: 6px;
  font-size: 13px;
  white-space: nowrap;
  color: var(--ui-edc-text);
  transition: background-color 160ms ease, color 160ms ease;
  animation: ui-edc-fade 220ms ease both;
}
.ui-edc__attach svg { color: var(--ui-edc-icon); }
.ui-edc__attach:hover { background: var(--ui-edc-wash); color: var(--ui-edc-ink); }

/* Body */
.ui-edc__body { padding: 14px 16px 2px; }
.ui-edc__text {
  margin: -4px -6px;
  padding: 4px 6px;
  border-radius: 6px;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-edc-ink);
  white-space: pre-line;
  overflow-wrap: anywhere;
  cursor: text;
  transition: background-color 160ms ease;
  animation: ui-edc-fade 280ms ease both;
}
.ui-edc__text:hover { background: var(--ui-edc-wash); }
.ui-edc__text a {
  color: var(--ui-edc-strong);
  font-weight: 500;
  text-decoration: underline;
  text-decoration-color: var(--ui-edc-faint);
  text-decoration-thickness: 1px;
  text-underline-offset: 3px;
  transition: text-decoration-color 160ms ease;
}
.ui-edc__text a:hover { text-decoration-color: currentColor; }
.ui-edc__edit {
  display: block;
  width: calc(100% + 12px);
  margin: -4px -6px;
  padding: 4px 6px;
  border: 0;
  border-radius: 6px;
  background: var(--ui-edc-wash);
  box-shadow: inset 0 0 0 0.5px var(--ui-edc-line);
  outline: none;
  resize: none;
  overflow: hidden;
  font: inherit;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-edc-strong);
  caret-color: var(--ui-edc-accent);
}

/* Tones and the pencil */
.ui-edc__tune {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 12px 14px 16px;
}
.ui-edc__tones { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; min-width: 0; }
.ui-edc__tones button {
  display: inline-flex;
  align-items: center;
  height: 28px;
  padding: 4px 10px;
  border-radius: 6px;
  box-shadow: inset 0 0 0 0.5px var(--ui-edc-line);
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  white-space: nowrap;
  color: var(--ui-edc-text);
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-edc__tones button:hover { background: var(--ui-edc-wash); color: var(--ui-edc-ink); }
.ui-edc__tones button[aria-pressed="true"] { background: var(--ui-edc-fill); color: var(--ui-edc-ink); }
/* Edit: a ghost icon button */
.ui-edc__tones .ui-edc__edit-btn {
  justify-content: center;
  width: 28px;
  margin-left: 4px;
  padding: 0;
  box-shadow: none;
  color: var(--ui-edc-icon);
}
.ui-edc__tones .ui-edc__edit-btn:hover { color: var(--ui-edc-ink); }
.ui-edc__tones .ui-edc__edit-btn[aria-pressed="true"] { background: var(--ui-edc-fill); color: var(--ui-edc-ink); }
.ui-edc__hint { flex: none; font-size: 12px; line-height: 16px; white-space: nowrap; color: var(--ui-edc-faint); }

/* ---------- Receipt after send / discard ---------- */

.ui-edc__receipt {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 12px 12px 16px;
  font-size: 13px;
  color: var(--ui-edc-text);
  animation: ui-edc-in 320ms var(--ui-edc-ease) both;
}
.ui-edc__receipt b { font-weight: 500; color: var(--ui-edc-strong); }
.ui-edc__receipt-icon {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  flex: none;
  border-radius: 6px;
  background: var(--ui-edc-fill);
  color: var(--ui-edc-icon);
}
.ui-edc__receipt-icon[data-tone="ok"] { background: var(--ui-edc-ok-bg); color: var(--ui-edc-ok); }
.ui-edc__receipt-icon svg { width: 14px; height: 14px; stroke-width: 2; }
.ui-edc__receipt-text { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ui-edc__undo {
  flex: none;
  height: 28px;
  padding: 0 10px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  color: var(--ui-edc-ink);
  transition: background-color 160ms ease;
}
.ui-edc__undo:hover { background: var(--ui-edc-wash); }

/* ---------- The last row ---------- */

/* Discard and Send drop to their own row when the row runs out of room */
.ui-edc__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  min-height: 48px;
  padding: 10px 10px 10px 16px;
  border-top: 0.5px solid var(--ui-edc-line);
}
.ui-edc__agent { min-width: 0; overflow: hidden; font-size: 13px; white-space: nowrap; text-overflow: ellipsis; color: var(--ui-edc-ink); }
.ui-edc__badge {
  flex: none;
  padding: 2px 6px;
  border-radius: 5px;
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
  white-space: nowrap;
  animation: ui-edc-fade 260ms ease both;
}
.ui-edc__badge[data-tone="ok"] { background: var(--ui-edc-ok-bg); color: var(--ui-edc-ok); }
.ui-edc__badge[data-tone="muted"] { background: var(--ui-edc-fill); color: var(--ui-edc-text); }
.ui-edc__buttons { display: flex; flex: none; gap: 8px; margin-left: auto; }
.ui-edc__secondary,
.ui-edc__primary {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 10px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  white-space: nowrap;
  transition: background-color 160ms ease, box-shadow 160ms ease, transform 160ms var(--ui-edc-ease);
}
/* Discard: white with the card's hairline shadow */
.ui-edc__secondary { background: var(--ui-edc-card); box-shadow: var(--ui-edc-shadow); color: var(--ui-edc-strong); }
.ui-edc__secondary:hover:not(:disabled) { background: linear-gradient(var(--ui-edc-wash), var(--ui-edc-wash)), var(--ui-edc-card); }
/* Send: the dark chip */
.ui-edc__primary { background: var(--ui-edc-solid); color: var(--ui-edc-on-solid); }
.ui-edc__primary:hover:not(:disabled) { background: var(--ui-edc-strong); }
.ui-edc__secondary:disabled, .ui-edc__primary:disabled { cursor: default; }
.ui-edc__secondary:not(:disabled):active, .ui-edc__primary:not(:disabled):active { transform: scale(0.97); }
.ui-edc__spinner {
  width: 12px;
  height: 12px;
  border: 1.5px solid color-mix(in srgb, var(--ui-edc-on-solid) 30%, transparent);
  border-top-color: var(--ui-edc-on-solid);
  border-radius: 50%;
  animation: ui-edc-spin 700ms linear infinite;
}

@keyframes ui-edc-in { from { opacity: 0; transform: translateY(4px); } }
@keyframes ui-edc-fade { from { opacity: 0; } }
@keyframes ui-edc-menu { from { opacity: 0; transform: scale(0.97) translateY(-4px); } }
@keyframes ui-edc-spin { to { transform: rotate(360deg); } }

/* Narrow containers (phones): the address, hint and author step back */
@container (max-width: 440px) {
  .ui-edc__email, .ui-edc__hint { display: none; }
}
@container (max-width: 380px) {
  .ui-edc__record { padding: 12px 14px; }
  .ui-edc__meta, .ui-edc__tune, .ui-edc__receipt, .ui-edc__foot { padding-left: 14px; }
  .ui-edc__body { padding-left: 14px; padding-right: 14px; }
  .ui-edc[data-phase="draft"] .ui-edc__agent,
  .ui-edc[data-phase="sending"] .ui-edc__agent { display: none; }
  .ui-edc__tones { gap: 2px; }
  .ui-edc__tones button { padding: 4px 8px; }
  .ui-edc__tones .ui-edc__edit-btn { margin-left: 2px; }
}
/* Touch screens: taller hit targets */
@media (pointer: coarse) {
  .ui-edc__recipient, .ui-edc__tones button, .ui-edc__secondary, .ui-edc__primary, .ui-edc__undo, .ui-edc__attach { height: 34px; }
  .ui-edc__tones .ui-edc__edit-btn { width: 34px; }
  .ui-edc__file button { width: 30px; height: 30px; }
  .ui-edc__menu button { padding: 9px 8px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-edc__outer[data-smooth] { transition: none; }
  .ui-edc__draft, .ui-edc__receipt, .ui-edc__text, .ui-edc__badge, .ui-edc__menu, .ui-edc__attach { animation: none; }
}

/* Text fields: no focus box while typing \u2013 also against global :focus-visible rules of the host page */
.ui-edc input:not([type="checkbox"]):not([type="radio"]):focus-visible,
.ui-edc textarea:focus-visible,
.ui-edc [contenteditable]:focus-visible { outline: none; }

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-edc {
  --ui-edc-card: #1c1c1e;
  --ui-edc-strong: #ffffff;
  --ui-edc-ink: rgba(255, 255, 255, 0.9);
  --ui-edc-text: rgba(255, 255, 255, 0.62);
  --ui-edc-muted: rgba(255, 255, 255, 0.46);
  --ui-edc-faint: rgba(255, 255, 255, 0.3);
  --ui-edc-icon: rgba(255, 255, 255, 0.5);
  --ui-edc-line: rgba(255, 255, 255, 0.08);
  --ui-edc-fill: rgba(255, 255, 255, 0.08);
  --ui-edc-wash: rgba(255, 255, 255, 0.04);
  --ui-edc-solid: rgba(255, 255, 255, 0.92);
  --ui-edc-on-solid: #161618;
  --ui-edc-accent: #4d8dff;
  --ui-edc-ok: #3ec27a;
  --ui-edc-ok-bg: rgba(62, 194, 122, 0.14);
  --ui-edc-warn: #f0b43c;
  --ui-edc-warn-bg: rgba(232, 162, 12, 0.14);
  --ui-edc-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-edc-shadow-pop: 0 0 0 0.5px rgba(255, 255, 255, 0.12), 0 12px 28px -10px rgba(0, 0, 0, 0.6);
  --ui-edc-focus: rgba(77, 141, 255, 0.5);
}
:where(.dark, [data-theme="dark"]) .ui-edc__primary:hover:not(:disabled) { background: #ffffff; }
`;var Ht=j(ke()),L=j(pe()),Ks=["No signal","Weak signal","Good signal","Strong signal"],Uc=e=>{let t=Math.round(Number(e));return Number.isFinite(t)?Math.min(3,Math.max(0,t)):0},ny=e=>/^\p{Lu}\p{Ll}/u.test(e)?e.charAt(0).toLowerCase()+e.slice(1):e;function Vh({title:e="Smart recommendation",options:t,onAccept:a,onUndo:i,defaultOpen:n=!0,className:l}){let[u,c]=(0,Ht.useState)(0),[o,s]=(0,Ht.useState)(null),[m,g]=(0,Ht.useState)(n),[f,h]=(0,Ht.useState)(!1),x=(0,Ht.useRef)(null),[S,N]=(0,Ht.useState)(!1);(0,Ht.useLayoutEffect)(()=>{let b=x.current,_=b?.querySelector(".ui-src__menu"),C=b?.closest(".ui-src");if(!f||!b||!_||!C||getComputedStyle(b).position==="static")return N(!1);N(b.getBoundingClientRect().right-_.offsetWidth<C.getBoundingClientRect().left-24)},[f]),(0,Ht.useEffect)(()=>{if(!f)return;let b=C=>!x.current?.contains(C.target)&&h(!1),_=C=>C.key==="Escape"&&h(!1);return window.addEventListener("pointerdown",b),window.addEventListener("keydown",_),()=>{window.removeEventListener("pointerdown",b),window.removeEventListener("keydown",_)}},[f]);let d=u<t.length?u:0,r=t[d];if(!r)return null;let p=d===0,v=o===d,T=Uc(r.signal),D=`Accept ${ny(String(r.label))}`;return(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)("style",{href:"ui-smart-recommendation-clean",precedence:"default",children:uy}),(0,L.jsxs)("section",{className:["ui-src",l].filter(Boolean).join(" "),"aria-label":e,"data-accepted":v||void 0,children:[(0,L.jsxs)("button",{type:"button",className:"ui-src__head","aria-expanded":m,onClick:()=>g(b=>!b),children:[(0,L.jsx)(ly,{}),(0,L.jsx)("span",{className:"ui-src__title",dir:"auto",title:e,children:e}),!p&&(0,L.jsx)("span",{className:"ui-src__pill",children:"Alternative"}),(0,L.jsx)("span",{className:"ui-src__chevron",children:(0,L.jsx)(Hc,{d:"m4.5 6.25 3.5 3.5 3.5-3.5"})})]}),(0,L.jsx)("div",{className:"ui-src__body","data-open":m||void 0,inert:!m,children:(0,L.jsx)("p",{className:"ui-src__reason",dir:"auto",children:r.reason},d)}),(0,L.jsxs)("footer",{className:"ui-src__foot",children:[(0,L.jsxs)("span",{className:"ui-src__signal","data-level":T,title:Ks[T],children:[(0,L.jsx)("span",{className:"ui-src__bars","aria-hidden":"true",children:[1,2,3].map(b=>(0,L.jsx)("span",{"data-on":T>=b||void 0},b))}),Ks[T]]}),(0,L.jsxs)("div",{className:"ui-src__actions",children:[t.length>1&&!v&&(0,L.jsxs)("div",{className:"ui-src__alt",ref:x,children:[(0,L.jsxs)("button",{type:"button",className:"ui-src__btn ui-src__btn--icon","aria-haspopup":"menu","aria-expanded":f,onClick:()=>h(b=>!b),children:[(0,L.jsx)(Hc,{d:"M5 12.5v-9M2.75 5.75 5 3.5l2.25 2.25M11 3.5v9M8.75 10.25 11 12.5l2.25-2.25"}),"Alternatives"]}),f&&(0,L.jsx)("div",{className:"ui-src__menu",role:"menu","data-flip":S||void 0,children:t.map((b,_)=>(0,L.jsxs)("button",{type:"button",role:"menuitemradio","aria-checked":_===d,className:"ui-src__option",onClick:()=>{c(_),h(!1),g(!0)},children:[(0,L.jsxs)("span",{className:"ui-src__option-label",children:[(0,L.jsx)("span",{className:"ui-src__option-name",dir:"auto",title:b.label,children:b.label}),_===0&&(0,L.jsx)("span",{className:"ui-src__tag",children:"Recommended"})]}),(0,L.jsx)("span",{className:"ui-src__mini","data-level":Uc(b.signal),"aria-label":Ks[Uc(b.signal)],children:[1,2,3].map(C=>(0,L.jsx)("span",{"data-on":Uc(b.signal)>=C||void 0},C))})]},`${b.id}-${_}`))})]}),v?(0,L.jsxs)(L.Fragment,{children:[(0,L.jsxs)("span",{className:"ui-src__done",role:"status",children:[(0,L.jsx)(Hc,{d:"m3.5 8.5 3 3 6-7"}),(0,L.jsxs)("span",{className:"ui-src__done-text",title:`${r.label} accepted`,children:[(0,L.jsx)("bdi",{children:r.label})," accepted"]})]}),(0,L.jsxs)("button",{type:"button",className:"ui-src__btn ui-src__btn--icon",onClick:()=>{s(null),i?.(r)},children:[(0,L.jsx)(Hc,{d:"M3.5 6.5h6.25a2.75 2.75 0 0 1 0 5.5H8M5.75 4.25 3.5 6.5l2.25 2.25"}),"Undo"]})]}):(0,L.jsx)("button",{type:"button",className:"ui-src__btn ui-src__btn--primary",title:D,onClick:()=>{s(d),h(!1),a?.(r)},children:(0,L.jsx)("span",{className:"ui-src__btn-text",children:D})})]})]})]})]})}var ly=()=>(0,L.jsxs)("svg",{viewBox:"0 0 16 16",className:"ui-src__mark","aria-hidden":"true",children:[(0,L.jsx)("path",{d:"M6.5 2.2c.2 0 .36.14.4.33.53 2.6 1.4 3.48 4 4.02a.4.4 0 0 1 0 .79c-2.6.53-3.47 1.4-4 4a.4.4 0 0 1-.8 0c-.53-2.6-1.4-3.47-4-4a.4.4 0 0 1 0-.79c2.6-.54 3.47-1.42 4-4.02a.4.4 0 0 1 .4-.33Z"}),(0,L.jsx)("path",{d:"M12 9.6c.12 0 .22.08.25.2.28 1.3.72 1.75 2.03 2.03a.25.25 0 0 1 0 .49c-1.31.28-1.75.72-2.03 2.03a.25.25 0 0 1-.5 0c-.28-1.31-.72-1.75-2.03-2.03a.25.25 0 0 1 0-.49c1.31-.28 1.75-.73 2.03-2.03a.25.25 0 0 1 .25-.2Z"})]}),Hc=({d:e})=>(0,L.jsx)("svg",{viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,L.jsx)("path",{d:e})}),uy=`
/* Colors and motion as variables \u2013 override them on .ui-src */
.ui-src {
  --ui-src-card: #ffffff;
  --ui-src-strong: #000000;
  --ui-src-ink: rgba(0, 0, 0, 0.88);
  --ui-src-text: rgba(0, 0, 0, 0.61);
  --ui-src-muted: rgba(0, 0, 0, 0.45);
  --ui-src-faint: rgba(0, 0, 0, 0.27);
  --ui-src-icon: rgba(0, 0, 0, 0.447);
  --ui-src-line: rgba(0, 0, 0, 0.06);
  --ui-src-wash: rgba(0, 0, 0, 0.03);
  --ui-src-fill: rgba(0, 0, 0, 0.06);
  --ui-src-bar: rgba(0, 0, 0, 0.1);
  --ui-src-accent: rgba(0, 96, 226, 0.765);
  --ui-src-accent-bg: rgba(0, 96, 226, 0.05);
  --ui-src-accent-line: rgba(0, 96, 226, 0.35);
  --ui-src-tag: rgba(0, 96, 226, 0.08);
  --ui-src-alt: #5b5bd6;
  --ui-src-alt-bg: rgba(91, 91, 214, 0.1);
  --ui-src-ok: #1a9a52;
  --ui-src-ok-bg: rgba(26, 154, 82, 0.08);
  --ui-src-warn: #e8a20c;
  --ui-src-solid: rgba(0, 0, 0, 0.88);
  --ui-src-solid-hover: rgba(0, 0, 0, 0.8);
  --ui-src-on-solid: #fcfcfc;
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-src-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-src-shadow-hover: 0 0 0 0.5px rgba(0, 0, 0, 0.1), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 3px 0 rgba(0, 0, 0, 0.07);
  --ui-src-shadow-pop: 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 12px 28px -10px rgba(0, 0, 0, 0.16), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-src-focus: rgba(0, 96, 226, 0.35);
  --ui-src-ease: cubic-bezier(0.22, 1, 0.36, 1);
  box-sizing: border-box;
  container-type: inline-size;
  width: 100%;
  max-width: 440px;
  /* One white card \u2013 the edge is a shadow, not a border */
  border-radius: 10px;
  background: var(--ui-src-card);
  box-shadow: var(--ui-src-shadow);
  font-family: "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  color: var(--ui-src-ink);
  text-align: left;
  -webkit-font-smoothing: antialiased;
}
.ui-src *, .ui-src *::before, .ui-src *::after { box-sizing: border-box; }
:where(.ui-src) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; }
:where(.ui-src) svg { display: block; flex: none; }
.ui-src button:focus-visible { outline: 2px solid var(--ui-src-focus); outline-offset: 1px; }

/* The heading row folds the reason in and out */
.ui-src__head {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: 44px;
  padding: 0 12px 0 16px;
  border-radius: 10px 10px 0 0;
  text-align: left;
  transition: background-color 140ms ease;
}
.ui-src__head:hover { background: var(--ui-src-wash); }
.ui-src button.ui-src__head:focus-visible { outline-offset: -2px; }
.ui-src__mark { width: 16px; height: 16px; fill: var(--ui-src-accent); }
.ui-src__title { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; font-weight: 500; color: var(--ui-src-strong); }
.ui-src__pill {
  flex: none;
  padding: 0 6px;
  border-radius: 5px;
  background: var(--ui-src-alt-bg);
  font-size: 12px;
  font-weight: 500;
  line-height: 20px;
  color: var(--ui-src-alt);
  animation: ui-src-swap 300ms var(--ui-src-ease);
}
.ui-src__chevron {
  display: grid;
  place-items: center;
  flex: none;
  width: 20px;
  height: 20px;
  margin-left: auto;
  color: var(--ui-src-icon);
  transition: transform 280ms var(--ui-src-ease), color 140ms ease;
}
.ui-src__head:hover .ui-src__chevron { color: var(--ui-src-ink); }
.ui-src__head[aria-expanded="false"] .ui-src__chevron { transform: rotate(-90deg); }

/* Only the reason folds \u2013 the last row never gets clipped */
.ui-src__body {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 340ms var(--ui-src-ease);
}
.ui-src__body[data-open] { grid-template-rows: 1fr; }
.ui-src__reason {
  min-height: 0;
  overflow: hidden;
  margin: 0;
  padding: 0 16px;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-src-text);
  text-align: start;
  white-space: pre-line;
  overflow-wrap: anywhere;
  animation: ui-src-swap 360ms var(--ui-src-ease);
}
.ui-src__body[data-open] .ui-src__reason { padding-bottom: 14px; }
.ui-src__reason strong { font-weight: 500; color: var(--ui-src-ink); }

/* The last row: the signal on the left, the actions on the right */
.ui-src__foot {
  display: flex;
  align-items: center;
  /* Narrow cards: the actions move below the signal instead of running out of the card */
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px 10px;
  min-height: 48px;
  padding: 10px 10px 10px 16px;
  border-top: 0.5px solid var(--ui-src-line);
}
.ui-src__signal {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  line-height: 16px;
  white-space: nowrap;
  color: var(--ui-src-text);
}
.ui-src__bars, .ui-src__mini { display: inline-flex; align-items: flex-end; gap: 2px; }
.ui-src__bars span, .ui-src__mini span {
  width: 3px;
  border-radius: 1px;
  background: var(--ui-src-bar);
  transition: background-color 260ms ease;
}
.ui-src__bars span:nth-child(1), .ui-src__mini span:nth-child(1) { height: 5px; }
.ui-src__bars span:nth-child(2), .ui-src__mini span:nth-child(2) { height: 8px; }
.ui-src__bars span:nth-child(3), .ui-src__mini span:nth-child(3) { height: 11px; }
.ui-src [data-level="1"] > span[data-on] { background: var(--ui-src-warn); }
.ui-src [data-level="2"] > span[data-on] { background: var(--ui-src-accent); }
.ui-src [data-level="3"] > span[data-on] { background: var(--ui-src-ok); }
.ui-src [data-level="0"] > span:first-child { background: var(--ui-src-faint); }

/* Never wider than the row \u2013 a long label shortens in its button instead of running out of the card */
.ui-src__actions { display: flex; align-items: center; gap: 8px; min-width: 0; max-width: 100%; margin-left: auto; }
.ui-src__alt, .ui-src__btn--icon { flex: none; }

/* Secondary: white with the card's hairline shadow */
.ui-src__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 28px;
  padding: 0 10px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  min-width: 0;
  max-width: 100%;
  white-space: nowrap;
  transition: background-color 140ms ease, box-shadow 140ms ease, transform 160ms var(--ui-src-ease);
}
.ui-src__btn-text { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
:where(.ui-src) .ui-src__btn { background: var(--ui-src-card); box-shadow: var(--ui-src-shadow); color: var(--ui-src-strong); }
.ui-src__btn--icon { padding: 0 10px 0 8px; }
.ui-src__btn--icon svg { color: var(--ui-src-icon); }
.ui-src__btn:hover { box-shadow: var(--ui-src-shadow-hover); }
.ui-src__btn[aria-expanded="true"] { background: var(--ui-src-wash); }
.ui-src__btn:active { transform: scale(0.97); }
/* Primary: a dark chip */
:where(.ui-src) .ui-src__btn--primary { background: var(--ui-src-solid); box-shadow: none; color: var(--ui-src-on-solid); }
.ui-src__btn--primary:hover { background: var(--ui-src-solid-hover); box-shadow: none; }

/* Accepted: a minimal green fill in the place of the button */
.ui-src__done {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  height: 28px;
  padding: 0 10px 0 8px;
  border-radius: 6px;
  background: var(--ui-src-ok-bg);
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: var(--ui-src-ok);
  animation: ui-src-swap 300ms var(--ui-src-ease);
}
.ui-src__done-text { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }

/* Alternatives: a white popover above the button */
.ui-src__alt { position: relative; }
.ui-src__menu {
  position: absolute;
  bottom: calc(100% + 6px);
  right: 0;
  z-index: 5;
  display: grid;
  gap: 2px;
  /* The column never grows with a long name; a long list scrolls */
  grid-template-columns: minmax(0, 1fr);
  width: 248px;
  max-height: min(320px, 60vh);
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 4px;
  border-radius: 10px;
  background: var(--ui-src-card);
  box-shadow: var(--ui-src-shadow-pop);
  animation: ui-src-drop 180ms var(--ui-src-ease);
}
.ui-src__menu[data-flip] { right: auto; left: 0; }
/* Narrow: the actions sit on their own row \u2013 the menu lines up with its right edge so it stays inside */
@container (max-width: 420px) {
  .ui-src__actions { position: relative; }
  .ui-src__alt { position: static; }
  .ui-src__menu { width: min(248px, 100cqw - 20px); }
}
.ui-src__option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  height: 32px;
  padding: 0 10px 0 8px;
  border-radius: 6px;
  font-size: 13px;
  line-height: 20px;
  text-align: left;
  color: var(--ui-src-ink);
  transition: background-color 90ms ease-out;
}
.ui-src__option:hover { background: var(--ui-src-wash); }
/* The chosen one: a light blue fill with a hairline */
.ui-src__option[aria-checked="true"] { background: var(--ui-src-accent-bg); box-shadow: inset 0 0 0 0.5px var(--ui-src-accent-line); }
.ui-src button.ui-src__option:focus-visible { outline-offset: -2px; }
.ui-src__option-label { display: inline-flex; flex: 0 1 auto; align-items: center; gap: 6px; min-width: 0; }
.ui-src__mini { flex: none; }
.ui-src__option-name { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-src__tag {
  flex: none;
  padding: 0 5px;
  border-radius: 5px;
  background: var(--ui-src-tag);
  font-size: 11px;
  font-weight: 500;
  line-height: 18px;
  color: var(--ui-src-accent);
}

@keyframes ui-src-swap { from { opacity: 0; transform: translateY(2px); } }
@keyframes ui-src-drop { from { opacity: 0; transform: translateY(4px) scale(0.98); } }

/* Narrow cards (phones) */
@container (max-width: 340px) {
  .ui-src__head { padding: 0 10px 0 14px; }
  .ui-src__reason { padding: 0 14px; }
  .ui-src__foot { padding: 10px 10px 10px 14px; }
}
/* Touch screens: bigger tap targets */
@media (pointer: coarse) {
  .ui-src__head { height: 48px; }
  .ui-src__btn, .ui-src__done { height: 36px; }
  .ui-src__btn { padding: 0 14px; }
  .ui-src__btn--icon, .ui-src__done { padding: 0 14px 0 12px; }
  .ui-src__option { height: 40px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-src__reason, .ui-src__done, .ui-src__menu, .ui-src__pill { animation: none; }
  .ui-src__body, .ui-src__chevron { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-src {
  --ui-src-card: #1c1c1e;
  --ui-src-strong: #ffffff;
  --ui-src-ink: rgba(255, 255, 255, 0.9);
  --ui-src-text: rgba(255, 255, 255, 0.62);
  --ui-src-muted: rgba(255, 255, 255, 0.46);
  --ui-src-faint: rgba(255, 255, 255, 0.3);
  --ui-src-icon: rgba(255, 255, 255, 0.46);
  --ui-src-line: rgba(255, 255, 255, 0.08);
  --ui-src-wash: rgba(255, 255, 255, 0.04);
  --ui-src-fill: rgba(255, 255, 255, 0.08);
  --ui-src-bar: rgba(255, 255, 255, 0.14);
  --ui-src-accent: #4d8dff;
  --ui-src-accent-bg: rgba(77, 141, 255, 0.14);
  --ui-src-accent-line: rgba(77, 141, 255, 0.4);
  --ui-src-tag: rgba(77, 141, 255, 0.16);
  --ui-src-alt: #9d9dff;
  --ui-src-alt-bg: rgba(91, 91, 214, 0.22);
  --ui-src-ok: #3ec27a;
  --ui-src-ok-bg: rgba(26, 154, 82, 0.14);
  --ui-src-warn: #f0b232;
  /* The primary inverts: a light chip with dark text */
  --ui-src-solid: rgba(255, 255, 255, 0.9);
  --ui-src-solid-hover: rgba(255, 255, 255, 0.82);
  --ui-src-on-solid: #161618;
  --ui-src-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-src-shadow-hover: 0 0 0 0.5px rgba(255, 255, 255, 0.16), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-src-shadow-pop: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 12px 28px -10px rgba(0, 0, 0, 0.6), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-src-focus: rgba(77, 141, 255, 0.5);
}
:where(.dark, [data-theme="dark"]) .ui-src__menu { background: #232326; }
`;var Ze=j(ke()),H=j(pe());function cy(e,t){let a=Math.max(0,Math.round((t-e)/1e3));if(a<45)return"just now";let i=Math.round(a/60);if(i<60)return`${i}min ago`;let n=Math.round(i/60);if(n<24)return`${n}h ago`;let l=Math.round(n/24);return l<30?`${l}d ago`:l<365?`${Math.round(l/30)}mo ago`:`${Math.round(l/365)}y ago`}var oy=new Intl.NumberFormat("en"),ry=e=>e.split(/\s+/).map(t=>Array.from(t).find(a=>/[\p{L}\p{N}]/u.test(a))).filter(Boolean).slice(0,2).join("").toUpperCase();function Yh({title:e="Comment",messages:t,currentUser:a,assistant:i,onReply:n,onClose:l,className:u}){let[c,o]=(0,Ze.useState)(t),[s]=(0,Ze.useState)(()=>new Set(t.filter(b=>b.author.assistant).map(b=>b.id))),[m,g]=(0,Ze.useState)(new Set),[f,h]=(0,Ze.useState)(""),[x,S]=(0,Ze.useState)(!1),[N,d]=(0,Ze.useState)(()=>Date.now()),r=(0,Ze.useRef)(null),p=sy(r);(0,Ze.useEffect)(()=>{let b=window.setInterval(()=>d(Date.now()),3e4);return()=>window.clearInterval(b)},[]),(0,Ze.useEffect)(()=>{r.current?.scrollTo({top:r.current.scrollHeight,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches||document.documentElement.dataset.static==="true"?"instant":"smooth"})},[c.length,x]);let v=async()=>{let b=f.trim();if(!b||x)return;h(""),d(Date.now()),T(!0),o(C=>[...C,{id:`m-${Date.now()}`,author:a,createdAt:Date.now(),text:b}]);let _=n?.(b);if(_){S(!0);try{let C=await _;C&&o(R=>[...R,{...C,createdAt:Date.now()}])}finally{S(!1),d(Date.now())}}},T=b=>{let _=r.current;_&&(_.style.maxHeight=b?`${_.offsetHeight}px`:"")},D=b=>{T(!1),g(_=>{let C=new Set(_);return C.has(b)?C.delete(b):C.add(b),C})};return(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)("style",{href:"ui-comment-thread-clean",precedence:"default",children:dy}),(0,H.jsxs)("section",{className:["ui-ctc",u].filter(Boolean).join(" "),"aria-label":e,children:[(0,H.jsxs)("header",{className:"ui-ctc__head",children:[(0,H.jsx)("h3",{className:"ui-ctc__title",title:e,dir:"auto",children:e}),(0,H.jsxs)("span",{className:"ui-ctc__count",children:[oy.format(c.length)," ",c.length===1?"message":"messages"]}),l&&(0,H.jsx)("button",{type:"button",className:"ui-ctc__icon-btn","aria-label":"Close comment",onClick:l,children:(0,H.jsx)(qh,{d:"m4.5 4.5 7 7M11.5 4.5l-7 7"})})]}),(0,H.jsx)("div",{className:"ui-ctc__morph",ref:p,children:(0,H.jsxs)("div",{className:"ui-ctc__scroll",ref:r,"aria-live":"polite",children:[c.map(b=>{let _=m.has(b.id),C=/^\/edit\b/i.test(b.text.trim());return(0,H.jsxs)("article",{className:"ui-ctc__msg","data-delayed":s.has(b.id)||void 0,children:[(0,H.jsxs)("div",{className:"ui-ctc__meta",children:[(0,H.jsx)(Lh,{author:b.author}),(0,H.jsx)("span",{className:"ui-ctc__name",title:b.author.name,dir:"auto",children:b.author.name}),(0,H.jsx)("time",{className:"ui-ctc__time",dateTime:new Date(b.createdAt).toISOString(),children:cy(+b.createdAt,N)})]}),b.text&&(0,H.jsx)("p",{className:"ui-ctc__text",dir:"auto",children:C?(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)("span",{className:"ui-ctc__command",children:"/edit"})," ",b.text.trim().replace(/^\/edit\s*/i,"")]}):b.text}),b.status&&(0,H.jsxs)("div",{className:"ui-ctc__status",children:[(0,H.jsxs)("button",{type:"button",className:"ui-ctc__status-btn","aria-expanded":_,disabled:!b.details?.length,onClick:()=>D(b.id),children:[(0,H.jsx)("svg",{viewBox:"0 0 16 16",className:"ui-ctc__check","aria-hidden":"true",children:(0,H.jsx)("path",{d:"M1.5 8a6.5 6.5 0 1 1 13 0 6.5 6.5 0 0 1-13 0Zm8.9-1.2a.5.5 0 0 0-.8-.6L7.44 9.23 6.35 8.15a.5.5 0 1 0-.7.7l1.5 1.5a.5.5 0 0 0 .76-.06l2.5-3.5Z"})}),(0,H.jsx)("span",{className:"ui-ctc__status-text",title:b.status,dir:"auto",children:b.status}),!!b.details?.length&&(0,H.jsx)("span",{className:"ui-ctc__chevron",children:(0,H.jsx)(qh,{d:"m5 6.5 3 3 3-3"})})]}),!!b.details?.length&&(0,H.jsx)("div",{className:"ui-ctc__details","data-open":_||void 0,inert:!_,children:(0,H.jsx)("ul",{children:b.details.map((R,le)=>(0,H.jsx)("li",{dir:"auto",style:{"--i":le},children:R},le))})})]})]},b.id)}),x&&i&&(0,H.jsxs)("article",{className:"ui-ctc__msg","aria-label":`${i.name} is thinking`,children:[(0,H.jsxs)("div",{className:"ui-ctc__meta",children:[(0,H.jsx)(Lh,{author:i}),(0,H.jsx)("span",{className:"ui-ctc__name",children:i.name})]}),(0,H.jsx)("p",{className:"ui-ctc__text",children:(0,H.jsx)("span",{className:"ui-ctc__thinking","data-text":"Thinking\u2026",children:"Thinking\u2026"})})]})]})}),(0,H.jsxs)("form",{className:"ui-ctc__composer",onSubmit:b=>{b.preventDefault(),v()},children:[(0,H.jsx)("input",{className:"ui-ctc__input",value:f,onChange:b=>h(b.target.value),onKeyDown:b=>{b.key==="Enter"&&!b.nativeEvent.isComposing&&(b.preventDefault(),v())},placeholder:i?`Reply, or ask @${i.name}\u2026`:"Add comment\u2026","aria-label":"Reply"}),(0,H.jsx)("button",{type:"button",className:"ui-ctc__send","aria-label":"Send reply",onClick:v,disabled:!f.trim()||x,children:(0,H.jsx)("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:(0,H.jsx)("path",{d:"M8 12.5v-9M4.25 7.25 8 3.5l3.75 3.75"})})})]})]})]})}function Lh({author:e}){let[t,a]=(0,Ze.useState)(!1);return e.avatar&&typeof e.avatar!="string"?(0,H.jsx)("span",{className:"ui-ctc__avatar",children:e.avatar}):typeof e.avatar=="string"&&!t?(0,H.jsx)("img",{className:"ui-ctc__avatar",src:e.avatar,alt:"",width:20,height:20,loading:"lazy",onError:()=>a(!0)}):(0,H.jsx)("span",{className:"ui-ctc__avatar ui-ctc__avatar--initials","aria-hidden":"true",children:ry(e.name)})}var qh=({d:e})=>(0,H.jsx)("svg",{viewBox:"0 0 16 16",className:"ui-ctc__glyph","aria-hidden":"true",children:(0,H.jsx)("path",{d:e})});function sy(e){let t=(0,Ze.useRef)(null);return(0,Ze.useLayoutEffect)(()=>{let a=t.current,i=e.current;if(!a||!i)return;let n=()=>{a.style.height=`${i.offsetHeight}px`};n();let l=new ResizeObserver(n);l.observe(i);let u=requestAnimationFrame(()=>a.setAttribute("data-smooth",""));return()=>{l.disconnect(),cancelAnimationFrame(u)}},[e]),t}var dy=`
/* Colors and motion as variables \u2013 override them on .ui-ctc */
.ui-ctc {
  --ui-ctc-card: #ffffff;
  --ui-ctc-strong: #000000;
  --ui-ctc-ink: rgba(0, 0, 0, 0.88);
  --ui-ctc-text: rgba(0, 0, 0, 0.61);
  --ui-ctc-muted: rgba(0, 0, 0, 0.45);
  --ui-ctc-faint: rgba(0, 0, 0, 0.27);
  --ui-ctc-icon: rgba(0, 0, 0, 0.447);
  --ui-ctc-line: rgba(0, 0, 0, 0.06);
  --ui-ctc-tree: rgba(0, 0, 0, 0.1);
  --ui-ctc-fill: rgba(0, 0, 0, 0.06);
  --ui-ctc-wash: rgba(0, 0, 0, 0.03);
  --ui-ctc-solid: rgba(0, 0, 0, 0.88);
  --ui-ctc-on-solid: #fcfcfc;
  --ui-ctc-accent: rgba(0, 96, 226, 0.765);
  --ui-ctc-ok: #1a9a52;
  --ui-ctc-shine: rgba(255, 255, 255, 0.82);
  --ui-ctc-avatar-ring: rgba(0, 0, 0, 0.08);
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-ctc-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-ctc-focus: rgba(0, 96, 226, 0.35);
  --ui-ctc-ease: cubic-bezier(0.22, 1, 0.36, 1);
  box-sizing: border-box;
  container-type: inline-size;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 420px;
  overflow: hidden;
  border-radius: 10px;
  background: var(--ui-ctc-card);
  box-shadow: var(--ui-ctc-shadow);
  font-family: "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  color: var(--ui-ctc-ink);
  -webkit-font-smoothing: antialiased;
  -webkit-tap-highlight-color: transparent;
}
.ui-ctc *, .ui-ctc *::before, .ui-ctc *::after { box-sizing: border-box; }
:where(.ui-ctc) button {
  appearance: none;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  color: inherit;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
:where(.ui-ctc) svg { display: block; flex: none; }
.ui-ctc button:focus-visible { outline: 2px solid var(--ui-ctc-focus); outline-offset: 1px; }
.ui-ctc__glyph { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linecap: round; stroke-linejoin: round; }

/* ---------- Header ---------- */
.ui-ctc__head {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 48px;
  padding: 10px 10px 10px 16px;
  border-bottom: 0.5px solid var(--ui-ctc-line);
}
/* A long title takes two lines at most \u2013 the count and close stay in place */
.ui-ctc__title { display: -webkit-box; min-width: 0; overflow: hidden; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow-wrap: anywhere; margin: 0; font-size: 13px; font-weight: 500; line-height: 20px; color: var(--ui-ctc-strong); }
.ui-ctc__count { flex: none; margin-right: auto; white-space: nowrap; font-size: 12px; line-height: 16px; color: var(--ui-ctc-muted); font-variant-numeric: tabular-nums; }
/* Close: a ghost icon button */
.ui-ctc__icon-btn {
  display: grid;
  place-items: center;
  flex: none;
  width: 28px;
  height: 28px;
  border-radius: 6px;
  color: var(--ui-ctc-icon);
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-ctc__icon-btn:hover { background: var(--ui-ctc-wash); color: var(--ui-ctc-ink); }

/* ---------- The conversation ---------- */
.ui-ctc__scroll {
  display: grid;
  gap: 16px;
  align-content: start;
  min-height: var(--ui-ctc-min-height, 0px);
  max-height: var(--ui-ctc-max-height, 340px);
  padding: 16px 16px 12px;
  overflow-y: auto;
  scrollbar-width: none;
  /* Soft edges at the top and towards the reply row, so nothing ends in a hard cut */
  -webkit-mask-image: linear-gradient(transparent, #000 12px, #000 calc(100% - 10px), transparent);
  mask-image: linear-gradient(transparent, #000 12px, #000 calc(100% - 10px), transparent);
}
.ui-ctc__scroll::-webkit-scrollbar { display: none; }
/* Each message builds up piece by piece: name row, text, status \u2013 the assistant's first reply a beat later */
.ui-ctc__msg { --ui-ctc-d: 0ms; min-width: 0; }
.ui-ctc__msg[data-delayed] { --ui-ctc-d: 700ms; }
.ui-ctc__msg > * { animation: ui-ctc-in 420ms var(--ui-ctc-ease) both; animation-delay: var(--ui-ctc-d); }
.ui-ctc__msg > :nth-child(2) { animation-delay: calc(var(--ui-ctc-d) + 80ms); }
.ui-ctc__msg > :nth-child(3) { animation-delay: calc(var(--ui-ctc-d) + 160ms); }
.ui-ctc__meta { display: flex; align-items: center; gap: 8px; min-width: 0; }
.ui-ctc__avatar {
  display: grid;
  place-items: center;
  flex: none;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  object-fit: cover;
  overflow: hidden;
}
img.ui-ctc__avatar { box-shadow: 0 0 0 0.5px var(--ui-ctc-avatar-ring); }
.ui-ctc__avatar svg { width: 100%; height: 100%; }
.ui-ctc__avatar--initials { background: var(--ui-ctc-fill); font-size: 9px; font-weight: 500; line-height: 1; color: var(--ui-ctc-text); }
.ui-ctc__name { min-width: 0; overflow: hidden; font-size: 13px; font-weight: 500; line-height: 20px; white-space: nowrap; text-overflow: ellipsis; color: var(--ui-ctc-strong); }
.ui-ctc__time { flex: none; margin-left: auto; font-size: 12px; line-height: 16px; white-space: nowrap; color: var(--ui-ctc-faint); font-variant-numeric: tabular-nums; }
/* Text and status line up with the name, not the avatar */
.ui-ctc__text { margin: 4px 0 0 28px; font-size: 13px; line-height: 20px; overflow-wrap: anywhere; white-space: pre-line; text-align: start; color: var(--ui-ctc-ink); }
/* "/edit": a small gray tag */
.ui-ctc__command {
  display: inline-block;
  margin-right: 1px;
  padding: 0 5px;
  border-radius: 5px;
  background: var(--ui-ctc-fill);
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  color: var(--ui-ctc-text);
}

/* Status: a ghost row \u2013 a green check, the line, and a chevron to fold the details open */
.ui-ctc__status { margin: 4px 0 0 22px; }
.ui-ctc__status-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: 100%;
  height: 28px;
  padding: 0 4px 0 6px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: var(--ui-ctc-ink);
  transition: background-color 160ms ease;
}
.ui-ctc__status-btn:hover:not(:disabled) { background: var(--ui-ctc-wash); }
.ui-ctc__status-btn:disabled { cursor: default; }
.ui-ctc__status-text { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-ctc__check { width: 16px; height: 16px; fill: var(--ui-ctc-ok); }
.ui-ctc__chevron { display: grid; flex: none; color: var(--ui-ctc-icon); transition: transform 260ms var(--ui-ctc-ease), color 160ms ease; }
.ui-ctc__status-btn:hover .ui-ctc__chevron { color: var(--ui-ctc-ink); }
.ui-ctc__status-btn[aria-expanded="true"] .ui-ctc__chevron { transform: rotate(180deg); }
.ui-ctc__details {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 320ms var(--ui-ctc-ease);
}
.ui-ctc__details[data-open] { grid-template-rows: 1fr; }
.ui-ctc__details ul {
  min-height: 0;
  overflow: hidden;
  margin: 0;
  padding: 0 0 0 28px;
  list-style: none;
}
.ui-ctc__details li {
  position: relative;
  margin-top: 4px;
  font-size: 13px;
  line-height: 20px;
  overflow-wrap: anywhere;
  text-align: start;
  color: var(--ui-ctc-text);
  /* Closing: lines fade out quickly while the box folds */
  opacity: 0;
  transform: translateY(-4px);
  transition: opacity 160ms ease, transform 220ms var(--ui-ctc-ease);
}
/* Opening: lines come in one after another */
.ui-ctc__details[data-open] li {
  opacity: 1;
  transform: none;
  transition-duration: 320ms, 420ms;
  transition-delay: calc(60ms + var(--i, 0) * 60ms);
}
/* Thin tree lines: each line gets its own corner \u2013 down on the axis of the check icon, then a rounded turn right */
.ui-ctc__details li:first-child { margin-top: 2px; }
.ui-ctc__details li::before {
  content: "";
  position: absolute;
  left: -14.5px;
  top: -3px;
  width: 9px;
  height: 13.5px;
  border-left: 1px solid var(--ui-ctc-tree);
  border-bottom: 1px solid var(--ui-ctc-tree);
  border-bottom-left-radius: 5px;
}
/* The first branch starts with a small gap under the check icon */
.ui-ctc__details li:first-child::before { top: -6px; height: 16.5px; }

/* "Thinking\u2026": a lighter band sweeps across the gray text */
.ui-ctc__thinking { position: relative; display: inline-block; color: var(--ui-ctc-muted); }
.ui-ctc__thinking::after {
  content: attr(data-text);
  content: attr(data-text) / "";
  position: absolute;
  inset: 0;
  white-space: nowrap;
  color: transparent;
  background: linear-gradient(90deg, transparent 38%, var(--ui-ctc-shine) 50%, transparent 62%) 100% 0 / 300% 100% no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  animation: ui-ctc-sweep 1.4s linear infinite;
  pointer-events: none;
}

/* ---------- Reply row: lies right in the card ---------- */
.ui-ctc__composer {
  flex: none;
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  padding: 4px 10px 10px 16px;
}
.ui-ctc__input {
  flex: 1;
  min-width: 0;
  height: 28px;
  margin: 0;
  padding: 0;
  border: 0;
  outline: none;
  background: transparent;
  font: inherit;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-ctc-strong);
  caret-color: var(--ui-ctc-accent);
}
.ui-ctc__input::placeholder { color: var(--ui-ctc-faint); opacity: 1; }
/* Send: the dark chip \u2013 a quiet gray tile until there is something to send */
.ui-ctc__send {
  display: grid;
  place-items: center;
  flex: none;
  width: 28px;
  height: 28px;
  border-radius: 6px;
  background: var(--ui-ctc-solid);
  color: var(--ui-ctc-on-solid);
  transition: background-color 180ms ease, color 180ms ease, transform 160ms var(--ui-ctc-ease);
}
.ui-ctc__send:disabled { background: var(--ui-ctc-fill); color: var(--ui-ctc-faint); cursor: default; }
.ui-ctc__send:not(:disabled):active { transform: scale(0.94); }
.ui-ctc__send svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }

@keyframes ui-ctc-in { from { opacity: 0; transform: translateY(4px); } }
@keyframes ui-ctc-sweep { from { background-position: 100% 0; } to { background-position: 0% 0; } }

/* Height changes glide instead of jumping */
.ui-ctc__morph { flex: none; overflow: hidden; }
.ui-ctc__morph[data-smooth] { transition: height 380ms var(--ui-ctc-ease); }

/* Narrow containers: a little less padding */
@container (max-width: 340px) {
  .ui-ctc__head { padding-left: 12px; }
  .ui-ctc__scroll { padding-left: 12px; padding-right: 12px; }
  .ui-ctc__composer { padding-left: 12px; }
}
/* Touch screens: taller hit targets */
@media (pointer: coarse) {
  .ui-ctc__icon-btn, .ui-ctc__send { width: 34px; height: 34px; }
  .ui-ctc__status-btn { height: 34px; }
  .ui-ctc__input { height: 34px; }
  .ui-ctc__details li:first-child::before { top: -9px; height: 19.5px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-ctc__msg > *, .ui-ctc__thinking::after { animation: none; }
  .ui-ctc__details, .ui-ctc__details li, .ui-ctc__chevron, .ui-ctc__morph[data-smooth] { transition: none; }
}

/* Text fields: no focus box while typing \u2013 also against global :focus-visible rules of the host page */
.ui-ctc input:not([type="checkbox"]):not([type="radio"]):focus-visible,
.ui-ctc textarea:focus-visible,
.ui-ctc [contenteditable]:focus-visible { outline: none; }

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-ctc {
  --ui-ctc-card: #1c1c1e;
  --ui-ctc-strong: #ffffff;
  --ui-ctc-ink: rgba(255, 255, 255, 0.9);
  --ui-ctc-text: rgba(255, 255, 255, 0.62);
  --ui-ctc-muted: rgba(255, 255, 255, 0.46);
  --ui-ctc-faint: rgba(255, 255, 255, 0.3);
  --ui-ctc-icon: rgba(255, 255, 255, 0.5);
  --ui-ctc-line: rgba(255, 255, 255, 0.08);
  --ui-ctc-tree: rgba(255, 255, 255, 0.14);
  --ui-ctc-fill: rgba(255, 255, 255, 0.08);
  --ui-ctc-wash: rgba(255, 255, 255, 0.04);
  --ui-ctc-solid: rgba(255, 255, 255, 0.92);
  --ui-ctc-on-solid: #161618;
  --ui-ctc-accent: #4d8dff;
  --ui-ctc-ok: #3ec27a;
  --ui-ctc-shine: #ffffff;
  --ui-ctc-avatar-ring: rgba(255, 255, 255, 0.1);
  --ui-ctc-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-ctc-focus: rgba(77, 141, 255, 0.5);
}
`;var Se=j(ke()),A=j(pe());function Xh({name:e,summary:t,icon:a,status:i,args:n,result:l,error:u,startedAt:c,duration:o,defaultOpen:s=!1,open:m,onOpenChange:g,openOnError:f=!0,onRetry:h,maxCodeHeight:x=220,className:S}){let N=(0,Se.useId)(),[d,r]=(0,Se.useState)(s),p=m??d,v=Ae=>{m===void 0&&r(Ae),g?.(Ae)},[T,D]=(0,Se.useState)(i),[b,_]=(0,Se.useState)(!1);i!==T&&(D(i),m===void 0&&f&&(i==="error"&&!d?(r(!0),_(!0)):T==="error"&&b&&(r(!1),_(!1))));let C=gy(i==="running",c,!1),R=i==="running"?C??0:o??C,le=i==="running"?`${e} running`:i==="success"?`${e} finished`:`${e} failed${u?`: ${u}`:""}`;return(0,A.jsxs)("div",{className:["ui-tcc",S].filter(Boolean).join(" "),"data-status":i,"data-open":p||void 0,children:[(0,A.jsx)("style",{href:"ui-tool-call-clean",precedence:"default",children:wy}),(0,A.jsx)("span",{className:"ui-tcc-sr",role:"status","aria-live":"polite",children:le}),(0,A.jsxs)("button",{type:"button",className:"ui-tcc__head","aria-expanded":p,"aria-controls":`${N}-body`,onClick:()=>{_(!1),v(!p)},children:[(0,A.jsx)("span",{className:"ui-tcc__icon","aria-hidden":"true",children:a??(0,A.jsx)(hy,{})}),(0,A.jsxs)("span",{className:"ui-tcc__main",children:[(0,A.jsx)("code",{className:"ui-tcc__name",title:e,children:e}),t!=null&&(0,A.jsx)("span",{className:"ui-tcc__summary",dir:"auto",title:typeof t=="string"?t:void 0,children:t})]}),(0,A.jsxs)("span",{className:"ui-tcc__status",children:[i==="running"&&(0,A.jsx)(py,{}),i==="success"&&(0,A.jsxs)("svg",{className:"ui-tcc__ok",viewBox:"0 0 16 16","aria-hidden":"true",children:[(0,A.jsx)("circle",{cx:"8",cy:"8",r:"7"}),(0,A.jsx)("path",{d:"M5.1 8.2 7.1 10.1 10.9 6",pathLength:1})]}),i==="error"&&(0,A.jsx)(Qh,{}),(0,A.jsx)("span",{className:"ui-tcc__time",children:i==="error"?"Failed":R!=null?vy(R,i==="running"):null})]},i),(0,A.jsx)(my,{})]}),(0,A.jsx)("div",{className:"ui-tcc__body",id:`${N}-body`,inert:!p,children:(0,A.jsx)("div",{className:"ui-tcc__clip",children:(0,A.jsxs)("div",{className:"ui-tcc__sections",children:[i==="error"&&(0,A.jsxs)("div",{className:"ui-tcc__error",children:[(0,A.jsx)(Qh,{}),(0,A.jsx)("p",{className:"ui-tcc__error-text",dir:"auto",children:u??"The tool call failed."}),h&&(0,A.jsxs)("button",{type:"button",className:"ui-tcc__retry",onClick:h,children:[(0,A.jsxs)("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:[(0,A.jsx)("path",{d:"M2.75 8a5.25 5.25 0 1 0 1.6-3.77"}),(0,A.jsx)("path",{d:"M2.5 2.5v2.75h2.75"})]}),"Retry"]})]}),n!==void 0&&(0,A.jsx)(jh,{label:"Arguments",value:n,cap:x}),l!==void 0?(0,A.jsx)(jh,{label:"Result",value:l,cap:x}):i==="running"?(0,A.jsxs)("div",{className:"ui-tcc__section",children:[(0,A.jsx)("div",{className:"ui-tcc__section-head",children:(0,A.jsx)("span",{className:"ui-tcc__label",children:"Result"})}),(0,A.jsx)("p",{className:"ui-tcc__pending",children:"Waiting for result\u2026"})]}):null,n===void 0&&l===void 0&&i==="success"&&(0,A.jsx)("p",{className:"ui-tcc__pending",children:"No arguments or result."})]})})})]})}var Gh=640;function jh({label:e,value:t,cap:a}){let{text:i,json:n}=by(t),l=(0,Se.useRef)(null),[u,c]=(0,Se.useState)(!1),[o,s]=(0,Se.useState)(0);(0,Se.useLayoutEffect)(()=>{let g=l.current,f=g?.firstElementChild;if(!g||!f)return;let h=()=>s(g.scrollHeight);h();let x=new ResizeObserver(h);return x.observe(f),()=>x.disconnect()},[i]);let m=o>a+24;return(0,A.jsxs)("div",{className:"ui-tcc__section",children:[(0,A.jsxs)("div",{className:"ui-tcc__section-head",children:[(0,A.jsx)("span",{className:"ui-tcc__label",children:e}),(0,A.jsx)(fy,{text:i,label:e.toLowerCase()})]}),(0,A.jsx)("pre",{ref:l,className:"ui-tcc__code","data-capped":m&&!u||void 0,"data-scroll":m&&u&&o>Gh||void 0,style:m?{maxHeight:u?Math.min(o,Gh):a}:void 0,children:(0,A.jsx)("code",{children:n?xy(i):i})}),m&&(0,A.jsx)("button",{type:"button",className:"ui-tcc__more","aria-expanded":u,onClick:()=>c(!u),children:u?"Show less":"Show all"})]})}function fy({text:e,label:t}){let[a,i]=(0,Se.useState)(!1);return(0,Se.useEffect)(()=>{if(!a)return;let n=window.setTimeout(()=>i(!1),1400);return()=>window.clearTimeout(n)},[a]),(0,A.jsxs)("button",{type:"button",className:"ui-tcc__copy","data-copied":a||void 0,"aria-label":a?"Copied":`Copy ${t}`,title:a?"Copied":`Copy ${t}`,onClick:()=>_y(e).then(n=>n&&i(!0)),children:[(0,A.jsxs)("svg",{className:"ui-tcc__copy-icon",viewBox:"0 0 16 16","aria-hidden":"true",children:[(0,A.jsx)("rect",{x:"5.5",y:"5.5",width:"8.5",height:"8.5",rx:"2"}),(0,A.jsx)("path",{d:"M10.5 3.75v-.25A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h.25"})]}),(0,A.jsx)("svg",{className:"ui-tcc__copy-done",viewBox:"0 0 16 16","aria-hidden":"true",children:(0,A.jsx)("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9",pathLength:1})})]})}function py(){return(0,A.jsxs)("svg",{className:"ui-tcc__spinner",viewBox:"0 0 16 16","aria-hidden":"true",children:[(0,A.jsx)("circle",{cx:"8",cy:"8",r:"6"}),(0,A.jsx)("path",{d:"M8 2a6 6 0 0 1 6 6"})]})}function Qh(){return(0,A.jsxs)("svg",{className:"ui-tcc__err",viewBox:"0 0 16 16","aria-hidden":"true",children:[(0,A.jsx)("circle",{cx:"8",cy:"8",r:"7"}),(0,A.jsx)("path",{d:"M8 4.9v3.5M8 10.9v.1"})]})}function my(){return(0,A.jsx)("svg",{className:"ui-tcc__chevron",viewBox:"0 0 12 12","aria-hidden":"true",children:(0,A.jsx)("path",{d:"M3.5 5.25 6 7.75l2.5-2.5"})})}function hy(){return(0,A.jsx)("svg",{viewBox:"0 0 16 16",children:(0,A.jsx)("path",{d:"M10.2 2.4a3.5 3.5 0 0 0-4.3 4.6L2.6 10.3a1.4 1.4 0 0 0 2 2L7.9 9a3.5 3.5 0 0 0 4.6-4.3l-2 2-1.6-.4-.4-1.6 1.7-2.3Z"})})}function gy(e,t,a){let i=(0,Se.useRef)(null),n=(0,Se.useRef)(0),[l,u]=(0,Se.useState)(null);return(0,Se.useEffect)(()=>{if(!e){i.current!==null&&(n.current+=Date.now()-i.current,i.current=null,u(n.current));return}a||(n.current=0),i.current=t??Date.now();let c=()=>u(n.current+Date.now()-(i.current??Date.now()));c();let o=window.setInterval(c,100);return()=>window.clearInterval(o)},[e,t,a]),l}function vy(e,t){if(!t&&e<1e3)return`${Math.max(1,Math.round(e))}ms`;if(e<6e4)return`${(Math.floor(e/100)/10).toFixed(1)}s`;let a=Math.floor(e/1e3);if(a<3600)return`${Math.floor(a/60)}m ${String(a%60).padStart(2,"0")}s`;let i=Math.floor(a/3600);return i<24?`${i}h ${String(Math.floor(a/60)%60).padStart(2,"0")}m`:`${Math.floor(i/24)}d ${i%24}h`}function by(e){if(typeof e=="string"){let t=e.trim();if(t.startsWith("{")||t.startsWith("["))try{return{text:JSON.stringify(JSON.parse(t),null,2),json:!0}}catch{}return{text:e,json:!1}}try{let t=JSON.stringify(e,null,2);return t===void 0?{text:String(e),json:!1}:{text:t,json:!0}}catch{return{text:String(e),json:!1}}}var yy=/("(?:[^"\\]|\\.)*")(\s*:)?|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g;function xy(e){let t=[],a=new RegExp(yy.source,"g"),i=0,n;for(;n=a.exec(e);){if(n.index>i&&t.push(e.slice(i,n.index)),n[1]&&n[2])t.push((0,A.jsx)("span",{className:"ui-tcc__t-key",children:n[1]},n.index),n[2]);else{let l=n[1]?"str":/^[tfn]/.test(n[0])?"lit":"num";t.push((0,A.jsx)("span",{className:`ui-tcc__t-${l}`,children:n[0]},n.index))}i=n.index+n[0].length}return i<e.length&&t.push(e.slice(i)),t}async function _y(e){try{return await navigator.clipboard.writeText(e),!0}catch{let t=document.createElement("textarea");t.value=e,t.style.cssText="position:fixed;opacity:0",document.body.appendChild(t),t.select();let a=document.execCommand("copy");return t.remove(),a}}var wy=`
/* Colors and motion as variables \u2013 override them on .ui-tcc / .ui-tcc-group */
.ui-tcc,
.ui-tcc-group {
  --ui-tcc-card: #ffffff;
  --ui-tcc-strong: #000000;
  --ui-tcc-ink: rgba(0, 0, 0, 0.88);
  --ui-tcc-text: rgba(0, 0, 0, 0.61);
  --ui-tcc-muted: rgba(0, 0, 0, 0.45);
  --ui-tcc-faint: rgba(0, 0, 0, 0.27);
  --ui-tcc-icon: rgba(0, 0, 0, 0.447);
  --ui-tcc-line: rgba(0, 0, 0, 0.06);
  --ui-tcc-wash: rgba(0, 0, 0, 0.03);
  --ui-tcc-wash-big: rgba(0, 0, 0, 0.015);
  /* The code panel: a 2% black frame, kept opaque so the fade of capped blocks can end on it */
  --ui-tcc-code: #fafafa;
  --ui-tcc-accent: rgba(0, 96, 226, 0.765);
  --ui-tcc-red: #d93a2b;
  --ui-tcc-red-bg: rgba(217, 58, 43, 0.04);
  --ui-tcc-red-line: rgba(217, 58, 43, 0.14);
  --ui-tcc-key: rgba(0, 0, 0, 0.88);
  --ui-tcc-str: rgba(0, 123, 172, 0.9);
  --ui-tcc-num: #b25b0c;
  --ui-tcc-lit: #5b5bd6;
  --ui-tcc-shine: rgba(255, 255, 255, 0.82);
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-tcc-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-tcc-focus: rgba(0, 96, 226, 0.35);
  --ui-tcc-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --ui-tcc-mono: ui-monospace, "SF Mono", Menlo, monospace;
  box-sizing: border-box;
  container-type: inline-size;
  min-width: 0;
  color: var(--ui-tcc-ink);
  font-family: "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  -webkit-font-smoothing: antialiased;
}
.ui-tcc *,
.ui-tcc-group * { box-sizing: border-box; }

.ui-tcc {
  position: relative;
  border-radius: 10px;
  background: var(--ui-tcc-card);
  box-shadow: var(--ui-tcc-shadow);
}
.ui-tcc-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

/* Header row: icon, name + summary, status, chevron \u2013 everything truncates before it overflows */
.ui-tcc__head {
  all: unset;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-height: 44px;
  padding: 0 14px;
  border-radius: 10px;
  cursor: pointer;
  transition: background-color 160ms ease, border-radius 0ms linear 380ms;
}
.ui-tcc[data-open] .ui-tcc__head {
  border-radius: 10px 10px 0 0;
  transition: background-color 160ms ease;
}
.ui-tcc__head:focus-visible,
.ui-tcc-group__head:focus-visible,
.ui-tcc__copy:focus-visible,
.ui-tcc__more:focus-visible,
.ui-tcc__retry:focus-visible {
  outline: 2px solid var(--ui-tcc-focus);
  outline-offset: 1px;
}
@media (hover: hover) {
  .ui-tcc__head:hover { background: var(--ui-tcc-wash-big); }
  .ui-tcc__head:hover .ui-tcc__chevron { stroke: var(--ui-tcc-ink); }
  .ui-tcc-group__head:hover { background: var(--ui-tcc-wash); color: var(--ui-tcc-ink); }
  .ui-tcc__copy:hover { background: var(--ui-tcc-wash-big); color: var(--ui-tcc-ink); }
  .ui-tcc__more:hover { color: var(--ui-tcc-ink); }
  .ui-tcc__retry:hover { background: var(--ui-tcc-wash-big); }
}

/* The tool's icon: a plain 16px glyph, no tile */
.ui-tcc__icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 16px;
  height: 16px;
  color: var(--ui-tcc-icon);
}
.ui-tcc__icon > svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.4; stroke-linecap: round; stroke-linejoin: round; }

.ui-tcc__main {
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex: 1;
  min-width: 0;
}
.ui-tcc__name {
  flex: 0 1 auto;
  max-width: 55%;
  overflow: hidden;
  color: var(--ui-tcc-strong);
  font-family: var(--ui-tcc-mono);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ui-tcc__summary {
  flex: 1 1 0;
  min-width: 0;
  overflow: hidden;
  color: var(--ui-tcc-text);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ui-tcc__status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
  color: var(--ui-tcc-muted);
  font-size: 12px;
  line-height: 16px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  animation: ui-tcc-in 360ms var(--ui-tcc-ease) both;
}
.ui-tcc[data-status="error"] .ui-tcc__status { color: var(--ui-tcc-red); font-weight: 500; }
.ui-tcc__status > svg { width: 14px; height: 14px; flex: none; fill: none; stroke-linecap: round; stroke-linejoin: round; }
.ui-tcc__spinner circle { stroke: var(--ui-tcc-line); stroke-width: 1.6; }
.ui-tcc__spinner path { stroke: var(--ui-tcc-accent); stroke-width: 1.6; }
.ui-tcc__spinner { animation: ui-tcc-spin 800ms linear infinite; }
/* Done: a solid blue dot whose white check draws itself */
.ui-tcc__ok { animation: ui-tcc-pop 460ms cubic-bezier(0.34, 1.56, 0.64, 1) both; }
.ui-tcc__ok circle { fill: var(--ui-tcc-accent); }
.ui-tcc__ok path { stroke: #fff; stroke-width: 1.5; stroke-dasharray: 1; stroke-dashoffset: 1; animation: ui-tcc-draw 360ms var(--ui-tcc-ease) 160ms forwards; }
.ui-tcc__err circle { fill: var(--ui-tcc-red); }
.ui-tcc__err path { stroke: #fff; stroke-width: 1.6; stroke-linecap: round; }

.ui-tcc__chevron {
  flex: none;
  width: 12px;
  height: 12px;
  fill: none;
  stroke: var(--ui-tcc-icon);
  stroke-width: 1.2;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 360ms var(--ui-tcc-ease), stroke 160ms ease;
}
.ui-tcc[data-open] > .ui-tcc__head .ui-tcc__chevron,
.ui-tcc-group[data-open] > .ui-tcc-group__head .ui-tcc__chevron { transform: rotate(180deg); }

/* Body: grows from 0fr to 1fr, so the height animates without measuring */
.ui-tcc__body {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition: grid-template-rows 380ms var(--ui-tcc-ease), opacity 240ms ease;
}
.ui-tcc[data-open] > .ui-tcc__body,
.ui-tcc-group[data-open] > .ui-tcc__body {
  grid-template-rows: 1fr;
  opacity: 1;
}
.ui-tcc__clip { min-height: 0; overflow: hidden; }
.ui-tcc__sections {
  display: grid;
  gap: 14px;
  padding: 12px 14px 14px;
  border-top: 0.5px solid var(--ui-tcc-line);
}

.ui-tcc__section { display: grid; gap: 6px; min-width: 0; }
.ui-tcc__section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 28px;
}
/* Tiny uppercase labels: "ARGUMENTS", "RESULT" */
.ui-tcc__label {
  color: var(--ui-tcc-muted);
  font-size: 10px;
  line-height: 16px;
  font-weight: 500;
  letter-spacing: 0.5px;
  text-transform: uppercase;
}
.ui-tcc__pending { margin: 0; color: var(--ui-tcc-muted); font-size: 12px; line-height: 16px; }

/* Copy: a small white icon button with the card's hairline */
.ui-tcc__copy {
  all: unset;
  position: relative;
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 6px;
  background: var(--ui-tcc-card);
  box-shadow: var(--ui-tcc-shadow);
  color: var(--ui-tcc-icon);
  cursor: pointer;
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-tcc__copy svg {
  position: absolute;
  width: 16px;
  height: 16px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: opacity 200ms ease, transform 320ms var(--ui-tcc-ease), filter 200ms ease;
}
.ui-tcc__copy-icon rect { fill: currentColor; stroke: none; }
.ui-tcc__copy-done { opacity: 0; transform: scale(0.6); filter: blur(2px); stroke-width: 1.7; }
.ui-tcc__copy[data-copied] { color: var(--ui-tcc-accent); }
.ui-tcc__copy[data-copied] .ui-tcc__copy-icon { opacity: 0; transform: scale(0.6); filter: blur(2px); }
.ui-tcc__copy[data-copied] .ui-tcc__copy-done { opacity: 1; transform: none; filter: none; }

/* Code: a faint panel with a 0.5px frame; wraps instead of scrolling sideways, capped blocks fade out */
.ui-tcc__code {
  position: relative;
  margin: 0;
  padding: 10px 12px;
  overflow: hidden;
  border-radius: 8px;
  background: var(--ui-tcc-code);
  box-shadow: inset 0 0 0 0.5px var(--ui-tcc-line);
  color: var(--ui-tcc-muted);
  font-family: var(--ui-tcc-mono);
  font-size: 12px;
  line-height: 20px;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  tab-size: 2;
  transition: max-height 420ms var(--ui-tcc-ease);
}
.ui-tcc__code code { display: block; font: inherit; }
.ui-tcc__code::after {
  content: "";
  position: absolute;
  left: 0.5px;
  right: 0.5px;
  bottom: 0.5px;
  height: 56px;
  border-radius: 0 0 7.5px 7.5px;
  background: linear-gradient(to bottom, transparent, var(--ui-tcc-code));
  opacity: 0;
  transition: opacity 240ms ease;
  pointer-events: none;
}
.ui-tcc__code[data-capped]::after { opacity: 1; }
.ui-tcc__code[data-scroll] { overflow-y: auto; overscroll-behavior: contain; }
.ui-tcc__t-key { color: var(--ui-tcc-key); }
.ui-tcc__t-str { color: var(--ui-tcc-str); }
.ui-tcc__t-num { color: var(--ui-tcc-num); }
.ui-tcc__t-lit { color: var(--ui-tcc-lit); }

.ui-tcc__more {
  all: unset;
  justify-self: start;
  padding: 2px 4px;
  margin-left: -4px;
  border-radius: 6px;
  color: var(--ui-tcc-text);
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: color 160ms ease;
}

/* Error: the message on a faint red panel and an optional white Retry button */
.ui-tcc__error {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 8px 8px 8px 12px;
  border-radius: 8px;
  background: var(--ui-tcc-red-bg);
  box-shadow: inset 0 0 0 0.5px var(--ui-tcc-red-line);
}
.ui-tcc__error > .ui-tcc__err { flex: none; align-self: flex-start; width: 16px; height: 16px; margin-top: 6px; }
.ui-tcc__error-text {
  flex: 1;
  min-width: 0;
  /* A stack trace stops at 10 lines and scrolls, so Retry and the arguments stay close */
  max-height: 200px;
  margin: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  white-space: pre-line;
  color: var(--ui-tcc-red);
  font-size: 13px;
  line-height: 20px;
  overflow-wrap: anywhere;
}
.ui-tcc__retry {
  all: unset;
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
  height: 28px;
  padding: 0 10px 0 6px;
  border-radius: 6px;
  background: var(--ui-tcc-card);
  box-shadow: var(--ui-tcc-shadow);
  color: var(--ui-tcc-strong);
  font-size: 13px;
  line-height: 20px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 160ms ease;
}
.ui-tcc__retry svg { width: 16px; height: 16px; fill: none; stroke: var(--ui-tcc-icon); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
.ui-tcc__retry:active svg { transform: rotate(-60deg); transition: transform 200ms var(--ui-tcc-ease); }

/* Group: one quiet line with the tool icons stacked on small white tiles, the cards below */
.ui-tcc-group { display: grid; }
.ui-tcc-group__head {
  all: unset;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 8px;
  justify-self: start;
  max-width: 100%;
  min-height: 32px;
  margin-left: -6px;
  padding: 4px 10px 4px 6px;
  border-radius: 8px;
  color: var(--ui-tcc-ink);
  cursor: pointer;
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-tcc-group__stack { display: flex; flex: none; padding: 0.5px; }
.ui-tcc-group__stack .ui-tcc__icon {
  width: 22px;
  height: 22px;
  border-radius: 6px;
  background: var(--ui-tcc-card);
  box-shadow: var(--ui-tcc-shadow);
  animation: ui-tcc-pop 420ms var(--ui-tcc-ease) both;
}
.ui-tcc-group__stack .ui-tcc__icon + .ui-tcc__icon { margin-left: -4px; }
.ui-tcc-group__stack .ui-tcc__icon > svg { width: 12px; height: 12px; stroke-width: 1.5; }
.ui-tcc-group__title {
  display: flex;
  align-items: baseline;
  gap: 6px;
  min-width: 0;
  white-space: nowrap;
  animation: ui-tcc-in 360ms var(--ui-tcc-ease) both;
}
.ui-tcc-group__label {
  position: relative;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  color: inherit;
  font-weight: 500;
}
.ui-tcc-group__label.ui-tcc__shine { color: var(--ui-tcc-muted); }
.ui-tcc-group__failed { flex: none; color: var(--ui-tcc-red); }
.ui-tcc-group__time { flex: none; color: var(--ui-tcc-faint); font-variant-numeric: tabular-nums; }
.ui-tcc-group__list { display: grid; gap: 8px; padding: 6px 0 2px; }

/* A soft light sweeping over "Using tools\u2026" */
.ui-tcc__shine::after {
  content: attr(data-text);
  content: attr(data-text) / "";
  position: absolute;
  inset: 0;
  white-space: nowrap;
  color: transparent;
  background: linear-gradient(90deg, transparent 38%, var(--ui-tcc-shine) 50%, transparent 62%) 100% 0 / 300% 100% no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  animation: ui-tcc-sweep 1.8s linear infinite;
  pointer-events: none;
}

@keyframes ui-tcc-in {
  from { opacity: 0; transform: translateY(3px); filter: blur(2px); }
  to { opacity: 1; transform: none; filter: none; }
}
@keyframes ui-tcc-pop {
  from { opacity: 0; transform: scale(0.6); }
  to { opacity: 1; transform: none; }
}
@keyframes ui-tcc-spin { to { transform: rotate(360deg); } }
@keyframes ui-tcc-draw { to { stroke-dashoffset: 0; } }
@keyframes ui-tcc-sweep {
  from { background-position: 100% 0; }
  to { background-position: 0% 0; }
}

/* Narrow (phones): a little less padding, the summary gives way first */
@container (max-width: 360px) {
  .ui-tcc__head { gap: 8px; padding: 0 12px; }
  .ui-tcc__sections { padding: 12px 12px 12px; }
}
/* Touch screens: bigger tap targets */
@media (pointer: coarse) {
  .ui-tcc__head { min-height: 52px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-tcc *,
  .ui-tcc-group *,
  .ui-tcc *::after,
  .ui-tcc-group *::after {
    animation-duration: 1ms !important;
    animation-delay: 0ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 1ms !important;
  }
  .ui-tcc__shine::after { display: none; }
  .ui-tcc__ok path { stroke-dashoffset: 0; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tcc,
:where(.dark, [data-theme="dark"]) .ui-tcc-group {
  --ui-tcc-card: #1c1c1e;
  --ui-tcc-strong: #ffffff;
  --ui-tcc-ink: rgba(255, 255, 255, 0.9);
  --ui-tcc-text: rgba(255, 255, 255, 0.62);
  --ui-tcc-muted: rgba(255, 255, 255, 0.46);
  --ui-tcc-faint: rgba(255, 255, 255, 0.3);
  --ui-tcc-icon: rgba(255, 255, 255, 0.5);
  --ui-tcc-line: rgba(255, 255, 255, 0.08);
  --ui-tcc-wash: rgba(255, 255, 255, 0.04);
  --ui-tcc-wash-big: rgba(255, 255, 255, 0.025);
  --ui-tcc-code: #212123;
  --ui-tcc-accent: #4d8dff;
  --ui-tcc-red: #ff7b72;
  --ui-tcc-red-bg: rgba(255, 110, 100, 0.07);
  --ui-tcc-red-line: rgba(255, 110, 100, 0.18);
  --ui-tcc-key: rgba(255, 255, 255, 0.9);
  --ui-tcc-str: #5fc8e8;
  --ui-tcc-num: #f2a65a;
  --ui-tcc-lit: #a5a5ff;
  --ui-tcc-shine: #ffffff;
  --ui-tcc-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tcc-focus: rgba(77, 141, 255, 0.5);
}
`;var ne=j(ke()),z=j(pe()),Zh=()=>typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;function Zl({id:e,children:t,className:a}){let i=(0,ne.useRef)({id:e,node:t}),[n,l]=(0,ne.useState)(e),[u,c]=(0,ne.useState)(null);return n!==e&&(l(e),c(i.current)),i.current={id:e,node:t},(0,ne.useEffect)(()=>{if(!u)return;if(Zh()){c(null);return}let o=window.matchMedia("(prefers-reduced-motion: reduce)"),s=()=>{o.matches&&(window.clearTimeout(m),c(null))},m=window.setTimeout(()=>c(null),300);return o.addEventListener("change",s),()=>{window.clearTimeout(m),o.removeEventListener("change",s)}},[u]),(0,z.jsxs)("span",{className:["ui-mac__swap",a].filter(Boolean).join(" "),children:[u&&(0,z.jsx)("span",{className:"ui-mac__swap-item","data-out":"","aria-hidden":"true",children:u.node},`out-${u.id}`),(0,z.jsx)("span",{className:"ui-mac__swap-item",children:t},e)]})}function Kh({version:e,children:t,className:a}){let i=(0,ne.useRef)(null),[n,l]=(0,ne.useState)(void 0);return(0,ne.useEffect)(()=>{let u=i.current;if(!u||typeof ResizeObserver>"u")return;let c=new ResizeObserver(()=>l(u.offsetHeight));return c.observe(u),()=>c.disconnect()},[]),(0,z.jsxs)("div",{className:["ui-mac-text",a].filter(Boolean).join(" "),style:{height:n},children:[(0,z.jsx)("style",{href:"ui-message-actions-clean",precedence:"default",children:$h}),(0,z.jsx)("div",{ref:i,className:"ui-mac-text__inner",dir:"auto",children:(0,z.jsx)(Zl,{id:String(e),className:"ui-mac-text__swap",children:t})})]})}var za=({d:e,solid:t})=>(0,z.jsx)("svg",{viewBox:"0 0 16 16",className:"ui-mac__glyph","data-solid":t||void 0,"aria-hidden":"true",children:(0,z.jsx)("path",{d:e})}),Sy=()=>(0,z.jsxs)("svg",{viewBox:"0 0 16 16",className:"ui-mac__glyph","aria-hidden":"true",children:[(0,z.jsx)("path",{className:"ui-mac__fill",d:"M7.4 3.2a.6.6 0 0 1 1 .46v8.68a.6.6 0 0 1-1 .46L4.6 10.5H3A1.5 1.5 0 0 1 1.5 9V7A1.5 1.5 0 0 1 3 5.5h1.6l2.8-2.3Z"}),(0,z.jsx)("path",{d:"M10.6 6.2a2.6 2.6 0 0 1 0 3.6M12.4 4.4a5.2 5.2 0 0 1 0 7.2"})]}),Aa={copy:"M5.5 2A1.5 1.5 0 0 0 4 3.5V4h5A3 3 0 0 1 12 7v5h.5a1.5 1.5 0 0 0 1.5-1.5v-7A1.5 1.5 0 0 0 12.5 2h-7ZM3.5 5A1.5 1.5 0 0 0 2 6.5v6A1.5 1.5 0 0 0 3.5 14H9a1.5 1.5 0 0 0 1.5-1.5v-6A1.5 1.5 0 0 0 9 5H3.5Z",check:"M1.5 8a6.5 6.5 0 1 1 13 0 6.5 6.5 0 0 1-13 0Zm8.9-1.2a.5.5 0 0 0-.8-.6L7.44 9.23 6.35 8.15a.5.5 0 1 0-.7.7l1.5 1.5a.5.5 0 0 0 .76-.06l2.5-3.5Z",tick:"M3.5 8.5 6.5 11.5 12.5 4.5",redo:"M13 8a5 5 0 1 1-1.46-3.54M13 2.5v2.5h-2.5",thumb:"M4.5 7v6.5H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h1.5Zm1 6.5h5.95a1.5 1.5 0 0 0 1.47-1.2l.86-4.3A1.5 1.5 0 0 0 12.31 6.2H9.5l.42-2.08A1.4 1.4 0 0 0 7.3 3.1L5.5 6.8v6.7Z",next:"M10.85 7.65a.5.5 0 0 1 0 .7L7.2 12a.5.5 0 0 1-.7-.7L9.79 8 6.5 4.7a.5.5 0 1 1 .7-.7l3.65 3.65Z",close:"m4.5 4.5 7 7m0-7-7 7"},$s=["copy","regenerate","feedback","speak"],Ty=e=>Array.isArray(e)?[...new Set(e)].filter(t=>$s.includes(t)):$s,Js=(e,t)=>typeof e=="number"&&Number.isFinite(e)?Math.floor(e):t,Vn=e=>e.toLocaleString("en-US"),Ny=["Not accurate","Too long","Didn't follow instructions","Other"];function Jh({text:e,actions:t=$s,versions:a,version:i,defaultVersion:n,onVersionChange:l,onCopy:u,onRegenerate:c,regenerating:o=!1,onFeedback:s,reasons:m=Ny,onSpeak:g,speaking:f,speakDuration:h,quiet:x=!0,label:S="Message actions",className:N}){let d=(0,ne.useId)(),r=Ty(t),p=Math.max(1,Js(typeof a=="number"?a:Array.isArray(a)?a.length:1,1)),[v,T]=(0,ne.useState)(()=>Math.min(p-1,Math.max(0,Js(n,p-1)))),[D,b]=(0,ne.useState)(p),[_,C]=(0,ne.useState)(null),[R,le]=(0,ne.useState)(!1),[Ae,Bt]=(0,ne.useState)(null),[Oa,si]=(0,ne.useState)(""),[Te,Tt]=(0,ne.useState)(!1);D!==p&&(p>D&&(T(p-1),C(null),le(!1)),b(p));let Ve=Math.min(p-1,Math.max(0,Js(i,v))),sa=U=>{let Da=Math.min(p-1,Math.max(0,U));Da!==Ve&&(i===void 0&&T(Da),l?.(Da),k(`Version ${Vn(Da+1)} of ${Vn(p)}`))},[Ln,w]=(0,ne.useState)(""),k=U=>w(Da=>Da===U?`${U}\xA0`:U),[Z,me]=(0,ne.useState)(0);(0,ne.useEffect)(()=>{if(!Z)return;let U=window.setTimeout(()=>me(0),1600);return()=>window.clearTimeout(U)},[Z]);let nt=async()=>{try{if(e===void 0||!navigator.clipboard?.writeText){k("Copy unavailable");return}await navigator.clipboard.writeText(e),u?.(e),me(Date.now()),k("Copied")}catch{k("Copy unavailable")}},[Ke,M]=(0,ne.useState)(0),De=()=>{M(U=>U+1),c?.(),k("Regenerating")},ft=()=>{if(_==="up"){C(null),s?.(null);return}C("up"),le(!1),s?.("up"),k("Marked as good response")},Xt=()=>{if(_==="down"){C(null),le(!1),s?.(null);return}C("down"),le(!0),Tt(!1),Bt(null),si(""),s?.("down"),k("Marked as bad response. Tell us what went wrong below")},Bi=()=>{!Ae||Te||(s?.("down",Ae==="Other"?Oa.trim()||"Other":Ae),Tt(!0),k("Thanks for the feedback"))};(0,ne.useEffect)(()=>{if(!Te)return;if(Zh()){le(!1);return}let U=window.setTimeout(()=>le(!1),1500);return()=>window.clearTimeout(U)},[Te]);let Fs=(0,ne.useRef)(null),Ws=()=>{le(!1),Fs.current?.focus()},[Bc,Is]=(0,ne.useState)(!1),di=f??Bc,og=e?e.trim().split(/\s+/).length:0,Ps=typeof h=="number"&&h>0?h:Math.max(2600,og*380);(0,ne.useEffect)(()=>{if(f!==void 0||!Bc)return;let U=window.setTimeout(()=>{Is(!1),g?.(!1),k("Finished reading")},Ps);return()=>window.clearTimeout(U)},[Bc,f,Ps]);let rg=()=>{let U=!di;f===void 0&&Is(U),g?.(U),k(U?"Reading aloud":"Stopped reading")},sg=!!Z||R||di||o,qn=U=>(0,z.jsxs)("span",{className:"ui-mac__item","data-flash":U.flash?"":void 0,children:[(0,z.jsx)("button",{ref:U.refEl,type:"button",className:`ui-mac__btn ui-mac__btn--${U.key}`,"aria-label":U.labelText,"aria-pressed":U.pressed,"aria-expanded":U.expanded,"aria-controls":U.controls,onClick:U.onClick,...U.extra,children:U.children}),(0,z.jsx)("span",{className:"ui-mac__tip","aria-hidden":"true",children:(0,z.jsx)(Zl,{id:U.tip,children:U.tip})})]},U.key),dg=r.map(U=>U==="copy"?qn({key:"copy",tip:Z?"Copied":"Copy",labelText:Z?"Copied":"Copy message",onClick:nt,flash:!!Z,extra:{"data-done":Z?"":void 0},children:(0,z.jsxs)("span",{className:"ui-mac__icon ui-mac__morph",children:[(0,z.jsx)("span",{className:"ui-mac__layer","data-on":Z?void 0:"",children:(0,z.jsx)(za,{d:Aa.copy,solid:!0})}),(0,z.jsx)("span",{className:"ui-mac__layer ui-mac__layer--check","data-on":Z?"":void 0,children:(0,z.jsx)(za,{d:Aa.check,solid:!0})})]})}):U==="regenerate"?(0,z.jsxs)("span",{className:"ui-mac__regen",children:[qn({key:"regenerate",tip:o?"Writing\u2026":"Regenerate",labelText:"Regenerate response",onClick:De,extra:{"data-busy":o?"":void 0},children:(0,z.jsx)("span",{className:"ui-mac__icon",children:(0,z.jsx)("span",{className:"ui-mac__spin","data-spin":Ke?"":void 0,children:(0,z.jsx)(za,{d:Aa.redo})},Ke)})}),(0,z.jsx)("span",{className:"ui-mac__versions","data-open":p>1?"":void 0,inert:p<2,children:(0,z.jsxs)("span",{className:"ui-mac__versions-clip",role:"group","aria-label":"Versions",children:[(0,z.jsx)("button",{type:"button",className:"ui-mac__step","data-dir":"prev","aria-label":"Previous version",disabled:Ve===0,onClick:()=>sa(Ve-1),children:(0,z.jsx)(za,{d:Aa.next,solid:!0})}),(0,z.jsxs)("span",{className:"ui-mac__count","aria-label":`Version ${Vn(Ve+1)} of ${Vn(p)}`,children:[(0,z.jsx)(Zl,{id:String(Ve),className:"ui-mac__count-now",children:Vn(Ve+1)}),(0,z.jsx)("span",{"aria-hidden":"true",children:"/"}),(0,z.jsx)(Zl,{id:String(p),children:Vn(p)})]}),(0,z.jsx)("button",{type:"button",className:"ui-mac__step","data-dir":"next","aria-label":"Next version",disabled:Ve>=p-1,onClick:()=>sa(Ve+1),children:(0,z.jsx)(za,{d:Aa.next,solid:!0})})]})})]},"regenerate"):U==="feedback"?(0,z.jsxs)(ne.Fragment,{children:[qn({key:"up",tip:_==="up"?"Thanks!":"Good response",labelText:"Good response",pressed:_==="up",onClick:ft,children:(0,z.jsx)("span",{className:"ui-mac__icon ui-mac__thumb",children:(0,z.jsx)(za,{d:Aa.thumb,solid:!0})})}),qn({key:"down",tip:"Bad response",labelText:"Bad response",pressed:_==="down",expanded:R,controls:`${d}-feedback`,onClick:Xt,refEl:Fs,children:(0,z.jsx)("span",{className:"ui-mac__icon ui-mac__thumb",children:(0,z.jsx)(za,{d:Aa.thumb,solid:!0})})})]},"feedback"):qn({key:"speak",tip:di?"Stop":"Read aloud",labelText:di?"Stop reading":"Read aloud",pressed:di,onClick:rg,children:(0,z.jsxs)("span",{className:"ui-mac__icon ui-mac__morph",children:[(0,z.jsx)("span",{className:"ui-mac__layer","data-on":di?void 0:"",children:(0,z.jsx)(Sy,{})}),(0,z.jsxs)("span",{className:"ui-mac__layer ui-mac__eq","data-on":di?"":void 0,children:[(0,z.jsx)("i",{}),(0,z.jsx)("i",{}),(0,z.jsx)("i",{}),(0,z.jsx)("i",{})]})]})})),fg=U=>{U.key==="Escape"&&(U.stopPropagation(),Ws())};return(0,z.jsxs)("div",{className:["ui-mac",N].filter(Boolean).join(" "),"data-quiet":x?"":void 0,"data-active":sg?"":void 0,children:[(0,z.jsx)("style",{href:"ui-message-actions-clean",precedence:"default",children:$h}),(0,z.jsx)("div",{className:"ui-mac__bar",role:"group","aria-label":S,children:dg}),r.includes("feedback")&&(0,z.jsx)("div",{id:`${d}-feedback`,className:"ui-mac__fold","data-open":R?"":void 0,inert:!R,children:(0,z.jsx)("div",{className:"ui-mac__clip",children:(0,z.jsxs)("div",{className:"ui-mac__panel",role:"group","aria-labelledby":`${d}-ask`,onKeyDown:fg,children:[(0,z.jsxs)("div",{className:"ui-mac__panel-head",children:[(0,z.jsx)("span",{id:`${d}-ask`,className:"ui-mac__ask",children:"What went wrong?"}),(0,z.jsx)("button",{type:"button",className:"ui-mac__close","aria-label":"Close feedback",onClick:Ws,children:(0,z.jsx)(za,{d:Aa.close})})]}),(0,z.jsxs)("div",{className:"ui-mac__chips",children:[(Array.isArray(m)?m:[]).map((U,Da)=>(0,z.jsx)("button",{type:"button",className:"ui-mac__chip","aria-pressed":Ae===U,disabled:Te,onClick:()=>Bt(Ae===U?null:U),title:U,dir:"auto",children:U},`${U}-${Da}`)),(0,z.jsx)("button",{type:"button",className:"ui-mac__send","data-sent":Te?"":void 0,disabled:!Ae,"aria-disabled":Te||void 0,onClick:Bi,children:(0,z.jsx)(Zl,{id:Te?"sent":"send",children:Te?(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(za,{d:Aa.tick}),"Thanks!"]}):"Send"})})]}),Array.isArray(m)&&m.includes("Other")&&(0,z.jsx)("div",{className:"ui-mac__fold","data-open":Ae==="Other"&&!Te?"":void 0,inert:Ae!=="Other"||Te,children:(0,z.jsx)("div",{className:"ui-mac__clip",children:(0,z.jsx)("input",{className:"ui-mac__input",value:Oa,placeholder:"Tell us more (optional)",dir:"auto","aria-label":"What went wrong, in your words",onChange:U=>si(U.target.value),onKeyDown:U=>{U.key==="Enter"&&Bi()}})})})]})})}),(0,z.jsx)("span",{className:"ui-mac__sr","aria-live":"polite",children:Ln})]})}var $h=`
/* Colors and motion as variables \u2013 override them on .ui-mac */
.ui-mac {
  --ui-mac-card: #ffffff;
  --ui-mac-strong: #000000;
  --ui-mac-ink: rgba(0, 0, 0, 0.88);
  --ui-mac-text: rgba(0, 0, 0, 0.61);
  --ui-mac-muted: rgba(0, 0, 0, 0.45);
  --ui-mac-faint: rgba(0, 0, 0, 0.27);
  --ui-mac-icon: rgba(0, 0, 0, 0.447);
  --ui-mac-line: rgba(0, 0, 0, 0.06);
  --ui-mac-fill: rgba(0, 0, 0, 0.06);
  --ui-mac-wash: rgba(0, 0, 0, 0.03);
  --ui-mac-solid: rgba(0, 0, 0, 0.88);
  --ui-mac-solid-hover: rgba(0, 0, 0, 0.8);
  --ui-mac-on-solid: #fcfcfc;
  --ui-mac-accent: rgba(0, 96, 226, 0.765);
  --ui-mac-ok: #1a9a52;
  --ui-mac-ok-bg: rgba(26, 154, 82, 0.08);
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-mac-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-mac-shadow-pop: 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 12px 28px -10px rgba(0, 0, 0, 0.16), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-mac-focus: rgba(0, 96, 226, 0.35);
  --ui-mac-ease: cubic-bezier(0.22, 1, 0.36, 1);
  box-sizing: border-box;
  display: block;
  width: 100%;
  min-width: 0;
  container-type: inline-size;
  font-family: "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  color: var(--ui-mac-ink);
  text-align: left;
  -webkit-font-smoothing: antialiased;
}
.ui-mac *, .ui-mac *::before, .ui-mac *::after { box-sizing: border-box; }
:where(.ui-mac) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; text-align: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.ui-mac button:focus-visible, .ui-mac input:focus-visible { outline: 2px solid var(--ui-mac-focus); outline-offset: 1px; }
.ui-mac svg { display: block; flex: none; }
.ui-mac__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

/* ----- The bar: quiet until the message is hovered, something inside is focused or busy ----- */
/* Wraps to a second row in a very narrow message instead of running out of it */
.ui-mac__bar { display: flex; flex-wrap: wrap; align-items: center; gap: 2px; min-height: 28px; transition: opacity 240ms ease; }
.ui-mac[data-quiet] .ui-mac__bar { opacity: 0.6; }
.ui-mac[data-quiet]:hover .ui-mac__bar,
.ui-mac[data-quiet]:focus-within .ui-mac__bar,
.ui-mac[data-quiet][data-active] .ui-mac__bar,
:where([data-ui-message]:hover, [data-ui-message]:focus-within) .ui-mac[data-quiet] .ui-mac__bar { opacity: 1; }

/* Ghost icon buttons; pressed takes the selected-tab look */
.ui-mac__item { position: relative; display: inline-flex; flex: none; }
.ui-mac__btn { display: grid; place-items: center; width: 28px; height: 28px; border-radius: 6px; color: var(--ui-mac-icon); transition: background-color 160ms ease, color 160ms ease, box-shadow 160ms ease; }
.ui-mac__btn:hover { background: var(--ui-mac-wash); color: var(--ui-mac-ink); }
.ui-mac__btn:active .ui-mac__icon { transform: scale(0.9); }
.ui-mac__btn[aria-pressed="true"],
.ui-mac__btn[aria-pressed="true"]:hover { background: var(--ui-mac-fill); box-shadow: inset 0 0 0 0.5px var(--ui-mac-line); color: var(--ui-mac-ink); }
.ui-mac__btn--copy[data-done] { color: var(--ui-mac-ok); }

.ui-mac__icon { position: relative; display: grid; place-items: center; width: 16px; height: 16px; transition: transform 160ms var(--ui-mac-ease); }
.ui-mac__glyph { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linecap: round; stroke-linejoin: round; }
.ui-mac__glyph[data-solid] { fill: currentColor; stroke: none; }
.ui-mac__fill { fill: currentColor; stroke: none; }

/* Two icons on top of each other \u2013 one blurs away while the other comes in */
.ui-mac__morph { display: grid; }
.ui-mac__layer { grid-area: 1 / 1; display: grid; place-items: center; opacity: 0; transform: scale(0.6); filter: blur(2px); transition: opacity 200ms ease, transform 300ms var(--ui-mac-ease), filter 200ms ease; }
.ui-mac__layer[data-on] { opacity: 1; transform: none; filter: none; }

/* Regenerate spins once per press, and keeps going while busy */
.ui-mac__spin { display: grid; place-items: center; }
.ui-mac__spin[data-spin] { animation: ui-mac-spin 640ms var(--ui-mac-ease); }
.ui-mac__btn[data-busy] { color: var(--ui-mac-ink); }
.ui-mac__btn[data-busy] .ui-mac__spin { animation: ui-mac-spin 900ms linear infinite; }

/* Thumbs: down is the same glyph turned upside down; a vote gives it a little pop */
.ui-mac__btn--down .ui-mac__glyph { transform: scaleY(-1); }
.ui-mac__btn[aria-pressed="true"] .ui-mac__thumb { animation: ui-mac-pop 420ms var(--ui-mac-ease); }

/* Read aloud: four bars in the accent blue that bounce while it plays */
.ui-mac__eq { display: flex; align-items: center; justify-content: center; gap: 2px; width: 16px; height: 16px; color: var(--ui-mac-accent); }
.ui-mac__eq i { display: block; width: 2px; height: 11px; border-radius: 1px; background: currentColor; transform: scaleY(0.3); }
.ui-mac__eq[data-on] i { animation: ui-mac-eq 900ms ease-in-out infinite; }
.ui-mac__eq[data-on] i:nth-child(2) { animation-delay: -300ms; animation-duration: 760ms; }
.ui-mac__eq[data-on] i:nth-child(3) { animation-delay: -520ms; animation-duration: 1000ms; }
.ui-mac__eq[data-on] i:nth-child(4) { animation-delay: -140ms; animation-duration: 820ms; }

/* ----- Tooltips: a small white popover above the button \u2013 on hover after a beat, on keyboard focus, and briefly after Copy ----- */
.ui-mac__tip { position: absolute; bottom: calc(100% + 6px); left: 50%; z-index: 3; display: block; width: max-content; padding: 2px 8px; border-radius: 6px; background: var(--ui-mac-card); box-shadow: var(--ui-mac-shadow-pop); font-size: 12px; font-weight: 500; line-height: 20px; color: var(--ui-mac-ink); white-space: nowrap; pointer-events: none; opacity: 0; transform: translate(-50%, 3px); transition: opacity 140ms ease, transform 200ms var(--ui-mac-ease); }
.ui-mac__btn:focus-visible + .ui-mac__tip,
.ui-mac__item[data-flash] .ui-mac__tip { opacity: 1; transform: translate(-50%, 0); transition-delay: 0ms; }
@media (hover: hover) {
  .ui-mac__item:hover .ui-mac__tip { opacity: 1; transform: translate(-50%, 0); transition-delay: 380ms; }
}

/* ----- Version switcher: unfolds next to Regenerate once there are two versions ----- */
.ui-mac__regen { display: inline-flex; align-items: center; flex: none; }
.ui-mac__versions { display: grid; grid-template-columns: 0fr; opacity: 0; transition: grid-template-columns 420ms var(--ui-mac-ease), opacity 220ms ease; }
.ui-mac__versions[data-open] { grid-template-columns: 1fr; opacity: 1; transition: grid-template-columns 420ms var(--ui-mac-ease), opacity 320ms ease 100ms; }
.ui-mac__versions-clip { display: flex; align-items: center; min-width: 0; overflow: hidden; padding-right: 2px; }
.ui-mac__step { display: grid; flex: none; place-items: center; width: 20px; height: 28px; border-radius: 6px; color: var(--ui-mac-icon); transition: background-color 160ms ease, color 160ms ease, opacity 160ms ease; }
.ui-mac__step[data-dir="prev"] .ui-mac__glyph { transform: scaleX(-1); }
.ui-mac__step:hover:not(:disabled) { background: var(--ui-mac-wash); color: var(--ui-mac-ink); }
.ui-mac__step:disabled { cursor: default; opacity: 0.45; }
.ui-mac__count { display: inline-flex; align-items: center; gap: 2px; padding: 0 2px; font-size: 12px; line-height: 16px; color: var(--ui-mac-faint); white-space: nowrap; font-variant-numeric: tabular-nums; }
.ui-mac__count-now { color: var(--ui-mac-ink); font-weight: 500; }
.ui-mac__count > .ui-mac__swap:last-child { color: var(--ui-mac-muted); }

/* ----- Swapping text ----- */
.ui-mac__swap { display: inline-grid; min-width: 0; }
.ui-mac__swap-item { grid-area: 1 / 1; display: inline-flex; align-items: center; justify-content: center; gap: 4px; min-width: 0; animation: ui-mac-in 300ms ease both; }
.ui-mac__swap-item[data-out] { animation: ui-mac-out 220ms ease both; }

/* ----- Feedback row: unfolds below the bar, no card of its own \u2013 it sits in the card the bar sits in ----- */
.ui-mac__fold { display: grid; grid-template-rows: 0fr; opacity: 0; transition: grid-template-rows 420ms var(--ui-mac-ease), opacity 220ms ease; }
.ui-mac__fold[data-open] { grid-template-rows: 1fr; opacity: 1; transition: grid-template-rows 420ms var(--ui-mac-ease), opacity 320ms ease 80ms; }
.ui-mac__clip { min-height: 0; overflow: hidden; margin: -3px; padding: 3px; }  /* the 3px keep hairlines and focus rings from being clipped */
.ui-mac__panel { padding: 10px 8px 8px; }
.ui-mac__panel-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 24px; }
.ui-mac__ask { font-size: 13px; font-weight: 500; line-height: 20px; color: var(--ui-mac-strong); }
.ui-mac__close { display: grid; flex: none; place-items: center; width: 24px; height: 24px; margin-right: -4px; border-radius: 6px; color: var(--ui-mac-icon); transition: background-color 160ms ease, color 160ms ease; }
.ui-mac__close:hover { background: var(--ui-mac-wash); color: var(--ui-mac-ink); }
.ui-mac__chips { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 8px; }
/* Reasons: the tab-button look \u2013 a hairline, gray text; the picked one gets the gray fill */
.ui-mac__chip { max-width: 100%; overflow: hidden; text-overflow: ellipsis; height: 28px; padding: 4px 10px; border-radius: 6px; box-shadow: inset 0 0 0 0.5px var(--ui-mac-line); font-size: 13px; font-weight: 500; line-height: 20px; color: var(--ui-mac-text); white-space: nowrap; transition: background-color 140ms ease, color 140ms ease, opacity 200ms ease; }
.ui-mac__chip:hover:not(:disabled) { background: var(--ui-mac-wash); color: var(--ui-mac-ink); }
.ui-mac__chip[aria-pressed="true"], .ui-mac__chip[aria-pressed="true"]:hover:not(:disabled) { background: var(--ui-mac-fill); color: var(--ui-mac-ink); }
.ui-mac__chip:disabled { cursor: default; }
.ui-mac__chip:disabled:not([aria-pressed="true"]) { opacity: 0.45; }
/* Send: the dark chip; once sent a soft green fill */
.ui-mac__send { display: inline-flex; align-items: center; justify-content: center; min-width: 60px; height: 28px; margin-left: auto; padding: 0 10px; border-radius: 6px; background: var(--ui-mac-solid); font-size: 13px; font-weight: 500; line-height: 20px; color: var(--ui-mac-on-solid); white-space: nowrap; transition: background-color 220ms ease, color 220ms ease, opacity 200ms ease; }
.ui-mac__send:hover:not(:disabled):not([data-sent]) { background: var(--ui-mac-solid-hover); }
.ui-mac__send:disabled { cursor: default; opacity: 0.3; }
.ui-mac__send[data-sent] { cursor: default; background: var(--ui-mac-ok-bg); color: var(--ui-mac-ok); }
.ui-mac__send .ui-mac__glyph { width: 14px; height: 14px; stroke-width: 1.5; }
.ui-mac__input { display: block; width: 100%; height: 32px; margin-top: 8px; padding: 0 10px; border: 0; border-radius: 6px; background: var(--ui-mac-card); box-shadow: var(--ui-mac-shadow); font: inherit; font-size: 13px; line-height: 20px; color: var(--ui-mac-ink); outline: none; }
.ui-mac__input::placeholder { color: var(--ui-mac-faint); }

/* ----- Message text that crossfades between versions (MessageText) ----- */
.ui-mac-text { overflow: hidden; transition: height 360ms var(--ui-mac-ease, cubic-bezier(0.22, 1, 0.36, 1)); }
.ui-mac-text__swap { display: grid; }
.ui-mac-text__inner { min-width: 0; overflow-wrap: anywhere; }
.ui-mac-text__swap > .ui-mac__swap-item { display: block; animation: ui-mac-text-in 420ms ease both; }
.ui-mac-text__swap > .ui-mac__swap-item[data-out] { animation: ui-mac-out 260ms ease both; }

@keyframes ui-mac-in { from { opacity: 0; filter: blur(2px); } }
@keyframes ui-mac-text-in { from { opacity: 0; filter: blur(3px); } }
@keyframes ui-mac-out { from { opacity: 1; } to { opacity: 0; filter: blur(2px); } }
@keyframes ui-mac-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@keyframes ui-mac-pop { 0% { transform: scale(1); } 40% { transform: scale(1.22) rotate(-8deg); } 100% { transform: scale(1); } }
@keyframes ui-mac-eq { 0%, 100% { transform: scaleY(0.3); } 50% { transform: scaleY(1); } }

/* Narrow: the feedback row stacks its send button under the reasons */
@container (max-width: 320px) {
  .ui-mac__send { flex-basis: 100%; }
}

@media (pointer: coarse) {
  .ui-mac[data-quiet] .ui-mac__bar { opacity: 1; }
  .ui-mac__btn { width: 36px; height: 36px; }
  .ui-mac__step { width: 28px; height: 36px; }
  .ui-mac__chip, .ui-mac__send { height: 34px; padding-top: 7px; padding-bottom: 7px; }
  .ui-mac__close { width: 32px; height: 32px; }
  .ui-mac__input { height: 38px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-mac *, .ui-mac *::before, .ui-mac *::after, .ui-mac-text, .ui-mac-text * { animation: none !important; transition: none !important; }
  .ui-mac__eq[data-on] i:nth-child(odd) { transform: scaleY(0.8); }
  .ui-mac__eq[data-on] i:nth-child(even) { transform: scaleY(0.5); }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-mac {
  --ui-mac-card: #1c1c1e;
  --ui-mac-strong: #ffffff;
  --ui-mac-ink: rgba(255, 255, 255, 0.9);
  --ui-mac-text: rgba(255, 255, 255, 0.62);
  --ui-mac-muted: rgba(255, 255, 255, 0.46);
  --ui-mac-faint: rgba(255, 255, 255, 0.3);
  --ui-mac-icon: rgba(255, 255, 255, 0.5);
  --ui-mac-line: rgba(255, 255, 255, 0.08);
  --ui-mac-fill: rgba(255, 255, 255, 0.08);
  --ui-mac-wash: rgba(255, 255, 255, 0.04);
  --ui-mac-solid: rgba(255, 255, 255, 0.9);
  --ui-mac-solid-hover: rgba(255, 255, 255, 0.8);
  --ui-mac-on-solid: #1c1c1e;
  --ui-mac-accent: #4d8dff;
  --ui-mac-ok: #3ec27a;
  --ui-mac-ok-bg: rgba(62, 194, 122, 0.14);
  --ui-mac-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-mac-shadow-pop: 0 0 0 0.5px rgba(255, 255, 255, 0.12), 0 12px 28px -10px rgba(0, 0, 0, 0.6);
  --ui-mac-focus: rgba(77, 141, 255, 0.5);
}
`;var at=j(ke()),q=j(pe()),Fh=4;function Wh({groups:e,value:t,defaultValue:a={},onChange:i,defaultOpen:n,title:l="Filters",hints:u=!0,className:c}){let o=(Array.isArray(e)?e:[]).filter(w=>!!w&&typeof w=="object").map(w=>({...w,label:String(w.label??""),options:(Array.isArray(w.options)?w.options:[]).filter(k=>!!k&&typeof k=="object").map(k=>({...k,label:String(k.label??"")}))})),s=(0,at.useId)(),[m,g]=(0,at.useState)(a),f=t??m,[h,x]=(0,at.useState)(()=>new Set(n??o.slice(0,1).map(w=>w.id))),[S,N]=(0,at.useState)(null),d=(0,at.useRef)(null),r=(0,at.useRef)(null),p=Ey(r),v=(0,at.useRef)(null),[T,D]=(0,at.useState)(1/0),b=w=>{t===void 0&&g(w),i?.(w)},_=w=>Array.isArray(f[w])?f[w]:[],C=(w,k)=>_(w).includes(k),R=(w,k)=>{let Z=_(w);b({...f,[w]:Z.includes(k)?Z.filter(me=>me!==k):[...Z,k]})},le=w=>x(k=>{let Z=new Set(k);return Z.has(w)?Z.delete(w):Z.add(w),Z}),Ae=new Set,Bt=o.flatMap(w=>w.options.filter(k=>C(w.id,k.id)&&!Ae.has(`${w.id}\0${k.id}`)&&!!Ae.add(`${w.id}\0${k.id}`)).map(k=>({group:w,option:k,label:`${w.chipPrefix??""}${k.label}`}))),Oa=Bt.map(w=>`${w.group.id}:${w.option.id}:${w.label}`).join("|");(0,at.useLayoutEffect)(()=>{let w=r.current,k=v.current;if(!w||!k)return;let Z=()=>{let nt=[...k.children].map(Bi=>Bi.offsetWidth+Fh),Ke=nt.pop()??0,M=getComputedStyle(w),De=w.clientWidth-parseFloat(M.paddingLeft)-parseFloat(M.paddingRight)+Fh,ft=0,Xt=0;for(;Xt<nt.length;Xt++){let Bi=Xt+1<nt.length?Ke:0;if(ft+nt[Xt]+Bi>De)break;ft+=nt[Xt]}D(Xt)};Z();let me=new ResizeObserver(Z);return me.observe(w),()=>me.disconnect()},[Oa]);let si=Bt.slice(0,T),Te=Bt.slice(T),Tt=o.flatMap((w,k)=>[{kind:"group",group:w,gi:k},...h.has(w.id)?w.options.map((Z,me)=>({kind:"option",group:w,option:Z,gi:k,oi:me})):[]]),Ve=w=>w.kind==="group"?`g:${w.gi}`:`o:${w.gi}:${w.oi}`,sa=w=>{N(w),d.current?.querySelector(`[data-key="${CSS.escape(w)}"]`)?.focus()},Ln=w=>{let k=Tt.findIndex(me=>Ve(me)===S),Z=Tt[k];if(w.key==="ArrowDown"||w.key==="ArrowUp"){w.preventDefault();let me=Tt[Math.max(0,Math.min(Tt.length-1,k+(w.key==="ArrowDown"?1:-1)))]??Tt[0];sa(Ve(me))}else if(w.key==="Home"||w.key==="End")w.preventDefault(),sa(Ve(Tt[w.key==="Home"?0:Tt.length-1]));else if(Z&&(w.key==="ArrowRight"||w.key==="ArrowLeft")){w.preventDefault();let me=Z.group.id;w.key==="ArrowRight"&&!h.has(me)&&le(me),w.key==="ArrowLeft"&&(h.has(me)&&le(me),sa(`g:${Z.gi}`))}else Z&&(w.key==="Enter"||w.key===" ")&&(w.preventDefault(),Z.kind==="group"?le(Z.group.id):R(Z.group.id,Z.option.id))};return(0,q.jsxs)("div",{className:["ui-fmc",c].filter(Boolean).join(" "),children:[(0,q.jsx)("style",{href:"ui-filter-menu-clean",precedence:"default",children:zy}),(0,q.jsxs)("div",{className:"ui-fmc__head",children:[(0,q.jsx)("span",{className:"ui-fmc__title",dir:"auto",title:l,children:l}),(0,q.jsx)("button",{type:"button",className:"ui-fmc__clear",disabled:Bt.length===0,onClick:()=>b({}),children:"Clear all"})]}),(0,q.jsx)("div",{className:"ui-fmc__chips-outer",ref:p,children:(0,q.jsxs)("div",{className:"ui-fmc__chips",ref:r,"data-empty":Bt.length===0||void 0,"aria-live":"polite",children:[(0,q.jsxs)("div",{className:"ui-fmc__measure",ref:v,"aria-hidden":"true",children:[Bt.map((w,k)=>(0,q.jsxs)("span",{className:"ui-fmc__chip",children:[(0,q.jsx)("span",{className:"ui-fmc__chip-label",children:w.label}),(0,q.jsx)("span",{className:"ui-fmc__chip-x"})]},k)),(0,q.jsx)("span",{className:"ui-fmc__chip ui-fmc__more",children:"+99"})]}),si.map((w,k)=>(0,q.jsxs)("span",{className:"ui-fmc__chip",children:[(0,q.jsx)("span",{className:"ui-fmc__chip-label",dir:"auto",title:w.label,children:w.label}),(0,q.jsx)("button",{type:"button",className:"ui-fmc__chip-x","aria-label":`Remove ${w.label}`,onClick:()=>R(w.group.id,w.option.id),children:(0,q.jsx)("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:(0,q.jsx)("path",{d:"M4.5 4.5l7 7M11.5 4.5l-7 7"})})})]},k)),Te.length>0&&(0,q.jsx)("span",{className:"ui-fmc__chip ui-fmc__more",title:Te.map(w=>w.label).join(", "),"aria-label":`${Te.length} more: ${Te.map(w=>w.label).join(", ")}`,children:(0,q.jsxs)("span",{className:"ui-fmc__roll",children:["+",Te.length]},Te.length)})]})}),(0,q.jsx)("div",{className:"ui-fmc__groups",ref:d,onKeyDown:Ln,children:o.map((w,k)=>{let Z=h.has(w.id),me=new Set(_(w.id).filter(Ke=>w.options.some(M=>M.id===Ke))).size,nt=`g:${k}`;return(0,q.jsxs)("section",{className:"ui-fmc__group","data-open":Z?"":void 0,children:[(0,q.jsxs)("button",{type:"button",className:"ui-fmc__group-head","data-key":nt,tabIndex:S===nt||S===null&&k===0?0:-1,"aria-expanded":Z,"aria-controls":`${s}-${k}`,onFocus:()=>N(nt),onClick:()=>le(w.id),children:[(0,q.jsx)("svg",{className:"ui-fmc__chevron",viewBox:"0 0 16 16","aria-hidden":"true",children:(0,q.jsx)("path",{d:"M4.5 6.25 8 9.75l3.5-3.5"})}),(0,q.jsx)("span",{className:"ui-fmc__group-label",dir:"auto",title:w.label,children:w.label}),(0,q.jsx)("span",{className:"ui-fmc__group-count",children:w.options.length.toLocaleString("en-US")}),(0,q.jsx)("span",{className:"ui-fmc__group-picked","aria-live":"polite",children:me>0&&(0,q.jsx)("span",{className:"ui-fmc__roll",children:`${me} filter${me===1?"":"s"}`},me)})]}),(0,q.jsx)("div",{className:"ui-fmc__panel",id:`${s}-${k}`,role:"group","aria-label":w.label,children:(0,q.jsx)("div",{className:"ui-fmc__panel-inner",children:w.options.map((Ke,M)=>{let De=`o:${k}:${M}`,ft=C(w.id,Ke.id);return(0,q.jsxs)("button",{type:"button",role:"checkbox","aria-checked":ft,className:"ui-fmc__option","data-key":De,tabIndex:Z&&S===De?0:-1,onFocus:()=>N(De),onClick:()=>R(w.id,Ke.id),children:[(0,q.jsx)("span",{className:"ui-fmc__box","aria-hidden":"true",children:(0,q.jsx)("svg",{viewBox:"0 0 16 16",children:(0,q.jsx)("path",{d:"m4.25 8.25 2.5 2.5 5-5.5"})})}),(0,q.jsx)("span",{className:"ui-fmc__option-label",dir:"auto",title:Ke.label,children:Ke.label})]},`${Ke.id}#${M}`)})})})]},`${w.id}#${k}`)})}),u&&(0,q.jsxs)("div",{className:"ui-fmc__hints","aria-hidden":"true",children:[(0,q.jsxs)("span",{className:"ui-fmc__hint",children:[(0,q.jsx)("kbd",{children:"\u2191"}),(0,q.jsx)("kbd",{children:"\u2193"}),(0,q.jsx)("span",{children:"to navigate"})]}),(0,q.jsxs)("span",{className:"ui-fmc__hint",children:[(0,q.jsx)("kbd",{children:"\u21B5"}),(0,q.jsx)("span",{children:"to select"})]})]})]})}function Ey(e){let t=(0,at.useRef)(null);return(0,at.useLayoutEffect)(()=>{let a=t.current,i=e.current;if(!a||!i)return;let n=()=>{a.style.height=`${i.offsetHeight}px`};n();let l=new ResizeObserver(n);l.observe(i);let u=requestAnimationFrame(()=>a.setAttribute("data-smooth",""));return()=>{l.disconnect(),cancelAnimationFrame(u)}},[e]),t}var zy=`
/* Colors and motion as variables \u2013 override them on .ui-fmc */
.ui-fmc {
  --ui-fmc-card: #ffffff;
  --ui-fmc-ink: rgba(0, 0, 0, 0.88);
  --ui-fmc-strong: #000000;
  --ui-fmc-text: rgba(0, 0, 0, 0.61);
  --ui-fmc-muted: rgba(0, 0, 0, 0.45);
  --ui-fmc-faint: rgba(0, 0, 0, 0.27);
  --ui-fmc-icon: rgba(0, 0, 0, 0.447);
  --ui-fmc-line: rgba(0, 0, 0, 0.06);
  --ui-fmc-fill: rgba(0, 0, 0, 0.06);
  --ui-fmc-fill-strong: rgba(0, 0, 0, 0.1);
  --ui-fmc-wash: rgba(0, 0, 0, 0.03);
  --ui-fmc-box-ring: rgba(0, 0, 0, 0.22);
  --ui-fmc-accent: rgba(0, 96, 226, 0.765);
  --ui-fmc-check: #ffffff;
  --ui-fmc-focus: rgba(0, 96, 226, 0.35);
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-fmc-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-fmc-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --ui-fmc-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  box-sizing: border-box;
  width: 100%;
  max-width: 400px;
  container-type: inline-size;
  overflow: hidden;
  border-radius: 10px;
  background: var(--ui-fmc-card);
  box-shadow: var(--ui-fmc-shadow);
  font-family: "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  color: var(--ui-fmc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-fmc *, .ui-fmc *::before, .ui-fmc *::after { box-sizing: border-box; }
:where(.ui-fmc) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; text-align: left; cursor: pointer; -webkit-tap-highlight-color: transparent; }
:where(.ui-fmc) svg { display: block; flex: none; }
.ui-fmc button:focus-visible { outline: 2px solid var(--ui-fmc-focus); outline-offset: 1px; }

/* ---------- Header ---------- */

.ui-fmc__head { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 10px 8px 16px; }
.ui-fmc__title { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; text-align: start; font-size: 15px; line-height: 24px; font-weight: 500; color: var(--ui-fmc-strong); }
/* Clear all: a quiet ghost button */
.ui-fmc__clear {
  flex: none;
  height: 28px;
  padding: 0 8px !important;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  color: var(--ui-fmc-text);
  transition: color 160ms ease, background-color 160ms ease;
}
.ui-fmc__clear:hover:not(:disabled) { background: var(--ui-fmc-wash); color: var(--ui-fmc-ink); }
.ui-fmc__clear:disabled { color: var(--ui-fmc-faint); cursor: default; }

/* ---------- Chips: one line, the rest go into "+N" ---------- */

.ui-fmc__chips-outer { overflow: hidden; }
.ui-fmc__chips-outer[data-smooth] { transition: height 320ms var(--ui-fmc-ease); }
.ui-fmc__chips { position: relative; display: flex; flex-wrap: nowrap; gap: 4px; padding: 0 16px 12px; overflow: hidden; }
.ui-fmc__chips[data-empty] { padding-bottom: 0; }
.ui-fmc__measure { position: absolute; top: 0; left: 0; display: flex; gap: 4px; width: max-content; visibility: hidden; pointer-events: none; }
.ui-fmc__chip {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 2px;
  height: 24px;
  padding: 0 3px 0 8px;
  border-radius: 6px;
  background: var(--ui-fmc-fill);
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  color: var(--ui-fmc-ink);
  white-space: nowrap;
  animation: ui-fmc-chip-in 260ms var(--ui-fmc-ease) both;
}
.ui-fmc__chip-label { min-width: 0; max-width: 180px; overflow: hidden; text-overflow: ellipsis; }
.ui-fmc__chip-x {
  display: grid;
  place-items: center;
  flex: none;
  width: 18px;
  height: 18px;
  border-radius: 4px;
  color: var(--ui-fmc-icon);
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-fmc__chip-x:hover { background: var(--ui-fmc-fill); color: var(--ui-fmc-ink); }
.ui-fmc__chip-x svg { width: 12px; height: 12px; fill: none; stroke: currentColor; stroke-width: 1.4; stroke-linecap: round; }
.ui-fmc__more { padding: 0 8px; color: var(--ui-fmc-text); font-variant-numeric: tabular-nums; cursor: default; }
.ui-fmc__roll { display: inline-block; animation: ui-fmc-roll 300ms var(--ui-fmc-ease) both; }

/* ---------- Groups ---------- */

.ui-fmc__groups { display: grid; grid-template-columns: minmax(0, 1fr); padding: 4px; border-top: 0.5px solid var(--ui-fmc-line); }
.ui-fmc__group-head {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: 32px;
  padding: 0 8px !important;
  border-radius: 6px;
  /* Hover comes in crisp and fades out when the pointer moves on */
  transition: background-color 140ms ease;
}
.ui-fmc__group-head:hover { background: var(--ui-fmc-wash); transition-duration: 90ms; }
.ui-fmc__group-head:focus-visible, .ui-fmc__option:focus-visible { outline-offset: -2px; }
.ui-fmc__chevron {
  width: 16px;
  height: 16px;
  fill: none;
  stroke: var(--ui-fmc-icon);
  stroke-width: 1.1;
  stroke-linecap: round;
  stroke-linejoin: round;
  transform: rotate(-90deg);
  transition: transform 260ms var(--ui-fmc-ease);
}
.ui-fmc__group[data-open] .ui-fmc__chevron { transform: none; }
.ui-fmc__group-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; text-align: start; font-weight: 500; color: var(--ui-fmc-ink); white-space: nowrap; }
.ui-fmc__group-count { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-fmc-faint); font-variant-numeric: tabular-nums; }
.ui-fmc__group-picked { display: inline-flex; flex: none; margin-left: auto; overflow: hidden; font-size: 12px; line-height: 16px; color: var(--ui-fmc-muted); font-variant-numeric: tabular-nums; white-space: nowrap; }

.ui-fmc__panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 320ms var(--ui-fmc-ease);
}
.ui-fmc__group[data-open] .ui-fmc__panel { grid-template-rows: 1fr; }
.ui-fmc__panel-inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  min-height: 0;
  overflow: hidden;
  padding: 0;
  opacity: 0;
  transition: opacity 220ms ease, padding 320ms var(--ui-fmc-ease);
}
.ui-fmc__group[data-open] .ui-fmc__panel-inner { opacity: 1; padding: 0 0 4px; }
/* A long list scrolls inside the open group, so the card keeps a sane height */
.ui-fmc__group[data-open] .ui-fmc__panel-inner { max-height: 320px; overflow-x: hidden; overflow-y: auto; overscroll-behavior: contain; }

/* Options sit under the group's label, the checkbox lined up with its text */
.ui-fmc__option {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: 32px;
  padding: 0 8px 0 32px !important;
  border-radius: 6px;
  color: var(--ui-fmc-ink);
  transition: background-color 140ms ease;
}
.ui-fmc__option:hover { background: var(--ui-fmc-wash); transition-duration: 90ms; }
.ui-fmc__option-label { min-width: 0; text-align: start; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
/* Checkbox: 14px with a hairline, blue when picked; the check draws itself in */
.ui-fmc__box {
  display: grid;
  place-items: center;
  flex: none;
  width: 14px;
  height: 14px;
  border-radius: 4px;
  background: var(--ui-fmc-card);
  box-shadow: inset 0 0 0 0.5px var(--ui-fmc-box-ring), 0 1px 1px 0 rgba(0, 0, 0, 0.04);
  transition: background-color 160ms ease, box-shadow 160ms ease;
}
.ui-fmc__box svg {
  width: 12px;
  height: 12px;
  fill: none;
  stroke: var(--ui-fmc-check);
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 12;
  stroke-dashoffset: 12;
  transition: stroke-dashoffset 240ms var(--ui-fmc-ease);
}
.ui-fmc__option[aria-checked="true"] .ui-fmc__box { background: var(--ui-fmc-accent); box-shadow: none; }
.ui-fmc__option[aria-checked="true"] .ui-fmc__box svg { stroke-dashoffset: 0; transition-delay: 40ms; }

/* ---------- Keyboard hints: the last row of the card ---------- */

.ui-fmc__hints {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  height: 32px;
  padding: 0 12px;
  border-top: 0.5px solid var(--ui-fmc-line);
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-fmc-muted);
}
.ui-fmc__hint { display: inline-flex; align-items: center; gap: 2px; white-space: nowrap; }
.ui-fmc__hint > span { margin-left: 4px; }
.ui-fmc kbd {
  display: inline-grid;
  place-items: center;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: 4px;
  background: var(--ui-fmc-card);
  box-shadow: var(--ui-fmc-shadow);
  font-family: inherit;
  font-size: 10px;
  line-height: 16px;
  font-weight: 500;
  color: var(--ui-fmc-text);
}

@keyframes ui-fmc-chip-in { from { opacity: 0; transform: scale(0.9); } }
@keyframes ui-fmc-roll { from { opacity: 0; transform: translateY(60%); } to { opacity: 1; transform: none; } }

/* Narrow: a bit less side padding, shorter chips */
@container (max-width: 320px) {
  .ui-fmc__head { padding-left: 14px; }
  .ui-fmc__chips { padding-left: 14px; padding-right: 14px; }
  .ui-fmc__chip-label { max-width: 132px; }
}
/* Touch screens: taller rows and buttons */
@media (hover: none) and (pointer: coarse) {
  .ui-fmc__clear { height: 36px; }
  .ui-fmc__chip { height: 32px; }
  .ui-fmc__chip-x { width: 26px; height: 26px; }
  .ui-fmc__group-head { height: 44px; }
  .ui-fmc__option { height: 44px; }
  .ui-fmc__box { width: 18px; height: 18px; border-radius: 5px; }
  .ui-fmc__box svg { width: 14px; height: 14px; }
  .ui-fmc__hints { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-fmc *, .ui-fmc *::before, .ui-fmc *::after { animation: none !important; transition: none !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-fmc {
  --ui-fmc-card: #1c1c1e;
  --ui-fmc-ink: rgba(255, 255, 255, 0.9);
  --ui-fmc-strong: #ffffff;
  --ui-fmc-text: rgba(255, 255, 255, 0.62);
  --ui-fmc-muted: rgba(255, 255, 255, 0.46);
  --ui-fmc-faint: rgba(255, 255, 255, 0.3);
  --ui-fmc-icon: rgba(255, 255, 255, 0.5);
  --ui-fmc-line: rgba(255, 255, 255, 0.08);
  --ui-fmc-fill: rgba(255, 255, 255, 0.08);
  --ui-fmc-fill-strong: rgba(255, 255, 255, 0.13);
  --ui-fmc-wash: rgba(255, 255, 255, 0.04);
  --ui-fmc-box-ring: rgba(255, 255, 255, 0.28);
  --ui-fmc-accent: #4d8dff;
  --ui-fmc-check: #ffffff;
  --ui-fmc-focus: rgba(77, 141, 255, 0.5);
  --ui-fmc-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
}
`;var oa=j(ke()),Y=j(pe()),Ih=new Map;function Ay(e,t){let a=window.matchMedia("(prefers-reduced-motion: reduce)");if(a.matches||document.documentElement.dataset.static==="true")return e(),0;let i=!1,n=0,l=()=>{a.removeEventListener("change",c),Ih.delete(n),window.clearTimeout(n)},u=()=>{i||(i=!0,l(),e())},c=()=>{a.matches&&u()};return n=window.setTimeout(u,t),Ih.set(n,l),a.addEventListener("change",c),n}var Ph=12;function eg({notices:e,onDismiss:t,className:a}){let[i,n]=(0,oa.useState)(e),[l,u]=(0,oa.useState)(new Set),c=(0,oa.useRef)(new Set),[o,s]=(0,oa.useState)(e);e!==o&&(s(e),n(e.filter(d=>!c.current.has(d.id))));let[m,g]=(0,oa.useState)({}),f=(0,oa.useRef)(new Map),h=i.filter(d=>!l.has(d.id)),x=Math.min(h.length-1,2);(0,oa.useLayoutEffect)(()=>{let d=()=>{let p={};f.current.forEach((v,T)=>p[T]=v.scrollHeight+v.offsetHeight-v.clientHeight),g(p)};d();let r=new ResizeObserver(d);return f.current.forEach(p=>r.observe(p)),()=>r.disconnect()},[i]);let S=d=>{u(r=>new Set(r).add(d.id)),t?.(d),Ay(()=>{c.current.add(d.id),n(r=>r.filter(p=>p.id!==d.id)),u(r=>{let p=new Set(r);return p.delete(d.id),p})},320)},N=h[0]?m[h[0].id]??0:0;return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)("style",{href:"ui-notification-stack-clean",precedence:"default",children:Dy}),(0,Y.jsx)("section",{className:["ui-nsc",a].filter(Boolean).join(" "),"aria-label":"Notifications",style:{height:h.length?N+x*Ph:0},children:i.map(d=>{let r=h.findIndex(_=>_.id===d.id),p=r===-1,v=Math.max(0,r);if(!p&&v>3)return null;let T=!p&&v>0,D=p||v===0?0:N-Math.min(m[d.id]??N,N)+Math.min(v,2)*Ph,b=p?1:1-Math.min(v,2)*.05;return(0,Y.jsxs)("article",{ref:_=>{_?f.current.set(d.id,_):f.current.delete(d.id)},className:"ui-nsc__card","data-depth":p?void 0:v,"data-leaving":p||void 0,"aria-labelledby":`${d.id}-title`,"aria-hidden":T||void 0,inert:T||p,style:{zIndex:p?10:10-v,transform:p?void 0:`translateY(${D}px) scale(${b})`,opacity:v>2?0:void 0,maxHeight:T&&N?N:void 0},children:[(0,Y.jsx)(Cy,{kind:d.pattern??"orbit"}),(0,Y.jsxs)("div",{className:"ui-nsc__body",children:[(0,Y.jsxs)("div",{className:"ui-nsc__top",children:[d.badge?(0,Y.jsx)("span",{className:"ui-nsc__badge",dir:"auto",title:d.badge,children:d.badge}):(0,Y.jsx)("span",{}),(0,Y.jsx)("button",{type:"button",className:"ui-nsc__close","aria-label":`Dismiss ${d.title}`,onClick:_=>{_.stopPropagation(),S(d)},children:(0,Y.jsx)(My,{})})]}),(0,Y.jsx)("h3",{id:`${d.id}-title`,className:"ui-nsc__title",dir:"auto",children:d.title}),(0,Y.jsx)("p",{className:"ui-nsc__text",dir:"auto",children:d.text}),d.action&&(d.action.href?(0,Y.jsxs)("a",{className:"ui-nsc__btn",dir:"auto",href:d.action.href,onClick:d.action.onClick,...d.action.external?{target:"_blank",rel:"noreferrer"}:{},children:[d.action.label,d.action.external&&(0,Y.jsx)(Oy,{})]}):(0,Y.jsx)("button",{type:"button",className:"ui-nsc__btn",dir:"auto",onClick:d.action.onClick,children:d.action.label}))]})]},d.id)})})]})}function Cy({kind:e}){return(0,Y.jsxs)("svg",{className:"ui-nsc__pattern",viewBox:"0 0 220 160",fill:"none","aria-hidden":"true",children:[e==="orbit"&&(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)("circle",{cx:"190",cy:"10",r:"46"}),(0,Y.jsx)("circle",{cx:"190",cy:"10",r:"86"}),(0,Y.jsx)("circle",{cx:"190",cy:"10",r:"128"}),(0,Y.jsx)("path",{d:"M60 160 220 0M0 58h220M150 0v160"}),(0,Y.jsx)("circle",{cx:"150",cy:"58",r:"3.5",className:"ui-nsc__dot"})]}),e==="grid"&&(0,Y.jsxs)(Y.Fragment,{children:[[30,60,90,120,150,180,210].map(t=>(0,Y.jsx)("path",{d:`M${t} 0v160`},`x${t}`)),[20,50,80,110,140].map(t=>(0,Y.jsx)("path",{d:`M0 ${t}h220`},`y${t}`)),(0,Y.jsx)("rect",{x:"150",y:"50",width:"30",height:"30",className:"ui-nsc__fill"}),(0,Y.jsx)("circle",{cx:"180",cy:"50",r:"3.5",className:"ui-nsc__dot"})]}),e==="rays"&&(0,Y.jsxs)(Y.Fragment,{children:[[0,1,2,3,4,5,6,7].map(t=>(0,Y.jsx)("path",{d:`M210 6 L${210-Math.cos(t*Math.PI/16)*230} ${6+Math.sin(t*Math.PI/16)*230}`},t)),(0,Y.jsx)("path",{d:"M120 6a90 90 0 0 0 90 90"}),(0,Y.jsx)("circle",{cx:"146",cy:"70",r:"3.5",className:"ui-nsc__dot"})]})]})}var My=()=>(0,Y.jsx)("svg",{viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round","aria-hidden":"true",children:(0,Y.jsx)("path",{d:"m4 4 8 8M12 4l-8 8"})}),Oy=()=>(0,Y.jsx)("svg",{viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Y.jsx)("path",{d:"M5 11 11 5M6 5h5v5"})}),Dy=`
/* Colors and motion as variables \u2013 override them on .ui-nsc */
.ui-nsc {
  --ui-nsc-card: #ffffff;
  --ui-nsc-strong: #000000;
  --ui-nsc-ink: rgba(0, 0, 0, 0.88);
  --ui-nsc-text: rgba(0, 0, 0, 0.61);
  --ui-nsc-icon: rgba(0, 0, 0, 0.447);
  --ui-nsc-line: rgba(0, 0, 0, 0.06);
  --ui-nsc-wash: rgba(0, 0, 0, 0.03);
  --ui-nsc-fill: rgba(0, 0, 0, 0.06);
  --ui-nsc-art: rgba(0, 0, 0, 0.07);
  --ui-nsc-accent: rgba(0, 96, 226, 0.765);
  --ui-nsc-accent-bg: rgba(0, 96, 226, 0.05);
  --ui-nsc-focus: rgba(0, 96, 226, 0.35);
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-nsc-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-nsc-shadow-hover: 0 0 0 0.5px rgba(0, 0, 0, 0.1), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 3px 0 rgba(0, 0, 0, 0.07);
  --ui-nsc-ease: cubic-bezier(0.22, 1, 0.36, 1);
  position: relative;
  box-sizing: border-box;
  container-type: inline-size;
  width: 100%;
  max-width: 380px;
  font-family: "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  color: var(--ui-nsc-ink);
  text-align: left;
  -webkit-font-smoothing: antialiased;
  transition: height 460ms var(--ui-nsc-ease);
}
.ui-nsc *, .ui-nsc *::before, .ui-nsc *::after { box-sizing: border-box; }
:where(.ui-nsc) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; }
:where(.ui-nsc) svg { flex: none; }
.ui-nsc button:focus-visible,
.ui-nsc a:focus-visible { outline: 2px solid var(--ui-nsc-focus); outline-offset: 1px; }

/* One white card per notice \u2013 the edge is a shadow, not a border */
.ui-nsc__card {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  overflow: hidden;
  border-radius: 10px;
  background: var(--ui-nsc-card);
  box-shadow: var(--ui-nsc-shadow);
  transform-origin: 50% 100%;
  transition:
    transform 460ms var(--ui-nsc-ease),
    opacity 300ms ease,
    box-shadow 300ms ease;
}
/* Cards behind show only their edge */
.ui-nsc__card > * { transition: opacity 260ms ease; }
.ui-nsc__card:not([data-depth="0"]) > * { opacity: 0; }
.ui-nsc__card[data-leaving] {
  opacity: 0;
  transform: translateX(40px) scale(0.98) !important;
  transition: transform 320ms var(--ui-nsc-ease), opacity 240ms ease;
}

/* Quiet hairline art in the top-right corner, with one blue mark */
.ui-nsc__pattern {
  position: absolute;
  top: 0;
  right: 0;
  width: 220px;
  height: 160px;
  stroke: var(--ui-nsc-art);
  stroke-width: 0.75;
  pointer-events: none;
  -webkit-mask-image: radial-gradient(120% 110% at 100% 0%, #000 20%, transparent 70%);
  mask-image: radial-gradient(120% 110% at 100% 0%, #000 20%, transparent 70%);
}
.ui-nsc__dot { fill: var(--ui-nsc-accent); stroke: none; }
.ui-nsc__fill { fill: var(--ui-nsc-accent-bg); }

.ui-nsc__body {
  position: relative;
  padding: 12px 12px 16px 16px;
}
.ui-nsc__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 28px;
  margin-bottom: 8px;
}
/* Tiny label: tinted fill, 10px uppercase */
.ui-nsc__badge {
  padding: 2px 6px;
  border-radius: 5px;
  background: var(--ui-nsc-fill);
  font-size: 10px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  color: var(--ui-nsc-text);
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
/* Ghost icon button */
.ui-nsc__close {
  display: grid;
  flex: none;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 6px;
  transition: background-color 140ms ease, color 140ms ease;
}
:where(.ui-nsc) .ui-nsc__close { color: var(--ui-nsc-icon); }
.ui-nsc__close:hover { background: var(--ui-nsc-wash); color: var(--ui-nsc-ink); }
.ui-nsc__title {
  margin: 0;
  padding-right: 4px;
  font-size: 15px;
  font-weight: 500;
  line-height: 24px;
  color: var(--ui-nsc-strong);
  text-align: start;
  overflow-wrap: anywhere;
}
.ui-nsc__text {
  margin: 2px 0 0;
  padding-right: 4px;
  max-width: 38ch;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-nsc-text);
  text-align: start;
  overflow-wrap: anywhere;
  white-space: pre-line;
}
/* Secondary button: white with the card's hairline shadow */
.ui-nsc__btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  /* Grows with a long label instead of leaving the card */
  min-height: 28px;
  max-width: 100%;
  margin-top: 12px;
  padding: 4px 10px;
  border-radius: 6px;
  text-align: start;
  overflow-wrap: anywhere;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  text-decoration: none;
  transition: background-color 140ms ease, box-shadow 140ms ease, transform 160ms var(--ui-nsc-ease);
}
:where(.ui-nsc) .ui-nsc__btn { background: var(--ui-nsc-card); box-shadow: var(--ui-nsc-shadow); color: var(--ui-nsc-strong); }
.ui-nsc__btn:has(svg) { padding: 4px 8px 4px 10px; }
.ui-nsc__btn:hover { box-shadow: var(--ui-nsc-shadow-hover); }
.ui-nsc__btn:active { transform: scale(0.97); }
.ui-nsc__btn svg { color: var(--ui-nsc-icon); }

/* Narrow stacks (phones) */
@container (max-width: 340px) {
  .ui-nsc__body { padding: 10px 10px 14px 14px; }
  .ui-nsc__text { max-width: none; }
}
/* Touch screens: bigger tap targets */
@media (pointer: coarse) {
  .ui-nsc__close { width: 36px; height: 36px; margin: -4px -4px -4px 0; }
  .ui-nsc__btn { min-height: 36px; padding: 8px 14px; }
  .ui-nsc__btn:has(svg) { padding: 8px 12px 8px 14px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-nsc, .ui-nsc__card, .ui-nsc__card > * { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-nsc {
  --ui-nsc-card: #1c1c1e;
  --ui-nsc-strong: #ffffff;
  --ui-nsc-ink: rgba(255, 255, 255, 0.9);
  --ui-nsc-text: rgba(255, 255, 255, 0.62);
  --ui-nsc-icon: rgba(255, 255, 255, 0.46);
  --ui-nsc-line: rgba(255, 255, 255, 0.08);
  --ui-nsc-wash: rgba(255, 255, 255, 0.04);
  --ui-nsc-fill: rgba(255, 255, 255, 0.08);
  --ui-nsc-art: rgba(255, 255, 255, 0.07);
  --ui-nsc-accent: #4d8dff;
  --ui-nsc-accent-bg: rgba(77, 141, 255, 0.1);
  --ui-nsc-focus: rgba(77, 141, 255, 0.5);
  --ui-nsc-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-nsc-shadow-hover: 0 0 0 0.5px rgba(255, 255, 255, 0.16), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
}
:where(.dark, [data-theme="dark"]) .ui-nsc .ui-nsc__btn { background: rgba(255, 255, 255, 0.04); }
`;var ag=j(ke()),be=j(pe());function ig({title:e="Tips",tips:t,onClose:a,closeLabel:i="Close",className:n}){let[l,u]=(0,ag.useState)(new Set),c=new Map,o=t.map(m=>{let g=c.get(m.id)??0;return c.set(m.id,g+1),{tip:m,key:g?`${m.id}#${g}`:m.id}}),s=o.filter(m=>l.has(m.key)).length;return(0,be.jsxs)(be.Fragment,{children:[(0,be.jsx)("style",{href:"ui-tips-panel-clean",precedence:"default",children:Ry}),(0,be.jsxs)("section",{className:["ui-tpc",n].filter(Boolean).join(" "),"aria-label":e,children:[(0,be.jsxs)("header",{className:"ui-tpc__head",children:[(0,be.jsx)("h3",{className:"ui-tpc__title",dir:"auto",children:e}),(0,be.jsxs)("span",{className:"ui-tpc__count","aria-live":"polite",children:[tg.format(s),"/",tg.format(t.length)," done"]})]}),(0,be.jsx)("div",{className:"ui-tpc__body",children:(0,be.jsx)("ul",{className:"ui-tpc__grid",children:o.map(({tip:m,key:g},f)=>{let h=l.has(g);return(0,be.jsxs)("li",{className:"ui-tpc__tip","data-done":h||void 0,style:{animationDelay:`${80+Math.min(f,12)*50}ms`},children:[(0,be.jsx)("p",{className:"ui-tpc__tip-title",dir:"auto",children:m.title}),(0,be.jsx)("p",{className:"ui-tpc__tip-text",dir:"auto",children:m.description}),h?(0,be.jsxs)("span",{className:"ui-tpc__done",role:"status",children:[(0,be.jsx)(ky,{}),m.doneLabel??"Done"]}):(0,be.jsx)("button",{type:"button",className:["ui-tpc__btn",m.primary&&"ui-tpc__btn--primary"].filter(Boolean).join(" "),onClick:()=>{u(x=>new Set(x).add(g)),m.onAction?.()},children:m.action})]},g)})})}),a&&(0,be.jsx)("footer",{className:"ui-tpc__foot",children:(0,be.jsx)("button",{type:"button",className:"ui-tpc__btn",onClick:a,children:i})})]})]})}var tg=new Intl.NumberFormat("en");var ky=()=>(0,be.jsxs)("svg",{viewBox:"0 0 16 16",width:"16",height:"16","aria-hidden":"true",children:[(0,be.jsx)("circle",{cx:"8",cy:"8",r:"6.5",fill:"currentColor"}),(0,be.jsx)("path",{d:"m5.6 8.1 1.7 1.7 3.2-3.4",fill:"none",stroke:"#fff",strokeWidth:"1.3",strokeLinecap:"round",strokeLinejoin:"round"})]}),Ry=`
/* Colors and motion as variables \u2013 override them on .ui-tpc */
.ui-tpc {
  --ui-tpc-card: #ffffff;
  --ui-tpc-strong: #000000;
  --ui-tpc-ink: rgba(0, 0, 0, 0.88);
  --ui-tpc-text: rgba(0, 0, 0, 0.61);
  --ui-tpc-muted: rgba(0, 0, 0, 0.45);
  --ui-tpc-line: rgba(0, 0, 0, 0.06);
  --ui-tpc-wash: rgba(0, 0, 0, 0.015);
  --ui-tpc-hover: rgba(0, 0, 0, 0.03);
  --ui-tpc-ok: #1a9a52;
  --ui-tpc-primary: rgba(0, 0, 0, 0.88);
  --ui-tpc-primary-hover: rgba(0, 0, 0, 0.8);
  --ui-tpc-on-primary: #fcfcfc;
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-tpc-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-tpc-shadow-hover: 0 0 0 0.5px rgba(0, 0, 0, 0.1), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 3px 0 rgba(0, 0, 0, 0.07);
  --ui-tpc-focus: rgba(0, 96, 226, 0.35);
  /* Height of the tip list before it scrolls */
  --ui-tpc-max-height: 420px;
  --ui-tpc-ease: cubic-bezier(0.22, 1, 0.36, 1);
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 760px;
  /* One white card \u2013 the edge is a shadow, not a border */
  border-radius: 10px;
  background: var(--ui-tpc-card);
  box-shadow: var(--ui-tpc-shadow);
  font-family: "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  color: var(--ui-tpc-ink);
  text-align: left;
  -webkit-font-smoothing: antialiased;
}
.ui-tpc *, .ui-tpc *::before, .ui-tpc *::after { box-sizing: border-box; }
:where(.ui-tpc) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.ui-tpc button:focus-visible { outline: 2px solid var(--ui-tpc-focus); outline-offset: 1px; }
:where(.ui-tpc) svg { display: block; flex: none; }

/* ----- Head ----- */
.ui-tpc__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px;
  border-bottom: 0.5px solid var(--ui-tpc-line);
}
.ui-tpc__title {
  min-width: 0;
  margin: 0;
  overflow-wrap: anywhere;
  font-size: 15px;
  font-weight: 500;
  line-height: 24px;
  color: var(--ui-tpc-strong);
}
.ui-tpc__count {
  flex: none;
  font-size: 12px;
  line-height: 16px;
  font-variant-numeric: tabular-nums;
  color: var(--ui-tpc-muted);
  white-space: nowrap;
}

/* ----- The tip list: the only part that scrolls ----- */
.ui-tpc__body {
  container-type: inline-size;
  max-height: var(--ui-tpc-max-height);
  overflow-y: auto;
  scrollbar-width: thin;
}
.ui-tpc__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
  margin: 0;
  padding: 12px;
  list-style: none;
}
@container (max-width: 560px) { .ui-tpc__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@container (max-width: 380px) { .ui-tpc__grid { grid-template-columns: minmax(0, 1fr); } }

/* Each tip is a quiet tile: a hairline drawn as an inset shadow */
.ui-tpc__tip {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 12px;
  border-radius: 8px;
  box-shadow: inset 0 0 0 0.5px var(--ui-tpc-line);
  animation: ui-tpc-in 480ms var(--ui-tpc-ease) both;
  transition: background-color 260ms ease;
}
.ui-tpc__tip[data-done] { background: var(--ui-tpc-wash); }
/* Tips are shrink-to-fit flex items \u2013 max-width keeps long words and URLs inside the tile */
.ui-tpc__tip-title {
  max-width: 100%;
  margin: 0;
  overflow-wrap: anywhere;
  text-align: start;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: var(--ui-tpc-strong);
}
.ui-tpc__tip-text {
  flex: 1;
  max-width: 100%;
  overflow-wrap: anywhere;
  white-space: pre-line;
  text-align: start;
  margin: 2px 0 12px;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-tpc-text);
}
.ui-tpc__kbd {
  display: inline-grid;
  place-items: center;
  min-width: 20px;
  height: 18px;
  padding: 0 5px;
  border-radius: 5px;
  background: var(--ui-tpc-card);
  box-shadow: var(--ui-tpc-shadow);
  font-family: inherit;
  font-size: 11px;
  font-weight: 500;
  line-height: 1;
  color: var(--ui-tpc-ink);
  vertical-align: 1px;
}

/* Secondary: white with the card shadow */
/* A long label wraps inside the tile instead of leaving it; one line stays 28px */
.ui-tpc__btn {
  display: inline-flex;
  align-items: center;
  max-width: 100%;
  min-height: 28px;
  padding: 4px 10px;
  border-radius: 6px;
  background: var(--ui-tpc-card);
  box-shadow: var(--ui-tpc-shadow);
  font-size: 13px !important;
  font-weight: 500;
  line-height: 20px;
  color: var(--ui-tpc-strong);
  text-align: start;
  overflow-wrap: anywhere;
  transition: box-shadow 140ms ease, background-color 140ms ease, transform 160ms var(--ui-tpc-ease);
}
.ui-tpc__btn:hover { box-shadow: var(--ui-tpc-shadow-hover); }
.ui-tpc__btn:active { transform: scale(0.98); }
/* Primary: the dark chip */
.ui-tpc__btn--primary {
  background: var(--ui-tpc-primary);
  box-shadow: none;
  color: var(--ui-tpc-on-primary);
}
.ui-tpc__btn--primary:hover { background: var(--ui-tpc-primary-hover); box-shadow: none; }

.ui-tpc__done {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: 100%;
  min-height: 28px;
  overflow-wrap: anywhere;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: var(--ui-tpc-ok);
  animation: ui-tpc-pop 360ms var(--ui-tpc-ease);
}

/* ----- The last row inside the card ----- */
.ui-tpc__foot {
  display: flex;
  justify-content: flex-end;
  padding: 8px;
  border-top: 0.5px solid var(--ui-tpc-line);
}

@keyframes ui-tpc-in {
  from { opacity: 0; transform: translateY(4px); }
}
@keyframes ui-tpc-pop {
  from { opacity: 0; transform: scale(0.94); }
}

@media (pointer: coarse) {
  .ui-tpc__btn, .ui-tpc__done { min-height: 34px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-tpc__tip, .ui-tpc__done { animation: none; }
  .ui-tpc__tip, .ui-tpc__btn { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tpc {
  --ui-tpc-card: #1c1c1e;
  --ui-tpc-strong: #ffffff;
  --ui-tpc-ink: rgba(255, 255, 255, 0.9);
  --ui-tpc-text: rgba(255, 255, 255, 0.62);
  --ui-tpc-muted: rgba(255, 255, 255, 0.46);
  --ui-tpc-line: rgba(255, 255, 255, 0.08);
  --ui-tpc-wash: rgba(255, 255, 255, 0.03);
  --ui-tpc-hover: rgba(255, 255, 255, 0.04);
  --ui-tpc-ok: #5fd394;
  --ui-tpc-primary: rgba(255, 255, 255, 0.9);
  --ui-tpc-primary-hover: rgba(255, 255, 255, 0.8);
  --ui-tpc-on-primary: #1c1c1e;
  --ui-tpc-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tpc-shadow-hover: 0 0 0 0.5px rgba(255, 255, 255, 0.16), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tpc-focus: rgba(77, 141, 255, 0.5);
  color-scheme: dark;
}
:where(.dark, [data-theme="dark"]) .ui-tpc__btn:not(.ui-tpc__btn--primary) { background: #232326; }
`;var Ca=j(ke()),P=j(pe()),ng=[{title:"Triggered by events",hint:"Webhooks",icon:"bolt"},{title:"Grounded in your data",hint:"Context",icon:"database"},{title:"Connected to your apps",hint:"APIs",icon:"plug"},{title:"Works with any model",hint:"Routing",icon:"spark"},{title:"Traced at every step",hint:"Logs",icon:"pulse"}],Qt=104,Uy=26,lg=34,Hy=24,ug=9,By=168,Vy=109;function cg({items:e=ng,defaultIndex:t=0,interval:a=2600,onChange:i,className:n}){let l="ui-lyr"+(0,Ca.useId)().replace(/[^a-zA-Z0-9_-]/g,""),u=(e.length?e:ng).slice(0,5),[c,o]=(0,Ca.useState)(Math.min(t,u.length-1)),[s,m]=(0,Ca.useState)(!1),g=(0,Ca.useRef)(!1);(0,Ca.useEffect)(()=>{if(s||g.current||u.length<2||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let S=window.setInterval(()=>o(N=>(N+1)%u.length),a);return()=>window.clearInterval(S)},[s,a,u.length]);let f=S=>{g.current=!0,o(S),i?.(S)},h=u.length-1,x=S=>Vy+S*Uy-(S<c?lg+Hy:S===c&&c<h?lg:0);return(0,P.jsxs)("div",{className:["ui-lyr",n].filter(Boolean).join(" "),onMouseEnter:()=>m(!0),onMouseLeave:()=>m(!1),onFocus:()=>m(!0),onBlur:()=>m(!1),children:[(0,P.jsx)("style",{href:"ui-layer-stack",precedence:"default",children:qy}),(0,P.jsxs)("svg",{className:"ui-lyr-stack",viewBox:"0 0 600 400","aria-hidden":"true",children:[(0,P.jsx)("defs",{children:(0,P.jsx)("filter",{id:`${l}-glow`,x:"-60%",y:"-120%",width:"220%",height:"340%",children:(0,P.jsx)("feGaussianBlur",{stdDeviation:"14"})})}),u.map((S,N)=>(0,P.jsxs)("g",{className:"ui-lyr-layer","data-active":N===c?"":void 0,"data-above":N<c?"":void 0,style:{transform:`translate(${By}px, ${x(N)}px)`},children:[(0,P.jsx)("ellipse",{className:"ui-lyr-glow",cx:0,cy:Qt/2+ug+18,rx:70,ry:24,filter:`url(#${l}-glow)`}),(0,P.jsxs)("g",{transform:`translate(0 ${ug}) matrix(1 0.5 -1 0.5 0 0)`,children:[(0,P.jsx)("rect",{className:"ui-lyr-side",width:Qt,height:Qt,rx:9}),(0,P.jsx)("rect",{className:"ui-lyr-side-on",width:Qt,height:Qt,rx:9})]}),(0,P.jsxs)("g",{transform:"matrix(1 0.5 -1 0.5 0 0)",children:[(0,P.jsx)("rect",{className:"ui-lyr-face",width:Qt,height:Qt,rx:9}),(0,P.jsx)("rect",{className:"ui-lyr-face-on",width:Qt,height:Qt,rx:9}),(0,P.jsx)("g",{className:"ui-lyr-icon",transform:`translate(${Qt/2-18} ${Qt/2-18}) scale(1.5)`,children:Ly[S.icon??"bolt"]})]})]},N)).reverse()]}),(0,P.jsxs)("div",{className:"ui-lyr-menu",role:"tablist","aria-label":"Layers","aria-orientation":"vertical",children:[(0,P.jsx)("span",{className:"ui-lyr-pill","aria-hidden":"true",style:{transform:`translateY(calc(${c} * var(--ui-lyr-row)))`}}),u.map((S,N)=>(0,P.jsxs)("button",{type:"button",role:"tab","aria-selected":N===c,tabIndex:N===c?0:-1,className:"ui-lyr-row",onClick:()=>f(N),onKeyDown:d=>{let r=d.key==="ArrowDown"?N+1:d.key==="ArrowUp"?N-1:null;if(r===null)return;d.preventDefault();let p=(r+u.length)%u.length;f(p),d.currentTarget.parentElement?.children[p+1]?.focus()},children:[(0,P.jsx)("span",{className:"ui-lyr-title",children:S.title}),S.hint&&(0,P.jsx)("span",{className:"ui-lyr-hint",children:S.hint})]},N))]})]})}var Ly={bolt:(0,P.jsx)("path",{d:"M13 3 5 13.5h6L10 21l8-10.5h-6L13 3Z"}),database:(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)("ellipse",{cx:"12",cy:"6",rx:"7",ry:"3"}),(0,P.jsx)("path",{d:"M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"})]}),plug:(0,P.jsx)("path",{d:"M9 3v5M15 3v5M6.5 8h11v3a5.5 5.5 0 0 1-11 0V8ZM12 16.5V21"}),spark:(0,P.jsx)("path",{d:"M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7ZM18.5 15.5c.2 1.5.8 2.1 2.3 2.3-1.5.2-2.1.8-2.3 2.3-.2-1.5-.8-2.1-2.3-2.3 1.5-.2 2.1-.8 2.3-2.3Z"}),pulse:(0,P.jsx)("path",{d:"M3 12h4l2.5-6 5 12 2.5-6h4"})},qy=`
.ui-lyr {
  /* 1 unit of the 600 \xD7 400 layout grid */
  --u: calc(100cqw / 600);
  --ui-lyr-row: calc(52 * var(--u));
  /* The accent blue used across the library */
  --ui-lyr-accent: #2f6bff;
  --ui-lyr-accent-deep: #2557d9;
  --ui-lyr-tint: #e9f0ff;
  --ui-lyr-glow: rgba(47, 107, 255, 0.28);
  --ui-lyr-face: rgba(255, 255, 255, 0.6);
  --ui-lyr-edge: rgba(10, 10, 10, 0.11);
  --ui-lyr-side: #ececef;
  --ui-lyr-face-above: rgba(255, 255, 255, 0.3);
  --ui-lyr-side-above: rgba(236, 236, 239, 0.55);
  --ui-lyr-panel: #f5f5f5;
  --ui-lyr-pill: #ffffff;
  --ui-lyr-pill-ring: #e5e5e5;
  --ui-lyr-text: #171717;
  --ui-lyr-muted: #8f8f8f;
  --ui-lyr-ease: cubic-bezier(0.65, 0, 0.25, 1);
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 2;
  container-type: inline-size;
  font-family: "Inter", ui-sans-serif, system-ui, -apple-system, sans-serif;
  -webkit-font-smoothing: antialiased;
}
.ui-lyr *, .ui-lyr *::before, .ui-lyr *::after { box-sizing: border-box; }

/* ---------- Stack ---------- */

.ui-lyr-stack { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.ui-lyr-layer { transition: transform 560ms var(--ui-lyr-ease); }
.ui-lyr-glow {
  fill: var(--ui-lyr-glow);
  opacity: 0;
  transition: opacity 420ms ease;
}
.ui-lyr-layer[data-active] .ui-lyr-glow { opacity: 1; }
.ui-lyr-side-on {
  fill: var(--ui-lyr-accent-deep);
  opacity: 0;
  transition: opacity 360ms ease;
}
.ui-lyr-side {
  fill: var(--ui-lyr-side);
  stroke: var(--ui-lyr-edge);
  stroke-width: 1;
  vector-effect: non-scaling-stroke;
  transition: fill 360ms ease, stroke 360ms ease;
}
.ui-lyr-face {
  fill: var(--ui-lyr-face);
  stroke: var(--ui-lyr-edge);
  stroke-width: 1;
  vector-effect: non-scaling-stroke;
  transition: fill 360ms ease, stroke 360ms ease;
}
.ui-lyr-face-on {
  fill: var(--ui-lyr-tint);
  stroke: var(--ui-lyr-accent);
  opacity: 0;
  stroke-width: 1.6;
  vector-effect: non-scaling-stroke;
  transition: opacity 360ms ease;
}
.ui-lyr-icon {
  fill: none;
  stroke: var(--ui-lyr-accent);
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
  opacity: 0;
  transition: opacity 300ms ease;
}
/* Layers above the chosen one turn more glassy, so its color shows through */
.ui-lyr-layer[data-above] .ui-lyr-face { fill: var(--ui-lyr-face-above); }
.ui-lyr-layer[data-above] .ui-lyr-side { fill: var(--ui-lyr-side-above); }
.ui-lyr-layer[data-active] .ui-lyr-side-on { opacity: 1; }
.ui-lyr-layer[data-active] .ui-lyr-face-on { opacity: 1; }
.ui-lyr-layer[data-active] .ui-lyr-icon { opacity: 1; transition-delay: 120ms; }

/* ---------- Menu ---------- */

.ui-lyr-menu {
  position: absolute;
  left: calc(326 * var(--u));
  top: 50%;
  width: calc(248 * var(--u));
  padding: calc(8 * var(--u));
  transform: translateY(-50%);
  border-radius: calc(18 * var(--u));
  background: var(--ui-lyr-panel);
}
/* White card that glides behind the chosen row */
.ui-lyr-pill {
  position: absolute;
  left: calc(8 * var(--u));
  right: calc(8 * var(--u));
  top: calc(8 * var(--u));
  height: var(--ui-lyr-row);
  border-radius: calc(12 * var(--u));
  background: var(--ui-lyr-pill);
  box-shadow: 0 0 0 1px var(--ui-lyr-pill-ring), 0 1px 2px rgba(0, 0, 0, 0.05);
  transition: transform 460ms var(--ui-lyr-ease);
}
.ui-lyr-row {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: calc(10 * var(--u));
  width: 100%;
  height: var(--ui-lyr-row);
  margin: 0;
  padding: 0 calc(14 * var(--u));
  border: 0;
  border-radius: calc(12 * var(--u));
  background: transparent;
  font: inherit;
  text-align: left;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.ui-lyr-row:focus-visible { outline: 2px solid var(--ui-lyr-accent); outline-offset: -2px; }
.ui-lyr-title {
  flex: 0 1 auto;
  min-width: 0;
  overflow: hidden;
  font-size: calc(14 * var(--u));
  font-weight: 500;
  line-height: 1.3;
  letter-spacing: -0.01em;
  white-space: nowrap;
  text-overflow: ellipsis;
  color: var(--ui-lyr-text);
  transition: color 300ms ease;
}
.ui-lyr-hint {
  /* The title comes first \u2013 the hint gives way and ends in \u2026 */
  flex: 0 10000 auto;
  min-width: 0;
  max-width: 45%;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  font-size: calc(12 * var(--u));
  line-height: 1.3;
  color: var(--ui-lyr-muted);
}
.ui-lyr-row[aria-selected="true"] .ui-lyr-title { color: var(--ui-lyr-accent); }

@media (prefers-reduced-motion: reduce) {
  .ui-lyr-layer, .ui-lyr-glow, .ui-lyr-pill { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-lyr {
  --ui-lyr-accent: #6b95ff;
  --ui-lyr-accent-deep: #2f6bff;
  --ui-lyr-tint: #1f2c4d;
  --ui-lyr-glow: rgba(47, 107, 255, 0.3);
  --ui-lyr-face: rgba(255, 255, 255, 0.04);
  --ui-lyr-edge: rgba(255, 255, 255, 0.13);
  --ui-lyr-side: #26262a;
  --ui-lyr-face-above: rgba(255, 255, 255, 0.025);
  --ui-lyr-side-above: rgba(38, 38, 42, 0.5);
  --ui-lyr-panel: #161618;
  --ui-lyr-pill: #232326;
  --ui-lyr-pill-ring: rgba(255, 255, 255, 0.08);
  --ui-lyr-text: #ededed;
  --ui-lyr-muted: #8f8f8f;
}
`;var O=j(pe());function ra({body:e,title:t}){let[a,i]=(0,it.useState)(0);return(0,O.jsx)("main",{className:"affectui-shell",style:{height:"100%",width:"100%",overflow:"auto",padding:12,boxSizing:"border-box",fontFamily:"Inter, sans-serif",fontSize:13},children:(0,O.jsxs)("div",{className:"daily-stage",style:{width:"100%",maxWidth:520,margin:"0 auto",display:"block",padding:0,overflow:"visible",boxSizing:"border-box"},children:[(0,O.jsx)("div",{style:{display:"flex",justifyContent:"flex-end",marginBottom:10},children:(0,O.jsx)("button",{type:"button",onClick:()=>i(n=>n+1),children:"Reset sample"})}),(0,O.jsx)(e,{},a),(0,O.jsxs)("p",{className:"daily-note",style:{margin:"12px 0 0",fontSize:10,lineHeight:1.4},children:[t," \xB7 Local sample data only"]})]})})}function Ma({children:e}){return(0,O.jsx)("p",{className:"affectui-result",role:"status",style:{margin:"10px 0 0",fontSize:11,lineHeight:1.5},children:e})}function Yy(){let[e,t]=(0,it.useState)("No local decision yet");return(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(Uh,{...Ut["decision-inbox"],onDecide:(a,i)=>t(`${a.id}: ${i}`)}),(0,O.jsx)(Ma,{children:e})]})}function Gy(){return(0,O.jsx)(ra,{body:Yy,title:"Confirm-and-fold Decision Queue"})}function jy(){let[e,t]=(0,it.useState)("No email is sent by this preview"),a=[{id:"friendly",label:"Friendly",body:i=>`Hi ${i.name}, please review the local design notes.`},{id:"short",label:"Short",body:i=>`${i.name}: local notes are ready.`}];return(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(Bh,{...Ut["email-draft"],tones:a,onSend:i=>t(`Simulated send: ${i.to.email}`),onDiscard:()=>t("Local draft discarded")}),(0,O.jsx)(Ma,{children:e})]})}function Qy(){return(0,O.jsx)(ra,{body:jy,title:"Editable Email Draft and Undo Receipt"})}function Xy(){let[e,t]=(0,it.useState)("No recommendation accepted");return(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(Vh,{...Ut["smart-recommendation"],onAccept:a=>t(`Accepted: ${a.id}`),onUndo:()=>t("Local acceptance undone")}),(0,O.jsx)(Ma,{children:e})]})}function Zy(){return(0,O.jsx)(ra,{body:Xy,title:"Signal-ranked Recommendation and Undo"})}function Ky(){let e=Ut["comment-thread"],[t]=(0,it.useState)(()=>[{id:"review-request",author:{name:e.currentUserName},createdAt:Date.now(),text:"Please review this local sample."},{id:"review-result",author:{name:e.assistantName,assistant:!0},createdAt:Date.now(),text:"The sample is ready.",status:"Two local checks completed",details:["Checked readable content","Checked local sample states"]}]);return(0,O.jsx)(Yh,{title:e.title,currentUser:{name:e.currentUserName},assistant:{name:e.assistantName,assistant:!0},messages:t,onReply:a=>({id:`reply-${Date.now()}`,author:{name:e.assistantName,assistant:!0},createdAt:Date.now(),text:`Local reply: ${a}`,status:"Local reply prepared",details:["No network request was made"]})})}function Jy(){return(0,O.jsx)(ra,{body:Ky,title:"Reply Thread with Expandable Details"})}function $y(){let[e,t]=(0,it.useState)("error");return(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(Xh,{...Ut["tool-call-card"],className:"w-full",status:e,error:e==="error"?Ut["tool-call-card"].error:void 0,result:e==="success"?{checked:!0,sample:"motion-preview",layout:{width:390,overflow:!1},notes:["Local result","No external tool was called","Inspect the full JSON block"]}:void 0,onRetry:()=>t("success")}),(0,O.jsx)(Ma,{children:e==="success"?"Local retry completed":"Local retry available"})]})}function Fy(){return(0,O.jsx)(ra,{body:$y,title:"Tool Arguments, Results and Retry"})}function Wy(){let[e,t]=(0,it.useState)(["A short local answer.","A revised local answer with more detail."]),[a,i]=(0,it.useState)(0),[n,l]=(0,it.useState)(!1),[u,c]=(0,it.useState)("No feedback recorded");return(0,O.jsxs)("div",{"data-ui-message":!0,style:{background:"#fff",border:"1px solid #e4e4e7",borderRadius:10,padding:12},children:[(0,O.jsx)(Kh,{version:a,children:(0,O.jsx)("p",{className:"affectui-message-text",style:{margin:"0 0 12px",lineHeight:1.6},children:e[a]})}),(0,O.jsx)(Jh,{...Ut["message-actions"],text:e[a],versions:e,version:a,onVersionChange:i,onRegenerate:()=>{let o=[...e,`Local generated version ${e.length+1}.`];t(o),i(o.length-1)},onFeedback:(o,s)=>c(s?`${o}: ${s}`:o??"Feedback removed"),speaking:n,onSpeak:l}),(0,O.jsxs)(Ma,{children:[u," \xB7 Playback preview ",n?"on":"off"," (silent)"]})]})}function Iy(){return(0,O.jsx)(ra,{body:Wy,title:"Message Versions and Feedback Reasons"})}function Py(){let[e,t]=(0,it.useState)({});return(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(Wh,{...Ut["filter-menu"],onChange:t}),(0,O.jsxs)(Ma,{children:["Selected filters: ",JSON.stringify(e)]})]})}function ex(){return(0,O.jsx)(ra,{body:Py,title:"Keyboard Filter Groups and Overflow Chips"})}function tx(){let[e,t]=(0,it.useState)(0);return(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(eg,{...Ut["notification-stack"],onDismiss:()=>t(a=>a+1)}),(0,O.jsxs)(Ma,{children:["Dismissed notices: ",e]})]})}function ax(){return(0,O.jsx)(ra,{body:tx,title:"Dismissible Depth-stack Notices"})}function ix(){let[e,t]=(0,it.useState)(!1);return e?(0,O.jsx)(Ma,{children:"Local tips closed"}):(0,O.jsx)(ig,{...Ut["tips-panel"],onClose:()=>t(!0)})}function nx(){return(0,O.jsx)(ra,{body:ix,title:"Actionable Tip Grid and Completion Count"})}function lx(){let[e,t]=(0,it.useState)(0);return(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)("style",{children:".affectui-layers .ui-lyr-title{font-size:clamp(11px,calc(14 * var(--u)),14px)}.affectui-layers .ui-lyr-hint{font-size:clamp(9px,calc(12 * var(--u)),12px)}"}),(0,O.jsx)(cg,{...Ut["layer-stack"],className:"affectui-layers",onChange:t}),(0,O.jsxs)(Ma,{children:["Selected layer: ",e+1]})]})}function ux(){return(0,O.jsx)(ra,{body:lx,title:"Selectable Exploded Capability Layers"})}Oh({"decision-inbox":Gy,"email-draft":Qy,"smart-recommendation":Zy,"comment-thread":Jy,"tool-call-card":Fy,"message-actions":Iy,"filter-menu":ex,"notification-stack":ax,"tips-panel":nx,"layer-stack":ux});})();
/*! For license information please see affectui.js.LEGAL.txt */
