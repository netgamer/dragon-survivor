var _p=Object.defineProperty;var Mp=(i,t,e)=>t in i?_p(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var Nh=(i,t,e)=>Mp(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const yp=""+new URL("white-egg-BYvHLeYs.webp",import.meta.url).href,Sp=""+new URL("spotted-egg-DFDnlvji.webp",import.meta.url).href,bp=""+new URL("forest-egg-Dw_IZfLQ.webp",import.meta.url).href,wp=""+new URL("fire-egg-ChZnWZ4f.webp",import.meta.url).href,Ep=""+new URL("ice-egg-BEFVn_Qz.webp",import.meta.url).href,Ap=""+new URL("thunder-egg-CMRwvceS.webp",import.meta.url).href,Tp=""+new URL("golden-egg-xaoK80yb.webp",import.meta.url).href,Cp=""+new URL("diamond-egg-QIeFIyTJ.webp",import.meta.url).href,zi={common:{key:"common",label:"일반",color:"#a9b8cf",glow:"rgba(170,186,210,0.55)",rank:0},rare:{key:"rare",label:"희귀",color:"#3fc8ff",glow:"rgba(63,200,255,0.65)",rank:1},epic:{key:"epic",label:"영웅",color:"#b673ff",glow:"rgba(182,115,255,0.7)",rank:2},legendary:{key:"legendary",label:"전설",color:"#ffd24d",glow:"rgba(255,210,77,0.75)",rank:3,rainbow:!0}},os=[{id:"white",name:"하얀 알",rarity:"common",weight:30,img:yp,banner:"🥚 하얀 알 획득!",desc:"어디서나 만날 수 있는 평범한 알. 그래도 첫 알은 언제나 두근거린다."},{id:"spotted",name:"점박이 알",rarity:"common",weight:26,img:Sp,banner:"🔵 점박이 알 획득!",desc:"민트빛 껍질에 동그란 점이 옹기종기. 톡톡 두드리면 웃음이 난다."},{id:"forest",name:"숲의 알",rarity:"common",weight:20,img:bp,banner:"🌿 숲의 알 획득!",desc:"이끼와 작은 잎사귀가 감싼 알. 귀를 대면 숲의 숨소리가 들린다."},{id:"fire",name:"불꽃 알",rarity:"rare",weight:11,img:wp,banner:"🔥 불꽃 알 획득!",desc:"흑요석 껍질 사이로 마그마가 흐른다. 만지면 따끈따끈."},{id:"ice",name:"얼음 알",rarity:"rare",weight:8,img:Ep,banner:"❄️ 얼음 알 획득!",desc:"사파이어빛 얼음 결정으로 빚은 알. 주위에 서리가 내린다."},{id:"thunder",name:"번개 알",rarity:"epic",weight:3.2,img:Ap,banner:"⚡ 번개 알 강림!!",desc:"보랏빛 플라스마가 감돈다. 손끝이 찌릿, 하늘이 노려보는 기분."},{id:"golden",name:"황금알",rarity:"epic",weight:1.4,img:Tp,banner:"⚡ 황금 번개!!",desc:"24K 순금에 용의 비늘이 새겨진 알. 만지는 순간 부자가 된 기분."},{id:"diamond",name:"다이아몬드알",rarity:"legendary",weight:.4,img:Cp,banner:"🌈 무지개 번개!!!",desc:"무지개 빛을 갈라 품은 전설의 알. 세상에 단 하나뿐인 빛."}],cs=Object.fromEntries(os.map(i=>[i.id,i])),Tu=os.reduce((i,t)=>i+t.weight,0);function Cu(i=Math.random){let t=i()*Tu;for(const e of os)if(t-=e.weight,t<0)return e;return os[os.length-1]}function Uh(i=Math.random){return Cu(i).id}function Rp(){const i={};for(const e of os)i[e.rarity]=(i[e.rarity]||0)+e.weight;const t=e=>{const n=Math.round(e/Tu*1e3)/10;return Number.isInteger(n)?`${n}%`:`${n.toFixed(1)}%`};return["common","rare","epic","legendary"].filter(e=>i[e]).map(e=>`${zi[e].label} ${t(i[e])}`).join(" · ")}const Fh="dragon-survivor.sound";class Pp{constructor(){this.enabled=!0,this.ctx=null,this.master=null,this.noiseBuf=null,this.lastTick=0,this.adPaused=!1;try{localStorage.getItem(Fh)==="off"&&(this.enabled=!1)}catch{}}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return!1;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.enabled?.9:0,this.master.connect(this.ctx.destination),this.noiseBuf=this._noiseBuffer()}return this.ctx.state==="suspended"&&this.ctx.resume(),!0}setEnabled(t){this.enabled=!!t,this.master&&(this.master.gain.cancelScheduledValues(this.ctx.currentTime),this.master.gain.setTargetAtTime(this.enabled?.9:0,this.ctx.currentTime,.02));try{localStorage.setItem(Fh,this.enabled?"on":"off")}catch{}}toggle(){return this.setEnabled(!this.enabled),this.enabled}get ready(){return!!this.ctx&&this.ctx.state==="running"&&this.enabled}pauseForAd(){if(this.adPaused=!0,this.ctx&&this.ctx.state==="running")try{this.ctx.suspend()}catch{}}resumeFromAd(){if(this.adPaused=!1,this.ctx&&this.ctx.state==="suspended")try{this.ctx.resume()}catch{}}_noiseBuffer(){const t=Math.floor(this.ctx.sampleRate*1.2),e=this.ctx.createBuffer(1,t,this.ctx.sampleRate),n=e.getChannelData(0);for(let s=0;s<t;s++)n[s]=Math.random()*2-1;return e}_tone({freq:t,to:e,dur:n=.18,type:s="sine",vol:r=.18,at:a=0,attack:o=.006}){if(!this.ready)return;const l=this.ctx.currentTime+a,c=this.ctx.createOscillator(),h=this.ctx.createGain();c.type=s,c.frequency.setValueAtTime(t,l),e&&c.frequency.exponentialRampToValueAtTime(Math.max(20,e),l+n),h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(r,l+o),h.gain.exponentialRampToValueAtTime(1e-4,l+n),c.connect(h).connect(this.master),c.start(l),c.stop(l+n+.02)}_noise({dur:t=.5,vol:e=.25,at:n=0,from:s=6e3,to:r=200,type:a="lowpass",q:o=1}){if(!this.ready||!this.noiseBuf)return;const l=this.ctx.currentTime+n,c=this.ctx.createBufferSource();c.buffer=this.noiseBuf;const h=this.ctx.createBiquadFilter();h.type=a,h.Q.value=o,h.frequency.setValueAtTime(s,l),h.frequency.exponentialRampToValueAtTime(Math.max(60,r),l+t);const d=this.ctx.createGain();d.gain.setValueAtTime(1e-4,l),d.gain.exponentialRampToValueAtTime(e,l+.01),d.gain.exponentialRampToValueAtTime(1e-4,l+t),c.connect(h).connect(d).connect(this.master),c.start(l),c.stop(l+t+.02)}tick(t=1){if(!this.ready)return;const e=this.ctx.currentTime;if(e-this.lastTick<.022)return;this.lastTick=e;const n=Math.max(0,Math.min(1,t));this._tone({freq:620+520*n,to:430+260*n,dur:.055,type:"triangle",vol:.055}),this._tone({freq:1800+900*n,dur:.02,type:"square",vol:.012})}click(){this.ready&&this._tone({freq:660,to:990,dur:.07,type:"triangle",vol:.06})}crack(t=1){if(!this.ready)return;const e=Math.max(.1,Math.min(1,t));this._noise({dur:.07+.1*e,vol:.05+.16*e,from:9e3,to:1800,type:"highpass",q:2}),this._tone({freq:150-30*e,to:55,dur:.1+.06*e,type:"square",vol:.04+.05*e})}burst(t=1){if(!this.ready)return;this._noise({dur:.5,vol:.24,from:7e3,to:250,type:"lowpass",q:.8}),this._tone({freq:180,to:46,dur:.4,type:"sine",vol:.3}),this._tone({freq:90,to:40,dur:.55,type:"triangle",vol:.18,at:.02}),[523.25,659.25,783.99,1046.5,1318.5,1567.98].slice(0,3+t).forEach((n,s)=>this._tone({freq:n,dur:.34,type:"triangle",vol:.1,at:.1+s*.07})),this._noise({dur:.9,vol:.07,at:.2,from:12e3,to:5e3,type:"highpass"})}reveal(t=0){if(!this.ready)return;if(t<=0){this._tone({freq:523.25,dur:.22,type:"sine",vol:.16}),this._tone({freq:783.99,dur:.34,type:"sine",vol:.13,at:.09});return}if(t===1){[523.25,659.25,783.99,1046.5].forEach((n,s)=>this._tone({freq:n,dur:.26,type:"triangle",vol:.14,at:s*.065})),this._noise({dur:.3,vol:.05,at:.05,from:9e3,to:3e3,type:"highpass"});return}if(t===2){this._noise({dur:.55,vol:.2,at:0,from:7e3,to:300}),this._tone({freq:90,to:42,dur:.5,type:"sine",vol:.3}),[659.25,830.61,987.77,1318.5].forEach((n,s)=>this._tone({freq:n,dur:.3,type:"sawtooth",vol:.075,at:.05+s*.07})),this._tone({freq:1567.98,dur:.6,type:"sine",vol:.1,at:.36});return}this._noise({dur:.9,vol:.28,at:0,from:9e3,to:200}),this._tone({freq:70,to:30,dur:.9,type:"sine",vol:.4});const e=[523.25,659.25,783.99,1046.5,1318.5,1567.98,2093];e.forEach((n,s)=>this._tone({freq:n,dur:.42,type:"triangle",vol:.12,at:.06+s*.062})),e.forEach((n,s)=>this._tone({freq:n*2,dur:.5,type:"sine",vol:.05,at:.2+s*.062})),this._tone({freq:2093,dur:1.1,type:"sine",vol:.1,at:.55}),this._tone({freq:2637,dur:1.1,type:"sine",vol:.07,at:.66}),this._noise({dur:1.2,vol:.07,at:.5,from:12e3,to:6e3,type:"highpass"})}shoot(t="white"){if(!this.ready)return;const e=this.ctx.currentTime;if(this._lastShot&&e-this._lastShot<.045)return;this._lastShot=e;const n={fire:[420,180,"sawtooth",.05],ice:[880,1320,"triangle",.045],thunder:[1200,2400,"square",.03],forest:[520,760,"sine",.045],gold:[220,110,"sawtooth",.05],diamond:[1600,2600,"triangle",.035],white:[760,1180,"sine",.04],spotted:[640,980,"triangle",.04]},[s,r,a,o]=n[t]||n.white;this._tone({freq:s,to:r,dur:.09,type:a,vol:o})}skill(t="white"){if(!this.ready)return;const e={fire:180,ice:720,thunder:900,forest:420,gold:140,diamond:1400,white:620,spotted:520}[t]||460;this._noise({dur:.36,vol:.07,from:5e3,to:900,type:"lowpass",q:.9}),this._tone({freq:e,to:e*2.2,dur:.3,type:"triangle",vol:.1}),this._tone({freq:e*.5,to:e,dur:.35,type:"sine",vol:.08,at:.02})}zap(){this.ready&&(this._noise({dur:.18,vol:.1,from:11e3,to:3e3,type:"highpass",q:3}),this._tone({freq:2200,to:600,dur:.16,type:"sawtooth",vol:.05}))}kill(){if(!this.ready)return;const t=this.ctx.currentTime;this._lastKill&&t-this._lastKill<.06||(this._lastKill=t,this._tone({freq:240,to:90,dur:.08,type:"square",vol:.03}))}hurt(){this.ready&&(this._noise({dur:.24,vol:.13,from:1800,to:200,type:"lowpass",q:1.2}),this._tone({freq:140,to:60,dur:.26,type:"sawtooth",vol:.12}))}pickup(){if(!this.ready)return;const t=this.ctx.currentTime;this._lastPick&&t-this._lastPick<.07||(this._lastPick=t,this._tone({freq:1180,to:1720,dur:.06,type:"sine",vol:.03}))}levelup(){this.ready&&([523.25,659.25,783.99,1046.5,1318.5].forEach((t,e)=>this._tone({freq:t,dur:.3,type:"triangle",vol:.11,at:e*.06})),this._noise({dur:.5,vol:.05,from:9e3,to:4e3,type:"highpass"}))}upgrade(){this.ready&&[680,880,1180].forEach((t,e)=>this._tone({freq:t,dur:.16,type:"triangle",vol:.08,at:e*.05}))}boss(){this.ready&&(this._tone({freq:70,to:42,dur:1.1,type:"sawtooth",vol:.18}),this._tone({freq:105,to:62,dur:1,type:"square",vol:.07,at:.05}),this._noise({dur:1.2,vol:.06,from:900,to:120,type:"lowpass",q:1}))}battleStart(){this.ready&&[392,523.25,659.25].forEach((t,e)=>this._tone({freq:t,dur:.32,type:"triangle",vol:.09,at:e*.07}))}victory(){if(!this.ready)return;[523.25,659.25,783.99,1046.5,1318.5,1567.98,2093].forEach((e,n)=>this._tone({freq:e,dur:.4,type:"triangle",vol:.12,at:n*.09})),this._noise({dur:1.1,vol:.06,at:.2,from:12e3,to:6e3,type:"highpass"})}defeat(){this.ready&&([392,349.23,293.66,220].forEach((t,e)=>this._tone({freq:t,dur:.42,type:"triangle",vol:.1,at:e*.13})),this._tone({freq:110,to:55,dur:.9,type:"sine",vol:.12,at:.3}))}}const ys=(i,t,e)=>i<t?t:i>e?e:i,Lp=i=>1-Math.pow(1-i,3.2);class Ip{constructor({el:t,track:e,frame:n,onTick:s}){for(this.el=t,this.track=e,this.frame=n,this.onTick=s||(()=>{}),this.items=[],this.cards=new Map,this.p=0,this.cardW=220,this.cardH=272,this.pitch=202,this.spinning=!1,this.winIndex=-1;this.items.length<60;)this.items.push(Uh());this.render(this.p),this._measure(),this.render(this.p),window.addEventListener("resize",()=>{this._measure(),this.render(this.p)})}_measure(){const t=this.cards.get(Math.round(this.p))||this.cards.values().next().value;if(!t)return;const e=t.offsetWidth,n=t.offsetHeight;e>0&&(this.cardW=e,this.cardH=n,this.pitch=e*.8)}_fill(t){for(;this.items.length<=t;)this.items.push(Uh())}_makeCard(t){const e=document.createElement("div");return e.className="card",e.dataset.index=String(t),e.innerHTML='<div class="card-art"><img alt="" draggable="false" decoding="async" /></div><div class="card-veil"></div><div class="card-name"></div>',this.track.appendChild(e),this._paintCard(e,this.items[t]),e}_paintCard(t,e){var r;const n=cs[e]||cs.white;t.dataset.egg=e,t.dataset.rarity=n.rarity,t.dataset.rank=String((r={common:0,rare:1,epic:2,legendary:3}[n.rarity])!=null?r:0);const s=t.querySelector("img");s.getAttribute("src")!==n.img&&(s.src=n.img,s.alt=n.name),t.querySelector(".card-name").textContent=n.name}render(t){const e=Math.floor(t)-5,n=Math.ceil(t)+5;for(const[s,r]of this.cards)(s<e-1||s>n+1)&&(r.remove(),this.cards.delete(s));for(let s=e;s<=n;s++){let r=this.cards.get(s);r?r.dataset.egg!==this.items[s]&&this._paintCard(r,this.items[s]):(r=this._makeCard(s),this.cards.set(s,r));const a=s-t,o=ys(a,-5,5),l=ys(-o*30,-66,66),c=a*this.pitch,h=-Math.abs(o)*this.cardW*.72,d=1/(1+Math.abs(o)*.05),u=ys(1-Math.abs(o)*.24,.05,1);r.style.transform=`translate3d(${c.toFixed(1)}px, 0, ${h.toFixed(1)}px) rotateY(${l.toFixed(1)}deg) scale(${d.toFixed(3)})`,r.style.opacity=u.toFixed(3),r.style.zIndex=String(400-Math.round(Math.abs(o)*10)),r.classList.toggle("is-center",Math.abs(a)<.5),r.classList.toggle("is-win",s===this.winIndex&&Math.abs(a)<.5),r.querySelector(".card-veil").style.opacity=ys(Math.abs(o)*.38,0,.86).toFixed(3)}}spinTo(t,{duration:e=4200,distance:n=38}={}){if(this.spinning)return Promise.resolve(null);this.spinning=!0,this.el.classList.add("spinning");const s=this.p,r=Math.round(s+n);return this._fill(r+12),this.items[r]=t,this.winIndex=-1,new Promise(a=>{const o=performance.now();let l=Math.round(s);const c=h=>{const d=ys((h-o)/e,0,1);let u=s+(r-s)*Lp(d);if(d>.8){const p=(d-.8)/.2;u+=Math.sin(p*Math.PI*2.6)*(1-p)*(1-p)*.45}this.p=u,this.render(u);const f=Math.round(u);if(f!==l){l=f;const p=ys((r-u)/10,0,1);this.onTick(p,Math.max(0,r-u))}d<1?requestAnimationFrame(c):(this.p=r,this.winIndex=r,this.render(r),this.spinning=!1,this.el.classList.remove("spinning"),a(this.items[r]))};requestAnimationFrame(c)})}setFrameColor(t,e){this.el.style.setProperty("--rar",t),this.el.style.setProperty("--rar-glow",e||t)}centerRect(){return this.frame.getBoundingClientRect()}}const er=[{id:"bg",ko:"배경",parts:[{id:"ivory",name:"상아빛 배경",element:"white",rarity:"common",img:"parts/bg/ivory.webp",thumb:"parts/thumb/bg/ivory.webp"},{id:"spotted",name:"점박이 배경",element:"spotted",rarity:"common",img:"parts/bg/spotted.webp",thumb:"parts/thumb/bg/spotted.webp"},{id:"moss",name:"이끼빛 배경",element:"forest",rarity:"common",img:"parts/bg/moss.webp",thumb:"parts/thumb/bg/moss.webp"},{id:"sandstone",name:"사암빛 배경",element:"white",rarity:"common",img:"parts/bg/sandstone.webp",thumb:"parts/thumb/bg/sandstone.webp"},{id:"magma",name:"용암 배경",element:"fire",rarity:"rare",img:"parts/bg/magma.webp",thumb:"parts/thumb/bg/magma.webp"},{id:"frost",name:"빙하 배경",element:"ice",rarity:"rare",img:"parts/bg/frost.webp",thumb:"parts/thumb/bg/frost.webp"},{id:"pearl",name:"진주 배경",element:"ice",rarity:"rare",img:"parts/bg/pearl.webp",thumb:"parts/thumb/bg/pearl.webp"},{id:"storm",name:"뇌광 배경",element:"thunder",rarity:"epic",img:"parts/bg/storm.webp",thumb:"parts/thumb/bg/storm.webp"},{id:"gilded",name:"황금 배경",element:"gold",rarity:"epic",img:"parts/bg/gilded.webp",thumb:"parts/thumb/bg/gilded.webp"},{id:"tempest",name:"폭풍 배경",element:"thunder",rarity:"epic",img:"parts/bg/tempest.webp",thumb:"parts/thumb/bg/tempest.webp"},{id:"prism",name:"다이아 배경",element:"diamond",rarity:"legendary",img:"parts/bg/prism.webp",thumb:"parts/thumb/bg/prism.webp"},{id:"opal",name:"오팔 배경",element:"diamond",rarity:"legendary",img:"parts/bg/opal.webp",thumb:"parts/thumb/bg/opal.webp"}]},{id:"wings",ko:"날개",parts:[{id:"ivory",name:"상아빛 날개",element:"white",rarity:"common",img:"parts/wings/ivory.webp",thumb:"parts/thumb/wings/ivory.webp"},{id:"spotted",name:"점박이 날개",element:"spotted",rarity:"common",img:"parts/wings/spotted.webp",thumb:"parts/thumb/wings/spotted.webp"},{id:"moss",name:"이끼빛 날개",element:"forest",rarity:"common",img:"parts/wings/moss.webp",thumb:"parts/thumb/wings/moss.webp"},{id:"sandstone",name:"사암빛 날개",element:"white",rarity:"common",img:"parts/wings/sandstone.webp",thumb:"parts/thumb/wings/sandstone.webp"},{id:"magma",name:"용암 날개",element:"fire",rarity:"rare",img:"parts/wings/magma.webp",thumb:"parts/thumb/wings/magma.webp"},{id:"frost",name:"빙하 날개",element:"ice",rarity:"rare",img:"parts/wings/frost.webp",thumb:"parts/thumb/wings/frost.webp"},{id:"pearl",name:"진주 날개",element:"ice",rarity:"rare",img:"parts/wings/pearl.webp",thumb:"parts/thumb/wings/pearl.webp"},{id:"storm",name:"뇌광 날개",element:"thunder",rarity:"epic",img:"parts/wings/storm.webp",thumb:"parts/thumb/wings/storm.webp"},{id:"gilded",name:"황금 날개",element:"gold",rarity:"epic",img:"parts/wings/gilded.webp",thumb:"parts/thumb/wings/gilded.webp"},{id:"tempest",name:"폭풍 날개",element:"thunder",rarity:"epic",img:"parts/wings/tempest.webp",thumb:"parts/thumb/wings/tempest.webp"},{id:"prism",name:"다이아 날개",element:"diamond",rarity:"legendary",img:"parts/wings/prism.webp",thumb:"parts/thumb/wings/prism.webp"},{id:"opal",name:"오팔 날개",element:"diamond",rarity:"legendary",img:"parts/wings/opal.webp",thumb:"parts/thumb/wings/opal.webp"}]},{id:"body",ko:"몸",parts:[{id:"ivory",name:"상아빛 비늘",element:"white",rarity:"common",img:"parts/body/ivory.webp",thumb:"parts/thumb/body/ivory.webp"},{id:"spotted",name:"점박이 비늘",element:"spotted",rarity:"common",img:"parts/body/spotted.webp",thumb:"parts/thumb/body/spotted.webp"},{id:"moss",name:"이끼빛 비늘",element:"forest",rarity:"common",img:"parts/body/moss.webp",thumb:"parts/thumb/body/moss.webp"},{id:"sandstone",name:"사암빛 비늘",element:"white",rarity:"common",img:"parts/body/sandstone.webp",thumb:"parts/thumb/body/sandstone.webp"},{id:"magma",name:"용암 비늘",element:"fire",rarity:"rare",img:"parts/body/magma.webp",thumb:"parts/thumb/body/magma.webp"},{id:"frost",name:"빙하 비늘",element:"ice",rarity:"rare",img:"parts/body/frost.webp",thumb:"parts/thumb/body/frost.webp"},{id:"pearl",name:"진주 비늘",element:"ice",rarity:"rare",img:"parts/body/pearl.webp",thumb:"parts/thumb/body/pearl.webp"},{id:"storm",name:"뇌광 비늘",element:"thunder",rarity:"epic",img:"parts/body/storm.webp",thumb:"parts/thumb/body/storm.webp"},{id:"gilded",name:"황금 비늘",element:"gold",rarity:"epic",img:"parts/body/gilded.webp",thumb:"parts/thumb/body/gilded.webp"},{id:"tempest",name:"폭풍 비늘",element:"thunder",rarity:"epic",img:"parts/body/tempest.webp",thumb:"parts/thumb/body/tempest.webp"},{id:"prism",name:"다이아 비늘",element:"diamond",rarity:"legendary",img:"parts/body/prism.webp",thumb:"parts/thumb/body/prism.webp"},{id:"opal",name:"오팔 비늘",element:"diamond",rarity:"legendary",img:"parts/body/opal.webp",thumb:"parts/thumb/body/opal.webp"}]},{id:"eyes",ko:"눈",parts:[{id:"ivory",name:"상아빛 눈",element:"white",rarity:"common",img:"parts/eyes/ivory.webp",thumb:"parts/thumb/eyes/ivory.webp"},{id:"spotted",name:"점박이 눈",element:"spotted",rarity:"common",img:"parts/eyes/spotted.webp",thumb:"parts/thumb/eyes/spotted.webp"},{id:"moss",name:"이끼빛 눈",element:"forest",rarity:"common",img:"parts/eyes/moss.webp",thumb:"parts/thumb/eyes/moss.webp"},{id:"sandstone",name:"사암빛 눈",element:"white",rarity:"common",img:"parts/eyes/sandstone.webp",thumb:"parts/thumb/eyes/sandstone.webp"},{id:"magma",name:"용암 눈",element:"fire",rarity:"rare",img:"parts/eyes/magma.webp",thumb:"parts/thumb/eyes/magma.webp"},{id:"frost",name:"빙하 눈",element:"ice",rarity:"rare",img:"parts/eyes/frost.webp",thumb:"parts/thumb/eyes/frost.webp"},{id:"pearl",name:"진주 눈",element:"ice",rarity:"rare",img:"parts/eyes/pearl.webp",thumb:"parts/thumb/eyes/pearl.webp"},{id:"storm",name:"뇌광 눈",element:"thunder",rarity:"epic",img:"parts/eyes/storm.webp",thumb:"parts/thumb/eyes/storm.webp"},{id:"gilded",name:"황금 눈",element:"gold",rarity:"epic",img:"parts/eyes/gilded.webp",thumb:"parts/thumb/eyes/gilded.webp"},{id:"tempest",name:"폭풍 눈",element:"thunder",rarity:"epic",img:"parts/eyes/tempest.webp",thumb:"parts/thumb/eyes/tempest.webp"},{id:"prism",name:"다이아 눈",element:"diamond",rarity:"legendary",img:"parts/eyes/prism.webp",thumb:"parts/thumb/eyes/prism.webp"},{id:"opal",name:"오팔 눈",element:"diamond",rarity:"legendary",img:"parts/eyes/opal.webp",thumb:"parts/thumb/eyes/opal.webp"}]},{id:"horns",ko:"뿔",parts:[{id:"ivory",name:"상아빛 뿔",element:"white",rarity:"common",img:"parts/horns/ivory.webp",thumb:"parts/thumb/horns/ivory.webp"},{id:"spotted",name:"점박이 뿔",element:"spotted",rarity:"common",img:"parts/horns/spotted.webp",thumb:"parts/thumb/horns/spotted.webp"},{id:"moss",name:"이끼빛 뿔",element:"forest",rarity:"common",img:"parts/horns/moss.webp",thumb:"parts/thumb/horns/moss.webp"},{id:"sandstone",name:"사암빛 뿔",element:"white",rarity:"common",img:"parts/horns/sandstone.webp",thumb:"parts/thumb/horns/sandstone.webp"},{id:"magma",name:"용암 뿔",element:"fire",rarity:"rare",img:"parts/horns/magma.webp",thumb:"parts/thumb/horns/magma.webp"},{id:"frost",name:"빙하 뿔",element:"ice",rarity:"rare",img:"parts/horns/frost.webp",thumb:"parts/thumb/horns/frost.webp"},{id:"pearl",name:"진주 뿔",element:"ice",rarity:"rare",img:"parts/horns/pearl.webp",thumb:"parts/thumb/horns/pearl.webp"},{id:"storm",name:"뇌광 뿔",element:"thunder",rarity:"epic",img:"parts/horns/storm.webp",thumb:"parts/thumb/horns/storm.webp"},{id:"gilded",name:"황금 뿔",element:"gold",rarity:"epic",img:"parts/horns/gilded.webp",thumb:"parts/thumb/horns/gilded.webp"},{id:"tempest",name:"폭풍 뿔",element:"thunder",rarity:"epic",img:"parts/horns/tempest.webp",thumb:"parts/thumb/horns/tempest.webp"},{id:"prism",name:"다이아 뿔",element:"diamond",rarity:"legendary",img:"parts/horns/prism.webp",thumb:"parts/thumb/horns/prism.webp"},{id:"opal",name:"오팔 뿔",element:"diamond",rarity:"legendary",img:"parts/horns/opal.webp",thumb:"parts/thumb/horns/opal.webp"}]},{id:"acc",ko:"장식",parts:[{id:"ivory",name:"상아빛 목걸이",element:"white",rarity:"common",img:"parts/acc/ivory.webp",thumb:"parts/thumb/acc/ivory.webp"},{id:"spotted",name:"점박이 목걸이",element:"spotted",rarity:"common",img:"parts/acc/spotted.webp",thumb:"parts/thumb/acc/spotted.webp"},{id:"moss",name:"이끼빛 목걸이",element:"forest",rarity:"common",img:"parts/acc/moss.webp",thumb:"parts/thumb/acc/moss.webp"},{id:"sandstone",name:"사암빛 목걸이",element:"white",rarity:"common",img:"parts/acc/sandstone.webp",thumb:"parts/thumb/acc/sandstone.webp"},{id:"magma",name:"용암 목걸이",element:"fire",rarity:"rare",img:"parts/acc/magma.webp",thumb:"parts/thumb/acc/magma.webp"},{id:"frost",name:"빙하 목걸이",element:"ice",rarity:"rare",img:"parts/acc/frost.webp",thumb:"parts/thumb/acc/frost.webp"},{id:"pearl",name:"진주 목걸이",element:"ice",rarity:"rare",img:"parts/acc/pearl.webp",thumb:"parts/thumb/acc/pearl.webp"},{id:"storm",name:"뇌광 목걸이",element:"thunder",rarity:"epic",img:"parts/acc/storm.webp",thumb:"parts/thumb/acc/storm.webp"},{id:"gilded",name:"황금 목걸이",element:"gold",rarity:"epic",img:"parts/acc/gilded.webp",thumb:"parts/thumb/acc/gilded.webp"},{id:"tempest",name:"폭풍 목걸이",element:"thunder",rarity:"epic",img:"parts/acc/tempest.webp",thumb:"parts/thumb/acc/tempest.webp"},{id:"prism",name:"다이아 목걸이",element:"diamond",rarity:"legendary",img:"parts/acc/prism.webp",thumb:"parts/thumb/acc/prism.webp"},{id:"opal",name:"오팔 목걸이",element:"diamond",rarity:"legendary",img:"parts/acc/opal.webp",thumb:"parts/thumb/acc/opal.webp"}]}],si=Object.fromEntries(er.flatMap(i=>i.parts.map(t=>[`${i.id}:${t.id}`,t]))),Dp=.8,Np={white:["white","spotted"],spotted:["spotted","white","forest"],forest:["forest","spotted"],fire:["fire","gold"],ice:["ice","white"],thunder:["thunder","gold"],golden:["gold","fire"],gold:["gold","fire"],diamond:["diamond","thunder"]},Oo={white:{ko:"하양",adj:"상아빛",color:"#FFF0D2",glow:"rgba(255,232,184,.6)",icon:"🤍"},spotted:{ko:"점박이",adj:"점무늬",color:"#A8EFDA",glow:"rgba(140,255,224,.55)",icon:"🩵"},forest:{ko:"숲",adj:"이끼빛",color:"#A6D37E",glow:"rgba(155,255,122,.55)",icon:"🌿"},fire:{ko:"불꽃",adj:"화염",color:"#FF9251",glow:"rgba(255,122,49,.65)",icon:"🔥"},ice:{ko:"얼음",adj:"서리",color:"#A6E4FF",glow:"rgba(122,230,255,.6)",icon:"❄️"},thunder:{ko:"번개",adj:"뇌광",color:"#BB8CFF",glow:"rgba(196,155,255,.6)",icon:"⚡"},gold:{ko:"황금",adj:"황금",color:"#FFD35C",glow:"rgba(255,198,58,.6)",icon:"👑"},golden:{ko:"황금",adj:"황금",color:"#FFD35C",glow:"rgba(255,198,58,.6)",icon:"👑"},diamond:{ko:"다이아",adj:"다이아",color:"#DFF3FF",glow:"rgba(198,245,255,.7)",icon:"💎"}},kh={common:50,rare:30,epic:15,legendary:5},Rl={common:0,rare:1,epic:2,legendary:3},Up=["common","rare","epic","legendary"],Fp=Object.fromEntries(er.map(i=>[i.id,i.parts]));function Ru(i,t){return(Np[t]||[t]).includes(i)}function kp(i,t){const e=i.reduce((s,r)=>s+kh[r.rarity],0);let n=t()*e;for(const s of i)if(n-=kh[s.rarity],n<0)return s;return i[i.length-1]}function Op(i,t,e=Math.random){const n=Fp[i],s=e()<Dp;let r=n.filter(a=>Ru(a.element,t)===s);return r.length||(r=n),kp(r,e)}function Dc(i,t=Math.random){const e={};let n=0,s=0;for(const r of er){const a=Op(r.id,i,t);e[r.id]=a.id,n=Math.max(n,Rl[a.rarity]),Ru(a.element,i)&&s++}return{egg:i,parts:e,rarity:Up[n],affinity:s/er.length}}function Nc(i,t){return er.map(e=>{const n=si[`${e.id}:${i.parts[e.id]}`];return{layer:e.id,layerKo:e.ko,part:n,url:t+n.img,rarity:n.rarity}})}function oo(i){return zi[i.rarity]||zi.common}function wi(i){const t=si[`body:${i.parts.body}`];return t&&t.element||i.egg}function Gi(i){return`${(Oo[wi(i)]||Oo[i.egg]||Oo.white).adj} 드래곤`}function Bp(i){const t=Nc(i,"");return t.reduce((e,n)=>Rl[n.rarity]>Rl[e.rarity]?n:e,t[0])}const Bo="dragon-survivor.save.v1",fa=240,Oh=320,Bh=260,sa=[{id:"atk",name:"공격력",icon:"⚔️",unit:.06,max:25,base:80,growth:1.17,desc:i=>`모든 공격 피해 +${Math.round(i*6)}%`},{id:"aspd",name:"공격속도",icon:"💨",unit:.04,max:20,base:100,growth:1.2,desc:i=>`기본 공격 속도 +${Math.round(i*4)}%`},{id:"hp",name:"최대 체력",icon:"❤️",unit:.05,max:25,base:80,growth:1.18,desc:i=>`최대 체력 +${Math.round(i*5)}%`},{id:"move",name:"이동속도",icon:"👣",unit:.03,max:15,base:120,growth:1.2,desc:i=>`이동 속도 +${Math.round(i*3)}%`},{id:"magnet",name:"획득 범위",icon:"🧲",unit:.09,max:15,base:90,growth:1.19,desc:i=>`경험치 자석 범위 +${Math.round(i*9)}%`},{id:"gold",name:"골드 보너스",icon:"💰",unit:.05,max:20,base:115,growth:1.2,desc:i=>`골드 획득 +${Math.round(i*5)}%`},{id:"skillPower",name:"속성 스킬 위력",icon:"✨",unit:.06,max:20,base:130,growth:1.19,desc:i=>`속성 스킬 피해 +${Math.round(i*6)}%`},{id:"skillSize",name:"속성 스킬 범위",icon:"🌊",unit:.04,max:12,base:140,growth:1.2,desc:i=>`속성 스킬 범위 +${Math.round(i*4)}%`},{id:"skillCd",name:"스킬 쿨타임 감소",icon:"⏱️",unit:.03,max:12,base:155,growth:1.21,desc:i=>`속성 스킬 쿨타임 -${Math.round(i*3)}%`}],Pl=Object.fromEntries(sa.map(i=>[i.id,i]));function zh(i,t){const e=i.base*Math.pow(i.growth,t);return Math.round(e/10)*10}const Ll=30,zp=100,Gp=1.18,Hp=.012;function Gh(i){const t=Math.max(1,Math.floor(Number(i)||1));return Math.round(zp*Math.pow(Gp,t-1))}function Il(i){return Math.max(0,Math.floor(Number(i&&i.xp)||0))}function hs(i){let t=1,e=Il(i),n=Gh(1);for(;t<Ll&&e>=n;)e-=n,t+=1,n=Gh(t);const s=t>=Ll;return{level:t,xp:Il(i),into:s?0:e,need:s?0:n,pct:s?1:Math.min(1,e/n),maxed:s}}function Dl(i){return hs(i).level}function Pu(i){return 1+Math.max(0,Math.floor(Number(i)||1)-1)*Hp}function Vp({kills:i=0,time:t=0,wave:e=1,win:n=!1}={}){const s=(Number(i)||0)+(Number(t)||0)/2+(Number(e)||1)*4+(n?80:0);return Math.max(1,Math.round(s))}function Lu(i,t){if(!i)return{before:1,after:1,gained:0,leveled:!1};const e=Dl(i),n=Math.max(0,Math.round(Number(t)||0));i.xp=Il(i)+n;const s=Dl(i);return{before:e,after:s,gained:n,leveled:s>e}}const Wp=Object.freeze({});function Hh(i){if(!i||typeof i!="object")return null;const t={};for(const e of sa){const n=Ws(i[e.id],e.max);n>0&&(t[e.id]=n)}return Object.keys(t).length?t:null}function Xp(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const Ws=(i,t)=>Math.max(0,Math.min(t,Math.floor(Number(i)||0)));class $p{constructor(){this.gold=Oh,this.gems=Bh,this.dragonUpgrades={},this.dragons=[],this.nextSerial=1,this.activeId=null,this.best={time:0,wave:1,kills:0,level:1},this.runs=0,this.wins=0,this.pulls=0,this.pending=[],this.progress={cleared:0,selected:1},this.created=0,this.load()}load(){let t=null;try{const e=localStorage.getItem(Bo);e&&(t=JSON.parse(e))}catch{t=null}if(t&&typeof t=="object"){this.gold=Math.max(0,Math.floor(Number(t.gold)||0)),this.gems=Math.max(0,Math.floor(Number(t.gems)||0)),this.dragons=Array.isArray(t.dragons)?t.dragons.filter(n=>n&&n.parts&&n.egg).slice(0,fa).map(n=>({...n,xp:Math.max(0,Math.floor(Number(n.xp)||0))})):[],this.nextSerial=Math.max(1,Math.floor(Number(t.nextSerial)||this.dragons.length+1)),this.activeId=t.activeId||null,this.best={...this.best,...t.best||{}},this.runs=Ws(t.runs,1e9),this.wins=Ws(t.wins,1e9),this.pulls=Ws(t.pulls,1e9),this.pending=Array.isArray(t.pending)?t.pending.filter(n=>n&&n.uid&&n.egg):[];const e=t.progress&&typeof t.progress=="object"?t.progress:{};this.progress={cleared:Ws(e.cleared,9999),selected:Math.max(1,Ws(e.selected,9999)||1)},this.created=Number(t.created)||0}if(this.progress.selected>this.progress.cleared+1&&(this.progress.selected=Math.max(1,this.progress.cleared+1)),this.dragons.length||this.seedStarter(),!this.findDragon(this.activeId)){const e=this.dragons.reduce((n,s)=>Nl(s.rarity)>Nl(n.rarity)?s:n,this.dragons[0]);this.activeId=e?e.id:null}this.loadUpgrades(t),this.save()}loadUpgrades(t){this.dragonUpgrades={};const e=t&&t.dragonUpgrades;if(e&&typeof e=="object"){for(const r of this.dragons){const a=Hh(e[r.id]);a&&(this.dragonUpgrades[r.id]=a)}return}const n=this.activeDragon()||this.dragons[0],s=Hh(t&&t.perms);n&&s&&(this.dragonUpgrades[n.id]=s)}get perms(){return this.upgradesOf(this.activeId)}save(){try{localStorage.setItem(Bo,JSON.stringify({v:2,gold:this.gold,gems:this.gems,dragonUpgrades:this.dragonUpgrades,dragons:this.dragons.slice(0,fa),nextSerial:this.nextSerial,activeId:this.activeId,best:this.best,runs:this.runs,wins:this.wins,pulls:this.pulls,pending:this.pending,progress:this.progress,created:this.created||Date.now()}))}catch{}}seedStarter(){const t=Xp(7),e=Dc("spotted",t);e.rarity="common";const n=this.addDragon(e);this.activeId=n.id}addDragon(t){const e=this.nextSerial++,n={id:`d${e.toString(36)}${Date.now().toString(36)}`,serial:e,egg:t.egg,parts:{...t.parts},rarity:t.rarity,affinity:typeof t.affinity=="number"?t.affinity:1,xp:0,ts:Date.now()};return this.dragons.unshift(n),this.dragons.length>fa&&(this.dragons.length=fa),this.save(),n}findDragon(t){return this.dragons.find(e=>e.id===t)||null}activeDragon(){return this.findDragon(this.activeId)||this.dragons[0]||null}setActive(t){return this.findDragon(t)?(this.activeId=t,this.save(),this.findDragon(t)):null}addPending(t){const e=`p${Date.now().toString(36)}${Math.random().toString(36).slice(2,7)}`;return this.pending.push({uid:e,egg:t,ts:Date.now()}),this.save(),e}takePending(t=0){if(!this.pending.length)return null;const[e]=this.pending.splice(t,1);return this.save(),e||null}addGold(t){const e=Math.max(0,Math.round(Number(t)||0));return this.gold+=e,this.save(),this.gold}addGems(t){const e=Math.max(0,Math.round(Number(t)||0));return this.gems+=e,this.save(),this.gems}canAfford(t=0,e=0){return this.gold>=t&&this.gems>=e}spend(t=0,e=0){return this.canAfford(t,e)?(this.gold-=t,this.gems-=e,this.save(),!0):!1}upgradesOf(t){return t&&this.dragonUpgrades[t]||Wp}upgradeTotal(t=this.activeId){const e=this.upgradesOf(t);return sa.reduce((n,s)=>n+(e[s.id]||0),0)}permLevel(t,e=this.activeId){return this.upgradesOf(e)[t]||0}permNextCost(t,e=this.activeId){const n=Pl[t];if(!n)return 1/0;const s=this.permLevel(t,e);return s>=n.max?1/0:zh(n,s)}buyPerm(t,e=this.activeId){const n=Pl[t],s=this.findDragon(e);if(!n||!s)return!1;const r=this.permLevel(t,s.id);if(r>=n.max)return!1;const a=zh(n,r);if(this.gold<a)return!1;this.gold-=a;const o=this.dragonUpgrades[s.id]||(this.dragonUpgrades[s.id]={});return o[t]=r+1,this.save(),!0}stageCleared(t){return Number(t)<=this.progress.cleared}stageUnlocked(t){return Number(t)<=Math.max(1,this.progress.cleared+1)}selectStage(t){const e=Math.max(1,Math.floor(Number(t)||1));return this.stageUnlocked(e)?(this.progress.selected=e,this.save(),!0):!1}completeStage(t){const e=Math.max(1,Math.floor(Number(t)||1));let n=null;return e>this.progress.cleared&&(this.progress.cleared=e,n=e+1),this.progress.selected<=e&&(this.progress.selected=e+1),this.save(),n}recordRun({time:t=0,wave:e=1,kills:n=0,level:s=1,win:r=!1}={}){this.runs+=1,r&&(this.wins+=1),this.best.time=Math.max(this.best.time,Math.floor(t)),this.best.wave=Math.max(this.best.wave,Math.floor(e)),this.best.kills=Math.max(this.best.kills,Math.floor(n)),this.best.level=Math.max(this.best.level,Math.floor(s)),this.save()}reset(){try{localStorage.removeItem(Bo)}catch{}this.gold=Oh,this.gems=Bh,this.dragonUpgrades={},this.dragons=[],this.nextSerial=1,this.activeId=null,this.best={time:0,wave:1,kills:0,level:1},this.runs=0,this.wins=0,this.pulls=0,this.pending=[],this.progress={cleared:0,selected:1},this.seedStarter(),this.save()}}function Nl(i){var t;return(t={common:0,rare:1,epic:2,legendary:3}[i])!=null?t:0}const Ti=Math.PI*2,Nr={fire:{ko:"불꽃",accent:"#ff7a2e",rgb:"255,132,52",hot:"255,236,176"},ice:{ko:"얼음",accent:"#8fe6ff",rgb:"150,228,255",hot:"245,253,255"},forest:{ko:"숲",accent:"#ffd85e",rgb:"255,214,112",hot:"255,248,208",leaf:"150,227,106"},thunder:{ko:"번개",accent:"#b48cff",rgb:"180,140,255",hot:"246,238,255"},gold:{ko:"황금",accent:"#ffcf4d",rgb:"255,206,80",hot:"255,247,206"},diamond:{ko:"다이아",accent:"#a9ecff",rgb:"172,236,255",hot:"255,255,255"},white:{ko:"하양",accent:"#ffe6c2",rgb:"255,232,198",hot:"255,255,255"},spotted:{ko:"점박이",accent:"#9ff5dc",rgb:"160,245,222",hot:"255,255,255"}};function Xi(i,t){const e=document.createElement("canvas");return e.width=Math.max(1,Math.round(i)),e.height=Math.max(1,Math.round(t)),e}function qp(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Uc(i){let t=2166136261;for(let e=0;e<i.length;e++)t^=i.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}const Ss=(i,t,e)=>i<t?t:i>e?e:i;function Iu(i,t=40){if(!i)return null;let e;try{e=i.getContext("2d",{willReadFrequently:!0}).getImageData(0,0,i.width,i.height).data}catch{return null}const n=i.width,s=i.height;let r=0,a=0,o=0;for(let l=0;l<s;l++)for(let c=0;c<n;c++)e[(l*n+c)*4+3]<t||(r+=c,a+=l,o++);return o<6?null:{x:r/o/n,y:a/o/s}}function Du(i){const t=i.width,e=i.height;let n;try{n=i.getContext("2d",{willReadFrequently:!0}).getImageData(0,0,t,e).data}catch{return null}const s=new Float32Array(t).fill(1),r=new Float32Array(t).fill(0),a=new Float32Array(e).fill(0),o=new Float32Array(e).fill(1);let l=0,c=.5,h=1;for(let f=0;f<e;f++){const p=f/e;for(let _=0;_<t;_++){if(n[(f*t+_)*4+3]<26)continue;l++;const g=_/t;p<s[_]&&(s[_]=p),p>r[_]&&(r[_]=p),g>a[f]&&(a[f]=g),g<o[f]&&(o[f]=g),p<h&&(h=p,c=g)}}if(!l)return null;const d=[];for(let f=0;f<t;f+=2)s[f]<.94&&r[f]>0&&d.push({x:f/t,y:s[f]});const u=[];for(let f=0;f<e;f+=2)a[f]>.03&&u.push({x:a[f],y:f/e});return{crest:d,back:u,head:{x:c,y:h}}}const xr=new Map;function ps(i,t){let e=xr.get(i);if(!e)for(e=t(),xr.set(i,e);xr.size>24;)xr.delete(xr.keys().next().value);return e}function Ul(i){return ps(`glow:${i}`,()=>{const e=Xi(96,96),n=e.getContext("2d"),s=n.createRadialGradient(96/2,96/2,0,96/2,96/2,96/2);return s.addColorStop(0,"rgba(255,255,255,0.95)"),s.addColorStop(.16,`rgba(${i},0.92)`),s.addColorStop(.48,`rgba(${i},0.34)`),s.addColorStop(1,`rgba(${i},0)`),n.fillStyle=s,n.fillRect(0,0,96,96),e})}function Nu(i){return ps(`dot:${i}`,()=>{const e=Xi(64,64),n=e.getContext("2d"),s=n.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);return s.addColorStop(0,`rgba(${i},0.95)`),s.addColorStop(.4,`rgba(${i},0.55)`),s.addColorStop(1,`rgba(${i},0)`),n.fillStyle=s,n.fillRect(0,0,64,64),e})}function Fl(i){return ps(`star:${i}`,()=>{const e=Xi(96,96),n=e.getContext("2d"),s=96/2,r=n.createRadialGradient(s,s,0,s,s,s);r.addColorStop(0,"rgba(255,255,255,0.8)"),r.addColorStop(.22,`rgba(${i},0.32)`),r.addColorStop(1,`rgba(${i},0)`),n.fillStyle=r,n.fillRect(0,0,96,96),n.globalCompositeOperation="lighter",n.fillStyle=`rgba(${i},0.95)`,n.beginPath();for(let a=0;a<8;a++){const o=-Math.PI/2+a*Math.PI/4,l=a%2===0?s*.96:s*.16,c=s+Math.cos(o)*l,h=s+Math.sin(o)*l;a===0?n.moveTo(c,h):n.lineTo(c,h)}return n.closePath(),n.fill(),e})}function Yp(i){return ps(`shaft:${i}`,()=>{const n=Xi(192,448),s=n.getContext("2d"),r=s.createLinearGradient(0,0,192,0);r.addColorStop(0,`rgba(${i},0)`),r.addColorStop(.16,`rgba(${i},0.08)`),r.addColorStop(.3,`rgba(${i},0.3)`),r.addColorStop(.42,`rgba(${i},0.62)`),r.addColorStop(.5,`rgba(${i},0.72)`),r.addColorStop(.58,`rgba(${i},0.62)`),r.addColorStop(.7,`rgba(${i},0.3)`),r.addColorStop(.84,`rgba(${i},0.08)`),r.addColorStop(1,`rgba(${i},0)`),s.fillStyle=r,s.fillRect(0,0,192,448);const a=s.createLinearGradient(0,0,0,448);return a.addColorStop(0,"rgba(0,0,0,0.95)"),a.addColorStop(.4,"rgba(0,0,0,0.55)"),a.addColorStop(.8,"rgba(0,0,0,0.12)"),a.addColorStop(1,"rgba(0,0,0,0)"),s.globalCompositeOperation="destination-in",s.fillStyle=a,s.fillRect(0,0,192,448),s.globalCompositeOperation="source-over",n})}function Zp(i){return ps(`beam:${i}`,()=>{const n=Xi(128,320),s=n.getContext("2d"),r=s.createLinearGradient(0,0,0,320);r.addColorStop(0,`rgba(${i},0.9)`),r.addColorStop(.55,`rgba(${i},0.4)`),r.addColorStop(1,`rgba(${i},0)`),s.fillStyle=r,s.fillRect(0,0,128,320);const a=s.createLinearGradient(0,0,128,0);return a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(.34,"rgba(0,0,0,0.45)"),a.addColorStop(.5,"rgba(0,0,0,1)"),a.addColorStop(.66,"rgba(0,0,0,0.45)"),a.addColorStop(1,"rgba(0,0,0,0)"),s.globalCompositeOperation="destination-in",s.fillStyle=a,s.fillRect(0,0,128,320),n})}function Uu(){return ps("snowflake",()=>{const t=Xi(64,64),e=t.getContext("2d"),n=e.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.24,"rgba(240,248,255,0.92)"),n.addColorStop(.45,"rgba(198,222,242,0.8)"),n.addColorStop(.68,"rgba(160,190,215,0.42)"),n.addColorStop(.88,"rgba(140,172,200,0.14)"),n.addColorStop(1,"rgba(130,165,195,0)"),e.fillStyle=n,e.fillRect(0,0,64,64),t})}function Fu(i){return ps(`mist:${i}`,()=>{const e=Xi(256,256),n=e.getContext("2d"),s=n.createRadialGradient(256/2,256/2,0,256/2,256/2,256/2);return s.addColorStop(0,`rgba(${i},0.55)`),s.addColorStop(.45,`rgba(${i},0.26)`),s.addColorStop(1,`rgba(${i},0)`),n.fillStyle=s,n.fillRect(0,0,256,256),e})}function je(i,t){return i==="dot"?Nu(t):i==="snow"?Uu():i==="star"?Fl(t):i==="beam"?Zp(t):i==="shaft"?Yp(t):i==="mist"?Fu(t):Ul(t)}const ki=new Set,Kp=3;let zo=null;function Jp(i){zo||(zo=Xi(16,20));const t=zo.getContext("2d",{willReadFrequently:!0});t.clearRect(0,0,16,20);try{t.drawImage(i,0,0,16,20)}catch{return 0}const e=t.getImageData(0,0,16,20).data;let n=0;for(let s=0;s<e.length;s+=4)n+=e[s+3]*(1+s%11)+e[s];return n}class Qp{constructor(t,{element:e="white",profile:n=null,seed:s=1}={}){Nh(this,"_loop",t=>{if(!this.running)return;if(!this.canvas.isConnected){this.stop();return}this.last||(this.last=t);let e=(t-this.last)/1e3;this.last=t,e>0||(e=0),e=Math.min(.05,e),this.t+=e,this.frames%30===29&&this._fit()&&this._init(),this.draw(e),this.frames++,this.raf=requestAnimationFrame(this._loop)});this.canvas=t,this.ctx=t.getContext("2d"),this.element=Nr[e]||Nr[e==="golden"?"gold":"white"],this.key=Nr[e]?e:"white",this.profile=n,this.rand=qp(s||1),this.reduce=!1;try{this.reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{}this.frames=0,this.t=0,this.running=!1,this.raf=0,this.last=0,this.W=0,this.H=0,this.k=1,this.parts=[],this.sparks=[],this.embers=[],this.flakes=[],this.puffs=[],this.motes=[],this.arcs=[],this.beams=[],this.mist=[],this.spawnAcc=0,this.nextBolt=.4,this._fit(),this._init()}_fit(){const t=this.canvas.getBoundingClientRect(),e=t.width||this.canvas.clientWidth||320,n=t.height||e*1.25;let s=1;try{s=Math.min(window.devicePixelRatio||1,2)}catch{s=1}const r=Math.min(s,520/Math.max(1,e)),a=Math.round(e*r),o=Math.round(n*r);if(a===this.W&&o===this.H)return!1;let l=!1;return this.W&&Math.abs(a/o-this.W/this.H)>.02&&(l=!0),this.W=a,this.H=o,this.canvas.width=a,this.canvas.height=o,this.k=Math.max(.55,a/360),l}_r(){return this.rand()}_edge(){const t=this.profile;return!t||!t.crest.length?null:t}_edgePick(t=.5){const e=this._edge();if(!e)return{x:.5,y:.4};let s=this._r()<t||!e.back.length?e.crest:e.back;if(this.key==="fire"||this.key==="thunder"||this.key==="gold"){const r=s.filter(a=>a.y<.82);r.length&&(s=r)}return s[Math.floor(this._r()*s.length)%s.length]}_init(){const t=this.W,e=this.H,n=this.k,s=()=>this._r();if(this.parts=[],this.sparks=[],this.embers=[],this.arcs=[],this.spawnAcc=0,this.nextBolt=.3+s()*.5,this.flakes=[],this.puffs=[],this.key==="ice"){const l=t*e,c=Math.round(Ss(l/2400,60,170)),h=Math.round(Ss(l/5200,30,76)),d=Math.round(Ss(l/34e3,7,14));for(let u=0;u<c;u++)this.flakes.push(this._newSnow(0,!0));for(let u=0;u<h;u++)this.flakes.push(this._newSnow(1,!0));for(let u=0;u<d;u++)this.puffs.push(this._newSnow(2,!0))}this.motes=[];const r=this.key==="white"||this.key==="spotted"?20:26;for(let l=0;l<r;l++)this.motes.push(this._newMote(!0));if(this.beams=[],this.key==="forest")for(let l=0;l<4;l++)this.beams.push({x:t*(.55+s()*.5),y:-e*(.04+s()*.06),w:(74+s()*74)*n,len:e*(1.1+s()*.45),a:.06+s()*.05,ang:.62+(s()-.5)*.2,ph:s()*Ti});this.mist=[];const a=this.key==="ice",o=a?8:3;for(let l=0;l<o;l++)this.mist.push({x:s()*t,y:e*(a?.42+s()*.6:.45+s()*.5),r:(a?92+s()*108:110+s()*120)*n,sx:a?1.9+s()*1.3:1,sy:a?.4+s()*.26:1,a:a?.07+s()*.06:.03+s()*.05,sp:(a?24+s()*32:6+s()*14)*n,ph:s()*Ti})}_newSnow(t,e=!1){const n=this.W,s=this.H,r=this.k,a=()=>this._r(),o=t===0?{r:(1.6+a()*2)*r,vy:(30+a()*40)*r,vx:-(5+a()*12)*r,sway:(9+a()*16)*r,a:.42+a()*.3}:t===1?{r:(5+a()*4)*r,vy:(40+a()*50)*r,vx:-(7+a()*16)*r,sway:(12+a()*24)*r,a:.55+a()*.3}:{r:(12+a()*13)*r,vy:(54+a()*50)*r,vx:-(18+a()*26)*r,sway:(22+a()*34)*r,a:.1+a()*.08};return{tier:t,x:e?a()*n:a()*n*1.15,y:e?a()*s:-30*r-a()*s*.25,...o,sw:1.05+a()*1.9,ph:a()*Ti,tw:.5+a()*1.6}}_newMote(t=!1){const e=this.W,n=this.H,s=this.k,r=this.key!=="ice"&&this.key!=="forest",a=this._edgePick(.6);return{x:t?this._r()*e:(a.x+(this._r()-.5)*.1)*e,y:t?this._r()*n:a.y*n+(this._r()-.5)*n*.1,vx:(this._r()-.5)*10*s,vy:(r?-1:1)*(8+this._r()*22)*s,r:(1.6+this._r()*3.4)*s,ph:this._r()*Ti,tw:.6+this._r()*1.8}}start(){return this.running?this:((!this.W||!this.H)&&this._fit(),this.reduce?(this._prewarm(),this.draw(1/60),this.frames=1,this):(this.running=!0,this.last=0,this.raf=requestAnimationFrame(this._loop),this))}stop(){return this.running=!1,this.raf&&cancelAnimationFrame(this.raf),this.raf=0,ki.delete(this),this}_prewarm(){for(let t=0;t<60;t++)this.t+=1/30,this._step(1/30)}_step(t){const e=this.W,n=this.H,s=this.k,r=()=>this._r();if(this.key==="fire"){for(this.spawnAcc+=t*(70+90*s);this.spawnAcc>=1;){this.spawnAcc-=1;const a=this._edgePick(.62);this.parts.push({x:a.x*e+(r()-.5)*6*s,y:a.y*n+(r()-.5)*4*s,vx:(r()-.5)*26*s,vy:-(38+r()*62)*s,life:0,ttl:.34+r()*.5,w:(10+r()*15)*s,h:(20+r()*30)*s,ph:r()*Ti})}for(let a=this.parts.length-1;a>=0;a--){const o=this.parts[a];if(o.life+=t,o.life>=o.ttl){this.parts.splice(a,1);continue}o.x+=(o.vx+Math.sin(this.t*7+o.ph)*20*s)*t,o.y+=o.vy*t,o.vy*=1-1.1*t}if(r()<t*16){const a=this._edgePick(.6);a.y<.86&&this.embers.push({x:a.x*e,y:a.y*n,vx:(r()-.5)*16*s,vy:-(26+r()*46)*s,life:0,ttl:1.4+r()*1.6,r:(1.3+r()*2.2)*s,ph:r()*Ti})}for(let a=this.embers.length-1;a>=0;a--){const o=this.embers[a];if(o.life+=t,o.life>=o.ttl){this.embers.splice(a,1);continue}o.x+=(o.vx+Math.sin(this.t*2.4+o.ph)*12*s)*t,o.y+=o.vy*t}}if(this.key==="ice"){const a=Math.sin(this.t*.42)*.62+Math.sin(this.t*1.17+.8)*.38,o=l=>{const c=(l.tier===0?30:l.tier===1?22:15)*s*a;l.x+=(l.vx+c+Math.sin(this.t*l.sw+l.ph)*l.sway)*t,l.y+=l.vy*t};for(const l of this.flakes){o(l);const c=l.r*4+26*s;if(l.y>n+c||l.x<-c||l.x>e+c){const h=this._newSnow(l.tier,!1);l.x=h.x,l.y=-c,l.vx=h.vx,l.vy=h.vy,l.sway=h.sway,l.r=h.r,l.a=h.a,l.sw=h.sw,l.ph=h.ph,l.tw=h.tw}}for(const l of this.puffs){o(l);const c=l.r*3+40*s;if(l.y>n+c||l.x<-c||l.x>e+c){const h=this._newSnow(2,!1);l.x=h.x,l.y=-c,l.vx=h.vx,l.vy=h.vy,l.sway=h.sway,l.r=h.r,l.a=h.a,l.sw=h.sw,l.ph=h.ph}}}if(this.key==="thunder"){if(this.nextBolt-=t,this.nextBolt<=0){this.nextBolt=.24+r()*.85;for(let a=0;a<(r()<.35?2:1);a++){const o=this._edgePick(.5),l={x:o.x*e,y:o.y*n},c=-1.1+r()*2.2,h=[l];let{x:d,y:u}=l;const f=6+Math.floor(r()*5);for(let p=0;p<f;p++){const _=(5+r()*9)*s,m=c+(r()-.5)*1.9;d+=Math.cos(m)*_,u+=Math.sin(m)*_*.85+_*.25,h.push({x:d,y:u})}this.arcs.push({pts:h,life:0,ttl:.16+r()*.2,flick:r()*Ti});for(let p=0;p<6;p++){const _=r()*Ti,m=(50+r()*150)*s;this.sparks.push({x:d,y:u,vx:Math.cos(_)*m,vy:Math.sin(_)*m,life:0,ttl:.24+r()*.36,r:(.8+r()*1.6)*s})}}}for(let a=this.arcs.length-1;a>=0;a--)this.arcs[a].life+=t,this.arcs[a].life>=this.arcs[a].ttl&&this.arcs.splice(a,1);for(let a=this.sparks.length-1;a>=0;a--){const o=this.sparks[a];if(o.life+=t,o.life>=o.ttl){this.sparks.splice(a,1);continue}o.x+=o.vx*t,o.y+=o.vy*t,o.vx*=1-2.4*t,o.vy*=1-2.4*t}}if(this.key==="diamond"){if(r()<t*5.2){const a=this._edgePick(.55);this.arcs.push({x:a.x*e+(r()-.5)*26*s,y:a.y*n+(r()-.5)*26*s,s:(3+r()*7)*s,life:0,ttl:.34+r()*.42,hue:r()*360,rot:r()*.5})}for(let a=this.arcs.length-1;a>=0;a--)this.arcs[a].life+=t,this.arcs[a].life>=this.arcs[a].ttl&&this.arcs.splice(a,1)}if(this.key==="gold"){if(r()<t*3.2){const a=this._edgePick(.6);this.arcs.push({x:a.x*e+(r()-.5)*40*s,y:a.y*n+(r()-.5)*30*s,s:(6+r()*16)*s,life:0,ttl:.5+r()*.7})}for(let a=this.arcs.length-1;a>=0;a--)this.arcs[a].life+=t,this.arcs[a].life>=this.arcs[a].ttl&&this.arcs.splice(a,1)}for(const a of this.motes)if(a.x+=(a.vx+Math.sin(this.t*.9+a.ph)*7*s)*t,a.y+=a.vy*t,a.y<-20*s||a.y>n+20*s||a.x<-20*s||a.x>e+20*s){const o=this._newMote(!1);a.x=o.x,a.y=this.key==="ice"?-8*s:o.y,a.vx=o.vx,a.vy=o.vy,a.r=o.r,a.ph=o.ph,a.tw=o.tw}for(const a of this.mist)a.x+=a.sp*t,a.x-a.r*(a.sx||1)>e&&(a.x=-a.r*(a.sx||1))}draw(t){this._step(t);const e=this.ctx,n=this.W,s=this.H,r=this.k,a=this.element;e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.globalCompositeOperation="source-over",e.clearRect(0,0,n,s),e.imageSmoothingQuality="high";const o=Ul(a.rgb),l=Nu(a.rgb),c=Ul(a.hot),h=this._edge();if(h){const d=Math.max(1,Math.floor(h.crest.length/16));e.globalCompositeOperation="lighter";for(let u=0;u<h.crest.length;u+=d){const f=h.crest[u],p=u*.7,_=(this.key==="fire"?.16:.1)+(this.key==="fire"?.09:.05)*Math.sin(this.t*3.4+p)+.03*Math.sin(this.t*8.1+p*1.7);e.globalAlpha=Math.max(0,_);const m=(this.key==="fire"?34:26)*r;e.drawImage(o,f.x*n-m,f.y*s-m,m*2,m*2)}}if(this.key==="fire"?this._paintFire(e,o,c,r):this.key==="ice"?this._paintIce(e,l,r):this.key==="forest"?this._paintForest(e,l,r):this.key==="thunder"?this._paintThunder(e,o,c,r):this.key==="gold"?this._paintGold(e,o,l,r):this.key==="diamond"?this._paintDiamond(e,o,r):this._paintMist(e,l,r),this.key!=="fire"&&this.key!=="forest"){e.globalCompositeOperation="source-over";const d=Fu(a.rgb);for(const u of this.mist){const f=u.r*(u.sx||1),p=u.r*(u.sy||1);e.globalAlpha=u.a*(.8+.2*Math.sin(this.t*.5+u.ph)),e.drawImage(d,u.x-f,u.y-p,f*2,p*2)}}e.globalAlpha=1,e.globalCompositeOperation="source-over"}_paintFire(t,e,n,s){t.globalAlpha=1,this.W;for(const r of this.parts){const a=r.life/r.ttl,o=Math.sin(Math.PI*Math.min(1,a))**.7,l=r.h*(.55+.6*(1-a)),c=r.w*(.75+.4*(1-a)),h=Math.sin(this.t*6.4+r.ph)*c*.34,d=r.x,u=r.y+l;t.globalCompositeOperation="lighter",t.globalAlpha=.5*o,t.drawImage(e,d-c*.95,u-l*1.05,c*1.9,l*1.4),t.globalCompositeOperation="source-over",t.fillStyle=`rgba(255,116,28,${.42*o})`,t.beginPath(),t.moveTo(d-c*.5,u),t.bezierCurveTo(d-c*.46,u-l*.45,d-c*.16+h*.5,u-l*.78,d+h*.7,u-l),t.bezierCurveTo(d+c*.24+h*.5,u-l*.7,d+c*.48,u-l*.34,d+c*.5,u),t.closePath(),t.fill(),t.globalCompositeOperation="lighter",t.globalAlpha=.5*o;const f=c*.42;t.drawImage(n,d-f*.5,u-l*.62,f,l*.62)}t.globalCompositeOperation="lighter";for(const r of this.embers){const a=r.life/r.ttl,o=Math.sin(Math.PI*Math.min(1,a))*(.55+.45*Math.sin(this.t*9+r.ph));t.globalAlpha=Ss(o,0,1)*.85;const l=r.r*3.2;t.drawImage(e,r.x-l,r.y-l,l*2,l*2)}t.globalAlpha=1,t.globalCompositeOperation="source-over"}_paintIce(t,e,n){const s=this._faceZone(),r=Uu();t.globalCompositeOperation="source-over";for(const a of this.puffs){let o=a.a*(.74+.26*Math.sin(this.t*.7+a.ph));s&&(o*=this._faceFade(a.x,a.y,s,.7)),t.globalAlpha=o;const l=a.r*2.2;t.save(),t.translate(a.x,a.y),t.rotate(-.3),t.drawImage(r,-l*.72,-l*.52,l*1.44,l*1.04),t.restore()}for(const a of this.flakes){let o=a.a*(.76+.24*Math.sin(this.t*a.tw+a.ph));a.tier===1&&s&&(o*=this._faceFade(a.x,a.y,s,.3)),t.globalAlpha=o;const l=a.r*2.4;a.tier===1?(t.save(),t.translate(a.x,a.y),t.rotate(-.3+Math.sin(this.t*.4+a.ph)*.08),t.drawImage(r,-l*.6,-l*.5,l*1.2,l),t.restore()):t.drawImage(r,a.x-l*.5,a.y-l*.5,l,l)}t.globalCompositeOperation="lighter",t.globalAlpha=.16;for(const a of this.flakes){if(a.tier!==1)continue;const o=a.r*1.7;t.drawImage(e,a.x-o*.5,a.y-o*.5,o,o)}t.globalAlpha=1,t.globalCompositeOperation="source-over"}_paintForest(t,e,n){t.globalAlpha=1;const s=this.W,r=this.H;t.globalCompositeOperation="lighter";const a=t.createRadialGradient(s*.97,-r*.1,0,s*.97,-r*.1,Math.max(s,r)*.95);a.addColorStop(0,"rgba(255,240,190,0.32)"),a.addColorStop(.3,"rgba(255,232,166,0.15)"),a.addColorStop(.66,"rgba(255,224,148,0.04)"),a.addColorStop(1,"rgba(255,216,136,0)"),t.fillStyle=a,t.fillRect(0,0,s,r);const o=je("shaft","255,234,176");for(const l of this.beams){const c=l.a*(.72+.28*Math.sin(this.t*.5+l.ph));t.save(),t.translate(l.x,l.y),t.rotate(l.ang+Math.sin(this.t*.35+l.ph)*.02),t.globalAlpha=c,t.drawImage(o,-l.w/2,0,l.w,l.len),t.restore()}this._carveFace(t,.6);for(const l of this.motes){const c=.35+.65*Math.abs(Math.sin(this.t*1.1+l.ph));t.globalAlpha=.42*c;const h=l.r*2.4;t.drawImage(e,l.x-h*.5,l.y-h*.5,h,h)}t.globalAlpha=1,t.globalCompositeOperation="source-over"}_faceZone(){const t=this.profile;return t?t.face?{x:t.face.x,y:t.face.y,rx:.3,ry:.24}:t.head?{x:Ss(t.head.x+.03,.1,.9),y:Ss(t.head.y+.14,.06,.92),rx:.3,ry:.24}:null:null}_faceFade(t,e,n,s=.7){const r=(t-n.x*this.W)/(n.rx*this.W),a=(e-n.y*this.H)/(n.ry*this.H),o=Math.min(1,Math.sqrt(r*r+a*a));return 1-s*.5*(1+Math.cos(Math.PI*o))}_carveFace(t,e=.55){const n=this._faceZone();if(!n)return;t.save(),t.globalCompositeOperation="destination-out",t.translate(n.x*this.W,n.y*this.H),t.scale(n.rx*this.W,n.ry*this.H);const s=t.createRadialGradient(0,0,0,0,0,1);s.addColorStop(0,`rgba(0,0,0,${e})`),s.addColorStop(.5,`rgba(0,0,0,${e*.72})`),s.addColorStop(.82,`rgba(0,0,0,${e*.22})`),s.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=s,t.fillRect(-1,-1,2,2),t.restore()}_paintThunder(t,e,n,s){t.globalAlpha=1;for(const r of this.arcs){const a=r.life/r.ttl,o=.62+.38*Math.abs(Math.sin(this.t*26+r.flick)),l=(1-a)**1.5*o,c=r.pts;t.globalCompositeOperation="lighter",t.lineJoin="round",t.lineCap="round",t.globalAlpha=l*.45,t.strokeStyle="rgba(150,102,255,0.9)",t.lineWidth=5.5*s,t.beginPath(),t.moveTo(c[0].x,c[0].y);for(let h=1;h<c.length;h++)t.lineTo(c[h].x,c[h].y);t.stroke(),t.globalAlpha=l,t.strokeStyle="rgba(250,246,255,0.95)",t.lineWidth=1.15*s,t.stroke()}t.globalCompositeOperation="lighter";for(const r of this.sparks){const a=r.life/r.ttl;t.globalAlpha=(1-a)*.85;const o=r.r*3;t.drawImage(n,r.x-o,r.y-o,o*2,o*2)}t.globalAlpha=1,t.globalCompositeOperation="source-over"}_paintGold(t,e,n,s){t.globalAlpha=1,this.W,this.H,t.globalCompositeOperation="lighter";for(const a of this.motes){const o=.3+.7*Math.abs(Math.sin(this.t*1.6+a.ph));t.globalAlpha=.5*o;const l=a.r*2.6;t.drawImage(n,a.x-l,a.y-l,l*2,l*2)}const r=Fl("255,214,120");for(const a of this.arcs){const o=a.life/a.ttl,l=Math.sin(Math.PI*Math.min(1,o));t.globalAlpha=l*.9,t.drawImage(r,a.x-a.s,a.y-a.s,a.s*2,a.s*2)}t.globalAlpha=1,t.globalCompositeOperation="source-over"}_paintDiamond(t,e,n){t.globalAlpha=1;const s=Fl("205,245,255");t.globalCompositeOperation="lighter";for(const r of this.arcs){const a=r.life/r.ttl,o=Math.sin(Math.PI*Math.min(1,a));t.save(),t.translate(r.x,r.y),t.rotate(r.rot+a*1.1);const l=r.s*(.55+.6*o);t.globalAlpha=o*.7,t.drawImage(s,-l,-l,l*2,l*2),t.restore();const c=(r.hue+a*140)%360;t.globalAlpha=o*.3,t.strokeStyle=`hsla(${c}, 100%, 86%, 0.9)`,t.lineWidth=.6*n,t.beginPath(),t.moveTo(r.x,r.y-r.s*.6),t.lineTo(r.x+r.s*.6,r.y),t.lineTo(r.x,r.y+r.s*.6),t.lineTo(r.x-r.s*.6,r.y),t.closePath(),t.stroke()}t.globalAlpha=1,t.globalCompositeOperation="source-over"}_paintMist(t,e,n){t.globalAlpha=1,t.globalCompositeOperation="source-over";for(const s of this.motes){const r=.3+.7*Math.abs(Math.sin(this.t*.9+s.ph));t.globalAlpha=.4*r;const a=s.r*2.6;t.drawImage(e,s.x-a,s.y-a,a*2,a*2)}t.globalAlpha=1}}function jp(i,t={}){if(!i||!i.getContext)return null;if(ki.size>=Kp){const n=ki.values().next().value;n&&(n.stop(),ki.delete(n))}const e=new Qp(i,t);return ki.add(e),e.start(),e}function dr(i){for(const t of[...ki])(!i||i.contains(t.canvas))&&(t.stop(),ki.delete(t))}function t0(){return[...ki].map(i=>({element:i.key,running:i.running,frames:i.frames,reduced:i.reduce,size:[i.W,i.H],flakes:i.flakes.length,puffs:i.puffs.length,checksum:Jp(i.canvas)}))}const e0=18,Gn=new Map,Wr=(()=>{try{const i=document.createElement("canvas").getContext("2d");return i.filter="blur(1px)",String(i.filter).indexOf("blur")===0}catch{return!1}})();function Xr(i,t){const e=document.createElement("canvas");return e.width=Math.max(1,Math.round(i)),e.height=Math.max(1,Math.round(t)),e}const vr=new Map;function Mn(i,t,e){const n=`${i}@${Math.round(t)}x${Math.round(e)}`;let s=vr.get(n);if(!s||s.width!==Math.round(t)||s.height!==Math.round(e))for(s=Xr(t,e),vr.set(n,s);vr.size>24;)vr.delete(vr.keys().next().value);else s.getContext("2d").clearRect(0,0,s.width,s.height);return s}function kl(i){if(Gn.has(i)){const e=Gn.get(i);return Gn.delete(i),Gn.set(i,e),e}const t=new Promise(e=>{const n=new Image;n.decoding="async",n.onload=()=>e(n),n.onerror=()=>e(null),n.src=i});for(Gn.set(i,t);Gn.size>e0;){const e=Gn.keys().next().value;Gn.delete(e)}return t}async function Fc(i,t,{small:e=!1}={}){const n=Nc(i,t),s=[];for(const r of n){const a=e&&r.part.thumb?r.part.thumb:r.part.img,o=await kl(t+a);if(!o)return null;s.push({slot:r.layer,img:o})}return s}function n0(i,t){return Fc(i,t).then(()=>!0)}function Ol(i,t,e,n,s="blur"){const r=Mn(s,t,e),a=r.getContext("2d");return Wr&&(a.filter=`blur(${n}px)`),a.imageSmoothingQuality="high",a.drawImage(i,0,0,t,e),r}function Ja(i,t,e,n=0,s="alpha"){const r=Mn(s,t,e),a=r.getContext("2d");return n&&Wr&&(a.filter=`blur(${n}px)`),a.drawImage(i,0,0,t,e),a.filter="none",a.globalCompositeOperation="source-in",a.fillStyle="#fff",a.fillRect(0,0,t,e),a.globalCompositeOperation="source-over",r}function Vh(i,t,e="masked"){const n=Mn(e,i.width,i.height),s=n.getContext("2d");return s.drawImage(i,0,0),s.globalCompositeOperation="destination-in",s.drawImage(t,0,0),n}function ku(i,t,e="sub"){const n=Mn(e,i.width,i.height),s=n.getContext("2d");return s.drawImage(i,0,0),s.globalCompositeOperation="destination-out",s.drawImage(t,0,0),n}function i0(i){const e=Xr(12,15).getContext("2d",{willReadFrequently:!0});e.drawImage(i,0,0,12,15);const n=e.getImageData(0,0,12,15).data;let s=0;for(let r=0;r<n.length;r+=4)s+=(n[r]*.3+n[r+1]*.59+n[r+2]*.11)/255;return s/(n.length/4)}let Go=null;function s0(i,t){if(!Go){const r=Xr(128,128),a=r.getContext("2d"),o=a.createImageData(128,128);for(let l=0;l<o.data.length;l+=4){const c=118+Math.random()*20;o.data[l]=o.data[l+1]=o.data[l+2]=c,o.data[l+3]=255}a.putImageData(o,0,0),Go=r}const e=Mn("grain",i,t),n=e.getContext("2d"),s=n.createPattern(Go,"repeat");return n.fillStyle=s,n.fillRect(0,0,i,t),e}function r0(i,t,e){const n=Mn(e,i.width,i.height),s=n.getContext("2d");return s.drawImage(i,0,0),s.globalCompositeOperation="source-in",s.fillStyle=`rgb(${t})`,s.fillRect(0,0,n.width,n.height),s.globalCompositeOperation="source-over",n}function a0(i){let t=i>>>0||1;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function o0(i,t,e,n,s,r,a){const o=Nr[s]||Nr.white,l=a0(r),c=Math.min(t,e)/100,h=Ja(n.body,t,e,0,"auraMask");let d=null;if(a){const _=Ol(h,t,e,Math.max(2,t*.022),"auraSoft");d=ku(_,h,"auraBand"),Xs(i,r0(d,o.rgb,"auraTint"),"screen",s==="fire"?.5:.36)}const u=(()=>{const _=Mn("auraProf",80,100),m=_.getContext("2d",{willReadFrequently:!0});m.clearRect(0,0,80,100);for(const g of["body","horns","acc"])n[g]&&m.drawImage(n[g],0,0,80,100);return Du(_)})(),f=(()=>{if(n.eyes){const _=Mn("auraFace",80,100),m=_.getContext("2d",{willReadFrequently:!0});m.clearRect(0,0,80,100),m.drawImage(n.eyes,0,0,80,100);const g=Iu(_);if(g)return{x:g.x,y:g.y,rx:.3,ry:.24}}return u&&u.head?{x:u.head.x+.03,y:Math.min(.92,u.head.y+.14),rx:.3,ry:.24}:null})(),p=(_,m,g)=>{if(!f)return 1;const x=(_-f.x*t)/(f.rx*t),y=(m-f.y*e)/(f.ry*e),M=Math.min(1,Math.sqrt(x*x+y*y));return 1-g*.5*(1+Math.cos(Math.PI*M))};if(i.save(),i.globalCompositeOperation="lighter",s==="fire"){const _=je("glow",o.rgb),m=je("glow",o.hot);if(u){const x=Math.max(1,Math.floor(u.crest.length/14));for(let y=0;y<u.crest.length;y+=x){const M=u.crest[y];if(M.y>.86)continue;const b=13*c*(.7+l()*.7),w=30*c*(.7+l()*.8);i.globalAlpha=.34+l()*.16,i.drawImage(_,M.x*t-b/2,M.y*e-w*.72,b,w)}for(let y=0;y<9;y++){const M=u.crest[Math.floor(l()*u.crest.length)];if(!M||M.y>.88)continue;const b=M.x*t,w=M.y*e+2*c,v=(2.5+l()*4)*c,S=(6+l()*10)*c,C=(l()-.5)*v*.8;i.globalAlpha=.4+l()*.25,i.fillStyle="rgba(255,124,34,1)",i.beginPath(),i.moveTo(b-v*.5,w),i.bezierCurveTo(b-v*.42,w-S*.45,b-v*.1+C,w-S*.8,b+C,w-S),i.bezierCurveTo(b+v*.2+C,w-S*.66,b+v*.44,w-S*.3,b+v*.5,w),i.closePath(),i.fill(),i.globalAlpha=.5+l()*.3,i.drawImage(m,b-v*.22,w-S*.62,v*.44,S*.58)}}const g=i.createLinearGradient(0,0,t*.75,e*.7);g.addColorStop(0,"rgba(255,150,60,0.16)"),g.addColorStop(.55,"rgba(255,110,40,0.05)"),g.addColorStop(1,"rgba(255,90,30,0)"),i.globalAlpha=1,i.fillStyle=g,i.fillRect(0,0,t,e)}else if(s==="ice"){const _=je("dot",o.rgb),m=je("snow",o.rgb),g=je("mist",o.rgb);i.globalCompositeOperation="source-over";for(let x=0;x<5;x++){const y=(60+l()*80)*c,M=y*(.2+l()*.16);i.globalAlpha=.05+l()*.05,i.drawImage(g,l()*t-y*.5,e*(.45+l()*.6)-M*.5,y,M)}for(let x=0;x<90;x++){const y=l(),M=y>.93,b=y>.55&&!M,w=M?(6+l()*8)*c:b?(2.2+l()*2.4)*c:(1+l()*1.6)*c,v=l()*t,S=l()*e;let C=M?.07+l()*.06:b?.34+l()*.34:.26+l()*.3;(M||b)&&(C*=p(v,S,M?.72:.4)),i.globalAlpha=C;const T=w*(M?2.6:3.1);i.drawImage(m,v-T*.5,S-T*.5,T,T)}i.globalCompositeOperation="lighter";for(let x=0;x<16;x++){const y=(1.4+l()*2)*c,M=l()*t,b=l()*e;i.globalAlpha=(.2+l()*.25)*p(M,b,.5),i.drawImage(_,M-y*1.6,b-y*1.6,y*3.2,y*3.2)}}else if(s==="forest"){const _=je("dot",o.rgb),m=je("mist","255,236,182"),g=Mn("auraLight",t,e),x=g.getContext("2d");x.clearRect(0,0,t,e);const y=t*.93,M=-e*.06,b=Math.max(t,e)*.95,w=x.createRadialGradient(y,M,0,y,M,b);w.addColorStop(0,"rgba(255,242,196,0.34)"),w.addColorStop(.28,"rgba(255,234,172,0.16)"),w.addColorStop(.6,"rgba(255,226,150,0.055)"),w.addColorStop(1,"rgba(255,216,132,0)"),x.fillStyle=w,x.fillRect(0,0,t,e);const v=x.createRadialGradient(t*.74,e*.05,0,t*.74,e*.05,b*.55);if(v.addColorStop(0,"rgba(255,238,178,0.1)"),v.addColorStop(.55,"rgba(255,228,150,0.04)"),v.addColorStop(1,"rgba(255,220,140,0)"),x.fillStyle=v,x.fillRect(0,0,t,e),f){x.save(),x.globalCompositeOperation="destination-out",x.translate(f.x*t,f.y*e),x.scale(f.rx*t*1.1,f.ry*e*1.15);const S=x.createRadialGradient(0,0,0,0,0,1);S.addColorStop(0,"rgba(0,0,0,0.82)"),S.addColorStop(.55,"rgba(0,0,0,0.5)"),S.addColorStop(1,"rgba(0,0,0,0)"),x.fillStyle=S,x.fillRect(-1,-1,2,2),x.restore()}i.globalAlpha=1,i.drawImage(g,0,0);for(let S=0;S<26;S++){const C=(1.2+l()*2.2)*c,T=l()*t,R=l()*e;i.globalAlpha=(.18+l()*.3)*p(T,R,.6),i.drawImage(_,T-C*1.6,R-C*1.6,C*3.2,C*3.2)}for(let S=0;S<3;S++){const C=(26+l()*34)*c,T=C*(.5+l()*.3);i.globalAlpha=.045+l()*.035,i.drawImage(m,l()*t-C*.5,e*(.3+l()*.55)-T*.5,C,T)}}else if(s==="thunder"){const _=je("glow",o.hot),m=je("glow",o.rgb);if(u){const g=Math.max(1,Math.floor(u.crest.length/10));for(let x=0;x<u.crest.length;x+=g){const y=u.crest[x],M=(16+l()*12)*c;i.globalAlpha=.16+l()*.12,i.drawImage(m,y.x*t-M,y.y*e-M,M*2,M*2)}}for(let g=0;g<14;g++){const x=(1.4+l()*2.6)*c;i.globalAlpha=.4+l()*.5,i.drawImage(_,l()*t-x,l()*e-x,x*2,x*2)}}else if(s==="gold"){const _=je("glow",o.rgb),m=je("star","255,216,120"),g=u?u.head:{x:.35,y:.22},x=96*c;i.globalAlpha=.22,i.drawImage(_,g.x*t-x,g.y*e-x,x*2,x*2);for(let M=0;M<7;M++){const b=(2.5+l()*6)*c,w=l()*t,v=l()*e*.9;i.globalAlpha=.45+l()*.45,i.drawImage(m,w-b,v-b,b*2,b*2)}const y=je("dot",o.rgb);for(let M=0;M<20;M++){const b=(1.6+l()*3.6)*c;i.globalAlpha=.35+l()*.45,i.drawImage(y,l()*t-b,l()*e-b,b*2,b*2)}}else if(s==="diamond"){const _=je("star","210,245,255"),m=je("dot",o.rgb);for(let g=0;g<6;g++){const x=(1.1+l()*2)*c;i.globalAlpha=.3+l()*.2,i.drawImage(_,l()*t-x,l()*e*.9-x,x*2,x*2)}for(let g=0;g<10;g++){const x=(1.2+l()*2.6)*c;i.globalAlpha=.25+l()*.3,i.drawImage(m,l()*t-x,l()*e*.92-x,x*2,x*2)}}else{const _=je("mist",o.rgb);for(let g=0;g<3;g++){const x=(50+l()*60)*c;i.globalAlpha=.1+l()*.08,i.drawImage(_,l()*t-x,e*(.55+l()*.35)-x,x*2,x*2)}const m=je("dot",o.rgb);for(let g=0;g<14;g++){const x=(1.6+l()*3.2)*c;i.globalAlpha=.25+l()*.35,i.drawImage(m,l()*t-x,l()*e*.92-x,x*2,x*2)}}return i.restore(),d}function Xs(i,t,e,n){i.save(),i.globalCompositeOperation=e,i.globalAlpha=n,i.drawImage(t,0,0),i.restore()}function l0(i,t,{finish:e=!0,grain:n=!0,element:s=null,seed:r=0}={}){const a=i.width,o=i.height,l=i.getContext("2d"),c={};for(const v of t)c[v.slot]=v.img;if(l.clearRect(0,0,a,o),l.imageSmoothingQuality="high",!c.bg)return!1;l.drawImage(c.bg,0,0,a,o);for(const v of["wings","body","eyes","horns","acc"]){const S=c[v];S&&l.drawImage(S,0,0,a,o)}if(s&&s!=="none"&&c.body&&o0(l,a,o,c,s,r,Wr),!e||!Wr||!c.body)return!0;const h=Ol(c.bg,a,o,Math.max(2,a*.03),"env"),d=Ja(c.body,a,o,0,"bodyCrisp"),u=Ja(c.body,a,o,Math.max(1.5,a*.006),"bodySoft"),f=ku(u,d,"band"),p=Vh(h,f,"rim");Xs(l,p,"screen",.42);const _=(()=>{const v=Mn("wrapMask",a,o),S=v.getContext("2d");return S.fillStyle="#fff",S.fillRect(0,0,a,o),S.globalCompositeOperation="destination-out",S.drawImage(Ol(Ja(c.body,a,o,0,"bodyCrisp2"),a,o,Math.max(2,a*.012),"bodyBlur"),0,0),S.globalCompositeOperation="destination-in",S.drawImage(d,0,0),v})();Xs(l,Vh(h,_,"wrap"),"lighter",.34);const m=i0(h),g=Mn("tone",a,o),x=g.getContext("2d");x.filter=`brightness(${Math.min(2.4,1/Math.max(.2,m))})`,x.drawImage(h,0,0),Xs(l,g,"multiply",.3);const y=Mn("bloom",a,o),M=y.getContext("2d");M.filter=`brightness(1.55) contrast(1.85) blur(${Math.max(2,a*.018)}px)`,M.drawImage(i,0,0),Xs(l,y,"screen",.28);const b=l.createLinearGradient(0,o*.8,0,o);b.addColorStop(0,"rgba(255,255,255,1)"),b.addColorStop(1,"rgba(96,96,104,1)"),l.save(),l.globalCompositeOperation="multiply",l.fillStyle=b,l.fillRect(0,o*.8,a,o*.2),l.restore(),n&&Xs(l,s0(a,o),"overlay",.055);const w=l.createRadialGradient(a*.5,o*.44,Math.min(a,o)*.18,a*.5,o*.44,Math.max(a,o)*.78);return w.addColorStop(0,"rgba(255,255,255,1)"),w.addColorStop(.55,"rgba(238,238,238,1)"),w.addColorStop(1,"rgba(150,150,154,1)"),l.save(),l.globalCompositeOperation="multiply",l.fillStyle=w,l.fillRect(0,0,a,o),l.restore(),!0}function Ou(i,t,e,n={}){const s=Mn("work",t,e);if(!l0(s,i,n))return"";const a=Mn("out",t,e),o=a.getContext("2d");Wr&&(o.filter="contrast(1.03) saturate(1.04)"),o.drawImage(s,0,0);try{const l=a.toDataURL("image/webp",.9);return l&&l.length>64?l:a.toDataURL("image/png")}catch{return""}}const bs=new Map;async function c0(i,t,e=480){const n=`${i.id}@${e}`;if(bs.has(n))return bs.get(n);const s=await Fc(i,t);if(!s)return"";const r=Math.round(Math.min(640,Math.max(320,e))),a=wi(i),o=Ou(s,r,Math.round(r*5/4),{grain:!0,element:a,seed:Uc(`${i.parts.body}|${i.parts.horns}|${i.parts.acc}`)});if(Bu(6),o)for(bs.set(n,o);bs.size>6;)bs.delete(bs.keys().next().value);return o}const ws=new Map;async function h0(i,t){const e=`${i.parts.body}|${i.parts.horns}|${i.parts.acc}`;if(ws.has(e))return ws.get(e);const n=Xr(80,100),s=n.getContext("2d",{willReadFrequently:!0});let r=!1;for(const o of["body","horns","acc"]){const l=si[`${o}:${i.parts[o]}`];if(!l)continue;const c=await kl(t+l.img);c&&(s.drawImage(c,0,0,80,100),r=!0)}const a=r?Du(n):null;if(a){const o=si[`eyes:${i.parts.eyes}`];if(o){const l=await kl(t+o.img);if(l){const c=Xr(80,100);c.getContext("2d",{willReadFrequently:!0}).drawImage(l,0,0,80,100);const d=Iu(c);d&&(a.face=d)}}for(ws.set(e,a);ws.size>24;)ws.delete(ws.keys().next().value)}return a}function Bu(i=6){for(;Gn.size>i;)Gn.delete(Gn.keys().next().value)}const Ho=new Map,lo="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";async function kc(i,t,e=240){const n=`${i.id}@${e}`;if(Ho.has(n))return Ho.get(n);const s=await Fc(i,t,{small:e<=256});if(!s)return"";const r=Ou(s,e,Math.round(e*5/4),{grain:e>256,element:wi(i),seed:Uc(`${i.parts.body}|${i.parts.horns}|${i.parts.acc}`)});return r&&Ho.set(n,r),r}const d0={common:1,rare:1.18,epic:1.42,legendary:1.75},Xn={fire:{ko:"불꽃",icon:"🔥",color:"#ff8a3c",glow:"rgba(255,138,60,.65)",basicName:"관통 화염구",basicDesc:"가장 가까운 적을 향해 꿰뚫는 화염구를 쏘고, 명중한 적을 불태웁니다.",skillName:"작열의 오라",skillDesc:"드래곤 주위가 불타는 고리로 덮여, 닿는 모든 적에게 지속 피해를 줍니다.",base:{hp:108,atk:14,aspd:1.12,crit:.05,speed:5},skill:{kind:"aura",cd:.8,radius:3.1,mult:.5,label:"화상"}},ice:{ko:"얼음",icon:"❄️",color:"#8fe6ff",glow:"rgba(143,230,255,.6)",basicName:"서리 파편",basicDesc:"부채꼴로 얼음 파편 3개를 흩뿌려 적을 느려지게 합니다.",skillName:"빙결의 회오리",skillDesc:"넓은 냉기 고리가 퍼지며 적을 얼려 이동 속도를 크게 떨어뜨립니다.",base:{hp:116,atk:11.5,aspd:1.2,crit:.05,speed:4.9},skill:{kind:"blizzard",cd:1.1,radius:4.4,mult:.42,slow:.5,label:"빙결"}},thunder:{ko:"번개",icon:"⚡",color:"#bb8cff",glow:"rgba(187,140,255,.65)",basicName:"뇌광 탄환",basicDesc:"매우 빠른 번개 탄을 연사합니다.",skillName:"연쇄 번개",skillDesc:"번개가 적들 사이를 튕기며 최대 4명에게 연쇄 피해를 줍니다.",base:{hp:100,atk:12,aspd:1.42,crit:.06,speed:5.3},skill:{kind:"chain",cd:3,radius:6.5,mult:.95,jumps:4,label:"감전"}},forest:{ko:"숲",icon:"🌿",color:"#a6d37e",glow:"rgba(166,211,126,.6)",basicName:"가시 잎사귀",basicDesc:"적을 추적하는 가시 잎을 날려 보냅니다.",skillName:"독 포자 & 재생",skillDesc:"독 포자를 퍼뜨려 지속 피해를 주고, 드래곤은 매초 체력을 회복합니다.",base:{hp:132,atk:10.5,aspd:1.15,crit:.04,speed:4.8},skill:{kind:"spores",cd:1,radius:3.4,mult:.3,regen:.018,label:"독"}},gold:{ko:"황금",icon:"👑",color:"#ffd35c",glow:"rgba(255,211,92,.65)",basicName:"황금 파동",basicDesc:"무겁고 느리지만 강력한 황금 구체를 발사합니다.",skillName:"황금 방패",skillDesc:"보호막을 얻고, 황금 충격파로 주변을 밀쳐내며 골드를 더 얻습니다.",base:{hp:128,atk:16.5,aspd:.92,crit:.05,speed:4.7},skill:{kind:"shield",cd:4.2,radius:3.8,mult:.75,shield:.22,gold:.12,label:"보호막"}},diamond:{ko:"다이아",icon:"💎",color:"#dff3ff",glow:"rgba(223,243,255,.7)",basicName:"프리즘 랜스",basicDesc:"관통력 높은 프리즘 창을 발사하며 치명타 확률이 높습니다.",skillName:"스타버스트",skillDesc:"여덟 갈래 프리즘 문양의 마법진이 터지며 안쪽 적을 꿰뚫습니다.",base:{hp:96,atk:13,aspd:1.18,crit:.12,speed:5.1},skill:{kind:"starburst",cd:3.2,radius:7,mult:.72,label:"관통"}},white:{ko:"하양",icon:"🤍",color:"#ffe6c2",glow:"rgba(255,230,194,.6)",basicName:"빛의 깃털",basicDesc:"빠른 빛의 깃털을 쏘아 적을 밀쳐냅니다.",skillName:"성스러운 파동",skillDesc:"충격파가 퍼지며 주변 적을 강하게 밀어내고 피해를 줍니다.",base:{hp:112,atk:11,aspd:1.34,crit:.05,speed:5.2},skill:{kind:"shockwave",cd:2.6,radius:4.6,mult:.66,push:5.5,label:"밀치기"}},spotted:{ko:"점박이",icon:"🩵",color:"#9ff5dc",glow:"rgba(159,245,220,.6)",basicName:"튕기는 구슬",basicDesc:"적에 부딪히면 튕겨 나가는 에너지 구슬을 발사합니다.",skillName:"질풍 가속",skillDesc:"순간적으로 이동·공격 속도가 폭발하고, 회전 구슬이 주변을 지킵니다.",base:{hp:104,atk:11,aspd:1.26,crit:.05,speed:5.6},skill:{kind:"haste",cd:5,radius:2.6,mult:.5,haste:.55,label:"가속"}}},u0={bg:{key:"move",label:"이동속도",unit:.03},wings:{key:"aspd",label:"공격속도",unit:.05},body:{key:"hp",label:"최대 체력",unit:.06},eyes:{key:"crit",label:"치명타",unit:.03},horns:{key:"skill",label:"스킬 피해",unit:.08},acc:{key:"gold",label:"골드 획득",unit:.06}},f0={common:1,rare:1.4,epic:1.9,legendary:2.5},p0={bg:"배경",wings:"날개",body:"몸",eyes:"눈",horns:"뿔",acc:"장식"};function zu(i){return["wings","body","eyes","horns","acc","bg"].map(t=>{const e=si[`${t}:${i.parts[t]}`],n=u0[t],s=f0[e?e.rarity:"common"]||1,r=n.unit*s*100;return{slot:t,slotKo:p0[t],name:e?e.name:"-",element:e?e.element:"white",rarity:e?e.rarity:"common",key:n.key,label:n.label,pct:Math.round(r*10)/10}})}function m0(i){return i.reduce((t,e)=>t+e.pct,0)/100}function Ui(i,{perms:t={},run:e=null}={}){const n=wi(i),s=Xn[n]||Xn.white,r=d0[i.rarity]||1,a=zu(i),o=Dl(i),l=Pu(o),c=v=>m0(a.filter(S=>S.key===v)),h=(v,S)=>(t[v]||0)*S,d=e||{},u=v=>d.levels&&d.levels[v]||0,f=c("hp")+h("hp",pi.hp)+u("maxhp")*.18,p=h("atk",pi.atk)+u("atk")*.22+(d.skillBoost||0)*0,_=c("aspd")+h("aspd",pi.aspd)+u("aspd")*.15+(d.haste||0),m=c("move")+h("move",pi.move)+u("move")*.12,g=c("crit")+u("crit")*.07,x=1+u("skillLv"),y=c("skill")+u("skill")*.25+h("skillPower",pi.skillPower),M=c("gold")+h("gold",pi.gold)+u("gold")*.25,b=s.base.hp*r*(1+f)*l;return{element:n,elementMeta:s,rarity:i.rarity,rarityMult:r,parts:a,level:o,levelMul:l,maxHp:Math.round(b),atk:s.base.atk*r*(1+p)*l,aspd:s.base.aspd*(1+_),crit:Math.min(.85,s.base.crit+g),critMul:1.9+(i.rarity==="legendary"?.25:0),speed:s.base.speed*(1+m),magnet:4.2*(1+h("magnet",pi.magnet)+u("magnet")*.35),skillMult:(1+y)*(1+.28*(x-1))*l,skillRadius:(1+u("skillSize")*.18+h("skillSize",pi.skillSize))*(1+.1*(x-1)),skillCd:Math.max(.4,(1-u("cdr")*.08)*(1-h("skillCd",pi.skillCd))*(1-.06*(x-1))),skillLevel:x,goldMul:1+M,xpMul:1+u("gold")*.1,pierce:u("pierce"),projectiles:1+u("proj"),regen:u("regen")*.007,evolved:u("evolve")>0,attackRange:13,skill:s.skill,skillJumps:(s.skill.jumps||0)+Math.round((x-1)*1),basicName:s.basicName,skillName:s.skillName}}const pi=Object.fromEntries(Object.values(Pl).map(i=>[i.id,i.unit]));const Oc="187",g0=0,Wh=1,x0=2,Qa=1,v0=2,Lr=3,jn=0,yn=1,Ee=2,Zs=0,Ur=1,ee=2,Xh=3,$h=4,_0=5,$s=100,M0=101,y0=102,S0=103,b0=104,w0=200,E0=201,A0=202,T0=203,Gu=204,Hu=205,C0=206,R0=207,P0=208,L0=209,I0=210,D0=211,N0=212,U0=213,F0=214,Bl=0,zl=1,Gl=2,$r=3,Hl=4,Vl=5,Wl=6,Xl=7,Bc=0,k0=1,O0=2,yi=0,Vu=1,Wu=2,Xu=3,$u=4,qu=5,Yu=6,Zu=7,Ku=300,nr=301,qr=302,Vo=303,Wo=304,Yr=1e3,In=1001,$l=1002,en=1003,B0=1004,pa=1005,nn=1006,Xo=1007,$n=1008,Rn=1009,Ju=1010,Qu=1011,Zr=1012,zc=1013,ci=1014,qn=1015,hi=1016,Gc=1017,Hc=1018,ir=1020,ju=35902,tf=35899,ef=1021,nf=1022,Yn=1023,Hi=1026,Oi=1027,Vc=1028,Wc=1029,ds=1030,Xc=1031,$c=1033,ja=33776,to=33777,eo=33778,no=33779,ql=35840,Yl=35841,Zl=35842,Kl=35843,Jl=36196,Ql=37492,jl=37496,tc=37488,ec=37489,co=37490,nc=37491,ic=37808,sc=37809,rc=37810,ac=37811,oc=37812,lc=37813,cc=37814,hc=37815,dc=37816,uc=37817,fc=37818,pc=37819,mc=37820,gc=37821,xc=36492,vc=36494,_c=36495,Mc=36283,yc=36284,ho=36285,Sc=36286,z0=3200,uo=0,G0=1,ri="",mn="srgb",fo="srgb-linear",po="linear",be="srgb",$o=7680,H0=519,V0=512,W0=513,X0=514,sf=515,$0=516,q0=517,rf=518,af=519,of=35044,An=35048,qh="300 es",Zn=2e3,Kr=2001;function Y0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Z0(){const i=Jr("canvas");return i.style.display="block",i}const Yh={};function mo(...i){const t="THREE."+i.shift();console.log(t,...i)}function lf(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Kt(...i){i=lf(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ve(...i){i=lf(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function io(...i){const t=i.join(" ");t in Yh||(Yh[t]=!0,Kt(...i))}function K0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const J0={[Bl]:Bl,[Gl]:Wl,[Hl]:Hl,[$r]:Vl,[zl]:zl,[Wl]:Gl,[Xl]:Xl,[Vl]:$r};class ms{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qo=Math.PI/180,bc=180/Math.PI;function $i(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function he(i,t,e){return Math.max(t,Math.min(e,i))}function Q0(i,t){return(i%t+t)%t}function Yo(i,t,e){return(1-e)*i+e*t}function j0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function wo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cf(i,t){if(t.constructor===Float32Array)return i;const e=wo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function hf(i,t){if(t.constructor===Float32Array)return i;const e=wo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const _h=class _h{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_h.prototype.isVector2=!0;let Et=_h;class gs{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],p=r[a+2],_=r[a+3];if(d!==_||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*_;m<0&&(u=-u,f=-f,p=-p,_=-_,m=-m);let g=1-o;if(m<.9995){const x=Math.acos(m),y=Math.sin(x);g=Math.sin(g*x)/y,o=Math.sin(o*x)/y,l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+_*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+_*o;const x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-o*f,t[e+2]=c*p+h*f+o*u-l*d,t[e+3]=h*p-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Mh=class Mh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Zo.copy(this).projectOnVector(t),this.sub(Zo)}reflect(t){return this.sub(Zo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Mh.prototype.isVector3=!0;let O=Mh;const Zo=new O,Zh=new gs,yh=class yh{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],_=s[0],m=s[3],g=s[6],x=s[1],y=s[4],M=s[7],b=s[2],w=s[5],v=s[8];return r[0]=a*_+o*x+l*b,r[3]=a*m+o*y+l*w,r[6]=a*g+o*M+l*v,r[1]=c*_+h*x+d*b,r[4]=c*m+h*y+d*w,r[7]=c*g+h*M+d*v,r[2]=u*_+f*x+p*b,r[5]=u*m+f*y+p*w,r[8]=u*g+f*M+p*v,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=e*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return t[0]=d*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return io("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ko.makeScale(t,e)),this}rotate(t){return io("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ko.makeRotation(-t)),this}translate(t,e){return io("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ko.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};yh.prototype.isMatrix3=!0;let Jt=yh;const Ko=new Jt,Kh=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jh=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tm(){const i={enabled:!0,workingColorSpace:fo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===be&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===be&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ri?po:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fo]:{primaries:t,whitePoint:n,transfer:po,toXYZ:Kh,fromXYZ:Jh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:t,whitePoint:n,transfer:be,toXYZ:Kh,fromXYZ:Jh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),i}const pe=tm();function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Es;class em{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Es===void 0&&(Es=Jr("canvas")),Es.width=t.width,Es.height=t.height;const s=Es.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Es}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){const e=Jr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Si(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Si(e[n]/255)*255):e[n]=Si(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let nm=0;class qc{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=$i(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Jo(s[a].image)):r.push(Jo(s[a]))}else r=Jo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Jo(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?em.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}let im=0;const Qo=new O;class sn extends ms{constructor(t=sn.DEFAULT_IMAGE,e=sn.DEFAULT_MAPPING,n=In,s=In,r=nn,a=$n,o=Yn,l=Rn,c=sn.DEFAULT_ANISOTROPY,h=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=$i(),this.name="",this.source=new qc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qo).x}get height(){return this.source.getSize(Qo).y}get depth(){return this.source.getSize(Qo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ku)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Yr:t.x=t.x-Math.floor(t.x);break;case In:t.x=t.x<0?0:1;break;case $l:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Yr:t.y=t.y-Math.floor(t.y);break;case In:t.y=t.y<0?0:1;break;case $l:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Ku;sn.DEFAULT_ANISOTROPY=1;const Sh=class Sh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,M=(f+1)/2,b=(g+1)/2,w=(h+u)/4,v=(d+_)/4,S=(p+m)/4;return y>M&&y>b?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=v/n):M>b?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=S/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=v/r,s=S/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-p)*(m-p)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(d-_)/x,this.z=(u-h)/x,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Sh.prototype.isVector4=!0;let ke=Sh;class sm extends ms{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new sn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new qc(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class oi extends sm{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class df extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class rm extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const bo=class bo{constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,p,_,m)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,p,_,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bo().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/As.setFromMatrixColumn(t,0).length(),r=1/As.setFromMatrixColumn(t,1).length(),a=1/As.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=a*h,f=a*d,p=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,p=c*h,_=c*d;e[0]=u+_*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,p=c*h,_=c*d;e[0]=u-_*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,f=a*d,p=o*h,_=o*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,f=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=_-u*d,e[8]=p*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-_*d}else if(t.order==="XZY"){const u=a*l,f=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=a*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(am,t,om)}lookAt(t,e,n){const s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Ci.crossVectors(n,bn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Ci.crossVectors(n,bn)),Ci.normalize(),ma.crossVectors(bn,Ci),s[0]=Ci.x,s[4]=ma.x,s[8]=bn.x,s[1]=Ci.y,s[5]=ma.y,s[9]=bn.y,s[2]=Ci.z,s[6]=ma.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],_=n[6],m=n[10],g=n[14],x=n[3],y=n[7],M=n[11],b=n[15],w=s[0],v=s[4],S=s[8],C=s[12],T=s[1],R=s[5],N=s[9],z=s[13],I=s[2],G=s[6],W=s[10],B=s[14],st=s[3],$=s[7],tt=s[11],rt=s[15];return r[0]=a*w+o*T+l*I+c*st,r[4]=a*v+o*R+l*G+c*$,r[8]=a*S+o*N+l*W+c*tt,r[12]=a*C+o*z+l*B+c*rt,r[1]=h*w+d*T+u*I+f*st,r[5]=h*v+d*R+u*G+f*$,r[9]=h*S+d*N+u*W+f*tt,r[13]=h*C+d*z+u*B+f*rt,r[2]=p*w+_*T+m*I+g*st,r[6]=p*v+_*R+m*G+g*$,r[10]=p*S+_*N+m*W+g*tt,r[14]=p*C+_*z+m*B+g*rt,r[3]=x*w+y*T+M*I+b*st,r[7]=x*v+y*R+M*G+b*$,r[11]=x*S+y*N+M*W+b*tt,r[15]=x*C+y*z+M*B+b*rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],_=t[7],m=t[11],g=t[15],x=l*f-c*u,y=o*f-c*d,M=o*u-l*d,b=a*f-c*h,w=a*u-l*h,v=a*d-o*h;return e*(_*x-m*y+g*M)-n*(p*x-m*b+g*w)+s*(p*y-_*b+g*v)-r*(p*M-_*w+m*v)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],_=t[13],m=t[14],g=t[15],x=e*o-n*a,y=e*l-s*a,M=e*c-r*a,b=n*l-s*o,w=n*c-r*o,v=s*c-r*l,S=h*_-d*p,C=h*m-u*p,T=h*g-f*p,R=d*m-u*_,N=d*g-f*_,z=u*g-f*m,I=x*z-y*N+M*R+b*T-w*C+v*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/I;return t[0]=(o*z-l*N+c*R)*G,t[1]=(s*N-n*z-r*R)*G,t[2]=(_*v-m*w+g*b)*G,t[3]=(u*w-d*v-f*b)*G,t[4]=(l*T-a*z-c*C)*G,t[5]=(e*z-s*T+r*C)*G,t[6]=(m*M-p*v-g*y)*G,t[7]=(h*v-u*M+f*y)*G,t[8]=(a*N-o*T+c*S)*G,t[9]=(n*T-e*N-r*S)*G,t[10]=(p*w-_*M+g*x)*G,t[11]=(d*M-h*w-f*x)*G,t[12]=(o*C-a*R-l*S)*G,t[13]=(e*R-n*C+s*S)*G,t[14]=(_*y-p*b-m*x)*G,t[15]=(h*b-d*y+u*x)*G,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,_=a*h,m=a*d,g=o*d,x=l*c,y=l*h,M=l*d,b=n.x,w=n.y,v=n.z;return s[0]=(1-(_+g))*b,s[1]=(f+M)*b,s[2]=(p-y)*b,s[3]=0,s[4]=(f-M)*w,s[5]=(1-(u+g))*w,s[6]=(m+x)*w,s[7]=0,s[8]=(p+y)*v,s[9]=(m-x)*v,s[10]=(1-(u+_))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=As.set(s[0],s[1],s[2]).length();const o=As.set(s[4],s[5],s[6]).length(),l=As.set(s[8],s[9],s[10]).length();r<0&&(a=-a),kn.copy(this);const c=1/a,h=1/o,d=1/l;return kn.elements[0]*=c,kn.elements[1]*=c,kn.elements[2]*=c,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=d,kn.elements[9]*=d,kn.elements[10]*=d,e.setFromRotationMatrix(kn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Zn,l=!1){const c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===Zn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Kr)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Zn,l=!1){const c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s);let p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===Zn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===Kr)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};bo.prototype.isMatrix4=!0;let me=bo;const As=new O,kn=new me,am=new O(0,0,0),om=new O(1,1,1),Ci=new O,ma=new O,bn=new O,Qh=new me,jh=new gs;class di{constructor(t=0,e=0,n=0,s=di.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-he(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Qh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jh.setFromEuler(this),this.setFromQuaternion(jh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}di.DEFAULT_ORDER="XYZ";class uf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let lm=0;const td=new O,Ts=new gs,mi=new me,ga=new O,_r=new O,cm=new O,hm=new gs,ed=new O(1,0,0),nd=new O(0,1,0),id=new O(0,0,1),sd={type:"added"},dm={type:"removed"},Cs={type:"childadded",child:null},jo={type:"childremoved",child:null};class Ne extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ne.DEFAULT_UP.clone();const t=new O,e=new di,n=new gs,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new Jt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=Ne.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.premultiply(Ts),this}rotateX(t){return this.rotateOnAxis(ed,t)}rotateY(t){return this.rotateOnAxis(nd,t)}rotateZ(t){return this.rotateOnAxis(id,t)}translateOnAxis(t,e){return td.copy(t).applyQuaternion(this.quaternion),this.position.add(td.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ed,t)}translateY(t){return this.translateOnAxis(nd,t)}translateZ(t){return this.translateOnAxis(id,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ga.copy(t):ga.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(_r,ga,this.up):mi.lookAt(ga,_r,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),Ts.setFromRotationMatrix(mi),this.quaternion.premultiply(Ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ve("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sd),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null):ve("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(dm),jo.child=t,this.dispatchEvent(jo),jo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sd),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,t,cm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,hm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ne.DEFAULT_UP=new O(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class le extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}}const um={type:"move"};class tl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(um)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},xa={h:0,s:0,l:0};function el(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Xt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=Q0(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=el(a,r,t+1/3),this.g=el(a,r,t),this.b=el(a,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=mn){function n(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=mn){const n=ff[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}copyLinearToSRGB(t){return this.r=Ks(t.r),this.g=Ks(t.g),this.b=Ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mn){return pe.workingToColorSpace(cn.copy(this),t),Math.round(he(cn.r*255,0,255))*65536+Math.round(he(cn.g*255,0,255))*256+Math.round(he(cn.b*255,0,255))}getHexString(t=mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(cn.copy(this),e);const n=cn.r,s=cn.g,r=cn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=mn){pe.workingToColorSpace(cn.copy(this),t);const e=cn.r,n=cn.g,s=cn.b;return t!==mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(xa);const n=Yo(Ri.h,xa.h,e),s=Yo(Ri.s,xa.s,e),r=Yo(Ri.l,xa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const cn=new Xt;Xt.NAMES=ff;class Yc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Xt(t),this.near=e,this.far=n}clone(){return new Yc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class fm extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const On=new O,gi=new O,nl=new O,xi=new O,Rs=new O,Ps=new O,rd=new O,il=new O,sl=new O,rl=new O,al=new ke,ol=new ke,ll=new ke;class Ln{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),On.subVectors(t,e),s.cross(On);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){On.subVectors(s,e),gi.subVectors(n,e),nl.subVectors(t,e);const a=On.dot(On),o=On.dot(gi),l=On.dot(nl),c=gi.dot(gi),h=gi.dot(nl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xi.x),l.addScaledVector(a,xi.y),l.addScaledVector(o,xi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return al.setScalar(0),ol.setScalar(0),ll.setScalar(0),al.fromBufferAttribute(t,e),ol.fromBufferAttribute(t,n),ll.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(al,r.x),a.addScaledVector(ol,r.y),a.addScaledVector(ll,r.z),a}static isFrontFacing(t,e,n,s){return On.subVectors(n,e),gi.subVectors(t,e),On.cross(gi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return On.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),On.cross(gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ln.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ln.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Ln.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Ln.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ln.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Rs.subVectors(s,n),Ps.subVectors(r,n),il.subVectors(t,n);const l=Rs.dot(il),c=Ps.dot(il);if(l<=0&&c<=0)return e.copy(n);sl.subVectors(t,s);const h=Rs.dot(sl),d=Ps.dot(sl);if(h>=0&&d<=h)return e.copy(s);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Rs,a);rl.subVectors(t,r);const f=Rs.dot(rl),p=Ps.dot(rl);if(p>=0&&f<=p)return e.copy(r);const _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Ps,o);const m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return rd.subVectors(r,s),o=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(rd,o);const g=1/(m+_+u);return a=_*g,o=u*g,e.copy(n).addScaledVector(Rs,a).addScaledVector(Ps,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class xs{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),va.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),va.copy(n.boundingBox)),va.applyMatrix4(t.matrixWorld),this.union(va)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Mr),_a.subVectors(this.max,Mr),Ls.subVectors(t.a,Mr),Is.subVectors(t.b,Mr),Ds.subVectors(t.c,Mr),Pi.subVectors(Is,Ls),Li.subVectors(Ds,Is),Ji.subVectors(Ls,Ds);let e=[0,-Pi.z,Pi.y,0,-Li.z,Li.y,0,-Ji.z,Ji.y,Pi.z,0,-Pi.x,Li.z,0,-Li.x,Ji.z,0,-Ji.x,-Pi.y,Pi.x,0,-Li.y,Li.x,0,-Ji.y,Ji.x,0];return!cl(e,Ls,Is,Ds,_a)||(e=[1,0,0,0,1,0,0,0,1],!cl(e,Ls,Is,Ds,_a))?!1:(Ma.crossVectors(Pi,Li),e=[Ma.x,Ma.y,Ma.z],cl(e,Ls,Is,Ds,_a))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const vi=[new O,new O,new O,new O,new O,new O,new O,new O],Bn=new O,va=new xs,Ls=new O,Is=new O,Ds=new O,Pi=new O,Li=new O,Ji=new O,Mr=new O,_a=new O,Ma=new O,Qi=new O;function cl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Qi.fromArray(i,r);const o=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),l=t.dot(Qi),c=e.dot(Qi),h=n.dot(Qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const ze=new O,ya=new Et;let pm=0;class He extends ms{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=of,this.updateRanges=[],this.gpuType=qn,this.version=0,this._normalizationScale=t!==void 0?wo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ya.fromBufferAttribute(this,e),ya.applyMatrix3(t),this.setXY(e,ya.x,ya.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):cf(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):hf(t,this.array)}}class pf extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class mf extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ie extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}}const mm=new xs,yr=new O,hl=new O;class ur{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):mm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yr.subVectors(t,this.center);const e=yr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(yr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yr.copy(t.center).add(hl)),this.expandByPoint(yr.copy(t.center).sub(hl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let gm=0;const Pn=new me,dl=new Ne,Ns=new O,wn=new xs,Sr=new xs,qe=new O;class Ae extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Y0(t)?mf:pf)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,n){return Pn.makeTranslation(t,e,n),this.applyMatrix4(Pn),this}scale(t,e,n){return Pn.makeScale(t,e,n),this.applyMatrix4(Pn),this}lookAt(t){return dl.lookAt(t),dl.updateMatrix(),this.applyMatrix4(dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ie(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ur);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){const n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Sr.setFromBufferAttribute(o),this.morphTargetsRelative?(qe.addVectors(wn.min,Sr.min),wn.expandByPoint(qe),qe.addVectors(wn.max,Sr.max),wn.expandByPoint(qe)):(wn.expandByPoint(Sr.min),wn.expandByPoint(Sr.max))}wn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)qe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(qe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)qe.fromBufferAttribute(o,c),l&&(Ns.fromBufferAttribute(t,c),qe.add(Ns)),s=Math.max(s,n.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new He(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new O,l[C]=new O;const h=new O,d=new O,u=new O,f=new Et,p=new Et,_=new Et,m=new O,g=new O;function x(C,T,R){c[C]=c[T]=c[R]=1,h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,T),u.fromBufferAttribute(n,R),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,T),_.fromBufferAttribute(r,R),d.sub(h),u.sub(h),p.sub(f),_.sub(f);const N=1/(p.x*_.y-_.x*p.y);isFinite(N)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(N),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(N),o[C].add(m),o[T].add(m),o[R].add(m),l[C].add(g),l[T].add(g),l[R].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,T=y.length;C<T;++C){const R=y[C],N=R.start,z=R.count;for(let I=N,G=N+z;I<G;I+=3)x(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const M=new O,b=new O,w=new O,v=new O;function S(C){w.fromBufferAttribute(s,C),v.copy(w);const T=o[C];M.copy(T),M.sub(w.multiplyScalar(w.dot(T))).normalize(),b.crossVectors(v,T);const N=b.dot(l[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,N)}for(let C=0,T=n.count;C<T;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,d=new O;if(t)for(let u=0,f=t.count;u<f;u+=3){const p=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let f=0,p=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new He(u,h,d)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ae,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xm{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=of,this.updateRanges=[],this.version=0,this.uuid=$i()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=ad(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=ad(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function ad(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=$i()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const un=new O;class go{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?wo(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){mo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new He(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new go(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){mo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):cf(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):hf(t,this.data.array)}}const ul=new O,vm=new O,_m=new Jt;class Ni{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ul.subVectors(n,e).cross(vm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(ul),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||_m.getNormalMatrix(t),s=this.coplanarPoint(ul).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Mm=0;class qi extends ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=$i(),this.name="",this.type="Material",this.blending=Ur,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gu,this.blendDst=Hu,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=$r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=H0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$o,this.stencilZFail=$o,this.stencilZPass=$o,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ni().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Et().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class wc extends qi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Us;const br=new O,Fs=new O,ks=new O,Os=new Et,wr=new Et,gf=new me,Sa=new O,Er=new O,ba=new O,od=new Et,fl=new Et,ld=new Et;class cd extends Ne{constructor(t=new wc){if(super(),this.isSprite=!0,this.type="Sprite",Us===void 0){Us=new Ae;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xm(e,5);Us.setIndex([0,1,2,0,2,3]),Us.setAttribute("position",new go(n,3,0,!1)),Us.setAttribute("uv",new go(n,2,3,!1))}this.geometry=Us,this.material=t,this.center=new Et(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ve('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fs.setFromMatrixScale(this.matrixWorld),gf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ks.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fs.multiplyScalar(-ks.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;wa(Sa.set(-.5,-.5,0),ks,a,Fs,s,r),wa(Er.set(.5,-.5,0),ks,a,Fs,s,r),wa(ba.set(.5,.5,0),ks,a,Fs,s,r),od.set(0,0),fl.set(1,0),ld.set(1,1);let o=t.ray.intersectTriangle(Sa,Er,ba,!1,br);if(o===null&&(wa(Er.set(-.5,.5,0),ks,a,Fs,s,r),fl.set(0,1),o=t.ray.intersectTriangle(Sa,ba,Er,!1,br),o===null))return;const l=t.ray.origin.distanceTo(br);l<t.near||l>t.far||e.push({distance:l,point:br.clone(),uv:Ln.getInterpolation(br,Sa,Er,ba,od,fl,ld,new Et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function wa(i,t,e,n,s,r){Os.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(wr.x=r*Os.x-s*Os.y,wr.y=s*Os.x+r*Os.y):wr.copy(Os),i.copy(t),i.x+=wr.x,i.y+=wr.y,i.applyMatrix4(gf)}const _i=new O,pl=new O,Ea=new O,Aa=new O;class xf{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=_i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_i.copy(this.origin).addScaledVector(this.direction,e),_i.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){pl.copy(t).add(e).multiplyScalar(.5),Ea.copy(e).sub(t).normalize(),Aa.copy(this.origin).sub(pl);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Ea),o=Aa.dot(this.direction),l=-Aa.dot(Ea),c=Aa.lengthSq(),h=Math.abs(1-a*a);let d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){const _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(pl).addScaledVector(Ea,u),f}intersectSphere(t,e){if(t.radius<0)return null;_i.subVectors(t.center,this.origin);const n=_i.dot(this.direction),s=_i.dot(_i)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,_i)!==null}intersectTriangle(t,e,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,p=e.x-a.x,_=e.y-a.y,m=e.z-a.z,g=n.x-a.x,x=n.y-a.y,y=n.z-a.z,M=Math.abs(l),b=Math.abs(c),w=Math.abs(h);let v,S,C,T,R,N,z,I,G,W,B,st;if(M>=b&&M>=w?(C=l,N=d,G=p,st=g,l>=0?(v=c,S=h,T=u,R=f,z=_,I=m,W=x,B=y):(v=h,S=c,T=f,R=u,z=m,I=_,W=y,B=x)):b>=w?(C=c,N=u,G=_,st=x,c>=0?(v=h,S=l,T=f,R=d,z=m,I=p,W=y,B=g):(v=l,S=h,T=d,R=f,z=p,I=m,W=g,B=y)):(C=h,N=f,G=m,st=y,h>=0?(v=l,S=c,T=d,R=u,z=p,I=_,W=g,B=x):(v=c,S=l,T=u,R=d,z=_,I=p,W=x,B=g)),C===0)return null;const $=v/C,tt=S/C,rt=1/C,Lt=T-$*N,Yt=R-tt*N,J=z-$*G,xt=I-tt*G,At=W-$*st,Gt=B-tt*st,gt=At*xt-Gt*J,Ot=Lt*Gt-Yt*At,xe=J*Yt-xt*Lt;if(s){if(gt<0||Ot<0||xe<0)return null}else if((gt<0||Ot<0||xe<0)&&(gt>0||Ot>0||xe>0))return null;const Nt=gt+Ot+xe;if(Nt===0)return null;const ne=rt*(gt*N+Ot*G+xe*st);return(Nt>0?ne<0:ne>0)?null:this.at(ne/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Zt extends qi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=Bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const hd=new me,ji=new xf,Ta=new ur,dd=new O,Ca=new O,Ra=new O,Pa=new O,ml=new O,La=new O,ud=new O,Ia=new O;class F extends Ne{constructor(t=new Ae,e=new Zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){La.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(ml.fromBufferAttribute(d,t),a?La.addScaledVector(ml,h):La.addScaledVector(ml.sub(e),h))}e.add(La)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(r),ji.copy(t.ray).recast(t.near),!(Ta.containsPoint(ji.origin)===!1&&(ji.intersectSphere(Ta,dd)===null||ji.origin.distanceToSquared(dd)>(t.far-t.near)**2))&&(hd.copy(r).invert(),ji.copy(t.ray).applyMatrix4(hd),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ji)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){const m=u[p],g=a[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=x,b=y;M<b;M+=3){const w=o.getX(M),v=o.getX(M+1),S=o.getX(M+2);s=Da(this,g,t,n,c,h,d,w,v,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){const x=o.getX(m),y=o.getX(m+1),M=o.getX(m+2);s=Da(this,a,t,n,c,h,d,x,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){const m=u[p],g=a[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=x,b=y;M<b;M+=3){const w=M,v=M+1,S=M+2;s=Da(this,g,t,n,c,h,d,w,v,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){const x=m,y=m+1,M=m+2;s=Da(this,a,t,n,c,h,d,x,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function ym(i,t,e,n,s,r,a,o){let l;if(t.side===yn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===jn,o),l===null)return null;Ia.copy(o),Ia.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Ia);return c<e.near||c>e.far?null:{distance:c,point:Ia.clone(),object:i}}function Da(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Ca),i.getVertexPosition(l,Ra),i.getVertexPosition(c,Pa);const h=ym(i,t,e,n,Ca,Ra,Pa,ud);if(h){const d=new O;Ln.getBarycoord(ud,Ca,Ra,Pa,d),s&&(h.uv=Ln.getInterpolatedAttribute(s,o,l,c,d,new Et)),r&&(h.uv1=Ln.getInterpolatedAttribute(r,o,l,c,d,new Et)),a&&(h.normal=Ln.getInterpolatedAttribute(a,o,l,c,d,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new O,materialIndex:0};Ln.getNormal(Ca,Ra,Pa,u.normal),h.face=u,h.barycoord=d}return h}class Zc extends sn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=en,h=en,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Mi extends He{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Bs=new me,fd=new me,Na=[],pd=new xs,Sm=new me,Ar=new F,Tr=new ur;class Ze extends F{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Mi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Sm)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bs),pd.copy(t.boundingBox).applyMatrix4(Bs),this.boundingBox.union(pd)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ur),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bs),Tr.copy(t.boundingSphere).applyMatrix4(Bs),this.boundingSphere.union(Tr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Ar.geometry=this.geometry,Ar.material=this.material,Ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tr.copy(this.boundingSphere),Tr.applyMatrix4(n),t.ray.intersectsSphere(Tr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Bs),fd.multiplyMatrices(n,Bs),Ar.matrixWorld=fd,Ar.raycast(t,Na);for(let a=0,o=Na.length;a<o;a++){const l=Na[a];l.instanceId=r,l.object=this,e.push(l)}Na.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Mi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zc(new Float32Array(s*this.count),s,this.count,Vc,qn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ts=new ur,bm=new Et(.5,.5),Ua=new O;class Qr{constructor(t=new Ni,e=new Ni,n=new Ni,s=new Ni,r=new Ni,a=new Ni){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Zn,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],_=r[9],m=r[10],g=r[11],x=r[12],y=r[13],M=r[14],b=r[15];if(s[0].setComponents(c-a,f-h,g-p,b-x).normalize(),s[1].setComponents(c+a,f+h,g+p,b+x).normalize(),s[2].setComponents(c+o,f+d,g+_,b+y).normalize(),s[3].setComponents(c-o,f-d,g-_,b-y).normalize(),n)s[4].setComponents(l,u,m,M).normalize(),s[5].setComponents(c-l,f-u,g-m,b-M).normalize();else if(s[4].setComponents(c-l,f-u,g-m,b-M).normalize(),e===Zn)s[5].setComponents(c+l,f+u,g+m,b+M).normalize();else if(e===Kr)s[5].setComponents(l,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(t){ts.center.set(0,0,0);const e=bm.distanceTo(t.center);return ts.radius=.7071067811865476+e,ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Ua.x=s.normal.x>0?t.max.x:t.min.x,Ua.y=s.normal.y>0?t.max.y:t.min.y,Ua.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ua)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const md=new me;class Kc{constructor(){this.coordinateSystem=Zn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];md.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qr),n[s].setFromProjectionMatrix(md,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Qr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new Kc().copy(this)}}class Eo extends qi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const gd=new me,Ec=new xf,Fa=new ur,ka=new O;class Jc extends Ne{constructor(t=new Ae,e=new Eo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(s),Fa.radius+=r,t.ray.intersectsSphere(Fa)===!1)return;gd.copy(s).invert(),Ec.copy(t.ray).applyMatrix4(gd);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=u,_=f;p<_;p++){const m=c.getX(p);ka.fromBufferAttribute(d,m),xd(ka,m,l,s,t,e,this)}}else{const u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=u,_=f;p<_;p++)ka.fromBufferAttribute(d,p),xd(ka,p,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function xd(i,t,e,n,s,r,a){const o=Ec.distanceSqToPoint(i);if(o<e){const l=new O;Ec.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class vf extends sn{constructor(t=[],e=nr,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class _f extends sn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class sr extends sn{constructor(t,e,n=ci,s,r,a,o=en,l=en,c,h=Hi,d=1){if(h!==Hi&&h!==Oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new qc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Mf extends sr{constructor(t,e=ci,n=nr,s,r,a=en,o=en,l,c=Hi){const h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class yf extends sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ce extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(d,2));function p(_,m,g,x,y,M,b,w,v,S,C){const T=M/v,R=b/S,N=M/2,z=b/2,I=w/2,G=v+1,W=S+1;let B=0,st=0;const $=new O;for(let tt=0;tt<W;tt++){const rt=tt*R-z;for(let Lt=0;Lt<G;Lt++){const Yt=Lt*T-N;$[_]=Yt*x,$[m]=rt*y,$[g]=I,c.push($.x,$.y,$.z),$[_]=0,$[m]=0,$[g]=w>0?1:-1,h.push($.x,$.y,$.z),d.push(Lt/v),d.push(1-tt/S),B+=1}}for(let tt=0;tt<S;tt++)for(let rt=0;rt<v;rt++){const Lt=u+rt+G*tt,Yt=u+rt+G*(tt+1),J=u+(rt+1)+G*(tt+1),xt=u+(rt+1)+G*tt;l.push(Lt,Yt,xt),l.push(Yt,J,xt),st+=6}o.addGroup(f,st,C),f+=st,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ce(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class rr extends Ae{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,p=n*2+r,_=s+1,m=new O,g=new O;for(let x=0;x<=p;x++){let y=0,M=0,b=0,w=0;if(x<=n){const C=x/n,T=C*Math.PI/2;M=-h-t*Math.cos(T),b=t*Math.sin(T),w=-t*Math.cos(T),y=C*d}else if(x<=n+r){const C=(x-n)/r;M=-h+C*e,b=t,w=0,y=d+C*u}else{const C=(x-n-r)/n,T=C*Math.PI/2;M=h+t*Math.sin(T),b=t*Math.cos(T),w=t*Math.sin(T),y=d+u+C*d}const v=Math.max(0,Math.min(1,y/f));let S=0;x===0?S=.5/s:x===p&&(S=-.5/s);for(let C=0;C<=s;C++){const T=C/s,R=T*Math.PI*2,N=Math.sin(R),z=Math.cos(R);g.x=-b*z,g.y=M,g.z=b*N,o.push(g.x,g.y,g.z),m.set(-b*z,w,b*N),m.normalize(),l.push(m.x,m.y,m.z),c.push(T+S,v)}if(x>0){const C=(x-1)*_;for(let T=0;T<s;T++){const R=C+T,N=C+T+1,z=x*_+T,I=x*_+T+1;a.push(R,N,z),a.push(N,I,z)}}}this.setIndex(a),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rr(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Cn extends Ae{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new O,h=new Et;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(o,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class vs extends Ae{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],f=[];let p=0;const _=[],m=n/2;let g=0;x(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ie(d,3)),this.setAttribute("normal",new ie(u,3)),this.setAttribute("uv",new ie(f,2));function x(){const M=new O,b=new O;let w=0;const v=(e-t)/n;for(let S=0;S<=r;S++){const C=[],T=S/r,R=T*(e-t)+t;for(let N=0;N<=s;N++){const z=N/s,I=z*l+o,G=Math.sin(I),W=Math.cos(I);b.x=R*G,b.y=-T*n+m,b.z=R*W,d.push(b.x,b.y,b.z),M.set(G,v,W).normalize(),u.push(M.x,M.y,M.z),f.push(z,1-T),C.push(p++)}_.push(C)}for(let S=0;S<s;S++)for(let C=0;C<r;C++){const T=_[C][S],R=_[C+1][S],N=_[C+1][S+1],z=_[C][S+1];(t>0||C!==0)&&(h.push(T,R,z),w+=3),(e>0||C!==r-1)&&(h.push(R,N,z),w+=3)}c.addGroup(g,w,0),g+=w}function y(M){const b=p,w=new Et,v=new O;let S=0;const C=M===!0?t:e,T=M===!0?1:-1;for(let N=1;N<=s;N++)d.push(0,m*T,0),u.push(0,T,0),f.push(.5,.5),p++;const R=p;for(let N=0;N<=s;N++){const I=N/s*l+o,G=Math.cos(I),W=Math.sin(I);v.x=C*W,v.y=m*T,v.z=C*G,d.push(v.x,v.y,v.z),u.push(0,T,0),w.x=G*.5+.5,w.y=W*.5*T+.5,f.push(w.x,w.y),p++}for(let N=0;N<s;N++){const z=b+N,I=R+N;M===!0?h.push(I,I+1,z):h.push(I+1,I,z),S+=3}c.addGroup(g,S,M===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vs(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class _n extends vs{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new _n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ra extends Ae{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(r.slice(),3)),this.setAttribute("uv",new ie(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const y=new O,M=new O,b=new O;for(let w=0;w<e.length;w+=3)f(e[w+0],y),f(e[w+1],M),f(e[w+2],b),l(y,M,b,x)}function l(x,y,M,b){const w=b+1,v=[];for(let S=0;S<=w;S++){v[S]=[];const C=x.clone().lerp(M,S/w),T=y.clone().lerp(M,S/w),R=w-S;for(let N=0;N<=R;N++)N===0&&S===w?v[S][N]=C:v[S][N]=C.clone().lerp(T,N/R)}for(let S=0;S<w;S++)for(let C=0;C<2*(w-S)-1;C++){const T=Math.floor(C/2);C%2===0?(u(v[S][T+1]),u(v[S+1][T]),u(v[S][T])):(u(v[S][T+1]),u(v[S+1][T+1]),u(v[S+1][T]))}}function c(x){const y=new O;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(x),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function h(){const x=new O;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];const M=m(x)/2/Math.PI+.5,b=g(x)/Math.PI+.5;a.push(M,1-b)}p(),d()}function d(){for(let x=0;x<a.length;x+=6){const y=a[x+0],M=a[x+2],b=a[x+4],w=Math.max(y,M,b),v=Math.min(y,M,b);w>.9&&v<.1&&(y<.2&&(a[x+0]+=1),M<.2&&(a[x+2]+=1),b<.2&&(a[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function f(x,y){const M=x*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function p(){const x=new O,y=new O,M=new O,b=new O,w=new Et,v=new Et,S=new Et;for(let C=0,T=0;C<r.length;C+=9,T+=6){x.set(r[C+0],r[C+1],r[C+2]),y.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),w.set(a[T+0],a[T+1]),v.set(a[T+2],a[T+3]),S.set(a[T+4],a[T+5]),b.copy(x).add(y).add(M).divideScalar(3);const R=m(b);_(w,T+0,x,R),_(v,T+2,y,R),_(S,T+4,M,R)}}function _(x,y,M,b){b<0&&x.x===1&&(a[y]=x.x-1),M.x===0&&M.z===0&&(a[y]=b/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ra(t.vertices,t.indices,t.radius,t.detail)}}class Ao extends ra{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ao(t.radius,t.detail)}}class ui{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Et:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new O,s=[],r=[],a=[],o=new O,l=new me;for(let f=0;f<=t;f++){const p=f/t;s[f]=this.getTangentAt(p,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(he(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(he(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Qc extends ui{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Et){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class wm extends Qc{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function jc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const vd=new O,_d=new O,gl=new jc,xl=new jc,vl=new jc;class Sf extends ui{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(_d.subVectors(s[0],s[1]).add(s[0]),c=_d);const d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(vd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=vd),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),gl.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,_,m),xl.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,_,m),vl.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(gl.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),xl.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),vl.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(gl.calc(l),xl.calc(l),vl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Md(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Em(i,t){const e=1-i;return e*e*t}function Am(i,t){return 2*(1-i)*i*t}function Tm(i,t){return i*i*t}function Fr(i,t,e,n){return Em(i,t)+Am(i,e)+Tm(i,n)}function Cm(i,t){const e=1-i;return e*e*e*t}function Rm(i,t){const e=1-i;return 3*e*e*i*t}function Pm(i,t){return 3*(1-i)*i*i*t}function Lm(i,t){return i*i*i*t}function kr(i,t,e,n,s){return Cm(i,t)+Rm(i,e)+Pm(i,n)+Lm(i,s)}class bf extends ui{constructor(t=new Et,e=new Et,n=new Et,s=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Et){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(kr(t,s.x,r.x,a.x,o.x),kr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Im extends ui{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(kr(t,s.x,r.x,a.x,o.x),kr(t,s.y,r.y,a.y,o.y),kr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class wf extends ui{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Dm extends ui{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ef extends ui{constructor(t=new Et,e=new Et,n=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Et){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Fr(t,s.x,r.x,a.x),Fr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Nm extends ui{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Fr(t,s.x,r.x,a.x),Fr(t,s.y,r.y,a.y),Fr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Af extends ui{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Md(o,l.x,c.x,h.x,d.x),Md(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Et().fromArray(s))}return this}}var yd=Object.freeze({__proto__:null,ArcCurve:wm,CatmullRomCurve3:Sf,CubicBezierCurve:bf,CubicBezierCurve3:Im,EllipseCurve:Qc,LineCurve:wf,LineCurve3:Dm,QuadraticBezierCurve:Ef,QuadraticBezierCurve3:Nm,SplineCurve:Af});class Um extends ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yd[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new yd[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Sd extends Um{constructor(t){super(),this.type="Path",this.currentPoint=new Et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new wf(this.currentPoint.clone(),new Et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Ef(this.currentPoint.clone(),new Et(t,e),new Et(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new bf(this.currentPoint.clone(),new Et(t,e),new Et(n,s),new Et(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Af(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new Qc(t,e,n,s,r,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Tf extends Sd{constructor(t){super(t),this.uuid=$i(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Sd().fromJSON(s))}return this}}function Fm(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Cf(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Gm(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let u=e;u<s;u+=e){const f=i[u],p=i[u+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return jr(r,a,e,o,l,c,0),a}function Cf(i,t,e,n,s){let r;if(s===Qm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=bd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=bd(a/n|0,i[a],i[a+1],r);return r&&ar(r,r.next)&&(ea(r),r=r.next),r}function us(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ar(e,e.next)||Oe(e.prev,e,e.next)===0)){if(ea(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function jr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&$m(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Om(i,n,s,r):km(i)){t.push(l.i,i.i,c.i),ea(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Bm(us(i),t),jr(i,t,e,n,s,r,2)):a===2&&zm(i,t,e,n,s,r):jr(us(i),t,e,n,s,r,1);break}}}function km(i){const t=i.prev,e=i,n=i.next;if(Oe(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Ir(s,o,r,l,a,c,p.x,p.y)&&Oe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Om(i,t,e,n){const s=i.prev,r=i,a=i.next;if(Oe(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),p=Math.min(h,d,u),_=Math.max(o,l,c),m=Math.max(h,d,u),g=Ac(f,p,t,e,n),x=Ac(_,m,t,e,n);let y=i.prevZ,M=i.nextZ;for(;y&&y.z>=g&&M&&M.z<=x;){if(y.x>=f&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&Ir(o,h,l,d,c,u,y.x,y.y)&&Oe(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=f&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Ir(o,h,l,d,c,u,M.x,M.y)&&Oe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=g;){if(y.x>=f&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&Ir(o,h,l,d,c,u,y.x,y.y)&&Oe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=x;){if(M.x>=f&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Ir(o,h,l,d,c,u,M.x,M.y)&&Oe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Bm(i,t){let e=i;do{const n=e.prev,s=e.next.next;!ar(n,s)&&Pf(n,e,e.next,s)&&ta(n,s)&&ta(s,n)&&(t.push(n.i,e.i,s.i),ea(e),ea(e.next),e=i=s),e=e.next}while(e!==i);return us(e)}function zm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Zm(a,o)){let l=Lf(a,o);a=us(a,a.next),l=us(l,l.next),jr(a,t,e,n,s,r,0),jr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Gm(i,t,e,n){const s=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Cf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Ym(c))}s.sort(Hm);for(let r=0;r<s.length;r++)e=Vm(s[r],e);return e}function Hm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Vm(i,t){const e=Wm(i,t);if(!e)return t;const n=Lf(e,i);return us(n,n.next),us(e,e.next)}function Wm(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,a;if(ar(i,e))return e;do{if(ar(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Rf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const d=Math.abs(s-e.y)/(n-e.x);ta(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Xm(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Xm(i,t){return Oe(i.prev,i,t.prev)<0&&Oe(t.next,i,i.next)<0}function $m(i,t,e,n){let s=i;do s.z===0&&(s.z=Ac(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,qm(s)}function qm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Ac(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ym(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Rf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ir(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Rf(i,t,e,n,s,r,a,o)}function Zm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Km(i,t)&&(ta(i,t)&&ta(t,i)&&Jm(i,t)&&(Oe(i.prev,i,t.prev)||Oe(i,t.prev,t))||ar(i,t)&&Oe(i.prev,i,i.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ar(i,t){return i.x===t.x&&i.y===t.y}function Pf(i,t,e,n){const s=Ba(Oe(i,t,e)),r=Ba(Oe(i,t,n)),a=Ba(Oe(e,n,i)),o=Ba(Oe(e,n,t));return!!(s!==r&&a!==o||s===0&&Oa(i,e,t)||r===0&&Oa(i,n,t)||a===0&&Oa(e,i,n)||o===0&&Oa(e,t,n))}function Oa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ba(i){return i>0?1:i<0?-1:0}function Km(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Pf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ta(i,t){return Oe(i.prev,i,i.next)<0?Oe(i,t,i.next)>=0&&Oe(i,i.prev,t)>=0:Oe(i,t,i.prev)<0||Oe(i,i.next,t)<0}function Jm(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Lf(i,t){const e=Tc(i.i,i.x,i.y),n=Tc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function bd(i,t,e,n){const s=Tc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ea(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Tc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Qm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class jm{static triangulate(t,e,n=2){return Fm(t,e,n)}}class Or{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Or.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];wd(t),Ed(n,t);let a=t.length;e.forEach(wd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Ed(n,e[l]);const o=jm.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function wd(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ed(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class or extends ra{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new or(t.radius,t.detail)}}class Vn extends ra{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Vn(t.radius,t.detail)}}class rn extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],p=[],_=[],m=[];for(let g=0;g<h;g++){const x=g*u-a;for(let y=0;y<c;y++){const M=y*d-r;p.push(M,-x,0),_.push(0,0,1),m.push(y/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){const y=x+c*g,M=x+c*(g+1),b=x+1+c*(g+1),w=x+1+c*g;f.push(y,M,w),f.push(M,b,w)}this.setIndex(f),this.setAttribute("position",new ie(p,3)),this.setAttribute("normal",new ie(_,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rn(t.width,t.height,t.widthSegments,t.heightSegments)}}class aa extends Ae{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let d=t;const u=(e-t)/s,f=new O,p=new Et;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){const g=r+m/n*a;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}d+=u}for(let _=0;_<s;_++){const m=_*(n+1);for(let g=0;g<n;g++){const x=g+m,y=x,M=x+n+1,b=x+n+2,w=x+1;o.push(y,M,w),o.push(M,b,w)}}this.setIndex(o),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(c,3)),this.setAttribute("uv",new ie(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new aa(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class th extends Ae{constructor(t=new Tf([new Et(0,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],a=[];let o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ie(s,3)),this.setAttribute("normal",new ie(r,3)),this.setAttribute("uv",new ie(a,2));function c(h){const d=s.length/3,u=h.extractPoints(e);let f=u.shape;const p=u.holes;Or.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){const x=p[m];Or.isClockWise(x)===!0&&(p[m]=x.reverse())}const _=Or.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){const x=p[m];f=f.concat(x)}for(let m=0,g=f.length;m<g;m++){const x=f[m];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let m=0,g=_.length;m<g;m++){const x=_[m],y=x[0]+d,M=x[1]+d,b=x[2]+d;n.push(y,M,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return tg(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}return new th(n,t.curveSegments)}}function tg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class hn extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new O,u=new O,f=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){const x=[],y=g/n,M=a+y*o,b=t*Math.cos(M),w=Math.sqrt(t*t-b*b);let v=0;g===0&&a===0?v=.5/e:g===n&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){const C=S/e,T=s+C*r;d.x=-w*Math.cos(T),d.y=b,d.z=w*Math.sin(T),p.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(C+v,1-y),x.push(c++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<e;x++){const y=h[g][x+1],M=h[g][x],b=h[g+1][x],w=h[g+1][x+1];(g!==0||a>0)&&f.push(y,M,w),(g!==n-1||l<Math.PI)&&f.push(M,b,w)}this.setIndex(f),this.setAttribute("position",new ie(p,3)),this.setAttribute("normal",new ie(_,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class lr extends Ae{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],h=[],d=[],u=new O,f=new O,p=new O;for(let _=0;_<=n;_++){const m=a+_/n*o;for(let g=0;g<=s;g++){const x=g/s*r;f.x=(t+e*Math.cos(m))*Math.cos(x),f.y=(t+e*Math.cos(m))*Math.sin(x),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(g/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){const g=(s+1)*_+m-1,x=(s+1)*(_-1)+m-1,y=(s+1)*(_-1)+m,M=(s+1)*_+m;l.push(g,x,M),l.push(x,y,M)}this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function cr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(Ad(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ad(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function fn(i){const t={};for(let e=0;e<i.length;e++){const n=cr(i[e]);for(const s in n)t[s]=n[s]}return t}function Ad(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function eg(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function If(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}const ng={clone:cr,merge:fn};var ig=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fs extends qi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ig,this.fragmentShader=sg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cr(t.uniforms),this.uniformsGroups=eg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Xt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Et().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ke().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new me().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class rg extends fs{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ht extends qi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uo,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class vn extends qi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Xt(16777215),this.specular=new Xt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uo,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=Bc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ag extends qi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=z0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class og extends qi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const _l={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Td(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Td(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Td(i){try{const t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class lg{constructor(t,e,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){const f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const cg=new lg;class eh{constructor(t){this.manager=t!==void 0?t:cg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}eh.DEFAULT_MATERIAL_NAME="__DEFAULT";const zs=new WeakMap;class hg extends eh{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=_l.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=zs.get(a);d===void 0&&(d=[],zs.set(a,d)),d.push({onLoad:e,onError:s})}return a}const o=Jr("img");function l(){h(),e&&e(this);const d=zs.get(this)||[];for(let u=0;u<d.length;u++){const f=d[u];f.onLoad&&f.onLoad(this)}zs.delete(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),_l.remove(`image:${t}`);const u=zs.get(this)||[];for(let f=0;f<u.length;f++){const p=u[f];p.onError&&p.onError(d)}zs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),_l.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}}class dg extends eh{constructor(t){super(t)}load(t,e,n,s){const r=new sn,a=new hg(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Df extends Ne{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class ug extends Df{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Ml=new me,Cd=new O,Rd=new O;class fg{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qr,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Cd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cd),Rd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ml.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ml,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Kr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ml)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const za=new O,Ga=new gs,ti=new O;class Nf extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(za,Ga,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Ga,ti.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(za,Ga,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Ga,ti.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ii=new O,Pd=new Et,Ld=new Et;class Hn extends Nf{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=bc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(qo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return bc*2*Math.atan(Math.tan(qo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z)}getViewSize(t,e){return this.getViewBounds(t,Pd,Ld),e.subVectors(Ld,Pd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(qo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Uf extends Nf{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class pg extends fg{constructor(){super(new Uf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Id extends Df{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new pg}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Gs=-90,Hs=1;class Cc extends Ne{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Hn(Gs,Hs,t,e);s.layers=this.layers,this.add(s);const r=new Hn(Gs,Hs,t,e);r.layers=this.layers,this.add(r);const a=new Hn(Gs,Hs,t,e);a.layers=this.layers,this.add(a);const o=new Hn(Gs,Hs,t,e);o.layers=this.layers,this.add(o);const l=new Hn(Gs,Hs,t,e);l.layers=this.layers,this.add(l);const c=new Hn(Gs,Hs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class mg extends Hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function Dd(i,t,e,n){const s=gg(n);switch(e){case ef:return i*t;case Vc:return i*t/s.components*s.byteLength;case Wc:return i*t/s.components*s.byteLength;case ds:return i*t*2/s.components*s.byteLength;case Xc:return i*t*2/s.components*s.byteLength;case nf:return i*t*3/s.components*s.byteLength;case Yn:return i*t*4/s.components*s.byteLength;case $c:return i*t*4/s.components*s.byteLength;case ja:case to:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case eo:case no:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yl:case Kl:return Math.max(i,16)*Math.max(t,8)/4;case ql:case Zl:return Math.max(i,8)*Math.max(t,8)/2;case Jl:case Ql:case tc:case ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case jl:case co:case nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ac:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case oc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case lc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case cc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case hc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case dc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case uc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case fc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case pc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case mc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case xc:case vc:case _c:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Mc:case yc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ho:case Sc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gg(i){switch(i){case Rn:case Ju:return{byteLength:1,components:1};case Zr:case Qu:case hi:return{byteLength:2,components:1};case Gc:case Hc:return{byteLength:2,components:4};case ci:case zc:case qn:return{byteLength:4,components:1};case ju:case tf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Oc}}));typeof window!="undefined"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Oc);function Ff(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function xg(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){const p=d[u],_=d[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){const _=d[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var vg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_g=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Mg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Eg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ag=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Tg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Lg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ig=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Gg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Hg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Vg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$g=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Kg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Qg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,tx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ex=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ix=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,rx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ax=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ox=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,cx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,hx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ux=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,px=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,mx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,gx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,xx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,vx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_x=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Mx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ex=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ax=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Tx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Px=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ix=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Nx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ux=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Fx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Gx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$x=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,qx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,tv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ev=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,nv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,iv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sv=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,rv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,av=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ov=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,dv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,uv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,gv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const xv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,wv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ev=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Av=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Pv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Lv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Iv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Nv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Uv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Fv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Ov=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Bv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Hv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,$v=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,qv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Yv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Zv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Kv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,oe={alphahash_fragment:vg,alphahash_pars_fragment:_g,alphamap_fragment:Mg,alphamap_pars_fragment:yg,alphatest_fragment:Sg,alphatest_pars_fragment:bg,aomap_fragment:wg,aomap_pars_fragment:Eg,batching_pars_vertex:Ag,batching_vertex:Tg,begin_vertex:Cg,beginnormal_vertex:Rg,bsdfs:Pg,iridescence_fragment:Lg,bumpmap_pars_fragment:Ig,clipping_planes_fragment:Dg,clipping_planes_pars_fragment:Ng,clipping_planes_pars_vertex:Ug,clipping_planes_vertex:Fg,color_fragment:kg,color_pars_fragment:Og,color_pars_vertex:Bg,color_vertex:zg,common:Gg,defaultnormal_vertex:Hg,displacementmap_pars_vertex:Vg,displacementmap_vertex:Wg,emissivemap_fragment:Xg,emissivemap_pars_fragment:$g,colorspace_fragment:qg,colorspace_pars_fragment:Yg,envmap_fragment:Zg,envmap_common_pars_fragment:Kg,envmap_pars_fragment:Jg,envmap_pars_vertex:Qg,envmap_physical_pars_fragment:cx,envmap_vertex:jg,fog_vertex:tx,fog_pars_vertex:ex,fog_fragment:nx,fog_pars_fragment:ix,gradientmap_pars_fragment:sx,lightmap_pars_fragment:rx,lights_lambert_fragment:ax,lights_lambert_pars_fragment:ox,lights_pars_begin:lx,lights_toon_fragment:hx,lights_toon_pars_fragment:dx,lights_phong_fragment:ux,lights_phong_pars_fragment:fx,lights_physical_fragment:px,lights_physical_pars_fragment:mx,lights_fragment_begin:gx,lights_fragment_maps:xx,lights_fragment_end:vx,lightprobes_pars_fragment:_x,logdepthbuf_fragment:Mx,logdepthbuf_pars_fragment:yx,logdepthbuf_pars_vertex:Sx,logdepthbuf_vertex:bx,map_fragment:wx,map_pars_fragment:Ex,map_particle_fragment:Ax,map_particle_pars_fragment:Tx,metalnessmap_fragment:Cx,metalnessmap_pars_fragment:Rx,morphinstance_vertex:Px,morphcolor_vertex:Lx,morphnormal_vertex:Ix,morphtarget_pars_vertex:Dx,morphtarget_vertex:Nx,normal_fragment_begin:Ux,normal_fragment_maps:Fx,normal_pars_fragment:kx,normal_pars_vertex:Ox,normal_vertex:Bx,normalmap_pars_fragment:zx,clearcoat_normal_fragment_begin:Gx,clearcoat_normal_fragment_maps:Hx,clearcoat_pars_fragment:Vx,iridescence_pars_fragment:Wx,opaque_fragment:Xx,packing:$x,premultiplied_alpha_fragment:qx,project_vertex:Yx,dithering_fragment:Zx,dithering_pars_fragment:Kx,roughnessmap_fragment:Jx,roughnessmap_pars_fragment:Qx,shadowmap_pars_fragment:jx,shadowmap_pars_vertex:tv,shadowmap_vertex:ev,shadowmask_pars_fragment:nv,skinbase_vertex:iv,skinning_pars_vertex:sv,skinning_vertex:rv,skinnormal_vertex:av,specularmap_fragment:ov,specularmap_pars_fragment:lv,tonemapping_fragment:cv,tonemapping_pars_fragment:hv,transmission_fragment:dv,transmission_pars_fragment:uv,uv_pars_fragment:fv,uv_pars_vertex:pv,uv_vertex:mv,worldpos_vertex:gv,background_vert:xv,background_frag:vv,backgroundCube_vert:_v,backgroundCube_frag:Mv,cube_vert:yv,cube_frag:Sv,depth_vert:bv,depth_frag:wv,distance_vert:Ev,distance_frag:Av,equirect_vert:Tv,equirect_frag:Cv,linedashed_vert:Rv,linedashed_frag:Pv,meshbasic_vert:Lv,meshbasic_frag:Iv,meshlambert_vert:Dv,meshlambert_frag:Nv,meshmatcap_vert:Uv,meshmatcap_frag:Fv,meshnormal_vert:kv,meshnormal_frag:Ov,meshphong_vert:Bv,meshphong_frag:zv,meshphysical_vert:Gv,meshphysical_frag:Hv,meshtoon_vert:Vv,meshtoon_frag:Wv,points_vert:Xv,points_frag:$v,shadow_vert:qv,shadow_frag:Yv,sprite_vert:Zv,sprite_frag:Kv},Rt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},ii={basic:{uniforms:fn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:fn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:fn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:fn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:fn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:fn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:fn([Rt.points,Rt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:fn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:fn([Rt.common,Rt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:fn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:fn([Rt.sprite,Rt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:fn([Rt.common,Rt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:fn([Rt.lights,Rt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};ii.physical={uniforms:fn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};const Ha={r:0,b:0,g:0},Jv=new me,kf=new Jt;kf.set(-1,0,0,0,1,0,0,0,1);function Qv(i,t,e,n,s,r){const a=new Xt(0);let o=s===!0?0:1,l,c,h=null,d=0,u=null;function f(x){let y=x.isScene===!0?x.background:null;if(y&&y.isTexture){const M=x.backgroundBlurriness>0;y=t.get(y,M)}return y}function p(x){let y=!1;const M=f(x);M===null?m(a,o):M&&M.isColor&&(m(M,1),y=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(x,y){const M=f(y);M&&M.isCubeTexture?(c===void 0&&(c=new F(new Ce(1,1,1),new fs({name:"BackgroundCubeMaterial",uniforms:cr(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,w,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Jv.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(kf),c.material.toneMapped=pe.getTransfer(M.colorSpace)!==be,(h!==M||d!==M.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,u=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new F(new rn(2,2),new fs({name:"BackgroundMaterial",uniforms:cr(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=pe.getTransfer(M.colorSpace)!==be,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,d=M.version,u=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,y){x.getRGB(Ha,If(i)),e.buffers.color.setClear(Ha.r,Ha.g,Ha.b,y,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),o=y,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:p,addToRenderList:_,dispose:g}}function jv(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(R,N,z,I,G){let W=!1;const B=d(R,I,z,N);r!==B&&(r=B,c(r.object)),W=f(R,I,z,G),W&&p(R,I,z,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,M(R,N,z,I),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function d(R,N,z,I){const G=I.wireframe===!0;let W=n[N.id];W===void 0&&(W={},n[N.id]=W);const B=R.isInstancedMesh===!0?R.id:0;let st=W[B];st===void 0&&(st={},W[B]=st);let $=st[z.id];$===void 0&&($={},st[z.id]=$);let tt=$[G];return tt===void 0&&(tt=u(l()),$[G]=tt),tt}function u(R){const N=[],z=[],I=[];for(let G=0;G<e;G++)N[G]=0,z[G]=0,I[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:z,attributeDivisors:I,object:R,attributes:{},index:null}}function f(R,N,z,I){const G=r.attributes,W=N.attributes;let B=0;const st=z.getAttributes();for(const $ in st)if(st[$].location>=0){const rt=G[$];let Lt=W[$];if(Lt===void 0&&($==="instanceMatrix"&&R.instanceMatrix&&(Lt=R.instanceMatrix),$==="instanceColor"&&R.instanceColor&&(Lt=R.instanceColor)),rt===void 0||rt.attribute!==Lt||Lt&&rt.data!==Lt.data)return!0;B++}return r.attributesNum!==B||r.index!==I}function p(R,N,z,I){const G={},W=N.attributes;let B=0;const st=z.getAttributes();for(const $ in st)if(st[$].location>=0){let rt=W[$];rt===void 0&&($==="instanceMatrix"&&R.instanceMatrix&&(rt=R.instanceMatrix),$==="instanceColor"&&R.instanceColor&&(rt=R.instanceColor));const Lt={};Lt.attribute=rt,rt&&rt.data&&(Lt.data=rt.data),G[$]=Lt,B++}r.attributes=G,r.attributesNum=B,r.index=I}function _(){const R=r.newAttributes;for(let N=0,z=R.length;N<z;N++)R[N]=0}function m(R){g(R,0)}function g(R,N){const z=r.newAttributes,I=r.enabledAttributes,G=r.attributeDivisors;z[R]=1,I[R]===0&&(i.enableVertexAttribArray(R),I[R]=1),G[R]!==N&&(i.vertexAttribDivisor(R,N),G[R]=N)}function x(){const R=r.newAttributes,N=r.enabledAttributes;for(let z=0,I=N.length;z<I;z++)N[z]!==R[z]&&(i.disableVertexAttribArray(z),N[z]=0)}function y(R,N,z,I,G,W,B){B===!0?i.vertexAttribIPointer(R,N,z,G,W):i.vertexAttribPointer(R,N,z,I,G,W)}function M(R,N,z,I){_();const G=I.attributes,W=z.getAttributes(),B=N.defaultAttributeValues;for(const st in W){const $=W[st];if($.location>=0){let tt=G[st];if(tt===void 0&&(st==="instanceMatrix"&&R.instanceMatrix&&(tt=R.instanceMatrix),st==="instanceColor"&&R.instanceColor&&(tt=R.instanceColor)),tt!==void 0){const rt=tt.normalized,Lt=tt.itemSize,Yt=t.get(tt);if(Yt===void 0)continue;const J=Yt.buffer,xt=Yt.type,At=Yt.bytesPerElement,Gt=xt===i.INT||xt===i.UNSIGNED_INT||tt.gpuType===zc;if(tt.isInterleavedBufferAttribute){const gt=tt.data,Ot=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,xe=tt.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let Nt=0;Nt<$.locationSize;Nt++)g($.location+Nt,gt.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Nt=0;Nt<$.locationSize;Nt++)m($.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Nt=0;Nt<$.locationSize;Nt++)y($.location+Nt,Lt/$.locationSize,xt,rt,Ot*At,(xe+Lt/$.locationSize*Nt)*At,Gt)}else{if(tt.isInstancedBufferAttribute){for(let gt=0;gt<$.locationSize;gt++)g($.location+gt,tt.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let gt=0;gt<$.locationSize;gt++)m($.location+gt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let gt=0;gt<$.locationSize;gt++)y($.location+gt,Lt/$.locationSize,xt,rt,Lt*At,Lt/$.locationSize*gt*At,Gt)}}else if(B!==void 0){const rt=B[st];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv($.location,rt);break;case 3:i.vertexAttrib3fv($.location,rt);break;case 4:i.vertexAttrib4fv($.location,rt);break;default:i.vertexAttrib1fv($.location,rt)}}}}x()}function b(){C();for(const R in n){const N=n[R];for(const z in N){const I=N[z];for(const G in I){const W=I[G];for(const B in W)h(W[B].object),delete W[B];delete I[G]}}delete n[R]}}function w(R){if(n[R.id]===void 0)return;const N=n[R.id];for(const z in N){const I=N[z];for(const G in I){const W=I[G];for(const B in W)h(W[B].object),delete W[B];delete I[G]}}delete n[R.id]}function v(R){for(const N in n){const z=n[N];for(const I in z){const G=z[I];if(G[R.id]===void 0)continue;const W=G[R.id];for(const B in W)h(W[B].object),delete W[B];delete G[R.id]}}}function S(R){for(const N in n){const z=n[N],I=R.isInstancedMesh===!0?R.id:0,G=z[I];if(G!==void 0){for(const W in G){const B=G[W];for(const st in B)h(B[st].object),delete B[st];delete G[W]}delete z[I],Object.keys(z).length===0&&delete n[N]}}}function C(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function t_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function e_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Yn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const S=v===hi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Rn&&v!==qn&&!S&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:M,maxSamples:b,samples:w}}function n_(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Ni,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const p=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{const x=r?0:n,y=x*4;let M=g.clippingState||null;l.value=M,M=h(p,u,y,f);for(let b=0;b!==y;++b)M[b]=e[b];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=l.value,p!==!0||m===null){const g=f+_*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,M=f;y!==_;++y,M+=4)a.copy(d[y]).applyMatrix4(x,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}class nh extends oi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new vf(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ce(5,5,5),r=new fs({name:"CubemapFromEquirect",uniforms:cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:Zs});r.uniforms.tEquirect.value=e;const a=new F(s,r),o=e.minFilter;return e.minFilter===$n&&(e.minFilter=nn),new Cc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const Nd=256,i_=3,s_=20,Of=256,Bf=16,r_=3,a_=new O,o_=new Xt;class xo{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Cc(1,10,null),this._boxMesh=new F(new Ce(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=a_}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(o_));const m=new Cc(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Nd,j0(t))}_fromTexture(t,e){t.mapping===nr||t.mapping===qr?this._setSize(t.image.length===0?Nd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=Ud(t,!1,!1),n=Math.log2(t)-i_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ud(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===nr||t.mapping===qr?(this._cubemapMaterial===null&&(this._cubemapMaterial=kd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=l_(),this._integrationMaterial=c_());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Bf);for(let a=0;a<=n;a++){const o=xo.lodToRoughness(a,n);if(a>n-r_)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(Of*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=h_());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}}function Ud(i,t,e){return new nh(i,{minFilter:$n,generateMipmaps:t,type:hi,colorSpace:fo,depthBuffer:e})}function oa(i,t,e){return new fs({name:i,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:yn,blending:Zs,depthTest:!1,depthWrite:!1})}function l_(){return oa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Of}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function c_(){return oa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function h_(){return oa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${s_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Fd(){return oa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function kd(){return oa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function d_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){const f=u.mapping;if(f===Vo||f===Wo)if(t.has(u)){const p=t.get(u).texture;return o(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const _=new nh(p.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,p=f===Vo||f===Wo,_=f===nr||f===qr;if(p||_){let m=e.get(u);const g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new xo(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{const x=u.image;return p&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new xo(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===Vo?u.mapping=nr:f===Wo&&(u.mapping=qr),u}function l(u){let f=0;const p=6;for(let _=0;_<p;_++)u[_]!==void 0&&f++;return f===p}function c(u){const f=u.target;f.removeEventListener("dispose",c);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function u_(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&io("WebGLRenderer: "+n+" extension not supported."),s}}}function f_(i,t,e,n){const s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(const m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);const _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){const _=p.attributes;for(const m in _)t.update(_[m],i.ARRAY_BUFFER)}function d(p){const _=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const x=_!==null?_.array.length:m.array.length/3-1,y=m.count>=65535?mf:pf,M=new y(Math.ceil(x/3)*6,1),b=M.array;if(_!==null){const v=_.array;g=_.version;for(let S=0,C=0;S<x;S+=3){const T=v[S+0],R=v[S+1],N=v[S+2];b[C++]=T,b[C++]=R,b[C++]=R,b[C++]=N,b[C++]=N,b[C++]=T}}else{g=m.version;for(let v=0,S=0;v<x;v+=3){const C=v+0,T=v+1,R=v+2;b[S++]=C,b[S++]=T,b[S++]=T,b[S++]=R,b[S++]=R,b[S++]=C}}M.version=g;const w=r.get(p);w&&t.remove(w),r.set(p,M)}function u(p){const _=r.get(p);if(_){const m=p.index;m!==null&&_.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(const p in s){const _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function p_(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let _=0;for(let m=0;m<f;m++)_+=u[m];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function m_(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ve("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function g_(i,t,e){const n=new WeakMap,s=new ke;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let C=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();const f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let y=0;f===!0&&(y=1),p===!0&&(y=2),_===!0&&(y=3);let M=o.attributes.position.count*y,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const w=new Float32Array(M*b*4*d),v=new df(w,M,b,d);v.type=qn,v.needsUpdate=!0;const S=y*4;for(let T=0;T<d;T++){const R=m[T],N=g[T],z=x[T],I=M*b*4*T;for(let G=0;G<R.count;G++){const W=G*S;f===!0&&(s.fromBufferAttribute(R,G),w[I+W+0]=s.x,w[I+W+1]=s.y,w[I+W+2]=s.z,w[I+W+3]=0),p===!0&&(s.fromBufferAttribute(N,G),w[I+W+4]=s.x,w[I+W+5]=s.y,w[I+W+6]=s.z,w[I+W+7]=0),_===!0&&(s.fromBufferAttribute(z,G),w[I+W+8]=s.x,w[I+W+9]=s.y,w[I+W+10]=s.z,w[I+W+11]=z.itemSize===4?s.w:1)}}u={count:d,texture:v,size:new Et(M,b)},n.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function x_(i,t,e,n,s){let r=new WeakMap;function a(c){const h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const v_={[Vu]:"LINEAR_TONE_MAPPING",[Wu]:"REINHARD_TONE_MAPPING",[Xu]:"CINEON_TONE_MAPPING",[$u]:"ACES_FILMIC_TONE_MAPPING",[Yu]:"AGX_TONE_MAPPING",[Zu]:"NEUTRAL_TONE_MAPPING",[qu]:"CUSTOM_TONE_MAPPING"};function __(i,t,e,n,s,r){const a=new oi(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Ae;h.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ie([0,2,0,0,2,0],2));const d=new rg({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new F(h,d),f=new Uf(-1,1,1,-1,0,1);let p=null,_=null,m=!1,g,x=null,y=[],M=!1;this.setSize=function(b,w){a.setSize(b,w),o!==null&&o.setSize(b,w),l!==null&&l.setSize(b,w);for(let v=0;v<y.length;v++){const S=y[v];S.setSize&&S.setSize(b,w)}},this.setEffects=function(b){y=b,M=y.length>0&&y[0].isRenderPass===!0;const w=a.width,v=a.height;y.length>0&&o===null&&(o=new oi(w,v,{type:hi,depthBuffer:!1,stencilBuffer:!1}),l=new oi(w,v,{type:hi,depthBuffer:!1,stencilBuffer:!1}));const S=s===!0&&y.some(C=>C.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new sr(w,v),r===!0&&(c.format=Oi,c.type=ir)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let C=0;C<y.length;C++){const T=y[C];T.setSize&&T.setSize(w,v),S&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(b,w){if(m||b.toneMapping===yi&&y.length===0)return!1;if(x=w,w!==null){const v=w.width,S=w.height;(a.width!==v||a.height!==S)&&this.setSize(v,S)}return M===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=yi,!0},this.hasRenderPass=function(){return M},this.end=function(b,w){b.toneMapping=g,m=!0;let v=a,S=o;for(let C=0;C<y.length;C++){const T=y[C];T.enabled!==!1&&(T.render(b,S,v,w),T.needsSwap!==!1&&(v=S,S=S===o?l:o))}if(p!==b.outputColorSpace||_!==b.toneMapping){p=b.outputColorSpace,_=b.toneMapping,d.defines={},pe.getTransfer(p)===be&&(d.defines.SRGB_TRANSFER="");const C=v_[_];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,b.setRenderTarget(x),b.render(u,f),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}const zf=new sn,Gf=new sr(1,1),Hf=new Mf(1),Vf=new df,Wf=new rm,Xf=new vf,Od=[],Bd=[],zd=new Float32Array(16),Gd=new Float32Array(9),Hd=new Float32Array(4);function fr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Od[s];if(r===void 0&&(r=new Float32Array(s),Od[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function To(i,t){let e=Bd[t];e===void 0&&(e=new Int32Array(t),Bd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function M_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function y_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function S_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function b_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function w_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;Hd.set(n),i.uniformMatrix2fv(this.addr,!1,Hd),We(e,n)}}function E_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;Gd.set(n),i.uniformMatrix3fv(this.addr,!1,Gd),We(e,n)}}function A_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;zd.set(n),i.uniformMatrix4fv(this.addr,!1,zd),We(e,n)}}function T_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function C_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function R_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function P_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function L_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function I_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function D_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function N_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function Co(i){return i.version===0&&(i.compareFunction=af,i.needsUpdate=!0),i}function U_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Co(Gf):r=zf,e.setTexture2D(t||r,s)}function F_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Wf,s)}function k_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Co(Hf):r=Xf,e.setTextureCube(t||r,s)}function O_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Vf,s)}function B_(i){switch(i){case 5126:return M_;case 35664:return y_;case 35665:return S_;case 35666:return b_;case 35674:return w_;case 35675:return E_;case 35676:return A_;case 5124:case 35670:return T_;case 35667:case 35671:return C_;case 35668:case 35672:return R_;case 35669:case 35673:return P_;case 5125:return L_;case 36294:return I_;case 36295:return D_;case 36296:return N_;case 35678:case 36198:case 36298:case 36306:case 35682:return U_;case 35679:case 36299:case 36307:return F_;case 35680:case 36300:case 36308:case 36293:return k_;case 36289:case 36303:case 36311:case 36292:return O_}}function z_(i,t){i.uniform1fv(this.addr,t)}function G_(i,t){const e=fr(t,this.size,2);i.uniform2fv(this.addr,e)}function H_(i,t){const e=fr(t,this.size,3);i.uniform3fv(this.addr,e)}function V_(i,t){const e=fr(t,this.size,4);i.uniform4fv(this.addr,e)}function W_(i,t){const e=fr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function X_(i,t){const e=fr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function $_(i,t){const e=fr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function q_(i,t){i.uniform1iv(this.addr,t)}function Y_(i,t){i.uniform2iv(this.addr,t)}function Z_(i,t){i.uniform3iv(this.addr,t)}function K_(i,t){i.uniform4iv(this.addr,t)}function J_(i,t){i.uniform1uiv(this.addr,t)}function Q_(i,t){i.uniform2uiv(this.addr,t)}function j_(i,t){i.uniform3uiv(this.addr,t)}function t1(i,t){i.uniform4uiv(this.addr,t)}function e1(i,t,e){const n=this.cache,s=t.length,r=To(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Co(Gf):a=zf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function n1(i,t,e){const n=this.cache,s=t.length,r=To(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Wf,r[a])}function i1(i,t,e){const n=this.cache,s=t.length,r=To(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Co(Hf):a=Xf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function s1(i,t,e){const n=this.cache,s=t.length,r=To(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Vf,r[a])}function r1(i){switch(i){case 5126:return z_;case 35664:return G_;case 35665:return H_;case 35666:return V_;case 35674:return W_;case 35675:return X_;case 35676:return $_;case 5124:case 35670:return q_;case 35667:case 35671:return Y_;case 35668:case 35672:return Z_;case 35669:case 35673:return K_;case 5125:return J_;case 36294:return Q_;case 36295:return j_;case 36296:return t1;case 35678:case 36198:case 36298:case 36306:case 35682:return e1;case 35679:case 36299:case 36307:return n1;case 35680:case 36300:case 36308:case 36293:return i1;case 36289:case 36303:case 36311:case 36292:return s1}}class a1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=B_(e.type)}}class o1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=r1(e.type)}}class l1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const yl=/(\w+)(\])?(\[|\.)?/g;function Vd(i,t){i.seq.push(t),i.map[t.id]=t}function c1(i,t,e){const n=i.name,s=n.length;for(yl.lastIndex=0;;){const r=yl.exec(n),a=yl.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Vd(e,c===void 0?new a1(o,i,t):new o1(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new l1(o),Vd(e,d)),e=d}}}class so{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);c1(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Wd(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const h1=37297;let d1=0;function u1(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Xd=new Jt;function f1(i){pe._getMatrix(Xd,pe.workingColorSpace,i);const t=`mat3( ${Xd.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case po:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function $d(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+u1(i.getShaderSource(t),o)}else return r}function p1(i,t){const e=f1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const m1={[Vu]:"Linear",[Wu]:"Reinhard",[Xu]:"Cineon",[$u]:"ACESFilmic",[Yu]:"AgX",[Zu]:"Neutral",[qu]:"Custom"};function g1(i,t){const e=m1[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Va=new O;function x1(){pe.getLuminanceCoefficients(Va);const i=Va.x.toFixed(4),t=Va.y.toFixed(4),e=Va.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dr).join(`
`)}function _1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function M1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Dr(i){return i!==""}function qd(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Yd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const y1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rc(i){return i.replace(y1,S1)}function S1(i,t){const e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Rc(e)}const b1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zd(i){return i.replace(b1,w1)}function w1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const E1={[Qa]:"SHADOWMAP_TYPE_PCF",[Lr]:"SHADOWMAP_TYPE_VSM"};function A1(i){return E1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const T1={[qr]:"ENVMAP_MODE_REFRACTION"};function C1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":T1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const R1={[Bc]:"ENVMAP_BLENDING_MULTIPLY",[k0]:"ENVMAP_BLENDING_MIX",[O0]:"ENVMAP_BLENDING_ADD"};function P1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":R1[i.combine]||"ENVMAP_BLENDING_NONE"}function L1(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=A1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=C1(e),d=P1(e),u=v1(e),f=_1(r),p=s.createProgram();let _,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Dr).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Dr).join(`
`),m.length>0&&(m+=`
`)):(_=[Kd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dr).join(`
`),m=[Kd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?oe.tonemapping_pars_fragment:"",e.toneMapping!==yi?g1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,p1("linearToOutputTexel",e.outputColorSpace),x1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Dr).join(`
`)),a=Rc(a),a=qd(a,e),a=Yd(a,e),o=Rc(o),o=qd(o,e),o=Yd(o,e),a=Zd(a),o=Zd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=g+_+a,y=g+m+o,M=Wd(s,s.VERTEX_SHADER,x),b=Wd(s,s.FRAGMENT_SHADER,y);s.attachShader(p,M),s.attachShader(p,b),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(T){if(i.debug.checkShaderErrors){const R=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(M)||"",z=s.getShaderInfoLog(b)||"",I=R.trim(),G=N.trim(),W=z.trim();let B=!0,st=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,b);else{const $=$d(s,M,"vertex"),tt=$d(s,b,"fragment");ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+I+`
`+$+`
`+tt)}else I!==""?Kt("WebGLProgram: Program Info Log:",I):(G===""||W==="")&&(st=!1);st&&(T.diagnostics={runnable:B,programLog:I,vertexShader:{log:G,prefix:_},fragmentShader:{log:W,prefix:m}})}s.deleteShader(M),s.deleteShader(b),v=new so(s,p),S=M1(s,p)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,h1)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=d1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=b,this}let I1=0;class D1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new N1(t),e.set(t,n)),n}}class N1{constructor(t){this.id=I1++,this.code=t,this.usedTimes=0}}function U1(i){return i===ds||i===co||i===ho}function F1(i,t,e,n,s,r){const a=new uf,o=new D1,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,S,C,T,R,N){const z=T.fog,I=R.geometry,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?T.environment:null,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,B=t.get(v.envMap||G,W),st=u[v.type];let $=n.precision;v.precision!==null&&($=n.getMaxPrecision(v.precision),$!==v.precision&&Kt("WebGLProgram.getParameters:",v.precision,"not supported, using",$,"instead."));const tt=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,rt=tt!==void 0?tt.length:0;let Lt=0;I.morphAttributes.position!==void 0&&(Lt=1),I.morphAttributes.normal!==void 0&&(Lt=2),I.morphAttributes.color!==void 0&&(Lt=3);let Yt,J,xt,At;if(st){const Ct=ii[st];Yt=Ct.vertexShader,J=Ct.fragmentShader}else{Yt=v.vertexShader,J=v.fragmentShader;const Ct=o.getVertexShaderStage(v),Se=o.getFragmentShaderStage(v);o.update(v,Ct,Se),xt=Ct.id,At=Se.id}const Gt=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),Ot=R.isInstancedMesh===!0,xe=R.isBatchedMesh===!0,Nt=!!v.map,ne=!!v.matcap,ce=!!B,jt=ce&&B.isPMREMTexture===!0,te=!!v.aoMap,Re=!!v.lightMap,Te=!!v.bumpMap&&v.wireframe===!1,Pe=!!v.normalMap,Je=!!v.displacementMap,Ue=!!v.emissiveMap,wt=!!v.metalnessMap,ot=!!v.roughnessMap,ut=v.anisotropy>0,D=v.clearcoat>0,It=v.diffuseRoughness>0,zt=v.dispersion>0,se=v.retroreflectivity>0,dt=v.iridescence>0,Me=v.sheen>0,Tt=v.transmission>0,Ut=ut&&!!v.anisotropyMap,P=D&&!!v.clearcoatMap,E=D&&!!v.clearcoatNormalMap,H=D&&!!v.clearcoatRoughnessMap,ht=It&&!!v.diffuseRoughnessMap,et=dt&&!!v.iridescenceMap,mt=dt&&!!v.iridescenceThicknessMap,St=Me&&!!v.sheenColorMap,Q=Me&&!!v.sheenRoughnessMap,j=!!v.specularMap,_t=!!v.specularColorMap,U=!!v.specularIntensityMap,nt=Tt&&!!v.transmissionMap,K=Tt&&!!v.thicknessMap,Mt=!!v.gradientMap,pt=!!v.alphaMap,vt=v.alphaTest>0,Wt=!!v.alphaHash,ae=!!v.extensions;let ft=yi;v.toneMapped&&(Gt===null||Gt.isXRRenderTarget===!0)&&(ft=i.toneMapping);const qt=jt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,re={shaderID:st,shaderType:v.type,shaderName:v.name,vertexShader:Yt,fragmentShader:J,defines:v.defines,customVertexShaderID:xt,customFragmentShaderID:At,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:$,batching:xe,batchingColor:xe&&R._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&R.instanceColor!==null,instancingMorph:Ot&&R.morphTexture!==null,outputColorSpace:Gt===null?i.outputColorSpace:Gt.isXRRenderTarget===!0?Gt.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Nt,matcap:ne,envMap:ce,envMapMode:ce&&B.mapping,envMapPMREM:jt,envMapMaxLod:jt?qt.length-1:null,envMapSize:jt?qt[0].width:null,aoMap:te,lightMap:Re,bumpMap:Te,normalMap:Pe,displacementMap:Je,emissiveMap:Ue,normalMapObjectSpace:Pe&&v.normalMapType===G0,normalMapTangentSpace:Pe&&v.normalMapType===uo,packedNormalMap:Pe&&v.normalMapType===uo&&U1(v.normalMap.format),metalnessMap:wt,roughnessMap:ot,anisotropy:ut,anisotropyMap:Ut,clearcoat:D,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:H,diffuseRoughness:It,diffuseRoughnessMap:ht,dispersion:zt,retroreflection:se,iridescence:dt,iridescenceMap:et,iridescenceThicknessMap:mt,sheen:Me,sheenColorMap:St,sheenRoughnessMap:Q,specularMap:j,specularColorMap:_t,specularIntensityMap:U,transmission:Tt,transmissionMap:nt,thicknessMap:K,gradientMap:Mt,opaque:v.transparent===!1&&v.blending===Ur&&v.alphaToCoverage===!1,alphaMap:pt,alphaTest:vt,alphaHash:Wt,combine:v.combine,mapUv:Nt&&f(v.map.channel),aoMapUv:te&&f(v.aoMap.channel),lightMapUv:Re&&f(v.lightMap.channel),bumpMapUv:Te&&f(v.bumpMap.channel),normalMapUv:Pe&&f(v.normalMap.channel),displacementMapUv:Je&&f(v.displacementMap.channel),emissiveMapUv:Ue&&f(v.emissiveMap.channel),metalnessMapUv:wt&&f(v.metalnessMap.channel),roughnessMapUv:ot&&f(v.roughnessMap.channel),anisotropyMapUv:Ut&&f(v.anisotropyMap.channel),clearcoatMapUv:P&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:et&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:St&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(v.sheenRoughnessMap.channel),specularMapUv:j&&f(v.specularMap.channel),specularColorMapUv:_t&&f(v.specularColorMap.channel),specularIntensityMapUv:U&&f(v.specularIntensityMap.channel),transmissionMapUv:nt&&f(v.transmissionMap.channel),thicknessMapUv:K&&f(v.thicknessMap.channel),alphaMapUv:pt&&f(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Pe||ut),vertexNormals:!!I.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!I.attributes.uv&&(Nt||pt),fog:!!z,useFog:v.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||I.attributes.normal===void 0&&Pe===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:gt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:Lt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:N.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,decodeVideoTexture:Nt&&v.map.isVideoTexture===!0&&pe.getTransfer(v.map.colorSpace)===be,decodeVideoTextureEmissive:Ue&&v.emissiveMap.isVideoTexture===!0&&pe.getTransfer(v.emissiveMap.colorSpace)===be,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ee,flipSided:v.side===yn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ae&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&v.extensions.multiDraw===!0||xe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return re.vertexUv1s=l.has(1),re.vertexUv2s=l.has(2),re.vertexUv3s=l.has(3),l.clear(),re}function _(v){const S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(const C in v.defines)S.push(C),S.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(m(S,v),g(S,v),S.push(i.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function m(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function g(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function x(v){const S=u[v.type];let C;if(S){const T=ii[S];C=ng.clone(T.uniforms)}else C=v.uniforms;return C}function y(v,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new L1(i,S,v,s),c.push(C),h.set(S,C)),C}function M(v){if(--v.usedTimes===0){const S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function b(v){o.remove(v)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:x,acquireProgram:y,releaseProgram:M,releaseShaderCache:b,programs:c,dispose:w}}function k1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function O1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Jd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Qd(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,_,m,g){let x=i[t];return x===void 0?(x={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:g},i[t]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=p,x.materialVariant=a(u),x.groupOrder=_,x.renderOrder=u.renderOrder,x.z=m,x.group=g),t++,x}function l(u,f,p,_,m,g,x){x.reversedDepth===!0&&(m=-m);const y=o(u,f,p,_,m,g);p.transmission>0?n.push(y):p.transparent===!0?s.push(y):e.push(y)}function c(u,f,p,_,m,g){const x=o(u,f,p,_,m,g);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function h(u,f){e.length>1&&e.sort(u||O1),n.length>1&&n.sort(f||Jd),s.length>1&&s.sort(f||Jd)}function d(){for(let u=t,f=i.length;u<f;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function B1(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Qd,i.set(n,[a])):s>=r.length?(a=new Qd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function z1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Xt};break;case"SpotLight":e={position:new O,direction:new O,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function G1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let H1=0;function V1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function W1(i){const t=new z1,e=G1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);const s=new O,r=new me,a=new me;function o(c){let h=0,d=0,u=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let f=0,p=0,_=0,m=0,g=0,x=0,y=0,M=0,b=0,w=0,v=0,S=0,C=0,T=0;c.sort(V1);for(let N=0,z=c.length;N<z;N++){const I=c[N],G=I.color,W=I.intensity,B=I.distance;let st=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ds?st=I.shadow.map.texture:st=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=G.r*W,d+=G.g*W,u+=G.b*W;else if(I.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(I.sh.coefficients[$],W);T++}else if(I.isSunLight){const $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const tt=I.shadow,rt=e.get(I);rt.shadowIntensity=tt.intensity,rt.shadowBias=tt.bias,rt.shadowNormalBias=tt.normalBias,rt.shadowRadius=tt.radius,rt.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),n.sunShadow[p]=rt,n.sunShadowMap[p]=st;const Lt=tt.getViewportCount();for(let Yt=0;Yt<Lt;Yt++)n.sunShadowMatrix[_+Yt]=tt.getMatrix(Yt),n.sunShadowCascade[_+Yt]=tt._cascadeData[Yt];_+=Lt,p++}n.sun[f]=$,f++}else if(I.isDirectionalLight){const $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const tt=I.shadow,rt=e.get(I);rt.shadowIntensity=tt.intensity,rt.shadowBias=tt.bias,rt.shadowNormalBias=tt.normalBias,rt.shadowRadius=tt.radius,rt.shadowMapSize=tt.mapSize,n.directionalShadow[m]=rt,n.directionalShadowMap[m]=st,n.directionalShadowMatrix[m]=I.shadow.matrix,b++}n.directional[m]=$,m++}else if(I.isSpotLight){const $=t.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(G).multiplyScalar(W),$.distance=B,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,n.spot[x]=$;const tt=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,tt.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[x]=tt.matrix,I.castShadow){const rt=e.get(I);rt.shadowIntensity=tt.intensity,rt.shadowBias=tt.bias,rt.shadowNormalBias=tt.normalBias,rt.shadowRadius=tt.radius,rt.shadowMapSize=tt.mapSize,n.spotShadow[x]=rt,n.spotShadowMap[x]=st,v++}x++}else if(I.isRectAreaLight){const $=t.get(I);$.color.copy(G).multiplyScalar(W),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),n.rectArea[y]=$,y++}else if(I.isPointLight){const $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),$.distance=I.distance,$.decay=I.decay,I.castShadow){const tt=I.shadow,rt=e.get(I);rt.shadowIntensity=tt.intensity,rt.shadowBias=tt.bias,rt.shadowNormalBias=tt.normalBias,rt.shadowRadius=tt.radius,rt.shadowMapSize=tt.mapSize,rt.shadowCameraNear=tt.camera.near,rt.shadowCameraFar=tt.camera.far,n.pointShadow[g]=rt,n.pointShadowMap[g]=st,n.pointShadowMatrix[g]=I.shadow.matrix,w++}n.point[g]=$,g++}else if(I.isHemisphereLight){const $=t.get(I);$.skyColor.copy(I.color).multiplyScalar(W),$.groundColor.copy(I.groundColor).multiplyScalar(W),n.hemi[M]=$,M++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const R=n.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==y||R.hemiLength!==M||R.numSunShadows!==p||R.numDirectionalShadows!==b||R.numPointShadows!==w||R.numSpotShadows!==v||R.numSpotMaps!==S||R.numLightProbes!==T)&&(n.sun.length=f,n.directional.length=m,n.spot.length=x,n.rectArea.length=y,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=T,R.sunLength=f,R.directionalLength=m,R.pointLength=g,R.spotLength=x,R.rectAreaLength=y,R.hemiLength=M,R.numSunShadows=p,R.numDirectionalShadows=b,R.numPointShadows=w,R.numSpotShadows=v,R.numSpotMaps=S,R.numLightProbes=T,n.version=H1++)}function l(c,h){let d=0,u=0,f=0,p=0,_=0,m=0;const g=h.matrixWorldInverse;for(let x=0,y=c.length;x<y;x++){const M=c[x];if(M.isSunLight){const b=n.sun[d];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(g),d++}else if(M.isDirectionalLight){const b=n.directional[u];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),u++}else if(M.isSpotLight){const b=n.spot[p];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),p++}else if(M.isRectAreaLight){const b=n.rectArea[_];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){const b=n.point[f];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){const b=n.hemi[m];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function jd(i){const t=new W1(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function X1(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new jd(i),t.set(s,[o])):r>=a.length?(o=new jd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const $1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Y1=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Z1=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],tu=new me,Cr=new O,Sl=new O;function K1(i,t,e){let n=new Qr;const s=new Et,r=new Et,a=new ke,o=new ag,l=new og,c={},h=e.maxTextureSize,d={[jn]:yn,[yn]:jn,[Ee]:Ee},u=new fs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:$1,fragmentShader:q1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const p=new Ae;p.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new F(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qa;let g=this.type;this.render=function(w,v,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===v0&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qa);const C=i.getRenderTarget(),T=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Zs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const z=g!==this.type;z&&v.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(G=>G.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,G=w.length;I<G;I++){const W=w[I],B=W.shadow;if(B===void 0){Kt("WebGLShadowMap:",W,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const st=B.getFrameExtents();s.multiply(st),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,B.mapSize.y=r.y));const $=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=$,B.map===null||z===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Lr){if(W.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new oi(s.x,s.y,{format:ds,type:hi,minFilter:nn,magFilter:nn,generateMipmaps:!1}),B.map.texture.name=W.name+".shadowMap",B.map.depthTexture=new sr(s.x,s.y,qn),B.map.depthTexture.name=W.name+".shadowMapDepth",B.map.depthTexture.format=Hi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=en,B.map.depthTexture.magFilter=en}else W.isPointLight?(B.map=new nh(s.x),B.map.depthTexture=new Mf(s.x,ci)):(B.map=new oi(s.x,s.y),B.map.depthTexture=new sr(s.x,s.y,ci)),B.map.depthTexture.name=W.name+".shadowMap",B.map.depthTexture.format=Hi,this.type===Qa?(B.map.depthTexture.compareFunction=$?rf:sf,B.map.depthTexture.minFilter=nn,B.map.depthTexture.magFilter=nn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=en,B.map.depthTexture.magFilter=en);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);const tt=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();W.isPointLight!==!0&&B.updateMatrices(W,S);const rt=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let Lt=0;Lt<tt;Lt++){const Yt=B.getCamera(Lt);if(W.isPointLight){const J=B.camera,xt=B.matrix,At=W.distance||J.far;At!==J.far&&(J.far=At,J.updateProjectionMatrix()),Cr.setFromMatrixPosition(W.matrixWorld),J.position.copy(Cr),Sl.copy(J.position),Sl.add(Y1[Lt]),J.up.copy(Z1[Lt]),J.lookAt(Sl),J.updateMatrixWorld(),xt.makeTranslation(-Cr.x,-Cr.y,-Cr.z),tu.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),B._frustum.setFromProjectionMatrix(tu,J.coordinateSystem,J.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,Lt),i.clear();else{Lt===0&&(i.setRenderTarget(B.map),i.clear());const J=B.getViewport(Lt);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),N.viewport(a)}n=B.getFrustum(Lt),M(v,S,Yt,W,rt,this.type)}B.isPointLightShadow!==!0&&this.type===Lr&&x(B,S),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(C,T,R)};function x(w,v){const S=t.update(_);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new oi(s.x,s.y,{format:ds,type:hi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(v,null,S,u,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(v,null,S,f,_,null)}function y(w,v,S,C){let T=null;const R=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)T=R;else if(T=S.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const N=T.uuid,z=v.uuid;let I=c[N];I===void 0&&(I={},c[N]=I);let G=I[z];G===void 0&&(G=T.clone(),I[z]=G,v.addEventListener("dispose",b)),T=G}if(T.visible=v.visible,T.wireframe=v.wireframe,C===Lr?T.side=v.shadowSide!==null?v.shadowSide:v.side:T.side=v.shadowSide!==null?v.shadowSide:d[v.side],T.alphaMap=v.alphaMap,T.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,T.map=v.map,T.clipShadows=v.clipShadows,T.clippingPlanes=v.clippingPlanes,T.clipIntersection=v.clipIntersection,T.displacementMap=v.displacementMap,T.displacementScale=v.displacementScale,T.displacementBias=v.displacementBias,T.wireframeLinewidth=v.wireframeLinewidth,T.linewidth=v.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const N=i.properties.get(T);N.light=S}return T}function M(w,v,S,C,T,R){if(w.visible===!1)return;if(w.layers.test(T)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&R===Lr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);const I=t.update(w),G=w.material;if(Array.isArray(G)){const W=I.groups;for(let B=0,st=W.length;B<st;B++){const $=W[B],tt=G[$.materialIndex];if(tt&&tt.visible){const rt=y(w,tt,C,R);w.onBeforeShadow(i,w,v,S,I,rt,$),i.renderBufferDirect(S,null,I,rt,w,$),w.onAfterShadow(i,w,v,S,I,rt,$)}}}else if(G.visible){const W=y(w,G,C,R);w.onBeforeShadow(i,w,v,S,I,W,null),i.renderBufferDirect(S,null,I,W,w,null),w.onAfterShadow(i,w,v,S,I,W,null)}}const z=w.children;for(let I=0,G=z.length;I<G;I++)M(z[I],v,S,C,T,R)}function b(w){w.target.removeEventListener("dispose",b);for(const S in c){const C=c[S],T=w.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}function J1(i,t){function e(){let U=!1;const nt=new ke;let K=null;const Mt=new ke(0,0,0,0);return{setMask:function(pt){K!==pt&&!U&&(i.colorMask(pt,pt,pt,pt),K=pt)},setLocked:function(pt){U=pt},setClear:function(pt,vt,Wt,ae,ft){ft===!0&&(pt*=ae,vt*=ae,Wt*=ae),nt.set(pt,vt,Wt,ae),Mt.equals(nt)===!1&&(i.clearColor(pt,vt,Wt,ae),Mt.copy(nt))},reset:function(){U=!1,K=null,Mt.set(-1,0,0,0)}}}function n(){let U=!1,nt=!1,K=null,Mt=null,pt=null;return{setReversed:function(vt){if(nt!==vt){const Wt=t.get("EXT_clip_control");vt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),nt=vt;const ae=pt;pt=null,this.setClear(ae)}},getReversed:function(){return nt},setTest:function(vt){vt?gt(i.DEPTH_TEST):Ot(i.DEPTH_TEST)},setMask:function(vt){K!==vt&&!U&&(i.depthMask(vt),K=vt)},setFunc:function(vt){if(nt&&(vt=J0[vt]),Mt!==vt){switch(vt){case Bl:i.depthFunc(i.NEVER);break;case zl:i.depthFunc(i.ALWAYS);break;case Gl:i.depthFunc(i.LESS);break;case $r:i.depthFunc(i.LEQUAL);break;case Hl:i.depthFunc(i.EQUAL);break;case Vl:i.depthFunc(i.GEQUAL);break;case Wl:i.depthFunc(i.GREATER);break;case Xl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=vt}},setLocked:function(vt){U=vt},setClear:function(vt){pt!==vt&&(pt=vt,nt&&(vt=1-vt),i.clearDepth(vt))},reset:function(){U=!1,K=null,Mt=null,pt=null,nt=!1}}}function s(){let U=!1,nt=null,K=null,Mt=null,pt=null,vt=null,Wt=null,ae=null,ft=null;return{setTest:function(qt){U||(qt?gt(i.STENCIL_TEST):Ot(i.STENCIL_TEST))},setMask:function(qt){nt!==qt&&!U&&(i.stencilMask(qt),nt=qt)},setFunc:function(qt,re,Ct){(K!==qt||Mt!==re||pt!==Ct)&&(i.stencilFunc(qt,re,Ct),K=qt,Mt=re,pt=Ct)},setOp:function(qt,re,Ct){(vt!==qt||Wt!==re||ae!==Ct)&&(i.stencilOp(qt,re,Ct),vt=qt,Wt=re,ae=Ct)},setLocked:function(qt){U=qt},setClear:function(qt){ft!==qt&&(i.clearStencil(qt),ft=qt)},reset:function(){U=!1,nt=null,K=null,Mt=null,pt=null,vt=null,Wt=null,ae=null,ft=null}}}const r=new e,a=new n,o=new s;let l={};const c=new WeakMap;let h={},d={},u={},f=new WeakMap,p=[],_=null,m=!1,g=null,x=null,y=null,M=null,b=null,w=null,v=null,S=new Xt(0,0,0),C=0,T=!1,R=null,N=null,z=null,I=null,G=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,st=0;const $=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec($)[1]),B=st>=1):$.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),B=st>=2);let tt=null,rt={};const Lt=i.getParameter(i.SCISSOR_BOX),Yt=i.getParameter(i.VIEWPORT),J=new ke().fromArray(Lt),xt=new ke().fromArray(Yt);function At(U,nt,K,Mt){const pt=new Uint8Array(4),vt=i.createTexture();i.bindTexture(U,vt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<K;Wt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(nt+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return vt}const Gt={};Gt[i.TEXTURE_2D]=At(i.TEXTURE_2D,i.TEXTURE_2D,1),Gt[i.TEXTURE_CUBE_MAP]=At(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Gt[i.TEXTURE_2D_ARRAY]=At(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Gt[i.TEXTURE_3D]=At(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),gt(i.DEPTH_TEST),a.setFunc($r),Te(!1),Pe(Wh),gt(i.CULL_FACE),te(Zs);function gt(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Ot(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function xe(U,nt){return u[U]!==nt?(i.bindFramebuffer(U,nt),u[U]=nt,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=nt),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=nt),!0):!1}function Nt(U,nt){let K=p,Mt=!1;if(U){K=f.get(nt),K===void 0&&(K=[],f.set(nt,K));const pt=U.textures;if(K.length!==pt.length||K[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Wt=pt.length;vt<Wt;vt++)K[vt]=i.COLOR_ATTACHMENT0+vt;K.length=pt.length,Mt=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(K)}function ne(U){return _!==U?(i.useProgram(U),_=U,!0):!1}const ce={[$s]:i.FUNC_ADD,[M0]:i.FUNC_SUBTRACT,[y0]:i.FUNC_REVERSE_SUBTRACT};ce[S0]=i.MIN,ce[b0]=i.MAX;const jt={[w0]:i.ZERO,[E0]:i.ONE,[A0]:i.SRC_COLOR,[Gu]:i.SRC_ALPHA,[I0]:i.SRC_ALPHA_SATURATE,[P0]:i.DST_COLOR,[C0]:i.DST_ALPHA,[T0]:i.ONE_MINUS_SRC_COLOR,[Hu]:i.ONE_MINUS_SRC_ALPHA,[L0]:i.ONE_MINUS_DST_COLOR,[R0]:i.ONE_MINUS_DST_ALPHA,[D0]:i.CONSTANT_COLOR,[N0]:i.ONE_MINUS_CONSTANT_COLOR,[U0]:i.CONSTANT_ALPHA,[F0]:i.ONE_MINUS_CONSTANT_ALPHA};function te(U,nt,K,Mt,pt,vt,Wt,ae,ft,qt){if(U===Zs){m===!0&&(Ot(i.BLEND),m=!1);return}if(m===!1&&(gt(i.BLEND),m=!0),U!==_0){if(U!==g||qt!==T){if((x!==$s||b!==$s)&&(i.blendEquation(i.FUNC_ADD),x=$s,b=$s),qt)switch(U){case Ur:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ee:i.blendFunc(i.ONE,i.ONE);break;case Xh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $h:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ve("WebGLState: Invalid blending: ",U);break}else switch(U){case Ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ee:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xh:ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $h:ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ve("WebGLState: Invalid blending: ",U);break}y=null,M=null,w=null,v=null,S.set(0,0,0),C=0,g=U,T=qt}return}pt=pt||nt,vt=vt||K,Wt=Wt||Mt,(nt!==x||pt!==b)&&(i.blendEquationSeparate(ce[nt],ce[pt]),x=nt,b=pt),(K!==y||Mt!==M||vt!==w||Wt!==v)&&(i.blendFuncSeparate(jt[K],jt[Mt],jt[vt],jt[Wt]),y=K,M=Mt,w=vt,v=Wt),(ae.equals(S)===!1||ft!==C)&&(i.blendColor(ae.r,ae.g,ae.b,ft),S.copy(ae),C=ft),g=U,T=!1}function Re(U,nt){U.side===Ee?Ot(i.CULL_FACE):gt(i.CULL_FACE);let K=U.side===yn;nt&&(K=!K),Te(K),U.blending===Ur&&U.transparent===!1?te(Zs):te(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const Mt=U.stencilWrite;o.setTest(Mt),Mt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ue(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):Ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function Te(U){R!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),R=U)}function Pe(U){U!==g0?(gt(i.CULL_FACE),U!==N&&(U===Wh?i.cullFace(i.BACK):U===x0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ot(i.CULL_FACE),N=U}function Je(U){U!==z&&(B&&i.lineWidth(U),z=U)}function Ue(U,nt,K){U?(gt(i.POLYGON_OFFSET_FILL),(I!==nt||G!==K)&&(I=nt,G=K,a.getReversed()&&(nt=-nt,K=-K),i.polygonOffset(nt,K))):Ot(i.POLYGON_OFFSET_FILL)}function wt(U){U?gt(i.SCISSOR_TEST):Ot(i.SCISSOR_TEST)}function ot(U){U===void 0&&(U=i.TEXTURE0+W-1),tt!==U&&(i.activeTexture(U),tt=U)}function ut(U,nt,K){K===void 0&&(tt===null?K=i.TEXTURE0+W-1:K=tt);let Mt=rt[K];Mt===void 0&&(Mt={type:void 0,texture:void 0},rt[K]=Mt),(Mt.type!==U||Mt.texture!==nt)&&(tt!==K&&(i.activeTexture(K),tt=K),i.bindTexture(U,nt||Gt[U]),Mt.type=U,Mt.texture=nt)}function D(){const U=rt[tt];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function It(){try{i.compressedTexImage2D(...arguments)}catch(U){ve("WebGLState:",U)}}function zt(){try{i.compressedTexImage3D(...arguments)}catch(U){ve("WebGLState:",U)}}function se(){try{i.texSubImage2D(...arguments)}catch(U){ve("WebGLState:",U)}}function dt(){try{i.texSubImage3D(...arguments)}catch(U){ve("WebGLState:",U)}}function Me(){try{i.compressedTexSubImage2D(...arguments)}catch(U){ve("WebGLState:",U)}}function Tt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){ve("WebGLState:",U)}}function Ut(){try{i.texStorage2D(...arguments)}catch(U){ve("WebGLState:",U)}}function P(){try{i.texStorage3D(...arguments)}catch(U){ve("WebGLState:",U)}}function E(){try{i.texImage2D(...arguments)}catch(U){ve("WebGLState:",U)}}function H(){try{i.texImage3D(...arguments)}catch(U){ve("WebGLState:",U)}}function ht(U){return d[U]!==void 0?d[U]:i.getParameter(U)}function et(U,nt){d[U]!==nt&&(i.pixelStorei(U,nt),d[U]=nt)}function mt(U){J.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),J.copy(U))}function St(U){xt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),xt.copy(U))}function Q(U,nt){let K=c.get(nt);K===void 0&&(K=new WeakMap,c.set(nt,K));let Mt=K.get(U);Mt===void 0&&(Mt=i.getUniformBlockIndex(nt,U.name),i.uniformBlockBinding(nt,Mt,Mt),K.set(U,Mt))}function j(U,nt,K){const pt=c.get(nt).get(U);l[pt]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,pt,K),l[pt]=K)}function _t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},tt=null,rt={},u={},l={},f=new WeakMap,p=[],_=null,m=!1,g=null,x=null,y=null,M=null,b=null,w=null,v=null,S=new Xt(0,0,0),C=0,T=!1,R=null,N=null,z=null,I=null,G=null,J.set(0,0,i.canvas.width,i.canvas.height),xt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:gt,disable:Ot,bindFramebuffer:xe,drawBuffers:Nt,useProgram:ne,setBlending:te,setMaterial:Re,setFlipSided:Te,setCullFace:Pe,setLineWidth:Je,setPolygonOffset:Ue,setScissorTest:wt,activeTexture:ot,bindTexture:ut,unbindTexture:D,compressedTexImage2D:It,compressedTexImage3D:zt,texImage2D:E,texImage3D:H,pixelStorei:et,getParameter:ht,updateUBOMapping:Q,uniformBlockBinding:j,texStorage2D:Ut,texStorage3D:P,texSubImage2D:se,texSubImage3D:dt,compressedTexSubImage2D:Me,compressedTexSubImage3D:Tt,scissor:mt,viewport:St,reset:_t}}function Q1(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,h=new WeakMap,d=new Set;let u;const f=new WeakMap,p=new Set,_=new FinalizationRegistry(P=>p.delete(P));let m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return m?new OffscreenCanvas(P,E):Jr("canvas")}function x(P,E,H){let ht=1;const et=Ut(P);if((et.width>H||et.height>H)&&(ht=H/Math.max(et.width,et.height)),ht<1)if(typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&P instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&P instanceof ImageBitmap||typeof VideoFrame!="undefined"&&P instanceof VideoFrame){const mt=Math.floor(ht*et.width),St=Math.floor(ht*et.height);u===void 0&&(u=g(mt,St));const Q=E?g(mt,St):u;return Q.width=mt,Q.height=St,Q.getContext("2d").drawImage(P,0,0,mt,St),Kt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+mt+"x"+St+")."),Q}else return"data"in P&&Kt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),P;return P}function y(P){return P.generateMipmaps}function M(P){i.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(P,E,H,ht,et,mt=!1){if(P!==null){if(i[P]!==void 0)return i[P];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let St;ht&&(St=t.get("EXT_texture_norm16"),St||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=E;if(E===i.RED&&(H===i.FLOAT&&(Q=i.R32F),H===i.HALF_FLOAT&&(Q=i.R16F),H===i.UNSIGNED_BYTE&&(Q=i.R8),H===i.UNSIGNED_SHORT&&St&&(Q=St.R16_EXT),H===i.SHORT&&St&&(Q=St.R16_SNORM_EXT)),E===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.R8UI),H===i.UNSIGNED_SHORT&&(Q=i.R16UI),H===i.UNSIGNED_INT&&(Q=i.R32UI),H===i.BYTE&&(Q=i.R8I),H===i.SHORT&&(Q=i.R16I),H===i.INT&&(Q=i.R32I)),E===i.RG&&(H===i.FLOAT&&(Q=i.RG32F),H===i.HALF_FLOAT&&(Q=i.RG16F),H===i.UNSIGNED_BYTE&&(Q=i.RG8),H===i.UNSIGNED_SHORT&&St&&(Q=St.RG16_EXT),H===i.SHORT&&St&&(Q=St.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RG8UI),H===i.UNSIGNED_SHORT&&(Q=i.RG16UI),H===i.UNSIGNED_INT&&(Q=i.RG32UI),H===i.BYTE&&(Q=i.RG8I),H===i.SHORT&&(Q=i.RG16I),H===i.INT&&(Q=i.RG32I)),E===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),H===i.UNSIGNED_INT&&(Q=i.RGB32UI),H===i.BYTE&&(Q=i.RGB8I),H===i.SHORT&&(Q=i.RGB16I),H===i.INT&&(Q=i.RGB32I)),E===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),H===i.UNSIGNED_INT&&(Q=i.RGBA32UI),H===i.BYTE&&(Q=i.RGBA8I),H===i.SHORT&&(Q=i.RGBA16I),H===i.INT&&(Q=i.RGBA32I)),E===i.RGB&&(H===i.UNSIGNED_SHORT&&St&&(Q=St.RGB16_EXT),H===i.SHORT&&St&&(Q=St.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),E===i.RGBA){const j=mt?po:pe.getTransfer(et);H===i.FLOAT&&(Q=i.RGBA32F),H===i.HALF_FLOAT&&(Q=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Q=j===be?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&St&&(Q=St.RGBA16_EXT),H===i.SHORT&&St&&(Q=St.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function v(P,E){let H;return P?E===null||E===ci||E===ir?H=i.DEPTH24_STENCIL8:E===qn?H=i.DEPTH32F_STENCIL8:E===Zr&&(H=i.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ci||E===ir?H=i.DEPTH_COMPONENT24:E===qn?H=i.DEPTH_COMPONENT32F:E===Zr&&(H=i.DEPTH_COMPONENT16),H}function S(P,E){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==en&&P.minFilter!==nn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function C(P){const E=new WeakRef(P);n.get(P).__ref=E,p.add(E),_.register(P,E,E)}function T(P){const E=n.get(P).__ref;E!==void 0&&(p.delete(E),_.unregister(E))}function R(P){z(P.target)}function N(P){I(P.target)}function z(P){P.removeEventListener("dispose",R),T(P),W(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&d.delete(P)}function I(P){P.removeEventListener("dispose",N),T(P),st(P)}function G(){for(const P of p){const E=P.deref();E!==void 0&&(E.isRenderTarget===!0?I(E):z(E))}p.clear(),d.clear()}function W(P){const E=n.get(P);if(E.__webglInit===void 0)return;const H=P.source,ht=f.get(H);if(ht){const et=ht[E.__cacheKey];et.usedTimes--,et.usedTimes===0&&B(P),Object.keys(ht).length===0&&f.delete(H)}n.remove(P)}function B(P){const E=n.get(P);i.deleteTexture(E.__webglTexture);const H=P.source,ht=f.get(H);delete ht[E.__cacheKey],a.memory.textures--}function st(P){const E=n.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();const H=P.depthTexture;if(H&&H.renderTarget===P&&z(H),P.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(E.__webglFramebuffer[et]))for(let mt=0;mt<E.__webglFramebuffer[et].length;mt++)i.deleteFramebuffer(E.__webglFramebuffer[et][mt]);else i.deleteFramebuffer(E.__webglFramebuffer[et]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[et])}else{if(Array.isArray(E.__webglFramebuffer))for(let et=0;et<E.__webglFramebuffer.length;et++)i.deleteFramebuffer(E.__webglFramebuffer[et]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let et=0;et<E.__webglColorRenderbuffer.length;et++)E.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[et]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const ht=P.textures;for(let et=0,mt=ht.length;et<mt;et++){const St=n.get(ht[et]);St.__webglTexture&&(i.deleteTexture(St.__webglTexture),a.memory.textures--),n.remove(ht[et])}n.remove(P)}let $=0;function tt(){$=0}function rt(){return $}function Lt(P){$=P}function Yt(){const P=$;return P>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,P}function J(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function xt(P,E){const H=n.get(P);if(P.isVideoTexture&&Me(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&H.__version!==P.version){const ht=P.image;if(ht===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{Re(H,P,E);return}}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+E)}function At(P,E){const H=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){Re(H,P,E);return}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+E)}function Gt(P,E){const H=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){Re(H,P,E);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+E)}function gt(P,E){const H=n.get(P);if(P.version>0&&H.__version!==P.version){Te(H,P,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+E)}const Ot={[Yr]:i.REPEAT,[In]:i.CLAMP_TO_EDGE,[$l]:i.MIRRORED_REPEAT},xe={[en]:i.NEAREST,[B0]:i.NEAREST_MIPMAP_NEAREST,[pa]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[Xo]:i.LINEAR_MIPMAP_NEAREST,[$n]:i.LINEAR_MIPMAP_LINEAR},Nt={[V0]:i.NEVER,[af]:i.ALWAYS,[W0]:i.LESS,[sf]:i.LEQUAL,[X0]:i.EQUAL,[rf]:i.GEQUAL,[$0]:i.GREATER,[q0]:i.NOTEQUAL};function ne(P,E){if(E.type===qn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===nn||E.magFilter===Xo||E.magFilter===pa||E.magFilter===$n||E.minFilter===nn||E.minFilter===Xo||E.minFilter===pa||E.minFilter===$n)&&Kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Ot[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Ot[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Ot[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,xe[E.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,xe[E.minFilter]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Nt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===en||E.minFilter!==pa&&E.minFilter!==$n||E.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ce(P,E){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",R),C(E));const ht=E.source;let et=f.get(ht);et===void 0&&(et={},f.set(ht,et));const mt=J(E);if(mt!==P.__cacheKey){et[mt]===void 0&&(et[mt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),et[mt].usedTimes++;const St=et[P.__cacheKey];St!==void 0&&(et[P.__cacheKey].usedTimes--,St.usedTimes===0&&B(E)),P.__cacheKey=mt,P.__webglTexture=et[mt].texture}return H}function jt(P,E,H){return Math.floor(Math.floor(P/H)/E)}function te(P,E,H,ht){const mt=P.updateRanges;if(mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,H,ht,E.data);else{mt.sort((U,nt)=>U.start-nt.start);let St=0;for(let U=1;U<mt.length;U++){const nt=mt[St],K=mt[U],Mt=nt.start+nt.count,pt=jt(K.start,E.width,4),vt=jt(nt.start,E.width,4);K.start<=Mt+1&&pt===vt&&jt(K.start+K.count-1,E.width,4)===pt?nt.count=Math.max(nt.count,K.start+K.count-nt.start):(++St,mt[St]=K)}mt.length=St+1;const Q=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),_t=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let U=0,nt=mt.length;U<nt;U++){const K=mt[U],Mt=Math.floor(K.start/4),pt=Math.ceil(K.count/4),vt=Mt%E.width,Wt=Math.floor(Mt/E.width),ae=pt,ft=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Wt),e.texSubImage2D(i.TEXTURE_2D,0,vt,Wt,ae,ft,H,ht,E.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t)}}function Re(P,E,H){let ht=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ht=i.TEXTURE_3D);const et=ce(P,E),mt=E.source;e.bindTexture(ht,P.__webglTexture,i.TEXTURE0+H);const St=n.get(mt);if(mt.version!==St.__version||et===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap!="undefined"&&E.image instanceof ImageBitmap)===!1){const ft=pe.getPrimaries(pe.workingColorSpace),qt=E.colorSpace===ri?null:pe.getPrimaries(E.colorSpace),re=E.colorSpace===ri||ft===qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let j=x(E.image,!1,s.maxTextureSize);j=Tt(E,j);const _t=r.convert(E.format,E.colorSpace),U=r.convert(E.type);let nt=w(E.internalFormat,_t,U,E.normalized,E.colorSpace,E.isVideoTexture);ne(ht,E);let K;const Mt=E.mipmaps,pt=E.isVideoTexture!==!0,vt=St.__version===void 0||et===!0,Wt=mt.dataReady,ae=S(E,j);if(E.isDepthTexture)nt=v(E.format===Oi,E.type),vt&&(pt?e.texStorage2D(i.TEXTURE_2D,1,nt,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,nt,j.width,j.height,0,_t,U,null));else if(E.isDataTexture)if(Mt.length>0){pt&&vt&&e.texStorage2D(i.TEXTURE_2D,ae,nt,Mt[0].width,Mt[0].height);for(let ft=0,qt=Mt.length;ft<qt;ft++)K=Mt[ft],pt?Wt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,K.width,K.height,_t,U,K.data):e.texImage2D(i.TEXTURE_2D,ft,nt,K.width,K.height,0,_t,U,K.data);E.generateMipmaps=!1}else pt?(vt&&e.texStorage2D(i.TEXTURE_2D,ae,nt,j.width,j.height),Wt&&te(E,j,_t,U)):e.texImage2D(i.TEXTURE_2D,0,nt,j.width,j.height,0,_t,U,j.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){pt&&vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ae,nt,Mt[0].width,Mt[0].height,j.depth);for(let ft=0,qt=Mt.length;ft<qt;ft++)if(K=Mt[ft],E.format!==Yn)if(_t!==null)if(pt){if(Wt)if(E.layerUpdates.size>0){const re=Dd(K.width,K.height,E.format,E.type);for(const Ct of E.layerUpdates){const Se=K.data.subarray(Ct*re/K.data.BYTES_PER_ELEMENT,(Ct+1)*re/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,Ct,K.width,K.height,1,_t,Se)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,K.width,K.height,j.depth,_t,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,nt,K.width,K.height,j.depth,0,K.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?Wt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,K.width,K.height,j.depth,_t,U,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,nt,K.width,K.height,j.depth,0,_t,U,K.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{pt&&vt&&e.texStorage2D(i.TEXTURE_2D,ae,nt,Mt[0].width,Mt[0].height);for(let ft=0,qt=Mt.length;ft<qt;ft++)K=Mt[ft],E.format!==Yn?_t!==null?pt?Wt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,K.width,K.height,_t,K.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,nt,K.width,K.height,0,K.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?Wt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,K.width,K.height,_t,U,K.data):e.texImage2D(i.TEXTURE_2D,ft,nt,K.width,K.height,0,_t,U,K.data)}else if(E.isDataArrayTexture)if(pt){if(vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ae,nt,j.width,j.height,j.depth),Wt)if(E.layerUpdates.size>0){const ft=Dd(j.width,j.height,E.format,E.type);for(const qt of E.layerUpdates){const re=j.data.subarray(qt*ft/j.data.BYTES_PER_ELEMENT,(qt+1)*ft/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qt,j.width,j.height,1,_t,U,re)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,_t,U,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,nt,j.width,j.height,j.depth,0,_t,U,j.data);else if(E.isData3DTexture)pt?(vt&&e.texStorage3D(i.TEXTURE_3D,ae,nt,j.width,j.height,j.depth),Wt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,_t,U,j.data)):e.texImage3D(i.TEXTURE_3D,0,nt,j.width,j.height,j.depth,0,_t,U,j.data);else if(E.isFramebufferTexture){if(vt)if(pt)e.texStorage2D(i.TEXTURE_2D,ae,nt,j.width,j.height);else{let ft=j.width,qt=j.height;for(let re=0;re<ae;re++)e.texImage2D(i.TEXTURE_2D,re,nt,ft,qt,0,_t,U,null),ft>>=1,qt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){const ft=i.canvas;if(ft.hasAttribute("layoutsubtree")||ft.setAttribute("layoutsubtree","true"),j.parentNode!==ft){ft.appendChild(j),d.add(E),ft.onpaint=qt=>{const re=qt.changedElements;for(const Ct of d)re.includes(Ct.image)&&(Ct.needsUpdate=!0)},ft.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,j);else{const re=i.RGBA,Ct=i.RGBA,Se=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,re,Ct,Se,j)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Mt.length>0){if(pt&&vt){const ft=Ut(Mt[0]);e.texStorage2D(i.TEXTURE_2D,ae,nt,ft.width,ft.height)}for(let ft=0,qt=Mt.length;ft<qt;ft++)K=Mt[ft],pt?Wt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,_t,U,K):e.texImage2D(i.TEXTURE_2D,ft,nt,_t,U,K);E.generateMipmaps=!1}else if(pt){if(vt){const ft=Ut(j);e.texStorage2D(i.TEXTURE_2D,ae,nt,ft.width,ft.height)}Wt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,U,j)}else e.texImage2D(i.TEXTURE_2D,0,nt,_t,U,j);y(E)&&E.mipmapsAutoUpdate===!0&&M(ht),St.__version=mt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Te(P,E,H){if(E.image.length!==6)return;const ht=ce(P,E),et=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+H);const mt=n.get(et);if(et.version!==mt.__version||ht===!0){e.activeTexture(i.TEXTURE0+H);const St=pe.getPrimaries(pe.workingColorSpace),Q=E.colorSpace===ri?null:pe.getPrimaries(E.colorSpace),j=E.colorSpace===ri||St===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const _t=E.isCompressedTexture||E.image[0].isCompressedTexture,U=E.image[0]&&E.image[0].isDataTexture,nt=[];for(let Ct=0;Ct<6;Ct++)!_t&&!U?nt[Ct]=x(E.image[Ct],!0,s.maxCubemapSize):nt[Ct]=U?E.image[Ct].image:E.image[Ct],nt[Ct]=Tt(E,nt[Ct]);const K=nt[0],Mt=r.convert(E.format,E.colorSpace),pt=r.convert(E.type);let vt=w(E.internalFormat,Mt,pt,E.normalized,E.colorSpace);const Wt=E.isVideoTexture!==!0,ae=mt.__version===void 0||ht===!0,ft=et.dataReady;let qt=S(E,K);ne(i.TEXTURE_CUBE_MAP,E);let re;if(E.isDepthTexture){if(vt=v(E.format===Oi,E.type),ae)if(Wt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,vt,K.width,K.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,vt,K.width,K.height,0,Mt,pt,null)}else if(_t){Wt&&ae&&e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,vt,K.width,K.height);for(let Ct=0;Ct<6;Ct++){re=nt[Ct].mipmaps;for(let Se=0;Se<re.length;Se++){const Xe=re[Se];E.format!==Yn?Mt!==null?Wt?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Se,0,0,Xe.width,Xe.height,Mt,Xe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Se,vt,Xe.width,Xe.height,0,Xe.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Se,0,0,Xe.width,Xe.height,Mt,pt,Xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Se,vt,Xe.width,Xe.height,0,Mt,pt,Xe.data)}}}else{if(re=E.mipmaps,Wt&&ae){re.length>0&&qt++;const Ct=Ut(nt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,vt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(U){Wt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,nt[Ct].width,nt[Ct].height,Mt,pt,nt[Ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,vt,nt[Ct].width,nt[Ct].height,0,Mt,pt,nt[Ct].data);for(let Se=0;Se<re.length;Se++){const Ei=re[Se].image[Ct].image;Wt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Se+1,0,0,Ei.width,Ei.height,Mt,pt,Ei.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Se+1,vt,Ei.width,Ei.height,0,Mt,pt,Ei.data)}}else{Wt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,Mt,pt,nt[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,vt,Mt,pt,nt[Ct]);for(let Se=0;Se<re.length;Se++){const Xe=re[Se];Wt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Se+1,0,0,Mt,pt,Xe.image[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Se+1,vt,Mt,pt,Xe.image[Ct])}}}y(E)&&E.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),mt.__version=et.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Pe(P,E,H,ht,et,mt){const St=r.convert(H.format,H.colorSpace),Q=r.convert(H.type),j=w(H.internalFormat,St,Q,H.normalized,H.colorSpace),_t=n.get(E),U=n.get(H);if(U.__renderTarget=E,!_t.__hasExternalTextures){const nt=Math.max(1,E.width>>mt),K=Math.max(1,E.height>>mt);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,mt,j,nt,K,E.depth,0,St,Q,null):e.texImage2D(et,mt,j,nt,K,0,St,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),dt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,et,U.__webglTexture,0,se(E)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,et,U.__webglTexture,mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(P,E,H){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){const ht=E.depthTexture,et=ht&&ht.isDepthTexture?ht.type:null,mt=v(E.stencilBuffer,et),St=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;dt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se(E),mt,E.width,E.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,se(E),mt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,mt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,P)}else{const ht=E.textures;for(let et=0;et<ht.length;et++){const mt=ht[et],St=r.convert(mt.format,mt.colorSpace),Q=r.convert(mt.type),j=w(mt.internalFormat,St,Q,mt.normalized,mt.colorSpace);dt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se(E),j,E.width,E.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,se(E),j,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,j,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ue(P,E,H){const ht=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const et=n.get(E.depthTexture);et.__renderTarget=E;const mt=ht?E.depthTexture.image[0]:E.depthTexture.image;(!et.__webglTexture||mt.width!==E.width||mt.height!==E.height)&&(mt.width=E.width,mt.height=E.height,E.depthTexture.needsUpdate=!0),ht?gt(E.depthTexture,0):xt(E.depthTexture,0);const St=et.__webglTexture,Q=se(E),j=ht?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,_t=E.depthTexture.format===Oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Hi)dt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,j,St,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,_t,j,St,0);else if(E.depthTexture.format===Oi)dt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,j,St,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,_t,j,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function wt(P){const E=n.get(P),H=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const ht=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ht){const et=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ht.removeEventListener("dispose",et)};ht.addEventListener("dispose",et),E.__depthDisposeCallback=et}E.__boundDepthTexture=ht}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(H)for(let ht=0;ht<6;ht++)Ue(E.__webglFramebuffer[ht],P,ht);else P.texture.mipmaps.length>0?Ue(E.__webglFramebuffer[0],P,0):Ue(E.__webglFramebuffer,P,0);else if(H){E.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ht]),E.__webglDepthbuffer[ht]===void 0)E.__webglDepthbuffer[ht]=i.createRenderbuffer(),Je(E.__webglDepthbuffer[ht],P,!1);else{const et=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=E.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,mt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Je(E.__webglDepthbuffer,P,!1);else{const et=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(P,E,H){const ht=n.get(P);E!==void 0&&Pe(ht.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&wt(P)}function ut(P){const E=P.texture,H=n.get(P),ht=n.get(E);P.addEventListener("dispose",N),C(P);const et=P.textures,mt=P.isWebGLCubeRenderTarget===!0,St=et.length>1;if(St||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=E.version,a.memory.textures++),mt){H.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0){H.__webglFramebuffer[Q]=[];for(let j=0;j<E.mipmaps.length;j++)H.__webglFramebuffer[Q][j]=i.createFramebuffer()}else H.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(E.mipmaps.length>0){H.__webglFramebuffer=[];for(let Q=0;Q<E.mipmaps.length;Q++)H.__webglFramebuffer[Q]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(St)for(let Q=0,j=et.length;Q<j;Q++){const _t=n.get(et[Q]);_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&dt(P)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Q=0;Q<et.length;Q++){const j=et[Q];H.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[Q]);const _t=r.convert(j.format,j.colorSpace),U=r.convert(j.type),nt=w(j.internalFormat,_t,U,j.normalized,j.colorSpace,P.isXRRenderTarget===!0),K=se(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,nt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,H.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Je(H.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(mt){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),ne(i.TEXTURE_CUBE_MAP,E);for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0)for(let j=0;j<E.mipmaps.length;j++)Pe(H.__webglFramebuffer[Q][j],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,j);else Pe(H.__webglFramebuffer[Q],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);y(E)?M(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(St){for(let Q=0,j=et.length;Q<j;Q++){const _t=et[Q],U=n.get(_t);let nt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(nt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,U.__webglTexture),ne(nt,_t),Pe(H.__webglFramebuffer,P,_t,i.COLOR_ATTACHMENT0+Q,nt,0),y(_t)&&M(nt)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Q=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,ht.__webglTexture),ne(Q,E),E.mipmaps.length>0)for(let j=0;j<E.mipmaps.length;j++)Pe(H.__webglFramebuffer[j],P,E,i.COLOR_ATTACHMENT0,Q,j);else Pe(H.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,Q,0);y(E)?M(Q):E.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&wt(P)}function D(P){const E=P.textures;for(let H=0,ht=E.length;H<ht;H++){const et=E[H];if(y(et)&&et.mipmapsAutoUpdate===!0){const mt=b(P),St=n.get(et).__webglTexture;e.bindTexture(mt,St),M(mt),e.unbindTexture()}}}const It=[];function zt(P){if(P.samples>0){if(dt(P)===!1){const E=P.textures,H=P.width,ht=P.height;let et=i.COLOR_BUFFER_BIT;const mt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(P),Q=E.length>1;if(Q)for(let _t=0;_t<E.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let _t=0;_t<E.length;_t++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[_t]);const U=n.get(E[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,H,ht,0,0,H,ht,et,i.NEAREST),l===!0&&(It.length=0,It.push(i.COLOR_ATTACHMENT0+_t),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&It.push(mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,It))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let _t=0;_t<E.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,St.__webglColorRenderbuffer[_t]);const U=n.get(E[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,U,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function se(P){return Math.min(s.maxSamples,P.samples)}function dt(P){const E=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Me(P){const E=a.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function Tt(P,E){const H=P.colorSpace,ht=P.format,et=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==fo&&H!==ri&&(pe.getTransfer(H)===be?(ht!==Yn||et!==Rn)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ve("WebGLTextures: Unsupported texture color space:",H)),E}function Ut(P){return typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame!="undefined"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Yt,this.resetTextureUnits=tt,this.getTextureUnits=rt,this.setTextureUnits=Lt,this.setTexture2D=xt,this.setTexture2DArray=At,this.setTexture3D=Gt,this.setTextureCube=gt,this.rebindTextures=ot,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=dt,this.dispose=G}function j1(i,t){function e(n,s=ri){let r;const a=pe.getTransfer(s);if(n===Rn)return i.UNSIGNED_BYTE;if(n===Gc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Hc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ju)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ju)return i.BYTE;if(n===Qu)return i.SHORT;if(n===Zr)return i.UNSIGNED_SHORT;if(n===zc)return i.INT;if(n===ci)return i.UNSIGNED_INT;if(n===qn)return i.FLOAT;if(n===hi)return i.HALF_FLOAT;if(n===ef)return i.ALPHA;if(n===nf)return i.RGB;if(n===Yn)return i.RGBA;if(n===Hi)return i.DEPTH_COMPONENT;if(n===Oi)return i.DEPTH_STENCIL;if(n===Vc)return i.RED;if(n===Wc)return i.RED_INTEGER;if(n===ds)return i.RG;if(n===Xc)return i.RG_INTEGER;if(n===$c)return i.RGBA_INTEGER;if(n===ja||n===to||n===eo||n===no)if(a===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ql||n===Yl||n===Zl||n===Kl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ql)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jl||n===Ql||n===jl||n===tc||n===ec||n===co||n===nc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Jl||n===Ql)return a===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===jl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===tc)return r.COMPRESSED_R11_EAC;if(n===ec)return r.COMPRESSED_SIGNED_R11_EAC;if(n===co)return r.COMPRESSED_RG11_EAC;if(n===nc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===hc||n===dc||n===uc||n===fc||n===pc||n===mc||n===gc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ic)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ac)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xc||n===vc||n===_c)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===xc)return a===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mc||n===yc||n===ho||n===Sc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Mc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const tM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class nM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new yf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new fs({vertexShader:tM,fragmentShader:eM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new F(new rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class iM extends ms{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null;const _=typeof XRWebGLBinding!="undefined",m=new nM,g={},x=e.getContextAttributes();let y=null,M=null;const b=[],w=[],v=new Et;let S=null,C=null;const T=new Hn;T.viewport=new ke;const R=new Hn;R.viewport=new ke;const N=[T,R],z=new mg;let I=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let xt=b[J];return xt===void 0&&(xt=new tl,b[J]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(J){let xt=b[J];return xt===void 0&&(xt=new tl,b[J]=xt),xt.getGripSpace()},this.getHand=function(J){let xt=b[J];return xt===void 0&&(xt=new tl,b[J]=xt),xt.getHandSpace()};function W(J){const xt=w.indexOf(J.inputSource);if(xt===-1)return;const At=b[xt];At!==void 0&&(At.update(J.inputSource,J.frame,c||a),At.dispatchEvent({type:J.type,data:J.inputSource}))}function B(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",st);for(let J=0;J<b.length;J++){const xt=w[J];xt!==null&&(w[J]=null,b[J].disconnect(xt))}I=null,G=null,m.reset();for(const J in g)delete g[J];if(t.setRenderTarget(y),f=null,u=null,d=null,s=null,M=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),C!==null){const J=C.camera;J.fov=C.fov,J.zoom=C.zoom,J.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",B),s.addEventListener("inputsourceschange",st),x.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Gt=null,gt=null;x.depth&&(gt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=x.stencil?Oi:Hi,Gt=x.stencil?ir:ci);const Ot={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ot),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new oi(u.textureWidth,u.textureHeight,{format:Yn,type:Rn,depthTexture:new sr(u.textureWidth,u.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const At={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new oi(f.framebufferWidth,f.framebufferHeight,{format:Yn,type:Rn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Yt.setContext(s),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function st(J){for(let xt=0;xt<J.removed.length;xt++){const At=J.removed[xt],Gt=w.indexOf(At);Gt>=0&&(w[Gt]=null,b[Gt].disconnect(At))}for(let xt=0;xt<J.added.length;xt++){const At=J.added[xt];let Gt=w.indexOf(At);if(Gt===-1){for(let Ot=0;Ot<b.length;Ot++)if(Ot>=w.length){w.push(At),Gt=Ot;break}else if(w[Ot]===null){w[Ot]=At,Gt=Ot;break}if(Gt===-1)break}const gt=b[Gt];gt&&gt.connect(At)}}function $(J,xt){xt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(xt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let xt=J.near,At=J.far;m.texture!==null&&(m.depthNear>0&&(xt=m.depthNear),m.depthFar>0&&(At=m.depthFar)),z.near=R.near=T.near=xt,z.far=R.far=T.far=At,(I!==z.near||G!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),I=z.near,G=z.far),z.layers.mask=J.layers.mask|6,T.layers.mask=z.layers.mask&-5,R.layers.mask=z.layers.mask&-3;const Gt=J.parent,gt=z.cameras;$(z,Gt);for(let Ot=0;Ot<gt.length;Ot++)$(gt[Ot],Gt);z.projectionMatrix.copy(T.projectionMatrix),z.projectionMatrixInverse.copy(T.projectionMatrixInverse),C===null&&J.isPerspectiveCamera&&(C={camera:J,fov:J.fov,zoom:J.zoom}),tt(J,z,Gt)};function tt(J,xt,At){At===null?J.matrix.copy(xt.matrixWorld):(J.matrix.copy(At.matrixWorld),J.matrix.invert(),J.matrix.multiply(xt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(xt.projectionMatrix),J.projectionMatrixInverse.copy(xt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=bc*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(J){return g[J]};let rt=null;function Lt(J,xt){if(h=xt.getViewerPose(c||a),p=xt,h!==null){const At=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Gt=!1;At.length!==z.cameras.length&&(z.cameras.length=0,Gt=!0);for(let Nt=0;Nt<At.length;Nt++){const ne=At[Nt];let ce=null;if(f!==null)ce=f.getViewport(ne);else{const te=d.getViewSubImage(u,ne);ce=te.viewport,Nt===0&&(t.setRenderTargetTextures(M,te.colorTexture,te.depthStencilTexture),t.setRenderTarget(M))}let jt=N[Nt];jt===void 0&&(jt=new Hn,jt.layers.enable(Nt),jt.viewport=new ke,N[Nt]=jt),jt.matrix.fromArray(ne.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(ne.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(ce.x,ce.y,ce.width,ce.height),Nt===0&&(z.matrix.copy(jt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Gt===!0&&z.cameras.push(jt)}const gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();const Nt=d.getDepthInformation(At[0]);Nt&&Nt.isValid&&Nt.texture&&m.init(Nt,s.renderState)}if(gt&&gt.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let Nt=0;Nt<At.length;Nt++){const ne=At[Nt].camera;if(ne){let ce=g[ne];ce||(ce=new yf,g[ne]=ce);const jt=d.getCameraImage(ne);ce.sourceTexture=jt}}}}for(let At=0;At<b.length;At++){const Gt=w[At],gt=b[At];Gt!==null&&gt!==void 0&&gt.update(Gt,xt,c||a)}rt&&rt(J,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),p=null}const Yt=new Ff;Yt.setAnimationLoop(Lt),this.setAnimationLoop=function(J){rt=J},this.dispose=function(){}}}const sM=new me,$f=new Jt;$f.set(-1,0,0,0,1,0,0,0,1);function rM(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,If(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,y,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,x,y):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===yn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===yn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const x=t.get(g),y=x.envMap,M=x.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(sM.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply($f),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=y*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===yn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){const x=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function aM(i,t,e,n){let s={},r={};function a(x,y){const M=y.program;n.uniformBlockBinding(x,M,s[x.id])}function o(x,y){let M=s[x.id];M===void 0&&(p(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",m));const b=y.program;n.updateUBOMapping(x,b);const w=t.render.frame;r[x.id]!==w&&(c(x),r[x.id]=w)}function l(x){const y=i.createBuffer(),M=x.__size,b=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,b),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(x){const y=s[x.id],M=x.uniforms,b=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,v=M.length;w<v;w++){const S=M[w];if(Array.isArray(S))for(let C=0,T=S.length;C<T;C++)h(S[C],w,C,b);else h(S,w,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,y,M,b){if(u(x,y,M,b)===!0){const w=x.__offset,v=x.value;if(Array.isArray(v)){let S=0;for(let C=0;C<v.length;C++){const T=v[C],R=_(T,!0);d(T,x.__data,S),S+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,x.__data)}}function d(x,y,M){typeof x=="number"||typeof x=="boolean"?y[M]=x:x.isMatrix3?(y[M]=x.elements[0],y[M+1]=x.elements[1],y[M+2]=x.elements[2],y[M+3]=0,y[M+4]=x.elements[3],y[M+5]=x.elements[4],y[M+6]=x.elements[5],y[M+7]=0,y[M+8]=x.elements[6],y[M+9]=x.elements[7],y[M+10]=x.elements[8],y[M+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-M),M):x.toArray(y,M)}function u(x,y,M,b){const w=x.value,v=y+"_"+M;if(Array.isArray(w)){b[v]===void 0&&(b[v]=[]);const S=b[v];let C=!1;for(let T=0;T<w.length;T++)f(w[T],S,T)===!0&&(C=!0);return C}return f(w,b,v)}function f(x,y,M){if(y[M]===void 0)return typeof x=="number"||typeof x=="boolean"?y[M]=x:ArrayBuffer.isView(x)?y[M]=x.slice():y[M]=x.clone(),!0;{const b=y[M];if(typeof x=="number"||typeof x=="boolean"){if(b!==x)return y[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(b.equals(x)===!1)return b.copy(x),!0}}return!1}function p(x){const y=x.uniforms;let M=0;const b=16;for(let v=0,S=y.length;v<S;v++){const C=Array.isArray(y[v])?y[v]:[y[v]];for(let T=0,R=C.length;T<R;T++){const N=C[T],z=Array.isArray(N.value)?N.value:[N.value],I=Array.isArray(y[v])||Array.isArray(N.value);let G=M;for(let B=0,st=z.length;B<st;B++){const $=z[B],tt=_($,I),rt=M%b,Lt=rt%tt.boundary,Yt=rt+Lt;M+=Lt,Yt!==0&&b-Yt<tt.storage&&(M+=b-Yt),B===0&&(G=M),M+=tt.storage}const W=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new W((M-G)/Float32Array.BYTES_PER_ELEMENT),N.__offset=G}}const w=M%b;return w>0&&(M+=b-w),x.__size=M,x.__cache={},this}function _(x,y){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(x){const y=x.target;y.removeEventListener("dispose",m),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(const x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:g}}const oM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ei=null;function lM(){return ei===null&&(ei=new Zc(oM,16,16,ds,hi),ei.name="DFG_LUT",ei.minFilter=nn,ei.magFilter=nn,ei.wrapS=In,ei.wrapT=In,ei.generateMipmaps=!1,ei.needsUpdate=!0),ei}class cM{constructor(t={}){const{canvas:e=Z0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Rn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const _=f,m=new Set([$c,Xc,Wc]),g=new Set([Rn,ci,Zr,ir,Gc,Hc]),x=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let b=null,w=null;const v=[],S=[];let C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let R=!1,N=null,z=null,I=null,G=null;this._outputColorSpace=mn;let W=0,B=0,st=null,$=-1,tt=null;const rt=new ke,Lt=new ke;let Yt=null;const J=new Xt(0);let xt=0,At=e.width,Gt=e.height,gt=1,Ot=null,xe=null;const Nt=new ke(0,0,At,Gt),ne=new ke(0,0,At,Gt);let ce=!1;const jt=new Qr,te=new Kc;let Re=!1,Te=!1;const Pe=new me,Je=new O,Ue=new ke,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ot=!1;function ut(){return st===null?gt:1}let D=n;function It(A,k){return e.getContext(A,k)}let zt,se,dt,Me,Tt,Ut,P,E,H,ht,et,mt,St,Q,j,_t,U,nt,K,Mt,pt,vt,Wt;try{const A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Oc}`),e.addEventListener("webglcontextlost",qt,!1),e.addEventListener("webglcontextrestored",re,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),D===null){const k="webgl2";if(D=It(k,A),D===null)throw It(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ae()}catch(A){throw e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),ve("WebGLRenderer: "+A.message),A}function ae(){zt=new u_(D),zt.init(),pt=new j1(D,zt),se=new e_(D,zt,t,pt),dt=new J1(D,zt),se.reversedDepthBuffer&&u&&dt.buffers.depth.setReversed(!0),z=D.createFramebuffer(),I=D.createFramebuffer(),G=D.createFramebuffer(),Me=new m_(D),Tt=new k1,Ut=new Q1(D,zt,dt,Tt,se,pt,Me),P=new d_(T),E=new xg(D),vt=new jv(D,E),H=new f_(D,E,Me,vt),ht=new x_(D,H,E,vt,Me),nt=new g_(D,se,Ut),j=new n_(Tt),et=new F1(T,P,zt,se,vt,j),mt=new rM(T,Tt),St=new B1,Q=new X1(zt),U=new Qv(T,P,dt,ht,p,l),_t=new K1(T,ht,se),Wt=new aM(D,Me,se,dt),K=new t_(D,zt,Me),Mt=new p_(D,zt,Me),Me.programs=et.programs,T.capabilities=se,T.extensions=zt,T.properties=Tt,T.renderLists=St,T.shadowMap=_t,T.state=dt,T.info=Me}_!==Rn&&(C=new __(_,e.width,e.height,o,s,r));const ft=new iM(T,D);this.xr=ft,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const A=zt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=zt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(A){A!==void 0&&(gt=A,this.setSize(At,Gt,!1))},this.getSize=function(A){return A.set(At,Gt)},this.setSize=function(A,k,Y=!0){if(ft.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}At=A,Gt=k,e.width=Math.floor(A*gt),e.height=Math.floor(k*gt),Y===!0&&(e.style.width=A+"px",e.style.height=k+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(At*gt,Gt*gt).floor()},this.setDrawingBufferSize=function(A,k,Y){At=A,Gt=k,gt=Y,e.width=Math.floor(A*Y),e.height=Math.floor(k*Y),this.setViewport(0,0,A,k)},this.setEffects=function(A){if(_===Rn){ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let k=0;k<A.length;k++)if(A[k].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(rt)},this.getViewport=function(A){return A.copy(Nt)},this.setViewport=function(A,k,Y,V){A.isVector4?Nt.set(A.x,A.y,A.z,A.w):Nt.set(A,k,Y,V),dt.viewport(rt.copy(Nt).multiplyScalar(ut()).round())},this.getScissor=function(A){return A.copy(ne)},this.setScissor=function(A,k,Y,V){A.isVector4?ne.set(A.x,A.y,A.z,A.w):ne.set(A,k,Y,V),dt.scissor(Lt.copy(ne).multiplyScalar(ut()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(A){dt.setScissorTest(ce=A)},this.setOpaqueSort=function(A){Ot=A},this.setTransparentSort=function(A){xe=A},this.getClearColor=function(A){return A.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(A=!0,k=!0,Y=!0){let V=0;if(A){let X=!1;if(st!==null){const bt=st.texture.format;X=m.has(bt)}if(X){const bt=st.texture.type,Dt=g.has(bt),yt=U.getClearColor(),Pt=U.getClearAlpha(),Bt=yt.r,Qt=yt.g,de=yt.b;Dt?(x[0]=Bt,x[1]=Qt,x[2]=de,x[3]=Pt,D.clearBufferuiv(D.COLOR,0,x)):(y[0]=Bt,y[1]=Qt,y[2]=de,y[3]=Pt,D.clearBufferiv(D.COLOR,0,y))}else V|=D.COLOR_BUFFER_BIT}k&&(V|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&D.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),N=A},this.dispose=function(){e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),U.dispose(),St.dispose(),Q.dispose(),Ut.dispose(),Tt.dispose(),P.dispose(),ht.dispose(),H.dispose(),vt.dispose(),Wt.dispose(),et.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",wh),ft.removeEventListener("sessionend",Eh),Yi.stop()};function qt(A){A.preventDefault(),mo("WebGLRenderer: Context Lost."),R=!0}function re(){mo("WebGLRenderer: Context Restored."),R=!1;const A=Me.autoReset,k=_t.enabled,Y=_t.autoUpdate,V=_t.needsUpdate,X=_t.type;ae(),Me.autoReset=A,_t.enabled=k,_t.autoUpdate=Y,_t.needsUpdate=V,_t.type=X}function Ct(A){ve("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Se(A){const k=A.target;k.removeEventListener("dispose",Se),Xe(k)}function Xe(A){Ei(A),Tt.remove(A)}function Ei(A){const k=Tt.get(A).programs;k!==void 0&&(k.forEach(function(Y){et.releaseProgram(Y)}),A.isShaderMaterial&&et.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,Y,V,X,bt){k===null&&(k=wt);const Dt=X.isMesh&&X.matrixWorld.determinantAffine()<0,yt=gp(A,k,Y,V,X);dt.setMaterial(V,Dt);let Pt=Y.index,Bt=1;if(V.wireframe===!0){if(Pt=H.getWireframeAttribute(Y),Pt===void 0)return;Bt=2}const Qt=Y.drawRange,de=Y.attributes.position;let Ft=Qt.start*Bt,ue=(Qt.start+Qt.count)*Bt;bt!==null&&(Ft=Math.max(Ft,bt.start*Bt),ue=Math.min(ue,(bt.start+bt.count)*Bt)),Pt!==null?(Ft=Math.max(Ft,0),ue=Math.min(ue,Pt.count)):de!=null&&(Ft=Math.max(Ft,0),ue=Math.min(ue,de.count));const Be=ue-Ft;if(Be<0||Be===1/0)return;vt.setup(X,V,yt,Y,Pt);let Ie,Le=K;if(Pt!==null&&(Ie=E.get(Pt),Le=Mt,Le.setIndex(Ie)),X.isMesh)V.wireframe===!0?(dt.setLineWidth(V.wireframeLinewidth*ut()),Le.setMode(D.LINES)):Le.setMode(D.TRIANGLES);else if(X.isLine){let an=V.linewidth;an===void 0&&(an=1),dt.setLineWidth(an*ut()),X.isLineSegments?Le.setMode(D.LINES):X.isLineLoop?Le.setMode(D.LINE_LOOP):Le.setMode(D.LINE_STRIP)}else X.isPoints?Le.setMode(D.POINTS):X.isSprite&&Le.setMode(D.TRIANGLES);if(X.isBatchedMesh)if(zt.get("WEBGL_multi_draw"))Le.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const an=X._multiDrawStarts,kt=X._multiDrawCounts,dn=X._multiDrawCount,ye=Pt?E.get(Pt).bytesPerElement:1,Zi=Tt.get(V).currentProgram.getUniforms();for(let on=0;on<dn;on++)Zi.setValue(D,"_gl_DrawID",on),Le.render(an[on]/ye,kt[on])}else if(X.isInstancedMesh)Le.renderInstances(Ft,Be,X.count);else if(Y.isInstancedBufferGeometry){const an=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,kt=Math.min(Y.instanceCount,an);Le.renderInstances(Ft,Be,kt)}else Le.render(Ft,Be)};function bh(A,k,Y,V){N!==null&&A.isNodeMaterial&&N.setObject(V,A),Re===!0&&j.setState(A,Y,!1),A.transparent===!0&&A.side===Ee&&A.forceSinglePass===!1?(A.side=yn,A.needsUpdate=!0,gr(A,k,V),A.side=jn,A.needsUpdate=!0,gr(A,k,V),A.side=Ee):gr(A,k,V)}this.compile=function(A,k,Y=null){Y===null&&(Y=A),N!==null&&N.renderStart(A,k,Y),w=Q.get(Y),w.init(k),S.push(w),Y.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),A!==Y&&A.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),Te=this.localClippingEnabled,Re=j.init(this.clippingPlanes,Te),Re===!0&&j.setGlobalState(this.clippingPlanes,k),N!==null&&_t.render(w.state.shadowsArray,Y,k);const V=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const bt=X.material;if(bt)if(Array.isArray(bt))for(let Dt=0;Dt<bt.length;Dt++){const yt=bt[Dt];bh(yt,Y,k,X),V.add(yt)}else bh(bt,Y,k,X),V.add(bt)}),w=S.pop(),N!==null&&N.renderEnd(),V},this.compileAsync=function(A,k,Y=null){const V=this.compile(A,k,Y);return new Promise(X=>{function bt(){if(V.forEach(function(Dt){const Pt=Tt.get(Dt).currentProgram;(Pt===void 0||Pt.isReady())&&V.delete(Dt)}),V.size===0){X(A);return}setTimeout(bt,10)}zt.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Fo=null;function pp(A){Fo&&Fo(A)}function wh(){Yi.stop()}function Eh(){Yi.start()}const Yi=new Ff;Yi.setAnimationLoop(pp),typeof self!="undefined"&&Yi.setContext(self),this.setAnimationLoop=function(A){Fo=A,ft.setAnimationLoop(A),A===null?Yi.stop():Yi.start()},ft.addEventListener("sessionstart",wh),ft.addEventListener("sessionend",Eh),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;N!==null&&N.renderStart(A,k);const Y=ft.enabled===!0&&ft.isPresenting===!0,V=C!==null&&(st===null||Y)&&C.begin(T,st);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(k),k=ft.getCamera()),A.isScene===!0&&A.onBeforeRender(T,A,k,st),w=Q.get(A,S.length),w.init(k),w.state.textureUnits=Ut.getTextureUnits(),S.push(w),Pe.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?te.setFromArrayCamera(k):jt.setFromProjectionMatrix(Pe,Zn,k.reversedDepth),Te=this.localClippingEnabled,Re=j.init(this.clippingPlanes,Te),b=St.get(A,v.length),b.init(),v.push(b),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){const Dt=T.xr.getDepthSensingMesh();Dt!==null&&ko(Dt,k,-1/0,T.sortObjects)}ko(A,k,0,T.sortObjects),b.finish(),N!==null&&N.updateLights(w.state.lightsArray),T.sortObjects===!0&&b.sort(Ot,xe),ot=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,ot&&U.addToRenderList(b,A),this.info.autoReset===!0&&this.info.reset(),Re===!0&&j.beginShadows();const X=w.state.shadowsArray;if(_t.render(X,A,k),Re===!0&&j.endShadows(),(V&&C.hasRenderPass())===!1){const Dt=b.opaque,yt=b.transmissive;if(w.setupLights(),k.isArrayCamera){const Pt=k.cameras;if(yt.length>0)for(let Bt=0,Qt=Pt.length;Bt<Qt;Bt++){const de=Pt[Bt];Th(Dt,yt,A,de)}ot&&U.render(A);for(let Bt=0,Qt=Pt.length;Bt<Qt;Bt++){const de=Pt[Bt];Ah(b,A,de,de.viewport)}}else yt.length>0&&Th(Dt,yt,A,k),ot&&U.render(A),Ah(b,A,k)}st!==null&&B===0&&(Ut.updateMultisampleRenderTarget(st),Ut.updateRenderTargetMipmap(st)),V&&C.end(T),A.isScene===!0&&A.onAfterRender(T,A,k),vt.resetDefaultState(),$=-1,tt=null,S.pop(),S.length>0?(w=S[S.length-1],Ut.setTextureUnits(w.state.textureUnits),Re===!0&&j.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?b=v[v.length-1]:b=null,N!==null&&N.renderEnd()};function ko(A,k,Y,V){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){const Dt=k.isArrayCamera?te:jt;if(!A.frustumCulled||A.intersectsFrustum(Dt)){V&&Ue.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Pe);const yt=ht.update(A),Pt=A.material;Pt.visible&&b.push(A,yt,Pt,Y,Ue.z,null,k)}}else if(A.isMesh||A.isLine||A.isPoints){const Dt=k.isArrayCamera?te:jt;if(!A.frustumCulled||A.intersectsFrustum(Dt)){const yt=ht.update(A),Pt=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ue.copy(A.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Ue.copy(yt.boundingSphere.center)),Ue.applyMatrix4(A.matrixWorld).applyMatrix4(Pe)),Array.isArray(Pt)){const Bt=yt.groups;for(let Qt=0,de=Bt.length;Qt<de;Qt++){const Ft=Bt[Qt],ue=Pt[Ft.materialIndex];ue&&ue.visible&&b.push(A,yt,ue,Y,Ue.z,Ft,k)}}else Pt.visible&&b.push(A,yt,Pt,Y,Ue.z,null,k)}}}const bt=A.children;for(let Dt=0,yt=bt.length;Dt<yt;Dt++)ko(bt[Dt],k,Y,V)}function Ah(A,k,Y,V){const{opaque:X,transmissive:bt,transparent:Dt}=A;w.setupLightsView(Y),Re===!0&&j.setGlobalState(T.clippingPlanes,Y),V&&dt.viewport(rt.copy(V)),X.length>0&&da(X,k,Y),bt.length>0&&da(bt,k,Y),Dt.length>0&&da(Dt,k,Y),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Th(A,k,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[V.id]===void 0){const Ft=zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[V.id]=new oi(1,1,{generateMipmaps:!0,type:Ft?hi:Rn,minFilter:$n,samples:Math.max(4,se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}const bt=w.state.transmissionRenderTarget[V.id],Dt=V.viewport||rt;bt.setSize(Dt.z*T.transmissionResolutionScale,Dt.w*T.transmissionResolutionScale);const yt=T.getRenderTarget(),Pt=T.getActiveCubeFace(),Bt=T.getActiveMipmapLevel();T.setRenderTarget(bt),T.getClearColor(J),xt=T.getClearAlpha(),xt<1&&T.setClearColor(16777215,.5),T.clear(),ot&&U.render(Y);const Qt=T.toneMapping;T.toneMapping=yi;const de=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),w.setupLightsView(V),Re===!0&&j.setGlobalState(T.clippingPlanes,V),da(A,Y,V),Ut.updateMultisampleRenderTarget(bt),Ut.updateRenderTargetMipmap(bt),zt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let ue=0,Be=k.length;ue<Be;ue++){const Ie=k[ue],{object:Le,geometry:an,material:kt,group:dn}=Ie;if(kt.side===Ee&&Le.layers.test(V.layers)){const ye=kt.side;kt.side=yn,kt.needsUpdate=!0,Ch(Le,Y,V,an,kt,dn),kt.side=ye,kt.needsUpdate=!0,Ft=!0}}Ft===!0&&(Ut.updateMultisampleRenderTarget(bt),Ut.updateRenderTargetMipmap(bt))}T.setRenderTarget(yt,Pt,Bt),T.setClearColor(J,xt),de!==void 0&&(V.viewport=de),T.toneMapping=Qt}function da(A,k,Y){const V=k.isScene===!0?k.overrideMaterial:null;for(let X=0,bt=A.length;X<bt;X++){const Dt=A[X],{object:yt,geometry:Pt,group:Bt}=Dt;let Qt=Dt.material;Qt.allowOverride===!0&&V!==null&&(Qt=V),yt.layers.test(Y.layers)&&Ch(yt,k,Y,Pt,Qt,Bt)}}function Ch(A,k,Y,V,X,bt){N!==null&&X.isNodeMaterial&&N.setObject(A,X),A.onBeforeRender(T,k,Y,V,X,bt),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(T,k,Y,V,A,bt),X.transparent===!0&&X.side===Ee&&X.forceSinglePass===!1?(X.side=yn,X.needsUpdate=!0,T.renderBufferDirect(Y,k,V,X,A,bt),X.side=jn,X.needsUpdate=!0,T.renderBufferDirect(Y,k,V,X,A,bt),X.side=Ee):T.renderBufferDirect(Y,k,V,X,A,bt),A.onAfterRender(T,k,Y,V,X,bt)}function Rh(A){let k=0;for(const Y of A)Y.texture!==null&&k++;return k}function gr(A,k,Y){k.isScene!==!0&&(k=wt);const V=Tt.get(A),X=w.state.lights,bt=w.state.shadowsArray,Dt=X.state.version,yt=et.getParameters(A,X.state,bt,k,Y,w.state.lightProbeGridArray),Pt=et.getProgramCacheKey(yt);let Bt=V.programs;V.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?k.environment:null,V.fog=k.fog;const Qt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;V.envMap=P.get(A.envMap||V.environment,Qt),V.envMapRotation=V.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,Bt===void 0&&(A.addEventListener("dispose",Se),Bt=new Map,V.programs=Bt,V.programVariants=new Map);let de=Bt.get(Pt);if(de!==void 0){if(V.currentProgram===de&&V.lightsStateVersion===Dt)return Lh(A,yt),de}else yt.uniforms=et.getUniforms(A),N!==null&&A.isNodeMaterial&&N.build(A,Y,yt),A.onBeforeCompile(yt,T),de=et.acquireProgram(yt,Pt),Bt.set(Pt,de),V.uniforms=yt.uniforms;const Ft=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ft.clippingPlanes=j.uniform),Lh(A,yt),V.needsLights=vp(A),V.lightsStateVersion=Dt,V.needsLights&&(Ft.ambientLightColor.value=X.state.ambient,Ft.lightProbe.value=X.state.probe,Ft.sunLights.value=X.state.sun,Ft.sunLightShadows.value=X.state.sunShadow,Ft.directionalLights.value=X.state.directional,Ft.directionalLightShadows.value=X.state.directionalShadow,Ft.spotLights.value=X.state.spot,Ft.spotLightShadows.value=X.state.spotShadow,Ft.rectAreaLights.value=X.state.rectArea,Ft.ltc_1.value=X.state.rectAreaLTC1,Ft.ltc_2.value=X.state.rectAreaLTC2,Ft.pointLights.value=X.state.point,Ft.pointLightShadows.value=X.state.pointShadow,Ft.hemisphereLights.value=X.state.hemi,Ft.sunShadowMatrix.value=X.state.sunShadowMatrix,Ft.sunShadowCascade.value=X.state.sunShadowCascade,Ft.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ft.spotLightMatrix.value=X.state.spotLightMatrix,Ft.spotLightMap.value=X.state.spotLightMap,Ft.pointShadowMatrix.value=X.state.pointShadowMatrix),V.numLightProbeGrids=Rh(w.state.lightProbeGridArray),V.currentProgram=de,V.uniformsList=null,de}function mp(A,k,Y,V,X){const bt=Tt.get(A),Dt=bt.currentProgram.id+","+V+","+X;let yt=bt.programVariants.get(Dt);return yt===void 0?(yt=gr(A,k,Y),bt.programVariants.set(Dt,yt)):(bt.currentProgram=yt,bt.uniformsList=null,bt.outputColorSpace=V,bt.toneMapping=X),yt}function Ph(A){if(A.uniformsList===null){const k=A.currentProgram.getUniforms();A.uniformsList=so.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function Lh(A,k){const Y=Tt.get(A);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.batchingColor=k.batchingColor,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.instancingMorph=k.instancingMorph,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}function gp(A,k,Y,V,X){k.isScene!==!0&&(k=wt),Ut.resetTextureUnits();const bt=k.fog,Dt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?k.environment:null,yt=st===null?T.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:pe.workingColorSpace,Pt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Bt=P.get(V.envMap||Dt,Pt),Qt=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,de=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ft=!!Y.morphAttributes.position,ue=!!Y.morphAttributes.normal,Be=!!Y.morphAttributes.color;let Ie=yi;V.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Ie=T.toneMapping);const Le=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,an=Le!==void 0?Le.length:0,kt=Tt.get(V),dn=w.state.lights;if(Re===!0&&(Te===!0||A!==tt)){const Fe=A===tt&&V.id===$;j.setState(V,A,Fe)}let ye=!1,Zi=!1;V.version===kt.__version?kt.needsLights&&kt.lightsStateVersion!==dn.state.version||X.isBatchedMesh&&kt.batching===!1||!X.isBatchedMesh&&kt.batching===!0||X.isBatchedMesh&&kt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&kt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&kt.instancing===!1||!X.isInstancedMesh&&kt.instancing===!0||X.isSkinnedMesh&&kt.skinning===!1||!X.isSkinnedMesh&&kt.skinning===!0||X.isInstancedMesh&&kt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&kt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&kt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&kt.instancingMorph===!1&&X.morphTexture!==null||kt.envMap!==Bt||V.fog===!0&&kt.fog!==bt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==j.numPlanes||kt.numIntersection!==j.numIntersection)||kt.vertexAlphas!==Qt||kt.vertexTangents!==de||kt.morphTargets!==Ft||kt.morphNormals!==ue||kt.morphColors!==Be||kt.morphTargetsCount!==an||kt.numLightProbeGrids!==Rh(w.state.lightProbeGridArray)?ye=!0:(kt.outputColorSpace!==yt||kt.toneMapping!==Ie)&&(Zi=!0):(ye=!0,kt.__version=V.version);let on=kt.currentProgram;(ye===!0||Zi===!0)&&(on=Zi===!0?mp(V,k,X,yt,Ie):gr(V,k,X),N&&V.isNodeMaterial&&N.onUpdateProgram(V,on,kt));let ua=!1,Ai=!1,Ki=!1;const ge=on.getUniforms(),Qe=kt.uniforms;if(dt.useProgram(on.program)&&(ua=!0,Ai=!0,Ki=!0),V.id!==$&&($=V.id,Ai=!0),ua||tt!==A){dt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ge.setValue(D,"projectionMatrix",A.projectionMatrix),ge.setValue(D,"viewMatrix",A.matrixWorldInverse);const $e=ge.map.cameraPosition;$e!==void 0&&$e.setValue(D,Je.setFromMatrixPosition(A.matrixWorld)),se.logarithmicDepthBuffer&&ge.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ge.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),tt!==A&&(tt=A,Ai=!0,Ki=!0)}if(kt.needsLights&&(dn.state.sunShadowMap.length>0&&ge.setValue(D,"sunShadowMap",dn.state.sunShadowMap,Ut),dn.state.directionalShadowMap.length>0&&ge.setValue(D,"directionalShadowMap",dn.state.directionalShadowMap,Ut),dn.state.spotShadowMap.length>0&&ge.setValue(D,"spotShadowMap",dn.state.spotShadowMap,Ut),dn.state.pointShadowMap.length>0&&ge.setValue(D,"pointShadowMap",dn.state.pointShadowMap,Ut)),X.isSkinnedMesh){ge.setOptional(D,X,"bindMatrix"),ge.setOptional(D,X,"bindMatrixInverse");const Fe=X.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),ge.setValue(D,"boneTexture",Fe.boneTexture,Ut))}X.isBatchedMesh&&(ge.setOptional(D,X,"batchingTexture"),ge.setValue(D,"batchingTexture",X._matricesTexture,Ut),ge.setOptional(D,X,"batchingIdTexture"),ge.setValue(D,"batchingIdTexture",X._indirectTexture,Ut),ge.setOptional(D,X,"batchingColorTexture"),X._colorsTexture!==null&&ge.setValue(D,"batchingColorTexture",X._colorsTexture,Ut));const Fn=Y.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&nt.update(X,Y,on),(Ai||kt.receiveShadow!==X.receiveShadow)&&(kt.receiveShadow=X.receiveShadow,ge.setValue(D,"receiveShadow",X.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&k.environment!==null&&(Qe.envMapIntensity.value=k.environmentIntensity),Qe.dfgLUT!==void 0&&(Qe.dfgLUT.value=lM()),Ai){if(ge.setValue(D,"toneMappingExposure",T.toneMappingExposure),kt.needsLights&&xp(Qe,Ki),bt&&V.fog===!0&&mt.refreshFogUniforms(Qe,bt),mt.refreshMaterialUniforms(Qe,V,gt,Gt,w.state.transmissionRenderTarget[A.id]),kt.needsLights&&kt.numLightProbeGrids>0){const Fe=M;let $e=0;for(const fi of w.state.lightProbeGridArray)fi.texture!==null&&(Fe.textures[$e]=fi.texture,Fe.min[$e]=fi.boundingBox.min,Fe.max[$e]=fi.boundingBox.max,Fe.resolution[$e]=fi.resolution,$e++);for(const fi in Fe)Fe[fi].length=$e;Qe.probesSH.value=Fe.textures,Qe.probesMin.value=Fe.min,Qe.probesMax.value=Fe.max,Qe.probesResolution.value=Fe.resolution}so.upload(D,Ph(kt),Qe,Ut)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(so.upload(D,Ph(kt),Qe,Ut),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ge.setValue(D,"center",X.center),ge.setValue(D,"modelViewMatrix",X.modelViewMatrix),ge.setValue(D,"normalMatrix",X.normalMatrix),ge.setValue(D,"modelMatrix",X.matrixWorld),V.uniformsGroups!==void 0){const Fe=V.uniformsGroups;for(let $e=0,fi=Fe.length;$e<fi;$e++){const Dh=Fe[$e];Wt.update(Dh,on),Wt.bind(Dh,on)}}return on}function xp(A,k){A.ambientLightColor.needsUpdate=k,A.lightProbe.needsUpdate=k,A.sunLights.needsUpdate=k,A.sunLightShadows.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function vp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return st},this.setRenderTargetTextures=function(A,k,Y){const V=Tt.get(A);V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Tt.get(A.texture).__webglTexture=k,Tt.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,k){const Y=Tt.get(A);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,Y=0){st=A,W=k,B=Y;let V=null,X=!1,bt=!1;if(A){const yt=Tt.get(A);if(yt.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(D.FRAMEBUFFER,yt.__webglFramebuffer),rt.copy(A.viewport),Lt.copy(A.scissor),Yt=A.scissorTest,dt.viewport(rt),dt.scissor(Lt),dt.setScissorTest(Yt),$=-1;return}else if(yt.__webglFramebuffer===void 0)Ut.setupRenderTarget(A);else if(yt.__hasExternalTextures)Ut.rebindTextures(A,Tt.get(A.texture).__webglTexture,Tt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Qt=A.depthTexture;if(yt.__boundDepthTexture!==Qt){if(Qt!==null&&Tt.has(Qt)&&(A.width!==Qt.image.width||A.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ut.setupDepthRenderbuffer(A)}}const Pt=A.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(bt=!0);const Bt=Tt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Bt[k])?V=Bt[k][Y]:V=Bt[k],X=!0):A.samples>0&&Ut.useMultisampledRTT(A)===!1?V=Tt.get(A).__webglMultisampledFramebuffer:Array.isArray(Bt)?V=Bt[Y]:V=Bt,rt.copy(A.viewport),Lt.copy(A.scissor),Yt=A.scissorTest}else rt.copy(Nt).multiplyScalar(gt).floor(),Lt.copy(ne).multiplyScalar(gt).floor(),Yt=ce;if(Y!==0&&(V=z),dt.bindFramebuffer(D.FRAMEBUFFER,V)&&dt.drawBuffers(A,V),dt.viewport(rt),dt.scissor(Lt),dt.setScissorTest(Yt),X){const yt=Tt.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+k,yt.__webglTexture,Y)}else if(bt){const yt=k;for(let Pt=0;Pt<A.textures.length;Pt++){const Bt=Tt.get(A.textures[Pt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Pt,Bt.__webglTexture,Y,yt)}}else if(A!==null&&Y!==0){const yt=Tt.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,yt.__webglTexture,Y)}$=-1};function Ih(A){const k=Tt.get(A);return(k.__readFormat!==A.format||k.__readType!==A.type)&&(k.__readFormat=A.format,k.__readType=A.type,k.__formatReadable=se.textureFormatReadable(A.format),k.__typeReadable=se.textureTypeReadable(A.type)),k}this.readRenderTargetPixels=function(A,k,Y,V,X,bt,Dt,yt=0){if(!(A&&A.isWebGLRenderTarget)){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Tt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Dt!==void 0&&(Pt=Pt[Dt],Array.isArray(Pt)&&(Pt=Pt[0])),Pt){dt.bindFramebuffer(D.FRAMEBUFFER,Pt);try{const Bt=A.textures[yt],Qt=Bt.format,de=Bt.type;A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+yt);const Ft=Ih(Bt);if(Ft.__formatReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ft.__typeReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-V&&Y>=0&&Y<=A.height-X&&D.readPixels(k,Y,V,X,pt.convert(Qt),pt.convert(de),bt)}finally{const Bt=st!==null?Tt.get(st).__webglFramebuffer:null;dt.bindFramebuffer(D.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(A,k,Y,V,X,bt,Dt,yt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Tt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Dt!==void 0&&(Pt=Pt[Dt],Array.isArray(Pt)&&(Pt=Pt[0])),Pt)if(k>=0&&k<=A.width-V&&Y>=0&&Y<=A.height-X){dt.bindFramebuffer(D.FRAMEBUFFER,Pt);const Bt=A.textures[yt],Qt=Bt.format,de=Bt.type;A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+yt);const Ft=Ih(Bt);if(Ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ue=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ue),D.bufferData(D.PIXEL_PACK_BUFFER,bt.byteLength,D.STREAM_READ),D.readPixels(k,Y,V,X,pt.convert(Qt),pt.convert(de),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);const Be=st!==null?Tt.get(st).__webglFramebuffer:null;dt.bindFramebuffer(D.FRAMEBUFFER,Be);const Ie=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await K0(D,Ie,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ue),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,bt),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(ue),D.deleteSync(Ie),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,k=null,Y=0){const V=Math.pow(2,-Y),X=Math.floor(A.image.width*V),bt=Math.floor(A.image.height*V),Dt=k!==null?k.x:0,yt=k!==null?k.y:0;Ut.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,Y,0,0,Dt,yt,X,bt),dt.unbindTexture()},this.copyTextureToTexture=function(A,k,Y=null,V=null,X=0,bt=0){let Dt,yt,Pt,Bt,Qt,de,Ft,ue,Be;const Ie=A.isCompressedTexture?A.mipmaps[bt]:A.image;if(Y!==null)Dt=Y.max.x-Y.min.x,yt=Y.max.y-Y.min.y,Pt=Y.isBox3?Y.max.z-Y.min.z:1,Bt=Y.min.x,Qt=Y.min.y,de=Y.isBox3?Y.min.z:0;else{const ge=Math.pow(2,-X);Dt=Math.floor(Ie.width*ge),yt=Math.floor(Ie.height*ge),A.isDataArrayTexture?Pt=Ie.depth:A.isData3DTexture?Pt=Math.floor(Ie.depth*ge):Pt=1,Bt=0,Qt=0,de=0}V!==null?(Ft=V.x,ue=V.y,Be=V.z):(Ft=0,ue=0,Be=0);const Le=pt.convert(k.format),an=pt.convert(k.type);let kt;k.isData3DTexture?(Ut.setTexture3D(k,0),kt=D.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ut.setTexture2DArray(k,0),kt=D.TEXTURE_2D_ARRAY):(Ut.setTexture2D(k,0),kt=D.TEXTURE_2D),dt.activeTexture(D.TEXTURE0),dt.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,k.flipY),dt.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),dt.pixelStorei(D.UNPACK_ALIGNMENT,k.unpackAlignment);const dn=dt.getParameter(D.UNPACK_ROW_LENGTH),ye=dt.getParameter(D.UNPACK_IMAGE_HEIGHT),Zi=dt.getParameter(D.UNPACK_SKIP_PIXELS),on=dt.getParameter(D.UNPACK_SKIP_ROWS),ua=dt.getParameter(D.UNPACK_SKIP_IMAGES);dt.pixelStorei(D.UNPACK_ROW_LENGTH,Ie.width),dt.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ie.height),dt.pixelStorei(D.UNPACK_SKIP_PIXELS,Bt),dt.pixelStorei(D.UNPACK_SKIP_ROWS,Qt),dt.pixelStorei(D.UNPACK_SKIP_IMAGES,de);const Ai=A.isDataArrayTexture||A.isData3DTexture,Ki=k.isDataArrayTexture||k.isData3DTexture;if(A.isDepthTexture){const ge=Tt.get(A),Qe=Tt.get(k),Fn=Tt.get(ge.__renderTarget),Fe=Tt.get(Qe.__renderTarget);dt.bindFramebuffer(D.READ_FRAMEBUFFER,Fn.__webglFramebuffer),dt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let $e=0;$e<Pt;$e++)Ai&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Tt.get(A).__webglTexture,X,de+$e),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Tt.get(k).__webglTexture,bt,Be+$e)),D.blitFramebuffer(Bt,Qt,Bt+Dt,Qt+yt,Ft,ue,Ft+Dt,ue+yt,D.DEPTH_BUFFER_BIT,D.NEAREST);dt.bindFramebuffer(D.READ_FRAMEBUFFER,null),dt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(X!==0||A.isRenderTargetTexture||Tt.has(A)){const ge=Tt.get(A),Qe=Tt.get(k);dt.bindFramebuffer(D.READ_FRAMEBUFFER,I),dt.bindFramebuffer(D.DRAW_FRAMEBUFFER,G);for(let Fn=0;Fn<Pt;Fn++)Ai?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ge.__webglTexture,X,de+Fn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ge.__webglTexture,X),Ki?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Qe.__webglTexture,bt,Be+Fn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Qe.__webglTexture,bt),X!==0?D.blitFramebuffer(Bt,Qt,Bt+Dt,Qt+yt,Ft,ue,Ft+Dt,ue+yt,D.COLOR_BUFFER_BIT,D.NEAREST):Ki?D.copyTexSubImage3D(kt,bt,Ft,ue,Be+Fn,Bt,Qt,Dt,yt):D.copyTexSubImage2D(kt,bt,Ft,ue,Bt,Qt,Dt,yt);dt.bindFramebuffer(D.READ_FRAMEBUFFER,null),dt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Ki?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(kt,bt,Ft,ue,Be,Dt,yt,Pt,Le,an,Ie.data):k.isCompressedArrayTexture?D.compressedTexSubImage3D(kt,bt,Ft,ue,Be,Dt,yt,Pt,Le,Ie.data):D.texSubImage3D(kt,bt,Ft,ue,Be,Dt,yt,Pt,Le,an,Ie):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,bt,Ft,ue,Dt,yt,Le,an,Ie.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,bt,Ft,ue,Ie.width,Ie.height,Le,Ie.data):D.texSubImage2D(D.TEXTURE_2D,bt,Ft,ue,Dt,yt,Le,an,Ie);dt.pixelStorei(D.UNPACK_ROW_LENGTH,dn),dt.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ye),dt.pixelStorei(D.UNPACK_SKIP_PIXELS,Zi),dt.pixelStorei(D.UNPACK_SKIP_ROWS,on),dt.pixelStorei(D.UNPACK_SKIP_IMAGES,ua),bt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&D.generateMipmap(kt),dt.unbindTexture()},this.initRenderTarget=function(A){Tt.get(A).__webglFramebuffer===void 0&&Ut.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ut.setTextureCube(A,0):A.isData3DTexture?Ut.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ut.setTexture2DArray(A,0):Ut.setTexture2D(A,0),dt.unbindTexture()},this.resetState=function(){W=0,B=0,st=null,dt.reset(),vt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}}function qf(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ae;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){const d=i[h];let u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0;const d=[];for(let u=0;u<i.length;++u){const f=i[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(const h in r){const d=eu(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in a){const d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][u]);const p=eu(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function eu(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new He(a,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const d=l/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){const _=h.getComponent(u,p);o.setComponent(u+d,p,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}function Yf(i,t=new Set){var r,a;const e=[];i.traverse(o=>{o.children.length&&e.push(o)});const n=()=>{let o=0,l=0;return i.traverse(c=>{var d;if(!c.isMesh||!c.geometry)return;o++;const h=c.geometry;l+=h.index?h.index.count/3:(((d=h.attributes.position)==null?void 0:d.count)||0)/3}),{meshes:o,tris:Math.round(l)}},s=n();for(let o=e.length-1;o>=0;o--){const l=e[o],c=new Map;for(const h of l.children){if(!h.isMesh||h.isInstancedMesh||h.children.length||t.has(h)||Array.isArray(h.material)||!((a=(r=h.geometry)==null?void 0:r.attributes)!=null&&a.position))continue;let d=c.get(h.material);d||c.set(h.material,d=[]),d.push(h)}for(const[h,d]of c){if(d.length<2)continue;const u=[];for(const _ of d){_.updateMatrix();const m=_.geometry.index?_.geometry.toNonIndexed():_.geometry.clone();m.applyMatrix4(_.matrix),m.attributes.normal||m.computeVertexNormals(),m.attributes.uv||m.setAttribute("uv",new He(new Float32Array(m.attributes.position.count*2),2));for(const g of Object.keys(m.attributes))g!=="position"&&g!=="normal"&&g!=="uv"&&m.deleteAttribute(g);u.push(m)}const f=qf(u,!1);if(u.forEach(_=>_.dispose()),!f)continue;f.computeBoundingSphere();const p=new F(f,h);p.renderOrder=d[0].renderOrder;for(const _ of d)l.remove(_);l.add(p)}}return{before:s,after:n()}}const Br={fire:{body:3805712,crest:9054738,belly:16742958,glow:16731402,eye:16757575,horn:16767408,membrane:12071450,metal:.18,rough:.5,aura:16747068,trim:16756838,vein:16734738},ice:{body:12446203,crest:8835048,belly:15399679,glow:6740223,eye:8382719,horn:14677759,membrane:13497087,metal:.1,rough:.18,aura:9430783,trim:11136255,vein:6740223},thunder:{body:2760530,crest:4928399,belly:11046143,glow:9067775,eye:13215487,horn:15787775,membrane:8019199,metal:.3,rough:.4,aura:12291327,trim:14204159,vein:10120191},forest:{body:2046492,crest:4156207,belly:10933118,glow:9429098,eye:14090127,horn:13624224,membrane:7315274,metal:.08,rough:.72,aura:10933118,trim:14217384,vein:9429098},gold:{body:8014352,crest:16761405,belly:16770979,glow:16756766,eye:16765788,horn:16773304,membrane:16766826,metal:.95,rough:.24,aura:16765788,trim:16771494,vein:16761405},diamond:{body:1316143,crest:3092324,belly:14676991,glow:11136255,eye:16748512,horn:16777215,membrane:13235711,metal:.6,rough:.14,aura:14676991,trim:16777215,vein:10478847},white:{body:15918802,crest:14470067,belly:16775920,glow:16770754,eye:16766874,horn:16774886,membrane:16775404,metal:.12,rough:.45,aura:16770754,trim:16774108,vein:16767400},spotted:{body:3123354,crest:1933175,belly:11071712,glow:7336148,eye:10483164,horn:14286838,membrane:9431256,metal:.22,rough:.4,aura:10483164,trim:14286838,vein:7336148}};function Wa(i){return Br[i]||Br.white}const hM={common:0,rare:1,epic:2,legendary:3};function qs(i,t,e,n=16,s=8){const r=new Sf(i.map(f=>new O(...f))),a=r.computeFrenetFrames(n,!1),o=[],l=[],c=[],h=new O,d=new O;for(let f=0;f<=n;f++){const p=f/n;r.getPoint(p,h);const _=t+(e-t)*p,m=a.normals[Math.min(f,a.normals.length-1)],g=a.binormals[Math.min(f,a.binormals.length-1)];for(let x=0;x<=s;x++){const y=x/s*Math.PI*2;d.set(Math.cos(y)*m.x+Math.sin(y)*g.x,Math.cos(y)*m.y+Math.sin(y)*g.y,Math.cos(y)*m.z+Math.sin(y)*g.z).normalize(),o.push(h.x+d.x*_,h.y+d.y*_,h.z+d.z*_),l.push(d.x,d.y,d.z)}}for(let f=0;f<n;f++)for(let p=0;p<s;p++){const _=f*(s+1)+p,m=_+s+1;c.push(_,m,_+1,m,m+1,_+1)}const u=new Ae;return u.setAttribute("position",new ie(o,3)),u.setAttribute("normal",new ie(l,3)),u.setIndex(c),u}function gn(i,t={}){var e,n,s,r,a,o;return new Ht({color:i,flatShading:t.flat!==!1,metalness:(e=t.metal)!=null?e:.2,roughness:(n=t.rough)!=null?n:.5,emissive:(s=t.emissive)!=null?s:0,emissiveIntensity:(r=t.emissiveIntensity)!=null?r:.6,transparent:!!t.transparent,opacity:(a=t.opacity)!=null?a:1,side:(o=t.side)!=null?o:jn,depthWrite:t.depthWrite!==!1})}function Xa(i,t){const e=new Tf(i.map(([r,a])=>new Et(r,a))),n=new th(e,8),s=new F(n,t);return s.rotation.x=-Math.PI/2,s}function nu(i,t,e){const n=new le,s=.35+e*.24,r=gn(t.membrane,{flat:!1,metal:t.metal*.6,rough:t.rough,emissive:t.glow,emissiveIntensity:.12+e*.1,transparent:!0,opacity:.94,side:Ee}),a=gn(t.horn,{metal:.25,rough:.45,emissive:t.glow,emissiveIntensity:.1}),o=(d,u,f=.028)=>{const p=new O(u[0]-d[0],u[1]-d[1],u[2]-d[2]),_=p.length(),m=new vs(f*.55,f,_,6),g=new F(m,a);return g.position.set((d[0]+u[0])/2,(d[1]+u[1])/2,(d[2]+u[2])/2),g.quaternion.setFromUnitVectors(new O(0,1,0),p.normalize()),n.add(g),g};if(i==="ice"||i==="diamond"){const d=gn(i==="ice"?14219007:16777215,{metal:.5,rough:.08,emissive:t.glow,emissiveIntensity:.35+e*.12,transparent:!0,opacity:.92}),u=[[1.15,.1,-.16,.36],[.95,.24,-.42,.29],[.78,.02,-.66,.24],[.5,.36,-.5,.18]];for(const[f,p,_,m]of u){const g=new _n(m,f,4,1),x=new F(g,d);x.position.set(f*.48,p+.1,_*.5),x.rotation.z=-Math.PI/2+.22,x.rotation.x=_*.9,x.rotation.y=Math.PI/4,n.add(x)}return o([.05,.1,0],[.85,.16,-.18],.035),n}if(i==="forest"){const d=gn(t.membrane,{flat:!1,rough:.62,metal:.05,emissive:t.glow,emissiveIntensity:.16,side:Ee});for(const[u,f]of[[0,1.05,.46,.2],[-.34,.92,.38,.16],[.34,.86,.34,.14]].entries()){const[p,_,m,g]=f,x=Xa([[0,0],[_*.45,m],[_,.02],[_*.45,-m]],d);x.position.set(.06,g+.12+u*.02,p),x.rotation.z=-.06*u,n.add(x),o([.02,g+.12,p],[_*.92,g+.14,p],.018)}return n}if(i==="white"||i==="gold"){const d=gn(i==="gold"?16769162:t.membrane,{flat:!1,metal:i==="gold"?.85:.1,rough:i==="gold"?.3:.55,emissive:t.glow,emissiveIntensity:.16+e*.08,side:Ee});for(let u=0;u<6;u++){const f=.55+u*.14,p=Xa([[0,0],[f*.5,.17],[f,.05],[f*.5,-.15]],d);p.position.set(.05,.14+u*.035,-.05-u*.1),p.rotation.z=-.12+u*.1,p.rotation.y=-.12*u,n.add(p)}return o([.02,.12,0],[.95,.3,-.42],.03),n}if(i==="spotted"){const d=Xa([[0,0],[.55,.36],[1.05,.2],[1,-.28],[.5,-.4],[.06,-.16]],r);d.position.set(.04,.12,-.06),n.add(d);const u=gn(16777215,{emissive:t.glow,emissiveIntensity:.9,rough:.3}),f=[[.4,-.02],[.62,.16],[.78,-.16],[.9,.04]];for(const[p,_]of f){const m=new F(new hn(.045,6,5),u);m.position.set(p,.2,_-.02),n.add(m)}return o([.03,.14,0],[.92,.2,-.08],.03),n}const l=i==="thunder"?.06:.03,c=Xa([[0,0],[.3,-.18],[.82,-.2],[1.32,-.04],[1.16,.24+l],[1.24,.46+l],[.96,.36],[1,.66+l],[.72,.5],[.74,.82+l],[.46,.6],[.4,.9+l],[.16,.62],[.02,.68]],r);c.position.set(.02,.12,-.02),n.add(c),o([.02,.12,0],[.46,.12,-.14]),o([.46,.12,-.14],[1.3,.12,-.04],.022),o([.46,.12,-.14],[.72,.1,.5],.016),o([.02,.12,0],[.16,.1,.62],.02);const h=new F(new _n(.055,.22,5),gn(t.trim,{emissive:t.glow,emissiveIntensity:.7+s*.4,metal:.6,rough:.2}));return h.position.set(1.34,.16,-.04),h.rotation.z=-Math.PI/2+.3,n.add(h),n}function dM(i,t,e,n){const s=new le,r=gn(t.horn,{metal:i==="gold"?.9:.25,rough:i==="gold"?.25:.42,emissive:t.glow,emissiveIntensity:i==="gold"?.2:.08+e*.05}),a=n;if(i==="forest")return s.add(new F(qs([[0,0,0],[a*.08,.16,-.04],[a*.14,.34,-.14]],.05,.022),r)),s.add(new F(qs([[a*.08,.16,-.04],[a*.2,.28,-.02],[a*.26,.38,.04]],.028,.008),r)),s.add(new F(qs([[a*.12,.26,-.1],[a*.05,.4,-.16],[a*.02,.5,-.24]],.022,.007),r)),s;if(i==="ice"||i==="diamond"){const l=[[0,.26,-.02,.075,.16],[a*.1,.2,-.08,.06,-.5],[a*.02,.18,-.14,.05,1]];for(const[c,h,d,u,f]of l){const p=new F(new _n(u,h,5),gn(i==="ice"?14677759:16777215,{metal:.4,rough:.1,emissive:t.glow,emissiveIntensity:.4,transparent:!0,opacity:.95}));p.position.set(c,h*.4,d),p.rotation.z=f*.4+a*.25,p.rotation.x=-.3,s.add(p)}return s}if(i==="thunder"){const l=[[0,0,0],[a*.1,.14,-.02],[a*.02,.24,-.1],[a*.16,.36,-.14],[a*.06,.46,-.22]];return s.add(new F(qs(l,.06,.006,18,6),r)),s}if(i==="gold"){const l=new F(new _n(.09,.3,6),r);l.position.set(a*.09,.2,0),l.rotation.z=a*.25,s.add(l);const c=new F(new Vn(.045,0),gn(16731501,{emissive:16723285,emissiveIntensity:1.2,metal:.8,rough:.15}));return c.position.set(a*.09,.12,.05),s.add(c),s}if(i==="spotted"){const l=new F(new rr(.06,.1,4,8),r);return l.position.set(a*.11,.1,-.02),l.rotation.z=a*.3,s.add(l),s}const o=[[0,0,0],[a*.1,.16,-.05],[a*.18,.3,-.18],[a*.2,.36,-.34]];return s.add(new F(qs(o,.07,.008,18,7),r)),s}function uM(i,t={}){var wt;const e=wi(i),n=Wa(e),s=hM[i.rarity]||0,r=(si[`wings:${i.parts.wings}`]||{}).element||e,a=(si[`horns:${i.parts.horns}`]||{}).element||e,o=(si[`eyes:${i.parts.eyes}`]||{}).element||e,l=(si[`acc:${i.parts.acc}`]||{}).element||e,c=(si[`bg:${i.parts.bg}`]||{}).element||e,h=new le,d=new le;h.add(d);const u=((wt=t.scale)!=null?wt:1)*(.98+s*.06);h.scale.setScalar(u);const f=gn(n.body,{metal:n.metal+s*.04,rough:n.rough,emissive:n.vein,emissiveIntensity:.06+s*.05}),p=gn(n.crest,{metal:n.metal*.8,rough:n.rough*.9,emissive:n.glow,emissiveIntensity:.1+s*.06}),_=gn(n.belly,{metal:n.metal*.4,rough:Math.max(.2,n.rough*.8),emissive:n.glow,emissiveIntensity:.12+s*.08}),m=new F(new hn(.38,14,10),f);m.scale.set(.72,.82,1.28),m.position.set(0,.97,-.1),d.add(m);const g=new F(new hn(.33,12,9),f);g.scale.set(.76,.84,.94),g.position.set(0,.9,-.54),d.add(g);const x=new F(new hn(.29,12,9),f);x.scale.set(1.02,1,.92),x.position.set(0,1.08,.26),d.add(x);const y=new F(new hn(.24,12,9),_);y.scale.set(.66,.92,.28),y.position.set(0,.84,.3),d.add(y);for(let ot=0;ot<3;ot++){const ut=new F(new Ce(.26-ot*.05,.03,.08),p);ut.position.set(0,.72+ot*.12,.34-ot*.02),ut.rotation.x=.3,d.add(ut)}for(let ot=0;ot<5;ot++){const ut=new F(new _n(.05-ot*.005,.2-ot*.02,5),p);ut.position.set(0,1.28-ot*.045,.02-ot*.18),ut.rotation.x=-.4-ot*.1,d.add(ut)}const M=gn(n.horn,{metal:.4,rough:.35}),b=[],w=(ot,ut,D)=>{const It=new le,zt=new F(new rr(.125,.2,4,8),f);zt.position.y=-.02,D||zt.scale.set(1.15,1,1.1),It.add(zt);const se=new F(new rr(.085,.24,4,8),f);se.position.set(0,-.26,D?.02:-.02),It.add(se);const dt=new F(new Ce(.17,.07,.24),f);dt.position.set(0,-.42,.06),It.add(dt);for(let Me=-1;Me<=1;Me++){const Tt=new F(new _n(.022,.08,4),M);Tt.position.set(Me*.055,-.43,.19),Tt.rotation.x=Math.PI/2.1,It.add(Tt)}return It.position.set(ot,.5,ut),It.rotation.z=ot>0?-.08:.08,d.add(It),b.push(It),It};w(.24,.26,!0),w(-.24,.26,!0),w(.28,-.42,!1),w(-.28,-.42,!1);const v=new F(qs([[0,1.16,.28],[0,1.36,.4],[0,1.52,.5]],.145,.095,10,9),f);d.add(v);const S=new le;S.position.set(0,1.66,.58),d.add(S);const C=new F(new hn(.165,12,10),f);C.scale.set(1,.95,1.15),S.add(C);for(const ot of[-1,1]){const ut=new F(new Ce(.1,.045,.14),p);ut.position.set(ot*.085,.085,.07),ut.rotation.z=ot*.3,ut.rotation.x=.1,S.add(ut)}const T=new F(new vs(.052,.082,.24,8),f);T.rotation.x=Math.PI/2,T.position.set(0,-.045,.18),S.add(T);const R=new F(new hn(.055,8,6),f);R.scale.set(1,.82,.8),R.position.set(0,-.045,.3),S.add(R);for(const ot of[-1,1]){const ut=new F(new hn(.016,5,4),new Zt({color:1182228}));ut.position.set(ot*.024,-.025,.335),S.add(ut)}const N=new F(new Ce(.1,.038,.2),_);N.position.set(0,-.1,.17),S.add(N);const z=new F(new Ce(.095,.012,.15),new Zt({color:1707288}));z.position.set(0,-.08,.19),S.add(z);for(const ot of[-1,1]){const ut=new F(new _n(.028,.13,4),p);ut.position.set(ot*.18,-.02,-.01),ut.rotation.z=ot*-1.5,ut.rotation.y=ot*.4,S.add(ut)}const I=Br[o]||n,G=new Ht({color:I.eye,emissive:I.eye,emissiveIntensity:2.4+s*.4,roughness:.15,metalness:.1,toneMapped:!1}),W=new Zt({color:656912,toneMapped:!1});for(const ot of[-1,1]){const ut=new F(new hn(.062,10,8),G);ut.position.set(ot*.105,.03,.095),ut.scale.set(.55,1,.85),ut.rotation.z=ot*.3,ut.rotation.y=ot*-.3,S.add(ut);const D=new F(new Ce(.013,.07,.02),W);D.position.set(ot*.128,.03,.115),D.rotation.z=ot*.3,S.add(D);const It=new cd(new wc({map:zr(),color:I.eye,blending:ee,transparent:!0,depthWrite:!1,opacity:.5,toneMapped:!1}));It.scale.setScalar(.3),It.position.set(ot*.12,.03,.12),S.add(It)}for(const ot of[-1,1]){const ut=dM(a,Wa(a),s,ot);ut.position.set(ot*.085,.085,-.05),ut.rotation.x=-.22,ut.scale.setScalar(.92),S.add(ut)}const B=new le,st=new le;B.rotation.x=-.26,st.rotation.x=-.26,B.position.set(-.27,1.05,.1),st.position.set(.27,1.05,.1),B.scale.setScalar(.76),st.scale.setScalar(.76);const $=nu(r,Wa(r),s);$.scale.x=-1,B.add($),st.add(nu(r,Wa(r),s)),d.add(B,st);const tt=[],rt=new le;rt.position.set(0,.84,-.74),d.add(rt);let Lt=rt,Yt=.12;for(let ot=0;ot<6;ot++){const ut=new le,D=.2-ot*.015,It=new F(new _n(Yt,D+.06,7),ot%2?p:f);It.rotation.x=Math.PI/2,It.position.z=-D/2-.02,ut.add(It);const zt=new F(new _n(.025,.09,4),p);zt.position.set(0,Yt*.85,-D*.5),zt.rotation.x=-.4,ut.add(zt),ut.position.z=ot===0?0:-.16,Lt.add(ut),Lt=ut,tt.push(ut),Yt*=.78}const J=new F(new _n(.085,.24,5),p);J.rotation.x=-Math.PI/2,J.position.z=-.18,Lt.add(J);const xt=Br[l]||n,At=gn(s>=2?16769162:xt.trim,{metal:.9,rough:.28,emissive:xt.glow,emissiveIntensity:.3}),Gt=new F(new lr(.18,.03,6,18),At);Gt.position.set(0,1.2,.34),Gt.rotation.x=Math.PI/2-.4,d.add(Gt);const gt=new F(new Vn(.075,0),new Ht({color:xt.trim,emissive:xt.glow,emissiveIntensity:1.3,metalness:.7,roughness:.15,toneMapped:!1}));gt.position.set(0,1.03,.46),d.add(gt);const Ot=new cd(new wc({map:zr(),color:xt.glow,blending:ee,transparent:!0,depthWrite:!1,opacity:.6,toneMapped:!1}));Ot.scale.setScalar(.34),Ot.position.copy(gt.position),d.add(Ot);const xe=new F(new lr(.66,.005,4,64),new Zt({color:(Br[c]||n).aura,transparent:!0,opacity:.3+s*.08,blending:ee,depthWrite:!1,toneMapped:!1}));xe.position.set(0,1.1,-.3),xe.rotation.x=-Math.PI/2+.22,d.add(xe);const Nt=new F(new aa(.62,.7,48),new Zt({color:fM(i.rarity),transparent:!0,opacity:.2+s*.1,blending:ee,side:Ee,depthWrite:!1,toneMapped:!1}));Nt.rotation.x=-Math.PI/2,Nt.position.y=.03,h.add(Nt);let ne=null,ce=null;if(t.aura!==!1){const ut=new Float32Array(210),D=new Float32Array(210);for(let se=0;se<70;se++)D[se*3]=Math.random()*Math.PI*2,D[se*3+1]=.5+Math.random()*1.5,D[se*3+2]=.4+Math.random()*.62,ut[se*3+1]=Math.random()*2;const It=new Ae;It.setAttribute("position",new He(ut,3));const zt=new Eo({size:.15+s*.015,map:zr(),color:n.aura,transparent:!0,depthWrite:!1,blending:ee,opacity:.9,sizeAttenuation:!0,toneMapped:!1});ne=new Jc(It,zt),ne.frustumCulled=!1,h.add(ne),ce={arr:ut,seeds:D,count:70,geo:It}}const jt=new Ne;jt.position.set(0,-.03,.34),S.add(jt);let te=Math.random()*10,Re=0;const Te={moving:0,hurt:0};function Pe(ot,ut={}){var Me;if(te+=ot,Te.moving+=(((Me=ut.moving)!=null?Me:0)-Te.moving)*Math.min(1,ot*8),ut.aim!==void 0){let Tt=ut.aim-h.rotation.y;for(;Tt>Math.PI;)Tt-=Math.PI*2;for(;Tt<-Math.PI;)Tt+=Math.PI*2;h.rotation.y+=Tt*Math.min(1,ot*12)}ut.hurt&&(Te.hurt=Math.min(1,Te.hurt+ut.hurt));const D=Te.moving,It=ut.haste||0,zt=7+D*5+It*6,se=.42+D*.26+It*.22;B.rotation.z=-(.3+Math.sin(te*zt)*se*.45),st.rotation.z=.3+Math.sin(te*zt)*se*.45,B.rotation.y=-(.16+Math.sin(te*zt+.6)*.07),st.rotation.y=.16+Math.sin(te*zt+.6)*.07,d.position.y=Math.sin(te*2.1)*.022+Math.abs(Math.sin(te*9))*.05*D,d.rotation.x=-D*.09+Math.sin(te*2.1)*.01,d.rotation.z=Math.sin(te*4.2)*.018*(.4+D),b.forEach((Tt,Ut)=>{Tt.rotation.x=Math.sin(te*12+(Ut%2?Math.PI:0))*.42*D}),tt.forEach((Tt,Ut)=>{Tt.rotation.y=Math.sin(te*3.2-Ut*.55)*(.1+D*.08)+(Ut===0?-(ut.turnLag||0):0),Tt.rotation.x=Math.sin(te*2.4-Ut*.4)*.04});let dt=0;if(ut.aim!==void 0){for(dt=ut.aim-h.rotation.y;dt>Math.PI;)dt-=Math.PI*2;for(;dt<-Math.PI;)dt+=Math.PI*2;dt=Math.max(-.45,Math.min(.45,dt))}if(S.rotation.y+=(dt*.55-S.rotation.y)*Math.min(1,ot*6),S.rotation.x=Math.sin(te*2.3)*.03,ut.attack&&(Re=1),Re>0){Re=Math.max(0,Re-ot*6);const Tt=Math.sin(Re*Math.PI);S.position.z=.64+Tt*.06,N.scale.y=1+Tt*2.2,N.position.y=-.105-Tt*.025}else S.position.z=.64,N.scale.y=1,N.position.y=-.105;if(Te.hurt>0&&(Te.hurt=Math.max(0,Te.hurt-ot*4),f.emissiveIntensity=.06+Te.hurt*1.5,f.emissive.setHex(Te.hurt>.02?16723789:n.vein)),xe.rotation.z+=ot*.5,xe.material.opacity=.16+Math.sin(te*2)*.05+s*.06,gt.rotation.y+=ot*1.4,Ot.material.opacity=.42+Math.sin(te*3)*.16,Nt.material.opacity=.14+Math.sin(te*1.7)*.05+s*.07,Nt.rotation.z+=ot*.25,ne){const Tt=ce.arr;for(let Ut=0;Ut<ce.count;Ut++){const P=ce.seeds[Ut*3],E=ce.seeds[Ut*3+1],H=ce.seeds[Ut*3+2],ht=.35+Ut%5*.06;let et=Tt[Ut*3+1]+ot*ht;et>E&&(et=.05),Tt[Ut*3+1]=et;const mt=P+te*(.5+Ut%3*.2);Tt[Ut*3]=Math.cos(mt)*(H+.12)*(.6+et*.35),Tt[Ut*3+2]=Math.sin(mt)*(H+.12)*(.6+et*.35)}ce.geo.attributes.position.needsUpdate=!0,ne.material.opacity=.55+Math.sin(te*2.4)*.15+It*.3}}function Je(){h.traverse(ot=>{ot.geometry&&ot.geometry.dispose(),ot.material&&(Array.isArray(ot.material)?ot.material:[ot.material]).forEach(D=>{D.map&&D.map.dispose&&D.map.dispose(),D.dispose()})})}const Ue=Yf(h,new Set([N,xe,gt,Nt]));return{group:h,update:Pe,dispose:Je,mouth:jt,headG:S,bodyG:d,state:Te,mergeReport:Ue}}function fM(i){return{common:11122895,rare:4180223,epic:11957247,legendary:16765517}[i]||11122895}function zr(){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25,"rgba(255,255,255,0.85)"),n.addColorStop(.55,"rgba(255,255,255,0.25)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64);const s=new _f(t);return s.needsUpdate=!0,s}function it(i,t){const e=new Xt(t),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)s[r*3]=e.r,s[r*3+1]=e.g,s[r*3+2]=e.b;return i.setAttribute("color",new He(s,3)),i}function we(i,t,e,n=.85){i.computeBoundingBox();const s=i.boundingBox,r=s.min.y,a=Math.max(1e-4,s.max.y-r),o=new Xt(t),l=new Xt(e),c=new Xt,h=i.attributes.position,d=h.count,u=new Float32Array(d*3);for(let f=0;f<d;f++){const p=Math.pow(Math.min(1,Math.max(0,(h.getY(f)-r)/a)),n);c.copy(l).lerp(o,p),u[f*3]=c.r,u[f*3+1]=c.g,u[f*3+2]=c.b}return i.setAttribute("color",new He(u,3)),i}function Un(i){const t=i.map(n=>(n.attributes.normal||n.computeVertexNormals(),n.deleteAttribute("uv"),n.index?n.toNonIndexed():n)),e=qf(t,!1);return e||console.error("[enemies3d] merge failed"),e}function q(i,{pos:t=[0,0,0],rot:e=[0,0,0],scale:n=[1,1,1]}={}){const s=new me,r=new gs().setFromEuler(new di(e[0],e[1],e[2]));return s.compose(new O(t[0],t[1],t[2]),r,new O(n[0],n[1],n[2])),i.applyMatrix4(s),i}const pM=.7,Vi=(i,t=4)=>Math.max(t,Math.round(i*pM)),Vt=(i,t,e)=>new Ce(i,t,e),lt=(i,t=10,e=8)=>new hn(i,Vi(t,6),Vi(e,5)),$t=(i,t,e=5)=>new _n(i,t,Vi(e,4)),Ge=(i,t,e=4,n=6)=>new rr(i,t,Vi(e,3),Vi(n,5)),Gr=(i,t=0)=>new or(i,t),pn=(i,t,e,n=8,s=1,r=!1)=>new vs(i,t,e,Vi(n,5),s,r),xn=(i,t,e=4,n=10,s=Math.PI*2)=>new lr(i,t,Vi(e,3),Vi(n,6),s);function mM(){const i=[],t=lt(.42,14,10);t.applyMatrix4(new me().makeScale(1,.82,1)),i.push(we(q(t,{pos:[0,.31,0]}),11141010,2783804));const e=lt(.45,14,6);return e.applyMatrix4(new me().makeScale(1,.3,1)),i.push(we(q(e,{pos:[0,.13,0]}),7659644,2056494)),Un(i)}function gM(){const i=[];i.push(we(q(lt(.18,10,8),{pos:[0,.27,0]}),10354566,3116869,1.5));for(let t=0;t<3;t++){const e=t*2.1;i.push(it(q(lt(.045,6,5),{pos:[Math.sin(e)*.09,.21+t*.06,Math.cos(e)*.09]}),15794140))}return Un(i)}function xM(){const i=[],t=lt(.075,8,6);t.applyMatrix4(new me().makeScale(1.5,.55,.9)),i.push(it(q(t,{pos:[-.15,.45,.32],rot:[.35,0,.3]}),16056304));for(let n=0;n<3;n++){const s=-.6+n*.6;i.push(it(q(lt(.045-n*.006,6,5),{pos:[Math.sin(s)*.31,.2+n*.08,Math.cos(s)*.31]}),15007702))}for(const n of[-1,1])i.push(it(q(lt(.095,8,6),{pos:[n*.145,.35,.345]}),16646141)),i.push(it(q(lt(.058,7,6),{pos:[n*.148,.345,.405]}),397578)),i.push(it(q(lt(.024,5,4),{pos:[n*.122,.382,.442]}),16777215));const e=lt(.055,8,6);e.applyMatrix4(new me().makeScale(1.3,.42,.32)),i.push(it(q(e,{pos:[0,.235,.395]}),997914));for(let n=0;n<4;n++){const s=-1.1+n*.72;i.push(it(q(lt(.07-n*.008,6,5),{pos:[Math.sin(s)*.36,.08,Math.cos(s)*.34]}),5882472))}return Un(i)}function vM(){const i=[];i.push(we(q(lt(.26,10,8),{pos:[0,.5,0],scale:[1,1.12,.86]}),9355861,4023591)),i.push(we(q(lt(.17,8,6),{pos:[0,.63,-.12]}),8368711,4023591)),i.push(we(q(lt(.24,11,9),{pos:[0,.86,.01],scale:[1,1.02,1]}),11065706,5541935)),i.push(it(q(Vt(.3,.055,.14),{pos:[0,.95,.13],rot:[.18,0,0]}),6529082)),i.push(it(q($t(.055,.14,5),{pos:[0,.86,.22],rot:[Math.PI/2.4,0,0]}),10930542));for(const t of[-1,1])i.push(it(q($t(.075,.36,4),{pos:[t*.26,.92,-.01],rot:[0,0,t*1.18]}),8629580)),i.push(it(q($t(.035,.22,4),{pos:[t*.27,.92,.03],rot:[0,0,t*1.18]}),5143086));for(const t of[-1,1])i.push(it(q(lt(.052,7,6),{pos:[t*.095,.9,.2]}),16769357)),i.push(it(q(lt(.026,6,5),{pos:[t*.095,.9,.235]}),2755082)),i.push(it(q($t(.016,.06,4),{pos:[t*.05,.79,.21],rot:[Math.PI,0,0]}),16774880));i.push(it(q(lt(.12,8,6),{pos:[.22,.64,.02],scale:[1,.8,1]}),9067051)),i.push(it(q(Vt(.32,.075,.25),{pos:[0,.37,0]}),5913114)),i.push(it(q(Vt(.07,.07,.02),{pos:[0,.37,.13]}),16765788)),i.push(it(q(Vt(.2,.17,.025),{pos:[0,.27,.13]}),9067051));for(const t of[-1,1])i.push(it(q(Ge(.055,.19,3,6),{pos:[t*.25,.53,.02],rot:[0,0,t*.42]}),7907398)),i.push(it(q(Ge(.06,.15,3,6),{pos:[t*.11,.19,0]}),5537839)),i.push(it(q(lt(.06,6,5),{pos:[t*.11,.09,.03],scale:[1.1,.7,1.3]}),4154662));return i.push(it(q(Vt(.035,.3,.014),{pos:[.33,.62,.11],rot:[0,0,-.38]}),14345714)),i.push(it(q(Vt(.11,.024,.026),{pos:[.27,.48,.11],rot:[0,0,-.38]}),7031338)),i.push(it(q(Vt(.03,.09,.03),{pos:[.25,.44,.11],rot:[0,0,-.38]}),4861976)),i.push(it(q(Vt(.012,.13,.02),{pos:[.355,.64,.12],rot:[0,0,-.38]}),10483164)),Un(i)}function _M(){const i=[];i.push(we(q(lt(.18,10,8),{pos:[0,.5,0],scale:[1,1.05,.95]}),9593040,3809116)),i.push(we(q(lt(.135,9,7),{pos:[0,.66,.02]}),11040992,4860528));for(const t of[-1,1])i.push(it(q($t(.055,.22,4),{pos:[t*.09,.79,-.01],rot:[0,0,t*.24]}),8015028)),i.push(it(q($t(.028,.13,4),{pos:[t*.09,.78,.01],rot:[0,0,t*.24]}),3808082));for(const t of[-1,1])i.push(it(q(lt(.038,6,5),{pos:[t*.058,.67,.115]}),16748480)),i.push(it(q(lt(.018,5,4),{pos:[t*.058,.67,.14]}),3473423)),i.push(it(q($t(.012,.05,4),{pos:[t*.03,.585,.13],rot:[Math.PI,0,0]}),16774376));for(const t of[-1,1]){const e=new Ae;e.setAttribute("position",new ie([0,0,0,t*.58,.12,-.06,t*.4,-.16,.06,0,0,0,t*.4,-.16,.06,t*.14,-.3,.05,0,0,0,t*.3,.22,.03,t*.58,.12,-.06],3)),e.computeVertexNormals(),i.push(we(q(e,{pos:[t*.11,.55,-.01]}),10514144,4924528))}for(const t of[-1,1])i.push(it(q(lt(.035,5,4),{pos:[t*.06,.36,.05]}),4860528));return Un(i)}function MM(){const i=[];i.push(it(q(Vt(.24,.1,.16),{pos:[0,.42,0]}),14209730));for(let n=0;n<3;n++){i.push(it(q(Vt(.055,.07,.05),{pos:[0,.47+n*.075,-.03]}),12564646));const s=xn(.135-n*.008,.021,4,10,Math.PI*1.15);i.push(it(q(s,{pos:[0,.5+n*.075,.01],rot:[Math.PI/2,0,-Math.PI*.075]}),15130832))}i.push(it(q(Vt(.38,.06,.14),{pos:[0,.74,0]}),14472902)),i.push(we(q(lt(.17,11,9),{pos:[0,.88,.02],scale:[.92,1,1.04]}),16184038,12433060)),i.push(it(q(Vt(.13,.06,.1),{pos:[0,.79,.11]}),14999504));for(const n of[-1,1])i.push(it(q(lt(.05,6,5),{pos:[n*.07,.885,.135]}),1182744)),i.push(it(q(lt(.03,5,4),{pos:[n*.07,.885,.16]}),6742271)),i.push(it(q(Vt(.03,.04,.02),{pos:[n*.035,.775,.155]}),16775920));const t=pn(.185,.19,.06,10);i.push(it(q(t,{pos:[0,.945,.01]}),6972536)),i.push(it(q(Vt(.05,.12,.04),{pos:[0,.89,.19]}),6051432)),i.push(it(q($t(.045,.1,4),{pos:[0,1,.01]}),8025232));for(const n of[-1,1])i.push(it(q(Ge(.036,.2,3,5),{pos:[n*.21,.55,.02],rot:[0,0,n*.28]}),14736073)),i.push(it(q(Ge(.042,.18,3,5),{pos:[n*.11,.22,0]}),14736073)),i.push(it(q(Vt(.09,.05,.09),{pos:[n*.11,.09,.02]}),7038037));const e=pn(.17,.17,.035,10);i.push(it(q(e,{pos:[-.31,.55,.1],rot:[Math.PI/2,0,.1]}),7031338)),i.push(it(q(lt(.055,6,5),{pos:[-.31,.55,.135],scale:[1,1,.6]}),10134452)),i.push(it(q(Vt(.045,.34,.016),{pos:[.33,.5,.1],rot:[0,0,-.34]}),11121862)),i.push(it(q(Vt(.13,.026,.03),{pos:[.28,.37,.1],rot:[0,0,-.34]}),7031338)),i.push(it(q(Vt(.03,.08,.03),{pos:[.27,.33,.1],rot:[0,0,-.34]}),4206620)),i.push(it(q(Vt(.012,.2,.018),{pos:[.35,.52,.108],rot:[0,0,-.34]}),10478847));for(const n of[-1,1]){const s=new Ae;s.setAttribute("position",new ie([0,0,0,n*.16,-.44,-.08,0,-.5,-.02],3)),s.computeVertexNormals(),i.push(it(q(s,{pos:[0,.72,-.09]}),3811914))}return Un(i)}function yM(){const i=[];i.push(we(q(Gr(.44,0),{pos:[0,.56,0],scale:[1.05,1.15,.9]}),7766170,3093570)),i.push(we(q(Gr(.19,0),{pos:[0,1,.04]}),9081772,3883088));for(const e of[-1,1])i.push(we(q(lt(.2,8,6),{pos:[e*.4,.83,0],scale:[1,.9,1]}),9147822,3883088)),i.push(we(q(pn(.1,.13,.42,6),{pos:[e*.46,.55,.02],rot:[.08,0,e*.14]}),7897754,3356742)),i.push(we(q(Gr(.16,0),{pos:[e*.5,.28,.04],scale:[1.1,.95,1.1]}),8555684,3093570)),i.push(we(q(Vt(.2,.24,.22),{pos:[e*.17,.14,0]}),7173772,2764346)),i.push(it(q(lt(.045,5,4),{pos:[e*.08,1.01,.17]}),16765788));i.push(it(q(lt(.14,8,6),{pos:[0,.58,.32],scale:[1.1,1,.6]}),16751164)),i.push(it(q(lt(.075,6,5),{pos:[0,.58,.37],scale:[1,.8,.5]}),16769184));const t=[[.02,.62,.33,.03,.26,Math.PI*.06],[-.14,.5,.3,.03,.22,Math.PI*.22],[.17,.46,.28,.028,.2,-Math.PI*.18],[0,.36,.26,.026,.2,Math.PI*.1]];for(const[e,n,s,r,a,o]of t)i.push(it(q(Vt(r,a,.03),{pos:[e,n,s],rot:[0,0,o]}),16742958));i.push(it(q(Vt(.02,.14,.03),{pos:[.42,.86,.1],rot:[0,0,.5]}),16747054)),i.push(it(q(Vt(.02,.12,.03),{pos:[-.44,.82,.08],rot:[0,0,-.4]}),16747054)),i.push(it(q(lt(.09,6,5),{pos:[.18,.92,.16],scale:[1.6,.4,1.2]}),4156218)),i.push(it(q(lt(.07,6,5),{pos:[-.2,.72,.24],scale:[1.3,.4,1]}),3496239));for(let e=0;e<3;e++){const n=e/3*Math.PI*2+.4;i.push(it(q($t(.07,.2,3),{pos:[Math.cos(n)*.55,1.1+Math.sin(e)*.08,Math.sin(n)*.35],rot:[Math.sin(n)*.6,n,Math.cos(n)*.5]}),9081772))}return Un(i)}function SM(){const i=[];i.push(we(q(lt(.2,10,8),{pos:[0,.4,0],scale:[1,1.06,.9]}),16742986,8002584)),i.push(it(q(lt(.11,8,6),{pos:[0,.36,.14],scale:[1,1.1,.6]}),16761962)),i.push(we(q(lt(.19,11,9),{pos:[0,.66,.02],scale:[1,.95,1]}),16747100,9053208));for(const t of[-1,1])i.push(it(q($t(.05,.22,5),{pos:[t*.12,.82,-.02],rot:[.3,0,t*.35]}),2759204)),i.push(it(q($t(.04,.14,4),{pos:[t*.19,.66,0],rot:[0,0,t*1.3]}),14178868)),i.push(it(q(lt(.045,7,6),{pos:[t*.075,.68,.16]}),16769357)),i.push(it(q(lt(.022,5,4),{pos:[t*.075,.68,.19]}),2754050)),i.push(it(q($t(.012,.045,4),{pos:[t*.035,.58,.16],rot:[Math.PI,0,0]}),16773858));for(const t of[-1,1]){const e=new Ae;e.setAttribute("position",new ie([0,0,0,t*.38,.16,-.04,t*.25,-.07,.04,0,0,0,t*.25,-.07,.04,t*.08,-.15,.03],3)),e.computeVertexNormals(),i.push(we(q(e,{pos:[t*.14,.5,-.06]}),14178884,6034452))}for(const t of[-1,1])i.push(it(q(Ge(.035,.16,3,5),{pos:[t*.2,.42,.03],rot:[0,0,t*.5]}),14704700)),i.push(it(q(lt(.05,6,5),{pos:[t*.26,.3,.08]}),11549220)),i.push(it(q(Ge(.04,.1,3,5),{pos:[t*.09,.12,0]}),9054748));return i.push(it(q(lt(.075,8,6),{pos:[.27,.34,.12]}),16754236)),i.push(it(q(lt(.04,6,5),{pos:[.27,.36,.16]}),16771232)),i.push(it(q($t(.04,.28,4),{pos:[0,.34,-.2],rot:[-1.1,0,0]}),12075564)),Un(i)}function bM(){const i=[];i.push(we(q(lt(.3,10,8),{pos:[0,.62,0],scale:[1.12,1,.86]}),8227418,3095076)),i.push(we(q(lt(.22,10,8),{pos:[0,.98,.03],scale:[1,.95,1]}),9740394,3819048)),i.push(it(q(Vt(.34,.08,.1),{pos:[0,1.04,.15],rot:[.15,0,0]}),6056506)),i.push(it(q(Vt(.26,.1,.16),{pos:[0,.86,.13]}),7305802));for(const t of[-1,1])i.push(it(q($t(.03,.12,4),{pos:[t*.09,.92,.16]}),16774366)),i.push(it(q(lt(.04,6,5),{pos:[t*.08,.99,.18]}),16734780)),i.push(it(q(lt(.018,5,4),{pos:[t*.08,.99,.2]}),1704962)),i.push(it(q($t(.05,.2,4),{pos:[t*.21,1,0],rot:[0,0,t*1.25]}),8227418));i.push(it(q($t(.05,.18,5),{pos:[0,1.2,0]}),1841684));for(const t of[-1,1])i.push(it(q(lt(.13,8,6),{pos:[t*.3,.82,0],scale:[1.1,.8,1]}),9075290)),i.push(it(q(Ge(.07,.24,3,6),{pos:[t*.34,.62,.02],rot:[0,0,t*.25]}),7305802)),i.push(it(q(lt(.09,6,5),{pos:[t*.38,.4,.05],scale:[1.1,.9,1.1]}),6056506)),i.push(it(q(Ge(.07,.2,3,6),{pos:[t*.12,.2,0]}),6056506)),i.push(it(q(lt(.07,6,5),{pos:[t*.12,.08,.04],scale:[1.1,.7,1.4]}),3818536));return i.push(it(q(Vt(.4,.08,.3),{pos:[0,.42,0]}),4861976)),i.push(it(q(Vt(.22,.2,.03),{pos:[0,.32,.15]}),7031338)),i.push(it(q(Vt(.05,.66,.05),{pos:[.46,.72,.12],rot:[0,0,-.2]}),7031338)),i.push(it(q(Vt(.26,.2,.05),{pos:[.56,1.02,.12],rot:[0,0,-.2]}),12108496)),i.push(it(q(Vt(.2,.16,.04),{pos:[.37,1,.12],rot:[0,0,-.2]}),9410985)),Un(i)}function wM(){const i=[];i.push(we(q($t(.24,.62,8),{pos:[0,.46,0],rot:[Math.PI,0,0]}),15268863,4165572)),i.push(it(q(lt(.15,9,7),{pos:[0,.52,0]}),10479871)),i.push(it(q(lt(.08,7,6),{pos:[0,.52,.02]}),16777215)),i.push(we(q(lt(.17,10,8),{pos:[0,.74,.01]}),15924735,7321816)),i.push(it(q(lt(.13,8,6),{pos:[0,.72,.06],scale:[1,1.05,.6]}),793648));for(const t of[-1,1])i.push(it(q(lt(.028,6,5),{pos:[t*.05,.74,.14]}),11990271)),i.push(it(q($t(.035,.18,4),{pos:[t*.1,.86,-.01],rot:[.2,0,t*.4]}),14678271)),i.push(it(q($t(.04,.2,4),{pos:[t*.18,.5,.03],rot:[0,0,t*1.4]}),12578559));for(let t=0;t<3;t++){const e=t/3*Math.PI*2;i.push(it(q(Gr(.06,0),{pos:[Math.cos(e)*.26,.42+Math.sin(t*2)*.12,Math.sin(e)*.26]}),14219519))}return Un(i)}function EM(){const i=[];i.push(we(q(lt(.26,10,8),{pos:[0,.44,0],scale:[1,.9,1.1]}),10130608,3025476)),i.push(we(q(lt(.18,10,8),{pos:[0,.66,.12]}),11248834,3485772)),i.push(it(q($t(.05,.16,4),{pos:[0,.64,.28],rot:[Math.PI/2.2,0,0]}),7301256));for(const t of[-1,1])i.push(it(q($t(.05,.24,4),{pos:[t*.1,.8,.04],rot:[-.2,0,t*.5]}),8024978)),i.push(it(q(Vt(.12,.05,.08),{pos:[t*.07,.72,.24],rot:[0,0,t*-.2]}),7301256)),i.push(it(q(lt(.035,6,5),{pos:[t*.06,.69,.25]}),16756813)),i.push(it(q($t(.012,.05,4),{pos:[t*.035,.6,.24],rot:[Math.PI,0,0]}),16773858)),i.push(it(q(Ge(.05,.2,3,5),{pos:[t*.17,.24,.1]}),8682908)),i.push(it(q(lt(.06,6,5),{pos:[t*.18,.1,.16],scale:[1,.7,1.3]}),6051444));for(const t of[-1,1]){const e=new Ae;e.setAttribute("position",new ie([0,0,0,t*.58,.22,-.08,t*.42,-.12,.04,0,0,0,t*.42,-.12,.04,t*.2,-.28,.02,0,0,0,t*.3,.26,-.02,t*.58,.22,-.08],3)),e.computeVertexNormals(),i.push(we(q(e,{pos:[t*.18,.55,-.08]}),10130608,3485772))}return i.push(it(q($t(.05,.4,4),{pos:[0,.34,-.28],rot:[-1.2,0,0]}),7301256)),Un(i)}function AM(){const i=[];i.push(we(q(Vt(.34,.34,.24),{pos:[0,.66,0]}),11844560,4870246)),i.push(it(q(Vt(.38,.08,.26),{pos:[0,.5,0]}),5594226)),i.push(it(q(Vt(.2,.12,.03),{pos:[0,.7,.13]}),16765788)),i.push(we(q(lt(.17,10,8),{pos:[0,.96,.01],scale:[1,1.05,1]}),13160418,4870246)),i.push(it(q(Vt(.26,.05,.08),{pos:[0,.94,.13]}),1316382)),i.push(it(q(Vt(.2,.018,.02),{pos:[0,.95,.17]}),16738890)),i.push(it(q(Vt(.05,.2,.05),{pos:[0,1.06,0],rot:[0,0,0]}),14178876));for(const s of[-1,1])i.push(we(q(lt(.11,8,6),{pos:[s*.24,.82,0],scale:[1.1,.8,1]}),13160418,4870246)),i.push(it(q(Ge(.055,.2,3,6),{pos:[s*.26,.62,.02]}),9410221)),i.push(it(q(Vt(.1,.09,.11),{pos:[s*.27,.46,.03]}),5594226)),i.push(it(q(Vt(.14,.3,.16),{pos:[s*.1,.22,0]}),9410221)),i.push(it(q(Vt(.15,.09,.22),{pos:[s*.1,.06,.03]}),5594226));i.push(it(q(Vt(.06,.42,.3),{pos:[-.38,.55,.06]}),4151946)),i.push(it(q(Vt(.02,.3,.2),{pos:[-.42,.55,.06]}),16765788)),i.push(it(q(Vt(.05,.5,.05),{pos:[.4,.62,.12],rot:[0,0,-.12]}),5916208)),i.push(it(q(Gr(.14,0),{pos:[.42,.94,.12]}),9410221));for(let s=0;s<4;s++){const r=s/4*Math.PI*2;i.push(it(q($t(.04,.12,4),{pos:[.42+Math.cos(r)*.13,.94+Math.sin(r)*.13,.12],rot:[0,0,-r]}),7041672))}return Un(i)}function TM(i){const t=new le,e=new Ht({color:16756838,emissive:16738834,emissiveIntensity:2.1,roughness:.35,metalness:.1,toneMapped:!1}),n=new Ht({color:2892856,roughness:.7,metalness:.3,flatShading:!0}),s=new Ht({color:7038072,roughness:.8,metalness:.15,flatShading:!0,emissive:1378836,emissiveIntensity:1}),r=new Ht({color:5985648,roughness:.42,metalness:.6,flatShading:!0}),a=new Ht({color:16765788,roughness:.22,metalness:.95});if(i==="goblin-king"){const l=new Ht({color:9091151,roughness:.62,metalness:.05,flatShading:!0}),c=new Ht({color:7313982,roughness:.66,flatShading:!0}),h=new F(lt(.7,14,10),l);h.scale.set(1,1.2,.9),h.position.y=1.2,t.add(h);const d=new F(lt(.45,12,9),new Ht({color:11061610,roughness:.7,flatShading:!0}));d.scale.set(1,1.05,.55),d.position.set(0,1.05,.42),t.add(d);const u=new F(lt(.5,14,10),new Ht({color:10406236,roughness:.58,flatShading:!0}));u.position.y=2,t.add(u);const f=new F(lt(.34,10,8),c);f.scale.set(1.1,.7,.9),f.position.set(0,1.74,.16),t.add(f);for(const M of[-1,1]){const b=new F($t(.16,.75,4),new Ht({color:8366410,flatShading:!0}));b.position.set(M*.55,2.08,-.02),b.rotation.z=M*1.05,b.rotation.x=-.2,t.add(b);const w=new F(lt(.095,8,6),e);w.position.set(M*.2,2.06,.4),t.add(w);const v=new F(new Ce(.26,.07,.1),c);v.position.set(M*.2,2.18,.36),v.rotation.z=M*-.22,t.add(v);const S=new F($t(.055,.24,4),new Ht({color:16774368,roughness:.4,flatShading:!0}));S.position.set(M*.14,1.66,.44),S.rotation.x=Math.PI,t.add(S);const C=new F(lt(.3,10,8),r);C.scale.set(1.1,.7,1.1),C.position.set(M*.72,1.62,0),t.add(C);const T=new F($t(.09,.34,4),s);T.position.set(M*.82,1.85,0),T.rotation.z=M*.35,t.add(T);const R=new F(Ge(.17,.55,4,6),l);R.position.set(M*.78,1.14,.05),R.rotation.z=M*.18,t.add(R);const N=new F(Ge(.2,.4,4,6),c);N.position.set(M*.28,.42,0),t.add(N)}const p=new F(pn(.42,.44,.14,12,1,!0),a);p.position.y=2.42,t.add(p);for(let M=0;M<8;M++){const b=M/8*Math.PI*2,w=new F($t(.075,.36,4),a);if(w.position.set(Math.cos(b)*.4,2.6,Math.sin(b)*.4),t.add(w),M%2===0){const v=new F(lt(.045,6,5),new Ht({color:16731540,emissive:13638238,emissiveIntensity:1.6,toneMapped:!1}));v.position.set(Math.cos(b)*.43,2.44,Math.sin(b)*.43),t.add(v)}}const _=new le;_.position.set(.82,1.55,.05),t.add(_);const m=new F(pn(.1,.17,1.6,6),new Ht({color:7031338,roughness:.8,flatShading:!0}));m.position.set(.23,-.33,.05),m.rotation.z=.55,_.add(m);const g=new F(new Ao(.28,0),s);g.position.set(.6,.23,.05),_.add(g);for(let M=0;M<5;M++){const b=M/5*Math.PI*2,w=new F($t(.06,.2,4),r);w.position.set(.6+Math.cos(b)*.22,.23+Math.sin(b)*.22,.05),w.rotation.z=-b,_.add(w)}const x=new F(new rn(1.25,1.5,1,3),new Ht({color:4857658,roughness:.9,side:Ee,flatShading:!0}));x.position.set(0,1.15,-.42),x.rotation.x=.1,t.add(x);const y=new F(xn(.95,.055,6,28),new Zt({color:16756813,transparent:!0,opacity:.55,blending:ee,depthWrite:!1,toneMapped:!1}));y.rotation.x=Math.PI/2,y.position.y=.1,t.add(y),t.userData.parts={clubArm:_,headClub:g,aura:y,head:u,body:h}}else if(i==="bone-knight"){const l=new F(new Ce(.95,1,.62),n);l.position.y=1.5,t.add(l);const c=new F(new Ce(.7,.5,.2),r);c.position.set(0,1.62,.32),t.add(c);for(let x=0;x<3;x++){const y=new F(new Ce(.32-x*.06,.05,.03),new Ht({color:6742271,emissive:3394815,emissiveIntensity:1.8,toneMapped:!1}));y.position.set(0,1.78-x*.14,.43),t.add(y)}const h=new F(lt(.42,14,10),new Ht({color:16184038,roughness:.45,flatShading:!0}));h.position.y=2.3,t.add(h);const d=new F(new Ce(.34,.16,.3),new Ht({color:14999504,roughness:.5,flatShading:!0}));d.position.set(0,2,.16),t.add(d);for(const x of[-1,1]){const y=new F(lt(.1,8,6),new Ht({color:10483199,emissive:3394815,emissiveIntensity:2.4,toneMapped:!1}));y.position.set(x*.16,2.34,.34),t.add(y);const M=new F(lt(.145,8,6),new Ht({color:656914,roughness:.9}));M.position.set(x*.16,2.34,.3),t.add(M);const b=new F($t(.1,.6,5),n);b.position.set(x*.33,2.6,-.02),b.rotation.z=x*.55,t.add(b);const w=new F(lt(.26,10,8),r);w.scale.set(1,.8,1.1),w.position.set(x*.66,1.92,0),t.add(w);const v=new F(Ge(.12,.5,4,6),n);v.position.set(x*.7,1.5,0),t.add(v);const S=new F(Ge(.15,.5,4,6),n);S.position.set(x*.24,.6,0),t.add(S);const C=new F(new Ce(.3,.16,.45),r);C.position.set(x*.24,.2,.06),t.add(C)}const u=new le;u.position.set(.68,1.62,.08),t.add(u);const f=new F(new Ce(.16,1.9,.07),new Ht({color:13161704,metalness:.9,roughness:.18}));f.position.set(.2,-.12,.1),f.rotation.z=-.22,u.add(f);const p=new F(new Ce(.03,1.8,.02),new Ht({color:10478847,emissive:3394815,emissiveIntensity:1.2,toneMapped:!1}));p.position.set(.26,-.12,.14),p.rotation.z=-.22,u.add(p);const _=new F(new Ce(.55,.1,.14),r);_.position.set(.02,-1,.06),_.rotation.z=-.22,u.add(_);const m=new F(xn(.85,.05,6,28),new Zt({color:6742271,transparent:!0,opacity:.6,blending:ee,depthWrite:!1,toneMapped:!1}));m.rotation.x=Math.PI/2,m.position.y=.9,t.add(m);const g=new F(new rn(1.45,1.7,1,3),new Ht({color:1911622,roughness:.95,side:Ee,flatShading:!0}));g.position.set(0,1.3,-.44),g.rotation.x=.1,t.add(g),t.userData.parts={aura:m,blade:f,swordArm:u,skull:h}}else if(i==="storm-wyvern"){const l=new Ht({color:5982854,roughness:.55,metalness:.25,flatShading:!0}),c=new Ht({color:3549784,roughness:.7,flatShading:!0}),h=new Ht({color:12574975,emissive:8019199,emissiveIntensity:2.2,toneMapped:!1}),d=new F(lt(.62,12,10),l);d.scale.set(.9,.85,1.7),d.position.y=1.7,t.add(d);for(let b=0;b<3;b++){const w=new F(lt(.42-b*.08,10,8),l);w.position.set(0,1.72+b*.12,.7+b*.34),t.add(w)}const u=new le;u.position.set(0,2.15,1.75),t.add(u);const f=new F(lt(.4,12,10),l);f.scale.set(.95,.85,1.25),u.add(f);const p=new F(new Ce(.34,.24,.5),c);p.position.set(0,-.06,.42),u.add(p);for(const b of[-1,1]){const w=new F($t(.1,.8,5),c);w.position.set(b*.26,.22,-.18),w.rotation.set(-.9,0,b*.4),u.add(w);const v=new F(lt(.075,7,6),h);v.position.set(b*.22,.08,.34),u.add(v);const S=new F($t(.035,.16,4),new Ht({color:16774374,flatShading:!0}));S.position.set(b*.13,-.2,.56),S.rotation.x=Math.PI,u.add(S)}const _=b=>{const w=new le;w.position.set(b*.5,1.95,.2),t.add(w);const v=new F(pn(.05,.07,1.5,4),c);v.rotation.z=b*Math.PI*.42,v.position.set(b*.62,.1,0),w.add(v);const S=new Ae;S.setAttribute("position",new ie([0,0,0,b*1.35,.35,-.2,b*1,-.35,.15,0,0,0,b*1,-.35,.15,b*.55,-.55,.1,0,0,0,b*.55,-.55,.1,b*.2,-.3,.05],3)),S.computeVertexNormals();const C=new F(S,new Ht({color:6969504,roughness:.6,side:Ee,flatShading:!0,transparent:!0,opacity:.92}));w.add(C);const T=new F($t(.06,.24,4),h);return T.position.set(b*1.36,.4,-.2),T.rotation.z=b*-.5,w.add(T),w},m=_(-1),g=_(1),x=new le;x.position.set(0,1.6,-1),t.add(x);for(let b=0;b<4;b++){const w=new F($t(.2-b*.035,.55,5),l);w.position.set(0,-b*.06,-b*.42),w.rotation.x=Math.PI/2,x.add(w)}const y=new F($t(.11,.5,4),h);y.position.set(0,0,-1.75),y.rotation.x=-Math.PI/2,x.add(y);for(let b=0;b<3;b++){const w=new F($t(.07,.3,4),h);w.position.set(0,2.25-b*.05,.5-b*.4),w.rotation.x=-.3,t.add(w)}const M=new F(xn(1.15,.05,6,30),new Zt({color:11570431,transparent:!0,opacity:.55,blending:ee,depthWrite:!1,toneMapped:!1}));M.rotation.x=Math.PI/2,M.position.y=.4,t.add(M),t.userData.parts={wingL:m,wingR:g,tail:x,head:u,aura:M}}else if(i==="frost-lich"){const l=new Ht({color:2375786,roughness:.75,metalness:.1,flatShading:!0}),c=new Ht({color:1319480,roughness:.85,flatShading:!0}),h=new Ht({color:10478847,emissive:3119824,emissiveIntensity:1.4,roughness:.2,metalness:.3,toneMapped:!1}),d=new F($t(.95,1.7,9),l);d.position.y=.85,t.add(d);const u=new F(pn(.98,1.05,.16,9),c);u.position.y=.08,t.add(u);const f=new F(new Ce(1.05,.12,.16),h);f.position.set(0,1.2,.42),t.add(f);const p=new F(lt(.42,12,8),c);p.scale.set(1.35,.5,.9),p.position.y=1.55,t.add(p);const _=new F($t(.4,.7,8),l);_.position.y=2,t.add(_);const m=new F(lt(.24,12,9),new Ht({color:15793151,roughness:.35,flatShading:!0}));m.position.set(0,1.93,.16),t.add(m);const g=new F(new Ce(.2,.1,.14),new Ht({color:13166836,flatShading:!0}));g.position.set(0,1.79,.24),t.add(g);for(const C of[-1,1]){const T=new F(lt(.06,7,6),h);T.position.set(C*.09,1.95,.33),t.add(T);const R=new F($t(.035,.22,4),h);R.position.set(C*.3,2.3,0),R.rotation.z=C*.5,t.add(R);const N=new F(Ge(.11,.5,4,6),l);N.position.set(C*.42,1.28,.05),N.rotation.z=C*.3,t.add(N);const z=new F(lt(.1,7,6),new Ht({color:14677247,flatShading:!0}));z.position.set(C*.5,.98,.16),t.add(z)}const x=new le;x.position.set(.52,1.5,.1),t.add(x);const y=new F(pn(.045,.055,2.1,6),c);y.position.set(.12,-.5,.1),y.rotation.z=-.14,x.add(y);const M=new F(new Vn(.26,0),h);M.position.set(.28,.6,.12),x.add(M);const b=new F(new Vn(.12,0),new Zt({color:16777215,toneMapped:!1}));b.position.set(.28,.6,.12),x.add(b);const w=[];for(let C=0;C<5;C++){const T=C/5*Math.PI*2,R=new F(new Vn(.16,0),h);R.position.set(Math.cos(T)*1.05,1.4+Math.sin(C*2)*.35,Math.sin(T)*1.05),t.add(R),w.push(R)}const v=new F(xn(1.25,.05,6,32),new Zt({color:9430783,transparent:!0,opacity:.5,blending:ee,depthWrite:!1,toneMapped:!1}));v.rotation.x=Math.PI/2,v.position.y=.1,t.add(v);const S=new F(new Cn(1.6,24),new Zt({color:5224152,transparent:!0,opacity:.18,blending:ee,depthWrite:!1,toneMapped:!1}));S.rotation.x=-Math.PI/2,S.position.y=.05,t.add(S),t.userData.parts={staffArm:x,crown:M,crownCore:b,shards:w,aura:v,pool:S}}else if(i==="abyss-hydra"){const l=new Ht({color:2062952,roughness:.58,metalness:.15,flatShading:!0}),c=new Ht({color:1002048,roughness:.74,flatShading:!0}),h=new Ht({color:8191968,emissive:1755290,emissiveIntensity:2.4,toneMapped:!1}),d=new F(lt(.9,14,11),l);d.scale.set(1.08,.66,1.24),d.position.y=.8,t.add(d);const u=new F(lt(.72,12,9),new Ht({color:3582096,roughness:.7,flatShading:!0}));u.scale.set(1.1,.6,.8),u.position.set(0,.6,.5),t.add(u);const f=(b,w,v)=>{const S=new le;S.position.set(b*v,.95,-.05),t.add(S);const C=new F(pn(.2,.32,1.75,7),l);C.position.set(b*.26,.78,.06),C.rotation.z=-b*.52,S.add(C);for(let I=0;I<3;I++){const G=new F($t(.09,.3,4),c);G.position.set(b*(.1+I*.06),.35+I*.34,-.06),G.rotation.x=-.35,S.add(G)}const T=new le;T.position.set(b*.66,1.6+w,.18),S.add(T);const R=new F(lt(.34,12,9),l);R.scale.set(.92,.88,1.3),T.add(R);const N=new F(Vt(.32,.2,.5),c);N.position.set(0,-.06,.4),T.add(N);const z=new F(Vt(.24,.1,.4),new Ht({color:14221298,roughness:.45,flatShading:!0}));z.position.set(0,-.2,.36),T.add(z);for(const I of[-1,1]){const G=new F(lt(.075,7,6),h);G.position.set(I*.18,.1,.26),T.add(G);const W=new F($t(.075,.42,5),c);W.position.set(I*.22,.3,-.16),W.rotation.set(-.9,0,I*.35),T.add(W)}for(let I=-1;I<=1;I++){const G=new F($t(.06,.42,4),h);G.position.set(I*.2,.2,-.24),G.rotation.set(-.55,0,I*.4),T.add(G)}return S},p=f(-1,.02,.78),_=f(1,.02,.78),m=f(0,.5,0);for(let b=0;b<5;b++){const w=new F($t(.13,.5-b*.04,4),h);w.position.set(0,1.42-b*.04,.3-b*.42),w.rotation.x=-.3,t.add(w)}const g=new le;g.position.set(0,.8,-1.05),t.add(g);for(let b=0;b<4;b++){const w=new F($t(.22-b*.04,.62,5),l);w.position.set(0,-.02-b*.05,-b*.44),w.rotation.x=-Math.PI/2.3,g.add(w)}const x=[];for(let b=0;b<6;b++){const w=b/6*Math.PI*2,v=new F(pn(.08,.16,1,5),c);v.position.set(Math.cos(w)*.95,.38,Math.sin(w)*.95),v.rotation.z=Math.cos(w)*.6,v.rotation.x=Math.sin(w)*.6,t.add(v),x.push(v)}const y=new F(xn(1.35,.07,6,30),new Zt({color:5232800,transparent:!0,opacity:.6,blending:ee,depthWrite:!1,toneMapped:!1}));y.rotation.x=Math.PI/2,y.position.y=.08,t.add(y);const M=new F(new Cn(2,24),new Zt({color:3123343,transparent:!0,opacity:.2,blending:ee,depthWrite:!1,toneMapped:!1}));M.rotation.x=-Math.PI/2,M.position.y=.05,t.add(M),t.userData.parts={neckL:p,neckR:_,neckC:m,tail:g,tentacles:x,aura:y,pool:M}}else if(i==="dune-scorpion"){const l=new Ht({color:13669701,roughness:.5,metalness:.3,flatShading:!0}),c=new Ht({color:9067042,roughness:.68,flatShading:!0}),h=new Ht({color:16773280,emissive:13666842,emissiveIntensity:2.2,toneMapped:!1}),d=new F(lt(.85,14,10),l);d.scale.set(1.3,.6,1.4),d.position.y=.8,t.add(d);for(let w=0;w<3;w++){const v=new F(Vt(1.25-w*.2,.18,.46),c);v.position.set(0,1.12+w*.03,.4-w*.36),v.rotation.x=.12,t.add(v)}const u=new F(Vt(.16,.1,1.5),h);u.position.set(0,1.18,-.1),t.add(u);for(const w of[-1,1]){const v=new F(lt(.085,7,6),h);v.position.set(w*.24,.96,.8),t.add(v)}const f=w=>{const v=new le;v.position.set(w*.78,.85,.5),t.add(v);const S=new F(Ge(.15,.62,3,6),l);S.position.set(w*.38,.02,.28),S.rotation.z=w*1,v.add(S);const C=new le;C.position.set(w*.74,-.02,.62),v.add(C);const T=new F(lt(.34,10,8),c);T.scale.set(1.2,.7,1.2),C.add(T);for(const R of[-1,1]){const N=new F($t(.11,.62,4),l);N.position.set(R*.2,.06,.38),N.rotation.set(Math.PI/2.1,0,R*.3),C.add(N);const z=new F($t(.05,.2,4),h);z.position.set(R*.24,.06,.66),z.rotation.set(Math.PI/2.1,0,R*.3),C.add(z)}return v},p=f(-1),_=f(1),m=new le;m.position.set(0,.98,-.85),t.add(m);let g=0,x=0;for(let w=0;w<6;w++){const v=new F(lt(.3-w*.03,9,7),w%2?c:l);g+=.34-w*.03,x-=.14-w*.02,v.position.set(0,g,x),m.add(v)}const y=new F($t(.2,.8,5),h);y.position.set(0,1.92,-.5),y.rotation.x=Math.PI*.66,m.add(y);for(const w of[-1,1])for(let v=0;v<3;v++){const S=new F(Ge(.08,.7,3,5),c);S.position.set(w*.85,.5,.55-v*.5),S.rotation.z=w*1,S.rotation.x=-.2+v*.18,t.add(S)}const M=new F(xn(1.3,.06,6,28),new Zt({color:16761962,transparent:!0,opacity:.55,blending:ee,depthWrite:!1,toneMapped:!1}));M.rotation.x=Math.PI/2,M.position.y=.07,t.add(M);const b=new F(new Cn(1.9,24),new Zt({color:14198880,transparent:!0,opacity:.22,blending:ee,depthWrite:!1,toneMapped:!1}));b.rotation.x=-Math.PI/2,b.position.y=.05,t.add(b),t.userData.parts={clawL:p,clawR:_,tail:m,aura:M,pool:b}}else if(i==="thunder-griffin"){const l=new Ht({color:9076656,roughness:.6,metalness:.15,flatShading:!0}),c=new Ht({color:5918848,roughness:.72,flatShading:!0}),h=new Ht({color:14209264,roughness:.45,flatShading:!0,side:Ee}),d=new Ht({color:14216447,emissive:6986495,emissiveIntensity:2.3,toneMapped:!1}),u=new F(lt(.86,14,10),l);u.scale.set(1,.9,1.45),u.position.y=1.45,t.add(u);const f=new F(lt(.5,12,9),h);f.scale.set(1,.85,.7),f.position.set(0,1.35,.65),t.add(f);const p=new le;p.position.set(0,2.15,1),t.add(p);const _=new F(lt(.36,12,9),h);_.scale.set(.95,.95,1.1),p.add(_);const m=new F($t(.15,.44,5),new Ht({color:16762957,roughness:.35,metalness:.4,flatShading:!0}));m.position.set(0,-.05,.5),m.rotation.x=Math.PI/2,p.add(m);for(const w of[-1,1]){const v=new F(lt(.07,7,6),d);v.position.set(w*.17,.1,.28),p.add(v);const S=new F($t(.07,.42,4),d);S.position.set(w*.2,.32,-.08),S.rotation.z=-w*.5,p.add(S)}const g=w=>{const v=new le;v.position.set(w*.5,1.9,.2),t.add(v);const S=new F(pn(.06,.09,1.5,4),c);S.position.set(w*.72,.1,.08),S.rotation.z=w*1.45,v.add(S);const C=new Ae;C.setAttribute("position",new ie([0,0,0,w*1.5,.16,.28,w*1.15,-.02,.95,0,0,0,w*1.15,-.02,.95,w*.6,-.02,1,0,0,0,w*.6,-.02,1,w*.18,0,.55],3)),C.computeVertexNormals(),v.add(new F(C,h));for(let T=0;T<4;T++){const R=new F($t(.05,.4,4),T===0?d:h);R.position.set(w*(1.28-T*.3),.06,.55+T*.16),R.rotation.set(Math.PI/2.1,0,w*-.5),v.add(R)}return v},x=g(-1),y=g(1);for(const w of[-1,1]){const v=new F(Ge(.11,.5,3,6),h);v.position.set(w*.38,.72,.85),t.add(v);for(let C=0;C<3;C++){const T=new F($t(.04,.2,4),new Ht({color:3024704,flatShading:!0}));T.position.set(w*.38+(C-1)*.11,.42,1.02),T.rotation.x=Math.PI,t.add(T)}const S=new F(Ge(.14,.55,3,6),c);S.position.set(w*.42,.7,-.55),t.add(S)}const M=new le;M.position.set(0,1.55,-1.2),t.add(M);for(let w=0;w<5;w++){const v=new F($t(.09,.7,4),d);v.position.set((w-2)*.12,-.1-Math.abs(w-2)*.05,-.3),v.rotation.x=-Math.PI/2.4,v.rotation.z=(w-2)*.12,M.add(v)}const b=new F(xn(1.15,.06,6,30),new Zt({color:10930431,transparent:!0,opacity:.55,blending:ee,depthWrite:!1,toneMapped:!1}));b.rotation.x=Math.PI/2,b.position.y=.08,t.add(b),t.userData.parts={wingL:x,wingR:y,head:p,tail:M,aura:b}}else if(i==="iron-titan"){const l=new Ht({color:6976648,roughness:.35,metalness:.85,flatShading:!0}),c=new Ht({color:3817552,roughness:.5,metalness:.7,flatShading:!0}),h=new Ht({color:16756813,emissive:16730650,emissiveIntensity:2.2,toneMapped:!1}),d=new F(Vt(1.35,1.3,.95),l);d.position.y=1.9,t.add(d);const u=new F(Vt(.9,.7,.14),c);u.position.set(0,1.98,.52),t.add(u);const f=new F(lt(.22,10,8),h);f.position.set(0,1.95,.6),t.add(f);const p=new F(xn(.36,.06,6,20),c);p.position.set(0,1.95,.6),t.add(p);const _=new F(Vt(.62,.5,.58),l);_.position.y=2.86,t.add(_);const m=new F(Vt(.46,.1,.06),h);m.position.set(0,2.9,.31),t.add(m);const g=new F(Vt(.1,.46,.5),c);g.position.set(0,3.2,-.05),t.add(g);const x=v=>{const S=new le;S.position.set(v*.95,2.28,.02),t.add(S);const C=new F(Vt(.5,.5,.66),c);C.position.set(v*.08,.02,0),S.add(C);const T=new F(Vt(.26,.66,.3),l);T.position.set(v*.14,-.5,.06),S.add(T);const R=new F(pn(.13,.16,.9,8),c);R.position.set(v*.14,-.95,.34),R.rotation.x=Math.PI/2,S.add(R);const N=new F(xn(.1,.035,5,12),h);return N.position.set(v*.14,-.95,.8),S.add(N),S},y=x(-1),M=x(1);for(const v of[-1,1]){const S=new F(Vt(.4,.4,.5),c);S.position.set(v*.4,1.2,0),t.add(S);const C=new F(Vt(.44,1,.52),l);C.position.set(v*.4,.62,0),t.add(C);const T=new F(Vt(.52,.2,.72),c);T.position.set(v*.4,.1,.06),t.add(T)}const b=new F(xn(1.5,.07,6,30),new Zt({color:16738876,transparent:!0,opacity:.6,blending:ee,depthWrite:!1,toneMapped:!1}));b.rotation.x=Math.PI/2,b.position.y=.1,t.add(b);const w=new F(new Cn(2,24),new Zt({color:16734762,transparent:!0,opacity:.16,blending:ee,depthWrite:!1,toneMapped:!1}));w.rotation.x=-Math.PI/2,w.position.y=.05,t.add(w),t.userData.parts={armL:y,armR:M,head:_,core:f,ring:b,pool:w}}else if(i==="void-dragon"){const l=new Ht({color:3810392,roughness:.5,metalness:.35,flatShading:!0}),c=new Ht({color:1970740,roughness:.7,flatShading:!0}),h=new Ht({color:13667583,emissive:9054975,emissiveIntensity:2.4,toneMapped:!1}),d=new F(lt(.9,14,11),l);d.scale.set(1,.88,1.7),d.position.y=1.75,t.add(d);const u=new F(pn(.3,.44,1.1,7),l);u.position.set(0,2.25,1),u.rotation.x=-.6,t.add(u);const f=new le;f.position.set(0,2.62,1.55),t.add(f);const p=new F(lt(.34,12,9),l);p.scale.set(1,.9,1.35),f.add(p);const _=new F(Vt(.3,.2,.5),c);_.position.set(0,-.04,.4),f.add(_);for(const T of[-1,1]){const R=new F($t(.09,.7,5),c);R.position.set(T*.22,.3,-.1),R.rotation.set(-.8,0,T*.35),f.add(R);const N=new F(lt(.07,7,6),h);N.position.set(T*.18,.08,.3),f.add(N)}const m=T=>{const R=new le;R.position.set(T*.45,1.98,.2),t.add(R);const N=new F(pn(.07,.1,1.75,4),c);N.position.set(T*.82,.12,.02),N.rotation.z=T*1.45,R.add(N);const z=new Ae;z.setAttribute("position",new ie([0,0,0,T*1.75,.2,.3,T*1.35,-.02,1.1,0,0,0,T*1.35,-.02,1.1,T*.72,-.02,1.2,0,0,0,T*.72,-.02,1.2,T*.22,0,.65],3)),z.computeVertexNormals(),R.add(new F(z,new Ht({color:6961824,roughness:.55,side:Ee,flatShading:!0,transparent:!0,opacity:.95,emissive:2755140,emissiveIntensity:.8})));for(let I=0;I<3;I++){const G=new F($t(.06,.5,4),h);G.position.set(T*(1.6-I*.42),.12,.35+I*.3),G.rotation.set(Math.PI/2.1,0,T*-.5),R.add(G)}return R},g=m(-1),x=m(1),y=new le;y.position.set(0,1.55,-1.35),t.add(y);for(let T=0;T<5;T++){const R=new F(lt(.24-T*.035,8,6),l);R.position.set(0,-T*.06,-T*.42),y.add(R)}const M=new F(new Vn(.18,0),h);M.position.set(0,-.32,-2.25),y.add(M);const b=new F(lt(.3,12,9),new Ht({color:656406,roughness:.3,metalness:.6}));b.position.set(0,1.85,.72),t.add(b);const w=new F(xn(.4,.04,6,24),h);w.position.set(0,1.85,.72),t.add(w);const v=[];for(let T=0;T<5;T++){const R=T/5*Math.PI*2,N=new F(new Vn(.14,0),h);N.position.set(Math.cos(R)*1.2,1.6+Math.sin(T*2)*.4,Math.sin(R)*1.2),t.add(N),v.push(N)}const S=new F(xn(1.35,.06,6,32),new Zt({color:13134847,transparent:!0,opacity:.55,blending:ee,depthWrite:!1,toneMapped:!1}));S.rotation.x=Math.PI/2,S.position.y=.08,t.add(S);const C=new F(new Cn(1.9,24),new Zt({color:9054975,transparent:!0,opacity:.2,blending:ee,depthWrite:!1,toneMapped:!1}));C.rotation.x=-Math.PI/2,C.position.y=.05,t.add(C),t.userData.parts={wingL:g,wingR:x,head:f,tail:y,core:w,shards:v,aura:S,pool:C}}else{const l=new F(new or(1.1,1),s);l.position.y=1.5,t.add(l);const c=new F(lt(.42,10,8),e);c.position.set(0,1.95,.7),t.add(c);const h=new F(lt(.2,8,6),new Zt({color:16773312,toneMapped:!1}));h.position.set(0,1.98,.85),t.add(h);for(let g=0;g<3;g++){const x=g/3*Math.PI*2+.5,y=new F(new Ce(.07,.06,.6),new Zt({color:16752704,toneMapped:!1}));y.position.set(Math.cos(x)*.45,2.25,Math.sin(x)*.35+.15),y.rotation.y=x,t.add(y)}const d=[];for(let g=0;g<9;g++){const x=g/9*Math.PI*2,y=new F($t(.19,.8,4),s);y.position.set(Math.cos(x)*1,1.5+Math.sin(g*2)*.45,Math.sin(x)*1),y.rotation.set(Math.sin(x)*.6,x,Math.cos(x)*.6),t.add(y),d.push(y)}const u=g=>{const x=new le;x.position.set(g*1.3,1.62,.05),t.add(x);const y=new F(pn(.26,.3,.75,6),s);y.position.set(0,-.3,.06),x.add(y);const M=new F(new Ce(.78,.68,.78),s);M.position.set(0,-.7,.2),x.add(M);const b=new F(lt(.12,6,5),e);b.position.set(0,-.45,.56),x.add(b);const w=new F(new Ce(.05,.4,.05),new Zt({color:16752704,toneMapped:!1}));return w.position.set(0,-.5,.62),w.rotation.z=g*.3,x.add(w),x},f=u(-1),p=u(1);for(const g of[-1,1]){const x=new F(lt(.12,6,5),e);x.position.set(g*.34,2.1,.8),t.add(x)}const _=new F(xn(1.45,.07,6,32),new Zt({color:16738846,transparent:!0,opacity:.6,blending:ee,depthWrite:!1,toneMapped:!1}));_.rotation.x=Math.PI/2,_.position.y=.12,t.add(_);const m=new F(new Cn(1.9,24),new Zt({color:16734738,transparent:!0,opacity:.2,blending:ee,depthWrite:!1,toneMapped:!1}));m.rotation.x=-Math.PI/2,m.position.y=.06,t.add(m),t.userData.parts={shards:d,heart:c,ring:_,pool:m,armL:f,armR:p}}const o=new Set;for(const l of Object.values(t.userData.parts||{}))for(const c of Array.isArray(l)?l:[l])c&&o.add(c);return Yf(t,o),t}const ns={slime:{name:"슬라임",geo:mM,hp:18,speed:1.5,dmg:7,xp:1,gold:1,radius:.42,cap:70,y:0},goblin:{name:"고블린",geo:vM,hp:30,speed:2.2,dmg:9,xp:2,gold:2,radius:.38,cap:64,y:0},bat:{name:"박쥐",geo:_M,hp:16,speed:3.1,dmg:6,xp:1,gold:1,radius:.3,cap:56,y:1.1,fly:!0},skeleton:{name:"해골 병사",geo:MM,hp:46,speed:1.9,dmg:11,xp:3,gold:3,radius:.36,cap:56,y:0},imp:{name:"화염 임프",geo:SM,hp:30,speed:2.5,dmg:8,xp:2,gold:2,radius:.3,cap:40,y:0,ranged:{range:5.4,cd:1.9,speed:7.2,dmg:9,color:16747068,r:.2}},orc:{name:"오크 광전사",geo:bM,hp:82,speed:2.35,dmg:14,xp:4,gold:4,radius:.44,cap:44,y:0},wisp:{name:"서리 정령",geo:wM,hp:34,speed:1.7,dmg:9,xp:3,gold:3,radius:.3,cap:40,y:.8,fly:!0,ranged:{range:5.8,cd:2.3,speed:6.4,dmg:11,color:9430783,r:.22}},gargoyle:{name:"가고일",geo:EM,hp:70,speed:2.9,dmg:13,xp:4,gold:4,radius:.38,cap:40,y:1,fly:!0},knight:{name:"갑옷 기사",geo:AM,hp:160,speed:1.6,dmg:18,xp:7,gold:7,radius:.5,cap:32,y:0,armor:.25},golem:{name:"엘리트 골렘",geo:yM,hp:190,speed:1.15,dmg:17,xp:9,gold:9,radius:.62,cap:22,y:0,elite:!0}},iu={"goblin-king":{name:"고블린 대왕",hpMul:9,dmg:18,radius:1.15,xp:60,gold:60,height:2.6,flyH:0},"bone-knight":{name:"해골 기사",hpMul:13,dmg:22,radius:1.2,xp:90,gold:90,height:2.8,flyH:0},"magma-golem":{name:"용암 골렘",hpMul:18,dmg:26,radius:1.5,xp:140,gold:140,height:3,flyH:0},"storm-wyvern":{name:"폭풍 와이번",hpMul:16,dmg:24,radius:1.3,xp:130,gold:130,height:2.6,flyH:.85,fly:!0},"frost-lich":{name:"서리 리치",hpMul:20,dmg:28,radius:1.25,xp:170,gold:170,height:2.7,flyH:.35,fly:!0},"abyss-hydra":{name:"심연의 히드라",hpMul:24,dmg:30,radius:1.45,xp:210,gold:210,height:3,flyH:0},"dune-scorpion":{name:"사막 스콜피온 킹",hpMul:26,dmg:32,radius:1.4,xp:240,gold:240,height:2.8,flyH:0},"thunder-griffin":{name:"천둥 그리핀",hpMul:28,dmg:34,radius:1.35,xp:270,gold:270,height:2.9,flyH:.9,fly:!0},"iron-titan":{name:"강철 타이탄",hpMul:34,dmg:36,radius:1.6,xp:320,gold:320,height:3.3,flyH:0},"void-dragon":{name:"공허 드래곤 로드",hpMul:40,dmg:40,radius:1.55,xp:380,gold:380,height:3.1,flyH:.3,fly:!0}},vo=new Map;function CM(i="slime"){let t=vo.get(i);if(t)return t;switch(i){case"slime":t=new vn({vertexColors:!0,transparent:!0,opacity:.72,depthWrite:!1,shininess:95,specular:14221284,emissive:1919524,side:jn});break;case"goblin":t=new vn({vertexColors:!0,shininess:26,specular:6969914,emissive:659974});break;case"bat":t=new vn({vertexColors:!0,shininess:40,specular:11571424,emissive:1575460,side:Ee});break;case"skeleton":t=new vn({vertexColors:!0,shininess:55,specular:16777215,emissive:658452});break;case"imp":t=new vn({vertexColors:!0,shininess:42,specular:16756880,emissive:3803654,flatShading:!0});break;case"orc":t=new vn({vertexColors:!0,shininess:18,specular:6974026,emissive:658952});break;case"wisp":t=new vn({vertexColors:!0,shininess:120,specular:16777215,emissive:2779792,transparent:!0,opacity:.9});break;case"gargoyle":t=new vn({vertexColors:!0,flatShading:!0,shininess:12,specular:3814996,emissive:789016});break;case"knight":t=new vn({vertexColors:!0,shininess:90,specular:14673654,emissive:1316382});break;default:t=new vn({vertexColors:!0,flatShading:!0,shininess:8,specular:2760752,emissive:1705988});break}return vo.set(i,t),t}let is=null,ss=null;function RM(){return is||(is=gM()),ss||(ss=new Zt({vertexColors:!0,transparent:!1,toneMapped:!1,side:jn})),{geometry:is,material:ss}}let rs=null,as=null;function PM(){return rs||(rs=xM()),as||(as=new Zt({vertexColors:!0,transparent:!0,opacity:1,depthWrite:!0,toneMapped:!1,side:jn})),{geometry:rs,material:as}}const Hr=new Map;function LM(i){return Hr.has(i)||Hr.set(i,ns[i].geo()),Hr.get(i)}function IM(){vo.forEach(i=>i.dispose()),vo.clear(),Hr.forEach(i=>i.dispose()),Hr.clear(),is==null||is.dispose(),is=null,ss==null||ss.dispose(),ss=null,rs==null||rs.dispose(),rs=null,as==null||as.dispose(),as=null}const tn=Math.PI*2;function Wi(i,t=i){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function Rr(i,t,e,n,s){for(let r=-1;r<=1;r++)for(let a=-1;a<=1;a++){const o=t+r*i,l=e+a*i;o<-n||o>i+n||l<-n||l>i+n||s(o,l)}}function pr(i,t=4,e=!0){const n=new _f(i);return n.colorSpace=e?mn:ri,n.wrapS=n.wrapT=Yr,n.anisotropy=t,n.minFilter=$n,n.magFilter=nn,n}function DM(i=4){const e=Wi(1024),n=e.getContext("2d"),s=(p,_)=>p+Math.random()*(_-p);n.fillStyle="#15122a",n.fillRect(0,0,1024,1024);for(let p=0;p<26;p++){const _=90+Math.random()*240,m=Math.random()*1024,g=Math.random()*1024,x=p%3===0?"96,76,152":p%3===1?"44,62,84":"22,16,44";Rr(1024,m,g,_,(y,M)=>{const b=n.createRadialGradient(y,M,0,y,M,_);b.addColorStop(0,`rgba(${x},0.12)`),b.addColorStop(1,`rgba(${x},0)`),n.fillStyle=b,n.beginPath(),n.arc(y,M,_,0,tn),n.fill()})}const r=7,a=1024/r,o=[],l=[];for(let p=0;p<r;p++){o[p]=[],l[p]=[];for(let _=0;_<r;_++)o[p][_]=s(-.24,.24)*a,l[p][_]=s(-.24,.24)*a}const c=(p,_)=>{const m=p%r,g=_%r;return[p*a+o[m][g],_*a+l[m][g]]},h=[];for(let p=0;p<r;p++)for(let _=0;_<r;_++){const m=[c(p,_),c(p+1,_),c(p+1,_+1),c(p,_+1)],g=Math.random(),x=g<.04?3:g<.14?2:g<.24?4:0,y=x===3,M=x===2,b=x===4;let w=s(42,50),v=s(39,47),S=s(70,82);y&&(w=s(58,66),v=s(52,60),S=s(58,66)),M&&(w=s(35,41),v=s(53,60),S=s(74,84)),b&&(w=s(32,37),v=s(29,34),S=s(52,60));const C=s(10,18),T=Math.min(m[0][0],m[1][0],m[2][0],m[3][0]),R=Math.min(m[0][1],m[1][1],m[2][1],m[3][1]),N=Math.max(m[0][0],m[1][0],m[2][0],m[3][0]),z=Math.max(m[0][1],m[1][1],m[2][1],m[3][1]),I=Math.abs((N-T)*(z-R)),G=[],W=18+Math.floor(I/700);for(let $=0;$<W;$++)G.push({x:T+Math.random()*(N-T),y:R+Math.random()*(z-R),r:.5+Math.random()*1.8,a:.02+Math.random()*.06,lit:Math.random()>.5});let B=null;Math.random()>.6&&(B={x:T+10+Math.random()*Math.max(1,N-T-20),y:R+10+Math.random()*Math.max(1,z-R-20),r:8+Math.random()*18});let st=null;if(Math.random()>.68){let $=T+6+Math.random()*Math.max(1,N-T-12),tt=R+6,rt=Math.PI/2+(Math.random()-.5)*.6;st=[[$,tt]];for(let Lt=0;Lt<3;Lt++)rt+=(Math.random()-.5)*1,$=Math.min(N-5,Math.max(T+5,$+Math.cos(rt)*(6+Math.random()*14))),tt=Math.min(z-5,Math.max(R+5,tt+Math.sin(rt)*(6+Math.random()*14))),st.push([$,tt])}h.push({quad:m,r0:w,g0:v,b0:S,lift:C,grain:G,hollow:B,crack:st,bevel:s(.1,.18)})}const d=(p,_,m)=>{const g=p.quad.map(([W,B])=>[W+_,B+m]),[x,y,M,b]=g,w=Math.min(x[0],y[0],M[0],b[0]),v=Math.min(x[1],y[1],M[1],b[1]),S=Math.max(x[0],y[0],M[0],b[0]),C=Math.max(x[1],y[1],M[1],b[1]),{r0:T,g0:R,b0:N,lift:z}=p,I=n.createLinearGradient(w,v,S,C);I.addColorStop(0,`rgb(${Math.round(T+z)},${Math.round(R+z)},${Math.round(N+z*1.1)})`),I.addColorStop(.6,`rgb(${Math.round(T)},${Math.round(R)},${Math.round(N)})`),I.addColorStop(1,`rgb(${Math.round(T-6)},${Math.round(R-6)},${Math.round(N-9)})`);const G=()=>{n.beginPath(),n.moveTo(x[0],x[1]),n.lineTo(y[0],y[1]),n.lineTo(M[0],M[1]),n.lineTo(b[0],b[1]),n.closePath()};G(),n.fillStyle=I,n.fill(),n.strokeStyle="rgba(4,2,12,0.55)",n.lineWidth=2,n.lineJoin="round",G(),n.stroke(),n.strokeStyle=`rgba(206,200,255,${p.bevel})`,n.lineWidth=1.6,n.beginPath(),n.moveTo(b[0],b[1]),n.lineTo(x[0],x[1]),n.lineTo(y[0],y[1]),n.stroke(),n.strokeStyle="rgba(2,1,8,0.35)",n.lineWidth=2.2,n.beginPath(),n.moveTo(y[0],y[1]),n.lineTo(M[0],M[1]),n.lineTo(b[0],b[1]),n.stroke();for(const W of p.grain)n.fillStyle=W.lit?`rgba(200,192,255,${W.a})`:`rgba(4,2,12,${W.a})`,n.beginPath(),n.arc(W.x+_,W.y+m,W.r,0,tn),n.fill();if(p.hollow){const W=p.hollow,B=n.createRadialGradient(W.x+_,W.y+m,0,W.x+_,W.y+m,W.r);B.addColorStop(0,"rgba(4,2,12,0.22)"),B.addColorStop(1,"rgba(4,2,12,0)"),n.fillStyle=B,n.beginPath(),n.arc(W.x+_,W.y+m,W.r,0,tn),n.fill()}p.crack&&(n.strokeStyle="rgba(3,2,9,0.5)",n.lineWidth=1.4,n.beginPath(),p.crack.forEach(([W,B],st)=>{st===0?n.moveTo(W+_,B+m):n.lineTo(W+_,B+m)}),n.stroke())},u=[];for(const p of h)for(const _ of[-1024,0,1024])for(const m of[-1024,0,1024]){const g=Math.min(...p.quad.map(b=>b[0]))+_,x=Math.max(...p.quad.map(b=>b[0]))+_,y=Math.min(...p.quad.map(b=>b[1]))+m,M=Math.max(...p.quad.map(b=>b[1]))+m;x<-4||g>1028||M<-4||y>1028||(d(p,_,m),u.push(p.quad.map(([b,w])=>[b+_,w+m])))}for(let p=0;p<30;p++){const _=Math.random()*1024,m=Math.random()*1024,g=18+Math.random()*60,x=Math.random()>.55;Rr(1024,_,m,g,(y,M)=>{const b=n.createRadialGradient(y,M,0,y,M,g);b.addColorStop(0,x?"rgba(62,124,84,0.13)":"rgba(60,76,140,0.11)"),b.addColorStop(1,x?"rgba(62,124,84,0)":"rgba(60,76,140,0)"),n.fillStyle=b,n.beginPath(),n.arc(y,M,g,0,tn),n.fill()})}for(let p=0;p<420;p++){const _=Math.random()*1024,m=Math.random()*1024,g=.6+Math.random()*1.4,x=.03+Math.random()*.06,y=Math.random()>.45;Rr(1024,_,m,3,(M,b)=>{n.fillStyle=y?`rgba(196,186,240,${x})`:`rgba(6,4,16,${x})`,n.beginPath(),n.arc(M,b,g,0,tn),n.fill()})}for(let p=0;p<14;p++){const _=Math.random()*1024,m=Math.random()*1024,g=90+Math.random()*190;Rr(1024,_,m,g,(x,y)=>{const M=n.createRadialGradient(x,y,0,x,y,g),b=Math.random()>.5;M.addColorStop(0,b?"rgba(6,4,16,0.16)":"rgba(150,140,220,0.05)"),M.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=M,n.beginPath(),n.arc(x,y,g,0,tn),n.fill()})}for(let p=0;p<2600;p++){const _=Math.random()*1024,m=Math.random()*1024,g=.4+Math.random()*1.1,x=.015+Math.random()*.045,y=Math.random()>.5?`rgba(210,200,255,${x})`:`rgba(3,2,10,${x})`;Rr(1024,_,m,2,(M,b)=>{n.fillStyle=y,n.beginPath(),n.arc(M,b,g,0,tn),n.fill()})}const f=pr(e,i);return f.repeat.set(21,21),{map:f,normalMap:NM(u),quads:u.length}}function NM(i,t=512,e=4.2){const n=t/1024,s=Wi(t),r=s.getContext("2d");r.fillStyle="#101010",r.fillRect(0,0,t,t);const a=f=>{r.beginPath(),f.forEach(([p,_],m)=>m?r.lineTo(p*n,_*n):r.moveTo(p*n,_*n)),r.closePath()};r.fillStyle="#e2e2e2";for(const f of i)a(f),r.fill();r.save();for(const f of i)a(f),r.clip(),r.lineJoin="round",r.lineWidth=7,r.strokeStyle="#f2f2f2",r.save(),r.translate(-2,-2),a(f),r.stroke(),r.restore(),r.strokeStyle="#8a8a8a",r.save(),r.translate(2.5,2.5),a(f),r.stroke(),r.restore(),r.restore();const l=Wi(t).getContext("2d");try{l.filter="blur(2.5px)"}catch{}for(let f=-1;f<=1;f++)for(let p=-1;p<=1;p++)l.drawImage(s,f*t,p*t);const c=l.getImageData(0,0,t,t).data,h=new Uint8Array(t*t*4),d=(f,p)=>c[((p+t)%t*t+(f+t)%t)*4]/255;for(let f=0;f<t;f++)for(let p=0;p<t;p++){const _=d(p+1,f)-d(p-1,f),m=d(p,f+1)-d(p,f-1);let g=-_*e,x=-m*e,y=1;const M=Math.hypot(g,x,y)||1;g/=M,x/=M,y/=M;const b=(f*t+p)*4;h[b]=Math.round((g*.5+.5)*255),h[b+1]=Math.round((x*.5+.5)*255),h[b+2]=Math.round((y*.5+.5)*255),h[b+3]=255}const u=new Zc(h,t,t,Yn);return u.wrapS=u.wrapT=Yr,u.repeat.set(21,21),u.magFilter=nn,u.minFilter=$n,u.generateMipmaps=!0,u.colorSpace=ri,u.needsUpdate=!0,u}function UM(){const t=Wi(512),e=t.getContext("2d"),n=512/2,s=512/2;e.translate(n,s),e.lineCap="round";const r=(l,c,h,d=0)=>{e.beginPath(),e.strokeStyle=`rgba(255,255,255,${h})`,e.lineWidth=c,e.shadowColor=`rgba(255,255,255,${d})`,e.shadowBlur=d?12:0,e.arc(0,0,l,0,tn),e.stroke(),e.shadowBlur=0};r(512*.47,3,.85),r(512*.44,1.2,.4),r(512*.34,2.2,.55),r(512*.3,1,.3),r(512*.16,1.6,.5),r(512*.05,2,.7);for(let l=0;l<48;l++){const c=l/48*tn,h=l%4===0,d=512*.44,u=512*(h?.415:.428);e.strokeStyle=`rgba(255,255,255,${h?.7:.34})`,e.lineWidth=h?2.4:1.3,e.beginPath(),e.moveTo(Math.cos(c)*d,Math.sin(c)*d),e.lineTo(Math.cos(c)*u,Math.sin(c)*u),e.stroke()}for(let l=0;l<24;l++){const c=l/24*tn,h=512*.318;e.save(),e.rotate(c),e.translate(h,0),e.rotate(Math.PI/2),e.strokeStyle="rgba(255,255,255,0.42)",e.lineWidth=1.7;const d=2+l%3;for(let u=0;u<d;u++)e.beginPath(),e.moveTo((Math.random()-.5)*8,(Math.random()-.5)*10),e.lineTo((Math.random()-.5)*8,(Math.random()-.5)*10),e.stroke();e.restore()}e.strokeStyle="rgba(255,255,255,0.45)",e.lineWidth=1.8;const a=7;for(let l=0;l<2;l++){e.beginPath();for(let c=0;c<=a;c++){const h=c/a*tn+l*.45,d=512*.29,u=Math.cos(h)*d,f=Math.sin(h)*d;c===0?e.moveTo(u,f):e.lineTo(u,f)}e.stroke()}const o=e.createRadialGradient(0,0,0,0,0,512*.2);return o.addColorStop(0,"rgba(255,255,255,0.5)"),o.addColorStop(.45,"rgba(255,255,255,0.12)"),o.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=o,e.beginPath(),e.arc(0,0,512*.2,0,tn),e.fill(),pr(t,4)}function Zf(){const t=Wi(256),e=t.getContext("2d"),n=256/2,s=256/2,r=e.createRadialGradient(n,s,256*.2,n,s,256*.5);r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.5,"rgba(255,255,255,0.05)"),r.addColorStop(.72,"rgba(255,255,255,0.20)"),r.addColorStop(.845,"rgba(255,255,255,0.62)"),r.addColorStop(.905,"rgba(255,255,255,0.95)"),r.addColorStop(.945,"rgba(255,255,255,0.42)"),r.addColorStop(.985,"rgba(255,255,255,0.06)"),r.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=r,e.beginPath(),e.arc(n,s,256*.5,0,tn),e.fill();for(let a=0;a<54;a++){const o=a/54*tn+Math.random()*.05,l=.02+Math.random()*.05,c=256*(.62+Math.random()*.16),h=256*(.9+Math.random()*.06),d=.1+Math.random()*.34;e.strokeStyle=`rgba(255,255,255,${d})`,e.lineWidth=1+Math.random()*2.6,e.beginPath(),e.arc(n,s,(c+h)*.5,o-l,o+l),e.stroke()}for(let a=0;a<14;a++){const o=Math.random()*tn,l=256*.9,c=n+Math.cos(o)*l,h=s+Math.sin(o)*l,d=e.createRadialGradient(c,h,0,c,h,7);d.addColorStop(0,"rgba(255,255,255,0.95)"),d.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=d,e.beginPath(),e.arc(c,h,7,0,tn),e.fill()}return pr(t,2)}function Kf(){const t=Wi(128),e=t.getContext("2d"),n=e.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);n.addColorStop(0,"rgba(255,255,255,0.9)"),n.addColorStop(.35,"rgba(255,255,255,0.34)"),n.addColorStop(.7,"rgba(255,255,255,0.08)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,128,128);const s=pr(t,2);return s.wrapS=s.wrapT=In,s}function FM(){const t=Wi(128),e=t.getContext("2d"),n=128/2,s=128/2,r=e.createRadialGradient(n,s,0,n,s,128*.24);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.5,"rgba(255,255,255,0.45)"),r.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=r,e.beginPath(),e.arc(n,s,128*.24,0,tn),e.fill(),e.globalCompositeOperation="lighter";for(const a of[0,Math.PI/2]){e.save(),e.translate(n,s),e.rotate(a);const o=e.createLinearGradient(-128*.5,0,128*.5,0);o.addColorStop(0,"rgba(255,255,255,0)"),o.addColorStop(.5,"rgba(255,255,255,0.85)"),o.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=o,e.fillRect(-128*.5,-2.2,128,4.4),e.restore()}return pr(t,2)}function Js(){const t=Wi(64),e=t.getContext("2d"),n=e.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.4,"rgba(255,255,255,0.55)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64);const s=pr(t,2);return s.wrapS=s.wrapT=In,s}const es=Math.PI*2;function su(i,t,e){i.computeBoundingBox();const n=i.boundingBox,s=Math.max(1e-4,n.max.y-n.min.y),r=new Xt(t),a=new Xt(e),o=new Xt,l=i.attributes.position,c=new Float32Array(l.count*3);for(let h=0;h<l.count;h++){const d=Math.min(1,Math.max(0,(l.getY(h)-n.min.y)/s));o.copy(a).lerp(r,Math.pow(d,.9)),c[h*3]=o.r,c[h*3+1]=o.g,c[h*3+2]=o.b}return i.setAttribute("color",new He(c,3)),i}function kM({renderer:i,scene:t,rng:e=Math.random}){var Je,Ue;const n=new le;n.name="terrain",t.add(n);const s=Math.min(8,((Ue=(Je=i==null?void 0:i.capabilities)==null?void 0:Je.getMaxAnisotropy)==null?void 0:Ue.call(Je))||4),r=[],a=new rn(160,160),o=DM(s),l=new vn({map:o.map,normalMap:o.normalMap,normalScale:new Et(1.5,1.5),color:16777215,specular:1840944,shininess:7,emissive:525850}),c=new F(a,l);c.rotation.x=-Math.PI/2,c.receiveShadow=!1,n.add(c),r.push(a,l,o.normalMap);const h=UM(),d=new Zt({map:h,transparent:!0,opacity:.12,color:9137407,blending:ee,depthWrite:!1,toneMapped:!1,side:Ee}),u=new rn(1,1),f=9,p=new Ze(u,d,f);p.frustumCulled=!1;const _=[9137407,7297760,10124287,6258400,9137407,8019148,10451686,6969544,9401584],m=new Ne,g=[[0,0,17,0],[18,-24,8,.6],[-26,14,7,1.9],[34,28,6,3.1],[-38,-30,7.5,.9],[6,-46,6.5,2.4],[-10,44,7,4.2],[46,-8,5.5,5.1],[-50,34,6,2.9]];for(let wt=0;wt<f;wt++){const[ot,ut,D,It]=g[wt];m.position.set(ot,.045,ut),m.rotation.set(-Math.PI/2,0,It),m.scale.setScalar(D),m.updateMatrix(),p.setMatrixAt(wt,m.matrix);const zt=new Xt(_[wt%_.length]);p.setColorAt&&p.setColorAt(wt,zt)}p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0),n.add(p),r.push(u,d);const x=(wt,ot)=>wt+e()*(ot-wt),y=(wt,ot)=>{const ut=e()*es,D=x(wt,ot);return[Math.cos(ut)*D,Math.sin(ut)*D]},M=new Ao(1,0);su(M,9077684,2761796);const b=new vn({color:16777215,vertexColors:!0,specular:2761792,shininess:8,flatShading:!0}),w=230,v=new Ze(M,b,w);v.frustumCulled=!1;const S=[14209778,12564196,15260912,11116748,15787775];for(let wt=0;wt<w;wt++){const[ot,ut]=y(2.4,74),D=wt%17===0?x(.24,.38):x(.05,.18);m.position.set(ot,D*x(.05,.16),ut),m.rotation.set(e()*.4,e()*es,e()*.4),m.scale.set(D*x(1,1.5),D*x(.45,.8),D*x(1,1.5)),m.updateMatrix(),v.setMatrixAt(wt,m.matrix);const It=new Xt(S[wt%S.length]);It.offsetHSL(x(-.03,.03),0,x(-.05,.05)),v.setColorAt&&v.setColorAt(wt,It)}v.instanceMatrix.needsUpdate=!0,v.instanceColor&&(v.instanceColor.needsUpdate=!0),n.add(v),r.push(M,b);const C=new Cn(1,10),T=new Zt({color:328460,transparent:!0,opacity:.22,depthWrite:!1}),R=new Ze(C,T,w);R.frustumCulled=!1;for(let wt=0;wt<w;wt++){v.getMatrixAt(wt,m.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale);const ot=Math.max(m.scale.x,m.scale.z)||.1;m.position.y=.025,m.rotation.set(-Math.PI/2,0,0),m.scale.setScalar(ot*.95),m.updateMatrix(),R.setMatrixAt(wt,m.matrix)}R.instanceMatrix.needsUpdate=!0,n.add(R),r.push(C,T);const N=new Vn(1,0),z=(wt,ot,ut)=>{const D=new vn({color:ot,specular:16777215,shininess:90,emissive:ut,transparent:!0,opacity:.92,flatShading:!0}),It=new Ze(N,D,wt);It.frustumCulled=!1;for(let zt=0;zt<wt;zt++){const[se,dt]=y(4,68),Me=x(.4,1.1);m.position.set(se,Me*.32,dt),m.rotation.set(x(-.25,.25),e()*es,x(-.25,.25)),m.scale.set(x(.13,.26),Me,x(.13,.26)),m.updateMatrix(),It.setMatrixAt(zt,m.matrix)}return It.instanceMatrix.needsUpdate=!0,n.add(It),r.push(D),It};z(26,8018646,3085928),z(14,5224152,1327710);const I=new vs(.17,.26,1,6,1,!1);su(I,8024726,1183266);const G=new vn({color:16777215,vertexColors:!0,specular:1709608,shininess:6,flatShading:!0}),W=18,B=new Ze(I,G,W);B.frustumCulled=!1;for(let wt=0;wt<W;wt++){const[ot,ut]=y(16,72),D=x(.5,1.5);m.position.set(ot,D*.5-.06,ut),m.rotation.set(x(-.06,.06),e()*es,x(-.06,.06)),m.scale.set(x(.85,1.2),D,x(.85,1.2)),m.updateMatrix(),B.setMatrixAt(wt,m.matrix)}B.instanceMatrix.needsUpdate=!0,n.add(B),r.push(I,G);const st=new hn(1,6,5),$=new Zt({color:8057040,transparent:!0,opacity:.5,blending:ee,depthWrite:!1,toneMapped:!1}),tt=26,rt=new Ze(st,$,tt);rt.frustumCulled=!1;for(let wt=0;wt<tt;wt++){const[ot,ut]=y(3,62),D=x(.09,.2);m.position.set(ot,x(.04,.2),ut),m.rotation.set(0,0,0),m.scale.set(D*x(1,1.8),D*x(.6,1.2),D*x(1,1.8)),m.updateMatrix(),rt.setMatrixAt(wt,m.matrix)}rt.instanceMatrix.needsUpdate=!0,n.add(rt),r.push(st,$);const Lt=Js(),Yt=12,J=new rn(1,1),xt=new Zt({map:Lt,color:16777215,transparent:!0,opacity:.16,blending:ee,depthWrite:!1,toneMapped:!1,side:Ee}),At=new Ze(J,xt,Yt);At.frustumCulled=!1,At.renderOrder=1;const Gt=[];for(let wt=0;wt<Yt;wt++){const[ot,ut]=y(0,52),D=x(2.2,5.5),It=new Xt(e()>.55?9403391:7317759);It.multiplyScalar(x(.25,.6)),At.setColorAt(wt,It),Gt.push({x:ot,z:ut,size:D,phase:e()*es,speed:x(.04,.12),rot:e()*es}),m.position.set(ot,.16,ut),m.rotation.set(-Math.PI/2,0,e()*es),m.scale.setScalar(D),m.updateMatrix(),At.setMatrixAt(wt,m.matrix)}At.instanceMatrix.needsUpdate=!0,At.instanceColor&&(At.instanceColor.needsUpdate=!0),n.add(At),r.push(J,xt);const gt=110,Ot=new Float32Array(gt*3),xe=new Float32Array(gt*3),Nt=new Float32Array(gt*3);for(let wt=0;wt<gt;wt++){const[ot,ut]=y(0,34);Ot[wt*3]=ot,Ot[wt*3+1]=x(.1,3.2),Ot[wt*3+2]=ut,Nt[wt*3]=x(-.06,.06),Nt[wt*3+1]=x(.03,.14),Nt[wt*3+2]=x(-.06,.06);const D=new Xt(e()>.5?14208255:11069695);D.multiplyScalar(x(.3,.8)),xe[wt*3]=D.r,xe[wt*3+1]=D.g,xe[wt*3+2]=D.b}const ne=new Ae;ne.setAttribute("position",new He(Ot,3)),ne.setAttribute("color",new He(xe,3));const ce=new Eo({size:.11,map:Lt,vertexColors:!0,transparent:!0,opacity:.75,blending:ee,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}),jt=new Jc(ne,ce);jt.frustumCulled=!1,n.add(jt),r.push(ne,ce);let te=0;function Re(wt,ot){te+=wt;for(let It=0;It<Yt;It++){const zt=Gt[It],se=zt.x+Math.sin(te*zt.speed+zt.phase)*3.2,dt=zt.z+Math.cos(te*zt.speed*.8+zt.phase)*2.6;m.position.set(se,.16+Math.sin(te*zt.speed*1.6+zt.phase)*.05,dt),m.rotation.set(-Math.PI/2,0,zt.rot+te*zt.speed*.4);const Me=1+Math.sin(te*zt.speed*2.2+zt.phase)*.12;m.scale.setScalar(zt.size*Me),m.updateMatrix(),At.setMatrixAt(It,m.matrix)}At.instanceMatrix.needsUpdate=!0;const ut=ot?ot.position.x:0,D=ot?ot.position.z:0;for(let It=0;It<gt;It++)Ot[It*3]+=Nt[It*3]*wt,Ot[It*3+1]+=Nt[It*3+1]*wt,Ot[It*3+2]+=Nt[It*3+2]*wt,Ot[It*3+1]>3.4&&(Ot[It*3]=ut+(e()-.5)*26,Ot[It*3+1]=.06,Ot[It*3+2]=D+(e()-.5)*26);ne.attributes.position.needsUpdate=!0}function Te(){r.forEach(wt=>{var ot;return(ot=wt.dispose)==null?void 0:ot.call(wt)}),J.dispose(),xt.dispose(),ne.dispose(),ce.dispose(),n.removeFromParent()}function Pe(wt){var ot,ut;wt&&(l.color.setHex((ot=wt.floor)!=null?ot:16777215),d.color.setHex((ut=wt.sigil)!=null?ut:9137407))}return{group:n,floor:c,update:Re,dispose:Te,tint:Pe}}const Jf=Math.PI*2;class ru{constructor(t,{count:e=240,texture:n=null,size:s=1}={}){const r=new rn(s,s),a=new Zt({map:n||Js(),transparent:!0,opacity:1,blending:ee,depthWrite:!1,depthTest:!0,toneMapped:!1,side:Ee});this.mesh=new Ze(r,a,e),this.mesh.instanceMatrix.setUsage(An),this.mesh.frustumCulled=!1,this.mesh.count=0,this.mesh.instanceColor=new Mi(new Float32Array(e*3),3),this.mesh.instanceColor.setUsage(An),this.mesh.renderOrder=3,t.add(this.mesh),this.count=e,this.nodes=Array.from({length:e},()=>({life:0,max:1,x:0,y:0,z:0,size:1,r:1,g:1,b:1,spin:0,rot:0})),this.cursor=0,this._dummy=new Ne}emit(t,e,n,s,r,a=.25,o=0){const l=this.nodes[this.cursor];this.cursor=(this.cursor+1)%this.count;const c=ih(r);return l.life=a,l.max=a,l.x=t,l.y=e,l.z=n,l.size=s,l.r=c.r,l.g=c.g,l.b=c.b,l.spin=o,l.rot=Math.random()*Jf,l}update(t,e){const n=this._dummy;let s=0;const r=e.quaternion;for(let a=0;a<this.count;a++){const o=this.nodes[a];if(o.life<=0||(o.life-=t,o.life<=0))continue;const l=o.life/o.max,c=o.spin?1+(1-l)*1.2:l,h=o.size*(.35+.65*(o.spin?1:Math.pow(l,.55)));n.position.set(o.x,o.y,o.z),n.quaternion.copy(r),o.spin&&n.rotateZ(o.rot+(1-l)*1.6),n.scale.setScalar(Math.max(1e-4,h*(o.spin?c:1))),n.updateMatrix(),this.mesh.setMatrixAt(s,n.matrix);const d=o.spin?l:Math.pow(l,1.35);this.mesh.instanceColor.setXYZ(s,o.r*d,o.g*d,o.b*d),s++}this.mesh.count=s,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}clear(){this.nodes.forEach(t=>t.life=0),this.mesh.count=0}}class OM{constructor(t,{slots:e=10}={}){const n=new rn(1,1),s=Zf(),r=Kf();this.slots=[];for(let a=0;a<e;a++){const o=new le;o.rotation.x=-Math.PI/2,o.visible=!1,o.renderOrder=2;const l=(u,f)=>{const p=new F(n,new Zt({map:u,transparent:!0,opacity:f,blending:ee,depthWrite:!1,depthTest:!0,toneMapped:!1,side:Ee}));return o.add(p),p},c=l(r,0),h=l(s,0),d=l(s,0);t.add(o),this.slots.push({group:o,wake:c,rim:h,echo:d,life:0,max:1,from:.3,to:1,radius:1,width:.4})}this.ringGeo=n,this.ringTex=s,this.discTex=r}spawn(t,e,n,s,r,a=.4){const o=this.slots.find(c=>c.life<=0)||this.slots[0];o.life=s,o.max=s,o.radius=r,o.width=a,o.group.visible=!0,o.group.position.set(t,.05,e),o.group.rotation.z=Math.random()*Jf;const l=ih(n);return o.rim.material.color.copy(l),o.echo.material.color.copy(l).multiplyScalar(.72),o.wake.material.color.copy(l).multiplyScalar(.5),o.rim.material.opacity=.9,o.echo.material.opacity=.6,o.wake.material.opacity=.35,o.group.scale.setScalar(.001),o}update(t){for(const e of this.slots){if(e.life<=0)continue;if(e.life-=t,e.life<=0){e.group.visible=!1;continue}const n=1-e.life/e.max,s=Math.pow(n,.58),r=e.from+(e.radius-e.from)*s;e.group.scale.setScalar(r),e.group.rotation.z+=t*.35;const a=Math.pow(1-n,1.35);e.rim.material.opacity=.95*a,e.echo.material.opacity=.55*Math.pow(1-Math.min(1,n*1.6),1.2),e.echo.scale.setScalar(.72+n*.1),e.wake.material.opacity=.32*Math.pow(1-n,2.2)}}dispose(){for(const t of this.slots)t.rim.material.dispose(),t.echo.material.dispose(),t.wake.material.dispose();this.ringGeo.dispose(),this.ringTex.dispose(),this.discTex.dispose()}}class BM{constructor(t,{slots:e=8}={}){this.geoCache=new Map,this.slots=[];for(let n=0;n<e;n++){const s=new le;s.visible=!1,s.renderOrder=2;const r=l=>{const c=new F(l,new Zt({color:16738876,transparent:!0,opacity:0,blending:ee,depthWrite:!1,depthTest:!0,toneMapped:!1,side:Ee}));return c.rotation.x=Math.PI/2,s.add(c),c},a=r(this._circleGeo(Math.PI*2)),o=r(this._ringGeo(Math.PI*2));t.add(s),this.slots.push({root:s,fill:a,outline:o,life:0,max:1,mode:"circle",radius:1})}}_circleGeo(t){const e=`c${t.toFixed(3)}`;let n=this.geoCache.get(e);return n||(n=new Cn(1,Math.max(12,Math.ceil(t*14)),Math.PI/2-t/2,t),this.geoCache.set(e,n)),n}_ringGeo(t){const e=`r${t.toFixed(3)}`;let n=this.geoCache.get(e);return n||(n=new aa(.93,1,Math.max(16,Math.ceil(t*20)),1,Math.PI/2-t/2,t),this.geoCache.set(e,n)),n}spawn(t){var s;const e=this.slots.find(r=>r.life<=0)||this.slots[0],n=ih((s=t.color)!=null?s:16738876);if(e.life=e.max=Math.max(.15,t.dur||.8),e.mode=t.shape||"circle",e.radius=t.radius||1,e.root.visible=!0,e.root.position.set(t.x,.06,t.z),e.root.rotation.set(0,t.angle||0,0),e.fill.material.color.copy(n),e.outline.material.color.copy(n),e.fill.material.opacity=.08,e.outline.material.opacity=.4,e.mode==="line"){const r=t.length||8,a=t.width||1.6;e.fill.geometry=this._lineGeo(),e.fill.scale.set(a,r,1),e.fill.position.set(0,r/2,0),e.outline.geometry=this._lineGeo(),e.outline.scale.set(a*.16,r,1),e.outline.position.set(0,r/2,0)}else if(e.mode==="cone"){const r=Math.max(.2,Math.min(Math.PI*2,t.arc||1.2));e.fill.geometry=this._circleGeo(r),e.fill.scale.setScalar(e.radius),e.fill.position.set(0,0,0),e.outline.geometry=this._ringGeo(r),e.outline.scale.setScalar(e.radius),e.outline.position.set(0,0,0)}else e.fill.geometry=this._circleGeo(Math.PI*2),e.fill.scale.setScalar(e.radius),e.fill.position.set(0,0,0),e.outline.geometry=this._ringGeo(Math.PI*2),e.outline.scale.setScalar(e.radius),e.outline.position.set(0,0,0);return e}_lineGeo(){let t=this.geoCache.get("line");return t||(t=new rn(1,1),this.geoCache.set("line",t)),t}update(t){for(const e of this.slots){if(e.life<=0)continue;if(e.life-=t,e.life<=0){e.root.visible=!1;continue}const n=1-e.life/e.max,s=e.mode==="circle"?1+Math.sin(n*Math.PI)*.02:1;e.root.scale.setScalar(s),e.fill.material.opacity=.07+Math.pow(n,.8)*.3,e.outline.material.opacity=.32+n*.55+Math.sin(n*18)*.06}}clear(){for(const t of this.slots)t.life=0,t.root.visible=!1}dispose(){for(const t of this.slots)t.fill.material.dispose(),t.outline.material.dispose(),t.root.removeFromParent();this.geoCache.forEach(t=>t.dispose()),this.geoCache.clear()}}const au=new Map;function ih(i){typeof i!="number"&&(i=16777215);let t=au.get(i);return t||(t=new Xt(i),au.set(i,t)),t}const zM=""+new URL("awaken-DZu57zIJ.webp",import.meta.url).href,GM=""+new URL("diamond-t1-Dzja8ctl.webp",import.meta.url).href,HM=""+new URL("diamond-t2-DsNpG4qp.webp",import.meta.url).href,VM=""+new URL("diamond-t3-IQ1FObmT.webp",import.meta.url).href,WM=""+new URL("diamond-t4-D6XM7W2i.webp",import.meta.url).href,XM=""+new URL("fire-t1-DaFlIMfc.webp",import.meta.url).href,$M=""+new URL("fire-t2-BJqEDCY_.webp",import.meta.url).href,qM=""+new URL("fire-t3-Cgcvs9ME.webp",import.meta.url).href,YM=""+new URL("fire-t4-DB17CBah.webp",import.meta.url).href,ZM=""+new URL("forest-t1-B6LAucZ5.webp",import.meta.url).href,KM=""+new URL("forest-t2-BwP8LEDD.webp",import.meta.url).href,JM=""+new URL("forest-t3-MILuqiIC.webp",import.meta.url).href,QM=""+new URL("forest-t4-CrVNklkL.webp",import.meta.url).href,jM=""+new URL("gold-t1-BOkvVilM.webp",import.meta.url).href,ty=""+new URL("gold-t2-2EEXWMti.webp",import.meta.url).href,ey=""+new URL("gold-t3-DKB4ngrx.webp",import.meta.url).href,ny=""+new URL("gold-t4-BYgFEbEb.webp",import.meta.url).href,iy=""+new URL("ice-t1-BBJyx3NJ.webp",import.meta.url).href,sy=""+new URL("ice-t2-BazWIM_s.webp",import.meta.url).href,ry=""+new URL("ice-t3-BhFl85Nb.webp",import.meta.url).href,ay=""+new URL("ice-t4-DOHDhPPC.webp",import.meta.url).href,oy=""+new URL("spotted-t1-DfnRtWga.webp",import.meta.url).href,ly=""+new URL("spotted-t2-IZnGIHoM.webp",import.meta.url).href,cy=""+new URL("spotted-t3-i5m1b_2A.webp",import.meta.url).href,hy=""+new URL("spotted-t4-CPihD8jh.webp",import.meta.url).href,dy=""+new URL("thunder-t1-EKXiij-_.webp",import.meta.url).href,uy=""+new URL("thunder-t2-ooaCNS-_.webp",import.meta.url).href,fy=""+new URL("thunder-t3-By7M-ss_.webp",import.meta.url).href,py=""+new URL("thunder-t4-Bh91jOp4.webp",import.meta.url).href,my=""+new URL("white-t1-CweIfi3s.webp",import.meta.url).href,gy=""+new URL("white-t2-BxTkYwa6.webp",import.meta.url).href,xy=""+new URL("white-t3-7q2PWpq-.webp",import.meta.url).href,vy=""+new URL("white-t4-1SNBwGaS.webp",import.meta.url).href,_y=Object.assign({"../assets/magic-circles/awaken.webp":zM,"../assets/magic-circles/diamond-t1.webp":GM,"../assets/magic-circles/diamond-t2.webp":HM,"../assets/magic-circles/diamond-t3.webp":VM,"../assets/magic-circles/diamond-t4.webp":WM,"../assets/magic-circles/fire-t1.webp":XM,"../assets/magic-circles/fire-t2.webp":$M,"../assets/magic-circles/fire-t3.webp":qM,"../assets/magic-circles/fire-t4.webp":YM,"../assets/magic-circles/forest-t1.webp":ZM,"../assets/magic-circles/forest-t2.webp":KM,"../assets/magic-circles/forest-t3.webp":JM,"../assets/magic-circles/forest-t4.webp":QM,"../assets/magic-circles/gold-t1.webp":jM,"../assets/magic-circles/gold-t2.webp":ty,"../assets/magic-circles/gold-t3.webp":ey,"../assets/magic-circles/gold-t4.webp":ny,"../assets/magic-circles/ice-t1.webp":iy,"../assets/magic-circles/ice-t2.webp":sy,"../assets/magic-circles/ice-t3.webp":ry,"../assets/magic-circles/ice-t4.webp":ay,"../assets/magic-circles/spotted-t1.webp":oy,"../assets/magic-circles/spotted-t2.webp":ly,"../assets/magic-circles/spotted-t3.webp":cy,"../assets/magic-circles/spotted-t4.webp":hy,"../assets/magic-circles/thunder-t1.webp":dy,"../assets/magic-circles/thunder-t2.webp":uy,"../assets/magic-circles/thunder-t3.webp":fy,"../assets/magic-circles/thunder-t4.webp":py,"../assets/magic-circles/white-t1.webp":my,"../assets/magic-circles/white-t2.webp":gy,"../assets/magic-circles/white-t3.webp":xy,"../assets/magic-circles/white-t4.webp":vy}),ro={};for(const[i,t]of Object.entries(_y)){const e=i.split("/").pop().replace(".webp",""),[n,s]=e.split("-t");ro[s?`${n}:${s}`:n]=t}const Di=Math.PI*2,Tn=(i,t,e)=>i<t?t:i>e?e:i,ou=32,lu={fire:{main:16734736,hot:16761933,deep:9376256,ground:16742958},ice:{main:3982591,hot:14088191,deep:1000888,ground:8379647},thunder:{main:9389567,hot:14863615,deep:3476136,ground:11633663},forest:{main:6541110,hot:14221194,deep:1333792,ground:9099866},gold:{main:16756736,hot:16771466,deep:9064960,ground:16761402},diamond:{main:7325951,hot:15924223,deep:2060224,ground:13496063},white:{main:16763002,hot:16774882,deep:12085788,ground:16770754},spotted:{main:2285748,hot:14221302,deep:752226,ground:9433820}};function My(i=1,t=!1){return t?5:Tn(Math.round(i)||1,1,4)}const bl=new Map;function Kn(i,t){const e=t?`${i}:${t}`:"awaken";if(!bl.has(e)){const n=ro[e]||ro[`${i}:1`]||ro.awaken,s=new dg().load(n);s.colorSpace=mn,s.wrapS=s.wrapT=In,s.minFilter=$n,s.magFilter=nn,bl.set(e,s)}return bl.get(e)}function yy(i){for(let t=1;t<=4;t++)Kn(i,t);Kn(i,0)}function Sy(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const fe=i=>1-Math.pow(1-Tn(i,0,1),2.2);function Qf(i=1,t=!1){return t?3:i>=4?2:i>=2?1:0}const $a=[{circles:1,rings:0,glow:0,shards:8,radiusMul:.86,bloom:1,awaken:!1},{circles:2,rings:0,glow:.5,shards:18,radiusMul:.96,bloom:1,awaken:!1},{circles:2,rings:2,glow:.85,shards:32,radiusMul:1.06,bloom:1,awaken:!1},{circles:3,rings:3,glow:1,shards:32,radiusMul:1.16,bloom:1.15,awaken:!0}];function by(i){return(i.rune?6:0)+i.circles*5+i.rings*4+Math.round((i.glow||0)*6)+1+(i.awaken?12:0)+Math.min(12,Math.round(i.shards/3))}function Fi(i={}){return new Zt({transparent:!0,opacity:0,blending:ee,depthWrite:!1,depthTest:!0,toneMapped:!1,side:Ee,...i})}function wy(i,t,e,n,s){const r=new le;r.visible=!1,r.renderOrder=4,i.add(r);const a=(m,g,x)=>{const y=new F(t.plane,Fi({map:m,color:16777215}));return y.rotation.x=-Math.PI/2,y.position.y=g,y.renderOrder=x,r.add(y),y},o=a(Kn(s,1),.085,4),l=a(Kn(s,1),.095,5),c=a(Kn(s,0),.105,6),h=new F(t.plane,Fi({map:e.glow,color:n.ground}));h.rotation.x=-Math.PI/2,h.position.y=.05,r.add(h);const d=[];for(let m=0;m<3;m++){const g=new F(t.ripple,Fi({map:Kn(s,1),color:16777215}));g.rotation.x=-Math.PI/2,g.position.y=.115+m*.004,r.add(g),d.push(g)}const u=new Ze(t.shard,Fi({color:n.hot}),ou);u.frustumCulled=!1,u.count=0,u.instanceMatrix.setUsage(An),r.add(u);const f=new F(t.sphere,Fi({map:e.dot,color:n.hot}));r.add(f);const p=new Ne,_=Array.from({length:ou},()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,s:1,rot:0,spin:0,tilt:0,grav:-9}));return{group:r,circleA:o,circleB:l,circleC:c,glow:h,rings:d,shards:u,core:f,dummy:p,shardData:_,kind:null,t:0,dur:0,radius:2,power:1,evolved:0,stage:0,shardCount:0,ringCount:0,circleCount:0,seed:0,x:0,z:0,spinA:1,spinB:-1,grown:0}}function Ey(i,t,e,n,s){const r=new le;r.visible=!1,i.add(r);const a=new F(t.plane,Fi({map:Kn(s,1),color:16777215}));a.rotation.x=-Math.PI/2,a.position.y=.06,r.add(a);const o=new F(t.sphere,Fi({map:e.dot,color:n.hot}));return o.scale.setScalar(.5),o.position.y=.9,r.add(o),{group:r,sigil:a,spark:o,t:1,delay:0,dur:.5,radius:1.6,x:0,z:0}}function Ay(i,t,e,n,s){const r=Fi({map:Kn(s,2),color:16777215}),a=new F(t.plane,r);return a.rotation.x=-Math.PI/2,a.position.y=.03,a.visible=!1,a.renderOrder=2,i.add(a),{mesh:a,mat:r,t:0,life:0,radius:1,spin:0,dim:1,kind:null}}class Ty{constructor(t,e){this.scene=t,this.element=e,this.pal=lu[e]||lu.white,this.rnd=Sy(5370791),this.time=0,this.casts=0,this.tex={glow:Kf(),dot:Js(),wave:Zf()},yy(e),this.geo={plane:new rn(1,1),ripple:new rn(2,2),shard:new _n(.13,.52,4),sphere:new hn(.16,10,8)},this.rigs=Array.from({length:6},()=>wy(t,this.geo,this.tex,this.pal,e)),this.strikes=Array.from({length:6},()=>Ey(t,this.geo,this.tex,this.pal,e)),this.decals=Array.from({length:8},()=>Ay(t,this.geo,this.tex,this.pal,e)),this.cursor=0}cast(t,e,n,s={}){var c;const r=this.rigs.find(h=>h.t>=h.dur)||this.rigs[this.cursor++%this.rigs.length];this.resetRig(r),this.casts++,r.kind=t,r.x=e,r.z=n,r.t=0,r.power=Tn(s.level||1,1,6),r.evolved=s.evolved?1:0,r.stage=(c=s.stage)!=null?c:Qf(r.power,!!r.evolved),this.setCircleTier(r,My(r.power,!!r.evolved));const a=$a[r.stage];r.radius=(s.radius||3)*a.radiusMul,this.stage=r.stage;const o=r.power+r.evolved;r.group.position.set(e,0,n),r.group.visible=!0,r.seed=this.rnd()*Di;const l=qa[t]||qa.aura;if(r.dur=l.dur*(r.stage===3?1.12:1),r.spinA=l.spinA,r.spinB=l.spinB,r.circleA.rotation.z=this.rnd()*Di,r.circleB.rotation.z=this.rnd()*Di,r.circleC.rotation.z=this.rnd()*Di,this.seedShards(r,(l.shards||14)+o*3,l),t==="chain"){const h=s.targets||[];for(let d=0;d<h.length;d++){const[u,f]=h[d];this.strike(u,f,{delay:.05+d*.06,radius:(.62+o*.04)*a.radiusMul,bright:r.stage>=2?1.25:r.stage>=1?1.1:1})}}return r.ringCount=Math.min(a.rings,r.rings.length),r.circleCount=a.circles,this.setPalette(r),r}setCircleTier(t,e){if(t.tier===e)return;t.tier=e;const n=e>=5?4:e;t.circleA.material.map=Kn(this.element,n),t.circleB.material.map=Kn(this.element,Math.max(1,n-1)),t.circleC.material.map=Kn(this.element,0);for(const s of[t.circleA,t.circleB,t.circleC])s.material.needsUpdate=!0}setPalette(t){const{main:e,hot:n}=this.pal;t.glow.material.color.setHex(this.pal.ground),t.core.material.color.setHex(n);for(const s of t.rings)s.material.color.setHex(e);t.shards.material.color.setHex(n),t.circleB.material.color.setHex(15134460),t.circleC.material.color.setHex(16767400)}seedShards(t,e,n){var o,l;const s=Math.min(t.shardData.length,Math.round(e));t.shardCount=s;const r=t.radius,a=(o=n.spread)!=null?o:.6;for(let c=0;c<s;c++){const h=t.shardData[c],d=c/s*Di+this.rnd()*.6,u=r*(.25+this.rnd()*a);h.x=Math.cos(d)*u,h.z=Math.sin(d)*u,h.y=.35+this.rnd()*.5,h.vx=Math.cos(d)*(n.speed||3)*(.6+this.rnd()*.8),h.vz=Math.sin(d)*(n.speed||3)*(.6+this.rnd()*.8),h.vy=(n.up||3)*(.5+this.rnd()*.9),h.s=(n.scale||1)*(.75+this.rnd()*.6),h.rot=this.rnd()*Di,h.spin=(this.rnd()-.5)*12,h.tilt=this.rnd()*Di,h.grav=(l=n.grav)!=null?l:-9}}strike(t,e,n={}){const s=this.strikes.find(r=>r.t>=r.dur)||this.strikes[this.cursor++%this.strikes.length];return s.t=0,s.delay=n.delay||0,s.dur=n.dur||.55,s.radius=n.radius||1.6,s.x=t,s.z=e,s.group.position.set(t,0,e),s.group.visible=!0,s.bright=n.bright||1,s.spark.material.color.setHex(this.pal.hot),s}decal(t,e,n,s,r=2){var c;const a=(c=this.stage)!=null?c:2;if(a<1)return null;const o=this.decals.find(h=>h.t>=h.life)||this.decals[this.cursor++%this.decals.length];o.kind=t,o.t=0,o.life=a>=2?r:r*.6,o.dim=a>=2?1:.55,o.radius=Math.min(s,3.6)*(a>=2?1:.8),o.spin=t==="poison"?.35:.14,o.mesh.position.set(e,.03,n),o.mesh.rotation.z=this.rnd()*Di,o.mesh.scale.setScalar(o.radius*2),o.mesh.visible=!0;const l=t==="poison"?10354586:t==="frost"?14219007:t==="holy"?16773853:t==="shadow"?13611263:t==="wind"?14221302:16765613;return o.mat.color.setHex(l),o}resetRig(t){t.group.visible=!1;for(const e of[t.circleA,t.circleB,t.circleC,t.glow])e.material.opacity=0,e.scale.setScalar(.001),e.visible=!0;for(let e=0;e<t.rings.length;e++){const n=t.rings[e];n.material.opacity=0,n.scale.setScalar(.001),n.rotation.set(-Math.PI/2,0,0),n.position.set(0,.115+e*.004,0)}t.core.material.opacity=0,t.core.scale.setScalar(.001),t.shards.count=0,t.shardCount=0,t.ringCount=0,t.circleCount=0}update(t){var e;this.time+=t;for(const n of this.rigs){if(n.t>=n.dur){n.group.visible&&(n.group.visible=!1,n.shards.count=0);continue}n.t+=t;const s=Tn(n.t/n.dur,0,1);(qa[n.kind]||qa.aura).fn(this,n,s,t),this.updateShards(n,t,s),this.applyStage(n,s,t),this.hideEmptyLayers(n)}for(const n of this.strikes){if(n.t>=n.dur){n.group.visible&&(n.group.visible=!1);continue}n.t+=t;const s=n.t-n.delay;if(s<0)continue;const r=Tn(s/(n.dur-n.delay),0,1),a=Math.exp(-s*10);n.sigil.material.opacity=.9*(1-r)*(n.bright||1),n.sigil.scale.setScalar(n.radius*2*(.55+fe(r)*.7)),n.sigil.rotation.z+=t*2.2,n.spark.material.opacity=Math.exp(-s*12),n.spark.scale.setScalar(n.radius*(1.1+a*2.4)),n.spark.position.y=.55+.4*(1-r)}for(const n of this.decals){if(n.t>=n.life){n.mesh.visible&&(n.mesh.visible=!1);continue}n.t+=t;const s=n.t/n.life,r=Math.min(1,n.t/.15)*(1-Math.pow(s,3));n.mat.opacity=.34*((e=n.dim)!=null?e:1)*r*(.85+Math.sin(this.time*(n.kind==="poison"?6:3))*.15),n.mesh.rotation.z+=t*n.spin}}applyStage(t,e,n){const s=$a[t.stage];t.core.scale.x>1.8&&t.core.scale.setScalar(1.8),t.circleA.visible=!0,t.circleB.visible=t.circleCount>=2,t.circleC.visible=t.circleCount>=3,t.circleB.visible||(t.circleB.material.opacity=0),t.circleC.visible||(t.circleC.material.opacity=0),t.glow.visible=s.glow>0,s.glow>0?t.glow.material.opacity*=s.glow:t.glow.material.opacity=0;for(let r=0;r<t.rings.length;r++)t.rings[r].visible=r<t.ringCount,t.rings[r].visible&&(t.rings[r].material.opacity*=.5)}hideEmptyLayers(t){for(const e of[t.circleA,t.circleB,t.circleC,t.glow,t.core])e.visible&&!(e.material.opacity>.004)&&(e.visible=!1)}updateShards(t,e,n){var o;if(!t.shardCount){t.shards.count=0;return}const s=t.dummy,r=1-Math.pow(n,2);let a=0;for(let l=0;l<t.shardCount;l++){const c=t.shardData[l];if(t.kind==="haste"){const h=c.rot+this.time*8,d=t.radius*(.6+l%3*.16);c.x=Math.cos(h)*d,c.z=Math.sin(h)*d,c.y=.4+l%5*.5+n*1.6}else c.x+=c.vx*e,c.z+=c.vz*e,c.y+=c.vy*e,c.vy+=((o=c.grav)!=null?o:-9)*e,c.y<.1&&(c.y=.1,c.vy=0,c.vx*=.86,c.vz*=.86);s.position.set(c.x,c.y,c.z),s.rotation.set(c.tilt+this.time*c.spin,c.rot+this.time*c.spin*.7,0),s.scale.setScalar(Math.max(1e-4,c.s*(.55+r*.6))),s.updateMatrix(),t.shards.setMatrixAt(a++,s.matrix)}t.shards.count=a,t.shards.instanceMatrix.needsUpdate=!0}clear(){for(const t of this.rigs)t.t=t.dur,t.group.visible=!1,t.shards.count=0;for(const t of this.strikes)t.t=t.dur,t.group.visible=!1;for(const t of this.decals)t.t=t.life,t.mesh.visible=!1}info(){var n;const t=this.rigs.filter(s=>s.t<s.dur&&s.group.visible),e=s=>{var a;const r=$a[s.stage]||$a[0];return{rune:s.circleCount>=1,tier:(a=s.tier)!=null?a:1,circles:s.circleCount,rings:s.rings.filter(o=>o.visible).length,glow:r.glow,core:!0,awaken:r.awaken,rays:!1,disc:!1,crack:!1,dome:!1,pillars:0,spikes:0,shards:s.shardCount}};return{element:this.element,casts:this.casts,stage:(n=this.stage)!=null?n:null,rigs:t.length,strikes:this.strikes.filter(s=>s.t<s.dur&&s.group.visible).length,decals:this.decals.filter(s=>s.t<s.life&&s.mesh.visible).length,shards:this.rigs.reduce((s,r)=>s+(r.t<r.dur?r.shardCount:0),0),spikes:0,kinds:t.map(s=>s.kind),active:t.map(s=>{const r=e(s);return{kind:s.kind,stage:s.stage,level:s.power,evolved:!!s.evolved,radius:Number(s.radius.toFixed(3)),...r,lux:by(r)}})}}dispose(){for(const t of this.rigs){t.group.removeFromParent();for(const e of[t.circleA,t.circleB,t.circleC,t.glow,t.core])e.material.dispose();for(const e of t.rings)e.material.dispose();t.shards.material.dispose()}for(const t of this.strikes){t.group.removeFromParent();for(const e of[t.sigil,t.spark])e.material.dispose()}for(const t of this.decals)t.mesh.removeFromParent(),t.mat.dispose();Object.values(this.geo).forEach(t=>t.dispose()),Object.values(this.tex).forEach(t=>{var e;return(e=t.dispose)==null?void 0:e.call(t)})}}function De(i,t,e,n,s,r=1){i.material.opacity=e,i.scale.setScalar(t*2*r),i.rotation.z+=n*s}const qa={aura:{dur:.95,spinA:1.5,spinB:-2.4,shards:16,speed:3.4,up:5,spread:.9,scale:1.15,fn(i,t,e,n){const s=t.radius,r=Math.min(s,3.9),a=Math.min(1,e/.1),o=Math.pow(1-e,1.15),l=1+.05*Math.sin(t.seed+i.time*9);De(t.circleA,r*(.62+.42*fe(e))*l,.95*a*o,t.spinA,n),De(t.circleB,r*(.4+.3*fe(e))*l,.55*a*o,t.spinB,n),De(t.circleC,r*(.7+.5*fe(e)),.5*a*o,-1.2,n),t.glow.material.opacity=.26*a*o,t.glow.scale.setScalar(r*2.4*(1+.12*fe(e)));for(let c=0;c<t.ringCount;c++){const h=Tn((e-c*.1)/.85,0,1);t.rings[c].material.opacity=.55*Math.pow(1-h,1.3),t.rings[c].scale.setScalar(s*(.35+1.05*fe(h))),t.rings[c].position.y=.115+h*.25}t.core.material.opacity=Math.exp(-e*9),t.core.position.set(0,.7,0),t.core.scale.setScalar(s*(.22+e*.5))}},blizzard:{dur:1.3,spinA:-.45,spinB:.7,shards:20,speed:6.2,up:2.6,spread:.35,scale:1.35,fn(i,t,e,n){const s=t.radius,r=Math.min(s,3.9),a=Math.min(1,e/.14),o=Math.pow(1-e,1),l=1+.03*Math.sin(t.seed+i.time*4);De(t.circleA,r*(.55+.4*fe(e))*l,.9*a*o,t.spinA,n),De(t.circleB,r*(.36+.26*fe(e))*l,.5*a*o,t.spinB,n),De(t.circleC,r*(.62+.42*fe(e)),.45*a*o,.9,n),t.glow.material.opacity=.22*a*o,t.glow.scale.setScalar(r*2.5);for(let c=0;c<t.ringCount;c++){const h=Tn((e-c*.14)/.86,0,1);t.rings[c].material.opacity=.5*Math.pow(1-h,1.4),t.rings[c].scale.setScalar(s*(.3+1.15*fe(h))),t.rings[c].position.y=.115+h*.1}t.core.material.opacity=.8*Math.exp(-e*8),t.core.position.set(0,.5,0),t.core.scale.setScalar(s*(.2+e*.35))}},chain:{dur:.62,spinA:3.6,spinB:-4.4,shards:12,speed:4.2,up:6.5,spread:.6,scale:.9,fn(i,t,e,n){const s=t.radius,r=Math.min(s,3.9),a=.72+.28*Math.sin(i.time*41+t.seed*3),o=Math.min(1,e/.06),l=Math.exp(-e*3.2);De(t.circleA,r*(.45+.45*fe(e)),.95*o*l*a,t.spinA,n),De(t.circleB,r*(.3+.3*fe(e)),.6*o*l*a,t.spinB,n),De(t.circleC,r*(.55+.5*fe(e)),.4*o*l,-2,n),t.glow.material.opacity=.3*o*l,t.glow.scale.setScalar(r*2.2);for(let c=0;c<t.ringCount;c++){const h=Tn((e-c*.08)/.7,0,1);t.rings[c].material.opacity=.6*Math.pow(1-h,1.6),t.rings[c].scale.setScalar(s*(.3+.9*fe(h)))}t.core.material.opacity=Math.exp(-e*10)*a,t.core.position.set(0,1,0),t.core.scale.setScalar(s*(.2+e*.5))}},spores:{dur:1.6,spinA:.32,spinB:-.45,shards:14,speed:1.7,up:1.2,spread:.55,scale:.9,grav:-.4,fn(i,t,e,n){const s=t.radius,r=Math.min(s,3.9),a=Math.min(1,e/.2),o=Math.pow(1-e,.85),l=1+.05*Math.sin(i.time*2.2+t.seed);De(t.circleA,r*(.6+.36*fe(e))*l,.85*a*o,t.spinA,n),De(t.circleB,r*(.38+.24*fe(e)),.45*a*o,t.spinB,n),De(t.circleC,r*(.66+.4*fe(e)),.4*a*o,-.6,n),t.glow.material.opacity=.2*a*o,t.glow.scale.setScalar(r*2.6);for(let c=0;c<t.ringCount;c++){const h=Tn((e-c*.16)/.86,0,1);t.rings[c].material.opacity=.45*Math.pow(1-h,1.2),t.rings[c].scale.setScalar(s*(.32+1*fe(h)))}t.core.material.opacity=.45*Math.sin(Math.PI*Math.min(1,e*1.4)),t.core.position.set(0,.6,0),t.core.scale.setScalar(s*(.3+e*.3))}},shield:{dur:1.1,spinA:.9,spinB:-1.3,shards:14,speed:5.2,up:2.8,spread:.45,scale:1,fn(i,t,e,n){const s=t.radius,r=Math.min(s,3.9),a=Math.min(1,e/.12),o=Math.pow(1-e,1.1);De(t.circleA,r*(.58+.36*fe(e)),.95*a*o,t.spinA,n),De(t.circleB,r*(.4+.24*fe(e)),.55*a*o,t.spinB,n),De(t.circleC,r*(.66+.44*fe(e)),.45*a*o,-1.6,n),t.glow.material.opacity=.24*a*o,t.glow.scale.setScalar(r*2.3);for(let l=0;l<t.ringCount;l++){const c=Tn((e-l*.12)/.78,0,1);t.rings[l].material.opacity=.6*Math.pow(1-c,1.25),t.rings[l].scale.setScalar(s*(.4+.85*fe(c))),t.rings[l].position.y=.115+c*.4}t.core.material.opacity=.85*Math.exp(-e*7),t.core.position.set(0,.8,0),t.core.scale.setScalar(s*(.22+e*.35))}},starburst:{dur:1,spinA:3,spinB:-3.6,shards:20,speed:8,up:2,spread:.25,scale:1.5,fn(i,t,e,n){const s=t.radius,r=Math.min(s,3.9),a=Math.min(1,e/.06),o=Math.pow(1-e,1.2),l=1+.08*Math.exp(-e*12);De(t.circleA,r*(.72+.34*fe(e))*l,.98*a*o,t.spinA,n),De(t.circleB,r*(.46+.26*fe(e))*l,.6*a*o,t.spinB,n),De(t.circleC,r*(.8+.4*fe(e)),.5*a*o,-2.4,n),t.glow.material.opacity=.28*a*o,t.glow.scale.setScalar(r*2.2);for(let c=0;c<t.ringCount;c++){const h=Tn((e-c*.09)/.78,0,1);t.rings[c].material.opacity=.65*Math.pow(1-h,1.3),t.rings[c].scale.setScalar(s*(.3+1*fe(h)))}t.core.material.opacity=Math.exp(-e*8),t.core.position.set(0,.9,0),t.core.scale.setScalar(s*(.22+e*.5))}},shockwave:{dur:1.35,spinA:.7,spinB:-1,shards:14,speed:3.6,up:3.6,spread:.6,scale:.9,grav:-1.6,fn(i,t,e,n){const s=t.radius,r=Math.min(s,3.9),a=Math.min(1,e/.12),o=Math.pow(1-e,1.05);De(t.circleA,r*(.5+.55*fe(e)),.92*a*o,t.spinA,n),De(t.circleB,r*(.34+.34*fe(e)),.5*a*o,t.spinB,n),De(t.circleC,r*(.62+.6*fe(e)),.5*a*o,-1.4,n),t.glow.material.opacity=.26*a*o,t.glow.scale.setScalar(r*2.6*(1+.1*fe(e)));for(let l=0;l<t.ringCount;l++){const c=Tn((e-l*.13)/.84,0,1);t.rings[l].material.opacity=.55*Math.pow(1-c,1.4),t.rings[l].scale.setScalar(s*(.35+1.25*fe(c))),t.rings[l].position.y=.115+c*.18}t.core.material.opacity=Math.exp(-e*7),t.core.position.set(0,.8,0),t.core.scale.setScalar(s*(.25+e*.4))}},haste:{dur:1.6,spinA:4.2,spinB:-5.4,shards:16,speed:.2,up:.1,spread:0,scale:.95,fn(i,t,e,n){const s=t.radius,r=Math.min(s,3.9),a=Math.min(1,e/.1),o=Math.pow(1-e,1.05),l=1+.18*fe(e);De(t.circleA,r*(.55+.35*fe(e))*l,.9*a*o,t.spinA,n),De(t.circleB,r*(.38+.22*fe(e))*l,.5*a*o,t.spinB,n),De(t.circleC,r*(.6+.4*fe(e)),.45*a*o,-3,n),t.glow.material.opacity=.18*a*o,t.glow.scale.setScalar(r*2.4);for(let c=0;c<t.ringCount;c++){const h=Tn((e-c*.12)/.86,0,1);t.rings[c].material.opacity=.5*Math.pow(1-h,1.1),t.rings[c].scale.setScalar(s*(.4+.7*fe(h))),t.rings[c].position.y=.2+c*.3+e*.9}t.core.material.opacity=.4*Math.sin(Math.PI*Math.min(1,e*2)),t.core.position.set(0,.7,0),t.core.scale.setScalar(s*(.2+e*.3))}}},sh=9999,Cy=10,Ry=1.5,Py=4,Ly=.22,Iy=.12,Dy=.1,_o=["goblin-king","bone-knight","magma-golem","storm-wyvern","frost-lich","abyss-hydra","dune-scorpion","thunder-griffin","iron-titan","void-dragon"],rh={"goblin-king":"고블린 대왕","bone-knight":"해골 기사","magma-golem":"용암 골렘","storm-wyvern":"폭풍 와이번","frost-lich":"서리 리치","abyss-hydra":"심연의 히드라","dune-scorpion":"사막 스콜피온 킹","thunder-griffin":"천둥 그리핀","iron-titan":"강철 타이탄","void-dragon":"공허 드래곤 로드"},cu=[{id:"ruins",ko:"고대 폐허",sky:1183786,fog:1183786,hemiSky:12562687,hemiGround:1709360,key:16773344,rim:8019199,floor:16777215,sigil:9137407,accent:"#8b6cff",accentHex:9137407},{id:"ember",ko:"불의 협곡",sky:1772562,fog:1772562,hemiSky:16760976,hemiGround:2756108,key:16767408,rim:16738876,floor:16767432,sigil:16742972,accent:"#ff8a4c",accentHex:16742972},{id:"frost",ko:"서리 왕국",sky:857896,fog:857896,hemiSky:14085375,hemiGround:1055790,key:15398655,rim:5224152,floor:14479615,sigil:8050943,accent:"#7ad8ff",accentHex:8050943},{id:"storm",ko:"뇌운 고원",sky:1314854,fog:1314854,hemiSky:13681919,hemiGround:1314858,key:15788287,rim:10119935,floor:15129855,sigil:11570431,accent:"#b08cff",accentHex:11570431},{id:"abyss",ko:"심연 회랑",sky:528408,fog:528408,hemiSky:10471640,hemiGround:397338,key:13166847,rim:3116943,floor:13164776,sigil:5232832,accent:"#4fd8c0",accentHex:5232832},{id:"void",ko:"공허의 왕좌",sky:656402,fog:656402,hemiSky:16754896,hemiGround:1311759,key:16767212,rim:16727183,floor:16767210,sigil:16731540,accent:"#ff4d94",accentHex:16731540}],Ny=["고대의 문","무너진 광장","이끼 낀 회랑","폐허의 제단","폐허의 군주","불씨 협곡","용암 굽이","재의 계단","화염 성채","불의 왕좌","서리 관문","얼어붙은 호수","빙결의 탑","눈보라 성채","서리의 여왕","뇌운 고원","번개 협로","폭풍의 첨탑","천둥 신전","폭풍의 군주","심연 회랑","가라앉은 성","그림자 미궁","심연의 제단","심해의 왕좌","공허의 입구","부서진 차원","종말의 계단","공허의 성좌","드래곤의 왕좌"],Uy={slime:i=>Math.max(2.2,7-i*.16),bat:i=>i>=1?2+Math.min(2,i*.07):0,goblin:i=>i>=2?2.6+Math.min(1.4,(i-2)*.06):0,imp:i=>i>=4?1.6+Math.min(2.2,(i-4)*.1):0,skeleton:i=>i>=6?2.4:0,orc:i=>i>=9?2+Math.min(1.6,(i-9)*.09):0,wisp:i=>i>=11?1.6+Math.min(1.8,(i-11)*.1):0,gargoyle:i=>i>=13?1.8+Math.min(1,(i-13)*.08):0,knight:i=>i>=16?1.4+Math.min(1.6,(i-16)*.1):0,golem:i=>i>=18?.2+Math.min(.8,(i-18)*.06):0},Fy=["slime","bat","goblin","imp","skeleton","orc","wisp","gargoyle","knight","golem"];function ky(i,t){if(!t.length)return null;const e=t.filter(([r])=>r!=="slime"),n=e.length?e:t;return{type:n[(i*5+1)%n.length][0],mult:1.9}}function Oy(i){const t=Fy.map(n=>[n,Uy[n](i)]).filter(([,n])=>n>0),e=ky(i,t);if(e)for(const n of t)n[0]===e.type&&(n[1]*=e.mult);return{pool:t,flavor:e}}function jf(i){const t=Math.max(1,Math.floor(Number(i)||1));return _o[(t-1)%_o.length]}function ah(i){const t=Math.max(1,Math.floor(Number(i)||1));return Math.floor((t-1)/Cy)}function Pc(i){return Math.pow(Ry,ah(i))}function tp(i){return Math.min(Py,Pc(i))}function By(i){if(ah(i)<=0)return"";const e=tp(i);return`거대화 ×${String(Number(e.toFixed(3)))}`}function zy(i){const t=jf(i),e=i<=3?1:i<=6?2:i<=12?3:4,n={1:[.72],2:[.42,.88],3:[.36,.62,.9],4:[.3,.52,.74,.95]}[e],s=_o.filter(o=>o!==t),r=[],a=e-1;for(let o=0;o<a;o++)r.push({kind:s[(i+o*3)%s.length],frac:n[o]});return r.push({kind:t,frac:n[e-1]}),r}const Gy=(i,t,e)=>i<t?t:i>e?e:i,wl=new Map;function Hy(i){const t=Gy(Math.round(Number(i)||1),1,sh);if(wl.has(t))return wl.get(t);const e=cu[Math.min(cu.length-1,Math.floor((t-1)/5))],{pool:n,flavor:s}=Oy(t),r=zy(t),a=Math.round(60+Math.min(60,(t-1)*1.5)),o=jf(t),l=ah(t),c=tp(t),h=(1+(t-1)*.2)*(1+(Pc(t)-1)*.7),d={n:t,level:t,name:Ny[t-1]||`${e.ko} ${Math.floor((t-1)/5)+1}장`,theme:e,duration:a,waveCount:5+Math.floor(t/2),pool:n,flavor:s?s.type:null,bossPlan:r,bossTimes:r.map(u=>Math.round(a*u.frac)),bossKind:o,bossCycle:l,bossScale:c,bossScaleRaw:Pc(t),bossCycleLabel:By(t),hpMul:1+(t-1)*Ly,dmgMul:1+Math.min(8,(t-1)*Iy),speedMul:1+Math.min(.32,(t-1)*.008),bossHpMul:h,bossDmgMul:1+Math.min(8,(t-1)*Dy),maxEnemies:Math.min(420,110+t*7),batch:Math.min(12,3+Math.floor(t/3)),spawnInterval:Math.max(.16,.62-t*.012),goldMul:1+(t-1)*.18,gemMul:1+(t-1)*.12,firstClearGems:12+t*3};return d.bossNames=r.map(u=>rh[u.kind]),d.desc=`${e.ko} · ${a}초 · 보스 ${r.length} · 군단 ${d.batch}기 동시 습격`,wl.set(t,d),d}const Dn=Hy,hu={"goblin-king":[{id:"slam",name:"철퇴 내려찍기",shape:"circle",radius:3,windup:.95,active:.24,recover:.55,cd:3.4,dmgMul:1.3,effect:"slam",range:8,color:16756813},{id:"leap",name:"분노의 도약",shape:"circle",radius:3.4,windup:.8,active:.52,recover:.62,cd:5.2,dmgMul:1.55,effect:"leap",range:22,color:16747068},{id:"summon",name:"부하 소환",shape:"none",windup:1.05,active:.2,recover:.5,cd:8,effect:"summon",minions:[["goblin",3],["bat",2]],range:99,color:9355861}],"bone-knight":[{id:"sweep",name:"대검 휘두르기",shape:"cone",arc:2,radius:3.6,windup:.72,active:.28,recover:.5,cd:2.9,dmgMul:1.2,effect:"sweep",range:6,color:6742271},{id:"dash",name:"돌진 베기",shape:"line",length:10,width:1.7,windup:.75,active:.42,recover:.55,cd:4.8,dmgMul:1.45,effect:"dash",range:18,color:10478847},{id:"wave",name:"원거리 검기",shape:"cone",arc:1.1,radius:9,windup:.9,active:.25,recover:.5,cd:5.4,dmgMul:.62,effect:"volley",shots:5,spread:.5,bulletSpeed:6.6,range:16,color:6742271}],"magma-golem":[{id:"dualslam",name:"양팔 내려찍기",shape:"circle",radius:2.7,windup:1,active:.3,recover:.6,cd:3.1,dmgMul:1.35,effect:"dualslam",range:7,color:16734738},{id:"eruption",name:"용암 폭발",shape:"multi",radius:2,windup:1.2,active:.6,recover:.6,cd:6,dmgMul:.9,effect:"eruption",strikes:5,range:16,color:16742958},{id:"spin",name:"회전 화염탄",shape:"none",windup:.85,active:1.5,recover:.6,cd:5.6,dmgMul:.5,effect:"spiral",shots:14,bulletSpeed:5.2,range:99,color:16752704}],"storm-wyvern":[{id:"dive",name:"급강하",shape:"line",length:13,width:2.1,windup:.85,active:.45,recover:.65,cd:3.8,dmgMul:1.5,effect:"dash",range:20,color:11570431},{id:"bolts",name:"번개 낙뢰",shape:"multi",radius:1.9,windup:.95,active:.5,recover:.6,cd:4.8,dmgMul:1.05,effect:"eruption",strikes:3,range:16,color:10119935},{id:"gale",name:"폭풍 깃털",shape:"none",windup:.9,active:1.2,recover:.6,cd:5.8,dmgMul:.48,effect:"spiral",shots:16,bulletSpeed:6.2,range:99,color:13215487}],"frost-lich":[{id:"nova",name:"서리 폭발",shape:"circle",radius:5.2,windup:1.15,active:.32,recover:.7,cd:4.4,dmgMul:1.25,effect:"nova",range:99,color:9430783},{id:"spears",name:"빙창 세례",shape:"multi",radius:2,windup:.9,active:.38,recover:.6,cd:3.9,dmgMul:1.25,effect:"eruption",strikes:4,range:14,color:8050943},{id:"blink",name:"순간이동 참격",shape:"cone",arc:1.5,radius:4.2,windup:.8,active:.3,recover:.55,cd:6.2,dmgMul:1.15,effect:"blink",range:99,color:10938623}],"abyss-hydra":[{id:"breath3",name:"삼두 브레스",shape:"cone",arc:1.25,radius:7.5,windup:1,active:.5,recover:.55,cd:3.6,dmgMul:.78,effect:"breath3",shots:3,spread:.5,bulletSpeed:6.4,range:15,color:3790512},{id:"poisonpool",name:"독 웅덩이",shape:"none",windup:1.15,active:.2,recover:.55,cd:6.2,dmgMul:.5,effect:"zone",pools:3,radius:2.2,life:4.2,slow:.6,range:99,color:5232800},{id:"tentacles",name:"촉수 강타",shape:"none",windup:1,active:.3,recover:.6,cd:5.4,dmgMul:1,effect:"ringstrikes",strikes:8,radius:1.6,ring:4.4,range:99,color:3123343}],"dune-scorpion":[{id:"pincer",name:"집게 협공",shape:"cone",arc:2.2,radius:3.4,windup:.7,active:.3,recover:.5,cd:3,dmgMul:1.2,effect:"sweep",range:6,color:16758349},{id:"stingchain",name:"모래 추적 침",shape:"none",windup:.85,active:.2,recover:.55,cd:4.6,dmgMul:.9,effect:"chain",links:4,radius:1.7,gap:.32,range:20,color:16765562},{id:"sinkhole",name:"모래 늪",shape:"none",windup:1.25,active:.2,recover:.6,cd:6.4,dmgMul:.42,effect:"zone",pools:2,radius:3,life:5,slow:.45,range:99,color:14723168}],"thunder-griffin":[{id:"divebomb",name:"낙뢰 강하",shape:"line",length:13,width:2,windup:.8,active:.42,recover:.6,cd:3.5,dmgMul:1.5,effect:"dash",range:22,color:10470655},{id:"chainbolt",name:"연쇄 번개",shape:"none",windup:.9,active:.2,recover:.55,cd:4.4,dmgMul:.85,effect:"chain",links:5,radius:1.6,gap:.24,range:99,color:10930431},{id:"cyclone",name:"회오리 깃털",shape:"none",windup:.9,active:1.4,recover:.6,cd:5.6,dmgMul:.46,effect:"spiral",shots:18,bulletSpeed:6.4,range:99,color:13690111}],"iron-titan":[{id:"stomp",name:"지진 발구르기",shape:"circle",radius:4.4,windup:1,active:.3,recover:.65,cd:3.8,dmgMul:1.15,effect:"shockwave",waves:2,range:99,color:10466504},{id:"lasersweep",name:"회전 레이저",shape:"laser",length:15,width:.9,windup:1,active:2.2,recover:.7,cd:6,dmgMul:.8,effect:"laser",turnRate:1.35,range:99,color:16734794},{id:"missiles",name:"유도 미사일",shape:"none",windup:1,active:.3,recover:.6,cd:5.2,dmgMul:.95,effect:"eruption",strikes:6,radius:1.8,range:99,color:16753229}],"void-dragon":[{id:"voidbreath",name:"공허 브레스",shape:"cone",arc:1.55,radius:8.5,windup:1.05,active:.55,recover:.6,cd:3.9,dmgMul:.82,effect:"breath3",shots:3,spread:.52,bulletSpeed:6.8,range:16,color:13134847},{id:"singularity",name:"특이점",shape:"circle",radius:4,windup:1.2,active:1.4,recover:.7,cd:7,dmgMul:1.4,effect:"pull",pull:6.5,range:99,color:10112511},{id:"rifts",name:"차원 균열",shape:"none",windup:1.05,active:.3,recover:.6,cd:5.8,dmgMul:1,effect:"rift",rifts:5,radius:2,range:99,color:13659135}]};function ep(i){return hu[i]||hu["goblin-king"]}const np=[{id:"atk",icon:"⚔️",title:"예리한 발톱",desc:"공격력 +22%",max:8,tier:"atk"},{id:"aspd",icon:"💨",title:"폭풍의 날갯짓",desc:"공격속도 +15%",max:8,tier:"speed"},{id:"proj",icon:"🎯",title:"분열하는 숨결",desc:"기본 공격 투사체 +1",max:4,tier:"atk"},{id:"move",icon:"👣",title:"가벼운 발놀림",desc:"이동속도 +12%",max:5,tier:"speed"},{id:"crit",icon:"💥",title:"치명적인 일격",desc:"치명타 확률 +7%",max:5,tier:"crit"},{id:"magnet",icon:"🧲",title:"탐욕의 자석",desc:"경험치 획득 범위 +35%",max:4,tier:"util"},{id:"skill",icon:"✨",title:"속성 각성",desc:"속성 스킬 피해 +25%",max:6,tier:"skill"},{id:"skillSize",icon:"🌊",title:"확산하는 기운",desc:"속성 스킬 범위 +18%",max:4,tier:"skill"},{id:"maxhp",icon:"❤️",title:"굳건한 심장",desc:"최대 체력 +18% · 즉시 회복",max:6,tier:"hp"},{id:"regen",icon:"🌱",title:"재생하는 비늘",desc:"초당 체력 회복 +0.7%",max:4,tier:"hp"},{id:"pierce",icon:"➡️",title:"꿰뚫는 송곳니",desc:"기본 공격 관통 +1",max:3,tier:"atk"},{id:"cdr",icon:"⏱️",title:"가속하는 마나",desc:"속성 스킬 쿨타임 -8%",max:4,tier:"skill"},{id:"gold",icon:"💰",title:"황금의 눈",desc:"골드 +25% · 경험치 +10%",max:4,tier:"util"},{id:"evolve",icon:"🐲",title:"드래곤 각성",desc:"속성 스킬 각성 — 이펙트가 최대로 화려해집니다 (1회)",max:1,minLevel:5,tier:"evolve"}],ip=Object.fromEntries(np.map(i=>[i.id,i])),Mo=5,Vy={aura:"위력 +28% · 범위 +10% · 불기둥 +1",blizzard:"위력 +28% · 범위 +10% · 얼음 파편 +4",chain:"위력 +28% · 연쇄 +1 · 범위 +10%",spores:"위력 +28% · 범위 +10% · 포자 +3",shield:"보호막 +15% · 위력 +28% · 범위 +10%",starburst:"위력 +28% · 범위 +10%",shockwave:"위력 +28% · 밀치기 +8% · 범위 +10%",haste:"가속 지속 +0.4초 · 위력 +28% · 범위 +10%"};function Wy(i,t){var r;const e=Math.min(Mo,t+1),n=(r=i==null?void 0:i.skill)==null?void 0:r.kind,s=e===2||e===4?" · 이펙트 강화":"";return{id:"skillLv",icon:(i==null?void 0:i.icon)||"✨",title:(i==null?void 0:i.skillName)||"속성 스킬",desc:(Vy[n]||"위력 +28% · 범위 +10%")+s,lvLabel:`Lv.${t} → ${e}`,tag:i?`${i.ko} 속성`:"속성 스킬",color:(i==null?void 0:i.color)||"#ffd35c",max:Mo,tier:"element",element:!0}}function Xy(i,t,e=Math.random,n=3,s={}){const r=np.filter(c=>!((i[c.id]||0)>=c.max||c.minLevel&&t<c.minLevel)).map(c=>c.id==="evolve"?{...c,weight:1.7}:c),a=[];let o=null;if(s.elementMeta){const c=1+(i.skillLv||0);if(c<Mo){const h={...Wy(s.elementMeta,c),weight:1.9};r.push(h),i.skillLv||(o=h)}}o&&(a.push(o),r.splice(r.indexOf(o),1));const l=r.slice();for(;a.length<n&&l.length;){const c=l.reduce((u,f)=>u+(f.weight||1),0);let h=e()*c,d=l.length-1;for(let u=0;u<l.length;u++)if(h-=l[u].weight||1,h<=0){d=u;break}a.push(l.splice(d,1)[0])}for(;a.length<n;)a.push(ip.gold);return a.slice(0,n)}function du(i){return Math.round(10+Math.pow(i,1.42)*8)}const $y={},uu=45,qy=76,Yy=9.2,Zy=15,Vs=.62,El=.55,Ya=.62,En=.5,Ye=Math.PI*2,ni=(i,t,e)=>i<t?t:i>e?e:i,fu=(i,t,e)=>i+(t-i)*e,zn=(i,t,e,n)=>{const s=i-e,r=t-n;return s*s+r*r},pu=340,Za=new Ne,mu=new O,gu={fire:{speed:13,radius:.34,color:16742958,pierce:1,dmg:1,burn:1},ice:{speed:15,radius:.28,color:9430783,pierce:0,dmg:.72,spread:3,slow:.45},thunder:{speed:24,radius:.22,color:13215487,pierce:0,dmg:.85},forest:{speed:14,radius:.26,color:10933118,pierce:1,dmg:.9,homing:6},gold:{speed:9,radius:.5,color:16765788,pierce:2,dmg:1.5},diamond:{speed:27,radius:.2,color:14676991,pierce:2,dmg:1.05,crit:.15},white:{speed:19,radius:.26,color:16770754,pierce:0,dmg:.9,push:2.2},spotted:{speed:16,radius:.3,color:10483164,pierce:0,dmg:.9,bounces:3}};class Ky{constructor(t,e,n={}){this.canvas=t,this.overlay=e,this.octx=e.getContext("2d"),this.dragon=n.dragon,this.meta=n.meta,this.sfx=n.sfx,this.perms=n.perms||(this.meta?this.meta.perms:{}),this.onLevelUp=n.onLevelUp||(()=>{}),this.onEnd=n.onEnd||(()=>{}),this.onHud=n.onHud||(()=>{}),this.onEvent=n.onEvent||(()=>{}),this.timeScale=1,this.ok=!1,this.adaptive=n.adaptive!==!1,this.raf=0,this.last=0,this.hudT=0,this.paused=!1,this.ended=!1,this.levelupOpen=!1,this.ready=!1,this.damageNumbers=[],this.pendingLevels=0,this.rng=nS(2654435769);try{this.renderer=new cM({canvas:t,antialias:!1,alpha:!1,stencil:!1,depth:!0,powerPreference:"high-performance"}),this.dprHardMax=Math.min(window.devicePixelRatio||1,2),this.dprMax=Math.min(this.dprHardMax,1.5),this.dpr=this.dprMax,this.renderer.setPixelRatio(this.dpr),this.renderer.setClearColor(1183786,1),this.renderer.outputColorSpace=mn,this.perfT=0,this.perfFrames=0,this.perfGood=0,this.refresh=60,this.refreshKnown=!1,this._rawSamples=null,this._overlayDirty=!1,this.ok=!0}catch(o){this.ok=!1,this.glError=o;return}this.scene=new fm,this.scene.background=new Xt(1183786),this.scene.fog=new Yc(1183786,60,140),this.camera=new Hn(uu,1,.1,200),this.camOffset=new O(0,13,10),this.camZoom=1,this.camLook=new O,this.camShake=0;const s=new ug(12562687,1709360,1.45);this.scene.add(s),this.hemi=s;const r=new Id(16773344,1.85);r.position.set(9,18,7),this.scene.add(r),this.keyLight=r;const a=new Id(8019199,.9);a.position.set(-8,10,-10),this.scene.add(a),this.rimLight=a,this.stage=n.stage||Dn(1),this.terrain=kM({renderer:this.renderer,scene:this.scene,rng:this.rng}),this.ground=this.terrain.floor,this.applyTheme(this.stage.theme),this.buildHero(),this.buildPools(),this.resetState(),this._boundResize=()=>this.resize(),window.addEventListener("resize",this._boundResize),this.resize(),this.ready=!0}applyTheme(t){var e,n,s;t&&(this.theme=t,this.scene.background&&this.scene.background.setHex(t.sky),this.scene.fog&&this.scene.fog.color.setHex(t.fog),this.hemi&&(this.hemi.color.setHex(t.hemiSky),this.hemi.groundColor.setHex(t.hemiGround)),this.keyLight&&this.keyLight.color.setHex(t.key),this.rimLight&&this.rimLight.color.setHex(t.rim),(e=this.renderer)==null||e.setClearColor(t.sky,1),(s=(n=this.terrain)==null?void 0:n.tint)==null||s.call(n,t))}setStage(t){this.stage=t||this.stage||Dn(1),this.applyTheme(this.stage.theme);const e=this.stage.bossScale||1;return this.camZoom=1+Math.min(.45,(e-1)*.18),this.ok&&this.resize(),this.stage}get boss(){return this.bosses.find(t=>t.alive)||this.bosses[0]||null}buildHero(){this.hero3d=uM(this.dragon,{scale:1.12*Vs}),this.scene.add(this.hero3d.group),this.hero={x:0,z:0,vx:0,vz:0,aim:0,invuln:0,hurtFlash:0,contactCd:0};const t=new F(new Cn(.62,20),new Zt({color:0,transparent:!0,opacity:.38,depthWrite:!1}));t.rotation.x=-Math.PI/2,t.position.y=.02,t.scale.setScalar(Vs),this.heroShadow=t,this.scene.add(t);const e=new F(new rn(2.6,2.6),new Zt({map:zr(),color:16777215,transparent:!0,opacity:.28,blending:ee,depthWrite:!1,toneMapped:!1}));e.rotation.x=-Math.PI/2,e.position.y=.03,this.heroGlow=e,this.scene.add(e);const n=new F(new aa(.86,1,56),new Zt({color:16777215,transparent:!0,opacity:0,blending:ee,side:Ee,depthWrite:!1,toneMapped:!1}));n.rotation.x=-Math.PI/2,n.position.y=.04,this.auraRing=n,this.scene.add(n),this.shieldMesh=new F(new hn(1.15,16,12),new Zt({color:16765788,transparent:!0,opacity:0,blending:ee,depthWrite:!1,toneMapped:!1,side:Ee})),this.shieldMesh.position.y=1*Vs,this.shieldMesh.scale.setScalar(Vs),this.scene.add(this.shieldMesh)}buildPools(){this.enemyMeshes={};for(const[u,f]of Object.entries(ns)){const p=new Ze(LM(u),CM(u),f.cap);p.instanceMatrix.setUsage(An),p.frustumCulled=!1,p.count=0;const _=new Float32Array(f.cap*3).fill(1);p.instanceColor=new Mi(_,3),p.instanceColor.setUsage(An),this.scene.add(p),this.enemyMeshes[u]=p}this._enemyEntries=Object.entries(this.enemyMeshes),this._typeKeys=Object.keys(this.enemyMeshes);const t=RM();this.slimeCoreMesh=new Ze(t.geometry,t.material,ns.slime.cap),this.slimeCoreMesh.instanceMatrix.setUsage(An),this.slimeCoreMesh.frustumCulled=!1,this.slimeCoreMesh.count=0,this.scene.add(this.slimeCoreMesh);const e=PM();this.slimeFaceMesh=new Ze(e.geometry,e.material,ns.slime.cap),this.slimeFaceMesh.instanceMatrix.setUsage(An),this.slimeFaceMesh.frustumCulled=!1,this.slimeFaceMesh.count=0,this.slimeFaceMesh.renderOrder=5,this.scene.add(this.slimeFaceMesh);const n=new Zt({color:0,transparent:!0,opacity:.24,depthWrite:!1});this.shadowMesh=new Ze(new Cn(.5,12),n,pu+8),this.shadowMesh.instanceMatrix.setUsage(An),this.shadowMesh.frustumCulled=!1,this.shadowMesh.count=0,this.scene.add(this.shadowMesh);const s=new or(1,1),r=new Zt({color:16777215,transparent:!0,opacity:.95,blending:ee,depthWrite:!1,toneMapped:!1});this.projMesh=new Ze(s,r,180),this.projMesh.instanceMatrix.setUsage(An),this.projMesh.frustumCulled=!1,this.projMesh.count=0,this.projMesh.instanceColor=new Mi(new Float32Array(540).fill(1),3),this.scene.add(this.projMesh);const a=new Zt({map:Js(),color:16777215,transparent:!0,opacity:.55,blending:ee,depthWrite:!1,toneMapped:!1,side:Ee});this.projGlow=new Ze(new rn(1,1),a,180),this.projGlow.instanceMatrix.setUsage(An),this.projGlow.frustumCulled=!1,this.projGlow.count=0,this.projGlow.instanceColor=new Mi(new Float32Array(540).fill(1),3),this.projGlow.renderOrder=2,this.scene.add(this.projGlow),this.bulletMesh=new Ze(new or(1,0),new Zt({color:16777215,transparent:!0,opacity:.95,blending:ee,depthWrite:!1,toneMapped:!1}),180),this.bulletMesh.instanceMatrix.setUsage(An),this.bulletMesh.frustumCulled=!1,this.bulletMesh.count=0,this.bulletMesh.instanceColor=new Mi(new Float32Array(540).fill(1),3),this.scene.add(this.bulletMesh),this.gemMesh=new Ze(new Vn(1,1),new Zt({color:16777215,transparent:!0,opacity:.95,blending:ee,depthWrite:!1,toneMapped:!1}),320),this.gemMesh.instanceMatrix.setUsage(An),this.gemMesh.frustumCulled=!1,this.gemMesh.count=0,this.gemMesh.instanceColor=new Mi(new Float32Array(320*3).fill(1),3),this.scene.add(this.gemMesh),this.gemGlow=new Ze(new rn(1,1),new Zt({map:Js(),color:16777215,transparent:!0,opacity:.4,blending:ee,depthWrite:!1,toneMapped:!1,side:Ee}),320),this.gemGlow.instanceMatrix.setUsage(An),this.gemGlow.frustumCulled=!1,this.gemGlow.count=0,this.gemGlow.instanceColor=new Mi(new Float32Array(320*3).fill(1),3),this.gemGlow.renderOrder=2,this.scene.add(this.gemGlow),this.trail=new ru(this.scene,{count:380,texture:Js(),size:1}),this.flare=new ru(this.scene,{count:90,texture:FM(),size:1});const o=420,l=new Float32Array(o*3),c=new Float32Array(o*3);for(let u=0;u<o;u++)l[u*3+1]=-999;const h=new Ae;h.setAttribute("position",new He(l,3)),h.setAttribute("color",new He(c,3));const d=new Eo({size:.22,map:zr(),vertexColors:!0,transparent:!0,opacity:1,blending:ee,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1});this.points=new Jc(h,d),this.points.frustumCulled=!1,this.scene.add(this.points),this.particleGeo=h,this.particleMat=d,this.particles=Array.from({length:o},()=>({life:0,max:1,x:0,y:-999,z:0,vx:0,vy:0,vz:0,r:1,g:1,b:1,grav:0})),this.particleCursor=0,this.rings=new OM(this.scene,{slots:10}),this.telegraph=new BM(this.scene,{slots:10}),this._typeLists={};for(const u of Object.keys(this.enemyMeshes))this._typeLists[u]=[];this.bosses=[]}resetState(){var t,e;this.stage=this.stage||Dn(1),this.stats=Ui(this.dragon,{perms:this.perms,run:{levels:{}}}),(!this.skillfx||this.skillfx.element!==this.stats.element)&&((t=this.skillfx)==null||t.dispose(),this.skillfx=new Ty(this.scene,this.stats.element)),this.skillfx.clear(),this.skillCasts=0,this.skillFlash=null,this.levels={},this.time=0,this.wave=1,this.kills=0,this.goldEarned=0,this.gemsEarned=0,this.level=1,this.xp=0,this.xpNeed=du(1),this.hp=this.stats.maxHp,this.maxHp=this.stats.maxHp,this.shield=0,this.hasteT=0,this.hero.invuln=0,this.hero.hurtFlash=0,this.hero.contactCd=0,this.attackCd=.35,this.skillCd=1.2,this.spawnCd=.4,this.bossIndex=0,this.bossSpawned=0,this.bossesSpawned=0,this.dmgDone=0;for(const n of this.bosses||[])this.removeBossBody(n);this.bosses=[],this.strikes=[],this.chains=[],this.shockwaves=[],this.lasers=[],this.pulls=[],this.clearHazards(),this.hero.slowT=0,(e=this.telegraph)==null||e.clear(),this.enemies=[],this.projectiles=[],this.bullets=[],this.gems=[],this.damageNumbers.length=0,this.pendingLevels=0,this.ended=!1,this.paused=!1,this.levelupOpen=!1,this.moveX=0,this.moveZ=0,this.attackPulse=0,this.keys=new Set,this.gameOverReason=null,this.startedAt=performance.now(),this.auraRing.material.color.setHex(parseInt(this.stats.elementMeta.color.slice(1),16)),this.lastHud=null}resize(){var l,c;if(!this.ok)return;const t=this.canvas.getBoundingClientRect(),e=Math.max(1,Math.round(t.width||window.innerWidth)),n=Math.max(1,Math.round(t.height||window.innerHeight));this.renderer.setSize(e,n,!1),this.camera.aspect=e/n;const r=Math.max(Yy,Zy*this.camera.aspect)*(this.camZoom||1)/(2*Math.tan(uu*Math.PI/360)*this.camera.aspect),a=qy*Math.PI/180;this.camOffset.set(0,Math.sin(a)*r,Math.cos(a)*r),this.camera.updateProjectionMatrix();const o=Math.min(window.devicePixelRatio||1,1.5);this.overlay.width=Math.round(e*o),this.overlay.height=Math.round(n*o),this.overlay.style.width=`${e}px`,this.overlay.style.height=`${n}px`,this.vw=e,this.vh=n,this.odpr=o,this._flashColor=((c=(l=this.stats)==null?void 0:l.elementMeta)==null?void 0:c.color)||"#ffffff",this._flashGrad=null,this.placeCamera()}placeCamera(){if(!this.ok)return;const t=this.hero||{x:0,z:0};this.camera.position.set(t.x+this.camOffset.x,this.camOffset.y,t.z+this.camOffset.z),this.camLook.set(t.x,0,t.z),this.camera.lookAt(this.camLook),this.camera.updateMatrixWorld()}viewBounds(t=0){const e=this.camera,n=e.position;let s=1/0,r=-1/0,a=1/0,o=-1/0;const l=mu;for(let c=0;c<9;c++){l.set(c%3-1,Math.floor(c/3)-1,.5).unproject(e);const h=l.y-n.y;if(h>-1e-4)continue;const d=-n.y/h,u=n.x+(l.x-n.x)*d,f=n.z+(l.z-n.z)*d;u<s&&(s=u),u>r&&(r=u),f<a&&(a=f),f>o&&(o=f)}return{minX:s-t,maxX:r+t,minZ:a-t,maxZ:o+t,cx:(s+r)/2,cz:(a+o)/2,w:r-s,h:o-a}}ndcOf(t,e,n){return new O(t,e,n).project(this.camera)}offscreenPoint(t=.8,e=2.2){const n=this.viewBounds(),s=Math.max(.001,n.maxX-n.minX),r=Math.max(.001,n.maxZ-n.minZ);let a=this.rng()*2*(s+r);const o=t+this.rng()*e;return a<s?{x:n.minX+a,z:n.minZ-o}:(a-=s,a<s?{x:n.minX+a,z:n.maxZ+o}:(a-=s,a<r?{x:n.maxX+o,z:n.minZ+a}:(a-=r,{x:n.minX-o,z:n.minZ+Math.min(a,r)})))}bindInput(){const t=this.canvas.parentElement||this.canvas;this.pointer={active:!1,id:null,ox:0,oy:0,x:0,y:0};const e=n=>{const s=this.canvas.getBoundingClientRect();return{x:n.clientX-s.left,y:n.clientY-s.top}};this._onDown=n=>{if(this.paused||this.ended)return;const s=e(n);if(this.pointer.active=!0,this.pointer.id=n.pointerId,this.pointer.ox=s.x,this.pointer.oy=s.y,this.pointer.x=s.x,this.pointer.y=s.y,t.setPointerCapture)try{t.setPointerCapture(n.pointerId)}catch{}this.onEvent&&this.onEvent("joystick")},this._onMove=n=>{if(!this.pointer.active)return;const s=e(n);this.pointer.x=s.x,this.pointer.y=s.y;const r=s.x-this.pointer.ox,a=s.y-this.pointer.oy,o=Math.hypot(r,a),l=8,c=62;if(o>l){const h=Math.min(1,(o-l)/(c-l));this.moveX=r/o*h,this.moveZ=a/o*h}else this.moveX=0,this.moveZ=0},this._onUp=n=>{this.pointer&&n.pointerId!==this.pointer.id||(this.pointer.active=!1,this.moveX=0,this.moveZ=0)},this._onKey=n=>{const s=n.key.toLowerCase();["arrowup","arrowdown","arrowleft","arrowright","w","a","s","d"].includes(s)&&(this.keys.add(s),n.preventDefault(),this.syncKeys())},this._onKeyUp=n=>{const s=n.key.toLowerCase();this.keys.delete(s)&&this.syncKeys()},t.addEventListener("pointerdown",this._onDown),t.addEventListener("pointermove",this._onMove),t.addEventListener("pointerup",this._onUp),t.addEventListener("pointercancel",this._onUp),window.addEventListener("keydown",this._onKey),window.addEventListener("keyup",this._onKeyUp),this._el=t}syncKeys(){const t=this.keys;let e=0,n=0;(t.has("a")||t.has("arrowleft"))&&(e-=1),(t.has("d")||t.has("arrowright"))&&(e+=1),(t.has("w")||t.has("arrowup"))&&(n-=1),(t.has("s")||t.has("arrowdown"))&&(n+=1);const s=Math.hypot(e,n)||1;e||n?(this.moveX=e/s,this.moveZ=n/s,this.keyboardActive=!0):this.keyboardActive&&(this.keyboardActive=!1,this.moveX=0,this.moveZ=0)}unbindInput(){const t=this._el;t&&(t.removeEventListener("pointerdown",this._onDown),t.removeEventListener("pointermove",this._onMove),t.removeEventListener("pointerup",this._onUp),t.removeEventListener("pointercancel",this._onUp),window.removeEventListener("keydown",this._onKey),window.removeEventListener("keyup",this._onKeyUp))}start(){var e,n;if(!this.ok)return;this.stop(),this.resetState(),this.bindInput(),(n=(e=this.renderer).compile)==null||n.call(e,this.scene,this.camera),this.last=performance.now(),this.running=!0,this.perfT=0,this.perfFrames=0,this.perfGood=0;const t=s=>{if(!this.running)return;this.raf=requestAnimationFrame(t);const r=(s-this.last)/1e3;this.last=s,this.learnRefresh(r);const a=Math.min(.05,r)*this.timeScale;!this.paused&&!this.ended&&this.update(a),this.render(a),this.tuneResolution(r)};this.raf=requestAnimationFrame(t)}learnRefresh(t){if(this.refreshKnown||t<=0||t>.04)return;const e=this._rawSamples||(this._rawSamples=[]);if(e.push(t),e.length<24)return;const n=e.slice().sort((r,a)=>r-a),s=1/n[n.length>>1];this.refresh=s>75?120:s>65?90:60,this.refreshKnown=!0,this._rawSamples=null}tuneResolution(t){var l;if(!this.ok||!this.running||!this.adaptive||t<=0||t>.4||(this.perfT+=t,this.perfFrames++,this.perfT<1))return;const e=this.perfT/this.perfFrames;if(this.perfT=0,this.perfFrames=0,this.paused||this.ended)return;const n=1/(this.refresh||60),s=n*1.12,r=n*1.42,a=this.dpr;let o=a;e>r&&a>1.001?(o=Math.max(1,a-.15),this.perfGood=0):a<this.dprMax-.001?e<s?(this.perfGood++,this.perfGood>=2&&(o=Math.min(this.dprMax,a+.15))):this.perfGood=0:this.dprMax<this.dprHardMax-.001&&e<s*.8?(this.perfGood++,this.perfGood>=2&&(this.dprMax=Math.min(this.dprHardMax,this.dprMax+.25),o=Math.min(this.dprMax,a+.25))):this.perfGood=0,Math.abs(o-a)>.001&&(this.dpr=o,this.perfGood=0,this.renderer.setPixelRatio(o),this.resize(),(l=this.onEvent)==null||l.call(this,"resolution",{dpr:+o.toFixed(2)}))}stop(){this.running=!1,cancelAnimationFrame(this.raf),this.unbindInput()}dispose(){var t,e,n,s,r,a,o,l;this.stop(),window.removeEventListener("resize",this._boundResize);for(const c of this.bosses||[])this.removeBossBody(c);this.bosses=[],this.clearHazards(),(e=(t=this.telegraph)==null?void 0:t.dispose)==null||e.call(t),(s=(n=this.skillfx)==null?void 0:n.dispose)==null||s.call(n),this.skillfx=null,this.hero3d&&this.hero3d.dispose(),(r=this.terrain)==null||r.dispose(),(o=(a=this.rings)==null?void 0:a.dispose)==null||o.call(a),(l=this.scene)==null||l.traverse(c=>{c.geometry&&c.geometry.dispose(),c.material&&(Array.isArray(c.material)?c.material:[c.material]).forEach(d=>d.dispose())}),this.renderer&&this.renderer.dispose(),IM()}update(t){var f;this.time+=t;const e=this.stage||(this.stage=Dn(1)),n=e.duration/Math.max(1,e.waveCount);this.wave=Math.min(e.waveCount,Math.floor(this.time/n)+1),this.hero.slowT>0&&(this.hero.slowT=Math.max(0,this.hero.slowT-t));const s=this.stats.speed*(this.hasteT>0?1.55:1)*(this.hero.slowT>0?.55:1),r=Math.hypot(this.moveX,this.moveZ);if(r>.02){const p=this.moveX/Math.max(1,r),_=this.moveZ/Math.max(1,r);this.hero.x+=p*s*t*Math.min(1,r),this.hero.z+=_*s*t*Math.min(1,r),this.hero.aim=Math.atan2(p,_)}const a=55;this.hero.x=ni(this.hero.x,-a,a),this.hero.z=ni(this.hero.z,-a,a),this.hasteT>0&&(this.hasteT-=t),this.hero.invuln>0&&(this.hero.invuln-=t),this.hero.contactCd>0&&(this.hero.contactCd=Math.max(0,this.hero.contactCd-t)),this.hero.hurtFlash>0&&(this.hero.hurtFlash-=t);const o=this.stats.regen+(this.stats.element==="forest"?this.stats.skill.regen:0);o>0&&this.hp>0&&(this.hp=Math.min(this.maxHp,this.hp+this.maxHp*o*t));const l=this.nearestEnemy(this.hero.x,this.hero.z,13);l&&(this.hero.aim=Math.atan2(l.x-this.hero.x,l.z-this.hero.z)),this.attackCd-=t;const c=this.stats.aspd*(this.hasteT>0?1.35:1);this.attackCd<=0&&l&&(this.fireBasic(l),this.attackCd=1/Math.max(.15,c)),this.skillCd-=t,this.skillCd<=0&&(this.castSkill(),this.skillCd=Math.max(.5,this.stats.skill.cd*this.stats.skillCd));const h=this.bosses.some(p=>p.alive);if(this.time<e.duration||h){this.spawnCd-=t;const p=Math.min(1,this.time/e.duration);let _=ni(e.spawnInterval*(1-p*.4),.12,.7);this.time>e.duration&&(_*=2.2),this.spawnCd<=0&&(this.spawnWave(),this.spawnCd=_)}for(;this.bossIndex<e.bossTimes.length&&this.time>=e.bossTimes[this.bossIndex];)this.spawnBoss(e.bossPlan[this.bossIndex].kind),this.bossIndex++;this.updateEnemies(t),this.updateProjectiles(t),this.updateBullets(t),this.updateGems(t),this.updateParticles(t),this.updateRings(t),this.updateBosses(t),this.updateStrikes(t),this.updateChains(t),this.updateZones(t),this.updateShockwaves(t),this.updateLasers(t),this.updatePulls(t),this.telegraph.update(t),(f=this.skillfx)==null||f.update(t),this.skillFlash&&(this.skillFlash.t+=t,this.skillFlash.t>=this.skillFlash.dur&&(this.skillFlash=null)),this.hero3d.group.position.set(this.hero.x,0,this.hero.z),this.heroShadow.position.set(this.hero.x,.02,this.hero.z),this.heroGlow.position.set(this.hero.x,.03,this.hero.z),this.heroGlow.material.color.setHex(parseInt(this.stats.elementMeta.color.slice(1),16));const d=Math.min(1,Math.hypot(this.moveX,this.moveZ));if(this.hero3d.update(t,{moving:d,aim:this.hero.aim,attack:this.attackPulse>0,hurt:this.hero.hurtFlash>0?1:0,haste:this.hasteT>0?1:0}),this.attackPulse>0&&(this.attackPulse-=t*4),this.stats.element,["aura","blizzard","spores"].includes(this.stats.skill.kind)){const p=Math.max(1.2,this.stats.skill.radius*this.stats.skillRadius);this.auraRing.position.set(this.hero.x,.04,this.hero.z),this.auraRing.scale.setScalar(p),this.auraRing.material.opacity=.16+Math.sin(this.time*4)*.05}else this.auraRing.material.opacity=0;if(this.shieldMesh.position.set(this.hero.x,1*Vs,this.hero.z),this.shieldMesh.material.opacity=this.shield>0?.16+Math.sin(this.time*6)*.05:0,this.shieldMesh.material.color.setHex(parseInt(this.stats.elementMeta.color.slice(1),16)),this.hudT+=t,this.hudT>.08){this.hudT=0;const p=this.hudState(),_=`${Math.round(p.hp)}|${p.level}|${p.kills}|${p.gold}|${p.gems}|${p.wave}|${Math.floor(p.time)}|${p.skillLevel}|${p.bosses.map(m=>`${m.kind}:${m.hpPct.toFixed(2)}`).join(",")}`;_!==this.lastHud&&(this.lastHud=_,this.onHud(p))}this.hp<=0&&!this.ended&&this.finish(!1,"hp"),this.checkStageClear()}nearestEnemy(t,e,n=999){let s=null,r=n*n;for(const a of this.enemies){if(!a.active)continue;const o=zn(t,e,a.x,a.z);o<r&&(r=o,s=a)}for(const a of this.bosses){if(!a.alive)continue;const o=zn(t,e,a.x,a.z);o>n*n||(o<r*6.25||o<12.25)&&(r=o,s=a)}return s}fireBasic(t){var c,h;const e=this.stats.element,n=gu[e]||gu.white,s=(n.spread||1)+Math.max(0,this.stats.projectiles-1),r=Math.atan2(t.x-this.hero.x,t.z-this.hero.z),a=this.stats.crit+(n.crit||0);for(let d=0;d<s;d++){const u=s>1?(d-(s-1)/2)*.14:0,f=r+u,p=this.rng()<a;let _=this.stats.atk*(n.dmg||1)*(.9+this.rng()*.2);p&&(_*=this.stats.critMul),this.projectiles.push({x:this.hero.x+Math.sin(f)*.6,z:this.hero.z+Math.cos(f)*.6,y:1.15,vx:Math.sin(f)*n.speed,vz:Math.cos(f)*n.speed,life:1.35,r:n.radius,dmg:_,crit:p,pierce:(n.pierce||0)+this.stats.pierce,hits:new Set,kind:e,color:n.color,burn:n.burn,slow:n.slow,push:n.push,homing:n.homing,bounces:n.bounces,trailT:0})}this.attackPulse=1;const o=this.hero.x+Math.sin(r)*.55,l=this.hero.z+Math.cos(r)*.55;this.flare.emit(o,1.1,l,.55,n.color,.15,1),this.trail.emit(o,1.1,l,.5,n.color,.18),(h=(c=this.sfx)==null?void 0:c.shoot)==null||h.call(c,e)}castSkill(){var f,p,_,m,g,x,y,M,b,w,v,S,C,T,R,N,z,I,G,W;const t=this.stats.skill,e=this.stats.skillMult*(this.stats.evolved?1.8:1),n=t.radius*this.stats.skillRadius*(this.stats.evolved?1.25:1),s=this.stats.atk,r=this.stats.element,a=parseInt(this.stats.elementMeta.color.slice(1),16),o=this.hero.x,l=this.hero.z,c=this.stats.skillLevel,h=Qf(c,this.stats.evolved),d=[.18,.45,.8,1][h],u={radius:n,level:c,evolved:this.stats.evolved,stage:h};switch(this.skillCasts=(this.skillCasts||0)+1,this.skillFlash={t:0,dur:h===0?.2:.32,color:a,power:d},(p=(f=this.sfx)==null?void 0:f.skill)==null||p.call(f,r),t.kind){case"aura":{this.spawnRing(o,l,a,.45,n*.92,.3);const B=s*t.mult*e;this.damageArea(o,l,n,B,{burn:1.2}),this.burst(o,l,.6,a,8+c*2),(_=this.skillfx)==null||_.cast("aura",o,l,u),(m=this.skillfx)==null||m.decal("scorch",o,l,n*.85,1.5),this.camShake=Math.min(.6,this.camShake+.05*d);break}case"blizzard":{this.spawnRing(o,l,9430783,.6,n*.96,.35);const B=s*t.mult*e;this.damageArea(o,l,n,B,{slow:t.slow+.03*(c-1)}),this.burst(o,l,1,9430783,12+c*2),(g=this.skillfx)==null||g.cast("blizzard",o,l,u),(x=this.skillfx)==null||x.decal("frost",o,l,n*1.02,2.4);break}case"chain":{const B=new Set;let st=this.nearestEnemy(o,l,n);const $=[],tt=this.stats.skillJumps||t.jumps;for(let rt=0;rt<tt&&st;rt++){const Lt=s*t.mult*e*Math.pow(.88,rt);this.hitEnemy(st,Lt,{crit:!1,element:r}),$.push([st.x,st.z]),B.add(st),st=this.nearestEnemyExcluding(st.x,st.z,n,B)}(y=this.skillfx)==null||y.cast("chain",o,l,{...u,targets:$}),(M=this.skillfx)==null||M.decal("shadow",o,l,n*.32,1.1),this.camShake=Math.min(.6,this.camShake+.08*d);break}case"spores":{this.spawnRing(o,l,10933118,.5,n*.9,.26);const B=s*t.mult*e;this.damageArea(o,l,n,B,{poison:2+c*.25}),this.burst(o,l,.8,10933118,7+c*2),(b=this.skillfx)==null||b.cast("spores",o,l,u),(w=this.skillfx)==null||w.decal("poison",o,l,n*.95,2.8);break}case"shield":{const B=this.maxHp*(t.shield*(1+.15*(c-1))*(this.stats.evolved?1.6:1));this.shield=Math.min(this.maxHp*.8,this.shield+B),this.spawnRing(o,l,16765788,.5,n*.9,.3),this.damageArea(o,l,n,s*t.mult*e,{push:2.5}),this.burst(o,l,1,16765788,10+c*2),(v=this.skillfx)==null||v.cast("shield",o,l,u),(S=this.skillfx)==null||S.decal("holy",o,l,n*.8,1.2);break}case"starburst":{this.spawnRing(o,l,14676991,.5,n*.95,.3),this.damageArea(o,l,n,s*t.mult*e,{}),this.burst(o,l,.9,14676991,14+c*3),(T=(C=this.sfx)==null?void 0:C.zap)==null||T.call(C),(R=this.skillfx)==null||R.cast("starburst",o,l,u),(N=this.skillfx)==null||N.decal("holy",o,l,n*.6,.9),this.camShake=Math.min(.6,this.camShake+.05*d);break}case"shockwave":{this.spawnRing(o,l,16770754,.35,n*.95,.36),this.damageArea(o,l,n,s*t.mult*e,{push:t.push*(1+.08*(c-1))*(this.stats.evolved?1.6:1)}),this.burst(o,l,.5,16770754,14+c*2),(z=this.skillfx)==null||z.cast("shockwave",o,l,u),(I=this.skillfx)==null||I.decal("holy",o,l,n*.9,1.4);break}case"haste":{this.hasteT=(2.5+.4*(c-1))*(this.stats.evolved?1.6:1),this.spawnRing(o,l,10483164,.35,n*1.15,.3),this.damageArea(o,l,n,s*t.mult*e,{}),this.burst(o,l,.7,10483164,10+c*2),(G=this.skillfx)==null||G.cast("haste",o,l,u),(W=this.skillfx)==null||W.decal("wind",o,l,n*.95,1.3);break}}}damageArea(t,e,n,s,r={}){const a=n*n;for(const o of this.enemies)o.active&&zn(t,e,o.x,o.z)<=a&&(this.hitEnemy(o,s,{element:this.stats.element}),r.slow&&(o.slowT=Math.max(o.slowT,1.6)),r.burn&&(o.burnT=Math.max(o.burnT,r.burn)),r.poison&&(o.poisonT=Math.max(o.poisonT,r.poison)),r.push&&this.pushEnemy(o,t,e,r.push));for(const o of this.bosses)o.alive&&zn(t,e,o.x,o.z)<=(n+o.radius)**2&&(this.hitEnemy(o,s,{element:this.stats.element}),r.slow&&(o.slowT=Math.max(o.slowT,1.6)),r.burn&&(o.burnT=Math.max(o.burnT,r.burn)),r.poison&&(o.poisonT=Math.max(o.poisonT,r.poison)))}pushEnemy(t,e,n,s){const r=t.x-e,a=t.z-n,o=Math.hypot(r,a)||1;t.kx=r/o*s,t.kz=a/o*s}hitEnemy(t,e,n={}){var l;if(!t||t.dead)return;const s=t.armor||0;s>0&&(e*=1-s),t.hp-=e,t.flash=.12,t.flashEl=n.element||this.stats.element,this.dmgDone+=e;const r=!!n.crit||e>this.stats.atk*1.6,a=(t.fly?1.6:1)+(t.height||0)*.5;this.addDamageNumber(t.x,a,t.z,Math.round(e),r,t.flashEl,t),this.rng()<.5&&this.spark(t.x,a,t.z,n.element,r?6:3);const o=((l=Xn[t.flashEl])==null?void 0:l.color)||"#ffffff";r?(this.flare.emit(t.x,a,t.z,.8,o,.3,1),this.flare.emit(t.x,a,t.z,.5,16777215,.16,1)):this.rng()<.35&&this.flare.emit(t.x,a,t.z,.42,o,.18,1),t.hp<=0&&this.killEnemy(t)}killEnemy(t){var o,l;if(t.dead)return;t.dead=!0,t.active=!1,this.kills++;const e=t.type?ns[t.type]:iu[t.kind],n=Math.round((e.gold||0)*this.stats.goldMul);this.goldEarned+=n;const s=t.boss?16747054:t.elite?9425151:12298495;this.burst(t.x,t.z,t.boss?2.4:t.elite?1.4:.9,s,t.boss?46:t.elite?16:8),this.flare.emit(t.x,t.fly?1.5:.9,t.z,t.boss?2.6:.8,s,t.boss?.6:.26,1),(t.boss||t.elite)&&(this.spawnRing(t.x,t.z,s,t.boss?.7:.45,t.boss?6:2.2,.5),this.trail.emit(t.x,.6,t.z,t.boss?3.4:1.4,s,.5));const r=e.xp||1,a=t.boss?8:t.elite?2:1;for(let c=0;c<a;c++){const h=this.rng()*Ye,d=t.boss?1.8+this.rng()*2:.2+this.rng()*.5;this.gems.push({x:t.x+Math.cos(h)*d,z:t.z+Math.sin(h)*d,y:.4,vx:0,vz:0,value:Math.max(1,Math.round(r/a)),t:this.rng()*6})}if(t.boss?this.gemsEarned+=12:t.elite?this.gemsEarned+=2:this.rng()<.03&&(this.gemsEarned+=1),t.boss){this.onEvent("bossKilled",{name:t.name,kind:t.kind}),this.removeBossBody(t);const c=this.bosses.indexOf(t);c>=0&&this.bosses.splice(c,1),this.checkStageClear()}(l=(o=this.sfx)==null?void 0:o.kill)==null||l.call(o)}removeBossBody(t){!t||!t.group||(this.scene.remove(t.group),t.group.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(n=>n.dispose())}),t.group=null)}checkStageClear(){if(this.ended)return!1;const t=this.stage;return!t||this.bossIndex<t.bossTimes.length||this.bosses.some(e=>e.alive)?!1:(this.finish(!0,"victory"),!0)}spawnWave(){const t=this.stage;if(!t)return;const e=t.pool,n=e.reduce((r,a)=>r+a[1],0),s=t.batch+(this.rng()<.4?1:0);for(let r=0;r<s;r++){let a=this.rng()*n,o=e[0][0];for(const[l,c]of e)if(a-=c,a<0){o=l;break}this.spawnEnemy(o)}}spawnEnemy(t,e={}){const n=ns[t];if(!n)return null;const s=this.stage,r=s?s.maxEnemies:pu,a=this.enemies.reduce((p,_)=>p+(_.active?1:0),0)+this.bosses.length;if(e.x===void 0&&a>=r)return null;const o=s?s.hpMul:1,l=s?s.dmgMul:1,c=s?s.speedMul:1,h=s?Math.min(1,this.time/s.duration):0;let d;e.x!==void 0?d={x:e.x,z:e.z}:(this.placeCamera(),d=this.offscreenPoint(.9,2.4));const u=this.enemies.find(p=>!p.active),f=u||{};return f.active=!0,f.dead=!1,f.type=t,f.elite=!!n.elite,f.boss=!1,f.fly=!!n.fly,f.x=d.x,f.z=d.z,f.y=n.y||0,f.hp=n.hp*o*(1+h*.8)*(n.elite?1+this.time/120:1),f.maxHp=f.hp,f.speed=n.speed*c,f.dmg=n.dmg*l,f.radius=n.radius*El,f.armor=n.armor||0,f.ranged=n.ranged?{...n.ranged,dmg:n.ranged.dmg*l}:null,f.fireCd=n.ranged?.7+this.rng()*n.ranged.cd:0,f.flash=0,f.slowT=0,f.burnT=0,f.poisonT=0,f.kx=0,f.kz=0,f.bob=this.rng()*Ye,f.height=0,f.scale=(n.elite?1.25:.92)+this.rng()*.12,u||this.enemies.push(f),f}spawnBoss(t,e={},n){var _,m;const s=iu[t];if(!s)return null;typeof e=="number"&&(e={x:e,z:n!=null?n:0});const r=TM(t);let a;e.x!==void 0?a={x:e.x,z:e.z}:(this.placeCamera(),a=this.offscreenPoint(2.5,3.5));const o=s.flyH||0,l=this.stage,c=Math.max(.5,Number(e.scaleMul)||(l?l.bossScale:1)||1);r.scale.setScalar(Ya*c),r.position.set(a.x,o,a.z),this.scene.add(r);const h=l?Math.min(1,this.time/l.duration):0,d=l?l.bossPlan.length:1,u=1/(1+.3*Math.max(0,d-1)),f=48*s.hpMul*(l?l.bossHpMul:1)*(1+h*.35)*u,p={boss:!0,kind:t,type:null,group:r,parts:r.userData.parts||{},x:a.x,z:a.z,homeY:o,hp:f,maxHp:f,speed:1.25*(s.fly?1.15:1)/(1+(c-1)*.22),dmg:s.dmg*(l?l.bossDmgMul:1),radius:s.radius*Ya*c,height:s.height*Ya*c,scaleMul:c,flash:0,slowT:0,burnT:0,poisonT:0,dotT:0,kx:0,kz:0,alive:!0,dead:!1,name:s.name,fly:!!s.fly,facing:0,state:"walk",t:0,animP:0,pose:0,atkCd:1.5+this.rng()*1.2,cds:{},lastMoveId:null,move:null,tx:a.x,tz:a.z,dashing:null,spiraling:null,touchCd:0,bob:this.rng()*Ye,telegraph:null,tag:null,key:`${t}#${(this.bossesSpawned||0)+1}`};return this.bosses.push(p),this.bossesSpawned=(this.bossesSpawned||0)+1,this.onEvent("bossSpawn",{name:s.name,kind:t}),(m=(_=this.sfx)==null?void 0:_.boss)==null||m.call(_),p}updateEnemies(t){const e=this.hero.x,n=this.hero.z;for(const d of this.enemies){if(!d.active)continue;const u=e-d.x,f=n-d.z,p=Math.sqrt(u*u+f*f)||1;let _=d.speed;if(d.slowT>0&&(d.slowT-=t,_*=.5),d.poisonT>0||d.burnT>0){const x=d.burnT>0?"fire":"forest";if(d.poisonT=Math.max(0,d.poisonT-t),d.burnT=Math.max(0,d.burnT-t),d.dotT=(d.dotT||0)+t,d.dotT>.4&&(d.dotT=0,this.hitEnemy(d,this.stats.atk*.16,{element:x}),d.dead))continue}const m=d.radius+En;let g=!1;d.ranged&&(d.fireCd-=t,p<=d.ranged.range&&p>m&&(g=!0,d.fireCd<=0&&this.hp>0&&this.hero.invuln<=0&&(d.fireCd=d.ranged.cd,this.fireEnemyBullet(d.x,d.z,Math.atan2(u,f),d.ranged.speed,d.ranged.dmg,d.ranged.color,d.ranged.r)))),g?this.hp>0&&this.hero.contactCd<=0&&p<=m&&(this.hero.contactCd=.36+this.rng()*.12,this.damageHero(d.dmg,.3),this.pushEnemy(d,e,n,1.8)):p>m?(d.x+=u/p*_*t,d.z+=f/p*_*t):this.hp>0&&this.hero.contactCd<=0&&(this.hero.contactCd=.36+this.rng()*.12,this.damageHero(d.dmg,.3),this.pushEnemy(d,e,n,1.8)),(d.kx||d.kz)&&(d.x+=d.kx*t,d.z+=d.kz*t,d.kx*=.86,d.kz*=.86,Math.abs(d.kx)<.02&&(d.kx=0),Math.abs(d.kz)<.02&&(d.kz=0));for(const x of this.bosses){if(!x.alive)continue;const y=x.radius+d.radius+.9,M=d.x-x.x,b=d.z-x.z,w=Math.sqrt(M*M+b*b);if(w>.001&&w<y){const v=(y-w)*Math.min(.6,t*14);d.x+=M/w*v,d.z+=b/w*v}}d.bob+=t*(d.fly?9:4),d.height=d.fly?Math.sin(d.bob)*.12:0,d.yaw=Math.atan2(e-d.x,n-d.z),d.flash>0&&(d.flash-=t)}const s=Za,r=this._typeLists,a=this._typeKeys;for(let d=0;d<a.length;d++)r[a[d]].length=0;for(const d of this.enemies){if(!d.active)continue;const u=r[d.type];u&&u.length<ns[d.type].cap&&u.push(d)}let o=0;const l=this.shadowMesh.instanceMatrix.count,c=this.slimeCoreMesh.instanceMatrix.count,h=this._enemyEntries;for(let d=0;d<h.length;d++){const u=h[d][0],f=h[d][1],p=r[u],_=p.length;f.count=_;const m=u==="slime";m&&(this.slimeCoreMesh.count=_<c?_:c,this.slimeFaceMesh.count=_<c?_:c);for(let g=0;g<_;g++){const x=p[g],y=x.bob;let M=1,b=1,w=0,v=0;if(u==="slime"){const R=Math.sin(y*2);M=1+R*.15,b=1-R*.11,w=Math.max(0,R)*.06}else if(u==="bat"){const R=Math.sin(y);v=R*.3,M=1+Math.sin(y*2)*.05,w=R*.05}else if(u==="goblin"){const R=Math.sin(y);M=1+Math.abs(R)*.05,w=Math.abs(R)*.035,v=R*.07}else if(u==="skeleton"){const R=Math.sin(y);M=1+Math.abs(R)*.035,w=Math.abs(R)*.02,v=R*.05}else{const R=Math.sin(y*.5);M=1+R*.03,b=1-R*.02,v=R*.03}const S=x.fly?(.9+Math.sin(y)*.12)*El:0;s.position.set(x.x,S+w,x.z),s.rotation.set(0,x.yaw||0,v);const C=x.flash>0?1.1:1,T=x.scale*El;if(s.scale.set(T*C*b,T/C*M,T*C*b),s.updateMatrix(),f.setMatrixAt(g,s.matrix),x.flash>0){const R=Math.min(1,x.flash/.12),N=jy(x.flashEl);f.instanceColor.setXYZ(g,1+(N.r*2.6-1)*R,1+(N.g*2.6-1)*R,1+(N.b*2.6-1)*R)}else{const R=x.elite?1.06:1;f.instanceColor.setXYZ(g,R,R,R)}m&&g<this.slimeCoreMesh.instanceMatrix.count&&(s.position.set(x.x,S+w,x.z),s.rotation.set(0,x.yaw||0,0),s.scale.set(T*.92*b,T*.92*M,T*.92*b),s.updateMatrix(),this.slimeCoreMesh.setMatrixAt(g,s.matrix),this.slimeFaceMesh.setMatrixAt(g,s.matrix)),o<l&&(s.position.set(x.x,.02,x.z),s.rotation.set(-Math.PI/2,0,0),s.scale.setScalar(x.radius*1.55*(x.fly?.65:1)),s.updateMatrix(),this.shadowMesh.setMatrixAt(o,s.matrix),o++)}f.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0),m&&(this.slimeCoreMesh.instanceMatrix.needsUpdate=!0,this.slimeFaceMesh.instanceMatrix.needsUpdate=!0)}o<l&&(s.position.set(this.hero.x,.02,this.hero.z),s.rotation.set(-Math.PI/2,0,0),s.scale.setScalar(1.1*Vs),s.updateMatrix(),this.shadowMesh.setMatrixAt(o,s.matrix),o++);for(const d of this.bosses)!d.alive||o>=l||(s.position.set(d.x,.025,d.z),s.rotation.set(-Math.PI/2,0,0),s.scale.setScalar(d.radius*2.1),s.updateMatrix(),this.shadowMesh.setMatrixAt(o,s.matrix),o++);this.shadowMesh.count=o,this.shadowMesh.instanceMatrix.needsUpdate=!0}damageHero(t,e=.75){var s,r;if(this.hero.invuln>0)return;let n=t;if(this.shield>0){const a=Math.min(this.shield,n);this.shield-=a,n-=a,this.burst(this.hero.x,this.hero.z,.8,16765788,6)}n>0&&(this.hp=Math.max(0,this.hp-n)),this.hero.invuln=Math.max(this.hero.invuln,e),this.hero.hurtFlash=.4,this.camShake=Math.min(.5,this.camShake+.28),(r=(s=this.sfx)==null?void 0:s.hurt)==null||r.call(s)}updateProjectiles(t){const e=this._projNext||(this._projNext=[]),n=this.projectiles;e.length=0;for(const o of n)if(o.life-=t,!(o.life<=0)){if(o.homing){const l=this.nearestEnemy(o.x,o.z,9);if(l){const c=Math.atan2(l.x-o.x,l.z-o.z),h=Math.hypot(o.vx,o.vz),d=Math.atan2(o.vx,o.vz);let u=c-d;for(;u>Math.PI;)u-=Ye;for(;u<-Math.PI;)u+=Ye;const f=ni(u,-o.homing*t,o.homing*t),p=d+f;o.vx=Math.sin(p)*h,o.vz=Math.cos(p)*h}}o.x+=o.vx*t,o.z+=o.vz*t,o.trailT=(o.trailT||0)+t,o.trailT>.03&&(o.trailT=0,this.trail.emit(o.x,o.y,o.z,o.r*3.4,o.color,.2),this.rng()<.35&&this.spark(o.x,o.y,o.z,o.kind,1));for(const l of this.enemies){if(!l.active||o.hits.has(l))continue;const c=(l.radius+o.r)**2;if(zn(o.x,o.z,l.x,l.z)<c){if(o.hits.add(l),this.hitEnemy(l,o.dmg,{crit:o.crit,element:o.kind}),o.burn&&(l.burnT=Math.max(l.burnT,2.2)),o.slow&&(l.slowT=Math.max(l.slowT,1.4)),o.push&&this.pushEnemy(l,o.x,o.z,o.push),o.bounces&&o.bounces>0){const h=this.nearestEnemyExcluding(o.x,o.z,8,o.hits);if(h){const d=Math.atan2(h.x-o.x,h.z-o.z),u=Math.hypot(o.vx,o.vz);o.vx=Math.sin(d)*u,o.vz=Math.cos(d)*u,o.bounces--,o.life=Math.max(o.life,.6),o.hits=new Set(o.hits);continue}}if(o.pierce>0)o.pierce--;else{o.life=0;break}}}if(!(o.life<=0)){for(const l of this.bosses)if(!(!l.alive||o.hits.has(l))&&zn(o.x,o.z,l.x,l.z)<(l.radius+o.r)**2)if(o.hits.add(l),this.hitEnemy(l,o.dmg,{crit:o.crit,element:o.kind}),o.burn&&(l.burnT=Math.max(l.burnT,2.2)),o.slow&&(l.slowT=Math.max(l.slowT,1.4)),o.pierce>0)o.pierce--;else{o.life=0;break}o.life>0&&e.push(o)}}this.projectiles=e,this._projNext=n;const s=Za,r=this.camera.quaternion,a=Math.min(this.projectiles.length,180);this.projMesh.count=a,this.projGlow.count=a;for(let o=0;o<a;o++){const l=this.projectiles[o],c=1+Math.sin(this.time*22+o)*.12,h=Pr(l.color);s.position.set(l.x,l.y,l.z),s.rotation.set(0,Math.atan2(l.vx,l.vz),0),s.scale.set(l.r*.85*c,l.r*.85*c,l.r*2.2*c),s.updateMatrix(),this.projMesh.setMatrixAt(o,s.matrix),this.projMesh.instanceColor.setXYZ(o,.85+h.r*.5,.85+h.g*.5,.85+h.b*.5),s.position.set(l.x,l.y,l.z),s.quaternion.copy(r),s.scale.setScalar(l.r*4.2*c),s.updateMatrix(),this.projGlow.setMatrixAt(o,s.matrix),this.projGlow.instanceColor.setXYZ(o,h.r,h.g,h.b)}this.projMesh.instanceMatrix.needsUpdate=!0,this.projMesh.instanceColor.needsUpdate=!0,this.projGlow.instanceMatrix.needsUpdate=!0,this.projGlow.instanceColor.needsUpdate=!0}nearestEnemyExcluding(t,e,n,s){let r=null,a=n*n;for(const o of this.enemies){if(!o.active||s.has(o))continue;const l=zn(t,e,o.x,o.z);l<a&&(a=l,r=o)}return r}updateBosses(t){for(const e of[...this.bosses])e.alive&&this.updateBoss(e,t);this.separateBosses()}separateBosses(){const t=this.bosses.filter(e=>e.alive);for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){const s=t[e],r=t[n],a=(s.radius+r.radius)*.95;let o=r.x-s.x,l=r.z-s.z,c=Math.hypot(o,l);if(c>=a)continue;c<.001&&(o=Math.sin(e*2.1+.7),l=Math.cos(n*1.7+.4),c=Math.hypot(o,l)||1);const h=(a-c)*.5,d=o/c,u=l/c;s.x-=d*h,s.z-=u*h,r.x+=d*h,r.z+=u*h}}updateBoss(t,e){t.flash=Math.max(0,t.flash-e),t.slowT>0&&(t.slowT-=e);const n=this.hero.x,s=this.hero.z,r=n-t.x,a=s-t.z,o=Math.hypot(r,a)||1;if(t.burnT>0||t.poisonT>0){const l=t.burnT>0?"fire":"forest";if(t.burnT=Math.max(0,t.burnT-e),t.poisonT=Math.max(0,t.poisonT-e),t.dotT=(t.dotT||0)+e,t.dotT>.4&&(t.dotT=0,this.hitEnemy(t,this.stats.atk*.16,{element:l}),!t.alive))return}if(t.state==="walk"){const l=t.fly?3:.2,c=t.radius+En+l;if(t.facing=Math.atan2(r,a),o>c){const h=t.speed*(t.slowT>0?.5:1);t.x+=r/o*h*e,t.z+=a/o*h*e}t.touchCd=Math.max(0,(t.touchCd||0)-e),o<t.radius+En+.3&&t.touchCd<=0&&this.hero.invuln<=0&&this.hp>0&&(this.damageHero(t.dmg*.55),t.touchCd=1.2),t.pose=0,t.atkCd-=e,t.atkCd<=0&&o<=14&&this.startBossMove(t,o)}else if(t.state==="windup"){t.t-=e;const l=t.move.windup>0?ni(1-t.t/t.move.windup,0,1):1;t.pose=-l,t.t<=0&&(t.state="strike",t.t=t.move.active,t.pose=1,this.strikeBossMove(t))}else t.state==="strike"?(t.t-=e,t.pose=1,t.dashing&&this.updateBossDash(t,e),t.spiraling&&this.updateBossSpiral(t,e),t.t<=0&&(t.state="recover",t.t=t.move.recover)):t.state==="recover"&&(t.t-=e,t.pose=ni(t.t/Math.max(.001,t.move.recover),0,1),t.t<=0&&(t.state="walk",t.pose=0,t.atkCd=.5+this.rng()*.5));(t.kx||t.kz)&&(t.x+=t.kx*e,t.z+=t.kz*e,t.kx*=.85,t.kz*=.85,Math.abs(t.kx)<.02&&(t.kx=0),Math.abs(t.kz)<.02&&(t.kz=0));for(const l of Object.keys(t.cds))t.cds[l]>0&&(t.cds[l]=Math.max(0,t.cds[l]-e));if(this.separateBossFromHero(t),t.group){const l=t.homeY+Math.sin(this.time*2+t.bob)*(t.fly?.16:.05);t.group.position.set(t.x,t.dashing&&t.dashing.arc?t.group.position.y:l,t.z),t.group.rotation.y=t.facing}this.applyBossPose(t)}separateBossFromHero(t){const e=t.radius+En+.2,n=t.x-this.hero.x,s=t.z-this.hero.z,r=Math.hypot(n,s);if(r>=e)return;const a=r>.001?n/r:Math.sin(t.facing||0),o=r>.001?s/r:Math.cos(t.facing||0);t.x=this.hero.x+a*e,t.z=this.hero.z+o*e}startBossMove(t,e,n=null){var l,c,h;const s=ep(t.kind),r=n?s.filter(d=>d.id===n):s.filter(d=>(t.cds[d.id]||0)<=0&&e<=d.range);if(!r.length){t.atkCd=.45;return}const a=r.find(d=>d.id!==t.lastMoveId)||r[0];t.move=a,t.lastMoveId=a.id,t.state="windup",t.t=a.windup,t.pose=0,t.facing=Math.atan2(this.hero.x-t.x,this.hero.z-t.z),t.tx=this.hero.x,t.tz=this.hero.z;const o=(l=a.color)!=null?l:16738876;if(a.shape==="circle"||a.shape==="cone"||a.shape==="line"||a.shape==="laser"){const d=a.shape==="cone"||a.shape==="line"||a.shape==="laser";t.telegraph=this.telegraph.spawn({shape:a.shape,x:d?t.x:t.tx,z:d?t.z:t.tz,angle:t.facing,radius:a.radius||2.5,arc:a.arc||Ye,length:a.length||8,width:a.width||1.6,dur:a.windup,color:o})}this.onEvent("bossAttack",{name:t.name,move:a.name}),(h=(c=this.sfx)==null?void 0:c.boss)==null||h.call(c)}strikeBossMove(t){var r;const e=t.move;if(!e)return;const n=t.dmg*(e.dmgMul||1),s=(r=e.color)!=null?r:16738876;switch(t.telegraph&&t.telegraph.life>0&&(t.telegraph.life=Math.min(t.telegraph.life,.09)),e.effect){case"slam":this.bossStrikeCircle(t.tx,t.tz,e.radius,n,s);break;case"dualslam":this.bossStrikeCircle(t.x+Math.sin(t.facing)*1.7,t.z+Math.cos(t.facing)*1.7,e.radius*.8,n*.85,s),this.bossStrikeCircle(t.tx,t.tz,e.radius,n,s);break;case"leap":t.dashing={fromX:t.x,fromZ:t.z,toX:t.tx,toZ:t.tz,t:0,dur:e.active,radius:e.radius,dmg:n,color:s,arc:!0,hit:!1};{const a=t.tx-t.x,o=t.tz-t.z,l=Math.hypot(a,o);if(l>.01){const c=t.radius+En+.5;t.dashing.toX=t.tx-a/l*c,t.dashing.toZ=t.tz-o/l*c}}break;case"summon":{const a=e.minions||[["goblin",3]];for(const[o,l]of a)for(let c=0;c<l;c++){const h=this.rng()*Ye,d=1.5+this.rng()*1.8,u=this.spawnEnemy(o,{x:t.x+Math.cos(h)*d,z:t.z+Math.sin(h)*d});u&&this.burst(u.x,u.z,.6,s,6)}this.spawnRing(t.x,t.z,s,.55,3,.6),this.burst(t.x,t.z,1.6,s,18);break}case"sweep":{this.bossConeHit(t,e.arc,e.radius,n),this.spawnRing(t.x,t.z,s,.4,e.radius,.6);for(let a=0;a<10;a++){const o=t.facing+(this.rng()-.5)*e.arc,l=e.radius*(.55+this.rng()*.45);this.burst(t.x+Math.sin(o)*l,t.z+Math.cos(o)*l,.8,s,3)}this.camShake=Math.min(.7,this.camShake+.22);break}case"dash":{t.dashing={fromX:t.x,fromZ:t.z,toX:t.x+Math.sin(t.facing)*e.length,toZ:t.z+Math.cos(t.facing)*e.length,t:0,dur:e.active,width:e.width,dmg:n,color:s,line:!0,hit:!1},this.trail.emit(t.x,1.2,t.z,2.4,s,.4);break}case"volley":{const a=e.shots||5,o=e.spread||.5;for(let l=0;l<a;l++){const c=t.facing+(a>1?(l-(a-1)/2)*(o/(a-1)):0);this.fireEnemyBullet(t.x+Math.sin(c)*.8,t.z+Math.cos(c)*.8,c,e.bulletSpeed||6,n,s,.26)}this.spawnRing(t.x,t.z,s,.35,2,.5);break}case"eruption":{const a=e.strikes||4;for(let o=0;o<a;o++){const l=o/a*Ye+this.rng()*.6,c=o===0?0:1.4+this.rng()*2.4,h=this.hero.x+Math.sin(l)*c,d=this.hero.z+Math.cos(l)*c;this.spawnStrike(h,d,e.radius,n,s,.45+o*.16)}break}case"spiral":t.spiraling={t:0,dur:e.active,interval:e.active/Math.max(1,e.shots||12),acc:0,fired:0,shots:e.shots||12,dmg:n,speed:e.bulletSpeed||5.2,color:s};break;case"nova":{this.bossStrikeCircle(t.x,t.z,e.radius,n,s),this.spawnRing(t.x,t.z,16777215,.5,e.radius*.75,.5);break}case"spears":{const a=e.strikes||3;for(let o=0;o<a;o++){const l=t.facing+(o-(a-1)/2)*.7;this.spawnStrike(this.hero.x+Math.sin(l)*1.6,this.hero.z+Math.cos(l)*1.6,e.radius,n,s,.4+o*.18)}break}case"blink":{const a=t.x,o=t.z,l=Math.atan2(this.hero.x-t.x,this.hero.z-t.z)+(this.rng()<.5?1:-1)*1.9;t.x=ni(this.hero.x+Math.sin(l)*2.8,-55,55),t.z=ni(this.hero.z+Math.cos(l)*2.8,-55,55),t.facing=Math.atan2(this.hero.x-t.x,this.hero.z-t.z),this.spawnRing(a,o,s,.4,2.2,.5),this.spawnRing(t.x,t.z,s,.4,2.2,.5),this.burst(t.x,t.z,1.2,s,12),this.bossConeHit(t,e.arc,e.radius,n);break}case"breath3":{const a=Math.max(1,e.shots||3),o=e.spread||.5,l=e.bulletSpeed||6.4;for(let c=0;c<a;c++){const h=t.facing+(c-(a-1)/2)*o*.62;this.fireEnemyBullet(t.x+Math.sin(h)*.9,t.z+Math.cos(h)*.9,h,l,n,s,.32)}for(let c=0;c<a;c++){const h=t.facing+(c-(a-1)/2)*o;this.fireEnemyBullet(t.x+Math.sin(h)*1.4,t.z+Math.cos(h)*1.4,h,l*.82,n*.75,s,.3)}this.spawnRing(t.x,t.z,s,.55,2.2,.45);break}case"zone":{const a=Math.max(1,e.pools||2);for(let o=0;o<a;o++){const l=o/a*Ye+this.rng()*.5,c=o===0?0:1.8+this.rng()*2.2;this.spawnZone(this.hero.x+Math.sin(l)*c,this.hero.z+Math.cos(l)*c,e.radius||2.2,n,s,e.life||4,e.slow||0,.55+o*.12)}this.spawnRing(t.x,t.z,s,.3,2,.5);break}case"chain":{this.chains.push({links:Math.max(1,e.links||4),fired:0,acc:0,gap:e.gap||.3,radius:e.radius||1.6,dmg:n,color:s});break}case"ringstrikes":{const a=Math.max(3,e.strikes||8),o=e.ring||4.2;for(let l=0;l<a;l++){const c=l/a*Ye+this.rng()*.18;this.spawnStrike(t.x+Math.sin(c)*o,t.z+Math.cos(c)*o,e.radius||1.6,n,s,.4+l*.055)}this.spawnRing(t.x,t.z,s,.5,o,.6);break}case"shockwave":{const a=Math.max(1,e.waves||1);for(let o=0;o<a;o++)this.spawnShockwave(t.x,t.z,e.radius*1.9+o*2.4,n,s,8.5,o*.42);this.spawnRing(t.x,t.z,s,.4,e.radius,.5),this.camShake=Math.min(.9,this.camShake+.25);break}case"laser":{this.spawnLaser(t,e,n,s);break}case"pull":{this.spawnPull(t,e,n,s);break}case"rift":{const a=Math.max(2,e.rifts||5);this.spawnStrike(this.hero.x,this.hero.z,e.radius*1.2,n,s,.5);for(let o=0;o<a-1;o++){const l=o/(a-1)*Ye+this.rng()*.4,c=2+this.rng()*3.6;this.spawnStrike(this.hero.x+Math.sin(l)*c,this.hero.z+Math.cos(l)*c,e.radius,n,s,.75+o*.1)}this.spawnRing(t.x,t.z,s,.6,2.4,.6);break}}t.cds[e.id]=e.cd}updateBossDash(t,e){const n=t.dashing;n.t+=e;const s=Math.min(1,n.t/n.dur);t.x=fu(n.fromX,n.toX,s),t.z=fu(n.fromZ,n.toZ,s),n.arc&&t.group&&(t.group.position.y=t.homeY+Math.sin(s*Math.PI)*1.5),n.hit||(n.line?this.pointNearSegment(this.hero.x,this.hero.z,n.fromX,n.fromZ,n.toX,n.toZ)<n.width+En&&(n.hit=!0,this.damageHero(n.dmg)):zn(t.x,t.z,this.hero.x,this.hero.z)<(n.radius+En)**2&&(n.hit=!0,this.damageHero(n.dmg))),s>=1&&(n.arc?this.bossStrikeCircle(t.x,t.z,n.radius,n.dmg*.8,n.color):n.line&&this.burst(t.x,t.z,1.4,n.color,12),t.dashing=null)}updateBossSpiral(t,e){const n=t.spiraling;for(n.t+=e,n.acc+=e;n.fired<n.shots&&n.acc>=n.interval;){n.acc-=n.interval;const s=n.fired*.85+this.rng()*.2;this.fireEnemyBullet(t.x+Math.sin(s)*.9,t.z+Math.cos(s)*.9,s,n.speed,n.dmg,n.color,.24),n.fired++}n.t>=n.dur&&(t.spiraling=null)}spawnStrike(t,e,n,s,r,a){this.strikes.push({x:t,z:e,radius:n,dmg:s,color:r,t:a,telegraph:this.telegraph.spawn({shape:"circle",x:t,z:e,radius:n,dur:a,color:r})})}updateStrikes(t){if(!this.strikes.length)return;const e=[];for(const n of this.strikes)n.t-=t,n.t<=0?this.bossStrikeCircle(n.x,n.z,n.radius,n.dmg,n.color):e.push(n);this.strikes=e}spawnZone(t,e,n,s,r,a=4,o=0,l=.5){if(this.zones.length>24)return null;this.telegraph.spawn({shape:"circle",x:t,z:e,radius:n,dur:l,color:r});const c=new F(new Cn(1,28),new Zt({color:r,transparent:!0,opacity:0,blending:ee,depthWrite:!1,toneMapped:!1}));c.rotation.x=-Math.PI/2,c.position.set(t,.055,e),c.scale.setScalar(n),this.scene.add(c);const h={x:t,z:e,radius:n,dmg:s,color:r,life:a,t:-l,slow:o,mesh:c,tick:0};return this.zones.push(h),h}updateZones(t){if(!this.zones.length)return;const e=[];for(const n of this.zones){if(n.t+=t,n.t<0){e.push(n);continue}if(n.t>=n.life){this.scene.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material.dispose();continue}n.mesh.material.opacity=.14+Math.min(.12,n.t*.1)+Math.sin(this.time*3.4)*.04,n.mesh.rotation.z+=t*.35;const s=zn(n.x,n.z,this.hero.x,this.hero.z)<(n.radius+En)**2;s&&n.slow&&(this.hero.slowT=Math.max(this.hero.slowT,.2)),n.tick-=t,s&&n.tick<=0&&this.hp>0&&(n.tick=.55,this.damageHero(n.dmg),this.flare.emit(this.hero.x,.5,this.hero.z,n.radius*.5,n.color,.2,1)),e.push(n)}this.zones=e}clearZones(){var t;for(const e of this.zones||[])(t=this.scene)==null||t.remove(e.mesh),e.mesh.geometry.dispose(),e.mesh.material.dispose();this.zones=[]}clearHazards(){var t,e,n;this.clearZones();for(const s of this.lasers||[])(t=this.scene)==null||t.remove(s.mesh),s.mesh.geometry.dispose(),s.mesh.material.dispose();for(const s of this.pulls||[])(e=this.scene)==null||e.remove(s.mesh),(n=this.scene)==null||n.remove(s.core),s.mesh.geometry.dispose(),s.mesh.material.dispose(),s.core.geometry.dispose(),s.core.material.dispose();this.zones=[],this.lasers=[],this.pulls=[],this.shockwaves=[],this.chains=[]}spawnShockwave(t,e,n,s,r,a=8.5,o=0){this.shockwaves.push({x:t,z:e,r:0,maxR:n,dmg:s,color:r,speed:a,delay:o,hit:!1,emit:0}),this.spawnRing(t,e,r,.35,Math.max(1.2,n*.35),.4)}updateShockwaves(t){if(!this.shockwaves.length)return;const e=[];for(const n of this.shockwaves){if(n.delay>0){n.delay-=t,e.push(n);continue}n.r+=n.speed*t,n.emit-=t,n.emit<=0&&(n.emit=.07,this.spawnRing(n.x,n.z,n.color,.28,n.r,.22));const s=Math.hypot(this.hero.x-n.x,this.hero.z-n.z);!n.hit&&Math.abs(s-n.r)<.55+En&&(n.hit=!0,this.damageHero(n.dmg),this.camShake=Math.min(.9,this.camShake+.18)),n.r<n.maxR&&e.push(n)}this.shockwaves=e}updateChains(t){if(!this.chains.length)return;const e=[];for(const n of this.chains){for(n.acc+=t;n.fired<n.links&&n.acc>=n.fired*n.gap;)this.spawnStrike(this.hero.x,this.hero.z,n.radius,n.dmg,n.color,.4),this.spawnRing(this.hero.x,this.hero.z,n.color,.25,n.radius*.7,.4),n.fired++;n.fired<n.links&&e.push(n)}this.chains=e}spawnLaser(t,e,n,s){var l;const r=e.length||14,a=e.width||.9,o=new F(new Ce(1,1,1),new Zt({color:s,transparent:!0,opacity:.7,blending:ee,depthWrite:!1,toneMapped:!1}));o.scale.set(a*1.5,.045,r),o.position.y=.12,this.scene.add(o),this.lasers.push({boss:t,mesh:o,angle:t.facing,rate:e.turnRate||1.2,t:0,dur:e.active||2,length:r,width:a,dmg:n,color:s,hitCd:0}),(l=this.onEvent)==null||l.call(this,"bossAttack",{name:t.name,move:e.name})}updateLasers(t){if(!this.lasers.length)return;const e=[];for(const n of this.lasers){const s=n.boss;if(!s||!s.alive){this.scene.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material.dispose();continue}n.t+=t,n.angle+=n.rate*t,n.mesh.position.set(s.x+Math.sin(n.angle)*n.length*.5,.12,s.z+Math.cos(n.angle)*n.length*.5),n.mesh.rotation.y=n.angle,n.mesh.material.opacity=.45+Math.sin(n.t*18)*.2,n.hitCd-=t,n.hitCd<=0&&this.pointNearSegment(this.hero.x,this.hero.z,s.x,s.z,s.x+Math.sin(n.angle)*n.length,s.z+Math.cos(n.angle)*n.length)<n.width+En&&(n.hitCd=.34,this.damageHero(n.dmg),this.burst(this.hero.x,this.hero.z,.5,n.color,4)),n.t<n.dur?e.push(n):(this.scene.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material.dispose())}this.lasers=e}spawnPull(t,e,n,s){const r=new F(new lr(1,.08,6,30),new Zt({color:s,transparent:!0,opacity:.7,blending:ee,depthWrite:!1,toneMapped:!1}));r.rotation.x=-Math.PI/2,r.position.set(t.x,.1,t.z),r.scale.setScalar(e.radius||4),this.scene.add(r);const a=new F(new hn(.5,12,10),new Zt({color:328204,toneMapped:!1}));a.position.set(t.x,1,t.z),this.scene.add(a),this.pulls.push({x:t.x,z:t.z,radius:e.radius||4,strength:e.pull||5,t:0,dur:e.active||1.2,dmg:n,color:s,mesh:r,core:a})}updatePulls(t){if(!this.pulls.length)return;const e=[];for(const n of this.pulls){n.t+=t;const s=n.x-this.hero.x,r=n.z-this.hero.z,a=Math.hypot(s,r);if(a>.4&&a<n.radius*2.6){const o=n.strength*.6*t/a;this.hero.x+=s*o,this.hero.z+=r*o}n.mesh.rotation.z+=t*2.4,n.mesh.scale.setScalar(n.radius*(.7+Math.sin(n.t*5)*.1+n.t*.12)),n.core.scale.setScalar(1+Math.sin(n.t*9)*.18),n.t>=n.dur?(this.bossStrikeCircle(n.x,n.z,n.radius,n.dmg,n.color),this.scene.remove(n.mesh),this.scene.remove(n.core),n.mesh.geometry.dispose(),n.mesh.material.dispose(),n.core.geometry.dispose(),n.core.material.dispose()):e.push(n)}this.pulls=e}bossStrikeCircle(t,e,n,s,r){var a,o;this.hp>0&&zn(t,e,this.hero.x,this.hero.z)<(n+En)**2&&this.damageHero(s),this.flare.emit(t,.9,e,n*1.7,16777215,.2,1),this.spawnRing(t,e,16777215,.24,n*1.02,.9),this.spawnRing(t,e,r,.5,n,.7),this.flare.emit(t,.7,e,n*.85,r,.3,1),this.burst(t,e,Math.min(2.2,.5+n*.4),r,Math.round(8+n*3)),this.camShake=Math.min(.9,this.camShake+.2+n*.03),(o=(a=this.sfx)==null?void 0:a.zap)==null||o.call(a)}bossConeHit(t,e,n,s){const r=this.hero.x-t.x,a=this.hero.z-t.z;if(Math.hypot(r,a)>n+En)return!1;let l=Math.atan2(r,a)-t.facing;for(;l>Math.PI;)l-=Ye;for(;l<-Math.PI;)l+=Ye;return Math.abs(l)>e/2+.1?!1:(this.damageHero(s),!0)}pointNearSegment(t,e,n,s,r,a){const o=r-n,l=a-s,c=o*o+l*l||1,h=ni(((t-n)*o+(e-s)*l)/c,0,1),d=n+o*h,u=s+l*h;return Math.hypot(t-d,e-u)}applyBossPose(t){const e=t.parts||{};if(!t.group)return;const n=Ya*(t.scaleMul||1),s=this.time,r=t.pose||0,a=Math.max(0,-r),o=Math.max(0,r),l=t.fly?o*.05:o*.12;switch(t.group.scale.set(n*(1+o*.06),n*(1-l+a*.03),n*(1+o*.06)),t.kind){case"goblin-king":e.clubArm&&(e.clubArm.rotation.y=-1.3*a+1.25*o,e.clubArm.rotation.x=-.2-a*.45+o*.35),e.headClub&&(e.headClub.rotation.y=s*1.2),t.group.rotation.x=o*.16,t.group.position.y+=o*.02;break;case"bone-knight":e.swordArm&&(e.swordArm.rotation.y=-1.1*a+1.25*o,e.swordArm.rotation.x=a*.55+o*.25),t.group.rotation.x=o*.14;break;case"magma-golem":e.armL&&(e.armL.rotation.x=-.1-a*1.2+o*1.05),e.armR&&(e.armR.rotation.x=-.1-a*1.2+o*1.05),t.group.rotation.x=o*.1;break;case"storm-wyvern":e.wingL&&(e.wingL.rotation.z=.15+Math.sin(s*5.5)*.35-a*.5+o*.7,e.wingL.rotation.x=-a*.3),e.wingR&&(e.wingR.rotation.z=-.15-Math.sin(s*5.5)*.35+a*.5-o*.7,e.wingR.rotation.x=-a*.3),e.tail&&(e.tail.rotation.y=Math.sin(s*1.6)*.3),t.group.rotation.x=a*.35-o*.3;break;case"frost-lich":e.staffArm&&(e.staffArm.rotation.x=-.1-a*1+o*.85,e.staffArm.rotation.z=-a*.12),e.crown&&(e.crown.rotation.y=s*2.2),t.group.rotation.x=o*.08;break;case"abyss-hydra":e.neckC&&(e.neckC.rotation.x=-a*.55-o*.35),e.neckL&&(e.neckL.rotation.x=-a*.4+o*.3,e.neckL.rotation.y=Math.sin(s*1.8)*.12),e.neckR&&(e.neckR.rotation.x=-a*.4+o*.3,e.neckR.rotation.y=-Math.sin(s*1.8)*.12),e.tail&&(e.tail.rotation.y=Math.sin(s*1.4)*.28),t.group.rotation.x=o*.08;break;case"dune-scorpion":e.clawL&&(e.clawL.rotation.y=-a*.7+o*.9),e.clawR&&(e.clawR.rotation.y=a*.7-o*.9),e.tail&&(e.tail.rotation.x=-a*.45+o*.55,e.tail.rotation.y=Math.sin(s*1.5)*.2),t.group.rotation.x=o*.1;break;case"thunder-griffin":e.wingL&&(e.wingL.rotation.z=.12+Math.sin(s*6)*.3-a*.55+o*.75,e.wingL.rotation.x=-a*.25),e.wingR&&(e.wingR.rotation.z=-.12-Math.sin(s*6)*.3+a*.55-o*.75,e.wingR.rotation.x=-a*.25),e.head&&(e.head.rotation.x=-a*.35+o*.45),t.group.rotation.x=a*.25-o*.22;break;case"iron-titan":e.armL&&(e.armL.rotation.x=-a*.5+o*.9),e.armR&&(e.armR.rotation.x=-a*.5+o*.9),e.head&&(e.head.rotation.y=Math.sin(s*.9)*.15),t.group.rotation.x=o*.09;break;case"void-dragon":e.wingL&&(e.wingL.rotation.z=.1+Math.sin(s*5)*.28-a*.5+o*.65,e.wingL.rotation.x=-a*.28),e.wingR&&(e.wingR.rotation.z=-.1-Math.sin(s*5)*.28+a*.5-o*.65,e.wingR.rotation.x=-a*.28),e.head&&(e.head.rotation.x=-a*.3+o*.4),e.tail&&(e.tail.rotation.y=Math.sin(s*1.5)*.25),t.group.rotation.x=a*.18-o*.2;break}e.aura&&(e.aura.rotation.z=s*.8,e.aura.scale.setScalar(1+Math.sin(s*3)*.07+o*.12)),e.ring&&(e.ring.rotation.z=s*.6),e.heart&&e.heart.scale.setScalar(1+Math.sin(s*4)*.08+o*.15),e.shards&&e.shards.forEach((c,h)=>{c.rotation.y=s*.7+h,c.rotation.x=Math.sin(s*.9+h)*.4,c.position.y=c.position.y||0}),e.pool&&(e.pool.material.opacity=.16+Math.sin(s*2.4)*.06+o*.1),t.telegraph&&t.state==="windup"&&t.telegraph.root.visible&&(t.telegraph.root.rotation.y=t.facing)}fireEnemyBullet(t,e,n,s,r,a,o=.22){if(this.bullets.length>170)return null;const l={x:t,z:e,vx:Math.sin(n)*s,vz:Math.cos(n)*s,life:2.9,dmg:r,r:o,color:a!=null?a:16731501,t:0};return this.bullets.push(l),this.flare.emit(t,.8,e,.45,l.color,.16,1),l}updateBullets(t){var a,o,l;const e=this._bulletNext||(this._bulletNext=[]),n=this.bullets;e.length=0;for(const c of n)c.life-=t,c.x+=c.vx*t,c.z+=c.vz*t,c.t=(c.t||0)+t,c.t>.05&&(c.t=0,this.trail.emit(c.x,.7,c.z,.7,(a=c.color)!=null?a:16731501,.22)),zn(c.x,c.z,this.hero.x,this.hero.z)<(c.r+En)**2&&(this.damageHero(c.dmg),this.flare.emit(c.x,.6,c.z,.7,(o=c.color)!=null?o:16734842,.24,1),c.life=0),c.life>0&&e.push(c);this.bullets=e,this._bulletNext=n;const s=Za,r=Math.min(this.bullets.length,180);this.bulletMesh.count=r;for(let c=0;c<r;c++){const h=this.bullets[c];s.position.set(h.x,.72,h.z);const d=1+Math.sin(this.time*18+c)*.14;s.scale.setScalar(h.r*1.7*d),s.rotation.set(0,this.time*8+c,0),s.updateMatrix(),this.bulletMesh.setMatrixAt(c,s.matrix);const u=Pr((l=h.color)!=null?l:16731501);this.bulletMesh.instanceColor.setXYZ(c,u.r*1.6,u.g*1.6,u.b*1.6)}this.bulletMesh.instanceMatrix.needsUpdate=!0,this.bulletMesh.instanceColor.needsUpdate=!0}updateGems(t){var o,l;const e=this.stats.magnet,n=this._gemNext||(this._gemNext=[]),s=this.gems;n.length=0;const r=Za;let a=0;for(const c of s){c.t+=t;const h=this.hero.x-c.x,d=this.hero.z-c.z,u=Math.hypot(h,d)||1;if(u<e){const f=6+(1-u/e)*26;c.x+=h/u*f*t,c.z+=d/u*f*t}if(u<.45){this.addXp(c.value),this.spark(c.x,.8,c.z,this.stats.element,2),(l=(o=this.sfx)==null?void 0:o.pickup)==null||l.call(o);continue}if(a<320){r.position.set(c.x,.34+Math.sin(c.t*4+c.x)*.06,c.z),r.rotation.set(0,c.t*2.4,0),r.scale.setScalar(c.value>=5?.17:c.value>=2?.13:.1),r.updateMatrix(),this.gemMesh.setMatrixAt(a,r.matrix);const f=c.value>=5?16765788:c.value>=2?9430783:10483164,p=Pr(f);this.gemMesh.instanceColor.setXYZ(a,p.r,p.g,p.b),r.position.set(c.x,.18,c.z),r.quaternion.copy(this.camera.quaternion),r.scale.setScalar(c.value>=5?1:.7),r.updateMatrix(),this.gemGlow.setMatrixAt(a,r.matrix),this.gemGlow.instanceColor.setXYZ(a,p.r,p.g,p.b),a++}c.t<90&&n.push(c)}this.gems=n,this._gemNext=s,this.gemMesh.count=a,this.gemGlow.count=a,this.gemMesh.instanceMatrix.needsUpdate=!0,this.gemGlow.instanceMatrix.needsUpdate=!0,this.gemGlow.instanceColor.needsUpdate=!0,this.gemMesh.instanceColor&&(this.gemMesh.instanceColor.needsUpdate=!0)}addXp(t){for(this.xp+=t*this.stats.xpMul;this.xp>=this.xpNeed;)this.xp-=this.xpNeed,this.level++,this.xpNeed=du(this.level),this.pendingLevels++;this.pendingLevels>0&&!this.levelupOpen&&this.openLevelUp()}openLevelUp(){var e,n;this.levelupOpen=!0,this.paused=!0,(n=(e=this.sfx)==null?void 0:e.levelup)==null||n.call(e);const t=Xy(this.levels,this.level,this.rng,3,{elementMeta:this.stats.elementMeta});this.onLevelUp(t,this.level)}takeUpgrade(t){if(t==="skillLv"?$y:ip[t]){if(this.levels[t]=(this.levels[t]||0)+1,t==="maxhp"){const n=this.maxHp;this.stats=Ui(this.dragon,{perms:this.perms,run:{levels:this.levels}}),this.maxHp=this.stats.maxHp,this.hp=Math.min(this.maxHp,this.hp+(this.maxHp-n)+this.maxHp*.1)}else this.stats=Ui(this.dragon,{perms:this.perms,run:{levels:this.levels}}),this.maxHp=this.stats.maxHp;this.pendingLevels=Math.max(0,this.pendingLevels-1),this.levelupOpen=!1,this.pendingLevels>0?setTimeout(()=>{!this.levelupOpen&&!this.ended&&this.openLevelUp()},260):(this.paused=!1,this.last=performance.now())}}stepSkillFx(t=.2){var n;const e=Math.max(0,Math.round(t*60));for(let s=0;s<e;s++)(n=this.skillfx)==null||n.update(1/60);return this.paused=!0,!0}setSkillLevel(t){return this.levels.skillLv=ni(Math.round(Number(t)||1)-1,0,Mo-1),this.stats=Ui(this.dragon,{perms:this.perms,run:{levels:this.levels}}),this.maxHp=this.stats.maxHp,this.stats.skillLevel}setEvolved(t=!0){return this.levels.evolve=t?1:0,this.stats=Ui(this.dragon,{perms:this.perms,run:{levels:this.levels}}),this.maxHp=this.stats.maxHp,this.stats.evolved}spark(t,e,n,s,r=1){var l;const a=typeof s=="string"&&((l=Xn[s])==null?void 0:l.color)||"#ffffff",o=Pr(typeof a=="string"?parseInt(a.slice(1),16):a);for(let c=0;c<r;c++){const h=this.particles[this.particleCursor];this.particleCursor=(this.particleCursor+1)%this.particles.length,h.x=t+(this.rng()-.5)*.3,h.y=e+(this.rng()-.5)*.3,h.z=n+(this.rng()-.5)*.3,h.vx=(this.rng()-.5)*3.2,h.vy=this.rng()*2.4+.4,h.vz=(this.rng()-.5)*3.2,h.life=.35+this.rng()*.3,h.max=h.life,h.r=o.r,h.g=o.g,h.b=o.b,h.grav=-5}}burst(t,e,n,s,r=10){const a=Pr(typeof s=="string"?parseInt(s.slice(1),16):s);for(let o=0;o<r;o++){const l=this.particles[this.particleCursor];this.particleCursor=(this.particleCursor+1)%this.particles.length;const c=this.rng()*Ye,h=(1.5+this.rng()*5)*n;l.x=t,l.y=.5+this.rng()*.7,l.z=e,l.vx=Math.cos(c)*h,l.vy=1+this.rng()*3.5*n,l.vz=Math.sin(c)*h,l.life=.3+this.rng()*.45,l.max=l.life,l.r=a.r,l.g=a.g,l.b=a.b,l.grav=-7}}updateParticles(t){const e=this.particleGeo.attributes.position.array,n=this.particleGeo.attributes.color.array;for(let s=0;s<this.particles.length;s++){const r=this.particles[s];if(r.life>0){r.life-=t,r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t,r.vy+=r.grav*t;const a=Math.max(0,r.life/r.max);e[s*3]=r.x,e[s*3+1]=r.y,e[s*3+2]=r.z,n[s*3]=r.r*a,n[s*3+1]=r.g*a,n[s*3+2]=r.b*a,r.life<=0&&(e[s*3+1]=-999,n[s*3]=n[s*3+1]=n[s*3+2]=0)}}this.particleGeo.attributes.position.needsUpdate=!0,this.particleGeo.attributes.color.needsUpdate=!0}spawnRing(t,e,n,s,r,a=.4){this.rings.spawn(t,e,n,s,r,a)}updateRings(t){this.rings.update(t)}addDamageNumber(t,e,n,s,r,a,o=null){if(o&&this.damageNumbers.length)for(let l=this.damageNumbers.length-1;l>=0;l--){const c=this.damageNumbers[l];if(c.src===o&&c.t<.2){c.value+=s,c.crit=c.crit||!!r,c.t=0,c.x=t,c.y=e,c.z=n;return}}this.damageNumbers.length>=12&&this.damageNumbers.shift(),this.damageNumbers.push({x:t+(this.rng()-.5)*.55,z:n+(this.rng()-.5)*.42,y:e,value:s,crit:r,el:a||this.stats.element,src:o,t:0,life:r?.95:.78,vx:(this.rng()-.5)*.7,vz:(this.rng()-.5)*.3})}revive(t=3){var e,n,s;if(!this.ok)return!1;this.ended=!1,this.paused=!1,this.levelupOpen=!1,this.gameOverReason=null,this.hp=this.maxHp,this.shield=0,this.hero.invuln=Math.max(this.hero.invuln||0,t),this.hero.hurtFlash=0,this.camShake=0,this.hasteT=Math.max(this.hasteT||0,1.2);for(const r of this.enemies)r.active&&this.pushEnemy(r,this.hero.x,this.hero.z,7);for(const r of this.bosses)r.alive&&this.pushEnemy(r,this.hero.x,this.hero.z,5);for(const r of this.bullets)r.life=0;return this.strikes=[],this.telegraph.clear(),this.burst(this.hero.x,this.hero.z,2.4,16765788,22),this.burst(this.hero.x,this.hero.z,1.2,10286847,14),this.last=performance.now(),(n=(e=this.sfx)==null?void 0:e.levelup)==null||n.call(e),(s=this.onHud)==null||s.call(this,this.hudState()),!0}finish(t,e){var s,r,a,o;if(this.ended)return;this.ended=!0,this.paused=!0,this.gameOverReason=e,this.telegraph.clear();const n={win:t,time:this.time,wave:this.wave,stage:this.stage?this.stage.n:1,stageName:this.stage?this.stage.name:"",waveCount:this.stage?this.stage.waveCount:1,kills:this.kills,level:this.level,gold:this.goldEarned,gems:this.gemsEarned,dragon:this.dragon,element:this.stats.element,reason:e};t?(r=(s=this.sfx)==null?void 0:s.victory)==null||r.call(s):(o=(a=this.sfx)==null?void 0:a.defeat)==null||o.call(a),this.onEnd(n)}hudState(){const t=this.bosses.filter(e=>e.alive).map(e=>({key:e.key||e.kind,kind:e.kind,name:e.name,hp:Math.max(0,e.hp),maxHp:e.maxHp,hpPct:Math.max(0,e.hp/e.maxHp),dist:Math.hypot(e.x-this.hero.x,e.z-this.hero.z),state:e.state}));return{hp:this.hp,maxHp:this.maxHp,shield:this.shield,xp:this.xp,xpNeed:this.xpNeed,level:this.level,time:this.time,wave:this.wave,stage:this.stage?this.stage.n:1,stageName:this.stage?this.stage.name:"",stageDuration:this.stage?this.stage.duration:0,kills:this.kills,gold:this.goldEarned,gems:this.gemsEarned,enemies:this.enemies.filter(e=>e.active).length,projectiles:this.projectiles.length,gemsOnGround:this.gems.length,bosses:t,bossName:t[0]?t[0].name:null,bossHpPct:t[0]?t[0].hpPct:0,haste:this.hasteT>0?this.hasteT:0,paused:this.paused,skillName:this.stats.skillName,skillIcon:this.stats.elementMeta.icon,skillLevel:this.stats.skillLevel,skillCasts:this.skillCasts||0,skillKind:this.stats.skill.kind,skillColor:this.stats.elementMeta.color}}render(t=.016){if(!this.ok)return;const e=this.camShake;if(e>0&&(this.camShake=Math.max(0,e-t*1.6)),this.placeCamera(),e>0){const n=(this.rng()-.5)*e*1,s=(this.rng()-.5)*e*1;this.camera.position.x+=n,this.camera.position.z+=s}this.trail.update(Math.min(t,.05),this.camera),this.flare.update(Math.min(t,.05),this.camera),this.terrain.update(Math.min(t,.05),this.camera),this.renderer.render(this.scene,this.camera),this.renderOverlay(t)}renderOverlay(t){var l;const e=this.octx;if(!e)return;const n=this.damageNumbers.length>0||!!this.skillFlash||this.pointer&&this.pointer.active&&!this.ended||this.hero&&this.hero.hurtFlash>0;if(!n&&!this._overlayDirty)return;this._overlayDirty=n;const s=this.odpr||1;e.setTransform(s,0,0,s,0,0),e.clearRect(0,0,this.vw,this.vh);const r=this.camera,a=mu;if(e.textAlign="center",e.textBaseline="middle",e.lineJoin="round",this.hero&&this.hero.hurtFlash>0){const c=Math.min(1,this.hero.hurtFlash/.4);e.fillStyle=`rgba(255,40,70,${.2*c})`,e.fillRect(0,0,this.vw,this.vh)}if(this.skillFlash){const c=Math.max(0,1-this.skillFlash.t/this.skillFlash.dur),h=(l=this.skillFlash.power)!=null?l:1,d=this.flashGradient();d&&(e.globalAlpha=Math.min(1,c*h),e.fillStyle=d,e.fillRect(0,0,this.vw,this.vh),e.globalAlpha=1)}let o=0;for(let c=0;c<this.damageNumbers.length;c++){const h=this.damageNumbers[c];h.t+=t;const d=h.t/h.life;if(d>=1)continue;this.damageNumbers[o++]=h;const u=Math.pow(d,.62)*1.35;if(a.set(h.x+h.vx*d,h.y+u,h.z).project(r),a.z>1)continue;const f=(a.x*.5+.5)*this.vw,p=(-a.y*.5+.5)*this.vh;if(!Number.isFinite(f)||!Number.isFinite(p))continue;const _=d<.62?1:1-(d-.62)/.38,m=h.crit?1+.55*Math.exp(-h.t*18):1+.3*Math.exp(-h.t*22),g=(h.crit?18:12)*m*(1-d*.2),x=Number.isFinite(g)&&g>4?g:12,y=Xn[h.el]||Xn.white,M=h.crit?"#ffd35c":(y==null?void 0:y.color)||"#ffffff",b=`${h.value}`;e.globalAlpha=_,e.font=eS(x),e.lineWidth=Math.max(2.2,x*.18),e.strokeStyle="rgba(8,4,18,0.95)",e.strokeText(b,f,p),h.crit&&(e.lineWidth=Math.max(1.5,x*.11),e.strokeStyle="rgba(255,190,80,0.55)",e.strokeText(b,f,p));const w=Jy(e,M,h.crit,x);if(e.save(),e.translate(f,p),e.fillStyle=w,e.fillText(b,0,0),e.restore(),h.crit&&d<.42){const v=.85*(1-d/.42),S=x*.72*m;e.strokeStyle=`rgba(255,214,92,${v})`,e.lineWidth=2.2;for(let C=0;C<4;C++){const T=C*Math.PI/2+h.t*3.2;e.beginPath(),e.moveTo(f+Math.cos(T)*S*.55,p+Math.sin(T)*S*.45),e.lineTo(f+Math.cos(T)*S,p+Math.sin(T)*S*.85),e.stroke()}}}if(e.globalAlpha=1,this.damageNumbers.length=o,this.pointer&&this.pointer.active&&!this.ended){const{ox:c,oy:h,x:d,y:u}=this.pointer,f=d-c,p=u-h,_=Math.hypot(f,p),m=62,g=Math.min(1,_/m),x=m-34,y=_?c+f/_*x*g:c,M=_?h+p/_*x*g:h,b=this.stats.elementMeta.color;if(e.beginPath(),e.arc(c,h,m+6,0,Ye),e.fillStyle="rgba(10,5,22,0.42)",e.fill(),e.beginPath(),e.arc(c,h,m,0,Ye),e.strokeStyle="rgba(190,170,255,0.55)",e.lineWidth=2.5,e.stroke(),e.beginPath(),e.arc(c,h,m-10,0,Ye),e.strokeStyle="rgba(150,120,255,0.16)",e.lineWidth=1.5,e.stroke(),g>.05){const v=Math.atan2(M-h,y-c);e.beginPath(),e.moveTo(c,h),e.arc(c,h,m-4,v-.28,v+.28),e.closePath(),e.fillStyle="rgba(190,160,255,0.16)",e.fill()}e.beginPath(),e.arc(y,M,27,0,Ye);const w=Qy(e,b);e.save(),e.translate(y,M),e.fillStyle=w,e.shadowColor=b,e.shadowBlur=18,e.fill(),e.restore(),e.shadowBlur=0,e.strokeStyle="rgba(255,255,255,0.75)",e.lineWidth=2,e.stroke()}}flashGradient(){var h,d;const t=this.octx;if(!t||!this.vw||!this.vh)return null;const e=((d=(h=this.stats)==null?void 0:h.elementMeta)==null?void 0:d.color)||"#ffffff";if(this._flashGrad&&this._flashColor===e&&this._flashW===this.vw&&this._flashH===this.vh)return this._flashGrad;const n=parseInt(e.slice(1),16),s=n>>16&255,r=n>>8&255,a=n&255,o=this.vw*.5,l=this.vh*.52,c=t.createRadialGradient(o,l,0,o,l,Math.max(this.vw,this.vh)*.62);return c.addColorStop(0,`rgba(${s},${r},${a},0)`),c.addColorStop(.62,`rgba(${s},${r},${a},0.05)`),c.addColorStop(1,`rgba(${s},${r},${a},0.26)`),this._flashGrad=c,this._flashColor=e,this._flashW=this.vw,this._flashH=this.vh,c}}const Ka=new Map;function Jy(i,t,e,n){const s=`${e?1:0}|${t}|${Math.round(n)}`;let r=Ka.get(s);return r||(r=i.createLinearGradient(0,-n*.7,0,n*.45),r.addColorStop(0,"#ffffff"),r.addColorStop(.45,e?"#ffeaa6":tS(t,.6)),r.addColorStop(1,t),Ka.size>120&&Ka.clear(),Ka.set(s,r),r)}const xu=new Map;function Qy(i,t){let e=xu.get(t);return e||(e=i.createRadialGradient(-6,-8,2,0,0,27),e.addColorStop(0,"rgba(255,255,255,0.98)"),e.addColorStop(.45,"rgba(215,195,255,0.9)"),e.addColorStop(1,t),xu.set(t,e),e)}const yo=new Map;function Pr(i){let t=yo.get(i);return t||(t=new Xt(i),yo.set(i,t)),t}function jy(i){var n;const t=((n=Xn[i])==null?void 0:n.color)||"#ffffff";let e=yo.get(t);return e||(e=new Xt(t),yo.set(t,e)),e}const vu=new Map;function tS(i,t){const e=`${i}|${t}`;let n=vu.get(e);return n||(n=`#${new Xt(i).lerp(new Xt(16777215),t).getHexString()}`,vu.set(e,n),n)}const _u=new Map;function eS(i){const t=Math.max(6,Math.round(i));let e=_u.get(t);return e||(e=`900 ${t}px 'Pretendard', system-ui, sans-serif`,_u.set(t,e)),e}function nS(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const iS="modulepreload",sS=function(i,t){return new URL(i,t).href},Mu={},sp=function(t,e,n){let s=Promise.resolve();if(e&&e.length>0){let c=function(h){return Promise.all(h.map(d=>Promise.resolve(d).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));s=c(e.map(h=>{if(h=sS(h,n),h in Mu)return;Mu[h]=!0;const d=h.endsWith(".css"),u=d?'[rel="stylesheet"]':"";if(n)for(let p=a.length-1;p>=0;p--){const _=a[p];if(_.href===h&&(!d||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${u}`))return;const f=document.createElement("link");if(f.rel=d?"stylesheet":iS,d||(f.as="script"),f.crossOrigin="",f.href=h,l&&f.setAttribute("nonce",l),document.head.appendChild(f),d)return new Promise((p,_)=>{f.addEventListener("load",p),f.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return t().catch(r)})},rS={VITE_AIT_REWARDED_AD_ID:"ait.v2.live.9690959050234026"},aS="ait-ad-test-rewarded-id",oS=4e3,lS=3e4,cS=import.meta&&rS||{},hS=String(cS.VITE_AIT_REWARDED_AD_ID||"").trim()||aS;function yu(i){try{return!!(i&&typeof i.isSupported=="function"&&i.isSupported()===!0)}catch{return!1}}function dS(){try{return typeof window!="undefined"&&window.ReactNativeWebView!=null}catch{return!1}}class uS{constructor(t=hS){this.adGroupId=t,this.sdk=null,this.loadFn=null,this.showFn=null,this.supported=!1,this.loaded=!1,this.loading=!1,this.showing=!1,this.lastError=null,this.hooks={onStart:null,onEnd:null},this._inAd=!1,this._initPromise=null,this._cleanupLoad=null,this._loadWaiters=[]}init(t={}){return this.hooks={onStart:t.onStart||null,onEnd:t.onEnd||null},this._initPromise?this._initPromise:(this._initPromise=(async()=>{var e,n;if(!dS())return this.supported=!1,!1;try{this.sdk=await sp(()=>import("./dist-CXbuxBcb.js"),[],import.meta.url)}catch{this.sdk=null}return this.loadFn=((e=this.sdk)==null?void 0:e.loadFullScreenAd)||null,this.showFn=((n=this.sdk)==null?void 0:n.showFullScreenAd)||null,this.supported=yu(this.loadFn)&&yu(this.showFn),this.supported&&this.preload(),this.supported})(),this._initPromise)}ready(){return this._initPromise||this.init()}preload(){if(!(!this.supported||this.loading||this.loaded)){this.loading=!0;try{this._dropLoadListener(),this._cleanupLoad=this.loadFn({options:{adGroupId:this.adGroupId},onEvent:t=>{(t==null?void 0:t.type)==="loaded"&&(this.loaded=!0,this.loading=!1,this._flushLoadWaiters(!0))},onError:t=>{this.lastError=t,this.loading=!1,this.loaded=!1,this._flushLoadWaiters(!1)}})||null}catch(t){this.lastError=t,this.loading=!1,this.loaded=!1,this._flushLoadWaiters(!1)}}}async showRewarded(){return!this.supported&&(this._initPromise||await this.init(),!this.supported)?{status:"unsupported"}:this.showing?{status:"failed",reason:"busy"}:(this.loaded||(this.preload(),await this._waitForLoad(oS)),this.loaded?(this.showing=!0,new Promise(t=>{let e=!1,n=!1,s=null,r=0;const a=(o,l)=>{if(!e){e=!0,clearTimeout(r),this.showing=!1,this.loaded=!1;try{s==null||s()}catch{}this._notifyEnd(),this.preload(),t(l?{status:o,reason:l}:{status:o})}};this._notifyStart();try{s=this.showFn({options:{adGroupId:this.adGroupId},onEvent:o=>{switch(o==null?void 0:o.type){case"show":this._notifyStart();break;case"userEarnedReward":n=!0,clearTimeout(r),r=setTimeout(()=>a("rewarded","reward_timeout"),lS);break;case"dismissed":a(n?"rewarded":"dismissed");break;case"failedToShow":a("failed","failed_to_show");break;default:break}},onError:o=>{this.lastError=o,a("failed","error")}})||null}catch(o){this.lastError=o,a("failed","error")}})):{status:"failed",reason:"not_loaded"})}_notifyStart(){var t,e;if(!this._inAd){this._inAd=!0;try{(e=(t=this.hooks).onStart)==null||e.call(t)}catch{}}}_notifyEnd(){var t,e;if(this._inAd){this._inAd=!1;try{(e=(t=this.hooks).onEnd)==null||e.call(t)}catch{}}}_dropLoadListener(){var t;try{(t=this._cleanupLoad)==null||t.call(this)}catch{}this._cleanupLoad=null}_waitForLoad(t){return this.loaded?Promise.resolve(!0):new Promise(e=>{const n=r=>{clearTimeout(s),this._loadWaiters=this._loadWaiters.filter(a=>a!==n),e(r)},s=setTimeout(()=>n(!1),t);this._loadWaiters.push(n)})}_flushLoadWaiters(t){const e=this._loadWaiters;this._loadWaiters=[];for(const n of e)n(t)}}const Jn=new uS,fS=52;function pS(){try{return typeof window!="undefined"&&window.ReactNativeWebView!=null}catch{return!1}}function Su(i){if(!i)return;const t=document.documentElement,e=Number(i.top)||0,n=Number(i.bottom)||0,s=Number(i.left)||0,r=Number(i.right)||0;t.style.setProperty("--safe-t",`${e}px`),t.style.setProperty("--safe-b",`${n}px`),t.style.setProperty("--safe-l",`${s}px`),t.style.setProperty("--safe-r",`${r}px`)}async function mS(){var t,e;const i=document.documentElement;if(!pS())return i.style.setProperty("--capsule-top","0px"),!1;i.classList.add("in-toss"),i.style.setProperty("--capsule-top",`${fS}px`);try{const n=await sp(()=>import("./dist-CXbuxBcb.js"),[],import.meta.url),s=n.SafeArea||n.SafeAreaInsets;Su((t=s==null?void 0:s.get)==null?void 0:t.call(s)),(e=s==null?void 0:s.subscribe)==null||e.call(s,{onEvent:Su})}catch{}return!0}const _s="./",ct=i=>document.querySelector(i),Ro=i=>String(i).padStart(3,"0"),Ys=i=>new Promise(t=>setTimeout(t,i)),Ke=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),la=i=>{const t=Math.max(0,Math.floor(i));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},Nn=i=>{const t=Math.round(i);return t>=1e6?`${(t/1e6).toFixed(1)}M`:t>=1e4?`${Math.round(t/1e3)}K`:String(t)},at=new $p,_e=new Pp,L={app:ct("#app"),screens:ct("#screens"),tabbar:ct("#tabbar"),goldNum:ct("#goldNum"),gemNum:ct("#gemNum"),soundBtn:ct("#soundBtn"),heroCard:ct("#heroCard"),heroName:ct("#heroName"),heroSub:ct("#heroSub"),heroStats:ct("#heroStats"),skillName:ct("#skillName"),skillTag:ct("#skillTag"),skillDesc:ct("#skillDesc"),partBonus:ct("#partBonus"),bestTime:ct("#bestTime"),bestWave:ct("#bestWave"),bestKills:ct("#bestKills"),battleBtn:ct("#battleBtn"),ctaSub:ct("#ctaSub"),upList:ct("#upList"),upNote:ct("#upNote"),upTarget:ct("#upTarget"),upPicker:ct("#upPicker"),heroGrowth:ct("#heroGrowth"),roulette:ct("#roulette"),track:ct("#track"),centerFrame:ct("#centerFrame"),hatchCue:ct("#hatchCue"),oddsLine:ct("#oddsLine"),pull1:ct("#pull1"),pull5:ct("#pull5"),pull1Cost:ct("#pull1Cost"),pull5Cost:ct("#pull5Cost"),adPull1:ct("#adPull1"),gachaHint:ct("#gachaHint"),recentStrip:ct("#recentStrip"),recentCount:ct("#recentCount"),dragonGrid:ct("#dragonGrid"),dragonEmpty:ct("#dragonEmpty"),dexSummary:ct("#dexSummary"),battle:ct("#battle"),arena:ct("#arena"),overlay:ct("#arena2d"),hpFill:ct("#hpFill"),hpText:ct("#hpText"),xpFill:ct("#xpFill"),lvNum:ct("#lvNum"),timer:ct("#timer"),waveChip:ct("#waveChip"),killChip:ct("#killChip"),runGold:ct("#runGold"),pauseBtn:ct("#pauseBtn"),bossGroup:ct("#bossGroup"),skillChip:ct("#skillChip"),hudSkillIcon:ct("#hudSkillIcon"),hudSkillName:ct("#hudSkillName"),hudSkillLv:ct("#hudSkillLv"),stageStrip:ct("#stageStrip"),stageTag:ct("#stageTag"),stageDesc:ct("#stageDesc"),joyHint:ct("#joyHint"),levelup:ct("#levelup"),luCards:ct("#luCards"),pauseMenu:ct("#pauseMenu"),pauseStats:ct("#pauseStats"),resumeBtn:ct("#resumeBtn"),quitBtn:ct("#quitBtn"),result:ct("#result"),resEyebrow:ct("#resEyebrow"),resTitle:ct("#resTitle"),resSub:ct("#resSub"),resTime:ct("#resTime"),resWave:ct("#resWave"),resKills:ct("#resKills"),resLevel:ct("#resLevel"),resGold:ct("#resGold"),resGem:ct("#resGem"),resNote:ct("#resNote"),againBtn:ct("#againBtn"),homeBtn:ct("#homeBtn"),reviveAdBtn:ct("#reviveAdBtn"),hatch:ct("#hatch"),hatchStage:ct("#hatchStage"),hatchStep:ct("#hatchStep"),hatchTitle:ct("#hatchTitle"),hatchSub:ct("#hatchSub"),hatchBtn:ct("#hatchBtn"),eggWrap:ct("#eggWrap"),hatchEggImg:ct("#hatchEggImg"),hatchClose:ct("#hatchClose"),revealWrap:ct("#revealWrap"),revealCard:ct("#revealCard"),nextHatch:ct("#nextHatch"),nextHatchSub:ct("#nextHatchSub"),equipNew:ct("#equipNew"),revealClose:ct("#revealClose"),detail:ct("#detail"),detailBox:ct("#detailBox"),toast:ct("#toast")};let Qs="home",Vr=!1,Lc=[],Al=!1,Z=null,Ms=!1,Bi=null,Po=!1,li=null,js=!1,Ic="";const tr=new Ip({el:L.roulette,track:L.track,frame:L.centerFrame,onTick:i=>_e.tick(i)});function Sn(i,t=1800){L.toast.textContent=i,L.toast.classList.add("show"),clearTimeout(Sn._t),Sn._t=setTimeout(()=>L.toast.classList.remove("show"),t)}function Wn(){L.goldNum.textContent=Nn(at.gold),L.gemNum.textContent=Nn(at.gems),SS()}function mr(i){Qs=i;for(const t of L.screens.querySelectorAll(".screen")){const e=t.dataset.screen===i;t.classList.toggle("is-on",e),t.hidden=!e,e&&(t.scrollTop=0)}for(const t of L.tabbar.querySelectorAll(".tab"))t.classList.toggle("is-on",t.dataset.tab===i);i==="home"&&Qn(),i==="upgrade"&&ai(),i==="dex"&&bi(),i==="gacha"&&(Jn.preload(),ES(),requestAnimationFrame(()=>{tr._measure(),tr.render(tr.p)}),L.gachaHint.textContent=at.pending.length>0?`부화 대기 중인 알 ${at.pending.length}개 — [알 깨기]를 눌러 주세요!`:"전투에서 젬을 모아 전설의 드래곤을 노려보세요."),Io()}function Lo(i){return Xn[wi(i)]||Xn.white}function oh(){let i=at.findDragon(Bi);return i||(i=at.activeDragon(),Bi=i?i.id:null),i}function Tl(i){return Object.fromEntries(sa.map(t=>[t.id,at.permLevel(t.id,i)]))}function lh(i,{bare:t=!1}={}){const e=hs(i),n=at.upgradeTotal(i.id),s=(e.pct*100).toFixed(1);return`<div class="growth${t?" growth-bare":""}">
    <span class="growth-lv">Lv.<b>${e.level}</b><i>/${Ll}</i></span>
    <span class="growth-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${e.need||1}" aria-valuenow="${e.into}" aria-label="다음 레벨까지 경험치"><i style="width:${s}%"></i></span>
    <span class="growth-xp">${e.maxed?"MAX":`${e.into} / ${e.need} XP`}</span>
    <span class="growth-upg">강화 +${n}</span>
  </div>`}function bu(i,t=160){let e=Promise.resolve();for(const n of i.querySelectorAll("img[data-thumb]")){const s=at.findDragon(n.dataset.thumb);s&&(e=e.then(()=>kc(s,_s,t)).then(r=>{r&&n.isConnected&&(n.src=r)}).catch(()=>{}))}return e}async function gS(i,t){if(!i||!i.getContext)return;const e=wi(t);let n=null;try{n=await h0(t,_s)}catch{n=null}i.isConnected&&jp(i,{element:e,profile:n,seed:Uc(`${t.id}:${e}`)})}function ch(i){for(const t of i.querySelectorAll("img.dc-canvas[data-dragon]")){const e=at.findDragon(t.dataset.dragon);if(!e)continue;const n=t.parentElement?t.parentElement.clientWidth:320,s=t.parentElement?t.parentElement.querySelector("canvas.dc-aura"):null;gS(s,e);const r=Math.round(Math.min(560,Math.max(300,n*Math.min(2,window.devicePixelRatio||1))));c0(e,_s,r).then(a=>{!a||!t.isConnected||(t.onload=()=>t.classList.add("ready"),t.src=a,t.complete&&t.naturalWidth&&t.classList.add("ready"))}).catch(()=>{})}}function xS(i){return`<img class="dc-canvas" data-dragon="${i.id}" alt="" draggable="false" decoding="async" />
    <canvas class="dc-aura" data-aura="${wi(i)}" aria-hidden="true"></canvas>`}function vS(i,t=["wings","body","eyes","horns","acc","bg"]){return t.map(e=>{const n=Nc(i,_s).find(r=>r.layer===e);if(!n)return"";const s=zi[n.rarity].color;return`<li class="dc-trait" title="${Ke(n.layerKo)} · ${Ke(n.part.name)} (${zi[n.rarity].label})">
        <span class="k">${Ke(n.layerKo)}</span>
        <span class="v">${Ke(n.part.name)}</span>
        <span class="dot" style="--c:${s}"></span>
      </li>`}).join("")}function hh(i,{isNew:t=!1,showTraits:e=!0}={}){const n=oo(i),s=Lo(i),r=cs[i.egg],a=hs(i),o=at.upgradeTotal(i.id);return`<article class="dc" data-rarity="${i.rarity}" style="--rar:${n.color}">
    <div class="dc-art">
      ${xS(i)}
      ${t?'<span class="dc-ribbon">NEW</span>':""}
      <div class="dc-badges">
        <span class="dc-badge lvl">Lv.${a.level}</span>
        <span class="dc-badge">${n.label}</span>
        <span class="dc-badge ghost">${s.icon} ${s.ko}</span>
      </div>
      <span class="dc-upg">강화 +${o}</span>
      <div class="dc-shine"></div>
    </div>
    <div class="dc-meta">
      <div>
        <h3 class="dc-name">${Ke(Gi(i))}</h3>
        <p class="dc-origin">🥚 ${Ke(r.name)} · 친화 ${Math.round((i.affinity||1)*100)}%</p>
      </div>
      <span class="dc-serial">#${Ro(i.serial)}</span>
    </div>
    ${e?`<ul class="dc-traits">${vS(i)}</ul>`:""}
  </article>`}const _S=[["atk","ATK","공격력"],["spd","SPD","공격속도"],["hp","HP","체력"],["crit","CRIT","치명타"],["mov","MOV","이동"],["mag","MAG","자석"]];function rp(i){const t=[Math.round(i.atk),`${i.aspd.toFixed(2)}/s`,Nn(i.maxHp),`${Math.round(i.crit*100)}%`,i.speed.toFixed(1),`${i.magnet.toFixed(1)}m`];return _S.map(([e,n,s],r)=>`<li class="${r<4?"big":"small"}"><i class="sic sic-${e}">${n}</i><span>${s}</span><b>${t[r]}</b></li>`).join("")}function Qn(){const i=at.activeDragon();if(!i)return;const t=Ui(i,{perms:at.upgradesOf(i.id)}),e=Lo(i);dr(L.heroCard),L.heroCard.innerHTML=hh(i,{showTraits:!1}),ch(L.heroCard),L.heroName.textContent=Gi(i),L.heroSub.innerHTML=`<span class="pill lvl">Lv.${t.level}</span>
    <span class="pill upg">강화 +${at.upgradeTotal(i.id)}</span>
    <span class="pill ghost">${e.icon} ${e.ko}</span>
    <span class="serial">#${Ro(i.serial)}</span>`,L.heroGrowth&&(L.heroGrowth.innerHTML=lh(i)),L.heroStats.innerHTML=rp(t),L.skillName.textContent=e.skillName,L.skillTag.textContent=`${e.ko} 속성`,L.skillDesc.textContent=e.skillDesc,L.partBonus.innerHTML=zu(i).map(n=>`<li><span class="bk">${Ke(n.slotKo)}</span>
        <span class="bv">${Ke(n.name)}</span>
        <span class="bp">+${n.pct}% ${n.label}</span></li>`).join(""),L.bestTime.textContent=la(at.best.time),L.bestWave.textContent=String(at.best.wave),L.bestKills.textContent=Nn(at.best.kills),ia(),na()}function na(){const i=Dn(at.progress.selected),t=L.battleBtn.querySelector(".cta-main");t&&(t.textContent=`스테이지 ${i.n} 출격`);const e=i.bossCycleLabel?` · ${i.bossCycleLabel}`:"";L.ctaSub.textContent=`${i.name} · 보스 ${i.bossPlan.length} · ${i.duration}초 생존${e}`}function MS(i){return(rh[i]||i).replace(/^사막 /,"")}function ia(){const i=at.progress.cleared,t=at.progress.selected,e=Math.max(1,i+1),n=Math.min(sh,Math.max(12,e+4));L.stageTag.textContent=`${i} / ∞`,L.stageStrip.innerHTML=Array.from({length:n},(o,l)=>{const c=l+1,h=Dn(c),d=at.stageUnlocked(c),u=at.stageCleared(c),f=c===t,p=h.bossCycleLabel?`×${String(Number(h.bossScale.toFixed(3)))}`:"👑";return`<button type="button" role="option" aria-selected="${f}" data-stage="${c}"
      class="stage${f?" is-on":""}${u?" is-done":""}${d?"":" is-locked"}"
      ${d?"":"disabled"} title="S${c} ${Ke(h.name)} · ${Ke(h.bossNames.join(" / "))}${h.bossCycleLabel?" · "+Ke(h.bossCycleLabel):""}">
      <span class="stage-no">${c}</span>
      <span class="stage-name">${Ke(MS(h.bossKind))}</span>
      <span class="stage-boss${h.bossCycleLabel?" is-cycle":""}">${u?"✓":d?p:"🔒"}</span>
    </button>`}).join("");const s=Dn(t);L.stageDesc.textContent=`S${t} ${s.name} · ${s.theme.ko} · 보스 ${s.bossNames.join(" / ")}${s.bossCycleLabel?` · ${s.bossCycleLabel}`:""}`;const r=Math.max(0,t-1),a=62;L.stageStrip.clientWidth>0&&(L.stageStrip.scrollLeft=Math.max(0,r*a-L.stageStrip.clientWidth/2+a/2))}function ai(){const i=oh();if(!i)return;const t=oo(i),e=Lo(i),n=at.activeId===i.id;L.upTarget.innerHTML=`
    <div class="up-target-art"><img alt="" data-thumb="${i.id}" src="${lo}" /></div>
    <div class="up-target-body">
      <div class="up-target-name">
        <h3>${Ke(Gi(i))}</h3>
        <span class="pill" style="--c:${t.color}">${t.label}</span>
        <span class="pill ghost">${e.icon} ${e.ko}</span>
      </div>
      ${lh(i)}
      <p class="up-target-note">${n?"지금 출격 중":"대기 중"} · 강화는 이 드래곤에만 적용됩니다</p>
    </div>
    <button class="up-equip${n?" is-on":""}" type="button" data-equip-target="${i.id}" ${n?"disabled":""}>
      ${n?"출격 중":"출격시키기"}
    </button>`,bu(L.upTarget,160),L.upPicker.innerHTML=at.dragons.map(s=>{const r=hs(s),a=at.upgradeTotal(s.id),o=s.id===i.id;return`<button class="uppick${o?" is-on":""}" type="button" role="option" aria-selected="${o}"
        data-pick="${s.id}" data-rarity="${s.rarity}" style="--rar:${oo(s).color}"
        title="${Ke(Gi(s))} · Lv.${r.level} · 강화 +${a}">
        <img alt="" data-thumb="${s.id}" src="${lo}" draggable="false" />
        <span class="uppick-lv">Lv.${r.level}</span>
        ${a>0?`<span class="uppick-upg">+${a}</span>`:""}
        ${at.activeId===s.id?'<span class="uppick-fight" aria-label="출격 중">⚔</span>':""}
      </button>`}).join(""),bu(L.upPicker,120),L.upList.innerHTML=sa.map(s=>{const r=at.permLevel(s.id,i.id),a=r>=s.max,o=at.permNextCost(s.id,i.id),l=!a&&at.gold>=o;return`<li class="up${a?" maxed":""}" data-id="${s.id}">
      <span class="up-icon">${s.icon}</span>
      <div class="up-body">
        <div class="up-head">
          <b>${s.name}</b>
          <span class="up-lv">Lv.${r}<i>/${s.max}</i></span>
        </div>
        <p class="up-desc">${s.desc(r)}${r<s.max?` <em>→ +${Math.round(s.unit*100)}%p</em>`:""}</p>
        <div class="up-dots">${Array.from({length:s.max}).map((c,h)=>`<i class="${h<r?"on":""}"></i>`).join("")}</div>
      </div>
      <button class="up-buy ${l?"":"off"}" type="button" ${a?"disabled":""} data-buy="${s.id}">
        ${a?"MAX":`💰 ${Nn(o)}`}
      </button>
    </li>`}).join(""),L.upNote.textContent=`보유 골드 💰 ${Nn(at.gold)} · 강화는 드래곤마다 따로 쌓입니다.`}function Io(){const i=at.pending.length;L.hatchCue.hidden=i===0,i>0&&(L.hatchCue.querySelector(".hc-text").textContent=i>1?`${i}개 부화`:"알 깨기!")}function yS(){if(Lc.length){const i=Lc.shift();if(cs[i])return cs[i]}return Cu()}const So={1:{gems:100,gold:900},5:{gems:450,gold:4e3}};function wu(i){const t=So[i]||So[1];return at.gems>=t.gems?`💎 ${Nn(t.gems)}`:at.gold>=t.gold?`💰 ${Nn(t.gold)} · 젬 대신`:`💎 ${Nn(t.gems)} · 부족`}function SS(){L.pull1Cost&&(L.pull1Cost.textContent=wu(1)),L.pull5Cost&&(L.pull5Cost.textContent=wu(5))}function bS(i){const t=So[i]||So[1];return at.gems>=t.gems?(at.spend(0,t.gems),!0):at.gold>=t.gold?(at.spend(t.gold,0),Sn(`젬이 모자라 골드 ${Nn(t.gold)}으로 뽑았어요`,2400),!0):(Sn(`젬이 부족해요 · 💎 ${Nn(t.gems)} 또는 💰 ${Nn(t.gold)} 필요`),!1)}async function Do(i=1,{free:t=!1}={}){if(Vr||!t&&!bS(i))return null;Vr=!0,Wn(),_e.unlock(),L.pull1.disabled=!0,L.pull5.disabled=!0,L.adPull1&&(L.adPull1.disabled=!0),L.gachaHint.textContent=t?"무료 알이 굴러가는 중…":"알이 굴러가는 중…";const e=[];for(let s=0;s<i;s++)e.push(yS());const n=[];for(let s=0;s<i;s++){const r=i===1?3600:s===0?2200:760,a=i===1?Cl(30,34):s===0?Cl(22,25):Cl(5,7);await tr.spinTo(e[s].id,{duration:r,distance:a});const o=zi[e[s].rarity];tr.setFrameColor(o.color,o.glow),_e.reveal(o.rank),at.pulls++,at.addPending(e[s].id),n.push(e[s].id),s<i-1&&await Ys(280)}return at.save(),Vr=!1,L.pull1.disabled=!1,L.pull5.disabled=!1,L.adPull1&&(L.adPull1.disabled=!1),Io(),L.gachaHint.textContent=at.pending.length>0?`알 ${at.pending.length}개가 부화를 기다려요 — [알 깨기]를 눌러 주세요!`:"한 번 더 돌려볼까요?",at.pending.length&&dh(),n}function Cl(i,t){return i+Math.random()*(t-i)}function Eu(){const i=!!Jn.supported;L.app.classList.toggle("has-ads",i),L.adPull1&&(L.adPull1.hidden=!i,L.adPull1.disabled=!1)}function ap(i,t){return i.status==="unsupported"?"지금은 광고를 볼 수 없어요":i.status==="failed"?"광고를 불러오지 못했어요 · 잠시 후 다시 시도해 주세요":`광고를 끝까지 봐야 ${t} 받을 수 있어요`}async function op(){if(Vr||js)return;js=!0,L.adPull1&&(L.adPull1.disabled=!0);const i=await Jn.showRewarded();if(L.adPull1&&(L.adPull1.disabled=!1),js=!1,i.status!=="rewarded"){Sn(ap(i,"무료 뽑기를"),2200);return}await Do(1,{free:!0})}function dh(){if(!at.pending.length)return;const i=at.pending[0],t=cs[i.egg];L.hatchEggImg.src=t.img,L.hatchEggImg.alt=t.name,L.hatch.classList.add("open"),L.hatch.setAttribute("aria-hidden","false"),uh(),fh(),_e.click()}function ca(){dr(L.revealCard),Bu(6),L.hatch.classList.remove("open"),L.hatch.setAttribute("aria-hidden","true"),uh(),Io(),Qs==="home"&&Qn(),Qs==="dex"&&bi()}function uh(){dr(L.revealCard),L.hatchStage.hidden=!1,L.revealWrap.hidden=!0,L.revealCard.innerHTML="",L.eggWrap.classList.remove("shake","cracking","bursting"),L.eggWrap.style.opacity="",L.hatchBtn.hidden=!1,L.hatchBtn.disabled=!1,L.hatchTitle.textContent="알이 흔들리고 있어요…",L.hatchSub.textContent="톡톡 두드리면 곧 부화해요"}function fh(){const i=at.pending.length;L.hatchStep.textContent=i?`부화 대기 ${i}개`:"";const t=i>0&&!L.revealWrap.hidden;L.nextHatch.hidden=!t,t&&(L.nextHatchSub.textContent=`${i}개 남음`)}async function ha(){if(Al)return null;const i=at.pending[0];if(!i)return null;const t=cs[i.egg];if(Al=!0,L.hatchBtn.disabled=!0,L.hatchTitle.textContent="흔들… 흔들…",L.hatchSub.textContent="금이 가고 있어요!",L.eggWrap.classList.remove("cracking","bursting"),L.eggWrap.classList.add("shake"),_e.crack(.35),await Ys(180),_e.crack(.55),await Ys(190),L.eggWrap.classList.remove("shake"),L.eggWrap.classList.add("cracking"),_e.crack(1),navigator.vibrate)try{navigator.vibrate([10,30,14])}catch{}await Ys(420),L.eggWrap.classList.add("bursting"),L.hatchTitle.textContent="쩍—!";const e=Dc(t.id),n=at.addDragon(e);return at.takePending(0),at.save(),Wn(),await n0(n,_s).catch(()=>{}),_e.burst(Nl(n.rarity)),await Ys(200),wS(n),Al=!1,L.hatchBtn.disabled=!1,n}function wS(i){const t=oo(i);dr(L.revealCard),L.hatchStage.hidden=!0,L.revealWrap.hidden=!1,L.revealCard.innerHTML=hh(i,{isNew:!0}),ch(L.revealCard);const e=L.revealCard.querySelector(".dc");requestAnimationFrame(()=>e&&e.classList.add("pop")),_e.reveal(Math.max(1,t.rank)),L.equipNew.dataset.id=i.id,L.equipNew.classList.toggle("is-equipped",at.activeId===i.id),fh()}function No(i){const t=at.setActive(i);return t?(Wn(),_e.click(),t):null}function ES(){const i=at.dragons.slice(0,4);if(L.recentCount.textContent=`${at.dragons.length}마리`,!i.length){L.recentStrip.innerHTML='<p class="recent-empty">아직 부화한 드래곤이 없어요</p>';return}L.recentStrip.innerHTML=i.map(n=>`<button class="recent-item" type="button" data-id="${n.id}" style="--rar:${zi[n.rarity].color}" aria-label="${Ke(Gi(n))} 상세">
        <img alt="" data-thumb="${n.id}" src="${lo}" />
        <span>#${Ro(n.serial)}</span>
      </button>`).join(""),L.recentStrip.querySelectorAll(".recent-item").forEach(n=>{const s=n.dataset.id;n.addEventListener("click",()=>mh(s))});const t=new Map(i.map(n=>[n.id,n]));let e=Promise.resolve();for(const n of L.recentStrip.querySelectorAll("img[data-thumb]")){const s=t.get(n.dataset.thumb);s&&(e=e.then(()=>kc(s,_s,200)).then(r=>{r&&n.isConnected&&(n.src=r)}).catch(()=>{}))}}const ph=60;let lp=ph;function bi(){const i=at.dragons;L.dragonEmpty.hidden=i.length>0,L.dexSummary.textContent=`부화 ${i.length}마리 · 6파츠 조합 · 80% 속성 친화`;const t=Math.min(i.length,Math.max(ph,lp)),e=i.length-t;L.dragonGrid.innerHTML=i.slice(0,t).map(a=>{const o=zi[a.rarity],l=a.id===at.activeId,c=hs(a),h=at.upgradeTotal(a.id);return`<button class="dg${l?" is-active":""}" type="button" data-id="${a.id}" data-rarity="${a.rarity}" style="--rar:${o.color}"
        aria-label="${Ke(Gi(a))} #${a.serial} Lv.${c.level} 강화 +${h} 상세 보기">
        <span class="dg-art"><img alt="" draggable="false" data-thumb="${a.id}" src="${lo}" />
          <span class="dg-upg">강화 +${h}</span>
        </span>
        <span class="dg-name">${Ke(Gi(a))}</span>
        <span class="dg-sub"><i>#${Ro(a.serial)}</i><span class="dg-lv">Lv.${c.level}</span></span>
        ${l?'<span class="dg-active">출격 중</span>':""}
      </button>`}).join("")+(e>0?`<button class="dex-more" type="button" data-dex-more="1">더 보기 · 남은 ${e}마리</button>`:"");const n=new Map(i.map(a=>[a.id,a])),s=[...L.dragonGrid.querySelectorAll("img[data-thumb]")];let r=Promise.resolve();for(const a of s){const o=n.get(a.dataset.thumb);o&&(r=r.then(()=>kc(o,_s,220)).then(l=>{l&&a.isConnected&&(a.src=l)}).catch(()=>{}))}}function mh(i){const t=at.findDragon(i);if(!t)return;const e=Ui(t,{perms:at.upgradesOf(t.id)}),n=Lo(t),s=at.activeId===t.id;dr(L.detailBox),L.detailBox.innerHTML=`
    <button class="icon-btn detail-close" type="button" id="detailClose" aria-label="상세 닫기">✕</button>
    <div class="detail-scroll">
      ${hh(t)}
      ${lh(t)}
      <div class="detail-stats">
        <ul class="statlist">${rp(e)}</ul>
      </div>
      <div class="panel detail-skill">
        <div class="panel-head"><h3>⚡ ${n.skillName}</h3><span class="panel-tag">${n.ko}</span></div>
        <p class="skill-desc">${n.basicDesc} ${n.skillDesc}</p>
      </div>
    </div>
    <div class="detail-actions">
      <button class="btn btn-primary" type="button" id="detailEquip" ${s?"disabled":""}>
        <span class="btn-label">${s?"출격 중인 드래곤":"출격시키기"}</span>
        <span class="btn-sub">${s?"지금 이 드래곤이 싸우는 중":"이 드래곤으로 전장에"}</span>
      </button>
      <button class="btn btn-ghost" type="button" id="detailUpgrade">
        <span class="btn-label">이 드래곤 강화하기</span>
        <span class="btn-sub">Lv.${e.level} · 강화 +${at.upgradeTotal(t.id)}</span>
      </button>
    </div>`,ch(L.detailBox),L.detail.classList.add("open"),L.detail.setAttribute("aria-hidden","false"),L.detailBox.querySelector("#detailClose").addEventListener("click",ls),L.detailBox.querySelector("#detailUpgrade").addEventListener("click",()=>{Bi=t.id,ls(),mr("upgrade")});const r=L.detailBox.querySelector("#detailEquip");r&&!s&&r.addEventListener("click",()=>{No(t.id),ls(),bi(),Qn(),ai(),Sn(`${Gi(t)} 출격 준비 완료!`)})}function ls(){dr(L.detailBox),L.detail.classList.remove("open"),L.detail.setAttribute("aria-hidden","true")}function AS(){const i=at.activeDragon();if(!i)return null;if(Z&&Z.dragon&&Z.dragon.id===i.id)return Z;if(Z){Z.dispose(),Z=null;const t=L.arena,e=document.createElement("canvas");e.id="arena",e.className="arena-canvas",t.replaceWith(e),L.arena=e}return Z=new Ky(L.arena,L.overlay,{dragon:i,meta:at,sfx:_e,perms:at.upgradesOf(i.id),stage:Dn(at.progress.selected),onHud:vh,onLevelUp:TS,onEnd:RS,onEvent:CS}),Z.ok?Z:(Sn("이 브라우저에서 3D를 시작할 수 없어요 (WebGL 필요)"),null)}function gh(){var t;Jn.preload(),Po=!1;const i=AS();i&&(i.setStage(Dn(at.progress.selected)),mr("home"),L.battle.hidden=!1,L.battle.setAttribute("aria-hidden","false"),document.body.classList.add("in-battle"),L.joyHint.classList.add("show"),setTimeout(()=>L.joyHint.classList.remove("show"),2600),L.bossGroup.hidden=!0,L.bossGroup.innerHTML="",Ic="",vh(i.hudState()),i.start(),Ms=!0,ao(),L.luCards.innerHTML="",L.levelup.classList.remove("open"),L.pauseMenu.classList.remove("open"),L.result.classList.remove("open"),requestAnimationFrame(()=>i.resize()),_e.unlock(),(t=_e.battleStart)==null||t.call(_e))}function xh(){Ms=!1,LS(),L.battle.hidden=!0,L.battle.setAttribute("aria-hidden","true"),document.body.classList.remove("in-battle"),L.levelup.classList.remove("open"),L.pauseMenu.classList.remove("open"),L.result.classList.remove("open"),Z&&(Z.paused=!0,Z.stop())}let Au=-1;function vh(i){if(!i)return;const t=Math.max(0,Math.min(1,i.hp/Math.max(1,i.maxHp)));L.hpFill.style.width=`${t*100}%`,L.hpFill.classList.toggle("low",t<.3);const e=Math.ceil(Math.min(i.hp,i.maxHp));L.hpText.textContent=i.shield>0?`${e} / ${i.maxHp}  +${Math.ceil(i.shield)}`:`${e} / ${i.maxHp}`,L.xpFill.style.width=`${Math.min(100,i.xp/Math.max(1,i.xpNeed)*100)}%`,L.lvNum.textContent=String(i.level),L.timer.textContent=la(i.time),L.waveChip.textContent=`S${i.stage} · 웨이브 ${i.wave}`,L.killChip.textContent=`☠ ${i.kills}`,L.runGold.textContent=`💰 ${i.gold}  💎 ${i.gems}`,L.skillChip&&i.skillName&&(L.skillChip.style.setProperty("--el",i.skillColor||"#ffd35c"),L.hudSkillIcon&&(L.hudSkillIcon.textContent=i.skillIcon||"✨"),L.hudSkillName&&(L.hudSkillName.textContent=i.skillName),L.hudSkillLv&&(L.hudSkillLv.textContent=`Lv.${i.skillLevel||1}`),i.skillCasts!==void 0&&i.skillCasts!==Au&&(Au=i.skillCasts,L.skillChip.classList.remove("cast"),L.skillChip.offsetWidth,L.skillChip.classList.add("cast")));const n=i.bosses&&i.bosses.length>0,s=n?i.bosses.map(r=>`${r.key||r.kind}:${r.name}`).join("|"):"";if(s!==Ic&&(Ic=s,L.bossGroup.hidden=!n,L.bossGroup.classList.toggle("multi",n&&i.bosses.length>1),L.bossGroup.innerHTML=n?i.bosses.map(r=>`<div class="bossbar" data-kind="${r.kind}">
              <span>${Ke(r.name)}</span>
              <div class="bossbar-track"><i style="width:${Math.max(0,r.hpPct*100)}%"></i></div>
            </div>`).join(""):""),n){const r=L.bossGroup.querySelectorAll(".bossbar");i.bosses.forEach((a,o)=>{const l=r[o]&&r[o].querySelector(".bossbar-track i");l&&(l.style.width=`${Math.max(0,a.hpPct*100)}%`)})}}function TS(i,t){L.levelup.classList.add("open"),L.levelup.setAttribute("aria-hidden","false"),L.luCards.innerHTML=i.map((n,s)=>`<button class="lucard tier-${n.tier}" type="button" data-id="${n.id}" style="--i:${s}${n.color?`;--el:${n.color}`:""}">
        <span class="lu-icon">${n.icon}</span>
        <span class="lu-card-title">${n.title}</span>
        <span class="lu-card-desc">${n.desc}</span>
        <span class="lu-lv">${n.lvLabel||(n.id==="evolve"?"각성":`Lv ${((Z==null?void 0:Z.levels[n.id])||0)+1}/${n.max}`)}</span>
      </button>`).join("");const e=L.levelup.querySelector(".lu-sub");e&&(e.textContent=`일시정지 · Lv.${t} · 3장 중 1장을 고르세요`)}function cp(i){Z&&(L.levelup.classList.remove("open"),L.levelup.setAttribute("aria-hidden","true"),Z.takeUpgrade(i),_e.click(),Z.pendingLevels>0)}function CS(i,t){i==="bossSpawn"&&Sn(`⚠️ ${(t==null?void 0:t.name)||"보스"} 등장!`,2200)}function RS(i){Jn.preload();const t=!i.win&&i.reason==="hp"&&!Po&&!!Jn.supported;L.levelup.classList.remove("open"),L.pauseMenu.classList.remove("open"),t?li=i:(li=null,hp(i)),L.reviveAdBtn&&(L.reviveAdBtn.hidden=!t),dp(i),L.result.classList.add("open"),L.result.setAttribute("aria-hidden","false")}function hp(i){if(!i||i.claimed)return;i.claimed=!0;const t=Dn(i.stage||1),e=i.win&&!at.stageCleared(i.stage||1);i.goldReward=Math.round((i.gold+i.time*2)*t.goldMul),i.gemReward=Math.round((i.gems+8+i.kills/25+(i.win?45:0)+(i.wave-1)*2)*t.gemMul+(e?t.firstClearGems:0)),at.addGold(i.goldReward),at.addGems(i.gemReward),at.recordRun({time:i.time,wave:i.wave,kills:i.kills,level:i.level,win:i.win}),i.win&&(i.unlocked=at.completeStage(i.stage||1),i.firstClear=e);const n=i.dragon?at.findDragon(i.dragon.id):at.activeDragon();if(n){const s=Vp({...i,win:!!i.win}),r=Lu(n,s);i.dragonId=n.id,i.dragonLevel=r.after,i.dragonXp=r.gained,i.dragonLeveled=r.leveled}at.save(),Wn(),ia(),na()}function Uo(){li&&(hp(li),li=null)}function dp(i){const t=i.stage||1,e=Dn(t);L.resEyebrow.textContent=i.win?`STAGE ${t} CLEAR`:`STAGE ${t} FAILED`,L.resEyebrow.className=`res-eyebrow ${i.win?"win":""}`,L.resTitle.textContent=i.win?`${e.name} 정리 완료!`:"쓰러졌습니다",L.resSub.textContent=i.win?i.unlocked?`스테이지 ${i.unlocked} 해금! 바로 다음 전장에 도전할 수 있어요.`:"이미 정리한 전장입니다 · 더 높은 스테이지에 도전해 보세요.":i.reason==="quit"?"전장에서 후퇴했습니다.":"더 강해져서 다시 도전해 보세요.",L.resTime.textContent=la(i.time),L.resWave.textContent=`${i.wave}/${i.waveCount||i.wave}`,L.resKills.textContent=String(i.kills),L.resLevel.textContent=String(i.level),L.resGold.textContent=i.claimed?`+${i.goldReward}`:"—",L.resGem.textContent=i.claimed?`+${i.gemReward}`:"—";const n=i.claimed&&i.dragonXp?i.dragonLeveled?` · 🐲 Lv.${i.dragonLevel} 달성!`:` · 🐲 ${i.dragonXp} XP`:"";L.resNote.textContent=i.claimed?`전투 골드 ${i.gold} + 생존 보너스${i.firstClear?" + 첫 클리어 젬 보너스":""}${n} · 이 드래곤만 성장합니다`:"광고를 끝까지 보면 그 자리에서 부활해 이번 판을 이어갈 수 있어요"}async function PS(){if(!li||js)return;js=!0,L.reviveAdBtn&&(L.reviveAdBtn.disabled=!0);const i=await Jn.showRewarded();if(L.reviveAdBtn&&(L.reviveAdBtn.disabled=!1),js=!1,i.status!=="rewarded"){Sn(ap(i,"부활을"),2200);return}up()}function up(){var i;if(!li)return!1;if(!Z||!Z.revive()){const t=li;return Uo(),dp(t),L.result.classList.add("open"),L.result.setAttribute("aria-hidden","false"),L.reviveAdBtn&&(L.reviveAdBtn.hidden=!0),Sn("부활하지 못했지만 보상은 정산했어요",2400),!1}return li=null,Po=!0,L.reviveAdBtn&&(L.reviveAdBtn.hidden=!0),L.result.classList.remove("open"),L.result.setAttribute("aria-hidden","true"),Ms=!0,vh(Z.hudState()),Sn("부활했습니다! 잠시 무적이에요",2400),(i=_e.levelup)==null||i.call(_e),!0}L.tabbar.addEventListener("click",i=>{const t=i.target.closest(".tab");t&&mr(t.dataset.tab)});L.soundBtn.addEventListener("click",()=>{_e.unlock();const i=_e.toggle();L.soundBtn.setAttribute("aria-pressed",String(i)),L.soundBtn.setAttribute("aria-label",i?"소리 끄기":"소리 켜기"),L.app.classList.toggle("muted",!i),i&&_e.click()});L.battleBtn.addEventListener("click",gh);L.stageStrip.addEventListener("click",i=>{const t=i.target.closest(".stage");if(!t||t.disabled)return;const e=Number(t.dataset.stage);at.selectStage(e)&&(_e.click(),ia(),na())});L.upList.addEventListener("click",i=>{var r;const t=i.target.closest("[data-buy]");if(!t)return;const e=oh();if(!e)return;const n=t.dataset.buy,s=at.permNextCost(n,e.id);if(Number.isFinite(s)){if(at.gold<s){Sn("골드가 부족해요 · 전투에서 골드를 모아보세요");return}at.buyPerm(n,e.id)&&((r=_e.upgrade)==null||r.call(_e),Wn(),ai(),Qn())}});L.upPicker.addEventListener("click",i=>{const t=i.target.closest("[data-pick]");t&&t.dataset.pick!==Bi&&(Bi=t.dataset.pick,_e.click(),ai())});L.upTarget.addEventListener("click",i=>{const t=i.target.closest("[data-equip-target]");!t||t.disabled||(No(t.dataset.equipTarget),ai(),Qn(),bi(),Sn("출격 드래곤을 바꿨어요"))});L.pull1.addEventListener("click",()=>Do(1));L.pull5.addEventListener("click",()=>Do(5));L.adPull1&&L.adPull1.addEventListener("click",op);L.reviveAdBtn&&L.reviveAdBtn.addEventListener("click",PS);L.hatchCue.addEventListener("click",dh);L.dragonGrid.addEventListener("click",i=>{if(i.target.closest("[data-dex-more]")){lp+=ph,bi();return}const t=i.target.closest(".dg");t&&mh(t.dataset.id)});L.detail.addEventListener("click",i=>{i.target===L.detail&&ls()});L.hatchClose.addEventListener("click",ca);L.hatchBtn.addEventListener("click",ha);L.eggWrap.addEventListener("click",ha);L.eggWrap.addEventListener("keydown",i=>{(i.key==="Enter"||i.key===" ")&&(i.preventDefault(),ha())});L.nextHatch.addEventListener("click",async()=>{uh(),fh(),await Ys(60),ha()});L.equipNew.addEventListener("click",()=>{const i=L.equipNew.dataset.id;i&&(No(i),Sn("출격 드래곤을 교체했어요!"),L.equipNew.classList.add("is-equipped"),L.equipNew.querySelector(".btn-label").textContent="출격 중",Qn(),bi())});L.revealClose.addEventListener("click",ca);let hr=!1;function ao(){if(!hr)try{history.pushState({dsBattle:!0},""),hr=!0}catch{}}function LS(){if(hr){hr=!1;try{history.back()}catch{}}}function IS(){if(!Z||Z.ended||!Ms)return;Z.paused=!0;const i=Z.hudState();L.pauseStats.innerHTML=`<span>⏱ ${la(i.time)}</span><span>🌊 웨이브 ${i.wave}</span><span>☠ ${i.kills}</span><span>Lv.${i.level}</span>`,L.pauseMenu.classList.add("open")}window.addEventListener("popstate",()=>{if(!Ms){hr=!1;return}if(hr=!1,L.hatch.classList.contains("open"))return ca();if(L.detail.classList.contains("open"))return ls();if(L.result.classList.contains("open")){Uo(),L.result.classList.remove("open"),L.result.setAttribute("aria-hidden","true"),xh(),mr("home");return}if(L.levelup.classList.contains("open")){ao();return}if(L.pauseMenu.classList.contains("open")){L.pauseMenu.classList.remove("open"),Z&&!Z.ended&&(Z.paused=!1,Z.last=performance.now()),ao();return}IS(),ao()});L.pauseBtn.addEventListener("click",()=>{if(!Z||!Ms||Z.ended)return;Z.paused=!0;const i=Z.hudState();L.pauseStats.innerHTML=`<span>⏱ ${la(i.time)}</span><span>🌊 웨이브 ${i.wave}</span><span>☠ ${i.kills}</span><span>Lv.${i.level}</span>`,L.pauseMenu.classList.add("open")});L.resumeBtn.addEventListener("click",()=>{L.pauseMenu.classList.remove("open"),Z&&(Z.paused=!1,Z.last=performance.now())});L.quitBtn.addEventListener("click",()=>{L.pauseMenu.classList.remove("open"),Z&&!Z.ended&&Z.finish(!1,"quit")});L.againBtn.addEventListener("click",()=>{Uo(),L.result.classList.remove("open"),gh()});L.homeBtn.addEventListener("click",()=>{Uo(),L.result.classList.remove("open"),xh(),mr("home"),Qn()});L.luCards.addEventListener("click",i=>{const t=i.target.closest(".lucard");t&&cp(t.dataset.id)});document.addEventListener("keydown",i=>{if(i.key==="Escape"){if(L.detail.classList.contains("open"))return ls();if(L.hatch.classList.contains("open"))return ca();if(L.pauseMenu.classList.contains("open")&&Z&&!Z.ended){L.pauseMenu.classList.remove("open"),Z.paused=!1;return}Ms&&Z&&!Z.ended&&(Z.paused=!0,L.pauseMenu.classList.add("open"))}});const fp=()=>{try{_e.unlock()}catch{}window.removeEventListener("pointerdown",fp)};window.addEventListener("pointerdown",fp,{once:!0});L.oddsLine.textContent=`8종의 알 · ${Rp()}`;L.soundBtn.setAttribute("aria-pressed",String(_e.enabled));L.app.classList.toggle("muted",!_e.enabled);tr.setFrameColor("#ff4dd2","rgba(255,77,210,.7)");Qn();ai();bi();Wn();Io();mS();Jn.init({onStart:()=>_e.pauseForAd(),onEnd:()=>_e.resumeFromAd()}).then(()=>Eu()).catch(()=>Eu());const DS=Promise.all(os.map(i=>new Promise(t=>{const e=new Image;e.onload=t,e.onerror=t,e.src=i.img})));function NS(){if(!Z)return null;const i=Z.hudState();return{...i,enemyCount:i.enemies,projectileCount:i.projectiles,gemCount:i.gemsOnGround,levelupOpen:Z.levelupOpen,pendingLevels:Z.pendingLevels,ended:Z.ended,paused:Z.paused,levels:{...Z.levels},stats:{atk:Z.stats.atk,aspd:Z.stats.aspd,maxHp:Z.stats.maxHp,crit:Z.stats.crit,element:Z.stats.element,skillLevel:Z.stats.skillLevel,skillMult:Z.stats.skillMult,skillRadius:Z.stats.skillRadius,skillCd:Z.stats.skillCd},skillCasts:Z.skillCasts||0,ok:Z.ok}}window.__dragonSurvivor={ready:!1,meta:at,ads:Jn,get arena(){return Z},state:()=>({tab:Qs,gold:at.gold,gems:at.gems,busy:Vr,activeId:at.activeId,dragons:at.dragons.length,pending:at.pending.length,hatchOpen:L.hatch.classList.contains("open"),detailOpen:L.detail.classList.contains("open"),battleOpen:!L.battle.hidden,battle:NS(),perms:Tl(at.activeId),dragonUpgrades:JSON.parse(JSON.stringify(at.dragonUpgrades)),upgradeTarget:Bi,growth:at.dragons.slice(0,48).map(i=>{const t=hs(i);return{id:i.id,serial:i.serial,level:t.level,xp:t.xp,into:t.into,need:t.need,upgrades:at.upgradeTotal(i.id),perms:Tl(i.id)}}),best:{...at.best},stage:at.progress.selected,progress:{...at.progress},stages:sh,infinite:!0,levels:Z?{...Z.levels}:{},elapsed:Z?Z.time:0,ads:{supported:!!Jn.supported,groupId:Jn.adGroupId,reviveOffered:!!li,reviveUsed:Po,reviveVisible:!!(L.reviveAdBtn&&!L.reviveAdBtn.hidden),freePullVisible:!!(L.adPull1&&!L.adPull1.hidden)}}),startBattle:gh,leaveBattle:xh,setTab:mr,pull:Do,queue:i=>{Lc=[...i]},openHatch:dh,hatchCurrent:ha,closeHatch:ca,equipDragon:No,openDetail:mh,closeDetail:ls,buyUpgrade:(i,t)=>{const e=at.findDragon(t)||oh(),n=e?at.buyPerm(i,e.id):!1;return n&&(Wn(),ai(),Qn()),n},setUpgradeTarget:i=>(Bi=i,Qs==="upgrade"&&ai(),Bi),pickLevelUp:cp,dev:{setTossFrame:i=>{const t=document.documentElement;return t.classList.toggle("in-toss",!!i),t.style.setProperty("--capsule-top",i?"52px":"0px"),!0},setTimeScale:i=>{Z&&(Z.timeScale=i)},setAdaptive:i=>Z?(Z.adaptive=!!i,i||(Z.dpr=Z.dprMax,Z.renderer.setPixelRatio(Z.dpr),Z.resize()),Z.adaptive):!1,setTime:i=>{Z&&(Z.time=i)},spawnEnemyAt:(i,t,e)=>{if(!Z)return null;const n=Z.spawnEnemy(i);return n&&(n.x=Z.hero.x+(t||2),n.z=Z.hero.z+(e||0)),!!n},hatch:i=>{const t=at.addDragon(Dc(i||"white"));return Wn(),bi(),t.id},spawnBoss:(i,t,e)=>Z?(Z.spawnBoss(i||"goblin-king",t===void 0?{}:{x:t,z:e}),!0):!1,bossInfo:()=>Z?Z.bosses.map(i=>({kind:i.kind,name:i.name,hp:i.hp,maxHp:i.maxHp,x:i.x,z:i.z,state:i.state,move:i.move?i.move.id:null,pose:i.pose,alive:i.alive})):[],forceBossMove:i=>{if(!Z)return!1;const t=Z.bosses.find(e=>e.alive);return t?(t.cds={},Z.startBossMove(t,1,i),t.move?t.move.id:null):!1},forceBossMoveAll:i=>{if(!Z)return!1;for(const t of Z.bosses)t.alive&&(t.cds={},Z.startBossMove(t,1,i));return!0},selectStage:i=>{const t=at.selectStage(i);return t&&(ia(),na()),t},clearStage:i=>{const t=at.completeStage(i);return ia(),na(),t},stageInfo:i=>{const t=Dn(i||at.progress.selected);return{n:t.n,name:t.name,theme:t.theme.ko,duration:t.duration,waveCount:t.waveCount,bossTimes:t.bossTimes,bossKinds:t.bossPlan.map(e=>e.kind),bossKind:t.bossKind,bossCycle:t.bossCycle,bossScale:t.bossScale,bossCycleLabel:t.bossCycleLabel,bossHpMul:t.bossHpMul,pool:t.pool.map(([e,n])=>[e,Math.round(n*100)/100]),maxEnemies:t.maxEnemies,batch:t.batch,hpMul:t.hpMul,dmgMul:t.dmgMul,bossDmgMul:t.bossDmgMul,goldMul:t.goldMul}},bossCatalog:()=>_o.map((i,t)=>({index:t,kind:i,name:rh[i],moves:ep(i).map(e=>({id:e.id,name:e.name,effect:e.effect,shape:e.shape}))})),spawnBossScaled:(i,t,e,n)=>Z?(Z.spawnBoss(i,{x:e,z:n,scaleMul:t}),!0):!1,hazardInfo:()=>Z?{zones:Z.zones.length,shockwaves:Z.shockwaves.length,lasers:Z.lasers.length,pulls:Z.pulls.length,chains:Z.chains.length,strikes:Z.strikes.length,bullets:Z.bullets.length}:null,seamStats:()=>{if(!Z)return null;const i=Z.terrain.floor.material,e=i.map.image,n=e.width,s=e.height,r=document.createElement("canvas");r.width=n,r.height=s;const a=r.getContext("2d");a.drawImage(e,0,0);const o=a.getImageData(0,0,n,s).data,l=(d,u)=>{let f=0;for(let p=0;p<s;p++){const _=(p*n+d)*4,m=(p*n+u)*4;f+=Math.abs(o[_]-o[m])+Math.abs(o[_+1]-o[m+1])+Math.abs(o[_+2]-o[m+2])}return f/(s*3)},c=i.normalMap;let h=null;if(c&&c.image&&c.image.data){const d=c.image.width,u=c.image.data,f=(p,_)=>{let m=0;for(let g=0;g<d;g++){const x=(g*d+p)*4,y=(g*d+_)*4;m+=Math.abs(u[x]-u[y])+Math.abs(u[x+1]-u[y+1])}return m/(d*2)};h={edge:f(0,d-1),inner:f(d>>1,(d>>1)+1)}}return{width:n,edge:l(0,n-1),inner:l(n>>1,(n>>1)+1),rowEdge:(()=>{let d=0;for(let u=0;u<n;u++){const f=u*4,p=((s-1)*n+u)*4;d+=Math.abs(o[f]-o[p])+Math.abs(o[f+1]-o[p+1])+Math.abs(o[f+2]-o[p+2])}return d/(n*3)})(),normal:h}},damageHero:i=>{Z&&Z.damageHero(i)},setHp:i=>{Z&&(Z.hp=i)},grantXp:i=>{Z&&Z.addXp(i)},killBoss:i=>{if(!Z)return!1;const t=i?Z.bosses.filter(e=>e.kind===i):[...Z.bosses];for(const e of t)Z.hitEnemy(e,1e12,{});return!0},castSkillNow:()=>Z?(Z.castSkill(),!0):!1,setSkillLevel:i=>Z?Z.setSkillLevel(i):0,setEvolved:(i=!0)=>Z?Z.setEvolved(i):!1,stepSkillFx:i=>Z?Z.stepSkillFx(i):!1,resumeBattle:()=>(Z&&(Z.paused=!1,Z.last=performance.now()),!0),skillFx:()=>Z!=null&&Z.skillfx?Z.skillfx.info():null,skillInfo:()=>Z?{name:Z.stats.skillName,kind:Z.stats.skill.kind,level:Z.stats.skillLevel,mult:Z.stats.skillMult,radius:Z.stats.skill.radius*Z.stats.skillRadius,cd:Z.stats.skill.cd*Z.stats.skillCd,jumps:Z.stats.skillJumps}:null,finish:i=>{Z&&Z.finish(!!i,"dev")},reviveNow:()=>up(),adPull:()=>op(),addGold:i=>{at.addGold(i),Wn()},addGems:i=>{at.addGems(i),Wn()},resetSave:()=>{at.reset(),Wn(),Qn(),bi(),ai()},auraStats:t0,statsApi:{computeStats:Ui},dragonGrowth:i=>{const t=at.findDragon(i||at.activeId);if(!t)return null;const e=hs(t);return{id:t.id,level:e.level,xp:e.xp,into:e.into,need:e.need,pct:e.pct,upgrades:at.upgradeTotal(t.id),perms:Tl(t.id),levelMul:Pu(e.level)}},addDragonXp:(i,t)=>{const e=at.findDragon(i||at.activeId);if(!e)return null;const n=Lu(e,t);return at.save(),Qn(),Qs==="upgrade"&&ai(),n},partCount:er.reduce((i,t)=>i+t.parts.length,0),elements:Object.keys(Xn),elementMeta:i=>Xn[i],signatureTrait:Bp,dragonElement:i=>{const t=at.findDragon(i||at.activeId);return t?wi(t):null}}};DS.then(()=>{window.__dragonSurvivor.ready=!0,L.app.classList.add("ready")});
