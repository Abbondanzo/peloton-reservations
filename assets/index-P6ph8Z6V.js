
!function(){try{var e="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[n]="b85e5492-861d-5979-9f30-9e4b322bb257")}catch(e){}}();
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&i(u)}).observe(document,{childList:!0,subtree:!0});function n(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function i(o){if(o.ep)return;o.ep=!0;const l=n(o);fetch(o.href,l)}})();function aO(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var _g={exports:{}},tc={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var i1;function lO(){if(i1)return tc;i1=1;var e=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function n(i,o,l){var u=null;if(l!==void 0&&(u=""+l),o.key!==void 0&&(u=""+o.key),"key"in o){l={};for(var f in o)f!=="key"&&(l[f]=o[f])}else l=o;return o=l.ref,{$$typeof:e,type:i,key:u,ref:o!==void 0?o:null,props:l}}return tc.Fragment=t,tc.jsx=n,tc.jsxs=n,tc}var s1;function cO(){return s1||(s1=1,_g.exports=lO()),_g.exports}var g=cO(),bg={exports:{}},je={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var o1;function uO(){if(o1)return je;o1=1;var e=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),i=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.consumer"),u=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),y=Symbol.for("react.lazy"),_=Symbol.iterator;function v(O){return O===null||typeof O!="object"?null:(O=_&&O[_]||O["@@iterator"],typeof O=="function"?O:null)}var b={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},x=Object.assign,D={};function R(O,K,le){this.props=O,this.context=K,this.refs=D,this.updater=le||b}R.prototype.isReactComponent={},R.prototype.setState=function(O,K){if(typeof O!="object"&&typeof O!="function"&&O!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,O,K,"setState")},R.prototype.forceUpdate=function(O){this.updater.enqueueForceUpdate(this,O,"forceUpdate")};function k(){}k.prototype=R.prototype;function M(O,K,le){this.props=O,this.context=K,this.refs=D,this.updater=le||b}var T=M.prototype=new k;T.constructor=M,x(T,R.prototype),T.isPureReactComponent=!0;var I=Array.isArray,N={H:null,A:null,T:null,S:null,V:null},A=Object.prototype.hasOwnProperty;function L(O,K,le,ie,de,me){return le=me.ref,{$$typeof:e,type:O,key:K,ref:le!==void 0?le:null,props:me}}function U(O,K){return L(O.type,K,void 0,void 0,void 0,O.props)}function H(O){return typeof O=="object"&&O!==null&&O.$$typeof===e}function F(O){var K={"=":"=0",":":"=2"};return"$"+O.replace(/[=:]/g,function(le){return K[le]})}var z=/\/+/g;function G(O,K){return typeof O=="object"&&O!==null&&O.key!=null?F(""+O.key):K.toString(36)}function V(){}function te(O){switch(O.status){case"fulfilled":return O.value;case"rejected":throw O.reason;default:switch(typeof O.status=="string"?O.then(V,V):(O.status="pending",O.then(function(K){O.status==="pending"&&(O.status="fulfilled",O.value=K)},function(K){O.status==="pending"&&(O.status="rejected",O.reason=K)})),O.status){case"fulfilled":return O.value;case"rejected":throw O.reason}}throw O}function ue(O,K,le,ie,de){var me=typeof O;(me==="undefined"||me==="boolean")&&(O=null);var pe=!1;if(O===null)pe=!0;else switch(me){case"bigint":case"string":case"number":pe=!0;break;case"object":switch(O.$$typeof){case e:case t:pe=!0;break;case y:return pe=O._init,ue(pe(O._payload),K,le,ie,de)}}if(pe)return de=de(O),pe=ie===""?"."+G(O,0):ie,I(de)?(le="",pe!=null&&(le=pe.replace(z,"$&/")+"/"),ue(de,K,le,"",function(De){return De})):de!=null&&(H(de)&&(de=U(de,le+(de.key==null||O&&O.key===de.key?"":(""+de.key).replace(z,"$&/")+"/")+pe)),K.push(de)),1;pe=0;var Ae=ie===""?".":ie+":";if(I(O))for(var be=0;be<O.length;be++)ie=O[be],me=Ae+G(ie,be),pe+=ue(ie,K,le,me,de);else if(be=v(O),typeof be=="function")for(O=be.call(O),be=0;!(ie=O.next()).done;)ie=ie.value,me=Ae+G(ie,be++),pe+=ue(ie,K,le,me,de);else if(me==="object"){if(typeof O.then=="function")return ue(te(O),K,le,ie,de);throw K=String(O),Error("Objects are not valid as a React child (found: "+(K==="[object Object]"?"object with keys {"+Object.keys(O).join(", ")+"}":K)+"). If you meant to render a collection of children, use an array instead.")}return pe}function P(O,K,le){if(O==null)return O;var ie=[],de=0;return ue(O,ie,"","",function(me){return K.call(le,me,de++)}),ie}function X(O){if(O._status===-1){var K=O._result;K=K(),K.then(function(le){(O._status===0||O._status===-1)&&(O._status=1,O._result=le)},function(le){(O._status===0||O._status===-1)&&(O._status=2,O._result=le)}),O._status===-1&&(O._status=0,O._result=K)}if(O._status===1)return O._result.default;throw O._result}var ne=typeof reportError=="function"?reportError:function(O){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var K=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof O=="object"&&O!==null&&typeof O.message=="string"?String(O.message):String(O),error:O});if(!window.dispatchEvent(K))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",O);return}console.error(O)};function ae(){}return je.Children={map:P,forEach:function(O,K,le){P(O,function(){K.apply(this,arguments)},le)},count:function(O){var K=0;return P(O,function(){K++}),K},toArray:function(O){return P(O,function(K){return K})||[]},only:function(O){if(!H(O))throw Error("React.Children.only expected to receive a single React element child.");return O}},je.Component=R,je.Fragment=n,je.Profiler=o,je.PureComponent=M,je.StrictMode=i,je.Suspense=p,je.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=N,je.__COMPILER_RUNTIME={__proto__:null,c:function(O){return N.H.useMemoCache(O)}},je.cache=function(O){return function(){return O.apply(null,arguments)}},je.cloneElement=function(O,K,le){if(O==null)throw Error("The argument must be a React element, but you passed "+O+".");var ie=x({},O.props),de=O.key,me=void 0;if(K!=null)for(pe in K.ref!==void 0&&(me=void 0),K.key!==void 0&&(de=""+K.key),K)!A.call(K,pe)||pe==="key"||pe==="__self"||pe==="__source"||pe==="ref"&&K.ref===void 0||(ie[pe]=K[pe]);var pe=arguments.length-2;if(pe===1)ie.children=le;else if(1<pe){for(var Ae=Array(pe),be=0;be<pe;be++)Ae[be]=arguments[be+2];ie.children=Ae}return L(O.type,de,void 0,void 0,me,ie)},je.createContext=function(O){return O={$$typeof:u,_currentValue:O,_currentValue2:O,_threadCount:0,Provider:null,Consumer:null},O.Provider=O,O.Consumer={$$typeof:l,_context:O},O},je.createElement=function(O,K,le){var ie,de={},me=null;if(K!=null)for(ie in K.key!==void 0&&(me=""+K.key),K)A.call(K,ie)&&ie!=="key"&&ie!=="__self"&&ie!=="__source"&&(de[ie]=K[ie]);var pe=arguments.length-2;if(pe===1)de.children=le;else if(1<pe){for(var Ae=Array(pe),be=0;be<pe;be++)Ae[be]=arguments[be+2];de.children=Ae}if(O&&O.defaultProps)for(ie in pe=O.defaultProps,pe)de[ie]===void 0&&(de[ie]=pe[ie]);return L(O,me,void 0,void 0,null,de)},je.createRef=function(){return{current:null}},je.forwardRef=function(O){return{$$typeof:f,render:O}},je.isValidElement=H,je.lazy=function(O){return{$$typeof:y,_payload:{_status:-1,_result:O},_init:X}},je.memo=function(O,K){return{$$typeof:h,type:O,compare:K===void 0?null:K}},je.startTransition=function(O){var K=N.T,le={};N.T=le;try{var ie=O(),de=N.S;de!==null&&de(le,ie),typeof ie=="object"&&ie!==null&&typeof ie.then=="function"&&ie.then(ae,ne)}catch(me){ne(me)}finally{N.T=K}},je.unstable_useCacheRefresh=function(){return N.H.useCacheRefresh()},je.use=function(O){return N.H.use(O)},je.useActionState=function(O,K,le){return N.H.useActionState(O,K,le)},je.useCallback=function(O,K){return N.H.useCallback(O,K)},je.useContext=function(O){return N.H.useContext(O)},je.useDebugValue=function(){},je.useDeferredValue=function(O,K){return N.H.useDeferredValue(O,K)},je.useEffect=function(O,K,le){var ie=N.H;if(typeof le=="function")throw Error("useEffect CRUD overload is not enabled in this build of React.");return ie.useEffect(O,K)},je.useId=function(){return N.H.useId()},je.useImperativeHandle=function(O,K,le){return N.H.useImperativeHandle(O,K,le)},je.useInsertionEffect=function(O,K){return N.H.useInsertionEffect(O,K)},je.useLayoutEffect=function(O,K){return N.H.useLayoutEffect(O,K)},je.useMemo=function(O,K){return N.H.useMemo(O,K)},je.useOptimistic=function(O,K){return N.H.useOptimistic(O,K)},je.useReducer=function(O,K,le){return N.H.useReducer(O,K,le)},je.useRef=function(O){return N.H.useRef(O)},je.useState=function(O){return N.H.useState(O)},je.useSyncExternalStore=function(O,K,le){return N.H.useSyncExternalStore(O,K,le)},je.useTransition=function(){return N.H.useTransition()},je.version="19.1.1",je}var a1;function Ih(){return a1||(a1=1,bg.exports=uO()),bg.exports}var C=Ih();const dr=aO(C);var Sg={exports:{}},nc={},xg={exports:{}},wg={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var l1;function dO(){return l1||(l1=1,(function(e){function t(P,X){var ne=P.length;P.push(X);e:for(;0<ne;){var ae=ne-1>>>1,O=P[ae];if(0<o(O,X))P[ae]=X,P[ne]=O,ne=ae;else break e}}function n(P){return P.length===0?null:P[0]}function i(P){if(P.length===0)return null;var X=P[0],ne=P.pop();if(ne!==X){P[0]=ne;e:for(var ae=0,O=P.length,K=O>>>1;ae<K;){var le=2*(ae+1)-1,ie=P[le],de=le+1,me=P[de];if(0>o(ie,ne))de<O&&0>o(me,ie)?(P[ae]=me,P[de]=ne,ae=de):(P[ae]=ie,P[le]=ne,ae=le);else if(de<O&&0>o(me,ne))P[ae]=me,P[de]=ne,ae=de;else break e}}return X}function o(P,X){var ne=P.sortIndex-X.sortIndex;return ne!==0?ne:P.id-X.id}if(e.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var l=performance;e.unstable_now=function(){return l.now()}}else{var u=Date,f=u.now();e.unstable_now=function(){return u.now()-f}}var p=[],h=[],y=1,_=null,v=3,b=!1,x=!1,D=!1,R=!1,k=typeof setTimeout=="function"?setTimeout:null,M=typeof clearTimeout=="function"?clearTimeout:null,T=typeof setImmediate<"u"?setImmediate:null;function I(P){for(var X=n(h);X!==null;){if(X.callback===null)i(h);else if(X.startTime<=P)i(h),X.sortIndex=X.expirationTime,t(p,X);else break;X=n(h)}}function N(P){if(D=!1,I(P),!x)if(n(p)!==null)x=!0,A||(A=!0,G());else{var X=n(h);X!==null&&ue(N,X.startTime-P)}}var A=!1,L=-1,U=5,H=-1;function F(){return R?!0:!(e.unstable_now()-H<U)}function z(){if(R=!1,A){var P=e.unstable_now();H=P;var X=!0;try{e:{x=!1,D&&(D=!1,M(L),L=-1),b=!0;var ne=v;try{t:{for(I(P),_=n(p);_!==null&&!(_.expirationTime>P&&F());){var ae=_.callback;if(typeof ae=="function"){_.callback=null,v=_.priorityLevel;var O=ae(_.expirationTime<=P);if(P=e.unstable_now(),typeof O=="function"){_.callback=O,I(P),X=!0;break t}_===n(p)&&i(p),I(P)}else i(p);_=n(p)}if(_!==null)X=!0;else{var K=n(h);K!==null&&ue(N,K.startTime-P),X=!1}}break e}finally{_=null,v=ne,b=!1}X=void 0}}finally{X?G():A=!1}}}var G;if(typeof T=="function")G=function(){T(z)};else if(typeof MessageChannel<"u"){var V=new MessageChannel,te=V.port2;V.port1.onmessage=z,G=function(){te.postMessage(null)}}else G=function(){k(z,0)};function ue(P,X){L=k(function(){P(e.unstable_now())},X)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(P){P.callback=null},e.unstable_forceFrameRate=function(P){0>P||125<P?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):U=0<P?Math.floor(1e3/P):5},e.unstable_getCurrentPriorityLevel=function(){return v},e.unstable_next=function(P){switch(v){case 1:case 2:case 3:var X=3;break;default:X=v}var ne=v;v=X;try{return P()}finally{v=ne}},e.unstable_requestPaint=function(){R=!0},e.unstable_runWithPriority=function(P,X){switch(P){case 1:case 2:case 3:case 4:case 5:break;default:P=3}var ne=v;v=P;try{return X()}finally{v=ne}},e.unstable_scheduleCallback=function(P,X,ne){var ae=e.unstable_now();switch(typeof ne=="object"&&ne!==null?(ne=ne.delay,ne=typeof ne=="number"&&0<ne?ae+ne:ae):ne=ae,P){case 1:var O=-1;break;case 2:O=250;break;case 5:O=1073741823;break;case 4:O=1e4;break;default:O=5e3}return O=ne+O,P={id:y++,callback:X,priorityLevel:P,startTime:ne,expirationTime:O,sortIndex:-1},ne>ae?(P.sortIndex=ne,t(h,P),n(p)===null&&P===n(h)&&(D?(M(L),L=-1):D=!0,ue(N,ne-ae))):(P.sortIndex=O,t(p,P),x||b||(x=!0,A||(A=!0,G()))),P},e.unstable_shouldYield=F,e.unstable_wrapCallback=function(P){var X=v;return function(){var ne=v;v=X;try{return P.apply(this,arguments)}finally{v=ne}}}})(wg)),wg}var c1;function fO(){return c1||(c1=1,xg.exports=dO()),xg.exports}var Eg={exports:{}},sn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var u1;function hO(){if(u1)return sn;u1=1;var e=Ih();function t(p){var h="https://react.dev/errors/"+p;if(1<arguments.length){h+="?args[]="+encodeURIComponent(arguments[1]);for(var y=2;y<arguments.length;y++)h+="&args[]="+encodeURIComponent(arguments[y])}return"Minified React error #"+p+"; visit "+h+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function n(){}var i={d:{f:n,r:function(){throw Error(t(522))},D:n,C:n,L:n,m:n,X:n,S:n,M:n},p:0,findDOMNode:null},o=Symbol.for("react.portal");function l(p,h,y){var _=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:_==null?null:""+_,children:p,containerInfo:h,implementation:y}}var u=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function f(p,h){if(p==="font")return"";if(typeof h=="string")return h==="use-credentials"?h:""}return sn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,sn.createPortal=function(p,h){var y=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!h||h.nodeType!==1&&h.nodeType!==9&&h.nodeType!==11)throw Error(t(299));return l(p,h,null,y)},sn.flushSync=function(p){var h=u.T,y=i.p;try{if(u.T=null,i.p=2,p)return p()}finally{u.T=h,i.p=y,i.d.f()}},sn.preconnect=function(p,h){typeof p=="string"&&(h?(h=h.crossOrigin,h=typeof h=="string"?h==="use-credentials"?h:"":void 0):h=null,i.d.C(p,h))},sn.prefetchDNS=function(p){typeof p=="string"&&i.d.D(p)},sn.preinit=function(p,h){if(typeof p=="string"&&h&&typeof h.as=="string"){var y=h.as,_=f(y,h.crossOrigin),v=typeof h.integrity=="string"?h.integrity:void 0,b=typeof h.fetchPriority=="string"?h.fetchPriority:void 0;y==="style"?i.d.S(p,typeof h.precedence=="string"?h.precedence:void 0,{crossOrigin:_,integrity:v,fetchPriority:b}):y==="script"&&i.d.X(p,{crossOrigin:_,integrity:v,fetchPriority:b,nonce:typeof h.nonce=="string"?h.nonce:void 0})}},sn.preinitModule=function(p,h){if(typeof p=="string")if(typeof h=="object"&&h!==null){if(h.as==null||h.as==="script"){var y=f(h.as,h.crossOrigin);i.d.M(p,{crossOrigin:y,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0})}}else h==null&&i.d.M(p)},sn.preload=function(p,h){if(typeof p=="string"&&typeof h=="object"&&h!==null&&typeof h.as=="string"){var y=h.as,_=f(y,h.crossOrigin);i.d.L(p,y,{crossOrigin:_,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0,type:typeof h.type=="string"?h.type:void 0,fetchPriority:typeof h.fetchPriority=="string"?h.fetchPriority:void 0,referrerPolicy:typeof h.referrerPolicy=="string"?h.referrerPolicy:void 0,imageSrcSet:typeof h.imageSrcSet=="string"?h.imageSrcSet:void 0,imageSizes:typeof h.imageSizes=="string"?h.imageSizes:void 0,media:typeof h.media=="string"?h.media:void 0})}},sn.preloadModule=function(p,h){if(typeof p=="string")if(h){var y=f(h.as,h.crossOrigin);i.d.m(p,{as:typeof h.as=="string"&&h.as!=="script"?h.as:void 0,crossOrigin:y,integrity:typeof h.integrity=="string"?h.integrity:void 0})}else i.d.m(p)},sn.requestFormReset=function(p){i.d.r(p)},sn.unstable_batchedUpdates=function(p,h){return p(h)},sn.useFormState=function(p,h,y){return u.H.useFormState(p,h,y)},sn.useFormStatus=function(){return u.H.useHostTransitionStatus()},sn.version="19.1.1",sn}var d1;function tT(){if(d1)return Eg.exports;d1=1;function e(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch(t){console.error(t)}}return e(),Eg.exports=hO(),Eg.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var f1;function pO(){if(f1)return nc;f1=1;var e=fO(),t=Ih(),n=tT();function i(r){var s="https://react.dev/errors/"+r;if(1<arguments.length){s+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)s+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+r+"; visit "+s+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function o(r){return!(!r||r.nodeType!==1&&r.nodeType!==9&&r.nodeType!==11)}function l(r){var s=r,a=r;if(r.alternate)for(;s.return;)s=s.return;else{r=s;do s=r,(s.flags&4098)!==0&&(a=s.return),r=s.return;while(r)}return s.tag===3?a:null}function u(r){if(r.tag===13){var s=r.memoizedState;if(s===null&&(r=r.alternate,r!==null&&(s=r.memoizedState)),s!==null)return s.dehydrated}return null}function f(r){if(l(r)!==r)throw Error(i(188))}function p(r){var s=r.alternate;if(!s){if(s=l(r),s===null)throw Error(i(188));return s!==r?null:r}for(var a=r,c=s;;){var d=a.return;if(d===null)break;var m=d.alternate;if(m===null){if(c=d.return,c!==null){a=c;continue}break}if(d.child===m.child){for(m=d.child;m;){if(m===a)return f(d),r;if(m===c)return f(d),s;m=m.sibling}throw Error(i(188))}if(a.return!==c.return)a=d,c=m;else{for(var S=!1,E=d.child;E;){if(E===a){S=!0,a=d,c=m;break}if(E===c){S=!0,c=d,a=m;break}E=E.sibling}if(!S){for(E=m.child;E;){if(E===a){S=!0,a=m,c=d;break}if(E===c){S=!0,c=m,a=d;break}E=E.sibling}if(!S)throw Error(i(189))}}if(a.alternate!==c)throw Error(i(190))}if(a.tag!==3)throw Error(i(188));return a.stateNode.current===a?r:s}function h(r){var s=r.tag;if(s===5||s===26||s===27||s===6)return r;for(r=r.child;r!==null;){if(s=h(r),s!==null)return s;r=r.sibling}return null}var y=Object.assign,_=Symbol.for("react.element"),v=Symbol.for("react.transitional.element"),b=Symbol.for("react.portal"),x=Symbol.for("react.fragment"),D=Symbol.for("react.strict_mode"),R=Symbol.for("react.profiler"),k=Symbol.for("react.provider"),M=Symbol.for("react.consumer"),T=Symbol.for("react.context"),I=Symbol.for("react.forward_ref"),N=Symbol.for("react.suspense"),A=Symbol.for("react.suspense_list"),L=Symbol.for("react.memo"),U=Symbol.for("react.lazy"),H=Symbol.for("react.activity"),F=Symbol.for("react.memo_cache_sentinel"),z=Symbol.iterator;function G(r){return r===null||typeof r!="object"?null:(r=z&&r[z]||r["@@iterator"],typeof r=="function"?r:null)}var V=Symbol.for("react.client.reference");function te(r){if(r==null)return null;if(typeof r=="function")return r.$$typeof===V?null:r.displayName||r.name||null;if(typeof r=="string")return r;switch(r){case x:return"Fragment";case R:return"Profiler";case D:return"StrictMode";case N:return"Suspense";case A:return"SuspenseList";case H:return"Activity"}if(typeof r=="object")switch(r.$$typeof){case b:return"Portal";case T:return(r.displayName||"Context")+".Provider";case M:return(r._context.displayName||"Context")+".Consumer";case I:var s=r.render;return r=r.displayName,r||(r=s.displayName||s.name||"",r=r!==""?"ForwardRef("+r+")":"ForwardRef"),r;case L:return s=r.displayName||null,s!==null?s:te(r.type)||"Memo";case U:s=r._payload,r=r._init;try{return te(r(s))}catch{}}return null}var ue=Array.isArray,P=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,X=n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ne={pending:!1,data:null,method:null,action:null},ae=[],O=-1;function K(r){return{current:r}}function le(r){0>O||(r.current=ae[O],ae[O]=null,O--)}function ie(r,s){O++,ae[O]=r.current,r.current=s}var de=K(null),me=K(null),pe=K(null),Ae=K(null);function be(r,s){switch(ie(pe,s),ie(me,r),ie(de,null),s.nodeType){case 9:case 11:r=(r=s.documentElement)&&(r=r.namespaceURI)?Nx(r):0;break;default:if(r=s.tagName,s=s.namespaceURI)s=Nx(s),r=Ox(s,r);else switch(r){case"svg":r=1;break;case"math":r=2;break;default:r=0}}le(de),ie(de,r)}function De(){le(de),le(me),le(pe)}function $e(r){r.memoizedState!==null&&ie(Ae,r);var s=de.current,a=Ox(s,r.type);s!==a&&(ie(me,r),ie(de,a))}function vt(r){me.current===r&&(le(de),le(me)),Ae.current===r&&(le(Ae),Kl._currentValue=ne)}var mt=Object.prototype.hasOwnProperty,Ln=e.unstable_scheduleCallback,wt=e.unstable_cancelCallback,jn=e.unstable_shouldYield,Ur=e.unstable_requestPaint,Yt=e.unstable_now,sl=e.unstable_getCurrentPriorityLevel,Ds=e.unstable_ImmediatePriority,Io=e.unstable_UserBlockingPriority,Do=e.unstable_NormalPriority,zr=e.unstable_LowPriority,Ri=e.unstable_IdlePriority,Ou=e.log,ol=e.unstable_setDisableYieldValue,pn=null,_t=null;function sr(r){if(typeof Ou=="function"&&ol(r),_t&&typeof _t.setStrictMode=="function")try{_t.setStrictMode(pn,r)}catch{}}var Qt=Math.clz32?Math.clz32:Mu,mp=Math.log,wr=Math.LN2;function Mu(r){return r>>>=0,r===0?32:31-(mp(r)/wr|0)|0}var ks=256,Ns=4194304;function Br(r){var s=r&42;if(s!==0)return s;switch(r&-r){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return r&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return r}}function Os(r,s,a){var c=r.pendingLanes;if(c===0)return 0;var d=0,m=r.suspendedLanes,S=r.pingedLanes;r=r.warmLanes;var E=c&134217727;return E!==0?(c=E&~m,c!==0?d=Br(c):(S&=E,S!==0?d=Br(S):a||(a=E&~r,a!==0&&(d=Br(a))))):(E=c&~m,E!==0?d=Br(E):S!==0?d=Br(S):a||(a=c&~r,a!==0&&(d=Br(a)))),d===0?0:s!==0&&s!==d&&(s&m)===0&&(m=d&-d,a=s&-s,m>=a||m===32&&(a&4194048)!==0)?s:d}function Er(r,s){return(r.pendingLanes&~(r.suspendedLanes&~r.pingedLanes)&s)===0}function Lu(r,s){switch(r){case 1:case 2:case 4:case 8:case 64:return s+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return s+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ko(){var r=ks;return ks<<=1,(ks&4194048)===0&&(ks=256),r}function ju(){var r=Ns;return Ns<<=1,(Ns&62914560)===0&&(Ns=4194304),r}function No(r){for(var s=[],a=0;31>a;a++)s.push(r);return s}function Ms(r,s){r.pendingLanes|=s,s!==268435456&&(r.suspendedLanes=0,r.pingedLanes=0,r.warmLanes=0)}function Pu(r,s,a,c,d,m){var S=r.pendingLanes;r.pendingLanes=a,r.suspendedLanes=0,r.pingedLanes=0,r.warmLanes=0,r.expiredLanes&=a,r.entangledLanes&=a,r.errorRecoveryDisabledLanes&=a,r.shellSuspendCounter=0;var E=r.entanglements,j=r.expirationTimes,Q=r.hiddenUpdates;for(a=S&~a;0<a;){var re=31-Qt(a),oe=1<<re;E[re]=0,j[re]=-1;var Z=Q[re];if(Z!==null)for(Q[re]=null,re=0;re<Z.length;re++){var J=Z[re];J!==null&&(J.lane&=-536870913)}a&=~oe}c!==0&&Ls(r,c,0),m!==0&&d===0&&r.tag!==0&&(r.suspendedLanes|=m&~(S&~s))}function Ls(r,s,a){r.pendingLanes|=s,r.suspendedLanes&=~s;var c=31-Qt(s);r.entangledLanes|=s,r.entanglements[c]=r.entanglements[c]|1073741824|a&4194090}function js(r,s){var a=r.entangledLanes|=s;for(r=r.entanglements;a;){var c=31-Qt(a),d=1<<c;d&s|r[c]&s&&(r[c]|=s),a&=~d}}function al(r){switch(r){case 2:r=1;break;case 8:r=4;break;case 32:r=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:r=128;break;case 268435456:r=134217728;break;default:r=0}return r}function ll(r){return r&=-r,2<r?8<r?(r&134217727)!==0?32:268435456:8:2}function $(){var r=X.p;return r!==0?r:(r=window.event,r===void 0?32:Zx(r.type))}function W(r,s){var a=X.p;try{return X.p=r,s()}finally{X.p=a}}var ee=Math.random().toString(36).slice(2),ce="__reactFiber$"+ee,fe="__reactProps$"+ee,ye="__reactContainer$"+ee,xe="__reactEvents$"+ee,ve="__reactListeners$"+ee,Ee="__reactHandles$"+ee,Te="__reactResources$"+ee,_e="__reactMarker$"+ee;function Se(r){delete r[ce],delete r[fe],delete r[xe],delete r[ve],delete r[Ee]}function Ue(r){var s=r[ce];if(s)return s;for(var a=r.parentNode;a;){if(s=a[ye]||a[ce]){if(a=s.alternate,s.child!==null||a!==null&&a.child!==null)for(r=Px(r);r!==null;){if(a=r[ce])return a;r=Px(r)}return s}r=a,a=r.parentNode}return null}function Xe(r){if(r=r[ce]||r[ye]){var s=r.tag;if(s===5||s===6||s===13||s===26||s===27||s===3)return r}return null}function gt(r){var s=r.tag;if(s===5||s===26||s===27||s===6)return r.stateNode;throw Error(i(33))}function Et(r){var s=r[Te];return s||(s=r[Te]={hoistableStyles:new Map,hoistableScripts:new Map}),s}function Me(r){r[_e]=!0}var it=new Set,Cr={};function wn(r,s){ln(r,s),ln(r+"Capture",s)}function ln(r,s){for(Cr[r]=s,r=0;r<s.length;r++)it.add(s[r])}var Pn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Oo={},Ai={};function Hr(r){return mt.call(Ai,r)?!0:mt.call(Oo,r)?!1:Pn.test(r)?Ai[r]=!0:(Oo[r]=!0,!1)}function Fr(r,s,a){if(Hr(s))if(a===null)r.removeAttribute(s);else{switch(typeof a){case"undefined":case"function":case"symbol":r.removeAttribute(s);return;case"boolean":var c=s.toLowerCase().slice(0,5);if(c!=="data-"&&c!=="aria-"){r.removeAttribute(s);return}}r.setAttribute(s,""+a)}}function qr(r,s,a){if(a===null)r.removeAttribute(s);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":r.removeAttribute(s);return}r.setAttribute(s,""+a)}}function Le(r,s,a,c){if(c===null)r.removeAttribute(a);else{switch(typeof c){case"undefined":case"function":case"symbol":case"boolean":r.removeAttribute(a);return}r.setAttributeNS(s,a,""+c)}}var kt,Vr;function mn(r){if(kt===void 0)try{throw Error()}catch(a){var s=a.stack.trim().match(/\n( *(at )?)/);kt=s&&s[1]||"",Vr=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+kt+r+Vr}var bt=!1;function Ii(r,s){if(!r||bt)return"";bt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var c={DetermineComponentFrameRoot:function(){try{if(s){var oe=function(){throw Error()};if(Object.defineProperty(oe.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(oe,[])}catch(J){var Z=J}Reflect.construct(r,[],oe)}else{try{oe.call()}catch(J){Z=J}r.call(oe.prototype)}}else{try{throw Error()}catch(J){Z=J}(oe=r())&&typeof oe.catch=="function"&&oe.catch(function(){})}}catch(J){if(J&&Z&&typeof J.stack=="string")return[J.stack,Z.stack]}return[null,null]}};c.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var d=Object.getOwnPropertyDescriptor(c.DetermineComponentFrameRoot,"name");d&&d.configurable&&Object.defineProperty(c.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var m=c.DetermineComponentFrameRoot(),S=m[0],E=m[1];if(S&&E){var j=S.split(`
`),Q=E.split(`
`);for(d=c=0;c<j.length&&!j[c].includes("DetermineComponentFrameRoot");)c++;for(;d<Q.length&&!Q[d].includes("DetermineComponentFrameRoot");)d++;if(c===j.length||d===Q.length)for(c=j.length-1,d=Q.length-1;1<=c&&0<=d&&j[c]!==Q[d];)d--;for(;1<=c&&0<=d;c--,d--)if(j[c]!==Q[d]){if(c!==1||d!==1)do if(c--,d--,0>d||j[c]!==Q[d]){var re=`
`+j[c].replace(" at new "," at ");return r.displayName&&re.includes("<anonymous>")&&(re=re.replace("<anonymous>",r.displayName)),re}while(1<=c&&0<=d);break}}}finally{bt=!1,Error.prepareStackTrace=a}return(a=r?r.displayName||r.name:"")?mn(a):""}function $u(r){switch(r.tag){case 26:case 27:case 5:return mn(r.type);case 16:return mn("Lazy");case 13:return mn("Suspense");case 19:return mn("SuspenseList");case 0:case 15:return Ii(r.type,!1);case 11:return Ii(r.type.render,!1);case 1:return Ii(r.type,!0);case 31:return mn("Activity");default:return""}}function Uu(r){try{var s="";do s+=$u(r),r=r.return;while(r);return s}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}function $n(r){switch(typeof r){case"bigint":case"boolean":case"number":case"string":case"undefined":return r;case"object":return r;default:return""}}function Rb(r){var s=r.type;return(r=r.nodeName)&&r.toLowerCase()==="input"&&(s==="checkbox"||s==="radio")}function nk(r){var s=Rb(r)?"checked":"value",a=Object.getOwnPropertyDescriptor(r.constructor.prototype,s),c=""+r[s];if(!r.hasOwnProperty(s)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var d=a.get,m=a.set;return Object.defineProperty(r,s,{configurable:!0,get:function(){return d.call(this)},set:function(S){c=""+S,m.call(this,S)}}),Object.defineProperty(r,s,{enumerable:a.enumerable}),{getValue:function(){return c},setValue:function(S){c=""+S},stopTracking:function(){r._valueTracker=null,delete r[s]}}}}function zu(r){r._valueTracker||(r._valueTracker=nk(r))}function Ab(r){if(!r)return!1;var s=r._valueTracker;if(!s)return!0;var a=s.getValue(),c="";return r&&(c=Rb(r)?r.checked?"true":"false":r.value),r=c,r!==a?(s.setValue(r),!0):!1}function Bu(r){if(r=r||(typeof document<"u"?document:void 0),typeof r>"u")return null;try{return r.activeElement||r.body}catch{return r.body}}var rk=/[\n"\\]/g;function Un(r){return r.replace(rk,function(s){return"\\"+s.charCodeAt(0).toString(16)+" "})}function gp(r,s,a,c,d,m,S,E){r.name="",S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"?r.type=S:r.removeAttribute("type"),s!=null?S==="number"?(s===0&&r.value===""||r.value!=s)&&(r.value=""+$n(s)):r.value!==""+$n(s)&&(r.value=""+$n(s)):S!=="submit"&&S!=="reset"||r.removeAttribute("value"),s!=null?yp(r,S,$n(s)):a!=null?yp(r,S,$n(a)):c!=null&&r.removeAttribute("value"),d==null&&m!=null&&(r.defaultChecked=!!m),d!=null&&(r.checked=d&&typeof d!="function"&&typeof d!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?r.name=""+$n(E):r.removeAttribute("name")}function Ib(r,s,a,c,d,m,S,E){if(m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"&&(r.type=m),s!=null||a!=null){if(!(m!=="submit"&&m!=="reset"||s!=null))return;a=a!=null?""+$n(a):"",s=s!=null?""+$n(s):a,E||s===r.value||(r.value=s),r.defaultValue=s}c=c??d,c=typeof c!="function"&&typeof c!="symbol"&&!!c,r.checked=E?r.checked:!!c,r.defaultChecked=!!c,S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"&&(r.name=S)}function yp(r,s,a){s==="number"&&Bu(r.ownerDocument)===r||r.defaultValue===""+a||(r.defaultValue=""+a)}function Mo(r,s,a,c){if(r=r.options,s){s={};for(var d=0;d<a.length;d++)s["$"+a[d]]=!0;for(a=0;a<r.length;a++)d=s.hasOwnProperty("$"+r[a].value),r[a].selected!==d&&(r[a].selected=d),d&&c&&(r[a].defaultSelected=!0)}else{for(a=""+$n(a),s=null,d=0;d<r.length;d++){if(r[d].value===a){r[d].selected=!0,c&&(r[d].defaultSelected=!0);return}s!==null||r[d].disabled||(s=r[d])}s!==null&&(s.selected=!0)}}function Db(r,s,a){if(s!=null&&(s=""+$n(s),s!==r.value&&(r.value=s),a==null)){r.defaultValue!==s&&(r.defaultValue=s);return}r.defaultValue=a!=null?""+$n(a):""}function kb(r,s,a,c){if(s==null){if(c!=null){if(a!=null)throw Error(i(92));if(ue(c)){if(1<c.length)throw Error(i(93));c=c[0]}a=c}a==null&&(a=""),s=a}a=$n(s),r.defaultValue=a,c=r.textContent,c===a&&c!==""&&c!==null&&(r.value=c)}function Lo(r,s){if(s){var a=r.firstChild;if(a&&a===r.lastChild&&a.nodeType===3){a.nodeValue=s;return}}r.textContent=s}var ik=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Nb(r,s,a){var c=s.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?c?r.setProperty(s,""):s==="float"?r.cssFloat="":r[s]="":c?r.setProperty(s,a):typeof a!="number"||a===0||ik.has(s)?s==="float"?r.cssFloat=a:r[s]=(""+a).trim():r[s]=a+"px"}function Ob(r,s,a){if(s!=null&&typeof s!="object")throw Error(i(62));if(r=r.style,a!=null){for(var c in a)!a.hasOwnProperty(c)||s!=null&&s.hasOwnProperty(c)||(c.indexOf("--")===0?r.setProperty(c,""):c==="float"?r.cssFloat="":r[c]="");for(var d in s)c=s[d],s.hasOwnProperty(d)&&a[d]!==c&&Nb(r,d,c)}else for(var m in s)s.hasOwnProperty(m)&&Nb(r,m,s[m])}function vp(r){if(r.indexOf("-")===-1)return!1;switch(r){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var sk=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),ok=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Hu(r){return ok.test(""+r)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":r}var _p=null;function bp(r){return r=r.target||r.srcElement||window,r.correspondingUseElement&&(r=r.correspondingUseElement),r.nodeType===3?r.parentNode:r}var jo=null,Po=null;function Mb(r){var s=Xe(r);if(s&&(r=s.stateNode)){var a=r[fe]||null;e:switch(r=s.stateNode,s.type){case"input":if(gp(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),s=a.name,a.type==="radio"&&s!=null){for(a=r;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Un(""+s)+'"][type="radio"]'),s=0;s<a.length;s++){var c=a[s];if(c!==r&&c.form===r.form){var d=c[fe]||null;if(!d)throw Error(i(90));gp(c,d.value,d.defaultValue,d.defaultValue,d.checked,d.defaultChecked,d.type,d.name)}}for(s=0;s<a.length;s++)c=a[s],c.form===r.form&&Ab(c)}break e;case"textarea":Db(r,a.value,a.defaultValue);break e;case"select":s=a.value,s!=null&&Mo(r,!!a.multiple,s,!1)}}}var Sp=!1;function Lb(r,s,a){if(Sp)return r(s,a);Sp=!0;try{var c=r(s);return c}finally{if(Sp=!1,(jo!==null||Po!==null)&&(Rd(),jo&&(s=jo,r=Po,Po=jo=null,Mb(s),r)))for(s=0;s<r.length;s++)Mb(r[s])}}function cl(r,s){var a=r.stateNode;if(a===null)return null;var c=a[fe]||null;if(c===null)return null;a=c[s];e:switch(s){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(r=r.type,c=!(r==="button"||r==="input"||r==="select"||r==="textarea")),r=!c;break e;default:r=!1}if(r)return null;if(a&&typeof a!="function")throw Error(i(231,s,typeof a));return a}var Gr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),xp=!1;if(Gr)try{var ul={};Object.defineProperty(ul,"passive",{get:function(){xp=!0}}),window.addEventListener("test",ul,ul),window.removeEventListener("test",ul,ul)}catch{xp=!1}var Di=null,wp=null,Fu=null;function jb(){if(Fu)return Fu;var r,s=wp,a=s.length,c,d="value"in Di?Di.value:Di.textContent,m=d.length;for(r=0;r<a&&s[r]===d[r];r++);var S=a-r;for(c=1;c<=S&&s[a-c]===d[m-c];c++);return Fu=d.slice(r,1<c?1-c:void 0)}function qu(r){var s=r.keyCode;return"charCode"in r?(r=r.charCode,r===0&&s===13&&(r=13)):r=s,r===10&&(r=13),32<=r||r===13?r:0}function Vu(){return!0}function Pb(){return!1}function gn(r){function s(a,c,d,m,S){this._reactName=a,this._targetInst=d,this.type=c,this.nativeEvent=m,this.target=S,this.currentTarget=null;for(var E in r)r.hasOwnProperty(E)&&(a=r[E],this[E]=a?a(m):m[E]);return this.isDefaultPrevented=(m.defaultPrevented!=null?m.defaultPrevented:m.returnValue===!1)?Vu:Pb,this.isPropagationStopped=Pb,this}return y(s.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Vu)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Vu)},persist:function(){},isPersistent:Vu}),s}var Ps={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(r){return r.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Gu=gn(Ps),dl=y({},Ps,{view:0,detail:0}),ak=gn(dl),Ep,Cp,fl,Wu=y({},dl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Rp,button:0,buttons:0,relatedTarget:function(r){return r.relatedTarget===void 0?r.fromElement===r.srcElement?r.toElement:r.fromElement:r.relatedTarget},movementX:function(r){return"movementX"in r?r.movementX:(r!==fl&&(fl&&r.type==="mousemove"?(Ep=r.screenX-fl.screenX,Cp=r.screenY-fl.screenY):Cp=Ep=0,fl=r),Ep)},movementY:function(r){return"movementY"in r?r.movementY:Cp}}),$b=gn(Wu),lk=y({},Wu,{dataTransfer:0}),ck=gn(lk),uk=y({},dl,{relatedTarget:0}),Tp=gn(uk),dk=y({},Ps,{animationName:0,elapsedTime:0,pseudoElement:0}),fk=gn(dk),hk=y({},Ps,{clipboardData:function(r){return"clipboardData"in r?r.clipboardData:window.clipboardData}}),pk=gn(hk),mk=y({},Ps,{data:0}),Ub=gn(mk),gk={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},yk={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},vk={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function _k(r){var s=this.nativeEvent;return s.getModifierState?s.getModifierState(r):(r=vk[r])?!!s[r]:!1}function Rp(){return _k}var bk=y({},dl,{key:function(r){if(r.key){var s=gk[r.key]||r.key;if(s!=="Unidentified")return s}return r.type==="keypress"?(r=qu(r),r===13?"Enter":String.fromCharCode(r)):r.type==="keydown"||r.type==="keyup"?yk[r.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Rp,charCode:function(r){return r.type==="keypress"?qu(r):0},keyCode:function(r){return r.type==="keydown"||r.type==="keyup"?r.keyCode:0},which:function(r){return r.type==="keypress"?qu(r):r.type==="keydown"||r.type==="keyup"?r.keyCode:0}}),Sk=gn(bk),xk=y({},Wu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),zb=gn(xk),wk=y({},dl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Rp}),Ek=gn(wk),Ck=y({},Ps,{propertyName:0,elapsedTime:0,pseudoElement:0}),Tk=gn(Ck),Rk=y({},Wu,{deltaX:function(r){return"deltaX"in r?r.deltaX:"wheelDeltaX"in r?-r.wheelDeltaX:0},deltaY:function(r){return"deltaY"in r?r.deltaY:"wheelDeltaY"in r?-r.wheelDeltaY:"wheelDelta"in r?-r.wheelDelta:0},deltaZ:0,deltaMode:0}),Ak=gn(Rk),Ik=y({},Ps,{newState:0,oldState:0}),Dk=gn(Ik),kk=[9,13,27,32],Ap=Gr&&"CompositionEvent"in window,hl=null;Gr&&"documentMode"in document&&(hl=document.documentMode);var Nk=Gr&&"TextEvent"in window&&!hl,Bb=Gr&&(!Ap||hl&&8<hl&&11>=hl),Hb=" ",Fb=!1;function qb(r,s){switch(r){case"keyup":return kk.indexOf(s.keyCode)!==-1;case"keydown":return s.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Vb(r){return r=r.detail,typeof r=="object"&&"data"in r?r.data:null}var $o=!1;function Ok(r,s){switch(r){case"compositionend":return Vb(s);case"keypress":return s.which!==32?null:(Fb=!0,Hb);case"textInput":return r=s.data,r===Hb&&Fb?null:r;default:return null}}function Mk(r,s){if($o)return r==="compositionend"||!Ap&&qb(r,s)?(r=jb(),Fu=wp=Di=null,$o=!1,r):null;switch(r){case"paste":return null;case"keypress":if(!(s.ctrlKey||s.altKey||s.metaKey)||s.ctrlKey&&s.altKey){if(s.char&&1<s.char.length)return s.char;if(s.which)return String.fromCharCode(s.which)}return null;case"compositionend":return Bb&&s.locale!=="ko"?null:s.data;default:return null}}var Lk={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Gb(r){var s=r&&r.nodeName&&r.nodeName.toLowerCase();return s==="input"?!!Lk[r.type]:s==="textarea"}function Wb(r,s,a,c){jo?Po?Po.push(c):Po=[c]:jo=c,s=Od(s,"onChange"),0<s.length&&(a=new Gu("onChange","change",null,a,c),r.push({event:a,listeners:s}))}var pl=null,ml=null;function jk(r){Rx(r,0)}function Yu(r){var s=gt(r);if(Ab(s))return r}function Yb(r,s){if(r==="change")return s}var Qb=!1;if(Gr){var Ip;if(Gr){var Dp="oninput"in document;if(!Dp){var Kb=document.createElement("div");Kb.setAttribute("oninput","return;"),Dp=typeof Kb.oninput=="function"}Ip=Dp}else Ip=!1;Qb=Ip&&(!document.documentMode||9<document.documentMode)}function Xb(){pl&&(pl.detachEvent("onpropertychange",Zb),ml=pl=null)}function Zb(r){if(r.propertyName==="value"&&Yu(ml)){var s=[];Wb(s,ml,r,bp(r)),Lb(jk,s)}}function Pk(r,s,a){r==="focusin"?(Xb(),pl=s,ml=a,pl.attachEvent("onpropertychange",Zb)):r==="focusout"&&Xb()}function $k(r){if(r==="selectionchange"||r==="keyup"||r==="keydown")return Yu(ml)}function Uk(r,s){if(r==="click")return Yu(s)}function zk(r,s){if(r==="input"||r==="change")return Yu(s)}function Bk(r,s){return r===s&&(r!==0||1/r===1/s)||r!==r&&s!==s}var En=typeof Object.is=="function"?Object.is:Bk;function gl(r,s){if(En(r,s))return!0;if(typeof r!="object"||r===null||typeof s!="object"||s===null)return!1;var a=Object.keys(r),c=Object.keys(s);if(a.length!==c.length)return!1;for(c=0;c<a.length;c++){var d=a[c];if(!mt.call(s,d)||!En(r[d],s[d]))return!1}return!0}function Jb(r){for(;r&&r.firstChild;)r=r.firstChild;return r}function e0(r,s){var a=Jb(r);r=0;for(var c;a;){if(a.nodeType===3){if(c=r+a.textContent.length,r<=s&&c>=s)return{node:a,offset:s-r};r=c}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Jb(a)}}function t0(r,s){return r&&s?r===s?!0:r&&r.nodeType===3?!1:s&&s.nodeType===3?t0(r,s.parentNode):"contains"in r?r.contains(s):r.compareDocumentPosition?!!(r.compareDocumentPosition(s)&16):!1:!1}function n0(r){r=r!=null&&r.ownerDocument!=null&&r.ownerDocument.defaultView!=null?r.ownerDocument.defaultView:window;for(var s=Bu(r.document);s instanceof r.HTMLIFrameElement;){try{var a=typeof s.contentWindow.location.href=="string"}catch{a=!1}if(a)r=s.contentWindow;else break;s=Bu(r.document)}return s}function kp(r){var s=r&&r.nodeName&&r.nodeName.toLowerCase();return s&&(s==="input"&&(r.type==="text"||r.type==="search"||r.type==="tel"||r.type==="url"||r.type==="password")||s==="textarea"||r.contentEditable==="true")}var Hk=Gr&&"documentMode"in document&&11>=document.documentMode,Uo=null,Np=null,yl=null,Op=!1;function r0(r,s,a){var c=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Op||Uo==null||Uo!==Bu(c)||(c=Uo,"selectionStart"in c&&kp(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),yl&&gl(yl,c)||(yl=c,c=Od(Np,"onSelect"),0<c.length&&(s=new Gu("onSelect","select",null,s,a),r.push({event:s,listeners:c}),s.target=Uo)))}function $s(r,s){var a={};return a[r.toLowerCase()]=s.toLowerCase(),a["Webkit"+r]="webkit"+s,a["Moz"+r]="moz"+s,a}var zo={animationend:$s("Animation","AnimationEnd"),animationiteration:$s("Animation","AnimationIteration"),animationstart:$s("Animation","AnimationStart"),transitionrun:$s("Transition","TransitionRun"),transitionstart:$s("Transition","TransitionStart"),transitioncancel:$s("Transition","TransitionCancel"),transitionend:$s("Transition","TransitionEnd")},Mp={},i0={};Gr&&(i0=document.createElement("div").style,"AnimationEvent"in window||(delete zo.animationend.animation,delete zo.animationiteration.animation,delete zo.animationstart.animation),"TransitionEvent"in window||delete zo.transitionend.transition);function Us(r){if(Mp[r])return Mp[r];if(!zo[r])return r;var s=zo[r],a;for(a in s)if(s.hasOwnProperty(a)&&a in i0)return Mp[r]=s[a];return r}var s0=Us("animationend"),o0=Us("animationiteration"),a0=Us("animationstart"),Fk=Us("transitionrun"),qk=Us("transitionstart"),Vk=Us("transitioncancel"),l0=Us("transitionend"),c0=new Map,Lp="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Lp.push("scrollEnd");function or(r,s){c0.set(r,s),wn(s,[r])}var u0=new WeakMap;function zn(r,s){if(typeof r=="object"&&r!==null){var a=u0.get(r);return a!==void 0?a:(s={value:r,source:s,stack:Uu(s)},u0.set(r,s),s)}return{value:r,source:s,stack:Uu(s)}}var Bn=[],Bo=0,jp=0;function Qu(){for(var r=Bo,s=jp=Bo=0;s<r;){var a=Bn[s];Bn[s++]=null;var c=Bn[s];Bn[s++]=null;var d=Bn[s];Bn[s++]=null;var m=Bn[s];if(Bn[s++]=null,c!==null&&d!==null){var S=c.pending;S===null?d.next=d:(d.next=S.next,S.next=d),c.pending=d}m!==0&&d0(a,d,m)}}function Ku(r,s,a,c){Bn[Bo++]=r,Bn[Bo++]=s,Bn[Bo++]=a,Bn[Bo++]=c,jp|=c,r.lanes|=c,r=r.alternate,r!==null&&(r.lanes|=c)}function Pp(r,s,a,c){return Ku(r,s,a,c),Xu(r)}function Ho(r,s){return Ku(r,null,null,s),Xu(r)}function d0(r,s,a){r.lanes|=a;var c=r.alternate;c!==null&&(c.lanes|=a);for(var d=!1,m=r.return;m!==null;)m.childLanes|=a,c=m.alternate,c!==null&&(c.childLanes|=a),m.tag===22&&(r=m.stateNode,r===null||r._visibility&1||(d=!0)),r=m,m=m.return;return r.tag===3?(m=r.stateNode,d&&s!==null&&(d=31-Qt(a),r=m.hiddenUpdates,c=r[d],c===null?r[d]=[s]:c.push(s),s.lane=a|536870912),m):null}function Xu(r){if(50<Hl)throw Hl=0,Fm=null,Error(i(185));for(var s=r.return;s!==null;)r=s,s=r.return;return r.tag===3?r.stateNode:null}var Fo={};function Gk(r,s,a,c){this.tag=r,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=s,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Cn(r,s,a,c){return new Gk(r,s,a,c)}function $p(r){return r=r.prototype,!(!r||!r.isReactComponent)}function Wr(r,s){var a=r.alternate;return a===null?(a=Cn(r.tag,s,r.key,r.mode),a.elementType=r.elementType,a.type=r.type,a.stateNode=r.stateNode,a.alternate=r,r.alternate=a):(a.pendingProps=s,a.type=r.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=r.flags&65011712,a.childLanes=r.childLanes,a.lanes=r.lanes,a.child=r.child,a.memoizedProps=r.memoizedProps,a.memoizedState=r.memoizedState,a.updateQueue=r.updateQueue,s=r.dependencies,a.dependencies=s===null?null:{lanes:s.lanes,firstContext:s.firstContext},a.sibling=r.sibling,a.index=r.index,a.ref=r.ref,a.refCleanup=r.refCleanup,a}function f0(r,s){r.flags&=65011714;var a=r.alternate;return a===null?(r.childLanes=0,r.lanes=s,r.child=null,r.subtreeFlags=0,r.memoizedProps=null,r.memoizedState=null,r.updateQueue=null,r.dependencies=null,r.stateNode=null):(r.childLanes=a.childLanes,r.lanes=a.lanes,r.child=a.child,r.subtreeFlags=0,r.deletions=null,r.memoizedProps=a.memoizedProps,r.memoizedState=a.memoizedState,r.updateQueue=a.updateQueue,r.type=a.type,s=a.dependencies,r.dependencies=s===null?null:{lanes:s.lanes,firstContext:s.firstContext}),r}function Zu(r,s,a,c,d,m){var S=0;if(c=r,typeof r=="function")$p(r)&&(S=1);else if(typeof r=="string")S=YN(r,a,de.current)?26:r==="html"||r==="head"||r==="body"?27:5;else e:switch(r){case H:return r=Cn(31,a,s,d),r.elementType=H,r.lanes=m,r;case x:return zs(a.children,d,m,s);case D:S=8,d|=24;break;case R:return r=Cn(12,a,s,d|2),r.elementType=R,r.lanes=m,r;case N:return r=Cn(13,a,s,d),r.elementType=N,r.lanes=m,r;case A:return r=Cn(19,a,s,d),r.elementType=A,r.lanes=m,r;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case k:case T:S=10;break e;case M:S=9;break e;case I:S=11;break e;case L:S=14;break e;case U:S=16,c=null;break e}S=29,a=Error(i(130,r===null?"null":typeof r,"")),c=null}return s=Cn(S,a,s,d),s.elementType=r,s.type=c,s.lanes=m,s}function zs(r,s,a,c){return r=Cn(7,r,c,s),r.lanes=a,r}function Up(r,s,a){return r=Cn(6,r,null,s),r.lanes=a,r}function zp(r,s,a){return s=Cn(4,r.children!==null?r.children:[],r.key,s),s.lanes=a,s.stateNode={containerInfo:r.containerInfo,pendingChildren:null,implementation:r.implementation},s}var qo=[],Vo=0,Ju=null,ed=0,Hn=[],Fn=0,Bs=null,Yr=1,Qr="";function Hs(r,s){qo[Vo++]=ed,qo[Vo++]=Ju,Ju=r,ed=s}function h0(r,s,a){Hn[Fn++]=Yr,Hn[Fn++]=Qr,Hn[Fn++]=Bs,Bs=r;var c=Yr;r=Qr;var d=32-Qt(c)-1;c&=~(1<<d),a+=1;var m=32-Qt(s)+d;if(30<m){var S=d-d%5;m=(c&(1<<S)-1).toString(32),c>>=S,d-=S,Yr=1<<32-Qt(s)+d|a<<d|c,Qr=m+r}else Yr=1<<m|a<<d|c,Qr=r}function Bp(r){r.return!==null&&(Hs(r,1),h0(r,1,0))}function Hp(r){for(;r===Ju;)Ju=qo[--Vo],qo[Vo]=null,ed=qo[--Vo],qo[Vo]=null;for(;r===Bs;)Bs=Hn[--Fn],Hn[Fn]=null,Qr=Hn[--Fn],Hn[Fn]=null,Yr=Hn[--Fn],Hn[Fn]=null}var cn=null,Ct=null,Ze=!1,Fs=null,Tr=!1,Fp=Error(i(519));function qs(r){var s=Error(i(418,""));throw bl(zn(s,r)),Fp}function p0(r){var s=r.stateNode,a=r.type,c=r.memoizedProps;switch(s[ce]=r,s[fe]=c,a){case"dialog":Ge("cancel",s),Ge("close",s);break;case"iframe":case"object":case"embed":Ge("load",s);break;case"video":case"audio":for(a=0;a<ql.length;a++)Ge(ql[a],s);break;case"source":Ge("error",s);break;case"img":case"image":case"link":Ge("error",s),Ge("load",s);break;case"details":Ge("toggle",s);break;case"input":Ge("invalid",s),Ib(s,c.value,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name,!0),zu(s);break;case"select":Ge("invalid",s);break;case"textarea":Ge("invalid",s),kb(s,c.value,c.defaultValue,c.children),zu(s)}a=c.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||s.textContent===""+a||c.suppressHydrationWarning===!0||kx(s.textContent,a)?(c.popover!=null&&(Ge("beforetoggle",s),Ge("toggle",s)),c.onScroll!=null&&Ge("scroll",s),c.onScrollEnd!=null&&Ge("scrollend",s),c.onClick!=null&&(s.onclick=Md),s=!0):s=!1,s||qs(r)}function m0(r){for(cn=r.return;cn;)switch(cn.tag){case 5:case 13:Tr=!1;return;case 27:case 3:Tr=!0;return;default:cn=cn.return}}function vl(r){if(r!==cn)return!1;if(!Ze)return m0(r),Ze=!0,!1;var s=r.tag,a;if((a=s!==3&&s!==27)&&((a=s===5)&&(a=r.type,a=!(a!=="form"&&a!=="button")||sg(r.type,r.memoizedProps)),a=!a),a&&Ct&&qs(r),m0(r),s===13){if(r=r.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(i(317));e:{for(r=r.nextSibling,s=0;r;){if(r.nodeType===8)if(a=r.data,a==="/$"){if(s===0){Ct=lr(r.nextSibling);break e}s--}else a!=="$"&&a!=="$!"&&a!=="$?"||s++;r=r.nextSibling}Ct=null}}else s===27?(s=Ct,Gi(r.type)?(r=cg,cg=null,Ct=r):Ct=s):Ct=cn?lr(r.stateNode.nextSibling):null;return!0}function _l(){Ct=cn=null,Ze=!1}function g0(){var r=Fs;return r!==null&&(_n===null?_n=r:_n.push.apply(_n,r),Fs=null),r}function bl(r){Fs===null?Fs=[r]:Fs.push(r)}var qp=K(null),Vs=null,Kr=null;function ki(r,s,a){ie(qp,s._currentValue),s._currentValue=a}function Xr(r){r._currentValue=qp.current,le(qp)}function Vp(r,s,a){for(;r!==null;){var c=r.alternate;if((r.childLanes&s)!==s?(r.childLanes|=s,c!==null&&(c.childLanes|=s)):c!==null&&(c.childLanes&s)!==s&&(c.childLanes|=s),r===a)break;r=r.return}}function Gp(r,s,a,c){var d=r.child;for(d!==null&&(d.return=r);d!==null;){var m=d.dependencies;if(m!==null){var S=d.child;m=m.firstContext;e:for(;m!==null;){var E=m;m=d;for(var j=0;j<s.length;j++)if(E.context===s[j]){m.lanes|=a,E=m.alternate,E!==null&&(E.lanes|=a),Vp(m.return,a,r),c||(S=null);break e}m=E.next}}else if(d.tag===18){if(S=d.return,S===null)throw Error(i(341));S.lanes|=a,m=S.alternate,m!==null&&(m.lanes|=a),Vp(S,a,r),S=null}else S=d.child;if(S!==null)S.return=d;else for(S=d;S!==null;){if(S===r){S=null;break}if(d=S.sibling,d!==null){d.return=S.return,S=d;break}S=S.return}d=S}}function Sl(r,s,a,c){r=null;for(var d=s,m=!1;d!==null;){if(!m){if((d.flags&524288)!==0)m=!0;else if((d.flags&262144)!==0)break}if(d.tag===10){var S=d.alternate;if(S===null)throw Error(i(387));if(S=S.memoizedProps,S!==null){var E=d.type;En(d.pendingProps.value,S.value)||(r!==null?r.push(E):r=[E])}}else if(d===Ae.current){if(S=d.alternate,S===null)throw Error(i(387));S.memoizedState.memoizedState!==d.memoizedState.memoizedState&&(r!==null?r.push(Kl):r=[Kl])}d=d.return}r!==null&&Gp(s,r,a,c),s.flags|=262144}function td(r){for(r=r.firstContext;r!==null;){if(!En(r.context._currentValue,r.memoizedValue))return!0;r=r.next}return!1}function Gs(r){Vs=r,Kr=null,r=r.dependencies,r!==null&&(r.firstContext=null)}function rn(r){return y0(Vs,r)}function nd(r,s){return Vs===null&&Gs(r),y0(r,s)}function y0(r,s){var a=s._currentValue;if(s={context:s,memoizedValue:a,next:null},Kr===null){if(r===null)throw Error(i(308));Kr=s,r.dependencies={lanes:0,firstContext:s},r.flags|=524288}else Kr=Kr.next=s;return a}var Wk=typeof AbortController<"u"?AbortController:function(){var r=[],s=this.signal={aborted:!1,addEventListener:function(a,c){r.push(c)}};this.abort=function(){s.aborted=!0,r.forEach(function(a){return a()})}},Yk=e.unstable_scheduleCallback,Qk=e.unstable_NormalPriority,Lt={$$typeof:T,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Wp(){return{controller:new Wk,data:new Map,refCount:0}}function xl(r){r.refCount--,r.refCount===0&&Yk(Qk,function(){r.controller.abort()})}var wl=null,Yp=0,Go=0,Wo=null;function Kk(r,s){if(wl===null){var a=wl=[];Yp=0,Go=Km(),Wo={status:"pending",value:void 0,then:function(c){a.push(c)}}}return Yp++,s.then(v0,v0),s}function v0(){if(--Yp===0&&wl!==null){Wo!==null&&(Wo.status="fulfilled");var r=wl;wl=null,Go=0,Wo=null;for(var s=0;s<r.length;s++)(0,r[s])()}}function Xk(r,s){var a=[],c={status:"pending",value:null,reason:null,then:function(d){a.push(d)}};return r.then(function(){c.status="fulfilled",c.value=s;for(var d=0;d<a.length;d++)(0,a[d])(s)},function(d){for(c.status="rejected",c.reason=d,d=0;d<a.length;d++)(0,a[d])(void 0)}),c}var _0=P.S;P.S=function(r,s){typeof s=="object"&&s!==null&&typeof s.then=="function"&&Kk(r,s),_0!==null&&_0(r,s)};var Ws=K(null);function Qp(){var r=Ws.current;return r!==null?r:dt.pooledCache}function rd(r,s){s===null?ie(Ws,Ws.current):ie(Ws,s.pool)}function b0(){var r=Qp();return r===null?null:{parent:Lt._currentValue,pool:r}}var El=Error(i(460)),S0=Error(i(474)),id=Error(i(542)),Kp={then:function(){}};function x0(r){return r=r.status,r==="fulfilled"||r==="rejected"}function sd(){}function w0(r,s,a){switch(a=r[a],a===void 0?r.push(s):a!==s&&(s.then(sd,sd),s=a),s.status){case"fulfilled":return s.value;case"rejected":throw r=s.reason,C0(r),r;default:if(typeof s.status=="string")s.then(sd,sd);else{if(r=dt,r!==null&&100<r.shellSuspendCounter)throw Error(i(482));r=s,r.status="pending",r.then(function(c){if(s.status==="pending"){var d=s;d.status="fulfilled",d.value=c}},function(c){if(s.status==="pending"){var d=s;d.status="rejected",d.reason=c}})}switch(s.status){case"fulfilled":return s.value;case"rejected":throw r=s.reason,C0(r),r}throw Cl=s,El}}var Cl=null;function E0(){if(Cl===null)throw Error(i(459));var r=Cl;return Cl=null,r}function C0(r){if(r===El||r===id)throw Error(i(483))}var Ni=!1;function Xp(r){r.updateQueue={baseState:r.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Zp(r,s){r=r.updateQueue,s.updateQueue===r&&(s.updateQueue={baseState:r.baseState,firstBaseUpdate:r.firstBaseUpdate,lastBaseUpdate:r.lastBaseUpdate,shared:r.shared,callbacks:null})}function Oi(r){return{lane:r,tag:0,payload:null,callback:null,next:null}}function Mi(r,s,a){var c=r.updateQueue;if(c===null)return null;if(c=c.shared,(nt&2)!==0){var d=c.pending;return d===null?s.next=s:(s.next=d.next,d.next=s),c.pending=s,s=Xu(r),d0(r,null,a),s}return Ku(r,c,s,a),Xu(r)}function Tl(r,s,a){if(s=s.updateQueue,s!==null&&(s=s.shared,(a&4194048)!==0)){var c=s.lanes;c&=r.pendingLanes,a|=c,s.lanes=a,js(r,a)}}function Jp(r,s){var a=r.updateQueue,c=r.alternate;if(c!==null&&(c=c.updateQueue,a===c)){var d=null,m=null;if(a=a.firstBaseUpdate,a!==null){do{var S={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};m===null?d=m=S:m=m.next=S,a=a.next}while(a!==null);m===null?d=m=s:m=m.next=s}else d=m=s;a={baseState:c.baseState,firstBaseUpdate:d,lastBaseUpdate:m,shared:c.shared,callbacks:c.callbacks},r.updateQueue=a;return}r=a.lastBaseUpdate,r===null?a.firstBaseUpdate=s:r.next=s,a.lastBaseUpdate=s}var em=!1;function Rl(){if(em){var r=Wo;if(r!==null)throw r}}function Al(r,s,a,c){em=!1;var d=r.updateQueue;Ni=!1;var m=d.firstBaseUpdate,S=d.lastBaseUpdate,E=d.shared.pending;if(E!==null){d.shared.pending=null;var j=E,Q=j.next;j.next=null,S===null?m=Q:S.next=Q,S=j;var re=r.alternate;re!==null&&(re=re.updateQueue,E=re.lastBaseUpdate,E!==S&&(E===null?re.firstBaseUpdate=Q:E.next=Q,re.lastBaseUpdate=j))}if(m!==null){var oe=d.baseState;S=0,re=Q=j=null,E=m;do{var Z=E.lane&-536870913,J=Z!==E.lane;if(J?(Ye&Z)===Z:(c&Z)===Z){Z!==0&&Z===Go&&(em=!0),re!==null&&(re=re.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});e:{var Oe=r,Re=E;Z=s;var at=a;switch(Re.tag){case 1:if(Oe=Re.payload,typeof Oe=="function"){oe=Oe.call(at,oe,Z);break e}oe=Oe;break e;case 3:Oe.flags=Oe.flags&-65537|128;case 0:if(Oe=Re.payload,Z=typeof Oe=="function"?Oe.call(at,oe,Z):Oe,Z==null)break e;oe=y({},oe,Z);break e;case 2:Ni=!0}}Z=E.callback,Z!==null&&(r.flags|=64,J&&(r.flags|=8192),J=d.callbacks,J===null?d.callbacks=[Z]:J.push(Z))}else J={lane:Z,tag:E.tag,payload:E.payload,callback:E.callback,next:null},re===null?(Q=re=J,j=oe):re=re.next=J,S|=Z;if(E=E.next,E===null){if(E=d.shared.pending,E===null)break;J=E,E=J.next,J.next=null,d.lastBaseUpdate=J,d.shared.pending=null}}while(!0);re===null&&(j=oe),d.baseState=j,d.firstBaseUpdate=Q,d.lastBaseUpdate=re,m===null&&(d.shared.lanes=0),Hi|=S,r.lanes=S,r.memoizedState=oe}}function T0(r,s){if(typeof r!="function")throw Error(i(191,r));r.call(s)}function R0(r,s){var a=r.callbacks;if(a!==null)for(r.callbacks=null,r=0;r<a.length;r++)T0(a[r],s)}var Yo=K(null),od=K(0);function A0(r,s){r=ii,ie(od,r),ie(Yo,s),ii=r|s.baseLanes}function tm(){ie(od,ii),ie(Yo,Yo.current)}function nm(){ii=od.current,le(Yo),le(od)}var Li=0,Be=null,st=null,Nt=null,ad=!1,Qo=!1,Ys=!1,ld=0,Il=0,Ko=null,Zk=0;function It(){throw Error(i(321))}function rm(r,s){if(s===null)return!1;for(var a=0;a<s.length&&a<r.length;a++)if(!En(r[a],s[a]))return!1;return!0}function im(r,s,a,c,d,m){return Li=m,Be=s,s.memoizedState=null,s.updateQueue=null,s.lanes=0,P.H=r===null||r.memoizedState===null?dS:fS,Ys=!1,m=a(c,d),Ys=!1,Qo&&(m=D0(s,a,c,d)),I0(r),m}function I0(r){P.H=pd;var s=st!==null&&st.next!==null;if(Li=0,Nt=st=Be=null,ad=!1,Il=0,Ko=null,s)throw Error(i(300));r===null||Ut||(r=r.dependencies,r!==null&&td(r)&&(Ut=!0))}function D0(r,s,a,c){Be=r;var d=0;do{if(Qo&&(Ko=null),Il=0,Qo=!1,25<=d)throw Error(i(301));if(d+=1,Nt=st=null,r.updateQueue!=null){var m=r.updateQueue;m.lastEffect=null,m.events=null,m.stores=null,m.memoCache!=null&&(m.memoCache.index=0)}P.H=sN,m=s(a,c)}while(Qo);return m}function Jk(){var r=P.H,s=r.useState()[0];return s=typeof s.then=="function"?Dl(s):s,r=r.useState()[0],(st!==null?st.memoizedState:null)!==r&&(Be.flags|=1024),s}function sm(){var r=ld!==0;return ld=0,r}function om(r,s,a){s.updateQueue=r.updateQueue,s.flags&=-2053,r.lanes&=~a}function am(r){if(ad){for(r=r.memoizedState;r!==null;){var s=r.queue;s!==null&&(s.pending=null),r=r.next}ad=!1}Li=0,Nt=st=Be=null,Qo=!1,Il=ld=0,Ko=null}function yn(){var r={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Nt===null?Be.memoizedState=Nt=r:Nt=Nt.next=r,Nt}function Ot(){if(st===null){var r=Be.alternate;r=r!==null?r.memoizedState:null}else r=st.next;var s=Nt===null?Be.memoizedState:Nt.next;if(s!==null)Nt=s,st=r;else{if(r===null)throw Be.alternate===null?Error(i(467)):Error(i(310));st=r,r={memoizedState:st.memoizedState,baseState:st.baseState,baseQueue:st.baseQueue,queue:st.queue,next:null},Nt===null?Be.memoizedState=Nt=r:Nt=Nt.next=r}return Nt}function lm(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Dl(r){var s=Il;return Il+=1,Ko===null&&(Ko=[]),r=w0(Ko,r,s),s=Be,(Nt===null?s.memoizedState:Nt.next)===null&&(s=s.alternate,P.H=s===null||s.memoizedState===null?dS:fS),r}function cd(r){if(r!==null&&typeof r=="object"){if(typeof r.then=="function")return Dl(r);if(r.$$typeof===T)return rn(r)}throw Error(i(438,String(r)))}function cm(r){var s=null,a=Be.updateQueue;if(a!==null&&(s=a.memoCache),s==null){var c=Be.alternate;c!==null&&(c=c.updateQueue,c!==null&&(c=c.memoCache,c!=null&&(s={data:c.data.map(function(d){return d.slice()}),index:0})))}if(s==null&&(s={data:[],index:0}),a===null&&(a=lm(),Be.updateQueue=a),a.memoCache=s,a=s.data[s.index],a===void 0)for(a=s.data[s.index]=Array(r),c=0;c<r;c++)a[c]=F;return s.index++,a}function Zr(r,s){return typeof s=="function"?s(r):s}function ud(r){var s=Ot();return um(s,st,r)}function um(r,s,a){var c=r.queue;if(c===null)throw Error(i(311));c.lastRenderedReducer=a;var d=r.baseQueue,m=c.pending;if(m!==null){if(d!==null){var S=d.next;d.next=m.next,m.next=S}s.baseQueue=d=m,c.pending=null}if(m=r.baseState,d===null)r.memoizedState=m;else{s=d.next;var E=S=null,j=null,Q=s,re=!1;do{var oe=Q.lane&-536870913;if(oe!==Q.lane?(Ye&oe)===oe:(Li&oe)===oe){var Z=Q.revertLane;if(Z===0)j!==null&&(j=j.next={lane:0,revertLane:0,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null}),oe===Go&&(re=!0);else if((Li&Z)===Z){Q=Q.next,Z===Go&&(re=!0);continue}else oe={lane:0,revertLane:Q.revertLane,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},j===null?(E=j=oe,S=m):j=j.next=oe,Be.lanes|=Z,Hi|=Z;oe=Q.action,Ys&&a(m,oe),m=Q.hasEagerState?Q.eagerState:a(m,oe)}else Z={lane:oe,revertLane:Q.revertLane,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},j===null?(E=j=Z,S=m):j=j.next=Z,Be.lanes|=oe,Hi|=oe;Q=Q.next}while(Q!==null&&Q!==s);if(j===null?S=m:j.next=E,!En(m,r.memoizedState)&&(Ut=!0,re&&(a=Wo,a!==null)))throw a;r.memoizedState=m,r.baseState=S,r.baseQueue=j,c.lastRenderedState=m}return d===null&&(c.lanes=0),[r.memoizedState,c.dispatch]}function dm(r){var s=Ot(),a=s.queue;if(a===null)throw Error(i(311));a.lastRenderedReducer=r;var c=a.dispatch,d=a.pending,m=s.memoizedState;if(d!==null){a.pending=null;var S=d=d.next;do m=r(m,S.action),S=S.next;while(S!==d);En(m,s.memoizedState)||(Ut=!0),s.memoizedState=m,s.baseQueue===null&&(s.baseState=m),a.lastRenderedState=m}return[m,c]}function k0(r,s,a){var c=Be,d=Ot(),m=Ze;if(m){if(a===void 0)throw Error(i(407));a=a()}else a=s();var S=!En((st||d).memoizedState,a);S&&(d.memoizedState=a,Ut=!0),d=d.queue;var E=M0.bind(null,c,d,r);if(kl(2048,8,E,[r]),d.getSnapshot!==s||S||Nt!==null&&Nt.memoizedState.tag&1){if(c.flags|=2048,Xo(9,dd(),O0.bind(null,c,d,a,s),null),dt===null)throw Error(i(349));m||(Li&124)!==0||N0(c,s,a)}return a}function N0(r,s,a){r.flags|=16384,r={getSnapshot:s,value:a},s=Be.updateQueue,s===null?(s=lm(),Be.updateQueue=s,s.stores=[r]):(a=s.stores,a===null?s.stores=[r]:a.push(r))}function O0(r,s,a,c){s.value=a,s.getSnapshot=c,L0(s)&&j0(r)}function M0(r,s,a){return a(function(){L0(s)&&j0(r)})}function L0(r){var s=r.getSnapshot;r=r.value;try{var a=s();return!En(r,a)}catch{return!0}}function j0(r){var s=Ho(r,2);s!==null&&Dn(s,r,2)}function fm(r){var s=yn();if(typeof r=="function"){var a=r;if(r=a(),Ys){sr(!0);try{a()}finally{sr(!1)}}}return s.memoizedState=s.baseState=r,s.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Zr,lastRenderedState:r},s}function P0(r,s,a,c){return r.baseState=a,um(r,st,typeof c=="function"?c:Zr)}function eN(r,s,a,c,d){if(hd(r))throw Error(i(485));if(r=s.action,r!==null){var m={payload:d,action:r,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(S){m.listeners.push(S)}};P.T!==null?a(!0):m.isTransition=!1,c(m),a=s.pending,a===null?(m.next=s.pending=m,$0(s,m)):(m.next=a.next,s.pending=a.next=m)}}function $0(r,s){var a=s.action,c=s.payload,d=r.state;if(s.isTransition){var m=P.T,S={};P.T=S;try{var E=a(d,c),j=P.S;j!==null&&j(S,E),U0(r,s,E)}catch(Q){hm(r,s,Q)}finally{P.T=m}}else try{m=a(d,c),U0(r,s,m)}catch(Q){hm(r,s,Q)}}function U0(r,s,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(c){z0(r,s,c)},function(c){return hm(r,s,c)}):z0(r,s,a)}function z0(r,s,a){s.status="fulfilled",s.value=a,B0(s),r.state=a,s=r.pending,s!==null&&(a=s.next,a===s?r.pending=null:(a=a.next,s.next=a,$0(r,a)))}function hm(r,s,a){var c=r.pending;if(r.pending=null,c!==null){c=c.next;do s.status="rejected",s.reason=a,B0(s),s=s.next;while(s!==c)}r.action=null}function B0(r){r=r.listeners;for(var s=0;s<r.length;s++)(0,r[s])()}function H0(r,s){return s}function F0(r,s){if(Ze){var a=dt.formState;if(a!==null){e:{var c=Be;if(Ze){if(Ct){t:{for(var d=Ct,m=Tr;d.nodeType!==8;){if(!m){d=null;break t}if(d=lr(d.nextSibling),d===null){d=null;break t}}m=d.data,d=m==="F!"||m==="F"?d:null}if(d){Ct=lr(d.nextSibling),c=d.data==="F!";break e}}qs(c)}c=!1}c&&(s=a[0])}}return a=yn(),a.memoizedState=a.baseState=s,c={pending:null,lanes:0,dispatch:null,lastRenderedReducer:H0,lastRenderedState:s},a.queue=c,a=lS.bind(null,Be,c),c.dispatch=a,c=fm(!1),m=vm.bind(null,Be,!1,c.queue),c=yn(),d={state:s,dispatch:null,action:r,pending:null},c.queue=d,a=eN.bind(null,Be,d,m,a),d.dispatch=a,c.memoizedState=r,[s,a,!1]}function q0(r){var s=Ot();return V0(s,st,r)}function V0(r,s,a){if(s=um(r,s,H0)[0],r=ud(Zr)[0],typeof s=="object"&&s!==null&&typeof s.then=="function")try{var c=Dl(s)}catch(S){throw S===El?id:S}else c=s;s=Ot();var d=s.queue,m=d.dispatch;return a!==s.memoizedState&&(Be.flags|=2048,Xo(9,dd(),tN.bind(null,d,a),null)),[c,m,r]}function tN(r,s){r.action=s}function G0(r){var s=Ot(),a=st;if(a!==null)return V0(s,a,r);Ot(),s=s.memoizedState,a=Ot();var c=a.queue.dispatch;return a.memoizedState=r,[s,c,!1]}function Xo(r,s,a,c){return r={tag:r,create:a,deps:c,inst:s,next:null},s=Be.updateQueue,s===null&&(s=lm(),Be.updateQueue=s),a=s.lastEffect,a===null?s.lastEffect=r.next=r:(c=a.next,a.next=r,r.next=c,s.lastEffect=r),r}function dd(){return{destroy:void 0,resource:void 0}}function W0(){return Ot().memoizedState}function fd(r,s,a,c){var d=yn();c=c===void 0?null:c,Be.flags|=r,d.memoizedState=Xo(1|s,dd(),a,c)}function kl(r,s,a,c){var d=Ot();c=c===void 0?null:c;var m=d.memoizedState.inst;st!==null&&c!==null&&rm(c,st.memoizedState.deps)?d.memoizedState=Xo(s,m,a,c):(Be.flags|=r,d.memoizedState=Xo(1|s,m,a,c))}function Y0(r,s){fd(8390656,8,r,s)}function Q0(r,s){kl(2048,8,r,s)}function K0(r,s){return kl(4,2,r,s)}function X0(r,s){return kl(4,4,r,s)}function Z0(r,s){if(typeof s=="function"){r=r();var a=s(r);return function(){typeof a=="function"?a():s(null)}}if(s!=null)return r=r(),s.current=r,function(){s.current=null}}function J0(r,s,a){a=a!=null?a.concat([r]):null,kl(4,4,Z0.bind(null,s,r),a)}function pm(){}function eS(r,s){var a=Ot();s=s===void 0?null:s;var c=a.memoizedState;return s!==null&&rm(s,c[1])?c[0]:(a.memoizedState=[r,s],r)}function tS(r,s){var a=Ot();s=s===void 0?null:s;var c=a.memoizedState;if(s!==null&&rm(s,c[1]))return c[0];if(c=r(),Ys){sr(!0);try{r()}finally{sr(!1)}}return a.memoizedState=[c,s],c}function mm(r,s,a){return a===void 0||(Li&1073741824)!==0?r.memoizedState=s:(r.memoizedState=a,r=ix(),Be.lanes|=r,Hi|=r,a)}function nS(r,s,a,c){return En(a,s)?a:Yo.current!==null?(r=mm(r,a,c),En(r,s)||(Ut=!0),r):(Li&42)===0?(Ut=!0,r.memoizedState=a):(r=ix(),Be.lanes|=r,Hi|=r,s)}function rS(r,s,a,c,d){var m=X.p;X.p=m!==0&&8>m?m:8;var S=P.T,E={};P.T=E,vm(r,!1,s,a);try{var j=d(),Q=P.S;if(Q!==null&&Q(E,j),j!==null&&typeof j=="object"&&typeof j.then=="function"){var re=Xk(j,c);Nl(r,s,re,In(r))}else Nl(r,s,c,In(r))}catch(oe){Nl(r,s,{then:function(){},status:"rejected",reason:oe},In())}finally{X.p=m,P.T=S}}function nN(){}function gm(r,s,a,c){if(r.tag!==5)throw Error(i(476));var d=iS(r).queue;rS(r,d,s,ne,a===null?nN:function(){return sS(r),a(c)})}function iS(r){var s=r.memoizedState;if(s!==null)return s;s={memoizedState:ne,baseState:ne,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Zr,lastRenderedState:ne},next:null};var a={};return s.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Zr,lastRenderedState:a},next:null},r.memoizedState=s,r=r.alternate,r!==null&&(r.memoizedState=s),s}function sS(r){var s=iS(r).next.queue;Nl(r,s,{},In())}function ym(){return rn(Kl)}function oS(){return Ot().memoizedState}function aS(){return Ot().memoizedState}function rN(r){for(var s=r.return;s!==null;){switch(s.tag){case 24:case 3:var a=In();r=Oi(a);var c=Mi(s,r,a);c!==null&&(Dn(c,s,a),Tl(c,s,a)),s={cache:Wp()},r.payload=s;return}s=s.return}}function iN(r,s,a){var c=In();a={lane:c,revertLane:0,action:a,hasEagerState:!1,eagerState:null,next:null},hd(r)?cS(s,a):(a=Pp(r,s,a,c),a!==null&&(Dn(a,r,c),uS(a,s,c)))}function lS(r,s,a){var c=In();Nl(r,s,a,c)}function Nl(r,s,a,c){var d={lane:c,revertLane:0,action:a,hasEagerState:!1,eagerState:null,next:null};if(hd(r))cS(s,d);else{var m=r.alternate;if(r.lanes===0&&(m===null||m.lanes===0)&&(m=s.lastRenderedReducer,m!==null))try{var S=s.lastRenderedState,E=m(S,a);if(d.hasEagerState=!0,d.eagerState=E,En(E,S))return Ku(r,s,d,0),dt===null&&Qu(),!1}catch{}finally{}if(a=Pp(r,s,d,c),a!==null)return Dn(a,r,c),uS(a,s,c),!0}return!1}function vm(r,s,a,c){if(c={lane:2,revertLane:Km(),action:c,hasEagerState:!1,eagerState:null,next:null},hd(r)){if(s)throw Error(i(479))}else s=Pp(r,a,c,2),s!==null&&Dn(s,r,2)}function hd(r){var s=r.alternate;return r===Be||s!==null&&s===Be}function cS(r,s){Qo=ad=!0;var a=r.pending;a===null?s.next=s:(s.next=a.next,a.next=s),r.pending=s}function uS(r,s,a){if((a&4194048)!==0){var c=s.lanes;c&=r.pendingLanes,a|=c,s.lanes=a,js(r,a)}}var pd={readContext:rn,use:cd,useCallback:It,useContext:It,useEffect:It,useImperativeHandle:It,useLayoutEffect:It,useInsertionEffect:It,useMemo:It,useReducer:It,useRef:It,useState:It,useDebugValue:It,useDeferredValue:It,useTransition:It,useSyncExternalStore:It,useId:It,useHostTransitionStatus:It,useFormState:It,useActionState:It,useOptimistic:It,useMemoCache:It,useCacheRefresh:It},dS={readContext:rn,use:cd,useCallback:function(r,s){return yn().memoizedState=[r,s===void 0?null:s],r},useContext:rn,useEffect:Y0,useImperativeHandle:function(r,s,a){a=a!=null?a.concat([r]):null,fd(4194308,4,Z0.bind(null,s,r),a)},useLayoutEffect:function(r,s){return fd(4194308,4,r,s)},useInsertionEffect:function(r,s){fd(4,2,r,s)},useMemo:function(r,s){var a=yn();s=s===void 0?null:s;var c=r();if(Ys){sr(!0);try{r()}finally{sr(!1)}}return a.memoizedState=[c,s],c},useReducer:function(r,s,a){var c=yn();if(a!==void 0){var d=a(s);if(Ys){sr(!0);try{a(s)}finally{sr(!1)}}}else d=s;return c.memoizedState=c.baseState=d,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:r,lastRenderedState:d},c.queue=r,r=r.dispatch=iN.bind(null,Be,r),[c.memoizedState,r]},useRef:function(r){var s=yn();return r={current:r},s.memoizedState=r},useState:function(r){r=fm(r);var s=r.queue,a=lS.bind(null,Be,s);return s.dispatch=a,[r.memoizedState,a]},useDebugValue:pm,useDeferredValue:function(r,s){var a=yn();return mm(a,r,s)},useTransition:function(){var r=fm(!1);return r=rS.bind(null,Be,r.queue,!0,!1),yn().memoizedState=r,[!1,r]},useSyncExternalStore:function(r,s,a){var c=Be,d=yn();if(Ze){if(a===void 0)throw Error(i(407));a=a()}else{if(a=s(),dt===null)throw Error(i(349));(Ye&124)!==0||N0(c,s,a)}d.memoizedState=a;var m={value:a,getSnapshot:s};return d.queue=m,Y0(M0.bind(null,c,m,r),[r]),c.flags|=2048,Xo(9,dd(),O0.bind(null,c,m,a,s),null),a},useId:function(){var r=yn(),s=dt.identifierPrefix;if(Ze){var a=Qr,c=Yr;a=(c&~(1<<32-Qt(c)-1)).toString(32)+a,s="«"+s+"R"+a,a=ld++,0<a&&(s+="H"+a.toString(32)),s+="»"}else a=Zk++,s="«"+s+"r"+a.toString(32)+"»";return r.memoizedState=s},useHostTransitionStatus:ym,useFormState:F0,useActionState:F0,useOptimistic:function(r){var s=yn();s.memoizedState=s.baseState=r;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return s.queue=a,s=vm.bind(null,Be,!0,a),a.dispatch=s,[r,s]},useMemoCache:cm,useCacheRefresh:function(){return yn().memoizedState=rN.bind(null,Be)}},fS={readContext:rn,use:cd,useCallback:eS,useContext:rn,useEffect:Q0,useImperativeHandle:J0,useInsertionEffect:K0,useLayoutEffect:X0,useMemo:tS,useReducer:ud,useRef:W0,useState:function(){return ud(Zr)},useDebugValue:pm,useDeferredValue:function(r,s){var a=Ot();return nS(a,st.memoizedState,r,s)},useTransition:function(){var r=ud(Zr)[0],s=Ot().memoizedState;return[typeof r=="boolean"?r:Dl(r),s]},useSyncExternalStore:k0,useId:oS,useHostTransitionStatus:ym,useFormState:q0,useActionState:q0,useOptimistic:function(r,s){var a=Ot();return P0(a,st,r,s)},useMemoCache:cm,useCacheRefresh:aS},sN={readContext:rn,use:cd,useCallback:eS,useContext:rn,useEffect:Q0,useImperativeHandle:J0,useInsertionEffect:K0,useLayoutEffect:X0,useMemo:tS,useReducer:dm,useRef:W0,useState:function(){return dm(Zr)},useDebugValue:pm,useDeferredValue:function(r,s){var a=Ot();return st===null?mm(a,r,s):nS(a,st.memoizedState,r,s)},useTransition:function(){var r=dm(Zr)[0],s=Ot().memoizedState;return[typeof r=="boolean"?r:Dl(r),s]},useSyncExternalStore:k0,useId:oS,useHostTransitionStatus:ym,useFormState:G0,useActionState:G0,useOptimistic:function(r,s){var a=Ot();return st!==null?P0(a,st,r,s):(a.baseState=r,[r,a.queue.dispatch])},useMemoCache:cm,useCacheRefresh:aS},Zo=null,Ol=0;function md(r){var s=Ol;return Ol+=1,Zo===null&&(Zo=[]),w0(Zo,r,s)}function Ml(r,s){s=s.props.ref,r.ref=s!==void 0?s:null}function gd(r,s){throw s.$$typeof===_?Error(i(525)):(r=Object.prototype.toString.call(s),Error(i(31,r==="[object Object]"?"object with keys {"+Object.keys(s).join(", ")+"}":r)))}function hS(r){var s=r._init;return s(r._payload)}function pS(r){function s(q,B){if(r){var Y=q.deletions;Y===null?(q.deletions=[B],q.flags|=16):Y.push(B)}}function a(q,B){if(!r)return null;for(;B!==null;)s(q,B),B=B.sibling;return null}function c(q){for(var B=new Map;q!==null;)q.key!==null?B.set(q.key,q):B.set(q.index,q),q=q.sibling;return B}function d(q,B){return q=Wr(q,B),q.index=0,q.sibling=null,q}function m(q,B,Y){return q.index=Y,r?(Y=q.alternate,Y!==null?(Y=Y.index,Y<B?(q.flags|=67108866,B):Y):(q.flags|=67108866,B)):(q.flags|=1048576,B)}function S(q){return r&&q.alternate===null&&(q.flags|=67108866),q}function E(q,B,Y,se){return B===null||B.tag!==6?(B=Up(Y,q.mode,se),B.return=q,B):(B=d(B,Y),B.return=q,B)}function j(q,B,Y,se){var ge=Y.type;return ge===x?re(q,B,Y.props.children,se,Y.key):B!==null&&(B.elementType===ge||typeof ge=="object"&&ge!==null&&ge.$$typeof===U&&hS(ge)===B.type)?(B=d(B,Y.props),Ml(B,Y),B.return=q,B):(B=Zu(Y.type,Y.key,Y.props,null,q.mode,se),Ml(B,Y),B.return=q,B)}function Q(q,B,Y,se){return B===null||B.tag!==4||B.stateNode.containerInfo!==Y.containerInfo||B.stateNode.implementation!==Y.implementation?(B=zp(Y,q.mode,se),B.return=q,B):(B=d(B,Y.children||[]),B.return=q,B)}function re(q,B,Y,se,ge){return B===null||B.tag!==7?(B=zs(Y,q.mode,se,ge),B.return=q,B):(B=d(B,Y),B.return=q,B)}function oe(q,B,Y){if(typeof B=="string"&&B!==""||typeof B=="number"||typeof B=="bigint")return B=Up(""+B,q.mode,Y),B.return=q,B;if(typeof B=="object"&&B!==null){switch(B.$$typeof){case v:return Y=Zu(B.type,B.key,B.props,null,q.mode,Y),Ml(Y,B),Y.return=q,Y;case b:return B=zp(B,q.mode,Y),B.return=q,B;case U:var se=B._init;return B=se(B._payload),oe(q,B,Y)}if(ue(B)||G(B))return B=zs(B,q.mode,Y,null),B.return=q,B;if(typeof B.then=="function")return oe(q,md(B),Y);if(B.$$typeof===T)return oe(q,nd(q,B),Y);gd(q,B)}return null}function Z(q,B,Y,se){var ge=B!==null?B.key:null;if(typeof Y=="string"&&Y!==""||typeof Y=="number"||typeof Y=="bigint")return ge!==null?null:E(q,B,""+Y,se);if(typeof Y=="object"&&Y!==null){switch(Y.$$typeof){case v:return Y.key===ge?j(q,B,Y,se):null;case b:return Y.key===ge?Q(q,B,Y,se):null;case U:return ge=Y._init,Y=ge(Y._payload),Z(q,B,Y,se)}if(ue(Y)||G(Y))return ge!==null?null:re(q,B,Y,se,null);if(typeof Y.then=="function")return Z(q,B,md(Y),se);if(Y.$$typeof===T)return Z(q,B,nd(q,Y),se);gd(q,Y)}return null}function J(q,B,Y,se,ge){if(typeof se=="string"&&se!==""||typeof se=="number"||typeof se=="bigint")return q=q.get(Y)||null,E(B,q,""+se,ge);if(typeof se=="object"&&se!==null){switch(se.$$typeof){case v:return q=q.get(se.key===null?Y:se.key)||null,j(B,q,se,ge);case b:return q=q.get(se.key===null?Y:se.key)||null,Q(B,q,se,ge);case U:var He=se._init;return se=He(se._payload),J(q,B,Y,se,ge)}if(ue(se)||G(se))return q=q.get(Y)||null,re(B,q,se,ge,null);if(typeof se.then=="function")return J(q,B,Y,md(se),ge);if(se.$$typeof===T)return J(q,B,Y,nd(B,se),ge);gd(B,se)}return null}function Oe(q,B,Y,se){for(var ge=null,He=null,we=B,Ie=B=0,Bt=null;we!==null&&Ie<Y.length;Ie++){we.index>Ie?(Bt=we,we=null):Bt=we.sibling;var Qe=Z(q,we,Y[Ie],se);if(Qe===null){we===null&&(we=Bt);break}r&&we&&Qe.alternate===null&&s(q,we),B=m(Qe,B,Ie),He===null?ge=Qe:He.sibling=Qe,He=Qe,we=Bt}if(Ie===Y.length)return a(q,we),Ze&&Hs(q,Ie),ge;if(we===null){for(;Ie<Y.length;Ie++)we=oe(q,Y[Ie],se),we!==null&&(B=m(we,B,Ie),He===null?ge=we:He.sibling=we,He=we);return Ze&&Hs(q,Ie),ge}for(we=c(we);Ie<Y.length;Ie++)Bt=J(we,q,Ie,Y[Ie],se),Bt!==null&&(r&&Bt.alternate!==null&&we.delete(Bt.key===null?Ie:Bt.key),B=m(Bt,B,Ie),He===null?ge=Bt:He.sibling=Bt,He=Bt);return r&&we.forEach(function(Xi){return s(q,Xi)}),Ze&&Hs(q,Ie),ge}function Re(q,B,Y,se){if(Y==null)throw Error(i(151));for(var ge=null,He=null,we=B,Ie=B=0,Bt=null,Qe=Y.next();we!==null&&!Qe.done;Ie++,Qe=Y.next()){we.index>Ie?(Bt=we,we=null):Bt=we.sibling;var Xi=Z(q,we,Qe.value,se);if(Xi===null){we===null&&(we=Bt);break}r&&we&&Xi.alternate===null&&s(q,we),B=m(Xi,B,Ie),He===null?ge=Xi:He.sibling=Xi,He=Xi,we=Bt}if(Qe.done)return a(q,we),Ze&&Hs(q,Ie),ge;if(we===null){for(;!Qe.done;Ie++,Qe=Y.next())Qe=oe(q,Qe.value,se),Qe!==null&&(B=m(Qe,B,Ie),He===null?ge=Qe:He.sibling=Qe,He=Qe);return Ze&&Hs(q,Ie),ge}for(we=c(we);!Qe.done;Ie++,Qe=Y.next())Qe=J(we,q,Ie,Qe.value,se),Qe!==null&&(r&&Qe.alternate!==null&&we.delete(Qe.key===null?Ie:Qe.key),B=m(Qe,B,Ie),He===null?ge=Qe:He.sibling=Qe,He=Qe);return r&&we.forEach(function(oO){return s(q,oO)}),Ze&&Hs(q,Ie),ge}function at(q,B,Y,se){if(typeof Y=="object"&&Y!==null&&Y.type===x&&Y.key===null&&(Y=Y.props.children),typeof Y=="object"&&Y!==null){switch(Y.$$typeof){case v:e:{for(var ge=Y.key;B!==null;){if(B.key===ge){if(ge=Y.type,ge===x){if(B.tag===7){a(q,B.sibling),se=d(B,Y.props.children),se.return=q,q=se;break e}}else if(B.elementType===ge||typeof ge=="object"&&ge!==null&&ge.$$typeof===U&&hS(ge)===B.type){a(q,B.sibling),se=d(B,Y.props),Ml(se,Y),se.return=q,q=se;break e}a(q,B);break}else s(q,B);B=B.sibling}Y.type===x?(se=zs(Y.props.children,q.mode,se,Y.key),se.return=q,q=se):(se=Zu(Y.type,Y.key,Y.props,null,q.mode,se),Ml(se,Y),se.return=q,q=se)}return S(q);case b:e:{for(ge=Y.key;B!==null;){if(B.key===ge)if(B.tag===4&&B.stateNode.containerInfo===Y.containerInfo&&B.stateNode.implementation===Y.implementation){a(q,B.sibling),se=d(B,Y.children||[]),se.return=q,q=se;break e}else{a(q,B);break}else s(q,B);B=B.sibling}se=zp(Y,q.mode,se),se.return=q,q=se}return S(q);case U:return ge=Y._init,Y=ge(Y._payload),at(q,B,Y,se)}if(ue(Y))return Oe(q,B,Y,se);if(G(Y)){if(ge=G(Y),typeof ge!="function")throw Error(i(150));return Y=ge.call(Y),Re(q,B,Y,se)}if(typeof Y.then=="function")return at(q,B,md(Y),se);if(Y.$$typeof===T)return at(q,B,nd(q,Y),se);gd(q,Y)}return typeof Y=="string"&&Y!==""||typeof Y=="number"||typeof Y=="bigint"?(Y=""+Y,B!==null&&B.tag===6?(a(q,B.sibling),se=d(B,Y),se.return=q,q=se):(a(q,B),se=Up(Y,q.mode,se),se.return=q,q=se),S(q)):a(q,B)}return function(q,B,Y,se){try{Ol=0;var ge=at(q,B,Y,se);return Zo=null,ge}catch(we){if(we===El||we===id)throw we;var He=Cn(29,we,null,q.mode);return He.lanes=se,He.return=q,He}finally{}}}var Jo=pS(!0),mS=pS(!1),qn=K(null),Rr=null;function ji(r){var s=r.alternate;ie(jt,jt.current&1),ie(qn,r),Rr===null&&(s===null||Yo.current!==null||s.memoizedState!==null)&&(Rr=r)}function gS(r){if(r.tag===22){if(ie(jt,jt.current),ie(qn,r),Rr===null){var s=r.alternate;s!==null&&s.memoizedState!==null&&(Rr=r)}}else Pi()}function Pi(){ie(jt,jt.current),ie(qn,qn.current)}function Jr(r){le(qn),Rr===r&&(Rr=null),le(jt)}var jt=K(0);function yd(r){for(var s=r;s!==null;){if(s.tag===13){var a=s.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||lg(a)))return s}else if(s.tag===19&&s.memoizedProps.revealOrder!==void 0){if((s.flags&128)!==0)return s}else if(s.child!==null){s.child.return=s,s=s.child;continue}if(s===r)break;for(;s.sibling===null;){if(s.return===null||s.return===r)return null;s=s.return}s.sibling.return=s.return,s=s.sibling}return null}function _m(r,s,a,c){s=r.memoizedState,a=a(c,s),a=a==null?s:y({},s,a),r.memoizedState=a,r.lanes===0&&(r.updateQueue.baseState=a)}var bm={enqueueSetState:function(r,s,a){r=r._reactInternals;var c=In(),d=Oi(c);d.payload=s,a!=null&&(d.callback=a),s=Mi(r,d,c),s!==null&&(Dn(s,r,c),Tl(s,r,c))},enqueueReplaceState:function(r,s,a){r=r._reactInternals;var c=In(),d=Oi(c);d.tag=1,d.payload=s,a!=null&&(d.callback=a),s=Mi(r,d,c),s!==null&&(Dn(s,r,c),Tl(s,r,c))},enqueueForceUpdate:function(r,s){r=r._reactInternals;var a=In(),c=Oi(a);c.tag=2,s!=null&&(c.callback=s),s=Mi(r,c,a),s!==null&&(Dn(s,r,a),Tl(s,r,a))}};function yS(r,s,a,c,d,m,S){return r=r.stateNode,typeof r.shouldComponentUpdate=="function"?r.shouldComponentUpdate(c,m,S):s.prototype&&s.prototype.isPureReactComponent?!gl(a,c)||!gl(d,m):!0}function vS(r,s,a,c){r=s.state,typeof s.componentWillReceiveProps=="function"&&s.componentWillReceiveProps(a,c),typeof s.UNSAFE_componentWillReceiveProps=="function"&&s.UNSAFE_componentWillReceiveProps(a,c),s.state!==r&&bm.enqueueReplaceState(s,s.state,null)}function Qs(r,s){var a=s;if("ref"in s){a={};for(var c in s)c!=="ref"&&(a[c]=s[c])}if(r=r.defaultProps){a===s&&(a=y({},a));for(var d in r)a[d]===void 0&&(a[d]=r[d])}return a}var vd=typeof reportError=="function"?reportError:function(r){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var s=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof r=="object"&&r!==null&&typeof r.message=="string"?String(r.message):String(r),error:r});if(!window.dispatchEvent(s))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",r);return}console.error(r)};function _S(r){vd(r)}function bS(r){console.error(r)}function SS(r){vd(r)}function _d(r,s){try{var a=r.onUncaughtError;a(s.value,{componentStack:s.stack})}catch(c){setTimeout(function(){throw c})}}function xS(r,s,a){try{var c=r.onCaughtError;c(a.value,{componentStack:a.stack,errorBoundary:s.tag===1?s.stateNode:null})}catch(d){setTimeout(function(){throw d})}}function Sm(r,s,a){return a=Oi(a),a.tag=3,a.payload={element:null},a.callback=function(){_d(r,s)},a}function wS(r){return r=Oi(r),r.tag=3,r}function ES(r,s,a,c){var d=a.type.getDerivedStateFromError;if(typeof d=="function"){var m=c.value;r.payload=function(){return d(m)},r.callback=function(){xS(s,a,c)}}var S=a.stateNode;S!==null&&typeof S.componentDidCatch=="function"&&(r.callback=function(){xS(s,a,c),typeof d!="function"&&(Fi===null?Fi=new Set([this]):Fi.add(this));var E=c.stack;this.componentDidCatch(c.value,{componentStack:E!==null?E:""})})}function oN(r,s,a,c,d){if(a.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){if(s=a.alternate,s!==null&&Sl(s,a,d,!0),a=qn.current,a!==null){switch(a.tag){case 13:return Rr===null?Vm():a.alternate===null&&Tt===0&&(Tt=3),a.flags&=-257,a.flags|=65536,a.lanes=d,c===Kp?a.flags|=16384:(s=a.updateQueue,s===null?a.updateQueue=new Set([c]):s.add(c),Wm(r,c,d)),!1;case 22:return a.flags|=65536,c===Kp?a.flags|=16384:(s=a.updateQueue,s===null?(s={transitions:null,markerInstances:null,retryQueue:new Set([c])},a.updateQueue=s):(a=s.retryQueue,a===null?s.retryQueue=new Set([c]):a.add(c)),Wm(r,c,d)),!1}throw Error(i(435,a.tag))}return Wm(r,c,d),Vm(),!1}if(Ze)return s=qn.current,s!==null?((s.flags&65536)===0&&(s.flags|=256),s.flags|=65536,s.lanes=d,c!==Fp&&(r=Error(i(422),{cause:c}),bl(zn(r,a)))):(c!==Fp&&(s=Error(i(423),{cause:c}),bl(zn(s,a))),r=r.current.alternate,r.flags|=65536,d&=-d,r.lanes|=d,c=zn(c,a),d=Sm(r.stateNode,c,d),Jp(r,d),Tt!==4&&(Tt=2)),!1;var m=Error(i(520),{cause:c});if(m=zn(m,a),Bl===null?Bl=[m]:Bl.push(m),Tt!==4&&(Tt=2),s===null)return!0;c=zn(c,a),a=s;do{switch(a.tag){case 3:return a.flags|=65536,r=d&-d,a.lanes|=r,r=Sm(a.stateNode,c,r),Jp(a,r),!1;case 1:if(s=a.type,m=a.stateNode,(a.flags&128)===0&&(typeof s.getDerivedStateFromError=="function"||m!==null&&typeof m.componentDidCatch=="function"&&(Fi===null||!Fi.has(m))))return a.flags|=65536,d&=-d,a.lanes|=d,d=wS(d),ES(d,r,a,c),Jp(a,d),!1}a=a.return}while(a!==null);return!1}var CS=Error(i(461)),Ut=!1;function Kt(r,s,a,c){s.child=r===null?mS(s,null,a,c):Jo(s,r.child,a,c)}function TS(r,s,a,c,d){a=a.render;var m=s.ref;if("ref"in c){var S={};for(var E in c)E!=="ref"&&(S[E]=c[E])}else S=c;return Gs(s),c=im(r,s,a,S,m,d),E=sm(),r!==null&&!Ut?(om(r,s,d),ei(r,s,d)):(Ze&&E&&Bp(s),s.flags|=1,Kt(r,s,c,d),s.child)}function RS(r,s,a,c,d){if(r===null){var m=a.type;return typeof m=="function"&&!$p(m)&&m.defaultProps===void 0&&a.compare===null?(s.tag=15,s.type=m,AS(r,s,m,c,d)):(r=Zu(a.type,null,c,s,s.mode,d),r.ref=s.ref,r.return=s,s.child=r)}if(m=r.child,!Im(r,d)){var S=m.memoizedProps;if(a=a.compare,a=a!==null?a:gl,a(S,c)&&r.ref===s.ref)return ei(r,s,d)}return s.flags|=1,r=Wr(m,c),r.ref=s.ref,r.return=s,s.child=r}function AS(r,s,a,c,d){if(r!==null){var m=r.memoizedProps;if(gl(m,c)&&r.ref===s.ref)if(Ut=!1,s.pendingProps=c=m,Im(r,d))(r.flags&131072)!==0&&(Ut=!0);else return s.lanes=r.lanes,ei(r,s,d)}return xm(r,s,a,c,d)}function IS(r,s,a){var c=s.pendingProps,d=c.children,m=r!==null?r.memoizedState:null;if(c.mode==="hidden"){if((s.flags&128)!==0){if(c=m!==null?m.baseLanes|a:a,r!==null){for(d=s.child=r.child,m=0;d!==null;)m=m|d.lanes|d.childLanes,d=d.sibling;s.childLanes=m&~c}else s.childLanes=0,s.child=null;return DS(r,s,c,a)}if((a&536870912)!==0)s.memoizedState={baseLanes:0,cachePool:null},r!==null&&rd(s,m!==null?m.cachePool:null),m!==null?A0(s,m):tm(),gS(s);else return s.lanes=s.childLanes=536870912,DS(r,s,m!==null?m.baseLanes|a:a,a)}else m!==null?(rd(s,m.cachePool),A0(s,m),Pi(),s.memoizedState=null):(r!==null&&rd(s,null),tm(),Pi());return Kt(r,s,d,a),s.child}function DS(r,s,a,c){var d=Qp();return d=d===null?null:{parent:Lt._currentValue,pool:d},s.memoizedState={baseLanes:a,cachePool:d},r!==null&&rd(s,null),tm(),gS(s),r!==null&&Sl(r,s,c,!0),null}function bd(r,s){var a=s.ref;if(a===null)r!==null&&r.ref!==null&&(s.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(i(284));(r===null||r.ref!==a)&&(s.flags|=4194816)}}function xm(r,s,a,c,d){return Gs(s),a=im(r,s,a,c,void 0,d),c=sm(),r!==null&&!Ut?(om(r,s,d),ei(r,s,d)):(Ze&&c&&Bp(s),s.flags|=1,Kt(r,s,a,d),s.child)}function kS(r,s,a,c,d,m){return Gs(s),s.updateQueue=null,a=D0(s,c,a,d),I0(r),c=sm(),r!==null&&!Ut?(om(r,s,m),ei(r,s,m)):(Ze&&c&&Bp(s),s.flags|=1,Kt(r,s,a,m),s.child)}function NS(r,s,a,c,d){if(Gs(s),s.stateNode===null){var m=Fo,S=a.contextType;typeof S=="object"&&S!==null&&(m=rn(S)),m=new a(c,m),s.memoizedState=m.state!==null&&m.state!==void 0?m.state:null,m.updater=bm,s.stateNode=m,m._reactInternals=s,m=s.stateNode,m.props=c,m.state=s.memoizedState,m.refs={},Xp(s),S=a.contextType,m.context=typeof S=="object"&&S!==null?rn(S):Fo,m.state=s.memoizedState,S=a.getDerivedStateFromProps,typeof S=="function"&&(_m(s,a,S,c),m.state=s.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof m.getSnapshotBeforeUpdate=="function"||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(S=m.state,typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount(),S!==m.state&&bm.enqueueReplaceState(m,m.state,null),Al(s,c,m,d),Rl(),m.state=s.memoizedState),typeof m.componentDidMount=="function"&&(s.flags|=4194308),c=!0}else if(r===null){m=s.stateNode;var E=s.memoizedProps,j=Qs(a,E);m.props=j;var Q=m.context,re=a.contextType;S=Fo,typeof re=="object"&&re!==null&&(S=rn(re));var oe=a.getDerivedStateFromProps;re=typeof oe=="function"||typeof m.getSnapshotBeforeUpdate=="function",E=s.pendingProps!==E,re||typeof m.UNSAFE_componentWillReceiveProps!="function"&&typeof m.componentWillReceiveProps!="function"||(E||Q!==S)&&vS(s,m,c,S),Ni=!1;var Z=s.memoizedState;m.state=Z,Al(s,c,m,d),Rl(),Q=s.memoizedState,E||Z!==Q||Ni?(typeof oe=="function"&&(_m(s,a,oe,c),Q=s.memoizedState),(j=Ni||yS(s,a,j,c,Z,Q,S))?(re||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount()),typeof m.componentDidMount=="function"&&(s.flags|=4194308)):(typeof m.componentDidMount=="function"&&(s.flags|=4194308),s.memoizedProps=c,s.memoizedState=Q),m.props=c,m.state=Q,m.context=S,c=j):(typeof m.componentDidMount=="function"&&(s.flags|=4194308),c=!1)}else{m=s.stateNode,Zp(r,s),S=s.memoizedProps,re=Qs(a,S),m.props=re,oe=s.pendingProps,Z=m.context,Q=a.contextType,j=Fo,typeof Q=="object"&&Q!==null&&(j=rn(Q)),E=a.getDerivedStateFromProps,(Q=typeof E=="function"||typeof m.getSnapshotBeforeUpdate=="function")||typeof m.UNSAFE_componentWillReceiveProps!="function"&&typeof m.componentWillReceiveProps!="function"||(S!==oe||Z!==j)&&vS(s,m,c,j),Ni=!1,Z=s.memoizedState,m.state=Z,Al(s,c,m,d),Rl();var J=s.memoizedState;S!==oe||Z!==J||Ni||r!==null&&r.dependencies!==null&&td(r.dependencies)?(typeof E=="function"&&(_m(s,a,E,c),J=s.memoizedState),(re=Ni||yS(s,a,re,c,Z,J,j)||r!==null&&r.dependencies!==null&&td(r.dependencies))?(Q||typeof m.UNSAFE_componentWillUpdate!="function"&&typeof m.componentWillUpdate!="function"||(typeof m.componentWillUpdate=="function"&&m.componentWillUpdate(c,J,j),typeof m.UNSAFE_componentWillUpdate=="function"&&m.UNSAFE_componentWillUpdate(c,J,j)),typeof m.componentDidUpdate=="function"&&(s.flags|=4),typeof m.getSnapshotBeforeUpdate=="function"&&(s.flags|=1024)):(typeof m.componentDidUpdate!="function"||S===r.memoizedProps&&Z===r.memoizedState||(s.flags|=4),typeof m.getSnapshotBeforeUpdate!="function"||S===r.memoizedProps&&Z===r.memoizedState||(s.flags|=1024),s.memoizedProps=c,s.memoizedState=J),m.props=c,m.state=J,m.context=j,c=re):(typeof m.componentDidUpdate!="function"||S===r.memoizedProps&&Z===r.memoizedState||(s.flags|=4),typeof m.getSnapshotBeforeUpdate!="function"||S===r.memoizedProps&&Z===r.memoizedState||(s.flags|=1024),c=!1)}return m=c,bd(r,s),c=(s.flags&128)!==0,m||c?(m=s.stateNode,a=c&&typeof a.getDerivedStateFromError!="function"?null:m.render(),s.flags|=1,r!==null&&c?(s.child=Jo(s,r.child,null,d),s.child=Jo(s,null,a,d)):Kt(r,s,a,d),s.memoizedState=m.state,r=s.child):r=ei(r,s,d),r}function OS(r,s,a,c){return _l(),s.flags|=256,Kt(r,s,a,c),s.child}var wm={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Em(r){return{baseLanes:r,cachePool:b0()}}function Cm(r,s,a){return r=r!==null?r.childLanes&~a:0,s&&(r|=Vn),r}function MS(r,s,a){var c=s.pendingProps,d=!1,m=(s.flags&128)!==0,S;if((S=m)||(S=r!==null&&r.memoizedState===null?!1:(jt.current&2)!==0),S&&(d=!0,s.flags&=-129),S=(s.flags&32)!==0,s.flags&=-33,r===null){if(Ze){if(d?ji(s):Pi(),Ze){var E=Ct,j;if(j=E){e:{for(j=E,E=Tr;j.nodeType!==8;){if(!E){E=null;break e}if(j=lr(j.nextSibling),j===null){E=null;break e}}E=j}E!==null?(s.memoizedState={dehydrated:E,treeContext:Bs!==null?{id:Yr,overflow:Qr}:null,retryLane:536870912,hydrationErrors:null},j=Cn(18,null,null,0),j.stateNode=E,j.return=s,s.child=j,cn=s,Ct=null,j=!0):j=!1}j||qs(s)}if(E=s.memoizedState,E!==null&&(E=E.dehydrated,E!==null))return lg(E)?s.lanes=32:s.lanes=536870912,null;Jr(s)}return E=c.children,c=c.fallback,d?(Pi(),d=s.mode,E=Sd({mode:"hidden",children:E},d),c=zs(c,d,a,null),E.return=s,c.return=s,E.sibling=c,s.child=E,d=s.child,d.memoizedState=Em(a),d.childLanes=Cm(r,S,a),s.memoizedState=wm,c):(ji(s),Tm(s,E))}if(j=r.memoizedState,j!==null&&(E=j.dehydrated,E!==null)){if(m)s.flags&256?(ji(s),s.flags&=-257,s=Rm(r,s,a)):s.memoizedState!==null?(Pi(),s.child=r.child,s.flags|=128,s=null):(Pi(),d=c.fallback,E=s.mode,c=Sd({mode:"visible",children:c.children},E),d=zs(d,E,a,null),d.flags|=2,c.return=s,d.return=s,c.sibling=d,s.child=c,Jo(s,r.child,null,a),c=s.child,c.memoizedState=Em(a),c.childLanes=Cm(r,S,a),s.memoizedState=wm,s=d);else if(ji(s),lg(E)){if(S=E.nextSibling&&E.nextSibling.dataset,S)var Q=S.dgst;S=Q,c=Error(i(419)),c.stack="",c.digest=S,bl({value:c,source:null,stack:null}),s=Rm(r,s,a)}else if(Ut||Sl(r,s,a,!1),S=(a&r.childLanes)!==0,Ut||S){if(S=dt,S!==null&&(c=a&-a,c=(c&42)!==0?1:al(c),c=(c&(S.suspendedLanes|a))!==0?0:c,c!==0&&c!==j.retryLane))throw j.retryLane=c,Ho(r,c),Dn(S,r,c),CS;E.data==="$?"||Vm(),s=Rm(r,s,a)}else E.data==="$?"?(s.flags|=192,s.child=r.child,s=null):(r=j.treeContext,Ct=lr(E.nextSibling),cn=s,Ze=!0,Fs=null,Tr=!1,r!==null&&(Hn[Fn++]=Yr,Hn[Fn++]=Qr,Hn[Fn++]=Bs,Yr=r.id,Qr=r.overflow,Bs=s),s=Tm(s,c.children),s.flags|=4096);return s}return d?(Pi(),d=c.fallback,E=s.mode,j=r.child,Q=j.sibling,c=Wr(j,{mode:"hidden",children:c.children}),c.subtreeFlags=j.subtreeFlags&65011712,Q!==null?d=Wr(Q,d):(d=zs(d,E,a,null),d.flags|=2),d.return=s,c.return=s,c.sibling=d,s.child=c,c=d,d=s.child,E=r.child.memoizedState,E===null?E=Em(a):(j=E.cachePool,j!==null?(Q=Lt._currentValue,j=j.parent!==Q?{parent:Q,pool:Q}:j):j=b0(),E={baseLanes:E.baseLanes|a,cachePool:j}),d.memoizedState=E,d.childLanes=Cm(r,S,a),s.memoizedState=wm,c):(ji(s),a=r.child,r=a.sibling,a=Wr(a,{mode:"visible",children:c.children}),a.return=s,a.sibling=null,r!==null&&(S=s.deletions,S===null?(s.deletions=[r],s.flags|=16):S.push(r)),s.child=a,s.memoizedState=null,a)}function Tm(r,s){return s=Sd({mode:"visible",children:s},r.mode),s.return=r,r.child=s}function Sd(r,s){return r=Cn(22,r,null,s),r.lanes=0,r.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},r}function Rm(r,s,a){return Jo(s,r.child,null,a),r=Tm(s,s.pendingProps.children),r.flags|=2,s.memoizedState=null,r}function LS(r,s,a){r.lanes|=s;var c=r.alternate;c!==null&&(c.lanes|=s),Vp(r.return,s,a)}function Am(r,s,a,c,d){var m=r.memoizedState;m===null?r.memoizedState={isBackwards:s,rendering:null,renderingStartTime:0,last:c,tail:a,tailMode:d}:(m.isBackwards=s,m.rendering=null,m.renderingStartTime=0,m.last=c,m.tail=a,m.tailMode=d)}function jS(r,s,a){var c=s.pendingProps,d=c.revealOrder,m=c.tail;if(Kt(r,s,c.children,a),c=jt.current,(c&2)!==0)c=c&1|2,s.flags|=128;else{if(r!==null&&(r.flags&128)!==0)e:for(r=s.child;r!==null;){if(r.tag===13)r.memoizedState!==null&&LS(r,a,s);else if(r.tag===19)LS(r,a,s);else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===s)break e;for(;r.sibling===null;){if(r.return===null||r.return===s)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}c&=1}switch(ie(jt,c),d){case"forwards":for(a=s.child,d=null;a!==null;)r=a.alternate,r!==null&&yd(r)===null&&(d=a),a=a.sibling;a=d,a===null?(d=s.child,s.child=null):(d=a.sibling,a.sibling=null),Am(s,!1,d,a,m);break;case"backwards":for(a=null,d=s.child,s.child=null;d!==null;){if(r=d.alternate,r!==null&&yd(r)===null){s.child=d;break}r=d.sibling,d.sibling=a,a=d,d=r}Am(s,!0,a,null,m);break;case"together":Am(s,!1,null,null,void 0);break;default:s.memoizedState=null}return s.child}function ei(r,s,a){if(r!==null&&(s.dependencies=r.dependencies),Hi|=s.lanes,(a&s.childLanes)===0)if(r!==null){if(Sl(r,s,a,!1),(a&s.childLanes)===0)return null}else return null;if(r!==null&&s.child!==r.child)throw Error(i(153));if(s.child!==null){for(r=s.child,a=Wr(r,r.pendingProps),s.child=a,a.return=s;r.sibling!==null;)r=r.sibling,a=a.sibling=Wr(r,r.pendingProps),a.return=s;a.sibling=null}return s.child}function Im(r,s){return(r.lanes&s)!==0?!0:(r=r.dependencies,!!(r!==null&&td(r)))}function aN(r,s,a){switch(s.tag){case 3:be(s,s.stateNode.containerInfo),ki(s,Lt,r.memoizedState.cache),_l();break;case 27:case 5:$e(s);break;case 4:be(s,s.stateNode.containerInfo);break;case 10:ki(s,s.type,s.memoizedProps.value);break;case 13:var c=s.memoizedState;if(c!==null)return c.dehydrated!==null?(ji(s),s.flags|=128,null):(a&s.child.childLanes)!==0?MS(r,s,a):(ji(s),r=ei(r,s,a),r!==null?r.sibling:null);ji(s);break;case 19:var d=(r.flags&128)!==0;if(c=(a&s.childLanes)!==0,c||(Sl(r,s,a,!1),c=(a&s.childLanes)!==0),d){if(c)return jS(r,s,a);s.flags|=128}if(d=s.memoizedState,d!==null&&(d.rendering=null,d.tail=null,d.lastEffect=null),ie(jt,jt.current),c)break;return null;case 22:case 23:return s.lanes=0,IS(r,s,a);case 24:ki(s,Lt,r.memoizedState.cache)}return ei(r,s,a)}function PS(r,s,a){if(r!==null)if(r.memoizedProps!==s.pendingProps)Ut=!0;else{if(!Im(r,a)&&(s.flags&128)===0)return Ut=!1,aN(r,s,a);Ut=(r.flags&131072)!==0}else Ut=!1,Ze&&(s.flags&1048576)!==0&&h0(s,ed,s.index);switch(s.lanes=0,s.tag){case 16:e:{r=s.pendingProps;var c=s.elementType,d=c._init;if(c=d(c._payload),s.type=c,typeof c=="function")$p(c)?(r=Qs(c,r),s.tag=1,s=NS(null,s,c,r,a)):(s.tag=0,s=xm(null,s,c,r,a));else{if(c!=null){if(d=c.$$typeof,d===I){s.tag=11,s=TS(null,s,c,r,a);break e}else if(d===L){s.tag=14,s=RS(null,s,c,r,a);break e}}throw s=te(c)||c,Error(i(306,s,""))}}return s;case 0:return xm(r,s,s.type,s.pendingProps,a);case 1:return c=s.type,d=Qs(c,s.pendingProps),NS(r,s,c,d,a);case 3:e:{if(be(s,s.stateNode.containerInfo),r===null)throw Error(i(387));c=s.pendingProps;var m=s.memoizedState;d=m.element,Zp(r,s),Al(s,c,null,a);var S=s.memoizedState;if(c=S.cache,ki(s,Lt,c),c!==m.cache&&Gp(s,[Lt],a,!0),Rl(),c=S.element,m.isDehydrated)if(m={element:c,isDehydrated:!1,cache:S.cache},s.updateQueue.baseState=m,s.memoizedState=m,s.flags&256){s=OS(r,s,c,a);break e}else if(c!==d){d=zn(Error(i(424)),s),bl(d),s=OS(r,s,c,a);break e}else{switch(r=s.stateNode.containerInfo,r.nodeType){case 9:r=r.body;break;default:r=r.nodeName==="HTML"?r.ownerDocument.body:r}for(Ct=lr(r.firstChild),cn=s,Ze=!0,Fs=null,Tr=!0,a=mS(s,null,c,a),s.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(_l(),c===d){s=ei(r,s,a);break e}Kt(r,s,c,a)}s=s.child}return s;case 26:return bd(r,s),r===null?(a=Bx(s.type,null,s.pendingProps,null))?s.memoizedState=a:Ze||(a=s.type,r=s.pendingProps,c=Ld(pe.current).createElement(a),c[ce]=s,c[fe]=r,Zt(c,a,r),Me(c),s.stateNode=c):s.memoizedState=Bx(s.type,r.memoizedProps,s.pendingProps,r.memoizedState),null;case 27:return $e(s),r===null&&Ze&&(c=s.stateNode=$x(s.type,s.pendingProps,pe.current),cn=s,Tr=!0,d=Ct,Gi(s.type)?(cg=d,Ct=lr(c.firstChild)):Ct=d),Kt(r,s,s.pendingProps.children,a),bd(r,s),r===null&&(s.flags|=4194304),s.child;case 5:return r===null&&Ze&&((d=c=Ct)&&(c=LN(c,s.type,s.pendingProps,Tr),c!==null?(s.stateNode=c,cn=s,Ct=lr(c.firstChild),Tr=!1,d=!0):d=!1),d||qs(s)),$e(s),d=s.type,m=s.pendingProps,S=r!==null?r.memoizedProps:null,c=m.children,sg(d,m)?c=null:S!==null&&sg(d,S)&&(s.flags|=32),s.memoizedState!==null&&(d=im(r,s,Jk,null,null,a),Kl._currentValue=d),bd(r,s),Kt(r,s,c,a),s.child;case 6:return r===null&&Ze&&((r=a=Ct)&&(a=jN(a,s.pendingProps,Tr),a!==null?(s.stateNode=a,cn=s,Ct=null,r=!0):r=!1),r||qs(s)),null;case 13:return MS(r,s,a);case 4:return be(s,s.stateNode.containerInfo),c=s.pendingProps,r===null?s.child=Jo(s,null,c,a):Kt(r,s,c,a),s.child;case 11:return TS(r,s,s.type,s.pendingProps,a);case 7:return Kt(r,s,s.pendingProps,a),s.child;case 8:return Kt(r,s,s.pendingProps.children,a),s.child;case 12:return Kt(r,s,s.pendingProps.children,a),s.child;case 10:return c=s.pendingProps,ki(s,s.type,c.value),Kt(r,s,c.children,a),s.child;case 9:return d=s.type._context,c=s.pendingProps.children,Gs(s),d=rn(d),c=c(d),s.flags|=1,Kt(r,s,c,a),s.child;case 14:return RS(r,s,s.type,s.pendingProps,a);case 15:return AS(r,s,s.type,s.pendingProps,a);case 19:return jS(r,s,a);case 31:return c=s.pendingProps,a=s.mode,c={mode:c.mode,children:c.children},r===null?(a=Sd(c,a),a.ref=s.ref,s.child=a,a.return=s,s=a):(a=Wr(r.child,c),a.ref=s.ref,s.child=a,a.return=s,s=a),s;case 22:return IS(r,s,a);case 24:return Gs(s),c=rn(Lt),r===null?(d=Qp(),d===null&&(d=dt,m=Wp(),d.pooledCache=m,m.refCount++,m!==null&&(d.pooledCacheLanes|=a),d=m),s.memoizedState={parent:c,cache:d},Xp(s),ki(s,Lt,d)):((r.lanes&a)!==0&&(Zp(r,s),Al(s,null,null,a),Rl()),d=r.memoizedState,m=s.memoizedState,d.parent!==c?(d={parent:c,cache:c},s.memoizedState=d,s.lanes===0&&(s.memoizedState=s.updateQueue.baseState=d),ki(s,Lt,c)):(c=m.cache,ki(s,Lt,c),c!==d.cache&&Gp(s,[Lt],a,!0))),Kt(r,s,s.pendingProps.children,a),s.child;case 29:throw s.pendingProps}throw Error(i(156,s.tag))}function ti(r){r.flags|=4}function $S(r,s){if(s.type!=="stylesheet"||(s.state.loading&4)!==0)r.flags&=-16777217;else if(r.flags|=16777216,!Gx(s)){if(s=qn.current,s!==null&&((Ye&4194048)===Ye?Rr!==null:(Ye&62914560)!==Ye&&(Ye&536870912)===0||s!==Rr))throw Cl=Kp,S0;r.flags|=8192}}function xd(r,s){s!==null&&(r.flags|=4),r.flags&16384&&(s=r.tag!==22?ju():536870912,r.lanes|=s,ra|=s)}function Ll(r,s){if(!Ze)switch(r.tailMode){case"hidden":s=r.tail;for(var a=null;s!==null;)s.alternate!==null&&(a=s),s=s.sibling;a===null?r.tail=null:a.sibling=null;break;case"collapsed":a=r.tail;for(var c=null;a!==null;)a.alternate!==null&&(c=a),a=a.sibling;c===null?s||r.tail===null?r.tail=null:r.tail.sibling=null:c.sibling=null}}function St(r){var s=r.alternate!==null&&r.alternate.child===r.child,a=0,c=0;if(s)for(var d=r.child;d!==null;)a|=d.lanes|d.childLanes,c|=d.subtreeFlags&65011712,c|=d.flags&65011712,d.return=r,d=d.sibling;else for(d=r.child;d!==null;)a|=d.lanes|d.childLanes,c|=d.subtreeFlags,c|=d.flags,d.return=r,d=d.sibling;return r.subtreeFlags|=c,r.childLanes=a,s}function lN(r,s,a){var c=s.pendingProps;switch(Hp(s),s.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return St(s),null;case 1:return St(s),null;case 3:return a=s.stateNode,c=null,r!==null&&(c=r.memoizedState.cache),s.memoizedState.cache!==c&&(s.flags|=2048),Xr(Lt),De(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(r===null||r.child===null)&&(vl(s)?ti(s):r===null||r.memoizedState.isDehydrated&&(s.flags&256)===0||(s.flags|=1024,g0())),St(s),null;case 26:return a=s.memoizedState,r===null?(ti(s),a!==null?(St(s),$S(s,a)):(St(s),s.flags&=-16777217)):a?a!==r.memoizedState?(ti(s),St(s),$S(s,a)):(St(s),s.flags&=-16777217):(r.memoizedProps!==c&&ti(s),St(s),s.flags&=-16777217),null;case 27:vt(s),a=pe.current;var d=s.type;if(r!==null&&s.stateNode!=null)r.memoizedProps!==c&&ti(s);else{if(!c){if(s.stateNode===null)throw Error(i(166));return St(s),null}r=de.current,vl(s)?p0(s):(r=$x(d,c,a),s.stateNode=r,ti(s))}return St(s),null;case 5:if(vt(s),a=s.type,r!==null&&s.stateNode!=null)r.memoizedProps!==c&&ti(s);else{if(!c){if(s.stateNode===null)throw Error(i(166));return St(s),null}if(r=de.current,vl(s))p0(s);else{switch(d=Ld(pe.current),r){case 1:r=d.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:r=d.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":r=d.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":r=d.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":r=d.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof c.is=="string"?d.createElement("select",{is:c.is}):d.createElement("select"),c.multiple?r.multiple=!0:c.size&&(r.size=c.size);break;default:r=typeof c.is=="string"?d.createElement(a,{is:c.is}):d.createElement(a)}}r[ce]=s,r[fe]=c;e:for(d=s.child;d!==null;){if(d.tag===5||d.tag===6)r.appendChild(d.stateNode);else if(d.tag!==4&&d.tag!==27&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===s)break e;for(;d.sibling===null;){if(d.return===null||d.return===s)break e;d=d.return}d.sibling.return=d.return,d=d.sibling}s.stateNode=r;e:switch(Zt(r,a,c),a){case"button":case"input":case"select":case"textarea":r=!!c.autoFocus;break e;case"img":r=!0;break e;default:r=!1}r&&ti(s)}}return St(s),s.flags&=-16777217,null;case 6:if(r&&s.stateNode!=null)r.memoizedProps!==c&&ti(s);else{if(typeof c!="string"&&s.stateNode===null)throw Error(i(166));if(r=pe.current,vl(s)){if(r=s.stateNode,a=s.memoizedProps,c=null,d=cn,d!==null)switch(d.tag){case 27:case 5:c=d.memoizedProps}r[ce]=s,r=!!(r.nodeValue===a||c!==null&&c.suppressHydrationWarning===!0||kx(r.nodeValue,a)),r||qs(s)}else r=Ld(r).createTextNode(c),r[ce]=s,s.stateNode=r}return St(s),null;case 13:if(c=s.memoizedState,r===null||r.memoizedState!==null&&r.memoizedState.dehydrated!==null){if(d=vl(s),c!==null&&c.dehydrated!==null){if(r===null){if(!d)throw Error(i(318));if(d=s.memoizedState,d=d!==null?d.dehydrated:null,!d)throw Error(i(317));d[ce]=s}else _l(),(s.flags&128)===0&&(s.memoizedState=null),s.flags|=4;St(s),d=!1}else d=g0(),r!==null&&r.memoizedState!==null&&(r.memoizedState.hydrationErrors=d),d=!0;if(!d)return s.flags&256?(Jr(s),s):(Jr(s),null)}if(Jr(s),(s.flags&128)!==0)return s.lanes=a,s;if(a=c!==null,r=r!==null&&r.memoizedState!==null,a){c=s.child,d=null,c.alternate!==null&&c.alternate.memoizedState!==null&&c.alternate.memoizedState.cachePool!==null&&(d=c.alternate.memoizedState.cachePool.pool);var m=null;c.memoizedState!==null&&c.memoizedState.cachePool!==null&&(m=c.memoizedState.cachePool.pool),m!==d&&(c.flags|=2048)}return a!==r&&a&&(s.child.flags|=8192),xd(s,s.updateQueue),St(s),null;case 4:return De(),r===null&&eg(s.stateNode.containerInfo),St(s),null;case 10:return Xr(s.type),St(s),null;case 19:if(le(jt),d=s.memoizedState,d===null)return St(s),null;if(c=(s.flags&128)!==0,m=d.rendering,m===null)if(c)Ll(d,!1);else{if(Tt!==0||r!==null&&(r.flags&128)!==0)for(r=s.child;r!==null;){if(m=yd(r),m!==null){for(s.flags|=128,Ll(d,!1),r=m.updateQueue,s.updateQueue=r,xd(s,r),s.subtreeFlags=0,r=a,a=s.child;a!==null;)f0(a,r),a=a.sibling;return ie(jt,jt.current&1|2),s.child}r=r.sibling}d.tail!==null&&Yt()>Cd&&(s.flags|=128,c=!0,Ll(d,!1),s.lanes=4194304)}else{if(!c)if(r=yd(m),r!==null){if(s.flags|=128,c=!0,r=r.updateQueue,s.updateQueue=r,xd(s,r),Ll(d,!0),d.tail===null&&d.tailMode==="hidden"&&!m.alternate&&!Ze)return St(s),null}else 2*Yt()-d.renderingStartTime>Cd&&a!==536870912&&(s.flags|=128,c=!0,Ll(d,!1),s.lanes=4194304);d.isBackwards?(m.sibling=s.child,s.child=m):(r=d.last,r!==null?r.sibling=m:s.child=m,d.last=m)}return d.tail!==null?(s=d.tail,d.rendering=s,d.tail=s.sibling,d.renderingStartTime=Yt(),s.sibling=null,r=jt.current,ie(jt,c?r&1|2:r&1),s):(St(s),null);case 22:case 23:return Jr(s),nm(),c=s.memoizedState!==null,r!==null?r.memoizedState!==null!==c&&(s.flags|=8192):c&&(s.flags|=8192),c?(a&536870912)!==0&&(s.flags&128)===0&&(St(s),s.subtreeFlags&6&&(s.flags|=8192)):St(s),a=s.updateQueue,a!==null&&xd(s,a.retryQueue),a=null,r!==null&&r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(a=r.memoizedState.cachePool.pool),c=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(c=s.memoizedState.cachePool.pool),c!==a&&(s.flags|=2048),r!==null&&le(Ws),null;case 24:return a=null,r!==null&&(a=r.memoizedState.cache),s.memoizedState.cache!==a&&(s.flags|=2048),Xr(Lt),St(s),null;case 25:return null;case 30:return null}throw Error(i(156,s.tag))}function cN(r,s){switch(Hp(s),s.tag){case 1:return r=s.flags,r&65536?(s.flags=r&-65537|128,s):null;case 3:return Xr(Lt),De(),r=s.flags,(r&65536)!==0&&(r&128)===0?(s.flags=r&-65537|128,s):null;case 26:case 27:case 5:return vt(s),null;case 13:if(Jr(s),r=s.memoizedState,r!==null&&r.dehydrated!==null){if(s.alternate===null)throw Error(i(340));_l()}return r=s.flags,r&65536?(s.flags=r&-65537|128,s):null;case 19:return le(jt),null;case 4:return De(),null;case 10:return Xr(s.type),null;case 22:case 23:return Jr(s),nm(),r!==null&&le(Ws),r=s.flags,r&65536?(s.flags=r&-65537|128,s):null;case 24:return Xr(Lt),null;case 25:return null;default:return null}}function US(r,s){switch(Hp(s),s.tag){case 3:Xr(Lt),De();break;case 26:case 27:case 5:vt(s);break;case 4:De();break;case 13:Jr(s);break;case 19:le(jt);break;case 10:Xr(s.type);break;case 22:case 23:Jr(s),nm(),r!==null&&le(Ws);break;case 24:Xr(Lt)}}function jl(r,s){try{var a=s.updateQueue,c=a!==null?a.lastEffect:null;if(c!==null){var d=c.next;a=d;do{if((a.tag&r)===r){c=void 0;var m=a.create,S=a.inst;c=m(),S.destroy=c}a=a.next}while(a!==d)}}catch(E){ut(s,s.return,E)}}function $i(r,s,a){try{var c=s.updateQueue,d=c!==null?c.lastEffect:null;if(d!==null){var m=d.next;c=m;do{if((c.tag&r)===r){var S=c.inst,E=S.destroy;if(E!==void 0){S.destroy=void 0,d=s;var j=a,Q=E;try{Q()}catch(re){ut(d,j,re)}}}c=c.next}while(c!==m)}}catch(re){ut(s,s.return,re)}}function zS(r){var s=r.updateQueue;if(s!==null){var a=r.stateNode;try{R0(s,a)}catch(c){ut(r,r.return,c)}}}function BS(r,s,a){a.props=Qs(r.type,r.memoizedProps),a.state=r.memoizedState;try{a.componentWillUnmount()}catch(c){ut(r,s,c)}}function Pl(r,s){try{var a=r.ref;if(a!==null){switch(r.tag){case 26:case 27:case 5:var c=r.stateNode;break;case 30:c=r.stateNode;break;default:c=r.stateNode}typeof a=="function"?r.refCleanup=a(c):a.current=c}}catch(d){ut(r,s,d)}}function Ar(r,s){var a=r.ref,c=r.refCleanup;if(a!==null)if(typeof c=="function")try{c()}catch(d){ut(r,s,d)}finally{r.refCleanup=null,r=r.alternate,r!=null&&(r.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(d){ut(r,s,d)}else a.current=null}function HS(r){var s=r.type,a=r.memoizedProps,c=r.stateNode;try{e:switch(s){case"button":case"input":case"select":case"textarea":a.autoFocus&&c.focus();break e;case"img":a.src?c.src=a.src:a.srcSet&&(c.srcset=a.srcSet)}}catch(d){ut(r,r.return,d)}}function Dm(r,s,a){try{var c=r.stateNode;DN(c,r.type,a,s),c[fe]=s}catch(d){ut(r,r.return,d)}}function FS(r){return r.tag===5||r.tag===3||r.tag===26||r.tag===27&&Gi(r.type)||r.tag===4}function km(r){e:for(;;){for(;r.sibling===null;){if(r.return===null||FS(r.return))return null;r=r.return}for(r.sibling.return=r.return,r=r.sibling;r.tag!==5&&r.tag!==6&&r.tag!==18;){if(r.tag===27&&Gi(r.type)||r.flags&2||r.child===null||r.tag===4)continue e;r.child.return=r,r=r.child}if(!(r.flags&2))return r.stateNode}}function Nm(r,s,a){var c=r.tag;if(c===5||c===6)r=r.stateNode,s?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(r,s):(s=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,s.appendChild(r),a=a._reactRootContainer,a!=null||s.onclick!==null||(s.onclick=Md));else if(c!==4&&(c===27&&Gi(r.type)&&(a=r.stateNode,s=null),r=r.child,r!==null))for(Nm(r,s,a),r=r.sibling;r!==null;)Nm(r,s,a),r=r.sibling}function wd(r,s,a){var c=r.tag;if(c===5||c===6)r=r.stateNode,s?a.insertBefore(r,s):a.appendChild(r);else if(c!==4&&(c===27&&Gi(r.type)&&(a=r.stateNode),r=r.child,r!==null))for(wd(r,s,a),r=r.sibling;r!==null;)wd(r,s,a),r=r.sibling}function qS(r){var s=r.stateNode,a=r.memoizedProps;try{for(var c=r.type,d=s.attributes;d.length;)s.removeAttributeNode(d[0]);Zt(s,c,a),s[ce]=r,s[fe]=a}catch(m){ut(r,r.return,m)}}var ni=!1,Dt=!1,Om=!1,VS=typeof WeakSet=="function"?WeakSet:Set,zt=null;function uN(r,s){if(r=r.containerInfo,rg=Bd,r=n0(r),kp(r)){if("selectionStart"in r)var a={start:r.selectionStart,end:r.selectionEnd};else e:{a=(a=r.ownerDocument)&&a.defaultView||window;var c=a.getSelection&&a.getSelection();if(c&&c.rangeCount!==0){a=c.anchorNode;var d=c.anchorOffset,m=c.focusNode;c=c.focusOffset;try{a.nodeType,m.nodeType}catch{a=null;break e}var S=0,E=-1,j=-1,Q=0,re=0,oe=r,Z=null;t:for(;;){for(var J;oe!==a||d!==0&&oe.nodeType!==3||(E=S+d),oe!==m||c!==0&&oe.nodeType!==3||(j=S+c),oe.nodeType===3&&(S+=oe.nodeValue.length),(J=oe.firstChild)!==null;)Z=oe,oe=J;for(;;){if(oe===r)break t;if(Z===a&&++Q===d&&(E=S),Z===m&&++re===c&&(j=S),(J=oe.nextSibling)!==null)break;oe=Z,Z=oe.parentNode}oe=J}a=E===-1||j===-1?null:{start:E,end:j}}else a=null}a=a||{start:0,end:0}}else a=null;for(ig={focusedElem:r,selectionRange:a},Bd=!1,zt=s;zt!==null;)if(s=zt,r=s.child,(s.subtreeFlags&1024)!==0&&r!==null)r.return=s,zt=r;else for(;zt!==null;){switch(s=zt,m=s.alternate,r=s.flags,s.tag){case 0:break;case 11:case 15:break;case 1:if((r&1024)!==0&&m!==null){r=void 0,a=s,d=m.memoizedProps,m=m.memoizedState,c=a.stateNode;try{var Oe=Qs(a.type,d,a.elementType===a.type);r=c.getSnapshotBeforeUpdate(Oe,m),c.__reactInternalSnapshotBeforeUpdate=r}catch(Re){ut(a,a.return,Re)}}break;case 3:if((r&1024)!==0){if(r=s.stateNode.containerInfo,a=r.nodeType,a===9)ag(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":ag(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((r&1024)!==0)throw Error(i(163))}if(r=s.sibling,r!==null){r.return=s.return,zt=r;break}zt=s.return}}function GS(r,s,a){var c=a.flags;switch(a.tag){case 0:case 11:case 15:Ui(r,a),c&4&&jl(5,a);break;case 1:if(Ui(r,a),c&4)if(r=a.stateNode,s===null)try{r.componentDidMount()}catch(S){ut(a,a.return,S)}else{var d=Qs(a.type,s.memoizedProps);s=s.memoizedState;try{r.componentDidUpdate(d,s,r.__reactInternalSnapshotBeforeUpdate)}catch(S){ut(a,a.return,S)}}c&64&&zS(a),c&512&&Pl(a,a.return);break;case 3:if(Ui(r,a),c&64&&(r=a.updateQueue,r!==null)){if(s=null,a.child!==null)switch(a.child.tag){case 27:case 5:s=a.child.stateNode;break;case 1:s=a.child.stateNode}try{R0(r,s)}catch(S){ut(a,a.return,S)}}break;case 27:s===null&&c&4&&qS(a);case 26:case 5:Ui(r,a),s===null&&c&4&&HS(a),c&512&&Pl(a,a.return);break;case 12:Ui(r,a);break;case 13:Ui(r,a),c&4&&QS(r,a),c&64&&(r=a.memoizedState,r!==null&&(r=r.dehydrated,r!==null&&(a=_N.bind(null,a),PN(r,a))));break;case 22:if(c=a.memoizedState!==null||ni,!c){s=s!==null&&s.memoizedState!==null||Dt,d=ni;var m=Dt;ni=c,(Dt=s)&&!m?zi(r,a,(a.subtreeFlags&8772)!==0):Ui(r,a),ni=d,Dt=m}break;case 30:break;default:Ui(r,a)}}function WS(r){var s=r.alternate;s!==null&&(r.alternate=null,WS(s)),r.child=null,r.deletions=null,r.sibling=null,r.tag===5&&(s=r.stateNode,s!==null&&Se(s)),r.stateNode=null,r.return=null,r.dependencies=null,r.memoizedProps=null,r.memoizedState=null,r.pendingProps=null,r.stateNode=null,r.updateQueue=null}var yt=null,vn=!1;function ri(r,s,a){for(a=a.child;a!==null;)YS(r,s,a),a=a.sibling}function YS(r,s,a){if(_t&&typeof _t.onCommitFiberUnmount=="function")try{_t.onCommitFiberUnmount(pn,a)}catch{}switch(a.tag){case 26:Dt||Ar(a,s),ri(r,s,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Dt||Ar(a,s);var c=yt,d=vn;Gi(a.type)&&(yt=a.stateNode,vn=!1),ri(r,s,a),Gl(a.stateNode),yt=c,vn=d;break;case 5:Dt||Ar(a,s);case 6:if(c=yt,d=vn,yt=null,ri(r,s,a),yt=c,vn=d,yt!==null)if(vn)try{(yt.nodeType===9?yt.body:yt.nodeName==="HTML"?yt.ownerDocument.body:yt).removeChild(a.stateNode)}catch(m){ut(a,s,m)}else try{yt.removeChild(a.stateNode)}catch(m){ut(a,s,m)}break;case 18:yt!==null&&(vn?(r=yt,jx(r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r,a.stateNode),ec(r)):jx(yt,a.stateNode));break;case 4:c=yt,d=vn,yt=a.stateNode.containerInfo,vn=!0,ri(r,s,a),yt=c,vn=d;break;case 0:case 11:case 14:case 15:Dt||$i(2,a,s),Dt||$i(4,a,s),ri(r,s,a);break;case 1:Dt||(Ar(a,s),c=a.stateNode,typeof c.componentWillUnmount=="function"&&BS(a,s,c)),ri(r,s,a);break;case 21:ri(r,s,a);break;case 22:Dt=(c=Dt)||a.memoizedState!==null,ri(r,s,a),Dt=c;break;default:ri(r,s,a)}}function QS(r,s){if(s.memoizedState===null&&(r=s.alternate,r!==null&&(r=r.memoizedState,r!==null&&(r=r.dehydrated,r!==null))))try{ec(r)}catch(a){ut(s,s.return,a)}}function dN(r){switch(r.tag){case 13:case 19:var s=r.stateNode;return s===null&&(s=r.stateNode=new VS),s;case 22:return r=r.stateNode,s=r._retryCache,s===null&&(s=r._retryCache=new VS),s;default:throw Error(i(435,r.tag))}}function Mm(r,s){var a=dN(r);s.forEach(function(c){var d=bN.bind(null,r,c);a.has(c)||(a.add(c),c.then(d,d))})}function Tn(r,s){var a=s.deletions;if(a!==null)for(var c=0;c<a.length;c++){var d=a[c],m=r,S=s,E=S;e:for(;E!==null;){switch(E.tag){case 27:if(Gi(E.type)){yt=E.stateNode,vn=!1;break e}break;case 5:yt=E.stateNode,vn=!1;break e;case 3:case 4:yt=E.stateNode.containerInfo,vn=!0;break e}E=E.return}if(yt===null)throw Error(i(160));YS(m,S,d),yt=null,vn=!1,m=d.alternate,m!==null&&(m.return=null),d.return=null}if(s.subtreeFlags&13878)for(s=s.child;s!==null;)KS(s,r),s=s.sibling}var ar=null;function KS(r,s){var a=r.alternate,c=r.flags;switch(r.tag){case 0:case 11:case 14:case 15:Tn(s,r),Rn(r),c&4&&($i(3,r,r.return),jl(3,r),$i(5,r,r.return));break;case 1:Tn(s,r),Rn(r),c&512&&(Dt||a===null||Ar(a,a.return)),c&64&&ni&&(r=r.updateQueue,r!==null&&(c=r.callbacks,c!==null&&(a=r.shared.hiddenCallbacks,r.shared.hiddenCallbacks=a===null?c:a.concat(c))));break;case 26:var d=ar;if(Tn(s,r),Rn(r),c&512&&(Dt||a===null||Ar(a,a.return)),c&4){var m=a!==null?a.memoizedState:null;if(c=r.memoizedState,a===null)if(c===null)if(r.stateNode===null){e:{c=r.type,a=r.memoizedProps,d=d.ownerDocument||d;t:switch(c){case"title":m=d.getElementsByTagName("title")[0],(!m||m[_e]||m[ce]||m.namespaceURI==="http://www.w3.org/2000/svg"||m.hasAttribute("itemprop"))&&(m=d.createElement(c),d.head.insertBefore(m,d.querySelector("head > title"))),Zt(m,c,a),m[ce]=r,Me(m),c=m;break e;case"link":var S=qx("link","href",d).get(c+(a.href||""));if(S){for(var E=0;E<S.length;E++)if(m=S[E],m.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&m.getAttribute("rel")===(a.rel==null?null:a.rel)&&m.getAttribute("title")===(a.title==null?null:a.title)&&m.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){S.splice(E,1);break t}}m=d.createElement(c),Zt(m,c,a),d.head.appendChild(m);break;case"meta":if(S=qx("meta","content",d).get(c+(a.content||""))){for(E=0;E<S.length;E++)if(m=S[E],m.getAttribute("content")===(a.content==null?null:""+a.content)&&m.getAttribute("name")===(a.name==null?null:a.name)&&m.getAttribute("property")===(a.property==null?null:a.property)&&m.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&m.getAttribute("charset")===(a.charSet==null?null:a.charSet)){S.splice(E,1);break t}}m=d.createElement(c),Zt(m,c,a),d.head.appendChild(m);break;default:throw Error(i(468,c))}m[ce]=r,Me(m),c=m}r.stateNode=c}else Vx(d,r.type,r.stateNode);else r.stateNode=Fx(d,c,r.memoizedProps);else m!==c?(m===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):m.count--,c===null?Vx(d,r.type,r.stateNode):Fx(d,c,r.memoizedProps)):c===null&&r.stateNode!==null&&Dm(r,r.memoizedProps,a.memoizedProps)}break;case 27:Tn(s,r),Rn(r),c&512&&(Dt||a===null||Ar(a,a.return)),a!==null&&c&4&&Dm(r,r.memoizedProps,a.memoizedProps);break;case 5:if(Tn(s,r),Rn(r),c&512&&(Dt||a===null||Ar(a,a.return)),r.flags&32){d=r.stateNode;try{Lo(d,"")}catch(J){ut(r,r.return,J)}}c&4&&r.stateNode!=null&&(d=r.memoizedProps,Dm(r,d,a!==null?a.memoizedProps:d)),c&1024&&(Om=!0);break;case 6:if(Tn(s,r),Rn(r),c&4){if(r.stateNode===null)throw Error(i(162));c=r.memoizedProps,a=r.stateNode;try{a.nodeValue=c}catch(J){ut(r,r.return,J)}}break;case 3:if($d=null,d=ar,ar=jd(s.containerInfo),Tn(s,r),ar=d,Rn(r),c&4&&a!==null&&a.memoizedState.isDehydrated)try{ec(s.containerInfo)}catch(J){ut(r,r.return,J)}Om&&(Om=!1,XS(r));break;case 4:c=ar,ar=jd(r.stateNode.containerInfo),Tn(s,r),Rn(r),ar=c;break;case 12:Tn(s,r),Rn(r);break;case 13:Tn(s,r),Rn(r),r.child.flags&8192&&r.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(zm=Yt()),c&4&&(c=r.updateQueue,c!==null&&(r.updateQueue=null,Mm(r,c)));break;case 22:d=r.memoizedState!==null;var j=a!==null&&a.memoizedState!==null,Q=ni,re=Dt;if(ni=Q||d,Dt=re||j,Tn(s,r),Dt=re,ni=Q,Rn(r),c&8192)e:for(s=r.stateNode,s._visibility=d?s._visibility&-2:s._visibility|1,d&&(a===null||j||ni||Dt||Ks(r)),a=null,s=r;;){if(s.tag===5||s.tag===26){if(a===null){j=a=s;try{if(m=j.stateNode,d)S=m.style,typeof S.setProperty=="function"?S.setProperty("display","none","important"):S.display="none";else{E=j.stateNode;var oe=j.memoizedProps.style,Z=oe!=null&&oe.hasOwnProperty("display")?oe.display:null;E.style.display=Z==null||typeof Z=="boolean"?"":(""+Z).trim()}}catch(J){ut(j,j.return,J)}}}else if(s.tag===6){if(a===null){j=s;try{j.stateNode.nodeValue=d?"":j.memoizedProps}catch(J){ut(j,j.return,J)}}}else if((s.tag!==22&&s.tag!==23||s.memoizedState===null||s===r)&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===r)break e;for(;s.sibling===null;){if(s.return===null||s.return===r)break e;a===s&&(a=null),s=s.return}a===s&&(a=null),s.sibling.return=s.return,s=s.sibling}c&4&&(c=r.updateQueue,c!==null&&(a=c.retryQueue,a!==null&&(c.retryQueue=null,Mm(r,a))));break;case 19:Tn(s,r),Rn(r),c&4&&(c=r.updateQueue,c!==null&&(r.updateQueue=null,Mm(r,c)));break;case 30:break;case 21:break;default:Tn(s,r),Rn(r)}}function Rn(r){var s=r.flags;if(s&2){try{for(var a,c=r.return;c!==null;){if(FS(c)){a=c;break}c=c.return}if(a==null)throw Error(i(160));switch(a.tag){case 27:var d=a.stateNode,m=km(r);wd(r,m,d);break;case 5:var S=a.stateNode;a.flags&32&&(Lo(S,""),a.flags&=-33);var E=km(r);wd(r,E,S);break;case 3:case 4:var j=a.stateNode.containerInfo,Q=km(r);Nm(r,Q,j);break;default:throw Error(i(161))}}catch(re){ut(r,r.return,re)}r.flags&=-3}s&4096&&(r.flags&=-4097)}function XS(r){if(r.subtreeFlags&1024)for(r=r.child;r!==null;){var s=r;XS(s),s.tag===5&&s.flags&1024&&s.stateNode.reset(),r=r.sibling}}function Ui(r,s){if(s.subtreeFlags&8772)for(s=s.child;s!==null;)GS(r,s.alternate,s),s=s.sibling}function Ks(r){for(r=r.child;r!==null;){var s=r;switch(s.tag){case 0:case 11:case 14:case 15:$i(4,s,s.return),Ks(s);break;case 1:Ar(s,s.return);var a=s.stateNode;typeof a.componentWillUnmount=="function"&&BS(s,s.return,a),Ks(s);break;case 27:Gl(s.stateNode);case 26:case 5:Ar(s,s.return),Ks(s);break;case 22:s.memoizedState===null&&Ks(s);break;case 30:Ks(s);break;default:Ks(s)}r=r.sibling}}function zi(r,s,a){for(a=a&&(s.subtreeFlags&8772)!==0,s=s.child;s!==null;){var c=s.alternate,d=r,m=s,S=m.flags;switch(m.tag){case 0:case 11:case 15:zi(d,m,a),jl(4,m);break;case 1:if(zi(d,m,a),c=m,d=c.stateNode,typeof d.componentDidMount=="function")try{d.componentDidMount()}catch(Q){ut(c,c.return,Q)}if(c=m,d=c.updateQueue,d!==null){var E=c.stateNode;try{var j=d.shared.hiddenCallbacks;if(j!==null)for(d.shared.hiddenCallbacks=null,d=0;d<j.length;d++)T0(j[d],E)}catch(Q){ut(c,c.return,Q)}}a&&S&64&&zS(m),Pl(m,m.return);break;case 27:qS(m);case 26:case 5:zi(d,m,a),a&&c===null&&S&4&&HS(m),Pl(m,m.return);break;case 12:zi(d,m,a);break;case 13:zi(d,m,a),a&&S&4&&QS(d,m);break;case 22:m.memoizedState===null&&zi(d,m,a),Pl(m,m.return);break;case 30:break;default:zi(d,m,a)}s=s.sibling}}function Lm(r,s){var a=null;r!==null&&r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(a=r.memoizedState.cachePool.pool),r=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(r=s.memoizedState.cachePool.pool),r!==a&&(r!=null&&r.refCount++,a!=null&&xl(a))}function jm(r,s){r=null,s.alternate!==null&&(r=s.alternate.memoizedState.cache),s=s.memoizedState.cache,s!==r&&(s.refCount++,r!=null&&xl(r))}function Ir(r,s,a,c){if(s.subtreeFlags&10256)for(s=s.child;s!==null;)ZS(r,s,a,c),s=s.sibling}function ZS(r,s,a,c){var d=s.flags;switch(s.tag){case 0:case 11:case 15:Ir(r,s,a,c),d&2048&&jl(9,s);break;case 1:Ir(r,s,a,c);break;case 3:Ir(r,s,a,c),d&2048&&(r=null,s.alternate!==null&&(r=s.alternate.memoizedState.cache),s=s.memoizedState.cache,s!==r&&(s.refCount++,r!=null&&xl(r)));break;case 12:if(d&2048){Ir(r,s,a,c),r=s.stateNode;try{var m=s.memoizedProps,S=m.id,E=m.onPostCommit;typeof E=="function"&&E(S,s.alternate===null?"mount":"update",r.passiveEffectDuration,-0)}catch(j){ut(s,s.return,j)}}else Ir(r,s,a,c);break;case 13:Ir(r,s,a,c);break;case 23:break;case 22:m=s.stateNode,S=s.alternate,s.memoizedState!==null?m._visibility&2?Ir(r,s,a,c):$l(r,s):m._visibility&2?Ir(r,s,a,c):(m._visibility|=2,ea(r,s,a,c,(s.subtreeFlags&10256)!==0)),d&2048&&Lm(S,s);break;case 24:Ir(r,s,a,c),d&2048&&jm(s.alternate,s);break;default:Ir(r,s,a,c)}}function ea(r,s,a,c,d){for(d=d&&(s.subtreeFlags&10256)!==0,s=s.child;s!==null;){var m=r,S=s,E=a,j=c,Q=S.flags;switch(S.tag){case 0:case 11:case 15:ea(m,S,E,j,d),jl(8,S);break;case 23:break;case 22:var re=S.stateNode;S.memoizedState!==null?re._visibility&2?ea(m,S,E,j,d):$l(m,S):(re._visibility|=2,ea(m,S,E,j,d)),d&&Q&2048&&Lm(S.alternate,S);break;case 24:ea(m,S,E,j,d),d&&Q&2048&&jm(S.alternate,S);break;default:ea(m,S,E,j,d)}s=s.sibling}}function $l(r,s){if(s.subtreeFlags&10256)for(s=s.child;s!==null;){var a=r,c=s,d=c.flags;switch(c.tag){case 22:$l(a,c),d&2048&&Lm(c.alternate,c);break;case 24:$l(a,c),d&2048&&jm(c.alternate,c);break;default:$l(a,c)}s=s.sibling}}var Ul=8192;function ta(r){if(r.subtreeFlags&Ul)for(r=r.child;r!==null;)JS(r),r=r.sibling}function JS(r){switch(r.tag){case 26:ta(r),r.flags&Ul&&r.memoizedState!==null&&KN(ar,r.memoizedState,r.memoizedProps);break;case 5:ta(r);break;case 3:case 4:var s=ar;ar=jd(r.stateNode.containerInfo),ta(r),ar=s;break;case 22:r.memoizedState===null&&(s=r.alternate,s!==null&&s.memoizedState!==null?(s=Ul,Ul=16777216,ta(r),Ul=s):ta(r));break;default:ta(r)}}function ex(r){var s=r.alternate;if(s!==null&&(r=s.child,r!==null)){s.child=null;do s=r.sibling,r.sibling=null,r=s;while(r!==null)}}function zl(r){var s=r.deletions;if((r.flags&16)!==0){if(s!==null)for(var a=0;a<s.length;a++){var c=s[a];zt=c,nx(c,r)}ex(r)}if(r.subtreeFlags&10256)for(r=r.child;r!==null;)tx(r),r=r.sibling}function tx(r){switch(r.tag){case 0:case 11:case 15:zl(r),r.flags&2048&&$i(9,r,r.return);break;case 3:zl(r);break;case 12:zl(r);break;case 22:var s=r.stateNode;r.memoizedState!==null&&s._visibility&2&&(r.return===null||r.return.tag!==13)?(s._visibility&=-3,Ed(r)):zl(r);break;default:zl(r)}}function Ed(r){var s=r.deletions;if((r.flags&16)!==0){if(s!==null)for(var a=0;a<s.length;a++){var c=s[a];zt=c,nx(c,r)}ex(r)}for(r=r.child;r!==null;){switch(s=r,s.tag){case 0:case 11:case 15:$i(8,s,s.return),Ed(s);break;case 22:a=s.stateNode,a._visibility&2&&(a._visibility&=-3,Ed(s));break;default:Ed(s)}r=r.sibling}}function nx(r,s){for(;zt!==null;){var a=zt;switch(a.tag){case 0:case 11:case 15:$i(8,a,s);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var c=a.memoizedState.cachePool.pool;c!=null&&c.refCount++}break;case 24:xl(a.memoizedState.cache)}if(c=a.child,c!==null)c.return=a,zt=c;else e:for(a=r;zt!==null;){c=zt;var d=c.sibling,m=c.return;if(WS(c),c===a){zt=null;break e}if(d!==null){d.return=m,zt=d;break e}zt=m}}}var fN={getCacheForType:function(r){var s=rn(Lt),a=s.data.get(r);return a===void 0&&(a=r(),s.data.set(r,a)),a}},hN=typeof WeakMap=="function"?WeakMap:Map,nt=0,dt=null,Ve=null,Ye=0,rt=0,An=null,Bi=!1,na=!1,Pm=!1,ii=0,Tt=0,Hi=0,Xs=0,$m=0,Vn=0,ra=0,Bl=null,_n=null,Um=!1,zm=0,Cd=1/0,Td=null,Fi=null,Xt=0,qi=null,ia=null,sa=0,Bm=0,Hm=null,rx=null,Hl=0,Fm=null;function In(){if((nt&2)!==0&&Ye!==0)return Ye&-Ye;if(P.T!==null){var r=Go;return r!==0?r:Km()}return $()}function ix(){Vn===0&&(Vn=(Ye&536870912)===0||Ze?ko():536870912);var r=qn.current;return r!==null&&(r.flags|=32),Vn}function Dn(r,s,a){(r===dt&&(rt===2||rt===9)||r.cancelPendingCommit!==null)&&(oa(r,0),Vi(r,Ye,Vn,!1)),Ms(r,a),((nt&2)===0||r!==dt)&&(r===dt&&((nt&2)===0&&(Xs|=a),Tt===4&&Vi(r,Ye,Vn,!1)),Dr(r))}function sx(r,s,a){if((nt&6)!==0)throw Error(i(327));var c=!a&&(s&124)===0&&(s&r.expiredLanes)===0||Er(r,s),d=c?gN(r,s):Gm(r,s,!0),m=c;do{if(d===0){na&&!c&&Vi(r,s,0,!1);break}else{if(a=r.current.alternate,m&&!pN(a)){d=Gm(r,s,!1),m=!1;continue}if(d===2){if(m=s,r.errorRecoveryDisabledLanes&m)var S=0;else S=r.pendingLanes&-536870913,S=S!==0?S:S&536870912?536870912:0;if(S!==0){s=S;e:{var E=r;d=Bl;var j=E.current.memoizedState.isDehydrated;if(j&&(oa(E,S).flags|=256),S=Gm(E,S,!1),S!==2){if(Pm&&!j){E.errorRecoveryDisabledLanes|=m,Xs|=m,d=4;break e}m=_n,_n=d,m!==null&&(_n===null?_n=m:_n.push.apply(_n,m))}d=S}if(m=!1,d!==2)continue}}if(d===1){oa(r,0),Vi(r,s,0,!0);break}e:{switch(c=r,m=d,m){case 0:case 1:throw Error(i(345));case 4:if((s&4194048)!==s)break;case 6:Vi(c,s,Vn,!Bi);break e;case 2:_n=null;break;case 3:case 5:break;default:throw Error(i(329))}if((s&62914560)===s&&(d=zm+300-Yt(),10<d)){if(Vi(c,s,Vn,!Bi),Os(c,0,!0)!==0)break e;c.timeoutHandle=Mx(ox.bind(null,c,a,_n,Td,Um,s,Vn,Xs,ra,Bi,m,2,-0,0),d);break e}ox(c,a,_n,Td,Um,s,Vn,Xs,ra,Bi,m,0,-0,0)}}break}while(!0);Dr(r)}function ox(r,s,a,c,d,m,S,E,j,Q,re,oe,Z,J){if(r.timeoutHandle=-1,oe=s.subtreeFlags,(oe&8192||(oe&16785408)===16785408)&&(Ql={stylesheets:null,count:0,unsuspend:QN},JS(s),oe=XN(),oe!==null)){r.cancelPendingCommit=oe(hx.bind(null,r,s,m,a,c,d,S,E,j,re,1,Z,J)),Vi(r,m,S,!Q);return}hx(r,s,m,a,c,d,S,E,j)}function pN(r){for(var s=r;;){var a=s.tag;if((a===0||a===11||a===15)&&s.flags&16384&&(a=s.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var c=0;c<a.length;c++){var d=a[c],m=d.getSnapshot;d=d.value;try{if(!En(m(),d))return!1}catch{return!1}}if(a=s.child,s.subtreeFlags&16384&&a!==null)a.return=s,s=a;else{if(s===r)break;for(;s.sibling===null;){if(s.return===null||s.return===r)return!0;s=s.return}s.sibling.return=s.return,s=s.sibling}}return!0}function Vi(r,s,a,c){s&=~$m,s&=~Xs,r.suspendedLanes|=s,r.pingedLanes&=~s,c&&(r.warmLanes|=s),c=r.expirationTimes;for(var d=s;0<d;){var m=31-Qt(d),S=1<<m;c[m]=-1,d&=~S}a!==0&&Ls(r,a,s)}function Rd(){return(nt&6)===0?(Fl(0),!1):!0}function qm(){if(Ve!==null){if(rt===0)var r=Ve.return;else r=Ve,Kr=Vs=null,am(r),Zo=null,Ol=0,r=Ve;for(;r!==null;)US(r.alternate,r),r=r.return;Ve=null}}function oa(r,s){var a=r.timeoutHandle;a!==-1&&(r.timeoutHandle=-1,NN(a)),a=r.cancelPendingCommit,a!==null&&(r.cancelPendingCommit=null,a()),qm(),dt=r,Ve=a=Wr(r.current,null),Ye=s,rt=0,An=null,Bi=!1,na=Er(r,s),Pm=!1,ra=Vn=$m=Xs=Hi=Tt=0,_n=Bl=null,Um=!1,(s&8)!==0&&(s|=s&32);var c=r.entangledLanes;if(c!==0)for(r=r.entanglements,c&=s;0<c;){var d=31-Qt(c),m=1<<d;s|=r[d],c&=~m}return ii=s,Qu(),a}function ax(r,s){Be=null,P.H=pd,s===El||s===id?(s=E0(),rt=3):s===S0?(s=E0(),rt=4):rt=s===CS?8:s!==null&&typeof s=="object"&&typeof s.then=="function"?6:1,An=s,Ve===null&&(Tt=1,_d(r,zn(s,r.current)))}function lx(){var r=P.H;return P.H=pd,r===null?pd:r}function cx(){var r=P.A;return P.A=fN,r}function Vm(){Tt=4,Bi||(Ye&4194048)!==Ye&&qn.current!==null||(na=!0),(Hi&134217727)===0&&(Xs&134217727)===0||dt===null||Vi(dt,Ye,Vn,!1)}function Gm(r,s,a){var c=nt;nt|=2;var d=lx(),m=cx();(dt!==r||Ye!==s)&&(Td=null,oa(r,s)),s=!1;var S=Tt;e:do try{if(rt!==0&&Ve!==null){var E=Ve,j=An;switch(rt){case 8:qm(),S=6;break e;case 3:case 2:case 9:case 6:qn.current===null&&(s=!0);var Q=rt;if(rt=0,An=null,aa(r,E,j,Q),a&&na){S=0;break e}break;default:Q=rt,rt=0,An=null,aa(r,E,j,Q)}}mN(),S=Tt;break}catch(re){ax(r,re)}while(!0);return s&&r.shellSuspendCounter++,Kr=Vs=null,nt=c,P.H=d,P.A=m,Ve===null&&(dt=null,Ye=0,Qu()),S}function mN(){for(;Ve!==null;)ux(Ve)}function gN(r,s){var a=nt;nt|=2;var c=lx(),d=cx();dt!==r||Ye!==s?(Td=null,Cd=Yt()+500,oa(r,s)):na=Er(r,s);e:do try{if(rt!==0&&Ve!==null){s=Ve;var m=An;t:switch(rt){case 1:rt=0,An=null,aa(r,s,m,1);break;case 2:case 9:if(x0(m)){rt=0,An=null,dx(s);break}s=function(){rt!==2&&rt!==9||dt!==r||(rt=7),Dr(r)},m.then(s,s);break e;case 3:rt=7;break e;case 4:rt=5;break e;case 7:x0(m)?(rt=0,An=null,dx(s)):(rt=0,An=null,aa(r,s,m,7));break;case 5:var S=null;switch(Ve.tag){case 26:S=Ve.memoizedState;case 5:case 27:var E=Ve;if(!S||Gx(S)){rt=0,An=null;var j=E.sibling;if(j!==null)Ve=j;else{var Q=E.return;Q!==null?(Ve=Q,Ad(Q)):Ve=null}break t}}rt=0,An=null,aa(r,s,m,5);break;case 6:rt=0,An=null,aa(r,s,m,6);break;case 8:qm(),Tt=6;break e;default:throw Error(i(462))}}yN();break}catch(re){ax(r,re)}while(!0);return Kr=Vs=null,P.H=c,P.A=d,nt=a,Ve!==null?0:(dt=null,Ye=0,Qu(),Tt)}function yN(){for(;Ve!==null&&!jn();)ux(Ve)}function ux(r){var s=PS(r.alternate,r,ii);r.memoizedProps=r.pendingProps,s===null?Ad(r):Ve=s}function dx(r){var s=r,a=s.alternate;switch(s.tag){case 15:case 0:s=kS(a,s,s.pendingProps,s.type,void 0,Ye);break;case 11:s=kS(a,s,s.pendingProps,s.type.render,s.ref,Ye);break;case 5:am(s);default:US(a,s),s=Ve=f0(s,ii),s=PS(a,s,ii)}r.memoizedProps=r.pendingProps,s===null?Ad(r):Ve=s}function aa(r,s,a,c){Kr=Vs=null,am(s),Zo=null,Ol=0;var d=s.return;try{if(oN(r,d,s,a,Ye)){Tt=1,_d(r,zn(a,r.current)),Ve=null;return}}catch(m){if(d!==null)throw Ve=d,m;Tt=1,_d(r,zn(a,r.current)),Ve=null;return}s.flags&32768?(Ze||c===1?r=!0:na||(Ye&536870912)!==0?r=!1:(Bi=r=!0,(c===2||c===9||c===3||c===6)&&(c=qn.current,c!==null&&c.tag===13&&(c.flags|=16384))),fx(s,r)):Ad(s)}function Ad(r){var s=r;do{if((s.flags&32768)!==0){fx(s,Bi);return}r=s.return;var a=lN(s.alternate,s,ii);if(a!==null){Ve=a;return}if(s=s.sibling,s!==null){Ve=s;return}Ve=s=r}while(s!==null);Tt===0&&(Tt=5)}function fx(r,s){do{var a=cN(r.alternate,r);if(a!==null){a.flags&=32767,Ve=a;return}if(a=r.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!s&&(r=r.sibling,r!==null)){Ve=r;return}Ve=r=a}while(r!==null);Tt=6,Ve=null}function hx(r,s,a,c,d,m,S,E,j){r.cancelPendingCommit=null;do Id();while(Xt!==0);if((nt&6)!==0)throw Error(i(327));if(s!==null){if(s===r.current)throw Error(i(177));if(m=s.lanes|s.childLanes,m|=jp,Pu(r,a,m,S,E,j),r===dt&&(Ve=dt=null,Ye=0),ia=s,qi=r,sa=a,Bm=m,Hm=d,rx=c,(s.subtreeFlags&10256)!==0||(s.flags&10256)!==0?(r.callbackNode=null,r.callbackPriority=0,SN(Do,function(){return vx(),null})):(r.callbackNode=null,r.callbackPriority=0),c=(s.flags&13878)!==0,(s.subtreeFlags&13878)!==0||c){c=P.T,P.T=null,d=X.p,X.p=2,S=nt,nt|=4;try{uN(r,s,a)}finally{nt=S,X.p=d,P.T=c}}Xt=1,px(),mx(),gx()}}function px(){if(Xt===1){Xt=0;var r=qi,s=ia,a=(s.flags&13878)!==0;if((s.subtreeFlags&13878)!==0||a){a=P.T,P.T=null;var c=X.p;X.p=2;var d=nt;nt|=4;try{KS(s,r);var m=ig,S=n0(r.containerInfo),E=m.focusedElem,j=m.selectionRange;if(S!==E&&E&&E.ownerDocument&&t0(E.ownerDocument.documentElement,E)){if(j!==null&&kp(E)){var Q=j.start,re=j.end;if(re===void 0&&(re=Q),"selectionStart"in E)E.selectionStart=Q,E.selectionEnd=Math.min(re,E.value.length);else{var oe=E.ownerDocument||document,Z=oe&&oe.defaultView||window;if(Z.getSelection){var J=Z.getSelection(),Oe=E.textContent.length,Re=Math.min(j.start,Oe),at=j.end===void 0?Re:Math.min(j.end,Oe);!J.extend&&Re>at&&(S=at,at=Re,Re=S);var q=e0(E,Re),B=e0(E,at);if(q&&B&&(J.rangeCount!==1||J.anchorNode!==q.node||J.anchorOffset!==q.offset||J.focusNode!==B.node||J.focusOffset!==B.offset)){var Y=oe.createRange();Y.setStart(q.node,q.offset),J.removeAllRanges(),Re>at?(J.addRange(Y),J.extend(B.node,B.offset)):(Y.setEnd(B.node,B.offset),J.addRange(Y))}}}}for(oe=[],J=E;J=J.parentNode;)J.nodeType===1&&oe.push({element:J,left:J.scrollLeft,top:J.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<oe.length;E++){var se=oe[E];se.element.scrollLeft=se.left,se.element.scrollTop=se.top}}Bd=!!rg,ig=rg=null}finally{nt=d,X.p=c,P.T=a}}r.current=s,Xt=2}}function mx(){if(Xt===2){Xt=0;var r=qi,s=ia,a=(s.flags&8772)!==0;if((s.subtreeFlags&8772)!==0||a){a=P.T,P.T=null;var c=X.p;X.p=2;var d=nt;nt|=4;try{GS(r,s.alternate,s)}finally{nt=d,X.p=c,P.T=a}}Xt=3}}function gx(){if(Xt===4||Xt===3){Xt=0,Ur();var r=qi,s=ia,a=sa,c=rx;(s.subtreeFlags&10256)!==0||(s.flags&10256)!==0?Xt=5:(Xt=0,ia=qi=null,yx(r,r.pendingLanes));var d=r.pendingLanes;if(d===0&&(Fi=null),ll(a),s=s.stateNode,_t&&typeof _t.onCommitFiberRoot=="function")try{_t.onCommitFiberRoot(pn,s,void 0,(s.current.flags&128)===128)}catch{}if(c!==null){s=P.T,d=X.p,X.p=2,P.T=null;try{for(var m=r.onRecoverableError,S=0;S<c.length;S++){var E=c[S];m(E.value,{componentStack:E.stack})}}finally{P.T=s,X.p=d}}(sa&3)!==0&&Id(),Dr(r),d=r.pendingLanes,(a&4194090)!==0&&(d&42)!==0?r===Fm?Hl++:(Hl=0,Fm=r):Hl=0,Fl(0)}}function yx(r,s){(r.pooledCacheLanes&=s)===0&&(s=r.pooledCache,s!=null&&(r.pooledCache=null,xl(s)))}function Id(r){return px(),mx(),gx(),vx()}function vx(){if(Xt!==5)return!1;var r=qi,s=Bm;Bm=0;var a=ll(sa),c=P.T,d=X.p;try{X.p=32>a?32:a,P.T=null,a=Hm,Hm=null;var m=qi,S=sa;if(Xt=0,ia=qi=null,sa=0,(nt&6)!==0)throw Error(i(331));var E=nt;if(nt|=4,tx(m.current),ZS(m,m.current,S,a),nt=E,Fl(0,!1),_t&&typeof _t.onPostCommitFiberRoot=="function")try{_t.onPostCommitFiberRoot(pn,m)}catch{}return!0}finally{X.p=d,P.T=c,yx(r,s)}}function _x(r,s,a){s=zn(a,s),s=Sm(r.stateNode,s,2),r=Mi(r,s,2),r!==null&&(Ms(r,2),Dr(r))}function ut(r,s,a){if(r.tag===3)_x(r,r,a);else for(;s!==null;){if(s.tag===3){_x(s,r,a);break}else if(s.tag===1){var c=s.stateNode;if(typeof s.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(Fi===null||!Fi.has(c))){r=zn(a,r),a=wS(2),c=Mi(s,a,2),c!==null&&(ES(a,c,s,r),Ms(c,2),Dr(c));break}}s=s.return}}function Wm(r,s,a){var c=r.pingCache;if(c===null){c=r.pingCache=new hN;var d=new Set;c.set(s,d)}else d=c.get(s),d===void 0&&(d=new Set,c.set(s,d));d.has(a)||(Pm=!0,d.add(a),r=vN.bind(null,r,s,a),s.then(r,r))}function vN(r,s,a){var c=r.pingCache;c!==null&&c.delete(s),r.pingedLanes|=r.suspendedLanes&a,r.warmLanes&=~a,dt===r&&(Ye&a)===a&&(Tt===4||Tt===3&&(Ye&62914560)===Ye&&300>Yt()-zm?(nt&2)===0&&oa(r,0):$m|=a,ra===Ye&&(ra=0)),Dr(r)}function bx(r,s){s===0&&(s=ju()),r=Ho(r,s),r!==null&&(Ms(r,s),Dr(r))}function _N(r){var s=r.memoizedState,a=0;s!==null&&(a=s.retryLane),bx(r,a)}function bN(r,s){var a=0;switch(r.tag){case 13:var c=r.stateNode,d=r.memoizedState;d!==null&&(a=d.retryLane);break;case 19:c=r.stateNode;break;case 22:c=r.stateNode._retryCache;break;default:throw Error(i(314))}c!==null&&c.delete(s),bx(r,a)}function SN(r,s){return Ln(r,s)}var Dd=null,la=null,Ym=!1,kd=!1,Qm=!1,Zs=0;function Dr(r){r!==la&&r.next===null&&(la===null?Dd=la=r:la=la.next=r),kd=!0,Ym||(Ym=!0,wN())}function Fl(r,s){if(!Qm&&kd){Qm=!0;do for(var a=!1,c=Dd;c!==null;){if(r!==0){var d=c.pendingLanes;if(d===0)var m=0;else{var S=c.suspendedLanes,E=c.pingedLanes;m=(1<<31-Qt(42|r)+1)-1,m&=d&~(S&~E),m=m&201326741?m&201326741|1:m?m|2:0}m!==0&&(a=!0,Ex(c,m))}else m=Ye,m=Os(c,c===dt?m:0,c.cancelPendingCommit!==null||c.timeoutHandle!==-1),(m&3)===0||Er(c,m)||(a=!0,Ex(c,m));c=c.next}while(a);Qm=!1}}function xN(){Sx()}function Sx(){kd=Ym=!1;var r=0;Zs!==0&&(kN()&&(r=Zs),Zs=0);for(var s=Yt(),a=null,c=Dd;c!==null;){var d=c.next,m=xx(c,s);m===0?(c.next=null,a===null?Dd=d:a.next=d,d===null&&(la=a)):(a=c,(r!==0||(m&3)!==0)&&(kd=!0)),c=d}Fl(r)}function xx(r,s){for(var a=r.suspendedLanes,c=r.pingedLanes,d=r.expirationTimes,m=r.pendingLanes&-62914561;0<m;){var S=31-Qt(m),E=1<<S,j=d[S];j===-1?((E&a)===0||(E&c)!==0)&&(d[S]=Lu(E,s)):j<=s&&(r.expiredLanes|=E),m&=~E}if(s=dt,a=Ye,a=Os(r,r===s?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),c=r.callbackNode,a===0||r===s&&(rt===2||rt===9)||r.cancelPendingCommit!==null)return c!==null&&c!==null&&wt(c),r.callbackNode=null,r.callbackPriority=0;if((a&3)===0||Er(r,a)){if(s=a&-a,s===r.callbackPriority)return s;switch(c!==null&&wt(c),ll(a)){case 2:case 8:a=Io;break;case 32:a=Do;break;case 268435456:a=Ri;break;default:a=Do}return c=wx.bind(null,r),a=Ln(a,c),r.callbackPriority=s,r.callbackNode=a,s}return c!==null&&c!==null&&wt(c),r.callbackPriority=2,r.callbackNode=null,2}function wx(r,s){if(Xt!==0&&Xt!==5)return r.callbackNode=null,r.callbackPriority=0,null;var a=r.callbackNode;if(Id()&&r.callbackNode!==a)return null;var c=Ye;return c=Os(r,r===dt?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),c===0?null:(sx(r,c,s),xx(r,Yt()),r.callbackNode!=null&&r.callbackNode===a?wx.bind(null,r):null)}function Ex(r,s){if(Id())return null;sx(r,s,!0)}function wN(){ON(function(){(nt&6)!==0?Ln(Ds,xN):Sx()})}function Km(){return Zs===0&&(Zs=ko()),Zs}function Cx(r){return r==null||typeof r=="symbol"||typeof r=="boolean"?null:typeof r=="function"?r:Hu(""+r)}function Tx(r,s){var a=s.ownerDocument.createElement("input");return a.name=s.name,a.value=s.value,r.id&&a.setAttribute("form",r.id),s.parentNode.insertBefore(a,s),r=new FormData(r),a.parentNode.removeChild(a),r}function EN(r,s,a,c,d){if(s==="submit"&&a&&a.stateNode===d){var m=Cx((d[fe]||null).action),S=c.submitter;S&&(s=(s=S[fe]||null)?Cx(s.formAction):S.getAttribute("formAction"),s!==null&&(m=s,S=null));var E=new Gu("action","action",null,c,d);r.push({event:E,listeners:[{instance:null,listener:function(){if(c.defaultPrevented){if(Zs!==0){var j=S?Tx(d,S):new FormData(d);gm(a,{pending:!0,data:j,method:d.method,action:m},null,j)}}else typeof m=="function"&&(E.preventDefault(),j=S?Tx(d,S):new FormData(d),gm(a,{pending:!0,data:j,method:d.method,action:m},m,j))},currentTarget:d}]})}}for(var Xm=0;Xm<Lp.length;Xm++){var Zm=Lp[Xm],CN=Zm.toLowerCase(),TN=Zm[0].toUpperCase()+Zm.slice(1);or(CN,"on"+TN)}or(s0,"onAnimationEnd"),or(o0,"onAnimationIteration"),or(a0,"onAnimationStart"),or("dblclick","onDoubleClick"),or("focusin","onFocus"),or("focusout","onBlur"),or(Fk,"onTransitionRun"),or(qk,"onTransitionStart"),or(Vk,"onTransitionCancel"),or(l0,"onTransitionEnd"),ln("onMouseEnter",["mouseout","mouseover"]),ln("onMouseLeave",["mouseout","mouseover"]),ln("onPointerEnter",["pointerout","pointerover"]),ln("onPointerLeave",["pointerout","pointerover"]),wn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),wn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),wn("onBeforeInput",["compositionend","keypress","textInput","paste"]),wn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),wn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),wn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ql="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),RN=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ql));function Rx(r,s){s=(s&4)!==0;for(var a=0;a<r.length;a++){var c=r[a],d=c.event;c=c.listeners;e:{var m=void 0;if(s)for(var S=c.length-1;0<=S;S--){var E=c[S],j=E.instance,Q=E.currentTarget;if(E=E.listener,j!==m&&d.isPropagationStopped())break e;m=E,d.currentTarget=Q;try{m(d)}catch(re){vd(re)}d.currentTarget=null,m=j}else for(S=0;S<c.length;S++){if(E=c[S],j=E.instance,Q=E.currentTarget,E=E.listener,j!==m&&d.isPropagationStopped())break e;m=E,d.currentTarget=Q;try{m(d)}catch(re){vd(re)}d.currentTarget=null,m=j}}}}function Ge(r,s){var a=s[xe];a===void 0&&(a=s[xe]=new Set);var c=r+"__bubble";a.has(c)||(Ax(s,r,2,!1),a.add(c))}function Jm(r,s,a){var c=0;s&&(c|=4),Ax(a,r,c,s)}var Nd="_reactListening"+Math.random().toString(36).slice(2);function eg(r){if(!r[Nd]){r[Nd]=!0,it.forEach(function(a){a!=="selectionchange"&&(RN.has(a)||Jm(a,!1,r),Jm(a,!0,r))});var s=r.nodeType===9?r:r.ownerDocument;s===null||s[Nd]||(s[Nd]=!0,Jm("selectionchange",!1,s))}}function Ax(r,s,a,c){switch(Zx(s)){case 2:var d=eO;break;case 8:d=tO;break;default:d=pg}a=d.bind(null,s,a,r),d=void 0,!xp||s!=="touchstart"&&s!=="touchmove"&&s!=="wheel"||(d=!0),c?d!==void 0?r.addEventListener(s,a,{capture:!0,passive:d}):r.addEventListener(s,a,!0):d!==void 0?r.addEventListener(s,a,{passive:d}):r.addEventListener(s,a,!1)}function tg(r,s,a,c,d){var m=c;if((s&1)===0&&(s&2)===0&&c!==null)e:for(;;){if(c===null)return;var S=c.tag;if(S===3||S===4){var E=c.stateNode.containerInfo;if(E===d)break;if(S===4)for(S=c.return;S!==null;){var j=S.tag;if((j===3||j===4)&&S.stateNode.containerInfo===d)return;S=S.return}for(;E!==null;){if(S=Ue(E),S===null)return;if(j=S.tag,j===5||j===6||j===26||j===27){c=m=S;continue e}E=E.parentNode}}c=c.return}Lb(function(){var Q=m,re=bp(a),oe=[];e:{var Z=c0.get(r);if(Z!==void 0){var J=Gu,Oe=r;switch(r){case"keypress":if(qu(a)===0)break e;case"keydown":case"keyup":J=Sk;break;case"focusin":Oe="focus",J=Tp;break;case"focusout":Oe="blur",J=Tp;break;case"beforeblur":case"afterblur":J=Tp;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":J=$b;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":J=ck;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":J=Ek;break;case s0:case o0:case a0:J=fk;break;case l0:J=Tk;break;case"scroll":case"scrollend":J=ak;break;case"wheel":J=Ak;break;case"copy":case"cut":case"paste":J=pk;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":J=zb;break;case"toggle":case"beforetoggle":J=Dk}var Re=(s&4)!==0,at=!Re&&(r==="scroll"||r==="scrollend"),q=Re?Z!==null?Z+"Capture":null:Z;Re=[];for(var B=Q,Y;B!==null;){var se=B;if(Y=se.stateNode,se=se.tag,se!==5&&se!==26&&se!==27||Y===null||q===null||(se=cl(B,q),se!=null&&Re.push(Vl(B,se,Y))),at)break;B=B.return}0<Re.length&&(Z=new J(Z,Oe,null,a,re),oe.push({event:Z,listeners:Re}))}}if((s&7)===0){e:{if(Z=r==="mouseover"||r==="pointerover",J=r==="mouseout"||r==="pointerout",Z&&a!==_p&&(Oe=a.relatedTarget||a.fromElement)&&(Ue(Oe)||Oe[ye]))break e;if((J||Z)&&(Z=re.window===re?re:(Z=re.ownerDocument)?Z.defaultView||Z.parentWindow:window,J?(Oe=a.relatedTarget||a.toElement,J=Q,Oe=Oe?Ue(Oe):null,Oe!==null&&(at=l(Oe),Re=Oe.tag,Oe!==at||Re!==5&&Re!==27&&Re!==6)&&(Oe=null)):(J=null,Oe=Q),J!==Oe)){if(Re=$b,se="onMouseLeave",q="onMouseEnter",B="mouse",(r==="pointerout"||r==="pointerover")&&(Re=zb,se="onPointerLeave",q="onPointerEnter",B="pointer"),at=J==null?Z:gt(J),Y=Oe==null?Z:gt(Oe),Z=new Re(se,B+"leave",J,a,re),Z.target=at,Z.relatedTarget=Y,se=null,Ue(re)===Q&&(Re=new Re(q,B+"enter",Oe,a,re),Re.target=Y,Re.relatedTarget=at,se=Re),at=se,J&&Oe)t:{for(Re=J,q=Oe,B=0,Y=Re;Y;Y=ca(Y))B++;for(Y=0,se=q;se;se=ca(se))Y++;for(;0<B-Y;)Re=ca(Re),B--;for(;0<Y-B;)q=ca(q),Y--;for(;B--;){if(Re===q||q!==null&&Re===q.alternate)break t;Re=ca(Re),q=ca(q)}Re=null}else Re=null;J!==null&&Ix(oe,Z,J,Re,!1),Oe!==null&&at!==null&&Ix(oe,at,Oe,Re,!0)}}e:{if(Z=Q?gt(Q):window,J=Z.nodeName&&Z.nodeName.toLowerCase(),J==="select"||J==="input"&&Z.type==="file")var ge=Yb;else if(Gb(Z))if(Qb)ge=zk;else{ge=$k;var He=Pk}else J=Z.nodeName,!J||J.toLowerCase()!=="input"||Z.type!=="checkbox"&&Z.type!=="radio"?Q&&vp(Q.elementType)&&(ge=Yb):ge=Uk;if(ge&&(ge=ge(r,Q))){Wb(oe,ge,a,re);break e}He&&He(r,Z,Q),r==="focusout"&&Q&&Z.type==="number"&&Q.memoizedProps.value!=null&&yp(Z,"number",Z.value)}switch(He=Q?gt(Q):window,r){case"focusin":(Gb(He)||He.contentEditable==="true")&&(Uo=He,Np=Q,yl=null);break;case"focusout":yl=Np=Uo=null;break;case"mousedown":Op=!0;break;case"contextmenu":case"mouseup":case"dragend":Op=!1,r0(oe,a,re);break;case"selectionchange":if(Hk)break;case"keydown":case"keyup":r0(oe,a,re)}var we;if(Ap)e:{switch(r){case"compositionstart":var Ie="onCompositionStart";break e;case"compositionend":Ie="onCompositionEnd";break e;case"compositionupdate":Ie="onCompositionUpdate";break e}Ie=void 0}else $o?qb(r,a)&&(Ie="onCompositionEnd"):r==="keydown"&&a.keyCode===229&&(Ie="onCompositionStart");Ie&&(Bb&&a.locale!=="ko"&&($o||Ie!=="onCompositionStart"?Ie==="onCompositionEnd"&&$o&&(we=jb()):(Di=re,wp="value"in Di?Di.value:Di.textContent,$o=!0)),He=Od(Q,Ie),0<He.length&&(Ie=new Ub(Ie,r,null,a,re),oe.push({event:Ie,listeners:He}),we?Ie.data=we:(we=Vb(a),we!==null&&(Ie.data=we)))),(we=Nk?Ok(r,a):Mk(r,a))&&(Ie=Od(Q,"onBeforeInput"),0<Ie.length&&(He=new Ub("onBeforeInput","beforeinput",null,a,re),oe.push({event:He,listeners:Ie}),He.data=we)),EN(oe,r,Q,a,re)}Rx(oe,s)})}function Vl(r,s,a){return{instance:r,listener:s,currentTarget:a}}function Od(r,s){for(var a=s+"Capture",c=[];r!==null;){var d=r,m=d.stateNode;if(d=d.tag,d!==5&&d!==26&&d!==27||m===null||(d=cl(r,a),d!=null&&c.unshift(Vl(r,d,m)),d=cl(r,s),d!=null&&c.push(Vl(r,d,m))),r.tag===3)return c;r=r.return}return[]}function ca(r){if(r===null)return null;do r=r.return;while(r&&r.tag!==5&&r.tag!==27);return r||null}function Ix(r,s,a,c,d){for(var m=s._reactName,S=[];a!==null&&a!==c;){var E=a,j=E.alternate,Q=E.stateNode;if(E=E.tag,j!==null&&j===c)break;E!==5&&E!==26&&E!==27||Q===null||(j=Q,d?(Q=cl(a,m),Q!=null&&S.unshift(Vl(a,Q,j))):d||(Q=cl(a,m),Q!=null&&S.push(Vl(a,Q,j)))),a=a.return}S.length!==0&&r.push({event:s,listeners:S})}var AN=/\r\n?/g,IN=/\u0000|\uFFFD/g;function Dx(r){return(typeof r=="string"?r:""+r).replace(AN,`
`).replace(IN,"")}function kx(r,s){return s=Dx(s),Dx(r)===s}function Md(){}function ot(r,s,a,c,d,m){switch(a){case"children":typeof c=="string"?s==="body"||s==="textarea"&&c===""||Lo(r,c):(typeof c=="number"||typeof c=="bigint")&&s!=="body"&&Lo(r,""+c);break;case"className":qr(r,"class",c);break;case"tabIndex":qr(r,"tabindex",c);break;case"dir":case"role":case"viewBox":case"width":case"height":qr(r,a,c);break;case"style":Ob(r,c,m);break;case"data":if(s!=="object"){qr(r,"data",c);break}case"src":case"href":if(c===""&&(s!=="a"||a!=="href")){r.removeAttribute(a);break}if(c==null||typeof c=="function"||typeof c=="symbol"||typeof c=="boolean"){r.removeAttribute(a);break}c=Hu(""+c),r.setAttribute(a,c);break;case"action":case"formAction":if(typeof c=="function"){r.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof m=="function"&&(a==="formAction"?(s!=="input"&&ot(r,s,"name",d.name,d,null),ot(r,s,"formEncType",d.formEncType,d,null),ot(r,s,"formMethod",d.formMethod,d,null),ot(r,s,"formTarget",d.formTarget,d,null)):(ot(r,s,"encType",d.encType,d,null),ot(r,s,"method",d.method,d,null),ot(r,s,"target",d.target,d,null)));if(c==null||typeof c=="symbol"||typeof c=="boolean"){r.removeAttribute(a);break}c=Hu(""+c),r.setAttribute(a,c);break;case"onClick":c!=null&&(r.onclick=Md);break;case"onScroll":c!=null&&Ge("scroll",r);break;case"onScrollEnd":c!=null&&Ge("scrollend",r);break;case"dangerouslySetInnerHTML":if(c!=null){if(typeof c!="object"||!("__html"in c))throw Error(i(61));if(a=c.__html,a!=null){if(d.children!=null)throw Error(i(60));r.innerHTML=a}}break;case"multiple":r.multiple=c&&typeof c!="function"&&typeof c!="symbol";break;case"muted":r.muted=c&&typeof c!="function"&&typeof c!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(c==null||typeof c=="function"||typeof c=="boolean"||typeof c=="symbol"){r.removeAttribute("xlink:href");break}a=Hu(""+c),r.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":c!=null&&typeof c!="function"&&typeof c!="symbol"?r.setAttribute(a,""+c):r.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":c&&typeof c!="function"&&typeof c!="symbol"?r.setAttribute(a,""):r.removeAttribute(a);break;case"capture":case"download":c===!0?r.setAttribute(a,""):c!==!1&&c!=null&&typeof c!="function"&&typeof c!="symbol"?r.setAttribute(a,c):r.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":c!=null&&typeof c!="function"&&typeof c!="symbol"&&!isNaN(c)&&1<=c?r.setAttribute(a,c):r.removeAttribute(a);break;case"rowSpan":case"start":c==null||typeof c=="function"||typeof c=="symbol"||isNaN(c)?r.removeAttribute(a):r.setAttribute(a,c);break;case"popover":Ge("beforetoggle",r),Ge("toggle",r),Fr(r,"popover",c);break;case"xlinkActuate":Le(r,"http://www.w3.org/1999/xlink","xlink:actuate",c);break;case"xlinkArcrole":Le(r,"http://www.w3.org/1999/xlink","xlink:arcrole",c);break;case"xlinkRole":Le(r,"http://www.w3.org/1999/xlink","xlink:role",c);break;case"xlinkShow":Le(r,"http://www.w3.org/1999/xlink","xlink:show",c);break;case"xlinkTitle":Le(r,"http://www.w3.org/1999/xlink","xlink:title",c);break;case"xlinkType":Le(r,"http://www.w3.org/1999/xlink","xlink:type",c);break;case"xmlBase":Le(r,"http://www.w3.org/XML/1998/namespace","xml:base",c);break;case"xmlLang":Le(r,"http://www.w3.org/XML/1998/namespace","xml:lang",c);break;case"xmlSpace":Le(r,"http://www.w3.org/XML/1998/namespace","xml:space",c);break;case"is":Fr(r,"is",c);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=sk.get(a)||a,Fr(r,a,c))}}function ng(r,s,a,c,d,m){switch(a){case"style":Ob(r,c,m);break;case"dangerouslySetInnerHTML":if(c!=null){if(typeof c!="object"||!("__html"in c))throw Error(i(61));if(a=c.__html,a!=null){if(d.children!=null)throw Error(i(60));r.innerHTML=a}}break;case"children":typeof c=="string"?Lo(r,c):(typeof c=="number"||typeof c=="bigint")&&Lo(r,""+c);break;case"onScroll":c!=null&&Ge("scroll",r);break;case"onScrollEnd":c!=null&&Ge("scrollend",r);break;case"onClick":c!=null&&(r.onclick=Md);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Cr.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(d=a.endsWith("Capture"),s=a.slice(2,d?a.length-7:void 0),m=r[fe]||null,m=m!=null?m[a]:null,typeof m=="function"&&r.removeEventListener(s,m,d),typeof c=="function")){typeof m!="function"&&m!==null&&(a in r?r[a]=null:r.hasAttribute(a)&&r.removeAttribute(a)),r.addEventListener(s,c,d);break e}a in r?r[a]=c:c===!0?r.setAttribute(a,""):Fr(r,a,c)}}}function Zt(r,s,a){switch(s){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ge("error",r),Ge("load",r);var c=!1,d=!1,m;for(m in a)if(a.hasOwnProperty(m)){var S=a[m];if(S!=null)switch(m){case"src":c=!0;break;case"srcSet":d=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(i(137,s));default:ot(r,s,m,S,a,null)}}d&&ot(r,s,"srcSet",a.srcSet,a,null),c&&ot(r,s,"src",a.src,a,null);return;case"input":Ge("invalid",r);var E=m=S=d=null,j=null,Q=null;for(c in a)if(a.hasOwnProperty(c)){var re=a[c];if(re!=null)switch(c){case"name":d=re;break;case"type":S=re;break;case"checked":j=re;break;case"defaultChecked":Q=re;break;case"value":m=re;break;case"defaultValue":E=re;break;case"children":case"dangerouslySetInnerHTML":if(re!=null)throw Error(i(137,s));break;default:ot(r,s,c,re,a,null)}}Ib(r,m,E,j,Q,S,d,!1),zu(r);return;case"select":Ge("invalid",r),c=S=m=null;for(d in a)if(a.hasOwnProperty(d)&&(E=a[d],E!=null))switch(d){case"value":m=E;break;case"defaultValue":S=E;break;case"multiple":c=E;default:ot(r,s,d,E,a,null)}s=m,a=S,r.multiple=!!c,s!=null?Mo(r,!!c,s,!1):a!=null&&Mo(r,!!c,a,!0);return;case"textarea":Ge("invalid",r),m=d=c=null;for(S in a)if(a.hasOwnProperty(S)&&(E=a[S],E!=null))switch(S){case"value":c=E;break;case"defaultValue":d=E;break;case"children":m=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(i(91));break;default:ot(r,s,S,E,a,null)}kb(r,c,d,m),zu(r);return;case"option":for(j in a)if(a.hasOwnProperty(j)&&(c=a[j],c!=null))switch(j){case"selected":r.selected=c&&typeof c!="function"&&typeof c!="symbol";break;default:ot(r,s,j,c,a,null)}return;case"dialog":Ge("beforetoggle",r),Ge("toggle",r),Ge("cancel",r),Ge("close",r);break;case"iframe":case"object":Ge("load",r);break;case"video":case"audio":for(c=0;c<ql.length;c++)Ge(ql[c],r);break;case"image":Ge("error",r),Ge("load",r);break;case"details":Ge("toggle",r);break;case"embed":case"source":case"link":Ge("error",r),Ge("load",r);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Q in a)if(a.hasOwnProperty(Q)&&(c=a[Q],c!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":throw Error(i(137,s));default:ot(r,s,Q,c,a,null)}return;default:if(vp(s)){for(re in a)a.hasOwnProperty(re)&&(c=a[re],c!==void 0&&ng(r,s,re,c,a,void 0));return}}for(E in a)a.hasOwnProperty(E)&&(c=a[E],c!=null&&ot(r,s,E,c,a,null))}function DN(r,s,a,c){switch(s){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var d=null,m=null,S=null,E=null,j=null,Q=null,re=null;for(J in a){var oe=a[J];if(a.hasOwnProperty(J)&&oe!=null)switch(J){case"checked":break;case"value":break;case"defaultValue":j=oe;default:c.hasOwnProperty(J)||ot(r,s,J,null,c,oe)}}for(var Z in c){var J=c[Z];if(oe=a[Z],c.hasOwnProperty(Z)&&(J!=null||oe!=null))switch(Z){case"type":m=J;break;case"name":d=J;break;case"checked":Q=J;break;case"defaultChecked":re=J;break;case"value":S=J;break;case"defaultValue":E=J;break;case"children":case"dangerouslySetInnerHTML":if(J!=null)throw Error(i(137,s));break;default:J!==oe&&ot(r,s,Z,J,c,oe)}}gp(r,S,E,j,Q,re,m,d);return;case"select":J=S=E=Z=null;for(m in a)if(j=a[m],a.hasOwnProperty(m)&&j!=null)switch(m){case"value":break;case"multiple":J=j;default:c.hasOwnProperty(m)||ot(r,s,m,null,c,j)}for(d in c)if(m=c[d],j=a[d],c.hasOwnProperty(d)&&(m!=null||j!=null))switch(d){case"value":Z=m;break;case"defaultValue":E=m;break;case"multiple":S=m;default:m!==j&&ot(r,s,d,m,c,j)}s=E,a=S,c=J,Z!=null?Mo(r,!!a,Z,!1):!!c!=!!a&&(s!=null?Mo(r,!!a,s,!0):Mo(r,!!a,a?[]:"",!1));return;case"textarea":J=Z=null;for(E in a)if(d=a[E],a.hasOwnProperty(E)&&d!=null&&!c.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:ot(r,s,E,null,c,d)}for(S in c)if(d=c[S],m=a[S],c.hasOwnProperty(S)&&(d!=null||m!=null))switch(S){case"value":Z=d;break;case"defaultValue":J=d;break;case"children":break;case"dangerouslySetInnerHTML":if(d!=null)throw Error(i(91));break;default:d!==m&&ot(r,s,S,d,c,m)}Db(r,Z,J);return;case"option":for(var Oe in a)if(Z=a[Oe],a.hasOwnProperty(Oe)&&Z!=null&&!c.hasOwnProperty(Oe))switch(Oe){case"selected":r.selected=!1;break;default:ot(r,s,Oe,null,c,Z)}for(j in c)if(Z=c[j],J=a[j],c.hasOwnProperty(j)&&Z!==J&&(Z!=null||J!=null))switch(j){case"selected":r.selected=Z&&typeof Z!="function"&&typeof Z!="symbol";break;default:ot(r,s,j,Z,c,J)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Re in a)Z=a[Re],a.hasOwnProperty(Re)&&Z!=null&&!c.hasOwnProperty(Re)&&ot(r,s,Re,null,c,Z);for(Q in c)if(Z=c[Q],J=a[Q],c.hasOwnProperty(Q)&&Z!==J&&(Z!=null||J!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":if(Z!=null)throw Error(i(137,s));break;default:ot(r,s,Q,Z,c,J)}return;default:if(vp(s)){for(var at in a)Z=a[at],a.hasOwnProperty(at)&&Z!==void 0&&!c.hasOwnProperty(at)&&ng(r,s,at,void 0,c,Z);for(re in c)Z=c[re],J=a[re],!c.hasOwnProperty(re)||Z===J||Z===void 0&&J===void 0||ng(r,s,re,Z,c,J);return}}for(var q in a)Z=a[q],a.hasOwnProperty(q)&&Z!=null&&!c.hasOwnProperty(q)&&ot(r,s,q,null,c,Z);for(oe in c)Z=c[oe],J=a[oe],!c.hasOwnProperty(oe)||Z===J||Z==null&&J==null||ot(r,s,oe,Z,c,J)}var rg=null,ig=null;function Ld(r){return r.nodeType===9?r:r.ownerDocument}function Nx(r){switch(r){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Ox(r,s){if(r===0)switch(s){case"svg":return 1;case"math":return 2;default:return 0}return r===1&&s==="foreignObject"?0:r}function sg(r,s){return r==="textarea"||r==="noscript"||typeof s.children=="string"||typeof s.children=="number"||typeof s.children=="bigint"||typeof s.dangerouslySetInnerHTML=="object"&&s.dangerouslySetInnerHTML!==null&&s.dangerouslySetInnerHTML.__html!=null}var og=null;function kN(){var r=window.event;return r&&r.type==="popstate"?r===og?!1:(og=r,!0):(og=null,!1)}var Mx=typeof setTimeout=="function"?setTimeout:void 0,NN=typeof clearTimeout=="function"?clearTimeout:void 0,Lx=typeof Promise=="function"?Promise:void 0,ON=typeof queueMicrotask=="function"?queueMicrotask:typeof Lx<"u"?function(r){return Lx.resolve(null).then(r).catch(MN)}:Mx;function MN(r){setTimeout(function(){throw r})}function Gi(r){return r==="head"}function jx(r,s){var a=s,c=0,d=0;do{var m=a.nextSibling;if(r.removeChild(a),m&&m.nodeType===8)if(a=m.data,a==="/$"){if(0<c&&8>c){a=c;var S=r.ownerDocument;if(a&1&&Gl(S.documentElement),a&2&&Gl(S.body),a&4)for(a=S.head,Gl(a),S=a.firstChild;S;){var E=S.nextSibling,j=S.nodeName;S[_e]||j==="SCRIPT"||j==="STYLE"||j==="LINK"&&S.rel.toLowerCase()==="stylesheet"||a.removeChild(S),S=E}}if(d===0){r.removeChild(m),ec(s);return}d--}else a==="$"||a==="$?"||a==="$!"?d++:c=a.charCodeAt(0)-48;else c=0;a=m}while(a);ec(s)}function ag(r){var s=r.firstChild;for(s&&s.nodeType===10&&(s=s.nextSibling);s;){var a=s;switch(s=s.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":ag(a),Se(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}r.removeChild(a)}}function LN(r,s,a,c){for(;r.nodeType===1;){var d=a;if(r.nodeName.toLowerCase()!==s.toLowerCase()){if(!c&&(r.nodeName!=="INPUT"||r.type!=="hidden"))break}else if(c){if(!r[_e])switch(s){case"meta":if(!r.hasAttribute("itemprop"))break;return r;case"link":if(m=r.getAttribute("rel"),m==="stylesheet"&&r.hasAttribute("data-precedence"))break;if(m!==d.rel||r.getAttribute("href")!==(d.href==null||d.href===""?null:d.href)||r.getAttribute("crossorigin")!==(d.crossOrigin==null?null:d.crossOrigin)||r.getAttribute("title")!==(d.title==null?null:d.title))break;return r;case"style":if(r.hasAttribute("data-precedence"))break;return r;case"script":if(m=r.getAttribute("src"),(m!==(d.src==null?null:d.src)||r.getAttribute("type")!==(d.type==null?null:d.type)||r.getAttribute("crossorigin")!==(d.crossOrigin==null?null:d.crossOrigin))&&m&&r.hasAttribute("async")&&!r.hasAttribute("itemprop"))break;return r;default:return r}}else if(s==="input"&&r.type==="hidden"){var m=d.name==null?null:""+d.name;if(d.type==="hidden"&&r.getAttribute("name")===m)return r}else return r;if(r=lr(r.nextSibling),r===null)break}return null}function jN(r,s,a){if(s==="")return null;for(;r.nodeType!==3;)if((r.nodeType!==1||r.nodeName!=="INPUT"||r.type!=="hidden")&&!a||(r=lr(r.nextSibling),r===null))return null;return r}function lg(r){return r.data==="$!"||r.data==="$?"&&r.ownerDocument.readyState==="complete"}function PN(r,s){var a=r.ownerDocument;if(r.data!=="$?"||a.readyState==="complete")s();else{var c=function(){s(),a.removeEventListener("DOMContentLoaded",c)};a.addEventListener("DOMContentLoaded",c),r._reactRetry=c}}function lr(r){for(;r!=null;r=r.nextSibling){var s=r.nodeType;if(s===1||s===3)break;if(s===8){if(s=r.data,s==="$"||s==="$!"||s==="$?"||s==="F!"||s==="F")break;if(s==="/$")return null}}return r}var cg=null;function Px(r){r=r.previousSibling;for(var s=0;r;){if(r.nodeType===8){var a=r.data;if(a==="$"||a==="$!"||a==="$?"){if(s===0)return r;s--}else a==="/$"&&s++}r=r.previousSibling}return null}function $x(r,s,a){switch(s=Ld(a),r){case"html":if(r=s.documentElement,!r)throw Error(i(452));return r;case"head":if(r=s.head,!r)throw Error(i(453));return r;case"body":if(r=s.body,!r)throw Error(i(454));return r;default:throw Error(i(451))}}function Gl(r){for(var s=r.attributes;s.length;)r.removeAttributeNode(s[0]);Se(r)}var Gn=new Map,Ux=new Set;function jd(r){return typeof r.getRootNode=="function"?r.getRootNode():r.nodeType===9?r:r.ownerDocument}var si=X.d;X.d={f:$N,r:UN,D:zN,C:BN,L:HN,m:FN,X:VN,S:qN,M:GN};function $N(){var r=si.f(),s=Rd();return r||s}function UN(r){var s=Xe(r);s!==null&&s.tag===5&&s.type==="form"?sS(s):si.r(r)}var ua=typeof document>"u"?null:document;function zx(r,s,a){var c=ua;if(c&&typeof s=="string"&&s){var d=Un(s);d='link[rel="'+r+'"][href="'+d+'"]',typeof a=="string"&&(d+='[crossorigin="'+a+'"]'),Ux.has(d)||(Ux.add(d),r={rel:r,crossOrigin:a,href:s},c.querySelector(d)===null&&(s=c.createElement("link"),Zt(s,"link",r),Me(s),c.head.appendChild(s)))}}function zN(r){si.D(r),zx("dns-prefetch",r,null)}function BN(r,s){si.C(r,s),zx("preconnect",r,s)}function HN(r,s,a){si.L(r,s,a);var c=ua;if(c&&r&&s){var d='link[rel="preload"][as="'+Un(s)+'"]';s==="image"&&a&&a.imageSrcSet?(d+='[imagesrcset="'+Un(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(d+='[imagesizes="'+Un(a.imageSizes)+'"]')):d+='[href="'+Un(r)+'"]';var m=d;switch(s){case"style":m=da(r);break;case"script":m=fa(r)}Gn.has(m)||(r=y({rel:"preload",href:s==="image"&&a&&a.imageSrcSet?void 0:r,as:s},a),Gn.set(m,r),c.querySelector(d)!==null||s==="style"&&c.querySelector(Wl(m))||s==="script"&&c.querySelector(Yl(m))||(s=c.createElement("link"),Zt(s,"link",r),Me(s),c.head.appendChild(s)))}}function FN(r,s){si.m(r,s);var a=ua;if(a&&r){var c=s&&typeof s.as=="string"?s.as:"script",d='link[rel="modulepreload"][as="'+Un(c)+'"][href="'+Un(r)+'"]',m=d;switch(c){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":m=fa(r)}if(!Gn.has(m)&&(r=y({rel:"modulepreload",href:r},s),Gn.set(m,r),a.querySelector(d)===null)){switch(c){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Yl(m)))return}c=a.createElement("link"),Zt(c,"link",r),Me(c),a.head.appendChild(c)}}}function qN(r,s,a){si.S(r,s,a);var c=ua;if(c&&r){var d=Et(c).hoistableStyles,m=da(r);s=s||"default";var S=d.get(m);if(!S){var E={loading:0,preload:null};if(S=c.querySelector(Wl(m)))E.loading=5;else{r=y({rel:"stylesheet",href:r,"data-precedence":s},a),(a=Gn.get(m))&&ug(r,a);var j=S=c.createElement("link");Me(j),Zt(j,"link",r),j._p=new Promise(function(Q,re){j.onload=Q,j.onerror=re}),j.addEventListener("load",function(){E.loading|=1}),j.addEventListener("error",function(){E.loading|=2}),E.loading|=4,Pd(S,s,c)}S={type:"stylesheet",instance:S,count:1,state:E},d.set(m,S)}}}function VN(r,s){si.X(r,s);var a=ua;if(a&&r){var c=Et(a).hoistableScripts,d=fa(r),m=c.get(d);m||(m=a.querySelector(Yl(d)),m||(r=y({src:r,async:!0},s),(s=Gn.get(d))&&dg(r,s),m=a.createElement("script"),Me(m),Zt(m,"link",r),a.head.appendChild(m)),m={type:"script",instance:m,count:1,state:null},c.set(d,m))}}function GN(r,s){si.M(r,s);var a=ua;if(a&&r){var c=Et(a).hoistableScripts,d=fa(r),m=c.get(d);m||(m=a.querySelector(Yl(d)),m||(r=y({src:r,async:!0,type:"module"},s),(s=Gn.get(d))&&dg(r,s),m=a.createElement("script"),Me(m),Zt(m,"link",r),a.head.appendChild(m)),m={type:"script",instance:m,count:1,state:null},c.set(d,m))}}function Bx(r,s,a,c){var d=(d=pe.current)?jd(d):null;if(!d)throw Error(i(446));switch(r){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(s=da(a.href),a=Et(d).hoistableStyles,c=a.get(s),c||(c={type:"style",instance:null,count:0,state:null},a.set(s,c)),c):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){r=da(a.href);var m=Et(d).hoistableStyles,S=m.get(r);if(S||(d=d.ownerDocument||d,S={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},m.set(r,S),(m=d.querySelector(Wl(r)))&&!m._p&&(S.instance=m,S.state.loading=5),Gn.has(r)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Gn.set(r,a),m||WN(d,r,a,S.state))),s&&c===null)throw Error(i(528,""));return S}if(s&&c!==null)throw Error(i(529,""));return null;case"script":return s=a.async,a=a.src,typeof a=="string"&&s&&typeof s!="function"&&typeof s!="symbol"?(s=fa(a),a=Et(d).hoistableScripts,c=a.get(s),c||(c={type:"script",instance:null,count:0,state:null},a.set(s,c)),c):{type:"void",instance:null,count:0,state:null};default:throw Error(i(444,r))}}function da(r){return'href="'+Un(r)+'"'}function Wl(r){return'link[rel="stylesheet"]['+r+"]"}function Hx(r){return y({},r,{"data-precedence":r.precedence,precedence:null})}function WN(r,s,a,c){r.querySelector('link[rel="preload"][as="style"]['+s+"]")?c.loading=1:(s=r.createElement("link"),c.preload=s,s.addEventListener("load",function(){return c.loading|=1}),s.addEventListener("error",function(){return c.loading|=2}),Zt(s,"link",a),Me(s),r.head.appendChild(s))}function fa(r){return'[src="'+Un(r)+'"]'}function Yl(r){return"script[async]"+r}function Fx(r,s,a){if(s.count++,s.instance===null)switch(s.type){case"style":var c=r.querySelector('style[data-href~="'+Un(a.href)+'"]');if(c)return s.instance=c,Me(c),c;var d=y({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return c=(r.ownerDocument||r).createElement("style"),Me(c),Zt(c,"style",d),Pd(c,a.precedence,r),s.instance=c;case"stylesheet":d=da(a.href);var m=r.querySelector(Wl(d));if(m)return s.state.loading|=4,s.instance=m,Me(m),m;c=Hx(a),(d=Gn.get(d))&&ug(c,d),m=(r.ownerDocument||r).createElement("link"),Me(m);var S=m;return S._p=new Promise(function(E,j){S.onload=E,S.onerror=j}),Zt(m,"link",c),s.state.loading|=4,Pd(m,a.precedence,r),s.instance=m;case"script":return m=fa(a.src),(d=r.querySelector(Yl(m)))?(s.instance=d,Me(d),d):(c=a,(d=Gn.get(m))&&(c=y({},a),dg(c,d)),r=r.ownerDocument||r,d=r.createElement("script"),Me(d),Zt(d,"link",c),r.head.appendChild(d),s.instance=d);case"void":return null;default:throw Error(i(443,s.type))}else s.type==="stylesheet"&&(s.state.loading&4)===0&&(c=s.instance,s.state.loading|=4,Pd(c,a.precedence,r));return s.instance}function Pd(r,s,a){for(var c=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),d=c.length?c[c.length-1]:null,m=d,S=0;S<c.length;S++){var E=c[S];if(E.dataset.precedence===s)m=E;else if(m!==d)break}m?m.parentNode.insertBefore(r,m.nextSibling):(s=a.nodeType===9?a.head:a,s.insertBefore(r,s.firstChild))}function ug(r,s){r.crossOrigin==null&&(r.crossOrigin=s.crossOrigin),r.referrerPolicy==null&&(r.referrerPolicy=s.referrerPolicy),r.title==null&&(r.title=s.title)}function dg(r,s){r.crossOrigin==null&&(r.crossOrigin=s.crossOrigin),r.referrerPolicy==null&&(r.referrerPolicy=s.referrerPolicy),r.integrity==null&&(r.integrity=s.integrity)}var $d=null;function qx(r,s,a){if($d===null){var c=new Map,d=$d=new Map;d.set(a,c)}else d=$d,c=d.get(a),c||(c=new Map,d.set(a,c));if(c.has(r))return c;for(c.set(r,null),a=a.getElementsByTagName(r),d=0;d<a.length;d++){var m=a[d];if(!(m[_e]||m[ce]||r==="link"&&m.getAttribute("rel")==="stylesheet")&&m.namespaceURI!=="http://www.w3.org/2000/svg"){var S=m.getAttribute(s)||"";S=r+S;var E=c.get(S);E?E.push(m):c.set(S,[m])}}return c}function Vx(r,s,a){r=r.ownerDocument||r,r.head.insertBefore(a,s==="title"?r.querySelector("head > title"):null)}function YN(r,s,a){if(a===1||s.itemProp!=null)return!1;switch(r){case"meta":case"title":return!0;case"style":if(typeof s.precedence!="string"||typeof s.href!="string"||s.href==="")break;return!0;case"link":if(typeof s.rel!="string"||typeof s.href!="string"||s.href===""||s.onLoad||s.onError)break;switch(s.rel){case"stylesheet":return r=s.disabled,typeof s.precedence=="string"&&r==null;default:return!0}case"script":if(s.async&&typeof s.async!="function"&&typeof s.async!="symbol"&&!s.onLoad&&!s.onError&&s.src&&typeof s.src=="string")return!0}return!1}function Gx(r){return!(r.type==="stylesheet"&&(r.state.loading&3)===0)}var Ql=null;function QN(){}function KN(r,s,a){if(Ql===null)throw Error(i(475));var c=Ql;if(s.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(s.state.loading&4)===0){if(s.instance===null){var d=da(a.href),m=r.querySelector(Wl(d));if(m){r=m._p,r!==null&&typeof r=="object"&&typeof r.then=="function"&&(c.count++,c=Ud.bind(c),r.then(c,c)),s.state.loading|=4,s.instance=m,Me(m);return}m=r.ownerDocument||r,a=Hx(a),(d=Gn.get(d))&&ug(a,d),m=m.createElement("link"),Me(m);var S=m;S._p=new Promise(function(E,j){S.onload=E,S.onerror=j}),Zt(m,"link",a),s.instance=m}c.stylesheets===null&&(c.stylesheets=new Map),c.stylesheets.set(s,r),(r=s.state.preload)&&(s.state.loading&3)===0&&(c.count++,s=Ud.bind(c),r.addEventListener("load",s),r.addEventListener("error",s))}}function XN(){if(Ql===null)throw Error(i(475));var r=Ql;return r.stylesheets&&r.count===0&&fg(r,r.stylesheets),0<r.count?function(s){var a=setTimeout(function(){if(r.stylesheets&&fg(r,r.stylesheets),r.unsuspend){var c=r.unsuspend;r.unsuspend=null,c()}},6e4);return r.unsuspend=s,function(){r.unsuspend=null,clearTimeout(a)}}:null}function Ud(){if(this.count--,this.count===0){if(this.stylesheets)fg(this,this.stylesheets);else if(this.unsuspend){var r=this.unsuspend;this.unsuspend=null,r()}}}var zd=null;function fg(r,s){r.stylesheets=null,r.unsuspend!==null&&(r.count++,zd=new Map,s.forEach(ZN,r),zd=null,Ud.call(r))}function ZN(r,s){if(!(s.state.loading&4)){var a=zd.get(r);if(a)var c=a.get(null);else{a=new Map,zd.set(r,a);for(var d=r.querySelectorAll("link[data-precedence],style[data-precedence]"),m=0;m<d.length;m++){var S=d[m];(S.nodeName==="LINK"||S.getAttribute("media")!=="not all")&&(a.set(S.dataset.precedence,S),c=S)}c&&a.set(null,c)}d=s.instance,S=d.getAttribute("data-precedence"),m=a.get(S)||c,m===c&&a.set(null,d),a.set(S,d),this.count++,c=Ud.bind(this),d.addEventListener("load",c),d.addEventListener("error",c),m?m.parentNode.insertBefore(d,m.nextSibling):(r=r.nodeType===9?r.head:r,r.insertBefore(d,r.firstChild)),s.state.loading|=4}}var Kl={$$typeof:T,Provider:null,Consumer:null,_currentValue:ne,_currentValue2:ne,_threadCount:0};function JN(r,s,a,c,d,m,S,E){this.tag=1,this.containerInfo=r,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=No(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=No(0),this.hiddenUpdates=No(null),this.identifierPrefix=c,this.onUncaughtError=d,this.onCaughtError=m,this.onRecoverableError=S,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=E,this.incompleteTransitions=new Map}function Wx(r,s,a,c,d,m,S,E,j,Q,re,oe){return r=new JN(r,s,a,S,E,j,Q,oe),s=1,m===!0&&(s|=24),m=Cn(3,null,null,s),r.current=m,m.stateNode=r,s=Wp(),s.refCount++,r.pooledCache=s,s.refCount++,m.memoizedState={element:c,isDehydrated:a,cache:s},Xp(m),r}function Yx(r){return r?(r=Fo,r):Fo}function Qx(r,s,a,c,d,m){d=Yx(d),c.context===null?c.context=d:c.pendingContext=d,c=Oi(s),c.payload={element:a},m=m===void 0?null:m,m!==null&&(c.callback=m),a=Mi(r,c,s),a!==null&&(Dn(a,r,s),Tl(a,r,s))}function Kx(r,s){if(r=r.memoizedState,r!==null&&r.dehydrated!==null){var a=r.retryLane;r.retryLane=a!==0&&a<s?a:s}}function hg(r,s){Kx(r,s),(r=r.alternate)&&Kx(r,s)}function Xx(r){if(r.tag===13){var s=Ho(r,67108864);s!==null&&Dn(s,r,67108864),hg(r,67108864)}}var Bd=!0;function eO(r,s,a,c){var d=P.T;P.T=null;var m=X.p;try{X.p=2,pg(r,s,a,c)}finally{X.p=m,P.T=d}}function tO(r,s,a,c){var d=P.T;P.T=null;var m=X.p;try{X.p=8,pg(r,s,a,c)}finally{X.p=m,P.T=d}}function pg(r,s,a,c){if(Bd){var d=mg(c);if(d===null)tg(r,s,c,Hd,a),Jx(r,c);else if(rO(d,r,s,a,c))c.stopPropagation();else if(Jx(r,c),s&4&&-1<nO.indexOf(r)){for(;d!==null;){var m=Xe(d);if(m!==null)switch(m.tag){case 3:if(m=m.stateNode,m.current.memoizedState.isDehydrated){var S=Br(m.pendingLanes);if(S!==0){var E=m;for(E.pendingLanes|=2,E.entangledLanes|=2;S;){var j=1<<31-Qt(S);E.entanglements[1]|=j,S&=~j}Dr(m),(nt&6)===0&&(Cd=Yt()+500,Fl(0))}}break;case 13:E=Ho(m,2),E!==null&&Dn(E,m,2),Rd(),hg(m,2)}if(m=mg(c),m===null&&tg(r,s,c,Hd,a),m===d)break;d=m}d!==null&&c.stopPropagation()}else tg(r,s,c,null,a)}}function mg(r){return r=bp(r),gg(r)}var Hd=null;function gg(r){if(Hd=null,r=Ue(r),r!==null){var s=l(r);if(s===null)r=null;else{var a=s.tag;if(a===13){if(r=u(s),r!==null)return r;r=null}else if(a===3){if(s.stateNode.current.memoizedState.isDehydrated)return s.tag===3?s.stateNode.containerInfo:null;r=null}else s!==r&&(r=null)}}return Hd=r,null}function Zx(r){switch(r){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(sl()){case Ds:return 2;case Io:return 8;case Do:case zr:return 32;case Ri:return 268435456;default:return 32}default:return 32}}var yg=!1,Wi=null,Yi=null,Qi=null,Xl=new Map,Zl=new Map,Ki=[],nO="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Jx(r,s){switch(r){case"focusin":case"focusout":Wi=null;break;case"dragenter":case"dragleave":Yi=null;break;case"mouseover":case"mouseout":Qi=null;break;case"pointerover":case"pointerout":Xl.delete(s.pointerId);break;case"gotpointercapture":case"lostpointercapture":Zl.delete(s.pointerId)}}function Jl(r,s,a,c,d,m){return r===null||r.nativeEvent!==m?(r={blockedOn:s,domEventName:a,eventSystemFlags:c,nativeEvent:m,targetContainers:[d]},s!==null&&(s=Xe(s),s!==null&&Xx(s)),r):(r.eventSystemFlags|=c,s=r.targetContainers,d!==null&&s.indexOf(d)===-1&&s.push(d),r)}function rO(r,s,a,c,d){switch(s){case"focusin":return Wi=Jl(Wi,r,s,a,c,d),!0;case"dragenter":return Yi=Jl(Yi,r,s,a,c,d),!0;case"mouseover":return Qi=Jl(Qi,r,s,a,c,d),!0;case"pointerover":var m=d.pointerId;return Xl.set(m,Jl(Xl.get(m)||null,r,s,a,c,d)),!0;case"gotpointercapture":return m=d.pointerId,Zl.set(m,Jl(Zl.get(m)||null,r,s,a,c,d)),!0}return!1}function e1(r){var s=Ue(r.target);if(s!==null){var a=l(s);if(a!==null){if(s=a.tag,s===13){if(s=u(a),s!==null){r.blockedOn=s,W(r.priority,function(){if(a.tag===13){var c=In();c=al(c);var d=Ho(a,c);d!==null&&Dn(d,a,c),hg(a,c)}});return}}else if(s===3&&a.stateNode.current.memoizedState.isDehydrated){r.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}r.blockedOn=null}function Fd(r){if(r.blockedOn!==null)return!1;for(var s=r.targetContainers;0<s.length;){var a=mg(r.nativeEvent);if(a===null){a=r.nativeEvent;var c=new a.constructor(a.type,a);_p=c,a.target.dispatchEvent(c),_p=null}else return s=Xe(a),s!==null&&Xx(s),r.blockedOn=a,!1;s.shift()}return!0}function t1(r,s,a){Fd(r)&&a.delete(s)}function iO(){yg=!1,Wi!==null&&Fd(Wi)&&(Wi=null),Yi!==null&&Fd(Yi)&&(Yi=null),Qi!==null&&Fd(Qi)&&(Qi=null),Xl.forEach(t1),Zl.forEach(t1)}function qd(r,s){r.blockedOn===s&&(r.blockedOn=null,yg||(yg=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,iO)))}var Vd=null;function n1(r){Vd!==r&&(Vd=r,e.unstable_scheduleCallback(e.unstable_NormalPriority,function(){Vd===r&&(Vd=null);for(var s=0;s<r.length;s+=3){var a=r[s],c=r[s+1],d=r[s+2];if(typeof c!="function"){if(gg(c||a)===null)continue;break}var m=Xe(a);m!==null&&(r.splice(s,3),s-=3,gm(m,{pending:!0,data:d,method:a.method,action:c},c,d))}}))}function ec(r){function s(j){return qd(j,r)}Wi!==null&&qd(Wi,r),Yi!==null&&qd(Yi,r),Qi!==null&&qd(Qi,r),Xl.forEach(s),Zl.forEach(s);for(var a=0;a<Ki.length;a++){var c=Ki[a];c.blockedOn===r&&(c.blockedOn=null)}for(;0<Ki.length&&(a=Ki[0],a.blockedOn===null);)e1(a),a.blockedOn===null&&Ki.shift();if(a=(r.ownerDocument||r).$$reactFormReplay,a!=null)for(c=0;c<a.length;c+=3){var d=a[c],m=a[c+1],S=d[fe]||null;if(typeof m=="function")S||n1(a);else if(S){var E=null;if(m&&m.hasAttribute("formAction")){if(d=m,S=m[fe]||null)E=S.formAction;else if(gg(d)!==null)continue}else E=S.action;typeof E=="function"?a[c+1]=E:(a.splice(c,3),c-=3),n1(a)}}}function vg(r){this._internalRoot=r}Gd.prototype.render=vg.prototype.render=function(r){var s=this._internalRoot;if(s===null)throw Error(i(409));var a=s.current,c=In();Qx(a,c,r,s,null,null)},Gd.prototype.unmount=vg.prototype.unmount=function(){var r=this._internalRoot;if(r!==null){this._internalRoot=null;var s=r.containerInfo;Qx(r.current,2,null,r,null,null),Rd(),s[ye]=null}};function Gd(r){this._internalRoot=r}Gd.prototype.unstable_scheduleHydration=function(r){if(r){var s=$();r={blockedOn:null,target:r,priority:s};for(var a=0;a<Ki.length&&s!==0&&s<Ki[a].priority;a++);Ki.splice(a,0,r),a===0&&e1(r)}};var r1=t.version;if(r1!=="19.1.1")throw Error(i(527,r1,"19.1.1"));X.findDOMNode=function(r){var s=r._reactInternals;if(s===void 0)throw typeof r.render=="function"?Error(i(188)):(r=Object.keys(r).join(","),Error(i(268,r)));return r=p(s),r=r!==null?h(r):null,r=r===null?null:r.stateNode,r};var sO={bundleType:0,version:"19.1.1",rendererPackageName:"react-dom",currentDispatcherRef:P,reconcilerVersion:"19.1.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Wd=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Wd.isDisabled&&Wd.supportsFiber)try{pn=Wd.inject(sO),_t=Wd}catch{}}return nc.createRoot=function(r,s){if(!o(r))throw Error(i(299));var a=!1,c="",d=_S,m=bS,S=SS,E=null;return s!=null&&(s.unstable_strictMode===!0&&(a=!0),s.identifierPrefix!==void 0&&(c=s.identifierPrefix),s.onUncaughtError!==void 0&&(d=s.onUncaughtError),s.onCaughtError!==void 0&&(m=s.onCaughtError),s.onRecoverableError!==void 0&&(S=s.onRecoverableError),s.unstable_transitionCallbacks!==void 0&&(E=s.unstable_transitionCallbacks)),s=Wx(r,1,!1,null,null,a,c,d,m,S,E,null),r[ye]=s.current,eg(r),new vg(s)},nc.hydrateRoot=function(r,s,a){if(!o(r))throw Error(i(299));var c=!1,d="",m=_S,S=bS,E=SS,j=null,Q=null;return a!=null&&(a.unstable_strictMode===!0&&(c=!0),a.identifierPrefix!==void 0&&(d=a.identifierPrefix),a.onUncaughtError!==void 0&&(m=a.onUncaughtError),a.onCaughtError!==void 0&&(S=a.onCaughtError),a.onRecoverableError!==void 0&&(E=a.onRecoverableError),a.unstable_transitionCallbacks!==void 0&&(j=a.unstable_transitionCallbacks),a.formState!==void 0&&(Q=a.formState)),s=Wx(r,1,!0,s,a??null,c,d,m,S,E,j,Q),s.context=Yx(null),a=s.current,c=In(),c=al(c),d=Oi(c),d.callback=null,Mi(a,d,c),a=c,s.current.lanes=a,Ms(s,a),Dr(s),r[ye]=s.current,eg(r),new Gd(s)},nc.version="19.1.1",nc}var h1;function mO(){if(h1)return Sg.exports;h1=1;function e(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch(t){console.error(t)}}return e(),Sg.exports=pO(),Sg.exports}var gO=mO(),Cg={exports:{}},Tg={};/**
 * @license React
 * use-sync-external-store-with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var p1;function yO(){if(p1)return Tg;p1=1;var e=Ih();function t(p,h){return p===h&&(p!==0||1/p===1/h)||p!==p&&h!==h}var n=typeof Object.is=="function"?Object.is:t,i=e.useSyncExternalStore,o=e.useRef,l=e.useEffect,u=e.useMemo,f=e.useDebugValue;return Tg.useSyncExternalStoreWithSelector=function(p,h,y,_,v){var b=o(null);if(b.current===null){var x={hasValue:!1,value:null};b.current=x}else x=b.current;b=u(function(){function R(N){if(!k){if(k=!0,M=N,N=_(N),v!==void 0&&x.hasValue){var A=x.value;if(v(A,N))return T=A}return T=N}if(A=T,n(M,N))return A;var L=_(N);return v!==void 0&&v(A,L)?(M=N,A):(M=N,T=L)}var k=!1,M,T,I=y===void 0?null:y;return[function(){return R(h())},I===null?void 0:function(){return R(I())}]},[h,y,_,v]);var D=i(p,b[0],b[1]);return l(function(){x.hasValue=!0,x.value=D},[D]),f(D),D},Tg}var m1;function vO(){return m1||(m1=1,Cg.exports=yO()),Cg.exports}var _O=vO();function nT(e){e()}function bO(){let e=null,t=null;return{clear(){e=null,t=null},notify(){nT(()=>{let n=e;for(;n;)n.callback(),n=n.next})},get(){const n=[];let i=e;for(;i;)n.push(i),i=i.next;return n},subscribe(n){let i=!0;const o=t={callback:n,next:null,prev:t};return o.prev?o.prev.next=o:e=o,function(){!i||e===null||(i=!1,o.next?o.next.prev=o.prev:t=o.prev,o.prev?o.prev.next=o.next:e=o.next)}}}}var g1={notify(){},get:()=>[]};function SO(e,t){let n,i=g1,o=0,l=!1;function u(D){y();const R=i.subscribe(D);let k=!1;return()=>{k||(k=!0,R(),_())}}function f(){i.notify()}function p(){x.onStateChange&&x.onStateChange()}function h(){return l}function y(){o++,n||(n=e.subscribe(p),i=bO())}function _(){o--,n&&o===0&&(n(),n=void 0,i.clear(),i=g1)}function v(){l||(l=!0,y())}function b(){l&&(l=!1,_())}const x={addNestedSub:u,notifyNestedSubs:f,handleChangeWrapper:p,isSubscribed:h,trySubscribe:v,tryUnsubscribe:b,getListeners:()=>i};return x}var xO=()=>typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",wO=xO(),EO=()=>typeof navigator<"u"&&navigator.product==="ReactNative",CO=EO(),TO=()=>wO||CO?C.useLayoutEffect:C.useEffect,RO=TO();function y1(e,t){return e===t?e!==0||t!==0||1/e===1/t:e!==e&&t!==t}function Cc(e,t){if(y1(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;const n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(let o=0;o<n.length;o++)if(!Object.prototype.hasOwnProperty.call(t,n[o])||!y1(e[n[o]],t[n[o]]))return!1;return!0}var AO=Symbol.for("react-redux-context"),IO=typeof globalThis<"u"?globalThis:{};function DO(){if(!C.createContext)return{};const e=IO[AO]??=new Map;let t=e.get(C.createContext);return t||(t=C.createContext(null),e.set(C.createContext,t)),t}var gs=DO();function kO(e){const{children:t,context:n,serverState:i,store:o}=e,l=C.useMemo(()=>{const p=SO(o);return{store:o,subscription:p,getServerState:i?()=>i:void 0}},[o,i]),u=C.useMemo(()=>o.getState(),[o]);RO(()=>{const{subscription:p}=l;return p.onStateChange=p.notifyNestedSubs,p.trySubscribe(),u!==o.getState()&&p.notifyNestedSubs(),()=>{p.tryUnsubscribe(),p.onStateChange=void 0}},[l,u]);const f=n||gs;return C.createElement(f.Provider,{value:l},t)}var NO=kO;function Lv(e=gs){return function(){return C.useContext(e)}}var rT=Lv();function iT(e=gs){const t=e===gs?rT:Lv(e),n=()=>{const{store:i}=t();return i};return Object.assign(n,{withTypes:()=>n}),n}var sT=iT();function OO(e=gs){const t=e===gs?sT:iT(e),n=()=>t().dispatch;return Object.assign(n,{withTypes:()=>n}),n}var oT=OO(),MO=(e,t)=>e===t;function LO(e=gs){const t=e===gs?rT:Lv(e),n=(i,o={})=>{const{equalityFn:l=MO}=typeof o=="function"?{equalityFn:o}:o,u=t(),{store:f,subscription:p,getServerState:h}=u;C.useRef(!0);const y=C.useCallback({[i.name](v){return i(v)}}[i.name],[i]),_=_O.useSyncExternalStoreWithSelector(p.addNestedSub,f.getState,h||f.getState,y,l);return C.useDebugValue(_),_};return Object.assign(n,{withTypes:()=>n}),n}var aT=LO(),jO=nT;/**
 * react-router v7.9.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var lT=e=>{throw TypeError(e)},PO=(e,t,n)=>t.has(e)||lT("Cannot "+n),Rg=(e,t,n)=>(PO(e,t,"read from private field"),n?n.call(e):t.get(e)),$O=(e,t,n)=>t.has(e)?lT("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,n),v1="popstate";function UO(e={}){function t(o,l){let{pathname:u="/",search:f="",hash:p=""}=xi(o.location.hash.substring(1));return!u.startsWith("/")&&!u.startsWith(".")&&(u="/"+u),zc("",{pathname:u,search:f,hash:p},l.state&&l.state.usr||null,l.state&&l.state.key||"default")}function n(o,l){let u=o.document.querySelector("base"),f="";if(u&&u.getAttribute("href")){let p=o.location.href,h=p.indexOf("#");f=h===-1?p:p.slice(0,h)}return f+"#"+(typeof l=="string"?l:ys(l))}function i(o,l){xt(o.pathname.charAt(0)==="/",`relative pathnames are not supported in hash history.push(${JSON.stringify(l)})`)}return BO(t,n,i,e)}function Pe(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function xt(e,t){if(!e){typeof console<"u"&&console.warn(t);try{throw new Error(t)}catch{}}}function zO(){return Math.random().toString(36).substring(2,10)}function _1(e,t){return{usr:e.state,key:e.key,idx:t}}function zc(e,t,n=null,i){return{pathname:typeof e=="string"?e:e.pathname,search:"",hash:"",...typeof t=="string"?xi(t):t,state:n,key:t&&t.key||i||zO()}}function ys({pathname:e="/",search:t="",hash:n=""}){return t&&t!=="?"&&(e+=t.charAt(0)==="?"?t:"?"+t),n&&n!=="#"&&(e+=n.charAt(0)==="#"?n:"#"+n),e}function xi(e){let t={};if(e){let n=e.indexOf("#");n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let i=e.indexOf("?");i>=0&&(t.search=e.substring(i),e=e.substring(0,i)),e&&(t.pathname=e)}return t}function BO(e,t,n,i={}){let{window:o=document.defaultView,v5Compat:l=!1}=i,u=o.history,f="POP",p=null,h=y();h==null&&(h=0,u.replaceState({...u.state,idx:h},""));function y(){return(u.state||{idx:null}).idx}function _(){f="POP";let R=y(),k=R==null?null:R-h;h=R,p&&p({action:f,location:D.location,delta:k})}function v(R,k){f="PUSH";let M=zc(D.location,R,k);n&&n(M,R),h=y()+1;let T=_1(M,h),I=D.createHref(M);try{u.pushState(T,"",I)}catch(N){if(N instanceof DOMException&&N.name==="DataCloneError")throw N;o.location.assign(I)}l&&p&&p({action:f,location:D.location,delta:1})}function b(R,k){f="REPLACE";let M=zc(D.location,R,k);n&&n(M,R),h=y();let T=_1(M,h),I=D.createHref(M);u.replaceState(T,"",I),l&&p&&p({action:f,location:D.location,delta:0})}function x(R){return cT(R)}let D={get action(){return f},get location(){return e(o,u)},listen(R){if(p)throw new Error("A history only accepts one active listener");return o.addEventListener(v1,_),p=R,()=>{o.removeEventListener(v1,_),p=null}},createHref(R){return t(o,R)},createURL:x,encodeLocation(R){let k=x(R);return{pathname:k.pathname,search:k.search,hash:k.hash}},push:v,replace:b,go(R){return u.go(R)}};return D}function cT(e,t=!1){let n="http://localhost";typeof window<"u"&&(n=window.location.origin!=="null"?window.location.origin:window.location.href),Pe(n,"No window.location.(origin|href) available to create URL");let i=typeof e=="string"?e:ys(e);return i=i.replace(/ $/,"%20"),!t&&i.startsWith("//")&&(i=n+i),new URL(i,n)}var _c,b1=class{constructor(e){if($O(this,_c,new Map),e)for(let[t,n]of e)this.set(t,n)}get(e){if(Rg(this,_c).has(e))return Rg(this,_c).get(e);if(e.defaultValue!==void 0)return e.defaultValue;throw new Error("No value found for context")}set(e,t){Rg(this,_c).set(e,t)}};_c=new WeakMap;var HO=new Set(["lazy","caseSensitive","path","id","index","children"]);function FO(e){return HO.has(e)}var qO=new Set(["lazy","caseSensitive","path","id","index","middleware","children"]);function VO(e){return qO.has(e)}function GO(e){return e.index===!0}function Bc(e,t,n=[],i={},o=!1){return e.map((l,u)=>{let f=[...n,String(u)],p=typeof l.id=="string"?l.id:f.join("-");if(Pe(l.index!==!0||!l.children,"Cannot specify children on an index route"),Pe(o||!i[p],`Found a route id collision on id "${p}".  Route id's must be globally unique within Data Router usages`),GO(l)){let h={...l,...t(l),id:p};return i[p]=h,h}else{let h={...l,...t(l),id:p,children:void 0};return i[p]=h,l.children&&(h.children=Bc(l.children,t,f,i,o)),h}})}function is(e,t,n="/"){return gf(e,t,n,!1)}function gf(e,t,n,i){let o=typeof t=="string"?xi(t):t,l=Jn(o.pathname||"/",n);if(l==null)return null;let u=uT(e);YO(u);let f=null;for(let p=0;f==null&&p<u.length;++p){let h=sM(l);f=rM(u[p],h,i)}return f}function WO(e,t){let{route:n,pathname:i,params:o}=e;return{id:n.id,pathname:i,params:o,data:t[n.id],loaderData:t[n.id],handle:n.handle}}function uT(e,t=[],n=[],i="",o=!1){let l=(u,f,p=o,h)=>{let y={relativePath:h===void 0?u.path||"":h,caseSensitive:u.caseSensitive===!0,childrenIndex:f,route:u};if(y.relativePath.startsWith("/")){if(!y.relativePath.startsWith(i)&&p)return;Pe(y.relativePath.startsWith(i),`Absolute route path "${y.relativePath}" nested under path "${i}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),y.relativePath=y.relativePath.slice(i.length)}let _=Nr([i,y.relativePath]),v=n.concat(y);u.children&&u.children.length>0&&(Pe(u.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${_}".`),uT(u.children,t,v,_,p)),!(u.path==null&&!u.index)&&t.push({path:_,score:tM(_,u.index),routesMeta:v})};return e.forEach((u,f)=>{if(u.path===""||!u.path?.includes("?"))l(u,f);else for(let p of dT(u.path))l(u,f,!0,p)}),t}function dT(e){let t=e.split("/");if(t.length===0)return[];let[n,...i]=t,o=n.endsWith("?"),l=n.replace(/\?$/,"");if(i.length===0)return o?[l,""]:[l];let u=dT(i.join("/")),f=[];return f.push(...u.map(p=>p===""?l:[l,p].join("/"))),o&&f.push(...u),f.map(p=>e.startsWith("/")&&p===""?"/":p)}function YO(e){e.sort((t,n)=>t.score!==n.score?n.score-t.score:nM(t.routesMeta.map(i=>i.childrenIndex),n.routesMeta.map(i=>i.childrenIndex)))}var QO=/^:[\w-]+$/,KO=3,XO=2,ZO=1,JO=10,eM=-2,S1=e=>e==="*";function tM(e,t){let n=e.split("/"),i=n.length;return n.some(S1)&&(i+=eM),t&&(i+=XO),n.filter(o=>!S1(o)).reduce((o,l)=>o+(QO.test(l)?KO:l===""?ZO:JO),i)}function nM(e,t){return e.length===t.length&&e.slice(0,-1).every((i,o)=>i===t[o])?e[e.length-1]-t[t.length-1]:0}function rM(e,t,n=!1){let{routesMeta:i}=e,o={},l="/",u=[];for(let f=0;f<i.length;++f){let p=i[f],h=f===i.length-1,y=l==="/"?t:t.slice(l.length)||"/",_=Lf({path:p.relativePath,caseSensitive:p.caseSensitive,end:h},y),v=p.route;if(!_&&h&&n&&!i[i.length-1].route.index&&(_=Lf({path:p.relativePath,caseSensitive:p.caseSensitive,end:!1},y)),!_)return null;Object.assign(o,_.params),u.push({params:o,pathname:Nr([l,_.pathname]),pathnameBase:cM(Nr([l,_.pathnameBase])),route:v}),_.pathnameBase!=="/"&&(l=Nr([l,_.pathnameBase]))}return u}function Lf(e,t){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[n,i]=iM(e.path,e.caseSensitive,e.end),o=t.match(n);if(!o)return null;let l=o[0],u=l.replace(/(.)\/+$/,"$1"),f=o.slice(1);return{params:i.reduce((h,{paramName:y,isOptional:_},v)=>{if(y==="*"){let x=f[v]||"";u=l.slice(0,l.length-x.length).replace(/(.)\/+$/,"$1")}const b=f[v];return _&&!b?h[y]=void 0:h[y]=(b||"").replace(/%2F/g,"/"),h},{}),pathname:l,pathnameBase:u,pattern:e}}function iM(e,t=!1,n=!0){xt(e==="*"||!e.endsWith("*")||e.endsWith("/*"),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,"/*")}".`);let i=[],o="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(u,f,p)=>(i.push({paramName:f,isOptional:p!=null}),p?"/?([^\\/]+)?":"/([^\\/]+)")).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return e.endsWith("*")?(i.push({paramName:"*"}),o+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?o+="\\/*$":e!==""&&e!=="/"&&(o+="(?:(?=\\/|$))"),[new RegExp(o,t?void 0:"i"),i]}function sM(e){try{return e.split("/").map(t=>decodeURIComponent(t).replace(/\//g,"%2F")).join("/")}catch(t){return xt(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}function Jn(e,t){if(t==="/")return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith("/")?t.length-1:t.length,i=e.charAt(n);return i&&i!=="/"?null:e.slice(n)||"/"}function oM({basename:e,pathname:t}){return t==="/"?e:Nr([e,t])}function aM(e,t="/"){let{pathname:n,search:i="",hash:o=""}=typeof e=="string"?xi(e):e;return{pathname:n?n.startsWith("/")?n:lM(n,t):t,search:uM(i),hash:dM(o)}}function lM(e,t){let n=t.replace(/\/+$/,"").split("/");return e.split("/").forEach(o=>{o===".."?n.length>1&&n.pop():o!=="."&&n.push(o)}),n.length>1?n.join("/"):"/"}function Ag(e,t,n,i){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(i)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function fT(e){return e.filter((t,n)=>n===0||t.route.path&&t.route.path.length>0)}function Dh(e){let t=fT(e);return t.map((n,i)=>i===t.length-1?n.pathname:n.pathnameBase)}function kh(e,t,n,i=!1){let o;typeof e=="string"?o=xi(e):(o={...e},Pe(!o.pathname||!o.pathname.includes("?"),Ag("?","pathname","search",o)),Pe(!o.pathname||!o.pathname.includes("#"),Ag("#","pathname","hash",o)),Pe(!o.search||!o.search.includes("#"),Ag("#","search","hash",o)));let l=e===""||o.pathname==="",u=l?"/":o.pathname,f;if(u==null)f=n;else{let _=t.length-1;if(!i&&u.startsWith("..")){let v=u.split("/");for(;v[0]==="..";)v.shift(),_-=1;o.pathname=v.join("/")}f=_>=0?t[_]:"/"}let p=aM(o,f),h=u&&u!=="/"&&u.endsWith("/"),y=(l||u===".")&&n.endsWith("/");return!p.pathname.endsWith("/")&&(h||y)&&(p.pathname+="/"),p}var Nr=e=>e.join("/").replace(/\/\/+/g,"/"),cM=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),uM=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,dM=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e,jf=class{constructor(e,t,n,i=!1){this.status=e,this.statusText=t||"",this.internal=i,n instanceof Error?(this.data=n.toString(),this.error=n):this.data=n}};function Hc(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}var hT=["POST","PUT","PATCH","DELETE"],fM=new Set(hT),hM=["GET",...hT],pM=new Set(hM),mM=new Set([301,302,303,307,308]),gM=new Set([307,308]),Ig={state:"idle",location:void 0,formMethod:void 0,formAction:void 0,formEncType:void 0,formData:void 0,json:void 0,text:void 0},yM={state:"idle",data:void 0,formMethod:void 0,formAction:void 0,formEncType:void 0,formData:void 0,json:void 0,text:void 0},rc={state:"unblocked",proceed:void 0,reset:void 0,location:void 0},vM=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,jv=e=>vM.test(e),_M=e=>({hasErrorBoundary:!!e.hasErrorBoundary}),pT="remix-router-transitions",mT=Symbol("ResetLoaderData");function bM(e){const t=e.window?e.window:typeof window<"u"?window:void 0,n=typeof t<"u"&&typeof t.document<"u"&&typeof t.document.createElement<"u";Pe(e.routes.length>0,"You must provide a non-empty routes array to createRouter");let i=e.hydrationRouteProperties||[],o=e.mapRouteProperties||_M,l={},u=Bc(e.routes,o,void 0,l),f,p=e.basename||"/";p.startsWith("/")||(p=`/${p}`);let h=e.dataStrategy||CM,y={...e.future},_=null,v=new Set,b=null,x=null,D=null,R=e.hydrationData!=null,k=is(u,e.history.location,p),M=!1,T=null,I;if(k==null&&!e.patchRoutesOnNavigation){let $=Qn(404,{pathname:e.history.location.pathname}),{matches:W,route:ee}=Yd(u);I=!0,k=W,T={[ee.id]:$}}else if(k&&!e.hydrationData&&Ls(k,u,e.history.location.pathname).active&&(k=null),k)if(k.some($=>$.route.lazy))I=!1;else if(!k.some($=>$.route.loader))I=!0;else{let $=e.hydrationData?e.hydrationData.loaderData:null,W=e.hydrationData?e.hydrationData.errors:null;if(W){let ee=k.findIndex(ce=>W[ce.route.id]!==void 0);I=k.slice(0,ee+1).every(ce=>!Iy(ce.route,$,W))}else I=k.every(ee=>!Iy(ee.route,$,W))}else{I=!1,k=[];let $=Ls(null,u,e.history.location.pathname);$.active&&$.matches&&(M=!0,k=$.matches)}let N,A={historyAction:e.history.action,location:e.history.location,matches:k,initialized:I,navigation:Ig,restoreScrollPosition:e.hydrationData!=null?!1:null,preventScrollReset:!1,revalidation:"idle",loaderData:e.hydrationData&&e.hydrationData.loaderData||{},actionData:e.hydrationData&&e.hydrationData.actionData||null,errors:e.hydrationData&&e.hydrationData.errors||T,fetchers:new Map,blockers:new Map},L="POP",U=!1,H,F=!1,z=new Map,G=null,V=!1,te=!1,ue=new Set,P=new Map,X=0,ne=-1,ae=new Map,O=new Set,K=new Map,le=new Map,ie=new Set,de=new Map,me,pe=null;function Ae(){if(_=e.history.listen(({action:$,location:W,delta:ee})=>{if(me){me(),me=void 0;return}xt(de.size===0||ee!=null,"You are trying to use a blocker on a POP navigation to a location that was not created by @remix-run/router. This will fail silently in production. This can happen if you are navigating outside the router via `window.history.pushState`/`window.location.hash` instead of using router navigation APIs.  This can also happen if you are using createHashRouter and the user manually changes the URL.");let ce=Lu({currentLocation:A.location,nextLocation:W,historyAction:$});if(ce&&ee!=null){let fe=new Promise(ye=>{me=ye});e.history.go(ee*-1),Er(ce,{state:"blocked",location:W,proceed(){Er(ce,{state:"proceeding",proceed:void 0,reset:void 0,location:W}),fe.then(()=>e.history.go(ee))},reset(){let ye=new Map(A.blockers);ye.set(ce,rc),$e({blockers:ye})}});return}return wt($,W)}),n){zM(t,z);let $=()=>BM(t,z);t.addEventListener("pagehide",$),G=()=>t.removeEventListener("pagehide",$)}return A.initialized||wt("POP",A.location,{initialHydration:!0}),N}function be(){_&&_(),G&&G(),v.clear(),H&&H.abort(),A.fetchers.forEach(($,W)=>Qt(W)),A.blockers.forEach(($,W)=>Os(W))}function De($){return v.add($),()=>v.delete($)}function $e($,W={}){$.matches&&($.matches=$.matches.map(fe=>{let ye=l[fe.route.id],xe=fe.route;return xe.element!==ye.element||xe.errorElement!==ye.errorElement||xe.hydrateFallbackElement!==ye.hydrateFallbackElement?{...fe,route:ye}:fe})),A={...A,...$};let ee=[],ce=[];A.fetchers.forEach((fe,ye)=>{fe.state==="idle"&&(ie.has(ye)?ee.push(ye):ce.push(ye))}),ie.forEach(fe=>{!A.fetchers.has(fe)&&!P.has(fe)&&ee.push(fe)}),[...v].forEach(fe=>fe(A,{deletedFetchers:ee,viewTransitionOpts:W.viewTransitionOpts,flushSync:W.flushSync===!0})),ee.forEach(fe=>Qt(fe)),ce.forEach(fe=>A.fetchers.delete(fe))}function vt($,W,{flushSync:ee}={}){let ce=A.actionData!=null&&A.navigation.formMethod!=null&&bn(A.navigation.formMethod)&&A.navigation.state==="loading"&&$.state?._isRedirect!==!0,fe;W.actionData?Object.keys(W.actionData).length>0?fe=W.actionData:fe=null:ce?fe=A.actionData:fe=null;let ye=W.loaderData?k1(A.loaderData,W.loaderData,W.matches||[],W.errors):A.loaderData,xe=A.blockers;xe.size>0&&(xe=new Map(xe),xe.forEach((_e,Se)=>xe.set(Se,rc)));let ve=V?!1:Pu($,W.matches||A.matches),Ee=U===!0||A.navigation.formMethod!=null&&bn(A.navigation.formMethod)&&$.state?._isRedirect!==!0;f&&(u=f,f=void 0),V||L==="POP"||(L==="PUSH"?e.history.push($,$.state):L==="REPLACE"&&e.history.replace($,$.state));let Te;if(L==="POP"){let _e=z.get(A.location.pathname);_e&&_e.has($.pathname)?Te={currentLocation:A.location,nextLocation:$}:z.has($.pathname)&&(Te={currentLocation:$,nextLocation:A.location})}else if(F){let _e=z.get(A.location.pathname);_e?_e.add($.pathname):(_e=new Set([$.pathname]),z.set(A.location.pathname,_e)),Te={currentLocation:A.location,nextLocation:$}}$e({...W,actionData:fe,loaderData:ye,historyAction:L,location:$,initialized:!0,navigation:Ig,revalidation:"idle",restoreScrollPosition:ve,preventScrollReset:Ee,blockers:xe},{viewTransitionOpts:Te,flushSync:ee===!0}),L="POP",U=!1,F=!1,V=!1,te=!1,pe?.resolve(),pe=null}async function mt($,W){if(typeof $=="number"){e.history.go($);return}let ee=Ay(A.location,A.matches,p,$,W?.fromRouteId,W?.relative),{path:ce,submission:fe,error:ye}=x1(!1,ee,W),xe=A.location,ve=zc(A.location,ce,W&&W.state);ve={...ve,...e.history.encodeLocation(ve)};let Ee=W&&W.replace!=null?W.replace:void 0,Te="PUSH";Ee===!0?Te="REPLACE":Ee===!1||fe!=null&&bn(fe.formMethod)&&fe.formAction===A.location.pathname+A.location.search&&(Te="REPLACE");let _e=W&&"preventScrollReset"in W?W.preventScrollReset===!0:void 0,Se=(W&&W.flushSync)===!0,Ue=Lu({currentLocation:xe,nextLocation:ve,historyAction:Te});if(Ue){Er(Ue,{state:"blocked",location:ve,proceed(){Er(Ue,{state:"proceeding",proceed:void 0,reset:void 0,location:ve}),mt($,W)},reset(){let Xe=new Map(A.blockers);Xe.set(Ue,rc),$e({blockers:Xe})}});return}await wt(Te,ve,{submission:fe,pendingError:ye,preventScrollReset:_e,replace:W&&W.replace,enableViewTransition:W&&W.viewTransition,flushSync:Se})}function Ln(){pe||(pe=HM()),ol(),$e({revalidation:"loading"});let $=pe.promise;return A.navigation.state==="submitting"?$:A.navigation.state==="idle"?(wt(A.historyAction,A.location,{startUninterruptedRevalidation:!0}),$):(wt(L||A.historyAction,A.navigation.location,{overrideNavigation:A.navigation,enableViewTransition:F===!0}),$)}async function wt($,W,ee){H&&H.abort(),H=null,L=$,V=(ee&&ee.startUninterruptedRevalidation)===!0,Ms(A.location,A.matches),U=(ee&&ee.preventScrollReset)===!0,F=(ee&&ee.enableViewTransition)===!0;let ce=f||u,fe=ee&&ee.overrideNavigation,ye=ee?.initialHydration&&A.matches&&A.matches.length>0&&!M?A.matches:is(ce,W,p),xe=(ee&&ee.flushSync)===!0;if(ye&&A.initialized&&!te&&OM(A.location,W)&&!(ee&&ee.submission&&bn(ee.submission.formMethod))){vt(W,{matches:ye},{flushSync:xe});return}let ve=Ls(ye,ce,W.pathname);if(ve.active&&ve.matches&&(ye=ve.matches),!ye){let{error:Et,notFoundMatches:Me,route:it}=ko(W.pathname);vt(W,{matches:Me,loaderData:{},errors:{[it.id]:Et}},{flushSync:xe});return}H=new AbortController;let Ee=va(e.history,W,H.signal,ee&&ee.submission),Te=e.getContext?await e.getContext():new b1,_e;if(ee&&ee.pendingError)_e=[ss(ye).route.id,{type:"error",error:ee.pendingError}];else if(ee&&ee.submission&&bn(ee.submission.formMethod)){let Et=await jn(Ee,W,ee.submission,ye,Te,ve.active,ee&&ee.initialHydration===!0,{replace:ee.replace,flushSync:xe});if(Et.shortCircuited)return;if(Et.pendingActionResult){let[Me,it]=Et.pendingActionResult;if(Nn(it)&&Hc(it.error)&&it.error.status===404){H=null,vt(W,{matches:Et.matches,loaderData:{},errors:{[Me]:it.error}});return}}ye=Et.matches||ye,_e=Et.pendingActionResult,fe=Dg(W,ee.submission),xe=!1,ve.active=!1,Ee=va(e.history,Ee.url,Ee.signal)}let{shortCircuited:Se,matches:Ue,loaderData:Xe,errors:gt}=await Ur(Ee,W,ye,Te,ve.active,fe,ee&&ee.submission,ee&&ee.fetcherSubmission,ee&&ee.replace,ee&&ee.initialHydration===!0,xe,_e);Se||(H=null,vt(W,{matches:Ue||ye,...N1(_e),loaderData:Xe,errors:gt}))}async function jn($,W,ee,ce,fe,ye,xe,ve={}){ol();let Ee=$M(W,ee);if($e({navigation:Ee},{flushSync:ve.flushSync===!0}),ye){let Se=await js(ce,W.pathname,$.signal);if(Se.type==="aborted")return{shortCircuited:!0};if(Se.type==="error"){if(Se.partialMatches.length===0){let{matches:Xe,route:gt}=Yd(u);return{matches:Xe,pendingActionResult:[gt.id,{type:"error",error:Se.error}]}}let Ue=ss(Se.partialMatches).route.id;return{matches:Se.partialMatches,pendingActionResult:[Ue,{type:"error",error:Se.error}]}}else if(Se.matches)ce=Se.matches;else{let{notFoundMatches:Ue,error:Xe,route:gt}=ko(W.pathname);return{matches:Ue,pendingActionResult:[gt.id,{type:"error",error:Xe}]}}}let Te,_e=yf(ce,W);if(!_e.route.action&&!_e.route.lazy)Te={type:"error",error:Qn(405,{method:$.method,pathname:W.pathname,routeId:_e.route.id})};else{let Se=xa(o,l,$,ce,_e,xe?[]:i,fe),Ue=await Ri($,Se,fe,null);if(Te=Ue[_e.route.id],!Te){for(let Xe of ce)if(Ue[Xe.route.id]){Te=Ue[Xe.route.id];break}}if($.signal.aborted)return{shortCircuited:!0}}if(io(Te)){let Se;return ve&&ve.replace!=null?Se=ve.replace:Se=A1(Te.response.headers.get("Location"),new URL($.url),p)===A.location.pathname+A.location.search,await zr($,Te,!0,{submission:ee,replace:Se}),{shortCircuited:!0}}if(Nn(Te)){let Se=ss(ce,_e.route.id);return(ve&&ve.replace)!==!0&&(L="PUSH"),{matches:ce,pendingActionResult:[Se.route.id,Te,_e.route.id]}}return{matches:ce,pendingActionResult:[_e.route.id,Te]}}async function Ur($,W,ee,ce,fe,ye,xe,ve,Ee,Te,_e,Se){let Ue=ye||Dg(W,xe),Xe=xe||ve||M1(Ue),gt=!V&&!Te;if(fe){if(gt){let kt=Yt(Se);$e({navigation:Ue,...kt!==void 0?{actionData:kt}:{}},{flushSync:_e})}let Le=await js(ee,W.pathname,$.signal);if(Le.type==="aborted")return{shortCircuited:!0};if(Le.type==="error"){if(Le.partialMatches.length===0){let{matches:Vr,route:mn}=Yd(u);return{matches:Vr,loaderData:{},errors:{[mn.id]:Le.error}}}let kt=ss(Le.partialMatches).route.id;return{matches:Le.partialMatches,loaderData:{},errors:{[kt]:Le.error}}}else if(Le.matches)ee=Le.matches;else{let{error:kt,notFoundMatches:Vr,route:mn}=ko(W.pathname);return{matches:Vr,loaderData:{},errors:{[mn.id]:kt}}}}let Et=f||u,{dsMatches:Me,revalidatingFetchers:it}=w1($,ce,o,l,e.history,A,ee,Xe,W,Te?[]:i,Te===!0,te,ue,ie,K,O,Et,p,e.patchRoutesOnNavigation!=null,Se);if(ne=++X,!e.dataStrategy&&!Me.some(Le=>Le.shouldLoad)&&!Me.some(Le=>Le.route.middleware)&&it.length===0){let Le=ks();return vt(W,{matches:ee,loaderData:{},errors:Se&&Nn(Se[1])?{[Se[0]]:Se[1].error}:null,...N1(Se),...Le?{fetchers:new Map(A.fetchers)}:{}},{flushSync:_e}),{shortCircuited:!0}}if(gt){let Le={};if(!fe){Le.navigation=Ue;let kt=Yt(Se);kt!==void 0&&(Le.actionData=kt)}it.length>0&&(Le.fetchers=sl(it)),$e(Le,{flushSync:_e})}it.forEach(Le=>{wr(Le.key),Le.controller&&P.set(Le.key,Le.controller)});let Cr=()=>it.forEach(Le=>wr(Le.key));H&&H.signal.addEventListener("abort",Cr);let{loaderResults:wn,fetcherResults:ln}=await Ou(Me,it,$,ce);if($.signal.aborted)return{shortCircuited:!0};H&&H.signal.removeEventListener("abort",Cr),it.forEach(Le=>P.delete(Le.key));let Pn=Qd(wn);if(Pn)return await zr($,Pn.result,!0,{replace:Ee}),{shortCircuited:!0};if(Pn=Qd(ln),Pn)return O.add(Pn.key),await zr($,Pn.result,!0,{replace:Ee}),{shortCircuited:!0};let{loaderData:Oo,errors:Ai}=D1(A,ee,wn,Se,it,ln);Te&&A.errors&&(Ai={...A.errors,...Ai});let Hr=ks(),Fr=Ns(ne),qr=Hr||Fr||it.length>0;return{matches:ee,loaderData:Oo,errors:Ai,...qr?{fetchers:new Map(A.fetchers)}:{}}}function Yt($){if($&&!Nn($[1]))return{[$[0]]:$[1].data};if(A.actionData)return Object.keys(A.actionData).length===0?null:A.actionData}function sl($){return $.forEach(W=>{let ee=A.fetchers.get(W.key),ce=ic(void 0,ee?ee.data:void 0);A.fetchers.set(W.key,ce)}),new Map(A.fetchers)}async function Ds($,W,ee,ce){wr($);let fe=(ce&&ce.flushSync)===!0,ye=f||u,xe=Ay(A.location,A.matches,p,ee,W,ce?.relative),ve=is(ye,xe,p),Ee=Ls(ve,ye,xe);if(Ee.active&&Ee.matches&&(ve=Ee.matches),!ve){_t($,W,Qn(404,{pathname:xe}),{flushSync:fe});return}let{path:Te,submission:_e,error:Se}=x1(!0,xe,ce);if(Se){_t($,W,Se,{flushSync:fe});return}let Ue=e.getContext?await e.getContext():new b1,Xe=(ce&&ce.preventScrollReset)===!0;if(_e&&bn(_e.formMethod)){await Io($,W,Te,ve,Ue,Ee.active,fe,Xe,_e);return}K.set($,{routeId:W,path:Te}),await Do($,W,Te,ve,Ue,Ee.active,fe,Xe,_e)}async function Io($,W,ee,ce,fe,ye,xe,ve,Ee){ol(),K.delete($);let Te=A.fetchers.get($);pn($,UM(Ee,Te),{flushSync:xe});let _e=new AbortController,Se=va(e.history,ee,_e.signal,Ee);if(ye){let bt=await js(ce,new URL(Se.url).pathname,Se.signal,$);if(bt.type==="aborted")return;if(bt.type==="error"){_t($,W,bt.error,{flushSync:xe});return}else if(bt.matches)ce=bt.matches;else{_t($,W,Qn(404,{pathname:ee}),{flushSync:xe});return}}let Ue=yf(ce,ee);if(!Ue.route.action&&!Ue.route.lazy){let bt=Qn(405,{method:Ee.formMethod,pathname:ee,routeId:W});_t($,W,bt,{flushSync:xe});return}P.set($,_e);let Xe=X,gt=xa(o,l,Se,ce,Ue,i,fe),Me=(await Ri(Se,gt,fe,$))[Ue.route.id];if(Se.signal.aborted){P.get($)===_e&&P.delete($);return}if(ie.has($)){if(io(Me)||Nn(Me)){pn($,ts(void 0));return}}else{if(io(Me))if(P.delete($),ne>Xe){pn($,ts(void 0));return}else return O.add($),pn($,ic(Ee)),zr(Se,Me,!1,{fetcherSubmission:Ee,preventScrollReset:ve});if(Nn(Me)){_t($,W,Me.error);return}}let it=A.navigation.location||A.location,Cr=va(e.history,it,_e.signal),wn=f||u,ln=A.navigation.state!=="idle"?is(wn,A.navigation.location,p):A.matches;Pe(ln,"Didn't find any matches after fetcher action");let Pn=++X;ae.set($,Pn);let Oo=ic(Ee,Me.data);A.fetchers.set($,Oo);let{dsMatches:Ai,revalidatingFetchers:Hr}=w1(Cr,fe,o,l,e.history,A,ln,Ee,it,i,!1,te,ue,ie,K,O,wn,p,e.patchRoutesOnNavigation!=null,[Ue.route.id,Me]);Hr.filter(bt=>bt.key!==$).forEach(bt=>{let Ii=bt.key,$u=A.fetchers.get(Ii),Uu=ic(void 0,$u?$u.data:void 0);A.fetchers.set(Ii,Uu),wr(Ii),bt.controller&&P.set(Ii,bt.controller)}),$e({fetchers:new Map(A.fetchers)});let Fr=()=>Hr.forEach(bt=>wr(bt.key));_e.signal.addEventListener("abort",Fr);let{loaderResults:qr,fetcherResults:Le}=await Ou(Ai,Hr,Cr,fe);if(_e.signal.aborted)return;if(_e.signal.removeEventListener("abort",Fr),ae.delete($),P.delete($),Hr.forEach(bt=>P.delete(bt.key)),A.fetchers.has($)){let bt=ts(Me.data);A.fetchers.set($,bt)}let kt=Qd(qr);if(kt)return zr(Cr,kt.result,!1,{preventScrollReset:ve});if(kt=Qd(Le),kt)return O.add(kt.key),zr(Cr,kt.result,!1,{preventScrollReset:ve});let{loaderData:Vr,errors:mn}=D1(A,ln,qr,void 0,Hr,Le);Ns(Pn),A.navigation.state==="loading"&&Pn>ne?(Pe(L,"Expected pending action"),H&&H.abort(),vt(A.navigation.location,{matches:ln,loaderData:Vr,errors:mn,fetchers:new Map(A.fetchers)})):($e({errors:mn,loaderData:k1(A.loaderData,Vr,ln,mn),fetchers:new Map(A.fetchers)}),te=!1)}async function Do($,W,ee,ce,fe,ye,xe,ve,Ee){let Te=A.fetchers.get($);pn($,ic(Ee,Te?Te.data:void 0),{flushSync:xe});let _e=new AbortController,Se=va(e.history,ee,_e.signal);if(ye){let it=await js(ce,new URL(Se.url).pathname,Se.signal,$);if(it.type==="aborted")return;if(it.type==="error"){_t($,W,it.error,{flushSync:xe});return}else if(it.matches)ce=it.matches;else{_t($,W,Qn(404,{pathname:ee}),{flushSync:xe});return}}let Ue=yf(ce,ee);P.set($,_e);let Xe=X,gt=xa(o,l,Se,ce,Ue,i,fe),Me=(await Ri(Se,gt,fe,$))[Ue.route.id];if(P.get($)===_e&&P.delete($),!Se.signal.aborted){if(ie.has($)){pn($,ts(void 0));return}if(io(Me))if(ne>Xe){pn($,ts(void 0));return}else{O.add($),await zr(Se,Me,!1,{preventScrollReset:ve});return}if(Nn(Me)){_t($,W,Me.error);return}pn($,ts(Me.data))}}async function zr($,W,ee,{submission:ce,fetcherSubmission:fe,preventScrollReset:ye,replace:xe}={}){W.response.headers.has("X-Remix-Revalidate")&&(te=!0);let ve=W.response.headers.get("Location");Pe(ve,"Expected a Location header on the redirect Response"),ve=A1(ve,new URL($.url),p);let Ee=zc(A.location,ve,{_isRedirect:!0});if(n){let gt=!1;if(W.response.headers.has("X-Remix-Reload-Document"))gt=!0;else if(jv(ve)){const Et=cT(ve,!0);gt=Et.origin!==t.location.origin||Jn(Et.pathname,p)==null}if(gt){xe?t.location.replace(ve):t.location.assign(ve);return}}H=null;let Te=xe===!0||W.response.headers.has("X-Remix-Replace")?"REPLACE":"PUSH",{formMethod:_e,formAction:Se,formEncType:Ue}=A.navigation;!ce&&!fe&&_e&&Se&&Ue&&(ce=M1(A.navigation));let Xe=ce||fe;if(gM.has(W.response.status)&&Xe&&bn(Xe.formMethod))await wt(Te,Ee,{submission:{...Xe,formAction:ve},preventScrollReset:ye||U,enableViewTransition:ee?F:void 0});else{let gt=Dg(Ee,ce);await wt(Te,Ee,{overrideNavigation:gt,fetcherSubmission:fe,preventScrollReset:ye||U,enableViewTransition:ee?F:void 0})}}async function Ri($,W,ee,ce){let fe,ye={};try{fe=await RM(h,$,W,ce,ee,!1)}catch(xe){return W.filter(ve=>ve.shouldLoad).forEach(ve=>{ye[ve.route.id]={type:"error",error:xe}}),ye}if($.signal.aborted)return ye;for(let[xe,ve]of Object.entries(fe))if(jM(ve)){let Ee=ve.result;ye[xe]={type:"redirect",response:kM(Ee,$,xe,W,p)}}else ye[xe]=await DM(ve);return ye}async function Ou($,W,ee,ce){let fe=Ri(ee,$,ce,null),ye=Promise.all(W.map(async Ee=>{if(Ee.matches&&Ee.match&&Ee.request&&Ee.controller){let _e=(await Ri(Ee.request,Ee.matches,ce,Ee.key))[Ee.match.route.id];return{[Ee.key]:_e}}else return Promise.resolve({[Ee.key]:{type:"error",error:Qn(404,{pathname:Ee.path})}})})),xe=await fe,ve=(await ye).reduce((Ee,Te)=>Object.assign(Ee,Te),{});return{loaderResults:xe,fetcherResults:ve}}function ol(){te=!0,K.forEach(($,W)=>{P.has(W)&&ue.add(W),wr(W)})}function pn($,W,ee={}){A.fetchers.set($,W),$e({fetchers:new Map(A.fetchers)},{flushSync:(ee&&ee.flushSync)===!0})}function _t($,W,ee,ce={}){let fe=ss(A.matches,W);Qt($),$e({errors:{[fe.route.id]:ee},fetchers:new Map(A.fetchers)},{flushSync:(ce&&ce.flushSync)===!0})}function sr($){return le.set($,(le.get($)||0)+1),ie.has($)&&ie.delete($),A.fetchers.get($)||yM}function Qt($){let W=A.fetchers.get($);P.has($)&&!(W&&W.state==="loading"&&ae.has($))&&wr($),K.delete($),ae.delete($),O.delete($),ie.delete($),ue.delete($),A.fetchers.delete($)}function mp($){let W=(le.get($)||0)-1;W<=0?(le.delete($),ie.add($)):le.set($,W),$e({fetchers:new Map(A.fetchers)})}function wr($){let W=P.get($);W&&(W.abort(),P.delete($))}function Mu($){for(let W of $){let ee=sr(W),ce=ts(ee.data);A.fetchers.set(W,ce)}}function ks(){let $=[],W=!1;for(let ee of O){let ce=A.fetchers.get(ee);Pe(ce,`Expected fetcher: ${ee}`),ce.state==="loading"&&(O.delete(ee),$.push(ee),W=!0)}return Mu($),W}function Ns($){let W=[];for(let[ee,ce]of ae)if(ce<$){let fe=A.fetchers.get(ee);Pe(fe,`Expected fetcher: ${ee}`),fe.state==="loading"&&(wr(ee),ae.delete(ee),W.push(ee))}return Mu(W),W.length>0}function Br($,W){let ee=A.blockers.get($)||rc;return de.get($)!==W&&de.set($,W),ee}function Os($){A.blockers.delete($),de.delete($)}function Er($,W){let ee=A.blockers.get($)||rc;Pe(ee.state==="unblocked"&&W.state==="blocked"||ee.state==="blocked"&&W.state==="blocked"||ee.state==="blocked"&&W.state==="proceeding"||ee.state==="blocked"&&W.state==="unblocked"||ee.state==="proceeding"&&W.state==="unblocked",`Invalid blocker state transition: ${ee.state} -> ${W.state}`);let ce=new Map(A.blockers);ce.set($,W),$e({blockers:ce})}function Lu({currentLocation:$,nextLocation:W,historyAction:ee}){if(de.size===0)return;de.size>1&&xt(!1,"A router only supports one blocker at a time");let ce=Array.from(de.entries()),[fe,ye]=ce[ce.length-1],xe=A.blockers.get(fe);if(!(xe&&xe.state==="proceeding")&&ye({currentLocation:$,nextLocation:W,historyAction:ee}))return fe}function ko($){let W=Qn(404,{pathname:$}),ee=f||u,{matches:ce,route:fe}=Yd(ee);return{notFoundMatches:ce,route:fe,error:W}}function ju($,W,ee){if(b=$,D=W,x=ee||null,!R&&A.navigation===Ig){R=!0;let ce=Pu(A.location,A.matches);ce!=null&&$e({restoreScrollPosition:ce})}return()=>{b=null,D=null,x=null}}function No($,W){return x&&x($,W.map(ce=>WO(ce,A.loaderData)))||$.key}function Ms($,W){if(b&&D){let ee=No($,W);b[ee]=D()}}function Pu($,W){if(b){let ee=No($,W),ce=b[ee];if(typeof ce=="number")return ce}return null}function Ls($,W,ee){if(e.patchRoutesOnNavigation)if($){if(Object.keys($[0].params).length>0)return{active:!0,matches:gf(W,ee,p,!0)}}else return{active:!0,matches:gf(W,ee,p,!0)||[]};return{active:!1,matches:null}}async function js($,W,ee,ce){if(!e.patchRoutesOnNavigation)return{type:"success",matches:$};let fe=$;for(;;){let ye=f==null,xe=f||u,ve=l;try{await e.patchRoutesOnNavigation({signal:ee,path:W,matches:fe,fetcherKey:ce,patch:(_e,Se)=>{ee.aborted||E1(_e,Se,xe,ve,o,!1)}})}catch(_e){return{type:"error",error:_e,partialMatches:fe}}finally{ye&&!ee.aborted&&(u=[...u])}if(ee.aborted)return{type:"aborted"};let Ee=is(xe,W,p);if(Ee)return{type:"success",matches:Ee};let Te=gf(xe,W,p,!0);if(!Te||fe.length===Te.length&&fe.every((_e,Se)=>_e.route.id===Te[Se].route.id))return{type:"success",matches:null};fe=Te}}function al($){l={},f=Bc($,o,void 0,l)}function ll($,W,ee=!1){let ce=f==null;E1($,W,f||u,l,o,ee),ce&&(u=[...u],$e({}))}return N={get basename(){return p},get future(){return y},get state(){return A},get routes(){return u},get window(){return t},initialize:Ae,subscribe:De,enableScrollRestoration:ju,navigate:mt,fetch:Ds,revalidate:Ln,createHref:$=>e.history.createHref($),encodeLocation:$=>e.history.encodeLocation($),getFetcher:sr,deleteFetcher:mp,dispose:be,getBlocker:Br,deleteBlocker:Os,patchRoutes:ll,_internalFetchControllers:P,_internalSetRoutes:al,_internalSetStateDoNotUseOrYouWillBreakYourApp($){$e($)}},N}function SM(e){return e!=null&&("formData"in e&&e.formData!=null||"body"in e&&e.body!==void 0)}function Ay(e,t,n,i,o,l){let u,f;if(o){u=[];for(let h of t)if(u.push(h),h.route.id===o){f=h;break}}else u=t,f=t[t.length-1];let p=kh(i||".",Dh(u),Jn(e.pathname,n)||e.pathname,l==="path");if(i==null&&(p.search=e.search,p.hash=e.hash),(i==null||i===""||i===".")&&f){let h=Pv(p.search);if(f.route.index&&!h)p.search=p.search?p.search.replace(/^\?/,"?index&"):"?index";else if(!f.route.index&&h){let y=new URLSearchParams(p.search),_=y.getAll("index");y.delete("index"),_.filter(b=>b).forEach(b=>y.append("index",b));let v=y.toString();p.search=v?`?${v}`:""}}return n!=="/"&&(p.pathname=oM({basename:n,pathname:p.pathname})),ys(p)}function x1(e,t,n){if(!n||!SM(n))return{path:t};if(n.formMethod&&!PM(n.formMethod))return{path:t,error:Qn(405,{method:n.formMethod})};let i=()=>({path:t,error:Qn(400,{type:"invalid-body"})}),l=(n.formMethod||"get").toUpperCase(),u=ST(t);if(n.body!==void 0){if(n.formEncType==="text/plain"){if(!bn(l))return i();let _=typeof n.body=="string"?n.body:n.body instanceof FormData||n.body instanceof URLSearchParams?Array.from(n.body.entries()).reduce((v,[b,x])=>`${v}${b}=${x}
`,""):String(n.body);return{path:t,submission:{formMethod:l,formAction:u,formEncType:n.formEncType,formData:void 0,json:void 0,text:_}}}else if(n.formEncType==="application/json"){if(!bn(l))return i();try{let _=typeof n.body=="string"?JSON.parse(n.body):n.body;return{path:t,submission:{formMethod:l,formAction:u,formEncType:n.formEncType,formData:void 0,json:_,text:void 0}}}catch{return i()}}}Pe(typeof FormData=="function","FormData is not available in this environment");let f,p;if(n.formData)f=ky(n.formData),p=n.formData;else if(n.body instanceof FormData)f=ky(n.body),p=n.body;else if(n.body instanceof URLSearchParams)f=n.body,p=I1(f);else if(n.body==null)f=new URLSearchParams,p=new FormData;else try{f=new URLSearchParams(n.body),p=I1(f)}catch{return i()}let h={formMethod:l,formAction:u,formEncType:n&&n.formEncType||"application/x-www-form-urlencoded",formData:p,json:void 0,text:void 0};if(bn(h.formMethod))return{path:t,submission:h};let y=xi(t);return e&&y.search&&Pv(y.search)&&f.append("index",""),y.search=`?${f}`,{path:ys(y),submission:h}}function w1(e,t,n,i,o,l,u,f,p,h,y,_,v,b,x,D,R,k,M,T){let I=T?Nn(T[1])?T[1].error:T[1].data:void 0,N=o.createURL(l.location),A=o.createURL(p),L;if(y&&l.errors){let V=Object.keys(l.errors)[0];L=u.findIndex(te=>te.route.id===V)}else if(T&&Nn(T[1])){let V=T[0];L=u.findIndex(te=>te.route.id===V)-1}let U=T?T[1].statusCode:void 0,H=U&&U>=400,F={currentUrl:N,currentParams:l.matches[0]?.params||{},nextUrl:A,nextParams:u[0].params,...f,actionResult:I,actionStatus:U},z=u.map((V,te)=>{let{route:ue}=V,P=null;if(L!=null&&te>L?P=!1:ue.lazy?P=!0:ue.loader==null?P=!1:y?P=Iy(ue,l.loaderData,l.errors):xM(l.loaderData,l.matches[te],V)&&(P=!0),P!==null)return Dy(n,i,e,V,h,t,P);let X=H?!1:_||N.pathname+N.search===A.pathname+A.search||N.search!==A.search||wM(l.matches[te],V),ne={...F,defaultShouldRevalidate:X},ae=Pf(V,ne);return Dy(n,i,e,V,h,t,ae,ne)}),G=[];return x.forEach((V,te)=>{if(y||!u.some(le=>le.route.id===V.routeId)||b.has(te))return;let ue=l.fetchers.get(te),P=ue&&ue.state!=="idle"&&ue.data===void 0,X=is(R,V.path,k);if(!X){if(M&&P)return;G.push({key:te,routeId:V.routeId,path:V.path,matches:null,match:null,request:null,controller:null});return}if(D.has(te))return;let ne=yf(X,V.path),ae=new AbortController,O=va(o,V.path,ae.signal),K=null;if(v.has(te))v.delete(te),K=xa(n,i,O,X,ne,h,t);else if(P)_&&(K=xa(n,i,O,X,ne,h,t));else{let le={...F,defaultShouldRevalidate:H?!1:_};Pf(ne,le)&&(K=xa(n,i,O,X,ne,h,t,le))}K&&G.push({key:te,routeId:V.routeId,path:V.path,matches:K,match:ne,request:O,controller:ae})}),{dsMatches:z,revalidatingFetchers:G}}function Iy(e,t,n){if(e.lazy)return!0;if(!e.loader)return!1;let i=t!=null&&e.id in t,o=n!=null&&n[e.id]!==void 0;return!i&&o?!1:typeof e.loader=="function"&&e.loader.hydrate===!0?!0:!i&&!o}function xM(e,t,n){let i=!t||n.route.id!==t.route.id,o=!e.hasOwnProperty(n.route.id);return i||o}function wM(e,t){let n=e.route.path;return e.pathname!==t.pathname||n!=null&&n.endsWith("*")&&e.params["*"]!==t.params["*"]}function Pf(e,t){if(e.route.shouldRevalidate){let n=e.route.shouldRevalidate(t);if(typeof n=="boolean")return n}return t.defaultShouldRevalidate}function E1(e,t,n,i,o,l){let u;if(e){let h=i[e];Pe(h,`No route found to patch children into: routeId = ${e}`),h.children||(h.children=[]),u=h.children}else u=n;let f=[],p=[];if(t.forEach(h=>{let y=u.find(_=>gT(h,_));y?p.push({existingRoute:y,newRoute:h}):f.push(h)}),f.length>0){let h=Bc(f,o,[e||"_","patch",String(u?.length||"0")],i);u.push(...h)}if(l&&p.length>0)for(let h=0;h<p.length;h++){let{existingRoute:y,newRoute:_}=p[h],v=y,[b]=Bc([_],o,[],{},!0);Object.assign(v,{element:b.element?b.element:v.element,errorElement:b.errorElement?b.errorElement:v.errorElement,hydrateFallbackElement:b.hydrateFallbackElement?b.hydrateFallbackElement:v.hydrateFallbackElement})}}function gT(e,t){return"id"in e&&"id"in t&&e.id===t.id?!0:e.index===t.index&&e.path===t.path&&e.caseSensitive===t.caseSensitive?(!e.children||e.children.length===0)&&(!t.children||t.children.length===0)?!0:e.children.every((n,i)=>t.children?.some(o=>gT(n,o))):!1}var C1=new WeakMap,yT=({key:e,route:t,manifest:n,mapRouteProperties:i})=>{let o=n[t.id];if(Pe(o,"No route found in manifest"),!o.lazy||typeof o.lazy!="object")return;let l=o.lazy[e];if(!l)return;let u=C1.get(o);u||(u={},C1.set(o,u));let f=u[e];if(f)return f;let p=(async()=>{let h=FO(e),_=o[e]!==void 0&&e!=="hasErrorBoundary";if(h)xt(!h,"Route property "+e+" is not a supported lazy route property. This property will be ignored."),u[e]=Promise.resolve();else if(_)xt(!1,`Route "${o.id}" has a static property "${e}" defined. The lazy property will be ignored.`);else{let v=await l();v!=null&&(Object.assign(o,{[e]:v}),Object.assign(o,i(o)))}typeof o.lazy=="object"&&(o.lazy[e]=void 0,Object.values(o.lazy).every(v=>v===void 0)&&(o.lazy=void 0))})();return u[e]=p,p},T1=new WeakMap;function EM(e,t,n,i,o){let l=n[e.id];if(Pe(l,"No route found in manifest"),!e.lazy)return{lazyRoutePromise:void 0,lazyHandlerPromise:void 0};if(typeof e.lazy=="function"){let y=T1.get(l);if(y)return{lazyRoutePromise:y,lazyHandlerPromise:y};let _=(async()=>{Pe(typeof e.lazy=="function","No lazy route function found");let v=await e.lazy(),b={};for(let x in v){let D=v[x];if(D===void 0)continue;let R=VO(x),M=l[x]!==void 0&&x!=="hasErrorBoundary";R?xt(!R,"Route property "+x+" is not a supported property to be returned from a lazy route function. This property will be ignored."):M?xt(!M,`Route "${l.id}" has a static property "${x}" defined but its lazy function is also returning a value for this property. The lazy route property "${x}" will be ignored.`):b[x]=D}Object.assign(l,b),Object.assign(l,{...i(l),lazy:void 0})})();return T1.set(l,_),_.catch(()=>{}),{lazyRoutePromise:_,lazyHandlerPromise:_}}let u=Object.keys(e.lazy),f=[],p;for(let y of u){if(o&&o.includes(y))continue;let _=yT({key:y,route:e,manifest:n,mapRouteProperties:i});_&&(f.push(_),y===t&&(p=_))}let h=f.length>0?Promise.all(f).then(()=>{}):void 0;return h?.catch(()=>{}),p?.catch(()=>{}),{lazyRoutePromise:h,lazyHandlerPromise:p}}async function R1(e){let t=e.matches.filter(o=>o.shouldLoad),n={};return(await Promise.all(t.map(o=>o.resolve()))).forEach((o,l)=>{n[t[l].route.id]=o}),n}async function CM(e){return e.matches.some(t=>t.route.middleware)?vT(e,()=>R1(e)):R1(e)}function vT(e,t){return TM(e,t,i=>i,MM,n);function n(i,o,l){if(l)return Promise.resolve(Object.assign(l.value,{[o]:{type:"error",result:i}}));{let{matches:u}=e,f=Math.min(u.findIndex(h=>h.route.id===o)||0,u.findIndex(h=>h.unstable_shouldCallHandler())||0),p=ss(u,u[f].route.id).route.id;return Promise.resolve({[p]:{type:"error",result:i}})}}}async function TM(e,t,n,i,o){let{matches:l,request:u,params:f,context:p}=e,h=l.flatMap(_=>_.route.middleware?_.route.middleware.map(v=>[_.route.id,v]):[]);return await _T({request:u,params:f,context:p},h,t,n,i,o)}async function _T(e,t,n,i,o,l,u=0){let{request:f}=e;if(f.signal.aborted)throw f.signal.reason??new Error(`Request aborted: ${f.method} ${f.url}`);let p=t[u];if(!p)return await n();let[h,y]=p,_,v=async()=>{if(_)throw new Error("You may only call `next()` once per middleware");try{return _={value:await _T(e,t,n,i,o,l,u+1)},_.value}catch(b){return _={value:await l(b,h,_)},_.value}};try{let b=await y(e,v),x=b!=null?i(b):void 0;return o(x)?x:_?x??_.value:(_={value:await v()},_.value)}catch(b){return await l(b,h,_)}}function bT(e,t,n,i,o){let l=yT({key:"middleware",route:i.route,manifest:t,mapRouteProperties:e}),u=EM(i.route,bn(n.method)?"action":"loader",t,e,o);return{middleware:l,route:u.lazyRoutePromise,handler:u.lazyHandlerPromise}}function Dy(e,t,n,i,o,l,u,f=null){let p=!1,h=bT(e,t,n,i,o);return{...i,_lazyPromises:h,shouldLoad:u,unstable_shouldRevalidateArgs:f,unstable_shouldCallHandler(y){return p=!0,f?typeof y=="boolean"?Pf(i,{...f,defaultShouldRevalidate:y}):Pf(i,f):u},resolve(y){return p||u||y&&!bn(n.method)&&(i.route.lazy||i.route.loader)?AM({request:n,match:i,lazyHandlerPromise:h?.handler,lazyRoutePromise:h?.route,handlerOverride:y,scopedContext:l}):Promise.resolve({type:"data",result:void 0})}}}function xa(e,t,n,i,o,l,u,f=null){return i.map(p=>p.route.id!==o.route.id?{...p,shouldLoad:!1,unstable_shouldRevalidateArgs:f,unstable_shouldCallHandler:()=>!1,_lazyPromises:bT(e,t,n,p,l),resolve:()=>Promise.resolve({type:"data",result:void 0})}:Dy(e,t,n,p,l,u,!0,f))}async function RM(e,t,n,i,o,l){n.some(h=>h._lazyPromises?.middleware)&&await Promise.all(n.map(h=>h._lazyPromises?.middleware));let u={request:t,params:n[0].params,context:o,matches:n},p=await e({...u,fetcherKey:i,runClientMiddleware:h=>{let y=u;return vT(y,()=>h({...y,fetcherKey:i,runClientMiddleware:()=>{throw new Error("Cannot call `runClientMiddleware()` from within an `runClientMiddleware` handler")}}))}});try{await Promise.all(n.flatMap(h=>[h._lazyPromises?.handler,h._lazyPromises?.route]))}catch{}return p}async function AM({request:e,match:t,lazyHandlerPromise:n,lazyRoutePromise:i,handlerOverride:o,scopedContext:l}){let u,f,p=bn(e.method),h=p?"action":"loader",y=_=>{let v,b=new Promise((R,k)=>v=k);f=()=>v(),e.signal.addEventListener("abort",f);let x=R=>typeof _!="function"?Promise.reject(new Error(`You cannot call the handler for a route which defines a boolean "${h}" [routeId: ${t.route.id}]`)):_({request:e,params:t.params,context:l},...R!==void 0?[R]:[]),D=(async()=>{try{return{type:"data",result:await(o?o(k=>x(k)):x())}}catch(R){return{type:"error",result:R}}})();return Promise.race([D,b])};try{let _=p?t.route.action:t.route.loader;if(n||i)if(_){let v,[b]=await Promise.all([y(_).catch(x=>{v=x}),n,i]);if(v!==void 0)throw v;u=b}else{await n;let v=p?t.route.action:t.route.loader;if(v)[u]=await Promise.all([y(v),i]);else if(h==="action"){let b=new URL(e.url),x=b.pathname+b.search;throw Qn(405,{method:e.method,pathname:x,routeId:t.route.id})}else return{type:"data",result:void 0}}else if(_)u=await y(_);else{let v=new URL(e.url),b=v.pathname+v.search;throw Qn(404,{pathname:b})}}catch(_){return{type:"error",result:_}}finally{f&&e.signal.removeEventListener("abort",f)}return u}async function IM(e){let t=e.headers.get("Content-Type");return t&&/\bapplication\/json\b/.test(t)?e.body==null?null:e.json():e.text()}async function DM(e){let{result:t,type:n}=e;if(xT(t)){let i;try{i=await IM(t)}catch(o){return{type:"error",error:o}}return n==="error"?{type:"error",error:new jf(t.status,t.statusText,i),statusCode:t.status,headers:t.headers}:{type:"data",data:i,statusCode:t.status,headers:t.headers}}return n==="error"?O1(t)?t.data instanceof Error?{type:"error",error:t.data,statusCode:t.init?.status,headers:t.init?.headers?new Headers(t.init.headers):void 0}:{type:"error",error:new jf(t.init?.status||500,void 0,t.data),statusCode:Hc(t)?t.status:void 0,headers:t.init?.headers?new Headers(t.init.headers):void 0}:{type:"error",error:t,statusCode:Hc(t)?t.status:void 0}:O1(t)?{type:"data",data:t.data,statusCode:t.init?.status,headers:t.init?.headers?new Headers(t.init.headers):void 0}:{type:"data",data:t}}function kM(e,t,n,i,o){let l=e.headers.get("Location");if(Pe(l,"Redirects returned/thrown from loaders/actions must have a Location header"),!jv(l)){let u=i.slice(0,i.findIndex(f=>f.route.id===n)+1);l=Ay(new URL(t.url),u,o,l),e.headers.set("Location",l)}return e}function A1(e,t,n){if(jv(e)){let i=e,o=i.startsWith("//")?new URL(t.protocol+i):new URL(i),l=Jn(o.pathname,n)!=null;if(o.origin===t.origin&&l)return o.pathname+o.search+o.hash}return e}function va(e,t,n,i){let o=e.createURL(ST(t)).toString(),l={signal:n};if(i&&bn(i.formMethod)){let{formMethod:u,formEncType:f}=i;l.method=u.toUpperCase(),f==="application/json"?(l.headers=new Headers({"Content-Type":f}),l.body=JSON.stringify(i.json)):f==="text/plain"?l.body=i.text:f==="application/x-www-form-urlencoded"&&i.formData?l.body=ky(i.formData):l.body=i.formData}return new Request(o,l)}function ky(e){let t=new URLSearchParams;for(let[n,i]of e.entries())t.append(n,typeof i=="string"?i:i.name);return t}function I1(e){let t=new FormData;for(let[n,i]of e.entries())t.append(n,i);return t}function NM(e,t,n,i=!1,o=!1){let l={},u=null,f,p=!1,h={},y=n&&Nn(n[1])?n[1].error:void 0;return e.forEach(_=>{if(!(_.route.id in t))return;let v=_.route.id,b=t[v];if(Pe(!io(b),"Cannot handle redirect results in processLoaderData"),Nn(b)){let x=b.error;if(y!==void 0&&(x=y,y=void 0),u=u||{},o)u[v]=x;else{let D=ss(e,v);u[D.route.id]==null&&(u[D.route.id]=x)}i||(l[v]=mT),p||(p=!0,f=Hc(b.error)?b.error.status:500),b.headers&&(h[v]=b.headers)}else l[v]=b.data,b.statusCode&&b.statusCode!==200&&!p&&(f=b.statusCode),b.headers&&(h[v]=b.headers)}),y!==void 0&&n&&(u={[n[0]]:y},n[2]&&(l[n[2]]=void 0)),{loaderData:l,errors:u,statusCode:f||200,loaderHeaders:h}}function D1(e,t,n,i,o,l){let{loaderData:u,errors:f}=NM(t,n,i);return o.filter(p=>!p.matches||p.matches.some(h=>h.shouldLoad)).forEach(p=>{let{key:h,match:y,controller:_}=p;if(_&&_.signal.aborted)return;let v=l[h];if(Pe(v,"Did not find corresponding fetcher result"),Nn(v)){let b=ss(e.matches,y?.route.id);f&&f[b.route.id]||(f={...f,[b.route.id]:v.error}),e.fetchers.delete(h)}else if(io(v))Pe(!1,"Unhandled fetcher revalidation redirect");else{let b=ts(v.data);e.fetchers.set(h,b)}}),{loaderData:u,errors:f}}function k1(e,t,n,i){let o=Object.entries(t).filter(([,l])=>l!==mT).reduce((l,[u,f])=>(l[u]=f,l),{});for(let l of n){let u=l.route.id;if(!t.hasOwnProperty(u)&&e.hasOwnProperty(u)&&l.route.loader&&(o[u]=e[u]),i&&i.hasOwnProperty(u))break}return o}function N1(e){return e?Nn(e[1])?{actionData:{}}:{actionData:{[e[0]]:e[1].data}}:{}}function ss(e,t){return(t?e.slice(0,e.findIndex(i=>i.route.id===t)+1):[...e]).reverse().find(i=>i.route.hasErrorBoundary===!0)||e[0]}function Yd(e){let t=e.length===1?e[0]:e.find(n=>n.index||!n.path||n.path==="/")||{id:"__shim-error-route__"};return{matches:[{params:{},pathname:"",pathnameBase:"",route:t}],route:t}}function Qn(e,{pathname:t,routeId:n,method:i,type:o,message:l}={}){let u="Unknown Server Error",f="Unknown @remix-run/router error";return e===400?(u="Bad Request",i&&t&&n?f=`You made a ${i} request to "${t}" but did not provide a \`loader\` for route "${n}", so there is no way to handle the request.`:o==="invalid-body"&&(f="Unable to encode submission body")):e===403?(u="Forbidden",f=`Route "${n}" does not match URL "${t}"`):e===404?(u="Not Found",f=`No route matches URL "${t}"`):e===405&&(u="Method Not Allowed",i&&t&&n?f=`You made a ${i.toUpperCase()} request to "${t}" but did not provide an \`action\` for route "${n}", so there is no way to handle the request.`:i&&(f=`Invalid request method "${i.toUpperCase()}"`)),new jf(e||500,u,new Error(f),!0)}function Qd(e){let t=Object.entries(e);for(let n=t.length-1;n>=0;n--){let[i,o]=t[n];if(io(o))return{key:i,result:o}}}function ST(e){let t=typeof e=="string"?xi(e):e;return ys({...t,hash:""})}function OM(e,t){return e.pathname!==t.pathname||e.search!==t.search?!1:e.hash===""?t.hash!=="":e.hash===t.hash?!0:t.hash!==""}function MM(e){return e!=null&&typeof e=="object"&&Object.entries(e).every(([t,n])=>typeof t=="string"&&LM(n))}function LM(e){return e!=null&&typeof e=="object"&&"type"in e&&"result"in e&&(e.type==="data"||e.type==="error")}function jM(e){return xT(e.result)&&mM.has(e.result.status)}function Nn(e){return e.type==="error"}function io(e){return(e&&e.type)==="redirect"}function O1(e){return typeof e=="object"&&e!=null&&"type"in e&&"data"in e&&"init"in e&&e.type==="DataWithResponseInit"}function xT(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.headers=="object"&&typeof e.body<"u"}function PM(e){return pM.has(e.toUpperCase())}function bn(e){return fM.has(e.toUpperCase())}function Pv(e){return new URLSearchParams(e).getAll("index").some(t=>t==="")}function yf(e,t){let n=typeof t=="string"?xi(t).search:t.search;if(e[e.length-1].route.index&&Pv(n||""))return e[e.length-1];let i=fT(e);return i[i.length-1]}function M1(e){let{formMethod:t,formAction:n,formEncType:i,text:o,formData:l,json:u}=e;if(!(!t||!n||!i)){if(o!=null)return{formMethod:t,formAction:n,formEncType:i,formData:void 0,json:void 0,text:o};if(l!=null)return{formMethod:t,formAction:n,formEncType:i,formData:l,json:void 0,text:void 0};if(u!==void 0)return{formMethod:t,formAction:n,formEncType:i,formData:void 0,json:u,text:void 0}}}function Dg(e,t){return t?{state:"loading",location:e,formMethod:t.formMethod,formAction:t.formAction,formEncType:t.formEncType,formData:t.formData,json:t.json,text:t.text}:{state:"loading",location:e,formMethod:void 0,formAction:void 0,formEncType:void 0,formData:void 0,json:void 0,text:void 0}}function $M(e,t){return{state:"submitting",location:e,formMethod:t.formMethod,formAction:t.formAction,formEncType:t.formEncType,formData:t.formData,json:t.json,text:t.text}}function ic(e,t){return e?{state:"loading",formMethod:e.formMethod,formAction:e.formAction,formEncType:e.formEncType,formData:e.formData,json:e.json,text:e.text,data:t}:{state:"loading",formMethod:void 0,formAction:void 0,formEncType:void 0,formData:void 0,json:void 0,text:void 0,data:t}}function UM(e,t){return{state:"submitting",formMethod:e.formMethod,formAction:e.formAction,formEncType:e.formEncType,formData:e.formData,json:e.json,text:e.text,data:t?t.data:void 0}}function ts(e){return{state:"idle",formMethod:void 0,formAction:void 0,formEncType:void 0,formData:void 0,json:void 0,text:void 0,data:e}}function zM(e,t){try{let n=e.sessionStorage.getItem(pT);if(n){let i=JSON.parse(n);for(let[o,l]of Object.entries(i||{}))l&&Array.isArray(l)&&t.set(o,new Set(l||[]))}}catch{}}function BM(e,t){if(t.size>0){let n={};for(let[i,o]of t)n[i]=[...o];try{e.sessionStorage.setItem(pT,JSON.stringify(n))}catch(i){xt(!1,`Failed to save applied view transitions in sessionStorage (${i}).`)}}}function HM(){let e,t,n=new Promise((i,o)=>{e=async l=>{i(l);try{await n}catch{}},t=async l=>{o(l);try{await n}catch{}}});return{promise:n,resolve:e,reject:t}}var Eo=C.createContext(null);Eo.displayName="DataRouter";var hu=C.createContext(null);hu.displayName="DataRouterState";C.createContext(!1);var $v=C.createContext({isTransitioning:!1});$v.displayName="ViewTransition";var wT=C.createContext(new Map);wT.displayName="Fetchers";var FM=C.createContext(null);FM.displayName="Await";var Sr=C.createContext(null);Sr.displayName="Navigation";var Nh=C.createContext(null);Nh.displayName="Location";var rr=C.createContext({outlet:null,matches:[],isDataRoute:!1});rr.displayName="Route";var Uv=C.createContext(null);Uv.displayName="RouteError";function qM(e,{relative:t}={}){Pe(Va(),"useHref() may be used only in the context of a <Router> component.");let{basename:n,navigator:i}=C.useContext(Sr),{hash:o,pathname:l,search:u}=pu(e,{relative:t}),f=l;return n!=="/"&&(f=l==="/"?n:Nr([n,l])),i.createHref({pathname:f,search:u,hash:o})}function Va(){return C.useContext(Nh)!=null}function Pr(){return Pe(Va(),"useLocation() may be used only in the context of a <Router> component."),C.useContext(Nh).location}var ET="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function CT(e){C.useContext(Sr).static||C.useLayoutEffect(e)}function Cs(){let{isDataRoute:e}=C.useContext(rr);return e?o2():VM()}function VM(){Pe(Va(),"useNavigate() may be used only in the context of a <Router> component.");let e=C.useContext(Eo),{basename:t,navigator:n}=C.useContext(Sr),{matches:i}=C.useContext(rr),{pathname:o}=Pr(),l=JSON.stringify(Dh(i)),u=C.useRef(!1);return CT(()=>{u.current=!0}),C.useCallback((p,h={})=>{if(xt(u.current,ET),!u.current)return;if(typeof p=="number"){n.go(p);return}let y=kh(p,JSON.parse(l),o,h.relative==="path");e==null&&t!=="/"&&(y.pathname=y.pathname==="/"?t:Nr([t,y.pathname])),(h.replace?n.replace:n.push)(y,h.state,h)},[t,n,l,o,e])}var GM=C.createContext(null);function WM(e){let t=C.useContext(rr).outlet;return t&&C.createElement(GM.Provider,{value:e},t)}function YM(){let{matches:e}=C.useContext(rr),t=e[e.length-1];return t?t.params:{}}function pu(e,{relative:t}={}){let{matches:n}=C.useContext(rr),{pathname:i}=Pr(),o=JSON.stringify(Dh(n));return C.useMemo(()=>kh(e,JSON.parse(o),i,t==="path"),[e,o,i,t])}function QM(e,t,n,i,o){Pe(Va(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:l}=C.useContext(Sr),{matches:u}=C.useContext(rr),f=u[u.length-1],p=f?f.params:{},h=f?f.pathname:"/",y=f?f.pathnameBase:"/",_=f&&f.route;{let M=_&&_.path||"";TT(h,!_||M.endsWith("*")||M.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${h}" (under <Route path="${M}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${M}"> to <Route path="${M==="/"?"*":`${M}/*`}">.`)}let v=Pr(),b;b=v;let x=b.pathname||"/",D=x;if(y!=="/"){let M=y.replace(/^\//,"").split("/");D="/"+x.replace(/^\//,"").split("/").slice(M.length).join("/")}let R=is(e,{pathname:D});return xt(_||R!=null,`No routes matched location "${b.pathname}${b.search}${b.hash}" `),xt(R==null||R[R.length-1].route.element!==void 0||R[R.length-1].route.Component!==void 0||R[R.length-1].route.lazy!==void 0,`Matched leaf route at location "${b.pathname}${b.search}${b.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`),e2(R&&R.map(M=>Object.assign({},M,{params:Object.assign({},p,M.params),pathname:Nr([y,l.encodeLocation?l.encodeLocation(M.pathname).pathname:M.pathname]),pathnameBase:M.pathnameBase==="/"?y:Nr([y,l.encodeLocation?l.encodeLocation(M.pathnameBase).pathname:M.pathnameBase])})),u,n,i,o)}function KM(){let e=s2(),t=Hc(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,i="rgba(200,200,200, 0.5)",o={padding:"0.5rem",backgroundColor:i},l={padding:"2px 4px",backgroundColor:i},u=null;return console.error("Error handled by React Router default ErrorBoundary:",e),u=C.createElement(C.Fragment,null,C.createElement("p",null,"💿 Hey developer 👋"),C.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",C.createElement("code",{style:l},"ErrorBoundary")," or"," ",C.createElement("code",{style:l},"errorElement")," prop on your route.")),C.createElement(C.Fragment,null,C.createElement("h2",null,"Unexpected Application Error!"),C.createElement("h3",{style:{fontStyle:"italic"}},t),n?C.createElement("pre",{style:o},n):null,u)}var XM=C.createElement(KM,null),ZM=class extends C.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!=="idle"&&e.revalidation==="idle"?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error!==void 0?e.error:t.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.unstable_onError?this.props.unstable_onError(e,t):console.error("React Router caught the following error during render",e)}render(){return this.state.error!==void 0?C.createElement(rr.Provider,{value:this.props.routeContext},C.createElement(Uv.Provider,{value:this.state.error,children:this.props.component})):this.props.children}};function JM({routeContext:e,match:t,children:n}){let i=C.useContext(Eo);return i&&i.static&&i.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(i.staticContext._deepestRenderedBoundaryId=t.route.id),C.createElement(rr.Provider,{value:e},n)}function e2(e,t=[],n=null,i=null,o=null){if(e==null){if(!n)return null;if(n.errors)e=n.matches;else if(t.length===0&&!n.initialized&&n.matches.length>0)e=n.matches;else return null}let l=e,u=n?.errors;if(u!=null){let h=l.findIndex(y=>y.route.id&&u?.[y.route.id]!==void 0);Pe(h>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(u).join(",")}`),l=l.slice(0,Math.min(l.length,h+1))}let f=!1,p=-1;if(n)for(let h=0;h<l.length;h++){let y=l[h];if((y.route.HydrateFallback||y.route.hydrateFallbackElement)&&(p=h),y.route.id){let{loaderData:_,errors:v}=n,b=y.route.loader&&!_.hasOwnProperty(y.route.id)&&(!v||v[y.route.id]===void 0);if(y.route.lazy||b){f=!0,p>=0?l=l.slice(0,p+1):l=[l[0]];break}}}return l.reduceRight((h,y,_)=>{let v,b=!1,x=null,D=null;n&&(v=u&&y.route.id?u[y.route.id]:void 0,x=y.route.errorElement||XM,f&&(p<0&&_===0?(TT("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),b=!0,D=null):p===_&&(b=!0,D=y.route.hydrateFallbackElement||null)));let R=t.concat(l.slice(0,_+1)),k=()=>{let M;return v?M=x:b?M=D:y.route.Component?M=C.createElement(y.route.Component,null):y.route.element?M=y.route.element:M=h,C.createElement(JM,{match:y,routeContext:{outlet:h,matches:R,isDataRoute:n!=null},children:M})};return n&&(y.route.ErrorBoundary||y.route.errorElement||_===0)?C.createElement(ZM,{location:n.location,revalidation:n.revalidation,component:x,error:v,children:k(),routeContext:{outlet:null,matches:R,isDataRoute:!0},unstable_onError:i}):k()},null)}function zv(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function t2(e){let t=C.useContext(Eo);return Pe(t,zv(e)),t}function n2(e){let t=C.useContext(hu);return Pe(t,zv(e)),t}function r2(e){let t=C.useContext(rr);return Pe(t,zv(e)),t}function Bv(e){let t=r2(e),n=t.matches[t.matches.length-1];return Pe(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function i2(){return Bv("useRouteId")}function s2(){let e=C.useContext(Uv),t=n2("useRouteError"),n=Bv("useRouteError");return e!==void 0?e:t.errors?.[n]}function o2(){let{router:e}=t2("useNavigate"),t=Bv("useNavigate"),n=C.useRef(!1);return CT(()=>{n.current=!0}),C.useCallback(async(o,l={})=>{xt(n.current,ET),n.current&&(typeof o=="number"?e.navigate(o):await e.navigate(o,{fromRouteId:t,...l}))},[e,t])}var L1={};function TT(e,t,n){!t&&!L1[e]&&(L1[e]=!0,xt(!1,n))}var j1={};function P1(e,t){!e&&!j1[t]&&(j1[t]=!0,console.warn(t))}function a2(e){let t={hasErrorBoundary:e.hasErrorBoundary||e.ErrorBoundary!=null||e.errorElement!=null};return e.Component&&(e.element&&xt(!1,"You should not include both `Component` and `element` on your route - `Component` will be used."),Object.assign(t,{element:C.createElement(e.Component),Component:void 0})),e.HydrateFallback&&(e.hydrateFallbackElement&&xt(!1,"You should not include both `HydrateFallback` and `hydrateFallbackElement` on your route - `HydrateFallback` will be used."),Object.assign(t,{hydrateFallbackElement:C.createElement(e.HydrateFallback),HydrateFallback:void 0})),e.ErrorBoundary&&(e.errorElement&&xt(!1,"You should not include both `ErrorBoundary` and `errorElement` on your route - `ErrorBoundary` will be used."),Object.assign(t,{errorElement:C.createElement(e.ErrorBoundary),ErrorBoundary:void 0})),t}var l2=["HydrateFallback","hydrateFallbackElement"],c2=class{constructor(){this.status="pending",this.promise=new Promise((t,n)=>{this.resolve=i=>{this.status==="pending"&&(this.status="resolved",t(i))},this.reject=i=>{this.status==="pending"&&(this.status="rejected",n(i))}})}};function u2({router:e,flushSync:t,unstable_onError:n}){let[i,o]=C.useState(e.state),[l,u]=C.useState(),[f,p]=C.useState({isTransitioning:!1}),[h,y]=C.useState(),[_,v]=C.useState(),[b,x]=C.useState(),D=C.useRef(new Map),R=C.useCallback(N=>{o(A=>(N.errors&&n&&Object.entries(N.errors).forEach(([L,U])=>{A.errors?.[L]!==U&&n(U)}),N))},[n]),k=C.useCallback((N,{deletedFetchers:A,flushSync:L,viewTransitionOpts:U})=>{N.fetchers.forEach((F,z)=>{F.data!==void 0&&D.current.set(z,F.data)}),A.forEach(F=>D.current.delete(F)),P1(L===!1||t!=null,'You provided the `flushSync` option to a router update, but you are not using the `<RouterProvider>` from `react-router/dom` so `ReactDOM.flushSync()` is unavailable.  Please update your app to `import { RouterProvider } from "react-router/dom"` and ensure you have `react-dom` installed as a dependency to use the `flushSync` option.');let H=e.window!=null&&e.window.document!=null&&typeof e.window.document.startViewTransition=="function";if(P1(U==null||H,"You provided the `viewTransition` option to a router update, but you do not appear to be running in a DOM environment as `window.startViewTransition` is not available."),!U||!H){t&&L?t(()=>R(N)):C.startTransition(()=>R(N));return}if(t&&L){t(()=>{_&&(h&&h.resolve(),_.skipTransition()),p({isTransitioning:!0,flushSync:!0,currentLocation:U.currentLocation,nextLocation:U.nextLocation})});let F=e.window.document.startViewTransition(()=>{t(()=>R(N))});F.finished.finally(()=>{t(()=>{y(void 0),v(void 0),u(void 0),p({isTransitioning:!1})})}),t(()=>v(F));return}_?(h&&h.resolve(),_.skipTransition(),x({state:N,currentLocation:U.currentLocation,nextLocation:U.nextLocation})):(u(N),p({isTransitioning:!0,flushSync:!1,currentLocation:U.currentLocation,nextLocation:U.nextLocation}))},[e.window,t,_,h,R]);C.useLayoutEffect(()=>e.subscribe(k),[e,k]),C.useEffect(()=>{f.isTransitioning&&!f.flushSync&&y(new c2)},[f]),C.useEffect(()=>{if(h&&l&&e.window){let N=l,A=h.promise,L=e.window.document.startViewTransition(async()=>{C.startTransition(()=>R(N)),await A});L.finished.finally(()=>{y(void 0),v(void 0),u(void 0),p({isTransitioning:!1})}),v(L)}},[l,h,e.window,R]),C.useEffect(()=>{h&&l&&i.location.key===l.location.key&&h.resolve()},[h,_,i.location,l]),C.useEffect(()=>{!f.isTransitioning&&b&&(u(b.state),p({isTransitioning:!0,flushSync:!1,currentLocation:b.currentLocation,nextLocation:b.nextLocation}),x(void 0))},[f.isTransitioning,b]);let M=C.useMemo(()=>({createHref:e.createHref,encodeLocation:e.encodeLocation,go:N=>e.navigate(N),push:(N,A,L)=>e.navigate(N,{state:A,preventScrollReset:L?.preventScrollReset}),replace:(N,A,L)=>e.navigate(N,{replace:!0,state:A,preventScrollReset:L?.preventScrollReset})}),[e]),T=e.basename||"/",I=C.useMemo(()=>({router:e,navigator:M,static:!1,basename:T,unstable_onError:n}),[e,M,T,n]);return C.createElement(C.Fragment,null,C.createElement(Eo.Provider,{value:I},C.createElement(hu.Provider,{value:i},C.createElement(wT.Provider,{value:D.current},C.createElement($v.Provider,{value:f},C.createElement(p2,{basename:T,location:i.location,navigationType:i.historyAction,navigator:M},C.createElement(d2,{routes:e.routes,future:e.future,state:i,unstable_onError:n})))))),null)}var d2=C.memo(f2);function f2({routes:e,future:t,state:n,unstable_onError:i}){return QM(e,void 0,n,i,t)}function Hv({to:e,replace:t,state:n,relative:i}){Pe(Va(),"<Navigate> may be used only in the context of a <Router> component.");let{static:o}=C.useContext(Sr);xt(!o,"<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");let{matches:l}=C.useContext(rr),{pathname:u}=Pr(),f=Cs(),p=kh(e,Dh(l),u,i==="path"),h=JSON.stringify(p);return C.useEffect(()=>{f(JSON.parse(h),{replace:t,state:n,relative:i})},[f,h,i,t,n]),null}function h2(e){return WM(e.context)}function Yn(e){Pe(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function p2({basename:e="/",children:t=null,location:n,navigationType:i="POP",navigator:o,static:l=!1}){Pe(!Va(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let u=e.replace(/^\/*/,"/"),f=C.useMemo(()=>({basename:u,navigator:o,static:l,future:{}}),[u,o,l]);typeof n=="string"&&(n=xi(n));let{pathname:p="/",search:h="",hash:y="",state:_=null,key:v="default"}=n,b=C.useMemo(()=>{let x=Jn(p,u);return x==null?null:{location:{pathname:x,search:h,hash:y,state:_,key:v},navigationType:i}},[u,p,h,y,_,v,i]);return xt(b!=null,`<Router basename="${u}"> is not able to match the URL "${p}${h}${y}" because it does not start with the basename, so the <Router> won't render anything.`),b==null?null:C.createElement(Sr.Provider,{value:f},C.createElement(Nh.Provider,{children:t,value:b}))}function Ny(e,t=[]){let n=[];return C.Children.forEach(e,(i,o)=>{if(!C.isValidElement(i))return;let l=[...t,o];if(i.type===C.Fragment){n.push.apply(n,Ny(i.props.children,l));return}Pe(i.type===Yn,`[${typeof i.type=="string"?i.type:i.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),Pe(!i.props.index||!i.props.children,"An index route cannot have child routes.");let u={id:i.props.id||l.join("-"),caseSensitive:i.props.caseSensitive,element:i.props.element,Component:i.props.Component,index:i.props.index,path:i.props.path,loader:i.props.loader,action:i.props.action,hydrateFallbackElement:i.props.hydrateFallbackElement,HydrateFallback:i.props.HydrateFallback,errorElement:i.props.errorElement,ErrorBoundary:i.props.ErrorBoundary,hasErrorBoundary:i.props.hasErrorBoundary===!0||i.props.ErrorBoundary!=null||i.props.errorElement!=null,shouldRevalidate:i.props.shouldRevalidate,handle:i.props.handle,lazy:i.props.lazy};i.props.children&&(u.children=Ny(i.props.children,l)),n.push(u)}),n}var m2=Ny,vf="get",_f="application/x-www-form-urlencoded";function Oh(e){return e!=null&&typeof e.tagName=="string"}function g2(e){return Oh(e)&&e.tagName.toLowerCase()==="button"}function y2(e){return Oh(e)&&e.tagName.toLowerCase()==="form"}function v2(e){return Oh(e)&&e.tagName.toLowerCase()==="input"}function _2(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function b2(e,t){return e.button===0&&(!t||t==="_self")&&!_2(e)}function Oy(e=""){return new URLSearchParams(typeof e=="string"||Array.isArray(e)||e instanceof URLSearchParams?e:Object.keys(e).reduce((t,n)=>{let i=e[n];return t.concat(Array.isArray(i)?i.map(o=>[n,o]):[[n,i]])},[]))}function S2(e,t){let n=Oy(e);return t&&t.forEach((i,o)=>{n.has(o)||t.getAll(o).forEach(l=>{n.append(o,l)})}),n}var Kd=null;function x2(){if(Kd===null)try{new FormData(document.createElement("form"),0),Kd=!1}catch{Kd=!0}return Kd}var w2=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function kg(e){return e!=null&&!w2.has(e)?(xt(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${_f}"`),null):e}function E2(e,t){let n,i,o,l,u;if(y2(e)){let f=e.getAttribute("action");i=f?Jn(f,t):null,n=e.getAttribute("method")||vf,o=kg(e.getAttribute("enctype"))||_f,l=new FormData(e)}else if(g2(e)||v2(e)&&(e.type==="submit"||e.type==="image")){let f=e.form;if(f==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let p=e.getAttribute("formaction")||f.getAttribute("action");if(i=p?Jn(p,t):null,n=e.getAttribute("formmethod")||f.getAttribute("method")||vf,o=kg(e.getAttribute("formenctype"))||kg(f.getAttribute("enctype"))||_f,l=new FormData(f,e),!x2()){let{name:h,type:y,value:_}=e;if(y==="image"){let v=h?`${h}.`:"";l.append(`${v}x`,"0"),l.append(`${v}y`,"0")}else h&&l.append(h,_)}}else{if(Oh(e))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');n=vf,i=null,o=_f,u=e}return l&&o==="text/plain"&&(u=l,l=void 0),{action:i,method:n.toLowerCase(),encType:o,formData:l,body:u}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function Fv(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function C2(e,t,n){let i=typeof e=="string"?new URL(e,typeof window>"u"?"server://singlefetch/":window.location.origin):e;return i.pathname==="/"?i.pathname=`_root.${n}`:t&&Jn(i.pathname,t)==="/"?i.pathname=`${t.replace(/\/$/,"")}/_root.${n}`:i.pathname=`${i.pathname.replace(/\/$/,"")}.${n}`,i}async function T2(e,t){if(e.id in t)return t[e.id];try{let n=await import(e.module);return t[e.id]=n,n}catch(n){return console.error(`Error loading route module \`${e.module}\`, reloading page...`),console.error(n),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function R2(e){return e==null?!1:e.href==null?e.rel==="preload"&&typeof e.imageSrcSet=="string"&&typeof e.imageSizes=="string":typeof e.rel=="string"&&typeof e.href=="string"}async function A2(e,t,n){let i=await Promise.all(e.map(async o=>{let l=t.routes[o.route.id];if(l){let u=await T2(l,n);return u.links?u.links():[]}return[]}));return N2(i.flat(1).filter(R2).filter(o=>o.rel==="stylesheet"||o.rel==="preload").map(o=>o.rel==="stylesheet"?{...o,rel:"prefetch",as:"style"}:{...o,rel:"prefetch"}))}function $1(e,t,n,i,o,l){let u=(p,h)=>n[h]?p.route.id!==n[h].route.id:!0,f=(p,h)=>n[h].pathname!==p.pathname||n[h].route.path?.endsWith("*")&&n[h].params["*"]!==p.params["*"];return l==="assets"?t.filter((p,h)=>u(p,h)||f(p,h)):l==="data"?t.filter((p,h)=>{let y=i.routes[p.route.id];if(!y||!y.hasLoader)return!1;if(u(p,h)||f(p,h))return!0;if(p.route.shouldRevalidate){let _=p.route.shouldRevalidate({currentUrl:new URL(o.pathname+o.search+o.hash,window.origin),currentParams:n[0]?.params||{},nextUrl:new URL(e,window.origin),nextParams:p.params,defaultShouldRevalidate:!0});if(typeof _=="boolean")return _}return!0}):[]}function I2(e,t,{includeHydrateFallback:n}={}){return D2(e.map(i=>{let o=t.routes[i.route.id];if(!o)return[];let l=[o.module];return o.clientActionModule&&(l=l.concat(o.clientActionModule)),o.clientLoaderModule&&(l=l.concat(o.clientLoaderModule)),n&&o.hydrateFallbackModule&&(l=l.concat(o.hydrateFallbackModule)),o.imports&&(l=l.concat(o.imports)),l}).flat(1))}function D2(e){return[...new Set(e)]}function k2(e){let t={},n=Object.keys(e).sort();for(let i of n)t[i]=e[i];return t}function N2(e,t){let n=new Set;return new Set(t),e.reduce((i,o)=>{let l=JSON.stringify(k2(o));return n.has(l)||(n.add(l),i.push({key:l,link:o})),i},[])}function RT(){let e=C.useContext(Eo);return Fv(e,"You must render this element inside a <DataRouterContext.Provider> element"),e}function O2(){let e=C.useContext(hu);return Fv(e,"You must render this element inside a <DataRouterStateContext.Provider> element"),e}var qv=C.createContext(void 0);qv.displayName="FrameworkContext";function AT(){let e=C.useContext(qv);return Fv(e,"You must render this element inside a <HydratedRouter> element"),e}function M2(e,t){let n=C.useContext(qv),[i,o]=C.useState(!1),[l,u]=C.useState(!1),{onFocus:f,onBlur:p,onMouseEnter:h,onMouseLeave:y,onTouchStart:_}=t,v=C.useRef(null);C.useEffect(()=>{if(e==="render"&&u(!0),e==="viewport"){let D=k=>{k.forEach(M=>{u(M.isIntersecting)})},R=new IntersectionObserver(D,{threshold:.5});return v.current&&R.observe(v.current),()=>{R.disconnect()}}},[e]),C.useEffect(()=>{if(i){let D=setTimeout(()=>{u(!0)},100);return()=>{clearTimeout(D)}}},[i]);let b=()=>{o(!0)},x=()=>{o(!1),u(!1)};return n?e!=="intent"?[l,v,{}]:[l,v,{onFocus:sc(f,b),onBlur:sc(p,x),onMouseEnter:sc(h,b),onMouseLeave:sc(y,x),onTouchStart:sc(_,b)}]:[!1,v,{}]}function sc(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function L2({page:e,...t}){let{router:n}=RT(),i=C.useMemo(()=>is(n.routes,e,n.basename),[n.routes,e,n.basename]);return i?C.createElement(P2,{page:e,matches:i,...t}):null}function j2(e){let{manifest:t,routeModules:n}=AT(),[i,o]=C.useState([]);return C.useEffect(()=>{let l=!1;return A2(e,t,n).then(u=>{l||o(u)}),()=>{l=!0}},[e,t,n]),i}function P2({page:e,matches:t,...n}){let i=Pr(),{manifest:o,routeModules:l}=AT(),{basename:u}=RT(),{loaderData:f,matches:p}=O2(),h=C.useMemo(()=>$1(e,t,p,o,i,"data"),[e,t,p,o,i]),y=C.useMemo(()=>$1(e,t,p,o,i,"assets"),[e,t,p,o,i]),_=C.useMemo(()=>{if(e===i.pathname+i.search+i.hash)return[];let x=new Set,D=!1;if(t.forEach(k=>{let M=o.routes[k.route.id];!M||!M.hasLoader||(!h.some(T=>T.route.id===k.route.id)&&k.route.id in f&&l[k.route.id]?.shouldRevalidate||M.hasClientLoader?D=!0:x.add(k.route.id))}),x.size===0)return[];let R=C2(e,u,"data");return D&&x.size>0&&R.searchParams.set("_routes",t.filter(k=>x.has(k.route.id)).map(k=>k.route.id).join(",")),[R.pathname+R.search]},[u,f,i,o,h,t,e,l]),v=C.useMemo(()=>I2(y,o),[y,o]),b=j2(y);return C.createElement(C.Fragment,null,_.map(x=>C.createElement("link",{key:x,rel:"prefetch",as:"fetch",href:x,...n})),v.map(x=>C.createElement("link",{key:x,rel:"modulepreload",href:x,...n})),b.map(({key:x,link:D})=>C.createElement("link",{key:x,nonce:n.nonce,...D})))}function $2(...e){return t=>{e.forEach(n=>{typeof n=="function"?n(t):n!=null&&(n.current=t)})}}var IT=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{IT&&(window.__reactRouterVersion="7.9.1")}catch{}function U2(e,t){return bM({basename:t?.basename,getContext:t?.getContext,future:t?.future,history:UO({window:t?.window}),hydrationData:z2(),routes:e,mapRouteProperties:a2,hydrationRouteProperties:l2,dataStrategy:t?.dataStrategy,patchRoutesOnNavigation:t?.patchRoutesOnNavigation,window:t?.window}).initialize()}function z2(){let e=window?.__staticRouterHydrationData;return e&&e.errors&&(e={...e,errors:B2(e.errors)}),e}function B2(e){if(!e)return null;let t=Object.entries(e),n={};for(let[i,o]of t)if(o&&o.__type==="RouteErrorResponse")n[i]=new jf(o.status,o.statusText,o.data,o.internal===!0);else if(o&&o.__type==="Error"){if(o.__subType){let l=window[o.__subType];if(typeof l=="function")try{let u=new l(o.message);u.stack="",n[i]=u}catch{}}if(n[i]==null){let l=new Error(o.message);l.stack="",n[i]=l}}else n[i]=o;return n}var DT=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Ts=C.forwardRef(function({onClick:t,discover:n="render",prefetch:i="none",relative:o,reloadDocument:l,replace:u,state:f,target:p,to:h,preventScrollReset:y,viewTransition:_,...v},b){let{basename:x}=C.useContext(Sr),D=typeof h=="string"&&DT.test(h),R,k=!1;if(typeof h=="string"&&D&&(R=h,IT))try{let H=new URL(window.location.href),F=h.startsWith("//")?new URL(H.protocol+h):new URL(h),z=Jn(F.pathname,x);F.origin===H.origin&&z!=null?h=z+F.search+F.hash:k=!0}catch{xt(!1,`<Link to="${h}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}let M=qM(h,{relative:o}),[T,I,N]=M2(i,v),A=q2(h,{replace:u,state:f,target:p,preventScrollReset:y,relative:o,viewTransition:_});function L(H){t&&t(H),H.defaultPrevented||A(H)}let U=C.createElement("a",{...v,...N,href:R||M,onClick:k||l?t:L,ref:$2(b,I),target:p,"data-discover":!D&&n==="render"?"true":void 0});return T&&!D?C.createElement(C.Fragment,null,U,C.createElement(L2,{page:M})):U});Ts.displayName="Link";var Vv=C.forwardRef(function({"aria-current":t="page",caseSensitive:n=!1,className:i="",end:o=!1,style:l,to:u,viewTransition:f,children:p,...h},y){let _=pu(u,{relative:h.relative}),v=Pr(),b=C.useContext(hu),{navigator:x,basename:D}=C.useContext(Sr),R=b!=null&&K2(_)&&f===!0,k=x.encodeLocation?x.encodeLocation(_).pathname:_.pathname,M=v.pathname,T=b&&b.navigation&&b.navigation.location?b.navigation.location.pathname:null;n||(M=M.toLowerCase(),T=T?T.toLowerCase():null,k=k.toLowerCase()),T&&D&&(T=Jn(T,D)||T);const I=k!=="/"&&k.endsWith("/")?k.length-1:k.length;let N=M===k||!o&&M.startsWith(k)&&M.charAt(I)==="/",A=T!=null&&(T===k||!o&&T.startsWith(k)&&T.charAt(k.length)==="/"),L={isActive:N,isPending:A,isTransitioning:R},U=N?t:void 0,H;typeof i=="function"?H=i(L):H=[i,N?"active":null,A?"pending":null,R?"transitioning":null].filter(Boolean).join(" ");let F=typeof l=="function"?l(L):l;return C.createElement(Ts,{...h,"aria-current":U,className:H,ref:y,style:F,to:u,viewTransition:f},typeof p=="function"?p(L):p)});Vv.displayName="NavLink";var H2=C.forwardRef(({discover:e="render",fetcherKey:t,navigate:n,reloadDocument:i,replace:o,state:l,method:u=vf,action:f,onSubmit:p,relative:h,preventScrollReset:y,viewTransition:_,...v},b)=>{let x=Y2(),D=Q2(f,{relative:h}),R=u.toLowerCase()==="get"?"get":"post",k=typeof f=="string"&&DT.test(f),M=T=>{if(p&&p(T),T.defaultPrevented)return;T.preventDefault();let I=T.nativeEvent.submitter,N=I?.getAttribute("formmethod")||u;x(I||T.currentTarget,{fetcherKey:t,method:N,navigate:n,replace:o,state:l,relative:h,preventScrollReset:y,viewTransition:_})};return C.createElement("form",{ref:b,method:R,action:D,onSubmit:i?p:M,...v,"data-discover":!k&&e==="render"?"true":void 0})});H2.displayName="Form";function F2(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function kT(e){let t=C.useContext(Eo);return Pe(t,F2(e)),t}function q2(e,{target:t,replace:n,state:i,preventScrollReset:o,relative:l,viewTransition:u}={}){let f=Cs(),p=Pr(),h=pu(e,{relative:l});return C.useCallback(y=>{if(b2(y,t)){y.preventDefault();let _=n!==void 0?n:ys(p)===ys(h);f(e,{replace:_,state:i,preventScrollReset:o,relative:l,viewTransition:u})}},[p,f,h,n,i,t,e,o,l,u])}function V2(e){xt(typeof URLSearchParams<"u","You cannot use the `useSearchParams` hook in a browser that does not support the URLSearchParams API. If you need to support Internet Explorer 11, we recommend you load a polyfill such as https://github.com/ungap/url-search-params.");let t=C.useRef(Oy(e)),n=C.useRef(!1),i=Pr(),o=C.useMemo(()=>S2(i.search,n.current?null:t.current),[i.search]),l=Cs(),u=C.useCallback((f,p)=>{const h=Oy(typeof f=="function"?f(new URLSearchParams(o)):f);n.current=!0,l("?"+h,p)},[l,o]);return[o,u]}var G2=0,W2=()=>`__${String(++G2)}__`;function Y2(){let{router:e}=kT("useSubmit"),{basename:t}=C.useContext(Sr),n=i2();return C.useCallback(async(i,o={})=>{let{action:l,method:u,encType:f,formData:p,body:h}=E2(i,t);if(o.navigate===!1){let y=o.fetcherKey||W2();await e.fetch(y,n,o.action||l,{preventScrollReset:o.preventScrollReset,formData:p,body:h,formMethod:o.method||u,formEncType:o.encType||f,flushSync:o.flushSync})}else await e.navigate(o.action||l,{preventScrollReset:o.preventScrollReset,formData:p,body:h,formMethod:o.method||u,formEncType:o.encType||f,replace:o.replace,state:o.state,fromRouteId:n,flushSync:o.flushSync,viewTransition:o.viewTransition})},[e,t,n])}function Q2(e,{relative:t}={}){let{basename:n}=C.useContext(Sr),i=C.useContext(rr);Pe(i,"useFormAction must be used inside a RouteContext");let[o]=i.matches.slice(-1),l={...pu(e||".",{relative:t})},u=Pr();if(e==null){l.search=u.search;let f=new URLSearchParams(l.search),p=f.getAll("index");if(p.some(y=>y==="")){f.delete("index"),p.filter(_=>_).forEach(_=>f.append("index",_));let y=f.toString();l.search=y?`?${y}`:""}}return(!e||e===".")&&o.route.index&&(l.search=l.search?l.search.replace(/^\?/,"?index&"):"?index"),n!=="/"&&(l.pathname=l.pathname==="/"?n:Nr([n,l.pathname])),ys(l)}function K2(e,{relative:t}={}){let n=C.useContext($v);Pe(n!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:i}=kT("useViewTransitionState"),o=pu(e,{relative:t});if(!n.isTransitioning)return!1;let l=Jn(n.currentLocation.pathname,i)||n.currentLocation.pathname,u=Jn(n.nextLocation.pathname,i)||n.nextLocation.pathname;return Lf(o.pathname,u)!=null||Lf(o.pathname,l)!=null}var NT=tT();function X2(e){return C.createElement(u2,{flushSync:NT.flushSync,...e})}var Vt=function(){return Vt=Object.assign||function(t){for(var n,i=1,o=arguments.length;i<o;i++){n=arguments[i];for(var l in n)Object.prototype.hasOwnProperty.call(n,l)&&(t[l]=n[l])}return t},Vt.apply(this,arguments)};function Ia(e,t,n){if(n||arguments.length===2)for(var i=0,o=t.length,l;i<o;i++)(l||!(i in t))&&(l||(l=Array.prototype.slice.call(t,0,i)),l[i]=t[i]);return e.concat(l||Array.prototype.slice.call(t))}var pt="-ms-",Tc="-moz-",et="-webkit-",OT="comm",Mh="rule",Gv="decl",Z2="@import",MT="@keyframes",J2="@layer",LT=Math.abs,Wv=String.fromCharCode,My=Object.assign;function eL(e,t){return Ft(e,0)^45?(((t<<2^Ft(e,0))<<2^Ft(e,1))<<2^Ft(e,2))<<2^Ft(e,3):0}function jT(e){return e.trim()}function li(e,t){return(e=t.exec(e))?e[0]:e}function ze(e,t,n){return e.replace(t,n)}function bf(e,t,n){return e.indexOf(t,n)}function Ft(e,t){return e.charCodeAt(t)|0}function Da(e,t,n){return e.slice(t,n)}function kr(e){return e.length}function PT(e){return e.length}function bc(e,t){return t.push(e),e}function tL(e,t){return e.map(t).join("")}function U1(e,t){return e.filter(function(n){return!li(n,t)})}var Lh=1,ka=1,$T=0,er=0,Mt=0,Ga="";function jh(e,t,n,i,o,l,u,f){return{value:e,root:t,parent:n,type:i,props:o,children:l,line:Lh,column:ka,length:u,return:"",siblings:f}}function ns(e,t){return My(jh("",null,null,"",null,null,0,e.siblings),e,{length:-e.length},t)}function ha(e){for(;e.root;)e=ns(e.root,{children:[e]});bc(e,e.siblings)}function nL(){return Mt}function rL(){return Mt=er>0?Ft(Ga,--er):0,ka--,Mt===10&&(ka=1,Lh--),Mt}function pr(){return Mt=er<$T?Ft(Ga,er++):0,ka++,Mt===10&&(ka=1,Lh++),Mt}function co(){return Ft(Ga,er)}function Sf(){return er}function Ph(e,t){return Da(Ga,e,t)}function Ly(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function iL(e){return Lh=ka=1,$T=kr(Ga=e),er=0,[]}function sL(e){return Ga="",e}function Ng(e){return jT(Ph(er-1,jy(e===91?e+2:e===40?e+1:e)))}function oL(e){for(;(Mt=co())&&Mt<33;)pr();return Ly(e)>2||Ly(Mt)>3?"":" "}function aL(e,t){for(;--t&&pr()&&!(Mt<48||Mt>102||Mt>57&&Mt<65||Mt>70&&Mt<97););return Ph(e,Sf()+(t<6&&co()==32&&pr()==32))}function jy(e){for(;pr();)switch(Mt){case e:return er;case 34:case 39:e!==34&&e!==39&&jy(Mt);break;case 40:e===41&&jy(e);break;case 92:pr();break}return er}function lL(e,t){for(;pr()&&e+Mt!==57;)if(e+Mt===84&&co()===47)break;return"/*"+Ph(t,er-1)+"*"+Wv(e===47?e:pr())}function cL(e){for(;!Ly(co());)pr();return Ph(e,er)}function uL(e){return sL(xf("",null,null,null,[""],e=iL(e),0,[0],e))}function xf(e,t,n,i,o,l,u,f,p){for(var h=0,y=0,_=u,v=0,b=0,x=0,D=1,R=1,k=1,M=0,T="",I=o,N=l,A=i,L=T;R;)switch(x=M,M=pr()){case 40:if(x!=108&&Ft(L,_-1)==58){bf(L+=ze(Ng(M),"&","&\f"),"&\f",LT(h?f[h-1]:0))!=-1&&(k=-1);break}case 34:case 39:case 91:L+=Ng(M);break;case 9:case 10:case 13:case 32:L+=oL(x);break;case 92:L+=aL(Sf()-1,7);continue;case 47:switch(co()){case 42:case 47:bc(dL(lL(pr(),Sf()),t,n,p),p);break;default:L+="/"}break;case 123*D:f[h++]=kr(L)*k;case 125*D:case 59:case 0:switch(M){case 0:case 125:R=0;case 59+y:k==-1&&(L=ze(L,/\f/g,"")),b>0&&kr(L)-_&&bc(b>32?B1(L+";",i,n,_-1,p):B1(ze(L," ","")+";",i,n,_-2,p),p);break;case 59:L+=";";default:if(bc(A=z1(L,t,n,h,y,o,f,T,I=[],N=[],_,l),l),M===123)if(y===0)xf(L,t,A,A,I,l,_,f,N);else switch(v===99&&Ft(L,3)===110?100:v){case 100:case 108:case 109:case 115:xf(e,A,A,i&&bc(z1(e,A,A,0,0,o,f,T,o,I=[],_,N),N),o,N,_,f,i?I:N);break;default:xf(L,A,A,A,[""],N,0,f,N)}}h=y=b=0,D=k=1,T=L="",_=u;break;case 58:_=1+kr(L),b=x;default:if(D<1){if(M==123)--D;else if(M==125&&D++==0&&rL()==125)continue}switch(L+=Wv(M),M*D){case 38:k=y>0?1:(L+="\f",-1);break;case 44:f[h++]=(kr(L)-1)*k,k=1;break;case 64:co()===45&&(L+=Ng(pr())),v=co(),y=_=kr(T=L+=cL(Sf())),M++;break;case 45:x===45&&kr(L)==2&&(D=0)}}return l}function z1(e,t,n,i,o,l,u,f,p,h,y,_){for(var v=o-1,b=o===0?l:[""],x=PT(b),D=0,R=0,k=0;D<i;++D)for(var M=0,T=Da(e,v+1,v=LT(R=u[D])),I=e;M<x;++M)(I=jT(R>0?b[M]+" "+T:ze(T,/&\f/g,b[M])))&&(p[k++]=I);return jh(e,t,n,o===0?Mh:f,p,h,y,_)}function dL(e,t,n,i){return jh(e,t,n,OT,Wv(nL()),Da(e,2,-2),0,i)}function B1(e,t,n,i,o){return jh(e,t,n,Gv,Da(e,0,i),Da(e,i+1,-1),i,o)}function UT(e,t,n){switch(eL(e,t)){case 5103:return et+"print-"+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 6391:case 5879:case 5623:case 6135:case 4599:case 4855:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:return et+e+e;case 4789:return Tc+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return et+e+Tc+e+pt+e+e;case 5936:switch(Ft(e,t+11)){case 114:return et+e+pt+ze(e,/[svh]\w+-[tblr]{2}/,"tb")+e;case 108:return et+e+pt+ze(e,/[svh]\w+-[tblr]{2}/,"tb-rl")+e;case 45:return et+e+pt+ze(e,/[svh]\w+-[tblr]{2}/,"lr")+e}case 6828:case 4268:case 2903:return et+e+pt+e+e;case 6165:return et+e+pt+"flex-"+e+e;case 5187:return et+e+ze(e,/(\w+).+(:[^]+)/,et+"box-$1$2"+pt+"flex-$1$2")+e;case 5443:return et+e+pt+"flex-item-"+ze(e,/flex-|-self/g,"")+(li(e,/flex-|baseline/)?"":pt+"grid-row-"+ze(e,/flex-|-self/g,""))+e;case 4675:return et+e+pt+"flex-line-pack"+ze(e,/align-content|flex-|-self/g,"")+e;case 5548:return et+e+pt+ze(e,"shrink","negative")+e;case 5292:return et+e+pt+ze(e,"basis","preferred-size")+e;case 6060:return et+"box-"+ze(e,"-grow","")+et+e+pt+ze(e,"grow","positive")+e;case 4554:return et+ze(e,/([^-])(transform)/g,"$1"+et+"$2")+e;case 6187:return ze(ze(ze(e,/(zoom-|grab)/,et+"$1"),/(image-set)/,et+"$1"),e,"")+e;case 5495:case 3959:return ze(e,/(image-set\([^]*)/,et+"$1$`$1");case 4968:return ze(ze(e,/(.+:)(flex-)?(.*)/,et+"box-pack:$3"+pt+"flex-pack:$3"),/s.+-b[^;]+/,"justify")+et+e+e;case 4200:if(!li(e,/flex-|baseline/))return pt+"grid-column-align"+Da(e,t)+e;break;case 2592:case 3360:return pt+ze(e,"template-","")+e;case 4384:case 3616:return n&&n.some(function(i,o){return t=o,li(i.props,/grid-\w+-end/)})?~bf(e+(n=n[t].value),"span",0)?e:pt+ze(e,"-start","")+e+pt+"grid-row-span:"+(~bf(n,"span",0)?li(n,/\d+/):+li(n,/\d+/)-+li(e,/\d+/))+";":pt+ze(e,"-start","")+e;case 4896:case 4128:return n&&n.some(function(i){return li(i.props,/grid-\w+-start/)})?e:pt+ze(ze(e,"-end","-span"),"span ","")+e;case 4095:case 3583:case 4068:case 2532:return ze(e,/(.+)-inline(.+)/,et+"$1$2")+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(kr(e)-1-t>6)switch(Ft(e,t+1)){case 109:if(Ft(e,t+4)!==45)break;case 102:return ze(e,/(.+:)(.+)-([^]+)/,"$1"+et+"$2-$3$1"+Tc+(Ft(e,t+3)==108?"$3":"$2-$3"))+e;case 115:return~bf(e,"stretch",0)?UT(ze(e,"stretch","fill-available"),t,n)+e:e}break;case 5152:case 5920:return ze(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(i,o,l,u,f,p,h){return pt+o+":"+l+h+(u?pt+o+"-span:"+(f?p:+p-+l)+h:"")+e});case 4949:if(Ft(e,t+6)===121)return ze(e,":",":"+et)+e;break;case 6444:switch(Ft(e,Ft(e,14)===45?18:11)){case 120:return ze(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+et+(Ft(e,14)===45?"inline-":"")+"box$3$1"+et+"$2$3$1"+pt+"$2box$3")+e;case 100:return ze(e,":",":"+pt)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return ze(e,"scroll-","scroll-snap-")+e}return e}function $f(e,t){for(var n="",i=0;i<e.length;i++)n+=t(e[i],i,e,t)||"";return n}function fL(e,t,n,i){switch(e.type){case J2:if(e.children.length)break;case Z2:case Gv:return e.return=e.return||e.value;case OT:return"";case MT:return e.return=e.value+"{"+$f(e.children,i)+"}";case Mh:if(!kr(e.value=e.props.join(",")))return""}return kr(n=$f(e.children,i))?e.return=e.value+"{"+n+"}":""}function hL(e){var t=PT(e);return function(n,i,o,l){for(var u="",f=0;f<t;f++)u+=e[f](n,i,o,l)||"";return u}}function pL(e){return function(t){t.root||(t=t.return)&&e(t)}}function mL(e,t,n,i){if(e.length>-1&&!e.return)switch(e.type){case Gv:e.return=UT(e.value,e.length,n);return;case MT:return $f([ns(e,{value:ze(e.value,"@","@"+et)})],i);case Mh:if(e.length)return tL(n=e.props,function(o){switch(li(o,i=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":ha(ns(e,{props:[ze(o,/:(read-\w+)/,":"+Tc+"$1")]})),ha(ns(e,{props:[o]})),My(e,{props:U1(n,i)});break;case"::placeholder":ha(ns(e,{props:[ze(o,/:(plac\w+)/,":"+et+"input-$1")]})),ha(ns(e,{props:[ze(o,/:(plac\w+)/,":"+Tc+"$1")]})),ha(ns(e,{props:[ze(o,/:(plac\w+)/,pt+"input-$1")]})),ha(ns(e,{props:[o]})),My(e,{props:U1(n,i)});break}return""})}}var gL={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,boxFlex:1,boxFlexGroup:1,boxOrdinalGroup:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexPositive:1,flexShrink:1,flexNegative:1,flexOrder:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,msGridRow:1,msGridRowSpan:1,msGridColumn:1,msGridColumnSpan:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1},kn={},Na=typeof process<"u"&&kn!==void 0&&(kn.REACT_APP_SC_ATTR||kn.SC_ATTR)||"data-styled",zT="active",BT="data-styled-version",$h="6.1.19",Yv=`/*!sc*/
`,Uf=typeof window<"u"&&typeof document<"u",yL=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:typeof process<"u"&&kn!==void 0&&kn.REACT_APP_SC_DISABLE_SPEEDY!==void 0&&kn.REACT_APP_SC_DISABLE_SPEEDY!==""?kn.REACT_APP_SC_DISABLE_SPEEDY!=="false"&&kn.REACT_APP_SC_DISABLE_SPEEDY:typeof process<"u"&&kn!==void 0&&kn.SC_DISABLE_SPEEDY!==void 0&&kn.SC_DISABLE_SPEEDY!==""&&kn.SC_DISABLE_SPEEDY!=="false"&&kn.SC_DISABLE_SPEEDY),vL={},Uh=Object.freeze([]),Oa=Object.freeze({});function HT(e,t,n){return n===void 0&&(n=Oa),e.theme!==n.theme&&e.theme||t||n.theme}var FT=new Set(["a","abbr","address","area","article","aside","audio","b","base","bdi","bdo","big","blockquote","body","br","button","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","keygen","label","legend","li","link","main","map","mark","menu","menuitem","meta","meter","nav","noscript","object","ol","optgroup","option","output","p","param","picture","pre","progress","q","rp","rt","ruby","s","samp","script","section","select","small","source","span","strong","style","sub","summary","sup","table","tbody","td","textarea","tfoot","th","thead","time","tr","track","u","ul","use","var","video","wbr","circle","clipPath","defs","ellipse","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","text","tspan"]),_L=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,bL=/(^-|-$)/g;function H1(e){return e.replace(_L,"-").replace(bL,"")}var SL=/(a)(d)/gi,Xd=52,F1=function(e){return String.fromCharCode(e+(e>25?39:97))};function Py(e){var t,n="";for(t=Math.abs(e);t>Xd;t=t/Xd|0)n=F1(t%Xd)+n;return(F1(t%Xd)+n).replace(SL,"$1-$2")}var Og,qT=5381,_a=function(e,t){for(var n=t.length;n;)e=33*e^t.charCodeAt(--n);return e},VT=function(e){return _a(qT,e)};function Qv(e){return Py(VT(e)>>>0)}function xL(e){return e.displayName||e.name||"Component"}function Mg(e){return typeof e=="string"&&!0}var GT=typeof Symbol=="function"&&Symbol.for,WT=GT?Symbol.for("react.memo"):60115,wL=GT?Symbol.for("react.forward_ref"):60112,EL={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},CL={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},YT={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},TL=((Og={})[wL]={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},Og[WT]=YT,Og);function q1(e){return("type"in(t=e)&&t.type.$$typeof)===WT?YT:"$$typeof"in e?TL[e.$$typeof]:EL;var t}var RL=Object.defineProperty,AL=Object.getOwnPropertyNames,V1=Object.getOwnPropertySymbols,IL=Object.getOwnPropertyDescriptor,DL=Object.getPrototypeOf,G1=Object.prototype;function QT(e,t,n){if(typeof t!="string"){if(G1){var i=DL(t);i&&i!==G1&&QT(e,i,n)}var o=AL(t);V1&&(o=o.concat(V1(t)));for(var l=q1(e),u=q1(t),f=0;f<o.length;++f){var p=o[f];if(!(p in CL||n&&n[p]||u&&p in u||l&&p in l)){var h=IL(t,p);try{RL(e,p,h)}catch{}}}}return e}function uo(e){return typeof e=="function"}function Kv(e){return typeof e=="object"&&"styledComponentId"in e}function so(e,t){return e&&t?"".concat(e," ").concat(t):e||t||""}function zf(e,t){if(e.length===0)return"";for(var n=e[0],i=1;i<e.length;i++)n+=e[i];return n}function Fc(e){return e!==null&&typeof e=="object"&&e.constructor.name===Object.name&&!("props"in e&&e.$$typeof)}function $y(e,t,n){if(n===void 0&&(n=!1),!n&&!Fc(e)&&!Array.isArray(e))return t;if(Array.isArray(t))for(var i=0;i<t.length;i++)e[i]=$y(e[i],t[i]);else if(Fc(t))for(var i in t)e[i]=$y(e[i],t[i]);return e}function Xv(e,t){Object.defineProperty(e,"toString",{value:t})}function vs(e){for(var t=[],n=1;n<arguments.length;n++)t[n-1]=arguments[n];return new Error("An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#".concat(e," for more information.").concat(t.length>0?" Args: ".concat(t.join(", ")):""))}var kL=(function(){function e(t){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=t}return e.prototype.indexOfGroup=function(t){for(var n=0,i=0;i<t;i++)n+=this.groupSizes[i];return n},e.prototype.insertRules=function(t,n){if(t>=this.groupSizes.length){for(var i=this.groupSizes,o=i.length,l=o;t>=l;)if((l<<=1)<0)throw vs(16,"".concat(t));this.groupSizes=new Uint32Array(l),this.groupSizes.set(i),this.length=l;for(var u=o;u<l;u++)this.groupSizes[u]=0}for(var f=this.indexOfGroup(t+1),p=(u=0,n.length);u<p;u++)this.tag.insertRule(f,n[u])&&(this.groupSizes[t]++,f++)},e.prototype.clearGroup=function(t){if(t<this.length){var n=this.groupSizes[t],i=this.indexOfGroup(t),o=i+n;this.groupSizes[t]=0;for(var l=i;l<o;l++)this.tag.deleteRule(i)}},e.prototype.getGroup=function(t){var n="";if(t>=this.length||this.groupSizes[t]===0)return n;for(var i=this.groupSizes[t],o=this.indexOfGroup(t),l=o+i,u=o;u<l;u++)n+="".concat(this.tag.getRule(u)).concat(Yv);return n},e})(),wf=new Map,Bf=new Map,Ef=1,Zd=function(e){if(wf.has(e))return wf.get(e);for(;Bf.has(Ef);)Ef++;var t=Ef++;return wf.set(e,t),Bf.set(t,e),t},NL=function(e,t){Ef=t+1,wf.set(e,t),Bf.set(t,e)},OL="style[".concat(Na,"][").concat(BT,'="').concat($h,'"]'),ML=new RegExp("^".concat(Na,'\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)')),LL=function(e,t,n){for(var i,o=n.split(","),l=0,u=o.length;l<u;l++)(i=o[l])&&e.registerName(t,i)},jL=function(e,t){for(var n,i=((n=t.textContent)!==null&&n!==void 0?n:"").split(Yv),o=[],l=0,u=i.length;l<u;l++){var f=i[l].trim();if(f){var p=f.match(ML);if(p){var h=0|parseInt(p[1],10),y=p[2];h!==0&&(NL(y,h),LL(e,y,p[3]),e.getTag().insertRules(h,o)),o.length=0}else o.push(f)}}},W1=function(e){for(var t=document.querySelectorAll(OL),n=0,i=t.length;n<i;n++){var o=t[n];o&&o.getAttribute(Na)!==zT&&(jL(e,o),o.parentNode&&o.parentNode.removeChild(o))}};function PL(){return typeof __webpack_nonce__<"u"?__webpack_nonce__:null}var KT=function(e){var t=document.head,n=e||t,i=document.createElement("style"),o=(function(f){var p=Array.from(f.querySelectorAll("style[".concat(Na,"]")));return p[p.length-1]})(n),l=o!==void 0?o.nextSibling:null;i.setAttribute(Na,zT),i.setAttribute(BT,$h);var u=PL();return u&&i.setAttribute("nonce",u),n.insertBefore(i,l),i},$L=(function(){function e(t){this.element=KT(t),this.element.appendChild(document.createTextNode("")),this.sheet=(function(n){if(n.sheet)return n.sheet;for(var i=document.styleSheets,o=0,l=i.length;o<l;o++){var u=i[o];if(u.ownerNode===n)return u}throw vs(17)})(this.element),this.length=0}return e.prototype.insertRule=function(t,n){try{return this.sheet.insertRule(n,t),this.length++,!0}catch{return!1}},e.prototype.deleteRule=function(t){this.sheet.deleteRule(t),this.length--},e.prototype.getRule=function(t){var n=this.sheet.cssRules[t];return n&&n.cssText?n.cssText:""},e})(),UL=(function(){function e(t){this.element=KT(t),this.nodes=this.element.childNodes,this.length=0}return e.prototype.insertRule=function(t,n){if(t<=this.length&&t>=0){var i=document.createTextNode(n);return this.element.insertBefore(i,this.nodes[t]||null),this.length++,!0}return!1},e.prototype.deleteRule=function(t){this.element.removeChild(this.nodes[t]),this.length--},e.prototype.getRule=function(t){return t<this.length?this.nodes[t].textContent:""},e})(),zL=(function(){function e(t){this.rules=[],this.length=0}return e.prototype.insertRule=function(t,n){return t<=this.length&&(this.rules.splice(t,0,n),this.length++,!0)},e.prototype.deleteRule=function(t){this.rules.splice(t,1),this.length--},e.prototype.getRule=function(t){return t<this.length?this.rules[t]:""},e})(),Y1=Uf,BL={isServer:!Uf,useCSSOMInjection:!yL},Hf=(function(){function e(t,n,i){t===void 0&&(t=Oa),n===void 0&&(n={});var o=this;this.options=Vt(Vt({},BL),t),this.gs=n,this.names=new Map(i),this.server=!!t.isServer,!this.server&&Uf&&Y1&&(Y1=!1,W1(this)),Xv(this,function(){return(function(l){for(var u=l.getTag(),f=u.length,p="",h=function(_){var v=(function(k){return Bf.get(k)})(_);if(v===void 0)return"continue";var b=l.names.get(v),x=u.getGroup(_);if(b===void 0||!b.size||x.length===0)return"continue";var D="".concat(Na,".g").concat(_,'[id="').concat(v,'"]'),R="";b!==void 0&&b.forEach(function(k){k.length>0&&(R+="".concat(k,","))}),p+="".concat(x).concat(D,'{content:"').concat(R,'"}').concat(Yv)},y=0;y<f;y++)h(y);return p})(o)})}return e.registerId=function(t){return Zd(t)},e.prototype.rehydrate=function(){!this.server&&Uf&&W1(this)},e.prototype.reconstructWithOptions=function(t,n){return n===void 0&&(n=!0),new e(Vt(Vt({},this.options),t),this.gs,n&&this.names||void 0)},e.prototype.allocateGSInstance=function(t){return this.gs[t]=(this.gs[t]||0)+1},e.prototype.getTag=function(){return this.tag||(this.tag=(t=(function(n){var i=n.useCSSOMInjection,o=n.target;return n.isServer?new zL(o):i?new $L(o):new UL(o)})(this.options),new kL(t)));var t},e.prototype.hasNameForId=function(t,n){return this.names.has(t)&&this.names.get(t).has(n)},e.prototype.registerName=function(t,n){if(Zd(t),this.names.has(t))this.names.get(t).add(n);else{var i=new Set;i.add(n),this.names.set(t,i)}},e.prototype.insertRules=function(t,n,i){this.registerName(t,n),this.getTag().insertRules(Zd(t),i)},e.prototype.clearNames=function(t){this.names.has(t)&&this.names.get(t).clear()},e.prototype.clearRules=function(t){this.getTag().clearGroup(Zd(t)),this.clearNames(t)},e.prototype.clearTag=function(){this.tag=void 0},e})(),HL=/&/g,FL=/^\s*\/\/.*$/gm;function XT(e,t){return e.map(function(n){return n.type==="rule"&&(n.value="".concat(t," ").concat(n.value),n.value=n.value.replaceAll(",",",".concat(t," ")),n.props=n.props.map(function(i){return"".concat(t," ").concat(i)})),Array.isArray(n.children)&&n.type!=="@keyframes"&&(n.children=XT(n.children,t)),n})}function qL(e){var t,n,i,o=Oa,l=o.options,u=l===void 0?Oa:l,f=o.plugins,p=f===void 0?Uh:f,h=function(v,b,x){return x.startsWith(n)&&x.endsWith(n)&&x.replaceAll(n,"").length>0?".".concat(t):v},y=p.slice();y.push(function(v){v.type===Mh&&v.value.includes("&")&&(v.props[0]=v.props[0].replace(HL,n).replace(i,h))}),u.prefix&&y.push(mL),y.push(fL);var _=function(v,b,x,D){b===void 0&&(b=""),x===void 0&&(x=""),D===void 0&&(D="&"),t=D,n=b,i=new RegExp("\\".concat(n,"\\b"),"g");var R=v.replace(FL,""),k=uL(x||b?"".concat(x," ").concat(b," { ").concat(R," }"):R);u.namespace&&(k=XT(k,u.namespace));var M=[];return $f(k,hL(y.concat(pL(function(T){return M.push(T)})))),M};return _.hash=p.length?p.reduce(function(v,b){return b.name||vs(15),_a(v,b.name)},qT).toString():"",_}var VL=new Hf,Uy=qL(),ZT=dr.createContext({shouldForwardProp:void 0,styleSheet:VL,stylis:Uy});ZT.Consumer;dr.createContext(void 0);function zy(){return C.useContext(ZT)}var JT=(function(){function e(t,n){var i=this;this.inject=function(o,l){l===void 0&&(l=Uy);var u=i.name+l.hash;o.hasNameForId(i.id,u)||o.insertRules(i.id,u,l(i.rules,u,"@keyframes"))},this.name=t,this.id="sc-keyframes-".concat(t),this.rules=n,Xv(this,function(){throw vs(12,String(i.name))})}return e.prototype.getName=function(t){return t===void 0&&(t=Uy),this.name+t.hash},e})(),GL=function(e){return e>="A"&&e<="Z"};function Q1(e){for(var t="",n=0;n<e.length;n++){var i=e[n];if(n===1&&i==="-"&&e[0]==="-")return e;GL(i)?t+="-"+i.toLowerCase():t+=i}return t.startsWith("ms-")?"-"+t:t}var eR=function(e){return e==null||e===!1||e===""},tR=function(e){var t,n,i=[];for(var o in e){var l=e[o];e.hasOwnProperty(o)&&!eR(l)&&(Array.isArray(l)&&l.isCss||uo(l)?i.push("".concat(Q1(o),":"),l,";"):Fc(l)?i.push.apply(i,Ia(Ia(["".concat(o," {")],tR(l),!1),["}"],!1)):i.push("".concat(Q1(o),": ").concat((t=o,(n=l)==null||typeof n=="boolean"||n===""?"":typeof n!="number"||n===0||t in gL||t.startsWith("--")?String(n).trim():"".concat(n,"px")),";")))}return i};function ds(e,t,n,i){if(eR(e))return[];if(Kv(e))return[".".concat(e.styledComponentId)];if(uo(e)){if(!uo(l=e)||l.prototype&&l.prototype.isReactComponent||!t)return[e];var o=e(t);return ds(o,t,n,i)}var l;return e instanceof JT?n?(e.inject(n,i),[e.getName(i)]):[e]:Fc(e)?tR(e):Array.isArray(e)?Array.prototype.concat.apply(Uh,e.map(function(u){return ds(u,t,n,i)})):[e.toString()]}function nR(e){for(var t=0;t<e.length;t+=1){var n=e[t];if(uo(n)&&!Kv(n))return!1}return!0}var WL=VT($h),YL=(function(){function e(t,n,i){this.rules=t,this.staticRulesId="",this.isStatic=(i===void 0||i.isStatic)&&nR(t),this.componentId=n,this.baseHash=_a(WL,n),this.baseStyle=i,Hf.registerId(n)}return e.prototype.generateAndInjectStyles=function(t,n,i){var o=this.baseStyle?this.baseStyle.generateAndInjectStyles(t,n,i):"";if(this.isStatic&&!i.hash)if(this.staticRulesId&&n.hasNameForId(this.componentId,this.staticRulesId))o=so(o,this.staticRulesId);else{var l=zf(ds(this.rules,t,n,i)),u=Py(_a(this.baseHash,l)>>>0);if(!n.hasNameForId(this.componentId,u)){var f=i(l,".".concat(u),void 0,this.componentId);n.insertRules(this.componentId,u,f)}o=so(o,u),this.staticRulesId=u}else{for(var p=_a(this.baseHash,i.hash),h="",y=0;y<this.rules.length;y++){var _=this.rules[y];if(typeof _=="string")h+=_;else if(_){var v=zf(ds(_,t,n,i));p=_a(p,v+y),h+=v}}if(h){var b=Py(p>>>0);n.hasNameForId(this.componentId,b)||n.insertRules(this.componentId,b,i(h,".".concat(b),void 0,this.componentId)),o=so(o,b)}}return o},e})(),Ma=dr.createContext(void 0);Ma.Consumer;function Zv(){var e=C.useContext(Ma);if(!e)throw vs(18);return e}function QL(e){var t=dr.useContext(Ma),n=C.useMemo(function(){return(function(i,o){if(!i)throw vs(14);if(uo(i)){var l=i(o);return l}if(Array.isArray(i)||typeof i!="object")throw vs(8);return o?Vt(Vt({},o),i):i})(e.theme,t)},[e.theme,t]);return e.children?dr.createElement(Ma.Provider,{value:n},e.children):null}var Lg={};function KL(e,t,n){var i=Kv(e),o=e,l=!Mg(e),u=t.attrs,f=u===void 0?Uh:u,p=t.componentId,h=p===void 0?(function(I,N){var A=typeof I!="string"?"sc":H1(I);Lg[A]=(Lg[A]||0)+1;var L="".concat(A,"-").concat(Qv($h+A+Lg[A]));return N?"".concat(N,"-").concat(L):L})(t.displayName,t.parentComponentId):p,y=t.displayName,_=y===void 0?(function(I){return Mg(I)?"styled.".concat(I):"Styled(".concat(xL(I),")")})(e):y,v=t.displayName&&t.componentId?"".concat(H1(t.displayName),"-").concat(t.componentId):t.componentId||h,b=i&&o.attrs?o.attrs.concat(f).filter(Boolean):f,x=t.shouldForwardProp;if(i&&o.shouldForwardProp){var D=o.shouldForwardProp;if(t.shouldForwardProp){var R=t.shouldForwardProp;x=function(I,N){return D(I,N)&&R(I,N)}}else x=D}var k=new YL(n,v,i?o.componentStyle:void 0);function M(I,N){return(function(A,L,U){var H=A.attrs,F=A.componentStyle,z=A.defaultProps,G=A.foldedComponentIds,V=A.styledComponentId,te=A.target,ue=dr.useContext(Ma),P=zy(),X=A.shouldForwardProp||P.shouldForwardProp,ne=HT(L,ue,z)||Oa,ae=(function(me,pe,Ae){for(var be,De=Vt(Vt({},pe),{className:void 0,theme:Ae}),$e=0;$e<me.length;$e+=1){var vt=uo(be=me[$e])?be(De):be;for(var mt in vt)De[mt]=mt==="className"?so(De[mt],vt[mt]):mt==="style"?Vt(Vt({},De[mt]),vt[mt]):vt[mt]}return pe.className&&(De.className=so(De.className,pe.className)),De})(H,L,ne),O=ae.as||te,K={};for(var le in ae)ae[le]===void 0||le[0]==="$"||le==="as"||le==="theme"&&ae.theme===ne||(le==="forwardedAs"?K.as=ae.forwardedAs:X&&!X(le,O)||(K[le]=ae[le]));var ie=(function(me,pe){var Ae=zy(),be=me.generateAndInjectStyles(pe,Ae.styleSheet,Ae.stylis);return be})(F,ae),de=so(G,V);return ie&&(de+=" "+ie),ae.className&&(de+=" "+ae.className),K[Mg(O)&&!FT.has(O)?"class":"className"]=de,U&&(K.ref=U),C.createElement(O,K)})(T,I,N)}M.displayName=_;var T=dr.forwardRef(M);return T.attrs=b,T.componentStyle=k,T.displayName=_,T.shouldForwardProp=x,T.foldedComponentIds=i?so(o.foldedComponentIds,o.styledComponentId):"",T.styledComponentId=v,T.target=i?o.target:e,Object.defineProperty(T,"defaultProps",{get:function(){return this._foldedDefaultProps},set:function(I){this._foldedDefaultProps=i?(function(N){for(var A=[],L=1;L<arguments.length;L++)A[L-1]=arguments[L];for(var U=0,H=A;U<H.length;U++)$y(N,H[U],!0);return N})({},o.defaultProps,I):I}}),Xv(T,function(){return".".concat(T.styledComponentId)}),l&&QT(T,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),T}function K1(e,t){for(var n=[e[0]],i=0,o=t.length;i<o;i+=1)n.push(t[i],e[i+1]);return n}var X1=function(e){return Object.assign(e,{isCss:!0})};function Gt(e){for(var t=[],n=1;n<arguments.length;n++)t[n-1]=arguments[n];if(uo(e)||Fc(e))return X1(ds(K1(Uh,Ia([e],t,!0))));var i=e;return t.length===0&&i.length===1&&typeof i[0]=="string"?ds(i):X1(ds(K1(i,t)))}function By(e,t,n){if(n===void 0&&(n=Oa),!t)throw vs(1,t);var i=function(o){for(var l=[],u=1;u<arguments.length;u++)l[u-1]=arguments[u];return e(t,n,Gt.apply(void 0,Ia([o],l,!1)))};return i.attrs=function(o){return By(e,t,Vt(Vt({},n),{attrs:Array.prototype.concat(n.attrs,o).filter(Boolean)}))},i.withConfig=function(o){return By(e,t,Vt(Vt({},n),o))},i}var rR=function(e){return By(KL,e)},w=rR;FT.forEach(function(e){w[e]=rR(e)});var XL=(function(){function e(t,n){this.rules=t,this.componentId=n,this.isStatic=nR(t),Hf.registerId(this.componentId+1)}return e.prototype.createStyles=function(t,n,i,o){var l=o(zf(ds(this.rules,n,i,o)),""),u=this.componentId+t;i.insertRules(u,u,l)},e.prototype.removeStyles=function(t,n){n.clearRules(this.componentId+t)},e.prototype.renderStyles=function(t,n,i,o){t>2&&Hf.registerId(this.componentId+t),this.removeStyles(t,i),this.createStyles(t,n,i,o)},e})();function ZL(e){for(var t=[],n=1;n<arguments.length;n++)t[n-1]=arguments[n];var i=Gt.apply(void 0,Ia([e],t,!1)),o="sc-global-".concat(Qv(JSON.stringify(i))),l=new XL(i,o),u=function(p){var h=zy(),y=dr.useContext(Ma),_=dr.useRef(h.styleSheet.allocateGSInstance(o)).current;return h.styleSheet.server&&f(_,p,h.styleSheet,y,h.stylis),dr.useLayoutEffect(function(){if(!h.styleSheet.server)return f(_,p,h.styleSheet,y,h.stylis),function(){return l.removeStyles(_,h.styleSheet)}},[_,p,h.styleSheet,y,h.stylis]),null};function f(p,h,y,_,v){if(l.isStatic)l.renderStyles(p,vL,y,v);else{var b=Vt(Vt({},h),{theme:HT(h,_,u.defaultProps)});l.renderStyles(p,b,y,v)}}return dr.memo(u)}function JL(e){for(var t=[],n=1;n<arguments.length;n++)t[n-1]=arguments[n];var i=zf(Gt.apply(void 0,Ia([e],t,!1))),o=Qv(i);return new JT(o,i)}const wa=typeof __SENTRY_DEBUG__>"u"||__SENTRY_DEBUG__,_s=globalThis,Rc="10.11.0";function iR(){return Jv(_s),_s}function Jv(e){const t=e.__SENTRY__=e.__SENTRY__||{};return t.version=t.version||Rc,t[Rc]=t[Rc]||{}}function e_(e,t,n=_s){const i=n.__SENTRY__=n.__SENTRY__||{},o=i[Rc]=i[Rc]||{};return o[e]||(o[e]=t())}const ej="Sentry Logger ",Z1={};function tj(e){if(!("console"in _s))return e();const t=_s.console,n={},i=Object.keys(Z1);i.forEach(o=>{const l=Z1[o];n[o]=t[o],t[o]=l});try{return e()}finally{i.forEach(o=>{t[o]=n[o]})}}function nj(){n_().enabled=!0}function rj(){n_().enabled=!1}function sR(){return n_().enabled}function ij(...e){t_("log",...e)}function sj(...e){t_("warn",...e)}function oj(...e){t_("error",...e)}function t_(e,...t){wa&&sR()&&tj(()=>{_s.console[e](`${ej}[${e}]:`,...t)})}function n_(){return wa?e_("loggerSettings",()=>({enabled:!1})):{enabled:!1}}const Cf={enable:nj,disable:rj,isEnabled:sR,log:ij,warn:sj,error:oj},aj=Object.prototype.toString;function lj(e,t){return aj.call(e)===`[object ${t}]`}function cj(e){return lj(e,"Object")}function uj(e){return!!(e?.then&&typeof e.then=="function")}function dj(e,t=0){return typeof e!="string"||t===0||e.length<=t?e:`${e.slice(0,t)}...`}function fj(e,t,n){try{Object.defineProperty(e,t,{value:n,writable:!0,configurable:!0})}catch{wa&&Cf.log(`Failed to add non-enumerable property "${t}" to object`,e)}}function hj(){const e=_s;return e.crypto||e.msCrypto}function Ac(e=hj()){let t=()=>Math.random()*16;try{if(e?.randomUUID)return e.randomUUID().replace(/-/g,"");e?.getRandomValues&&(t=()=>{const n=new Uint8Array(1);return e.getRandomValues(n),n[0]})}catch{}return("10000000100040008000"+1e11).replace(/[018]/g,n=>(n^(t()&15)>>n/4).toString(16))}const oR=1e3;function aR(){return Date.now()/oR}function pj(){const{performance:e}=_s;if(!e?.now||!e.timeOrigin)return aR;const t=e.timeOrigin;return()=>(t+e.now())/oR}let J1;function mj(){return(J1??(J1=pj()))()}function gj(e,t={}){if(t.user&&(!e.ipAddress&&t.user.ip_address&&(e.ipAddress=t.user.ip_address),!e.did&&!t.did&&(e.did=t.user.id||t.user.email||t.user.username)),e.timestamp=t.timestamp||mj(),t.abnormal_mechanism&&(e.abnormal_mechanism=t.abnormal_mechanism),t.ignoreDuration&&(e.ignoreDuration=t.ignoreDuration),t.sid&&(e.sid=t.sid.length===32?t.sid:Ac()),t.init!==void 0&&(e.init=t.init),!e.did&&t.did&&(e.did=`${t.did}`),typeof t.started=="number"&&(e.started=t.started),e.ignoreDuration)e.duration=void 0;else if(typeof t.duration=="number")e.duration=t.duration;else{const n=e.timestamp-e.started;e.duration=n>=0?n:0}t.release&&(e.release=t.release),t.environment&&(e.environment=t.environment),!e.ipAddress&&t.ipAddress&&(e.ipAddress=t.ipAddress),!e.userAgent&&t.userAgent&&(e.userAgent=t.userAgent),typeof t.errors=="number"&&(e.errors=t.errors),t.status&&(e.status=t.status)}function lR(e,t,n=2){if(!t||typeof t!="object"||n<=0)return t;if(e&&Object.keys(t).length===0)return e;const i={...e};for(const o in t)Object.prototype.hasOwnProperty.call(t,o)&&(i[o]=lR(i[o],t[o],n-1));return i}function ew(){return Ac()}const Hy="_sentrySpan";function tw(e,t){t?fj(e,Hy,t):delete e[Hy]}function nw(e){return e[Hy]}const yj=100;class fo{constructor(){this._notifyingListeners=!1,this._scopeListeners=[],this._eventProcessors=[],this._breadcrumbs=[],this._attachments=[],this._user={},this._tags={},this._extra={},this._contexts={},this._sdkProcessingMetadata={},this._propagationContext={traceId:ew(),sampleRand:Math.random()}}clone(){const t=new fo;return t._breadcrumbs=[...this._breadcrumbs],t._tags={...this._tags},t._extra={...this._extra},t._contexts={...this._contexts},this._contexts.flags&&(t._contexts.flags={values:[...this._contexts.flags.values]}),t._user=this._user,t._level=this._level,t._session=this._session,t._transactionName=this._transactionName,t._fingerprint=this._fingerprint,t._eventProcessors=[...this._eventProcessors],t._attachments=[...this._attachments],t._sdkProcessingMetadata={...this._sdkProcessingMetadata},t._propagationContext={...this._propagationContext},t._client=this._client,t._lastEventId=this._lastEventId,tw(t,nw(this)),t}setClient(t){this._client=t}setLastEventId(t){this._lastEventId=t}getClient(){return this._client}lastEventId(){return this._lastEventId}addScopeListener(t){this._scopeListeners.push(t)}addEventProcessor(t){return this._eventProcessors.push(t),this}setUser(t){return this._user=t||{email:void 0,id:void 0,ip_address:void 0,username:void 0},this._session&&gj(this._session,{user:t}),this._notifyScopeListeners(),this}getUser(){return this._user}setTags(t){return this._tags={...this._tags,...t},this._notifyScopeListeners(),this}setTag(t,n){return this._tags={...this._tags,[t]:n},this._notifyScopeListeners(),this}setExtras(t){return this._extra={...this._extra,...t},this._notifyScopeListeners(),this}setExtra(t,n){return this._extra={...this._extra,[t]:n},this._notifyScopeListeners(),this}setFingerprint(t){return this._fingerprint=t,this._notifyScopeListeners(),this}setLevel(t){return this._level=t,this._notifyScopeListeners(),this}setTransactionName(t){return this._transactionName=t,this._notifyScopeListeners(),this}setContext(t,n){return n===null?delete this._contexts[t]:this._contexts[t]=n,this._notifyScopeListeners(),this}setSession(t){return t?this._session=t:delete this._session,this._notifyScopeListeners(),this}getSession(){return this._session}update(t){if(!t)return this;const n=typeof t=="function"?t(this):t,i=n instanceof fo?n.getScopeData():cj(n)?t:void 0,{tags:o,extra:l,user:u,contexts:f,level:p,fingerprint:h=[],propagationContext:y}=i||{};return this._tags={...this._tags,...o},this._extra={...this._extra,...l},this._contexts={...this._contexts,...f},u&&Object.keys(u).length&&(this._user=u),p&&(this._level=p),h.length&&(this._fingerprint=h),y&&(this._propagationContext=y),this}clear(){return this._breadcrumbs=[],this._tags={},this._extra={},this._user={},this._contexts={},this._level=void 0,this._transactionName=void 0,this._fingerprint=void 0,this._session=void 0,tw(this,void 0),this._attachments=[],this.setPropagationContext({traceId:ew(),sampleRand:Math.random()}),this._notifyScopeListeners(),this}addBreadcrumb(t,n){const i=typeof n=="number"?n:yj;if(i<=0)return this;const o={timestamp:aR(),...t,message:t.message?dj(t.message,2048):t.message};return this._breadcrumbs.push(o),this._breadcrumbs.length>i&&(this._breadcrumbs=this._breadcrumbs.slice(-i),this._client?.recordDroppedEvent("buffer_overflow","log_item")),this._notifyScopeListeners(),this}getLastBreadcrumb(){return this._breadcrumbs[this._breadcrumbs.length-1]}clearBreadcrumbs(){return this._breadcrumbs=[],this._notifyScopeListeners(),this}addAttachment(t){return this._attachments.push(t),this}clearAttachments(){return this._attachments=[],this}getScopeData(){return{breadcrumbs:this._breadcrumbs,attachments:this._attachments,contexts:this._contexts,tags:this._tags,extra:this._extra,user:this._user,level:this._level,fingerprint:this._fingerprint||[],eventProcessors:this._eventProcessors,propagationContext:this._propagationContext,sdkProcessingMetadata:this._sdkProcessingMetadata,transactionName:this._transactionName,span:nw(this)}}setSDKProcessingMetadata(t){return this._sdkProcessingMetadata=lR(this._sdkProcessingMetadata,t,2),this}setPropagationContext(t){return this._propagationContext=t,this}getPropagationContext(){return this._propagationContext}captureException(t,n){const i=n?.event_id||Ac();if(!this._client)return wa&&Cf.warn("No client configured on scope - will not capture exception!"),i;const o=new Error("Sentry syntheticException");return this._client.captureException(t,{originalException:t,syntheticException:o,...n,event_id:i},this),i}captureMessage(t,n,i){const o=i?.event_id||Ac();if(!this._client)return wa&&Cf.warn("No client configured on scope - will not capture message!"),o;const l=new Error(t);return this._client.captureMessage(t,n,{originalException:t,syntheticException:l,...i,event_id:o},this),o}captureEvent(t,n){const i=n?.event_id||Ac();return this._client?(this._client.captureEvent(t,{...n,event_id:i},this),i):(wa&&Cf.warn("No client configured on scope - will not capture event!"),i)}_notifyScopeListeners(){this._notifyingListeners||(this._notifyingListeners=!0,this._scopeListeners.forEach(t=>{t(this)}),this._notifyingListeners=!1)}}function vj(){return e_("defaultCurrentScope",()=>new fo)}function _j(){return e_("defaultIsolationScope",()=>new fo)}class bj{constructor(t,n){let i;t?i=t:i=new fo;let o;n?o=n:o=new fo,this._stack=[{scope:i}],this._isolationScope=o}withScope(t){const n=this._pushScope();let i;try{i=t(n)}catch(o){throw this._popScope(),o}return uj(i)?i.then(o=>(this._popScope(),o),o=>{throw this._popScope(),o}):(this._popScope(),i)}getClient(){return this.getStackTop().client}getScope(){return this.getStackTop().scope}getIsolationScope(){return this._isolationScope}getStackTop(){return this._stack[this._stack.length-1]}_pushScope(){const t=this.getScope().clone();return this._stack.push({client:this.getClient(),scope:t}),t}_popScope(){return this._stack.length<=1?!1:!!this._stack.pop()}}function La(){const e=iR(),t=Jv(e);return t.stack=t.stack||new bj(vj(),_j())}function Sj(e){return La().withScope(e)}function xj(e,t){const n=La();return n.withScope(()=>(n.getStackTop().scope=e,t(e)))}function rw(e){return La().withScope(()=>e(La().getIsolationScope()))}function wj(){return{withIsolationScope:rw,withScope:Sj,withSetScope:xj,withSetIsolationScope:(e,t)=>rw(t),getCurrentScope:()=>La().getScope(),getIsolationScope:()=>La().getIsolationScope()}}function Ej(e){const t=Jv(e);return t.acs?t.acs:wj()}function cR(){const e=iR();return Ej(e).getCurrentScope()}function Mr(e,t){return cR().captureException(e,void 0)}function r_(e,t){const n=typeof t=="string"?t:void 0,i=typeof t!="string"?{captureContext:t}:void 0;return cR().captureMessage(e,n,i)}const Cj=()=>{};var iw={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const uR={NODE_ADMIN:!1,SDK_VERSION:"${JSCORE_VERSION}"};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const he=function(e,t){if(!e)throw Wa(t)},Wa=function(e){return new Error("Firebase Database ("+uR.SDK_VERSION+") INTERNAL ASSERT FAILED: "+e)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const dR=function(e){const t=[];let n=0;for(let i=0;i<e.length;i++){let o=e.charCodeAt(i);o<128?t[n++]=o:o<2048?(t[n++]=o>>6|192,t[n++]=o&63|128):(o&64512)===55296&&i+1<e.length&&(e.charCodeAt(i+1)&64512)===56320?(o=65536+((o&1023)<<10)+(e.charCodeAt(++i)&1023),t[n++]=o>>18|240,t[n++]=o>>12&63|128,t[n++]=o>>6&63|128,t[n++]=o&63|128):(t[n++]=o>>12|224,t[n++]=o>>6&63|128,t[n++]=o&63|128)}return t},Tj=function(e){const t=[];let n=0,i=0;for(;n<e.length;){const o=e[n++];if(o<128)t[i++]=String.fromCharCode(o);else if(o>191&&o<224){const l=e[n++];t[i++]=String.fromCharCode((o&31)<<6|l&63)}else if(o>239&&o<365){const l=e[n++],u=e[n++],f=e[n++],p=((o&7)<<18|(l&63)<<12|(u&63)<<6|f&63)-65536;t[i++]=String.fromCharCode(55296+(p>>10)),t[i++]=String.fromCharCode(56320+(p&1023))}else{const l=e[n++],u=e[n++];t[i++]=String.fromCharCode((o&15)<<12|(l&63)<<6|u&63)}}return t.join("")},i_={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(e,t){if(!Array.isArray(e))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=t?this.byteToCharMapWebSafe_:this.byteToCharMap_,i=[];for(let o=0;o<e.length;o+=3){const l=e[o],u=o+1<e.length,f=u?e[o+1]:0,p=o+2<e.length,h=p?e[o+2]:0,y=l>>2,_=(l&3)<<4|f>>4;let v=(f&15)<<2|h>>6,b=h&63;p||(b=64,u||(v=64)),i.push(n[y],n[_],n[v],n[b])}return i.join("")},encodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?btoa(e):this.encodeByteArray(dR(e),t)},decodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?atob(e):Tj(this.decodeStringToByteArray(e,t))},decodeStringToByteArray(e,t){this.init_();const n=t?this.charToByteMapWebSafe_:this.charToByteMap_,i=[];for(let o=0;o<e.length;){const l=n[e.charAt(o++)],f=o<e.length?n[e.charAt(o)]:0;++o;const h=o<e.length?n[e.charAt(o)]:64;++o;const _=o<e.length?n[e.charAt(o)]:64;if(++o,l==null||f==null||h==null||_==null)throw new Rj;const v=l<<2|f>>4;if(i.push(v),h!==64){const b=f<<4&240|h>>2;if(i.push(b),_!==64){const x=h<<6&192|_;i.push(x)}}}return i},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let e=0;e<this.ENCODED_VALS.length;e++)this.byteToCharMap_[e]=this.ENCODED_VALS.charAt(e),this.charToByteMap_[this.byteToCharMap_[e]]=e,this.byteToCharMapWebSafe_[e]=this.ENCODED_VALS_WEBSAFE.charAt(e),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[e]]=e,e>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(e)]=e,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(e)]=e)}}};class Rj extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const fR=function(e){const t=dR(e);return i_.encodeByteArray(t,!0)},Ff=function(e){return fR(e).replace(/\./g,"")},qf=function(e){try{return i_.decodeString(e,!0)}catch(t){console.error("base64Decode failed: ",t)}return null};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Aj(e){return hR(void 0,e)}function hR(e,t){if(!(t instanceof Object))return t;switch(t.constructor){case Date:const n=t;return new Date(n.getTime());case Object:e===void 0&&(e={});break;case Array:e=[];break;default:return t}for(const n in t)!t.hasOwnProperty(n)||!Ij(n)||(e[n]=hR(e[n],t[n]));return e}function Ij(e){return e!=="__proto__"}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Dj(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const kj=()=>Dj().__FIREBASE_DEFAULTS__,Nj=()=>{if(typeof process>"u"||typeof iw>"u")return;const e=iw.__FIREBASE_DEFAULTS__;if(e)return JSON.parse(e)},Oj=()=>{if(typeof document>"u")return;let e;try{e=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const t=e&&qf(e[1]);return t&&JSON.parse(t)},s_=()=>{try{return Cj()||kj()||Nj()||Oj()}catch(e){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${e}`);return}},pR=e=>s_()?.emulatorHosts?.[e],Mj=e=>{const t=pR(e);if(!t)return;const n=t.lastIndexOf(":");if(n<=0||n+1===t.length)throw new Error(`Invalid host ${t} with no separate hostname and port!`);const i=parseInt(t.substring(n+1),10);return t[0]==="["?[t.substring(1,n-1),i]:[t.substring(0,n),i]},mR=()=>s_()?.config,gR=e=>s_()?.[`_${e}`];/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mu{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((t,n)=>{this.resolve=t,this.reject=n})}wrapCallback(t){return(n,i)=>{n?this.reject(n):this.resolve(i),typeof t=="function"&&(this.promise.catch(()=>{}),t.length===1?t(n):t(n,i))}}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ya(e){try{return(e.startsWith("http://")||e.startsWith("https://")?new URL(e).hostname:e).endsWith(".cloudworkstations.dev")}catch{return!1}}async function yR(e){return(await fetch(e,{credentials:"include"})).ok}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Lj(e,t){if(e.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const n={alg:"none",type:"JWT"},i=t||"demo-project",o=e.iat||0,l=e.sub||e.user_id;if(!l)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const u={iss:`https://securetoken.google.com/${i}`,aud:i,iat:o,exp:o+3600,auth_time:o,sub:l,user_id:l,firebase:{sign_in_provider:"custom",identities:{}},...e};return[Ff(JSON.stringify(n)),Ff(JSON.stringify(u)),""].join(".")}const Ic={};function jj(){const e={prod:[],emulator:[]};for(const t of Object.keys(Ic))Ic[t]?e.emulator.push(t):e.prod.push(t);return e}function Pj(e){let t=document.getElementById(e),n=!1;return t||(t=document.createElement("div"),t.setAttribute("id",e),n=!0),{created:n,element:t}}let sw=!1;function vR(e,t){if(typeof window>"u"||typeof document>"u"||!Ya(window.location.host)||Ic[e]===t||Ic[e]||sw)return;Ic[e]=t;function n(v){return`__firebase__banner__${v}`}const i="__firebase__banner",l=jj().prod.length>0;function u(){const v=document.getElementById(i);v&&v.remove()}function f(v){v.style.display="flex",v.style.background="#7faaf0",v.style.position="fixed",v.style.bottom="5px",v.style.left="5px",v.style.padding=".5em",v.style.borderRadius="5px",v.style.alignItems="center"}function p(v,b){v.setAttribute("width","24"),v.setAttribute("id",b),v.setAttribute("height","24"),v.setAttribute("viewBox","0 0 24 24"),v.setAttribute("fill","none"),v.style.marginLeft="-6px"}function h(){const v=document.createElement("span");return v.style.cursor="pointer",v.style.marginLeft="16px",v.style.fontSize="24px",v.innerHTML=" &times;",v.onclick=()=>{sw=!0,u()},v}function y(v,b){v.setAttribute("id",b),v.innerText="Learn more",v.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",v.setAttribute("target","__blank"),v.style.paddingLeft="5px",v.style.textDecoration="underline"}function _(){const v=Pj(i),b=n("text"),x=document.getElementById(b)||document.createElement("span"),D=n("learnmore"),R=document.getElementById(D)||document.createElement("a"),k=n("preprendIcon"),M=document.getElementById(k)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(v.created){const T=v.element;f(T),y(R,D);const I=h();p(M,k),T.append(M,x,R,I),document.body.appendChild(T)}l?(x.innerText="Preview backend disconnected.",M.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(M.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,x.innerText="Preview backend running in this workspace."),x.setAttribute("id",b)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",_):_()}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hn(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function o_(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(hn())}function $j(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Uj(){const e=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof e=="object"&&e.id!==void 0}function _R(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function zj(){const e=hn();return e.indexOf("MSIE ")>=0||e.indexOf("Trident/")>=0}function Bj(){return uR.NODE_ADMIN===!0}function bR(){try{return typeof indexedDB=="object"}catch{return!1}}function SR(){return new Promise((e,t)=>{try{let n=!0;const i="validate-browser-context-for-indexeddb-analytics-module",o=self.indexedDB.open(i);o.onsuccess=()=>{o.result.close(),n||self.indexedDB.deleteDatabase(i),e(!0)},o.onupgradeneeded=()=>{n=!1},o.onerror=()=>{t(o.error?.message||"")}}catch(n){t(n)}})}function Hj(){return!(typeof navigator>"u"||!navigator.cookieEnabled)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fj="FirebaseError";class wi extends Error{constructor(t,n,i){super(n),this.code=t,this.customData=i,this.name=Fj,Object.setPrototypeOf(this,wi.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Co.prototype.create)}}class Co{constructor(t,n,i){this.service=t,this.serviceName=n,this.errors=i}create(t,...n){const i=n[0]||{},o=`${this.service}/${t}`,l=this.errors[t],u=l?qj(l,i):"Error",f=`${this.serviceName}: ${u} (${o}).`;return new wi(o,f,i)}}function qj(e,t){return e.replace(Vj,(n,i)=>{const o=t[i];return o!=null?String(o):`<${i}?>`})}const Vj=/\{\$([^}]+)}/g;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qc(e){return JSON.parse(e)}function $t(e){return JSON.stringify(e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const xR=function(e){let t={},n={},i={},o="";try{const l=e.split(".");t=qc(qf(l[0])||""),n=qc(qf(l[1])||""),o=l[2],i=n.d||{},delete n.d}catch{}return{header:t,claims:n,data:i,signature:o}},Gj=function(e){const t=xR(e),n=t.claims;return!!n&&typeof n=="object"&&n.hasOwnProperty("iat")},Wj=function(e){const t=xR(e).claims;return typeof t=="object"&&t.admin===!0};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $r(e,t){return Object.prototype.hasOwnProperty.call(e,t)}function ja(e,t){if(Object.prototype.hasOwnProperty.call(e,t))return e[t]}function Fy(e){for(const t in e)if(Object.prototype.hasOwnProperty.call(e,t))return!1;return!0}function Vf(e,t,n){const i={};for(const o in e)Object.prototype.hasOwnProperty.call(e,o)&&(i[o]=t.call(n,e[o],o,e));return i}function ho(e,t){if(e===t)return!0;const n=Object.keys(e),i=Object.keys(t);for(const o of n){if(!i.includes(o))return!1;const l=e[o],u=t[o];if(ow(l)&&ow(u)){if(!ho(l,u))return!1}else if(l!==u)return!1}for(const o of i)if(!n.includes(o))return!1;return!0}function ow(e){return e!==null&&typeof e=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Qa(e){const t=[];for(const[n,i]of Object.entries(e))Array.isArray(i)?i.forEach(o=>{t.push(encodeURIComponent(n)+"="+encodeURIComponent(o))}):t.push(encodeURIComponent(n)+"="+encodeURIComponent(i));return t.length?"&"+t.join("&"):""}function Sc(e){const t={};return e.replace(/^\?/,"").split("&").forEach(i=>{if(i){const[o,l]=i.split("=");t[decodeURIComponent(o)]=decodeURIComponent(l)}}),t}function xc(e){const t=e.indexOf("?");if(!t)return"";const n=e.indexOf("#",t);return e.substring(t,n>0?n:void 0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yj{constructor(){this.chain_=[],this.buf_=[],this.W_=[],this.pad_=[],this.inbuf_=0,this.total_=0,this.blockSize=512/8,this.pad_[0]=128;for(let t=1;t<this.blockSize;++t)this.pad_[t]=0;this.reset()}reset(){this.chain_[0]=1732584193,this.chain_[1]=4023233417,this.chain_[2]=2562383102,this.chain_[3]=271733878,this.chain_[4]=3285377520,this.inbuf_=0,this.total_=0}compress_(t,n){n||(n=0);const i=this.W_;if(typeof t=="string")for(let _=0;_<16;_++)i[_]=t.charCodeAt(n)<<24|t.charCodeAt(n+1)<<16|t.charCodeAt(n+2)<<8|t.charCodeAt(n+3),n+=4;else for(let _=0;_<16;_++)i[_]=t[n]<<24|t[n+1]<<16|t[n+2]<<8|t[n+3],n+=4;for(let _=16;_<80;_++){const v=i[_-3]^i[_-8]^i[_-14]^i[_-16];i[_]=(v<<1|v>>>31)&4294967295}let o=this.chain_[0],l=this.chain_[1],u=this.chain_[2],f=this.chain_[3],p=this.chain_[4],h,y;for(let _=0;_<80;_++){_<40?_<20?(h=f^l&(u^f),y=1518500249):(h=l^u^f,y=1859775393):_<60?(h=l&u|f&(l|u),y=2400959708):(h=l^u^f,y=3395469782);const v=(o<<5|o>>>27)+h+p+y+i[_]&4294967295;p=f,f=u,u=(l<<30|l>>>2)&4294967295,l=o,o=v}this.chain_[0]=this.chain_[0]+o&4294967295,this.chain_[1]=this.chain_[1]+l&4294967295,this.chain_[2]=this.chain_[2]+u&4294967295,this.chain_[3]=this.chain_[3]+f&4294967295,this.chain_[4]=this.chain_[4]+p&4294967295}update(t,n){if(t==null)return;n===void 0&&(n=t.length);const i=n-this.blockSize;let o=0;const l=this.buf_;let u=this.inbuf_;for(;o<n;){if(u===0)for(;o<=i;)this.compress_(t,o),o+=this.blockSize;if(typeof t=="string"){for(;o<n;)if(l[u]=t.charCodeAt(o),++u,++o,u===this.blockSize){this.compress_(l),u=0;break}}else for(;o<n;)if(l[u]=t[o],++u,++o,u===this.blockSize){this.compress_(l),u=0;break}}this.inbuf_=u,this.total_+=n}digest(){const t=[];let n=this.total_*8;this.inbuf_<56?this.update(this.pad_,56-this.inbuf_):this.update(this.pad_,this.blockSize-(this.inbuf_-56));for(let o=this.blockSize-1;o>=56;o--)this.buf_[o]=n&255,n/=256;this.compress_(this.buf_);let i=0;for(let o=0;o<5;o++)for(let l=24;l>=0;l-=8)t[i]=this.chain_[o]>>l&255,++i;return t}}function Qj(e,t){const n=new Kj(e,t);return n.subscribe.bind(n)}class Kj{constructor(t,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{t(this)}).catch(i=>{this.error(i)})}next(t){this.forEachObserver(n=>{n.next(t)})}error(t){this.forEachObserver(n=>{n.error(t)}),this.close(t)}complete(){this.forEachObserver(t=>{t.complete()}),this.close()}subscribe(t,n,i){let o;if(t===void 0&&n===void 0&&i===void 0)throw new Error("Missing Observer.");Xj(t,["next","error","complete"])?o=t:o={next:t,error:n,complete:i},o.next===void 0&&(o.next=jg),o.error===void 0&&(o.error=jg),o.complete===void 0&&(o.complete=jg);const l=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?o.error(this.finalError):o.complete()}catch{}}),this.observers.push(o),l}unsubscribeOne(t){this.observers===void 0||this.observers[t]===void 0||(delete this.observers[t],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(t){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,t)}sendOne(t,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[t]!==void 0)try{n(this.observers[t])}catch(i){typeof console<"u"&&console.error&&console.error(i)}})}close(t){this.finalized||(this.finalized=!0,t!==void 0&&(this.finalError=t),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function Xj(e,t){if(typeof e!="object"||e===null)return!1;for(const n of t)if(n in e&&typeof e[n]=="function")return!0;return!1}function jg(){}function zh(e,t){return`${e} failed: ${t} argument `}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Zj=function(e){const t=[];let n=0;for(let i=0;i<e.length;i++){let o=e.charCodeAt(i);if(o>=55296&&o<=56319){const l=o-55296;i++,he(i<e.length,"Surrogate pair missing trail surrogate.");const u=e.charCodeAt(i)-56320;o=65536+(l<<10)+u}o<128?t[n++]=o:o<2048?(t[n++]=o>>6|192,t[n++]=o&63|128):o<65536?(t[n++]=o>>12|224,t[n++]=o>>6&63|128,t[n++]=o&63|128):(t[n++]=o>>18|240,t[n++]=o>>12&63|128,t[n++]=o>>6&63|128,t[n++]=o&63|128)}return t},Bh=function(e){let t=0;for(let n=0;n<e.length;n++){const i=e.charCodeAt(n);i<128?t++:i<2048?t+=2:i>=55296&&i<=56319?(t+=4,n++):t+=3}return t};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Wt(e){return e&&e._delegate?e._delegate:e}class _r{constructor(t,n,i){this.name=t,this.instanceFactory=n,this.type=i,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(t){return this.instantiationMode=t,this}setMultipleInstances(t){return this.multipleInstances=t,this}setServiceProps(t){return this.serviceProps=t,this}setInstanceCreatedCallback(t){return this.onInstanceCreated=t,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const to="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Jj{constructor(t,n){this.name=t,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(t){const n=this.normalizeInstanceIdentifier(t);if(!this.instancesDeferred.has(n)){const i=new mu;if(this.instancesDeferred.set(n,i),this.isInitialized(n)||this.shouldAutoInitialize())try{const o=this.getOrInitializeService({instanceIdentifier:n});o&&i.resolve(o)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(t){const n=this.normalizeInstanceIdentifier(t?.identifier),i=t?.optional??!1;if(this.isInitialized(n)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:n})}catch(o){if(i)return null;throw o}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(t){if(t.name!==this.name)throw Error(`Mismatching Component ${t.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=t,!!this.shouldAutoInitialize()){if(t4(t))try{this.getOrInitializeService({instanceIdentifier:to})}catch{}for(const[n,i]of this.instancesDeferred.entries()){const o=this.normalizeInstanceIdentifier(n);try{const l=this.getOrInitializeService({instanceIdentifier:o});i.resolve(l)}catch{}}}}clearInstance(t=to){this.instancesDeferred.delete(t),this.instancesOptions.delete(t),this.instances.delete(t)}async delete(){const t=Array.from(this.instances.values());await Promise.all([...t.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...t.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(t=to){return this.instances.has(t)}getOptions(t=to){return this.instancesOptions.get(t)||{}}initialize(t={}){const{options:n={}}=t,i=this.normalizeInstanceIdentifier(t.instanceIdentifier);if(this.isInitialized(i))throw Error(`${this.name}(${i}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const o=this.getOrInitializeService({instanceIdentifier:i,options:n});for(const[l,u]of this.instancesDeferred.entries()){const f=this.normalizeInstanceIdentifier(l);i===f&&u.resolve(o)}return o}onInit(t,n){const i=this.normalizeInstanceIdentifier(n),o=this.onInitCallbacks.get(i)??new Set;o.add(t),this.onInitCallbacks.set(i,o);const l=this.instances.get(i);return l&&t(l,i),()=>{o.delete(t)}}invokeOnInitCallbacks(t,n){const i=this.onInitCallbacks.get(n);if(i)for(const o of i)try{o(t,n)}catch{}}getOrInitializeService({instanceIdentifier:t,options:n={}}){let i=this.instances.get(t);if(!i&&this.component&&(i=this.component.instanceFactory(this.container,{instanceIdentifier:e4(t),options:n}),this.instances.set(t,i),this.instancesOptions.set(t,n),this.invokeOnInitCallbacks(i,t),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,t,i)}catch{}return i||null}normalizeInstanceIdentifier(t=to){return this.component?this.component.multipleInstances?t:to:t}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function e4(e){return e===to?void 0:e}function t4(e){return e.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class n4{constructor(t){this.name=t,this.providers=new Map}addComponent(t){const n=this.getProvider(t.name);if(n.isComponentSet())throw new Error(`Component ${t.name} has already been registered with ${this.name}`);n.setComponent(t)}addOrOverwriteComponent(t){this.getProvider(t.name).isComponentSet()&&this.providers.delete(t.name),this.addComponent(t)}getProvider(t){if(this.providers.has(t))return this.providers.get(t);const n=new Jj(t,this);return this.providers.set(t,n),n}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var lt;(function(e){e[e.DEBUG=0]="DEBUG",e[e.VERBOSE=1]="VERBOSE",e[e.INFO=2]="INFO",e[e.WARN=3]="WARN",e[e.ERROR=4]="ERROR",e[e.SILENT=5]="SILENT"})(lt||(lt={}));const r4={debug:lt.DEBUG,verbose:lt.VERBOSE,info:lt.INFO,warn:lt.WARN,error:lt.ERROR,silent:lt.SILENT},i4=lt.INFO,s4={[lt.DEBUG]:"log",[lt.VERBOSE]:"log",[lt.INFO]:"info",[lt.WARN]:"warn",[lt.ERROR]:"error"},o4=(e,t,...n)=>{if(t<e.logLevel)return;const i=new Date().toISOString(),o=s4[t];if(o)console[o](`[${i}]  ${e.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${t})`)};class a_{constructor(t){this.name=t,this._logLevel=i4,this._logHandler=o4,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(t){if(!(t in lt))throw new TypeError(`Invalid value "${t}" assigned to \`logLevel\``);this._logLevel=t}setLogLevel(t){this._logLevel=typeof t=="string"?r4[t]:t}get logHandler(){return this._logHandler}set logHandler(t){if(typeof t!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=t}get userLogHandler(){return this._userLogHandler}set userLogHandler(t){this._userLogHandler=t}debug(...t){this._userLogHandler&&this._userLogHandler(this,lt.DEBUG,...t),this._logHandler(this,lt.DEBUG,...t)}log(...t){this._userLogHandler&&this._userLogHandler(this,lt.VERBOSE,...t),this._logHandler(this,lt.VERBOSE,...t)}info(...t){this._userLogHandler&&this._userLogHandler(this,lt.INFO,...t),this._logHandler(this,lt.INFO,...t)}warn(...t){this._userLogHandler&&this._userLogHandler(this,lt.WARN,...t),this._logHandler(this,lt.WARN,...t)}error(...t){this._userLogHandler&&this._userLogHandler(this,lt.ERROR,...t),this._logHandler(this,lt.ERROR,...t)}}const a4=(e,t)=>t.some(n=>e instanceof n);let aw,lw;function l4(){return aw||(aw=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function c4(){return lw||(lw=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const wR=new WeakMap,qy=new WeakMap,ER=new WeakMap,Pg=new WeakMap,l_=new WeakMap;function u4(e){const t=new Promise((n,i)=>{const o=()=>{e.removeEventListener("success",l),e.removeEventListener("error",u)},l=()=>{n(mi(e.result)),o()},u=()=>{i(e.error),o()};e.addEventListener("success",l),e.addEventListener("error",u)});return t.then(n=>{n instanceof IDBCursor&&wR.set(n,e)}).catch(()=>{}),l_.set(t,e),t}function d4(e){if(qy.has(e))return;const t=new Promise((n,i)=>{const o=()=>{e.removeEventListener("complete",l),e.removeEventListener("error",u),e.removeEventListener("abort",u)},l=()=>{n(),o()},u=()=>{i(e.error||new DOMException("AbortError","AbortError")),o()};e.addEventListener("complete",l),e.addEventListener("error",u),e.addEventListener("abort",u)});qy.set(e,t)}let Vy={get(e,t,n){if(e instanceof IDBTransaction){if(t==="done")return qy.get(e);if(t==="objectStoreNames")return e.objectStoreNames||ER.get(e);if(t==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return mi(e[t])},set(e,t,n){return e[t]=n,!0},has(e,t){return e instanceof IDBTransaction&&(t==="done"||t==="store")?!0:t in e}};function f4(e){Vy=e(Vy)}function h4(e){return e===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(t,...n){const i=e.call($g(this),t,...n);return ER.set(i,t.sort?t.sort():[t]),mi(i)}:c4().includes(e)?function(...t){return e.apply($g(this),t),mi(wR.get(this))}:function(...t){return mi(e.apply($g(this),t))}}function p4(e){return typeof e=="function"?h4(e):(e instanceof IDBTransaction&&d4(e),a4(e,l4())?new Proxy(e,Vy):e)}function mi(e){if(e instanceof IDBRequest)return u4(e);if(Pg.has(e))return Pg.get(e);const t=p4(e);return t!==e&&(Pg.set(e,t),l_.set(t,e)),t}const $g=e=>l_.get(e);function Hh(e,t,{blocked:n,upgrade:i,blocking:o,terminated:l}={}){const u=indexedDB.open(e,t),f=mi(u);return i&&u.addEventListener("upgradeneeded",p=>{i(mi(u.result),p.oldVersion,p.newVersion,mi(u.transaction),p)}),n&&u.addEventListener("blocked",p=>n(p.oldVersion,p.newVersion,p)),f.then(p=>{l&&p.addEventListener("close",()=>l()),o&&p.addEventListener("versionchange",h=>o(h.oldVersion,h.newVersion,h))}).catch(()=>{}),f}function Ug(e,{blocked:t}={}){const n=indexedDB.deleteDatabase(e);return t&&n.addEventListener("blocked",i=>t(i.oldVersion,i)),mi(n).then(()=>{})}const m4=["get","getKey","getAll","getAllKeys","count"],g4=["put","add","delete","clear"],zg=new Map;function cw(e,t){if(!(e instanceof IDBDatabase&&!(t in e)&&typeof t=="string"))return;if(zg.get(t))return zg.get(t);const n=t.replace(/FromIndex$/,""),i=t!==n,o=g4.includes(n);if(!(n in(i?IDBIndex:IDBObjectStore).prototype)||!(o||m4.includes(n)))return;const l=async function(u,...f){const p=this.transaction(u,o?"readwrite":"readonly");let h=p.store;return i&&(h=h.index(f.shift())),(await Promise.all([h[n](...f),o&&p.done]))[0]};return zg.set(t,l),l}f4(e=>({...e,get:(t,n,i)=>cw(t,n)||e.get(t,n,i),has:(t,n)=>!!cw(t,n)||e.has(t,n)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class y4{constructor(t){this.container=t}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(v4(n)){const i=n.getImmediate();return`${i.library}/${i.version}`}else return null}).filter(n=>n).join(" ")}}function v4(e){return e.getComponent()?.type==="VERSION"}const Gy="@firebase/app",uw="0.14.2";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vi=new a_("@firebase/app"),_4="@firebase/app-compat",b4="@firebase/analytics-compat",S4="@firebase/analytics",x4="@firebase/app-check-compat",w4="@firebase/app-check",E4="@firebase/auth",C4="@firebase/auth-compat",T4="@firebase/database",R4="@firebase/data-connect",A4="@firebase/database-compat",I4="@firebase/functions",D4="@firebase/functions-compat",k4="@firebase/installations",N4="@firebase/installations-compat",O4="@firebase/messaging",M4="@firebase/messaging-compat",L4="@firebase/performance",j4="@firebase/performance-compat",P4="@firebase/remote-config",$4="@firebase/remote-config-compat",U4="@firebase/storage",z4="@firebase/storage-compat",B4="@firebase/firestore",H4="@firebase/ai",F4="@firebase/firestore-compat",q4="firebase",V4="12.2.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Wy="[DEFAULT]",G4={[Gy]:"fire-core",[_4]:"fire-core-compat",[S4]:"fire-analytics",[b4]:"fire-analytics-compat",[w4]:"fire-app-check",[x4]:"fire-app-check-compat",[E4]:"fire-auth",[C4]:"fire-auth-compat",[T4]:"fire-rtdb",[R4]:"fire-data-connect",[A4]:"fire-rtdb-compat",[I4]:"fire-fn",[D4]:"fire-fn-compat",[k4]:"fire-iid",[N4]:"fire-iid-compat",[O4]:"fire-fcm",[M4]:"fire-fcm-compat",[L4]:"fire-perf",[j4]:"fire-perf-compat",[P4]:"fire-rc",[$4]:"fire-rc-compat",[U4]:"fire-gcs",[z4]:"fire-gcs-compat",[B4]:"fire-fst",[F4]:"fire-fst-compat",[H4]:"fire-vertex","fire-js":"fire-js",[q4]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Gf=new Map,W4=new Map,Yy=new Map;function dw(e,t){try{e.container.addComponent(t)}catch(n){vi.debug(`Component ${t.name} failed to register with FirebaseApp ${e.name}`,n)}}function Lr(e){const t=e.name;if(Yy.has(t))return vi.debug(`There were multiple attempts to register component ${t}.`),!1;Yy.set(t,e);for(const n of Gf.values())dw(n,e);for(const n of W4.values())dw(n,e);return!0}function Ka(e,t){const n=e.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),e.container.getProvider(t)}function On(e){return e==null?!1:e.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Y4={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},fs=new Co("app","Firebase",Y4);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Q4{constructor(t,n,i){this._isDeleted=!1,this._options={...t},this._config={...n},this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=i,this.container.addComponent(new _r("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(t){this.checkDestroyed(),this._automaticDataCollectionEnabled=t}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(t){this._isDeleted=t}checkDestroyed(){if(this.isDeleted)throw fs.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Xa=V4;function CR(e,t={}){let n=e;typeof t!="object"&&(t={name:t});const i={name:Wy,automaticDataCollectionEnabled:!0,...t},o=i.name;if(typeof o!="string"||!o)throw fs.create("bad-app-name",{appName:String(o)});if(n||(n=mR()),!n)throw fs.create("no-options");const l=Gf.get(o);if(l){if(ho(n,l.options)&&ho(i,l.config))return l;throw fs.create("duplicate-app",{appName:o})}const u=new n4(o);for(const p of Yy.values())u.addComponent(p);const f=new Q4(n,i,u);return Gf.set(o,f),f}function c_(e=Wy){const t=Gf.get(e);if(!t&&e===Wy&&mR())return CR();if(!t)throw fs.create("no-app",{appName:e});return t}function Zn(e,t,n){let i=G4[e]??e;n&&(i+=`-${n}`);const o=i.match(/\s|\//),l=t.match(/\s|\//);if(o||l){const u=[`Unable to register library "${i}" with version "${t}":`];o&&u.push(`library name "${i}" contains illegal characters (whitespace or "/")`),o&&l&&u.push("and"),l&&u.push(`version name "${t}" contains illegal characters (whitespace or "/")`),vi.warn(u.join(" "));return}Lr(new _r(`${i}-version`,()=>({library:i,version:t}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const K4="firebase-heartbeat-database",X4=1,Vc="firebase-heartbeat-store";let Bg=null;function TR(){return Bg||(Bg=Hh(K4,X4,{upgrade:(e,t)=>{switch(t){case 0:try{e.createObjectStore(Vc)}catch(n){console.warn(n)}}}}).catch(e=>{throw fs.create("idb-open",{originalErrorMessage:e.message})})),Bg}async function Z4(e){try{const n=(await TR()).transaction(Vc),i=await n.objectStore(Vc).get(RR(e));return await n.done,i}catch(t){if(t instanceof wi)vi.warn(t.message);else{const n=fs.create("idb-get",{originalErrorMessage:t?.message});vi.warn(n.message)}}}async function fw(e,t){try{const i=(await TR()).transaction(Vc,"readwrite");await i.objectStore(Vc).put(t,RR(e)),await i.done}catch(n){if(n instanceof wi)vi.warn(n.message);else{const i=fs.create("idb-set",{originalErrorMessage:n?.message});vi.warn(i.message)}}}function RR(e){return`${e.name}!${e.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const J4=1024,eP=30;class tP{constructor(t){this.container=t,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new rP(n),this._heartbeatsCachePromise=this._storage.read().then(i=>(this._heartbeatsCache=i,i))}async triggerHeartbeat(){try{const n=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=hw();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(o=>o.date===i))return;if(this._heartbeatsCache.heartbeats.push({date:i,agent:n}),this._heartbeatsCache.heartbeats.length>eP){const o=iP(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(t){vi.warn(t)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";const t=hw(),{heartbeatsToSend:n,unsentEntries:i}=nP(this._heartbeatsCache.heartbeats),o=Ff(JSON.stringify({version:2,heartbeats:n}));return this._heartbeatsCache.lastSentHeartbeatDate=t,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),o}catch(t){return vi.warn(t),""}}}function hw(){return new Date().toISOString().substring(0,10)}function nP(e,t=J4){const n=[];let i=e.slice();for(const o of e){const l=n.find(u=>u.agent===o.agent);if(l){if(l.dates.push(o.date),pw(n)>t){l.dates.pop();break}}else if(n.push({agent:o.agent,dates:[o.date]}),pw(n)>t){n.pop();break}i=i.slice(1)}return{heartbeatsToSend:n,unsentEntries:i}}class rP{constructor(t){this.app=t,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return bR()?SR().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await Z4(this.app);return n?.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(t){if(await this._canUseIndexedDBPromise){const i=await this.read();return fw(this.app,{lastSentHeartbeatDate:t.lastSentHeartbeatDate??i.lastSentHeartbeatDate,heartbeats:t.heartbeats})}else return}async add(t){if(await this._canUseIndexedDBPromise){const i=await this.read();return fw(this.app,{lastSentHeartbeatDate:t.lastSentHeartbeatDate??i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...t.heartbeats]})}else return}}function pw(e){return Ff(JSON.stringify({version:2,heartbeats:e})).length}function iP(e){if(e.length===0)return-1;let t=0,n=e[0].date;for(let i=1;i<e.length;i++)e[i].date<n&&(n=e[i].date,t=i);return t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function sP(e){Lr(new _r("platform-logger",t=>new y4(t),"PRIVATE")),Lr(new _r("heartbeat",t=>new tP(t),"PRIVATE")),Zn(Gy,uw,e),Zn(Gy,uw,"esm2020"),Zn("fire-js","")}sP("");const AR="@firebase/installations",u_="0.6.19";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const IR=1e4,DR=`w:${u_}`,kR="FIS_v2",oP="https://firebaseinstallations.googleapis.com/v1",aP=3600*1e3,lP="installations",cP="Installations";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const uP={"missing-app-config-values":'Missing App configuration value: "{$valueName}"',"not-registered":"Firebase Installation is not registered.","installation-not-found":"Firebase Installation not found.","request-failed":'{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',"app-offline":"Could not process request. Application offline.","delete-pending-registration":"Can't delete installation while there is a pending registration request."},po=new Co(lP,cP,uP);function NR(e){return e instanceof wi&&e.code.includes("request-failed")}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function OR({projectId:e}){return`${oP}/projects/${e}/installations`}function MR(e){return{token:e.token,requestStatus:2,expiresIn:fP(e.expiresIn),creationTime:Date.now()}}async function LR(e,t){const i=(await t.json()).error;return po.create("request-failed",{requestName:e,serverCode:i.code,serverMessage:i.message,serverStatus:i.status})}function jR({apiKey:e}){return new Headers({"Content-Type":"application/json",Accept:"application/json","x-goog-api-key":e})}function dP(e,{refreshToken:t}){const n=jR(e);return n.append("Authorization",hP(t)),n}async function PR(e){const t=await e();return t.status>=500&&t.status<600?e():t}function fP(e){return Number(e.replace("s","000"))}function hP(e){return`${kR} ${e}`}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function pP({appConfig:e,heartbeatServiceProvider:t},{fid:n}){const i=OR(e),o=jR(e),l=t.getImmediate({optional:!0});if(l){const h=await l.getHeartbeatsHeader();h&&o.append("x-firebase-client",h)}const u={fid:n,authVersion:kR,appId:e.appId,sdkVersion:DR},f={method:"POST",headers:o,body:JSON.stringify(u)},p=await PR(()=>fetch(i,f));if(p.ok){const h=await p.json();return{fid:h.fid||n,registrationStatus:2,refreshToken:h.refreshToken,authToken:MR(h.authToken)}}else throw await LR("Create Installation",p)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $R(e){return new Promise(t=>{setTimeout(t,e)})}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mP(e){return btoa(String.fromCharCode(...e)).replace(/\+/g,"-").replace(/\//g,"_")}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gP=/^[cdef][\w-]{21}$/,Qy="";function yP(){try{const e=new Uint8Array(17);(self.crypto||self.msCrypto).getRandomValues(e),e[0]=112+e[0]%16;const n=vP(e);return gP.test(n)?n:Qy}catch{return Qy}}function vP(e){return mP(e).substr(0,22)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Fh(e){return`${e.appName}!${e.appId}`}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const UR=new Map;function zR(e,t){const n=Fh(e);BR(n,t),_P(n,t)}function BR(e,t){const n=UR.get(e);if(n)for(const i of n)i(t)}function _P(e,t){const n=bP();n&&n.postMessage({key:e,fid:t}),SP()}let oo=null;function bP(){return!oo&&"BroadcastChannel"in self&&(oo=new BroadcastChannel("[Firebase] FID Change"),oo.onmessage=e=>{BR(e.data.key,e.data.fid)}),oo}function SP(){UR.size===0&&oo&&(oo.close(),oo=null)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const xP="firebase-installations-database",wP=1,mo="firebase-installations-store";let Hg=null;function d_(){return Hg||(Hg=Hh(xP,wP,{upgrade:(e,t)=>{switch(t){case 0:e.createObjectStore(mo)}}})),Hg}async function Wf(e,t){const n=Fh(e),o=(await d_()).transaction(mo,"readwrite"),l=o.objectStore(mo),u=await l.get(n);return await l.put(t,n),await o.done,(!u||u.fid!==t.fid)&&zR(e,t.fid),t}async function HR(e){const t=Fh(e),i=(await d_()).transaction(mo,"readwrite");await i.objectStore(mo).delete(t),await i.done}async function qh(e,t){const n=Fh(e),o=(await d_()).transaction(mo,"readwrite"),l=o.objectStore(mo),u=await l.get(n),f=t(u);return f===void 0?await l.delete(n):await l.put(f,n),await o.done,f&&(!u||u.fid!==f.fid)&&zR(e,f.fid),f}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function f_(e){let t;const n=await qh(e.appConfig,i=>{const o=EP(i),l=CP(e,o);return t=l.registrationPromise,l.installationEntry});return n.fid===Qy?{installationEntry:await t}:{installationEntry:n,registrationPromise:t}}function EP(e){const t=e||{fid:yP(),registrationStatus:0};return FR(t)}function CP(e,t){if(t.registrationStatus===0){if(!navigator.onLine){const o=Promise.reject(po.create("app-offline"));return{installationEntry:t,registrationPromise:o}}const n={fid:t.fid,registrationStatus:1,registrationTime:Date.now()},i=TP(e,n);return{installationEntry:n,registrationPromise:i}}else return t.registrationStatus===1?{installationEntry:t,registrationPromise:RP(e)}:{installationEntry:t}}async function TP(e,t){try{const n=await pP(e,t);return Wf(e.appConfig,n)}catch(n){throw NR(n)&&n.customData.serverCode===409?await HR(e.appConfig):await Wf(e.appConfig,{fid:t.fid,registrationStatus:0}),n}}async function RP(e){let t=await mw(e.appConfig);for(;t.registrationStatus===1;)await $R(100),t=await mw(e.appConfig);if(t.registrationStatus===0){const{installationEntry:n,registrationPromise:i}=await f_(e);return i||n}return t}function mw(e){return qh(e,t=>{if(!t)throw po.create("installation-not-found");return FR(t)})}function FR(e){return AP(e)?{fid:e.fid,registrationStatus:0}:e}function AP(e){return e.registrationStatus===1&&e.registrationTime+IR<Date.now()}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function IP({appConfig:e,heartbeatServiceProvider:t},n){const i=DP(e,n),o=dP(e,n),l=t.getImmediate({optional:!0});if(l){const h=await l.getHeartbeatsHeader();h&&o.append("x-firebase-client",h)}const u={installation:{sdkVersion:DR,appId:e.appId}},f={method:"POST",headers:o,body:JSON.stringify(u)},p=await PR(()=>fetch(i,f));if(p.ok){const h=await p.json();return MR(h)}else throw await LR("Generate Auth Token",p)}function DP(e,{fid:t}){return`${OR(e)}/${t}/authTokens:generate`}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function h_(e,t=!1){let n;const i=await qh(e.appConfig,l=>{if(!qR(l))throw po.create("not-registered");const u=l.authToken;if(!t&&OP(u))return l;if(u.requestStatus===1)return n=kP(e,t),l;{if(!navigator.onLine)throw po.create("app-offline");const f=LP(l);return n=NP(e,f),f}});return n?await n:i.authToken}async function kP(e,t){let n=await gw(e.appConfig);for(;n.authToken.requestStatus===1;)await $R(100),n=await gw(e.appConfig);const i=n.authToken;return i.requestStatus===0?h_(e,t):i}function gw(e){return qh(e,t=>{if(!qR(t))throw po.create("not-registered");const n=t.authToken;return jP(n)?{...t,authToken:{requestStatus:0}}:t})}async function NP(e,t){try{const n=await IP(e,t),i={...t,authToken:n};return await Wf(e.appConfig,i),n}catch(n){if(NR(n)&&(n.customData.serverCode===401||n.customData.serverCode===404))await HR(e.appConfig);else{const i={...t,authToken:{requestStatus:0}};await Wf(e.appConfig,i)}throw n}}function qR(e){return e!==void 0&&e.registrationStatus===2}function OP(e){return e.requestStatus===2&&!MP(e)}function MP(e){const t=Date.now();return t<e.creationTime||e.creationTime+e.expiresIn<t+aP}function LP(e){const t={requestStatus:1,requestTime:Date.now()};return{...e,authToken:t}}function jP(e){return e.requestStatus===1&&e.requestTime+IR<Date.now()}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function PP(e){const t=e,{installationEntry:n,registrationPromise:i}=await f_(t);return i?i.catch(console.error):h_(t).catch(console.error),n.fid}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function $P(e,t=!1){const n=e;return await UP(n),(await h_(n,t)).token}async function UP(e){const{registrationPromise:t}=await f_(e);t&&await t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function zP(e){if(!e||!e.options)throw Fg("App Configuration");if(!e.name)throw Fg("App Name");const t=["projectId","apiKey","appId"];for(const n of t)if(!e.options[n])throw Fg(n);return{appName:e.name,projectId:e.options.projectId,apiKey:e.options.apiKey,appId:e.options.appId}}function Fg(e){return po.create("missing-app-config-values",{valueName:e})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const VR="installations",BP="installations-internal",HP=e=>{const t=e.getProvider("app").getImmediate(),n=zP(t),i=Ka(t,"heartbeat");return{app:t,appConfig:n,heartbeatServiceProvider:i,_delete:()=>Promise.resolve()}},FP=e=>{const t=e.getProvider("app").getImmediate(),n=Ka(t,VR).getImmediate();return{getId:()=>PP(n),getToken:o=>$P(n,o)}};function qP(){Lr(new _r(VR,HP,"PUBLIC")),Lr(new _r(BP,FP,"PRIVATE"))}qP();Zn(AR,u_);Zn(AR,u_,"esm2020");/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const VP="/firebase-messaging-sw.js",GP="/firebase-cloud-messaging-push-scope",GR="BDOU99-h67HcA6JeFXHbSNMu7e2yNNu3RzoMj8TM4W88jITfq7ZmPvIM1Iv-4_l2LxQcYwhqby2xGpWwzjfAnG4",WP="https://fcmregistrations.googleapis.com/v1",WR="google.c.a.c_id",YP="google.c.a.c_l",QP="google.c.a.ts",KP="google.c.a.e",yw=1e4;var vw;(function(e){e[e.DATA_MESSAGE=1]="DATA_MESSAGE",e[e.DISPLAY_NOTIFICATION=3]="DISPLAY_NOTIFICATION"})(vw||(vw={}));/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License"); you may not use this file except
 * in compliance with the License. You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under the License
 * is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express
 * or implied. See the License for the specific language governing permissions and limitations under
 * the License.
 */var Gc;(function(e){e.PUSH_RECEIVED="push-received",e.NOTIFICATION_CLICKED="notification-clicked"})(Gc||(Gc={}));/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ci(e){const t=new Uint8Array(e);return btoa(String.fromCharCode(...t)).replace(/=/g,"").replace(/\+/g,"-").replace(/\//g,"_")}function XP(e){const t="=".repeat((4-e.length%4)%4),n=(e+t).replace(/\-/g,"+").replace(/_/g,"/"),i=atob(n),o=new Uint8Array(i.length);for(let l=0;l<i.length;++l)o[l]=i.charCodeAt(l);return o}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const qg="fcm_token_details_db",ZP=5,_w="fcm_token_object_Store";async function JP(e){if("databases"in indexedDB&&!(await indexedDB.databases()).map(l=>l.name).includes(qg))return null;let t=null;return(await Hh(qg,ZP,{upgrade:async(i,o,l,u)=>{if(o<2||!i.objectStoreNames.contains(_w))return;const f=u.objectStore(_w),p=await f.index("fcmSenderId").get(e);if(await f.clear(),!!p){if(o===2){const h=p;if(!h.auth||!h.p256dh||!h.endpoint)return;t={token:h.fcmToken,createTime:h.createTime??Date.now(),subscriptionOptions:{auth:h.auth,p256dh:h.p256dh,endpoint:h.endpoint,swScope:h.swScope,vapidKey:typeof h.vapidKey=="string"?h.vapidKey:ci(h.vapidKey)}}}else if(o===3){const h=p;t={token:h.fcmToken,createTime:h.createTime,subscriptionOptions:{auth:ci(h.auth),p256dh:ci(h.p256dh),endpoint:h.endpoint,swScope:h.swScope,vapidKey:ci(h.vapidKey)}}}else if(o===4){const h=p;t={token:h.fcmToken,createTime:h.createTime,subscriptionOptions:{auth:ci(h.auth),p256dh:ci(h.p256dh),endpoint:h.endpoint,swScope:h.swScope,vapidKey:ci(h.vapidKey)}}}}}})).close(),await Ug(qg),await Ug("fcm_vapid_details_db"),await Ug("undefined"),e$(t)?t:null}function e$(e){if(!e||!e.subscriptionOptions)return!1;const{subscriptionOptions:t}=e;return typeof e.createTime=="number"&&e.createTime>0&&typeof e.token=="string"&&e.token.length>0&&typeof t.auth=="string"&&t.auth.length>0&&typeof t.p256dh=="string"&&t.p256dh.length>0&&typeof t.endpoint=="string"&&t.endpoint.length>0&&typeof t.swScope=="string"&&t.swScope.length>0&&typeof t.vapidKey=="string"&&t.vapidKey.length>0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const t$="firebase-messaging-database",n$=1,Wc="firebase-messaging-store";let Vg=null;function YR(){return Vg||(Vg=Hh(t$,n$,{upgrade:(e,t)=>{switch(t){case 0:e.createObjectStore(Wc)}}})),Vg}async function r$(e){const t=QR(e),i=await(await YR()).transaction(Wc).objectStore(Wc).get(t);if(i)return i;{const o=await JP(e.appConfig.senderId);if(o)return await p_(e,o),o}}async function p_(e,t){const n=QR(e),o=(await YR()).transaction(Wc,"readwrite");return await o.objectStore(Wc).put(t,n),await o.done,t}function QR({appConfig:e}){return e.appId}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const i$={"missing-app-config-values":'Missing App configuration value: "{$valueName}"',"only-available-in-window":"This method is available in a Window context.","only-available-in-sw":"This method is available in a service worker context.","permission-default":"The notification permission was not granted and dismissed instead.","permission-blocked":"The notification permission was not granted and blocked instead.","unsupported-browser":"This browser doesn't support the API's required to use the Firebase SDK.","indexed-db-unsupported":"This browser doesn't support indexedDb.open() (ex. Safari iFrame, Firefox Private Browsing, etc)","failed-service-worker-registration":"We are unable to register the default service worker. {$browserErrorMessage}","token-subscribe-failed":"A problem occurred while subscribing the user to FCM: {$errorInfo}","token-subscribe-no-token":"FCM returned no token when subscribing the user to push.","token-unsubscribe-failed":"A problem occurred while unsubscribing the user from FCM: {$errorInfo}","token-update-failed":"A problem occurred while updating the user from FCM: {$errorInfo}","token-update-no-token":"FCM returned no token when updating the user to push.","use-sw-after-get-token":"The useServiceWorker() method may only be called once and must be called before calling getToken() to ensure your service worker is used.","invalid-sw-registration":"The input to useServiceWorker() must be a ServiceWorkerRegistration.","invalid-bg-handler":"The input to setBackgroundMessageHandler() must be a function.","invalid-vapid-key":"The public VAPID key must be a string.","use-vapid-key-after-get-token":"The usePublicVapidKey() method may only be called once and must be called before calling getToken() to ensure your VAPID key is used."},on=new Co("messaging","Messaging",i$);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function s$(e,t){const n=await g_(e),i=KR(t),o={method:"POST",headers:n,body:JSON.stringify(i)};let l;try{l=await(await fetch(m_(e.appConfig),o)).json()}catch(u){throw on.create("token-subscribe-failed",{errorInfo:u?.toString()})}if(l.error){const u=l.error.message;throw on.create("token-subscribe-failed",{errorInfo:u})}if(!l.token)throw on.create("token-subscribe-no-token");return l.token}async function o$(e,t){const n=await g_(e),i=KR(t.subscriptionOptions),o={method:"PATCH",headers:n,body:JSON.stringify(i)};let l;try{l=await(await fetch(`${m_(e.appConfig)}/${t.token}`,o)).json()}catch(u){throw on.create("token-update-failed",{errorInfo:u?.toString()})}if(l.error){const u=l.error.message;throw on.create("token-update-failed",{errorInfo:u})}if(!l.token)throw on.create("token-update-no-token");return l.token}async function a$(e,t){const i={method:"DELETE",headers:await g_(e)};try{const l=await(await fetch(`${m_(e.appConfig)}/${t}`,i)).json();if(l.error){const u=l.error.message;throw on.create("token-unsubscribe-failed",{errorInfo:u})}}catch(o){throw on.create("token-unsubscribe-failed",{errorInfo:o?.toString()})}}function m_({projectId:e}){return`${WP}/projects/${e}/registrations`}async function g_({appConfig:e,installations:t}){const n=await t.getToken();return new Headers({"Content-Type":"application/json",Accept:"application/json","x-goog-api-key":e.apiKey,"x-goog-firebase-installations-auth":`FIS ${n}`})}function KR({p256dh:e,auth:t,endpoint:n,vapidKey:i}){const o={web:{endpoint:n,auth:t,p256dh:e}};return i!==GR&&(o.web.applicationPubKey=i),o}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const l$=10080*60*1e3;async function c$(e){const t=await d$(e.swRegistration,e.vapidKey),n={vapidKey:e.vapidKey,swScope:e.swRegistration.scope,endpoint:t.endpoint,auth:ci(t.getKey("auth")),p256dh:ci(t.getKey("p256dh"))},i=await r$(e.firebaseDependencies);if(i){if(f$(i.subscriptionOptions,n))return Date.now()>=i.createTime+l$?u$(e,{token:i.token,createTime:Date.now(),subscriptionOptions:n}):i.token;try{await a$(e.firebaseDependencies,i.token)}catch(o){console.warn(o)}return bw(e.firebaseDependencies,n)}else return bw(e.firebaseDependencies,n)}async function u$(e,t){try{const n=await o$(e.firebaseDependencies,t),i={...t,token:n,createTime:Date.now()};return await p_(e.firebaseDependencies,i),n}catch(n){throw n}}async function bw(e,t){const i={token:await s$(e,t),createTime:Date.now(),subscriptionOptions:t};return await p_(e,i),i.token}async function d$(e,t){const n=await e.pushManager.getSubscription();return n||e.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:XP(t)})}function f$(e,t){const n=t.vapidKey===e.vapidKey,i=t.endpoint===e.endpoint,o=t.auth===e.auth,l=t.p256dh===e.p256dh;return n&&i&&o&&l}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Sw(e){const t={from:e.from,collapseKey:e.collapse_key,messageId:e.fcmMessageId};return h$(t,e),p$(t,e),m$(t,e),t}function h$(e,t){if(!t.notification)return;e.notification={};const n=t.notification.title;n&&(e.notification.title=n);const i=t.notification.body;i&&(e.notification.body=i);const o=t.notification.image;o&&(e.notification.image=o);const l=t.notification.icon;l&&(e.notification.icon=l)}function p$(e,t){t.data&&(e.data=t.data)}function m$(e,t){if(!t.fcmOptions&&!t.notification?.click_action)return;e.fcmOptions={};const n=t.fcmOptions?.link??t.notification?.click_action;n&&(e.fcmOptions.link=n);const i=t.fcmOptions?.analytics_label;i&&(e.fcmOptions.analyticsLabel=i)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function g$(e){return typeof e=="object"&&!!e&&WR in e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function y$(e){if(!e||!e.options)throw Gg("App Configuration Object");if(!e.name)throw Gg("App Name");const t=["projectId","apiKey","appId","messagingSenderId"],{options:n}=e;for(const i of t)if(!n[i])throw Gg(i);return{appName:e.name,projectId:n.projectId,apiKey:n.apiKey,appId:n.appId,senderId:n.messagingSenderId}}function Gg(e){return on.create("missing-app-config-values",{valueName:e})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class v${constructor(t,n,i){this.deliveryMetricsExportedToBigQueryEnabled=!1,this.onBackgroundMessageHandler=null,this.onMessageHandler=null,this.logEvents=[],this.isLogServiceStarted=!1;const o=y$(t);this.firebaseDependencies={app:t,appConfig:o,installations:n,analyticsProvider:i}}_delete(){return Promise.resolve()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function _$(e){try{e.swRegistration=await navigator.serviceWorker.register(VP,{scope:GP}),e.swRegistration.update().catch(()=>{}),await b$(e.swRegistration)}catch(t){throw on.create("failed-service-worker-registration",{browserErrorMessage:t?.message})}}async function b$(e){return new Promise((t,n)=>{const i=setTimeout(()=>n(new Error(`Service worker not registered after ${yw} ms`)),yw),o=e.installing||e.waiting;e.active?(clearTimeout(i),t()):o?o.onstatechange=l=>{l.target?.state==="activated"&&(o.onstatechange=null,clearTimeout(i),t())}:(clearTimeout(i),n(new Error("No incoming service worker found.")))})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function S$(e,t){if(!t&&!e.swRegistration&&await _$(e),!(!t&&e.swRegistration)){if(!(t instanceof ServiceWorkerRegistration))throw on.create("invalid-sw-registration");e.swRegistration=t}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function x$(e,t){t?e.vapidKey=t:e.vapidKey||(e.vapidKey=GR)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function XR(e,t){if(!navigator)throw on.create("only-available-in-window");if(Notification.permission==="default"&&await Notification.requestPermission(),Notification.permission!=="granted")throw on.create("permission-blocked");return await x$(e,t?.vapidKey),await S$(e,t?.serviceWorkerRegistration),c$(e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function w$(e,t,n){const i=E$(t);(await e.firebaseDependencies.analyticsProvider.get()).logEvent(i,{message_id:n[WR],message_name:n[YP],message_time:n[QP],message_device_time:Math.floor(Date.now()/1e3)})}function E$(e){switch(e){case Gc.NOTIFICATION_CLICKED:return"notification_open";case Gc.PUSH_RECEIVED:return"notification_foreground";default:throw new Error}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function C$(e,t){const n=t.data;if(!n.isFirebaseMessaging)return;e.onMessageHandler&&n.messageType===Gc.PUSH_RECEIVED&&(typeof e.onMessageHandler=="function"?e.onMessageHandler(Sw(n)):e.onMessageHandler.next(Sw(n)));const i=n.data;g$(i)&&i[KP]==="1"&&await w$(e,n.messageType,i)}const xw="@firebase/messaging",ww="0.12.23";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const T$=e=>{const t=new v$(e.getProvider("app").getImmediate(),e.getProvider("installations-internal").getImmediate(),e.getProvider("analytics-internal"));return navigator.serviceWorker.addEventListener("message",n=>C$(t,n)),t},R$=e=>{const t=e.getProvider("messaging").getImmediate();return{getToken:i=>XR(t,i)}};function A$(){Lr(new _r("messaging",T$,"PUBLIC")),Lr(new _r("messaging-internal",R$,"PRIVATE")),Zn(xw,ww),Zn(xw,ww,"esm2020")}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function I$(){try{await SR()}catch{return!1}return typeof window<"u"&&bR()&&Hj()&&"serviceWorker"in navigator&&"PushManager"in window&&"Notification"in window&&"fetch"in window&&ServiceWorkerRegistration.prototype.hasOwnProperty("showNotification")&&PushSubscription.prototype.hasOwnProperty("getKey")}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function D$(e,t){if(!navigator)throw on.create("only-available-in-window");return e.onMessageHandler=t,()=>{e.onMessageHandler=null}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function k$(e=c_()){return I$().then(t=>{if(!t)throw on.create("unsupported-browser")},t=>{throw on.create("indexed-db-unsupported")}),Ka(Wt(e),"messaging").getImmediate()}async function N$(e,t){return e=Wt(e),XR(e,t)}function O$(e,t){return e=Wt(e),D$(e,t)}A$();const Vh=e=>{try{return e()}catch(t){throw t}};var M$="firebase",L$="12.2.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Zn(M$,L$,"app");const j$={apiKey:"AIzaSyAMtG6b23AqO2WbJ2ad8SKMXD1X4tfALtc",authDomain:"peloton-alerts.firebaseapp.com",projectId:"peloton-alerts",storageBucket:"peloton-alerts.appspot.com",messagingSenderId:"331185140393",appId:"1:331185140393:web:5f49c5c60b8b162914efb8",measurementId:"G-R2QRE36WEQ",databaseURL:"https://peloton-alerts-default-rtdb.firebaseio.com/"},Dc=Vh(()=>CR(j$)),ba=Vh(()=>k$(Dc)),P$="serviceWorker"in navigator&&"PushManager"in window&&"Notification"in window&&"fetch"in window,ZR=async()=>{if(!("serviceWorker"in navigator))throw new Error("Service workers are not supported");return navigator.serviceWorker.register("/peloton-reservations/messaging-sw.js",{type:"classic"})};let Wg=ZR();const Ew=async()=>{if(!ba)throw new Error("Messaging is not set up");if(!P$)throw new Error("Browser environment does not allow messaging");let e;try{e=await Wg,console.log("Registered service worker successfully")}catch(t){console.error("Failed to register service worker. Trying again...",t),Wg=ZR(),e=await Wg}return N$(ba,{vapidKey:"BO9hF0_u2BKehXtAWTxtm7RtvIUGIEA5GT_jGycvCfUEW0yZZkLvtRB1Y8R_5KKBEODsLufyDkcBXn9rx5dHY5g",serviceWorkerRegistration:e})};function Jt(e){return`Minified Redux error #${e}; visit https://redux.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `}var $$=typeof Symbol=="function"&&Symbol.observable||"@@observable",Cw=$$,Yg=()=>Math.random().toString(36).substring(7).split("").join("."),U$={INIT:`@@redux/INIT${Yg()}`,REPLACE:`@@redux/REPLACE${Yg()}`,PROBE_UNKNOWN_ACTION:()=>`@@redux/PROBE_UNKNOWN_ACTION${Yg()}`},Yf=U$;function bs(e){if(typeof e!="object"||e===null)return!1;let t=e;for(;Object.getPrototypeOf(t)!==null;)t=Object.getPrototypeOf(t);return Object.getPrototypeOf(e)===t||Object.getPrototypeOf(e)===null}function JR(e,t,n){if(typeof e!="function")throw new Error(Jt(2));if(typeof t=="function"&&typeof n=="function"||typeof n=="function"&&typeof arguments[3]=="function")throw new Error(Jt(0));if(typeof t=="function"&&typeof n>"u"&&(n=t,t=void 0),typeof n<"u"){if(typeof n!="function")throw new Error(Jt(1));return n(JR)(e,t)}let i=e,o=t,l=new Map,u=l,f=0,p=!1;function h(){u===l&&(u=new Map,l.forEach((R,k)=>{u.set(k,R)}))}function y(){if(p)throw new Error(Jt(3));return o}function _(R){if(typeof R!="function")throw new Error(Jt(4));if(p)throw new Error(Jt(5));let k=!0;h();const M=f++;return u.set(M,R),function(){if(k){if(p)throw new Error(Jt(6));k=!1,h(),u.delete(M),l=null}}}function v(R){if(!bs(R))throw new Error(Jt(7));if(typeof R.type>"u")throw new Error(Jt(8));if(typeof R.type!="string")throw new Error(Jt(17));if(p)throw new Error(Jt(9));try{p=!0,o=i(o,R)}finally{p=!1}return(l=u).forEach(M=>{M()}),R}function b(R){if(typeof R!="function")throw new Error(Jt(10));i=R,v({type:Yf.REPLACE})}function x(){const R=_;return{subscribe(k){if(typeof k!="object"||k===null)throw new Error(Jt(11));function M(){const I=k;I.next&&I.next(y())}return M(),{unsubscribe:R(M)}},[Cw](){return this}}}return v({type:Yf.INIT}),{dispatch:v,subscribe:_,getState:y,replaceReducer:b,[Cw]:x}}function z$(e){Object.keys(e).forEach(t=>{const n=e[t];if(typeof n(void 0,{type:Yf.INIT})>"u")throw new Error(Jt(12));if(typeof n(void 0,{type:Yf.PROBE_UNKNOWN_ACTION()})>"u")throw new Error(Jt(13))})}function eA(e){const t=Object.keys(e),n={};for(let l=0;l<t.length;l++){const u=t[l];typeof e[u]=="function"&&(n[u]=e[u])}const i=Object.keys(n);let o;try{z$(n)}catch(l){o=l}return function(u={},f){if(o)throw o;let p=!1;const h={};for(let y=0;y<i.length;y++){const _=i[y],v=n[_],b=u[_],x=v(b,f);if(typeof x>"u")throw f&&f.type,new Error(Jt(14));h[_]=x,p=p||x!==b}return p=p||i.length!==Object.keys(u).length,p?h:u}}function Qf(...e){return e.length===0?t=>t:e.length===1?e[0]:e.reduce((t,n)=>(...i)=>t(n(...i)))}function B$(...e){return t=>(n,i)=>{const o=t(n,i);let l=()=>{throw new Error(Jt(15))};const u={getState:o.getState,dispatch:(p,...h)=>l(p,...h)},f=e.map(p=>p(u));return l=Qf(...f)(o.dispatch),{...o,dispatch:l}}}function tA(e){return bs(e)&&"type"in e&&typeof e.type=="string"}var y_=Symbol.for("immer-nothing"),kc=Symbol.for("immer-draftable"),xn=Symbol.for("immer-state");function tn(e,...t){throw new Error(`[Immer] minified error nr: ${e}. Full error at: https://bit.ly/3cXEKWf`)}var Pa=Object.getPrototypeOf;function jr(e){return!!e&&!!e[xn]}function br(e){return e?nA(e)||Array.isArray(e)||!!e[kc]||!!e.constructor?.[kc]||Za(e)||gu(e):!1}var H$=Object.prototype.constructor.toString(),Tw=new WeakMap;function nA(e){if(!e||typeof e!="object")return!1;const t=Object.getPrototypeOf(e);if(t===null||t===Object.prototype)return!0;const n=Object.hasOwnProperty.call(t,"constructor")&&t.constructor;if(n===Object)return!0;if(typeof n!="function")return!1;let i=Tw.get(n);return i===void 0&&(i=Function.toString.call(n),Tw.set(n,i)),i===H$}function F$(e){return jr(e)||tn(15,e),e[xn].base_}function Yc(e,t,n=!0){go(e)===0?(n?Reflect.ownKeys(e):Object.keys(e)).forEach(o=>{t(o,e[o],e)}):e.forEach((i,o)=>t(o,i,e))}function go(e){const t=e[xn];return t?t.type_:Array.isArray(e)?1:Za(e)?2:gu(e)?3:0}function Qc(e,t){return go(e)===2?e.has(t):Object.prototype.hasOwnProperty.call(e,t)}function Qg(e,t){return go(e)===2?e.get(t):e[t]}function rA(e,t,n){const i=go(e);i===2?e.set(t,n):i===3?e.add(n):e[t]=n}function q$(e,t){return e===t?e!==0||1/e===1/t:e!==e&&t!==t}function Za(e){return e instanceof Map}function gu(e){return e instanceof Set}function no(e){return e.copy_||e.base_}function Ky(e,t){if(Za(e))return new Map(e);if(gu(e))return new Set(e);if(Array.isArray(e))return Array.prototype.slice.call(e);const n=nA(e);if(t===!0||t==="class_only"&&!n){const i=Object.getOwnPropertyDescriptors(e);delete i[xn];let o=Reflect.ownKeys(i);for(let l=0;l<o.length;l++){const u=o[l],f=i[u];f.writable===!1&&(f.writable=!0,f.configurable=!0),(f.get||f.set)&&(i[u]={configurable:!0,writable:!0,enumerable:f.enumerable,value:e[u]})}return Object.create(Pa(e),i)}else{const i=Pa(e);if(i!==null&&n)return{...e};const o=Object.create(i);return Object.assign(o,e)}}function v_(e,t=!1){return Gh(e)||jr(e)||!br(e)||(go(e)>1&&Object.defineProperties(e,{set:Jd,add:Jd,clear:Jd,delete:Jd}),Object.freeze(e),t&&Object.values(e).forEach(n=>v_(n,!0))),e}function V$(){tn(2)}var Jd={value:V$};function Gh(e){return e===null||typeof e!="object"?!0:Object.isFrozen(e)}var Xy={};function yo(e){const t=Xy[e];return t||tn(0,e),t}function G$(e,t){Xy[e]||(Xy[e]=t)}var Kc;function iA(){return Kc}function W$(e,t){return{drafts_:[],parent_:e,immer_:t,canAutoFreeze_:!0,unfinalizedDrafts_:0}}function Rw(e,t){t&&(yo("Patches"),e.patches_=[],e.inversePatches_=[],e.patchListener_=t)}function Zy(e){Jy(e),e.drafts_.forEach(Y$),e.drafts_=null}function Jy(e){e===Kc&&(Kc=e.parent_)}function Aw(e){return Kc=W$(Kc,e)}function Y$(e){const t=e[xn];t.type_===0||t.type_===1?t.revoke_():t.revoked_=!0}function Iw(e,t){t.unfinalizedDrafts_=t.drafts_.length;const n=t.drafts_[0];return e!==void 0&&e!==n?(n[xn].modified_&&(Zy(t),tn(4)),br(e)&&(e=Kf(t,e),t.parent_||Xf(t,e)),t.patches_&&yo("Patches").generateReplacementPatches_(n[xn].base_,e,t.patches_,t.inversePatches_)):e=Kf(t,n,[]),Zy(t),t.patches_&&t.patchListener_(t.patches_,t.inversePatches_),e!==y_?e:void 0}function Kf(e,t,n){if(Gh(t))return t;const i=e.immer_.shouldUseStrictIteration(),o=t[xn];if(!o)return Yc(t,(l,u)=>Dw(e,o,t,l,u,n),i),t;if(o.scope_!==e)return t;if(!o.modified_)return Xf(e,o.base_,!0),o.base_;if(!o.finalized_){o.finalized_=!0,o.scope_.unfinalizedDrafts_--;const l=o.copy_;let u=l,f=!1;o.type_===3&&(u=new Set(l),l.clear(),f=!0),Yc(u,(p,h)=>Dw(e,o,l,p,h,n,f),i),Xf(e,l,!1),n&&e.patches_&&yo("Patches").generatePatches_(o,n,e.patches_,e.inversePatches_)}return o.copy_}function Dw(e,t,n,i,o,l,u){if(o==null||typeof o!="object"&&!u)return;const f=Gh(o);if(!(f&&!u)){if(jr(o)){const p=l&&t&&t.type_!==3&&!Qc(t.assigned_,i)?l.concat(i):void 0,h=Kf(e,o,p);if(rA(n,i,h),jr(h))e.canAutoFreeze_=!1;else return}else u&&n.add(o);if(br(o)&&!f){if(!e.immer_.autoFreeze_&&e.unfinalizedDrafts_<1||t&&t.base_&&t.base_[i]===o&&f)return;Kf(e,o),(!t||!t.scope_.parent_)&&typeof i!="symbol"&&(Za(n)?n.has(i):Object.prototype.propertyIsEnumerable.call(n,i))&&Xf(e,o)}}}function Xf(e,t,n=!1){!e.parent_&&e.immer_.autoFreeze_&&e.canAutoFreeze_&&v_(t,n)}function Q$(e,t){const n=Array.isArray(e),i={type_:n?1:0,scope_:t?t.scope_:iA(),modified_:!1,finalized_:!1,assigned_:{},parent_:t,base_:e,draft_:null,copy_:null,revoke_:null,isManual_:!1};let o=i,l=__;n&&(o=[i],l=Xc);const{revoke:u,proxy:f}=Proxy.revocable(o,l);return i.draft_=f,i.revoke_=u,f}var __={get(e,t){if(t===xn)return e;const n=no(e);if(!Qc(n,t))return K$(e,n,t);const i=n[t];return e.finalized_||!br(i)?i:i===Kg(e.base_,t)?(Xg(e),e.copy_[t]=tv(i,e)):i},has(e,t){return t in no(e)},ownKeys(e){return Reflect.ownKeys(no(e))},set(e,t,n){const i=sA(no(e),t);if(i?.set)return i.set.call(e.draft_,n),!0;if(!e.modified_){const o=Kg(no(e),t),l=o?.[xn];if(l&&l.base_===n)return e.copy_[t]=n,e.assigned_[t]=!1,!0;if(q$(n,o)&&(n!==void 0||Qc(e.base_,t)))return!0;Xg(e),ev(e)}return e.copy_[t]===n&&(n!==void 0||t in e.copy_)||Number.isNaN(n)&&Number.isNaN(e.copy_[t])||(e.copy_[t]=n,e.assigned_[t]=!0),!0},deleteProperty(e,t){return Kg(e.base_,t)!==void 0||t in e.base_?(e.assigned_[t]=!1,Xg(e),ev(e)):delete e.assigned_[t],e.copy_&&delete e.copy_[t],!0},getOwnPropertyDescriptor(e,t){const n=no(e),i=Reflect.getOwnPropertyDescriptor(n,t);return i&&{writable:!0,configurable:e.type_!==1||t!=="length",enumerable:i.enumerable,value:n[t]}},defineProperty(){tn(11)},getPrototypeOf(e){return Pa(e.base_)},setPrototypeOf(){tn(12)}},Xc={};Yc(__,(e,t)=>{Xc[e]=function(){return arguments[0]=arguments[0][0],t.apply(this,arguments)}});Xc.deleteProperty=function(e,t){return Xc.set.call(this,e,t,void 0)};Xc.set=function(e,t,n){return __.set.call(this,e[0],t,n,e[0])};function Kg(e,t){const n=e[xn];return(n?no(n):e)[t]}function K$(e,t,n){const i=sA(t,n);return i?"value"in i?i.value:i.get?.call(e.draft_):void 0}function sA(e,t){if(!(t in e))return;let n=Pa(e);for(;n;){const i=Object.getOwnPropertyDescriptor(n,t);if(i)return i;n=Pa(n)}}function ev(e){e.modified_||(e.modified_=!0,e.parent_&&ev(e.parent_))}function Xg(e){e.copy_||(e.copy_=Ky(e.base_,e.scope_.immer_.useStrictShallowCopy_))}var X$=class{constructor(e){this.autoFreeze_=!0,this.useStrictShallowCopy_=!1,this.useStrictIteration_=!0,this.produce=(t,n,i)=>{if(typeof t=="function"&&typeof n!="function"){const l=n;n=t;const u=this;return function(p=l,...h){return u.produce(p,y=>n.call(this,y,...h))}}typeof n!="function"&&tn(6),i!==void 0&&typeof i!="function"&&tn(7);let o;if(br(t)){const l=Aw(this),u=tv(t,void 0);let f=!0;try{o=n(u),f=!1}finally{f?Zy(l):Jy(l)}return Rw(l,i),Iw(o,l)}else if(!t||typeof t!="object"){if(o=n(t),o===void 0&&(o=t),o===y_&&(o=void 0),this.autoFreeze_&&v_(o,!0),i){const l=[],u=[];yo("Patches").generateReplacementPatches_(t,o,l,u),i(l,u)}return o}else tn(1,t)},this.produceWithPatches=(t,n)=>{if(typeof t=="function")return(u,...f)=>this.produceWithPatches(u,p=>t(p,...f));let i,o;return[this.produce(t,n,(u,f)=>{i=u,o=f}),i,o]},typeof e?.autoFreeze=="boolean"&&this.setAutoFreeze(e.autoFreeze),typeof e?.useStrictShallowCopy=="boolean"&&this.setUseStrictShallowCopy(e.useStrictShallowCopy),typeof e?.useStrictIteration=="boolean"&&this.setUseStrictIteration(e.useStrictIteration)}createDraft(e){br(e)||tn(8),jr(e)&&(e=Z$(e));const t=Aw(this),n=tv(e,void 0);return n[xn].isManual_=!0,Jy(t),n}finishDraft(e,t){const n=e&&e[xn];(!n||!n.isManual_)&&tn(9);const{scope_:i}=n;return Rw(i,t),Iw(void 0,i)}setAutoFreeze(e){this.autoFreeze_=e}setUseStrictShallowCopy(e){this.useStrictShallowCopy_=e}setUseStrictIteration(e){this.useStrictIteration_=e}shouldUseStrictIteration(){return this.useStrictIteration_}applyPatches(e,t){let n;for(n=t.length-1;n>=0;n--){const o=t[n];if(o.path.length===0&&o.op==="replace"){e=o.value;break}}n>-1&&(t=t.slice(n+1));const i=yo("Patches").applyPatches_;return jr(e)?i(e,t):this.produce(e,o=>i(o,t))}};function tv(e,t){const n=Za(e)?yo("MapSet").proxyMap_(e,t):gu(e)?yo("MapSet").proxySet_(e,t):Q$(e,t);return(t?t.scope_:iA()).drafts_.push(n),n}function Z$(e){return jr(e)||tn(10,e),oA(e)}function oA(e){if(!br(e)||Gh(e))return e;const t=e[xn];let n,i=!0;if(t){if(!t.modified_)return t.base_;t.finalized_=!0,n=Ky(e,t.scope_.immer_.useStrictShallowCopy_),i=t.scope_.immer_.shouldUseStrictIteration()}else n=Ky(e,!0);return Yc(n,(o,l)=>{rA(n,o,oA(l))},i),t&&(t.finalized_=!1),n}function J$(){const t="replace",i="remove";function o(v,b,x,D){switch(v.type_){case 0:case 2:return u(v,b,x,D);case 1:return l(v,b,x,D);case 3:return f(v,b,x,D)}}function l(v,b,x,D){let{base_:R,assigned_:k}=v,M=v.copy_;M.length<R.length&&([R,M]=[M,R],[x,D]=[D,x]);for(let T=0;T<R.length;T++)if(k[T]&&M[T]!==R[T]){const I=b.concat([T]);x.push({op:t,path:I,value:_(M[T])}),D.push({op:t,path:I,value:_(R[T])})}for(let T=R.length;T<M.length;T++){const I=b.concat([T]);x.push({op:"add",path:I,value:_(M[T])})}for(let T=M.length-1;R.length<=T;--T){const I=b.concat([T]);D.push({op:i,path:I})}}function u(v,b,x,D){const{base_:R,copy_:k}=v;Yc(v.assigned_,(M,T)=>{const I=Qg(R,M),N=Qg(k,M),A=T?Qc(R,M)?t:"add":i;if(I===N&&A===t)return;const L=b.concat(M);x.push(A===i?{op:A,path:L}:{op:A,path:L,value:N}),D.push(A==="add"?{op:i,path:L}:A===i?{op:"add",path:L,value:_(I)}:{op:t,path:L,value:_(I)})})}function f(v,b,x,D){let{base_:R,copy_:k}=v,M=0;R.forEach(T=>{if(!k.has(T)){const I=b.concat([M]);x.push({op:i,path:I,value:T}),D.unshift({op:"add",path:I,value:T})}M++}),M=0,k.forEach(T=>{if(!R.has(T)){const I=b.concat([M]);x.push({op:"add",path:I,value:T}),D.unshift({op:i,path:I,value:T})}M++})}function p(v,b,x,D){x.push({op:t,path:[],value:b===y_?void 0:b}),D.push({op:t,path:[],value:v})}function h(v,b){return b.forEach(x=>{const{path:D,op:R}=x;let k=v;for(let N=0;N<D.length-1;N++){const A=go(k);let L=D[N];typeof L!="string"&&typeof L!="number"&&(L=""+L),(A===0||A===1)&&(L==="__proto__"||L==="constructor")&&tn(19),typeof k=="function"&&L==="prototype"&&tn(19),k=Qg(k,L),typeof k!="object"&&tn(18,D.join("/"))}const M=go(k),T=y(x.value),I=D[D.length-1];switch(R){case t:switch(M){case 2:return k.set(I,T);case 3:tn(16);default:return k[I]=T}case"add":switch(M){case 1:return I==="-"?k.push(T):k.splice(I,0,T);case 2:return k.set(I,T);case 3:return k.add(T);default:return k[I]=T}case i:switch(M){case 1:return k.splice(I,1);case 2:return k.delete(I);case 3:return k.delete(x.value);default:return delete k[I]}default:tn(17,R)}}),v}function y(v){if(!br(v))return v;if(Array.isArray(v))return v.map(y);if(Za(v))return new Map(Array.from(v.entries()).map(([x,D])=>[x,y(D)]));if(gu(v))return new Set(Array.from(v).map(y));const b=Object.create(Pa(v));for(const x in v)b[x]=y(v[x]);return Qc(v,kc)&&(b[kc]=v[kc]),b}function _(v){return jr(v)?y(v):v}G$("Patches",{applyPatches_:h,generatePatches_:o,generateReplacementPatches_:p})}var Zc=new X$,yu=Zc.produce,aA=Zc.produceWithPatches.bind(Zc),kw=Zc.applyPatches.bind(Zc);function e6(e,t=`expected a function, instead received ${typeof e}`){if(typeof e!="function")throw new TypeError(t)}function t6(e,t=`expected an object, instead received ${typeof e}`){if(typeof e!="object")throw new TypeError(t)}function n6(e,t="expected all items to be functions, instead received the following types: "){if(!e.every(n=>typeof n=="function")){const n=e.map(i=>typeof i=="function"?`function ${i.name||"unnamed"}()`:typeof i).join(", ");throw new TypeError(`${t}[${n}]`)}}var Nw=e=>Array.isArray(e)?e:[e];function r6(e){const t=Array.isArray(e[0])?e[0]:e;return n6(t,"createSelector expects all input-selectors to be functions, but received the following types: "),t}function i6(e,t){const n=[],{length:i}=e;for(let o=0;o<i;o++)n.push(e[o].apply(null,t));return n}var s6=class{constructor(e){this.value=e}deref(){return this.value}},o6=typeof WeakRef<"u"?WeakRef:s6,a6=0,Ow=1;function ef(){return{s:a6,v:void 0,o:null,p:null}}function Zf(e,t={}){let n=ef();const{resultEqualityCheck:i}=t;let o,l=0;function u(){let f=n;const{length:p}=arguments;for(let _=0,v=p;_<v;_++){const b=arguments[_];if(typeof b=="function"||typeof b=="object"&&b!==null){let x=f.o;x===null&&(f.o=x=new WeakMap);const D=x.get(b);D===void 0?(f=ef(),x.set(b,f)):f=D}else{let x=f.p;x===null&&(f.p=x=new Map);const D=x.get(b);D===void 0?(f=ef(),x.set(b,f)):f=D}}const h=f;let y;if(f.s===Ow)y=f.v;else if(y=e.apply(null,arguments),l++,i){const _=o?.deref?.()??o;_!=null&&i(_,y)&&(y=_,l!==0&&l--),o=typeof y=="object"&&y!==null||typeof y=="function"?new o6(y):y}return h.s=Ow,h.v=y,y}return u.clearCache=()=>{n=ef(),u.resetResultsCount()},u.resultsCount=()=>l,u.resetResultsCount=()=>{l=0},u}function l6(e,...t){const n=typeof e=="function"?{memoize:e,memoizeOptions:t}:e,i=(...o)=>{let l=0,u=0,f,p={},h=o.pop();typeof h=="object"&&(p=h,h=o.pop()),e6(h,`createSelector expects an output function after the inputs, but received: [${typeof h}]`);const y={...n,...p},{memoize:_,memoizeOptions:v=[],argsMemoize:b=Zf,argsMemoizeOptions:x=[]}=y,D=Nw(v),R=Nw(x),k=r6(o),M=_(function(){return l++,h.apply(null,arguments)},...D),T=b(function(){u++;const N=i6(k,arguments);return f=M.apply(null,N),f},...R);return Object.assign(T,{resultFunc:h,memoizedResultFunc:M,dependencies:k,dependencyRecomputations:()=>u,resetDependencyRecomputations:()=>{u=0},lastResult:()=>f,recomputations:()=>l,resetRecomputations:()=>{l=0},memoize:_,argsMemoize:b})};return Object.assign(i,{withTypes:()=>i}),i}var Ei=l6(Zf),c6=Object.assign((e,t=Ei)=>{t6(e,`createStructuredSelector expects first argument to be an object where each property is a selector, instead received a ${typeof e}`);const n=Object.keys(e),i=n.map(l=>e[l]);return t(i,(...l)=>l.reduce((u,f,p)=>(u[n[p]]=f,u),{}))},{withTypes:()=>c6});function lA(e){return({dispatch:n,getState:i})=>o=>l=>typeof l=="function"?l(n,i,e):o(l)}var u6=lA(),d6=lA,f6=typeof window<"u"&&window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__?window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__:function(){if(arguments.length!==0)return typeof arguments[0]=="object"?Qf:Qf.apply(null,arguments)},h6=e=>e&&typeof e.match=="function";function mr(e,t){function n(...i){if(t){let o=t(...i);if(!o)throw new Error(gr(0));return{type:e,payload:o.payload,..."meta"in o&&{meta:o.meta},..."error"in o&&{error:o.error}}}return{type:e,payload:i[0]}}return n.toString=()=>`${e}`,n.type=e,n.match=i=>tA(i)&&i.type===e,n}var cA=class wc extends Array{constructor(...t){super(...t),Object.setPrototypeOf(this,wc.prototype)}static get[Symbol.species](){return wc}concat(...t){return super.concat.apply(this,t)}prepend(...t){return t.length===1&&Array.isArray(t[0])?new wc(...t[0].concat(this)):new wc(...t.concat(this))}};function Mw(e){return br(e)?yu(e,()=>{}):e}function tf(e,t,n){return e.has(t)?e.get(t):e.set(t,n(t)).get(t)}function p6(e){return typeof e=="boolean"}var m6=()=>function(t){const{thunk:n=!0,immutableCheck:i=!0,serializableCheck:o=!0,actionCreatorCheck:l=!0}=t??{};let u=new cA;return n&&(p6(n)?u.push(u6):u.push(d6(n.extraArgument))),u},Wh="RTK_autoBatch",oc=()=>e=>({payload:e,meta:{[Wh]:!0}}),Lw=e=>t=>{setTimeout(t,e)},g6=(e={type:"raf"})=>t=>(...n)=>{const i=t(...n);let o=!0,l=!1,u=!1;const f=new Set,p=e.type==="tick"?queueMicrotask:e.type==="raf"?typeof window<"u"&&window.requestAnimationFrame?window.requestAnimationFrame:Lw(10):e.type==="callback"?e.queueNotification:Lw(e.timeout),h=()=>{u=!1,l&&(l=!1,f.forEach(y=>y()))};return Object.assign({},i,{subscribe(y){const _=()=>o&&y(),v=i.subscribe(_);return f.add(y),()=>{v(),f.delete(y)}},dispatch(y){try{return o=!y?.meta?.[Wh],l=!o,l&&(u||(u=!0,p(h))),i.dispatch(y)}finally{o=!0}}})},y6=e=>function(n){const{autoBatch:i=!0}=n??{};let o=new cA(e);return i&&o.push(g6(typeof i=="object"?i:void 0)),o};function v6(e){const t=m6(),{reducer:n=void 0,middleware:i,devTools:o=!0,preloadedState:l=void 0,enhancers:u=void 0}=e||{};let f;if(typeof n=="function")f=n;else if(bs(n))f=eA(n);else throw new Error(gr(1));let p;typeof i=="function"?p=i(t):p=t();let h=Qf;o&&(h=f6({trace:!1,...typeof o=="object"&&o}));const y=B$(...p),_=y6(y);let v=typeof u=="function"?u(_):_();const b=h(...v);return JR(f,l,b)}function uA(e){const t={},n=[];let i;const o={addCase(l,u){const f=typeof l=="string"?l:l.type;if(!f)throw new Error(gr(28));if(f in t)throw new Error(gr(29));return t[f]=u,o},addAsyncThunk(l,u){return u.pending&&(t[l.pending.type]=u.pending),u.rejected&&(t[l.rejected.type]=u.rejected),u.fulfilled&&(t[l.fulfilled.type]=u.fulfilled),u.settled&&n.push({matcher:l.settled,reducer:u.settled}),o},addMatcher(l,u){return n.push({matcher:l,reducer:u}),o},addDefaultCase(l){return i=l,o}};return e(o),[t,n,i]}function _6(e){return typeof e=="function"}function b6(e,t){let[n,i,o]=uA(t),l;if(_6(e))l=()=>Mw(e());else{const f=Mw(e);l=()=>f}function u(f=l(),p){let h=[n[p.type],...i.filter(({matcher:y})=>y(p)).map(({reducer:y})=>y)];return h.filter(y=>!!y).length===0&&(h=[o]),h.reduce((y,_)=>{if(_)if(jr(y)){const b=_(y,p);return b===void 0?y:b}else{if(br(y))return yu(y,v=>_(v,p));{const v=_(y,p);if(v===void 0){if(y===null)return y;throw Error("A case reducer on a non-draftable value must not return undefined")}return v}}return y},f)}return u.getInitialState=l,u}var dA=(e,t)=>h6(e)?e.match(t):e(t);function _i(...e){return t=>e.some(n=>dA(n,t))}function Nc(...e){return t=>e.every(n=>dA(n,t))}function Yh(e,t){if(!e||!e.meta)return!1;const n=typeof e.meta.requestId=="string",i=t.indexOf(e.meta.requestStatus)>-1;return n&&i}function vu(e){return typeof e[0]=="function"&&"pending"in e[0]&&"fulfilled"in e[0]&&"rejected"in e[0]}function b_(...e){return e.length===0?t=>Yh(t,["pending"]):vu(e)?_i(...e.map(t=>t.pending)):b_()(e[0])}function $a(...e){return e.length===0?t=>Yh(t,["rejected"]):vu(e)?_i(...e.map(t=>t.rejected)):$a()(e[0])}function Qh(...e){const t=n=>n&&n.meta&&n.meta.rejectedWithValue;return e.length===0?Nc($a(...e),t):vu(e)?Nc($a(...e),t):Qh()(e[0])}function Ss(...e){return e.length===0?t=>Yh(t,["fulfilled"]):vu(e)?_i(...e.map(t=>t.fulfilled)):Ss()(e[0])}function nv(...e){return e.length===0?t=>Yh(t,["pending","fulfilled","rejected"]):vu(e)?_i(...e.flatMap(t=>[t.pending,t.rejected,t.fulfilled])):nv()(e[0])}var S6="ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW",S_=(e=21)=>{let t="",n=e;for(;n--;)t+=S6[Math.random()*64|0];return t},x6=["name","message","stack","code"],Zg=class{constructor(e,t){this.payload=e,this.meta=t}_type},jw=class{constructor(e,t){this.payload=e,this.meta=t}_type},w6=e=>{if(typeof e=="object"&&e!==null){const t={};for(const n of x6)typeof e[n]=="string"&&(t[n]=e[n]);return t}return{message:String(e)}},Pw="External signal was aborted",$w=(()=>{function e(t,n,i){const o=mr(t+"/fulfilled",(p,h,y,_)=>({payload:p,meta:{..._||{},arg:y,requestId:h,requestStatus:"fulfilled"}})),l=mr(t+"/pending",(p,h,y)=>({payload:void 0,meta:{...y||{},arg:h,requestId:p,requestStatus:"pending"}})),u=mr(t+"/rejected",(p,h,y,_,v)=>({payload:_,error:(i&&i.serializeError||w6)(p||"Rejected"),meta:{...v||{},arg:y,requestId:h,rejectedWithValue:!!_,requestStatus:"rejected",aborted:p?.name==="AbortError",condition:p?.name==="ConditionError"}}));function f(p,{signal:h}={}){return(y,_,v)=>{const b=i?.idGenerator?i.idGenerator(p):S_(),x=new AbortController;let D,R;function k(T){R=T,x.abort()}h&&(h.aborted?k(Pw):h.addEventListener("abort",()=>k(Pw),{once:!0}));const M=(async function(){let T;try{let N=i?.condition?.(p,{getState:_,extra:v});if(C6(N)&&(N=await N),N===!1||x.signal.aborted)throw{name:"ConditionError",message:"Aborted due to condition callback returning false."};const A=new Promise((L,U)=>{D=()=>{U({name:"AbortError",message:R||"Aborted"})},x.signal.addEventListener("abort",D)});y(l(b,p,i?.getPendingMeta?.({requestId:b,arg:p},{getState:_,extra:v}))),T=await Promise.race([A,Promise.resolve(n(p,{dispatch:y,getState:_,extra:v,requestId:b,signal:x.signal,abort:k,rejectWithValue:(L,U)=>new Zg(L,U),fulfillWithValue:(L,U)=>new jw(L,U)})).then(L=>{if(L instanceof Zg)throw L;return L instanceof jw?o(L.payload,b,p,L.meta):o(L,b,p)})])}catch(N){T=N instanceof Zg?u(null,b,p,N.payload,N.meta):u(N,b,p)}finally{D&&x.signal.removeEventListener("abort",D)}return i&&!i.dispatchConditionRejection&&u.match(T)&&T.meta.condition||y(T),T})();return Object.assign(M,{abort:k,requestId:b,arg:p,unwrap(){return M.then(E6)}})}}return Object.assign(f,{pending:l,rejected:u,fulfilled:o,settled:_i(u,o),typePrefix:t})}return e.withTypes=()=>e,e})();function E6(e){if(e.meta&&e.meta.rejectedWithValue)throw e.payload;if(e.error)throw e.error;return e.payload}function C6(e){return e!==null&&typeof e=="object"&&typeof e.then=="function"}var T6=Symbol.for("rtk-slice-createasyncthunk");function R6(e,t){return`${e}/${t}`}function A6({creators:e}={}){const t=e?.asyncThunk?.[T6];return function(i){const{name:o,reducerPath:l=o}=i;if(!o)throw new Error(gr(11));const u=(typeof i.reducers=="function"?i.reducers(D6()):i.reducers)||{},f=Object.keys(u),p={sliceCaseReducersByName:{},sliceCaseReducersByType:{},actionCreators:{},sliceMatchers:[]},h={addCase(T,I){const N=typeof T=="string"?T:T.type;if(!N)throw new Error(gr(12));if(N in p.sliceCaseReducersByType)throw new Error(gr(13));return p.sliceCaseReducersByType[N]=I,h},addMatcher(T,I){return p.sliceMatchers.push({matcher:T,reducer:I}),h},exposeAction(T,I){return p.actionCreators[T]=I,h},exposeCaseReducer(T,I){return p.sliceCaseReducersByName[T]=I,h}};f.forEach(T=>{const I=u[T],N={reducerName:T,type:R6(o,T),createNotation:typeof i.reducers=="function"};N6(I)?M6(N,I,h,t):k6(N,I,h)});function y(){const[T={},I=[],N=void 0]=typeof i.extraReducers=="function"?uA(i.extraReducers):[i.extraReducers],A={...T,...p.sliceCaseReducersByType};return b6(i.initialState,L=>{for(let U in A)L.addCase(U,A[U]);for(let U of p.sliceMatchers)L.addMatcher(U.matcher,U.reducer);for(let U of I)L.addMatcher(U.matcher,U.reducer);N&&L.addDefaultCase(N)})}const _=T=>T,v=new Map,b=new WeakMap;let x;function D(T,I){return x||(x=y()),x(T,I)}function R(){return x||(x=y()),x.getInitialState()}function k(T,I=!1){function N(L){let U=L[T];return typeof U>"u"&&I&&(U=tf(b,N,R)),U}function A(L=_){const U=tf(v,I,()=>new WeakMap);return tf(U,L,()=>{const H={};for(const[F,z]of Object.entries(i.selectors??{}))H[F]=I6(z,L,()=>tf(b,L,R),I);return H})}return{reducerPath:T,getSelectors:A,get selectors(){return A(N)},selectSlice:N}}const M={name:o,reducer:D,actions:p.actionCreators,caseReducers:p.sliceCaseReducersByName,getInitialState:R,...k(l),injectInto(T,{reducerPath:I,...N}={}){const A=I??l;return T.inject({reducerPath:A,reducer:D},N),{...M,...k(A,!0)}}};return M}}function I6(e,t,n,i){function o(l,...u){let f=t(l);return typeof f>"u"&&i&&(f=n()),e(f,...u)}return o.unwrapped=e,o}var Kn=A6();function D6(){function e(t,n){return{_reducerDefinitionType:"asyncThunk",payloadCreator:t,...n}}return e.withTypes=()=>e,{reducer(t){return Object.assign({[t.name](...n){return t(...n)}}[t.name],{_reducerDefinitionType:"reducer"})},preparedReducer(t,n){return{_reducerDefinitionType:"reducerWithPrepare",prepare:t,reducer:n}},asyncThunk:e}}function k6({type:e,reducerName:t,createNotation:n},i,o){let l,u;if("reducer"in i){if(n&&!O6(i))throw new Error(gr(17));l=i.reducer,u=i.prepare}else l=i;o.addCase(e,l).exposeCaseReducer(t,l).exposeAction(t,u?mr(e,u):mr(e))}function N6(e){return e._reducerDefinitionType==="asyncThunk"}function O6(e){return e._reducerDefinitionType==="reducerWithPrepare"}function M6({type:e,reducerName:t},n,i,o){if(!o)throw new Error(gr(18));const{payloadCreator:l,fulfilled:u,pending:f,rejected:p,settled:h,options:y}=n,_=o(e,l,y);i.exposeAction(t,_),u&&i.addCase(_.fulfilled,u),f&&i.addCase(_.pending,f),p&&i.addCase(_.rejected,p),h&&i.addMatcher(_.settled,h),i.exposeCaseReducer(t,{fulfilled:u||nf,pending:f||nf,rejected:p||nf,settled:h||nf})}function nf(){}function gr(e){return`Minified Redux Toolkit error #${e}; visit https://redux-toolkit.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `}const Ja=e=>e.session,_u=Ei([Ja],e=>{if(e.state==="fulfilled")return e.data?.id}),ir=oT,Je=aT,bu=C.createContext({refreshToken:()=>{},deleteToken:()=>Promise.reject("Not implemented")});var Uw={};const zw="@firebase/database",Bw="1.1.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let fA="";function L6(e){fA=e}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class j6{constructor(t){this.domStorage_=t,this.prefix_="firebase:"}set(t,n){n==null?this.domStorage_.removeItem(this.prefixedName_(t)):this.domStorage_.setItem(this.prefixedName_(t),$t(n))}get(t){const n=this.domStorage_.getItem(this.prefixedName_(t));return n==null?null:qc(n)}remove(t){this.domStorage_.removeItem(this.prefixedName_(t))}prefixedName_(t){return this.prefix_+t}toString(){return this.domStorage_.toString()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class P6{constructor(){this.cache_={},this.isInMemoryStorage=!0}set(t,n){n==null?delete this.cache_[t]:this.cache_[t]=n}get(t){return $r(this.cache_,t)?this.cache_[t]:null}remove(t){delete this.cache_[t]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const hA=function(e){try{if(typeof window<"u"&&typeof window[e]<"u"){const t=window[e];return t.setItem("firebase:sentinel","cache"),t.removeItem("firebase:sentinel"),new j6(t)}}catch{}return new P6},ao=hA("localStorage"),$6=hA("sessionStorage");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ea=new a_("@firebase/database"),U6=(function(){let e=1;return function(){return e++}})(),pA=function(e){const t=Zj(e),n=new Yj;n.update(t);const i=n.digest();return i_.encodeByteArray(i)},Su=function(...e){let t="";for(let n=0;n<e.length;n++){const i=e[n];Array.isArray(i)||i&&typeof i=="object"&&typeof i.length=="number"?t+=Su.apply(null,i):typeof i=="object"?t+=$t(i):t+=i,t+=" "}return t};let Oc=null,Hw=!0;const z6=function(e,t){he(!0,"Can't turn on custom loggers persistently."),Ea.logLevel=lt.VERBOSE,Oc=Ea.log.bind(Ea)},en=function(...e){if(Hw===!0&&(Hw=!1,Oc===null&&$6.get("logging_enabled")===!0&&z6()),Oc){const t=Su.apply(null,e);Oc(t)}},xu=function(e){return function(...t){en(e,...t)}},rv=function(...e){const t="FIREBASE INTERNAL ERROR: "+Su(...e);Ea.error(t)},bi=function(...e){const t=`FIREBASE FATAL ERROR: ${Su(...e)}`;throw Ea.error(t),new Error(t)},dn=function(...e){const t="FIREBASE WARNING: "+Su(...e);Ea.warn(t)},B6=function(){typeof window<"u"&&window.location&&window.location.protocol&&window.location.protocol.indexOf("https:")!==-1&&dn("Insecure Firebase access from a secure page. Please use https in calls to new Firebase().")},x_=function(e){return typeof e=="number"&&(e!==e||e===Number.POSITIVE_INFINITY||e===Number.NEGATIVE_INFINITY)},H6=function(e){if(document.readyState==="complete")e();else{let t=!1;const n=function(){if(!document.body){setTimeout(n,Math.floor(10));return}t||(t=!0,e())};document.addEventListener?(document.addEventListener("DOMContentLoaded",n,!1),window.addEventListener("load",n,!1)):document.attachEvent&&(document.attachEvent("onreadystatechange",()=>{document.readyState==="complete"&&n()}),window.attachEvent("onload",n))}},Ua="[MIN_NAME]",vo="[MAX_NAME]",To=function(e,t){if(e===t)return 0;if(e===Ua||t===vo)return-1;if(t===Ua||e===vo)return 1;{const n=Fw(e),i=Fw(t);return n!==null?i!==null?n-i===0?e.length-t.length:n-i:-1:i!==null?1:e<t?-1:1}},F6=function(e,t){return e===t?0:e<t?-1:1},ac=function(e,t){if(t&&e in t)return t[e];throw new Error("Missing required key ("+e+") in object: "+$t(t))},w_=function(e){if(typeof e!="object"||e===null)return $t(e);const t=[];for(const i in e)t.push(i);t.sort();let n="{";for(let i=0;i<t.length;i++)i!==0&&(n+=","),n+=$t(t[i]),n+=":",n+=w_(e[t[i]]);return n+="}",n},mA=function(e,t){const n=e.length;if(n<=t)return[e];const i=[];for(let o=0;o<n;o+=t)o+t>n?i.push(e.substring(o,n)):i.push(e.substring(o,o+t));return i};function nn(e,t){for(const n in e)e.hasOwnProperty(n)&&t(n,e[n])}const gA=function(e){he(!x_(e),"Invalid JSON number");const t=11,n=52,i=(1<<t-1)-1;let o,l,u,f,p;e===0?(l=0,u=0,o=1/e===-1/0?1:0):(o=e<0,e=Math.abs(e),e>=Math.pow(2,1-i)?(f=Math.min(Math.floor(Math.log(e)/Math.LN2),i),l=f+i,u=Math.round(e*Math.pow(2,n-f)-Math.pow(2,n))):(l=0,u=Math.round(e/Math.pow(2,1-i-n))));const h=[];for(p=n;p;p-=1)h.push(u%2?1:0),u=Math.floor(u/2);for(p=t;p;p-=1)h.push(l%2?1:0),l=Math.floor(l/2);h.push(o?1:0),h.reverse();const y=h.join("");let _="";for(p=0;p<64;p+=8){let v=parseInt(y.substr(p,8),2).toString(16);v.length===1&&(v="0"+v),_=_+v}return _.toLowerCase()},q6=function(){return!!(typeof window=="object"&&window.chrome&&window.chrome.extension&&!/^chrome/.test(window.location.href))},V6=function(){return typeof Windows=="object"&&typeof Windows.UI=="object"};function G6(e,t){let n="Unknown Error";e==="too_big"?n="The data requested exceeds the maximum size that can be accessed with a single request.":e==="permission_denied"?n="Client doesn't have permission to access the desired data.":e==="unavailable"&&(n="The service is unavailable");const i=new Error(e+" at "+t._path.toString()+": "+n);return i.code=e.toUpperCase(),i}const W6=new RegExp("^-?(0*)\\d{1,10}$"),Y6=-2147483648,Q6=2147483647,Fw=function(e){if(W6.test(e)){const t=Number(e);if(t>=Y6&&t<=Q6)return t}return null},el=function(e){try{e()}catch(t){setTimeout(()=>{const n=t.stack||"";throw dn("Exception was thrown by user callback.",n),t},Math.floor(0))}},K6=function(){return(typeof window=="object"&&window.navigator&&window.navigator.userAgent||"").search(/googlebot|google webmaster tools|bingbot|yahoo! slurp|baiduspider|yandexbot|duckduckbot/i)>=0},Mc=function(e,t){const n=setTimeout(e,t);return typeof n=="number"&&typeof Deno<"u"&&Deno.unrefTimer?Deno.unrefTimer(n):typeof n=="object"&&n.unref&&n.unref(),n};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class X6{constructor(t,n){this.appCheckProvider=n,this.appName=t.name,On(t)&&t.settings.appCheckToken&&(this.serverAppAppCheckToken=t.settings.appCheckToken),this.appCheck=n?.getImmediate({optional:!0}),this.appCheck||n?.get().then(i=>this.appCheck=i)}getToken(t){if(this.serverAppAppCheckToken){if(t)throw new Error("Attempted reuse of `FirebaseServerApp.appCheckToken` after previous usage failed.");return Promise.resolve({token:this.serverAppAppCheckToken})}return this.appCheck?this.appCheck.getToken(t):new Promise((n,i)=>{setTimeout(()=>{this.appCheck?this.getToken(t).then(n,i):n(null)},0)})}addTokenChangeListener(t){this.appCheckProvider?.get().then(n=>n.addTokenListener(t))}notifyForInvalidToken(){dn(`Provided AppCheck credentials for the app named "${this.appName}" are invalid. This usually indicates your app was not initialized correctly.`)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Z6{constructor(t,n,i){this.appName_=t,this.firebaseOptions_=n,this.authProvider_=i,this.auth_=null,this.auth_=i.getImmediate({optional:!0}),this.auth_||i.onInit(o=>this.auth_=o)}getToken(t){return this.auth_?this.auth_.getToken(t).catch(n=>n&&n.code==="auth/token-not-initialized"?(en("Got auth/token-not-initialized error.  Treating as null token."),null):Promise.reject(n)):new Promise((n,i)=>{setTimeout(()=>{this.auth_?this.getToken(t).then(n,i):n(null)},0)})}addTokenChangeListener(t){this.auth_?this.auth_.addAuthTokenListener(t):this.authProvider_.get().then(n=>n.addAuthTokenListener(t))}removeTokenChangeListener(t){this.authProvider_.get().then(n=>n.removeAuthTokenListener(t))}notifyForInvalidToken(){let t='Provided authentication credentials for the app named "'+this.appName_+'" are invalid. This usually indicates your app was not initialized correctly. ';"credential"in this.firebaseOptions_?t+='Make sure the "credential" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':"serviceAccount"in this.firebaseOptions_?t+='Make sure the "serviceAccount" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':t+='Make sure the "apiKey" and "databaseURL" properties provided to initializeApp() match the values provided for your app at https://console.firebase.google.com/.',dn(t)}}class Tf{constructor(t){this.accessToken=t}getToken(t){return Promise.resolve({accessToken:this.accessToken})}addTokenChangeListener(t){t(this.accessToken)}removeTokenChangeListener(t){}notifyForInvalidToken(){}}Tf.OWNER="owner";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const E_="5",yA="v",vA="s",_A="r",bA="f",SA=/(console\.firebase|firebase-console-\w+\.corp|firebase\.corp)\.google\.com/,xA="ls",wA="p",iv="ac",EA="websocket",CA="long_polling";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class TA{constructor(t,n,i,o,l=!1,u="",f=!1,p=!1,h=null){this.secure=n,this.namespace=i,this.webSocketOnly=o,this.nodeAdmin=l,this.persistenceKey=u,this.includeNamespaceInQueryParams=f,this.isUsingEmulator=p,this.emulatorOptions=h,this._host=t.toLowerCase(),this._domain=this._host.substr(this._host.indexOf(".")+1),this.internalHost=ao.get("host:"+t)||this._host}isCacheableHost(){return this.internalHost.substr(0,2)==="s-"}isCustomHost(){return this._domain!=="firebaseio.com"&&this._domain!=="firebaseio-demo.com"}get host(){return this._host}set host(t){t!==this.internalHost&&(this.internalHost=t,this.isCacheableHost()&&ao.set("host:"+this._host,this.internalHost))}toString(){let t=this.toURLString();return this.persistenceKey&&(t+="<"+this.persistenceKey+">"),t}toURLString(){const t=this.secure?"https://":"http://",n=this.includeNamespaceInQueryParams?`?ns=${this.namespace}`:"";return`${t}${this.host}/${n}`}}function J6(e){return e.host!==e.internalHost||e.isCustomHost()||e.includeNamespaceInQueryParams}function RA(e,t,n){he(typeof t=="string","typeof type must == string"),he(typeof n=="object","typeof params must == object");let i;if(t===EA)i=(e.secure?"wss://":"ws://")+e.internalHost+"/.ws?";else if(t===CA)i=(e.secure?"https://":"http://")+e.internalHost+"/.lp?";else throw new Error("Unknown connection type: "+t);J6(e)&&(n.ns=e.namespace);const o=[];return nn(n,(l,u)=>{o.push(l+"="+u)}),i+o.join("&")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class e3{constructor(){this.counters_={}}incrementCounter(t,n=1){$r(this.counters_,t)||(this.counters_[t]=0),this.counters_[t]+=n}get(){return Aj(this.counters_)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Jg={},ey={};function C_(e){const t=e.toString();return Jg[t]||(Jg[t]=new e3),Jg[t]}function t3(e,t){const n=e.toString();return ey[n]||(ey[n]=t()),ey[n]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class n3{constructor(t){this.onMessage_=t,this.pendingResponses=[],this.currentResponseNum=0,this.closeAfterResponse=-1,this.onClose=null}closeAfter(t,n){this.closeAfterResponse=t,this.onClose=n,this.closeAfterResponse<this.currentResponseNum&&(this.onClose(),this.onClose=null)}handleResponse(t,n){for(this.pendingResponses[t]=n;this.pendingResponses[this.currentResponseNum];){const i=this.pendingResponses[this.currentResponseNum];delete this.pendingResponses[this.currentResponseNum];for(let o=0;o<i.length;++o)i[o]&&el(()=>{this.onMessage_(i[o])});if(this.currentResponseNum===this.closeAfterResponse){this.onClose&&(this.onClose(),this.onClose=null);break}this.currentResponseNum++}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const qw="start",r3="close",i3="pLPCommand",s3="pRTLPCB",AA="id",IA="pw",DA="ser",o3="cb",a3="seg",l3="ts",c3="d",u3="dframe",kA=1870,NA=30,d3=kA-NA,f3=25e3,h3=3e4;class Sa{constructor(t,n,i,o,l,u,f){this.connId=t,this.repoInfo=n,this.applicationId=i,this.appCheckToken=o,this.authToken=l,this.transportSessionId=u,this.lastSessionId=f,this.bytesSent=0,this.bytesReceived=0,this.everConnected_=!1,this.log_=xu(t),this.stats_=C_(n),this.urlFn=p=>(this.appCheckToken&&(p[iv]=this.appCheckToken),RA(n,CA,p))}open(t,n){this.curSegmentNum=0,this.onDisconnect_=n,this.myPacketOrderer=new n3(t),this.isClosed_=!1,this.connectTimeoutTimer_=setTimeout(()=>{this.log_("Timed out trying to connect."),this.onClosed_(),this.connectTimeoutTimer_=null},Math.floor(h3)),H6(()=>{if(this.isClosed_)return;this.scriptTagHolder=new T_((...l)=>{const[u,f,p,h,y]=l;if(this.incrementIncomingBytes_(l),!!this.scriptTagHolder)if(this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null),this.everConnected_=!0,u===qw)this.id=f,this.password=p;else if(u===r3)f?(this.scriptTagHolder.sendNewPolls=!1,this.myPacketOrderer.closeAfter(f,()=>{this.onClosed_()})):this.onClosed_();else throw new Error("Unrecognized command received: "+u)},(...l)=>{const[u,f]=l;this.incrementIncomingBytes_(l),this.myPacketOrderer.handleResponse(u,f)},()=>{this.onClosed_()},this.urlFn);const i={};i[qw]="t",i[DA]=Math.floor(Math.random()*1e8),this.scriptTagHolder.uniqueCallbackIdentifier&&(i[o3]=this.scriptTagHolder.uniqueCallbackIdentifier),i[yA]=E_,this.transportSessionId&&(i[vA]=this.transportSessionId),this.lastSessionId&&(i[xA]=this.lastSessionId),this.applicationId&&(i[wA]=this.applicationId),this.appCheckToken&&(i[iv]=this.appCheckToken),typeof location<"u"&&location.hostname&&SA.test(location.hostname)&&(i[_A]=bA);const o=this.urlFn(i);this.log_("Connecting via long-poll to "+o),this.scriptTagHolder.addTag(o,()=>{})})}start(){this.scriptTagHolder.startLongPoll(this.id,this.password),this.addDisconnectPingFrame(this.id,this.password)}static forceAllow(){Sa.forceAllow_=!0}static forceDisallow(){Sa.forceDisallow_=!0}static isAvailable(){return Sa.forceAllow_?!0:!Sa.forceDisallow_&&typeof document<"u"&&document.createElement!=null&&!q6()&&!V6()}markConnectionHealthy(){}shutdown_(){this.isClosed_=!0,this.scriptTagHolder&&(this.scriptTagHolder.close(),this.scriptTagHolder=null),this.myDisconnFrame&&(document.body.removeChild(this.myDisconnFrame),this.myDisconnFrame=null),this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null)}onClosed_(){this.isClosed_||(this.log_("Longpoll is closing itself"),this.shutdown_(),this.onDisconnect_&&(this.onDisconnect_(this.everConnected_),this.onDisconnect_=null))}close(){this.isClosed_||(this.log_("Longpoll is being closed."),this.shutdown_())}send(t){const n=$t(t);this.bytesSent+=n.length,this.stats_.incrementCounter("bytes_sent",n.length);const i=fR(n),o=mA(i,d3);for(let l=0;l<o.length;l++)this.scriptTagHolder.enqueueSegment(this.curSegmentNum,o.length,o[l]),this.curSegmentNum++}addDisconnectPingFrame(t,n){this.myDisconnFrame=document.createElement("iframe");const i={};i[u3]="t",i[AA]=t,i[IA]=n,this.myDisconnFrame.src=this.urlFn(i),this.myDisconnFrame.style.display="none",document.body.appendChild(this.myDisconnFrame)}incrementIncomingBytes_(t){const n=$t(t).length;this.bytesReceived+=n,this.stats_.incrementCounter("bytes_received",n)}}class T_{constructor(t,n,i,o){this.onDisconnect=i,this.urlFn=o,this.outstandingRequests=new Set,this.pendingSegs=[],this.currentSerial=Math.floor(Math.random()*1e8),this.sendNewPolls=!0;{this.uniqueCallbackIdentifier=U6(),window[i3+this.uniqueCallbackIdentifier]=t,window[s3+this.uniqueCallbackIdentifier]=n,this.myIFrame=T_.createIFrame_();let l="";this.myIFrame.src&&this.myIFrame.src.substr(0,11)==="javascript:"&&(l='<script>document.domain="'+document.domain+'";<\/script>');const u="<html><body>"+l+"</body></html>";try{this.myIFrame.doc.open(),this.myIFrame.doc.write(u),this.myIFrame.doc.close()}catch(f){en("frame writing exception"),f.stack&&en(f.stack),en(f)}}}static createIFrame_(){const t=document.createElement("iframe");if(t.style.display="none",document.body){document.body.appendChild(t);try{t.contentWindow.document||en("No IE domain setting required")}catch{const i=document.domain;t.src="javascript:void((function(){document.open();document.domain='"+i+"';document.close();})())"}}else throw"Document body has not initialized. Wait to initialize Firebase until after the document is ready.";return t.contentDocument?t.doc=t.contentDocument:t.contentWindow?t.doc=t.contentWindow.document:t.document&&(t.doc=t.document),t}close(){this.alive=!1,this.myIFrame&&(this.myIFrame.doc.body.textContent="",setTimeout(()=>{this.myIFrame!==null&&(document.body.removeChild(this.myIFrame),this.myIFrame=null)},Math.floor(0)));const t=this.onDisconnect;t&&(this.onDisconnect=null,t())}startLongPoll(t,n){for(this.myID=t,this.myPW=n,this.alive=!0;this.newRequest_(););}newRequest_(){if(this.alive&&this.sendNewPolls&&this.outstandingRequests.size<(this.pendingSegs.length>0?2:1)){this.currentSerial++;const t={};t[AA]=this.myID,t[IA]=this.myPW,t[DA]=this.currentSerial;let n=this.urlFn(t),i="",o=0;for(;this.pendingSegs.length>0&&this.pendingSegs[0].d.length+NA+i.length<=kA;){const u=this.pendingSegs.shift();i=i+"&"+a3+o+"="+u.seg+"&"+l3+o+"="+u.ts+"&"+c3+o+"="+u.d,o++}return n=n+i,this.addLongPollTag_(n,this.currentSerial),!0}else return!1}enqueueSegment(t,n,i){this.pendingSegs.push({seg:t,ts:n,d:i}),this.alive&&this.newRequest_()}addLongPollTag_(t,n){this.outstandingRequests.add(n);const i=()=>{this.outstandingRequests.delete(n),this.newRequest_()},o=setTimeout(i,Math.floor(f3)),l=()=>{clearTimeout(o),i()};this.addTag(t,l)}addTag(t,n){setTimeout(()=>{try{if(!this.sendNewPolls)return;const i=this.myIFrame.doc.createElement("script");i.type="text/javascript",i.async=!0,i.src=t,i.onload=i.onreadystatechange=function(){const o=i.readyState;(!o||o==="loaded"||o==="complete")&&(i.onload=i.onreadystatechange=null,i.parentNode&&i.parentNode.removeChild(i),n())},i.onerror=()=>{en("Long-poll script failed to load: "+t),this.sendNewPolls=!1,this.close()},this.myIFrame.doc.body.appendChild(i)}catch{}},Math.floor(1))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const p3=16384,m3=45e3;let Jf=null;typeof MozWebSocket<"u"?Jf=MozWebSocket:typeof WebSocket<"u"&&(Jf=WebSocket);class ur{constructor(t,n,i,o,l,u,f){this.connId=t,this.applicationId=i,this.appCheckToken=o,this.authToken=l,this.keepaliveTimer=null,this.frames=null,this.totalFrames=0,this.bytesSent=0,this.bytesReceived=0,this.log_=xu(this.connId),this.stats_=C_(n),this.connURL=ur.connectionURL_(n,u,f,o,i),this.nodeAdmin=n.nodeAdmin}static connectionURL_(t,n,i,o,l){const u={};return u[yA]=E_,typeof location<"u"&&location.hostname&&SA.test(location.hostname)&&(u[_A]=bA),n&&(u[vA]=n),i&&(u[xA]=i),o&&(u[iv]=o),l&&(u[wA]=l),RA(t,EA,u)}open(t,n){this.onDisconnect=n,this.onMessage=t,this.log_("Websocket connecting to "+this.connURL),this.everConnected_=!1,ao.set("previous_websocket_failure",!0);try{let i;Bj(),this.mySock=new Jf(this.connURL,[],i)}catch(i){this.log_("Error instantiating WebSocket.");const o=i.message||i.data;o&&this.log_(o),this.onClosed_();return}this.mySock.onopen=()=>{this.log_("Websocket connected."),this.everConnected_=!0},this.mySock.onclose=()=>{this.log_("Websocket connection was disconnected."),this.mySock=null,this.onClosed_()},this.mySock.onmessage=i=>{this.handleIncomingFrame(i)},this.mySock.onerror=i=>{this.log_("WebSocket error.  Closing connection.");const o=i.message||i.data;o&&this.log_(o),this.onClosed_()}}start(){}static forceDisallow(){ur.forceDisallow_=!0}static isAvailable(){let t=!1;if(typeof navigator<"u"&&navigator.userAgent){const n=/Android ([0-9]{0,}\.[0-9]{0,})/,i=navigator.userAgent.match(n);i&&i.length>1&&parseFloat(i[1])<4.4&&(t=!0)}return!t&&Jf!==null&&!ur.forceDisallow_}static previouslyFailed(){return ao.isInMemoryStorage||ao.get("previous_websocket_failure")===!0}markConnectionHealthy(){ao.remove("previous_websocket_failure")}appendFrame_(t){if(this.frames.push(t),this.frames.length===this.totalFrames){const n=this.frames.join("");this.frames=null;const i=qc(n);this.onMessage(i)}}handleNewFrameCount_(t){this.totalFrames=t,this.frames=[]}extractFrameCount_(t){if(he(this.frames===null,"We already have a frame buffer"),t.length<=6){const n=Number(t);if(!isNaN(n))return this.handleNewFrameCount_(n),null}return this.handleNewFrameCount_(1),t}handleIncomingFrame(t){if(this.mySock===null)return;const n=t.data;if(this.bytesReceived+=n.length,this.stats_.incrementCounter("bytes_received",n.length),this.resetKeepAlive(),this.frames!==null)this.appendFrame_(n);else{const i=this.extractFrameCount_(n);i!==null&&this.appendFrame_(i)}}send(t){this.resetKeepAlive();const n=$t(t);this.bytesSent+=n.length,this.stats_.incrementCounter("bytes_sent",n.length);const i=mA(n,p3);i.length>1&&this.sendString_(String(i.length));for(let o=0;o<i.length;o++)this.sendString_(i[o])}shutdown_(){this.isClosed_=!0,this.keepaliveTimer&&(clearInterval(this.keepaliveTimer),this.keepaliveTimer=null),this.mySock&&(this.mySock.close(),this.mySock=null)}onClosed_(){this.isClosed_||(this.log_("WebSocket is closing itself"),this.shutdown_(),this.onDisconnect&&(this.onDisconnect(this.everConnected_),this.onDisconnect=null))}close(){this.isClosed_||(this.log_("WebSocket is being closed"),this.shutdown_())}resetKeepAlive(){clearInterval(this.keepaliveTimer),this.keepaliveTimer=setInterval(()=>{this.mySock&&this.sendString_("0"),this.resetKeepAlive()},Math.floor(m3))}sendString_(t){try{this.mySock.send(t)}catch(n){this.log_("Exception thrown from WebSocket.send():",n.message||n.data,"Closing connection."),setTimeout(this.onClosed_.bind(this),0)}}}ur.responsesRequiredToBeHealthy=2;ur.healthyTimeout=3e4;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Jc{static get ALL_TRANSPORTS(){return[Sa,ur]}static get IS_TRANSPORT_INITIALIZED(){return this.globalTransportInitialized_}constructor(t){this.initTransports_(t)}initTransports_(t){const n=ur&&ur.isAvailable();let i=n&&!ur.previouslyFailed();if(t.webSocketOnly&&(n||dn("wss:// URL used, but browser isn't known to support websockets.  Trying anyway."),i=!0),i)this.transports_=[ur];else{const o=this.transports_=[];for(const l of Jc.ALL_TRANSPORTS)l&&l.isAvailable()&&o.push(l);Jc.globalTransportInitialized_=!0}}initialTransport(){if(this.transports_.length>0)return this.transports_[0];throw new Error("No transports available")}upgradeTransport(){return this.transports_.length>1?this.transports_[1]:null}}Jc.globalTransportInitialized_=!1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const g3=6e4,y3=5e3,v3=10*1024,_3=100*1024,ty="t",Vw="d",b3="s",Gw="r",S3="e",Ww="o",Yw="a",Qw="n",Kw="p",x3="h";class w3{constructor(t,n,i,o,l,u,f,p,h,y){this.id=t,this.repoInfo_=n,this.applicationId_=i,this.appCheckToken_=o,this.authToken_=l,this.onMessage_=u,this.onReady_=f,this.onDisconnect_=p,this.onKill_=h,this.lastSessionId=y,this.connectionCount=0,this.pendingDataMessages=[],this.state_=0,this.log_=xu("c:"+this.id+":"),this.transportManager_=new Jc(n),this.log_("Connection created"),this.start_()}start_(){const t=this.transportManager_.initialTransport();this.conn_=new t(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,null,this.lastSessionId),this.primaryResponsesRequired_=t.responsesRequiredToBeHealthy||0;const n=this.connReceiver_(this.conn_),i=this.disconnReceiver_(this.conn_);this.tx_=this.conn_,this.rx_=this.conn_,this.secondaryConn_=null,this.isHealthy_=!1,setTimeout(()=>{this.conn_&&this.conn_.open(n,i)},Math.floor(0));const o=t.healthyTimeout||0;o>0&&(this.healthyTimeout_=Mc(()=>{this.healthyTimeout_=null,this.isHealthy_||(this.conn_&&this.conn_.bytesReceived>_3?(this.log_("Connection exceeded healthy timeout but has received "+this.conn_.bytesReceived+" bytes.  Marking connection healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()):this.conn_&&this.conn_.bytesSent>v3?this.log_("Connection exceeded healthy timeout but has sent "+this.conn_.bytesSent+" bytes.  Leaving connection alive."):(this.log_("Closing unhealthy connection after timeout."),this.close()))},Math.floor(o)))}nextTransportId_(){return"c:"+this.id+":"+this.connectionCount++}disconnReceiver_(t){return n=>{t===this.conn_?this.onConnectionLost_(n):t===this.secondaryConn_?(this.log_("Secondary connection lost."),this.onSecondaryConnectionLost_()):this.log_("closing an old connection")}}connReceiver_(t){return n=>{this.state_!==2&&(t===this.rx_?this.onPrimaryMessageReceived_(n):t===this.secondaryConn_?this.onSecondaryMessageReceived_(n):this.log_("message on old connection"))}}sendRequest(t){const n={t:"d",d:t};this.sendData_(n)}tryCleanupConnection(){this.tx_===this.secondaryConn_&&this.rx_===this.secondaryConn_&&(this.log_("cleaning up and promoting a connection: "+this.secondaryConn_.connId),this.conn_=this.secondaryConn_,this.secondaryConn_=null)}onSecondaryControl_(t){if(ty in t){const n=t[ty];n===Yw?this.upgradeIfSecondaryHealthy_():n===Gw?(this.log_("Got a reset on secondary, closing it"),this.secondaryConn_.close(),(this.tx_===this.secondaryConn_||this.rx_===this.secondaryConn_)&&this.close()):n===Ww&&(this.log_("got pong on secondary."),this.secondaryResponsesRequired_--,this.upgradeIfSecondaryHealthy_())}}onSecondaryMessageReceived_(t){const n=ac("t",t),i=ac("d",t);if(n==="c")this.onSecondaryControl_(i);else if(n==="d")this.pendingDataMessages.push(i);else throw new Error("Unknown protocol layer: "+n)}upgradeIfSecondaryHealthy_(){this.secondaryResponsesRequired_<=0?(this.log_("Secondary connection is healthy."),this.isHealthy_=!0,this.secondaryConn_.markConnectionHealthy(),this.proceedWithUpgrade_()):(this.log_("sending ping on secondary."),this.secondaryConn_.send({t:"c",d:{t:Kw,d:{}}}))}proceedWithUpgrade_(){this.secondaryConn_.start(),this.log_("sending client ack on secondary"),this.secondaryConn_.send({t:"c",d:{t:Yw,d:{}}}),this.log_("Ending transmission on primary"),this.conn_.send({t:"c",d:{t:Qw,d:{}}}),this.tx_=this.secondaryConn_,this.tryCleanupConnection()}onPrimaryMessageReceived_(t){const n=ac("t",t),i=ac("d",t);n==="c"?this.onControl_(i):n==="d"&&this.onDataMessage_(i)}onDataMessage_(t){this.onPrimaryResponse_(),this.onMessage_(t)}onPrimaryResponse_(){this.isHealthy_||(this.primaryResponsesRequired_--,this.primaryResponsesRequired_<=0&&(this.log_("Primary connection is healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()))}onControl_(t){const n=ac(ty,t);if(Vw in t){const i=t[Vw];if(n===x3){const o={...i};this.repoInfo_.isUsingEmulator&&(o.h=this.repoInfo_.host),this.onHandshake_(o)}else if(n===Qw){this.log_("recvd end transmission on primary"),this.rx_=this.secondaryConn_;for(let o=0;o<this.pendingDataMessages.length;++o)this.onDataMessage_(this.pendingDataMessages[o]);this.pendingDataMessages=[],this.tryCleanupConnection()}else n===b3?this.onConnectionShutdown_(i):n===Gw?this.onReset_(i):n===S3?rv("Server Error: "+i):n===Ww?(this.log_("got pong on primary."),this.onPrimaryResponse_(),this.sendPingOnPrimaryIfNecessary_()):rv("Unknown control packet command: "+n)}}onHandshake_(t){const n=t.ts,i=t.v,o=t.h;this.sessionId=t.s,this.repoInfo_.host=o,this.state_===0&&(this.conn_.start(),this.onConnectionEstablished_(this.conn_,n),E_!==i&&dn("Protocol version mismatch detected"),this.tryStartUpgrade_())}tryStartUpgrade_(){const t=this.transportManager_.upgradeTransport();t&&this.startUpgrade_(t)}startUpgrade_(t){this.secondaryConn_=new t(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,this.sessionId),this.secondaryResponsesRequired_=t.responsesRequiredToBeHealthy||0;const n=this.connReceiver_(this.secondaryConn_),i=this.disconnReceiver_(this.secondaryConn_);this.secondaryConn_.open(n,i),Mc(()=>{this.secondaryConn_&&(this.log_("Timed out trying to upgrade."),this.secondaryConn_.close())},Math.floor(g3))}onReset_(t){this.log_("Reset packet received.  New host: "+t),this.repoInfo_.host=t,this.state_===1?this.close():(this.closeConnections_(),this.start_())}onConnectionEstablished_(t,n){this.log_("Realtime connection established."),this.conn_=t,this.state_=1,this.onReady_&&(this.onReady_(n,this.sessionId),this.onReady_=null),this.primaryResponsesRequired_===0?(this.log_("Primary connection is healthy."),this.isHealthy_=!0):Mc(()=>{this.sendPingOnPrimaryIfNecessary_()},Math.floor(y3))}sendPingOnPrimaryIfNecessary_(){!this.isHealthy_&&this.state_===1&&(this.log_("sending ping on primary."),this.sendData_({t:"c",d:{t:Kw,d:{}}}))}onSecondaryConnectionLost_(){const t=this.secondaryConn_;this.secondaryConn_=null,(this.tx_===t||this.rx_===t)&&this.close()}onConnectionLost_(t){this.conn_=null,!t&&this.state_===0?(this.log_("Realtime connection failed."),this.repoInfo_.isCacheableHost()&&(ao.remove("host:"+this.repoInfo_.host),this.repoInfo_.internalHost=this.repoInfo_.host)):this.state_===1&&this.log_("Realtime connection lost."),this.close()}onConnectionShutdown_(t){this.log_("Connection shutdown command received. Shutting down..."),this.onKill_&&(this.onKill_(t),this.onKill_=null),this.onDisconnect_=null,this.close()}sendData_(t){if(this.state_!==1)throw"Connection is not connected";this.tx_.send(t)}close(){this.state_!==2&&(this.log_("Closing realtime connection."),this.state_=2,this.closeConnections_(),this.onDisconnect_&&(this.onDisconnect_(),this.onDisconnect_=null))}closeConnections_(){this.log_("Shutting down all connections"),this.conn_&&(this.conn_.close(),this.conn_=null),this.secondaryConn_&&(this.secondaryConn_.close(),this.secondaryConn_=null),this.healthyTimeout_&&(clearTimeout(this.healthyTimeout_),this.healthyTimeout_=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class OA{put(t,n,i,o){}merge(t,n,i,o){}refreshAuthToken(t){}refreshAppCheckToken(t){}onDisconnectPut(t,n,i){}onDisconnectMerge(t,n,i){}onDisconnectCancel(t,n){}reportStats(t){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class MA{constructor(t){this.allowedEvents_=t,this.listeners_={},he(Array.isArray(t)&&t.length>0,"Requires a non-empty array")}trigger(t,...n){if(Array.isArray(this.listeners_[t])){const i=[...this.listeners_[t]];for(let o=0;o<i.length;o++)i[o].callback.apply(i[o].context,n)}}on(t,n,i){this.validateEventType_(t),this.listeners_[t]=this.listeners_[t]||[],this.listeners_[t].push({callback:n,context:i});const o=this.getInitialEvent(t);o&&n.apply(i,o)}off(t,n,i){this.validateEventType_(t);const o=this.listeners_[t]||[];for(let l=0;l<o.length;l++)if(o[l].callback===n&&(!i||i===o[l].context)){o.splice(l,1);return}}validateEventType_(t){he(this.allowedEvents_.find(n=>n===t),"Unknown event: "+t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class eh extends MA{static getInstance(){return new eh}constructor(){super(["online"]),this.online_=!0,typeof window<"u"&&typeof window.addEventListener<"u"&&!o_()&&(window.addEventListener("online",()=>{this.online_||(this.online_=!0,this.trigger("online",!0))},!1),window.addEventListener("offline",()=>{this.online_&&(this.online_=!1,this.trigger("online",!1))},!1))}getInitialEvent(t){return he(t==="online","Unknown event type: "+t),[this.online_]}currentlyOnline(){return this.online_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Xw=32,Zw=768;class ct{constructor(t,n){if(n===void 0){this.pieces_=t.split("/");let i=0;for(let o=0;o<this.pieces_.length;o++)this.pieces_[o].length>0&&(this.pieces_[i]=this.pieces_[o],i++);this.pieces_.length=i,this.pieceNum_=0}else this.pieces_=t,this.pieceNum_=n}toString(){let t="";for(let n=this.pieceNum_;n<this.pieces_.length;n++)this.pieces_[n]!==""&&(t+="/"+this.pieces_[n]);return t||"/"}}function Ke(){return new ct("")}function Fe(e){return e.pieceNum_>=e.pieces_.length?null:e.pieces_[e.pieceNum_]}function xs(e){return e.pieces_.length-e.pieceNum_}function ht(e){let t=e.pieceNum_;return t<e.pieces_.length&&t++,new ct(e.pieces_,t)}function R_(e){return e.pieceNum_<e.pieces_.length?e.pieces_[e.pieces_.length-1]:null}function E3(e){let t="";for(let n=e.pieceNum_;n<e.pieces_.length;n++)e.pieces_[n]!==""&&(t+="/"+encodeURIComponent(String(e.pieces_[n])));return t||"/"}function eu(e,t=0){return e.pieces_.slice(e.pieceNum_+t)}function LA(e){if(e.pieceNum_>=e.pieces_.length)return null;const t=[];for(let n=e.pieceNum_;n<e.pieces_.length-1;n++)t.push(e.pieces_[n]);return new ct(t,0)}function Rt(e,t){const n=[];for(let i=e.pieceNum_;i<e.pieces_.length;i++)n.push(e.pieces_[i]);if(t instanceof ct)for(let i=t.pieceNum_;i<t.pieces_.length;i++)n.push(t.pieces_[i]);else{const i=t.split("/");for(let o=0;o<i.length;o++)i[o].length>0&&n.push(i[o])}return new ct(n,0)}function We(e){return e.pieceNum_>=e.pieces_.length}function un(e,t){const n=Fe(e),i=Fe(t);if(n===null)return t;if(n===i)return un(ht(e),ht(t));throw new Error("INTERNAL ERROR: innerPath ("+t+") is not within outerPath ("+e+")")}function C3(e,t){const n=eu(e,0),i=eu(t,0);for(let o=0;o<n.length&&o<i.length;o++){const l=To(n[o],i[o]);if(l!==0)return l}return n.length===i.length?0:n.length<i.length?-1:1}function A_(e,t){if(xs(e)!==xs(t))return!1;for(let n=e.pieceNum_,i=t.pieceNum_;n<=e.pieces_.length;n++,i++)if(e.pieces_[n]!==t.pieces_[i])return!1;return!0}function Xn(e,t){let n=e.pieceNum_,i=t.pieceNum_;if(xs(e)>xs(t))return!1;for(;n<e.pieces_.length;){if(e.pieces_[n]!==t.pieces_[i])return!1;++n,++i}return!0}class T3{constructor(t,n){this.errorPrefix_=n,this.parts_=eu(t,0),this.byteLength_=Math.max(1,this.parts_.length);for(let i=0;i<this.parts_.length;i++)this.byteLength_+=Bh(this.parts_[i]);jA(this)}}function R3(e,t){e.parts_.length>0&&(e.byteLength_+=1),e.parts_.push(t),e.byteLength_+=Bh(t),jA(e)}function A3(e){const t=e.parts_.pop();e.byteLength_-=Bh(t),e.parts_.length>0&&(e.byteLength_-=1)}function jA(e){if(e.byteLength_>Zw)throw new Error(e.errorPrefix_+"has a key path longer than "+Zw+" bytes ("+e.byteLength_+").");if(e.parts_.length>Xw)throw new Error(e.errorPrefix_+"path specified exceeds the maximum depth that can be written ("+Xw+") or object contains a cycle "+ro(e))}function ro(e){return e.parts_.length===0?"":"in property '"+e.parts_.join(".")+"'"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class I_ extends MA{static getInstance(){return new I_}constructor(){super(["visible"]);let t,n;typeof document<"u"&&typeof document.addEventListener<"u"&&(typeof document.hidden<"u"?(n="visibilitychange",t="hidden"):typeof document.mozHidden<"u"?(n="mozvisibilitychange",t="mozHidden"):typeof document.msHidden<"u"?(n="msvisibilitychange",t="msHidden"):typeof document.webkitHidden<"u"&&(n="webkitvisibilitychange",t="webkitHidden")),this.visible_=!0,n&&document.addEventListener(n,()=>{const i=!document[t];i!==this.visible_&&(this.visible_=i,this.trigger("visible",i))},!1)}getInitialEvent(t){return he(t==="visible","Unknown event type: "+t),[this.visible_]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const lc=1e3,I3=300*1e3,Jw=30*1e3,D3=1.3,k3=3e4,N3="server_kill",eE=3;class gi extends OA{constructor(t,n,i,o,l,u,f,p){if(super(),this.repoInfo_=t,this.applicationId_=n,this.onDataUpdate_=i,this.onConnectStatus_=o,this.onServerInfoUpdate_=l,this.authTokenProvider_=u,this.appCheckTokenProvider_=f,this.authOverride_=p,this.id=gi.nextPersistentConnectionId_++,this.log_=xu("p:"+this.id+":"),this.interruptReasons_={},this.listens=new Map,this.outstandingPuts_=[],this.outstandingGets_=[],this.outstandingPutCount_=0,this.outstandingGetCount_=0,this.onDisconnectRequestQueue_=[],this.connected_=!1,this.reconnectDelay_=lc,this.maxReconnectDelay_=I3,this.securityDebugCallback_=null,this.lastSessionId=null,this.establishConnectionTimer_=null,this.visible_=!1,this.requestCBHash_={},this.requestNumber_=0,this.realtime_=null,this.authToken_=null,this.appCheckToken_=null,this.forceTokenRefresh_=!1,this.invalidAuthTokenCount_=0,this.invalidAppCheckTokenCount_=0,this.firstConnection_=!0,this.lastConnectionAttemptTime_=null,this.lastConnectionEstablishedTime_=null,p)throw new Error("Auth override specified in options, but not supported on non Node.js platforms");I_.getInstance().on("visible",this.onVisible_,this),t.host.indexOf("fblocal")===-1&&eh.getInstance().on("online",this.onOnline_,this)}sendRequest(t,n,i){const o=++this.requestNumber_,l={r:o,a:t,b:n};this.log_($t(l)),he(this.connected_,"sendRequest call when we're not connected not allowed."),this.realtime_.sendRequest(l),i&&(this.requestCBHash_[o]=i)}get(t){this.initConnection_();const n=new mu,o={action:"g",request:{p:t._path.toString(),q:t._queryObject},onComplete:u=>{const f=u.d;u.s==="ok"?n.resolve(f):n.reject(f)}};this.outstandingGets_.push(o),this.outstandingGetCount_++;const l=this.outstandingGets_.length-1;return this.connected_&&this.sendGet_(l),n.promise}listen(t,n,i,o){this.initConnection_();const l=t._queryIdentifier,u=t._path.toString();this.log_("Listen called for "+u+" "+l),this.listens.has(u)||this.listens.set(u,new Map),he(t._queryParams.isDefault()||!t._queryParams.loadsAllData(),"listen() called for non-default but complete query"),he(!this.listens.get(u).has(l),"listen() called twice for same path/queryId.");const f={onComplete:o,hashFn:n,query:t,tag:i};this.listens.get(u).set(l,f),this.connected_&&this.sendListen_(f)}sendGet_(t){const n=this.outstandingGets_[t];this.sendRequest("g",n.request,i=>{delete this.outstandingGets_[t],this.outstandingGetCount_--,this.outstandingGetCount_===0&&(this.outstandingGets_=[]),n.onComplete&&n.onComplete(i)})}sendListen_(t){const n=t.query,i=n._path.toString(),o=n._queryIdentifier;this.log_("Listen on "+i+" for "+o);const l={p:i},u="q";t.tag&&(l.q=n._queryObject,l.t=t.tag),l.h=t.hashFn(),this.sendRequest(u,l,f=>{const p=f.d,h=f.s;gi.warnOnListenWarnings_(p,n),(this.listens.get(i)&&this.listens.get(i).get(o))===t&&(this.log_("listen response",f),h!=="ok"&&this.removeListen_(i,o),t.onComplete&&t.onComplete(h,p))})}static warnOnListenWarnings_(t,n){if(t&&typeof t=="object"&&$r(t,"w")){const i=ja(t,"w");if(Array.isArray(i)&&~i.indexOf("no_index")){const o='".indexOn": "'+n._queryParams.getIndex().toString()+'"',l=n._path.toString();dn(`Using an unspecified index. Your data will be downloaded and filtered on the client. Consider adding ${o} at ${l} to your security rules for better performance.`)}}}refreshAuthToken(t){this.authToken_=t,this.log_("Auth token refreshed"),this.authToken_?this.tryAuth():this.connected_&&this.sendRequest("unauth",{},()=>{}),this.reduceReconnectDelayIfAdminCredential_(t)}reduceReconnectDelayIfAdminCredential_(t){(t&&t.length===40||Wj(t))&&(this.log_("Admin auth credential detected.  Reducing max reconnect time."),this.maxReconnectDelay_=Jw)}refreshAppCheckToken(t){this.appCheckToken_=t,this.log_("App check token refreshed"),this.appCheckToken_?this.tryAppCheck():this.connected_&&this.sendRequest("unappeck",{},()=>{})}tryAuth(){if(this.connected_&&this.authToken_){const t=this.authToken_,n=Gj(t)?"auth":"gauth",i={cred:t};this.authOverride_===null?i.noauth=!0:typeof this.authOverride_=="object"&&(i.authvar=this.authOverride_),this.sendRequest(n,i,o=>{const l=o.s,u=o.d||"error";this.authToken_===t&&(l==="ok"?this.invalidAuthTokenCount_=0:this.onAuthRevoked_(l,u))})}}tryAppCheck(){this.connected_&&this.appCheckToken_&&this.sendRequest("appcheck",{token:this.appCheckToken_},t=>{const n=t.s,i=t.d||"error";n==="ok"?this.invalidAppCheckTokenCount_=0:this.onAppCheckRevoked_(n,i)})}unlisten(t,n){const i=t._path.toString(),o=t._queryIdentifier;this.log_("Unlisten called for "+i+" "+o),he(t._queryParams.isDefault()||!t._queryParams.loadsAllData(),"unlisten() called for non-default but complete query"),this.removeListen_(i,o)&&this.connected_&&this.sendUnlisten_(i,o,t._queryObject,n)}sendUnlisten_(t,n,i,o){this.log_("Unlisten on "+t+" for "+n);const l={p:t},u="n";o&&(l.q=i,l.t=o),this.sendRequest(u,l)}onDisconnectPut(t,n,i){this.initConnection_(),this.connected_?this.sendOnDisconnect_("o",t,n,i):this.onDisconnectRequestQueue_.push({pathString:t,action:"o",data:n,onComplete:i})}onDisconnectMerge(t,n,i){this.initConnection_(),this.connected_?this.sendOnDisconnect_("om",t,n,i):this.onDisconnectRequestQueue_.push({pathString:t,action:"om",data:n,onComplete:i})}onDisconnectCancel(t,n){this.initConnection_(),this.connected_?this.sendOnDisconnect_("oc",t,null,n):this.onDisconnectRequestQueue_.push({pathString:t,action:"oc",data:null,onComplete:n})}sendOnDisconnect_(t,n,i,o){const l={p:n,d:i};this.log_("onDisconnect "+t,l),this.sendRequest(t,l,u=>{o&&setTimeout(()=>{o(u.s,u.d)},Math.floor(0))})}put(t,n,i,o){this.putInternal("p",t,n,i,o)}merge(t,n,i,o){this.putInternal("m",t,n,i,o)}putInternal(t,n,i,o,l){this.initConnection_();const u={p:n,d:i};l!==void 0&&(u.h=l),this.outstandingPuts_.push({action:t,request:u,onComplete:o}),this.outstandingPutCount_++;const f=this.outstandingPuts_.length-1;this.connected_?this.sendPut_(f):this.log_("Buffering put: "+n)}sendPut_(t){const n=this.outstandingPuts_[t].action,i=this.outstandingPuts_[t].request,o=this.outstandingPuts_[t].onComplete;this.outstandingPuts_[t].queued=this.connected_,this.sendRequest(n,i,l=>{this.log_(n+" response",l),delete this.outstandingPuts_[t],this.outstandingPutCount_--,this.outstandingPutCount_===0&&(this.outstandingPuts_=[]),o&&o(l.s,l.d)})}reportStats(t){if(this.connected_){const n={c:t};this.log_("reportStats",n),this.sendRequest("s",n,i=>{if(i.s!=="ok"){const l=i.d;this.log_("reportStats","Error sending stats: "+l)}})}}onDataMessage_(t){if("r"in t){this.log_("from server: "+$t(t));const n=t.r,i=this.requestCBHash_[n];i&&(delete this.requestCBHash_[n],i(t.b))}else{if("error"in t)throw"A server-side error has occurred: "+t.error;"a"in t&&this.onDataPush_(t.a,t.b)}}onDataPush_(t,n){this.log_("handleServerMessage",t,n),t==="d"?this.onDataUpdate_(n.p,n.d,!1,n.t):t==="m"?this.onDataUpdate_(n.p,n.d,!0,n.t):t==="c"?this.onListenRevoked_(n.p,n.q):t==="ac"?this.onAuthRevoked_(n.s,n.d):t==="apc"?this.onAppCheckRevoked_(n.s,n.d):t==="sd"?this.onSecurityDebugPacket_(n):rv("Unrecognized action received from server: "+$t(t)+`
Are you using the latest client?`)}onReady_(t,n){this.log_("connection ready"),this.connected_=!0,this.lastConnectionEstablishedTime_=new Date().getTime(),this.handleTimestamp_(t),this.lastSessionId=n,this.firstConnection_&&this.sendConnectStats_(),this.restoreState_(),this.firstConnection_=!1,this.onConnectStatus_(!0)}scheduleConnect_(t){he(!this.realtime_,"Scheduling a connect when we're already connected/ing?"),this.establishConnectionTimer_&&clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=setTimeout(()=>{this.establishConnectionTimer_=null,this.establishConnection_()},Math.floor(t))}initConnection_(){!this.realtime_&&this.firstConnection_&&this.scheduleConnect_(0)}onVisible_(t){t&&!this.visible_&&this.reconnectDelay_===this.maxReconnectDelay_&&(this.log_("Window became visible.  Reducing delay."),this.reconnectDelay_=lc,this.realtime_||this.scheduleConnect_(0)),this.visible_=t}onOnline_(t){t?(this.log_("Browser went online."),this.reconnectDelay_=lc,this.realtime_||this.scheduleConnect_(0)):(this.log_("Browser went offline.  Killing connection."),this.realtime_&&this.realtime_.close())}onRealtimeDisconnect_(){if(this.log_("data client disconnected"),this.connected_=!1,this.realtime_=null,this.cancelSentTransactions_(),this.requestCBHash_={},this.shouldReconnect_()){this.visible_?this.lastConnectionEstablishedTime_&&(new Date().getTime()-this.lastConnectionEstablishedTime_>k3&&(this.reconnectDelay_=lc),this.lastConnectionEstablishedTime_=null):(this.log_("Window isn't visible.  Delaying reconnect."),this.reconnectDelay_=this.maxReconnectDelay_,this.lastConnectionAttemptTime_=new Date().getTime());const t=Math.max(0,new Date().getTime()-this.lastConnectionAttemptTime_);let n=Math.max(0,this.reconnectDelay_-t);n=Math.random()*n,this.log_("Trying to reconnect in "+n+"ms"),this.scheduleConnect_(n),this.reconnectDelay_=Math.min(this.maxReconnectDelay_,this.reconnectDelay_*D3)}this.onConnectStatus_(!1)}async establishConnection_(){if(this.shouldReconnect_()){this.log_("Making a connection attempt"),this.lastConnectionAttemptTime_=new Date().getTime(),this.lastConnectionEstablishedTime_=null;const t=this.onDataMessage_.bind(this),n=this.onReady_.bind(this),i=this.onRealtimeDisconnect_.bind(this),o=this.id+":"+gi.nextConnectionId_++,l=this.lastSessionId;let u=!1,f=null;const p=function(){f?f.close():(u=!0,i())},h=function(_){he(f,"sendRequest call when we're not connected not allowed."),f.sendRequest(_)};this.realtime_={close:p,sendRequest:h};const y=this.forceTokenRefresh_;this.forceTokenRefresh_=!1;try{const[_,v]=await Promise.all([this.authTokenProvider_.getToken(y),this.appCheckTokenProvider_.getToken(y)]);u?en("getToken() completed but was canceled"):(en("getToken() completed. Creating connection."),this.authToken_=_&&_.accessToken,this.appCheckToken_=v&&v.token,f=new w3(o,this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,t,n,i,b=>{dn(b+" ("+this.repoInfo_.toString()+")"),this.interrupt(N3)},l))}catch(_){this.log_("Failed to get token: "+_),u||(this.repoInfo_.nodeAdmin&&dn(_),p())}}}interrupt(t){en("Interrupting connection for reason: "+t),this.interruptReasons_[t]=!0,this.realtime_?this.realtime_.close():(this.establishConnectionTimer_&&(clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=null),this.connected_&&this.onRealtimeDisconnect_())}resume(t){en("Resuming connection for reason: "+t),delete this.interruptReasons_[t],Fy(this.interruptReasons_)&&(this.reconnectDelay_=lc,this.realtime_||this.scheduleConnect_(0))}handleTimestamp_(t){const n=t-new Date().getTime();this.onServerInfoUpdate_({serverTimeOffset:n})}cancelSentTransactions_(){for(let t=0;t<this.outstandingPuts_.length;t++){const n=this.outstandingPuts_[t];n&&"h"in n.request&&n.queued&&(n.onComplete&&n.onComplete("disconnect"),delete this.outstandingPuts_[t],this.outstandingPutCount_--)}this.outstandingPutCount_===0&&(this.outstandingPuts_=[])}onListenRevoked_(t,n){let i;n?i=n.map(l=>w_(l)).join("$"):i="default";const o=this.removeListen_(t,i);o&&o.onComplete&&o.onComplete("permission_denied")}removeListen_(t,n){const i=new ct(t).toString();let o;if(this.listens.has(i)){const l=this.listens.get(i);o=l.get(n),l.delete(n),l.size===0&&this.listens.delete(i)}else o=void 0;return o}onAuthRevoked_(t,n){en("Auth token revoked: "+t+"/"+n),this.authToken_=null,this.forceTokenRefresh_=!0,this.realtime_.close(),(t==="invalid_token"||t==="permission_denied")&&(this.invalidAuthTokenCount_++,this.invalidAuthTokenCount_>=eE&&(this.reconnectDelay_=Jw,this.authTokenProvider_.notifyForInvalidToken()))}onAppCheckRevoked_(t,n){en("App check token revoked: "+t+"/"+n),this.appCheckToken_=null,this.forceTokenRefresh_=!0,(t==="invalid_token"||t==="permission_denied")&&(this.invalidAppCheckTokenCount_++,this.invalidAppCheckTokenCount_>=eE&&this.appCheckTokenProvider_.notifyForInvalidToken())}onSecurityDebugPacket_(t){this.securityDebugCallback_?this.securityDebugCallback_(t):"msg"in t&&console.log("FIREBASE: "+t.msg.replace(`
`,`
FIREBASE: `))}restoreState_(){this.tryAuth(),this.tryAppCheck();for(const t of this.listens.values())for(const n of t.values())this.sendListen_(n);for(let t=0;t<this.outstandingPuts_.length;t++)this.outstandingPuts_[t]&&this.sendPut_(t);for(;this.onDisconnectRequestQueue_.length;){const t=this.onDisconnectRequestQueue_.shift();this.sendOnDisconnect_(t.action,t.pathString,t.data,t.onComplete)}for(let t=0;t<this.outstandingGets_.length;t++)this.outstandingGets_[t]&&this.sendGet_(t)}sendConnectStats_(){const t={};let n="js";t["sdk."+n+"."+fA.replace(/\./g,"-")]=1,o_()?t["framework.cordova"]=1:_R()&&(t["framework.reactnative"]=1),this.reportStats(t)}shouldReconnect_(){const t=eh.getInstance().currentlyOnline();return Fy(this.interruptReasons_)&&t}}gi.nextPersistentConnectionId_=0;gi.nextConnectionId_=0;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qe{constructor(t,n){this.name=t,this.node=n}static Wrap(t,n){return new qe(t,n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kh{getCompare(){return this.compare.bind(this)}indexedValueChanged(t,n){const i=new qe(Ua,t),o=new qe(Ua,n);return this.compare(i,o)!==0}minPost(){return qe.MIN}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let rf;class PA extends Kh{static get __EMPTY_NODE(){return rf}static set __EMPTY_NODE(t){rf=t}compare(t,n){return To(t.name,n.name)}isDefinedOn(t){throw Wa("KeyIndex.isDefinedOn not expected to be called.")}indexedValueChanged(t,n){return!1}minPost(){return qe.MIN}maxPost(){return new qe(vo,rf)}makePost(t,n){return he(typeof t=="string","KeyIndex indexValue must always be a string."),new qe(t,rf)}toString(){return".key"}}const Ca=new PA;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sf{constructor(t,n,i,o,l=null){this.isReverse_=o,this.resultGenerator_=l,this.nodeStack_=[];let u=1;for(;!t.isEmpty();)if(t=t,u=n?i(t.key,n):1,o&&(u*=-1),u<0)this.isReverse_?t=t.left:t=t.right;else if(u===0){this.nodeStack_.push(t);break}else this.nodeStack_.push(t),this.isReverse_?t=t.right:t=t.left}getNext(){if(this.nodeStack_.length===0)return null;let t=this.nodeStack_.pop(),n;if(this.resultGenerator_?n=this.resultGenerator_(t.key,t.value):n={key:t.key,value:t.value},this.isReverse_)for(t=t.left;!t.isEmpty();)this.nodeStack_.push(t),t=t.right;else for(t=t.right;!t.isEmpty();)this.nodeStack_.push(t),t=t.left;return n}hasNext(){return this.nodeStack_.length>0}peek(){if(this.nodeStack_.length===0)return null;const t=this.nodeStack_[this.nodeStack_.length-1];return this.resultGenerator_?this.resultGenerator_(t.key,t.value):{key:t.key,value:t.value}}}class qt{constructor(t,n,i,o,l){this.key=t,this.value=n,this.color=i??qt.RED,this.left=o??Sn.EMPTY_NODE,this.right=l??Sn.EMPTY_NODE}copy(t,n,i,o,l){return new qt(t??this.key,n??this.value,i??this.color,o??this.left,l??this.right)}count(){return this.left.count()+1+this.right.count()}isEmpty(){return!1}inorderTraversal(t){return this.left.inorderTraversal(t)||!!t(this.key,this.value)||this.right.inorderTraversal(t)}reverseTraversal(t){return this.right.reverseTraversal(t)||t(this.key,this.value)||this.left.reverseTraversal(t)}min_(){return this.left.isEmpty()?this:this.left.min_()}minKey(){return this.min_().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(t,n,i){let o=this;const l=i(t,o.key);return l<0?o=o.copy(null,null,null,o.left.insert(t,n,i),null):l===0?o=o.copy(null,n,null,null,null):o=o.copy(null,null,null,null,o.right.insert(t,n,i)),o.fixUp_()}removeMin_(){if(this.left.isEmpty())return Sn.EMPTY_NODE;let t=this;return!t.left.isRed_()&&!t.left.left.isRed_()&&(t=t.moveRedLeft_()),t=t.copy(null,null,null,t.left.removeMin_(),null),t.fixUp_()}remove(t,n){let i,o;if(i=this,n(t,i.key)<0)!i.left.isEmpty()&&!i.left.isRed_()&&!i.left.left.isRed_()&&(i=i.moveRedLeft_()),i=i.copy(null,null,null,i.left.remove(t,n),null);else{if(i.left.isRed_()&&(i=i.rotateRight_()),!i.right.isEmpty()&&!i.right.isRed_()&&!i.right.left.isRed_()&&(i=i.moveRedRight_()),n(t,i.key)===0){if(i.right.isEmpty())return Sn.EMPTY_NODE;o=i.right.min_(),i=i.copy(o.key,o.value,null,null,i.right.removeMin_())}i=i.copy(null,null,null,null,i.right.remove(t,n))}return i.fixUp_()}isRed_(){return this.color}fixUp_(){let t=this;return t.right.isRed_()&&!t.left.isRed_()&&(t=t.rotateLeft_()),t.left.isRed_()&&t.left.left.isRed_()&&(t=t.rotateRight_()),t.left.isRed_()&&t.right.isRed_()&&(t=t.colorFlip_()),t}moveRedLeft_(){let t=this.colorFlip_();return t.right.left.isRed_()&&(t=t.copy(null,null,null,null,t.right.rotateRight_()),t=t.rotateLeft_(),t=t.colorFlip_()),t}moveRedRight_(){let t=this.colorFlip_();return t.left.left.isRed_()&&(t=t.rotateRight_(),t=t.colorFlip_()),t}rotateLeft_(){const t=this.copy(null,null,qt.RED,null,this.right.left);return this.right.copy(null,null,this.color,t,null)}rotateRight_(){const t=this.copy(null,null,qt.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,t)}colorFlip_(){const t=this.left.copy(null,null,!this.left.color,null,null),n=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,t,n)}checkMaxDepth_(){const t=this.check_();return Math.pow(2,t)<=this.count()+1}check_(){if(this.isRed_()&&this.left.isRed_())throw new Error("Red node has red child("+this.key+","+this.value+")");if(this.right.isRed_())throw new Error("Right child of ("+this.key+","+this.value+") is red");const t=this.left.check_();if(t!==this.right.check_())throw new Error("Black depths differ");return t+(this.isRed_()?0:1)}}qt.RED=!0;qt.BLACK=!1;class O3{copy(t,n,i,o,l){return this}insert(t,n,i){return new qt(t,n,null)}remove(t,n){return this}count(){return 0}isEmpty(){return!0}inorderTraversal(t){return!1}reverseTraversal(t){return!1}minKey(){return null}maxKey(){return null}check_(){return 0}isRed_(){return!1}}class Sn{constructor(t,n=Sn.EMPTY_NODE){this.comparator_=t,this.root_=n}insert(t,n){return new Sn(this.comparator_,this.root_.insert(t,n,this.comparator_).copy(null,null,qt.BLACK,null,null))}remove(t){return new Sn(this.comparator_,this.root_.remove(t,this.comparator_).copy(null,null,qt.BLACK,null,null))}get(t){let n,i=this.root_;for(;!i.isEmpty();){if(n=this.comparator_(t,i.key),n===0)return i.value;n<0?i=i.left:n>0&&(i=i.right)}return null}getPredecessorKey(t){let n,i=this.root_,o=null;for(;!i.isEmpty();)if(n=this.comparator_(t,i.key),n===0){if(i.left.isEmpty())return o?o.key:null;for(i=i.left;!i.right.isEmpty();)i=i.right;return i.key}else n<0?i=i.left:n>0&&(o=i,i=i.right);throw new Error("Attempted to find predecessor key for a nonexistent key.  What gives?")}isEmpty(){return this.root_.isEmpty()}count(){return this.root_.count()}minKey(){return this.root_.minKey()}maxKey(){return this.root_.maxKey()}inorderTraversal(t){return this.root_.inorderTraversal(t)}reverseTraversal(t){return this.root_.reverseTraversal(t)}getIterator(t){return new sf(this.root_,null,this.comparator_,!1,t)}getIteratorFrom(t,n){return new sf(this.root_,t,this.comparator_,!1,n)}getReverseIteratorFrom(t,n){return new sf(this.root_,t,this.comparator_,!0,n)}getReverseIterator(t){return new sf(this.root_,null,this.comparator_,!0,t)}}Sn.EMPTY_NODE=new O3;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function M3(e,t){return To(e.name,t.name)}function D_(e,t){return To(e,t)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let sv;function L3(e){sv=e}const $A=function(e){return typeof e=="number"?"number:"+gA(e):"string:"+e},UA=function(e){if(e.isLeafNode()){const t=e.val();he(typeof t=="string"||typeof t=="number"||typeof t=="object"&&$r(t,".sv"),"Priority must be a string or number.")}else he(e===sv||e.isEmpty(),"priority of unexpected type.");he(e===sv||e.getPriority().isEmpty(),"Priority nodes can't have a priority of their own.")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let tE;class Ht{static set __childrenNodeConstructor(t){tE=t}static get __childrenNodeConstructor(){return tE}constructor(t,n=Ht.__childrenNodeConstructor.EMPTY_NODE){this.value_=t,this.priorityNode_=n,this.lazyHash_=null,he(this.value_!==void 0&&this.value_!==null,"LeafNode shouldn't be created with null/undefined value."),UA(this.priorityNode_)}isLeafNode(){return!0}getPriority(){return this.priorityNode_}updatePriority(t){return new Ht(this.value_,t)}getImmediateChild(t){return t===".priority"?this.priorityNode_:Ht.__childrenNodeConstructor.EMPTY_NODE}getChild(t){return We(t)?this:Fe(t)===".priority"?this.priorityNode_:Ht.__childrenNodeConstructor.EMPTY_NODE}hasChild(){return!1}getPredecessorChildName(t,n){return null}updateImmediateChild(t,n){return t===".priority"?this.updatePriority(n):n.isEmpty()&&t!==".priority"?this:Ht.__childrenNodeConstructor.EMPTY_NODE.updateImmediateChild(t,n).updatePriority(this.priorityNode_)}updateChild(t,n){const i=Fe(t);return i===null?n:n.isEmpty()&&i!==".priority"?this:(he(i!==".priority"||xs(t)===1,".priority must be the last token in a path"),this.updateImmediateChild(i,Ht.__childrenNodeConstructor.EMPTY_NODE.updateChild(ht(t),n)))}isEmpty(){return!1}numChildren(){return 0}forEachChild(t,n){return!1}val(t){return t&&!this.getPriority().isEmpty()?{".value":this.getValue(),".priority":this.getPriority().val()}:this.getValue()}hash(){if(this.lazyHash_===null){let t="";this.priorityNode_.isEmpty()||(t+="priority:"+$A(this.priorityNode_.val())+":");const n=typeof this.value_;t+=n+":",n==="number"?t+=gA(this.value_):t+=this.value_,this.lazyHash_=pA(t)}return this.lazyHash_}getValue(){return this.value_}compareTo(t){return t===Ht.__childrenNodeConstructor.EMPTY_NODE?1:t instanceof Ht.__childrenNodeConstructor?-1:(he(t.isLeafNode(),"Unknown node type"),this.compareToLeafNode_(t))}compareToLeafNode_(t){const n=typeof t.value_,i=typeof this.value_,o=Ht.VALUE_TYPE_ORDER.indexOf(n),l=Ht.VALUE_TYPE_ORDER.indexOf(i);return he(o>=0,"Unknown leaf type: "+n),he(l>=0,"Unknown leaf type: "+i),o===l?i==="object"?0:this.value_<t.value_?-1:this.value_===t.value_?0:1:l-o}withIndex(){return this}isIndexed(){return!0}equals(t){if(t===this)return!0;if(t.isLeafNode()){const n=t;return this.value_===n.value_&&this.priorityNode_.equals(n.priorityNode_)}else return!1}}Ht.VALUE_TYPE_ORDER=["object","boolean","number","string"];/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let zA,BA;function j3(e){zA=e}function P3(e){BA=e}class $3 extends Kh{compare(t,n){const i=t.node.getPriority(),o=n.node.getPriority(),l=i.compareTo(o);return l===0?To(t.name,n.name):l}isDefinedOn(t){return!t.getPriority().isEmpty()}indexedValueChanged(t,n){return!t.getPriority().equals(n.getPriority())}minPost(){return qe.MIN}maxPost(){return new qe(vo,new Ht("[PRIORITY-POST]",BA))}makePost(t,n){const i=zA(t);return new qe(n,new Ht("[PRIORITY-POST]",i))}toString(){return".priority"}}const At=new $3;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const U3=Math.log(2);class z3{constructor(t){const n=l=>parseInt(Math.log(l)/U3,10),i=l=>parseInt(Array(l+1).join("1"),2);this.count=n(t+1),this.current_=this.count-1;const o=i(this.count);this.bits_=t+1&o}nextBitIsOne(){const t=!(this.bits_&1<<this.current_);return this.current_--,t}}const th=function(e,t,n,i){e.sort(t);const o=function(p,h){const y=h-p;let _,v;if(y===0)return null;if(y===1)return _=e[p],v=n?n(_):_,new qt(v,_.node,qt.BLACK,null,null);{const b=parseInt(y/2,10)+p,x=o(p,b),D=o(b+1,h);return _=e[b],v=n?n(_):_,new qt(v,_.node,qt.BLACK,x,D)}},l=function(p){let h=null,y=null,_=e.length;const v=function(x,D){const R=_-x,k=_;_-=x;const M=o(R+1,k),T=e[R],I=n?n(T):T;b(new qt(I,T.node,D,null,M))},b=function(x){h?(h.left=x,h=x):(y=x,h=x)};for(let x=0;x<p.count;++x){const D=p.nextBitIsOne(),R=Math.pow(2,p.count-(x+1));D?v(R,qt.BLACK):(v(R,qt.BLACK),v(R,qt.RED))}return y},u=new z3(e.length),f=l(u);return new Sn(i||t,f)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let ny;const pa={};class fi{static get Default(){return he(pa&&At,"ChildrenNode.ts has not been loaded"),ny=ny||new fi({".priority":pa},{".priority":At}),ny}constructor(t,n){this.indexes_=t,this.indexSet_=n}get(t){const n=ja(this.indexes_,t);if(!n)throw new Error("No index defined for "+t);return n instanceof Sn?n:null}hasIndex(t){return $r(this.indexSet_,t.toString())}addIndex(t,n){he(t!==Ca,"KeyIndex always exists and isn't meant to be added to the IndexMap.");const i=[];let o=!1;const l=n.getIterator(qe.Wrap);let u=l.getNext();for(;u;)o=o||t.isDefinedOn(u.node),i.push(u),u=l.getNext();let f;o?f=th(i,t.getCompare()):f=pa;const p=t.toString(),h={...this.indexSet_};h[p]=t;const y={...this.indexes_};return y[p]=f,new fi(y,h)}addToIndexes(t,n){const i=Vf(this.indexes_,(o,l)=>{const u=ja(this.indexSet_,l);if(he(u,"Missing index implementation for "+l),o===pa)if(u.isDefinedOn(t.node)){const f=[],p=n.getIterator(qe.Wrap);let h=p.getNext();for(;h;)h.name!==t.name&&f.push(h),h=p.getNext();return f.push(t),th(f,u.getCompare())}else return pa;else{const f=n.get(t.name);let p=o;return f&&(p=p.remove(new qe(t.name,f))),p.insert(t,t.node)}});return new fi(i,this.indexSet_)}removeFromIndexes(t,n){const i=Vf(this.indexes_,o=>{if(o===pa)return o;{const l=n.get(t.name);return l?o.remove(new qe(t.name,l)):o}});return new fi(i,this.indexSet_)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let cc;class Ne{static get EMPTY_NODE(){return cc||(cc=new Ne(new Sn(D_),null,fi.Default))}constructor(t,n,i){this.children_=t,this.priorityNode_=n,this.indexMap_=i,this.lazyHash_=null,this.priorityNode_&&UA(this.priorityNode_),this.children_.isEmpty()&&he(!this.priorityNode_||this.priorityNode_.isEmpty(),"An empty node cannot have a priority")}isLeafNode(){return!1}getPriority(){return this.priorityNode_||cc}updatePriority(t){return this.children_.isEmpty()?this:new Ne(this.children_,t,this.indexMap_)}getImmediateChild(t){if(t===".priority")return this.getPriority();{const n=this.children_.get(t);return n===null?cc:n}}getChild(t){const n=Fe(t);return n===null?this:this.getImmediateChild(n).getChild(ht(t))}hasChild(t){return this.children_.get(t)!==null}updateImmediateChild(t,n){if(he(n,"We should always be passing snapshot nodes"),t===".priority")return this.updatePriority(n);{const i=new qe(t,n);let o,l;n.isEmpty()?(o=this.children_.remove(t),l=this.indexMap_.removeFromIndexes(i,this.children_)):(o=this.children_.insert(t,n),l=this.indexMap_.addToIndexes(i,this.children_));const u=o.isEmpty()?cc:this.priorityNode_;return new Ne(o,u,l)}}updateChild(t,n){const i=Fe(t);if(i===null)return n;{he(Fe(t)!==".priority"||xs(t)===1,".priority must be the last token in a path");const o=this.getImmediateChild(i).updateChild(ht(t),n);return this.updateImmediateChild(i,o)}}isEmpty(){return this.children_.isEmpty()}numChildren(){return this.children_.count()}val(t){if(this.isEmpty())return null;const n={};let i=0,o=0,l=!0;if(this.forEachChild(At,(u,f)=>{n[u]=f.val(t),i++,l&&Ne.INTEGER_REGEXP_.test(u)?o=Math.max(o,Number(u)):l=!1}),!t&&l&&o<2*i){const u=[];for(const f in n)u[f]=n[f];return u}else return t&&!this.getPriority().isEmpty()&&(n[".priority"]=this.getPriority().val()),n}hash(){if(this.lazyHash_===null){let t="";this.getPriority().isEmpty()||(t+="priority:"+$A(this.getPriority().val())+":"),this.forEachChild(At,(n,i)=>{const o=i.hash();o!==""&&(t+=":"+n+":"+o)}),this.lazyHash_=t===""?"":pA(t)}return this.lazyHash_}getPredecessorChildName(t,n,i){const o=this.resolveIndex_(i);if(o){const l=o.getPredecessorKey(new qe(t,n));return l?l.name:null}else return this.children_.getPredecessorKey(t)}getFirstChildName(t){const n=this.resolveIndex_(t);if(n){const i=n.minKey();return i&&i.name}else return this.children_.minKey()}getFirstChild(t){const n=this.getFirstChildName(t);return n?new qe(n,this.children_.get(n)):null}getLastChildName(t){const n=this.resolveIndex_(t);if(n){const i=n.maxKey();return i&&i.name}else return this.children_.maxKey()}getLastChild(t){const n=this.getLastChildName(t);return n?new qe(n,this.children_.get(n)):null}forEachChild(t,n){const i=this.resolveIndex_(t);return i?i.inorderTraversal(o=>n(o.name,o.node)):this.children_.inorderTraversal(n)}getIterator(t){return this.getIteratorFrom(t.minPost(),t)}getIteratorFrom(t,n){const i=this.resolveIndex_(n);if(i)return i.getIteratorFrom(t,o=>o);{const o=this.children_.getIteratorFrom(t.name,qe.Wrap);let l=o.peek();for(;l!=null&&n.compare(l,t)<0;)o.getNext(),l=o.peek();return o}}getReverseIterator(t){return this.getReverseIteratorFrom(t.maxPost(),t)}getReverseIteratorFrom(t,n){const i=this.resolveIndex_(n);if(i)return i.getReverseIteratorFrom(t,o=>o);{const o=this.children_.getReverseIteratorFrom(t.name,qe.Wrap);let l=o.peek();for(;l!=null&&n.compare(l,t)>0;)o.getNext(),l=o.peek();return o}}compareTo(t){return this.isEmpty()?t.isEmpty()?0:-1:t.isLeafNode()||t.isEmpty()?1:t===wu?-1:0}withIndex(t){if(t===Ca||this.indexMap_.hasIndex(t))return this;{const n=this.indexMap_.addIndex(t,this.children_);return new Ne(this.children_,this.priorityNode_,n)}}isIndexed(t){return t===Ca||this.indexMap_.hasIndex(t)}equals(t){if(t===this)return!0;if(t.isLeafNode())return!1;{const n=t;if(this.getPriority().equals(n.getPriority()))if(this.children_.count()===n.children_.count()){const i=this.getIterator(At),o=n.getIterator(At);let l=i.getNext(),u=o.getNext();for(;l&&u;){if(l.name!==u.name||!l.node.equals(u.node))return!1;l=i.getNext(),u=o.getNext()}return l===null&&u===null}else return!1;else return!1}}resolveIndex_(t){return t===Ca?null:this.indexMap_.get(t.toString())}}Ne.INTEGER_REGEXP_=/^(0|[1-9]\d*)$/;class B3 extends Ne{constructor(){super(new Sn(D_),Ne.EMPTY_NODE,fi.Default)}compareTo(t){return t===this?0:1}equals(t){return t===this}getPriority(){return this}getImmediateChild(t){return Ne.EMPTY_NODE}isEmpty(){return!1}}const wu=new B3;Object.defineProperties(qe,{MIN:{value:new qe(Ua,Ne.EMPTY_NODE)},MAX:{value:new qe(vo,wu)}});PA.__EMPTY_NODE=Ne.EMPTY_NODE;Ht.__childrenNodeConstructor=Ne;L3(wu);P3(wu);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const H3=!0;function Pt(e,t=null){if(e===null)return Ne.EMPTY_NODE;if(typeof e=="object"&&".priority"in e&&(t=e[".priority"]),he(t===null||typeof t=="string"||typeof t=="number"||typeof t=="object"&&".sv"in t,"Invalid priority type found: "+typeof t),typeof e=="object"&&".value"in e&&e[".value"]!==null&&(e=e[".value"]),typeof e!="object"||".sv"in e){const n=e;return new Ht(n,Pt(t))}if(!(e instanceof Array)&&H3){const n=[];let i=!1;if(nn(e,(u,f)=>{if(u.substring(0,1)!=="."){const p=Pt(f);p.isEmpty()||(i=i||!p.getPriority().isEmpty(),n.push(new qe(u,p)))}}),n.length===0)return Ne.EMPTY_NODE;const l=th(n,M3,u=>u.name,D_);if(i){const u=th(n,At.getCompare());return new Ne(l,Pt(t),new fi({".priority":u},{".priority":At}))}else return new Ne(l,Pt(t),fi.Default)}else{let n=Ne.EMPTY_NODE;return nn(e,(i,o)=>{if($r(e,i)&&i.substring(0,1)!=="."){const l=Pt(o);(l.isLeafNode()||!l.isEmpty())&&(n=n.updateImmediateChild(i,l))}}),n.updatePriority(Pt(t))}}j3(Pt);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class F3 extends Kh{constructor(t){super(),this.indexPath_=t,he(!We(t)&&Fe(t)!==".priority","Can't create PathIndex with empty path or .priority key")}extractChild(t){return t.getChild(this.indexPath_)}isDefinedOn(t){return!t.getChild(this.indexPath_).isEmpty()}compare(t,n){const i=this.extractChild(t.node),o=this.extractChild(n.node),l=i.compareTo(o);return l===0?To(t.name,n.name):l}makePost(t,n){const i=Pt(t),o=Ne.EMPTY_NODE.updateChild(this.indexPath_,i);return new qe(n,o)}maxPost(){const t=Ne.EMPTY_NODE.updateChild(this.indexPath_,wu);return new qe(vo,t)}toString(){return eu(this.indexPath_,0).join("/")}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class q3 extends Kh{compare(t,n){const i=t.node.compareTo(n.node);return i===0?To(t.name,n.name):i}isDefinedOn(t){return!0}indexedValueChanged(t,n){return!t.equals(n)}minPost(){return qe.MIN}maxPost(){return qe.MAX}makePost(t,n){const i=Pt(t);return new qe(n,i)}toString(){return".value"}}const V3=new q3;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function HA(e){return{type:"value",snapshotNode:e}}function za(e,t){return{type:"child_added",snapshotNode:t,childName:e}}function tu(e,t){return{type:"child_removed",snapshotNode:t,childName:e}}function nu(e,t,n){return{type:"child_changed",snapshotNode:t,childName:e,oldSnap:n}}function G3(e,t){return{type:"child_moved",snapshotNode:t,childName:e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class k_{constructor(t){this.index_=t}updateChild(t,n,i,o,l,u){he(t.isIndexed(this.index_),"A node must be indexed if only a child is updated");const f=t.getImmediateChild(n);return f.getChild(o).equals(i.getChild(o))&&f.isEmpty()===i.isEmpty()||(u!=null&&(i.isEmpty()?t.hasChild(n)?u.trackChildChange(tu(n,f)):he(t.isLeafNode(),"A child remove without an old child only makes sense on a leaf node"):f.isEmpty()?u.trackChildChange(za(n,i)):u.trackChildChange(nu(n,i,f))),t.isLeafNode()&&i.isEmpty())?t:t.updateImmediateChild(n,i).withIndex(this.index_)}updateFullNode(t,n,i){return i!=null&&(t.isLeafNode()||t.forEachChild(At,(o,l)=>{n.hasChild(o)||i.trackChildChange(tu(o,l))}),n.isLeafNode()||n.forEachChild(At,(o,l)=>{if(t.hasChild(o)){const u=t.getImmediateChild(o);u.equals(l)||i.trackChildChange(nu(o,l,u))}else i.trackChildChange(za(o,l))})),n.withIndex(this.index_)}updatePriority(t,n){return t.isEmpty()?Ne.EMPTY_NODE:t.updatePriority(n)}filtersNodes(){return!1}getIndexedFilter(){return this}getIndex(){return this.index_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ru{constructor(t){this.indexedFilter_=new k_(t.getIndex()),this.index_=t.getIndex(),this.startPost_=ru.getStartPost_(t),this.endPost_=ru.getEndPost_(t),this.startIsInclusive_=!t.startAfterSet_,this.endIsInclusive_=!t.endBeforeSet_}getStartPost(){return this.startPost_}getEndPost(){return this.endPost_}matches(t){const n=this.startIsInclusive_?this.index_.compare(this.getStartPost(),t)<=0:this.index_.compare(this.getStartPost(),t)<0,i=this.endIsInclusive_?this.index_.compare(t,this.getEndPost())<=0:this.index_.compare(t,this.getEndPost())<0;return n&&i}updateChild(t,n,i,o,l,u){return this.matches(new qe(n,i))||(i=Ne.EMPTY_NODE),this.indexedFilter_.updateChild(t,n,i,o,l,u)}updateFullNode(t,n,i){n.isLeafNode()&&(n=Ne.EMPTY_NODE);let o=n.withIndex(this.index_);o=o.updatePriority(Ne.EMPTY_NODE);const l=this;return n.forEachChild(At,(u,f)=>{l.matches(new qe(u,f))||(o=o.updateImmediateChild(u,Ne.EMPTY_NODE))}),this.indexedFilter_.updateFullNode(t,o,i)}updatePriority(t,n){return t}filtersNodes(){return!0}getIndexedFilter(){return this.indexedFilter_}getIndex(){return this.index_}static getStartPost_(t){if(t.hasStart()){const n=t.getIndexStartName();return t.getIndex().makePost(t.getIndexStartValue(),n)}else return t.getIndex().minPost()}static getEndPost_(t){if(t.hasEnd()){const n=t.getIndexEndName();return t.getIndex().makePost(t.getIndexEndValue(),n)}else return t.getIndex().maxPost()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class W3{constructor(t){this.withinDirectionalStart=n=>this.reverse_?this.withinEndPost(n):this.withinStartPost(n),this.withinDirectionalEnd=n=>this.reverse_?this.withinStartPost(n):this.withinEndPost(n),this.withinStartPost=n=>{const i=this.index_.compare(this.rangedFilter_.getStartPost(),n);return this.startIsInclusive_?i<=0:i<0},this.withinEndPost=n=>{const i=this.index_.compare(n,this.rangedFilter_.getEndPost());return this.endIsInclusive_?i<=0:i<0},this.rangedFilter_=new ru(t),this.index_=t.getIndex(),this.limit_=t.getLimit(),this.reverse_=!t.isViewFromLeft(),this.startIsInclusive_=!t.startAfterSet_,this.endIsInclusive_=!t.endBeforeSet_}updateChild(t,n,i,o,l,u){return this.rangedFilter_.matches(new qe(n,i))||(i=Ne.EMPTY_NODE),t.getImmediateChild(n).equals(i)?t:t.numChildren()<this.limit_?this.rangedFilter_.getIndexedFilter().updateChild(t,n,i,o,l,u):this.fullLimitUpdateChild_(t,n,i,l,u)}updateFullNode(t,n,i){let o;if(n.isLeafNode()||n.isEmpty())o=Ne.EMPTY_NODE.withIndex(this.index_);else if(this.limit_*2<n.numChildren()&&n.isIndexed(this.index_)){o=Ne.EMPTY_NODE.withIndex(this.index_);let l;this.reverse_?l=n.getReverseIteratorFrom(this.rangedFilter_.getEndPost(),this.index_):l=n.getIteratorFrom(this.rangedFilter_.getStartPost(),this.index_);let u=0;for(;l.hasNext()&&u<this.limit_;){const f=l.getNext();if(this.withinDirectionalStart(f))if(this.withinDirectionalEnd(f))o=o.updateImmediateChild(f.name,f.node),u++;else break;else continue}}else{o=n.withIndex(this.index_),o=o.updatePriority(Ne.EMPTY_NODE);let l;this.reverse_?l=o.getReverseIterator(this.index_):l=o.getIterator(this.index_);let u=0;for(;l.hasNext();){const f=l.getNext();u<this.limit_&&this.withinDirectionalStart(f)&&this.withinDirectionalEnd(f)?u++:o=o.updateImmediateChild(f.name,Ne.EMPTY_NODE)}}return this.rangedFilter_.getIndexedFilter().updateFullNode(t,o,i)}updatePriority(t,n){return t}filtersNodes(){return!0}getIndexedFilter(){return this.rangedFilter_.getIndexedFilter()}getIndex(){return this.index_}fullLimitUpdateChild_(t,n,i,o,l){let u;if(this.reverse_){const _=this.index_.getCompare();u=(v,b)=>_(b,v)}else u=this.index_.getCompare();const f=t;he(f.numChildren()===this.limit_,"");const p=new qe(n,i),h=this.reverse_?f.getFirstChild(this.index_):f.getLastChild(this.index_),y=this.rangedFilter_.matches(p);if(f.hasChild(n)){const _=f.getImmediateChild(n);let v=o.getChildAfterChild(this.index_,h,this.reverse_);for(;v!=null&&(v.name===n||f.hasChild(v.name));)v=o.getChildAfterChild(this.index_,v,this.reverse_);const b=v==null?1:u(v,p);if(y&&!i.isEmpty()&&b>=0)return l?.trackChildChange(nu(n,i,_)),f.updateImmediateChild(n,i);{l?.trackChildChange(tu(n,_));const D=f.updateImmediateChild(n,Ne.EMPTY_NODE);return v!=null&&this.rangedFilter_.matches(v)?(l?.trackChildChange(za(v.name,v.node)),D.updateImmediateChild(v.name,v.node)):D}}else return i.isEmpty()?t:y&&u(h,p)>=0?(l!=null&&(l.trackChildChange(tu(h.name,h.node)),l.trackChildChange(za(n,i))),f.updateImmediateChild(n,i).updateImmediateChild(h.name,Ne.EMPTY_NODE)):t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class N_{constructor(){this.limitSet_=!1,this.startSet_=!1,this.startNameSet_=!1,this.startAfterSet_=!1,this.endSet_=!1,this.endNameSet_=!1,this.endBeforeSet_=!1,this.limit_=0,this.viewFrom_="",this.indexStartValue_=null,this.indexStartName_="",this.indexEndValue_=null,this.indexEndName_="",this.index_=At}hasStart(){return this.startSet_}isViewFromLeft(){return this.viewFrom_===""?this.startSet_:this.viewFrom_==="l"}getIndexStartValue(){return he(this.startSet_,"Only valid if start has been set"),this.indexStartValue_}getIndexStartName(){return he(this.startSet_,"Only valid if start has been set"),this.startNameSet_?this.indexStartName_:Ua}hasEnd(){return this.endSet_}getIndexEndValue(){return he(this.endSet_,"Only valid if end has been set"),this.indexEndValue_}getIndexEndName(){return he(this.endSet_,"Only valid if end has been set"),this.endNameSet_?this.indexEndName_:vo}hasLimit(){return this.limitSet_}hasAnchoredLimit(){return this.limitSet_&&this.viewFrom_!==""}getLimit(){return he(this.limitSet_,"Only valid if limit has been set"),this.limit_}getIndex(){return this.index_}loadsAllData(){return!(this.startSet_||this.endSet_||this.limitSet_)}isDefault(){return this.loadsAllData()&&this.index_===At}copy(){const t=new N_;return t.limitSet_=this.limitSet_,t.limit_=this.limit_,t.startSet_=this.startSet_,t.startAfterSet_=this.startAfterSet_,t.indexStartValue_=this.indexStartValue_,t.startNameSet_=this.startNameSet_,t.indexStartName_=this.indexStartName_,t.endSet_=this.endSet_,t.endBeforeSet_=this.endBeforeSet_,t.indexEndValue_=this.indexEndValue_,t.endNameSet_=this.endNameSet_,t.indexEndName_=this.indexEndName_,t.index_=this.index_,t.viewFrom_=this.viewFrom_,t}}function Y3(e){return e.loadsAllData()?new k_(e.getIndex()):e.hasLimit()?new W3(e):new ru(e)}function nE(e){const t={};if(e.isDefault())return t;let n;if(e.index_===At?n="$priority":e.index_===V3?n="$value":e.index_===Ca?n="$key":(he(e.index_ instanceof F3,"Unrecognized index type!"),n=e.index_.toString()),t.orderBy=$t(n),e.startSet_){const i=e.startAfterSet_?"startAfter":"startAt";t[i]=$t(e.indexStartValue_),e.startNameSet_&&(t[i]+=","+$t(e.indexStartName_))}if(e.endSet_){const i=e.endBeforeSet_?"endBefore":"endAt";t[i]=$t(e.indexEndValue_),e.endNameSet_&&(t[i]+=","+$t(e.indexEndName_))}return e.limitSet_&&(e.isViewFromLeft()?t.limitToFirst=e.limit_:t.limitToLast=e.limit_),t}function rE(e){const t={};if(e.startSet_&&(t.sp=e.indexStartValue_,e.startNameSet_&&(t.sn=e.indexStartName_),t.sin=!e.startAfterSet_),e.endSet_&&(t.ep=e.indexEndValue_,e.endNameSet_&&(t.en=e.indexEndName_),t.ein=!e.endBeforeSet_),e.limitSet_){t.l=e.limit_;let n=e.viewFrom_;n===""&&(e.isViewFromLeft()?n="l":n="r"),t.vf=n}return e.index_!==At&&(t.i=e.index_.toString()),t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nh extends OA{reportStats(t){throw new Error("Method not implemented.")}static getListenId_(t,n){return n!==void 0?"tag$"+n:(he(t._queryParams.isDefault(),"should have a tag if it's not a default query."),t._path.toString())}constructor(t,n,i,o){super(),this.repoInfo_=t,this.onDataUpdate_=n,this.authTokenProvider_=i,this.appCheckTokenProvider_=o,this.log_=xu("p:rest:"),this.listens_={}}listen(t,n,i,o){const l=t._path.toString();this.log_("Listen called for "+l+" "+t._queryIdentifier);const u=nh.getListenId_(t,i),f={};this.listens_[u]=f;const p=nE(t._queryParams);this.restRequest_(l+".json",p,(h,y)=>{let _=y;if(h===404&&(_=null,h=null),h===null&&this.onDataUpdate_(l,_,!1,i),ja(this.listens_,u)===f){let v;h?h===401?v="permission_denied":v="rest_error:"+h:v="ok",o(v,null)}})}unlisten(t,n){const i=nh.getListenId_(t,n);delete this.listens_[i]}get(t){const n=nE(t._queryParams),i=t._path.toString(),o=new mu;return this.restRequest_(i+".json",n,(l,u)=>{let f=u;l===404&&(f=null,l=null),l===null?(this.onDataUpdate_(i,f,!1,null),o.resolve(f)):o.reject(new Error(f))}),o.promise}refreshAuthToken(t){}restRequest_(t,n={},i){return n.format="export",Promise.all([this.authTokenProvider_.getToken(!1),this.appCheckTokenProvider_.getToken(!1)]).then(([o,l])=>{o&&o.accessToken&&(n.auth=o.accessToken),l&&l.token&&(n.ac=l.token);const u=(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host+t+"?ns="+this.repoInfo_.namespace+Qa(n);this.log_("Sending REST request for "+u);const f=new XMLHttpRequest;f.onreadystatechange=()=>{if(i&&f.readyState===4){this.log_("REST Response for "+u+" received. status:",f.status,"response:",f.responseText);let p=null;if(f.status>=200&&f.status<300){try{p=qc(f.responseText)}catch{dn("Failed to parse JSON response for "+u+": "+f.responseText)}i(null,p)}else f.status!==401&&f.status!==404&&dn("Got unsuccessful REST response for "+u+" Status: "+f.status),i(f.status);i=null}},f.open("GET",u,!0),f.send()})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Q3{constructor(){this.rootNode_=Ne.EMPTY_NODE}getNode(t){return this.rootNode_.getChild(t)}updateSnapshot(t,n){this.rootNode_=this.rootNode_.updateChild(t,n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function rh(){return{value:null,children:new Map}}function FA(e,t,n){if(We(t))e.value=n,e.children.clear();else if(e.value!==null)e.value=e.value.updateChild(t,n);else{const i=Fe(t);e.children.has(i)||e.children.set(i,rh());const o=e.children.get(i);t=ht(t),FA(o,t,n)}}function ov(e,t,n){e.value!==null?n(t,e.value):K3(e,(i,o)=>{const l=new ct(t.toString()+"/"+i);ov(o,l,n)})}function K3(e,t){e.children.forEach((n,i)=>{t(i,n)})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class X3{constructor(t){this.collection_=t,this.last_=null}get(){const t=this.collection_.get(),n={...t};return this.last_&&nn(this.last_,(i,o)=>{n[i]=n[i]-o}),this.last_=t,n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const iE=10*1e3,Z3=30*1e3,J3=300*1e3;class e5{constructor(t,n){this.server_=n,this.statsToReport_={},this.statsListener_=new X3(t);const i=iE+(Z3-iE)*Math.random();Mc(this.reportStats_.bind(this),Math.floor(i))}reportStats_(){const t=this.statsListener_.get(),n={};let i=!1;nn(t,(o,l)=>{l>0&&$r(this.statsToReport_,o)&&(n[o]=l,i=!0)}),i&&this.server_.reportStats(n),Mc(this.reportStats_.bind(this),Math.floor(Math.random()*2*J3))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fr;(function(e){e[e.OVERWRITE=0]="OVERWRITE",e[e.MERGE=1]="MERGE",e[e.ACK_USER_WRITE=2]="ACK_USER_WRITE",e[e.LISTEN_COMPLETE=3]="LISTEN_COMPLETE"})(fr||(fr={}));function O_(){return{fromUser:!0,fromServer:!1,queryId:null,tagged:!1}}function M_(){return{fromUser:!1,fromServer:!0,queryId:null,tagged:!1}}function L_(e){return{fromUser:!1,fromServer:!0,queryId:e,tagged:!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ih{constructor(t,n,i){this.path=t,this.affectedTree=n,this.revert=i,this.type=fr.ACK_USER_WRITE,this.source=O_()}operationForChild(t){if(We(this.path)){if(this.affectedTree.value!=null)return he(this.affectedTree.children.isEmpty(),"affectedTree should not have overlapping affected paths."),this;{const n=this.affectedTree.subtree(new ct(t));return new ih(Ke(),n,this.revert)}}else return he(Fe(this.path)===t,"operationForChild called for unrelated child."),new ih(ht(this.path),this.affectedTree,this.revert)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class iu{constructor(t,n){this.source=t,this.path=n,this.type=fr.LISTEN_COMPLETE}operationForChild(t){return We(this.path)?new iu(this.source,Ke()):new iu(this.source,ht(this.path))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _o{constructor(t,n,i){this.source=t,this.path=n,this.snap=i,this.type=fr.OVERWRITE}operationForChild(t){return We(this.path)?new _o(this.source,Ke(),this.snap.getImmediateChild(t)):new _o(this.source,ht(this.path),this.snap)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ba{constructor(t,n,i){this.source=t,this.path=n,this.children=i,this.type=fr.MERGE}operationForChild(t){if(We(this.path)){const n=this.children.subtree(new ct(t));return n.isEmpty()?null:n.value?new _o(this.source,Ke(),n.value):new Ba(this.source,Ke(),n)}else return he(Fe(this.path)===t,"Can't get a merge for a child not on the path of the operation"),new Ba(this.source,ht(this.path),this.children)}toString(){return"Operation("+this.path+": "+this.source.toString()+" merge: "+this.children.toString()+")"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ws{constructor(t,n,i){this.node_=t,this.fullyInitialized_=n,this.filtered_=i}isFullyInitialized(){return this.fullyInitialized_}isFiltered(){return this.filtered_}isCompleteForPath(t){if(We(t))return this.isFullyInitialized()&&!this.filtered_;const n=Fe(t);return this.isCompleteForChild(n)}isCompleteForChild(t){return this.isFullyInitialized()&&!this.filtered_||this.node_.hasChild(t)}getNode(){return this.node_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class t5{constructor(t){this.query_=t,this.index_=this.query_._queryParams.getIndex()}}function n5(e,t,n,i){const o=[],l=[];return t.forEach(u=>{u.type==="child_changed"&&e.index_.indexedValueChanged(u.oldSnap,u.snapshotNode)&&l.push(G3(u.childName,u.snapshotNode))}),uc(e,o,"child_removed",t,i,n),uc(e,o,"child_added",t,i,n),uc(e,o,"child_moved",l,i,n),uc(e,o,"child_changed",t,i,n),uc(e,o,"value",t,i,n),o}function uc(e,t,n,i,o,l){const u=i.filter(f=>f.type===n);u.sort((f,p)=>i5(e,f,p)),u.forEach(f=>{const p=r5(e,f,l);o.forEach(h=>{h.respondsTo(f.type)&&t.push(h.createEvent(p,e.query_))})})}function r5(e,t,n){return t.type==="value"||t.type==="child_removed"||(t.prevName=n.getPredecessorChildName(t.childName,t.snapshotNode,e.index_)),t}function i5(e,t,n){if(t.childName==null||n.childName==null)throw Wa("Should only compare child_ events.");const i=new qe(t.childName,t.snapshotNode),o=new qe(n.childName,n.snapshotNode);return e.index_.compare(i,o)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Xh(e,t){return{eventCache:e,serverCache:t}}function Lc(e,t,n,i){return Xh(new ws(t,n,i),e.serverCache)}function qA(e,t,n,i){return Xh(e.eventCache,new ws(t,n,i))}function sh(e){return e.eventCache.isFullyInitialized()?e.eventCache.getNode():null}function bo(e){return e.serverCache.isFullyInitialized()?e.serverCache.getNode():null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let ry;const s5=()=>(ry||(ry=new Sn(F6)),ry);class ft{static fromObject(t){let n=new ft(null);return nn(t,(i,o)=>{n=n.set(new ct(i),o)}),n}constructor(t,n=s5()){this.value=t,this.children=n}isEmpty(){return this.value===null&&this.children.isEmpty()}findRootMostMatchingPathAndValue(t,n){if(this.value!=null&&n(this.value))return{path:Ke(),value:this.value};if(We(t))return null;{const i=Fe(t),o=this.children.get(i);if(o!==null){const l=o.findRootMostMatchingPathAndValue(ht(t),n);return l!=null?{path:Rt(new ct(i),l.path),value:l.value}:null}else return null}}findRootMostValueAndPath(t){return this.findRootMostMatchingPathAndValue(t,()=>!0)}subtree(t){if(We(t))return this;{const n=Fe(t),i=this.children.get(n);return i!==null?i.subtree(ht(t)):new ft(null)}}set(t,n){if(We(t))return new ft(n,this.children);{const i=Fe(t),l=(this.children.get(i)||new ft(null)).set(ht(t),n),u=this.children.insert(i,l);return new ft(this.value,u)}}remove(t){if(We(t))return this.children.isEmpty()?new ft(null):new ft(null,this.children);{const n=Fe(t),i=this.children.get(n);if(i){const o=i.remove(ht(t));let l;return o.isEmpty()?l=this.children.remove(n):l=this.children.insert(n,o),this.value===null&&l.isEmpty()?new ft(null):new ft(this.value,l)}else return this}}get(t){if(We(t))return this.value;{const n=Fe(t),i=this.children.get(n);return i?i.get(ht(t)):null}}setTree(t,n){if(We(t))return n;{const i=Fe(t),l=(this.children.get(i)||new ft(null)).setTree(ht(t),n);let u;return l.isEmpty()?u=this.children.remove(i):u=this.children.insert(i,l),new ft(this.value,u)}}fold(t){return this.fold_(Ke(),t)}fold_(t,n){const i={};return this.children.inorderTraversal((o,l)=>{i[o]=l.fold_(Rt(t,o),n)}),n(t,this.value,i)}findOnPath(t,n){return this.findOnPath_(t,Ke(),n)}findOnPath_(t,n,i){const o=this.value?i(n,this.value):!1;if(o)return o;if(We(t))return null;{const l=Fe(t),u=this.children.get(l);return u?u.findOnPath_(ht(t),Rt(n,l),i):null}}foreachOnPath(t,n){return this.foreachOnPath_(t,Ke(),n)}foreachOnPath_(t,n,i){if(We(t))return this;{this.value&&i(n,this.value);const o=Fe(t),l=this.children.get(o);return l?l.foreachOnPath_(ht(t),Rt(n,o),i):new ft(null)}}foreach(t){this.foreach_(Ke(),t)}foreach_(t,n){this.children.inorderTraversal((i,o)=>{o.foreach_(Rt(t,i),n)}),this.value&&n(t,this.value)}foreachChild(t){this.children.inorderTraversal((n,i)=>{i.value&&t(n,i.value)})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yr{constructor(t){this.writeTree_=t}static empty(){return new yr(new ft(null))}}function jc(e,t,n){if(We(t))return new yr(new ft(n));{const i=e.writeTree_.findRootMostValueAndPath(t);if(i!=null){const o=i.path;let l=i.value;const u=un(o,t);return l=l.updateChild(u,n),new yr(e.writeTree_.set(o,l))}else{const o=new ft(n),l=e.writeTree_.setTree(t,o);return new yr(l)}}}function av(e,t,n){let i=e;return nn(n,(o,l)=>{i=jc(i,Rt(t,o),l)}),i}function sE(e,t){if(We(t))return yr.empty();{const n=e.writeTree_.setTree(t,new ft(null));return new yr(n)}}function lv(e,t){return Ro(e,t)!=null}function Ro(e,t){const n=e.writeTree_.findRootMostValueAndPath(t);return n!=null?e.writeTree_.get(n.path).getChild(un(n.path,t)):null}function oE(e){const t=[],n=e.writeTree_.value;return n!=null?n.isLeafNode()||n.forEachChild(At,(i,o)=>{t.push(new qe(i,o))}):e.writeTree_.children.inorderTraversal((i,o)=>{o.value!=null&&t.push(new qe(i,o.value))}),t}function hs(e,t){if(We(t))return e;{const n=Ro(e,t);return n!=null?new yr(new ft(n)):new yr(e.writeTree_.subtree(t))}}function cv(e){return e.writeTree_.isEmpty()}function Ha(e,t){return VA(Ke(),e.writeTree_,t)}function VA(e,t,n){if(t.value!=null)return n.updateChild(e,t.value);{let i=null;return t.children.inorderTraversal((o,l)=>{o===".priority"?(he(l.value!==null,"Priority writes must always be leaf nodes"),i=l.value):n=VA(Rt(e,o),l,n)}),!n.getChild(e).isEmpty()&&i!==null&&(n=n.updateChild(Rt(e,".priority"),i)),n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Zh(e,t){return QA(t,e)}function o5(e,t,n,i,o){he(i>e.lastWriteId,"Stacking an older write on top of newer ones"),o===void 0&&(o=!0),e.allWrites.push({path:t,snap:n,writeId:i,visible:o}),o&&(e.visibleWrites=jc(e.visibleWrites,t,n)),e.lastWriteId=i}function a5(e,t,n,i){he(i>e.lastWriteId,"Stacking an older merge on top of newer ones"),e.allWrites.push({path:t,children:n,writeId:i,visible:!0}),e.visibleWrites=av(e.visibleWrites,t,n),e.lastWriteId=i}function l5(e,t){for(let n=0;n<e.allWrites.length;n++){const i=e.allWrites[n];if(i.writeId===t)return i}return null}function c5(e,t){const n=e.allWrites.findIndex(f=>f.writeId===t);he(n>=0,"removeWrite called with nonexistent writeId.");const i=e.allWrites[n];e.allWrites.splice(n,1);let o=i.visible,l=!1,u=e.allWrites.length-1;for(;o&&u>=0;){const f=e.allWrites[u];f.visible&&(u>=n&&u5(f,i.path)?o=!1:Xn(i.path,f.path)&&(l=!0)),u--}if(o){if(l)return d5(e),!0;if(i.snap)e.visibleWrites=sE(e.visibleWrites,i.path);else{const f=i.children;nn(f,p=>{e.visibleWrites=sE(e.visibleWrites,Rt(i.path,p))})}return!0}else return!1}function u5(e,t){if(e.snap)return Xn(e.path,t);for(const n in e.children)if(e.children.hasOwnProperty(n)&&Xn(Rt(e.path,n),t))return!0;return!1}function d5(e){e.visibleWrites=GA(e.allWrites,f5,Ke()),e.allWrites.length>0?e.lastWriteId=e.allWrites[e.allWrites.length-1].writeId:e.lastWriteId=-1}function f5(e){return e.visible}function GA(e,t,n){let i=yr.empty();for(let o=0;o<e.length;++o){const l=e[o];if(t(l)){const u=l.path;let f;if(l.snap)Xn(n,u)?(f=un(n,u),i=jc(i,f,l.snap)):Xn(u,n)&&(f=un(u,n),i=jc(i,Ke(),l.snap.getChild(f)));else if(l.children){if(Xn(n,u))f=un(n,u),i=av(i,f,l.children);else if(Xn(u,n))if(f=un(u,n),We(f))i=av(i,Ke(),l.children);else{const p=ja(l.children,Fe(f));if(p){const h=p.getChild(ht(f));i=jc(i,Ke(),h)}}}else throw Wa("WriteRecord should have .snap or .children")}}return i}function WA(e,t,n,i,o){if(!i&&!o){const l=Ro(e.visibleWrites,t);if(l!=null)return l;{const u=hs(e.visibleWrites,t);if(cv(u))return n;if(n==null&&!lv(u,Ke()))return null;{const f=n||Ne.EMPTY_NODE;return Ha(u,f)}}}else{const l=hs(e.visibleWrites,t);if(!o&&cv(l))return n;if(!o&&n==null&&!lv(l,Ke()))return null;{const u=function(h){return(h.visible||o)&&(!i||!~i.indexOf(h.writeId))&&(Xn(h.path,t)||Xn(t,h.path))},f=GA(e.allWrites,u,t),p=n||Ne.EMPTY_NODE;return Ha(f,p)}}}function h5(e,t,n){let i=Ne.EMPTY_NODE;const o=Ro(e.visibleWrites,t);if(o)return o.isLeafNode()||o.forEachChild(At,(l,u)=>{i=i.updateImmediateChild(l,u)}),i;if(n){const l=hs(e.visibleWrites,t);return n.forEachChild(At,(u,f)=>{const p=Ha(hs(l,new ct(u)),f);i=i.updateImmediateChild(u,p)}),oE(l).forEach(u=>{i=i.updateImmediateChild(u.name,u.node)}),i}else{const l=hs(e.visibleWrites,t);return oE(l).forEach(u=>{i=i.updateImmediateChild(u.name,u.node)}),i}}function p5(e,t,n,i,o){he(i||o,"Either existingEventSnap or existingServerSnap must exist");const l=Rt(t,n);if(lv(e.visibleWrites,l))return null;{const u=hs(e.visibleWrites,l);return cv(u)?o.getChild(n):Ha(u,o.getChild(n))}}function m5(e,t,n,i){const o=Rt(t,n),l=Ro(e.visibleWrites,o);if(l!=null)return l;if(i.isCompleteForChild(n)){const u=hs(e.visibleWrites,o);return Ha(u,i.getNode().getImmediateChild(n))}else return null}function g5(e,t){return Ro(e.visibleWrites,t)}function y5(e,t,n,i,o,l,u){let f;const p=hs(e.visibleWrites,t),h=Ro(p,Ke());if(h!=null)f=h;else if(n!=null)f=Ha(p,n);else return[];if(f=f.withIndex(u),!f.isEmpty()&&!f.isLeafNode()){const y=[],_=u.getCompare(),v=l?f.getReverseIteratorFrom(i,u):f.getIteratorFrom(i,u);let b=v.getNext();for(;b&&y.length<o;)_(b,i)!==0&&y.push(b),b=v.getNext();return y}else return[]}function v5(){return{visibleWrites:yr.empty(),allWrites:[],lastWriteId:-1}}function oh(e,t,n,i){return WA(e.writeTree,e.treePath,t,n,i)}function j_(e,t){return h5(e.writeTree,e.treePath,t)}function aE(e,t,n,i){return p5(e.writeTree,e.treePath,t,n,i)}function ah(e,t){return g5(e.writeTree,Rt(e.treePath,t))}function _5(e,t,n,i,o,l){return y5(e.writeTree,e.treePath,t,n,i,o,l)}function P_(e,t,n){return m5(e.writeTree,e.treePath,t,n)}function YA(e,t){return QA(Rt(e.treePath,t),e.writeTree)}function QA(e,t){return{treePath:e,writeTree:t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class b5{constructor(){this.changeMap=new Map}trackChildChange(t){const n=t.type,i=t.childName;he(n==="child_added"||n==="child_changed"||n==="child_removed","Only child changes supported for tracking"),he(i!==".priority","Only non-priority child changes can be tracked.");const o=this.changeMap.get(i);if(o){const l=o.type;if(n==="child_added"&&l==="child_removed")this.changeMap.set(i,nu(i,t.snapshotNode,o.snapshotNode));else if(n==="child_removed"&&l==="child_added")this.changeMap.delete(i);else if(n==="child_removed"&&l==="child_changed")this.changeMap.set(i,tu(i,o.oldSnap));else if(n==="child_changed"&&l==="child_added")this.changeMap.set(i,za(i,t.snapshotNode));else if(n==="child_changed"&&l==="child_changed")this.changeMap.set(i,nu(i,t.snapshotNode,o.oldSnap));else throw Wa("Illegal combination of changes: "+t+" occurred after "+o)}else this.changeMap.set(i,t)}getChanges(){return Array.from(this.changeMap.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class S5{getCompleteChild(t){return null}getChildAfterChild(t,n,i){return null}}const KA=new S5;class $_{constructor(t,n,i=null){this.writes_=t,this.viewCache_=n,this.optCompleteServerCache_=i}getCompleteChild(t){const n=this.viewCache_.eventCache;if(n.isCompleteForChild(t))return n.getNode().getImmediateChild(t);{const i=this.optCompleteServerCache_!=null?new ws(this.optCompleteServerCache_,!0,!1):this.viewCache_.serverCache;return P_(this.writes_,t,i)}}getChildAfterChild(t,n,i){const o=this.optCompleteServerCache_!=null?this.optCompleteServerCache_:bo(this.viewCache_),l=_5(this.writes_,o,n,1,i,t);return l.length===0?null:l[0]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function x5(e){return{filter:e}}function w5(e,t){he(t.eventCache.getNode().isIndexed(e.filter.getIndex()),"Event snap not indexed"),he(t.serverCache.getNode().isIndexed(e.filter.getIndex()),"Server snap not indexed")}function E5(e,t,n,i,o){const l=new b5;let u,f;if(n.type===fr.OVERWRITE){const h=n;h.source.fromUser?u=uv(e,t,h.path,h.snap,i,o,l):(he(h.source.fromServer,"Unknown source."),f=h.source.tagged||t.serverCache.isFiltered()&&!We(h.path),u=lh(e,t,h.path,h.snap,i,o,f,l))}else if(n.type===fr.MERGE){const h=n;h.source.fromUser?u=T5(e,t,h.path,h.children,i,o,l):(he(h.source.fromServer,"Unknown source."),f=h.source.tagged||t.serverCache.isFiltered(),u=dv(e,t,h.path,h.children,i,o,f,l))}else if(n.type===fr.ACK_USER_WRITE){const h=n;h.revert?u=I5(e,t,h.path,i,o,l):u=R5(e,t,h.path,h.affectedTree,i,o,l)}else if(n.type===fr.LISTEN_COMPLETE)u=A5(e,t,n.path,i,l);else throw Wa("Unknown operation type: "+n.type);const p=l.getChanges();return C5(t,u,p),{viewCache:u,changes:p}}function C5(e,t,n){const i=t.eventCache;if(i.isFullyInitialized()){const o=i.getNode().isLeafNode()||i.getNode().isEmpty(),l=sh(e);(n.length>0||!e.eventCache.isFullyInitialized()||o&&!i.getNode().equals(l)||!i.getNode().getPriority().equals(l.getPriority()))&&n.push(HA(sh(t)))}}function XA(e,t,n,i,o,l){const u=t.eventCache;if(ah(i,n)!=null)return t;{let f,p;if(We(n))if(he(t.serverCache.isFullyInitialized(),"If change path is empty, we must have complete server data"),t.serverCache.isFiltered()){const h=bo(t),y=h instanceof Ne?h:Ne.EMPTY_NODE,_=j_(i,y);f=e.filter.updateFullNode(t.eventCache.getNode(),_,l)}else{const h=oh(i,bo(t));f=e.filter.updateFullNode(t.eventCache.getNode(),h,l)}else{const h=Fe(n);if(h===".priority"){he(xs(n)===1,"Can't have a priority with additional path components");const y=u.getNode();p=t.serverCache.getNode();const _=aE(i,n,y,p);_!=null?f=e.filter.updatePriority(y,_):f=u.getNode()}else{const y=ht(n);let _;if(u.isCompleteForChild(h)){p=t.serverCache.getNode();const v=aE(i,n,u.getNode(),p);v!=null?_=u.getNode().getImmediateChild(h).updateChild(y,v):_=u.getNode().getImmediateChild(h)}else _=P_(i,h,t.serverCache);_!=null?f=e.filter.updateChild(u.getNode(),h,_,y,o,l):f=u.getNode()}}return Lc(t,f,u.isFullyInitialized()||We(n),e.filter.filtersNodes())}}function lh(e,t,n,i,o,l,u,f){const p=t.serverCache;let h;const y=u?e.filter:e.filter.getIndexedFilter();if(We(n))h=y.updateFullNode(p.getNode(),i,null);else if(y.filtersNodes()&&!p.isFiltered()){const b=p.getNode().updateChild(n,i);h=y.updateFullNode(p.getNode(),b,null)}else{const b=Fe(n);if(!p.isCompleteForPath(n)&&xs(n)>1)return t;const x=ht(n),R=p.getNode().getImmediateChild(b).updateChild(x,i);b===".priority"?h=y.updatePriority(p.getNode(),R):h=y.updateChild(p.getNode(),b,R,x,KA,null)}const _=qA(t,h,p.isFullyInitialized()||We(n),y.filtersNodes()),v=new $_(o,_,l);return XA(e,_,n,o,v,f)}function uv(e,t,n,i,o,l,u){const f=t.eventCache;let p,h;const y=new $_(o,t,l);if(We(n))h=e.filter.updateFullNode(t.eventCache.getNode(),i,u),p=Lc(t,h,!0,e.filter.filtersNodes());else{const _=Fe(n);if(_===".priority")h=e.filter.updatePriority(t.eventCache.getNode(),i),p=Lc(t,h,f.isFullyInitialized(),f.isFiltered());else{const v=ht(n),b=f.getNode().getImmediateChild(_);let x;if(We(v))x=i;else{const D=y.getCompleteChild(_);D!=null?R_(v)===".priority"&&D.getChild(LA(v)).isEmpty()?x=D:x=D.updateChild(v,i):x=Ne.EMPTY_NODE}if(b.equals(x))p=t;else{const D=e.filter.updateChild(f.getNode(),_,x,v,y,u);p=Lc(t,D,f.isFullyInitialized(),e.filter.filtersNodes())}}}return p}function lE(e,t){return e.eventCache.isCompleteForChild(t)}function T5(e,t,n,i,o,l,u){let f=t;return i.foreach((p,h)=>{const y=Rt(n,p);lE(t,Fe(y))&&(f=uv(e,f,y,h,o,l,u))}),i.foreach((p,h)=>{const y=Rt(n,p);lE(t,Fe(y))||(f=uv(e,f,y,h,o,l,u))}),f}function cE(e,t,n){return n.foreach((i,o)=>{t=t.updateChild(i,o)}),t}function dv(e,t,n,i,o,l,u,f){if(t.serverCache.getNode().isEmpty()&&!t.serverCache.isFullyInitialized())return t;let p=t,h;We(n)?h=i:h=new ft(null).setTree(n,i);const y=t.serverCache.getNode();return h.children.inorderTraversal((_,v)=>{if(y.hasChild(_)){const b=t.serverCache.getNode().getImmediateChild(_),x=cE(e,b,v);p=lh(e,p,new ct(_),x,o,l,u,f)}}),h.children.inorderTraversal((_,v)=>{const b=!t.serverCache.isCompleteForChild(_)&&v.value===null;if(!y.hasChild(_)&&!b){const x=t.serverCache.getNode().getImmediateChild(_),D=cE(e,x,v);p=lh(e,p,new ct(_),D,o,l,u,f)}}),p}function R5(e,t,n,i,o,l,u){if(ah(o,n)!=null)return t;const f=t.serverCache.isFiltered(),p=t.serverCache;if(i.value!=null){if(We(n)&&p.isFullyInitialized()||p.isCompleteForPath(n))return lh(e,t,n,p.getNode().getChild(n),o,l,f,u);if(We(n)){let h=new ft(null);return p.getNode().forEachChild(Ca,(y,_)=>{h=h.set(new ct(y),_)}),dv(e,t,n,h,o,l,f,u)}else return t}else{let h=new ft(null);return i.foreach((y,_)=>{const v=Rt(n,y);p.isCompleteForPath(v)&&(h=h.set(y,p.getNode().getChild(v)))}),dv(e,t,n,h,o,l,f,u)}}function A5(e,t,n,i,o){const l=t.serverCache,u=qA(t,l.getNode(),l.isFullyInitialized()||We(n),l.isFiltered());return XA(e,u,n,i,KA,o)}function I5(e,t,n,i,o,l){let u;if(ah(i,n)!=null)return t;{const f=new $_(i,t,o),p=t.eventCache.getNode();let h;if(We(n)||Fe(n)===".priority"){let y;if(t.serverCache.isFullyInitialized())y=oh(i,bo(t));else{const _=t.serverCache.getNode();he(_ instanceof Ne,"serverChildren would be complete if leaf node"),y=j_(i,_)}y=y,h=e.filter.updateFullNode(p,y,l)}else{const y=Fe(n);let _=P_(i,y,t.serverCache);_==null&&t.serverCache.isCompleteForChild(y)&&(_=p.getImmediateChild(y)),_!=null?h=e.filter.updateChild(p,y,_,ht(n),f,l):t.eventCache.getNode().hasChild(y)?h=e.filter.updateChild(p,y,Ne.EMPTY_NODE,ht(n),f,l):h=p,h.isEmpty()&&t.serverCache.isFullyInitialized()&&(u=oh(i,bo(t)),u.isLeafNode()&&(h=e.filter.updateFullNode(h,u,l)))}return u=t.serverCache.isFullyInitialized()||ah(i,Ke())!=null,Lc(t,h,u,e.filter.filtersNodes())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class D5{constructor(t,n){this.query_=t,this.eventRegistrations_=[];const i=this.query_._queryParams,o=new k_(i.getIndex()),l=Y3(i);this.processor_=x5(l);const u=n.serverCache,f=n.eventCache,p=o.updateFullNode(Ne.EMPTY_NODE,u.getNode(),null),h=l.updateFullNode(Ne.EMPTY_NODE,f.getNode(),null),y=new ws(p,u.isFullyInitialized(),o.filtersNodes()),_=new ws(h,f.isFullyInitialized(),l.filtersNodes());this.viewCache_=Xh(_,y),this.eventGenerator_=new t5(this.query_)}get query(){return this.query_}}function k5(e){return e.viewCache_.serverCache.getNode()}function N5(e){return sh(e.viewCache_)}function O5(e,t){const n=bo(e.viewCache_);return n&&(e.query._queryParams.loadsAllData()||!We(t)&&!n.getImmediateChild(Fe(t)).isEmpty())?n.getChild(t):null}function uE(e){return e.eventRegistrations_.length===0}function M5(e,t){e.eventRegistrations_.push(t)}function dE(e,t,n){const i=[];if(n){he(t==null,"A cancel should cancel all event registrations.");const o=e.query._path;e.eventRegistrations_.forEach(l=>{const u=l.createCancelEvent(n,o);u&&i.push(u)})}if(t){let o=[];for(let l=0;l<e.eventRegistrations_.length;++l){const u=e.eventRegistrations_[l];if(!u.matches(t))o.push(u);else if(t.hasAnyCallback()){o=o.concat(e.eventRegistrations_.slice(l+1));break}}e.eventRegistrations_=o}else e.eventRegistrations_=[];return i}function fE(e,t,n,i){t.type===fr.MERGE&&t.source.queryId!==null&&(he(bo(e.viewCache_),"We should always have a full cache before handling merges"),he(sh(e.viewCache_),"Missing event cache, even though we have a server cache"));const o=e.viewCache_,l=E5(e.processor_,o,t,n,i);return w5(e.processor_,l.viewCache),he(l.viewCache.serverCache.isFullyInitialized()||!o.serverCache.isFullyInitialized(),"Once a server snap is complete, it should never go back"),e.viewCache_=l.viewCache,ZA(e,l.changes,l.viewCache.eventCache.getNode(),null)}function L5(e,t){const n=e.viewCache_.eventCache,i=[];return n.getNode().isLeafNode()||n.getNode().forEachChild(At,(l,u)=>{i.push(za(l,u))}),n.isFullyInitialized()&&i.push(HA(n.getNode())),ZA(e,i,n.getNode(),t)}function ZA(e,t,n,i){const o=i?[i]:e.eventRegistrations_;return n5(e.eventGenerator_,t,n,o)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let ch;class JA{constructor(){this.views=new Map}}function j5(e){he(!ch,"__referenceConstructor has already been defined"),ch=e}function P5(){return he(ch,"Reference.ts has not been loaded"),ch}function $5(e){return e.views.size===0}function U_(e,t,n,i){const o=t.source.queryId;if(o!==null){const l=e.views.get(o);return he(l!=null,"SyncTree gave us an op for an invalid query."),fE(l,t,n,i)}else{let l=[];for(const u of e.views.values())l=l.concat(fE(u,t,n,i));return l}}function eI(e,t,n,i,o){const l=t._queryIdentifier,u=e.views.get(l);if(!u){let f=oh(n,o?i:null),p=!1;f?p=!0:i instanceof Ne?(f=j_(n,i),p=!1):(f=Ne.EMPTY_NODE,p=!1);const h=Xh(new ws(f,p,!1),new ws(i,o,!1));return new D5(t,h)}return u}function U5(e,t,n,i,o,l){const u=eI(e,t,i,o,l);return e.views.has(t._queryIdentifier)||e.views.set(t._queryIdentifier,u),M5(u,n),L5(u,n)}function z5(e,t,n,i){const o=t._queryIdentifier,l=[];let u=[];const f=Es(e);if(o==="default")for(const[p,h]of e.views.entries())u=u.concat(dE(h,n,i)),uE(h)&&(e.views.delete(p),h.query._queryParams.loadsAllData()||l.push(h.query));else{const p=e.views.get(o);p&&(u=u.concat(dE(p,n,i)),uE(p)&&(e.views.delete(o),p.query._queryParams.loadsAllData()||l.push(p.query)))}return f&&!Es(e)&&l.push(new(P5())(t._repo,t._path)),{removed:l,events:u}}function tI(e){const t=[];for(const n of e.views.values())n.query._queryParams.loadsAllData()||t.push(n);return t}function ps(e,t){let n=null;for(const i of e.views.values())n=n||O5(i,t);return n}function nI(e,t){if(t._queryParams.loadsAllData())return Jh(e);{const i=t._queryIdentifier;return e.views.get(i)}}function rI(e,t){return nI(e,t)!=null}function Es(e){return Jh(e)!=null}function Jh(e){for(const t of e.views.values())if(t.query._queryParams.loadsAllData())return t;return null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let uh;function B5(e){he(!uh,"__referenceConstructor has already been defined"),uh=e}function H5(){return he(uh,"Reference.ts has not been loaded"),uh}let F5=1;class hE{constructor(t){this.listenProvider_=t,this.syncPointTree_=new ft(null),this.pendingWriteTree_=v5(),this.tagToQueryMap=new Map,this.queryToTagMap=new Map}}function iI(e,t,n,i,o){return o5(e.pendingWriteTree_,t,n,i,o),o?tl(e,new _o(O_(),t,n)):[]}function q5(e,t,n,i){a5(e.pendingWriteTree_,t,n,i);const o=ft.fromObject(n);return tl(e,new Ba(O_(),t,o))}function cs(e,t,n=!1){const i=l5(e.pendingWriteTree_,t);if(c5(e.pendingWriteTree_,t)){let l=new ft(null);return i.snap!=null?l=l.set(Ke(),!0):nn(i.children,u=>{l=l.set(new ct(u),!0)}),tl(e,new ih(i.path,l,n))}else return[]}function Eu(e,t,n){return tl(e,new _o(M_(),t,n))}function V5(e,t,n){const i=ft.fromObject(n);return tl(e,new Ba(M_(),t,i))}function G5(e,t){return tl(e,new iu(M_(),t))}function W5(e,t,n){const i=B_(e,n);if(i){const o=H_(i),l=o.path,u=o.queryId,f=un(l,t),p=new iu(L_(u),f);return F_(e,l,p)}else return[]}function dh(e,t,n,i,o=!1){const l=t._path,u=e.syncPointTree_.get(l);let f=[];if(u&&(t._queryIdentifier==="default"||rI(u,t))){const p=z5(u,t,n,i);$5(u)&&(e.syncPointTree_=e.syncPointTree_.remove(l));const h=p.removed;if(f=p.events,!o){const y=h.findIndex(v=>v._queryParams.loadsAllData())!==-1,_=e.syncPointTree_.findOnPath(l,(v,b)=>Es(b));if(y&&!_){const v=e.syncPointTree_.subtree(l);if(!v.isEmpty()){const b=K5(v);for(let x=0;x<b.length;++x){const D=b[x],R=D.query,k=lI(e,D);e.listenProvider_.startListening(Pc(R),su(e,R),k.hashFn,k.onComplete)}}}!_&&h.length>0&&!i&&(y?e.listenProvider_.stopListening(Pc(t),null):h.forEach(v=>{const b=e.queryToTagMap.get(ep(v));e.listenProvider_.stopListening(Pc(v),b)}))}X5(e,h)}return f}function sI(e,t,n,i){const o=B_(e,i);if(o!=null){const l=H_(o),u=l.path,f=l.queryId,p=un(u,t),h=new _o(L_(f),p,n);return F_(e,u,h)}else return[]}function Y5(e,t,n,i){const o=B_(e,i);if(o){const l=H_(o),u=l.path,f=l.queryId,p=un(u,t),h=ft.fromObject(n),y=new Ba(L_(f),p,h);return F_(e,u,y)}else return[]}function fv(e,t,n,i=!1){const o=t._path;let l=null,u=!1;e.syncPointTree_.foreachOnPath(o,(v,b)=>{const x=un(v,o);l=l||ps(b,x),u=u||Es(b)});let f=e.syncPointTree_.get(o);f?(u=u||Es(f),l=l||ps(f,Ke())):(f=new JA,e.syncPointTree_=e.syncPointTree_.set(o,f));let p;l!=null?p=!0:(p=!1,l=Ne.EMPTY_NODE,e.syncPointTree_.subtree(o).foreachChild((b,x)=>{const D=ps(x,Ke());D&&(l=l.updateImmediateChild(b,D))}));const h=rI(f,t);if(!h&&!t._queryParams.loadsAllData()){const v=ep(t);he(!e.queryToTagMap.has(v),"View does not exist, but we have a tag");const b=Z5();e.queryToTagMap.set(v,b),e.tagToQueryMap.set(b,v)}const y=Zh(e.pendingWriteTree_,o);let _=U5(f,t,n,y,l,p);if(!h&&!u&&!i){const v=nI(f,t);_=_.concat(J5(e,t,v))}return _}function z_(e,t,n){const o=e.pendingWriteTree_,l=e.syncPointTree_.findOnPath(t,(u,f)=>{const p=un(u,t),h=ps(f,p);if(h)return h});return WA(o,t,l,n,!0)}function Q5(e,t){const n=t._path;let i=null;e.syncPointTree_.foreachOnPath(n,(h,y)=>{const _=un(h,n);i=i||ps(y,_)});let o=e.syncPointTree_.get(n);o?i=i||ps(o,Ke()):(o=new JA,e.syncPointTree_=e.syncPointTree_.set(n,o));const l=i!=null,u=l?new ws(i,!0,!1):null,f=Zh(e.pendingWriteTree_,t._path),p=eI(o,t,f,l?u.getNode():Ne.EMPTY_NODE,l);return N5(p)}function tl(e,t){return oI(t,e.syncPointTree_,null,Zh(e.pendingWriteTree_,Ke()))}function oI(e,t,n,i){if(We(e.path))return aI(e,t,n,i);{const o=t.get(Ke());n==null&&o!=null&&(n=ps(o,Ke()));let l=[];const u=Fe(e.path),f=e.operationForChild(u),p=t.children.get(u);if(p&&f){const h=n?n.getImmediateChild(u):null,y=YA(i,u);l=l.concat(oI(f,p,h,y))}return o&&(l=l.concat(U_(o,e,i,n))),l}}function aI(e,t,n,i){const o=t.get(Ke());n==null&&o!=null&&(n=ps(o,Ke()));let l=[];return t.children.inorderTraversal((u,f)=>{const p=n?n.getImmediateChild(u):null,h=YA(i,u),y=e.operationForChild(u);y&&(l=l.concat(aI(y,f,p,h)))}),o&&(l=l.concat(U_(o,e,i,n))),l}function lI(e,t){const n=t.query,i=su(e,n);return{hashFn:()=>(k5(t)||Ne.EMPTY_NODE).hash(),onComplete:o=>{if(o==="ok")return i?W5(e,n._path,i):G5(e,n._path);{const l=G6(o,n);return dh(e,n,null,l)}}}}function su(e,t){const n=ep(t);return e.queryToTagMap.get(n)}function ep(e){return e._path.toString()+"$"+e._queryIdentifier}function B_(e,t){return e.tagToQueryMap.get(t)}function H_(e){const t=e.indexOf("$");return he(t!==-1&&t<e.length-1,"Bad queryKey."),{queryId:e.substr(t+1),path:new ct(e.substr(0,t))}}function F_(e,t,n){const i=e.syncPointTree_.get(t);he(i,"Missing sync point for query tag that we're tracking");const o=Zh(e.pendingWriteTree_,t);return U_(i,n,o,null)}function K5(e){return e.fold((t,n,i)=>{if(n&&Es(n))return[Jh(n)];{let o=[];return n&&(o=tI(n)),nn(i,(l,u)=>{o=o.concat(u)}),o}})}function Pc(e){return e._queryParams.loadsAllData()&&!e._queryParams.isDefault()?new(H5())(e._repo,e._path):e}function X5(e,t){for(let n=0;n<t.length;++n){const i=t[n];if(!i._queryParams.loadsAllData()){const o=ep(i),l=e.queryToTagMap.get(o);e.queryToTagMap.delete(o),e.tagToQueryMap.delete(l)}}}function Z5(){return F5++}function J5(e,t,n){const i=t._path,o=su(e,t),l=lI(e,n),u=e.listenProvider_.startListening(Pc(t),o,l.hashFn,l.onComplete),f=e.syncPointTree_.subtree(i);if(o)he(!Es(f.value),"If we're adding a query, it shouldn't be shadowed");else{const p=f.fold((h,y,_)=>{if(!We(h)&&y&&Es(y))return[Jh(y).query];{let v=[];return y&&(v=v.concat(tI(y).map(b=>b.query))),nn(_,(b,x)=>{v=v.concat(x)}),v}});for(let h=0;h<p.length;++h){const y=p[h];e.listenProvider_.stopListening(Pc(y),su(e,y))}}return u}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class q_{constructor(t){this.node_=t}getImmediateChild(t){const n=this.node_.getImmediateChild(t);return new q_(n)}node(){return this.node_}}class V_{constructor(t,n){this.syncTree_=t,this.path_=n}getImmediateChild(t){const n=Rt(this.path_,t);return new V_(this.syncTree_,n)}node(){return z_(this.syncTree_,this.path_)}}const eU=function(e){return e=e||{},e.timestamp=e.timestamp||new Date().getTime(),e},pE=function(e,t,n){if(!e||typeof e!="object")return e;if(he(".sv"in e,"Unexpected leaf node or priority contents"),typeof e[".sv"]=="string")return tU(e[".sv"],t,n);if(typeof e[".sv"]=="object")return nU(e[".sv"],t);he(!1,"Unexpected server value: "+JSON.stringify(e,null,2))},tU=function(e,t,n){switch(e){case"timestamp":return n.timestamp;default:he(!1,"Unexpected server value: "+e)}},nU=function(e,t,n){e.hasOwnProperty("increment")||he(!1,"Unexpected server value: "+JSON.stringify(e,null,2));const i=e.increment;typeof i!="number"&&he(!1,"Unexpected increment value: "+i);const o=t.node();if(he(o!==null&&typeof o<"u","Expected ChildrenNode.EMPTY_NODE for nulls"),!o.isLeafNode())return i;const u=o.getValue();return typeof u!="number"?i:u+i},cI=function(e,t,n,i){return G_(t,new V_(n,e),i)},uI=function(e,t,n){return G_(e,new q_(t),n)};function G_(e,t,n){const i=e.getPriority().val(),o=pE(i,t.getImmediateChild(".priority"),n);let l;if(e.isLeafNode()){const u=e,f=pE(u.getValue(),t,n);return f!==u.getValue()||o!==u.getPriority().val()?new Ht(f,Pt(o)):e}else{const u=e;return l=u,o!==u.getPriority().val()&&(l=l.updatePriority(new Ht(o))),u.forEachChild(At,(f,p)=>{const h=G_(p,t.getImmediateChild(f),n);h!==p&&(l=l.updateImmediateChild(f,h))}),l}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class W_{constructor(t="",n=null,i={children:{},childCount:0}){this.name=t,this.parent=n,this.node=i}}function Y_(e,t){let n=t instanceof ct?t:new ct(t),i=e,o=Fe(n);for(;o!==null;){const l=ja(i.node.children,o)||{children:{},childCount:0};i=new W_(o,i,l),n=ht(n),o=Fe(n)}return i}function nl(e){return e.node.value}function dI(e,t){e.node.value=t,hv(e)}function fI(e){return e.node.childCount>0}function rU(e){return nl(e)===void 0&&!fI(e)}function tp(e,t){nn(e.node.children,(n,i)=>{t(new W_(n,e,i))})}function hI(e,t,n,i){n&&t(e),tp(e,o=>{hI(o,t,!0)})}function iU(e,t,n){let i=e.parent;for(;i!==null;){if(t(i))return!0;i=i.parent}return!1}function Cu(e){return new ct(e.parent===null?e.name:Cu(e.parent)+"/"+e.name)}function hv(e){e.parent!==null&&sU(e.parent,e.name,e)}function sU(e,t,n){const i=rU(n),o=$r(e.node.children,t);i&&o?(delete e.node.children[t],e.node.childCount--,hv(e)):!i&&!o&&(e.node.children[t]=n.node,e.node.childCount++,hv(e))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const oU=/[\[\].#$\/\u0000-\u001F\u007F]/,aU=/[\[\].#$\u0000-\u001F\u007F]/,iy=10*1024*1024,Q_=function(e){return typeof e=="string"&&e.length!==0&&!oU.test(e)},pI=function(e){return typeof e=="string"&&e.length!==0&&!aU.test(e)},lU=function(e){return e&&(e=e.replace(/^\/*\.info(\/|$)/,"/")),pI(e)},cU=function(e){return e===null||typeof e=="string"||typeof e=="number"&&!x_(e)||e&&typeof e=="object"&&$r(e,".sv")},mI=function(e,t,n,i){i&&t===void 0||np(zh(e,"value"),t,n)},np=function(e,t,n){const i=n instanceof ct?new T3(n,e):n;if(t===void 0)throw new Error(e+"contains undefined "+ro(i));if(typeof t=="function")throw new Error(e+"contains a function "+ro(i)+" with contents = "+t.toString());if(x_(t))throw new Error(e+"contains "+t.toString()+" "+ro(i));if(typeof t=="string"&&t.length>iy/3&&Bh(t)>iy)throw new Error(e+"contains a string greater than "+iy+" utf8 bytes "+ro(i)+" ('"+t.substring(0,50)+"...')");if(t&&typeof t=="object"){let o=!1,l=!1;if(nn(t,(u,f)=>{if(u===".value")o=!0;else if(u!==".priority"&&u!==".sv"&&(l=!0,!Q_(u)))throw new Error(e+" contains an invalid key ("+u+") "+ro(i)+`.  Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`);R3(i,u),np(e,f,i),A3(i)}),o&&l)throw new Error(e+' contains ".value" child '+ro(i)+" in addition to actual children.")}},uU=function(e,t){let n,i;for(n=0;n<t.length;n++){i=t[n];const l=eu(i);for(let u=0;u<l.length;u++)if(!(l[u]===".priority"&&u===l.length-1)){if(!Q_(l[u]))throw new Error(e+"contains an invalid key ("+l[u]+") in path "+i.toString()+`. Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`)}}t.sort(C3);let o=null;for(n=0;n<t.length;n++){if(i=t[n],o!==null&&Xn(o,i))throw new Error(e+"contains a path "+o.toString()+" that is ancestor of another path "+i.toString());o=i}},dU=function(e,t,n,i){const o=zh(e,"values");if(!(t&&typeof t=="object")||Array.isArray(t))throw new Error(o+" must be an object containing the children to replace.");const l=[];nn(t,(u,f)=>{const p=new ct(u);if(np(o,f,Rt(n,p)),R_(p)===".priority"&&!cU(f))throw new Error(o+"contains an invalid value for '"+p.toString()+"', which must be a valid Firebase priority (a string, finite number, server value, or null).");l.push(p)}),uU(o,l)},gI=function(e,t,n,i){if(!pI(n))throw new Error(zh(e,t)+'was an invalid path = "'+n+`". Paths must be non-empty strings and can't contain ".", "#", "$", "[", or "]"`)},fU=function(e,t,n,i){n&&(n=n.replace(/^\/*\.info(\/|$)/,"/")),gI(e,t,n)},K_=function(e,t){if(Fe(t)===".info")throw new Error(e+" failed = Can't modify data under /.info/")},hU=function(e,t){const n=t.path.toString();if(typeof t.repoInfo.host!="string"||t.repoInfo.host.length===0||!Q_(t.repoInfo.namespace)&&t.repoInfo.host.split(":")[0]!=="localhost"||n.length!==0&&!lU(n))throw new Error(zh(e,"url")+`must be a valid firebase URL and the path can't contain ".", "#", "$", "[", or "]".`)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pU{constructor(){this.eventLists_=[],this.recursionDepth_=0}}function rp(e,t){let n=null;for(let i=0;i<t.length;i++){const o=t[i],l=o.getPath();n!==null&&!A_(l,n.path)&&(e.eventLists_.push(n),n=null),n===null&&(n={events:[],path:l}),n.events.push(o)}n&&e.eventLists_.push(n)}function yI(e,t,n){rp(e,n),vI(e,i=>A_(i,t))}function tr(e,t,n){rp(e,n),vI(e,i=>Xn(i,t)||Xn(t,i))}function vI(e,t){e.recursionDepth_++;let n=!0;for(let i=0;i<e.eventLists_.length;i++){const o=e.eventLists_[i];if(o){const l=o.path;t(l)?(mU(e.eventLists_[i]),e.eventLists_[i]=null):n=!1}}n&&(e.eventLists_=[]),e.recursionDepth_--}function mU(e){for(let t=0;t<e.events.length;t++){const n=e.events[t];if(n!==null){e.events[t]=null;const i=n.getEventRunner();Oc&&en("event: "+n.toString()),el(i)}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gU="repo_interrupt",yU=25;class vU{constructor(t,n,i,o){this.repoInfo_=t,this.forceRestClient_=n,this.authTokenProvider_=i,this.appCheckProvider_=o,this.dataUpdateCount=0,this.statsListener_=null,this.eventQueue_=new pU,this.nextWriteId_=1,this.interceptServerDataCallback_=null,this.onDisconnect_=rh(),this.transactionQueueTree_=new W_,this.persistentConnection_=null,this.key=this.repoInfo_.toURLString()}toString(){return(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host}}function _U(e,t,n){if(e.stats_=C_(e.repoInfo_),e.forceRestClient_||K6())e.server_=new nh(e.repoInfo_,(i,o,l,u)=>{mE(e,i,o,l,u)},e.authTokenProvider_,e.appCheckProvider_),setTimeout(()=>gE(e,!0),0);else{if(typeof n<"u"&&n!==null){if(typeof n!="object")throw new Error("Only objects are supported for option databaseAuthVariableOverride");try{$t(n)}catch(i){throw new Error("Invalid authOverride provided: "+i)}}e.persistentConnection_=new gi(e.repoInfo_,t,(i,o,l,u)=>{mE(e,i,o,l,u)},i=>{gE(e,i)},i=>{bU(e,i)},e.authTokenProvider_,e.appCheckProvider_,n),e.server_=e.persistentConnection_}e.authTokenProvider_.addTokenChangeListener(i=>{e.server_.refreshAuthToken(i)}),e.appCheckProvider_.addTokenChangeListener(i=>{e.server_.refreshAppCheckToken(i.token)}),e.statsReporter_=t3(e.repoInfo_,()=>new e5(e.stats_,e.server_)),e.infoData_=new Q3,e.infoSyncTree_=new hE({startListening:(i,o,l,u)=>{let f=[];const p=e.infoData_.getNode(i._path);return p.isEmpty()||(f=Eu(e.infoSyncTree_,i._path,p),setTimeout(()=>{u("ok")},0)),f},stopListening:()=>{}}),X_(e,"connected",!1),e.serverSyncTree_=new hE({startListening:(i,o,l,u)=>(e.server_.listen(i,l,o,(f,p)=>{const h=u(f,p);tr(e.eventQueue_,i._path,h)}),[]),stopListening:(i,o)=>{e.server_.unlisten(i,o)}})}function _I(e){const n=e.infoData_.getNode(new ct(".info/serverTimeOffset")).val()||0;return new Date().getTime()+n}function ip(e){return eU({timestamp:_I(e)})}function mE(e,t,n,i,o){e.dataUpdateCount++;const l=new ct(t);n=e.interceptServerDataCallback_?e.interceptServerDataCallback_(t,n):n;let u=[];if(o)if(i){const p=Vf(n,h=>Pt(h));u=Y5(e.serverSyncTree_,l,p,o)}else{const p=Pt(n);u=sI(e.serverSyncTree_,l,p,o)}else if(i){const p=Vf(n,h=>Pt(h));u=V5(e.serverSyncTree_,l,p)}else{const p=Pt(n);u=Eu(e.serverSyncTree_,l,p)}let f=l;u.length>0&&(f=Fa(e,l)),tr(e.eventQueue_,f,u)}function gE(e,t){X_(e,"connected",t),t===!1&&EU(e)}function bU(e,t){nn(t,(n,i)=>{X_(e,n,i)})}function X_(e,t,n){const i=new ct("/.info/"+t),o=Pt(n);e.infoData_.updateSnapshot(i,o);const l=Eu(e.infoSyncTree_,i,o);tr(e.eventQueue_,i,l)}function Z_(e){return e.nextWriteId_++}function SU(e,t,n){const i=Q5(e.serverSyncTree_,t);return i!=null?Promise.resolve(i):e.server_.get(t).then(o=>{const l=Pt(o).withIndex(t._queryParams.getIndex());fv(e.serverSyncTree_,t,n,!0);let u;if(t._queryParams.loadsAllData())u=Eu(e.serverSyncTree_,t._path,l);else{const f=su(e.serverSyncTree_,t);u=sI(e.serverSyncTree_,t._path,l,f)}return tr(e.eventQueue_,t._path,u),dh(e.serverSyncTree_,t,n,null,!0),l},o=>(Tu(e,"get for query "+$t(t)+" failed: "+o),Promise.reject(new Error(o))))}function xU(e,t,n,i,o){Tu(e,"set",{path:t.toString(),value:n,priority:i});const l=ip(e),u=Pt(n,i),f=z_(e.serverSyncTree_,t),p=uI(u,f,l),h=Z_(e),y=iI(e.serverSyncTree_,t,p,h,!0);rp(e.eventQueue_,y),e.server_.put(t.toString(),u.val(!0),(v,b)=>{const x=v==="ok";x||dn("set at "+t+" failed: "+v);const D=cs(e.serverSyncTree_,h,!x);tr(e.eventQueue_,t,D),pv(e,o,v,b)});const _=eb(e,t);Fa(e,_),tr(e.eventQueue_,_,[])}function wU(e,t,n,i){Tu(e,"update",{path:t.toString(),value:n});let o=!0;const l=ip(e),u={};if(nn(n,(f,p)=>{o=!1,u[f]=cI(Rt(t,f),Pt(p),e.serverSyncTree_,l)}),o)en("update() called with empty data.  Don't do anything."),pv(e,i,"ok",void 0);else{const f=Z_(e),p=q5(e.serverSyncTree_,t,u,f);rp(e.eventQueue_,p),e.server_.merge(t.toString(),n,(h,y)=>{const _=h==="ok";_||dn("update at "+t+" failed: "+h);const v=cs(e.serverSyncTree_,f,!_),b=v.length>0?Fa(e,t):t;tr(e.eventQueue_,b,v),pv(e,i,h,y)}),nn(n,h=>{const y=eb(e,Rt(t,h));Fa(e,y)}),tr(e.eventQueue_,t,[])}}function EU(e){Tu(e,"onDisconnectEvents");const t=ip(e),n=rh();ov(e.onDisconnect_,Ke(),(o,l)=>{const u=cI(o,l,e.serverSyncTree_,t);FA(n,o,u)});let i=[];ov(n,Ke(),(o,l)=>{i=i.concat(Eu(e.serverSyncTree_,o,l));const u=eb(e,o);Fa(e,u)}),e.onDisconnect_=rh(),tr(e.eventQueue_,Ke(),i)}function CU(e,t,n){let i;Fe(t._path)===".info"?i=fv(e.infoSyncTree_,t,n):i=fv(e.serverSyncTree_,t,n),yI(e.eventQueue_,t._path,i)}function yE(e,t,n){let i;Fe(t._path)===".info"?i=dh(e.infoSyncTree_,t,n):i=dh(e.serverSyncTree_,t,n),yI(e.eventQueue_,t._path,i)}function TU(e){e.persistentConnection_&&e.persistentConnection_.interrupt(gU)}function Tu(e,...t){let n="";e.persistentConnection_&&(n=e.persistentConnection_.id+":"),en(n,...t)}function pv(e,t,n,i){t&&el(()=>{if(n==="ok")t(null);else{const o=(n||"error").toUpperCase();let l=o;i&&(l+=": "+i);const u=new Error(l);u.code=o,t(u)}})}function bI(e,t,n){return z_(e.serverSyncTree_,t,n)||Ne.EMPTY_NODE}function J_(e,t=e.transactionQueueTree_){if(t||sp(e,t),nl(t)){const n=xI(e,t);he(n.length>0,"Sending zero length transaction queue"),n.every(o=>o.status===0)&&RU(e,Cu(t),n)}else fI(t)&&tp(t,n=>{J_(e,n)})}function RU(e,t,n){const i=n.map(h=>h.currentWriteId),o=bI(e,t,i);let l=o;const u=o.hash();for(let h=0;h<n.length;h++){const y=n[h];he(y.status===0,"tryToSendTransactionQueue_: items in queue should all be run."),y.status=1,y.retryCount++;const _=un(t,y.path);l=l.updateChild(_,y.currentOutputSnapshotRaw)}const f=l.val(!0),p=t;e.server_.put(p.toString(),f,h=>{Tu(e,"transaction put response",{path:p.toString(),status:h});let y=[];if(h==="ok"){const _=[];for(let v=0;v<n.length;v++)n[v].status=2,y=y.concat(cs(e.serverSyncTree_,n[v].currentWriteId)),n[v].onComplete&&_.push(()=>n[v].onComplete(null,!0,n[v].currentOutputSnapshotResolved)),n[v].unwatcher();sp(e,Y_(e.transactionQueueTree_,t)),J_(e,e.transactionQueueTree_),tr(e.eventQueue_,t,y);for(let v=0;v<_.length;v++)el(_[v])}else{if(h==="datastale")for(let _=0;_<n.length;_++)n[_].status===3?n[_].status=4:n[_].status=0;else{dn("transaction at "+p.toString()+" failed: "+h);for(let _=0;_<n.length;_++)n[_].status=4,n[_].abortReason=h}Fa(e,t)}},u)}function Fa(e,t){const n=SI(e,t),i=Cu(n),o=xI(e,n);return AU(e,o,i),i}function AU(e,t,n){if(t.length===0)return;const i=[];let o=[];const u=t.filter(f=>f.status===0).map(f=>f.currentWriteId);for(let f=0;f<t.length;f++){const p=t[f],h=un(n,p.path);let y=!1,_;if(he(h!==null,"rerunTransactionsUnderNode_: relativePath should not be null."),p.status===4)y=!0,_=p.abortReason,o=o.concat(cs(e.serverSyncTree_,p.currentWriteId,!0));else if(p.status===0)if(p.retryCount>=yU)y=!0,_="maxretry",o=o.concat(cs(e.serverSyncTree_,p.currentWriteId,!0));else{const v=bI(e,p.path,u);p.currentInputSnapshot=v;const b=t[f].update(v.val());if(b!==void 0){np("transaction failed: Data returned ",b,p.path);let x=Pt(b);typeof b=="object"&&b!=null&&$r(b,".priority")||(x=x.updatePriority(v.getPriority()));const R=p.currentWriteId,k=ip(e),M=uI(x,v,k);p.currentOutputSnapshotRaw=x,p.currentOutputSnapshotResolved=M,p.currentWriteId=Z_(e),u.splice(u.indexOf(R),1),o=o.concat(iI(e.serverSyncTree_,p.path,M,p.currentWriteId,p.applyLocally)),o=o.concat(cs(e.serverSyncTree_,R,!0))}else y=!0,_="nodata",o=o.concat(cs(e.serverSyncTree_,p.currentWriteId,!0))}tr(e.eventQueue_,n,o),o=[],y&&(t[f].status=2,(function(v){setTimeout(v,Math.floor(0))})(t[f].unwatcher),t[f].onComplete&&(_==="nodata"?i.push(()=>t[f].onComplete(null,!1,t[f].currentInputSnapshot)):i.push(()=>t[f].onComplete(new Error(_),!1,null))))}sp(e,e.transactionQueueTree_);for(let f=0;f<i.length;f++)el(i[f]);J_(e,e.transactionQueueTree_)}function SI(e,t){let n,i=e.transactionQueueTree_;for(n=Fe(t);n!==null&&nl(i)===void 0;)i=Y_(i,n),t=ht(t),n=Fe(t);return i}function xI(e,t){const n=[];return wI(e,t,n),n.sort((i,o)=>i.order-o.order),n}function wI(e,t,n){const i=nl(t);if(i)for(let o=0;o<i.length;o++)n.push(i[o]);tp(t,o=>{wI(e,o,n)})}function sp(e,t){const n=nl(t);if(n){let i=0;for(let o=0;o<n.length;o++)n[o].status!==2&&(n[i]=n[o],i++);n.length=i,dI(t,n.length>0?n:void 0)}tp(t,i=>{sp(e,i)})}function eb(e,t){const n=Cu(SI(e,t)),i=Y_(e.transactionQueueTree_,t);return iU(i,o=>{sy(e,o)}),sy(e,i),hI(i,o=>{sy(e,o)}),n}function sy(e,t){const n=nl(t);if(n){const i=[];let o=[],l=-1;for(let u=0;u<n.length;u++)n[u].status===3||(n[u].status===1?(he(l===u-1,"All SENT items should be at beginning of queue."),l=u,n[u].status=3,n[u].abortReason="set"):(he(n[u].status===0,"Unexpected transaction status in abort"),n[u].unwatcher(),o=o.concat(cs(e.serverSyncTree_,n[u].currentWriteId,!0)),n[u].onComplete&&i.push(n[u].onComplete.bind(null,new Error("set"),!1,null))));l===-1?dI(t,void 0):n.length=l+1,tr(e.eventQueue_,Cu(t),o);for(let u=0;u<i.length;u++)el(i[u])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function IU(e){let t="";const n=e.split("/");for(let i=0;i<n.length;i++)if(n[i].length>0){let o=n[i];try{o=decodeURIComponent(o.replace(/\+/g," "))}catch{}t+="/"+o}return t}function DU(e){const t={};e.charAt(0)==="?"&&(e=e.substring(1));for(const n of e.split("&")){if(n.length===0)continue;const i=n.split("=");i.length===2?t[decodeURIComponent(i[0])]=decodeURIComponent(i[1]):dn(`Invalid query segment '${n}' in query '${e}'`)}return t}const vE=function(e,t){const n=kU(e),i=n.namespace;n.domain==="firebase.com"&&bi(n.host+" is no longer supported. Please use <YOUR FIREBASE>.firebaseio.com instead"),(!i||i==="undefined")&&n.domain!=="localhost"&&bi("Cannot parse Firebase url. Please use https://<YOUR FIREBASE>.firebaseio.com"),n.secure||B6();const o=n.scheme==="ws"||n.scheme==="wss";return{repoInfo:new TA(n.host,n.secure,i,o,t,"",i!==n.subdomain),path:new ct(n.pathString)}},kU=function(e){let t="",n="",i="",o="",l="",u=!0,f="https",p=443;if(typeof e=="string"){let h=e.indexOf("//");h>=0&&(f=e.substring(0,h-1),e=e.substring(h+2));let y=e.indexOf("/");y===-1&&(y=e.length);let _=e.indexOf("?");_===-1&&(_=e.length),t=e.substring(0,Math.min(y,_)),y<_&&(o=IU(e.substring(y,_)));const v=DU(e.substring(Math.min(e.length,_)));h=t.indexOf(":"),h>=0?(u=f==="https"||f==="wss",p=parseInt(t.substring(h+1),10)):h=t.length;const b=t.slice(0,h);if(b.toLowerCase()==="localhost")n="localhost";else if(b.split(".").length<=2)n=b;else{const x=t.indexOf(".");i=t.substring(0,x).toLowerCase(),n=t.substring(x+1),l=i}"ns"in v&&(l=v.ns)}return{host:t,port:p,domain:n,subdomain:i,secure:u,scheme:f,pathString:o,namespace:l}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _E="-0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz",NU=(function(){let e=0;const t=[];return function(n){const i=n===e;e=n;let o;const l=new Array(8);for(o=7;o>=0;o--)l[o]=_E.charAt(n%64),n=Math.floor(n/64);he(n===0,"Cannot push at time == 0");let u=l.join("");if(i){for(o=11;o>=0&&t[o]===63;o--)t[o]=0;t[o]++}else for(o=0;o<12;o++)t[o]=Math.floor(Math.random()*64);for(o=0;o<12;o++)u+=_E.charAt(t[o]);return he(u.length===20,"nextPushId: Length should be 20."),u}})();/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class OU{constructor(t,n,i,o){this.eventType=t,this.eventRegistration=n,this.snapshot=i,this.prevName=o}getPath(){const t=this.snapshot.ref;return this.eventType==="value"?t._path:t.parent._path}getEventType(){return this.eventType}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.getPath().toString()+":"+this.eventType+":"+$t(this.snapshot.exportVal())}}class MU{constructor(t,n,i){this.eventRegistration=t,this.error=n,this.path=i}getPath(){return this.path}getEventType(){return"cancel"}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.path.toString()+":cancel"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class EI{constructor(t,n){this.snapshotCallback=t,this.cancelCallback=n}onValue(t,n){this.snapshotCallback.call(null,t,n)}onCancel(t){return he(this.hasCancelCallback,"Raising a cancel event on a listener with no cancel callback"),this.cancelCallback.call(null,t)}get hasCancelCallback(){return!!this.cancelCallback}matches(t){return this.snapshotCallback===t.snapshotCallback||this.snapshotCallback.userCallback!==void 0&&this.snapshotCallback.userCallback===t.snapshotCallback.userCallback&&this.snapshotCallback.context===t.snapshotCallback.context}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tb{constructor(t,n,i,o){this._repo=t,this._path=n,this._queryParams=i,this._orderByCalled=o}get key(){return We(this._path)?null:R_(this._path)}get ref(){return new Ci(this._repo,this._path)}get _queryIdentifier(){const t=rE(this._queryParams),n=w_(t);return n==="{}"?"default":n}get _queryObject(){return rE(this._queryParams)}isEqual(t){if(t=Wt(t),!(t instanceof tb))return!1;const n=this._repo===t._repo,i=A_(this._path,t._path),o=this._queryIdentifier===t._queryIdentifier;return n&&i&&o}toJSON(){return this.toString()}toString(){return this._repo.toString()+E3(this._path)}}class Ci extends tb{constructor(t,n){super(t,n,new N_,!1)}get parent(){const t=LA(this._path);return t===null?null:new Ci(this._repo,t)}get root(){let t=this;for(;t.parent!==null;)t=t.parent;return t}}class ou{constructor(t,n,i){this._node=t,this.ref=n,this._index=i}get priority(){return this._node.getPriority().val()}get key(){return this.ref.key}get size(){return this._node.numChildren()}child(t){const n=new ct(t),i=au(this.ref,t);return new ou(this._node.getChild(n),i,At)}exists(){return!this._node.isEmpty()}exportVal(){return this._node.val(!0)}forEach(t){return this._node.isLeafNode()?!1:!!this._node.forEachChild(this._index,(i,o)=>t(new ou(o,au(this.ref,i),At)))}hasChild(t){const n=new ct(t);return!this._node.getChild(n).isEmpty()}hasChildren(){return this._node.isLeafNode()?!1:!this._node.isEmpty()}toJSON(){return this.exportVal()}val(){return this._node.val()}}function Mn(e,t){return e=Wt(e),e._checkNotDeleted("ref"),t!==void 0?au(e._root,t):e._root}function au(e,t){return e=Wt(e),Fe(e._path)===null?fU("child","path",t):gI("child","path",t),new Ci(e._repo,Rt(e._path,t))}function LU(e,t){e=Wt(e),K_("push",e._path),mI("push",t,e._path,!0);const n=_I(e._repo),i=NU(n),o=au(e,i),l=au(e,i);let u;return t!=null?u=nb(l,t).then(()=>l):u=Promise.resolve(l),o.then=u.then.bind(u),o.catch=u.then.bind(u,void 0),o}function CI(e){return K_("remove",e._path),nb(e,null)}function nb(e,t){e=Wt(e),K_("set",e._path),mI("set",t,e._path,!1);const n=new mu;return xU(e._repo,e._path,t,null,n.wrapCallback(()=>{})),n.promise}function TI(e,t){dU("update",t,e._path);const n=new mu;return wU(e._repo,e._path,t,n.wrapCallback(()=>{})),n.promise}function RI(e){e=Wt(e);const t=new EI(()=>{}),n=new op(t);return SU(e._repo,e,n).then(i=>new ou(i,new Ci(e._repo,e._path),e._queryParams.getIndex()))}class op{constructor(t){this.callbackContext=t}respondsTo(t){return t==="value"}createEvent(t,n){const i=n._queryParams.getIndex();return new OU("value",this,new ou(t.snapshotNode,new Ci(n._repo,n._path),i))}getEventRunner(t){return t.getEventType()==="cancel"?()=>this.callbackContext.onCancel(t.error):()=>this.callbackContext.onValue(t.snapshot,null)}createCancelEvent(t,n){return this.callbackContext.hasCancelCallback?new MU(this,t,n):null}matches(t){return t instanceof op?!t.callbackContext||!this.callbackContext?!0:t.callbackContext.matches(this.callbackContext):!1}hasAnyCallback(){return this.callbackContext!==null}}function jU(e,t,n,i,o){let l;if(typeof i=="object"&&(l=void 0,o=i),typeof i=="function"&&(l=i),o&&o.onlyOnce){const p=n,h=(y,_)=>{yE(e._repo,e,f),p(y,_)};h.userCallback=n.userCallback,h.context=n.context,n=h}const u=new EI(n,l||void 0),f=new op(u);return CU(e._repo,e,f),()=>yE(e._repo,e,f)}function Ru(e,t,n,i){return jU(e,"value",t,n,i)}j5(Ci);B5(Ci);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const PU="FIREBASE_DATABASE_EMULATOR_HOST",mv={};let $U=!1;function UU(e,t,n,i){const o=t.lastIndexOf(":"),l=t.substring(0,o),u=Ya(l);e.repoInfo_=new TA(t,u,e.repoInfo_.namespace,e.repoInfo_.webSocketOnly,e.repoInfo_.nodeAdmin,e.repoInfo_.persistenceKey,e.repoInfo_.includeNamespaceInQueryParams,!0,n),i&&(e.authTokenProvider_=i)}function zU(e,t,n,i,o){let l=i||e.options.databaseURL;l===void 0&&(e.options.projectId||bi("Can't determine Firebase Database URL. Be sure to include  a Project ID when calling firebase.initializeApp()."),en("Using default host for project ",e.options.projectId),l=`${e.options.projectId}-default-rtdb.firebaseio.com`);let u=vE(l,o),f=u.repoInfo,p;typeof process<"u"&&Uw&&(p=Uw[PU]),p?(l=`http://${p}?ns=${f.namespace}`,u=vE(l,o),f=u.repoInfo):u.repoInfo.secure;const h=new Z6(e.name,e.options,t);hU("Invalid Firebase Database URL",u),We(u.path)||bi("Database URL must point to the root of a Firebase Database (not including a child path).");const y=HU(f,e,h,new X6(e,n));return new FU(y,e)}function BU(e,t){const n=mv[t];(!n||n[e.key]!==e)&&bi(`Database ${t}(${e.repoInfo_}) has already been deleted.`),TU(e),delete n[e.key]}function HU(e,t,n,i){let o=mv[t.name];o||(o={},mv[t.name]=o);let l=o[e.toURLString()];return l&&bi("Database initialized multiple times. Please make sure the format of the database URL matches with each database() call."),l=new vU(e,$U,n,i),o[e.toURLString()]=l,l}class FU{constructor(t,n){this._repoInternal=t,this.app=n,this.type="database",this._instanceStarted=!1}get _repo(){return this._instanceStarted||(_U(this._repoInternal,this.app.options.appId,this.app.options.databaseAuthVariableOverride),this._instanceStarted=!0),this._repoInternal}get _root(){return this._rootInternal||(this._rootInternal=new Ci(this._repo,Ke())),this._rootInternal}_delete(){return this._rootInternal!==null&&(BU(this._repo,this.app.name),this._repoInternal=null,this._rootInternal=null),Promise.resolve()}_checkNotDeleted(t){this._rootInternal===null&&bi("Cannot call "+t+" on a deleted database.")}}function qU(e=c_(),t){const n=Ka(e,"database").getImmediate({identifier:t});if(!n._instanceStarted){const i=Mj("database");i&&VU(n,...i)}return n}function VU(e,t,n,i={}){e=Wt(e),e._checkNotDeleted("useEmulator");const o=`${t}:${n}`,l=e._repoInternal;if(e._instanceStarted){if(o===e._repoInternal.repoInfo_.host&&ho(i,l.repoInfo_.emulatorOptions))return;bi("connectDatabaseEmulator() cannot initialize or alter the emulator configuration after the database instance has started.")}let u;if(l.repoInfo_.nodeAdmin)i.mockUserToken&&bi('mockUserToken is not supported by the Admin SDK. For client access with mock users, please use the "firebase" package instead of "firebase-admin".'),u=new Tf(Tf.OWNER);else if(i.mockUserToken){const f=typeof i.mockUserToken=="string"?i.mockUserToken:Lj(i.mockUserToken,e.app.options.projectId);u=new Tf(f)}Ya(t)&&(yR(t),vR("Database",!0)),UU(l,o,i,u)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function GU(e){L6(Xa),Lr(new _r("database",(t,{instanceIdentifier:n})=>{const i=t.getProvider("app").getImmediate(),o=t.getProvider("auth-internal"),l=t.getProvider("app-check-internal");return zU(i,o,l,n)},"PUBLIC").setMultipleInstances(!0)),Zn(zw,Bw,e),Zn(zw,Bw,"esm2020")}gi.prototype.simpleListen=function(e,t){this.sendRequest("q",{p:e},t)};gi.prototype.echo=function(e,t){this.sendRequest("echo",{d:e},t)};GU();const WU=10,YU=e=>{const t=e.waitlist_max_override;if(typeof t=="number"&&t>0)return t;const n=e.offering_type?.waitlist_max;return typeof n=="number"&&n>0?n:WU},QU=e=>!e.is_full&&e.waiting_count===0,KU=e=>e.waiting_count>=YU(e),XU=e=>QU(e)?"free":KU(e)?"full":"waitlist",fn={7248695:{location:"New York",timezone:"America/New_York"},7248663:{location:"London",timezone:"Europe/London"}},AI="7248695",ZU=10080*60*1e3,JU=(e,t)=>{if(!t.timeRanges)return!0;const n=fn[t.studioId]?.timezone;if(!n)return!1;const i=new Date(e.starts_at),o=new Date(i.toLocaleString("en-US",{timeZone:"UTC"})),l=new Date(i.toLocaleString("en-US",{timeZone:n})),u=o.getTime()-l.getTime();i.setTime(i.getTime()-u);const f=t.timeRanges[i.getDay()];if(!f)return!1;const p=i.getHours()*60+i.getMinutes();return f.startMin<=p&&f.endMin>=p},II=(e,t)=>{const n=[];return(t.maxStatus==="free"&&e.status!=="free"||t.maxStatus==="waitlist"&&e.status==="full")&&n.push("status"),t.disciplines&&t.disciplines.map(String).indexOf(e.disciplineId)===-1&&n.push("discipline"),t.instructors&&!e.instructors.some(o=>t.instructors.indexOf(o.id)!==-1)&&n.push("instructor"),JU(e,t)||n.push("time"),n.length===0?{type:"match"}:n.length===1?{type:"near-miss",reason:n[0]}:{type:"skipped"}},lu="https://schedule.studio.onepeloton.com/api/v2",rb="https://cors.abbondanzo.workers.dev",oy=e=>({"Teamup-Request-Mode":"customer","Teamup-Provider-ID":e}),ez=e=>{const{localStartsAtGte:t=new Date,localStartsAtLte:n,fields:i,expand:o,corsProxy:l=!1}=e,u=l?`${rb}/${lu}`:lu,f=new URLSearchParams({local_starts_at_gte:t.toISOString().replace("Z",""),page_size:"500",sort:"start"});return i&&i.length>0&&f.set("fields",i.join(",")),o&&o.length>0&&f.set("expand",o.join(",")),n&&f.set("local_starts_at_lte",n.toISOString().replace("Z","")),`${u}/events?${f}`},bE=(e,t=!1)=>{const{search:n}=new URL(e);return`${t?`${rb}/${lu}`:lu}/events${n}`},tz=async(e,t,n=!1)=>{const i=await t(e);if(!i.next)return i.results;const o=[...i.results];let l=bE(i.next,n);for(;l;){const u=await t(l);o.push(...u.results),l=u.next?bE(u.next,n):null}return o},nz=["free","waitlist","full"],rz=e=>nz.indexOf(e)!==-1,Ti={alerts:e=>`alerts/${e}`,alert:(e,t)=>`alerts/${e}/${t}`,alertPreferences:e=>`alertPreferences/${e}`,messagingTokens:e=>`messagingTokens/${e}`,messagingToken:(e,t)=>`messagingTokens/${e}/${t}`,classHistory:e=>`classHistory/${e}`,classSnapshot:(e,t)=>`classHistory/${e}/${t}`,selloutStats:e=>`selloutStats/${e}`,selloutRecord:(e,t)=>`selloutStats/${e}/${t}`},rs=e=>e!=null,fh={startMin:0,endMin:1440},iz={startMin:420,endMin:1140},gv=fh,yv=e=>e.startMin===fh.startMin&&e.endMin===fh.endMin,an=Vh(()=>qU(Dc)),DI=async(e,t)=>{const n=an;if(!n)throw new Error("No Firebase database connection to use");const i=Mn(n,Ti.messagingToken(e,t));await CI(i)},SE=async(e,t)=>{const n=an;if(!n)throw new Error("No Firebase database connection to use");const i=Mn(n,Ti.messagingToken(e,t)),o={timestamp:new Date().getTime(),userAgent:navigator.userAgent};await nb(i,o)},sz=({children:e})=>{const[t,n]=C.useState();C.useEffect(()=>{if(ba){const u=O$(ba,f=>{console.log("[MessagingProvider] Received message ",f);const p=f.notification?.title??f.data?.title,h=f.notification?.body??f.data?.body;p&&new Notification(p,{body:h})});return()=>{u()}}return()=>{}},[]);const i=Je(_u);C.useEffect(()=>{ba&&i&&Ew().then(u=>(n(u),SE(i,u))).catch(u=>{Mr(u)})},[i]);const o=C.useCallback(()=>{ba&&i&&Ew().then(u=>(n(u),SE(i,u))).catch(u=>{Mr(u)})},[i]);C.useEffect(()=>{const u=()=>{document.visibilityState==="visible"&&o()};return document.addEventListener("visibilitychange",u),()=>document.removeEventListener("visibilitychange",u)},[o]);const l=C.useCallback(async()=>{t&&i&&(await DI(i,t),n(void 0))},[t,i]);return g.jsx(bu.Provider,{value:{token:t,refreshToken:o,deleteToken:l},children:e})},rl=60,ib=e=>e.session.state!=="fulfilled"?!1:e.session.data?.isAdmin===!0,tt={CLASS_LIST:"/class-list",ABOUT:"/about",SIGN_IN:"/sign-in",ALERTS:"/alerts",ALERTS_EDITOR:"/alerts/edit",ALERTS_SIMULATION:"/alerts/:alertId/test",STATS:"/stats",WAITLIST_ALERT:"/waitlist-alert"},oz=e=>`/alerts/${e}/test`,kI=({size:e=22})=>g.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[g.jsx("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M 7.556 3.681 C 8.185 3.199 8.927 2.837 9.796 2.612 C 9.786 2.524 9.781 2.435 9.781 2.345 C 9.781 1.089 10.8 0.072 12.055 0.072 C 13.311 0.072 14.328 1.089 14.328 2.345 C 14.328 2.435 14.323 2.524 14.313 2.612 C 15.181 2.837 15.925 3.199 16.553 3.681 C 17.662 4.533 18.304 5.677 18.683 6.817 C 19.062 7.948 19.198 9.126 19.264 10.119 C 19.29 10.523 19.308 10.91 19.321 11.252 L 19.331 11.482 C 19.349 11.893 19.368 12.199 19.398 12.425 C 19.62 14.086 19.895 15.252 20.289 16.183 C 20.673 17.094 21.187 17.828 21.952 18.592 C 22.277 18.917 22.374 19.406 22.198 19.831 C 22.023 20.256 21.609 20.532 21.148 20.532 L 14.025 20.532 C 14.218 20.867 14.328 21.255 14.328 21.668 C 14.328 22.925 13.311 23.943 12.055 23.943 C 10.8 23.943 9.781 22.925 9.781 21.668 C 9.781 21.255 9.892 20.867 10.086 20.532 L 2.961 20.532 C 2.502 20.532 2.087 20.256 1.911 19.831 C 1.735 19.406 1.832 18.917 2.157 18.592 C 2.923 17.826 3.437 17.098 3.819 16.19 C 4.213 15.262 4.488 14.099 4.711 12.425 C 4.742 12.199 4.76 11.893 4.777 11.482 L 4.787 11.252 C 4.802 10.91 4.818 10.523 4.844 10.119 C 4.911 9.126 5.048 7.948 5.424 6.817 C 5.805 5.677 6.447 4.533 7.556 3.681 Z M 5.312 18.259 C 5.537 17.889 5.736 17.497 5.914 17.075 C 6.421 15.879 6.73 14.485 6.965 12.727 C 7.011 12.384 7.032 11.98 7.049 11.581 L 7.06 11.337 C 7.074 10.996 7.089 10.644 7.113 10.272 C 7.175 9.347 7.296 8.394 7.582 7.536 C 7.865 6.686 8.292 5.982 8.941 5.484 C 9.582 4.992 10.546 4.618 12.055 4.618 C 13.564 4.618 14.527 4.992 15.167 5.484 C 15.816 5.982 16.245 6.686 16.528 7.536 C 16.814 8.394 16.934 9.347 16.997 10.272 C 17.021 10.644 17.036 10.996 17.05 11.337 L 17.061 11.581 C 17.077 11.98 17.098 12.384 17.144 12.727 C 17.377 14.475 17.688 15.867 18.194 17.066 C 18.373 17.491 18.573 17.884 18.799 18.259 L 5.312 18.259 Z",fill:"currentColor"}),g.jsx("path",{d:"M 15.285 7.952 L 16.425 5.973 C 16.754 5.392 16.56 4.649 15.98 4.318 C 15.402 3.986 14.657 4.18 14.326 4.761 L 13.179 6.741 C 10.743 5.973 8.016 6.97 6.686 9.274 C 5.838 10.74 5.736 12.426 6.25 13.905 L 8.359 10.243 C 8.359 10.243 8.359 10.243 8.359 10.243 C 8.841 9.403 9.63 8.802 10.568 8.551 C 11.506 8.296 12.482 8.427 13.323 8.917 C 15.056 9.918 15.655 12.146 14.652 13.877 C 13.648 15.611 11.428 16.21 9.689 15.206 L 10.9 13.109 C 11.479 13.44 12.222 13.247 12.555 12.666 C 12.886 12.087 12.69 11.345 12.111 11.013 C 11.532 10.68 10.788 10.877 10.457 11.454 L 6.602 18.144 C 6.269 18.725 6.464 19.466 7.044 19.8 C 7.624 20.13 8.367 19.935 8.699 19.355 L 9.846 17.377 C 12.281 18.144 15.009 17.149 16.338 14.842 C 17.666 12.543 17.165 9.685 15.285 7.952 Z",fill:"currentColor",style:{strokeWidth:"0.5px",stroke:"currentColor"}})]});function NI(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const OI=NI,MI=new Co("auth","Firebase",NI());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const hh=new a_("@firebase/auth");function az(e,...t){hh.logLevel<=lt.WARN&&hh.warn(`Auth (${Xa}): ${e}`,...t)}function Rf(e,...t){hh.logLevel<=lt.ERROR&&hh.error(`Auth (${Xa}): ${e}`,...t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nr(e,...t){throw ob(e,...t)}function vr(e,...t){return ob(e,...t)}function sb(e,t,n){const i={...OI(),[t]:n};return new Co("auth","Firebase",i).create(t,{appName:e.name})}function yi(e){return sb(e,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function lz(e,t,n){const i=n;if(!(t instanceof i))throw i.name!==t.constructor.name&&nr(e,"argument-error"),sb(e,"argument-error",`Type of ${t.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function ob(e,...t){if(typeof e!="string"){const n=t[0],i=[...t.slice(1)];return i[0]&&(i[0].appName=e.name),e._errorFactory.create(n,...i)}return MI.create(e,...t)}function ke(e,t,...n){if(!e)throw ob(t,...n)}function hi(e){const t="INTERNAL ASSERTION FAILED: "+e;throw Rf(t),new Error(t)}function Si(e,t){e||hi(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vv(){return typeof self<"u"&&self.location?.href||""}function cz(){return xE()==="http:"||xE()==="https:"}function xE(){return typeof self<"u"&&self.location?.protocol||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function uz(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(cz()||Uj()||"connection"in navigator)?navigator.onLine:!0}function dz(){if(typeof navigator>"u")return null;const e=navigator;return e.languages&&e.languages[0]||e.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Au{constructor(t,n){this.shortDelay=t,this.longDelay=n,Si(n>t,"Short delay should be less than long delay!"),this.isMobile=o_()||_R()}get(){return uz()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ab(e,t){Si(e.emulator,"Emulator should always be set here");const{url:n}=e.emulator;return t?`${n}${t.startsWith("/")?t.slice(1):t}`:n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class LI{static initialize(t,n,i){this.fetchImpl=t,n&&(this.headersImpl=n),i&&(this.responseImpl=i)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;hi("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;hi("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;hi("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fz={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const hz=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],pz=new Au(3e4,6e4);function Rs(e,t){return e.tenantId&&!t.tenantId?{...t,tenantId:e.tenantId}:t}async function As(e,t,n,i,o={}){return jI(e,o,async()=>{let l={},u={};i&&(t==="GET"?u=i:l={body:JSON.stringify(i)});const f=Qa({key:e.config.apiKey,...u}).slice(1),p=await e._getAdditionalHeaders();p["Content-Type"]="application/json",e.languageCode&&(p["X-Firebase-Locale"]=e.languageCode);const h={method:t,headers:p,...l};return $j()||(h.referrerPolicy="no-referrer"),e.emulatorConfig&&Ya(e.emulatorConfig.host)&&(h.credentials="include"),LI.fetch()(await PI(e,e.config.apiHost,n,f),h)})}async function jI(e,t,n){e._canInitEmulator=!1;const i={...fz,...t};try{const o=new gz(e),l=await Promise.race([n(),o.promise]);o.clearNetworkTimeout();const u=await l.json();if("needConfirmation"in u)throw of(e,"account-exists-with-different-credential",u);if(l.ok&&!("errorMessage"in u))return u;{const f=l.ok?u.errorMessage:u.error.message,[p,h]=f.split(" : ");if(p==="FEDERATED_USER_ID_ALREADY_LINKED")throw of(e,"credential-already-in-use",u);if(p==="EMAIL_EXISTS")throw of(e,"email-already-in-use",u);if(p==="USER_DISABLED")throw of(e,"user-disabled",u);const y=i[p]||p.toLowerCase().replace(/[_\s]+/g,"-");if(h)throw sb(e,y,h);nr(e,y)}}catch(o){if(o instanceof wi)throw o;nr(e,"network-request-failed",{message:String(o)})}}async function Iu(e,t,n,i,o={}){const l=await As(e,t,n,i,o);return"mfaPendingCredential"in l&&nr(e,"multi-factor-auth-required",{_serverResponse:l}),l}async function PI(e,t,n,i){const o=`${t}${n}?${i}`,l=e,u=l.config.emulator?ab(e.config,o):`${e.config.apiScheme}://${o}`;return hz.includes(n)&&(await l._persistenceManagerAvailable,l._getPersistenceType()==="COOKIE")?l._getPersistence()._getFinalTarget(u).toString():u}function mz(e){switch(e){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class gz{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(t){this.auth=t,this.timer=null,this.promise=new Promise((n,i)=>{this.timer=setTimeout(()=>i(vr(this.auth,"network-request-failed")),pz.get())})}}function of(e,t,n){const i={appName:e.name};n.email&&(i.email=n.email),n.phoneNumber&&(i.phoneNumber=n.phoneNumber);const o=vr(e,t,i);return o.customData._tokenResponse=n,o}function wE(e){return e!==void 0&&e.enterprise!==void 0}class yz{constructor(t){if(this.siteKey="",this.recaptchaEnforcementState=[],t.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=t.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=t.recaptchaEnforcementState}getProviderEnforcementState(t){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const n of this.recaptchaEnforcementState)if(n.provider&&n.provider===t)return mz(n.enforcementState);return null}isProviderEnabled(t){return this.getProviderEnforcementState(t)==="ENFORCE"||this.getProviderEnforcementState(t)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function vz(e,t){return As(e,"GET","/v2/recaptchaConfig",Rs(e,t))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function _z(e,t){return As(e,"POST","/v1/accounts:delete",t)}async function ph(e,t){return As(e,"POST","/v1/accounts:lookup",t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $c(e){if(e)try{const t=new Date(Number(e));if(!isNaN(t.getTime()))return t.toUTCString()}catch{}}async function bz(e,t=!1){const n=Wt(e),i=await n.getIdToken(t),o=lb(i);ke(o&&o.exp&&o.auth_time&&o.iat,n.auth,"internal-error");const l=typeof o.firebase=="object"?o.firebase:void 0,u=l?.sign_in_provider;return{claims:o,token:i,authTime:$c(ay(o.auth_time)),issuedAtTime:$c(ay(o.iat)),expirationTime:$c(ay(o.exp)),signInProvider:u||null,signInSecondFactor:l?.sign_in_second_factor||null}}function ay(e){return Number(e)*1e3}function lb(e){const[t,n,i]=e.split(".");if(t===void 0||n===void 0||i===void 0)return Rf("JWT malformed, contained fewer than 3 sections"),null;try{const o=qf(n);return o?JSON.parse(o):(Rf("Failed to decode base64 JWT payload"),null)}catch(o){return Rf("Caught error parsing JWT payload as JSON",o?.toString()),null}}function EE(e){const t=lb(e);return ke(t,"internal-error"),ke(typeof t.exp<"u","internal-error"),ke(typeof t.iat<"u","internal-error"),Number(t.exp)-Number(t.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function cu(e,t,n=!1){if(n)return t;try{return await t}catch(i){throw i instanceof wi&&Sz(i)&&e.auth.currentUser===e&&await e.auth.signOut(),i}}function Sz({code:e}){return e==="auth/user-disabled"||e==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xz{constructor(t){this.user=t,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(t){if(t){const n=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),n}else{this.errorBackoff=3e4;const i=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,i)}}schedule(t=!1){if(!this.isRunning)return;const n=this.getInterval(t);this.timerId=setTimeout(async()=>{await this.iteration()},n)}async iteration(){try{await this.user.getIdToken(!0)}catch(t){t?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _v{constructor(t,n){this.createdAt=t,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=$c(this.lastLoginAt),this.creationTime=$c(this.createdAt)}_copy(t){this.createdAt=t.createdAt,this.lastLoginAt=t.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function mh(e){const t=e.auth,n=await e.getIdToken(),i=await cu(e,ph(t,{idToken:n}));ke(i?.users.length,t,"internal-error");const o=i.users[0];e._notifyReloadListener(o);const l=o.providerUserInfo?.length?$I(o.providerUserInfo):[],u=Ez(e.providerData,l),f=e.isAnonymous,p=!(e.email&&o.passwordHash)&&!u?.length,h=f?p:!1,y={uid:o.localId,displayName:o.displayName||null,photoURL:o.photoUrl||null,email:o.email||null,emailVerified:o.emailVerified||!1,phoneNumber:o.phoneNumber||null,tenantId:o.tenantId||null,providerData:u,metadata:new _v(o.createdAt,o.lastLoginAt),isAnonymous:h};Object.assign(e,y)}async function wz(e){const t=Wt(e);await mh(t),await t.auth._persistUserIfCurrent(t),t.auth._notifyListenersIfCurrent(t)}function Ez(e,t){return[...e.filter(i=>!t.some(o=>o.providerId===i.providerId)),...t]}function $I(e){return e.map(({providerId:t,...n})=>({providerId:t,uid:n.rawId||"",displayName:n.displayName||null,email:n.email||null,phoneNumber:n.phoneNumber||null,photoURL:n.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Cz(e,t){const n=await jI(e,{},async()=>{const i=Qa({grant_type:"refresh_token",refresh_token:t}).slice(1),{tokenApiHost:o,apiKey:l}=e.config,u=await PI(e,o,"/v1/token",`key=${l}`),f=await e._getAdditionalHeaders();f["Content-Type"]="application/x-www-form-urlencoded";const p={method:"POST",headers:f,body:i};return e.emulatorConfig&&Ya(e.emulatorConfig.host)&&(p.credentials="include"),LI.fetch()(u,p)});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function Tz(e,t){return As(e,"POST","/v2/accounts:revokeToken",Rs(e,t))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ta{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(t){ke(t.idToken,"internal-error"),ke(typeof t.idToken<"u","internal-error"),ke(typeof t.refreshToken<"u","internal-error");const n="expiresIn"in t&&typeof t.expiresIn<"u"?Number(t.expiresIn):EE(t.idToken);this.updateTokensAndExpiration(t.idToken,t.refreshToken,n)}updateFromIdToken(t){ke(t.length!==0,"internal-error");const n=EE(t);this.updateTokensAndExpiration(t,null,n)}async getToken(t,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(ke(this.refreshToken,t,"user-token-expired"),this.refreshToken?(await this.refresh(t,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(t,n){const{accessToken:i,refreshToken:o,expiresIn:l}=await Cz(t,n);this.updateTokensAndExpiration(i,o,Number(l))}updateTokensAndExpiration(t,n,i){this.refreshToken=n||null,this.accessToken=t||null,this.expirationTime=Date.now()+i*1e3}static fromJSON(t,n){const{refreshToken:i,accessToken:o,expirationTime:l}=n,u=new Ta;return i&&(ke(typeof i=="string","internal-error",{appName:t}),u.refreshToken=i),o&&(ke(typeof o=="string","internal-error",{appName:t}),u.accessToken=o),l&&(ke(typeof l=="number","internal-error",{appName:t}),u.expirationTime=l),u}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(t){this.accessToken=t.accessToken,this.refreshToken=t.refreshToken,this.expirationTime=t.expirationTime}_clone(){return Object.assign(new Ta,this.toJSON())}_performRefresh(){return hi("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Zi(e,t){ke(typeof e=="string"||typeof e>"u","internal-error",{appName:t})}class hr{constructor({uid:t,auth:n,stsTokenManager:i,...o}){this.providerId="firebase",this.proactiveRefresh=new xz(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=n,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=o.displayName||null,this.email=o.email||null,this.emailVerified=o.emailVerified||!1,this.phoneNumber=o.phoneNumber||null,this.photoURL=o.photoURL||null,this.isAnonymous=o.isAnonymous||!1,this.tenantId=o.tenantId||null,this.providerData=o.providerData?[...o.providerData]:[],this.metadata=new _v(o.createdAt||void 0,o.lastLoginAt||void 0)}async getIdToken(t){const n=await cu(this,this.stsTokenManager.getToken(this.auth,t));return ke(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(t){return bz(this,t)}reload(){return wz(this)}_assign(t){this!==t&&(ke(this.uid===t.uid,this.auth,"internal-error"),this.displayName=t.displayName,this.photoURL=t.photoURL,this.email=t.email,this.emailVerified=t.emailVerified,this.phoneNumber=t.phoneNumber,this.isAnonymous=t.isAnonymous,this.tenantId=t.tenantId,this.providerData=t.providerData.map(n=>({...n})),this.metadata._copy(t.metadata),this.stsTokenManager._assign(t.stsTokenManager))}_clone(t){const n=new hr({...this,auth:t,stsTokenManager:this.stsTokenManager._clone()});return n.metadata._copy(this.metadata),n}_onReload(t){ke(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=t,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(t){this.reloadListener?this.reloadListener(t):this.reloadUserInfo=t}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(t,n=!1){let i=!1;t.idToken&&t.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(t),i=!0),n&&await mh(this),await this.auth._persistUserIfCurrent(this),i&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(On(this.auth.app))return Promise.reject(yi(this.auth));const t=await this.getIdToken();return await cu(this,_z(this.auth,{idToken:t})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(t=>({...t})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(t,n){const i=n.displayName??void 0,o=n.email??void 0,l=n.phoneNumber??void 0,u=n.photoURL??void 0,f=n.tenantId??void 0,p=n._redirectEventId??void 0,h=n.createdAt??void 0,y=n.lastLoginAt??void 0,{uid:_,emailVerified:v,isAnonymous:b,providerData:x,stsTokenManager:D}=n;ke(_&&D,t,"internal-error");const R=Ta.fromJSON(this.name,D);ke(typeof _=="string",t,"internal-error"),Zi(i,t.name),Zi(o,t.name),ke(typeof v=="boolean",t,"internal-error"),ke(typeof b=="boolean",t,"internal-error"),Zi(l,t.name),Zi(u,t.name),Zi(f,t.name),Zi(p,t.name),Zi(h,t.name),Zi(y,t.name);const k=new hr({uid:_,auth:t,email:o,emailVerified:v,displayName:i,isAnonymous:b,photoURL:u,phoneNumber:l,tenantId:f,stsTokenManager:R,createdAt:h,lastLoginAt:y});return x&&Array.isArray(x)&&(k.providerData=x.map(M=>({...M}))),p&&(k._redirectEventId=p),k}static async _fromIdTokenResponse(t,n,i=!1){const o=new Ta;o.updateFromServerResponse(n);const l=new hr({uid:n.localId,auth:t,stsTokenManager:o,isAnonymous:i});return await mh(l),l}static async _fromGetAccountInfoResponse(t,n,i){const o=n.users[0];ke(o.localId!==void 0,"internal-error");const l=o.providerUserInfo!==void 0?$I(o.providerUserInfo):[],u=!(o.email&&o.passwordHash)&&!l?.length,f=new Ta;f.updateFromIdToken(i);const p=new hr({uid:o.localId,auth:t,stsTokenManager:f,isAnonymous:u}),h={uid:o.localId,displayName:o.displayName||null,photoURL:o.photoUrl||null,email:o.email||null,emailVerified:o.emailVerified||!1,phoneNumber:o.phoneNumber||null,tenantId:o.tenantId||null,providerData:l,metadata:new _v(o.createdAt,o.lastLoginAt),isAnonymous:!(o.email&&o.passwordHash)&&!l?.length};return Object.assign(p,h),p}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const CE=new Map;function pi(e){Si(e instanceof Function,"Expected a class definition");let t=CE.get(e);return t?(Si(t instanceof e,"Instance stored in cache mismatched with class"),t):(t=new e,CE.set(e,t),t)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class UI{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(t,n){this.storage[t]=n}async _get(t){const n=this.storage[t];return n===void 0?null:n}async _remove(t){delete this.storage[t]}_addListener(t,n){}_removeListener(t,n){}}UI.type="NONE";const TE=UI;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Af(e,t,n){return`firebase:${e}:${t}:${n}`}class Ra{constructor(t,n,i){this.persistence=t,this.auth=n,this.userKey=i;const{config:o,name:l}=this.auth;this.fullUserKey=Af(this.userKey,o.apiKey,l),this.fullPersistenceKey=Af("persistence",o.apiKey,l),this.boundEventHandler=n._onStorageEvent.bind(n),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(t){return this.persistence._set(this.fullUserKey,t.toJSON())}async getCurrentUser(){const t=await this.persistence._get(this.fullUserKey);if(!t)return null;if(typeof t=="string"){const n=await ph(this.auth,{idToken:t}).catch(()=>{});return n?hr._fromGetAccountInfoResponse(this.auth,n,t):null}return hr._fromJSON(this.auth,t)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(t){if(this.persistence===t)return;const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=t,n)return this.setCurrentUser(n)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(t,n,i="authUser"){if(!n.length)return new Ra(pi(TE),t,i);const o=(await Promise.all(n.map(async h=>{if(await h._isAvailable())return h}))).filter(h=>h);let l=o[0]||pi(TE);const u=Af(i,t.config.apiKey,t.name);let f=null;for(const h of n)try{const y=await h._get(u);if(y){let _;if(typeof y=="string"){const v=await ph(t,{idToken:y}).catch(()=>{});if(!v)break;_=await hr._fromGetAccountInfoResponse(t,v,y)}else _=hr._fromJSON(t,y);h!==l&&(f=_),l=h;break}}catch{}const p=o.filter(h=>h._shouldAllowMigration);return!l._shouldAllowMigration||!p.length?new Ra(l,t,i):(l=p[0],f&&await l._set(u,f.toJSON()),await Promise.all(n.map(async h=>{if(h!==l)try{await h._remove(u)}catch{}})),new Ra(l,t,i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function RE(e){const t=e.toLowerCase();if(t.includes("opera/")||t.includes("opr/")||t.includes("opios/"))return"Opera";if(FI(t))return"IEMobile";if(t.includes("msie")||t.includes("trident/"))return"IE";if(t.includes("edge/"))return"Edge";if(zI(t))return"Firefox";if(t.includes("silk/"))return"Silk";if(VI(t))return"Blackberry";if(GI(t))return"Webos";if(BI(t))return"Safari";if((t.includes("chrome/")||HI(t))&&!t.includes("edge/"))return"Chrome";if(qI(t))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,i=e.match(n);if(i?.length===2)return i[1]}return"Other"}function zI(e=hn()){return/firefox\//i.test(e)}function BI(e=hn()){const t=e.toLowerCase();return t.includes("safari/")&&!t.includes("chrome/")&&!t.includes("crios/")&&!t.includes("android")}function HI(e=hn()){return/crios\//i.test(e)}function FI(e=hn()){return/iemobile/i.test(e)}function qI(e=hn()){return/android/i.test(e)}function VI(e=hn()){return/blackberry/i.test(e)}function GI(e=hn()){return/webos/i.test(e)}function cb(e=hn()){return/iphone|ipad|ipod/i.test(e)||/macintosh/i.test(e)&&/mobile/i.test(e)}function Rz(e=hn()){return cb(e)&&!!window.navigator?.standalone}function Az(){return zj()&&document.documentMode===10}function WI(e=hn()){return cb(e)||qI(e)||GI(e)||VI(e)||/windows phone/i.test(e)||FI(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function YI(e,t=[]){let n;switch(e){case"Browser":n=RE(hn());break;case"Worker":n=`${RE(hn())}-${e}`;break;default:n=e}const i=t.length?t.join(","):"FirebaseCore-web";return`${n}/JsCore/${Xa}/${i}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Iz{constructor(t){this.auth=t,this.queue=[]}pushCallback(t,n){const i=l=>new Promise((u,f)=>{try{const p=t(l);u(p)}catch(p){f(p)}});i.onAbort=n,this.queue.push(i);const o=this.queue.length-1;return()=>{this.queue[o]=()=>Promise.resolve()}}async runMiddleware(t){if(this.auth.currentUser===t)return;const n=[];try{for(const i of this.queue)await i(t),i.onAbort&&n.push(i.onAbort)}catch(i){n.reverse();for(const o of n)try{o()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:i?.message})}}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Dz(e,t={}){return As(e,"GET","/v2/passwordPolicy",Rs(e,t))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const kz=6;class Nz{constructor(t){const n=t.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=n.minPasswordLength??kz,n.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=n.maxPasswordLength),n.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=n.containsLowercaseCharacter),n.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=n.containsUppercaseCharacter),n.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=n.containsNumericCharacter),n.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=n.containsNonAlphanumericCharacter),this.enforcementState=t.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=t.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=t.forceUpgradeOnSignin??!1,this.schemaVersion=t.schemaVersion}validatePassword(t){const n={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(t,n),this.validatePasswordCharacterOptions(t,n),n.isValid&&(n.isValid=n.meetsMinPasswordLength??!0),n.isValid&&(n.isValid=n.meetsMaxPasswordLength??!0),n.isValid&&(n.isValid=n.containsLowercaseLetter??!0),n.isValid&&(n.isValid=n.containsUppercaseLetter??!0),n.isValid&&(n.isValid=n.containsNumericCharacter??!0),n.isValid&&(n.isValid=n.containsNonAlphanumericCharacter??!0),n}validatePasswordLengthOptions(t,n){const i=this.customStrengthOptions.minPasswordLength,o=this.customStrengthOptions.maxPasswordLength;i&&(n.meetsMinPasswordLength=t.length>=i),o&&(n.meetsMaxPasswordLength=t.length<=o)}validatePasswordCharacterOptions(t,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let i;for(let o=0;o<t.length;o++)i=t.charAt(o),this.updatePasswordCharacterOptionsStatuses(n,i>="a"&&i<="z",i>="A"&&i<="Z",i>="0"&&i<="9",this.allowedNonAlphanumericCharacters.includes(i))}updatePasswordCharacterOptionsStatuses(t,n,i,o,l){this.customStrengthOptions.containsLowercaseLetter&&(t.containsLowercaseLetter||(t.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(t.containsUppercaseLetter||(t.containsUppercaseLetter=i)),this.customStrengthOptions.containsNumericCharacter&&(t.containsNumericCharacter||(t.containsNumericCharacter=o)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(t.containsNonAlphanumericCharacter||(t.containsNonAlphanumericCharacter=l))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Oz{constructor(t,n,i,o){this.app=t,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=i,this.config=o,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new AE(this),this.idTokenSubscription=new AE(this),this.beforeStateQueue=new Iz(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=MI,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=t.name,this.clientVersion=o.sdkClientVersion,this._persistenceManagerAvailable=new Promise(l=>this._resolvePersistenceManagerAvailable=l)}_initializeWithPersistence(t,n){return n&&(this._popupRedirectResolver=pi(n)),this._initializationPromise=this.queue(async()=>{if(!this._deleted&&(this.persistenceManager=await Ra.create(this,t),this._resolvePersistenceManagerAvailable?.(),!this._deleted)){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(n),this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const t=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!t)){if(this.currentUser&&t&&this.currentUser.uid===t.uid){this._currentUser._assign(t),await this.currentUser.getIdToken();return}await this._updateCurrentUser(t,!0)}}async initializeCurrentUserFromIdToken(t){try{const n=await ph(this,{idToken:t}),i=await hr._fromGetAccountInfoResponse(this,n,t);await this.directlySetCurrentUser(i)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(t){if(On(this.app)){const l=this.app.settings.authIdToken;return l?new Promise(u=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(l).then(u,u))}):this.directlySetCurrentUser(null)}const n=await this.assertedPersistence.getCurrentUser();let i=n,o=!1;if(t&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const l=this.redirectUser?._redirectEventId,u=i?._redirectEventId,f=await this.tryRedirectSignIn(t);(!l||l===u)&&f?.user&&(i=f.user,o=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(o)try{await this.beforeStateQueue.runMiddleware(i)}catch(l){i=n,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(l))}return i?this.reloadAndSetCurrentUserOrClear(i):this.directlySetCurrentUser(null)}return ke(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i):this.reloadAndSetCurrentUserOrClear(i)}async tryRedirectSignIn(t){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,t,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(t){try{await mh(t)}catch(n){if(n?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(t)}useDeviceLanguage(){this.languageCode=dz()}async _delete(){this._deleted=!0}async updateCurrentUser(t){if(On(this.app))return Promise.reject(yi(this));const n=t?Wt(t):null;return n&&ke(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(t,n=!1){if(!this._deleted)return t&&ke(this.tenantId===t.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(t),this.queue(async()=>{await this.directlySetCurrentUser(t),this.notifyAuthListeners()})}async signOut(){return On(this.app)?Promise.reject(yi(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(t){return On(this.app)?Promise.reject(yi(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(pi(t))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(t){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(t)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const t=await Dz(this),n=new Nz(t);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(t){this._errorFactory=new Co("auth","Firebase",t())}onAuthStateChanged(t,n,i){return this.registerStateListener(this.authStateSubscription,t,n,i)}beforeAuthStateChanged(t,n){return this.beforeStateQueue.pushCallback(t,n)}onIdTokenChanged(t,n,i){return this.registerStateListener(this.idTokenSubscription,t,n,i)}authStateReady(){return new Promise((t,n)=>{if(this.currentUser)t();else{const i=this.onAuthStateChanged(()=>{i(),t()},n)}})}async revokeAccessToken(t){if(this.currentUser){const n=await this.currentUser.getIdToken(),i={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:t,idToken:n};this.tenantId!=null&&(i.tenantId=this.tenantId),await Tz(this,i)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(t,n){const i=await this.getOrInitRedirectPersistenceManager(n);return t===null?i.removeCurrentUser():i.setCurrentUser(t)}async getOrInitRedirectPersistenceManager(t){if(!this.redirectPersistenceManager){const n=t&&pi(t)||this._popupRedirectResolver;ke(n,this,"argument-error"),this.redirectPersistenceManager=await Ra.create(this,[pi(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(t){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===t?this._currentUser:this.redirectUser?._redirectEventId===t?this.redirectUser:null}async _persistUserIfCurrent(t){if(t===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(t))}_notifyListenersIfCurrent(t){t===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const t=this.currentUser?.uid??null;this.lastNotifiedUid!==t&&(this.lastNotifiedUid=t,this.authStateSubscription.next(this.currentUser))}registerStateListener(t,n,i,o){if(this._deleted)return()=>{};const l=typeof n=="function"?n:n.next.bind(n);let u=!1;const f=this._isInitialized?Promise.resolve():this._initializationPromise;if(ke(f,this,"internal-error"),f.then(()=>{u||l(this.currentUser)}),typeof n=="function"){const p=t.addObserver(n,i,o);return()=>{u=!0,p()}}else{const p=t.addObserver(n);return()=>{u=!0,p()}}}async directlySetCurrentUser(t){this.currentUser&&this.currentUser!==t&&this._currentUser._stopProactiveRefresh(),t&&this.isProactiveRefreshEnabled&&t._startProactiveRefresh(),this.currentUser=t,t?await this.assertedPersistence.setCurrentUser(t):await this.assertedPersistence.removeCurrentUser()}queue(t){return this.operations=this.operations.then(t,t),this.operations}get assertedPersistence(){return ke(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(t){!t||this.frameworks.includes(t)||(this.frameworks.push(t),this.frameworks.sort(),this.clientVersion=YI(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){const t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);const n=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();n&&(t["X-Firebase-Client"]=n);const i=await this._getAppCheckToken();return i&&(t["X-Firebase-AppCheck"]=i),t}async _getAppCheckToken(){if(On(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const t=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return t?.error&&az(`Error while retrieving App Check token: ${t.error}`),t?.token}}function Is(e){return Wt(e)}class AE{constructor(t){this.auth=t,this.observer=null,this.addObserver=Qj(n=>this.observer=n)}get next(){return ke(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let ap={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function Mz(e){ap=e}function QI(e){return ap.loadJS(e)}function Lz(){return ap.recaptchaEnterpriseScript}function jz(){return ap.gapiScript}function Pz(e){return`__${e}${Math.floor(Math.random()*1e6)}`}class $z{constructor(){this.enterprise=new Uz}ready(t){t()}execute(t,n){return Promise.resolve("token")}render(t,n){return""}}class Uz{ready(t){t()}execute(t,n){return Promise.resolve("token")}render(t,n){return""}}const zz="recaptcha-enterprise",KI="NO_RECAPTCHA";class Bz{constructor(t){this.type=zz,this.auth=Is(t)}async verify(t="verify",n=!1){async function i(l){if(!n){if(l.tenantId==null&&l._agentRecaptchaConfig!=null)return l._agentRecaptchaConfig.siteKey;if(l.tenantId!=null&&l._tenantRecaptchaConfigs[l.tenantId]!==void 0)return l._tenantRecaptchaConfigs[l.tenantId].siteKey}return new Promise(async(u,f)=>{vz(l,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(p=>{if(p.recaptchaKey===void 0)f(new Error("recaptcha Enterprise site key undefined"));else{const h=new yz(p);return l.tenantId==null?l._agentRecaptchaConfig=h:l._tenantRecaptchaConfigs[l.tenantId]=h,u(h.siteKey)}}).catch(p=>{f(p)})})}function o(l,u,f){const p=window.grecaptcha;wE(p)?p.enterprise.ready(()=>{p.enterprise.execute(l,{action:t}).then(h=>{u(h)}).catch(()=>{u(KI)})}):f(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new $z().execute("siteKey",{action:"verify"}):new Promise((l,u)=>{i(this.auth).then(f=>{if(!n&&wE(window.grecaptcha))o(f,l,u);else{if(typeof window>"u"){u(new Error("RecaptchaVerifier is only supported in browser"));return}let p=Lz();p.length!==0&&(p+=f),QI(p).then(()=>{o(f,l,u)}).catch(h=>{u(h)})}}).catch(f=>{u(f)})})}}async function IE(e,t,n,i=!1,o=!1){const l=new Bz(e);let u;if(o)u=KI;else try{u=await l.verify(n)}catch{u=await l.verify(n,!0)}const f={...t};if(n==="mfaSmsEnrollment"||n==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in f){const p=f.phoneEnrollmentInfo.phoneNumber,h=f.phoneEnrollmentInfo.recaptchaToken;Object.assign(f,{phoneEnrollmentInfo:{phoneNumber:p,recaptchaToken:h,captchaResponse:u,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in f){const p=f.phoneSignInInfo.recaptchaToken;Object.assign(f,{phoneSignInInfo:{recaptchaToken:p,captchaResponse:u,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return f}return i?Object.assign(f,{captchaResp:u}):Object.assign(f,{captchaResponse:u}),Object.assign(f,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(f,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),f}async function bv(e,t,n,i,o){if(e._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const l=await IE(e,t,n,n==="getOobCode");return i(e,l)}else return i(e,t).catch(async l=>{if(l.code==="auth/missing-recaptcha-token"){console.log(`${n} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const u=await IE(e,t,n,n==="getOobCode");return i(e,u)}else return Promise.reject(l)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function XI(e,t){const n=Ka(e,"auth");if(n.isInitialized()){const o=n.getImmediate(),l=n.getOptions();if(ho(l,t??{}))return o;nr(o,"already-initialized")}return n.initialize({options:t})}function Hz(e,t){const n=t?.persistence||[],i=(Array.isArray(n)?n:[n]).map(pi);t?.errorMap&&e._updateErrorMap(t.errorMap),e._initializeWithPersistence(i,t?.popupRedirectResolver)}function Fz(e,t,n){const i=Is(e);ke(/^https?:\/\//.test(t),i,"invalid-emulator-scheme");const o=!1,l=ZI(t),{host:u,port:f}=qz(t),p=f===null?"":`:${f}`,h={url:`${l}//${u}${p}/`},y=Object.freeze({host:u,port:f,protocol:l.replace(":",""),options:Object.freeze({disableWarnings:o})});if(!i._canInitEmulator){ke(i.config.emulator&&i.emulatorConfig,i,"emulator-config-failed"),ke(ho(h,i.config.emulator)&&ho(y,i.emulatorConfig),i,"emulator-config-failed");return}i.config.emulator=h,i.emulatorConfig=y,i.settings.appVerificationDisabledForTesting=!0,Ya(u)?(yR(`${l}//${u}${p}`),vR("Auth",!0)):Vz()}function ZI(e){const t=e.indexOf(":");return t<0?"":e.substr(0,t+1)}function qz(e){const t=ZI(e),n=/(\/\/)?([^?#/]+)/.exec(e.substr(t.length));if(!n)return{host:"",port:null};const i=n[2].split("@").pop()||"",o=/^(\[[^\]]+\])(:|$)/.exec(i);if(o){const l=o[1];return{host:l,port:DE(i.substr(l.length+1))}}else{const[l,u]=i.split(":");return{host:l,port:DE(u)}}}function DE(e){if(!e)return null;const t=Number(e);return isNaN(t)?null:t}function Vz(){function e(){const t=document.createElement("p"),n=t.style;t.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",t.classList.add("firebase-emulator-warning"),document.body.appendChild(t)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",e):e())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ub{constructor(t,n){this.providerId=t,this.signInMethod=n}toJSON(){return hi("not implemented")}_getIdTokenResponse(t){return hi("not implemented")}_linkToIdToken(t,n){return hi("not implemented")}_getReauthenticationResolver(t){return hi("not implemented")}}async function Gz(e,t){return As(e,"POST","/v1/accounts:signUp",t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Wz(e,t){return Iu(e,"POST","/v1/accounts:signInWithPassword",Rs(e,t))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Yz(e,t){return Iu(e,"POST","/v1/accounts:signInWithEmailLink",Rs(e,t))}async function Qz(e,t){return Iu(e,"POST","/v1/accounts:signInWithEmailLink",Rs(e,t))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class uu extends ub{constructor(t,n,i,o=null){super("password",i),this._email=t,this._password=n,this._tenantId=o}static _fromEmailAndPassword(t,n){return new uu(t,n,"password")}static _fromEmailAndCode(t,n,i=null){return new uu(t,n,"emailLink",i)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(t){const n=typeof t=="string"?JSON.parse(t):t;if(n?.email&&n?.password){if(n.signInMethod==="password")return this._fromEmailAndPassword(n.email,n.password);if(n.signInMethod==="emailLink")return this._fromEmailAndCode(n.email,n.password,n.tenantId)}return null}async _getIdTokenResponse(t){switch(this.signInMethod){case"password":const n={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return bv(t,n,"signInWithPassword",Wz);case"emailLink":return Yz(t,{email:this._email,oobCode:this._password});default:nr(t,"internal-error")}}async _linkToIdToken(t,n){switch(this.signInMethod){case"password":const i={idToken:n,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return bv(t,i,"signUpPassword",Gz);case"emailLink":return Qz(t,{idToken:n,email:this._email,oobCode:this._password});default:nr(t,"internal-error")}}_getReauthenticationResolver(t){return this._getIdTokenResponse(t)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Aa(e,t){return Iu(e,"POST","/v1/accounts:signInWithIdp",Rs(e,t))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Kz="http://localhost";class So extends ub{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(t){const n=new So(t.providerId,t.signInMethod);return t.idToken||t.accessToken?(t.idToken&&(n.idToken=t.idToken),t.accessToken&&(n.accessToken=t.accessToken),t.nonce&&!t.pendingToken&&(n.nonce=t.nonce),t.pendingToken&&(n.pendingToken=t.pendingToken)):t.oauthToken&&t.oauthTokenSecret?(n.accessToken=t.oauthToken,n.secret=t.oauthTokenSecret):nr("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(t){const n=typeof t=="string"?JSON.parse(t):t,{providerId:i,signInMethod:o,...l}=n;if(!i||!o)return null;const u=new So(i,o);return u.idToken=l.idToken||void 0,u.accessToken=l.accessToken||void 0,u.secret=l.secret,u.nonce=l.nonce,u.pendingToken=l.pendingToken||null,u}_getIdTokenResponse(t){const n=this.buildRequest();return Aa(t,n)}_linkToIdToken(t,n){const i=this.buildRequest();return i.idToken=n,Aa(t,i)}_getReauthenticationResolver(t){const n=this.buildRequest();return n.autoCreate=!1,Aa(t,n)}buildRequest(){const t={requestUri:Kz,returnSecureToken:!0};if(this.pendingToken)t.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),t.postBody=Qa(n)}return t}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Xz(e){switch(e){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function Zz(e){const t=Sc(xc(e)).link,n=t?Sc(xc(t)).deep_link_id:null,i=Sc(xc(e)).deep_link_id;return(i?Sc(xc(i)).link:null)||i||n||t||e}class db{constructor(t){const n=Sc(xc(t)),i=n.apiKey??null,o=n.oobCode??null,l=Xz(n.mode??null);ke(i&&o&&l,"argument-error"),this.apiKey=i,this.operation=l,this.code=o,this.continueUrl=n.continueUrl??null,this.languageCode=n.lang??null,this.tenantId=n.tenantId??null}static parseLink(t){const n=Zz(t);try{return new db(n)}catch{return null}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class il{constructor(){this.providerId=il.PROVIDER_ID}static credential(t,n){return uu._fromEmailAndPassword(t,n)}static credentialWithLink(t,n){const i=db.parseLink(n);return ke(i,"argument-error"),uu._fromEmailAndCode(t,i.code,i.tenantId)}}il.PROVIDER_ID="password";il.EMAIL_PASSWORD_SIGN_IN_METHOD="password";il.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fb{constructor(t){this.providerId=t,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(t){this.defaultLanguageCode=t}setCustomParameters(t){return this.customParameters=t,this}getCustomParameters(){return this.customParameters}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Du extends fb{constructor(){super(...arguments),this.scopes=[]}addScope(t){return this.scopes.includes(t)||this.scopes.push(t),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class os extends Du{constructor(){super("facebook.com")}static credential(t){return So._fromParams({providerId:os.PROVIDER_ID,signInMethod:os.FACEBOOK_SIGN_IN_METHOD,accessToken:t})}static credentialFromResult(t){return os.credentialFromTaggedObject(t)}static credentialFromError(t){return os.credentialFromTaggedObject(t.customData||{})}static credentialFromTaggedObject({_tokenResponse:t}){if(!t||!("oauthAccessToken"in t)||!t.oauthAccessToken)return null;try{return os.credential(t.oauthAccessToken)}catch{return null}}}os.FACEBOOK_SIGN_IN_METHOD="facebook.com";os.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ui extends Du{constructor(){super("google.com"),this.addScope("profile")}static credential(t,n){return So._fromParams({providerId:ui.PROVIDER_ID,signInMethod:ui.GOOGLE_SIGN_IN_METHOD,idToken:t,accessToken:n})}static credentialFromResult(t){return ui.credentialFromTaggedObject(t)}static credentialFromError(t){return ui.credentialFromTaggedObject(t.customData||{})}static credentialFromTaggedObject({_tokenResponse:t}){if(!t)return null;const{oauthIdToken:n,oauthAccessToken:i}=t;if(!n&&!i)return null;try{return ui.credential(n,i)}catch{return null}}}ui.GOOGLE_SIGN_IN_METHOD="google.com";ui.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class as extends Du{constructor(){super("github.com")}static credential(t){return So._fromParams({providerId:as.PROVIDER_ID,signInMethod:as.GITHUB_SIGN_IN_METHOD,accessToken:t})}static credentialFromResult(t){return as.credentialFromTaggedObject(t)}static credentialFromError(t){return as.credentialFromTaggedObject(t.customData||{})}static credentialFromTaggedObject({_tokenResponse:t}){if(!t||!("oauthAccessToken"in t)||!t.oauthAccessToken)return null;try{return as.credential(t.oauthAccessToken)}catch{return null}}}as.GITHUB_SIGN_IN_METHOD="github.com";as.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ls extends Du{constructor(){super("twitter.com")}static credential(t,n){return So._fromParams({providerId:ls.PROVIDER_ID,signInMethod:ls.TWITTER_SIGN_IN_METHOD,oauthToken:t,oauthTokenSecret:n})}static credentialFromResult(t){return ls.credentialFromTaggedObject(t)}static credentialFromError(t){return ls.credentialFromTaggedObject(t.customData||{})}static credentialFromTaggedObject({_tokenResponse:t}){if(!t)return null;const{oauthAccessToken:n,oauthTokenSecret:i}=t;if(!n||!i)return null;try{return ls.credential(n,i)}catch{return null}}}ls.TWITTER_SIGN_IN_METHOD="twitter.com";ls.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Jz(e,t){return Iu(e,"POST","/v1/accounts:signUp",Rs(e,t))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xo{constructor(t){this.user=t.user,this.providerId=t.providerId,this._tokenResponse=t._tokenResponse,this.operationType=t.operationType}static async _fromIdTokenResponse(t,n,i,o=!1){const l=await hr._fromIdTokenResponse(t,i,o),u=kE(i);return new xo({user:l,providerId:u,_tokenResponse:i,operationType:n})}static async _forOperation(t,n,i){await t._updateTokensIfNecessary(i,!0);const o=kE(i);return new xo({user:t,providerId:o,_tokenResponse:i,operationType:n})}}function kE(e){return e.providerId?e.providerId:"phoneNumber"in e?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gh extends wi{constructor(t,n,i,o){super(n.code,n.message),this.operationType=i,this.user=o,Object.setPrototypeOf(this,gh.prototype),this.customData={appName:t.name,tenantId:t.tenantId??void 0,_serverResponse:n.customData._serverResponse,operationType:i}}static _fromErrorAndOperation(t,n,i,o){return new gh(t,n,i,o)}}function JI(e,t,n,i){return(t==="reauthenticate"?n._getReauthenticationResolver(e):n._getIdTokenResponse(e)).catch(l=>{throw l.code==="auth/multi-factor-auth-required"?gh._fromErrorAndOperation(e,l,t,i):l})}async function e8(e,t,n=!1){const i=await cu(e,t._linkToIdToken(e.auth,await e.getIdToken()),n);return xo._forOperation(e,"link",i)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function t8(e,t,n=!1){const{auth:i}=e;if(On(i.app))return Promise.reject(yi(i));const o="reauthenticate";try{const l=await cu(e,JI(i,o,t,e),n);ke(l.idToken,i,"internal-error");const u=lb(l.idToken);ke(u,i,"internal-error");const{sub:f}=u;return ke(e.uid===f,i,"user-mismatch"),xo._forOperation(e,o,l)}catch(l){throw l?.code==="auth/user-not-found"&&nr(i,"user-mismatch"),l}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function eD(e,t,n=!1){if(On(e.app))return Promise.reject(yi(e));const i="signIn",o=await JI(e,i,t),l=await xo._fromIdTokenResponse(e,i,o);return n||await e._updateCurrentUser(l.user),l}async function n8(e,t){return eD(Is(e),t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function tD(e){const t=Is(e);t._getPasswordPolicyInternal()&&await t._updatePasswordPolicy()}async function r8(e,t,n){if(On(e.app))return Promise.reject(yi(e));const i=Is(e),u=await bv(i,{returnSecureToken:!0,email:t,password:n,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",Jz).catch(p=>{throw p.code==="auth/password-does-not-meet-requirements"&&tD(e),p}),f=await xo._fromIdTokenResponse(i,"signIn",u);return await i._updateCurrentUser(f.user),f}function i8(e,t,n){return On(e.app)?Promise.reject(yi(e)):n8(Wt(e),il.credential(t,n)).catch(async i=>{throw i.code==="auth/password-does-not-meet-requirements"&&tD(e),i})}function s8(e,t,n,i){return Wt(e).onIdTokenChanged(t,n,i)}function o8(e,t,n){return Wt(e).beforeAuthStateChanged(t,n)}function a8(e,t,n,i){return Wt(e).onAuthStateChanged(t,n,i)}const yh="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nD{constructor(t,n){this.storageRetriever=t,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(yh,"1"),this.storage.removeItem(yh),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(t,n){return this.storage.setItem(t,JSON.stringify(n)),Promise.resolve()}_get(t){const n=this.storage.getItem(t);return Promise.resolve(n?JSON.parse(n):null)}_remove(t){return this.storage.removeItem(t),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const l8=1e3,c8=10;class rD extends nD{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(t,n)=>this.onStorageEvent(t,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=WI(),this._shouldAllowMigration=!0}forAllChangedKeys(t){for(const n of Object.keys(this.listeners)){const i=this.storage.getItem(n),o=this.localCache[n];i!==o&&t(n,o,i)}}onStorageEvent(t,n=!1){if(!t.key){this.forAllChangedKeys((u,f,p)=>{this.notifyListeners(u,p)});return}const i=t.key;n?this.detachListener():this.stopPolling();const o=()=>{const u=this.storage.getItem(i);!n&&this.localCache[i]===u||this.notifyListeners(i,u)},l=this.storage.getItem(i);Az()&&l!==t.newValue&&t.newValue!==t.oldValue?setTimeout(o,c8):o()}notifyListeners(t,n){this.localCache[t]=n;const i=this.listeners[t];if(i)for(const o of Array.from(i))o(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((t,n,i)=>{this.onStorageEvent(new StorageEvent("storage",{key:t,oldValue:n,newValue:i}),!0)})},l8)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(t,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[t]||(this.listeners[t]=new Set,this.localCache[t]=this.storage.getItem(t)),this.listeners[t].add(n)}_removeListener(t,n){this.listeners[t]&&(this.listeners[t].delete(n),this.listeners[t].size===0&&delete this.listeners[t]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(t,n){await super._set(t,n),this.localCache[t]=JSON.stringify(n)}async _get(t){const n=await super._get(t);return this.localCache[t]=JSON.stringify(n),n}async _remove(t){await super._remove(t),delete this.localCache[t]}}rD.type="LOCAL";const u8=rD;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class iD extends nD{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(t,n){}_removeListener(t,n){}}iD.type="SESSION";const sD=iD;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function d8(e){return Promise.all(e.map(async t=>{try{return{fulfilled:!0,value:await t}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lp{constructor(t){this.eventTarget=t,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(t){const n=this.receivers.find(o=>o.isListeningto(t));if(n)return n;const i=new lp(t);return this.receivers.push(i),i}isListeningto(t){return this.eventTarget===t}async handleEvent(t){const n=t,{eventId:i,eventType:o,data:l}=n.data,u=this.handlersMap[o];if(!u?.size)return;n.ports[0].postMessage({status:"ack",eventId:i,eventType:o});const f=Array.from(u).map(async h=>h(n.origin,l)),p=await d8(f);n.ports[0].postMessage({status:"done",eventId:i,eventType:o,response:p})}_subscribe(t,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[t]||(this.handlersMap[t]=new Set),this.handlersMap[t].add(n)}_unsubscribe(t,n){this.handlersMap[t]&&n&&this.handlersMap[t].delete(n),(!n||this.handlersMap[t].size===0)&&delete this.handlersMap[t],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}lp.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hb(e="",t=10){let n="";for(let i=0;i<t;i++)n+=Math.floor(Math.random()*10);return e+n}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class f8{constructor(t){this.target=t,this.handlers=new Set}removeMessageHandler(t){t.messageChannel&&(t.messageChannel.port1.removeEventListener("message",t.onMessage),t.messageChannel.port1.close()),this.handlers.delete(t)}async _send(t,n,i=50){const o=typeof MessageChannel<"u"?new MessageChannel:null;if(!o)throw new Error("connection_unavailable");let l,u;return new Promise((f,p)=>{const h=hb("",20);o.port1.start();const y=setTimeout(()=>{p(new Error("unsupported_event"))},i);u={messageChannel:o,onMessage(_){const v=_;if(v.data.eventId===h)switch(v.data.status){case"ack":clearTimeout(y),l=setTimeout(()=>{p(new Error("timeout"))},3e3);break;case"done":clearTimeout(l),f(v.data.response);break;default:clearTimeout(y),clearTimeout(l),p(new Error("invalid_response"));break}}},this.handlers.add(u),o.port1.addEventListener("message",u.onMessage),this.target.postMessage({eventType:t,eventId:h,data:n},[o.port2])}).finally(()=>{u&&this.removeMessageHandler(u)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Or(){return window}function h8(e){Or().location.href=e}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function oD(){return typeof Or().WorkerGlobalScope<"u"&&typeof Or().importScripts=="function"}async function p8(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function m8(){return navigator?.serviceWorker?.controller||null}function g8(){return oD()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const aD="firebaseLocalStorageDb",y8=1,vh="firebaseLocalStorage",lD="fbase_key";class ku{constructor(t){this.request=t}toPromise(){return new Promise((t,n)=>{this.request.addEventListener("success",()=>{t(this.request.result)}),this.request.addEventListener("error",()=>{n(this.request.error)})})}}function cp(e,t){return e.transaction([vh],t?"readwrite":"readonly").objectStore(vh)}function v8(){const e=indexedDB.deleteDatabase(aD);return new ku(e).toPromise()}function Sv(){const e=indexedDB.open(aD,y8);return new Promise((t,n)=>{e.addEventListener("error",()=>{n(e.error)}),e.addEventListener("upgradeneeded",()=>{const i=e.result;try{i.createObjectStore(vh,{keyPath:lD})}catch(o){n(o)}}),e.addEventListener("success",async()=>{const i=e.result;i.objectStoreNames.contains(vh)?t(i):(i.close(),await v8(),t(await Sv()))})})}async function NE(e,t,n){const i=cp(e,!0).put({[lD]:t,value:n});return new ku(i).toPromise()}async function _8(e,t){const n=cp(e,!1).get(t),i=await new ku(n).toPromise();return i===void 0?null:i.value}function OE(e,t){const n=cp(e,!0).delete(t);return new ku(n).toPromise()}const b8=800,S8=3;class cD{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Sv(),this.db)}async _withRetries(t){let n=0;for(;;)try{const i=await this._openDb();return await t(i)}catch(i){if(n++>S8)throw i;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return oD()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=lp._getInstance(g8()),this.receiver._subscribe("keyChanged",async(t,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(t,n)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await p8(),!this.activeServiceWorker)return;this.sender=new f8(this.activeServiceWorker);const t=await this.sender._send("ping",{},800);t&&t[0]?.fulfilled&&t[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(t){if(!(!this.sender||!this.activeServiceWorker||m8()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:t},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const t=await Sv();return await NE(t,yh,"1"),await OE(t,yh),!0}catch{}return!1}async _withPendingWrite(t){this.pendingWrites++;try{await t()}finally{this.pendingWrites--}}async _set(t,n){return this._withPendingWrite(async()=>(await this._withRetries(i=>NE(i,t,n)),this.localCache[t]=n,this.notifyServiceWorker(t)))}async _get(t){const n=await this._withRetries(i=>_8(i,t));return this.localCache[t]=n,n}async _remove(t){return this._withPendingWrite(async()=>(await this._withRetries(n=>OE(n,t)),delete this.localCache[t],this.notifyServiceWorker(t)))}async _poll(){const t=await this._withRetries(o=>{const l=cp(o,!1).getAll();return new ku(l).toPromise()});if(!t)return[];if(this.pendingWrites!==0)return[];const n=[],i=new Set;if(t.length!==0)for(const{fbase_key:o,value:l}of t)i.add(o),JSON.stringify(this.localCache[o])!==JSON.stringify(l)&&(this.notifyListeners(o,l),n.push(o));for(const o of Object.keys(this.localCache))this.localCache[o]&&!i.has(o)&&(this.notifyListeners(o,null),n.push(o));return n}notifyListeners(t,n){this.localCache[t]=n;const i=this.listeners[t];if(i)for(const o of Array.from(i))o(n)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),b8)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(t,n){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[t]||(this.listeners[t]=new Set,this._get(t)),this.listeners[t].add(n)}_removeListener(t,n){this.listeners[t]&&(this.listeners[t].delete(n),this.listeners[t].size===0&&delete this.listeners[t]),Object.keys(this.listeners).length===0&&this.stopPolling()}}cD.type="LOCAL";const x8=cD;new Au(3e4,6e4);/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function uD(e,t){return t?pi(t):(ke(e._popupRedirectResolver,e,"argument-error"),e._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pb extends ub{constructor(t){super("custom","custom"),this.params=t}_getIdTokenResponse(t){return Aa(t,this._buildIdpRequest())}_linkToIdToken(t,n){return Aa(t,this._buildIdpRequest(n))}_getReauthenticationResolver(t){return Aa(t,this._buildIdpRequest())}_buildIdpRequest(t){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return t&&(n.idToken=t),n}}function w8(e){return eD(e.auth,new pb(e),e.bypassAuthState)}function E8(e){const{auth:t,user:n}=e;return ke(n,t,"internal-error"),t8(n,new pb(e),e.bypassAuthState)}async function C8(e){const{auth:t,user:n}=e;return ke(n,t,"internal-error"),e8(n,new pb(e),e.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dD{constructor(t,n,i,o,l=!1){this.auth=t,this.resolver=i,this.user=o,this.bypassAuthState=l,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(t,n)=>{this.pendingPromise={resolve:t,reject:n};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(i){this.reject(i)}})}async onAuthEvent(t){const{urlResponse:n,sessionId:i,postBody:o,tenantId:l,error:u,type:f}=t;if(u){this.reject(u);return}const p={auth:this.auth,requestUri:n,sessionId:i,tenantId:l||void 0,postBody:o||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(f)(p))}catch(h){this.reject(h)}}onError(t){this.reject(t)}getIdpTask(t){switch(t){case"signInViaPopup":case"signInViaRedirect":return w8;case"linkViaPopup":case"linkViaRedirect":return C8;case"reauthViaPopup":case"reauthViaRedirect":return E8;default:nr(this.auth,"internal-error")}}resolve(t){Si(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(t),this.unregisterAndCleanUp()}reject(t){Si(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(t),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const T8=new Au(2e3,1e4);async function R8(e,t,n){if(On(e.app))return Promise.reject(vr(e,"operation-not-supported-in-this-environment"));const i=Is(e);lz(e,t,fb);const o=uD(i,n);return new lo(i,"signInViaPopup",t,o).executeNotNull()}class lo extends dD{constructor(t,n,i,o,l){super(t,n,o,l),this.provider=i,this.authWindow=null,this.pollId=null,lo.currentPopupAction&&lo.currentPopupAction.cancel(),lo.currentPopupAction=this}async executeNotNull(){const t=await this.execute();return ke(t,this.auth,"internal-error"),t}async onExecution(){Si(this.filter.length===1,"Popup operations only handle one event");const t=hb();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],t),this.authWindow.associatedEvent=t,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(vr(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(vr(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,lo.currentPopupAction=null}pollUserCancellation(){const t=()=>{if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(vr(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(t,T8.get())};t()}}lo.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const A8="pendingRedirect",If=new Map;class I8 extends dD{constructor(t,n,i=!1){super(t,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,i),this.eventId=null}async execute(){let t=If.get(this.auth._key());if(!t){try{const i=await D8(this.resolver,this.auth)?await super.execute():null;t=()=>Promise.resolve(i)}catch(n){t=()=>Promise.reject(n)}If.set(this.auth._key(),t)}return this.bypassAuthState||If.set(this.auth._key(),()=>Promise.resolve(null)),t()}async onAuthEvent(t){if(t.type==="signInViaRedirect")return super.onAuthEvent(t);if(t.type==="unknown"){this.resolve(null);return}if(t.eventId){const n=await this.auth._redirectUserForId(t.eventId);if(n)return this.user=n,super.onAuthEvent(t);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function D8(e,t){const n=O8(t),i=N8(e);if(!await i._isAvailable())return!1;const o=await i._get(n)==="true";return await i._remove(n),o}function k8(e,t){If.set(e._key(),t)}function N8(e){return pi(e._redirectPersistence)}function O8(e){return Af(A8,e.config.apiKey,e.name)}async function M8(e,t,n=!1){if(On(e.app))return Promise.reject(yi(e));const i=Is(e),o=uD(i,t),u=await new I8(i,o,n).execute();return u&&!n&&(delete u.user._redirectEventId,await i._persistUserIfCurrent(u.user),await i._setRedirectUser(null,t)),u}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const L8=600*1e3;class j8{constructor(t){this.auth=t,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(t){this.consumers.add(t),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,t)&&(this.sendToConsumer(this.queuedRedirectEvent,t),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(t){this.consumers.delete(t)}onEvent(t){if(this.hasEventBeenHandled(t))return!1;let n=!1;return this.consumers.forEach(i=>{this.isEventForConsumer(t,i)&&(n=!0,this.sendToConsumer(t,i),this.saveEventToCache(t))}),this.hasHandledPotentialRedirect||!P8(t)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=t,n=!0)),n}sendToConsumer(t,n){if(t.error&&!fD(t)){const i=t.error.code?.split("auth/")[1]||"internal-error";n.onError(vr(this.auth,i))}else n.onAuthEvent(t)}isEventForConsumer(t,n){const i=n.eventId===null||!!t.eventId&&t.eventId===n.eventId;return n.filter.includes(t.type)&&i}hasEventBeenHandled(t){return Date.now()-this.lastProcessedEventTime>=L8&&this.cachedEventUids.clear(),this.cachedEventUids.has(ME(t))}saveEventToCache(t){this.cachedEventUids.add(ME(t)),this.lastProcessedEventTime=Date.now()}}function ME(e){return[e.type,e.eventId,e.sessionId,e.tenantId].filter(t=>t).join("-")}function fD({type:e,error:t}){return e==="unknown"&&t?.code==="auth/no-auth-event"}function P8(e){switch(e.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return fD(e);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function $8(e,t={}){return As(e,"GET","/v1/projects",t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const U8=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,z8=/^https?/;async function B8(e){if(e.config.emulator)return;const{authorizedDomains:t}=await $8(e);for(const n of t)try{if(H8(n))return}catch{}nr(e,"unauthorized-domain")}function H8(e){const t=vv(),{protocol:n,hostname:i}=new URL(t);if(e.startsWith("chrome-extension://")){const u=new URL(e);return u.hostname===""&&i===""?n==="chrome-extension:"&&e.replace("chrome-extension://","")===t.replace("chrome-extension://",""):n==="chrome-extension:"&&u.hostname===i}if(!z8.test(n))return!1;if(U8.test(e))return i===e;const o=e.replace(/\./g,"\\.");return new RegExp("^(.+\\."+o+"|"+o+")$","i").test(i)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const F8=new Au(3e4,6e4);function LE(){const e=Or().___jsl;if(e?.H){for(const t of Object.keys(e.H))if(e.H[t].r=e.H[t].r||[],e.H[t].L=e.H[t].L||[],e.H[t].r=[...e.H[t].L],e.CP)for(let n=0;n<e.CP.length;n++)e.CP[n]=null}}function q8(e){return new Promise((t,n)=>{function i(){LE(),gapi.load("gapi.iframes",{callback:()=>{t(gapi.iframes.getContext())},ontimeout:()=>{LE(),n(vr(e,"network-request-failed"))},timeout:F8.get()})}if(Or().gapi?.iframes?.Iframe)t(gapi.iframes.getContext());else if(Or().gapi?.load)i();else{const o=Pz("iframefcb");return Or()[o]=()=>{gapi.load?i():n(vr(e,"network-request-failed"))},QI(`${jz()}?onload=${o}`).catch(l=>n(l))}}).catch(t=>{throw Df=null,t})}let Df=null;function V8(e){return Df=Df||q8(e),Df}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const G8=new Au(5e3,15e3),W8="__/auth/iframe",Y8="emulator/auth/iframe",Q8={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},K8=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function X8(e){const t=e.config;ke(t.authDomain,e,"auth-domain-config-required");const n=t.emulator?ab(t,Y8):`https://${e.config.authDomain}/${W8}`,i={apiKey:t.apiKey,appName:e.name,v:Xa},o=K8.get(e.config.apiHost);o&&(i.eid=o);const l=e._getFrameworks();return l.length&&(i.fw=l.join(",")),`${n}?${Qa(i).slice(1)}`}async function Z8(e){const t=await V8(e),n=Or().gapi;return ke(n,e,"internal-error"),t.open({where:document.body,url:X8(e),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Q8,dontclear:!0},i=>new Promise(async(o,l)=>{await i.restyle({setHideOnLeave:!1});const u=vr(e,"network-request-failed"),f=Or().setTimeout(()=>{l(u)},G8.get());function p(){Or().clearTimeout(f),o(i)}i.ping(p).then(p,()=>{l(u)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const J8={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},eB=500,tB=600,nB="_blank",rB="http://localhost";class jE{constructor(t){this.window=t,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function iB(e,t,n,i=eB,o=tB){const l=Math.max((window.screen.availHeight-o)/2,0).toString(),u=Math.max((window.screen.availWidth-i)/2,0).toString();let f="";const p={...J8,width:i.toString(),height:o.toString(),top:l,left:u},h=hn().toLowerCase();n&&(f=HI(h)?nB:n),zI(h)&&(t=t||rB,p.scrollbars="yes");const y=Object.entries(p).reduce((v,[b,x])=>`${v}${b}=${x},`,"");if(Rz(h)&&f!=="_self")return sB(t||"",f),new jE(null);const _=window.open(t||"",f,y);ke(_,e,"popup-blocked");try{_.focus()}catch{}return new jE(_)}function sB(e,t){const n=document.createElement("a");n.href=e,n.target=t;const i=document.createEvent("MouseEvent");i.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(i)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const oB="__/auth/handler",aB="emulator/auth/handler",lB=encodeURIComponent("fac");async function PE(e,t,n,i,o,l){ke(e.config.authDomain,e,"auth-domain-config-required"),ke(e.config.apiKey,e,"invalid-api-key");const u={apiKey:e.config.apiKey,appName:e.name,authType:n,redirectUrl:i,v:Xa,eventId:o};if(t instanceof fb){t.setDefaultLanguage(e.languageCode),u.providerId=t.providerId||"",Fy(t.getCustomParameters())||(u.customParameters=JSON.stringify(t.getCustomParameters()));for(const[y,_]of Object.entries({}))u[y]=_}if(t instanceof Du){const y=t.getScopes().filter(_=>_!=="");y.length>0&&(u.scopes=y.join(","))}e.tenantId&&(u.tid=e.tenantId);const f=u;for(const y of Object.keys(f))f[y]===void 0&&delete f[y];const p=await e._getAppCheckToken(),h=p?`#${lB}=${encodeURIComponent(p)}`:"";return`${cB(e)}?${Qa(f).slice(1)}${h}`}function cB({config:e}){return e.emulator?ab(e,aB):`https://${e.authDomain}/${oB}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ly="webStorageSupport";class uB{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=sD,this._completeRedirectFn=M8,this._overrideRedirectResult=k8}async _openPopup(t,n,i,o){Si(this.eventManagers[t._key()]?.manager,"_initialize() not called before _openPopup()");const l=await PE(t,n,i,vv(),o);return iB(t,l,hb())}async _openRedirect(t,n,i,o){await this._originValidation(t);const l=await PE(t,n,i,vv(),o);return h8(l),new Promise(()=>{})}_initialize(t){const n=t._key();if(this.eventManagers[n]){const{manager:o,promise:l}=this.eventManagers[n];return o?Promise.resolve(o):(Si(l,"If manager is not set, promise should be"),l)}const i=this.initAndGetManager(t);return this.eventManagers[n]={promise:i},i.catch(()=>{delete this.eventManagers[n]}),i}async initAndGetManager(t){const n=await Z8(t),i=new j8(t);return n.register("authEvent",o=>(ke(o?.authEvent,t,"invalid-auth-event"),{status:i.onEvent(o.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[t._key()]={manager:i},this.iframes[t._key()]=n,i}_isIframeWebStorageSupported(t,n){this.iframes[t._key()].send(ly,{type:ly},o=>{const l=o?.[0]?.[ly];l!==void 0&&n(!!l),nr(t,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(t){const n=t._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=B8(t)),this.originValidationPromises[n]}get _shouldInitProactively(){return WI()||BI()||cb()}}const dB=uB;var $E="@firebase/auth",UE="1.11.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fB{constructor(t){this.auth=t,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(t){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(t)}:null}addAuthTokenListener(t){if(this.assertAuthConfigured(),this.internalListeners.has(t))return;const n=this.auth.onIdTokenChanged(i=>{t(i?.stsTokenManager.accessToken||null)});this.internalListeners.set(t,n),this.updateProactiveRefresh()}removeAuthTokenListener(t){this.assertAuthConfigured();const n=this.internalListeners.get(t);n&&(this.internalListeners.delete(t),n(),this.updateProactiveRefresh())}assertAuthConfigured(){ke(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hB(e){switch(e){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function pB(e){Lr(new _r("auth",(t,{options:n})=>{const i=t.getProvider("app").getImmediate(),o=t.getProvider("heartbeat"),l=t.getProvider("app-check-internal"),{apiKey:u,authDomain:f}=i.options;ke(u&&!u.includes(":"),"invalid-api-key",{appName:i.name});const p={apiKey:u,authDomain:f,clientPlatform:e,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:YI(e)},h=new Oz(i,o,l,p);return Hz(h,n),h},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((t,n,i)=>{t.getProvider("auth-internal").initialize()})),Lr(new _r("auth-internal",t=>{const n=Is(t.getProvider("auth").getImmediate());return(i=>new fB(i))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),Zn($E,UE,hB(e)),Zn($E,UE,"esm2020")}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mB=300,gB=gR("authIdTokenMaxAge")||mB;let zE=null;const yB=e=>async t=>{const n=t&&await t.getIdTokenResult(),i=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(i&&i>gB)return;const o=n?.token;zE!==o&&(zE=o,await fetch(e,{method:o?"POST":"DELETE",headers:o?{Authorization:`Bearer ${o}`}:{}}))};function vB(e=c_()){const t=Ka(e,"auth");if(t.isInitialized())return t.getImmediate();const n=XI(e,{popupRedirectResolver:dB,persistence:[x8,u8,sD]}),i=gR("authTokenSyncURL");if(i&&typeof isSecureContext=="boolean"&&isSecureContext){const l=new URL(i,location.origin);if(location.origin===l.origin){const u=yB(l.toString());o8(n,u,()=>u(n.currentUser)),s8(n,f=>u(f))}}const o=pR("auth");return o&&Fz(n,`http://${o}`),n}function _B(){return document.getElementsByTagName("head")?.[0]??document}Mz({loadJS(e){return new Promise((t,n)=>{const i=document.createElement("script");i.setAttribute("src",e),i.onload=t,i.onerror=o=>{const l=vr("internal-error");l.customData=o,n(l)},i.type="text/javascript",i.charset="UTF-8",_B().appendChild(i)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});pB("Browser");const bB=OI,di=Vh(()=>{if(!Dc)throw new Error("Firebase app not initialized");try{return vB(Dc)}catch{return XI(Dc,{errorMap:bB})}}),hD=C.createContext({isDark:!1,toggle:()=>{}}),SB=w.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 8px 16px;
  font-family: inherit;
  font-size: 14px;
  color: ${e=>e.theme.colors.main};
  background: none;
  border: none;
  text-align: left;
  cursor: pointer;
  box-sizing: border-box;

  &:hover {
    background-color: ${e=>e.theme.colors.secondarySurface};
  }
`,xB=w.span`
  width: 32px;
  height: 18px;
  border-radius: 9px;
  background: ${e=>e.$on?e.theme.colors.accent:e.theme.borderColor};
  position: relative;
  flex-shrink: 0;
  transition: background-color 0.2s;

  &::after {
    content: "";
    position: absolute;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: #fff;
    top: 2px;
    left: ${e=>e.$on?"16px":"2px"};
    transition: left 0.15s;
  }
`,pD=()=>{const{isDark:e,toggle:t}=C.useContext(hD);return g.jsxs(SB,{type:"button",role:"switch","aria-checked":e,onClick:t,children:["Dark mode",g.jsx(xB,{$on:e,"aria-hidden":"true"})]})},wB=w(Ts)`
  display: block;
  width: 100%;
  padding: 10px 0;
  font-size: 14px;
  font-weight: 500;
  text-align: center;
  text-decoration: none;
  color: ${e=>e.theme.colors.accent};
  border: 1px solid ${e=>e.theme.colors.accent}40;
  border-radius: ${e=>e.theme.borderRadius};
  transition: background-color 0.15s;

  &:hover {
    background-color: ${e=>e.theme.colors.accent}0a;
  }
`,EB=w.div`
  font-size: 13px;
  color: ${e=>e.theme.colors.secondary};
  margin-bottom: 10px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,CB=w.button`
  display: block;
  width: 100%;
  padding: 10px 0;
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  text-align: center;
  color: ${e=>e.theme.colors.secondary};
  background: none;
  border: 1px solid ${e=>e.theme.borderColor};
  border-radius: ${e=>e.theme.borderRadius};
  cursor: pointer;
  transition:
    background-color 0.15s,
    color 0.15s;

  &:hover {
    background-color: ${e=>e.theme.colors.secondarySurface};
    color: ${e=>e.theme.colors.main};
  }
`,TB=()=>{const e=Je(Ja),{deleteToken:t}=C.useContext(bu),n=C.useCallback(async()=>{await t(),await di?.signOut()},[t]);return e.state==="loading"?null:e.state!=="fulfilled"||!e.data?g.jsx(wB,{to:tt.SIGN_IN,children:"Sign in"}):g.jsxs(g.Fragment,{children:[g.jsx(EB,{children:e.data.displayName}),g.jsx(pD,{}),g.jsx(CB,{type:"button",onClick:n,children:"Sign out"})]})},RB="#181a2f",AB=280,IB=w.div`
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.4);
  transition: opacity 0.2s;
  opacity: ${e=>e.$open?1:0};
  pointer-events: ${e=>e.$open?"all":"none"};
  z-index: 10;
`,DB=w.div`
  display: flex;
  flex-direction: column;
  position: fixed;
  top: 0;
  bottom: 0;
  right: 0;
  width: ${AB}px;
  max-width: 90vw;
  background-color: ${e=>e.theme.colors.mainSurface};
  z-index: 11;
  transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  transform: translateX(${e=>e.$open?"0":"100%"});
  overflow: hidden;
`,kB=w.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: env(safe-area-inset-top, 0) 16px 0;
  height: calc(60px + env(safe-area-inset-top, 0px));
  background-color: ${RB};
  color: #fff;
  flex-shrink: 0;
`,NB=w(Ts)`
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: inherit;
`,OB=w.span`
  font-size: 15px;
  font-weight: 600;
`,MB=w.button`
  background: none;
  border: none;
  color: rgba(255, 255, 255, 0.7);
  cursor: pointer;
  padding: 6px;
  border-radius: 6px;
  display: flex;
  align-items: center;

  &:hover {
    color: #fff;
    background-color: rgba(255, 255, 255, 0.08);
  }
`,LB=w.nav`
  flex: 1;
  padding: 8px 0;
  overflow-y: auto;
`,af=w(Vv)`
  display: flex;
  align-items: center;
  padding: 12px 20px;
  font-size: 15px;
  font-weight: 500;
  color: ${e=>e.theme.colors.main};
  text-decoration: none;
  transition: background-color 0.1s;

  &:hover {
    background-color: ${e=>e.theme.colors.hoverSurface};
  }

  &.active {
    color: ${e=>e.theme.colors.accent};
    background-color: ${e=>e.theme.colors.accent}0a;
  }
`,jB=w.div`
  padding: 16px 20px;
  border-top: 1px solid ${e=>e.theme.borderColor};
  flex-shrink: 0;
`,PB=()=>g.jsx("svg",{width:"18",height:"18",viewBox:"0 0 18 18",fill:"none","aria-hidden":"true",children:g.jsx("path",{d:"M4 4l10 10M14 4L4 14",stroke:"currentColor",strokeWidth:"1.75",strokeLinecap:"round"})}),$B=({open:e,onClose:t})=>{const n=Je(ib);return g.jsxs(g.Fragment,{children:[g.jsx(IB,{$open:e,onClick:t}),g.jsxs(DB,{$open:e,onClick:i=>i.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Navigation menu",children:[g.jsxs(kB,{children:[g.jsxs(NB,{to:tt.CLASS_LIST,onClick:t,children:[g.jsx(kI,{size:20}),g.jsx(OB,{children:"Peloton Alerts"})]}),g.jsx(MB,{onClick:t,"aria-label":"Close menu",children:g.jsx(PB,{})})]}),g.jsxs(LB,{onClick:t,children:[g.jsx(af,{to:tt.CLASS_LIST,end:!0,children:"Classes"}),g.jsx(af,{to:tt.ALERTS,children:"Alerts"}),g.jsx(af,{to:tt.ABOUT,end:!0,children:"FAQ"}),n&&g.jsx(af,{to:tt.STATS,children:"Stats"})]}),g.jsx(jB,{children:g.jsx(TB,{})})]})]})},UB=w.div`
  position: absolute;
  background: ${e=>e.theme.colors.mainSurface};
  color: ${e=>e.theme.colors.main};
  border-color: ${e=>e.theme.borderColor};
  border-radius: ${e=>e.theme.borderRadius};
  border-style: solid;
  border-width: 1px;
  padding: 0.75em;
  right: 0;
  left: 0;
  top: 100%;
`,zB=({children:e,open:t,onClose:n})=>{const i=C.useRef(null),o=C.useCallback(l=>{l.key==="Escape"&&n()},[n]);return C.useEffect(()=>{if(t)return document.addEventListener("keydown",o),()=>{document.removeEventListener("keydown",o)}},[t,o]),C.useEffect(()=>{if(!t)return;const l=f=>{const p=f.target;if(!(p instanceof Node)){n();return}const h=i.current;h&&h.contains(p)||n()},u=setTimeout(()=>{document.addEventListener("click",l,!0)},0);return()=>{clearTimeout(u),document.removeEventListener("click",l,!0)}},[t,n]),t?g.jsx(UB,{ref:i,role:"dialog","aria-modal":"true",children:e}):null},BB=w(Ts)`
  font-size: 15px;
  font-weight: 500;
  padding: 7px 16px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: rgba(255, 255, 255, 0.85);
  text-decoration: none;
  transition:
    color 0.15s,
    border-color 0.15s,
    background-color 0.15s;

  &:hover {
    color: #fff;
    border-color: rgba(255, 255, 255, 0.6);
    background-color: rgba(255, 255, 255, 0.08);
  }

  ${e=>e.$disabled&&`
    opacity: 0.5;
    pointer-events: none;
  `}
`,HB=w.button`
  font-size: 15px;
  font-weight: 500;
  padding: 7px 16px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: rgba(255, 255, 255, 0.85);
  background: none;
  cursor: pointer;
  font-family: inherit;
  transition:
    color 0.15s,
    border-color 0.15s,
    background-color 0.15s;
  white-space: nowrap;
  max-width: 240px;
  overflow: hidden;
  text-overflow: ellipsis;

  &:hover {
    color: #fff;
    border-color: rgba(255, 255, 255, 0.6);
    background-color: rgba(255, 255, 255, 0.08);
  }
`,FB=w.div`
  position: relative;
`,qB=w.hr`
  margin: 4px 0;
  border: none;
  border-top: 1px solid ${e=>e.theme.borderColor};
`,VB=w.button`
  display: block;
  width: 100%;
  padding: 8px 16px;
  font-family: inherit;
  font-size: 14px;
  color: ${e=>e.theme.colors.main};
  background: none;
  border: none;
  text-align: left;
  cursor: pointer;

  &:hover {
    background-color: ${e=>e.theme.colors.secondarySurface};
  }
`,GB=()=>{const e=Je(Ja),[t,n]=C.useState(!1),{deleteToken:i}=C.useContext(bu),o=C.useCallback(async()=>{await i(),await di?.signOut()},[i]);if(e.state!=="fulfilled"||!e.data){const l=e.state==="loading";return g.jsx(BB,{to:tt.SIGN_IN,$disabled:l,"aria-disabled":l,tabIndex:l?-1:void 0,children:"Sign in"})}return g.jsxs(FB,{children:[g.jsx(HB,{type:"button",onClick:()=>n(!0),"aria-expanded":t,"aria-haspopup":"dialog",children:e.data.displayName}),g.jsxs(zB,{open:t,onClose:()=>n(!1),children:[g.jsx(pD,{}),g.jsx(qB,{}),g.jsx(VB,{type:"button",onClick:o,children:"Sign out"})]})]})},WB="#181a2f",up=680,YB=w.nav`
  height: inherit;
  background-color: ${WB};
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: env(safe-area-inset-top, 0) 20px 0;
  gap: 16px;
  box-sizing: border-box;

  a {
    text-decoration: none;
    color: inherit;
  }

  @media only screen and (min-width: ${up+1}px) {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
  }
`,QB=w(Ts)`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
  justify-self: start;
`,KB=w.span`
  font-size: 16px;
  font-weight: 600;
  letter-spacing: -0.01em;
  white-space: nowrap;
`,XB=w.div`
  display: flex;
  align-items: center;
  gap: 2px;

  @media only screen and (max-width: ${up}px) {
    display: none;
  }
`,lf=w(Vv)`
  font-size: 15px;
  font-weight: 500;
  padding: 7px 14px;
  border-radius: 6px;
  color: rgba(255, 255, 255, 0.6);
  transition:
    color 0.15s,
    background-color 0.15s;
  white-space: nowrap;

  &:hover {
    color: #fff;
    background-color: rgba(255, 255, 255, 0.08);
  }

  &.active {
    color: #fff;
    background-color: rgba(255, 255, 255, 0.12);
  }
`,ZB=w.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
  justify-self: end;

  @media only screen and (max-width: ${up}px) {
    display: none;
  }
`,JB=w.button`
  display: none;
  background: none;
  border: none;
  color: #fff;
  cursor: pointer;
  padding: 6px;
  border-radius: 6px;

  &:hover {
    background-color: rgba(255, 255, 255, 0.08);
  }

  @media only screen and (max-width: ${up}px) {
    display: flex;
    align-items: center;
    justify-content: center;
  }
`,e9=()=>g.jsx("svg",{width:"20",height:"20",viewBox:"0 0 20 20",fill:"none","aria-hidden":"true",children:g.jsx("path",{d:"M3 5h14M3 10h14M3 15h14",stroke:"currentColor",strokeWidth:"1.75",strokeLinecap:"round"})}),t9=()=>{const[e,t]=C.useState(!1),n=Je(ib);return g.jsxs(g.Fragment,{children:[g.jsxs(YB,{children:[g.jsxs(QB,{to:tt.CLASS_LIST,children:[g.jsx(kI,{}),g.jsx(KB,{children:"Peloton Alerts"})]}),g.jsxs(XB,{children:[g.jsx(lf,{to:tt.CLASS_LIST,end:!0,children:"Classes"}),g.jsx(lf,{to:tt.ALERTS,children:"Alerts"}),g.jsx(lf,{to:tt.ABOUT,end:!0,children:"FAQ"}),n&&g.jsx(lf,{to:tt.STATS,children:"Stats"})]}),g.jsx(ZB,{children:g.jsx(GB,{})}),g.jsx(JB,{type:"button","aria-label":"Open menu",onClick:()=>t(!0),children:g.jsx(e9,{})})]}),g.jsx($B,{open:e,onClose:()=>t(!1)})]})},n9=w.div`
  min-height: 100%;
  display: flex;
  flex-direction: column;
`,r9=w.div`
  position: sticky;
  height: calc(${rl}px + env(safe-area-inset-top));
  top: 0;
  z-index: 2;
`,i9=w.div`
  flex: 1;
  background-color: ${e=>e.theme.colors.secondarySurface};
`,ms=({children:e})=>g.jsxs(n9,{children:[g.jsx(r9,{children:g.jsx(t9,{})}),g.jsx(i9,{children:e})]}),Ce=(...e)=>Gt`
  @media only screen and (max-width: ${t=>t.theme.widths.mobile}px) {
    ${Gt(...e)}
  }
`,mD=(...e)=>Gt`
  @media only screen and (max-width: ${t=>t.theme.widths.tablet}px) {
    ${Gt(...e)}
  }
`,s9=w.div`
  max-width: 720px;
  margin: 0 auto;
  padding: 24px 20px;

  ${Ce`
    padding: 16px 12px;
  `}
`,o9=w.div`
  margin-bottom: 20px;
`,a9=w.h1`
  font-size: 22px;
  font-weight: 600;
  color: ${e=>e.theme.colors.main};
  margin: 0;
`,dc=w.section`
  background-color: ${e=>e.theme.colors.mainSurface};
  border: 1px solid ${e=>e.theme.borderColor};
  border-radius: ${e=>e.theme.borderRadius};
  overflow: hidden;
  margin-bottom: 12px;

  &:last-child {
    margin-bottom: 0;
  }
`,fc=w.div`
  padding: 14px 20px;
  border-bottom: 1px solid ${e=>e.theme.borderColor};
`,hc=w.h2`
  font-size: 15px;
  font-weight: 600;
  color: ${e=>e.theme.colors.main};
  margin: 0;
`,pc=w.div`
  padding: 16px 20px;
  line-height: 1.65;
  font-size: 15px;
  color: ${e=>e.theme.colors.secondary};

  a {
    color: ${e=>e.theme.colors.accent};
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }

  p {
    margin: 0;
  }
`,l9=()=>g.jsx(ms,{children:g.jsxs(s9,{children:[g.jsx(o9,{children:g.jsx(a9,{children:"FAQ"})}),g.jsxs(dc,{children:[g.jsx(fc,{children:g.jsx(hc,{children:"What is this?"})}),g.jsx(pc,{children:g.jsxs("p",{children:["A quicker, smarter way to browse"," ",g.jsx("a",{href:"https://studio.onepeloton.com/",target:"_blank",rel:"noreferrer",children:"Peloton Studios"})," ","class reservations. Filter by status (free, waitlist, full), instructor, or discipline — things the official site doesn't support. Classes are fetched directly from Peloton each time you load the page."]})})]}),g.jsxs(dc,{children:[g.jsx(fc,{children:g.jsx(hc,{children:"How do I view classes?"})}),g.jsx(pc,{children:g.jsxs("p",{children:["Open the ",g.jsx(Ts,{to:tt.CLASS_LIST,children:"Class List"})," and use the sidebar to set filters or switch between studio locations."]})})]}),g.jsxs(dc,{children:[g.jsx(fc,{children:g.jsx(hc,{children:"Is the class data live?"})}),g.jsx(pc,{children:g.jsx("p",{children:"Yes — data is fetched fresh from Peloton each time you load the page or switch studio. Filters persist across refreshes, unlike the official site."})})]}),g.jsxs(dc,{children:[g.jsx(fc,{children:g.jsx(hc,{children:"When do new classes become available?"})}),g.jsx(pc,{children:g.jsx("p",{children:"New classes typically open at 12:00 pm on Mondays and Thursdays in your studio's local timezone."})})]}),g.jsxs(dc,{children:[g.jsx(fc,{children:g.jsx(hc,{children:"Can I request a feature or report a bug?"})}),g.jsx(pc,{children:g.jsxs("p",{children:["Yes — this project is open source and lives on"," ",g.jsx("a",{href:"https://github.com/Abbondanzo/peloton-reservations",target:"_blank",rel:"noreferrer",children:"GitHub"}),". Open an issue to request a feature, report a bug, or just share feedback. Pull requests are welcome too."]})})]})]})}),xr=Gt`
  border-color: ${e=>e.theme.borderColor};
  border-radius: ${e=>e.theme.borderRadius};
  border-style: solid;
  border-width: 1px;
`,Nu=Gt`
  &:hover {
    background-color: ${e=>e.theme.colors.hoverSurface};
  }
`,gD=Gt`
  &:focus {
    background-color: ${e=>e.theme.colors.hoverSurface};
  }
`,mb=C.createContext({state:"idle"}),c9=e=>{if(!e||typeof e!="object")return!1;const t=e;return typeof t.snapshotAt=="number"&&typeof t.starts_at=="string"&&Array.isArray(t.instructors)&&typeof t.disciplineId=="string"&&typeof t.occupancy=="number"&&typeof t.maxOccupancy=="number"&&typeof t.waitingCount=="number"&&typeof t.status=="string"},u9=e=>{const[t,n]=C.useState({state:"loading"});return C.useEffect(()=>{if(!e){n({state:"fulfilled",data:[]});return}n({state:"loading"});const i=an;if(!i){n({state:"failed",error:new Error("No database connection")});return}const o=Mn(i,Ti.classHistory(e)),l=Ru(o,u=>{const f=u.val();if(!f){n({state:"fulfilled",data:[]});return}const p=Date.now()-ZU,h=[];for(const[y,_]of Object.entries(f))if(!(!_||typeof _!="object"))for(const v of Object.values(_))c9(v)&&v.snapshotAt>=p&&h.push({...v,classId:y});h.sort((y,_)=>_.snapshotAt-y.snapshotAt),n({state:"fulfilled",data:h})},u=>{n({state:"failed",error:u})});return()=>l()},[e]),t},qa=(e,t,n)=>{const i=new Date(e),o=new Intl.DateTimeFormat(void 0,{month:n?"long":"short",timeZone:t}).format(i),l=new Intl.DateTimeFormat(void 0,{day:"numeric",timeZone:t}).format(i);return n?`${new Intl.DateTimeFormat(void 0,{weekday:"long",timeZone:t}).format(i)}, ${o} ${l}`:`${o} ${l}`},d9=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],f9=(e,t)=>{const n=new Map;for(const i of e){const o=new Date(i.snapshotAt),l=qa(o.toISOString(),t,!0);if(!n.has(l)){const u=new Intl.DateTimeFormat("en-US",{weekday:"long",timeZone:t}).format(o);n.set(l,{dayIndex:d9.indexOf(u),snapshots:[]})}n.get(l).snapshots.push(i)}return Array.from(n.entries()).map(([i,{dayIndex:o,snapshots:l}])=>({label:i,dayIndex:o,snapshots:l}))},wo=(e,t)=>new Intl.DateTimeFormat(void 0,{hour:"numeric",minute:"numeric",timeZone:t}).format(new Date(e)),h9=w.div`
  border: 1px solid ${e=>e.theme.colors.status.free.text}40;
  border-left: 4px solid ${e=>e.theme.colors.status.free.text};
  border-radius: ${e=>e.theme.borderRadius};
  background-color: ${e=>e.theme.colors.status.free.bg};
  padding: 12px 14px;
`,p9=w.div`
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: ${e=>e.theme.colors.status.free.text};
  margin-bottom: 6px;
`,m9=w.div`
  font-size: 13px;
  color: ${e=>e.theme.colors.main};
  font-weight: 500;
`,g9=w.div`
  font-size: 12px;
  color: ${e=>e.theme.colors.secondary};
  margin-top: 2px;
`,y9=w.div`
  font-size: 11px;
  color: ${e=>e.theme.colors.secondary};
  opacity: 0.6;
  margin-top: 2px;
`,v9=({snapshot:e,timezone:t})=>{const n=qa(e.starts_at,t,!1),i=wo(e.starts_at,t),o=wo(new Date(e.snapshotAt).toISOString(),t),l=e.instructors[0]?.name??"Unknown instructor";return g.jsxs(h9,{children:[g.jsx(p9,{children:"● Would have triggered"}),g.jsxs(m9,{children:[n," ",i,e.name?` · ${e.name}`:""," · ",l]}),g.jsx(g9,{children:e.status==="free"?"Free":e.status==="waitlist"?`Waitlist · ${e.waitingCount} waiting`:"Full"}),g.jsxs(y9,{children:["detected at ",o]})]})},_9=w.div`
  border: 1px solid ${e=>e.theme.colors.status.waitlist.text}40;
  border-left: 4px solid ${e=>e.theme.colors.status.waitlist.text};
  border-radius: ${e=>e.theme.borderRadius};
  background-color: ${e=>e.theme.colors.status.waitlist.bg};
  padding: 12px 14px;
`,b9=w.div`
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: ${e=>e.theme.colors.status.waitlist.text};
  margin-bottom: 6px;
`,S9=w.div`
  font-size: 13px;
  color: ${e=>e.theme.colors.secondary};
`,x9=w.div`
  font-size: 11px;
  color: ${e=>e.theme.colors.secondary};
  opacity: 0.6;
  margin-top: 2px;
`,w9={instructor:"wrong instructor",time:"outside your time range",discipline:"wrong discipline",status:"class not bookable"},E9=({snapshot:e,reason:t,timezone:n})=>{const i=qa(e.starts_at,n,!1),o=wo(e.starts_at,n),l=wo(new Date(e.snapshotAt).toISOString(),n),u=e.instructors[0]?.name??"Unknown instructor";return g.jsxs(_9,{children:[g.jsxs(b9,{children:["◌ Near miss — ",w9[t]]}),g.jsxs(S9,{children:[i," ",o,e.name?` · ${e.name}`:""," · ",u]}),g.jsxs(x9,{children:["detected at ",l]})]})},C9=w.button`
  background: none;
  border: none;
  padding: 4px 0;
  font-family: inherit;
  font-size: 12px;
  color: ${e=>e.theme.colors.secondary};
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 4px;

  &:hover {
    color: ${e=>e.theme.colors.main};
  }
`,T9=w.ul`
  margin: 6px 0 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 4px;
`,R9=w.li`
  font-size: 12px;
  color: ${e=>e.theme.colors.secondary};
  padding: 4px 8px;
  background-color: ${e=>e.theme.colors.secondarySurface};
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  gap: 1px;
`,A9=w.span`
  font-size: 11px;
  opacity: 0.6;
`,I9=({snapshots:e,timezone:t})=>{const[n,i]=C.useState(!1),o=e.length;return g.jsxs("div",{children:[g.jsxs(C9,{type:"button",onClick:()=>i(l=>!l),children:[g.jsx("span",{children:n?"▾":"▸"}),o," class",o===1?"":"es"," skipped"]}),n&&g.jsx(T9,{children:e.map((l,u)=>{const f=qa(l.starts_at,t,!1),p=wo(l.starts_at,t),h=wo(new Date(l.snapshotAt).toISOString(),t);return g.jsxs(R9,{children:[g.jsxs("span",{children:[f," ",p,l.name?` · ${l.name}`:"",l.instructors[0]?` · ${l.instructors[0].name}`:""]}),g.jsxs(A9,{children:["detected at ",h]})]},u)})})]})},D9=w.section`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,k9=w.h3`
  position: sticky;
  top: calc(${rl}px + env(safe-area-inset-top, 0px));
  margin: 0;
  padding: 8px 0;
  font-size: 13px;
  font-weight: 600;
  color: ${e=>e.theme.colors.secondary};
  background-color: ${e=>e.theme.colors.mainSurface};
  border-bottom: 1px solid ${e=>e.theme.borderColor};
  z-index: 1;
  display: flex;
  align-items: baseline;
  gap: 8px;
`,N9=w.span`
  font-size: 11px;
  font-weight: 400;
  color: ${e=>e.theme.colors.secondary};
  opacity: 0.6;
`,O9=({label:e,dayIndex:t,snapshots:n,alert:i,timezone:o})=>{const l=!!i.timeRanges[t],u=[],f=[],p=[];for(const h of n){const y=II(h,i);y.type==="match"?u.push(h):y.type==="near-miss"?f.push({snapshot:h,reason:y.reason}):p.push(h)}return g.jsxs(D9,{children:[g.jsxs(k9,{children:[e,!l&&g.jsx(N9,{children:"not monitored"})]}),u.map((h,y)=>g.jsx(v9,{snapshot:h,timezone:o},y)),f.map(({snapshot:h,reason:y},_)=>g.jsx(E9,{snapshot:h,reason:y,timezone:o},_)),p.length>0&&g.jsx(I9,{snapshots:p,timezone:o})]})},M9=w.div`
  display: flex;
  gap: 16px;
  padding: 12px 0;
  border-bottom: 1px solid ${e=>e.theme.borderColor};
  flex-wrap: wrap;
`,BE=w.span`
  font-size: 13px;
  color: ${e=>e.theme.colors.secondary};
`,HE=w.strong`
  color: ${e=>e.$color??e.theme.colors.main};
`,L9=({matchCount:e,nearMissCount:t})=>{const n=Zv();return g.jsxs(M9,{children:[g.jsxs(BE,{children:[g.jsx(HE,{$color:n.colors.status.free.text,children:e})," ",e===1?"class":"classes"," would have triggered"]}),g.jsxs(BE,{children:[g.jsx(HE,{$color:n.colors.status.waitlist.text,children:t})," ","near ",t===1?"miss":"misses"]})]})},j9=w.div`
  display: flex;
  flex-direction: column;
  gap: 0;
  ${xr}
  border-radius: ${e=>e.theme.borderRadius};
  overflow: hidden;
  background-color: ${e=>e.theme.colors.mainSurface};
`,P9=w.div`
  padding: 20px 24px;
  border-bottom: 1px solid ${e=>e.theme.borderColor};

  ${Ce`
    padding: 16px;
  `}
`,$9=w.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
`,U9=w.button`
  flex-shrink: 0;
  padding: 6px 12px;
  border: 1px solid ${e=>e.theme.borderColor};
  border-radius: ${e=>e.theme.borderRadius};
  background: none;
  font-family: inherit;
  font-size: 12px;
  color: ${e=>e.$sent?e.theme.colors.status.free.text:e.theme.colors.secondary};
  cursor: ${e=>e.disabled?"default":"pointer"};
  transition: all 0.15s;
  white-space: nowrap;

  &:hover:not(:disabled) {
    border-color: ${e=>e.theme.colors.accent};
    color: ${e=>e.theme.colors.accent};
  }
`,z9=w.button`
  background: none;
  border: none;
  padding: 0;
  font-family: inherit;
  font-size: 13px;
  color: ${e=>e.theme.colors.accent};
  cursor: pointer;
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  gap: 4px;

  &:hover {
    text-decoration: underline;
  }
`,B9=w.h1`
  margin: 0 0 4px;
  font-size: 18px;
  font-weight: 600;
  color: ${e=>e.theme.colors.main};
`,H9=w.p`
  margin: 0;
  font-size: 13px;
  color: ${e=>e.theme.colors.secondary};
`,F9=w.div`
  padding: 16px 24px 24px;
  display: flex;
  flex-direction: column;
  gap: 24px;

  ${Ce`
    padding: 12px 16px 16px;
  `}
`,cf=w.p`
  margin: 0;
  font-size: 14px;
  color: ${e=>e.theme.colors.secondary};
  text-align: center;
  padding: 32px 0;
`,q9=()=>{const{alertId:e}=YM(),t=Cs(),n=C.useContext(mb),[i,o]=C.useState("idle"),l=C.useMemo(()=>n.state!=="fulfilled"?null:n.data.find(R=>R.id===e)??null,[n,e]),u=u9(l?.studioId??null),f=l?fn[l.studioId]?.timezone??"UTC":"UTC",p=C.useMemo(()=>!l||u.state!=="fulfilled"?[]:f9(u.data,f),[l,u,f]),{matchCount:h,nearMissCount:y}=C.useMemo(()=>{if(!l||u.state!=="fulfilled")return{matchCount:0,nearMissCount:0};let R=0,k=0;for(const M of u.data){const T=II(M,l);T.type==="match"?R++:T.type==="near-miss"&&k++}return{matchCount:R,nearMissCount:k}},[l,u]),_=n.state==="loading"||n.state==="idle"||u.state==="loading",v="Notification"in window&&"serviceWorker"in navigator,b=C.useCallback(async()=>{if(v){o("sending");try{if(Notification.permission!=="granted"&&await Notification.requestPermission()!=="granted"){o("idle");return}const R=await navigator.serviceWorker.ready,k=l?fn[l.studioId]:null,M="Spot opened up!",T=`${l?.name??"Test alert"} — ${k?.location??"Studio"} · test notification`;await R.showNotification(M,{body:T,icon:"/icons/icon-192x192.png",badge:"/icons/icon-96x96.png",data:{classUrl:"/p/7248695-peloton-studios-new-york/e/99586855-30-min-intervals-ride/"}}),o("sent"),setTimeout(()=>o("idle"),3e3)}catch{o("error"),setTimeout(()=>o("idle"),3e3)}}},[l,v]),x=l?.name??"Alert",D=i==="sending"?"Sending…":i==="sent"?"Sent!":i==="error"?"Error":"Send test notification";return g.jsxs(j9,{children:[g.jsxs(P9,{children:[g.jsx(z9,{type:"button",onClick:()=>t(-1),children:"← Alerts"}),g.jsxs($9,{children:[g.jsx("div",{children:g.jsxs(B9,{children:[x," — Past 7 Days"]})}),v&&g.jsx(U9,{type:"button",$sent:i==="sent",disabled:i==="sending",onClick:b,title:"Fire a test push notification to verify delivery and the notification URL",children:D})]}),g.jsx(H9,{children:l?`${fn[l.studioId]?.location??l.studioId}`:""})]}),g.jsxs(F9,{children:[_&&g.jsx(cf,{children:"Loading…"}),!_&&!l&&g.jsx(cf,{children:"Alert not found."}),!_&&l&&u.state==="fulfilled"&&g.jsxs(g.Fragment,{children:[g.jsx(L9,{matchCount:h,nearMissCount:y}),p.length===0&&g.jsx(cf,{children:"No class history yet. History builds up as the backend detects class changes."}),p.map(({label:R,dayIndex:k,snapshots:M})=>g.jsx(O9,{label:R,dayIndex:k,snapshots:M,alert:l,timezone:f},R))]}),!_&&u.state==="failed"&&g.jsx(cf,{children:"Failed to load class history."})]})]})},V9=async(e,t)=>{const n=an;if(!n)throw new Error("No Firebase database connection to use");const i=(await LU(Mn(n,Ti.alerts(e)),t)).key;if(!i)throw new Error("Missing ID from insertion operation");return{...t,id:i}},yD=async(e,t)=>{const n=an;if(!n)throw new Error("No Firebase database connection to use");const i={...t,name:t.name??null,watchedClassIds:t.watchedClassIds??null,disabled:t.disabled??null};await TI(Mn(n,Ti.alert(e,t.id)),i)},G9=w.div`
  display: flex;
  flex-direction: column;
`,W9=w.label`
  color: ${e=>e.theme.colors.main};
  margin-bottom: 4px;
`,Y9=w.input`
  ${xr}
  padding: 12px 8px;
  font-family: inherit;
  background-color: ${e=>e.theme.colors.mainSurface};
  color: ${e=>e.theme.colors.main};
`,Q9=w.span`
  margin-top: 4px;
  font-size: 12px;
  color: ${e=>e.theme.colors.secondary};
`,K9=({label:e,hint:t,placeholder:n,value:i,onChange:o})=>{const l=C.useId();return g.jsxs(G9,{children:[g.jsx(W9,{htmlFor:l,children:e}),g.jsx(Y9,{id:l,placeholder:n,value:i,"aria-describedby":t?`${l}-hint`:void 0,onChange:({target:u})=>o(u.value)}),t&&g.jsx(Q9,{id:`${l}-hint`,children:t})]})},X9=w.label`
  ${xr}
  ${Nu}
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px;
  cursor: pointer;
  user-select: none;
  transition:
    border-color 0.15s,
    background-color 0.15s;

  &:has(input:checked) {
    border-color: ${e=>e.theme.colors.accent};
    background-color: ${e=>e.theme.colors.accent}0a;
  }
`,Z9=w.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`,J9=w.span`
  font-weight: 500;
  color: ${e=>e.theme.colors.main};
`,eH=w.span`
  font-size: 12px;
  color: ${e=>e.theme.colors.secondary};
`,tH=w.input`
  accent-color: ${e=>e.theme.colors.accent};
`,_h=({name:e,value:t,checked:n,onChange:i,label:o,hint:l,icon:u})=>{const f=C.useId();return g.jsxs(X9,{htmlFor:f,children:[g.jsx(tH,{type:"radio",id:f,name:e,value:t,checked:n,onChange:i}),u,g.jsxs(Z9,{children:[g.jsx(J9,{children:o}),l&&g.jsx(eH,{children:l})]})]})},FE=w.fieldset`
  border: none;
  margin: 0;
  padding: 0;
`,qE=w.legend`
  font-weight: 600;
  font-size: 18px;
  color: ${e=>e.theme.colors.main};
  margin-bottom: 4px;
`,VE=w.p`
  color: ${e=>e.theme.colors.secondary};
  font-size: 14px;
  margin: 0 0 16px;
`,GE=w.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,WE=w.div`
  margin-top: 32px;

  ${Ce`
    margin-top: 24px;
  `}
`,nH=Object.entries(fn).map(([e,t])=>({id:e,label:t.location})),rH=[{status:"free",label:"Open spots only",hint:"Alert me when a class has available spots"},{status:"waitlist",label:"Open spots or waitlist",hint:"Alert me even if I'd join the waitlist"}],iH=({name:e,onNameChange:t,studioId:n,onStudioChange:i,maxStatus:o,onStatusChange:l})=>g.jsxs("div",{children:[g.jsx(K9,{label:"Alert name (optional)",hint:"Leave blank to auto-generate a name from your filters",placeholder:"e.g. Morning Cycling with Cody",value:e,onChange:t}),g.jsx(WE,{}),g.jsxs(FE,{children:[g.jsx(qE,{children:"Which studio?"}),g.jsx(VE,{children:"Pick the Peloton studio you want to monitor."}),g.jsx(GE,{children:nH.map(u=>g.jsx(_h,{name:"studio",value:u.id,checked:n===u.id,onChange:()=>i(u.id),label:u.label},u.id))})]}),g.jsx(WE,{}),g.jsxs(FE,{children:[g.jsx(qE,{children:"When should we alert you?"}),g.jsx(VE,{children:"Choose whether to include waitlisted classes."}),g.jsx(GE,{children:rH.map(u=>g.jsx(_h,{name:"status",value:u.status,checked:o===u.status,onChange:()=>l(u.status),label:u.label,hint:u.hint},u.status))})]})]}),sH="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='48'%20height='48'%20viewBox='0%200%2048%2048'%20fill='none'%20stroke='%231c1d20'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3ccircle%20cx='33.5'%20cy='15.5'%20r='3'%20/%3e%3cpath%20d='M31%206.5L24.5%2018q-1%205-3.5%209.5L13.5%2038.5'%20/%3e%3cpath%20d='M23.5%2028.5l7%2010'%20/%3e%3cpath%20d='M28.5%2021.5l5.5%203-.5%206'%20/%3e%3cpath%20d='M9%2036.5l-4.5%207h39l-4.5-7'%20/%3e%3c/svg%3e",YE={Cardio:"#d8ec43",Cycling:"#bbd4f4",Meditation:"#e6d4ff",Rowing:"#cbf293","Outdoor Run":"#a8e6cf","Outdoor Run/Walk":"#94f3d0",Running:"#fde987",Strength:"#ffc0d5",Stretching:"#b5f0f5","Studio Sessions":"#c5c8ff",Tread:"#fdbe9f",Walking:"#ffa8a9",Yoga:"#ceffdc"},oH={Stretching:sH},vD=.2,bh=e=>Math.round(e*(1-vD*2)),aH=e=>Math.round(e*vD),QE=w.div`
  width: ${e=>bh(e.size)}px;
  height: ${e=>bh(e.size)}px;
  border-radius: ${e=>e.size}px;
  background-color: ${e=>e.color};
  padding: ${e=>aH(e.size)}px;
  flex-shrink: 0;
`,lH=w.img`
  width: ${e=>bh(e.size)}px;
  height: ${e=>bh(e.size)}px;
  display: block;
`,Sh=({discipline:e,size:t=32})=>{const n=Zv(),i=C.useMemo(()=>{const l=Object.keys(YE),u=e.name.toLowerCase(),f=l.find(p=>p.toLowerCase()===u)??l.find(p=>{const h=p.toLowerCase();return h.includes(u)||u.includes(h)});if(f)return YE[f];{const p=`Received unsupported discipline ${e.name}`;return console.log(p),r_(p),n.colors.secondarySurface}},[e.name,n.colors.secondarySurface]),o=e.iconUrl||oH[e.name];return o?g.jsx(QE,{color:i,size:t,children:g.jsx(lH,{alt:e.name,src:o,size:t,color:i})}):g.jsx(QE,{role:"img","aria-label":e.name,color:i,size:t})},cH=w.img`
  width: ${e=>e.size}px;
  min-width: ${e=>e.size}px;
  height: ${e=>e.size}px;
  overflow: hidden;
  background-color: ${e=>e.theme.colors.secondarySurface};
  border-radius: 50%;
  color: ${e=>e.theme.colors.secondary};
`,gb=({instructor:e,size:t=32})=>g.jsx(cH,{src:e.imageUrl,alt:`Profile of ${e.name}`,size:t});var uH=class extends Error{issues;constructor(e){super(e[0].message),this.name="SchemaError",this.issues=e}},_D=(e=>(e.uninitialized="uninitialized",e.pending="pending",e.fulfilled="fulfilled",e.rejected="rejected",e))(_D||{});function KE(e){return{status:e,isUninitialized:e==="uninitialized",isLoading:e==="pending",isSuccess:e==="fulfilled",isError:e==="rejected"}}var XE=bs;function yb(e,t){if(e===t||!(XE(e)&&XE(t)||Array.isArray(e)&&Array.isArray(t)))return t;const n=Object.keys(t),i=Object.keys(e);let o=n.length===i.length;const l=Array.isArray(t)?[]:{};for(const u of n)l[u]=yb(e[u],t[u]),o&&(o=e[u]===l[u]);return o?e:l}function cy(e){let t=0;for(const n in e)t++;return t}var ZE=e=>[].concat(...e);function dH(e){return new RegExp("(^|:)//").test(e)}function fH(){return typeof document>"u"?!0:document.visibilityState!=="hidden"}function xh(e){return e!=null}function hH(){return typeof navigator>"u"||navigator.onLine===void 0?!0:navigator.onLine}var pH=e=>e.replace(/\/$/,""),mH=e=>e.replace(/^\//,"");function gH(e,t){if(!e)return t;if(!t)return e;if(dH(t))return t;const n=e.endsWith("/")||!t.startsWith("?")?"/":"";return e=pH(e),t=mH(t),`${e}${n}${t}`}function yH(e,t,n){return e.has(t)?e.get(t):e.set(t,n).get(t)}function xv(e,t,n){return e.has(t)?e.get(t):e.set(t,n(t)).get(t)}var wv=()=>new Map,JE=(...e)=>fetch(...e),vH=e=>e.status>=200&&e.status<=299,_H=e=>/ion\/(vnd\.api\+)?json/.test(e.get("content-type")||"");function eC(e){if(!bs(e))return e;const t={...e};for(const[n,i]of Object.entries(t))i===void 0&&delete t[n];return t}function bH({baseUrl:e,prepareHeaders:t=_=>_,fetchFn:n=JE,paramsSerializer:i,isJsonContentType:o=_H,jsonContentType:l="application/json",jsonReplacer:u,timeout:f,responseHandler:p,validateStatus:h,...y}={}){return typeof fetch>"u"&&n===JE&&console.warn("Warning: `fetch` is not available. Please supply a custom `fetchFn` property to use `fetchBaseQuery` on SSR environments."),async(v,b,x)=>{const{getState:D,extra:R,endpoint:k,forced:M,type:T}=b;let I,{url:N,headers:A=new Headers(y.headers),params:L=void 0,responseHandler:U=p??"json",validateStatus:H=h??vH,timeout:F=f,...z}=typeof v=="string"?{url:v}:v,G,V=b.signal;F&&(G=new AbortController,b.signal.addEventListener("abort",G.abort),V=G.signal);let te={...y,signal:V,...z};A=new Headers(eC(A)),te.headers=await t(A,{getState:D,arg:v,extra:R,endpoint:k,forced:M,type:T,extraOptions:x})||A;const ue=de=>typeof de=="object"&&(bs(de)||Array.isArray(de)||typeof de.toJSON=="function");if(!te.headers.has("content-type")&&ue(te.body)&&te.headers.set("content-type",l),ue(te.body)&&o(te.headers)&&(te.body=JSON.stringify(te.body,u)),L){const de=~N.indexOf("?")?"&":"?",me=i?i(L):new URLSearchParams(eC(L));N+=de+me}N=gH(e,N);const P=new Request(N,te);I={request:new Request(N,te)};let ne,ae=!1,O=G&&setTimeout(()=>{ae=!0,G.abort()},F);try{ne=await n(P)}catch(de){return{error:{status:ae?"TIMEOUT_ERROR":"FETCH_ERROR",error:String(de)},meta:I}}finally{O&&clearTimeout(O),G?.signal.removeEventListener("abort",G.abort)}const K=ne.clone();I.response=K;let le,ie="";try{let de;if(await Promise.all([_(ne,U).then(me=>le=me,me=>de=me),K.text().then(me=>ie=me,()=>{})]),de)throw de}catch(de){return{error:{status:"PARSING_ERROR",originalStatus:ne.status,data:ie,error:String(de)},meta:I}}return H(ne,le)?{data:le,meta:I}:{error:{status:ne.status,data:le},meta:I}};async function _(v,b){if(typeof b=="function")return b(v);if(b==="content-type"&&(b=o(v.headers)?"json":"text"),b==="json"){const x=await v.text();return x.length?JSON.parse(x):null}return v.text()}}var tC=class{constructor(e,t=void 0){this.value=e,this.meta=t}},vb=mr("__rtkq/focused"),bD=mr("__rtkq/unfocused"),_b=mr("__rtkq/online"),SD=mr("__rtkq/offline");function dp(e){return e.type==="query"}function SH(e){return e.type==="mutation"}function fp(e){return e.type==="infinitequery"}function wh(e){return dp(e)||fp(e)}function bb(e,t,n,i,o,l){return xH(e)?e(t,n,i,o).filter(xh).map(Ev).map(l):Array.isArray(e)?e.map(Ev).map(l):[]}function xH(e){return typeof e=="function"}function Ev(e){return typeof e=="string"?{type:e}:e}function wH(e,t){return e.catch(t)}var du=Symbol("forceQueryFn"),Cv=e=>typeof e[du]=="function";function EH({serializeQueryArgs:e,queryThunk:t,infiniteQueryThunk:n,mutationThunk:i,api:o,context:l,internalState:u}){const{runningQueries:f,runningMutations:p}=u,{unsubscribeQueryResult:h,removeMutationResult:y,updateSubscriptionOptions:_}=o.internalActions;return{buildInitiateQuery:k,buildInitiateInfiniteQuery:M,buildInitiateMutation:T,getRunningQueryThunk:v,getRunningMutationThunk:b,getRunningQueriesThunk:x,getRunningMutationsThunk:D};function v(I,N){return A=>{const L=l.endpointDefinitions[I],U=e({queryArgs:N,endpointDefinition:L,endpointName:I});return f.get(A)?.[U]}}function b(I,N){return A=>p.get(A)?.[N]}function x(){return I=>Object.values(f.get(I)||{}).filter(xh)}function D(){return I=>Object.values(p.get(I)||{}).filter(xh)}function R(I,N){const A=(L,{subscribe:U=!0,forceRefetch:H,subscriptionOptions:F,[du]:z,...G}={})=>(V,te)=>{const ue=e({queryArgs:L,endpointDefinition:N,endpointName:I});let P;const X={...G,type:"query",subscribe:U,forceRefetch:H,subscriptionOptions:F,endpointName:I,originalArgs:L,queryCacheKey:ue,[du]:z};if(dp(N))P=t(X);else{const{direction:Ae,initialPageParam:be}=G;P=n({...X,direction:Ae,initialPageParam:be})}const ne=o.endpoints[I].select(L),ae=V(P),O=ne(te()),{requestId:K,abort:le}=ae,ie=O.requestId!==K,de=f.get(V)?.[ue],me=()=>ne(te()),pe=Object.assign(z?ae.then(me):ie&&!de?Promise.resolve(O):Promise.all([de,ae]).then(me),{arg:L,requestId:K,subscriptionOptions:F,queryCacheKey:ue,abort:le,async unwrap(){const Ae=await pe;if(Ae.isError)throw Ae.error;return Ae.data},refetch:()=>V(A(L,{subscribe:!1,forceRefetch:!0})),unsubscribe(){U&&V(h({queryCacheKey:ue,requestId:K}))},updateSubscriptionOptions(Ae){pe.subscriptionOptions=Ae,V(_({endpointName:I,requestId:K,queryCacheKey:ue,options:Ae}))}});if(!de&&!ie&&!z){const Ae=yH(f,V,{});Ae[ue]=pe,pe.then(()=>{delete Ae[ue],cy(Ae)||f.delete(V)})}return pe};return A}function k(I,N){return R(I,N)}function M(I,N){return R(I,N)}function T(I){return(N,{track:A=!0,fixedCacheKey:L}={})=>(U,H)=>{const F=i({type:"mutation",endpointName:I,originalArgs:N,track:A,fixedCacheKey:L}),z=U(F),{requestId:G,abort:V,unwrap:te}=z,ue=wH(z.unwrap().then(ae=>({data:ae})),ae=>({error:ae})),P=()=>{U(y({requestId:G,fixedCacheKey:L}))},X=Object.assign(ue,{arg:z.arg,requestId:G,abort:V,unwrap:te,reset:P}),ne=p.get(U)||{};return p.set(U,ne),ne[G]=X,X.then(()=>{delete ne[G],cy(ne)||p.delete(U)}),L&&(ne[L]=X,X.then(()=>{ne[L]===X&&(delete ne[L],cy(ne)||p.delete(U))})),X}}}var xD=class extends uH{constructor(e,t,n,i){super(e),this.value=t,this.schemaName=n,this._bqMeta=i}},Js=(e,t)=>Array.isArray(e)?e.includes(t):!!e;async function eo(e,t,n,i){const o=await e["~standard"].validate(t);if(o.issues)throw new xD(o.issues,t,n,i);return o.value}function nC(e){return e}var mc=(e={})=>({...e,[Wh]:!0});function CH({reducerPath:e,baseQuery:t,context:{endpointDefinitions:n},serializeQueryArgs:i,api:o,assertTagType:l,selectors:u,onSchemaFailure:f,catchSchemaFailure:p,skipSchemaValidation:h}){const y=(z,G,V,te)=>(ue,P)=>{const X=n[z],ne=i({queryArgs:G,endpointDefinition:X,endpointName:z});if(ue(o.internalActions.queryResultPatched({queryCacheKey:ne,patches:V})),!te)return;const ae=o.endpoints[z].select(G)(P()),O=bb(X.providesTags,ae.data,void 0,G,{},l);ue(o.internalActions.updateProvidedBy([{queryCacheKey:ne,providedTags:O}]))};function _(z,G,V=0){const te=[G,...z];return V&&te.length>V?te.slice(0,-1):te}function v(z,G,V=0){const te=[...z,G];return V&&te.length>V?te.slice(1):te}const b=(z,G,V,te=!0)=>(ue,P)=>{const ne=o.endpoints[z].select(G)(P()),ae={patches:[],inversePatches:[],undo:()=>ue(o.util.patchQueryData(z,G,ae.inversePatches,te))};if(ne.status==="uninitialized")return ae;let O;if("data"in ne)if(br(ne.data)){const[K,le,ie]=aA(ne.data,V);ae.patches.push(...le),ae.inversePatches.push(...ie),O=K}else O=V(ne.data),ae.patches.push({op:"replace",path:[],value:O}),ae.inversePatches.push({op:"replace",path:[],value:ne.data});return ae.patches.length===0||ue(o.util.patchQueryData(z,G,ae.patches,te)),ae},x=(z,G,V)=>te=>te(o.endpoints[z].initiate(G,{subscribe:!1,forceRefetch:!0,[du]:()=>({data:V})})),D=(z,G)=>z.query&&z[G]?z[G]:nC,R=async(z,{signal:G,abort:V,rejectWithValue:te,fulfillWithValue:ue,dispatch:P,getState:X,extra:ne})=>{const ae=n[z.endpointName],{metaSchema:O,skipSchemaValidation:K=h}=ae;try{let le=nC;const ie={signal:G,abort:V,dispatch:P,getState:X,extra:ne,endpoint:z.endpointName,type:z.type,forced:z.type==="query"?k(z,X()):void 0,queryCacheKey:z.type==="query"?z.queryCacheKey:void 0},de=z.type==="query"?z[du]:void 0;let me;const pe=async(be,De,$e,vt)=>{if(De==null&&be.pages.length)return Promise.resolve({data:be});const mt={queryArg:z.originalArgs,pageParam:De},Ln=await Ae(mt),wt=vt?_:v;return{data:{pages:wt(be.pages,Ln.data,$e),pageParams:wt(be.pageParams,De,$e)},meta:Ln.meta}};async function Ae(be){let De;const{extraOptions:$e,argSchema:vt,rawResponseSchema:mt,responseSchema:Ln}=ae;if(vt&&!Js(K,"arg")&&(be=await eo(vt,be,"argSchema",{})),de?De=de():ae.query?(le=D(ae,"transformResponse"),De=await t(ae.query(be),ie,$e)):De=await ae.queryFn(be,ie,$e,Ur=>t(Ur,ie,$e)),typeof process<"u",De.error)throw new tC(De.error,De.meta);let{data:wt}=De;mt&&!Js(K,"rawResponse")&&(wt=await eo(mt,De.data,"rawResponseSchema",De.meta));let jn=await le(wt,De.meta,be);return Ln&&!Js(K,"response")&&(jn=await eo(Ln,jn,"responseSchema",De.meta)),{...De,data:jn}}if(z.type==="query"&&"infiniteQueryOptions"in ae){const{infiniteQueryOptions:be}=ae,{maxPages:De=1/0}=be;let $e;const vt={pages:[],pageParams:[]},mt=u.selectQueryEntry(X(),z.queryCacheKey)?.data,wt=k(z,X())&&!z.direction||!mt?vt:mt;if("direction"in z&&z.direction&&wt.pages.length){const jn=z.direction==="backward",Yt=(jn?wD:Tv)(be,wt,z.originalArgs);$e=await pe(wt,Yt,De,jn)}else{const{initialPageParam:jn=be.initialPageParam}=z,Ur=mt?.pageParams??[],Yt=Ur[0]??jn,sl=Ur.length;$e=await pe(wt,Yt,De),de&&($e={data:$e.data.pages[0]});for(let Ds=1;Ds<sl;Ds++){const Io=Tv(be,$e.data,z.originalArgs);$e=await pe($e.data,Io,De)}}me=$e}else me=await Ae(z.originalArgs);return O&&!Js(K,"meta")&&me.meta&&(me.meta=await eo(O,me.meta,"metaSchema",me.meta)),ue(me.data,mc({fulfilledTimeStamp:Date.now(),baseQueryMeta:me.meta}))}catch(le){let ie=le;if(ie instanceof tC){let de=D(ae,"transformErrorResponse");const{rawErrorResponseSchema:me,errorResponseSchema:pe}=ae;let{value:Ae,meta:be}=ie;try{me&&!Js(K,"rawErrorResponse")&&(Ae=await eo(me,Ae,"rawErrorResponseSchema",be)),O&&!Js(K,"meta")&&(be=await eo(O,be,"metaSchema",be));let De=await de(Ae,be,z.originalArgs);return pe&&!Js(K,"errorResponse")&&(De=await eo(pe,De,"errorResponseSchema",be)),te(De,mc({baseQueryMeta:be}))}catch(De){ie=De}}try{if(ie instanceof xD){const de={endpoint:z.endpointName,arg:z.originalArgs,type:z.type,queryCacheKey:z.type==="query"?z.queryCacheKey:void 0};ae.onSchemaFailure?.(ie,de),f?.(ie,de);const{catchSchemaFailure:me=p}=ae;if(me)return te(me(ie,de),mc({baseQueryMeta:ie._bqMeta}))}}catch(de){ie=de}throw console.error(ie),ie}};function k(z,G){const V=u.selectQueryEntry(G,z.queryCacheKey),te=u.selectConfig(G).refetchOnMountOrArgChange,ue=V?.fulfilledTimeStamp,P=z.forceRefetch??(z.subscribe&&te);return P?P===!0||(Number(new Date)-Number(ue))/1e3>=P:!1}const M=()=>$w(`${e}/executeQuery`,R,{getPendingMeta({arg:G}){const V=n[G.endpointName];return mc({startedTimeStamp:Date.now(),...fp(V)?{direction:G.direction}:{}})},condition(G,{getState:V}){const te=V(),ue=u.selectQueryEntry(te,G.queryCacheKey),P=ue?.fulfilledTimeStamp,X=G.originalArgs,ne=ue?.originalArgs,ae=n[G.endpointName],O=G.direction;return Cv(G)?!0:ue?.status==="pending"?!1:k(G,te)||dp(ae)&&ae?.forceRefetch?.({currentArg:X,previousArg:ne,endpointState:ue,state:te})?!0:!(P&&!O)},dispatchConditionRejection:!0}),T=M(),I=M(),N=$w(`${e}/executeMutation`,R,{getPendingMeta(){return mc({startedTimeStamp:Date.now()})}}),A=z=>"force"in z,L=z=>"ifOlderThan"in z,U=(z,G,V)=>(te,ue)=>{const P=A(V)&&V.force,X=L(V)&&V.ifOlderThan,ne=(O=!0)=>{const K={forceRefetch:O,isPrefetch:!0};return o.endpoints[z].initiate(G,K)},ae=o.endpoints[z].select(G)(ue());if(P)te(ne());else if(X){const O=ae?.fulfilledTimeStamp;if(!O){te(ne());return}(Number(new Date)-Number(new Date(O)))/1e3>=X&&te(ne())}else te(ne(!1))};function H(z){return G=>G?.meta?.arg?.endpointName===z}function F(z,G){return{matchPending:Nc(b_(z),H(G)),matchFulfilled:Nc(Ss(z),H(G)),matchRejected:Nc($a(z),H(G))}}return{queryThunk:T,mutationThunk:N,infiniteQueryThunk:I,prefetch:U,updateQueryData:b,upsertQueryData:x,patchQueryData:y,buildMatchThunkActions:F}}function Tv(e,{pages:t,pageParams:n},i){const o=t.length-1;return e.getNextPageParam(t[o],t,n[o],n,i)}function wD(e,{pages:t,pageParams:n},i){return e.getPreviousPageParam?.(t[0],t,n[0],n,i)}function ED(e,t,n,i){return bb(n[e.meta.arg.endpointName][t],Ss(e)?e.payload:void 0,Qh(e)?e.payload:void 0,e.meta.arg.originalArgs,"baseQueryMeta"in e.meta?e.meta.baseQueryMeta:void 0,i)}function uf(e,t,n){const i=e[t];i&&n(i)}function fu(e){return("arg"in e?e.arg.fixedCacheKey:e.fixedCacheKey)??e.requestId}function rC(e,t,n){const i=e[fu(t)];i&&n(i)}var df={};function TH({reducerPath:e,queryThunk:t,mutationThunk:n,serializeQueryArgs:i,context:{endpointDefinitions:o,apiUid:l,extractRehydrationInfo:u,hasRehydrationInfo:f},assertTagType:p,config:h}){const y=mr(`${e}/resetApiState`);function _(H,F,z,G){H[F.queryCacheKey]??={status:"uninitialized",endpointName:F.endpointName},uf(H,F.queryCacheKey,V=>{V.status="pending",V.requestId=z&&V.requestId?V.requestId:G.requestId,F.originalArgs!==void 0&&(V.originalArgs=F.originalArgs),V.startedTimeStamp=G.startedTimeStamp;const te=o[G.arg.endpointName];fp(te)&&"direction"in F&&(V.direction=F.direction)})}function v(H,F,z,G){uf(H,F.arg.queryCacheKey,V=>{if(V.requestId!==F.requestId&&!G)return;const{merge:te}=o[F.arg.endpointName];if(V.status="fulfilled",te)if(V.data!==void 0){const{fulfilledTimeStamp:ue,arg:P,baseQueryMeta:X,requestId:ne}=F;let ae=yu(V.data,O=>te(O,z,{arg:P.originalArgs,baseQueryMeta:X,fulfilledTimeStamp:ue,requestId:ne}));V.data=ae}else V.data=z;else V.data=o[F.arg.endpointName].structuralSharing??!0?yb(jr(V.data)?F$(V.data):V.data,z):z;delete V.error,V.fulfilledTimeStamp=F.fulfilledTimeStamp})}const b=Kn({name:`${e}/queries`,initialState:df,reducers:{removeQueryResult:{reducer(H,{payload:{queryCacheKey:F}}){delete H[F]},prepare:oc()},cacheEntriesUpserted:{reducer(H,F){for(const z of F.payload){const{queryDescription:G,value:V}=z;_(H,G,!0,{arg:G,requestId:F.meta.requestId,startedTimeStamp:F.meta.timestamp}),v(H,{arg:G,requestId:F.meta.requestId,fulfilledTimeStamp:F.meta.timestamp,baseQueryMeta:{}},V,!0)}},prepare:H=>({payload:H.map(G=>{const{endpointName:V,arg:te,value:ue}=G,P=o[V];return{queryDescription:{type:"query",endpointName:V,originalArgs:G.arg,queryCacheKey:i({queryArgs:te,endpointDefinition:P,endpointName:V})},value:ue}}),meta:{[Wh]:!0,requestId:S_(),timestamp:Date.now()}})},queryResultPatched:{reducer(H,{payload:{queryCacheKey:F,patches:z}}){uf(H,F,G=>{G.data=kw(G.data,z.concat())})},prepare:oc()}},extraReducers(H){H.addCase(t.pending,(F,{meta:z,meta:{arg:G}})=>{const V=Cv(G);_(F,G,V,z)}).addCase(t.fulfilled,(F,{meta:z,payload:G})=>{const V=Cv(z.arg);v(F,z,G,V)}).addCase(t.rejected,(F,{meta:{condition:z,arg:G,requestId:V},error:te,payload:ue})=>{uf(F,G.queryCacheKey,P=>{if(!z){if(P.requestId!==V)return;P.status="rejected",P.error=ue??te}})}).addMatcher(f,(F,z)=>{const{queries:G}=u(z);for(const[V,te]of Object.entries(G))(te?.status==="fulfilled"||te?.status==="rejected")&&(F[V]=te)})}}),x=Kn({name:`${e}/mutations`,initialState:df,reducers:{removeMutationResult:{reducer(H,{payload:F}){const z=fu(F);z in H&&delete H[z]},prepare:oc()}},extraReducers(H){H.addCase(n.pending,(F,{meta:z,meta:{requestId:G,arg:V,startedTimeStamp:te}})=>{V.track&&(F[fu(z)]={requestId:G,status:"pending",endpointName:V.endpointName,startedTimeStamp:te})}).addCase(n.fulfilled,(F,{payload:z,meta:G})=>{G.arg.track&&rC(F,G,V=>{V.requestId===G.requestId&&(V.status="fulfilled",V.data=z,V.fulfilledTimeStamp=G.fulfilledTimeStamp)})}).addCase(n.rejected,(F,{payload:z,error:G,meta:V})=>{V.arg.track&&rC(F,V,te=>{te.requestId===V.requestId&&(te.status="rejected",te.error=z??G)})}).addMatcher(f,(F,z)=>{const{mutations:G}=u(z);for(const[V,te]of Object.entries(G))(te?.status==="fulfilled"||te?.status==="rejected")&&V!==te?.requestId&&(F[V]=te)})}}),D={tags:{},keys:{}},R=Kn({name:`${e}/invalidation`,initialState:D,reducers:{updateProvidedBy:{reducer(H,F){for(const{queryCacheKey:z,providedTags:G}of F.payload){k(H,z);for(const{type:V,id:te}of G){const ue=(H.tags[V]??={})[te||"__internal_without_id"]??=[];ue.includes(z)||ue.push(z)}H.keys[z]=G}},prepare:oc()}},extraReducers(H){H.addCase(b.actions.removeQueryResult,(F,{payload:{queryCacheKey:z}})=>{k(F,z)}).addMatcher(f,(F,z)=>{const{provided:G}=u(z);for(const[V,te]of Object.entries(G.tags??{}))for(const[ue,P]of Object.entries(te)){const X=(F.tags[V]??={})[ue||"__internal_without_id"]??=[];for(const ne of P)X.includes(ne)||X.push(ne),F.keys[ne]=G.keys[ne]}}).addMatcher(_i(Ss(t),Qh(t)),(F,z)=>{M(F,[z])}).addMatcher(b.actions.cacheEntriesUpserted.match,(F,z)=>{const G=z.payload.map(({queryDescription:V,value:te})=>({type:"UNKNOWN",payload:te,meta:{requestStatus:"fulfilled",requestId:"UNKNOWN",arg:V}}));M(F,G)})}});function k(H,F){const z=H.keys[F]??[];for(const G of z){const V=G.type,te=G.id??"__internal_without_id",ue=H.tags[V]?.[te];ue&&(H.tags[V][te]=ue.filter(P=>P!==F))}delete H.keys[F]}function M(H,F){const z=F.map(G=>{const V=ED(G,"providesTags",o,p),{queryCacheKey:te}=G.meta.arg;return{queryCacheKey:te,providedTags:V}});R.caseReducers.updateProvidedBy(H,R.actions.updateProvidedBy(z))}const T=Kn({name:`${e}/subscriptions`,initialState:df,reducers:{updateSubscriptionOptions(H,F){},unsubscribeQueryResult(H,F){},internal_getRTKQSubscriptions(){}}}),I=Kn({name:`${e}/internalSubscriptions`,initialState:df,reducers:{subscriptionsUpdated:{reducer(H,F){return kw(H,F.payload)},prepare:oc()}}}),N=Kn({name:`${e}/config`,initialState:{online:hH(),focused:fH(),middlewareRegistered:!1,...h},reducers:{middlewareRegistered(H,{payload:F}){H.middlewareRegistered=H.middlewareRegistered==="conflict"||l!==F?"conflict":!0}},extraReducers:H=>{H.addCase(_b,F=>{F.online=!0}).addCase(SD,F=>{F.online=!1}).addCase(vb,F=>{F.focused=!0}).addCase(bD,F=>{F.focused=!1}).addMatcher(f,F=>({...F}))}}),A=eA({queries:b.reducer,mutations:x.reducer,provided:R.reducer,subscriptions:I.reducer,config:N.reducer}),L=(H,F)=>A(y.match(F)?void 0:H,F),U={...N.actions,...b.actions,...T.actions,...I.actions,...x.actions,...R.actions,resetApiState:y};return{reducer:L,actions:U}}var cr=Symbol.for("RTKQ/skipToken"),CD={status:"uninitialized"},iC=yu(CD,()=>{}),sC=yu(CD,()=>{});function RH({serializeQueryArgs:e,reducerPath:t,createSelector:n}){const i=T=>iC,o=T=>sC;return{buildQuerySelector:v,buildInfiniteQuerySelector:b,buildMutationSelector:x,selectInvalidatedBy:D,selectCachedArgsForQuery:R,selectApiState:u,selectQueries:f,selectMutations:h,selectQueryEntry:p,selectConfig:y};function l(T){return{...T,...KE(T.status)}}function u(T){return T[t]}function f(T){return u(T)?.queries}function p(T,I){return f(T)?.[I]}function h(T){return u(T)?.mutations}function y(T){return u(T)?.config}function _(T,I,N){return A=>{if(A===cr)return n(i,N);const L=e({queryArgs:A,endpointDefinition:I,endpointName:T});return n(H=>p(H,L)??iC,N)}}function v(T,I){return _(T,I,l)}function b(T,I){const{infiniteQueryOptions:N}=I;function A(L){const U={...L,...KE(L.status)},{isLoading:H,isError:F,direction:z}=U,G=z==="forward",V=z==="backward";return{...U,hasNextPage:k(N,U.data,U.originalArgs),hasPreviousPage:M(N,U.data,U.originalArgs),isFetchingNextPage:H&&G,isFetchingPreviousPage:H&&V,isFetchNextPageError:F&&G,isFetchPreviousPageError:F&&V}}return _(T,I,A)}function x(){return T=>{let I;return typeof T=="object"?I=fu(T)??cr:I=T,n(I===cr?o:L=>u(L)?.mutations?.[I]??sC,l)}}function D(T,I){const N=T[t],A=new Set;for(const L of I.filter(xh).map(Ev)){const U=N.provided.tags[L.type];if(!U)continue;let H=(L.id!==void 0?U[L.id]:ZE(Object.values(U)))??[];for(const F of H)A.add(F)}return ZE(Array.from(A.values()).map(L=>{const U=N.queries[L];return U?[{queryCacheKey:L,endpointName:U.endpointName,originalArgs:U.originalArgs}]:[]}))}function R(T,I){return Object.values(f(T)).filter(N=>N?.endpointName===I&&N.status!=="uninitialized").map(N=>N.originalArgs)}function k(T,I,N){return I?Tv(T,I,N)!=null:!1}function M(T,I,N){return!I||!T.getPreviousPageParam?!1:wD(T,I,N)!=null}}var oC=WeakMap?new WeakMap:void 0,aC=({endpointName:e,queryArgs:t})=>{let n="";const i=oC?.get(t);if(typeof i=="string")n=i;else{const o=JSON.stringify(t,(l,u)=>(u=typeof u=="bigint"?{$bigint:u.toString()}:u,u=bs(u)?Object.keys(u).sort().reduce((f,p)=>(f[p]=u[p],f),{}):u,u));bs(t)&&oC?.set(t,o),n=o}return`${e}(${n})`};function TD(...e){return function(n){const i=Zf(h=>n.extractRehydrationInfo?.(h,{reducerPath:n.reducerPath??"api"})),o={reducerPath:"api",keepUnusedDataFor:60,refetchOnMountOrArgChange:!1,refetchOnFocus:!1,refetchOnReconnect:!1,invalidationBehavior:"delayed",...n,extractRehydrationInfo:i,serializeQueryArgs(h){let y=aC;if("serializeQueryArgs"in h.endpointDefinition){const _=h.endpointDefinition.serializeQueryArgs;y=v=>{const b=_(v);return typeof b=="string"?b:aC({...v,queryArgs:b})}}else n.serializeQueryArgs&&(y=n.serializeQueryArgs);return y(h)},tagTypes:[...n.tagTypes||[]]},l={endpointDefinitions:{},batch(h){h()},apiUid:S_(),extractRehydrationInfo:i,hasRehydrationInfo:Zf(h=>i(h)!=null)},u={injectEndpoints:p,enhanceEndpoints({addTagTypes:h,endpoints:y}){if(h)for(const _ of h)o.tagTypes.includes(_)||o.tagTypes.push(_);if(y)for(const[_,v]of Object.entries(y))typeof v=="function"?v(l.endpointDefinitions[_]):Object.assign(l.endpointDefinitions[_]||{},v);return u}},f=e.map(h=>h.init(u,o,l));function p(h){const y=h.endpoints({query:_=>({..._,type:"query"}),mutation:_=>({..._,type:"mutation"}),infiniteQuery:_=>({..._,type:"infinitequery"})});for(const[_,v]of Object.entries(y)){if(h.overrideExisting!==!0&&_ in l.endpointDefinitions){if(h.overrideExisting==="throw")throw new Error(gr(39));continue}l.endpointDefinitions[_]=v;for(const b of f)b.injectEndpoint(_,v)}return u}return u.injectEndpoints({endpoints:n.endpoints})}}function oi(e,...t){return Object.assign(e,...t)}var AH=({api:e,queryThunk:t,internalState:n,mwApi:i})=>{const o=`${e.reducerPath}/subscriptions`;let l=null,u=null;const{updateSubscriptionOptions:f,unsubscribeQueryResult:p}=e.internalActions,h=(D,R)=>{if(f.match(R)){const{queryCacheKey:M,requestId:T,options:I}=R.payload,N=D.get(M);return N?.has(T)&&N.set(T,I),!0}if(p.match(R)){const{queryCacheKey:M,requestId:T}=R.payload,I=D.get(M);return I&&I.delete(T),!0}if(e.internalActions.removeQueryResult.match(R))return D.delete(R.payload.queryCacheKey),!0;if(t.pending.match(R)){const{meta:{arg:M,requestId:T}}=R,I=xv(D,M.queryCacheKey,wv);return M.subscribe&&I.set(T,M.subscriptionOptions??I.get(T)??{}),!0}let k=!1;if(t.rejected.match(R)){const{meta:{condition:M,arg:T,requestId:I}}=R;if(M&&T.subscribe){const N=xv(D,T.queryCacheKey,wv);N.set(I,T.subscriptionOptions??N.get(I)??{}),k=!0}}return k},y=()=>n.currentSubscriptions,b={getSubscriptions:y,getSubscriptionCount:D=>y().get(D)?.size??0,isRequestSubscribed:(D,R)=>!!y()?.get(D)?.get(R)};function x(D){return JSON.parse(JSON.stringify(Object.fromEntries([...D].map(([R,k])=>[R,Object.fromEntries(k)]))))}return(D,R)=>{if(l||(l=x(n.currentSubscriptions)),e.util.resetApiState.match(D))return l={},n.currentSubscriptions.clear(),u=null,[!0,!1];if(e.internalActions.internal_getRTKQSubscriptions.match(D))return[!1,b];const k=h(n.currentSubscriptions,D);let M=!0;if(k){u||(u=setTimeout(()=>{const N=x(n.currentSubscriptions),[,A]=aA(l,()=>N);R.next(e.internalActions.subscriptionsUpdated(A)),l=N,u=null},500));const T=typeof D.type=="string"&&!!D.type.startsWith(o),I=t.rejected.match(D)&&D.meta.condition&&!!D.meta.arg.subscribe;M=!T&&!I}return[M,!1]}},IH=2147483647/1e3-1,DH=({reducerPath:e,api:t,queryThunk:n,context:i,internalState:o,selectors:{selectQueryEntry:l,selectConfig:u},getRunningQueryThunk:f,mwApi:p})=>{const{removeQueryResult:h,unsubscribeQueryResult:y,cacheEntriesUpserted:_}=t.internalActions,v=o.runningQueries.get(p.dispatch),b=_i(y.match,n.fulfilled,n.rejected,_.match);function x(T){const I=o.currentSubscriptions.get(T);if(!I)return!1;const N=I.size>0,A=v?.[T]!==void 0;return N||A}const D={},R=(T,I,N)=>{const A=I.getState(),L=u(A);if(b(T)){let U;if(_.match(T))U=T.payload.map(H=>H.queryDescription.queryCacheKey);else{const{queryCacheKey:H}=y.match(T)?T.payload:T.meta.arg;U=[H]}k(U,I,L)}if(t.util.resetApiState.match(T))for(const[U,H]of Object.entries(D))H&&clearTimeout(H),delete D[U];if(i.hasRehydrationInfo(T)){const{queries:U}=i.extractRehydrationInfo(T);k(Object.keys(U),I,L)}};function k(T,I,N){const A=I.getState();for(const L of T){const U=l(A,L);U?.endpointName&&M(L,U.endpointName,I,N)}}function M(T,I,N,A){const U=i.endpointDefinitions[I]?.keepUnusedDataFor??A.keepUnusedDataFor;if(U===1/0)return;const H=Math.max(0,Math.min(U,IH));if(!x(T)){const F=D[T];F&&clearTimeout(F),D[T]=setTimeout(()=>{if(!x(T)){const z=l(N.getState(),T);z?.endpointName&&N.dispatch(f(z.endpointName,z.originalArgs))?.abort(),N.dispatch(h({queryCacheKey:T}))}delete D[T]},H*1e3)}}return R},lC=new Error("Promise never resolved before cacheEntryRemoved."),kH=({api:e,reducerPath:t,context:n,queryThunk:i,mutationThunk:o,internalState:l,selectors:{selectQueryEntry:u,selectApiState:f}})=>{const p=nv(i),h=nv(o),y=Ss(i,o),_={};function v(k,M,T){const I=_[k];I?.valueResolved&&(I.valueResolved({data:M,meta:T}),delete I.valueResolved)}function b(k){const M=_[k];M&&(delete _[k],M.cacheEntryRemoved())}const x=(k,M,T)=>{const I=D(k);function N(A,L,U,H){const F=u(T,L),z=u(M.getState(),L);!F&&z&&R(A,H,L,M,U)}if(i.pending.match(k))N(k.meta.arg.endpointName,I,k.meta.requestId,k.meta.arg.originalArgs);else if(e.internalActions.cacheEntriesUpserted.match(k))for(const{queryDescription:A,value:L}of k.payload){const{endpointName:U,originalArgs:H,queryCacheKey:F}=A;N(U,F,k.meta.requestId,H),v(F,L,{})}else if(o.pending.match(k))M.getState()[t].mutations[I]&&R(k.meta.arg.endpointName,k.meta.arg.originalArgs,I,M,k.meta.requestId);else if(y(k))v(I,k.payload,k.meta.baseQueryMeta);else if(e.internalActions.removeQueryResult.match(k)||e.internalActions.removeMutationResult.match(k))b(I);else if(e.util.resetApiState.match(k))for(const A of Object.keys(_))b(A)};function D(k){return p(k)?k.meta.arg.queryCacheKey:h(k)?k.meta.arg.fixedCacheKey??k.meta.requestId:e.internalActions.removeQueryResult.match(k)?k.payload.queryCacheKey:e.internalActions.removeMutationResult.match(k)?fu(k.payload):""}function R(k,M,T,I,N){const A=n.endpointDefinitions[k],L=A?.onCacheEntryAdded;if(!L)return;const U={},H=new Promise(ue=>{U.cacheEntryRemoved=ue}),F=Promise.race([new Promise(ue=>{U.valueResolved=ue}),H.then(()=>{throw lC})]);F.catch(()=>{}),_[T]=U;const z=e.endpoints[k].select(wh(A)?M:T),G=I.dispatch((ue,P,X)=>X),V={...I,getCacheEntry:()=>z(I.getState()),requestId:N,extra:G,updateCachedData:wh(A)?ue=>I.dispatch(e.util.updateQueryData(k,M,ue)):void 0,cacheDataLoaded:F,cacheEntryRemoved:H},te=L(M,V);Promise.resolve(te).catch(ue=>{if(ue!==lC)throw ue})}return x},NH=({api:e,context:{apiUid:t},reducerPath:n})=>(i,o)=>{e.util.resetApiState.match(i)&&o.dispatch(e.internalActions.middlewareRegistered(t))},OH=({reducerPath:e,context:t,context:{endpointDefinitions:n},mutationThunk:i,queryThunk:o,api:l,assertTagType:u,refetchQuery:f,internalState:p})=>{const{removeQueryResult:h}=l.internalActions,y=_i(Ss(i),Qh(i)),_=_i(Ss(i,o),$a(i,o));let v=[];const b=(R,k)=>{y(R)?D(ED(R,"invalidatesTags",n,u),k):_(R)?D([],k):l.util.invalidateTags.match(R)&&D(bb(R.payload,void 0,void 0,void 0,void 0,u),k)};function x(R){const{queries:k,mutations:M}=R;for(const T of[k,M])for(const I in T)if(T[I]?.status==="pending")return!0;return!1}function D(R,k){const M=k.getState(),T=M[e];if(v.push(...R),T.config.invalidationBehavior==="delayed"&&x(T))return;const I=v;if(v=[],I.length===0)return;const N=l.util.selectInvalidatedBy(M,I);t.batch(()=>{const A=Array.from(N.values());for(const{queryCacheKey:L}of A){const U=T.queries[L],H=xv(p.currentSubscriptions,L,wv);U&&(H.size===0?k.dispatch(h({queryCacheKey:L})):U.status!=="uninitialized"&&k.dispatch(f(U)))}})}return b},MH=({reducerPath:e,queryThunk:t,api:n,refetchQuery:i,internalState:o})=>{const{currentPolls:l,currentSubscriptions:u}=o,f=new Set;let p=null;const h=(R,k)=>{(n.internalActions.updateSubscriptionOptions.match(R)||n.internalActions.unsubscribeQueryResult.match(R))&&y(R.payload.queryCacheKey,k),(t.pending.match(R)||t.rejected.match(R)&&R.meta.condition)&&y(R.meta.arg.queryCacheKey,k),(t.fulfilled.match(R)||t.rejected.match(R)&&!R.meta.condition)&&_(R.meta.arg,k),n.util.resetApiState.match(R)&&(x(),p&&(clearTimeout(p),p=null),f.clear())};function y(R,k){f.add(R),p||(p=setTimeout(()=>{for(const M of f)v({queryCacheKey:M},k);f.clear(),p=null},0))}function _({queryCacheKey:R},k){const M=k.getState()[e],T=M.queries[R],I=u.get(R);if(!T||T.status==="uninitialized")return;const{lowestPollingInterval:N,skipPollingIfUnfocused:A}=D(I);if(!Number.isFinite(N))return;const L=l.get(R);L?.timeout&&(clearTimeout(L.timeout),L.timeout=void 0);const U=Date.now()+N;l.set(R,{nextPollTimestamp:U,pollingInterval:N,timeout:setTimeout(()=>{(M.config.focused||!A)&&k.dispatch(i(T)),_({queryCacheKey:R},k)},N)})}function v({queryCacheKey:R},k){const T=k.getState()[e].queries[R],I=u.get(R);if(!T||T.status==="uninitialized")return;const{lowestPollingInterval:N}=D(I);if(!Number.isFinite(N)){b(R);return}const A=l.get(R),L=Date.now()+N;(!A||L<A.nextPollTimestamp)&&_({queryCacheKey:R},k)}function b(R){const k=l.get(R);k?.timeout&&clearTimeout(k.timeout),l.delete(R)}function x(){for(const R of l.keys())b(R)}function D(R=new Map){let k=!1,M=Number.POSITIVE_INFINITY;for(const T of R.values())T.pollingInterval&&(M=Math.min(T.pollingInterval,M),k=T.skipPollingIfUnfocused||k);return{lowestPollingInterval:M,skipPollingIfUnfocused:k}}return h},LH=({api:e,context:t,queryThunk:n,mutationThunk:i})=>{const o=b_(n,i),l=$a(n,i),u=Ss(n,i),f={};return(h,y)=>{if(o(h)){const{requestId:_,arg:{endpointName:v,originalArgs:b}}=h.meta,x=t.endpointDefinitions[v],D=x?.onQueryStarted;if(D){const R={},k=new Promise((N,A)=>{R.resolve=N,R.reject=A});k.catch(()=>{}),f[_]=R;const M=e.endpoints[v].select(wh(x)?b:_),T=y.dispatch((N,A,L)=>L),I={...y,getCacheEntry:()=>M(y.getState()),requestId:_,extra:T,updateCachedData:wh(x)?N=>y.dispatch(e.util.updateQueryData(v,b,N)):void 0,queryFulfilled:k};D(b,I)}}else if(u(h)){const{requestId:_,baseQueryMeta:v}=h.meta;f[_]?.resolve({data:h.payload,meta:v}),delete f[_]}else if(l(h)){const{requestId:_,rejectedWithValue:v,baseQueryMeta:b}=h.meta;f[_]?.reject({error:h.payload??h.error,isUnhandledError:!v,meta:b}),delete f[_]}}},jH=({reducerPath:e,context:t,api:n,refetchQuery:i,internalState:o})=>{const{removeQueryResult:l}=n.internalActions,u=(p,h)=>{vb.match(p)&&f(h,"refetchOnFocus"),_b.match(p)&&f(h,"refetchOnReconnect")};function f(p,h){const y=p.getState()[e],_=y.queries,v=o.currentSubscriptions;t.batch(()=>{for(const b of v.keys()){const x=_[b],D=v.get(b);if(!D||!x)continue;const R=[...D.values()];(R.some(M=>M[h]===!0)||R.every(M=>M[h]===void 0)&&y.config[h])&&(D.size===0?p.dispatch(l({queryCacheKey:b})):x.status!=="uninitialized"&&p.dispatch(i(x)))}})}return u};function PH(e){const{reducerPath:t,queryThunk:n,api:i,context:o,internalState:l}=e,{apiUid:u}=o,f={invalidateTags:mr(`${t}/invalidateTags`)},p=v=>v.type.startsWith(`${t}/`),h=[NH,DH,OH,MH,kH,LH];return{middleware:v=>{let b=!1;const x={...e,internalState:l,refetchQuery:_,isThisApiSliceAction:p,mwApi:v},D=h.map(M=>M(x)),R=AH(x),k=jH(x);return M=>T=>{if(!tA(T))return M(T);b||(b=!0,v.dispatch(i.internalActions.middlewareRegistered(u)));const I={...v,next:M},N=v.getState(),[A,L]=R(T,I,N);let U;if(A?U=M(T):U=L,v.getState()[t]&&(k(T,I,N),p(T)||o.hasRehydrationInfo(T)))for(const H of D)H(T,I,N);return U}},actions:f};function _(v){return e.api.endpoints[v.endpointName].initiate(v.originalArgs,{subscribe:!1,forceRefetch:!0})}}var cC=Symbol(),RD=({createSelector:e=Ei}={})=>({name:cC,init(t,{baseQuery:n,tagTypes:i,reducerPath:o,serializeQueryArgs:l,keepUnusedDataFor:u,refetchOnMountOrArgChange:f,refetchOnFocus:p,refetchOnReconnect:h,invalidationBehavior:y,onSchemaFailure:_,catchSchemaFailure:v,skipSchemaValidation:b},x){J$();const D=pe=>pe;Object.assign(t,{reducerPath:o,endpoints:{},internalActions:{onOnline:_b,onOffline:SD,onFocus:vb,onFocusLost:bD},util:{}});const R=RH({serializeQueryArgs:l,reducerPath:o,createSelector:e}),{selectInvalidatedBy:k,selectCachedArgsForQuery:M,buildQuerySelector:T,buildInfiniteQuerySelector:I,buildMutationSelector:N}=R;oi(t.util,{selectInvalidatedBy:k,selectCachedArgsForQuery:M});const{queryThunk:A,infiniteQueryThunk:L,mutationThunk:U,patchQueryData:H,updateQueryData:F,upsertQueryData:z,prefetch:G,buildMatchThunkActions:V}=CH({baseQuery:n,reducerPath:o,context:x,api:t,serializeQueryArgs:l,assertTagType:D,selectors:R,onSchemaFailure:_,catchSchemaFailure:v,skipSchemaValidation:b}),{reducer:te,actions:ue}=TH({context:x,queryThunk:A,mutationThunk:U,serializeQueryArgs:l,reducerPath:o,assertTagType:D,config:{refetchOnFocus:p,refetchOnReconnect:h,refetchOnMountOrArgChange:f,keepUnusedDataFor:u,reducerPath:o,invalidationBehavior:y}});oi(t.util,{patchQueryData:H,updateQueryData:F,upsertQueryData:z,prefetch:G,resetApiState:ue.resetApiState,upsertQueryEntries:ue.cacheEntriesUpserted}),oi(t.internalActions,ue);const P={currentSubscriptions:new Map,currentPolls:new Map,runningQueries:new Map,runningMutations:new Map},{buildInitiateQuery:X,buildInitiateInfiniteQuery:ne,buildInitiateMutation:ae,getRunningMutationThunk:O,getRunningMutationsThunk:K,getRunningQueriesThunk:le,getRunningQueryThunk:ie}=EH({queryThunk:A,mutationThunk:U,infiniteQueryThunk:L,api:t,serializeQueryArgs:l,context:x,internalState:P});oi(t.util,{getRunningMutationThunk:O,getRunningMutationsThunk:K,getRunningQueryThunk:ie,getRunningQueriesThunk:le});const{middleware:de,actions:me}=PH({reducerPath:o,context:x,queryThunk:A,mutationThunk:U,infiniteQueryThunk:L,api:t,assertTagType:D,selectors:R,getRunningQueryThunk:ie,internalState:P});return oi(t.util,me),oi(t,{reducer:te,middleware:de}),{name:cC,injectEndpoint(pe,Ae){const be=t,De=be.endpoints[pe]??={};dp(Ae)&&oi(De,{name:pe,select:T(pe,Ae),initiate:X(pe,Ae)},V(A,pe)),SH(Ae)&&oi(De,{name:pe,select:N(),initiate:ae(pe)},V(U,pe)),fp(Ae)&&oi(De,{name:pe,select:I(pe,Ae),initiate:ne(pe,Ae)},V(A,pe))}}}});RD();function ff(e){return e.replace(e[0],e[0].toUpperCase())}function $H(e){return e.type==="query"}function UH(e){return e.type==="mutation"}function AD(e){return e.type==="infinitequery"}function gc(e,...t){return Object.assign(e,...t)}var uy=Symbol();function dy(e){const t=C.useRef(e),n=C.useMemo(()=>yb(t.current,e),[e]);return C.useEffect(()=>{t.current!==n&&(t.current=n)},[n]),n}function hf(e){const t=C.useRef(e);return C.useEffect(()=>{Cc(t.current,e)||(t.current=e)},[e]),Cc(t.current,e)?t.current:e}var zH=()=>typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",BH=zH(),HH=()=>typeof navigator<"u"&&navigator.product==="ReactNative",FH=HH(),qH=()=>BH||FH?C.useLayoutEffect:C.useEffect,VH=qH(),uC=e=>e.isUninitialized?{...e,isUninitialized:!1,isFetching:!0,isLoading:e.data===void 0,status:_D.pending}:e;function fy(e,...t){const n={};return t.forEach(i=>{n[i]=e[i]}),n}var hy=["data","status","isLoading","isSuccess","isError","error"];function GH({api:e,moduleOptions:{batch:t,hooks:{useDispatch:n,useSelector:i,useStore:o},unstable__sideEffectsInRender:l,createSelector:u},serializeQueryArgs:f,context:p}){const h=l?I=>I():C.useEffect;return{buildQueryHooks:k,buildInfiniteQueryHooks:M,buildMutationHook:T,usePrefetch:v};function y(I,N,A){if(N?.endpointName&&I.isUninitialized){const{endpointName:G}=N,V=p.endpointDefinitions[G];A!==cr&&f({queryArgs:N.originalArgs,endpointDefinition:V,endpointName:G})===f({queryArgs:A,endpointDefinition:V,endpointName:G})&&(N=void 0)}let L=I.isSuccess?I.data:N?.data;L===void 0&&(L=I.data);const U=L!==void 0,H=I.isLoading,F=(!N||N.isLoading||N.isUninitialized)&&!U&&H,z=I.isSuccess||U&&(H&&!N?.isError||I.isUninitialized);return{...I,data:L,currentData:I.data,isFetching:H,isLoading:F,isSuccess:z}}function _(I,N,A){if(N?.endpointName&&I.isUninitialized){const{endpointName:G}=N,V=p.endpointDefinitions[G];A!==cr&&f({queryArgs:N.originalArgs,endpointDefinition:V,endpointName:G})===f({queryArgs:A,endpointDefinition:V,endpointName:G})&&(N=void 0)}let L=I.isSuccess?I.data:N?.data;L===void 0&&(L=I.data);const U=L!==void 0,H=I.isLoading,F=(!N||N.isLoading||N.isUninitialized)&&!U&&H,z=I.isSuccess||H&&U;return{...I,data:L,currentData:I.data,isFetching:H,isLoading:F,isSuccess:z}}function v(I,N){const A=n(),L=hf(N);return C.useCallback((U,H)=>A(e.util.prefetch(I,U,{...L,...H})),[I,A,L])}function b(I,N,{refetchOnReconnect:A,refetchOnFocus:L,refetchOnMountOrArgChange:U,skip:H=!1,pollingInterval:F=0,skipPollingIfUnfocused:z=!1,...G}={}){const{initiate:V}=e.endpoints[I],te=n(),ue=C.useRef(void 0);if(!ue.current){const me=te(e.internalActions.internal_getRTKQSubscriptions());ue.current=me}const P=dy(H?cr:N),X=hf({refetchOnReconnect:A,refetchOnFocus:L,pollingInterval:F,skipPollingIfUnfocused:z}),ne=G.initialPageParam,ae=hf(ne),O=C.useRef(void 0);let{queryCacheKey:K,requestId:le}=O.current||{},ie=!1;K&&le&&(ie=ue.current.isRequestSubscribed(K,le));const de=!ie&&O.current!==void 0;return h(()=>{de&&(O.current=void 0)},[de]),h(()=>{const me=O.current;if(P===cr){me?.unsubscribe(),O.current=void 0;return}const pe=O.current?.subscriptionOptions;if(!me||me.arg!==P){me?.unsubscribe();const Ae=te(V(P,{subscriptionOptions:X,forceRefetch:U,...AD(p.endpointDefinitions[I])?{initialPageParam:ae}:{}}));O.current=Ae}else X!==pe&&me.updateSubscriptionOptions(X)},[te,V,U,P,X,de,ae,I]),[O,te,V,X]}function x(I,N){return(L,{skip:U=!1,selectFromResult:H}={})=>{const{select:F}=e.endpoints[I],z=dy(U?cr:L),G=C.useRef(void 0),V=C.useMemo(()=>u([F(z),(ne,ae)=>ae,ne=>z],N,{memoizeOptions:{resultEqualityCheck:Cc}}),[F,z]),te=C.useMemo(()=>H?u([V],H,{devModeChecks:{identityFunctionCheck:"never"}}):V,[V,H]),ue=i(ne=>te(ne,G.current),Cc),P=o(),X=V(P.getState(),G.current);return VH(()=>{G.current=X},[X]),ue}}function D(I){C.useEffect(()=>()=>{I.current?.unsubscribe?.(),I.current=void 0},[I])}function R(I){if(!I.current)throw new Error(gr(38));return I.current.refetch()}function k(I){const N=(U,H={})=>{const[F]=b(I,U,H);return D(F),C.useMemo(()=>({refetch:()=>R(F)}),[F])},A=({refetchOnReconnect:U,refetchOnFocus:H,pollingInterval:F=0,skipPollingIfUnfocused:z=!1}={})=>{const{initiate:G}=e.endpoints[I],V=n(),[te,ue]=C.useState(uy),P=C.useRef(void 0),X=hf({refetchOnReconnect:U,refetchOnFocus:H,pollingInterval:F,skipPollingIfUnfocused:z});h(()=>{const K=P.current?.subscriptionOptions;X!==K&&P.current?.updateSubscriptionOptions(X)},[X]);const ne=C.useRef(X);h(()=>{ne.current=X},[X]);const ae=C.useCallback(function(K,le=!1){let ie;return t(()=>{P.current?.unsubscribe(),P.current=ie=V(G(K,{subscriptionOptions:ne.current,forceRefetch:!le})),ue(K)}),ie},[V,G]),O=C.useCallback(()=>{P.current?.queryCacheKey&&V(e.internalActions.removeQueryResult({queryCacheKey:P.current?.queryCacheKey}))},[V]);return C.useEffect(()=>()=>{P?.current?.unsubscribe()},[]),C.useEffect(()=>{te!==uy&&!P.current&&ae(te,!0)},[te,ae]),C.useMemo(()=>[ae,te,{reset:O}],[ae,te,O])},L=x(I,y);return{useQueryState:L,useQuerySubscription:N,useLazyQuerySubscription:A,useLazyQuery(U){const[H,F,{reset:z}]=A(U),G=L(F,{...U,skip:F===uy}),V=C.useMemo(()=>({lastArg:F}),[F]);return C.useMemo(()=>[H,{...G,reset:z},V],[H,G,z,V])},useQuery(U,H){const F=N(U,H),z=L(U,{selectFromResult:U===cr||H?.skip?void 0:uC,...H}),G=fy(z,...hy);return C.useDebugValue(G),C.useMemo(()=>({...z,...F}),[z,F])}}}function M(I){const N=(L,U={})=>{const[H,F,z,G]=b(I,L,U),V=C.useRef(G);h(()=>{V.current=G},[G]);const te=C.useCallback(function(X,ne){let ae;return t(()=>{H.current?.unsubscribe(),H.current=ae=F(z(X,{subscriptionOptions:V.current,direction:ne}))}),ae},[H,F,z]);D(H);const ue=dy(U.skip?cr:L),P=C.useCallback(()=>R(H),[H]);return C.useMemo(()=>({trigger:te,refetch:P,fetchNextPage:()=>te(ue,"forward"),fetchPreviousPage:()=>te(ue,"backward")}),[P,te,ue])},A=x(I,_);return{useInfiniteQueryState:A,useInfiniteQuerySubscription:N,useInfiniteQuery(L,U){const{refetch:H,fetchNextPage:F,fetchPreviousPage:z}=N(L,U),G=A(L,{selectFromResult:L===cr||U?.skip?void 0:uC,...U}),V=fy(G,...hy,"hasNextPage","hasPreviousPage");return C.useDebugValue(V),C.useMemo(()=>({...G,fetchNextPage:F,fetchPreviousPage:z,refetch:H}),[G,F,z,H])}}}function T(I){return({selectFromResult:N,fixedCacheKey:A}={})=>{const{select:L,initiate:U}=e.endpoints[I],H=n(),[F,z]=C.useState();C.useEffect(()=>()=>{F?.arg.fixedCacheKey||F?.reset()},[F]);const G=C.useCallback(function(K){const le=H(U(K,{fixedCacheKey:A}));return z(le),le},[H,U,A]),{requestId:V}=F||{},te=C.useMemo(()=>L({fixedCacheKey:A,requestId:F?.requestId}),[A,F,L]),ue=C.useMemo(()=>N?u([te],N):te,[N,te]),P=i(ue,Cc),X=A==null?F?.arg.originalArgs:void 0,ne=C.useCallback(()=>{t(()=>{F&&z(void 0),A&&H(e.internalActions.removeMutationResult({requestId:V,fixedCacheKey:A}))})},[H,A,F,V]),ae=fy(P,...hy,"endpointName");C.useDebugValue(ae);const O=C.useMemo(()=>({...P,originalArgs:X,reset:ne}),[P,X,ne]);return C.useMemo(()=>[G,O],[G,O])}}}var WH=Symbol(),YH=({batch:e=jO,hooks:t={useDispatch:oT,useSelector:aT,useStore:sT},createSelector:n=Ei,unstable__sideEffectsInRender:i=!1,...o}={})=>({name:WH,init(l,{serializeQueryArgs:u},f){const p=l,{buildQueryHooks:h,buildInfiniteQueryHooks:y,buildMutationHook:_,usePrefetch:v}=GH({api:l,moduleOptions:{batch:e,hooks:t,unstable__sideEffectsInRender:i,createSelector:n},serializeQueryArgs:u,context:f});return gc(p,{usePrefetch:v}),gc(f,{batch:e}),{injectEndpoint(b,x){if($H(x)){const{useQuery:D,useLazyQuery:R,useLazyQuerySubscription:k,useQueryState:M,useQuerySubscription:T}=h(b);gc(p.endpoints[b],{useQuery:D,useLazyQuery:R,useLazyQuerySubscription:k,useQueryState:M,useQuerySubscription:T}),l[`use${ff(b)}Query`]=D,l[`useLazy${ff(b)}Query`]=R}if(UH(x)){const D=_(b);gc(p.endpoints[b],{useMutation:D}),l[`use${ff(b)}Mutation`]=D}else if(AD(x)){const{useInfiniteQuery:D,useInfiniteQuerySubscription:R,useInfiniteQueryState:k}=y(b);gc(p.endpoints[b],{useInfiniteQuery:D,useInfiniteQuerySubscription:R,useInfiniteQueryState:k}),l[`use${ff(b)}InfiniteQuery`]=D}}}}}),QH=TD(RD(),YH());const ID=e=>({id:String(e.id),name:e.name,imageUrl:e.picture_url,display:!0}),KH=e=>e.results.map(ID).sort((n,i)=>n.name.localeCompare(i.name)),XH=e=>e?.url?e.url.replace("{height}",e.original_height||48).replace("{width}",e.original_width||48):null,DD=e=>({id:String(e.id),name:e.name,iconUrl:XH(e.image)}),ZH=e=>e.results.map(DD).sort((n,i)=>n.name.localeCompare(i.name)),JH=e=>{const t=e.instructors[0],n=t?ID(t):{id:"0",name:"Unknown Instructor",imageUrl:"",display:!1},i=XU(e),o=new Date(e.starts_at),u=(new Date(e.ends_at).getTime()-o.getTime())/1e3;return Number.isNaN(u)&&r_("Computed invalid duration",{extra:{rawClass:e}}),{...e,id:String(e.id),name:e.name,start:e.starts_at,end:e.ends_at,customerUrl:e.customer_url,duration:u,discipline:DD(e.offering_type.category),instructor:n,status:i}},e7=e=>e.results.map(JH),t7=["id","name","is_full","starts_at","ends_at","waiting_count","waitlist_max_override","active_registration_status","category.name","venue","customer_url","description"],n7=["instructors","active_registration_status","category","offering_type","offering_type.category","venue","suggested_booking_action"];class dC extends Error{status;body;constructor(t,n){super(`${t}: ${n}`),this.name="PelotonResponseError",this.status=t,this.body=n}}const kf=QH({reducerPath:"pelotonApi",baseQuery:bH({baseUrl:`${rb}/${lu}/`}),endpoints:e=>({getClasses:e.query({queryFn:async t=>{try{const n=oy(t),i=ez({fields:t7,expand:n7,corsProxy:!0}),o=await tz(i,async l=>{const u=await fetch(l,{headers:n});if(!u.ok)throw new dC(u.status,await u.text());return u.json()},!0);return{data:e7({results:o})}}catch(n){return n instanceof dC?{error:{status:n.status,data:n.body}}:{error:{status:"FETCH_ERROR",error:String(n)}}}}}),getDisciplines:e.query({query:t=>({url:`offering_type_categories?${new URLSearchParams({sort:"name"})}`,method:"GET",headers:oy(t)}),transformResponse:t=>ZH(t)}),getInstructors:e.query({query:t=>({url:`instructors?${new URLSearchParams({sort:"name"})}`,method:"GET",headers:oy(t)}),transformResponse:t=>KH(t)})})}),{useGetClassesQuery:Sb,useGetDisciplinesQuery:xb,useGetInstructorsQuery:wb}=kf,fC=429,kD="Peloton is receiving too many requests right now. Please wait a moment and try again.",ND=e=>"status"in e?e.status===fC?!0:e.status==="PARSING_ERROR"&&e.originalStatus===fC:!1,r7=e=>{if(ND(e))return kD;if("error"in e&&typeof e.error=="string")return e.error;if("message"in e&&typeof e.message=="string")return e.message},i7=w.label`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  cursor: pointer;
  user-select: none;
  border-radius: ${e=>e.theme.borderRadius};
  background-color: ${e=>e.$checked?`${e.theme.colors.accent}0a`:"transparent"};
  transition: background-color 0.15s;

  ${Nu}
`,s7=w.span`
  color: ${e=>e.theme.colors.main};
  font-size: 14px;
`,o7=w.input`
  accent-color: ${e=>e.theme.colors.accent};
`,OD=({value:e,checked:t,onChange:n,label:i,icon:o})=>{const l=C.useId();return g.jsxs(i7,{$checked:t,htmlFor:l,children:[g.jsx(o7,{type:"checkbox",id:l,value:e,checked:t,onChange:n}),o,g.jsx(s7,{children:i})]})},hC=w.fieldset`
  border: none;
  margin: 0;
  padding: 0;
`,pC=w.legend`
  font-weight: 600;
  font-size: 18px;
  color: ${e=>e.theme.colors.main};
  margin-bottom: 4px;
`,mC=w.p`
  color: ${e=>e.theme.colors.secondary};
  font-size: 14px;
  margin: 0 0 12px;
`,gC=w.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
  flex-wrap: wrap;
`,pf=w.button`
  padding: 6px 16px;
  border: 1px solid
    ${e=>e.$active?e.theme.colors.accent:e.theme.borderColor};
  border-radius: 20px;
  background-color: ${e=>e.$active?`${e.theme.colors.accent}0f`:"transparent"};
  color: ${e=>e.$active?e.theme.colors.accent:e.theme.colors.secondary};
  font-family: inherit;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s;
  white-space: nowrap;

  &:hover {
    border-color: ${e=>e.theme.colors.accent};
  }
`,MD=w.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 4px;
  max-height: 320px;
  overflow-y: auto;
  padding: 4px;
  border: 1px solid ${e=>e.theme.borderColor};
  border-radius: ${e=>e.theme.borderRadius};

  ${Ce`
    grid-template-columns: 1fr;
    max-height: 260px;
  `}
`,yC=w.span`
  font-size: 12px;
  color: ${e=>e.theme.colors.secondary};
  margin-left: auto;
`,Eh=w.p`
  color: ${e=>e.theme.colors.secondary};
  font-size: 14px;
  padding: 24px;
  text-align: center;
`,LD=w.p`
  color: ${e=>e.theme.colors.error};
  font-size: 14px;
  padding: 16px;
`,jD=w.button`
  border: none;
  background: none;
  color: ${e=>e.theme.colors.accent};
  cursor: pointer;
  font-family: inherit;
  font-size: 14px;
  text-decoration: underline;
  padding: 0;
`,a7=w.div`
  margin-top: 32px;

  ${Ce`
    margin-top: 24px;
  `}
`,l7=({studioId:e,selectedInstructors:t,setSelectedInstructors:n,selectedDisciplines:i,setSelectedDisciplines:o})=>{const l=wb(e),u=xb(e),f=C.useRef(t),p=C.useRef(i);C.useEffect(()=>{const b=f.current;if(!l.currentData||!rs(b))return;const x=new Set(l.currentData.map(R=>R.id)),D=b.filter(R=>x.has(R));D.length<b.length&&(n(D),f.current=D)},[l.currentData,n]),C.useEffect(()=>{const b=p.current;if(!u.currentData||!rs(b))return;const x=new Set(u.currentData.map(R=>String(R.id))),D=b.filter(R=>x.has(String(R))).map(String);D.length<b.length&&(o(D),p.current=D)},[u.currentData,o]);const h=C.useCallback(b=>{if(!rs(t))return;const x=t.includes(b);n(x?t.filter(D=>D!==b):[...t,b])},[t,n]),y=C.useCallback(b=>{if(!rs(i))return;const x=i.includes(b);o(x?i.filter(D=>D!==b):[...i,b])},[i,o]),_=rs(t),v=rs(i);return g.jsxs("div",{children:[g.jsxs(hC,{children:[g.jsx(pC,{children:"Instructors"}),g.jsx(mC,{children:"Filter by specific instructors or get alerts for all of them."}),g.jsxs(gC,{children:[g.jsx(pf,{type:"button",$active:!_,onClick:()=>n(null),children:"Any instructor"}),g.jsx(pf,{type:"button",$active:_,onClick:()=>{_||n([])},children:"Specific instructors"}),_&&t.length>0&&g.jsxs(yC,{children:[t.length," selected"]})]}),_&&g.jsx(c7,{query:l,selectedIds:t,onToggle:h})]}),g.jsx(a7,{}),g.jsxs(hC,{children:[g.jsx(pC,{children:"Disciplines"}),g.jsx(mC,{children:"Filter by class type or get alerts for everything."}),g.jsxs(gC,{children:[g.jsx(pf,{type:"button",$active:!v,onClick:()=>o(null),children:"Any discipline"}),g.jsx(pf,{type:"button",$active:v,onClick:()=>{v||o([])},children:"Specific disciplines"}),v&&i.length>0&&g.jsxs(yC,{children:[i.length," selected"]})]}),v&&g.jsx(u7,{query:u,selectedIds:i,onToggle:y})]})]})},c7=C.memo(({query:e,selectedIds:t,onToggle:n})=>e.isLoading?g.jsx(Eh,{children:"Loading instructors…"}):e.error?g.jsxs(LD,{children:["Couldn't load instructors."," ",g.jsx(jD,{type:"button",onClick:e.refetch,children:"Try again"})]}):!e.currentData||e.currentData.length===0?g.jsx(Eh,{children:"No instructors found for this studio."}):g.jsx(MD,{role:"group","aria-label":"Instructors",children:e.currentData.map(i=>g.jsx(OD,{value:i.id,checked:t.includes(i.id),onChange:()=>n(i.id),label:i.name,icon:g.jsx(gb,{instructor:i,size:28})},i.id))})),u7=C.memo(({query:e,selectedIds:t,onToggle:n})=>e.isLoading?g.jsx(Eh,{children:"Loading disciplines…"}):e.error?g.jsxs(LD,{children:["Couldn't load disciplines."," ",g.jsx(jD,{type:"button",onClick:e.refetch,children:"Try again"})]}):!e.currentData||e.currentData.length===0?g.jsx(Eh,{children:"No disciplines found for this studio."}):g.jsx(MD,{role:"group","aria-label":"Disciplines",children:e.currentData.map(i=>g.jsx(OD,{value:i.id,checked:t.includes(i.id),onChange:()=>n(i.id),label:i.name,icon:g.jsx(Sh,{discipline:i,size:24})},i.id))})),d7=w.div`
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 0 16px;
  margin-bottom: 24px;

  ${Ce`
    padding: 0;
    margin-bottom: 12px;
  `}
`,f7=w.button`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: 2px solid
    ${e=>e.$state==="upcoming"?e.theme.borderColor:e.theme.colors.accent};
  background-color: ${e=>e.$state==="completed"?e.theme.colors.accent:"transparent"};
  padding: 0;
  cursor: ${e=>e.$state==="upcoming"?"default":"pointer"};
  transition:
    background-color 0.2s,
    border-color 0.2s;

  ${Ce`
    width: 12px;
    height: 12px;
  `}
`,h7=w.div`
  flex: 1;
  height: 2px;
  background-color: ${e=>e.$filled?e.theme.colors.accent:e.theme.borderColor};
  transition: background-color 0.2s;
`,p7=w.span`
  position: absolute;
  top: 18px;
  font-size: 10px;
  white-space: nowrap;
  color: ${e=>e.$state==="active"?e.theme.colors.main:e.theme.colors.secondary};
  font-weight: ${e=>e.$state==="active"?600:400};

  ${Ce`
    display: none;
  `}
`,m7=w.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
`,g7=({steps:e,currentStep:t,onStepClick:n})=>g.jsx(d7,{role:"navigation","aria-label":"Editor steps",children:e.map((i,o)=>{const l=o<t?"completed":o===t?"active":"upcoming";return g.jsxs(m7,{style:{flex:o<e.length-1?1:0},children:[g.jsxs("div",{style:{display:"flex",alignItems:"center",width:"100%"},children:[g.jsx(f7,{$state:l,onClick:()=>{l!=="upcoming"&&n(o)},"aria-label":`Step ${o+1}: ${i}`,"aria-current":l==="active"?"step":void 0,type:"button"}),o<e.length-1&&g.jsx(h7,{$filled:o<t})]}),g.jsx(p7,{$state:l,children:i})]},o)})}),us=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],Ch=new Array(48).fill(null).map((e,t)=>{const n=t*30,i=new Date;i.setHours(Math.floor(n/60)),i.setMinutes(n%60);const o=new Intl.DateTimeFormat(void 0,{hour:"numeric",minute:"numeric"});return{minutes:n,label:o.format(i)}}),y7=w.fieldset`
  border: none;
  margin: 0;
  padding: 0;
`,v7=w.legend`
  font-weight: 600;
  font-size: 18px;
  color: ${e=>e.theme.colors.main};
  margin-bottom: 4px;
`,_7=w.p`
  color: ${e=>e.theme.colors.secondary};
  font-size: 14px;
  margin: 0 0 20px;
`,b7=w.div`
  border: 1px solid ${e=>e.theme.borderColor};
  border-radius: ${e=>e.theme.borderRadius};
  overflow: hidden;
`,Ji=w.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  padding: 12px 16px;
  gap: 8px;

  &:not(:last-child) {
    border-bottom: 1px solid ${e=>e.theme.borderColor};
  }

  ${Ce`
    flex-direction: column;
    gap: 4px;
  `}
`,es=w.span`
  font-size: 13px;
  font-weight: 500;
  color: ${e=>e.theme.colors.secondary};
  text-transform: uppercase;
  letter-spacing: 0.5px;
  flex-shrink: 0;
`,ai=w.span`
  font-size: 14px;
  color: ${e=>e.theme.colors.main};
  text-align: right;
  word-break: break-word;

  ${Ce`
    text-align: left;
  `}
`,S7=w.div`
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  justify-content: flex-end;

  ${Ce`
    justify-content: flex-start;
  `}
`,x7=w.span`
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
  background-color: ${e=>e.theme.colors.secondarySurface};
  color: ${e=>e.theme.colors.main};
`,w7=e=>{if(yv(e))return"All day";const t=Ch.find(i=>i.minutes===e.startMin),n=Ch.find(i=>i.minutes===e.endMin);return!t||!n?"All day":`${t.label} – ${n.label}`},E7=e=>{switch(e){case"free":return"Open spots only";case"waitlist":return"Open spots or waitlist";case"full":return"Any status"}},C7=({name:e,studioId:t,maxStatus:n,selectedInstructors:i,selectedDisciplines:o,timeRanges:l,waitlistAlerts:u,watchedClassIds:f})=>{const p=fn[t],h=us.filter((v,b)=>l[b]),y=l.find(Boolean),_=l.filter(Boolean).every(v=>v&&y&&v.startMin===y.startMin&&v.endMin===y.endMin);return g.jsxs(y7,{children:[g.jsx(v7,{children:"Review your alert"}),g.jsx(_7,{children:"Double-check everything looks right, then hit Save."}),g.jsxs(b7,{children:[e.trim()&&g.jsxs(Ji,{children:[g.jsx(es,{children:"Name"}),g.jsx(ai,{children:e.trim()})]}),g.jsxs(Ji,{children:[g.jsx(es,{children:"Studio"}),g.jsx(ai,{children:p?.location||t})]}),g.jsxs(Ji,{children:[g.jsx(es,{children:"Alert on"}),g.jsx(ai,{children:E7(n)})]}),g.jsxs(Ji,{children:[g.jsx(es,{children:"Instructors"}),g.jsx(ai,{children:i===null?"Any instructor":i.length===0?"None selected":`${i.length} selected`})]}),g.jsxs(Ji,{children:[g.jsx(es,{children:"Disciplines"}),g.jsx(ai,{children:o===null?"Any discipline":o.length===0?"None selected":`${o.length} selected`})]}),g.jsxs(Ji,{children:[g.jsx(es,{children:"Days"}),h.length===0?g.jsx(ai,{children:"No days selected"}):h.length===7?g.jsx(ai,{children:"Every day"}):g.jsx(S7,{children:h.map(v=>g.jsx(x7,{children:v.slice(0,3)},v))})]}),y&&g.jsxs(Ji,{children:[g.jsx(es,{children:"Time window"}),g.jsx(ai,{children:_?w7(y):"Varies by day"})]}),g.jsxs(Ji,{children:[g.jsx(es,{children:"Waitlist alerts"}),g.jsx(ai,{children:u?f===null?"On — any matching class":f.length===0?"On — no classes selected":`On — ${f.length} ${f.length===1?"class":"classes"} selected`:"Off"})]})]})]})},T7=w.fieldset`
  border: none;
  margin: 0;
  padding: 0;
`,R7=w.legend`
  font-weight: 600;
  font-size: 18px;
  color: ${e=>e.theme.colors.main};
  margin-bottom: 4px;
`,A7=w.p`
  color: ${e=>e.theme.colors.secondary};
  font-size: 14px;
  margin: 0 0 16px;
`,I7=w.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`,D7=w.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  min-height: 52px;
  box-sizing: border-box;
  border-radius: ${e=>e.theme.borderRadius};
  background-color: ${e=>e.$enabled?`${e.theme.colors.accent}06`:"transparent"};
  border: 1px solid
    ${e=>e.$enabled?e.theme.colors.accent:e.theme.borderColor};
  transition: all 0.15s;

  ${Ce`
    flex-wrap: wrap;
    gap: 8px;
    min-height: 0;
  `}
`,k7=w.label`
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  user-select: none;
  font-weight: 500;
  min-width: 120px;
  color: ${e=>e.theme.colors.main};

  ${Ce`
    min-width: 0;
    flex: 1;
  `}
`,N7=w.input`
  accent-color: ${e=>e.theme.colors.accent};
`,O7=w.div`
  display: flex;
  align-items: center;
  gap: 6px;
  margin-left: auto;

  ${Ce`
    margin-left: 28px;
    width: calc(100% - 28px);
  `}
`,M7=w.label`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: ${e=>e.theme.colors.secondary};
  cursor: pointer;
  user-select: none;
  white-space: nowrap;
`,L7=w.input`
  accent-color: ${e=>e.theme.colors.accent};
`,vC=w.select`
  ${xr}
  font-family: inherit;
  font-size: 13px;
  padding: 6px 8px;
  background-color: ${e=>e.theme.colors.mainSurface};
  cursor: pointer;
  color: ${e=>e.theme.colors.main};

  ${Ce`
    flex: 1;
    min-width: 0;
  `}
`,j7=w.span`
  font-size: 12px;
  color: ${e=>e.theme.colors.secondary};
`,P7=w.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  flex-wrap: wrap;
`,py=w.button`
  padding: 4px 12px;
  border: 1px solid ${e=>e.theme.borderColor};
  border-radius: 20px;
  background: none;
  font-family: inherit;
  font-size: 12px;
  color: ${e=>e.theme.colors.secondary};
  cursor: pointer;

  &:hover {
    border-color: ${e=>e.theme.colors.accent};
    color: ${e=>e.theme.colors.accent};
  }
`,$7=({timeRanges:e,setTimeRanges:t})=>{const n=e.filter(Boolean).length,i=C.useRef(us.map(()=>{})),o=C.useCallback(y=>{const _=[...e];_[y]=_[y]?null:gv,t(_)},[e,t]),l=C.useCallback(y=>{const _=e[y];if(!_)return;const v=[...e];yv(_)?v[y]=i.current[y]??iz:(i.current[y]=_,v[y]=fh),t(v)},[e,t]),u=C.useCallback((y,_,v)=>{const b=[...e],x=b[y];x&&(_==="startMin"?b[y]={startMin:v,endMin:x.endMin===0||x.endMin>=v?x.endMin:0}:b[y]={...x,endMin:v},t(b))},[e,t]),f=C.useCallback(()=>{t(us.map(()=>gv))},[t]),p=C.useCallback(()=>{t(us.map(()=>null))},[t]),h=C.useCallback(()=>{const y=e.find(Boolean);y&&t(e.map(_=>_?{...y}:null))},[e,t]);return g.jsxs(T7,{children:[g.jsx(R7,{children:"Days & times"}),g.jsx(A7,{children:"Choose which days and time windows to monitor. Alerts fire when a matching class falls within these windows (in the studio's timezone)."}),g.jsxs(P7,{children:[g.jsx(py,{type:"button",onClick:f,children:"Select all days"}),n>0&&g.jsx(py,{type:"button",onClick:p,children:"Clear all"}),n>1&&g.jsx(py,{type:"button",onClick:h,children:"Copy time to all"})]}),g.jsx(I7,{children:us.map((y,_)=>{const v=e[_],b=!!v&&yv(v);return g.jsxs(D7,{$enabled:!!v,children:[g.jsxs(k7,{htmlFor:`day-${_}`,children:[g.jsx(N7,{type:"checkbox",id:`day-${_}`,checked:!!v,onChange:()=>o(_)}),y]}),v&&g.jsxs(O7,{children:[g.jsxs(M7,{htmlFor:`allday-${_}`,children:[g.jsx(L7,{type:"checkbox",id:`allday-${_}`,checked:b,onChange:()=>l(_)}),"All day"]}),!b&&g.jsxs(g.Fragment,{children:[g.jsx(vC,{value:v.startMin,"aria-label":`${y} start time`,onChange:({target:x})=>{const D=parseInt(x.value);Number.isNaN(D)||u(_,"startMin",D)},children:Ch.map(x=>g.jsx("option",{value:x.minutes,children:x.label},x.minutes))}),g.jsx(j7,{children:"to"}),g.jsx(vC,{value:v.endMin,"aria-label":`${y} end time`,onChange:({target:x})=>{const D=parseInt(x.value);Number.isNaN(D)||u(_,"endMin",D)},children:Ch.map(x=>g.jsx("option",{value:x.minutes,disabled:x.minutes>0&&x.minutes<v.startMin,children:x.label},x.minutes))})]})]})]},y)})})]})},_C=w.fieldset`
  border: none;
  margin: 0;
  padding: 0;
`,bC=w.legend`
  font-weight: 600;
  font-size: 18px;
  color: ${e=>e.theme.colors.main};
  margin-bottom: 4px;
`,SC=w.p`
  color: ${e=>e.theme.colors.secondary};
  font-size: 14px;
  margin: 0 0 16px;
`,U7=w.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,z7=w.div`
  margin-top: 32px;

  ${Ce`
    margin-top: 24px;
  `}
`,B7=w.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
  flex-wrap: wrap;
`,xC=w.button`
  padding: 6px 16px;
  border: 1px solid
    ${e=>e.$active?e.theme.colors.accent:e.theme.borderColor};
  border-radius: 20px;
  background-color: ${e=>e.$active?`${e.theme.colors.accent}0f`:"transparent"};
  color: ${e=>e.$active?e.theme.colors.accent:e.theme.colors.secondary};
  font-family: inherit;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s;
  white-space: nowrap;

  &:hover {
    border-color: ${e=>e.theme.colors.accent};
  }
`,H7=w.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  max-height: 360px;
  overflow-y: auto;
  padding: 4px;
  border: 1px solid ${e=>e.theme.borderColor};
  border-radius: ${e=>e.theme.borderRadius};

  ${Ce`
    max-height: 280px;
  `}
`,F7=w.label`
  ${xr}
  ${Nu}
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 10px 12px;
  cursor: pointer;
  user-select: none;
  transition:
    border-color 0.15s,
    background-color 0.15s;
  border-color: ${e=>e.$checked?e.theme.colors.accent:e.theme.borderColor};
  background-color: ${e=>e.$checked?`${e.theme.colors.accent}0a`:"transparent"};
`,q7=w.input`
  accent-color: ${e=>e.theme.colors.accent};
  margin-top: 2px;
  flex-shrink: 0;
`,V7=w.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`,G7=w.span`
  font-size: 13px;
  font-weight: 500;
  color: ${e=>e.theme.colors.main};
`,W7=w.span`
  font-size: 12px;
  color: ${e=>e.theme.colors.secondary};
`,Y7=w.span`
  font-size: 11px;
  font-weight: 500;
  padding: 1px 6px;
  border-radius: 4px;
  margin-left: auto;
  flex-shrink: 0;
  align-self: flex-start;
  background-color: ${e=>e.$status==="free"?`${e.theme.colors.accent}18`:e.$status==="waitlist"?"#f59e0b18":`${e.theme.colors.secondarySurface}`};
  color: ${e=>e.$status==="free"?e.theme.colors.accent:e.$status==="waitlist"?"#b45309":e.theme.colors.secondary};
`,my=w.p`
  color: ${e=>e.theme.colors.secondary};
  font-size: 14px;
  padding: 20px;
  text-align: center;
  margin: 0;
`,Q7=w.button`
  border: none;
  background: none;
  color: ${e=>e.theme.colors.accent};
  cursor: pointer;
  font-family: inherit;
  font-size: 14px;
  text-decoration: underline;
  padding: 0;
`,K7=w.span`
  font-size: 12px;
  color: ${e=>e.theme.colors.secondary};
  margin-left: auto;
`;function X7(e,t){try{const n=new Date(e),i=new Date(n.toLocaleString("en-US",{timeZone:"UTC"})),o=new Date(n.toLocaleString("en-US",{timeZone:t})),l=i.getTime()-o.getTime();return n.setTime(n.getTime()-l),{day:n.getDay(),minute:n.getHours()*60+n.getMinutes()}}catch{return null}}function Z7(e,t){try{return new Date(e).toLocaleString("en-US",{timeZone:t,weekday:"short",month:"short",day:"numeric",hour:"numeric",minute:"2-digit"})}catch{return e}}function J7(e,t,n,i,o){const l=fn[o]?.timezone,u=Date.now();return e.filter(f=>{if(new Date(f.start).getTime()<=u||t!==null&&!t.includes(f.instructor.id)||n!==null&&!n.includes(f.discipline.id))return!1;if(i&&l){const p=X7(f.start,l);if(!p)return!1;const h=i[p.day];if(!h||p.minute<h.startMin||p.minute>h.endMin)return!1}return!0})}const eF=C.memo(({studioId:e,instructors:t,disciplines:n,timeRanges:i,selectedIds:o,onToggle:l})=>{const u=Sb(e),f=fn[e]?.timezone??"UTC";if(u.isLoading)return g.jsx(my,{children:"Loading classes…"});if(u.error)return g.jsxs(my,{children:["Couldn't load classes."," ",g.jsx(Q7,{type:"button",onClick:u.refetch,children:"Try again"})]});const p=J7(u.currentData??[],t,n,i,e);return p.length===0?g.jsx(my,{children:"No upcoming classes match your filters."}):g.jsx(H7,{role:"group","aria-label":"Classes",children:p.map(h=>{const y=o.includes(h.id),_=Z7(h.start,f),v=[h.instructor.name,h.discipline.name].filter(Boolean).join(" · "),b=h.status==="free"?"Open":h.status==="waitlist"?"Waitlist":"Full";return g.jsxs(F7,{$checked:y,htmlFor:`cls-${h.id}`,children:[g.jsx(q7,{type:"checkbox",id:`cls-${h.id}`,checked:y,onChange:()=>l(h.id)}),g.jsxs(V7,{children:[g.jsx(G7,{children:_}),v&&g.jsx(W7,{children:v})]}),g.jsx(Y7,{$status:h.status,children:b})]},h.id)})})}),tF=({studioId:e,waitlistAlerts:t,onWaitlistAlertsChange:n,watchedClassIds:i,onWatchedClassIdsChange:o,selectedInstructors:l,selectedDisciplines:u,timeRanges:f})=>{const p=_=>{const v=i??[];o(v.includes(_)?v.filter(b=>b!==_):[...v,_])},h=i!==null,y=i?.length??0;return g.jsxs("div",{children:[g.jsxs(_C,{children:[g.jsx(bC,{children:"Waitlist position alerts"}),g.jsx(SC,{children:"Get a push notification whenever the waitlist count changes for a matching class. Tap the notification to open a prompt reminding you to check your email for the 2-hour acceptance window."}),g.jsxs(U7,{children:[g.jsx(_h,{name:"waitlistAlerts",value:"off",checked:!t,onChange:()=>n(!1),label:"Disabled",hint:"No waitlist count notifications"}),g.jsx(_h,{name:"waitlistAlerts",value:"on",checked:t,onChange:()=>n(!0),label:"Enabled",hint:"Notify me when the waitlist count changes"})]})]}),t&&g.jsxs(g.Fragment,{children:[g.jsx(z7,{}),g.jsxs(_C,{children:[g.jsx(bC,{children:"Which classes?"}),g.jsx(SC,{children:"Notify for any class matching your filters, or pick specific ones you've already joined the waitlist for."}),g.jsxs(B7,{children:[g.jsx(xC,{type:"button",$active:!h,onClick:()=>o(null),children:"Any matching class"}),g.jsx(xC,{type:"button",$active:h,onClick:()=>{h||o([])},children:"Specific classes"}),h&&y>0&&g.jsxs(K7,{children:[y," selected"]})]}),h&&g.jsx(eF,{studioId:e,instructors:l,disciplines:u,timeRanges:f,selectedIds:i,onToggle:p})]})]})]})},nF=e=>{try{return window.localStorage.getItem(e)}catch(t){return Mr(t),null}},rF="STUDIO_ID",PD=e=>{const t=nF(rF);return t===null?e:Object.keys(fn).includes(t)?t:e},Ao=Ei([e=>e.studioSelector],e=>e.studioId),iF={studioId:PD(AI)},Rv=Kn({name:"studioSelector",initialState:iF,reducers:{setStudioId(e,t){e.studioId=t.payload}}}),{setStudioId:Nf}=Rv.actions,sF=e=>{const t=ir(),n=Je(Ao);C.useEffect(()=>{e.studioId?t(Nf(e.studioId)):t(Nf(PD(AI)))},[e.studioId,t]);const[i,o]=C.useState(e.name||""),[l,u]=C.useState(e.instructors||null),[f,p]=C.useState(e.disciplines||null),[h,y]=C.useState(()=>e.timeRanges||us.map(()=>gv)),[_,v]=C.useState(e.maxStatus||"free"),[b,x]=C.useState(e.waitlistAlerts??!1),[D,R]=C.useState(e.watchedClassIds??null),k=C.useCallback(M=>{M!==n&&(t(Nf(M)),u(T=>T&&[]),p(T=>T&&[]))},[t,n]);return{selectedStudioId:n,setSelectedStudioId:k,name:i,setName:o,selectedInstructors:l,setSelectedInstructors:u,selectedDisciplines:f,setSelectedDisciplines:p,timeRanges:h,setTimeRanges:y,maxStatus:_,setMaxStatus:v,waitlistAlerts:b,setWaitlistAlerts:x,watchedClassIds:D,setWatchedClassIds:R}},gy=["Basics","Filters","Schedule","Waitlist","Review"],oF=w.div`
  display: flex;
  flex-direction: column;
  min-height: 0;
  background-color: ${e=>e.theme.colors.mainSurface};
  border: 1px solid ${e=>e.theme.borderColor};
  border-radius: ${e=>e.theme.borderRadius};
`,aF=w.div`
  padding: 24px 24px 0;

  ${Ce`
    padding: 16px 16px 0;
  `}
`,lF=w.h2`
  margin: 0 0 4px;
  font-size: 22px;
  color: ${e=>e.theme.colors.main};
`,cF=w.p`
  margin: 0 0 20px;
  color: ${e=>e.theme.colors.secondary};
  font-size: 14px;
`,uF=w.div`
  padding: 8px 24px 24px;
  flex: 1;
  overflow-y: auto;

  ${Ce`
    padding: 8px 16px 16px;
  `}
`,dF=w.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  padding: 16px 24px;
  border-top: 1px solid ${e=>e.theme.borderColor};
  background-color: ${e=>e.theme.colors.mainSurface};

  ${Ce`
    padding: 12px 16px;
  `}
`,yc=w.button`
  padding: 10px 24px;
  border-radius: ${e=>e.theme.borderRadius};
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s;
  border: 1px solid
    ${e=>e.$primary?"transparent":e.theme.borderColor};
  background-color: ${e=>e.$primary?e.theme.colors.accent:"transparent"};
  color: ${e=>e.$primary?"#fff":e.theme.colors.main};

  &:hover:not(:disabled) {
    filter: brightness(96%);
    box-shadow: rgba(0, 0, 0, 0.08) 0px 2px 8px;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  ${Ce`
    padding: 10px 16px;
    font-size: 13px;
  `}
`,fF=w.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,hF=w.span`
  font-size: 13px;
  color: ${e=>e.$error?e.theme.colors.error:e.theme.colors.secondary};

  ${Ce`
    font-size: 12px;
  `}
`,pF=({alertToEdit:e,onSave:t,onCancel:n})=>{const i=Je(_u),[o,l]=C.useState(0),[u,f]=C.useState(!1),[p,h]=C.useState(),{selectedStudioId:y,setSelectedStudioId:_,name:v,setName:b,selectedInstructors:x,setSelectedInstructors:D,selectedDisciplines:R,setSelectedDisciplines:k,timeRanges:M,setTimeRanges:T,maxStatus:I,setMaxStatus:N,waitlistAlerts:A,setWaitlistAlerts:L,watchedClassIds:U,setWatchedClassIds:H}=sF(e),F=o<gy.length-1,z=o>0,G=o===gy.length-1,V=C.useCallback(()=>{F&&l(X=>X+1)},[F]),te=C.useCallback(()=>{z&&l(X=>X-1)},[z]),ue=C.useCallback(async()=>{if(!y||!i)return;f(!0),h(void 0);const X={id:e.id||null,created:e.created||new Date().getTime(),...v.trim()?{name:v.trim()}:{},studioId:y,instructors:x,disciplines:R,timeRanges:M,maxStatus:I,waitlistAlerts:A,...A&&U!==null?{watchedClassIds:U}:{}};try{X.id?await yD(i,X):await V9(i,X),t()}catch(ne){Mr(ne),h("Something went wrong. Please try again."),f(!1)}},[e.id,e.created,v,y,i,x,R,M,I,A,U,t]),P=!!e.id;return g.jsxs(oF,{children:[g.jsxs(aF,{children:[g.jsx(lF,{children:P?"Edit alert":"New alert"}),g.jsx(cF,{children:P?"Update your alert settings below.":"Set up a new alert in a few quick steps."}),g.jsx(g7,{steps:gy,currentStep:o,onStepClick:l})]}),g.jsxs(uF,{children:[o===0&&g.jsx(iH,{name:v,onNameChange:b,studioId:y,onStudioChange:_,maxStatus:I,onStatusChange:N}),o===1&&g.jsx(l7,{studioId:y,selectedInstructors:x,setSelectedInstructors:D,selectedDisciplines:R,setSelectedDisciplines:k}),o===2&&g.jsx($7,{timeRanges:M,setTimeRanges:T}),o===3&&g.jsx(tF,{studioId:y,waitlistAlerts:A,onWaitlistAlertsChange:L,watchedClassIds:U,onWatchedClassIdsChange:H,selectedInstructors:x,selectedDisciplines:R,timeRanges:M}),o===4&&g.jsx(C7,{name:v,studioId:y,maxStatus:I,selectedInstructors:x,selectedDisciplines:R,timeRanges:M,waitlistAlerts:A,watchedClassIds:U})]}),g.jsxs(dF,{children:[g.jsx("div",{children:z?g.jsx(yc,{type:"button",onClick:te,children:"Back"}):g.jsx(yc,{type:"button",onClick:n,children:"Cancel"})}),g.jsxs(fF,{children:[p&&g.jsx(hF,{$error:!0,children:p}),G?g.jsx(yc,{type:"button",$primary:!0,onClick:ue,disabled:u,children:u?"Saving…":"Save alert"}):g.jsxs(g.Fragment,{children:[P&&g.jsx(yc,{type:"button",onClick:ue,disabled:u,children:u?"Saving…":"Save"}),g.jsx(yc,{type:"button",$primary:!0,onClick:V,children:"Continue"})]})]})]})]})},mF=()=>{const e=Pr(),t=Cs(),n=e.state||{};return g.jsx(pF,{alertToEdit:n,onSave:()=>{t(tt.ALERTS)},onCancel:()=>{t(tt.ALERTS)}})},gF={userId:null,data:{state:"idle"}},$D=Kn({name:"alerts",initialState:gF,reducers:{setAlertsLoading(e,t){return{userId:t.payload,data:{state:"loading"}}},setAlertsData(e,t){return{userId:t.payload.userId,data:{state:"fulfilled",data:t.payload.data}}},setAlertsFailed(e,t){return{userId:t.payload.userId,data:{state:"failed",error:t.payload.error}}}}}),{setAlertsLoading:yF,setAlertsData:wC,setAlertsFailed:EC}=$D.actions,vF=$D.reducer,_F={userId:null,data:{state:"idle"}},UD=Kn({name:"alertPreferences",initialState:_F,reducers:{setAlertPreferencesLoading(e,t){return{userId:t.payload,data:{state:"loading"}}},setAlertPreferencesData(e,t){return{userId:t.payload.userId,data:{state:"fulfilled",data:t.payload.data}}},setAlertPreferencesFailed(e,t){return{userId:t.payload.userId,data:{state:"failed",error:t.payload.error}}}}}),{setAlertPreferencesLoading:bF,setAlertPreferencesData:SF,setAlertPreferencesFailed:CC}=UD.actions,xF=UD.reducer,Eb=e=>{try{return window.localStorage.getItem(e)}catch(t){return Mr(t),null}},Cb=(e,t)=>{try{window.localStorage.setItem(e,t)}catch(n){Mr(n)}},zD=e=>{try{window.localStorage.removeItem(e)}catch(t){Mr(t)}},BD="BOOKABLE_STATUS_FILTERS",Av="DISCIPLINE_FILTERS",Iv="INSTRUCTOR_FILTERS",wF=e=>{const t=Eb(BD);return t===null?e:t.split(";").filter(rz)},EF=e=>{Cb(BD,e.join(";"))},CF=e=>{const t=Eb(Av);return t===null?e:t.split(";").filter(Boolean)},yy=e=>{e.length===0?zD(Av):Cb(Av,e.join(";"))},TF=e=>{const t=Eb(Iv);return t===null?e:t.split(";").filter(Boolean)},TC=e=>{e.length===0?zD(Iv):Cb(Iv,e.join(";"))},RF={selectedBookableStatuses:wF(["free","waitlist"]),selectedInstructors:TF([]),selectedDisciplines:CF([])},HD=Kn({name:"filters",initialState:RF,reducers:{toggleBookableStatus(e,t){e.selectedBookableStatuses.includes(t.payload)?e.selectedBookableStatuses=e.selectedBookableStatuses.filter(n=>n!==t.payload):e.selectedBookableStatuses=[...e.selectedBookableStatuses,t.payload],EF(e.selectedBookableStatuses)},toggleInstructor(e,t){e.selectedInstructors.includes(t.payload)?e.selectedInstructors=e.selectedInstructors.filter(n=>n!==t.payload):e.selectedInstructors=[...e.selectedInstructors,t.payload],TC(e.selectedInstructors)},resetInstructors(e){e.selectedInstructors=[],TC(e.selectedInstructors)},toggleDiscipline(e,t){e.selectedDisciplines.includes(t.payload)?e.selectedDisciplines=e.selectedDisciplines.filter(n=>n!==t.payload):e.selectedDisciplines=[...e.selectedDisciplines,t.payload],yy(e.selectedDisciplines)},setDisciplines(e,t){e.selectedDisciplines=t.payload,yy(e.selectedDisciplines)},resetDisciplines(e){e.selectedDisciplines=[],yy(e.selectedDisciplines)}}}),{toggleBookableStatus:AF,toggleInstructor:IF,resetInstructors:DF,toggleDiscipline:kF,setDisciplines:NF,resetDisciplines:OF}=HD.actions,MF=HD.reducer,LF={userId:null,data:{state:"idle"}},FD=Kn({name:"registeredDevices",initialState:LF,reducers:{setRegisteredDevicesLoading(e,t){return{userId:t.payload,data:{state:"loading"}}},setRegisteredDevicesData(e,t){return{userId:t.payload.userId,data:{state:"fulfilled",data:t.payload.data}}},setRegisteredDevicesFailed(e,t){return{userId:t.payload.userId,data:{state:"failed",error:t.payload.error}}}}}),{setRegisteredDevicesLoading:jF,setRegisteredDevicesData:PF,setRegisteredDevicesFailed:RC}=FD.actions,$F=FD.reducer,UF={state:"idle"},qD=Kn({name:"session",initialState:UF,reducers:{setLoading(e){return{state:"loading"}},setSession(e,t){return{state:"fulfilled",data:t.payload}},removeSession(e){return{state:"fulfilled",data:null}}}}),{setLoading:AC,setSession:zF,removeSession:IC}=qD.actions,BF=qD.reducer,hp=v6({reducer:{alerts:vF,alertPreferences:xF,filters:MF,registeredDevices:$F,session:BF,[kf.reducerPath]:kf.reducer,[Rv.name]:Rv.reducer},middleware:e=>e().concat(kf.middleware)}),VD=C.createContext({state:"idle"}),HF=({children:e,userId:t})=>{const n=ir(),i=Je(l=>l.registeredDevices);C.useEffect(()=>{const l=an;if(!l)return n(RC({userId:t,error:{message:"No database set up"}})),()=>{};const u=hp.getState().registeredDevices;(u.userId!==t||u.data.state!=="fulfilled")&&n(jF(t));const f=Mn(l,`messagingTokens/${t}`),p=Ru(f,h=>{const y=h.val();n(PF({userId:t,data:y||{}}))},h=>{n(RC({userId:t,error:{message:h.message}}))});return()=>p()},[t,n]);const o=i.userId===t?i.data:{state:"loading"};return g.jsx(VD.Provider,{value:o,children:e})},GD=C.createContext({state:"idle"}),FF=({children:e,userId:t})=>{const n=ir(),i=Je(l=>l.alertPreferences);C.useEffect(()=>{const l=an;if(!l)return n(CC({userId:t,error:{message:"No database set up"}})),()=>{};const u=hp.getState().alertPreferences;(u.userId!==t||u.data.state!=="fulfilled")&&n(bF(t));const f=Mn(l,Ti.alertPreferences(t)),p=Ru(f,h=>{const y=h.val();n(SF({userId:t,data:y||{}}))},h=>{n(CC({userId:t,error:{message:h.message}}))});return()=>p()},[t,n]);const o=i.userId===t?i.data:{state:"loading"};return g.jsx(GD.Provider,{value:o,children:e})},qF=({children:e,userId:t})=>{const n=ir(),i=Je(l=>l.alerts);C.useEffect(()=>{const l=an;if(!l)return n(EC({userId:t,error:{message:"No database set up"}})),()=>{};const u=hp.getState().alerts;(u.userId!==t||u.data.state!=="fulfilled")&&n(yF(t));const f=Mn(l,Ti.alerts(t)),p=Ru(f,h=>{const y=h.val();if(!y){n(wC({userId:t,data:[]}));return}const _=Object.entries(y).map(([v,b])=>({...b,timeRanges:new Array(us.length).fill(null).map((x,D)=>b.timeRanges[D]||null),id:v}));n(wC({userId:t,data:_}))},h=>{n(EC({userId:t,error:{message:h.message}}))});return()=>p()},[t,n]);const o=i.userId===t?i.data:{state:"loading"};return g.jsx(mb.Provider,{value:o,children:e})},VF=w.div`
  margin: 0 auto;
  max-width: 960px;
  padding: 16px;

  ${Ce`
    padding: 8px;
  `}
`,GF=w.div`
  overflow: auto;
  height: 100%;
`,WF=w.div`
  background-color: ${e=>e.theme.colors.mainSurface};
  border: 1px solid ${e=>e.theme.borderColor};
  border-radius: ${e=>e.theme.borderRadius};
  padding: 48px 32px;
  text-align: center;
  max-width: 440px;
  margin: 40px auto 0;

  ${Ce`
    padding: 32px 20px;
    margin-top: 16px;
  `}
`,YF=w.div`
  font-size: 36px;
  margin-bottom: 16px;
  line-height: 1;
`,QF=w.h1`
  font-size: 20px;
  font-weight: 600;
  color: ${e=>e.theme.colors.main};
  margin: 0 0 10px;
`,KF=w.p`
  font-size: 15px;
  color: ${e=>e.theme.colors.secondary};
  line-height: 1.55;
  margin: 0 0 24px;
`,XF=w(Ts)`
  display: inline-block;
  padding: 10px 28px;
  background-color: ${e=>e.theme.colors.accent};
  color: #fff;
  font-size: 15px;
  font-weight: 500;
  border-radius: ${e=>e.theme.borderRadius};
  text-decoration: none;
  transition: filter 0.15s;

  &:hover {
    filter: brightness(94%);
  }
`,ZF=w.p`
  font-size: 14px;
  color: ${e=>e.theme.colors.secondary};
  text-align: center;
  padding: 32px 0;
  margin: 0;
`,JF=({children:e})=>{const t=Je(Ja);return t.state==="loading"?g.jsx(ZF,{children:"Loading…"}):t.state!=="fulfilled"||!t.data?g.jsxs(WF,{children:[g.jsx(YF,{children:"🔔"}),g.jsx(QF,{children:"Sign in to use Alerts"}),g.jsx(KF,{children:"Track class availability and get push notifications when a spot opens up for the classes you care about."}),g.jsx(XF,{to:tt.SIGN_IN,children:"Sign in"})]}):e(t.data.id)},eq=e=>g.jsx(ms,{children:g.jsx(GF,{children:g.jsx(VF,{children:g.jsx(JF,{...e})})})}),tq=({userId:e})=>g.jsx(qF,{userId:e,children:g.jsx(FF,{userId:e,children:g.jsx(HF,{userId:e,children:g.jsx(h2,{})})})}),nq=()=>g.jsx(eq,{children:e=>g.jsx(tq,{userId:e})}),DC=async(e,t)=>{const n=an;if(!n)throw new Error("No Firebase database connection to use");await TI(Mn(n,Ti.alertPreferences(e)),t)},rq=w.input`
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
`,iq=w.div`
  width: 40px;
  height: 22px;
  border-radius: 11px;
  background-color: ${e=>e.$checked?e.theme.colors.accent:e.theme.colors.secondarySurface};
  border: 1px solid
    ${e=>e.$checked?e.theme.colors.accent:e.theme.borderColor};
  transition:
    background-color 0.2s,
    border-color 0.2s;
  position: relative;
  flex-shrink: 0;
`,sq=w.div`
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background-color: white;
  position: absolute;
  top: 2px;
  left: ${e=>e.$checked?"20px":"2px"};
  transition: left 0.2s;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
`,oq=w.label`
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  position: relative;
`,WD=({id:e,checked:t,onChange:n,label:i,"aria-label":o})=>g.jsxs(oq,{htmlFor:e,children:[g.jsx(rq,{id:e,type:"checkbox",checked:t,"aria-label":o??i,onChange:l=>n(l.target.checked)}),g.jsx(iq,{$checked:t,children:g.jsx(sq,{$checked:t})}),i&&g.jsx("span",{children:i})]}),aq=w.form`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,lq=w.div`
  display: flex;
  align-items: center;
  gap: 12px;

  ${Ce`
    flex-direction: column;
    align-items: stretch;
  `}
`,cq=w.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,uq=w.label`
  font-size: 13px;
  font-weight: 500;
  color: ${e=>e.theme.colors.main};
`,dq=w.input`
  ${xr}
  padding: 8px 12px;
  font-family: inherit;
  font-size: 14px;
  color: ${e=>e.theme.colors.main};
  background-color: ${e=>e.theme.colors.mainSurface};
  width: 80px;

  &:focus {
    outline: none;
    border-color: ${e=>e.theme.colors.accent};
  }

  ${Ce`
    width: 100%;
  `}
`,fq=w.span`
  font-size: 12px;
  color: ${e=>e.theme.colors.secondary};
`,hq=w.button`
  padding: 8px 20px;
  border: 1px solid
    ${e=>e.$saved?e.theme.colors.status.free.text:e.theme.colors.accent};
  border-radius: ${e=>e.theme.borderRadius};
  background-color: ${e=>e.$saved?e.theme.colors.status.free.bg:e.theme.colors.accent};
  color: ${e=>e.$saved?e.theme.colors.status.free.text:"#fff"};
  font-family: inherit;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.15s;
  flex-shrink: 0;

  &:hover:not(:disabled) {
    filter: brightness(92%);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  ${Ce`
    padding: 10px 20px;
  `}
`,pq=w.p`
  margin: 0;
  font-size: 14px;
  color: ${e=>e.theme.colors.secondary};
  text-align: center;
  padding: 16px;
`,mq=w.p`
  margin: 0;
  font-size: 14px;
  color: ${e=>e.theme.colors.error};
  text-align: center;
  padding: 16px;
`,gq=w.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid ${e=>e.theme.borderColor};
  margin-bottom: 4px;
`,yq=w.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`,vq=w.span`
  font-size: 13px;
  font-weight: 500;
  color: ${e=>e.theme.colors.main};
`,_q=w.span`
  font-size: 12px;
  color: ${e=>e.theme.colors.secondary};
`,bq=({alertPreferences:e})=>{const t=Je(_u),[n,i]=C.useState(e.notificationDelayMin||5),[o,l]=C.useState(!1),[u,f]=C.useState(!1),p=!!e.pauseAll,h=C.useCallback(async _=>{if(_.preventDefault(),!!t){l(!0),f(!1);try{await DC(t,{lastUpdated:new Date().getTime(),notificationDelayMin:n}),f(!0),setTimeout(()=>f(!1),2e3)}catch{}finally{l(!1)}}},[t,n]),y=C.useCallback(async _=>{t&&await DC(t,{pauseAll:!_})},[t]);return g.jsxs(g.Fragment,{children:[g.jsxs(gq,{children:[g.jsxs(yq,{children:[g.jsx(vq,{children:"Enable all notifications"}),g.jsx(_q,{children:"Globally pause or resume notifications for all alerts"})]}),g.jsx(WD,{id:"pause-all-toggle",checked:!p,onChange:y,"aria-label":p?"Resume all notifications":"Pause all notifications"})]}),g.jsxs(aq,{onSubmit:h,children:[g.jsxs(cq,{children:[g.jsx(uq,{htmlFor:"delay-input",children:"Cooldown (minutes)"}),g.jsx(fq,{children:"Minimum delay between consecutive alert notifications"})]}),g.jsxs(lq,{children:[g.jsx(dq,{id:"delay-input",type:"number",min:0,value:n,onChange:_=>{const v=parseInt(_.target.value,10);Number.isNaN(v)||i(v)}}),g.jsx(hq,{type:"submit",disabled:o,$saved:u,children:o?"Saving…":u?"Saved ✓":"Save"})]})]})]})},Sq=()=>{const e=C.useContext(GD);return e.state==="idle"||e.state==="loading"?g.jsx(pq,{children:"Loading preferences…"}):e.state==="failed"?g.jsx(mq,{children:"Failed to load preferences."}):g.jsx(bq,{alertPreferences:e.data},e.data.lastUpdated)},xq=e=>{if(!e)return"Unknown device";const t=wq(e),n=Eq(e);return t&&n?`${t} on ${n}`:t||n||"Unknown device"},wq=e=>{if(e.includes("Edg/"))return"Edge";if(e.includes("OPR/")||e.includes("Opera"))return"Opera";if(e.includes("CriOS"))return"Chrome";if(e.includes("FxiOS"))return"Firefox";if(e.includes("Chrome/")&&!e.includes("Chromium"))return"Chrome";if(e.includes("Firefox/"))return"Firefox";if(e.includes("Safari/")&&!e.includes("Chrome"))return"Safari"},Eq=e=>{if(/iPhone/.test(e))return"iPhone";if(/iPad/.test(e))return"iPad";if(/iPod/.test(e))return"iPod";if(/Android/.test(e))return"Android";if(/CrOS/.test(e))return"ChromeOS";if(/Mac OS X|Macintosh/.test(e))return"macOS";if(/Windows/.test(e))return"Windows";if(/Linux/.test(e))return"Linux"},Cq=w.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
`,Tq=w.li`
  ${xr}
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  transition: box-shadow 0.15s;

  &:hover {
    box-shadow: rgba(0, 0, 0, 0.06) 0px 2px 12px;
  }

  ${Ce`
    flex-wrap: wrap;
    padding: 10px 12px;
    gap: 8px;
  `}
`,Rq=w.span`
  font-size: 20px;
  flex-shrink: 0;
`,Aq=w.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  flex: 1;
`,Iq=w.span`
  font-weight: 500;
  font-size: 14px;
  color: ${e=>e.theme.colors.main};
  display: flex;
  align-items: center;
  gap: 6px;
`,Dq=w.span`
  padding: 1px 6px;
  border-radius: 10px;
  font-size: 10px;
  font-weight: 600;
  background-color: ${e=>e.theme.colors.accent}14;
  color: ${e=>e.theme.colors.accent};
`,kq=w.span`
  font-size: 12px;
  color: ${e=>e.theme.colors.secondary};
`,Nq=w.button`
  padding: 6px 12px;
  border: 1px solid ${e=>e.theme.borderColor};
  border-radius: ${e=>e.theme.borderRadius};
  background: none;
  font-family: inherit;
  font-size: 12px;
  color: ${e=>e.theme.colors.secondary};
  cursor: pointer;
  transition: all 0.15s;
  white-space: nowrap;
  flex-shrink: 0;

  &:hover {
    border-color: ${e=>e.theme.colors.error};
    color: ${e=>e.theme.colors.error};
  }

  ${Ce`
    margin-left: auto;
  `}
`,Oq=w.p`
  margin: 0;
  font-size: 14px;
  color: ${e=>e.theme.colors.secondary};
  text-align: center;
  padding: 16px;
`,Mq=w.p`
  margin: 0;
  font-size: 14px;
  color: ${e=>e.theme.colors.secondary};
  text-align: center;
  padding: 16px;
`,Lq=w.p`
  margin: 0;
  font-size: 14px;
  color: ${e=>e.theme.colors.error};
  text-align: center;
  padding: 16px;
`,jq=e=>e?/iPhone|iPad|iPod/i.test(e)||/Android/i.test(e)?"📱":/Windows/i.test(e)||/Macintosh|Mac OS/i.test(e)?"💻":/Linux/i.test(e)?"🖥️":"💻":"💻",Pq=C.memo(({deviceToken:e,device:t,isCurrentDevice:n,onDelete:i})=>{const o=C.useMemo(()=>{const f=new Date(t.timestamp).getFullYear()===new Date().getFullYear();return new Intl.DateTimeFormat(void 0,{month:"short",day:"numeric",hour:"numeric",minute:"numeric",...f?{}:{year:"numeric"}}).format(t.timestamp)},[t.timestamp]),l=xq(t.userAgent);return g.jsxs(Tq,{children:[g.jsx(Rq,{children:jq(t.userAgent)}),g.jsxs(Aq,{children:[g.jsxs(Iq,{children:[l,n&&g.jsx(Dq,{children:"This device"})]}),g.jsxs(kq,{children:["Last active ",o]})]}),g.jsx(Nq,{type:"button",onClick:()=>i(e),"aria-label":`Remove ${l}`,children:"Remove"})]})}),$q=({devices:e})=>{const n=C.useContext(bu).token,i=Je(_u),o=C.useCallback(l=>{i&&DI(i,l).catch(console.error)},[i]);return e.length===0?g.jsx(Oq,{children:"No devices registered for push notifications yet."}):g.jsx(Cq,{children:e.map(([l,u])=>g.jsx(Pq,{deviceToken:l,device:u,isCurrentDevice:n!==void 0?l===n:u.userAgent!==void 0&&u.userAgent===navigator.userAgent,onDelete:o},l))})},Uq=()=>{const e=C.useContext(VD),t=C.useMemo(()=>e.state==="fulfilled"?Object.entries(e.data).sort(([,n],[,i])=>i.timestamp-n.timestamp):[],[e]);return e.state==="idle"||e.state==="loading"?g.jsx(Mq,{children:"Loading devices…"}):e.state==="failed"?g.jsx(Lq,{children:"Failed to load devices. Please try again."}):g.jsx($q,{devices:t})},zq=async(e,t)=>{const n=an;if(!n)throw new Error("No Firebase database connection to use");await CI(Mn(n,Ti.alert(e,t)))},kC=(e,t,n)=>!e||e.length===0?t:e.length===1?e[0]:e.length===2?`${e[0]} or ${e[1]}`:`${e.length} ${n}`,Bq=(e,t)=>{const n=kC(e,"Any Class","Disciplines"),i=kC(t,"Any Instructor","Instructors");return`${n} with ${i}`},Hq=w.li`
  ${xr}
  padding: 16px;
  transition: box-shadow 0.15s;
  opacity: ${e=>e.$disabled?.55:1};

  &:hover {
    box-shadow: rgba(0, 0, 0, 0.06) 0px 2px 12px;
  }

  ${Ce`
    padding: 12px;
  `}
`,Fq=w.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;

  ${Ce`
    flex-direction: column;
    gap: 8px;
  `}
`,qq=w.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
`,Vq=w.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
`,Gq=w.span`
  font-weight: 600;
  font-size: 15px;
  color: ${e=>e.theme.colors.main};
`,Wq=w.span`
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 11px;
  font-weight: 500;
  background-color: ${e=>e.$status==="free"?e.theme.colors.status.free.bg:e.$status==="waitlist"?e.theme.colors.status.waitlist.bg:`${e.theme.colors.error}20`};
  color: ${e=>e.$status==="free"?e.theme.colors.status.free.text:e.$status==="waitlist"?e.theme.colors.status.waitlist.text:e.theme.colors.error};
`,Yq=w.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  font-size: 13px;
  color: ${e=>e.theme.colors.secondary};
`,Qq=w.div`
  display: flex;
  gap: 4px;
  flex-wrap: wrap;
  margin-top: 2px;
`,Kq=w.span`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  font-weight: 500;
  background-color: ${e=>e.$active?`${e.theme.colors.accent}12`:e.theme.colors.secondarySurface};
  color: ${e=>e.$active?e.theme.colors.accent:e.theme.colors.secondary};
  border: 1px solid
    ${e=>e.$active?`${e.theme.colors.accent}40`:"transparent"};
`,Xq=w.div`
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;

  ${Ce`
    align-self: flex-end;
  `}
`,Zq=w.div`
  position: relative;
  flex-shrink: 0;
`,Jq=w.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: 1px solid ${e=>e.theme.borderColor};
  border-radius: ${e=>e.theme.borderRadius};
  background: none;
  cursor: pointer;
  color: ${e=>e.theme.colors.secondary};
  transition: all 0.15s;
  padding: 0;

  &:hover {
    border-color: ${e=>e.theme.colors.accent};
    color: ${e=>e.theme.colors.accent};
  }
`,eV=w.ul`
  position: fixed;
  top: ${e=>e.$top}px;
  right: ${e=>e.$right}px;
  background: ${e=>e.theme.colors.mainSurface};
  border: 1px solid ${e=>e.theme.borderColor};
  border-radius: ${e=>e.theme.borderRadius};
  padding: 4px 0;
  margin: 0;
  list-style: none;
  min-width: 130px;
  z-index: 1000;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
`,Of=w.button`
  display: block;
  width: 100%;
  padding: 8px 14px;
  background: none;
  border: none;
  font-family: inherit;
  font-size: 13px;
  text-align: left;
  color: ${e=>e.theme.colors.main};
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.1s;

  &:hover {
    background: ${e=>e.theme.colors.secondarySurface};
  }
`,tV=w(Of)`
  color: ${e=>e.theme.colors.error};
`,nV=w.li`
  height: 1px;
  background: ${e=>e.theme.borderColor};
  margin: 4px 0;
`,rV=w.div`
  padding: 10px 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,iV=w.p`
  margin: 0;
  font-size: 13px;
  color: ${e=>e.theme.colors.main};
  white-space: nowrap;
`,sV=w.div`
  display: flex;
  gap: 6px;
`,oV=w.button`
  flex: 1;
  padding: 5px 10px;
  border: 1px solid ${e=>e.theme.borderColor};
  border-radius: ${e=>e.theme.borderRadius};
  background: none;
  font-family: inherit;
  font-size: 12px;
  color: ${e=>e.theme.colors.secondary};
  cursor: pointer;
  transition: all 0.1s;

  &:hover {
    border-color: ${e=>e.theme.colors.main};
    color: ${e=>e.theme.colors.main};
  }
`,aV=w.button`
  flex: 1;
  padding: 5px 10px;
  border: 1px solid ${e=>e.theme.colors.error};
  border-radius: ${e=>e.theme.borderRadius};
  background: ${e=>e.theme.colors.error};
  font-family: inherit;
  font-size: 12px;
  color: #fff;
  cursor: pointer;
  transition: opacity 0.1s;

  &:hover {
    opacity: 0.85;
  }
`,lV=w.span`
  font-size: 11px;
  color: ${e=>e.theme.colors.secondary};
  margin-top: 4px;
`,cV={free:{label:"Open spots",title:"Only alerts when a class has open spots available to book"},waitlist:{label:"Waitlist",title:"Alerts when a class has open spots or waitlist availability"},full:{label:"Any",title:"Alerts regardless of availability status"}},uV=e=>cV[e]||{label:e,title:""},dV=C.memo(({alert:e,onDuplicate:t,onEdit:n})=>{const i=Cs(),o=Je(_u),l=!!e.disabled,[u,f]=C.useState(!1),[p,h]=C.useState(!1),[y,_]=C.useState({top:0,right:0}),v=C.useRef(null),b=C.useRef(null),x=C.useCallback(()=>{o&&yD(o,{...e,disabled:!l})},[o,e,l]),D=C.useCallback(()=>{f(!1),h(!1)},[]);C.useLayoutEffect(()=>{if(!u||!v.current)return;const U=v.current.getBoundingClientRect();_({top:U.bottom+4,right:window.innerWidth-U.right})},[u]),C.useEffect(()=>{if(!u)return;const U=z=>{z.key==="Escape"&&D()},H=z=>{if(!(z.target instanceof Node))return D();!v.current?.contains(z.target)&&!b.current?.contains(z.target)&&D()},F=setTimeout(()=>{document.addEventListener("keydown",U),document.addEventListener("click",H,!0)},0);return()=>{clearTimeout(F),document.removeEventListener("keydown",U),document.removeEventListener("click",H,!0)}},[u,D]);const{data:R}=wb(e.studioId),{data:k}=xb(e.studioId),M=C.useMemo(()=>{const H=new Date(e.created).getFullYear()===new Date().getFullYear();return new Intl.DateTimeFormat(void 0,{month:"short",day:"numeric",...H?{}:{year:"numeric"}}).format(e.created)},[e.created]),T=C.useMemo(()=>new Map(R?.map(U=>[U.id,U.name])),[R]),I=C.useMemo(()=>new Map(k?.map(U=>[U.id,U.name])),[k]),N=C.useMemo(()=>{if(e.name)return e.name;const U=rs(e.instructors)&&R?e.instructors.map(F=>T.get(F)).filter(F=>!!F):null,H=rs(e.disciplines)&&k?e.disciplines.map(F=>I.get(F)).filter(F=>!!F):null;return Bq(H,U)},[e.name,e.instructors,e.disciplines,R,k,T,I]),A=fn[e.studioId]?.location||e.studioId||"No studio",L=uV(e.maxStatus);return g.jsx(Hq,{$disabled:l,children:g.jsxs(Fq,{children:[g.jsxs(qq,{children:[g.jsxs(Vq,{children:[g.jsx(Gq,{children:N}),g.jsx(Wq,{$status:e.maxStatus,title:L.title,children:L.label})]}),g.jsx(Yq,{children:A}),g.jsx(Qq,{children:us.map((U,H)=>g.jsx(Kq,{$active:!!e.timeRanges[H],title:e.timeRanges[H]?`${U}: monitoring enabled`:`${U}: not monitored`,children:U.charAt(0)},U))}),g.jsxs(lV,{children:["Created ",M]})]}),g.jsxs(Xq,{children:[g.jsx(WD,{id:`toggle-${e.id}`,checked:!l,onChange:x,"aria-label":l?"Enable alert":"Disable alert"}),g.jsxs(Zq,{children:[g.jsx(Jq,{ref:v,type:"button","aria-label":"More options","aria-expanded":u,"aria-haspopup":"menu",onClick:()=>f(U=>!U),children:g.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"currentColor",children:[g.jsx("circle",{cx:"8",cy:"3",r:"1.5"}),g.jsx("circle",{cx:"8",cy:"8",r:"1.5"}),g.jsx("circle",{cx:"8",cy:"13",r:"1.5"})]})}),u&&NT.createPortal(g.jsxs(eV,{ref:b,role:"menu",$top:y.top,$right:y.right,children:[g.jsx("li",{children:g.jsx(Of,{type:"button",role:"menuitem",onClick:()=>{D(),i(oz(e.id))},children:"Test"})}),g.jsx("li",{children:g.jsx(Of,{type:"button",role:"menuitem",onClick:()=>{D(),n(e)},children:"Edit"})}),g.jsx("li",{children:g.jsx(Of,{type:"button",role:"menuitem",onClick:()=>{D(),t(e)},children:"Duplicate"})}),g.jsx(nV,{}),p?g.jsx("li",{children:g.jsxs(rV,{children:[g.jsx(iV,{children:"Delete this alert?"}),g.jsxs(sV,{children:[g.jsx(oV,{type:"button",onClick:()=>h(!1),children:"Cancel"}),g.jsx(aV,{type:"button",onClick:()=>{D(),o&&zq(o,e.id)},children:"Delete"})]})]})}):g.jsx("li",{children:g.jsx(tV,{type:"button",role:"menuitem",onClick:()=>h(!0),children:"Delete"})})]}),document.body)]})]})]})})}),fV=w.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
`,hV=({alerts:e,onDuplicate:t,onEdit:n})=>g.jsx(fV,{children:e.map(i=>g.jsx(dV,{alert:i,onDuplicate:t,onEdit:n},i.id))}),pV=w.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px 0;

  ${Ce`
    padding: 16px 16px 0;
  `}
`,mV=w.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,gV=w.h2`
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  color: ${e=>e.theme.colors.main};
`,yV=w.p`
  margin: 0;
  font-size: 14px;
  color: ${e=>e.theme.colors.secondary};
`,vV=w.button`
  padding: 8px 20px;
  border: none;
  border-radius: ${e=>e.theme.borderRadius};
  background-color: ${e=>e.theme.colors.accent};
  color: #fff;
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: filter 0.15s;

  &:hover {
    filter: brightness(92%);
  }

  ${Ce`
    padding: 8px 14px;
    font-size: 13px;
  `}
`,_V=w.div`
  padding: 16px 24px 24px;

  ${Ce`
    padding: 12px 16px 16px;
  `}
`,bV=w.p`
  margin: 0;
  padding: 24px;
  text-align: center;
  color: ${e=>e.theme.colors.secondary};
  font-size: 14px;
`,SV=w.p`
  margin: 0;
  padding: 24px;
  text-align: center;
  color: ${e=>e.theme.colors.error};
  font-size: 14px;
`,xV=({onAdd:e,onEdit:t,onDuplicate:n})=>{const i=C.useContext(mb),o=i.state==="loading"||i.state==="idle",l=i.state==="failed",u=i.state==="fulfilled"?i.data:[];return g.jsxs(g.Fragment,{children:[g.jsxs(pV,{children:[g.jsxs(mV,{children:[g.jsx(gV,{children:"Alerts"}),g.jsx(yV,{children:o?"Loading your alerts…":l?"Something went wrong":u.length===0?"You haven't created any alerts yet":`${u.length} alert${u.length===1?"":"s"}`})]}),!o&&!l&&g.jsx(vV,{type:"button",onClick:e,children:"+ New alert"})]}),g.jsxs(_V,{children:[o&&g.jsx(bV,{children:"Loading…"}),l&&g.jsx(SV,{children:"Failed to load your alerts. Please refresh and try again."}),!o&&!l&&u.length===0&&g.jsx(TV,{onAdd:e}),!o&&!l&&u.length>0&&g.jsx(hV,{alerts:u,onEdit:t,onDuplicate:n})]})]})},wV=w.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 32px 16px;
`,EV=w.p`
  margin: 0;
  font-size: 15px;
  color: ${e=>e.theme.colors.secondary};
  text-align: center;
`,CV=w.button`
  padding: 10px 24px;
  border: 1px solid ${e=>e.theme.colors.accent};
  border-radius: ${e=>e.theme.borderRadius};
  background: none;
  color: ${e=>e.theme.colors.accent};
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s;

  &:hover {
    background-color: ${e=>e.theme.colors.accent}0a;
  }
`,TV=({onAdd:e})=>g.jsxs(wV,{children:[g.jsx(EV,{children:"Create your first alert to get notified when classes become available."}),g.jsx(CV,{type:"button",onClick:e,children:"Create an alert"})]}),RV=w.button`
  padding: 1.5em;
  max-width: 300px;
  width: 100%;
  line-height: 0;
  border: 0;
  font-family: inherit;
  background-color: ${e=>e.theme.colors.accent};
  border-radius: ${e=>e.theme.borderRadius};
  text-transform: uppercase;
  color: #fff;
  cursor: pointer;
  &:hover {
    filter: brightness(96%);
    box-shadow: rgba(0, 0, 0, 0.16) 0px 2px 8px 0px;
  }
`;w.button`
  padding: 1.5em;
  max-width: 300px;
  width: 100%;
  line-height: 0;
  font-family: inherit;
  border-color: ${e=>e.theme.colors.accent};
  border-style: solid;
  border-width: 1px;
  background-color: transparent;
  border-radius: ${e=>e.theme.borderRadius};
  text-transform: uppercase;
  color: ${e=>e.theme.colors.accent};
  cursor: pointer;
  &:hover {
    filter: brightness(96%);
    box-shadow: rgba(0, 0, 0, 0.16) 0px 2px 8px 0px;
  }
`;const AV=w.div`
  background-color: ${e=>e.theme.colors.mainSurface};
  border: 1px solid ${e=>e.theme.borderColor};
  border-radius: ${e=>e.theme.borderRadius};
  padding: 16px;
`,IV=()=>["iPad Simulator","iPhone Simulator","iPod Simulator","iPad","iPhone","iPod"].includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"ontouchend"in document||/iPad|iPhone|iPod/.test(navigator.userAgent),vy=w(AV)`
  margin-bottom: 1em;
`,DV=w(RV)`
  margin-top: 1em;
`,NC=w.h2`
  color: ${e=>e.theme.colors.accent};
`,kV=()=>{const[e,t]=C.useState(window.Notification?window.Notification.permission:void 0),{refreshToken:n}=C.useContext(bu),i=IV(),o=!!navigator.standalone||window.matchMedia("(display-mode: standalone)").matches,l=C.useCallback(()=>{window.Notification&&typeof window.Notification.requestPermission=="function"&&window.Notification.requestPermission().then(u=>{t(u),u==="granted"&&n()}).catch(u=>{console.error(u),Mr(u)})},[n]);return i&&!o?g.jsxs(vy,{children:[g.jsx(NC,{children:"Installation Required"}),g.jsx("p",{children:"To receive notifications on iOS, you must first add this app to your home screen. Tap the share button in Safari and select “Add to Home Screen”, then open the app from there."})]}):e===void 0||!("serviceWorker"in navigator)?g.jsxs(vy,{children:[g.jsx(NC,{children:"Unsupported Browser"}),g.jsx("p",{children:"This browser does not support sending you notifications in the background. Alerts for new classes will only display if you keep this tab open."})]}):e!=="granted"?g.jsxs(vy,{children:[g.jsx("h2",{children:"Grant notification permissions"}),g.jsx("p",{children:"In order to get notified when any of your alerts trigger, you need to grant permission to send notifications"}),g.jsx(DV,{type:"button",onClick:l,children:"Grant Permission"})]}):null},NV=w.div`
  display: flex;
  flex-direction: column;
  gap: 24px;

  ${Ce`
    gap: 16px;
  `}
`,_y=w.section`
  background-color: ${e=>e.theme.colors.mainSurface};
  border: 1px solid ${e=>e.theme.borderColor};
  border-radius: ${e=>e.theme.borderRadius};
  overflow: hidden;
`,OC=w.div`
  padding: 20px 24px 0;

  ${Ce`
    padding: 16px 16px 0;
  `}
`,MC=w.h2`
  margin: 0 0 4px;
  font-size: 20px;
  font-weight: 600;
  color: ${e=>e.theme.colors.main};
`,LC=w.p`
  margin: 0;
  font-size: 14px;
  color: ${e=>e.theme.colors.secondary};
`,jC=w.div`
  padding: 16px 24px 24px;

  ${Ce`
    padding: 12px 16px 16px;
  `}
`,OV=()=>{const e=Cs();return g.jsxs(NV,{children:[g.jsx(_y,{children:g.jsx(xV,{onAdd:()=>{e(tt.ALERTS_EDITOR,{state:{}})},onEdit:t=>{e(tt.ALERTS_EDITOR,{state:t})},onDuplicate:t=>{e(tt.ALERTS_EDITOR,{state:{...t,id:void 0,created:void 0}})}})}),g.jsxs(_y,{children:[g.jsxs(OC,{children:[g.jsx(MC,{children:"Preferences"}),g.jsx(LC,{children:"Control how often you receive alert notifications."})]}),g.jsx(jC,{children:g.jsx(Sq,{})})]}),g.jsxs(_y,{children:[g.jsxs(OC,{children:[g.jsx(MC,{children:"Devices"}),g.jsx(LC,{children:"Devices registered to receive push notifications. Removed devices will re-register on their next visit."})]}),g.jsxs(jC,{children:[g.jsx(kV,{}),g.jsx(Uq,{})]})]})]})},MV=w.button.attrs({"aria-label":"Close",type:"button"})`
  position: relative;
  width: 50px;
  height: 50px;
  font-size: 0;
  cursor: pointer;
  background: none;
  border: none;
  padding: 0;

  &:before,
  &:after {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 2px;
    height: 20px;
    background-color: ${e=>e.theme.colors.main};
    transform-origin: top left;
    content: "";
  }

  &:before {
    transform: rotate(45deg) translate(-50%, -50%);
  }

  &:after {
    transform: rotate(-45deg) translate(-50%, -50%);
  }
`,LV=()=>{const e=Je(i=>i.filters.selectedBookableStatuses),t=ir(),n=C.useCallback(i=>{t(AF(i))},[t]);return{bookableStatuses:e,toggleBookableStatus:n}},YD=w.ul`
  list-style: none;
  margin: 0;
  padding: 0 0 8px;
`,QD=w.li`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 16px;
  cursor: pointer;
  transition: background-color 0.1s;

  ${e=>e.$checked?Gt`
          background-color: ${e.theme.colors.accent}08;
        `:Gt`
          &:hover {
            background-color: ${t=>t.theme.colors.hoverSurface};
          }
        `}
`,Tb=w.span`
  width: 16px;
  height: 16px;
  border-radius: 4px;
  border: 2px solid
    ${e=>e.$checked?e.theme.colors.accent:e.theme.borderColor};
  background-color: ${e=>e.$checked?e.theme.colors.accent:"transparent"};
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  transition:
    border-color 0.1s,
    background-color 0.1s;

  &::after {
    content: "";
    width: 8px;
    height: 5px;
    border-left: 2px solid #fff;
    border-bottom: 2px solid #fff;
    transform: rotate(-45deg) translateY(-1px);
    opacity: ${e=>e.$checked?1:0};
    transition: opacity 0.1s;
  }
`,KD=w.span`
  font-size: 14px;
  color: ${e=>e.theme.colors.main};
`,Uc=w.p`
  font-size: 14px;
  color: ${e=>e.theme.colors.secondary};
  padding: 8px 16px 16px;
  margin: 0;
`,jV=w.button`
  cursor: pointer;
  color: ${e=>e.theme.colors.accent};
  font-size: 12px;
  background: none;
  border: none;
  padding: 0;
  font-family: inherit;

  &:hover {
    text-decoration: underline;
  }
`,PV=w.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px 8px;
`,$V=w.h3`
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: ${e=>e.theme.colors.secondary};
  margin: 0;
`,pp=({label:e,onReset:t,children:n})=>g.jsxs(PV,{children:[g.jsx($V,{children:e}),t&&g.jsx(jV,{type:"button",onClick:t,children:"Reset"}),n]}),UV=w.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding: 0 16px 16px;
`,zV=w.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px 5px 10px;
  border-width: 1.5px;
  border-style: solid;
  border-radius: 20px;
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: box-shadow 0.1s;

  ${e=>e.$active?Gt`
          border-color: ${e.$color};
          background-color: ${e.$color}14;
          color: ${e.$color};
        `:Gt`
          border-color: ${e.theme.borderColor};
          background-color: transparent;
          color: ${e.theme.colors.secondary};

          &:hover {
            background-color: ${e.theme.colors.hoverSurface};
          }
        `}
`,BV=w(Tb)`
  box-sizing: border-box;
  width: 14px;
  height: 14px;
  border-width: 1.5px;
  border-color: currentColor;
  background-color: ${e=>e.$checked?"currentColor":"transparent"};

  &::after {
    box-sizing: border-box;
    width: 8px;
    height: 5px;
    border-color: ${e=>e.theme.colors.mainSurface};
  }
`,HV=()=>{const{bookableStatuses:e,toggleBookableStatus:t}=LV(),n=Zv(),i=[{label:"Free",status:"free",color:n.colors.status.free.text},{label:"Waitlist",status:"waitlist",color:n.colors.status.waitlist.text},{label:"Full",status:"full",color:n.colors.secondary}];return g.jsxs("fieldset",{style:{border:"none",margin:0,padding:0},children:[g.jsx("legend",{style:{padding:0,width:"100%"},children:g.jsx(pp,{label:"Status"})}),g.jsx(UV,{children:i.map(o=>{const l=e.includes(o.status);return g.jsxs(zV,{type:"button",$active:l,$color:o.color,onClick:()=>t(o.status),"aria-pressed":l,children:[g.jsx(BV,{$checked:l,"aria-hidden":!0}),o.label]},o.status)})})]})},FV=()=>{const e=Je(i=>i.filters.selectedDisciplines),t=ir(),n=C.useCallback(i=>{t(kF(i))},[t]);return{selectedDisciplines:e,toggleDiscipline:n}},qV=({discipline:e,checked:t,onClick:n})=>g.jsxs(QD,{$checked:t,onClick:n,role:"checkbox","aria-checked":t,children:[g.jsx(Tb,{$checked:t}),g.jsx(Sh,{discipline:e,size:24}),g.jsx(KD,{children:e.name})]}),VV=()=>{const e=Je(Ao),{currentData:t,isLoading:n,error:i}=xb(e),{selectedDisciplines:o,toggleDiscipline:l}=FV(),u=ir(),f=C.useRef(o);return C.useEffect(()=>{const p=f.current;if(!t||p.length===0)return;const h=new Set(t.map(_=>_.id)),y=p.filter(_=>h.has(_));y.length<p.length&&u(NF(y))},[t,u]),i&&!n?g.jsx(Uc,{children:"Failed to load disciplines"}):!t||n?g.jsx(Uc,{children:"Loading…"}):g.jsx(YD,{children:t.map((p,h)=>g.jsx(qV,{discipline:p,checked:o.includes(p.id),onClick:()=>l(p.id)},h))})},GV=()=>{const e=Je(n=>n.filters.selectedDisciplines.length>0),t=ir();return g.jsxs("div",{children:[g.jsx(pp,{label:"Disciplines",onReset:e?()=>t(OF()):void 0}),g.jsx(VV,{})]})},WV=()=>{const e=Je(i=>i.filters.selectedInstructors),t=ir(),n=C.useCallback(i=>{t(IF(i))},[t]);return{selectedInstructors:e,toggleInstructor:n}},YV=w.div`
  padding: 0 16px 8px;
`,QV=w.div`
  position: relative;
  display: flex;
  align-items: center;
`,KV=w.svg`
  position: absolute;
  left: 10px;
  color: ${e=>e.theme.colors.secondary};
  pointer-events: none;
`,XV=w.input`
  ${xr}
  width: 100%;
  box-sizing: border-box;
  padding: 8px 32px;
  font-family: inherit;
  font-size: 14px;
  background-color: ${e=>e.theme.colors.mainSurface};
  color: ${e=>e.theme.colors.main};

  &::placeholder {
    color: ${e=>e.theme.colors.secondary};
  }

  &:focus {
    outline: none;
    border-color: ${e=>e.theme.colors.accent};
  }

  /* The native clear affordance duplicates our own button. */
  &::-webkit-search-cancel-button,
  &::-webkit-search-decoration {
    -webkit-appearance: none;
    appearance: none;
  }
`,ZV=w.button`
  position: absolute;
  right: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2px;
  background: none;
  border: none;
  cursor: pointer;
  color: ${e=>e.theme.colors.secondary};

  &:hover {
    color: ${e=>e.theme.colors.main};
  }
`,JV=({label:e,placeholder:t,value:n,onChange:i})=>g.jsx(YV,{children:g.jsxs(QV,{children:[g.jsxs(KV,{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none","aria-hidden":"true",children:[g.jsx("circle",{cx:"7",cy:"7",r:"4.5",stroke:"currentColor",strokeWidth:"1.5"}),g.jsx("path",{d:"M10.5 10.5L14 14",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]}),g.jsx(XV,{type:"search","aria-label":e,placeholder:t,value:n,onChange:({target:o})=>i(o.value),onKeyDown:o=>{o.key==="Escape"&&n!==""&&(o.preventDefault(),i(""))}}),n!==""&&g.jsx(ZV,{type:"button","aria-label":`Clear ${e.toLowerCase()}`,onClick:()=>i(""),children:g.jsx("svg",{width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",children:g.jsx("path",{d:"M3.5 3.5L10.5 10.5M10.5 3.5L3.5 10.5",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})})})]})}),eG=({instructor:e,checked:t,onClick:n})=>g.jsxs(QD,{$checked:t,onClick:n,role:"checkbox","aria-checked":t,children:[g.jsx(Tb,{$checked:t}),g.jsx(gb,{instructor:e,size:28}),g.jsx(KD,{children:e.name})]}),tG=()=>{const e=Je(Ao),{currentData:t,isLoading:n,error:i}=wb(e),{selectedInstructors:o,toggleInstructor:l}=WV(),[u,f]=C.useState("");C.useEffect(()=>f(""),[e]);const p=u.trim().toLowerCase(),h=C.useMemo(()=>(t??[]).filter(y=>y.name.toLowerCase().includes(p)),[t,p]);return i&&!n?g.jsx(Uc,{children:"Failed to load instructors"}):!t||n?g.jsx(Uc,{children:"Loading…"}):g.jsxs(g.Fragment,{children:[t.length>0&&g.jsx(JV,{label:"Search instructors",placeholder:"Search instructors",value:u,onChange:f}),h.length===0?g.jsxs(Uc,{children:["No instructors match “",u.trim(),"”"]}):g.jsx(YD,{children:h.map(y=>g.jsx(eG,{instructor:y,checked:o.includes(y.id),onClick:()=>l(y.id)},y.id))})]})},nG=()=>{const e=Je(n=>n.filters.selectedInstructors.length>0),t=ir();return g.jsxs("div",{children:[g.jsx(pp,{label:"Instructors",onReset:e?()=>t(DF()):void 0}),g.jsx(tG,{})]})},rG=Object.entries(fn).map(([e,t])=>({id:e,label:t.location})),iG=w.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 0 16px 16px;
`,sG=w.label`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  ${xr}
  cursor: pointer;
  transition: box-shadow 0.1s;

  ${e=>e.$selected?Gt`
          border-color: ${e.theme.colors.accent};
          background-color: ${e.theme.colors.accent}0a;
        `:Gt`
          &:hover {
            background-color: ${t=>t.theme.colors.hoverSurface};
          }
        `}
`,oG=w.input`
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
`,aG=w.span`
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 2px solid
    ${e=>e.$selected?e.theme.colors.accent:e.theme.borderColor};
  background-color: ${e=>e.$selected?e.theme.colors.accent:"transparent"};
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  transition:
    border-color 0.1s,
    background-color 0.1s;

  &::after {
    content: "";
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background-color: #fff;
    opacity: ${e=>e.$selected?1:0};
    transition: opacity 0.1s;
  }
`,lG=w.span`
  font-size: 15px;
  color: ${e=>e.theme.colors.main};
`,cG=()=>{const e=ir(),t=Je(Ao);return g.jsxs("fieldset",{style:{border:"none",margin:0,padding:0},children:[g.jsx("legend",{style:{padding:0,width:"100%"},children:g.jsx(pp,{label:"Studio"})}),g.jsx(iG,{children:rG.map(n=>{const i=t===n.id;return g.jsxs(sG,{$selected:i,htmlFor:`studio-${n.id}`,children:[g.jsx(oG,{type:"radio",id:`studio-${n.id}`,name:"studio-selected",value:n.id,checked:i,onChange:()=>{i||e(Nf(n.id))}}),g.jsx(aG,{$selected:i}),g.jsx(lG,{children:n.label})]},n.id)})})]})},uG=w.div`
  display: flex;
  flex-direction: column;
  height: 100%;
`,dG=w.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 16px 12px;
  border-bottom: 1px solid ${e=>e.theme.borderColor};
  position: sticky;
  top: 0;
  background-color: ${e=>e.theme.colors.secondarySurface};
  z-index: 1;

  ${mD`
    display: flex;
  `}
`,fG=w.h2`
  font-size: 13px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: ${e=>e.theme.colors.main};
  margin: 0;
`,hG=w(MV)`
  display: none;

  ${mD`
    display: block;
  `}
`,pG=w.div`
  display: flex;
  flex-direction: column;
  gap: 0;
  overflow-y: auto;
  flex: 1;
`,mf=w.div`
  border-bottom: 1px solid ${e=>e.theme.borderColor};

  &:last-child {
    border-bottom: none;
  }
`,mG=({onClose:e})=>g.jsxs(uG,{children:[g.jsxs(dG,{children:[g.jsx(fG,{children:"Filters"}),g.jsx(hG,{onClick:()=>e()})]}),g.jsxs(pG,{children:[g.jsx(mf,{children:g.jsx(cG,{})}),g.jsx(mf,{children:g.jsx(HV,{})}),g.jsx(mf,{children:g.jsx(GV,{})}),g.jsx(mf,{children:g.jsx(nG,{})})]})]}),gG=()=>{const e=Je(Ao),{refetch:t}=Sb(e);return{refresh:C.useCallback(async()=>{await t()},[t])}},PC=72,yG=60,vG=.55,_G=5,XD=350,Dv=`${XD}ms cubic-bezier(0.22, 1, 0.36, 1)`,bG=500,SG=1e4,xG=()=>document.documentElement.scrollTop||document.body.scrollTop,$C=e=>new Promise(t=>setTimeout(t,e)),wG=e=>{const t=window.innerHeight;return t*(1-1/(e*vG/t+1))},EG=({refresh:e,disabled:t=!1})=>{const n=C.useRef(null),i=C.useRef(null),o=C.useRef(null),l=C.useRef({refresh:e,disabled:t});C.useLayoutEffect(()=>{l.current={refresh:e,disabled:t}});const u=C.useMemo(()=>!!navigator.standalone||window.matchMedia("(display-mode: standalone)").matches||!1,[]);return C.useEffect(()=>{const f=n.current,p=i.current,h=o.current;if(!u||!f||!p||!h)return;let y=null,_=!1,v=!1,b=0,x;const D=(L,U)=>{b=L;const H=v?1:Math.min(b/PC,1);p.style.transition=U?`transform ${Dv}`:"none",p.style.transform=b>0?`translateY(${b}px)`:"",h.toggleAttribute("data-settling",U),h.style.setProperty("--pull-offset",`${b}px`),h.style.setProperty("--pull-progress",String(H))},R=()=>{clearTimeout(x),h.removeAttribute("data-spinning")},k=async()=>{v=!0,h.setAttribute("data-spinning",""),D(yG,!0),await Promise.race([Promise.allSettled([l.current.refresh(),$C(bG)]),$C(SG)]),v=!1,D(0,!0),x=setTimeout(R,XD)},M=L=>{y=null,_&&(_=!1,L&&b>=PC?k():D(0,!0))},T=L=>{if(M(!1),L.touches.length>1||v||l.current.disabled||xG()>0)return;const{clientX:U,clientY:H}=L.touches[0];y={x:U,y:H}},I=L=>{if(!y)return;const U=Math.abs(L.touches[0].clientX-y.x),H=L.touches[0].clientY-y.y;if(!_){if(!L.cancelable){y=null;return}if(H>U&&L.preventDefault(),Math.max(U,Math.abs(H))<_G)return;if(H<=U){y=null;return}_=!0,R()}L.cancelable&&L.preventDefault(),D(wG(Math.max(H,0)),!1)},N=()=>M(!0),A=()=>M(!1);return f.addEventListener("touchstart",T,{passive:!0}),f.addEventListener("touchmove",I,{passive:!1}),f.addEventListener("touchend",N,{passive:!0}),f.addEventListener("touchcancel",A,{passive:!0}),()=>{clearTimeout(x),f.removeEventListener("touchstart",T),f.removeEventListener("touchmove",I),f.removeEventListener("touchend",N),f.removeEventListener("touchcancel",A)}},[u]),{swipeRef:n,contentRef:i,spinnerRef:o}},CG=e=>e.filters.selectedDisciplines.length>0||e.filters.selectedInstructors.length>0,TG=e=>e.filters.selectedBookableStatuses,RG=e=>e.filters.selectedDisciplines,AG=e=>e.filters.selectedInstructors,IG=(e,t)=>t,DG=Ei([TG,RG,AG,IG],(e,t,n,i)=>i.filter(o=>e.includes(o.status)).filter(o=>n.length>0?n.some(l=>l===o.instructor.id):!0).filter(o=>t.length>0?t.includes(o.discipline.id):!0)),ZD=Ei([Ao],e=>{if(e)return fn[e]}),kG=Ei([DG,ZD],(e,t)=>{if(e.length===0)return[];const n=t?.timezone||"",i=[];let o=1,l=qa(e[0].start,n,!0),u=[e[0]];for(;o<e.length;){const f=e[o],p=qa(f.start,n,!0);p===l?u.push(f):(i.push({formattedDate:l,classes:u}),l=p,u=[f]),o++}return u.length>0&&i.push({formattedDate:l,classes:u}),i}),UC={free:{label:"Book"},waitlist:{label:"Waitlist"},full:{label:"Full"}},NG=w.a`
  display: flex;
  align-items: center;
  gap: 14px;
  text-decoration: none;
  color: inherit;
  background-color: ${e=>e.theme.colors.mainSurface};
  border: 1px solid ${e=>e.theme.borderColor};
  border-left: 4px solid
    ${e=>e.$status==="free"?e.theme.colors.status.free.text:e.$status==="waitlist"?e.theme.colors.status.waitlist.text:e.theme.colors.status.full.text};
  border-radius: ${e=>e.theme.borderRadius};
  padding: 14px 18px;
  transition: box-shadow 0.15s;
  opacity: ${e=>e.$interactive?1:.55};

  ${e=>e.$interactive&&Gt`
      cursor: pointer;
      &:hover {
        box-shadow: rgba(0, 0, 0, 0.06) 0px 2px 12px;
      }
    `}

  ${e=>!e.$interactive&&Gt`
      pointer-events: none;
    `}

  ${Ce`
    padding: 10px 12px;
    gap: 10px;
  `}
`,OG=w.div`
  flex-shrink: 0;
  width: 84px;
  ${Ce`
    width: 70px;
  `}
`,MG=w.div`
  font-weight: 600;
  font-size: 16px;
  color: ${e=>e.theme.colors.main};
  white-space: nowrap;
  ${Ce`
    font-size: 13px;
  `}
`,LG=w.div`
  font-size: 13px;
  color: ${e=>e.theme.colors.secondary};
  margin-top: 2px;
  ${Ce`
    font-size: 11px;
  `}
`,jG=w.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
  ${Ce`
    display: none;
  `}
`,PG=w.div`
  flex: 1;
  min-width: 0;
  overflow: hidden;
`,$G=w.div`
  font-size: 16px;
  font-weight: 500;
  color: ${e=>e.theme.colors.main};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  ${Ce`
    font-size: 13px;
  `}
`,JD=14,UG=w.div`
  display: flex;
  flex-wrap: wrap;
  row-gap: 2px;
  font-size: 14px;
  color: ${e=>e.theme.colors.secondary};
  margin: 3px 0 0 -${JD}px;
  ${Ce`
    font-size: 12px;
  `}
`,zC=w.div`
  display: flex;
  align-items: center;
  max-width: 100%;
  box-sizing: border-box;
  white-space: nowrap;

  &::before {
    content: "·";
    flex-shrink: 0;
    width: ${JD}px;
    text-align: center;
  }
`,BC=w.span`
  overflow: hidden;
  text-overflow: ellipsis;
`,zG=w.div`
  display: none;
  margin-left: 6px;
  ${Ce`
    display: flex;
    align-items: center;
  `}
`,BG=w.button`
  flex-shrink: 0;
  border: 1px solid
    ${e=>e.$status==="free"?e.theme.colors.accent:e.$status==="waitlist"?e.theme.colors.status.waitlist.text:e.theme.colors.status.full.text};
  border-radius: ${e=>e.theme.borderRadius};
  background-color: ${e=>e.$status==="free"?e.theme.colors.accent:"transparent"};
  color: ${e=>e.$status==="free"?"#fff":e.$status==="waitlist"?e.theme.colors.status.waitlist.text:e.theme.colors.status.full.text};
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  padding: 7px 18px;
  cursor: ${e=>e.$status==="full"?"default":"pointer"};
  white-space: nowrap;
  transition: filter 0.1s;

  &:hover:not(:disabled) {
    filter: ${e=>e.$status==="free"?"brightness(94%)":"none"};
  }

  ${Ce`
    font-size: 12px;
    padding: 5px 10px;
  `}
`,HG=C.memo(({clazz:e})=>{const t=Je(ZD),n=e.status,i=n==="free"||n==="waitlist",o=C.useMemo(()=>e.customerUrl?new URL(e.customerUrl,"https://schedule.studio.onepeloton.com").href:(r_("Missing customer URL",{extra:{clazz:e}}),""),[e]),l=C.useCallback(p=>{o&&(p.preventDefault(),window.open(o,"_blank","noopener,noreferrer"))},[o]),u=C.useMemo(()=>wo(e.start,t?.timezone),[e.start,t?.timezone]),f=UC[n]??UC.full;return g.jsxs(NG,{$status:n,$interactive:i,href:o,target:"_blank",rel:"noopener noreferrer",onClick:l,"aria-label":`${f.label} ${e.name} at ${u}`,children:[g.jsxs(OG,{children:[g.jsx(MG,{children:u}),g.jsxs(LG,{children:[e.duration/60," min"]})]}),g.jsxs(jG,{children:[g.jsx(gb,{instructor:e.instructor,size:44}),g.jsx(Sh,{discipline:e.discipline,size:36})]}),g.jsxs(PG,{children:[g.jsx($G,{children:e.name}),g.jsxs(UG,{children:[g.jsx(zC,{children:g.jsx(BC,{children:e.instructor.name})}),g.jsxs(zC,{children:[g.jsx(BC,{children:e.discipline.name}),g.jsx(zG,{children:g.jsx(Sh,{discipline:e.discipline,size:20})})]})]})]}),g.jsx(BG,{$status:n,disabled:!i,tabIndex:-1,children:f.label})]})}),FG=w.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`,qG=w.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`,VG=w.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  padding: 0 4px 6px;
  border-bottom: 1px solid ${e=>e.theme.borderColor};
  margin-bottom: 2px;
`,GG=w.h2`
  font-size: 14px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: ${e=>e.theme.colors.main};
  margin: 0;
`,HC=w.span`
  font-size: 13px;
  color: ${e=>e.theme.colors.secondary};
`,WG=w.div`
  background-color: ${e=>e.theme.colors.mainSurface};
  border: 1px solid ${e=>e.theme.borderColor};
  border-radius: ${e=>e.theme.borderRadius};
  padding: 32px 24px;
  text-align: center;
  ${Ce`
    padding: 24px 16px;
  `}
`,YG=w.p`
  font-size: 16px;
  font-weight: 500;
  color: ${e=>e.theme.colors.main};
  margin: 0 0 8px;
`,FC=w.p`
  font-size: 14px;
  color: ${e=>e.theme.colors.secondary};
  margin: 0;
  line-height: 1.5;
`,QG=({classes:e,fulfilledTimeStamp:t})=>{const n=Je(u=>kG(u,e)),i=Je(CG),o=Je(u=>u.filters.selectedBookableStatuses.includes("free")),l=C.useMemo(()=>t?new Intl.DateTimeFormat(void 0,{hour:"numeric",minute:"numeric"}).format(t):void 0,[t]);return n.length===0?g.jsxs(WG,{children:[g.jsx(YG,{children:"No classes found"}),i&&g.jsx(FC,{children:"Try resetting your filters or selecting more options in the sidebar."}),o&&!i&&g.jsx(FC,{children:"New classes usually open at 12:00 pm on Mondays and Thursdays in your studio's timezone."})]}):g.jsx(FG,{children:n.map((u,f)=>g.jsxs(qG,{children:[g.jsxs(VG,{children:[g.jsx(GG,{children:u.formattedDate}),f===0&&l&&g.jsxs(HC,{children:["Times in studio timezone · loaded ",l]}),f===0&&!l&&g.jsx(HC,{children:"All times in studio timezone"})]}),u.classes.map((p,h)=>g.jsx(HG,{clazz:p},h))]},f))})},by=w.div`
  background-color: ${e=>e.theme.colors.mainSurface};
  border: 1px solid ${e=>e.theme.borderColor};
  border-radius: ${e=>e.theme.borderRadius};
  padding: 32px 24px;
  text-align: center;
  ${Ce`
    padding: 24px 16px;
  `}
`,qC=w.p`
  font-size: 14px;
  color: ${e=>e.theme.colors.secondary};
  margin: 0;
`,VC=w.p`
  font-size: 14px;
  color: ${e=>e.theme.colors.error};
  margin: 0 0 6px;
`,KG=w.code`
  font-size: 12px;
  color: ${e=>e.theme.colors.secondary};
`,XG=w.button`
  border: none;
  background: none;
  color: ${e=>e.theme.colors.accent};
  cursor: pointer;
  font-family: inherit;
  font-size: 14px;
  text-decoration: underline;
  padding: 0;
  margin-top: 8px;
`,ZG=()=>{const e=Je(Ao),{currentData:t,isLoading:n,error:i,fulfilledTimeStamp:o,refetch:l}=Sb(e,{refetchOnMountOrArgChange:!0});return i&&!n?ND(i)?g.jsxs(by,{children:[g.jsx(VC,{children:"Too many requests"}),g.jsx(qC,{children:kD}),g.jsx(XG,{type:"button",onClick:l,children:"Try again"})]}):g.jsxs(by,{children:[g.jsx(VC,{children:"Failed to load classes"}),g.jsx(KG,{children:r7(i)})]}):!t||n?g.jsx(by,{children:g.jsx(qC,{children:"Loading classes…"})}):g.jsx(QG,{classes:t,fulfilledTimeStamp:o})},Th=28,JG=[{delay:-.45,angle:96},{delay:-.3,angle:38},{delay:-.15,angle:8}],eW=JL`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`,kv=w.div`
  position: relative;
  width: ${Th}px;
  height: ${Th}px;
  transform: rotate(calc(var(--pull-progress) * 360deg));
`,Nv=w.div`
  box-sizing: border-box;
  position: absolute;
  inset: 0;
  border: 4px solid transparent;
  border-top-color: ${e=>e.theme.colors.accent};
  border-radius: 50%;
  transform: rotate(calc(var(--pull-progress) * ${e=>e.$angle}deg));
  animation-delay: ${e=>e.$delay}s;
`,tW=w.div`
  --pull-offset: 0px;
  --pull-progress: 0;

  position: absolute;
  top: 10px;
  left: 50%;
  margin: -${Th/2}px 0 0 -${Th/2}px;
  pointer-events: none;
  opacity: calc(var(--pull-progress) * 2);
  transform: translateY(calc(var(--pull-offset) / 2))
    scale(calc(0.6 + var(--pull-progress) * 0.4));

  ${Ce`
    top: 6px;
  `}

  &[data-settling],
  &[data-settling] ${kv}, &[data-settling] ${Nv} {
    transition:
      transform ${Dv},
      opacity ${Dv};
  }

  &[data-spinning] ${kv} {
    transform: none;
    transition: none;
  }

  &[data-spinning] ${Nv} {
    animation-name: ${eW};
    animation-duration: 1.2s;
    animation-timing-function: cubic-bezier(0.5, 0, 0.5, 1);
    animation-iteration-count: infinite;
  }
`,nW=({ref:e})=>g.jsx(tW,{ref:e,"aria-hidden":"true",children:g.jsx(kv,{children:JG.map(({angle:t,delay:n})=>g.jsx(Nv,{$angle:t,$delay:n},t))})}),rW=w.div``,Ov=300,iW=w.aside`
  max-width: 100%;
  width: ${Ov}px;
  top: calc(${rl}px + env(safe-area-inset-top, 0px));
  bottom: 0;
  padding-bottom: env(safe-area-inset-bottom, 0px);
  overflow-y: auto;
  background-color: ${e=>e.theme.colors.secondarySurface};
  border-right: 1px solid ${e=>e.theme.borderColor};
  z-index: 1;
  position: fixed;

  @media only screen and (max-width: ${e=>e.theme.widths.tablet}px) {
    border-right: none;
    transition: left 0.25s;
    left: ${e=>e.$toggleVisible?0:-Ov}px;
    z-index: 2;
    box-shadow: ${e=>e.$toggleVisible?"4px 0 16px rgba(0,0,0,0.08)":"none"};
  }
`,sW=w.div`
  flex: 1;
  background-color: ${e=>e.theme.colors.secondarySurface};
  padding: 20px;
  padding-bottom: calc(20px + env(safe-area-inset-bottom, 0px));
  position: relative;
  margin-left: ${Ov}px;
  /* Fill the screen so a short list can still be pulled from anywhere. */
  box-sizing: border-box;
  min-height: calc(100dvh - ${rl}px - env(safe-area-inset-top, 0px));

  @media only screen and (max-width: ${e=>e.theme.widths.tablet}px) {
    margin-left: 0;

    &:before {
      content: "";
      position: fixed;
      background-color: rgba(0, 0, 0, 0.25);
      transition: opacity 0.25s;
      opacity: ${e=>e.$toggleVisible?1:0};
      top: 0;
      left: 0;
      height: 100vh;
      width: 100vw;
      pointer-events: ${e=>e.$toggleVisible?"all":"none"};
      z-index: 1;
    }
  }

  @media only screen and (max-width: ${e=>e.theme.widths.mobile}px) {
    padding: 12px;
    padding-bottom: calc(12px + env(safe-area-inset-bottom, 0px));
  }
`,oW=w.div`
  display: none;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;

  @media only screen and (max-width: ${e=>e.theme.widths.tablet}px) {
    display: flex;
  }
`,aW=w.button`
  display: flex;
  align-items: center;
  gap: 8px;
  height: 36px;
  padding: 0 14px;
  font-family: inherit;
  font-size: 13px;
  font-weight: 500;
  color: ${e=>e.theme.colors.main};
  background-color: ${e=>e.theme.colors.mainSurface};
  border: 1px solid ${e=>e.theme.borderColor};
  border-radius: ${e=>e.theme.borderRadius};
  cursor: pointer;
  transition: box-shadow 0.15s;

  &:hover {
    box-shadow: rgba(0, 0, 0, 0.06) 0px 2px 8px;
  }

  svg {
    flex-shrink: 0;
  }
`,lW=()=>g.jsx("svg",{width:"14",height:"14",viewBox:"0 0 14 14",fill:"none",children:g.jsx("path",{d:"M1 3h12M3 7h8M5 11h4",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})}),cW=()=>{const{refresh:e}=gG(),[t,n]=C.useState(!1),{swipeRef:i,contentRef:o,spinnerRef:l}=EG({refresh:e,disabled:t});return g.jsx(ms,{children:g.jsxs(rW,{children:[g.jsx(iW,{$toggleVisible:t,children:g.jsx(mG,{onClose:()=>{n(!1)}})}),g.jsxs(sW,{$toggleVisible:t,onClick:()=>{n(!1)},ref:i,children:[g.jsx(nW,{ref:l}),g.jsxs("div",{ref:o,children:[g.jsx(oW,{children:g.jsxs(aW,{type:"button",onClick:u=>{n(!0),u.stopPropagation()},children:[g.jsx(lW,{}),"Filters"]})}),g.jsx(ZG,{})]})]})]})})},uW=({children:e})=>{const t=Je(Ja),n=Je(ib);return t.state!=="fulfilled"?null:n?g.jsx(g.Fragment,{children:e}):g.jsx(Hv,{to:tt.CLASS_LIST,replace:!0})},GC=e=>{switch(e.code){case"auth/user-not-found":return"No account found with this email address. Please check your email or create a new account.";case"auth/wrong-password":return"Incorrect password. Please try again or reset your password.";case"auth/invalid-email":return"Please enter a valid email address.";case"auth/user-disabled":return"This account has been disabled. Please contact support for assistance.";case"auth/too-many-requests":return"Too many failed login attempts. Please try again later or reset your password.";case"auth/weak-password":return"Password should be at least 6 characters long.";case"auth/email-already-in-use":return"An account with this email already exists. Please sign in instead.";case"auth/invalid-credential":return"Invalid email or password. Please check your credentials and try again.";case"auth/operation-not-allowed":return"This sign-in method is not enabled. Please contact support.";case"auth/account-exists-with-different-credential":return"An account already exists with the same email but different sign-in credentials. Please sign in using the original method.";case"auth/credential-already-in-use":return"This credential is already associated with a different user account.";case"auth/popup-closed-by-user":return"Sign-in was cancelled. Please try again.";case"auth/popup-blocked":return"Pop-up was blocked by your browser. Please allow pop-ups for this site and try again.";case"auth/cancelled-popup-request":return"Sign-in was cancelled. Please try again.";case"auth/network-request-failed":return"Network error occurred. Please check your internet connection and try again.";case"auth/internal-error":return"An internal error occurred. Please try again later.";case"auth/invalid-api-key":return"Configuration error. Please contact support.";case"auth/app-deleted":return"Application error. Please refresh the page and try again.";case"auth/invalid-user-token":return"Your session has expired. Please sign in again.";case"auth/user-token-expired":return"Your session has expired. Please sign in again.";case"auth/null-user":return"No user is currently signed in.";case"auth/requires-recent-login":return"This operation requires recent authentication. Please sign in again.";default:return e.message||"An unexpected error occurred. Please try again."}},dW=w.h1`
  font-size: 26px;
  font-weight: 600;
  color: ${e=>e.theme.colors.main};
  margin: 0 0 6px;
`,fW=w.p`
  font-size: 14px;
  color: ${e=>e.theme.colors.secondary};
  margin: 0 0 16px;
  line-height: 1.5;
`,hW=w.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,WC=w.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`,YC=w.label`
  font-size: 13px;
  font-weight: 500;
  color: ${e=>e.theme.colors.main};
`,QC=w.input`
  padding: 10px 14px;
  border: 1px solid ${e=>e.theme.borderColor};
  border-radius: ${e=>e.theme.borderRadius};
  font-size: 15px;
  font-family: inherit;
  color: ${e=>e.theme.colors.main};
  background-color: ${e=>e.theme.colors.mainSurface};
  transition:
    border-color 0.15s,
    box-shadow 0.15s;

  &::placeholder {
    color: ${e=>e.theme.colors.secondary};
    opacity: 0.6;
  }

  &:focus {
    outline: none;
    border-color: ${e=>e.theme.colors.accent};
    box-shadow: 0 0 0 3px ${e=>e.theme.colors.accent}22;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`,pW=w.button`
  width: 100%;
  padding: 11px 16px;
  border: none;
  border-radius: ${e=>e.theme.borderRadius};
  background-color: ${e=>e.theme.colors.accent};
  color: #fff;
  font-family: inherit;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  transition: filter 0.15s;

  &:hover:not(:disabled) {
    filter: brightness(94%);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`,mW=w.button`
  width: 100%;
  padding: 11px 16px;
  border: 1px solid ${e=>e.theme.borderColor};
  border-radius: ${e=>e.theme.borderRadius};
  background-color: transparent;
  color: ${e=>e.theme.colors.main};
  font-family: inherit;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.15s;

  &:hover:not(:disabled) {
    background-color: ${e=>e.theme.colors.hoverSurface};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`,gW=w.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 4px 0;
  color: ${e=>e.theme.colors.secondary};
  font-size: 13px;

  &::before,
  &::after {
    content: "";
    flex: 1;
    height: 1px;
    background-color: ${e=>e.theme.borderColor};
  }
`,yW=w.p`
  margin: 0;
  font-size: 13px;
  color: ${e=>e.theme.colors.error};
`,vW=w.p`
  margin: 32px 0 0;
  font-size: 14px;
  color: ${e=>e.theme.colors.secondary};
  text-align: center;
`,_W=w.button`
  font-family: inherit;
  font-size: inherit;
  color: ${e=>e.theme.colors.accent};
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  text-decoration: underline;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`,bW=()=>{const e=Cs(),[t,n]=C.useState(!1),[i,o]=C.useState(""),[l,u]=C.useState(!1),[f,p]=C.useState(""),[h,y]=C.useState(""),_=C.useCallback(async b=>{if(b.preventDefault(),!(!di||!f||!h)){n(!0),o("");try{l?await r8(di,f,h):await i8(di,f,h),e(tt.CLASS_LIST)}catch(x){console.error("Email auth error:",x);const D=x&&typeof x=="object"&&"code"in x?GC(x):"Authentication failed";o(D),Mr(x)}finally{n(!1)}}},[f,h,l,e]),v=C.useCallback(async()=>{if(di){n(!0),o("");try{const b=new ui;await R8(di,b),e(tt.CLASS_LIST)}catch(b){console.error("Google sign-in error:",b);const x=b&&typeof b=="object"&&"code"in b?GC(b):"Google sign-in failed";o(x),Mr(b)}finally{n(!1)}}},[e]);return g.jsxs("div",{children:[g.jsx(dW,{children:l?"Create account":"Sign in"}),g.jsx(fW,{children:"Set alerts, persist filters across devices, and access beta features."}),g.jsxs(hW,{onSubmit:_,children:[g.jsxs(WC,{children:[g.jsx(YC,{htmlFor:"signin-email",children:"Email"}),g.jsx(QC,{id:"signin-email",type:"email",placeholder:"you@example.com",value:f,onChange:b=>p(b.target.value),required:!0,disabled:t})]}),g.jsxs(WC,{children:[g.jsx(YC,{htmlFor:"signin-password",children:"Password"}),g.jsx(QC,{id:"signin-password",type:"password",placeholder:"••••••••",value:h,onChange:b=>y(b.target.value),required:!0,disabled:t})]}),i&&g.jsx(yW,{role:"alert",children:i}),g.jsx(pW,{type:"submit",disabled:t,children:t?"Loading…":l?"Create account":"Sign in"})]}),g.jsx(gW,{style:{marginTop:20,marginBottom:16},children:"or"}),g.jsx(mW,{type:"button",onClick:v,disabled:t,children:"Continue with Google"}),g.jsxs(vW,{children:[l?"Already have an account?":"Don't have an account?"," ",g.jsx(_W,{type:"button",onClick:()=>{u(!l),o("")},disabled:t,children:l?"Sign in":"Create account"})]})]})},SW=Ei([Ja],e=>e.state==="fulfilled"&&!!e.data),xW=w.div`
  padding: 32px 20px;
  display: flex;
  justify-content: center;

  ${Ce`
    padding: 16px 12px;
  `}
`,wW=w.div`
  width: 100%;
  max-width: 400px;
  background-color: ${e=>e.theme.colors.mainSurface};
  border: 1px solid ${e=>e.theme.borderColor};
  border-radius: ${e=>e.theme.borderRadius};
  padding: 32px;

  ${Ce`
    padding: 24px 20px;
  `}
`,EW=()=>Je(SW)?g.jsx(Hv,{to:tt.CLASS_LIST}):g.jsx(ms,{children:g.jsx(xW,{children:g.jsx(wW,{children:g.jsx(bW,{})})})});function CW(e){const t=[];for(let n=e-1;n>=0;n--){const i=new Date;i.setDate(i.getDate()-n),t.push(i.toISOString().slice(0,10))}return t}function TW(e=14){const[t,n]=C.useState({state:"idle"});return C.useEffect(()=>{if(!an){n({state:"failed",error:new Error("No database")});return}n({state:"loading"}),RI(Mn(an,"metrics")).then(i=>{const o=i.val()??{},u=CW(e).map(f=>{const p=o[f]??{},h=p.diffs??{},y={};for(const[v,b]of Object.entries(h))y[v]={added:b.added??0,changed:b.changed??0,removed:b.removed??0};const _=p.notifications??{};return{date:f,diffs:y,notifications:{sent:_.sent??0,failed:_.failed??0,usersReached:_.usersReached??0}}});n({state:"fulfilled",data:u})}).catch(i=>{n({state:"failed",error:i})})},[e]),t}function RW(e){if(e.length===0)return null;const t=[...e].sort((i,o)=>i-o),n=Math.floor(t.length/2);return t.length%2===0?(t[n-1]+t[n])/2:t[n]}const AW=e=>{if(!e||typeof e!="object")return!1;const t=e;return typeof t.classId=="string"&&typeof t.instructorName=="string"&&typeof t.addedAt=="number"&&typeof t.timeToFullMs=="number"&&Number.isFinite(t.timeToFullMs)&&t.timeToFullMs>0};function IW(){const[e,t]=C.useState({state:"idle"});return C.useEffect(()=>{if(!an){t({state:"failed",error:new Error("No database")});return}t({state:"loading"});const n=Mn(an,"selloutStats"),i=Ru(n,o=>{const l=o.val()??{},u=[];for(const[f,p]of Object.entries(l)){if(!p||typeof p!="object")continue;const h=Object.values(p).filter(AW);if(h.length===0)continue;const y=h.map(v=>v.timeToFullMs),_=RW(y);_!==null&&u.push({instructorId:f,instructorName:h[0].instructorName,classCount:h.length,medianTimeToFullMs:_})}t({state:"fulfilled",data:u})},o=>{t({state:"failed",error:o})});return()=>i()},[]),e}function DW(e){if(e<6e4)return`${Math.round(e/1e3)}s`;const t=Math.round(e/6e4),n=Math.floor(t/1440),i=Math.floor(t%1440/60),o=t%60;return n>0?`${n}d ${i}h`:i>0?`${i}h ${o}m`:`${o}m`}const Sy=w.div`
  padding: 32px 24px;
  max-width: 900px;
  margin: 0 auto;

  ${Ce`
    padding: 20px 16px;
  `}
`,xy=w.h1`
  font-size: 22px;
  font-weight: 700;
  color: ${e=>e.theme.colors.main};
  margin: 0 0 28px;
`,wy=w.section`
  margin-bottom: 40px;
`,Ey=w.h2`
  font-size: 14px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: ${e=>e.theme.colors.secondary};
  margin: 0 0 16px;
`,kW=w.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 40px;

  ${Ce`
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  `}
`,ma=w.div`
  background: ${e=>e.theme.colors.mainSurface};
  border: 1px solid ${e=>e.theme.borderColor};
  border-radius: ${e=>e.theme.borderRadius};
  padding: 16px 20px;
`,ga=w.div`
  font-size: 12px;
  color: ${e=>e.theme.colors.secondary};
  margin-bottom: 4px;
`,ya=w.div`
  font-size: 24px;
  font-weight: 700;
  color: ${e=>e.theme.colors.main};
`,NW=w.p`
  color: ${e=>e.theme.colors.secondary};
  font-size: 12px;
  margin: -8px 0 16px;
`,Ec=w.p`
  color: ${e=>e.theme.colors.secondary};
  font-size: 14px;
`,Rh=1e3,Mf=140,Ah=12,ek=4,tk=Mf-Ah-ek;function vc(e,t){return t<=1?Rh/2:e/(t-1)*Rh}function Cy(e,t){return Ah+tk*(1-e/t)}const OW=[.25,.5,.75],MW=w.div`
  background: ${e=>e.theme.colors.mainSurface};
  border: 1px solid ${e=>e.theme.borderColor};
  border-radius: ${e=>e.theme.borderRadius};
  padding: 16px 16px 12px;
`,LW=w.svg`
  display: block;
  width: 100%;
  height: 140px;
  /* currentColor is used by grid lines so they inherit the theme secondary color */
  color: ${e=>e.theme.colors.secondary};
`,jW=w.div`
  display: flex;
  margin-top: 6px;
`,PW=w.div`
  flex: 1;
  text-align: center;
  font-size: 10px;
  color: ${e=>e.theme.colors.secondary};
  overflow: hidden;
`,$W=w.div`
  display: flex;
  gap: 16px;
  margin-top: 12px;
  flex-wrap: wrap;
`,UW=w.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: ${e=>e.theme.colors.secondary};
`,zW=w.div`
  width: 10px;
  height: 10px;
  border-radius: 2px;
  background-color: ${e=>e.$color};
  flex-shrink: 0;
`;function BW(e){const[,t,n]=e.split("-");return`${parseInt(t)}/${parseInt(n)}`}function HW({days:e,legend:t}){return g.jsxs(g.Fragment,{children:[g.jsx(jW,{children:e.map(n=>g.jsx(PW,{children:BW(n.date)},n.date))}),g.jsx($W,{children:t.map(n=>g.jsxs(UW,{children:[g.jsx(zW,{$color:n.color}),n.label]},n.label))})]})}const FW=w.div`
  position: relative;
`,qW=w.div`
  position: absolute;
  top: 6px;
  /* clamp keeps the box within the chart edges */
  left: clamp(0px, calc(${e=>e.$pct}% - 54px), calc(100% - 108px));
  background: ${e=>e.theme.colors.mainSurface};
  border: 1px solid ${e=>e.theme.borderColor};
  border-radius: ${e=>e.theme.borderRadius};
  padding: 6px 10px;
  pointer-events: none;
  z-index: 10;
  min-width: 108px;
`,VW=w.div`
  font-size: 11px;
  font-weight: 600;
  color: ${e=>e.theme.colors.main};
  margin-bottom: 4px;
`,GW=w.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  color: ${e=>e.theme.colors.secondary};
  line-height: 1.6;
`,WW=w.div`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: ${e=>e.$color};
  flex-shrink: 0;
`,YW=w.span`
  margin-left: auto;
  font-weight: 600;
  color: ${e=>e.theme.colors.main};
`,QW=w.div`
  position: absolute;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${e=>e.$color};
  border: 2px solid ${e=>e.theme.colors.mainSurface};
  transform: translate(-50%, -50%);
  pointer-events: none;
`;function KC({days:e,seriesForDay:t,legend:n}){const i=e.length,[o,l]=C.useState(null),u=e.map(t),f=Math.max(...u.flatMap(v=>v.map(b=>b.value)),1),p=u[0].length,h=Cy(0,f).toFixed(1);function y(v,b){const{left:x,width:D}=b.getBoundingClientRect(),R=(v-x)/D;return Math.max(0,Math.min(i-1,Math.round(R*(i-1))))}const _=o!==null?o/(i-1)*100:null;return g.jsxs(MW,{children:[g.jsxs(FW,{children:[o!==null&&_!==null&&g.jsxs(g.Fragment,{children:[g.jsxs(qW,{$pct:_,children:[g.jsx(VW,{children:e[o].date}),u[o].map(v=>g.jsxs(GW,{children:[g.jsx(WW,{$color:v.color}),v.label,g.jsx(YW,{children:v.value})]},v.label))]}),u[o].map((v,b)=>g.jsx(QW,{$color:v.color,style:{left:`${_}%`,top:`${Cy(v.value,f)/Mf*100}%`}},b))]}),g.jsxs(LW,{viewBox:`0 0 ${Rh} ${Mf}`,preserveAspectRatio:"none","aria-hidden":"true",style:{cursor:"crosshair",display:"block"},onMouseMove:v=>l(y(v.clientX,v.currentTarget)),onMouseLeave:()=>l(null),onTouchStart:v=>l(y(v.touches[0].clientX,v.currentTarget)),onTouchMove:v=>l(y(v.touches[0].clientX,v.currentTarget)),onTouchEnd:()=>l(null),children:[OW.map(v=>{const b=(Ah+tk*(1-v)).toFixed(1);return g.jsx("line",{x1:0,y1:b,x2:Rh,y2:b,stroke:"currentColor",strokeOpacity:.1,strokeWidth:1,vectorEffect:"non-scaling-stroke"},v)}),o!==null&&g.jsx("line",{x1:vc(o,i).toFixed(1),y1:Ah,x2:vc(o,i).toFixed(1),y2:Mf-ek,stroke:"currentColor",strokeOpacity:.2,strokeWidth:1,vectorEffect:"non-scaling-stroke"}),Array.from({length:p},(v,b)=>{const x=u[0][b].color,R=u.map((M,T)=>({x:vc(T,i),y:Cy(M[b].value,f)})).map(({x:M,y:T},I)=>`${I===0?"M":"L"}${M.toFixed(1)},${T.toFixed(1)}`).join(" "),k=[R,`L${vc(i-1,i).toFixed(1)},${h}`,`L${vc(0,i).toFixed(1)},${h}`,"Z"].join(" ");return g.jsxs("g",{children:[g.jsx("path",{d:k,fill:x,fillOpacity:.12}),g.jsx("path",{d:R,fill:"none",stroke:x,strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round",vectorEffect:"non-scaling-stroke"})]},b)})]})]}),g.jsx(HW,{days:e,legend:n})]})}const Ty=10,XC=1,KW=w.div`
  ${xr}
  /* Clips the fade and the toggle button to the rounded corners. */
  overflow: hidden;
  /* Keeps the table clear of the sticky navbar when collapsing scrolls it back. */
  scroll-margin-top: ${rl+16}px;
`,XW=w.div`
  position: relative;
`,ZW=w.div`
  overflow-x: auto;
`,JW=w.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  /* Tall enough to swallow the peek row while clearing the one above it. */
  height: 56px;
  pointer-events: none;
  background: linear-gradient(
    to bottom,
    transparent,
    ${e=>e.theme.colors.mainSurface} 75%
  );
`,eY=w.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 100%;
  padding: 10px 16px;
  font: inherit;
  font-size: 12px;
  color: ${e=>e.theme.colors.secondary};
  background: ${e=>e.theme.colors.mainSurface};
  border: none;
  border-top: 1px solid ${e=>e.theme.borderColor};
  cursor: pointer;

  ${Nu}
  ${gD}
`,tY=w.table`
  width: 100%;
  border-collapse: collapse;
  min-width: 480px;
  background: ${e=>e.theme.colors.mainSurface};
`,nY=w.th`
  text-align: left;
  padding: 0;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: ${e=>e.theme.colors.secondary};
  background: ${e=>e.theme.colors.mainSurface};
  border-bottom: 1px solid ${e=>e.theme.borderColor};
  white-space: nowrap;
`,rY=w.button`
  display: flex;
  align-items: center;
  gap: 4px;
  width: 100%;
  padding: 10px 16px;
  font: inherit;
  text-transform: inherit;
  letter-spacing: inherit;
  color: inherit;
  background: none;
  border: none;
  cursor: pointer;

  ${Nu}
  ${gD}
`,iY=w.span`
  font-size: 10px;
  visibility: ${e=>e.$visible?"visible":"hidden"};
`,ZC=w.tr`
  &:not(:last-child) td {
    border-bottom: 1px solid ${e=>e.theme.borderColor};
  }
`,Ry=w.td`
  padding: 10px 16px;
  font-size: 13px;
  color: ${e=>e.theme.colors.main};
  white-space: nowrap;
`,sY=[{key:"instructor",label:"Instructor"},{key:"classCount",label:"Classes measured"},{key:"fill",label:"Median time to fill waitlist"}];function oY(e,t,n){if(!n)return e.instructorName.localeCompare(t.instructorName);switch(n.key){case"instructor":return n.direction==="asc"?e.instructorName.localeCompare(t.instructorName):t.instructorName.localeCompare(e.instructorName);case"classCount":return n.direction==="asc"?e.classCount-t.classCount:t.classCount-e.classCount;case"fill":return n.direction==="asc"?e.medianTimeToFullMs-t.medianTimeToFullMs:t.medianTimeToFullMs-e.medianTimeToFullMs}}function aY({stats:e}){const[t,n]=C.useState(null),[i,o]=C.useState(!1),l=C.useRef(null);if(e.length===0)return g.jsx(Ec,{children:"No waitlist fill times recorded yet."});function u(b){n(x=>!x||x.key!==b?{key:b,direction:"asc"}:x.direction==="asc"?{key:b,direction:"desc"}:null)}function f(){const b=l.current;i&&b&&b.getBoundingClientRect().top<rl&&b.scrollIntoView({block:"start"}),o(!i)}const p=[...e].sort((b,x)=>oY(b,x,t)),h=p.length>Ty+XC,y=h&&!i,_=y?p.slice(0,Ty+XC):p,v=p.length-Ty;return g.jsxs(KW,{ref:l,children:[g.jsxs(XW,{children:[g.jsx(ZW,{children:g.jsxs(tY,{children:[g.jsx("thead",{children:g.jsx(ZC,{children:sY.map(({key:b,label:x})=>{const D=t?.key===b;return g.jsx(nY,{"aria-sort":D?t.direction==="asc"?"ascending":"descending":"none",children:g.jsxs(rY,{type:"button",onClick:()=>u(b),children:[x,g.jsx(iY,{$visible:D,children:D&&t.direction==="desc"?"▼":"▲"})]})},b)})})}),g.jsx("tbody",{children:_.map(b=>g.jsxs(ZC,{children:[g.jsx(Ry,{children:b.instructorName}),g.jsx(Ry,{children:b.classCount}),g.jsx(Ry,{children:DW(b.medianTimeToFullMs)})]},b.instructorId))})]})}),y&&g.jsx(JW,{})]}),h&&g.jsxs(eY,{type:"button",onClick:f,"aria-expanded":i,children:[g.jsx("span",{"aria-hidden":"true",children:i?"▴":"▾"}),i?"Show fewer instructors":`Show ${v} more instructor${v===1?"":"s"}`]})]})}const Wn={added:"#4ade80",changed:"#facc15",removed:"#f87171",sent:"#60a5fa",failed:"#f87171",usersReached:"#a78bfa"},lY=()=>{const e=TW(14),t=IW();if(e.state==="idle"||e.state==="loading")return g.jsx(ms,{children:g.jsxs(Sy,{children:[g.jsx(xy,{children:"Stats"}),g.jsx(Ec,{children:"Loading…"})]})});if(e.state==="failed")return g.jsx(ms,{children:g.jsxs(Sy,{children:[g.jsx(xy,{children:"Stats"}),g.jsxs(Ec,{children:["Failed to load metrics: ",e.error.message??"unknown error"]})]})});const n=e.data,i=n.reduce((l,u)=>{l.sent+=u.notifications.sent,l.failed+=u.notifications.failed,l.usersReached+=u.notifications.usersReached;for(const f of Object.values(u.diffs))l.added+=f.added,l.changed+=f.changed,l.removed+=f.removed;return l},{sent:0,failed:0,usersReached:0,added:0,changed:0,removed:0}),o=[...new Set(n.flatMap(l=>Object.keys(l.diffs)))];return g.jsx(ms,{children:g.jsxs(Sy,{children:[g.jsx(xy,{children:"Stats"}),g.jsxs(kW,{children:[g.jsxs(ma,{children:[g.jsx(ga,{children:"Notifications sent (14d)"}),g.jsx(ya,{children:i.sent.toLocaleString()})]}),g.jsxs(ma,{children:[g.jsx(ga,{children:"Users reached (14d)"}),g.jsx(ya,{children:i.usersReached.toLocaleString()})]}),g.jsxs(ma,{children:[g.jsx(ga,{children:"Delivery failures (14d)"}),g.jsx(ya,{children:i.failed.toLocaleString()})]}),g.jsxs(ma,{children:[g.jsx(ga,{children:"Classes added (14d)"}),g.jsx(ya,{children:i.added.toLocaleString()})]}),g.jsxs(ma,{children:[g.jsx(ga,{children:"Classes changed (14d)"}),g.jsx(ya,{children:i.changed.toLocaleString()})]}),g.jsxs(ma,{children:[g.jsx(ga,{children:"Classes removed (14d)"}),g.jsx(ya,{children:i.removed.toLocaleString()})]})]}),g.jsxs(wy,{children:[g.jsx(Ey,{children:"Push notifications (14 days)"}),g.jsx(KC,{days:n,seriesForDay:l=>[{value:l.notifications.sent,color:Wn.sent,label:"Sent"},{value:l.notifications.failed,color:Wn.failed,label:"Failed"},{value:l.notifications.usersReached,color:Wn.usersReached,label:"Users reached"}],legend:[{color:Wn.sent,label:"Sent"},{color:Wn.failed,label:"Failed"},{color:Wn.usersReached,label:"Users reached"}]})]}),g.jsxs(wy,{children:[g.jsx(Ey,{children:"Waitlist fill speed by instructor"}),g.jsx(NW,{children:"Timed from when a class's seats are gone until its waitlist is full. Classes that already had people waiting when first seen are not counted."}),t.state==="idle"||t.state==="loading"?g.jsx(Ec,{children:"Loading…"}):t.state==="failed"?g.jsxs(Ec,{children:["Failed to load waitlist stats:"," ",t.error.message??"unknown error"]}):g.jsx(aY,{stats:t.data})]}),o.map(l=>g.jsxs(wy,{children:[g.jsxs(Ey,{children:["Schedule changes — ",fn[l]?.location??l," (14 days)"]}),g.jsx(KC,{days:n,seriesForDay:u=>{const f=u.diffs[l]??{added:0,changed:0,removed:0};return[{value:f.added,color:Wn.added,label:"Added"},{value:f.changed,color:Wn.changed,label:"Changed"},{value:f.removed,color:Wn.removed,label:"Removed"}]},legend:[{color:Wn.added,label:"Added"},{color:Wn.changed,label:"Changed"},{color:Wn.removed,label:"Removed"}]})]},l))]})})},cY=w.div`
  max-width: 480px;
  margin: 0 auto;
  padding: 40px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;

  ${Ce`
    padding: 24px 16px;
  `}
`,uY=w.div`
  font-size: 48px;
  margin-bottom: 20px;
`,dY=w.h1`
  font-size: 22px;
  font-weight: 700;
  color: ${e=>e.theme.colors.main};
  margin: 0 0 12px;
`,fY=w.p`
  font-size: 15px;
  line-height: 1.6;
  color: ${e=>e.theme.colors.secondary};
  margin: 0 0 28px;
`,hY=w.div`
  width: 100%;
  background-color: ${e=>e.theme.colors.mainSurface};
  border: 1px solid ${e=>e.theme.borderColor};
  border-radius: ${e=>e.theme.borderRadius};
  padding: 14px 16px;
  margin-bottom: 28px;
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: 4px;
`,JC=w.span`
  font-size: 12px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: ${e=>e.theme.colors.secondary};
`,eT=w.span`
  font-size: 15px;
  color: ${e=>e.theme.colors.main};
`,pY=w.a`
  display: inline-block;
  padding: 12px 32px;
  border-radius: ${e=>e.theme.borderRadius};
  background-color: ${e=>e.theme.colors.accent};
  color: #fff;
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
  transition: filter 0.15s;

  &:hover {
    filter: brightness(92%);
  }
`,mY=w.p`
  margin: 16px 0 0;
  font-size: 13px;
  color: ${e=>e.theme.colors.secondary};
`;function gY(e,t){if(!e)return null;try{const n=fn[t]?.timezone;return new Date(e).toLocaleString("en-US",{timeZone:n??"UTC",weekday:"short",month:"short",day:"numeric",hour:"numeric",minute:"2-digit",timeZoneName:"short"})}catch{return null}}const yY=()=>{const[e]=V2(),t=e.get("studioId")??"",n=e.get("startsAt")??"",i=e.get("waitingCount"),o=fn[t],l=gY(n,t),u=i!==null?parseInt(i,10):null;return g.jsx(ms,{children:g.jsxs(cY,{children:[g.jsx(uY,{children:"📬"}),g.jsx(dY,{children:"Waitlist count changed"}),g.jsxs(fY,{children:["The number of people on the waitlist just changed",u!==null?` — there ${u===1?"is now 1 person":`are now ${u} people`} ahead`:"",". If you joined this waitlist, check your email — Peloton sends a message when it's your turn, and you'll have a 2-hour window to accept."]}),(l||o)&&g.jsxs(hY,{children:[o&&g.jsxs(g.Fragment,{children:[g.jsx(JC,{children:"Studio"}),g.jsx(eT,{children:o.location})]}),l&&g.jsxs(g.Fragment,{children:[g.jsx(JC,{style:{marginTop:o?8:0},children:"Class time"}),g.jsx(eT,{children:l})]})]}),g.jsx(pY,{href:"mailto:",children:"Open Mail App"}),g.jsx(mY,{children:"Opens your device's default mail app."})]})})},vY=U2(m2(g.jsxs(Yn,{children:[g.jsx(Yn,{path:tt.CLASS_LIST,element:g.jsx(cW,{})}),g.jsxs(Yn,{path:tt.ALERTS,element:g.jsx(nq,{}),children:[g.jsx(Yn,{index:!0,element:g.jsx(OV,{})}),g.jsx(Yn,{path:"edit",element:g.jsx(mF,{})}),g.jsx(Yn,{path:":alertId/test",element:g.jsx(q9,{})})]}),g.jsx(Yn,{path:tt.WAITLIST_ALERT,element:g.jsx(yY,{})}),g.jsx(Yn,{path:tt.SIGN_IN,element:g.jsx(EW,{})}),g.jsx(Yn,{path:tt.ABOUT,element:g.jsx(l9,{})}),g.jsx(Yn,{path:tt.STATS,element:g.jsx(uW,{children:g.jsx(lY,{})})}),g.jsx(Yn,{path:"*",element:g.jsx(Hv,{to:tt.CLASS_LIST,replace:!0})})]}))),_Y=(e,t)=>({id:e.uid,displayName:e.displayName||e.email||"",isAdmin:t}),bY=({children:e})=>{const t=ir();return C.useEffect(()=>{if(t(AC()),!di)return t(IC()),()=>{};const n=a8(di,async i=>{if(t(AC()),i){let o=!1;try{o=(an?await RI(Mn(an,`admins/${i.uid}`)):null)?.val()===!0}catch{}t(zF(_Y(i,o)))}else t(IC())});return()=>n()},[t]),g.jsx(g.Fragment,{children:e})},SY={mode:"light",borderRadius:"8px",borderColor:"#d1d1d1",colors:{main:"#494f59",secondary:"#514e60",mainSurface:"#fff",secondarySurface:"#ededed",accent:"#cb3449",error:"#d93025",hoverSurface:"rgba(0, 0, 0, 0.05)",status:{free:{bg:"#e8f5e9",text:"#2e7d32"},waitlist:{bg:"#fff3e0",text:"#e65100"},full:{text:"#9e9e9e"}}},widths:{tablet:1024,mobile:560}},xY={mode:"dark",borderRadius:"8px",borderColor:"#2e2f45",colors:{main:"#e2e4eb",secondary:"#9b98b0",mainSurface:"#1c1d2e",secondarySurface:"#13141f",accent:"#cb3449",error:"#ef5350",hoverSurface:"rgba(255, 255, 255, 0.08)",status:{free:{bg:"rgba(46, 125, 50, 0.15)",text:"#81c784"},waitlist:{bg:"rgba(230, 81, 0, 0.15)",text:"#ffb74d"},full:{text:"#757575"}}},widths:{tablet:1024,mobile:560}},wY=ZL`
  html {
    color-scheme: ${e=>e.theme.mode};
    background: linear-gradient(
        to bottom,
        #181a2f 0,
        #181a2f calc(60px + env(safe-area-inset-top, 0px)),
        ${e=>e.theme.colors.secondarySurface} calc(60px + env(safe-area-inset-top, 0px))
      )
      fixed;
  }

  body {
    background-color: ${e=>e.theme.colors.secondarySurface};
    color: ${e=>e.theme.colors.main};
  }

  input, select, textarea {
    accent-color: ${e=>e.theme.colors.accent};
  }
`,Mv="theme-mode";function EY(){const e=localStorage.getItem(Mv);return e!==null?e==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches}function CY(){const[e,t]=C.useState(EY),n=C.useCallback(()=>{t(i=>{const o=!i;return localStorage.setItem(Mv,o?"dark":"light"),o})},[]);return C.useEffect(()=>{const i=window.matchMedia("(prefers-color-scheme: dark)"),o=l=>{localStorage.getItem(Mv)===null&&t(l.matches)};return i.addEventListener("change",o),()=>i.removeEventListener("change",o)},[]),{isDark:e,toggle:n}}function TY(){const{isDark:e,toggle:t}=CY();return C.useEffect(()=>{const i=new URLSearchParams(window.location.search).get("classUrl");i&&window.location.replace(new URL(i,"https://schedule.studio.onepeloton.com").href)},[]),g.jsx(hD.Provider,{value:{isDark:e,toggle:t},children:g.jsxs(QL,{theme:e?xY:SY,children:[g.jsx(wY,{}),g.jsx(NO,{store:hp,children:g.jsx(bY,{children:g.jsx(sz,{children:g.jsx(X2,{router:vY})})})})]})})}gO.createRoot(document.getElementById("root")).render(g.jsx(C.StrictMode,{children:g.jsx(TY,{})}));
//# sourceMappingURL=index-P6ph8Z6V.js.map

//# debugId=b85e5492-861d-5979-9f30-9e4b322bb257
