// ==UserScript==
// @name         SPE grade reports (desktop)
// @namespace    local.sti-scanner
// @version      1.0.0
// @updateURL    https://ruiji1367.github.io/spe-scanner/spe-reports.user.js
// @downloadURL  https://ruiji1367.github.io/spe-scanner/spe-reports.user.js
// @match        https://ec2.sti.edu/c/exams*
// @run-at       document-end
// @inject-into  page
// @noframes
// @grant        none
// ==/UserScript==
/*! fflate
MIT License

Copyright (c) 2026 Arjun Barrett

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
(()=>{var M=Uint8Array,j=Uint16Array,Ae=Int32Array,ve=new M([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),pe=new M([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Ee=new M([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),ge=function(e,t){for(var r=new j(31),i=0;i<31;++i)r[i]=t+=1<<e[i-1];for(var n=new Ae(r[30]),i=1;i<30;++i)for(var u=r[i];u<r[i+1];++u)n[u]=u-r[i]<<5|i;return{b:r,r:n}},de=ge(ve,2),me=de.b,Me=de.r;me[28]=258,Me[258]=28;var xe=ge(pe,0),De=xe.b,Ve=xe.r,te=new j(32768);for(p=0;p<32768;++p)$=(p&43690)>>1|(p&21845)<<1,$=($&52428)>>2|($&13107)<<2,$=($&61680)>>4|($&3855)<<4,te[p]=(($&65280)>>8|($&255)<<8)>>1;var $,p,L=(function(e,t,r){for(var i=e.length,n=0,u=new j(t);n<i;++n)e[n]&&++u[e[n]-1];var h=new j(t);for(n=1;n<t;++n)h[n]=h[n-1]+u[n-1]<<1;var c;if(r){c=new j(1<<t);var v=15-t;for(n=0;n<i;++n)if(e[n])for(var w=n<<4|e[n],d=t-e[n],o=h[e[n]-1]++<<d,s=o|(1<<d)-1;o<=s;++o)c[te[o]>>v]=w}else for(c=new j(i),n=0;n<i;++n)e[n]&&(c[n]=te[h[e[n]-1]++]>>15-e[n]);return c}),V=new M(288);for(p=0;p<144;++p)V[p]=8;var p;for(p=144;p<256;++p)V[p]=9;var p;for(p=256;p<280;++p)V[p]=7;var p;for(p=280;p<288;++p)V[p]=8;var p,ye=new M(32);for(p=0;p<32;++p)ye[p]=5;var p;var ke=L(V,9,1);var Fe=L(ye,5,1),_=function(e){for(var t=e[0],r=1;r<e.length;++r)e[r]>t&&(t=e[r]);return t},I=function(e,t,r){var i=t/8|0;return(e[i]|e[i+1]<<8)>>(t&7)&r},ee=function(e,t){var r=t/8|0;return(e[r]|e[r+1]<<8|e[r+2]<<16)>>(t&7)},Ie=function(e){return(e+7)/8|0},ne=function(e,t,r){return(t==null||t<0)&&(t=0),(r==null||r>e.length)&&(r=e.length),new M(e.subarray(t,r))};var Te=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],E=function(e,t,r){var i=new Error(t||Te[e]);if(i.code=e,Error.captureStackTrace&&Error.captureStackTrace(i,E),!r)throw i;return i},$e=function(e,t,r,i){var n=e.length,u=i?i.length:0,h=n*8,c=!r,v=t.i,w=c||v!=2,d=t.f||0,o=t.p||0,s=t.b||0,b=t.l,z=t.d,D=t.m,k=t.n;if(!n||d&&!b)return c?new M(0):r.subarray(0,t.b||0);c&&(r=new M(n*3));var U=function(fe){var ue=r.length;if(fe>ue){var he=new M(Math.max(ue*2,fe));he.set(r),r=he}};do{if(!b){d=I(e,o,1);var O=I(e,o+1,3);if(o+=3,O)if(O==1)b=ke,z=Fe,D=9,k=5;else if(O==2){var m=I(e,o,31)+257,y=I(e,o+10,15)+4,S=m+I(e,o+5,31)+1;o+=14;for(var x=new M(S),A=new M(19),C=0;C<y;++C)A[Ee[C]]=I(e,o+C*3,7);o+=y*3;for(var g=_(A),X=(1<<g)-1,P=L(A,g,1),C=0;C<S;){var W=P[I(e,o,X)];o+=W&15;var f=W>>4;if(f<16)x[C++]=f;else{var B=0,q=0;for(f==16?(q=3+I(e,o,3),o+=2,B=x[C-1]):f==17?(q=3+I(e,o,7),o+=3):f==18&&(q=11+I(e,o,127),o+=7);q--;)x[C++]=B}}var Q=x.subarray(0,m),Z=x.subarray(m);D=_(Q),k=_(Z),b=L(Q,D,1),z=L(Z,k,1)}else E(1);else{var f=Ie(o)+4,l=e[f-4]|e[f-3]<<8,a=f+l;if(a>n){v&&E(0);break}w&&U(s+l),r.set(e.subarray(f,Math.min(a,f+r.length-s)),s),t.b=s+=l,t.p=o=a*8,t.f=d;continue}if(o>h){v&&E(0);break}}w&&U(s+131072);for(var ze=(1<<D)-1,Se=(1<<k)-1,Y=o;;Y=o){var B=b[ee(e,o)&ze],R=B>>4;if(o+=B&15,o>h){v&&E(0);break}if(B||E(2),R<256)r[s++]=R;else if(R==256){Y=o,b=null;break}else{var oe=R-254;if(R>264){var C=R-257,H=ve[C];oe=I(e,o,(1<<H)-1)+me[C],o+=H}var J=z[ee(e,o)&Se],K=J>>4;J||E(3),o+=J&15;var Z=De[K];if(K>3){var H=pe[K];Z+=ee(e,o)&(1<<H)-1,o+=H}if(o>h){v&&E(0);break}w&&U(s+131072);var se=s+oe;if(s<Z){var le=u-Z,Ce=Math.min(Z,se);for(le+s<0&&E(3);s<Ce;++s)r[s]=i[le+s]}for(;s<se;++s)r[s]=r[s-Z]}}t.l=b,t.p=Y,t.b=s,t.f=d,b&&(d=1,t.m=D,t.d=z,t.n=k)}while(!d&&(w||s<r.length));return s!=r.length&&c?ne(r,0,s):r.subarray(0,s)};var Ue=new M(0);var T=function(e,t){return e[t]|e[t+1]<<8},F=function(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0},N=function(e,t){return F(e,t)+F(e,t+4)*4294967296};function Oe(e,t){return $e(e,{i:2},t&&t.out,t&&t.dictionary)}var re=typeof TextDecoder<"u"&&new TextDecoder,Pe=0;try{re.decode(Ue,{stream:!0}),Pe=1}catch{}var Be=function(e){for(var t="",r=0;;){var i=e[r++],n=(i>127)+(i>223)+(i>239);if(r+n>e.length)return{s:t,r:ne(e,r-1)};n?n==3?(i=((i&15)<<18|(e[r++]&63)<<12|(e[r++]&63)<<6|e[r++]&63)-65536,t+=String.fromCharCode(55296|i>>10,56320|i&1023)):n&1?t+=String.fromCharCode((i&31)<<6|e[r++]&63):t+=String.fromCharCode((i&15)<<12|(e[r++]&63)<<6|e[r++]&63):t+=String.fromCharCode(i)}};function ce(e,t){if(t){for(var r="",i=0;i<e.length;i+=16384)r+=String.fromCharCode.apply(null,e.subarray(i,i+16384));return r}else{if(re)return re.decode(e);var n=Be(e),u=n.s,r=n.r;return r.length&&E(8),u}}var Ze=function(e,t){return t+30+T(e,t+26)+T(e,t+28)},qe=function(e,t,r){return t?ce(e):r?r(e):ce(e,!0)},Re=function(e){return new Date((e>>25)+1980,(e>>21&15)-1,e>>16&31,e>>11&31,e>>5&63,(e&31)<<1)},je=function(e,t,r){var i=T(e,t+28),n=T(e,t+30),u=qe(e.subarray(t+46,t+46+i),T(e,t+8)&2048,r),h=t+46+i,c=Ge(e,h,n,F(e,t+20),F(e,t+24),F(e,t+42)),v=c[0],w=c[1],d=c[2];return[T(e,t+10),Re(F(e,t+12)),v,w,u,h+n+T(e,t+32),F(e,t+38),d]},Ge=function(e,t,r,i,n,u){var h=i==4294967295,c=n==4294967295,v=u==4294967295,w=t+r,d=h+c+v;if(d){for(;t+4<w;t+=4+T(e,t+2))if(T(e,t)==1)return[h?N(e,t+4+8*c):i,c?N(e,t+4):n,v?N(e,t+4+8*(c+h)):u,1]}return[i,n,u,0]};function we(e,t){for(var r=Object.create(null),i=e.length,n=i-22;F(e,n)!=101010256;--n)(n<0||i-n>65558)&&E(13);var u=T(e,n+8),h=F(e,n+16);if(F(e,n-20)==117853008){var c=N(e,n-12);F(e,c)==101075792&&(u=F(e,c+32),h=N(e,c+48))}if(!u)return r;for(var v=t&&t.filter,w=t&&t.filenameDecoder,d=0;d<u;++d){var o=je(e,h,w),s=o[0],b=o[1],z=o[2],D=o[3],k=o[4],U=o[5],O=o[6],f=o[7],l=Ze(e,f);h=U,(h>i||l+z>i||s==8&&D>z*1032)&&E(13),(!v||v({name:k,compression:s,mtime:b,attrs:O,size:z,originalSize:D}))&&(s?s==8?r[k]=Oe(e.subarray(l,l+z),{out:new M(D)}):E(14,"unknown compression type "+s):r[k]=ne(e,l,l+z))}return r}window.top===window&&/^\/c\/exams\/?$/.test(location.pathname)&&!/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)&&!navigator.userAgentData?.mobile&&He();function He(){let e=document.createElement("div"),t=e.attachShadow({mode:"open"}),r=f=>t.getElementById(f);t.innerHTML=`
    <button id="launchReports">Grade reports</button>
    <dialog aria-labelledby="title" id="reports">
      <header><h1 id="title">Grade reports</h1><button id="close" aria-label="Close reports">\xD7</button></header>
      <fieldset id="filters" disabled>
        <label>Term <select id="term"></select></label>
        <div id="periods" role="group" aria-label="Exam periods"></div>
      </fieldset>
      <div class="bar"><label><input type="checkbox" id="all"> Select all</label><span id="count"></span></div>
      <div id="list"></div>
      <footer>
        <progress hidden id="progress" aria-label="Reports processed"></progress>
        <div id="status" role="status"></div>
        <div class="actions">
          <button id="folder">Choose folder</button><span id="path">ZIPs, Excel &amp; PDF</span>
          <button hidden id="retry">Retry failed</button>
          <button id="download" disabled>Download selected</button>
        </div>
      </footer>
    </dialog>`;let i=new CSSStyleSheet;i.replaceSync(`
    :host { all:initial; color-scheme:light; --ink:#172c40; --line:#dce3ea; --blue:#085db5 }
    * { box-sizing:border-box }
    dialog,button,select { font:14px/1.45 system-ui,sans-serif; color:var(--ink); background:white }
    button,select { min-height:38px; padding:7px 14px; border:1px solid #b9c6d3; border-radius:6px; cursor:pointer; font-weight:600 }
    button:enabled:hover,summary:hover,.exam:hover { background:#eef4fb }
    button:disabled { cursor:default; opacity:.5 }
    #launchReports { position:fixed; right:16px; bottom:80px; z-index:1040; color:var(--blue); border-color:var(--blue) }
    dialog { width:min(800px,95vw); height:min(740px,94dvh); border:0; border-radius:12px; padding:0 }
    dialog[open] { display:flex; flex-direction:column }
    dialog::backdrop { background:#0e223a66 }
    header,fieldset,.bar,footer { padding:14px 22px; margin:0; border:0; border-bottom:1px solid var(--line) }
    header,fieldset,.bar,.actions,#periods,label,summary,.exam { display:flex; align-items:center; gap:10px }
    header,.bar { justify-content:space-between }
    h1 { margin:0; font-size:22px; letter-spacing:-.5px }
    #close { border:none; font-size:24px; padding:0 10px }
    fieldset,#periods,.actions { flex-wrap:wrap; gap:18px }
    #periods { gap:14px }
    input,progress { accent-color:var(--blue) }
    input { margin:0; width:17px; height:17px; flex:none; cursor:pointer }
    label,summary { cursor:pointer; gap:7px }
    .bar { padding-block:10px; background:#f2f5f8 }
    #count,#path,small { color:#51667a; font-size:13px }
    #list { flex:1; overflow:auto; min-height:96px; overscroll-behavior:contain }
    summary,.exam { padding:13px 22px; border-bottom:1px solid var(--line) }
    summary { font-weight:600 }
    summary::before { content:'\u203A'; font-size:20px; line-height:1; width:12px }
    details[open] summary::before { transform:rotate(90deg) }
    summary small,.exam span { margin-left:auto; font-weight:400 }
    .exam { padding:9px 22px 9px 64px; flex-wrap:wrap }
    .exam b { min-width:108px }
    .exam span { color:#52677a; max-width:45%; overflow-wrap:anywhere }
    .exam .done { color:#136740 }
    .exam .error,#status.error { color:#ac281c }
    footer { border-top:1px solid var(--line); border-bottom:0; padding-block:18px }
    #download { background:var(--blue); border-color:var(--blue); color:white }
    #download:enabled:hover { background:#064986 }
    #path { flex:1; overflow:hidden; text-overflow:ellipsis; white-space:nowrap }
    #status:not(:empty) { margin-bottom:12px }
    progress { width:100%; height:8px; margin-bottom:8px }
  `),t.adoptedStyleSheets=[i],document.body.append(e);let n=[],u=[],h=[],c,v=!1,w=!1,d=new Set,o=r("reports"),s=(f,l=!1)=>{r("status").textContent=f,r("status").classList.toggle("error",l)};function b(){function f(a,m){let y=m.filter(S=>d.has(S)).length;a.checked=y>0&&y===m.length,a.indeterminate=y>0&&y<m.length,a.disabled=v||!m.length}let l=u.filter(a=>a.exam_sheet_count>0);f(r("all"),l);for(let a of h)f(a.box,a.items);for(let a of u)a.box.checked=d.has(a),a.box.disabled=v||!(a.exam_sheet_count>0);r("count").textContent=`${d.size} of ${l.length} reports selected`,r("folder").disabled=v,r("filters").disabled=v||!n.length,r("close").disabled=v,r("download").textContent=v?"Cancel after current":"Download selected",r("download").disabled=v?w:!d.size,r("retry").hidden=v||![...d].some(a=>a.failed)}function z(f,l){for(let a of f)a.exam_sheet_count>0&&(l?d.add(a):d.delete(a));b()}function D(){let f=Array.from(r("periods").querySelectorAll(":checked"),a=>a.value);u=n.filter(a=>String(a.exam_term)===r("term").value&&f.includes(a.exam_period)),d.clear(),h=[],r("progress").hidden=!0,r("list").replaceChildren();let l=new Map;for(let a of u)l.has(a.exam_title)||l.set(a.exam_title,[]),l.get(a.exam_title).push(a);for(let[a,m]of l){let y=document.createElement("details");y.open=l.size<4,y.innerHTML='<summary><input type="checkbox"><span></span><small></small></summary>';let S=y.querySelector("input");S.setAttribute("aria-label","Select "+a),y.querySelector("span").textContent=a,y.querySelector("small").textContent=m.length===1?"1 exam":m.length+" exams",h.push({box:S,items:m.filter(x=>x.exam_sheet_count>0)}),S.onchange=()=>z(m,S.checked);for(let x of m){let A=document.createElement("label");A.className="exam",A.innerHTML='<input type="checkbox"><b></b><small></small><span></span>',x.box=A.querySelector("input"),x.box.onchange=()=>z([x],x.box.checked),A.querySelector("b").textContent=x.exam_class_section,A.querySelector("small").textContent=`${x.exam_period} \xB7 #${x.exam_id}`,x.status=A.querySelector("span"),x.status.textContent=x.exam_sheet_count>0?`${x.exam_sheet_count} sheets`:"No sheets",x.failed=!1,y.append(A)}r("list").append(y)}s(n.length?u.length?"":"Choose an exam period.":"No exams available."),b()}function k(){r("periods").replaceChildren();let f=new Set(n.filter(l=>String(l.exam_term)===r("term").value).map(l=>l.exam_period));for(let l of f){let a=document.createElement("label"),m=document.createElement("input");m.type="checkbox",m.checked=!0,m.value=l,m.onchange=D,a.append(m,String(l).toLowerCase().replace(/(^|-)\w/g,y=>y.toUpperCase())),r("periods").append(a)}D()}r("launchReports").onclick=async()=>{if(o.showModal(),!n.length){s("Loading exams\u2026"),r("all").disabled=!0;try{let l=await(await ie("/backend-api/c/exams?sortBy=date&sortOrder=descending")).json();if(!l.success||!Array.isArray(l.exams))throw Error("Cannot load exams.");n=l.exams.filter(a=>a.exam_id&&a.exam_title&&a.exam_class_section&&a.exam_period&&a.exam_term),r("term").replaceChildren();for(let a of new Set(n.map(m=>String(m.exam_term))))r("term").add(new Option(a,a));n.sort((a,m)=>a.exam_title.localeCompare(m.exam_title)||a.exam_class_section.localeCompare(m.exam_class_section)),k()}catch{s("Could not load exams. Sign in to SPE Checker, then reopen Grade reports.",!0)}}},r("term").onchange=k,r("all").onchange=()=>z(u,r("all").checked),r("close").onclick=()=>o.close(),o.oncancel=f=>{v&&f.preventDefault()};async function U(){try{return c=await window.showDirectoryPicker({mode:"readwrite"}),r("path").textContent=c.name||"Selected folder",s(""),!0}catch(f){return f.name!=="AbortError"&&s("Allow folder access in desktop Edge or Brave, then try again.",!0),!1}}r("folder").onclick=U,r("download").onclick=()=>{if(!v)return O([...d]);w=!0,b()},r("retry").onclick=()=>O([...d].filter(f=>f.failed));async function O(f){if(!c&&!await U())return;v=!0,w=!1,b();let l=r("progress");l.max=f.length,l.value=0,l.hidden=!1;let a,m=0,y=0,S;try{let x=await G(c,r("term").value),A=await G(x,"Original ZIP"),C=await G(x,"Extracted");s("Connecting to SPE Checker\u2026"),a=window.jQuery.hubConnection("/signalr",{useDefaultPath:!1}),a.createHubProxy("examHub").on("receiveProgress",g=>{S&&(S.status.textContent=g)}),await a.start();for(let g of f){if(w)break;S=g;let X=`${g.exam_title} \xB7 ${g.exam_class_section} \xB7 ${g.exam_period}`;s(`${l.value+1} of ${f.length} \u2014 ${X}`),g.status.closest("details").open=!0,g.status.scrollIntoView({block:"nearest"}),g.status.className="",g.status.textContent="Preparing\u2026";try{let P=await Le(g,a.id),W=[g.exam_title,g.exam_class_section,g.exam_period,g.exam_id].map(ae).join("_");await be(A,W+".zip",P),g.status.textContent="Extracting\u2026";let B=await G(C,g.exam_title),q=await G(B,g.exam_class_section),Q=await G(q,g.exam_period+"_"+g.exam_id);await Ne(P,Q),g.status.textContent="Saved",g.status.className="done",g.failed=!1,d.delete(g),m++}catch(P){g.failed=!0,g.status.textContent=P.message||"Download failed",g.status.className="error",y++,(P.name==="NotAllowedError"||P.name==="SessionError")&&(w=!0)}S=null,l.value++,b()}s(`${m} saved \xB7 ${y} failed \xB7 ${f.length-l.value} remaining`,y>0)}catch(x){s("Could not start. Check the folder and your SPE session. "+(x.message||""),!0)}finally{v=!1,b(),a?.stop()}}}async function ie(e,t={}){let r=await fetch(e,{headers:{"X-Requested-From":"page"},credentials:"same-origin",redirect:"manual",cache:"no-store",signal:AbortSignal.timeout(12e4),...t});if([0,401,403].includes(r.status))throw new DOMException("Sign in again, then retry.","SessionError");if(!r.ok)throw Error("SPE returned HTTP "+r.status);return r}async function Le(e,t){if(!t)throw Error("Report connection lost.");let r=await ie("/c/exams/"+encodeURIComponent(e.exam_id)),i=new DOMParser().parseFromString(await r.text(),"text/html").querySelector("#ec-form-fac-grades-report");if(!i)throw Error("Report form unavailable.");let n=new URLSearchParams(new FormData(i));if(!n.get("__RequestVerificationToken")||n.get("ExamId")!==String(e.exam_id)||n.get("ClassSection")!==e.exam_class_section||n.get("Reference")!==String(e.exam_reference))throw Error("Report details do not match the selected exam.");n.set("ConnectionId",t);let u=await ie("/c/exams/download",{method:"POST",body:n,headers:{}}),h=new Uint8Array(await u.arrayBuffer());if(h[0]!==80||h[1]!==75||h[2]!==3||h[3]!==4)throw Error("Expected a ZIP report.");return h}function ae(e){let t=String(e).replace(/[<>:"/\\|?*\x00-\x1f]/g,"_").slice(0,64).trim().replace(/[. ]+$/,"");return/^(con|prn|aux|nul|com\d|lpt\d)(\.|$)/i.test(t)?"_"+t:t||"_"}var G=(e,t)=>e.getDirectoryHandle(ae(t),{create:!0});async function be(e,t,r){let i=t.lastIndexOf(".");for(let n=1;;n++){let u=n===1?t:`${t.slice(0,i)} (${n})${t.slice(i)}`;try{await e.getFileHandle(u);continue}catch(v){if(v.name!=="NotFoundError")throw v}let c=await(await e.getFileHandle(u,{create:!0})).createWritable();try{await c.write(r),await c.close()}catch(v){throw await c.abort().catch(()=>{}),v}return}}async function Ne(e,t){let r=0,i=we(e,{filter:n=>{if(!/\.(xlsx?|pdf)$/i.test(n.name))return!1;if(r+=n.originalSize,r>128*1024*1024)throw Error("ZIP saved. Extract large reports manually.");return!0}});if(!Object.keys(i).length)throw Error("ZIP saved. No Excel or PDF files found.");for(let[n,u]of Object.entries(i)){let h=n.split(/[\\/]/).pop(),c=h.lastIndexOf(".");await be(t,ae(h.slice(0,c))+h.slice(c),u)}}})();
