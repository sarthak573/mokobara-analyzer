(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[185],{57296:function(e,t,a){Promise.resolve().then(a.t.bind(a,58877,23)),Promise.resolve().then(a.bind(a,38140))},38140:function(e,t,a){"use strict";a.d(t,{default:function(){return y}});var r=a(57437),n=a(87138),s=a(16463),i=a(78030);/**
 * @license lucide-react v0.408.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let l=(0,i.Z)("LayoutDashboard",[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1",key:"10lvy0"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1",key:"16une8"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1",key:"1hutg5"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1",key:"ldoo1y"}]]),c=(0,i.Z)("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);var d=a(85016);/**
 * @license lucide-react v0.408.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let o=(0,i.Z)("PieChart",[["path",{d:"M21.21 15.89A10 10 0 1 1 8 2.83",key:"k2fpak"}],["path",{d:"M22 12A10 10 0 0 0 12 2v10z",key:"1rfc4y"}]]);var h=a(89832);/**
 * @license lucide-react v0.408.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let m=(0,i.Z)("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]);var u=a(13231);/**
 * @license lucide-react v0.408.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let p=(0,i.Z)("Briefcase",[["path",{d:"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16",key:"jecpp"}],["rect",{width:"20",height:"14",x:"2",y:"6",rx:"2",key:"i6l2r4"}]]),x=(0,i.Z)("Bell",[["path",{d:"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9",key:"1qo2s2"}],["path",{d:"M10.3 21a1.94 1.94 0 0 0 3.4 0",key:"qgo35s"}]]),f=[{section:"Analyze",items:[{href:"/",label:"Overview",icon:l},{href:"/failure-modes",label:"Failure Modes",icon:c},{href:"/playbook",label:"Winning Playbook",icon:d.Z},{href:"/segments",label:"Segments",icon:o}]},{section:"Explore",items:[{href:"/calls",label:"Calls",icon:h.Z}]},{section:"Manage",items:[{href:"/upload",label:"Upload & Analyze",icon:m},{href:"/evals",label:"Evals",icon:u.Z}]}];function y(e){let{children:t}=e,a=(0,s.usePathname)();return(0,r.jsxs)("div",{className:"min-h-screen",children:[(0,r.jsxs)("header",{className:"fixed top-0 inset-x-0 h-14 bg-white border-b border-border flex items-center justify-between px-6 z-30 shadow-xs",children:[(0,r.jsxs)("div",{className:"flex items-center gap-2.5",children:[(0,r.jsx)("span",{className:"grid place-items-center w-7 h-7 rounded-md bg-primary text-white font-bold text-sm",children:"B"}),(0,r.jsx)("span",{className:"font-semibold text-[15px] text-ink",children:"Bitespeed"}),(0,r.jsx)("span",{className:"text-subtle mx-1",children:"/"}),(0,r.jsx)("span",{className:"text-muted text-sm",children:"Voice Analyzer"})]}),(0,r.jsxs)("div",{className:"flex items-center gap-2 rounded-md bg-tenant-bg border border-tenant/40 px-3 py-1.5",children:[(0,r.jsx)(p,{size:15,className:"text-tenant"}),(0,r.jsx)("span",{className:"text-sm font-medium text-ink",children:"Mokobara"}),(0,r.jsx)("span",{className:"text-xs text-muted hidden sm:inline",children:"\xb7 Abandoned-cart campaign"})]}),(0,r.jsxs)("div",{className:"flex items-center gap-3",children:[(0,r.jsx)(x,{size:18,className:"text-muted"}),(0,r.jsx)("span",{className:"grid place-items-center w-8 h-8 rounded-full bg-primary text-white text-xs font-semibold",children:"DG"})]})]}),(0,r.jsx)("aside",{className:"fixed top-14 bottom-0 left-0 w-[220px] bg-white border-r border-border pt-3 overflow-y-auto",children:f.map(e=>(0,r.jsxs)("div",{className:"mb-2",children:[(0,r.jsx)("div",{className:"text-[11px] font-semibold uppercase tracking-wider text-muted px-5 mt-4 mb-1",children:e.section}),e.items.map(e=>{let t=a===e.href||"/"!==e.href&&a.startsWith(e.href),s=e.icon;return(0,r.jsxs)(n.default,{href:e.href,className:"flex items-center gap-2.5 mx-2 px-3 h-9 rounded-md text-sm font-medium transition-colors ".concat(t?"bg-primary-subtle text-primary":"text-ink hover:bg-[#f5f5f5]"),children:[(0,r.jsx)(s,{size:16,strokeWidth:1.75}),e.label]},e.href)})]},e.section))}),(0,r.jsx)("main",{className:"pl-[220px] pt-14",children:(0,r.jsx)("div",{className:"p-8 max-w-[1400px] animate-fadeIn",children:t})})]})}},78030:function(e,t,a){"use strict";a.d(t,{Z:function(){return c}});var r=a(2265);/**
 * @license lucide-react v0.408.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let n=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),s=function(){for(var e=arguments.length,t=Array(e),a=0;a<e;a++)t[a]=arguments[a];return t.filter((e,t,a)=>!!e&&a.indexOf(e)===t).join(" ")};/**
 * @license lucide-react v0.408.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var i={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.408.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let l=(0,r.forwardRef)((e,t)=>{let{color:a="currentColor",size:n=24,strokeWidth:l=2,absoluteStrokeWidth:c,className:d="",children:o,iconNode:h,...m}=e;return(0,r.createElement)("svg",{ref:t,...i,width:n,height:n,stroke:a,strokeWidth:c?24*Number(l)/Number(n):l,className:s("lucide",d),...m},[...h.map(e=>{let[t,a]=e;return(0,r.createElement)(t,a)}),...Array.isArray(o)?o:[o]])}),c=(e,t)=>{let a=(0,r.forwardRef)((a,i)=>{let{className:c,...d}=a;return(0,r.createElement)(l,{ref:i,iconNode:t,className:s("lucide-".concat(n(e)),c),...d})});return a.displayName="".concat(e),a}},13231:function(e,t,a){"use strict";a.d(t,{Z:function(){return r}});/**
 * @license lucide-react v0.408.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let r=(0,a(78030).Z)("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]])},89832:function(e,t,a){"use strict";a.d(t,{Z:function(){return r}});/**
 * @license lucide-react v0.408.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let r=(0,a(78030).Z)("Phone",[["path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",key:"foiqr5"}]])},85016:function(e,t,a){"use strict";a.d(t,{Z:function(){return r}});/**
 * @license lucide-react v0.408.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let r=(0,a(78030).Z)("Trophy",[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6",key:"17hqa7"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18",key:"lmptdp"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",key:"1nw9bq"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",key:"1np0yb"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z",key:"u46fv3"}]])},16463:function(e,t,a){"use strict";var r=a(71169);a.o(r,"usePathname")&&a.d(t,{usePathname:function(){return r.usePathname}}),a.o(r,"useSearchParams")&&a.d(t,{useSearchParams:function(){return r.useSearchParams}})},58877:function(){}},function(e){e.O(0,[404,138,971,23,744],function(){return e(e.s=57296)}),_N_E=e.O()}]);