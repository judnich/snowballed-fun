const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./start-DgMWXhII.js","./start-C2MjbTJG.css"])))=>i.map(i=>d[i]);
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=document.querySelector(`canvas`);e.width=Math.round(e.clientWidth*devicePixelRatio),e.height=Math.round(e.clientHeight*devicePixelRatio);var t=document.querySelector(`.vista`),n=Array.from(t.querySelectorAll(`img`));if(Promise.allSettled(n.map(e=>e.decode())).then(()=>t.classList.add(`decoded`)),!matchMedia(`(prefers-reduced-motion: reduce)`).matches){let e=t.querySelector(`.snowfall`),n=Math.min(460,85+Math.round(innerWidth*innerHeight/5600)),r=Math.min(1,Math.max(.68,innerHeight/850)),i=(e,t)=>e+Math.random()*(t-e);for(let t=0;t<n;t++){let a=document.createElement(`i`),o=t/n,s=a.style,c=i(.8,1.2)*(23-17*o),l=i(1.7,4.9),u=i(5,11),d=i(.55,.95);o<.54?(a.className=`powder`,u=i(1.25,3.2),d=i(.38,.86),s.boxShadow=Array.from({length:3},(e,t)=>{let n=i(0,Math.PI*2),a=(24+t*24)*r;return`${Math.cos(n)*a}px ${Math.sin(n)*a}px 1.4px #e0f4ffbf`}).join(`,`)):o>.95?(a.className=`soft`,u=i(18,43),d=i(.22,.51)):o>.846&&(a.className=`crystal`,u=i(12,28),s.setProperty(`--spin`,i(9,22)+`s`)),o>=.54&&o<=.95&&Math.random()<.6&&(a.classList.add(`glint`),s.setProperty(`--period`,i(2.1,5.8)+`s`),s.setProperty(`--phase`,-i(0,6)+`s`),s.setProperty(`--tilt`,i(-35,35)+`deg`)),s.left=i(-7,104)+`%`,s.width=u*r+`px`,s.opacity=String(d),s.setProperty(`--sway`,.45+o*2+`vw`),s.animationDuration=`${c}s, ${l}s`,s.animationDelay=`${-Math.random()*c}s, ${-Math.random()*l*2}s`,e.append(a)}}var r=[{calendarMs:3,paths:1024,quotes:4096,transfers:2048,shapes:256,voices:39,near:15,middle:42,admissions:5,periphery:68},{calendarMs:2,paths:640,quotes:2048,transfers:1024,shapes:160,voices:28,near:13,middle:36,admissions:4,periphery:56},{calendarMs:1.5,paths:384,quotes:1024,transfers:640,shapes:96,voices:20,near:11,middle:29,admissions:3,periphery:46},{calendarMs:1,paths:192,quotes:512,transfers:320,shapes:64,voices:14,near:9,middle:24,admissions:2,periphery:40}];function i(e){let t=e.memoryGiB;return t&&t<=2||(e.coarse||e.touch)&&e.shortSide&&e.shortSide<600?2:e.coarse||t&&t<=4?1:0}function a(){return typeof window>`u`?{}:{coarse:window.matchMedia?.(`(pointer: coarse)`).matches,touch:navigator.maxTouchPoints>0,shortSide:Math.min(window.screen.width,window.screen.height),memoryGiB:navigator.deviceMemory}}function o(e,t){if(!(e.size<=t)){for(let n of e.keys())if(e.delete(n),e.size<=t)return}}var s=class{base;level;peak;elapsed=0;frames=0;slow=0;quiet=0;high=0;changes=0;regionPages=0;regionTextBytes=0;voices=0;skippedVoices=0;constructor(e={}){this.base=this.level=this.peak=i(e)}get limits(){return r[this.level]}observe(e,t){if(!Number.isFinite(e)||e<=0||e>.5||(this.frames++,this.elapsed+=e,this.elapsed<1))return!1;let n=this.elapsed/this.frames;this.frames=this.elapsed=0;let r=t&&`memory`in t?t.memory:void 0,i=r&&r.jsHeapSizeLimit>0?r.usedJSHeapSize/r.jsHeapSizeLimit:0;this.high=i>.76?this.high+1:0,this.slow=n>1/26?this.slow+1:0,this.quiet=n<1/39&&i<.6?this.quiet+1:0;let a=this.level;return i>.9?a=3:this.high>=2||this.slow>=4?a=Math.min(3,a+1):this.quiet>=12&&(a=Math.max(this.base,a-1)),this.level!==a&&(this.high=this.slow=this.quiet=0,this.level=a,this.peak=Math.max(a,this.peak),this.changes++,!0)}},c=`snowballed.graphics.v1`,l=e=>e===`auto`||e===`lite`||e===`0`||e===`1`||e===`2`,u=!1;function d(){let e=`snowballed.launch.v1`,t=`snowballed.background.v1`,n=Date.now(),r=String(n),i=()=>{try{localStorage.getItem(e)===r&&localStorage.removeItem(e)}catch{}};try{let t=n-Number(localStorage.getItem(e));u=t>=0&&t<3e5,localStorage.setItem(e,r)}catch{}let a=()=>{try{sessionStorage.setItem(t,r)}catch{}};try{sessionStorage.getItem(t)&&(u=!0)}catch{}return a(),window.addEventListener(`pageshow`,a),window.addEventListener(`pagehide`,()=>{i();try{sessionStorage.getItem(t)===r&&sessionStorage.removeItem(t)}catch{}}),i}function f(e){if(u)return`lite`;let t=e.get(`q`);if(l(t))return t;try{let e=localStorage.getItem(c);if(l(e))return e}catch{}return`auto`}function p(e=a()){return i(e)>=2?0:1}function m(e){let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function h(e,t){return m((t-e)/Math.min(24,t-67))}function g(e,t,n,r){if(t&&e<t){let n=Math.min(9,t*.25);return-1-m((t-e)/n)}return n===r?h(e,r):m((n-e)/Math.min(9,n*.25))}function _(e){if(!l(e))return;let t=new URL(location.href);t.searchParams.set(`q`,e);try{history.replaceState(history.state,``,t)}catch{}try{localStorage.setItem(c,e)}catch{}}var v=1e3/60,y=class{next=-1/0;ready(e){return e+1<this.next?!1:(e+1>=this.next+v&&(this.next=e),this.next+=v,!0)}},b=200,x=class{next=-1/0;limit(e){return e>this.next?3:2}borrow(e){this.next=Math.max(this.next,e-1800)+b}},S=class{windowStart=-1;frames=0;blocked=0;slow=0;stable=0;cooldown=0;resolution=1;pressure=0;last=-1;reuseLighting=!1;wallCoverage(e){this.reuseLighting=e>=(this.reuseLighting?1.5:3)}scale=1;crownScale=1;sample(e,t){(this.last<0||e-this.last>250)&&(this.windowStart=e,this.frames=this.blocked=this.slow=this.stable=0),this.last=e,t?this.blocked++:this.frames++;let n=e-this.windowStart;if(n<500)return;let r=this.frames*1e3/n,i=this.blocked>=2&&r<56;this.slow=i?this.slow+1:0,this.stable=r>=59?this.stable+1:0,this.slow>=3?(this.pressure=Math.min(1,this.pressure+.2),this.resolution=Math.max(.625,this.resolution-1/16),this.cooldown=e+5e3):this.stable>=4&&(this.pressure=Math.max(0,this.pressure-.06),e>=this.cooldown&&this.resolution<1&&(this.resolution+=1/16,this.cooldown=e+2500)),this.windowStart=e,this.frames=this.blocked=0}update(e,t,n){let r=Math.min(1,Math.max(0,e-6)/18+t/16),i=1-this.pressure*(.1+.1*r);this.scale+=(i-this.scale)*Math.min(1,n*1.5);let a=Math.max(.48,this.scale),o=n*(a<this.crownScale?.5:.2);return this.crownScale+=Math.max(-o,Math.min(o,a-this.crownScale)),this.scale}},C={garden:[2048,1536,4],woodland:[4096,3072,2],thaw:[1024,1024,4]};function w(e,t){let n=C[e];if(!n){let n=e===`continent`?4096:515,r=t.length/2;for(let e=0;e<r;e++){let i=t[e]|t[r+e]<<8,a=(e<n?0:t[e-n]|t[r+e-n]<<8)+(i>>>1^-(i&1));t[e]=a,t[r+e]=a>>8}return t}let[r,i,a]=n,o=r*i;if(t.length!==o*a)throw Error(`Invalid field `+e);let s=new Uint8Array(t.length);for(let e=0;e<a;e++){let n=e*o;for(let o=0;o<i;o++){let i=0;for(let c=0;c<r;c++,n++)o&&(t[n]+=t[n-r]),i+=t[n],s[(o*r+c)*a+e]=i}}return s}function T(e){return{"morning.bin":`morning-c25211c6c3b94a217560.bin`,"characters/cast.bin":`characters/cast.bin?v=8127e84d55fa0e17fc0a`,"characters/color0.webp":`characters/color0.webp?v=00ee6d262d91cae64a27`,"characters/orm0.webp":`characters/orm0.webp?v=73d7bf6dd8f3c8e8e961`,"characters/color1.webp":`characters/color1.webp?v=332542874fb0c00b6d3b`,"characters/orm1.webp":`characters/orm1.webp?v=965ae9e9f5cd0acef41c`,"characters/color2.webp":`characters/color2.webp?v=2fa1b8b03acceb6b0202`,"characters/orm2.webp":`characters/orm2.webp?v=ef1909d49d46a9b668ad`,"characters/color3.webp":`characters/color3.webp?v=62e95f1c3b7a9aa8ccc5`,"characters/orm3.webp":`characters/orm3.webp?v=6e6ce9a9fd183429f94b`,"characters/color4.webp":`characters/color4.webp?v=617fb96fbb60a1105363`,"characters/orm4.webp":`characters/orm4.webp?v=e57c9da045dace402a1f`,"characters/heads0.webp":`characters/heads0.webp?v=7836d5b7293546c40ad9`,"characters/heads1.webp":`characters/heads1.webp?v=80b8c8c1219c2e72a03e`,"characters/heads2.webp":`characters/heads2.webp?v=60ef1c24d71f1ae3b74a`,"characters/heads3.webp":`characters/heads3.webp?v=6ab239ad06d7a5ef0e52`,"characters/heads4.webp":`characters/heads4.webp?v=074f86921d190da0b145`,"characters/heads5.webp":`characters/heads5.webp?v=fbaa71fd003c4287bbf0`,"characters/heads6.webp":`characters/heads6.webp?v=19c17dd514299c3301e7`,"characters/portraits.webp":`characters/portraits.webp?v=4835f871dd6508de2e72`,"relief/taylor/pages.json":`relief/taylor/pages.json?v=e3a41ee4efc3faee3347`,"relief/taylor/settlements.json":`relief/taylor/settlements.json?v=c31dda058e9bcb907cd4`,"relief/taylor/continent.bin":`relief/taylor/continent.packed.bin?v=7e22e420ac2701d44f54`,"relief/taylor/garden.bin":`relief/taylor/garden.packed.bin?v=969433f6825e39bfeea9`,"relief/taylor/thaw.bin":`relief/taylor/thaw.packed.bin?v=faaf73022e2ea48de676`,"relief/taylor/woodland.bin":`relief/taylor/woodland.packed.bin?v=8211ac8aa927b7620bb1`,"relief/taylor/-6_-2.bin":`relief/taylor/-6_-2.packed.bin?v=75bc8c4fd229e8ec4c8c`,"relief/taylor/-6_-1.bin":`relief/taylor/-6_-1.packed.bin?v=211032545217dd41636a`,"relief/taylor/-6_0.bin":`relief/taylor/-6_0.packed.bin?v=ec0c013ca55814a58763`,"relief/taylor/-6_1.bin":`relief/taylor/-6_1.packed.bin?v=264b1981b244dd1589f8`,"relief/taylor/-6_2.bin":`relief/taylor/-6_2.packed.bin?v=eb49986a06184660cd8c`,"relief/taylor/-6_3.bin":`relief/taylor/-6_3.packed.bin?v=86e0fe69c8bb7a16287a`,"relief/taylor/-5_-2.bin":`relief/taylor/-5_-2.packed.bin?v=dbe48761212c265ddc92`,"relief/taylor/-5_-1.bin":`relief/taylor/-5_-1.packed.bin?v=4b133e961406245378cd`,"relief/taylor/-5_0.bin":`relief/taylor/-5_0.packed.bin?v=516f353e82e7f537c7ed`,"relief/taylor/-5_1.bin":`relief/taylor/-5_1.packed.bin?v=b5edfa5c1416677b4513`,"relief/taylor/-5_2.bin":`relief/taylor/-5_2.packed.bin?v=1b342554c14e7ff1ef06`,"relief/taylor/-5_3.bin":`relief/taylor/-5_3.packed.bin?v=f6cc4f311958598fe643`,"relief/taylor/-4_-2.bin":`relief/taylor/-4_-2.packed.bin?v=ff9879be1e92ef754114`,"relief/taylor/-4_-1.bin":`relief/taylor/-4_-1.packed.bin?v=f2b1d177dc48d21490a9`,"relief/taylor/-4_0.bin":`relief/taylor/-4_0.packed.bin?v=deb2c7177387cec5d91c`,"relief/taylor/-4_1.bin":`relief/taylor/-4_1.packed.bin?v=5b0f68a47aecde3efb44`,"relief/taylor/-4_2.bin":`relief/taylor/-4_2.packed.bin?v=e6db51811b003e8298f1`,"relief/taylor/-4_3.bin":`relief/taylor/-4_3.packed.bin?v=58fd53a0d4865aa317fa`,"relief/taylor/-3_-2.bin":`relief/taylor/-3_-2.packed.bin?v=bd1d27f351802723dd62`,"relief/taylor/-3_-1.bin":`relief/taylor/-3_-1.packed.bin?v=4aac7d93c18a31527c81`,"relief/taylor/-3_0.bin":`relief/taylor/-3_0.packed.bin?v=3e236c3b02bc6f560d70`,"relief/taylor/-3_1.bin":`relief/taylor/-3_1.packed.bin?v=89e88bffb8afdc0bdfe2`,"relief/taylor/-3_2.bin":`relief/taylor/-3_2.packed.bin?v=6cf554a8148dabbbc881`,"relief/taylor/-3_3.bin":`relief/taylor/-3_3.packed.bin?v=1c22caf68a6582c4bc4f`,"relief/taylor/-2_-2.bin":`relief/taylor/-2_-2.packed.bin?v=35e104b91f1756146152`,"relief/taylor/-2_-1.bin":`relief/taylor/-2_-1.packed.bin?v=3c8b26dcfded4e100b5d`,"relief/taylor/-2_0.bin":`relief/taylor/-2_0.packed.bin?v=e102d503ff51c3384977`,"relief/taylor/-2_1.bin":`relief/taylor/-2_1.packed.bin?v=808919f9639af3c204ab`,"relief/taylor/-2_2.bin":`relief/taylor/-2_2.packed.bin?v=452c060ec4ef764b06d2`,"relief/taylor/-2_3.bin":`relief/taylor/-2_3.packed.bin?v=8696d06ca463b1f4e727`,"relief/taylor/-1_-2.bin":`relief/taylor/-1_-2.packed.bin?v=bf5bf521899a6cb4b4f6`,"relief/taylor/-1_-1.bin":`relief/taylor/-1_-1.packed.bin?v=f46c96b95d3249115648`,"relief/taylor/-1_0.bin":`relief/taylor/-1_0.packed.bin?v=a1ae29ff54e6b8b0e867`,"relief/taylor/-1_1.bin":`relief/taylor/-1_1.packed.bin?v=2954e9dc0b297bec0ead`,"relief/taylor/-1_2.bin":`relief/taylor/-1_2.packed.bin?v=ff1eae1ecd3d2ed26687`,"relief/taylor/-1_3.bin":`relief/taylor/-1_3.packed.bin?v=196a06b1724b25c9b57d`,"relief/taylor/0_-2.bin":`relief/taylor/0_-2.packed.bin?v=5458ed51f1e67d6507bc`,"relief/taylor/0_-1.bin":`relief/taylor/0_-1.packed.bin?v=bc59fbb448276a733e4f`,"relief/taylor/0_0.bin":`relief/taylor/0_0.packed.bin?v=b8fa2a11f3392f390adb`,"relief/taylor/0_1.bin":`relief/taylor/0_1.packed.bin?v=8ba87fcfc342f1152e84`,"relief/taylor/0_2.bin":`relief/taylor/0_2.packed.bin?v=ad6cae8b138ba05192bb`,"relief/taylor/0_3.bin":`relief/taylor/0_3.packed.bin?v=795905e97119e1b3d0be`,"relief/taylor/1_-2.bin":`relief/taylor/1_-2.packed.bin?v=91bd66d2af13d6b824f8`,"relief/taylor/1_-1.bin":`relief/taylor/1_-1.packed.bin?v=cce84a2326a2d8d09092`,"relief/taylor/1_0.bin":`relief/taylor/1_0.packed.bin?v=73ae44ee2ebd9409431e`,"relief/taylor/1_1.bin":`relief/taylor/1_1.packed.bin?v=ed7189323bba15f88b26`,"relief/taylor/1_2.bin":`relief/taylor/1_2.packed.bin?v=0ed843f662bb5ae66f03`,"relief/taylor/1_3.bin":`relief/taylor/1_3.packed.bin?v=f94027a8576225bf2b56`,"relief/taylor/2_-2.bin":`relief/taylor/2_-2.packed.bin?v=52dc9aee4344fe90485b`,"relief/taylor/2_-1.bin":`relief/taylor/2_-1.packed.bin?v=b3a83e955a4d9c40c028`,"relief/taylor/2_0.bin":`relief/taylor/2_0.packed.bin?v=c4d5bb7eef6e46525dae`,"relief/taylor/2_1.bin":`relief/taylor/2_1.packed.bin?v=7c9681328ef7a54880f4`,"relief/taylor/2_2.bin":`relief/taylor/2_2.packed.bin?v=7fada55255e61d45ff8d`,"relief/taylor/2_3.bin":`relief/taylor/2_3.packed.bin?v=c287636d60afc5c27e18`,"relief/taylor/3_-2.bin":`relief/taylor/3_-2.packed.bin?v=0c6e1469dbc58ba38bc1`,"relief/taylor/3_-1.bin":`relief/taylor/3_-1.packed.bin?v=2678c81bf6841236e35c`,"relief/taylor/3_0.bin":`relief/taylor/3_0.packed.bin?v=4b73550ac8cad3a97ef5`,"relief/taylor/3_1.bin":`relief/taylor/3_1.packed.bin?v=5c26bf697b63c3c990d3`,"relief/taylor/3_2.bin":`relief/taylor/3_2.packed.bin?v=55c165c40501acd84449`,"relief/taylor/3_3.bin":`relief/taylor/3_3.packed.bin?v=5760c6ec303fb69ba03c`,"relief/taylor/4_-2.bin":`relief/taylor/4_-2.packed.bin?v=f8ff8a8e37e43423e47b`,"relief/taylor/4_-1.bin":`relief/taylor/4_-1.packed.bin?v=ead5ae02908cc2eb7c3b`,"relief/taylor/4_0.bin":`relief/taylor/4_0.packed.bin?v=47bec665151a8914e11d`,"relief/taylor/4_1.bin":`relief/taylor/4_1.packed.bin?v=9479272a9b431ce0b344`,"relief/taylor/4_2.bin":`relief/taylor/4_2.packed.bin?v=ae720ccfffd01c53218f`,"relief/taylor/4_3.bin":`relief/taylor/4_3.packed.bin?v=27d4b48669fc1ead9d10`,"relief/taylor/5_-2.bin":`relief/taylor/5_-2.packed.bin?v=580eec3528e81928cb7b`,"relief/taylor/5_-1.bin":`relief/taylor/5_-1.packed.bin?v=caf130b0a954a42f421d`,"relief/taylor/5_0.bin":`relief/taylor/5_0.packed.bin?v=fdde412ee9f21c01bd55`,"relief/taylor/5_1.bin":`relief/taylor/5_1.packed.bin?v=0ce547f84409ba2458bd`,"relief/taylor/5_2.bin":`relief/taylor/5_2.packed.bin?v=c412dd184ba701ea004b`,"relief/taylor/5_3.bin":`relief/taylor/5_3.packed.bin?v=cda95c04f6d3494a6caa`,"materials/512/ArtIC-182202.jpg":`materials/512/ArtIC-182202.webp?v=a39179892b04062327da`,"materials/1024/ArtIC-182202.jpg":`materials/1024/ArtIC-182202.webp?v=9d0e933544c008e1706c`,"materials/512/ArtIC-47947.jpg":`materials/512/ArtIC-47947.webp?v=45d640e895c33178b27f`,"materials/1024/ArtIC-47947.jpg":`materials/1024/ArtIC-47947.webp?v=efaed74a3ae91100300f`,"materials/512/ArtIC-81545.jpg":`materials/512/ArtIC-81545.webp?v=8deaa320a413e74827b1`,"materials/1024/ArtIC-81545.jpg":`materials/1024/ArtIC-81545.webp?v=c8091982c46679ba6453`,"materials/512/american_walnut_veneer-Diffuse.jpg":`materials/512/american_walnut_veneer-Diffuse.webp?v=0b909dad619c69074767`,"materials/1024/american_walnut_veneer-Diffuse.jpg":`materials/1024/american_walnut_veneer-Diffuse.webp?v=aa5dad072dfc3c23d65b`,"materials/512/american_walnut_veneer-nor_gl.jpg":`materials/512/american_walnut_veneer-nor_gl.jpg?v=87b40ba6de2cb17f6cd0`,"materials/1024/american_walnut_veneer-nor_gl.jpg":`materials/1024/american_walnut_veneer-nor_gl.jpg?v=90d2ba0b818232d6bf8e`,"materials/512/bough.png":`materials/512/bough.webp?v=ee61e63923d5c9c1698b`,"materials/1024/bough.png":`materials/1024/bough.webp?v=f70ff172f8199838ac58`,"materials/512/fir-side.png":`materials/512/fir-side.webp?v=51b4875b5c010d8f1b18`,"materials/1024/fir-side.png":`materials/1024/fir-side.webp?v=577d10d6dac8de0de547`,"materials/512/fir-top.png":`materials/512/fir-top.webp?v=fdb8ba71168271dabb89`,"materials/1024/fir-top.png":`materials/1024/fir-top.webp?v=9cd575ccf1c106f97a99`,"materials/512/floral_jacquard-Diffuse.jpg":`materials/512/floral_jacquard-Diffuse.webp?v=83bf2381c135b2ad1150`,"materials/1024/floral_jacquard-Diffuse.jpg":`materials/1024/floral_jacquard-Diffuse.webp?v=6dc222b17752d41cb500`,"materials/512/floral_jacquard-nor_gl.jpg":`materials/512/floral_jacquard-nor_gl.jpg?v=533a41fcaa72fb62e251`,"materials/1024/floral_jacquard-nor_gl.jpg":`materials/1024/floral_jacquard-nor_gl.jpg?v=465add02bb0a19d0654c`,"materials/512/herringbone_parquet-Diffuse.jpg":`materials/512/herringbone_parquet-Diffuse.webp?v=2f41fea623e0082e9e78`,"materials/1024/herringbone_parquet-Diffuse.jpg":`materials/1024/herringbone_parquet-Diffuse.webp?v=c299f939722a6a6afe68`,"materials/512/herringbone_parquet-nor_gl.jpg":`materials/512/herringbone_parquet-nor_gl.jpg?v=2f6b04d6136af2558348`,"materials/1024/herringbone_parquet-nor_gl.jpg":`materials/1024/herringbone_parquet-nor_gl.jpg?v=1192b29657374bc2c8af`,"materials/512/leaf-cluster.png":`materials/512/leaf-cluster.webp?v=8e12cb6596894c9c146f`,"materials/1024/leaf-cluster.png":`materials/1024/leaf-cluster.webp?v=dd39449f284e3b8f2c85`,"materials/512/marble_01-Diffuse.jpg":`materials/512/marble_01-Diffuse.webp?v=80a000d3a49d8a40a922`,"materials/1024/marble_01-Diffuse.jpg":`materials/1024/marble_01-Diffuse.webp?v=2b52e656a411ea77c97f`,"materials/512/marble_01-nor_gl.jpg":`materials/512/marble_01-nor_gl.jpg?v=7ee389d3bf6f30597d90`,"materials/1024/marble_01-nor_gl.jpg":`materials/1024/marble_01-nor_gl.jpg?v=37c97e4433cec71bf897`,"materials/512/quatrefoil_jacquard_fabric-Diffuse.jpg":`materials/512/quatrefoil_jacquard_fabric-Diffuse.webp?v=c4e59581b6bab80a8f7a`,"materials/1024/quatrefoil_jacquard_fabric-Diffuse.jpg":`materials/1024/quatrefoil_jacquard_fabric-Diffuse.webp?v=54b3aa3c28f6f92f2edd`,"materials/512/quatrefoil_jacquard_fabric-nor_gl.jpg":`materials/512/quatrefoil_jacquard_fabric-nor_gl.jpg?v=e6b66e06c93a10e7a3b4`,"materials/1024/quatrefoil_jacquard_fabric-nor_gl.jpg":`materials/1024/quatrefoil_jacquard_fabric-nor_gl.jpg?v=ebbb2d54de08f0971993`,"materials/512/red_brick_03-Diffuse.jpg":`materials/512/red_brick_03-Diffuse.webp?v=d60b381f6faa52109852`,"materials/1024/red_brick_03-Diffuse.jpg":`materials/1024/red_brick_03-Diffuse.webp?v=ee6624a06923b3bf6ac7`,"materials/512/red_brick_03-nor_gl.jpg":`materials/512/red_brick_03-nor_gl.jpg?v=2d6ea01c5f54f8fa3550`,"materials/1024/red_brick_03-nor_gl.jpg":`materials/1024/red_brick_03-nor_gl.jpg?v=7eb19ef7b834a9c4f8ca`,"materials/512/rock_face_03-Diffuse.jpg":`materials/512/rock_face_03-Diffuse.webp?v=7fa2acad9134773ac861`,"materials/1024/rock_face_03-Diffuse.jpg":`materials/1024/rock_face_03-Diffuse.webp?v=95a5d6721ac462aec4e7`,"materials/512/rock_face_03-nor_gl.jpg":`materials/512/rock_face_03-nor_gl.jpg?v=b24b29044e234c13d7fd`,"materials/1024/rock_face_03-nor_gl.jpg":`materials/1024/rock_face_03-nor_gl.jpg?v=d7679b3fee95e96b4bd3`,"materials/512/snow_02-Diffuse.jpg":`materials/512/snow_02-Diffuse.webp?v=fccc527e5da778e12faa`,"materials/1024/snow_02-Diffuse.jpg":`materials/1024/snow_02-Diffuse.webp?v=18f49f87c15254518fbe`,"materials/512/snow_02-nor_gl.jpg":`materials/512/snow_02-nor_gl.jpg?v=4f69bab6b2b614c68ac5`,"materials/1024/snow_02-nor_gl.jpg":`materials/1024/snow_02-nor_gl.jpg?v=2a15f12a25c8bf1e9b9a`,"materials/512/spray.png":`materials/512/spray.webp?v=e6393444454f5804668b`,"materials/1024/spray.png":`materials/1024/spray.webp?v=8e280eeb331a600ea2b4`,"materials/512/velour_velvet-Diffuse.jpg":`materials/512/velour_velvet-Diffuse.webp?v=147ee7a2c890251cbaa0`,"materials/1024/velour_velvet-Diffuse.jpg":`materials/1024/velour_velvet-Diffuse.webp?v=8cbec4018de93eeaee30`,"materials/512/velour_velvet-nor_gl.jpg":`materials/512/velour_velvet-nor_gl.jpg?v=fdb486ef9152d35ebd64`,"materials/1024/velour_velvet-nor_gl.jpg":`materials/1024/velour_velvet-nor_gl.jpg?v=b3a5936db36d8b534605`,"materials/512/white_plaster_02-Diffuse.jpg":`materials/512/white_plaster_02-Diffuse.webp?v=2bb2b37e6242264f0f16`,"materials/1024/white_plaster_02-Diffuse.jpg":`materials/1024/white_plaster_02-Diffuse.webp?v=808abc3d590cabb7bd04`,"materials/512/white_plaster_02-nor_gl.jpg":`materials/512/white_plaster_02-nor_gl.jpg?v=ee3ffd9b269fea4c119d`,"materials/1024/white_plaster_02-nor_gl.jpg":`materials/1024/white_plaster_02-nor_gl.jpg?v=9bcc92b731700ca77e66`,"characters/cast-mobile.bin":`characters/cast-mobile.bin?v=a3b86672443caf6f6725`}[e.replace(/^\.\//,``)]}function E(e,t){let n=T(e);return n?fetch(n,{cache:`force-cache`,signal:t}):fetch(e)}async function D(e){let t=T(e),n=!1;function r(t){if(t.ok&&t.body)return t;throw t.body?.cancel().catch(()=>{}),Error(`Could not load `+e)}async function i(e,i){if(!t)throw e;try{if(n)throw e;return n=!0,await new Promise(e=>setTimeout(e,400+Math.random()*800)),await i(r(await fetch(t,{cache:`reload`})))}catch(e){throw Error(`Couldn’t load a game file. Check your connection.`,{cause:e})}}let a=await E(e).then(r).catch(e=>i(e,async e=>e));async function o(e){try{return await e(a)}catch(t){return i(t,e)}}return{read:o,retry:i}}async function O(e){let{read:t,retry:n}=await D(e),r=await t(e=>e.blob());return async e=>{let t=t=>e?createImageBitmap(t,e):createImageBitmap(t);try{return await t(r)}catch(e){return n(e,async e=>t(await e.blob()))}}}async function k(e,t,n){let r=e.pipeThrough(new DecompressionStream(`gzip`)).getReader(),i=new Uint8Array(t),a=0;try{for(;;){let{value:e,done:o}=await r.read();if(o)break;if(a+e.length>t)throw await r.cancel(),Error(`Invalid size for `+n);i.set(e,a),a+=e.length}if(a!==t)throw Error(`Incomplete `+n);return i}catch(e){throw A(i.buffer),e}}function A(e){`transfer`in e&&typeof e.transfer==`function`&&e.transfer(0)}var j=.13,M=.23;function N(e){let t=Math.min(1,Math.max(0,(e+350)/100)),n=t*t*(3-2*t),r=Math.max(0,(t-.65)/.35);return[n*8*Math.sin(e/60),r*r]}function P([e,t,n,r]){let i=Math.hypot(n-e,r-t),a=Math.max(1,Math.round(i/100)),o=Math.atan2(n-e,r-t),s=(n-e)/i,c=(r-t)/i,l=n===0&&r===-250&&s===0,u=i/a;function d(n,r=0){let i=t+c*n-s*r;return[e+s*n+c*r+(l?N(i)[0]:0),i]}function f(t){let n=l&&t===a-1,[r,i]=d((t+.5)*u);return{x:n?e:r,z:i,terminal:n,scale:u/100}}function p(e=0){let t=[d(0,e)];for(let n=0;n<a;n++){let r=l&&n===a-1?50:1;for(let i=1;i<=r;i++)t.push(d((n+i/r)*u,e))}return t}function m(n,r){let a=n-e-(l?N(r)[0]:0),o=a*s+(r-t)*c,u=Math.abs(a*c-(r-t)*s);return o<-1e-6||o>i+1e-6||u>9.000001?-1/0:33+(u<4.8?j:M)+(l?N(r)[1]:0)}return{x:e,z:t,length:i,count:a,span:u,yaw:o,terminal:l,point:d,placement:f,path:p,surface:m}}function F(e){let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function I(e,t){let n=Math.imul(e,374761393)^Math.imul(t,668265263);return n=Math.imul(n^n>>>13,0x4bf19f61),((n^n>>>16)>>>0)/0x80000000-1}function ee(e,t,n){let r=e/n,i=t/n,a=Math.floor(r),o=Math.floor(i),s=F(r-a),c=F(i-o);return(1-c)*((1-s)*I(a,o)+s*I(a+1,o))+c*((1-s)*I(a,o+1)+s*I(a+1,o+1))}function te(e,t,n){let r=ee(e+418,t,280),i=ee(e,t-51,89),a=e+155*r+52*i,o=t+133*ee(e-82,t,211)+47*ee(e,t+87,68);function s(e,t,n,r,i){let s=(o-t)/r;return 1-F((Math.hypot((a-e-i*s)/n,s)-.32)/.68)}let c=Math.max(s(-115,1190,657,1120,348),s(2,638,337,655,-157),.88*s(286,1070,342,748,-167),.82*s(-512,1350,384,917,267),s(112,2e3,978,1100,83)),l=.72+.28*F((n-56)/88);return Math.min(1,c*l*(1+.21*i+.12*r))}function L(e,t){for(let n=-256;n<=3424;n+=32)for(let r=-1536;r<=1536;r+=32){let i=2*(2048+(16e3+r)/32+4096*(1536+n/32))+1;e[i]&&(e[i]=Math.round(e[i]*(1-.89*te(r,n,t(r,n)))))}}new URLSearchParams(location.search);var R=class{thaw=new Uint8Array(4);forest=new Uint8Array;plan={regions:[],routes:[],names:[],bridges:[],roads:[],lots:[]};crossings=[];bytes=new Uint8Array(4);async load(){let[e,t,n,r]=await Promise.all([`garden.bin`,`settlements.json`,`woodland.bin`,`thaw.bin`].map(e=>D(`./relief/taylor/`+e)));async function i(e,t,n){let r=await e.read(e=>k(e.body,n,t)),i=w(t,r);return i!==r&&A(r.buffer),i}this.thaw=await i(r,`thaw`,4194304),this.plan=await t.read(e=>e.json()),this.crossings=this.plan.bridges.map(P),this.forest=await i(n,`woodland`,25165824),this.bytes=await i(e,`garden`,0xc00000),L(this.forest,(e,t)=>this.get(e,t))}get(e,t,n=0){return this.sample(this.bytes,2048,e/4+1024,t/4+1024,n)}lakeAt(e,t,n=0){let r=this.plan.lake;return r?this.sample(this.thaw,1024,(e-r.x)/4+512,(t-r.z)/4+512,n):0}sample(e,t,n,r,i){let a=Math.floor(n),o=Math.floor(r),s=t*4;if(a<0||o<0||a>=t-1||o>=e.length/s-1)return 0;let c=n-a,l=r-o,u=o*s+a*4,d=t=>i?e[t+i]/255:(e[t]+256*e[t+1])/16-32;return(d(u)*(1-c)+d(u+4)*c)*(1-l)+(d(u+s)*(1-c)+d(u+s+4)*c)*l}};function z(e,t,n){let r=e.get(t,n);for(let i of e.crossings)r=Math.max(r,i.surface(t,n));return n>=-250&&n<640&&Math.abs(t-8*Math.sin(n/60))<10&&(r=Math.max(r,56.22+.088*n)),r}var ne=1.5,re={name:`Petrel Sound`,x:27712,z:-7500},B={x:27800,z:-7500};function ie(e){let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function ae(e){let t=e-B.z;return B.x+6400*ie((Math.abs(t)-480)/3400)+18800*ie((e+2300)/7200)+(321*Math.sin(.0023*t)+156*Math.sin(.009*t))*ie(Math.abs(t)/520)+13*Math.sin(.041*t)+2.9*Math.sin(.165*t)+.47*Math.sin(.48*t)}function oe(e,t){let n=e-B.x,r=t-B.z,i=e-ae(t),a=1e5,o=1e5;if(Math.abs(n)<490&&Math.abs(r)<490){let e=.48*Math.sin(.41*n+.33*r)+.27*Math.sin(.93*r)+1.96*Math.sin(.087*n-.117*r)+1.43*Math.sin(.171*n+.082*r),t=Math.hypot((n-9)*.74,r-64)-37+e,i=Math.hypot((n-106)*.91,r-48)-28+e,s=Math.hypot(n-102,r-49)-3.2;a=Math.min(t,Math.max(i,-s)),o=Math.min(Math.hypot((n-124)*.64,r+59)-35,Math.hypot(n-203,(r+28)*.66)-21,Math.hypot(n-59,r+94)-14)+e}let s=3+.87*Math.sin(.021*t+.038*e)+.56*Math.sin(.08*t-.049*e),c=Math.max(0,Math.min(-i*.134,s+Math.min(33,-i*.011)))*ie((e-23100)/3400),l=Math.max(c,Math.min(Math.max(-o*.49,0),13),.69*ie(-a/3.4)),u=ie(.5+Math.min(i,o,a)*.42),d=Math.min(127,Math.max(0,Math.min(i,o))*(.32+.067*Math.sin(.014*e+.008*t)));return{height:ne*ie((e-23100)/3400)+l,water:u,depth:d,ice:a,skerry:o,shore:i}}var se=!0,V=se?4:1,ce=se?32:256;function le(e){let t=(e-12)*Math.PI/12,n=(10*Math.cos(t)-4)*Math.PI/180,r=Math.cos(n);return[-r*Math.sin(t),Math.sin(n),-r*Math.cos(t)]}var ue=`const snowWhite=vec3f(.87,.94,1.); fn crystal(uv:vec2f,v:vec3f,pixel:f32,coal:bool,sunStrength:f32)->vec3f{ if(pixel>.012){return vec3f(0.);} let q=uv*select(39.,32.,coal); let cell=floor(q); let seed=hash(cell+13.); let offset=vec2f(hash(cell+2.),hash(cell-7.)); let delta=fract(q)-(.21+.58*offset); let slope=normalize(vec3f(offset-.5,seed-.5)+.0001); let h=normalize(v+lightDir()+.00001); let skyCatch=1.-smoothstep(.009,select(.091,.082,coal),abs(dot(slope,v)-.31)); let sunCatch=1.-smoothstep(.012,.076,abs(dot(slope,h)-.18)); let catchLight=skyCatch+sunCatch*sunStrength; let size=hash(cell+43.); let grain=select(mix(.0018,.008,size*size),mix(.0011,.0036,size),coal); let area=grain+pixel*pixel*610.; let axis=normalize(offset-.5+.0001); let along=dot(delta,axis); let across=dot(delta,vec2f(-axis.y,axis.x)); if(catchLight==0.){return vec3f(0.);} let aspect=1.+1.25*seed*grain/area; let core=exp(-(along*along/aspect+across*across*aspect)/area)*grain/area; var halo=.048*exp(-dot(delta,delta)*57.); if(!coal){ let ray=min(abs(along),abs(across)); let star=exp(-ray*ray/.00082-dot(delta,delta)*14.); halo+=.095*exp(-dot(delta,delta)*29.)+.43*star*smoothstep(.78,1.,size); } let tint=select(vec3f(.84,.96,1.),vec3f(.56,.79,1.),coal); return tint*(core+halo)*catchLight*(1.-smoothstep(.004,.012,pixel))*select(9.8,2.1,coal); } fn crystalLight(n:vec3f,sun:vec3f)->vec3f{ return vec3f(.052+.36*daylight())+sun*max(0.,dot(n,lightDir())); } fn powderSlope(q:vec2f)->vec3f{ let grid=floor(q); let f=fract(q); let w=f*f*(3.-2.*f); let a=hash(grid); let b=hash(grid+vec2f(1.,0.)); let c=hash(grid+vec2f(0.,1.)); let d=hash(grid+1.); let slopes=vec2f(mix(b-a,d-c,w.y),mix(c-a,d-b,w.x))*6.*f*(1.-f); return vec3f(slopes,mix(mix(a,b,w.x),mix(c,d,w.x),w.y)-.5); } fn powderGlints(uv:vec2f,v:vec3f,pixel:f32)->f32{ let q=uv*5.79; let cell=floor(q); let seed=hash(cell); let offset=vec2f(hash(cell+7.),hash(cell-17.)); let p=fract(q)-(.24+.52*offset); let catchLight=1.-smoothstep(.02,.16,abs(seed-.5+dot(offset-.5,v.xz)*.45)); let area=.0019+pixel*pixel*13.; return catchLight*exp(-dot(p,p)/area)*(.0019/area); } fn finishSnow(lit:vec3f,uv:vec2f,n:vec3f,v:vec3f,pixel:f32,sun:vec3f,cover:f32)->vec3f{ if(cover<.005){return lit;} let l=lightDir(); let nl=dot(n,l); let edge=1.-clamp(dot(n,v),0.,1.); let rim=edge*edge; let forward=pow(max(0.,dot(-v,l)),5.); let wrapped=max(0.,(nl+.37)/1.37)-max(0.,nl); let scatter=sun*vec3f(.51,.77,1.)*(.3*wrapped+(.028+.15*rim)*forward*smoothstep(-.4,.35,nl)); let h=normalize(v+l+.00001); let sheen=pow(max(0.,dot(n,h)),26.)*smoothstep(-.08,.31,nl); let luminance=dot(lit,vec3f(.21,.72,.07)); let skyFill=mix(vec3f(.031,.045,.074),vec3f(.282,.324,.369),daylight()); let fill=skyFill*(1.-smoothstep(.22,1.35,luminance))*(.68+.32*smoothstep(.0,.22,luminance)); var extra=fill+scatter+sun*sheen*.12; var tone=vec3f(1.)+vec3f(.025,.054,.076)*rim; if(fastSurface&&f.settings.x<16.){ if(pixel<.065){ let span=max(.0001,pixel)*f32(textureDimensions(stone,0).x); let crust=textureSampleLevel(stone,wrapS,uv*.83,3,log2(span*.83)).rg*2.-1.; let detail=1.-smoothstep(.013,.065,pixel); let frost=dot(crust,vec2f(.29,.16)); tone+=detail*frost*vec3f(.52,.43,.33); extra+=detail*vec3f(.075,.108,.135)*(1.+rim)*(.55+frost)*(lit+sun*wrapped); if(pixel<.012){extra+=crystal(uv,v,pixel,false,clamp(sun.r,0.,1.))*(skyFill+sun*max(0.,nl));} } return max(vec3f(0.),lit+cover*((lit+fill)*(tone-1.)+extra)); } if(pixel<.26){ let turn=mat2x2f(.8,.6,-.6,.8); let q=turn*uv; let swell=powderSlope(q*vec2f(.63,1.04)); let clumps=powderSlope(uv*vec2f(3.7,2.85)+swell.z*.84); let medium=1.-smoothstep(.047,.158,pixel); let slope=transpose(turn)*swell.xy*.126+clumps.xy*(.06*medium); let relief=normalize(n-vec3f(slope.x,0.,slope.y)); let sunSlope=max(0.,dot(relief,l))-max(0.,nl); let skySlope=dot(slope,vec2f(.69,-.72)); let mounds=.072*swell.z+.082*clumps.z*medium+.87*skySlope; let weight=1.-smoothstep(.082,.26,pixel); tone+=weight*mounds*vec3f(1.14,1.,.82); extra+=sun*sunSlope*weight*.46; if(pixel>.009 && pixel<.152){ let flakes=powderSlope(q*vec2f(6.75,5.85)+clumps.z*.65+swell.xy*.46); let ridge=dot(flakes.xy,vec2f(.56,-.39))+.53*flakes.z; let pits=noise(uv*8.6+flakes.z*.47)-.5; let strength=smoothstep(.009,.035,pixel)*(1.-smoothstep(.05,.152,pixel)); tone+=strength*(ridge+.85*pits)*vec3f(.192,.173,.155); } if(pixel<.085){ let fine=1.-smoothstep(.018,.067,pixel); let granules=noise(q*15.7+clumps.z*.67)-.5; let powder=noise(uv*34.1)-.5; tone+=(granules*fine*.276+powder*(1.-smoothstep(.009,.029,pixel))*.36)*vec3f(1.,.92,.82); let cluster=smoothstep(.002,.011,pixel)*(1.-smoothstep(.033,.085,pixel)); extra+=powderGlints(q,v,pixel)*cluster*(vec3f(.26,.31,.38)+sun*max(0.,nl)*.85); } } if(pixel<.055){ let rot=mat2x2f(.8,.6,-.6,.8); let span=max(.0001,pixel)*f32(textureDimensions(stone,0).x); let wind=textureSampleLevel(stone,wrapS,uv*.83,3,log2(span*.83)).rg*2.-1.; let clump=textureSampleLevel(stone,wrapS,rot*uv*2.17,2,log2(span*2.17)).r; let fine=1.-smoothstep(.0016,.008,pixel); let grain=(noise(rot*uv*146.)-.5)*fine; let detail=1.-smoothstep(.009,.055,pixel); let frost=clamp(dot(wind,vec2f(.7,.38))+.56*(clump-.5)+.52*grain,-.48,.48); let reflection=reflect(-v,n); let crest=normalize(vec3f(reflection.x,max(.018,reflection.y+.085*frost),reflection.z)); let horizon=min(sky(crest),vec3f(2.5)); let grazing=pow(edge,3.); let facing=pow(max(0.,dot(crest,l)),13.); let gloss=(.064+.45*grazing)*(.91+.92*frost); extra+=detail*(horizon*gloss+sun*facing*(.09+.21*grazing)); tone+=detail*frost*vec3f(.52,.43,.33); let bounce=vec3f(.075,.108,.135)*(1.+rim)*(.55+frost); extra+=detail*bounce*(lit+sun*wrapped); if(pixel<.012){ let beamStrength=clamp(sun.r*smoothstep(-.12,.24,nl),0.,1.); let visible=clamp(.052+.55*daylight()+luminance,.055,.96); let light=vec3f(.79,.91,1.)*visible+sun*max(0.,nl); let facet=crystal(uv,v,pixel,false,beamStrength); extra+=facet*light*clamp(.87+1.8*frost,.2,1.6); } } return max(vec3f(0.),lit+cover*((lit+fill)*(tone-1.)+extra)); } `,de=`// @strike-noise
fn strikeNoise(p:vec2f,fine:bool)->f32{return noise(p);}
// @strike-noise
// Variable-size cells around the active area. Each points to a short list of
// receiver-space strikes transformed to world space at presentation time.
@group(0) @binding(26) var<storage,read> deposits:array<vec4f>;
// Local thermal failures share the contact buffer. The viewer binds
// only the zero header and never visits the optional field.
fn thermalFault(p:vec3f)->vec2f{
 let grid=deposits[0];
 if(grid.w<=0.){return vec2f(0.);}
 let field=deposits[1u+u32(grid.z*grid.z)];
 let radius=distance(p.xz,field.xy);
 let fade=1.-smoothstep(42.,127.,radius+noise(p.xz*.052)*15.);
 return field.zw*fade;
}
// Explicit powder coverage keeps soot and animal tracks out of the snow finish.
struct Residue { pigment:vec4f, glint:vec3f, powder:f32, uv:vec2f }
fn iceCoat(local:vec3f,n:vec3f,eye:vec3f)->Residue{
 let uv=local.xz+local.y*vec2f(.42,.71);
 let rim=pow(1.-clamp(abs(dot(n,eye)),0.,1.),3.);
 let frost=smoothstep(.38,.92,noise(uv*17.)*.72+noise(uv*89.)*.28);
 let tint=mix(vec3f(.12,.52,.86),vec3f(.78,.97,1.),clamp(.54*frost+.85*rim+.19*max(n.y,0.),0.,1.));
 return Residue(vec4f(tint,1.),vec3f(.24,.69,1.)*(.08+.65*rim),0.,uv);
}
fn vehicleCoat(local:vec3f,load:f32)->Residue{
 let uv=local.xz+local.y*.42;
 let amount=abs(load)*(.8+.2*noise(uv*41.));
 let soot=load<0.;
 let color=select(snowWhite,vec3f(.028,.024,.029),soot);
 return Residue(vec4f(color,amount),vec3f(0.),select(amount,0.,soot),uv);
}
fn residue(p:vec3f,n:vec3f,origin:vec3f,v:vec3f,pixel:f32)->Residue{
 let grid=deposits[0];
 if(grid.z==0.){return Residue();}
 // Match gridIndex in effects.ts. The origin is the camera's ground position.
 let offset=(p.xz-grid.xy)*abs(grid.w);
 let limit=vec2f(grid.z*.25);
 let inner=clamp(offset,-limit,limit);
 let outerScale=select(5.,15.,abs(grid.w)>.5);
 let coord=grid.z*.5+inner+(offset-inner)/outerScale;
 let cell=vec2i(floor(coord));
 if(any(cell<vec2i(0))||any(cell>=vec2i(i32(grid.z)))){return Residue();}
 var span=deposits[1+cell.x+cell.y*i32(grid.z)];
 if(span.y<0.){
   // Dense inner cells have four half-metre slices with open outer ends.
   let tile=vec2u(fract(coord)*4.);
   span=deposits[u32(span.x)+tile.x+4u*tile.y+16u*u32(clamp((p.y-span.z)*2.+2.,0.,3.))];
 }
 if(span.y==0.||p.y<span.z||p.y>span.w){return Residue();}
 var color=vec3f(0.);
 var coverage=0.;
 var glint=vec3f(0.);
 var powder=0.;
 var snowUV=p.xz;
 // Ordinary tracks tint the surface without displacing snowfolk powder.
 var powderLeft=1.;
 var pigmentLeft=1.;
 // Accumulate newest first. A fully opaque strike hides all older layers.
 // Tracks have separate pigment and coverage weights, so retain both
 // transmittances. The newest powder layer supplies the snow coordinates.
 var hasUV=false;
 var remaining=1.;
 for(var end=u32(span.y);end>0u;end--){
   if(remaining==0.&&pigmentLeft==0.&&powderLeft==0.){break;}
   let j=end-1u;
   let index=u32(deposits[u32(span.x)+j/4u][j%4u]);
   let center=deposits[index];
   let surface=deposits[index+1u];
   let receiver=deposits[index+2u];
   if(receiver.w<0.){
     if(origin.x<1e6||n.y<.55||abs(p.y-center.y)>.22){continue;}
     let q=(p.xz-center.xz)/center.w;
     if(dot(q,q)>1.44){continue;}
     let along=dot(q,vec2f(surface.x,-surface.y));
     let across=abs(dot(q,surface.yx));
     if(receiver.w< -5.5){
       let heel=length(vec2f(across/.312,(along+.36)/.38));
       let fan=max(across-.44-.29*along,abs(along-.13)-.52);
       let toe=length(vec2f((abs(across-.235)-.235)/.099,(along-.56+.51*across)/.33));
       let web=min(1.+fan,min(toe,heel));
       let slide=length(vec2f(across*1.94,along));
       let edge=select(web,slide,receiver.w< -6.5)+.063*(noise(q*7.)-.5);
       let mask=(1.-smoothstep(.91,1.09,edge))*surface.w;
       color+=pigmentLeft*mix(vec3f(.096,.233,.344),vec3f(.91,.966,.993),smoothstep(.49,1.,edge))*(mask*.91);
       pigmentLeft*=1.-mask*.91;
       coverage+=remaining*mask;
       remaining*=1.-mask;
       continue;
     }
     if(receiver.w< -4.5){
       let fore=length(vec2f((across-.21)/.133,(along+.44)/.218));
       let hind=length(vec2f((across-.462)/.164,(along-.32)/.41));
       let edge=min(fore,hind)+.042*(noise(q*13.)-.5);
       let mask=(1.-smoothstep(.87,1.14,edge))*surface.w;
       color+=pigmentLeft*mix(vec3f(.138,.24,.342),vec3f(.914,.949,.983),smoothstep(.61,1.,edge))*(mask*.84);
       pigmentLeft*=1.-mask*.84;
       coverage+=remaining*mask;
       remaining*=1.-mask;
       continue;
     }
     if(receiver.w< -3.5){
       let pad=length(vec2f(across/.48,(along+.25)/.39));
       let inner=length(vec2f((across-.185)/.172,(along-.45)/.26));
       let outer=length(vec2f((across-.539)/.151,(along-.211)/.225));
       let edge=min(pad,min(inner,outer))+.049*(noise(q*9.)-.5);
       let mask=(1.-smoothstep(.88,1.17,edge))*surface.w;
       color+=pigmentLeft*mix(vec3f(.156,.229,.303),vec3f(.81,.93,.94),smoothstep(.66,1.,edge))*(mask*.88);
       pigmentLeft*=1.-mask*.88;
       coverage+=remaining*mask;
       remaining*=1.-mask;
       continue;
     }
     if(receiver.w< -2.5){
       let heel=length(vec2f(across/.48,(along+.28)/.54));
       let pad=length(vec2f(across/.65,(along-.18)/.4));
       let toes=length(vec2f((abs(across-.31)-.157)/.156,(along-.737+.32*across*across)/.195));
       let edge=min(heel,min(pad,toes))+.05*(noise(q*14.)-.5);
       let mask=(1.-smoothstep(.94,1.14,edge))*surface.w;
       color+=pigmentLeft*mix(vec3f(.174,.274,.346),vec3f(.895,.931,.95),smoothstep(.73,1.03,edge))*(mask*.78);
       pigmentLeft*=1.-mask*.78;
       coverage+=remaining*mask;
       remaining*=1.-mask;
       continue;
     }
     if(receiver.w< -1.5){
       let edge=length(vec2f(across*1.18,along*.92))+.082*(noise(q*9.)-.5);
       // Snowfolk compress the powder. Keep the underlying grain and
       // lighting visible through the shallow hollow and its raised lip.
       let rim=smoothstep(.56,.96,edge);
       let trace=smoothstep(.26,.86,along)*(1.-smoothstep(.12,.68,across));
       let mask=(1.-smoothstep(.83,1.15,edge))*surface.w*.42;
       let pigment=mix(vec3f(.58,.71,.84),snowWhite*1.08,rim*.94+trace*.16);
       color+=pigmentLeft*pigment*mask;
       pigmentLeft*=1.-mask;
       powder+=powderLeft*.72*mask;
       powderLeft*=1.-mask;
       coverage+=remaining*mask;
       remaining*=1.-mask;
       continue;
     }
     let cleft=(across-.291+.055*along)/.242;
     let toe=length(vec2f(cleft,along*1.22))+.077*(noise(q*9.)-.5);
     let rim=smoothstep(.71,.98,toe);
     let mask=(1.-smoothstep(.96,1.19,toe))*surface.w*.81;
     let pigment=mix(vec3f(.236,.342,.47),vec3f(.838,.914,.98),rim);
     color+=pigmentLeft*pigment*mask;
     pigmentLeft*=1.-mask;
     coverage+=remaining*mask;
     remaining*=1.-mask;
     continue;
   }
   if(receiver.w>0.&&distance(origin,receiver.xyz)>.01){continue;}
   if(receiver.w>1.){
     let coat=vehicleCoat(p-origin,surface.w);
     let amount=coat.pigment.a;
     powder+=powderLeft*coat.powder;
     powderLeft*=1.-amount;
     if(!hasUV&&coat.powder>0.){snowUV=coat.uv;hasUV=true;}
     color+=pigmentLeft*coat.pigment.rgb*amount;
     pigmentLeft*=1.-amount;
     coverage+=remaining*amount;
     remaining*=1.-amount;
     continue;
   }
   let delta=(p-center.xyz)/center.w;
   let depth=dot(surface.xyz,delta);
   // A wall's collision plane can run behind projecting trim and glass.
   let relief=select(.21,min(.72,.21+.15/center.w),abs(surface.y)<.45);
   let limit=select(relief,.64,receiver.w>0.);
   if(abs(depth)>limit||dot(n,surface.xyz)<.08||dot(delta,delta)>1.44){continue;}
   let axis=deposits[index+3u];
   let metres=vec2f(dot(p-center.xyz,axis.xyz),dot(p-center.xyz,cross(surface.xyz,axis.xyz)));
   let uv=metres/center.w;
   let plane=uv+vec2f(31.7,79.3)*axis.w;
   // Radial fingers break up the rim. Keep the core dense, with detached grains beyond it.
   let ray=uv/max(.1,length(uv));
   let fingers=smoothstep(.38,.83,strikeNoise(ray*5.+axis.w*43.,false));
   let edge=strikeNoise(plane*5.,false)+.4*strikeNoise(plane*19.,false);
   let radius=length(delta)+.53*abs(depth)-.34*(edge-.56)-.24*(fingers-.3);
   if(radius>=1.1){continue;}
   var mask=abs(surface.w);
   if(radius>.52){
     let spray=smoothstep(.62,.77,strikeNoise(plane*31.,false)+.19*strikeNoise(plane*91.,true));
     mask*=max(1.-smoothstep(.52,.85,radius),spray*(1.-smoothstep(.73,1.1,radius)));
   }
   let soot=surface.w<0.;
   if(mask<=.001){continue;}
   let st=metres+axis.w*7.;
   powder+=powderLeft*select(mask,0.,soot);
   powderLeft*=1.-mask;

   var pigment=snowWhite*(1.035-.14*smoothstep(.45,.88,radius));
   if(soot){
     glint+=remaining*mask*crystal(st,v,pixel,true,0.);
     pigment=vec3f(.029,.026,.031)*(.35+strikeNoise(plane*64.,true));
   }else if(!hasUV){snowUV=st;hasUV=true;}
   color+=pigmentLeft*pigment*mask;
   pigmentLeft*=1.-mask;
   coverage+=remaining*mask;
   remaining*=1.-mask;
 }
 return Residue(vec4f(color/max(.001,coverage),min(1.,coverage)),glint,powder,snowUV);
}
`;function fe(e){return e?[128,2592]:[256,7552]}function pe(e,t){let n=e.split(`// @strike-noise`);if(n.length!==3)throw Error(`Missing strike noise markers`);return n[0]+t+n[2]}var me=` @group(0) @binding(32) var strikeField:texture_2d<u32>; @group(0) @binding(33) var strikeWrap:sampler; @group(1) @binding(0) var strikeOut:texture_storage_2d<r32uint,write>; @compute @workgroup_size(8,8) fn bakeStrikes(@builtin(global_invocation_id) id:vec3u){ let width=i32(textureDimensions(strikeOut).x); let y=i32(id.y)-width/2; let center=i32(round(.4*f32(y))); let x=((i32(id.x)-center+width/2)&(width-1))+center-width/2; textureStore(strikeOut,id.xy,vec4u(bitcast<u32>(hash(vec2f(f32(x),f32(y)))))); } fn strikeNoise(p:vec2f,fine:bool)->f32{ let size=vec2i(textureDimensions(strikeField)); if(fine&&size.x==128){return noise(p);} let a=vec2i(floor(p)); let t=fract(p);let q=t*t*(3.-2.*t); let cell=vec2i(a.x&(size.x-1),a.y+size.x/2); let uv=vec2f(cell+1)/vec2f(size); let h=bitcast<vec4f>(textureGather(0,strikeField,strikeWrap,uv)).wzxy; return mix(mix(h.x,h.y,q.x),mix(h.z,h.w,q.x),q.y); } `,{sin:he,cos:ge,PI:_e}=Math;function ve(e,t,n){for(let r of[-1,1]){let i=.5+.5*r,a=t(0,0),o=t(r,0),s=t(r,1),c=t(0,1);e.tri(a,o,s,n,[.5,1,i,1,i,0]),e.tri(a,s,c,n,[.5,1,i,0,.5,0])}}function H(e,t,n,r,i){let a=[0,.09,.28,.58,.87,1],o=a.map((e,i)=>{let o=n*(.87+.18*he(r+i*2.1)+.13*ge(r-1.7*i)),s=i===0||i===a.length-1?0:he(_e*e)**.39*o,c=t(e);return Array.from({length:7},(e,t)=>{let n=t*2*_e/7,a=s*he(n)*(1+.14*ge(r+3*n+i*.63)),o=s*(.22+.5*ge(n)+.1*he(r+n*2.1+i*.77));return{center:c,w:a,y:o}})});for(let t=1;t<o.length;t++)for(let n=0;n<7;n++){let r=(n+1)%7,a=o[t-1][n],s=o[t-1][r],c=o[t][r],l=o[t][n];t>1&&e.tri(a.center,s.center,c.center,i,[a.w,a.y,s.w,s.y,c.w,c.y]),t<o.length-1&&e.tri(a.center,c.center,l.center,i,[a.w,a.y,c.w,c.y,l.w,l.y])}}function ye(e,t,n,r,i,a,o,s,c){let l=e=>n(0,e),u=i>1.55?5:3,d=e=>{let t=Math.min(u-1,Math.floor(e*u)),n=e*u-t,r=l(t/u),i=l((t+1)/u);return[r[0]+(i[0]-r[0])*n,r[1]+(i[1]-r[1])*n,r[2]+(i[2]-r[2])*n]};for(let t=0;t<u;t++){let n=t/u;e.rod(l(n),l((t+1)/u),(.013*i+.006)*(1-.81*n),64,t?3:5)}let f=(t,n,r,i,a,o,s)=>{let[c,l,u]=d(t);ve(e,(e,t)=>{let s=t*r,d=e*r*o,f=d*ge(a);return[c+he(n)*s+ge(n)*f,l-s*i+d*he(a)-.38*Math.abs(d)+s*.24*t,u+ge(n)*s-he(n)*f]},s)},p=i>2.3?6:i>1.25?5:3,m=Math.min(.295,i*(.067+.049*o)),h=he(r*3.51)>0?1:-1;for(let e of[-1,1])for(let n=0;n<p;n++){let l=r*7.17+n*2.47+e*1.23,u=.09+.78*(n+.43+.3*he(l))/p,g=r+e*(1.21-.57*u+.18*ge(l)),_=i*(.453-.24*u)*(.89+.22*he(l*1.67)),v=.49+.19*ge(l)+.14*o-.36*a;if(f(u,g,_,v,e*(.19+.34*ge(l*2)),.43,60),t&&i>1.65&&e===h&&n===Math.floor((.39+.35*o)*p)){let[e,n,r]=d(u);H(t,t=>{let i=_*(.065+.64*t);return[e+he(g)*i,n-i*(v-.24),r+ge(g)*i]},m*.68,l,c)}i>1.15&&f(u,g-.28*e,_*.81,v+.46,e*(.92+.22*he(l)),.4,s)}if(f(.64,r+.05,i*.4,.16-.42*a,.13,.36,60),f(.79,r-.081,i*.29,.03-.41*a,-.91,.36,s),t&&i>1.05){let e=.14+.29*o;H(t,t=>d(e+t*(.23+.12*he(r*1.47))),m,r,c)}}var be={offset:1.04,height:.81,stern:-3.18,reach:5.4,radius:.72};function xe(e){return e-1-(e>=1?2*Math.PI:0)}function Se(e,t,n,r,i,a=0){let{offset:o,height:s,stern:c}=be,l=c*Math.cos(a)-s*Math.sin(a);return[e+Math.cos(r)*i*o+Math.sin(r)*l,t+s*Math.cos(a)+c*Math.sin(a),n-Math.sin(r)*i*o+Math.cos(r)*l]}var{sin:U,cos:W,PI:Ce}=Math,we=Ce*2,G={stone:0,glass:1,gold:2,lamp:3,blue:4,roof:5,cedar:6,house:7,snow:8,roofPowder:690,fir:9,brick:10,window:11,iron:12,berry:13,plaster:14,dial:15,star:16,pane:17,leaf:18,green:19,tram:20,light:21,rose:22,grass:23,clock:24,rail:25,water:26,ice:27,skin:28,leather:29,lacquer:30,flux:31,tint:32,graphite:33,pearl:34,jet:35,core:36,room:37,enamel:38,bottle:39,canvas:65,pastry:66,walk:67,brass:73,bronze:74,basalt:75,lobby:76,filament:77,quartz:78,crystalBay:185,cleavage:79,drift:81,fired:82,limestone:83,foyer:84,mill:85,arcade:86,ribbon:87,tussock:90,greenhouse:91,marquetry:92,bauble:98,bulb:99,citrus:100,farGlass:101,lancet:102,patina:103,redCopper:104,attic:105,cladding:106,coursedStone:107,kerb:108,guide:109,gutter:110,deck:111,erratic:112,shingle:113,rush:114,seedHead:115,hay:116,oats:117,leafBlade:118,petal:119,pollen:120,packedSnow:125,coal:139,spray:121,boughSnow:122,firBark:123,indoorSpray:124},K=class{collision;room;residence;packed;used=0;editable;get points(){return this.editable??this.packed?.subarray(0,this.used)??[]}get vertices(){if(!this.editable){let e=this.points;this.editable=Array(e.length);for(let t=0;t<e.length;t++)this.editable[t]=e[t];this.release()}return this.editable}release(){this.packed&&A(this.packed.buffer),this.packed=void 0}set vertices(e){this.release(),this.editable=e}reserve(e=18){let t=this.packed;if(t||=this.packed=new Float64Array(1152),this.used+e>t.length){let e=t.buffer;`transfer`in e&&typeof e.transfer==`function`?this.packed=new Float64Array(e.transfer(e.byteLength*2)):(this.packed=new Float64Array(t.length*2),this.packed.set(t)),t=this.packed}return t}vertex(e,t,n,r,i,a){if(this.editable){this.editable.push(e,t,n,r,i,a);return}let o=this.reserve(6),s=this.used;o[s++]=e,o[s++]=t,o[s++]=n,o[s++]=r,o[s++]=i,o[s++]=a,this.used=s}copyTriangle(e,t){if(this.editable){for(let n=t;n<t+18;n++)this.editable.push(e[n]);return}let n=this.reserve();for(let r=t;r<t+18;r++)n[this.used++]=e[r]}glazing;tri(e,t,n,r,i=[0,0,1,0,0,1]){if(this.editable){this.editable.push(...e,r,i[0],i[1],...t,r,i[2],i[3],...n,r,i[4],i[5]);return}let a=this.reserve(),o=this.used,s=0;for(let c of[e,t,n])a[o++]=c[0],a[o++]=c[1],a[o++]=c[2],a[o++]=r,a[o++]=i[s++],a[o++]=i[s++];this.used=o}quad(e,t,n,r,i,a=1,o=1,s=0){this.tri(e,t,n,i,[s,0,s+a,0,s+a,o]),this.tri(e,n,r,i,[s,0,s+a,o,s,o])}box(e,t,n,r,i,a,o){let s=(o,s,c)=>[e+o*r*.5,t+s*i,n+c*a*.5],c=o===G.cedar||o===G.gold||o===G.brass||o===G.bronze||o===G.iron||o===G.bottle||o===G.enamel||o===G.pearl||o===162||o===167||o===170||o>=174&&o<=177||o===179,l=(e,t,n,r,i,a,o)=>{if(!c)return this.quad(e,t,n,r,i,a,o);this.tri(e,t,n,i,[-3,-3,-2,-3,-2,-2]),this.tri(e,n,r,i,[-3,-3,-2,-2,-3,-2])},u=(e,t)=>o===G.house?Math.max(1,Math.round(e/t))*t:e;for(let e of[-1,1])l(s(-e,0,e),s(e,0,e),s(e,1,e),s(-e,1,e),o,u(r,2.6),u(i,3.35)),l(s(e,0,e),s(e,0,-e),s(e,1,-e),s(e,1,e),o,u(a,2.6),u(i,3.35));l(s(-1,1,1),s(1,1,1),s(1,1,-1),s(-1,1,-1),o===G.house?G.roof:o,r,a),l(s(-1,0,-1),s(1,0,-1),s(1,0,1),s(-1,0,1),o,r,a)}cone(e,t,n,r,i,a,o,s=10,c=!0){let l=(r,i,a)=>[e+W(we*r/s)*i,t+a,n+U(we*r/s)*i];for(let u=0;u<s;u++)this.quad(l(u,r,0),l(u+1,r,0),l(u+1,i,a),l(u,i,a),o,r*2*U(Ce/s),a),c&&i&&this.tri([e,t+a,n],l(u,i,a),l(u+1,i,a),o===G.glass?G.stone:o)}radialPoint(e,t,n){let r=t[0]-e[0],i=t[1]-e[1],a=t[2]-e[2],o=Math.hypot(r,i,a),s=Math.atan2(a,r);return(e,t,c)=>{let l=c*U(t*we/n),u=c*W(t*we/n);return[e[0]-l*U(s)+u*i/o*W(s),e[1]-u*Math.hypot(r,a)/o,e[2]+l*W(s)+u*i/o*U(s)]}}rod(e,t,n,r,i=5,a=n){let o=this.radialPoint(e,t,i);if(r===G.filament){let s=-2*n,c=-2*a;for(let l=0;l<i;l++){let i=o(e,l,n),u=o(e,l+1,n),d=o(t,l+1,a),f=o(t,l,a);this.tri(i,u,d,r,[s,0,s,0,c,0]),this.tri(i,d,f,r,[s,0,c,0,c,0])}}else for(let s=0;s<i;s++)this.quad(o(e,s,n),o(e,s+1,n),o(t,s+1,a),o(t,s,a),r)}spindle(e,t,n,r,i=10){let a=this.radialPoint(e,t,i),o=t=>[Math.atan2(t[0]-e[0],t[2]-e[2]),Math.max(-1,Math.min(1,(t[1]-e[1])/n))];for(let s=0;s<i;s++){let i=a(e,s,n),c=a(e,s+1,n),l=a(t,s+1,n),u=a(t,s,n),d=o(i),f=o(c);this.tri(i,c,l,r+1e3,[...d,...f,...f]),this.tri(i,l,u,r+1e3,[...d,...f,...d]),this.tri(e,c,i,r),this.tri(t,u,l,r)}}ornament(e,t,n,r,i,a=8){function o(i,o){let s=we*i/a,c=Ce*(o/6-.5);return[e+r*W(c)*U(s),t+r*U(c),n+r*W(c)*W(s)]}for(let e=0;e<6;e++)for(let t=0;t<a;t++){let n=we*t/a,r=we*(t+1)/a,s=U(Ce*(e/6-.5)),c=U(Ce*((e+1)/6-.5)),l=o(t,e),u=o(t+1,e),d=o(t+1,e+1),f=o(t,e+1);e>0&&this.tri(l,u,d,i,[n,s,r,s,r,c]),e<5&&this.tri(l,d,f,i,[n,s,r,c,n,c])}}star(e,t,n=0,r=0,i=G.gold){let a=i=>{let a=i*Ce/5,o=t*(i%2?.46:1);return[n+o*U(a),e+o*W(a),r]};for(let o=0;o<10;o++)for(let s of[-1,1])this.tri([n,e,r+s*.28*t],a(o),a(o+1),i);i!==G.star&&this.cone(n,e-.14*t,r,.33*t,.33*t,.28*t,G.lamp,10)}ring(e,t,n,r,i=0){let a=n=>[t*W(n*we/48),e+i*U(n*we/48),t*U(n*we/48)];for(let e=0;e<48;e++)this.rod(a(e),a(e+1),n,r)}};function*Te(e,t,n,r){let i=Math.round((n-.5)/3.35),a=(n-.5)/i;for(let n of[-1,1])for(let o of[!0,!1]){let s=o?e:t,c=Math.round(2*s/2.6),l=2*s/c;for(let e=0;e<c;e++)for(let t=0;t<i;t++){let i=(e+.5)*l-s,u=.5+(t+.5)*a;o&&n>0&&t===0&&(Math.abs(i)<1.43||r)||(yield{front:o,s:n,x:i,y:u,step:l,pitch:a,floor:t,column:e,count:c})}}}function Ee(e,t,n,r,i){for(let{front:a,s:o,x:s,y:c,step:l,pitch:u}of Te(t,n,r,i)){let r=(e,r,i)=>a?[o*(s+e*l),c+r*u,o*(n+i)]:[o*(t+i),c+r*u,-o*(s+e*l)];function i(t,n,i,a,o,s,c){let l=[-1,1,1,-1,-1],u=[-1,-1,1,1,-1];for(let d=0;d<4;d++)e.quad(r(t*l[d],n*u[d],i),r(t*l[d+1],n*u[d+1],i),r(a*l[d+1],o*u[d+1],s),r(a*l[d],o*u[d],s),c)}i(.334,.38,-.01,.317,.362,.106,G.cedar),i(.317,.362,.106,.264,.294,.106,G.cedar),i(.264,.294,.106,.253,.29,.002,G.iron),e.quad(r(-.37,-.368,0),r(.37,-.368,0),r(.37,-.38,.247),r(-.37,-.38,.247),G.cedar),e.quad(r(-.37,-.38,.247),r(.37,-.38,.247),r(.37,-.418,.247),r(-.37,-.418,.247),G.cedar)}}function De(e){let t=5+e*.64;return{w:t,h:.57+(2+e%3)*3.35,d:5.2+e*.8,rise:t*.92}}function Oe(e,t,n,r){if(t===0||t===3)return;let{w:i,h:a,d:o,rise:s}=De(t),c=(s+.65)/(i+1),l=i-.88,u=a+s-c*l,d=t%2==0,f=d?1.583:1.211,p=d?3.57:3.39,m=2.49,h=n<0&&t>=4?[-.486*o,.486*o]:[n>0?.44*o:t===1?-.19*o:.12*o];for(let t of h){let i=(e,r,i=0)=>[n*(l+i),u+r,t-n*e],a=(e,t)=>i(e,t,-(t+.095)/c);e.quad(i(-f,-.09),i(f,-.09),i(f,m),i(-f,m),G.cedar),e.tri(i(-f,m),i(f,m),i(0,p),G.cedar);for(let t of[-1,1]){let o=t*f;e.tri(i(o,-.09),i(o,m),a(o,m),G.cedar);let s=t*(f+.238),c=m-.238*(p-m)/f,l=i(0,p,.315),u=i(s,c,.315);e.quad(l,u,a(s,c),a(0,p),G.roof);let d=Math.atan((p-c)/Math.abs(s)),h=r?[[0,.31,0],[.16,.35,d],[.89,.31,d],[1,.285,.92],[1.055,.19,1.52],[1,.012,2.23]]:[[0,.31,d],[1,.285,d],[1,.012,2.23]],g=r?[[.334,.01,1.55],[.443,.5,1.16],[.388,.9,.46],[.18,1,0]]:[[.334,.01,1.55],[.388,.9,.46]];ke(e,h.map(([e,r,o])=>{let l=s*e,u=p+(c-p)*e,d=e=>{let r=n*U(e),i=W(e)*W(o);return[Math.atan2(r,i),-n*t*W(e)*U(o)]},f=g.map(([e,t,n])=>({point:i(l,u+r*t,e),uv:d(n)}));return f.push({point:a(l,u+r),uv:d(0)}),f})),r&&(e.rod(l,u,.096,G.cedar,6),e.rod(i(0,p-.112,.334),i(s,c-.112,.334),.025,G.brass,5),e.rod(i(o,.12,.019),i(o,m,.019),.095,G.cedar,4),e.rod(i(o,.32,.035),i(t*.802,1.134,.043),.077,G.cedar,4))}if(e.quad(i(-.695,.493,.023),i(.695,.493,.023),i(.695,2.333,.023),i(-.695,2.333,.023),G.attic,1.39,1.84),!r)continue;let o=(t,n,r,a,o,s,c)=>{let[l,u,d]=i(t,n,r);e.box(l,u,d,s,o,a,c)};for(let e of[-1,1])o(e*.752,.412,.077,.121,2.023,.175,G.cedar);o(0,.47,.057,.073,1.91,.097,G.cedar),o(0,1.629,.072,1.42,.081,.088,G.cedar),o(0,.32,.138,1.882,.166,.362,G.cedar),o(0,.486,.193,1.854,.078,.284,G.snow),o(0,2.333,.094,1.851,.146,.239,G.cedar),o(0,2.479,.117,1.893,.042,.24,G.redCopper),o(0,2.522,.048,.123,p-2.54,.127,G.cedar)}}function ke(e,t){for(let n=0;n<t.length-1;n++)for(let r=0;r<t[n].length-1;r++){let i=t[n][r],a=t[n+1][r],o=t[n+1][r+1],s=t[n][r+1];e.tri(i.point,a.point,o.point,G.roofPowder,[...i.uv,...a.uv,...o.uv]),e.tri(i.point,o.point,s.point,G.roofPowder,[...i.uv,...o.uv,...s.uv])}}function Ae(e,t,n,r){let{w:i,h:a,d:o,rise:s}=De(t),c=(s+.65)/(i+1),l=o+.9,u=[[0,.475,0,.042],[.19,.556,.61,.045],[i*.43,.397,.74,.047],[i-.19,.355,.69,.026],[i+.69,.493,.6,.068],[i+.97,.541,.76,.075],[i+1.15,.408,1.11,.068],[i+1.23,.24,1.51,.055],[i+1.16,.081,2.2,.032],[i+1,.012,2.42,0]],d=r?u:[u[0],u[1],u[5],u[7],u[9]],f=r?[-l-.14,-l-.1,...Array.from({length:25},(e,t)=>(2*t/24-1)*(l-.17)),l+.1,l+.14]:[-l-.1,l+.1],p=d.map(([e,o,l,u])=>f.map((d,p)=>{let m=r?Math.min(p,f.length-1-p):2,h=m===0?1.48:m===1?.76:0,g=1.51*d+t+.38*e,_=u*(U(g)+.46*U(3.1*d-.8*e)),v=m===0?.46:m===1?.846:1,y=a+s-c*Math.min(e,i+1)+(o+_)*v,b=[n*e,y,d],x=h?Math.sign(d)*U(h):-u*1.51*W(g);return{point:b,uv:[n*l,x]}}));ke(e,p);for(let t=0;t<d.length-1;t++)for(let n of[0,f.length-1]){let r=p[t][n].point,o=p[t+1][n].point,u=([e,,t])=>[e,a+s-c*Math.min(Math.abs(e),i+1)-.01,Math.sign(t)*l];e.quad(r,o,u(o),u(r),G.snow)}}function je(e,t,n=!1,r=!1){let i=new K,{w:a,h:o,d:s,rise:c}=De(e);i.box(0,-4,0,2*a+.28,4.55,2*s+.28,G.basalt),t||i.box(0,.5,0,2*a,o-.5,2*s,G.house);for(let n of[-1,1]){if(i.tri([-a,o,n*s],[a,o,n*s],[0,o+c,n*s],G.cladding),i.quad([0,o+c,-s-.9],[n*(a+1),o-.65,-s-.9],[n*(a+1),o-.65,s+.9],[0,o+c,s+.9],G.roof),r||(Oe(i,e,n,t),Ae(i,e,n,t),!t))continue;for(let e of[-1,1])i.box(n*(a-.1),.5,e*s,.35,o-.4,.38,G.cedar),i.rod([0,o+c,e*(s+.91)],[n*(a+1),o-.65,e*(s+.91)],.28,G.cedar),i.rod([0,o+c-.32,e*(s+.95)],[n*(a+.97),o-.96,e*(s+.95)],.055,G.lamp);i.box(0,o-.13,n*s,a*2,.25,.36,G.cedar),i.box(0,o+.48,n*(s+.1),1.78,2.19,.25,G.cedar);let l=n*(s+.236);i.quad([-n*.695,o+.63,l],[n*.695,o+.63,l],[n*.695,o+2.47,l],[-n*.695,o+2.47,l],G.attic,1.39,1.84),i.box(0,o+1.5,n*(s+.279),1.42,.072,.065,G.cedar),i.box(0,o+.63,n*(s+.18),.12,1.87,.3,G.cedar),i.box(n*(a+.98),o-.95,0,.21,.32,s*2+1.8,G.roof),i.box(n*(a+1),o-.93,0,.23,.075,s*2+1.82,G.lamp)}if(t){Ee(i,a,s,o,n);let e=o+1.24+c*.6;for(let t of[-1,1]){let r=a*.53+t*.286;i.box(r,e-.07,-2,.36,.57,.36,G.basalt),i.box(r,e+.44,-2,.44,.13,.44,G.bronze),i.box(r,e+.57,-2,.32,.012,.32,G.jet);for(let t of[-.187,.187])i.box(r+t,e+.57,-2,.064,.061,.44,G.bronze),i.box(r,e+.57,-2+t,.31,.061,.064,G.bronze);!n&&t>0&&(i.residence={door:s+1.1,chimney:[r,e+.631,-2]})}i.box(a*.53,o+1,-2,1.1,c*.6,1.13,G.brick),i.box(a*.53,o+1+c*.6,-2,1.31,.24,1.35,G.snow)}return i}function Me(e,t=!1,n=917,r){let i=new K,a=n,o=()=>(a=Math.imul(a,1664525)+0x3c6ef35f>>>0)/4294967296,s=t?23:18,c=t?1:.85+o()*.28,l=t?12.45:11.8+o()*.94,u=t?2.45:2.09+o()*.86,d=t?0:(o()-.5)*1.02,f=e=>[d*(e/l)**2,e,0];if(e){let e=(e,t)=>{let n=t*we/14,r=.026+.252*(1-e/l)**1.38,i=.13*Math.max(0,1.37-e)**2*(.69+.31*W(6*n)),a=r*(1+.048*U(5*n+e*.32))+i;return[f(e)[0]+a*W(n),e,a*U(n)]},t=[-1,0,.55,1.16,2.3,4.8,7.21,9.34,l];for(let n=1;n<t.length;n++)for(let r=0;r<14;r++){let a=t[n-1],o=t[n],s=e(a,r),c=e(a,r+1),l=e(o,r+1),u=e(o,r),d=r/14,f=(r+1)/14;i.tri(s,c,l,G.firBark,[d,a,f,a,f,o]),i.tri(s,l,u,G.firBark,[d,a,f,o,d,o])}}else i.cone(0,-1,0,.285,.037,l+1,64,5);for(let n=0;n<s;n++){let a=n/s,d=u+(l-u-.38)*a+.24*o(),p=t?9:6+Math.floor(o()*4),m=2.4*n+o()*.62,h=.86+.23*o();for(let s=0;s<p;s++){let l=m+we*(s+.43*o())/p,u=c*h*(.31+3.39*(1-a)**.81)*(.72+.41*o()),g=d+.34*o(),_=.28*(o()-.5),v=.19+.27*o()-.48*a,y=.394+.15*o(),b=.21+.17*o(),[x,,S]=f(g),C=o();if(!e&&(n%2==1||s%3==2))continue;function w(e,t){let n=u*(e*y+t*t*_),r=u*t,i=v*t+b*t*(1-t)-.078*t**7;return[x+r*U(l)+n*W(l),g-u*(i+Math.abs(e)*(.173+.084*t)),S+r*W(l)-n*U(l)]}if(e?ye(i,r,w,l,u,a,C,G.spray,G.boughSnow):i.quad(w(-1,1),w(1,1),w(1,0),w(-1,0),60),t){let[e,t,n]=w(0,.86),r=s%3?.05:.123;i.rod([e,t,n],[e,t-.16,n],.011,G.bronze,4),i.ornament(e,t-.16-r,n,r,s%3?G.bulb:G.bauble)}}}for(let n=0;n<3;n++){let r=Ce*n/3,a=(e,t)=>[f(t)[0]+e*W(r),t,e*U(r)];if(!e){let e=3.8*c;i.quad(a(-e,l),a(e,l),a(e,.46),a(-e,.46),61)}let o=l+(t?.25:.48);i.quad(a(-.62,o),a(.62,o),a(.62,l-1.71),a(-.62,l-1.71),60)}return t&&(i.star(12.55,.73),i.collision=new K,i.collision.cone(0,-1,0,.37,.09,l+1,G.firBark,10)),i}function Ne(){let e=new K;for(let t=0;t<3;t++){let n=Ce*t/3,r=(e,t)=>[e*3.98*W(n),t,e*3.98*U(n)];e.quad(r(-1,12.63),r(1,12.63),r(1,.18),r(-1,.18),61)}for(let[t,n]of[[9,1.67],[6.4,2.65],[3.1,3.84]]){let r=[[-n,t,-n],[n,t,-n],[n,t,n],[-n,t,n]];for(let n=0;n<4;n++){let i=[[0,0],[1,0],[1,1],[0,1]];e.tri(r[n],r[(n+1)%4],[0,t+2.6,0],62,[...i[n],...i[(n+1)%4],.5,.5])}}return e}function Pe(){let e=new K;e.cone(0,-1,0,.24,.12,1.55,G.gold,8),e.cone(0,.5,0,.123,.069,4.65,G.iron,8),e.spindle([0,4,0],[.91,5.17,0],.047,G.gold),e.spindle([0,5.12,0],[1.26,5.12,0],.063,G.gold),e.cone(1.22,4.21,0,.18,.29,.55,G.light,6),e.cone(1.22,4.76,0,.37,.04,.35,G.iron,6),e.cone(1.22,4.1,0,.08,.24,.13,G.gold,6),e.cone(0,5,0,.21,0,.61,G.gold,6);for(let t=0;t<10;t++){let n=t/10;e.rod([.12*U(n*we*3),1.5+n*2,.12*W(n*we*3)],[.12*U((n+.1)*we*3),1.7+n*2,.12*W((n+.1)*we*3)],.035,G.lamp,4)}return e}var Fe=1e3;function Ie(e,t,n){let r=e=>Math.sign(e)*(Math.abs(e)<1e-7?0:Math.abs(e))**+n;function i([e,t,n,i],a){return[t*r(U(a)),e,(n+i)/2+r(W(a))*(i-n)/2]}for(let r=1;r<t.length;r++){let a=t[r][4],o=a===G.tint?e.glazing??=new K:e;function s(e,s){let c=we*s/56,l=t[e],[u,d,f]=i(l,c),p=i(t[e===r||e>0&&l[4]===a?e-1:e],c),m=i(t[t[e+1]?.[4]===a?e+1:e],c),h=U(c)*Math.abs(U(c))**(1-n)/l[1],g=W(c)*Math.abs(W(c))**(1-n)*2/(l[3]-l[2]),_=-(h*(m[0]-p[0])+g*(m[2]-p[2]))/Math.max(1e-5,m[1]-p[1]);o.vertices.push(u,d,f,a+Fe,Math.atan2(h,g),_/Math.hypot(h,_,g))}for(let e=0;e<56;e++)s(r-1,e),s(r-1,e+1),s(r,e+1),s(r-1,e),s(r,e+1),s(r,e)}for(let n of[t[0],t.at(-1)])for(let t=0;t<56;t++)e.tri([0,n[0],(n[2]+n[3])*.5],i(n,we*t/56),i(n,we*(t+1)/56),G.graphite)}function Le(e,t,n,r){let i=[[-1,.91,.68,.012],[-.91,1.09,.48,.108],[-.72,1.18,.28,.162],[-.46,1.21,.19,.171],[.2,1.18,.14,.128],[.62,1.07,.16,.104],[.85,.91,.24,.084],[.97,.71,.39,.05],[1,.62,.49,.01]],a=i.flatMap((e,t)=>{if(t===i.length-1)return[e];let n=i[Math.max(0,t-1)],r=i[t+1],a=i[Math.min(t+2,i.length-1)];return[0,.25,.5,.75].map(t=>e.map((e,i)=>e+.5*t*(r[i]-n[i]+t*(2*n[i]-5*e+4*r[i]-a[i]+t*(3*(e-r[i])+a[i]-n[i])))))});for(let i of[-1,1]){let o=[];for(let[s,c,l,u]of a){let a=[[0,-1],[1,-.46],[1.05,-.13],[1.05,.14],[.93,.51],[0,1],[-1,.31],[-1,-.4]].map(([e,a])=>[i*(t*c+u*e),r+l+u*a,n*s]);if(o.length)for(let t=0;t<a.length;t++){let n=(t+1)%a.length;e.quad(o[t],a[t],a[n],o[n],[G.graphite,G.gold,G.flux,G.graphite,G.lacquer,G.lacquer,G.graphite,G.flux][t])}o=a}for(let a of[-.54,.49])e.rod([i*t*1.08,r+.21,a*n],[i*t*.64,r+.57,(a+.13)*n],.108,G.graphite,7)}}var Re=[[[.23,1,-4.83,4.83,G.graphite],[.44,1.25,-5.45,5.45,G.graphite],[.52,1.26,-5.52,5.52,G.flux],[.79,1.38,-5.85,5.85,G.lacquer],[.91,1.397,-5.95,5.95,G.graphite],[1.21,1.4,-5.99,5.99,G.graphite],[1.28,1.4,-5.98,5.98,G.gold],[1.52,1.4,-5.87,5.87,G.lacquer],[1.65,1.398,-5.81,5.81,G.lacquer],[1.73,1.39,-5.79,5.79,G.graphite],[2.85,1.34,-5.25,5.25,G.tint],[3.13,1.3,-5.01,5.01,G.tint],[3.23,1.29,-4.9,4.9,G.graphite],[3.265,1.28,-4.86,4.86,G.flux],[3.45,1.15,-4.67,4.67,G.lacquer],[3.56,.87,-4.5,4.5,G.pearl]],.3];function ze(){let e=new K;Ie(e,...Re);for(let t of[-1,1]){for(let n=-4;n<=4;n++){let r=n*.984;e.rod([t*1.38,1.69,r],[t*1.28,3.17,r*.91],.052,G.graphite),e.box(t*.91,1.72,r,.56,.34,.81,G.leather),e.rod([t*.64,1.73,r],[t*.64,3.27,r],.025,G.gold)}for(let n of[-1,1])e.rod([t*.42,1.058,n*5.99],[t*1.03,1.114,n*5.91],.044,G.light,8),e.rod([t*1.03,1.114,n*5.91],[t*1.22,1.2,n*5.73],.038,G.flux,8),e.rod([t*.92,1.66,n*5.76],[t*.86,3.14,n*4.94],.065,G.graphite,8),e.rod([t*.28,1.54,n*5.89],[0,1.32,n*5.976],.026,G.gold)}for(let t=-4;t<=4;t++)e.box(0,3.17,t,.33,.06,.79,G.lamp);return e.box(0,1.72,4.96,1.89,.24,.25,G.graphite),e}function Be(e,t,n,r=.583){let i={A:[`041024`,`0222`],B:[`040010211203`,`0212231404`],C:[`2010000424`],D:[`04001021231404`],E:[`20000424`,`0212`],F:[`200004`,`0212`],G:[`2010010314242212`],H:[`0004`,`2024`,`0222`],I:[`0020`,`1014`,`0424`],L:[`000424`],M:[`0400122024`],N:[`04002420`],O:[`10010314232110`],P:[`040010211202`],R:[`040010211202`,`1224`],S:[`20100112231404`],T:[`0020`,`1014`],U:[`0003142320`],V:[`001420`],W:[`00031412232420`],Y:[`001214`,`2012`]},a=Math.min(.365,3.38/n.length);for(let o=0;o<n.length;o++){let s=t+(o-(n.length-1)/2)*a;if(n[o]!==` `)for(let t of i[n[o]]){let n=e=>[s+(Number(t[e])-1)*a*.337,4.394-Number(t[e+1])*.095,r];for(let r=2;r<t.length;r+=2)e.rod(n(r-2),n(r),.023,G.brass,8);for(let r=0;r<t.length;r+=2)e.ornament(...n(r),.023,G.brass,6)}}}function Ve(e=!1){let t=new K;t.box(0,3.58,14.28,7.64,1.12,.23,e?G.blue:G.bottle);for(let e of[3.59,4.59])t.box(0,e,14.43,7.73,.085,.11,G.brass);t.box(0,4.69,14.26,7.87,.09,.54,G.snow);for(let n of[-1,1])if(t.box(n*3.75,3.61,14.43,.084,1,.1,G.brass),e)for(let e=0;e<8;e++){let r=e=>[n*3.25+Math.cos(e*Math.PI/4)*.288,4.15+Math.sin(e*Math.PI/4)*.288,14.49];t.rod(r(e),r(e+3),.024,G.brass,6)}else t.box(n*3.25,4.106,14.47,.62,.175,.095,G.filament),t.box(n*3.25,3.889,14.47,.175,.61,.094,G.filament);return Be(t,-1.79,`SOUTH`,14.435),Be(t,e?.94:1.14,e?`POLICE`:`AIR AID`,14.435),t}function He(e,t){let n=new K,r=n.glazing=new K,i=t===`fire`?G.berry:t===`police`?G.blue:t===`hospital`?G.bottle:e?G.enamel:G.bottle;function a(e,t,i,a,o,s){(s===G.tint?r:n).quad([e-a/2,t,i],[e+a/2,t,i],[e+a/2,t+o,i],[e-a/2,t+o,i],s,a,o)}n.box(0,-.9,.03,10.35,1.44,.91,G.iron),n.box(0,.28,.34,2.48,.2,1.44,G.stone);for(let r of[-1,1]){let o=r*3.15;n.box(o,3.84,.27,4.08,.748,.55,i),t?Be(n,o,t===`fire`?r<0?`FIRE`:`RESCUE`:r<0?`NORTH`:t===`hospital`?`CLINIC`:t.toUpperCase()):a(o,3.9,.553,3.91,.62,69+(e?0:2)+ +(r>0));for(let e of[3.845,3.91,4.5,4.562])n.box(o,e,.559,4.11,.026,.043,G.gold);for(let e of[-1,1]){n.box(o+e*1.983,3.88,.564,.028,.66,.046,G.gold);for(let t of[3.99,4.43])We(n,o+e*1.911,t,.579,.032,.032,.032,G.gold,6)}n.box(o,4.586,.251,4.18,.071,.78,G.cedar),n.box(o,4.657,.251,4.21,.06,.802,G.snow),n.box(o,.55,.29,3.94,.37,1.23,i),n.box(o,.88,.3,4,.066,1.28,G.gold),a(o,.94,.834,3.72,2.18,G.tint),n.box(o,3.12,.34,3.91,.2,1.14,i);for(let e of[-1,1]){let t=o+e*1.89;n.box(t,.67,.27,.145,2.57,1.21,i),n.box(t,.6,.914,.217,2.62,.13,G.cedar);for(let e of[.79,.91,2.87,3.04])n.box(t,e,.93,.26,.049,.175,G.gold);n.box(t,.96,.99,.038,1.9,.035,G.gold)}for(let e=-1;e<=1;e++){let t=o+e*.945;n.box(t,.93,.857,.042,2.21,.075,i),n.box(t,.93,.902,.014,2.21,.025,G.gold),n.rod([t,3.13,.23],[t,2.77,.23],.014,G.iron),n.cone(t,2.63,.23,.162,.056,.15,G.gold,12),We(n,t,2.62,.23,.092,.085,.092,G.light)}for(let e of[.95,2.42,3.08])n.box(o,e,.865,3.72,.05,.09,i);for(let e=-7;e<=7;e++)n.box(o+.236*e,2.44,.85,.019,.66,.041,G.gold);for(let i=0;i<2;i++){let a=.97+i*.49;n.box(o,a,.31,3.63,.051,.76,G.cedar),n.box(o,a,.7,3.64,.023,.04,G.gold);for(let s=0;s<7;s++){let c=o+(s-3)*.49,l=a+.052,u=s+i+(r>0?2:0);if(t===`hospital`){if(u%3==0)for(let e=0;e<3;e++){let t=l+.082+Math.floor(e/2)*.148,r=e<2?(e-.5)*.176:0;n.rod([c+r,t,.21],[c+r,t,.56],.083,G.canvas,12),n.rod([c+r,t,.559],[c+r,t,.567],.041,G.cedar,12)}else{let e=.16+u%5*.037;n.cone(c,l,.4,.104,.108,e,u%2?G.bottle:G.bronze,12),n.cone(c,l+.045,.4,.111,.111,.092,G.pearl,12),n.cone(c,l+e,.4,.11,.04,.04,G.bottle,12),n.cone(c,l+e+.04,.4,.044,.044,.043,G.brass,12)}}else if(t===`fire`){if(u%2)n.cone(c,l+.026,.38,.204,.211,.026,G.iron,16),n.cone(c,l+.052,.38,.211,.186,.012,G.brass,16),We(n,c,l+.064,.38,.151,.176,.157,G.berry,12),n.box(c,l+.178,.38,.029,.075,.225,G.brass),n.box(c,l+.078,.54,.119,.086,.021,G.brass);else{n.rod([c,l+.187,.18],[c,l+.187,.51],.181,G.canvas,18);for(let e=0;e<4;e++){let t=.51+e*.008;n.rod([c,l+.187,t],[c,l+.187,t+.008],.158-.034*e,e%2?G.canvas:G.leather,18)}n.rod([c,l+.187,.54],[c,l+.187,.596],.049,G.brass,12),n.rod([c,l+.187,.597],[c,l+.187,.599],.029,G.iron,12)}}else if(t===`police`)for(let e=0;e<3;e++){let t=c+(e-1)*.14,r=.21+.035*((u+e)%4);n.box(t,l,.36,.123,r,.344,[G.bottle,G.blue,G.leather][(u+e)%3]),n.box(t,l+r-.086,.534,.087,.047,.01,G.canvas),n.box(t,l+.028,.534,.126,.011,.01,G.brass)}else if(e){let e=1+(u*7+s*s+i)%3;if((u+i)%4==0){n.cone(c,l,.4,.227,.222,.024,G.gold,18);for(let e=0;e<3;e++){let t=.128-e*.059,r=7-e*3;for(let i=0;i<r;i++){let a=i*we/r;We(n,c+t*W(a),l+.081+e*.093,.4+t*U(a),.064,.055,.064,e===1?G.pastry:G.cedar,8)}}continue}n.cone(c,l,.4,.229,.225,.026,G.plaster,16);for(let t=0;t<e;t++){let e=.19-t*.043,r=l+.026+t*.096;n.cone(c,r,.4,e,e,.078,u%2?G.cedar:G.pastry,16),n.cone(c,r+.078,.4,e+.005,e,.018,G.plaster,16)}for(let t=-1;t<=1;t++)We(n,c+.063*t,l+.047+e*.096,.4,.033,.034,.032,G.enamel,6)}else{let e=.17+u%4*.062;n.box(c,l,.4,.35,e,.34,[G.enamel,G.bottle,G.blue][u%3]),n.box(c,l,.4,.049,e+.005,.347,G.gold),n.box(c,l+e*.65,.4,.36,.033,.35,G.gold);for(let t of[-1,1])We(n,c+t*.05,l+e+.031,.4,.061,.034,.037,G.gold,6)}}}for(let e=-6;e<=6;e++){let t=o+e*.305,r=e%2?i:G.canvas;n.quad([t-.153,3.89,-.28],[t+.153,3.89,-.28],[t+.153,3.21,1.46],[t-.153,3.21,1.46],r,.305,1.87);for(let e=0;e<6;e++){let i=e=>[t+(e-3)*.051,3.066-.102*U(Ce*e/6),1.46],a=i(e),o=i(e+1);n.quad(a,o,[o[0],3.22,1.46],[a[0],3.22,1.46],r)}n.rod([t,3.16,1.36],[t,2.96,1.36],.012,G.iron),We(n,t,2.947,1.36,.036,.05,.036,G.light,7)}n.box(o,3.18,1.37,4,.042,.086,G.gold),n.box(r*.94,.38,.12,.19,3.05,.66,G.cedar),n.box(r*.94,.42,.457,.037,2.97,.04,G.gold)}n.box(0,3.24,.12,2.34,.15,.93,G.gold),n.box(0,3.88,.02,10.39,.27,.75,G.cedar),n.box(0,4.15,.02,10.48,.094,.87,G.snow);for(let e=0;e<42;e++){let t=we*e/42,r=.571*W(t),i=3.65+.571*U(t);n.cone(r,i-.12,.594,.149,.131,.26,G.fir,7);let a=(n,a)=>[r+.19*n*U(t)+a*.26*W(t+.63),i-.19*n*W(t)+a*.26*U(t+.63),.714+.063*U(e*4)+.054*a];n.quad(a(-1,1),a(1,1),a(1,-1),a(-1,-1),60),e%2==0&&We(n,r,i,.793,.065,.065,.065,e%4?G.gold:G.enamel,7)}return t?(n.rod([0,3.65,.71],[0,3.65,.81],.44,G.brass,32),n.rod([0,3.65,.81],[0,3.65,.825],.403,i,32),t===`hospital`?(n.box(0,3.355,.84,.183,.59,.044,G.light),n.box(0,3.558,.84,.59,.183,.044,G.light)):t===`fire`?(n.rod([0,3.84,.944],[0,4.056,.944],.021,G.brass,10),n.rod([0,4.014,.77],[0,4.014,.977],.027,G.brass,10),n.cone(0,3.516,.944,.214,.147,.102,G.gold,20),n.cone(0,3.618,.944,.147,.124,.171,G.brass,20),We(n,0,3.78,.944,.125,.103,.125,G.gold),n.cone(0,3.489,.944,.226,.226,.034,G.light,20),n.ornament(0,3.459,.944,.058,G.brass,10)):n.star(3.65,.328,0,.847)):n.star(3.66,.39,0,.77),n}function Ue(e=!0,t=!1){let n=new K,r=58279,i=()=>(r=Math.imul(r,1664525)+0x3c6ef35f>>>0)/4294967296;n.cone(0,-1,0,.344,.066,10.3,64,e?9:5);let a=e?13:8;for(let r=0;r<a;r++){let o=r/a,s=r*2.4,c=[0,1.86+o*5.89,0],l=(1.48+1.27*U(Ce*(o+.12)))*(1-.3*o),u=(e,t,n)=>[l*(e*W(s)-t*U(s)),n,l*(e*U(s)+t*W(s))],d=u(.69,.17,3.48+5.1*o);n.rod(c,d,.129-.068*o,64,e?5:3);for(let r=0;r<(e?3:1);r++){let a=s+(e?r-1:0)*1.11,c=u(.91+.37*i(),(e?r-1:0)*.55,4.1+5.17*o+.72*i());n.rod(d,c,.063-.019*o,64,e?4:3);let l=e&&t?7:4;for(let r=0;r<l;r++){let o=a+2.4*r,s=.27+1.05*i(),l=(e?t?1.57:2.22:3.95)*(.76+.45*i()),u=l*.51,d=(e,t)=>{let n=t*l*W(s);return[c[0]+n*W(o)-u*e*U(o),c[1]+t*l*U(s)-.12*u*Math.abs(e),c[2]+n*U(o)+u*e*W(o)]};n.quad(d(-1,1),d(1,1),d(1,0),d(-1,0),63)}if(t&&i()<.6){let[e,t,r]=c;n.ornament(e,t-.164,r,.109,G.citrus)}}}return n}function We(e,t,n,r,i,a,o,s,c=10){let l=(e,s)=>{let l=Ce*(s/6-.5),u=we*e/c;return[t+i*W(u)*W(l),n+a*U(l),r+o*U(u)*W(l)]};for(let t=0;t<c;t++)for(let n=0;n<6;n++)n>0&&e.tri(l(t,n),l(t+1,n),l(t+1,n+1),s),n<5&&e.tri(l(t,n),l(t+1,n+1),l(t,n+1),s)}function Ge(e){let{height:t,stern:n,offset:r,reach:i}=be;for(let a of[-1,1]){let o=a*r,s=[[1.72,.15,G.graphite],[1.18,.32,G.lacquer],[.63,.34,G.lacquer],[.57,.35,G.gold],[.49,.35,G.graphite],[.45,.35,G.flux],[.23,.31,G.graphite],[.08,.345,G.iron],[0,.34,G.graphite],[0,.291,G.gold],[.04,.28,G.graphite],[.055,.237,G.flux],[.17,.208,G.iron],[.18,.001,G.core]],c=(e,r)=>{let[i,a]=s[e];return[o+W(r)*a,t+U(r)*a,n+i]};for(let t=1;t<s.length;t++)for(let n=0;n<24;n++){let r=n*we/24,i=(n+1)*we/24;e.quad(c(t-1,r),c(t-1,i),c(t,i),c(t,r),s[t][2]),t===7&&n%2==0&&e.rod(c(6,r),c(8,r),.022,G.iron,6)}e.glazing.box(o,t-be.radius,n-i/2,be.radius*2,be.radius*2,i,G.jet)}for(let t of[-1.17,-.11,.95])e.cone(0,.212,t,.461,.526,.15,G.graphite,24),e.cone(0,.191,t,.403,.412,.023,G.gold,24),e.cone(0,.174,t,.376,.377,.019,G.flux,24),e.cone(0,.15,t,.288,.299,.03,G.iron,24),e.cone(0,.143,t,.198,.207,.013,G.core,24)}var Ke=[[[.34,.56,-2.17,1.51,G.graphite],[.54,.93,-2.45,2.14,G.graphite],[.58,.97,-2.48,2.24,G.flux],[.69,1.04,-2.51,2.4,G.graphite],[1.01,1.15,-2.47,2.76,G.lacquer],[1.065,1.16,-2.46,2.77,G.gold],[1.31,1.15,-2.45,2.66,G.lacquer],[1.43,1.1,-2.41,2.48,G.graphite],[1.98,1.03,-2.28,1.82,G.tint],[2.52,.87,-1.99,1.12,G.tint],[2.82,.63,-1.59,.54,G.tint],[2.97,.42,-1.17,.09,G.graphite]],.67];function qe(e=!1,t=!1,n=!1,r=!1){let i=new K;Ie(i,...Ke),Le(i,1.12,2.98,.04),Ge(i),i.box(0,1.34,1.23,1.44,.23,.56,G.graphite),i.box(0,1.553,1.09,.82,.036,.24,G.iron);for(let e=-3;e<=3;e++)i.box(e*.092,1.591,1.09,.065,.012,.074,e%2?G.flux:G.lamp);for(let e of[-1,1]){let t=[[e*.88,1.42,1.775],[e*.82,1.98,1.217],[e*.697,2.52,.66],[e*.5,2.822,.218]];for(let e=1;e<t.length;e++)i.rod(t[e-1],t[e],.029,G.graphite,8);let n=[[e*.16,1.158,2.772],[e*.39,1.181,2.711],[e*.71,1.21,2.559],[e*.923,1.234,2.283]];for(let e=1;e<n.length;e++)i.rod(n[e-1],n[e],.032,G.flux,8);i.rod([e*1.09,1.43,-.55],[e*.61,2.81,-1.33],.072,G.graphite,8),i.rod([e*1.092,1.43,-.66],[e*.601,2.8,-1.44],.021,G.gold,8);let r=[e*1.03,.86,-.42],a=[e*1.29,.77,-2.77],o=[e*1.51,1.69,-3.11],s=[e*1.116,1.22,-1.67];i.quad(r,a,o,s,G.lacquer),i.rod(o,s,.038,G.flux),i.rod(s,r,.035,G.gold),i.rod(a,o,.075,G.graphite);for(let t=0;t<4;t++){let n=-1.87-t*.139;i.rod([e*1.178,.941,n],[e*1.268,1.23,n-.21],.028,G.pearl)}}if(n){for(let e of[-.54,-1.43]){i.box(0,1.07,e,1.52,.18,.59,G.leather),i.box(0,1.15,e-.257,1.48,.57,.12,G.leather),i.box(0,1.72,e-.257,1.48,.045,.125,G.brass);for(let t of[-1,1])i.rod([.74*t,1.32,e-.23],[.74*t,1.32,e+.25],.033,G.brass)}for(let e of[-1,1]){i.box(e*1.152,1.125,0,.045,.14,2.76,G.flux);for(let t=0;t<4;t++)i.box(e*1.18,.832,t*.226-.45,.034,.18,.12,G.gold)}return i.box(0,1.14,.39,.67,.13,.63,G.leather),i.box(0,1.23,.093,.68,.65,.103,G.leather),i}if(r){i.box(0,1.09,-1.83,2.13,1.21,2.32,G.pearl),i.box(0,2.29,-1.83,2.02,.17,2.25,G.bottle),i.box(0,2.45,-1.83,1.81,.065,2.14,G.brass);for(let e of[-1,1])i.box(e*1.076,1.23,-1.85,.04,.96,2.14,G.bottle),i.box(e*1.113,1.57,-1.86,.052,.222,.785,G.filament),i.box(e*1.112,1.3,-1.86,.052,.774,.222,G.filament),i.box(e*1.114,2.12,-1.85,.053,.041,2.14,G.brass),i.box(e*.5,1.14,-3.008,.94,1.11,.045,G.bottle),i.box(e*.5,1.77,-3.044,.75,.35,.055,G.tint),i.box(e*.19,1.48,-3.082,.25,.064,.085,G.brass),i.box(e*.76,2.48,-1.04,.21,.084,.32,G.graphite),i.box(e*.76,2.564,-1.04,.186,.103,.29,e===1?G.pearl:G.blue),i.box(e*1.125,.87,.61,.063,.27,1.96,G.pearl),i.box(e*1.16,.93,.61,.042,.082,1.94,G.bottle)}else if(t){i.box(0,1.17,-1.31,1.41,.32,1.01,G.graphite),i.box(0,1.49,-1.31,1.43,.06,1.03,G.brass);for(let e of[-1,1])i.box(.559*e,1.55,-1.31,.302,.29,.98,G.lacquer),i.box(.559*e,1.84,-1.31,.315,.022,1,G.brass),i.box(.559*e,1.64,-1.807,.146,.043,.025,G.flux),i.box(.329*e,1.55,-1.31,.045,.093,.51,G.iron),i.rod([.685*e,1.852,-1.74],[.685*e,1.852,-.88],.02,G.flux,7);for(let e of[-1.505,-1.115])i.box(0,1.55,e,.67,.07,.056,G.brass)}else if(e)i.box(0,1.09,-1.31,1.12,.21,.83,G.leather),i.box(0,1.19,-1.73,1.06,.79,.16,G.leather),i.box(0,1.86,-1.73,1.11,.061,.186,G.brass);else for(let e=0;e<3;e++){let t=(e-1)*.458,n=e===1?2.26:1.91+.12*U(e*9);i.box(t,1,-1.317,.44,n-1,.73,e===1?G.green:G.berry),i.box(t,n-.13,-1.317,.452,.13,.752,e===1?G.green:G.berry),i.box(t,1,-1.317,.071,n-.989,.765,G.gold),i.box(t,1,-1.317,.463,n-.983,.092,G.gold);for(let e of[-1,1])i.rod([t,n,-1.317],[t+e*.18,n+.108,-1.317],.026,G.gold),i.rod([t+e*.18,n+.108,-1.317],[t+e*.19,n+.022,-1.317],.032,G.gold)}return i.box(0,1.08,-.24,1.45,.22,.87,G.leather),i.box(0,1.15,-.58,1.32,.65,.17,G.leather),i}var Je=[[[.265,.62,-1.68,1.68,G.graphite],[.42,.827,-1.97,2.025,G.graphite],[.48,.85,-2,2.07,G.flux],[.69,.91,-2.05,2.12,G.lacquer],[.86,.936,-2.06,2.09,G.graphite],[.94,.938,-2.06,2.055,G.gold],[1.124,.92,-2,1.88,G.lacquer],[1.208,.904,-1.95,1.76,G.graphite],[1.78,.842,-1.71,1.257,G.tint],[1.997,.732,-1.58,.931,G.tint],[2.045,.694,-1.55,.869,G.graphite],[2.125,.578,-1.461,.68,G.pearl]],.56];function Ye(e=!0){let t=new K;Ie(t,...Je),Le(t,.84,2.21,.04),t.box(0,1.06,1.12,1.36,.24,.39,G.graphite);for(let n of[-1,1])if(t.rod([n*.31,.786,2.126],[n*.64,.825,2.014],.039,G.light,8),t.rod([n*.64,.825,2.014],[n*.814,.875,1.795],.035,G.flux,8),t.rod([n*.914,1.16,-.34],[n*.686,2.037,-.79],.074,G.graphite,8),t.rod([n*.918,1.17,-.44],[n*.69,2.04,-.89],.026,G.gold,8),t.rod([n*.23,.78,-2.075],[n*.69,.81,-1.92],.046,G.berry,8),e)for(let e=0;e<2;e++){let r=-.574-e*.538,i=.559+.139*U(e+n);t.box(n*.321,1.05,r,.52,i,.51,e===0?G.green:G.berry),t.box(n*.321,1.05,r,.051,i+.014,.526,G.gold)}return t}var{sin:Xe,cos:Ze,PI:Qe}=Math,$e=Qe*2;function q(e,t,n,r=0){return[Xe(e)*t+Ze(e)*r,n,Ze(e)*t-Xe(e)*r]}function et(e,t,n,r,i,a=72){for(let o=0;o<a;o++)e.rod(q($e*o/a,n,t),q($e*(o+1)/a,n,t),r,i,5)}function tt(e,t,n,r,i){let a=t.vertices;for(let t=0;t<a.length;t+=6){let[o,s,c]=q(i,a[t+2]*r,a[t+1]*r,a[t]*r),l=a[t+3];e.vertices.push(o+n[0],s+n[1],c+n[2],l===G.spray?G.indoorSpray:l>=60&&l<=63?l+34:l,a[t+4]+(l>=98&&l<=100?i:0),a[t+5])}}function nt(e,t){let n=Ue(!0,!0),r=Ue(!1),i=Me(!0,!0);e.cone(0,2,0,9.4,9.4,.7,G.basalt,48),et(e,2.71,9.24,.121,G.brass,48),e.cone(0,2.71,0,9.02,9.02,.13,G.iron,48),tt(e,i,[0,3.64,0],2.41,0);for(let t of[2.3,4.1,6.85])et(e,48.74,t,.13,G.brass,36),et(e,48.58,t,.069,G.filament,36);for(let e=0;e<18;e++){let n=$e*e/18,r=42.9+1.8*Ze(3*n);t.rod(q(n,4.1,48.69),q(n,4.1,r),.037,G.brass,4);let[i,,a]=q(n,4.1,0);t.cone(i,r-.41,a,.054,.22,.41,G.filament,6),t.cone(i,r,a,.23,.11,.31,G.brass,6)}for(let e=0;e<9;e++){let n=t=>q(t*$e/36+e*.81,8.18-.77*e,8.8+e*2.51+.54*Ze(t*Qe/3));for(let e=0;e<36;e++){let[r,i,a]=n(e);t.rod(n(e),n(e+1),.027,G.bronze,3),t.ornament(r,i-.055,a,e%6?.074:.157,e%6?G.bulb:G.bauble,6)}}for(let i=0;i<8;i++){let a=(i+.5)*$e/8,[o,,s]=q(a,24,0),[c,,l]=q(a,15.63,0);e.cone(c,2,l,.57,.42,.62,G.basalt,8),e.cone(c,2.62,l,.178,.105,2.91,G.bronze,8),e.cone(c,5.48,l,.215,.412,.26,G.brass,8),e.cone(c,5.74,l,.34,.42,.84,G.filament,8),e.cone(c,6.58,l,.53,.044,.47,G.bronze,8);for(let e=0;e<6;e++){let n=e*$e/6;t.rod([c+.35*Ze(n),5.74,l+.35*Xe(n)],[c+.43*Ze(n),6.58,l+.43*Xe(n)],.043,G.bronze)}for(let e of[-1,1]){let n=a+e*.248;for(let e=0;e<6;e++){let r=15.47+.096*e;t.rod(q(n,r,2.51,-1.47),q(n,r,2.51,1.47),.059,G.cedar,4),e>0&&t.rod(q(n,16+e*.027,2.52+e*.108,-1.47),q(n,16+e*.027,2.52+e*.108,1.47),.059,G.cedar,4)}for(let e of[-1.15,1.15])t.rod(q(n,15.78,2,e),q(n,15.78,2.47,e),.08,G.bronze),t.rod(q(n,15.42,2.43,e),q(n,16.01,2.43,e),.072,G.bronze),t.rod(q(n,16.02,2.43,e),q(n,16.18,3.11,e),.048,G.brass)}e.cone(o,2,s,7.42,7.64,1.05,G.basalt,24),e.cone(o,3.05,s,7.75,7.75,.18,G.bronze,24),e.cone(o,3.23,s,7.59,7.59,.16,G.fir,24),tt(e,n,[o,3.41,s],1.15+.19*Xe(i*4.61),a);for(let e=0;e<5;e++){let[n,,a]=q(2.4*e+i,4.7,0);tt(t,r,[o+n,3.41,s+a],.34+.14*Xe(e+i),e)}for(let e=0;e<16;e++){let n=e*$e/16,[r,,i]=q(n,7.8,0),[a,,c]=q(n+$e/16,7.8,0);t.rod([o+r,2.76,s+i],[o+a,2.76,s+c],.07,G.filament)}}}function rt(e){e.cone(0,2,0,18,7,38,G.basalt,32);for(let t=0;t<5;t++)e.cone(0,7+7*t,0,17-t*2,16.7-t*2,.54,G.bronze,32);e.cone(0,40,0,7,12,8,G.iron,32),e.cone(0,48,0,12,12,3.8,G.bronze,48);for(let t of[48.26,50.9,51.65])et(e,t,12,.172,G.filament,48)}function it(e){let t=new K,n=new K;for(let e of[-1,1])t.box(0,51.8,e*7.9,7.35,11.7,3.7,G.bronze),t.rod([0,63,e*5.7],[0,63,e*10.35],3.7,G.iron,24),t.rod([0,63,e*10.35],[0,63,e*10.67],2.75,G.brass,24),t.rod([0,63,e*10.67],[0,63,e*10.94],2.04,G.bottle,24);let r=.61,i=(e,t,n)=>[e*Xe(r)+Ze(r)*t*Ze(n),63+e*Ze(r)-Xe(r)*t*Ze(n),t*Xe(n)];function a(e,n,r,a,o){for(let s=0;s<32;s++){let c=s*$e/32,l=c+$e/32;t.quad(i(e,r,c),i(e,r,l),i(n,a,l),i(n,a,c),o)}}a(-11,-9,.01,5.26,G.iron),a(-9,19,5.26,5.65,G.bottle),a(19,24,5.65,7.55,G.bronze),a(24,30,7.55,7.55,G.iron),a(30,30,7.55,6.63,G.brass),a(30,28,6.63,6.63,G.iron),a(28,27.65,6.63,0,G.quartz);for(let e of[-8,-5,3,8,17,18,25,29])a(e,e+.44,e>20?7.61:5.76,e>20?7.61:5.76,e===25?G.filament:G.brass);for(let e=0;e<16;e++){let t=e*$e/16;n.rod(i(-6,5.49,t),i(17,5.75,t),.115,G.bronze)}let o=(e,t)=>[0,52+t*Xe(e*Qe/64),t*Ze(e*Qe/64)];for(let e=0;e<64;e++)t.rod(o(e,26),o(e+1,26),.54,G.bronze,7),t.rod(o(e,25.45),o(e+1,25.45),.078,G.filament,4),n.rod(o(e,26),o(e,e%4?26.84:27.68),.085,G.brass);for(let e of[-1,1])t.rod([0,48,e*10],[0,52,e*26],1.43,G.bronze,8);let s=51.8*(e-1);for(let e of[t,n])for(let t=1;t<e.vertices.length;t+=6)e.vertices[t]+=s;return{frame:t,trim:n}}var at=[530,1090,1800];function ot(e=!1){let t=new K,n=new K,r=new K,i=new K,a=n.glazing=new K;t.cone(0,-15,0,44.5,44.5,16.72,G.basalt,72),t.cone(0,1.72,0,44.59,44.59,.28,G.marquetry,72),et(t,1.72,44.56,.094,G.brass);let o=e=>$e*(e-.5)/24,s=(e,t,n=0)=>{let r=1.402*t/16;return q(o(e),(43+n)*Ze(r),14+(36+n)*Xe(r))};for(let e=0;e<24;e++){let c=o(e),l=o(e+.5),u=e%6==0,d=q(c,43,2),f=q(c,43,14);t.rod(d,f,.48,G.bronze,8),r.rod(q(c,43.48,2),q(c,43.48,14),.084,G.brass,6),t.cone(...d,.88,.73,1.64,G.basalt,8),t.cone(...q(c,43,12.77),.57,1.07,1.26,G.bronze,8);for(let o=0;o<16;o++){t.rod(s(e,o),s(e,o+1),.225,G.bronze,6),r.rod(s(e,o,.23),s(e,o+1,.23),.06,G.brass,5),e%3==0&&n.rod(s(e,o,-.38),s(e,o+1,-.38),.055,G.filament,4),e%2==0&&(r.rod(s(e,o,-1.15),s(e,o+1,-1.15),.117,G.bronze),r.rod(s(e,o,o%2?-1.15:0),s(e,o+1,o%2?0:-1.15),.078,G.brass));for(let t=0;t<3;t++){let r=e+t/3,i=r+1/3;a.quad(s(r,o),s(i,o),s(i,o+1),s(r,o+1),G.greenhouse),t>0&&n.rod(s(r,o,-.11),s(r,o+1,-.11),.058,G.iron,4),n.rod(s(r,o,-.2),s(i,o,-.2),o%4?.06:.141,G.bronze,4)}o%2==0&&i.quad(s(e,o),s(e+1,o),s(e+1,o+2),s(e,o+2),G.farGlass,11,6.8)}i.quad(d,q(o(e+1),43,2),s(e+1,0),f,G.farGlass,11,12);for(let t=0;t<4;t++){let r=2+3*t;for(let i=0;i<4;i++){let s=(t,n,i=43)=>q(o(e+t/4),i,r+n);(!u||t>=2||i===0||i===3)&&a.quad(s(i,0),s(i+1,0),s(i+1,3),s(i,3),G.greenhouse),i>0&&!(u&&i===2&&t<2)&&n.rod(s(i,0,42.86),s(i,3,42.86),.082,G.iron,5),t&&(!u||t!==1||i!==1&&i!==2)&&n.rod(s(i,0,42.86),s(i+1,0,42.86),.091,G.bronze,5)}}let p=e=>q(l,43.21,8.09+5.41*Xe(e*Qe/16),5.48*Ze(e*Qe/16));for(let e=0;e<16;e++)n.rod(p(e),p(e+1),.167,G.bronze,6),e%2==0&&r.rod(q(l,43.19,8.09),p(e),.064,G.brass,4);let m=q(l,42,8.14);if(r.rod(m,q(l,43.69,8.14),.67,G.brass,12),r.rod(q(l,43.69,8.14),q(l,43.76,8.14),.52,G.filament,12),u){for(let e of[-1,1]){let r=(t,n)=>q(l,n,t,e*2.86);t.rod(r(2,43),r(8,43),.226,G.brass,8),t.rod(r(2,44.13),r(6.33,44.13),.187,G.bronze,8),n.rod(r(4.96,44.13),r(6.18,43),.091,G.brass,6),n.rod(r(3.68,44.42),r(4.69,44.42),.161,G.filament,8)}let e=(e,t)=>q(l,t,6.33,e*3.45);t.quad(e(-1,42),e(1,42),e(1,44.67),e(-1,44.67),G.bottle),t.rod(e(-1,44.67),e(1,44.67),.136,G.brass,6),r.rod(q(l,44.68,6.19,-3.4),q(l,44.68,6.19,3.4),.058,G.filament,5)}}for(let e of[13.68,14.41])et(t,e,43,.26,G.bronze);return et(t,14.06,43,.081,G.filament),t.cone(0,49.35,0,7.82,7.8,1.15,G.bronze,48),et(t,49.54,7.79,.112,G.filament,48),e?rt(t):(t.cone(0,50.5,0,5.8,5.8,3.78,G.pane,24),t.cone(0,54.28,0,6.7,.56,5.78,G.bottle,24),t.cone(0,60.06,0,.41,.02,4.16,G.brass),nt(n,r)),{frame:t,inside:n,detail:r,distant:i}}var st=` struct GaitPose { pivot:vec3f, offset:vec3f, pitch:f32, yaw:f32, bend:f32 } fn gaitRotate(v:vec2f,a:f32)->vec2f{ return mat2x2f(cos(a),sin(a),-sin(a),cos(a))*v; } fn walkingPose(joint:u32,heading:f32,walk:vec2f,person:vec4f)->GaitPose{ let action=select(0u,u32(person.y),person.y>=6.); let frame=select(0.,floor(walk.x/8.),action!=0u); let amount=frame/255.; let phase=walk.x-frame*8.; let stride=walk.y; let id=select(person.y,4.+fract(person.y),action!=0u); let clock=person.z; let cycle=phase+select(0.,pi,joint%2u==1u); let district=id>=4.; let direction=select(-1.,1.,district||cos(heading)>0.); let grade=select(.088*direction,0.,district); let sway=.014*cos(phase)*stride; let bob=mix(.048,.032*sin(phase)*sin(phase),stride); var pivot=vec3f(0.); var offset=vec3f(sway,bob-.053,0.); var pitch=0.; var yaw=0.; var bend=0.; if(joint>=1u&&joint<=6u){ let reach=.145*asin(.985*cos(cycle))*stride; let lift=.052*max(0.,-sin(cycle)*direction)*stride; let drop=.561+bob-lift-grade*reach; let bend=acos(clamp(length(vec2f(drop,reach))/.614,0.,1.)); let hip=-atan2(reach,drop)-bend; let shin=hip+2.*bend; pivot.y=.672; pitch=hip; var start=vec2f(.672,0.); if(joint>2u){start+=gaitRotate(vec2f(-.307,0.),hip);pivot.y-=.307;pitch=shin;} if(joint>4u){start+=gaitRotate(vec2f(-.307,0.),shin);pivot.y-=.307;pitch=-grade;} offset=vec3f(0.,start+vec2f(bob-.053,0.)); }else{ let cadence=fract(id*47.); let breath=sin(clock*(1.21+.51*cadence)+id*91.); let twist=(.051+.045*cadence)*cos(phase)*stride; let lean=.021+.037*fract(id*23.); if(joint==0u){ pivot.y=.721; pitch=lean*stride+.009*breath; yaw=twist; offset.y+=.004*breath; } if(joint==7u||joint==8u){ let side=select(-1.,1.,joint==8u); pitch=(.265+.116*cadence)*cos(cycle+.087)*stride-.057*fract(id*27.)+.022*breath; offset.z+=side*.207*twist+.323*lean*stride; offset.y+=.005*breath; pivot.y=1.044; } if(joint==9u){ pivot.y=1.151; let cycleTime=fract(clock/(5.6+2.1*cadence)+id*2.17); let glance=smoothstep(.041,.115,cycleTime)*(1.-smoothstep(.218,.32,cycleTime)); let other=smoothstep(.54,.61,cycleTime)*(1.-smoothstep(.68,.783,cycleTime)); let side=select(-1.,1.,fract(id*13.)>.5); yaw=side*(.48*glance-.32*other)+.047*breath+.029*twist; pitch=.029+.042*sin(id*14.+clock*1.69)+.037*cos(phase*2.)*stride-.085*glance; offset.z+=.43*lean*stride; offset.y+=.004*breath; } offset+=pivot; } if(action==14u){ let sit=smoothstep(0.,.66,amount); let stand=smoothstep(.58,1.,amount); let hip=vec2f(mix(.894,.672,stand),0.); let lean=mix(-1.50,.16,sit)*(1.-stand); if(joint>=1u&&joint<=6u){ let thigh=-1.38*(1.-stand); let knee=-1.58*(1.-sit); var start=hip; pitch=thigh; if(joint>2u){start+=gaitRotate(vec2f(-.307,0.),thigh);pitch=knee;} if(joint>4u){start+=gaitRotate(vec2f(-.307,0.),knee);pitch=knee;} offset=vec3f(0.,start); }else{ offset=vec3f(0.,hip+gaitRotate(pivot.yz-vec2f(.672,0.),lean)); pitch=lean; if(joint==7u||joint==8u){pitch-=1.9*sin(pi*amount);} let breath=sin(clock*(1.21+.51*fract(id*47.))+id*91.); offset.y+=.006*breath*(1.-sit); if(joint==9u){ pitch+=.18*(1.-stand)+.012*breath*(1.-sit); yaw=.12*sin(17.*id+clock*.17)*(1.-sit); } } } let standingBook=action==26u&&phase>=7.5; let conducting=action==27u&&phase>=7.5; if(action==15u||action==58u||action==18u||(!standingBook&&!conducting&&action>=26u&&action<=30u)){ let thigh=-1.43*amount; let hip=vec2f(.672-.133*amount,0.); if(joint>=1u&&joint<=6u){ var start=hip; pitch=thigh; if(joint>2u){start+=gaitRotate(vec2f(-.307,0.),thigh);pitch=-.18*amount;} if(joint>4u){start+=gaitRotate(vec2f(-.307,0.),pitch);pitch=0.;} offset=vec3f(0.,start); }else{ let lean=(select(-.12,.035,action==18u)+.026*sin(clock*1.5+id))*amount; offset=vec3f(0.,hip+gaitRotate(pivot.yz-vec2f(.672,0.),lean)); pitch=lean; if(joint==7u||joint==8u){pitch=-.67*amount;} if(joint==9u){pitch=.12*amount;} } } if(action==26u){ if(joint==7u||joint==8u){ pitch=-1.166*amount; yaw=select(-.065,.065,joint==8u)*amount; offset=vec3f(0.,1.039-select(.133,0.,standingBook)*amount,.001); } if(joint==9u){ let line=fract(clock*.38+id); pitch=(.56+.075*fract(clock*.047+id))*amount; yaw=.146*(line-smoothstep(.86,1.,line)-.43)*amount; } } if(conducting){ let beat=(phase-7.5)*4.*pi; if(joint==7u||joint==8u){ let side=select(-1.,1.,joint==8u); pivot=vec3f(.207*side,1.044,0.); offset=pivot; pitch=(-.56-.16*side*cos(beat))*amount; yaw=side*.29*amount; bend=(-1.03-.32*sin(beat*side))*amount; } if(joint==9u){pitch=.125+.096*cos(beat);yaw=.21*sin(.31*beat);} if(joint==0u){yaw=.065*cos(beat);} } else if(action==27u){ let beat=clock*(4.6+2.*fract(id*21.)); if(joint==7u||joint==8u){pitch=(-.69+.158*cos(beat+select(0.,pi,joint==7u)))*amount;} if(joint==9u){pitch+=.115*cos(beat)*amount;yaw=.16*sin(beat*.25)*amount;} } if(standingBook&&joint==9u){ let check=pow(.5+.5*sin(clock*.74+id*36.),5.); pitch-=.23*check*amount; yaw*=1.-check; } if(phase>=6.5 && phase<7.5 && (action==15u||action==26u||action==27u)){ let cue=u32(round((phase-6.5)*4096.)); let turn=(f32(cue>>6u)-31.)*.72/31.; let lift=f32(cue&63u)/63.; if(joint==9u){ if(action==15u){pitch=(.038+.138*lift)*amount;yaw=turn*amount;} else{pitch=mix(pitch,.048*amount,lift);yaw=yaw*(1.-lift)+turn*amount;} } if(action==15u&&(joint==7u||joint==8u)){pitch-=.085*lift*amount;} } if(action==28u){ let lift=smoothstep(.14,.91,.5+.5*cos(clock*.74+id*91.))*amount; if(joint==7u||joint==8u){pitch-=2.26*lift;yaw=select(.39,-.39,joint==7u)*lift;} if(joint==9u){pitch-=.42*lift;} } if(action==30u){ let drift=cos(clock*1.33+id*15.); if(joint==9u){pitch=(.51+.055*drift)*amount;yaw=.18*sin(31.*id)*amount;} if(joint==7u||joint==8u){pitch=(-.47+.021*drift)*amount;} } if(action==29u&&joint==9u){pitch-=.24*amount;yaw=.47*sin(clock*.43+id)*amount;} if(action==19u){ if(joint==7u){pitch=mix(pitch-.34,-2.62,amount);yaw=(.19+.21*sin(clock*9.))*amount;} if(joint==8u){pitch-=.29;yaw=-.12;} if(joint==0u){yaw+=.28*amount;} if(joint==9u){yaw+=1.04*amount;pitch+=.12-.32*amount;} } if(action==17u){ if(joint==7u){pitch=-1.12-.87*amount;offset.z+=.026;} if(joint==8u){pitch=-1.48;yaw=.18;} if(joint==0u){pitch=.089;} if(joint==9u){pitch=.37-.24*amount;yaw=-.16;} } if(action>=37u&&action<=39u){ let cycleTime=fract(clock/(6.7+3.2*fract(id*19.))+id*4.13); let inspect=smoothstep(.19,.32,cycleTime)*(1.-smoothstep(.64,.83,cycleTime)); let scan=smoothstep(.25,.42,cycleTime)-smoothstep(.49,.69,cycleTime); let high=action==39u; let lean=select(.038+.086*inspect,-.049*inspect,high)*amount; if(joint==0u){pitch+=lean;} if(joint==7u||joint==8u){ offset.z+=.323*lean; pitch-=amount*(.12+.07*inspect); if(joint==8u){ bend=-.83*inspect*amount; yaw=.15*inspect*amount; } } if(joint==9u){ yaw=mix(yaw,(scan-.42)*.51+.041*sin(clock*1.9),amount); pitch=mix(pitch,select(select(.045,.24,action==38u),-.34,high)+.081*inspect+.04*cos(clock*1.52),amount); offset.z+=.43*lean; } } if(action==31u){ if(joint==7u){ pivot=vec3f(-.207,1.044,0.); offset=pivot; pitch=-1.011-.167*amount; yaw=-.163-.427*amount; bend=-.486-.844*amount; } if(joint==8u){pitch=-.46-.13*amount;yaw=.12;} if(joint==9u){pitch=.19-.24*amount;yaw=.12*(1.-amount);} } if(action==16u&&phase>=7.5){ let packed=floor((phase-7.5)*8192.+.5); let depth=.4+.75*floor(packed/256.)/15.; let top=.7+.65*floor((packed%256.)/16.)/15.; let lateral=.12+.47*(packed%16.)/15.; let reach=smoothstep(0.,.16,min(amount,1.-amount)); let stroke=.081*sin(amount*6.*pi); let lean=clamp(depth-.42+stroke,0.,.55)*reach; let angle=.75*lean; let shift=.49*lean; if(joint==0u){pitch=angle;offset.z+=shift;} if(joint>=7u){ let side=select(-1.,1.,joint==8u); if(joint!=9u){pivot.x=.15*side;} offset=vec3f(pivot.x,vec2f(.721,shift)+gaitRotate(pivot.yz-vec2f(.721,0.),angle)); if(joint==9u){pitch=.32+.26*lean;} if(joint==7u){ let delta=vec2f(top+.035-clamp(offset.y,.94,1.1),depth+stroke-offset.z); let across=lateral-.22; let span=vec2f(-delta.x,length(vec2f(across,delta.y))); let flex=acos(clamp(length(span)/.455,.42,1.)); pitch=mix(-.62,clamp(-atan2(span.y,span.x)+flex,-1.76,-.16),reach); bend=-2.*flex*reach; yaw=clamp(atan2(across,max(.08,delta.y)),-.52,.65)*reach; } if(joint==8u){pitch=-.43-.44*reach;yaw=.09*reach;} } } else if(action==16u&&phase>=6.5){ let packed=floor((phase-6.5)*4096.+.5); let gap=.5+.42*floor(packed/64.)/63.; let top=.8+.42*(packed%64.)/63.; let handoff=smoothstep(.35,.79,amount); let reach=handoff*(1.-smoothstep(.82,1.,amount)); let lean=(gap-.43)*reach; let fold=sin(36.*amount)*(1.-smoothstep(.27,.39,amount)); let lift=.078*sin(handoff*3.14159); if(joint==0u){pitch=.68*lean;offset.z+=lean*.5;} if(joint==9u){pitch=.32+.25*lean;offset.z+=lean;offset.y-=lean*.22;} if(joint==7u||joint==8u){ let side=select(-1.,1.,joint==8u); pitch=-1.59-2.1*((top-1.04)*reach+lift)+.05*side*fold; yaw=side*(.32+.068*fold); offset=vec3f(0.,1.044,.017+lean); } } else if(action==16u){ if(joint==7u){pitch=-1.33-.8*amount;yaw=-.14-.395*amount;offset=vec3f(0.,1.044-.086*amount,0.);} if(joint==8u){pitch=-.54;yaw=.11;} if(joint==9u){pitch=.25-.17*amount;} } if(action==20u||action==21u){ let cutting=action==21u; if(joint==7u||joint==8u){ let side=select(1.,-1.,joint==8u); let reach=.5+side*(amount-.5); pitch=select(-2.08+.48*reach,-1.42+.36*reach,cutting); yaw=side*(.19+.09*reach); offset.z+=.061+.106*reach; } if(joint==0u){pitch=.14+.034*amount;} if(joint==9u){pitch=.27+.13*amount;} } if(action==13u&&phase>=7.5){ let listen=pow(.5+.5*sin(clock*.69+id*11.),4.)*amount; if(joint==0u){pitch+=.1*listen;} if(joint==9u){pitch=.34*amount+.16*listen;yaw=.095*sin(clock*.53+id);offset.z+=.055*listen;} if(joint==7u||joint==8u){ let side=select(-1.,1.,joint==8u); pivot=vec3f(.207*side,1.044,0.); offset=pivot; pitch=-.52*amount-.046*listen; bend=-1.53*amount; yaw=side*.54*amount; } } else if(action==13u&&phase>=6.5){ let pen=floor((phase-6.5)*4096.+.5); let range=.53+.49*floor(pen/64.)/63.; let top=.62+.44*(pen%64.)/63.; let lean=range-.414; if(joint==0u){pitch=.77*lean;offset.z+=lean*.54;} if(joint==9u){pitch=.50+.09*amount;offset.z+=lean;offset.y-=lean*.19;yaw=.13*(amount-.5);} if(joint==7u||joint==8u){ let writing=joint==7u; let side=select(1.,-1.,writing); pivot=vec3f(.207*side,1.044,0.); offset=vec3f(.207*side,top+select(.22,.263,writing),lean+.073); yaw=select(.295,-.67+.36*(amount-.5),writing); pitch=-1.054; } } else if(action==13u){ if(joint==7u||joint==8u){ let reach=select(amount,1.-amount,joint==8u); pitch=-.54-.94*reach; yaw=select(.23,-.23,joint==8u); } if(joint==9u){pitch=.18+.22*amount;} if(joint==0u){pitch=.09*amount;} } if(action==6u && (joint==0u||joint>=7u)){ let load=smoothstep(0.,.36,amount); let drive=smoothstep(.33,.64,amount); let unwind=smoothstep(.66,1.,amount); let extension=load-unwind; let coil=.55*load-1.01*drive+.46*unwind; let lean=-.09*load+.35*drive-.26*unwind; let shift=-.045*load+.11*drive-.065*unwind; if(joint==0u){ pitch+=lean; yaw+=coil; offset.z+=shift; }else if(joint==9u){ yaw*=1.-extension; pitch+=.25*lean; offset.z+=shift+.43*lean; }else{ let side=select(-1.,1.,joint==8u); pivot.x=side*.207; offset.x+=pivot.x*cos(coil); offset.z+=pivot.x*sin(coil)+shift+.323*lean; if(joint==7u){ let whip=smoothstep(.39,.72,amount); let finish=smoothstep(.60,.91,amount); pitch=pitch*(1.-extension)+1.43*load+3.61*whip+1.243185*finish; bend=1.82*(load-smoothstep(.47,.67,amount))-.34*(finish-unwind); yaw=-.33*extension+.43*drive-1.04*finish+.61*unwind; }else{ pitch=mix(pitch,-1.43+.99*drive,extension); bend=-.88*(drive-unwind); yaw=.27*extension; } } } if(action==25u&&(joint==7u||joint==8u)){ pitch=-1.02; yaw=select(.187,-.187,joint==8u); offset=vec3f(0.,1.039+.061*sin(amount*pi),.076+.217*amount); } if(action==25u&&joint==0u){ pitch=.22*amount; offset.z+=.081*amount; } if(action==24u){ if(joint==7u||joint==8u){ pitch=-1.166; yaw=select(-.065,.065,joint==8u); offset=vec3f(0.,1.039,.001); } if(joint==9u){pitch=.15+.11*cos(clock*1.57+id)-.039*amount;yaw=.095*sin(clock*1.51+id);} if(joint==0u){pitch=.015+.034*amount;} } if((action==22u||action==23u)&&(joint==7u||joint==8u)){ let sack=action==22u; let side=select(-1.,1.,joint==8u); pitch=select(-.942,-1.108,sack); yaw=side*select(.057,.169,sack); offset=vec3f(0.,1.039,select(.018,.035,sack)); } if(action==11u){ let grip=smoothstep(0.,.26,amount); let pull=smoothstep(.26,.92,amount); let reach=grip*(1.-pull); if(joint==0u){ pitch+=.52*reach; offset.z+=.127*reach; } if(joint==9u){ offset.z+=.324*reach; offset.y-=.062*reach; pitch+=.29*reach; } if(joint==7u||joint==8u){ pitch=mix(pitch,-1.04*grip-.86*reach,grip); yaw=select(-.25,.25,joint==7u)*grip; offset.z+=.344*reach; offset.y+=.084*sin(pi*pull)-.032*reach; } } if(action==59u&&(joint==7u||joint==8u)){ let santa=person.x>1.13; pitch=select(-.79,-.65,santa); bend=-.25; yaw=select(-.31,.31,joint==8u); offset=pivot; } if(action==10u){ if(joint==0u||joint==9u){pitch+=.5*amount;} if(joint==7u||joint==8u){pitch-=1.94*amount;} offset.y-=amount*.16; } if(action==56u){ let ease=smoothstep(0.,1.,amount); let exhale=.5+.5*sin(clock*1.72+id*8.); if(joint==7u){pitch=mix(pitch,-1.62+.28*exhale,ease);yaw=-.15*ease;} if(joint==8u){pitch=mix(pitch,-.36+.08*exhale,ease);yaw=.18*ease;} if(joint==0u){pitch+=ease*(.028+.033*exhale);} if(joint==9u){pitch+=ease*(-.23+.11*exhale);} } if(action==55u){ let reach=amount*(.83+.17*sin(3.2*clock+id)); let hip=vec2f(.667-.285*amount,-.041*amount); if(joint>=1u&&joint<=6u){ let forward=joint%2u==1u; let step=select(-.302,.275,forward)*amount; let span=vec2f(.058-hip.x,step); let flex=acos(clamp(length(span)/.614,0.,1.)); let thigh=-atan2(step,-span.x)-flex; let shin=thigh+2.*flex; var start=hip; pitch=thigh; if(joint>2u){start+=gaitRotate(vec2f(-.307,0.),thigh);pitch=shin;} if(joint>4u){start+=gaitRotate(vec2f(-.307,0.),shin);pitch=0.;} offset=vec3f(0.,start); }else{ let lean=.69*amount+.24*reach; offset=vec3f(0.,hip+gaitRotate(pivot.yz-vec2f(.672,0.),lean)); pitch=lean; if(joint==9u){pitch=.91*amount;yaw=.093*amount*sin(2.*clock);} if(joint==7u||joint==8u){ let side=select(1.,-1.,joint==7u); pitch=mix(-1.04,select(-.4,-.85,joint==7u),amount)-.23*reach; yaw=side*(.25-.19*amount); bend=-.14*reach; } } } if(action>=51u&&action<=53u){ let speech=select(0.,amount,action==52u); let consult=select(pow(.5+.5*cos(clock*.93),6.)*(1.-stride),0.,action!=51u); let soften=select(0.,amount,action==53u); let beat=sin(clock*4.2); if(joint==0u){ pitch+=.102+.045*consult-.107*speech; yaw+=.055*beat*speech; } if(joint==9u){ offset.z+=.053-.04*speech; pitch+=.086+.31*consult-.17*speech+.074*soften; yaw=yaw*(1.-consult)-.37*consult+.14*speech*beat; } if(joint==7u||joint==8u){ let right=joint==8u; offset.z+=.036; pitch=.57*pitch-.026-.26*soften; bend=-.38-.22*soften; if(right){ pitch+=.28*consult-.91*speech; bend-=.79*consult+(.9+.39*beat)*speech; yaw=.30+.25*consult-.66*speech; }else{ yaw=-.23+.54*speech; bend-=.54*speech; } } } if(action==57u||action==58u){ let cue=u32(round(phase*4096.)); let attention=f32(cue&63u)/63.; let tired=f32((cue>>13u)&1u); let speaking=f32((cue>>14u)&1u); let lookYaw=(63.-f32((cue>>6u)&127u))*.79/63.; let nod=.5-.5*cos(clock*5.9+id*3.); if(joint==9u){ yaw=mix(yaw,lookYaw+.022*sin(clock*2.43+id),smoothstep(.17,1.,attention)); pitch=mix(pitch,.083+.104*tired-(.03+.065*speaking)*nod,attention); } if(joint==0u){pitch+=attention*(.033*tired+.018*nod);} if(joint==8u&&action==57u){ bend-=attention*(.14+.59*speaking*nod); pitch-=attention*.16*speaking; } } return GaitPose(pivot,offset,pitch,yaw,bend); } fn jointRotate(p:vec3f,pose:GaitPose)->vec3f{ let tilted=vec3f(p.x,gaitRotate(p.yz,pose.pitch)); return vec3f(gaitRotate(tilted.xz,pose.yaw),tilted.y).xzy; } const elbow=vec2f(.852,-.016); fn armAngle(y:f32,pose:GaitPose)->f32{ return (1.-smoothstep(.805,.899,y))*pose.bend; } fn jointNormal(p:vec3f,n:vec3f,pose:GaitPose)->vec3f{ if(pose.bend==0.){return jointRotate(n,pose);} return jointRotate(vec3f(n.x,gaitRotate(n.yz,armAngle(p.y,pose))),pose); } fn jointPoint(p:vec3f,pose:GaitPose)->vec3f{ var q=p; if(pose.bend!=0.){ q=vec3f(p.x,elbow+gaitRotate(p.yz-elbow,armAngle(p.y,pose))); } return pose.offset+jointRotate(q-pose.pivot,pose); } fn jointRest(p:vec3f,pose:GaitPose)->vec3f{ let q=p-pose.offset; let upright=vec3f(gaitRotate(q.xz,-pose.yaw),q.y).xzy; let local=pose.pivot+vec3f(upright.x,gaitRotate(upright.yz,-pose.pitch)); if(pose.bend==0.){return local;} let middle=gaitRotate(local.yz-elbow,-.5*pose.bend); let angle=armAngle(elbow.x+middle.x,pose); return vec3f(local.x,elbow+gaitRotate(local.yz-elbow,-angle)); } `,ct=` struct Prior { projection:mat4x4f, delta:vec4f, jitter:vec4f } @group(1) @binding(0) var nowFrame:texture_2d<f32>; @group(1) @binding(1) var lastFrame:texture_2d<f32>; @group(1) @binding(2) var<uniform> prior:Prior; struct RigidPose { now:vec4f, old:vec4f, slope:vec4f } @group(1) @binding(3) var opaqueDepth:texture_depth_2d; @group(1) @binding(4) var<storage,read> fleet:array<RigidPose>; fn spin(p:vec2f,a:f32)->vec2f{ return mat2x2f(cos(a),sin(a),-sin(a),cos(a))*p; } fn rebase(p:vec3f,id:u32)->vec3f{ let pose=fleet[id]; let q=p-(pose.now.xyz-f.eye.xyz); let lateral=spin(q.xz,pose.now.w); if(pose.slope.y< -32.&&pose.slope.w< -32.){ let flat=spin(vec2f(q.y,lateral.y),-pose.slope.x); let rolled=spin(vec2f(lateral.x,flat.x),pose.slope.w-pose.slope.y); let pitched=spin(vec2f(rolled.y,flat.y),pose.slope.z); let old=spin(vec2f(rolled.x,pitched.y),-pose.old.w); return vec3f(old.x,pitched.x,old.y)+(pose.old.xyz-f.eye.xyz); } if(pose.slope.y>2.&&pose.slope.w>2.){ let level=spin(vec2f(lateral.x,q.y-1.1),3.-pose.slope.y); let tilted=spin(vec2f(level.y+1.1,lateral.y),pose.slope.z-pose.slope.x); let bank=spin(vec2f(level.x,tilted.x-1.1),pose.slope.w-3.); let old=spin(vec2f(bank.x,tilted.y),-pose.old.w); return vec3f(old.x,bank.y+1.1,old.y)+(pose.old.xyz-f.eye.xyz); } let local=spin(vec2f(q.y-lateral.y*pose.slope.y,lateral.y),-pose.slope.x); let tilted=spin(local,pose.slope.z); let old=spin(vec2f(lateral.x,tilted.y),-pose.old.w); return vec3f(old.x,tilted.x+tilted.y*pose.slope.w,old.y)+(pose.old.xyz-f.eye.xyz); } fn rebaseWalker(p:vec3f,tag:f32)->vec3f{ let code=u32((-tag-2050.)*.5); let joint=code%10u; let index=2048u+2u*(code/10u); let body=fleet[index]; let info=fleet[index+1u]; let delta=p-(body.now.xyz-f.eye.xyz); let local=vec3f(spin(delta.xz,body.now.w),delta.y).xzy/info.now.x; var old=local*info.old.x; if(info.now.y<6.&&info.old.y<6.){ let current=walkingPose(joint,body.now.w,body.slope.xy,info.now); let previous=walkingPose(joint,body.old.w,body.slope.zw,info.old); old=jointPoint(jointRest(local,current),previous)*info.old.x; } return vec3f(spin(old.xz,-body.old.w),old.y).xzy+(body.old.xyz-f.eye.xyz); } fn historyColor(uv:vec2f)->vec3f{ if(f.settings.x<=16.){return textureSampleLevel(lastFrame,clampS,uv,0.).rgb;} let scale=1./f.size.xy; let p=uv*f.size.xy; let center=floor(p-.5)+.5; let t=p-center; let w0=-.5*t*(1.-t)*(1.-t); let w3=-.5*t*t*(1.-t); let w2=.5*t+t*t*(2.-1.5*t); let mid=1.-w0-w3; let sampleUV=(center+w2/mid)*scale; let a=(center-1.)*scale; let b=(center+2.)*scale; let c=textureSampleLevel(lastFrame,clampS,sampleUV,0.).rgb; let x0=textureSampleLevel(lastFrame,clampS,vec2f(a.x,sampleUV.y),0.).rgb; let x3=textureSampleLevel(lastFrame,clampS,vec2f(b.x,sampleUV.y),0.).rgb; let y0=textureSampleLevel(lastFrame,clampS,vec2f(sampleUV.x,a.y),0.).rgb; let y3=textureSampleLevel(lastFrame,clampS,vec2f(sampleUV.x,b.y),0.).rgb; let sum=c*mid.x*mid.y+(x0*w0.x+x3*w3.x)*mid.y+(y0*w0.y+y3*w3.y)*mid.x; return sum/(1.-(1.-mid.x)*(1.-mid.y)); } @fragment fn accumulate(@builtin(position) pixel:vec4f)->@location(0) vec4f{ let xy=vec2i(pixel.xy); var c=textureLoad(nowFrame,xy,0); let tag=c.a; let dynamic=tag<0.; if(dynamic){c.a=rayDistance(xy,opaqueDepth);} let signedDepth=select(c.a,-c.a,dynamic); let fresh=vec4f(c.rgb,signedDepth); if(tag<=-4096.){return fresh;} let j=prior.jitter.xy; let left=.5*(.5-j)*(.5-j); let right=.5*(.5+j)*(.5+j); let mid=.75-j*j; let wx=vec3f(left.x,mid.x,right.x); let wy=vec3f(left.y,mid.y,right.y); var filtered=vec3f(0.); if(prior.delta.w==0.){return fresh;} let uv=pixel.xy/f.size.xy; let d=ray(uv+prior.jitter.xy/f.size.xy); var relative=select(d*c.a+prior.delta.xyz,d,c.a==0.); if(tag<=-2050.){ relative=rebaseWalker(d*c.a,tag)+prior.delta.xyz; }else if(tag<0.){ relative=rebase(d*c.a,u32(-tag-1.))+prior.delta.xyz; } let clip=prior.projection*vec4f(relative,1.); if(clip.w<=0.||any(abs(clip.xy)>=vec2f(clip.w))){return fresh;} let oldUV=clip.xy/clip.w*vec2f(.5,-.5)+.5; let oldDepth=textureLoad(lastFrame,vec2i(oldUV*vec2f(textureDimensions(lastFrame))),0).a; if((oldDepth<0.)!=dynamic){return fresh;} let depth=abs(oldDepth); let history=historyColor(oldUV); let expected=select(length(relative),0.,c.a==0.); let motion=length((oldUV-uv)*f.size.xy); let error=abs(depth-expected)/max(expected,1.); let mismatch=select(smoothstep(.008,.044,error),smoothstep(.002,.012,error),dynamic); var boundary=false; var lo=c.rgb; var hi=c.rgb; var mean=vec3f(0.); var square=vec3f(0.); for(var y=-1;y<=1;y++){ for(var x=-1;x<=1;x++){ let sampleNow=textureLoad(nowFrame,clamp(xy+vec2i(x,y),vec2i(0),vec2i(f.size.xy)-1),0); let crosses=(sampleNow.a<0.)!=dynamic; boundary=boundary||crosses; let v=select(sampleNow.rgb,c.rgb,crosses); filtered+=v*(wx[x+1]*wy[y+1]); lo=min(lo,v);hi=max(hi,v);mean+=v;square+=v*v; }} let moving=smoothstep(.75,14.,motion); let reconstruction=select(.65-.24*moving,.28-.16*moving,dynamic||boundary); c=vec4f(mix(c.rgb,filtered,reconstruction),c.a); mean/=9.; let sigma=sqrt(max(vec3f(0.),square/9.-mean*mean)); let nearInv=select(0.,1./max(1.,expected),expected>0.); let oldInv=select(0.,1./max(1.,depth),depth>0.); let parallax=length(cross(prior.delta.xyz,d))*abs(nearInv-oldInv)*f.size.y/(2.*f.up.w); let reject=select(smoothstep(.25,1.7,parallax),1.,tag<0.); let aligned=(1.-reject)*mismatch; let span=sigma*mix(2.1,1.2,moving*(1.-aligned)); let bounded=clamp(history,max(lo,mean-span),min(hi,mean+span)); let confidence=(1.-reject)*(1.-.75*moving*(1.-aligned)); let limited=clamp(history,vec3f(0.),bounded*1.5+.052); let past=mix(bounded,limited,confidence*.61); let loss=mix(.105,.24,reject)*(1.-.78*aligned); var weight=min(prior.delta.w,.93-loss*moving)*(1.-mismatch*mix(.12,1.,reject)); let change=length(history-c.rgb)/(.14+length(history)+length(c.rgb)); let reactive=smoothstep(.12,.48,change); let cap=select(.91-.35*moving,.56-.43*moving,dynamic); weight=min(weight,select(cap,.12,boundary))*(1.-reactive*.94); let luma=vec3f(.2126,.7152,.0722); let a=(1.-weight)*inverseSqrt(.6+max(0.,dot(c.rgb,luma))); let b=weight*inverseSqrt(.6+max(0.,dot(past,luma))); return vec4f((c.rgb*a+past*b)/(a+b),signedDepth); } `,lt=4096,ut=65536,dt=102400,ft=475136;function pt(e,t){return Math.imul(e,73856093)+Math.imul(t,19349663)&65535}function mt(e){if(e.length%4||e.length>16384)throw Error(`Invalid city fixture count`);let t=new Uint32Array(ut),n=[],r=[];for(let i=0;i<e.length;i+=4){let a=e[i],o=e[i+2],s=e[i+3]===9?8:16;for(let e=Math.floor((o-s)/16);e<=Math.floor((o+s)/16);e++){let c=Math.max(0,Math.abs(o-(16*e+8))-8);for(let o=Math.floor((a-s)/16);o<=Math.floor((a+s)/16);o++){let l=Math.max(0,Math.abs(a-(16*o+8))-8);if(l*l+c*c>=s*s)continue;let u=pt(o,e);t[u]++,n.push(u),r.push(i/4)}}}let i=new Uint32Array(ut+n.length),a=0;for(let e=0;e<ut;e++){let n=t[e];i[e]=a|n<<16,t[e]=a,a+=n}for(let e=0;e<n.length;e++)i[ut+t[n[e]]++]=r[e];return i}function ht(e,t,n){let r=!1;return(i,a)=>{r||=(e.queue.writeBuffer(t,n,mt(i)),!0);let o=new Float32Array(i);for(let e=3;e<o.length;e+=4)a[e]||(o[e]=0);o.length&&e.queue.writeBuffer(t,n+dt*4,o)}}var gt=16,_t=16,vt=32,yt=1024*_t,bt=20480,xt=24576,St=24704,Ct=24832,wt=28928,Tt=29184,Et=37376,Dt=37632,Ot=37888,kt=39936,At=196608,jt=At+ft;function Mt(e,t,n=!1){let r=e.createBuffer({size:jt,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),i=new Float32Array(At/4),a=new Uint32Array(i.buffer),o=new Float32Array(yt),s=new Float32Array(32),c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=[5,9,15][t];function y(e,t,n){u=Math.floor(e/16)-8,d=Math.floor(n/16)-8,c=e,l=n,f=t,p=0,g=0,m=0,h=0,_=0,a.fill(0,0,kt)}function b(e,n,r,a){let o=(e-c)**2+(n-f)**2+(r-l)**2;if(o>=(t?30:14)**2)return;let u=_;if(_===32){u=0;for(let e=1;e<32;e++)s[e]>s[u]&&(u=e);if(s[u]<=o)return}else _++;return s[u]=o,i.set([e,n,r,a],xt+u*4),u}function x(e,t,n,r){let a=b(e,t,n,r);a!==void 0&&i.set([0,0,0,-1],St+a*4)}function S(e,t,n,r,a,o,s,c,l=!1){let u=b(e,t,n,r);if(u===void 0)return;let d=Math.cos(a),f=Math.sin(a);if(l){i.set([d,f,s,2+o],St+u*4);return}let p=c||d>0?1:-1,m=.145*Math.asin(.985*Math.cos(s))*o,h=-.052*Math.sin(s)*p*o;i.set([d,f,m,h],St+u*4)}function C(e,t,n,r,i){let o=t===yt||t===bt?1:4,s=t===Et?gt:64,u=Math.floor(c/o)-s/2,d=Math.floor(l/o)-s/2,f=1<<e,p=Math.max(0,Math.floor((n-i)/o)-u),m=Math.min(s-1,Math.floor((n+i)/o)-u),h=Math.max(0,Math.floor((r-i)/o)-d),g=Math.min(s-1,Math.floor((r+i)/o)-d);for(let e=h;e<=g;e++)for(let n=p;n<=m;n++)a[t+n+e*s]|=f}let w=[24,44,68][t],T=new Float32Array(32);function E(e,t,n=!1){let r=e[t],a=e[t+1],o=e[t+2],s=e[t+3],u=(r-c)**2+(a-f)**2+(o-l)**2;if(u>=w*w)return;let d=h;if(d===32){d=0;for(let e=1;e<32;e++)T[e]>T[d]&&(d=e);if(T[d]<=u)return}else h++;T[d]=u;let p=Math.min(1,(w-Math.sqrt(u))*.1);i.set([r,a,o,n?5.42:1.88,Math.cos(s),Math.sin(s),n?.088:e[t+7]+3,p*p*(3-2*p)],wt+d*8)}function D(e,t,n,r){let o=Ot+128*(e+4*t),s=Math.floor(Math.fround(c)/16)*16+e*8-7,u=Math.floor(Math.fround(l)/16)*16+t*8-7,d=Math.floor(Math.fround(f)/2)*2-7;for(let e=r;e>0;e--){let t=kt+12*(a[n+e]>>>16),r=i[t]-s,c=i[t+1]-d,l=i[t+2]-u,f=(i[t+3]+.01)**2,p=i[t+7]>0&&i[t+11]===0,m=i[t+8],h=i[t+9],g=i[t+10],_=Math.abs(m)+Math.abs(h)+Math.abs(g)+.01;for(let t=0;t<8;t++){let n=Math.max(0,Math.abs(c-2*t)-1);if(!(n*n>f))for(let i=0;i<4;i++){let s=Math.max(0,Math.abs(l-2*i)-1),u=n*n+s*s;if(!(u>f))for(let n=0;n<4;n++){let s=Math.max(0,Math.abs(r-2*n)-1),d=u+s*s;if(d>f)continue;if(p){let e=2*n-r,a=2*t-c,o=2*i-l,s=e*m+a*h+o*g+_;if(s<=0||s*s<.56**2*d)continue;let u=a-1.01;if(u>0){let t=Math.sqrt(e*e+a*a+o*o)+1.74;if(u>(h+.38)*t)continue}}let v=o+t*16+i*4+n;a[v]|=1<<e-1}}}}}function O(e,n,r,s,c,l,p,h,g=0,_=!1,y=!1){if(m>=768||Math.abs(n-f)>110+s)return;let b=e-16*u,x=r-16*d,S=Math.max(0,Math.floor((b-s)/8)),C=Math.min(31,Math.floor((b+s)/8)),w=Math.max(0,Math.floor((x-s)/8)),T=Math.min(31,Math.floor((x+s)/8));if(S>C||w>T)return;let E=!t&&_&&Math.abs(n-f)<4?7:v,D=typeof h==`number`,O=kt+m*12;if(i[O+11]=y?-1:0,i.set([e,n,r,s,c,l,p,D?1:h===`down`?-1:0],O),D){let e=g-.155,t=Math.hypot(1,e);i.set([Math.sin(h)/t,e/t,Math.cos(h)/t,0],O+8)}let k=.2126*c+.7152*l+.0722*p,A=_?Math.max(0,Math.abs(f-n)-1.65):0;for(let e=w;e<=T;e++){let t=Math.max(0,Math.abs(x-e*8-4)-4);for(let n=S;n<=C;n++){let r=Math.max(0,Math.abs(b-n*8-4)-4),i=r*r+t*t;if(i>=s*s)continue;let c=Math.fround(k*(1-i/(s*s))**2/(1+i+.48*A*A)),l=(n+vt*e)*_t,u=1+a[l];if(u>E){u=1;for(let e=2;e<=a[l];e++)o[l+e]<o[l+u]&&(u=e);if(o[l+u]>=c)continue}else a[l]=u;o[l+u]=c,a[l+u]=m}}return m++,O}let k=t?32:8,A=new Float32Array(k);function j(e,t,n,r,a,o,s){if(o<.22||Math.min(a,s)<.22)return;let u=(e-c)**2+4*(t-f)**2+(n-l)**2;if(u>=324)return;let d=g;if(g===k){d=0;for(let e=1;e<k;e++)A[e]>A[d]&&(d=e);if(A[d]<=u)return}else g++;A[d]=u,i.set([e,t,n,Math.cos(r),a*.45,Math.min(.65,o*.6),s*.45,Math.sin(r)],Dt+8*d)}function M(e,n,r,a,o,s,u,d,m=1,h=1/0){let[g,_,v,y,b,x]=o,S=Math.hypot(c-e,f-n,l-r),C=x===`window`,w=C||x===`sky`;if(C&&(!t||S>=19))return;let T=Math.max(0,Math.min(1,(h-S)/5)),E=b*m*T*T*(3-2*T)*(C?Math.min(1,(19-S)/6):1),D=O(e,n,r,y,E*(w?.35:1),E*(w?.58:x===`fire`?.36:.61),E*(w?1:x===`fire`?.084:.324),void 0,0,!0);if(D===void 0)return;i.set([0,0,0,1],D+8);let k=[0,14,24][t];if(S>=k||p>=1024)return;let A=a.shadows(o),j=Math.min(A.length,t===2?12:7,1024-p);i.set([p,j,Math.min(1,(k-S)/4),1],D+8);for(let e=0;e<j;e++){let t=A[e],n=t.a+s,r=(t.x-g)*u,a=(t.z-v)*u,o=Math.cos(t.a),c=Math.sin(t.a),l=Tt+8*p++;i[l]=o*r-c*a,i[l+1]=(t.y-_)*d,i[l+2]=c*r+o*a,i[l+3]=Math.cos(n),i[l+4]=t.w*u,i[l+5]=t.h*d,i[l+6]=t.d*u,i[l+7]=Math.sin(n)}}return{buffer:r,fixtures:ht(e,r,At),footprint:j,interior:M,walker:S,snowContact:x,vehicle:E,begin:y,add:O,upload(){for(let e=0;e<g;e++){let t=Dt+8*e;C(e,Et,i[t],i[t+2],Math.hypot(i[t+4],i[t+6])+1)}for(let e=0;e<_;e++){let n=xt+e*4;t&&C(e,yt,i[n],i[n+2],5),C(e,bt,i[n],i[n+2],i[n+3])}for(let e=0;e<h;e++){let t=wt+e*8;C(e,Ct,i[t],i[t+2],i[t+3]+6)}for(let e=0;e<yt;e+=_t){let t=a[e]&65535,n=0;for(let r=1;r<=t;r++){let t=a[e+r]&65535;i[kt+t*12+11]>=0&&(a[e+ ++n]|=t<<16)}a[e]=t|n<<16}if(n)for(let e=0;e<4;e++)for(let t=0;t<4;t++){let n=(15+t+vt*(15+e))*_t,r=a[n]>>>16;r&&D(t,e,n,r)}e.queue.writeBuffer(r,0,i,0,kt+m*12)}}}var Nt=` struct Bulb{ @builtin(position) clip:vec4f, @location(0) radiance:vec3f, @location(1) @interpolate(flat) sphere:vec4f, @location(2) @interpolate(flat) lantern:u32, } @vertex fn beacon(@location(0) point:vec4f,@builtin(vertex_index) i:u32,@builtin(instance_index) id:u32)->Bulb{ let p=point.xyz-f.eye.xyz; let d=max(1.,length(p)); let flying=point.w<0.; let seed=hash(vec2f(f32(id),.13)); let keep=clamp(pow(2200./d,2.),.05,1.); let dusk=1.-smoothstep(-.06,.18,f.sun.y); let thinning=1.-smoothstep(keep,keep+.06,seed); let phase=f.eye.w*(1.9+seed*2.7)+seed*216.; let glint=pow(max(0.,sin(phase)),14.); let pulse=1.+smoothstep(300.,1800.,d)*(.14*sin(phase*.67)+glint*.74); let pixel=d*2.*f.up.w/f.size.y; let street=point.w>32.; let glassRadius=select(.205,point.w-32.,street); let area=glassRadius*glassRadius; let filtered=area+.64*pixel*pixel; let coverage=area/filtered; let support=select(smoothstep(165.,480.,d),smoothstep(.46,1.25,pixel/glassRadius),street); let generic=mix(vec3f(1.,.32,.072),vec3f(1.,.72,.37),seed)*point.w*4.*pulse; let lamp=select(generic,vec3f(1.,.49,.12)*8.,street); let footprint=max(pixel,d*.00061); let response=point.w< -1.; let radius=select(sqrt(filtered),select(max(.38,footprint*2.2),max(.18,footprint*3.75),response),flying); let ordinary=select(lamp*thinning*support*dusk*coverage, plasma*mix(3.,10.,dusk)*smoothstep(170.,490.,d),flying); let color=select(select(vec3f(1.,.018,.008),vec3f(.015,.135,1.),point.w< -2.5),vec3f(.65,.84,1.),point.w< -3.5); let power=select(ordinary,color*mix(32.,10.,dusk),response); let ring=array<vec3f,4>(vec3f(1,0,0),vec3f(0,0,1),vec3f(-1,0,0),vec3f(0,0,-1)); let tip=vec3f(0.,select(-1.,1.,i>=12u),0.); let corner=select(i%3u,1u-min(1u,i%3u),i>=12u&&i%3u<2u); let local=select(ring[(i/3u+corner)%4u],tip,i%3u==2u); let bound=select(radius*1.95,radius,flying); var clip=f.projection*vec4f(p+1.733*bound*local,1.); let source=f.projection*vec4f(p,1.); clip.z=clip.w*source.z/max(.001,source.w-select(.16,glassRadius+.05,street)); let energy=power*exp(-d*.00005)*(1.-smoothstep(15000.,22000.,d)); if(length(energy)<.035){clip=vec4f(2.,2.,2.,1.);} return Bulb(clip,energy,vec4f(p,bound),select(1u,0u,flying)); } @fragment fn shine(i:Bulb)->@location(0) vec4f{ let uv=i.clip.xy/f.size.xy; let dir=ray(uv); let offset=cross(i.sphere.xyz,dir)/i.sphere.w; let falloff=1.-dot(offset,offset); if(falloff<=0.){discard;} var profile=1.27*falloff*falloff; if(i.lantern!=0u){ profile=exp(-3.8025*dot(offset,offset))*smoothstep(0.,.3,falloff); } let emission=i.radiance*profile; let distanceToEye=length(i.sphere.xyz); return vec4f(airLight(uv,dir,distanceToEye,emission,0.,hash(i.clip.xy)),0.); } `;async function Pt(e,t,n){let r=n?[3,4,5][t]:1,i=e.createTexture({label:`Planar radiance and coverage`,size:n?[512*(t+1),288*(t+1)]:[1,1],mipLevelCount:r,format:`rgba16float`,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}),a=Array.from({length:r},(e,t)=>i.createView({baseMipLevel:t,mipLevelCount:1})),o=[];if(r>1){let t=e.createShaderModule({code:`
      @group(0) @binding(0) var source:texture_2d<f32>;
      @group(0) @binding(1) var linearSampler:sampler;
      @vertex fn cover(@builtin(vertex_index) i:u32)->@builtin(position) vec4f{
        return vec4f(vec2f(f32((i<<1u)&2u),f32(i&2u))*2.-1.,0.,1.);
      }
      @fragment fn reduce(@builtin(position) p:vec4f)->@location(0) vec4f{
        let uv=p.xy*2./vec2f(textureDimensions(source));
        return textureSampleLevel(source,linearSampler,uv,0.);
      }
    `}),n=await e.createRenderPipelineAsync({layout:`auto`,vertex:{module:t,entryPoint:`cover`},fragment:{module:t,entryPoint:`reduce`,targets:[{format:i.format}]}}),s=e.createSampler({magFilter:`linear`,minFilter:`linear`});for(let t=1;t<r;t++){let r=e.createBindGroup({layout:n.getBindGroupLayout(0),entries:[{binding:0,resource:a[t-1]},{binding:1,resource:s}]});o.push(e=>{let i=e.beginRenderPass({colorAttachments:[{view:a[t],loadOp:`clear`,storeOp:`store`}]});i.setPipeline(n),i.setBindGroup(0,r),i.draw(3),i.end()})}}return{texture:i,target:a[0],filter(e){for(let t of o)t(e)}}}var Ft=` @group(0) @binding(0) var source:texture_2d<f32>; @group(0) @binding(1) var edge:sampler; struct Varying { @builtin(position) clip:vec4f, @location(0) uv:vec2f } @vertex fn triangle(@builtin(vertex_index) i:u32)->Varying{ let p=vec2f(f32((i<<1u)&2u),f32(i&2u)); return Varying(vec4f(p*2.-1.,0.,1.),vec2f(p.x,1.-p.y)); } fn readAt(p:vec2f)->vec3f{return textureSampleLevel(source,edge,p,0.).rgb;} fn peak(c:vec3f)->f32{return max(c.x,max(c.y,c.z));} fn bright(c:vec3f)->vec3f{ let v=peak(c); let knee=clamp(v-.39,0.,.82); return c*(max(knee*knee/1.64,v-.8)/max(.001,v)); } @fragment fn extract(i:Varying)->@location(0) vec4f{ let r=.5/vec2f(textureDimensions(source)); let q=vec2f(-r.x,r.y); let a=bright(readAt(i.uv+r)); let b=bright(readAt(i.uv-r)); let c=bright(readAt(i.uv+q)); let d=bright(readAt(i.uv-q)); let avg=(a+b+c+d)*.25; let hot=max(max(peak(a),peak(b)),max(peak(c),peak(d))); let contrast=(hot-peak(avg))/(hot+.2); return vec4f(min(avg,vec3f(22.))*(.82+.85*contrast),1.); } fn tent(p:vec2f,r:vec2f)->vec3f{ let q=vec2f(r.x,-r.y); let x=vec2f(r.x,0.); let y=vec2f(0.,r.y); let axial=readAt(p+x)+readAt(p-x)+readAt(p+y)+readAt(p-y); let diag=readAt(p+r)+readAt(p-r)+readAt(p+q)+readAt(p-q); return .25*readAt(p)+.125*axial+.0625*diag; } @fragment fn reduce(i:Varying)->@location(0) vec4f{ return vec4f(tent(i.uv,1.25/vec2f(textureDimensions(source))),1.); } @fragment fn spread(i:Varying)->@location(0) vec4f{ return vec4f(.86*tent(i.uv,.94/vec2f(textureDimensions(source))),1.); } `;async function It(e,t){let n=e.createShaderModule({code:Ft}),r=e.createSampler({minFilter:`linear`,magFilter:`linear`}),i={srcFactor:`one`,dstFactor:`one`},a=await Promise.all([`extract`,`reduce`,`spread`].map(t=>e.createRenderPipelineAsync({layout:`auto`,vertex:{module:n,entryPoint:`triangle`},fragment:{module:n,entryPoint:t,targets:[{format:`rgba16float`,blend:t===`spread`?{color:i,alpha:{}}:void 0}]}}))),o=[],s=[];function c(){for(let e of o)e.destroy();o.length=0,s=[]}function l(n,i){c();function l(t,n,o){let c=a[t],l=o.createView(),u=(t===0&&i?[n,i]:[n]).map(t=>e.createBindGroup({layout:c.getBindGroupLayout(0),entries:[{binding:0,resource:t.createView()},{binding:1,resource:r}]}));s.push((e,n)=>{let r=e.beginRenderPass({colorAttachments:[{view:l,loadOp:t===2?`load`:`clear`,storeOp:`store`}]});r.setPipeline(c),r.setBindGroup(0,u[n]??u[0]),r.draw(3),r.end()})}for(let r=0;r<[3,6,7][t];r++){let i=(t===0?4:2)*2**r,a=e.createTexture({size:[Math.ceil(n.width/i),Math.ceil(n.height/i)],format:`rgba16float`,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING});if(l(+!!r,o.at(-1)??n,a),o.push(a),Math.min(a.width,a.height)<12)break}for(let e=o.length-1;e>0;e--)l(2,o[e],o[e-1]);return o[0].createView()}return{release:c,resize:l,draw(e,t){for(let n of s)n(e,t)}}}function Lt(e,t){let n=e.split(`// @material-switch`);if(n.length!==3)throw Error(`Missing material switch markers`);let r=n[1].matchAll(/\/\/ @batch ([a-z ]+)\r?\n([\s\S]*?)\/\/ @end/g),i=[],a=``,o=new Set;for(let[,e,n]of r){if(!e.split(` `).includes(t))continue;let r=n.includes(`// @leaf-case`);r&&t===`foliage`?a=n:i.push(n);for(let e of n.matchAll(/^ case\s+([\d, ]+):/gm))for(let n of e[1].split(`,`))r&&t===`building`&&Number(n)!==60||o.add(Number(n))}if(!o.size)throw Error(`Empty material list for `+t);let s=n[0];if(t===`foliage`){if(!a||!s.includes(`// @leaves`))throw Error(`Missing leaf shader markers`);let e=[];s=s.replace(/\/\/ @after-leaves\r?\n([\s\S]*?)\/\/ @end/g,(t,n)=>(e.push(n),``)),s=s.replace(`// @leaves`,`switch m{\n${a} default:{}\n }\n${e.join(``)}`)}return{code:s+i.join(`
`)+n[2],materials:o}}function Rt(e,t){if(!(e[3]>=160&&e[3]<=184))return!1;for(let n=3;n<e.length;n+=6)if(!t.has(e[n]))return!1;return!0}function zt(e,t){if(e[3]!==1033)return!1;for(let n=3;n<e.length;n+=6){let r=e[n];if(r<0||r>=2e3||!t.has(r%1e3))return!1}return!0}var Bt=8192;function Vt(e,t,n){let r=[...e.levels.flat(),...e.fir.levels.flat()],i=new Set;for(let e of r.sort((e,t)=>e.positions[0]-t.positions[0])){let[t,r]=e.positions;n(t,r*4,12);for(let[t,r]of[e.index,...e.cuts??[]])i.has(t)||(i.add(t),n(t,r*4,4))}let a=e.skin[0],o=e.heads.baseCount*4;n(a,o,32);let s=e.heads.corners.length,c=e.heads.names.length*s,l=e.palette[0]-c*16,u=new DataView(t.buffer,t.byteOffset,t.length),d=a+o;for(let e=0;e<c;e++){let t=l+16*(e+s-1-e%s*2),r=a+16*u.getUint32(t,!0),i=a+16*u.getUint32(t+4,!0);if(r!==d)throw Error(`Unexpected head offset`);if(d=i+16*u.getUint32(t+12,!0),i<=r||d<=i||d>l)throw Error(`Invalid head range`);n(r,i-r,2),n(i,d-i,2,16)}if(d!==l)throw Error(`Incomplete head data`)}function Ht(e,t){if(e.encoding!==2)throw Error(`Unknown cast encoding`);let n=new Uint8Array(Bt*32),r=new Uint32Array(t.buffer,t.byteOffset,t.length/4);Vt(e,t,(e,i,a,o=a)=>{let s=e+i;if(e<0||s>t.length||i<0||i%a)throw Error(`Invalid cast block`);if(o===4&&i>=12&&r[e/4]===0xffffffff){let n=r[e/4+1];if(n+i>e)throw Error(`Invalid topology reference`);t.copyWithin(e,n,n+i)}else{for(let r=e;r<s;r+=Bt*a){let e=Math.min(s-r,Bt*a);n.set(t.subarray(r,r+e));let i=0;for(let o=0;o<a;o++)for(let s=r+o;s<r+e;s+=a)t[s]=n[i++]}if(o<=4){let n=o===4?r:new Uint16Array(t.buffer,t.byteOffset,t.length/2),i=0;for(let t=e/o;t<s/o;t++){let e=n[t];n[t]=i+(e>>>1^-(e&1)),i=o===4?Math.max(i,n[t]+1):n[t]}}else{let t=o/4;for(let n=e/4;n<s/4;n+=t){if(r[n]!==0x7fc0abcd)continue;let e=n-r[n+1];if(e<0||e+t>n)throw Error(`Invalid cast reference`);r.copyWithin(n,e,e+(o===32?6:t))}}}})}var Ut=(e=0,t=0,n=0)=>({x:e,y:t,z:n}),Wt=(e,t,n=1)=>Ut(e.x+t.x*n,e.y+t.y*n,e.z+t.z*n),Gt=(e,t)=>Wt(e,t,-1),Kt=(e,t)=>Ut(e.x*t,e.y*t,e.z*t),qt=(e,t)=>e.x*t.x+e.y*t.y+e.z*t.z,Jt=e=>Math.sqrt(qt(e,e)),Yt=(e,t)=>Jt(Gt(e,t)),Xt=e=>Kt(e,1/(Jt(e)||1)),Zt=(e,t,n)=>Wt(e,Gt(t,e),n),Qt=(e,t,n)=>Math.min(n,Math.max(t,e)),$t=(e,t)=>1-Math.exp(-e*t),en=e=>Math.atan2(Math.sin(e),Math.cos(e)),tn=(e,t=0)=>Ut(Math.sin(e)*Math.cos(t),Math.sin(t),-Math.cos(e)*Math.cos(t)),nn=e=>Ut(Math.cos(e),0,Math.sin(e)),rn=e=>Math.atan2(e.x,-e.z),an=Ut(0,1,0),on=e=>({x:0,y:Math.sin(e/2),z:0,w:Math.cos(e/2)}),sn=Math.PI*23/24,cn=e=>{let t=Qt(e,0,1);return t*t*(3-2*t)},ln=.4,un=3.5,dn=25.56;function fn(e){let t=e.lift;if(!t.atHome||e.wakingUp||e.seat||e.ragdoll||e.rules.ko||e.santa.down||!e.santa.grounded)return!1;let n=t.local(e.santa.p);return Math.abs(n.y-t.stops.at(-1).y)>1?!1:n.z>24.41&&Math.hypot(Math.max(0,Math.abs(n.x-un)-1.045),Math.max(0,n.z-dn-1.285))<.95}var pn=Math.PI-.53,mn=-.15;function hn(e){let t=e.lift,n=t.crown;if(!n)return;t.sync(n),gn(e,!0),e.hour=9;let r={...t.balcony.park};e.place(e.owned,r),e.owned.yaw=sn,e.owned.body.setRotation(on(-sn),!0),e.ph.world.step()}function gn(e,t=!1){let n=e.lift,r=n.stops.at(-1).y,i=n.point(un+bn.x,r+.035,dn+bn.z);t&&(e.ph.stream(i),n.sync(i)),e.safe={...i},e.place(e.santa,i),e.yaw=pn,e.santa.yaw=Math.PI-bn.heading,e.pitch=mn,e.santa.throwTurn=void 0,e.buffer=e.shake=0,e.cameraReach=1/0,e.history++,e.wake=0}var _n=2.85,vn=3.28;function yn(e){let t=(t,n)=>cn((e-t)/(n-t)),n=t(.28,1.23),r=t(1.08,1.93),i=t(1.99,2.57),a=t(2.39,2.8),o=-1.24,s=.51*i+.09*a;return{seconds:e,sit:n,pivot:r,push:i,stand:a,travel:s,x:-.47-.48*r+Math.sin(o)*s,z:.09*n+.27*r+Math.cos(o)*s,heading:o*r*(1-t(2.71,vn))}}var bn=yn(_n);function xn(e,t){let{x:n,z:r,heading:i}=yn(e);return{body:Ut(t.x+n-bn.x,t.y,t.z+r-bn.z),heading:i,phase:2040*e/_n}}function Sn(e,t,n){let r=Qt((e-t)/(n-t),0,1);return r*r*r*(10+r*(6*r-15))}function Cn(e,t,n){let r=Sn(e,.59,_n),i=Sn(e,.83,_n),a=Zt(Ut(t.x-1.04,t.y+1.74,t.z+.67),n,r);return a.x-=1.24*r*(1-r),a.y+=.22*Sn(e,.12,1.46)*(1-r),{eye:a,yaw:(Math.PI-2.1-pn)*(1-i),pitch:(-.07-.1*Sn(e,.82,2.03))*(1-Sn(e,1.92,_n))}}function wn(e,t){return class extends e{constructor(...e){super(...e),t(this)}}}var Tn=wn(Array,e=>e.fill(0)),J=1e-6;function En(e){function t(t=0,n=0){let r=new e(2);return t!==void 0&&(r[0]=t,n!==void 0&&(r[1]=n)),r}let n=t;function r(t,n,r){let i=r??new e(2);return i[0]=t,i[1]=n,i}function i(t,n){let r=n??new e(2);return r[0]=Math.ceil(t[0]),r[1]=Math.ceil(t[1]),r}function a(t,n){let r=n??new e(2);return r[0]=Math.floor(t[0]),r[1]=Math.floor(t[1]),r}function o(t,n){let r=n??new e(2);return r[0]=Math.round(t[0]),r[1]=Math.round(t[1]),r}function s(t,n=0,r=1,i){let a=i??new e(2);return a[0]=Math.min(r,Math.max(n,t[0])),a[1]=Math.min(r,Math.max(n,t[1])),a}function c(t,n,r){let i=r??new e(2);return i[0]=t[0]+n[0],i[1]=t[1]+n[1],i}function l(t,n,r,i){let a=i??new e(2);return a[0]=t[0]+n[0]*r,a[1]=t[1]+n[1]*r,a}function u(e,t){let n=e[0],r=e[1],i=t[0],a=t[1],o=Math.sqrt(n*n+r*r)*Math.sqrt(i*i+a*a),s=o&&T(e,t)/o;return Math.acos(s)}function d(t,n,r){let i=r??new e(2);return i[0]=t[0]-n[0],i[1]=t[1]-n[1],i}let f=d;function p(e,t){return Math.abs(e[0]-t[0])<J&&Math.abs(e[1]-t[1])<J}function m(e,t){return e[0]===t[0]&&e[1]===t[1]}function h(t,n,r,i){let a=i??new e(2);return a[0]=t[0]+r*(n[0]-t[0]),a[1]=t[1]+r*(n[1]-t[1]),a}function g(t,n,r,i){let a=i??new e(2);return a[0]=t[0]+r[0]*(n[0]-t[0]),a[1]=t[1]+r[1]*(n[1]-t[1]),a}function _(t,n,r){let i=r??new e(2);return i[0]=Math.max(t[0],n[0]),i[1]=Math.max(t[1],n[1]),i}function v(t,n,r){let i=r??new e(2);return i[0]=Math.min(t[0],n[0]),i[1]=Math.min(t[1],n[1]),i}function y(t,n,r){let i=r??new e(2);return i[0]=t[0]*n,i[1]=t[1]*n,i}let b=y;function x(t,n,r){let i=r??new e(2);return i[0]=t[0]/n,i[1]=t[1]/n,i}function S(t,n){let r=n??new e(2);return r[0]=1/t[0],r[1]=1/t[1],r}let C=S;function w(t,n,r){let i=r??new e(3),a=t[0]*n[1]-t[1]*n[0];return i[0]=0,i[1]=0,i[2]=a,i}function T(e,t){return e[0]*t[0]+e[1]*t[1]}function E(e){let t=e[0],n=e[1];return Math.sqrt(t*t+n*n)}let D=E;function O(e){let t=e[0],n=e[1];return t*t+n*n}let k=O;function A(e,t){let n=e[0]-t[0],r=e[1]-t[1];return Math.sqrt(n*n+r*r)}let j=A;function M(e,t){let n=e[0]-t[0],r=e[1]-t[1];return n*n+r*r}let N=M;function P(t,n){let r=n??new e(2),i=t[0],a=t[1],o=i*i+a*a,s=o>0?1/Math.sqrt(o):1;return r[0]=i*s,r[1]=a*s,r}function F(t,n){let r=n??new e(2);return r[0]=-t[0],r[1]=-t[1],r}function I(t,n){let r=n??new e(2);return r[0]=t[0],r[1]=t[1],r}let ee=I;function te(t,n,r){let i=r??new e(2);return i[0]=t[0]*n[0],i[1]=t[1]*n[1],i}let L=te;function R(t,n,r){let i=r??new e(2);return i[0]=t[0]/n[0],i[1]=t[1]/n[1],i}let z=R;function ne(t=1,n){let r=n??new e(2),i=Math.random()*2*Math.PI;return r[0]=Math.cos(i)*t,r[1]=Math.sin(i)*t,r}function re(t){let n=t??new e(2);return n[0]=0,n[1]=0,n}function B(t,n,r){let i=r??new e(2),a=t[0],o=t[1];return i[0]=a*n[0]+o*n[4]+n[12],i[1]=a*n[1]+o*n[5]+n[13],i}function ie(t,n,r){let i=r??new e(2),a=t[0],o=t[1];return i[0]=n[0]*a+n[4]*o+n[8],i[1]=n[1]*a+n[5]*o+n[9],i}function ae(t,n,r,i){let a=i??new e(2),o=t[0]-n[0],s=t[1]-n[1],c=Math.sin(r),l=Math.cos(r);return a[0]=o*l-s*c+n[0],a[1]=o*c+s*l+n[1],a}function oe(t,n,r){let i=r??new e(2);return P(t,i),y(i,n,i)}function se(t,n,r){let i=r??new e(2);return E(t)>n?oe(t,n,i):I(t,i)}function V(t,n,r){return h(t,n,.5,r??new e(2))}return{create:t,fromValues:n,set:r,ceil:i,floor:a,round:o,clamp:s,add:c,addScaled:l,angle:u,subtract:d,sub:f,equalsApproximately:p,equals:m,lerp:h,lerpV:g,max:_,min:v,mulScalar:y,scale:b,divScalar:x,inverse:S,invert:C,cross:w,dot:T,length:E,len:D,lengthSq:O,lenSq:k,distance:A,dist:j,distanceSq:M,distSq:N,normalize:P,negate:F,copy:I,clone:ee,multiply:te,mul:L,divide:R,div:z,random:ne,zero:re,transformMat4:B,transformMat3:ie,rotate:ae,setLength:oe,truncate:se,midpoint:V}}var Dn=new Map;function On(e){let t=Dn.get(e);return t||(t=En(e),Dn.set(e,t)),t}function kn(e){function t(t,n,r){let i=new e(3);return t!==void 0&&(i[0]=t,n!==void 0&&(i[1]=n,r!==void 0&&(i[2]=r))),i}let n=t;function r(t,n,r,i){let a=i??new e(3);return a[0]=t,a[1]=n,a[2]=r,a}function i(t,n){let r=n??new e(3);return r[0]=Math.ceil(t[0]),r[1]=Math.ceil(t[1]),r[2]=Math.ceil(t[2]),r}function a(t,n){let r=n??new e(3);return r[0]=Math.floor(t[0]),r[1]=Math.floor(t[1]),r[2]=Math.floor(t[2]),r}function o(t,n){let r=n??new e(3);return r[0]=Math.round(t[0]),r[1]=Math.round(t[1]),r[2]=Math.round(t[2]),r}function s(t,n=0,r=1,i){let a=i??new e(3);return a[0]=Math.min(r,Math.max(n,t[0])),a[1]=Math.min(r,Math.max(n,t[1])),a[2]=Math.min(r,Math.max(n,t[2])),a}function c(t,n,r){let i=r??new e(3);return i[0]=t[0]+n[0],i[1]=t[1]+n[1],i[2]=t[2]+n[2],i}function l(t,n,r,i){let a=i??new e(3);return a[0]=t[0]+n[0]*r,a[1]=t[1]+n[1]*r,a[2]=t[2]+n[2]*r,a}function u(e,t){let n=e[0],r=e[1],i=e[2],a=t[0],o=t[1],s=t[2],c=Math.sqrt(n*n+r*r+i*i)*Math.sqrt(a*a+o*o+s*s),l=c&&T(e,t)/c;return Math.acos(l)}function d(t,n,r){let i=r??new e(3);return i[0]=t[0]-n[0],i[1]=t[1]-n[1],i[2]=t[2]-n[2],i}let f=d;function p(e,t){return Math.abs(e[0]-t[0])<J&&Math.abs(e[1]-t[1])<J&&Math.abs(e[2]-t[2])<J}function m(e,t){return e[0]===t[0]&&e[1]===t[1]&&e[2]===t[2]}function h(t,n,r,i){let a=i??new e(3);return a[0]=t[0]+r*(n[0]-t[0]),a[1]=t[1]+r*(n[1]-t[1]),a[2]=t[2]+r*(n[2]-t[2]),a}function g(t,n,r,i){let a=i??new e(3);return a[0]=t[0]+r[0]*(n[0]-t[0]),a[1]=t[1]+r[1]*(n[1]-t[1]),a[2]=t[2]+r[2]*(n[2]-t[2]),a}function _(t,n,r){let i=r??new e(3);return i[0]=Math.max(t[0],n[0]),i[1]=Math.max(t[1],n[1]),i[2]=Math.max(t[2],n[2]),i}function v(t,n,r){let i=r??new e(3);return i[0]=Math.min(t[0],n[0]),i[1]=Math.min(t[1],n[1]),i[2]=Math.min(t[2],n[2]),i}function y(t,n,r){let i=r??new e(3);return i[0]=t[0]*n,i[1]=t[1]*n,i[2]=t[2]*n,i}let b=y;function x(t,n,r){let i=r??new e(3);return i[0]=t[0]/n,i[1]=t[1]/n,i[2]=t[2]/n,i}function S(t,n){let r=n??new e(3);return r[0]=1/t[0],r[1]=1/t[1],r[2]=1/t[2],r}let C=S;function w(t,n,r){let i=r??new e(3),a=t[2]*n[0]-t[0]*n[2],o=t[0]*n[1]-t[1]*n[0];return i[0]=t[1]*n[2]-t[2]*n[1],i[1]=a,i[2]=o,i}function T(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function E(e){let t=e[0],n=e[1],r=e[2];return Math.sqrt(t*t+n*n+r*r)}let D=E;function O(e){let t=e[0],n=e[1],r=e[2];return t*t+n*n+r*r}let k=O;function A(e,t){let n=e[0]-t[0],r=e[1]-t[1],i=e[2]-t[2];return Math.sqrt(n*n+r*r+i*i)}let j=A;function M(e,t){let n=e[0]-t[0],r=e[1]-t[1],i=e[2]-t[2];return n*n+r*r+i*i}let N=M;function P(t,n){let r=n??new e(3),i=t[0],a=t[1],o=t[2],s=i*i+a*a+o*o,c=s>0?1/Math.sqrt(s):1;return r[0]=i*c,r[1]=a*c,r[2]=o*c,r}function F(t,n){let r=n??new e(3);return r[0]=-t[0],r[1]=-t[1],r[2]=-t[2],r}function I(t,n){let r=n??new e(3);return r[0]=t[0],r[1]=t[1],r[2]=t[2],r}let ee=I;function te(t,n,r){let i=r??new e(3);return i[0]=t[0]*n[0],i[1]=t[1]*n[1],i[2]=t[2]*n[2],i}let L=te;function R(t,n,r){let i=r??new e(3);return i[0]=t[0]/n[0],i[1]=t[1]/n[1],i[2]=t[2]/n[2],i}let z=R;function ne(t=1,n){let r=n??new e(3),i=Math.random()*2*Math.PI,a=Math.random()*2-1,o=Math.sqrt(1-a*a)*t;return r[0]=Math.cos(i)*o,r[1]=Math.sin(i)*o,r[2]=a*t,r}function re(t){let n=t??new e(3);return n[0]=0,n[1]=0,n[2]=0,n}function B(t,n,r){let i=r??new e(3),a=t[0],o=t[1],s=t[2],c=n[3]*a+n[7]*o+n[11]*s+n[15]||1;return i[0]=(n[0]*a+n[4]*o+n[8]*s+n[12])/c,i[1]=(n[1]*a+n[5]*o+n[9]*s+n[13])/c,i[2]=(n[2]*a+n[6]*o+n[10]*s+n[14])/c,i}function ie(t,n,r){let i=r??new e(3),a=t[0],o=t[1],s=t[2];return i[0]=a*n[0]+o*n[4]+s*n[8],i[1]=a*n[1]+o*n[5]+s*n[9],i[2]=a*n[2]+o*n[6]+s*n[10],i}function ae(t,n,r){let i=r??new e(3),a=t[0],o=t[1],s=t[2];return i[0]=a*n[0]+o*n[4]+s*n[8],i[1]=a*n[1]+o*n[5]+s*n[9],i[2]=a*n[2]+o*n[6]+s*n[10],i}function oe(t,n,r){let i=r??new e(3),a=n[0],o=n[1],s=n[2],c=n[3]*2,l=t[0],u=t[1],d=t[2],f=o*d-s*u,p=s*l-a*d,m=a*u-o*l;return i[0]=l+f*c+(o*m-s*p)*2,i[1]=u+p*c+(s*f-a*m)*2,i[2]=d+m*c+(a*p-o*f)*2,i}function se(t,n){let r=n??new e(3);return r[0]=t[12],r[1]=t[13],r[2]=t[14],r}function V(t,n,r){let i=r??new e(3),a=n*4;return i[0]=t[a+0],i[1]=t[a+1],i[2]=t[a+2],i}function ce(t,n){let r=n??new e(3),i=t[0],a=t[1],o=t[2],s=t[4],c=t[5],l=t[6],u=t[8],d=t[9],f=t[10];return r[0]=Math.sqrt(i*i+a*a+o*o),r[1]=Math.sqrt(s*s+c*c+l*l),r[2]=Math.sqrt(u*u+d*d+f*f),r}function le(t,n,r,i){let a=i??new e(3),o=[],s=[];return o[0]=t[0]-n[0],o[1]=t[1]-n[1],o[2]=t[2]-n[2],s[0]=o[0],s[1]=o[1]*Math.cos(r)-o[2]*Math.sin(r),s[2]=o[1]*Math.sin(r)+o[2]*Math.cos(r),a[0]=s[0]+n[0],a[1]=s[1]+n[1],a[2]=s[2]+n[2],a}function ue(t,n,r,i){let a=i??new e(3),o=[],s=[];return o[0]=t[0]-n[0],o[1]=t[1]-n[1],o[2]=t[2]-n[2],s[0]=o[2]*Math.sin(r)+o[0]*Math.cos(r),s[1]=o[1],s[2]=o[2]*Math.cos(r)-o[0]*Math.sin(r),a[0]=s[0]+n[0],a[1]=s[1]+n[1],a[2]=s[2]+n[2],a}function de(t,n,r,i){let a=i??new e(3),o=[],s=[];return o[0]=t[0]-n[0],o[1]=t[1]-n[1],o[2]=t[2]-n[2],s[0]=o[0]*Math.cos(r)-o[1]*Math.sin(r),s[1]=o[0]*Math.sin(r)+o[1]*Math.cos(r),s[2]=o[2],a[0]=s[0]+n[0],a[1]=s[1]+n[1],a[2]=s[2]+n[2],a}function fe(t,n,r){let i=r??new e(3);return P(t,i),y(i,n,i)}function pe(t,n,r){let i=r??new e(3);return E(t)>n?fe(t,n,i):I(t,i)}function me(t,n,r){return h(t,n,.5,r??new e(3))}return{create:t,fromValues:n,set:r,ceil:i,floor:a,round:o,clamp:s,add:c,addScaled:l,angle:u,subtract:d,sub:f,equalsApproximately:p,equals:m,lerp:h,lerpV:g,max:_,min:v,mulScalar:y,scale:b,divScalar:x,inverse:S,invert:C,cross:w,dot:T,length:E,len:D,lengthSq:O,lenSq:k,distance:A,dist:j,distanceSq:M,distSq:N,normalize:P,negate:F,copy:I,clone:ee,multiply:te,mul:L,divide:R,div:z,random:ne,zero:re,transformMat4:B,transformMat4Upper3x3:ie,transformMat3:ae,transformQuat:oe,getTranslation:se,getAxis:V,getScaling:ce,rotateX:le,rotateY:ue,rotateZ:de,setLength:fe,truncate:pe,midpoint:me}}var An=new Map;function jn(e){let t=An.get(e);return t||(t=kn(e),An.set(e,t)),t}function Mn(e){let t=On(e),n=jn(e);function r(t,n,r,i,a,o,s,c,l){let u=new e(12);return u[3]=0,u[7]=0,u[11]=0,t!==void 0&&(u[0]=t,n!==void 0&&(u[1]=n,r!==void 0&&(u[2]=r,i!==void 0&&(u[4]=i,a!==void 0&&(u[5]=a,o!==void 0&&(u[6]=o,s!==void 0&&(u[8]=s,c!==void 0&&(u[9]=c,l!==void 0&&(u[10]=l))))))))),u}function i(t,n,r,i,a,o,s,c,l,u){let d=u??new e(12);return d[0]=t,d[1]=n,d[2]=r,d[3]=0,d[4]=i,d[5]=a,d[6]=o,d[7]=0,d[8]=s,d[9]=c,d[10]=l,d[11]=0,d}function a(t,n){let r=n??new e(12);return r[0]=t[0],r[1]=t[1],r[2]=t[2],r[3]=0,r[4]=t[4],r[5]=t[5],r[6]=t[6],r[7]=0,r[8]=t[8],r[9]=t[9],r[10]=t[10],r[11]=0,r}function o(t,n){let r=n??new e(12),i=t[0],a=t[1],o=t[2],s=t[3],c=i+i,l=a+a,u=o+o,d=i*c,f=a*c,p=a*l,m=o*c,h=o*l,g=o*u,_=s*c,v=s*l,y=s*u;return r[0]=1-p-g,r[1]=f+y,r[2]=m-v,r[3]=0,r[4]=f-y,r[5]=1-d-g,r[6]=h+_,r[7]=0,r[8]=m+v,r[9]=h-_,r[10]=1-d-p,r[11]=0,r}function s(t,n){let r=n??new e(12);return r[0]=-t[0],r[1]=-t[1],r[2]=-t[2],r[4]=-t[4],r[5]=-t[5],r[6]=-t[6],r[8]=-t[8],r[9]=-t[9],r[10]=-t[10],r}function c(t,n,r){let i=r??new e(12);return i[0]=t[0]*n,i[1]=t[1]*n,i[2]=t[2]*n,i[4]=t[4]*n,i[5]=t[5]*n,i[6]=t[6]*n,i[8]=t[8]*n,i[9]=t[9]*n,i[10]=t[10]*n,i}let l=c;function u(t,n,r){let i=r??new e(12);return i[0]=t[0]+n[0],i[1]=t[1]+n[1],i[2]=t[2]+n[2],i[4]=t[4]+n[4],i[5]=t[5]+n[5],i[6]=t[6]+n[6],i[8]=t[8]+n[8],i[9]=t[9]+n[9],i[10]=t[10]+n[10],i}function d(t,n){let r=n??new e(12);return r[0]=t[0],r[1]=t[1],r[2]=t[2],r[4]=t[4],r[5]=t[5],r[6]=t[6],r[8]=t[8],r[9]=t[9],r[10]=t[10],r}let f=d;function p(e,t){return Math.abs(e[0]-t[0])<J&&Math.abs(e[1]-t[1])<J&&Math.abs(e[2]-t[2])<J&&Math.abs(e[4]-t[4])<J&&Math.abs(e[5]-t[5])<J&&Math.abs(e[6]-t[6])<J&&Math.abs(e[8]-t[8])<J&&Math.abs(e[9]-t[9])<J&&Math.abs(e[10]-t[10])<J}function m(e,t){return e[0]===t[0]&&e[1]===t[1]&&e[2]===t[2]&&e[4]===t[4]&&e[5]===t[5]&&e[6]===t[6]&&e[8]===t[8]&&e[9]===t[9]&&e[10]===t[10]}function h(t){let n=t??new e(12);return n[0]=1,n[1]=0,n[2]=0,n[4]=0,n[5]=1,n[6]=0,n[8]=0,n[9]=0,n[10]=1,n}function g(t,n){let r=n??new e(12);if(r===t){let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,r}let i=t[0],a=t[1],o=t[2],s=t[4],c=t[5],l=t[6],u=t[8],d=t[9],f=t[10];return r[0]=i,r[1]=s,r[2]=u,r[4]=a,r[5]=c,r[6]=d,r[8]=o,r[9]=l,r[10]=f,r}function _(t,n){let r=n??new e(12),i=t[0],a=t[1],o=t[2],s=t[4],c=t[5],l=t[6],u=t[8],d=t[9],f=t[10],p=f*c-l*d,m=-f*s+l*u,h=d*s-c*u,g=1/(i*p+a*m+o*h);return r[0]=p*g,r[1]=(-f*a+o*d)*g,r[2]=(l*a-o*c)*g,r[4]=m*g,r[5]=(f*i-o*u)*g,r[6]=(-l*i+o*s)*g,r[8]=h*g,r[9]=(-d*i+a*u)*g,r[10]=(c*i-a*s)*g,r}function v(e){let t=e[0],n=e[1],r=e[2],i=e[4],a=e[5],o=e[6],s=e[8],c=e[9],l=e[10];return t*(a*l-c*o)-i*(n*l-c*r)+s*(n*o-a*r)}let y=_;function b(t,n,r){let i=r??new e(12),a=t[0],o=t[1],s=t[2],c=t[4],l=t[5],u=t[6],d=t[8],f=t[9],p=t[10],m=n[0],h=n[1],g=n[2],_=n[4],v=n[5],y=n[6],b=n[8],x=n[9],S=n[10];return i[0]=a*m+c*h+d*g,i[1]=o*m+l*h+f*g,i[2]=s*m+u*h+p*g,i[4]=a*_+c*v+d*y,i[5]=o*_+l*v+f*y,i[6]=s*_+u*v+p*y,i[8]=a*b+c*x+d*S,i[9]=o*b+l*x+f*S,i[10]=s*b+u*x+p*S,i}let x=b;function S(e,t,n){let r=n??h();return e!==r&&(r[0]=e[0],r[1]=e[1],r[2]=e[2],r[4]=e[4],r[5]=e[5],r[6]=e[6]),r[8]=t[0],r[9]=t[1],r[10]=1,r}function C(e,n){let r=n??t.create();return r[0]=e[8],r[1]=e[9],r}function w(e,n,r){let i=r??t.create(),a=n*4;return i[0]=e[a+0],i[1]=e[a+1],i}function T(e,t,n,r){let i=r===e?e:d(e,r),a=n*4;return i[a+0]=t[0],i[a+1]=t[1],i}function E(e,n){let r=n??t.create(),i=e[0],a=e[1],o=e[4],s=e[5];return r[0]=Math.sqrt(i*i+a*a),r[1]=Math.sqrt(o*o+s*s),r}function D(e,t){let r=t??n.create(),i=e[0],a=e[1],o=e[2],s=e[4],c=e[5],l=e[6],u=e[8],d=e[9],f=e[10];return r[0]=Math.sqrt(i*i+a*a+o*o),r[1]=Math.sqrt(s*s+c*c+l*l),r[2]=Math.sqrt(u*u+d*d+f*f),r}function O(t,n){let r=n??new e(12);return r[0]=1,r[1]=0,r[2]=0,r[4]=0,r[5]=1,r[6]=0,r[8]=t[0],r[9]=t[1],r[10]=1,r}function k(t,n,r){let i=r??new e(12),a=n[0],o=n[1],s=t[0],c=t[1],l=t[2],u=t[4],d=t[5],f=t[6],p=t[8],m=t[9],h=t[10];return t!==i&&(i[0]=s,i[1]=c,i[2]=l,i[4]=u,i[5]=d,i[6]=f),i[8]=s*a+u*o+p,i[9]=c*a+d*o+m,i[10]=l*a+f*o+h,i}function A(t,n){let r=n??new e(12),i=Math.cos(t),a=Math.sin(t);return r[0]=i,r[1]=a,r[2]=0,r[4]=-a,r[5]=i,r[6]=0,r[8]=0,r[9]=0,r[10]=1,r}function j(t,n,r){let i=r??new e(12),a=t[0],o=t[1],s=t[2],c=t[4],l=t[5],u=t[6],d=Math.cos(n),f=Math.sin(n);return i[0]=d*a+f*c,i[1]=d*o+f*l,i[2]=d*s+f*u,i[4]=d*c-f*a,i[5]=d*l-f*o,i[6]=d*u-f*s,t!==i&&(i[8]=t[8],i[9]=t[9],i[10]=t[10]),i}function M(t,n){let r=n??new e(12),i=Math.cos(t),a=Math.sin(t);return r[0]=1,r[1]=0,r[2]=0,r[4]=0,r[5]=i,r[6]=a,r[8]=0,r[9]=-a,r[10]=i,r}function N(t,n,r){let i=r??new e(12),a=t[4],o=t[5],s=t[6],c=t[8],l=t[9],u=t[10],d=Math.cos(n),f=Math.sin(n);return i[4]=d*a+f*c,i[5]=d*o+f*l,i[6]=d*s+f*u,i[8]=d*c-f*a,i[9]=d*l-f*o,i[10]=d*u-f*s,t!==i&&(i[0]=t[0],i[1]=t[1],i[2]=t[2]),i}function P(t,n){let r=n??new e(12),i=Math.cos(t),a=Math.sin(t);return r[0]=i,r[1]=0,r[2]=-a,r[4]=0,r[5]=1,r[6]=0,r[8]=a,r[9]=0,r[10]=i,r}function F(t,n,r){let i=r??new e(12),a=t[0],o=t[1],s=t[2],c=t[8],l=t[9],u=t[10],d=Math.cos(n),f=Math.sin(n);return i[0]=d*a-f*c,i[1]=d*o-f*l,i[2]=d*s-f*u,i[8]=d*c+f*a,i[9]=d*l+f*o,i[10]=d*u+f*s,t!==i&&(i[4]=t[4],i[5]=t[5],i[6]=t[6]),i}let I=A,ee=j;function te(t,n){let r=n??new e(12);return r[0]=t[0],r[1]=0,r[2]=0,r[4]=0,r[5]=t[1],r[6]=0,r[8]=0,r[9]=0,r[10]=1,r}function L(t,n,r){let i=r??new e(12),a=n[0],o=n[1];return i[0]=a*t[0],i[1]=a*t[1],i[2]=a*t[2],i[4]=o*t[4],i[5]=o*t[5],i[6]=o*t[6],t!==i&&(i[8]=t[8],i[9]=t[9],i[10]=t[10]),i}function R(t,n){let r=n??new e(12);return r[0]=t[0],r[1]=0,r[2]=0,r[4]=0,r[5]=t[1],r[6]=0,r[8]=0,r[9]=0,r[10]=t[2],r}function z(t,n,r){let i=r??new e(12),a=n[0],o=n[1],s=n[2];return i[0]=a*t[0],i[1]=a*t[1],i[2]=a*t[2],i[4]=o*t[4],i[5]=o*t[5],i[6]=o*t[6],i[8]=s*t[8],i[9]=s*t[9],i[10]=s*t[10],i}function ne(t,n){let r=n??new e(12);return r[0]=t,r[1]=0,r[2]=0,r[4]=0,r[5]=t,r[6]=0,r[8]=0,r[9]=0,r[10]=1,r}function re(t,n,r){let i=r??new e(12);return i[0]=n*t[0],i[1]=n*t[1],i[2]=n*t[2],i[4]=n*t[4],i[5]=n*t[5],i[6]=n*t[6],t!==i&&(i[8]=t[8],i[9]=t[9],i[10]=t[10]),i}function B(t,n){let r=n??new e(12);return r[0]=t,r[1]=0,r[2]=0,r[4]=0,r[5]=t,r[6]=0,r[8]=0,r[9]=0,r[10]=t,r}function ie(t,n,r){let i=r??new e(12);return i[0]=n*t[0],i[1]=n*t[1],i[2]=n*t[2],i[4]=n*t[4],i[5]=n*t[5],i[6]=n*t[6],i[8]=n*t[8],i[9]=n*t[9],i[10]=n*t[10],i}return{add:u,clone:f,copy:d,create:r,determinant:v,equals:m,equalsApproximately:p,fromMat4:a,fromQuat:o,get3DScaling:D,getAxis:w,getScaling:E,getTranslation:C,identity:h,inverse:_,invert:y,mul:x,mulScalar:l,multiply:b,multiplyScalar:c,negate:s,rotate:j,rotateX:N,rotateY:F,rotateZ:ee,rotation:A,rotationX:M,rotationY:P,rotationZ:I,scale:L,scale3D:z,scaling:te,scaling3D:R,set:i,setAxis:T,setTranslation:S,translate:k,translation:O,transpose:g,uniformScale:re,uniformScale3D:ie,uniformScaling:ne,uniformScaling3D:B}}var Nn=new Map;function Pn(e){let t=Nn.get(e);return t||(t=Mn(e),Nn.set(e,t)),t}function Fn(e){let t=jn(e);function n(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){let _=new e(16);return t!==void 0&&(_[0]=t,n!==void 0&&(_[1]=n,r!==void 0&&(_[2]=r,i!==void 0&&(_[3]=i,a!==void 0&&(_[4]=a,o!==void 0&&(_[5]=o,s!==void 0&&(_[6]=s,c!==void 0&&(_[7]=c,l!==void 0&&(_[8]=l,u!==void 0&&(_[9]=u,d!==void 0&&(_[10]=d,f!==void 0&&(_[11]=f,p!==void 0&&(_[12]=p,m!==void 0&&(_[13]=m,h!==void 0&&(_[14]=h,g!==void 0&&(_[15]=g)))))))))))))))),_}function r(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g,_){let v=_??new e(16);return v[0]=t,v[1]=n,v[2]=r,v[3]=i,v[4]=a,v[5]=o,v[6]=s,v[7]=c,v[8]=l,v[9]=u,v[10]=d,v[11]=f,v[12]=p,v[13]=m,v[14]=h,v[15]=g,v}function i(t,n){let r=n??new e(16);return r[0]=t[0],r[1]=t[1],r[2]=t[2],r[3]=0,r[4]=t[4],r[5]=t[5],r[6]=t[6],r[7]=0,r[8]=t[8],r[9]=t[9],r[10]=t[10],r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,r}function a(t,n){let r=n??new e(16),i=t[0],a=t[1],o=t[2],s=t[3],c=i+i,l=a+a,u=o+o,d=i*c,f=a*c,p=a*l,m=o*c,h=o*l,g=o*u,_=s*c,v=s*l,y=s*u;return r[0]=1-p-g,r[1]=f+y,r[2]=m-v,r[3]=0,r[4]=f-y,r[5]=1-d-g,r[6]=h+_,r[7]=0,r[8]=m+v,r[9]=h-_,r[10]=1-d-p,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,r}function o(t,n){let r=n??new e(16);return r[0]=-t[0],r[1]=-t[1],r[2]=-t[2],r[3]=-t[3],r[4]=-t[4],r[5]=-t[5],r[6]=-t[6],r[7]=-t[7],r[8]=-t[8],r[9]=-t[9],r[10]=-t[10],r[11]=-t[11],r[12]=-t[12],r[13]=-t[13],r[14]=-t[14],r[15]=-t[15],r}function s(t,n,r){let i=r??new e(16);return i[0]=t[0]+n[0],i[1]=t[1]+n[1],i[2]=t[2]+n[2],i[3]=t[3]+n[3],i[4]=t[4]+n[4],i[5]=t[5]+n[5],i[6]=t[6]+n[6],i[7]=t[7]+n[7],i[8]=t[8]+n[8],i[9]=t[9]+n[9],i[10]=t[10]+n[10],i[11]=t[11]+n[11],i[12]=t[12]+n[12],i[13]=t[13]+n[13],i[14]=t[14]+n[14],i[15]=t[15]+n[15],i}function c(t,n,r){let i=r??new e(16);return i[0]=t[0]*n,i[1]=t[1]*n,i[2]=t[2]*n,i[3]=t[3]*n,i[4]=t[4]*n,i[5]=t[5]*n,i[6]=t[6]*n,i[7]=t[7]*n,i[8]=t[8]*n,i[9]=t[9]*n,i[10]=t[10]*n,i[11]=t[11]*n,i[12]=t[12]*n,i[13]=t[13]*n,i[14]=t[14]*n,i[15]=t[15]*n,i}let l=c;function u(t,n){let r=n??new e(16);return r[0]=t[0],r[1]=t[1],r[2]=t[2],r[3]=t[3],r[4]=t[4],r[5]=t[5],r[6]=t[6],r[7]=t[7],r[8]=t[8],r[9]=t[9],r[10]=t[10],r[11]=t[11],r[12]=t[12],r[13]=t[13],r[14]=t[14],r[15]=t[15],r}let d=u;function f(e,t){return Math.abs(e[0]-t[0])<J&&Math.abs(e[1]-t[1])<J&&Math.abs(e[2]-t[2])<J&&Math.abs(e[3]-t[3])<J&&Math.abs(e[4]-t[4])<J&&Math.abs(e[5]-t[5])<J&&Math.abs(e[6]-t[6])<J&&Math.abs(e[7]-t[7])<J&&Math.abs(e[8]-t[8])<J&&Math.abs(e[9]-t[9])<J&&Math.abs(e[10]-t[10])<J&&Math.abs(e[11]-t[11])<J&&Math.abs(e[12]-t[12])<J&&Math.abs(e[13]-t[13])<J&&Math.abs(e[14]-t[14])<J&&Math.abs(e[15]-t[15])<J}function p(e,t){return e[0]===t[0]&&e[1]===t[1]&&e[2]===t[2]&&e[3]===t[3]&&e[4]===t[4]&&e[5]===t[5]&&e[6]===t[6]&&e[7]===t[7]&&e[8]===t[8]&&e[9]===t[9]&&e[10]===t[10]&&e[11]===t[11]&&e[12]===t[12]&&e[13]===t[13]&&e[14]===t[14]&&e[15]===t[15]}function m(t){let n=t??new e(16);return n[0]=1,n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=1,n[6]=0,n[7]=0,n[8]=0,n[9]=0,n[10]=1,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n}function h(t,n){let r=n??new e(16);if(r===t){let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,r}let i=t[0],a=t[1],o=t[2],s=t[3],c=t[4],l=t[5],u=t[6],d=t[7],f=t[8],p=t[9],m=t[10],h=t[11],g=t[12],_=t[13],v=t[14],y=t[15];return r[0]=i,r[1]=c,r[2]=f,r[3]=g,r[4]=a,r[5]=l,r[6]=p,r[7]=_,r[8]=o,r[9]=u,r[10]=m,r[11]=v,r[12]=s,r[13]=d,r[14]=h,r[15]=y,r}function g(t,n){let r=n??new e(16),i=t[0],a=t[1],o=t[2],s=t[3],c=t[4],l=t[5],u=t[6],d=t[7],f=t[8],p=t[9],m=t[10],h=t[11],g=t[12],_=t[13],v=t[14],y=t[15],b=m*y,x=v*h,S=u*y,C=v*d,w=u*h,T=m*d,E=o*y,D=v*s,O=o*h,k=m*s,A=o*d,j=u*s,M=f*_,N=g*p,P=c*_,F=g*l,I=c*p,ee=f*l,te=i*_,L=g*a,R=i*p,z=f*a,ne=i*l,re=c*a,B=b*l+C*p+w*_-(x*l+S*p+T*_),ie=x*a+E*p+k*_-(b*a+D*p+O*_),ae=S*a+D*l+A*_-(C*a+E*l+j*_),oe=T*a+O*l+j*p-(w*a+k*l+A*p),se=1/(i*B+c*ie+f*ae+g*oe);return r[0]=se*B,r[1]=se*ie,r[2]=se*ae,r[3]=se*oe,r[4]=se*(x*c+S*f+T*g-(b*c+C*f+w*g)),r[5]=se*(b*i+D*f+O*g-(x*i+E*f+k*g)),r[6]=se*(C*i+E*c+j*g-(S*i+D*c+A*g)),r[7]=se*(w*i+k*c+A*f-(T*i+O*c+j*f)),r[8]=se*(M*d+F*h+I*y-(N*d+P*h+ee*y)),r[9]=se*(N*s+te*h+z*y-(M*s+L*h+R*y)),r[10]=se*(P*s+L*d+ne*y-(F*s+te*d+re*y)),r[11]=se*(ee*s+R*d+re*h-(I*s+z*d+ne*h)),r[12]=se*(P*m+ee*v+N*u-(I*v+M*u+F*m)),r[13]=se*(R*v+M*o+L*m-(te*m+z*v+N*o)),r[14]=se*(te*u+re*v+F*o-(ne*v+P*o+L*u)),r[15]=se*(ne*m+I*o+z*u-(R*u+re*m+ee*o)),r}function _(e){let t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=d*g,v=h*f,y=s*g,b=h*c,x=s*f,S=d*c,C=r*g,w=h*i,T=r*f,E=d*i,D=r*c,O=s*i,k=_*o+b*u+x*m-(v*o+y*u+S*m),A=v*n+C*u+E*m-(_*n+w*u+T*m),j=y*n+w*o+D*m-(b*n+C*o+O*m),M=S*n+T*o+O*u-(x*n+E*o+D*u);return t*k+a*A+l*j+p*M}let v=g;function y(t,n,r){let i=r??new e(16),a=t[0],o=t[1],s=t[2],c=t[3],l=t[4],u=t[5],d=t[6],f=t[7],p=t[8],m=t[9],h=t[10],g=t[11],_=t[12],v=t[13],y=t[14],b=t[15],x=n[0],S=n[1],C=n[2],w=n[3],T=n[4],E=n[5],D=n[6],O=n[7],k=n[8],A=n[9],j=n[10],M=n[11],N=n[12],P=n[13],F=n[14],I=n[15];return i[0]=a*x+l*S+p*C+_*w,i[1]=o*x+u*S+m*C+v*w,i[2]=s*x+d*S+h*C+y*w,i[3]=c*x+f*S+g*C+b*w,i[4]=a*T+l*E+p*D+_*O,i[5]=o*T+u*E+m*D+v*O,i[6]=s*T+d*E+h*D+y*O,i[7]=c*T+f*E+g*D+b*O,i[8]=a*k+l*A+p*j+_*M,i[9]=o*k+u*A+m*j+v*M,i[10]=s*k+d*A+h*j+y*M,i[11]=c*k+f*A+g*j+b*M,i[12]=a*N+l*P+p*F+_*I,i[13]=o*N+u*P+m*F+v*I,i[14]=s*N+d*P+h*F+y*I,i[15]=c*N+f*P+g*F+b*I,i}let b=y;function x(e,t,n){let r=n??m();return e!==r&&(r[0]=e[0],r[1]=e[1],r[2]=e[2],r[3]=e[3],r[4]=e[4],r[5]=e[5],r[6]=e[6],r[7]=e[7],r[8]=e[8],r[9]=e[9],r[10]=e[10],r[11]=e[11]),r[12]=t[0],r[13]=t[1],r[14]=t[2],r[15]=1,r}function S(e,n){let r=n??t.create();return r[0]=e[12],r[1]=e[13],r[2]=e[14],r}function C(e,n,r){let i=r??t.create(),a=n*4;return i[0]=e[a+0],i[1]=e[a+1],i[2]=e[a+2],i}function w(e,t,n,r){let i=r===e?r:u(e,r),a=n*4;return i[a+0]=t[0],i[a+1]=t[1],i[a+2]=t[2],i}function T(e,n){let r=n??t.create(),i=e[0],a=e[1],o=e[2],s=e[4],c=e[5],l=e[6],u=e[8],d=e[9],f=e[10];return r[0]=Math.sqrt(i*i+a*a+o*o),r[1]=Math.sqrt(s*s+c*c+l*l),r[2]=Math.sqrt(u*u+d*d+f*f),r}function E(t,n,r,i,a){let o=a??new e(16),s=Math.tan(Math.PI*.5-.5*t);if(o[0]=s/n,o[1]=0,o[2]=0,o[3]=0,o[4]=0,o[5]=s,o[6]=0,o[7]=0,o[8]=0,o[9]=0,o[11]=-1,o[12]=0,o[13]=0,o[15]=0,Number.isFinite(i)){let e=1/(r-i);o[10]=i*e,o[14]=i*r*e}else o[10]=-1,o[14]=-r;return o}function D(t,n,r,i=1/0,a){let o=a??new e(16),s=1/Math.tan(t*.5);if(o[0]=s/n,o[1]=0,o[2]=0,o[3]=0,o[4]=0,o[5]=s,o[6]=0,o[7]=0,o[8]=0,o[9]=0,o[11]=-1,o[12]=0,o[13]=0,o[15]=0,i===1/0)o[10]=0,o[14]=r;else{let e=1/(i-r);o[10]=r*e,o[14]=i*r*e}return o}function O(t,n,r,i,a,o,s){let c=s??new e(16);return c[0]=2/(n-t),c[1]=0,c[2]=0,c[3]=0,c[4]=0,c[5]=2/(i-r),c[6]=0,c[7]=0,c[8]=0,c[9]=0,c[10]=1/(a-o),c[11]=0,c[12]=(n+t)/(t-n),c[13]=(i+r)/(r-i),c[14]=a/(a-o),c[15]=1,c}function k(t,n,r,i,a,o,s){let c=s??new e(16),l=n-t,u=i-r,d=a-o;return c[0]=2*a/l,c[1]=0,c[2]=0,c[3]=0,c[4]=0,c[5]=2*a/u,c[6]=0,c[7]=0,c[8]=(t+n)/l,c[9]=(i+r)/u,c[10]=o/d,c[11]=-1,c[12]=0,c[13]=0,c[14]=a*o/d,c[15]=0,c}function A(t,n,r,i,a,o=1/0,s){let c=s??new e(16),l=n-t,u=i-r;if(c[0]=2*a/l,c[1]=0,c[2]=0,c[3]=0,c[4]=0,c[5]=2*a/u,c[6]=0,c[7]=0,c[8]=(t+n)/l,c[9]=(i+r)/u,c[11]=-1,c[12]=0,c[13]=0,c[15]=0,o===1/0)c[10]=0,c[14]=a;else{let e=1/(o-a);c[10]=a*e,c[14]=o*a*e}return c}let j=t.create(),M=t.create(),N=t.create();function P(n,r,i,a){let o=a??new e(16);return t.normalize(t.subtract(r,n,N),N),t.normalize(t.cross(i,N,j),j),t.normalize(t.cross(N,j,M),M),o[0]=j[0],o[1]=j[1],o[2]=j[2],o[3]=0,o[4]=M[0],o[5]=M[1],o[6]=M[2],o[7]=0,o[8]=N[0],o[9]=N[1],o[10]=N[2],o[11]=0,o[12]=n[0],o[13]=n[1],o[14]=n[2],o[15]=1,o}function F(n,r,i,a){let o=a??new e(16);return t.normalize(t.subtract(n,r,N),N),t.normalize(t.cross(i,N,j),j),t.normalize(t.cross(N,j,M),M),o[0]=j[0],o[1]=j[1],o[2]=j[2],o[3]=0,o[4]=M[0],o[5]=M[1],o[6]=M[2],o[7]=0,o[8]=N[0],o[9]=N[1],o[10]=N[2],o[11]=0,o[12]=n[0],o[13]=n[1],o[14]=n[2],o[15]=1,o}function I(n,r,i,a){let o=a??new e(16);return t.normalize(t.subtract(n,r,N),N),t.normalize(t.cross(i,N,j),j),t.normalize(t.cross(N,j,M),M),o[0]=j[0],o[1]=M[0],o[2]=N[0],o[3]=0,o[4]=j[1],o[5]=M[1],o[6]=N[1],o[7]=0,o[8]=j[2],o[9]=M[2],o[10]=N[2],o[11]=0,o[12]=-(j[0]*n[0]+j[1]*n[1]+j[2]*n[2]),o[13]=-(M[0]*n[0]+M[1]*n[1]+M[2]*n[2]),o[14]=-(N[0]*n[0]+N[1]*n[1]+N[2]*n[2]),o[15]=1,o}function ee(t,n){let r=n??new e(16);return r[0]=1,r[1]=0,r[2]=0,r[3]=0,r[4]=0,r[5]=1,r[6]=0,r[7]=0,r[8]=0,r[9]=0,r[10]=1,r[11]=0,r[12]=t[0],r[13]=t[1],r[14]=t[2],r[15]=1,r}function te(t,n,r){let i=r??new e(16),a=n[0],o=n[1],s=n[2],c=t[0],l=t[1],u=t[2],d=t[3],f=t[4],p=t[5],m=t[6],h=t[7],g=t[8],_=t[9],v=t[10],y=t[11],b=t[12],x=t[13],S=t[14],C=t[15];return t!==i&&(i[0]=c,i[1]=l,i[2]=u,i[3]=d,i[4]=f,i[5]=p,i[6]=m,i[7]=h,i[8]=g,i[9]=_,i[10]=v,i[11]=y),i[12]=c*a+f*o+g*s+b,i[13]=l*a+p*o+_*s+x,i[14]=u*a+m*o+v*s+S,i[15]=d*a+h*o+y*s+C,i}function L(t,n){let r=n??new e(16),i=Math.cos(t),a=Math.sin(t);return r[0]=1,r[1]=0,r[2]=0,r[3]=0,r[4]=0,r[5]=i,r[6]=a,r[7]=0,r[8]=0,r[9]=-a,r[10]=i,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,r}function R(t,n,r){let i=r??new e(16),a=t[4],o=t[5],s=t[6],c=t[7],l=t[8],u=t[9],d=t[10],f=t[11],p=Math.cos(n),m=Math.sin(n);return i[4]=p*a+m*l,i[5]=p*o+m*u,i[6]=p*s+m*d,i[7]=p*c+m*f,i[8]=p*l-m*a,i[9]=p*u-m*o,i[10]=p*d-m*s,i[11]=p*f-m*c,t!==i&&(i[0]=t[0],i[1]=t[1],i[2]=t[2],i[3]=t[3],i[12]=t[12],i[13]=t[13],i[14]=t[14],i[15]=t[15]),i}function z(t,n){let r=n??new e(16),i=Math.cos(t),a=Math.sin(t);return r[0]=i,r[1]=0,r[2]=-a,r[3]=0,r[4]=0,r[5]=1,r[6]=0,r[7]=0,r[8]=a,r[9]=0,r[10]=i,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,r}function ne(t,n,r){let i=r??new e(16),a=t[0],o=t[1],s=t[2],c=t[3],l=t[8],u=t[9],d=t[10],f=t[11],p=Math.cos(n),m=Math.sin(n);return i[0]=p*a-m*l,i[1]=p*o-m*u,i[2]=p*s-m*d,i[3]=p*c-m*f,i[8]=p*l+m*a,i[9]=p*u+m*o,i[10]=p*d+m*s,i[11]=p*f+m*c,t!==i&&(i[4]=t[4],i[5]=t[5],i[6]=t[6],i[7]=t[7],i[12]=t[12],i[13]=t[13],i[14]=t[14],i[15]=t[15]),i}function re(t,n){let r=n??new e(16),i=Math.cos(t),a=Math.sin(t);return r[0]=i,r[1]=a,r[2]=0,r[3]=0,r[4]=-a,r[5]=i,r[6]=0,r[7]=0,r[8]=0,r[9]=0,r[10]=1,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,r}function B(t,n,r){let i=r??new e(16),a=t[0],o=t[1],s=t[2],c=t[3],l=t[4],u=t[5],d=t[6],f=t[7],p=Math.cos(n),m=Math.sin(n);return i[0]=p*a+m*l,i[1]=p*o+m*u,i[2]=p*s+m*d,i[3]=p*c+m*f,i[4]=p*l-m*a,i[5]=p*u-m*o,i[6]=p*d-m*s,i[7]=p*f-m*c,t!==i&&(i[8]=t[8],i[9]=t[9],i[10]=t[10],i[11]=t[11],i[12]=t[12],i[13]=t[13],i[14]=t[14],i[15]=t[15]),i}function ie(t,n,r){let i=r??new e(16),a=t[0],o=t[1],s=t[2],c=Math.sqrt(a*a+o*o+s*s);a/=c,o/=c,s/=c;let l=a*a,u=o*o,d=s*s,f=Math.cos(n),p=Math.sin(n),m=1-f;return i[0]=l+(1-l)*f,i[1]=a*o*m+s*p,i[2]=a*s*m-o*p,i[3]=0,i[4]=a*o*m-s*p,i[5]=u+(1-u)*f,i[6]=o*s*m+a*p,i[7]=0,i[8]=a*s*m+o*p,i[9]=o*s*m-a*p,i[10]=d+(1-d)*f,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,i}let ae=ie;function oe(t,n,r,i){let a=i??new e(16),o=n[0],s=n[1],c=n[2],l=Math.sqrt(o*o+s*s+c*c);o/=l,s/=l,c/=l;let u=o*o,d=s*s,f=c*c,p=Math.cos(r),m=Math.sin(r),h=1-p,g=u+(1-u)*p,_=o*s*h+c*m,v=o*c*h-s*m,y=o*s*h-c*m,b=d+(1-d)*p,x=s*c*h+o*m,S=o*c*h+s*m,C=s*c*h-o*m,w=f+(1-f)*p,T=t[0],E=t[1],D=t[2],O=t[3],k=t[4],A=t[5],j=t[6],M=t[7],N=t[8],P=t[9],F=t[10],I=t[11];return a[0]=g*T+_*k+v*N,a[1]=g*E+_*A+v*P,a[2]=g*D+_*j+v*F,a[3]=g*O+_*M+v*I,a[4]=y*T+b*k+x*N,a[5]=y*E+b*A+x*P,a[6]=y*D+b*j+x*F,a[7]=y*O+b*M+x*I,a[8]=S*T+C*k+w*N,a[9]=S*E+C*A+w*P,a[10]=S*D+C*j+w*F,a[11]=S*O+C*M+w*I,t!==a&&(a[12]=t[12],a[13]=t[13],a[14]=t[14],a[15]=t[15]),a}let se=oe;function V(t,n){let r=n??new e(16);return r[0]=t[0],r[1]=0,r[2]=0,r[3]=0,r[4]=0,r[5]=t[1],r[6]=0,r[7]=0,r[8]=0,r[9]=0,r[10]=t[2],r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,r}function ce(t,n,r){let i=r??new e(16),a=n[0],o=n[1],s=n[2];return i[0]=a*t[0],i[1]=a*t[1],i[2]=a*t[2],i[3]=a*t[3],i[4]=o*t[4],i[5]=o*t[5],i[6]=o*t[6],i[7]=o*t[7],i[8]=s*t[8],i[9]=s*t[9],i[10]=s*t[10],i[11]=s*t[11],t!==i&&(i[12]=t[12],i[13]=t[13],i[14]=t[14],i[15]=t[15]),i}function le(t,n){let r=n??new e(16);return r[0]=t,r[1]=0,r[2]=0,r[3]=0,r[4]=0,r[5]=t,r[6]=0,r[7]=0,r[8]=0,r[9]=0,r[10]=t,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,r}function ue(t,n,r){let i=r??new e(16);return i[0]=n*t[0],i[1]=n*t[1],i[2]=n*t[2],i[3]=n*t[3],i[4]=n*t[4],i[5]=n*t[5],i[6]=n*t[6],i[7]=n*t[7],i[8]=n*t[8],i[9]=n*t[9],i[10]=n*t[10],i[11]=n*t[11],t!==i&&(i[12]=t[12],i[13]=t[13],i[14]=t[14],i[15]=t[15]),i}return{add:s,aim:P,axisRotate:oe,axisRotation:ie,cameraAim:F,clone:d,copy:u,create:n,determinant:_,equals:p,equalsApproximately:f,fromMat3:i,fromQuat:a,frustum:k,frustumReverseZ:A,getAxis:C,getScaling:T,getTranslation:S,identity:m,inverse:g,invert:v,lookAt:I,mul:b,mulScalar:l,multiply:y,multiplyScalar:c,negate:o,ortho:O,perspective:E,perspectiveReverseZ:D,rotate:se,rotateX:R,rotateY:ne,rotateZ:B,rotation:ae,rotationX:L,rotationY:z,rotationZ:re,scale:ce,scaling:V,set:r,setAxis:w,setTranslation:x,translate:te,translation:ee,transpose:h,uniformScale:ue,uniformScaling:le}}var In=new Map;function Ln(e){let t=In.get(e);return t||(t=Fn(e),In.set(e,t)),t}function Rn(e){let t=jn(e);function n(t,n,r,i){let a=new e(4);return t!==void 0&&(a[0]=t,n!==void 0&&(a[1]=n,r!==void 0&&(a[2]=r,i!==void 0&&(a[3]=i)))),a}let r=n;function i(t,n,r,i,a){let o=a??new e(4);return o[0]=t,o[1]=n,o[2]=r,o[3]=i,o}function a(t,n,r){let i=r??new e(4),a=n*.5,o=Math.sin(a);return i[0]=o*t[0],i[1]=o*t[1],i[2]=o*t[2],i[3]=Math.cos(a),i}function o(e,n){let r=n??t.create(3),i=Math.acos(e[3])*2,a=Math.sin(i*.5);return a>J?(r[0]=e[0]/a,r[1]=e[1]/a,r[2]=e[2]/a):(r[0]=1,r[1]=0,r[2]=0),{angle:i,axis:r}}function s(e,t){let n=E(e,t);return Math.acos(2*n*n-1)}function c(t,n,r){let i=r??new e(4),a=t[0],o=t[1],s=t[2],c=t[3],l=n[0],u=n[1],d=n[2],f=n[3];return i[0]=a*f+c*l+o*d-s*u,i[1]=o*f+c*u+s*l-a*d,i[2]=s*f+c*d+a*u-o*l,i[3]=c*f-a*l-o*u-s*d,i}let l=c;function u(t,n,r){let i=r??new e(4),a=n*.5,o=t[0],s=t[1],c=t[2],l=t[3],u=Math.sin(a),d=Math.cos(a);return i[0]=o*d+l*u,i[1]=s*d+c*u,i[2]=c*d-s*u,i[3]=l*d-o*u,i}function d(t,n,r){let i=r??new e(4),a=n*.5,o=t[0],s=t[1],c=t[2],l=t[3],u=Math.sin(a),d=Math.cos(a);return i[0]=o*d-c*u,i[1]=s*d+l*u,i[2]=c*d+o*u,i[3]=l*d-s*u,i}function f(t,n,r){let i=r??new e(4),a=n*.5,o=t[0],s=t[1],c=t[2],l=t[3],u=Math.sin(a),d=Math.cos(a);return i[0]=o*d+s*u,i[1]=s*d-o*u,i[2]=c*d+l*u,i[3]=l*d-c*u,i}function p(t,n,r,i){let a=i??new e(4),o=t[0],s=t[1],c=t[2],l=t[3],u=n[0],d=n[1],f=n[2],p=n[3],m=o*u+s*d+c*f+l*p;m<0&&(m=-m,u=-u,d=-d,f=-f,p=-p);let h,g;if(1-m>J){let e=Math.acos(m),t=Math.sin(e);h=Math.sin((1-r)*e)/t,g=Math.sin(r*e)/t}else h=1-r,g=r;return a[0]=h*o+g*u,a[1]=h*s+g*d,a[2]=h*c+g*f,a[3]=h*l+g*p,a}function m(t,n){let r=n??new e(4),i=t[0],a=t[1],o=t[2],s=t[3],c=i*i+a*a+o*o+s*s,l=c?1/c:0;return r[0]=-i*l,r[1]=-a*l,r[2]=-o*l,r[3]=s*l,r}function h(t,n){let r=n??new e(4);return r[0]=-t[0],r[1]=-t[1],r[2]=-t[2],r[3]=t[3],r}function g(t,n){let r=n??new e(4),i=t[0]+t[5]+t[10];if(i>0){let e=Math.sqrt(i+1);r[3]=.5*e;let n=.5/e;r[0]=(t[6]-t[9])*n,r[1]=(t[8]-t[2])*n,r[2]=(t[1]-t[4])*n}else{let e=0;t[5]>t[0]&&(e=1),t[10]>t[e*4+e]&&(e=2);let n=(e+1)%3,i=(e+2)%3,a=Math.sqrt(t[e*4+e]-t[n*4+n]-t[i*4+i]+1);r[e]=.5*a;let o=.5/a;r[3]=(t[n*4+i]-t[i*4+n])*o,r[n]=(t[n*4+e]+t[e*4+n])*o,r[i]=(t[i*4+e]+t[e*4+i])*o}return r}function _(t,n,r,i,a){let o=a??new e(4),s=t*.5,c=n*.5,l=r*.5,u=Math.sin(s),d=Math.cos(s),f=Math.sin(c),p=Math.cos(c),m=Math.sin(l),h=Math.cos(l);switch(i){case`xyz`:o[0]=u*p*h+d*f*m,o[1]=d*f*h-u*p*m,o[2]=d*p*m+u*f*h,o[3]=d*p*h-u*f*m;break;case`xzy`:o[0]=u*p*h-d*f*m,o[1]=d*f*h-u*p*m,o[2]=d*p*m+u*f*h,o[3]=d*p*h+u*f*m;break;case`yxz`:o[0]=u*p*h+d*f*m,o[1]=d*f*h-u*p*m,o[2]=d*p*m-u*f*h,o[3]=d*p*h+u*f*m;break;case`yzx`:o[0]=u*p*h+d*f*m,o[1]=d*f*h+u*p*m,o[2]=d*p*m-u*f*h,o[3]=d*p*h-u*f*m;break;case`zxy`:o[0]=u*p*h-d*f*m,o[1]=d*f*h+u*p*m,o[2]=d*p*m+u*f*h,o[3]=d*p*h-u*f*m;break;case`zyx`:o[0]=u*p*h-d*f*m,o[1]=d*f*h+u*p*m,o[2]=d*p*m-u*f*h,o[3]=d*p*h+u*f*m;break;default:throw Error(`Unknown rotation order: ${i}`)}return o}function v(t,n){let r=n??new e(4);return r[0]=t[0],r[1]=t[1],r[2]=t[2],r[3]=t[3],r}let y=v;function b(t,n,r){let i=r??new e(4);return i[0]=t[0]+n[0],i[1]=t[1]+n[1],i[2]=t[2]+n[2],i[3]=t[3]+n[3],i}function x(t,n,r){let i=r??new e(4);return i[0]=t[0]-n[0],i[1]=t[1]-n[1],i[2]=t[2]-n[2],i[3]=t[3]-n[3],i}let S=x;function C(t,n,r){let i=r??new e(4);return i[0]=t[0]*n,i[1]=t[1]*n,i[2]=t[2]*n,i[3]=t[3]*n,i}let w=C;function T(t,n,r){let i=r??new e(4);return i[0]=t[0]/n,i[1]=t[1]/n,i[2]=t[2]/n,i[3]=t[3]/n,i}function E(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+e[3]*t[3]}function D(t,n,r,i){let a=i??new e(4);return a[0]=t[0]+r*(n[0]-t[0]),a[1]=t[1]+r*(n[1]-t[1]),a[2]=t[2]+r*(n[2]-t[2]),a[3]=t[3]+r*(n[3]-t[3]),a}function O(e){let t=e[0],n=e[1],r=e[2],i=e[3];return Math.sqrt(t*t+n*n+r*r+i*i)}let k=O;function A(e){let t=e[0],n=e[1],r=e[2],i=e[3];return t*t+n*n+r*r+i*i}let j=A;function M(t,n){let r=n??new e(4),i=t[0],a=t[1],o=t[2],s=t[3],c=Math.sqrt(i*i+a*a+o*o+s*s);return c>1e-5?(r[0]=i/c,r[1]=a/c,r[2]=o/c,r[3]=s/c):(r[0]=0,r[1]=0,r[2]=0,r[3]=1),r}function N(e,t){return Math.abs(e[0]-t[0])<J&&Math.abs(e[1]-t[1])<J&&Math.abs(e[2]-t[2])<J&&Math.abs(e[3]-t[3])<J}function P(e,t){return e[0]===t[0]&&e[1]===t[1]&&e[2]===t[2]&&e[3]===t[3]}function F(t){let n=t??new e(4);return n[0]=0,n[1]=0,n[2]=0,n[3]=1,n}let I=t.create(),ee=t.create(),te=t.create();function L(n,r,i){let o=i??new e(4),s=t.dot(n,r);return s<-.999999?(t.cross(ee,n,I),t.len(I)<1e-6&&t.cross(te,n,I),t.normalize(I,I),a(I,Math.PI,o),o):s>.999999?(o[0]=0,o[1]=0,o[2]=0,o[3]=1,o):(t.cross(n,r,I),o[0]=I[0],o[1]=I[1],o[2]=I[2],o[3]=1+s,M(o,o))}let R=new e(4),z=new e(4);function ne(t,n,r,i,a,o){let s=o??new e(4);return p(t,i,a,R),p(n,r,a,z),p(R,z,2*a*(1-a),s),s}return{create:n,fromValues:r,set:i,fromAxisAngle:a,toAxisAngle:o,angle:s,multiply:c,mul:l,rotateX:u,rotateY:d,rotateZ:f,slerp:p,inverse:m,conjugate:h,fromMat:g,fromEuler:_,copy:v,clone:y,add:b,subtract:x,sub:S,mulScalar:C,scale:w,divScalar:T,dot:E,lerp:D,length:O,len:k,lengthSq:A,lenSq:j,normalize:M,equalsApproximately:N,equals:P,identity:F,rotationTo:L,sqlerp:ne}}var zn=new Map;function Bn(e){let t=zn.get(e);return t||(t=Rn(e),zn.set(e,t)),t}function Vn(e){function t(t,n,r,i){let a=new e(4);return t!==void 0&&(a[0]=t,n!==void 0&&(a[1]=n,r!==void 0&&(a[2]=r,i!==void 0&&(a[3]=i)))),a}let n=t;function r(t,n,r,i,a){let o=a??new e(4);return o[0]=t,o[1]=n,o[2]=r,o[3]=i,o}function i(t,n){let r=n??new e(4);return r[0]=Math.ceil(t[0]),r[1]=Math.ceil(t[1]),r[2]=Math.ceil(t[2]),r[3]=Math.ceil(t[3]),r}function a(t,n){let r=n??new e(4);return r[0]=Math.floor(t[0]),r[1]=Math.floor(t[1]),r[2]=Math.floor(t[2]),r[3]=Math.floor(t[3]),r}function o(t,n){let r=n??new e(4);return r[0]=Math.round(t[0]),r[1]=Math.round(t[1]),r[2]=Math.round(t[2]),r[3]=Math.round(t[3]),r}function s(t,n=0,r=1,i){let a=i??new e(4);return a[0]=Math.min(r,Math.max(n,t[0])),a[1]=Math.min(r,Math.max(n,t[1])),a[2]=Math.min(r,Math.max(n,t[2])),a[3]=Math.min(r,Math.max(n,t[3])),a}function c(t,n,r){let i=r??new e(4);return i[0]=t[0]+n[0],i[1]=t[1]+n[1],i[2]=t[2]+n[2],i[3]=t[3]+n[3],i}function l(t,n,r,i){let a=i??new e(4);return a[0]=t[0]+n[0]*r,a[1]=t[1]+n[1]*r,a[2]=t[2]+n[2]*r,a[3]=t[3]+n[3]*r,a}function u(t,n,r){let i=r??new e(4);return i[0]=t[0]-n[0],i[1]=t[1]-n[1],i[2]=t[2]-n[2],i[3]=t[3]-n[3],i}let d=u;function f(e,t){return Math.abs(e[0]-t[0])<J&&Math.abs(e[1]-t[1])<J&&Math.abs(e[2]-t[2])<J&&Math.abs(e[3]-t[3])<J}function p(e,t){return e[0]===t[0]&&e[1]===t[1]&&e[2]===t[2]&&e[3]===t[3]}function m(t,n,r,i){let a=i??new e(4);return a[0]=t[0]+r*(n[0]-t[0]),a[1]=t[1]+r*(n[1]-t[1]),a[2]=t[2]+r*(n[2]-t[2]),a[3]=t[3]+r*(n[3]-t[3]),a}function h(t,n,r,i){let a=i??new e(4);return a[0]=t[0]+r[0]*(n[0]-t[0]),a[1]=t[1]+r[1]*(n[1]-t[1]),a[2]=t[2]+r[2]*(n[2]-t[2]),a[3]=t[3]+r[3]*(n[3]-t[3]),a}function g(t,n,r){let i=r??new e(4);return i[0]=Math.max(t[0],n[0]),i[1]=Math.max(t[1],n[1]),i[2]=Math.max(t[2],n[2]),i[3]=Math.max(t[3],n[3]),i}function _(t,n,r){let i=r??new e(4);return i[0]=Math.min(t[0],n[0]),i[1]=Math.min(t[1],n[1]),i[2]=Math.min(t[2],n[2]),i[3]=Math.min(t[3],n[3]),i}function v(t,n,r){let i=r??new e(4);return i[0]=t[0]*n,i[1]=t[1]*n,i[2]=t[2]*n,i[3]=t[3]*n,i}let y=v;function b(t,n,r){let i=r??new e(4);return i[0]=t[0]/n,i[1]=t[1]/n,i[2]=t[2]/n,i[3]=t[3]/n,i}function x(t,n){let r=n??new e(4);return r[0]=1/t[0],r[1]=1/t[1],r[2]=1/t[2],r[3]=1/t[3],r}let S=x;function C(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+e[3]*t[3]}function w(e){let t=e[0],n=e[1],r=e[2],i=e[3];return Math.sqrt(t*t+n*n+r*r+i*i)}let T=w;function E(e){let t=e[0],n=e[1],r=e[2],i=e[3];return t*t+n*n+r*r+i*i}let D=E;function O(e,t){let n=e[0]-t[0],r=e[1]-t[1],i=e[2]-t[2],a=e[3]-t[3];return Math.sqrt(n*n+r*r+i*i+a*a)}let k=O;function A(e,t){let n=e[0]-t[0],r=e[1]-t[1],i=e[2]-t[2],a=e[3]-t[3];return n*n+r*r+i*i+a*a}let j=A;function M(t,n){let r=n??new e(4),i=t[0],a=t[1],o=t[2],s=t[3],c=i*i+a*a+o*o+s*s,l=c>0?1/Math.sqrt(c):1;return r[0]=i*l,r[1]=a*l,r[2]=o*l,r[3]=s*l,r}function N(t,n){let r=n??new e(4);return r[0]=-t[0],r[1]=-t[1],r[2]=-t[2],r[3]=-t[3],r}function P(t,n){let r=n??new e(4);return r[0]=t[0],r[1]=t[1],r[2]=t[2],r[3]=t[3],r}let F=P;function I(t,n,r){let i=r??new e(4);return i[0]=t[0]*n[0],i[1]=t[1]*n[1],i[2]=t[2]*n[2],i[3]=t[3]*n[3],i}let ee=I;function te(t,n,r){let i=r??new e(4);return i[0]=t[0]/n[0],i[1]=t[1]/n[1],i[2]=t[2]/n[2],i[3]=t[3]/n[3],i}let L=te;function R(t){let n=t??new e(4);return n[0]=0,n[1]=0,n[2]=0,n[3]=0,n}function z(t,n,r){let i=r??new e(4),a=t[0],o=t[1],s=t[2],c=t[3];return i[0]=n[0]*a+n[4]*o+n[8]*s+n[12]*c,i[1]=n[1]*a+n[5]*o+n[9]*s+n[13]*c,i[2]=n[2]*a+n[6]*o+n[10]*s+n[14]*c,i[3]=n[3]*a+n[7]*o+n[11]*s+n[15]*c,i}function ne(t,n,r){let i=r??new e(4);return M(t,i),v(i,n,i)}function re(t,n,r){let i=r??new e(4);return w(t)>n?ne(t,n,i):P(t,i)}function B(t,n,r){return m(t,n,.5,r??new e(4))}return{create:t,fromValues:n,set:r,ceil:i,floor:a,round:o,clamp:s,add:c,addScaled:l,subtract:u,sub:d,equalsApproximately:f,equals:p,lerp:m,lerpV:h,max:g,min:_,mulScalar:v,scale:y,divScalar:b,inverse:x,invert:S,dot:C,length:w,len:T,lengthSq:E,lenSq:D,distance:O,dist:k,distanceSq:A,distSq:j,normalize:M,negate:N,copy:P,clone:F,multiply:I,mul:ee,divide:te,div:L,zero:R,transformMat4:z,setLength:ne,truncate:re,midpoint:B}}var Hn=new Map;function Un(e){let t=Hn.get(e);return t||(t=Vn(e),Hn.set(e,t)),t}function Wn(e,t,n,r,i,a){return{mat3:Pn(e),mat4:Ln(t),quat:Bn(n),vec2:On(r),vec3:jn(i),vec4:Un(a)}}var{mat3:Gn,mat4:Kn,quat:Y,vec2:qn,vec3:X,vec4:Jn}=Wn(Float32Array,Float32Array,Float32Array,Float32Array,Float32Array,Float32Array),{mat3:Yn,mat4:Xn,quat:Zn,vec2:Qn,vec3:$n,vec4:er}=Wn(Float64Array,Float64Array,Float64Array,Float64Array,Float64Array,Float64Array),{mat3:tr,mat4:nr,quat:rr,vec2:ir,vec3:ar,vec4:or}=Wn(Tn,Array,Array,Array,Array,Array),sr=.28;function cr(e,t,n){let r=Math.min(1,n/.35),i=r*r*(3-2*r);return[i*.018*Math.sin(t),.81-i*.021*Math.cos(2*t-.45),(e?.43:sr)+i*.009*Math.sin(2*t)]}var{PI:lr,sin:ur,cos:dr,min:fr,max:pr,floor:mr}=Math,hr=lr*2,gr=(e,t,n)=>{let r=fr(1,pr(0,(n-e)/(t-e)));return r*r*(3-2*r)},_r=()=>Array.from({length:35},()=>Y.identity()),vr=()=>Array.from({length:35},()=>X.create()),yr=Y.identity(),br=()=>({q:_r(),root:X.create()}),xr=12776;function Sr(e,t,n){return Array.from({length:32},(r,i)=>{let a=br(),o=(t+i*36)*4;a.root.set(e.subarray(o,o+3));for(let t=1;t<n;t++){let n=o+t*4;a.q[t].set(e.subarray(n,n+4))}return a})}function Cr(e,t,n,r){let i=mr(t),a=e[i%32],o=e[(i+1)%32],s=t-i;X.lerp(a.root,o.root,s,n.root);for(let e=1;e<r;e++)Y.slerp(a.q[e],o.q[e],s,n.q[e])}function wr(e,t,n,r){if(!(n<=0)){X.lerp(e.root,t.root,n,e.root);for(let i=1;i<r;i++)Y.slerp(e.q[i],t.q[i],n,e.q[i])}}var Tr=class{locked=!1;x=0;z=0;goal=X.create();update(e,t,n,r,i,a,o,s,c){let l=t[n+4],u=t[n+3],d=dr(u),f=ur(u),p=gr(1,2,i),m=a?gr(3,4,i):0,h=.75-.19*p-.03*m,g=(r/hr+s*.5-h+1.5)%1-.5,_=fr(o?.218-.078*p:.17-.09*p-.03*m,(o?.198:.155)*l/pr(.01,c.cycle)),v=gr(.31-.085*p-.085*m,_,Math.abs(g))*gr(.22,.13,e[1]);if(v<=0||!c.travel||l<=0)return this.locked=!1,0;if(!this.locked){if(g>0)return 0;let r=-g*c.cycle;this.x=t[n]+l*d*e[0]+r*c.dx,this.z=t[n+2]-l*f*e[0]+r*c.dz,this.locked=!0}let y=(this.x-t[n])/l,b=(this.z-t[n+2])/l,x=f*y+d*b,S=o?.195:.17+.06*m,C=pr(0,Math.abs(x)-S),w=fr(.095,C*.55);return X.set(d*y-f*b,e[1]+w,Math.sign(x)*(fr(S,Math.abs(x))+.12*Math.tanh(C/.12)),this.goal),v*gr(.43,.2,X.distance(this.goal,e))}},Er=class{fade=1;hand=X.create();feet=[new Tr,new Tr];phase=0;dx=0;dz=0;travel=!1;cycle=0;travelStep(e,t,n,r,i){let a=t[n]-this.x,o=t[n+2]-this.z,s=Math.hypot(a,o),c=((e-this.phase)/hr+1)%1;if(this.phase=e,r!==this.time){if(this.travel=i&&s>1e-6&&c>1e-6&&c<.5&&r>this.time&&r-this.time<.2,this.travel)this.cycle=fr(5,s/c),this.dx=a/s,this.dz=o/s;else for(let e of this.feet)e.locked=!1}}last=br();previous=br();source=br();velocity=br();time=-1;interval=0;start=-1;duration=0;bank=-1;x=0;z=0;apply(e,t,n,r,i,a){let o=r-this.time;if(o<0||o>.2||Math.hypot(i-this.x,a-this.z)>2||this.bank<0){this.duration=0,this.interval=0;for(let e of this.feet)e.locked=!1}else if(n!==this.bank){this.start=this.time,this.duration=n===6?.06:n===10?.1:.21;let e=this.interval>1e-5?fr(5,this.duration/this.interval):0,r=Y.identity();X.copy(this.last.root,this.source.root),X.scale(X.sub(this.last.root,this.previous.root),e,this.velocity.root);for(let n=1;n<t;n++){Y.copy(this.last.q[n],this.source.q[n]),Y.mul(Y.conjugate(this.previous.q[n],r),this.last.q[n],r);let t=2*Math.acos(fr(1,Math.abs(r[3])));Y.slerp(yr,r,fr(e,.6/pr(1e-6,t)),this.velocity.q[n])}}if(this.fade=1,r<this.start+this.duration&&this.duration>0){let n=(r-this.start)/this.duration,i=this.fade=gr(0,1,n),a=X.addScaled(this.source.root,this.velocity.root,n);X.lerp(a,e.root,i,e.root);let o=Y.identity();for(let r=1;r<t;r++)Y.slerp(yr,this.velocity.q[r],n,o),Y.mul(this.source.q[r],o,o),Y.slerp(o,e.q[r],i,e.q[r])}if(o!==0){let n=this.previous;this.previous=this.last,this.last=n,X.copy(e.root,this.last.root);for(let n=1;n<t;n++)Y.copy(e.q[n],this.last.q[n]);this.interval=o>0&&o<=.2?o:0}this.bank=n,this.time=r,this.x=i,this.z=a}},Dr=new Float32Array([0,0,0,0,1,0,2040,69]),Or=new Float32Array(288),kr=class{joints;hero;n;pivot;delta;position=vr();world=_r();pose=br();next=br();gesture=br();gait=[];clips=new Map;histories=new Map;scratch=X.create();temp=Y.identity();turn=Y.identity();player;right;legs;constructor(e,t,n,r=!1){this.joints=e,this.hero=t,this.player=t&&!r,this.n=e.length,this.pivot=e.map(e=>new Float32Array(e.pivot)),this.delta=e.map((e,t)=>t?X.sub(this.pivot[t],this.pivot[e.parent]):X.create()),this.right=t?13:16,this.legs=t?19:27;let i=t?0:5;for(let e=i;e<i+(this.player?5:4);e++)this.gait.push(Sr(n,e*1152,this.n));this.clips.set(9,Sr(n,(r?4:t?9:10)*1152,this.n));for(let e=6;e<72;e++){let i=(r?5760:xr)+(e+(t?0:72))*1152;n[i*4+3]&&this.clips.set(e,Sr(n,i,this.n))}}seatedThrow(e,t,n=Or,r=0){this.evaluate(n,r,Dr,0,0,void 0,{phase:e,yaw:t});let[i,a,o]=this.position[this.right+3];return{x:i,y:a,z:o}}handAt(e,t){let n=this.histories.get(e);return n?.bank===t?n.hand:void 0}forward(){let{pose:e,world:t,position:n,joints:r,delta:i}=this;X.copy(e.root,n[1]);for(let a=1;a<this.n;a++){let o=r[a].parent;Y.normalize(Y.mul(t[o],e.q[a],t[a]),t[a]),a!==1&&X.add(n[o],X.transformQuat(i[a],t[o],n[a]),n[a])}}reach(e,t,n,r,i=!1,a=i?.003:.026){if(r<=0)return;let{world:o,position:s}=this,c=s[e],l=s[e+1],u=s[t],d=X.distance(c,l),f=X.distance(l,u),p=X.sub(l,c),m=X.sub(u,l),h=X.sub(n,c),g=X.length(h);if(g<1e-5)return;let _=X.scale(h,1/g),v=d+f-a,y=pr(Math.abs(d-f)+1e-4,g<v?g:v+a*(1-Math.exp((v-g)/a))),b=e===8||e===this.legs?1:-1,x=i?X.create(.08*b,0,1):X.create(b*.58,-1,-.55),S=X.addScaled(p,_,-X.dot(_,p)),C=X.addScaled(x,_,-X.dot(_,x));if(i){let e=X.normalize(X.sub(u,c));X.addScaled(p,e,-X.dot(e,p),S),X.transformQuat(S,Y.rotationTo(e,_),S),X.addScaled(S,C,pr(0,.008-X.length(S)),S)}else{let e=X.normalize(X.sub(u,c));X.addScaled(p,e,-X.dot(e,p),S),X.transformQuat(S,Y.rotationTo(e,_),S),X.addScaled(S,C,.02,S)}if(X.lengthSq(S)<1e-9)return;let w=(d*d-f*f+y*y)/(2*y),T=X.addScaled(X.scale(_,w),X.normalize(S),Math.sqrt(pr(0,d*d-w*w))),E=X.sub(X.scale(_,y),T),D=Y.rotationTo(X.normalize(p),X.normalize(T)),O=Y.rotationTo(X.normalize(m),X.normalize(E));if(r<1&&(Y.slerp(yr,D,r,D),Y.slerp(yr,O,r,O)),Y.normalize(Y.mul(D,o[e],o[e]),o[e]),Y.normalize(Y.mul(O,o[e+1],o[e+1]),o[e+1]),!i){for(let t=e+2;t<=e+(this.hero?3:4);t++)Y.mul(O,o[t],o[t]);this.hero||(Y.slerp(o[e+5],Y.slerp(o[e],o[e+1],.5),r,o[e+5]),Y.slerp(o[e+6],Y.slerp(o[e-1],o[e],.83),r,o[e+6]))}let k=i?e+3:e+(this.hero?3:6);for(let t=e+1;t<=k;t++){let e=this.joints[t].parent;X.add(s[e],X.transformQuat(this.delta[t],o[e],s[t]),s[t])}}support(e,t,n,r,i,a){for(let o=0;o<2;o++){let s=this.legs+4*o,c=this.position[s+2];if(a){let e=X.copy(c);e[1]=this.pivot[s+2][1];let t=gr(.065,.012,Math.abs(c[1]-e[1]));t>0&&this.reach(s,s+2,e,t,!0)}if(!e)continue;let l=e.feet[o],u=l.update(c,t,n,r,i,this.player,this.hero&&!this.player,o,e);if(e.travel){let e=gr(1,2,i),t=Math.abs((r/hr+o*.5-(.75-.19*e)+1.5)%1-.5),n=(this.hero&&!this.player?this.pivot[s+2][1]:.099)+.027*gr(.16,.26,t)*(1-e)*gr(.03,.4,i),a=X.lerp(c,l.goal,u);a[1]=pr(a[1],n),X.distanceSq(a,c)>1e-10&&this.reach(s,s+2,a,1,!0)}}}contacts(e,t,n,r,i,a,o){if(e===59){let[e,t,a]=cr(this.player,n,i);for(let n of[8,this.right]){let i=n===8?1:-1;this.reach(n,n+3,X.create(e+i*.122/r,t,a-.012),o,!1,.005)}}if(e<60||e>64||e===61)return;let s=Math.round((n-6.5)*4096),c=Math.round((n-7.5)*8192),l,u=a*o;if(e===60)l=X.create((.012-.12*(t-.5))/r,(.72+s%64*.44/63)/r,(.49+.49*mr(s/64)/63)/r);else if(e===62){let e=gr(.35,.79,t);l=X.create(-.11-.018*ur(t*36)*(1-e),1.068+(-.24+s%64*.42/63)*e+.078*ur(lr*e),.405+(.095+.42*mr(s/64)/63)*e),u*=gr(.05,.32,t)*gr(1,.8,t),this.reach(8,11,X.create(-l[0],l[1],l[2]),u)}else l=X.create(-.12-c%16*.47/15,.744+.65*mr(c%256/16)/15,.4+.75*mr(c/256)/15+.081*ur(t*6*lr)),u*=gr(.08,.28,fr(t,1-t));this.reach(this.right,this.right+3,l,u)}tumble(e,t){let{world:n,position:r}=this,i=e.subarray(t+8,t+11),a=e[t+3];for(let o=1;o<this.n;o++){let s=this.joints[o].name,c=Number(s.endsWith(`L`)),l=0;o>=this.legs?l=1+c+fr(2,(o-this.legs)%4)*2:o===6?l=9:o>=8&&o<(this.hero?17:23)&&!s.startsWith(`clavicle`)&&(l=(s.startsWith(`upper`)||s.startsWith(`axilla`)||s.startsWith(`elbow`)?7:10)+c);let u=t+16*l+4;if(Y.normalize(Y.set(e[u],e[u+1],e[u+2],e[u+3],n[o]),n[o]),o===1){X.transformQuat(X.sub(this.pivot[1],i,r[1]),n[1],r[1]);for(let n=0;n<3;n++)r[1][n]+=e[t+n]/a}else{let e=this.joints[o].parent;X.add(r[e],X.transformQuat(this.delta[o],n[e],r[o]),r[o])}}if(!this.hero)for(let e of[8,16])Y.slerp(n[e],n[e+1],.5,n[e+5]);return a}write(e,t,n,r,i,a){let o=this.temp,s=this.scratch;for(let n=0;n<this.n;n++){let r=this.world[n];X.sub(this.position[n],X.transformQuat(this.pivot[n],r,s),s),Y.set(s[0]*.5,s[1]*.5,s[2]*.5,0,o),Y.mul(o,r,o);let i=t+8*n;e.set(r,i),e.set(o,i+4)}e.set([n,r,i,a],t+280)}wakePose(e,t,n){let{seconds:r,sit:i,pivot:a,push:o,stand:s,travel:c}=t,l=(e,t)=>gr(e,t,r),u=l(.12,.67)-l(.7,1.29),d=l(1.83,2.25)-l(2.32,2.8),f=l(.86,1.41)-l(1.45,2.05),p=l(2.13,2.46),m=1.065-.055*i+.032*ur(lr*a)-.38*p+(this.pivot[1][1]*n-.63)*s;X.set(0,m/n,0,e.root);let h=e.q;Y.rotateX(h[3],.08*u+.28*d,h[3]),Y.rotateX(h[5],.42*u-.18*d+.09*f,h[5]),Y.rotateY(h[6],-.44*f+.26*l(2.29,2.66),h[6]),Y.rotateZ(h[4],.08*ur(lr*a),h[4]);let g=(.6-c)/n,_=e.root[1]-this.pivot[21][1],v=Math.acos(fr(1,Math.hypot(g,_)/.555)),y=-Math.atan2(g,_),b=l(2.31,2.44),x=(e,t,n)=>Y.rotateX(yr,t-n,h[e]);for(let e of[19,23]){let t=e===19?.07:0,n=l(1.51+t,1.99+t),r=ur(lr*l(1.07+t,1.89+t)),i=(-1.55-.23*r+.55*o)*(1-b)+(y-v+.03)*b,a=(-1.51+1.53*n+.12*r)*(1-b)+(y+v-.03)*b;Y.rotateX(yr,i,this.turn),Y.mul(Y.conjugate(h[1],this.temp),this.turn,h[e]),x(e+1,a,i),x(e+2,-1.37*(1-n),a)}}evaluate(e,t,n,r,i,a,o){let s=n[r+4],c=n[r+5],l=n[r+6],u=n[r+7],d=c<0?-c-2*mr(-c/2):c,f=mr(u),p=u-f;if(f===12){let n=this.tumble(e,l*16);this.write(e,t,1,0,.5,n),a!==void 0&&this.histories.delete(a);return}let m=f>=6?mr(l/8):0,h=m/255,g=l-m*8,_=gr(0,.35,d),v=this.player?gr(0,.24,d)+gr(.24,.4,d)+gr(.4,.55,d)+gr(.55,1,d):_+2*gr(.38,1,d),y=mr(v),b=v-y,x=(g/hr%1+1)%1*32,{pose:S,next:C,gesture:w,n:T}=this;Cr(this.gait[y],y===0?((i*.26+p)%1+1)%1*32:x,S,T),b>0&&(Cr(this.gait[y+1],x,C,T),wr(S,C,b,T));let E=f,D=h,O=1,k=0,A=0;if(f===13&&g>=6.5&&(E=g>=7.5?61:60),f===16&&g>=6.5&&(E=g<7.5?62:(Math.round((g-7.5)*8192)>>4&15)>10?64:63),f===26&&g>=7.5&&(E=65),f===27&&g>=7.5&&(E=66,D=(g-7.5)*2),f===57||f===58){let e=Math.round(g*4096),t=(e&63)/63;k=(63-(e>>6&127))*.79/63*gr(.17,1,t),f===57?(E=e&16384?67:e&8192?70:57,O=t):A=.059*ur(i*5.9+p*12)*t}if(g>=6.5&&g<7.5&&[15,26,27].includes(f)){let e=Math.round((g-6.5)*4096);k=((e>>6)-31)*.72/31*h,A=(f===26?-.26:.138)*(e&63)/63*h}let j=E>=26&&E<=30;(j||E===65||E>=37&&E<=39||E===52)&&(D=(i*(E===28?.125:.25)+p)%1,O=gr(0,1,h)),[57,51,53].includes(f)&&(D=(i*(f===51?.145:.42)+p)%1),f===51&&(O=1-_),f===6&&(O=gr(0,.092,h)*gr(0,.153,1-h)),[10,19,25,55,56,11,15,18,58].includes(f)&&(O=gr(0,.19,h));let M=this.player&&f===14?yn(fr(1,l/2040)*_n):void 0;if(M){let{seconds:e,sit:t,push:n,stand:r}=M;D=.56*t+.13*n+.31*r,O=1-gr(2.62,_n,e)}else f===14&&(O=1-gr(.88,1,h));E>=62&&E<=64&&(O=gr(0,.12,fr(h,1-h))),f===9&&(O=gr(0,.1,fr(h,1-h)));let N=[9,6,11,19,22,23,59].includes(f),P=this.clips.get(E),F=P?O*(N?1-_:1):0;if(P){Cr(P,pr(0,fr(1,D))*(f===9?32:31),w,T),M&&this.wakePose(w,M,s),X.lerp(S.root,w.root,F,S.root);for(let e=1;e<T;e++){let t=e>=(f===9?5:2)&&e<(f===9?this.hero?12:15:this.hero?17:23),n=E===59&&e>=2&&e<=4?O*(1-.8*_):t?O:F;n>0&&Y.slerp(S.q[e],w.q[e],n,S.q[e])}j&&h<1&&(Cr(this.clips.get(15),h*31,C,T),wr(S,C,gr(0,.23,h)*gr(1,.68,h),T))}if(o){let{phase:e,yaw:t}=o,n=gr(0,.15,e)*gr(0,.25,1-e);Cr(this.clips.get(6),e*31,w,T);let r=this.hero?17:23;for(let e=2;e<r;e++)Y.slerp(S.q[e],w.q[e],n,S.q[e]);let i=-n*pr(-1.45,fr(1.45,t))/3;for(let e=2;e<=4;e++)Y.rotateY(S.q[e],i,S.q[e])}if([15,18,24,55,56,58].includes(f)){let e=i*1.87+p*37;A+=.023*ur(e)*h,k+=.046*ur(.61*e)*h,Y.rotateX(S.q[3],.012*h*ur(e-.43),S.q[3])}if(k||A){Y.fromEuler(A*.5,k*.5,0,`yxz`,this.turn);for(let e of[5,6])Y.mul(this.turn,S.q[e],S.q[e])}let I=(!P||N)&&d>.015,ee;a!==void 0&&(ee=this.histories.get(a),ee||(this.histories.size>=1024&&this.histories.delete(this.histories.keys().next().value),ee=new Er,this.histories.set(a,ee)),ee.travelStep(g,n,r,i,I),ee.apply(S,T,E,i,n[r],n[r+2])),this.forward();let te=!!P&&!I&&!j&&![14,15,18,58,68,69].includes(E);if(M){let{seconds:e,pivot:t}=M;for(let n of[8,this.right]){let r=n===8,i=r?0:gr(1.04,1.72,e),a=gr(.18,.76,e)*(1-gr(r?2.08:2.23,2.62,e));this.reach(n,n+3,X.create((r?1:-1)*(.29-.12*i),this.position[1][1]-.09+.19*i,-.11+.04*t+.34*i),a)}}if(this.support(ee,n,r,g,v,te),this.contacts(E,h,g,s,d,O,ee?.fade??1),ee){if(ee.interval>0)for(let e=1;e<T;e++){let t=this.world[this.joints[e].parent];Y.mul(Y.conjugate(t,this.temp),this.world[e],ee.last.q[e])}X.copy(this.position[this.right+3],ee.hand)}let L=j||[15,18,58].includes(E)?h:E===14?M?O:1-h:0;this.write(e,t,F,L,E===10?h:L,1)}};function Ar(e){let t=0x811c9dc5;for(let n of e)t=Math.imul(t^n.charCodeAt(0),16777619);return t=Math.imul(t^t>>>16,73244475),(t^t>>>16)>>>0}function jr(e){let t=.01+e/4294967296*.98,n=Math.floor(t*60);return Math.max(n/60+1e-5,Math.min((n+1)/60-1e-5,t))}var Mr=e=>1.04+.06*(Ar(e)/4294967296),Nr=e=>(Math.imul(e,0x9e3779b1)>>>0)%12;function Pr(e){let t=Math.imul(e^0x62a9d9ed,0x85ebca6b);return t=Math.imul(t^t>>>16,0xc2b2ae35),t>=0}function Fr(e){return e!==`court/Nevra`&&e!==`rookery/scrooge`&&e!==`abbey/Krampus`&&Pr(Ar(e))}function Ir(e,t){return e??`actor/`+t}var Lr=new WeakMap,Rr=class{vertices=new Float32Array;indices=new Uint32Array;slots=new Uint32Array;remap=new Uint32Array;merged=new Uint32Array;shorts=new Uint16Array;table(e){return this.slots.length<e?this.slots=new Uint32Array(e):this.slots.fill(0,0,e),this.slots}},zr;function Br(){return zr||(zr=new Rr,queueMicrotask(()=>{zr=void 0})),zr}function Vr(e,t=new Rr){let n=Lr.get(e);if(n)return n;let r=e.length/6;t.vertices.length<e.length&&(t.vertices=new Float32Array(e.length),t.indices=new Uint32Array(r));let i=t.vertices;i.set(e);let a=new Uint32Array(i.buffer),o=2**Math.ceil(Math.log2(2*r||1)),s=t.table(o),c=o-1,l=t.indices.subarray(0,r),u=0;for(let e=0;e<r;e++){let t=e*6,n=0x811c9dc5;for(let e=0;e<6;e++)n=Math.imul(n^a[t+e],16777619);let r=(n^n>>>16)&c;for(;s[r];){let e=(s[r]-1)*6,n=0;for(;n<6&&a[e+n]===a[t+n];)n++;if(n===6)break;r=r+1&c}s[r]||(a.copyWithin(u*6,t,t+6),s[r]=++u),l[e]=s[r]-1}return{vertices:i.subarray(0,u*6),indices:l}}function Hr(e,t,n=new Rr){let r=new Uint32Array(e.buffer,e.byteOffset,e.length),i=e.length/6,a=2**Math.ceil(Math.log2(2*i||1)),o=n.table(a),s=a-1;n.remap.length<i&&(n.remap=new Uint32Array(i));let c=n.remap,l=0;for(let e=0;e<i;e++){let t=e*6,n=0x811c9dc5;for(let e=0;e<3;e++)n=Math.imul(n^r[t+e],16777619);let i=(n^n>>>16)&s;for(;o[i];){let e=(o[i]-1)*6;if(r[t]===r[e]&&r[t+1]===r[e+1]&&r[t+2]===r[e+2])break;i=i+1&s}o[i]||(o[i]=e+1,l++),c[e]=o[i]-1}if(l>=i*.9)return t;n.merged.length<t.length&&(n.merged=new Uint32Array(t.length));let u=n.merged.subarray(0,t.length);for(let e=0;e<t.length;e++)u[e]=c[t[e]];return u}function Ur(e){for(let t=3;t<e.length;t+=6){let n=e[t],r=n%1e3;if(n<=-1e4||n>=2e3||r===24||r===90||r>=60&&r<=63||r>=94&&r<=97||r>=112&&r<=122||r===124||r===185||n>=1140&&n<=1153)return!1}return!0}function Wr(e,t){if(!e.length||e[3]>=-1e4)return;let n=[];for(let r=0;r<t.length;r+=3){let i=t[r]*6,a=e[i+3],o=a<-1e4?Math.floor((-10001-a)/2):-1,s=o<0?0:Math.floor(e[i+5]/32),c=n[n.length-1];c&&c.seat===o&&c.body===s?c.count+=3:n.push({first:r,count:3,seat:o,body:s})}return n}function Gr(e,t,n=!1){let r=Br(),{vertices:i,indices:a}=Vr(t,r),o=i.length>393216,s=(t,n)=>{let r=e.createBuffer({size:Math.max(4,t.byteLength),usage:n|GPUBufferUsage.COPY_DST});return t.length&&e.queue.writeBuffer(r,0,t),r},c=n&&a.length>0&&Ur(t),l=c?Hr(i,a,r):a;function u(e){if(o)return s(e,GPUBufferUsage.INDEX);let t=e.length+(e.length&1);r.shorts.length<t&&(r.shorts=new Uint16Array(t));let n=r.shorts.subarray(0,t);return n.set(e),t>e.length&&(n[t-1]=0),s(n,GPUBufferUsage.INDEX)}let d=u(a),f=l===a?d:u(l);return{ranges:Wr(i,a),rigid:c,depth:f,vertices:s(i,GPUBufferUsage.VERTEX),index:d,format:o?`uint32`:`uint16`,n:a.length}}var Kr,qr=12;async function Jr(e,t,n=2048){let r=[`color0`,`color1`,`orm0`,`orm1`,`color2`,`color3`,`orm2`,`orm3`,`color4`,`orm4`,`heads0`,`heads1`,`heads2`,`heads3`,`heads4`,`heads5`,`heads6`,`portraits`],i=Math.log2(n)+1,a=e.createTexture({size:[n,n,r.length],format:`rgba8unorm`,mipLevelCount:i,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_DST}),o=0,s=0,c=async(t,r)=>{let o;try{for(let s=0;s<i;s++){let i=n>>s,c=o,l={resizeWidth:i,resizeHeight:i,resizeQuality:`high`};o=c?await createImageBitmap(c,l):await t(i===2048?void 0:l),c?.close(),e.queue.copyExternalImageToTexture({source:o},{texture:a,origin:[0,0,r],mipLevel:s},[i,i])}}finally{o?.close()}},l=Promise.resolve(),u=Promise.all(r.map(async(e,i)=>{let a=await O(`characters/`+e+`.webp`);return s++,t?.(o,s/r.length),n===2048?c(a,i):l=l.then(()=>c(a,i))})),d=Yr(e,n<2048,t&&(e=>{o=Math.max(o,e),t(o,s/r.length)})),[[f,p]]=await Promise.all([d,u]);return[f,p,a.createView()]}async function Yr(e,t,n){let r=await(await D(t?`characters/cast-mobile.bin`:`characters/cast.bin`)).read(async e=>{let r=e.body;if(n){let t=Number(e.headers.get(`content-length`))||31e6,i=0;r=r.pipeThrough(new TransformStream({transform(e,r){i+=e.byteLength,n(Math.min(.99,i/t)),r.enqueue(e)}}))}return t?(await k(r,74727840,`mobile cast`)).buffer:new Response(r.pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer()});n?.(1);let{meta:i,start:a}=ri(r);function o([t,n]){let i=e.createBuffer({size:n*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});return e.queue.writeBuffer(i,0,r,a+t,n*4),{buffer:i}}let s=o(i.skin),c=new Float32Array(416+2*Qr.length*288);c.set(new Float32Array(r,a+i.palette[0]+202752,416));for(let[e,t]of Qr.entries())for(let n of[68,69]){let r=2*e+(n-68);t.evaluate(c,416+r*288,new Float32Array([0,0,0,0,1,0,2040,n]),0,0)}let l={buffer:e.createBuffer({size:c.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST})};return e.queue.writeBuffer(l.buffer,0,c),A(r),[s,l]}var Xr=1e8,Zr=e=>2e8+2*e,Qr=[],$r=new WeakMap;function ei(e,t){return e?0:t===`rookery/scrooge`?2:t===`abbey/Krampus`?3:1}var ti=new Map;function ni(e,t,n,r){let i=ti.get(t+72*ei(e,r));if(!i)return;let a=Math.min(1,Math.max(0,n))*31,o=Math.min(30,Math.floor(a));function s(e){let t=o*3+e;return i[t]+(i[t+3]-i[t])*(a-o)}return{x:s(0),y:s(1),z:s(2)}}function ri(e){let t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),r=4+Math.ceil(t/4)*4;if(n.rigs?.[0]?.length!==27||n.rigs?.[1]?.length!==35||n.levels.length!==8||n.fir?.levels.length!==5||n.heads?.names.length!==25||n.heads.corners.length!==5||n.heads.pairs?.length!==5||n.heads.pairs.some((e,t)=>!Number.isInteger(e)||e<0||6*e>n.heads.corners[t])||n.rigs.length!==4||n.rigs.slice(2).some(e=>e.length!==27)||n.performances?.length!==2||n.performances.some(([,e])=>e!==354816)||n.looks.slice(12).join()!==`Police,Nurse,Doctor,Fire,Frost Ribbon,Nevra,Base,Envoy,Ice knight,Archivist,Crystal gardener,Ceremonial guard`)throw Error(`Unsupported cast`);if(n.palette[1]!==714656||r+n.palette[0]+4*n.palette[1]!==e.byteLength)throw Error(`Invalid character palette`);Ht(n,new Uint8Array(e,r));let i=new Float32Array(e,r+n.palette[0],n.palette[1]);Qr.length=0;for(let[t,a]of n.rigs.entries()){let o=n.performances[t-2],s=o?new Float32Array(e,r+o[0],o[1]):i;Qr.push(new kr(a,t!==1,s,!!o));let c=o?5760:xr+t*72*1152;for(let e of[6,16,31]){let n=new Float32Array(96);for(let t=0;t<32;t++){let r=(c+e*1152+t*36+35)*4;n.set(s.subarray(r,r+3),3*t)}ti.set(e+72*t,n)}}return Kr={levels:n.levels,fir:n.fir.levels,corners:n.heads.corners,pairs:n.heads.pairs,data:e.slice(r,r+n.skin[0])},{meta:n,start:r}}function ii(e,t,n=!1,r,i=!1){if(!Kr)return;let{levels:a,data:o}=Kr,s=e>=19,c=s?19+Math.floor((e-19)/2):e,l=r===`Scrooge`?2:r===`Krampus`?3:+!n,u=i&&l===1,d=s?17:e,f=u?Kr.fir[t].filter(e=>e.look<0||e.look===d):a[r?4+l:n?0:s?2:5-t].filter(e=>e.look<0||e.look===c),p=t=>t.cuts?.[e===17?7:e]??t.index,m=l===1?Kr.corners[t]:0,h=m?Kr.pairs[t]:0,g=new Float32Array(f.reduce((e,t)=>e+2*t.positions[1],6*(m-2*h))),_=new Uint32Array(f.reduce((e,t)=>e+p(t)[1],m)),v=0,y=0;for(let t of f){let n=new Float32Array(o,...t.positions),r=new Uint32Array(o,...p(t)),i=m>0&&t.look<0,a=new Uint32Array(n.length/3);for(let o=0;o<r.length;o+=3)for(let s=o;s<o+3;s++){let o=r[s];if(!a[o]){a[o]=1+v/6;let r=n[3*o],s=n[3*o+1],c=n[3*o+2],f=u?.096:.116,p=Math.hypot(r+.011,c-f),m=i?Math.min(1,Math.max(0,(s-.5)/.035)):0,h=Math.min(s,.557)+(u?0:.019*m*m*(3-2*m)),_=u?.052+.42*(.537-h):.044+.011*Math.max(0,(.552-h)/.05)**2-.006*Math.max(0,(h-.555)/.021)**2,y=1+m*m*(3-2*m)*(_/Math.max(p,.02)-1),b=!u&&!i&&l===1&&s>.7;g[v++]=b?(r+.011)*.88-.011:m?(r+.011)*y-.011:r,g[v++]=b?.571+(s-.586)*.88:i?h:s,g[v++]=b?(c-f)*.88+f:m?(c-f)*y+f:c,g[v++]=-1e4,g[v++]=t.first+o,g[v++]=u?d:e}_[y++]=a[o]-1}}let b=(t+Number(u)*5)*131072;for(let t=0;t<m;t++)t<6*h&&t%6==3?(_[y++]=v/6-2,_[y++]=v/6-3,t++):(_[y++]=v/6,g[v++]=0,g[v++]=.72,g[v++]=.105,g[v++]=-1e4,g[v++]=-1-b-t,g[v++]=u?d:e);let x=new K;return x.vertices.push(0,1.9,0,-1e4,0,0),$r.set(x,Qr[l]),Lr.set(x.vertices,{vertices:g.subarray(0,v),indices:_.subarray(0,y)}),x}var ai={y:.519,z:.101,h:.222,d:.788},oi={y:.52,z:0,h:.159,d:.658};function si(e,t,n,r,i,a,o,s,c=.36,l=0){let{sin:u,cos:d,atan2:f,hypot:p,PI:m}=Math,h=(e,t)=>Math.sign(e)*(Math.abs(e)<1e-8?0:Math.abs(e))**+t,g=(e,s)=>{let g=e*m/12,_=(s-6)*m/12,v=e=>[h(d(_)*d(g),e),h(u(_),e),h(d(_)*u(g),e)],[y,b,x]=v(c),[S,C,w]=v(2-c),T=[S/i,C/a*d(l)-w/o*u(l),w/o*d(l)+C/a*u(l)];return{point:[t+y*i*.5,n+(b*a*d(l)-x*o*u(l))*.5,r+(x*o*d(l)+b*a*u(l))*.5],uv:[f(T[0],T[2]),T[1]/p(...T)]}};for(let t=0;t<12;t++)for(let n=0;n<24;n++){let r=g(n,t),i=g(n+1,t),a=g(n+1,t+1),o=g(n,t+1);t&&e.tri(r.point,i.point,a.point,1e3+s,[...r.uv,...i.uv,...a.uv]),t<11&&e.tri(r.point,a.point,o.point,1e3+s,[...r.uv,...a.uv,...o.uv])}}var ci={x:-5795.6,z:-13845.4,name:`Sungate General Hospital`},li=(e,t)=>Math.abs(e-ci.x)<.01&&Math.abs(t-ci.z)<.01,ui=[`Emergency reception`,`Triage`,`Treatment`,`Imaging`,`Surgery`,`Recovery`,`Winter medicine`,`Children’s ward`,`Maternity`,`Cardiology`,`Rehabilitation`,`Laboratory`,`Staff rooms`,`Administration`];function di(e){return e>=1&&e<=10}function fi(e,t){for(let n of[-1,1]){for(let r of[-1,1]){let i=n*.48,a=r*.91;e.spindle([i-.046,.1,a],[i+.046,.1,a],.099,G.graphite,20),e.spindle([i-.051,.1,a],[i+.051,.1,a],.059,t.brass,16),e.spindle([i-.055,.1,a],[i+.055,.1,a],.023,G.graphite,12),e.box(i,.14,a,.072,.34,.074,G.bronze),e.box(i,.48,a,.061,.45,.061,G.pearl)}e.spindle([n*.51,.91,-.94],[n*.51,.91,.94],.031,G.brass,16);for(let r of[-.88,-.37,.37,.88])e.spindle([n*.504,.5,r],[n*.504,.91,r],.016,t.brass,10);e.box(0,.45,n*1.07,1.04,n<0?.67:.44,.068,G.bottle),e.box(0,n<0?1.12:.89,n*1.07,1.11,.04,.089,G.brass)}e.box(0,.39,0,1.05,.12,2.14,G.pearl),si(e,0,.603,0,1,.206,2.05,t.linen,.16),si(e,0,.794,-.73,.83,.239,.46,t.linen,.48,-.15),si(e,0,.727,.32,1.016,.119,1.39,t.tartan,.18),si(e,0,.782,-.303,1.009,.101,.214,t.linen,.3);for(let n of[-.48,.48])e.box(n,.285,0,.065,.083,1.86,t.slate),e.box(n,.385,0,.068,.025,2.04,t.brass);e.spindle([-.65,.06,-.88],[-.65,1.94,-.88],.022,G.brass,8),e.box(-.65,.021,-.88,.31,.05,.27,G.graphite),e.box(-.55,1.91,-.88,.26,.031,.031,G.brass),e.box(-.45,1.57,-.88,.14,.34,.09,G.tint),e.box(-.45,1.57,-.88,.152,.146,.094,G.flux)}function pi(e,t,n,r,i){for(let[a,o]of[[2,.54],[.54,2]])e.box(t,n-i*o/2,r,i*a,i*o,.14,G.flux)}function mi(e,t,n){t.box(0,3.52,16.1,26.46,.38,6.56,G.bottle),t.box(0,3.9,16.1,26.68,.12,6.76,G.brass),t.box(0,4.02,16.1,26.74,.15,6.8,G.snow),t.box(0,3.5,19.49,26.56,1.18,.19,G.bottle),t.box(0,4.68,19.49,26.68,.11,.35,G.brass),t.box(0,4.79,19.49,26.86,.15,.47,G.snow),n.solid.box(0,3.52,16.1,26.46,.65,6.56,G.bottle),n.solid.box(0,4.17,19.49,26.56,.77,.19,G.bottle),Be(t,-1.62,`SUNGATE`,19.615),Be(t,1.62,`GENERAL`,19.615);for(let e of[-1,1]){let r=e*12.77;for(let i of[14,18.87]){n.box(r,-2,i,.37,5.55,.37,G.bottle),t.box(r,-2,i,.53,2.84,.53,G.basalt);for(let e of[.81,3.28])t.box(r,e,i,.61,.11,.61,G.brass);t.rod([r,2.38,i],[r-e*1.21,3.49,i],.073,G.brass,8)}pi(t,e*4.35,4.12,19.6,.43),pi(t,r,4.12,19.6,.43),Be(t,e*8.5,`EMERGENCY`,19.615);for(let r of[14.1,18.41])t.box(e*8.5,3.46,r,5.32,.07,.18,G.filament),n.lamp(e*8.5,3.28,r,.61,8);for(let n=0;n<24;n++){let r=n/23,i=t=>[e*(5.04+6.93*t),3.49-.36*Math.sin(Math.PI*t),19.59];n&&t.rod(i(r-1/23),i(r),.082,G.fir,6),t.ornament(...i(r),.095,n%3?G.berry:G.lamp,6)}}let r=n.top+2.27;for(let t of[e,n.shell]){t.box(0,r,0,4.5,5.22,1.28,G.bottle);for(let e of[-1,1])pi(t,0,r+2.66,e*.69,1.78),t.box(e*2.22,r,0,.14,5.3,1.42,G.brass);t.box(0,r+5.22,0,4.86,.22,1.73,G.brass),t.box(0,r+5.44,0,4.92,.23,1.77,G.snow)}n.solid.box(0,r,0,4.5,5.67,1.28,G.bottle)}var Z={oak:160,wall:161,trim:162,plaster:163,rug:164,linen:165,velvet:166,spruce:167,light:168,flame:169,walnut:170,glass:171,towerGlass:691,tile:172,paper:173,blue:174,red:175,brass:176,slate:177,canvas:178,panel:179,masonry:180,shade:181,painting:182,print:183,tartan:184},Q=Z,hi=[-1,1];function gi(e,t,n,r,i){let a=new K;return r(a),{width:e,height:t,depth:n,form:a,light:i}}function _i(e,t,n,r,i,a){e.box(t,n,r,i,i*.8,i,a),e.box(t,n+i*.7,r,i*1.06,i*.11,i*1.06,a),e.box(t,n,r,i*.16,i*.83,i*1.07,Q.brass),e.box(t,n,r,i*1.07,i*.83,i*.16,Q.brass);for(let a of hi)e.rod([t,n+i*.81,r],[t+a*i*.21,n+i*.98,r],i*.066,Q.brass)}function vi(e,t,n,r){for(let i of hi)for(let a of hi){let o=i*(t*.5-.11),s=a*(n*.5-.11);e.cone(o,0,s,.047,.075,r,Q.walnut,8),e.cone(o,.025,s,.063,.062,.072,Q.brass,8)}}function yi(e){let t=e*.73+.32;return gi(t,1.09,.99,n=>{vi(n,t,.93,.24),si(n,0,.326,0,t,.236,.945,Q.velvet),si(n,0,.7,-.37,t-.05,.757,.226,Q.velvet,.34,-.106);for(let e of hi){let r=e*(t*.5-.093);si(n,r,.546,.024,.212,.515,.932,Q.velvet),si(n,r,.767,.016,.24,.173,.98,Q.velvet,.67);for(let e=0;e<12;e++)n.ornament(r,.322+e*.033,.485,.008,G.bauble,5)}for(let t=0;t<e;t++){let r=(t-(e-1)/2)*.72;si(n,r,ai.y,ai.z,.729,ai.h,ai.d,Q.velvet),si(n,r,.837,-.19,.737,.55,.267,Q.velvet,.51,-.174);for(let e of hi)n.ornament(r+e*.14,.849,-.064,.019,G.bauble,6);n.rod([r-.326,.564,.491],[r+.326,.564,.491],.007,Q.trim,6)}e>1&&(si(n,-.699,.787,.069,.534,.469,.247,Q.linen,.59,-.34),si(n,.731,.784,.061,.494,.46,.232,Q.red,.57,-.29))})}function bi(e){let t=(e,t)=>{let n=e/36*2-1,r=.537+.6*t/12,i=Math.abs(n)*1.31,a=Math.min(Math.PI/2,Math.max(0,i-.94)*11),o=Math.sin(r*31+.3*n)+.52*Math.sin(r*57+1.7*n);return[Math.sign(n)*(Math.min(.94,i)+Math.sin(a)*(.096+.016*o)),.887-(1-Math.cos(a))*.096-Math.max(0,i-1.083)+.007*o+.009*Math.sin(n*14+r*6),r+.01*Math.cos(n*12)]};for(let n=0;n<36;n++)for(let r=0;r<12;r++)e.quad(t(n,r),t(n,r+1),t(n+1,r+1),t(n+1,r),r===1||r===10?Q.linen:Q.red)}function xi(e,t,n,r){e.cone(t,n,r,.158,.142,.031,Q.slate,24),e.cone(t,n+.031,r,.126,.059,.042,Q.brass,24),e.cone(t,n+.072,r,.019,.014,.298,Q.brass,16);for(let i of[.085,.295])e.cone(t,n+i,r,.04,.04,.025,Q.brass,16);e.cone(t,n+.341,r,.209,.139,.238,Q.shade,32),e.cone(t,n+.331,r,.213,.21,.013,Q.brass,32),e.cone(t,n+.577,r,.141,.139,.013,Q.brass,32),e.cone(t,n+.333,r,.176,.176,.006,Q.light,24)}function Si(e){e.box(.01,.844,.056,.72,.012,.46,Q.spruce);for(let t=0;t<4;t++){let n=.64+.041*Math.cos(t*4),r=.843+.068*t,i=.06+.037*Math.sin(t*4),a=[Q.blue,Q.trim,Q.walnut,Q.red][t];e.box(n,r+.006,i,.393,.052,.298,Q.paper);for(let t of[0,.057])e.box(n,r+t,i,.413,.009,.313,a);e.box(n-.199,r,i,.021,.065,.312,a),e.box(n-.172,r+.066,i,.005,.001,.296,Q.brass)}for(let t=0;t<4;t++)e.box(.016*t,.856+t*.002,.064+.008*t,.279,.002,.364,Q.paper);for(let t=0;t<12;t++){let n=.127+.059*Math.sin(t*7.03);e.box(-.056+n*.5,.864,-.046+t*.017,n,.001,.0024,Q.trim)}e.cone(.108,.864,.214,.032,.029,.005,Q.red,17),e.cone(-.299,.856,-.064,.047,.046,.067,Q.blue,12),e.cone(-.299,.923,-.064,.046,.027,.024,Q.brass,12);let t=(e,t=0)=>[-.299-e*.197+t,.94+e*.441,-.064+.043*e];e.rod(t(0),t(1),.004,Q.brass,6);for(let n of hi)for(let r=0;r<17;r++){let i=.22+r*.044,a=.048*n*Math.sin(Math.PI*(r+1)/18);e.quad(t(i),t(i+.046),t(i+.092,a),t(i+.047,a),Q.linen)}}function Ci(e,t,n,r,i){let a=(e,a,o)=>[t+e*i,n+a*i,r+o*i];e.cone(t,n,r,.087*i,.132*i,.169*i,Q.slate,24),e.cone(t,n+.158*i,r,.138*i,.14*i,.018*i,Q.brass,24),e.rod(a(0,.16,0),a(0,.438,0),.009*i,Q.spruce,6);for(let t=0;t<24;t++){let n=t*2.39996,r=Math.cos(n),i=Math.sin(n),o=.242+t*.008,s=.303-t*.009,c=t<11?Q.spruce:Q.red,l=a(0,o,0),u=a(r*s,o+.006*t-.084,i*s),d=a(r*s*.5,o+.063,i*s*.5);for(let t of hi){let n=a((r*.513-i*t*.26)*s,o+.033,(i*.513+r*t*.26)*s);e.tri(l,d,n,c),e.tri(n,d,u,c)}}for(let a of hi)e.ornament(t+a*.012*i,n+.446*i,r,.014*i,G.bauble,7)}function wi(e){return gi(2.64,1.02,1.02,t=>{t.box(0,.055,0,2.51,.87,.94,Q.trim),t.box(0,.926,0,2.64,.093,1.02,Q.tile);for(let n of[-1,0,1]){let r=n*.814;if(t.box(r,.13,.469,.778,.73,.04,Q.panel),t.box(r,.21,.484,.61,.56,.047,Q.trim),t.box(r,.78,.531,.22,.033,.042,Q.brass),e===`workbench`&&_i(t,r,1.02,.02,.52-n*.11,[Q.red,Q.spruce,Q.blue][n+1]),e===`sweets`){let e=1.14+.046*n,i=[Q.linen,Q.walnut,Q.red][n+1];t.cone(r,1.019,0,.147,.04,e-1.04,Q.brass,24),t.cone(r,e-.021,0,.252,.334,.036,Q.linen,36),t.cone(r,e+.015,0,.335,.34,.01,Q.brass,36);for(let a=0;a<(n===0?2:1);a++){let o=.254-a*.107,s=e+.025+a*.169;t.cone(r,s,0,o,o,.15,i,48);for(let e=1;e<3;e++)t.cone(r,s+e*.044,0,o+.002,o+.002,.013,n===-1?Q.red:Q.linen,48);t.cone(r,s+.145,0,o+.006,o-.004,.023,Q.linen,48);let c=a?12:20;for(let e=0;e<c;e++){let n=e*Math.PI*2/c,i=r+(o-.021)*Math.sin(n),a=(o-.021)*Math.cos(n);t.cone(i,s+.168,a,.031,.009,.036,Q.linen,9),e%2==0&&t.ornament(i,s+.206,a,.021,G.bauble,9)}}}}if(e===`assembly`){t.box(-.21,1.02,0,1.86,.008,.83,Q.spruce);for(let e=0;e<19;e++)t.box(-1.09+e*.098,1.028,-.352,.006,.002,e%5==0?.08:.042,Q.linen);t.box(.981,1.02,-.175,.437,.042,.477,Q.oak);for(let e of hi)t.box(.981+e*.212,1.062,-.175,.031,.084,.477,Q.walnut),t.box(.981,1.062,-.175+e*.223,.405,.084,.031,Q.walnut);for(let e=0;e<3;e++)t.cone(.866+e*.113,1.062,-.174,.05,.05,.117,Q.brass,10)}if(e===`kitchen`){t.box(.64,1.019,-.193,1.14,.025,.59,Q.slate),t.cone(.49,1.044,-.193,.22,.246,.32,Q.blue,24),t.cone(.49,1.048,-.193,.224,.226,.024,Q.brass,24),t.cone(.49,1.338,-.193,.249,.251,.014,Q.trim,24),t.cone(.49,1.451,-.193,.055,.044,.047,Q.walnut,16),t.cone(.49,1.496,-.193,.04,.036,.008,Q.brass,16);for(let e of hi){let n=.49+e*.326;for(let r of[-.291,-.095])t.rod([.49+e*.205,1.296,r],[n,1.306,r],.015,Q.brass,10);t.rod([n,1.306,-.296],[n,1.306,-.09],.021,Q.walnut,10)}t.cone(.37,1.415,-.159,.022,.018,.042,Q.brass,10),t.cone(.37,1.457,-.159,.014,.014,.003,G.jet,10),t.box(.937,1.043,-.139,.161,.046,.318,Q.brass),t.box(.937,1.084,-.139,.125,.008,.275,Q.slate);for(let e of[-.239,-.19,-.141,-.092,-.043])t.box(.985,1.091,e,.022,.006,.008,Q.trim);t.box(.924,1.091,-.139,.02,.005,.24,G.jet),t.cone(.49,1.364,-.193,.25,.054,.092,Q.brass,24);for(let e=0;e<3;e++)t.cone(-1+e*.32,1.02,-.08,.106,.13,.29-e*.048,Q.linen,12)}e===`counter`&&(t.box(.74,1.02,0,.57,.18,.44,Q.slate),t.box(.74,1.2,0,.47,.32,.097,Q.brass),t.box(.74,1.26,.05,.35,.19,.022,Q.light))})}var Ti={wardScreen:gi(.106,0,1.38,e=>{let t=(e,t)=>{let n=e/64,r=n*Math.PI*16,i=(t-.31)/2.1;return[(.049-.011*i)*Math.cos(r+.47*i)+.012*Math.sin(11*n+i),t+.009*(1-i)*Math.sin(r),(n-.5)*(1.38-.05*i)]};for(let n=0;n<64;n++){if(n%8==0){let[r,i,a]=t(n,2.41);e.rod([r,i,a],[0,2.48,a],.012,Q.brass,8)}let r=.31;for(let[i,a]of[[.34,Q.trim],[.37,Q.linen],[.45,Q.spruce],[.47,Q.linen],[.48,Q.brass],[1.36,Q.linen],[2.33,Q.linen],[2.41,Q.spruce]])e.quad(t(n,r),t(n+1,r),t(n+1,i),t(n,i),a),r=i}}),wardCot:gi(1.44,1.15,2.25,e=>fi(e,Q)),conservatory:gi(2.67,1.22,.91,e=>{e.box(0,0,0,2.54,.087,.78,Q.trim),e.box(0,.087,0,2.67,.524,.91,Q.slate);for(let t of[.108,.523,.565])e.box(0,t,0,2.69,.016,.928,Q.brass);e.box(0,.597,0,2.59,.024,.821,Q.trim);for(let t=-3;t<=3;t++){let n=.352*t;Ci(e,n,.473,.04*Math.cos(t*9),1.31+.28*Math.cos(t*5));for(let r=0;r<19;r++){let i=r*2.39996+t,a=.24+.21*Math.cos(i*7.38),o=(e,t)=>[n+a*Math.sin(i)*t+.114*Math.cos(i)*e,.64+(.29+.19*Math.cos(r))*t-.23*t*t+.058*e,a*Math.cos(i)*t-.114*Math.sin(i)*e];e.quad(o(-1,0),o(1,0),o(1,1),o(-1,1),G.indoorSpray)}}}),curtains:gi(2,0,.23,e=>{e.rod([-1.05,2.31,0],[1.05,2.31,0],.022,Q.brass,9);for(let t of hi){e.ornament(1.057*t,2.31,0,.054,G.bauble);let n=(e,n)=>{let r=.157+.47*Math.abs(n-.39);return[t*(.852+(e-.53)*r-.11*n*n),2.29*n+.022*Math.cos(e*19)*(1-n),.036+.041*Math.cos(e*26)+.092*Math.sin(n*3.14)]};for(let t=0;t<22;t++)for(let r=0;r<10;r++){let i=t/22,a=(t+1)/22,o=r/10,s=(r+1)/10;e.quad(n(i,o),n(a,o),n(a,s),n(i,s),Q.velvet),r===9&&t%5==0&&e.rod(n(i,1),[n(i,1)[0],2.34,-.025],.016,Q.brass,6)}e.cone(.835*t,.847,.125,.113,.116,.083,Q.brass,14),e.rod([t*.812,.86,.22],[t*.788,.717,.229],.014,Q.brass),e.cone(.788*t,.617,.229,.041,.019,.109,Q.brass)}}),landscape:gi(1.55,0,.091,e=>{e.box(0,0,0,1.55,.96,.071,Q.trim),e.box(0,.048,.039,1.46,.87,.034,Q.brass),e.box(0,.092,.063,1.38,.78,.021,Q.linen),e.quad([-.64,.14,.08],[.64,.14,.08],[.64,.826,.08],[-.64,.826,.08],Q.painting),e.box(0,1,.142,.57,.047,.09,Q.brass),e.box(0,.99,.142,.49,.012,.062,Q.light)}),runner:gi(1.47,0,2.46,e=>{e.box(0,.007,0,1.47,.012,2.46,Q.rug);for(let t of hi)e.box(t*.699,.019,0,.052,.003,2.46,Q.brass),e.box(t*.642,.019,0,.019,.003,2.46,Q.linen)}),readingLamp:gi(.44,1.78,.44,e=>{e.cone(0,0,0,.227,.157,.069,Q.slate,16),e.cone(0,.064,0,.055,.025,1.48,Q.brass,12),e.cone(0,1.446,0,.28,.167,.332,Q.shade,20),e.cone(0,1.412,0,.246,.286,.037,Q.brass,20),e.cone(0,1.397,0,.114,.23,.019,Q.light,16)},[1.34,3.9,3.4]),windowSeat:gi(2.2,.59,.67,e=>{vi(e,2.2,.67,.35),e.box(0,.35,0,2.2,.092,.67,Q.walnut);for(let t of hi){si(e,t*.54,oi.y,oi.z,1.086,oi.h,oi.d,Q.velvet),si(e,t*.882,.716,-.04,.28,.298,.618,Q.linen,.83);for(let n of hi)e.rod([t*.54-.47,.522,n*.328],[t*.54+.47,.522,n*.328],.006,Q.walnut)}}),train:gi(1.71,.84,.81,e=>{vi(e,1.71,.81,.74),e.box(0,.74,0,1.71,.1,.81,Q.walnut);for(let t of[-.137,.137])e.box(0,.84,t,1.54,.033,.033,Q.brass);for(let t=-1;t<=1;t++){let n=t*.487;e.box(n,.944,0,.436,.099,.26,Q.red);for(let t of hi)for(let r of hi)e.rod([n+t*.135,.941,r*.12],[n+t*.135,.941,r*.177],.076,Q.slate,12);t===-1?(e.rod([n-.19,1.136,0],[n+.11,1.136,0],.12,Q.spruce,12),e.cone(n-.13,1.23,0,.04,.063,.153,Q.slate,10),e.box(n+.13,1.033,0,.16,.28,.26,Q.red),e.box(n+.13,1.31,0,.21,.034,.31,Q.brass)):_i(e,n,1.043,0,.236,t?Q.spruce:Q.blue)}}),compactChandelier:gi(1.46,0,1.46,e=>{e.cone(0,-.05,0,.095,.14,.05,Q.brass,12),e.cone(0,-.66,0,.125,.035,.62,Q.brass,12),e.cone(0,-1.08,0,0,.125,.42,Q.light,8);let t=e=>{let t=e*Math.PI/12;return[.67*Math.sin(t),-.6,.67*Math.cos(t)]};for(let n=0;n<24;n++){let r=t(n);e.rod(r,t(n+1),.026,Q.brass,8),n%4==0&&e.rod([0,-.04,0],r,.012,Q.brass,6);let i=n%2?.16:.29;e.cone(r[0],-.6-i,r[2],0,.049,i,Q.light,6)}},[-.98,7,10]),chandelier:gi(3.62,0,3.62,e=>{for(let t=0;t<24;t++){let n=t*Math.PI/12,r=1.78,i=(e,t)=>[r*Math.sin(e),t,r*Math.cos(e)];e.rod(i(n,0),i(n+Math.PI/12,0),.059,Q.brass,8);let[a,,o]=i(n,0),s=t%2?.55:1.1;e.cone(a,-s,o,0,.126,s,Q.light,6),t%4==0&&e.rod([0,2,0],[a,0,o],.028,Q.brass,6)}e.cone(0,-1.59,0,0,.48,1.51,Q.light,8),e.cone(0,-.08,0,.48,.067,2.08,Q.brass,8)},[-1.46,10,21]),sofa:yi(3),armchair:yi(1),kitchen:wi(`kitchen`),counter:wi(`counter`),workbench:wi(`workbench`),assemblyBench:wi(`assembly`),sweets:wi(`sweets`),pendant:gi(.6,0,.6,e=>{e.cone(0,-.12,0,.316,.14,.24,Q.shade,16);for(let t of[-.129,.112])e.cone(0,t,0,t<0?.32:.156,t<0?.32:.156,.024,Q.brass,16);e.cone(0,-.168,0,.06,.234,.06,Q.light,16)}),rug:gi(3.34,0,2.38,e=>{for(let[t,n]of[Q.trim,Q.red,Q.trim,Q.red,Q.rug].entries())e.box(0,.008+t*.004,0,3.34-t*.026,.004,2.38-t*.026,n);for(let t of hi)for(let n=-30;n<=30;n++)e.box(n*.054,.009,t*1.21,.023,.008,.09+.03*Math.cos(n*7),Q.canvas)}),hearth:gi(2.34,2.65,1.17,e=>{e.box(0,0,0,2.34,.16,1.17,Q.slate),e.box(0,.16,-.32,2,.99,.3,Q.slate);for(let t of hi)for(let n=0;n<6;n++)e.box(t*.833,.16+n*.17,0,.38,.162,.79,Q.tile);e.box(0,1.18,0,2.24,.17,.95,Q.walnut),e.box(0,1.35,-.2,1.7,1.3,.5,Q.masonry),e.box(0,1.55,.1,1.19,.87,.08,Q.brass),e.quad([-.544,1.602,.147],[.544,1.602,.147],[.544,2.37,.147],[-.544,2.37,.147],Q.print);for(let t of[1.539,2.391])e.box(0,t,.127,1.248,.056,.066,Q.trim);e.box(0,1.16,0,2.3,.058,1.015,Q.trim),e.box(0,1.339,0,2.33,.054,1.019,Q.walnut),e.box(0,1.107,0,2.12,.055,.81,Q.trim);for(let t=-17;t<=17;t++){let n=t*.06,r=1.36+.039*Math.cos(t*.4);t%4==0&&e.ornament(n,r+.024,.553,.034,G.bauble,9);for(let i=0;i<3;i++){let a=t*2.32+i*2.1;e.quad([n-.052,r,.486],[n+.052,r,.486],[n+.059+.08*Math.sin(a),r+.115*Math.cos(a),.6],[n-.059+.08*Math.sin(a),r+.115*Math.cos(a),.6],G.indoorSpray)}}for(let t of[-.91,-.823,.768,.889]){let n=.237+.087*Math.sin(t*22);e.cone(t,1.394,.292,.038,.034,n,Q.linen,10),e.cone(t,1.394+n,.292,.018,.002,.076,Q.light,7)}for(let t of hi)si(e,t*.717,1.081,.516,.173,.376,.096,Q.red,.49),si(e,t*.717,1.26,.526,.215,.101,.124,Q.linen,.49),si(e,t*.757,.924,.524,.252,.154,.113,Q.red,.67),si(e,t*.854,.926,.531,.102,.14,.113,Q.linen,.78),e.rod([t*.72,1.286,.523],[t*.721,1.36,.508],.011,Q.brass),e.rod([-.52,.24,.24+t*.12],[.52,.24,.24-t*.12],.089,Q.walnut);e.box(0,.164,.141,1.23,.018,.64,Q.slate);for(let t=0;t<25;t++){let n=.51*Math.sin(17*t),r=.08+.19*Math.cos(t*2.41);e.ornament(n,.201+.04*Math.cos(t),r,.038,t%3?G.berry:G.bulb,5)}for(let t=-3;t<=3;t++)e.rod([t*.156,.16,.389],[t*.156,.379,.411],.016,Q.slate,7);e.rod([-.58,.29,.409],[.58,.29,.409],.022,Q.slate);let t=e.glazing=new K;for(let e of[-.087,.109,.26])t.quad([-.608,.203,e],[.608,.203,e],[.608,1.112,e],[-.608,1.112,e],Q.flame)},[.69,4.7,6.4]),tree:gi(1.34,2.39,1.34,e=>{e.cone(0,0,0,.28,.33,.49,Q.brass,12),e.cone(0,.34,0,.085,.009,2.04,Q.walnut,8);for(let t=0;t<18;t++){let n=.652*(1-t/19),r=.49+t*.105;for(let i=0;i<11;i++){let a=2*Math.PI*i/11+t*1.33,o=(e,o)=>{let s=a+e*.39,c=(.03+o)*n*(1+.127*Math.cos(a*17));return[Math.sin(s)*c,r+(.23-.41*o+.09*o*o)*n+.13*Math.sin(i+t)+e*.068,Math.cos(s)*c]};e.quad(o(-1,0),o(1,0),o(1,1),o(-1,1),G.indoorSpray);for(let t of hi){let r=(e,r)=>{let[i,s,c]=o(.38*t,.46),l=a+t*.565,u=.127*r;return[i+n*(.51*r*Math.sin(l)+.202*e*Math.cos(l)),s+u+e*.057,c+n*(.51*r*Math.cos(l)-.202*e*Math.sin(l))]};e.quad(r(-1,0),r(1,0),r(1,1),r(-1,1),G.indoorSpray)}}}for(let t=0;t<38;t++){let n=t*2.4,r=.615-t*.013;e.ornament(r*Math.cos(n),.49+t*.044,r*Math.sin(n),.054,t%3?G.bulb:G.bauble,6)}e.star(2.425,.171),_i(e,-.34,0,.32,.46,Q.red),_i(e,.19,0,.46,.32,Q.blue)},[1.42,3,2]),shelf:gi(2.18,2.39,.57,e=>{e.box(0,0,-.236,2.18,2.37,.091,Q.walnut);for(let t of hi)e.box(t*1.041,0,0,.087,2.37,.57,Q.trim);for(let t=0;t<=5&&(e.box(0,.04+t*.455,0,2.2,.067,.59,Q.trim),t!==5);t++){let n=.107+t*.455;e.box(0,n-.049,.298,2.2,.009,.012,Q.brass);let r=t===1||t===4,i=t===1?-1:1;if(r)for(let r=0;r<4;r++){let a=.028+.017*Math.cos(r*12+t);e.box(i*.761,n+.073*r,a,.397,.068,.319,r%2?Q.blue:Q.trim),e.box(i*.761,n+.073*r+.009,a+.151,.381,.049,.021,Q.paper)}let a=r&&i<0?-.52:-.98,o=r&&i>0?.52:.98;for(let r=0;a<o-.063;r++){let i=r+37*t,s=Math.min(o-a,.076+.046*Math.sin(i*7.13)**2),c=.218+.149*Math.sin(i*2.86+.4)**2,l=.174+.05*Math.cos(i*16.91),u=[Q.trim,Q.spruce,Q.red,Q.blue,Q.walnut,Q.trim,Q.trim][Math.floor(3.49+3.48*Math.cos(i*4.73))],d=a+s*.5;e.box(d,n,l-.17,s-.003,c,.34,u),e.box(d,n+c-.007,l-.171,s-.02,.009,.311,Q.paper);for(let t of[.033,c-.062,c-.036])e.box(d,n+t,l,s-.006,.005,.003,Q.brass);i%3&&e.box(d,n+c*.53,l,s*.5,.034,.003,Q.brass),a+=s}}e.box(0,2.381,0,2.24,.034,.623,Q.walnut);for(let t of hi)e.box(t*1.036,.04,.29,.027,2.29,.018,Q.brass)}),bed:gi(2.09,.81,2.57,e=>{vi(e,2,2.43,.28),e.box(0,.28,0,2.03,.27,2.48,Q.trim),e.box(0,.5,-1.21,2.09,.76,.127,Q.trim),si(e,0,.647,0,1.97,.266,2.38,Q.linen),si(e,0,.756,.4,2.013,.193,1.64,Q.velvet),si(e,0,.851,-.346,2.017,.082,.254,Q.linen),bi(e);for(let t of hi)si(e,t*.452,1.025,-.941,.856,.523,.222,Q.linen,.62,-.23),si(e,t*.398,.928,-.645,.469,.369,.228,Q.red,.64,-.33),e.cone(t*.962,.02,-1.187,.065,.05,1.322,Q.walnut,12),e.ornament(t*.962,1.362,-1.187,.069,G.bauble,12);for(let t of hi)si(e,t*.467,.841,-.81,.913,.21,.58,Q.linen,.57,.11)}),desk:gi(2,.84,.96,e=>{vi(e,2,.96,.76),e.box(0,.76,0,2,.082,.96,Q.walnut),e.box(0,.566,-.018,1.933,.194,.815,Q.trim);for(let t of[-1,0,1])e.box(t*.633,.589,.391,.602,.148,.035,Q.walnut),e.rod([t*.633-.064,.672,.426],[t*.633+.064,.672,.426],.014,Q.brass,9);Si(e),Ci(e,.629,.845,-.307,.683),xi(e,-.69,.844,-.073)},[1.16,3.8,2.45]),nightstand:gi(.663,.66,.641,e=>{vi(e,.634,.608,.177),e.box(0,.177,0,.63,.432,.584,Q.trim),e.box(0,.609,0,.663,.05,.641,Q.walnut);for(let t of[.204,.403])e.box(0,t,.292,.565,.181,.021,Q.walnut),e.box(0,t+.074,.316,.124,.017,.018,Q.brass);xi(e,.046,.659,-.095),e.box(-.084,.659,.181,.236,.036,.161,Q.spruce),e.box(-.084,.665,.258,.223,.024,.017,Q.paper)},[.963,3.35,2.28]),wardrobe:gi(1.74,2.24,.77,e=>{e.box(0,0,0,1.74,2.24,.68,Q.trim);for(let t of hi)e.box(.42*t,.1,.34,.81,2,.041,Q.panel),e.box(.42*t,.21,.37,.64,1.77,.031,Q.walnut),e.box(.09*t,1,.398,.032,.32,.049,Q.brass)}),dining:gi(1.84,.86,.96,e=>{vi(e,1.84,.96,.75),e.box(0,.68,0,1.67,.084,.79,Q.panel),e.box(0,.75,0,1.81,.026,.94,Q.brass),e.box(0,.776,0,1.84,.084,.96,Q.walnut),e.box(0,.86,0,.291,.006,.994,Q.red);for(let t of hi)e.box(.119*t,.866,0,.019,.003,.99,Q.linen),e.box(0,.61,.487*t,.291,.26,.012,Q.red),e.box(0,.635,.495*t,.291,.016,.005,Q.brass);e.cone(0,.866,0,.098,.078,.045,Q.brass,12),e.cone(0,.911,0,.052,.052,.17,Q.linen,12),e.cone(0,1.081,0,.02,.001,.067,G.lamp,8)}),table:gi(1.31,.55,.77,e=>{vi(e,1.31,.77,.47),e.box(0,.47,0,1.31,.08,.77,Q.walnut),Ci(e,.446,.55,-.119,.88),e.box(.068,.55,0,.42,.047,.31,Q.red),e.cone(-.29,.55,0,.086,.102,.17,Q.linen,12)}),orrery:gi(2.9,3.7,2.9,e=>{for(let t=0;t<4;t++)e.cone(0,t*.213,0,1.45-t*.23,1.43-t*.23,.212,t%2?Q.brass:Q.slate,24);e.cone(0,.85,0,.26,.081,1.29,Q.brass,12);for(let t=0;t<4;t++){let n=t*1.43,r=1.34-.18*t,i=e=>[r*Math.cos(n)*Math.cos(e),2.35+r*Math.sin(e),r*Math.sin(n)*Math.cos(e)];for(let t=0;t<40;t++)e.rod(i(t*Math.PI/20),i((t+1)*Math.PI/20),.024,Q.brass,6);e.ornament(...i(n*3),.143,G.bauble)}e.cone(0,1.83,0,0,.41,.61,Q.light,8),e.cone(0,2.44,0,.41,0,.61,Q.light,8)},[2.32,7,8])};function Ei(e){if(!e)return;let t=[];for(let n=0;n+35<e.length;n+=18){let r=e[n+3];if(r!==Z.glass&&r!==Z.towerGlass)continue;let i=e[n],a=e[n+1],o=e[n+2];if(e[n+7]!==a||e[n+13]-a<.5)continue;let s=e[n+6]-i,c=e[n+8]-o;s*s+c*c<.16||(t.push(i,a,o,s,e[n+13]-a,c),n+=18)}return t.length?new Float32Array(t):void 0}var Di=class{data=new Float32Array(8);score=1/0;lastPlane=new Float32Array(8);lastPose=new Float32Array(8);lastTime=-1/0;refresh(e,t){if(!t||!this.data[7])return this.lastTime=-1/0,!1;let n=e<this.lastTime||e-this.lastTime>=1/15||Math.floor(t[7])===12;for(let e=0;e<8&&!n;e++)n=Math.abs(this.data[e]-this.lastPlane[e])>5e-4||Math.abs(t[e]-this.lastPose[e])>5e-4;return n&&(this.lastTime=e,this.lastPlane.set(this.data),this.lastPose.set(t)),n}eye=new Float32Array(3);view=new Float32Array(3);right=new Float32Array(4);up=new Float32Array(4);reset(e,t){if(this.data.fill(0),this.score=1/0,!t)return!1;this.right.set(e.subarray(20,24)),this.up.set(e.subarray(24,28));for(let n=0;n<3;n++)this.eye[n]=e[16+n],this.view[n]=e[28+n],this.data[4+n]=t[n]-this.eye[n]+(n===1?1.02:0);return Math.hypot(this.data[4],this.data[5],this.data[6])<9}consider(e,t,n,r){let[i,a,o]=this.eye,[s,c,l]=this.view,u=this.data[4],d=this.data[5],f=this.data[6];for(let p=0;p<n*8;p+=8){let n=t[p]-i,m=t[p+1]-a,h=t[p+2]-o,g=t[p+4],_=t[p+5],v=t[p+6]<-6500?g:t[p+6],y=r*Math.max(g,_,v)+14;if(g<=0||_<=0||v<=0||n*n+m*m+h*h>y*y)continue;let b=Math.cos(t[p+3]),x=Math.sin(t[p+3]);for(let t=0;t<e.length;t+=6){let r=n+b*g*e[t]+x*v*e[t+2],i=h-x*g*e[t]+b*v*e[t+2],a=m+_*e[t+1],o=b*g*e[t+3]+x*v*e[t+5],p=-x*g*e[t+3]+b*v*e[t+5],y=Math.hypot(o,p),S=(i*o-r*p)/y,C=Math.abs(S);if(C<.1||C>13)continue;let w=p*Math.sign(S)/y,T=-o*Math.sign(S)/y,E=C+w*u+T*f;if(E<.08||E>7)continue;let D=u-2*E*w,O=f-2*E*T,k=C/(C+E),A=((D*k-r)*o+(O*k-i)*p)/y,j=d*k-a;if(A<-.65||A>y+.65||j<-1.2||j>_*e[t+4]+1.2)continue;let M=Math.hypot(D,d,O),N=D*s+d*c+O*l;if(N<=0)continue;let P=this.right,F=this.up,I=Math.abs(D*P[0]+d*P[1]+O*P[2]),ee=Math.abs(D*F[0]+d*F[1]+O*F[2]);if(I>N*P[3]+.65||ee>N*F[3]+1.2)continue;let te=M+4*(I+ee);te>=this.score||(this.score=te,this.data[0]=w,this.data[2]=T,this.data[3]=C,this.data[7]=E)}}}},Oi={top:1.61,z:-6.76,door:-3.72};function ki(e){for(let t of e.props)t.name===`curtains`&&t.x<-2&&t.z<-7.2&&t.y<3&&(t.z-=.256);let t=e.detail,{top:n,z:r,door:i}=Oi;e.box(-1.985,.57,-6.82,1.33,.995,1.02,G.green),t.box(-1.985,n-.045,-6.82,1.33,.045,1.02,G.iron),t.box(-1.985,.74,-6.29,1.12,.64,.06,G.brass),t.box(-1.985,.78,-6.25,1.03,.56,.04,G.jet);for(let e=0;e<13;e++)t.box(-2.46+e*.079,.85,-6.218,.039,.14,.02,G.lamp);t.rod([-2.45,1.27,-6.165],[-1.52,1.27,-6.165],.033,G.brass,10);for(let e of[-2.45,-1.52])t.rod([e,1.27,-6.165],[e,1.27,-6.29],.03,G.brass),t.ornament(e,1.47,-6.294,.063,G.iron);for(let e of[-7.25,-6.36])t.box(-1.985,n,e,1.33,.035,.034,G.brass);t.box(-3.185,n-.027,r,1.07,.027,.37,G.canvas);for(let e of[r-.18,r+.18])t.box(-3.185,n-.026,e,1.07,.053,.012,G.berry);e.box(-4.8,.57,-6.86,2.19,1.04,1,G.cedar);for(let e of[-5.32,-4.28])t.box(e,.67,-6.35,.98,.84,.043,G.green),t.ornament(e,1.29,-6.297,.047,G.brass);e.box(-4.8,n,-7.31,2.19,.87,.09,G.green),e.box(-5.86,n,-6.86,.07,.87,.96,G.cedar);for(let e of[r-.346,r+.286])t.box(i,n,e,.06,.44,.306,G.cedar);t.box(i,n+.287,r,.06,.17,.42,G.cedar),t.box(-4.8,n+.44,-6.86,2.2,.04,1.01,G.cedar),t.box(-4.8,n+.48,-6.85,2.19,.41,.99,G.green);for(let e=0;e<6;e++){let r=-5.62+e*.326;t.box(r,n+.51,-6.334,.293,.336,.036,G.cedar),t.ornament(r,n+.68,-6.297,.026,G.brass),t.box(r,n,-7.101,.214,.04,.302,G.bronze),t.box(r,n+.04,-7.101,.197,.037,.29,G.pearl),t.box(r,n+.077,-7.046,.199,.018,.182,e%2?G.berry:G.blue);for(let e=0;e<3;e++)t.box(r,n+.095,-7.11+e*.06,.2,.004,.012,G.canvas);t.rod([r,n+.44,-6.98],[r,n+.355,-6.98],.005,G.brass),t.ornament(r,n+.345,-6.98,.027,G.lamp)}e.lamps.push([-4.84,1.92,-6.48,1.65,.72,`fire`],[-2,1.99,-6.57,1.72,.97,`fire`])}var{sin:Ai,cos:ji,PI:$}=Math,Mi=.82,Ni=class{w;d;base;top;round;furnishingY;purpose=`Spire`;footing=[0,0,0];floorPitch=0;partitions=[];zone(e,t){let n=Math.max(0,Math.min(this.partitions.length-1,Math.floor((e-this.base+.13)/this.floorPitch)));return 2*n+Number(t<this.partitions[n])}flights=[];get obstacles(){return this.blockers}voids=[];shaft;landing(e,t,n){let r=this.shaft;r.stops.push({y:e,name:n});let i=r.yaw!==0,a=(t,n,a,o,s,c,l,u=!1)=>{let d=r.x+t*ji(r.yaw)+a*Ai(r.yaw),f=r.z+a*ji(r.yaw)-t*Ai(r.yaw);(u?this.shell:this).box(d,e+n,f,i?c:o,s,i?o:c,l)},o=2*Mi;a(0,0,-1.7,3.5199999999999996,t,.12,Z.panel);for(let e of[-1,1])a(e*1.7,0,0,.12,t,2*o,Z.panel),a(e*1.22,0,1.6749999999999998,.86,t,.09,Z.slate),a(e*.81,0,1.74,.045,2.32,.04,Z.brass,!0),a(e*1.27,1.12,1.74,.14,.32,.035,Z.brass,!0),a(e*1.27,1.19,1.77,.075,.15,.033,Z.light,!0);a(0,2.32,1.6749999999999998,1.59,t-2.32,.09,Z.slate),a(0,2.32,1.74,1.65,.045,.045,Z.light,!0)}tower;crystalVariant=0;shell=new K;solid=new K;detail=new K;props=[];lamps=[];blockers=[];shadowSets=new Map;shadows(e){let t=this.shadowSets.get(e);if(t)return t;let[n,r,i,a]=e,o=this.blockers.map(e=>{let t=ji(e.a),a=Ai(e.a),o=n-e.x,s=i-e.z,c=Math.abs(t*o-a*s)-e.w,l=Math.abs(r-e.y)-e.h,u=Math.abs(a*o+t*s)-e.d;return{box:e,distance:Math.hypot(Math.max(0,c),Math.max(0,l),Math.max(0,u))}}).filter(e=>e.distance>.045&&e.distance<a).sort((e,t)=>e.distance-t.distance).slice(0,12).map(e=>e.box);return this.shadowSets.set(e,o),o}constructor(e,t,n,r,i=!1,a=1){this.w=e,this.d=t,this.base=n,this.top=r,this.round=i,this.furnishingY=a,this.shell.glazing=new K}box(e,t,n,r,i,a,o){r*a*i>.11&&this.blockers.push({x:e,y:t+i*.5,z:n,a:0,w:r*.5,h:i*.5,d:a*.5}),this.shell.box(e,t,n,r,i,a,o),this.solid.box(e,t,n,r,i,a,o)}place(e,t,n,r,i=0){let{width:a,depth:o,light:s}=Ti[e],c=Ti[e].height*this.furnishingY;if(this.props.push({name:e,x:t,y:n,z:r,a:i}),c>0){let s=e===`wardCot`?.37:[`desk`,`train`,`table`,`windowSeat`].includes(e)?.31:e===`nightstand`?.153:e===`sofa`||e===`bed`||e===`armchair`?.217:0,l=(c-s)*.46;this.blockers.push({x:t,y:n+s+l+.052,z:r,a:i,w:a*.457,h:l,d:o*.46});let u=Math.abs(ji(i)),d=Math.abs(Ai(i));this.solid.box(t,n,r,a*u+o*d,c,o*u+a*d,Z.walnut)}s&&this.lamps.push([t,n+s[0]*this.furnishingY,r,s[1],s[2],e===`hearth`?`fire`:void 0])}lamp(e,t,n,r=.48,i=6){this.place(`pendant`,e,t-r,n),this.detail.rod([e,t-r,n],[e,t,n],.018,Z.brass),this.lamps.push([e,t-r-.21,n,5.8,i])}bay(e,t,n,r,i,a,o,s,c=!1){let l=(r,a,o=0)=>[(n+r)*ji(e)+(t+o)*Ai(e),i+a,(t+o)*ji(e)-(n+r)*Ai(e)],u=(e,t,n,r,i,a,o)=>{e.quad(l(t-r/2,n,a),l(t+r/2,n,a),l(t+r/2,n+i,a),l(t-r/2,n+i,a),o,o===Z.glass?1:r,o===Z.glass?1:i)},d=o?0:c?a*.196:.67,f=o?Math.min(a-.12,c?2.58:a>8?5:3.45):c?a*.765:a-.46,p=o?Math.min(r-.08,c?2.1:4.8):c?r*.527:r-.37,m=(t,n,r,i)=>{if(i<.001||r<.001)return;let[a,o,c]=l(t,n+i*.5,-.09);this.blockers.push({x:a,y:o,z:c,a:e,w:r*.5,h:i*.5,d:.08}),u(this.shell,t,n,r,i,0,s),u(this.shell,t,n,r,i,-.18,Z.wall)},h=(r-p)/2;for(let e of[-1,1]){m(e*(r-h)*.5,0,h,a);let t=e*p/2;this.shell.quad(l(t,d,.018),l(t,f,.018),l(t,f,-.184),l(t,d,-.184),Z.trim);let n=t+e*.042;u(this.detail,n,d,.09,f-d,-.192,Z.walnut),u(this.detail,n,d,.084,f-d,.023,Z.trim)}u(this.detail,0,a-.35,r,.155,-.21,Z.walnut),u(this.detail,0,a-.363,r,.024,-.218,Z.brass),o||(u(this.detail,0,0,r,d-.07,-.196,Z.panel),u(this.detail,0,.03,r,.13,-.211,Z.trim),u(this.detail,0,d-.144,r,.09,-.211,Z.walnut),u(this.detail,0,d-.162,r,.019,-.219,Z.brass)),m(0,0,p,d),m(0,f,p,a-f);for(let e of[d,f])(!o||e)&&(this.shell.quad(l(-p/2,e,.02),l(p/2,e,.02),l(p/2,e,-.205),l(-p/2,e,-.205),Z.trim),u(this.detail,0,e-.044,p+.19,.088,-.19,Z.trim));if(o){for(let e of[-1,1])u(this.solid,e*(r-h)*.5,0,h,a,-.065,s);u(this.solid,0,f,p,a-f,-.065,s)}else{if(c){let[t,n,r]=l(0,d-.185,-.257);this.place(`curtains`,t,n,r,e+$)}u(this.shell.glazing,0,d,p,f-d,-.068,Z.glass),c||(this.detail.rod(l(0,d,-.055),l(0,f,-.055),.043,G.bronze,5),this.detail.rod(l(-p/2,f-.53,-.055),l(p/2,f-.53,-.055),.042,G.bronze,5)),u(this.solid,0,0,r,d,-.065,s),u(this.solid,0,d,p,f-d,-.065,Z.glass);for(let e of[-1,1])u(this.solid,e*(r-h)*.5,d,h,f-d,-.065,s);u(this.solid,0,f,r,a-f,-.065,s)}}stairs(e,t,n,r=0){this.flights.push({x:e,y:t,h:n,z:r});let i=3.58,a=r+1.62,o=a-i,s=t+n*.5,c=Math.ceil(n/.36);this.box(e,s-.16,o-.82,3.6,.16,1.64,Z.oak);for(let r of[-1,1]){let l=e+r*.9,u=e=>r<0?a-i*e:o+i*e,d=e=>(r<0?t:s)+n*.5*e,f=(e,t,n=0)=>[l+e*.9,d(t)+n,u(t)];this.solid.quad(f(-1,0),f(1,0),f(1,1),f(-1,1),Z.oak);for(let e=0;e<c;e++){let t=(e+.5)/c,a=d(t);this.shell.box(l,a-n/(2*c)-.08,u(t),1.795,n/(2*c)+.08,i/c+.002,Z.oak),this.detail.box(l,a-.022,u(t)+r*i/(2*c),1.797,.023,.035,Z.brass);for(let e of[-1,1])this.detail.rod(f(e,t),f(e,t,.91),.027,Z.trim,5)}for(let e of[-1,1])this.shell.rod(f(e,0,.93),f(e,1,.93),.052,Z.trim,7),this.solid.quad(f(e,0,-.18),f(e,0,.9),f(e,1,.9),f(e,1,-.18),Z.trim)}for(let r of[-1,1])this.box(e+r*1.81,t,o-.82,.09,n*.5+.88,1.64,Z.panel);this.box(e,t,o-1.65,3.7,n*.5+.92,.09,Z.panel),this.lamps.push([e,s+1.92,o-.73,4.3,4])}slab(e,t,n,r,i=0){let a=(e,t,r,i)=>{t-e<.01||i-r<.01||this.box((e+t)/2,n-.19,(i+r)/2,t-e,.19,i-r,Z.oak)},o=(e,t,r,i)=>{let o=this.shaft,s=2*Mi;if(!o||n<=this.base||n>=this.top-.01||e>=o.x+s||t<=o.x-s||r>=o.z+s||i<=o.z-s){a(e,t,r,i);return}a(e,o.x-s,r,i),a(o.x+s,t,r,i);let c=Math.max(e,o.x-s),l=Math.min(t,o.x+s);a(c,l,r,o.z-s),a(c,l,o.z+s,i)};if(r===null)o(-e,e,-t,t);else{o(-e,r-1.81,-t,t),o(r+1.81,e,-t,t),o(r-1.81,r+1.81,-t,i-3.62),o(r-1.81,r+1.81,i+1.62,t),this.box(r,n,i-3.64,3.72,.94,.1,Z.panel);for(let e of[-1,1])this.box(r+e*1.82,n,i-1,.094,.9,5.3,Z.panel),this.detail.box(r+e*1.82,n+.9,i-1,.16,.06,5.3,Z.trim)}}partition(e,t,n,r,i,a,o=1.89){for(let[s,c]of[[e,a-o*.5],[a+o*.5,t]]){if(c-s<.01)continue;this.box((s+c)/2,r,n,c-s,i,.146,Z.wall);let e=c-s,t=Math.ceil(e/.91);this.detail.box((s+c)/2,r+.11,n,e,.93,.164,Z.trim);for(let i=0;i<t;i++){let a=s+(i+.5)*e/t;e/t>.17&&this.detail.box(a,r+.196,n,e/t-.114,.76,.177,Z.walnut)}this.detail.box((s+c)/2,r+1.072,n,e,.014,.194,Z.brass),c-s>2.34&&this.place(`landscape`,(s+c)/2,r+1.36,n+.119);for(let e of[.02,1.04,i-.32])this.detail.box((s+c)/2,r+e,n,c-s,.105,.19,Z.trim)}for(let e of[-1,1])this.detail.box(a+e*o*.5,r,n,.12,2.54,.206,Z.trim);this.box(a,r+2.5,n,o,i-2.5,.15,Z.trim)}};function Pi(e,t,n,r,i,a,o,s,c=!1){for(let l=0;l<4;l++){let u=l%2?n:t,d=l%2?t:n,f=Math.round(2*u/s),p=2*u/f;for(let t=0;t<f;t++){let n=(t+.5)*p-u;a&&l===0&&Math.abs(n)<p*.6?n>-.001&&e.bay(0,d,0,p*(f%2?1:2),r,i,!0,o,c):e.bay(l*$/2,d,n,p,r,i,!1,o,c)}}}function Fi(e,t,n){let{w:r,d:i,h:a}=De(e),o=2+e%3,s=.57,c=(a-s)/o,l=new Ni(r,i,s,a);l.footing=[.14,1.31,3.39],l.floorPitch=c,l.purpose=t?`Sweet shop`:`Residence`;let u=n?1:-1,d=u*(r-2.24);o>=4&&(l.shaft={x:-u*(r-2.04),z:.22,yaw:u*$/2,stops:[]});for(let n=0;n<o;n++){let a=s+n*c;l.shaft&&l.landing(a,c,n?`Residence`:t?`Shop`:`Entrance`),Pi(l,r,i,a,c,!n,Z.panel,2.6,!0),l.slab(r,i,a,n?d:null),n<o-1&&l.stairs(d,a,c);let f=-i*(.27+.035*((e+n)%3)),p=u<0?d+1.94:-r+.18,m=u<0?r-.18:d-1.94,h=-u*(.64+.38*((n+e)%3));l.partitions.push(f),l.partition(p,m,f,a,c,h),n===0&&l.place(`runner`,0,a,i-1.45),r>5.2&&(l.place(`windowSeat`,d,a,i-.67,$),r>6.1&&l.place(`readingLamp`,d+1.54*u,a,i-.82));let g=-u*(r-1.04),_=-u*(r*.43),v=-(i*.64);if(i>7.4){let e=u*(r-4.23),o=(-i-3.8)*.5,s=(i-3.8-2.18)*.5;for(let t of[-1,1])l.box(e,a,o+t*(1.09+s*.5),.14,c,s,Z.wall);l.box(e,a+2.58,o,.15,c-2.58,2.18,Z.trim),l.place(!n||t?`workbench`:`desk`,d,a,-i+1.02),l.place(`readingLamp`,d+u*1.3,a,-i+2.37),l.place(`rug`,d,a,o+.06),l.lamp(d,a+c-.21,o,.36,5.5)}if(n)l.place(`bed`,-u*(r-1.64),a,-i+1.67),r>=5.14&&l.place(`nightstand`,-u*(r-3.11),a,-i+.953),l.place(`desk`,_,a,i-.87,$),l.shaft||l.place((n+e)%2?`shelf`:`wardrobe`,g,a,.47,u*$/2),l.place(`rug`,_,a,1.24),!l.shaft&&r>6.2&&l.place(`armchair`,_,a,.04,u*.47);else{if(!t){for(let e of[-1,1]){l.box(e*1.06,a,i-.518,.092,2.51,1.02,Z.spruce);for(let t of[.19,1.24])l.detail.box(e*1.06,a+t,i-.518,.145,.916,.78,Z.panel);l.detail.box(e*1.06,a+1.13,i-.92,.263,.061,.045,Z.brass),l.solid.box(e*1.353,.5,i+1.82,.24,2.51,.25,Z.trim)}l.solid.box(0,2.97,i+1.18,3.5,.18,2.38,Z.trim)}l.shaft||l.place(t?`counter`:`hearth`,g,a,.15,u*$/2),l.place(t?`sweets`:`sofa`,_,a,i*.5,$),l.place(`tree`,-u*(r-1.16),a,i-1.25),l.place(t?`workbench`:`kitchen`,0,a,-i+.78),r>5.2&&l.place(`shelf`,-u*(r-.65),a,v,u*$/2),l.place(`rug`,_,a,1.02),!t&&l.shaft&&r>=8&&i>=8&&o<=5&&l.place(`dining`,-u*2.55,a,1.13),!l.shaft&&r>6.8&&l.place(t||e%2?`train`:`table`,_,a,1.13),!l.shaft&&r>6&&l.place(`readingLamp`,g,a,2.02)}l.lamps.push([-u*(r-.48),a+1.65,i*.57,4.7,1.63,`sky`]),l.lamps.push([d,a+1.63,i-.47,4.6,1.84,`sky`]),l.lamp(0,a+c-.21,i*.42,.4,8),!l.shaft&&r>=4.85&&l.lamp(_,a+c-.21,.3,.36,4.4),l.lamp(0,a+c-.21,v,.41,6);for(let e of[-i+.29,i-.29])l.detail.box(0,a+c-.31,e,2*r-.35,.13,.2,Z.trim)}l.slab(r,i,a,null);for(let e=0;e<4;e++)l.box(0,-.5,i+2.26+e*.32,2.55,.92-e*.15,.34,G.basalt);return l.box(0,-.49,i+1,2.62,1.03,2.18,G.basalt),t&&n&&Math.abs(r-6.92)<.01&&i>7.5&&ki(l),l}function Ii(e,t,n){let r=t.points;for(let t=0;t<r.length;t+=18)Math.min(r[t+1],r[t+7],r[t+13])<e.top-(n?.03:1.1)&&Math.max(r[t+1],r[t+7],r[t+13])>e.base-.005||(n&&e.shell.copyTriangle(r,t),e.solid.copyTriangle(r,t))}function Li(e,t,n=!1){let r=new Ni(14.3,11.3,.54,4.95+t*3.7);r.footing=[.5,3.78,3.41];let i=e===`works`,a=e===`terrace`,o=-6.47,s=r.w,c=r.d;r.purpose=n?`General hospital`:i?`Toy works`:a?`Apartments`:`Design offices`,t>=3&&(r.shaft={x:0,z:-.9,yaw:0,stops:[]});for(let e=0;e<=t;e++){let l=e?4.95+(e-1)*3.7:r.base,u=e?3.7:4.95-r.base;r.shaft&&r.landing(l,u,n?ui[e]:e?i?`Workshop`:a?`Apartments`:`Offices`:`Lobby`);let d=a?Number(e>Math.ceil(t*.43))+Number(e>Math.ceil(t*.43)+Math.floor(t*.34)):Number(!i&&e===t);r.slab(e?Math.max(14.5-2.3*d,s):s,e?Math.max(11.5-1.9*d,c):c,l,e?o:null),e&&(s=14.5-(a?2.3:1.5)*d,c=11.5-(a?1.9:1)*d),Pi(r,s,c,l,u,!e,i?G.fired:a?G.bottle:G.limestone,e?i?4.8:3.65:4.25),e<t&&r.stairs(o,l,u);let f=-c*.54;r.partition(-s+.18,s-.18,f,l,u,r.shaft?2.15:(e%3-1)*2.5,2.46),r.partition(-3.4,s-.18,c*.34,l,u,0,2.68),r.box(-3.44,l,(f+c*.34)*.5,.17,u,c*.34-f,Z.wall);for(let t of[-1,1]){let o=t*s*.56;r.place(i?`assemblyBench`:e&&a?`bed`:`desk`,o,l,-c+1.73),a&&e?t>0&&(r.place(`shelf`,s*.62,l,f+.39),r.place(`shelf`,2.98,l,c*.34+.39)):(r.place(`shelf`,t*(s-.72),l,f*.5-c*.5,-t*$/2),s>11&&r.place(`shelf`,t*(s-.78),l,-.2,-t*$/2)),r.place(i?`assemblyBench`:e?`desk`:`counter`,o,l,c*.34+1.16),r.place(`tree`,t*(s-1.5),l,c-1.52),r.lamp(o,l+u-.2,c*.69,.56,9),r.lamp(o,l+u-.2,-c*.76,.56,8);for(let e of[-1,1])r.lamps.push([t*s*.39,l+u*.57,e*(c-.65),7.2,6.7,`window`]);if(n&&di(e)){let e=t*s*.35;r.place(`wardCot`,e,l,c-1.66,$),r.place(`nightstand`,e+t*1.52,l,c-1.16,$),r.lamp(e,l+2.31,c-.53,.31,4.2),r.box(e-t*1.62,l+2.46,c-1.82,.06,.08,2.87,Z.brass),r.place(`wardScreen`,e-t*1.62,l,c-1.125),r.solid.box(e-t*1.62,l+.31,c-1.125,.106,2.15,1.38,Z.linen)}else c>9&&r.place(e%3==1?`train`:`windowSeat`,t*s*.35,l,c-.95,$)}let p=s*.48;r.place(`rug`,p,l,.01),r.place(i?`counter`:`sofa`,p,l,-1.62),r.place(i?`assemblyBench`:`table`,p,l,.05),r.place(i?`sweets`:`armchair`,p+2,l,.47,-1.56),r.place(e%3==0?`hearth`:`wardrobe`,s-1.05,l,1.43,-$/2),r.lamp(p,l+u-.2,0,.57,10),r.lamp(0,l+u-.2,c*.69,.48,8),e||r.place(`rug`,0,l,c*.73)}r.slab(s,c,r.top,null);for(let e=0;e<5;e++)r.solid.box(0,-2,12.43+e*.36,6.52+e*.26,2.52-e*.145,1.68,G.basalt);return r.box(0,-.5,11.51,3.14,1.03,.65,G.basalt),r}function Ri(e,t=19,n=1){let r=e===`spire`,i=e===`bell`,a=r?39.4:i?6:26,o=r?1.085:1.22,s=r?14:i?18.4:t,c=new Ni(a,a,o,r?25.4:s,r,n);if(c.footing=[r?3.35:i?.455:2.7,0,0],c.purpose=r?`Spire`:i?`Clockworks`:`Exchange`,r){zi(c);for(let e=0;e<24;e++)c.bay($/2-(e+.5)*$/12,a*ji($/24),0,2*a*Ai($/24),o,14-o,e%4==1,Z.slate);for(let e of[c.shell,c.solid])e.cone(0,1.035,0,a,a,.05,Z.tile,24)}else{for(let e=0;e<4;e++){let t=i?3:9,n=2*a/t;for(let r=0;r<t;r++)c.bay(e*$/2,a,(r+.5)*n-a,n,o,(i?6.93:6.9)-o,r===(t-1)/2&&(!i||!e),Z.slate);let r=i?6.93:6.9,l=Math.max(1,Math.round((s-r)/5.7));for(let i=0;i<l;i++){let o=(s-r)/l;for(let s=0;s<t;s++)c.bay(e*$/2,a,(s+.5)*n-a,n,r+i*o,o,!1,Z.slate)}}c.slab(a,a,o,null)}r||(c.place(`orrery`,0,o,0),c.place(`chandelier`,0,o+7.2,0),c.shell.rod([0,o+9.16,0],[0,c.top,0],.058,Z.brass));let l=(e,t,n=.015)=>[t*ji(e),o+n,t*Ai(e)];for(let e=0;e<96;e++){let t=e*$/48,n=(e+1)*$/48;for(let e of i?[1.59,2.82,3]:[1.59,4.1,4.42,7.92,8.1,r?19:14,r?31:21])c.detail.quad(l(t,e),l(n,e),l(n,e+.077),l(t,e+.077),Z.brass);if(e%4==0){let n=l(t,i?2.75:e%12?5.8:7.85,.022);for(let e of[-1,1])c.detail.tri(l(t,1.59,.022),l(t+e*.123,i?1.93:3.18,.022),n,e<0?Z.blue:Z.brass)}}if(i){for(let e of[-1,1])c.place(`shelf`,e*4.98,o,-1.75,-e*$/2),c.place(`desk`,e*3.87,o,3,$),c.lamp(e*3.23,s,1,s-5.1,10);return c.place(`tree`,0,o,-4.7),c}let u=r?6:4;for(let e=0;e<u;e++){let t=r?$/2-$/8+(e+.5)*2*$/u:(e+.5)*2*$/u,i=(e,n)=>[e*ji(t)+n*Ai(t),n*ji(t)-e*Ai(t)],a=(e,n,r,a=$)=>{let[s,l]=i(n,r);c.place(e,s,o,l,t+a)},l=r?26:13.5,[d,f]=i(0,l);c.place(`chandelier`,d,o+6,f,t),c.shell.rod([d,o+6+1.93*n,f],[d,s,f],.042,Z.brass);for(let e=0;e<14;e++){let t=e=>{let[t,n]=i((e/7-1)*5.6,l);return[t,o+4.57-1.12*Math.sin(e*$/14),n]};c.detail.rod(t(e),t(e+1),.122,Z.spruce,8);let[n,r,a]=t(e+.5);c.detail.ornament(n,r-.167,a,.129,e%2?G.bulb:G.bauble)}for(let t of[-1,1]){let[n,u]=i(t*5.6,l);for(let e of[c.shell,c.solid])e.cone(n,o,u,.65,.53,s-o,Z.slate,12);for(let e of[.14,.46,3.3,s-o-.52])c.detail.cone(n,o+e,u,.76,.76,.14,Z.brass,12);r&&(a(`windowSeat`,t*5.36,35),a(`train`,t*5.37,33.11),a(`readingLamp`,t*6.92,34.62),a(`shelf`,t*6.6,23,-t*$/2)),a(`tree`,t*4.12,l-1.37),a(e%2?`sweets`:`workbench`,t*2.29,l),a(e%2?`shelf`:`desk`,t*2.2,l+4);let[d,f]=i(t*2.26,l+1);c.lamp(d,s,f,s-5,12)}if(a(`rug`,0,l-3),r)continue;let p=l*.54;a(`sofa`,0,p),a(`rug`,0,p-1.39),a(`table`,0,p-1.41),a(`armchair`,-2.2,p-1.42,1.45);let[m,h]=i(0,p-1.45);c.lamp(m,c.top,h,c.top-5,11)}return c}function zi(e){let t=15.74,n=18.6,r=(e,t,n)=>[t*ji(e*2*$/96),n,t*Ai(e*2*$/96)],i=(t,n,i,a,o,s,c)=>{let l=r(t,n,a),u=r(t,i,a),d=r(t+1,i,o),f=r(t+1,n,o);e.shell.quad(l,u,d,f,c),e.solid.quad(l,u,d,f,c);let p=([e,t,n])=>[e,t-s,n];e.shell.quad(p(f),p(d),p(u),p(l),Z.slate);for(let[t,n]of[[l,f],[u,d]])e.shell.quad(t,n,p(n),p(t),Z.brass)},a=(t,n,i,a)=>{let o=r(t,n,i),s=r(t+1,n,a),c=r(t+1,n,a+1.28),l=r(t,n,i+1.28);e.solid.quad(o,s,c,l,Z.trim),e.shell.glazing.quad(o,s,c,l,Z.glass),e.shell.rod(l,c,.074,Z.brass,6),e.detail.rod(o,l,.05,Z.brass,6),e.detail.rod(o,s,.039,Z.light,5)};for(let o=0;o<96;o++){let s=n=>e.base+(t-e.base)*Math.min(1,n/92),c=s(o),l=s(o+1);if(i(o,14,n,c,l,.28,Z.oak),a(o,14,c,l),o<92&&(a(o,n,c,l),(o<21||o>=27)&&a(o,n,t,t)),o%12==6){let[t,,n]=r(o,16.35,c);for(let r of[e.shell,e.solid])r.cone(t,e.base,n,.41,.39,c-e.base,Z.slate,10)}}let o=r(0,14,t),s=r(0,n,t),c=r(0,n,17.02),l=r(0,14,17.02);e.solid.quad(o,s,c,l,Z.slate),e.shell.quad(o,s,c,l,Z.slate),e.shell.rod(c,l,.08,Z.brass);for(let i=0;i<24;i++){let a=i*4,o=r(a,40,t),s=r(a+4,40,t),c=r(a+4,40,25.4),l=r(a,40,25.4);e.shell.glazing.quad(o,s,c,l,Z.towerGlass),e.solid.quad(o,s,c,l,Z.glass);let u=(e,t,n)=>{let i=r(a,n,t),o=r(a+4,n,t);return[i[0]+(o[0]-i[0])*e/4,t,i[2]+(o[2]-i[2])*e/4]};for(let i=0;i<4;i++){let o=r(a+i,n,t),s=r(a+i+1,n,t);for(let n of[e.shell,e.solid])n.quad(o,s,u(i+1,t,42.8),u(i,t,42.8),Z.tile);e.shell.quad(r(a+i,n,14),r(a+i+1,n,14),u(i+1,14,44.5),u(i,14,44.5),Z.slate),e.shell.quad(o,s,r(a+i+1,n,14),r(a+i,n,14),Z.brass)}let d=$/2-(a+2)*$/48,f=(n,r,i=0,a=0)=>e.place(n,r*Ai(d+a),t,r*ji(d+a),d+a+i);for(let t=0;t<4;t++)for(let n of[20.97,21.12,31.45,35.28,35.43]){let i=n===31.45?.069:.023;e.detail.quad(r(a+t,n,15.746),r(a+t+1,n,15.746),r(a+t+1,n+i,15.746),r(a+t,n+i,15.746),Z.brass)}for(let[t,n,r,i]of[[19.97,35,8,13],[8.07,36,10,19]]){let a=n*ji($/24);e.lamps.push([a*Ai(d),t,a*ji(d),r,i])}let p=(i*7+Math.floor(i/5))%9;f(i%3?`windowSeat`:`desk`,36.6,$),p%2&&f(`conservatory`,36.8,$,.086),e.lamps.push([37.9*Ai(d),18.53,37.9*ji(d),8,6,`sky`]),p===0||p===4?(f(`tree`,28.6),f(`conservatory`,28.9,0,-.079)):p===2||p===7?(f(`desk`,29.25,.08),f(`rug`,29.75),f(`armchair`,30.39,$-.36,.017)):(f(`shelf`,29,$,-.036),f(`shelf`,29,$,.041),f(`readingLamp`,27.74,0,.068),p%2&&f(`conservatory`,29.98)),i%2?(f(`sofa`,25,$),f(`rug`,23.4),f(i%3?`table`:`train`,23.4),f(`armchair`,23.28,$*.53,-.081),p%3&&f(`armchair`,23.41,-$*.56,.081),e.lamp(23.4*Ai(d),25.4,23.4*ji(d),5.81,10)):p%3==1&&f(`conservatory`,24.65)}}function Bi(e,t){let n=new Ni(43,43,2,46,!0);n.purpose=t?`Observatory`:`Winter garden`,n.shell=e,n.solid.glazing=e.glazing,t||(n.solid.cone(0,2,0,9.4,9.4,.84,G.basalt,48),n.solid.cone(0,2.84,0,1.4,.53,18,Z.walnut,12));for(let r=0;r<8;r++){let i=(r+.5)*$/4,a=(e,t,r=i,a=$)=>n.place(e,t*Ai(r),2,t*ji(r),r+a);if(t)a(`orrery`,24),a(`desk`,28,i-.07),a(`shelf`,28,i+.07),a(`rug`,31),a(`table`,31),a(`sofa`,32.6),a(`readingLamp`,32.6,i-.054),n.place(`chandelier`,27*Ai(i),9,27*ji(i)),e.rod([27*Ai(i),11,27*ji(i)],[27*Ai(i),41.94,27*ji(i)],.036,Z.brass,6);else{let e=24*Ai(i),t=24*ji(i);n.solid.cone(e,2,t,7.42,7.69,1.39,G.basalt,24),n.solid.cone(e,3.39,t,.52,.23,7,Z.walnut,8),n.solid.cone(15.63*Ai(i),2,15.63*ji(i),.28,.21,5,G.bronze,8),n.lamps.push([15.63*Ai(i),5.83,15.63*ji(i),7,8]);for(let e of[-1,1]){let t=i+e*.248;n.solid.rod([15.78*Ai(t)-1.47*ji(t),2.32,15.78*ji(t)+1.47*Ai(t)],[15.78*Ai(t)+1.47*ji(t),2.32,15.78*ji(t)-1.47*Ai(t)],.34,Z.walnut,8)}}a(`windowSeat`,39,i,0),a(`windowSeat`,39,i+.087,0)}return n}var Vi={x:15947,z:-15.5},Hi=(e,t)=>Math.abs(e-Vi.x)<14&&Math.abs(t-Vi.z)<12,Ui={x:-4.6,z:-5.5};function Wi(e,t,n,r,i){e.box(t,n,r,1.15,.75,.883,G.cedar);for(let i of[-1,1]){for(let i of[.04,.63])e.box(t,n+i,r+.455,1.15,.087,.048,G.leather);e.box(t+i*.385,n,r,.064,.776,.928,G.iron)}e.box(t,n+.21,r+.452,.51,.31,.038,G.canvas);for(let a=0;a<4;a++)e.box(t-.045,n+.268+.051*a,r+.475,.127+(i+a)%4*.059,.014,.013,G.graphite);e.rod([t+.16,n+.336,r+.47],[t+.16,n+.336,r+.499],.059,G.lacquer,10)}function Gi(){let e=new Ni(8,10,.57,8.5),t=e.shell,n=e.detail,r=e.base;e.purpose=`Bindery`,e.box(0,r-2,0,16,2,20,Z.oak),e.box(0,r,-9.84,16,5.64,.32,Z.masonry);for(let e=0;e<22;e++)t.box(0,r,-9.45+e*.9,15.67,.01,.028,G.leather);for(let e of[-1,1]){t.box(4.8*e,r+2.23,-9.63,5.4,2.61,.16,Z.panel);for(let t=0;t<17;t++)n.box((2.26+t*.309)*e,r+2.24,-9.531,.046,2.582,.091,G.brass);for(let t of[0,1,2,3])n.box(4.8*e,r+2.25+t*.839,-9.498,5.31,.059,.2,Z.oak);for(let t=0;t<47;t++){if(t%4==1)continue;let i=(2.413+t%16*.309)*e,a=r+2.34+Math.floor(t/16)*.839;n.box(i,a,-9.495,.226,.398+.259*Math.sin(t*5.3),.14,t%3?Z.blue:Z.red),n.box(i,a+.1,-9.414,.133,.05,.013,G.canvas)}t.box(1.85*e,r,-9.61,.18,5.65,.21,G.graphite)}for(let[e,n,i]of[[1.58,-9.63,Z.panel],[1.31,-9.57,G.brass],[1.22,-9.51,G.bottle],[.92,-9.45,G.clock]]){t.rod([0,r+3.24,n],[0,r+3.24,n+.084],e,i===G.clock?G.brass:i,48);for(let a=0;a<48;a++){let o=a*Math.PI/24,s=(a+1)*Math.PI/24,c=t=>[e*Math.cos(t),r+3.24+e*Math.sin(t),n+.084];t.tri([0,r+3.24,n+.084],c(o),c(s),i,[.5,.5,.5+.45*Math.cos(o),.5+.45*Math.sin(o),.5+.45*Math.cos(s),.5+.45*Math.sin(s)])}}for(let e=0;e<48;e++){let n=e*Math.PI/24,i=e=>[e*Math.cos(n),r+3.24+e*Math.sin(n),-9.34];t.rod(i(e%4?.94:.82),i(1.117),e%4?.014:.04,G.gold,6)}e.lamp(0,r+5.42,-6.7,1.81,13),e.lamp(0,r+5.42,.36,1.54,11),e.solid.quad([-2,r,9.92],[-2,r-.58,12.32],[2,r-.58,12.32],[2,r,9.92],G.cedar);for(let e=0;e<6;e++)t.box(0,r-1,10.16+e*.4,4,.968-.095*e,.42,G.cedar);for(let n of[-1,1]){e.box(n*7.86,r,0,.28,5.64,20,Z.masonry),e.box(n*4.99,r,9.84,6.02,1.18,.32,Z.masonry),e.box(n*4.99,r+3.83,9.84,6.02,1.81,.32,Z.masonry),e.box(n*7.72,r+1.18,9.84,.56,2.65,.32,Z.masonry),e.box(n*2.26,r+1.18,9.84,.52,2.65,.32,Z.masonry),e.solid.box(n*4.98,r+1.18,9.84,5.02,2.65,.055,G.pane);let i=(e,t)=>[n*4.98+e,r+t,9.84],a=[i(-2.51,1.18),i(2.51,1.18),i(2.51,3.83),i(-2.51,3.83)];t.glazing.quad(...a,Z.glass);for(let e=-3;e<=3;e++)t.box(n*4.98+e*.822,r+1.16,9.84,.082,2.73,.2,G.graphite);for(let e of[1.16,2.73,3.22,3.79])t.box(n*4.98,r+e,9.84,5.12,.086,.2,G.graphite);for(let e of[1.09,3.87,5.21])t.box(n*4.98,r+e,9.99,6.03,.122,.324,G.brass);for(let e of[2.12,7.76]){t.box(n*e,r,10,.29,5.65,.29,G.graphite);for(let i of[.02,.3,4.88,5.45])t.box(n*e,r+i,10,.35,.14,.35,G.gold)}t.box(n*2.32,r+3.48,10.25,.28,.62,.24,G.lamp);for(let e=0;e<17;e++){let i=n*(.25+.5*e),a=r+7.57-Math.abs(i)*.24;t.box(i,a,0,.52,.21,21.42,G.roof),t.box(i,a+.2,0,.52,.127,21.46,G.snow)}for(let e of[-9.95,9.95])t.tri([0,r+7.67,e],[n*8,r+5.64,e],[0,r+5.64,e],G.bottle),t.rod([0,r+7.69,e],[n*8.48,r+5.63,e],.134,G.brass,10);for(let e=0;e<4;e++){let i=-8.45+e*5.16;t.box(n*7.58,r,i,.29,5.67,.29,G.graphite),t.rod([n*7.58,r+3.9,i],[n*5.89,r+5.59,i],.115,G.brass,8),t.rod([n*7.58,r+5.56,i],[0,r+7.51,i],.114,G.cedar),t.box(n*3.86,r+5.43,i,7.79,.24,.19,G.cedar),t.rod([n*3.82,r+5.61,i],[n*3.82,r+6.51,i],.069,G.brass,8)}for(let i of[-5.7,3.35])e.lamp(n*3.95,r+4.98,i,1.12,15),t.cone(n*3.95,r+5,i,.53,.13,.37,G.bottle,18),t.cone(n*3.95,r+4.99,i,.48,.47,.02,G.lamp,18);e.place(`shelf`,n*7.04,r,4.74,-n*Math.PI/2),e.place(`shelf`,n*7.04,r,.76,-n*Math.PI/2),t.box(n*1.12,r+.013,.1,.065,.012,18,G.brass)}e.solid.box(0,r+5.66,0,16,.11,20,G.roof),e.box(0,r+3.86,9.84,4,1.78,.32,G.bottle);for(let e of[-1,1]){for(let n=0;n<3;n++)t.box(e*(1.3-n*.15),r+4.54+n*.185,10.065,.974+n*.29,.074,.088,G.brass);for(let n=0;n<9;n++){let i=e*(.035+.071*n);t.box(i,r+4.28+.166*Math.sin(n*.3),10.154,.073,.74,.087,G.pearl)}}t.box(0,r+4.23,10.206,.048,.85,.077,G.gold),e.place(`desk`,-4.48,r,6.17,Math.PI),e.place(`workbench`,4.83,r,6.5,Math.PI),e.place(`workbench`,-4.5,r,-8.45,0);for(let i of[3.05,4.45,5.85]){e.box(i,r,-5.84,1.39,3.87,4.44,G.cedar),e.solid.box(i,r,-3.29,1.18,3.86,.94,G.cedar);for(let e=0;e<4;e++)t.box(i,r+e*.968,-3.57,1.45,.091,.18,G.graphite),Wi(n,i,r+.103+e*.968,-3.32,e)}let{x:i,z:a}=Ui;e.box(i,r,a,3,.84,1.94,G.bottle),e.box(i,r+.84,a,3.19,.105,2.03,G.graphite);for(let n of[-1,1])e.box(i+n*1.29,r+.94,a,.19,1.39,1.21,G.bottle),t.cone(i+n*.94,r+.94,a,.071,.071,1.25,G.brass,12);e.box(i,r+2.28,a,2.85,.21,1.42,G.bottle),t.cone(i,r+1.69,a,.174,.174,1.32,G.iron,14),t.box(i,r+1.62,a,2.22,.114,1.19,G.brass);for(let e=0;e<24;e++){let n=e=>[i+.612*Math.cos(e*Math.PI/12),r+2.967,a+.612*Math.sin(e*Math.PI/12)];t.rod(n(e),n(e+1),.048,G.lacquer,8),e%4==0&&t.rod([i,r+2.967,a],n(e),.035,G.brass,7)}for(let e=0;e<5;e++)t.box(i+.51,r+.95+e*.026,a-.1,.61,.026,.76,e%2?G.canvas:G.pearl);return e}var Ki={x:16099.98,z:496.55},qi=(e,t)=>Math.abs(e-Ki.x)<6&&Math.abs(t-Ki.z)<6;function Ji(){let e=new K;e.cone(0,-.29,0,.32,.23,.48,G.basalt,8),e.box(0,.18,0,.215,2.1,.21,G.cedar);for(let t of[-1,1]){e.box(0,.22,t*.11,.19,1.64,.021,G.pearl);for(let n=0;n<32;n++)e.box(.035,.23+n*.05,t*.124,n%4?.065:.121,.014,.009,n%4?G.graphite:G.berry)}return e.box(.175,1.94,0,1.056,.102,.14,G.bronze),e.rod([0,1.52,0],[.389,1.94,0],.043,G.brass),e.rod([.548,1.93,0],[.548,1.74,0],.024,G.iron),e.cone(0,2.16,0,.26,.045,.48,G.berry,8),e.ornament(0,2.63,0,.082,G.brass),e}var Yi={x:16588,z:-3492},Xi=(e,t)=>Math.abs(e-Yi.x)<25&&Math.abs(t-Yi.z)<25||Math.abs(e-Yi.x)<5&&t>Yi.z&&t<-3281||e>16553&&e<Yi.x&&Math.abs(t+3286)<5,Zi=e=>(e-4.5)*2.9,Qi=157,$i=125;function ea(e){let t=new K,n=e(Yi.x,Yi.z),r=(t,r)=>e(Yi.x+t,Yi.z+r)-n,i=(e,t,n)=>{let i=t*Math.PI/20,a=(n?19:16.4)*Math.cos(i),o=-6-e*2.4+(n?.3:0);return[a,r(a,o)-.49+Math.sin(i)**.54*((n?8.5:5.82)+.37*Math.sin(e*2.7+t*1.42)),o]};for(let e=0;e<20;e++){for(let n=0;n<6;n++)for(let r of[!0,!1]){let a=(t,a)=>i(n+a,e+t,r);t.quad(a(0,0),a(1,0),a(1,1),a(0,1),r?$i:(e+n)%4?Qi:G.quartz)}for(let n of[0,6])t.quad(i(n,e,!0),i(n,e+1,!0),i(n,e+1,!1),i(n,e,!1),Qi);if(e>1&&e<18){let[n,r,a]=i(0,e,!1),o=.46+.88*Math.cos(e*13)**2;t.cone(n,r-o+.11,a,.018,.256,o,Qi,6),t.cone(n,r-o,a,.003,.056,.18,G.flux,6)}}for(let e=0;e<10;e++){let n=Zi(e),i=r(n,-18);t.box(n,i-1,-18,2.93,6.8,2.5,Qi),t.box(n,i+.69,-16.7,1.94,1.53,.16,G.blue);for(let e=-1;e<=1;e++)t.cone(n+.41*e,i+.8,-16.6,.11,0,1.22-.44*Math.abs(e),G.flux,6);for(let e=0;e<11;e++){let i=(e-5)*.305,a=n+1.22*Math.sin(i),o=-13.6-1.46*Math.cos(i);t.cone(a,r(a,o)-.16,o,.28,.21,.64,$i,7)}}function a(e,n,i){let a=r(e,n);for(let r=0;r<7;r++){let o=1.64-.087*r;t.box(e,a-.71+r*.63,n,i?o:2.96,.618,i?2.96:o,r===4?G.blue:r===5?Qi:$i)}t.box(e,a+3.69,n,i?.94:1.56,.75,i?1.56:.94,$i)}function o(e,n,i){let a=r(e,n);t.cone(e,a-1,n,2.67,1.84,i+1,$i,12);for(let[r,o,s]of[[-.45,2.15,G.blue],[0,2.4,Qi],[.45,2.45,$i]])t.cone(e,a+i+r,n,o-.21,o,.45,s,12);for(let r=0;r<12;r++){let o=r*Math.PI/6,s=e+2*Math.cos(o),c=n+2*Math.sin(o);t.cone(s,a+i+.9,c,.44,.32,r%2?.35:1.12,$i,6)}t.cone(e,a+i+.9,n,1.5,.11,3.7,Qi,8),t.cone(e,a+i+4.58,n,.14,.02,1.8,G.brass,7);for(let r=0;r<2;r++)t.quad([e,a+i+6.23-r*.57,n],[e+2.48,a+i+6-r*.57,n+.52],[e+1.31,a+i+5.72-r*.57,n+.1],[e,a+i+5.74-r*.57,n],r?G.brass:G.berry)}for(let e of[-1,1]){for(let t=0;t<8;t++)a(e*18,-5+t*3,!0);for(let t=0;t<3;t++)a(e*(9+t*3),18,!1);o(18*e,18,5.18),o(5.84*e,18,7.35);for(let n=0;n<4;n++){let i=e*15.78,a=-2.8+n*4,o=r(i,a);t.cone(i,o-.34,a,1.06,1.24,1.29,Qi,12),t.cone(i,o+.89,a,1.26,1.29,.1,G.brass,12)}}let s=r(0,18);t.box(0,s+4.25,18,9,.96,2.47,Qi),t.box(0,s+5.21,18,9,.34,2.62,$i);for(let e=-3;e<=3;e++){let n=e*.9,r=2.46-Math.abs(e)*.55;t.cone(n,s+5.55,18,.43,.03,r,Qi,6),t.cone(n,s+5.48+r,18,.09,0,.44,G.flux,6),t.rod([n,s+4.23,19.27],[n,s+5.12,19.27],.072,G.flux)}return t}var ta={x:16551,z:-3286};function na(){let e=new K;e.cone(0,-.34,0,.74,.63,.58,G.basalt,12),e.cone(0,.24,0,.55,.46,.35,G.bronze,12);for(let t=0;t<5;t++)e.cone(0,.56+.09*t,0,.51,.51,.04,G.brass,18);for(let t=0;t<6;t++){let n=t*Math.PI/3,r=.41*Math.sin(n),i=.41*Math.cos(n);e.cone(r,.94,i,.047,.041,.72,G.bronze,8),e.cone(r,.32,i,.098,.061,.21,G.brass,8)}e.cone(0,.95,0,.53,.43,.12,G.brass,18),e.cone(0,1.61,0,.5,.53,.09,G.brass,18),e.cone(0,1.7,0,.59,.13,.31,G.berry,18),e.ornament(0,2.04,0,.139,G.brass);for(let t of[-1,1])e.cone(.82*t,-.22,0,.113,.11,.89,G.bronze,10),e.rod([.82*t,.67,0],[.4*t,.67,0],.115,G.bronze,10),e.ornament(.82*t,.67,0,.141,G.brass);return e}var ra={base:1.559,z:-9.31,r:1.034,straight:5},{r:ia,straight:aa,z:oa,base:sa}=ra,ca=aa+Math.PI*ia,la=ca*2;function ua(e,t=0){let n=(e%la+la)%la,r=n%ca,i=n<ca?1:-1,a=Math.max(0,r-aa)/ia;return{x:i*(Math.min(aa,r)-aa/2+(ia+t)*Math.sin(a)),z:oa+i*(ia+t)*Math.cos(a),yaw:Math.PI/2+a+(i<0?Math.PI:0)}}var da={x:3.2,z:4.63,deck:1.38};function fa(e){let{x:t,z:n,deck:r}=da,i=e.detail;e.box(t,.774,n,1.21,r-.774,.704,G.green);for(let e of[-1,1]){for(let r of[-1,1]){let a=t+e*.467,o=n+r*.301;i.rod([a,.68,o-.046],[a,.68,o+.046],.14,G.graphite,18),i.rod([a,.68,o-.054],[a,.68,o+.054],.088,G.brass,18),i.rod([a,.68,o-.062],[a,.68,o+.062],.038,G.iron,14),i.rod([a,.756,o],[a,.861,o],.029,G.brass,8)}i.box(t,r-.06,n+e*.353,1.26,.06,.03,G.brass),i.box(t,.85,n+e*.354,1.09,.377,.014,G.cedar);for(let a of[-1,1])i.rod([t+e*.51,r-.08,n+a*.259],[t+e*.635,r+.2,n+a*.259],.026,G.brass,9);i.rod([t+e*.635,r+.2,n-.26],[t+e*.635,r+.2,n+.26],.031,G.iron,9)}for(let e=-6;e<=6;e++)i.box(t+e*.093,r-.004,n,.087,.012,.68,G.cedar)}function pa(e){fa(e);let t=e.detail;e.box(1.27,.54,oa,10.72,.92,2.76,G.green),e.box(1.27,1.46,oa,10.72,.099,2.81,G.cedar);for(let e=0;e<10;e++){let n=-3.55+e*1.065;t.box(n,.68,oa+1.39,.975,.713,.06,G.bronze),t.box(n,.72,oa+1.425,.9,.62,.03,G.green),t.rod([n-.11,1.2,oa+1.49],[n+.11,1.2,oa+1.49],.022,G.brass)}let n=(e,t,n)=>{let r=ua(la*e/180,t);return[r.x,sa+n,r.z]};for(let e=0;e<180;e++){t.rod(n(e,-.134,.011),n(e,.134,.011),.016,G.leather,4);for(let r of[-.076,.076])t.rod(n(e,r,.032),n(e+1,r,.032),.01,G.iron,6)}for(let e of[-1,1])t.box(5.34,sa,oa+e*.454,2.58,.515,.066,G.iron),t.box(5.34,sa+.489,oa+e*.454,2.58,.026,.076,G.brass),t.box(4.095,sa,oa+e*.392,.12,.45,.082,G.berry);for(let e=0;e<13;e++)t.box(4.08+e*.206,sa+.512,oa,.112,.036,.976,G.green);for(let e=0;e<8;e++){let n=-1.86+e*.53;t.box(n,sa,oa-.647,.479,.327,.313,G.cedar),t.box(n,sa+.027,oa-.481,.326,.275,.023,G.green),t.box(n,sa+.105,oa-.463,.109,.129,.017,G.window),t.box(n,sa+.328,oa-.63,.507,.04,.384,G.brass);for(let e of[-1,1])t.box(n+e*.12,sa,oa-.321,.046,.079,.097,G.brass);t.box(n,sa+.077,oa-.327,.317,.027,.116,G.canvas)}e.box(-5.37,.54,oa,2.56,.92,2.76,G.green),e.box(-5.37,1.46,oa,2.56,.099,2.81,G.cedar);for(let e of[-.34,.436]){t.box(-4.22,sa,oa+e,.08,.397,.64,G.green),t.box(-4.55,sa+.41,oa+e,.74,.041,.67,G.brass);for(let n of[-1,1])t.box(-4.57,sa,oa+e+n*.303,.716,n===1?.029:.417,.032,G.cedar);t.box(-4.57,sa,oa+e+.303,.716,.041,.032,G.brass)}for(let[e,n]of[[-5.46,.876],[5.51,.92],[-2.97,-.252]]){t.cone(e,sa,oa+n,.299,.292,.029,G.iron,24),t.cone(e,sa+.029,oa+n,.224,.222,.002,G.brass,24),t.box(e,sa+.031,oa+n,.241,.002,.038,G.canvas);for(let r of[-1,1])t.box(e+r*.111,sa+.031,oa+n,.037,.002,.234,G.canvas)}e.lamps.push([-5.64,2.46,oa,2.3,1.21,`fire`]),e.lamps.push([0,2.53,oa,4,1.3,`fire`],[4.34,2.18,oa,1.76,.91,`fire`])}var ma={x:-19901,z:[-11911,-11701],y:90.92},ha=(e,t)=>e===ma.x&&ma.z.includes(t),ga=(e,t)=>Math.abs(e-ma.x)<9&&ma.z.some(e=>Math.abs(t-e)<32);function _a(){let e=new K,t=e.collision=new K;for(let n of[e,t]){n.box(0,-.52,-12.58,5,.52,17,Z.walnut);for(let e=0;e<4;e++)n.box(0,-.55-e*.145,-21.32-e*.46,5,.405,.5,Z.oak);for(let e of[-1,1]){n.box(e*2.42,0,-12.65,.16,.88,16.85,va);for(let t=0;t<5;t++)n.box(e*2.35,-1.5,-4.5-t*4,.33,2.68,.33,Z.walnut)}}for(let t=0;t<50;t++)e.box(0,.002,-4.255-t*.34,4.83,.015,.324,t%4?Z.oak:Z.walnut);for(let t of[-1,1]){e.box(t*2.42,.89,-12.65,.21,.061,16.87,G.brass);for(let n=0;n<5;n++){let r=-4.5-n*4;e.cone(t*2.35,1.18,r,.258,.19,.15,G.brass,8),e.cone(t*2.35,1.33,r,.179,.03,.38,398,6)}}return e}var va=395,ya=[-16,-4,4,16],ba={x:-19768,z:-11884,y:90},xa=(e,t)=>e===ba.x&&t===ba.z,Sa=(e,t)=>Math.abs(e-ba.x)<34&&Math.abs(t-ba.z+15)<58,Ca=395,wa=396,Ta=397,Ea=398,{cos:Da,sin:Oa,PI:ka}=Math,Aa=[-13,-6,6,13];function ja(e,t,n){let r=n*2.4,i=1.47*Math.sqrt(n/23);return{x:7.6*e+i*Da(r)+.14,y:.8+.37*Oa(n*18)+.48*(1-i/1.6),z:t+i*Oa(r)}}function Ma(){let e=new Ni(27,23,6.2,52),t=e.base,n=e.shell,r=new K;e.purpose=`Palace`,e.voids.push({x:0,y:t,z:17,w:2.55,d:6});let i=(t,n,i,a,o,s,c=Ca)=>{e.box(t,n,i,a,o,s,c),r.box(t,n,i,a,o,s,c)},a=(r,i,a,o,s)=>{n.glazing.box(r,t,i,a,s,o,171),e.solid.box(r,t,i,a,s,o,Ca)};for(let t of ya){for(let r of[n,e.solid])r.cone(t,-.42,28.42,1.46,1.31,.74,G.basalt,16);for(let e=0;e<16;e++){let r=e*ka/8;n.cone(t+1.18*Oa(r),-.28,28.42+1.18*Da(r),.27,.136,.51+.08*Oa(e*7),Ca,5)}}for(let e=0;e<7;e++){let t=e*ka/3,r=e?1.41:0;n.cone(-10+Da(t)*r,-.38,-32+Oa(t)*r,.99,.847,1.54,Ca,6)}n.cone(-10,1.073,-32,1.93,1.93,.093,G.snow,12),e.solid.cone(-10,-.4,-32,2.24,2.14,1.566,Ca,12),i(0,-3,-4,53,3+t,30);for(let e=0;e<40;e++)i(0,t-(e+1)*.145-2,-47.18-e*.36,6,2,.38);i(0,t-.71,-33,6,.71,28.06);for(let r of[-1,1]){i(r*2.91,t,-33,.19,.83,28),n.box(r*2.91,t+.83,-33,.21,.059,28,Ea);for(let e=0;e<5;e++){let t=-46+e*6.5;i(r*2.65,-3,t,.74,11,.77),n.cone(r*2.65,8,t,.58,.02,1.7,Ea,6);for(let e of[-1,1])n.rod([r*2.65,1,t],[r*2.65,5.56,t+e*3.24],.42,Ca,6)}i(r*15,-3,17,23,3+t,12),i(r*25,-3,28,3,17,12),i(r*13,-3,34,27,17,1.4),i(r*13.58,t,22,22,7.82,1.9),i(r*13,13.9,27,27,2.4,16),i(r*2.68,t,16.5,.34,.94,11),i(r*13.1,.51,24.3,21.34,.73,2.6),e.box(r*13,1.24,25.51,21.14,.69,.19,Ca);for(let e=0;e<25;e++){let t=r*(.55+e*.91),i=27+4.66*Oa(17*e),a=1+5*(.5+.5*Da(e*32+r));n.cone(t,13.9-a,i,.02,.56,a,e%4?Ca:Ea,6)}e.lamp(13*r,13.9,28,6,14);for(let e=6;e<28;e++){let t=r*(.42+e*.84),i=.48+.43*(1+Da(e*1.7)),a=33.46-i*.54,o=3.6+2.37*Oa(e*2.4);n.cone(t,-.5,a,i,i*.69,o,Ca,6),n.cone(t,o-.5,a,i*.69,.01,1.81,Ca,6),n.cone(t,o+1.28,a,.03,i,12.72-o,Ca,6),n.cone(t,-.5,a,i*.32,.025,.82+.44*Math.abs(Da(e)),Ea,6);for(let r=0;r<3;r++){let o=t+.49*Oa(e+r),s=a-i-.31*r;n.cone(o,-.14,s,.29,.02,.38+.71*Math.abs(Oa(6*e+r)),r===1&&e%4==1?Ta:Ea,5)}}}for(let e=0;e<32;e++)i(0,t-(e+1)*.155-2,11.2+e*.39,5,2,.406);i(0,.51,24.3,5,.73,2.6),e.box(0,1.24,25.53,5,.69,.19,Ca),i(0,10,22,5.41,4,2),i(0,0,33.6,10.6,14,1.32),e.solid.box(0,-.21,31.66,8.32,2.17,3.81,Ca),e.solid.cone(0,1.41,32.26,2.24,1.77,4.38,Ca,14),i(0,t+14,0,24,.7,40,wa);for(let o of[-1,1]){i(o*19,t+8,0,15,.76,41,wa),a(o*14,-18.7,24,.23,8),a(o*26,1,.24,39,8),i(o*11.77,t+7.88,0,.53,.51,40),n.glazing.box(o*11.77,t+8,0,.2,6,40,171),e.solid.box(o*11.77,t+8,0,.2,6,40,Ca),i(o*7,t+8,-18.7,10,6,.63);for(let e=0;e<7;e++){let a=-18.6+e*6.4;for(let[e,r]of[[11.77,14],[25.97,8]]){let s=e*o;i(s,t,a,.83,r,.83);for(let e of[.21,r-1,r-.53])n.cone(s,t+e,a,.86,.72,.24,G.brass,8);n.box(s-.43*o,t+1,a,.08,r-2.25,.113,Ea)}for(let e of[n,r]){let n=[11.77*o,t+8.2,a];for(let r=1;r<=6;r++){let i=r*ka/12,s=[o*11.77*Da(i),t+8.2+5.87*Oa(i),a];e.rod(n,s,.26,Ca,8),n=s}}}for(let e of[2.48,6.8,17,21.5])i(o*e,t,-18.78,.83,8,1),n.box(o*e,t+.6,-19.31,.15,6.87,.13,Ea);i(o*2.48,t+7.9,-18.78,1,6,1);for(let r of Aa){let i=7.6*o;e.box(i,t,r,4,.34,3.5,Ca);for(let e=0;e<23;e++){let i=ja(o,r,e);n.rod([i.x-.14,t+.34,i.z],[i.x,t+i.y,i.z],.044,Ea,5)}e.lamps.push([i,t+1.54,r,5.8,3.6,`sky`])}for(let r of[-15,-10,-5,5,10,15])e.box(24*o,t,r,2.21,.44,2.91,Ca),n.box(24*o,t+.44,r,2.04,.083,2.81,G.snow),n.cone(24*o,t+.53,r,.68,.17,.27,Ea,8);for(let n of[-16,16])e.place(`shelf`,o*15.6,t,n,n>0?ka:0);e.place(`desk`,o*17,t,-11),e.place(`orrery`,o*17,t,11);for(let[i,a,s,c,l]of[[5,-16,20,2.4,14.6],[20,-13,22,3.84,8.7],[20,12,16,3.2,8.7],[9,23,14,3,10]]){for(let e of[n,r]){e.cone(i*o,t+l,a,c,c*.68,s*.49,Ca,8),e.cone(i*o,t+l+s*.49,a,c*.68,.014,s*.51,Ea,8);for(let n=0;n<8;n++){let r=n*ka/4,u=Da(r)*c,d=Oa(r)*c;e.rod([i*o+u,t+l,a+d],[i*o+u*.68,t+l+s*.49,a+d*.68],.109,G.brass,6),e.cone(i*o+u*.8,t+l+.39,a+d*.8,.64,.01,s*(.44+n%2*.17),Ca,6)}}e.solid.cone(i*o,t+l,a,c,.02,s,Ca,8)}}i(0,t+5,-18.7,4.43,9,.61),n.glazing.box(0,14,20,23.55,6.2,.22,171),e.solid.box(0,14,20,23.55,6.2,.22,Ca);for(let[e,r]of[[-19.18,9],[19.79,10.4]]){let i=(n,i)=>[Oa(n)*i,t+r+Da(n)*i,e];for(let e=0;e<6;e++){let t=e*ka/3;n.rod(i(t,0),i(t,2.23),.079,Ea,6),n.rod(i(t,2.23),i(t+ka/3,2.23),.05,G.brass,6);for(let e of[-1,1])n.rod(i(t,.85),i(t+e*.34,1.56),.061,Ea,6),n.rod(i(t,1.93),i(t+e*.34,1.56),.042,G.brass,6)}n.ornament(0,t+r,e,.38,Ta)}for(let e of[n,r]){e.cone(0,t+14.6,2,7,4.3,9,Ca,12),e.cone(0,t+23.6,2,4.3,.01,17,Ea,12);for(let n=0;n<12;n++){let r=5.8*Da(n*ka/6),i=5.8*Oa(n*ka/6)+2;e.cone(r,t+14.6,i,1.6,.014,15+n%2*4,Ca,6)}}e.solid.cone(0,t+14.6,2,7,.01,26,Ca,12),e.box(0,t,7,3,.46,2,Ca),e.box(0,t+.46,7.85,2.71,2,.34,Ca);for(let r of[-1,1]){e.box(r*1.21,t+.46,7,.29,.51,1.66,Ca),n.box(r*1.21,t+.97,7,.31,.05,1.7,G.brass),n.ornament(r*1.21,t+1.06,6.25,.16,Ea);for(let e=1;e<6;e++)n.rod([r*e*.22,t+.47,7.65],[r*e*.22,t+2.45,7.65],.023,Ea,6)}for(let e=-6;e<=6;e++){let r=e*.21;n.rod([r,t+1,7.87],[r*2.32,t+5.6-Math.abs(r)*1.98,8.14],.122,e%2?Ca:Ta,6)}for(let e=0;e<32;e++){let r=e*ka/16;n.rod([Da(r)*1.4,t+.014,Oa(r)*1.4],[Da(r)*(e%2?3:5),t+.014,Oa(r)*(e%2?3:5)],.029,e%2?G.brass:Ea,6)}return{p:e,far:r}}var Na={x:11600,z:-5600,y:1552.71875},Pa=(e,t)=>e===Na.x&&t===Na.z,Fa=(e,t)=>Math.abs(e-Na.x)<41&&Math.abs(t-Na.z)<42,Ia=[[-12,17],[12,17],[0,-17]],{cos:La,sin:Ra,PI:za}=Math;function Ba(){let e=new Ni(26,21,4.44,38),t=e.shell,n=e.detail,r=new K,i=e.base;e.purpose=`Abbey`;let a=(t,n,i,a,o,s,c=Z.masonry)=>{e.box(t,n,i,a,o,s,c),r.box(t,n,i,a,o,s,c)},o=e=>{e(t),e(r)};a(0,-21,0,52,21,42,G.basalt),a(0,0,0,53,i,43,Z.slate);for(let e=0;e<24;e++)a(-26.73-e*.39,i-.14*(e+1)-3,0,.48,3,5,Z.slate);a(0,i-.72,27,47,.72,11.1,Z.slate);for(let e=-22;e<=22;e+=4)a(e,-20,25.56,1.42,20+i-.72,10,G.basalt),t.box(e,-9,30.61,.22,9.11,.18,G.bronze),t.box(e,-8.8,30.69,.088,8.86,.054,G.lamp);for(let n of[-1,1]){for(let e of[-11.48,11.48])a(n*26,i,e,.54,5.7,19.06);for(let e of[-8.52,8.52]){let t=e<0?-6:6;for(let[r,o]of[[e-5.4,t-1.45],[t+1.45,e+5.4]])a(n*14,i,(r+o)/2,.45,5.65,o-r);a(n*14,i+3.26,t,.45,2.39,2.92)}for(let e of[-2.96,2.96])a(n*20,i,e,12,5.65,.38);a(n*19.9,i,-14,12.22,5.7,.47),a(n*10.72,i,-14,6.59,5.7,.47),a(n*5.7,i+3.16,-14,3.52,2.54,.47),a(n*2,i,-14,4,5.7,.47);for(let e of[16.31,23.69])a(n*e,i,14,4.55,5.7,.42);for(let e of[4.32,11.68])a(n*e,i,18,4.65,5.7,.48);a(n*2.13,i,19.3,.4,5.7,3);for(let r of[-12,-9,-3,3,9,12]){let a=n*11.4;e.box(a,i,r,.61,4.86,.61,G.basalt);for(let e of[0,.35,3.54,4.33])t.box(a,i+e,r,.82,.18,.82,G.bronze);for(let e of[-1,1])t.rod([a,i+3.52,r],[a,i+4.84,r+e*1.24],.17,Z.walnut,8);t.box(a-n*.32,i+1.06,r,.054,1.32,.13,G.lamp)}a(n*18.42,i+5.61,0,15.86,.48,29,Z.slate),a(n*20,i+5.61,17.4,12.6,.48,7.12,Z.slate);for(let t of[-10,0,10])e.lamp(n*19,i+5.6,t,1.18,10);for(let t of[-10,10])e.lamp(n*12.48,i+5.57,t,1.28,7);for(let e of[-1,1])a(n*26,i+3.33,e*.97,.54,2.37,1.96);for(let e of[-2,2])a(n*26,i,e,.88,6.53,.71,G.basalt);for(let r=0;r<3;r++){let o=n*(6.6+r*3.21);a(o,i,14,.57,5.72,.57,G.basalt),e.box(o,i,14,.82,.33,.82,G.bronze),t.box(o,i+2.1,13.67,.22,1.36,.16,G.lamp)}for(let t=21;t<=32;t+=1.1)e.box(n*23.28,i,t,.27,1.21,.27,G.bronze);e.box(n*23.28,i+1,26.66,.28,.14,11.45,Z.brass),e.box(n*15,i,32.26,16.52,.91,.39,G.basalt);for(let e=0;e<7;e++)t.box(n*5.6,i+.018,21.69+e*1.57,.23,.018,.66,G.lamp)}a(0,i,-21,52,5.7,.45),a(0,i,-17.51,.4,5.7,7),a(0,i+5.6,-17.21,53,.54,8.63,Z.slate),a(0,i+5.6,17.58,28.09,.54,8.11,Z.slate);for(let t of[-10,-5,5,10])e.lamp(t,i+5.58,-17.24,1.23,8);for(let e of[-1,1]){a(20*e,i,21,12,5.7,.49),a(14*e,i,17.56,.4,5.7,7.34),a(8*e,i,21,12,5.7,.5),a(e*8,i+5.6,20.26,12,.52,2.16,Z.slate);for(let n=0;n<5;n++){let r=e*(3+n*2.14);t.box(r,i+.55,21.33,.62,4.19,.22,G.basalt),t.box(r,i+1.26,21.46,.16,2.78,.094,G.lamp)}}o(e=>{for(let t of[-1,1]){for(let[n,r,a,o]of[[18.43,0,15.83,29],[20,17.4,12.6,7.12],[8,17.64,12.47,8.1],[13,-17.21,26.5,8.63]])e.box(t*n,i+6.15,r,a,.11,o,G.bronze),e.box(t*n,i+6.26,r,a-.36,.16,o-.32,G.snow),e.box(t*n,i+6.42,r,a-.94,.13,o-1.11,G.snow);for(let n of[-18,-13.7,-9.4,-5.1,5.1,9.4,13.7,18]){let r=26.28*t;e.box(r,i+.79,n,.18,3.98,1.98,G.basalt);for(let a of[-1,0,1])e.box(r+t*.119,i+1.24,n+.42*a,.083,2.53-.51*Math.abs(a),.148,G.lamp);e.box(r,i+.77,n,.45,.16,2.13,G.brass),e.box(r,i+4.59,n,.45,.16,2.13,G.brass)}}});for(let[n,r]of Ia){let s=n===0?18:10,c=n===0?3.65:2.83;a(n,i+6,r,2*c,s-6,2*c,Z.masonry);for(let e of[-1,1])for(let o of[-1,1])a(n+e*(c-.38),i+s,r+o*(c-.38),.72,5.38,.72,G.basalt),t.box(n+e*(c-.38),i+6,r+o*c,.22,s-6,.15,G.brass);o(e=>{for(let t of[6.3,s-.48,s+5.36])e.box(n,i+t,r,2*c+.57,.39,2*c+.57,G.bronze),e.box(n,i+t+.39,r,2*c+.61,.09,2*c+.61,G.lamp);let t=i+s+5.86;e.cone(n,t,r,c*1.51,c*.74,2.34,G.patina,8),e.cone(n,t+2.34,r,c*.79,.074,6.37,G.redCopper,8),e.cone(n,t+8.71,r,.19,.018,1.88,G.brass,8),e.ornament(n,t+8.74,r,.4,G.lamp),e.rod([n,i+s+4.43,r],[n,t,r],.13,G.bronze,10),Va(e,n,i+s+1.44,r,1.45)}),e.solid.box(n,i+s+5.3,r,c*2,3,c*2,G.iron),e.lamps.push([n,i+s+1.16,r,7,7,`fire`])}for(let t=0;t<6;t++)e.place(`bed`,-23.4+t*3.93,i,-19.18);for(let t of[4,9,14])e.place(`kitchen`,t,i,-20);e.place(`hearth`,21,i,-20);for(let t of[15.5,17.38,19.26])e.place(`dining`,t,i,-16.61),e.lamps.push([t,i+1.18,-16.61,1.62,1.9]);for(let t of[15.5,19.26])e.lamp(t,i+5.58,-16.61,2.32,7.4);for(let t of[-11.83,-9.47,-7.11,-4.75])e.place(`shelf`,-25.28,i,t,za/2);e.place(`desk`,-20,i,-9.13),e.place(`orrery`,-16.74,i,-11.46),e.place(`runner`,-20,i,-6.5);for(let t of[5.6,10.42,15,19.52])e.place(`workbench`,-25.1,i,t,za/2);for(let n of[-16.8,-21])e.box(n,i,11.4,2,.48,2,G.basalt),Va(t,n,i+.49,11.4,.87),e.solid.box(n,i+.48,11.4,1.66,1.49,1.66,G.bronze);e.place(`hearth`,-16.21,i,13.4,za);for(let n of[-12.35,-8.09,-3.76])e.box(22.23,i,n,6.52,1.27,.23,Z.oak),t.box(19.04,i,n,.33,1.63,.34,G.bronze);for(let t of[-10.23,-5.94])e.box(25.13,i,t,1.18,.67,2.62,G.pastry);for(let t of[6,10.6])e.place(`assemblyBench`,25.11,i,t,-za/2);e.place(`shelf`,16.29,i,13.43,za),e.box(0,i,0,3.8,.63,3.8,G.basalt);for(let[e,n]of[[2.57,.16],[2.21,.43],[2,.72]])t.cone(0,i+n,0,e,e+.12,.23,G.bronze,12);for(let e=0;e<24;e++){let r=e*za/12,a=Ra(r),o=La(r),s=[1.34*a,i+.86,1.34*o];n.rod(s,[a*.11,i+1.41,o*.11],.14,Z.walnut,9),t.rod([2.81*a,i+.017,2.81*o],[5.86*a,i+.017,5.86*o],e%3?.021:.061,G.brass,6)}for(let n of[-8,8])for(let r of[-10,-4,10])e.box(n,i,r,.82,1.32,.82,G.basalt),t.cone(n,i+1.29,r,.37,.74,.43,G.brass,12),e.lamps.push([n,i+2.17,r,6,8,`fire`]);return{p:e,far:r}}function Va(e,t,n,r,i){let a=[[1,0],[.95,.14],[.74,.24],[.59,.7],[.55,1.36],[.46,1.55],[.22,1.68],[.01,1.7]];for(let o=1;o<a.length;o++)e.cone(t,n+a[o-1][1]*i,r,i*a[o-1][0],i*a[o][0],(a[o][1]-a[o-1][1])*i,G.bronze,32,!1);for(let a of[.08,.16,1.14,1.23])e.cone(t,n+a*i,r,(a<1?.99:.61)*i,(a<1?.99:.61)*i,.048*i,G.brass,32);e.ornament(t,n-.07*i,r,.18*i,G.iron)}var Ha=186,Ua=187,Wa=188,Ga=189,Ka={x:3276,z:-6344},qa=(e,t)=>e===Ka.x&&t===Ka.z,Ja=(e,t)=>Math.abs(e-Ka.x)<32&&t>Ka.z-27&&t<Ka.z+47,Ya=[-9,-5,-1,3,7,11];function Xa(e,t){return{x:-15.75+.76*Math.sin(t*4.9),z:(e-2)*5+.65*Math.cos(t*2.29),height:.45+.91*Math.sin(e+t)**2}}function Za(){let e=new Ni(18,14,1.48,14),t=e.base,n=e.shell,r=e.detail;e.purpose=`Underice`;let i=(e,n)=>{if(n===4)return[2,t+12.1,0];let r=Math.floor(e%32/8),i=(e%8-4)/4,a=[i,1,-i,-1][r],o=[-1,i,1,-i][r],s=Math.sin(e*17.31+n*2.41),c=Math.cos(e*3.71+n),l=[24,20,18.7,13,0][n],u=[19,16,14.6,9,0][n],d=o===1&&Math.abs(a)<=.5,f=[-3,4.25+.58*c,7.2+.33*s,10.3+1.5*c,12.1][n];return[o===1&&Math.abs(a)===.5&&n<3?a*14:a*(l+s),t+f,d&&n<3?14.2:o*(u+.51*c)]};for(let t=0;t<32;t++)for(let r=0;r<4;r++){if(r<2&&t>=18&&t<22)continue;let a=i(t,r),o=i((t+1)%32,r),s=i((t+1)%32,r+1),c=i(t,r+1);for(let i of[e.solid,n]){let e=r>=3?G.snow:r===2||t%3?G.quartz:G.cleavage;r<3&&i.tri(a,c,s,e),i.tri(a,s,o,e)}}e.box(0,t-3,0,36,3,28,Ha),e.box(0,t,-13.85,36,6.6,.3,Ua),e.box(0,t+6.6,0,36,.19,28,Ha),e.box(0,t+5.9,13.85,14,.7,.3,Ha);for(let r of[e.solid,n])r.quad([-7,t,13.99],[-7,t-1.44,21],[7,t-1.44,21],[7,t,13.99],Ha);function a(e,t,r,i,a,o,s=!1){let c=n=>[e+i*Math.cos(n*Math.PI/24),t+(s?i*Math.sin(n*Math.PI/24):0),r+(s?0:i*Math.sin(n*Math.PI/24))];for(let e=0;e<48;e++)n.rod(c(e),c(e+1),a,o,6)}for(let r of[-1,1]){e.box(17.84*r,t,0,.32,6.6,28,Ua),e.box(12.5*r,t,13.85,11,6.6,.3,Ha);for(let[i,a]of[[-10.25,7],[5.25,17.5]]){e.box(r*8.25,t,i,.32,6.6,a,Ha);for(let e of[-1,1])n.box(r*8.25+e*.17,t+.13,i,.03,.039,a,G.flux)}e.box(r*8.25,t+3.1,-5.125,.32,3.5,3.25,Ha);for(let e of[-6.77,-3.48])n.box(r*8.25,t,e,.43,3.1,.056,G.flux);for(let e of[-10,-5,0,5,10,13.54])n.box(r*7.88,t,e,.22,5.76,.25,Ua),n.rod([r*7.88,t+5.59,e],[r*6.25,t+6.42,e],.153,Ua,8),n.box(r*3.22,t+6.35,e,6.47,.16,.18,Ua),n.box(r*3.22,t+6.31,e,5.74,.044,.078,G.flux);for(let e=0;e<8;e++)n.box(5.95*r,t+.007,12.9-e*1.35,.075,.012,.83,G.flux);for(let n of[-10,-2,6,11])e.lamp(r*12.83,t+4.02,n,.31,6.8);e.box(r*13,t+4.03,0,9.4,.16,27.6,Ha);for(let n of[-10,-5,5,10])e.lamp(r*5.81,t+6.32,n,.33,9)}for(let e of[4.86,5.16,5.34])a(0,t+.02,5,e,.017,e===5.16?G.flux:G.iron);for(let r of[-1,1]){e.box(r*7.48,t,5,.58,4.67,1.21,G.iron);for(let e of[.5,1.4,3.9,4.47])n.box(r*7.48,t+e,5,.68,.088,1.29,G.brass);n.rod([r*7.48,t+4.45,5],[r*5.48,t+3.14,5],.162,Ha,12),n.rod([r*5.48,t+3.14,5],[r*5.15,t+2.31,5],.11,Ua,12),n.ornament(r*5.15,t+2.31,5,.21,G.flux)}n.box(0,t+.35,-13.655,6.03,5.74,.13,Wa);for(let e=0;e<18;e++){let n=e*Math.PI/9;r.rod([2.44*Math.cos(n),t+3.22+2.44*Math.sin(n),-13.505],[2.68*Math.cos(n),t+3.22+2.68*Math.sin(n),-13.505],.019,G.brass,6)}for(let e of[1.65,2.02,2.83])a(0,t+3.22,-13.52,e,.039,e>2.1?G.brass:G.flux,!0);for(let e=0;e<19;e++)r.ornament(Math.sin(e*14.77)*2.02,t+3.22+Math.cos(e*14.77)*2.02,-13.48,.044+e*.006,Ua);e.box(0,t,-11.63,5,.69,1.22,Ha),n.box(0,t+.69,-11.63,5.12,.076,1.32,Ua);for(let e=-8;e<=8;e++)r.box(e*.26,t+.772,-11.63,.15,.033,.58+Math.cos(e*12)*.18,e%4?G.flux:G.brass);for(let[i,a]of Ya.entries()){e.box(16.21,t,a,2.73,.344,1.55,Ha),n.box(16.21,t+.344,a,2.54,.09,1.38,Ua),n.box(17.15,t+.434,a,.33,.105,.92,G.iron),n.box(16.21,t,a-.85,2.93,1.38,.123,Ua),n.box(16.21,t+1.38,a-.85,2.93,.033,.123,G.flux);for(let e=0;e<=i;e++)r.ornament(17.58,t+1.34+.174*Math.sin(e*1.72),a-.36+.153*e,.039,G.flux)}for(let[r,i]of[[-13.66,-9.9],[-6.78,4.96]])e.box(r,t,i,.36,.46,.41,Ha),n.box(r,t+.46,i,.42,.055,.46,Ua),n.box(r,t+.4,i,.37,.036,.42,G.flux),a(r,t+.519,i,.186,.009,G.brass);for(let[i,a]of[-10,-5,0,5,10].entries()){n.glazing.cone(-15.75,t+.67,a,1.38,1.38,2.58,171,32,!1),e.lamps.push([-15.75,t+2.82,a,3.17,2.71]),e.solid.box(-15.75,t,a,2.72,3.82,2.72,Ha);for(let e of[0,3.25])n.cone(-15.75,t+e,a,1.485,1.485,.68,Ha,32),n.cone(-15.75,t+e+.32,a,1.51,1.51,.075,G.flux,32,!1);for(let e=0;e<6;e++){let r=Math.PI*e/3;n.rod([-15.75+1.34*Math.cos(r),t+.61,a+1.34*Math.sin(r)],[-15.75+1.34*Math.cos(r),t+3.29,a+1.34*Math.sin(r)],.043,G.iron,8)}for(let e=0;e<12;e++){let{x:n,z:a,height:o}=Xa(i,e);r.rod([n,t+.66,a],[n+.21,t+.66+o,a],.025,i%2?G.quartz:G.fir,6);for(let i=1;i<=5;i++){let s=i/6,c=e*1.39+i*2.4,l=n+.21*s,u=t+.66+o*s,d=Math.cos(c),f=Math.sin(c),p=[l,u,a],m=[l+.31*d,u+.159,a+.31*f];for(let e of[-1,1]){let t=[l+.143*d+.069*e*f,u+.08,a+.143*f-.069*e*d],n=[l+.15*d,u+.136,a+.15*f];for(let e of[p,m])r.tri(e,t,n,Ga),r.tri(e,n,t,Ga)}}i<4&&r.ornament(n+.21,t+.66+o,a,.074,[G.gold,G.flux,G.berry,G.lamp,G.leaf][i])}}for(let i of[1,9]){if(e.box(-10.31,t,i,2.26,.721,1.26,Ua),n.box(-10.31,t+.721,i,2.31,.058,1.3,Ha),i===9)for(let e of[-1,1])for(let n=0;n<6;n++)a(-10.31+(n-2.5)*.312,t+.783,i+e*.27,.092,.009,G.brass);for(let e=-3;e<=3;e++)r.box(-10.31+e*.26,t+.78,i,.18,.015,.26,e?G.brass:G.flux)}return e}var Qa={x:16552,z:-3306},$a=(e,t)=>e>=16532&&e<=16572&&t>=-3318&&t<=-3281;function eo(){let e=new Ni(8,6,.57,7.5),t=e.base,n=e.shell;e.purpose=`Trail post`,e.box(0,t-1.7,0,16,1.7,12,Z.oak),e.box(0,t,-5.85,16,3.8,.3,Z.spruce),e.solid.quad([-2,t,5.98],[-2,t-.58,7.62],[2,t-.58,7.62],[2,t,5.98],G.cedar);for(let e=0;e<4;e++)n.box(0,t-.83,6.2+.4*e,4,.693-.14*e,.413,Z.oak);for(let r of[-1,1]){e.box(r*7.84,t,0,.32,3.8,12,Z.spruce),e.box(r*4.98,t,5.84,6.04,3.8,.32,G.bottle),e.box(r*5.1,t+1.25,6.025,3.88,1.46,.063,G.window);for(let e of[3.1,5.1,7.1])n.box(r*e,t+1.17,6.1,.124,1.71,.131,G.cedar);for(let e of[1.13,1.89,2.73])n.box(r*5.1,t+e,6.12,4.22,.121,.16,Z.oak);for(let e of[2.12,7.71]){n.box(r*e,t,6.16,.23,3.81,.22,G.cedar);for(let i of[.14,3.14,3.4])n.box(r*e,t+i,6.16,.283,.11,.27,G.brass)}for(let e=0;e<18;e++){let i=r*(.236+e*.47),a=t+6.18-Math.abs(i)*.28;n.box(i,a,0,.5,.31,13.6,G.roof),n.box(i,a+.294,0,.51,.13,13.63,G.snow)}for(let e of[-5.85,5.85])n.tri([0,t+6.18,e],[r*8,t+3.75,e],[0,t+3.75,e],G.bottle),n.rod([0,t+6.21,e+.39],[r*8.14,t+3.84,e+.39],.129,G.brass,8);e.place(`desk`,r*5.4,t,4.42,Math.PI),e.lamp(r*4.4,t+3.74,.47,.79,6),e.place(`shelf`,r*7.16,t,0,-r*Math.PI/2)}for(let n of[-4.8,0,4.8])e.place(`bed`,n,t,-3.86),e.place(`nightstand`,n+1.42,t,-4);return e.box(0,t+3.26,5.84,4,.54,.32,G.bottle),e.box(0,t+3.8,0,16,.31,12,Z.spruce),n.rod([-8,t+3.76,6.22],[8,t+3.76,6.22],.151,G.cedar,10),n.ornament(0,t+4.79,6.26,.69,G.lamp),e}var to={x:16720,z:-3320},no=(e,t)=>Math.abs(e-to.x)<27&&Math.abs(t-to.z)<27,ro=e=>-8+e%4*6;function io(){let e=new Ni(22,20,.57,8),t=e.base,n=e.shell;e.purpose=`Stable`,e.solid.box(0,t-3,0,44,3,40,G.basalt),n.box(0,t-3,0,44,2.94,40,G.basalt),n.box(0,t-.034,0,44,.04,40,G.snow),e.solid.quad([-2.55,t,19.98],[-2.55,t-.58,21.63],[2.55,t-.58,21.63],[2.55,t,19.98],G.cedar);for(let e=0;e<4;e++)n.box(0,t-.76,20.2+e*.409,5.1,.64-e*.145,.41,G.cedar);let r=(r,i,a)=>{e.box(r,t,i,.25,a,.25,G.cedar),n.box(r,t+a-.15,i,.29,.092,.29,G.brass),n.box(r,t+a,i,.295,.073,.295,G.snow)},i=(r,i)=>{n.cone(r,t+2.84,i,.14,.14,.36,G.lamp,8),n.cone(r,t+3.2,i,.22,.078,.137,G.iron,8),n.cone(r,t+2.79,i,.16,.16,.062,G.brass,8),e.lamps.push([r,t+3,i,6,2.8,`fire`])},a=(r,i,a,o)=>{for(let e of[.47,1.08])n.box(r,t+e,i,a,.18,o,G.cedar);e.solid.box(r,t,i,a,1.26,o,G.cedar)};for(let o of[-1,1]){a(o*12.25,19.79,18.9,.147);for(let e=0;e<=5;e++)r(o*(2.82+e*3.79),19.79,e?1.48:2.82);i(o*2.82,19.79);for(let e of[-19.77,-15.77,-11.77,13.22,16.54])r(o*21.77,e,1.46);a(o*21.77,0,.15,39.58),e.box(o*16.54,t,15.71,3.69,.18,1.69,G.cedar),e.box(o*14.99,t,17.79,.62,1.18,.56,G.iron),n.cone(o*14.99,t+1.18,17.79,.34,.21,.29,G.brass,10),n.rod([o*14.99,t+1.29,17.79],[o*14.29,t+1.38,17.79],.061,G.iron,8),n.rod([o*14.99,t+.95,17.79],[o*14.42,t+.95,17.79],.08,G.brass,9),n.rod([o*14.42,t+.95,17.79],[o*14.42,t+.76,17.79],.08,G.brass,9);for(let e of[.13,.52,1.04])n.box(o*14.99,t+e,17.79,.67,.071,.61,G.brass);e.box(o*21.46,t,1,.29,4.4,24.8,G.berry);for(let e=0;e<40;e++)n.box(o*21.273,t,1+(e-19.5)*.61,.09,4.32,.042,G.cedar);for(let e of[.1,1.41,3.91])n.box(o*21.25,t+e,1,.19,.133,24.8,G.canvas);e.box(o*17.58,t+4.24,1,9.47,.32,25.77,G.roof),n.box(o*17.58,t+4.53,1,9.56,.16,25.87,G.snow),n.box(o*13.08,t+4.16,1,.17,.29,25.77,G.gold);for(let a=0;a<5;a++){let s=ro(0)+a*6-3;r(o*13.48,s,4.21),e.box(o*17.53,t,s,7.98,1.31,.161,G.cedar),n.box(o*17.53,t+1.31,s,8,.061,.19,G.brass),n.rod([o*13.48,t+3.04,s],[o*14.98,t+4.34,s],.089,G.cedar,8),a%2==0&&(n.rod([o*14.7,t+4.31,s],[o*14.7,t+3.28,s],.029,G.iron,6),i(o*14.7,s))}for(let r=0;r<4;r++){let i=ro(r);n.box(o*17.64,t+.01,i,4.22,.033,4.53,G.canvas);for(let e=-2;e<=2;e++)n.box(o*17.64,t+.04,i+e*.81,4.21,.008,.044,G.leather);e.box(o*20.17,t,i,1.05,.59,2.61,G.cedar);for(let e of[-1,1])n.box(o*20.17+e*.487,t+.58,i,.078,.177,2.61,G.cedar),n.box(o*20.17,t+.58,i+e*1.26,.98,.177,.078,G.cedar);n.box(o*20.17,t+.59,i,.92,.086,2.44,G.water);for(let e=0;e<4;e++)n.box(o*16.21,t+1.37+e*.084,i-3,.94,.078,.52,e%2?G.blue:G.canvas);for(let e=0;e<12;e++){let r=e=>[o*14.37+.22*Math.cos(e*Math.PI/6),t+.93+.46*Math.sin(e*Math.PI/6),i-2.88];n.rod(r(e),r(e+1),.026,e===9?G.brass:G.leather,6)}}}a(0,-19.78,43.4,.15),e.box(0,t,-19.61,24,3.62,.25,G.berry),e.box(0,t,-13.04,16.38,3.62,.25,G.berry),e.box(0,t+3.62,-16.35,25.67,.36,7.95,G.roof),n.box(0,t+3.97,-16.35,25.79,.15,8.11,G.snow);for(let a of[-1,1]){e.box(a*11.88,t,-16.34,.29,3.62,6.77,G.berry),e.box(a*11.27,t,-13.04,1.2,3.62,.25,G.berry),e.box(a*9.39,t+2.42,-13.04,2.68,1.2,.25,G.berry),n.rod([a*6.9,t+3.62,-16.3],[a*6.9,t+2.81,-16.3],.033,G.iron,7),n.cone(a*6.9,t+2.47,-16.3,.172,.172,.332,G.lamp,8),n.cone(a*6.9,t+2.79,-16.3,.35,.12,.18,G.brass,8),e.place(`bed`,a*6.6,t,-17.66),e.place(`nightstand`,a*5.07,t,-17.66),e.place(`table`,a*2.12,t,-16.94);for(let e of[3.8,7.98,10.84])r(a*e,-12.81,3.6);i(a*7.62,-12.47);for(let e of[2.39,5.91]){n.box(a*e,t+1.29,-12.894,2.69,1.63,.06,G.window);for(let r of[-1.37,0,1.37])n.box(a*e+r,t+1.24,-12.812,.099,1.72,.091,G.cedar);for(let r of[1.2,2.12,2.92])n.box(a*e,t+r,-12.804,2.86,.09,.14,G.canvas)}}return e}var ao={x:16687,z:-3106},oo=(e,t)=>Math.abs(e-ao.x)<11&&t>ao.z-10&&t<ao.z+28;function so(){let e=new Ni(7,6,.43,7),t=e.shell,n=e.base;e.purpose=`Fish camp`,e.solid.box(0,n-.27,9,5,.27,30,G.cedar),e.solid.box(0,n-1,0,14,1,12,G.cedar);for(let r=0;r<75;r++){let i=-5.8+r*.4;t.box(0,n-.23,i,r<30?14:5,.23,.391,r%5?G.cedar:G.leather);for(let t of[-1,1])e.detail.cone(t*2.09,n,i,.021,.021,.007,G.iron,6)}for(let r of[-1,1]){for(let[i,a,o]of[[2.34,1.19,23.5],[4.76,1.57,-1.38]]){t.cone(r*i,n-.14,o,.084,.072,a+.14,G.cedar,9);for(let e of[0,.41])t.cone(r*i,n+a+e,o,.181,.15,.066,G.brass,10);t.cone(r*i,n+a+.06,o,.13,.13,.35,G.lamp,10);for(let e=0;e<4;e++)t.rod([r*i+.134*Math.sin(e*1.57),n+a,o+.134*Math.cos(e*1.57)],[r*i+.134*Math.sin(e*1.57),n+a+.42,o+.134*Math.cos(e*1.57)],.015,G.iron,6);e.solid.box(r*i,n,o,.23,a+.46,.23,G.cedar)}let i=(e,t)=>[r*(2.48+e),n-e*.26,t];e.solid.quad(i(0,7.32),i(0,10.68),i(4,10.68),i(4,7.32),G.cedar);for(let e=0;e<10;e++)t.box(r*(2.68+e*.4),n-.18-.104*e,9,.4,.18,3.36,G.cedar);for(let i of[7,11,15,19,23.5]){t.cone(r*2.34,n-2.5,i,.184,.145,3.03,G.cedar,9),t.cone(r*2.34,n+.52,i,.17,.13,.081,G.snow,9),e.solid.box(r*2.34,n,i,.28,.54,.28,G.cedar);for(let e of[.2,.26,.32])t.cone(r*2.34,n+e,i,.17,.17,.056,G.canvas,10)}for(let e of[2.78,6.64])for(let i of[-5.6,5.6]){t.cone(r*e,n-.9,i,.39,.243,5.43,G.cedar,10);for(let a of[3.5,3.63,3.76])t.cone(r*e,n+a,i,.31,.31,.108,G.leather,12)}e.solid.box(r*6.66,n,0,.57,4.36,12,G.cedar),e.solid.box(r*4.73,n,5.64,4.46,4.36,.61,G.cedar);for(let e=0;e<13;e++){let i=n+.15+e*.33;t.rod([r*6.65,i,-6],[r*6.65,i,6],.19,G.cedar,9),t.rod([r*2.63,i,5.66],[r*7,i,5.66],.19,G.cedar,9)}for(let e=0;e<18;e++){let i=r*(.21+e*.42),a=n+6.2-.31*Math.abs(i);t.rod([i,a,-6.7],[i,a,6.7],.245,G.cedar,9),t.box(i,a+.19,0,.45,.24,13.49,G.snow)}for(let e=0;e<5;e++)t.rod([0,n+4.53+e*.32,-5.63],[r*(6.6-e*1.07),n+4.53+e*.32,-5.63],.19,G.cedar,8);let a=r*2.61;e.box(a,n,-2.84,3,.29,4,G.leather),t.box(a,n+.29,-2.84,2.82,.093,3.82,G.canvas),t.rod([a-1.14,n+.52,-4.32],[a+1.14,n+.52,-4.32],.23,G.leather,12);for(let e of[-1.12,-1.38,-1.51])t.box(a,n+.385,e,2.83,.014,.077,G.blue);e.box(r*5.16,n,2.32,2.22,.83,2.64,G.cedar);for(let e of[1.18,3.45])t.box(r*5.16,n+.83,e,2.25,.16,.112,G.leather);t.rod([r*3.35,n+4.16,4.91],[r*3.35,n+3.19,4.91],.027,G.iron,6);for(let e of[2.64,3.17])t.cone(r*3.35,n+e,4.91,.24,.19,.089,G.brass,8);t.cone(r*3.35,n+2.71,4.91,.18,.18,.46,G.lamp,8),e.lamps.push([r*3.35,n+2.94,4.91,7,3.8,`fire`])}for(let e=0;e<13;e++)t.rod([-7,n+.15+e*.33,-5.66],[7,n+.15+e*.33,-5.66],.19,G.cedar,9);e.solid.box(0,n,-5.69,14,4.32,.55,G.cedar),e.solid.box(0,n+4.27,0,14,1.32,12,G.cedar),t.rod([0,n+6.12,6.42],[0,n+4.32,6.42],.11,G.cedar,10);for(let e of[-1,1])t.rod([e*7,n+4.06,6.42],[0,n+6.18,6.42],.183,G.cedar,9);return t.rod([-7,n+4.21,6.42],[7,n+4.21,6.42],.18,G.cedar,9),e}var co={x:15760,z:-4060},lo=[[15760,-4048],[15760,-4039],[15783,-4018],[15841,-3993],[15926,-3911],[15969,-3841],[16012,-3827],[16113,-3803],[16176,-3720],[16216,-3634],[16284,-3604],[16337,-3549],[16342,-3511],[16442,-3439],[16513,-3356],[16536,-3313],[16536,-3281],[16536,-3271]];function uo(e,t){if(e<15734||e>16546||t<-4080||t>-3266)return!1;if(Math.hypot(e-co.x,t-co.z)<19)return!0;for(let n=1;n<lo.length;n++){let[r,i]=lo[n-1],[a,o]=lo[n],s=a-r,c=o-i,l=Math.max(0,Math.min(1,((e-r)*s+(t-i)*c)/(s*s+c*c)));if((e-r-l*s)**2+(t-i-l*c)**2<12)return!0}return!1}function fo(e,t,n,r,i,a,o,s,c){let l=(e,c)=>{let l=e*Math.PI/6,u=(c-3)*Math.PI/6,d=(1+.095*Math.sin(l*5+s+c*.47))*Math.cos(u);return[t+i*d*Math.sin(l),n+a*(Math.sin(u)+.07*Math.sin(l*3+s)*d),r+o*d*Math.cos(l)]};for(let t=0;t<12;t++)for(let n=0;n<6;n++)e.quad(l(t,n),l(t+1,n),l(t+1,n+1),l(t,n+1),c)}function po(){let e=new Ni(10,8,.57,10),t=e.shell,n=e.base;e.purpose=`Den`,e.solid.box(0,n-1.58,0,20,1.58,16,G.basalt),t.box(0,n-1.58,0,20,1.54,16,G.basalt),t.box(0,n-.05,0,18,.05,15.9,G.snow);for(let e=0;e<3;e++)t.box(0,n-.57,8.22+e*.45,5.6,.43-e*.14,.47,G.basalt);e.solid.quad([-2.8,n,7.98],[-2.8,n-.57,9.55],[2.8,n-.57,9.55],[2.8,n,7.98],G.basalt);let r=(r,i,a)=>{fo(t,r,n+1.92,i,2.33,3.67,2.38,a,G.basalt),fo(t,r,n+4.96,i,2.03,1.09,2.14,a,G.snow),e.solid.box(r,n,i,3.64,4.95,3.62,G.basalt)};for(let i of[-1,1]){for(let e=0;e<5;e++)r(i*9,e*3.57-7,e*7+i);r(i*5.52,6.86,i);for(let e=0;e<2;e++)r(i*(1.73+e*3.62),-7,e*9+i);for(let r of[-3,0,3])t.rod([i*6.54,n,r],[i*6.16,n+4.87,r+.21],.25,G.cedar,9),e.solid.box(i*6.38,n,r,.54,4.62,.54,G.cedar);for(let e of[-3,3])t.rod([i*6.21,n+4.26,e],[0,n+4.81,e],.25,G.cedar,9),t.rod([i*6.4,n+2.88,e],[i*4.41,n+4.39,e],.19,G.cedar,9);t.rod([i*3.13,n,6.33],[i*2.88,n+4.53,6.33],.265,G.cedar,9),t.cone(i*3.08,n+2.31,6.65,.26,.21,.48,G.lamp,8),e.lamps.push([i*3.08,n+2.5,6.65,6,3.4])}for(let e of[-6,0,6])for(let r of[-4,4])fo(t,e,n+6.15,r,6.18,1.79,6.01,e+r,G.basalt),fo(t,e,n+7.3,r,6.04,1.33,6.12,e+r,G.snow);e.solid.box(0,n+4.66,0,20,3.7,16,G.basalt);for(let r of[-4,0,4]){fo(t,r,n+.065,-3,1.77,.168,1.6,r,G.leather);for(let t=0;t<24;t++){let i=t*Math.PI/12;fo(e.detail,r+1.44*Math.cos(i),n+.19,-3+1.29*Math.sin(i),.34,.18,.35,t,t%4?G.fir:G.cedar)}fo(t,r,n+.24,-3,1.36,.14,1.25,r,G.canvas),fo(t,r,n+.42,-3.85,.76,.24,.32,1,G.leather)}for(let e=0;e<8;e++)fo(t,-4.82+.94*Math.cos(e*.785),n+.18,2.62+.94*Math.sin(e*.785),.33,.28,.32,e,G.iron);for(let e=0;e<5;e++)t.cone(-4.82+.32*Math.cos(e*1.26),n,2.62+.32*Math.sin(e*1.26),.23,.04,.74+e*.12,G.lamp,8);e.lamps.push([-4.82,n+1.1,2.62,9,3.8,`fire`]),e.solid.box(-4.82,n,2.62,1.88,.64,1.88,G.basalt);for(let e=0;e<3;e++)t.cone(4.68,n+e*.23,2.43,.97,.98,.2,G.cedar,14,!1);return e.solid.box(4.68,n,2.43,1.85,.72,1.85,G.cedar),e}var mo={x:5.57,z:-10.7,height:1.215},ho=Math.PI*2;function go(){let e=new K;e.cone(0,0,0,.306,.306,.022,G.bronze,56),e.cone(0,.022,0,.295,.295,.012,G.jet,56),e.cone(0,.034,0,.096,.096,.003,G.berry,36),e.cone(0,.037,0,.014,.009,.025,G.brass,16);for(let t=0;t<40;t++){let n=(e,t)=>[t*Math.cos(e*ho/40),t>.1?.034:.037,t*Math.sin(e*ho/40)];for(let r of[.24,.19,.139,.083])e.rod(n(t,r),n(t+1,r),.0016,r>.1?G.graphite:G.gold,4);t%5==0&&e.rod(n(t,.054),n(t,.072),.003,G.pearl,5)}return e.ornament(.046,.038,0,.012,G.gold),e}function _o(e,t){let{x:n,z:r}=mo,i=t+mo.height;e.box(n,i-.204,r,1.29,.182,.905,G.cedar);for(let t of[-.029,-.214])e.box(n,i+t,r,1.345,.029,.934,G.brass);e.box(n,i,r,1.29,.012,.902,G.leather);for(let t of[-1,1]){e.box(n+.54*t,i-.184,r+.454,.049,.142,.018,G.brass);for(let a=0;a<3;a++)e.ornament(n+t*.09,i-.091-a*.24,r+.459,.021,G.gold)}e.box(n,i-.163,r+.453,.297,.091,.013,G.bottle);for(let t=0;t<5;t++)e.box(n+.049*(t-2),i-.14,r+.463,.024,.043,.007,G.gold);e.rod([n-.66,i-.11,r],[n-.774,i-.11,r],.017,G.gold,10),e.rod([n-.774,i-.11,r],[n-.774,i-.253,r+.082],.015,G.brass,10),e.rod([n-.774,i-.253,r+.082],[n-.91,i-.253,r+.082],.024,G.jet,10),e.cone(n+.47,i+.012,r+.23,.064,.041,.083,G.brass,16),e.rod([n+.47,i+.079,r+.23],[n+.31,i+.079,r+.29],.016,G.iron),e.rod([n+.41,i+.03,r-.19],[n+.41,i+.242,r-.19],.041,G.bronze,14),e.rod([n+.41,i+.222,r-.19],[n+.21,i+.192,r+.078],.025,G.brass,14),e.rod([n+.21,i+.192,r+.078],[n+.21,i+.128,r+.146],.023,G.brass,12),e.rod([n+.19,i+.125,r+.15],[n+.235,i+.125,r+.15],.058,G.gold,18),e.rod([n+.21,i+.105,r+.15],[n+.142,i+.047,r+.162],.006,G.iron),e.cone(n+.39,i+.012,r-.304,.094,.064,.16,G.brass,16),e.rod([n+.39,i+.17,r-.304],[n+.39,i+.565,r-.304],.047,G.gold,16);let a=[[.39,.565,-.304,.048],[.36,.654,-.34,.05],[.28,.71,-.36,.054],[.13,.738,-.39,.065],[-.036,.753,-.371,.078],[-.111,.777,-.299,.092],[-.134,.81,-.199,.124],[-.134,.86,-.049,.202],[-.134,.914,.089,.343],[-.134,.958,.162,.491]];for(let t=0;t<a.length-1;t++){let o=(e,t)=>{let[o,s,c,l]=a[e],u=t*ho/60,d=a[Math.max(0,e-1)],f=a[Math.min(a.length-1,e+1)],p=Math.atan2(f[0]-d[0],f[2]-d[2]),m=l*(1+.046*Math.cos(10*u)),h=m*Math.cos(u),g=m*Math.sin(u);return[n+o+h*Math.cos(p)+.3*g*Math.sin(p),i+s+.954*g,r+c-h*Math.sin(p)-.3*g*Math.cos(p)]};for(let n=0;n<60;n++){let r=o(t,n),i=o(t,n+1),s=o(t+1,n+1),c=o(t+1,n);e.quad(r,i,s,c,G.bottle),e.quad(c,s,i,r,n%6==0?G.gold:G.brass),n%6==0&&e.rod(r,c,.006,G.gold,5),t===a.length-2&&e.rod(s,c,.013,G.gold,7)}}}var vo=Math.PI*2,yo=[[4.58,`Fan’s school prize`,`A dog-eared Robinson Crusoe. Inside, in a child’s hand, ‘For my brother Ebenezer, to read on the journey home.’`],[10.25,`The Exchange escapement`,`Prize for accuracy, borrowed from the Exchange. The return date has been carefully scratched away.`],[12.32,`Marley’s bell`,`From the old counting house. The wire has been cut twice. In the inventory, under value, a single blot.`]];function bo(e,t,n,r,i,a=G.brass){let o=(e,a)=>[t+i*a*Math.cos(e*vo/32),n+i*a*Math.sin(e*vo/32),r];for(let t=0;t<32;t++)e.rod(o(t,.88),o(t+1,.88),.052*i,a,7),t%2==0&&e.rod(o(t,.88),o(t,1),.066*i,a,7),t%4==0&&e.rod(o(t,.16),o(t,.88),.034*i,a,7);e.rod([t,n,r-i*.11],[t,n,r+i*.11],i*.19,G.bronze,16),e.rod([t,n,r-i*.125],[t,n,r+i*.125],i*.1,G.gold,12)}function xo(e,t){for(let[n]of yo){e.box(n,t,5.2,1.25,.058,.93,G.leather);for(let r of[-1,1])e.box(n+r*.59,t+.05,5.2,.041,.075,.93,G.brass),e.box(n,t+.05,5.2+r*.44,1.21,.075,.04,G.brass);e.box(n,t-.21,5.77,.48,.132,.026,G.brass);for(let r=0;r<3;r++)e.box(n,t-.18-r*.032,5.786,.29+.026*r,.011,.006,G.iron)}let n=yo[0][0];for(let r of[-1,1]){e.box(n+r*.252,t+.071,5.2,.485,.025,.64,G.green),e.box(n+r*.252,t+.096,5.2,.449,.083,.591,G.pearl);for(let i=0;i<11;i++)e.box(n+r*.252,t+.18,5.01+i*.038,.3+.025*Math.sin(i),.002,.008,G.iron)}e.box(n,t+.104,5.33,.041,.087,.51,G.berry),e.box(n,t+.015,5.584,.041,.094,.012,G.berry);let r=yo[1][0];e.cone(r,t+.058,5.2,.38,.19,.24,G.bronze,18),e.cone(r,t+.298,5.2,.22,.12,.18,G.gold,18),e.rod([r,t+.43,5.2],[r,t+1.18,5.2],.046,G.brass),bo(e,r,t+.86,5.29,.426),bo(e,r-.348,t+1.286,5.29,.192,G.gold),e.rod([r,t+1.17,5.2],[r-.348,t+1.286,5.24],.022,G.bronze);let i=yo[2][0];for(let n of[-1,1])e.box(i+n*.42,t+.05,5.2,.052,1.06,.085,G.bronze);e.box(i,t+1.097,5.2,.96,.084,.097,G.brass),e.rod([i,t+.46,5.2],[i,t+1.12,5.2],.025,G.iron),e.ornament(i,t+.431,5.2,.072,G.iron),e.cone(i,t+.49,5.2,.331,.224,.118,G.brass,24),e.cone(i,t+.608,5.2,.224,.163,.286,G.bronze,24),e.cone(i,t+.894,5.2,.164,.071,.076,G.brass,24)}var So={x:12944,y:667.45,z:-3400,yaw:Math.PI,sx:1,sy:1},Co=(e,t)=>Math.abs(e-So.x)<35&&Math.abs(t-So.z)<35;function wo(){let e=new Ni(26,19,.57,23),t=e.shell,n=5.08,r=e.base,i=r+n,a=new K;e.purpose=`Scrooge Manor`;let o=e=>{e(t),e(a)},s=(t,n,r,i,o,s,c)=>{e.box(t,n,r,i,o,s,c),a.box(t,n,r,i,o,s,c)};s(0,r-.59,0,53,.51,39,Z.slate),e.box(0,r-.08,0,52,.08,38,Z.oak),s(0,-52,0,51,52,37,Z.masonry);for(let e=-24;e<=24;e+=6)s(e,-52,-18.86,1.8,52,2.24,G.basalt),o(t=>{t.box(e,-6.36,-20.02,.18,6.34,.14,G.brass),t.box(e,-6.39,-20.11,.082,5.93,.06,G.lamp)});for(let t of[-1,1]){for(let i=0;i<11;i++){let a=(i-5)*52/11;t===-1&&i>=7||e.bay(t===1?0:Math.PI,19,a*t,52/11,r,n,t===1&&i===5,Z.spruce)}for(let i=0;i<9;i++){let a=(i-4)*38/9,o=t===1&&i===7||t===-1&&i===1;e.bay(t*Math.PI/2,26,-a*t,38/9,r,n,o,Z.spruce)}s(27.25*t,r-.31,0,2.52,.31,40,Z.slate);for(let n=-19;n<=19;n+=2)e.box(28.36*t,r,n,.13,1.05,.13,G.bronze),e.detail.cone(28.36*t,r+1.05,n,.092,.058,.14,G.lamp,8);e.box(28.36*t,r+.95,0,.135,.111,39,G.brass),e.box(28.36*t,r+.48,0,.06,.074,39,G.bronze),e.box(t*27.2,r+.9,-19.52,2.35,.145,.14,G.bronze)}s(0,r-.29,20.23,57,.29,2.5,Z.slate);for(let e=0;e<4;e++)s(0,r-(e+1)*.145-.48,21.71+e*.37,5.6+e*.6,.48,.39,Z.slate);for(let t of[-1,1]){e.box(3.6*t,r,20.23,.77,3.46,.77,Z.trim);for(let n of[0,2.97,3.39])e.box(3.6*t,r+n,20.23,.85,.094,.85,Z.brass)}e.box(0,r+3.46,20.24,8.35,.27,2.85,Z.spruce),s(16.52,r-.52,-25,19,.52,12.2,Z.slate);for(let e of[11.4,20.6]){t.box(e,r,-21,.162,.014,19,G.brass);for(let n=0;n<11;n++)t.box(e,r+.015,-30.1+n*1.77,.126,.015,.59,G.flux)}for(let i of[8.04,24.98])e.box(i,r,-19,1.66,n,.76,Z.trim),t.box(i,r+.3,-19.405,.109,4.5,.096,G.lamp);e.box(16.54,r+4.66,-19,15.42,.41999999999999993,.72,Z.trim);for(let e=0;e<6;e++)t.box(16.54,r+4.71,-18.65+e*.44,15.06,.16,.29,G.iron);for(let[t,i,a]of[[-26,-13,-19.5],[-13,-2.73,-7],[2.73,14,8],[14,26,20]])e.partition(t,i,2.72,r,n,a,2.45);for(let t of[-13,-2.73,2.73,14])e.box(t,r,10.8,.21,n,16.18,Z.wall);for(let[t,i,a]of[[-26,-7.06,-17],[-7.06,7.06,0],[7.06,26,16]])e.partition(t,i,-2.72,r,n,a,2.88);for(let t of[-7.06,7.06])e.box(t,r,-10.81,.21,n,16.19,Z.wall);for(let t of[-24,-15,-10,-4,4,11,15,24])for(let i of[-2.5,2.5])e.box(t,r,i,.31,n,.31,Z.spruce),e.detail.box(t,r+3.97,i,.39,.29,.39,Z.brass);for(let t of[-20,-10,0,10,20])e.lamp(t,r+n,0,.86,6.2);for(let e of[-1,1])t.box(0,r+.009,e*1.74,51.6,.014,.054,Z.brass),t.box(0,r+.006,e*.81,51.6,.013,1.62,Z.rug);for(let t of[-20,-8,8,20])for(let i of[7,14])e.lamp(t,r+n,i,.93,6.8);for(let t of[-21,-12,0,10,22])for(let i of[-8,-15])e.lamp(t,r+n,i,.84,6.7);for(let t of[-13,-2.73,2.73,14,-7.06,7.06]){let n=Math.abs(t)===7.06?-10.8:10.8;e.detail.box(t,r+.08,n,.235,.98,16,Z.trim);for(let i=-8;i<=8;i++)e.detail.box(t,r+.18,n+i*.93,.25,.78,.82,Z.walnut);for(let i of[1.06,4.7700000000000005])e.detail.box(t,r+i,n,.268,.045,16,Z.brass)}for(let n of[-1,1]){t.box(n*1.27,r+.005,10.67,.07,.011,17,Z.brass);for(let t of[5,10,15]){let i=n*2.54,a=n*2.505;e.detail.box(i,r+1.29,t,.046,2.22,1.51,t===10?G.berry:G.bottle),e.detail.rod([i,r+3.54,t-.98],[i,r+3.54,t+.98],.046,G.brass,10);for(let n of[-1,1]){e.detail.ornament(i,r+3.54,t+n*.99,.082,G.gold),e.detail.box(a,r+1.29,t+n*.695,.013,2.21,.025,G.gold);for(let i=0;i<3;i++){let o=r+3.11-i*.36;e.detail.rod([a,o,t],[a,o-.44,t+n*(.32+i*.1)],.052,G.gold,8)}}e.detail.rod([a,r+1.63,t],[a,r+3.13,t],.035,G.brass,8),e.detail.ornament(a,r+3.16,t,.086,G.lamp),e.detail.box(n*2.52,r+3.65,t,.24,.22,5,Z.spruce),e.detail.box(n*2.39,r+3.69,t,.04,.04,5,Z.brass)}}t.box(0,r+.003,10.33,2.42,.01,17.36,Z.rug);for(let t of[5,10,15])e.lamp(0,r+n,t,.9,6.8);e.place(`bed`,-22,r,16,Math.PI),e.place(`nightstand`,-19.8,r,17),e.place(`readingLamp`,-19.8,r,16.1),e.place(`wardrobe`,-15.05,r,17.8,Math.PI),e.place(`rug`,-20,r,11),e.place(`desk`,-16,r,7,-Math.PI/2),e.place(`kitchen`,-8,r,17.69,Math.PI),e.place(`dining`,-8,r,10),e.place(`hearth`,-11.95,r,12,Math.PI/2),e.place(`tree`,-4.68,r,5.24),e.place(`shelf`,4,r,14,Math.PI/2),e.place(`train`,8,r,10),e.place(`workbench`,8,r,17.68,Math.PI),e.place(`shelf`,12.9,r,10,-Math.PI/2),e.place(`rug`,8,r,10);for(let[n]of yo)e.box(n,r,5.2,1.45,.97,1.12,Z.spruce),t.box(n,r+.94,5.2,1.52,.058,1.18,Z.brass);xo(e.detail,r+1),bo(t,0,r+4.14,21.71,.84);for(let n of[-1,1]){for(let e=0;e<3;e++)t.box(n*(2.33-.23*e),r+3.63+.155*e,21.69,2.97-.45*e,.056,.065,G.gold);bo(e.detail,n*3.6,r+2.46,20.68,.31)}for(let t of[17.5,22.4])e.place(`bed`,t,r,16,Math.PI),e.place(`nightstand`,t+1.51,r,17),e.place(`wardrobe`,t,r,4.5);e.place(`table`,20,r,10);for(let t of[-22,-16.5,-11])e.place(`assemblyBench`,t,r,-16),t!==-16.5&&e.place(`workbench`,t,r,-4.1,Math.PI);e.place(`orrery`,-21.4,r,-10),e.place(`desk`,-11.69,r,-10,Math.PI/2),e.place(`conservatory`,-3.55,r,-12),e.place(`desk`,2.2,r,-14),e.place(`armchair`,2.4,r,-10.85,Math.PI),e.place(`rug`,2.4,r,-10.85),e.place(`windowSeat`,0,r,-18.2),e.box(mo.x,r,mo.z,1.32,mo.height,.912,Z.walnut),_o(e.detail,r);for(let t of[9.3,23.5])e.place(`workbench`,t,r,-4.13,Math.PI);for(let t of[8.64,24.66])for(let n of[-9,-14])e.place(`shelf`,t,r,n,t<16?Math.PI/2:-Math.PI/2);s(0,i,0,53,.49,39,Z.slate),a.box(0,r,0,52,n,38,Z.spruce),o(e=>{e.box(0,i+.49,0,53.62,.23,39.6,G.snow),e.box(0,i+.21,0,53.41,.079,39.42,G.brass)});for(let[t,n,r,a]of[[0,-8,7.8,12],[-20,-12,4.16,8.6],[20,-12,4.16,8.6],[-20,12,4.16,10],[20,12,4.16,10]]){let s=i+.62;o(e=>{e.cone(t,s,n,r,r*.83,a*.31,G.bottle,16);for(let i=0;i<16;i++){let o=(i+.5)*Math.PI/8,c=e=>[t+Math.cos(o)*r*(.986-.168*e),s+a*.31*e,n+Math.sin(o)*r*(.986-.168*e)];e.rod(c(.15),c(.89),.071,G.lamp,7)}for(let i=0;i<4;i++){let o=i/4;e.cone(t,s+a*(.31+.172*o*4),n,r*(1-o),r*(.655-.8*o),a*.175,G.green,16),e.cone(t,s+a*(.31+.172*o*4),n,r*(1.024-o),r*(1-o),.124,G.brass,16)}e.cone(t,s+a,n,.16,.052,1.74,G.brass,10),e.ornament(t,s+a+1.69,n,.247,G.lamp)}),e.solid.cone(t,s,n,r,r*.14,a,Z.slate,16)}return{p:e,far:a}}var To={x:16056,z:494,supply:`heat/16000,246`},Eo={x:16074,z:503},Do=(e,t)=>(e-To.x)**2+(t-To.z)**2<16||(e-Eo.x)**2+(t-Eo.z)**2<361||e>16043&&e<Eo.x&&Math.abs(t-503)<2.6,Oo=Math.PI*2;function ko(e){let t=new K,n=(t,n)=>e(Eo.x+t,Eo.z+n)-e(Eo.x,Eo.z),r=(e,t,r)=>{let i=t*Math.cos(e),a=t*Math.sin(e);return[i,n(i,a)+r,a]},i=(e,n,i,a,o,s,c)=>{let l=(t,c,l)=>r(e+n*t*.5,i+s*c*.5,a+o*l);for(let e of[-1,1])t.quad(l(e,-1,0),l(e,1,0),l(e,1,1),l(e,-1,1),c),t.quad(l(-1,e,0),l(1,e,0),l(1,e,1),l(-1,e,1),c);t.quad(l(-1,-1,1),l(-1,1,1),l(1,1,1),l(1,-1,1),c)};for(let e=0;e<12;e++){if(e===6)continue;let n=e*Oo/12;for(let e=0;e<4;e++)for(let t=0;t<5-e;t++)i(n+(t-(4-e)*.5)*.083,.081,15.9-.15*e,-.21+e*.48,.47,1.05-.09*e,e===2?157:125);let[a,o,s]=r(n,15.5,1.7);t.cone(a,o-.18,s,.46,.35,.3,157,8),t.cone(a,o,s,.33,0,.84,157,6);for(let e=0;e<6;e++){let r=e*Oo/6,i=Math.cos(n)*.36,c=Math.sin(n)*.36,l=[a-i,o-.55,s-c],u=(e,t=0)=>[l[0]-c*(Math.cos(r)*e-Math.sin(r)*t),l[1]+.36*(Math.sin(r)*e+Math.cos(r)*t),l[2]+i*(Math.cos(r)*e-Math.sin(r)*t)];t.rod(l,u(1),.027,G.flux,6);for(let e of[-1,1])t.rod(u(.48),u(.77,e*.24),.021,G.flux,5)}}for(let e of[-1,1]){let[n,i,a]=r(Math.PI+e*.245,16,0);t.cone(n,i-.4,a,.96,.64,2.35,125,10),t.cone(n,i+1.83,a,.76,.83,.16,157,10),t.cone(n,i+1.99,a,.83,.49,.64,125,10),t.cone(n,i+2.6,a,.39,.39,.14,G.brass,10);for(let e of[-1,0,1]){let r=n+.38*e,o=a-.12*e;t.cone(r,i+2.73,o,.17,.19,e===0?1.1:.55,157,6),t.cone(r,i+(e===0?3.83:3.28),o,.19,.001,.31,G.flux,6)}}for(let e of[2.1,6.95,7.16])for(let n=0;n<96;n++){let i=n*Oo/96,a=(n+1)*Oo/96;t.quad(r(i,e,.054),r(i,e+.108,.054),r(a,e+.108,.054),r(a,e,.054),n%8==0?G.flux:157)}let a=To.x-Eo.x,o=To.z-Eo.z,s=n(a,o);t.cone(a,s-.68,o,.72,.67,.84,G.basalt,12),t.cone(a,s+.16,o,.66,.58,.085,G.brass,16),t.cone(a,s+.245,o,.39,.39,.89,G.bottle,20);for(let e=0;e<10;e++){let n=e*Math.PI/5,r=.396*Math.cos(n),i=.396*Math.sin(n);t.rod([a+r,s+.33,o+i],[a+r,s+1.08,o+i],.019,G.brass,8)}for(let e of[.28,.94,1.12])t.cone(a,s+e,o,.453,.453,.059,G.bronze,20);t.cone(a,s+1.179,o,.38,.184,.15,G.brass,20),t.cone(a,s+1.324,o,.077,.077,.235,G.graphite,12);let c=e=>[a+.338*Math.cos(e*Math.PI/12),s+1.53,o+.338*Math.sin(e*Math.PI/12)];for(let e=0;e<24;e++)t.rod(c(e),c(e+1),.036,G.lacquer,8),e%6==0&&t.rod([a,s+1.53,o],c(e),.024,G.lacquer,8);t.cone(a,s+1.514,o,.071,.071,.067,G.brass,8);for(let e of[-1,1]){let n=a+e*1.21;t.rod([a,s+.64,o],[n,s+.64,o],.16,G.bronze,14),t.rod([n,s+.64,o],[n,s-.6,o],.164,G.bronze,14),t.ornament(n,s+.64,o,.18,G.brass,12);for(let n=0;n<3;n++){let r=a+e*(.52+n*.27);t.rod([r,s+.64,o],[r+e*.046,s+.64,o],.19,G.graphite,12)}}return t}var Ao=[{x:17633.3,z:-311.6,u:-16.8,w:34.8,top:2.85,gate:15.5,start:.54},{x:1949,z:-5834.3,u:0,w:58,top:2,gate:44.35,start:2},{x:15126.5,z:-258.2,u:-14,w:21,top:.88,gate:15.5,start:.54},{x:15127,z:-309.5,u:-14,w:21,top:.88,gate:15.5,start:.54}];function jo(e,t){return e>15095&&e<15124&&((e-15107.39)**2+(t+262.12)**2<121||(e-15111.87)**2+(t+330.7)**2<121)}function Mo(e){let{u:t,w:n,top:r,gate:i,start:a}=Ao[e],o=new K,s=o.collision=new K,c=Math.atan2(t,n-i),l=Math.hypot(t,n-i),u=Math.cos(c),d=Math.sin(c),f=(e,t,n=0)=>[d*e+u*t,a+(r-a)*Math.min(1,e/(l-5))+n,i+u*e-d*t],p=l-5,m=Math.ceil(p/1.25);for(let i of[o,s]){e!==1&&i.box(0,a-.1,13.5,3.4,.2,4.06,G.bronze),i.cone(t,r-.52,n,5.16,5.52,.52,G.graphite,48),i.cone(t,r-8,n,3.62,3.62,7.49,G.basalt,24);for(let e=0;e<m;e++){let t=p*e/m,n=p*(e+1)/m;i.quad(f(t,-1.65),f(t,1.65),f(n,1.65),f(n,-1.65),G.bronze),i.quad(f(t,-1.65,-.18),f(n,-1.65,-.18),f(n,1.65,-.18),f(t,1.65,-.18),G.graphite);for(let e of[-1,1]){let r=e*1.65;i.quad(f(t,r),f(n,r),f(n,r,-.18),f(t,r,-.18),G.graphite),i.rod(f(t,r,.96),f(n,r,.96),.056,G.brass,6)}}}for(let e of[-1,1])for(let t=0;t<=m;t++){let n=t/m*p,r=e*1.65;o.rod(f(n,r),f(n,r,.96),.042,G.iron,6),o.rod(f(n,r,.85),f(n,r,.94),.051,G.lamp,8),t%3==2&&o.rod(f(n,r),f(n,r,-7),.118,G.iron,8)}let h=(e,i,a)=>[t+i*Math.sin(e+c),r+a,n+i*Math.cos(e+c)];for(let e=0;e<64;e++){let t=e*Math.PI/32,n=(e+1)*Math.PI/32;for(let e of[3.84,5.2])o.quad(h(t,e,.013),h(n,e,.013),h(n,e+.087,.013),h(t,e+.087,.013),G.brass);e%4==0&&Math.abs(e-32)>3&&(o.rod(h(t,5.32,.017),h(t,5.32,.17),.089,G.bronze,8),o.rod(h(t,5.32,.17),h(t,5.32,.24),.078,G.flux,8))}for(let e of[-1,1])o.rod(f(l-e*.86,-2.2,.018),f(l-e*.86,2.2,.018),.052,G.brass,6);return o.rod(f(l-.86,0,.018),f(l+.86,0,.018),.052,G.brass,6),o}function No(){let e=new K;e.box(0,-.18,0,.42,.32,.42,G.basalt),e.box(0,.14,0,.34,.53,.34,G.bottle),e.rod([0,.67,0],[0,2.65,0],.082,G.iron,10);for(let t of[.15,.59,.67,1.04,1.98,2.4]){let n=t<.68?.185:.099;e.rod([0,t,0],[0,t+.045,0],n,G.brass,10)}e.box(0,2.04,0,.56,.47,.15,G.bottle),e.box(0,2.48,0,.98,.97,.23,G.patina);for(let t of[-1,1]){let n=(e,n,r)=>[t*e,n,t*r];e.quad(n(-.45,2.515,.119),n(.45,2.515,.119),n(.45,3.415,.119),n(-.45,3.415,.119),G.clock);let r=e=>n(.438*Math.sin(e*Math.PI/16),2.965+.438*Math.cos(e*Math.PI/16),.125);for(let t=0;t<32;t++)e.rod(r(t),r(t+1),.016,G.brass);e.box(0,2.17,t*.081,.29,.23,.016,G.brass);for(let r of[-1,1])e.box(.067*r,2.275,.093*t,.108,.088,.012,G.light),e.ornament(.092*r,2.222,.098*t,.023,G.lamp,6),e.rod(n(.087*r,2.165,.094),n(.16*r,2.09,.094),.013,G.brass);e.box(0,2.1,.089*t,.38,.018,.012,G.brass),e.box(t*.47,2.47,0,.05,.99,.255,G.brass)}return e.box(0,3.45,0,1.13,.076,.4,G.redCopper),e.box(0,3.526,0,1.05,.049,.38,G.snow),e.box(0,3.575,0,.59,.084,.26,G.bottle),e.ornament(0,3.702,0,.106,G.lamp,10),e}var Po=e=>8*Math.sin(e/60),Fo=e=>56+.088*e,Io=2.81,Lo=[-17,-120];function Ro(e,t=!1){let n=t?Math.min(Math.abs(e-403),Math.abs(e-443)):Math.min(...Lo.map(t=>Math.abs(e-t)));return 2.24*Math.max(0,Math.min(1,(9-n)/5))}var zo=[[0,.13,G.rail],[.661,.13,G.rail],[.68,.108,G.graphite],[.746,.108,G.graphite],[.757,.145,G.bronze],[.77,.158,G.guide],[.836,.158,G.guide],[.849,.145,G.guide],[.864,.13,G.bronze],[4.49,.13,G.rail],[4.55,.117,G.basalt],[4.779,.117,G.gutter],[4.779,.201,G.kerb],[4.791,.221,G.kerb],[4.812,.23,G.kerb],[5,.23,G.kerb],[10,.23,G.walk]];function Bo(e=!1){let t=new K;e||(t.collision=Bo(!0));for(let n=-250;n<640;n+=2){let r=(e,t,n)=>[Po(n)+e+(Math.abs(e)>=4.49&&Math.abs(e)<10?Math.sign(e)*Ro(n,e>0):0),Fo(n)+t,n];if(!e&&Lo.some(e=>Math.abs(n+1-e)<3.1)&&t.quad(r(-4.34,.137,n+.14),r(-4.28,.137,n+.14),r(-4.28,.137,n+1.2),r(-4.34,.137,n+1.2),G.bronze),e){let e=[[10,.23],[4.812,.23],[4.779,.13],[-4.779,.13],[-4.812,.23],[-10,.23]];for(let i=1;i<e.length;i++){let[a,o]=e[i-1],[s,c]=e[i];t.quad(r(a,o,n),r(s,c,n),r(s,c,n+2),r(a,o,n+2),i===3?G.rail:i===1||i===5?G.walk:G.kerb)}}else for(let e of[-1,1])for(let i=1;i<zo.length;i++){let[a,o]=zo[i-1],[s,c,l]=zo[i];t.quad(r(a*e,o,n),r(s*e,c,n),r(s*e,c,n+2),r(a*e,o,n+2),l,Math.hypot(s-a,c-o),2)}}return t}var Vo=[95,270,494],Ho=[0,1,2,1],Uo=[-1,1].flatMap(e=>Array.from({length:9},(t,n)=>({side:e,row:n-4,z:(n-4)*.984}))),Wo=Uo.filter(({side:e,row:t})=>(e+t)%3!=0),Go=Wo.length;function Ko(e,t,n){let r=Vo[e],i=Vo[t]-r,a=Math.max(0,Math.min(n,42)),o=i/39,s=42-a;return{z:r+o*(a<3?a*a/6:s<3?39-s*s/6:a-1.5),speed:o*Math.min(1,a/3,s/3)}}function qo(e){let t=Math.floor(e/50);return Ko(Ho[t%4],Ho[(t+1)%4],e-t*50)}function Jo(e){return(e%16<8?1:-1)*(e>=16?-1:1)}function Yo(e,t){let n=Vo[e]+(t%8-3.5)*1.12+Math.sin(t*5.6)*.18;return{x:16e3+Po(n)+Jo(t)*(4.57+Math.cos(t*2.4)*.12+Math.floor(t/16)*1.13),y:Fo(n)+(t>=16?.25:.16),z:n}}var Xo=[-5.4,5.4],Zo={x:-5.8,z:2.12};function Qo(e,t){let n=e.shell,r=(e,t,r)=>{n.box(e,t-.115,r,.84,.23,.04,Z.light),n.box(e,t-.42,r,.23,.84,.04,Z.light)},i=(t,r)=>{e.box(t,0,r,2.22,.93,.66,Z.spruce),n.box(t,.93,r,2.28,.065,.72,Z.tile);for(let e of[-.71,0,.71]){for(let i=0;i<3;i++)n.box(t+e,.08+i*.28,r+.34,.68,.255,.045,Z.panel),n.box(t+e,.17+i*.28,r+.38,.19,.04,.056,Z.brass);for(let i=0;i<3;i++){let a=t+e+i*.16-.16,o=.22+i%2*.08;n.box(a,1,r,.124,o,.13,i===1?Z.blue:Z.spruce),n.box(a,1.06,r+.069,.108,.09,.012,Z.paper),n.box(a,1+o,r,.098,.05,.094,Z.brass)}}};for(let a of Xo){let o=-6.5;e.box(a,0,o,4.6,2.55,.22,Z.panel),n.box(a,2.55,o,4.68,.09,.3,Z.brass),n.box(a,1.28,-6.37,4.5,1.24,.05,Z.spruce),r(a,1.92,-6.32),e.place(`bed`,a,0,-4.93);for(let t of[-1,1]){let r=a+t*1.07;for(let e of[-6.08,-3.77])n.box(r,.04,e,.066,1.12,.066,Z.brass),n.ornament(r,1.16,e,.073,Z.brass);for(let e of[.64,1.11])n.box(r,e,-4.93,.058,.058,2.33,Z.brass);e.place(`nightstand`,a+t*1.67,0,-5.83);let i=a+t*2.32;n.box(i,2.72,-4.5600000000000005,.058,.058,4.02,Z.brass);for(let e of[o,-2.57])n.box(i,2.72,e,.04,1.36,.04,Z.brass);e.box(i,.28,-5.61,.14,2.36,1.68,Z.blue);for(let e=0;e<12;e++){let t=-6.38+e*.14;n.box(i,.29,t,.22,2.32,.075,Z.blue),n.box(i,.46,t,.23,.053,.078,Z.linen),n.box(i,2.57,t,.023,.16,.026,Z.brass)}}e.lamp(a,3.98,-4.38,.52,8),i(a,-7.03),e.place(`conservatory`,a,0,-t+1),e.place(`rug`,a,0,6.5),e.place(`sofa`,a,0,7.56,Math.PI),e.place(`table`,a,0,6.1),e.place(`readingLamp`,a+1.96,0,7.4),e.lamp(a,3.96,6.12,.7,7),e.lamp(a,3.96,.22,.55,8);for(let n of[-8.5,-1.8,4.45,9])Math.abs(n)+1.4>=t||e.place(`conservatory`,Math.sign(a)*(t-1.18),0,n,-Math.sign(a)*Math.PI/2)}let{x:a,z:o}=Zo;e.place(`desk`,a,0,o+1),e.worker(a,o),i(a,.48),e.place(`desk`,5.8,0,o+1),e.worker(5.8,o),i(5.8,.48);for(let r of[-1,1])n.box(r*2.45,.008,0,.055,.008,2*t-.8,Z.brass),e.lamp(r*1.5,3.91,4.4,.4,6),e.lamp(r*1.5,3.91,-4.4,.4,6);e.place(`tree`,0,0,t-2.65),e.place(`rug`,0,0,6)}var $o=3.89;function es(e,t,n){let r=e.shell;function i(t,n,i,a,o){let s=n-t,c=Math.abs(a-i),l=o?-1:1,u=Math.sign(a-i),d=e=>o?n-e:t+e,f=e=>i+u*e,p=u>0?0:Math.PI,m=u>0?Math.PI:0,h=5.24,g=3.91;function _(t,n,i,a,o,s=!1){let c=t===`x`,l=(e,t)=>[d(c?e:n),t,f(c?n:e)];function u(t,n,i,a,o,s,u=!1){let[d,,f]=l((t+n)/2,i),p=[d,i,f,c?n-t:o,a,c?o:n-t,s];u?e.box(...p):r.box(...p)}function p(e,t){u(e,t,0,$o,.16,Z.wall,!0),u(e,t,.01,.18,.194,Z.walnut),u(e,t,1,.042,.18,Z.brass),u(e,t,3.7,.17,.22,Z.trim)}if(o===void 0){p(i,a);return}let m=s?Math.min(2.55,(a-i)/2-.35):.93,h=o-m,g=o+m,_=s?3.19:2.68;p(i,h),p(g,a),u(h,g,_,$o-_,.16,Z.wall,!0),u(h-.08,g+.08,_,.14,.23,Z.trim),u(h,g,_+.14,.025,.237,Z.brass);for(let e of[h,g])u(e-.055,e+.055,0,_,.22,Z.trim);if(s){u(h,g,0,.63,.16,Z.panel,!0),u(h,g,.63,.09,.29,Z.oak);for(let t of[r.glazing,e.solid])t.quad(l(h,.7),l(g,.7),l(g,_),l(h,_),Z.glass);for(let e of[o-m/3,o+m/3])u(e-.024,e+.024,.7,_-.7,.1,Z.brass)}}_(`x`,0,0,s,h),c>=8?(_(`z`,0,.08,5.14),_(`z`,0,5.14,c-.08,(5.14+c-.08)/2,!0)):_(`z`,0,.08,c-.08),_(`z`,s,.08,c-.08,c/2,!0),_(`z`,g,.08,c-.08,Math.min(c/2,2.25)),_(`x`,c,0,g),_(`x`,c,g,s,(g+s)/2,!0),e.place(`bed`,d(1.54),0,f(c-1.38),m),e.place(`nightstand`,d(3.05),0,f(c-.46),m),e.place(`landscape`,d(1.54),1.67,f(c-.12),m),c>=5.25&&e.place(`wardrobe`,d(1.2),0,f(.48),p),e.lamp(d(1.96),3.88,f(c/2),.55),e.place(`shelf`,d(s-1.34),0,f(.375),p);let v=(s+6.05)/2;s>=11&&c>=4.4&&e.place(`hearth`,d(7.6),0,f(.68),p),s>=11&&c>=8&&(e.place(`rug`,d(8.24),0,f(2.98)),e.place(`armchair`,d(7.59),0,f(3.72),m),e.place(`armchair`,d(9.49),0,f(2.7),-l*Math.PI/2),e.place(`readingLamp`,d(9.25),0,f(3.84)),e.lamp(d(8.21),3.88,f(2.88),.59)),e.place(`rug`,d(v),0,f(c-1.58)),e.place(`sofa`,d(v),0,f(c-.69),m),e.place(`table`,d(v),0,f(c-2),m),e.place(`readingLamp`,d(v-1.69),0,f(c-.56),m),e.lamp(d(v),3.87,f(c-1.94),.64,8),e.worker(d(5.7),f(c/2),l*Math.PI/2,!1),c>=6&&(e.place(`armchair`,d(s-.82),0,f(c-3.57),-l*Math.PI/2),e.place(`tree`,d(4.95),0,f(c-1.23)),e.lamp(d(h),3.88,f(1.07),.44)),c>=8&&(e.place(`desk`,d(.59),0,f(3.74),l*Math.PI/2),e.place(`armchair`,d(1.69),0,f(3.74),-l*Math.PI/2),e.place(`landscape`,d(.12),1.46,f(3.74),l*Math.PI/2)),e.place(`landscape`,d(2),1.44,f(-.12),m),r.box(d(h),2.91,f(-.095),.81,.071,.06,Z.light)}if(t>=13)for(let e of[-1,1])for(let r of[-1,1]){let a=e*3.85,o=e*t;i(Math.min(a,o),Math.max(a,o),r*1.42,r*Math.min(t,11.4),n===(e===r))}else{let e=Math.min(5.8,t-.35);i(-e,e,-3.12,-Math.max(6.6,t),n),t>=10&&i(-e,e,5.56,t,!n)}e.place(`runner`,0,0,3.4),e.lamp(0,3.88,3.21,.43,7)}var ts=[`Reception`,`Reading gallery`,`Toy assembly`,`Design studio`,`Dispatch`,`Apartments`,`Winter garden`,`Sky lounge`,`Santa’s great room`,`Santa’s study`,`Santa’s bedroom`,`Crown Hospital`];function ns(e,t,n){let r=[{y:1.085*e,name:`Reception`},{y:15.74*e,name:`Reading gallery`}],i=27.6*e,a=(t?157:111)*e,o=Math.floor((a-i)/4.15);for(let e=0;e<o;e++){let t=[2,2,3,4,3,2,5,6,5,3],a=e===o-1?7:e===0?2:t[(n+e)%t.length];r.push({y:i+e*4.15,name:ts[a]})}return r}var rs=class extends Ni{staff=[];belts=[];worker(e,t,n=0,r=!0,i=0){this.staff.push({x:e,z:t,y:i,yaw:n,working:r})}};function is(e){let t=new rs(e,e,0,7),n=t.shell,r=Math.min(e*.68,7.4),i=Math.min(3.26,e/14*3.6);t.solid.box(r,0,1.8,i*1.02,i*1.94,i*1.02,Z.spruce),t.lamps.push([-r,2.65,1.6,6,12]),t.lamps.push([0,3.25,3.15,6,8]),t.place(`desk`,-r,0,1.8),t.worker(-r,.83),t.place(`readingLamp`,-r-1.21,0,1.43),t.place(`rug`,0,.04,3.56);let a=-r+ +(e>8),o=e>8?4.08:2.04;t.box(a,0,2.34,o,1.03,.13,Z.panel),n.box(a,1.03,2.34,o+.12,.07,.39,Z.tile),n.box(a,.963,2.416,o,.024,.018,Z.light);for(let e=-o/2;e<=o/2;e+=.085)n.box(a+e,0,2.414,.032,.95,.021,Z.brass);if(n.star(.51,.32,a,2.458),e>8){t.place(`desk`,-r+2,0,1.8),t.worker(-r+2,.83),t.place(`shelf`,-r,0,-.76),t.place(`shelf`,-r+2,0,-.76),t.place(`sofa`,r,0,-3.6),t.place(`table`,r,0,-2.09),t.place(`rug`,r,0,-2.08),t.place(`armchair`,r-2.1,0,-2.09,1.5),t.place(`chandelier`,r,4.6,-2),t.place(`chandelier`,-r,4.6,1);for(let e of[-1,1])n.rod([e*r,6.49,e===1?-2:1],[e*r,12,e===1?-2:1],.028,Z.brass)}return t}function as(e,t,n){let r=new rs(e,e,0,4.15),i=r.shell;if(t===`Crown Hospital`)return Qo(r,e),r;let a=t===`Toy assembly`||t===`Dispatch`,o=t===`Design studio`;if(t===`Apartments`)return es(r,e,n),r;let s=t===`Winter garden`;for(let t of[-1,1]){for(let n of[1.92,2.07])i.box(t*n,.002,0,.036,.005,2*e-.25,Z.brass),i.box(0,.002,t*n,2*e-.25,.005,.036,Z.brass);if(e>=8){for(let n of[-1,1]){let i=n*(e-2.6);r.lamps.push([t*(e-1.4),2.36,i,6,9,`sky`]),r.lamp(t*3.34,3.88,i,.49,8)}r.lamp(t*3.39,3.88,0,.55,8),i.box(t*3.37,3.79,0,.065,.04,2*e-.35,Z.light)}}for(let c of[-1,1]){for(let t=-e+1.5;t<e;t+=3.3)i.box(c*e*.5,3.68,t,e,.21,.13,Z.trim);let l=c*((e+2)/2+(n&&e>=10?.51:0));if(e>=11){let t=c*4.22;for(let n of[-1,1]){let o=e-6.5,s=n*(o/2+4.45);r.box(t,0,s,.17,1.1,o,Z.panel),i.box(t,1.1,s,.23,.06,o,Z.brass);for(let e of[-1,1]){let n=s+e*o/2;i.box(t,0,n,.21,3.89,.21,Z.trim),i.box(t-c*.116,.34,n,.023,2.96,.05,Z.light)}{let e=(e,n)=>[t,e,s+o*n*.5];for(let t of[i.glazing,r.solid])t.quad(e(1.15,-1),e(1.15,1),e(3.81,1),e(3.81,-1),Z.glass)}a?(r.place(`workbench`,c*5.16,0,s,c*Math.PI/2),r.worker(c*6.2,s,-c*Math.PI/2)):r.place(`conservatory`,c*5.45,0,s,-c*Math.PI/2)}a||(r.place(`rug`,c*6,0,0),r.place(`armchair`,c*6,0,-.92),r.place(`readingLamp`,c*5.21,0,-.81),r.place(`table`,c*6,0,.35),r.lamp(c*6,3.87,0,.64))}if(e>=6||a||o){if(a){let n=2*e-4.5;if(e>=10)for(let e=-n/2+1.45;e<n/2;e+=4.65){for(let t of[-1,1])i.box(l+t*.63,.78,e,.092,1.61,.135,Z.brass);i.box(l,2.37,e,1.46,.214,.27,Z.spruce),i.box(l,2.21,e,.69,.165,.25,Z.trim),i.box(l,2.173,e,.59,.05,.21,G.flux),i.box(l,2.57,e,.13,1.3,.13,Z.trim)}r.box(l,0,0,1.05,.76,n,Z.slate),i.box(l,.76,0,.98,.046,n,Z.spruce);for(let e of[-1,1])i.box(l+e*.522,.738,0,.064,.133,n,Z.brass);for(let e=0;e<n;e+=.37)i.rod([l-.48,.79,e-n/2],[l+.48,.79,e-n/2],.046,G.iron,8);r.belts.push({x:l,z:0,length:n});for(let e=-n/2+1;e<n/2;e+=2.65)r.worker(l+c*1.02,e,-c*Math.PI/2),r.lamp(l,3.87,e,.89,8),i.box(l-c*.65,.02,e,.22,1.31,.17,Z.trim),i.box(l-c*.65,1.27,e,.54,.32,.113,Z.blue),i.box(l-c*.65,1.45,e+.067,.37,.046,.02,G.flux);r.place(t===`Dispatch`?`sweets`:`workbench`,l,0,-e+.84)}else if(o){for(let t=-e+2.38;t<e-1;t+=3.54){r.place(`desk`,l,0,t),r.place(`runner`,l,0,t-.67),e>=12&&(r.place(`workbench`,l+c*2.82,0,t),r.worker(l+c*2.82,t-.95)),r.worker(l,t-.84),i.box(l,1.035,t+.23,.86,.48,.063,Z.slate),i.box(l,.838,t+.23,.09,.2,.08,Z.brass),i.box(l,1.06,t+.19,.8,.415,.014,Z.blue);for(let e=0;e<5;e++)i.box(l-.14,1.12+e*.068,t+.178,.37-e%3*.05,.017,.012,e===0?G.flux:Z.paper);r.lamp(l,3.88,t,.64,8)}r.place(`shelf`,l,0,-e+.53)}else{if(e>=11)for(let t of[-1,1]){let n=t*(e-5);r.place(s?`conservatory`:`windowSeat`,l,0,n),r.place(s?`tree`:`readingLamp`,l+c*2.1,0,n),r.place(`rug`,l,0,n+1.28),r.place(`table`,l,0,n+1.19),r.place(`armchair`,l-c*1.58,0,n+1.27,c*Math.PI/2),r.lamp(l,3.84,n,.5)}r.place(`sofa`,l,0,-1.6),r.place(`rug`,l,0,0),r.place(`table`,l,0,0),r.place(`armchair`,l+.5,0,1.6,Math.PI),r.place(`compactChandelier`,l,3.89,0),r.place(`tree`,l,0,-e+1),r.place(`conservatory`,l,0,e-1.15,Math.PI),r.worker(l,2.85,Math.PI,!1)}}else r.place(`sofa`,l,0,-e+1.53),r.place(`table`,l,0,1.2),r.place(`tree`,l,0,3.94),r.worker(l,-e+3.82,Math.PI,!1),r.lamp(l,3.8,0,.7);if(e>=9){for(let t=-e+2.2;t<e-1.65;t+=3.67){let n=a?`workbench`:s?`conservatory`:Math.abs(t)<2?`windowSeat`:o?`shelf`:`windowSeat`;r.place(n,c*(e-.88),0,t,-c*Math.PI/2)}for(let t=-e+2;t<e-1;t+=4)r.lamp(c*(e-2),3.86,t,.55)}}return r.place(`runner`,0,0,3.4),r.lamp(0,3.88,3.21,.43,7),e>5&&(r.place(`tree`,1.76,0,e-.96),r.place(a?`workbench`:`shelf`,0,0,-e+.75),r.lamp(0,3.87,-e+1.75,.61)),r}var os=e=>e>24?8:e>12?6:4;function ss(e){let t=new K,n=os(e),r=.48+Math.ceil(e/n)*.122;t.box(0,1.57-r/2,-1.79,1.29,r,.064,Z.brass),t.box(0,1.59-r/2,-1.748,1.25,r-.04,.028,Z.slate),t.box(0,1.57+r/2-.19,-1.726,.67,.062,.022,G.flux);for(let i=0;i<e;i++){let e=((i%n+.5)/n-.5)*1.13,a=1.57+r/2-.373-Math.floor(i/n)*.122;t.box(e,a,-1.718,.95/n,.094,.04,Z.brass),t.box(e,a+.009,-1.693,.85/n,.076,.021,Z.blue),t.box(e,a+.038,-1.677,.031,.017,.012,Z.light)}return t}function cs(e=!1){let t=new rs(2,2,0,3.28),n=t.shell;t.box(0,0,-1.91,3.84,3.23,.16,Z.panel),t.box(0,3.22,0,3.94,.08,4,Z.trim),e||n.box(0,3.185,0,2.64,.045,2.68,Z.light),e||n.box(0,-.1,0,3.84,.111,3.87,Z.rug);for(let r of[-1,1]){if(t.box(r*1.9,0,0,.16,3.23,3.86,Z.panel),t.box(r*1.46,0,1.88,1,3.24,.18,Z.slate),!e){for(let e of[-1.7,-.9,.9,1.7])n.box(r*1.805,0,e,.045,3.21,.055,Z.brass);n.box(r*1.795,1.08,0,.068,.048,3.5,Z.brass),n.box(r*1.79,2.81,0,.045,.035,3.54,Z.light)}n.box(r*.98,0,1.99,.085,2.68,.105,Z.brass),n.box(r*1.29,1.14,1.996,.249,.49,.042,Z.brass);for(let e=0;e<2;e++)n.box(r*1.29,1.24+e*.19,2.026,.081,.075,.018,e?G.flux:G.lamp)}return t.box(0,2.62,1.88,2,.6,.18,Z.slate),n.box(0,2.62,2,2,.071,.07,Z.light),n.star(2.936,.244,0,1.995),e||n.star(2.62,.21,0,-1.79),t}function ls(){let e=new K;return e.box(0,.01,0,.965,2.61,.09,Z.brass),e.box(0,.11,0,.84,2.41,.102,Z.blue),e.box(0,.16,0,.044,2.3,.112,Z.light),e}function us(e,t){let n=(15.74-1.085)*t,r=(25.4-1.085)*t,i=is(e*14),a=i.shell;for(let[e,t]of[[3.28,n-.18],[n+3.28,r+.06]]){for(let n of[-1,1])i.box(n*1.97,e,0,.07,t-e,3.97,Z.slate),i.box(0,e,n*1.99,3.93,t-e,.07,Z.slate);for(let n of[-1,1])for(let r of[-1,1])a.box(n*1.97,e,r*1.99,.126,t-e,.126,Z.brass),a.box(n*1.77,e,r*2,.052,t-e,.048,Z.light)}let o=18.73*e;i.worker(1.03,o-.96,Math.PI,!1,n),i.box(0,n-.18,(o+1.89)/2,3.92,.18,o-1.89,Z.oak);for(let e of[-1,1])i.box(e*1.87,n,(o+2)/2,.09,1.05,o-2,Z.trim),a.box(e*1.87,n+1.05,(o+2)/2,.14,.08,o-2,Z.brass);let s=7.55*e;for(let e of[-1,1])a.box(e*(s+2)/2,r-.012,0,s-2,.16,2*s,Z.slate),a.box(0,r-.012,e*(s+2)/2,4,.16,s-2,Z.slate);return i}function ds(){let e=new K;e.box(0,.089,0,.41,.117,.754,Z.red),e.box(0,.199,0,.433,.035,.81,Z.brass),e.rod([0,.345,-.08],[0,.345,.353],.145,Z.spruce,20),e.rod([0,.345,.35],[0,.345,.383],.148,Z.brass,20),e.rod([0,.345,.38],[0,.345,.39],.105,Z.slate,16),e.cone(0,.476,.222,.043,.076,.131,Z.slate,16),e.cone(0,.601,.222,.082,.082,.025,Z.brass,16),e.cone(0,.465,.018,.043,.035,.081,Z.brass,16),e.box(0,.216,-.218,.368,.12,.286,Z.red);for(let t of[-1,1]){for(let n of[-.341,-.096])e.box(.166*t,.33,n,.041,.215,.039,Z.red);for(let n of[-.247,0,.247])e.rod([.185*t,.108,n],[.226*t,.108,n],.109,Z.slate,16),e.rod([.226*t,.108,n],[.237*t,.108,n],.081,Z.red,16),e.rod([.237*t,.108,n],[.249*t,.108,n],.025,Z.brass,10);e.box(.251*t,.104,0,.013,.022,.525,Z.brass)}return e.box(0,.542,-.213,.453,.039,.357,Z.slate),e.box(0,.581,-.213,.4,.023,.32,Z.red),e}var{sin:fs,cos:ps,hypot:ms,PI:hs}=Math;function gs(e,t){let n=[],r=[],i=[],a=e.plan.lots.filter(e=>e[7]<3);for(let o of a){let[s,c,l,u,d,,,f]=o;if(l!==`crown`&&l!==`ice`)continue;let p=s+16e3,m=l===`crown`,h=43*d+6,g=e=>hs/8-u+e*hs/24,_=(e,t=h)=>[p+t*ps(g(e)),c+t*fs(g(e))],v=([n,r],i)=>{if(!t(n,r,i)||e.get(n-16e3,r,3)>.01)return!1;for(let e of a){if(e===o)continue;let[t,a,s,,c]=e,l=s===`block`?22:s===`home`?13:s===`bell`?11:46;if(ms(t+16e3-n,a-r)<l*c+i)return!1}return!0},y=Array.from({length:49},(e,t)=>_(t));r.push(y);for(let t=0;t<48;t+=8){r.push([_(t,41*d),_(t,h+3)]);let a=m?4:2;for(let e=0;e<a;e++){let r=h+(e-(a-1)*.5)*1.28,i=e=>{e.length<3||(n.push(e),m&&e.length>5&&n.push(e.slice(1).reverse()))},o=[];for(let n=0;n<=10;n++){let a=_(t+n-1+.23*e,r);v(a,.64)?o.push(a):(i(o),o=[])}i(o)}for(let n of m?[1.6,3.3,5.1,6.6]:[2.5,5.5]){let r=_(t+n,h+4.85),a=(t/8+f+Math.floor(n))%4,o=m&&(n===3.3||n===1.6&&(t===0||t===24))?(t/8+f)%2:a===0?2:a===1?3:4,[s,c]=r;v(r,3.3)&&!i.some(e=>ms(e.x-s,e.z-c)<6.6)&&(Math.max(...[0,1,2,3].map(t=>Math.abs(e.get(s-16e3+ps(t*hs/2)*3,c+fs(t*hs/2)*3)-e.get(s-16e3,c))))>.24||i.push({x:s,z:c,yaw:-hs/2-g(t+n),kind:o}))}}}return{walks:n,paving:r,stands:i}}function _s(e){let t=new K,n=new K,r=e?G.berry:G.bottle;t.box(0,-.27,0,4.6,.44,2.6,G.basalt),t.box(0,.17,-1.09,4.32,2.5,.2,G.cedar),t.box(0,.17,.88,4.32,.78,.62,r),t.box(0,.95,.86,4.54,.1,.85,G.brass);for(let e of[-1,1]){for(let n of[-1,1])t.cone(e*2.07,.16,n*1.06,.092,.078,2.6,G.brass,8);t.box(e*2.08,.17,0,.16,.81,2.06,G.cedar),t.quad([0,3.6,-1.55],[e*2.63,2.65,-1.55],[e*2.63,2.65,1.55],[0,3.6,1.55],G.patina,3,3);for(let n of[-1,1])t.rod([0,3.6,n*1.55],[e*2.63,2.65,n*1.55],.078,G.brass),t.tri([0,3.57,1.49*n],[e*2.6,2.64,1.49*n],[0,2.64,1.49*n],r);n.box(e*1.87,1.06,.84,.14,1.43,.14,G.cedar),n.ornament(e*1.86,2.26,1.15,.154,G.lamp)}t.box(0,2.56,0,5.21,.12,3.08,G.cedar),t.box(0,2.49,1.46,5.13,.07,.08,G.filament),t.rod([0,3.61,-1.55],[0,3.61,1.55],.07,G.brass);for(let e=-8;e<=8;e++){let t=e*.287,r=2.29+.12*ps(t*2.7);n.rod([t,2.53,1.48],[t,r,1.48],.014,G.iron,4),n.ornament(t,r,1.48,.052,e%3?G.bulb:G.bauble,5),n.box(t,2.96-.35*Math.abs(t),1.5,.23,.16,.05,G.brass)}for(let r=0;r<3;r++){let i=1.05+r*.48,a=r===0?.88:-.72;r&&(t.box(0,i-.06,a,3.88,.06,.54,G.cedar),t.box(0,i-.13,a,3.65,.035,.1,G.filament));for(let t=-4;t<=4;t++){let o=t*.395,s=.19+.13*ps(t*4+r)**2;e?(n.box(o,i,a,.32,s,.3,[G.berry,G.bottle,G.lacquer,G.pearl][(t+4+r)%4]),n.box(o,i,a,.048,s+.01,.315,G.gold),n.box(o,i+s,a,.33,.014,.053,G.gold)):(n.cone(o,i,a,.132,.15,.045,G.pearl,9),n.ornament(o,i+.092,a,.108,t%2?G.pastry:G.citrus,7))}}return{f:t,detail:n}}function vs(){let e=new K,t=new K,n=new K;for(let t of[-1,1])e.box(t*1.09,-.2,0,.17,.65,.74,G.basalt),e.box(t*1.09,.41,-.32,.075,.55,.074,G.brass);for(let t=0;t<5;t++)e.box(0,.43,t*.145-.29,2.8,.074,.123,G.cedar);for(let t=0;t<3;t++)e.box(0,.57+t*.14,-.32,2.8,.12,.072,G.cedar);t.cone(0,-.3,0,1.42,1.56,.86,G.basalt,16),t.cone(0,.56,0,1.59,1.59,.06,G.brass,16),t.cone(0,.62,0,1.39,1.36,.11,G.green,16);let r=e=>{let t=Me(e,!0);for(let e=0;e<t.vertices.length;e+=6)t.vertices[e]*=.36,t.vertices[e+1]=.53+.36*t.vertices[e+1],t.vertices[e+2]*=.36;return t};n.cone(0,-.2,0,.68,.55,.85,G.basalt,8),n.cone(0,.65,0,.57,.57,.07,G.brass,8),n.cone(0,.72,0,.32,.17,3.4,G.bronze,8),n.cone(0,4.12,0,.18,.48,.73,G.glass,6),n.cone(0,4.85,0,.48,.01,1.3,G.glass,6);for(let e=0;e<6;e++){let t=e*hs/3,r=[.48*ps(t),4.85,.48*fs(t)];n.rod([0,4.05,0],r,.029,G.filament),n.rod(r,[0,6.15,0],.024,G.filament)}let i=new K,a=e=>[0,4.52+.58*e-3.45*e*(1-e),13*e];for(let e=0;e<24;e++){i.rod(a(e/24),a((e+1)/24),.022,G.bronze,4);let[t,n,r]=a((e+.5)/24),o=.08+.23*(e%3==0);i.rod([t,n,r],[t,n-o,r],.014,G.brass,4),i.ornament(t,n-o-.06,r,e%3==0?.107:.062,e%3==0?G.bauble:G.bulb,5)}return[_s(!0),_s(!1),{f:e},{f:t,detail:r(!0),far:r(!1)},{f:n,detail:i}]}var ys=class{generation=0;last=new Float32Array(52);planes=new Float64Array(32);sun=new Float64Array(12);mirrorPlane=new Float64Array(2);update(e){let t=e[16],n=e[17],r=e[18],i=Math.abs(t-16e3)<32&&r>-220&&r<617&&n<78+r*.088,a=Math.hypot(t-e[52],r-e[53])<1e4?e[54]:13,o=e[33]>-.035?32:36,s=e[o],c=Math.max(.075,e[o+1]),l=e[o+2],u=Math.hypot(s,c,l),d=Math.hypot(s,l),f=-l/d,p=s/d;this.sun.set([f,0,p,t,-p*c/u,d/u,f*c/u,n,s/u,c/u,l/u,r]);let m=this.last;if(this.generation&&Math.abs(t-m[16])+Math.abs(n-m[17])+Math.abs(r-m[18])<2&&m[0]===+i&&m[1]===a&&e[23]===m[23]&&e[27]===m[27]&&Math.abs(e[20]-m[20])+Math.abs(e[22]-m[22])+Math.abs(e[29]-m[29])+Math.abs(e[25]-m[25])<.024)return;this.generation++,m.set(e.subarray(0,52)),m[0]=+i,m[1]=a;let h=i?-.088:0,g=i?56.13:a;this.mirrorPlane.set([h,g]);for(let i=0;i<4;i++){let a=i<2?20:24,o=i%2?1:-1,s=e[a+3]+.075*(1+e[a+3]**2),c=1/Math.sqrt(1+s*s),l=(s*e[28]+o*e[a])*c,u=(s*e[29]+o*e[a+1])*c,d=(s*e[30]+o*e[a+2])*c,f=3-l*t-u*n-d*r,p=2*(u+d*h)/(1+h*h);this.planes.set([l,u,d,f],4*i),this.planes.set([l,u-p,d-p*h,f+p*g],16+4*i)}}inNearShadow(e,t,n,r){let i=this.sun;return e-=i[3],t-=i[7],n-=i[11],Math.abs(e*i[0]+n*i[2])<=53+r&&Math.abs(e*i[4]+t*i[5]+n*i[6])<=53+r&&Math.abs(e*i[8]+t*i[9]+n*i[10])<=301+r}visible(e,t,n,r,i){if(i&&t+n*this.mirrorPlane[0]+r*1.005<this.mirrorPlane[1])return!1;let a=this.planes,o=i?16:0;for(let i=o;i<o+16;i+=4)if(e*a[i]+t*a[i+1]+n*a[i+2]+a[i+3]<-r)return!1;return!0}};function bs(e){let t=0;for(let n=0;n<e.length;n+=6)t=Math.max(t,e[n]**2+e[n+1]**2+e[n+2]**2);return Math.sqrt(t)}var xs=class{generation=0;buffer;slots;count=0;select(e,t,n,r,i,a,o,s=!1){if(a!==`near`&&this.generation===t.generation)return;this.generation=t.generation;let c=0;for(let e=0;e<8*r;e+=8){let r=n[e+4],s=i*(n[e+7]>2&&n[e+7]<32?Math.max(1,r):Math.max(1,r<=-4096?-4096-r:r,n[e+5],n[e+6]))+2;if(!(a===`near`?!t.inNearShadow(n[e],n[e+1],n[e+2],s):!t.visible(n[e],n[e+1],n[e+2],s,a)))for(let t=0;t<8;t++)o[c++]=n[e+t]}if(this.count=c/8,c&&c!==8*r){if(s){(!this.slots||this.slots.length<this.count)&&(this.slots=new Float32Array(r));for(let e=0;e<this.count;e++)this.slots[e]=o[8*e+6]}(!this.buffer||this.buffer.size<c*4)&&(this.buffer?.destroy(),this.buffer=e.createBuffer({size:Math.min(n.byteLength,2**Math.ceil(Math.log2(c*4))),usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST})),e.queue.writeBuffer(this.buffer,0,o,0,c)}}},Ss=e=>`market`+e;function Cs(e,t,n,r,i){let a=n/r,o=Math.min(a*.4,r>20?3:1.65),s=a+o,c=s+i,l=Math.floor(t/n),u=(t-l*n)/r,d=u<o*.5?Math.sqrt(2*o*u):a-u<o*.5?s-Math.sqrt(2*o*Math.max(0,a-u)):u+o*.5,f=e+l*c+d,p=Math.floor(f/c),m=f-p*c,h=Math.max(0,s-m);return{leg:p,distance:m<o?r*.5*m*m/o:h<o?n-r*.5*h*h/o:r*(m-o*.5),speed:r*Math.min(1,m/o,h/o),holding:m>=s}}function ws(e,t){let n=1.02+.32*t,r=.45,i=.78,a=64/n+r,o=a+i,s=e+o*(t*51/Math.PI+.5),c=Math.floor(s/o),l=s-c*o,u=Math.max(0,a-l),d=l<r?n*l**2/(2*r):u<r?64-n*u**2/(2*r):n*(l-r/2),f=!!(c&1),p=Math.max(0,(l-a)/i),m=p*p*(3-2*p);return{offset:f?32-d:d-32,travel:c*64+d,heading:Math.PI*(f?1-m:m),speed:n*Math.min(1,l/r,u/r)}}var{floor:Ts,sin:Es,cos:Ds,PI:Os}=Math;function ks(e,t,n,r){let i=t/32+2048,a=n/32+1536,o=Ts(i),s=Ts(a);if(o<0||s<0||o>=4095||s>=3071)return 0;let c=(s*4096+o)*2+r,l=t=>e.forest[t]*(1-i+o)+e.forest[t+2]*(i-o);return(l(c)*(1-a+s)+l(c+8192)*(a-s))/255}function As(e,t,n){return ks(e,t,n,0)*(1-ie((t-23100)/3500))}function js(e,t,n){return Math.max(ks(e,t,n,1),e.get(t-16e3,n,2),e.lakeAt(t,n,2))}function Ms(e,t,n){return{canopy:As(e,t,n),heat:js(e,t,n),water:t>23100?oe(t,n).water:Math.max(e.get(t-16e3,n,3),e.lakeAt(t,n,3))}}function Ns(e,t){let n=Math.imul(e,374761393)+Math.imul(t,668265263);return n=Math.imul(n^n>>>13,0x4bf19f61),((n^n>>>16)>>>0)/4294967296}function Ps(e,t){let n=Ts(e),r=Ts(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a);return(Ns(n,r)*(1-o)+Ns(n+1,r)*o)*(1-s)+(Ns(n,r+1)*(1-o)+Ns(n+1,r+1)*o)*s}function Fs(e,t){let n=Ps(e*.054,t*.054)-.5;return .53*Ps(.124*e+.083*t+n,.124*t-.083*e)+.31*Ps(.31*e-.24*t,.31*t+.24*e+n)+.16*Ps(.67*e,.67*t)}function Is(e,t){return .72*Ps(.21*e-.16*t,.21*t+.16*e)+.28*Ps(.73*e,.73*t)}function Ls(){let e=new K;for(let t=0;t<21;t++){let n=t*2.399963,r=Ds(n),i=Es(n),a=.5+.5*Es(t*31.8),o=.23+.33*a,s=.31*(1-a),c=.009+.014*a;function l(e,t){let n=s+(.33-.17*a)*Math.max(0,e)**2;return[r*n-i*t,o*e,i*n+r*t]}let u=.64*c,d=t%5==0,f=d?.004:0;if(e.quad(l(-.63,-c),l(-.63,c),l(.4,.89*c),l(.4,-.89*c),G.hay),e.quad(l(.4,-.89*c),l(.4,.89*c),l(.74,u),l(.74,-u),G.hay),d){e.quad(l(.74,-u),l(.74,u),l(1,f),l(1,-f),G.hay);for(let t=0;t<6;t++){let n=.965+t*.044,r=t%2?1:-1,i=l(n,-.005*r),a=l(n,.005*r),o=l(n+.085,.018*r),s=l(n+.085,-.003*r);e.quad(i,a,o,s,G.oats),e.tri(s,o,l(n+.169,r*.027),G.oats)}}else e.tri(l(.74,-u),l(.74,u),l(1,0),G.hay,[0,0,1,0,.5,1])}return e}function Rs(){let e=new K;for(let t=0;t<11;t++){let n=t*2.4,r=Es(n),i=Ds(n),a=.18+.11*Ds(1.8*t),o=e=>[a*r-e*i,.15+.04*r-.42*Math.abs(e),a*i+e*r],s=[0,-.12,0],c=[r*a*1.44,.23+.08*i,i*a*1.44];e.quad(s,o(-.049),c,o(0),G.leafBlade),e.quad(s,o(0),c,o(.049),G.leafBlade)}for(let t=0;t<4;t++){let n=t*2.4,r=.2*Es(n),i=.2*Ds(n),a=.41+.14*Es(t*3.72),o=[r,a,i];e.rod([r*.36,-.23,i*.36],o,.007,G.leafBlade,3);let s=(e,t,n)=>{let o=t*Ds(e),s=t*Es(e);return[r+o,a+n-1.9*(o*r+s*i),i+s]};for(let o=0;o<9;o++){let c=o*2*Os/9+n,l=.014+o%2*.012,u=.056+.008*Es(o*5+t),d=s(c-.273,u,l),f=s(c+.273,u,l);e.quad(s(c-.48,.012,0),s(c+.48,.012,0),f,d,G.petal),e.tri(d,f,s(c,u+.011,l+.004),G.petal,[0,1,1,1,.5,1.15]),e.tri(s(c,.019,.006),s(c+2*Os/9,.019,.006),[r,a+.018,i],G.pollen)}}return e}function zs(e,t,n,r){let i=[40,66,90][r],a=Math.ceil(i/12)+1,o=8*((2*a+1)*12)**2,s=[Ls(),Rs()].map(e=>({model:e,samples:new Float32Array(o),count:0})),c=new Map;function l(r,i){let a=[[],[]],o=Math.imul(r,73856093)^Math.imul(i,19349663)^556013,s=()=>(o=Math.imul(o,1664525)+0x3c6ef35f>>>0)/4294967296;for(let o=0;o<144;o++){let c=12*r+o%12+1.52*s()-.26,l=12*i+Ts(o/12)+1.52*s()-.26,u=s(),d=s(),f=s()*Os*2,{canopy:p,water:m,heat:h}=Ms(e,c,l);if(h<.22||m>.09)continue;let g=Fs(c,l),_=Math.max(0,Math.min(1,(h-.22)*1.87))*(1-.58*p);if(u>_*(.093+1.03*g)||!n(c,l,.53)||l>-250&&l<640&&Math.abs(c-16e3-8*Es(l/60))<11)continue;let v=t(c,l);if(v<13)continue;let y=Is(c,l)>.68&&d<.57&&h>.58,b=.73+.64*d,x=b*(.4+.88*g)*_*(1-m*8);if(x<.14)continue;let S=y?Ps(c*.097,l*.097):.64*g+.36*d;a[+!!y].push(c,v-.027,l,f,b,x,h,S)}return a}let u=1/0;function d(e,n,r,o){let d=Ts(e/12),f=Ts(r/12),p=n-t(e,r)>i+45?1/0:d+f*16384;if(u===p&&!o)return!1;u=p,o&&c.clear();let m=new Set;for(let e of s)e.count=0;if(Number.isFinite(p))for(let e=f-a;e<=f+a;e++)for(let t=d-a;t<=d+a;t++){if(Math.hypot(t-d,e-f)>i/12+1.42)continue;let n=t+16384*e;m.add(n);let r=c.get(n);r||(r=l(t,e),c.set(n,r));for(let e=0;e<s.length;e++){let t=s[e];t.samples.set(r[e],t.count*8),t.count+=r[e].length/8}}for(let e of c.keys())m.has(e)||c.delete(e);return!0}return{layers:s,update:d}}var{sin:Bs,cos:Vs,floor:Hs,PI:Us,hypot:Ws}=Math;function Gs(e){return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296}function Ks(e,t){let n=new K,r=Gs(e),i=8+e%4,a=Array.from({length:i},(e,t)=>{let n=2*Us*(t+r()*.37)/i,a=.79+.27*r();return[a*Bs(n),a*Vs(n),r()-.5]}),o=[];for(let[e,s,c]of[[.8,-1.15,0],[1,.14,0],[.88,.67,.06],[.65,.91,.16],[.26,.98,.21]]){let l=a.map(([t,n,i])=>[e*t+c,s+.16*i+.21*t-.16*n+.056*r(),e*n-.45*c]);if(o.length)for(let e=0;e<i;e++){let r=(e+1)%i;n.quad(o[e],o[r],l[r],l[e],t)}o=l}for(let e=1;e<i-1;e++)n.tri(o[0],o[e],o[e+1],t);let s=n.vertices,c=new Map,l=e=>s.slice(e,e+3).join(`,`);for(let e=0;e<s.length;e+=18){let t=t=>[0,1,2].map(n=>s[e+n+t]-s[e+n]),[n,r,i]=t(6),[a,o,u]=t(12);for(let t=e;t<e+18;t+=6){let e=l(t),s=c.get(e)??[0,0,0];s[0]+=r*u-i*o,s[1]+=i*a-n*u,s[2]+=n*o-r*a,c.set(e,s)}}for(let e=0;e<s.length;e+=6){let[t,n,r]=c.get(l(e));s[e+4]=Math.atan2(t,r),s[e+5]=n/Ws(t,n,r)}return n}function qs(){let e=new K,t=Gs(19);for(let n=0;n<22;n++){let r=n*2.4,i=Bs(r),a=Vs(r),o=.55+.87*t(),s=.011+.018*t(),c=.33*t(),l=n%5==0?.056:.12+.48*t(),u=(e,t)=>[i*(c+l*e*e)+a*t,e*o,a*(c+l*e*e)-i*t];if(e.quad(u(-.38,-s),u(-.38,s),u(.67,.66*s),u(.67,-.66*s),G.rush),e.tri(u(.67,-.66*s),u(.67,.66*s),u(1,0),G.rush),n%5==0){let[t,n,r]=u(1,0);e.cone(t,n-.105,r,.024,.016,.15,G.seedHead,5)}}return e}var Js=16;function Ys(e,t,n){let r=[Ks(73,G.erratic),Ks(143,G.erratic),Ks(222,G.shingle),qs()],i=[[95,167,235],[95,167,235],[24,44,66],[40,78,111]],a=[4,4,19,13],o=r.map((e,t)=>{let r=i[t][n],o=Math.ceil(r/Js)+1,s=8*((2*o+1)*a[t])**2;return{model:e,boulder:t<2,radius:r,ring:o,capacity:s,cache:new Map,samples:new Float32Array(s),count:0}}),s=e.plan.lake;function c(n,r,i){let o=[],c=n*Js,l=r*Js,u=c>26e3;if(u&&(i===3||Math.abs(c-ae(l))>350))return o;let d=Math.abs(c-16e3)<4112&&l>=-4112&&l<2048;if(!u&&!d&&(!s||Math.abs(c-s.x)>2064||Math.abs(l-s.z)>2064))return o;let f=(t,n,r)=>u?r===3?oe(t,n).water:oe(t,n).height:d?e.get(t-16e3,n,r):e.lakeAt(t,n,r),p=1,m=0;for(let e=c;e<=c+Js;e+=4)for(let t=l;t<=l+Js;t+=4){let n=f(e,t,3);p=Math.min(p,n),m=Math.max(m,n)}if(p>.98||m<.008)return o;let h=Gs(Math.imul(n,771673)^Math.imul(r,123799)^Math.imul(i,347589)),g=a[i];for(let e=0;e<g;e++)for(let n=0;n<g;n++){let r=c+Js*(e+h())/g,a=l+Js*(n+h())/g,s=f(r,a,3);if(u&&(oe(r,a).ice<4||Math.abs(a+7500)<6)||s<=.008||s>=.98)continue;let d=.5+.21*Bs(r*.087+a*.066)+.19*Bs(r*.13-a*.25)+.1*Vs(a*.6+r*.38),p=i===3;if(p&&(s>.71||f(r,a,2)<.58))continue;let m=p?Math.max(0,.55-d)*2.2:i===2?(.09+.62*d)*(1-.9*s**2):Math.max(0,d-.27)*.68;if(h()>m)continue;let _=p?.53+h()*.62:i===2?.067+.38*h()**2:.56+h()**2*2.43;if(!t(r,a,_+.45))continue;let v=f(r,a,0),y=_*(.5+.49*h()),b=p?_:_*(.35+h()*.5),x=1.4+.4*Bs(r*.05+a*.08)+h()*(i===2?6.28:1.15),S=h();Math.abs(r-ao.x-17.45)<_+1.08&&a>ao.z+14-_&&a<ao.z+21+_||Math.abs(r-ao.x+17.5)<_+1.28&&a>ao.z+13-_&&a<ao.z+22+_||o.push(r,v-b*(p?.04:.11+.45*s),a,x,_,b,y,S)}return o}let l=``;function u(e,t,n){let r=Hs(e/Js),i=Hs(n/Js),a=e>26e3?ne:s&&Math.abs(e-s.x)<2500?s.level:13,u=Hs(Math.abs(t-a)/Js),d=Math.abs(e-16e3)<4352&&n>-4352&&n<2304,f=s&&Math.abs(e-s.x)<2304&&Math.abs(n-s.z)<2304,p=(d||f||e>26e3&&Math.abs(e-ae(n))<640)&&u*Js<=o[0].radius+Js,m=p?r+`:`+i+`:`+u:`outside`;return l!==m&&(l=m,o.forEach((e,t)=>{let{radius:n,ring:a,cache:o,samples:s}=e,l=new Set,d=0;if(p&&u*Js<=n+Js)for(let e=i-a;e<=i+a;e++)for(let u=r-a;u<=r+a;u++){if(Ws(u-r,e-i)*Js>n+Js*1.5)continue;let a=u+16384*e;l.add(a);let f=o.get(a);f||(f=c(u,e,t),o.set(a,f)),s.set(f,d),d+=f.length}for(let e of o.keys())l.has(e)||o.delete(e);e.count=d/8}),!0)}return{layers:o,update:u}}var Xs=[-40,-20,0,20,40],Zs=6.67,Qs=4.79;function $s(e=!1){let t=new K,n=new K,r=new K,i=e?50:1;function a(e,t,n,r,a,o){for(let s=0;s<i;s++){let c=-50+100*s/i,l=-50+100*(s+1)/i;e.quad([t,n,c],[r,a,c],[r,a,l],[t,n,l],o,r-t,l-c,t)}}function o(e,t,n,r,i,o){let s=t-r/2,c=t+r/2;a(e,s,n,s,n+i,o),a(e,s,n+i,c,n+i,o),a(e,c,n+i,c,n,o),a(e,c,n,s,n,o)}a(t,-4.8,j,4.8,j,G.deck),a(t,-9,-1.54,9,-1.54,G.basalt),t.box(0,-29,0,17.6,27.5,6.6,G.basalt),t.box(0,-28,0,19.2,10.1,8.6,G.basalt),t.box(0,-18,0,19.6,.52,8.8,G.limestone),t.box(0,-17.48,0,19.2,.18,8.4,G.bronze);for(let e of[-1,1]){let i=e*8.89;t.cone(i,-27,0,4.16,3.27,10,G.basalt,8),t.cone(i,-17.25,0,3.42,3.42,.57,G.limestone,8),t.cone(i,-16.68,0,3.43,1.71,1.42,G.patina,8),t.box(i,-16,0,1.51,14.72,4.4,G.limestone),t.box(i,-2.26,0,1.94,.71,5.8,G.basalt);for(let t of[-1.89,-1.48,1.48,1.89])n.box(e*9.71,-15.1,t,.21,12.9,.19,G.bronze);let s=(n,r,i,a,o)=>t.cone(e*9.91,n,0,r,i,a,o,6);s(-13.3,.02,.89,4.5,G.quartz),s(-8.8,.89,.02,5.69,G.cleavage);for(let t of[-1,1]){let r=[e*10.08,-8.8,t*1.36];for(let t of[-14.85,-2.57])n.rod([e*10.08,t,0],r,.119,G.brass,6),n.rod([e*10.22,t,0],r,.045,G.filament,4)}n.cone(e*9.94,-8.95,0,.94,.94,.25,G.brass,8),a(t,e*4.8,j,e*4.8,M,G.basalt),a(t,e*4.8,M,e*9,M,G.deck),a(t,e*9,M,e*9,-1.54,G.limestone),o(t,e*8.71,M,.57,.28,G.basalt),o(t,e*8.71,.51,.61,.064,G.patina),o(t,e*8.71,1.46,.21,.13,G.bronze),o(t,e*8.71,1.595,.22,.037,G.brass),o(t,e*9.03,-1.52,.24,.24,G.bronze),o(t,e*9.15,-1.37,.083,.072,G.filament),o(t,e*9.05,-.193,.22,.126,G.patina);for(let n of[.795,4.57])a(t,e*(n-.058),.137,e*(n+.058),.137,G.guide);o(n,e*8.71,.72,.09,.076,G.brass),o(n,e*8.71,1.29,.09,.052,G.brass);let c=e=>-3.53-13.4*(1-Math.abs(e)/50)**2,l=[[5.96,-1.12,G.basalt],[5.96,.85,G.basalt],[8.19,.85,G.limestone],[8.54,.55,G.limestone],[8.54,.22,G.patina],[8.42,.12,G.brass],[8.42,-.28,G.basalt],[8.55,-.37,G.brass],[8.55,-.85,G.limestone],[8.23,-1.12,G.limestone],[5.96,-1.12,G.basalt]];for(let r=-24;r<24;r++){let i=r*50/24,a=(r+1)*50/24,o=(t,n,r)=>[e*t,c(r)+n,r];for(let e=1;e<l.length;e++){let[n,r]=l[e-1],[s,c,u]=l[e];t.quad(o(n,r,i),o(s,c,i),o(s,c,a),o(n,r,a),u)}if(n.rod(o(8.48,-.08,i),o(8.48,-.08,a),.066,G.filament,4),r%2==0&&Math.abs(r)>=2){let r=c(i)+.68;if(t.box(e*7.22,r,i,1.07,-1.5-r,.71,G.patina),n.box(e*7.22,-1.98,i,1.42,.43,1.25,G.bronze),n.box(e*7.22,r,i,1.29,.41,1.17,G.brass),r<-4.4)for(let t of[-1,1])n.rod([e*7.22,-1.57,i+t*1.66],[e*7.22,-3.59,i],.119,G.bronze)}}for(let i=-50;i<50;i+=2){t.box(e*8.71,.57,i,.123,.915,.126,G.bronze),n.box(e*8.71,1.33,i,.21,.12,.22,G.brass);let a=(t,n)=>[e*8.71,t,i+n];for(let e of[-1,1])r.rod(a(1.03+e*.274,1),a(1.03,.14),.032,G.patina,4),r.rod(a(1.03+e*.274,1),a(1.03,1.86),.032,G.patina,4);r.box(e*8.71,.963,i+1,.095,.14,.14,G.brass),i%4==0&&n.box(e*8.71,1.34,i,.238,.081,.092,G.filament)}for(let i of Xs){let a=e*8.11,o=e*Zs;t.cone(a,.21,i,.34,.257,.67,G.basalt,8),t.cone(a,.88,i,.242,.079,4.54,G.bronze,8),t.rod([a,5.29,i],[o,5.29,i],.093,G.brass,6),t.cone(o,4.48,i,.241,.318,.62,G.light,8),t.cone(o,5.1,i,.447,.046,.45,G.patina,8),t.cone(o,4.26,i,.031,.314,.227,G.brass,8),n.cone(a,5.37,i,.196,.005,.59,G.brass,6);for(let e of[.89,1.13,3.98,5.16])n.cone(a,e,i,.268-e*.021,.268-e*.021,.097,G.brass,8);for(let e=0;e<8;e++){let t=e*Math.PI/4,n=Math.cos(t),a=Math.sin(t);r.rod([o+.245*n,4.46,i+.245*a],[o+.33*n,5.12,i+.33*a],.022,G.bronze,4)}let s=t=>[a-e*(1.21-1.21*Math.cos(t)),4.07+1.21*Math.sin(t),i];for(let e=0;e<8;e++)n.rod(s(e*Math.PI/16),s((e+1)*Math.PI/16),.052,G.brass,5);for(let t=-2;t<=2;t++)n.box(e*9.06,-.84,i+4*t,.18,.67,1.13,G.basalt),n.box(e*9.16,-.84,i+4*t,.055,.21,.81,G.filament)}}if(e)for(let e of[t,n,r]){let t=e.vertices;for(let e=0;e<t.length;e+=6){let[n,r]=N(t[e+2]-300);t[e]+=n,t[e+1]+=r}}return{body:t,trim:n,fine:r}}var{sin:ec,cos:tc,atan2:nc}=Math,rc=e=>Math.min(1,Math.max(0,e));function ic(e){let t=rc(e);return t*t*(3-2*t)}function ac(e,t,n,r,i=.28+r){let a=e-t*Math.floor(e/t);return ic(a/r)*(1-ic((a-r-n)/i))}function oc(e,t){return nc(ec(t-e),tc(t-e))}function sc(e,t,n,r,i){let a=Math.imul(t,73244475)^Math.imul(n+1,668265261),o=(Math.imul(a^a>>>16,0x85ebca6b)>>>0)/4294967296,s=e+o*53,c=r.operator?o<.5?-1:1:Math.sign(r.x),l=5.9+3.1*o,u=e=>{let t=ac(s-e,l,r.operator?.49:1.56,.34),n=ac(s-e+l*.53,l,r.operator?.34:.95,.289);return c*(t*(r.operator?.42:.99)-n*(r.operator?.23:.76))},d=u(.088),f=Math.max(-.44,Math.min(.44,i))*(r.operator?.81:.26),p=d+f+.026*ec(s*1.79)+.013*ec(s*4.1),m=ac(s+2.77,l+2.18,.38,.284);return{yaw:p,nod:(r.operator?.234:.159)*m+.028*ec(s*2.01)+.035,blink:ac(s,3.1+o*1.69,.023,.069,.116),breath:ec(s*(1.31+o*.49))*.007+.0018*ec(s*3.11),lean:.016*ec(s*1.36)+d*(r.operator?.035:.086)+f*.096,gaze:.018*(u(0)-d)+.0015*ec(s*2.84),seed:o}}function cc(e,t){let n=new Float32Array(16*(t+7200+73728)),r=e.createBuffer({size:n.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),i=0;function a(e,t,r,a,o,s){let c=i;for(let c=0;c<e.length;c++){let l=s!==void 0&&c===e.length-1,u=s===-1?0:s,d=l&&s?e[u]:e[c],f=o?.[c],{yaw:p,nod:m,blink:h,breath:g,lean:_,gaze:v,seed:y}=sc(t,o?.[c]??r,c,d,a);n.set([d.x,d.y,d.z,l?s?e[c].scale:0:c===u&&s||o&&o[c]==null?0:d.scale,tc(p),ec(p),tc(m),ec(m),h,g,_,v,f==null?y*2%1:jr(f),d.facing??0,f==null?0:40+f%3*14,Number(f==null?y<.5:Pr(f))],i++*16)}return-1-c}function o(){i&&e.queue.writeBuffer(r,0,n,0,i*16),i=0}function s(e){let t=i;return n.set(e,i*16),i+=e.length/16,t}function c(e,t,r,a,o){if((i+18)*16>n.length)throw Error(`Character pose capacity exceeded`);e.evaluate(n,i*16,t,r,a,o),t[r+6]=i,i+=18}function l(e,t,r,a){if((i+18)*16>n.length)throw Error(`Character pose capacity exceeded`);n[(-1-e)*16+14]=-i;let o=t.seatedThrow(r,a,n,i*16);return i+=18,o}function u(e,t){let r=(-1-e+t)*16;return n[r+3]===0?0:1+n[r+15]}return{add:a,upload:o,buffer:r,skeleton:s,animate:c,seatedThrow:l,seatBody:u}}var lc=2048,uc=102,dc=lc*12;function fc(e){let t=e.createBuffer({size:108096,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),n=new Float32Array(27024),r=new Map,i=new Map,a=new Float32Array(n.length);function o(e,t,o){let s=i.get(e);if(s!==void 0)return-1-s/12;let c=i.size;if(c>=lc)return 1;let l=c*12;for(let e=0;e<4;e++)n[l+e]=t[o+e];n[l+8]=t[o+5]<0?-1-t[o+5]:0,n[l+9]=t[o+7]<-2?t[o+7]+3:t[o+7]<0?.088:0,t[o+7]<-32&&(n[l+8]=t[o+5]-4,n[l+9]=t[o+7]),t[o+5]<0&&t[o+7]>1&&t[o+7]<=2&&(n[l+9]=3+(t[o+7]-1.5)*1.5);let u=r.get(e);if(u===void 0)n.copyWithin(l+4,l,l+4),n[l+10]=n[l+8],n[l+11]=n[l+9];else{for(let e=0;e<4;e++)n[l+4+e]=a[u+e];n[l+10]=a[u+8],n[l+11]=a[u+9]}return i.set(e,l),-1-c}let s=new Map,c=new Map;function l(e,t,r,i){let o=c.size;if(o>=uc)return;let l=dc+o*24,u=s.get(e)??l;c.set(e,l),n.set(t.subarray(r,r+4),l),n.set([t[r+6],t[r+5]],l+8),n.set([t[r+4],t[r+7],i,0],l+12);let d=s.has(e)?a:n;n.set(d.subarray(u,u+4),l+4),n.set(d.subarray(u+8,u+10),l+10),n.set(d.subarray(u+12,u+16),l+16),t[r+5]=-(2*(o+1)+t[r+5])}function u(){if(c.size){let r=c.size*24;e.queue.writeBuffer(t,dc*4,n,dc,r),a.set(n.subarray(dc,dc+r),dc)}let o=s;s=c,c=o,c.clear(),i.size&&(e.queue.writeBuffer(t,0,n,0,i.size*12),a.set(n.subarray(0,i.size*12)));let l=r;r=i,i=l,i.clear()}return{buffer:t,record:o,walker:l,upload:u}}var{sin:pc,cos:mc,PI:hc,hypot:gc}=Math,_c=2*hc,vc=41,yc=42,bc=43,xc=44,Sc=45,Cc=46,wc=49,Tc=50,Ec=51,Dc=52,Oc=55;function kc(e,t){return Mc(e,t,!1,!1,!1,-1,-1,!1,!0)}function Ac(e,t){return Mc(e,t,!1,!1,!1,-1,-1,!0)}function jc(e,t){return Mc(e,t,!1,!1,!1,-1,-1,`fire`)}function Mc(e,t,n=!1,r=!1,i=!1,a=-1,o=-1,s=!1,c=!1){if(r||a===0){let e=ii(0,t,!1,r?`Scrooge`:`Krampus`);if(e)return e}else{let r=ii(s===`fire`?15:s?qr:a>0?11:o===0?17:o>0?19+o-1:e,t,n,void 0,c);if(r)return r}let l=s===`fire`,u=s?68:40+e*14,d=new K,f=0,p=t===2,m=t>0,h=t===0?6:p?20:10;function g(e,t){let n=Math.abs(e),i=(e,r,i,a)=>Math.exp(-(((n-e)/i)**2+((t-r)/a)**2)),a=.011*i(.069,1.254,.039,.028),o=-.009*i(.05,1.293,.039,.029)+.012*i(.05,1.291,.024,.014)+.006*i(.05,1.318,.041,.012),s=.017*i(0,1.268,.013,.044)+.021*i(0,1.246,.017,.014)+.011*i(.016,1.24,.009,.008),c=.005*i(0,1.206,.032,.006)+.006*i(0,1.197,.025,.006)-.002*i(.03,1.21,.009,.007);return a+o+(r?s*1.56+.009*i(0,1.236,.019,.012):s)+c+.003*i(0,1.17,.032,.014)}function _(e,t,n=h,r=0){let i=t.map(([t,i,a,o=0,s=0],c)=>Array.from({length:n},(l,u)=>{let d=_c*u/n,f=e===Oc?d-.656*pc(d):d,p=1+r*(.62*pc(7*f+c*.49)+.38*mc(11*f-c*.22)),m=o+i*pc(f)*p;return[m,t,s+a*mc(f)*p+(e===Oc&&mc(f)>0?g(m,t):0)]}));function a(e,t){let r=i[e][t],a=i[e][(t+n-1)%n],o=i[e][(t+1)%n],s=i[Math.max(0,e-1)][t],c=i[Math.min(e+1,i.length-1)][t],l=o[0]-a[0],u=o[2]-a[2],d=c[1]-s[1],f=-u*d,p=u*(c[0]-s[0])-l*(c[2]-s[2]),m=l*d;return{p:r,u:Math.atan2(f,m),v:p/Math.max(1e-12,gc(f,p,m))}}let o=({p:t,u:n,v:r})=>d.vertices.push(...t,e+100*f,n,r),s=i[0].map((e,t)=>a(0,t));for(let e=1;e<i.length;e++){let t=i[e].map((t,n)=>a(e,n));for(let e=0;e<n;e++){let r=(e+1)%n;o(s[e]),o(s[r]),o(t[r]),o(s[e]),o(t[r]),o(t[e])}s=t}}function v(e,t,n,r,i,a,o,s=p?10:6,c=0){let l=Math.ceil(s*.55);_(e,Array.from({length:l+1},(e,s)=>{let u=hc*(s/l-.5),d=Math.max(.002,mc(u));return[n+a*pc(u),i*d,o*d,t+pc(u)*c,r]}),s)}for(let e of[-1,1]){let t=.092*e;if(f=e<0?1:2,_(yc,[[.294,0,0,t],[.303,.037,.041,t],[.323,.054,.067,t],[.35,.072,.076,t],[.41,.068,.079,t],[.58,.086,.09,t],[.71,.086,.091,t]],h,.027),f+=2,_(yc,[[.153,.062,.061,t],[.29,.067,.076,t],[.35,.066,.069,t],[.389,.061,.071,t],[.418,.045,.049,t],[.433,0,0,t]],h,.025),_(bc,[[.055,.069,.095,t,.01],[.13,.066,.078,t],[.19,.074,.079,t],[.24,.078,.087,t]]),m&&(_(vc,[[.224,.078,.088,t],[.23,.086,.092,t],[.251,.086,.091,t],[.257,.074,.081,t]],h,.022),_(Dc,[[.135,.073,.083,t],[.158,.074,.083,t]])),f+=2,_(Dc,[[.002,.002,.002,t,.043],[.002,.071,.143,t,.048],[.031,.073,.144,t,.048]]),_(bc,[[.03,.071,.14,t,.048],[.076,.073,.137,t,.048],[.091,.068,.118,t,.033],[.13,.057,.072,t],[.131,.001,.001,t]]),p)for(let e=0;e<3;e++)v(xc,t,.078+e*.014,.152-.021*e,.041,.004,.005,7);f=e<0?7:8;let n=e*.236;_(u,[[.699,.055,.064,n,.035],[.76,.063,.074,n,.012],[.852,.076,.08,n,-.016],[.903,.071,.081,n,-.022],[1.046,.085,.092,e*.207],[1.096,.067,.068,e*.185],[1.12,.013,.021,e*.175]],h,.029),_(vc,[[.68,.056,.064,n,.041],[.691,.067,.071,n,.04],[.737,.071,.072,n,.022],[.749,.059,.061,n,.016]],h,.022),l?(_(vc,[[.749,.067,.078,n,.016],[.794,.074,.085,n,.009]]),_(xc,[[.761,.073,.083,n,.014],[.782,.075,.085,n,.011]])):s&&(_(xc,[[.754,.066,.076,n,.015],[.774,.069,.079,n,.01]]),m&&(v(yc,e*.216,1.081,0,.082,.025,.083,10,-e*.026),v(xc,e*.219,1.083,0,.083,.012,.086,10,-e*.018))),v(bc,n,.631,.062,.054,.089,.071),m&&v(bc,n*.86,.653,.117,.026,.047,.031)}if(f=0,_(u,[[.494,.002,.002],[.499,.212,.162],[.544,.213,.16],[.648,.183,.144],[.762,.168,.141],[.805,.178,.146],[.924,.198,.151],[1.049,.203,.141],[1.105,.169,.123],[1.142,.09,.088]],h,.023),l){for(let e of[.57,.93]){let t=e<.7?.22:.21,n=e<.7?.167:.158;_(vc,[[e,t,n],[e+.056,t,n]]),_(xc,[[e+.014,t+.002,n+.002],[e+.043,t+.002,n+.002]])}m&&(v(40,.102,.98,.147,.046,.047,.011),v(vc,.102,.98,.159,.01,.034,.004),v(vc,.102,.98,.16,.032,.011,.004))}else s&&(_(xc,[[.549,.219,.167],[.565,.216,.164]]),m&&(_(xc,[[.912,.005,.006,.098,.139],[.949,.043,.012,.098,.139],[.993,.046,.012,.098,.139],[1.005,.018,.009,.098,.139]],10),v(yc,.098,.963,.151,.034,.032,.007),v(xc,.098,.963,.16,.009,.028,.004),v(xc,.098,.963,.161,.025,.008,.004)));if(r){v(vc,0,1.093,.105,.091,.071,.052,18),_(Tc,[[.703,.052,.016,0,.147],[.782,.113,.032,0,.135],[.932,.122,.037,0,.13],[1.086,.085,.036,0,.119]],18);for(let e of[-1,1])_(yc,[[.74,.005,.004,e*.055,.155],[.91,.036,.024,e*.086,.14],[1.002,.046,.021,e*.117,.12],[1.026,.029,.022,e*.1,.135],[1.053,.045,.021,e*.109,.125],[1.126,.023,.018,e*.061,.109]]),v(Ec,e*.054,1.069,.155,.054,.032,.025,14,e*.018),_(u,[[.331,.006,.006,e*.114,-.18],[.46,.086,.032,e*.103,-.148],[.619,.089,.045,e*.084,-.108],[.795,.057,.033,e*.058,-.107]]);v(xc,0,1.066,.178,.021,.019,.009),v(Ec,0,1.066,.184,.014,.014,.008);for(let e=0;e<6;e++)v(xc,0,.777+e*.046,.168,.009,.009,.006);for(let e=0;e<24;e++){let t=e/23;v(xc,.112*t,.865-.05*t-.049*pc(t*hc),.174-.019*t*t,.004,.005,.003,6)}v(xc,.112,.807,.151,.035,.035,.009,20),v(vc,.112,.807,.158,.029,.029,.006,20);for(let e=0;e<12;e++)v(bc,.112+.024*pc(_c*e/12),.807+.024*mc(_c*e/12),.163,.002,.002,.002,6);d.rod([.112,.807,.165],[.102,.824,.165],.0017,42,6),d.rod([.112,.807,.165],[.122,.812,.165],.002,42,6)}else{if(_(vc,[[.487,.206,.162],[.493,.218,.168],[.532,.218,.164],[.544,.207,.161]],h,.018),_(bc,[[.727,.184,.151],[.798,.187,.154]]),m){v(xc,0,.764,.155,.046,.031,.009),v(bc,0,.764,.166,.032,.021,.005);for(let e=0;e<4;e++)v(xc,.012,.839+.063*e,.151,.011,.011,.009,8);for(let e of[-1,1])_(Ec,[[.579,.045,.021,e*.137,.116],[.643,.047,.02,e*.134,.108],[.652,.043,.022,e*.133,.108]],9)}if(_(Tc,[[1.025,.11,.107],[1.073,.17,.158],[1.129,.161,.156],[1.169,.141,.143],[1.17,.056,.058]],h,.028),m){_(Tc,[[.805,.04,.019,-.128,.135],[.827,.053,.026,-.127,.136],[.952,.048,.033,-.091,.151],[1.106,.057,.032,-.068,.14]],10);for(let e of[.83,.855])_(vc,[[e,.053,.027,-.123,.138],[e+.012,.053,.027,-.12,.14]],10)}}f=9;let y=[[1.139,.012,.017,0,.071],[1.15,.047,.052,0,.064],[1.162,.068,.069,0,.054],[1.18,.087,.083,0,.04],[1.198,.1,.094,0,.028],[1.21,.106,.101,0,.02],[1.23,.116,.11,0,.014],[1.25,.124,.116,0,.009],[1.27,.129,.119,0,.007],[1.29,.131,.119,0,.006],[1.31,.132,.12,0,.006],[1.33,.131,.122,0,.006],[1.36,.13,.126,0,.004],[1.39,.126,.125,0,.002],[1.445,.093,.099],[1.464,.002,.004]];if(p)for(let e of[1.17,1.188,1.193,1.201,1.204,1.207,1.214,1.22,1.225,1.234,1.238,1.242,1.246,1.257,1.264,1.276,1.281,1.285,1.295,1.3,1.305,1.317,1.324,1.344]){let t=y.findIndex(t=>t[0]>e),[n,r,i,,a=0]=y[t-1],o=y[t],s=(e-n)/(o[0]-n);y.splice(t,0,[e,r+(o[1]-r)*s,i+(o[2]-i)*s,0,a+((o[4]??0)-a)*s])}_(Oc,y,p?72:m?34:12),v(Cc,0,1.312,-.051,.14,.165,.131,h);for(let t of[-1,1]){if(r)v(Sc,t*.136,1.268,.003,.024,.043,.023,16,t*.006),v(wc,t*.144,1.271,.019,.009,.022,.005,12,t*.003);else{if(_(Sc,[[1.221,.004,.008,t*.13],[1.24,.018,.021,t*.132],[1.263,.026,.033,t*.137],[1.293,.031,.039,t*.148,-.009],[1.319,.032,.033,t*.161,-.024],[1.344,.021,.021,t*.185,-.042],[1.369,.008,.009,t*.207,-.061],[1.38,.001,.002,t*.215,-.067]],p?16:m?10:5),!m)continue;_(wc,[[1.251,.002,.002,t*.141,.022],[1.279,.011,.007,t*.15,.028],[1.298,.015,.006,t*.155,.028],[1.315,.012,.005,t*.169,.011],[1.344,.001,.001,t*.184,-.022]],10)}let n=p?10:4;for(let r=0;r<n;r++){let i=.75+1.86*r/n,a=t*.129*pc(i),o=.137*mc(i)-.009,s=1.288-.02*pc(9*r+t)-.069*r/n-(e===1?.039:0),c=p?.021:.032;_(Cc,[[s,.001,.002,a*.93,o+.013],[s+.027,c*.61,.016,a,o+.004],[s+.058,c,.028,a*1.027,o-.011],[1.378,c*.77,.023,a*.894,o],[1.414,.003,.004,a*.82,o]],p?9:6,.078)}}if(m){let t=e===1?-1:1;for(let n=0;n<(p?7:3);n++){let r=t*(-.077+n*(p?.023:.047)),i=.144-.66*r*r,a=1.331+.008*mc(n*2.19)+.004*e;_(Cc,[[a,.001,.001,r-.024*t,i-.01],[a+.009,.009,.009,r-.017*t,i-.004],[a+.018,.015,.012,r-.009*t,i-.009],[1.374,.021,.013,r,i-.023],[1.409,.008,.008,r+.018*t,i-.039]],8,.064)}}if(n){for(let e=-6;e<=6;e++){let t=e/6,n=t*.12,r=1.108+.098*t*t;v(vc,n,r,.147-.074*t*t,.039,.143-.065*t*t,.056,12,.028*t),v(vc,n*.89,r-.036,.181-.064*t*t,.029,.107-.059*t*t,.033,10,-.025*t)}for(let e of[-1,1]){v(vc,.046*e,1.219,.166,.061,.024,.034,14,-.012*e);let t=t=>[e*(.052+.044*mc(t)),1.282+.036*pc(t),.165-.013*mc(t)];for(let e=0;e<20;e++)d.rod(t(e*hc/10),t((e+1)*hc/10),.003,944,6)}d.rod([-.011,1.285,.18],[.011,1.285,.18],.003,944);let e=d.vertices;for(let t=0;t<e.length;t+=6)e[t+3]===946&&(e[t+3]=941),(e[t+3]===945||e[t+3]===949)&&Math.abs(e[t])>.133&&(e[t]=Math.sign(e[t])*(.133+.43*(Math.abs(e[t])-.133)),e[t+1]=1.286+(e[t+1]-1.286)*.6),e[t+1]<1.15&&(e[t]*=1.18,e[t+2]*=1.18)}if(o>=0){let e=o===0,t=o===3||o===4,n=o>=9,r=e?59:o%2?56:57;if(_(e?vc:r,[[1.348,.161,.158],[1.394,.172,.18],[1.469,.139,.158,0,-.031],[1.513,.071,.093,0,-.056],[1.524,.001,.001,0,-.055]]),_(xc,[[1.351,.165,.172],[1.374,.176,.181],[1.39,.177,.184],[1.398,.165,.177]]),e){for(let e=0;e<13;e++){let t=_c*e/13,n=pc(t)*.152,r=.156*mc(t),i=.15+e%2*.14+.22*(e===0);_(58,[[1.375,.035,.032,n,r],[1.42,.037,.029,n*1.08,r*1.08],[1.394+i,.002,.002,n*1.52,r*1.31]],6),v(xc,n*1.21,1.401,r*1.21,.012,.023,.013)}for(let e of[-1,1]){for(let t=0;t<8;t++)v(vc,e*(.143+.018*mc(t*2)),1.326-.035*t,-.05-.007*t,.044,.075,.055);v(58,e*.175,1.202,.048,.013,.047,.019,6)}}else if(n||t){for(let e of[-1,1])_(58,[[1.23,.02,.028,e*.142,.056],[1.36,.044,.067,e*.153,.026],[1.49,.038,.042,e*.171,-.039],[1.587,.002,.001,e*.193,-.119]],7);n&&_(r,[[1.413,.049,.061,0,.052],[1.56,.046,.085,0,-.034],[1.67,.023,.088,0,-.113],[1.708,.003,.007,0,-.196]],9)}else for(let e=0;e<Math.ceil(o/2);e++)v(58,(e-1)*.028,1.4,.18,.012,.018,.009);f=0;for(let r of[-1,1])if(e||t||n)for(let e=0;e<3;e++)v(e===1?xc:58,r*(.208+e*.011),1.084-.041*e,0,.116,.049,.147,12,.019*r);e&&_(r,[[.18,.314,.318,0,-.031],[.241,.303,.297,0,-.025],[.499,.259,.218,0,0],[.727,.189,.159]],32,.041),t&&_(58,[[.756,.18,.154],[.913,.214,.173],[1.047,.222,.157],[1.102,.17,.134]],12,.06),v(xc,0,1.025,.168,.054,.063,.016),v(58,0,1.025,.186,.036,.048,.018,6);let i=d.vertices;for(let t=3;t<i.length;t+=6){let n=i[t]%100;(n===u||n===Ec||n===Tc)&&(i[t]+=r-n),n===Cc&&(i[t]+=vc-n),e&&n===Oc&&(i[t]+=53-n)}return d}if(a>=0){let e=a===0;if(!i&&(_(bc,[[1.355,.161,.172],[1.414,.181,.187],[1.49,.15,.157,0,-.029],[1.57,.098,.105,0,-.078],[1.6,.012,.014,0,-.113]],h,.045),_(e?xc:u,[[1.355,.17,.177],[1.37,.182,.187],[1.388,.181,.186],[1.398,.168,.171]]),v(xc,0,1.4,.181,.019,.055,.01),!e)){v(u,0,1.579,-.146,.047,.049,.045);for(let e=0;e<a;e++)v(xc,.039*(e-(a-1)/2),1.431,.163,.011,.014,.012)}if(e)for(let e of[-1,1]){let t=[];for(let n=0;n<=32;n++){let r=n/32,i=((1-r)**.76*.079+.002)*(n%2?.94:1.04);t.push([1.412+.462*r,i,i*.93,e*(.114+.209*pc(r*2.86)+r*.031),-.007-.19*pc(r*2.77)+r**3*.108])}_(Dc,t,16,.025);for(let t of[.22,.34]){let n=e*(.114+.209*pc(t*2.86)+t*.031),r=-.007-.19*pc(t*2.77)+t**3*.108,i=1.412+.462*t,a=.087*(1-t)**.76;_(xc,[[i,a,a,n,r],[i+.014,a,a,n+.008*e,r-.004]],16)}v(Dc,e*.057,1.325,.135,.054,.016,.018,12,e*.034),v(vc,e*.035,1.194,.161,.011,.024,.009,9,e*.005);for(let t=0;t<5;t++)v(bc,e*(.019+t*.021),1.122+.015*t,.137-t*.011,.027,.137-t*.014,.05,10,.014*e)}if(f=0,!i){_(Dc,[[.43,.238,.119,0,-.13],[.51,.23,.111,0,-.124],[1.067,.222,.129,0,-.068],[1.119,.14,.084,0,-.034]],h,.051);for(let t=0;t<20;t++){let n=t*hc/10;v(e?bc:Ec,.193*mc(n),1.074+.014*mc(n*7),.145*pc(n),.058,.077,.059,8)}for(let e=-5;e<=5;e++){let t=e/5;v(xc,.162*t,.86+.176*t*t,.165-.048*t*t,.019,.023,.012,8)}let t=e?.064:.037;_(xc,[[.747,t,t,0,.198],[.759,t,t,0,.198],[.778,.69*t,.69*t,0,.198],[.827,.64*t,.64*t,0,.198],[.863,.12*t,.12*t,0,.198]],12),v(Dc,0,.739,.198,.014,.016,.014)}return d}if(r){let e=d.vertices;for(let t=0;t<e.length;t+=6){let n=e[t+3];n===946&&(e[t+3]=941),n===955&&(e[t+3]=947)}for(let e of[-1,1]){for(let t=0;t<4;t++){let n=e*(.109+.007*t);_(vc,[[1.192+.006*t,.002,.002,n*.91,.093-.014*t],[1.221,.013,.018,n,.082-.014*t],[1.276,.011,.021,n,.078-.014*t],[1.348,.019,.024,n,.055-.014*t]],9,.1)}v(vc,e*.054,1.323,.146,.041,.008,.01,14,e*.02)}if(i)return d;_(yc,[[1.347,.148,.153],[1.368,.217,.211],[1.386,.221,.215],[1.392,.146,.15],[1.55,.153,.16,0,-.02],[1.677,.178,.182,0,-.04],[1.69,.171,.176,0,-.04],[1.694,.001,.001,0,-.04]],40),_(Ec,[[1.395,.151,.156],[1.463,.154,.16,0,-.008]]),_(xc,[[1.458,.155,.161,0,-.008],[1.467,.156,.162,0,-.009]]),_(xc,[[1.379,.221,.215],[1.383,.222,.216]],40);for(let e of[-1,1]){v(xc,e*.065,1.445,.147,.056,.052,.028,18),v(bc,e*.065,1.445,.155,.048,.043,.032,18),v(vc,e*.055,1.457,.187,.014,.006,.003,8);let t=t=>[e*(.057+.039*mc(t)),1.284+.039*pc(t),.174-.015*mc(t)];for(let e=0;e<32;e++)d.rod(t(e*_c/32),t((e+1)*_c/32),.0026,944,6);d.rod(t(0),[e*.142,1.301,.016],.0024,944,6);for(let t=0;t<9;t++){let n=t*.3;v(xc,e*(.065+.05*mc(n)),1.445+.047*pc(n),.164,.003,.003,.004,6)}}return d.rod([-.02,1.293,.189],[.02,1.293,.189],.0028,944,8),d}if(l){let e=m?24:10;return _(40,[[1.346,.176,.19],[1.375,.183,.191],[1.463,.166,.174],[1.518,.12,.13],[1.55,.047,.054],[1.553,.002,.002]],e),v(40,0,1.353,-.034,.207,.019,.254,e),_(vc,[[1.38,.185,.193],[1.403,.181,.19]],e),v(40,0,1.468,0,.023,.104,.167,e),m&&(v(xc,0,1.415,.189,.055,.062,.012,16),v(40,0,1.415,.2,.044,.052,.008,16),v(vc,0,1.415,.21,.008,.034,.004),v(vc,0,1.415,.211,.028,.009,.004)),d}if(s){let e=m?24:10;if(_(u,[[1.357,.151,.161],[1.417,.157,.17],[1.465,.19,.198,0,.01],[1.493,.198,.21,0,.012],[1.516,.181,.185,0,.009],[1.531,.09,.097],[1.534,.002,.002]],e),_(yc,[[1.35,.159,.166],[1.425,.164,.18]],e),_(xc,[[1.418,.166,.182],[1.432,.17,.184]],e),_(xc,[[1.358,.162,.17],[1.37,.163,.174]],e),v(bc,0,1.352,.136,.153,.012,.113,e),m){v(xc,0,1.386,.18,.041,.045,.012,14),v(u,0,1.386,.19,.034,.037,.008,14),v(vc,0,1.386,.199,.009,.032,.004),v(vc,0,1.386,.2,.029,.009,.004);for(let e of[-1,1])v(xc,e*.149,1.39,.07,.014,.014,.013)}return d}let b=e===1?-.135:.118;if(_(u,[[1.368,.154,.165],[1.439,.15,.157],[1.509,.122,.135,b*.21,-.025],[1.557,.089,.099,b*.52,-.041],[1.6,.049,.052,b*.89,-.067],[1.604,.003,.003,b,-.078]],h,.03),_(vc,[[1.35,.147,.153],[1.362,.162,.174],[1.415,.165,.176],[1.428,.152,.162]],h,.028),v(vc,b,1.604,-.078,.056,.059,.061),p){for(let e=0;e<32;e++){let t=_c*e/32;v(vc,.156*pc(t),1.386,.166*mc(t),.014,.034,.014,6,.006)}let e=-.077;v(xc,e,1.388,.167,.027,.027,.011,18),v(Ec,e,1.388,.17500000000000002,.022,.022,.006,16);for(let t=0;t<6;t++){let n=_c*t/6;v(xc,e+.012*pc(n),1.388+.012*mc(n),.18000000000000002,.0038,.0039,.002,6)}v(xc,e,1.388,.182,.006,.006,.003,8)}return d}function Nc(e){let t=Lr.get(e.vertices);if(!t||$r.get(e)?.hero!==!1)return e;let n=Lr.get(kc(t.vertices[5],1).vertices);if(!n)return e;let r=new K,i=new Float32Array(t.vertices.length+n.vertices.length);i.set(t.vertices),i.set(n.vertices,t.vertices.length);for(let e=5;e<i.length;e+=6)i[e]+=e<t.vertices.length?32:64;let a=new Uint32Array(t.indices.length+n.indices.length);a.set(t.indices);let o=t.vertices.length/6;for(let e=0;e<n.indices.length;e++)a[t.indices.length+e]=n.indices[e]+o;return Lr.set(r.vertices,{vertices:i,indices:a}),r}var{sin:Pc,cos:Fc,PI:Ic}=Math,Lc=2*Ic,Rc=class extends K{seats=[];occupants=[];addOccupant(e,t,n){let r=Lr.get(e.vertices);if(!r)return Bc(this,e,t,n);this.occupants.push({at:this.vertices.length/6,tag:-10001-t*2-Number(n),mesh:r})}finish(){if(!this.occupants.length)return this;let e=Vr(this.vertices),t=new Float32Array(this.occupants.reduce((e,t)=>e+t.mesh.vertices.length,e.vertices.length)),n=new Uint32Array(this.occupants.reduce((e,t)=>e+t.mesh.indices.length,e.indices.length)),r=(t.length-e.vertices.length)/6,i=0,a=0,o=0;function s(t){for(;o<t;)n[a++]=r+e.indices[o++]}for(let{at:e,tag:r,mesh:o}of this.occupants){s(e),t.set(o.vertices,i);for(let e=0;e<o.vertices.length;e+=6)t[i+e+3]=r;let c=i/6;for(let e of o.indices)n[a++]=c+e;i+=o.vertices.length}return s(e.indices.length),t.set(e.vertices,i),this.occupants.length=0,this.vertices.push(0,2,0,-10001,0,0),Lr.set(this.vertices,{vertices:t,indices:n}),this}};function zc(e,t,n,r,i,a,o){let s=e.seats.length;e.seats.push({x:n,y:r,z:i,scale:a,operator:o}),e.addOccupant(Nc(t),s,o),o&&Hc(e,n,r,i,a)}function Bc(e,t,n,r){let i=t.vertices;for(let t=0;t<i.length;t+=6){let a=i[t+3],o=Math.floor(a/100),s=i[t+4],c=i[t+5],l=Math.sqrt(Math.max(0,1-c*c)),u=l*Pc(s),d=c,f=l*Fc(s),p=i[t+1],m=i[t+2];function h(e,t){let n=Fc(t),r=Pc(t),i=p-e;p=e+i*n+m*r,m=m*n-i*r;let a=d;d=a*n+f*r,f=f*n-a*r}(o===1||o===2)&&h(.679,1.43),o>=3&&o<=6&&(p+=.32*(1-Fc(1.43)),m+=.32*Pc(1.43)),(o===7||o===8)&&h(1.047,r?1.21:.58),e.vertices.push(i[t],p,m,2e3+n*1e3+a,Math.atan2(u,f),d)}}function Vc(e,t,n){e=Nc(e);let r=new K,i=Lr.get(e.vertices);if(i){let e=i.vertices.slice();for(let r=3;r<e.length;r+=6)e[r]=-10001-t*2-Number(n);r.vertices.push(0,2,0,-10001,0,0),Lr.set(r.vertices,{vertices:e,indices:i.indices})}else Bc(r,e,t,n);return r}function Hc(e,t,n,r,i){for(let a of[-1,1]){let o=t+a*.236*i;e.rod([o,n+.455*i,r+.39*i],[o,n+.33*i,r+.62*i],.034*i,G.graphite,8),e.rod([o,n+.391*i,r+.45*i],[o,n+.507*i,r+.402*i],.041*i,G.leather,8),e.rod([o,n+.32*i,r+.62*i],[o,n+.05*i,r+.62*i],.05*i,G.bronze,8),e.rod([o,n+.405*i,r+.446*i],[o,n+.42*i,r+.44*i],.044*i,G.brass,8)}}function Uc(e,t,n,r,i){let a=(e,a,o=0)=>[t+i*e,n+i*(a*.8+o),r+i*(a*.6-o)];e.quad(a(-.51,-.24),a(.51,-.24),a(.51,.24),a(-.51,.24),G.graphite);for(let t=-1;t<=1;t++){let n=(e,n)=>a(t*.32+n*Pc(e*Lc/20),n*Fc(e*Lc/20),.005);for(let t=-7;t<7;t++)e.rod(n(t,.129),n(t+1,.129),i*.007,G.brass,4),e.rod(n(t,.095),n(t,.115),i*.004,t>3?G.filament:G.flux,4);e.rod(n(0,0),n(3*t-.45,.087),.006*i,G.filament,5)}}function Wc(){let e=new Rc;zc(e,Mc(1,2),0,1.28,.398,.915,!0);for(let t of[-.54,-1.43])for(let n of[-1,1])zc(e,Mc(2,2),n*.372,1.245,t,.88,!1);return Uc(e,0,1.61,1.05,.68),e.finish()}function Gc(e=Mc(1,2),t){let n=new Rc;e&&zc(n,e,0,1.32,-.078,1.24,!0),t&&zc(n,t,0,1.32,-1.29,.96,!1),Uc(n,0,1.75,.949,.87),n.box(0,1.37,.96,.98,.279,.29,G.graphite);for(let e of[-1,1]){n.rod([e*.354,1.32,-.309],[e*.354,2.04,-.48],.095,G.leather,10),n.rod([e*.269,1.895,-.451],[e*.269,2.15,-.448],.031,G.brass),n.box(e*.57,1.31,-.069,.128,.236,.69,G.graphite);for(let t=0;t<7;t++)n.box(e*.57,1.547,.18-t*.082,.061,.014,.039,t%3?G.brass:G.flux)}return n.box(0,2.042,-.454,.66,.215,.141,G.leather),Jc(n,Ke),n.finish()}function Kc(e=Mc(0,2),t,n){let r=new Rc;return e&&zc(r,e,.265,1.126,.435,.785,!0),t&&zc(r,t,-.285,1.126,.435,.785,!1),n&&(zc(r,n,-.285,1.126,-.74,.785,!1),r.box(0,1.04,-1.01,1.37,.54,.115,G.leather),r.box(0,1.08,-.68,1.37,.12,.56,G.leather)),r.box(.265,1.03,.235,.51,.51,.13,G.leather),Uc(r,.265,1.402,.956,.52),Jc(r,Je),r.finish()}function qc(){let e=new Rc,t=[0,6,3,10,4,8,1,9].map(e=>Mc(e,1));zc(e,Mc(2,2),0,1.956,4.271,1.056,!0),Uc(e,0,2.251,4.99,.97),e.box(0,1.76,4.003,.624,.68,.149,G.leather);for(let{side:t,z:n}of Uo)e.box(t*.91,2.032,n-.234,.55,.401,.096,G.leather),e.rod([t*.65,2.43,n-.234],[t*1.14,2.43,n-.234],.024,G.brass);for(let{side:n,z:r,row:i}of Wo)zc(e,t[(i+8+(n>0?3:0))%t.length],n*.9,2.06,r,.84+.079*Fc(i*8+n),!1);return zc(e,Mc(0,2,!0),0,2.06,0,1.12,!1),Jc(e,Re),e.finish()}function Jc(e,[t,n]){let r=t===Ke[0],i=t===Re[0],a=t.findIndex(e=>e[4]===G.gold),o=(t[a][0]+t[a-1][0])/2,s=t.findIndex(e=>e[4]===G.tint)-1,c=t.findIndex((e,t)=>t>s+1&&e[4]!==G.tint)-1,l=t[s][0],u=t[c][0],d=2/n;function f(e){let n=t.findIndex(t=>t[0]>=e),r=t[n-1],i=t[n],a=(e-r[0])/(i[0]-r[0]);return i.map((e,t)=>r[t]+(e-r[t])*a)}for(let a of[-1,1]){function p(e,t,n=.012){let[,r,i,o]=f(e),s=Math.abs((t*2-i-o)/(o-i)),c=r*Math.max(0,1-s**d)**(1/d);return[a*(c+n),e,t]}function m(t,n,r){for(let i=1;i<t.length;i++)e.rod(t[i-1],t[i],n,r,6)}for(let[e,t,r]of[[l-.009,G.bronze,.026],[u-.012,G.brass,.022],[o-.063,G.brass,.008],[o+.062,G.brass,.008]]){let[,i,o,s]=f(e),c=[];for(let t=0;t<=48;t++){let l=Ic*t/48,u=Fc(l);c.push([a*(i+r*.42)*Pc(l)**n,e,(o+s)/2+(s-o+r)*.5*Math.sign(u)*Math.abs(u)**n])}m(c,r,t)}for(let e of[-1,1]){let n=[];for(let r=s;r<=c;r++){let[i,,a,o]=t[r];n.push(p(i,(a+o)*.5+e*(o-a)*.37))}m(n,.038,G.graphite),m(n.map(([e,t,n])=>[e+a*.034,t,n]),.011,G.brass)}let h=i?[-2.91,2.91]:[r?.37:.27];for(let t of h){let n=i?.84:r?.78:.59,a=i?.68:r?.72:.562,o=[];for(let e of[-1,1]){let r=[];for(let i=0;i<=9;i++){let o=i/9,s=a+(l-a)*o;r.push(p(s,t+e*n*(.82+.18*o),.004))}e===1&&r.reverse(),o.push(...r)}m(o.slice(0,10),.009,G.graphite),m(o.slice(10),.009,G.graphite),m([o[0],p(a,t),o.at(-1)],.011,G.graphite);let s=l-.155,c=t-n*.68;m([p(s,c-.12),p(s,c-.091,.052),p(s,c+.093,.052),p(s,c+.12)],.018,G.brass);for(let r of[-1,1])for(let i of[.13,.81]){let o=p(a+(l-a)*i,t+r*n*(.77+.18*i),.013);e.ornament(...o,.013,G.brass,5)}}let g=r?.63:i?0:.48,_=i?.213:r?.184:.144,[v]=p(o,g,.037),y=(e,t,n=.019)=>[v+a*n,o+t*_,g+e*_];e.rod(y(0,0,-.049),y(0,0,0),_,G.brass,24),e.rod(y(0,0,0),y(0,0,.012),_*.87,G.bottle,24);for(let[t,n,r]of[[1,0,G.brass],[.87,.012,G.bottle]]){let i=e=>y(t*Pc(e*Lc/24),t*Fc(e*Lc/24),n);for(let t=0;t<24;t++)e.tri(y(0,0,n),i(t),i(t+1),r)}for(let t=0;t<6;t++){let n=t*Ic/3,r=(e,t=0)=>y(Pc(n)*e+Fc(n)*t,Fc(n)*e-Pc(n)*t);e.rod(r(0),r(.756),_*.048,G.brass,5);for(let t of[-1,1])e.rod(r(.41),r(.609,t*.192),_*.036,G.brass,5)}let b=r?-1.31:i?-4.47:-1.19;for(let t=0;t<6;t++){let n=b+.079*t;e.rod(p(o-.171,n),p(o-.084,n-.041),.018,G.graphite)}}}function Yc(e){let t=new K,n=183,r=()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/4294967296,{sin:i,cos:a}=Math;for(let n=0;n<13;n++){let o=n*2.39996,s=.14+.49*r(),c=.35+.43*r()-.19*s,l=(e,t=0)=>[a(o)*s*e-i(o)*t,c*(e+.31*e*(1-e)),i(o)*s*e+a(o)*t],u=l(.51);t.rod(l(-.42),u,.012,64,4),t.rod(u,l(1),.0068,64,4);for(let n of[-1,1]){let o=.42+.29*r(),s=n*(.06+.14*r()),c=l(o+.33,s);if(t.rod(l(o),c,.005,64,3),e&&r()>.51)for(let e=0;e<4;e++){let n=e*2.4;t.ornament(c[0]+.021*a(n),c[1]-.01*e,c[2]+.021*i(n),.016,G.bauble,5)}}}return t}var Xc=24,Zc=12,Qc=576;function $c(e){let t=new Float32Array(110292),n=e.createBuffer({size:t.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),r=Array.from({length:Qc},()=>[]);function i(e,n){for(let e of r)e.length=0;t[0]=(Math.floor(e/Zc)-Xc/2)*Zc,t[1]=(Math.floor(n/Zc)-Xc/2)*Zc,t[2]=Zc,t[3]=Xc}function a(e,n,i){let a=i*3.82,o=e-t[0],s=n-t[1];for(let t=Math.max(0,Math.floor((s-a)/Zc));t<=Math.min(23,Math.floor((s+a)/Zc));t++)for(let s=Math.max(0,Math.floor((o-a)/Zc));s<=Math.min(23,Math.floor((o+a)/Zc));s++)r[t*Xc+s].push(e,n,1/a,i)}let o=Array.from({length:Qc},()=>[]);function s(e,n,r){for(let e of o)e.length=0;for(let{boulder:i,samples:a,count:s}of e)if(i)for(let e=0;e<s*8;e+=8){let i=a[e],s=a[e+2];if(Math.abs(n-i)>76||Math.abs(r-s)>76)continue;let c=a[e+4]*1.59,l=i-t[0],u=s-t[1];for(let t=Math.max(0,Math.floor((u-c)/Zc));t<=Math.min(23,Math.floor((u+c)/Zc));t++)for(let n=Math.max(0,Math.floor((l-c)/Zc));n<=Math.min(23,Math.floor((l+c)/Zc));n++)o[t*Xc+n].push(i,s,1/c,a[e+3])}}function c(){let i=2308;for(let e=0;e<Qc;e++){let n=r[e];t[4+4*e]=i/4,t[5+4*e]=n.length/4,t.set(n,i),i+=n.length,t[6+4*e]=i/4,t[7+4*e]=o[e].length/4,t.set(o[e],i),i+=o[e].length}e.queue.writeBuffer(n,0,t,0,i)}return{buffer:n,begin:i,add:a,rocks:s,upload:c}}var{sin:el,cos:tl,PI:nl}=Math,rl=nl*2,il=(e,t,n)=>({body:new K,trim:new K,street:new K,landing:e,doors:t,quality:n,ceiling:18.4});function al(e,t=0,n=0){return(r,i,a)=>[t+r*tl(e)+a*el(e),i,n+a*tl(e)-r*el(e)]}function ol(e,t,n,r,i,a,o,s=24){e.cone(t,n,r,i,i,a,o,s)}function sl(e,t,n,r,i,a,o,s=32){let c=e=>al(e*rl/s,t,r)(0,n,i);for(let t=0;t<s;t++)e.rod(c(t),c(t+1),a,o,5)}function cl(e,t,n,r,i){let a=[[0,1],[.11,1],[.22,.82],[.49,.64],[1.38,.51],[1.59,.37],[1.67,.13]];for(let o=1;o<a.length;o++){let[s,c]=a[o-1],[l,u]=a[o];e.cone(t,n+s*i,r,c*i,u*i,(l-s)*i,G.brass,16,!1)}e.cone(t,n+.04*i,r,.924*i,.48*i,1.25*i,G.bronze,16,!1),e.rod([t,n-.19*i,r],[t,n+2*i,r],.072*i,G.iron),e.ornament(t,n-.19*i,r,.185*i,G.bauble),e.box(t,n+1.78*i,r,2.46*i,.23*i,.27*i,G.cedar)}function ll(e,t,n,r,i){let a=al(t),o=(e,t,o)=>a(el(e*rl/60)*t*i,n+tl(e*rl/60)*t*i,r+o);e.body.quad(a(-i,n-i,r),a(i,n-i,r),a(i,n+i,r),a(-i,n+i,r),G.clock);for(let t=0;t<60;t++){e.trim.rod(o(t,.978,.04),o(t+1,.978,.04),i*.041,G.brass,6),e.trim.rod(o(t,.898,.05),o(t+1,.898,.05),i*.009,G.bronze,4);let n=t%5==0;e.street.rod(o(t,n?.726:.852,.063),o(t,.89,.063),i*(n?.027:.009),G.brass,5)}}function ul(e,t,n,r,i,a,o,s,c=!1){let l=e.street,u=Math.acos(.105/.405),d=[4,5,6][e.quality];for(let f=0;f<o;f++)for(let p=0;p<s;p++){let s=(f+.5-o/2)*i,m=r+p*a;if(m+a<0||m>[14,31,1/0][e.quality]||c&&Math.abs(s)<7&&m<11.8)continue;let h=(e,r,o)=>t(s+e*i,m+r*a,n+o);for(let e of[-1,1]){let t=(t,n,r)=>{if(t<0)return h(e*(.3+n),.145,r);let i=u*t/d,a=.405+n,o=a*tl(i)-.105-n*tl(u)*t/d;return h(e*o,.562+a*el(i),r)};for(let e=-1;e<d;e++){let n=(n,r,i,a,o)=>l.quad(t(e,n,i),t(e+1,n,i),t(e+1,r,a),t(e,r,a),o);n(.001,.015,.009,.18,G.basalt),n(.015,.029,.18,.207,G.brass),n(.029,.061,.207,.164,G.limestone),n(.061,.067,.164,-.014,G.basalt)}}let g=(e,t,n)=>h(e*.38,.145+t,n);l.quad(g(-1,0,0),g(1,0,0),g(1,-.006,.315),g(-1,-.006,.315),G.snow),l.quad(g(-1,-.006,.315),g(1,-.006,.315),g(1,-.047,.315),g(-1,-.047,.315),G.limestone),l.quad(g(-1,-.047,.315),g(1,-.047,.315),g(1,-.047,0),g(-1,-.047,0),G.basalt);for(let e of[-1,1])l.quad(g(e,0,0),g(e,-.006,.315),g(e,-.047,.315),g(e,-.047,0),G.basalt)}}function dl(e,t,n,r,i,a,o,s,c=G.lancet){let{body:l,trim:u}=e,d=s*o,f=(e,r)=>al((e-.5)*rl/a,t,n)(0,r,i);for(let p=0;p<a;p++)l.quad(f(p,r),f(p+1,r),f(p+1,r+d),f(p,r+d),c,1,o,c===G.lancet?p+16*(4+Math.sign(t)+2*Math.sign(n)):0),c===G.lancet&&ul(e,al(p*rl/a,t,n),i*tl(nl/a),r,2*i*el(nl/a),s,1,o),u.rod(f(p,r),f(p,r+d),.143,G.bronze,5),p%2==0&&u.rod(f(p,r+d-.94),f(p,r+d),.31,G.brass);return ol(l,t,r+d-.39,n,i+.54,.51,G.bronze,a*2),ol(u,t,r+d-.23,n,i+.59,.068,G.filament,a*2),r+d}function fl(e,t,n,r,i,a,o){let s=[[1.05,0],[.887,.091],[.604,.278],[.391,.49],[.33,.626],[.254,.68],[.061,.963]];for(let c=1;c<s.length;c++){let[l,u]=s[c-1],[d,f]=s[c];e.body.cone(t,n+u*a,r,l*i,d*i,(f-u)*a,o,16,!1);for(let o=0;o<16;o++){let s=al(o*rl/16,t,r);e.trim.rod(s(0,n+u*a,l*i),s(0,n+f*a,d*i),i*.012,G.bronze,4)}}ol(e.body,t,n+.62*a,r,i*.375,.024*a,G.brass,16),ol(e.trim,t,n+.618*a,r,i*.38,.057,G.filament,16),e.body.cone(t,n+.963*a,r,.095*i,.018*i,.135*a,G.brass,10),e.body.ornament(t,n+.994*a,r,i*.098,G.bulb)}function pl(e,t,n){let{body:r,trim:i,street:a}=e,o=al(t),s=(e,t,n,i,a)=>r.quad(o(-e,t,i),o(e,t,i),o(e,t+n,i),o(-e,t+n,i),a);s(5.52,5.74,6.06,n,G.basalt),s(4.68,5.78,5.37,n+.085,G.lancet);for(let e of[-1,1]){let t=(t,r,i,s,c,l)=>a.rod(o(t*e,r,n+s),o(t*e,r+i,n+s),c,l,8);i.rod(o(4.96*e,1.1,n+1.58),o(4.96*e,9.65,n+1.58),.47,G.bronze,8),t(4.96,1.12,1.28,1.58,.74,G.basalt),t(4.96,2.29,.22,1.58,.79,G.brass),t(4.96,3.51,1.62,2.17,.185,G.filament),t(4.96,8.68,.82,1.58,.655,G.brass),t(2.57,1.23,4.57,.31,.145,G.brass),i.rod(o(4.96*e,9.24,n+1.62),o(0,13.2,n+1.62),.26,G.bronze),i.rod(o(4.96*e,9.48,n+1.82),o(0,13.41,n+1.82),.066,G.filament)}let c=e=>o(4.89*tl(e*nl/20),6.47+4.56*el(e*nl/20),n+1.56);for(let e=0;e<20;e++)i.rod(c(e),c(e+1),.22,G.brass),e%2||a.rod(o(0,6.47,n+1.53),c(e),.078,G.bronze,5);i.rod(o(-5,6.47,n+1.56),o(5,6.47,n+1.56),.13,G.bronze),r.quad(o(-5.44,5.77,n-.25),o(5.44,5.77,n-.25),o(5.44,5.77,n+2.54),o(-5.44,5.77,n+2.54),G.patina),i.rod(o(-5.45,5.76,n+2.54),o(5.45,5.76,n+2.54),.14,G.brass),i.rod(o(-5.45,5.62,n+2.52),o(5.45,5.62,n+2.52),.062,G.filament)}function ml(e=2){let t=il(7.4,1,e),{body:n,trim:r,street:i}=t;n.box(0,-9,0,12.91,10.2,12.91,G.basalt),n.box(0,-6,6.94,10.9,7.2,.96,G.basalt),n.box(0,18.4,0,13.64,.83,13.64,G.bronze),n.box(0,19.23,0,11.77,11.14,11.77,G.limestone),n.box(0,30.37,0,13.6,.63,13.6,G.bronze);for(let e=0;e<4;e++){let n=e*nl/2,i=al(n);ul(t,i,6,6.93,4,5.735,3,2);for(let e of[-5.94,5.94])r.rod(i(e,.6,5.94),i(e,18.65,5.94),.37,G.basalt,6),r.rod(i(e,19,5.94),i(e,30.44,5.94),.183,G.bronze,5);r.rod(i(-6.23,18.23,6.12),i(6.23,18.23,6.12),.064,G.filament),ll(t,n,24.76,5.934,4.88)}pl(t,0,6.13);for(let e=0;e<8;e++){let t=al(e*nl/4);n.rod(t(0,30.94,5.4),t(0,38.34,5.4),.34,G.bronze,6),i.rod(t(0,31.26,5.71),t(0,37.97,5.71),.051,G.brass)}return cl(r,0,33.1,0,2.37),ol(n,0,38.23,0,6.97,.51,G.brass,16),fl(t,0,38.74,0,7.24,18.9,G.patina),t}function hl(e,t,n){let{body:r,trim:i}=e;e.ceiling=t,r.box(0,-17,0,57.4,18.2,57.4,G.basalt);for(let r=0;r<4;r++){let a=r*nl/2,o=al(a);if(n===G.lancet){let n=Math.round(t/5.7);ul(e,o,26,6.9,52/9,(t-6.9)/(n-1),9,n-1,!0)}for(let e=-4;e<=4;e++){let n=(e+.5)*52/9;i.rod(o(n,1.18,26.1),o(n,t,26.1),.31,G.basalt,6),i.rod(o(n,2,26.38),o(n,t,26.38),.071,G.brass,4)}pl(e,a,26.19)}r.box(0,t,0,54,.62,54,G.bronze),i.box(0,t+.14,0,54.18,.118,54.18,G.filament),r.box(0,t+.62,0,53.7,.14,53.7,G.basalt)}function gl(e,t){let n=t?32:21;hl(e,n,G.lancet);for(let n of[-23,23])for(let r of[-23,23]){let i=t?54:35,a=(e,t)=>al((e-.5)*rl/12,n,r)(0,t,10.23);for(let t=0;t<12;t++){e.body.quad(a(t,-15),a(t+1,-15),a(t+1,6),a(t,6),G.coursedStone,3,32,t*3);let[n,,r]=a(t,0);e.street.cone(n,1.17,r,.416,.309,4.64,G.basalt,8);for(let t of[1.28,5.43])e.street.cone(n,t,r,.461,.443,.233,G.bronze,8);e.street.cone(n,1.49,r,.426,.425,.066,G.brass,8)}ol(e.body,n,-15,r,10.63,16.21,G.basalt,24),ol(e.trim,n,1.12,r,10.727,.202,G.bronze,24),ol(e.body,n,5.68,r,10.44,.347,G.basalt,24),ol(e.trim,n,5.946,r,10.47,.088,G.brass,24),ol(e.trim,n,6.034,r,10.45,.092,G.snow,24),dl(e,n,r,6,9.9,12,t?8:5,(i-6)/(t?8:5));for(let t=0;t<12;t++){let a=al(rl*t/12,n,r);e.trim.rod(a(-.13,i-3,9.9),a(.23,i+.99,10.84),.53,G.basalt,5)}ol(e.body,n,i,r,10.94,1.7,G.basalt);for(let t=0;t<8;t++){let[a,,o]=al(t*nl/4,n,r)(0,0,9.95);e.body.cone(a,i+1.65,o,1.12,.75,3.25,G.basalt,6),e.trim.cone(a,i+4.9,o,.82,.07,2.86,G.brass,6)}fl(e,n,i+1.7,r,9.69,t?33:19,G.patina)}let r=dl(e,0,0,n+.71,20.7,16,t?7:4,6.07);ol(e.body,0,r,0,21.32,2.12,G.basalt),dl(e,0,0,r+2,16.29,12,2,5.48,G.ribbon);for(let t=0;t<8;t++){let[n,,i]=al(t*nl/4)(0,0,18.5);e.body.cone(n,r+1.84,i,2.34,1.72,15.4,G.limestone,8),fl(e,n,r+17.24,i,2.18,9.74,G.patina)}fl(e,0,r+12.96,0,18.9,t?49:34,G.patina)}function _l(e,t){hl(e,15.32,G.arcade);let{body:n,trim:r}=e,i=t?77:47;for(let i of[-22,22])for(let a of[-22,22]){let o=dl(e,i,a,-7,8.48,12,t?7:5,5.74);for(let e=0;e<8;e++){let t=al(e*nl/4,i,a);n.rod(t(0,o,7.39),t(0,o+12,7.39),.365,G.bronze,6)}cl(r,i,o+3,a,4.31),ol(n,i,o+12,a,8.39,.81,G.brass),fl(e,i,o+12.81,a,9.15,t?28:20,G.redCopper)}let a=t?10:5;dl(e,0,0,16,17.89,16,a,(i-16)/a),n.box(0,i,0,31.51,26,31.51,G.bronze);for(let t=0;t<4;t++){let n=al(t*nl/2);ll(e,t*nl/2,i+13,15.81,12.81);for(let e=0;e<11;e++){let t=(e-5)*2.64,a=i+4-Math.abs(e-5)*3.3;r.rod(n(t,18.33,19.04),n(t,a,19.04),1.02,G.brass,12),r.rod(n(t,a-.52,19.04),n(t,a,19.04),1.135,G.bronze,12),r.rod(n(t,a,19.04),n(t,a+.12,19.04),1.049,G.filament,12)}}for(let e=0;e<12;e++){let t=al(e*nl/6);n.rod(t(0,i+26,14),t(0,i+48,14),.71,G.bronze,7),r.rod(t(0,i+26,14.77),t(0,i+47,14.77),.091,G.filament)}cl(n,0,i+32,0,7.9),ol(n,0,i+48,0,16.23,.86,G.brass),fl(e,0,i+48.86,0,17.03,t?43:29,G.redCopper)}function vl(e,t){hl(e,19,G.mill);let{body:n,trim:r}=e,i=dl(e,0,0,19.7,16,16,t?12:8,6,G.ribbon);for(let a=0;a<6;a++){let o=al((a+.75)*rl/6),[s,,c]=o(0,0,26),l=dl(e,s,c,-6,5.91,10,(t?10:7)+a%3,5.4,G.fired);n.cone(s,l,c,5.8,3.7,22,G.redCopper,16);for(let e=0;e<4;e++){let t=6-.57*e;ol(n,s,l+6*e,c,t,.79,G.bronze,16),sl(r,s,l+6*e+.81,c,t,.092,G.brass,16)}ol(n,s,l+22,c,4.2,1.86,G.bronze),ol(n,s,l+23.86,c,3.77,.06,G.filament);let u=l-4;ol(r,s,u,c,7.02,.46,G.basalt),sl(r,s,u+1.68,c,6.83,.084,G.brass);for(let e=0;e<16;e++){let t=al(e*rl/16,s,c);r.rod(t(0,u,6.83),t(0,u+1.68,6.83),.075,G.bronze,4)}for(let e of[-1,1])n.rod(o(e,u,15),o(e,u,22),.58,G.brass,8),r.rod(o(e,u-6,15),o(e,u,21),.29,G.bronze);n.rod(o(0,l,21),o(0,i+6,12),.87,G.bronze,8),r.rod(o(0,l+1,21),o(0,i+7,12),.32,G.filament)}let a=t?73:46;n.cone(0,i,0,14,7,a*.64,G.quartz,12),n.cone(0,i+.64*a,0,7,.3,.36*a,G.quartz,12);for(let e=0;e<12;e++){let t=al(e*rl/12);n.rod(t(0,i,15),t(0,i+.64*a,8),.72,G.bronze),r.rod(t(0,i,15.72),t(0,i+.64*a,8.72),.22,G.filament)}for(let e of[.12,.33,.64])ol(n,0,i+a*e,0,16.3-7*e/.64,1.54,G.brass)}function yl(e,t,n=2){let r=il(28.65,4,n);return e===`forge`?vl(r,t):e===`keep`?gl(r,t):_l(r,t),r}function bl(e,t,n,r){let i=new K,{sin:a,cos:o,PI:s,floor:c}=Math;for(let e=0;e<17;e++){let t=e*2.39996,n=a(e*178.3)*.5+.5,r=.179*n,s=(e,i)=>{let s=r+e*e*(.041+.077*n);return[o(t)*s-a(t)*i,.19*e*(1-.31*n),a(t)*s+o(t)*i]},c=.009+.009*(1-n),l=s(.62,-c*.59),u=s(.62,c*.59);i.quad(s(-.56,-c),s(-.56,c),u,l,G.tussock),i.tri(l,u,s(1,0),G.tussock)}let l=new Map,u=[22,36,50][r],d=Math.ceil(u/6)+1,f=[12,16,20][r],p=8*((d*2+1)*f)**2,m=new Float32Array(p),h=1/0,g=0;function _(r,i,o,p){p&&l.clear();let _=c(r/6),v=c(o/6),y=i-t(r,o)<65,b=y?_+32768*v:1/0;if(!p&&b===h)return-1;if(h=b,g=0,!y)return l.clear(),0;let x=new Set;for(let r=v-d;r<=v+d;r++)for(let i=_-d;i<=_+d;i++){let o=Math.hypot(Math.max(0,Math.abs(i-_)-1.04),Math.max(0,Math.abs(r-v)-1.04))*6;if(o>=u)continue;let c=i+r*32768;x.add(c);let d=l.get(c);if(!d){d=Array.from({length:6},()=>[]);let o=Math.imul(i,173513)+Math.imul(r,415693);function u(){return(o=Math.imul(o,1664525)+0x3c6ef35f>>>0)/4294967296}for(let o=0;o<f;o++)for(let c=0;c<f;c++){let l=6*(i+(c+1.62*u()-.31)/f),p=6*(r+(o+1.62*u()-.31)/f),m=u(),h=u()*s*2,{heat:g,water:_}=Ms(e,l,p);if(g<.12||!n(l,p,.13)||_>=.26||p>-250&&p<640&&Math.abs(l-16e3-8*a(p/60))<10.4)continue;let v=t(l,p);if(v<13)continue;let y=Ps(l*1.41,p*1.41),b=.78+.48*y+.22*m,x=Math.min(1,g*1.35)*(.34+.39*y+.28*m+.54*Fs(l,p)),S=1-_/(.075+.115*y+.071*m);S>0&&d[Math.floor(h/(2*s)*6)].push(l,v-.012,p,h,b,x*S,g,m)}l.set(c,d)}for(let e=0;e<6;e++){let t=(e+1)/6;o>=u*(.52+.48*t*t)||(m.set(d[e],g),g+=d[e].length)}}for(let e of l.keys())x.has(e)||l.delete(e);return g/8}return{model:i,update:_,samples:m,capacity:p}}var{hypot:xl,sin:Sl,cos:Cl,PI:wl}=Math,Tl=(e,t)=>Math.floor(e/128)+2048*Math.floor(t/128);function El(e,t,n,r,i,a,o=!1){let s=0,c=new Map,l=o?[88,145,176][a]:[72,123,176][a],u=new Map(n.flat().map(e=>[e,[]])),d=new Map(n.flat().map(e=>[e,[]])),f=new Map(n.flat().map(e=>[e,[]])),p=new Map;function m(e,t,n,r){p.set(e,{phase:t%(2*wl),stride:n,level:r})}let h=[];function _(e,t,n=!1){let[r,i]=e[0],a=[0],o=0;for(let t=1;t<e.length;t++)o+=xl(e[t][0]-e[t-1][0],e[t][1]-e[t-1][1]),a.push(o);if(o<9||!n&&o>120)return;let l=Math.abs(Sl(r*31.57+i*13.14)*16123.43)%1;if(n){for(let r=0;r<Math.ceil(o/90);r++)h.push({serial:++s,line:e,lengths:a,length:o,seed:(l+r*.618033989)%1,busy:t,bridge:n});return}let u=Tl(r,i),d=c.get(u)??[];d.push({serial:++s,line:e,lengths:a,length:o,seed:l,busy:t,bridge:n}),c.set(u,d)}function v(e,t,n,r){let i=Cl(n),a=Sl(n),o=[];for(let[n,s]of[[-13,14.1],[-7,14.1],[-4.5,15.6],[0,16],[4.5,15.6],[7,14.1],[13,14.1]])o.push([e+r*(n*i+s*a),t+r*(s*i-n*a)]);_(o,!0)}let y=e.plan.lots.filter(e=>e[2]===`crown`);for(let t of[{...e.plan,x:16e3,z:0},...e.plan.regions])for(let[e,n,r]of t.roads)if(!(!e||n<7))for(let e of[-1,1]){let i=[],a=0;for(let o=0;o<r.length;o++){let[s,c]=r[o],[l,u]=r[Math.max(0,o-1)],[d,f]=r[Math.min(r.length-1,o+1)],p=d-l,m=f-u,h=e*(n*.5-(n>=11?.84:.56))/Math.max(.01,xl(p,m)),g=[t.x+s+m*h,t.z+c-p*h];if(i.length&&(a+=xl(g[0]-i.at(-1)[0],g[1]-i.at(-1)[1])),i.push(g),a>=57||o===r.length-1){if(a>=23){let e=(e,t)=>{let n=Math.min(.37,6/xl(e[0]-t[0],e[1]-t[1]));return[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n]},n=i.length-1,r=e(i[0],i[1]),a=e(i[n],i[n-1]),o=t.x===16e3&&y.some(e=>xl(r[0]-16e3-e[0],r[1]-e[1])<315);_([r,...i.slice(1,n),a],o)}i=[g],a=0}}}for(let t of e.crossings??[])for(let e of[-1,1])_(t.path(e*6.1).map(([e,t])=>[16e3+e,t]),!0,!0);function*b(e,t,n){yield*h;for(let r=Math.floor((t-n-120)/128);r<=Math.floor((t+n+120)/128);r++)for(let t=Math.floor((e-n-120)/128);t<=Math.floor((e+n+120)/128);t++)yield*c.get(t+2048*r)??[]}let x=[];function S(e,t,n){for(let[r,i,a]of[[0,-.16,0],[-.59,1.94,wl-.24],[.66,2.13,wl+.21]])x.push({x:e+Cl(n)*r+Sl(n)*i,z:t-Sl(n)*r+Cl(n)*i,yaw:n+a,serial:++s,staff:i<0})}function C(a,s,c,h,_,v,y){y?.visit||p.clear();for(let e of f.values())e.length=0;for(let e of d.values())e.length=0;for(let e of u.values())e.length=0;let S=.58-.32*Cl(_*wl/12)+.23*Math.exp(-(((_-18)/2.5)**2)),C=y?.visit?135:l;function w(e,t,a,s,c,p,h,_,b,x,S){let C=Mr(e);if(y){if(y.visit){y.visit(e,a,s+.035,c,_,b*x,Math.floor(h*7%1*3),C);return}if(y.claimed?.has(e))return}let w=Ar(e),T=n[(Nr(w)+Number(Fr(e))*12)%n.length],E=2*wl*(S/(.939*C)+h);p<30&&v(a,s+.035,c,C,_,b,E,!0);let D=p<r?2:+(p<i),O=o?g(p,0,D===2?r:D===1?i:l,l):1;for(let n=D;n>=0;n--){let r=T[n],i=u.get(r);if(i.length>=2048||(o&&n===D&&p<90&&m(e,E,b*.36,D),d.get(r).push(t),f.get(r).push(n===D?O:-1-O),i.push(a,s+.035,c,_,C,b*.36,E,4+jr(w)),O===1||n!==D))break}}for(let e of x){let{x:n,z:r,staff:i,serial:o}=e;if(Math.abs(a-n)>C||Math.abs(c-r)>C)continue;let l=o*.618034%1;if(!i&&l>S)continue;let u=t(n,r)+(i?.17:0),d=xl(a-n,s-u,c-r);if(d>=C)continue;let f=e.yaw+.21*Sl(h*.94+o);w((i?`vendor`:`buyer`)+o,o*2,n,u,r,d,l,f,0,0,0)}for(let n of b(a,c,C)){let{line:r,lengths:i,length:o,seed:l,busy:u,bridge:d}=n;if(xl(r[0][0]-a,r[0][1]-c)>C+o||l>S*(u?1.29:.32))continue;let f=.86+.47*(l*47%1),p=o/f,m=u?2.4+l*6:1.1,g=p+m,_=(h+l*37.4*g)%(2*g),v=_<g,y=_%g,b=Math.min(o,f*y),x=v?b:o-b,T=1;for(;T<r.length-1&&x>i[T];)T++;let[E,D]=r[T-1],[O,k]=r[T],A=Math.max(.001,i[T]-i[T-1]),j=(O-E)/A,M=(k-D)/A,N=Math.max(0,Math.min(1,(y-p)/m)),P=N*N*(3-2*N),F=e=>{let t=1;for(;t<r.length-1&&e>i[t];)t++;let n=Math.max(0,Math.min(1,(e-i[t-1])/Math.max(.001,i[t]-i[t-1]))),a=r[t-1],o=r[t];return[a[0]+n*(o[0]-a[0]),a[1]+n*(o[1]-a[1])]},I=F(x-1.13),ee=F(x+1.13),te=Math.atan2(ee[0]-I[0],ee[1]-I[1]),L=te+(v?0:wl)+wl*P,R=Math.max(0,Math.min(1,y*3,(p-y)*3)),z=u&&l*73%1<.57?2:1;for(let r=0;r<z;r++){let o=(l*13.6+r*.381)%1,u=(z-1)*(r-.5)*.74,p=E+(x-i[T-1])*j+u*Cl(te),m=D+(x-i[T-1])*M-u*Sl(te);if(Math.abs(p-a)>C||Math.abs(m-c)>C||Math.abs(p-16e3)<13&&m>-250&&m<640)continue;let h=t(p,m),g=xl(p-a,m-c,h-s);if(g>=C||h<14||!d&&(e.lakeAt(p,m,3)>.05||e.get(p-16e3,m,3)>.05))continue;let _=n.serial*2+r;w(`walk`+_,_,p,h,m,g,o,L,R,f,b)}}}return{stall:S,promenade:e=>_(e,!0),frontage:v,visible:u,identities:d,weights:f,presented:p,remember:m,drawRange:l,update:C,nearby:b}}function Dl(e,t){let n=e===`works`?[2,4,6]:e===`exchange`?[4,7,10,13]:[6,10,14,18,22],r=((e===`works`?15:e===`exchange`?29:38)*t-8)/3.7;return n.reduce((e,t)=>Math.abs(r-t)<Math.abs(r-e)?t:e)}function Ol(e,t){let n=new K,r=new K,i=new K,a=e===`works`,o=e===`terrace`,s=a?G.fired:o?G.bronze:G.limestone,c=a?G.enamel:o?G.bottle:G.bronze,l=3.7,u=(e,t,n,i,a,o)=>{if(e===r)for(let r of[-1,1])e.box(0,t,r*(i*.5-.08),n,a,.16,o),e.box(r*(n*.5-.08),t,0,.16,a,i,o);else e.box(0,t,0,n,a,i,o)};u(n,-14,29.6,23.6,14.48,G.basalt),u(n,.48,28.6,22.6,4.470000000000001,G.foyer),u(n,4.57,30.24,24.24,.38,c),u(r,4.74,30.32,24.32,.062,G.brass);function d(e,t){let n=[0,1,0,-1][e],r=[1,0,-1,0][e];function i(e,i,a=0){return[e*r+(t+a)*n,i,(t+a)*r-e*n]}function a(e,t,r,a,o,s,c,l){e.box(...i(t,r,a),n?c:o,s,n?o:c,l)}return{box:a,p:i}}for(let e=0;e<4;e++){let{box:t,p:n}=d(e,e%2?14.3:11.3),a=e%2?5:7,l=(e%2?22.6:28.6)/a;for(let u=0;u<=a;u++){let d=(u-a*.5)*l;if(t(r,d,-.45,.28,.63,5.05,.78,s),t(i,d,-.5,.29,.86,1.42,.9,G.basalt),t(i,d,.88,.29,.91,.082,.95,G.bronze),t(i,d,4.18,.29,.81,.32,.94,c),t(i,d,1.07,.684,.078,2.98,.04,G.brass),!u)continue;let f=d-l*.5;for(let e of[-1,1])t(i,f+e*l*.27,.48,.073,.075,3.96,.136,G.bronze);if(t(i,f,3.16,.098,l,.115,.17,G.bronze),(e||Math.abs(f)>.01)&&t(i,f,.51,.18,l,.14,.44,G.basalt),o)t(i,f,4.29,.32,l,.071,.3,G.filament);else{let e=e=>n(f+(.5*l-.25)*Math.cos(e*Math.PI/12),3.1+1.23*Math.sin(e*Math.PI/12),.39);for(let t=0;t<12;t++){i.rod(e(t),e(t+1),.145,s,5);let n=e(t),r=e(t+1);i.quad(n,r,[r[0],4.59,r[2]],[n[0],4.59,n[2]],s)}t(i,f,4.09,.53,.24,.48,.18,G.brass)}}}for(let e=0;e<5;e++)i.box(0,-2,12.43+e*.36,6.52+e*.26,2.52-e*.145,1.68,G.basalt);for(let e of[-1,1]){i.box(e*1.58,.43,11.58,.26,3.23,.38,c),i.box(e*3.42,-1,13.75,.26,4.37,.26,G.bronze),i.box(e*3.42,.18,13.75,.48,.63,.48,G.basalt),i.box(e*3.42,2.21,13.94,.19,.79,.18,G.filament),i.rod([e*3.42,2.48,13.75],[e*2.42,3.35,13.75],.085,G.brass,6);for(let t=0;t<8;t++)i.box(e*(.36+.41*t),3.325,12.77,.105,.109,2.95,G.cedar)}r.box(0,3.43,12.75,7.74,.32,3.4,c),i.box(0,3.52,14.47,7.84,.067,.08,G.brass),i.box(0,3.32,14.27,7.37,.061,.047,G.filament),i.star(4.15,.56,0,11.99);for(let e of[-1,1]){let t=e*8.17;i.box(t,3.24,12.11,4.08,.76,.22,G.brass),i.quad([t-1.955,3.31,12.23],[t+1.955,3.31,12.23],[t+1.955,3.93,12.23],[t-1.955,3.93,12.23],e===1?88:89,3.91,.62);for(let t of[e*5.98,e*10.24]){i.box(t,-1,12.69,2.86,1.57,.87,G.basalt),i.box(t,.54,12.69,2.94,.098,.93,G.bronze),i.box(t,.63,12.69,2.63,.32,.68,G.fir);for(let e=0;e<21;e++){let n=t-1.27+e*.127,r=(t,r)=>[n+t*.36,.86+r*(.25+.18*Math.sin(e*1.71)),12.77+.34*Math.cos(e*4)+.21*t];i.quad(r(-1,-1),r(1,-1),r(1,1),r(-1,1),60),i.cone(n,.96+.084*Math.sin(e),13.07,.047,.04,.082,e%4?G.enamel:G.filament,5)}}}let f=4.95,p=o?[Math.ceil(t*.43),Math.floor(t*.34),t-Math.ceil(t*.43)-Math.floor(t*.34)]:a?[t]:[t-1,1],m=29,h=23;for(let[e,t]of p.entries()){m=29-(o?4.6:3)*e,h=23-(o?3.8:2)*e;let p=t*l,g=a?G.mill:o||e?G.ribbon:G.arcade;for(let u=0;u<4;u++){let _=u%2?h:m,v=Math.round(_/(a?4.8:3.65)),{p:y,box:b}=d(u,(u%2?m:h)/2);n.quad(y(-_/2,f),y(_/2,f),y(_/2,f+p),y(-_/2,f+p),g,v,t);for(let e=0;e<=v;e++){let t=_*(e/v-.5);b(r,t,f,.12,o?.149:.39,p,.32,s),a||b(i,t,f,.288,.062,p,.036,G.brass),!o&&e%2==0&&b(r,t,f+p-.78,.18,.56,.82,.51,c)}for(let e=1;e<t;e++)b(r,0,f+e*l-.16,.146,_,.18,.334,o?G.bronze:s),b(i,0,f+e*l+.496,.106,_,.09,.251,G.basalt);if(e&&o){let e=(e,t)=>y(e,f+t,1.47);r.spindle(e(-_/2,.99),e(_/2,.99),.052,G.brass);for(let t=0;t<=v*3;t++){let n=_*(t/(v*3)-.5);i.spindle(e(n,0),e(n,.99),.042,G.bronze)}for(let e=0;e<v;e++){let t=_*((e+.5)/v-.5);b(r,t,f+.04,.94,2.29,.46,.78,G.basalt),b(r,t,f+.49,.94,2.17,.53,.72,G.fir)}}}f+=p,u(n,f-.26,m+1,h+1,.29,c),u(r,f-.15,m+1.1,h+1.1,.064,G.brass),u(r,f-.34,m+.86,h+.86,.051,G.filament)}if(a){for(let e of[-9.56,0,9.56])for(let t of[-1,1]){let a=[e,f+4.79,t*11.56];n.tri([e-4.78,f,t*11.56],a,[e+4.78,f,t*11.56],G.fired);for(let n of[-1,1])r.rod(a,[e+n*4.78,f,t*11.56],.165,G.bronze,6);n.quad([e,f+4.79,-11.5],[e,f+4.79,11.5],[e+t*4.78,f,11.5],[e+t*4.78,f,-11.5],t>0?G.bottle:G.pane,23,6.76);for(let n=-4;n<=4;n++)r.rod([e,f+4.8,n*2.41],[e+t*4.78,f,n*2.41],.064,G.bronze);for(let n=0;n<16;n++){let r=n=>[e+1.26*Math.cos(n*Math.PI/8),f+1.82+1.26*Math.sin(n*Math.PI/8),t*11.64];i.rod(r(n),r(n+1),.087,G.brass),i.tri([e,f+1.82,t*11.6],r(n),r(n+1),G.window),n%2==0&&i.rod([e,f+1.82,t*11.69],r(n),.043,G.bronze)}}for(let e of[-11,-7.5]){let t=e===-11?10.9:8.7;n.cone(e,f,-6,1.38,.96,t,G.fired,12);for(let n of[.55,.89,.97])r.cone(e,f+t*n,-6,1.25,1.24,.31,G.bronze,12);r.cone(e,f+t,-6,.86,.86,.024,G.iron,12)}}else if(u(n,f,m-.1,h-.1,.24,G.basalt),u(n,f+.24,m-4,h-4,1.75,G.pane),u(n,f+1.99,m-3.58,h-3.58,.28,G.bronze),o)n.cone(0,f+2.25,0,5.7,2.26,3.85,G.pane,12),n.cone(0,f+6.1,0,2.37,.19,2.86,G.bronze,12),r.cone(0,f+8.91,0,.127,.01,3.9,G.brass);else for(let e of[-1,1]){n.box(8*e,f+2.27,-4,3.6,1.19,4.48,G.basalt);for(let t=0;t<7;t++)r.box(8*e,f+2.43+t*.144,-4,3.83,.064,4.59,G.bronze)}return{body:n,ribs:r,street:i}}function kl(e,t=!1){let n=new K,{w:r,h:i,d:a,rise:o}=De(e),s=[G.bottle,G.enamel,G.cedar,G.bottle,G.cedar,G.enamel][e],c=(e,t,r,i,o,s,c)=>n.box(e,t,a+r,i,o,s,c),l=(e,t,r,i,o=6)=>n.rod([e[0],e[1],a+e[2]],[t[0],t[1],a+t[2]],r,i,o);function u(e,t,r,i,o){let s=Math.ceil(i/.228),c=n=>[e+i*(n/s-.5),t-o*Math.sin(Math.PI*n/s),r];for(let e=0;e<s;e++){let t=c(e),i=c(e+1);l(t,i,.083,G.fir,4);let[o,s]=t,u=(t,n)=>[o+n*.21,s+t*.18+.085*Math.sin(e*7),a+r+.068+n*.05];n.quad(u(-1,1),u(1,1),u(1,-1),u(-1,-1),60),n.cone(o,s-.113,a+r+.1,.036,.045,.079,e%5?G.filament:G.enamel,6)}}for(let{front:o,s:c,x:l,y:u,step:d,pitch:f,column:p,count:m,floor:h}of Te(r,a,i,t)){function t(e,t,i,s,d,f,p){o?n.box(c*(l+e),u+t,c*(a+i),s,d,f,p):n.box(c*(r+i),u+t,-c*(l+e),f,d,s,p)}if(t(0,-.29*f,.041,.029*d,.58*f,.08,G.cedar),t(0,-.018*f,.056,.511*d,.036*f,.074,G.cedar),t(0,.333*f,.136,.713*d,.073,.194,s),t(0,.333*f+.073,.143,.727*d,.037,.21,G.roof),t(0,-.414*f,.251,.732*d,.043,.034,s),!o||c<0)continue;let i=e%3==1;for(let n of[-1,1]){if((i||e%3==2&&h>0)&&t(n*d*.126,.014*f,.035,.011*d,.275*f,.041,G.cedar),!h&&Math.abs(l)<2.6||p===0&&n<0||p===m-1&&n>0||e===0||e===3)continue;let r=n*d*.406;t(r,-.36*f,.065,.138*d,.699*f,.079,s),t(r,-.333*f,.109,.103*d,.644*f,.024,G.cedar);for(let e of[-1,1]){let i=e*.237*f;t(r,i,.132,.141*d,.083,.037,G.bronze),t(r-n*.051*d,i-.033,.161,.041,.149,.048,G.brass)}}}let d=i+o*.707;c(0,i+2.65,.228,2.024,.119,.356,s),c(0,i+.436,.186,2.07,.071,.399,G.cedar),c(0,i+.507,.231,2.012,.061,.313,G.snow);for(let e of[-1,1])c(e*.805,i+.613,.24,.084,1.997,.115,s),l([e*.935,i+2.72,.162],[0,d,.162],.077,G.cedar);n.star(d,Math.min(.537,o*.099),0,a+.266);for(let e of[-1,1]){let t=e*(r+1.12),o=i-.776;n.rod([t,o,-a-.915],[t,o,a+.915],.11,G.patina,8),n.rod([t+e*.092,o+.046,-a-.94],[t+e*.092,o+.046,a+.94],.024,G.redCopper,6);for(let e=0;e<=8;e++){let r=a*(e*.25-1);n.rod([t,o,r-.036],[t,o,r+.036],.128,G.bronze,8)}for(let i of[-1,1]){let s=i*(a-.172),c=e*(r+.292),l=[[t,o,s],[t,o-.168,s],[c,o-.813,s],[c,.486,s],[c+e*.219,.322,s]];for(let e=1;e<l.length;e++)n.rod(l[e-1],l[e],.084,G.patina,8);for(let e of l.slice(1,4))n.cone(e[0],e[1]-.082,s,.107,.109,.162,G.redCopper,8);for(let t=1;t<o-1;t+=2.65)n.cone(c,t,s,.095,.095,.071,G.bronze,8),n.box(e*(r+.142),t,s,.32,.071,.083,G.iron)}}for(let e of[-1,1]){let t=i+o;l([0,t+.16,1],[e*(r+1),i-.49,1],.105,G.basalt),l([0,t-.16,1.17],[e*(r+.94),i-.76,1.17],.038,G.brass);for(let n=1;n<6;n++){let a=e*r*n/6,s=t-(o+.65)*Math.abs(a)/(r+1);c(a,s-.53,.49,.235,.293,1.18,G.cedar),c(a,s-.493,1.097,.147,.147,.054,G.brass),Math.abs(a)>1.24&&s>i+.6&&c(a,i,.073,.161,s-i-.33,.19,G.cedar)}l([e*1.09,i+.18,.175],[e*r*.59,i+o*.315,.175],.104,G.cedar),c(e*.38,i+1.42,.307,.71,.083,.086,G.cedar);for(let t=0;t<12;t++){let o=a*(t*2/11-1);n.box(e*(r+.44),i-1.04,o,.89,.21,.16,G.cedar),n.rod([e*(r+.1),i-1.62,o],[e*(r+.74),i-.87,o],.085,G.cedar,4)}}if(n.box(0,i+o+.11,0,.34,.19,2*a+2.01,G.roof),u(0,i+.015,.37,r*1.85,.43),t)return n;for(let e of[-1,1])c(e*1.09,.48,.17,.154,2.64,.34,G.cedar);c(0,.1,1.04,3.21,.416,2.14,G.basalt);for(let e=0;e<4;e++){let t=.41-e*.164;c(0,t-.49,2.31+e*.32,3.34,.48,.323,G.basalt),c(0,t-.073,2.468+e*.32,3.35,.055,.043,G.brass)}for(let e of[-1,1]){let t=1.353*e;c(t,.5,1.82,.242,2.56,.252,G.cedar);for(let e of[.5,.8,2.68,2.87])c(t,e,1.82,.32,.089,.33,e>.7?G.brass:G.basalt);l([t,2.12,1.82],[t*.54,2.89,1.82],.085,G.cedar),l([t,2.12,1.82],[t,2.96,.94],.086,G.cedar),l([t,.52,2.13],[t,.52,3.43],.049,G.bronze);for(let e of[2.13,3.43])c(t,e>3?.02:.38,e,.097,.84,.097,G.bronze);l([t,1.19,2.13],[t,.837,3.43],.059,G.brass)}if(e%3!=0){let t=e%2?r*.91:r*.59;c(0,2.98,1.13,2*t,.31,2.42,G.cedar),c(0,3.09,2.355,2*t,.068,.092,G.brass);for(let e=-1;e<=1;e+=2){c(e*t,3.28,1.198,.12,1.02,.119,s),c(e*t,4.24,1.19,.14,.13,2.31,G.cedar);for(let n=0;n<8;n++)c(e*t,3.26,.24+n*.277,.065,1,.064,s);l([e*(t-.29),2.31,.06],[e*(t-.29),2.91,1.65],.123,G.cedar)}let n=Math.ceil(t/.116);for(let e=0;e<=n;e++){let r=t*(2*e/n-1);c(r,3.24,2.21,.084,1.08,.086,s),c(r,3.51,2.21,.131,.38,.13,G.cedar)}c(0,4.24,2.21,2*t+.23,.156,.224,G.cedar),c(0,4.397,2.21,2*t+.23,.06,.226,G.snow);for(let e=0;e<3;e++)u(t*(e-1)*2/3,4.21,2.34,2*t/3,.36)}else{for(let e of[-1,1])n.quad([0,4.06,a],[e*1.78,3.04,a],[e*1.78,3.04,a+2.41],[0,4.06,a+2.41],G.snow),l([e*1.78,3.04,2.41],[0,4.06,2.41],.141,G.cedar);c(0,2.91,1.19,3.43,.19,2.38,G.cedar),u(0,3.06,2.46,3.42,.192)}return l([1.27,2.95,1.43],[1.27,2.68,1.43],.026,G.iron),n.cone(1.27,2.395,a+1.43,.119,.162,.31,G.filament,8),n.cone(1.27,2.705,a+1.43,.21,.05,.155,G.brass,8),n.cone(1.27,2.294,a+1.43,.032,.142,.105,G.bronze,8),n}function Al(){let e=new K;for(let t of[-1,1]){let n=t*1.32;e.box(n,-.46,0,.39,1.5,.39,G.basalt),e.box(n,.94,0,.44,.115,.44,G.cedar),e.box(n,1.05,0,.26,.29,.26,G.filament);for(let t of[-.14,.14])for(let r of[-.14,.14])e.box(n+t,1.05,r,.035,.31,.035,G.iron);e.cone(n,1.34,0,.32,.062,.16,G.bronze,8),e.cone(n,1.5,0,.058,.016,.087,G.brass,8)}for(let t of[.29,.76])e.box(0,t,0,2.57,.098,.123,G.cedar);for(let t=-6;t<=6;t++){let n=.85+.13*(t/6)**2;e.box(t*.172,.126,.087,.105,n-.126,.047,G.bottle),e.cone(t*.172,n,.087,.078,.007,.093,G.cedar,4)}return e}function jl(){let e=new K,t=(e,t)=>{let n=e*Math.PI/8,r=t/6*Math.PI*.5,i=Math.cos(r)*(1+.091*Math.sin(3*n+.7)+.06*Math.sin(5*n));return[Math.cos(n)*i,t<0?-.96:Math.sin(r)*(1+.09*i*Math.sin(4*n)),Math.sin(n)*i]};for(let n=0;n<16;n++)for(let r=-1;r<6;r++)e.quad(t(n,r),t(n+1,r),t(n+1,r+1),t(n,r+1),G.drift);return e}var Ml=(e,t)=>e+8192*t,Nl=class{peak=0;cells=new Map;at(e,t){return this.cells.get(Ml(e,t))}add(e,t,n,r,i,a){let o=Math.cos(r),s=Math.sin(r),c=i*e.w,l=i*e.d,u=n>=-250&&n<640&&Math.abs(t-16e3-Po(n))<29,d={x:t,z:n,c:o,t:s,w:c,d:l,footing:e.footing.map(e=>e*i),approach:e.base<1&&!u?3.5*i:0,round:e.round,y:a},f=Math.hypot(c,l)+11;for(let e=Math.floor((t-f)/32);e<=Math.floor((t+f)/32);e++)for(let t=Math.floor((n-f)/32);t<=Math.floor((n+f)/32);t++){let n=Ml(e,t),r=this.cells.get(n)??[];this.peak=Math.max(this.peak,r.push(d)),this.cells.set(n,r)}return f+32}distance(e,t,n){let r=t-e.x,i=n-e.z;return e.round?Math.hypot(r,i)-e.w:Math.max(Math.abs(r*e.c-i*e.t)-e.w,Math.abs(i*e.c+r*e.t)-e.d)}clear(e,t,n){return!this.at(Math.floor(e/32),Math.floor(t/32))?.some(r=>this.distance(r,e,t)<n)}grade(e,t,n){let r=this.at(Math.floor(e/32),Math.floor(t/32));if(r)for(let i of r){let r=this.distance(i,e,t);if(i.approach){let r=(e-i.x)*i.c-(t-i.z)*i.t,a=(t-i.z)*i.c+(e-i.x)*i.t,o=Math.max(Math.abs(r)-1.7,Math.abs(a-i.d-i.approach)-2.2),s=Math.min(1,Math.max(0,1-o/4));s>0&&(n+=(i.y()-.57-n)*s*s*(3-2*s))}if(r>=5)continue;let a=Math.min(1,(5-r)/3.5);n+=(Math.min(n,i.y()-.31)-n)*a*a*(3-2*a)}return n}},Pl=32,Fl=16,Il=64,Ll=32,Rl=(e,t)=>e+8192*t;function zl(e,t){let n=new Nl,r=new Map,i=new Map,a=0,o=0;function s(e,t,n){let r=0,[i,a,o,s,c]=e,l=c+2;for(let c=Math.floor((Math.min(a,s)-l)/n);c<=Math.floor((Math.max(a,s)+l)/n);c++)for(let a=Math.floor((Math.min(i,o)-l)/n);a<=Math.floor((Math.max(i,o)+l)/n);a++){let n=Rl(a,c),i=t.get(n)??[];i.length||t.set(n,i),r=Math.max(r,i.push(e))}return r}function c(e){a=Math.max(a,s(e,r,Pl)),e[7]||(o=Math.max(o,s(e,i,Il)))}function l(e,t,n,r){let i=0;for(let a=1;a<e.length;a++){let[o,s]=e[a-1],[l,u]=e[a],d=Math.hypot(l-o,u-s);d<.01||(c([o+t,s+n,l+t,u+n,r*.5,i,1/d,0]),i+=d)}}let u=[{...t.plan,x:16e3,z:0},...t.plan.regions];for(let e of u)for(let[,t,n]of e.roads)l(n,e.x,e.z,t);for(let e of t.plan.routes)l(e.line,0,0,16);for(let e of u)for(let[t,n,i,a,o]of e.lots){if(i!==`home`&&i!==`block`)continue;let s=t+e.x,l=n+e.z,u=Math.sin(a),d=Math.cos(a);if(i===`block`){let e=[[-15,-12],[15,-12],[15,12],[-15,12]].map(([e,t])=>[s+(d*e+u*t)*o,l+(d*t-u*e)*o]);for(let t=0;t<4;t++){let[n,r]=e[t],[i,a]=e[(t+1)%4];c([n,r,i,a,(t===2?4.74:2.22)*o,0,1/Math.hypot(n-i,r-a),1])}}let f=(i===`home`?13.1:20.5)*o+6,p=s+u*f,m=l+d*f,h=24,g=p,_=m,v=Math.floor(p/Pl),y=Math.floor(m/Pl);for(let e=y-1;e<=y+1;e++)for(let t=v-1;t<=v+1;t++){let n=r.get(Rl(t,e));if(n)for(let[e,t,r,i,,,a,o]of n){if(o)continue;let n=r-e,c=i-t,v=Math.max(0,Math.min(1,((p-e)*n+(m-t)*c)*a*a)),y=e+v*n,b=t+v*c,x=Math.hypot(y-p,b-m);x>=h||(y-s)*u+(b-l)*d<f*.48||(h=x,g=y,_=b)}}let b=i===`home`?1.19:2.85,x=f*.55,S=s+u*x,C=l+d*x;c([s,l,S,C,b,0,1/x,1]);let w=Math.hypot(g-S,_-C);w>.05&&c([S,C,g,_,b,x,1/w,1])}function d(e,n,i,a,o=44){let s=o<10,l=s?14:o===44?50:41,u=s?8:32,d=u/4,f=[],p=(t,r)=>[e+r*a*Math.sin(i+t*Math.PI*2/u),n+r*a*Math.cos(i+t*Math.PI*2/u)],m=(e,t,n)=>{let r=Math.hypot(e[0]-t[0],e[1]-t[1]);r>.02&&c([...e,...t,n,0,1/r,1])};for(let i=0;i<u;i+=d){let a=36,o;for(let s=1-d/2;s<=d/2;s++){let c=p(i+s,l),[u,d]=c,f=Math.floor(u/Pl),m=Math.floor(d/Pl);for(let i=m-1;i<=m+1;i++)for(let l=f-1;l<=f+1;l++)for(let[f,p,m,h,g,,_,v]of r.get(Rl(l,i))??[]){let r=m-f,i=h-p,l=Math.min(1,Math.max(0,((u-f)*r+(d-p)*i)*_*_)),y=f+l*r,b=p+l*i,x=Math.hypot(y-u,b-d),S=Math.max(0,x-g)+Math.abs(s)*1.46+v*2;S>=a||(y-u)*(u-e)+(b-d)*(d-n)<0||t.lakeAt(y,b,3)>.01||t.get(y-16e3,b,3)>.01||(a=S,o=[c,[y,b]])}}o&&f.push(o)}for(let e of f)m(...e,1.87*a);for(let e=0;e<u;e++)m(p(e,l),p(e+1,l),2.23*a),(e===0||!s&&e%d===0)&&m(p(e,o),p(e,l+1),4.93*a)}for(let e of u)for(let[t,n,r,i,a]of e.lots)r===`hall`||r===`landmark`&&`style`in e&&e.style===`zenith`?d(t+e.x,n+e.z,i,a):r===`bell`?d(t+e.x,n+e.z,i,a,7.4):r===`landmark`&&`style`in e&&e.style!==`aurora`&&d(t+e.x,n+e.z,i,a,28.65);let f=t.plan.lake;if(f)for(let[e,t]of f.islands)d(f.x+e,f.z+t,0,.86);let p=gs(t,b);for(let e of p.paving)for(let t=1;t<e.length;t++){let[n,r]=e[t-1],[i,a]=e[t];c([n,r,i,a,e.length===2?5:6.5,0,1/Math.hypot(n-i,r-a),1])}let m,h;function g(){return h||=(m=new Float32Array(256*(4+8*a+12*n.peak)+1024*(4+8*o)),e.createBuffer({size:m.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}))}let _=1/0,v=1/0;function y(t,a,o=!1){let s=Math.floor(t/Pl)-Fl/2,c=Math.floor(a/Pl)-Fl/2;if(!o&&s===_&&c===v)return;let l=g();_=s,v=c;let u=5120,d=Math.floor(t/Il)-Ll/2,f=Math.floor(a/Il)-Ll/2;for(let e=0;e<Ll;e++)for(let t=0;t<Ll;t++){let n=i.get(Rl(t+d,e+f)),r=(256+t+e*Ll)*4;if(m[r]=u/4,m[r+1]=n?.length??0,n)for(let e of n)m.set(e,u),u+=8}for(let e=0;e<Fl;e++)for(let t=0;t<Fl;t++){let i=r.get(Rl(t+s,e+c)),a=(t+e*Fl)*4;if(m[a]=u/4,m[a+1]=i?.length??0,i)for(let e of i)m.set(e,u),u+=8;let o=n.at(t+s,e+c);if(m[a+2]=u/4,m[a+3]=o?.length??0,o)for(let e of o)m.set([e.x,e.z,e.c,e.t,e.w,e.d,e.y(),e.round?-1:e.approach,...e.footing,0],u),u+=12}e.queue.writeBuffer(l,0,m,0,u)}function b(e,t,i){if(!n.clear(e,t,i))return!1;let a=r.get(Rl(Math.floor(e/Pl),Math.floor(t/Pl)));if(!a)return!0;for(let[n,r,o,s,c,,l]of a){let a=o-n,u=s-r,d=Math.max(0,Math.min(1,((e-n)*a+(t-r)*u)*l*l));if((e-n-d*a)**2+(t-r-d*u)**2<(c+i)**2)return!1}return!0}return{get buffer(){return g()},update:y,clear:b,plazas:p,pads:n}}var{sin:Bl,cos:Vl,PI:Hl}=Math,Ul=Hl/3,Wl=(e,t,n)=>[t*Vl(e),n,t*Bl(e)],Gl=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n];function Kl(e,t){e.cone(0,-26,0,44,43,25.9,G.basalt,24),e.cone(0,-.1,0,43,41,1.15,G.basalt,24),e.cone(0,14,0,44.5,44.5,1.14,G.brass,24,!1),e.cone(0,15.14,0,44.5,42.8,.6,G.basalt,24,!1),e.cone(0,25.4,0,42.4,42.4,1.4,G.basalt,24,!1),e.cone(0,26.8,0,42.6,41.9,.6,G.brass,24,!1);for(let n=0;n<24;n++){let r=n*2*Hl/24,i=r+2*Hl/24,a=(e,t,n)=>Gl(Wl(r,t,n),Wl(i,t,n),e);e.rod(a(0,42,1),a(0,42,14),.68,G.basalt,6),e.rod(a(0,41.8,15.7),a(0,41.8,25.5),.43,G.brass);for(let t of[13.78,25.24]){let n=t<14?43.94:42.1;e.rod(a(0,n,t),a(1,n,t),.13,G.filament,4)}for(let[t,n]of[[25.4,42.4]])e.quad(a(0,7.4,t),a(0,n,t),a(1,n,t),a(1,7.4,t),G.bronze);for(let[e,n]of[[8.3,36],[20.2,35]]){let[r,,i]=a(.5,n,e);t.rod([r,e+1.5,i],[r,e+5.6,i],.061,G.brass),t.cone(r,e-.91,i,.08,.56,.86,G.brass,8),t.cone(r,e-.05,i,.56,.42,1.28,G.filament,8),t.cone(r,e+1.23,i,.46,.084,.31,G.brass,8);for(let n=0;n<4;n++){let a=.55*Vl(Hl*n/2),o=.55*Bl(Hl*n/2);t.rod([r+a,e-.05,i+o],[r+a*.82,e+1.23,i+o*.82],.047,G.bronze,4)}}for(let e of[-1,1]){let n=(t,n)=>a(.5+e*.48*Vl(t*Hl*.5),n,6.4+5.3*Bl(t*Hl*.5)+1.5*t*t);t.rod(a(.5+e*.48,42.7,1),n(0,42.7),.14,G.brass,6),t.rod(a(.5+e*.443,42.46,1),a(.5+e*.443,42.46,6.4),.053,G.filament,4);for(let e=0;e<7;e++){let r=n(e/7,42.7),i=n((e+1)/7,42.7);t.rod(r,i,.15,G.brass,6),t.rod(n(e/7,42.87),n((e+1)/7,42.87),.045,G.filament,4),e%2==1&&t.rod(a(.5,40,6.3),r,.055,G.brass,4)}}for(let e=1;e<6;e++)n%4==1&&e>=2&&e<=4||t.rod(a(e/6,39.6,1),a(e/6,39.6,14),.075,G.brass,4),t.rod(a(e/6,40.2,15.7),a(e/6,40.2,25.4),.08,G.brass,4);for(let e of[5.65,6.25,10.1,16.97,20.44,24.9]){let n=e>15?40.33:39.73;t.rod(a(0,n,e),a(1,n,e),.092,G.brass,4)}if(n%4==1){for(let e=0;e<16;e++){let n=e=>a(e,47.13,5+4.8*Math.min(e,1-e)),r=e=>a(e,47.13,5-.89*Bl(Hl*e));t.rod(n(e/16),n((e+1)/16),.046,G.filament,4),t.rod(r(e/16),r((e+1)/16),.127,G.green,6);let[i,o,s]=r((e+.5)/16);t.ornament(i,o-.14,s,.103,e%3?G.bulb:G.bauble,5)}t.rod(a(.5,47,7.38),a(.5,47,6.6),.025,G.brass);for(let e=0;e<6;e++){let n=e*Hl/3,r=(e,t=n)=>a(.5+.096*e*Bl(t),47.04,5.55+e*Vl(t));t.rod(r(0),r(1.05),.054,G.filament,5);for(let e of[-1,1])t.rod(r(.52),r(.82,n+.47*e),.041,G.brass,4)}e.quad(a(.05,39,1.085),a(.95,39,1.085),a(.95,42.5,1.085),a(.05,42.5,1.085),G.basalt);for(let e of[.25,.75])t.rod(a(e,39.94,1),a(e,39.94,4.28),.115,G.brass);t.rod(a(.25,39.94,4.28),a(.75,39.94,4.28),.095,G.brass);let[n,,r]=a(.5,41,0);t.rod([n,4.83,r],[n,6.44,r],.04,G.brass),t.cone(n,4.47,r,.36,.24,.66,G.filament,8),t.cone(n,5.13,r,.34,.07,.23,G.brass,8);for(let e of[0,1]){t.quad(a(e,39.5,5),a(e,47,5),a(.5,47,7.4),a(.5,39.5,7.4),G.bronze),t.rod(a(e,47,5),a(.5,47,7.4),.17,G.brass);for(let n of[40.5,42.4,44.3,46.2])t.rod(a(e,n,4.96),a(.5,n,7.36),.069,G.brass);t.rod(a(e,42,2),a(e,46,5),.12,G.brass)}}}}function ql(e,t){let n=t?37:30,r=t?37:24,i=[0,303,0],a=t?24:22+2*e,o=[24,39,63,112,160,198,i[1]-a],s=(e,t,i=0)=>{let a=Math.floor(e%12/2)*Ul+(e%2?.064:-.064);return[Vl(a)*(n+i),o[t],Bl(a)*(r+i)]};function c(e){if(e<=o[0]||e>o[5])throw Error(`Outside occupied crystal`);return Array.from({length:12},(t,n)=>{let[r,,i]=s(n,0);return[r,e,i]})}return{p:s,levels:o,section:c,apex:i}}function Jl(e,{p:t,levels:n,apex:r}){let i=n.length-1;for(let a=0;a<12;a++){let o=a%2?a-1:0;e.tri(t(a,i),t(a+1,i),r,a%2?G.quartz:G.cleavage,[o,n[i],o+1,n[i],o+.5,r[1]])}}function Yl(e,t=!1,n,r=1){let i=new K,a=new K;Kl(i,a);let o=ql(e,t);Jl(i,o);let{p:s,levels:c}=o,l=c.length-1;for(let e=0;e<12;e++)for(let t=0;t<l;t++){let o=s(e,t),u=s(e+1,t),d=s(e+1,t+1),f=s(e,t+1);if(e%2){let a=t<5?G.crystalBay:G.ice,s=(t,n,r,s)=>{let p=(e,t)=>Gl(Gl(o,u,e),Gl(f,d,e),t),m=e=>(o[1]+(f[1]-o[1])*e-27.6)/(c[l]-27.6),h=e-1+r,g=e-1+s,_=m(t),v=m(n),y=p(r,t),b=p(s,t),x=p(s,n),S=p(r,n);i.tri(y,b,x,a,[h,_,g,_,g,v]),i.tri(y,x,S,a,[h,_,g,v,h,v])};if(n!==void 0&&e===3&&n>o[1]&&n<f[1]){let e=(n-o[1])/(f[1]-o[1]),t=Math.min(1,e+3.9/((f[1]-o[1])*r));s(0,e,0,1),s(e,t,0,1/6),s(e,t,2/6,1),s(t,1,0,1)}else s(0,1,0,1)}else{let e=-2-(o[1]-27.6)/(c[l]-27.6),t=-2-(f[1]-27.6)/(c[l]-27.6);i.tri(o,u,d,G.cleavage,[0,e,1,e,1,t]),i.tri(o,d,f,G.cleavage,[0,e,1,t,0,t])}let p=t+1===l?0:void 0;if(e%2==0){let n=Gl(o,u,.5),r=Gl(f,d,.5);i.rod(n,r,.46,G.brass,6,p);let c=t=>Gl(s(e,t,.54),s(e+1,t,.54),.5);i.rod(c(t),c(t+1),.121,G.filament,4,p);for(let n of[e,e+1])a.rod(s(n,t,.09),s(n,t+1,.09),.097,G.bronze,4,p)}if(t===4){let n=(e,n,r)=>{let i=s(e,t,n);return[i[0],i[1]+r,i[2]]};i.quad(n(e,1,-1.25),n(e+1,1,-1.25),n(e+1,1,1.25),n(e,1,1.25),G.bronze);for(let t of[-1.2,1.2])i.rod(n(e,1.16,t),n(e+1,1.16,t),.21,G.brass,4),a.rod(n(e,1.27,t*.63),n(e+1,1.27,t*.63),.082,G.filament,4)}if(e%2)for(let e=1;e<6;e++){let n=Gl(f,d,e/6);t+1===l&&(n[1]-=20.75/(r||1)),a.rod(Gl(o,u,e/6),n,e===3?.112:.062,G.bronze,4,p)}}return{body:i,trim:a}}function Xl(e){let t=new K;for(let n=0;n<e;n++){let r=1-n/e,i=.5*(n+.5);t.box(0,-1,i,9.45,r+1,.5,G.basalt),t.box(0,r-.09/e,i+.252,9.46,.09/e,.026,G.brass);for(let a of[-1,1])t.box(a*4.73,-1,i,.36,r+1+.26/e,.5,G.bronze),(n%3==0||n===e-1)&&t.box(a*4.73,r,i,.11,4.9/e,.11,G.brass)}for(let n of[-1,1]){let r=4.73*n;t.rod([r,1+4.94/e,.25],[r,5.94/e,e*.5-.25],.082,G.brass,6),t.rod([r,1+4.68/e,.25],[r,5.68/e,e*.5-.25],.031,G.filament,5)}return t}var Zl=(e,t)=>e+8192*t,Ql=32,$l=class{grid=new Map;add(e,t){let{path:n,dist:r,offset:i}=t;for(let a=1;a<n.length;a++){let[o,s]=n[a-1],[c,l]=n[a],u=r[a]-r[a-1];if(u<=0)continue;let d={line:e,geometry:t,end:a},f=Math.ceil(u/Ql),p=i+5;for(let e=0;e<f;e++){let t=o+(c-o)*e/f,n=s+(l-s)*e/f,r=(c-o)/f,i=(l-s)/f;for(let e=Math.floor((t+Math.min(0,r)-p)/Ql);e<=Math.floor((t+Math.max(0,r)+p)/Ql);e++)for(let t=Math.floor((n+Math.min(0,i)-p)/Ql);t<=Math.floor((n+Math.max(0,i)+p)/Ql);t++){let n=Zl(e,t),r=this.grid.get(n);r?r.at(-1)!==d&&r.push(d):this.grid.set(n,[d])}}}}nearRoute(e,t){let n=Math.max(1,Math.ceil(Math.hypot(e.x-t.x,e.z-t.z)/10));for(let r=0;r<=n;r++){let i=e.x+(t.x-e.x)*r/n,a=e.z+(t.z-e.z)*r/n,o=this.grid.get(Zl(Math.floor(i/Ql),Math.floor(a/Ql)));if(o)for(let{geometry:e,end:t}of o){let[n,r]=e.path[t-1],[o,s]=e.path[t],c=e.dist[t]-e.dist[t-1],l=(o-n)/c,u=(s-r)/c,d=Math.max(0,Math.min(c,(i-n)*l+(a-r)*u));if((i-n-l*d)**2+(a-r-u*d)**2<=(e.offset+7)**2)return!0}}return!1}visit(e,t,n,r,i){let a=this.grid.get(Zl(Math.floor(e.x/Ql),Math.floor(e.z/Ql)));if(a)for(let{line:o,geometry:s,end:c}of a){let{path:a,dist:l,offset:u}=s,[d,f]=a[c-1],[p,m]=a[c],h=l[c]-l[c-1],g=(p-d)/h,_=(m-f)/h,v=(e.x-d)*g+(e.z-f)*_;if(v<-.45||v>h+.45)continue;let y=(e.x-d)*_-(e.z-f)*g;if(Math.abs(y)>u+5)continue;let b=l[c-1]+Math.min(h,Math.max(0,v)),x=l[l.length-1],S=u*Math.sin(Math.min(1,b/12,(x-b)/12)*Math.PI/2),C=n?2.21:1.63,w=n?0:t.x*_-t.z*g;for(let t=1;t>=-1;t-=2){let n=y-t*S;Math.abs(n)>C&&(n*w>=0||Math.abs(n)>C+Math.abs(w)*.85)||Math.abs(e.y-s.height(e.x,e.z))>1.6||r(o,{person:i,reverse:t<0,along:t<0?x-b:b,sideways:n,approach:w,radius:C})}}}};function eu(e,t,n){let r=e.along-t;if(r<.8||r>20)return 1/0;let i=r-4.1,a=Math.min(.85,Math.max(0,i)/Math.max(1,n));return Math.abs(e.sideways)>e.radius&&Math.abs(e.sideways+e.approach*a)>e.radius?1/0:Math.sqrt(12*Math.max(0,i))}var tu=e=>.68-.27*Math.cos(e*Math.PI/12)+.22*Math.exp(-((e-17)**2)/5),nu=class{delays=new Map;lines=[];changed=new Set;yielding=new Map;pedestrians=new $l;mark=(e,t)=>{e.crossings.push(t),this.changed.add(e)};walker(e,t,n=!1,r){this.pedestrians.visit(e,t,n,this.mark,r)}register(e,t,n,r,i){let a={first:this.lines.length+1,drivers:e,length:t,speed:n,dwell:r,crossings:[]};i&&e.length&&this.pedestrians.add(a,i);for(let t of e)this.lines.push(a)}wake(e){let t=this.lines[e-1];t&&this.changed.add(t)}read(e){return this.delays.get(e)}lose(e,t,n){if(!(e>0&&n>0))return;this.wake(e);let r=this.delays.get(e);r?(r.seconds+=n,r.leg=t):this.delays.set(e,{seconds:n,leg:t})}advance(e,t,n,r){if(this.yielding.clear(),!this.changed.size)return;let i=tu(t),a=[...this.changed];this.changed.clear();for(let t of a){let{drivers:a,first:o,length:s,speed:c,dwell:l}=t,u=[];for(let t=0;t<a.length;t++){let n=o+t,[r,,d]=a[t],f=this.read(n),p=Cs(e-(f?.seconds??0),r,s,c,l);d>i&&f?.leg!==p.leg?f&&delete f.pace:u.push({id:n,start:r,leg:p.leg,distance:p.distance,speed:p.speed})}u.sort((e,t)=>e.leg%2-t.leg%2||t.distance-e.distance);let d;for(let i of u){let{id:a,leg:o,start:u}=i,f=this.read(a),p=d;if(d=i,n.has(`road`+a)||i.speed<.1){f&&delete f.pace;continue}let m=Math.min(i.speed,(f?.pace??i.speed)+4*r);if(p&&p.leg%2==o%2&&this.read(p.id)){let e=Math.max(0,p.distance-i.distance-7),t=Math.sqrt(12*e);t+4*r<i.speed&&(m=Math.min(m,t))}for(let e of t.crossings){if(e.reverse!==!!(o%2))continue;let t=eu(e,i.distance,i.speed);t<m&&(m=t,e.person?this.yielding.set(a,e.person):this.yielding.delete(a))}if(m>=i.speed){f&&delete f.pace;continue}this.lose(a,o,r*(1-m/i.speed));let h=this.read(a);h.pace=m,i.distance=Cs(e-h.seconds,u,s,c,l).distance}t.crossings.length=0}}snapshot(){return Array.from(this.delays,([e,t])=>t.pace===void 0?[e,t.seconds,t.leg]:[e,t.seconds,t.leg,t.pace])}static valid(e,t){if(!Array.isArray(e)||e.length>1e5)return!1;let n=new Set;for(let r of e){if(!Array.isArray(r)||r.length!==3&&r.length!==4)return!1;let[e,i,a,o]=r;if(r.length===4&&(typeof o!=`number`||!Number.isFinite(o)||o<0||o>12)||!Number.isSafeInteger(e)||e<1||e>1e6||n.has(e)||!Number.isFinite(i)||i<=0||i>t+.001||!Number.isSafeInteger(a)||a<0||a>2+t/20)return!1;n.add(e)}return!0}restore(e=[]){this.yielding.clear(),this.delays.clear();for(let e of this.changed)e.crossings.length=0;this.changed.clear();for(let[t,n,r,i]of e)this.delays.set(t,{seconds:n,leg:r,pace:i}),i!==void 0&&this.wake(t)}},{sin:ru,cos:iu,PI:au,hypot:ou}=Math;function su(e,t,n,r,i){if(n||r?.terminal&&t>-250)return 56.13+.088*t;let a=r?.surface(e-16e3,t)??-1/0;return Number.isFinite(a)?a:i(e,t)+.09}function cu(e){let t=new Map;function n(n,r){let i=([e,t])=>e===n&&t===r;for(let[n,r,a]of e.roads)if(!(n!==1||r<10||t.has(a))){if(i(a.at(-1)))return{line:a,incoming:a.slice(0,-1)};if(i(a[0]))return{line:a,incoming:a.slice(1).reverse()}}}for(let r of e.bridges){let e=P(r),i=n(r[0],r[1]),a=e.terminal?void 0:n(r[2],r[3]);if(!i||!e.terminal&&!a)continue;let o=[...i.incoming,...e.path()];if(a)o.push(...a.incoming.reverse()),t.set(a.line,{path:[],bridge:e});else for(let e=-248;e<=-224;e+=2)o.push([8*ru(e/60),e]);t.set(i.line,{path:o,bridge:e})}return t}function lu(e,t){let n=new nu,r=73281,i=()=>(r=Math.imul(r,1664525)+0x3c6ef35f>>>0)/4294967296,a=[];function o(e,r,o,s=!1,c){let l=[0];for(let t=1;t<e.length;t++)l.push(l[t-1]+ou(e[t][0]-e[t-1][0],e[t][1]-e[t-1][1]));let u=l.at(-1);if(u<280)return;let d=[];for(let e=i()*o;e<2*u-42;){let t=i(),n=1+ +(i()<.33)+ +(i()<.09);for(let r=0;r<n&&e<2*u-32;r++)d.push([e,i(),t]),e+=16+i()*24;e+=o*(.34+i()*1.12)}let f=s?6.4:7+i()*5,p=s?Io:r*.217;n.register(d,u,f,s?5:3,t?{path:e,dist:l,offset:p,height:(e,n)=>su(e,n,s,c,t)}:void 0),a.push({path:e,dist:l,drivers:d,speed:f,offset:p,market:s,bridge:c})}o(Array.from({length:83},(e,t)=>{let n=t*10-215;return[16e3+8*ru(n/60),n]}),16,148,!0);let s=cu(e);for(let t of[{x:16e3,z:0,roads:e.roads},...e.regions])for(let[e,n,r]of t.roads){let a=s.get(r),c=a?.path??r;e!==1||n<10||c.length<5||o(c.map(([e,n])=>[e+t.x,n+t.z]),a?13:n,a?205:180+i()*320,!1,a?.bridge)}for(let t of e.routes)o(t.line,16,920+i()*1100);let c=new Float32Array(a.reduce((e,t)=>e+t.drivers.length,0)*8),l=new Uint32Array(c.length/8),u=new Float32Array(l.length);function d(e,t,r,i,o,s,d){let f=0,p=0,m=tu(i);for(let{path:i,dist:h,drivers:g,speed:_,offset:v,market:y,bridge:b}of a){let a=h.at(-1);for(let[x,S,C]of g){p++;let g=n.read(p);if(C>m&&!g)continue;let w=Cs(r-(g?.seconds??0),x,a,_,y?5:3);if(C>m&&w.leg!==g?.leg)continue;let T=w.leg%2==0?1:-1,E=T>0?w.distance:a-w.distance,D=0,O=h.length-1;for(;O-D>1;){let e=D+O>>1;h[e]<E?D=e:O=e}let[k,A]=i[D],[j,M]=i[O],N=(E-h[D])/(h[O]-h[D]),P=k+N*(j-k),F=A+N*(M-A);if((P-e)**2+(F-t)**2>780**2)continue;let I=Math.atan2(j-k,M-A),ee=Math.min(1,E/12,(a-E)/12),te=T*v*ru(ee*au*.5),L=P+iu(I)*te,R=F-ru(I)*te,z=I+(T>0?0:au)+(E<a/2?-T:T)*(1-ee)*au*.5,ne=su(L,R,y,b,o);if(d){let e=`road`+p;if(d.visit){d.visit(e,L,ne,R,z,g?.pace??w.speed,0,1,{leg:w.leg,holding:w.holding,boulevard:y,purpose:p%3?`Parcel delivery`:`Passenger shuttle`,destination:T>0?y?`Market`:`District stop`:`Depot`});continue}if(d.claimed?.has(e))continue}let re=ru(z),B=iu(z),ie=y?.088*B:Math.min(.3,Math.max(-.3,(o(L+re*2,R+B*2)-o(L-re*2,R-B*2))*.25));if((L-e)**2+(R-t)**2<130**2){let[e,t]=i[Math.max(0,Math.min(i.length-1,T>0?O+1:D-1))],n=oc(z,Math.atan2(e-P,t-F));u[f/8]=n*Math.max(0,1-Math.abs(h[T>0?O:D]-E)/(_*1.5))}l[f/8]=p,c.set([L,ne,R,z,1,1,1,-3+ie],f),f+=8;for(let e of[-1,1])s(L+re*2.13+B*e*.49,ne+.81+ie*2.13,R+B*2.13-re*e*.49,13,9+S*2.5,7,3.5,z,ie);s(L+re*1.1,ne+1.78+ie*1.1,R+B*1.1,1.8,1.54,.86,.34)}}return f/8}return{instances:c,identities:l,turns:u,update:d,roadClock:n}}var{sin:uu,cos:du,hypot:fu,PI:pu}=Math;function mu(e,t){let n=[],r=[];function i(e,n,i){for(let[a,o,s,,,c]of e){let e=s===`landmark`||s===`crown`||s===`ice`?330:s===`hall`||s===`bell`?105:0;e&&r.push([n+a,t(n+a,i+o)+e*c,i+o])}}i(e.lots,16e3,0);for(let t of e.regions)i(t.lots,t.x,t.z);function a(e,i,a,o,s){let c=[],l=[],u=0;for(let n=0;n<e.length;n++){let[a,o]=e[n],[s,d]=e[(n+1)%e.length],f=fu(s-a,d-o);if(f<.1)continue;let p=t(a,o)+i;for(let e of r){let t=e[0]-a,n=e[2]-o;Math.abs(t)<205&&Math.abs(n)<205&&(p=Math.max(p,e[1]+40-Math.max(0,fu(t,n)-125)*2))}c.push([a,p,o]),l.push(u),u+=f}if(s){let{span:e,radius:t}=s,n=c.reduce((e,t)=>Math.max(e,t[1]),0),r=c[0][1],i=c[Math.round(e/32)][1],a=e+pu*t;for(let t=0;t<c.length;t++){let o=l[t],s=o<a?Math.min(e,o):Math.max(0,e-(o-a));c[t][1]=Math.max(c[t][1],Math.min(n,r+.25*s,i+.25*(e-s)))}}let d=c.length;for(let e of[1,-1])for(let t=0;t<2*d;t++){let n=(e*t+2*d)%d,r=c[n],i=c[(n+e+d)%d];i[1]=Math.max(i[1],r[1]-(s?.span?.26:.42)*fu(r[0]-i[0],r[2]-i[2]))}for(let e=0;e<(s?22:5);e++){let e=c.map((e,t)=>.5*e[1]+.25*(c[(t+d-1)%d][1]+c[(t+1)%d][1]));c.forEach((t,n)=>t[1]=e[n])}n.push({points:c,flight:s,distance:l,length:u,speed:a,count:Math.max(2,Math.round(u/(o*4.25)))})}function o(e,t,n,r,i,o,s){let c=[];for(let a=0;a<256;a++){let o=a*pu/128,s=n*(du(o)+.12*uu(3*o)),l=r*(uu(o)+.09*du(o*2));c.push([e+s*du(i)-l*uu(i),t+l*du(i)+s*uu(i)])}a(c,o,27+o*.06,s)}o(16e3,-1720,760,1180,.41,88,245),o(16100,-1200,2050,1020,-.65,174,415),o(15600,-320,1170,550,.27,76,334);for(let t of e.regions.slice(0,5))o(t.x,t.z,1270,724,t.x*.01,145,420);let s=[[16e3,-1030],...e.regions.slice(0,5).map(({x:e,z:t})=>[e,t])];for(let[e,[t,n,r]]of[[0,1,475],[0,2,745],[0,3,930],[0,4,620],[0,5,370],[1,2,410],[2,3,640],[3,4,495],[4,5,790],[5,1,560]].entries()){let[i,o]=s[t],[c,l]=s[n],u=fu(c-i,l-o),d=(c-i)/u,f=(l-o)/u,p=385+e*39,m=[];function h(e,t){m.push([i+e*d-t*f,o+e*f+t*d])}let g=Math.round(u/32),_=Math.ceil(pu*p/32);for(let e of[1,-1]){for(let t=0;t<g;t++)h(u*(e>0?t/g:1-t/g),p*e);for(let t=0;t<_;t++){let n=t*pu/_;h((e>0?u:0)+e*p*uu(n),e*p*du(n))}}a(m,r,72+e%3*7,3450,{start:t,end:n,span:u,radius:p})}function c(e,t){let{points:n,distance:r,length:i}=e;t=(t%i+i)%i;let a=0,o=n.length;for(;o-a>1;){let e=a+o>>1;r[e]<=t?a=e:o=e}let s=n[a],c=n[o%n.length],l=(t-r[a])/((r[o]??i)-r[a]);return[s[0]+(c[0]-s[0])*l,s[1]+(c[1]-s[1])*l,s[2]+(c[2]-s[2])*l]}return{paths:n,sample:c,count:n.reduce((e,t)=>e+t.count,0)}}function hu(e,t,n,r,i=!1){let a=mu(t,n),o=55.4,s=a.paths.find(e=>e.flight?.start===0&&e.flight.end===1),c=12500;function l(e,t=!1){let n=t?s:a.paths[0],r=(t?c:o)+n.speed*e,[i,l,u]=a.sample(n,r),[d,,f]=a.sample(n,r+18),[p,,m]=a.sample(n,r-18);return[i,l,u,Math.atan2(d-p,f-m)]}let u=[];function d(e,t,n){for(let[r,i,a,o,s]of e){let e=(a===`home`?12:a===`block`?20:47)*s,c=r+t+Math.sin(o)*e,l=i+n+Math.cos(o)*e;u.push(c,4.6,l,a===`home`?1:1.7)}}d(t.lots,16e3,0);for(let e of t.regions)d(e.lots,e.x,e.z);for(let{line:e}of t.routes)for(let t=0;t<e.length;t+=3){let[n,r]=e[t];u.push(n,5,r,.72)}let f=Mt(e,r,i),p=[],m=[],h=[],g=[],_,v=!0;function y(e){if(e.length!==h.length)throw Error(`Street lamp registration mismatch`);_=e;for(let t=0;t<e.length;t++){let n=h[t],r=g[t],i=e[t]?0:r;m[n]!==i&&(m[n]=i,v=!0)}}function b(e,t,n,r,i=0,a=!1){m.push(e,t,n,i?32+i:r*.14),p.push(e,t,n,r),a&&(h.push(m.length-1),g.push(m[m.length-1]))}let x=new Float32Array(u.length+8*a.count),S=new Float32Array(512),C=0;function w(e,t,n,r){if(C>=S.length)return;let i=r===`red`,a=r===`blue`;S.set([e,t,n,i?-2:a?-3:-4],C),C+=4,f.add(e,t+.12,n,17,i?63:a?2:32,i?1.6:a?10:39,i?1:a?76:47)}let T=e.createBuffer({size:(x.length+4*lt+S.length)*4,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST}),E=0,D=new Uint32Array(a.count),O=new Float32Array(a.count*8),k=new Float32Array(D.length);function A(r,i,l,d,g,y,b=1e3,S){if(g){for(let e=0;e<u.length;e+=4){let t=u[e],r=u[e+2];(!S||S(t,r))&&x.set([t,n(t,r)+u[e+1],r,u[e+3]],e)}e.queue.writeBuffer(T,0,x,0,u.length)}(g||v)&&!y?.visit&&(v&&f.fixtures(p,m),v=!1,e.queue.writeBuffer(T,u.length*4,new Float32Array(m))),y?.visit||f.begin(r,i,l);let w=f.add,A=u.length,j=0,M=0;for(let e of a.paths)for(let n=0;n<e.count;n++,M++){let u=(e===s?c:o)+(n+(e===s&&n===0?0:.35*Math.sin(M*45.1)))*e.length/e.count,f=e.length/(e.flight?2:4),p=Cs(d,u,f,e.speed,e.flight?12:6),m=p.leg*f+p.distance,[h,g,_]=a.sample(e,m),v=(h-r)**2+(_-l)**2+(g-i)**2;if(v>24e3**2)continue;let[S,C,T]=a.sample(e,m+4),E=Math.atan2(C-g,4),N=Math.atan2(S-h,T-_);if(y){let n=`air`+M;if(y.visit){if(v<b**2){let r=e.flight?p.leg%2==0?e.flight.end:e.flight.start:void 0;y.visit(n,h,g,_,N,p.speed,0,1,{leg:p.leg,holding:p.holding,purpose:e.flight?`Intercity express`:`Air mail`,destination:r===void 0?`Relay `+(1+(p.leg%4+4)%4):r===0?`Crown`:t.regions[r-1].name})}continue}if(y.claimed?.has(n))continue}for(let e of[-1,1]){let[t,n,r]=Se(h,g,_,N,e,E);x.set([t,n,r,-1],A),A+=4,v<160**2&&w(t-.26*Math.sin(N),n,r-.26*Math.cos(N),5,1.1,6.7,14)}if(v<850**2){if(v<130**2){let[t,,n]=a.sample(e,m+e.speed*1.35);k[j/8]=oc(N,Math.atan2(t-h,n-_))}D[j/8]=M,O.set([h,g,_,N,1,E-1,1,.72],j),j+=8,w(h+Math.sin(N)*1.09,g+2.45,_+Math.cos(N)*1.09,4.5,3.2,1.86,.92),w(h,g-.18,_,20,6,37,78,`down`)}}if(y?.visit)return 0;C=0,E=(A+p.length)/4;let N=A-u.length;N&&e.queue.writeBuffer(T,(u.length+p.length)*4,x,u.length,N);let P=0;for(let e=0;e<p.length;e+=4){if(e+3===h[P]){let e=_?.[P];if(P++,e)continue}let t=p[e+3];w(p[e],p[e+1],p[e+2],t===9?8:16,t,t*.52,t*.22,void 0,0,!1,!0)}for(let e=0;e<u.length;e+=4)Math.abs(x[e]-r)<135&&Math.abs(x[e+2]-l)<135&&w(x[e],x[e+1],x[e+2],11,11,5.1,1.8);return j/8}return{buffer:T,follow:l,fixture:b,street:y,emit:f.add,footprint:f.footprint,interior:f.interior,walker:f.walker,snowContact:f.snowContact,vehicle:f.vehicle,signal:w,upload(){f.upload(),C&&e.queue.writeBuffer(T,E*16,S,0,C)},dynamic:f.buffer,bodies:O,identities:D,turns:k,update:A,draw(e){e.setVertexBuffer(0,T),e.draw(24,E+C/4)}}}function gu(e,t){let n=new Map,r=new Uint16Array(12288),i=(e,t)=>e+64+(t+48)*128;function a(e,t,r,a,o){let s=o+8;for(let c=Math.floor((Math.min(t,a)-s)/1024);c<=Math.floor((Math.max(t,a)+s)/1024);c++)for(let l=Math.floor((Math.min(e,r)-s)/1024);l<=Math.floor((Math.max(e,r)+s)/1024);l++){let s=i(l,c);n.has(s)||n.set(s,[]),n.get(s).push([e,t,r,a,o])}}for(let e of[{...t.plan,x:16e3,z:0},...t.plan.regions])for(let[,t,n]of e.roads)for(let r=1;r<n.length;r++){let[i,o]=n[r-1],[s,c]=n[r];a(i+e.x,o+e.z,s+e.x,c+e.z,t)}for(let e of t.plan.routes)for(let t=1;t<e.line.length;t++)a(...e.line[t-1],...e.line[t],16);let o=4128,s=new Uint8Array(o*258*Math.ceil((1+n.size)/16)),c=0;for(let[e,t]of n){let n=++c;r[e]=n;let i=n%16*258+Math.floor(n/16)*o*258,a=(e%128-64)*1024-2,l=(Math.floor(e/128)-48)*1024-2;for(let[e,n,r,c,u]of t){let t=r-e,d=c-n,f=1/(t*t+d*d||1),p=u*.5+2,m=Math.max(0,Math.ceil((Math.min(e,r)-p-a)/4)),h=Math.min(257,Math.floor((Math.max(e,r)+p-a)/4)),g=Math.max(0,Math.ceil((Math.min(n,c)-p-l)/4)),_=Math.min(257,Math.floor((Math.max(n,c)+p-l)/4));for(let r=g;r<=_;r++){let c=l+4*r-n;for(let n=m;n<=h;n++){let l=i+r*o+n;if(s[l]===255)continue;let u=a+4*n-e,m=Math.min(1,Math.max(0,(u*t+c*d)*f)),h=u-m*t,g=c-m*d,_=h*h+g*g;if(_>=p*p)continue;let v=Math.min(1,(p-Math.sqrt(_))*.25);s[l]=Math.max(s[l],Math.round(255*v))}}}}function l(t,n,r=1){let i=[n,t.length/n/r],a=e.createTexture({size:i,format:r===2?`rg8unorm`:t.BYTES_PER_ELEMENT===1?`r8unorm`:`r16uint`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST});return e.queue.writeTexture({texture:a},t,{bytesPerRow:r*n*t.BYTES_PER_ELEMENT},i),a.createView()}return{views:[l(s,o),l(r,128),l(t.forest,4096,2)],blocked(e,t){let n=Math.floor(e/1024),a=Math.floor(t/1024),c=r[i(n,a)];if(!c)return!1;let l=c%16*258+Math.floor(c/16)*o*258+1+o+Math.floor((e-n*1024)/4)+Math.floor((t-a*1024)/4)*o;return s[l]+s[l-1]+s[l+1]+s[l-o]+s[l+o]>8}}}var{sin:_u,cos:vu,PI:yu,hypot:bu}=Math,xu=2*yu;function Su(){let e=new K,t=e=>[e*.4,6.5+e*e*.004,0];for(let n=-25;n<25;n++){e.rod(t(n),t(n+1),.09,G.fir);let[r,i]=t(n);e.cone(r,i-.19,0,.065,.085,.16,n%5?G.light:G.berry,5)}return e.star(5.88,.65,0,0,G.star),e}function Cu(e,t,n,r,i=r,a=!1,o){let s=new ys,c=a&&n===0,l=a?new S:void 0,u=1,d=new Float32Array(8192);function f(e){let t=Lr.get(e.points)?.vertices??e.points;for(let e=3;e<t.length;e+=6){let n=t[e];if(n<=-1e4)continue;let r=Math.floor(n)%100;if(n===185||n>=1355||r===24||r===27||r>=60&&r<=63||r>=94&&r<=97||Math.floor(n)%1e3==121||Math.floor(n)%1e3==124)return!1}return!0}function p(e,t){if(!o)return`city`;let n=t?`foliage`:`building`,r=o[n],i=Lr.get(e.points)?.vertices??e.points;for(let e=3;e<i.length;e+=6)if(!r.has(i[e]))return`city`;return n}let m=e=>({interior:!!o&&Rt(Lr.get(e.points)?.vertices??e.points,o.interior),vehicle:!!o&&zt(Lr.get(e.points)?.vertices??e.points,o.vehicle),opaque:a&&f(e),character:$r.has(e),panes:n?Ei(e.glazing?.points):void 0,main:new xs,reflected:new xs,near:new xs,radius:Math.max(bs(e.points),e.glazing?bs(e.glazing.points):0)}),h=new WeakMap,_,v=new Di,y=new Set;function b(e){y.delete(e);for(let t of new Set([e.vertices,e.index,e.depth,e.instances,e.glass,e.main.buffer,e.near.buffer,e.reflected.buffer]))t?.destroy()}let x=0;function C(t,n,r=!1,i=!1){let o=t=>{let n=_n(t.length*4);return e.queue.writeBuffer(n,0,new Float32Array(t)),n},s=$r.get(t),l=new Float32Array(n*8),u=t.glazing?.points,d=u?.[3],f={changing:!1,cloud:d===1134||d===1135||c&&d===1138,fixed:i,previous:0,dirty:!0,...m(t),...Gr(e,t.points,i),glass:u?.length?o(u):void 0,instances:_n(l.byteLength),g:(u?.length??0)/6,count:0,rows:l},p=h.get(t);return p&&b(p),h.set(t,f),y.add(f),(e,t,i=!1,o=0,c=1,u)=>{if(f.count>=n)return;let d=f.count++*8;if(l.set(e,d),N&&r?l[d+4]=-4096-e[4]:N&&t!==void 0&&(i?N.walker(t,l,d,o):l[d+4]=N.record(t,l,d)),s&&(i||e[6]>=0))return u===void 0?un.animate(s,l,d,x,t):l[d+6]=u,a&&c!==1&&(f.changing=!0,l[d+5]=8+c),l[d+6]}}let w,T,E=0,D=0,O,k,A,j,M,N=n?fc(e):null,P=zl(e,t),F=$c(e),{views:I,blocked:ee}=gu(e,t),te=118,L=()=>(te=Math.imul(te,1664525)+0x3c6ef35f>>>0)/4294967296,R=document.createElement(`canvas`);R.width=2048,R.height=1536;let z=R.getContext(`2d`);z.fillRect(0,0,2048,1536),z.setTransform(.25,0,0,.25,1024.5,1024.5),z.globalCompositeOperation=`lighter`;function ne(e,t,n){let r=z.createRadialGradient(e,t,0,e,t,n);r.addColorStop(0,`#0000ee`),r.addColorStop(1,`#00000000`),z.fillStyle=r,z.fillRect(e-n,t-n,2*n,2*n)}function re(e,t,n,r,i=10){z.strokeStyle=`#ff0000`,z.lineWidth=i,z.beginPath(),z.moveTo(e,t),z.lineTo(n,r),z.stroke()}let B=new Map,ie=new Set,ae=new Map,oe=new Map,se=new Map;function V(e,r,i,a=1,o=0,s=t.get(r,i),c=a,l=0,u=34e3,d=L()){if(typeof e==`string`){let t=Dl(e,c),f=e===`exchange`&&li(r+16e3,i),p=e+t+(f?`/hospital`:``),m=oe.get(p);if(!m){m=Ol(e,t);let n=Li(e,t,f);Ii(n,m.body,!0),f&&mi(m.body,m.street,n),ae.set(m.body,n),oe.set(p,m);for(let e of Object.values(m))ie.add(e);se.set(m.street,14.05)}let h=Math.max(.87,Math.min(1.12,a));V(m.body,r,i,a,o,s,h,l,u,d),V(m.ribs,r,i,a,o,s,h,0,[240,510,810][n],d),V(m.street,r,i,a,o,s,h,0,[86,153,220][n],d)}else ce.has(e)&&(c=Math.max(c,.78)),e===_e&&(c=Math.max(c,.76)),B.has(e)||B.set(e,{data:[],min:l,max:u}),B.get(e).data.push(r+16e3,s,i,o,a,c,a,d)}let ce=new Map,le=t.plan.lots.filter(e=>e[2]===`crown`).sort((e,t)=>t[5]-e[5])[0],ue;function de(e,t=!1,n=0){let{body:r,trim:i}=Yl(e,t,n?ns(n,!0,0).at(-1).y/n:void 0,n);return ce.set(r,i),r}let fe=[0,1,2].map(e=>de(e)),pe=de(0,!0,le?.[5]),me=`works`,he=`terrace`,ge=ot(),_e=ge.frame,ve=`exchange`,H=$s(),ye=$s(!0);for(let e of t.crossings)for(let t=0;t<e.count;t++){let{x:n,z:r,terminal:i,scale:a}=e.placement(t),o=i?ye:H;V(o.body,n,r,1,e.yaw,33);let s=B.get(o.body).data;s[s.length-2]=a}for(let e of[H,ye]){let t=B.get(e.body);t&&(B.set(e.trim,{data:t.data.slice(),min:0,max:[235,560,1100][n]}),B.set(e.fine,{data:t.data.slice(),min:0,max:[95,177,290][n]}))}let be=Ue(),xe=[He(!0),He(!1),He(!1,`hospital`),He(!1,`police`),He(!1,`fire`)],Se=Ue(!1),U=Ne(),W=c?128:320,Ce=c?160:[190,410,750][n];[1700,2900,4800][n];let we=[je(2,!0,!0),je(3,!0,!0)],Te=Array.from({length:6},(e,t)=>je(t,!0)),Ee=Te.map((e,t)=>je(t,!1));function Oe(e,n,r,i){let a=Math.floor(L()*6),o=t.get(e,n),s=L(),c=i??.87+.19*L();V(Te[a],e,n,c,r,o,Math.max(.98,c),0,W,s),V(Ee[a],e,n,c,r,o,Math.max(.98,c),W,34e3,s),ne(e,n,16)}let ke=ml(n),Ae=[ke],Fe=ke.body,Ie=Pe(),Le=Su(),Re=Me(!0,!0);z.lineCap=`round`;for(let[e,n,r]of t.plan.roads)if(e)for(let i=1;i<r.length;i++){let[a,o]=r[i-1],[s,c]=r[i];if(re(a,o,s,c,n),e<=2&&i%2==1){let e=Math.atan2(s-a,c-o),r=(i%4==1?1:-1)*(n*.5-.72),l=o-r*_u(e),u=a+r*vu(e);l>=-250&&l<=640&&Math.abs(u-Po(l))<5.2&&(u=Po(l)+(u<Po(l)?-7.65:7.65)),V(Ie,u,l,1.12,e+(r>0?yu:0),t.get(u,l),1.12,0,700)}}for(let[e,n,r,i,a,o,s,c]of t.plan.lots){if(r===`home`||r===`block`){let t=(r===`home`?13.1:20.5)*a+6;re(e,n,e+_u(i)*t,n+vu(i)*t,r===`home`?3:7)}if(r===`home`){Oe(e,n,i,a);continue}let l=t.plan.names[c],u=r===`crown`?e===le[0]&&n===le[1]?pe:ue??=de(0,!0):r===`ice`?fe[Math.floor(L()*3)]:r===`hall`?_e:r===`bell`?Fe:l===`Larchport`&&s<=3?me:l===`Emberfall`||s===4?he:ve;V(u,e,n,a,i,t.get(e,n),u===Fe?Math.max(.76,o):o),ne(e,n,(r===`ice`||r===`crown`||r===`hall`?68:r===`bell`?18:31)*a)}let Be=No();for(let e of Vo)for(let t of[-1,1]){let n=e+t*5.5;V(Be,Po(n)+t*4.56,n,1,Math.atan(8/60*vu(n/60)),Fo(n)+.15,1,0,185,.25)}let We=Bo();V(We,0,0,1,0,0);for(let e=-234;e<624;e+=19){let n=Po(e);for(let r of[-1,1]){if([-250,-85,95,270,494,630].some(t=>Math.abs(t-e)<17))continue;let i=n+r*(e>180&&e<350?38:16);if(e>352&&e<474){let t=r<0?2:3,n=L();V(we[t-2],i,e,1,-r*yu/2,Fo(e),1,0,W,n),V(Ee[t],i,e,1,-r*yu/2,Fo(e),1,W,34e3,n),V(xe[r>0&&e===450?4:r>0&&e===431?2:r>0&&e===393?3:(Math.floor(e/19)+ +(r>0))%2],i-r*(5.2+t*.8+.38),e,1,-r*yu/2,Fo(e),1,0,260,((e-355)/19*2+ +(r>0))/16),L(),ne(i,e,17)}else e===298&&r===-1?V(Fe,i,e,1,yu/2):e===336&&r===1?V(Re,n+12,e,1.36):e>-80?Oe(i,e,-r*yu/2):(V(ve,i*1.5,e,.65,yu/2),e===-120&&V(Ve(r<0),i*1.5,e,.65,yu/2,t.get(i*1.5,e),.87,0,195,0));if(e!==374||r<0){let t=r>0&&e===393?e:r<0&&e===-25?e-5:r<0&&e===-120?e+10:e+5;V(Ie,Po(t)+r*6,t,1,r>0?yu:0,Fo(t),1,0,700)}}e>350&&e<600&&e%38==32&&V(Le,n,e,1,0,Fo(e),1,0,420)}let Ge=new Set,Ke=(e,t)=>Math.floor(e/12)+16384*Math.floor(t/12);function Je(e,t,n){for(let r=-n;r<=n;r+=10)for(let i=-n;i<=n;i+=10)Ge.add(Ke(e+r,t+i))}for(let[e,n,r,,i]of t.plan.lots)Je(e+16e3,n,i*(r===`home`?12:r===`block`?21:48));let Xe=vs();for(let e of P.plazas.paving)for(let t=1;t<e.length;t++){let[n,r]=e[t-1],[i,a]=e[t];re(n-16e3,r,i-16e3,a,e.length===2?10:13),Je(n,r,9)}for(let{x:e,z:r,yaw:i,kind:a}of P.plazas.stands){let o=Xe[a],s=t.get(e-16e3,r);V(o.f,e-16e3,r,1,i,s,1,0,[180,340,540][n],.5);let c=a===3?[18,36,62][n]:[45,92,155][n];o.detail&&V(o.detail,e-16e3,r,1,i,s,1,0,c,.5),o.far&&V(o.far,e-16e3,r,1,i,s,1,c,[180,340,540][n],.5),Je(e,r,6)}let Ze=new Map,Qe=de(0,!0),$e=ot(!0),q=$e.frame;function et(e,t){if(e===`aurora`)return Qe;if(e===`zenith`)return q;let r=e+t,i=Ze.get(r);if(i)return i;let a=yl(e,t,n);return Ae.push(a),Ze.set(r,a.body),a.body}for(let e of t.plan.regions){let{style:t}=e;for(let[n,i,a,o,s,c,,l]of e.lots){let u=e.x+n,d=u-16e3,f=e.z+i,p=r(u,f);if(Je(u,f,s*(a===`home`?13:a===`block`?21:49)),a===`home`){let e=Math.floor(L()*6),t=L();V(Te[e],d,f,s,o,p,Math.max(.98,c),0,W,t),V(Ee[e],d,f,s,o,p,Math.max(.98,c),W,34e3,t)}else if(a===`landmark`){let e=t===`aurora`?c*(l?.88:1.52):c*(l?1:1.49);V(et(t,!l),d,f,s,o,p,t===`aurora`||t===`zenith`?e:s,0,32e3)}else if(a===`bell`)V(Fe,d,f,s,o,p,Math.max(.76,c));else{let e=L();V(t===`forge`?me:t===`aurora`?e<.65?he:ve:t===`zenith`?e<.62?ve:me:t===`keep`?e<.48?ve:he:e<.18?ve:me,d,f,s,o,p,c*(t===`aurora`?1.51:1))}}}if(t.plan.lake)for(let[e,n]of t.plan.lake.islands){let i=t.plan.lake.x+e,a=t.plan.lake.z+n;V(_e,i-16e3,a,.86,0,r(i,a)),Je(i,a,43)}let tt=[917,58196,456723].map(e=>{let t=new K;return{near:Me(!0,!1,e,t),mid:Me(!1,!1,e),snow:t}}),nt=tt[0].mid,rt=new Set(tt.flatMap(e=>[e.near,e.snow])),st=[],ct=new Set(tt.flatMap(e=>[e.near,e.mid,e.snow])),lt=[39,65,92][n],ut=[18,31,48][n],dt=e=>lt*Math.min(1.4,Math.max(1,e/1.35)),ft=[],pt=0,mt=!1,ht=e=>Math.floor(Math.abs(e)*13)%tt.length,gt=(e,t)=>e*(.93+.198*vu(t*3));function _t(e,n,r,i,a){let o=pt++,s=ft[o];if(s&&s[0]===e&&s[1]===n-1&&s[2]===r&&s[3]===i&&s[5]===a)return;let c=gt(a,i);ft[o]=[e,n-1,r,i,c,a,c,1+js(t,e,r),ht(i),dt(a)],mt=!0}let vt=[9,12,15][n];function yt(e,t,n){for(let e of ct)Et.get(e).length=bt.get(e)??0;for(let r of[st,ft])for(let i of r){let[r,a,o,s,c,l,,d,f,p]=i,m=p<=vt?p:p*u,h=tt[f],g=bu(e-r,n-o,Math.max(0,a-t,t-a-13*l)),_=Math.min(22,Math.max(4,m*.24)),v=g<m+3.1,y=g>m-_-3.1;if(y&&Et.get(h.mid).push(r,a,o,s,c,l,v?-4096-m:c,d),!v)continue;let b=y?-4096+m:c;Et.get(h.near).push(r,a,o,s,c,l,b,d),d<1.96&&g<ut+4+c*4.9&&Et.get(h.snow).push(r,a,o,s,c,l,b,d)}}let bt=new Map,xt=new Set(tt.map(e=>e.mid)),St=Al(),Ct=jl(),wt=[Yc(!1),Yc(!0)],Tt=[...wt,Ct,St,...rt,...xt,U,be,Se],Et=new Map(Tt.map(e=>[e,[]])),Dt=new Map;function Ot(e,n){let r=e-16e3;return!Ge.has(Ke(e,n))&&!ee(e,n)&&!(Math.abs(r)<48&&n>-1550&&n<670)&&t.get(r,n,3)<=.01&&t.lakeAt(e,n,3)<=.01}function kt(e,n){let r=e+n*1024,i=Dt.get(r);if(i)return i;let a=(Math.imul(e,73856093)^Math.imul(n,19349663)^547)>>>0,o=()=>(a=Math.imul(a,1664525)+0x3c6ef35f>>>0)/4294967296,s=[];for(let r=0;r<24;r++)for(let i=0;i<24;i++){let a=e*288+12*(i+o()),c=n*288+12*(r+o());if(o()>=As(t,a,c)||!Ot(a,c))continue;let l=js(t,a,c),u=.76+1.32*o();s.push(a,c,u,o()*xu,o()<.19*l*l?o():1+l,o()),(jo(a,c)||qi(a,c)||Xi(a,c)||ga(a,c)||Sa(a,c)||Fa(a,c)||Ja(a,c)||$a(a,c)||Hi(a,c)||no(a,c)||oo(a,c)||uo(a,c)||Co(a,c)||Do(a,c))&&(s.length-=6)}return i=new Float32Array(s),Dt.set(r,i),i}let At=new Map;Te.forEach((e,t)=>{let n=B.get(e)?.data??[];for(let e=0;e<n.length;e+=8){let r=Math.floor(n[e]/128)+Math.floor(n[e+2]/128)*2048,i=At.get(r)??[];i.push([n[e],n[e+2],n[e+3],n[e+4],n[e+7],De(t).d]),At.set(r,i)}});function jt(e,i){let a=[95,148,205][n];for(let n=Math.floor((i-a)/128);n<=Math.floor((i+a)/128);n++)for(let o=Math.floor((e-a)/128);o<=Math.floor((e+a)/128);o++)for(let[s,c,l,u,d,f]of At.get(o+2048*n)??[]){if((e-s)**2+(i-c)**2>a**2)continue;let n=vu(l),o=_u(l);function p(a,u,f,p,m,h,g=0){let _=s+n*u+o*f,v=c+n*f-o*u;if(!P.clear(_,v,Math.max(p,h)*(a===St?1.63:1))||Math.abs(_-16e3-Po(v))<11&&v>-250&&v<640)return;let y=r(_,v);if(y<=14||t.get(_-16e3,v,3)>.01||t.lakeAt(_,v,3)>.01)return;if(a===Ct){let e=js(t,_,v);if(m*=Math.max(0,1-e*2.3),m<.054)return}let b=Et.get(a);if(!(b.length>=65536))return a===nt&&bu(e-_,i-v)<vt+36?st.push([_,y-.14,v,l+g,p,m,h,1+d,0,vt]):b.push(_,y-(a===nt?.14:0),v,l+g,p,m,h,a===nt?1+d:d),!0}for(let e of[-1,1]){let t=(d+(e+1)*.17)%1,n=f*u+3.45+t*1.6,r=e*(4.42+d*.93);if(d<.78&&p(St,r,n+1.38,.97,1,.97)&&(p(St,r+e*1.49,n-.11,.97,1,.97,yu/2),p(Ct,r+e*1.64,n-.12,.78,.38+d*.17,1.67)),p(Ct,r,n+1.48,1.78,.27+t*.19,.62,.09*e),p(Ct,e*2.65,n-.9,.66,.29+d*.27,1.26,.15*e),p(Ct,e*3.15,f*u+.74,1.34,.47+d*.16,.76),t<.83){let i=.15+.19*t;p(nt,r+e*.28,n-.48,i*1.27,i,i*1.27,t*5),p(nt,r-e*.83,n+.12,.145,.113,.145,d*3)}}}}let Mt=new WeakMap;function Nt(e,t,i){let a=new Set,o=[1650,2420,3200][n],s=Math.ceil(o/288)+1;for(let e of Et.values())e.length=0;st.length=0,jt(e,t),F.begin(e,t);for(let c=-s;c<=s;c++)for(let l=-s;l<=s;l++){if(c*c+l*l>s*s)continue;let u=Math.floor(e/288)+c,d=Math.floor(t/288)+l;a.add(u+d*1024);let f=kt(u,d),p=Mt.get(f);(!p||i?.(u*288+144,d*288+144,145))&&(p=new Float64Array(f.length/6).fill(NaN),Mt.set(f,p));for(let i=0;i<f.length;i+=6){let a=f[i],s=f[i+1],c=f[i+2],l=f[i+4],u=bu(e-a,t-s),d=o*(.67+.33*f[i+5]);if(u>d+33)continue;let m=u*(.89+.24*f[i+5]),h=ht(f[i+3]),g=tt[h],_=l<1?u<Ce?be:Se:m<[115,193,295][n]?g.mid:U,v=Et.get(_),y=i/6;Number.isNaN(p[y])&&(p[y]=r(a,s));let b=p[y];if(b>14){let o=gt(c,f[i+3]),p=dt(c)/(.89+.24*f[i+5]);if(l>=1&&u<p+36)st.push([a,b-1,s,f[i+3],o,c,o,l,h,p]);else if(l<1&&u>=Ce-18-33&&u<=Ce+33)Et.get(be).push(a,b-1,s,f[i+3],o,c,-8192+Ce,l),Et.get(Se).push(a,b-1,s,f[i+3],o,c,-8192-Ce,l);else{let e=u>d-97?-16384-d:o;v.push(a,b-1,s,f[i+3],o,c,e,l)}if(u<156&&F.add(a,s,o),u<[64,95,124][n]&&l>=1){let e=Math.max(0,1-(l-1)*1.94),t=f[i+5],c=f[i+3];for(let i=0;i<3;i++){let l=c+2.4*i,d=o*(.62+1.51*i),f=a+vu(l)*d,p=s+_u(l)*d;if(jo(f,p)||qi(f,p)||Xi(f,p)||ga(f,p)||Sa(f,p)||Fa(f,p)||Ja(f,p)||$a(f,p)||Hi(f,p)||no(f,p)||oo(f,p)||uo(f,p)||Co(f,p)||Do(f,p)||!Ot(f,p)||!P.clear(f,p,2))continue;let m=r(f,p);if(m<=14)continue;let h=Math.abs(r(f+1,p)-r(f-1,p))+Math.abs(r(f,p+1)-r(f,p-1)),g=o*(.73+.32*_u(l*7)),_=g*e*(.17+.11*t);if(_>.08&&h<.65*_/g&&Et.get(Ct).length<65536&&Et.get(Ct).push(f,m-.04,p,l,g,_,.79*g,t),i===0||t>.42||u>[44,62,87][n])continue;let v=.56+1.09*t+.31*vu(l),y=wt[+(t<.124)];Et.get(y).push(f,m-.03,p,l,v,v,v,t)}}if(l<1||f[i+5]>.32||u>[195,331,505][n]+43)continue;let m=f[i+3];for(let o=0;o<3;o++){let c=(f[i+5]*27.3+o*.395)%1,d=[195,331,505][n]*(.41+.59*c);if(u>d+43)continue;let p=m+(o-1)*.61,_=4.2+4*c,v=a+_*vu(p),y=s+_*_u(p);if(jo(v,y)||qi(v,y)||Xi(v,y)||ga(v,y)||Sa(v,y)||Fa(v,y)||Ja(v,y)||$a(v,y)||Hi(v,y)||no(v,y)||oo(v,y)||uo(v,y)||Co(v,y)||Do(v,y)||!Ot(v,y))continue;let b=r(v,y);if(b<=14)continue;let x=.14+.42*c*c;u<156&&F.add(v,y,x*1.34);let S=b-x*.67,C=x*1.34,w=bu(e-v,t-y);w<vt+36?st.push([v,S,y,p,C,x,C,l,h,vt]):Et.get(w<76?g.mid:U).push(v,S,y,p,C,x,-16384-d,l)}}}}for(let e of ct)bt.set(e,Et.get(e).length);for(let e of Dt.keys())a.has(e)||Dt.delete(e)}let Pt=new Set,Ft=new Set,It=new Set;for(let e of[...Te,...we])It.add(e);for(let{ribs:e,street:t}of oe.values())It.add(e),It.add(t);for(let{trim:e,street:t}of Ae)It.add(e),It.add(t);for(let e of ce.values())It.add(e);for(let e of Ee)Ft.add(e);if(c)for(let[e,t]of Ee.entries()){let n=B.get(t);if(!n)continue;let r=je(e,!1,!1,!0);B.set(r,{data:n.data.slice(),min:350,max:n.max}),n.max=350,It.add(t),Ft.add(r)}let Lt=c?48:[62,89,122][n];function Bt(e,t,r=!1,i=Lt){if(!t.length)return;let{shell:a,detail:o}=e;i<1600&&It.add(a),It.add(o),a.room=e,Pt.add(a),B.set(a,{data:t,min:0,max:i}),o.points.length&&B.set(o,{data:t.slice(),min:0,max:Math.min(i,c?36:[44,66,93][n])}),r&&(ie.add(a),ie.add(o))}for(let[e,t]of ae){let n=B.get(e);n.min=Lt,Ft.add(e);let r=t.purpose===`Toy works`?n.data.findIndex((e,t)=>t%8==0&&e===15127&&n.data[t+2]===-309.5):-1;if(r<0)Bt(t,n.data.slice(),!0);else{let i=()=>{let n=Li(`works`,Math.round((t.top-4.95)/3.7));return Ii(n,e,!0),n};Bt(t,n.data.slice(0,r),!0);let a=i();pa(a),Bt(a,n.data.slice(r,r+8),!0),Bt(i(),n.data.slice(r+8),!0)}}for(let[e,t]of[...Te,...we].entries()){let r=B.get(t);if(!r)continue;let i=e>=Te.length,a=i?e-Te.length+2:e,{w:o,d:s,h:c}=De(a),l=new K;Ft.add(l),It.add(l),l.box(0,.5,0,2*o,c-.5,2*s,G.house),B.set(l,{data:r.data.slice(),min:Lt,max:W});for(let e of[!1,!0]){let n=[];for(let t=0;t<r.data.length;t+=8)r.data[t+7]>.5===e&&n.push(...r.data.slice(t,t+8));if(!n.length)continue;let o=Fi(a,i,e);Ii(o,t,!1),o.shell.residence=t.residence,Bt(o,n)}let u=kl(a,i);It.add(u),B.set(u,{data:r.data.slice(),min:0,max:[64,116,178][n]}),i||se.set(u,De(a).d+1.43)}for(let[e,t]of ce){let r=B.get(e);if(r){let t=new Map;for(let e=0;e<r.data.length;e+=8){let n=r.data[e+5],i=n>1.2?1/n:1;t.has(i)||t.set(i,[]),t.get(i).push(...r.data.slice(e,e+8))}for(let[n,i]of t){let t=Ri(`spire`,19,n);t.crystalVariant=Math.max(0,fe.indexOf(e)),t.tower=e===pe||e===ue||e===Qe?`central`:`leaning`,Bt(t,i,!1,r.max)}}r&&B.set(t,{data:r.data.slice(),min:0,max:[350,840,1600][n]})}for(let[e,t]of Et)B.set(e,{data:t,min:0,max:1/0});for(let{body:e,trim:t,street:r,ceiling:i}of Ae){let a=B.get(e);a&&(Bt(Ri(e===Fe?`bell`:`chamber`,i),a.data.slice(),!1,a.max),B.set(t,{data:a.data.slice(),min:0,max:e===Fe?[220,440,800][n]:[620,1250,2400][n]}),B.set(r,{data:a.data.slice(),min:0,max:[96,176,285][n]}))}for(let{frame:e,inside:t,detail:r,distant:i}of[ge,$e]){let a=B.get(e);if(!a)continue;let o=at[n];It.add(t),Ft.add(i),It.add(r),t.room=Bi(t,e===q),Pt.add(t),B.set(t,{data:a.data.slice(),min:0,max:o}),B.set(r,{data:a.data.slice(),min:0,max:[151,290,484][n]}),B.set(i,{data:a.data.slice(),min:o,max:a.max})}let Vt=new Map,Ht=B.get(q)?.data??[];for(let e=0;e<Ht.length;e+=8){let[t,r,i,a,o,s,,c]=Ht.slice(e,e+8),l=s/o,u=Vt.get(l);u||(u=it(l),Vt.set(l,u)),V(u.frame,t-16e3,i,o,a,r,o,0,32e3,c),V(u.trim,t-16e3,i,o,a,r,o,0,[151,290,484][n],c)}let Ut=_a();B.set(Ut,{data:ma.z.flatMap((e,t)=>[ma.x,ma.y,e,t*Math.PI,1,1,1,.18]),min:0,max:2100});let Wt=Ma(),Gt=[ba.x,ba.y,ba.z,0,1,1,1,.27];Bt(Wt.p,Gt,!1,670),Ft.add(Wt.far),B.set(Wt.far,{data:Gt.slice(),min:670,max:24e3});let Kt=Ba(),qt=[Na.x,Na.y,Na.z,0,1,1,1,.28];Bt(Kt.p,qt,!1,580),Ft.add(Kt.far),B.set(Kt.far,{data:qt.slice(),min:580,max:24e3}),Bt(Za(),[Ka.x,r(Ka.x,Ka.z),Ka.z,0,1,1,1,.46],!1,1400),Bt(Gi(),[Vi.x,r(Vi.x+13,Vi.z),Vi.z,Math.PI/2,1,1,1,.29],!1,950),Bt(eo(),[Qa.x,r(Qa.x,Qa.z+9),Qa.z,0,1,1,1,.28],!1,860),Bt(io(),[to.x,r(to.x,to.z+21),to.z,0,1,1,1,.28],!1,1100),Bt(so(),[ao.x,r(ao.x,ao.z),ao.z,0,1,1,1,.18],!1,760),Bt(po(),[co.x,r(co.x,co.z+12),co.z,0,1,1,1,.18],!1,950);let Jt=wo(),Yt=[So.x,So.y,So.z,So.yaw,1,1,1,.29];Bt(Jt.p,Yt,!1,460),Ft.add(Jt.far),B.set(Jt.far,{data:Yt.slice(),min:460,max:24e3});for(let e of Pt){let{data:t}=B.get(e),n=e.room;for(let e=0;e<t.length;e+=8){let[r,,i,a,o,s]=t.slice(e,e+6);P.pads.add(n,r,i,a,o,()=>t[e+1]+n.base*s),n.w===6&&Je(r,i,18*o)}}let Xt=hu(e,t.plan,r,n,a);for(let{x:e,z:t,yaw:n,kind:i}of P.plazas.stands){if(i===2)continue;let a=i<2?1.62:0;Xt.fixture(e+a*_u(n),r(e,t)+(i<2?2.4:i===3?3:4.85),t+a*vu(n),i===3?7:15)}for(let e of t.crossings)for(let t=0;t<e.count;t++)for(let n of Xs)for(let r of[-1,1]){let[i,a]=e.point((t+.5+n/100)*e.span,r*Zs);Xt.fixture(i+16e3,e.surface(i,a)-.23+Qs,a,18,.28)}let Zt=[],Qt,$t;for(let e of[Ie,...xe]){let t=B.get(e)?.data??[];for(let n=0;n<t.length;n+=8){let[r,i,a,o,s,c]=t.slice(n,n+6);function l(t,n,l,u){Xt.fixture(r+s*(vu(o)*t+_u(o)*n),i+l*c,a+s*(vu(o)*n-_u(o)*t),u,e===Ie?.235*s:0,e===Ie)}if(e===Ie)Zt.push({x:r,y:i,z:a,scale:c,yaw:o}),l(1.22,0,4.49,21);else for(let e of[-1,1])l(e*3.15,.68,2.47,9)}}let en=B.get(_e)?.data??[];for(let e=0;e<en.length;e+=8){let[t,n,r,i,a,o]=en.slice(e,e+6);for(let e=0;e<8;e++){let s=i+xu*(e+.5)/8;Xt.fixture(t+_u(s)*15.63*a,n+6.12*o,r+vu(s)*15.63*a,26)}}let tn=new Map,nn=[];for(let e of[...ce.keys(),_e,q,...Ae.map(e=>e.body)]){let t=Ae.find(t=>t.body===e),i=e===_e||e===q,a=t?1.2:i?2:1.085,o=B.get(e)?.data??[];for(let s=0;s<o.length;s+=8){let[c,l,u,d,f,p]=o.slice(s,s+6);for(let o=0;o<(t?.doors??(i?4:6));o++){let s=(t?yu/2-o*yu*2/t.doors:i?o*yu/2:yu/8+o*yu/3)-d,m=vu(s),h=_u(s),g=(t?.landing??(i?44.37:42.1))*f,_=l+a*p,v=e=>r(c+m*(g+e),u+h*(g+e)),y=Math.min(10*f,Math.max(2.65*f,(_-v(4*f))*1.76)),b=v(y)-.08,x=_-b;if(x>.2){let i=Math.max(3,Math.min(48,Math.ceil(x/.18)));tn.has(i)||tn.set(i,Xl(i));let o=tn.get(i);B.has(o)||B.set(o,{data:[],min:0,max:[350,840,1600][n]});let l=B.get(o).data,d=l.length;l.push(c+m*g,b,u+h*g,yu/2-s,f,x,y/(i*.5),.5),(e===Qe||e===q||t)&&nn.push(()=>{let e=v(y)-.08;l[d+1]=e,l[d+5]=Math.max(.05,r(c,u)+a*p-e)})}Xt.fixture(c+(t?.landing??(i?44.7:41))*f*vu(s),l+4.17*p,u+(t?.landing??(i?44.7:41))*f*_u(s),13)}}}let rn=lu(t.plan,r),an=Ye();B.set(an,{data:Array(rn.instances.length).fill(0),min:0,max:780});let on=qe();B.set(on,{data:Array(Xt.bodies.length).fill(0),min:0,max:850});let sn=Gc(),cn=Kc(),ln=qc(),un=cc(e,Xt.identities.length+rn.identities.length+ln.seats.length+128);for(let[e,t]of[[sn,on],[cn,an]])B.set(e,{data:B.get(t).data,min:0,max:c?36:[39,78,124][n]});let dn=ze(),fn=Array.from({length:24},(e,t)=>[0,1,2].map(e=>Mc(t%12,e,!1,!1,!1,-1,-1,!1,t>=12))),pn=[7,14,22][n],mn=[27,51,84][n],hn=El(t,r,fn,pn,mn,n,a);for(let{body:e}of oe.values()){let t=B.get(e).data;for(let e=0;e<t.length;e+=8){let[n,,r,i,a]=t.slice(e,e+5);hn.frontage(n,r,i,a)}}for(let e of P.plazas.walks)hn.promenade(e);for(let e of P.plazas.stands)e.kind<2&&hn.stall(e.x,e.z,e.yaw);for(let e=0;e<45;e++){let e=L()<.54?355+L()*113:125+L()*421,t=L(),n=L()<.5?-1:1,r=L()<.48?1:L()<.77?2:3;for(let i=0;i<r;i++){let r=.79+L()*.34,a=Math.floor(L()*3),o=n*(5.7+i*.74+L()*.26),s=L(),c=fn[a+3*Math.floor(Nr(Ar(Ss(s)))/3)+Number(Fr(Ss(s)))*12];for(let n=0;n<3;n++)V(c[n],o,e+i*.44,r,t,0,r,[mn,pn,0][n],[235,mn,pn][n],s)}}V(dn,0,0,1,0,0,1,0,5e3,-1),V(ln,0,0,1,0,0,1,0,[42,95,151][n],-1);let gn=e.createTexture({size:[2048,1536],format:`rgba8unorm`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT});e.queue.copyExternalImageToTexture({source:R},{texture:gn},[2048,1536]),R.width=R.height=1;let _n=t=>e.createBuffer({size:t,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST}),vn=Ys(t,P.clear,n);for(let{model:e}of vn.layers)B.set(e,{data:[],min:0,max:1/0});let yn=(e,t)=>P.pads.grade(e,t,i(e,t)),bn=(e,t,n)=>!Xi(e,t)&&!ga(e,t)&&!Sa(e,t)&&!Fa(e,t)&&!Ja(e,t)&&!$a(e,t)&&!Hi(e,t)&&!no(e,t)&&!oo(e,t)&&!uo(e,t)&&P.clear(e,t,n),xn=zs(t,yn,bn,n);for(let{model:e}of xn.layers)B.set(e,{data:[],min:0,max:1/0});let Sn=bl(t,yn,bn,n);B.set(Sn.model,{data:[],min:0,max:1/0});let Cn=Ji();V(Cn,Ki.x-16e3,Ki.z,1,0,t.get(Ki.x-16e3,Ki.z),1,0,280,.41);let wn=na();V(wn,ta.x-16e3,ta.z,1,0,t.get(ta.x-16e3,ta.z),1,0,320,.41);let Tn=ea((e,n)=>t.get(e-16e3,n));V(Tn,Yi.x-16e3,Yi.z,1,0,t.get(Yi.x-16e3,Yi.z),1,0,1100,.37);let J=ko((e,n)=>t.get(e-16e3,n));V(J,Eo.x-16e3,Eo.z,1,0,t.get(Eo.x-16e3,Eo.z),1,0,1100,.37);let En=Ao.map((e,t)=>{let n=Mo(t);for(let r of Pt){let i=B.get(r)?.data;if(i)for(let r=0;r<i.length;r+=8){if(Math.abs(i[r]-e.x)>.01||Math.abs(i[r+2]-e.z)>.01)continue;let[a,o,s,c,l,u]=i.slice(r,r+6);return t!==1&&ie.add(n),V(n,a-16e3,s,l,c,o,u,0,1900,.25),n}}return n}),Dn=new Set(tn.values()),On=new Map(Object.entries(Ti).map(([e,t])=>{C(t.form,768,!1,!0);let n=h.get(t.form);return n.opaque=!1,[e,n]})),kn=new Float32Array(8),An=c?32:[35,49,66][n],jn=Array.from(B,([t,{data:n,min:r,max:i}])=>{let a=Et.has(t),o=hn.visible.get(t),s=vn.layers.find(e=>e.model===t),c=xn.layers.find(e=>e.model===t),l=c?.samples??s?.samples??(t===Sn.model?Sn.samples:null),u=l?l.length:a?2048:n.length+(o?2048:0),d=t===dn||t===ln,f=t===on||t===sn,h=t===an||t===cn,g=!d&&!f&&!h&&!o&&!l&&!a&&n.length>0;for(let e=0;g&&e<n.length;e+=8)g=n[e+4]>0&&n[e+5]>0&&n[e+6]>0&&n[e+7]>=0&&n[e+7]<=2;let _=t.glazing?.points,v=_?.length?_n(_.length*4):null;return v&&_&&e.queue.writeBuffer(v,0,new Float32Array(_)),{...m(t),...Gr(e,t.points,g),lantern:t===Ie,spire:ce.has(t),room:t.room,enter:Ft.has(t)?r:0,leave:It.has(t)?i:0,canopy:v,glazing:(_?.length??0)/6,tree:a,fading:a,surface:d||f||h||o?`city`:p(t,a||t===Re||t===Sn.model||!!c),crown:ct.has(t),firMesh:tt.findIndex(e=>e.near===t),firCard:t===U?tt.length:tt.findIndex(e=>e.mid===t),grass:t===Sn.model,instances:_n(u*4),count:0,close:0,atDoor:ie.has(t),tracks:t===We,porch:se.get(t),stair:Dn.has(t),distant:t===U||t===Se,data:n,min:Ft.has(t)?Math.max(0,r-3-Math.min(18,.22*r)):r,max:It.has(t)?i+3:i,herbs:c,coast:s,visible:l??new Float32Array(u),delivery:h,airborne:f,seats:t===sn?sn.seats:t===cn?cn.seats:t===ln?ln.seats:void 0,moving:d,walkers:o,changing:!1,walkerKeys:hn.identities.get(t),walkerWeights:hn.weights.get(t)}}),Mn=tt.map((e,t)=>jn.find(e=>e.firCard===t)),Nn=jn.find(e=>e.firCard===tt.length),Pn=new Set([Ut,Cn,wn,Tn,J,...En,...Xe.map(e=>e.f),...Pt,q,Be,We,H.body,ye.body,H.trim,ye.trim,...ce.keys(),_e,Re,Fe,Ie,Le,...Ze.values(),...Dn]);for(let{frame:e}of Vt.values())Pn.add(e);let Fn=new Set([...Pn,...fn.map(e=>e[0])]),In=new Set;function Ln(e){In.add(e),e.glazing&&In.add(e.glazing)}for(let e of Pn){let t=En.includes(e)||e===Ut?e.collision:e,n=t.collision??t;Ln(n.room?.solid??n),e.room&&Ln(e.room.solid)}for(let e of Object.values(Ti))Ln(e.form);for(let e of B.keys())Fn.has(e)||B.delete(e),In.has(e)||(e.vertices=[]),e.glazing&&!In.has(e.glazing)&&(e.glazing.vertices=[]);function Rn(t,n,r){let i=t.visible;t.main.generation=t.reflected.generation=0,t.close=0;let a=t.tree?240:380;if(!t.distant)for(let e=0;e<t.count*8;e+=8){if(!t.tracks&&(i[e]-16e3-n)**2+(i[e+2]-r)**2>a**2)continue;let o=t.close++*8;if(o!==e)for(let t=0;t<8;t++){let n=i[o+t];i[o+t]=i[e+t],i[e+t]=n}}t.count&&e.queue.writeBuffer(t.instances,0,i,0,t.count*8)}let zn=1/0,Bn=1/0,Vn=-1,Hn=1/0,Un=1/0,Wn=1/0,Gn=1/0,Kn=1/0;return{firMeshes:tt.map((e,t)=>jn.find(e=>e.firMesh===t)),structures(){return[...B].filter(([e])=>Pn.has(e)).map(([e,{data:t}])=>({model:En.includes(e)||e===Ut?e.collision:e,data:t,atDoor:ie.has(e),stair:Dn.has(e),detail:e===Cn||e===wn||e===Tn||e===Ut||e===J||En.includes(e)||Xe.some(t=>t.f===e)||e===Ie||e===Le||e===We||e===H.trim||e===ye.trim||Dn.has(e)}))},occupy(e,t,n){w=e,E=(n?1.5:1)+t/1024},release(e){let t=h.get(e);t&&(b(t),h.delete(e))},detail:l,automatic:a,compact:c,actorTiers:n?5:3,view:s,register:C,grove:kt,plantFir:_t,walks:hn.nearby,presentedWalkers:hn.presented,lampPosts:Zt,bindStreet(e){$t=e},bindCivic(e){O=e},bindLamps(e){k=e},bindTram(e){A=e},roadClock:rn.roadClock,claim(e){j={claimed:e}},airTraffic(e,t,n,r,i,a){Xt.update(e,t,n,r,!1,{visit:a},i)},timetable(e,t,n,i,a,o){let s=()=>{};rn.update(e,n,i,a,r,s,{visit:o}),hn.update(e,t,n,i,a,s,{visit:o}),Xt.update(e,t,n,i,!1,{visit:o});for(let r of fn){let s=B.get(r[0])?.data??[];for(let c=0;c<s.length;c+=8){let l=s[c+3];if(l*77%1>.72-.29*vu(a*yu/12)+.17*Math.exp(-((a-18)**2)/6))continue;let u=ws(i,l),d=s[c+2]+u.offset,f=s[c]+Po(d),p=Fo(d)+.231;bu(f-e,p-t,d-n)>135||o(Ss(s[c+7]),f,p,d,Math.atan(8/60*vu(d/60))+u.heading,u.speed,fn.indexOf(r)%3,Mr(Ss(s[c+7])))}}let{z:c,speed:l,unavailable:u}=A?.()??qo(i);u||o(`tram`,16e3+Po(c),Fo(c)+.17,c,Math.atan(8/60*vu(c/60)),l,0,1)},furnish(e,t,n,r,i){let a=vu(i),o=_u(i);for(let s of e.props){let e=On.get(s.name);if(e.count*8>=e.rows.length)continue;e.rows.set([t+a*s.x+o*s.z,n+s.y,r+a*s.z-o*s.x,i+s.a,1,1,1,.3],8*e.count++);let{width:c,height:l,depth:u}=Ti[s.name];Xt.footprint(t+a*s.x+o*s.z,n+s.y,r+a*s.z-o*s.x,i+s.a,c,l,u),e.dirty=!0}for(let s of e.lamps){let[c,l,u]=s;Xt.interior(t+a*c+o*u,n+l,r+a*u-o*c,e,s,i,1,1)}},onFrame(e){M=e},mask:gn,roots:F,poses:un,motion:N,lights:Xt,views:I,streets:P,update(t,n,i,o,s,c,d){let f=c!==Vn,p=f&&Vn>=0&&c>Vn?d?.changesSince(Vn):void 0,m=f||Math.abs(zn-t)+Math.abs(Bn-i)>32,h=$t?.();h&&(Qt=h,Xt.street(Qt));let _=Xt.update(t+16e3,n,i,o,f,j,void 0,p);for(let e of y.values())e.dirty=!e.fixed,e.changing=!1,e.previous=e.count,e.count=0;x=o,pt=0,mt=!1,M?.(t+16e3,n,i),ft.length!==pt&&(ft.length=pt,mt=!0);let v=T!==w||D!==E;D=E,T=w;let b=w;w=void 0,hn.update(t+16e3,n,i,o,s,Xt.walker,j);let S=rn.update(t+16e3,i,o,s,r,Xt.emit,j),{z:C,speed:I,seats:ee,santa:te,unavailable:L}=A?.()??qo(o),R=[16e3+Po(C),Fo(C)+.17,C,Math.atan(8/60*vu(C/60)),1,1,1,-1];L||Xt.vehicle(R,0,!0);for(let e=0;e<S;e++)Xt.vehicle(rn.instances,e*8);let[z,ne,re,B]=R,ie=I/7.1,ae=_u(B),oe=vu(B);if(!L)for(let e of[-1,1]){for(let t of[-1,1]){let n=Math.min(1,Math.max(0,.5+t*ie/.064));if(!n)continue;let r=n*n*(3-2*n),i=t*5.99;Xt.emit(z+ae*i+oe*e*.72,ne+1.09+.088*i,re+oe*i-ae*e*.72,16,20*r,12*r,5.5*r,B+(t<0?Math.PI:0),t*.088)}Xt.emit(z+ae*e*4.78,ne+2.94+.088*e*4.78,re+oe*e*4.78,4.6,4.9,2.79,1.34)}if(N){R[4]=N.record(0,R,0);for(let e=0;e<_;e++)Xt.bodies[8*e+4]=N.record(-1-Xt.identities[e],Xt.bodies,8*e);for(let e=0;e<S;e++)rn.instances[8*e+4]=N.record(rn.identities[e],rn.instances,8*e)}if(f){p||(Mt=new WeakMap);for(let e of nn)e()}m&&(Nt(t+16e3,i,p),zn=t,Bn=i,Vn=c);let se=Math.abs(t-Hn)+Math.abs(i-Un)>3;se&&(Hn=t,Un=i);let V=l?.crownScale??1,ce=m||mt||Math.abs(V-u)>=.004||Math.abs(t-Gn)+Math.abs(i-Kn)+Math.abs(n-Wn)>3;ce&&(u=V,yt(t+16e3,n,i),Gn=t,Wn=n,Kn=i);let le=xn.update(t+16e3,n,i,f),ue=vn.update(t+16e3,n,i);(m||ue)&&(F.rocks(vn.layers,t+16e3,i),F.upload());for(let c of jn){if(c.herbs){le&&(c.count=c.herbs.count,Rn(c,t,i));continue}if(c.coast){ue&&(c.count=c.coast.count,Rn(c,t,i));continue}if(c.grass){let r=Sn.update(t+16e3,n,i,f);r>=0&&(c.main.generation=c.reflected.generation=0,c.count=r,r&&e.queue.writeBuffer(c.instances,0,Sn.samples,0,r*8));continue}if(c.delivery||c.airborne){let e=c.delivery?rn.instances:Xt.bodies,r=c.delivery?S:_;c.count=0;for(let a=0;a<r*8;a+=8)(e[a]-16e3-t)**2+(e[a+1]-n)**2+(e[a+2]-i)**2>c.max*c.max||(c.visible.set(e.subarray(a,a+8),c.count++*8),c.seats&&(c.visible[(c.count-1)*8+6]=un.add(c.seats,o,c.delivery?rn.identities[a/8]:-1-Xt.identities[a/8],(c.delivery?rn:Xt).turns[a/8])));Rn(c,t,i);continue}if(c.tree){if(m||c.crown&&ce){if(c.data.length>c.visible.length){let e=Math.ceil(c.data.length*1.25/8)*8;c.visible=new Float32Array(e),c.instances.destroy(),c.instances=_n(c.visible.byteLength)}c.visible.set(c.data),c.count=c.data.length/8,Rn(c,t,i)}continue}if(!c.moving&&!c.walkers&&!se&&!m&&!(c.spire&&v)&&!(c.lantern&&h))continue;if(c.moving&&L){c.count=0;continue}c.fading=!1,c.changing=!1,c.moving&&c.data.splice(0,8,...R);let l=0;for(let e=0;e<c.data.length;e+=8){if(c.walkers){if(j?.claimed?.has(Ss(c.data[e+7])))continue;let r=c.data[e+7],u=c.data[e+3],d=ws(o,u),f=c.data[e+2]+d.offset;if(u*77%1>.72-.29*vu(s*yu/12)+.17*Math.exp(-((s-18)**2)/6)||Math.abs(f-i)>235||Math.abs(t)>245)continue;let p=Po(f)+c.data[e]-16e3,m=(p-t)**2+(f-i)**2+(Fo(f)-n)**2,h=a?c.min-Math.min(9,c.min*.25):c.min;if(m<h*h||m>=c.max*c.max)continue;let _=Mr(Ss(r)),v=Math.atan(8/60*vu(f/60))+d.heading,y=(d.travel/(.939*_)+r)*xu,b=Math.min(1,d.speed/.94);m<900&&m>=c.min**2&&Xt.walker(16e3+p,Fo(f)+.231,f,_,v,b,y,!1),c.visible.set([16e3+p,Fo(f)+.231,f,v,_,b*.36,y,2+jr(Ar(Ss(r)))],l),a&&m<8100&&m>=c.min**2&&hn.remember(Ss(r),y,b*.36,c.min===0?2:+(c.min===pn)),N&&m<3600&&N.walker(-1-r,c.visible,l,o),Qr[1]&&un.animate(Qr[1],c.visible,l,o,m<3600?-(2**40)-r:void 0);let x=a?g(Math.sqrt(m),c.min,c.max,235):1;x!==1&&(c.visible[l+5]=8+x,c.changing=!0),l+=8;continue}if(f&&c.atDoor){let t=14.34*c.data[e+4],n=c.data[e+3],i=c.data[e]+_u(n)*t,a=c.data[e+2]+vu(n)*t;(!p||p(i,a))&&(c.data[e+1]=r(i,a))}else f&&(!p||p(c.data[e],c.data[e+2]))&&!c.stair&&!ha(c.data[e],c.data[e+2])&&!xa(c.data[e],c.data[e+2])&&!Pa(c.data[e],c.data[e+2])&&!qa(c.data[e],c.data[e+2])&&(c.data[e]<12e3||c.data[e]>2e4||c.data[e+2]<-4100||c.data[e+2]>2e3)&&(c.data[e+1]=r(c.data[e],c.data[e+2]));let u=(c.data[e]-16e3-t)**2+(c.data[e+2]-i)**2;if(u>=c.min*c.min&&u<c.max*c.max){for(let t=0;t<8;t++)c.visible[l++]=c.data[e+t];c.enter&&u<(c.enter+3)**2?c.visible[l-2]=-8192-c.enter:c.leave&&u>(c.leave-3-Math.min(18,.22*c.leave))**2&&(c.visible[l-2]=-8192+c.leave),c.visible[l-2]<=-2048&&(c.fading=!0),c.lantern&&Qt?.[e/8]&&(c.visible[l-1]=1.96875),c.spire&&b&&Math.abs(c.data[e]-b.x)<.01&&Math.abs(c.data[e+2]-b.z)<.01&&(c.visible[l-1]=E)}}if(c.walkers){c.visible.set(c.walkers,l);for(let e=0;e<c.walkers.length;e+=8){let r=l+e,a=(c.visible[r]-16e3-t)**2+(c.visible[r+1]-n)**2+(c.visible[r+2]-i)**2<3600?c.walkerKeys?.[e/8]:void 0;N&&a!==void 0&&N.walker(a,c.visible,r,o),Qr[1]&&un.animate(Qr[1],c.visible,r,o,a===void 0?void 0:2**40+a);let s=c.walkerWeights?.[e/8]??1;s!==1&&(c.visible[r+5]=8+s,c.changing=!0)}l+=c.walkers.length}c.count=l/8,c.moving&&c.seats&&c.count&&(c.visible[6]=un.add(c.seats,o,0,Math.atan(8/60*vu((C+12)/60))-R[3],ee,te??0)),Rn(c,t,i)}for(let e of jn)if(e.porch){let t=e.visible;for(let n=0;n<e.count*8;n+=8){let r=e.porch*t[n+4],i=t[n+3];if(e.atDoor)for(let e of[-1,1]){let r=e*8.17*t[n+4],a=12.69*t[n+4];Xt.emit(t[n]+_u(i)*a+vu(i)*r,t[n+1]+2.92*t[n+5],t[n+2]+vu(i)*a-_u(i)*r,6.6,6.3,3.02,1.29)}Xt.emit(t[n]+_u(i)*r,t[n+1]+2.51*t[n+5],t[n+2]+vu(i)*r,6.9,6.4,2.94,1.05)}}P.update(t+16e3,i,m);let de=An**2;for(let e of jn)if(e.room&&e.count){let r=e.visible,a=e.room,o=Math.hypot(a.w,a.d);for(let s=0;s<e.count*8;s+=8){let e=r[s+3],c=r[s+4],l=r[s+5],u=vu(e)*c,d=_u(e)*c,f=r[s]-t-16e3,p=r[s+2]-i;if(f*f+p*p>(An+o*c)**2)continue;let m=O?.(r[s],r[s+2]),h=a.floorPitch?k?.(r[s],r[s+2]):void 0;for(let o of a.props){let f=r[s]+u*o.x+d*o.z,p=r[s+1]+l*o.y,g=r[s+2]+u*o.z-d*o.x;if((f-t-16e3)**2+(p-n)**2+(g-i)**2>=de)continue;let _=On.get(o.name);if(_.count*8>=_.rows.length)continue;let v=_.count++*8;if(kn[0]=f,kn[1]=p,kn[2]=g,kn[3]=e+o.a,kn[4]=kn[6]=c,kn[5]=l*a.furnishingY,kn[7]=r[s+7],!(m&&o.y===a.base&&m(o,kn))){if(Math.abs(p-n)<9&&Math.abs(f-t-16e3)<18&&Math.abs(g-i)<18){let{width:e,height:t,depth:n}=Ti[o.name];Xt.footprint(f,p,g,kn[3],e*c,t*kn[5],n*c)}if(h&&(o.name===`pendant`||o.name===`readingLamp`||o.name===`nightstand`||o.name===`desk`)&&(kn[7]=1.125+.5*h[a.zone(o.y,o.z)]),(f-t-16e3)**2+(p-n)**2+(g-i)**2>(An-5)**2&&(kn[6]=-12288+An),!_.dirty){for(let e=0;e<8;e++)if(kn[e]!==_.rows[v+e]){_.dirty=!0;break}}_.dirty&&_.rows.set(kn,v)}}for(let o of a.lamps){let[f,p,m]=o,g=r[s]+u*f+d*m,_=r[s+1]+l*p,v=r[s+2]+u*m-d*f;(g-t-16e3)**2+(_-n)**2+(v-i)**2<de&&Xt.interior(g,_,v,a,o,e,c,l,h&&!o[5]?h[a.zone(p,m)]:1,An)}}}for(let t of y.values())(t.dirty||t.previous!==t.count)&&(t.main.generation=t.reflected.generation=0,t.count&&e.queue.writeBuffer(t.instances,0,t.rows,0,t.count*8));N?.upload(),un.upload(),Xt.upload()},reflectPlayer(e){_=h.get(e)},windowView(e){if(v.reset(e,_?.count?_.rows:void 0)){for(let e of y)e.panes&&e.count&&v.consider(e.panes,e.rows,e.count,e.radius);for(let e of jn)e.panes&&e.count&&v.consider(e.panes,e.visible,e.count,e.radius)}return v.data},refreshPlayer(e){return v.refresh(e,_?.rows)},drawPlayer(e){_?.count&&(e.setVertexBuffer(0,_.vertices),e.setVertexBuffer(1,_.instances),e.setIndexBuffer(_.index,_.format),e.drawIndexed(_.n))},hasClouds(){for(let e of y)if(e.cloud&&e.count)return!0;return!1},drawClouds(e){for(let t of y)t.cloud&&t.count&&(e.setVertexBuffer(0,t.glass),e.setVertexBuffer(1,t.instances),e.draw(t.g,t.count))},glaze(e,t,n=!1){function r(t,n,r){if(!n||!t.count)return;let i=t.n*t.count>2500&&t.main.generation===s.generation&&t.main.count<t.count,a=i?t.main.count:t.count;a&&(e.setVertexBuffer(0,n),e.setVertexBuffer(1,i?t.main.buffer:t.instances),e.draw(r,a))}let i=!1;for(let e of y)e.glass&&e.count&&(i!==e.cloud&&(i=e.cloud,t(i)),n&&i||r(e,e.glass,e.g));i&&t(!1);for(let e of jn)r(e,e.canopy,e.glazing)},draw(t,n,r,i=!1,o,l){let u=!1,f=`city`,p=n===`reflection`,m=n===`firs`||n===`woodline`,h=p||n===`color`||m;function g(g,_){if(!_||!g.n||r!==void 0&&r!==g.rigid||a&&!p&&i&&g.character&&!g.changing||c&&n===`regional`&&(g.character||`g`in g&&g.radius<2))return;let v=g.instances,y,b=n===`near`;if(h&&g.n*_>2500||b&&g.n*_>12e3){let t=b?g.near:p?g.reflected:g.main;if(d.length<_*8&&(d=new Float32Array(_*8)),t.select(e,s,`rows`in g?g.rows:g.visible,_,g.radius,b?`near`:p,d,!!g.ranges),!t.count)return;t.count<_&&(v=t.buffer,y=t.slots,_=t.count)}if(m&&`firCard`in g){t.setVertexBuffer(0,v),t.draw(6,_,6*g.firCard);return}let x=g;`firMesh`in g&&(n===`regional`&&(g.firMesh>=0||g.firCard>=0)?x=Nn:p&&g.firMesh>=0&&(x=Mn[g.firMesh]));let S=g.changing;if(o){let e=g.character?S?`changing`:`character`:g.vehicle?`vehicle`:g.interior?`interior`:`surface`in g?g.surface:`city`;e!==f&&(f=e,o(f))}if(l){let e=g.opaque&&!S&&!(`fading`in g&&g.fading);e!==u&&(u=e,l(e))}if(t.setVertexBuffer(0,x.vertices),t.setVertexBuffer(1,v),t.setIndexBuffer(r||i?x.depth:x.index,x.format),x.ranges){let e=`rows`in g?g.rows:g.visible;for(let n=0;n<_;n++){let r=y?y[n]:e[8*n+6];for(let{first:e,count:i,seat:a,body:o}of x.ranges){if(a>=0){let e=un.seatBody(r,a);if(!e||o&&e!==o)continue}t.drawIndexed(i,1,e,0,n)}}}else t.drawIndexed(x.n,_)}if(n===`woodline`)return g(Nn,Nn.count);if(n===`firs`)for(let e of Mn)g(e,e.count);else{for(let e of y.values())n===`regional`&&e.fixed||g(e,e.count);for(let e of jn)n===`color`&&e.firCard>=0||(p||n===`regional`)&&e.crown&&e.firCard<0&&e.firMesh<0||n===`regional`&&(e.grass||e.herbs||e.walkers)||g(e,n===`near`?e.close:e.count)}}}}var wu=` @group(0) @binding(28) var<storage,read> skins:array<vec4u>; @group(0) @binding(29) var<storage,read> animation:array<mat4x4f>; @group(0) @binding(30) var characterMap:texture_2d_array<f32>; struct RigidBone { real:vec4f, dual:vec4f } fn rigidBone(slot:u32,j:u32,seat:bool)->RigidBone{ if(seat){ let pair=animation[slot+j/2u]; return RigidBone(pair[(j%2u)*2u],pair[(j%2u)*2u+1u]); } let pair=crew[slot+j/2u]; if(j%2u==0u){return RigidBone(pair.seat,pair.angles);} return RigidBone(pair.action,pair.identity); } fn addRigid(a:RigidBone,b:RigidBone,w:f32)->RigidBone{ let k=select(w,-w,dot(a.real,b.real)<0.); return RigidBone(a.real+k*b.real,a.dual+k*b.dual); } fn skinPoint(b:RigidBone,p:vec3f)->vec3f{ let inv=inverseSqrt(max(dot(b.real,b.real),1e-10)); let q=b.real*inv; let d=b.dual*inv; return rotateBone(q,p)+2.*(q.w*d.xyz-d.w*q.xyz+cross(q.xyz,d.xyz)); } fn residentHead(seed:f32,male:bool)->u32{ let slot=min(9u,u32(seed*10.)); if(male){return 5u+slot;} if(fract(seed*10.)>=.5){return 15u+slot;} let third=min(2u,u32(fract(seed*20.)*3.)); switch slot { case 0u: {return third;} case 5u: {return vec3u(3u,4u,15u)[third];} case 6u,7u,8u: {return 16u+(slot-6u)*3u+third;} case 9u: {return 4u;} default: {return slot-1u;} } } fn placeCharacter(i:Input,mirror:bool)->Facade{ let rider=i.point.w== -10000. && i.stretch.z<0.; let seated=i.point.w< -10000. || rider; let seatBody=u32(i.uv.y)/32u; let lookCode=i.uv.y%32.; let code=u32(-i.point.w-10001.); let seatIndex=u32(-1.-i.stretch.z)+code/2u; var seed=fract(i.stretch.w); if(seated){ let occupant=crew[seatIndex].identity; if(seatBody!=0u&&seatBody!=1u+u32(occupant.w)){ var hidden:Facade; hidden.clip=vec4f(0.,0.,-1.,1.); return hidden; } seed=fract(occupant.x); } var point=i.point.xyz; let head=i.uv.x<0.; var skin:vec4u; var attr:vec4u; var face=0u; var maleHead=false; if(head){ let address=u32(-1.-i.uv.x); let page=address/131072u; maleHead=page>=5u; face=residentHead(seed,maleHead); let entry=skins[arrayLength(&skins)-125u+5u*face+page%5u]; let corner=address%131072u; let packed=skins[entry.x+corner/8u][(corner/2u)%4u]; let vertex=skins[entry.y+((packed>>((corner%2u)*16u))&65535u)]; point=vec3f(unpack2x16snorm(vertex.x),unpack2x16snorm(vertex.y).x)+vec3f(0.,.75,0.); let blend=smoothstep(.545,.614,point.y); skin=vec4u(0x0605u,pack4x8unorm(vec4f(1.-blend,blend,0.,0.)),9u,0u); attr=vec4u(vertex.z,vertex.y>>16u,vertex.w,7u); if(!maleHead&&(lookCode==12.||lookCode==13.||lookCode==15.)){ point.y=min(.832,point.y-max(0.,point.y-.795)*.29); } }else{ let index=u32(i.uv.x)*2u; skin=skins[index];attr=skins[index+1u]; } if((attr.w==0u||attr.w==6u)&&point.y>.527&&point.y<=.5761&&length(point.xz-vec2f(-.011,select(.116,.096,attr.w==6u)))<.067){ let blend=select(smoothstep(.545,.614,point.y),0.,attr.w==6u); skin.x=0x0605u;skin.y=pack4x8unorm(vec4f(1.-blend,blend,0.,0.)); } let joints=unpack4xU8(skin.x); let rawWeights=unpack4x8unorm(skin.y); let weights=rawWeights/dot(rawWeights,vec4f(1.)); let legacy=unpack4xU8(skin.z); let firSkin=attr.w==6u; let named=attr.w==4u||attr.w==5u; let santa=attr.w==1u||named; let rigIndex=select(select(1u,0u,santa),attr.w-2u,named); var normal=vec3f(unpack2x16snorm(attr.x),unpack2x16snorm(attr.y).x); if(head||firSkin||attr.w==0u||attr.w==3u){ let radial=point.xz-vec2f(-.011,select(.116,.096,firSkin||maleHead)); let female=attr.w==0u||(head&&!maleHead); let slope=select(0.,max(0.,.552-point.y)*8.8,female); let seam=select(1.-smoothstep(.021,.045,abs(point.y-.542)),1.-smoothstep(.025,.046,abs(point.y-.545)),female)*(1.-smoothstep(.06,.084,length(radial))); normal=mix(normal,normalize(vec3f(normalize(radial+vec2f(.00001)),slope).xzy),seam); } var tag=-4096.; if(!seated&&i.stretch.y<0.){ let slot=floor(-i.stretch.y*.5); tag=-2050.-2.*(10.*(slot-1.)+f32(legacy.x)); } let rag=!seated&&floor(i.stretch.w)==12.; var slot=select(u32(max(0.,i.stretch.z)),26u+36u*rigIndex+select(18u,0u,code%2u==1u),seated); var fixedPose=seated; if(rider && crew[seatIndex].identity.z<0.){ slot=u32(-crew[seatIndex].identity.z); fixedPose=false; } var poseInfo=vec4f(1.); if(!seated){poseInfo=crew[slot+17u].action;} let offset=select(vec3f(.011,1.,-.105),vec3f(0.,1.,0.),santa); let bind=(point+offset)*.75; var skinning=RigidBone(vec4f(0.),vec4f(0.)); for(var k=0u;k<4u;k++){ if(weights[k]>0.){ skinning=addRigid(skinning,rigidBone(slot,joints[k],fixedPose),weights[k]); } } let hem=attr.y>>16u; let depth=1.-smoothstep(-.21,-.055,point.y); var ease=0.; if(hem==2u&&poseInfo.x>0.&&depth>0.){ let side=smoothstep(-.095,.095,point.x+.011); let knee=1.-smoothstep(-.55,-.34,point.y); var panel=RigidBone(vec4f(0.),vec4f(0.)); for(var k=0u;k<4u;k++){ let j=27u+(k%2u)+4u*(k/2u); let w=select(side,1.-side,k>=2u)*select(1.-knee,knee,k%2u==1u); panel=addRigid(panel,rigidBone(slot,j,fixedPose),w); } let amount=depth*poseInfo.x; skinning=addRigid(RigidBone(skinning.real*(1.-amount),skinning.dual*(1.-amount)),panel,amount); ease=amount*(.008+.022*poseInfo.z); } var n=rotateBone(normalize(skinning.real),normal); var p=skinPoint(skinning,bind)+ease*n; if(hem==1u&&poseInfo.y>0.){ let lower=1.-smoothstep(-.15,.107,point.y); let front=smoothstep(.015,.21,point.z); let w=smoothstep(.14,.9,poseInfo.y)*lower*front; let edge=smoothstep(.1,.79,poseInfo.y)*(1.-smoothstep(.02,.135,point.y)); p+=w*vec3f(.07*p.x,.024-.031*lower,.063)+edge*.009*n; p.y+=.018*front*edge*(1.-lower); } let coating=select(0.,2.,rag&&i.stretch.y==1.); if(!seated){p*=i.stretch.x*poseInfo.w;} else{ let seat=crew[seatIndex]; var headWeight=0.; for(var k=0u;k<4u;k++){ headWeight+=weights[k]*select(select(0.,.5,joints[k]==5u),1.,joints[k]==6u); } if(headWeight>0.){ let neck=skinPoint(rigidBone(slot,6u,fixedPose),select(vec3f(0.,1.188,0.),vec3f(0.,1.204,0.),santa)); let nod=turn(headWeight*atan2(seat.angles.w,seat.angles.z)); let gaze=turn(-headWeight*atan2(seat.angles.y,seat.angles.x)); var q=p-neck; q=vec3f(q.x,nod*q.yz);n=vec3f(n.x,nod*n.yz); p=neck+vec3f(gaze*q.xz,q.y).xzy;n=vec3f(gaze*n.xz,n.y).xzy; } let rot=turn(-seat.action.z); p=vec3f(vec2f(0.,.69+seat.action.y)+rot*(p.xy-vec2f(0.,.69)),p.z); n=vec3f(rot*n.xy,n.z); if(rider){ let swivel=turn(-seat.identity.y); p=vec3f(swivel*p.xz,p.y).xzy; n=vec3f(swivel*n.xz,n.y).xzy; } p=seat.seat.xyz+(p-vec3f(0.,.59,0.))*seat.seat.w; tag=select(0.,i.stretch.x,i.stretch.x<0.); if(i.stretch.y<0.){ let pitch=turn(-1.-i.stretch.y); p=vec3f(p.x,pitch*p.yz);n=vec3f(n.x,pitch*n.yz); if(i.stretch.w>1.&&i.stretch.w<=2.){ let roll=turn((i.stretch.w-1.5)*1.5); p=vec3f(roll*(p.xy-vec2f(0.,1.1))+vec2f(0.,1.1),p.z); n=vec3f(roll*n.xy,n.z); } } if(i.stretch.w< -32.){ let bank=turn(i.stretch.w+40.); let pitch=turn(i.stretch.y-4.); let xy=bank*p.xy; let normalXY=bank*n.xy; p=vec3f(xy.x,pitch*vec2f(xy.y,p.z)); n=vec3f(normalXY.x,pitch*vec2f(normalXY.y,n.z)); }else if(i.stretch.w<0.){let grade=turn(-atan(select(.088,i.stretch.w+3.,i.stretch.w< -2.)));p=vec3f(p.x,grade*p.yz);n=vec3f(n.x,grade*n.yz);} } let yaw=turn(-i.origin.w); let relative=i.origin.xyz-f.eye.xyz+vec3f(yaw*p.xz,p.y).xzy; let projected=select(relative,mirrorRelative(relative),mirror); let material=1800.+f32(select(attr.w,1u,named||firSkin||head)); let dye=unpack4x8unorm(attr.z).xyz; var cloth=select(i.point.xyz,dye*dye,attr.w==2u); var uv=unpack2x16unorm(attr.z); if(head){cloth=point;uv=(uv+vec2f(f32(face%2u),f32((face/2u)%2u)))*.5;} if(hem==5u){ let stripe=abs(fract(point.xy*4.8)-.5); cloth*=mix(vec3f(1.),vec3f(.17,.68,.46),select(0.,.78,any(stripe<vec2f(.16)))); } if(lookCode==17.||lookCode>=19.){ if(lookCode==17.&&hem==2u){cloth=point;uv=vec2f(-1.);} if(lookCode>=19.){ if(hem==1u||hem==2u){uv=vec2f(-2.,cloth.r);cloth=point;} if(hem==4u){uv=vec2f(-1.+abs(point.x+.011)+max(0.,.18-point.z)*3.,point.y);} } if(hem==3u){cloth.y+=2.;} } return Facade(f.projection*vec4f(projected,1.),relative,uv, vec4f(material,select(select(select(2.+lookCode+seed,f32(attr.w),named),8.,firSkin),f32(10u+face/4u)+.125*f32(face%4u),head),select(tag,1.,mirror),select(1.,i.stretch.y-8.,!seated&&i.stretch.y>=6.)),vec3f(yaw*n.xz,n.y).xzy, cloth,vec4f(i.origin.xyz,coating)); } fn ribbonVelvet(p:vec3f,edge:f32,skin:vec4f)->vec4f{ let h=p.y*500.; let r=abs(p.x*500.+4.); let z=p.z*500.; let aa=clamp(350.*edge,.45,4.); if(h< -340.){ return select(vec4f(.93,.79,.60,.87),vec4f(.17,.075,.05,.66),h< -487.); } if(h< -64.||h>267.){return skin;} let frontSide=smoothstep(57.,111.,z); let sleeve=r>max(57.,98.-.44*h); let neckline=mix(249.,201.+.52*r,frontSide); let neck=mix(neckline,272.,smoothstep(30.,56.,r)); let band=h-139.-2.*cos(r*.064); let cuff=h-5.; let top=min(neck-h,select(band,cuff,sleeve)); let waist=44.-9.*frontSide*exp(-r*r/1250.); let side=clamp((r-4.)/74.,0.,1.); let leg=-63.+(74.+10.*frontSide)*pow(side,1.55-.83*frontSide) +13.*(1.-smoothstep(2.,40.,r)); let bottom=select(min(waist-h,h-leg),-100.,sleeve); let seam=max(top,bottom); if(seam< -aa){return skin;} let gold=vec3f(.94,.56,.18); let snowdrop=select(vec3f(.1827,.4086,.7443),vec3f(.1761,.3791,.7175),top>bottom); let braid=min(abs(seam-2.),select(100.,abs(h-196.+.22*(r-80.)),r>67.&&z<82.)); let trim=1.-smoothstep(1.25-aa,1.25+aa,braid); let nap=.94+.06*cos(h*1.7+r*.26)*(1.-smoothstep(.6,1.6,aa)); let fabric=vec4f(mix(snowdrop*nap,gold,trim),mix(.64,.32,trim)); return mix(skin,fabric,smoothstep(-aa,aa,seam)); } fn iceSilk(p:vec3f,edge:f32)->vec4f{ let a=atan2(p.x+.011,p.z-.115); let t=clamp((.17-p.y)/1.04,0.,1.); let u=abs(fract(a*1.909859+.5)-.5); let border=(1.-t)*10.-.3*cos(a); let line=abs(border-1.1*u); let edgeWidth=clamp(edge*9.,.012,.25); let point=1.-smoothstep(.22,.25,u+.19*abs(border-1.02)); let frost=1.-smoothstep(.08,.08+edgeWidth,line); let gold=1.-smoothstep(.023,.023+edgeWidth,abs(line-.17)); let base=mix(vec3f(.021,.073,.235),vec3f(.07,.49,.69),smoothstep(.02,.91,t)); let silk=mix(base,vec3f(.62,.87,1.),.69*pow(t,5.)+.09*pow(1.-u*2.,5.)); let color=mix(silk,vec3f(.78,.96,1.),max(frost,point*.65)); return vec4f(mix(color,vec3f(1.,.69,.29),gold),.39); } fn courtSkirt(role:u32,p:vec3f,h:f32,aa:f32)->vec3f{ let a=atan2(p.x+.011,p.z-.11); let gold=vec3f(.96,.65,.27); let snow=vec3f(.75,.92,1.); var c=vec3f(.009,.03,.09); var trim=gold; switch role{ case 0u:{ let panel=abs(a)-.4-.1*max(0.,-p.y); c=mix(vec3f(.018,.21,.42),vec3f(.009,.09,.23),smoothstep(-aa,aa,panel)); c=mix(c,gold,1.-smoothstep(.005,.005+aa,abs(panel)*.3)); trim=vec3f(.23,.69,.98); } case 1u:{ let panel=abs(a)-.32; c=mix(vec3f(.18,.36,.55),vec3f(.01,.038,.11),smoothstep(-aa,aa,panel)); trim=snow; } case 2u:{ c=mix(vec3f(.022,.063,.16),vec3f(.06,.14,.28),smoothstep(-.1,.1,cos(16.*a))); trim=snow; } case 3u:{ c=mix(vec3f(.055,.29,.58),vec3f(.24,.69,.95),smoothstep(.2,.93,-cos(12.*a))); trim=snow; } default:{} } let braid=1.-smoothstep(.003,.003+aa,abs(h-.037)); return mix(trim,mix(c,gold,braid),smoothstep(.017-aa,.017+aa,h)); } fn characterFinish(i:Facade,m:i32,du:vec2f,dv:vec2f,edge:f32,clothX:vec3f,clothY:vec3f)->vec4f{ if(m==802){ if(u32(i.info.y)==19u){ if(i.uv.x<0.){return iceSilk(i.cloth,edge);} return vec4f(i.cloth,select(.47,.22,i.cloth.r>i.cloth.b)); } if(u32(i.info.y)>=21u){ var c=i.cloth; let role=(u32(i.info.y)-21u)/2u; let aa=clamp(edge,.001,.012); if(i.uv.x< -1.5){ c=courtSkirt(role,i.cloth,i.uv.y,aa); }else if(i.uv.x<0.&&c.r<c.b){ let x=i.uv.x+1.; let y=i.uv.y; if(role==1u){ c=mix(c,vec3f(.19,.39,.57),smoothstep(-aa,aa,min(.133-x,y-.285-.58*x))); } if(role==2u){c=mix(c,vec3f(.76,.92,1.),smoothstep(-aa,aa,.54*(y-.29)-x));} if(role==4u){c=mix(c,vec3f(.01,.035,.106),smoothstep(-aa,aa,.046-x));} } let metal=c.r>c.b; if(u32(i.info.y)%2u==0u){ c=select(vec3f(mix(c.r,c.b,.29),c.g*.77,c.b),vec3f(.75,.87,1.),metal); } return vec4f(c,select(.58,.24,metal)); } return vec4f(i.cloth,.72); } let layer=select(1,select(0,i32(i.info.y),i.info.y>=4.),m==801); let rgb=textureSampleGrad(characterMap,clampS,i.uv,layer,du,dv).rgb; let neck=(1.-smoothstep(.018,.044,abs(i.cloth.y-.54)))*(1.-smoothstep(.072,.1,length(i.cloth.xz-vec2f(-.011,.106)))); let skinTone=vec3f(.78,.477,.37); if(layer>=10){ let id=(layer-10)*4+i32(round(8.*fract(i.info.y))); let position=vec2f(i.cloth.x+.011,.72-i.cloth.y); let scale=408./2048.*6000./2048.; let chart=(vec2f(f32(id%5),f32(id/5))+.5)*408./2048.+position*scale; let front=textureSampleGrad(characterMap,clampS,chart,17,clothX.xy*vec2f(scale,-scale),clothY.xy*vec2f(scale,-scale)).rgb; let weight=(1.-smoothstep(.102,.146,abs(position.x)))*(1.-smoothstep(.119,.154,abs(position.y)))*smoothstep(.148,.19,i.cloth.z); let albedo=mix(pow(mix(rgb,front,weight),vec3f(2.12)),skinTone,neck); return vec4f(albedo,.58); } let orm=textureSampleGrad(characterMap,clampS,i.uv,select(layer+2,9,layer==8),du,dv).rgb; var c=pow(rgb,vec3f(2.2))*(.56+.44*orm.r); var rough=max(.18,orm.g); if(layer==1||layer==8){c=mix(c,skinTone,neck);rough=mix(rough,.58,neck);} if(m!=801){ let p=i.cloth; let look=u32(i.info.y)-2u; if(look==17u||look>=19u){ if(p.y>2.){ let coverage=1.-smoothstep(.31,.54,rgb.g); let silver=clamp((rgb.r-.38)*2.9+.1,.0,1.); var platinum=mix(vec3f(.15,.2,.31),vec3f(.95,.97,1.),silver); if(look>=19u){platinum*=select(vec3f(.68,.87,1.),vec3f(.85,.72,1.),look%2u==0u);} return vec4f(mix(c,platinum*(.54+.46*orm.r),coverage),mix(rough,.42,coverage)); } if(look>=19u&&p.y<.04&&abs(p.x+.011)<.216){return vec4f(mix(c,vec3f(.46,.68,.91),.8),.68);} if(look==17u&&p.y<.08&&abs(p.x+.011)<.208){return vec4f(vec3f(.26,.52,.72),.5);} } if(look<16u){ let dye=animation[look]; let hem=smoothstep(dye[1].w-edge,dye[1].w+edge,p.y)*(1.-smoothstep(dye[3].w-edge,dye[3].w+edge,p.y)); if(hem>0.&&abs(p.x+.01)<.216){ let aa=clamp(edge*46.,.02,1.); let yarn=mix(dye[1].xyz,dye[0].xyz,smoothstep(-aa,aa,sin(p.y*92.39978))); let tinted=mix(sqrt(c),sqrt(yarn),hem*dye[0].w); c=tinted*tinted; rough=mix(rough,.78,hem*dye[0].w); } if(m==803&&p.y<dye[2].w){ c=mix(dye[2].xyz,dye[3].xyz,smoothstep(-.043,-.038,p.y-dye[2].w));rough=.63; } } if(look==16u&&p.y<.55){return ribbonVelvet(p,edge,vec4f(c,rough));} } return vec4f(c,rough); } fn characterBounce(n:vec3f,v:vec3f,paint:vec4f,day:f32,direct:f32)->vec3f{ let key=vec3f(.74,.56,.37); let sky=vec3f(-.64,.54,-.545); let warm=max(0.,dot(n,key)*.87+.13); let cool=max(0.,dot(n,sky)); let strength=(.72+.58*day)*(1.-.68*direct); let diffuse=vec3f(.038+.043*day)+strength*( vec3f(.235,.183,.146)*warm+vec3f(.098,.157,.25)*cool); let reflected=reflect(-v,n); let gloss=1.-paint.w; let highlight=pow(max(0.,dot(reflected,key)),4.+14.*gloss); let edge=1.-clamp(dot(n,v),0.,1.); let sheen=vec3f(1.,.82,.64)*highlight*(.016+.032*gloss) +edge*edge*(vec3f(.045,.078,.125)*cool+vec3f(.105,.074,.04)*warm); return paint.rgb*diffuse+strength*sheen; } `;async function Tu(e,t,n,r,i,a){let o=7*[192,256,320][r],s=n.length,c=e.createTexture({label:`Fir views`,size:[o,o,s],format:`rgba8unorm`,mipLevelCount:5,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.STORAGE_BINDING}),l=e.createTexture({size:[o,o],format:`depth24plus`,usage:GPUTextureUsage.RENDER_ATTACHMENT});function u(n){return e.createRenderPipelineAsync({layout:`auto`,vertex:{module:t,entryPoint:`firCard`,buffers:[{arrayStride:32,stepMode:`instance`,attributes:[{shaderLocation:0,offset:0,format:`float32x4`},{shaderLocation:1,offset:16,format:`float32x4`}]}]},fragment:{module:t,entryPoint:n,constants:{fastSurface:+a},targets:[{format:`rgba16float`}]},depthStencil:{format:`depth32float`,depthCompare:`greater`,depthWriteEnabled:!0}})}let[d,f,p,m]=await Promise.all([e.createRenderPipelineAsync({layout:`auto`,vertex:{module:t,entryPoint:`captureFir`,buffers:[{arrayStride:24,attributes:[{shaderLocation:0,offset:0,format:`float32x4`},{shaderLocation:1,offset:16,format:`float32x2`}]}]},fragment:{module:t,entryPoint:`firInk`,targets:[{format:`rgba8unorm`}]},depthStencil:{format:`depth24plus`,depthCompare:`greater`,depthWriteEnabled:!0}}),e.createComputePipelineAsync({layout:`auto`,compute:{module:t,entryPoint:`reduceFir`}}),u(`shadeFir`),u(`shadeWoodline`)]);function h(t,n,r=i){return e.createBindGroup({layout:t.getBindGroupLayout(0),entries:n.map(e=>({binding:e,resource:r[e]}))})}let g=e.createCommandEncoder(),_=h(d,[5,21]);n.forEach((e,t)=>{let n=c.createView({dimension:`2d`,baseArrayLayer:t,arrayLayerCount:1,mipLevelCount:1}),r=g.beginRenderPass({colorAttachments:[{view:n,loadOp:`clear`,storeOp:`store`}],depthStencilAttachment:{view:l.createView(),depthLoadOp:`clear`,depthClearValue:0,depthStoreOp:`discard`}});r.setPipeline(d),r.setBindGroup(0,_),r.setVertexBuffer(0,e.vertices),r.setIndexBuffer(e.index,e.format),r.drawIndexed(e.n,49),r.end()});let v=i.slice();for(let e=1;e<5;e++){v[22]=c.createView({baseMipLevel:e-1,mipLevelCount:1}),v[23]=c.createView({baseMipLevel:e,mipLevelCount:1});let t=g.beginComputePass();t.setPipeline(f),t.setBindGroup(0,h(f,[22,23],v));let n=Math.ceil((o>>e)/8);t.dispatchWorkgroups(n,n,s),t.end()}e.queue.submit([g.finish()]),l.destroy(),v[22]=c.createView();let y=[0,1,5,6,7,8,9,11,14,15,18,19,20,22],b=h(p,y,v),x=h(m,y,v);return(e,t)=>{e.setPipeline(t?m:p),e.setBindGroup(0,t?x:b)}}var Eu=` fn firCoverage(origin:vec3f, scale:vec3f)->f32 { if(scale.z > -2048.) {return 1.;} if(scale.z < -16384.){ let reach=-scale.z-16384.; return 1.-smoothstep(reach-min(64.,.12*reach),reach,distance(f.eye.xz,origin.xz)); } if(scale.z < -11000.){ let reach=scale.z+12288.; return 1.-smoothstep(reach-5.,reach,distance(f.eye.xyz,origin)); } if(scale.z < -6500.){ let radius=scale.z+8192.; let reach=abs(radius); let d=distance(origin.xz,f.eye.xz); let mesh=1.-smoothstep(reach-min(18.,.22*reach),reach,d); return select(mesh,-1.-mesh,radius<0.); } let radius = scale.z + 4096.; let reach = abs(radius); let delta = f.eye.xyz - origin; let d = length(vec3f(delta.xz, max(0.,max(-delta.y,delta.y-13.*scale.y)))); let band = clamp(.24*reach,4.,22.); let mesh = 1.-smoothstep(reach-band,reach,d); return select(mesh,-1.-mesh,radius<0.); } fn emptyCoverage(weight:f32)->bool { return weight==0.||weight== -2.; } fn firHidden(pixel:vec2f,coverage:f32)->bool { if(coverage==1.) {return false;} let threshold = fract(52.9829189*fract(dot(pixel,vec2f(.06711056,.00583715)))); return select(threshold>=coverage,threshold< -1.-coverage,coverage<0.); } `,Du=` const firSpan = 16.; const firCenter = vec3f(0,6,0); const firSensor = vec2f(1.5,-1.); fn firBasis(eye:vec3f)->mat3x3f { var right = vec3f(1,0,0); if (dot(eye.xz,eye.xz) > 1e-8) { right = normalize(vec3f(eye.z,0,-eye.x)); } return mat3x3f(right,cross(eye,right),eye); } fn firAxes(cell:vec2i)->mat3x3f { let p = vec2f(cell)/6.; let xz = vec2f(p.x+p.y-1.,p.x-p.y); return firBasis(normalize(vec3f(xz.x,max(0.,1.-abs(xz.x)-abs(xz.y)),xz.y))); } @group(0) @binding(21) var sprays:texture_2d_array<f32>; @group(0) @binding(22) var crowns:texture_2d_array<f32>; @group(0) @binding(23) var reduced:texture_storage_2d_array<rgba8unorm,write>; struct CaptureFir { @builtin(position) clip:vec4f, @location(0) uv:vec2f, @location(1) @interpolate(flat) material:i32, @location(2) point:vec3f, } @vertex fn captureFir(@location(0) p:vec4f,@location(1) uv:vec2f, @builtin(instance_index) view:u32)->CaptureFir { let cell = vec2i(i32(view%7u),i32(view/7u)); let q = (p.xyz-firCenter)*firAxes(cell)/firSpan; let st = (vec2f(cell)+.5+q.xy*firSensor)/7.; return CaptureFir(vec4f(st*vec2f(2,-2)+vec2f(-1,1),.5+q.z,1.),uv,i32(p.w),p.xyz); } @fragment fn firInk(i:CaptureFir)->@location(0) vec4f { let dx = dpdx(i.uv); let dy = dpdy(i.uv); let normal = normalize(cross(dpdy(i.point),dpdx(i.point))); if (i.material==123) {return vec4f(.37,0.,i.clip.z,1.);} if (i.material==64) {return vec4f(.27,.46,i.clip.z,1.);} let spray = i.material==121; let leaf = textureSampleGrad(sprays,clampS,i.uv,select(0,5,spray),dx,dy); let cutoff = select(.45,mix(.32,.19,smoothstep(.006,.057,max(length(dx),length(dy)))),spray); if (leaf.a<cutoff) {discard;} let open = smoothstep(.22,2.,length(i.point.xz)+.066*i.point.y); let exposure = (.56+.73*leaf.g)*(.77+.25*normal.y); return vec4f(leaf.r*(.72+.28*open),.12+.66*exposure,i.clip.z,1.); } @compute @workgroup_size(8,8) fn reduceFir(@builtin(global_invocation_id) id:vec3u) { if (any(id.xy>=textureDimensions(reduced))) {return;} let p = vec2i(id.xy)*2; let a = textureLoad(crowns,p,id.z,0); let b = textureLoad(crowns,p+vec2i(1,0),id.z,0); let c = textureLoad(crowns,p+vec2i(0,1),id.z,0); let d = textureLoad(crowns,p+1,id.z,0); textureStore(reduced,id.xy,id.z,.25*(a+b+c+d)); } struct FirCard { @builtin(position) clip:vec4f, @location(0) point:vec3f, @location(1) @interpolate(flat) eye:vec3f, @location(2) @interpolate(flat) origin:vec4f, @location(3) @interpolate(flat) scale:vec4f, @location(4) @interpolate(flat) layer:i32, @location(5) @interpolate(flat) cell:vec2i, @location(6) @interpolate(flat) weights:vec3f, @location(7) @interpolate(flat) weight:f32, } fn firRotate(p:vec3f,a:f32)->vec3f { let xz = mat2x2f(cos(a),-sin(a),sin(a),cos(a))*p.xz; return vec3f(xz.x,p.y,xz.y); } @vertex fn firCard(@location(0) origin:vec4f,@location(1) rawScale:vec4f, @builtin(vertex_index) vertex:u32)->FirCard { let weight = firCoverage(origin.xyz,rawScale.xyz); if (emptyCoverage(weight)) { var hidden:FirCard; hidden.clip=vec4f(0.,0.,-1.,1.); return hidden; } let scale = rawScale.xyxw; let eye = (firRotate(f.eye.xyz-origin.xyz,-origin.w)/scale.xyz-firCenter)/firSpan; let basis = firBasis(normalize(eye)); let corners = array<vec2f,6>(vec2f(-1,-1),vec2f(1,-1),vec2f(-1,1), vec2f(-1,1),vec2f(1,-1),vec2f(1,1)); let xy = corners[vertex%6u]*vec2f(.335,.5); let point = basis[0]*xy.x+basis[1]*xy.y; let relative = firRotate((point-eye)*firSpan*scale.xyz,origin.w); let p = eye.xz/max(.00001,abs(eye.x)+abs(eye.z)+max(0.,eye.y)); let grid = clamp(3.+3.*vec2f(p.x+p.y,p.x-p.y),vec2f(0),vec2f(6)); let cell = min(vec2i(grid),vec2i(5)); let t = grid-vec2f(cell); let weights = vec3f(1.-max(t.x,t.y),t.x-t.y,min(t.x,t.y)); let species = i32(vertex/6u); let layer = select(species,i32(abs(origin.w)*13.)%3,species==3); return FirCard(f.projection*vec4f(relative,1.),point,eye,origin,scale,layer,cell,weights,weight); } fn firTexel(cell:vec2i,uv:vec2f,layer:i32,lod:f32)->vec4f { if (any(abs(uv*firSensor)>vec2f(.5))) {return vec4f(0);} let st = vec2f(cell)+clamp(.5+uv*firSensor,vec2f(.045),vec2f(.955)); return textureSampleLevel(crowns,clampS,st/7.,layer,lod); } struct FirPixel { @location(0) color:vec4f, @builtin(frag_depth) depth:f32, } fn firSurface(i:FirCard)->FirPixel { let footprint = max(length(dpdx(i.point)),length(dpdy(i.point))); let lod = clamp(log2(footprint*f32(textureDimensions(crowns).x)/7.)-.35,0.,4.); if (firHidden(i.clip.xy,i.weight)) {discard;} let ray = normalize(i.eye-i.point); let stepCell = select(vec2i(0,1),vec2i(1,0),i.weights.y>0.); let cells = array<vec2i,3>(i.cell,i.cell+stepCell,i.cell+1); var ink = vec4f(0); var offset = 0.; for (var k=0; k<3; k++) { let weight = abs(i.weights[k]); if (weight<.001) {continue;} let basis = firAxes(cells[k]); let q = i.point*basis; let dir = ray*basis; let inv = 1./max(.4,dir.z); let slope = dir.xy*inv; let uv = q.xy-slope*q.z; var correction = 0.; if (lod<3.5) { let probe = firTexel(cells[k],uv,i.layer,max(1.15,lod)); correction = (probe.b-.5*probe.a)/max(.12,probe.a)*(1.-smoothstep(2.,3.5,lod)); } let sample = weight*firTexel(cells[k],uv+slope*correction,i.layer,lod); ink += sample; offset += (sample.b-(.5+q.z)*sample.a)*inv; } if (ink.a<mix(.39,.23,smoothstep(1.,4.,lod))) {discard;} let mat = ink.rgb/ink.a; let local = firCenter+firSpan*(i.point+ray*(offset/ink.a)); let relative = i.origin.xyz-f.eye.xyz+firRotate(local*i.scale.xyz,i.origin.w); let clip = f.projection*vec4f(relative,1.); let p = f.eye.xyz+relative; let n = normalize(firRotate(vec3f(local.x,.49+.066*local.y,local.z),i.origin.w)); let occ = visibilityAt(p,n); let sun = beam()*(terrainLight(p)*deckLight(p)*(1.-.85*f.settings.y)); let day = daylight(); let cold = mix(vec3f(.034,.059,.12),vec3f(.21,.34,.53),day); let drift = noise(p.xz*1.71+p.y*.58)-.5; let snow = snowLoad(p,climate(p.xz).b); let load = smoothstep(.26,.88,snow*((mat.g-.12)/.66+.14*drift)); let green = mix(vec3f(.012,.055,.034),vec3f(.045,.123,.069),.5+.5*sin(local.z*9.+i.scale.w*12.)); let shade = .27+mat.r*mat.r*1.23; let frost = snowWhite*(.83+.29*smoothstep(.17,.91,mat.r+.29*drift)); let albedo = mix(green*shade,frost*(.45+.58*shade),load); let ambient = cold*(.65+.23*n.y)*(.74+.26*occ); let scatter = .265+.51*max(0.,dot(n,lightDir())); let bounce = day*vec3f(.095,.141,.062)*(.42+.58*mat.r); let lit = albedo*(ambient+sun*occ*scatter+(1.-load)*(bounce+sun*.135)); let bark = vec3f(.085,.058,.042)*(ambient+sun*occ*scatter); let foliage = smoothstep(.04,.25,mat.g); var color = mix(bark,lit,foliage); if (length(relative)<240.) { color += localLight(p,n,mix(vec3f(.085,.058,.042),albedo,foliage),.85); } let pixel = max(.035,footprint*firSpan*i.scale.y); color = finishSnow(color,p.xz,n,normalize(-relative),pixel,sun*occ,load*foliage); let radius = max(.55,3.85-.29*max(0.,local.y-2.)); let exposed = smoothstep(.08,1.,length(local.xz)/radius); color *= mix(.63,1.,exposed); return FirPixel(vec4f(color,length(relative)),clip.z/clip.w); } @fragment fn shadeFir(i:FirCard)->FirPixel { return firSurface(i); } @fragment fn shadeWoodline(i:FirCard)->@location(0) vec4f { return firSurface(i).color; } `,Ou=`@group(0) @binding(21) var needles:texture_2d_array<f32>;
@group(0) @binding(22) var basin:texture_2d<f32>;
// Keep the average albedo when the pattern is too fine to resolve.
// Derivatives are taken on the continuous surface before tiling or branching.
fn resolved(dx:vec2f,dy:vec2f,frequency:vec2f)->f32{
 let footprint=abs(dx*frequency)+abs(dy*frequency);
 return 1.-smoothstep(.14,.86,max(footprint.x,footprint.y));
}
fn filteredNoise(coord:vec2f,dx:vec2f,dy:vec2f,freq:vec2f)->f32{
 let amount=resolved(dx,dy,freq);
 if(amount<=0.){return .5;}
 return mix(.5,noise(coord*freq),amount);
}
fn reflectedLandscape(p:vec3f,r:vec3f,background:vec3f)->vec3f{
 let delta=p-basinProbe;
 let weight=1.-smoothstep(1400.,3400.,length(delta.xz));
 if(weight<=0.){return background;}
 // Reproject the view onto the local mountain belt. The probe is
 // azimuthal, with vertical slope stored linearly for the horizon.
 let dir=r*4600.+delta;
 let slope=dir.y/max(.01,length(dir.xz));
 let uv=vec2f(atan2(dir.z,dir.x)/tau+.5,.32+slope/1.15);
 let fade=smoothstep(0.,.093,min(uv.y,1.-uv.y))*weight;
 let sample=textureSampleLevel(basin,wrapS,uv,0.);
 return background*(1.-fade*sample.a)+sample.rgb*fade;
}
// Keep the shadow and color passes on the same coverage contour.
fn needleCut(layer:i32,dx:vec2f,dy:vec2f)->f32{
 if(layer==5){return mix(.32,.19,smoothstep(.006,.057,max(length(dx),length(dy))));}
 if(layer==3){return .126;}
 if(layer!=0){return .245;}
 let footprint=max(length(dx),length(dy));
 return mix(.41,.52,smoothstep(.004,.064,footprint));
}
fn firSample(uv:vec2f,layer:i32,dx:vec2f,dy:vec2f)->vec4f{
 // Integrate a slightly wider footprint for subpixel needle clusters.
 // Keep the lettering and large leaf textures at native resolution.
 let spread=select(1.,1.32,layer==0);
 return textureSampleGrad(needles,clampS,uv,layer,dx*spread,dy*spread);
}
@group(0) @binding(13) var wet:texture_2d<f32>;
struct SeatPose { seat:vec4f, angles:vec4f, action:vec4f, identity:vec4f }
@group(0) @binding(25) var<storage,read> crew:array<SeatPose>;
struct Input {
 @location(0) point:vec4f,
 @location(1) uv:vec2f,
 @location(2) origin:vec4f,
 @location(3) stretch:vec4f,
}
struct Facade {
 @builtin(position) clip:vec4f,
 @location(0) relative:vec3f,
 @location(1) uv:vec2f,
 @location(2) @interpolate(flat) info:vec4f,
 @location(3) normal:vec3f,
 @location(4) cloth:vec3f,
 @location(5) @interpolate(flat) receiver:vec4f,
}
fn turn(a:f32)->mat2x2f{return mat2x2f(cos(a),sin(a),-sin(a),cos(a));}
fn features(p:vec3f,seed:f32)->vec3f{
 let jaw=1.-smoothstep(1.19,1.304,p.y);
 let width=.939+.125*fract(seed*11.18)+jaw*(fract(seed*14.2)-.5)*.17;
 let height=.948+.103*fract(seed*17.61);
 let bridge=exp(-dot(vec2f(p.x,p.y-1.25),vec2f(p.x,p.y-1.25))*1024.);
 return vec3f(p.x*width,1.151+(p.y-1.151)*height,p.z*(1.+bridge*(fract(seed*23.)-.5)*.095));
}
fn rotateBone(q:vec4f,p:vec3f)->vec3f{
 let t=2.*cross(q.xyz,p);
 return p+q.w*t+cross(q.xyz,t);
}
fn twigThrow(q:vec3f,t:f32)->vec3f{
 let pivot=vec3f(-.36,1.29,0.);
 let swing=smoothstep(.33,.65,t);
 let raised=smoothstep(0.,.32,t)-smoothstep(.62,.96,t);
 let angle=.98*raised-2.34*(swing-smoothstep(.71,1.,t));
 let arm=vec3f(turn(-(.58-.33*swing)*raised)*(q.xy-pivot.xy),q.z);
 return pivot+vec3f(turn(angle)*arm.xz,arm.y).xzy;
}
fn place(instance:Input,mirror:bool)->Facade{
 if(instance.point.w<= -10000.){return placeCharacter(instance,mirror);}
 var i=instance;
 let coverageWeight=firCoverage(i.origin.xyz,i.stretch.xyz);
 if(i.stretch.z<= -2048.){
   // Padded lots can remain resident just outside their crossfade.
   // A completely hidden tier has no fragments in any view.
   if(emptyCoverage(coverageWeight)){
     var hidden:Facade;
     hidden.clip=vec4f(0.,0.,-1.,1.);
     return hidden;
   }
   i.stretch.z=i.stretch.x;
 }
 // Dynamic road bodies carry rigid pitch and roll instead of road grade.
 let chassis=i.stretch.w< -32.;
 if(chassis){i.stretch.y=1.;i.stretch.w=0.;}
 // Disabled sleighs encode snow (+) or soot (-) around 4 in the thrust slot.
 var coating=0.;
 // The skeleton supplies scale and pose, leaving height free for solid ice.
 if(floor(i.stretch.w)==12.&&i.stretch.y==1.){
   coating=2.;
   i.stretch.y=0.;
 }
 if(i.stretch.y<0.&&i.stretch.z>=3.&&i.stretch.z<=5.&&i.stretch.w>1.&&i.stretch.w<=2.){
   coating=i.stretch.z-4.;
   i.stretch.z=0.;
 }
 // Mission models use uniform scale. Motion history occupies the width
 // channel, so recover width from height before any pass transforms it.
 let rig=i.stretch.w;
 // Recover physical width before the snowfolk copy it into depth.
 let transient=i.stretch.x<=-4096.;
 if(transient){i.stretch.x=-4096.-i.stretch.x;}
 let rime=rig>=40.&&rig<46.;
 let throwing=max(0.,1.-i.stretch.z);
 let armLift=max(0.,i.stretch.z-1.);
 if(rime){
   i.stretch.w=fract(rig)/.91;
   i.stretch.z=i.stretch.x;
 }
 let prop=rig>=32.&&rig<=36.;
 if(prop){i.stretch.w=.1;}
 let fallen=i.origin.w<= -65536.;
 let a=select(i.origin.w,0.,fallen);
 // Keep wing beats, breathing and blinks in a fixed pose while tumbling.
 let poseTime=select(f.eye.w,0.,fallen);
 var p=i.point.xyz*i.stretch.xyz;
 if(floor(rig)==61.){
   p=twigThrow(vec3f(-1.1,1.52,.22),i.stretch.z)*i.stretch.x+i.point.xyz*fract(rig);
   i.stretch.w=.31;
 }
 // Negative width is a rigid vehicle's motion tag. Its scale is one.
 if(i.stretch.x<0.){p.x=i.point.x*select(1.,i.stretch.y,prop);}
 // Animate the same silhouette in color, depth, reflection and shadow.
 if(rig>=49.&&rig<=50.){
   let pivot=vec2f(.051,.115*sign(i.point.z));
   p=vec3f(i.point.x,pivot+turn(6.283185*fract(rig))*(i.point.yz-pivot))*i.stretch.xyz;
   i.stretch.w=.22;
 }
 // Pins are fixed to the moving drum. Keep the table and comb still.
 if(rig>=54.&&rig<55.){
   let axle=vec2f(.14,-.149);
   p=vec3f(i.point.x,axle+turn(6.283185*fract(rig))*(i.point.yz-axle))*i.stretch.xyz;
   i.stretch.w=.35;
 }
 if(rig==48.){
   let q=i.point.xyz;
   let arm=abs(q.x)>.058&&q.y<.245&&q.y>.114;
   if(q.y<.138||arm){
     let pivot=vec2f(select(.14,.228,arm),0.);
     let beat=turn(sign(q.x)*select(.51,-.43,arm)*sin(poseTime*10.74));
     p=vec3f(q.x,pivot+beat*(q.yz-pivot))*i.stretch.xyz;
   }
   i.stretch.w=.21;
 }
 if(prop&&rig>32.){
   let q=i.point.xyz;
   if(rig==33.){
     let t=f.eye.w*4.4-q.x*5.4+q.y*.96+i.origin.x;
     p.z+=i.stretch.y*q.x*(.107*sin(t)+.029*sin(2.*t));
   }else{
     let giant=rig==34.;
     let t=f.eye.w*select(select(9.,16.,rig==36.),2.5,giant)+i.origin.y*.64;
     let beat=sin(t)*sign(q.x);
     let foot=1.-smoothstep(.28,.8,q.y);
     let arm=smoothstep(.34,.55,abs(q.x))*(1.-smoothstep(.72,1.36,q.y));
     let stride=select(.184,.063,giant);
     p.z+=i.stretch.y*stride*beat*(foot-arm);
     p.y+=i.stretch.y*(foot*stride*.53*max(0.,cos(t)*sign(q.x))+.022*(1.-foot)*sin(t*2.));
   }
 }
 // Cabin hardware shares the negative seat index but stays at unit depth.
 if(i.stretch.z<0.&&i.stretch.w<2.){p.z=i.point.z;}
 // Rigid couriers use the vertical scale slot for their climb angle.
 if(i.stretch.y<0.){p=vec3f(i.point.x,turn(-1.-i.stretch.y)*i.point.yz);}
 if(i.point.w==35.&&i.stretch.y<0.&&i.stretch.z>=0.){
   let z=nozzle.z+(i.point.z-nozzle.z)*max(.001,i.stretch.z);
   p=vec3f(i.point.x,turn(-1.-i.stretch.y)*vec2f(i.point.y,z));
 }
 var mat=i.point.w;
 if(mat>=442.&&mat<=448.&&mat!=445.){
   p=i.point.xyz;
   if(mat==443.||mat==444.){
     let phase=i.stretch.z-1.+select(pi,0.,mat==443.);
     let step=(i.stretch.y-1.)*(1.-smoothstep(.01,.065,p.y));
     p.z+=step*.037*sin(phase);
     p.y+=step*.027*max(0.,cos(phase));
   }
 }
 if(mat>=446.&&mat<=448.){mat=select(select(73.,33.,mat==447.),398.,mat==448.);}
 if(mat>=430.&&mat<=441.){
   p=i.point.xyz;
   let t=poseTime+floor(rig)*3.;
   let flight=i.stretch.y-1.;
   let bite=i.stretch.z-1.;
   let nap=fract(rig)*2.;
   if(mat>=440.){
     let joint=vec2f(.07*sign(p.x),.217);
     let flex=smoothstep(.21,.45,abs(p.x));
     let beat=mix(1.14+.043*sin(t*1.4),.18+.94*sin(t*23.-.62*flex),flight);
     p=vec3f(joint+turn(beat*sign(p.x))*(p.xy-joint),p.z);
   }else if(mat==435.||mat==436.){
     let weight=smoothstep(.14,.61,-p.z);
     p.x+=weight*(.137*sin(t*2.+p.z*8.)+.15*nap);
     p.y+=weight*(.052*sin(t*4.+p.z*5.)-.061*nap);
   }else if(mat>=432.){
     if(mat>=437.&&p.z<.31){
       let blink=max(nap,pow(max(0.,cos(t*1.76)),97.));
       p.y=.347+(p.y-.347)*(1.-.965*blink);
       p.z=.24+(p.z-.24)*(1.-.972*blink);
       if(mat!=437.){p.x*=1.-.53*blink;}
     }
     if(mat==434.){p.y-=.025*bite*(.55+.45*sin(t*17.));}
     let joint=vec2f(.203,.09);
     p=vec3f(p.x,joint+turn(bite*.834+nap*.46+.025*sin(t*2.14))*(p.yz-joint));
   }
   if(mat<=431.){
     let tuck=flight*(1.-smoothstep(.04,.132,p.y));
     p.z-=.065*tuck;
     p.y+=.054*tuck;
   }
   p.y+=smoothstep(.04,.23,p.y)*.005*sin(t*2.14);
 }
 if(mat==399.){
   let beat=rig*3.-1.-.11*sin(p.z*26.)*abs(p.x)*6.;
   p=vec3f(turn(sign(p.x)*beat)*p.xy,p.z);
 }
 if(mat>=1428.&&mat<=1430.){
   // Weather bell rotates at the hanger. Clapper trails the lip.
   let angle=(i.stretch.w-.5)*select(1.,.55,mat==1430.);
   p=vec3f(turn(angle)*p.xy,p.z);
   mat=select(mat-1355.,12.,mat==1430.);
   i.stretch.w=.5;
 }
 if(mat==392.||mat==393.){
   let unlock=clamp((fract(rig)-.5)/.49,0.,1.);
   let seatZ=select(.184,-.655,p.z< -.35);
   p.z=mix(p.z,seatZ-.118,unlock);
   mat=select(12.,15.,mat==393.);
 }
 if(mat==1133.&&rig>.5){
   // Slide the glass aft before the first boarding platform rises.
   let open=clamp((fract(rig)-.5)/.49,0.,1.);
   p.z-=3.21*open;
   p.y+=1.41*sin(open*pi);
 }
 if(rime){
   if(mat==155.||mat==1155.){
     let dye=floor((rig-40.)*.5);
     mat+=select(0.,2.+dye,dye>0.);
   }
   let k=i.stretch.x;
   let q=i.point.xyz;
   if(mat==6.){
     // Rotate the forked twigs at the shoulder, then bring the
     // throwing hand forward as it passes the ball.
     let side=sign(q.x);
     let angle=side*(.14*sin(f.eye.w*2.8+i.origin.x)+armLift*select(.29,.94,q.x<0.));
     let pivot=vec2f(.36*side,1.29);
     p=vec3f((pivot+turn(angle)*(q.xy-pivot))*k,p.z+armLift*.23*k);
   }
   if(throwing>0. && mat==6. && q.x<0.){p=twigThrow(q,throwing)*k;}
   let bend=smoothstep(.6,1.94,q.y)*k;
   p.x+=bend*(.035*sin(f.eye.w*1.9+i.origin.z)+armLift*.084);
   p.z+=bend*.081*armLift;
 }
 // A single facade triangle can span dozens of floors. Pass distances
 // to the live window band to the depth pass instead of dropping the face.
 var normalIn=vec3f(0.);
 if(mat==185.){
   mat=27.;
   if(rig>=1.&&rig<2.){
     let home=rig>=1.5;
     let base=(rig-select(1.,1.5,home))*1024.;
     normalIn.x=p.y-base;
     normalIn.z=3.89+select(0.,2.*4.15,home);
     i.stretch.w=1.9375;
   }
 }
 var coords=i.uv;
 if(mat==77.&&coords.x<0.){coords.x*=abs(i.stretch.x);}
 var variant=i.stretch.w;
 var motionTag=select(min(0.,i.stretch.x),-4096.,transient);
 if(mat>=112.&&mat<=115.){
   let limits=select(vec3f(95.,24.,40.),select(vec3f(167.,44.,78.),vec3f(235.,66.,111.),f.settings.x>16.),f.settings.x>8.);
   let reach=select(limits.x,select(limits.y,limits.z,mat>=114.),mat>=113.);
   let fade=smoothstep(.69*reach,reach,length(i.origin.xyz-f.eye.xyz));
   p.y-=1.65*i.stretch.y*fade;
   if(mat<=113.){
     let radial=sqrt(max(0.,1.-i.uv.y*i.uv.y));
     let axis=vec2f(sin(i.uv.x),cos(i.uv.x))*radial/i.stretch.xz;
     normalIn=vec3f(turn(-a)*axis,i.uv.y/i.stretch.y).xzy;
   }
   if(mat>=114.){
     let flutter=sin(dot(i.origin.xz,vec2f(.71,.34))+f.eye.w*2.3);
     p.x+=.074*flutter*pow(max(0.,i.point.y),2.);
   }
 }
 if(mat==90.||(mat>=116.&&mat<=120.&&rig<=2.)){
   // Both plant layers carry the habitat heat in stretch.z. Reuse the
   // ground's live snow field so even a local heating failure buries them.
   let short=mat==90.;
   let depth=select(i.stretch.x,.81+.44*(1.-rig),short);
   p.z=i.point.z*depth;
   let closeRange=select(22.,select(36.,50.,f.settings.x>16.),f.settings.x>8.);
   let farRange=select(40.,select(66.,90.,f.settings.x>16.),f.settings.x>8.);
   let reach=select(farRange,closeRange,short);
   let rank=a/tau;
   let end=select(.78+.22*rank,.52+.48*rank*rank,short);
   let distanceFade=1.-smoothstep(.28,end,distance(i.origin.xyz,f.eye.xyz)/reach);
   var growth=0.;
   if(distanceFade>0.){
     let snow=snowLoad(i.origin.xyz,i.stretch.z);
     growth=distanceFade*(1.-smoothstep(.09,.53,snow));
   }
   // Contract around the root. Sinking blades on a fixed radius would
   // expose a sharp circular boundary, especially on sloping ground.
   if(short){p.x+=.026*sin(f.eye.w*1.8+i.origin.x*.77+i.origin.z*.4)*max(0.,p.y*6.);}
   p*=vec3f(sqrt(growth),growth,sqrt(growth));
 }
 if(mat>=98.&&mat<=100.&&i.stretch.w<2.){
 let radial=sqrt(max(0.,1.-i.uv.y*i.uv.y));
 normalIn=vec3f(sin(i.uv.x+a)*radial,i.uv.y,cos(i.uv.x+a)*radial);
 }
 // Rigid cabin and crew normals follow the same pitch, grade and yaw
 // as their vertices. The ground vehicle grade is a shear.
 if(mat>=1000.){
   let radial=sqrt(max(0.,1.-i.uv.y*i.uv.y));
   var local=vec3f(sin(i.uv.x)*radial,i.uv.y,cos(i.uv.x)*radial);
   if(mat>=1459.&&mat<=1464.){
     let t=poseTime;
     if(mat==1464.){p.y+=.021*cos(4.*t+atan2(p.z,p.x));}
     if(mat==1461.&&i.point.z>.09){p.y-=.94*(p.y-.115*i.stretch.x)*pow(max(0.,cos(t*2.1)),85.);}
     if(i.point.y>.067){
       let nod=turn(.09*sin(t*2.3));
       p=vec3f(p.x,nod*p.yz);
       local=vec3f(local.x,nod*local.yz);
     }
   }
   if(mat>=1450.&&mat<=1458.){
     p=i.point.xyz;
     let rise=i.stretch.y-1.;
     let gaze=i.stretch.z-1.;
     if(mat>=1451.&&mat<=1456.){
       if(mat>=1454.&&p.y>2.8){
         let eyelid=rig*(1.-.944*pow(max(0.,sin(1.27*f.eye.w)),182.));
         p.y=3.319+(p.y-3.319)*(.041+.959*eyelid);
         if(mat>=1455.){
           p.z-=.286*(1.-eyelid);
           if(mat==1456.){p.x+=gaze*.141;}
         }
       }
       let lift=turn(.132*(1.-rise));
       p=vec3f(p.x,vec2f(2.5,0.)+lift*(p.yz-vec2f(2.5,0.)));
       local=vec3f(local.x,lift*local.yz);
       let glance=turn(gaze*.113);
       p=vec3f(glance*p.xz,p.y+.86*rise).xzy;
       local=vec3f(glance*local.xz,local.y).xzy;
     }else if(mat>=1457.){
       p.y+=.091*rise+.063*rig*sin(f.eye.w*1.8+abs(p.x)*4.);
     }
   }
   // Reindeer use a single articulated instance. Stretch Y and Z carry
   // speed and distance phase. The same pose runs in every depth pass.
   if(mat>=1140.&&mat<=1153.){
     p=i.point.xyz;
     let packedFeed=floor((i.stretch.y-1.)*.5);
     let speed=i.stretch.y-1.-2.*packedFeed;
     let resting=packedFeed>=256.;
     let feed=select(packedFeed,packedFeed-256.,resting);
     let drowsy=select(0.,smoothstep(0.,19.,feed),resting);
     let moving=smoothstep(0.,.25,speed);
     let phase=(i.stretch.z-1.)*pi;
     let idle=poseTime*1.72+fract(variant)*tau;
     if(mat==1143.||mat==1150.){
       let joint=deerStep(p.xz,phase,speed);
       let swing=joint.x;
       let lift=joint.y;
       let hip=vec2f(.97,joint.z);
       let thigh=turn(-swing*(1.-smoothstep(.55,1.11,p.y)));
       p=vec3f(p.x,hip+thigh*(p.yz-hip));
       local=vec3f(local.x,thigh*local.yz);
       let knee=turn(lift*1.12*(1.-smoothstep(.27,.55,p.y)));
       p=vec3f(p.x,vec2f(.45,p.z)+knee*vec2f(p.y-.45,0.));
       local=vec3f(local.x,knee*local.yz);
       p.y+=(lift*.34-.46*swing*swing)*(1.-smoothstep(.22,.82,p.y));
     }
     // The eyelids close around the tilted cornea. A resting animal
     // occasionally raises its lids with a slow listening movement.
     if(mat==1149.){
       let blink=smoothstep(.982,.998,sin(idle*.91+variant*11.));
       let listen=smoothstep(.94,1.,sin(idle*.32));
       let lid=mix(blink,1.-.82*listen,drowsy);
       let center=1.718+.09*(abs(p.x)-.158);
       let corner=clamp((p.z-1.023)/.042,-1.,1.);
       p.y=center+(p.y-center)*(1.-.87*lid)-.006*(1.-corner*corner)*lid;
       // The closed lid is fur and lash, without the wet eye highlight.
       if(lid>.89){mat=1153.;}
     }
     // Brief ear flicks pivot around the root, independently of the neck.
     if(mat==1145.){
       let side=sign(p.x);
       let flick=pow(max(0.,sin(idle*1.37+side)),18.);
       let turnEar=turn(side*(.21*flick-.27*moving-.48*drowsy));
       let root=vec2f(.15*side,1.79);
       p=vec3f(root+turnEar*(p.xy-root),p.z);
       local=vec3f(turnEar*local.xy,local.z);
     }
     let nod=turn((.034*sin(idle)+.049*moving*cos(phase*2.))*smoothstep(1.21,1.53,p.y));
     let neck=vec2f(1.43,.74);
     p=vec3f(p.x,neck+nod*(p.yz-neck));
     local=vec3f(local.x,nod*local.yz);
     p.y+=smoothstep(.28,.94,p.y)*(.007*sin(idle)+.035*moving*sin(2.*phase));
     let graze=feed/128.;
     if(graze>.0001 && mat!=1140.&&mat!=1143.&&mat!=1144.&&mat!=1150.){
       let blend=select(1.,smoothstep(.906,1.235,p.y),mat==1141.);
       let hinge=vec2f(1.07,.37);
       let dip=turn(graze*blend*(1.512+.027*sin(idle*1.45)));
       p=vec3f(p.x,hinge+dip*(p.yz-hinge));
       local=vec3f(local.x,dip*local.yz);
       if(mat==1142.){p.z+=.009*graze*sin(idle*5.4)*(1.-smoothstep(.14,.38,p.y));}
     }
     if(i.stretch.z>=5.){
       let species=floor((i.stretch.z-5.)*.5);
       variant=2.1+species*.3;
       if(species<3.){p*=select(select(1.28,.633,species==1.),.738,species==2.);}
     }else if(i.stretch.z>=3.){p*=.68;}
     if(i.stretch.x>=2. && (mat==1143.||mat==1150.)){
       let leg=select(0u,1u,i.point.x<0.)+select(0u,2u,i.point.z<0.);
       let bias=f32((u32(i.stretch.x-2.)>>(5u*leg))&31u)-21.;
       p.y+=bias*.015*(1.-smoothstep(.123,.86,i.point.y));
     }
   }
   if((mat>=1230.&&mat<=1242.)||mat==1379.||mat==1380.){
     p=i.point.xyz;
     let collie=variant>1.8;
     let fox=variant>1.&&variant<1.5;
     let size=select(select(1.-.067*round((variant-.12)/.28),.55,fox),.73,variant>1.5);
     if(fox&&mat==1234.){
       let brush=smoothstep(.47,.73,-p.z);
       p.x*=1.+.67*brush;
       p.y+=brush*(.12+.43*(p.y-.35));
       p.z-=.33*brush;
     }
     if(fox&&(mat==1239.||mat==1242.)){p.y+=.38*(p.y-1.006);}
     let phase=(i.stretch.z-1.)*pi;
     let activity=floor((i.stretch.y-1.)*.5);
     let speed=clamp(i.stretch.y-1.-2.*activity,0.,1.);
     let t=poseTime+variant*4.57;
     let side=sign(p.x);
     let moving=smoothstep(0.,.22,speed);
     let bound=smoothstep(.57,.93,speed);
     let sit=select(0.,i.stretch.z-1.,collie&&activity>=3.);
     let doze=select(0.,sit,activity==4.);
     let stalk=select(0.,1.,activity==1.);
     let alert=select(0.,1.,activity==2.);
     let bob=.006*sin(3.12*t)+moving*(.034+.037*bound)*sin(2.*phase)-.047*stalk;
     if(mat==1232.||mat==1233.){
       let rear=p.z<0.;
       let angle=phase+select(0.,pi,side<0.)+select(0.,pi,rear)-bound*select(.0,2.13,side<0.);
       let stance=fract(angle/tau);
       let grip=1.-smoothstep(.055,.628,p.y);
       let foot=select(.24-.96*stance,-.24+.48*smoothstep(.5,1.,stance),stance>.5);
       let bend=(.105+.09*bound)*max(0.,-sin(angle))*moving;
       p.z+=grip*foot*moving*(1.+bound*.41)+select(-1.,1.,rear)*bend*sin(grip*pi);
       let leg=select(0u,1u,side<0.)+select(0u,2u,rear);
       let bias=f32((u32(i.stretch.x)>>(6u*leg))&63u)-32.;
       p.y+=grip*(bend+.01*bias/size)+(1.-grip)*bob;
     }else{
       if(mat==1234.){
         let tip=smoothstep(.46,1.08,-p.z);
         if(collie){
           p.x+=tip*.347*sin(7.75*t)*(1.-sit);
           p.y+=tip*(.531*(1.-sit)+.209*sit);
           p.x-=tip*.463*sit;
           p.z+=tip*.43*sit;
         }
         p.x+=tip*(.116+.068*moving)*sin(2.45*t+phase*.48);
         p.y+=tip*(.276*bound+.086*alert);
       }
       if(mat>=1235.&&mat<=1242.){
         if(collie&&p.z>.615&&p.y>.908&&p.y<.988&&(mat==1238.||mat==1240.||mat==1241.)){
           p.y=.957+(p.y-.957)*(1.-.967*doze);
           if(doze>.81){mat=1238.;}
         }
         if(mat==1239.||mat==1242.){
           let swivel=turn(side*(.19*pow(max(0.,sin(3.7*t+side)),13.)-.42*bound));
           let base=vec2f(side*.1,1.);
           p=vec3f(base+swivel*(p.xy-base),p.z);
           local=vec3f(swivel*local.xy,local.z);
         }
         if(mat==1237.&&p.y<.819){p.y-=.012*bound*(1.+sin(t*11.));}
         let bend=turn(stalk*.43-alert*.14+.25*doze+.057*sin(2.17*t)+.062*moving*sin(phase));
         let pan=turn((1.-moving)*.31*sin(t*1.4)*(1.-doze));
         let joint=vec2f(.832,.379);
         p=vec3f(p.x,joint+bend*(p.yz-joint));
         p=vec3f(pan*(p.xz-vec2f(0.,.4))+vec2f(0.,.4),p.y).xzy;
         local=vec3f(local.x,bend*local.yz);
         local=vec3f(pan*local.xz,local.y).xzy;
       }
       p.y+=bob;
     }
     if(collie){
       let leg=mat==1232.||mat==1233.;
       let ankle=select(1.,smoothstep(.065,.588,p.y),leg);
       let rear=1.-smoothstep(-.36,.231,p.z);
       let low=mix(.431*rear,.398,doze);
       if(leg){
         p.z+=select(.314*doze,.202,rear>.5)*(1.-ankle)*sit;
         p.x+=side*.045*doze*(1.-ankle);
       }
       p.y-=low*sit*ankle;
       if(mat>=1235.&&mat<=1242.){p.y-=.19*doze;}
       if(mat==1231.||mat==1379.||mat==1380.){
         p.y-=.12*doze*smoothstep(.588,.95,i.point.y);
         p.z+=.05*doze*smoothstep(.588,.95,i.point.y);
       }
     }
     p*=size;
   }
   if((mat>=1258.&&mat<=1265.)||mat==1269.){
     p=i.point.xyz;
     let flap=i.stretch.x-1.;
     let t=poseTime+variant*3.7;
     let sleep=select(0.,1.,i.stretch.y==3.);
     let sing=select(0.,1.,i.stretch.y==2.);
     let side=sign(p.x);
     let pulse=sin(47.*t);
     if(mat==1263.){
       let root=vec3f(.035*side,.094,.014);
       let extend=turn(1.21*side*flap);
       let wing=turn(side*flap*(.21+.96*pulse));
       var arm=p-root;
       let fan=turn(1.22*flap);
       arm=vec3f(extend*arm.xz,arm.y).xzy;
       arm=vec3f(arm.x,fan*arm.yz);
       p=root+vec3f(wing*arm.xy,arm.z);
       local=vec3f(extend*local.xz,local.y).xzy;
       local=vec3f(local.x,fan*local.yz);
       local=vec3f(wing*local.xy,local.z);
     }else if(mat==1259.||mat==1260.||mat==1261.||mat==1265.||mat==1269.){
       if(mat==1269.){p.y-=sing*.009*(.6+.4*sin(63.*t));}
       if(mat==1260.||mat==1261.){p.y=.128+(p.y-.128)*(1.-.97*sleep);}
       let turnHead=turn((1.-flap)*(.68*sin(t*3.7)+.23*sin(9.*t))*(1.-sleep)+sleep*1.42);
       let tilt=turn(.38*sleep-.34*sing-.09*sin(5.*t));
       let anchor=vec3f(0.,.088,.028);
       p-=anchor;
       p=vec3f(p.x,tilt*p.yz);
       p=anchor+vec3f(turnHead*p.xz,p.y).xzy;
       local=vec3f(local.x,tilt*local.yz);
       local=vec3f(turnHead*local.xz,local.y).xzy;
     }else if(mat==1264.){
       p.y+=(-p.z-.06)*(.17*sin(t*8.)-.41*flap);
     }else if(mat==1262.){
       p.z-=flap*.046;
       p.y+=flap*.023;
     }
     p.y+=.009*flap*pulse+smoothstep(.01,.06,p.y)*(.0025*sin(t*5.9)-.014*sleep);
   }
   if(mat>=1419.&&mat<=1427.){
     let walk=floor(i.stretch.w);
     let grip=(fract(i.stretch.w)-.2)/.6;
     let t=poseTime*12.;
     if(mat==1422.){
       let angle=turn(sign(p.x)*walk*.51*sin(t));
       p=vec3f(p.x,vec2f(.079,0.)+angle*(p.yz-vec2f(.079,0.)));
       local=vec3f(local.x,angle*local.yz);
     }
     if(mat==1423.){
       let joint=vec2f(.097*sign(p.x),0.);
       let angle=turn(sign(p.x)*.43*grip);
       p=vec3f(joint+angle*(p.xz-joint),p.y).xzy;
       local=vec3f(angle*local.xz,local.y).xzy;
     }
   }
   if(mat>=1409.&&mat<=1418.){
     p=i.point.xyz;
     let batch=floor(i.stretch.w*10.);
     let phase=poseTime*15.+batch*2.2;
     let eyelid=max(i.stretch.y-1.,1.-smoothstep(.005,.027,abs(fract(poseTime*(.194+.013*batch)+batch*.38)-.5)));
     if(mat==1411.||(mat==1410.&&p.y>.179&&p.y<.188)){
       p.y=.18+(p.y-.18)*(1.-.86*eyelid);
       if(mat==1410.){p.z-=.011*eyelid;}
       p.x+=.0017*sin(phase*.086)*(1.-eyelid);
     }
     let walk=i.stretch.x-1.;
     let foot=mat==1413.||mat==1416.;
     let hand=mat==1414.||mat==1417.;
     if(foot||hand){
       let pivot=vec2f(select(.118,.059,foot),0.);
       let hold=select(0.,i.stretch.z-1.,hand);
       let grip=turn(sign(p.x)*hold*1.42);
       let shoulder=vec2f(sign(p.x)*.027,0.);
       p=vec3f(shoulder+grip*(p.xz-shoulder),p.y).xzy;
       local=vec3f(grip*local.xz,local.y).xzy;
       let swing=turn(sign(p.x)*select(.32,-.56,foot)*walk*sin(phase)*(1.-hold));
       p=vec3f(p.x,pivot+swing*(p.yz-pivot));
       local=vec3f(local.x,swing*local.yz);
       if(foot){p.y+=.013*walk*max(0.,cos(phase)*sign(p.x));}
     }
     let flat=i.stretch.y-1.;
     let rise=turn(-flat*1.571);
     let sway=turn((.028+.042*walk)*sin(phase*.19)*(1.-flat));
     p=vec3f(sway*p.xy,p.z);
     local=vec3f(sway*local.xy,local.z);
     p=vec3f(p.x,rise*p.yz+vec2f(.021*flat,0.));
     local=vec3f(local.x,rise*local.yz);
   }
   if(mat>=1400.&&mat<=1408.){
     p=i.point.xyz;
     let spread=i.stretch.x-1.;
     let side=sign(p.x);
     if(mat>=1406.){
       let joint=vec3f(.384*side,1.12,.183);
       let phase=poseTime*5.73-max(0.,abs(p.x)-1.)*.43;
       let fold=turn(-side*1.194*(1.-spread));
       let beat=turn(side*mix(-.354,.17+.56*sin(phase),spread));
       p-=joint;
       p.x*=.483+.517*spread;
       p.z*=.361+.639*spread;
       p=vec3f(fold*p.xz,p.y).xzy;
       p=joint+vec3f(beat*p.xy,p.z);
       local=vec3f(fold*local.xz,local.y).xzy;
       local=vec3f(beat*local.xy,local.z);
     }else if(mat==1405.){
       let tuck=turn(spread*1.31);
       p=vec3f(p.x,tuck*(p.yz-vec2f(.784,0.))+vec2f(.784,0.));
       local=vec3f(local.x,tuck*local.yz);
     }else if(p.y>1.53){
       let bend=turn(-.06*sin(poseTime*1.42)-spread*.26);
       let pivot=vec2f(1.53,.82);
       let st=smoothstep(1.53,2.,p.y);
       p=vec3f(p.x,mix(p.yz,pivot+bend*(p.yz-pivot),st));
       local=vec3f(local.x,bend*local.yz);
     }
   }
   if(mat>=1381.&&mat<=1390.){
     p=i.point.xyz;
     let spread=i.stretch.x-1.;
     let gait=clamp(1.-abs(i.stretch.y-2.),0.,1.);
     let peck=i.stretch.z-1.;
     let side=sign(p.x);
     let t=poseTime+variant*5.;
     if(mat==1388.||mat==1389.){
       let root=vec3f(side*.043,.115,.022);
       let fold=turn(side*(spread-1.)*1.41);
       let beat=turn(side*mix(-.58,.16+.94*sin(36.*t-abs(p.x)*5.),spread));
       p-=root;
       p=vec3f(fold*p.xz,p.y).xzy;
       p.x*=.355+.645*spread;
       p.z*=.62+.38*spread;
       p=root+vec3f(beat*p.xy,p.z);
       local=vec3f(fold*local.xz,local.y).xzy;
       local=vec3f(beat*local.xy,local.z);
     }
     if(mat==1387.){
       let ankle=1.-smoothstep(.009,.057,p.y);
       let slope=select(1.,-1.,variant>.61);
       p.y+=slope*p.x*.361*ankle*clamp(i.stretch.y-2.,0.,1.);
       p.z+=ankle*(side*.031*gait*sin(t*17.)-.056*spread);
       p.y+=ankle*(.019*gait*max(0.,side*cos(t*17.))+.042*spread);
     }else{
       if(mat>=1382.&&mat<=1386.){
         let nod=turn(1.221*peck+.364*spread+.038*sin(t*8.));
         let weight=select(1.,smoothstep(.11,.153,p.y),mat==1382.);
         let pan=turn((1.-peck)*(1.-spread)*.593*sin(t*3.1));
         let joint=vec3f(0.,.12,.061);
         var h=p-joint;
         h=vec3f(pan*h.xz,h.y).xzy;
         h=vec3f(h.x,nod*h.yz);
         p=mix(p,joint+h+vec3f(0.,-.039*peck,.015*gait*cos(t*17.)),weight);
         local=vec3f(pan*local.xz,local.y).xzy;
         local=vec3f(local.x,nod*local.yz);
       }
       p.y+=.006*gait*abs(cos(t*17.))+.002*sin(t*5.);
     }
   }
   if(mat>=1360.&&mat<=1378.){
     p=i.point.xyz;
     let t=poseTime+variant*3.;
     let side=sign(p.x);
     if(mat<=1370.){
       let nap=i.stretch.x-1.;
       let gait=i.stretch.y-1.;
       let spring=max(0.,i.stretch.z-1.);
       let nose=max(0.,1.-i.stretch.z)*1.25;
       let stride=19.4*t;
       let tuck=.056*nap+.018*nose;
       let chest=.005*sin(2.19*t)+gait*.018*(1.+sin(stride*2.));
       if(mat>=1369.){
         let rear=mat==1370.;
         let beat=select(side,-side,rear)*gait;
         let reach=beat*sin(stride);
         let lift=max(0.,beat*cos(stride));
         let ankle=1.-smoothstep(.026,.204,p.y);
         p.z+=ankle*(reach*.122+select(.067,-.089,rear)*spring+select(.078,.012,rear)*nap);
         p.y+=ankle*(.077*lift+.083*spring)+(.003-tuck+chest)*(1.-ankle);
         p.y*=1.-.32*nap;
       }else{
         if(mat==1368.){
           let u=smoothstep(.187,.68,-p.z);
           let curl=turn(-nap*(.37+1.26*u)+.31*sin(t*2.8+u*3.)*(1.-nap));
           p=vec3f(curl*(p.xz+vec2f(0.,.184))-vec2f(0.,.184),p.y).xzy;
           p.y-=u*(.278*nap+.102*spring);
           local=vec3f(curl*local.xz,local.y).xzy;
         }else if(mat!=1360.){
           let blink=max(nap,smoothstep(.982,1.,cos(t*1.63)));
           if((mat==1363.||mat==1364.||mat==1366.)&&p.y>.281){
             p.y=.312+(p.y-.312)*(1.-.948*blink);
             if(mat==1366.){p.z-=.028*blink;}
             if(mat==1363.&&blink>.89){mat=1364.;}
           }
           if(mat==1362.||mat==1365.){p.x+=side*.027*smoothstep(.352,.46,p.y)*sin(t*5.+side)*max(0.,sin(t*2.));}
           let pivot=vec3f(0.,.264,.163);
           let pan=turn(.13*sin(t*2.)+.46*nap+.31*nose*sin(t*4.));
           let nod=turn(.073*sin(t*3.)+.38*nap+.78*nose);
           p-=pivot;
           p=vec3f(p.x,nod*p.yz);
           p=pivot+vec3f(pan*p.xz,p.y).xzy;
           p.y-=.102*nap+.089*nose;
           local=vec3f(local.x,nod*local.yz);
           local=vec3f(pan*local.xz,local.y).xzy;
         }else{
           p.y-=smoothstep(.061,.207,p.z)*(.092*nap+.079*nose);
         }
         p.y+=chest-tuck;
       }
     }else if(mat<1378.){
       let run=i.stretch.x-1.;
       let beat=sin(36.*t);
       if(mat==1376.){
         p.z+=side*sign(p.z)*.033*beat*run;
         p.y+=.011*run*max(0.,side*sign(p.z)*cos(36.*t));
       }else if(mat==1377.){
         p.x+=smoothstep(.067,.249,-p.z)*.054*sin(8.*t+p.z*35.);
       }else{
         p.y+=.003*cos(t*9.)+.007*run*beat*beat;
         if(mat>1371.){p.x+=.008*sin(t*12.);}
       }
     }
   }
   if(mat>=1349.&&mat<=1359.&&mat!=1357.){
     p=i.point.xyz;
     let spread=min(1.,i.stretch.x-1.);
     let side=sign(p.x);
     let skim=max(0.,i.stretch.x-2.);
     let t=poseTime+.021*i.origin.x+.015*i.origin.z;
     let lift=smoothstep(.18,.64,sin(t*2.1))*(1.-skim);
     let stroke=sin(t*24.-abs(p.x)*1.52)*lift;
     if(mat==1354.||mat==1355.){
       let pivot=vec3f(side*.051,.149,.021);
       p-=pivot;
       let fold=turn(side*(spread-1.)*1.48);
       let beat=turn(side*(.122+.542*stroke+.42*skim));
       p=vec3f(fold*p.xz,p.y).xzy;
       p.z*=.403+.597*spread;
       p.x*=.46+spread*.54;
       p=pivot+vec3f(beat*p.xy,p.z);
       local=vec3f(fold*local.xz,local.y).xzy;
       local=vec3f(beat*local.xy,local.z);
     }
     if(mat==1352.&&p.y<.11){
       let tuck=turn(spread*1.49);
       p=vec3f(p.x,vec2f(.092,0.)+tuck*(p.yz-vec2f(.092,0.)));
       local=vec3f(local.x,tuck*local.yz);
     }
     if(mat>=1350.&&mat<=1353.&&p.y>.113){
       let pan=turn(.55*(1.-spread)*sin(2.6*t));
       p=vec3f(pan*(p.xz-vec2f(0.,.097))+vec2f(0.,.097),p.y).xzy;
       local=vec3f(pan*local.xz,local.y).xzy;
     }
     if(mat>=1358.){
       let bite=vec3f(0.,.166,.215);
       p=bite+(p-bite)*max(0.,variant-.1);
     }
     let pitch=turn(1.-i.stretch.z+.73*skim);
     let bank=turn(i.stretch.y-1.);
     p.y-=.127;
     p=vec3f(p.x,pitch*p.yz);
     p=vec3f(bank*p.xy,p.z);
     p.y+=.127;
     local=vec3f(local.x,pitch*local.yz);
     local=vec3f(bank*local.xy,local.z);
   }
   if(mat>=1342.&&mat<=1348.){
     p=i.point.xyz;
     let phase=i.stretch.z-1.;
     let drive=sin(phase+p.z*.69);
     let hinge=smoothstep(.68,3.65,-p.z);
     p.y+=.527*hinge*drive;
     local=normalize(vec3f(local.xy,local.z-local.y*hinge*(.36*cos(phase+p.z*.69)-.26*drive)));
     if(mat==1345.){
       let swing=turn(sign(p.x)*(.143*sin(phase*.5)-.03));
       let root=vec2f(sign(p.x)*.47,-.32);
       p=vec3f(root+swing*(p.xy-root),p.z);
       local=vec3f(swing*local.xy,local.z);
     }
     let pitch=turn(1.-i.stretch.y);
     local=vec3f(local.x,pitch*local.yz);
     p=vec3f(p.x,pitch*p.yz)*i.stretch.x;
   }
   if(mat>=1333.&&mat<=1341.){
     p=i.point.xyz;
     let size=i.stretch.x;
     let state=i.stretch.y-1.;
     let resting=state>=4.;
     let moving=state>=2.&&!resting;
     let wet=state-2.*floor(state*.5);
     let grade=i.stretch.z-1.;
     let t=poseTime+variant*6.;
     let side=sign(p.x);
     let pulse=sin(7.*t+p.z*3.6);
     let lift=select(0.,.084*max(0.,pulse),moving);
     if(mat>=1334.&&mat<=1339.){
       let pivot=vec3f(0.,.24,.537);
       if(resting&&(mat==1337.||mat==1338.)){p.y=.311+(p.y-.311)*.047;if(mat==1338.){p.z-=.029;}}
       let tilt=turn(select(.095*sin(1.94*t)-.09*wet,.32,resting));
       let pan=turn(select(.33*sin(t*1.63),.51,resting));
       p-=pivot;
       p=vec3f(p.x,tilt*p.yz);
       p=pivot+vec3f(pan*p.xz,p.y).xzy;
       local=vec3f(local.x,tilt*local.yz);
       local=vec3f(pan*local.xz,local.y).xzy;
       p.y+=select(.078*wet,-.263,resting);
     }else if(mat==1340.){
       let paddle=turn(side*(.36*wet+select(0.,.41*sin(7.*t),moving)));
       let root=vec2f(side*.21,.193);
       p=vec3f(root+paddle*(p.xz-root),p.y).xzy;
       local=vec3f(paddle*local.xz,local.y).xzy;
     }else if(mat==1333.){
       let shift=select(.078*wet,-.263,resting);
       let u=clamp((p.z-.193)/.429,0.,1.);
       local=normalize(vec3f(local.xy,local.z-local.y*shift*6.*u*(1.-u)/.429));
       p.y+=shift*u*u*(3.-2.*u);
     }
     p.y+=.009*cos(2.13*t)*smoothstep(-.17,.2,p.y)+lift;
     p.x+=smoothstep(.34,1.2,-p.z)*(.023+.18*wet)*sin(t*5.4+p.z*4.);
     p.y+=smoothstep(.32,1.,-p.z)*(.069*(1.+sin(t*2.5))+.051*wet*pulse);
     p.y+=grade*p.z;
     p*=size;
   }
   if(mat>=1324.&&mat<=1332.){
     p=i.point.xyz;
     let chick=variant>1.;
     let slide=i.stretch.x-1.;
     let bow=clamp(i.stretch.y-3.,0.,1.);
     let walk=select(clamp(i.stretch.y-1.,0.,1.),0.,i.stretch.y>=3.)*(1.-slide);
     let pose=floor((i.stretch.z-1.)*.5);
     let wet=i.stretch.z-1.-2.*pose;
     let t=poseTime+variant*6.;
     let step=sin(t*7.86);
     let side=sign(p.x);
     let lift=select(select(0.,.72,pose==1.),.296,pose==2.);
     let pitch=slide*1.52+bow*.575;
     if(mat>=1325.&&mat<=1330.){
       let pivot=vec3f(0.,.783,.012);
       let pan=turn(select(.38,.041,pose==2.)*(1.-slide)*(1.-bow)*sin(t*1.73));
       let nod=turn(.037*sin(t*3.21)-slide*1.28+bow*.049+select(-lift,.57,pose==3.));
       if(mat==1327.){p.y-=lift*.041*smoothstep(.149,.281,p.z)*(.72+.28*cos(35.*t));}
       p-=pivot;
       p=vec3f(pan*p.xz,p.y).xzy;
       p=pivot+vec3f(p.x,nod*p.yz);
       p.z+=.014*bow*(.6+.4*sin(t*4.));
       local=vec3f(pan*local.xz,local.y).xzy;
       local=vec3f(local.x,nod*local.yz);
     }else if(mat==1331.){
       let swing=turn(side*(.09+.19*walk+.61*slide+.65*wet*sin(t*9.1)+.23*lift));
       let joint=vec2f(side*.149,.592);
       p=vec3f(joint+swing*(p.xy-joint),p.z);
       local=vec3f(swing*local.xy,local.z);
     }else if(mat==1332.){
       p.z+=walk*.121*side*step;
       p.y+=walk*.076*max(0.,side*cos(t*7.86));
       p.z-=.109*slide;
     }
     let lean=turn(.122*step*walk+.025*sin(t*2.4));
     let bend=turn(pitch);
     p=vec3f(lean*p.xy,p.z);
     local=vec3f(lean*local.xy,local.z);
     let pivotHeight=.42-.24*bow;
     p=vec3f(p.x,bend*(p.yz-vec2f(pivotHeight,0.))+vec2f(pivotHeight-.184*slide-.044*bow,0.));
     if(mat==1332.){p.y=mix(p.y,i.point.y,bow);p.z=mix(p.z,i.point.z-.125,bow);}
     local=vec3f(local.x,bend*local.yz);
     p.y+=.008*abs(step)*walk+.006*sin(2.3*t)*smoothstep(.04,.46,p.y);
     p*=select(1.,.491,chick);
   }
   if(mat>=1314.&&mat<=1323.){
     p=i.point.xyz;
     let swim=i.stretch.x-1.;
     let roll=i.stretch.y-1.;
     let speed=i.stretch.z-1.;
     let sleep=fract(variant)<.3;
     let t=poseTime+variant*3.;
     let side=sign(p.x);
     let running=smoothstep(.04,.54,speed);
     let tailbeat=sin(t*7.31+7.*p.z);
     if(mat==1322.||mat==1323.){
       let fore=mat==1322.;
       let center=vec2f(0.,select(-.207,.16,fore));
       let pedal=sin(t*select(12.,6.,swim>.45))*side*running*select(-1.,1.,fore);
       let stride=turn(.72*pedal+swim*mix(1.38,select(1.53,1.26,fore),roll));
       p=vec3f(p.x,center+stride*(p.yz-center));
       local=vec3f(local.x,stride*local.yz);
       if(fore){p.x-=side*roll*(.05+.029*sin(4.*t));p.y-=roll*(.118+.026*cos(4.*t))*smoothstep(.02,.093,-i.point.y);}
     }
     if(mat==1314.||mat==1315.||mat>=1322.){
       let twist=turn(pi*roll);
       let collar=smoothstep(.12,.32,p.z);
       p=vec3f(twist*p.xy,p.z);
       if(mat==1314.){p.y+=.191*roll*collar-select(0.,.108,sleep)*collar;}
       local=vec3f(twist*local.xy,local.z);
       p.x+=.031*running*swim*tailbeat+.19*tailbeat*swim*smoothstep(.26,.84,-p.z)*(.17+running);
     }else{
       let pivot=vec3f(0.,.102,.273);
       let pan=turn(select(.19*sin(2.08*t)*(1.-running),.61,sleep));
       let nod=turn(-roll*1.25+select(.066*sin(t*2.9),.43,sleep));
       p-=pivot;
       p=vec3f(pan*p.xz,p.y).xzy;
       p=pivot+vec3f(p.x,nod*p.yz);
       local=vec3f(pan*local.xz,local.y).xzy;
       local=vec3f(local.x,nod*local.yz);
       p.y+=.025*roll-select(0.,.102,sleep);
       if((mat==1319.||mat==1320.)&&sleep){p.y=.041;}
     }
     p.y+=.005*sin(t*2.52)+.029*swim*running*cos(4.1*t+p.z*8.);
     p*=select(1.,.88,variant>1.);
   }
   if(mat>=1300.&&mat<=1310.){
     p=i.point.xyz;
     let swim=i.stretch.x-1.;
     let dip=i.stretch.y-1.;
     let walk=i.stretch.z-1.;
     let rest=fract(variant)<.3;
     let t=poseTime+variant*2.;
     let pace=sin(13.6*t);
     if(mat==1310.){
       let stroke=turn(sign(p.x)*walk*pace*.74+.74*swim);
       p=vec3f(p.x,stroke*(p.yz+vec2f(.064,0.))-vec2f(.064,0.));
       local=vec3f(local.x,stroke*local.yz);
     }else if(mat>=1301.&&mat<=1306.){
       let swivel=turn(select(.32*sin(2.*t)*(1.-dip),2.42,rest));
       let neck=select(1.,smoothstep(.03,.122,p.y),mat==1301.);
       let tilt=turn(neck*(dip*1.35+select(.043*sin(3.*t),.41,rest)));
       let anchor=vec3f(0.,.095,.094);
       if((mat==1305.||mat==1306.)&&p.y>.229&&rest){p.y=.25+.032*(p.y-.25);}
       p-=anchor;
       p=vec3f(swivel*p.xz,p.y).xzy;
       p=vec3f(p.x,tilt*p.yz)+anchor;
       local=vec3f(swivel*local.xz,local.y).xzy;
       local=vec3f(local.x,tilt*local.yz);
     }
     let roll=turn(.089*walk*pace*(1.-swim)+.034*swim*sin(2.3*t));
     let dive=turn(.42*dip);
     p=vec3f(roll*p.xy,p.z);
     p=vec3f(p.x,dive*p.yz);
     local=vec3f(roll*local.xy,local.z);
     local=vec3f(local.x,dive*local.yz);
     p.y+=.014*walk*abs(pace)*(1.-swim)+.003*sin(t*3.)*smoothstep(-.1,.15,p.y);
   }
   if(mat>=1282.&&mat<=1293.){
     p=i.point.xyz;
     let eagle=variant>1.;
     let awake=fract(variant)>.5;
     let t=poseTime;
     let spread=i.stretch.x-1.;
     let beat=i.stretch.y-1.;
     let bank=i.stretch.z-1.;
     let side=sign(p.x);
     let pitch=turn(spread*1.09);
     let roll=turn(bank);
     let chest=vec2f(.34,.01);
     if(mat>=1290.&&mat<=1292.){
       let joint=vec3f(.113*side,.35,.01);
       var wing=p-joint;
       let fold=1.-spread;
       wing.x*=1.-fold*.59;
       wing.z*=1.-fold*.42;
       wing.z-=fold*abs(wing.x)*.54;
       let swing=turn(side*(-1.402*fold+.1*spread+beat*.87*sin(t*select(22.,12.,eagle)-1.38*abs(p.x))));
       p=joint+vec3f(swing*wing.xy,wing.z);
       local=vec3f(swing*local.xy,local.z);
     }else if(mat>=1283.&&mat<=1288.){
       let anchor=vec3f(0.,.512,.077);
       let scan=turn((1.-spread)*select(1.32,.86*sin(t*1.19)+.21*sin(3.2*t),awake));
       let look=turn(.19*spread+.084*sin(t*2.47));
       if(mat==1285.||mat==1286.||mat==1288.){
         let blink=select(.03,smoothstep(.004,.016,abs(fract(t*.27)-.5)),awake);
         p.y=.528+(p.y-.528)*blink;
       }
       p-=anchor;
       p=vec3f(scan*p.xz,p.y).xzy;
       p=vec3f(p.x,look*p.yz)+vec3f(0.,chest+pitch*(anchor.yz-chest));
       local=vec3f(scan*local.xz,local.y).xzy;
       local=vec3f(local.x,look*local.yz);
     }else{
       if(mat==1289.){p.z-=.039*spread;p.y+=.113*spread;}
       if(mat==1293.){let fan=spread*smoothstep(.05,.35,-p.z);p.z+=.153*fan;p.y-=.133*fan;}
       p=vec3f(p.x,chest+pitch*(p.yz-chest));
       local=vec3f(local.x,pitch*local.yz);
     }
     p=vec3f(roll*(p.xy-vec2f(0.,.34))+vec2f(0.,.34),p.z);
     local=vec3f(roll*local.xy,local.z);
     p.y+=smoothstep(.036,.24,p.y)*.005*sin(t*3.3)+.043*beat*cos(t*select(22.,12.,eagle));
     p*=select(1.,2.44,eagle);
   }
   if(mat>=1270.&&mat<=1280.){
     p=i.point.xyz;
     let full=i.stretch.x>1.5;
     let running=smoothstep(1.,2.,i.stretch.y);
     let t=poseTime;
     let cycle=tau*(i.stretch.z-1.);
     let rise=.074*max(0.,.26-cos(cycle))*running;
     if(mat==1271.){
       let tip=smoothstep(.1,.335,p.y);
       let swing=turn(-.57*running*tip+.21*sin(4.*t)*tip);
       p=vec3f(p.x+.06*tip*sin(7.*t),vec2f(.1,-.141)+swing*(p.yz-vec2f(.1,-.141)));
       local=vec3f(local.x,swing*local.yz);
     }
     if((mat>=1272.&&mat<=1277.)||mat==1280.){
       let nose=turn((1.-running)*(.67+.31*sin(4.*t))+.062*sin(cycle));
       let joint=vec2f(.129,.052);
       p=vec3f(p.x,joint+nose*(p.yz-joint));
       local=vec3f(local.x,nose*local.yz);
       if(mat==1280.&&!full){p=vec3f(0.);}
     }
     if(mat==1278.||mat==1279.){
       let fore=mat==1279.;
       let pivot=select(vec2f(.084,-.087),vec2f(.137,.041),fore);
       let reach=turn(running*(.52*sin(cycle)+select(.42,-.25,fore)*(1.-cos(cycle))));
       p=vec3f(p.x,pivot+reach*(p.yz-pivot));
       local=vec3f(local.x,reach*local.yz);
       p.y=max(.001,p.y);
     }
     p.y+=rise;
   }
   if(mat>=1243.&&mat<=1253.){
     p=i.point.xyz;
     let t=poseTime+variant*11.;
     let leaping=smoothstep(1.,1.6,i.stretch.y);
     let cycle=(i.stretch.z-1.)*tau;
     let hop=leaping*max(0.,-cos(cycle)+.34)*.092;
     let bite=(1.-leaping)*smoothstep(-.6,.32,sin(2.19*t));
     if(mat==1245.||mat==1246.){
       let front=mat==1246.;
       let foot=1.-smoothstep(.027,.16,p.y);
       p.z+=leaping*foot*(select(-.074,.068,front)*(1.-cos(cycle))-.117*sin(cycle));
       p.y+=foot*leaping*.041*max(0.,sin(cycle)*select(-1.,1.,front));
     }else{
       if(mat>=1247.){
         if(mat>=1252.){
           let ear=turn(sign(p.x)*(.34*pow(max(0.,sin(t*2.74+p.x*32.)),8.)-.13));
           let joint=vec2f(.034*sign(p.x),.286);
           p=vec3f(joint+ear*(p.xy-joint),p.z);
           local=vec3f(ear*local.xy,local.z);
           p.z-=smoothstep(.31,.54,p.y)*.143*leaping;
         }
         let head=turn(.765*bite+.024*sin(21.*t)+.1*leaping*sin(cycle));
         let neck=vec2f(.181,.077);
         p=vec3f(p.x,neck+head*(p.yz-neck));
         local=vec3f(local.x,head*local.yz);
         if(mat==1249.){p.y+=.003*sin(t*33.);}
       }
       p.y+=.0031*sin(t*5.)-.019*bite*smoothstep(.02,.17,p.y);
     }
     p.y+=hop;
     p*=i.stretch.x;
   }
   if(mat>=1210.&&mat<=1221.){
     p=i.point.xyz;
     let phase=(i.stretch.z-1.)*pi;
     let activity=floor(i.stretch.y*.5);
     let walking=clamp(i.stretch.y-2.*activity-.1,0.,1.);
     let t=poseTime+variant*4.57;
     let side=sign(p.x);
     let swing=phase+select(0.,pi,side<0.);
     let step=fract(swing/tau);
     let bob=.04*walking*(1.-cos(2.*phase));
     if(mat==1212.||mat==1214.){
       let influence=1.-smoothstep(.21,1.18,p.y);
       p.z+=influence*walking*select(.38-1.52*step,.76*smoothstep(.5,1.,step)-.38,step>.5);
       p.y+=influence*walking*.18*max(0.,-sin(swing))+(1.-influence)*bob;
     }else{
       if(mat==1213.||mat==1215.){
         let reach=select(0.,.87+.2*sin(3.4*t),activity==2.);
         let rot=turn(select(.31*walking*cos(swing)+.036*sin(t*1.58+side)-reach,-.96,activity==3.));
         let pivot=vec2f(2.22,.01);
         p=vec3f(p.x,pivot+rot*(p.yz-pivot));
         local=vec3f(local.x,rot*local.yz);
       }
       if(mat>=1216.){
         if(mat>=1219.&&p.y>2.66){
           let blink=smoothstep(.96,1.,cos(t*1.66));
           p.y=2.777+(p.y-2.777)*(1.-.93*max(blink,select(0.,1.,activity==1.)));
         }
         let turnHead=turn(.16*sin(t*.88)+walking*.04*sin(phase));
         p=vec3f(turnHead*p.xz,p.y).xzy;
         local=vec3f(turnHead*local.xz,local.y).xzy;
       }
       p.y+=bob+.012*sin(2.2*t)*smoothstep(1.,2.3,p.y);
     }
     if(activity==1.){
       p=vec3f(p.x,select(.9,.62,variant>.6)+p.z,.99-p.y);
       local=vec3f(local.x,local.z,-local.y);
     }
     p*=i.stretch.x;
   }
   if(mat>=1190.&&mat<=1201.){
     // Finger indices occupy exact eighths of the hand material in the bind mesh.
     let digit=u32(fract(mat)*8.);
     mat=floor(mat);
     p=i.point.xyz;
     let baseIndex=u32(i.stretch.y)-16u;
     let limbIndex=select(4u,20u,p.x>0.);
     var first=0u;
     var second=1u;
     var weight=smoothstep(.497,.72,p.y);
     if(mat<=1193.){
       let face=crew[baseIndex+3u].identity;
       let width=(variant-.5)*.094;
       p.x*=1.+width;
       p.z-=width*smoothstep(1.17,1.41,p.y);
       p.y+=(abs(p.x)-.111)*width*1.7*smoothstep(1.035,1.096,p.y)*(1.-smoothstep(1.19,1.27,p.y));
       if(mat==1191.){coords=vec2f(select(face.x,face.y,p.x>0.),face.z);}
       if(mat==1193.&&p.y>1.01){p.x*=1.+face.w*13.;}
       p.y-=face.w*(1.-smoothstep(.971,1.019,p.y));
       first=3u; second=3u;
     }else if(mat==1194.){
       first=1u;second=2u;weight=smoothstep(.799,.874,p.y);
       if(p.y>.877){ first=2u;second=3u;weight=smoothstep(.88,.99,p.y); }
     }else if(mat==1196.||mat==1200.){
       first=limbIndex+2u;second=limbIndex+1u;weight=smoothstep(.574,.648,p.y);
       if(p.y>.732){first=limbIndex+1u;second=limbIndex;weight=smoothstep(.746,.834,p.y);}
     }else if(mat==1197.){
       first=limbIndex+3u;second=first;
       if(digit>0u){
         second=first+digit;
         let joint=select(.339,.372,digit==1u);
         weight=1.-smoothstep(joint+.005,joint+.03,p.y);
         if(p.y<=joint+.005){first=second;second+=7u;weight=1.-smoothstep(joint-.02,joint+.005,p.y);}
       }
     }else if(mat==1198.||mat==1199.){
       first=limbIndex+9u;second=limbIndex+8u;weight=smoothstep(.251,.335,p.y);
       if(p.y<.12){second=limbIndex+10u;weight=select(1.-smoothstep(.048,.114,p.y),1.,mat==1199.);}
     }else if(p.y>.764&&mat==1195.){
       first=1u;second=limbIndex;weight=smoothstep(.047,.136,abs(p.x))*smoothstep(.764,.809,p.y);
     }
     let b0=crew[baseIndex+first];
     let b1=crew[baseIndex+second];
     p=i.stretch.x*mix(b0.seat.xyz+rotateBone(b0.angles,p-b0.action.xyz),b1.seat.xyz+rotateBone(b1.angles,p-b1.action.xyz),weight);
     local=mix(rotateBone(b0.angles,local),rotateBone(b1.angles,local),weight);
   }
   // Crew instances use negative depth to address the first seat.
   if(mat>=2000.){
     let slot=u32(mat)/1000u-2u;
     let pose=crew[u32(-1.-i.stretch.z)+slot];
     let joint=u32(mat)%1000u/100u;
     let finish=u32(mat)%100u;
     mat=1000.+f32(finish);
     if(pose.identity.z>0. && (finish==40u || finish==54u || finish==68u)){
       mat=1000.+pose.identity.z;
     }
     variant=pose.identity.x;
     p=i.point.xyz;
     if(joint==9u){
       p=features(p,variant);
       if(finish==55u||finish==47u){coords=vec2f(pose.action.x,pose.action.w);}
       let pitch=mat2x2f(pose.angles.z,pose.angles.w,-pose.angles.w,pose.angles.z);
       let yaw=mat2x2f(pose.angles.x,-pose.angles.y,pose.angles.y,pose.angles.x);
       let neck=vec2f(1.151,0.);
       p=vec3f(p.x,neck+pitch*(p.yz-neck));
       p=vec3f(yaw*p.xz,p.y).xzy;
       local=vec3f(local.x,pitch*local.yz);
       local=vec3f(yaw*local.xz,local.y).xzy;
     }
     if(joint==0u||joint>=7u){
       let arm=joint==7u||joint==8u;
       let weight=select(smoothstep(.68,1.08,p.y),smoothstep(.99,1.072,p.y),arm);
       let bend=turn(-weight*pose.action.z);
       let hip=vec2f(0.,.69);
       p=vec3f(hip+bend*(p.xy-hip),p.z);
       p.y+=weight*pose.action.y;
       local=vec3f(bend*local.xy,local.z);
     }
     p=pose.seat.xyz+(p-vec3f(0.,.59,0.))*pose.seat.w;
     if(i.stretch.y<0.){p=vec3f(p.x,turn(-1.-i.stretch.y)*p.yz);}
   }
   if(i.stretch.y<0.){local=vec3f(local.x,turn(-1.-i.stretch.y)*local.yz);}
   if(i.stretch.w<0.&&i.stretch.w>= -10.){local.z-=local.y*select(.088,i.stretch.w+3.,i.stretch.w< -2.);}
   normalIn=vec3f(turn(-a)*local.xz,local.y).xzy;
 }
 if(mat==101.){
 let normal=vec3f(i.point.x,max(0.,i.point.y-14.)*1.4267,i.point.z)/i.stretch.xyz;
 normalIn=vec3f(turn(-a)*normal.xz,normal.y).xzy;
 }
 if(mat==122.&&i.stretch.w<=2.){
   // UV is a cross section in metres around the load-bearing branch.
   let axis=normalize(i.point.xz+vec2f(.00001));
   let across=vec2f(axis.y,-axis.x);
   let center=i.origin.xyz+vec3f(turn(-a)*p.xz,p.y).xzy;
   let reach=select(18.,select(31.,48.,f.settings.x>16.),f.settings.x>8.);
   let cover=snowLoad(center,i.stretch.w-1.)*(1.-smoothstep(.59*reach,reach,distance(center,f.eye.xyz)));
   let side=across*i.uv.x;
   p+=vec3f(side,i.uv.y).xzy*i.stretch.xyz*cover;
   normalIn=vec3f(turn(-a)*side,i.uv.y*1.52).xzy;
 }
 if(mat==123.&&i.stretch.w<=2.){
   normalIn=vec3f(turn(-a)*vec2f(cos(i.uv.x*tau),sin(i.uv.x*tau)),.047).xzy;
 }
 if(mat==690.){
   let radius=sqrt(max(0.,1.-i.uv.y*i.uv.y));
   let local=vec3f(radius*sin(i.uv.x),radius*cos(i.uv.x),i.uv.y)/i.stretch.xyz;
   normalIn=normalize(vec3f(turn(-a)*local.xz,local.y).xzy);
 }
 if(mat==81.){
 let slope=turn(-a)*(i.point.xz/i.stretch.xz);
 normalIn=vec3f(slope.x,max(.05,i.point.y)/i.stretch.y,slope.y);
 }
 if(mat==37.||mat==7.||mat==105.||(mat>=84.&&mat<=87.)){
 let ray=i.origin.xyz-f.eye.xyz;
 let toward=vec3f(turn(a)*ray.xz,ray.y).xzy;
 normalIn=i.point.xyz+select(toward,toward/i.stretch.xyz,mat==7.||mat==105.);
 }
 if((mat>=60.&&mat<=63.)||(mat>=94.&&mat<=97.)||mat==121.||mat==124.){
 let radial=turn(-a)*i.point.xz;
 normalIn=vec3f(radial.x,.49+.066*i.point.y,radial.y);
 }
 if(i.stretch.w>2.){
 let joint=u32(mat)/100u;
 mat=f32(u32(mat)%100u);
 let phase=select(i.stretch.z,i.stretch.z-8.*floor(i.stretch.z/8.),i.stretch.w>=6.);
 var stride=i.stretch.y;
 motionTag=-4096.; // Untracked crowd beyond the joint table.
 if(stride<0.){
   let slot=floor(-stride*.5);
   stride=-stride-2.*slot;
   motionTag=-2050.-2.*(10.*(slot-1.)+f32(joint));
 }
 if(i.stretch.w>=7.&&i.stretch.w<9.){stride=0.;}
 let scale=i.stretch.x;
 let radial=sqrt(max(0.,1.-i.uv.y*i.uv.y));
 normalIn=vec3f(sin(i.uv.x)*radial,i.uv.y,cos(i.uv.x)*radial);
 p=i.point.xyz;
 let pose=walkingPose(joint,a,vec2f(i.stretch.z,stride),vec4f(scale,i.stretch.w,f.eye.w,0.));
 // The split coat follows each thigh but stays fastened at the waist.
 if(joint==0u&&p.y<.727){
 let hem=1.-smoothstep(.48,.727,p.y);
 let advance=cos(phase)*stride*clamp(p.x*10.,-1.,1.);
 p.y+=hem*(.067+.022*abs(advance));
 p.z+=hem*(.052+.036*advance)*smoothstep(-.02,.107,p.z);
 }
 if(joint==9u){
 let seed=select(select(i.stretch.w-2.,i.stretch.w-4.,i.stretch.w>=4.),fract(i.stretch.w),i.stretch.w>=6.);
 p=features(p,seed);
 let gentleman=i.stretch.w>=51.&&i.stretch.w<54.;
 if(gentleman&&mat==41.&&p.y>1.31&&p.z>.127){
   p.y+=.006*sin(f.eye.w*2.2+p.x*19.)+.004*sign(p.x);
 }
 if(mat==55.||mat==47.){
   let blink=1.-smoothstep(.003,.029,abs(fract(f.eye.w*(.222+.064*seed)+seed*4.)-.5));
   let gaze=.0028*sin(seed*48.+f.eye.w*1.3+.38)+.0015*sin(seed*91.+f.eye.w*3.24);
   let lids=select(blink,1.,floor(i.stretch.w)==30.);
   let sittingUp=floor(i.stretch.z/8.)/255.;
   coords=vec2f(select(lids,mix(1.,blink,smoothstep(.045,.245,sittingUp)),floor(i.stretch.w)==14.),gaze);
   if(floor(i.stretch.w)==57.||floor(i.stretch.w)==58.){
     let cue=u32(round((i.stretch.z-floor(i.stretch.z/8.)*8.)*4096.));
     let attention=f32(cue&63u)/63.;
     let side=(f32((cue>>6u)&127u)-63.)/63.;
     let tired=f32((cue>>13u)&1u);
     let speaking=f32((cue>>14u)&1u);
     let syllable=attention*speaking*(.14+.56*abs(sin(f.eye.w*13.+seed*27.)));
     coords.x=max(blink,tired*attention*.27);
     coords.y=mix(gaze,.009*side*(1.-.64*attention),smoothstep(0.,.39,attention));
     if(syllable>.01){
       coords.y=2.+syllable;
       p.y-=.007*syllable*(1.-smoothstep(1.168,1.221,p.y))*smoothstep(.01,.107,p.z);
     }
   }
   if(gentleman){
     let speech=floor(i.stretch.w)==52.;
     coords.x=max(blink,select(.26,.07,speech));
     coords.y=select(-2.+gaze,-3.+gaze,floor(i.stretch.w)==53.);
     if(speech){coords.y=-4.-.72*abs(sin(f.eye.w*7.));}
   }
   if(floor(i.stretch.w)==24.){
     let vowel=floor(i.stretch.z/8.)/255.;
     coords.y=2.+vowel;
     p.y-=.009*vowel*(1.-smoothstep(1.168,1.221,p.y))*smoothstep(.01,.107,p.z);
   }
 }
 }
 if(floor(i.stretch.w)==12.){
   let bone=crew[u32(i.stretch.z)+joint];
   let rest=p;
   p=bone.seat.xyz+rotateBone(bone.angles,(rest-bone.action.xyz)*bone.seat.w);
   normalIn=rotateBone(bone.angles,normalIn);
   if(joint==7u||joint==8u){
     let forearm=crew[u32(i.stretch.z)+joint+3u];
     let bend=1.-smoothstep(.81,.91,rest.y);
     p=mix(p,forearm.seat.xyz+rotateBone(forearm.angles,(rest-forearm.action.xyz)*forearm.seat.w),bend);
     normalIn=mix(normalIn,rotateBone(forearm.angles,vec3f(sin(i.uv.x)*radial,i.uv.y,cos(i.uv.x)*radial)),bend);
   }
 }else{
   normalIn=jointNormal(p,normalIn,pose);
   p=jointPoint(p,pose)*scale;
 }
 normalIn=(vec3f(turn(-a)*normalIn.xz,normalIn.y)).xzy;
 }
 if(i.stretch.y<0.&&i.stretch.w>1.&&i.stretch.w<=2.){
   let roll=(i.stretch.w-1.5)*1.5;
   p=vec3f(turn(roll)*(p.xy-vec2f(0.,1.1))+vec2f(0.,1.1),p.z);
   let local=vec3f(turn(a)*normalIn.xz,normalIn.y).xzy;
   let banked=vec3f(turn(roll)*local.xy,local.z);
   normalIn=vec3f(turn(-a)*banked.xz,banked.y).xzy;
 }
 if(chassis){
   let bank=turn(instance.stretch.w+40.);
   let pitch=turn(instance.stretch.y-4.);
   let rolled=bank*p.xy;
   p=vec3f(rolled.x,pitch*vec2f(rolled.y,p.z));
   let local=vec3f(turn(a)*normalIn.xz,normalIn.y).xzy;
   let xy=bank*local.xy;
   let n=vec3f(xy.x,pitch*vec2f(xy.y,local.z));
   normalIn=vec3f(turn(-a)*n.xz,n.y).xzy;
 }
 var u=mat2x2f(cos(a),-sin(a),sin(a),cos(a))*p.xz;
 if(mat>=116.&&mat<=120.&&i.stretch.w<=2.){
   let wind=sin(dot(i.origin.xz,vec2f(.67,.21))-f.eye.w*2.22)+.32*sin(i.origin.x*1.63-f.eye.w*3.1);
   u+=vec2f(.15,.056)*wind*max(0.,p.y)*max(0.,p.y);
 }
 let tilt=select(select(0.,p.z*.088,i.stretch.w<0.),p.z*(i.stretch.w+3.),i.stretch.w< -2.);
 var offset=vec3f(u.x,p.y+tilt,u.y);
 // Detached snowmen spin around the centre of each scaled section.
 if(i.stretch.w< -10.){
   let spin=turn(20.+i.stretch.w);
   let rotated=vec3f(p.x,spin*p.yz);
   offset=vec3f(turn(-a)*rotated.xz,rotated.y).xzy;
   let local=vec3f(turn(a)*normalIn.xz,normalIn.y).xzy;
   let n=vec3f(local.x,spin*local.yz);
   normalIn=vec3f(turn(-a)*n.xz,n.y).xzy;
 }else if(i.stretch.w< -3.4){
   let ray=vec3f(p.x,turn(5.+i.stretch.w)*p.yz);
   offset=vec3f(turn(-a)*ray.xz,ray.y).xzy;
 }
 // Mobile ice, tumbling wildlife and visitors share the physical pose in
 // every pass. Large creatures use a trunk, four limbs and a head.
 if(fallen){
   let slot=u32(-65536.-i.origin.w);
   let root=crew[slot];
   coating=root.action.w;
   var bone=root;
   var weight=1.;
   if(root.identity.x>0.){
     offset=i.point.xyz*root.identity.x;
     let radius=sqrt(max(0.,1.-i.uv.y*i.uv.y));
     normalIn=vec3f(sin(i.uv.x)*radius,i.uv.y,cos(i.uv.x)*radius);
     let limb=slot+1u+select(0u,1u,i.point.x>0.);
     if(mat>=1190.&&mat<=1201.){
       if(mat<=1194.){
         bone=crew[slot+5u];
         if(mat==1194.){weight=smoothstep(.809,.985,i.point.y);}
       }else if(mat==1198.||mat==1199.){
         bone=crew[limb];
         weight=1.-smoothstep(.41,.533,i.point.y);
       }else if(mat==1196.||mat==1197.||mat==1200.){
         bone=crew[limb+2u];
         weight=1.-smoothstep(.72,.83,i.point.y);
       }
     }else if(mat>=1210.&&mat<=1221.){
       if(mat==1212.||mat==1214.){
         bone=crew[limb];
         weight=1.-smoothstep(.82,1.35,i.point.y);
       }else if(mat==1213.||mat==1215.){
         bone=crew[limb+2u];
         weight=1.-smoothstep(1.98,2.43,i.point.y);
       }else if(mat>=1216.){
         bone=crew[slot+5u];
       }
     }else if(mat>=1230.){
       if(mat==1232.||mat==1233.){
         bone=crew[limb+select(0u,2u,i.point.z<0.)];
         weight=1.-smoothstep(.43,.76,i.point.y);
       }else if(mat==1231.||mat>=1235.){
         bone=crew[slot+5u];
         if(mat==1231.||mat>=1379.){weight=smoothstep(.53,.807,i.point.y);}
       }
     }else if(mat==1143.||mat==1150.){
       bone=crew[limb+select(0u,2u,i.point.z<0.)];
       weight=1.-smoothstep(.74,1.19,i.point.y);
     }else if(mat!=1140.&&mat!=1144.){
       bone=crew[slot+5u];
       if(mat==1141.){weight=smoothstep(.906,1.235,i.point.y);}
     }
   }
   let bind=offset;
   let bindNormal=normalIn;
   offset=bone.seat.xyz+rotateBone(bone.angles,bind-bone.action.xyz);
   normalIn=rotateBone(bone.angles,bindNormal);
   if(weight<1.){
     offset=mix(root.seat.xyz+rotateBone(root.angles,bind-root.action.xyz),offset,weight);
     normalIn=mix(rotateBone(root.angles,bindNormal),normalIn,weight);
   }
 }
 let relative=(i.origin.xyz-f.eye.xyz)+offset;
 var pos=relative;
 if(mirror){pos=mirrorRelative(relative);}
 // Crystal panels use x for metres above the first upper storey.
 // Keep y in authored coordinates for the transition into the crown.
 var cloth=select(i.point.xyz,vec3f(i.point.xy,a),mat>=60.&&mat<=63.);
 if(mat==125.||mat==139.){cloth*=i.stretch.xyz;}
 // Packed powder uses a softened ellipsoid normal, including flattened piles.
 if(mat==125.){
   let local=i.point.xyz/max(i.stretch.xyz,vec3f(.0001));
   normalIn=vec3f(turn(-a)*local.xz,local.y).xzy;
 }
 // Tower bevels use negative V and roof facets carry the authored height.
 let roofFacet=(mat==78.||mat==79.)&&i.uv.y>270.;
 if(mat==27.||(mat==79.&&i.uv.y< -1.)||roofFacet){
   if(mat==79.&&!roofFacet){coords.y=-2.-i.uv.y;}
   // Mark the tower glass separately from quartz props. Interpolate the
   // roof rise from zero at each shoulder to one at the shared apex.
   normalIn.y=1.;
   if(roofFacet){coords.y=select(1.,2.,i.uv.y==303.);}
   cloth.x=(i.point.y-27.6)*i.stretch.y;
   if(coords.y>=1.){cloth.x=round(cloth.x/4.15)*4.15;}
 }
 return Facade(f.projection*vec4f(pos,1.),relative,coords,vec4f(mat,select(select(variant,i.stretch.w-2.,i.stretch.w>=4.),2.+fract(i.stretch.w),i.stretch.w>=6.),select(motionTag,1.,mirror),coverageWeight),normalIn,cloth,vec4f(i.origin.xyz,coating));
}
// Mirror only the animated player. Both passes project through the same
// virtual eye, so the image stays attached to the pane at oblique angles.
struct WindowView { plane:vec4f, actor:vec4f }
@group(0) @binding(27) var<uniform> windowView:WindowView;
fn windowEye()->vec3f{
 return -2.*windowView.plane.w*windowView.plane.xyz;
}
fn paneProjection(relative:vec3f)->vec4f{
 let axis=windowView.actor.xyz-windowEye();
 let forward=normalize(axis);
 let right=normalize(cross(forward,vec3f(0.,1.,0.)));
 let up=cross(right,forward);
 let ray=relative-windowEye();
 let xy=vec2f(dot(ray,right),dot(ray,up))*length(axis)/1.38;
 return vec4f(xy,.05,dot(ray,forward));
}
@vertex fn windowPlayer(i:Input)->Facade{
 var o=place(i,false);
 o.clip=paneProjection(o.relative);
 o.info.z=2.;
 return o;
}
@vertex fn people(i:Input)->Facade{return placeCharacter(i,false);}
@vertex fn streets(i:Input)->Facade{return place(i,false);}
@vertex fn reflection(i:Input)->Facade{return place(i,true);}
fn emissiveGallery(uv:vec2f,id:f32,day:f32)->vec3f{
 let g=uv*vec2f(.59,.308);
 let floorId=floor(g);
 let st=fract(g);
 let grain=noise(uv*3.);
 let open=smoothstep(.04,.09,min(st.x,1.-st.x))*smoothstep(.06,.15,min(st.y,1.-st.y));
 let c=hash(floorId+id);
 let strip=exp(-36.*abs(st.y-.81));
 let lamp=vec3f(1.,.49,.149)*(.42+.58*(1.-day));
 return lamp*open*(.09+c*.48+.64*strip)*(.61+.39*grain);
}
// A low frequency approximation to the trees and illuminated promenade.
// The last transparent rings approach this same radiance before the switch.
fn gardenGlass(p:vec3f,local:vec3f,n:vec3f,v:vec3f)->vec3f{
 let r=reflect(-v,n);
 let env=reflectedLandscape(p,r,sky(r));
 let grazing=pow(1.-clamp(dot(n,v),0.,1.),4.);
 let floorBand=1.-smoothstep(3.,11.,abs(local.y-6.));
 let foliage=vec3f(.031,.082,.058)*(.24+.76*daylight());
 let lanterns=vec3f(.32,.129,.039)*floorBand*(1.-daylight()*.86);
 let glint=pow(max(0.,dot(r,lightDir())),195.)*beam()*terrainLight(p)*deckLight(p);
 // Project the 24 structural bays onto the retained shell. Widen the
 // thin bars by the camera footprint while preserving their coverage.
 let roof=local.y>14.;
 let radius=length(local.xz);
 let bearing=atan2(local.x,local.z)/tau*24.+.5;
 let rows=select((local.y-2.)/3.,atan2(local.y-14.,radius*36./43.)*(16./1.402),roof);
 let grid=vec2f(bearing*select(4.,3.,roof),rows);
 let gap=abs(fract(grid+.5)-.5)*vec2f(radius*tau/select(96.,72.,roof),3.2);
 let pixel=length(p-f.eye.xyz)*2.*f.up.w/(f.size.y*max(.23,dot(n,v)));
 let width=max(.068,pixel*.62);
 let cover=(1.-smoothstep(.0,width*1.76,min(gap.x,gap.y)))*.068/width;
 let reflected=mix(foliage+lanterns,env,.28+.63*grazing)+glint;
 return mix(reflected,vec3f(.066,.038,.014)*(.15+.85*daylight()),cover);
}
// Local metres behind a chalet window. Clip the furniture planes to
// the first wall hit so that shelves never slide across an adjacent bay.
fn roomMask(p:vec2f,halfSize:vec2f,aa:f32)->f32{
 let delta=abs(p)-halfSize;
 return 1.-smoothstep(-aa,aa,max(delta.x,delta.y));
}
fn chaletRoom(at:vec2f,dir:vec2f,key:vec2f,footprint:f32,day:f32)->vec3f{
 let seed=hash(key);
 let decor=hash(key+18.);
 let lights=hash(key-23.);
 let warm=mix(vec3f(1.,.369,.102),vec3f(1.,.71,.411),lights);
 let power=smoothstep(.19,.32,seed)*(.52+1.25*lights)*(1.-.81*day);
 let fill=vec3f(.087,.124,.174)*(.13+.87*day);
 let average=warm*power*.356+fill*.45;
 let detail=1.-smoothstep(.065,.27,footprint);
 if(detail<=0.){return average;}
 let aa=max(.004,footprint*.76);
 let limit=(vec2f(1.36,1.33)-sign(dir)*at)/max(abs(dir),vec2f(.0001));
 let depth=2.46+.92*decor;
 let t=min(depth,min(limit.x,limit.y));
 let hit=at+dir*t;
 let rear=t>=depth;
 let horizontal=limit.y<=t;
 let side=select(-1.,1.,decor>.5);
 let u=select((t-depth*.5)*sign(hit.x),hit.x,rear);
 let lampX=side*(.32+.32*fract(decor*13.));
 let wallTint=select(vec3f(.48,.69,.61),vec3f(.83,.58,.42),decor>.34);
 let wallLight=.34+.41*max(0.,hit.y)+.76/(1.+dot(hit-vec2f(lampX,.3),hit-vec2f(lampX,.3))*2.);
 var surface=wallTint*wallLight;
 if(horizontal){
   surface=select(vec3f(.083,.057,.041),vec3f(.79,.72,.58),hit.y>0.)*(.44+.31*t/depth);
 }else{
   // Framed print above the chair rail and a run of wood panelling.
   let art=vec2f(u+.37*side,hit.y-.24);
   let outer=roomMask(art,vec2f(.39,.328),aa);
   let inner=roomMask(art,vec2f(.34,.278),aa);
   let ridge=smoothstep(-aa,aa,art.y-.11+.71*abs(art.x+.095));
   surface=mix(surface,vec3f(.24,.104,.036),outer);
   surface=mix(surface,mix(vec3f(.238,.373,.393),vec3f(.072,.151,.217),ridge),inner);
   surface*=.47+.53*smoothstep(-.44-aa,-.44+aa,hit.y);
 }
 let ambient=fill+warm*power;
 var room=surface*ambient;
 // Recessed bookcase. Spines and shelves dissolve together below pixel size.
 let book=at+dir*1.81-vec2f(.74*side,-.36);
 let bookMask=roomMask(book,vec2f(.49,.93),aa)*step(1.81,t);
 if(bookMask>0.){
   let grid=(book+vec2f(.49,.93))*vec2f(10.,2.8);
   let cell=fract(grid);
   let dye=hash(floor(grid)+key);
   let paint=mix(vec3f(.048,.21,.18),vec3f(.52,.093,.035),dye);
   let spine=roomMask(cell-vec2f(.5,.41),vec2f(.424,.24+.136*dye),aa*4.);
   let shelf=smoothstep(.89-aa,.94+aa,cell.y);
   let stack=mix(mix(vec3f(.054,.027,.016),paint,spine),vec3f(.41,.214,.087),shelf);
   room=mix(room,mix(stack,vec3f(.18,.095,.054),smoothstep(.022,.079,aa))*ambient,bookMask);
 }
 // Brass reading lamp and console, closer to the glass than the shelves.
 let lamp=at+dir*.789-vec2f(lampX,.069);
 let shade=roomMask(lamp,vec2f(.192-.34*lamp.y,.143),aa);
 let stand=roomMask(lamp+vec2f(0.,.343),vec2f(.017,.21),aa);
 let table=roomMask(lamp+vec2f(0.,.853),vec2f(.434,.34),aa);
 let lit=step(.25,decor)*step(.789,t);
 room=mix(room,ambient*vec3f(.111,.073,.037),lit*max(stand,table));
 room=mix(room,fill+warm*power*vec3f(2.1,1.77,1.35),lit*shade);
 room+=warm*power*lit*.29/(1.+15.*dot(lamp,lamp));
 // Pleated linen, gathered at different heights on each side.
 let fabric=at+dir*.107;
 let tie=abs(fabric.y+.12*side);
 let edge=.168+.397*fract(decor*21.)-.172*tie*tie+.045*sign(fabric.x);
 let pleat=cos((abs(fabric.x)+.126*tie*tie)*51.)*(1.-smoothstep(.016,.09,aa));
 let veil=smoothstep(edge-aa,edge+aa,abs(fabric.x));
 let linen=mix(vec3f(.24,.073,.039),vec3f(.78,.691,.569),step(.36,lights));
 room=mix(room,ambient*linen*(.46+.16*pleat+.19*max(0.,fabric.y)),veil*.93);
 return mix(average,room,detail);
}
// A suite spans two panes. Trace a ray in bay coordinates through the
// window to the first wall, floor or ceiling and clip fittings to that hit.
fn crownRoom(at:vec2f,dir:vec2f,key:vec2f,aa:f32,day:f32)->vec3f{
 let seed=hash(key);
 let lamp=hash(key+15.);
 let decor=hash(key-21.);
 let suite=hash(vec2f(floor(key.x*.5),key.y));
 let on=smoothstep(.38,.56,seed*.71+suite*.29);
 let tint=mix(vec3f(1.,.368,.086),vec3f(1.,.781,.508),lamp);
 let warm=tint*on*(.31+lamp*.68)*(1.-day*.79);
 let ambient=vec3f(.036,.081,.135)*(.082+day);
 let average=.51*warm+.55*ambient;
 let detail=1.-smoothstep(.037,.18,aa);
 if(detail<=0.){return average;}
 let depth=.76+decor*.44;
 let limits=(vec2f(.5)-sign(dir)*at)/max(abs(dir),vec2f(.00001));
 let t=min(depth,min(limits.x,limits.y));
 let hit=at+dir*t;
 let along=select(t-.5*depth,hit.x,t>=depth);
 let wood=vec3f(.33,.124,.052);
 let wall=mix(vec3f(.43,.55,.58),vec3f(.89,.695,.461),decor);
 let light=warm+ambient;
 let style=hash(key+vec2f(46.7,-3.51));
 let pool=.28+.61*smoothstep(-.23,.48,hit.y)+.46/(1.+30.*along*along);
 var color=wall*light*pool;
 if(t>=limits.y){
   let strip=roomMask(vec2f(abs(hit.x)-.36,t-.5*depth),vec2f(.012,.43*depth),aa);
   let floor=wood*light*(.26+.19*cos(hit.x*32.));
   let ceiling=light*wall*.66+warm*strip*2.1;
   color=select(floor,ceiling,hit.y>0.);
 }else{
   let panel=vec2f(along,hit.y-.045);
   let surround=roomMask(panel,vec2f(.334,.314),aa);
   let inset=roomMask(panel,vec2f(.31,.29),aa);
   let seam=abs(fract((along+.5)*9.)-.5);
   let ribs=smoothstep(.39-aa*5.,.47+aa*5.,seam)*(1.-smoothstep(.009,.054,aa));
   color=mix(color,wood*light*(.8-.43*ribs),surround);
   color=mix(color,wall*light*pool,inset);
   color+=warm*(.52*exp(-30.*abs(panel.y-.28))+.73*exp(-24.*abs(hit.y-.446)));
   if(style<.39 && t>=depth){
     // Backlit library niches. Merge spines into the lacquer at distance.
     let shelf=panel*vec2f(26.,7.)+vec2f(7.,2.);
     let cell=fract(shelf);
     let dye=hash(floor(shelf)+key);
     let volumes=roomMask(cell-vec2f(.5,.33),vec2f(.41,.24+.11*dye),aa*12.);
     let leather=mix(vec3f(.025,.099,.098),vec3f(.34,.092,.029),dye);
     let binding=mix(wood*.14,leather,volumes);
     let books=mix(binding,wood*.54,smoothstep(.006,.026,aa));
     let lampStrip=exp(-12.*(1.-cell.y))*(1.-smoothstep(.007,.047,aa));
     color=mix(color,books*light+warm*(.13+.84*lampStrip),inset);
   }else if(style<.76){
     // A gilt landscape with two ridgelines above the wainscot.
     let art=panel-vec2f(0.,.027);
     let frame=roomMask(art,vec2f(.217,.135),aa);
     let print=roomMask(art,vec2f(.206,.124),aa);
     let ridge=.082-abs(art.x+.14*decor)*.91+.009*sin(art.x*98.);
     let snow=smoothstep(ridge-aa,ridge+aa,art.y);
     let near=.022-abs(art.x-.11)*.52+.007*cos(art.x*136.);
     let peak=mix(vec3f(.14,.24,.29),vec3f(.47,.64,.68),snow);
     let scene=mix(vec3f(.037,.102,.114),peak,smoothstep(near-aa,near+aa,art.y));
     color=mix(color,vec3f(.67,.347,.08)*light,frame);
     color=mix(color,scene*light,print);
   }else{
     let flutes=.5+.5*cos(along*147.)*(1.-smoothstep(.006,.034,aa));
     color=mix(color,light*wood*(.53+.26*flutes),inset);
   }
 }
 let side=select(-1.,1.,hash(key+vec2f(7.,-2.))>.5);
 if(style>.76){
   // A small illuminated fir in a brass planter on the gallery floor.
   let tree=at+dir*.47-vec2f(.13*side,-.035);
   let h=clamp((tree.y+.32)/.62,0.,1.);
   let width=.215*(1.-h)*(.77+.23*fract(5.-5.*h));
   let needles=(1.-smoothstep(width-aa,width+aa,abs(tree.x)))*step(.47,t)*step(-.32,tree.y)*step(tree.y,.30);
   let planter=roomMask(tree+vec2f(0.,.38),vec2f(.091,.071),aa)*step(.47,t);
   color=mix(color,light*vec3f(.52,.24,.051),planter);
   let garland=cos(tree.y*67.+tree.x*13.);
   let bulbs=smoothstep(.63,.92,garland)*smoothstep(.17,.94,cos(tree.x*157.+h*12.));
   let points=mix(bulbs,.069,smoothstep(.004,.023,aa));
   color=mix(color,light*vec3f(.022,.125,.072)+warm*points*3.,needles);
 }else{
   // Upholstery, low back and paired cushions.
   let seat=at+dir*.485-vec2f(side*.084,-.268);
   let back=roomMask(seat,vec2f(.254,.116),aa);
   let pad=roomMask(vec2f(abs(seat.x)-.113,seat.y-.041),vec2f(.107,.068),aa);
   let velvet=mix(vec3f(.041,.116,.104),vec3f(.204,.048,.032),step(.69,decor));
   color=mix(color,light*velvet*(.42+.46*pad+.19*seat.y),back*step(.485,t));
 }
 let console=at+dir*.34-vec2f(-side*.309,-.275);
 color=mix(color,light*wood*.24,step(.34,t)*roomMask(console,vec2f(.079,.081),aa));
 let fixture=at+dir*.32-vec2f(-side*(.17+.15*style),.098+decor*.13);
 let wire=roomMask(fixture-vec2f(0.,.182),vec2f(.004,.169),aa);
 let shade=roomMask(fixture,vec2f(.058-.31*fixture.y,.042),aa);
 let visible=step(.32,t);
 color=mix(color,light*wood*.29,visible*wire);
 color+=visible*warm*(shade*2.47+.38/(1.+121.*dot(fixture,fixture)));
 // Ribbed velvet and a translucent linen blind, each with a different draw.
 let curtain=at+dir*.042;
 let hem=.127+.324*hash(key+7.)-.16*curtain.y*curtain.y;
 let folds=.78+.21*cos(curtain.x*154.)*(1.-smoothstep(.005,.022,aa));
 let drawn=smoothstep(hem-aa,hem+aa,abs(curtain.x));
 color=mix(color,light*wall*folds*(.48+.32*curtain.y),drawn*.97);
 let blind=.44-.76*pow(hash(key-8.),3.);
 let linen=.75+.12*cos(222.*at.y)*(1.-smoothstep(.004,.018,aa));
 color=mix(color,light*linen,.89*smoothstep(blind-aa,blind+aa,at.y));
 return mix(average,color,detail);
}
// Filter each wet surface with its own projected roughness. Coverage
// fades with the colour where a reflected ray leaves the planar image.
fn wetSurface(screen:vec2f,spread:f32)->vec4f{
 var coords=screen;
 if(f.cameraShift.w== -2.){
   // Reproject the perturbed reflection direction. Translation is bounded
   // to a quarter metre, with the virtual image at typical street depth.
   let point=ray(screen)*18.+f.cameraShift.xyz;
   let clip=f.priorView*vec4f(point,1.);
   coords=clip.xy/max(.001,clip.w)*vec2f(.5,-.5)+.5;
 }
 let edge=min(coords,1.-coords);
 let weight=smoothstep(0.,7.,trackDistance())*smoothstep(0.,.012,min(edge.x,edge.y));
 let lod=log2(spread*f32(textureDimensions(wet).y)/864.);
 return textureSampleLevel(wet,clampS,coords,lod)*weight;
}
// Project each sample along the three rock faces, with gradients
// from world space so a change of facet cannot select a blurry mip.
fn shoreStone(p:vec3f,dx:vec3f,dy:vec3f,w:vec3f,layer:i32)->vec3f{
 let x=textureSampleGrad(stone,wrapS,p.zy,layer,dx.zy,dy.zy).rgb;
 let y=textureSampleGrad(stone,wrapS,p.xz,layer,dx.xz,dy.xz).rgb;
 let z=textureSampleGrad(stone,wrapS,p.xy,layer,dx.xy,dy.xy).rgb;
 if(layer==0){return x*w.x+y*w.y+z*w.z;}
 let a=x.rg*2.-1.;let b=y.rg*2.-1.;let c=z.rg*2.-1.;
 return vec3f(0.,a.yx)*w.x+vec3f(b.x,0.,b.y)*w.y+vec3f(c,0.)*w.z;
}
// Resolve cutouts once before running the full lighting and material pass.
@fragment fn solidCoverage(i:Facade) {}
@fragment fn coverage(i:Facade) {
 let du=dpdx(i.uv);let dv=dpdy(i.uv);
 let p=i.relative+f.eye.xyz;
 if(firHidden(i.clip.xy,i.info.w)){discard;}
 if(i.info.z>.5&&p.y<select(mirrorLevel(),56.29+p.z*.088,overTracks())){discard;}
 let m=i32(i.info.x)%1000;
 if(m==27 && i.normal.z>0. && i.normal.x>=0. && i.normal.x<=i.normal.z){discard;}
 if(m==24 && length(i.uv-.5)>.497){discard;}
 if((m>=60&&m<=63)||(m>=94&&m<=97)||m==121||m==124){
   let layer=select(select(m-60,m-94,m>=94&&m<=97),5,m==121||m==124);
   if(firSample(i.uv,layer,du,dv).a<needleCut(layer,du,dv)){discard;}
 }
}
struct QuartzLight {
 base:vec3f, glow:vec3f, interior:vec3f, transmission:f32,
}
fn iceSpark(offset:vec2f)->f32{
 let q=abs(offset);
 let radius=dot(q,q);
 let ray=min(q.x,q.y);
 return exp(-radius*320.)+exp(-ray*ray*2500.-radius*48.);
}

fn shadeQuartz(p:vec3f,n:vec3f,v:vec3f,r:vec3f,env:vec3f,spec:f32,l:vec3f,sun:vec3f,
               occ:f32,day:f32,id:f32,panelU:f32,height:f32,m:i32,towerGlass:bool)->QuartzLight{
 let facing=clamp(dot(v,n),0.,1.);
 let fresnel=.019+.981*pow(1.-facing,5.);
 let inside=refract(-v,n,1./1.31);
 let bevel=exp(-65.*min(fract(panelU),1.-fract(panelU)));
 // Reserve terminal glow for the sloping cap.
 let cap=!towerGlass&&(m==78||(m==79&&n.y>.01));
 let tip=select(0.,smoothstep(202.,302.,height),cap);
 let faceBias=select(0.,.34,m==79);
 // Sample two depths in separate frost layers. Internal sheets follow
 // different cleavage planes from the front-facing panel.
 let q=p+inside*(6.2+6.*facing);
 let u=vec2f(q.x*.68+q.z*.73,q.y);
 let field=fb(u*vec2f(.088,.022)+id*34.);
 let plane=vec2f(dot(q,vec3f(.76,.39,-.52)),dot(q,vec3f(.19,-.65,.74)));
 let fissure=abs(fract(plane*vec2f(.059,.087)+field*.39)-.5);
 let vein=exp(-124.*min(fissure.x,fissure.y))*smoothstep(.41,.69,field);
 let glint=pow(max(0.,dot(l,normalize(n+vec3f(.34,-.12,.28)))),7.);
 let rim=clamp(.02+.62*bevel+tip*.46+.39*(1.-facing)+faceBias,0.,1.);
 let path=(.36+facing*1.34)*(1.-rim*.77);
 let transmittance=exp(-vec3f(2.93,.875,.61)*path);
 let crystalSky=sky(normalize(vec3f(inside.x,.16+abs(inside.y),inside.z)));
 let depthLight=(.21+.79*field)*(.41+.59*occ);
 let polarBlue=vec3f(.067,.61,.73);
 let clearIce=transmittance*(.074+crystalSky+polarBlue*day*.66)*depthLight;
 // Give the occupied floors a dark backing close to the gallery below.
 let interior=select(clearIce,vec3f(.019,.017,.021)*(.22+.78*day)+clearIce*.14,towerGlass);
 let litEdge=vec3f(.39,.882,1.)*(rim*rim*.45+vein*.28)*(.32+day*.69);
 let reflectedRange=reflectedLandscape(p,r,env);
 let reflection=reflectedRange+sun*occ*(spec*.63+pow(spec,6.)*3.8);
 let base=select(vec3f(.033,.127,.16),vec3f(.042,.036,.038),towerGlass)*(.33+rim);
 let reflectivity=select(.31+.64*fresnel+.11*faceBias,.064+.21*fresnel+.03*faceBias,towerGlass);
 var glow=mix(interior,reflection,min(.98,reflectivity));
 // Internal light guides illuminate the fractured edge of each terminal.
 let scatter=vec3f(.078,.455,.72)*(.24+.76*field);
 glow+=scatter*tip*tip*(.32+rim+vein)*(.39+.42*(1.-day));
 glow+=(litEdge+sun*occ*glint*transmittance*depthLight*.61)*select(1.,.21,towerGlass);
 // Keep the six quartz planes distinct even under diffuse polar light.
 if(cap){
 let skySide=smoothstep(-.64,.64,dot(n.xz,vec2f(-.94,.342)));
 let tint=mix(vec3f(.36,.27,.53),vec3f(1.04,.91,.97),skySide);
 let skyFill=vec3f(.07,.115,.2)*(.26+field)+vec3f(.22,.25,.31)*max(0.,n.y)*skySide;
 glow=glow*tint+skyFill+reflection*.18;
 }
 return QuartzLight(base,glow,interior,1.-min(.98,reflectivity));
}
// Dedicated skinned batches only emit the four character materials.
// A pipeline constant lets the compiler discard the other material cases.
override charactersOnly:bool=false;
@fragment fn finishCity(i:Facade)->@location(0) vec4f{
 // Derivatives need uniform control flow. Defer view and normal
 // calculations until a pixel actually needs fresh illumination.
 let uv=i.uv;
 let dxz=dpdx(i.relative.xz);let dyz=dpdy(i.relative.xz);
 let clothX=dpdx(i.cloth);let clothY=dpdy(i.cloth);
 let worldX=dpdx(i.relative);let worldY=dpdy(i.relative);
 let face=cross(clothX,clothY);
 let localDx=dpdx(i.cloth.xz);let localDy=dpdy(i.cloth.xz);
 let wallUV=vec2f(i.cloth.x+i.cloth.z,i.cloth.y);
 let wallDx=dpdx(wallUV);let wallDy=dpdy(wallUV);
 let du=dpdx(uv);let dv=dpdy(uv);
 let id=i.info.y;
 let m=i32(i.info.x)%1000;
 if(fastSurface&&!charactersOnly&&i.info.z==0.){
   let prior=previousLight(wet,i.clip.xy,i.relative);
   if(prior.a>0.){return prior;}
 }

 let p=i.relative+f.eye.xyz;
 var toEye=-i.relative;
 if(i.info.z==2.){toEye=windowEye()-i.relative;}
 else if(i.info.z>.5){toEye=mirrorRelative(vec3f(0.))-i.relative;}
 let v=normalize(toEye);
 let raw=normalize(cross(worldY,worldX));
 var n=select(-raw,raw,dot(raw,v)>0.);
 if(i.info.x>=1000.){n=normalize(i.normal);n=select(-n,n,dot(n,v)>0.);}
 if(i.info.y>2.||i.info.x==690.||i.info.x==81.||(i.info.x>=98.&&i.info.x<=101.)){n=normalize(i.normal);}
 // Thrown balls use variant .31, distinct from the smaller impact flakes.
 let snowball=i.info.x==125. && abs(i.info.y-.31)<.001;
 if(i.info.x==112.||i.info.x==113.||i.info.x==125.){
   let outward=normalize(i.normal);
   n=normalize(mix(n,select(-outward,outward,dot(n,outward)>0.),select(.78,select(.93,.99,snowball),i.info.x==125.)));
 }
 let d=distance(f.eye.xyz,p);

 // Radius in metres from the face UV gradients. This rounds highlights
 // without subdividing every chair, window frame and handrail in the city.
 if(d<55. && all(uv>=vec2f(-3.001)) && all(uv<=vec2f(-1.999)) && i.info.x<1000.){
   let area=dot(cross(worldX,worldY),n);
   let ux=cross(worldY,n);
   let uy=cross(n,worldX);
   let a=(ux*du.x+uy*dv.x)*sign(area);
   let b=(ux*du.y+uy*dv.y)*sign(area);
   let inv=1./max(vec2f(1.e-12),vec2f(length(a),length(b)));
   let halfSpan=.5*abs(area)*inv;
   let t=uv+2.5;
   let edge=(1.-2.*abs(t))*halfSpan;
   let radius=min(halfSpan*.72,vec2f(select(.012,.0045,m>=160)));
   let tilt=sign(t)*inv*(1.-smoothstep(vec2f(0.),max(radius,vec2f(1.e-6)),edge));
   n=normalize(n+.94*(a*tilt.x+b*tilt.y)*(1.-smoothstep(26.,55.,d)));
 }
 let sun=beam()*(terrainLight(p)*deckLight(p)*(1.-.85*f.settings.y));
 let l=lightDir();
 // @after-leaves
 let r=reflect(-v,n);
 let env=sky(r);
 // @end
 let day=daylight();
 // @after-leaves
 let gold=vec3f(1.,.43,.085);
 // @end
 let cold=mix(vec3f(.034,.059,.12),vec3f(.21,.34,.53),day);
 let occ=visibilityAt(p,n);
 // @leaves
 let light=cold*(.58+.42*n.y)*(.6+.4*occ)+sun*(.066+occ*max(0.,dot(n,l)));
 let spec=pow(max(0.,dot(r,l)),39.);
 var base=vec3f(.68,.61,.47);
 var glow=vec3f(0.);
 var powderCover=0.;
 var surfaceRoughness=0.;
 let hardscape=m==67||m==25||m==0||m==75||(m>=108&&m<=111);
 var aggregate=vec3f(0.,0.,1.);
 if(hardscape&&n.y>.5&&d<70.){
   aggregate=mix(groundGrain(p.xz,dxz,dyz),aggregate,smoothstep(46.,70.,d));
 }
 if(charactersOnly||(m>=800&&m<=803)){
   let paint=characterFinish(i,m,du,dv,max(.001,abs(clothX.y)+abs(clothY.y)),clothX,clothY);
   base=paint.xyz;
   surfaceRoughness=paint.w;
   glow=characterBounce(n,v,paint,day,occ*max(0.,dot(n,l)))
     +(.028+.09*(1.-paint.w))*spec*sun*occ;
 }else{
 switch m{
 // @material-switch
 case 56,57,58,59:{
   let edge=pow(1.-clamp(dot(n,v),0.,1.),2.);
   let silk=filteredNoise(i.cloth.xy+i.cloth.z*.49,clothX.xy+clothX.z*.49,clothY.xy+clothY.z*.49,vec2f(389.,746.));
   let hue=select(vec3f(.024,.326,.409),vec3f(.304,.033,.284),m==57);
   base=select(hue,vec3f(.131,.217,.578),m==59)*(.78+.4*silk);
   glow=base*(.22+edge*.59);
   if(m==58){
     base=vec3f(.29,.64,.88);
     glow=env*(.21+.48*edge)+sun*spec*occ+vec3f(.064,.41,.55)*(.36+edge);
   }
 }
 case 419,420,421,422,423,424,425,426,427:{
   base=vec3f(.52,.234,.063);
   if(m==420){base=vec3f(.93,.68,.381);}
   if(m==419||m==420||m==422||m==423){
     base*=.72+.51*noise(i.cloth.xy*1208.+388.*i.cloth.z);
     glow=base*.16*pow(1.-max(0.,dot(v,n)),2.);
   }
   if(m==421){base=vec3f(.016,.008,.009);glow=env*.083;}
   if(m==424){base=vec3f(.84,.011,.044);}
   if(m==425){base=vec3f(1.);glow=base*.4;}
   if(m==426||m==427){base=select(vec3f(.63,.326,.048),vec3f(.156,.321,.39),m==427);glow=env*.23+sun*spec;}
 }
 case 409,410,411,412,413,414,415,416,417,418:{
   base=vec3f(.59,.205,.054)*(.79+.29*noise(i.cloth.xz*619.+i.cloth.y*185.));
   if(m==410||m==416||m==417){base=vec3f(.995,.911,.751);}
   if(m==411){base=vec3f(.03,.009,.008);}
   if(m==412){base=vec3f(.81,.034,.049);}
   let trim=floor(id*10.);
   if(m==415){
     base=vec3f(.013,.417,.326);
     if(trim==3.){base=vec3f(.99,.425,.03);}
     if(trim==4.){base=vec3f(.64,.075,.283);}
     if(trim==5.){base=vec3f(.098,.352,.82);}
     if(trim==6.){base=vec3f(.51,.23,.825);}
   }
   let bead=smoothstep(.11,.85,fract(id*10.));
   let icing=select(.0,1.,m==410||m==415||m==417||m==412||m==411);
   let glint=pow(max(0.,dot(r,normalize(vec3f(.31,.77,.57)))),32.);
   let toast=.79+.36*fract(trim*.37);
   if(m==409||m==413||m==414){base*=vec3f(toast,toast*toast,toast);}
   glow=base*vec3f(1.,.68,.38)*(.071+bead*.29)*(.78+.43*n.y)+icing*(env*.041+glint*.24);

   if(m==418){base=vec3f(.91,.58,.073);glow=base*.17+env*.18;}
 }
 case 400,401,402,403,404,405,406,407,408:{
   base=vec3f(.687,.841,.913);
   let plume=.5+.5*sin(423.*i.cloth.x+98.*i.cloth.z);
   if(m==401||m==405){base=vec3f(.023,.107,.171);}
   if(m==402){base=vec3f(.871,.06,.156);glow=base*.34;}
   if(m==403){base=vec3f(.008,.012,.029);glow=sun*spec+env*.066;}
   if(m==404){base=vec3f(.79,.418,.089);glow=base*.129+env*.16;}
   if(m==406||m==407){
     base=mix(base,vec3f(.037,.24,.492),smoothstep(1.41,3.71,abs(i.cloth.x)))*(.95+.05*plume);
     glow=vec3f(.03,.376,.673)*smoothstep(2.32,3.92,abs(i.cloth.x));
   }
   if(m==408){base=vec3f(.049,.342,.61);glow=vec3f(.14,1.27,1.76);}
 }
 case 465,466,467,468:{
   let rim=pow(1.-clamp(dot(n,v),0.,1.),4.);
   if(m==467){
     base=vec3f(.012,.016,.021);
     glow=env*(.019+.08*rim);
     surfaceRoughness=.84;
   }else{
     let metal=m==468;
     let pane=m==466;
     base=select(select(vec3f(.014,.053,.142),vec3f(.008,.026,.041),pane),vec3f(.14,.19,.23),metal);
     let reflection=reflectedLandscape(p,r,env);
     let gloss=select(.043, .29, pane||metal);
     glow=reflection*(gloss+.42*rim)+sun*occ*(.24*spec+pow(spec,5.)*.93);
     surfaceRoughness=select(.24,.39,metal);
     if(pane){
       let gasket=min(uv,1.-uv);
       let edge=smoothstep(.0,.054,min(gasket.x,gasket.y));
       let tint=vec3f(.17,.46,.63)*(.41+.59*uv.y);
       base=vec3f(.006,.019,.034);
       glow=edge*(reflection*tint*(.31+rim)+vec3f(.009,.034,.061)*day+sun*occ*pow(spec,4.)*.66);
     }
   }
 }
 case 459,460,461,462,463,464:{
   let edge=pow(1.-clamp(dot(n,v),0.,1.),2.);
   base=vec3f(.057,.33,.21);
   if(m==460){base=vec3f(.019,.024,.071);}
   if(m==461){base=vec3f(.42,1.,.61);}
   if(m==462){base=vec3f(.95,.34,.18);}
   if(m==463){base=vec3f(.44,.198,.052);}
   if(m==464){base=vec3f(.23,.76,.29);}
   glow=base*select(.48+edge*.61,2.1,m==461)+env*.074;
 }
 case 450,451,452,453,454,455,456,457,458:{
   let q=i.cloth;
   let deep=vec3f(.049,.112,.196);
   let vein=sin(q.y*12.+q.x*3.+1.9*sin(q.z*4.+q.x));
   let flake=pow(max(0.,vein),17.);
   let facet=pow(1.-clamp(dot(n,v),0.,1.),2.);
   base=mix(deep,vec3f(.31,.494,.651),.39+.24*vein+.31*flake);
   if(m==452){base=vec3f(.54,.79,.83)*(.78+.16*vein+.21*facet);}
   if(m==453||m==458){base=mix(vec3f(.051,.34,.48),vec3f(.59,1.,.89),.53+.29*vein);}
   if(m==454||m==456){base=vec3f(.003,.016,.026);}
   glow=base*(.19+.68*facet+.17*flake)+env*.12;
   if(m==455){base=vec3f(.4,.94,1.);glow=base*(1.07+.49*vein);}
   if(m==453){glow+=base*(.33+id*1.48);}
   surfaceRoughness=.41;
 }
 case 442,443,444,445:{
   let axis=i.cloth;
   let echo=sky(r);
   let ray=sin(axis.y*26.+dot(v,n)*6.8+axis.z*14.);
   let facet=mix(vec3f(.19,.041,.77),vec3f(.04,.98,.77),.5+.5*ray);
   base=select(vec3f(.21,.36,.41),facet,m==442||m==445);
   glow=echo*.32+base*(.14+id*select(.19,1.74,m==442||m==445))+sun*spec*.42;
   surfaceRoughness=.12;
 }
 case 430,431,432,433,434,435,436,437,438,439,440,441:{
   let q=i.cloth;
   let scale=.5+.5*cos(187.*q.y+sin(q.z*201.+q.x*116.)*2.6);
   let shell=select(vec3f(.04,.48,.39),vec3f(.47,.13,.34),id>=1.);
   base=shell*(.78+.27*scale);
   let rim=pow(1.-clamp(abs(dot(n,v)),0.,1.),2.);
   if(m==431||m==433||m==436||m==441){base=vec3f(.98,.55,.143);}
   if(m==437){base=vec3f(.009,.012,.022);}
   if(m==438){base=vec3f(.99,.63,.034);}
   if(m==439){base=vec3f(1.);}
   if(m==440){base=mix(shell,vec3f(.95,.49,.16),.33+.22*sin(q.z*36.+q.x*19.));}
   glow=base*(.21+rim*.24+select(0.,.43,m==440||m==438||m==439))+sun*spec*.24;
 }
 case 399:{
   let q=vec2f(abs(i.cloth.x),i.cloth.z);
   let frontWing=q.y>.005+.36*q.x;
   let a=select(vec2f(.063,-.038),vec2f(.082,.051),frontWing);
   let u=q-a;
   let radius=length(vec2f(u.x*select(17.,12.,frontWing),(u.y-select(-.54,.61,frontWing)*u.x)*21.));
   let vein=smoothstep(.925,.998,cos(13.*atan2(q.y,q.x)+radius*2.2));
   let silk=mix(vec3f(.42,.092,.92),vec3f(.018,1.13,.77),.5+.5*sin(q.x*57.+q.y*24.+2.*abs(dot(n,v))));
   let spot=length(q-select(vec2f(.083,-.061),vec2f(.121,.083),frontWing));
   base=mix(silk,vec3f(.015,.021,.077),max(.86*vein,smoothstep(.72,.94,radius)));
   base=mix(base,vec3f(1.,.81,.36),1.-smoothstep(.01,.013,spot));
   glow=base*(.72+.65*pow(1.-abs(dot(v,n)),2.));
 }
 case 395,396,397,398:{
   let q=i.cloth;
   let t=f.eye.w*.26;
   let facet=pow(1.-clamp(dot(n,v),0.,1.),3.);
   let axis=q.xz+vec2f(.74,-.42)*q.y;
   let bands=sin(axis.x*.74+.89*sin(axis.y*.64)+.34*noise(axis*.48));
   let vein=pow(max(0.,bands),84.);
   let spark=pow(max(0.,dot(r,l)),121.);
   base=mix(vec3f(.054,.214,.36),vec3f(.43,.78,.91),.44+.21*bands+.28*vein);
   glow=base*(.118+.13*vein)+env*(.064+.57*facet)+sun*spark;
   if(m==396){
     let curtain=axis.x*.84+sin(axis.y*.37+t)*2.1+noise(axis*.4+t)*.87;
     let rays=smoothstep(.12,.98,cos(curtain))*(.28+.72*noise(axis*vec2f(4.3,.2)));
     base=vec3f(.019,.046,.134);
     glow=base+mix(vec3f(.39,.17,.99),vec3f(.052,1.48,.89),.5+.5*sin(curtain*.21+t))*rays;
   }
   if(m>=397){
     base=select(vec3f(.082,.82,.93),vec3f(.86,.24,.58),m==397);
     glow=base*(.46+.22*sin(t*3.+q.y+q.x)+.71*facet)+env*.18;
   }
 }
 case 394:{
   if(id<1.){base=vec3f(.05,.32,.41);glow=vec3f(.39,2.19,3.4);}
   else{
     let phase=atan2(i.cloth.z,i.cloth.x);
     let cut=step(-.42,sin(phase*9.)+cos(phase*4.));
     base=vec3f(.042,.026,.024);
     glow=vec3f(2.7,.294,.021)*cut*(.46+.41*sin(f.eye.w*4.2)+.12*sin(f.eye.w*21.));
   }
 }
 case 186,187,188,189:{
   let q=i.cloth;
   let st=select(select(q.zy,q.xy,abs(n.z)>.68),q.xz,abs(n.y)>.68);
   let cell=fract(st*vec2f(.66667,1.));
   let edges=min(cell,1.-cell);
   let seam=min(edges.x,edges.y);
   let grain=filteredNoise(wallUV,wallDx,wallDy,vec2f(87.,451.));
   let rim=pow(1.-clamp(dot(n,v),0.,1.),3.);
   let steel=select(vec3f(.046,.072,.114),vec3f(.312,.412,.491),m==187);
   let groove=smoothstep(.002,.009,seam);
   let rivet=1.-smoothstep(.008,.012,length(edges-vec2f(.035,.048)));
   base=mix(steel*(.87+.18*grain)*(.26+.74*groove),vec3f(.76,.47,.27),rivet);
   let rib=exp(-278.*abs(seam-.014));
   glow=vec3f(.077,.219,.307)*(.029+rim*.21+rib*.39)+sky(r)*(.024+.067*rim);
   surfaceRoughness=.32+.19*grain;
   if(m==188){
     let pos=q.xy-vec2f(0.,4.7);
     let theta=atan2(pos.y,pos.x);
     let rad=length(pos);
     let longitude=fract(theta*18./pi);
     let tick=step(.93,longitude)*step(2.17,rad)*step(rad,2.38);
     let wave=theta-f.eye.w*.12;
     let contour=rad+.075*sin(theta*9.)+.048*sin(theta*17.);
     let orbit=exp(-133.*abs(contour-1.246));
     let sweep=pow(max(0.,cos(wave)),27.)*smoothstep(.04,1.,rad)*(1.-smoothstep(1.42,1.6,rad));
     let field=fb(pos*3.+.015*f.eye.w);
     let planet=1.-smoothstep(.843,.852,rad);
     let sea=mix(vec3f(.018,.16,.407),vec3f(.274,.858,.976),smoothstep(.442,.53,field+.2*abs(pos.y)));
     let disk=sea*planet*(.32+.69*smoothstep(-.54,.81,pos.y-pos.x));
     base=vec3f(.012,.027,.049);
     glow=disk+vec3f(.126,.54,.86)*(tick+sweep*.45+exp(-59.*abs(rad-.854)))+vec3f(.93,.42,.112)*orbit;
   }
   if(m==189){
     base=mix(vec3f(.015,.173,.127),vec3f(.406,.807,.273),grain);
     glow=base*(.32+.48*rim);
   }
 }
 case 258,259,260,261,262,263,264,265,266,267,268,269:{
   let q=i.cloth;
   let dark=vec3f(.029,.034,.048);
   let ash=vec3f(.214,.254,.341);
   let grain=filteredNoise(q.xy+q.z*vec2f(.75,.28),clothX.xy+clothX.z*vec2f(.75,.28),clothY.xy+clothY.z*vec2f(.75,.28),vec2f(691.,371.));
   let breast=mix(vec3f(.91,.072,.023),vec3f(.81,.414,.124),id);
   base=mix(breast,ash,smoothstep(.089,.119,q.y-.62*q.z));
   if(m==259){base=mix(breast,dark,smoothstep(.11,.129,q.y+.12*q.z));}
   if(m==263){base=mix(dark,ash,smoothstep(-.079,-.06,q.z));}
   if(m==263&&abs(q.z+.039-.25*(q.y-.09))<.006){base=vec3f(.93,.886,.773);}
   if(m==264){base=dark;}
   if(m==262||m==265||m==269){base=vec3f(.076,.039,.024);}
   base*=.89+.22*grain;
   glow=base*(.12+.33*pow(1.-clamp(dot(v,n),0.,1.),2.5));
   if(m==260){base=vec3f(.006);glow=sky(r)*.081;}
   if(m==261){base=vec3f(.91);glow=vec3f(.53);}
   if(m==266){base=vec3f(.22,.106,.047)*(.68+.54*grain);glow=vec3f(0.);}
   if(m==267){base=vec3f(.72,.037,.007);glow=base*.174+sun*spec*.57;}
   if(m==268){base=vec3f(.85,.92,.97);glow=vec3f(.04);}
 }
 case 282,283,284,285,286,287,288,289,290,291,292,293,294,295:{
   let eagle=id>1.;
   let q=i.cloth;
   let grain=filteredNoise(q.xy+q.z*vec2f(.75,.28),clothX.xy+clothX.z*vec2f(.75,.28),clothY.xy+clothY.z*vec2f(.75,.28),vec2f(181.,381.));
   let bar=smoothstep(.33,1.1,sin(q.y*116.+q.z*32.+1.6*sin(q.x*97.)+grain*2.));
   let sepia=vec3f(.141,.063,.027);
   let tip=vec3f(.036,.023,.027);
   let ivory=vec3f(.96,.843,.655);
   base=select(mix(vec3f(.49,.282,.148),sepia,.68*bar),sepia,eagle);
   if(m==282&&!eagle){base=mix(base,ivory,smoothstep(.022,.113,q.z)*(.95-.24*bar));}
   if((m==283&&eagle)||m==284||(m==293&&eagle)){base=ivory;}
   if(m==290){base=mix(base,tip,.34);}
   if(m==291||m==292){base=mix(base,tip,select(.41,.73,m==292)+.22*bar);}
   if(m==287||m==289){base=vec3f(.91,.383,.039);}
   if(m==294){base=vec3f(.163,.085,.036);}
   if(m==295){base=vec3f(.186,.206,.257);}
   base*=.78+.43*grain;
   glow=base*select(.171,.025,m>=294);
   if(m==285){base=vec3f(1.,.52,.051);glow=base*.42;}
   if(m==286){base=vec3f(.006);glow=sky(r)*.064;}
   if(m==288){base=vec3f(.98);glow=vec3f(.58);}
 }
 case 381,382,383,384,385,386,387,388,389,390,391:{
   let q=i.cloth;
   let ash=mix(vec3f(.214,.251,.303),vec3f(.576,.547,.49),id*.72);
   let ink=vec3f(.042,.055,.091);
   base=mix(ash,ink,smoothstep(.056,.177,q.y));
   if(m==382){
     let velvet=mix(vec3f(.183,.041,.166),vec3f(.024,.236,.186),.5+.5*cos(dot(n,v)*6.+q.y*61.));
     base=velvet*(.741+.27*sin(q.y*413.));
     glow=base*.319;
   }
   if(m==384){base=vec3f(.008);}
   if(m==385){base=vec3f(.923,.897,.86);glow=base*.362;}
   if(m==386){base=vec3f(.918,.276,.044);}
   if(m==387){base=vec3f(.676,.131,.122);}
   if(m==388||m==389){
     let bars=abs(fract(abs(q.x)*23.+q.z*2.)-.5);
     base=mix(ash,ink,max(1.-smoothstep(.079,.147,-q.z+.29*abs(q.x)),(1.-smoothstep(.162,.246,bars))*smoothstep(.104,.133,abs(q.x))));
   }
   if(m==390){base=mix(ash,ink,smoothstep(.138,.166,-q.z));}
   if(m==391){base=vec3f(.78,.433,.161);}
   glow+=base*.15;
 }
 case 360,361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378:{
   let q=i.cloth;
   let fur=filteredNoise(q.xy+q.z*vec2f(.34,.72),clothX.xy+clothX.z*vec2f(.34,.72),clothY.xy+clothY.z*vec2f(.34,.72),vec2f(512.,893.));
   let cream=vec3f(.941,.853,.703);
   let coal=vec3f(.019,.014,.011);
   let coat=select(vec3f(.817,.317,.059),vec3f(.203,.232,.279),id>.64);
   let bands=select(q.z*63.+q.y*19.,q.x*133.+q.y*8.,m==361);
   let bars=smoothstep(.38,.77,sin(bands+fur*.75+sin(q.y*46.)));
   base=coat*(.911-.56*bars);
   if(m==360){base=mix(cream,base,smoothstep(.114,.188,q.y));}
   if(m==363){base=vec3f(.331,.692,.307);glow=sky(r)*.091;}
   if(m==364||m==374){base=coal;}
   if(m==365||m==373||m==376||m==377){base=vec3f(.819,.359,.274);}
   if(m==366||m==375){base=cream;glow=cream*.62;}
   if(m==367||((m==369||m==370)&&q.y<.057)){base=cream;}
   if(m==371||m==372){base=mix(cream,vec3f(.246,.169,.121),smoothstep(.019,.047,q.y));}
   if(m==378){base=vec3f(.937,.078,.047);glow=sky(r)*.064;}
   base*=.794+fur*.424;
   glow+=.163*base;
 }
 case 358,359:{
   base=select(vec3f(.387,.633,.681),vec3f(.013),m==359);
   glow=sky(r)*.153;
 }
 case 349,350,351,352,353,354,355,356,357:{
   let q=i.cloth;
   base=vec3f(.921,.913,.857);
   if(m==351){base=vec3f(.963,.511,.037);}
   if(m==352){base=vec3f(.012,.009,.014);glow=sky(r)*.052;}
   if(m==354||m==355){
     base=mix(vec3f(.416,.465,.513),vec3f(.034,.042,.064),smoothstep(.371,.44,abs(q.x)+q.z*.16));
     if(m==355&&q.z< -.119){base=vec3f(.874,.879,.836);}
   }
   if(m==357){base=vec3f(.372,.274,.128)*(.54+noise(q.xy*41.));}
   glow+=base*.128;
 }
 case 342,343,344,345,346,347,348:{
   let q=i.cloth;
   let big=id>1.;
   let grain=filteredNoise(q.xy+q.z*vec2f(.3,.21),clothX.xy+clothX.z*vec2f(.3,.21),clothY.xy+clothY.z*vec2f(.3,.21),vec2f(41.,97.));
   let pearl=vec3f(.935,.961,.904);
   let dark=vec3f(.008,.016,.025);
   let belly=1.-smoothstep(-.02,.02,q.y+.38-.25*smoothstep(1.48,2.6,q.z)-.248*exp(-pow(abs((q.z+1.4)*2.),2.)));
   let eyePatch=1.-smoothstep(.94,1.,length(vec2f((q.y-.139+.153*(q.z-1.387))/.118,(q.z-1.387)/.34)));
   let saddle=1.-smoothstep(.83,1.,length(vec2f((q.y-.578+.183*(q.z+.92))/.136,(q.z+.963)/.49)));
   base=mix(dark,pearl,select(0.,max(max(belly,eyePatch),saddle*.31),m==342));
   if(big){
     base=mix(vec3f(.039,.072,.093),vec3f(.159,.185,.203),fb(q.xz*3.+q.y*5.));
     if(m==345){base=mix(base,pearl,smoothstep(.7,1.31,abs(q.x)));}
     if(m==342){base=mix(base,pearl,belly*.56);}
     if(m==348){base=vec3f(.079,.092,.117);}
   }
   base*=.827+.323*grain;
   glow=sky(r)*(.067+.041*grain)+base*.064;
   if(m==346){base=dark;glow=sky(r)*.026;}
   if(m==347){base=pearl;glow=vec3f(.37);}
 }
 case 333,334,335,336,337,338,339,340,341:{
   let q=i.cloth;
   let salt=filteredNoise(q.xy+q.z*vec2f(.31,.62),clothX.xy+clothX.z*vec2f(.31,.62),clothY.xy+clothY.z*vec2f(.31,.62),vec2f(474.,538.));
   let pup=id>1.;
   let pearl=vec3f(.871,.799,.646);
   let soot=vec3f(.073,.091,.109);
   let mottled=fb(q.xz*12.4+q.y*vec2f(2.,13.)+id*71.);
   let band=smoothstep(.028,.203,abs(q.x)+.082*salt)*smoothstep(.24,.71,mottled);
   let spine=mix(soot,vec3f(.471,.526,.563),band);
   let down=mix(pearl,spine,smoothstep(-.24,.122,q.y-.32*q.z+.126*mottled));
   base=select(down,pearl,pup);
   if(m==335||m==339){base=pearl;}
   if(m==336||m==337){base=vec3f(.008);}
   if(m==338){base=vec3f(.921);}
   if(m>=340){base=select(soot,pearl*.67,pup);}
   base*=.772+.401*salt;
   glow=base*.139+sky(r)*.029;
   if(m==337){glow=sky(r)*.096;}
   if(m==338){glow=vec3f(.55);}
 }
 case 324,325,326,327,328,329,330,331,332:{
   let q=i.cloth;
   let chick=id>1.;
   let grain=filteredNoise(q.xy+q.z*vec2f(.3,.21),clothX.xy+clothX.z*vec2f(.3,.21),clothY.xy+clothY.z*vec2f(.3,.21),vec2f(429.,721.));
   let ivory=vec3f(.951,.932,.834);
   let dusk=vec3f(.019,.025,.046);
   let ash=vec3f(.334,.35,.392);
   let gold=vec3f(1.,.416,.035);
   base=dusk;
   if(m==324){
     let bib=mix(ivory,gold,smoothstep(.534,.81,q.y));
     base=mix(dusk,bib,smoothstep(.012,.046,q.z-.35*abs(q.x)));
     if(chick){base=mix(ash,ivory,smoothstep(.02,.27,q.z));}
   }
   if(m==325&&chick){base=mix(dusk,ivory,smoothstep(.021,.046,q.z-.76*(q.y-.895)));}
   if(m==327&&!chick){base=vec3f(.971,.248,.056);}
   if(m==330){base=mix(vec3f(.967,.747,.039),gold,smoothstep(.74,.85,q.y));}
   if(m==331&&chick){base=ash*.58;}
   if(m==332){base=vec3f(.07,.046,.043);}
   base*=.837+.33*grain;
   glow=base*.166+sky(r)*.009;
   if(m==328){base=vec3f(.003);glow=sky(r)*.052;}
   if(m==329){base=vec3f(.97);glow=vec3f(.56);}
 }
 case 314,315,316,317,318,319,320,321,322,323:{
   let q=i.cloth;
   let grain=filteredNoise(q.xy+q.z*vec2f(.18,.24),clothX.xy+clothX.z*vec2f(.18,.24),clothY.xy+clothY.z*vec2f(.18,.24),vec2f(627.,803.));
   let beige=vec3f(.79,.559,.311);
   let brown=select(vec3f(.183,.069,.028),vec3f(.264,.104,.039),id>1.);
   base=brown;
   if(m==314||m==316){base=mix(brown,beige,1.-smoothstep(-.083,-.042,q.y-q.z*.32));}
   if(m==317||m==321){base=beige;}
   if(m==318){base=vec3f(.037,.017,.009);}
   if(m==319){base=vec3f(.006,.004,.004);}
   if(m==320){base=vec3f(1.);}
   if(m>=322){base*=.56;}
   base*=.71+.58*grain;
   glow=base*.164+sky(r)*select(.012,.096,m==319)*smoothstep(.1,.32,abs(dot(n,v)));
   if(m==320){glow=vec3f(.63);}
 }
 case 300,301,302,303,304,305,306,307,308,309,310,311,312,313:{
   let male=id>1.;
   let q=i.cloth;
   let grain=filteredNoise(q.xy+q.z*vec2f(.75,.28),clothX.xy+clothX.z*vec2f(.75,.28),clothY.xy+clothY.z*vec2f(.75,.28),vec2f(341.,441.));
   let scallop=sin(93.*q.z+q.y*38.+q.x*51.+grain);
   let feather=sin(153.*q.y+q.z*32.+scallop*1.81+grain*2.5);
   let down=mix(vec3f(.216,.105,.038),vec3f(.544,.312,.128),smoothstep(.07,1.26,feather+.33*scallop));
   let white=vec3f(.96,.91,.824);
   let chest=vec3f(.32,.079,.031);
   let green=mix(vec3f(.006,.156,.094),vec3f(.031,.284,.42),pow(1.-abs(dot(n,v)),1.7));
   base=select(down,mix(vec3f(.6,.544,.491),chest,smoothstep(.021,.119,q.z)),male);
   if(m==301){base=select(down,mix(chest,green,smoothstep(.136,.16,q.y)),male);}
   if(m==302){base=select(mix(mix(vec3f(.561,.335,.166),down,.31),vec3f(.094,.048,.021),(1.-smoothstep(.006,.017,abs(q.y-.25-.21*(q.z-.18))))*(1.-smoothstep(.188,.211,q.z))),green,male);}
   if(m==303){base=select(down,white,male);}
   if(m==304){base=select(vec3f(.481,.211,.061),vec3f(1.,.572,.019),male);}
   if(m==305){base=vec3f(.007);}
   if(m==306||m==309||m==313){base=white;}
   if(m==307){base=select(down,vec3f(.24,.212,.179),male);}
   if(m==308){base=vec3f(.048,.071,.398);}
   if(m==310){base=vec3f(.929,.228,.014);}
   if(m==311){base=vec3f(.327,.158,.046);}
   if(m==312){base=vec3f(.306,.303,.072);}
   base*=.75+.51*grain;
   glow=base*.117;
   if(m==306){glow=vec3f(.64);}
 }
 case 281:{base=vec3f(.61,.344,.154);}
 case 270,271,272,273,274,275,276,277,278,279,280:{
   let q=i.cloth;
   let grain=filteredNoise(q.xy+q.z*vec2f(.75,.28),clothX.xy+clothX.z*vec2f(.75,.28),clothY.xy+clothY.z*vec2f(.75,.28),vec2f(802.,137.));
   let ginger=vec3f(.521,.112,.023);
   base=mix(vec3f(.83,.712,.531),ginger,smoothstep(.033,.083,q.y-.31*q.z));
   if(m==271){base=mix(ginger,vec3f(.211,.044,.016),smoothstep(.22,.344,q.y));}
   if(m==273){base=vec3f(.921,.794,.645);}
   if(m==276){base=mix(ginger,vec3f(.111,.028,.006),smoothstep(.24,.315,q.y));}
   if(m==277){base=vec3f(.84,.362,.238);}
   if(m==278||m==279){base=mix(vec3f(.13,.037,.008),ginger,smoothstep(.021,.064,q.y));}
   base*=.74+.53*grain;
   glow=base*(.108+.39*pow(1.-clamp(dot(v,n),0.,1.),2.2));
   if(m==274){base=vec3f(.011,.006,.002);glow=sky(r)*.093;}
   if(m==275){base=vec3f(.91);glow=vec3f(.51);}
   if(m==280){base=vec3f(.72,.037,.007);glow=base*.174+sun*spec*.57;}
 }
 case 243,244,245,246,247,248,249,250,251,252,253,254,255,256,257:{
   let q=i.cloth;
   let grain=filteredNoise(q.xy+q.z*vec2f(.75,.28),clothX.xy+clothX.z*vec2f(.75,.28),clothY.xy+clothY.z*vec2f(.75,.28),vec2f(570.,168.));
   let fur=select(mix(vec3f(.327,.17,.075),vec3f(.53,.391,.241),id),vec3f(.91,.928,.937),id>1.);
   base=mix(vec3f(.86,.769,.61),fur,smoothstep(.041,.133,q.y+.024*grain));
   if(m==244||m==248){base=vec3f(.958,.884,.761);}
   if(m==249||m==253){base=vec3f(.604,.232,.193);}
   if(m==252){base=mix(fur,vec3f(.072,.053,.041),smoothstep(.446,.51,q.y));}
   base*=.86+.28*grain;
   glow=base*(.089+.38*pow(1.-clamp(dot(v,n),0.,1.),2.5));
   if(m==250){base=vec3f(.013,.006,.004);glow=sky(r)*.082;}
   if(m==251){base=vec3f(.96);glow=vec3f(.71);}
   if(m>=254){glow=vec3f(0.);base=vec3f(.182,.074,.029)*(.64+.76*grain);}
   if(m==255){base=vec3f(.83,.91,.98);}
   if(m==256){base=vec3f(.013,.006,.003);}
   if(m==257){base=vec3f(.186,.36,.085);}
 }
 case 379:{base=vec3f(.025,.304,.149);glow=base*.18;}
 case 380:{base=vec3f(.933,.544,.141);glow=sky(r)*.154;}
 case 230,231,232,233,234,235,236,237,238,239,240,241,242:{
   let q=i.cloth;
   let uv=vec2f(q.x+q.z*.69,q.y+.37*q.z);
   let grain=filteredNoise(uv,clothX.xy+.69*vec2f(clothX.z,0.),clothY.xy+.69*vec2f(clothY.z,0.),vec2f(326.,62.));
   let slate=select(mix(vec3f(.066,.081,.094),vec3f(.253,.22,.191),id),vec3f(.68,.133,.019),id>1.);
   let white=vec3f(.811,.788,.716);
   var coat=mix(slate,white,.34+.23*id);
   if(m==230){coat=mix(white,slate,smoothstep(.407,.754,q.y+.077*grain));}
   if(m==231){coat=mix(slate,white,smoothstep(.208,.46,q.z+.057*grain));}
   if(m==232||m==233){coat=mix(white,slate,smoothstep(.071,.712,q.y+.057*grain));}
   if(m==234){coat=mix(slate,white,smoothstep(.852,1.05,-q.z));}
   if(m==235||m==236){coat=mix(white,slate,smoothstep(.816,1.067,q.y+.02*grain));}
   if(m==237){coat=white;}
   if(m==239){coat=slate;}
   if(id>1.&&(m==232||m==233||m==239)){coat=mix(vec3f(.037,.018,.015),slate,smoothstep(.25,.59,q.y)*(1.-smoothstep(1.04,1.17,q.y)));}
   if(id>1.5){
     let fleck=filteredNoise(q.xy+q.z*vec2f(1.,.37),clothX.xy+clothX.z*vec2f(1.,.37),clothY.xy+clothY.z*vec2f(1.,.37),vec2f(43.,36.));
     let spots=smoothstep(.633,.853,fleck+.11*(grain-.5));
     let buff=mix(vec3f(.544,.374,.239),vec3f(.134,.093,.065),spots);
     coat=mix(white,buff,smoothstep(.401,.702,q.y+.033*grain));
     if(m==234){coat=mix(vec3f(.026,.021,.017),buff,smoothstep(.531,.581,q.y));}
     if(m==235||m==237){coat=mix(white,buff,smoothstep(.729,.96,q.y)*select(.19,.74,m==235));}
     if(m==239){coat=mix(buff,vec3f(.031,.024,.018),smoothstep(1.068,1.143,q.y));}
   }
   if(id>1.8){
     let ink=vec3f(.021,.028,.039);
     let blaze=1.-smoothstep(.013,.05,abs(q.x)+.019*grain);
     let bib=smoothstep(.266,.328,q.z+.066*grain);
     coat=mix(ink,white,select(bib,1.,m==231||m==235||m==237));
     if(m==236){coat=mix(ink,white,max(blaze,1.-smoothstep(.892,.92,q.y)));}
     if(m==232||m==233){coat=mix(white,ink,smoothstep(.217,.367,q.y+.116*grain));}
     if(m==234){coat=mix(ink,white,smoothstep(.841,.963,-q.z));}
     if(m==239){coat=ink;}
   }
   if(m==242){coat=vec3f(.304,.169,.126);}
   let rim=pow(1.-clamp(dot(v,n),0.,1.),2.6);
   base=coat*(.87+.26*grain);
   glow=base*(.119+.38*rim);
   if(m==238){base=vec3f(.012,.009,.008);glow=sky(r)*(.041+.119*rim);}
   if(m==240){base=vec3f(.613,.19,.009);glow=base*.32;}
   if(m==241){glow=vec3f(1.);}
 }
 case 210,211,212,213,214,215,216,217,218,219,220,221:{
   let q=i.cloth;
   let edge=pow(1.-clamp(dot(n,v),0.,1.),2.8);
   let grain=.5+.5*sin(q.x*286.+q.z*127.+sin(q.y*48.)*1.87);
   let coat=mix(vec3f(.56,.704,.761),vec3f(.94,.939,.86),fract(id*2.71));
   base=coat*(.93+.071*grain)+edge*.15;
   if(m==211||m==216){base=mix(base,vec3f(.97,.963,.942),.52);}
   if(m==214||m==215||m==217){base=vec3f(.123,.179,.239)+edge*.077;}
   if(m==218){base=vec3f(.017,.029,.056);}
   if(id>.6){
     base=mix(vec3f(.147,.301,.201),vec3f(.472,.583,.251),smoothstep(.63,.9,id))*(.968+.032*grain)+edge*.076;
     if(m==211){base=select(vec3f(.38,.091,.041),vec3f(.075,.201,.311),id>.75);}
     if(m==217){base=vec3f(.039,.083,.031)+.012*grain;}
     if(m==218){base=vec3f(.032,.014,.01);}
   }
   if(m==219){base=vec3f(.93,.84,.64);}
   if(m==220){base=vec3f(.062,.025,.009);glow=sky(r)*(.042+.13*edge);}
   if(m==221){glow=vec3f(.98,.876,.719);}
 }
 case 190,191,192,193,194,195,196,197,198,199,200,201:{
   let q=i.cloth;
   let fresnel=pow(1.-clamp(dot(n,v),0.,1.),3.);
   if(m==191){
     let axis=vec2f((abs(q.x)-.111)/.09,(q.y-1.117-.398*(abs(q.x)-.111))/.057);
     let gaze=vec2f(.33*uv.y*sign(q.x),.045*sin(f.eye.w*2.24));
     let radius=length(axis-gaze);
     let iris=smoothstep(.36,.51,radius)*(1.-smoothstep(.52,.79,radius));
     base=vec3f(.003,.004,.008)+vec3f(.013,.02,.028)*iris;
     glow=sky(r)*(.028+.16*fresnel)+sun*occ*pow(max(0.,dot(r,l)),270.)*.38;
     surfaceRoughness=.12;
     let span=sqrt(max(.001,1.-axis.x*axis.x))*(1.-.38*axis.x*axis.x);
     let lidY=axis.y/span;
     let opening=1.035-uv.x*1.065;
     let line=abs(lidY+.12*uv.x);
     let coverage=smoothstep(opening-.032,opening+.015,line);
     let margin=smoothstep(.025,.058,abs(line-opening));
     let lidColor=mix(vec3f(.106,.083,.122),vec3f(.373,.384,.455),margin);
     base=mix(base,lidColor,coverage);
     glow*=1.-.95*coverage;
     surfaceRoughness=mix(.12,.5,coverage);
   }else if(m==193){
     base=vec3f(.074,.038,.056);
   }else if(m<=194||m==197){
     let ash=mix(vec3f(.39,.413,.482),vec3f(.491,.538,.555),fract(id*1.91));
     let temple=exp(-49.*abs(q.y-1.112))*smoothstep(.1,.22,abs(q.x));
     let jaw=smoothstep(.947,1.08,q.y);
     let occlusion=select(.64+.36*jaw,1.,m==197);
     base=mix(ash,vec3f(.285,.257,.359),temple*.47)*occlusion;
     if(m==192){base*=vec3f(.57,.51,.62);}
     let wrap=.38+.62*clamp(.45+n.y*.47+n.z*.26,0.,1.);
     let cheek=exp(-length((vec2f(abs(q.x),q.y)-vec2f(.128,1.055))*vec2f(17.,34.)));
     base*=vec3f(1.,.89,.87)*cheek+vec3f(1.-cheek);
     glow=(vec3f(.082,.043,.047)*fresnel+.021*spec)*(.31+.69*day)+base*wrap*vec3f(.096,.094,.125);
     surfaceRoughness=select(.54,.31,m==192);
   }else{
     let edge=m==200||m==201;
     base=select(vec3f(.12,.168,.22),mix(vec3f(.31,.56,.68),vec3f(.64,.392,.21),step(.5,id)),edge);
     if(m==199){base*=.29;}
     glow=sky(r)*(.044+.094*fresnel)+sun*spec*.12;
     surfaceRoughness=select(.38,.23,edge);
   }
 }
 case 140,141,142,143,144,145,147,148,149,150,151,152,153:{
   let q=i.cloth;
   let side=abs(q.x);
   let golden=id>=1.&&id<2.;
   let elk=id>2.&&id<2.25;
   let roe=id>2.25&&id<2.55;
   let goat=id>2.55&&id<2.9;
   let moon=id>2.9;
   let brown=mix(vec3f(.208,.078,.035),vec3f(.398,.173,.067),fract(id));
   let chestnut=select(brown,vec3f(.962,.431,.049),golden);
   let pale=select(vec3f(.95,.831,.644),vec3f(1.,.868,.457),golden);
   let facing=max(0.,dot(n,v));
   let edge=pow(1.-clamp(facing,0.,1.),3.);
   let sheen=sky(reflect(-v,n));
   if(m<=145){
     // Fur stays in rest coordinates so it follows each joint. Comb
     // guard hairs down the bib and diagonally back across the flank.
     let long=m==141||m==143;
     let comb=mat2x3f(select(vec3f(.46,.31,1.),vec3f(.22,1.,-.2),long),select(vec3f(.57,1.,-.19),vec3f(.84,.11,1.),long));
     let tex=q*comb;
     let dx=clothX*comb;
     let dy=clothY*comb;
     let tuft=filteredNoise(tex,dx,dy,vec2f(15.,32.));
     let fiber=filteredNoise(tex,dx,dy,vec2f(63.,455.));
     let guard=filteredNoise(tex,dx,dy,vec2f(23.,189.));
     let feather=(tuft-.5)*.061+(fiber-.5)*.028+(guard-.5)*.029;
     var coat=chestnut;
     if(m==140){
       let flank=smoothstep(.77,1.29,q.y+feather);
       let bib=smoothstep(.505,.758,q.z+feather);
       let rump=smoothstep(.774,.887,-q.z+feather);
       let belly=1.-smoothstep(.681,.796,q.y+feather);
       coat=mix(chestnut*(1.27-.67*flank),pale,max(max(bib,rump),belly));
     }else if(m==141){
       let mantle=smoothstep(.59,.825,q.z+.49*(1.4-q.y)+feather);
       coat=mix(chestnut,pale,mantle);
       coat*=.69+.31*smoothstep(1.42,1.62,q.y);
     }else if(m==142){
       let orbit=length((q.yz-vec2f(1.72,1.02))*vec2f(1.22,1.));
       let brow=smoothstep(.052,.081,orbit+feather*.3)*(1.-smoothstep(.084,.138,orbit+feather)) *smoothstep(1.694,1.78,q.y);
       let chin=1.-smoothstep(1.51,1.573,q.y+feather*.5);
       let cheek=smoothstep(.087,.166,side)*(1.-smoothstep(1.55,1.671,q.y+feather));
       let blaze=(1.-smoothstep(.009,.042,side+feather*.34))*smoothstep(1.64,1.86,q.y);
       coat=mix(chestnut*(.46+.63*smoothstep(.041,.111,orbit)),pale,max(max(chin,cheek*.72),max(blaze*.83,brow*.58)));
       let lip=abs(q.y-1.524-.017*smoothstep(.065,.133,side));
       coat*=.09+.91*smoothstep(.002,.006,lip+.014*(1.-smoothstep(1.219,1.257,q.z)));
     }else if(m==143){
       coat=chestnut*(.29+.71*smoothstep(.32,.92,q.y));
       coat=mix(coat,pale,.84*(1.-smoothstep(.142,.199,q.y+feather)));
     }else if(m==144){coat=pale;}
     else if(m==146){coat=vec3f(.624,.278,.186);}
     if(elk){
       coat=mix(vec3f(.078,.043,.029),vec3f(.214,.121,.072),smoothstep(.731,1.44,q.y+feather));
       if(m==141){coat*=.52;}
       if(m==143){coat=mix(vec3f(.631,.493,.327),coat,smoothstep(.56,.828,q.y+feather));}
       if(m==142){coat=mix(coat,vec3f(.351,.192,.093),smoothstep(1.12,1.46,q.z));}
     }
     if(roe&&m==141){coat=mix(vec3f(.329,.111,.041),pale,.51*smoothstep(.79,1.01,q.z));}
     if(goat){
       coat=mix(vec3f(.644,.57,.413),vec3f(.969,.941,.831),smoothstep(.544,1.416,q.y+feather));
       if(m==142){coat*=.65+.35*smoothstep(1.57,1.71,q.y);}
     }
     if(moon){
       let dots=sin(26.*q.z)*cos(39.*q.y+3.*sin(q.z*5.));
       let light=smoothstep(.78,.94,dots)*smoothstep(.94,1.01,q.y);
       coat=mix(vec3f(.047,.13,.264),vec3f(.38,.95,1.),clamp(.58*coat.r+1.48*edge+.5*smoothstep(1.04,1.53,q.y)+light,0.,1.));
     }
     let strand=.46*tuft+.29*fiber+.25*guard;
     let flank=normalize(n+vec3f(.24,.13,.21)*(strand-.5));
     let nap=pow(1.-clamp(dot(flank,v),0.,1.),2.6);
     base=coat*(.52+.97*strand);
     // Guard hairs catch skylight above the shoulder and transmit low sun.
     let wrap=.36+.64*smoothstep(-.6,.8,flank.y);
     glow=base*(vec3f(.052,.043,.034)+cold*wrap*(.42+nap*.83));
     glow+=sqrt(base)*nap*sun*occ*(.16+.46*max(0.,dot(-v,l)));
     n=flank;
     if(moon){glow+=base*(.41+1.31*edge);}
     if(golden){glow+=coat*vec3f(.39,.23,.06)+sheen*edge*.32;}
     surfaceRoughness=.86;
   }else if(m==147){
     let grooves=filteredNoise(q.xy,clothX.xy,clothY.xy,vec2f(96.,26.));
     let t=smoothstep(2.01,2.68,q.y+.24*q.z+.065*(grooves-.5));
     base=mix(vec3f(.267,.109,.047),pale,t)*(.86+.28*grooves);
     if(moon){base=mix(vec3f(.09,.6,.81),vec3f(.51,1.,.72),t);glow=base*(1.37+1.12*t+.44*sin(f.eye.w*2.4-q.y*8.));}
     if(goat){base=vec3f(.078,.063,.047)*(.77+.42*grooves);}
     if(golden){base=vec3f(1.,.57,.084);glow=base*(.7+sheen);}
     glow+=base*(.15+.28*edge)+sun*spec*.12;
   }else if(m==151){
     base=vec3f(.61,.013,.026);
     glow=base*.19+sheen*(.025+.18*edge);
   }else if(m==152){
     base=vec3f(1.,.55,.068);
     let seam=abs(q.y-1.178);
     let slit=min(seam+.022*smoothstep(.033,.052,side),length(vec2f(side-.046,q.y-1.178))*.39);
     let metal=smoothstep(.002,.0045,slit+.03*(1.-smoothstep(1.013,1.024,q.z)));
     base*=metal;
     glow=base*(.17+sheen+sun*spec*1.8+.15*cos(57.*(q.y-1.233)));
   }else{
     base=select(vec3f(.027,.014,.012),vec3f(.089,.059,.047),m==150);
     let wet=m==149;
     if(wet){
       let iris=vec2f(q.z-1.031-.52*(side-.174),q.y-1.719);
       let pupil=smoothstep(.019,.023,length(iris*vec2f(.78,1.17)));
       let rim=1.-smoothstep(.023,.038,length(iris));
       base+=vec3f(.209,.067,.013)*pupil*rim;
       glow=base*.38;
     }
     let glint=pow(max(0.,dot(r,normalize(vec3f(.3,.65,0.)+v))),65.);
     glow+=select(.016,.059,wet)*sheen+vec3f(glint*select(.13,2.1,wet))+sun*spec*.26;
     if(m==153){glow=vec3f(0.);base*=.17;}
     surfaceRoughness=select(.46,.17,wet);
   }
 }
 // @batch foliage
 case 122:{
   // Blend the exposed ridge into broken, blue undersides.
   let cap=normalize(i.normal+vec3f(0.,.0001,0.));
   n=normalize(mix(n,select(-cap,cap,dot(cap,n)>0.),.88));
   let grain=textureSampleGrad(stone,wrapS,p.xz*1.27,2,dxz*1.27,dyz*1.27).rgb;
   let drift=filteredNoise(p.xz+p.y*.46,dxz+worldX.y*.46,dyz+worldY.y*.46,vec2f(7.));
   let top=smoothstep(-.17,.56,n.y+.27*(drift-.5));
   base=mix(vec3f(.254,.34,.43),snowWhite,top)*(.56+.42*grain+.21*drift);
   powderCover=top;
   surfaceRoughness=.77;
 }
 case 123:{
   let radius=normalize(i.normal);
   let tangent=vec3f(-radius.z,0.,radius.x);
   let bend=filteredNoise(uv,du,dv,vec2f(9.,2.7))-.5;
   let coord=uv+vec2f(.023*bend,.018*bend);
   let ridge=filteredNoise(coord,du,dv,vec2f(37.,3.8));
   let flakes=filteredNoise(coord,du,dv,vec2f(95.,14.));
   let moss=filteredNoise(coord,du,dv,vec2f(13.,1.4));
   let relief=textureSampleGrad(stone,wrapS,coord*vec2f(3.,.71),1,du*vec2f(3.,.71),dv*vec2f(3.,.71)).rg*2.-1.;
   let crack=smoothstep(.13,.44,ridge+.16*(flakes-.5));
   let bark=mix(vec3f(.049,.021,.011),vec3f(.218,.132,.077),.57*ridge+.43*flakes);
   base=mix(bark,vec3f(.14,.162,.066),smoothstep(.66,.94,moss+.17*(flakes-.5)))*(.27+.73*crack);
   n=normalize(.79*radius+.21*n+tangent*(.46*relief.x+.33*(flakes-.5))+vec3f(0.,.25*relief.y,0.));
   surfaceRoughness=.81;
 }
 case 64:{
 let grain=mix(.49,noise(p.xz*16.+p.y*.61),resolved(dxz,dyz,vec2f(16.)))*.69+
 mix(.5,noise(p.xz*64.+p.y*2.),resolved(dxz,dyz,vec2f(64.)))*.31;
 base=mix(vec3f(.031,.022,.018),vec3f(.198,.146,.112),grain*grain);
 }
 // @end
 // @batch foliage building
 // @leaf-case
 case 60,61,62,63,94,95,96,97,121,124:{
 let sheltered=(m>=94&&m<=97)||m==124;
 let layer=select(select(m-60,m-94,sheltered),5,m==121||m==124);
 let leaf=firSample(uv,layer,du,dv);

 let snow=select(snowLoad(p,climate(p.xz).b),0.,sheltered);
 let drift=noise(p.xz*1.71+p.y*.58)-.5;
 let exposed=select(1.,.77+.25*n.y,layer==0||layer==5);
 let load=smoothstep(.26,.88,snow*(.56+.73*leaf.g+.18*drift)*exposed);
 let age=.5+.5*sin(i.cloth.z*9.+id*12.);
 var green=mix(vec3f(.012,.055,.034),vec3f(.045,.123,.069),age);
 if(layer==3){
 green=mix(vec3f(.043,.118,.024),vec3f(.22,.33,.062),id);
 let petals=smoothstep(.82,.96,id)*smoothstep(.47,.92,leaf.r);
 green=mix(green,vec3f(.91,.49,.52),petals);
 }
 let branch=mix(green,vec3f(.104,.056,.032),leaf.b);
 let shade=(.27+leaf.r*leaf.r*1.23)*(.56+.44*smoothstep(.22,2.,length(i.normal.xz)+.066*i.cloth.y));
 let outward=normalize(i.normal);
 let ambient=cold*(.65+.23*outward.y)*(.74+.26*occ);
 let scatter=.12+.29*abs(dot(n,l))+.51*max(0.,dot(outward,l));
 // Thin sprays transmit low sun. Diffuse sky and reflected turf light
 // keep the underside of the crown legible in a shaded grove.
 let through=pow(max(0.,dot(-v,l)),3.)*(.15+.85*leaf.r);
 let bounce=day*vec3f(.095,.141,.062)*(.42+.58*leaf.r);
 let irradiance=ambient+sun*occ*scatter+(1.-load)*(bounce+sun*(.135+.34*through)*(.29+.71*occ));
 let snowColor=snowWhite*(.83+.29*smoothstep(.17,.91,leaf.r+.29*drift));
 let albedo=mix(branch*shade,snowColor*(.45+.58*shade),load);
 let c=albedo*(irradiance+select(vec3f(0.),vec3f(.24,.198,.087),sheltered))+localLight(p,n,albedo,.85);
 // Project steep sprays onto their broad face so snow grains and
 // highlights retain their size instead of stretching down the branch.
 let axis=abs(raw);
 let upright=axis.y<max(axis.x,axis.z);
 let snowCoord=select(p.xz,select(p.xy,p.zy,axis.x>axis.z),upright);
 let span=max(length(worldX),length(worldY));
 var dusted=finishSnow(c,snowCoord,n,v,span,sun*occ,load);
 if(load>.01&&span<.05){
   let crust=powderSlope(snowCoord*16.4+drift);
   let detail=dot(crust,vec3f(.13,-.09,.18));
   dusted*=1.+detail*load*(1.-smoothstep(.012,.05,span));
 }
 return vec4f(dusted,select(min(d,65000.),1.,i.info.z>.5));
 }
 // @end
 // @batch interior
 case 160,161,162,163,164,165,166,167,168,169,170,172,173,174,175,176,177,178,179,180,181,182,183,184:{
   let horizontal=abs(n.y)>.64;
   let st=select(wallUV,i.cloth.xz,horizontal);
   let dx=select(wallDx,localDx,horizontal);
   let dy=select(wallDy,localDy,horizontal);
   let parquet=m==160&&n.y>.64;
   let stone=m==172||m==177;
   let cloth=m==164||m==165||m==166||m==178||m==184;
   var layer=8;
   var freq=vec2f(.45,.73);
   if(parquet){layer=6;freq=vec2f(.32);}
   if(m==161||m==163||m==173||m==181||(m==160&&n.y<-.64)){layer=18;freq=vec2f(.64);}
   if(cloth){layer=select(12,10,m==164||m==165);freq=vec2f(1.57);}
   if(m==161){layer=23;freq=vec2f(.91,.60);}
   if(m==180){layer=14;freq=vec2f(.84);}
   if(stone){layer=16;freq=vec2f(.28);}
   let sampleUV=st*freq;
   let albedo=textureSampleGrad(needles,wrapS,sampleUV,layer,dx*freq,dy*freq).rgb;
   let detail=textureSampleGrad(needles,wrapS,sampleUV,layer+1,dx*freq,dy*freq).xy*2.-1.;
   // Cotangent frame from continuous local coordinates, including rotated lots.
   let u=cross(worldY,n);let w=cross(n,worldX);
   let tangent=u*dx.x+w*dy.x;
   let bitangent=u*dx.y+w*dy.y;
   let bump=(tangent*detail.x-bitangent*detail.y)*inverseSqrt(max(1.e-22,max(dot(tangent,tangent),dot(bitangent,bitangent))));
   n=normalize(n+bump*select(select(.8,.48,cloth),.09,m>=182));
   let fiber=filteredNoise(st,dx,dy,vec2f(240.));
   let wood=vec3f(.227,.085,.031)*pow(max(.01,albedo.r*2.5),2.25);
   let green=vec3f(.018,.119,.069);
   let wine=vec3f(.238,.012,.023);
   let cream=vec3f(.78,.59,.37);
   let gilt=vec3f(.81,.445,.118);
   let accent=select(green,wine,fract(id*13.4)>.5);
   let weave=(.64+.56*fiber)*pow(max(.05,albedo.r*1.88),1.7);
   surfaceRoughness=.51;
   base=wood;
   if(parquet){base=pow(albedo,vec3f(2.15))*vec3f(1.32,1.07,.89);surfaceRoughness=.29+.21*albedo.r;}
   if(m==160&&n.y<-.64){base=cream*(.56+.47*albedo.r);}
   if(m==161||m==163){
     let tint=mix(vec3f(.54,.386,.239),vec3f(.158,.274,.247),fract(id*6.37));
     let damask=clamp(.18+2.75*albedo.r,.48,1.12);
     base=tint*select(.36+.77*albedo.r,damask,m==161);
     surfaceRoughness=.82;
   }
   if(m==162){base=wood*.42;}
   if(m==164){
     let carpet=select(i.cloth.xz/vec2f(3.236,2.276),i.cloth.zx/vec2f(2.46,1.47),i.cloth.y<.021);
     let yarn=textureSampleGrad(needles,clampS,.5+carpet*vec2f(.923,.932),22,dx*.39,dy*.39).rgb;
     base=pow(yarn,vec3f(1.86))*vec3f(1.33,1.09,.89)*(.64+.6*fiber);
   }
   if(m==182||m==183){
     let pigment=textureSampleGrad(needles,clampS,vec2f(uv.x,1.-uv.y),select(20,21,m==183),du,dv).rgb;
     base=pow(pigment,vec3f(1.92));surfaceRoughness=.71;
   }
   if(m==165||m==173){base=vec3f(.84,.73,.55)*(.57+.64*fiber);}
   if(m==166){base=accent*weave*(.84+.23*noise(st*6.))+vec3f(.17,.117,.078)*pow(1.-clamp(abs(dot(n,v)),0.,1.),3.);}
   if(m==184){
     let grid=abs(fract(st*vec2f(6.,5.))-.5);
     let aa=clamp(max(length(dx),length(dy))*5.,.004,.28);
     let check=1.-smoothstep(vec2f(.16-aa),vec2f(.16+aa),grid);
     let thread=1.-smoothstep(.025-aa,.025+aa,min(grid.x,grid.y));
     base=mix(wine,green*.48,.46*(check.x+check.y));
     base=mix(base,gilt,.48*thread)*weave;
   }
   if(cloth) {surfaceRoughness=.88;}
   if(m==167){base=green*(.45+albedo.r);}
   if(stone){
     base=pow(albedo,vec3f(2.2))*select(vec3f(.43,.61,.81),vec3f(.103,.124,.165),m==177);
     surfaceRoughness=.23+.14*albedo.r;
   }
   if(m==174){base=vec3f(.024,.061,.103)*(.63+albedo.r);}
   if(m==175){base=wine*(.63+albedo.r);}
   if(m==176){base=gilt*.29;surfaceRoughness=.185;}
   if(m==178){base=cream*weave;}
   if(m==179){base=mix(vec3f(.056,.165,.14),vec3f(.32,.075,.029),fract(id*15.))*(.38+1.3*albedo.r+.075*cos(st.y*31.));}
   if(m==180){base=pow(albedo,vec3f(2.1));surfaceRoughness=.79;}
   if(m==181){base=cream*(.57+.56*albedo.r);}
   // Warm ceiling bounce, cooler floor fill. Keep downward-facing trim
   // darker than the window-facing side of the same piece.
   glow=base*mix(vec3f(.048,.025,.014),vec3f(.079,.062,.048),.5+.5*n.y);
   if(m==176){
     let band=pow(1.-abs(dot(n,v)),3.);
     let polish=mix(vec3f(.068,.032,.017),env+.14,smoothstep(-.34,.12,r.y));
     glow+=gilt*(polish*(.43+.67*band)+spec*.25);
   }
   // Fixed lamp instances carry the same dimmer as the indoor light grid.
   let lampLevel=select(1.,2.*(id-1.125),id>=1.125&&id<=1.625);
   if(m==168){glow=vec3f(6.8,3.54,1.14)*lampLevel;}
   if(m==181){
     let pleat=.89+.11*cos(atan2(n.z,n.x)*35.);
     glow=vec3f(1.21,.644,.26)*lampLevel*pleat*(.54+.92*albedo.r)*(.81+.27*fiber);
   }

 }
 // @end
 case 154:{
   let q=i.cloth;
   let grain=filteredNoise(q.xy+q.z*vec2f(.61,-.49),clothX.xy+clothX.z*vec2f(.61,-.49),clothY.xy+clothY.z*vec2f(.61,-.49),vec2f(145.));
   let rim=pow(1.-clamp(dot(v,n),0.,1.),3.);
   var occlusion=1.;
   if(id>=0.){
     // Cool shadows where the stacked spheres meet, beneath scarf and hat.
     let joint=min(abs(q.y-.968),abs(q.y-1.56));
     occlusion=(.68+.32*smoothstep(.0,.16,joint))*(1.-.42*smoothstep(1.911,2.024,q.y));
     if(id>.0){
       let vein=abs(noise(q.xy*6.7+q.z*3.2+noise(q.yz*19.)*.49)-.5);
       let cracks=(1.-smoothstep(.002,.025*id+.003,vein))*smoothstep(.0,.27,id-noise(q.xz*6.)*.64);
       occlusion*=1.-.63*cracks;
     }
   }
   base=snowWhite*(.91+.18*grain)*occlusion;
   glow=base*(.034+cold*(.26+.55*rim)+sun*.07);
   surfaceRoughness=.86;
   powderCover=1.;
 }
 case 155:{
   let knit=filteredNoise(wallUV,wallDx,wallDy,vec2f(108.,175.));
   base=vec3f(.72,.018,.042)*(.74+.43*knit);
   glow=base*.16;
 }
 case 157:{
   let band=noise(vec2f(p.y*6.,p.x*.83+p.z*.31));
   let rim=pow(1.-abs(dot(n,v)),2.);
   base=mix(vec3f(.083,.34,.55),vec3f(.5,.91,1.),.34*band+.6*rim);
   glow=base*(.36+.35*rim);
   surfaceRoughness=.18;
 }
 case 158:{base=vec3f(.031,.36,.34);glow=base*.13;}
 case 159:{base=vec3f(.57,.171,.029);glow=base*.16;}
 case 156:{base=vec3f(1.,.213,.018);glow=base*.14;}
 case 139:{
   base=vec3f(.013,.019,.028);
   glow=.048*env+sun*occ*spec*.32;
   surfaceRoughness=.52;
 }
 case 125:{
   let packed=filteredNoise(wallUV,wallDx,wallDy,vec2f(65.));
   base=snowWhite*(.9+.16*packed);
   powderCover=1.;
   surfaceRoughness=.82;
 }
 case 126:{base=vec3f(.56,.01,.01);glow=vec3f(8.,.17,.025);}
 // @batch vehicle
 case 36:{base=vec3f(.04);glow=plasma*12.;}
 // @end
 case 40,41,42,43,44,45,46,47,49,50,51,52,53,54,55,68:{
 let seed=select(id-2.,id,i.info.x>=1000.);
 let dye=fract(seed*13.);
 let red=mix(vec3f(.254,.006,.027),vec3f(.52,.025,.013),dye);
 let pine=mix(vec3f(.009,.08,.039),vec3f(.005,.167,.142),dye);
 let wool=select(select(red,pine,m==54),mix(vec3f(.013,.032,.12),vec3f(.04,.125,.214),dye),m==68);
 let lining=select(select(vec3f(.68,.36,.117),vec3f(.047,.201,.173),seed<.19),select(vec3f(.44,.024,.014),vec3f(.214,.021,.055),seed>.89),seed>.55);
 let hair=mix(vec3f(.036,.012,.006),vec3f(.31,.089,.021),fract(seed*11.));
 base=wool;
 switch m{
 case 41:{base=vec3f(.79,.72,.57);}
 case 42:{base=vec3f(.027,.039,.054);}
 case 43:{base=vec3f(.064,.022,.013);glow=spec*sun*.24*occ+env*.036;}
 case 44:{base=vec3f(.61,.29,.064);glow=gold*(.14+env)+sun*spec*occ;}
 case 45,47,53,55:{
 let x=abs(i.cloth.x);
 let y=i.cloth.y;
 let skin=mix(vec3f(.857,.474,.304),vec3f(.23,.081,.038),.88*fract(seed*7.));
 let cheek=1.-smoothstep(.009,.044,length(vec2f(x-.07,y-1.253)));
 let tip=1.-smoothstep(.005,.022,length(vec2f(x,y-1.244)));
 let blush=max(.69*tip,cheek);
 let speck=i.cloth.xy*119.+seed;
 let cell=floor(speck);
 let jitter=vec2f(hash(cell),hash(cell+9.))*.57+.215;
 let freckle=1.-smoothstep(.033,.19,length(fract(speck)-jitter));
 let spots=freckle*step(.36,hash(cell+17.))*resolved(clothX.xy,clothY.xy,vec2f(299.));
 base=skin*vec3f(1.,1.-blush*.27,1.-blush*.18)*(1.-blush*spots*.27);
 let facing=clamp(dot(n,v),0.,1.);
 let rim=pow(1.-facing,3.);
 glow=base*(vec3f(.117,.069,.054)+vec3f(.249,.119,.071)*rim)+.044*spec*sun*occ;
 if((m==53||m==55||m==47)&&i.cloth.z>.065&&y<1.355&&d<55.){
   let aa=clamp(.53*max(length(clothX),length(clothY)),.00026,.012);
   let elder=m==47;
   if(m==53||elder){
     let smileFold=abs(x-.023-.39*(1.246-y));
     let crease=(1.-smoothstep(.0,.002+aa,smileFold))*smoothstep(1.193,1.22,y)*(1.-smoothstep(1.226,1.246,y));
     let corner=vec2f(x-.083,y-1.29);
     let lines=abs(corner.y+.003+.33*corner.x);
     let fine=(1.-smoothstep(.0001,.00147+aa,min(lines,abs(lines-.005))))*smoothstep(.076,.09,x)*(1.-smoothstep(.097,.112,x));
     let arc=abs(y-1.26-.007*cos(77.*x));
     let shadow=(1.-smoothstep(.001,.004+aa,arc))*(1.-smoothstep(.019,.035,abs(x-.049)));
     base*=1.-.24*crease-.28*fine-.15*shadow;
     if(elder){
       let orbit=abs(y-1.268-.003*cos(96.*x));
       let fold=(1.-smoothstep(.001,.003+aa,orbit))*(1.-smoothstep(.021,.039,abs(x-.057)));
       base*=1.-.18*fold-.12*crease-.13*fine;
     }
   }
   // Shape the smile on the continuous lip rolls.
   let width=.027+.006*fract(seed*31.);
   let u=x/width;
   let smile=select(.003+.005*fract(seed*7.)+.002*sin(f.eye.w*.83+seed*51.),select(-.002,.007,abs(uv.y+3.)<.1),elder);
   let dy=y-1.202-smile*u*u;
   let bow=.0018*exp(-pow(abs(x-.008)*154.,2.));
   let thick=max(0.,1.-u*u);
   let vermilion=1.-smoothstep(-aa,aa,max(x-width,abs(dy+.0004)-(.006*thick+bow)));
   let line=1.-smoothstep(-aa,aa,max(x-width-.001,abs(dy)-.0013));
   base=mix(base,skin*vec3f(.76,.384,.48),vermilion);
   base=mix(base,vec3f(.087,.016,.013),line);
   let singing=(m==55||elder)&&(uv.y>1.5||uv.y<= -4.);
   if(singing){
     let vowel=clamp(select(uv.y-2.,-uv.y-4.,elder),0.,1.);
     let height=.001+.012*vowel;
     let rim=length(vec2f(x/(.021+.002*vowel),(dy+.003*vowel)/height));
     let cavity=(1.-smoothstep(.92,1.08,rim))*smoothstep(.0,.18,vowel);
     let tongue=smoothstep(.003,.01,-dy)*vowel;
     base=mix(base,mix(vec3f(.031,.003,.008),vec3f(.31,.038,.053),tongue),cavity);
     glow*=1.-.94*cavity;
   }
   let nostril=length(vec2f((x-.012)*.68,y-1.237));
   base*=1.-.63*(1.-smoothstep(.001-aa,.003+aa,nostril));
   let eyeCoord=vec2f(x-.051,y-1.291);
   let socket=length(eyeCoord*vec2f(25.,39.));
   base*=1.-.29*(1.-smoothstep(.42,1.34,socket));
   let browU=eyeCoord.x/.031;
   let browArch=.031-.007*browU*browU-.002*browU;
   let browGap=abs(eyeCoord.y-browArch)-.0042*(1.-.44*browU)*(1.-smoothstep(.47,1.,abs(browU)));
   base=mix(base,select(hair*.57,base*.83,elder),(1.-smoothstep(-aa,aa,browGap))*(1.-smoothstep(.79,1.,abs(browU))));
   // The upper lid follows the lower arc at full closure. The lash line
   // stays visible throughout the blink, including in side views.
   let t=eyeCoord.x/.025;
   let arc=max(0.,1.-t*t);
   let lower=-.008*arc+.002*t;
   let upper=mix(.011*arc+.002*t,lower,uv.x);
   let gap=max(abs(eyeCoord.x)-.025,max(lower-eyeCoord.y,eyeCoord.y-upper));
   let aperture=(1.-smoothstep(-aa,aa,gap))*(1.-uv.x);
   let lash=max(abs(eyeCoord.x)-.026,abs(eyeCoord.y-upper)-.00134);
   let crease=max(abs(eyeCoord.x)-.023,abs(eyeCoord.y-upper-.005)-.001);
   base*=.72+.28*smoothstep(-aa,aa,crease);
   let pupil=vec2f(i.cloth.x-sign(i.cloth.x)*.049-select(select(uv.y,uv.y-round(uv.y),elder),.002*sin(f.eye.w*1.5+seed*43.),singing),eyeCoord.y-.0005);
   let radius=length(pupil);
   let ring=1.-smoothstep(.010-aa,.010+aa,radius);
   let iris=mix(vec3f(.069,.224,.218),vec3f(.31,.128,.048),fract(seed*19.));
   let irisColor=iris*(.66-.29*clamp(pupil.y*100.,-1.,1.))*(1.-.72*smoothstep(.006,.01,radius));
   let lens=mix(vec3f(.72,.672,.56),irisColor,ring);
   let eye=mix(vec3f(.003,.007,.009),lens,smoothstep(.005-aa,.005+aa,radius));
   let highlight=1.-smoothstep(.0012-aa,.002+aa,length(pupil-vec2f(-.003,.003)));
   base=mix(base,eye*(.58+.42*smoothstep(.0,.006,upper-eyeCoord.y)),aperture);
   base=mix(base,hair*.25,1.-smoothstep(-aa,aa,lash));
   glow=mix(glow,.067*eye+vec3f(.63,.76,.82)*highlight,aperture);
 }
 }
 case 46:{
 let strands=filteredNoise(i.cloth.xz+i.cloth.y*.18,localDx+clothX.y*.18,localDy+clothY.y*.18,vec2f(400.));
 let sheen=pow(1.-clamp(dot(n,v),0.,1.),3.);
 base=hair*(.53+.92*strands);
 glow=hair*(.043+.24*sheen)+env*sheen*.051;
 }
 case 49:{base=vec3f(.43,.091,.071);}
 case 50:{
 let thread=i.cloth.xy*24.;
 let cell=abs(fract(thread)-.5);
 let diamond=1.-smoothstep(.018,.082,abs(cell.x+cell.y-.38));
 let tartan=.51*(1.-smoothstep(.044,.105,cell.x))+.49*(1.-smoothstep(.063,.147,cell.y));
 let knit=select(diamond,tartan,fract(seed*17.)>.514);
 base=mix(lining,vec3f(.84,.65,.36),mix(.15,knit,resolved(clothX.xy,clothY.xy,vec2f(60.)))*.63);
 base*=.77+.23*smoothstep(.0,.028,abs(i.cloth.y-1.092));
 }
 case 51:{base=vec3f(.074,.017,.018);}
 case 52:{base=vec3f(.014,.011,.01);}
 default:{}
 }
 if(m==40||m==54||m==68||m==41||m==50||m==42){
 let fiber=filteredNoise(i.cloth.xy+i.cloth.z*.288,clothX.xy+clothX.z*.288,clothY.xy+clothY.z*.288,vec2f(420.));
 let weave=.5+.5*resolved(wallDx,wallDy,vec2f(145.,118.))*sin(i.cloth.y*740.+2.*sin((i.cloth.x+i.cloth.z)*910.));
 if(m==40||m==54||m==68){
 let aa=max(.0004,.6*max(length(clothX),length(clothY)));
 let thread=vec3f(.68,.419,.137);
 let stitch=resolved(clothX.xy,clothY.xy,vec2f(34.,68.));
 let zigzag=abs(i.cloth.y-.561-.009*cos(i.cloth.x*119.));
 let border=1.-smoothstep(.002-aa,.004+aa,zigzag);
 base=mix(base,thread,border*stitch);
 if(i.cloth.y>1.428&&i.cloth.y<1.502){
   let row=abs(i.cloth.y-1.461);
   // Wrap a whole number of repeats around the cap. Compute the
   // footprint on the tangent to avoid a seam at the back.
   let axis=i.cloth.xz-vec2f(0.,-.011);
   let tangent=vec2f(axis.y,-axis.x)*22./(tau*max(.001,dot(axis,axis)));
   let pattern=atan2(axis.x,axis.y)*22./tau;
   let embroidery=resolved(vec2f(dot(tangent,localDx),clothX.y*22.),vec2f(dot(tangent,localDy),clothY.y*22.),vec2f(1.65));
   let motif=abs(fract(pattern)-.5)+row*22.;
   let needle=1.-smoothstep(.036,.087,abs(motif-.382));
   let piping=1.-smoothstep(.001-aa,.0029+aa,abs(row-.021));
   base=mix(base,thread,max(.69*needle*embroidery,.85*piping*stitch));
 }
 if(i.cloth.y<1.059&&i.cloth.y>.56&&i.cloth.z>.106){
   let edge=abs(i.cloth.x+.013);
   let seam=1.-smoothstep(.001-aa,.004+aa,edge);
   base*=1.-.47*seam*stitch;
   let dash=smoothstep(.31,.47,fract(i.cloth.y*103.));
   let line=1.-smoothstep(.0006-aa,.0018+aa,abs(edge-.006));
   base=mix(base,thread,line*dash*.65*resolved(clothX.xy,clothY.xy,vec2f(201.,103.)));
 }
 }
 let detail=1.-smoothstep(2.,8.,d);
 base*=mix(1.,.64+.44*fiber+.27*weave,detail);
 glow+=base*.14*pow(1.-clamp(dot(v,n),0.,1.),3.);
 }
 }
 case 69,70,71,72,88,89:{
 let row=select(select(id*16.,select(14.,15.,m==72),m==70||m==72),floor(fract(id+select(0.,.47,m==89))*14.),m>=88);
 let scale=vec2f(1./3.91,-.0625/.62);
 let lettering=firSample(uv*scale+vec2f(0.,(row+1.)*.0625),4,du*scale,dv*scale).r;
 let paint=select(vec3f(.104,.006,.006),vec3f(.003,.058,.041),m>=71);
 base=mix(paint,vec3f(.83,.51,.16),lettering);
 glow=lettering*(vec3f(1.,.62,.238)*(.64+.34*sin(uv.y*6.))+env*.37+sun*spec);
 }
 case 37:{
 // Project the eye through the display into a shallow, lined room.
 // Intersect in shop coordinates to keep each shelf stable on a walk-by.
 let ray=i.normal;
 let back=select(1.76,3.1,i.cloth.z>0.);
 let right=select(3.71,1.44,i.cloth.z>0.);
 let ceiling=select(2.22,1.86,i.cloth.z>0.);
 let edges=select(vec2f(0.),vec2f(right,ceiling),ray.xy>vec2f(0.));
 let t=(edges-uv)*sign(ray.xy)/max(abs(ray.xy),vec2f(.00001));
 let limit=select(t,vec2f(1.e5),abs(ray.xy)<vec2f(.00001));
 let depth=back/max(-ray.z,.001);
 let dist=min(depth,min(limit.x,limit.y));
 let hit=vec3f(uv,0.)+ray*dist;
 let wall=select(hit.x,-hit.z,limit.x<depth);
 let shelf=vec2f(wall,hit.y)*vec2f(6.2,2.75);
 let item=hash(floor(shelf)+id);
 let frac=fract(shelf);
 let panel=vec3f(.163,.061,.023)*(.67+.32*noise(hit.xy*32.));
 var stock=mix(vec3f(.11,.26,.187),vec3f(1.,.49,.085),item);
 if(frac.y>.47+.42*item||frac.x<.093){stock=panel;}
 if(item<.28){stock=vec3f(.06,.018,.017);}
 if(frac.y<.12){stock=vec3f(.085,.034,.016);}
 stock*=.43+.57*smoothstep(.1,.32,frac.y);
 stock*=.76+.24*sin(13.*wall+hit.y);
 if(limit.y<=dist){stock=mix(panel,vec3f(.7,.41,.23),step(0.,ray.y));}
 let pool=.4+.6*pow(.5+.5*cos(wall*6.54),3.);
 base=stock*.31;
 glow=stock*vec3f(1.,.67,.38)*(.41+pool*1.56)*(.51+.49*hit.y/ceiling);
 }
 // @batch building vehicle
 case 38,39:{
 base=select(vec3f(.255,.011,.013),vec3f(.009,.079,.056),m==39);
 let grazing=pow(1.-clamp(dot(n,v),0.,1.),5.);
 glow=env*(.031+.52*grazing)+sun*occ*spec*.56;
 }
 // @end
 case 65:{
 base=vec3f(.74,.584,.378)*(.84+.19*filteredNoise(uv,du,dv,vec2f(247.)));
 glow=gold*.054;
 }
 case 66:{base=vec3f(.68,.265,.059)*(.72+.46*filteredNoise(p.xz,dxz,dyz,vec2f(175.)));}
 // @batch vehicle
 // Clear panels use 32 in the separate glazing pass.
 case 32:{}
 case 31:{base=vec3f(.05,.32,.41);glow=vec3f(.39,2.19,3.4);}
 case 33:{base=vec3f(.013,.024,.043);glow=.064*env+sun*occ*spec*.42;}
 case 34:{base=vec3f(.65,.69,.72);glow=.12*env+.52*sun*occ*spec;}
 case 28:{base=vec3f(.77,.367,.214);}
 case 29:{base=vec3f(.083,.026,.018);}
 case 30:{
 let grain=(noise(wallUV*192.)-.5)*resolved(wallDx,wallDy,vec2f(192.));
 base=vec3f(.41,.006,.022)*(1.+grain*.21);
 let fresnel=.035+.965*pow(1.-clamp(dot(v,n),0.,1.),5.);
 let mirror=reflectedLandscape(p,r,env);
 let shine=max(0.,dot(r,l));
 glow=mirror*(fresnel+.048)+sun*occ*(pow(shine,218.)*1.7+pow(shine,22.)*base*.74)+base*.096;
 }
 // @end
 // @batch foliage building vehicle
 case 73,74:{
 // Satin bronze on the supports and brighter rolled edges.
 let grain=filteredNoise(vec2f(p.x+p.z,p.y),vec2f(worldX.x+worldX.z,worldX.y),vec2f(worldY.x+worldY.z,worldY.y),vec2f(.75,42.));
 let metal=select(vec3f(.18,.102,.061),vec3f(.97,.632,.257),m==73);
 let rim=pow(1.-clamp(dot(v,n),0.,1.),4.);
 let reflection=mix(metal,vec3f(.97),rim);
 base=metal*.23;
 glow=(env*(.71+.16*grain)+sun*occ*(spec*.54+pow(spec,4.)*2.3))*reflection;
 }
 // @end
 // @batch building vehicle interior
 case 75,107:{
 let roundWall=m==107;
 let cut=select(wallUV*vec2f(.52,1.45),uv,roundWall);
 let cutX=select(wallDx*vec2f(.52,1.45),du,roundWall);
 let cutY=select(wallDy*vec2f(.52,1.45),dv,roundWall);
 let joint=fract(cut+vec2f(floor(cut.y)*.5,0.));
 let bevel=smoothstep(.004,.061,min(min(joint.x,joint.y),min(1.-joint.x,1.-joint.y)));
 let detail=resolved(cutX,cutY,vec2f(1.));
 let fleck=filteredNoise(cut,cutX,cutY,vec2f(68.));
 let seam=mix(.88,bevel,detail);
 let block=hash(floor(cut+vec2f(floor(cut.y)*.5,0.)));
 let stoneColor=mix(vec3f(.145,.166,.184),vec3f(.268,.231,.185),.47*detail*block);
 base=stoneColor*(.5+.41*seam)*(.48+.65*fleck+.44*filteredNoise(cut,cutX,cutY,vec2f(4.)));
 if(d<48.&&abs(n.y)<.65){
   // Exposed foundation faces share the grain of the adjacent stone.
   let grit=groundGrain(wallUV,wallDx,wallDy);
   let strength=1.-smoothstep(28.,48.,d);
   let tangent=vec3f(n.z,0.,-n.x);
   n=normalize(n+strength*.27*(tangent*grit.x+vec3f(0.,grit.y,0.)));
   base*=mix(1.,grit.z,strength);
 }
 glow=env*.086*seam+sun*spec*.14*occ;
 }
 // @end
 // @batch building vehicle
 case 77:{
 base=vec3f(.84,.57,.26);
 glow=vec3f(1.,.53,.153)*(1.62+1.67*(1.-day));
 // A jitter sample hitting a subpixel wire must not light a whole pixel
 // at full intensity. Soften both the metal and its bloom source.
 if(uv.x<0.){
   let pixels=-uv.x*f.size.y/max(.0001,2.*d*f.up.w);
   let coverage=smoothstep(0.,1.15,pixels);
   base=mix(vec3f(.064,.047,.032),base,coverage);
   // Bloom spreads light beyond the sampled pixel, so taper it faster.
   glow*=coverage*coverage;
 }
 }
 // @end
 case 27,78,79:{
 let local=i.cloth;
 let panelU=uv.x;
 let tower=i.normal.y>.5;
 let quartz=shadeQuartz(p,n,v,r,env,spec,l,sun,occ,day,id,panelU,local.y,m,tower);
 base=quartz.base;
 glow=quartz.glow;
 if(tower&&m!=79){
 let interior=quartz.interior;
 let facing=clamp(dot(v,n),0.,1.);
 // Resolve repeating panes in bay and storey coordinates.
 let dx=vec2f(du.x*6.,clothX.x/4.15);
 let dy=vec2f(dv.x*6.,clothY.x/4.15);
 let footprint=abs(dx)+abs(dy);
 let aa=max(.001,max(footprint.x,footprint.y)*.62);
 let grid=vec2f(panelU*6.,local.x/4.15);
 let st=fract(grid)-.5;
 // Resolve the incoming direction in the wall's own metre scale, even
 // on tilted towers with nonuniform horizontal and vertical scales.
 let area=dot(cross(worldX,worldY),n);
 let through=-v/max(.085,facing)+n;
 let basis=vec2f(dot(cross(through,worldY),n),dot(cross(worldX,through),n));
 let dir=(dx*basis.x+dy*basis.y)*sign(area)/max(length(dy.x*worldX-dx.x*worldY),1e-8);
 let key=floor(grid)+floor(id*391.)*vec2f(17.,3.);
 let suite=crownRoom(st,dir,key,aa,day);
 let glazing=roomMask(st-vec2f(0.,.02),vec2f(.473,.389),aa);
 let mullion=1.-smoothstep(.009-aa,.019+aa,abs(st.x));
 let transom=1.-smoothstep(.006-aa,.012+aa,abs(st.y-.252));
 let bars=max(mullion,transom)*(1.-smoothstep(.019,.082,aa));
 let detail=1.-smoothstep(.095,.36,aa);
 let plate=mix(.68,glazing*(1.-bars),detail);
 let seam=roomMask(st+vec2f(0.,.427),vec2f(.462,.01),aa)*detail;
 let spandrel=vec3f(.019,.087,.117)*(.31+.69*day)+vec3f(.32,.145,.043)*seam;
 // A recessed frame shades the glass edge. Catch a thin strip of
 // reflected sky on the raised transom and mullion faces.
 let inset=min(.473-abs(st.x),.389-abs(st.y-.02));
 let recess=mix(1.,.48+.52*smoothstep(.0,.052,inset),detail);
 let lip=(1.-smoothstep(.002+aa,.009+aa,abs(inset-.008)))*detail;
 let backing=mix(spandrel+interior*.18,suite*1.12+interior*.35,plate)*recess
   +env*(.12*lip+.09*bars)*(.27+.73*day);
 glow+=.5*(backing-interior)*quartz.transmission;
 }
 if(tower){
   let skyFill=vec3f(.16,.19,.23)*(.42+.58*day);
   glow=mix(glow,env*.7+skyFill,.055);
   if(uv.y>.98){
     // V spans the full wall below the shoulder and just the roof above.
     // Express both sides in roof heights so the snow crosses the seam.
     let rise=(uv.y-1.)*select(10.5,1.,uv.y>=1.);
     let drift=fb(p.xz*.19+id*13.);
     let grain=filteredNoise(p.xz,dxz,dyz,vec2f(3.8));
     // World XZ stays fixed down each vertical pane. Narrow peaks in
     // the noise pull rounded tongues of snow below the broader drifts.
     let runs=filteredNoise(p.xz,dxz,dyz,vec2f(.78));
     let lip=.14*smoothstep(.48,.93,runs);
     let sweep=noise(p.xz*.072+id*17.)-.5;
     let depth=rise+.44*(drift-.5)+.27*sweep+lip+.074*(grain-.5);
     let cover=smoothstep(-.19,-.035,rise)*smoothstep(-.095,.32,depth);
     powderCover=cover;
     base=mix(base,snowWhite*(.84+.13*grain+.16*drift),cover);
     glow*=1.-cover;
     // Resolve larger groups of crystals from the sleigh after individual
     // snow grains become subpixel. Use the same filtered glints as powder.
     let pixel=max(length(dxz),length(dyz));
     let flight=smoothstep(.025,.085,pixel)*(1.-smoothstep(.32,.72,pixel));
     let glints=powderGlints(p.xz*.125,v,pixel*.125);
     glow+=cover*flight*glints*(vec3f(.38,.46,.58)+sun*occ*max(0.,dot(n,l)));
     surfaceRoughness=mix(.24,.84,cover);
   }
 }
 }
 case 76:{
 base=vec3f(.045,.025,.018);
 glow=emissiveGallery(uv,id,day)+env*.048;
 }
 // @batch building
 case 1,17:{
 let q=uv/vec2f(2.75,3.4);
 let w=fract(q);
 let pane=hash(floor(q)+id);
 base=vec3f(.008,.152,.106)*(.63+.67*pane);
 glow=(reflectedLandscape(p,r,env)*.56+vec3f(.008,.11,.066)*day)*(.38+.27*pane)*(.38+.62*occ)+spec*sun;
 if(w.x<.05||w.y<.065){base=vec3f(.04,.082,.086);glow*=.27;}
 else if(pane>.76){glow+=gold*(.38-.28*day);}
 }
 // @end
 // @batch foliage building vehicle
 case 2:{
   let rim=pow(1.-clamp(dot(n,v),0.,1.),4.);
   let metal=mix(vec3f(.92,.54,.164),vec3f(1.),rim);
   let brushed=filteredNoise(wallUV,wallDx,wallDy,vec2f(3.,152.));
   base=metal*.28;
   glow=metal*(env*(.53+.27*brushed)+vec3f(.078,.044,.021)+sun*occ*(.42*spec+2.*pow(spec,5.)));
   surfaceRoughness=.25+.12*brushed;
 }
 // @end
 case 16:{
   // Faceted gold garland stars. Each triangle runs from the lit centre
   // to the outside edge, so the folds stay bright as the view changes.
   let radial=uv.x+uv.y;
   let edge=min(1.-radial,min(uv.x,uv.y));
   let piping=1.-smoothstep(.003,.048,edge);
   let metal=vec3f(1.,.59,.14);
   let gleam=pow(max(0.,dot(r,normalize(vec3f(-.65,.42,.62)))),12.);
   let reflected=reflectedLandscape(p,r,env)+sun*occ*(spec+5.*pow(spec,4.));
   let core=exp(-radial*radial*15.);
   base=metal*.24;
   glow=metal*(reflected+.19+1.65*max(0.,r.y))+
        vec3f(1.,.60,.15)*(2.8*piping+4.*core)+vec3f(1.,.88,.55)*gleam*6.;
   surfaceRoughness=.15;
 }
 // @batch foliage building vehicle
 case 3,21:{
 glow=vec3f(1.,.49,.12)*select(1.6,8.,m==21);
 // Ice-occluded street globes share their state with the point pass and local grid.
 if(id==1.96875){
   let grain=filteredNoise(wallUV,wallDx,wallDy,vec2f(164.,118.));
   let sheet=filteredNoise(wallUV,wallDx,wallDy,vec2f(14.,9.));
   let facet=abs(fract(vec2f(dot(wallUV,vec2f(6.,3.6)),dot(wallUV,vec2f(-7.,4.2)))+.24*sheet)-.5);
   let vein=exp(-80.*min(facet.x,facet.y))*(1.-smoothstep(12.,30.,d));
   let edge=pow(1.-clamp(dot(n,v),0.,1.),2.);
   let frost=smoothstep(.36,.8,sheet*.73+grain*.27);
   base=mix(vec3f(.24,.48,.65),vec3f(.81,.94,1.),frost);
   glow=vec3f(.23,.5,.73)*(.11+.23*frost+.6*vein+.38*edge)+env*(.28+.32*edge);
 }
 // The tram reverses along its track without rotating the cabin.
 if(m==21&&id== -1.){
   let running=smoothstep(-.032,.032,sign(i.cloth.z)*cos(.031*f.eye.w));
   glow=mix(vec3f(2.7,.027,.008),glow,running);
 }
 }
 // @end
 // @batch vehicle
 case 4:{base=vec3f(.015,.14,.39);}
 // @end
 case 26:{
 let foam=noise(vec2f((p.x+p.z)*.96,p.y*.17+f.eye.w*2.));
 base=vec3f(.036,.49,.54);
 glow=vec3f(.64,.9,1.)*(.26+.83*foam)+env*.37;
 }
 // @batch building
 // A chalet chimney lip uses 35 on opaque geometry. Keep its default finish.
 case 35:{}
 // @end
 // @batch building vehicle
 case 5,12:{base=vec3f(.036,.063,.083);}
 case 6:{
 let coord=select(wallUV,i.cloth.xz,abs(n.y)>.7);
 let tx=select(wallDx,localDx,abs(n.y)>.7);
 let ty=select(wallDy,localDy,abs(n.y)>.7);
 let freq=vec2f(1.83,.53);
 let timber=textureSampleGrad(needles,wrapS,coord*freq,8,tx*freq,ty*freq).r;
 let fiber=textureSampleGrad(needles,wrapS,coord*freq,9,tx*freq,ty*freq).rg*2.-1.;
 let grain=filteredNoise(coord+vec2f(.011*noise(coord*3.),0.),tx,ty,vec2f(167.,2.2));
 let t=cross(worldY,n)*tx.x+cross(n,worldX)*ty.x;
 let b=cross(worldY,n)*tx.y+cross(n,worldX)*ty.y;
 let grooves=(t*(fiber.x+.22*(grain-.5))-b*fiber.y)*inverseSqrt(max(1.e-20,max(dot(t,t),dot(b,b))));
 n=normalize(n+.73*grooves);
 base=vec3f(.225,.08,.031)*(.57+.72*grain)*pow(max(.08,timber*2.32),2.22);
 surfaceRoughness=.32+.34*grain;
 glow=.044*env*pow(1.-clamp(dot(n,v),0.,1.),3.);
 }
 // @end
 // @batch building
 case 7:{
 base=mix(vec3f(.42,.067,.039),vec3f(.89,.61,.31),id);
 if(id<.26){base=vec3f(.027,.179,.128);}
 let board=fract(uv.y*5.);
 let grain=filteredNoise(uv+vec2f(0.,.04054*noise(uv)),du,dv,vec2f(.65,74.));
 base*=(.51+.29*grain+.2*filteredNoise(uv,du,dv,vec2f(1.,5.)))*(.53+.47*mix(.95,smoothstep(.01,.09,board),resolved(du,dv,vec2f(0.,18.))));
 let pitch=vec2f(2.6,3.35);
 let q=uv/pitch;
 let st=fract(q)-.5;
 let w=abs(st);
 let footprint=max(length(du),length(dv));
 let aa=clamp(.63*(abs(du)+abs(dv))/pitch,vec2f(.001),vec2f(.21));
 let reveal=1.-smoothstep(vec2f(.325,.379)-aa,vec2f(.325,.379)+aa,w);
 let trim=reveal.x*reveal.y;
 base*=1.-.74*smoothstep(.46-aa.y,.46+aa.y,w.y);
 base=mix(base,vec3f(.126,.045,.018),trim);
 if(trim>0.){
 let frame=1.-smoothstep(vec2f(.26,.293)-aa,vec2f(.26,.293)+aa,w);
 let bars=smoothstep(vec2f(.016,.021)-aa,vec2f(.016,.021)+aa,w);
 let pane=frame.x*frame.y*bars.x*bars.y;
 let front=abs(face.z)>abs(face.x);
 let eye=i.normal;
 let dir=select(vec2f(-eye.z*sign(i.cloth.x),eye.y)/max(.1,abs(eye.x)),vec2f(eye.x*sign(i.cloth.z),eye.y)/max(.1,abs(eye.z)),front);
 let wall=select(sign(i.cloth.x),sign(i.cloth.z)*2.,front);
 let key=floor(q)+vec2f(id*57.,wall*11.);
 let room=chaletRoom(st*pitch,dir,key,footprint,day);
 let glass=.105+.79*pow(1.-clamp(dot(n,v),0.,1.),4.);
 let mirror=reflectedLandscape(p,r,env)*vec3f(.67,.828,.93)*(.41+.59*occ);
 base=mix(base,vec3f(.014,.021,.026),pane);
 glow=pane*(mix(room,mirror,glass)+sun*spec*occ*.4);
 }
 }
 case 8,690:{
   // Dedicated snow geometry already has thickness. Shingle colour and
   // district heat belong to the substrate, never to the rolled edge.
   let top=smoothstep(-.65,.72,n.y);
   base=snowWhite*mix(vec3f(.61,.7,.82),vec3f(1.),top);
   surfaceRoughness=.86;
   powderCover=1.;
 }
 case 18:{
 base=mix(vec3f(.046,.14,.015),vec3f(.37,.61,.053),id);
 if(id>.84){base=vec3f(.99,.49,.59);}
 base*=.51+.87*noise(p.xz*2.+p.y);
 }
 // @end
 // @batch building vehicle
 case 9,19:{base=vec3f(.018,.112,.074);}
 // @end
 // @batch building
 case 10:{
   let st=select(wallUV,i.cloth.xz,abs(n.y)>.65);
   let dx=select(wallDx,localDx,abs(n.y)>.65);
   let dy=select(wallDy,localDy,abs(n.y)>.65);
   let clay=textureSampleGrad(needles,wrapS,st*.64,14,dx*.64,dy*.64).rgb;
   let relief=textureSampleGrad(needles,wrapS,st*.64,15,dx*.64,dy*.64).xy*2.-1.;
   let t=cross(worldY,n)*dx.x+cross(n,worldX)*dy.x;
   let b=cross(worldY,n)*dx.y+cross(n,worldX)*dy.y;
   n=normalize(n+(t*relief.x-b*relief.y)*inverseSqrt(max(1.e-20,max(dot(t,t),dot(b,b)))));
   base=pow(clay,vec3f(2.05));
   surfaceRoughness=.86;
 }
 // @end
 // @batch building vehicle
 case 13,20:{base=vec3f(.72,.027,.018);glow=.078*base+sun*spec*.51;}
 // @end
 // @batch building
 case 105:{
 let front=abs(face.z)>abs(face.x);
 let eye=i.normal;
 let dir=select(vec2f(-eye.z*sign(i.cloth.x),eye.y)/max(.1,abs(eye.x)),vec2f(eye.x*sign(i.cloth.z),eye.y)/max(.1,abs(eye.z)),front);
 let wall=select(sign(i.cloth.x)*2.+sign(i.cloth.z)*.4,sign(i.cloth.z),front);
 let room=chaletRoom(uv-vec2f(.695,.92),dir,vec2f(37.*id,27.*wall),max(length(du),length(dv)),day);
 let fresnel=.087+.86*pow(1.-clamp(dot(n,v),0.,1.),4.);
 base=vec3f(.018,.019,.022);
 glow=mix(room,reflectedLandscape(p,r,env),fresnel)+sun*spec*occ*.43;
 }
 case 106:{
 let panel=i.cloth.x*4.8;
 let board=floor(panel);
 let joint=min(fract(panel),1.-fract(panel));
 let seam=1.-smoothstep(.012,.068,joint);
 let boardFade=resolved(clothX.xy,clothY.xy,vec2f(7.,0.));
 let stain=filteredNoise(i.cloth.xy,clothX.xy,clothY.xy,vec2f(61.,1.4));
 let pine=mix(vec3f(.156,.039,.016),vec3f(.563,.301,.112),id);
 let tinted=select(pine,vec3f(.031,.121,.096),id<.26);
 base=tinted*(.69+.52*stain)*(1.+boardFade*(.19*(hash(vec2f(board,id))-.5)-.49*seam));
 }
 case 11:{
 let tint=vec3f(1.,.48,.167);
 let linen=.58+.28*noise(uv*vec2f(4.,1.5))+.13*sin(uv.x*44.);
 let glass=.092+.71*pow(1.-max(0.,dot(v,n)),4.);
 base=vec3f(.028,.026,.018);
 glow=mix(tint*linen*(.39+.72*(1.-day)),reflectedLandscape(p,r,env),glass);
 }
 case 23:{base=mix(vec3f(.046,.17,.038),vec3f(.24,.44,.06),fb(p.xz*.19));}
 case 102:{
 // Distance in bay coordinates, filtered at the projected pixel width.
 let aa=max(.0001,.58*(length(du)+length(dv)));
 let st=fract(uv);
 let x=abs(st.x-.5);
 let arch=max(x-.30,max(.145-st.y,length(vec2f(x+.105,max(0.,st.y-.562)))-.405));
 let glass=1.-smoothstep(-aa,aa,arch);
 let trim=1.-smoothstep(.024-aa,.024+aa,abs(arch-.038));
 let bars=min(x,min(abs(x-.149),abs(st.y-.56)));
 let fret=min(bars,abs(length(vec2f(x,st.y-.703))-.103));
 let lead=1.-smoothstep(.009-aa,.009+aa,fret);
 let mortar=abs(fract(uv.y*10.)-.5);
 let stone=vec3f(.58,.52,.405)*(.62+.34*noise(wallUV*2.))*(.72+.28*smoothstep(.01,.065,mortar)* (1.-smoothstep(.01,.08,aa))+.25*smoothstep(.01,.08,aa));
 let metal=vec3f(.33,.15,.034);
 let key=floor(uv)+vec2f(13.+id*31.,7.);
 let seed=hash(key);
 let lamp=hash(key+76.);
 let pane=vec3f(.012,.049,.086);
 let barsVisible=1.-smoothstep(.019,.128,aa);
 let frame=mix(.105,lead,barsVisible);
 base=mix(mix(stone,metal,trim),mix(pane,metal,frame),glass);
 if(glass>0.){
 let facing=clamp(dot(v,n),0.,1.);
 let transmission=mix(vec3f(.48,.693,.91),vec3f(.955,.815,.594),seed);
 let warm=mix(vec3f(1.,.432,.145),vec3f(1.,.72,.391),lamp);
 let lit=smoothstep(.155,.405,seed)*(.58+.79*lamp)*(1.-.86*day);
 var interior=warm*.51*lit;
 if(aa<.081){
   // Recessed galleries. The panel axes rotate with the tower facet.
   let tangent=vec3f(n.z,0.,-n.x);
   let dir=-vec2f(dot(tangent,v),v.y)/max(.09,facing);
   let local=st-vec2f(.5,.534);
   let distances=(vec2f(.49,.48)-sign(dir)*local)/max(vec2f(.0001),abs(dir));
   let travel=min(.83,min(distances.x,distances.y));
   let hit=local+dir*travel;
   let along=select(travel-.415,hit.x,travel>=.83);
   let chamber=vec2f(along,hit.y);
   let alcove=roomMask(chamber-vec2f(0.,.073),vec2f(.26,.338),aa);
   let marble=vec3f(.64,.49,.36)*(.63+.34*hit.y);
   let recess=mix(marble,vec3f(.112,.12,.171),alcove);
   let ceiling=smoothstep(.422,.479,hit.y);
   let floorLight=smoothstep(-.48,-.317,hit.y);
   let fixture=vec2f((lamp-.5)*.32,.169+seed*.096);
   let bulb=local+dir*.28-fixture;
   let brass=roomMask(bulb-vec2f(0.,.151),vec2f(.006,.16),aa);
   let shade=roomMask(bulb,vec2f(.066-.41*bulb.y,.048),aa);
   let lampGlow=.27/(1.+115.*dot(bulb,bulb));
   let pendant=(2.54*shade+lampGlow)*step(.28,travel);
   let hall=(recess*(1.-.91*brass)+ceiling*.4)*floorLight;
   let jewel=1.-smoothstep(.083-aa,.083+aa,length(vec2f(x,st.y-.703)));
   let color=mix(transmission,vec3f(.13,.68,.89),jewel);
   let room=warm*lit*(hall+pendant)*color+hall*vec3f(.087,.13,.195)*day;
   interior=mix(room,interior,smoothstep(.018,.081,aa));
 }
 let mirror=reflectedLandscape(p,r,env)*vec3f(.39,.61,.78);
 let edge=.14+.71*pow(1.-facing,4.);
 glow=mix(interior,mirror,edge)*glass*(1.-frame);
 }
 glow+=sun*spec*occ*(.17+.58*glass);
 }
 case 103,104:{
 let weathering=noise(wallUV*.52)+.25*noise(wallUV*4.);
 let oxide=vec3f(.055,.248,.213);
 let copper=vec3f(.41,.105,.049);
 let tint=mix(copper,oxide,smoothstep(.23,.94,weathering+select(.23,-.34,m==104)));
 let seams=abs(fract(i.cloth.y*1.37)-.5);
 let fade=1.-smoothstep(.05,.46,max(abs(wallDx.y),abs(wallDy.y)));
 base=tint*(.86+.21*weathering-.33*fade*(1.-smoothstep(.009,.051,seams)));
 glow=(env*.17+sun*spec*.61)*occ;
 }
 case 24:{
 let u=uv-.5;
 let radius=length(u);

 let aa=max(.0001,.55*(length(du)+length(dv)));
 let angle=atan2(u.x,u.y+.000001);
 let sector=abs(fract(angle*1.909859+.5)-.5)*.523599*radius;
 let ticks=(1.-smoothstep(.012-aa,.012+aa,sector))*smoothstep(.354-aa,.354+aa,radius);
 let hour=f.lake.w*.523598776;
 let minute=fract(f.lake.w)*6.2831853;
 let h=vec2f(sin(hour),cos(hour));
 let t=vec2f(sin(minute),cos(minute));
 let needle=min(length(u-h*clamp(dot(u,h),-.046,.24))-.021,length(u-t*clamp(dot(u,t),-.081,.342))-.012);
 let ink=max(ticks,1.-smoothstep(-aa,aa,min(needle,radius-.043)));
 let dial=(1.-smoothstep(.449-aa,.449+aa,radius))*(1.-ink);
 base=mix(vec3f(.011,.029,.058),vec3f(.96,.82,.52),dial);
 glow=vec3f(1.,.632,.259)*dial*(1.8-.95*day)+env*.075+sun*spec*.16*occ;
 }
 case 82,83,84,85,86,87:{
 let foyer=m==84;
 let mill=m==85||m==82;
 let pale=m==83||m==86;
 let curtain=m==87;
 let plane=wallUV;
 let scale=select(vec2f(2.61,6.1),vec2f(.72,1.79),pale);
 let row=plane*scale;
 let block=row+vec2f(.5*(floor(row.y)%2.),0.);
 let edge=abs(fract(block)-.5);
 let falloff=1.-smoothstep(.13,.68,max(length(wallDx),length(wallDy))*scale.y);
 let joint=smoothstep(.408,.5,max(edge.x,edge.y))*falloff;
 let seed=hash(floor(block));
 let quartz=textureSampleGrad(stone,wrapS,plane*.47,0,wallDx*.47,wallDy*.47).rgb;
 let clay=mix(vec3f(.169,.044,.019),vec3f(.347,.14,.056),id);
 let cutStone=mix(vec3f(.197,.164,.152),vec3f(.522,.42,.276),id);
 let masonry=select(select(vec3f(.043,.066,.071),clay,mill),cutStone,pale);
 base=mix(masonry*(.65+.61*quartz)*(.99+.42*(seed-.5)*falloff),vec3f(.118,.109,.096),joint);
 if(m>=84){
 let bay=select(uv,uv/vec2f(select(28.6/7.,22.6/5.,abs(face.x)>abs(face.z)),4.47),foyer);
 let st=fract(bay)-.5;
 let w=abs(st);
 let aa=min(vec2f(.44),.6*select(abs(du)+abs(dv),(abs(du)+abs(dv))*.24,foyer)+.002);
 let opening=select(select(vec2f(.352,.359),vec2f(.451,.373),curtain||mill),vec2f(.479,.478),foyer);
 let feather=1.-smoothstep(opening-aa,opening+aa,w);
 let reveal=feather.x*feather.y;
 let frames=1.-smoothstep(opening-.026-aa,opening-.026+aa,w);
 let mullion=smoothstep(.013-aa.x,.013+aa.x,w.x);
 let transom=smoothstep(.012-aa.y,.012+aa.y,abs(st.y-.17));
 let paneMask=frames.x*frames.y*mullion*transom;
 let room=hash(floor(bay)+id*67.);
 let eye=i.normal;
 let dir=select(vec2f(-eye.z*sign(i.cloth.x),eye.y)/max(.1,abs(eye.x)),vec2f(eye.x*sign(i.cloth.z),eye.y)/max(.1,abs(eye.z)),abs(face.z)>abs(face.x));
 // Box projection through the glass. Side and ceiling hits truncate
 // parallax at the edge of each independently lit room.
 let hit=(.5-sign(dir)*st)/max(abs(dir),vec2f(.001));
 let travel=min(.86,min(hit.x,hit.y));
 let back=st+dir*travel;
 let angle=clamp(dot(n,v),0.,1.);
 let fresnel=.083+.79*pow(1.-angle,4.);
 let ceiling=step(.491,back.y);
 let shade=smoothstep(.13,.35,back.y)*(.43+.46*room);
 let lamp=vec2f(.4*fract(room*35.)-.2,.258);
 let pool=1./(1.+28.*dot(back-lamp,back-lamp));
 let blind=smoothstep(.24,.39,w.x+.018*sin(st.y*12.+room))*(.52+.23*sin(st.x*97.));
 let occupied=select(step(.38,room),1.,foyer);
 let warm=mix(vec3f(.99,.423,.131),vec3f(.986,.736,.47),room);
 let illumination=occupied*select(.23+.71*room,.81,foyer)*(.24+.76*(1.-day));
 let interior=warm*illumination*(.17+.38*shade+pool*1.75+.23*ceiling+.28*blind)*smoothstep(-.55,-.28,back.y);
 let mirror=reflectedLandscape(p,r,env)*vec3f(.64,.835,.95)*(.29+.71*occ);
 var radiance=interior;
 if(foyer&&d<164.){
   // A second plane behind the shop glass carries shelves, gift boxes
   // and pendants. Clip against the side walls in each bay.
   let planeUV=st+dir*.31;
   let display=hash(floor(bay)+id*13.);
   let shelf=planeUV*vec2f(5.+floor(6.*display),4.+floor(4.*display));
   let item=hash(floor(shelf)+room);
   let unit=fract(shelf);
   let packageMask=step(unit.y,.31+.56*item)*step(.079,unit.x)*step(unit.x,.92);
   let ornament=1.-smoothstep(.278,.32,length(unit-vec2f(.5,.35)));
   let goods=select(packageMask,ornament,display<.33);
   let stock=mix(vec3f(.025,.173,.089),vec3f(.62,.058,.021),item);
   let ribbon=1.-smoothstep(.045,.084,min(abs(unit.x-.5),abs(unit.y-.22)));
   let gifts=mix(stock,vec3f(.94,.51,.092),ribbon)*(.45+1.34*item);
   let rack=mix(gifts*goods,vec3f(.12,.055,.012),step(.89,unit.y));
   let shelfMask=step(.31,travel)*step(planeUV.y,.19)*step(-.42,planeUV.y)*step(abs(planeUV.x),.39);
   let lit=vec3f(1.,.78,.52)*(.23+.88*(1.-day)+pool*1.65);
   let pendant=1.-smoothstep(.024,.044,length((planeUV-vec2f(.0,.29))*vec2f(.61,1.)));
   radiance=mix(interior,mix(interior*1.62,rack*lit+interior*.28,shelfMask)+warm*pendant*3.4,1.-smoothstep(99.,164.,d));
 }
 let glass=mix(radiance,mirror,clamp(fresnel+select(.11,.29,curtain),0.,1.))+.66*sun*occ*spec;
 base=mix(base,vec3f(.028,.025,.024),reveal);
 glow=glass*paneMask;
 }
 }
 // @end
 case 101:{return vec4f(gardenGlass(p,i.cloth,n,v),select(min(d,65000.),1.,i.info.z>.5));}
 // @batch foliage interior
 case 98,99,100:{
 let facing=clamp(dot(n,v),0.,1.);
 let sheen=.068+.87*pow(1.-facing,4.);
 let glint=pow(max(0.,dot(r,l)),104.);
 if(m==99){
   base=vec3f(.348,.159,.028);
   glow=vec3f(1.,.525,.158)*(.4+pow(facing,3.)*4.6)+env*sheen;
 }else if(m==98){
   base=vec3f(.36,.005,.008);
   glow=env*sheen+sun*occ*glint*2.+base*.18;
 }else{
   base=vec3f(.71,.185,.009)*(.64+.38*filteredNoise(p.xz,dxz,dyz,vec2f(103.)));
   glow=env*sheen*.29+base*.06;
 }
 }
 // @end
 // @batch building
 case 92:{
 // Circular terrazzo laid in radial courses, with inlaid brass path edges.
 let radius=length(i.cloth.xz);
 let angle=atan2(i.cloth.x,i.cloth.z);
 let cell=vec2f(radius,angle*round(max(2.,floor(radius))*tau*.7)/tau);
 let gaps=abs(fract(cell)-.5);
 let detail=resolved(localDx,localDy,vec2f(1.));
 let mortar=mix(.044,smoothstep(.478,.5,max(gaps.x,gaps.y)),detail);
 let band=min(abs(radius-11.),abs(radius-35.));
 let inlay=1.-smoothstep(.038,.07,min(band,abs(min(abs(i.cloth.x),abs(i.cloth.z))-3.)));
 let stoneUV=textureSampleGrad(stone,wrapS,p.xz*.45,0,dxz*.45,dyz*.45).rgb;
 let slate=mix(vec3f(.054,.071,.074),vec3f(.27,.232,.19),mix(.5,smoothstep(.17,.82,hash(floor(cell))),detail));
 base=mix(slate*(.56+stoneUV)*(1.-.64*mortar),vec3f(.56,.32,.08),inlay);
 glow=env*(.039+.11*inlay)+occ*sun*.26*spec;
 }
 // @end
 // @batch foliage
 case 116,117,118,119,120:{
   let upper=smoothstep(.02,.47,i.cloth.y);
   let leaf=mix(vec3f(.049,.12,.025),vec3f(.38,.348,.102),smoothstep(.42,.97,id));
   let straw=mix(leaf,vec3f(.641,.461,.183),.76);
   let petals=mix(vec3f(.28,.134,.61),vec3f(.86,.81,.661),smoothstep(.39,.61,id));
   let stalk=select(leaf,straw,m==117);
   let plant=select(stalk,vec3f(.078,.186,.053),m==118);
   let head=select(petals,vec3f(.83,.397,.046),m==120);
   let rib=(1.-smoothstep(.03,.135,abs(uv.x-.5)))*resolved(du,dv,vec2f(3.));
   let tissue=select(plant*(.91+.21*rib),head,m>=119);
   let petal=select(1.,.63+.42*uv.y+.14*rib,m==119);
   let pigment=tissue*petal*(.37+.68*upper);
   let through=pow(max(0.,dot(-v,l)),3.);
   let scatter=.42+.4*abs(dot(n,l))+.39*through;
   let radiance=pigment*(cold*.78+sun*occ*scatter)+localLight(p,n,pigment,.84);
   return vec4f(radiance,select(min(d,65000.),1.,i.info.z>.5));
 }
 case 90:{
 let tip=smoothstep(-.02,.17,i.cloth.y);
 let leaf=mix(vec3f(.028,.075,.019),vec3f(.245,.318,.058),id)*(.42+.83*tip);
 let translucent=.43+.53*abs(dot(n,l))+.18*max(0.,dot(-v,l));
 let irradiance=(cold*.87+sun*occ*translucent)*(.64+.36*occ);
 return vec4f(leaf*irradiance+localLight(p,n,leaf,.89),select(min(d,65000.),1.,i.info.z>.5));
 }
 // @end
 case 81:{
 let grain=textureSampleGrad(stone,wrapS,p.xz*.29,2,dxz*.29,dyz*.29).r;
 base=snowWhite*(.76+.32*grain+.08*noise(p.xz*6.))*(.83+.17*n.y);
 powderCover=1.;
 }
 case 67:{
 let path=vec2f(uv.x,p.z);
 let aa=max(.0004,.53*max(length(dxz),length(dyz)));
 let tile=stoneCourse(path,vec2f(2.,3.),aa);
 let granite=textureSampleGrad(stone,wrapS,p.xz*.72,0,dxz*.72,dyz*.72).rgb;
 let powder=textureSampleGrad(stone,wrapS,p.xz*.47,2,dxz*.47,dyz*.47).r;
 let wind=textureSampleGrad(stone,wrapS,p.xz*.47,3,dxz*.47,dyz*.47).rg*2.-1.;
 let grit=filteredNoise(p.xz,dxz,dyz,vec2f(47.));
 let grains=(powder-.5)*.24+(grit-.5)*.19+wind.y*.08;
 let wear=1.-smoothstep(.16,2.18,abs(uv.x-1.86+.26*sin(p.z*.63)));
 let load=snowLoad(p,climate(p.xz).b);
 let cover=smoothstep(.46,.87,load*(.94+grains*.37+fb(p.xz*.83)*.22)-wear*.61+.03*tile.mortar);
 let moisture=smoothstep(.17,.76,.52*wear+noise(p.xz*.79)*.56+.16*(tile.wear-.5))*(1.-cover);
 let mineral=mix(vec3f(.139,.159,.187),vec3f(.248,.208,.17),smoothstep(.74,1.21,tile.tone));
 let paving=mineral*tile.tone*(.39+granite)*(.76+.39*grit)*(1.-tile.mortar*.67);
 let ice=snowWhite*(.95+.18*grains);
 let across=select(-1.,1.,i.cloth.x>8.*sin(p.z/60.));
 let slope=vec2f(across*tile.tilt.x,tile.tilt.y)+(wind*.16+aggregate.xy*.32)*(1.-.67*moisture);
 n=normalize(n+vec3f(slope.x,0.,slope.y)*(1.-cover)+vec3f(wind.x,0.,wind.y)*cover*.25);
 base=mix(paving*(1.-.26*moisture),ice,cover);
 powderCover=cover;
 surfaceRoughness=mix(.67,.29,moisture)+.09*cover;
 let reflected=reflect(-v,n);
 let fresnel=pow(1.-clamp(dot(v,n),0.,1.),4.);
 var environment=sky(reflected);
 if(!fastSurface&&overTracks()&&i.info.z<.5&&moisture>.02){
   // The walk is ten centimetres above the rail bed. Project its wet
   // patches down to the shared plane before perturbing the reflection.
   let shift=mirrorRelative(i.relative);
   let projected=f.projection*vec4f(shift,1.);
   let uvw=projected.xy/max(.001,projected.w)*vec2f(.5,-.5)+.5;
   let coords=mix(i.clip.xy/f.size.xy,uvw,.52)+slope*vec2f(.038,.061);
   let spread=2.12+5.5*(1.-moisture)+min(4.,aa*95.);
   let wetStone=wetSurface(coords,spread);
   environment+=moisture*moisture*(wetStone.rgb-environment*wetStone.a);
 }
 glow=(environment*(.039+.067*moisture+(.23+.36*moisture)*fresnel)+sun*occ*pow(max(0.,dot(reflected,l)),83.)*moisture*.54)*(1.-cover)*(1.-tile.mortar*.78);
 }
 case 109:{
 // Burnished guide strips have fine longitudinal brushing and darker
 // expansion joints. The anisotropy follows the curve of the tramline.
 let tangent=normalize(vec3f(.133333*cos(p.z/60.),.088,1.));
 let grain=filteredNoise(vec2f(uv.x,p.z),vec2f(du.x,dxz.y),vec2f(dv.x,dyz.y),vec2f(347.,1.7));
 let joint=abs(fract(p.z/8.+.5)-.5)*8.;
 let aa=.56*(abs(dxz.y)+abs(dyz.y));
 let contact=smoothstep(.002-aa,.012+aa,joint);
 let slide=normalize(r-.63*tangent*dot(r,tangent));
 let shine=pow(max(0.,dot(slide,l)),77.);
 base=vec3f(.396,.226,.076)*(.53+.32*grain)*contact;
 glow=(env*.45+sun*occ*shine*.72+vec3f(.139,.111,.071))*vec3f(1.,.677,.276)*contact;
 surfaceRoughness=.235;
 }
 case 110:{
 let width=abs(uv.x-.1145);
 let z=abs(fract((p.z+1.)/10.)-.5)*10.;
 let aa=max(.0003,.58*(length(du)+length(dv)));
 let drain=1.-smoothstep(.341-aa,.36+aa,z);
 let lip=1.-smoothstep(.097-aa,.11+aa,width);
 let slat=abs(fract(p.z*20.)-.5);
 let bars=mix(.38,smoothstep(.29-aa*20.,.33+aa*20.,slat),1.-smoothstep(.005,.025,aa));
 let hole=lip*(1.-bars)*(1.-smoothstep(.295-aa,.321+aa,z));
 let grit=filteredNoise(p.xz,dxz,dyz,vec2f(62.));
 base=mix(vec3f(.086,.104,.124),vec3f(.079,.065,.049)*(1.-.94*hole),drain)*(.61+.62*grit);
 glow=(env*.124+sun*occ*spec*.28)*(1.-drain*hole);
 surfaceRoughness=.36;
 }
 case 108:{
 let seam=abs(fract(p.z+.5)-.5);
 let aa=max(.0004,.52*(abs(dxz.y)+abs(dyz.y)));
 let finish=1.-smoothstep(.01,.093,aa);
 let joint=(1.-smoothstep(.002-aa,.008+aa,seam))*finish;
 let mineral=textureSampleGrad(stone,wrapS,p.xz*1.4,0,dxz*1.4,dyz*1.4).rgb;
 let grain=filteredNoise(p.xz,dxz,dyz,vec2f(82.));
 base=vec3f(.37,.355,.32)*(.39+mineral)*(.73+.44*grain)*(1.-.69*joint);
 base*=1.+(hash(vec2f(floor(p.z),id))-.5)*.29*finish;
 glow=env*(.038+.13*spec)*(1.-joint);
 }
 case 112,113:{
   let detail=vec2f(p.x+.48*p.z,p.y-.31*p.z);
   let dx=vec2f(worldX.x+.48*worldX.z,worldX.y-.31*worldX.z);
   let dy=vec2f(worldY.x+.48*worldY.z,worldY.y-.31*worldY.z);
   let axis=n*n*n*n;
   let weights=axis/dot(axis,vec3f(1.));
   let grit=shoreStone(p*.46,worldX*.46,worldY*.46,weights,0);
   let bump=shoreStone(p*.46,worldX*.46,worldY*.46,weights,1);
   let mottling=filteredNoise(detail,dx,dy,vec2f(4.92));
   let seam=abs(fract(detail.y*(1.+id)+detail.x*(id-.5)+.76*noise(detail*1.36)+.16*mottling+id)-.5);
   let vein=(1.-smoothstep(.006,.043,seam))*resolved(dx,dy,vec2f(4.));
   let wet=1.-smoothstep(.02,.31,p.y-mirrorLevel()+.11*(grit.r-.5));
   let tone=mix(vec3f(.078,.096,.113),vec3f(.244,.219,.188),id);
   var crust=vec3f(.44);
   if(d<21.&&f.settings.x>8.){
     crust=mix(shoreStone(p*2.37,worldX*2.37,worldY*2.37,weights,0),crust,smoothstep(11.,21.,d));
   }
   let patina=smoothstep(.6,.92,noise(p.xz*1.7)+.51*crust.g-.25*grit.r)*smoothstep(.1,.69,n.y);
   let stoneTint=mix(tone,vec3f(.154,.169,.065),patina*.58)+vein*.062*smoothstep(.31,.78,mottling);
   let cover=snowLoad(p,climate(p.xz).b)*smoothstep(.28,.86,n.y+.21*(grit.r-.5));
   powderCover=cover;
   base=mix(stoneTint*(.11+1.68*grit)*(.65+.69*mottling)*(.27+1.62*crust)*(1.-wet*.54),snowWhite*.88,cover);
   base*=.48+.52*smoothstep(-.08,.51,i.cloth.y);
   n=normalize(n+.48*bump);
   let ray=reflect(-v,n);
   let fresnel=pow(1.-clamp(dot(n,v),0.,1.),5.);
   glow=(sky(ray)*(.032+.43*fresnel)+sun*occ*pow(max(0.,dot(ray,l)),87.)*.61)*wet;
   surfaceRoughness=mix(.69,.22,wet);
 }
 case 114,115:{
   let tip=smoothstep(.07,1.31,i.cloth.y);
   let straw=mix(vec3f(.079,.135,.035),vec3f(.49,.309,.088),id);
   base=select(straw,vec3f(.21,.096,.037),m==115)*(.27+.85*tip);
   glow=base*sun*occ*(.11+.52*max(0.,dot(-v,l)))*tip;
   surfaceRoughness=.7;
 }
 case 111:{
 // Granite slabs run along the span. Width coordinates are continuous
 // across both elevated walks and the twin sled lanes.
 let x=abs(uv.x);
 let pavement=x>4.8;
 let path=vec2f(uv.x,i.cloth.z);
 let aa=max(.0005,.53*max(length(dxz),length(dyz)));
 let frequency=select(vec2f(1.25,2.),vec2f(2.,3.),pavement);
 let tile=stoneCourse(path,frequency,aa);
 let granite=textureSampleGrad(stone,wrapS,p.xz*.63,0,dxz*.63,dyz*.63).rgb;
 let grit=filteredNoise(p.xz,dxz,dyz,vec2f(53.));
 let strip=abs(abs(x-2.64)-.84);
 let worn=1.-smoothstep(.04,.35,strip);
 let shoulder=smoothstep(6.7,8.6,x);
 let joint=1.-smoothstep(.02-aa,.046+aa,50.-abs(path.y));
 let polish=clamp(.24+.67*noise(p.xz*.61)+.28*worn-.45*tile.mortar,0.,1.);
 let tint=select(vec3f(.131,.164,.183),vec3f(.32,.278,.211),pavement);
 base=tint*tile.tone*(.52+granite)*(.64+.65*grit)*(1.-.69*tile.mortar)*(1.-.36*polish);
 base*=1.-.74*joint;
 let drift=smoothstep(.32,.93,noise(p.xz*.88)+.46*grit)*shoulder;
 base=mix(base,snowWhite*.83*(.81+.41*grit),drift);
 powderCover=drift;
 let normalMap=textureSampleGrad(stone,wrapS,p.xz*.72,1,dxz*.72,dyz*.72).rg*2.-1.;
 let tilt=(normalMap+aggregate.xy)*(.24-.14*polish)+tile.tilt;
 n=normalize(n+vec3f(tilt.x,0.,tilt.y));
 let reflected=reflect(-v,n);
 let fresnel=pow(1.-clamp(dot(v,n),0.,1.),4.);
 let range=reflectedLandscape(p,reflected,sky(reflected));
 glow=(range*(.037+.43*fresnel)+sun*occ*pow(max(0.,dot(reflected,l)),93.)*.53)*polish*(1.-drift)*(1.-joint);
 surfaceRoughness=mix(.65,.25,polish)+.12*drift;
 }
 case 25:{
 let aa=max(.0004,.53*max(length(dxz),length(dyz)));
 let tile=stoneCourse(p.xz,vec2f(1.33,2.5),aa);
 let grit=filteredNoise(p.xz,dxz,dyz,vec2f(35.));
 let granite=textureSampleGrad(stone,wrapS,p.xz*.72,0,dxz*.72,dyz*.72).rgb;
 let moisture=smoothstep(.08,.86,noise(p.xz*.49)+.23*tile.wear);
 let polished=moisture*(1.-tile.mortar);
 base=vec3f(.195,.2,.21)*tile.tone*(.47+granite)*(.82+.28*grit)*(1.-.63*tile.mortar);
 let scratch=vec2f(filteredNoise(p.xz,dxz,dyz,vec2f(8.))-.5,filteredNoise(p.xz,dxz,dyz,vec2f(5.))-.5);
 let slope=tile.tilt+scratch*(.084-.06*moisture)+aggregate.xy*(.32-.19*moisture);
 n=normalize(n+vec3f(slope.x,0.,slope.y));
 surfaceRoughness=mix(.54,.217,polished);
 let reflected=reflect(-v,n);
 glow=sky(reflected)*.062+sun*pow(max(0.,dot(reflected,l)),52.)*.31*occ;
 if(!fastSurface&&overTracks()&&i.info.z<.5){
 let offset=(slope*.41+scratch*.36)*vec2f(.015,.034);
 // Frosted stone spreads a reflection further than a polished wet patch.
 // Include unresolved ridges and the distortion across a pixel at grazing angles.
 let spread=.79+3.1*(1.-polished)+2.6*tile.mortar+min(3.,aa*95.);
 let reflection=wetSurface(i.clip.xy/f.size.xy+offset,spread);
 let amount=pow(1.-abs(v.y),3.);
 glow+=reflection.rgb*amount*(.08+.39*polished);
 base*=mix(1.,.76-.32*moisture,smoothstep(0.,7.,trackDistance()));
 }
 }
 // @material-switch
 default:{}
 }
 }
 // Snow settles preferentially on upward surfaces. Keep glass, lit
 // apertures, moving characters and steep vertical faces clear.
 // These materials start with zero powder. At and below the lower
 // smoothstep edge neither the climate samples nor the patch noise
 // can affect colour, glow or powder coverage.
 if(n.y>.12&&id<=2.&&(m==64||m==9||m==18||m==19||m==5||m==0||m==6||m==10||m==12||m==23||m==25||m==20||m==103||m==104||m==108||m==110)){
 let load=snowLoad(p,climate(p.xz).b);
 let grain=noise(p.xz*2.13+p.y*.17);
 let patchiness=(grain-.5)*.12+(noise(p.xz*.52)-.5)*.15;
 let snowTone=.97+.06*grain;
 let keep=smoothstep(.12,.73,n.y);
 let exposed=select(0.,.29,m==9||m==18);
 let cover=smoothstep(.06,.80,load+patchiness-exposed)*keep*select(1.,.19,m==25);
 base=mix(base,snowWhite*snowTone,cover);
 glow=mix(glow,.14*sun*spec,cover);
 powderCover=cover;
 }
 if(m==130){
   // Polished silver. Blend the distant mountain capture into a snow
   // hemisphere outside the capital probe's range.
   let horizon=smoothstep(-.08,.055,r.y);
   let snow=vec3f(.53,.68,.83)*(.055+.82*daylight())*(.22+.78*abs(r.y));
   let world=reflectedLandscape(p,r,mix(snow,env,horizon));
   let rim=pow(1.-abs(dot(n,v)),5.);
   let glint=pow(max(0.,dot(r,l)),950.)*sun;
   if(id>=1.){
     let q=i.cloth;
     let grit=fb(q.xz*7.);
     let scorch=smoothstep(.24,.67,.21*sin(q.z*3.)+.31*cos(q.x*2.)+.68*grit);
     let plates=smoothstep(.012,.028,abs(sin(atan2(q.x,q.z)*11.)));
     let metal=world*(.07+.62*plates*(1.-scorch));
     let oxide=light*mix(vec3f(.081,.038,.012),vec3f(.23,.247,.277),grit);
     return vec4f(metal+oxide*scorch+lightForEye(p,n,vec3f(.21),.38,v),min(d,65000.));
   }
   return vec4f(world*mix(vec3f(.87,.915,.95),vec3f(1.),rim)+glint*5.+lightForEye(p,n,vec3f(.37),.09,v),min(d,65000.));
 }
 if(m==131||m==132){
   return vec4f(select(vec3f(6.,16.,32.),vec3f(36.,10.,4.),m==132),min(d,65000.));
 }
 if(hardscape){
   base*=mix(aggregate.z,1.,.62*powderCover);
   if(m!=67&&m!=25&&m!=111){
     n=normalize(n+vec3f(aggregate.x,0.,aggregate.y)*.25);
   }
 }
 let failure=thermalFault(p);
 if(i.info.z==0.&&i.info.y<2.){
  glow*=1.-failure.x*.99;
  if(m==3||m==11||m==21||m==17){base*=1.-failure.x*.85;}
  let pile=max(0.,failure.y)*smoothstep(.12,.8,n.y);
  base=mix(base,snowWhite,pile);
  powderCover=max(powderCover,pile);
 }
 let grainPixel=max(length(worldX),length(worldY));
 var snowUV=p.xz;
 // The gable rises steeply across X. Use the full sloping length so
 // the crystals stay round on either pitch, regardless of house rotation.
 if(m==690){snowUV=i.cloth.xz*vec2f(1.33,1.13)+i.receiver.xz;}
 if(m==8){snowUV+=p.y*vec2f(.12,-.11);}
 if(m==125||m==139||m==154){
   // Keep moving grains in model coordinates, including tumbling fragments.
   let axis=abs(face);
   snowUV=select(select(i.cloth.xy,i.cloth.xz,axis.y>axis.z),i.cloth.yz,axis.x>max(axis.y,axis.z));
   if(m==139){glow+=crystal(snowUV,v,grainPixel,true,0.)*crystalLight(n,sun*occ);}
 }
 var stain=Residue();
 if(i.receiver.w==2.){stain=iceCoat(i.cloth,n,v);}
 else if(i.receiver.w!=0.){stain=vehicleCoat(i.cloth,i.receiver.w);}
 else{stain=residue(p,n,i.receiver.xyz,v,grainPixel);}
 let mark=stain.pigment;
 base=mix(base,mark.rgb,mark.a-.64*powderCover*stain.powder);
 glow=glow*(1.-mark.a)+stain.glint*crystalLight(n,sun*occ);
 if(i.receiver.w==2.){glow+=(.045+.19*day)*(base*.52+stain.glint*1.8);}
 surfaceRoughness=mix(surfaceRoughness,select(.88,.18,i.receiver.w==2.),mark.a);
 if(stain.powder>0.&&powderCover<.1){snowUV=stain.uv;}
 powderCover=powderCover*(1.-mark.a)+stain.powder;
 let defaultRough=select(select(.72,.37,m==2||m==73||m==74||m==30||m==20||m==38||m==39),.24,m==25||m==11||m==67||m==27||m==76||m==78||m==79);
 let rough=select(defaultRough,surfaceRoughness,surfaceRoughness>0.);
 // Hemispherical sky, reflected ground and directional horizon fill.
 let skyWeight=.5+.5*n.y;
 let bounce=mix(vec3f(.012,.013,.022),vec3f(.083,.067,.053),day);
 let diffuseSky=mix(bounce,cold,skyWeight*skyWeight)*(.47+.53*occ);
 let horizonFill=sun*(.028+.12*max(0.,dot(n,l))*(1.-occ));
 let irradiance=diffuseSky+horizonFill+sun*occ*max(0.,dot(n,l));
 let indoors=m>=160&&m<=184;
 let indirect=select(irradiance,irradiance*.5+vec3f(.018,.021,.027)+sun*occ*.43*max(0.,dot(n,l)),indoors);
 // Soft sky fill on side-facing powder, especially along window frames.
 let fill=powderCover*(1.-abs(n.y))*cold*(.09+.17*occ);
 let character=i.info.x>=1800.&&i.info.x<=1803.;
 let receiver=vec4f(i.receiver.xyz,select(0.,1.,character));
 var shaded=glow+base*(indirect+fill)+receiverLight(p,n,base,rough,v,receiver);
 shaded=finishSnow(shaded,snowUV,n,v,grainPixel,sun*occ,powderCover);
 if(snowball){
   // Retain a cool underside even in rooms with strong ambient light.
   shaded*=mix(vec3f(.29,.48,.76),vec3f(.96,1.,1.04),smoothstep(-.9,.65,n.y));
   // At chase distance individual grains disappear. Two larger highlights
   // catch the light in turn, with the same four-point shape as the HUD.
   let right=normalize(cross(vec3f(0.,1.,0.),v)+vec3f(.00001,0.,0.));
   let disk=vec2f(dot(n,right),dot(n,cross(v,right)));
   let flicker=.5+.5*sin(f.eye.w*9.+dot(v,vec3f(7.,5.,3.)));
   let sparks=iceSpark(disk-vec2f(.48,.46))*(.22+flicker)
             +iceSpark((disk+vec2f(.42,.54))*1.3)*(1.14-flicker);
   shaded+=sparks*vec3f(2.4,3.6,5.)*(.55+day);
 }
 if(d<205.&&n.y>.5&&(m==67||m==25||m==108||m==110||m==111)){
   shaded*=1.-foundationShade(p,d)*vec3f(1.,.95,.87);
 }
 if(d<80.&&n.y>.5&&(hardscape||m==92)){
   shaded=trafficGround(p,shaded,base);
   if(d<30.){shaded*=footContact(p);}
 }
 if(d<30.&&n.y>.5&&(m==160||m==164||m==172)){
   shaded*=footContact(p);
   if(d<27.){shaded*=furnitureContact(p);}
 }
 if(i.info.z==2.){
   // Soft light entering through the pane keeps the reflected face and
   // coat legible against bright snow without boosting specular highlights.
   let fill=(.048+.095*day)*(.35+.65*max(0.,dot(n,v)));
   return vec4f(shaded+base*fill,1.);
 }
 return vec4f(shaded,select(min(d,65000.),i.info.z,i.info.z!=0.));
}
// Static opaque lots and furniture need only position and the instance
// transform. Use place() itself in depth-equal camera passes.
fn rigidPosition(i:Input)->vec3f{
 let p=i.point.xyz*vec3f(i.stretch.xy,select(i.stretch.z,i.stretch.x,i.stretch.z< -6500.));
 let a=i.origin.w;
 let u=mat2x2f(cos(a),-sin(a),sin(a),cos(a))*p.xz;
 return (i.origin.xyz-f.eye.xyz)+vec3f(u.x,p.y,u.y);
}
@vertex fn rigidSun(i:Input)->@builtin(position) vec4f{
 return vec4f(sunProjection(rigidPosition(i)+f.eye.xyz),1.);
}
@vertex fn rigidNear(i:Input)->@builtin(position) vec4f{
 return vec4f(nearProjection(rigidPosition(i)+f.eye.xyz),1.);
}
struct Caster {
 @builtin(position) clip:vec4f,
 @location(0) uv:vec2f,
 @location(1) @interpolate(flat) mat:u32,
 @location(2) @interpolate(flat) weight:f32,
}
@vertex fn castShadow(i:Input)->Caster{
 let o=place(i,false);
 return Caster(vec4f(sunProjection(o.relative+f.eye.xyz),1.),i.uv,u32(i.point.w),o.info.w);
}
@vertex fn castNear(i:Input)->Caster{
 let o=place(i,false);
 return Caster(vec4f(nearProjection(o.relative+f.eye.xyz),1.),i.uv,u32(i.point.w),o.info.w);
}
@fragment fn cutoutShadow(i:Caster){
 let dx=dpdx(i.uv);let dy=dpdy(i.uv);
 if(firHidden(i.clip.xy,i.weight)){discard;}
 if((i.mat>=60u&&i.mat<=63u)||(i.mat>=94u&&i.mat<=97u)||i.mat==121u||i.mat==124u){
 let layer=select(i32(i.mat)-select(60,94,i.mat>=94u),5,i.mat>=121u);
 if(firSample(i.uv,layer,dx,dy).a<needleCut(layer,dx,dy)){discard;}
 }
}

struct Transparent {
 @builtin(position) clip:vec4f,
 @location(0) relative:vec3f,
 @location(1) local:vec3f,
 @location(2) @interpolate(flat) eye:vec3f,
 @location(3) @interpolate(flat) kind:u32,
 @location(4) curve:vec3f,
 @location(5) panel:vec2f,
 @location(6) @interpolate(flat) receiver:vec4f,
}
@vertex fn canopy(i:Input)->Transparent{
 // One depth-tested ribbon along the projectile's recent displacement.
 if(i.point.w==1136.||i.point.w==1137.||i.point.w==1139.){
   let head=i.origin.xyz-f.eye.xyz;
   let tail=i.stretch.xyz;
   let radius=i.origin.w;
   let across=cross(tail,-normalize(head));
   let span=length(across);
   let offset=across/max(.00001,span)*i.point.x*radius*(1.12-.42*i.point.y);
   let pos=head+tail*i.point.y+offset;
   let fade=smoothstep(.25,2.,span/radius);
   return Transparent(f.projection*vec4f(pos,1.),pos,i.point.xyz,vec3f(0.),u32(i.point.w),vec3f(fade,i.stretch.w,0.),i.uv,vec4f(0.));
 }
 let a=i.origin.w;
 let p=f.eye.xyz-i.origin.xyz;
 let local=mat2x2f(cos(a),sin(a),-sin(a),cos(a))*p.xz;
 let v=place(i,false);
 var eye=vec3f(local.x,p.y,local.y);
 if(i.stretch.w< -32.){
   eye=vec3f(eye.x,turn(4.-i.stretch.y)*eye.yz);
   eye=vec3f(turn(-40.-i.stretch.w)*eye.xy,eye.z);
 }
 if(i.stretch.y<0.&&i.stretch.w>1.&&i.stretch.w<=2.){
   eye=vec3f(turn((1.5-i.stretch.w)*1.5)*(eye.xy-vec2f(0.,1.1))+vec2f(0.,1.1),eye.z);
 }
 if(i.stretch.y<0.){eye=vec3f(eye.x,turn(1.+i.stretch.y)*eye.yz);}
 var curve=vec3f(0.);
 if(i.point.w==1032.||i.point.w==1133.){curve=v.normal;}
 if(i.point.w==129.){curve.x=i.stretch.w;}
 if(i.point.w==171.){curve.z=v.info.w;}
 if(i.point.w==1134.||i.point.w==1135.||i.point.w==1138.){
   eye/=i.stretch.xyz;
   curve=vec3f(i.stretch.w,a,0.);
 }
 if(i.point.w==35.){
   let thrust=select(1.,i.stretch.z,i.stretch.y<0.&&i.stretch.z>=0.);
   eye.z=nozzle.z+(eye.z-nozzle.z)/max(.001,thrust);
   curve.x=thrust;
 }
 if(i.point.w==91.){
 eye/=i.stretch.xyz;
 let normal=vec3f(i.point.x,max(0.,i.point.y-14.)*1.4267,i.point.z)/i.stretch.xyz;
 curve=vec3f(turn(-a)*normal.xz,normal.y).xzy;
 }
 return Transparent(v.clip,v.relative,i.point.xyz,eye,u32(i.point.w),curve,i.uv,v.receiver);
}
// Integrate emissive density through the part of the jet inside the hull
// bounds. Only the entry surface contributes, including at grazing angles.
fn exhaust(i:Transparent)->vec4f{
 let axis=vec3f(sign(i.local.x),1.,1.)*nozzle;
 let center=axis-vec3f(0.,0.,plumeLength*.5);
 let eye=i.eye-center;
 let ray=normalize(i.local-i.eye);
 let inv=sign(ray)/max(abs(ray),vec3f(.000001));
 let a=(-vec3f(plumeRadius,plumeRadius,plumeLength*.5)-eye)*inv;
 let b=(vec3f(plumeRadius,plumeRadius,plumeLength*.5)-eye)*inv;
 let near=min(a,b);let far=max(a,b);
 let start=max(0.,max(near.x,max(near.y,near.z)));
 let end=min(far.x,min(far.y,far.z));
 if(length(i.local-i.eye)>(start+end)*.5){discard;}
 let thrust=i.curve.x;
 let boost=smoothstep(1.06,1.47,thrust);
 let steps=select(10,20,f.settings.x>=16.);
 let step=(end-start)/f32(steps);
 // Integrate in physical metres, even when the bounding box stretches.
 let ds=step*length(vec3f(ray.xy,ray.z*thrust));
 var sum=vec3f(0.);
 for(var j=0;j<steps;j++){
   let p=i.eye-axis+ray*(start+(f32(j)+.5)*step);
   let s=-p.z;
   let t=clamp(s/plumeLength,0.,1.);
   // The outer envelope opens at the lip, then narrows past the
   // expansion lobe. Turbulence breaks up the tail, never the throat.
   // Reject empty samples before evaluating turbulence. Noise is in
   // [0,1], so flicker expands width by at most .165*t. The drift
   // length is at most sqrt(2)*.058*t. Include both minimum radii
   // and the outer smoothstep edges of the mantle and hot core.
   let lobe=(1.-exp(-15.*t))*exp(-3.65*t)*1.83;
   let coreRadius=(.205+.057*lobe)*(1.-smoothstep(.02,.54,t));
   let baseWidth=.212*(1.-t)+(.21+.32*boost)*lobe;
   let mantleLimit=1.08*max(.015,baseWidth*(1.+.165*t));
   let coreLimit=1.12*max(.008,coreRadius);
   let limit=max(mantleLimit,coreLimit)+.083*t+.001;
   if(dot(p.xy,p.xy)>limit*limit){continue;}
   let flow=s*2.4-f.eye.w*5.;
   let flicker=noise(vec2f(flow,(p.x+p.y)*6.+axis.x))-.5;
   let drift=vec2f(sin(flow+axis.x),cos(flow*.74+axis.x))*t*.058;
   let width=baseWidth*(1.+.33*t*flicker);
   let r=length(p.xy-drift)/max(width,.015);
   let mantle=smoothstep(.28,.69,r)*(1.-smoothstep(.7,1.08,r));
   let skirt=vec3f(.078,.116,1.)*mantle*(.52+1.32*boost);
   let pulse=.5+.5*cos(s*6.-.26*sin(f.eye.w*8.));
   let inner=length(p.xy-drift*.45)/max(.008,coreRadius);
   let blue=vec3f(.014,.31,1.)*(1.-smoothstep(.57,1.12,inner))*4.;
   let ice=vec3f(.57,.94,1.)*(1.-smoothstep(.23,.71,inner))*(6.+pulse*8.);
   let feather=noise(vec2f(flow*1.35,p.x*17.-p.y*11.));
   let fade=1.-smoothstep(.22,1.,t);
   let tail=plasma*(1.-smoothstep(.22,.86,r))*(.7+feather*2.);
   sum+=((blue+ice)*(1.-smoothstep(.2,.51,t))+(skirt+tail)*fade*(1.+flicker*.72))*ds;
 }
 return vec4f(sum*(1.+.52*boost)*(1.-smoothstep(160.,460.,length(i.relative))),0.);
}
// Dielectric surface over the opaque passenger compartment. The scene's
// alpha holds view distance and survives this pass for atmospheric scatter.
// The opaque pass stores eye distance in alpha. Follow reflections until
// they leave the view, fading unreliable hits into the sky and light probes.
@group(1) @binding(3) var playerImage:texture_2d<f32>;
fn reflectedPlayer(relative:vec3f,normal:vec3f)->vec4f{
 let plane=windowView.plane;
 if(windowView.actor.w<=0.||abs(dot(plane.xyz,normal))<.985||
    abs(dot(plane.xyz,relative)+plane.w)>.018){return vec4f(0.);}
 let clip=paneProjection(relative);
 if(clip.w<=0.||any(abs(clip.xy)>=vec2f(clip.w))){return vec4f(0.);}
 let uv=clip.xy/clip.w*vec2f(.5,-.5)+.5;
 return textureSampleLevel(playerImage,clampS,uv,0.)*(1.-smoothstep(4.,7.,windowView.actor.w));
}
@group(1) @binding(0) var opaqueColor:texture_2d<f32>;
fn reflectedRoom(start:vec3f,dir:vec3f)->vec3f{
 var distance=.065;
 for(var j=0;j<23;j++){
   let ray=start+distance*dir;
   let clip=f.projection*vec4f(ray,1.);
   if(clip.w<=.08){break;}
   let uv=.5+clip.xy/clip.w*vec2f(.5,-.5);
   let edge=min(uv,1.-uv);
   let margin=min(edge.x,edge.y);
   if(margin<=0.){break;}
   let hit=textureLoad(opaqueColor,vec2i(uv*f.size.xy),0);
   let separation=length(ray)-hit.a;
   let step=.053+distance*.159;
   if(hit.a>.0&&separation>0.&&separation<step*1.5){
     let weight=smoothstep(0.,.1,margin)*(1.-smoothstep(.91,1.5,separation/step));
     return min(hit.rgb,vec3f(3.4))*weight*(1.-smoothstep(6.,11.,distance));
   }
   distance+=step;
 }
 return vec3f(0.);
}
// Interpolate adjacent noise slices so the fire rolls through the volume
// independently of the viewer. Integrate the luminous gas front to back.
fn fireNoise(p:vec3f)->f32{
 let stride=vec2f(37.,17.);
 let uv=p.xz+stride*floor(p.y);
 return mix(noise(uv),noise(uv+stride),smoothstep(0.,1.,fract(p.y)));
}
fn coalFlame(i:Transparent)->vec4f{
 let ray=normalize(i.local-i.eye);
 if(dot(ray,i.local)>0.&&length(i.eye)>1.){discard;}
 // Work relative to the entry surface. Subtracting two camera-distance
 // vectors loses precision on small, distant flashes.
 let mid=-dot(i.local,ray);
 let q=i.local+ray*mid;
 let r2=dot(q,q);
 let span=sqrt(max(0.,1.-r2));
 let start=max(-length(i.local-i.eye),mid-span);
 let ds=(mid+span-start)/10.;
 // A fixed instance seed travels with the blast. Hashing its moving
 // world centre reshuffled the entire density field on every frame.
 let continuous=i.curve.x>=1.;
 let heatLeft=clamp(i.curve.x-1.,0.,1.);
 let age=select(i.curve.x,.58-.36*heatLeft,continuous);
 let flash=select(exp(-10.*age),0.,continuous);
 let rise=select(age*.31,f.eye.w*1.47,continuous);
 let drift=vec3f(0.,rise,0.)+i.curve.y*2.7;
 var light=vec3f(0.);
 var opacity=0.;
 for(var j=0;j<10;j++){
   let p=i.local+ray*(start+(f32(j)+.5)*ds);
   let flow=p*3.1-drift;
   let curl=fireNoise(flow);
   let detail=fireNoise(flow*2.34+curl*1.8);
   let billow=.56*curl+.3*detail+.14*fireNoise(flow*5.65+detail);
   let heat=.77-length(p)+.9*(billow-.5)-.61*age;
   let density=smoothstep(-.06,.21,heat);
   let core=smoothstep(.23,.64,heat+.31*flash-.33*age);
   let color=mix(vec3f(1.2,.024,.001),vec3f(4.8,.76,.012),smoothstep(.03,.33,heat));
   let emission=mix(color,vec3f(11.,8.1,4.2),core);
   let weight=(1.-opacity)*(1.-exp(-density*ds*4.));
   light+=emission*weight;
   opacity+=weight;
 }
 let halo=exp(-4.5*r2)*(1.-smoothstep(.54,.88,r2));
 let fade=select(1.-smoothstep(.28,1.,age),heatLeft,continuous);
 return vec4f((light+vec3f(1.,.22,.027)*halo*(.54+flash*3.))*fade,opacity*fade);
}
// Many overlapping blast clouds can cover the same pixel. Keep the
// window, vehicle and residue code out of their fragment pipeline.
fn cloudColor(i:Transparent,screen:vec2f)->vec4f{
 // Project the viewing ray through each expanding ellipsoid. The
 // integrated thickness falls to zero before the mesh silhouette.
 let ray=normalize(i.local-i.eye);
 if(dot(ray,i.local)>0.&&length(i.eye)>1.){discard;}
 let q=i.local-ray*dot(i.local,ray);
 // Noise is bounded by one, so even the widest edge ends at .52 + .32.
 if(dot(q,q)>=.84){discard;}
 let uv=q.xz+vec2f(.43,.82)*q.y+i.receiver.xz*.29;
 let turbulence=.63*noise(uv*3.1)+.37*noise(uv*8.2+f.eye.w*.33);
 let alpha=i.curve.x*(.43+.57*turbulence)*(1.-smoothstep(.01,.52+.32*turbulence,dot(q,q)));
 if(alpha==0.){discard;}
 let snow=vec3f(.65,.8,1.)*(.18+.56*daylight())+beam()*(.24+.22*turbulence);
 let soot=vec3f(.026,.033,.047)*(.41+.89*daylight())*(.48+turbulence);
 let rgb=select(snow,soot,i.kind==1135u)*alpha;
 return vec4f(airLight(screen,normalize(i.relative),length(i.relative),rgb,alpha,hash(i.clip.xy)),alpha);
}
@fragment fn blastCloud(i:Transparent)->@location(0) vec4f{
 return cloudColor(i,i.clip.xy/f.size.xy);
}
// Powder density varies slowly compared to its projected size. Accumulate
// only this layer on a coarser grid, retaining opaque depth for occlusion.
@group(1) @binding(6) var blastDepth:texture_depth_2d;
@fragment fn softBlast(i:Transparent)->@location(0) vec4f{
 let uv=i.clip.xy/ceil(f.size.xy/2.);
 if(i.clip.z<=textureLoad(blastDepth,vec2i(uv*f.size.xy),0)){discard;}
 if(i.kind==1138u){
   let fire=coalFlame(i);
   let col=airLight(uv,normalize(i.relative),length(i.relative),fire.rgb,fire.a,hash(i.clip.xy));
   return vec4f(col,fire.a);
 }
 return cloudColor(i,uv);
}
@group(0) @binding(31) var blastLayer:texture_2d<f32>;
@fragment fn blendBlast(@builtin(position) pixel:vec4f)->@location(0) vec4f{
 return textureSampleLevel(blastLayer,clampS,pixel.xy/f.size.xy,0.);
}
// Keep all panes on the same lot in sync. Start before the nearest
// furniture begins to fade and keep the view from indoors clear.
fn windowMix(glassDistance:f32,lotDistance:f32,quality:f32)->f32{
 let exterior=smoothstep(9.,19.,lotDistance);
 let reach=select(49.,66.,quality>16.);
 return exterior*select(smoothstep(10.,26.,glassDistance),
   smoothstep(reach-23.,reach-6.,lotDistance),quality>=16.);
}
fn glazing(i:Transparent,raw:vec3f,grainWidth:vec2f)->vec4f{
 let v=normalize(-i.relative);
 if(i.kind==1138u){return coalFlame(i);}
 if(i.kind==1139u){
   let heat=i.curve.y;
   let amount=i.curve.x*heat*(1.-i.local.y)*(1.-smoothstep(0.,1.,abs(i.local.x)));
   return vec4f(vec3f(12.,.62+4.*heat*heat,.12)*amount,amount*.6);
 }
 if(i.kind==1136u||i.kind==1137u){
   let edge=1.-smoothstep(.06,1.,abs(i.local.x));
   let alpha=.64*edge*i.curve.x*pow(max(0.,1.-i.local.y),1.45);
   let snow=vec3f(.72,.87,1.)*(.25+.64*daylight())+.19*beam();
   let soot=vec3f(.024,.019,.021)*(.45+.7*daylight());
   return vec4f(select(snow,soot,i.kind==1137u)*alpha,alpha);
 }
 if(i.kind==169u){
   let h=i.panel.y;
   let t=f.eye.w;
   // Crossed fire cards need a common frequency in surface coordinates.
   // Using local depth as phase stretched side flames into vertical wires.
   let phase=hash(floor(i.receiver.xz))*9.;
   let q=vec2f(i.panel.x*5.+phase+.54*h*sin(t*3.3+phase-h*6.),h*3.4-t*2.07);
   let wind=noise(q*.74+vec2f(-t*.28,t*.09))-.5;
   let tongues=noise(q+vec2f(wind*1.68,wind))+.27*(noise(q*2.75)-.5);
   let edge=i.panel.x-.5;
   let heat=(.21+.62*tongues-h-2.42*edge*edge)*smoothstep(0.,.13,.5-abs(edge));
   let strength=smoothstep(.0,.21,heat)*smoothstep(0.,.08,h);
   let emission=mix(vec3f(2.6,.21,.007),vec3f(7.,3.25,.52),smoothstep(.08,.44,heat));
   return vec4f(emission*strength*.65,strength*.49);
 }
 if(i.kind==171u||i.kind==691u){
   let r=reflect(-v,raw);
   let p=f.eye.xyz+i.relative;
   let edge=min(i.panel,1.-i.panel);
   let frost=(1.-smoothstep(0.,.052,min(edge.x,edge.y)))*noise(i.panel*75.);
   // A cool transmission tint keeps closed tower panes legible even
   // head-on, where room reflections fall outside the camera frustum.
   let tower=i.kind==691u;
   let a=select(.044,.22,tower)+.43*pow(1.-min(1.,abs(dot(raw,v))),5.)+select(.19,.05,tower)*frost;
   let tint=select(vec3f(.068,.135,.17),vec3f(.048,.21,.43)*(.48+.52*daylight()),tower);
   var reflection=(tint+sky(r)*select(.39,.16,tower))*a;
   let player=reflectedPlayer(i.relative,raw);
   if(f.settings.x>16.&&length(i.relative)<14.&&player.a<.99){
     let room=reflectedRoom(i.relative,r);
     reflection+=room*min(.32,.11+a)*(1.-player.a)*(1.-smoothstep(9.,14.,length(i.relative)));
   }
   // Virtual image of emitters on the observer's side of the pane.
   if(length(i.relative)<36.){
     let offset=lightTile(p);
     for(var j=0u;j<(gridLights.cells[offset]&65535u);j++){
       let src=gridLights.sources[(gridLights.cells[offset+1u+j]&65535u)];
       if(src.axis.w>0.&&src.power.b>src.power.r){continue;}
       let delta=src.origin.xyz-p;
       let t=dot(delta,r);
       if(t<=0.||dot(raw,delta)*dot(raw,v)<0.){continue;}
       let miss=delta-r*t;
       let d2=dot(miss,miss);
       let lobe=.048*exp(-d2*63.)+.004*exp(-d2*3.);
       reflection+=src.power.rgb*lobe*(1.-smoothstep(6.,11.,t))*(1.-smoothstep(22.,36.,length(i.relative)));
     }
   }
   let strength=.44+.14*(1.-abs(dot(raw,v)));
   var alpha=a+(1.-a)*player.a*strength;
   reflection=reflection*(1.-player.a*strength)+player.rgb*strength;
   let paneWeight=select(1.,clamp(i.curve.z,0.,1.),!tower);
   if(!tower){
     // The real glass stays clear at arm’s length. Across the street,
     // softened room shapes and a stronger sky reflection hide the
     // furniture handoff. Keep the view out of a room clear from inside.
     let glassDistance=length(i.relative);
     let blend=windowMix(glassDistance,length(i.eye.xz),f.settings.x);
     if(blend>0.){
       let tangent=normalize(vec3f(raw.z,0.,-raw.x)+vec3f(.00001,0.,0.));
       let through=vec2f(dot(-v,tangent),-v.y)/max(.28,abs(dot(raw,v)));
       let key=floor(i.receiver.xz)+floor((i.local.y-i.panel.y*2.)/3.35)*vec2f(9.,17.);
       let soft=chaletRoom((i.panel-.5)*vec2f(2.6,2.37),through,key,.115+.08*blend,daylight());
       let mirror=reflectedLandscape(p,r,sky(r))*vec3f(.72,.84,.95);
       let fresnel=.56+.36*pow(1.-abs(dot(raw,v)),3.);
       let proxy=mix(soft,mirror,fresnel)+tint*.08;
       reflection=mix(reflection,proxy,blend);
       alpha=mix(alpha,1.,blend);
     }
   }
   let rime=max(-f.winter.w,1.-smoothstep(-.1,3.,distance(p.xz,f.winter.xy)-f.winter.z));
   if(rime>0.&&distance(p.xz,f.winter.xy)<max(f.winter.z+5.,115.)){
     let leaves=noise(p.xy*5.6+p.z*.61)+.31*noise(p.zy*31.);
     let spread=rime*(1.-smoothstep(.052,.39,min(edge.x,edge.y)))*smoothstep(.41,.91,leaves);
     return vec4f(mix(reflection,vec3f(.41,.71,.87),spread),mix(alpha,.91,spread))*paneWeight;
   }
   return vec4f(reflection,alpha)*paneWeight;
 }
 if(i.kind==35u){return exhaust(i);}
 if(i.kind==131u||i.kind==132u){
   let view=abs(dot(raw,v));
   let phase=length(i.relative)*1.8+f.eye.w*54.;
   let pulse=.7+.3*sin(phase);
   let hue=select(vec3f(.06,.45,2.4),vec3f(3.,.24,.018),i.kind==132u);
   return vec4f(hue*(.18*view+pow(view,6.)*(1.4+pulse)),.025);
 }
 if(i.kind==127u){
   let spiral=sin(i.local.y*36.+atan2(i.local.z,i.local.x)*4.-f.eye.w*11.);
   let rim=pow(1.-abs(dot(raw,v)),3.);
   let light=.06+.11*pow(max(0.,spiral),6.)+.45*rim+.15*pow(.5+.5*sin(43.*i.local.y-f.eye.w*14.),15.);
   return vec4f(mix(vec3f(.23,.728,1.33),vec3f(.98,1.345,1.72),rim)*light,.04);
 }
 if(i.kind==129u){
   let edge=abs(dot(v,raw));
   if(i.curve.x<0.){
     let alpha=-i.curve.x*.32*edge*(.58+.42*noise(i.local.xz*2.+i.local.y));
     return vec4f(vec3f(.76,.84,.94)*alpha*(.32+.68*daylight()),alpha);
   }
   let k=i.curve.x*.21*edge*(.61+.39*noise(i.local.xz*2.+i.local.y));
   return vec4f(vec3f(.068,.074,.088)*k*(.5+daylight()),k);
 }
 if(i.kind==128u){
   let edge=pow(1.-abs(dot(v,raw)),3.);
   let ring=pow(.5+.5*sin(i.local.y*36.+f.eye.w*27.),8.);
   return vec4f(vec3f(.21,.83,1.3)*(.15*ring+edge),.07);
 }
 if(i.kind==1032u||i.kind==1133u){
   let n=normalize(i.curve);
   if(dot(n,v)<=0.){discard;}
   let r=reflect(-v,n);
   let p=f.eye.xyz+i.relative;
   let rim=pow(1.-clamp(dot(v,n),0.,1.),4.);
   let fresnel=select(.069+.85*rim,.066+.91*rim,i.kind==1133u);
   let landscape=reflectedLandscape(p,r,sky(r));
   let glint=beam()*terrainLight(p)*deckLight(p)*pow(max(0.,dot(lightDir(),r)),435.);
   let tint=vec3f(.014,.048,.073)*(.43+.57*daylight());
   let opacity=select(.21+.74*rim,.17+.82*rim,i.kind==1133u);
   return vec4f(tint*opacity+landscape*fresnel+glint*2.4,opacity);
 }
 if(i.kind==91u){
 // Composite only the facing skin from outside. From inside, keep the
 // exiting boundary instead. In both cases depth belongs to the garden.
 let height=max(0.,i.eye.y-14.)/36.;
 let inside=dot(i.eye.xz,i.eye.xz)/(43.*43.)+height*height<1.;
 let outward=normalize(i.curve);
 if((dot(outward,v)>0.)==inside){discard;}
 let n=select(outward,-outward,inside);
 let edge=min(i.panel,1.-i.panel);
 let proximity=min(edge.x,edge.y);
 let condensation=(1.-smoothstep(0.,.15,proximity))*(.18+.82*noise(i.local.xz*4.+i.local.y));
 let seal=1.-smoothstep(.001,.004+min(.016,max(grainWidth.x,grainWidth.y)),proximity);
 let normal=normalize(mix(n,select(raw,-raw,dot(raw,v)<0.),.23)+.009*sin(i.local.zxy*2.7));
 let r=reflect(-v,normal);
 let p=f.eye.xyz+i.relative;
 let fresnel=.055+.82*pow(1.-clamp(dot(n,v),0.,1.),4.);
 let reflected=reflectedLandscape(p,r,sky(r));
 let spec=beam()*terrainLight(p)*deckLight(p)*pow(max(0.,dot(r,lightDir())),670.);
 let alpha=clamp(.095+.89*fresnel+.21*condensation+.41*seal,0.,.96);
 let tint=vec3f(.016,.118,.135)*(.36+.64*daylight());
 let light=tint*alpha+reflected*(fresnel+.054+.071*condensation)+spec*1.73;
 let pane=vec4f(light*(1.-.55*seal),alpha);
 let distance=length(i.relative.xz);
 if(distance<.52*domeRange){return pane;}
 let fade=smoothstep(.52*domeRange,.85*domeRange,distance);
 return mix(pane,vec4f(gardenGlass(p,i.local,n,v),1.),fade);
 }
 let n=select(raw,-raw,dot(raw,v)<0.);
 let r=reflect(-v,n);
 let fresnel=.048+.952*pow(1.-clamp(dot(n,v),0.,1.),5.);
 let reflected=sky(r)+beam()*terrainLight(f.eye.xyz+i.relative)*deckLight(f.eye.xyz+i.relative)*pow(max(0.,dot(lightDir(),r)),300.)*3.;
 let tint=vec3f(.007,.038,.058)*(.31+.69*daylight());
 let alpha=.23+.69*fresnel;
 return vec4f(tint*alpha+reflected*fresnel,alpha);
}

@fragment fn smokedGlass(i:Transparent)->@location(0) vec4f{
 let raw=normalize(cross(dpdy(i.relative),dpdx(i.relative)));
 let grainWidth=fwidth(i.panel);
 let n=select(raw,-raw,dot(raw,i.relative)>0.);
 let p=f.eye.xyz+i.relative;
 let eyeDir=normalize(-i.relative);
 let pixel=length(i.relative)*2.*f.up.w/f.size.y;
 var stain=Residue();
 if(i.kind!=169u&&i.kind!=35u&&i.kind!=127u&&i.kind!=128u&&i.kind!=129u&&i.kind!=131u&&i.kind!=132u&&(i.kind<1134u||i.kind>1139u)){
    if(i.receiver.w==2.){stain=iceCoat(i.local,n,eyeDir);}
    else if(i.receiver.w!=0.){stain=vehicleCoat(i.local,i.receiver.w);}
    else{stain=residue(p,n,i.receiver.xyz,eyeDir,pixel);}
 }
 let mark=stain.pigment;
 var lit=vec4f(0.);
 // Opaque snow or soot hides the whole window reflection. Other glass
 // can discard back faces in glazing, even when the mark is opaque.
 if(mark.a!=1.||(i.kind!=171u&&i.kind!=691u)){
    lit=glazing(i,raw,grainWidth);
 }
 if(mark.a>.001){
    let sun=beam()*terrainLight(p)*deckLight(p);
    let lighting=vec3f(.034,.055,.087)+daylight()*vec3f(.19,.29,.4)+sun*max(0.,dot(n,lightDir()));
    let powder=finishSnow(mark.rgb*lighting,stain.uv,n,eyeDir,pixel,sun,stain.powder/mark.a);
    lit=mix(lit,vec4f(powder,1.),mark.a)+vec4f(stain.glint*crystalLight(n,sun),0.);
 }
 let uv=i.clip.xy/f.size.xy;
 let attenuation=airLight(uv,normalize(i.relative),length(i.relative),lit.rgb,lit.a,hash(i.clip.xy));
 return vec4f(attenuation,lit.a);
}
`,ku=`override nativeFilter:bool=false; override detail:f32=0.; @group(0) @binding(0) var hdr:texture_2d<f32>; @group(0) @binding(1) var bilinearSampler:sampler; @group(0) @binding(2) var bloom:texture_2d<f32>; fn film(c:vec3f)->vec3f{ let y=max(0.,dot(c,vec3f(.2126,.7152,.0722))); let x=max(vec3f(0.),mix(c,vec3f(y),.093)*1.12); let toe=mix(.027,.058,smoothstep(.006,.063,y)); let mapped=x*(2.51*x+toe)/(x*(2.43*x+.64)+.154); return clamp(mapped,vec3f(0.),vec3f(1.)); } fn lum(c:vec3f)->f32{return dot(c,vec3f(.2126,.7152,.0722));} fn perceived(c:vec3f)->f32{ let y=max(0.,lum(c)); return sqrt(y/(.31+y)); } fn sampleFrame(uv:vec2f)->vec4f{return textureSampleLevel(hdr,bilinearSampler,uv,0.);} struct Screen { @builtin(position) clip:vec4f, @location(0) uv:vec2f } @vertex fn display(@builtin(vertex_index) i:u32)->Screen{ let p=vec2f(f32((i<<1u)&2u),f32(i&2u)); return Screen(vec4f(p*2.-1.,0.,1.),vec2f(p.x,1.-p.y)); } @fragment fn resolve(@builtin(position) pos:vec4f,@location(0) uv:vec2f)->@location(0) vec4f{ let stepUV=1./vec2f(textureDimensions(hdr)); let reduction=clamp(1.-fwidth(uv)/stepUV,vec2f(0.),vec2f(1.)); let subtexel=abs(fract(uv/stepUV)-.5); let restore=dot(reduction,subtexel*(1.-subtexel))*1.4; let center=sampleFrame(uv); if(nativeFilter){ let d=stepUV*.58; let pair=vec2f(d.x,-d.y); let ring=(sampleFrame(uv+d)+sampleFrame(uv-d)+sampleFrame(uv+pair)+sampleFrame(uv-pair))*.25; let blend=.11+.31*smoothstep(.035,.27,abs(perceived(center.rgb)-perceived(ring.rgb))); let glow=textureSampleLevel(bloom,bilinearSampler,uv,0.).rgb; let contrast=abs(perceived(center.rgb)-perceived(ring.rgb)); let gain=detail*(1.-smoothstep(.02,.11,contrast)); let limit=.08*center.rgb; let correction=clamp((center.rgb-ring.rgb)*gain,-limit,limit); let color=(mix(center.rgb,ring.rgb,blend)+correction)*.975+glow*.155; let vignette=1.-.38*dot(uv-.5,uv-.5); let dither=fract(52.982*fract(dot(pos.xy,vec2f(.06711,.00583)))); return vec4f(pow(film(color*vignette),vec3f(.4545))+(dither-.5)/255.,1.); } let east=sampleFrame(uv+vec2f(stepUV.x,0.)); let west=sampleFrame(uv-vec2f(stepUV.x,0.)); let north=sampleFrame(uv-vec2f(0.,stepUV.y)); let south=sampleFrame(uv+vec2f(0.,stepUV.y)); let c=perceived(center.rgb); let ring=vec4f(perceived(east.rgb),perceived(west.rgb),perceived(south.rgb),perceived(north.rgb)); let gradient=ring.xz-ring.yw; let strength=length(gradient); let tangent=vec2f(-gradient.y,gradient.x)/max(.001,strength); let slope=smoothstep(.035,.19,strength); let delta=.74*tangent*stepUV; let parallel=.5*(sampleFrame(uv+delta)+sampleFrame(uv-delta)); let avg=.25*(east+west+north+south); let skyMask=select(0.,1.,avg.a+center.a==0.); let soften=skyMask*(1.-slope)*smoothstep(.04,.19,lum(center.rgb)); let residual=abs(c-dot(ring,vec4f(.25))); let subpixel=smoothstep(.035,.32,residual); let aa=mix(mix(center.rgb,parallel.rgb,slope*.74),avg.rgb,.32*subpixel); var color=mix(aa,avg.rgb,.067+.59*soften); let gain=detail*(1.+restore)*(1.-skyMask)*(1.-slope)*(1.-smoothstep(.02,.13,residual)); let limit=.12*color; color+=clamp((center.rgb-avg.rgb)*gain,-limit,limit); let glow=textureSampleLevel(bloom,bilinearSampler,uv,0.).rgb; color=color*.975+glow*.155; let vignette=1.-.38*dot(uv-.5,uv-.5); let dither=fract(52.982*fract(dot(pos.xy,vec2f(.06711,.00583)))); return vec4f(pow(film(color*vignette),vec3f(.4545))+(dither-.5)/255.,1.); } `,Au=` @group(0) @binding(0) var cloudField:texture_storage_3d<rgba8unorm,write>; fn random(v:vec3i,s:i32)->f32{ let c=vec3u(v&vec3i(s-1)); var n=c.x*374761393u+c.y*668265263u+c.z*2147483647u; n=(n^(n>>13u))*1274126177u; return f32(n^(n>>16u))/4294967296.; } fn value(pos:vec3f,scale:i32)->f32{ let q=pos*f32(scale); let c=vec3i(floor(q));let f=fract(q); let t=f*f*(3.-2.*f); var n=0.; for(var i=0;i<8;i++){ let off=vec3i(i&1,(i>>1)&1,i>>2); let w=select(1.-t,t,off==vec3i(1)); n+=w.x*w.y*w.z*random(c+off,scale); } return n; } fn puff(p:vec3f)->f32{ let q=p*8.; let cell=vec3i(floor(q)); let f=fract(q); var edge=1.; for(var z=-1;z<=1;z++){ for(var y=-1;y<=1;y++){ for(var x=-1;x<=1;x++){ let off=vec3i(x,y,z); let k=cell+off; let center=.16+.68*vec3f(random(k,8),random(k+vec3i(3,1,0),8),random(k+vec3i(1,4,2),8)); let radius=.41+.27*random(k+vec3i(6,3,4),8); let dist=length(vec3f(off)+center-f)-radius; let seam=max(.19-abs(edge-dist),0.); edge=min(edge,dist)-seam*seam/.76; }}} return 1.-smoothstep(-.42,.41,edge); } @compute @workgroup_size(4,4,4) fn volume(@builtin(global_invocation_id) id:vec3u){ let p=(vec3f(id)+.5)/vec3f(textureDimensions(cloudField)); let a=value(p,4);let b=value(p,8);let c=value(p,16);let d=value(p,32); let noise=.46*a+.3*b+.16*c+.08*d; let billows=abs(b-.5)+.62*abs(c-.5)+.27*abs(d-.5); textureStore(cloudField,id,vec4f(noise,billows,.72*a+.28*b,puff(p))); } `,ju=` fn rockGround(p:vec2f)->f32{ var pitch=f.size.w; let n=f.size.z; loop { let delta=p/pitch-floor(f.eye.xz/pitch*.5)*2.; if(max(abs(delta.x),abs(delta.y))<n){break;} pitch*=2.; } let origin=floor(p/pitch); for(var i=0u;i<4u;i++){ let cell=origin+vec2f(f32(i&1u),f32(i>>1u)); let b=terrainPoint(cell+vec2f(1,0),pitch); let c=terrainPoint(cell+vec2f(0,1),pitch); let edge=c-b; let upper=dot(p-b,vec2f(edge.y,-edge.x))>0.; let a=terrainPoint(cell+vec2f(select(0.,1.,upper)),pitch); let basis=mat2x2f(b-a,c-a); let area=determinant(basis); if(abs(area)<.000001){continue;} let t=vec2f(determinant(mat2x2f(p-a,c-a)),determinant(mat2x2f(b-a,p-a)))/area; if(min(t.x,t.y)< -.00001||t.x+t.y>1.00001){continue;} return dot(vec3f(1.-t.x-t.y,t),vec3f( preparedGround(a,distance(a,f.eye.xz)), preparedGround(b,distance(b,f.eye.xz)), preparedGround(c,distance(c,f.eye.xz)))); } return 0.; } struct Block{ @builtin(position) screen:vec4f, @location(0) world:vec3f, @location(1) local:vec3f, @location(2) size:f32, @location(3) mineral:f32, } struct RockInstance { placement:vec4f, shape:vec4f } struct Arguments { vertices:u32, count:atomic<u32>, first:u32, base:u32 } @group(0) @binding(22) var<storage,read_write> rocks:array<RockInstance>; @group(0) @binding(25) var<storage,read_write> args:Arguments; @compute @workgroup_size(64) fn scatterRocks(@builtin(global_invocation_id) index:vec3u){ let id=index.x; let band=id/4096u; let pitch=select(3.,select(13.,51.,band==2u),band!=0u); let cell=floor(f.eye.xz/pitch)+vec2f(f32(id%64u),f32((id/64u)%64u))-32.; let salt=cell+f32(band)*73.67; let rand=vec3f(hash(salt+16.),hash(salt+31.),hash(salt-8.)); let p=(cell+rand.xy)*pitch; let dist=distance(p,f.eye.xz); let fade=(1.-smoothstep(24.,31.,dist/pitch))*smoothstep(.6,1.8,dist/pitch); if(fade<=0.){return;} let h=preparedGround(p,dist); if(h<240.){return;} let coarse=clamp(pitch*.45,2.,17.); let sx=preparedGround(p+vec2f(coarse,0),dist)-h; let sz=preparedGround(p+vec2f(0,coarse),dist)-h; let grade=length(vec2f(sx,sz))/coarse; let vein=fb(p/115.); let fine=band==0u; let intensity=smoothstep(.12,.82,grade)*.61+smoothstep(.49,.74,vein)*.53; if(rand.z>intensity||(!fine&&grade<.42)){return;} let radius=fade*pitch*(.078+.45*pow(hash(salt+7.),2.))*select(smoothstep(.23,.95,grade),.52,fine); let surfaceY=rockGround(p); if(surfaceY<240.){return;} let center=vec3f(p.x,surfaceY-radius*.28,p.y); let clip=f.projection*vec4f(center-f.eye.xyz,1.); let padding=2.5*radius; if(clip.w< -padding || any(abs(clip.xy)>clip.ww+padding*(1.+1./vec2f(f.right.w,f.up.w)))){return;} let azimuth=rand.x*1.24-.51+select(0.,rand.y*5.,fine); let slot=atomicAdd(&args.count,1u); rocks[slot]=RockInstance(vec4f(center,radius),vec4f(cos(azimuth),sin(azimuth),rand.x,rand.z)); } @vertex fn outcrop(@location(0) vertex:vec3f,@location(1) placement:vec4f,@location(2) shape:vec4f)->Block{ let radius=placement.w; let long=vertex*vec3f(1.12,.37+shape.w*.8,.56+.42*shape.z); let local=vec3f(long.x*shape.x+long.z*shape.y,long.y-long.x*.21+long.z*.13,long.z*shape.x-long.x*shape.y); let pos=placement.xyz+local*radius; return Block(f.projection*vec4f(pos-f.eye.xyz,1.),pos,local,radius,shape.z); } @fragment fn fracture(v:Block)->@location(0) vec4f{ let P=v.world; let normal=normalize(cross(dpdy(P),dpdx(P))); let d=distance(P,f.eye.xyz); let w=abs(normal); let uv=P/max(2.8,v.size*1.6); let texel=textureSample(stone,wrapS,uv.zy,0).rgb*w.x+textureSample(stone,wrapS,uv.xz,0).rgb*w.y+textureSample(stone,wrapS,uv.xy,0).rgb*w.z; let grain=dot(texel,vec3f(.333))/dot(w,vec3f(1.)); let cap=smoothstep(.49,.69,normal.y+.26*v.local.y+.76*(grain-.46)); let albedo=mix(vec3f(.115,.105,.101)*pow(grain*2.08,2.)*(.79+.35*v.mineral),vec3f(.84,.9,.98),cap); let shadeAt=textureSampleLevel(shade,clampS,P.xz/extent+.5,0.).rg; let sun=beam()+vec3f(.09,.145,.23)*(1.-daylight()); let skyLight=mix(vec3f(.018,.038,.075),vec3f(.148,.26,.467),daylight()); let ao=clamp(.66+v.local.y*.61,.11,1.)*clamp(1.-.91*(shadeAt.g-.49),.25,1.); let ambient=skyLight*(.51+.49*normal.y)+sun*.044; let direct=sun*shadeAt.x*max(0.,dot(normal,lightDir()))*(1.-f.settings.y*.85); return vec4f(albedo*(ao*ambient+direct),d); } `;function Mu(e){let t=[],n=[[-.82,.67],[-.29,1],[.51,.88],[.89,.55]],r=(e,t)=>{let[r,i]=n[e],a=t%7*2*Math.PI/7+.12*e,o=i*(1+.144*Math.sin(t%7*5.72+e));return[Math.cos(a)*o,r+.104*Math.cos(3*a),Math.sin(a)*o]};for(let e=0;e<7;e++){for(let n=0;n<3;n++){let i=r(n,e),a=r(n,e+1),o=r(n+1,e),s=r(n+1,e+1);t.push(...i,...o,...a,...o,...s,...a)}t.push(...r(3,e),0,1,0,...r(3,e+1),...r(0,e+1),0,-.89,0,...r(0,e))}let i=e.createBuffer({size:t.length*4,usage:GPUBufferUsage.VERTEX,mappedAtCreation:!0});return new Float32Array(i.getMappedRange()).set(t),i.unmap(),{buffer:i,count:t.length/3}}var Nu=`override fastSurface:bool=false; const basinProbe=vec3f(16094.,267.,-1974.); const worldScale=select(1.,4.,polar); const zero=select(256.,32.,polar); const extent=vec2f(32768,24576)*worldScale; struct Frame{ projection: mat4x4f, eye: vec4f, right: vec4f, up: vec4f, forward: vec4f, sun: vec4f, moon: vec4f, size: vec4f, settings: vec4f, shadowCenter:vec4f, lake:vec4f, weather:vec4f, heating:array<vec4f,4>, shoal:vec4f, schools:array<vec4f,4>, whitefish:array<vec4f,32>, shelf:vec4f, swimmers:array<vec4f,12>, winter:vec4f, priorView:mat4x4f, cameraShift:vec4f, displaySize:vec4f, probeOffsets:vec4f, } @group(0) @binding(0) var<uniform> f:Frame; @group(0) @binding(1) var wrapS:sampler; @group(0) @binding(2) var terrain:texture_2d<f32>; @group(0) @binding(3) var tiles:texture_2d_array<f32>; @group(0) @binding(4) var indirection:texture_2d<u32>; @group(0) @binding(5) var clampS:sampler; const plasma=vec3f(.072,.48,1.); const pi=3.141592654; const tau=6.283185307; fn hash(p:vec2f)->f32{ let v=fract(p.xyx*vec3f(.1031,.11369,.13787)); let t=v+dot(v,v.yzx+19.19); return fract((t.x+t.y)*t.z); } fn noise(p:vec2f)->f32{ let a=floor(p);let t=fract(p);let q=t*t*(3.-2.*t); return mix(mix(hash(a),hash(a+vec2f(1,0)),q.x),mix(hash(a+vec2f(0,1)),hash(a+1.),q.x),q.y); } struct Course { tilt:vec2f, mortar:f32, tone:f32, wear:f32 } fn stoneCourse(path:vec2f,frequency:vec2f,aa:f32)->Course{ let grid=path*frequency; let staggered=grid+vec2f(floor(grid.y)*.5,0.); let cell=floor(staggered); let st=fract(staggered)-.5; let grain=1.-smoothstep(.003,.024,aa); let detail=1.-smoothstep(.16,.49,max(frequency.x,frequency.y)*aa); let wear=mix(.5,noise(path*24.),grain); let nick=max(0.,.41-wear)*.029; let gap=(.5-abs(st))/frequency; let seam=min(gap.x,gap.y)-nick+.003*(wear-.5); let edge=select(vec2f(0.,sign(st.y)),vec2f(sign(st.x),0.),gap.x<gap.y); let bevel=(1.-smoothstep(.002,.016+aa,seam))*(1.-smoothstep(.007,.044,aa)); let joint=1.-smoothstep(.001-aa,.006+aa,seam); let mortar=mix(.007*(frequency.x+frequency.y),joint,1.-smoothstep(.006,.028,aa)); let tone=1.+.54*(hash(cell)-.5)*detail; return Course(edge*bevel*.38,mortar,tone,wear); } fn fb(p:vec2f)->f32{ let r=mat2x2f(1.63,1.27,-1.27,1.63); let a=r*p;let b=r*a; return .53*noise(p)+.27*noise(a)+.133*noise(b)+.067*noise(r*b); } fn decode(q:vec2f)->f32{return dot(q,vec2f(15.9375,4080.))-zero;} fn bilinear(low:vec4f,high:vec4f,xy:vec2f)->f32{ let h=low*15.9375+high*4080.-zero; return mix(mix(h.w,h.z,xy.x),mix(h.x,h.y,xy.x),xy.y); } fn wide(p:vec2f)->f32{ let uv=(p/worldScale/8.+vec2f(2048.5,1536.5))/vec2f(4096,3072); return decode(textureSampleLevel(terrain,clampS,uv,0.).rg); } fn elevation(world:vec2f,dist:f32)->f32{ let coarse=wide(world); let p=world/worldScale; let d=dist/worldScale; if(polar&&(abs(p.x)>6150.||p.y< -2060.||p.y>4110.)){return coarse;} if(d>2870.||(!polar&&(abs(p.x)>7230.||p.y< -11300.||p.y>0.))){return coarse;} let id=vec2i(floor(p/1024.)); let layer=i32(textureLoad(indirection,id+vec2i(16),0).r); if(layer==0){return coarse;} let t=p-vec2f(id)*1024.; let uv=(floor(t*.5)+2.)/515.; let hi=bilinear(textureGather(0,tiles,clampS,uv,layer-1),textureGather(1,tiles,clampS,uv,layer-1),fract(t*.5)); var edge=1.; if(t.x<36.&&textureLoad(indirection,id+vec2i(15,16),0).r==0u){edge=min(edge,t.x/36.);} if(t.y<36.&&textureLoad(indirection,id+vec2i(16,15),0).r==0u){edge=min(edge,t.y/36.);} if(t.x>988.&&textureLoad(indirection,id+vec2i(17,16),0).r==0u){edge=min(edge,(1024.-t.x)/36.);} if(t.y>988.&&textureLoad(indirection,id+vec2i(16,17),0).r==0u){edge=min(edge,(1024.-t.y)/36.);} return mix(coarse,hi,edge*(1.-smoothstep(1600.,2870.,d))); } fn ray(uv:vec2f)->vec3f{ return normalize(f.forward.xyz+f.right.xyz*((2.*uv.x-1.)*f.right.w)+f.up.xyz*((1.-2.*uv.y)*f.up.w)); } @vertex fn fullscreen(@builtin(vertex_index) i:u32)->@builtin(position) vec4f{ return vec4f(vec2f(f32((i<<1u)&2u),f32(i&2u))*2.-1.,0.,1.); } @group(0) @binding(6) var stone:texture_2d_array<f32>; @group(0) @binding(7) var vault:texture_2d<f32>; @group(0) @binding(8) var shade:texture_2d<f32>; fn vaultElevation(row:u32,height:u32)->f32{ let b=f32(row)*2./f32(height-1u)-1.; return sign(b)*b*b*(2.-b*b); } fn sky(d:vec3f)->vec3f{ let a=atan2(d.z,d.x)/tau+.5; let y=min(1.,abs(d.y)); let b=sign(d.y)*sqrt(y/(1.+sqrt(1.-y))); let height=f32(textureDimensions(vault).y); let v=.5+.5*b*(1.-1./height); return textureSampleLevel(vault,wrapS,vec2f(a,v),0.).rgb; } fn daylight()->f32{return select(1.,.73,polar)*smoothstep(-.13,.1,f.sun.y);} fn beam()->vec3f{ let a=max(.013,f.sun.y*.88+.032); return exp(-vec3f(.044,.129,.265)/a)*smoothstep(-.021,.018,f.sun.y)*select(1.74,1.38,polar); } fn keyLight(sun:vec3f,moon:vec3f)->vec3f{return select(moon,sun,sun.y>-.035);} fn lightDir()->vec3f{return keyLight(f.sun.xyz,f.moon.xyz);} fn cloudBase()->f32{return mix(select(select(4060.,6370.,polar),3110.,inhabited),1160.,max(f.settings.y,f.settings.w));} fn cloudDepth()->f32{return mix(select(870.,1120.,inhabited),1300.,f.settings.y);} @group(0) @binding(9) var weatherField:texture_3d<f32>; fn vapor(p:vec3f,h:f32)->f32{ if(h<=0.||h>=1.){return 0.;} let q=p+vec3f(f.eye.w*12.+h*122.,0.,f.eye.w*2.)+vec3f(f.weather.y,0.,f.weather.z)*h*31.; let weather=textureSampleLevel(weatherField,wrapS,q/14700.,0.); let front=smoothstep(-1950.,2400.,-q.x+2300.*(weather.r-.47)-850.)*f.settings.y; let shapes=textureSampleLevel(weatherField,wrapS,q/5790.,0.); let clarity=(1.-smoothstep(-.155,-.018,f.sun.y))*(1.-max(f.settings.y,f.settings.w))*.65; let lift=h-.44; let wet=select(select(0.,-.113,polar),.005,inhabited)+.75*(weather.r-.5)+.53*(shapes.b-.5) +front*.41+f.settings.w*.25-clarity-.87*lift*lift; if(wet<-.26){return 0.;} let small=textureSampleLevel(weatherField,wrapS,q/2083.,0.); let density=wet+.31*(shapes.a-.55)+.087*(small.a-.5)+.11*(small.r-.5); return max(0.,density)*smoothstep(0.,.22,h)*(1.-smoothstep(.64,1.,h)); } fn terrainLight(p:vec3f)->f32{ let ridge=textureSampleLevel(shade,clampS,p.xz/extent+.5,0.).ba; let level=dot(ridge,vec2f(15.9375,4080.))-32.; return smoothstep(-43.,9.,p.y-level); } fn deckLight(p:vec3f)->f32{ let l=lightDir(); let t=(cloudBase()+cloudDepth()*.46-p.y)/max(.1,l.y); if(t<=0.||t>=23000.){return 1.;} return exp(-vapor(p+l*t,.46)*4.8*(1.-smoothstep(19000.,23000.,t))); } @group(0) @binding(14) var cityDepth:texture_depth_2d; @group(0) @binding(15) var penumbra:sampler_comparison; fn sunProjection(p:vec3f)->vec3f{ let l=normalize(vec3f(lightDir().x,max(select(.2,.075,polar),lightDir().y),lightDir().z)); let u=normalize(cross(l,vec3f(0.,1.,0.))); let v=cross(u,l); let o=p-f.shadowCenter.xyz; return vec3f(dot(o,u)/3100.,dot(o,v)/2150.,.5-dot(o,l)/9200.); } fn nearProjection(p:vec3f)->vec3f{ let scale=vec3f(3100./52.,2150./52.,9200./600.); let eye=sunProjection(f.eye.xyz)*scale; let grid=f.shadowCenter.w*.5; let center=vec3f(round(eye.xy*grid)/grid,eye.z); return sunProjection(p)*scale-center+vec3f(0.,0.,.5); } fn shadowEdge(t:vec3f)->f32{return max(max(abs(t.x),abs(t.y)),abs(2.*t.z-1.));} fn filterShadow(t:vec3f,local:bool)->f32{ let size=vec2f(textureDimensions(cityDepth)); let pixel=select(size.x,f.shadowCenter.w,local); let texel=(t.xy*vec2f(.5,-.5)+.5)*pixel; let high=local&&f.settings.x>16.; let margin=select(1.5,3.5,high); let uv=(clamp(texel,vec2f(margin),vec2f(pixel-margin))+vec2f(0.,select(0.,size.x,local)))/size; let depth=t.z-select(.00019,select(.000045,.000024,f.settings.x>=16.),local); if(fastSurface){return textureSampleCompareLevel(cityDepth,penumbra,uv,depth);} var spread=.56; if(high){ let blocker=textureLoad(cityDepth,vec2i(uv*size),0); spread+=clamp((depth-blocker)*600.*.095,0.,1.33); } let r=spread/size; let q=vec2f(r.x,-r.y); let a=textureSampleCompareLevel(cityDepth,penumbra,uv+r,depth)+textureSampleCompareLevel(cityDepth,penumbra,uv-r,depth); let b=textureSampleCompareLevel(cityDepth,penumbra,uv+q,depth)+textureSampleCompareLevel(cityDepth,penumbra,uv-q,depth); if(high){ let x=vec2f(1.41*r.x,0.); let y=vec2f(0.,1.41*r.y); let c=textureSampleCompareLevel(cityDepth,penumbra,uv+x,depth)+textureSampleCompareLevel(cityDepth,penumbra,uv-x,depth); let d=textureSampleCompareLevel(cityDepth,penumbra,uv+y,depth)+textureSampleCompareLevel(cityDepth,penumbra,uv-y,depth); return (a+b+c+d)*.125; } return (a+b)*.25; } fn visibilityAt(p:vec3f,n:vec3f)->f32{ var weight=0.; var local=1.; if(f.shadowCenter.w>0.){ let t=nearProjection(p+n*select(.045,.024,f.settings.x>=16.)); weight=1.-smoothstep(.74,.98,shadowEdge(t)); if(weight>0.){local=filterShadow(t,true);} if(weight>=1.){return local;} } let t=sunProjection(p+n*1.1); let edge=shadowEdge(t); var far=1.; if(edge<1.){far=mix(filterShadow(t,false),1.,smoothstep(.84,1.,edge));} return mix(far,local,weight); } fn visibility(p:vec3f)->f32{return visibilityAt(p,vec3f(0.));} @group(0) @binding(11) var garden:texture_2d<f32>; @group(0) @binding(18) var forest:texture_2d<f32>; @group(0) @binding(19) var thaw:texture_2d<f32>; fn streetUV(p:vec2f)->vec2f{return ((p-vec2f(16000,0))*.25+1024.5)/vec2f(2048,1536);} fn lakeUV(p:vec2f)->vec2f{return ((p-f.lake.xy)*.25+512.5)/1024.;} fn climate(p:vec2f)->vec4f{ let district=textureSampleLevel(garden,clampS,streetUV(p),0.); let lake=textureSampleLevel(thaw,clampS,lakeUV(p),0.); let global=textureSampleLevel(forest,clampS,(p/32.+vec2f(2048.5,1536.5))/vec2f(4096,3072),0.).rg; let heat=max(global.g,max(district.b,lake.b)); return vec4f(global,heat,max(district.a,lake.a)); } fn snowLoad(p:vec3f,heat:f32)->f32{ let wind=noise(p.xz/89.)*.29+noise(p.xz/16.)*.15+noise(p.xz/3.)*.08-.26; var loss=0.; for(var i=0;i<4;i++){ let zone=f.heating[i]; if(zone.w>0.){loss=max(loss,zone.w*(1.-smoothstep(.5,1.,distance(p.xz,zone.xy)*zone.z)));} } let vault=abs(p.xz-vec2f(16588.,-3492.)); loss=max(loss,1.-smoothstep(21.,29.,max(vault.x,vault.y))); let branch=f.weather.w*(1.-smoothstep(8.5,17.,distance(p.xz,vec2f(16056.,494.)))); return 1.-smoothstep(.055,.91,heat*(1.-loss)+branch+wind-.15*max(f.settings.y,f.weather.x)); } struct Emitter { origin:vec4f, power:vec4f, axis:vec4f } struct Hull { origin:vec4f, pose:vec4f } struct LightGrid { cells:array<u32,16384>, masks:array<u32,4096>, contacts:array<u32,4096>, actors:array<vec4f,32>, feet:array<vec4f,32>, traffic:array<u32,4096>, vehicles:array<Hull,32>, roomBoxes:array<Hull,1024>, furnitureMasks:array<u32,256>, footprints:array<Hull,32>, nearLights:array<u32,2048>, sources:array<Emitter,768>, fixtureCells:array<u32,65536>, fixtureIds:array<u32,36864>, fixtures:array<vec4f,4096> } @group(0) @binding(20) var<storage,read> gridLights:LightGrid; fn lightTile(p:vec3f)->u32{ let cell=vec2u(floor(p.xz/8.)-floor(f.eye.xz/16.)*2.+16.); return 16u*(cell.x+32u*cell.y); } fn lampCone(source:Emitter,l:vec3f)->f32{ if(source.power.w<0.){return smoothstep(-.06,.42,l.y);} if(source.power.w==0.){return 1.;} let alignment=dot(-l,source.axis.xyz); let upper=1.-smoothstep(.13,.38,-l.y-source.axis.y); return upper*smoothstep(.56,.96,alignment)*(.46+.54*smoothstep(.86,.995,alignment)); } fn pedestrianVisibility(mask:u32,p:vec3f,delta:vec3f,receiver:vec4f)->f32{ var todo=mask; var shade=1.; let inv=1./max(.001,dot(delta.xz,delta.xz)); while(todo!=0u){ let actor=gridLights.actors[firstTrailingBit(todo)]; todo=todo&(todo-1u); if(receiver.w>0.&&all(actor.xyz==receiver.xyz)){continue;} let to=actor.xyz-p; if(dot(to,to)>23.53){continue;} let t=clamp(dot(delta.xz,to.xz)*inv,0.,1.); let gap=delta*t-to; let h=gap.y-clamp(gap.y,.19*actor.w,1.35*actor.w); let radius=actor.w*mix(.106,.217,smoothstep(.17,.61,gap.y)); let edge=.062+.5*t; let dist=length(vec3f(gap.xz,h)); let shadow=(1.-smoothstep(radius-edge,radius+edge,dist))*(1.-smoothstep(2.8,4.85,length(to))); shade*=1.-.83*shadow; } return shade; } fn deerStep(at:vec2f,phase:f32,speed:f32)->vec3f{ let run=smoothstep(.45,.98,speed); let stepPhase=phase+select(0.,pi-1.85*run,at.x<0.)+select(0.,pi-.41*run,at.y<0.); let reach=smoothstep(0.,.25,speed)*(.174+.155*speed); return vec3f(sin(stepPhase)*reach,max(0.,cos(stepPhase))*reach,select(.537,-.547,at.y<0.)); } fn furnitureContact(p:vec3f)->f32{ let cell=vec2u(floor(p.xz/4.)-floor(f.eye.xz/4.)+8.); var todo=gridLights.furnitureMasks[cell.x+cell.y*16u]; var shade=0.; while(todo!=0u){ let box=gridLights.footprints[firstTrailingBit(todo)]; todo=todo&(todo-1u); let delta=p-box.origin.xyz; if(abs(delta.y)>.18){continue;} let c=box.origin.w;let s=box.pose.w; let q=abs(mat2x2f(c,s,-s,c)*delta.xz)-box.pose.xz; let edge=length(max(q,vec2f(0.)))+min(max(q.x,q.y),0.); let height=box.pose.y; let blocked=1.-smoothstep(-.34*height,.98*height,edge); let fade=1.-smoothstep(11.,17.,distance(box.origin.xyz,f.eye.xyz)); shade=max(shade,blocked*fade*(1.-smoothstep(.05,.18,abs(delta.y)))); } return 1.-.66*shade; } fn contactCell(p:vec3f)->u32{ let cell=vec2u(floor(p.xz)-floor(f.eye.xz)+32.); return cell.x+cell.y*64u; } fn footContact(p:vec3f)->f32{ let distanceToEye=distance(f.eye.xyz,p); let limit=select(14.,30.,f.settings.x>=16.); if(distanceToEye>=limit){return 1.;} var todo=gridLights.contacts[contactCell(p)]; var ambient=1.; while(todo!=0u){ let index=firstTrailingBit(todo); let actor=gridLights.actors[index]; todo=todo&(todo-1u); let delta=(p-actor.xyz)/actor.w; let r2=dot(delta,delta); if(r2>.92){continue;} let pose=gridLights.feet[index]; if(pose.w< -.5){ ambient*=1.-.82*exp2(-6.*dot(delta.xz,delta.xz))*(1.-smoothstep(.04,.67,abs(delta.y))); continue; } let local=vec2f(dot(delta.xz,vec2f(pose.x,-pose.y)),dot(delta.xz,pose.yx)); if(pose.w>=2.){ let joint=deerStep(local,pose.z,pose.w-2.); let along=joint.z+.97*sin(joint.x)-.45*sin(1.12*joint.y); let gap=vec2f(abs(local.x)-.184,local.y-along)/vec2f(.104,.148); let contact=.74*exp2(-dot(gap,gap))*(1.-smoothstep(.0,.27,joint.y)); let under=.36*exp2(-dot(local*local,vec2f(5.,1.9))); ambient*=1.-min(.92,under+contact)*(1.-smoothstep(.045,.32,abs(delta.y)))*(1.-smoothstep(.68,.92,r2)); continue; } let x=(local.x-vec2f(.092,-.092))/.097; let z=(local.y-.048-vec2f(pose.z,-pose.z))/.172; let lift=max(vec2f(0.),vec2f(pose.w,-pose.w))/.052; let pressure=exp2(-(x*x+z*z)*(1.26-.56*lift))*(1.-.69*lift); let shade=.33*exp2(-r2*7.)+.62*max(pressure.x,pressure.y); ambient*=1.-shade*(1.-smoothstep(.064,.31,abs(delta.y))); } return mix(ambient,1.,smoothstep(limit*.75,limit,distanceToEye)); } fn hullSpace(delta:vec3f,pose:vec4f)->vec3f{ let z=dot(delta.xz,pose.yx); return vec3f(dot(delta.xz,vec2f(pose.x,-pose.y)),delta.y-pose.z*z,z); } fn hullVisibility(mask:u32,p:vec3f,rayToLamp:vec3f)->f32{ var todo=mask; var light=1.; while(todo!=0u){ let body=gridLights.vehicles[firstTrailingBit(todo)]; todo=todo&(todo-1u); let tram=body.origin.w>3.; let pos=hullSpace(p-body.origin.xyz,body.pose); let gap=max(abs(pos.xz)-vec2f(select(.93,1.4,tram),body.origin.w),vec2f(0.)); let d2=dot(gap,gap); if(d2>25.||abs(pos.y)>1.1){continue;} let dir=hullSpace(rayToLamp,body.pose); let h=select(.87,1.51,tram); let radius=vec3f(select(.86,1.33,tram),h,body.origin.w); let start=(pos-vec3f(0.,h+.23,0.))/radius; let segment=dir/radius; let t=clamp(-dot(start,segment)/max(.001,dot(segment,segment)),0.,1.); let edge=abs(start+segment*t); let square=edge*edge; let distance4=dot(square,square); let width=.26+.63*t; let block=1.-smoothstep(1.-width,1.+width*2.,distance4); light*=1.-.88*body.pose.w*block*(1.-smoothstep(8.,25.,d2)); } return light; } fn trafficCell(p:vec3f)->u32{ let cell=vec2u(floor(p.xz/4.)-floor(f.eye.xz/4.)+32.); return cell.x+cell.y*64u; } fn trafficGround(p:vec3f,color:vec3f,albedo:vec3f)->vec3f{ var todo=gridLights.traffic[trafficCell(p)]; var ambient=1.; var blue=0.; while(todo!=0u){ let body=gridLights.vehicles[firstTrailingBit(todo)]; todo=todo&(todo-1u); let pos=hullSpace(p-body.origin.xyz,body.pose); let tram=body.origin.w>3.; let halfLength=body.origin.w; let width=select(.93,1.34,tram); let q=abs(pos.xz)-vec2f(width,halfLength); let dist=length(max(q,vec2f(0.)))+min(0.,max(q.x,q.y)); if(dist>2.75||abs(pos.y)>.75){continue;} let fade=body.pose.w*(1.-smoothstep(.18,.75,abs(pos.y))); ambient*=1.-.72*fade*(1.-smoothstep(-.49,.55,dist)); let h=max(.092,select(.214,.47,tram)-pos.y); let span=select(.99-.09*min(3.,pos.z*pos.z),1.26,tram); let lateral=pos.xx+vec2f(-span,span); let r2=lateral*lateral+h*h+.018; let a=halfLength-pos.z; let b=halfLength+pos.z; let integral=h/r2*(a*inverseSqrt(r2+a*a)+b*inverseSqrt(r2+b*b)); blue+=dot(max(integral,vec2f(0.)),vec2f(1.))*fade* (1.-smoothstep(1.48,2.75,dist))*(1.-smoothstep(.07,.32,pos.y)); } return color*ambient+albedo*vec3f(.012,.112,.206)*blue; } @group(0) @binding(12) var streetscape:texture_2d<f32>; fn gridWeight(d:f32)->f32{return 1.-smoothstep(84.,110.,d);} fn localLight(p:vec3f,n:vec3f,albedo:vec3f,rough:f32)->vec3f{ return lightForEye(p,n,albedo,rough,normalize(f.eye.xyz-p)); } fn roomTransmission(source:Emitter,rayToLamp:vec3f,n:vec3f)->f32{ let ray=-rayToLamp+n*.014; var visibility=1.; for(var j=0u;j<u32(source.axis.y);j++){ let box=gridLights.roomBoxes[u32(source.axis.x)+j]; let c=box.origin.w;let s=box.pose.w; let dirs=mat2x2f(c,s,-s,c); let center=box.origin.xyz; let dir=vec3f(dirs*ray.xz,ray.y).xzy; let extent=box.pose.xyz; if(all(abs(dir-center)<extent+.003)){continue;} let direction=sign(dir+1.e-7); if(any(center*direction < -extent)){continue;} if(extent.y<.59&&extent.y>.086&&dir.y<-.08&&center.y<0.&&center.y>dir.y){ let at=center.y/dir.y; let gap=abs(at*dir.xz-center.xz)-extent.xz; let blur=.085+.26*(1.-at); let sep=length(max(gap,vec2f(0.)))+min(0.,max(gap.x,gap.y)); visibility=min(visibility,smoothstep(-blur,blur,sep)); }else{ let inv=direction/max(abs(dir),vec3f(.00001)); let t=center*inv;let radius=extent*abs(inv); let lo=t-radius;let hi=t+radius; let enter=max(max(lo.x,lo.y),lo.z); if(enter>=1.){continue;} let leave=min(min(hi.x,hi.y),hi.z); let penumbra=.031+.29*(1.-max(0.,enter)); let mid=clamp((enter+min(1.,leave))*.5,0.,1.); let gap=abs(dir*mid-center)-extent; let sep=max(max(gap.x,gap.y),gap.z); visibility=min(visibility,smoothstep(-penumbra,penumbra,sep)); } if(visibility<=0.){break;} } return mix(1.,.095+.905*visibility,source.axis.z); } fn lightForEye(p:vec3f,n:vec3f,albedo:vec3f,rough:f32,v:vec3f)->vec3f{ return receiverLight(p,n,albedo,rough,v,vec4f(0.)); } fn receiverLight(p:vec3f,n:vec3f,albedo:vec3f,rough:f32,v:vec3f,receiver:vec4f)->vec3f{ let eye=f.eye.xyz-p; let distanceToEye=length(eye); if(distanceToEye>=select(2400.,260.,fastSurface)){return vec3f(0.);} let tile=vec2u(vec2i(floor(p.xz/16.))); let key=(tile.x*73856093u+tile.y*19349663u)&65535u; let range=gridLights.fixtureCells[key]; let fixed=range>>16u; let fade=gridWeight(distanceToEye); var offset=0u; var count=0u; var nearby=0u; var blockers=0u; var traffic=0u; if(fade>0.){ offset=lightTile(p); count=gridLights.cells[offset]>>16u; nearby=(1u<<count)-1u; if(f.displaySize.w>0.&&count>0u){ let cell=vec2i(i32(offset/16u%32u),i32(offset/512u))-15; let h=i32(floor(p.y*.5)-floor(f.eye.y*.5))+4; if(all(cell>=vec2i(0))&&all(cell<vec2i(4))&&h>=0&&h<8){ let part=min(vec2i(3),vec2i(fract(p.xz*.125)*4.)); nearby=gridLights.nearLights[(cell.x+cell.y*4)*128+part.x+4*part.y+16*h]; } } if(!fastSurface&&f.settings.x>=16.&&n.y>.5&&distanceToEye<39.){ if(distanceToEye<25.){blockers=gridLights.masks[contactCell(p)];} traffic=gridLights.traffic[trafficCell(p)]; } } if(fixed+count==0u){return vec3f(0.);} let fixtureFade=1.-smoothstep(select(1450.,190.,fastSurface),select(2400.,260.,fastSurface),distanceToEye); var radiance=vec3f(0.); let alpha2=rough*rough*rough*rough; let nv=max(.08,dot(n,v)); let k=rough*.5; if(fastSurface){ var sum=vec3f(0.); let width=.024+.35*alpha2; for(var j=0u;j<fixed;j++){ let bulb=gridLights.fixtures[gridLights.fixtureIds[(range&65535u)+j]]; let delta=bulb.xyz-p; let r2=dot(delta,delta); let falloff=1.-r2*select(1./256.,1./64.,bulb.w==9.); if(bulb.w<=0.||falloff<=0.||dot(n,delta)<=0.){continue;} let l=delta*inverseSqrt(.001+r2); let h=l+v; let nh=max(0.,dot(n,h))*inverseSqrt(max(.0001,dot(h,h))); let spec=width/(1.+width-nh*nh); sum+=(albedo+(.026/width)*spec*spec)*(bulb.w*falloff*falloff*dot(n,l)/(1.+r2)); } radiance=sum*vec3f(1.,.52,.22)*fixtureFade; } for(var j=select(0u,fixed,fastSurface);j<fixed||nearby!=0u;j++){ var source:Emitter; if(!fastSurface&&j<fixed){ let bulb=gridLights.fixtures[gridLights.fixtureIds[(range&65535u)+j]]; if(bulb.w<=0.){continue;} source.origin=vec4f(bulb.xyz,select(16.,8.,bulb.w==9.)); source.power=vec4f(vec3f(1.,.52,.22)*(bulb.w*fixtureFade),0.); }else{ let slot=1u+countTrailingZeros(nearby); nearby&=nearby-1u; source=gridLights.sources[gridLights.cells[offset+slot]>>16u]; source.power=vec4f(source.power.rgb*fade,source.power.w); } let delta=source.origin.xyz-p; let r2=dot(delta,delta); let falloff=1.-r2/(source.origin.w*source.origin.w); if(falloff<=0.){continue;} if(source.axis.w>0.&&abs(delta.y)<2.9&&distanceToEye<34.){ let fadeY=1.-smoothstep(2.1,2.9,abs(delta.y)); let bounce=(1.-smoothstep(21.,34.,distanceToEye))*fadeY*falloff*falloff/(4.+r2); let skyFactor=select(1.,.12+.88*daylight(),source.power.b>source.power.r); radiance+=source.power.rgb*vec3f(.113,.099,.084)*albedo*bounce*skyFactor; } if(dot(n,delta)<=0.){continue;} let l=delta*inverseSqrt(.001+r2); var cone=lampCone(source,l); if(cone<=0.){continue;} if(source.axis.w>0.){ if(source.axis.y>0.){cone*=roomTransmission(source,delta,n);} if(source.power.b>source.power.r){ cone*=.12+.88*daylight(); }else if(source.power.b<.1*source.power.r){ cone*=.77+.32*noise(vec2f(f.eye.w*7.,source.origin.z))+.17*sin(f.eye.w*12.); } } if(!fastSurface&&f.settings.x>=16.&&n.y>.5){ let facing=smoothstep(.5,.8,n.y); if(blockers!=0u&&distanceToEye<25.){ let weight=facing*(1.-smoothstep(17.,25.,distanceToEye)); cone*=mix(1.,pedestrianVisibility(blockers,p,delta,receiver),weight); } if(traffic!=0u&&distanceToEye<39.){ let weight=facing*(1.-smoothstep(26.,39.,distanceToEye)); cone*=mix(1.,hullVisibility(traffic,p,delta),weight); } } if(fastSurface){ let halfVec=l+v; let nh=max(0.,dot(n,halfVec))*inverseSqrt(max(.0001,dot(halfVec,halfVec))); let width=.024+.35*alpha2; let spec=width/(1.+width-nh*nh); radiance+=source.power.rgb*(albedo+(.026/width)*spec*spec)*(cone*falloff*falloff*max(0.,dot(n,l))/(1.+r2)); continue; } let h=normalize(l+v); let nh=clamp(dot(n,h),0.,1.); let nl=max(.0,dot(n,l)); let radius2=select(select(.026,.0072,source.power.w>0.),.42,source.axis.w>0.&&source.power.b>source.power.r); let variance=min(1.,alpha2+radius2/(.5+r2)); let b=1.+nh*nh*(variance-1.); let D=variance/(pi*b*b); let F=.04+.96*pow(1.-clamp(dot(v,h),0.,1.),5.); let glossy=D*F/(4.*mix(nv,1.,k)*mix(nl,1.,k)); radiance+=source.power.rgb*cone*(albedo+glossy)*(falloff*falloff*nl/(1.+r2)); } return radiance; } fn mirrorLevel()->f32{ if(inhabited&&f.eye.x>23900.){return 1.5;} return select(13.,f.lake.z,distance(f.eye.xz,f.lake.xy)<10000.); } fn trackDistance()->f32{ let across=32.-abs(f.eye.x-16000.); let along=min(f.eye.z+220.,617.-f.eye.z); return min(min(across,along),78.+f.eye.z*.088-f.eye.y); } fn overTracks()->bool{return trackDistance()>0.;} fn mirrorRelative(p:vec3f)->vec3f{ if(overTracks()){ let normal=vec3f(0.,1.,-.088); let height=dot(f.eye.xyz,normal)-56.13; return p-normal*(2.*(dot(p,normal)+height)/dot(normal,normal)); } return vec3f(p.x,2.*(mirrorLevel()-f.eye.y)-p.y,p.z); } fn rayDistance(pixel:vec2i,depth:texture_depth_2d)->f32{ let d=ray((vec2f(pixel)+.5)/f.size.xy); let z=textureLoad(depth,pixel,0); return min(65000.,f.projection[3].z/max(.000001,z*dot(d,cross(f.up.xyz,f.right.xyz)))); } fn previousLight(image:texture_2d<f32>,pixel:vec2f,relative:vec3f)->vec4f{ let tile=vec2u(pixel)/16u; if(f.cameraShift.w<0.){return vec4f(0.);} let schedule=u32(f.cameraShift.w); let phase=schedule&7u; let key=tile.x+2u*tile.y; if((key&7u)==phase || (schedule<8u && (key&3u)==(phase&3u) && dot(relative,relative)<225.)){return vec4f(0.);} let point=relative+f.cameraShift.xyz; let clip=f.priorView*vec4f(point,1.); if(clip.w<=0.){return vec4f(0.);} let uv=clip.xy/clip.w*vec2f(.5,-.5)+.5; if(any(abs(uv-.5)>vec2f(.4999))){return vec4f(0.);} let sample=textureSampleLevel(image,clampS,uv,0.); let expected=length(point); let tolerance=.0013*expected; if(abs(expected-sample.a)>tolerance){ let texel=uv*vec2f(textureDimensions(image))-.5; let t=fract(texel); let weights=vec4f((1.-t.x)*t.y,t.x*t.y,t.x*(1.-t.y),(1.-t.x)*(1.-t.y)); let depths=textureGather(3,image,clampS,uv); let valid=select(vec4f(0.),weights,abs(depths-expected)<vec4f(tolerance)); let best=max(max(valid.x,valid.y),max(valid.z,valid.w)); if(best<.18){return vec4f(0.);} let upper=select(vec2i(0,0),vec2i(1,0),valid.z==best); let lower=select(vec2i(0,1),vec2i(1,1),valid.y==best); let offset=select(upper,lower,max(valid.x,valid.y)==best); let closest=textureLoad(image,vec2i(floor(texel))+offset,0); if(abs(expected-closest.a)>tolerance){return vec4f(0.);} return vec4f(closest.rgb,min(length(relative),65000.)); } return vec4f(sample.rgb,min(length(relative),65000.)); } `,Pu=`@group(1) @binding(0) var result:texture_storage_2d<rgba16float,write>; @compute @workgroup_size(8,8) fn scatter(@builtin(global_invocation_id) id:vec3u){ let uv=(vec2f(id.xy)+.5)/vec2f(textureDimensions(result)); let a=(uv.x-.5)*tau; let y=max(.003,vaultElevation(id.y,textureDimensions(result).y)); let d=vec3f(cos(a)*sqrt(1.-y*y),y,sin(a)*sqrt(1.-y*y)); let mu=dot(d,f.sun.xyz); let pr=.059683*(1.+mu*mu); let g=.78; let pm=.07958*(1.-g*g)/pow(1.+g*g-2.*g*mu,1.5); let r=6360000.; let len=min(520000.,sqrt(r*r*y*y+2.*r*78000.)-r*y); let beta=vec3f(5.8,13.5,33.1)*.000001; var trans=vec3f(1.); var col=vec3f(0.); for(var i=0;i<36;i++){ let u=(f32(i)+.5)/36.; let t=len*u*u; let dt=len*2.*u/36.; let h=max(0.,f.eye.y+t*(y+t/(2.*r))); let slope=f.sun.y+t/r*mu; let sunlit=smoothstep(-.012,.013,slope+sqrt(2.*h/r)); let rayleigh=beta*exp(-h/8000.); let mie=.000018*exp(-h/1550.); let ozone=vec3f(.65,1.88,.085)*.000001*max(0.,1.-abs(h-25000.)/15000.); let scatterLight=rayleigh+mie*1.1+ozone; let solar=exp(-((rayleigh*8000.+mie*1650.)/sqrt(pow(max(0.,slope),2.)+.0011)+vec3f(.009,.024,.001)/max(.12,slope))); let extinction=exp(-scatterLight*dt); col+=trans*(1.-extinction)/scatterLight*(pr*rayleigh+pm*mie)*solar*sunlit; trans*=extinction; } let night=vec3f(.009,.021,.045)*(.48+.52*max(0.,dot(d,f.moon.xyz)))*(1.+2.5*exp(-abs(y)*7.)); let glow=vec3f(1.52,.37,.102)*exp(-abs(y)*10.-abs(f.sun.y+.056)*27.)*(.14+pow(max(mu,0.),4.)); let horizon=smoothstep(.015,.49,y); let twilight=exp(-abs(f.sun.y-.021)*14.)*smoothstep(-.126,-.047,f.sun.y); let belt=vec3f(.94,.23,.109)*twilight*exp(-abs(y-.09)*7.6)*(.18+.58*pow(max(0.,mu),3.)); let gradient=mix(vec3f(4.6,7.1,11.),vec3f(3.,5.6,11.8),horizon); textureStore(result,id.xy,vec4f(col*gradient+glow+belt+night,1.)); } `,Fu=`@group(1) @binding(0) var outMap:texture_storage_2d<rgba8unorm,write>; @compute @workgroup_size(8,8) fn shadow(@builtin(global_invocation_id) id:vec3u){ terrainShadow(id.xy,lightDir()); } @group(1) @binding(1) var<uniform> forecast:array<vec4f,2>; @compute @workgroup_size(8,8) fn shadowStrip(@builtin(global_invocation_id) id:vec3u){ let pixel=id.xy+vec2u(0u,u32(forecast[0].w)); terrainShadow(pixel,keyLight(forecast[0].xyz,forecast[1].xyz)); } fn terrainShadow(pixel:vec2u,l:vec3f){ let p=((vec2f(pixel)+.5)/vec2f(textureDimensions(outMap))-.5)*extent; let h=wide(p); var horizon=-1.; var ceiling=-32.; var distance=20.*worldScale; for(var i=0;i<44;i++){ let v=wide(p+l.xz*distance); ceiling=max(ceiling,v-l.y*distance); horizon=max(horizon,(v-h-6.*worldScale)/distance); distance=distance*1.141+6.; } var concave=0.; for(var i=0;i<6;i++){ let a=f32(i)*pi/3.; let dir=vec2f(cos(a),sin(a)); let angle=max((wide(p+dir*80.)-h)/80.,(wide(p+dir*610.)-h)/610.); concave+=clamp(angle,-.5,1.)/6.; } let packed=clamp(round((ceiling+32.)*16.),0.,65535.); textureStore(outMap,pixel,vec4f(smoothstep(-.014,.023,l.y-horizon),.56+concave,fract(packed/256.)*256./255.,floor(packed/256.)/255.)); } `,Iu=` @group(0) @binding(23) var<storage,read> streetData:array<vec4f>; fn foundationShade(p:vec3f,d:f32)->f32{ if(d>=205.){return 0.;} let cell=vec2u(floor(p.xz/32.)-floor(f.eye.xz/32.)+8.); let info=streetData[cell.x+16u*cell.y]; var shade=0.; for(var j=0u;j<u32(info.w);j++){ let index=u32(info.z)+3u*j; let pose=streetData[index]; let size=streetData[index+1u]; let drop=size.z-p.y; if(drop<-.45||drop>26.){continue;} let delta=p.xz-pose.xy; let local=vec2f(delta.x*pose.z-delta.y*pose.w,dot(delta,pose.wz)); let gap=abs(local)-size.xy; if(max(gap.x,gap.y)>10.){continue;} let trim=streetData[index+2u]; let outside=max(gap-trim.x,vec2f(0.)); let edge=select(length(outside),max(0.,length(delta)-size.x-trim.x),size.w<0.); let reach=clamp(.27*size.x,1.45,5.5); let broad=.26*(1.-smoothstep(0.,reach,edge)); var tight=.45*exp2(-5.2*edge); if(trim.y>0.){ let steps=vec2f(abs(local.x)-trim.y,abs(local.y-size.y-.5*trim.z)-.5*trim.z); tight=max(tight,.49*exp2(-6.5*length(max(steps,vec2f(0.))))); } let level=smoothstep(-.45,.18,drop)*(1.-smoothstep(9.,26.,drop)); shade=max(shade,(broad+tight)*level); } return shade*(1.-smoothstep(125.,205.,d)); } fn groundGrain(p:vec2f,dx:vec2f,dy:vec2f)->vec3f{ let span=max(length(dx),length(dy)); if(span>=.064){return vec3f(0.,0.,1.);} let rotate=mat2x2f(.8,.6,-.6,.8); let uv=rotate*p*1.67; let u=rotate*dx*1.67; let v=rotate*dy*1.67; let slope=transpose(rotate)*(textureSampleGrad(stone,wrapS,uv,1,u,v).rg*2.-1.); let mineral=textureSampleGrad(stone,wrapS,uv,0,u,v).g; let grit=(noise(p*127.)-.5)*(1.-smoothstep(.0015,.007,span)); let inclusion=noise(rotate*p*33.); let flecks=(smoothstep(.72,.84,inclusion)-smoothstep(.72,.84,1.-inclusion)) *(1.-smoothstep(.004,.022,span)); let strength=1.-smoothstep(.012,.064,span); return vec3f(slope*strength,1.+strength*(clamp(mineral-.46,-.32,.32)*.78+grit*.57+flecks*.22)); } `,Lu=`@group(0) @binding(10) var grades:texture_2d<u32>; struct Surface{ @builtin(position) screen:vec4f, @location(0) world:vec3f, } fn glacier(p:vec2f)->vec2f{ if(polar){return vec2f(0.);} let axis=p.x+2120.-.27*(p.y+7200.)+145.*sin((p.y+7650.)/427.); let width=870.+120.*sin(p.y/370.); let along=smoothstep(-9200.,-8360.,p.y)*(1.-smoothstep(-6800.,-6020.,p.y)); let field=along*(1.-smoothstep(.73,1.,abs(axis)/width)); if(field<.001){return vec2f(0.);} let shear=p.y-.00031*axis*axis+noise(p/62.)*28.+noise(p/17.)*5.; let bands=vec2f(axis*.021,shear*.092); let cracks=1.-smoothstep(.01,.098,abs(noise(bands)+.25*(noise(p*.33)-.5)-.48)); let stretch=smoothstep(.48,.72,fb(p/125.))*smoothstep(.21,.64,noise(p/19.)); return vec2f(field,field*cracks*stretch); } @group(0) @binding(13) var mirrors:texture_2d<f32>; @group(0) @binding(16) var routes:texture_2d<f32>; @group(0) @binding(17) var routeIndex:texture_2d<u32>; @group(0) @binding(24) var<storage,read> roots:array<vec4f>; fn treeWell(p:vec2f)->vec3f{ let grid=roots[0]; let index=floor((p-grid.xy)/grid.z); let span=roots[1u+u32(index.x+grid.w*index.y)]; var shelter=0.; var slope=vec2f(0.); for(var j=0u;j<u32(span.y);j++){ let src=roots[u32(span.x)+j]; let v=(p-src.xy)*src.z; let r2=dot(v,v); if(r2>1.){continue;} let r=sqrt(r2); let weight=1.-r2; shelter+=weight*weight*(.41+.55*exp(-46.*r2)); let ring=r-.54; slope+=v/max(.025,r)*(.88*ring*exp(-19.*ring*ring)-.99*r*exp(-11.*r2)); } return vec3f(slope,min(1.,shelter)); } fn shoreOcclusion(p:vec2f)->f32{ let grid=roots[0]; let index=floor((p-grid.xy)/grid.z); let span=roots[1u+u32(index.x+grid.w*index.y)].zw; var shade=0.; for(var j=0u;j<u32(span.y);j++){ let src=roots[u32(span.x)+j]; let v=(p-src.xy)*src.z; let axis=vec2f(sin(src.w),cos(src.w)); let r2=dot(v,v)+.74*pow(abs(dot(v,axis)),2.); let w=max(0.,1.-r2); shade+=w*w; } return min(1.,shade); } struct Street{ edge:f32,side:f32,chain:f32,width:f32,path:f32, } fn streetsAt(p:vec2f,distant:bool)->Street{ let size=select(32.,64.,distant); let width=select(16u,32u,distant); let cell=vec2u(floor(p/size)-floor(f.eye.xz/size)+f32(width/2u)); let info=streetData[select(0u,256u,distant)+cell.x+width*cell.y]; var road=Street(-20.,0.,0.,0.,-20.); for(var j=0u;j<u32(info.y);j++){ let index=u32(info.x)+2u*j; let ends=streetData[index]; let params=streetData[index+1u]; let dir=(ends.zw-ends.xy)*params.z; let d=p-ends.xy; let t=clamp(dot(d,dir),0.,1./params.z); let inset=params.x-length(d-dir*t); if(params.w>.5){road.path=max(road.path,inset);} else if(inset>road.edge){ road.edge=inset;road.width=params.x; road.side=dot(d,vec2f(-dir.y,dir.x)); road.chain=params.y+t; } } return road; } struct Pavers{ color:vec3f, normal:vec3f, rough:f32, weight:f32, cover:f32, } fn roadSnow(pack:f32,bed:f32)->f32{ return smoothstep(.49,.87,pack*bed); } fn pavement(p:vec2f,r:Street,warm:f32,aa:f32,rock:vec3f,drift:vec2f,grain:f32)->Pavers{ let mask=smoothstep(-aa,aa,max(r.edge,r.path)); let street=step(.01,r.edge); let kerb=mix(.73,1.76,smoothstep(3.2,6.6,r.width)); let sidewalk=1.-smoothstep(kerb-aa,kerb+aa,r.edge); let verge=1.-smoothstep(.03,.27,abs(r.edge-kerb)); let gutter=1.-smoothstep(.05,.24,abs(r.edge-kerb-.22)); let tile=mix(vec2f(3.8,6.1),vec2f(1.94,2.78),sidewalk); let course=stoneCourse(p,tile,aa); let worn=course.wear; let tone=course.tone; let granite=mix(vec3f(.117,.122,.132),vec3f(.26,.23,.198),sidewalk); var stone=granite*(.34+rock)*tone*(1.-.64*course.mortar); stone*=1.-gutter*.65; stone+=vec3f(.185,.158,.114)*verge*(.4+.6*tone); let stripe=1.-smoothstep(.023,.052+aa,abs(r.edge-kerb-.48)); let dash=1.-smoothstep(.044,.07+aa,abs(r.side)); let paint=max(stripe*.73,dash*(1.-smoothstep(1.9,2.+aa,r.chain%4.8)))*smoothstep(4.,6.,r.width)*street; stone=mix(stone,vec3f(.78,.652,.394),paint*(.48+.42*worn)); let pack=1.-warm; let q=mat2x2f(.8,.6,-.6,.8)*p; let fleck=(noise(q*13.7)-.5)*(1.-smoothstep(.009,.036,aa)); let grit=(noise(p*5.1+drift*.22)-.5)*(1.-smoothstep(.027,.09,aa)); let streak=(noise(vec2f(r.side*8.7,r.chain*.71)+grit*.4)-.5) *(1.-smoothstep(.021,.071,aa))*street; let crust=.034*(noise(q*1.62+grit*.56)-.5)+.052*grit+.085*fleck +.051*streak+.045*(worn-.5)+.026*drift.x; let pores=.23*(1.-grain)+.09*(rock.g-.5); let track=abs(r.side)-max(1.,.48*r.width); let tyre=exp(-5.*track*track); let bank=.32*(1.-smoothstep(.01,.36,abs(r.edge))); let bed=.618+.24*sidewalk+.16*gutter+bank-.163*tyre-.042*paint; let snow=roadSnow(pack*(.81+.19*street),bed+crust+pores+.047*course.mortar); let ice=snowWhite*(.955+.055*drift.y+.06*fleck); let moisture=mix(.83*noise(p*.32),.26+.29*noise(q*.47)+.21*grit,pack); let wet=smoothstep(.14,.84,moisture+.23*gutter+.16*tyre+.17*pack); let albedo=mix(stone*(1.-wet*.39),ice,snow); let bump=course.tilt*(1.-snow)+drift*(.095+.18*snow); return Pavers(albedo,vec3f(bump.x,0.,bump.y),mix(.75,.23,wet*(1.-snow)),mask,snow); } fn pathMask(p:vec2f)->f32{ let q=p/1024.; let page=textureLoad(routeIndex,vec2i(floor(q))+vec2i(64,48),0).r; let off=vec2f(f32(page%16u),f32(page/16u))*258.+1.; return textureSampleLevel(routes,clampS,(off+fract(q)*256.)/vec2f(textureDimensions(routes)),0.).r; } fn littoral(p:vec2f)->vec4f{ let u=p.x-27800.; let w=p.y+7500.; let front=27800.+6400.*smoothstep(480.,3880.,abs(w))+18800.*smoothstep(-2300.,4900.,p.y) +(321.*sin(.0023*w)+156.*sin(.009*w))*smoothstep(0.,520.,abs(w)) +13.*sin(.041*w)+2.9*sin(.165*w)+.47*sin(.48*w); let shore=p.x-front; var pack=1e5; var rock=1e5; if(max(abs(u),abs(w))<490.){ let tooth=.48*sin(.41*u+.33*w)+.27*sin(.93*w)+1.96*sin(.087*u-.117*w)+1.43*sin(.171*u+.082*w); let fast=length(vec2f((u-9.)*.74,w-64.))-37.+tooth; let floe=length(vec2f((u-106.)*.91,w-48.))-28.+tooth; let hole=length(vec2f(u-102.,w-49.))-3.2; pack=min(fast,max(floe,-hole)); rock=min(min(length(vec2f((u-124.)*.64,w+59.))-35.,length(vec2f(u-203.,(w+28.)*.66))-21.),length(vec2f(u-59.,w+94.))-14.)+tooth; } let ridge=3.+.87*sin(.021*p.y+.038*p.x)+.56*sin(.08*p.y-.049*p.x); let edge=smoothstep(23100.,26500.,p.x); let dry=max(0.,min(-shore*.134,ridge+min(33.,-shore*.011)))*edge; let top=max(dry,max(clamp(-rock*.49,0.,13.),.69*smoothstep(0.,3.4,-pack))); return vec4f(1.5*edge+top,smoothstep(-1.190476,1.190476,min(shore,min(rock,pack))),pack,rock); } fn ground(p:vec2f,d:f32)->f32{ let excess=max(abs(p.x)-16000.,abs(p.y)-12000.); var h=0.; var cityWeight=0.; var lakeWeight=0.; if(inhabited){ let uv=streetUV(p); let edge=min(uv,1.-uv); cityWeight=smoothstep(.001,.055,min(edge.x,edge.y)); if(cityWeight<1.){ let uv2=lakeUV(p); let limit=min(uv2,1.-uv2); lakeWeight=smoothstep(.001,.035,min(limit.x,limit.y)); if(lakeWeight<1.){h=elevation(p,d);} if(lakeWeight>0.){h=mix(h,decode(textureSampleLevel(thaw,clampS,uv2,0.).rg),lakeWeight);} } if(cityWeight>0.){h=mix(h,decode(textureSampleLevel(garden,clampS,uv,0.).rg),cityWeight);} }else{h=elevation(p,d);} if(polar){ if(inhabited&&p.x>23100.){h=max(h,littoral(p).x);} let border=max(abs(p.x)-65500.,abs(p.y)-49100.); return max(0.,h*(1.-smoothstep(0.,7500.,border))); } if(excess>0.){ let q=vec2f(p.x+p.y*.32,p.y-p.x*.28); let r=abs(fract(q/vec2f(20800.,13200.)+.36)-.5)*2.; let backdrop=wide(r*vec2f(9800.,6420.)-vec2f(4900.,9150.)); let inland=smoothstep(-16700.,-12100.,p.x)*(1.-smoothstep(7200.,11200.,p.y)); h=mix(h,backdrop*(.76+.46*noise(p*.0003))*inland,smoothstep(0.,2450.,excess)); } return max(0.,h-.86*glacier(p).y*(1.-smoothstep(740.,1700.,d))); } fn preparedGround(p:vec2f,d:f32)->f32{ var h=ground(p,d); if(inhabited&&d<210.){ let cell=vec2u(floor(p/32.)-floor(f.eye.xz/32.)+8.); let info=streetData[cell.x+16u*cell.y]; for(var j=0u;j<u32(info.w);j++){ let index=u32(info.z)+j*3u; let pose=streetData[index]; let size=streetData[index+1u]; let v=p-pose.xy; let gap=abs(vec2f(v.x*pose.z-v.y*pose.w,dot(v,pose.wz)))-size.xy; let edge=select(max(gap.x,gap.y),length(v)-size.x,size.w<0.); if(size.w>0.){ let apron=max(abs(v.x*pose.z-v.y*pose.w)-1.7,abs(dot(v,pose.wz)-size.y-size.w)-2.2); h=mix(h,size.z-.57,(1.-smoothstep(0.,4.,apron))*(1.-smoothstep(165.,210.,d))); } h=mix(h,min(h,size.z-.31),(1.-smoothstep(1.5,5.,edge))*(1.-smoothstep(165.,210.,d))); } } return h; } fn terrainPoint(u:vec2f,stepSize:f32)->vec2f{ let grid=u-floor(f.eye.xz/stepSize); let rim=smoothstep(.72,.97,max(abs(grid.x),abs(grid.y))/f.size.z); return (u-fract(u*.5)*2.*rim)*stepSize; } @vertex fn relief(@builtin(vertex_index) i:u32,@builtin(instance_index) level:u32)->Surface{ let n=f.size.z;let stride=u32(n)*2u+1u; let grid=vec2f(f32(i%stride),f32(i/stride))-n; let stepSize=f.size.w*exp2(f32(level)); let u=floor(f.eye.xz/stepSize)+grid; let p=terrainPoint(u,stepSize); let d=distance(f.eye.xz,p); let pos=vec3f(p.x,preparedGround(p,d),p.y); return Surface(f.projection*vec4f(pos-f.eye.xyz,1.),pos); } fn material(p:vec3f,w:vec3f,i:i32,x:vec3f,y:vec3f)->vec3f{ return textureSampleGrad(stone,wrapS,p.zy,i,x.zy,y.zy).rgb*w.x+textureSampleGrad(stone,wrapS,p.xz,i,x.xz,y.xz).rgb*w.y+textureSampleGrad(stone,wrapS,p.xy,i,x.xy,y.xy).rgb*w.z; } fn lakeSlope(p:vec2f,footprint:f32)->vec3f{ let t=f.eye.w; let axis=vec2f(.389,.921); let q=vec2f(dot(p,axis),dot(p,vec2f(-axis.y,axis.x))); let gust=noise(q*.022-vec2f(t*.058,.0)); let energy=(.73+gust*.62)*(1.+f.settings.y*.66); let long=noise(q*vec2f(.22,.105)-vec2f(t*.445,t*.083))-.5; let across=noise(q*vec2f(.51,.21)-vec2f(t*.73,-t*.081))-.5; let reach=1.-smoothstep(.25,2.4,footprint); let packet=vec2f(q.x+.46*long,q.y+.57*across); let flutter=noise(packet*vec2f(2.74,.93)-vec2f(t*2.02,t*.19))-.5; let side=noise(packet*vec2f(.75,1.45)-vec2f(t*.83,-t*.36))-.5; let fine=1.-smoothstep(.053,.51,footprint); let slope=axis*(.036*long+.052*across*reach+.073*flutter*fine) +vec2f(-axis.y,axis.x)*(.024*across*reach+.046*side*fine); return vec3f(slope*energy,(1.-.41*reach-.59*fine)*energy); } fn waterProjection(d:vec3f)->vec2f{ let reflected=d*vec3f(1.,-1.,1.); let front=max(.18,dot(reflected,f.forward.xyz)); return vec2f(dot(reflected,f.right.xyz),-dot(reflected,f.up.xyz))/(2.*front*vec2f(f.right.w,f.up.w)); } fn meadowNoise(p:vec2f)->f32{ let ij=bitcast<vec2u>(vec2i(floor(p))); let step=vec2u(374761393u,668265263u); var n=vec4u(ij.x*step.x+ij.y*step.y)+vec4u(0u,step.x,step.y,step.x+step.y); n=(n^(n>>vec4u(13u)))*1274126177u; let value=vec4f(n^(n>>vec4u(16u)))/4294967296.; let t=fract(p);let f=t*t*(3.-2.*t); let row=mix(value.xy,value.zw,f.y); return mix(row.x,row.y,f.x); } fn meadowGrain(p:vec2f,footprint:f32,blend:f32)->vec3f{ let lod=max(0.,log2(footprint*f32(textureDimensions(stone).x)*.78)); let other=mat2x2f(.693,.957,-.957,.693)*p; let a=textureSampleLevel(stone,wrapS,p,0,lod).rgb; let b=textureSampleLevel(stone,wrapS,other,0,lod+.24).rgb; return mix(a,b,.16+.68*blend); } fn shallows(color:vec3f,p:vec2f,incident:vec3f,wave:vec3f,light:vec3f,pixel:f32)->vec3f{ let point=p-f.shoal.xy; let ray=refract(incident,wave,.751); let slope=ray.xz/max(.45,-ray.y); var sea=color; let aa=clamp(pixel,.002,.046); let dark=1.-smoothstep(-.14,.04,f.sun.y); for(var group=0;group<4;group++){ let box=f.schools[group]; if(any(point<box.xy-1.6)||any(point>box.zw+1.6)){continue;} for(var j=group*8;j<group*8+8&&j<i32(abs(f.shoal.z));j++){ let fish=f.whitefish[j]; let delta=point-fish.xy+slope*fish.z; if(dot(delta,delta)>.31||fish.z>1.48){continue;} let axis=vec2f(sin(fish.w),-cos(fish.w)); let wake=length(delta+axis*.126); let ring=pow(max(0.,cos(wake*47.-f.shelf.y*tau*2.+f32(j)*1.51)),5.); sea+=vec3f(.03,.083,.101)*ring*(1.-smoothstep(.16,.33,fish.z))*(1.-smoothstep(.08,.5,wake)); let t=f.shoal.w+f32(j)*1.73; let size=.88+.22*fract(f32(j)*.389); let x=dot(delta,axis)/size; let y=dot(delta,vec2f(-axis.y,axis.x))/size+.059*sin(t+x*8.)*smoothstep(.046,.27,-x); let body=length(vec2f(x-.025,y*3.44))-.191; let tail=max(abs(x+.209)-.063,abs(y)-.025+.49*(x+.152)); let fin=max(abs(x+.028-.084*(.1-abs(y))*11.)-.038,abs(y)-.096); let shape=min(body,min(tail,fin)); let mask=1.-smoothstep(-aa,aa,shape); let fade=1.-smoothstep(.22,1.47,fish.z); let lightline=exp(-abs(y-.018)*112.); let shine=pow(max(0.,sin(19.*x+t)),4.); let eye=1.-smoothstep(.006,.012+aa,length(vec2f(x-.136,abs(y)-.026))); let scales=mix(vec3f(.078,.26,.279),vec3f(.91,.96,.84),lightline+.31*shine); let glow=vec3f(.04,.86,.74)*dark*(.04+.43*lightline+.38*eye); let ink=scales*(light+vec3f(.21))*(1.-.98*eye)+glow; sea=mix(sea,ink,fade*mask); sea+=dark*vec3f(.01,.23,.224)*exp(-15.*max(shape,0.))*fade; } } return sea; } fn pressureSeam(p:vec2f)->f32{ let q=p*.164+.018*vec2f(noise(p*1.32),noise(p*.79))+.003*noise(p*6.); let lattice=floor(q); var near=vec2f(20.); for(var i=-1;i<=1;i++){ for(var j=-1;j<=1;j++){ let cell=lattice+vec2f(f32(i),f32(j)); let delta=cell-q+.16+.68*vec2f(hash(cell),hash(cell+37.)); let d=dot(delta,delta); near=vec2f(min(near.x,d),min(near.y,max(near.x,d))); } } let d=sqrt(near); return d.y-d.x; } fn woodlandPowder(p:vec2f,dx:vec2f,dy:vec2f,span:f32)->f32{ let turn=mat2x2f(.894,.448,-.448,.894); let q=turn*p; let u=turn*dx; let v=turn*dy; let crust=textureSampleGrad(stone,wrapS,q*.117,3,u*.117,v*.117).rg*2.-1.; let fine=textureSampleGrad(stone,wrapS,p*.69,3,dx*.69,dy*.69).rg*2.-1.; let facets=dot(crust,vec2f(.34,-.28))+dot(fine,vec2f(.46,.59)); let ripple=powderSlope(q*vec2f(3.2,5.7)+crust*.28); let lip=(dot(ripple.xy,vec2f(.18,-.12))+.12*ripple.z)*(1.-smoothstep(.055,.17,span)); var grain=0.; if(span<.032){ let flakes=powderSlope(q*26.7+fine*.43); grain=dot(flakes,vec3f(.16,-.13,.23))*(1.-smoothstep(.008,.032,span)); if(span<.009){ grain+=(noise(p*84.+flakes.z*.6)-.5)*.42*(1.-smoothstep(.003,.009,span)); } } return clamp(facets+lip*.75+grain,-.31,.32); } fn aerialPowder(p:vec2f,dx:vec2f,dy:vec2f)->f32{ let rot=mat2x2f(.6,-.8,.8,.6); let broad=textureSampleGrad(stone,wrapS,p/113.,3,dx/113.,dy/113.).rg*2.-1.; let ridges=textureSampleGrad(stone,wrapS,rot*p/36.,3,rot*dx/36.,rot*dy/36.).rg*2.-1.; let slope=broad*.42+transpose(rot)*ridges*.79; return clamp(dot(slope,vec2f(.86,-.78)),-.15,.21); } override distantRelief:bool=false; @fragment fn mountain(v:Surface)->@location(0) vec4f{ let P=v.world; let p=P.xz; let d=distance(p,f.eye.xz); let D=distance(P,f.eye.xyz); let px=dpdx(P);let py=dpdy(P); let dx=px.xz;let dy=py.xz; if(fastSurface){ let prior=previousLight(mirrors,v.screen.xy,P-f.eye.xyz); if(prior.a>0.){return prior;} } let s=worldScale*mix(1.6,7.,smoothstep(800.,2250.,d/worldScale))+min(24.,D*.00045); let e=vec2f(s,0.); let l=ground(p-e,d);let r=ground(p+e,d); let a=ground(p-e.yx,d);let b=ground(p+e.yx,d); let h=ground(p,d); let macroN=normalize(vec3f(l-r,2.*s,a-b)); let ao=clamp((l+r+a+b-4.*h)/s,-1.,1.); let footprint=max(length(dx),length(dy)); var farColor=vec3f(0.); var farWeight=0.; let reliefMix=smoothstep(62.,155.,D); if(distantRelief&&reliefMix>0.&&p.x<23100.){ let land=climate(p); if(land.a<=.001){ let map=textureSampleLevel(streetscape,clampS,streetUV(p),0.); let atlas=textureSampleLevel(shade,clampS,p/extent+.5,0.).rg; let occ=visibility(P); let sun=beam()+vec3f(.09,.145,.23)*(1.-daylight()); let ambient=mix(vec3f(.018,.038,.075),vec3f(.124,.222,.401),daylight()); let open=clamp(1.-.91*(atlas.g-.49)-max(ao,0.)*.33,.13,1.15); let skyLevel=(ambient*(.51+.49*macroN.y)+sun*.044)*open*(.57+.43*occ); let grain=textureSampleGrad(stone,wrapS,p/63.,0,dx/63.,dy/63.).r; let drift=noise(p/94.+P.y*.012); let snow=smoothstep(.715,.88,macroN.y+.105*ao+.24*(drift-.48)+.33*(grain-.47)+.000052*(P.y-1200.)); let rock=vec3f(.116,.103,.104)*(.37+1.47*grain); let white=snowWhite*(.932+.065*grain+.07*drift); let cold=snowLoad(P,land.b); let soil=mix(vec3f(.035,.092,.043),vec3f(.214,.286,.081),smoothstep(.24,.81,noise(p/41.))); let stand=smoothstep(.16,.87,land.r*(.53+noise(p/19.))+.23*(grain-.5)); let trees=stand*(.105+.77*smoothstep(1072.,1650.,d)); if(D>170.||macroN.y<=.79){ let sunlight=sun*atlas.x*deckLight(P)*max(0.,dot(macroN,lightDir()))*occ; let natural=mix(mix(soil,mix(rock,white,snow),cold),vec3f(.026,.077,.056),trees*(1.-.73*grain)); let road=mix(vec3f(.078,.081,.088),snowWhite*.955,roadSnow(cold,.60)); let paving=smoothstep(.09,.82,max(map.r,pathMask(p))); farColor=mix(natural,road,paving)*(skyLevel+sunlight)*(1.-map.b*(.82-.42*paving)); } if(D<300.&&macroN.y>.79){ let lane=streetsAt(p,D>=205.); let aa=clamp(.53*footprint,.002,.19); let rockSample=textureSampleGrad(stone,wrapS,p*.61,0,dx*.61,dy*.61).rgb; let wind=textureSampleGrad(stone,wrapS,p/4.,3,dx/4.,dy/4.).rg*2.-1.; let micro=groundGrain(p,dx,dy); let turf=soil*(1.-stand*.62); var base=mix(turf,white,cold)*micro.z; var powder=cold; var n=normalize(macroN+vec3f(wind.x,0.,wind.y)*.24); var rough=.78; if(max(lane.edge,lane.path)>-aa){ let mat=pavement(p,lane,1.-cold,aa,rockSample,wind,micro.z); n=normalize(n+mat.normal); base=mix(base,mat.color,mat.weight); powder=mix(powder,mat.cover,mat.weight); rough=mix(rough,mat.rough,mat.weight); } let vEye=normalize(f.eye.xyz-P); let fault=thermalFault(P).y; base=mix(base,snowWhite,max(0.,fault)); base*=1.-.72*max(0.,-fault); let mark=residue(P,n,vec3f(1e7),vEye,footprint); base=mix(base,mark.pigment.rgb,mark.pigment.a); powder=powder*(1.-mark.pigment.a)+mark.powder; let sunRay=sun*atlas.x*deckLight(P)*occ; var color=base*(skyLevel+sunRay*max(0.,dot(n,lightDir())))*(1.-.36*map.b); color+=localLight(P,n,base,rough)+mark.glint*crystalLight(n,sunRay); color=finishSnow(color,p,n,vEye,footprint,sunRay,powder); if(D<80.){color=trafficGround(P,color,base);} if(D<30.){color*=footContact(P);} if(D<205.){color*=1.-foundationShade(P,D)*vec3f(1.,.95,.87);} if(D<88.){color*=1.-treeWell(p).z*(1.-smoothstep(61.,88.,D));} farColor=mix(color,farColor,smoothstep(170.,300.,D)); farWeight=smoothstep(.79,.95,macroN.y); } farWeight=reliefMix*max(farWeight,smoothstep(230.,420.,D)); if(farWeight>=1.){return vec4f(farColor,min(D,65000.));} } } let weights=pow(abs(macroN),vec3f(4.)); let w=weights/dot(weights,vec3f(1.)); let band=P.y+.26*P.x+.17*P.z+9.*noise(p/67.)+1.7*noise(p/13.); let strataUV=vec2f(P.x-P.z*.83,band*2.7); let plate=noise(strataUV/35.)*.52+noise(strataUV/15.)*.31+noise(strataUV/7.)*.17; let fractures=fb(vec2f(P.z+.75*P.x,band*.7)/29.); let ledge=plate*.69+fractures*.31; let grain=material(P/19.,w,0,px/19.,py/19.); let blocks=material((P+vec3f(0.,P.x*.16+P.z*.28,0.))/213.,w,0,(px+vec3f(0.,px.x*.16+px.z*.28,0.))/213.,(py+vec3f(0.,py.x*.16+py.z*.28,0.))/213.); let norm=material(P/19.,w,1,px/19.,py/19.)*2.-1.; let crag=material(P/117.,w,1,px/117.,py/117.)*2.-1.; let dust=textureSampleGrad(stone,wrapS,p/4.,2,dx/4.,dy/4.).rgb; let wind=textureSampleGrad(stone,wrapS,p/4.,3,dx/4.,dy/4.).rg*2.-1.; let strata=dot(grain*.63+blocks*.37,vec3f(.333)); let drift=fb(p/94.+P.y*.012); let stain=fb(p/417.); let roughness=1.-smoothstep(.45,.88,macroN.y); let rockNormal=vec3f(crag.x+fractures-.5,(ledge-.5)*2.55+crag.y,crag.y); let N=normalize(macroN+rockNormal*roughness*.68); let cover=mix(macroN.y,N.y,.55)+.105*ao+.24*(drift-.48)+.1*(stain-.5)+.57*(strata-.47)+.39*(plate-.5)*roughness+.000052*(P.y-1200.); let settled=smoothstep(.91,.976,macroN.y); let snow=select(smoothstep(.62,.763,cover),max(settled,smoothstep(.749,.865,cover)),polar); let stoneColor=mix(vec3f(.064,.069,.078),vec3f(.193,.155,.132),stain)*pow(max(.08,strata*2.18),2.45)*clamp(.89+(ledge-.5)*2.52,.23,1.6); let snowColor=snowWhite*(.95+dust.r*.065)*(.965+.07*drift); let flow=glacier(p); let fissure=flow.y*(1.-smoothstep(950.,3050.,D)); let oldIce=vec3f(.26,.54,.67)*(.74+.46*grain.r); var albedo=mix(mix(stoneColor,oldIce,flow.x),snowColor,snow*(1.-fissure*.74)); var pack=0.; if(polar&&P.y<180.){ let shape=abs(wide(p+vec2f(80,0))-P.y)+abs(wide(p-vec2f(80,0))-P.y)+abs(wide(p+vec2f(0,80))-P.y)+abs(wide(p-vec2f(0,80))-P.y); let level=1.-smoothstep(1.6,5.,shape); let strip=fb((p+fb(p/300.)*160.)*vec2f(.002,.009)); let patchy=smoothstep(.14,.78,strip+.54*(stain-.5)); pack=level*(1.-smoothstep(90.,180.,P.y))*(.87-.52*patchy); let iceTint=mix(vec3f(.087,.25,.36),vec3f(.55,.81,.87),strip); albedo=mix(albedo,iceTint,pack); } let detail=norm.xy*.72+crag.xy*.25; let perturb=mix(vec3f(detail.x,detail.y,detail.y*.5),vec3f(wind.x,0.,wind.y)*.26,snow); let normal=normalize(N+perturb); let light=lightDir(); let atlas=textureSampleLevel(shade,clampS,p/extent+.5,0.).rg; let open=clamp(1.-.91*(atlas.g-.49)-max(ao,0.)*.33,.13,1.15); let sun=beam()+vec3f(.09,.145,.23)*(1.-daylight()); let skyLight=mix(vec3f(.018,.038,.075),select(vec3f(.148,.26,.467),vec3f(.124,.222,.401),polar),daylight()); let diffuse=max(0.,dot(normal,light)); let reflected=skyLight*(.51+.49*N.y)+sun*.044; let sunPass=deckLight(P); let direct=diffuse*atlas.x*sunPass; let ice=smoothstep(.77,.985,snow)*smoothstep(.78,.95,macroN.y); let driftNormal=noise(vec2f(p.x,p.y*4.+p.x)/18.)-.5; let sparkle=pow(max(0.,dot(normal,normalize(light+normalize(f.eye.xyz-P)))),48.); let fine=fb((p+noise(p*.34)*.53)*vec2f(.68,2.4)); let sheen=ice*(.18*driftNormal+.32*sparkle+.16*(fine-.5)*(1.-smoothstep(6.,140.,D))); var col=pack*sun*atlas.x*.22*sparkle+(1.-.43*fissure)*albedo*(reflected*open+sun*direct*(1.+sheen)*(1.-.85*f.settings.y)); if(inhabited){ let uv=streetUV(p); var land=climate(p); var marine=vec4f(0.,0.,1e5,1e5); if(p.x>23100.){ marine=littoral(p); land=vec4f(0.,0.,0.,marine.y); } let map=textureSampleLevel(streetscape,clampS,uv,0.); var turf=mix(vec3f(.035,.092,.043),vec3f(.214,.286,.081),smoothstep(.24,.81,fb(p/41.)*.64+fine*.36)); var soilGrain=.99; var fieldUV=p; var interleave=.5; if(D<620.&&land.b>.08){ let drift=meadowNoise(p*.054)-.5; let patches=meadowNoise(mat2x2f(.124,-.083,.083,.124)*p+vec2f(drift,0.)); let sward=.53*patches+.31*meadowNoise(mat2x2f(.31,.24,-.24,.31)*p+vec2f(0.,drift))+.16*meadowNoise(p*.67); let stand=.72*meadowNoise(mat2x2f(.21,.16,-.16,.21)*p)+.28*meadowNoise(p*.73); interleave=smoothstep(.17,.83,stand); fieldUV=p+vec2f(patches,stand)*.84+vec2f(drift,-drift)*3.2; let sprays=meadowGrain(fieldUV*.31,footprint*.31,interleave).r; soilGrain+=((patches-.5)*.23+(sprays-.4)*.44)*(1.-smoothstep(180.,620.,D)); let oat=smoothstep(.51,.92,sward+.35*(sprays-.41)); let petal=smoothstep(.66,.83,stand)*smoothstep(.57,.75,sprays)*sward; let foliage=mix(turf*.83,vec3f(.299,.269,.088),oat*.63); let field=foliage*(.72+.69*sprays)+vec3f(.15,.081,.195)*petal; turf=mix(turf,field,(1.-smoothstep(170.,620.,D))*(1.-smoothstep(.64,2.6,footprint))); } let growth=land.rg; let warm=1.-snowLoad(P,land.b); let roadCover=roadSnow(1.-warm,.60); let stoneRoad=mix(vec3f(.078,.081,.088),snowWhite*.955,roadCover); let roadWeight=1.-smoothstep(640.,940.,D); let aa=clamp(footprint*.53,.002,.19); var road=Street(-20.,0.,0.,0.,-20.); if(D<940.){road=streetsAt(p,D>=205.);} let lane=smoothstep(-aa,aa,road.edge); let paving=mix(smoothstep(.09,.82,max(map.r,pathMask(p))),lane,roadWeight); let canopy=growth.r; let stand=smoothstep(.16,.87,canopy*(.53+noise(p/19.))+.23*(fine-.5)); let forestRange=select(1650.,select(2420.,3200.,f.settings.x>16.),f.settings.x>=16.); let beyond=smoothstep(.65,1.,distance(f.eye.xz,p)/forestRange); let tips=smoothstep(.27,.79,.57*fine+.43*noise(p/6.)); let treeline=mix(vec3f(.026,.077,.056)*(reflected+sun*direct),col,.73*tips); col=mix(col,treeline,stand*(.105+.77*beyond)); let soil=mix(turf*(1.-stand*.62),stoneRoad,paving); let occ=visibility(P); col*=.58+.42*occ; let lightLevel=reflected*open*(.57+.43*occ)+sun*direct*occ; col=mix(col,soil*lightLevel*mix(soilGrain,.6+grain.g,paving),max(warm,paving))*(1.-map.b*(.82-.42*paving)); var groundN=normal; var groundColor=soil; var groundRough=.78; var powderCover=snow*(1.-warm); var woodland=powderCover*smoothstep(.035,.5,canopy); let local=1.-smoothstep(128.,205.,D); powderCover=mix(powderCover,roadCover,paving*(1.-local)); var micro=vec3f(0.,0.,1.); if(footprint<.064){micro=groundGrain(p,dx,dy);} if(D<205.){ var shoots=vec3f(.4); if(D<45.&&warm>0.){shoots=meadowGrain(fieldUV*1.46,footprint*1.46,1.-interleave);} let turfDetail=mix(.86+.62*shoots,vec3f(1.),smoothstep(12.,45.,D)); let relief=powderCover*(1.-smoothstep(55.,125.,D)); let crystals=(noise(mat2x2f(7.2,5.4,-5.4,7.2)*p+wind*.28)-.5) *(1.-smoothstep(.027,.095,footprint)); let crust=clamp(.28*wind.x+.19*wind.y+.18*(fine-.5)+.52*crystals,-.36,.36); let powder=albedo*(1.+relief*crust*.28); let grainWeight=mix(1.,.32,powderCover); let earth=mix(powder,turf*turfDetail*soilGrain*(1.-stand*.62),warm)*mix(1.,micro.z,grainWeight); var groundBase=mix(col,earth*lightLevel*(1.-.36*map.b),local); if(D<88.){ let edge=1.-smoothstep(61.,88.,D); let well=treeWell(p); let bend=well.xy*powderCover*(.63+.72*fine); let slope=bend+micro.xy*mix(.24,.14,powderCover); let surface=normalize(normal+vec3f(slope.x,0.,slope.y)*edge); let change=max(0.,dot(surface,light))-max(0.,dot(normal,light)); let added=earth*sun*atlas.x*sunPass*occ*change; let shade=well.z*edge; groundBase=max(vec3f(0.),groundBase+added)*(1.-shade*vec3f(.73,.655,.54)); groundN=surface; } groundColor=mix(soil,earth,local); col=groundBase; } if(max(road.edge,road.path)>-1.){ let rock=textureSampleGrad(stone,wrapS,p*.61,0,dx*.61,dy*.61).rgb; let chips=textureSampleGrad(stone,wrapS,p*.61,1,dx*.61,dy*.61).rg*2.-1.; var mat=pavement(p,road,warm,aa,rock,wind,micro.z); let slope=(chips*.31+micro.xy*.21)*(1.-mat.cover*.72); mat.normal+=vec3f(slope.x,0.,slope.y); mat.color*=mix(micro.z,1.,.62*mat.cover); let factor=mix(lane*roadWeight,mat.weight,local); woodland*=1.-factor; groundN=normalize(mix(groundN,N+mat.normal,factor)); groundColor=mix(groundColor,mat.color,factor); groundRough=mix(.78,mat.rough,factor); powderCover=mix(powderCover,mat.cover,factor); let view=normalize(f.eye.xyz-P); let glare=pow(max(0.,dot(reflect(-view,groundN),light)),82.); let fresnel=.028+.69*pow(1.-max(0.,dot(view,groundN)),5.); let diffusePaving=mat.color*(reflected*open*(.56+.44*occ)+sun*atlas.x*sunPass*occ*max(0.,dot(groundN,light))); let specular=(sky(reflect(-view,groundN))*fresnel+glare*sun*occ*sunPass*atlas.x)*(.86-mat.rough); col=mix(col,diffusePaving+specular,factor); } let fault=thermalFault(P).y; let snow=max(fault,0.)*smoothstep(.33,.8,groundN.y); col=mix(col,snowWhite*(reflected*open+sun*atlas.x*sunPass*occ*max(0.,dot(groundN,light))),snow); powderCover=max(powderCover,snow); if(fault<0.){ let wet=clamp(-fault,0.,1.); col=mix(col,col*.21+sky(reflect(normalize(P-f.eye.xyz),groundN))*.31,wet); powderCover*=1.-wet; } let eyeDir=normalize(f.eye.xyz-P); let strike=residue(P,groundN,vec3f(1e7),eyeDir,footprint); let mark=strike.pigment; let sunlight=sun*atlas.x*sunPass*occ; let onSnow=powderCover*strike.powder; let snowUV=select(p,strike.uv,strike.powder>0.&&powderCover<.1); let pigment=mark.rgb*(reflected*open+sunlight*max(0.,dot(groundN,light))); col=mix(col,pigment,mark.a-.64*onSnow); groundColor=mix(groundColor,mark.rgb,mark.a); groundRough=mix(groundRough,.91,mark.a); powderCover=powderCover*(1.-mark.a)+strike.powder; col+=strike.glint*crystalLight(groundN,sunlight); col+=localLight(P,groundN,groundColor,groundRough); col=finishSnow(col,snowUV,groundN,eyeDir,footprint,sunlight,powderCover); woodland*=(1.-mark.a)*(1.-clamp(-fault,0.,1.)); if(woodland>.001&&footprint<2.){ let flight=smoothstep(.037,.135,footprint); var detail=0.; if(flight<1.){detail=woodlandPowder(p,dx,dy,footprint);} if(flight>0.){ let clear=1.-smoothstep(.8,2.,footprint); let offRoad=1.-paving*smoothstep(128.,205.,D); let blown=p+vec2f(drift,stain)*24.; detail=mix(detail,aerialPowder(blown,dx,dy)*clear*offRoad,flight); } col*=1.+detail*woodland; } if(D<80.&&groundN.y>.5){col=trafficGround(P,col,groundColor);} if(D<30.){col*=footContact(P);} if(D<205.&&groundN.y>.35){ let shelter=foundationShade(P,D); col*=1.-shelter*vec3f(1.,.95,.87); } if(marine.z<.1){ let ridge=1.-smoothstep(0.,1.9,-marine.z); let seam=1.-smoothstep(.001,.013+footprint,abs(noise(p*.31+grain.r*.076)-.41)); col=mix(col,lightLevel*mix(vec3f(.62,.86,.99),vec3f(.087,.363,.489),.55*ridge+.36*seam),.63+.27*ridge); } if(marine.w<0.){col=mix(col,stoneColor*lightLevel,.69*(1.-smoothstep(0.,11.,-marine.w)));} if(land.a>.001){ var slopes=lakeSlope(p,footprint); if(marine.y>0.){ let swellAxis=vec2f(.96,.28); let chop=vec2f(noise(p*vec2f(.18,.47)-f.eye.w*.51),noise(p*vec2f(.31,.16)+f.eye.w*.44))-.5; slopes+=vec3f(chop*.101*(1.-smoothstep(.8,4.,footprint)),0.); let rollers=vec2f(noise(p*.039+f.eye.w*.056),noise(p*.027-f.eye.w*.047))-.5; slopes+=vec3f(rollers*.083*(1.-smoothstep(7.,32.,footprint)),0.); slopes+=vec3f(swellAxis*(.072*sin(dot(p,swellAxis)*.72+f.eye.w*2.+drift*5.+rollers.x*4.+chop.x*1.21)+.042*sin(dot(p,vec2f(.47,-.28))+f.eye.w*1.48+plate*2.+rollers.y*3.+chop.y*2.31))*(1.-smoothstep(2.,13.,footprint)),.24); } var ice=0.; var rim=0.; let localWater=f.shoal.z>0.&&D<85.&&distance(p,f.shoal.xy+vec2f(0.,33.))<19.; if(localWater){ let cell=p-f.shoal.xy; let shelf=min(distance(cell,vec2f(-10.,34.)),distance(cell,vec2f(9.,35.))); let teeth=.57*noise(p*.86)+.14*noise(p*4.)+.038*noise(p*15.); let borderIce=shelf+teeth-.381-3.27*f.shelf.x; let aa=clamp(footprint,.018,.26); ice=(1.-smoothstep(-aa,aa,borderIce))*smoothstep(.02,.15,f.shelf.x); rim=ice*(1.-smoothstep(.04,.26,-borderIce)); } let fronts=f.winter.zw-distance(p,f.winter.xy); let winterIce=f.winter.z>0.&&fronts.x> -3.; if(winterIce){ let lip=fronts.x+noise(p*.8)*1.6+noise(p*3.)*.3; ice=smoothstep(-.3,.3,lip); rim=ice*(1.-smoothstep(.06,1.4,lip)); } var swell=vec2f(0.); var foam=0.; let channel=f.shoal.z<0.&&distance(p,f.shoal.xy+f.shelf.zw)<77.; if((channel&&D<261.)||(D<84.&&((f.shoal.z>0.&&distance(p,f.shoal.xy+vec2f(0.,32.))<31.)|| (f.shoal.z<0.&&distance(p,f.shoal.xy+vec2f(90.,50.))<85.)))){ for(var j=select(0,9,channel);j<select(4,select(9,12,channel),f.shoal.z<0.);j++){ var swimmer=f.swimmers[j]; if(swimmer.w==0.){continue;} var delta=p-f.shoal.xy-swimmer.xy; if(channel){ let size=select(select(1.,.644,j==10),1.94,j==11); delta/=size*3.72; swimmer.w*=1.67/size; } if(dot(delta,delta)>8.){continue;} let axis=vec2f(sin(swimmer.z),-cos(swimmer.z)); let crosswise=vec2f(-axis.y,axis.x); let aft=-dot(axis,delta); let side=dot(crosswise,delta); let d=length(delta-.21*axis); let spread=abs(side)-.32*aft; let trail=(1.-smoothstep(.01,.27,abs(spread-.12)))*smoothstep(-.18,.31,aft)*(1.-smoothstep(.46,2.31,aft))*max(swimmer.w,0.); let bow=(1.-smoothstep(.12,.74,d))*abs(swimmer.w); let froth=select(0.,noise(p*2.13+axis*f.eye.w)*1.8,channel); let curl=trail*sin(42.*spread-7.*aft-f.shelf.y*tau+froth); let splash=bow*sin(38.*d-2.*tau*f.shelf.y); swell+=.106*(splash*(delta-.21*axis)/max(.04,d)+curl*sign(side)*crosswise); foam+=.053*max(0.,splash)+.113*max(0.,curl); } } let wave=normalize(vec3f(slopes.x+swell.x,1.,slopes.y+swell.y)*vec3f(1.-.91*ice,1.,1.-.91*ice)); let incident=normalize(P-f.eye.xyz); let ray=reflect(incident,wave); let flat=incident*vec3f(1.,-1.,1.); let cosEye=clamp(dot(-incident,wave),0.,1.); let fresnel=.022+.978*pow(1.-cosEye,5.); let offset=(waterProjection(ray)-waterProjection(flat))*.78; let coords=v.screen.xy/f.size.xy+offset; let edge=min(coords,1.-coords); let border=smoothstep(0.,.023,min(edge.x,edge.y)); let width=1.21+4.2*slopes.z+min(3.,footprint*.36)+1.55*smoothstep(.01,.14,footprint); let lod=log2(width*f32(textureDimensions(mirrors).y)/864.); let m=select(textureSampleLevel(mirrors,clampS,coords,lod),vec4f(0.),fastSurface); var sea=vec3f(.012,.137,.16)*lightLevel; if(marine.y>0.){ sea=mix(vec3f(.007,.054,.125),vec3f(.016,.243,.261),.14+.46*noise(p*.008)+.24*fine)*lightLevel; let froth=1.-smoothstep(.0,1.5,min(marine.z,marine.w)); sea+=lightLevel*froth*smoothstep(.39,.74,noise(p*1.36+f.eye.w*.42))*.82; } var coverage=land.a; if(land.a<.999){ let breakup=noise(p*.54)*.22+noise(p*.116)*.29-.255; let grit=textureSampleLevel(stone,wrapS,p*.93,0,max(0.,log2(footprint*830.))).rgb; let depth=land.a+(breakup+.081*(grit.r-.5))*4.*land.a*(1.-land.a); let wavelet=sin(f.eye.w*1.7+noise(p*.31)*6.+dot(p,vec2f(.87,.23))); let edgeAA=clamp(.082*footprint,.006,.16); let wash=select(depth-.48+.026*wavelet,marine.y-.5+.062*wavelet+.18*breakup,marine.y>0.); let wet=smoothstep(.19,.49,depth); let damp=mix(vec3f(.325,.276,.212),vec3f(.105,.108,.094),wet); var bed=damp*(.36+1.33*grit); if(footprint<.046){ let sand=textureSampleLevel(stone,wrapS,p*4.76,0,max(0.,log2(footprint*3700.))).rgb; bed*=mix(.12+1.96*sand,vec3f(1.),smoothstep(.009,.046,footprint)); } if(footprint<.074){ let q=vec2f(.8*p.x-.6*p.y,.6*p.x+.8*p.y)*vec2f(10.,13.)+.76*grit.rg; var first=4.;var second=4.;var hue=0.;var offset=vec2f(0.); for(var j=-1;j<=1;j++){for(var k=-1;k<=1;k++){ let cell=floor(q)+vec2f(f32(j),f32(k)); let seed=hash(cell); let delta=q-cell-.15-.7*vec2f(seed,hash(cell+43.)); let dist=dot(delta,delta); if(dist<first){second=first;first=dist;offset=delta;hue=seed;} else{second=min(second,dist);} }} let crown=smoothstep(.01,.19,second-first)*(1.-smoothstep(.0,.085+.27*fract(hue*17.),first)); let shade=.69+crown*(.43+.88*dot(light.xz,offset)); bed*=mix(mix(.87,shade*(.72+.72*hue),smoothstep(.09,.52,fract(13.2*hue))),1.,smoothstep(.008,.046,footprint)); } let beach=bed*lightLevel+wet*.059*sky(ray); let shore=smoothstep(.003,.19,land.a*(1.+.62*(grit.r-.5)+breakup*1.9)); col=mix(col,beach,shore*(.35+.65*warm)); let transmittance=exp(-vec3f(7.,4.7,3.6)*max(0.,wash)/max(.29,cosEye)); sea=mix(sea,bed*lightLevel,transmittance); let lace=(1.-smoothstep(.002,.025+edgeAA,abs(wash)))*smoothstep(.4,.82,grit.g+.21*wavelet); sea+=lightLevel*lace*.43; coverage=mix(smoothstep(-edgeAA,edgeAA,wash),land.a,smoothstep(.73,4.,footprint)); } let planeWeight=1.-smoothstep(.6,3.8,abs(P.y-mirrorLevel())); let mask=border*smoothstep(0.,7.,-trackDistance())*planeWeight; let mirror=sky(ray)*(1.-m.a*mask)+m.rgb*mask; let sunlit=atlas.x*sunPass*occ; let gloss=940./(1.+2.3*slopes.z); let glint=pow(max(0.,dot(ray,light)),gloss)*sunlit*(gloss/940.); if(localWater||(f.shoal.z< -1.&&D<96.&&distance(p,f.shoal.xy+f.shelf.zw)<12.)){ sea=shallows(sea,p,incident,wave,lightLevel,footprint); if(ice>0.){ let frost=fb(p*3.); let stitch=abs(noise(p*1.13+frost*.12)-.5); let crack=1.-smoothstep(.001,.013+footprint,stitch); let haze=.14+frost*.12+rim*.23+.26*crack; sea=mix(sea,vec3f(.46,.78,.87)*(lightLevel+.127),ice*haze); } } if(winterIce){ let vein=pressureSeam(p); let split=1.-smoothstep(.002,.016+min(.09,footprint*.28),vein); let mature=smoothstep(-.11,.11,fronts.y); let frost=.36+.3*noise(p*.18)+.22*noise(p*4.)+.34*rim; let tone=mix(vec3f(.125,.29,.37),vec3f(.53,.84,.96),mature); let colIce=tone*(lightLevel+.16+.38*mature)*(frost+.44*split)+vec3f(.27,.81,1.)*(rim+.11*split); sea=mix(sea,colIce,ice*(.62+.33*mature)); } let surface=mix(sea,mirror,(.14+fresnel*.79)*(1.-.72*ice))+sun*glint*2.2+foam*(lightLevel+.14)*(1.-ice); col=mix(col,surface,coverage); if(D<52.){col*=1.-.86*shoreOcclusion(p)*(1.-smoothstep(35.,52.,D));} } } if(f.forward.w>0.){ let radius=distance(p,vec2f(f.sun.w,f.moon.w)); let grade=textureLoad(grades,vec2i(round(p/32.)+vec2f(500,375)),0).r; let color=select(select(vec3f(.27,.325,.39),vec3f(1.1,.51,.096),grade<=10u),vec3f(.036,.76,.48),grade<=5u); let tint=select(color,vec3f(.018,.066,.126),grade==255u); let shaded=tint*(.19+col.g*.88); let backdrop=select(col,shaded,grade==255u&&abs(p.x)<16000.&&abs(p.y)<12000.); let surface=mix(backdrop,shaded,1.-smoothstep(1995.,2005.,radius)); let line=1.-smoothstep(9.,17.,abs(radius-2000.)); return vec4f(mix(surface,vec3f(3.),line),D); } if(!inhabited){ col=finishSnow(col,p,normal,normalize(f.eye.xyz-P),footprint,sun*atlas.x*sunPass,snow*(1.-pack)*(1.-fissure)); } return vec4f(mix(col,farColor,farWeight),min(D,65000.)); } override mirrorRadius:u32=96u; @vertex fn rangeMirror(@builtin(vertex_index) i:u32,@builtin(instance_index) level:u32)->Surface{ let n=f32(mirrorRadius); let stride=2u*mirrorRadius+1u; let grid=vec2f(f32(i%stride),f32(i/stride))-n; let spacing=(384./n)*exp2(f32(level)); let u=floor(f.eye.xz/spacing)+grid; let rim=smoothstep(.72,.97,max(abs(grid.x),abs(grid.y))/n); let p=(u-fract(u*.5)*2.*rim)*spacing; let pos=vec3f(p.x,ground(p,distance(p,f.eye.xz)),p.y); let reflected=vec3f(pos.x,2.*mirrorLevel()-pos.y,pos.z); return Surface(f.projection*vec4f(reflected-f.eye.xyz,1.),pos); } @fragment fn mirrorRock(v:Surface)->@location(0) vec4f{ let p=v.world; let face=normalize(cross(dpdy(p),dpdx(p))); let n=select(-face,face,face.y>0.); if(p.y<mirrorLevel()+.32){discard;} let map=textureSampleLevel(shade,clampS,p.xz/extent+.5,0.); let land=climate(p.xz); let snow=smoothstep(.69,.87,n.y+.13*(noise(p.xz/77.)-.5)); let vegetation=(1.-snowLoad(p,land.b))*(.95-.38*land.x); let albedo=mix(mix(vec3f(.087,.092,.113),snowWhite,snow),vec3f(.04,.125,.054),vegetation); let open=clamp(1.-.91*(map.g-.49),.13,1.); let direct=beam()*map.x*deckLight(p)*max(dot(n,lightDir()),0.); let ambient=mix(vec3f(.021,.04,.081),vec3f(.135,.232,.405),daylight())*open*(.57+.43*n.y); let dist=distance(p,f.eye.xyz); let haze=sky(normalize(vec3f(p.x-f.eye.x,dist*.08,p.z-f.eye.z))); return vec4f(mix(albedo*(ambient+direct),haze,1.-exp(-dist*.000098)),1.); } `,Ru=` fn auroraStrength()->f32{ if(f.settings.z>.5){return 1.;} if(!polar||f.settings.y+f.settings.w>.5){return 0.;} return .48*smoothstep(.13,.21,-f.sun.y); } fn aurora(d:vec3f)->vec3f{ var col=vec3f(0.); for(var i=0;i<40;i++){ let t=(f32(i)+.5)/40.; let p=d.xz*(1.8+t*.8)/(d.y+.15)+vec2f(.013*f.eye.w,0.); let ribbon=abs(p.y+3.29+sin(p.x*2.+noise(p*2.))*.5+fb(p)*1.7); let folds=pow(.2+.8*noise(p*vec2f(20.,4.)),2.); col+=mix(vec3f(.08,1.,.69),vec3f(.45,.1,.76),t)*folds*exp(-ribbon*6.-t*3.)*.24; } return col*smoothstep(.035,.19,d.y); } fn cloudScale()->f32{return select(select(3.,2.,f.settings.x>=16.),4.,f.displaySize.x>=3200.&&f.settings.x<=16.);} fn deckInterval(d:vec3f)->vec2f{ let dy=select(d.y,.0001,abs(d.y)<.0001); let t0=(cloudBase()-f.eye.y)/dy; let t1=(cloudBase()+cloudDepth()-f.eye.y)/dy; return vec2f(max(0.,min(t0,t1)),min(30500.,max(t0,t1))); } fn clouds(d:vec3f,dist:f32,jitter:f32)->vec4f{ let clear=vec4f(0.,0.,0.,1.); let fair=1.-max(f.settings.y,f.settings.w); let above=select(0.,smoothstep(3850.,6000.,f.eye.y)*fair,polar); if(above>=1.){return clear;} let base=cloudBase(); let thickness=cloudDepth(); let interval=deckInterval(d); let start=interval.x; let stop=min(dist,interval.y); if(stop<=start||(daylight()<.01&&f.settings.y+f.settings.w<.5)){return clear;} let steps=select(f.settings.x+8.,min(f.settings.x,12.),jitter<0.); let span=stop-start; let bend=.91*(1.-smoothstep(0.,2500.,start))*smoothstep(1800.,9000.,span); let inv=1./steps; var tr=1.; var c=vec3f(0.); let twilight=exp(-abs(f.sun.y-.048)*13.)*smoothstep(-.112,-.022,f.sun.y); let beamColor=beam()+vec3f(1.,.32,.125)*twilight*.91; let axis=normalize(vec3f(f.sun.x,max(.043,f.sun.y),f.sun.z)); let silver=pow(max(0.,dot(d,axis)),15.); let skylight=sky(d); let lightStep=axis.y/thickness; let ambient=mix(vec3f(.015,.039,.071),vec3f(.26,.375,.55),daylight()); for(var i=0.;i<steps;i+=1.){ let u=i*inv; let a=u*(1.-bend+bend*u); let stride=span*inv*(1.-bend+bend*(2.*u+inv)); let offset=.5+.26*(fract(abs(jitter)+i*.618034)-.5); let t=start+a*span+stride*offset; let p=f.eye.xyz+d*t; let h=(p.y-base)/thickness; let density=vapor(p,h)*(1.-smoothstep(15200.,29400.,t))*(1.-above); if(density>.001){ var depth=6.2*vapor(p+axis*135.,h+lightStep*135.); if(steps>=16.){depth+=9.3*vapor(p+axis*471.,h+lightStep*471.);} if(steps>=32.){depth+=13.7*vapor(p+axis*1048.,h+lightStep*1048.);} let powder=1.-exp(-density*16.); let forward=(.53+.47*h+silver*1.7)*exp(-depth); let multiple=.26*exp(-.26*depth)*(.6+.4*powder); let light=ambient*(.41+.84*h)+beamColor*(forward+multiple)*(1.-f.settings.y*.72); let opacity=1.-exp(-density*stride*.012); c+=tr*opacity*mix(light,skylight,1.-exp(-t*.000032)); tr*=1.-opacity; if(tr<.01){break;} } } return vec4f(c,tr); } `,zu=` @group(1) @binding(0) var ridgeline:texture_storage_2d<rgba16float,write>; @compute @workgroup_size(8,8) fn mountains(@builtin(global_invocation_id) id:vec3u,@builtin(num_workgroups) groups:vec3u){ let stride=textureDimensions(ridgeline)/(groups.xy*8u); let pixel=id.xy*stride+select(vec2u(0),vec2u(f.probeOffsets.zw),stride.x>1u); let uv=(vec2f(pixel)+.5)/vec2f(textureDimensions(ridgeline)); let angle=(uv.x-.5)*tau; let slope=(uv.y-.32)*1.15; let axis=vec2f(cos(angle),sin(angle)); var result=vec4f(0.); var t=530.; var prev=t; for(var i=0;i<72;i++){ let p=basinProbe.xz+axis*t; if(wide(p)>basinProbe.y+slope*t){ var lo=prev; var hi=t; for(var j=0;j<5;j++){ let mid=(lo+hi)*.5; if(wide(basinProbe.xz+axis*mid)>basinProbe.y+slope*mid){hi=mid;}else{lo=mid;} } let hit=basinProbe.xz+axis*hi; let offset=vec2f(36.,0.); let a=wide(hit-offset)-wide(hit+offset); let b=wide(hit-offset.yx)-wide(hit+offset.yx); let n=normalize(vec3f(a,72.,b)); let snow=smoothstep(.685,.882,n.y+.134*(noise(hit/72.)-.5)); let map=textureSampleLevel(shade,clampS,hit/extent+.5,0.).rg; let sun=beam()*map.x*max(0.,dot(n,lightDir())); let ambient=mix(vec3f(.016,.037,.068),vec3f(.129,.216,.403),daylight()); let skyLight=ambient*(.58+.42*n.y)*clamp(1.46-map.g,.19,1.); let albedo=mix(vec3f(.067,.081,.108),vec3f(.85,.93,1.),snow); let haze=1.-exp(-hi*.000078); let color=mix(albedo*(sun+skyLight),ambient,haze); let coverage=smoothstep(610.,1500.,hi)*(1.-smoothstep(17000.,25000.,hi)); result=vec4f(color,1.)*coverage; break; } prev=t; t=t*1.056+8.; if(t>25000.){break;} } textureStore(ridgeline,pixel,result); } `,Bu=` @group(1) @binding(0) var environment:texture_storage_2d<rgba16float,write>; @compute @workgroup_size(8,8) fn panorama(@builtin(global_invocation_id) id:vec3u,@builtin(num_workgroups) groups:vec3u){ let stride=textureDimensions(environment)/(groups.xy*8u); let pixel=id.xy*stride+select(vec2u(0),vec2u(f.probeOffsets.xy),stride.x>1u); let uv=(vec2f(pixel)+.5)/vec2f(textureDimensions(environment)); let angle=(uv.x-.5)*tau; let y=vaultElevation(pixel.y,textureDimensions(environment).y); let d=vec3f(cos(angle)*sqrt(1.-y*y),y,sin(angle)*sqrt(1.-y*y)); var base=sky(d); if(auroraStrength()>0.&&d.y>.035){base+=aurora(d)*auroraStrength()*smoothstep(.025,.17,-f.sun.y);} let layer=clouds(d,35000.,-.5); var reflected=layer.rgb+layer.a*base; reflected=mix(reflected,vec3f(.105,.169,.223)*(.15+.85*daylight()),smoothstep(.01,.33,-y)); textureStore(environment,pixel,vec4f(reflected,1.)); } `,Vu=` @group(1) @binding(0) var valley:texture_storage_3d<rgba16float,write>; fn lampScatter(p:vec3f,d:vec3f)->vec3f{ let start=lightTile(p); let count=(gridLights.cells[start]&65535u); var result=vec3f(0.); for(var j=0u;j<count;j++){ let src=gridLights.sources[(gridLights.cells[start+1u+j]&65535u)]; let delta=src.origin.xyz-p; let squared=dot(delta,delta); let fade=1.-squared/(src.origin.w*src.origin.w); if(fade<=0.){continue;} let l=delta*inverseSqrt(squared+.001); let cone=lampCone(src,l); let forward=.12+.61*pow(max(0.,dot(d,l)),4.); result+=src.power.rgb*(forward*cone*fade*fade/(1.6+squared)); } return result; } @compute @workgroup_size(8,8) fn inversion(@builtin(global_invocation_id) id:vec3u){ let size=textureDimensions(valley); let d=ray((vec2f(id.xy)+.5)/vec2f(size.xy)); let l=lightDir(); let day=daylight(); let sun=beam(); let mu=clamp(dot(d,l),-1.,1.); let g=.68; let phase=.086*(1.-g*g)/pow(1.+g*g-2.*g*mu,1.5); let blue=mix(vec3f(.018,.039,.078),vec3f(.155,.254,.448),day); let diffuse=blue*.58+.42*sky(normalize(vec3f(d.x,max(.12,d.y),d.z))); var radiance=vec3f(0.); var tr=1.; var prev=0.; for(var i=0u;i<size.z;i++){ let end=32.*(exp2(9.*f32(i+1u)/f32(size.z))-1.); let t=(prev+end)*.5; let p=f.eye.xyz+d*t; let ds=end-prev; prev=end; if(p.y<3700.&&tr>.005){ let drift=p+vec3f(f.eye.w*1.7,0.,f.eye.w*.45); let bank=textureSampleLevel(weatherField,wrapS,drift*vec3f(.00019,.0013,.00019),0.).r; let eddy=textureSampleLevel(weatherField,wrapS,drift*vec3f(.001,.003,.001),0.).r; let moisture=smoothstep(.345,.67,bank*.68+eddy*.32); let height=max(0.,p.y); let cold=exp(-height/255.)*(.15+1.85*moisture); let density=.00004*exp(-height/1120.)+cold*.000205+f.settings.y*.00034*exp(-height/680.); let absorption=1.-exp(-density*ds); var illumination=diffuse; if(day>.01){ let light=terrainLight(p); var lit=light*deckLight(p); if(t<4100.&&lit>.01){ let proj=sunProjection(p); let edge=shadowEdge(proj); if(edge<1.){lit*=mix(filterShadow(proj,false),1.,smoothstep(.8,1.,edge));} } illumination+=sun*lit*(phase+.039)*(1.-.8*f.settings.y); } if(t<104.){ illumination+=lampScatter(p,d)*(1.-smoothstep(75.,104.,t))*(9.+12.*f.settings.y); } radiance+=tr*absorption*illumination; tr*=1.-absorption; } textureStore(valley,vec3i(vec3u(id.xy,i)),vec4f(radiance,tr)); } } `,Hu=`@group(1) @binding(3) var opaqueDepth:texture_depth_2d; @group(1) @binding(0) var scene:texture_2d<f32>; @group(1) @binding(1) var haze:texture_3d<f32>; @group(1) @binding(2) var cloudLayer:texture_2d<f32>; struct SkyHistory { projection:mat4x4f, delta:vec4f, jitter:vec4f } @group(1) @binding(4) var priorSky:texture_2d<f32>; @group(1) @binding(5) var<uniform> previousSky:SkyHistory; fn polarNight()->bool{return auroraStrength()>0.&&daylight()<.01;} @fragment fn cloudPass(@builtin(position) pos:vec4f)->@location(0) vec4f{ let uv=pos.xy/ceil(f.size.xy/cloudScale()); let d=ray(uv+previousSky.jitter.xy/f.size.xy); let interval=deckInterval(d); let clear=vec4f(0.,0.,0.,1.); if(!polarNight()&&interval.y<=interval.x){return clear;} let history=previousSky.delta; let elapsed=previousSky.jitter.w; let block=vec2u(pos.xy)/8u; let tile=(block.x+2u*block.y)%4u; if((fastSurface||!polarNight()) && history.w>0. && elapsed>0. && elapsed<.07 && (polarNight()||interval.x>900.) && (polarNight()||length(history.xyz)<interval.x*.005) && tile!=u32(previousSky.jitter.z)){ let relative=d*mix(interval.x,interval.y,.5)+history.xyz+vec3f(12.,0.,2.)*elapsed; let clip=previousSky.projection*vec4f(select(relative,d,polarNight()),1.); let old=clip.xy/clip.w*vec2f(.5,-.5)+.5; if(clip.w>0.&&all(abs(old-.5)<vec2f(.498))){ return textureSampleLevel(priorSky,wrapS,old,0.); } } if(polarNight()){ if(d.y<=0.){return vec4f(0.,0.,0.,1.);} return vec4f(aurora(d)*auroraStrength(),1.); } return clouds(d,40000.,hash(pos.xy)); } fn valleyAir(uv:vec2f,dist:f32,col:vec3f,opacity:f32)->vec3f{ let slices=f32(textureDimensions(haze).z); let index=slices*log2(1.+dist/32.)/9.; let sample=textureSampleLevel(haze,clampS,vec3f(uv,(index-.5)/slices),0.); return mix(col,col*sample.a+sample.rgb*opacity,min(1.,index)); } fn stars(dir:vec3f,scale:f32)->f32{ let p=vec2f(atan2(dir.z,dir.x),asin(dir.y))*scale; let id=floor(p); let h=hash(id); let offset=fract(p)-.15-.7*vec2f(hash(id+17.),hash(id-34.)); return smoothstep(.975,1.,h)*exp(-dot(offset,offset)*max(32.,.000057*f.size.y*f.size.y)); } fn heavens(d:vec3f,uv:vec2f)->vec3f{ var base=sky(d); let ds=length(d-f.sun.xyz); let lm=length(d-f.moon.xyz); base+=beam()*(.13/(.012+ds)+vec3f(16.)*(1.-smoothstep(.007,.008,ds))); if(f.sun.y<-.02&&d.y>0.){ let belt=exp(-abs(dot(d,normalize(vec3f(.4,.65,.19))))*9.); let milky=vec3f(.057,.062,.093)*belt*fb(d.xy*19.); let star=stars(d,133.)*.68+stars(d,262.)*.27; let night=smoothstep(.025,.17,-f.sun.y)*smoothstep(.0,.14,d.y); base+=night*(milky+star*vec3f(.87,.9,1.)+vec3f(.072,.109,.155)*exp(-lm*6.)); if(polarNight()){base+=textureSampleLevel(cloudLayer,clampS,uv,0.).rgb*night;}else if(f.settings.z>.5){base+=aurora(d)*night;} if(lm<.017){ let uv=(d-f.moon.xyz).xy/.016; let craters=fb(uv*5.); base=mix(base,vec3f(1.65,1.89,2.)*(.35+craters)*sqrt(max(0.,1.-pow(lm/.017,2.))),night*(1.-smoothstep(.015,.016,lm))); } } return base; } fn depthOffset(pixel:vec2i,delta:vec2i,center:f32,view:vec3f,pitch:f32)->vec3f{ let coord=clamp(pixel+delta,vec2i(0),vec2i(f.size.xy)-1); let depth=textureLoad(opaqueDepth,coord,0); let ratio=center/max(1.e-7,depth); return view*(ratio-1.)+vec3f(vec2f(coord-pixel)*vec2f(pitch,-pitch)*ratio,0.); } fn horizon(vec:vec3f,normal:vec3f,radius2:f32,pitch:f32)->f32{ let r2=dot(vec,vec); let cosine=(dot(vec,normal)-.085*pitch)*inverseSqrt(max(r2,1.e-14)); let range=max(0.,1.-r2/radius2); return max(0.,cosine-.061)*range*range; } fn contact(pixel:vec2i,jitter:f32)->f32{ let center=textureLoad(opaqueDepth,pixel,0); if(center<=0.){return 1.;} let depth=f.projection[3].z/center; let pitch=2.*f.up.w/f.size.y; let screen=((vec2f(pixel)+.5)-.5*f.size.xy)*vec2f(pitch,-pitch); let shift=vec2f(dot(f.forward.xyz,f.right.xyz),dot(f.forward.xyz,f.up.xyz)); let view=vec3f(screen+shift,1.); let left=depthOffset(pixel,vec2i(-1,0),center,view,pitch); let right=depthOffset(pixel,vec2i(1,0),center,view,pitch); let top=depthOffset(pixel,vec2i(0,-1),center,view,pitch); let bottom=depthOffset(pixel,vec2i(0,1),center,view,pitch); let dx=select(right,-left,abs(left.z)<abs(right.z)); let dy=select(bottom,-top,abs(top.z)<abs(bottom.z)); let axis=cross(dx,dy); if(dot(axis,axis)<1.e-24){return 1.;} let n=normalize(axis); let radius=clamp(.64+.031*depth,.65,6.8)/depth; let reach=clamp(.68*radius/pitch,3.,f.size.y*.075); let standard=select(4,2,f.displaySize.x*f.displaySize.y>=5000000.&&f.settings.x==16.); let steps=select(standard,select(7,11,depth<20.),f.settings.x>16.); let phase=fract(jitter+dot(shift/pitch,vec2f(.71,.37))); let angle=pi*phase; var dir=vec2f(cos(angle),sin(angle)); let spin=mat2x2f(-.7373689,.6754903,-.6754903,-.7373689); var occlusion=0.; for(var i=0;i<steps;i++){ let t=(f32(i)+.43+.35*phase)/f32(steps); let delta=vec2i(round(dir*(1.45+t*t*reach))); let a=depthOffset(pixel,delta,center,view,pitch); let b=depthOffset(pixel,-delta,center,view,pitch); occlusion+=horizon(a,n,radius*radius,pitch)+horizon(b,n,radius*radius,pitch); dir=spin*dir; } let blocked=occlusion/f32(steps); return max(.26,1.-mix(1.46,.97,smoothstep(6.,32.,depth))*blocked); } fn airLight(uv:vec2f,d:vec3f,distanceToEye:f32,radiance:vec3f,opacity:f32,jitter:f32)->vec3f{ var col=radiance; if(fastSurface&&distanceToEye>0.&&distanceToEye<52.&&f.eye.y<400.){ let hazeColor=sky(normalize(vec3f(d.x,max(.054,d.y),d.z)))*opacity; let density=(.000134+f.settings.y*.000075)*distanceToEye; col+=(hazeColor-col)*density*vec3f(.59,.93,1.35); col+=(hazeColor*.62+vec3f(.14,.17,.26)*daylight()*opacity-col)*(.000121*distanceToEye); return col*(.68+.38*(1.-daylight())); } if(distanceToEye>0.){ let mid=f.eye.y+d.y*distanceToEye*.5; let fog=select(distanceToEye*(.000028+.000115*exp(-mid*.001)+f.settings.y*.000075)+smoothstep(12000.,36000.,distanceToEye)*4.,distanceToEye*(.000011+.000021*exp(-mid*.001)+f.settings.y*.000057)+smoothstep(33200.,65000.,distanceToEye)*2.4,polar); let atmo=sky(normalize(vec3f(d.x,max(.054,d.y),d.z)))*opacity; col=mix(col,atmo,1.-exp(-fog*vec3f(.59,.93,1.35))); if(inhabited&&(fastSurface||f.settings.x<16.)){ let mist=(1.-exp(-distanceToEye*.000132))*exp(-max(0.,mid)*.0011); col=mix(col,atmo*.62+vec3f(.14,.17,.26)*daylight()*opacity,mist); } var edgeFade=0.; if(polar){ let edge=abs(f.eye.xz+d.xz*distanceToEye)/(extent*.5); edgeFade=smoothstep(.84,.997,max(edge.x,edge.y)); } let farFade=select(smoothstep(13500.,32500.,distanceToEye),smoothstep(36500.,64200.,distanceToEye),polar); if(edgeFade>0.||farFade>0.){ let horizon=(sky(d)+beam()*(.13/(.012+length(d-f.sun.xyz))))*opacity; col=mix(mix(col,horizon,edgeFade),horizon,farFade); } } if(inhabited&&!fastSurface&&f.settings.x>=16.){col=valleyAir(uv,select(distanceToEye,16352.,distanceToEye==0.),col,opacity);} let dist=select(distanceToEye,40000.,distanceToEye==0.); let interval=deckInterval(d); if(!polarNight()&&dist>interval.x&&interval.y>interval.x){ var layer=textureSampleLevel(cloudLayer,clampS,uv,0.); if(dist<interval.y){layer=clouds(d,dist,jitter);} col=layer.rgb*opacity+layer.a*col; } return col*(.68+.38*(1.-daylight())); } @fragment fn air(@builtin(position) pos:vec4f)->@location(0) vec4f{ let uv=pos.xy/f.size.xy; let d=ray(uv); let pixel=vec2i(pos.xy); var frag=textureLoad(scene,pixel,0); if(inhabited && frag.a==0. && any(frag.rgb!=vec3f(0.))){ frag.a=rayDistance(pixel,opaqueDepth); } let tag=frag.a; if(tag<0.){frag.a=rayDistance(pixel,opaqueDepth);} let jitter=hash(pos.xy); var col=frag.rgb; if(inhabited&&!fastSurface&&frag.a>.01&&frag.a<680.&&f.settings.x>=16.){ let rotation=fract(52.982*fract(dot(pos.xy,vec2f(.06711,.00583)))); let luminous=smoothstep(1.6,4.,max(col.r,max(col.g,col.b))); col*=mix(contact(pixel,rotation),1.,max(luminous,smoothstep(360.,680.,frag.a))); } if(frag.a==0.){col+=heavens(d,uv);} return vec4f(airLight(uv,d,frag.a,col,1.,jitter),tag); } `,Uu=se?`./relief/taylor/`:`./relief/`;async function Wu(e,t,n){let r=Uu+e+`.bin`,i=t*n;function a(t){if(!t.ok||!t.body)throw Error(`Cannot read `+e);return k(t.body,i*2,e)}let o=e===`continent`?await(await D(r)).read(a):await a(await E(r));w(e,o);let s=new Uint16Array(i);for(let e=0;e<i;e+=t){let n=0;for(let r=e;r<e+t;r++)n+=o[r]+256*o[r+i],s[r]=n}return A(o.buffer),s}function Gu(e,t,n,r){let i=Math.floor(t),a=Math.floor(n),o=t-i,s=n-a,c=i+a*r;return((e[c]*(1-o)+e[c+1]*o)*(1-s)+(e[c+r]*(1-o)+e[c+r+1]*o)*s)/16-ce}var Ku=class{device;capacity;base;continent;patches;lookup;table=new Uint8Array(1024);pages=new Map;revision=0;changed=new Map;changedNear(e,t,n,r){let i=1024*V,a=n+36*V;for(let n=Math.floor((e-a)/i);n<=(e+a)/i;n++)for(let e=Math.floor((t-a)/i);e<=(t+a)/i;e++)if((this.changed.get(n+`_`+e)??0)>r)return!0;return!1}changesSince(e){let t=[];for(let[n,r]of this.changed){if(r<=e)continue;let[i,a]=n.split(`_`).map(Number);t.push((i*1024-36)*V,(a*1024-36)*V)}let n=1096*V;return(e,r,i=0)=>{for(let a=0;a<t.length;a+=2)if(e+i>=t[a]&&e-i<=t[a]+n&&r+i>=t[a+1]&&r-i<=t[a+1]+n)return!0;return!1}}pending=new Set;missing=new Set;available=new Set;wanted=[];last=``;constructor(e,t){this.device=e,this.capacity=t;let n=(t,n,r=1,i=`rg8unorm`)=>e.createTexture({size:[t,n,r],format:i,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING});this.continent=n(4096,3072),this.patches=n(515,515,t),this.lookup=n(32,32,1,`r8uint`)}district=new R;async load(){let[e,t]=await Promise.all([Wu(`continent`,4096,3072),D(Uu+`pages.json`).then(e=>e.read(e=>e.json())),this.district.load()]);this.base=e,this.available=new Set(t.map(e=>e.join(`_`))),this.device.queue.writeTexture({texture:this.continent},e,{bytesPerRow:8192},[4096,3072])}update(e,t){e/=V,t/=V;let n=Math.floor(e/128)+`:`+Math.floor(t/128);if(n===this.last)return;this.last=n;let r=[];for(let n=Math.floor(e/1024)-3;n<=Math.floor(e/1024)+3;n++)for(let i=Math.floor(t/1024)-3;i<=Math.floor(t/1024)+3;i++){let a=n+`_`+i,o=Math.hypot(e-(n+.5)*1024,t-(i+.5)*1024);o<=3e3&&this.available.has(a)&&r.push({k:a,d:o})}this.wanted=r.sort((e,t)=>e.d-t.d).slice(0,this.capacity).map(e=>e.k),this.pump()}async prepare(e,t,n){for(this.update(e,t);this.pending.size;)n?.throwIfAborted(),await new Promise(e=>setTimeout(e,15));n?.throwIfAborted()}pump(){for(let e of this.wanted){if(this.pending.size>=2)return;this.pages.has(e)||this.pending.has(e)||this.missing.has(e)||(this.pending.add(e),Wu(e,515,515).then(t=>{if(!this.wanted.includes(e))return;let n=this.pages.size;if(n===this.capacity){let e=[...this.pages.keys()].find(e=>!this.wanted.includes(e));if(!e)return;let t=this.pages.get(e);this.table[t.x+16+(t.z+16)*32]=0,this.pages.delete(e),this.changed.set(e,this.revision+1),n=t.slot}let[r,i]=e.split(`_`).map(Number);this.changed.set(e,++this.revision),this.pages.set(e,{x:r,z:i,data:t,slot:n}),this.table[r+16+(i+16)*32]=n+1;let a=this.device.queue;a.writeTexture({texture:this.patches,origin:[0,0,n]},t,{bytesPerRow:1030},[515,515]),a.writeTexture({texture:this.lookup},this.table,{bytesPerRow:32},[32,32])}).catch(t=>{this.missing.add(e)}).finally(()=>{this.pending.delete(e),this.pump()}))}}survey(e,t){return this.height(e,t,!0)}fixedDistrict(e,t,n=0){return Math.abs(e-16e3)+n<3600&&t-n>-3700&&t+n<1700}height(e,t,n=!1){{let n=this.district.lakeAt(e,t);if(n>0)return n}if(this.fixedDistrict(e,t))return z(this.district,e-16e3,t);let r=this.regional(e,t,n);return e>23100?Math.max(r,oe(e,t).height):r}water(e,t){return e>23100?oe(e,t).water:Math.max(this.district.get(e-16e3,t,3),this.district.lakeAt(e,t,3))}ground(e,t){let n=this.regional(e,t);if(e>23100)return Math.max(n,oe(e,t).height);let r=(e,t,r)=>{let i=Math.min(1,Math.max(0,(t-.001)/(r-.001)));n+=(e-n)*i*i*(3-2*i)},i=this.district,a=i.plan.lake;return a&&r(i.lakeAt(e,t),.5-Math.max(Math.abs(e-a.x+2),Math.abs(t-a.z+2))/4096,.035),r(i.get(e-16e3,t),Math.min(.5-Math.abs(e-16e3+2)/8192,.5-Math.abs(t+1026)/6144),.055),Math.max(0,n)}regional(e,t,n=!1){e/=V,t/=V;let r=Math.floor(e/1024),i=Math.floor(t/1024),a=Gu(this.base,e/8+2048,t/8+1536,4096);if(n||!this.pages.size)return a;let o=this.pages.get(r+`_`+i);if(!o)return a;let s=e-r*1024,c=t-i*1024,l=r+16+(i+16)*32;return a+Math.min(1,this.table[l-1]?1:s/36,this.table[l+1]?1:(1024-s)/36,this.table[l-32]?1:c/36,this.table[l+32]?1:(1024-c)/36)*(Gu(o.data,s*.5+1,c*.5+1,515)-a)}};function qu(e,t){let n=[];for(let e of[!1,!0])for(let r=0;r<2*t;r++)for(let i=0;i<2*t;i++){if((i>=t/2&&i<t*1.5&&r>=t/2&&r<t*1.5)!==e)continue;let a=r*(2*t+1)+i,o=a+2*t+1;n.push(a,o,a+1,a+1,o,o+1)}let r=e.createBuffer({size:n.length*4,usage:GPUBufferUsage.INDEX,mappedAtCreation:!0});return new Uint32Array(r.getMappedRange()).set(n),r.unmap(),{index:r,count:n.length}}async function Ju(){let e=document.createElement(`canvas`);e.width=e.height=1024;let t=e.getContext(`2d`),n=`500 126px "Cormorant Garamond"`;await document.fonts.load(n),t.fillRect(0,0,1024,1024),t.font=n,t.textAlign=`center`,t.fillStyle=t.strokeStyle=`white`,t.lineWidth=3,t.letterSpacing=`8px`;for(let[e,n]of[`SNOWDROP`,`THE RIBBON`,`SOLSTICE`,`SUGAR HOUSE`,`HONEY BELL`,`STAR MAIL`,`WINTER POST`,`FROSTING`,`CLOUDBERRY`,`AIR POST`,`EVERGREEN`,`CINNAMON`,`NUTMEG`,`SOUTH STAR`,`PÂTISSERIE`,`PARCELS`].entries())t.save(),t.translate(512,e*64+32),t.scale(1,.41),t.fillText(n,0,40,911),t.strokeText(n,0,40,911),t.restore();return e}async function Yu(e,t,n,r){let i=e=>[e+`-Diffuse`,e+`-nor_gl`],a=n?[`bough`,`fir-side`,`fir-top`,`leaf-cluster`,`lettering`,`spray`,...i(`herringbone_parquet`),...i(`american_walnut_veneer`),...i(`quatrefoil_jacquard_fabric`),...i(`velour_velvet`),...i(`red_brick_03`),...i(`marble_01`),...i(`white_plaster_02`),`ArtIC-182202`,`ArtIC-81545`,`ArtIC-47947`,...i(`floral_jacquard`)]:[`rock_face_03`,`snow_02`].flatMap(i),o=Math.log2(t)+1,s=e.createTexture({size:[t,t,a.length],format:`rgba8unorm`,mipLevelCount:o,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),c=document.createElement(`canvas`),l=c.getContext(`2d`),u=0,d=await Promise.all(a.map(async(e,i)=>{if(e===`lettering`)return Ju();let o=await O(`./materials/`+(t+`/`)+e+(n&&i<6?`.png`:`.jpg`));return r(++u/(a.length-Number(n))),o}));for(let[n,r]of d.entries()){let i=typeof r==`function`?await r():r;for(let r=0;r<o;r++){let a=t>>r;c.width=c.height=a,l.imageSmoothingQuality=`high`,l.drawImage(i,0,0,a,a),e.queue.copyExternalImageToTexture({source:c},{texture:s,origin:[0,0,n],mipLevel:r},[a,a])}i instanceof ImageBitmap&&i.close()}return s}async function Xu(e,t,n,r=(e,t)=>{},{adaptive:i=!1,lite:a=!1,phone:o=!1}={}){let s=await navigator.gpu?.requestAdapter();if(!s)throw Error(`Snowballed needs WebGPU. Try an up-to-date browser with hardware acceleration enabled.`);let c=i&&t===0,l=o||c,u=c&&!a,d=c&&s.features.has(`rg11b10ufloat-renderable`),f=d?`rg11b10ufloat`:`rgba16float`,p=await s.requestDevice({requiredFeatures:d?[`rg11b10ufloat-renderable`]:[],requiredLimits:{maxTextureDimension2D:s.limits.maxTextureDimension2D}});p.addEventListener(`uncapturederror`,e=>n(e.error.message)),p.lost.then(e=>n(`GPU connection lost. Reload to restart. `+e.message));let m=e.getContext(`webgpu`),h=navigator.gpu.getPreferredCanvasFormat();m.configure({device:p,format:h,alphaMode:`opaque`}),r(14,`Shaking snow off the rooftops…`);let g=[76,136,256][t],_=[2,1,.5][t]*V,v=qu(p,g),y=new Ku(p,[9,18,32][t]),b=0,x=0,S=0,C=0,w=0,T=14;function D(){let e=.04*b+.16*x+.16*S+.5*C+.14*w,t=14+44*e;t-T<.25||(T=t,r(t,e<.33?`Shaking snow off the rooftops…`:e<.7?`Unpacking the village…`:`Gathering the elves…`))}let O=t?1024:512,[k,A,,j,M]=await Promise.all([Yu(p,O,!1,e=>{b=e,D()}),Yu(p,O,!0,e=>{x=e,D()}),y.load().then(()=>{S=1,D()}),Jr(p,(e,t)=>{C=e,w=t,D()},a?512:t?2048:1024),se?null:E(`./relief/grades.raw`).then(e=>e.arrayBuffer())]);l&&await p.queue.onSubmittedWorkDone(),r(60,`Stringing lights across the valley…`);let N=p.createBuffer({size:1232,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),P=e=>p.createSampler({addressModeU:e,addressModeV:e,addressModeW:e,magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`,maxAnisotropy:t===2&&e===`repeat`?4:1}),F=(e,t,n,r=!1,i=0)=>p.createTexture({size:[e,t],format:n,usage:GPUTextureUsage.TEXTURE_BINDING|i|(r?GPUTextureUsage.STORAGE_BINDING:GPUTextureUsage.RENDER_ATTACHMENT)}),I=F(320,160,`rgba16float`,!0),ee=F(t?2048:1024,t?1536:768,`rgba8unorm`,!0,c?GPUTextureUsage.COPY_DST:0),te=t&&!c?128:64,L=p.createTexture({size:[te,te,te],dimension:`3d`,format:`rgba8unorm`,usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}),R=await p.createComputePipelineAsync({layout:`auto`,compute:{module:p.createShaderModule({code:Au}),entryPoint:`volume`}}),z=p.createCommandEncoder(),ne=z.beginComputePass();ne.setPipeline(R),ne.setBindGroup(0,p.createBindGroup({layout:R.getBindGroupLayout(0),entries:[{binding:0,resource:L.createView()}]})),ne.dispatchWorkgroups(te/4,te/4,te/4),ne.end(),p.queue.submit([z.finish()]);let re=p.createTexture({size:M?[1e3,750]:[1,1],format:`r8uint`,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING});if(M){if(M.byteLength!==75e4)throw Error(`Missing site survey`);p.queue.writeTexture({texture:re},M,{bytesPerRow:1e3},[1e3,750])}let B=[2048,1536],ie=p.createTexture({size:B,format:`rgba8unorm`,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING});p.queue.writeTexture({texture:ie},y.district.bytes,{bytesPerRow:B[0]*4},B);let ae=1024,oe=p.createTexture({size:[ae,ae],format:`rgba8unorm`,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING});p.queue.writeTexture({texture:oe},y.district.thaw,{bytesPerRow:ae*4},[ae,ae]);let ce=i&&!c,he=ce?Lt(Ou,`foliage`):null,ge=ce?Lt(Ou,`interior`):null,_e=ce?Lt(Ou,`building`):null,ve=ce?Lt(Ou,`vehicle`):null,H=Cu(p,y.district,t,(e,t)=>y.height(e,t),(e,t)=>y.ground(e,t),i,he&&_e&&ge&&ve?{interior:ge.materials,foliage:he.materials,building:_e.materials,vehicle:ve.materials}:void 0);l&&(r(65,`Setting the streetlights aglow…`),await Promise.all([p.queue.onSubmittedWorkDone(),new Promise(e=>setTimeout(e,750))]));let ye=await Pt(p,t,!c),xe=p.createTexture({size:[ye.texture.width,ye.texture.height],format:`depth32float`,usage:GPUTextureUsage.RENDER_ATTACHMENT}),Se=[1024,2048,4096][t],U=[512,2048,3072][t],W=p.createTexture({size:[Se,Se+U],format:`depth32float`,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}),Ce=p.createSampler({compare:`less-equal`,minFilter:`linear`,magFilter:`linear`}),we=[{buffer:N},P(`repeat`),y.continent.createView(),y.patches.createView(),y.lookup.createView(),P(`clamp-to-edge`),k.createView(),I.createView(),ee.createView(),L.createView(),re.createView(),ie.createView(),H?.mask.createView()??ie.createView(),ye.texture.createView(),W.createView(),Ce,...H?.views??[ie.createView(),re.createView(),ie.createView()],oe.createView(),{buffer:H?.lights.dynamic??p.createBuffer({size:jt,usage:GPUBufferUsage.STORAGE})},(A??k).createView()],G=(e,t,n,r=we)=>p.createBindGroup({layout:e.getBindGroupLayout(t),entries:n.map(e=>({binding:e,resource:r[e]}))});async function K(e){let t=p.createShaderModule({code:`const inhabited=true;const polar=`+se+`;
`+Nu+e}),n=(await t.getCompilationInfo()).messages.filter(e=>e.type===`error`);if(n.length)throw Error(n.map(e=>e.lineNum+` `+e.message).join(`
`));return t}async function Te(e,t,n,r){let i=await K(e),a=await p.createComputePipelineAsync({layout:`auto`,compute:{module:i,entryPoint:t}}),o=G(a,0,r),s=G(a,1,[0],[n.createView()]);return(e,r=1,i=1)=>{let c=e.beginComputePass({label:t});c.setPipeline(a),c.setBindGroup(0,o),c.setBindGroup(1,s),c.dispatchWorkgroups(n.width/(8*r),n.height/(8*i)),c.end()}}r(70,`Waking the northern lights…`);let Ee=await Te(Pu,`scatter`,I,[0]),De=await Te(Fu,`shadow`,ee,[0,2,5]);function Oe(e){let{sin:t,cos:n,PI:r}=Math,i=(e-12)*r/12,a=se?le(e):[-t(i),.58*n(i),.814616*n(i)],o=(e-1.8)*r/12;return{sun:a,moon:[-t(o),.5*n(o),-.866*n(o)]}}async function ke(){let e=F(ee.width,ee.height,`rgba8unorm`,!0,GPUTextureUsage.COPY_SRC),t=p.createBuffer({size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),n=await p.createComputePipelineAsync({layout:`auto`,compute:{module:await K(Fu),entryPoint:`shadowStrip`}}),r=G(n,0,[2,5]),i=G(n,1,[0,1],[e.createView(),{buffer:t}]),a=ee.height/16,o=-1,s=0,c=new Float32Array(8);return(l,u,d)=>{if(d){u===o&&s===16?l.copyTextureToTexture({texture:e},{texture:ee},[ee.width,ee.height]):De(l),o=(Math.round(u*100)+1)/100;let{sun:t,moon:n}=Oe(o);c.set(t),c.set(n,4),s=0}else if(s<16){c[3]=s++*a,p.queue.writeBuffer(t,0,c);let e=l.beginComputePass();e.setPipeline(n),e.setBindGroup(0,r),e.setBindGroup(1,i),e.dispatchWorkgroups(ee.width/8,a/8),e.end()}}}let Ae=c?await ke():null,je=t>0&&!c,Me=p.createTexture({dimension:`3d`,size:je?t===2?[240,136,48]:[144,80,32]:[1,1,1],format:`rgba16float`,usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}),Ne=je?await Te(Vu,`inversion`,Me,[0,1,5,7,8,9,14,15,20]):null,Pe=we.slice(),Fe=[768,1536,2048][t],Ie=F(Fe,Fe/4,`rgba16float`,!0),Le=Ie?await Te(zu,`mountains`,Ie,[0,2,5,8]):null;Ie&&(Pe[22]=Ie.createView());let Re=[512,1024,1536][t],ze=F(Re,Re/2,`rgba16float`,!0),Be=ze?await Te(Ru+Bu,`panorama`,ze,[0,1,7,9]):null;ze&&(Pe[7]=ze.createView());let Ve=p.createBuffer({size:1048576,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});Pe[26]={buffer:Ve},Pe[23]={buffer:H?.streets.buffer??p.createBuffer({size:16,usage:GPUBufferUsage.STORAGE})};let He=await K(ue+de+Iu+Lu+ju),Ue=await K(Ru+Hu),We=t?96:32,Ge=c?null:qu(p,We),Ke=Ge?await p.createRenderPipelineAsync({layout:`auto`,vertex:{module:He,entryPoint:`rangeMirror`,constants:{mirrorRadius:We}},fragment:{module:He,entryPoint:`mirrorRock`,targets:[{format:`rgba16float`}]},depthStencil:{format:`depth32float`,depthWriteEnabled:!0,depthCompare:`greater`}}):null,qe=Ke?G(Ke,0,[0,1,2,3,4,5,7,8,9,11,18,19],Pe):null,Je=await p.createRenderPipelineAsync({layout:`auto`,vertex:{module:He,entryPoint:`relief`},fragment:{module:He,entryPoint:`mountain`,constants:{distantRelief:+c,fastSurface:+c},targets:[{format:`rgba16float`}]},depthStencil:{format:`depth32float`,depthWriteEnabled:!0,depthCompare:`greater`}}),Ye=await p.createRenderPipelineAsync({layout:`auto`,vertex:{module:He,entryPoint:`outcrop`,buffers:[{arrayStride:12,attributes:[{shaderLocation:0,offset:0,format:`float32x3`}]},{arrayStride:32,stepMode:`instance`,attributes:[{shaderLocation:1,offset:0,format:`float32x4`},{shaderLocation:2,offset:16,format:`float32x4`}]}]},fragment:{module:He,entryPoint:`fracture`,targets:[{format:`rgba16float`}]},depthStencil:{format:`depth32float`,depthWriteEnabled:!0,depthCompare:`greater`}}),Xe=Mu(p),Ze=G(Ye,0,[0,1,5,6,8]),Qe=await p.createComputePipelineAsync({layout:`auto`,compute:{module:He,entryPoint:`scatterRocks`}}),$e=4096*(t?3:1),q=p.createBuffer({size:$e*32,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.STORAGE}),et=p.createBuffer({size:16,usage:GPUBufferUsage.INDIRECT|GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});p.queue.writeBuffer(et,0,new Uint32Array([Xe.count,0,0,0]));let tt=we.slice();tt[22]={buffer:q},tt[23]=Pe[23],tt[25]={buffer:et};let nt=G(Qe,0,[0,2,3,4,5,11,19,22,23,25],tt),rt=await p.createRenderPipelineAsync({layout:`auto`,vertex:{module:Ue,entryPoint:`fullscreen`},fragment:{module:Ue,entryPoint:`cloudPass`,constants:{fastSurface:+c},targets:[{format:`rgba16float`}]}}),it=G(rt,0,[0,1,7,9]),ot=await p.createRenderPipelineAsync({depthStencil:H?{format:`depth32float`,depthCompare:`always`,depthWriteEnabled:!1}:void 0,layout:`auto`,vertex:{module:Ue,entryPoint:`fullscreen`},fragment:{module:Ue,entryPoint:`air`,constants:{fastSurface:+c},targets:[{format:f}]}});r(79,`Waking the elves…`),j?.forEach((e,t)=>Pe[28+t]=e);let lt=H?await Tu(p,await K(ue+Eu+Du),H.firMeshes,t,Pe,c):null,ut=de,dt=H&&i;if(dt){let e=p.createTexture({size:fe(navigator.maxTouchPoints>0||p.limits.maxTextureDimension2D<7552),format:`r32uint`,usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}),t=await Te(me,`bakeStrikes`,e,[]),n=p.createCommandEncoder();t(n),p.queue.submit([n.finish()]),Pe[32]=e.createView(),Pe[33]=p.createSampler({addressModeU:`repeat`}),ut=pe(de,me)}let ft=`const nozzle=vec3f(${be.offset},${be.height},${be.stern});
  const domeRange:f32=${at[t]}.;
  const plumeRadius=${be.radius};
  const plumeLength=${be.reach};\n`+Ru+Hu+st+ue+ut+Iu+Eu+wu,[pt,mt,ht,gt,_t]=await Promise.all([K(ft+Ou),he?K(ft+he.code):null,_e?K(ft+_e.code):null,ve?K(ft+ve.code):null,ge?K(ft+ge.code):null]);H&&(Pe[25]={buffer:H.poses.buffer});let vt=H?[1,384,640][t]:1,yt=F(vt,vt,`rgba16float`),bt=F(vt,vt,`depth32float`),xt=p.createBuffer({size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});Pe[27]={buffer:xt};let St,Ct=[];function wt(e,t,n){if(!u||!t.includes(13)){let r=G(e,0,t,n);return()=>r}let r;return Ct.push(i=>{r=i?[i.other,i.scene].map(r=>{let i=n.slice();return i[13]=r.createView(),G(e,0,t,i)}):[]}),()=>r[bn]}let Tt=!1,Et=H&&i?await p.createRenderPipelineAsync({layout:`auto`,vertex:{module:pt,entryPoint:`fullscreen`},fragment:{module:pt,entryPoint:`blendBlast`,targets:[{format:f,blend:{color:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`},alpha:{srcFactor:`zero`,dstFactor:`one`}}}]},depthStencil:{format:`depth32float`,depthWriteEnabled:!1,depthCompare:`always`}}):null;async function Dt(e,t=!1,n){let r=n===`powder`,a=n===`cloud`||r,o=n===`character`||n===`changing`,s=i&&n===`character`,l=e===`windowPlayer`,u=e.startsWith(`rigid`),d=u||e.startsWith(`cast`),m=e===`canopy`,h=await p.createRenderPipelineAsync({layout:`auto`,vertex:{module:pt,entryPoint:s?`people`:e,buffers:[{arrayStride:24,attributes:[{shaderLocation:0,offset:0,format:`float32x4`},{shaderLocation:1,offset:16,format:`float32x2`}]},{arrayStride:32,stepMode:`instance`,attributes:[{shaderLocation:2,offset:0,format:`float32x4`},{shaderLocation:3,offset:16,format:`float32x4`}]}]},fragment:u?void 0:d?{module:pt,entryPoint:`cutoutShadow`,targets:[]}:{module:n===`foliage`?mt:n===`interior`?_t:n===`building`?ht:n===`vehicle`?gt:pt,constants:m?{fastSurface:+c}:t?void 0:{charactersOnly:+o,fastSurface:+c},entryPoint:n===`solid`?`solidCoverage`:t?`coverage`:a?r?`softBlast`:`blastCloud`:m?`smokedGlass`:`finishCity`,targets:[{format:m&&!r?f:`rgba16float`,writeMask:t?0:GPUColorWrite.ALL,blend:m?{color:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`},alpha:r?{srcFactor:`one`,dstFactor:`one-minus-src-alpha`}:{srcFactor:`zero`,dstFactor:`one`}}:void 0}]},depthStencil:r?void 0:{format:`depth32float`,depthWriteEnabled:s||t||d||l,depthCompare:d?`less`:s||t||m||l?`greater`:`equal`,depthBiasSlopeScale:d?1.4:0}}),g=Pe.slice(),_=dt?[32,33]:[];e===`reflection`&&(g[13]=ie.createView());let v=wt(h,u?[0]:n===`solid`?[0,25,28,29]:d||t?[0,5,21,25,28,29]:a?[0,1,5,7,9,25,28,29]:m?[0,1,5,6,7,8,9,20,22,25,26,27,28,29,..._]:[0,1,5,6,7,8,9,11,13,14,15,18,19,20,21,22,23,25,26,27,28,29,30,..._],g),y,b=null;return a?Ct.push(e=>{if(!e){b=null;return}let{deck:t,depth:n}=e,i=[we[0],Me.createView(),t.createView()];if(r&&Et){e.blastLayer=F(Math.ceil(n.width/2),Math.ceil(n.height/2),`rgba16float`);let t=we.slice();t[31]=e.blastLayer.createView(),e.blastGroup=G(Et,0,[0,5,31],t),i[6]=n.createView()}b=G(h,1,r?[1,2,6]:[1,2],i)}):m&&Ct.push(e=>{if(!e){y=[];return}let{deck:t,scene:n,other:r}=e;y=(r?[n,r]:[n]).map(e=>G(h,1,[0,1,2,3],[e.createView(),Me.createView(),t.createView(),yt.createView()]))}),r=>{if(r.setPipeline(h),r.setBindGroup(0,v()),!(o||n===`solid`||n===`foliage`||n===`building`||n===`interior`||n===`vehicle`)){if(a)r.setBindGroup(1,b);else if(l)H?.drawPlayer(r);else if(m)r.setBindGroup(1,y[bn]),H?.glaze(r,e=>{e&&Tt&&Et&&St?.blastGroup?(r.setPipeline(Et),r.setBindGroup(0,St.blastGroup),r.draw(3)):e?Bt(r):(r.setPipeline(h),r.setBindGroup(0,v()),r.setBindGroup(1,y[bn]))},Tt);else{let n=e===`castNear`||e===`rigidNear`?`near`:d?`regional`:e===`reflection`?`reflection`:`color`,i=e===`streets`&&!t?e=>{e===`foliage`?At(r):e===`vehicle`?Mt(r):e===`interior`?Ft(r):e===`building`?Rt(r):e===`character`?kt(r):e===`changing`?zt(r):(r.setPipeline(h),r.setBindGroup(0,v()))}:void 0,a=t&&e===`streets`&&nn?e=>{e?nn(r):(r.setPipeline(h),r.setBindGroup(0,v()))}:void 0;H?.draw(r,n,d?u:void 0,t,i,a)}}}}let Ot=H&&t?await Dt(`windowPlayer`):null,kt=H?await Dt(`streets`,!1,`character`):null,At=he?await Dt(`streets`,!1,`foliage`):null,Mt=ve?await Dt(`streets`,!1,`vehicle`):null,Ft=ge?await Dt(`streets`,!1,`interior`):null,Rt=_e?await Dt(`streets`,!1,`building`):null,zt=H&&i?await Dt(`streets`,!1,`changing`):null,Bt=H?await Dt(`canopy`,!1,`cloud`):null,Vt=Et?await Dt(`canopy`,!1,`powder`):null,Ht=H?await Dt(`canopy`):null,Ut=i?await p.createRenderPipelineAsync({layout:`auto`,vertex:{module:Ue,entryPoint:`fullscreen`},depthStencil:{format:`depth32float`,depthWriteEnabled:!0,depthCompare:`always`}}):null,Wt=-1/0,Gt=-1/0,Kt=-99,qt=new Float32Array(19),Jt=-99,Yt=0,Xt=0,Zt=0,Qt=H?await Dt(`rigidSun`):null,$t=U?await Dt(`rigidNear`):null,en=H?await Dt(`castShadow`):null,tn=U?await Dt(`castNear`):null,nn=H&&i?await Dt(`streets`,!0,`solid`):null,rn=H?await Dt(`streets`,!0):null,an=H&&!c?await Dt(`reflection`,!0):null,on=H?await Dt(`streets`):null,sn=H&&!c?await Dt(`reflection`):null;Pe[24]={buffer:H?.roots.buffer??p.createBuffer({size:16,usage:GPUBufferUsage.STORAGE})};let cn=wt(Je,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,23,24,26],Pe),ln=G(ot,0,[0,1,5,7,9]),un=await K(Ru+Hu+Nt),dn=await p.createRenderPipelineAsync({layout:`auto`,vertex:{module:un,entryPoint:`beacon`,buffers:[{arrayStride:16,stepMode:`instance`,attributes:[{shaderLocation:0,offset:0,format:`float32x4`}]}]},fragment:{module:un,entryPoint:`shine`,constants:{fastSurface:+c},targets:[{format:f,blend:{color:{srcFactor:`one`,dstFactor:`one`},alpha:{srcFactor:`zero`,dstFactor:`one`}}}]},primitive:{cullMode:`back`},depthStencil:{format:`depth32float`,depthWriteEnabled:!1,depthCompare:`greater`}}),fn=G(dn,0,[0,1,5,7,9]);r(86,`Polishing the sleigh runners…`);let pn=await It(p,c?0:t),mn=p.createShaderModule({code:ku}),hn=await p.createRenderPipelineAsync({layout:`auto`,vertex:{module:mn,entryPoint:`display`},fragment:{module:mn,entryPoint:`resolve`,constants:{detail:t?.38:0,nativeFilter:+c},targets:[{format:h}]}}),gn=t&&!c?await p.createRenderPipelineAsync({layout:`auto`,vertex:{module:Ue,entryPoint:`fullscreen`},fragment:{module:await K(st+ct),entryPoint:`accumulate`,targets:[{format:`rgba16float`}]}}):void 0,_n=gn&&G(gn,0,[0,5]),vn=H?.motion?.buffer??p.createBuffer({size:48,usage:GPUBufferUsage.STORAGE}),yn=p.createBuffer({size:96,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),bn=0,xn=0,Sn=-1,Cn,wn=new Float32Array(24),Tn=[[-7,-1],[1,-5],[-3,5],[5,1],[-5,-7],[3,-3],[-1,3],[7,7]],J=-99,En=-100,Dn=0,On=0,kn=0,An=-1,jn=new Float32Array(4);function Mn(e){if(!St)return;let{depth:t,scene:n,other:r,hdr:i,deck:a,lastDeck:o,blastLayer:s}=St;St=void 0;for(let e of Ct)e();for(let c of[t,n,r,i,a,o,s])c&&c!==e&&c.destroy();pn.release(),e||(xn=0),bn=0}function Nn(n,r){let a=e.clientWidth,o=e.clientHeight,s=Math.min(devicePixelRatio,p.limits.maxTextureDimension2D/Math.max(a,o,1)),l=Math.max(1,Math.round(a*s)),d=Math.max(1,Math.round(o*s));(e.width!==l||e.height!==d)&&(Mn(),l<e.width&&(e.width=l),d!==e.height&&(e.height=d),l>e.width&&(e.width=l));let h=H?.detail?.resolution??1,b=Math.max(1,Math.round(l*h)),x=Math.max(1,Math.round(d*h)),S;if(!St||St.scene.width!==b||St.scene.height!==x){St&&gn&&xn&&(S=bn?St.scene:St.other),Mn(S);let e=F(b,x,`depth32float`),n=F(b,x,`rgba16float`),r=F(b,x,f),i=gn||u?F(b,x,`rgba16float`):void 0,a=pn.resize(gn?n:r,gn?i:void 0),o=t===2?2:l>=3200?4:t?2:3,s=[Math.ceil(b/o),Math.ceil(x/o)],d=p.createTexture({size:s,format:`rgba16float`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_SRC}),m=p.createTexture({size:gn||c?s:[1,1],format:`rgba16float`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST});St={depth:e,scene:n,other:i,hdr:r,deck:d,lastDeck:m,skyHistory:p.createBindGroup({layout:rt.getBindGroupLayout(1),entries:[{binding:4,resource:m.createView()},{binding:5,resource:{buffer:yn}}]}),beaconWeather:H?G(dn,1,[1,2],[we[0],Me.createView(),d.createView()]):null,phases:(i?[n,i]:[n]).map((t,o)=>({source:G(hn,0,[0,1,2],[(gn?t:r).createView(),we[5],a]),input:G(ot,1,[0,1,2,3],[t.createView(),Me.createView(),d.createView(),e.createView()]),history:gn&&i?P(o?n:i,r,e):void 0}))};for(let e of Ct)e(St)}let{depth:C,scene:w,other:T,hdr:E,deck:D,lastDeck:O,skyHistory:k,beaconWeather:A,blastLayer:j,phases:M}=St;function P(e,t,n){return G(gn,1,[0,1,2,3,4],[t.createView(),e.createView(),{buffer:yn},n.createView(),{buffer:vn}])}let{input:I,source:ee}=M[bn],te=S?P(S,E,C):M[bn].history,L=bn&&T?T:w,{sin:R,cos:z,tan:ne,PI:re}=Math,{yaw:B,pitch:ie}=n,ae=[R(B)*z(ie),R(ie),-z(B)*z(ie)],oe=n.fov*re/180,V=Kn.multiply(Kn.perspectiveReverseZ(oe,b/x,.25),Kn.lookAt([0,0,0],ae,[0,1,0]));if(gn){let e=r-wn[19],t=n.x-wn[16],i=n.y-wn[17],a=n.z-wn[18];(Math.abs(J-n.hour)>.011||Sn!==n.weather||Math.hypot(t,i,a)>250||Math.abs(e)>1)&&(xn=0),Sn=n.weather,wn.set([t,i,a,xn/(xn+1)],16);let[o,s]=Tn[xn%8],c=o/(8*b),l=-s/(8*x);wn.set([o/16,s/16,xn%4,S?0:e],20),p.queue.writeBuffer(yn,0,wn),wn.set(V);for(let e=0;e<16;e+=4)V[e]+=c*V[e+3],V[e+1]+=l*V[e+3];let u=c*ne(oe/2)*b/x,d=l*ne(oe/2);ae[0]+=-u*z(B)+d*R(B)*R(ie),ae[1]-=d*z(ie),ae[2]+=-u*R(B)-d*z(B)*R(ie),wn.set([n.x,n.y,n.z,r],16),xn++}let{sun:ce,moon:le}=Oe(n.hour),ue=y.height(n.x,n.z),de=U&&n.y-ue<(t?450:80),fe=[n.x-wn[16],n.y-wn[17],n.z-wn[18]],pe=Math.hypot(...fe),me=c&&xn>0&&r-wn[19]<.08&&r>=wn[19]-.001&&Math.abs(n.hour-J)<.02&&Sn===n.weather&&pe<100,he=u&&me&&!(Cn&&pe>.25),ge=H?.detail?.reuseLighting?8:0,_e=[0,3,1,6,4,7,5,2][xn%8]|ge;Cn=void 0;let ve=Math.abs(n.x-16e3)<32&&n.z>-220&&n.z<617&&n.y<78+n.z*.088,be=[n.x-qt[16],n.y-qt[17],n.z-qt[18]],Ce=ve&&h<1&&xn>1&&r>=Gt&&r-Gt<.049&&Math.abs(Kt-n.hour)<.003&&Math.hypot(...be)<.25&&Math.abs(V[0]-qt[0])+Math.abs(V[5]-qt[5])+Math.abs(V[8]-qt[8])+Math.abs(V[9]-qt[9])<.08;Ce||(Gt=ve?r:-1/0,Kt=n.hour,qt.set(V),qt.set([n.x,n.y,n.z],16));let K=Math.abs(n.hour-J),Te=K>.002,ke=K>.02,je=Math.hypot(n.x-jn[0],n.y-jn[1],n.z-jn[2]),Pe=ke||An!==n.weather||Math.abs(r-jn[3])>.5||je>80,Fe=je>.5||n.y>900?2:4,Ie=new Float32Array([...V,n.x,n.y,n.z,r,z(B),0,R(B),ne(oe/2)*b/x,-R(B)*R(ie),z(ie),z(B)*R(ie),ne(oe/2),...ae,+(!!n.site&&n.survey),...ce,n.site?.[0]??0,...le,n.site?.[1]??0,b,x,g,_,[8,16,32][t],n.weather===0?n.climate?.[0]??0:+(n.weather===1),+(n.weather===2),+(n.weather===3),Math.round(n.x/512)*512,h<1?Math.round(ue/32)*32+80:ue+80,Math.round(n.z/512)*512,de?U:0,y.district.plan.lake?.x??0,y.district.plan.lake?.z??0,y.district.plan.lake?.level??0,n.hour,...n.climate??new Float32Array(20),...n.shoal??new Float32Array(200),...n.winter??[0,0,0,0],...(Ce?qt:wn).subarray(0,16),...Ce?be:fe,he?_e:Ce?-2:-1,l,d,h,+i,Dn%4,(Dn>>2)%Fe,On%4,On>>2]);if(c){let e=r-wn[19];wn.set([...fe,+me],16),wn.set([0,0,xn%4,e],20),p.queue.writeBuffer(yn,0,wn),wn.set(V),wn.set([n.x,n.y,n.z,r],16),Sn=n.weather,xn++}p.queue.writeBuffer(N,0,Ie);let Re=p.createCommandEncoder();(Te||Math.abs(n.y-En)>3)&&(Ee(Re),En=n.y),Ae?Ae(Re,n.hour,Te):Te&&De(Re),Te&&(J=n.hour),ke?(Le?.(Re),kn=0):(Te&&(kn=8),kn&&(Le?.(Re,4,2),On=(On+1)%8,kn--)),Pe?Be?.(Re):Be?.(Re,4,Fe),Dn=(Dn+7)%16,An=n.weather,jn.set(Ie.subarray(16,20)),Re.clearBuffer(et,4,4);let ze=Re.beginComputePass();ze.setPipeline(Qe),ze.setBindGroup(0,nt),ze.dispatchWorkgroups($e/64),ze.end();let Ve=e=>({view:e.createView(),loadOp:`clear`,clearValue:[0,0,0,0],storeOp:`store`}),He=Re.beginRenderPass({colorAttachments:[Ve(D)]});if(He.setPipeline(rt),He.setBindGroup(0,it),He.setBindGroup(1,k),He.draw(3),He.end(),(gn||c)&&Re.copyTextureToTexture({texture:D},{texture:O},[D.width,D.height]),H){H.view.update(Ie),H.update(n.x-16e3,n.y,n.z,r,n.hour,y.revision,y);let e=h===1||r<Wt||r-Wt>=.12||Math.abs(n.hour-Jt)>.003||Yt!==Ie[48]||Xt!==Ie[49]||Zt!==Ie[50];if(e||de){let t=Re.beginRenderPass({colorAttachments:[],depthStencilAttachment:{view:W.createView(),depthLoadOp:e?`clear`:`load`,depthClearValue:1,depthStoreOp:`store`}});e?(Wt=r,Yt=Ie[48],Xt=Ie[49],Zt=Ie[50],Jt=n.hour,t.setViewport(0,0,Se,Se,0,1),Qt?.(t),en?.(t)):(t.setViewport(0,Se,U,U,1,1),t.setPipeline(Ut),t.draw(3)),de&&(t.setViewport(0,Se,U,U,0,1),$t?.(t),tn?.(t)),t.end()}if(Ot){let e=H.windowView(Ie);if(p.queue.writeBuffer(xt,0,e),H.refreshPlayer(r)){let e=Re.beginRenderPass({label:`Window reflection`,colorAttachments:[Ve(yt)],depthStencilAttachment:{view:bt.createView(),depthLoadOp:`clear`,depthClearValue:0,depthStoreOp:`discard`}});Ot(e),e.end()}}if(sn&&!Ce){let e=Re.beginRenderPass({colorAttachments:[{view:ye.target,loadOp:`clear`,storeOp:`store`}],depthStencilAttachment:{view:xe.createView(),depthLoadOp:`clear`,depthClearValue:0,depthStoreOp:`discard`}});an?.(e),!ve&&Ke&&qe&&Ge&&(e.setPipeline(Ke),e.setBindGroup(0,qe),e.setIndexBuffer(Ge.index,`uint32`),e.drawIndexed(Ge.count),e.drawIndexed(Ge.count*.75,6,0,0,1)),sn(e),e.end(),ye.filter(Re)}}let Ue=Re.beginRenderPass({colorAttachments:[Ve(L)],depthStencilAttachment:{view:C.createView(),depthLoadOp:`clear`,depthClearValue:0,depthStoreOp:H?`store`:`discard`}});if(rn?.(Ue),Ue.setPipeline(Je),Ue.setBindGroup(0,cn()),Ue.setIndexBuffer(v.index,`uint32`),Ue.drawIndexed(v.count),Ue.drawIndexed(v.count*.75,Math.ceil(Math.log2((se?76e3:36e3)/(_*g))),0,0,1),Ue.setPipeline(Ye),Ue.setBindGroup(0,Ze),Ue.setVertexBuffer(0,Xe.buffer),Ue.setVertexBuffer(1,q),Ue.drawIndirect(et,0),on?.(Ue),lt&&(lt(Ue,!1),H.draw(Ue,`firs`),lt(Ue,!0),H.draw(Ue,`woodline`)),Ue.end(),Ne?.(Re),Tt=h<1&&!!j&&!!H?.hasClouds(),Tt&&j&&H){let e=Re.beginRenderPass({colorAttachments:[Ve(j)]});Vt(e),H.drawClouds(e),e.end()}let We=Re.beginRenderPass({colorAttachments:[Ve(E)],depthStencilAttachment:H?{view:C.createView(),depthReadOnly:!0}:void 0});if(We.setPipeline(ot),We.setBindGroup(0,ln),We.setBindGroup(1,I),We.draw(3),H&&(We.setPipeline(dn),We.setBindGroup(0,fn),We.setBindGroup(1,A),H.lights.draw(We)),Ht?.(We),We.end(),gn&&te&&_n){let e=Re.beginRenderPass({colorAttachments:[Ve(L)]});e.setPipeline(gn),e.setBindGroup(0,_n),e.setBindGroup(1,te),e.draw(3),e.end()}pn.draw(Re,bn),T&&(bn=1-bn);let tt=Re.beginRenderPass({colorAttachments:[Ve(m.getCurrentTexture())]});tt.setPipeline(hn),tt.setBindGroup(0,ee),tt.draw(3),tt.end(),p.queue.submit([Re.finish()]),S?.destroy()}return{draw:Nn,mobileStartup:l,releaseFrame:()=>Mn(),resetHistory:e=>{c&&e?Cn=e:(Cn=void 0,xn=0)},relief:y,device:p,city:H,coating:Ve,follow:H?.lights.follow}}var Zu=`modulepreload`,Qu=function(e,t){return new URL(e,t).href},$u={},ed={},td=function(e){return e.pathname.endsWith(`.css`)},nd=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},rd=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Qu(t,n);let r=s(t),i=td(r);return nd($u,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?ed[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:Zu,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete ed[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(ed[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},id=document.querySelector(`canvas`),ad=document.querySelector(`#status`),od=new URLSearchParams(location.search),sd=p()===0,cd=sd?d():void 0,ld=f(od),ud=ld===`lite`,dd=ud||ld===`auto`&&!0,fd=ud?0:dd?p():ld!==null&&[`0`,`1`,`2`].includes(ld)?Number(ld):+!navigator.maxTouchPoints,pd=``;function md(e){cd?.(),pd=e,ad.hidden=!1,ad.classList.add(`failed`),ad.querySelector(`#task`).textContent=e}async function hd(){let e=Xu(id,fd,md,(e,t)=>{if(pd)return;ad.style.setProperty(`--loaded`,e+`%`);let n=ad.querySelector(`#task`);n.textContent!==t&&(n.textContent=t)},{adaptive:dd,lite:ud,phone:sd});{let t=rd(()=>import(`./start-DgMWXhII.js`),__vite__mapDeps([0,1]),import.meta.url).catch(e=>{throw e instanceof TypeError?Error(`Couldn’t download the game.`,{cause:e}):e}),[n,{play:r}]=await Promise.all([e,t]);return r(n,id,ad,cd)}}hd().catch(e=>md(e.message));export{xa as $,Gt as $t,Vo as A,Fr as At,So as B,gn as Bt,Xo as C,p as Cn,ni as Ct,Yo as D,s as Dn,Ir as Dt,Ho as E,m as En,Nr as Et,Io as F,Cn as Ft,lo as G,Yt as Gt,yo as H,Wt as Ht,Lo as I,fn as It,Ya as J,tn as Jt,to as K,qt as Kt,Ao as L,ln as Lt,Po as M,cr as Mt,Fo as N,yn as Nt,Jo as O,a as On,Mr as Ot,Ro as P,hn as Pt,Aa as Q,nn as Qt,To as R,_n as Rt,as as S,x as Sn,Qr as St,Wo as T,_ as Tn,Xr as Tt,mo as U,en as Ut,bo as V,xn as Vt,go as W,Qt as Wt,Xa as X,Zt as Xt,qa as Y,Jt as Yt,Pa as Z,Kt as Zt,cs as _,ie as _n,ci as _t,Gc as a,K as an,da as at,ds as b,E as bn,ei as bt,Vc as c,qe as cn,ua as ct,Mc as d,ze as dn,ta as dt,Xt as en,ba as et,Ac as f,Se as fn,Ki as ft,ss as g,B as gn,Ti as gt,us as h,oe as hn,Z as ht,Nl as i,on as in,ma as it,Ko as j,jr as jt,qo as k,o as kn,Ar as kt,kc as l,Ye as ln,Zi as lt,rs as m,re as mn,Oi as mt,nu as n,Ut as nn,ya as nt,Wc as o,G as on,la as ot,Ms as p,xe as pn,Mi as pt,ro as q,$t as qt,ql as r,rn,ha as rt,Kc as s,Be as sn,ra as st,rd as t,an as tn,ja as tt,jc as u,Fe as un,Yi as ut,ns as v,ae as vn,ai as vt,Go as w,f as wn,qr as wt,os as x,y as xn,Zr as xt,ls as y,ne as yn,oi as yt,Eo as z,vn as zt};