(()=>{var a={};a.id=974,a.ids=[974],a.modules={261:a=>{"use strict";a.exports=require("next/dist/shared/lib/router/utils/app-paths")},3295:a=>{"use strict";a.exports=require("next/dist/server/app-render/after-task-async-storage.external.js")},10846:a=>{"use strict";a.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},17742:(a,b,c)=>{"use strict";c.r(b),c.d(b,{default:()=>d});let d=(0,c(97954).registerClientReference)(function(){throw Error("Attempted to call the default export of \"/Users/alaahosni/Desktop/Hatly/Hatly_Website/app/page.tsx\" from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.")},"/Users/alaahosni/Desktop/Hatly/Hatly_Website/app/page.tsx","default")},17757:(a,b,c)=>{"use strict";c.d(b,{Wx:()=>m,pL:()=>l});var d=c(38301),e=Object.defineProperty,f=(a,b,c)=>((a,b,c)=>b in a?e(a,b,{enumerable:!0,configurable:!0,writable:!0,value:c}):a[b]=c)(a,"symbol"!=typeof b?b+"":b,c),g=new Map,h=new WeakMap,i=0,j=void 0;function k(a,b,c={},d=j){if(void 0===window.IntersectionObserver&&void 0!==d){let e=a.getBoundingClientRect();return b(d,{isIntersecting:d,target:a,intersectionRatio:"number"==typeof c.threshold?c.threshold:0,time:0,boundingClientRect:e,intersectionRect:e,rootBounds:e}),()=>{}}let{id:e,observer:f,elements:l}=function(a){let b=Object.keys(a).sort().filter(b=>void 0!==a[b]).map(b=>{var c;return`${b}_${"root"===b?!(c=a.root)?"0":(h.has(c)||(i+=1,h.set(c,i.toString())),h.get(c)):a[b]}`}).toString(),c=g.get(b);if(!c){let d,e=new Map,f=new IntersectionObserver(b=>{b.forEach(b=>{var c;let f=b.isIntersecting&&d.some(a=>b.intersectionRatio>=a);a.trackVisibility&&void 0===b.isVisible&&(b.isVisible=f),null==(c=e.get(b.target))||c.forEach(a=>{a(f,b)})})},a);d=f.thresholds||(Array.isArray(a.threshold)?a.threshold:[a.threshold||0]),c={id:b,observer:f,elements:e},g.set(b,c)}return c}(c),m=l.get(a)||[];return l.has(a)||l.set(a,m),m.push(b),f.observe(a),function(){m.splice(m.indexOf(b),1),0===m.length&&(l.delete(a),f.unobserve(a)),0===l.size&&(f.disconnect(),g.delete(e))}}var l=class extends d.Component{constructor(a){super(a),f(this,"node",null),f(this,"_unobserveCb",null),f(this,"handleNode",a=>{this.node&&(this.unobserve(),a||this.props.triggerOnce||this.props.skip||this.setState({inView:!!this.props.initialInView,entry:void 0})),this.node=a||null,this.observeNode()}),f(this,"handleChange",(a,b)=>{a&&this.props.triggerOnce&&this.unobserve(),"function"==typeof this.props.children&&this.setState({inView:a,entry:b}),this.props.onChange&&this.props.onChange(a,b)}),this.state={inView:!!a.initialInView,entry:void 0}}componentDidMount(){this.unobserve(),this.observeNode()}componentDidUpdate(a){(a.rootMargin!==this.props.rootMargin||a.root!==this.props.root||a.threshold!==this.props.threshold||a.skip!==this.props.skip||a.trackVisibility!==this.props.trackVisibility||a.delay!==this.props.delay)&&(this.unobserve(),this.observeNode())}componentWillUnmount(){this.unobserve()}observeNode(){if(!this.node||this.props.skip)return;let{threshold:a,root:b,rootMargin:c,trackVisibility:d,delay:e,fallbackInView:f}=this.props;this._unobserveCb=k(this.node,this.handleChange,{threshold:a,root:b,rootMargin:c,trackVisibility:d,delay:e},f)}unobserve(){this._unobserveCb&&(this._unobserveCb(),this._unobserveCb=null)}render(){let{children:a}=this.props;if("function"==typeof a){let{inView:b,entry:c}=this.state;return a({inView:b,entry:c,ref:this.handleNode})}let{as:b,triggerOnce:c,threshold:e,root:f,rootMargin:g,onChange:h,skip:i,trackVisibility:j,delay:k,initialInView:l,fallbackInView:m,...n}=this.props;return d.createElement(b||"div",{ref:this.handleNode,...n},a)}};function m({threshold:a,delay:b,trackVisibility:c,rootMargin:e,root:f,triggerOnce:g,skip:h,initialInView:i,fallbackInView:j,onChange:l}={}){var n;let[o,p]=d.useState(null),q=d.useRef(l),[r,s]=d.useState({inView:!!i,entry:void 0});q.current=l,d.useEffect(()=>{let d;if(!h&&o)return d=k(o,(a,b)=>{s({inView:a,entry:b}),q.current&&q.current(a,b),b.isIntersecting&&g&&d&&(d(),d=void 0)},{root:f,rootMargin:e,threshold:a,trackVisibility:c,delay:b},j),()=>{d&&d()}},[Array.isArray(a)?a.toString():a,o,f,e,g,h,c,j,b]);let t=null==(n=r.entry)?void 0:n.target,u=d.useRef(void 0);o||!t||g||h||u.current===t||(u.current=t,s({inView:!!i,entry:void 0}));let v=[p,r.inView,r.entry];return v.ref=v[0],v.inView=v[1],v.entry=v[2],v}},19121:a=>{"use strict";a.exports=require("next/dist/server/app-render/action-async-storage.external.js")},26713:a=>{"use strict";a.exports=require("next/dist/shared/lib/router/utils/is-bot")},27134:(a,b,c)=>{"use strict";c.r(b),c.d(b,{GlobalError:()=>D.a,__next_app__:()=>J,handler:()=>L,pages:()=>I,routeModule:()=>K,tree:()=>H});var d=c(49754),e=c(9117),f=c(46595),g=c(32324),h=c(39326),i=c(38928),j=c(20175),k=c(12),l=c(54290),m=c(12696),n=c(82802),o=c(77533),p=c(45229),q=c(32822),r=c(261),s=c(26453),t=c(52474),u=c(26713),v=c(51356),w=c(62685),x=c(36225),y=c(63446),z=c(2762),A=c(45742),B=c(86439),C=c(81170),D=c.n(C),E=c(62506),F=c(91203),G={};for(let a in E)0>["default","tree","pages","GlobalError","__next_app__","routeModule","handler"].indexOf(a)&&(G[a]=()=>E[a]);c.d(b,G);let H=["",{children:["__PAGE__",{},{page:[()=>Promise.resolve().then(c.bind(c,17742)),"/Users/alaahosni/Desktop/Hatly/Hatly_Website/app/page.tsx"]}]},{layout:[()=>Promise.resolve().then(c.bind(c,16953)),"/Users/alaahosni/Desktop/Hatly/Hatly_Website/app/layout.tsx"],"global-error":[()=>Promise.resolve().then(c.t.bind(c,81170,23)),"next/dist/client/components/builtin/global-error.js"],"not-found":[()=>Promise.resolve().then(c.t.bind(c,87028,23)),"next/dist/client/components/builtin/not-found.js"],forbidden:[()=>Promise.resolve().then(c.t.bind(c,90461,23)),"next/dist/client/components/builtin/forbidden.js"],unauthorized:[()=>Promise.resolve().then(c.t.bind(c,32768,23)),"next/dist/client/components/builtin/unauthorized.js"]}],I=["/Users/alaahosni/Desktop/Hatly/Hatly_Website/app/page.tsx"],J={require:c,loadChunk:()=>Promise.resolve()},K=new d.AppPageRouteModule({definition:{kind:e.RouteKind.APP_PAGE,page:"/page",pathname:"/",bundlePath:"",filename:"",appPaths:[]},userland:{loaderTree:H},distDir:".next",relativeProjectDir:""});async function L(a,b,d){var C;let G="/page";"/index"===G&&(G="/");let M=(0,h.getRequestMeta)(a,"postponed"),N=(0,h.getRequestMeta)(a,"minimalMode"),O=await K.prepare(a,b,{srcPage:G,multiZoneDraftMode:!1});if(!O)return b.statusCode=400,b.end("Bad Request"),null==d.waitUntil||d.waitUntil.call(d,Promise.resolve()),null;let{buildId:P,query:Q,params:R,parsedUrl:S,pageIsDynamic:T,buildManifest:U,nextFontManifest:V,reactLoadableManifest:W,serverActionsManifest:X,clientReferenceManifest:Y,subresourceIntegrityManifest:Z,prerenderManifest:$,isDraftMode:_,resolvedPathname:aa,revalidateOnlyGenerated:ab,routerServerContext:ac,nextConfig:ad,interceptionRoutePatterns:ae}=O,af=S.pathname||"/",ag=(0,r.normalizeAppPath)(G),{isOnDemandRevalidate:ah}=O,ai=K.match(af,$),aj=!!$.routes[aa],ak=!!(ai||aj||$.routes[ag]),al=a.headers["user-agent"]||"",am=(0,u.getBotType)(al),an=(0,p.isHtmlBotRequest)(a),ao=(0,h.getRequestMeta)(a,"isPrefetchRSCRequest")??"1"===a.headers[t.NEXT_ROUTER_PREFETCH_HEADER],ap=(0,h.getRequestMeta)(a,"isRSCRequest")??!!a.headers[t.RSC_HEADER],aq=(0,s.getIsPossibleServerAction)(a),ar=(0,m.checkIsAppPPREnabled)(ad.experimental.ppr)&&(null==(C=$.routes[ag]??$.dynamicRoutes[ag])?void 0:C.renderingMode)==="PARTIALLY_STATIC",as=!1,at=!1,au=ar?M:void 0,av=ar&&ap&&!ao,aw=(0,h.getRequestMeta)(a,"segmentPrefetchRSCRequest"),ax=!al||(0,p.shouldServeStreamingMetadata)(al,ad.htmlLimitedBots);an&&ar&&(ak=!1,ax=!1);let ay=!0===K.isDev||!ak||"string"==typeof M||av,az=an&&ar,aA=null;_||!ak||ay||aq||au||av||(aA=aa);let aB=aA;!aB&&K.isDev&&(aB=aa),K.isDev||_||!ak||!ap||av||(0,k.d)(a.headers);let aC={...E,tree:H,pages:I,GlobalError:D(),handler:L,routeModule:K,__next_app__:J};X&&Y&&(0,o.setReferenceManifestsSingleton)({page:G,clientReferenceManifest:Y,serverActionsManifest:X,serverModuleMap:(0,q.createServerModuleMap)({serverActionsManifest:X})});let aD=a.method||"GET",aE=(0,g.getTracer)(),aF=aE.getActiveScopeSpan();try{let f=K.getVaryHeader(aa,ae);b.setHeader("Vary",f);let k=async(c,d)=>{let e=new l.NodeNextRequest(a),f=new l.NodeNextResponse(b);return K.render(e,f,d).finally(()=>{if(!c)return;c.setAttributes({"http.status_code":b.statusCode,"next.rsc":!1});let d=aE.getRootSpanAttributes();if(!d)return;if(d.get("next.span_type")!==i.BaseServerSpan.handleRequest)return void console.warn(`Unexpected root span type '${d.get("next.span_type")}'. Please report this Next.js issue https://github.com/vercel/next.js`);let e=d.get("next.route");if(e){let a=`${aD} ${e}`;c.setAttributes({"next.route":e,"http.route":e,"next.span_name":a}),c.updateName(a)}else c.updateName(`${aD} ${a.url}`)})},m=async({span:e,postponed:f,fallbackRouteParams:g})=>{let i={query:Q,params:R,page:ag,sharedContext:{buildId:P},serverComponentsHmrCache:(0,h.getRequestMeta)(a,"serverComponentsHmrCache"),fallbackRouteParams:g,renderOpts:{App:()=>null,Document:()=>null,pageConfig:{},ComponentMod:aC,Component:(0,j.T)(aC),params:R,routeModule:K,page:G,postponed:f,shouldWaitOnAllReady:az,serveStreamingMetadata:ax,supportsDynamicResponse:"string"==typeof f||ay,buildManifest:U,nextFontManifest:V,reactLoadableManifest:W,subresourceIntegrityManifest:Z,serverActionsManifest:X,clientReferenceManifest:Y,setIsrStatus:null==ac?void 0:ac.setIsrStatus,dir:c(33873).join(process.cwd(),K.relativeProjectDir),isDraftMode:_,isRevalidate:ak&&!f&&!av,botType:am,isOnDemandRevalidate:ah,isPossibleServerAction:aq,assetPrefix:ad.assetPrefix,nextConfigOutput:ad.output,crossOrigin:ad.crossOrigin,trailingSlash:ad.trailingSlash,previewProps:$.preview,deploymentId:ad.deploymentId,enableTainting:ad.experimental.taint,htmlLimitedBots:ad.htmlLimitedBots,devtoolSegmentExplorer:ad.experimental.devtoolSegmentExplorer,reactMaxHeadersLength:ad.reactMaxHeadersLength,multiZoneDraftMode:!1,incrementalCache:(0,h.getRequestMeta)(a,"incrementalCache"),cacheLifeProfiles:ad.experimental.cacheLife,basePath:ad.basePath,serverActions:ad.experimental.serverActions,...as?{nextExport:!0,supportsDynamicResponse:!1,isStaticGeneration:!0,isRevalidate:!0,isDebugDynamicAccesses:as}:{},experimental:{isRoutePPREnabled:ar,expireTime:ad.expireTime,staleTimes:ad.experimental.staleTimes,cacheComponents:!!ad.experimental.cacheComponents,clientSegmentCache:!!ad.experimental.clientSegmentCache,clientParamParsing:!!ad.experimental.clientParamParsing,dynamicOnHover:!!ad.experimental.dynamicOnHover,inlineCss:!!ad.experimental.inlineCss,authInterrupts:!!ad.experimental.authInterrupts,clientTraceMetadata:ad.experimental.clientTraceMetadata||[]},waitUntil:d.waitUntil,onClose:a=>{b.on("close",a)},onAfterTaskError:()=>{},onInstrumentationRequestError:(b,c,d)=>K.onRequestError(a,b,d,ac),err:(0,h.getRequestMeta)(a,"invokeError"),dev:K.isDev}},l=await k(e,i),{metadata:m}=l,{cacheControl:n,headers:o={},fetchTags:p}=m;if(p&&(o[y.NEXT_CACHE_TAGS_HEADER]=p),a.fetchMetrics=m.fetchMetrics,ak&&(null==n?void 0:n.revalidate)===0&&!K.isDev&&!ar){let a=m.staticBailoutInfo,b=Object.defineProperty(Error(`Page changed from static to dynamic at runtime ${aa}${(null==a?void 0:a.description)?`, reason: ${a.description}`:""}
see more here https://nextjs.org/docs/messages/app-static-to-dynamic-error`),"__NEXT_ERROR_CODE",{value:"E132",enumerable:!1,configurable:!0});if(null==a?void 0:a.stack){let c=a.stack;b.stack=b.message+c.substring(c.indexOf("\n"))}throw b}return{value:{kind:v.CachedRouteKind.APP_PAGE,html:l,headers:o,rscData:m.flightData,postponed:m.postponed,status:m.statusCode,segmentData:m.segmentData},cacheControl:n}},o=async({hasResolved:c,previousCacheEntry:f,isRevalidating:g,span:i})=>{let j,k=!1===K.isDev,l=c||b.writableEnded;if(ah&&ab&&!f&&!N)return(null==ac?void 0:ac.render404)?await ac.render404(a,b):(b.statusCode=404,b.end("This page could not be found")),null;if(ai&&(j=(0,w.parseFallbackField)(ai.fallback)),j===w.FallbackMode.PRERENDER&&(0,u.isBot)(al)&&(!ar||an)&&(j=w.FallbackMode.BLOCKING_STATIC_RENDER),(null==f?void 0:f.isStale)===-1&&(ah=!0),ah&&(j!==w.FallbackMode.NOT_FOUND||f)&&(j=w.FallbackMode.BLOCKING_STATIC_RENDER),!N&&j!==w.FallbackMode.BLOCKING_STATIC_RENDER&&aB&&!l&&!_&&T&&(k||!aj)){let b;if((k||ai)&&j===w.FallbackMode.NOT_FOUND)throw new B.NoFallbackError;if(ar&&!ap){let c="string"==typeof(null==ai?void 0:ai.fallback)?ai.fallback:k?ag:null;if(b=await K.handleResponse({cacheKey:c,req:a,nextConfig:ad,routeKind:e.RouteKind.APP_PAGE,isFallback:!0,prerenderManifest:$,isRoutePPREnabled:ar,responseGenerator:async()=>m({span:i,postponed:void 0,fallbackRouteParams:k||at?(0,n.u)(ag):null}),waitUntil:d.waitUntil}),null===b)return null;if(b)return delete b.cacheControl,b}}let o=ah||g||!au?void 0:au;if(as&&void 0!==o)return{cacheControl:{revalidate:1,expire:void 0},value:{kind:v.CachedRouteKind.PAGES,html:x.default.EMPTY,pageData:{},headers:void 0,status:void 0}};let p=T&&ar&&((0,h.getRequestMeta)(a,"renderFallbackShell")||at)?(0,n.u)(af):null;return m({span:i,postponed:o,fallbackRouteParams:p})},p=async c=>{var f,g,i,j,k;let l,n=await K.handleResponse({cacheKey:aA,responseGenerator:a=>o({span:c,...a}),routeKind:e.RouteKind.APP_PAGE,isOnDemandRevalidate:ah,isRoutePPREnabled:ar,req:a,nextConfig:ad,prerenderManifest:$,waitUntil:d.waitUntil});if(_&&b.setHeader("Cache-Control","private, no-cache, no-store, max-age=0, must-revalidate"),K.isDev&&b.setHeader("Cache-Control","no-store, must-revalidate"),!n){if(aA)throw Object.defineProperty(Error("invariant: cache entry required but not generated"),"__NEXT_ERROR_CODE",{value:"E62",enumerable:!1,configurable:!0});return null}if((null==(f=n.value)?void 0:f.kind)!==v.CachedRouteKind.APP_PAGE)throw Object.defineProperty(Error(`Invariant app-page handler received invalid cache entry ${null==(i=n.value)?void 0:i.kind}`),"__NEXT_ERROR_CODE",{value:"E707",enumerable:!1,configurable:!0});let p="string"==typeof n.value.postponed;ak&&!av&&(!p||ao)&&(N||b.setHeader("x-nextjs-cache",ah?"REVALIDATED":n.isMiss?"MISS":n.isStale?"STALE":"HIT"),b.setHeader(t.NEXT_IS_PRERENDER_HEADER,"1"));let{value:q}=n;if(au)l={revalidate:0,expire:void 0};else if(N&&ap&&!ao&&ar)l={revalidate:0,expire:void 0};else if(!K.isDev)if(_)l={revalidate:0,expire:void 0};else if(ak){if(n.cacheControl)if("number"==typeof n.cacheControl.revalidate){if(n.cacheControl.revalidate<1)throw Object.defineProperty(Error(`Invalid revalidate configuration provided: ${n.cacheControl.revalidate} < 1`),"__NEXT_ERROR_CODE",{value:"E22",enumerable:!1,configurable:!0});l={revalidate:n.cacheControl.revalidate,expire:(null==(j=n.cacheControl)?void 0:j.expire)??ad.expireTime}}else l={revalidate:y.CACHE_ONE_YEAR,expire:void 0}}else b.getHeader("Cache-Control")||(l={revalidate:0,expire:void 0});if(n.cacheControl=l,"string"==typeof aw&&(null==q?void 0:q.kind)===v.CachedRouteKind.APP_PAGE&&q.segmentData){b.setHeader(t.NEXT_DID_POSTPONE_HEADER,"2");let c=null==(k=q.headers)?void 0:k[y.NEXT_CACHE_TAGS_HEADER];N&&ak&&c&&"string"==typeof c&&b.setHeader(y.NEXT_CACHE_TAGS_HEADER,c);let d=q.segmentData.get(aw);return void 0!==d?(0,A.sendRenderResult)({req:a,res:b,generateEtags:ad.generateEtags,poweredByHeader:ad.poweredByHeader,result:x.default.fromStatic(d,t.RSC_CONTENT_TYPE_HEADER),cacheControl:n.cacheControl}):(b.statusCode=204,(0,A.sendRenderResult)({req:a,res:b,generateEtags:ad.generateEtags,poweredByHeader:ad.poweredByHeader,result:x.default.EMPTY,cacheControl:n.cacheControl}))}let r=(0,h.getRequestMeta)(a,"onCacheEntry");if(r&&await r({...n,value:{...n.value,kind:"PAGE"}},{url:(0,h.getRequestMeta)(a,"initURL")}))return null;if(p&&au)throw Object.defineProperty(Error("Invariant: postponed state should not be present on a resume request"),"__NEXT_ERROR_CODE",{value:"E396",enumerable:!1,configurable:!0});if(q.headers){let a={...q.headers};for(let[c,d]of(N&&ak||delete a[y.NEXT_CACHE_TAGS_HEADER],Object.entries(a)))if(void 0!==d)if(Array.isArray(d))for(let a of d)b.appendHeader(c,a);else"number"==typeof d&&(d=d.toString()),b.appendHeader(c,d)}let s=null==(g=q.headers)?void 0:g[y.NEXT_CACHE_TAGS_HEADER];if(N&&ak&&s&&"string"==typeof s&&b.setHeader(y.NEXT_CACHE_TAGS_HEADER,s),!q.status||ap&&ar||(b.statusCode=q.status),!N&&q.status&&F.RedirectStatusCode[q.status]&&ap&&(b.statusCode=200),p&&b.setHeader(t.NEXT_DID_POSTPONE_HEADER,"1"),ap&&!_){if(void 0===q.rscData){if(q.postponed)throw Object.defineProperty(Error("Invariant: Expected postponed to be undefined"),"__NEXT_ERROR_CODE",{value:"E372",enumerable:!1,configurable:!0});return(0,A.sendRenderResult)({req:a,res:b,generateEtags:ad.generateEtags,poweredByHeader:ad.poweredByHeader,result:q.html,cacheControl:av?{revalidate:0,expire:void 0}:n.cacheControl})}return(0,A.sendRenderResult)({req:a,res:b,generateEtags:ad.generateEtags,poweredByHeader:ad.poweredByHeader,result:x.default.fromStatic(q.rscData,t.RSC_CONTENT_TYPE_HEADER),cacheControl:n.cacheControl})}let u=q.html;if(!p||N||ap)return(0,A.sendRenderResult)({req:a,res:b,generateEtags:ad.generateEtags,poweredByHeader:ad.poweredByHeader,result:u,cacheControl:n.cacheControl});if(as)return u.push(new ReadableStream({start(a){a.enqueue(z.ENCODED_TAGS.CLOSED.BODY_AND_HTML),a.close()}})),(0,A.sendRenderResult)({req:a,res:b,generateEtags:ad.generateEtags,poweredByHeader:ad.poweredByHeader,result:u,cacheControl:{revalidate:0,expire:void 0}});let w=new TransformStream;return u.push(w.readable),m({span:c,postponed:q.postponed,fallbackRouteParams:null}).then(async a=>{var b,c;if(!a)throw Object.defineProperty(Error("Invariant: expected a result to be returned"),"__NEXT_ERROR_CODE",{value:"E463",enumerable:!1,configurable:!0});if((null==(b=a.value)?void 0:b.kind)!==v.CachedRouteKind.APP_PAGE)throw Object.defineProperty(Error(`Invariant: expected a page response, got ${null==(c=a.value)?void 0:c.kind}`),"__NEXT_ERROR_CODE",{value:"E305",enumerable:!1,configurable:!0});await a.value.html.pipeTo(w.writable)}).catch(a=>{w.writable.abort(a).catch(a=>{console.error("couldn't abort transformer",a)})}),(0,A.sendRenderResult)({req:a,res:b,generateEtags:ad.generateEtags,poweredByHeader:ad.poweredByHeader,result:u,cacheControl:{revalidate:0,expire:void 0}})};if(!aF)return await aE.withPropagatedContext(a.headers,()=>aE.trace(i.BaseServerSpan.handleRequest,{spanName:`${aD} ${a.url}`,kind:g.SpanKind.SERVER,attributes:{"http.method":aD,"http.target":a.url}},p));await p(aF)}catch(b){throw b instanceof B.NoFallbackError||await K.onRequestError(a,b,{routerKind:"App Router",routePath:G,routeType:"render",revalidateReason:(0,f.c)({isRevalidate:ak,isOnDemandRevalidate:ah})},ac),b}}},28354:a=>{"use strict";a.exports=require("util")},29294:a=>{"use strict";a.exports=require("next/dist/server/app-render/work-async-storage.external.js")},33873:a=>{"use strict";a.exports=require("path")},38612:(a,b,c)=>{Promise.resolve().then(c.bind(c,98569))},41025:a=>{"use strict";a.exports=require("next/dist/server/app-render/dynamic-access-async-storage.external.js")},44386:(a,b)=>{"use strict";var c=Symbol.for("react.element"),d=Symbol.for("react.portal"),e=Symbol.for("react.fragment"),f=Symbol.for("react.strict_mode"),g=Symbol.for("react.profiler"),h=Symbol.for("react.provider"),i=Symbol.for("react.context"),j=Symbol.for("react.server_context"),k=Symbol.for("react.forward_ref"),l=Symbol.for("react.suspense"),m=Symbol.for("react.suspense_list"),n=Symbol.for("react.memo"),o=Symbol.for("react.lazy");Symbol.for("react.offscreen");Symbol.for("react.module.reference"),b.isFragment=function(a){return function(a){if("object"==typeof a&&null!==a){var b=a.$$typeof;switch(b){case c:switch(a=a.type){case e:case g:case f:case l:case m:return a;default:switch(a=a&&a.$$typeof){case j:case i:case k:case o:case n:case h:return a;default:return b}}case d:return b}}}(a)===e}},52126:(a,b,c)=>{"use strict";a.exports=c(44386)},55824:a=>{a.exports={loader:"loader_loader__ggim7",hide:"loader_hide__ubBPl",loaderImg:"loader_loaderImg__vMvh3",fadeInOut:"loader_fadeInOut__Twpvv",hueShift:"loader_hueShift__NZ8oa"}},57323:(a,b,c)=>{"use strict";c.d(b,{default:()=>s});var d=c(38301),e=c(43249),f=c(46127),g=c(76069),h=c(36297),i=c(66621),j=c(25873),k=c(29879),l=c(21124);let m=(0,k.A)(),n=(0,j.A)("div",{name:"MuiContainer",slot:"Root",overridesResolver:(a,b)=>{let{ownerState:c}=a;return[b.root,b[`maxWidth${(0,h.A)(String(c.maxWidth))}`],c.fixed&&b.fixed,c.disableGutters&&b.disableGutters]}}),o=a=>(0,i.A)({props:a,name:"MuiContainer",defaultTheme:m});var p=c(61140),q=c(74090),r=c(29764);let s=function(a={}){let{createStyledComponent:b=n,useThemeProps:c=o,componentName:i="MuiContainer"}=a,j=b(({theme:a,ownerState:b})=>({width:"100%",marginLeft:"auto",boxSizing:"border-box",marginRight:"auto",...!b.disableGutters&&{paddingLeft:a.spacing(2),paddingRight:a.spacing(2),[a.breakpoints.up("sm")]:{paddingLeft:a.spacing(3),paddingRight:a.spacing(3)}}}),({theme:a,ownerState:b})=>b.fixed&&Object.keys(a.breakpoints.values).reduce((b,c)=>{let d=a.breakpoints.values[c];return 0!==d&&(b[a.breakpoints.up(c)]={maxWidth:`${d}${a.breakpoints.unit}`}),b},{}),({theme:a,ownerState:b})=>({..."xs"===b.maxWidth&&{[a.breakpoints.up("xs")]:{maxWidth:Math.max(a.breakpoints.values.xs,444)}},...b.maxWidth&&"xs"!==b.maxWidth&&{[a.breakpoints.up(b.maxWidth)]:{maxWidth:`${a.breakpoints.values[b.maxWidth]}${a.breakpoints.unit}`}}}));return d.forwardRef(function(a,b){let d=c(a),{className:k,component:m="div",disableGutters:n=!1,fixed:o=!1,maxWidth:p="lg",classes:q,...r}=d,s={...d,component:m,disableGutters:n,fixed:o,maxWidth:p},t=((a,b)=>{let{classes:c,fixed:d,disableGutters:e,maxWidth:i}=a,j={root:["root",i&&`maxWidth${(0,h.A)(String(i))}`,d&&"fixed",e&&"disableGutters"]};return(0,g.A)(j,a=>(0,f.Ay)(b,a),c)})(s,i);return(0,l.jsx)(j,{as:m,ownerState:s,className:(0,e.A)(t.root,k),ref:b,...r})})}({createStyledComponent:(0,q.Ay)("div",{name:"MuiContainer",slot:"Root",overridesResolver:(a,b)=>{let{ownerState:c}=a;return[b.root,b[`maxWidth${(0,p.A)(String(c.maxWidth))}`],c.fixed&&b.fixed,c.disableGutters&&b.disableGutters]}}),useThemeProps:a=>(0,r.b)({props:a,name:"MuiContainer"})})},62580:(a,b,c)=>{Promise.resolve().then(c.bind(c,17742))},63033:a=>{"use strict";a.exports=require("next/dist/server/app-render/work-unit-async-storage.external.js")},86439:a=>{"use strict";a.exports=require("next/dist/shared/lib/no-fallback-error.external")},90134:(a,b,c)=>{"use strict";c.d(b,{A:()=>f});var d=c(42681),e=c(21124);let f=(0,d.A)((0,e.jsx)("path",{d:"M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5m13.5-9 1.96 2.5H17V9.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5"}),"LocalShipping")},98569:(a,b,c)=>{"use strict";c.r(b),c.d(b,{default:()=>bk});var d=c(21124),e=c(38301),f=c.t(e,2),g=c(48627),h=c(75721),i=c(58788),j=c(73478),k=c(42681);let l=(0,k.A)((0,d.jsx)("path",{d:"M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"}),"Apple");var m=c(4452),n=c(3991),o=c.n(n);function p(){return(0,d.jsx)(g.default,{sx:{display:"flex",flexDirection:"column",alignItems:"flex-start",marginTop:"40px"},children:(0,d.jsxs)(g.default,{sx:{display:"flex",flexDirection:{xs:"column",sm:"row"},gap:"20px",flexWrap:"wrap",maxWidth:"500px",width:"100%"},children:[(0,d.jsx)(i.P.div,{whileHover:{scale:1.05},whileTap:{scale:.95},transition:{type:"spring",stiffness:400,damping:10},children:(0,d.jsxs)(j.A,{variant:"contained",sx:{flex:1,minWidth:"220px",height:"60px",background:"rgba(0, 0, 0, 0.3)",color:"#fff",borderRadius:"12px",boxShadow:"0 4px 30px rgba(0, 0, 0, 0.2)",fontSize:"16px",fontWeight:"bold",textTransform:"none",backdropFilter:"blur(8px)",border:"1px solid rgba(255, 255, 255, 0.1)",transition:"all 0.4s cubic-bezier(0.4, 0, 0.2, 1)","&:hover":{background:"rgba(0, 0, 0, 0.5)",boxShadow:"0 8px 40px rgba(0, 0, 0, 0.3)",border:"1px solid rgba(255, 255, 255, 0.2)",transform:"translateY(-2px)"},"& svg":{marginRight:"10px",fontSize:"30px",transition:"transform 0.3s ease"},"&:hover svg":{transform:"scale(1.1)"}},component:o(),href:"#",children:[(0,d.jsx)(l,{}),"App Store"]})}),(0,d.jsx)(i.P.div,{whileHover:{scale:1.05},whileTap:{scale:.95},transition:{type:"spring",stiffness:400,damping:10},children:(0,d.jsxs)(j.A,{variant:"contained",sx:{flex:1,minWidth:"220px",height:"60px",background:"rgba(0, 0, 0, 0.3)",color:"#fff",borderRadius:"12px",boxShadow:"0 4px 30px rgba(0, 0, 0, 0.2)",fontSize:"16px",fontWeight:"bold",textTransform:"none",backdropFilter:"blur(8px)",border:"1px solid rgba(255, 255, 255, 0.1)",transition:"all 0.4s cubic-bezier(0.4, 0, 0.2, 1)","&:hover":{background:"rgba(0, 0, 0, 0.5)",boxShadow:"0 8px 40px rgba(0, 0, 0, 0.3)",border:"1px solid rgba(255, 255, 255, 0.2)",transform:"translateY(-2px)"},"& svg":{marginRight:"10px",fontSize:"30px",transition:"transform 0.3s ease"},"&:hover svg":{transform:"scale(1.1)"}},component:o(),href:"#",children:[(0,d.jsx)(m.N8X,{}),"Google Play"]})})]})})}function q(){let[a,b]=(0,e.useState)({x:0,y:0});return(0,d.jsxs)(g.default,{onMouseMove:a=>{let{innerWidth:c,innerHeight:d}=window;b({x:(a.clientY/d-.5)*15,y:(a.clientX/c-.5)*15})},onMouseLeave:()=>{b({x:0,y:0})},sx:{position:"relative",width:"100%",minHeight:"100vh",overflow:"hidden",pb:{xs:8,md:12},display:"flex",alignItems:"center"},children:[(0,d.jsxs)(g.default,{sx:{position:"absolute",top:0,left:0,width:"100%",height:"100%",zIndex:-2,background:"rgba(0,0,0,0.7)"},children:[(0,d.jsx)("img",{src:"/images/Hatly Landing Page (20).png",alt:"Background",style:{position:"absolute",width:"100%",height:"100%",objectFit:"cover",opacity:.6}}),(0,d.jsx)(g.default,{sx:{position:"absolute",width:"100%",height:"100%",background:"linear-gradient(135deg, rgba(65,65,218,0.2) 0%, rgba(0,0,0,0.5) 100%)"}})]}),(0,d.jsx)(g.default,{sx:{width:"100%",maxWidth:"1400px",mx:"auto",px:{xs:3,md:6,lg:10},py:{xs:10,md:12},display:"flex",flexDirection:{xs:"column",md:"row"},alignItems:"center",justifyContent:"space-between",gap:{xs:6,md:10}},children:(0,d.jsxs)(g.default,{sx:{flex:1,display:"flex",flexDirection:"column",alignItems:{xs:"center",md:"flex-start"},textAlign:{xs:"center",md:"left"}},children:[(0,d.jsx)(i.P.div,{initial:{opacity:0,y:50},animate:{opacity:1,y:0},transition:{duration:.8,ease:"easeOut"},children:(0,d.jsxs)(h.default,{variant:"h6",fontWeight:"bold",mb:3,sx:{color:"white",fontSize:{xs:"1.5rem",sm:"2rem",md:"2.5rem",lg:"3rem"},lineHeight:1.2,letterSpacing:"0.5px",fontFamily:"'Poppins', sans-serif",textShadow:"0 2px 10px rgba(0,0,0,0.3)"},children:["Get what you need from anywhere ",(0,d.jsx)("br",{}),"in the world ",(0,d.jsx)("br",{}),(0,d.jsx)(g.default,{component:"span",sx:{background:"linear-gradient(90deg, #ffff, #4141DA)",WebkitBackgroundClip:"text",backgroundClip:"text",color:"transparent"},children:"Hatly brings it"})," ","straight\xa0to\xa0you."]})}),(0,d.jsx)(i.P.div,{initial:{opacity:0,y:50},animate:{opacity:1,y:0},transition:{delay:.2,duration:.8,ease:"easeOut"},children:(0,d.jsxs)(h.default,{variant:"subtitle1",sx:{color:"rgba(255,255,255,0.85)",mt:2,mb:4,fontSize:{xs:"1rem",md:"1.1rem"},maxWidth:"600px",lineHeight:1.7},children:["With Hatly, the world is within your reach ",(0,d.jsx)("br",{}),"Order from anywhere and let reliable travelers bring\xa0it\xa0to\xa0you."]})}),(0,d.jsx)(i.P.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{delay:.4,duration:.8,ease:"easeOut"},style:{width:"100%"},children:(0,d.jsx)(g.default,{sx:{mt:4,width:"100%",maxWidth:{xs:"100%",sm:"400px",md:"100%"}},children:(0,d.jsx)(p,{})})})]})}),(0,d.jsx)(g.default,{sx:{position:"absolute",bottom:"10%",left:"5%",width:"100px",height:"100px",borderRadius:"50%",background:"radial-gradient(circle, rgba(65,65,218,0.3) 0%, rgba(65,65,218,0) 70%)",filter:"blur(5px)",zIndex:-1}}),(0,d.jsx)(g.default,{sx:{position:"absolute",top:"20%",right:"10%",width:"150px",height:"150px",borderRadius:"50%",background:"radial-gradient(circle, rgba(65,65,218,0.3) 0%, rgba(65,65,218,0) 70%)",filter:"blur(10px)",zIndex:-1}})]})}var r=c(99900),s=c(74090),t=c(58867);c(18541),c(24497),c(19406),c(5451),c(21817),c(70857);var u=d.Fragment,v=function(a,b,c){return t.h.call(b,"css")?d.jsx(t.E,(0,t.c)(a,b),c):d.jsx(a,b,c)},w=c(78871),x=c(17757),y=c(52126);(0,w.i7)`
  from,
  20%,
  53%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
    transform: translate3d(0, 0, 0);
  }

  40%,
  43% {
    animation-timing-function: cubic-bezier(0.755, 0.05, 0.855, 0.06);
    transform: translate3d(0, -30px, 0) scaleY(1.1);
  }

  70% {
    animation-timing-function: cubic-bezier(0.755, 0.05, 0.855, 0.06);
    transform: translate3d(0, -15px, 0) scaleY(1.05);
  }

  80% {
    transition-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
    transform: translate3d(0, 0, 0) scaleY(0.95);
  }

  90% {
    transform: translate3d(0, -4px, 0) scaleY(1.02);
  }
`,(0,w.i7)`
  from,
  50%,
  to {
    opacity: 1;
  }

  25%,
  75% {
    opacity: 0;
  }
`,(0,w.i7)`
  0% {
    transform: translateX(0);
  }

  6.5% {
    transform: translateX(-6px) rotateY(-9deg);
  }

  18.5% {
    transform: translateX(5px) rotateY(7deg);
  }

  31.5% {
    transform: translateX(-3px) rotateY(-5deg);
  }

  43.5% {
    transform: translateX(2px) rotateY(3deg);
  }

  50% {
    transform: translateX(0);
  }
`,(0,w.i7)`
  0% {
    transform: scale(1);
  }

  14% {
    transform: scale(1.3);
  }

  28% {
    transform: scale(1);
  }

  42% {
    transform: scale(1.3);
  }

  70% {
    transform: scale(1);
  }
`,(0,w.i7)`
  from,
  11.1%,
  to {
    transform: translate3d(0, 0, 0);
  }

  22.2% {
    transform: skewX(-12.5deg) skewY(-12.5deg);
  }

  33.3% {
    transform: skewX(6.25deg) skewY(6.25deg);
  }

  44.4% {
    transform: skewX(-3.125deg) skewY(-3.125deg);
  }

  55.5% {
    transform: skewX(1.5625deg) skewY(1.5625deg);
  }

  66.6% {
    transform: skewX(-0.78125deg) skewY(-0.78125deg);
  }

  77.7% {
    transform: skewX(0.390625deg) skewY(0.390625deg);
  }

  88.8% {
    transform: skewX(-0.1953125deg) skewY(-0.1953125deg);
  }
`,(0,w.i7)`
  from {
    transform: scale3d(1, 1, 1);
  }

  50% {
    transform: scale3d(1.05, 1.05, 1.05);
  }

  to {
    transform: scale3d(1, 1, 1);
  }
`,(0,w.i7)`
  from {
    transform: scale3d(1, 1, 1);
  }

  30% {
    transform: scale3d(1.25, 0.75, 1);
  }

  40% {
    transform: scale3d(0.75, 1.25, 1);
  }

  50% {
    transform: scale3d(1.15, 0.85, 1);
  }

  65% {
    transform: scale3d(0.95, 1.05, 1);
  }

  75% {
    transform: scale3d(1.05, 0.95, 1);
  }

  to {
    transform: scale3d(1, 1, 1);
  }
`,(0,w.i7)`
  from,
  to {
    transform: translate3d(0, 0, 0);
  }

  10%,
  30%,
  50%,
  70%,
  90% {
    transform: translate3d(-10px, 0, 0);
  }

  20%,
  40%,
  60%,
  80% {
    transform: translate3d(10px, 0, 0);
  }
`,(0,w.i7)`
  from,
  to {
    transform: translate3d(0, 0, 0);
  }

  10%,
  30%,
  50%,
  70%,
  90% {
    transform: translate3d(-10px, 0, 0);
  }

  20%,
  40%,
  60%,
  80% {
    transform: translate3d(10px, 0, 0);
  }
`,(0,w.i7)`
  from,
  to {
    transform: translate3d(0, 0, 0);
  }

  10%,
  30%,
  50%,
  70%,
  90% {
    transform: translate3d(0, -10px, 0);
  }

  20%,
  40%,
  60%,
  80% {
    transform: translate3d(0, 10px, 0);
  }
`,(0,w.i7)`
  20% {
    transform: rotate3d(0, 0, 1, 15deg);
  }

  40% {
    transform: rotate3d(0, 0, 1, -10deg);
  }

  60% {
    transform: rotate3d(0, 0, 1, 5deg);
  }

  80% {
    transform: rotate3d(0, 0, 1, -5deg);
  }

  to {
    transform: rotate3d(0, 0, 1, 0deg);
  }
`,(0,w.i7)`
  from {
    transform: scale3d(1, 1, 1);
  }

  10%,
  20% {
    transform: scale3d(0.9, 0.9, 0.9) rotate3d(0, 0, 1, -3deg);
  }

  30%,
  50%,
  70%,
  90% {
    transform: scale3d(1.1, 1.1, 1.1) rotate3d(0, 0, 1, 3deg);
  }

  40%,
  60%,
  80% {
    transform: scale3d(1.1, 1.1, 1.1) rotate3d(0, 0, 1, -3deg);
  }

  to {
    transform: scale3d(1, 1, 1);
  }
`,(0,w.i7)`
  from {
    transform: translate3d(0, 0, 0);
  }

  15% {
    transform: translate3d(-25%, 0, 0) rotate3d(0, 0, 1, -5deg);
  }

  30% {
    transform: translate3d(20%, 0, 0) rotate3d(0, 0, 1, 3deg);
  }

  45% {
    transform: translate3d(-15%, 0, 0) rotate3d(0, 0, 1, -3deg);
  }

  60% {
    transform: translate3d(10%, 0, 0) rotate3d(0, 0, 1, 2deg);
  }

  75% {
    transform: translate3d(-5%, 0, 0) rotate3d(0, 0, 1, -1deg);
  }

  to {
    transform: translate3d(0, 0, 0);
  }
`;let z=(0,w.i7)`
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
`,A=(0,w.i7)`
  from {
    opacity: 0;
    transform: translate3d(-100%, 100%, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,B=(0,w.i7)`
  from {
    opacity: 0;
    transform: translate3d(100%, 100%, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,C=(0,w.i7)`
  from {
    opacity: 0;
    transform: translate3d(0, -100%, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,D=(0,w.i7)`
  from {
    opacity: 0;
    transform: translate3d(0, -2000px, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,E=(0,w.i7)`
  from {
    opacity: 0;
    transform: translate3d(-100%, 0, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,F=(0,w.i7)`
  from {
    opacity: 0;
    transform: translate3d(-2000px, 0, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,G=(0,w.i7)`
  from {
    opacity: 0;
    transform: translate3d(100%, 0, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,H=(0,w.i7)`
  from {
    opacity: 0;
    transform: translate3d(2000px, 0, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,I=(0,w.i7)`
  from {
    opacity: 0;
    transform: translate3d(-100%, -100%, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,J=(0,w.i7)`
  from {
    opacity: 0;
    transform: translate3d(100%, -100%, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,K=(0,w.i7)`
  from {
    opacity: 0;
    transform: translate3d(0, 100%, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,L=(0,w.i7)`
  from {
    opacity: 0;
    transform: translate3d(0, 2000px, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`;function M(a){var b;return b=()=>null,c=>c?a():b()}function N(a){return M(()=>({opacity:0}))(a)}let O=a=>{let{cascade:b=!1,damping:c=.5,delay:d=0,duration:f=1e3,fraction:g=0,keyframes:h=E,triggerOnce:i=!1,className:j,style:k,childClassName:l,childStyle:m,children:n,onVisibilityChange:o}=a,p=(0,e.useMemo)(()=>(function({duration:a=1e3,delay:b=0,timingFunction:c="ease",keyframes:d=E,iterationCount:e=1}){return(0,w.AH)`
    animation-duration: ${a}ms;
    animation-timing-function: ${c};
    animation-delay: ${b}ms;
    animation-name: ${d};
    animation-direction: normal;
    animation-fill-mode: both;
    animation-iteration-count: ${e};

    @media (prefers-reduced-motion: reduce) {
      animation: none;
    }
  `})({keyframes:h,duration:f}),[f,h]);return void 0==n?null:!function(a){return"string"==typeof a||"number"==typeof a||"boolean"==typeof a}(n)?(0,y.isFragment)(n)?v(R,{...a,animationStyles:p}):v(u,{children:e.Children.map(n,(h,n)=>{if(!(0,e.isValidElement)(h))return null;let q=d+(b?n*f*c:0);switch(h.type){case"ol":case"ul":return v(w.Z2,{children:({cx:b})=>v(h.type,{...h.props,className:b(j,h.props.className),style:Object.assign({},k,h.props.style),children:v(O,{...a,children:h.props.children})})});case"li":return v(x.pL,{threshold:g,triggerOnce:i,onChange:o,children:({inView:a,ref:b})=>v(w.Z2,{children:({cx:c})=>v(h.type,{...h.props,ref:b,className:c(l,h.props.className),css:M(()=>p)(a),style:Object.assign({},m,h.props.style,N(!a),{animationDelay:q+"ms"})})})});default:return v(x.pL,{threshold:g,triggerOnce:i,onChange:o,children:({inView:a,ref:b})=>v("div",{ref:b,className:j,css:M(()=>p)(a),style:Object.assign({},k,N(!a),{animationDelay:q+"ms"}),children:v(w.Z2,{children:({cx:a})=>v(h.type,{...h.props,className:a(l,h.props.className),style:Object.assign({},m,h.props.style)})})})})}})}):v(Q,{...a,animationStyles:p,children:String(n)})},P={display:"inline-block",whiteSpace:"pre"},Q=a=>{var b,c;let{animationStyles:d,cascade:e=!1,damping:f=.5,delay:g=0,duration:h=1e3,fraction:i=0,triggerOnce:j=!1,className:k,style:l,children:m,onVisibilityChange:n}=a,{ref:o,inView:p}=(0,x.Wx)({triggerOnce:j,threshold:i,onChange:n});return(b=()=>v("div",{ref:o,className:k,style:Object.assign({},l,P),children:m.split("").map((a,b)=>v("span",{css:M(()=>d)(p),style:{animationDelay:g+b*h*f+"ms"},children:a},b))}),c=()=>v(R,{...a,children:m}),a=>a?b():c())(e)},R=a=>{let{animationStyles:b,fraction:c=0,triggerOnce:d=!1,className:e,style:f,children:g,onVisibilityChange:h}=a,{ref:i,inView:j}=(0,x.Wx)({triggerOnce:d,threshold:c,onChange:h});return v("div",{ref:i,className:e,css:M(()=>b)(j),style:Object.assign({},f,N(!j)),children:g})};(0,w.i7)`
  from,
  20%,
  40%,
  60%,
  80%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }

  0% {
    opacity: 0;
    transform: scale3d(0.3, 0.3, 0.3);
  }

  20% {
    transform: scale3d(1.1, 1.1, 1.1);
  }

  40% {
    transform: scale3d(0.9, 0.9, 0.9);
  }

  60% {
    opacity: 1;
    transform: scale3d(1.03, 1.03, 1.03);
  }

  80% {
    transform: scale3d(0.97, 0.97, 0.97);
  }

  to {
    opacity: 1;
    transform: scale3d(1, 1, 1);
  }
`,(0,w.i7)`
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }

  0% {
    opacity: 0;
    transform: translate3d(0, -3000px, 0) scaleY(3);
  }

  60% {
    opacity: 1;
    transform: translate3d(0, 25px, 0) scaleY(0.9);
  }

  75% {
    transform: translate3d(0, -10px, 0) scaleY(0.95);
  }

  90% {
    transform: translate3d(0, 5px, 0) scaleY(0.985);
  }

  to {
    transform: translate3d(0, 0, 0);
  }
`,(0,w.i7)`
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }

  0% {
    opacity: 0;
    transform: translate3d(-3000px, 0, 0) scaleX(3);
  }

  60% {
    opacity: 1;
    transform: translate3d(25px, 0, 0) scaleX(1);
  }

  75% {
    transform: translate3d(-10px, 0, 0) scaleX(0.98);
  }

  90% {
    transform: translate3d(5px, 0, 0) scaleX(0.995);
  }

  to {
    transform: translate3d(0, 0, 0);
  }
`,(0,w.i7)`
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }

  from {
    opacity: 0;
    transform: translate3d(3000px, 0, 0) scaleX(3);
  }

  60% {
    opacity: 1;
    transform: translate3d(-25px, 0, 0) scaleX(1);
  }

  75% {
    transform: translate3d(10px, 0, 0) scaleX(0.98);
  }

  90% {
    transform: translate3d(-5px, 0, 0) scaleX(0.995);
  }

  to {
    transform: translate3d(0, 0, 0);
  }
`,(0,w.i7)`
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }

  from {
    opacity: 0;
    transform: translate3d(0, 3000px, 0) scaleY(5);
  }

  60% {
    opacity: 1;
    transform: translate3d(0, -20px, 0) scaleY(0.9);
  }

  75% {
    transform: translate3d(0, 10px, 0) scaleY(0.95);
  }

  90% {
    transform: translate3d(0, -5px, 0) scaleY(0.985);
  }

  to {
    transform: translate3d(0, 0, 0);
  }
`,(0,w.i7)`
  20% {
    transform: scale3d(0.9, 0.9, 0.9);
  }

  50%,
  55% {
    opacity: 1;
    transform: scale3d(1.1, 1.1, 1.1);
  }

  to {
    opacity: 0;
    transform: scale3d(0.3, 0.3, 0.3);
  }
`,(0,w.i7)`
  20% {
    transform: translate3d(0, 10px, 0) scaleY(0.985);
  }

  40%,
  45% {
    opacity: 1;
    transform: translate3d(0, -20px, 0) scaleY(0.9);
  }

  to {
    opacity: 0;
    transform: translate3d(0, 2000px, 0) scaleY(3);
  }
`,(0,w.i7)`
  20% {
    opacity: 1;
    transform: translate3d(20px, 0, 0) scaleX(0.9);
  }

  to {
    opacity: 0;
    transform: translate3d(-2000px, 0, 0) scaleX(2);
  }
`,(0,w.i7)`
  20% {
    opacity: 1;
    transform: translate3d(-20px, 0, 0) scaleX(0.9);
  }

  to {
    opacity: 0;
    transform: translate3d(2000px, 0, 0) scaleX(2);
  }
`,(0,w.i7)`
  20% {
    transform: translate3d(0, -10px, 0) scaleY(0.985);
  }

  40%,
  45% {
    opacity: 1;
    transform: translate3d(0, 20px, 0) scaleY(0.9);
  }

  to {
    opacity: 0;
    transform: translate3d(0, -2000px, 0) scaleY(3);
  }
`;let S=(0,w.i7)`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
  }
`,T=(0,w.i7)`
  from {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }

  to {
    opacity: 0;
    transform: translate3d(-100%, 100%, 0);
  }
`,U=(0,w.i7)`
  from {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }

  to {
    opacity: 0;
    transform: translate3d(100%, 100%, 0);
  }
`,V=(0,w.i7)`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
    transform: translate3d(0, 100%, 0);
  }
`,W=(0,w.i7)`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
    transform: translate3d(0, 2000px, 0);
  }
`,X=(0,w.i7)`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
    transform: translate3d(-100%, 0, 0);
  }
`,Y=(0,w.i7)`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
    transform: translate3d(-2000px, 0, 0);
  }
`,Z=(0,w.i7)`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
    transform: translate3d(100%, 0, 0);
  }
`,$=(0,w.i7)`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
    transform: translate3d(2000px, 0, 0);
  }
`,_=(0,w.i7)`
  from {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }

  to {
    opacity: 0;
    transform: translate3d(-100%, -100%, 0);
  }
`,aa=(0,w.i7)`
  from {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }

  to {
    opacity: 0;
    transform: translate3d(100%, -100%, 0);
  }
`,ab=(0,w.i7)`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
    transform: translate3d(0, -100%, 0);
  }
`,ac=(0,w.i7)`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
    transform: translate3d(0, -2000px, 0);
  }
`,ad=a=>{let{big:b=!1,direction:c,reverse:d=!1,...f}=a;return v(O,{keyframes:(0,e.useMemo)(()=>(function(a,b,c){switch(c){case"bottom-left":return b?T:A;case"bottom-right":return b?U:B;case"down":return a?b?W:D:b?V:C;case"left":return a?b?Y:F:b?X:E;case"right":return a?b?$:H:b?Z:G;case"top-left":return b?_:I;case"top-right":return b?aa:J;case"up":return a?b?ac:L:b?ab:K;default:return b?S:z}})(b,d,c),[b,c,d]),...f})};(0,w.i7)`
  from {
    transform: perspective(400px) scale3d(1, 1, 1) translate3d(0, 0, 0) rotate3d(0, 1, 0, -360deg);
    animation-timing-function: ease-out;
  }

  40% {
    transform: perspective(400px) scale3d(1, 1, 1) translate3d(0, 0, 150px)
      rotate3d(0, 1, 0, -190deg);
    animation-timing-function: ease-out;
  }

  50% {
    transform: perspective(400px) scale3d(1, 1, 1) translate3d(0, 0, 150px)
      rotate3d(0, 1, 0, -170deg);
    animation-timing-function: ease-in;
  }

  80% {
    transform: perspective(400px) scale3d(0.95, 0.95, 0.95) translate3d(0, 0, 0)
      rotate3d(0, 1, 0, 0deg);
    animation-timing-function: ease-in;
  }

  to {
    transform: perspective(400px) scale3d(1, 1, 1) translate3d(0, 0, 0) rotate3d(0, 1, 0, 0deg);
    animation-timing-function: ease-in;
  }
`,(0,w.i7)`
  from {
    transform: perspective(400px) rotate3d(1, 0, 0, 90deg);
    animation-timing-function: ease-in;
    opacity: 0;
  }

  40% {
    transform: perspective(400px) rotate3d(1, 0, 0, -20deg);
    animation-timing-function: ease-in;
  }

  60% {
    transform: perspective(400px) rotate3d(1, 0, 0, 10deg);
    opacity: 1;
  }

  80% {
    transform: perspective(400px) rotate3d(1, 0, 0, -5deg);
  }

  to {
    transform: perspective(400px);
  }
`,(0,w.i7)`
  from {
    transform: perspective(400px) rotate3d(0, 1, 0, 90deg);
    animation-timing-function: ease-in;
    opacity: 0;
  }

  40% {
    transform: perspective(400px) rotate3d(0, 1, 0, -20deg);
    animation-timing-function: ease-in;
  }

  60% {
    transform: perspective(400px) rotate3d(0, 1, 0, 10deg);
    opacity: 1;
  }

  80% {
    transform: perspective(400px) rotate3d(0, 1, 0, -5deg);
  }

  to {
    transform: perspective(400px);
  }
`,(0,w.i7)`
  from {
    transform: perspective(400px);
  }

  30% {
    transform: perspective(400px) rotate3d(1, 0, 0, -20deg);
    opacity: 1;
  }

  to {
    transform: perspective(400px) rotate3d(1, 0, 0, 90deg);
    opacity: 0;
  }
`,(0,w.i7)`
  from {
    transform: perspective(400px);
  }

  30% {
    transform: perspective(400px) rotate3d(0, 1, 0, -15deg);
    opacity: 1;
  }

  to {
    transform: perspective(400px) rotate3d(0, 1, 0, 90deg);
    opacity: 0;
  }
`,(0,w.i7)`
  0% {
    animation-timing-function: ease-in-out;
  }

  20%,
  60% {
    transform: rotate3d(0, 0, 1, 80deg);
    animation-timing-function: ease-in-out;
  }

  40%,
  80% {
    transform: rotate3d(0, 0, 1, 60deg);
    animation-timing-function: ease-in-out;
    opacity: 1;
  }

  to {
    transform: translate3d(0, 700px, 0);
    opacity: 0;
  }
`,(0,w.i7)`
  from {
    opacity: 0;
    transform: scale(0.1) rotate(30deg);
    transform-origin: center bottom;
  }

  50% {
    transform: rotate(-10deg);
  }

  70% {
    transform: rotate(3deg);
  }

  to {
    opacity: 1;
    transform: scale(1);
  }
`,(0,w.i7)`
  from {
    opacity: 0;
    transform: translate3d(-100%, 0, 0) rotate3d(0, 0, 1, -120deg);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,(0,w.i7)`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
    transform: translate3d(100%, 0, 0) rotate3d(0, 0, 1, 120deg);
  }
`,(0,w.i7)`
  from {
    transform: rotate3d(0, 0, 1, -200deg);
    opacity: 0;
  }

  to {
    transform: translate3d(0, 0, 0);
    opacity: 1;
  }
`,(0,w.i7)`
  from {
    transform: rotate3d(0, 0, 1, -45deg);
    opacity: 0;
  }

  to {
    transform: translate3d(0, 0, 0);
    opacity: 1;
  }
`,(0,w.i7)`
  from {
    transform: rotate3d(0, 0, 1, 45deg);
    opacity: 0;
  }

  to {
    transform: translate3d(0, 0, 0);
    opacity: 1;
  }
`,(0,w.i7)`
  from {
    transform: rotate3d(0, 0, 1, 45deg);
    opacity: 0;
  }

  to {
    transform: translate3d(0, 0, 0);
    opacity: 1;
  }
`,(0,w.i7)`
  from {
    transform: rotate3d(0, 0, 1, -90deg);
    opacity: 0;
  }

  to {
    transform: translate3d(0, 0, 0);
    opacity: 1;
  }
`,(0,w.i7)`
  from {
    opacity: 1;
  }

  to {
    transform: rotate3d(0, 0, 1, 200deg);
    opacity: 0;
  }
`,(0,w.i7)`
  from {
    opacity: 1;
  }

  to {
    transform: rotate3d(0, 0, 1, 45deg);
    opacity: 0;
  }
`,(0,w.i7)`
  from {
    opacity: 1;
  }

  to {
    transform: rotate3d(0, 0, 1, -45deg);
    opacity: 0;
  }
`,(0,w.i7)`
  from {
    opacity: 1;
  }

  to {
    transform: rotate3d(0, 0, 1, -45deg);
    opacity: 0;
  }
`,(0,w.i7)`
  from {
    opacity: 1;
  }

  to {
    transform: rotate3d(0, 0, 1, 90deg);
    opacity: 0;
  }
`;let ae=(0,w.i7)`
  from {
    transform: translate3d(0, -100%, 0);
    visibility: visible;
  }

  to {
    transform: translate3d(0, 0, 0);
  }
`,af=(0,w.i7)`
  from {
    transform: translate3d(-100%, 0, 0);
    visibility: visible;
  }

  to {
    transform: translate3d(0, 0, 0);
  }
`,ag=(0,w.i7)`
  from {
    transform: translate3d(100%, 0, 0);
    visibility: visible;
  }

  to {
    transform: translate3d(0, 0, 0);
  }
`,ah=(0,w.i7)`
  from {
    transform: translate3d(0, 100%, 0);
    visibility: visible;
  }

  to {
    transform: translate3d(0, 0, 0);
  }
`,ai=(0,w.i7)`
  from {
    transform: translate3d(0, 0, 0);
  }

  to {
    visibility: hidden;
    transform: translate3d(0, 100%, 0);
  }
`,aj=(0,w.i7)`
  from {
    transform: translate3d(0, 0, 0);
  }

  to {
    visibility: hidden;
    transform: translate3d(-100%, 0, 0);
  }
`,ak=(0,w.i7)`
  from {
    transform: translate3d(0, 0, 0);
  }

  to {
    visibility: hidden;
    transform: translate3d(100%, 0, 0);
  }
`,al=(0,w.i7)`
  from {
    transform: translate3d(0, 0, 0);
  }

  to {
    visibility: hidden;
    transform: translate3d(0, -100%, 0);
  }
`,am=a=>{let{direction:b,reverse:c=!1,...d}=a;return v(O,{keyframes:(0,e.useMemo)(()=>(function(a,b){switch(b){case"down":return a?ai:ae;case"right":return a?ak:ag;case"up":return a?al:ah;default:return a?aj:af}})(c,b),[b,c]),...d})},an=(0,w.i7)`
  from {
    opacity: 0;
    transform: scale3d(0.3, 0.3, 0.3);
  }

  50% {
    opacity: 1;
  }
`,ao=(0,w.i7)`
  from {
    opacity: 0;
    transform: scale3d(0.1, 0.1, 0.1) translate3d(0, -1000px, 0);
    animation-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19);
  }

  60% {
    opacity: 1;
    transform: scale3d(0.475, 0.475, 0.475) translate3d(0, 60px, 0);
    animation-timing-function: cubic-bezier(0.175, 0.885, 0.32, 1);
  }
`,ap=(0,w.i7)`
  from {
    opacity: 0;
    transform: scale3d(0.1, 0.1, 0.1) translate3d(-1000px, 0, 0);
    animation-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19);
  }

  60% {
    opacity: 1;
    transform: scale3d(0.475, 0.475, 0.475) translate3d(10px, 0, 0);
    animation-timing-function: cubic-bezier(0.175, 0.885, 0.32, 1);
  }
`,aq=(0,w.i7)`
  from {
    opacity: 0;
    transform: scale3d(0.1, 0.1, 0.1) translate3d(1000px, 0, 0);
    animation-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19);
  }

  60% {
    opacity: 1;
    transform: scale3d(0.475, 0.475, 0.475) translate3d(-10px, 0, 0);
    animation-timing-function: cubic-bezier(0.175, 0.885, 0.32, 1);
  }
`,ar=(0,w.i7)`
  from {
    opacity: 0;
    transform: scale3d(0.1, 0.1, 0.1) translate3d(0, 1000px, 0);
    animation-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19);
  }

  60% {
    opacity: 1;
    transform: scale3d(0.475, 0.475, 0.475) translate3d(0, -60px, 0);
    animation-timing-function: cubic-bezier(0.175, 0.885, 0.32, 1);
  }
`,as=(0,w.i7)`
  from {
    opacity: 1;
  }

  50% {
    opacity: 0;
    transform: scale3d(0.3, 0.3, 0.3);
  }

  to {
    opacity: 0;
  }
`,at=(0,w.i7)`
  40% {
    opacity: 1;
    transform: scale3d(0.475, 0.475, 0.475) translate3d(0, -60px, 0);
    animation-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19);
  }

  to {
    opacity: 0;
    transform: scale3d(0.1, 0.1, 0.1) translate3d(0, 2000px, 0);
    animation-timing-function: cubic-bezier(0.175, 0.885, 0.32, 1);
  }
`,au=(0,w.i7)`
  40% {
    opacity: 1;
    transform: scale3d(0.475, 0.475, 0.475) translate3d(42px, 0, 0);
  }

  to {
    opacity: 0;
    transform: scale(0.1) translate3d(-2000px, 0, 0);
  }
`,av=(0,w.i7)`
  40% {
    opacity: 1;
    transform: scale3d(0.475, 0.475, 0.475) translate3d(-42px, 0, 0);
  }

  to {
    opacity: 0;
    transform: scale(0.1) translate3d(2000px, 0, 0);
  }
`,aw=(0,w.i7)`
  40% {
    opacity: 1;
    transform: scale3d(0.475, 0.475, 0.475) translate3d(0, 60px, 0);
    animation-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19);
  }

  to {
    opacity: 0;
    transform: scale3d(0.1, 0.1, 0.1) translate3d(0, -2000px, 0);
    animation-timing-function: cubic-bezier(0.175, 0.885, 0.32, 1);
  }
`,ax=a=>{let{direction:b,reverse:c=!1,...d}=a;return v(O,{keyframes:(0,e.useMemo)(()=>(function(a,b){switch(b){case"down":return a?at:ao;case"left":return a?au:ap;case"right":return a?av:aq;case"up":return a?aw:ar;default:return a?as:an}})(c,b),[b,c]),...d})};var ay=c(90134);let az=(0,k.A)((0,d.jsx)("path",{d:"M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m0 4c1.93 0 3.5 1.57 3.5 3.5S13.93 13 12 13s-3.5-1.57-3.5-3.5S10.07 6 12 6m0 14c-2.03 0-4.43-.82-6.14-2.88C7.55 15.8 9.68 15 12 15s4.45.8 6.14 2.12C16.43 19.18 14.03 20 12 20"}),"AccountCircle"),aA=(0,k.A)((0,d.jsx)("path",{d:"M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2m0 14H4v-6h16zm0-10H4V6h16z"}),"Payment"),aB=(0,k.A)((0,d.jsx)("path",{d:"M14.43 10 12 2l-2.43 8H2l6.18 4.41L5.83 22 12 17.31 18.18 22l-2.35-7.59L22 10z"}),"StarRate"),aC=(0,s.Ay)(h.default)(({theme:a})=>({color:"#4141DA",fontWeight:600,marginBottom:a.spacing(2),position:"relative",textAlign:"center","&:after":{content:'""',position:"absolute",bottom:"-12px",left:"50%",transform:"translateX(-50%)",width:"80px",height:"3px",background:"linear-gradient(to right, ${theme.palette.primary.main}, ${theme.palette.secondary.main})",borderRadius:"3px"}})),aD=(0,s.Ay)(r.A)(({theme:a})=>({position:"relative",borderRadius:"20px",overflow:"hidden",width:"300px",boxShadow:"none",backgroundColor:"transparent","@keyframes rotate":{"0%":{transform:"rotate(0deg)"},"100%":{transform:"rotate(360deg)"}}})),aE=[{icon:(0,d.jsx)(ay.A,{sx:{fontSize:50}}),title:"Shipment Posting",desc:"Shoppers can create shipment listings on the platform."},{icon:(0,d.jsx)(az,{sx:{fontSize:50}}),title:"Traveler Profiles",desc:"Travelers can create profiles showcasing their itineraries."},{icon:(0,d.jsx)(aA,{sx:{fontSize:50}}),title:"Secure Payments",desc:"Secure transactions with funds held in escrow."},{icon:(0,d.jsx)(aB,{sx:{fontSize:50}}),title:"Rating and Reviews",desc:"Rate and review to build trust within the community."}],aF=()=>(0,d.jsxs)(g.default,{sx:{background:"#f5f5f5",py:8,textAlign:"center"},children:[(0,d.jsx)(ad,{children:(0,d.jsx)(g.default,{textAlign:"center",mb:6,children:(0,d.jsx)(aC,{variant:"h4",component:"h2",children:"Inside The Platform"})})}),(0,d.jsxs)(g.default,{sx:{display:"flex",flexDirection:{xs:"column",md:"row"},alignItems:{xs:"center",md:"flex-end"},justifyContent:"center",gap:6,px:2},children:[(0,d.jsxs)(g.default,{sx:{display:"flex",flexDirection:"column",gap:6,width:{md:"300px"}},children:[(0,d.jsx)(am,{direction:"left",triggerOnce:!0,children:(0,d.jsx)(aD,{children:(0,d.jsxs)(g.default,{sx:{p:3,height:"100%",display:"flex",flexDirection:"column",alignItems:"center",backgroundColor:"transparent",transition:"all 0.5s ease","&:hover":{"& .icon":{color:"#4141DA",transform:"scale(1.5)"}}},children:[(0,d.jsx)(g.default,{mb:2,className:"icon",sx:{transition:"all 0.3s ease",color:"#4141DA",padding:"14px",width:"80px",height:"80px",borderRadius:"50%",position:"relative",display:"flex",alignItems:"center",justifyContent:"center","&:before":{content:'""',position:"absolute",top:0,left:0,right:0,bottom:0,borderRadius:"50%",padding:"3px",background:"linear-gradient(90deg, #4141DA, #FF8E53)",WebkitMask:"linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",WebkitMaskComposite:"xor",maskComposite:"exclude",animation:"rotate 1s linear infinite"}},children:aE[0].icon}),(0,d.jsx)(h.default,{variant:"h6",fontWeight:700,mb:1,children:aE[0].title}),(0,d.jsx)(h.default,{fontSize:"0.9rem",textAlign:"center",children:aE[0].desc})]})})}),(0,d.jsx)(am,{direction:"left",triggerOnce:!0,delay:200,children:(0,d.jsx)(aD,{children:(0,d.jsxs)(g.default,{sx:{p:3,height:"100%",display:"flex",flexDirection:"column",alignItems:"center",backgroundColor:"transparent",transition:"all 0.5s ease","&:hover":{"& .icon":{color:"#4141DA",transform:"scale(1.5)"}}},children:[(0,d.jsx)(g.default,{mb:2,className:"icon",sx:{transition:"all 0.3s ease",color:"#4141DA",padding:"14px",width:"80px",height:"80px",borderRadius:"50%",position:"relative",display:"flex",alignItems:"center",justifyContent:"center","&:before":{content:'""',position:"absolute",top:0,left:0,right:0,bottom:0,borderRadius:"50%",padding:"3px",background:"linear-gradient(90deg, #4141DA, #FF8E53)",WebkitMask:"linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",WebkitMaskComposite:"xor",maskComposite:"exclude",animation:"rotate 1s linear infinite"}},children:aE[1].icon}),(0,d.jsx)(h.default,{variant:"h6",fontWeight:700,mb:1,children:aE[1].title}),(0,d.jsx)(h.default,{fontSize:"0.9rem",textAlign:"center",children:aE[1].desc})]})})})]}),(0,d.jsx)(ad,{triggerOnce:!0,children:(0,d.jsx)(g.default,{sx:{display:{xs:"none",md:"block"},width:{xs:"100%",md:"400px"},flexShrink:0,px:{xs:0,md:2}},children:(0,d.jsx)(g.default,{component:"img",src:"/images/phone screen1-Photoroom.png",alt:"Platform overview",sx:{width:"100%",height:"100%",position:"relative",top:"20px",minHeight:"700px",objectFit:"cover"}})})}),(0,d.jsxs)(g.default,{sx:{display:"flex",flexDirection:"column",gap:6,width:{md:"300px"}},children:[(0,d.jsx)(am,{direction:"right",triggerOnce:!0,children:(0,d.jsx)(aD,{children:(0,d.jsxs)(g.default,{sx:{p:3,height:"100%",display:"flex",flexDirection:"column",alignItems:"center",backgroundColor:"transparent",transition:"all 0.5s ease","&:hover":{"& .icon":{color:"#4141DA",transform:"scale(1.5)"}}},children:[(0,d.jsx)(g.default,{mb:2,className:"icon",sx:{transition:"all 0.3s ease",color:"#4141DA",padding:"14px",width:"80px",height:"80px",borderRadius:"50%",position:"relative",display:"flex",alignItems:"center",justifyContent:"center","&:before":{content:'""',position:"absolute",top:0,left:0,right:0,bottom:0,borderRadius:"50%",padding:"3px",background:"linear-gradient(90deg, #4141DA, #FF8E53)",WebkitMask:"linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",WebkitMaskComposite:"xor",maskComposite:"exclude",animation:"rotate 1s linear infinite"}},children:aE[2].icon}),(0,d.jsx)(h.default,{variant:"h6",fontWeight:700,mb:1,children:aE[2].title}),(0,d.jsx)(h.default,{fontSize:"0.9rem",textAlign:"center",children:aE[2].desc})]})})}),(0,d.jsx)(am,{direction:"right",triggerOnce:!0,delay:200,children:(0,d.jsx)(aD,{children:(0,d.jsxs)(g.default,{sx:{p:3,height:"100%",display:"flex",flexDirection:"column",alignItems:"center",backgroundColor:"transparent",transition:"all 0.5s ease","&:hover":{"& .icon":{color:"#4141DA",transform:"scale(1.5)"}}},children:[(0,d.jsx)(g.default,{mb:2,className:"icon",sx:{transition:"all 0.3s ease",color:"#4141DA",padding:"14px",width:"80px",height:"80px",borderRadius:"50%",position:"relative",display:"flex",alignItems:"center",justifyContent:"center","&:before":{content:'""',position:"absolute",top:0,left:0,right:0,bottom:0,borderRadius:"50%",padding:"3px",background:"linear-gradient(90deg, #4141DA, #FF8E53)",WebkitMask:"linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",WebkitMaskComposite:"xor",maskComposite:"exclude",animation:"rotate 1s linear infinite"}},children:aE[3].icon}),(0,d.jsx)(h.default,{variant:"h6",fontWeight:700,mb:1,children:aE[3].title}),(0,d.jsx)(h.default,{fontSize:"0.9rem",textAlign:"center",children:aE[3].desc})]})})})]})]})]});var aG=c(43249),aH=c(76069),aI=c(29764),aJ=c(35763),aK=c(46127);function aL(a){return(0,aK.Ay)("MuiCard",a)}(0,aJ.A)("MuiCard",["root"]);let aM=(0,s.Ay)(r.A,{name:"MuiCard",slot:"Root",overridesResolver:(a,b)=>b.root})({overflow:"hidden"}),aN=e.forwardRef(function(a,b){let c=(0,aI.b)({props:a,name:"MuiCard"}),{className:e,raised:f=!1,...g}=c,h={...c,raised:f},i=(a=>{let{classes:b}=a;return(0,aH.A)({root:["root"]},aL,b)})(h);return(0,d.jsx)(aM,{className:(0,aG.A)(i.root,e),elevation:f?8:void 0,ref:b,ownerState:h,...g})});function aO(a){return(0,aK.Ay)("MuiCardContent",a)}(0,aJ.A)("MuiCardContent",["root"]);let aP=(0,s.Ay)("div",{name:"MuiCardContent",slot:"Root",overridesResolver:(a,b)=>b.root})({padding:16,"&:last-child":{paddingBottom:24}}),aQ=e.forwardRef(function(a,b){let c=(0,aI.b)({props:a,name:"MuiCardContent"}),{className:e,component:f="div",...g}=c,h={...c,component:f},i=(a=>{let{classes:b}=a;return(0,aH.A)({root:["root"]},aO,b)})(h);return(0,d.jsx)(aP,{as:f,className:(0,aG.A)(i.root,e),ownerState:h,ref:b,...g})});function aR(a){return(0,aK.Ay)("MuiCardMedia",a)}(0,aJ.A)("MuiCardMedia",["root","media","img"]);let aS=(0,s.Ay)("div",{name:"MuiCardMedia",slot:"Root",overridesResolver:(a,b)=>{let{ownerState:c}=a,{isMediaComponent:d,isImageComponent:e}=c;return[b.root,d&&b.media,e&&b.img]}})({display:"block",backgroundSize:"cover",backgroundRepeat:"no-repeat",backgroundPosition:"center",variants:[{props:{isMediaComponent:!0},style:{width:"100%"}},{props:{isImageComponent:!0},style:{objectFit:"cover"}}]}),aT=["video","audio","picture","iframe","img"],aU=["picture","img"],aV=e.forwardRef(function(a,b){let c=(0,aI.b)({props:a,name:"MuiCardMedia"}),{children:e,className:f,component:g="div",image:h,src:i,style:j,...k}=c,l=aT.includes(g),m=!l&&h?{backgroundImage:`url("${h}")`,...j}:j,n={...c,component:g,isMediaComponent:l,isImageComponent:aU.includes(g)},o=(a=>{let{classes:b,isMediaComponent:c,isImageComponent:d}=a;return(0,aH.A)({root:["root",c&&"media",d&&"img"]},aR,b)})(n);return(0,d.jsx)(aS,{className:(0,aG.A)(o.root,f),as:g,role:!l&&h?"img":void 0,ref:b,style:m,ownerState:n,src:l?h||i:void 0,...k,children:e})}),aW=(0,s.Ay)(h.default)(({theme:a})=>({color:"#4141DA",fontWeight:600,marginBottom:a.spacing(2),position:"relative",textAlign:"center","&:after":{content:'""',position:"absolute",bottom:"-12px",left:"50%",transform:"translateX(-50%)",width:"80px",height:"3px",background:`linear-gradient(to right, ${a.palette.primary.main}, ${a.palette.secondary.main})`,borderRadius:"3px"}}));function aX(){return(0,d.jsxs)("div",{style:{textAlign:"center",paddingBlock:"70px",background:"#f5f5f5"},children:[(0,d.jsx)(ad,{children:(0,d.jsxs)(g.default,{textAlign:"center",mb:6,children:[(0,d.jsx)(aW,{variant:"h4",component:"h2",children:"How Hatly Works"}),(0,d.jsx)(h.default,{variant:"subtitle1",sx:{color:"text.secondary",maxWidth:"700px",margin:"0 auto"},children:"Three simple steps to get your items delivered through  trusted travellers."})]})}),(0,d.jsxs)(g.default,{sx:{display:"flex",flexDirection:{xs:"column",md:"row"},gap:{xs:4,md:6},justifyContent:"center",alignItems:"center"},p:4,children:[(0,d.jsx)(am,{direction:"left",cascade:!0,children:(0,d.jsxs)(aN,{sx:{maxWidth:345,width:{xs:"100%",sm:300,md:345},boxShadow:3,transition:"transform 0.3s ease, box-shadow 0.3s ease","&:hover":{transform:"translateY(-10px)",boxShadow:"0 10px 20px rgba(0,0,0,0.2)"}},children:[(0,d.jsx)(aV,{component:"img",sx:{height:250,width:"100%",objectFit:"cover",borderRadius:"8px 8px 0 0",transition:"transform 0.3s ease"},image:"/images/Create Account (5).png",title:"Create"}),(0,d.jsxs)(aQ,{children:[(0,d.jsx)(h.default,{gutterBottom:!0,variant:"h5",component:"div",sx:{color:"#4141DA",fontWeight:"bold"},children:"Post Your Request"}),(0,d.jsx)(h.default,{variant:"body2",sx:{color:"text.secondary"},children:"Simply describe what you need shipped, where it's going, and when you need it there. Our intuitive platform makes it easy to create your shipping request in minutes."})]})]})}),(0,d.jsxs)(aN,{sx:{maxWidth:345,width:{xs:"100%",sm:300,md:345},boxShadow:3,transition:"transform 0.3s ease, box-shadow 0.3s ease",marginBottom:{xs:"40px",md:"120px"},"&:hover":{transform:"translateY(-10px)",boxShadow:"0 10px 20px rgba(0,0,0,0.2)"}},children:[(0,d.jsx)(aV,{component:"img",sx:{height:250,width:"100%",objectFit:"cover",borderRadius:"8px 8px 0 0",transition:"transform 0.3s ease"},image:"/images/connecting.png",title:"Connect"}),(0,d.jsxs)(aQ,{children:[(0,d.jsx)(h.default,{gutterBottom:!0,variant:"h5",component:"div",sx:{color:"#4141DA",fontWeight:"bold"},children:"Match With Travelers"}),(0,d.jsx)(h.default,{variant:"body2",sx:{color:"text.secondary"},children:"Our smart matching system connects you with verified travelers heading to your destination. You'll see profiles, ratings, and estimated delivery times."})]})]}),(0,d.jsx)(am,{direction:"right",cascade:!0,children:(0,d.jsxs)(aN,{sx:{maxWidth:345,width:{xs:"100%",sm:300,md:345},boxShadow:3,transition:"transform 0.3s ease, box-shadow 0.3s ease","&:hover":{transform:"translateY(-10px)",boxShadow:"0 10px 20px rgba(0,0,0,0.2)"}},children:[(0,d.jsx)(aV,{component:"img",sx:{height:250,width:"100%",objectFit:"cover",borderRadius:"8px 8px 0 0",transition:"transform 0.3s ease"},image:"/images/delivering.png",title:"Deliver"}),(0,d.jsxs)(aQ,{children:[(0,d.jsx)(h.default,{gutterBottom:!0,variant:"h5",component:"div",sx:{color:"#4141DA",fontWeight:"bold"},children:"Deliver"}),(0,d.jsx)(h.default,{variant:"body2",sx:{color:"text.secondary"},children:"Receive your product safely and quickly, hand-delivered by a trusted traveler. Hatly makes global shopping easy, personal, and secure."})]})]})})]})]})}var aY=c(90849),aZ=c(26527),a$=c(64778),a_=c(16689);let a0={...f}.useSyncExternalStore;function a1(a={}){let{themeId:b}=a;return function(a,c={}){let d=(0,a_.A)();d&&b&&(d=d[b]||d);let{defaultMatches:f=!1,matchMedia:g=null,ssrMatchMedia:h=null,noSsr:i=!1}=(0,a$.A)({name:"MuiUseMediaQuery",props:c,theme:d}),j="function"==typeof a?a(d):a;return(void 0!==a0?function(a,b,c,d,f){let g=e.useCallback(()=>b,[b]),h=e.useMemo(()=>{if(f&&c)return()=>c(a).matches;if(null!==d){let{matches:b}=d(a);return()=>b}return g},[g,a,d,f,c]),[i,j]=e.useMemo(()=>{if(null===c)return[g,()=>()=>{}];let b=c(a);return[()=>b.matches,a=>(b.addEventListener("change",a),()=>{b.removeEventListener("change",a)})]},[g,c,a]);return a0(j,i,h)}:function(a,b,c,d,f){let[g,h]=e.useState(()=>f&&c?c(a).matches:d?d(a).matches:b);return(0,aZ.A)(()=>{if(!c)return;let b=c(a),d=()=>{h(b.matches)};return d(),b.addEventListener("change",d),()=>{b.removeEventListener("change",d)}},[a,c]),g})(j=j.replace(/^@media( ?)/m,""),f,g,h,i)}}a1();let a2=a1({themeId:c(61218).A});var a3=c(57323),a4=c(40324);let a5=(0,s.Ay)(g.default)(({theme:a})=>({display:"flex",flexDirection:"column",alignItems:"center",padding:a.spacing(3),borderRadius:"16px",height:"auto",minHeight:"400px",position:"relative",overflow:"hidden",transition:"all 0.3s ease","&:hover":{transform:"translateY(-5px)"}})),a6=(0,s.Ay)("img")(({theme:a})=>({width:"180px",height:"180px",objectFit:"cover",marginBottom:a.spacing(2),borderRadius:"50%",[a.breakpoints.up("md")]:{"&:hover":{transform:"scale(1.03)"}}})),a7=(0,s.Ay)(h.default)(({theme:a})=>({color:"#4141DA",fontWeight:600,marginBottom:a.spacing(2),textAlign:"center",position:"relative","&:after":{content:'""',position:"absolute",bottom:"-12px",left:"50%",transform:"translateX(-50%)",width:"80px",height:"3px",background:`linear-gradient(to right, ${a.palette.primary.main}, ${a.palette.secondary.main})`,borderRadius:"3px"}})),a8=function(){return a2((0,aY.A)().breakpoints.down("md")),(0,d.jsx)(g.default,{sx:{display:"flex",flexDirection:"column",justifyContent:"center",minHeight:"auto",background:"linear-gradient(to bottom, #f9f9ff 0%, #ffffff 100%)",py:{xs:4,md:6}},children:(0,d.jsxs)(a3.default,{maxWidth:"lg",sx:{display:"flex",flexDirection:"column",justifyContent:"center"},children:[(0,d.jsx)(ad,{children:(0,d.jsxs)(g.default,{textAlign:"center",mb:4,children:[(0,d.jsx)(a7,{variant:"h4",component:"h2",children:"Why We're Different"}),(0,d.jsx)(h.default,{variant:"subtitle1",color:"textSecondary",maxWidth:"700px",margin:"0 auto",mt:2,children:"Discover what makes Hatly unique"})]})}),(0,d.jsx)(a4.A,{container:!0,spacing:3,justifyContent:"center",sx:{flexWrap:{xs:"wrap",md:"nowrap"},alignItems:"stretch"},children:[{title:"Affordable Shipping",description:"By using travelers as couriers,\nHatly provides a cheaper alternative\nto traditional shipping companies.",image:"/images/shipping-removebg-preview.png",direction:"left"},{title:"Earn While You Travel",description:"Travelers can earn money effortlessly\nwithout much extra effort, making it\nan attractive option for travelers.",image:"/images/eaarn-removebg-preview.png",direction:"right"}].map((a,b)=>(0,d.jsx)(a4.A,{item:!0,xs:12,md:4,sx:{minWidth:0,display:"flex"},children:(0,d.jsx)(am,{direction:"right",cascade:!0,children:(0,d.jsxs)(a5,{sx:{width:"100%"},children:[(0,d.jsx)(ax,{children:(0,d.jsx)(g.default,{sx:{width:"100%"},children:(0,d.jsx)(a6,{src:a.image,alt:a.title})})}),(0,d.jsx)(g.default,{textAlign:"center",width:"100%",sx:{px:1},children:(0,d.jsxs)(ad,{direction:"up",children:[(0,d.jsx)(h.default,{variant:"h5",component:"h3",gutterBottom:!0,sx:{fontWeight:600,color:"#4141DA",mb:2},children:a.title}),(0,d.jsx)(h.default,{variant:"body1",color:"textSecondary",sx:{lineHeight:1.6,mb:2},children:a.description})]})})]})})},b))})]})})},a9=(0,k.A)((0,d.jsx)("path",{d:"m18 12 4-4-4-4v3H3v2h15zM6 12l-4 4 4 4v-3h15v-2H6z"}),"SyncAlt"),ba=(0,k.A)((0,d.jsx)("path",{d:"M7.58 4.08 6.15 2.65C3.75 4.48 2.17 7.3 2.03 10.5h2c.15-2.65 1.51-4.97 3.55-6.42m12.39 6.42h2c-.15-3.2-1.73-6.02-4.12-7.85l-1.42 1.43c2.02 1.45 3.39 3.77 3.54 6.42M18 11c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2zm-6 11c.14 0 .27-.01.4-.04.65-.14 1.18-.58 1.44-1.18q.15-.36.15-.78h-4c.01 1.1.9 2 2.01 2"}),"NotificationsActive"),bb=(0,k.A)((0,d.jsx)("path",{d:"M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5zm-2 16-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9z"}),"VerifiedUser"),bc=(0,k.A)((0,d.jsx)("path",{d:"M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2m-5.97 4.06L14.09 6l1.41 1.41L16.91 6l1.06 1.06-1.41 1.41 1.41 1.41-1.06 1.06-1.41-1.4-1.41 1.41-1.06-1.06 1.41-1.41zm-6.78.66h5v1.5h-5zM11.5 16h-2v2H8v-2H6v-1.5h2v-2h1.5v2h2zm6.5 1.25h-5v-1.5h5zm0-2.5h-5v-1.5h5z"}),"Calculate"),bd=(0,s.Ay)(h.default)(({theme:a})=>({color:"#4141DA",fontWeight:600,marginBottom:a.spacing(2),position:"relative",textAlign:"center","&:after":{content:'""',position:"absolute",bottom:"-12px",left:"50%",transform:"translateX(-50%)",width:"80px",height:"3px",background:"linear-gradient(to right, ${theme.palette.primary.main}, ${theme.palette.secondary.main})",borderRadius:"3px"}})),be=(0,s.Ay)(r.A)(({theme:a})=>({position:"relative",borderRadius:"20px",overflow:"hidden",width:"300px",boxShadow:"none",backgroundColor:"transparent","@keyframes rotate":{"0%":{transform:"rotate(0deg)"},"100%":{transform:"rotate(360deg)"}}})),bf=[{icon:(0,d.jsx)(a9,{sx:{fontSize:50}}),title:"Matching Algorithm",desc:"Hatly uses an intelligent algorithm that matches travelers to shipments based on their travel route, available luggage space, and the reward being offered."},{icon:(0,d.jsx)(ba,{sx:{fontSize:50}}),title:"Tracking and Notifications",desc:"Shoppers and travelers can track the progress of their shipments in real-time. Both parties receive notifications about the status of the delivery."},{icon:(0,d.jsx)(bb,{sx:{fontSize:50}}),title:"Shipment Insurance",desc:"Shoppers can opt for additional insurance to cover any damage or loss during the shipment process, providing more peace of mind."},{icon:(0,d.jsx)(bc,{sx:{fontSize:50}}),title:"Custom Fees Calculation",desc:"Hatly automatically calculates the total cost for the shopper, including platform fees, traveler compensation, and shipping-related costs, factoring in weight, value, and destination."}],bg=()=>(0,d.jsxs)(g.default,{sx:{background:"#f5f5f5",py:8,textAlign:"center"},children:[(0,d.jsx)(ad,{children:(0,d.jsx)(g.default,{textAlign:"center",mb:6,children:(0,d.jsx)(bd,{variant:"h4",component:"h2",children:"Inside The Platform"})})}),(0,d.jsxs)(g.default,{sx:{display:"flex",flexDirection:{xs:"column",md:"row"},alignItems:{xs:"center",md:"flex-end"},justifyContent:"center",gap:6,px:2},children:[(0,d.jsxs)(g.default,{sx:{display:"flex",flexDirection:"column",gap:6,width:{md:"300px"}},children:[(0,d.jsx)(am,{direction:"left",triggerOnce:!0,children:(0,d.jsx)(be,{children:(0,d.jsxs)(g.default,{sx:{p:3,height:"100%",display:"flex",flexDirection:"column",alignItems:"center",backgroundColor:"transparent",transition:"all 0.5s ease","&:hover":{"& .icon":{color:"#4141DA",transform:"scale(1.5)"}}},children:[(0,d.jsx)(g.default,{mb:2,className:"icon",sx:{transition:"all 0.3s ease",color:"#4141DA",padding:"14px",width:"80px",height:"80px",borderRadius:"50%",position:"relative",display:"flex",alignItems:"center",justifyContent:"center","&:before":{content:'""',position:"absolute",top:0,left:0,right:0,bottom:0,borderRadius:"50%",padding:"3px",background:"linear-gradient(90deg, #4141DA, #FF8E53)",WebkitMask:"linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",WebkitMaskComposite:"xor",maskComposite:"exclude",animation:"rotate 1s linear infinite"}},children:bf[0].icon}),(0,d.jsx)(h.default,{variant:"h6",fontWeight:700,mb:1,children:bf[0].title}),(0,d.jsx)(h.default,{fontSize:"0.9rem",textAlign:"center",children:bf[0].desc})]})})}),(0,d.jsx)(am,{direction:"left",triggerOnce:!0,delay:200,children:(0,d.jsx)(be,{children:(0,d.jsxs)(g.default,{sx:{p:3,height:"100%",display:"flex",flexDirection:"column",alignItems:"center",backgroundColor:"transparent",transition:"all 0.5s ease","&:hover":{"& .icon":{color:"#4141DA",transform:"scale(1.5)"}}},children:[(0,d.jsx)(g.default,{mb:2,className:"icon",sx:{transition:"all 0.3s ease",color:"#4141DA",padding:"14px",width:"80px",height:"80px",borderRadius:"50%",position:"relative",display:"flex",alignItems:"center",justifyContent:"center","&:before":{content:'""',position:"absolute",top:0,left:0,right:0,bottom:0,borderRadius:"50%",padding:"3px",background:"linear-gradient(90deg, #4141DA, #FF8E53)",WebkitMask:"linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",WebkitMaskComposite:"xor",maskComposite:"exclude",animation:"rotate 1s linear infinite"}},children:bf[1].icon}),(0,d.jsx)(h.default,{variant:"h6",fontWeight:700,mb:1,children:bf[1].title}),(0,d.jsx)(h.default,{fontSize:"0.9rem",textAlign:"center",children:bf[1].desc})]})})})]}),(0,d.jsx)(ad,{triggerOnce:!0,children:(0,d.jsx)(g.default,{sx:{display:{xs:"none",md:"block"},width:{xs:"100%",md:"400px"},flexShrink:0,px:{xs:0,md:2}},children:(0,d.jsx)(g.default,{component:"img",src:"/images/phone screen1-Photoroom.png",alt:"Platform overview",sx:{width:"100%",height:"100%",position:"relative",top:"20px",minHeight:"700px",objectFit:"cover"}})})}),(0,d.jsxs)(g.default,{sx:{display:"flex",flexDirection:"column",gap:6,width:{md:"300px"}},children:[(0,d.jsx)(am,{direction:"right",triggerOnce:!0,children:(0,d.jsx)(be,{children:(0,d.jsxs)(g.default,{sx:{p:3,height:"100%",display:"flex",flexDirection:"column",alignItems:"center",backgroundColor:"transparent",transition:"all 0.5s ease","&:hover":{"& .icon":{color:"#4141DA",transform:"scale(1.5)"}}},children:[(0,d.jsx)(g.default,{mb:2,className:"icon",sx:{transition:"all 0.3s ease",color:"#4141DA",padding:"14px",width:"80px",height:"80px",borderRadius:"50%",position:"relative",display:"flex",alignItems:"center",justifyContent:"center","&:before":{content:'""',position:"absolute",top:0,left:0,right:0,bottom:0,borderRadius:"50%",padding:"3px",background:"linear-gradient(90deg, #4141DA, #FF8E53)",WebkitMask:"linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",WebkitMaskComposite:"xor",maskComposite:"exclude",animation:"rotate 1s linear infinite"}},children:bf[2].icon}),(0,d.jsx)(h.default,{variant:"h6",fontWeight:700,mb:1,children:bf[2].title}),(0,d.jsx)(h.default,{fontSize:"0.9rem",textAlign:"center",children:bf[2].desc})]})})}),(0,d.jsx)(am,{direction:"right",triggerOnce:!0,delay:200,children:(0,d.jsx)(be,{children:(0,d.jsxs)(g.default,{sx:{p:3,height:"100%",display:"flex",flexDirection:"column",alignItems:"center",backgroundColor:"transparent",transition:"all 0.5s ease","&:hover":{"& .icon":{color:"#4141DA",transform:"scale(1.5)"}}},children:[(0,d.jsx)(g.default,{mb:2,className:"icon",sx:{transition:"all 0.3s ease",color:"#4141DA",padding:"14px",width:"80px",height:"80px",borderRadius:"50%",position:"relative",display:"flex",alignItems:"center",justifyContent:"center","&:before":{content:'""',position:"absolute",top:0,left:0,right:0,bottom:0,borderRadius:"50%",padding:"3px",background:"linear-gradient(90deg, #4141DA, #FF8E53)",WebkitMask:"linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",WebkitMaskComposite:"xor",maskComposite:"exclude",animation:"rotate 1s linear infinite"}},children:bf[3].icon}),(0,d.jsx)(h.default,{variant:"h6",fontWeight:700,mb:1,children:bf[3].title}),(0,d.jsx)(h.default,{fontSize:"0.9rem",textAlign:"center",children:bf[3].desc})]})})})]})]})]});var bh=c(55824),bi=c.n(bh);let bj=()=>(0,d.jsx)("div",{className:bi().loader,children:(0,d.jsx)("div",{className:bi().svgWrapper,children:(0,d.jsx)("img",{src:"/images/logo CMYK-05.png",alt:"Loading...",className:bi().loaderImg})})});function bk(){let[a,b]=(0,e.useState)(!0);return a?(0,d.jsx)(bj,{}):(0,d.jsxs)("div",{children:[(0,d.jsx)(q,{}),(0,d.jsx)(aF,{}),(0,d.jsx)(aX,{}),(0,d.jsx)(bg,{}),(0,d.jsx)(a8,{})]})}}};var b=require("../webpack-runtime.js");b.C(a);var c=b.X(0,[546,478,967,595],()=>b(b.s=27134));module.exports=c})();