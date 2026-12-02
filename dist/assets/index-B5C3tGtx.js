var _f=Object.defineProperty;var vf=(i,t,e)=>t in i?_f(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var Kc=(i,t,e)=>vf(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Mf=""+new URL("white-egg-BYvHLeYs.webp",import.meta.url).href,yf=""+new URL("spotted-egg-DFDnlvji.webp",import.meta.url).href,Sf=""+new URL("forest-egg-Dw_IZfLQ.webp",import.meta.url).href,bf=""+new URL("fire-egg-ChZnWZ4f.webp",import.meta.url).href,wf=""+new URL("ice-egg-BEFVn_Qz.webp",import.meta.url).href,Ef=""+new URL("thunder-egg-CMRwvceS.webp",import.meta.url).href,Af=""+new URL("golden-egg-xaoK80yb.webp",import.meta.url).href,Tf=""+new URL("diamond-egg-QIeFIyTJ.webp",import.meta.url).href,bi={common:{key:"common",label:"일반",color:"#a9b8cf",glow:"rgba(170,186,210,0.55)",rank:0},rare:{key:"rare",label:"희귀",color:"#3fc8ff",glow:"rgba(63,200,255,0.65)",rank:1},epic:{key:"epic",label:"영웅",color:"#b673ff",glow:"rgba(182,115,255,0.7)",rank:2},legendary:{key:"legendary",label:"전설",color:"#ffd24d",glow:"rgba(255,210,77,0.75)",rank:3,rainbow:!0}},Gi=[{id:"white",name:"하얀 알",rarity:"common",weight:30,img:Mf,banner:"🥚 하얀 알 획득!",desc:"어디서나 만날 수 있는 평범한 알. 그래도 첫 알은 언제나 두근거린다."},{id:"spotted",name:"점박이 알",rarity:"common",weight:26,img:yf,banner:"🔵 점박이 알 획득!",desc:"민트빛 껍질에 동그란 점이 옹기종기. 톡톡 두드리면 웃음이 난다."},{id:"forest",name:"숲의 알",rarity:"common",weight:20,img:Sf,banner:"🌿 숲의 알 획득!",desc:"이끼와 작은 잎사귀가 감싼 알. 귀를 대면 숲의 숨소리가 들린다."},{id:"fire",name:"불꽃 알",rarity:"rare",weight:11,img:bf,banner:"🔥 불꽃 알 획득!",desc:"흑요석 껍질 사이로 마그마가 흐른다. 만지면 따끈따끈."},{id:"ice",name:"얼음 알",rarity:"rare",weight:8,img:wf,banner:"❄️ 얼음 알 획득!",desc:"사파이어빛 얼음 결정으로 빚은 알. 주위에 서리가 내린다."},{id:"thunder",name:"번개 알",rarity:"epic",weight:3.2,img:Ef,banner:"⚡ 번개 알 강림!!",desc:"보랏빛 플라스마가 감돈다. 손끝이 찌릿, 하늘이 노려보는 기분."},{id:"golden",name:"황금알",rarity:"epic",weight:1.4,img:Af,banner:"⚡ 황금 번개!!",desc:"24K 순금에 용의 비늘이 새겨진 알. 만지는 순간 부자가 된 기분."},{id:"diamond",name:"다이아몬드알",rarity:"legendary",weight:.4,img:Tf,banner:"🌈 무지개 번개!!!",desc:"무지개 빛을 갈라 품은 전설의 알. 세상에 단 하나뿐인 빛."}],Hi=Object.fromEntries(Gi.map(i=>[i.id,i])),Du=Gi.reduce((i,t)=>i+t.weight,0);function Nu(i=Math.random){let t=i()*Du;for(const e of Gi)if(t-=e.weight,t<0)return e;return Gi[Gi.length-1]}function Jc(i=Math.random){return Nu(i).id}function Cf(){const i={};for(const e of Gi)i[e.rarity]=(i[e.rarity]||0)+e.weight;const t=e=>{const n=Math.round(e/Du*1e3)/10;return Number.isInteger(n)?`${n}%`:`${n.toFixed(1)}%`};return["common","rare","epic","legendary"].filter(e=>i[e]).map(e=>`${bi[e].label} ${t(i[e])}`).join(" · ")}const Qc="dragon-survivor.sound";class Rf{constructor(){this.enabled=!0,this.ctx=null,this.master=null,this.noiseBuf=null,this.lastTick=0,this.adPaused=!1;try{localStorage.getItem(Qc)==="off"&&(this.enabled=!1)}catch{}}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return!1;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.enabled?.9:0,this.master.connect(this.ctx.destination),this.noiseBuf=this._noiseBuffer()}return this.ctx.state==="suspended"&&this.ctx.resume(),!0}setEnabled(t){this.enabled=!!t,this.master&&(this.master.gain.cancelScheduledValues(this.ctx.currentTime),this.master.gain.setTargetAtTime(this.enabled?.9:0,this.ctx.currentTime,.02));try{localStorage.setItem(Qc,this.enabled?"on":"off")}catch{}}toggle(){return this.setEnabled(!this.enabled),this.enabled}get ready(){return!!this.ctx&&this.ctx.state==="running"&&this.enabled}pauseForAd(){if(this.adPaused=!0,this.ctx&&this.ctx.state==="running")try{this.ctx.suspend()}catch{}}resumeFromAd(){if(this.adPaused=!1,this.ctx&&this.ctx.state==="suspended")try{this.ctx.resume()}catch{}}_noiseBuffer(){const t=Math.floor(this.ctx.sampleRate*1.2),e=this.ctx.createBuffer(1,t,this.ctx.sampleRate),n=e.getChannelData(0);for(let s=0;s<t;s++)n[s]=Math.random()*2-1;return e}_tone({freq:t,to:e,dur:n=.18,type:s="sine",vol:r=.18,at:a=0,attack:o=.006}){if(!this.ready)return;const l=this.ctx.currentTime+a,c=this.ctx.createOscillator(),h=this.ctx.createGain();c.type=s,c.frequency.setValueAtTime(t,l),e&&c.frequency.exponentialRampToValueAtTime(Math.max(20,e),l+n),h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(r,l+o),h.gain.exponentialRampToValueAtTime(1e-4,l+n),c.connect(h).connect(this.master),c.start(l),c.stop(l+n+.02)}_noise({dur:t=.5,vol:e=.25,at:n=0,from:s=6e3,to:r=200,type:a="lowpass",q:o=1}){if(!this.ready||!this.noiseBuf)return;const l=this.ctx.currentTime+n,c=this.ctx.createBufferSource();c.buffer=this.noiseBuf;const h=this.ctx.createBiquadFilter();h.type=a,h.Q.value=o,h.frequency.setValueAtTime(s,l),h.frequency.exponentialRampToValueAtTime(Math.max(60,r),l+t);const f=this.ctx.createGain();f.gain.setValueAtTime(1e-4,l),f.gain.exponentialRampToValueAtTime(e,l+.01),f.gain.exponentialRampToValueAtTime(1e-4,l+t),c.connect(h).connect(f).connect(this.master),c.start(l),c.stop(l+t+.02)}tick(t=1){if(!this.ready)return;const e=this.ctx.currentTime;if(e-this.lastTick<.022)return;this.lastTick=e;const n=Math.max(0,Math.min(1,t));this._tone({freq:620+520*n,to:430+260*n,dur:.055,type:"triangle",vol:.055}),this._tone({freq:1800+900*n,dur:.02,type:"square",vol:.012})}click(){this.ready&&this._tone({freq:660,to:990,dur:.07,type:"triangle",vol:.06})}crack(t=1){if(!this.ready)return;const e=Math.max(.1,Math.min(1,t));this._noise({dur:.07+.1*e,vol:.05+.16*e,from:9e3,to:1800,type:"highpass",q:2}),this._tone({freq:150-30*e,to:55,dur:.1+.06*e,type:"square",vol:.04+.05*e})}burst(t=1){if(!this.ready)return;this._noise({dur:.5,vol:.24,from:7e3,to:250,type:"lowpass",q:.8}),this._tone({freq:180,to:46,dur:.4,type:"sine",vol:.3}),this._tone({freq:90,to:40,dur:.55,type:"triangle",vol:.18,at:.02}),[523.25,659.25,783.99,1046.5,1318.5,1567.98].slice(0,3+t).forEach((n,s)=>this._tone({freq:n,dur:.34,type:"triangle",vol:.1,at:.1+s*.07})),this._noise({dur:.9,vol:.07,at:.2,from:12e3,to:5e3,type:"highpass"})}reveal(t=0){if(!this.ready)return;if(t<=0){this._tone({freq:523.25,dur:.22,type:"sine",vol:.16}),this._tone({freq:783.99,dur:.34,type:"sine",vol:.13,at:.09});return}if(t===1){[523.25,659.25,783.99,1046.5].forEach((n,s)=>this._tone({freq:n,dur:.26,type:"triangle",vol:.14,at:s*.065})),this._noise({dur:.3,vol:.05,at:.05,from:9e3,to:3e3,type:"highpass"});return}if(t===2){this._noise({dur:.55,vol:.2,at:0,from:7e3,to:300}),this._tone({freq:90,to:42,dur:.5,type:"sine",vol:.3}),[659.25,830.61,987.77,1318.5].forEach((n,s)=>this._tone({freq:n,dur:.3,type:"sawtooth",vol:.075,at:.05+s*.07})),this._tone({freq:1567.98,dur:.6,type:"sine",vol:.1,at:.36});return}this._noise({dur:.9,vol:.28,at:0,from:9e3,to:200}),this._tone({freq:70,to:30,dur:.9,type:"sine",vol:.4});const e=[523.25,659.25,783.99,1046.5,1318.5,1567.98,2093];e.forEach((n,s)=>this._tone({freq:n,dur:.42,type:"triangle",vol:.12,at:.06+s*.062})),e.forEach((n,s)=>this._tone({freq:n*2,dur:.5,type:"sine",vol:.05,at:.2+s*.062})),this._tone({freq:2093,dur:1.1,type:"sine",vol:.1,at:.55}),this._tone({freq:2637,dur:1.1,type:"sine",vol:.07,at:.66}),this._noise({dur:1.2,vol:.07,at:.5,from:12e3,to:6e3,type:"highpass"})}shoot(t="white"){if(!this.ready)return;const e=this.ctx.currentTime;if(this._lastShot&&e-this._lastShot<.045)return;this._lastShot=e;const n={fire:[420,180,"sawtooth",.05],ice:[880,1320,"triangle",.045],thunder:[1200,2400,"square",.03],forest:[520,760,"sine",.045],gold:[220,110,"sawtooth",.05],diamond:[1600,2600,"triangle",.035],white:[760,1180,"sine",.04],spotted:[640,980,"triangle",.04]},[s,r,a,o]=n[t]||n.white;this._tone({freq:s,to:r,dur:.09,type:a,vol:o})}skill(t="white"){if(!this.ready)return;const e={fire:180,ice:720,thunder:900,forest:420,gold:140,diamond:1400,white:620,spotted:520}[t]||460;this._noise({dur:.36,vol:.07,from:5e3,to:900,type:"lowpass",q:.9}),this._tone({freq:e,to:e*2.2,dur:.3,type:"triangle",vol:.1}),this._tone({freq:e*.5,to:e,dur:.35,type:"sine",vol:.08,at:.02})}zap(){this.ready&&(this._noise({dur:.18,vol:.1,from:11e3,to:3e3,type:"highpass",q:3}),this._tone({freq:2200,to:600,dur:.16,type:"sawtooth",vol:.05}))}kill(){if(!this.ready)return;const t=this.ctx.currentTime;this._lastKill&&t-this._lastKill<.06||(this._lastKill=t,this._tone({freq:240,to:90,dur:.08,type:"square",vol:.03}))}hurt(){this.ready&&(this._noise({dur:.24,vol:.13,from:1800,to:200,type:"lowpass",q:1.2}),this._tone({freq:140,to:60,dur:.26,type:"sawtooth",vol:.12}))}pickup(){if(!this.ready)return;const t=this.ctx.currentTime;this._lastPick&&t-this._lastPick<.07||(this._lastPick=t,this._tone({freq:1180,to:1720,dur:.06,type:"sine",vol:.03}))}levelup(){this.ready&&([523.25,659.25,783.99,1046.5,1318.5].forEach((t,e)=>this._tone({freq:t,dur:.3,type:"triangle",vol:.11,at:e*.06})),this._noise({dur:.5,vol:.05,from:9e3,to:4e3,type:"highpass"}))}upgrade(){this.ready&&[680,880,1180].forEach((t,e)=>this._tone({freq:t,dur:.16,type:"triangle",vol:.08,at:e*.05}))}boss(){this.ready&&(this._tone({freq:70,to:42,dur:1.1,type:"sawtooth",vol:.18}),this._tone({freq:105,to:62,dur:1,type:"square",vol:.07,at:.05}),this._noise({dur:1.2,vol:.06,from:900,to:120,type:"lowpass",q:1}))}battleStart(){this.ready&&[392,523.25,659.25].forEach((t,e)=>this._tone({freq:t,dur:.32,type:"triangle",vol:.09,at:e*.07}))}victory(){if(!this.ready)return;[523.25,659.25,783.99,1046.5,1318.5,1567.98,2093].forEach((e,n)=>this._tone({freq:e,dur:.4,type:"triangle",vol:.12,at:n*.09})),this._noise({dur:1.1,vol:.06,at:.2,from:12e3,to:6e3,type:"highpass"})}defeat(){this.ready&&([392,349.23,293.66,220].forEach((t,e)=>this._tone({freq:t,dur:.42,type:"triangle",vol:.1,at:e*.13})),this._tone({freq:110,to:55,dur:.9,type:"sine",vol:.12,at:.3}))}}const ji=(i,t,e)=>i<t?t:i>e?e:i,Pf=i=>1-Math.pow(1-i,3.2);class Lf{constructor({el:t,track:e,frame:n,onTick:s}){for(this.el=t,this.track=e,this.frame=n,this.onTick=s||(()=>{}),this.items=[],this.cards=new Map,this.p=0,this.cardW=220,this.cardH=272,this.pitch=202,this.spinning=!1,this.winIndex=-1;this.items.length<60;)this.items.push(Jc());this.render(this.p),this._measure(),this.render(this.p),window.addEventListener("resize",()=>{this._measure(),this.render(this.p)})}_measure(){const t=this.cards.get(Math.round(this.p))||this.cards.values().next().value;if(!t)return;const e=t.offsetWidth,n=t.offsetHeight;e>0&&(this.cardW=e,this.cardH=n,this.pitch=e*.8)}_fill(t){for(;this.items.length<=t;)this.items.push(Jc())}_makeCard(t){const e=document.createElement("div");return e.className="card",e.dataset.index=String(t),e.innerHTML='<div class="card-art"><img alt="" draggable="false" decoding="async" /></div><div class="card-veil"></div><div class="card-name"></div>',this.track.appendChild(e),this._paintCard(e,this.items[t]),e}_paintCard(t,e){var r;const n=Hi[e]||Hi.white;t.dataset.egg=e,t.dataset.rarity=n.rarity,t.dataset.rank=String((r={common:0,rare:1,epic:2,legendary:3}[n.rarity])!=null?r:0);const s=t.querySelector("img");s.getAttribute("src")!==n.img&&(s.src=n.img,s.alt=n.name),t.querySelector(".card-name").textContent=n.name}render(t){const e=Math.floor(t)-5,n=Math.ceil(t)+5;for(const[s,r]of this.cards)(s<e-1||s>n+1)&&(r.remove(),this.cards.delete(s));for(let s=e;s<=n;s++){let r=this.cards.get(s);r?r.dataset.egg!==this.items[s]&&this._paintCard(r,this.items[s]):(r=this._makeCard(s),this.cards.set(s,r));const a=s-t,o=ji(a,-5,5),l=ji(-o*30,-66,66),c=a*this.pitch,h=-Math.abs(o)*this.cardW*.72,f=1/(1+Math.abs(o)*.05),d=ji(1-Math.abs(o)*.24,.05,1);r.style.transform=`translate3d(${c.toFixed(1)}px, 0, ${h.toFixed(1)}px) rotateY(${l.toFixed(1)}deg) scale(${f.toFixed(3)})`,r.style.opacity=d.toFixed(3),r.style.zIndex=String(400-Math.round(Math.abs(o)*10)),r.classList.toggle("is-center",Math.abs(a)<.5),r.classList.toggle("is-win",s===this.winIndex&&Math.abs(a)<.5),r.querySelector(".card-veil").style.opacity=ji(Math.abs(o)*.38,0,.86).toFixed(3)}}spinTo(t,{duration:e=4200,distance:n=38}={}){if(this.spinning)return Promise.resolve(null);this.spinning=!0,this.el.classList.add("spinning");const s=this.p,r=Math.round(s+n);return this._fill(r+12),this.items[r]=t,this.winIndex=-1,new Promise(a=>{const o=performance.now();let l=Math.round(s);const c=h=>{const f=ji((h-o)/e,0,1);let d=s+(r-s)*Pf(f);if(f>.8){const m=(f-.8)/.2;d+=Math.sin(m*Math.PI*2.6)*(1-m)*(1-m)*.45}this.p=d,this.render(d);const u=Math.round(d);if(u!==l){l=u;const m=ji((r-d)/10,0,1);this.onTick(m,Math.max(0,r-d))}f<1?requestAnimationFrame(c):(this.p=r,this.winIndex=r,this.render(r),this.spinning=!1,this.el.classList.remove("spinning"),a(this.items[r]))};requestAnimationFrame(c)})}setFrameColor(t,e){this.el.style.setProperty("--rar",t),this.el.style.setProperty("--rar-glow",e||t)}centerRect(){return this.frame.getBoundingClientRect()}}const Ls=[{id:"bg",ko:"배경",parts:[{id:"ivory",name:"상아빛 배경",element:"white",rarity:"common",img:"parts/bg/ivory.webp",thumb:"parts/thumb/bg/ivory.webp"},{id:"spotted",name:"점박이 배경",element:"spotted",rarity:"common",img:"parts/bg/spotted.webp",thumb:"parts/thumb/bg/spotted.webp"},{id:"moss",name:"이끼빛 배경",element:"forest",rarity:"common",img:"parts/bg/moss.webp",thumb:"parts/thumb/bg/moss.webp"},{id:"sandstone",name:"사암빛 배경",element:"white",rarity:"common",img:"parts/bg/sandstone.webp",thumb:"parts/thumb/bg/sandstone.webp"},{id:"magma",name:"용암 배경",element:"fire",rarity:"rare",img:"parts/bg/magma.webp",thumb:"parts/thumb/bg/magma.webp"},{id:"frost",name:"빙하 배경",element:"ice",rarity:"rare",img:"parts/bg/frost.webp",thumb:"parts/thumb/bg/frost.webp"},{id:"pearl",name:"진주 배경",element:"ice",rarity:"rare",img:"parts/bg/pearl.webp",thumb:"parts/thumb/bg/pearl.webp"},{id:"storm",name:"뇌광 배경",element:"thunder",rarity:"epic",img:"parts/bg/storm.webp",thumb:"parts/thumb/bg/storm.webp"},{id:"gilded",name:"황금 배경",element:"gold",rarity:"epic",img:"parts/bg/gilded.webp",thumb:"parts/thumb/bg/gilded.webp"},{id:"tempest",name:"폭풍 배경",element:"thunder",rarity:"epic",img:"parts/bg/tempest.webp",thumb:"parts/thumb/bg/tempest.webp"},{id:"prism",name:"다이아 배경",element:"diamond",rarity:"legendary",img:"parts/bg/prism.webp",thumb:"parts/thumb/bg/prism.webp"},{id:"opal",name:"오팔 배경",element:"diamond",rarity:"legendary",img:"parts/bg/opal.webp",thumb:"parts/thumb/bg/opal.webp"}]},{id:"wings",ko:"날개",parts:[{id:"ivory",name:"상아빛 날개",element:"white",rarity:"common",img:"parts/wings/ivory.webp",thumb:"parts/thumb/wings/ivory.webp"},{id:"spotted",name:"점박이 날개",element:"spotted",rarity:"common",img:"parts/wings/spotted.webp",thumb:"parts/thumb/wings/spotted.webp"},{id:"moss",name:"이끼빛 날개",element:"forest",rarity:"common",img:"parts/wings/moss.webp",thumb:"parts/thumb/wings/moss.webp"},{id:"sandstone",name:"사암빛 날개",element:"white",rarity:"common",img:"parts/wings/sandstone.webp",thumb:"parts/thumb/wings/sandstone.webp"},{id:"magma",name:"용암 날개",element:"fire",rarity:"rare",img:"parts/wings/magma.webp",thumb:"parts/thumb/wings/magma.webp"},{id:"frost",name:"빙하 날개",element:"ice",rarity:"rare",img:"parts/wings/frost.webp",thumb:"parts/thumb/wings/frost.webp"},{id:"pearl",name:"진주 날개",element:"ice",rarity:"rare",img:"parts/wings/pearl.webp",thumb:"parts/thumb/wings/pearl.webp"},{id:"storm",name:"뇌광 날개",element:"thunder",rarity:"epic",img:"parts/wings/storm.webp",thumb:"parts/thumb/wings/storm.webp"},{id:"gilded",name:"황금 날개",element:"gold",rarity:"epic",img:"parts/wings/gilded.webp",thumb:"parts/thumb/wings/gilded.webp"},{id:"tempest",name:"폭풍 날개",element:"thunder",rarity:"epic",img:"parts/wings/tempest.webp",thumb:"parts/thumb/wings/tempest.webp"},{id:"prism",name:"다이아 날개",element:"diamond",rarity:"legendary",img:"parts/wings/prism.webp",thumb:"parts/thumb/wings/prism.webp"},{id:"opal",name:"오팔 날개",element:"diamond",rarity:"legendary",img:"parts/wings/opal.webp",thumb:"parts/thumb/wings/opal.webp"}]},{id:"body",ko:"몸",parts:[{id:"ivory",name:"상아빛 비늘",element:"white",rarity:"common",img:"parts/body/ivory.webp",thumb:"parts/thumb/body/ivory.webp"},{id:"spotted",name:"점박이 비늘",element:"spotted",rarity:"common",img:"parts/body/spotted.webp",thumb:"parts/thumb/body/spotted.webp"},{id:"moss",name:"이끼빛 비늘",element:"forest",rarity:"common",img:"parts/body/moss.webp",thumb:"parts/thumb/body/moss.webp"},{id:"sandstone",name:"사암빛 비늘",element:"white",rarity:"common",img:"parts/body/sandstone.webp",thumb:"parts/thumb/body/sandstone.webp"},{id:"magma",name:"용암 비늘",element:"fire",rarity:"rare",img:"parts/body/magma.webp",thumb:"parts/thumb/body/magma.webp"},{id:"frost",name:"빙하 비늘",element:"ice",rarity:"rare",img:"parts/body/frost.webp",thumb:"parts/thumb/body/frost.webp"},{id:"pearl",name:"진주 비늘",element:"ice",rarity:"rare",img:"parts/body/pearl.webp",thumb:"parts/thumb/body/pearl.webp"},{id:"storm",name:"뇌광 비늘",element:"thunder",rarity:"epic",img:"parts/body/storm.webp",thumb:"parts/thumb/body/storm.webp"},{id:"gilded",name:"황금 비늘",element:"gold",rarity:"epic",img:"parts/body/gilded.webp",thumb:"parts/thumb/body/gilded.webp"},{id:"tempest",name:"폭풍 비늘",element:"thunder",rarity:"epic",img:"parts/body/tempest.webp",thumb:"parts/thumb/body/tempest.webp"},{id:"prism",name:"다이아 비늘",element:"diamond",rarity:"legendary",img:"parts/body/prism.webp",thumb:"parts/thumb/body/prism.webp"},{id:"opal",name:"오팔 비늘",element:"diamond",rarity:"legendary",img:"parts/body/opal.webp",thumb:"parts/thumb/body/opal.webp"}]},{id:"eyes",ko:"눈",parts:[{id:"ivory",name:"상아빛 눈",element:"white",rarity:"common",img:"parts/eyes/ivory.webp",thumb:"parts/thumb/eyes/ivory.webp"},{id:"spotted",name:"점박이 눈",element:"spotted",rarity:"common",img:"parts/eyes/spotted.webp",thumb:"parts/thumb/eyes/spotted.webp"},{id:"moss",name:"이끼빛 눈",element:"forest",rarity:"common",img:"parts/eyes/moss.webp",thumb:"parts/thumb/eyes/moss.webp"},{id:"sandstone",name:"사암빛 눈",element:"white",rarity:"common",img:"parts/eyes/sandstone.webp",thumb:"parts/thumb/eyes/sandstone.webp"},{id:"magma",name:"용암 눈",element:"fire",rarity:"rare",img:"parts/eyes/magma.webp",thumb:"parts/thumb/eyes/magma.webp"},{id:"frost",name:"빙하 눈",element:"ice",rarity:"rare",img:"parts/eyes/frost.webp",thumb:"parts/thumb/eyes/frost.webp"},{id:"pearl",name:"진주 눈",element:"ice",rarity:"rare",img:"parts/eyes/pearl.webp",thumb:"parts/thumb/eyes/pearl.webp"},{id:"storm",name:"뇌광 눈",element:"thunder",rarity:"epic",img:"parts/eyes/storm.webp",thumb:"parts/thumb/eyes/storm.webp"},{id:"gilded",name:"황금 눈",element:"gold",rarity:"epic",img:"parts/eyes/gilded.webp",thumb:"parts/thumb/eyes/gilded.webp"},{id:"tempest",name:"폭풍 눈",element:"thunder",rarity:"epic",img:"parts/eyes/tempest.webp",thumb:"parts/thumb/eyes/tempest.webp"},{id:"prism",name:"다이아 눈",element:"diamond",rarity:"legendary",img:"parts/eyes/prism.webp",thumb:"parts/thumb/eyes/prism.webp"},{id:"opal",name:"오팔 눈",element:"diamond",rarity:"legendary",img:"parts/eyes/opal.webp",thumb:"parts/thumb/eyes/opal.webp"}]},{id:"horns",ko:"뿔",parts:[{id:"ivory",name:"상아빛 뿔",element:"white",rarity:"common",img:"parts/horns/ivory.webp",thumb:"parts/thumb/horns/ivory.webp"},{id:"spotted",name:"점박이 뿔",element:"spotted",rarity:"common",img:"parts/horns/spotted.webp",thumb:"parts/thumb/horns/spotted.webp"},{id:"moss",name:"이끼빛 뿔",element:"forest",rarity:"common",img:"parts/horns/moss.webp",thumb:"parts/thumb/horns/moss.webp"},{id:"sandstone",name:"사암빛 뿔",element:"white",rarity:"common",img:"parts/horns/sandstone.webp",thumb:"parts/thumb/horns/sandstone.webp"},{id:"magma",name:"용암 뿔",element:"fire",rarity:"rare",img:"parts/horns/magma.webp",thumb:"parts/thumb/horns/magma.webp"},{id:"frost",name:"빙하 뿔",element:"ice",rarity:"rare",img:"parts/horns/frost.webp",thumb:"parts/thumb/horns/frost.webp"},{id:"pearl",name:"진주 뿔",element:"ice",rarity:"rare",img:"parts/horns/pearl.webp",thumb:"parts/thumb/horns/pearl.webp"},{id:"storm",name:"뇌광 뿔",element:"thunder",rarity:"epic",img:"parts/horns/storm.webp",thumb:"parts/thumb/horns/storm.webp"},{id:"gilded",name:"황금 뿔",element:"gold",rarity:"epic",img:"parts/horns/gilded.webp",thumb:"parts/thumb/horns/gilded.webp"},{id:"tempest",name:"폭풍 뿔",element:"thunder",rarity:"epic",img:"parts/horns/tempest.webp",thumb:"parts/thumb/horns/tempest.webp"},{id:"prism",name:"다이아 뿔",element:"diamond",rarity:"legendary",img:"parts/horns/prism.webp",thumb:"parts/thumb/horns/prism.webp"},{id:"opal",name:"오팔 뿔",element:"diamond",rarity:"legendary",img:"parts/horns/opal.webp",thumb:"parts/thumb/horns/opal.webp"}]},{id:"acc",ko:"장식",parts:[{id:"ivory",name:"상아빛 목걸이",element:"white",rarity:"common",img:"parts/acc/ivory.webp",thumb:"parts/thumb/acc/ivory.webp"},{id:"spotted",name:"점박이 목걸이",element:"spotted",rarity:"common",img:"parts/acc/spotted.webp",thumb:"parts/thumb/acc/spotted.webp"},{id:"moss",name:"이끼빛 목걸이",element:"forest",rarity:"common",img:"parts/acc/moss.webp",thumb:"parts/thumb/acc/moss.webp"},{id:"sandstone",name:"사암빛 목걸이",element:"white",rarity:"common",img:"parts/acc/sandstone.webp",thumb:"parts/thumb/acc/sandstone.webp"},{id:"magma",name:"용암 목걸이",element:"fire",rarity:"rare",img:"parts/acc/magma.webp",thumb:"parts/thumb/acc/magma.webp"},{id:"frost",name:"빙하 목걸이",element:"ice",rarity:"rare",img:"parts/acc/frost.webp",thumb:"parts/thumb/acc/frost.webp"},{id:"pearl",name:"진주 목걸이",element:"ice",rarity:"rare",img:"parts/acc/pearl.webp",thumb:"parts/thumb/acc/pearl.webp"},{id:"storm",name:"뇌광 목걸이",element:"thunder",rarity:"epic",img:"parts/acc/storm.webp",thumb:"parts/thumb/acc/storm.webp"},{id:"gilded",name:"황금 목걸이",element:"gold",rarity:"epic",img:"parts/acc/gilded.webp",thumb:"parts/thumb/acc/gilded.webp"},{id:"tempest",name:"폭풍 목걸이",element:"thunder",rarity:"epic",img:"parts/acc/tempest.webp",thumb:"parts/thumb/acc/tempest.webp"},{id:"prism",name:"다이아 목걸이",element:"diamond",rarity:"legendary",img:"parts/acc/prism.webp",thumb:"parts/thumb/acc/prism.webp"},{id:"opal",name:"오팔 목걸이",element:"diamond",rarity:"legendary",img:"parts/acc/opal.webp",thumb:"parts/thumb/acc/opal.webp"}]}],Gn=Object.fromEntries(Ls.flatMap(i=>i.parts.map(t=>[`${i.id}:${t.id}`,t]))),If=.8,Df={white:["white","spotted"],spotted:["spotted","white","forest"],forest:["forest","spotted"],fire:["fire","gold"],ice:["ice","white"],thunder:["thunder","gold"],golden:["gold","fire"],gold:["gold","fire"],diamond:["diamond","thunder"]},lo={white:{ko:"하양",adj:"상아빛",color:"#FFF0D2",glow:"rgba(255,232,184,.6)",icon:"🤍"},spotted:{ko:"점박이",adj:"점무늬",color:"#A8EFDA",glow:"rgba(140,255,224,.55)",icon:"🩵"},forest:{ko:"숲",adj:"이끼빛",color:"#A6D37E",glow:"rgba(155,255,122,.55)",icon:"🌿"},fire:{ko:"불꽃",adj:"화염",color:"#FF9251",glow:"rgba(255,122,49,.65)",icon:"🔥"},ice:{ko:"얼음",adj:"서리",color:"#A6E4FF",glow:"rgba(122,230,255,.6)",icon:"❄️"},thunder:{ko:"번개",adj:"뇌광",color:"#BB8CFF",glow:"rgba(196,155,255,.6)",icon:"⚡"},gold:{ko:"황금",adj:"황금",color:"#FFD35C",glow:"rgba(255,198,58,.6)",icon:"👑"},golden:{ko:"황금",adj:"황금",color:"#FFD35C",glow:"rgba(255,198,58,.6)",icon:"👑"},diamond:{ko:"다이아",adj:"다이아",color:"#DFF3FF",glow:"rgba(198,245,255,.7)",icon:"💎"}},jc={common:50,rare:30,epic:15,legendary:5},el={common:0,rare:1,epic:2,legendary:3},Nf=["common","rare","epic","legendary"],Uf=Object.fromEntries(Ls.map(i=>[i.id,i.parts]));function Uu(i,t){return(Df[t]||[t]).includes(i)}function Ff(i,t){const e=i.reduce((s,r)=>s+jc[r.rarity],0);let n=t()*e;for(const s of i)if(n-=jc[s.rarity],n<0)return s;return i[i.length-1]}function Of(i,t,e=Math.random){const n=Uf[i],s=e()<If;let r=n.filter(a=>Uu(a.element,t)===s);return r.length||(r=n),Ff(r,e)}function tc(i,t=Math.random){const e={};let n=0,s=0;for(const r of Ls){const a=Of(r.id,i,t);e[r.id]=a.id,n=Math.max(n,el[a.rarity]),Uu(a.element,i)&&s++}return{egg:i,parts:e,rarity:Nf[n],affinity:s/Ls.length}}function ec(i,t){return Ls.map(e=>{const n=Gn[`${e.id}:${i.parts[e.id]}`];return{layer:e.id,layerKo:e.ko,part:n,url:t+n.img,rarity:n.rarity}})}function nc(i){return bi[i.rarity]||bi.common}function oi(i){const t=Gn[`body:${i.parts.body}`];return t&&t.element||i.egg}function Is(i){return`${(lo[oi(i)]||lo[i.egg]||lo.white).adj} 드래곤`}function Bf(i){const t=ec(i,"");return t.reduce((e,n)=>el[n.rarity]>el[e.rarity]?n:e,t[0])}const co="dragon-survivor.save.v1",zr=240,th=320,eh=260,ic=[{id:"atk",name:"공격력",icon:"⚔️",unit:.06,max:25,base:80,growth:1.26,desc:i=>`모든 공격 피해 +${Math.round(i*6)}%`},{id:"aspd",name:"공격속도",icon:"💨",unit:.04,max:20,base:120,growth:1.3,desc:i=>`기본 공격 속도 +${Math.round(i*4)}%`},{id:"hp",name:"최대 체력",icon:"❤️",unit:.05,max:25,base:90,growth:1.26,desc:i=>`최대 체력 +${Math.round(i*5)}%`},{id:"move",name:"이동속도",icon:"👣",unit:.03,max:15,base:140,growth:1.3,desc:i=>`이동 속도 +${Math.round(i*3)}%`},{id:"magnet",name:"획득 범위",icon:"🧲",unit:.09,max:15,base:100,growth:1.28,desc:i=>`경험치 자석 범위 +${Math.round(i*9)}%`},{id:"gold",name:"골드 보너스",icon:"💰",unit:.05,max:20,base:130,growth:1.3,desc:i=>`골드 획득 +${Math.round(i*5)}%`}],nl=Object.fromEntries(ic.map(i=>[i.id,i]));function zf(i,t){const e=i.base*Math.pow(i.growth,t);return Math.round(e/10)*10}function kf(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const kr=(i,t)=>Math.max(0,Math.min(t,Math.floor(Number(i)||0)));class Gf{constructor(){this.gold=th,this.gems=eh,this.perms={},this.dragons=[],this.nextSerial=1,this.activeId=null,this.best={time:0,wave:1,kills:0,level:1},this.runs=0,this.wins=0,this.pulls=0,this.pending=[],this.created=0,this.load()}load(){let t=null;try{const e=localStorage.getItem(co);e&&(t=JSON.parse(e))}catch{t=null}if(t&&typeof t=="object"){this.gold=Math.max(0,Math.floor(Number(t.gold)||0)),this.gems=Math.max(0,Math.floor(Number(t.gems)||0)),this.perms={};for(const e of ic)this.perms[e.id]=kr(t.perms&&t.perms[e.id],e.max);this.dragons=Array.isArray(t.dragons)?t.dragons.filter(e=>e&&e.parts&&e.egg).slice(0,zr):[],this.nextSerial=Math.max(1,Math.floor(Number(t.nextSerial)||this.dragons.length+1)),this.activeId=t.activeId||null,this.best={...this.best,...t.best||{}},this.runs=kr(t.runs,1e9),this.wins=kr(t.wins,1e9),this.pulls=kr(t.pulls,1e9),this.pending=Array.isArray(t.pending)?t.pending.filter(e=>e&&e.uid&&e.egg):[],this.created=Number(t.created)||0}if(this.dragons.length||this.seedStarter(),!this.findDragon(this.activeId)){const e=this.dragons.reduce((n,s)=>il(s.rarity)>il(n.rarity)?s:n,this.dragons[0]);this.activeId=e?e.id:null}this.save()}save(){try{localStorage.setItem(co,JSON.stringify({v:1,gold:this.gold,gems:this.gems,perms:this.perms,dragons:this.dragons.slice(0,zr),nextSerial:this.nextSerial,activeId:this.activeId,best:this.best,runs:this.runs,wins:this.wins,pulls:this.pulls,pending:this.pending,created:this.created||Date.now()}))}catch{}}seedStarter(){const t=kf(7),e=tc("spotted",t);e.rarity="common";const n=this.addDragon(e);this.activeId=n.id}addDragon(t){const e=this.nextSerial++,n={id:`d${e.toString(36)}${Date.now().toString(36)}`,serial:e,egg:t.egg,parts:{...t.parts},rarity:t.rarity,affinity:typeof t.affinity=="number"?t.affinity:1,ts:Date.now()};return this.dragons.unshift(n),this.dragons.length>zr&&(this.dragons.length=zr),this.save(),n}findDragon(t){return this.dragons.find(e=>e.id===t)||null}activeDragon(){return this.findDragon(this.activeId)||this.dragons[0]||null}setActive(t){return this.findDragon(t)?(this.activeId=t,this.save(),this.findDragon(t)):null}addPending(t){const e=`p${Date.now().toString(36)}${Math.random().toString(36).slice(2,7)}`;return this.pending.push({uid:e,egg:t,ts:Date.now()}),this.save(),e}takePending(t=0){if(!this.pending.length)return null;const[e]=this.pending.splice(t,1);return this.save(),e||null}addGold(t){const e=Math.max(0,Math.round(Number(t)||0));return this.gold+=e,this.save(),this.gold}addGems(t){const e=Math.max(0,Math.round(Number(t)||0));return this.gems+=e,this.save(),this.gems}canAfford(t=0,e=0){return this.gold>=t&&this.gems>=e}spend(t=0,e=0){return this.canAfford(t,e)?(this.gold-=t,this.gems-=e,this.save(),!0):!1}permLevel(t){return this.perms[t]||0}permNextCost(t){const e=nl[t];return!e||this.permLevel(t)>=e.max?1/0:zf(e,this.permLevel(t))}buyPerm(t){if(!nl[t])return!1;const n=this.permNextCost(t);return!Number.isFinite(n)||this.gold<n?!1:(this.gold-=n,this.perms[t]=this.permLevel(t)+1,this.save(),!0)}recordRun({time:t=0,wave:e=1,kills:n=0,level:s=1,win:r=!1}={}){this.runs+=1,r&&(this.wins+=1),this.best.time=Math.max(this.best.time,Math.floor(t)),this.best.wave=Math.max(this.best.wave,Math.floor(e)),this.best.kills=Math.max(this.best.kills,Math.floor(n)),this.best.level=Math.max(this.best.level,Math.floor(s)),this.save()}reset(){try{localStorage.removeItem(co)}catch{}this.gold=th,this.gems=eh,this.perms={},this.dragons=[],this.nextSerial=1,this.activeId=null,this.best={time:0,wave:1,kills:0,level:1},this.runs=0,this.wins=0,this.pulls=0,this.pending=[],this.seedStarter(),this.save()}}function il(i){var t;return(t={common:0,rare:1,epic:2,legendary:3}[i])!=null?t:0}const ui=Math.PI*2,hr={fire:{ko:"불꽃",accent:"#ff7a2e",rgb:"255,132,52",hot:"255,236,176"},ice:{ko:"얼음",accent:"#8fe6ff",rgb:"150,228,255",hot:"245,253,255"},forest:{ko:"숲",accent:"#ffd85e",rgb:"255,214,112",hot:"255,248,208",leaf:"150,227,106"},thunder:{ko:"번개",accent:"#b48cff",rgb:"180,140,255",hot:"246,238,255"},gold:{ko:"황금",accent:"#ffcf4d",rgb:"255,206,80",hot:"255,247,206"},diamond:{ko:"다이아",accent:"#a9ecff",rgb:"172,236,255",hot:"255,255,255"},white:{ko:"하양",accent:"#ffe6c2",rgb:"255,232,198",hot:"255,255,255"},spotted:{ko:"점박이",accent:"#9ff5dc",rgb:"160,245,222",hot:"255,255,255"}};function Ai(i,t){const e=document.createElement("canvas");return e.width=Math.max(1,Math.round(i)),e.height=Math.max(1,Math.round(t)),e}function Hf(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function sc(i){let t=2166136261;for(let e=0;e<i.length;e++)t^=i.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}const ts=(i,t,e)=>i<t?t:i>e?e:i;function Fu(i,t=40){if(!i)return null;let e;try{e=i.getContext("2d",{willReadFrequently:!0}).getImageData(0,0,i.width,i.height).data}catch{return null}const n=i.width,s=i.height;let r=0,a=0,o=0;for(let l=0;l<s;l++)for(let c=0;c<n;c++)e[(l*n+c)*4+3]<t||(r+=c,a+=l,o++);return o<6?null:{x:r/o/n,y:a/o/s}}function Ou(i){const t=i.width,e=i.height;let n;try{n=i.getContext("2d",{willReadFrequently:!0}).getImageData(0,0,t,e).data}catch{return null}const s=new Float32Array(t).fill(1),r=new Float32Array(t).fill(0),a=new Float32Array(e).fill(0),o=new Float32Array(e).fill(1);let l=0,c=.5,h=1;for(let u=0;u<e;u++){const m=u/e;for(let _=0;_<t;_++){if(n[(u*t+_)*4+3]<26)continue;l++;const g=_/t;m<s[_]&&(s[_]=m),m>r[_]&&(r[_]=m),g>a[u]&&(a[u]=g),g<o[u]&&(o[u]=g),m<h&&(h=m,c=g)}}if(!l)return null;const f=[];for(let u=0;u<t;u+=2)s[u]<.94&&r[u]>0&&f.push({x:u/t,y:s[u]});const d=[];for(let u=0;u<e;u+=2)a[u]>.03&&d.push({x:a[u],y:u/e});return{crest:f,back:d,head:{x:c,y:h}}}const qs=new Map;function qi(i,t){let e=qs.get(i);if(!e)for(e=t(),qs.set(i,e);qs.size>24;)qs.delete(qs.keys().next().value);return e}function sl(i){return qi(`glow:${i}`,()=>{const e=Ai(96,96),n=e.getContext("2d"),s=n.createRadialGradient(96/2,96/2,0,96/2,96/2,96/2);return s.addColorStop(0,"rgba(255,255,255,0.95)"),s.addColorStop(.16,`rgba(${i},0.92)`),s.addColorStop(.48,`rgba(${i},0.34)`),s.addColorStop(1,`rgba(${i},0)`),n.fillStyle=s,n.fillRect(0,0,96,96),e})}function Bu(i){return qi(`dot:${i}`,()=>{const e=Ai(64,64),n=e.getContext("2d"),s=n.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);return s.addColorStop(0,`rgba(${i},0.95)`),s.addColorStop(.4,`rgba(${i},0.55)`),s.addColorStop(1,`rgba(${i},0)`),n.fillStyle=s,n.fillRect(0,0,64,64),e})}function rl(i){return qi(`star:${i}`,()=>{const e=Ai(96,96),n=e.getContext("2d"),s=96/2,r=n.createRadialGradient(s,s,0,s,s,s);r.addColorStop(0,"rgba(255,255,255,0.8)"),r.addColorStop(.22,`rgba(${i},0.32)`),r.addColorStop(1,`rgba(${i},0)`),n.fillStyle=r,n.fillRect(0,0,96,96),n.globalCompositeOperation="lighter",n.fillStyle=`rgba(${i},0.95)`,n.beginPath();for(let a=0;a<8;a++){const o=-Math.PI/2+a*Math.PI/4,l=a%2===0?s*.96:s*.16,c=s+Math.cos(o)*l,h=s+Math.sin(o)*l;a===0?n.moveTo(c,h):n.lineTo(c,h)}return n.closePath(),n.fill(),e})}function Vf(i){return qi(`shaft:${i}`,()=>{const n=Ai(192,448),s=n.getContext("2d"),r=s.createLinearGradient(0,0,192,0);r.addColorStop(0,`rgba(${i},0)`),r.addColorStop(.16,`rgba(${i},0.08)`),r.addColorStop(.3,`rgba(${i},0.3)`),r.addColorStop(.42,`rgba(${i},0.62)`),r.addColorStop(.5,`rgba(${i},0.72)`),r.addColorStop(.58,`rgba(${i},0.62)`),r.addColorStop(.7,`rgba(${i},0.3)`),r.addColorStop(.84,`rgba(${i},0.08)`),r.addColorStop(1,`rgba(${i},0)`),s.fillStyle=r,s.fillRect(0,0,192,448);const a=s.createLinearGradient(0,0,0,448);return a.addColorStop(0,"rgba(0,0,0,0.95)"),a.addColorStop(.4,"rgba(0,0,0,0.55)"),a.addColorStop(.8,"rgba(0,0,0,0.12)"),a.addColorStop(1,"rgba(0,0,0,0)"),s.globalCompositeOperation="destination-in",s.fillStyle=a,s.fillRect(0,0,192,448),s.globalCompositeOperation="source-over",n})}function Wf(i){return qi(`beam:${i}`,()=>{const n=Ai(128,320),s=n.getContext("2d"),r=s.createLinearGradient(0,0,0,320);r.addColorStop(0,`rgba(${i},0.9)`),r.addColorStop(.55,`rgba(${i},0.4)`),r.addColorStop(1,`rgba(${i},0)`),s.fillStyle=r,s.fillRect(0,0,128,320);const a=s.createLinearGradient(0,0,128,0);return a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(.34,"rgba(0,0,0,0.45)"),a.addColorStop(.5,"rgba(0,0,0,1)"),a.addColorStop(.66,"rgba(0,0,0,0.45)"),a.addColorStop(1,"rgba(0,0,0,0)"),s.globalCompositeOperation="destination-in",s.fillStyle=a,s.fillRect(0,0,128,320),n})}function zu(){return qi("snowflake",()=>{const t=Ai(64,64),e=t.getContext("2d"),n=e.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.24,"rgba(240,248,255,0.92)"),n.addColorStop(.45,"rgba(198,222,242,0.8)"),n.addColorStop(.68,"rgba(160,190,215,0.42)"),n.addColorStop(.88,"rgba(140,172,200,0.14)"),n.addColorStop(1,"rgba(130,165,195,0)"),e.fillStyle=n,e.fillRect(0,0,64,64),t})}function ku(i){return qi(`mist:${i}`,()=>{const e=Ai(256,256),n=e.getContext("2d"),s=n.createRadialGradient(256/2,256/2,0,256/2,256/2,256/2);return s.addColorStop(0,`rgba(${i},0.55)`),s.addColorStop(.45,`rgba(${i},0.26)`),s.addColorStop(1,`rgba(${i},0)`),n.fillStyle=s,n.fillRect(0,0,256,256),e})}function Xe(i,t){return i==="dot"?Bu(t):i==="snow"?zu():i==="star"?rl(t):i==="beam"?Wf(t):i==="shaft"?Vf(t):i==="mist"?ku(t):sl(t)}const Mi=new Set,Xf=3;let ho=null;function $f(i){ho||(ho=Ai(16,20));const t=ho.getContext("2d",{willReadFrequently:!0});t.clearRect(0,0,16,20);try{t.drawImage(i,0,0,16,20)}catch{return 0}const e=t.getImageData(0,0,16,20).data;let n=0;for(let s=0;s<e.length;s+=4)n+=e[s+3]*(1+s%11)+e[s];return n}class qf{constructor(t,{element:e="white",profile:n=null,seed:s=1}={}){Kc(this,"_loop",t=>{if(!this.running)return;if(!this.canvas.isConnected){this.stop();return}this.last||(this.last=t);let e=(t-this.last)/1e3;this.last=t,e>0||(e=0),e=Math.min(.05,e),this.t+=e,this.frames%30===29&&this._fit()&&this._init(),this.draw(e),this.frames++,this.raf=requestAnimationFrame(this._loop)});this.canvas=t,this.ctx=t.getContext("2d"),this.element=hr[e]||hr[e==="golden"?"gold":"white"],this.key=hr[e]?e:"white",this.profile=n,this.rand=Hf(s||1),this.reduce=!1;try{this.reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{}this.frames=0,this.t=0,this.running=!1,this.raf=0,this.last=0,this.W=0,this.H=0,this.k=1,this.parts=[],this.sparks=[],this.embers=[],this.flakes=[],this.puffs=[],this.motes=[],this.arcs=[],this.beams=[],this.mist=[],this.spawnAcc=0,this.nextBolt=.4,this._fit(),this._init()}_fit(){const t=this.canvas.getBoundingClientRect(),e=t.width||this.canvas.clientWidth||320,n=t.height||e*1.25;let s=1;try{s=Math.min(window.devicePixelRatio||1,2)}catch{s=1}const r=Math.min(s,520/Math.max(1,e)),a=Math.round(e*r),o=Math.round(n*r);if(a===this.W&&o===this.H)return!1;let l=!1;return this.W&&Math.abs(a/o-this.W/this.H)>.02&&(l=!0),this.W=a,this.H=o,this.canvas.width=a,this.canvas.height=o,this.k=Math.max(.55,a/360),l}_r(){return this.rand()}_edge(){const t=this.profile;return!t||!t.crest.length?null:t}_edgePick(t=.5){const e=this._edge();if(!e)return{x:.5,y:.4};let s=this._r()<t||!e.back.length?e.crest:e.back;if(this.key==="fire"||this.key==="thunder"||this.key==="gold"){const r=s.filter(a=>a.y<.82);r.length&&(s=r)}return s[Math.floor(this._r()*s.length)%s.length]}_init(){const t=this.W,e=this.H,n=this.k,s=()=>this._r();if(this.parts=[],this.sparks=[],this.embers=[],this.arcs=[],this.spawnAcc=0,this.nextBolt=.3+s()*.5,this.flakes=[],this.puffs=[],this.key==="ice"){const l=t*e,c=Math.round(ts(l/2400,60,170)),h=Math.round(ts(l/5200,30,76)),f=Math.round(ts(l/34e3,7,14));for(let d=0;d<c;d++)this.flakes.push(this._newSnow(0,!0));for(let d=0;d<h;d++)this.flakes.push(this._newSnow(1,!0));for(let d=0;d<f;d++)this.puffs.push(this._newSnow(2,!0))}this.motes=[];const r=this.key==="white"||this.key==="spotted"?20:26;for(let l=0;l<r;l++)this.motes.push(this._newMote(!0));if(this.beams=[],this.key==="forest")for(let l=0;l<4;l++)this.beams.push({x:t*(.55+s()*.5),y:-e*(.04+s()*.06),w:(74+s()*74)*n,len:e*(1.1+s()*.45),a:.06+s()*.05,ang:.62+(s()-.5)*.2,ph:s()*ui});this.mist=[];const a=this.key==="ice",o=a?8:3;for(let l=0;l<o;l++)this.mist.push({x:s()*t,y:e*(a?.42+s()*.6:.45+s()*.5),r:(a?92+s()*108:110+s()*120)*n,sx:a?1.9+s()*1.3:1,sy:a?.4+s()*.26:1,a:a?.07+s()*.06:.03+s()*.05,sp:(a?24+s()*32:6+s()*14)*n,ph:s()*ui})}_newSnow(t,e=!1){const n=this.W,s=this.H,r=this.k,a=()=>this._r(),o=t===0?{r:(1.6+a()*2)*r,vy:(30+a()*40)*r,vx:-(5+a()*12)*r,sway:(9+a()*16)*r,a:.42+a()*.3}:t===1?{r:(5+a()*4)*r,vy:(40+a()*50)*r,vx:-(7+a()*16)*r,sway:(12+a()*24)*r,a:.55+a()*.3}:{r:(12+a()*13)*r,vy:(54+a()*50)*r,vx:-(18+a()*26)*r,sway:(22+a()*34)*r,a:.1+a()*.08};return{tier:t,x:e?a()*n:a()*n*1.15,y:e?a()*s:-30*r-a()*s*.25,...o,sw:1.05+a()*1.9,ph:a()*ui,tw:.5+a()*1.6}}_newMote(t=!1){const e=this.W,n=this.H,s=this.k,r=this.key!=="ice"&&this.key!=="forest",a=this._edgePick(.6);return{x:t?this._r()*e:(a.x+(this._r()-.5)*.1)*e,y:t?this._r()*n:a.y*n+(this._r()-.5)*n*.1,vx:(this._r()-.5)*10*s,vy:(r?-1:1)*(8+this._r()*22)*s,r:(1.6+this._r()*3.4)*s,ph:this._r()*ui,tw:.6+this._r()*1.8}}start(){return this.running?this:((!this.W||!this.H)&&this._fit(),this.reduce?(this._prewarm(),this.draw(1/60),this.frames=1,this):(this.running=!0,this.last=0,this.raf=requestAnimationFrame(this._loop),this))}stop(){return this.running=!1,this.raf&&cancelAnimationFrame(this.raf),this.raf=0,Mi.delete(this),this}_prewarm(){for(let t=0;t<60;t++)this.t+=1/30,this._step(1/30)}_step(t){const e=this.W,n=this.H,s=this.k,r=()=>this._r();if(this.key==="fire"){for(this.spawnAcc+=t*(70+90*s);this.spawnAcc>=1;){this.spawnAcc-=1;const a=this._edgePick(.62);this.parts.push({x:a.x*e+(r()-.5)*6*s,y:a.y*n+(r()-.5)*4*s,vx:(r()-.5)*26*s,vy:-(38+r()*62)*s,life:0,ttl:.34+r()*.5,w:(10+r()*15)*s,h:(20+r()*30)*s,ph:r()*ui})}for(let a=this.parts.length-1;a>=0;a--){const o=this.parts[a];if(o.life+=t,o.life>=o.ttl){this.parts.splice(a,1);continue}o.x+=(o.vx+Math.sin(this.t*7+o.ph)*20*s)*t,o.y+=o.vy*t,o.vy*=1-1.1*t}if(r()<t*16){const a=this._edgePick(.6);a.y<.86&&this.embers.push({x:a.x*e,y:a.y*n,vx:(r()-.5)*16*s,vy:-(26+r()*46)*s,life:0,ttl:1.4+r()*1.6,r:(1.3+r()*2.2)*s,ph:r()*ui})}for(let a=this.embers.length-1;a>=0;a--){const o=this.embers[a];if(o.life+=t,o.life>=o.ttl){this.embers.splice(a,1);continue}o.x+=(o.vx+Math.sin(this.t*2.4+o.ph)*12*s)*t,o.y+=o.vy*t}}if(this.key==="ice"){const a=Math.sin(this.t*.42)*.62+Math.sin(this.t*1.17+.8)*.38,o=l=>{const c=(l.tier===0?30:l.tier===1?22:15)*s*a;l.x+=(l.vx+c+Math.sin(this.t*l.sw+l.ph)*l.sway)*t,l.y+=l.vy*t};for(const l of this.flakes){o(l);const c=l.r*4+26*s;if(l.y>n+c||l.x<-c||l.x>e+c){const h=this._newSnow(l.tier,!1);l.x=h.x,l.y=-c,l.vx=h.vx,l.vy=h.vy,l.sway=h.sway,l.r=h.r,l.a=h.a,l.sw=h.sw,l.ph=h.ph,l.tw=h.tw}}for(const l of this.puffs){o(l);const c=l.r*3+40*s;if(l.y>n+c||l.x<-c||l.x>e+c){const h=this._newSnow(2,!1);l.x=h.x,l.y=-c,l.vx=h.vx,l.vy=h.vy,l.sway=h.sway,l.r=h.r,l.a=h.a,l.sw=h.sw,l.ph=h.ph}}}if(this.key==="thunder"){if(this.nextBolt-=t,this.nextBolt<=0){this.nextBolt=.24+r()*.85;for(let a=0;a<(r()<.35?2:1);a++){const o=this._edgePick(.5),l={x:o.x*e,y:o.y*n},c=-1.1+r()*2.2,h=[l];let{x:f,y:d}=l;const u=6+Math.floor(r()*5);for(let m=0;m<u;m++){const _=(5+r()*9)*s,p=c+(r()-.5)*1.9;f+=Math.cos(p)*_,d+=Math.sin(p)*_*.85+_*.25,h.push({x:f,y:d})}this.arcs.push({pts:h,life:0,ttl:.16+r()*.2,flick:r()*ui});for(let m=0;m<6;m++){const _=r()*ui,p=(50+r()*150)*s;this.sparks.push({x:f,y:d,vx:Math.cos(_)*p,vy:Math.sin(_)*p,life:0,ttl:.24+r()*.36,r:(.8+r()*1.6)*s})}}}for(let a=this.arcs.length-1;a>=0;a--)this.arcs[a].life+=t,this.arcs[a].life>=this.arcs[a].ttl&&this.arcs.splice(a,1);for(let a=this.sparks.length-1;a>=0;a--){const o=this.sparks[a];if(o.life+=t,o.life>=o.ttl){this.sparks.splice(a,1);continue}o.x+=o.vx*t,o.y+=o.vy*t,o.vx*=1-2.4*t,o.vy*=1-2.4*t}}if(this.key==="diamond"){if(r()<t*5.2){const a=this._edgePick(.55);this.arcs.push({x:a.x*e+(r()-.5)*26*s,y:a.y*n+(r()-.5)*26*s,s:(3+r()*7)*s,life:0,ttl:.34+r()*.42,hue:r()*360,rot:r()*.5})}for(let a=this.arcs.length-1;a>=0;a--)this.arcs[a].life+=t,this.arcs[a].life>=this.arcs[a].ttl&&this.arcs.splice(a,1)}if(this.key==="gold"){if(r()<t*3.2){const a=this._edgePick(.6);this.arcs.push({x:a.x*e+(r()-.5)*40*s,y:a.y*n+(r()-.5)*30*s,s:(6+r()*16)*s,life:0,ttl:.5+r()*.7})}for(let a=this.arcs.length-1;a>=0;a--)this.arcs[a].life+=t,this.arcs[a].life>=this.arcs[a].ttl&&this.arcs.splice(a,1)}for(const a of this.motes)if(a.x+=(a.vx+Math.sin(this.t*.9+a.ph)*7*s)*t,a.y+=a.vy*t,a.y<-20*s||a.y>n+20*s||a.x<-20*s||a.x>e+20*s){const o=this._newMote(!1);a.x=o.x,a.y=this.key==="ice"?-8*s:o.y,a.vx=o.vx,a.vy=o.vy,a.r=o.r,a.ph=o.ph,a.tw=o.tw}for(const a of this.mist)a.x+=a.sp*t,a.x-a.r*(a.sx||1)>e&&(a.x=-a.r*(a.sx||1))}draw(t){this._step(t);const e=this.ctx,n=this.W,s=this.H,r=this.k,a=this.element;e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.globalCompositeOperation="source-over",e.clearRect(0,0,n,s),e.imageSmoothingQuality="high";const o=sl(a.rgb),l=Bu(a.rgb),c=sl(a.hot),h=this._edge();if(h){const f=Math.max(1,Math.floor(h.crest.length/16));e.globalCompositeOperation="lighter";for(let d=0;d<h.crest.length;d+=f){const u=h.crest[d],m=d*.7,_=(this.key==="fire"?.16:.1)+(this.key==="fire"?.09:.05)*Math.sin(this.t*3.4+m)+.03*Math.sin(this.t*8.1+m*1.7);e.globalAlpha=Math.max(0,_);const p=(this.key==="fire"?34:26)*r;e.drawImage(o,u.x*n-p,u.y*s-p,p*2,p*2)}}if(this.key==="fire"?this._paintFire(e,o,c,r):this.key==="ice"?this._paintIce(e,l,r):this.key==="forest"?this._paintForest(e,l,r):this.key==="thunder"?this._paintThunder(e,o,c,r):this.key==="gold"?this._paintGold(e,o,l,r):this.key==="diamond"?this._paintDiamond(e,o,r):this._paintMist(e,l,r),this.key!=="fire"&&this.key!=="forest"){e.globalCompositeOperation="source-over";const f=ku(a.rgb);for(const d of this.mist){const u=d.r*(d.sx||1),m=d.r*(d.sy||1);e.globalAlpha=d.a*(.8+.2*Math.sin(this.t*.5+d.ph)),e.drawImage(f,d.x-u,d.y-m,u*2,m*2)}}e.globalAlpha=1,e.globalCompositeOperation="source-over"}_paintFire(t,e,n,s){t.globalAlpha=1,this.W;for(const r of this.parts){const a=r.life/r.ttl,o=Math.sin(Math.PI*Math.min(1,a))**.7,l=r.h*(.55+.6*(1-a)),c=r.w*(.75+.4*(1-a)),h=Math.sin(this.t*6.4+r.ph)*c*.34,f=r.x,d=r.y+l;t.globalCompositeOperation="lighter",t.globalAlpha=.5*o,t.drawImage(e,f-c*.95,d-l*1.05,c*1.9,l*1.4),t.globalCompositeOperation="source-over",t.fillStyle=`rgba(255,116,28,${.42*o})`,t.beginPath(),t.moveTo(f-c*.5,d),t.bezierCurveTo(f-c*.46,d-l*.45,f-c*.16+h*.5,d-l*.78,f+h*.7,d-l),t.bezierCurveTo(f+c*.24+h*.5,d-l*.7,f+c*.48,d-l*.34,f+c*.5,d),t.closePath(),t.fill(),t.globalCompositeOperation="lighter",t.globalAlpha=.5*o;const u=c*.42;t.drawImage(n,f-u*.5,d-l*.62,u,l*.62)}t.globalCompositeOperation="lighter";for(const r of this.embers){const a=r.life/r.ttl,o=Math.sin(Math.PI*Math.min(1,a))*(.55+.45*Math.sin(this.t*9+r.ph));t.globalAlpha=ts(o,0,1)*.85;const l=r.r*3.2;t.drawImage(e,r.x-l,r.y-l,l*2,l*2)}t.globalAlpha=1,t.globalCompositeOperation="source-over"}_paintIce(t,e,n){const s=this._faceZone(),r=zu();t.globalCompositeOperation="source-over";for(const a of this.puffs){let o=a.a*(.74+.26*Math.sin(this.t*.7+a.ph));s&&(o*=this._faceFade(a.x,a.y,s,.7)),t.globalAlpha=o;const l=a.r*2.2;t.save(),t.translate(a.x,a.y),t.rotate(-.3),t.drawImage(r,-l*.72,-l*.52,l*1.44,l*1.04),t.restore()}for(const a of this.flakes){let o=a.a*(.76+.24*Math.sin(this.t*a.tw+a.ph));a.tier===1&&s&&(o*=this._faceFade(a.x,a.y,s,.3)),t.globalAlpha=o;const l=a.r*2.4;a.tier===1?(t.save(),t.translate(a.x,a.y),t.rotate(-.3+Math.sin(this.t*.4+a.ph)*.08),t.drawImage(r,-l*.6,-l*.5,l*1.2,l),t.restore()):t.drawImage(r,a.x-l*.5,a.y-l*.5,l,l)}t.globalCompositeOperation="lighter",t.globalAlpha=.16;for(const a of this.flakes){if(a.tier!==1)continue;const o=a.r*1.7;t.drawImage(e,a.x-o*.5,a.y-o*.5,o,o)}t.globalAlpha=1,t.globalCompositeOperation="source-over"}_paintForest(t,e,n){t.globalAlpha=1;const s=this.W,r=this.H;t.globalCompositeOperation="lighter";const a=t.createRadialGradient(s*.97,-r*.1,0,s*.97,-r*.1,Math.max(s,r)*.95);a.addColorStop(0,"rgba(255,240,190,0.32)"),a.addColorStop(.3,"rgba(255,232,166,0.15)"),a.addColorStop(.66,"rgba(255,224,148,0.04)"),a.addColorStop(1,"rgba(255,216,136,0)"),t.fillStyle=a,t.fillRect(0,0,s,r);const o=Xe("shaft","255,234,176");for(const l of this.beams){const c=l.a*(.72+.28*Math.sin(this.t*.5+l.ph));t.save(),t.translate(l.x,l.y),t.rotate(l.ang+Math.sin(this.t*.35+l.ph)*.02),t.globalAlpha=c,t.drawImage(o,-l.w/2,0,l.w,l.len),t.restore()}this._carveFace(t,.6);for(const l of this.motes){const c=.35+.65*Math.abs(Math.sin(this.t*1.1+l.ph));t.globalAlpha=.42*c;const h=l.r*2.4;t.drawImage(e,l.x-h*.5,l.y-h*.5,h,h)}t.globalAlpha=1,t.globalCompositeOperation="source-over"}_faceZone(){const t=this.profile;return t?t.face?{x:t.face.x,y:t.face.y,rx:.3,ry:.24}:t.head?{x:ts(t.head.x+.03,.1,.9),y:ts(t.head.y+.14,.06,.92),rx:.3,ry:.24}:null:null}_faceFade(t,e,n,s=.7){const r=(t-n.x*this.W)/(n.rx*this.W),a=(e-n.y*this.H)/(n.ry*this.H),o=Math.min(1,Math.sqrt(r*r+a*a));return 1-s*.5*(1+Math.cos(Math.PI*o))}_carveFace(t,e=.55){const n=this._faceZone();if(!n)return;t.save(),t.globalCompositeOperation="destination-out",t.translate(n.x*this.W,n.y*this.H),t.scale(n.rx*this.W,n.ry*this.H);const s=t.createRadialGradient(0,0,0,0,0,1);s.addColorStop(0,`rgba(0,0,0,${e})`),s.addColorStop(.5,`rgba(0,0,0,${e*.72})`),s.addColorStop(.82,`rgba(0,0,0,${e*.22})`),s.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=s,t.fillRect(-1,-1,2,2),t.restore()}_paintThunder(t,e,n,s){t.globalAlpha=1;for(const r of this.arcs){const a=r.life/r.ttl,o=.62+.38*Math.abs(Math.sin(this.t*26+r.flick)),l=(1-a)**1.5*o,c=r.pts;t.globalCompositeOperation="lighter",t.lineJoin="round",t.lineCap="round",t.globalAlpha=l*.45,t.strokeStyle="rgba(150,102,255,0.9)",t.lineWidth=5.5*s,t.beginPath(),t.moveTo(c[0].x,c[0].y);for(let h=1;h<c.length;h++)t.lineTo(c[h].x,c[h].y);t.stroke(),t.globalAlpha=l,t.strokeStyle="rgba(250,246,255,0.95)",t.lineWidth=1.15*s,t.stroke()}t.globalCompositeOperation="lighter";for(const r of this.sparks){const a=r.life/r.ttl;t.globalAlpha=(1-a)*.85;const o=r.r*3;t.drawImage(n,r.x-o,r.y-o,o*2,o*2)}t.globalAlpha=1,t.globalCompositeOperation="source-over"}_paintGold(t,e,n,s){t.globalAlpha=1,this.W,this.H,t.globalCompositeOperation="lighter";for(const a of this.motes){const o=.3+.7*Math.abs(Math.sin(this.t*1.6+a.ph));t.globalAlpha=.5*o;const l=a.r*2.6;t.drawImage(n,a.x-l,a.y-l,l*2,l*2)}const r=rl("255,214,120");for(const a of this.arcs){const o=a.life/a.ttl,l=Math.sin(Math.PI*Math.min(1,o));t.globalAlpha=l*.9,t.drawImage(r,a.x-a.s,a.y-a.s,a.s*2,a.s*2)}t.globalAlpha=1,t.globalCompositeOperation="source-over"}_paintDiamond(t,e,n){t.globalAlpha=1;const s=rl("205,245,255");t.globalCompositeOperation="lighter";for(const r of this.arcs){const a=r.life/r.ttl,o=Math.sin(Math.PI*Math.min(1,a));t.save(),t.translate(r.x,r.y),t.rotate(r.rot+a*1.1);const l=r.s*(.55+.6*o);t.globalAlpha=o*.7,t.drawImage(s,-l,-l,l*2,l*2),t.restore();const c=(r.hue+a*140)%360;t.globalAlpha=o*.3,t.strokeStyle=`hsla(${c}, 100%, 86%, 0.9)`,t.lineWidth=.6*n,t.beginPath(),t.moveTo(r.x,r.y-r.s*.6),t.lineTo(r.x+r.s*.6,r.y),t.lineTo(r.x,r.y+r.s*.6),t.lineTo(r.x-r.s*.6,r.y),t.closePath(),t.stroke()}t.globalAlpha=1,t.globalCompositeOperation="source-over"}_paintMist(t,e,n){t.globalAlpha=1,t.globalCompositeOperation="source-over";for(const s of this.motes){const r=.3+.7*Math.abs(Math.sin(this.t*.9+s.ph));t.globalAlpha=.4*r;const a=s.r*2.6;t.drawImage(e,s.x-a,s.y-a,a*2,a*2)}t.globalAlpha=1}}function Yf(i,t={}){if(!i||!i.getContext)return null;if(Mi.size>=Xf){const n=Mi.values().next().value;n&&(n.stop(),Mi.delete(n))}const e=new qf(i,t);return Mi.add(e),e.start(),e}function Gs(i){for(const t of[...Mi])(!i||i.contains(t.canvas))&&(t.stop(),Mi.delete(t))}function Zf(){return[...Mi].map(i=>({element:i.key,running:i.running,frames:i.frames,reduced:i.reduce,size:[i.W,i.H],flakes:i.flakes.length,puffs:i.puffs.length,checksum:$f(i.canvas)}))}const Kf=18,En=new Map,Mr=(()=>{try{const i=document.createElement("canvas").getContext("2d");return i.filter="blur(1px)",String(i.filter).indexOf("blur")===0}catch{return!1}})();function yr(i,t){const e=document.createElement("canvas");return e.width=Math.max(1,Math.round(i)),e.height=Math.max(1,Math.round(t)),e}const Ys=new Map;function un(i,t,e){const n=`${i}@${Math.round(t)}x${Math.round(e)}`;let s=Ys.get(n);if(!s||s.width!==Math.round(t)||s.height!==Math.round(e))for(s=yr(t,e),Ys.set(n,s);Ys.size>24;)Ys.delete(Ys.keys().next().value);else s.getContext("2d").clearRect(0,0,s.width,s.height);return s}function al(i){if(En.has(i)){const e=En.get(i);return En.delete(i),En.set(i,e),e}const t=new Promise(e=>{const n=new Image;n.decoding="async",n.onload=()=>e(n),n.onerror=()=>e(null),n.src=i});for(En.set(i,t);En.size>Kf;){const e=En.keys().next().value;En.delete(e)}return t}async function rc(i,t,{small:e=!1}={}){const n=ec(i,t),s=[];for(const r of n){const a=e&&r.part.thumb?r.part.thumb:r.part.img,o=await al(t+a);if(!o)return null;s.push({slot:r.layer,img:o})}return s}function Jf(i,t){return rc(i,t).then(()=>!0)}function ol(i,t,e,n,s="blur"){const r=un(s,t,e),a=r.getContext("2d");return Mr&&(a.filter=`blur(${n}px)`),a.imageSmoothingQuality="high",a.drawImage(i,0,0,t,e),r}function ba(i,t,e,n=0,s="alpha"){const r=un(s,t,e),a=r.getContext("2d");return n&&Mr&&(a.filter=`blur(${n}px)`),a.drawImage(i,0,0,t,e),a.filter="none",a.globalCompositeOperation="source-in",a.fillStyle="#fff",a.fillRect(0,0,t,e),a.globalCompositeOperation="source-over",r}function nh(i,t,e="masked"){const n=un(e,i.width,i.height),s=n.getContext("2d");return s.drawImage(i,0,0),s.globalCompositeOperation="destination-in",s.drawImage(t,0,0),n}function Gu(i,t,e="sub"){const n=un(e,i.width,i.height),s=n.getContext("2d");return s.drawImage(i,0,0),s.globalCompositeOperation="destination-out",s.drawImage(t,0,0),n}function Qf(i){const e=yr(12,15).getContext("2d",{willReadFrequently:!0});e.drawImage(i,0,0,12,15);const n=e.getImageData(0,0,12,15).data;let s=0;for(let r=0;r<n.length;r+=4)s+=(n[r]*.3+n[r+1]*.59+n[r+2]*.11)/255;return s/(n.length/4)}let uo=null;function jf(i,t){if(!uo){const r=yr(128,128),a=r.getContext("2d"),o=a.createImageData(128,128);for(let l=0;l<o.data.length;l+=4){const c=118+Math.random()*20;o.data[l]=o.data[l+1]=o.data[l+2]=c,o.data[l+3]=255}a.putImageData(o,0,0),uo=r}const e=un("grain",i,t),n=e.getContext("2d"),s=n.createPattern(uo,"repeat");return n.fillStyle=s,n.fillRect(0,0,i,t),e}function tp(i,t,e){const n=un(e,i.width,i.height),s=n.getContext("2d");return s.drawImage(i,0,0),s.globalCompositeOperation="source-in",s.fillStyle=`rgb(${t})`,s.fillRect(0,0,n.width,n.height),s.globalCompositeOperation="source-over",n}function ep(i){let t=i>>>0||1;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function np(i,t,e,n,s,r,a){const o=hr[s]||hr.white,l=ep(r),c=Math.min(t,e)/100,h=ba(n.body,t,e,0,"auraMask");let f=null;if(a){const _=ol(h,t,e,Math.max(2,t*.022),"auraSoft");f=Gu(_,h,"auraBand"),Ss(i,tp(f,o.rgb,"auraTint"),"screen",s==="fire"?.5:.36)}const d=(()=>{const _=un("auraProf",80,100),p=_.getContext("2d",{willReadFrequently:!0});p.clearRect(0,0,80,100);for(const g of["body","horns","acc"])n[g]&&p.drawImage(n[g],0,0,80,100);return Ou(_)})(),u=(()=>{if(n.eyes){const _=un("auraFace",80,100),p=_.getContext("2d",{willReadFrequently:!0});p.clearRect(0,0,80,100),p.drawImage(n.eyes,0,0,80,100);const g=Fu(_);if(g)return{x:g.x,y:g.y,rx:.3,ry:.24}}return d&&d.head?{x:d.head.x+.03,y:Math.min(.92,d.head.y+.14),rx:.3,ry:.24}:null})(),m=(_,p,g)=>{if(!u)return 1;const x=(_-u.x*t)/(u.rx*t),y=(p-u.y*e)/(u.ry*e),M=Math.min(1,Math.sqrt(x*x+y*y));return 1-g*.5*(1+Math.cos(Math.PI*M))};if(i.save(),i.globalCompositeOperation="lighter",s==="fire"){const _=Xe("glow",o.rgb),p=Xe("glow",o.hot);if(d){const x=Math.max(1,Math.floor(d.crest.length/14));for(let y=0;y<d.crest.length;y+=x){const M=d.crest[y];if(M.y>.86)continue;const A=13*c*(.7+l()*.7),w=30*c*(.7+l()*.8);i.globalAlpha=.34+l()*.16,i.drawImage(_,M.x*t-A/2,M.y*e-w*.72,A,w)}for(let y=0;y<9;y++){const M=d.crest[Math.floor(l()*d.crest.length)];if(!M||M.y>.88)continue;const A=M.x*t,w=M.y*e+2*c,v=(2.5+l()*4)*c,S=(6+l()*10)*c,R=(l()-.5)*v*.8;i.globalAlpha=.4+l()*.25,i.fillStyle="rgba(255,124,34,1)",i.beginPath(),i.moveTo(A-v*.5,w),i.bezierCurveTo(A-v*.42,w-S*.45,A-v*.1+R,w-S*.8,A+R,w-S),i.bezierCurveTo(A+v*.2+R,w-S*.66,A+v*.44,w-S*.3,A+v*.5,w),i.closePath(),i.fill(),i.globalAlpha=.5+l()*.3,i.drawImage(p,A-v*.22,w-S*.62,v*.44,S*.58)}}const g=i.createLinearGradient(0,0,t*.75,e*.7);g.addColorStop(0,"rgba(255,150,60,0.16)"),g.addColorStop(.55,"rgba(255,110,40,0.05)"),g.addColorStop(1,"rgba(255,90,30,0)"),i.globalAlpha=1,i.fillStyle=g,i.fillRect(0,0,t,e)}else if(s==="ice"){const _=Xe("dot",o.rgb),p=Xe("snow",o.rgb),g=Xe("mist",o.rgb);i.globalCompositeOperation="source-over";for(let x=0;x<5;x++){const y=(60+l()*80)*c,M=y*(.2+l()*.16);i.globalAlpha=.05+l()*.05,i.drawImage(g,l()*t-y*.5,e*(.45+l()*.6)-M*.5,y,M)}for(let x=0;x<90;x++){const y=l(),M=y>.93,A=y>.55&&!M,w=M?(6+l()*8)*c:A?(2.2+l()*2.4)*c:(1+l()*1.6)*c,v=l()*t,S=l()*e;let R=M?.07+l()*.06:A?.34+l()*.34:.26+l()*.3;(M||A)&&(R*=m(v,S,M?.72:.4)),i.globalAlpha=R;const C=w*(M?2.6:3.1);i.drawImage(p,v-C*.5,S-C*.5,C,C)}i.globalCompositeOperation="lighter";for(let x=0;x<16;x++){const y=(1.4+l()*2)*c,M=l()*t,A=l()*e;i.globalAlpha=(.2+l()*.25)*m(M,A,.5),i.drawImage(_,M-y*1.6,A-y*1.6,y*3.2,y*3.2)}}else if(s==="forest"){const _=Xe("dot",o.rgb),p=Xe("mist","255,236,182"),g=un("auraLight",t,e),x=g.getContext("2d");x.clearRect(0,0,t,e);const y=t*.93,M=-e*.06,A=Math.max(t,e)*.95,w=x.createRadialGradient(y,M,0,y,M,A);w.addColorStop(0,"rgba(255,242,196,0.34)"),w.addColorStop(.28,"rgba(255,234,172,0.16)"),w.addColorStop(.6,"rgba(255,226,150,0.055)"),w.addColorStop(1,"rgba(255,216,132,0)"),x.fillStyle=w,x.fillRect(0,0,t,e);const v=x.createRadialGradient(t*.74,e*.05,0,t*.74,e*.05,A*.55);if(v.addColorStop(0,"rgba(255,238,178,0.1)"),v.addColorStop(.55,"rgba(255,228,150,0.04)"),v.addColorStop(1,"rgba(255,220,140,0)"),x.fillStyle=v,x.fillRect(0,0,t,e),u){x.save(),x.globalCompositeOperation="destination-out",x.translate(u.x*t,u.y*e),x.scale(u.rx*t*1.1,u.ry*e*1.15);const S=x.createRadialGradient(0,0,0,0,0,1);S.addColorStop(0,"rgba(0,0,0,0.82)"),S.addColorStop(.55,"rgba(0,0,0,0.5)"),S.addColorStop(1,"rgba(0,0,0,0)"),x.fillStyle=S,x.fillRect(-1,-1,2,2),x.restore()}i.globalAlpha=1,i.drawImage(g,0,0);for(let S=0;S<26;S++){const R=(1.2+l()*2.2)*c,C=l()*t,U=l()*e;i.globalAlpha=(.18+l()*.3)*m(C,U,.6),i.drawImage(_,C-R*1.6,U-R*1.6,R*3.2,R*3.2)}for(let S=0;S<3;S++){const R=(26+l()*34)*c,C=R*(.5+l()*.3);i.globalAlpha=.045+l()*.035,i.drawImage(p,l()*t-R*.5,e*(.3+l()*.55)-C*.5,R,C)}}else if(s==="thunder"){const _=Xe("glow",o.hot),p=Xe("glow",o.rgb);if(d){const g=Math.max(1,Math.floor(d.crest.length/10));for(let x=0;x<d.crest.length;x+=g){const y=d.crest[x],M=(16+l()*12)*c;i.globalAlpha=.16+l()*.12,i.drawImage(p,y.x*t-M,y.y*e-M,M*2,M*2)}}for(let g=0;g<14;g++){const x=(1.4+l()*2.6)*c;i.globalAlpha=.4+l()*.5,i.drawImage(_,l()*t-x,l()*e-x,x*2,x*2)}}else if(s==="gold"){const _=Xe("glow",o.rgb),p=Xe("star","255,216,120"),g=d?d.head:{x:.35,y:.22},x=96*c;i.globalAlpha=.22,i.drawImage(_,g.x*t-x,g.y*e-x,x*2,x*2);for(let M=0;M<7;M++){const A=(2.5+l()*6)*c,w=l()*t,v=l()*e*.9;i.globalAlpha=.45+l()*.45,i.drawImage(p,w-A,v-A,A*2,A*2)}const y=Xe("dot",o.rgb);for(let M=0;M<20;M++){const A=(1.6+l()*3.6)*c;i.globalAlpha=.35+l()*.45,i.drawImage(y,l()*t-A,l()*e-A,A*2,A*2)}}else if(s==="diamond"){const _=Xe("star","210,245,255"),p=Xe("dot",o.rgb);for(let g=0;g<6;g++){const x=(1.1+l()*2)*c;i.globalAlpha=.3+l()*.2,i.drawImage(_,l()*t-x,l()*e*.9-x,x*2,x*2)}for(let g=0;g<10;g++){const x=(1.2+l()*2.6)*c;i.globalAlpha=.25+l()*.3,i.drawImage(p,l()*t-x,l()*e*.92-x,x*2,x*2)}}else{const _=Xe("mist",o.rgb);for(let g=0;g<3;g++){const x=(50+l()*60)*c;i.globalAlpha=.1+l()*.08,i.drawImage(_,l()*t-x,e*(.55+l()*.35)-x,x*2,x*2)}const p=Xe("dot",o.rgb);for(let g=0;g<14;g++){const x=(1.6+l()*3.2)*c;i.globalAlpha=.25+l()*.35,i.drawImage(p,l()*t-x,l()*e*.92-x,x*2,x*2)}}return i.restore(),f}function Ss(i,t,e,n){i.save(),i.globalCompositeOperation=e,i.globalAlpha=n,i.drawImage(t,0,0),i.restore()}function ip(i,t,{finish:e=!0,grain:n=!0,element:s=null,seed:r=0}={}){const a=i.width,o=i.height,l=i.getContext("2d"),c={};for(const v of t)c[v.slot]=v.img;if(l.clearRect(0,0,a,o),l.imageSmoothingQuality="high",!c.bg)return!1;l.drawImage(c.bg,0,0,a,o);for(const v of["wings","body","eyes","horns","acc"]){const S=c[v];S&&l.drawImage(S,0,0,a,o)}if(s&&s!=="none"&&c.body&&np(l,a,o,c,s,r,Mr),!e||!Mr||!c.body)return!0;const h=ol(c.bg,a,o,Math.max(2,a*.03),"env"),f=ba(c.body,a,o,0,"bodyCrisp"),d=ba(c.body,a,o,Math.max(1.5,a*.006),"bodySoft"),u=Gu(d,f,"band"),m=nh(h,u,"rim");Ss(l,m,"screen",.42);const _=(()=>{const v=un("wrapMask",a,o),S=v.getContext("2d");return S.fillStyle="#fff",S.fillRect(0,0,a,o),S.globalCompositeOperation="destination-out",S.drawImage(ol(ba(c.body,a,o,0,"bodyCrisp2"),a,o,Math.max(2,a*.012),"bodyBlur"),0,0),S.globalCompositeOperation="destination-in",S.drawImage(f,0,0),v})();Ss(l,nh(h,_,"wrap"),"lighter",.34);const p=Qf(h),g=un("tone",a,o),x=g.getContext("2d");x.filter=`brightness(${Math.min(2.4,1/Math.max(.2,p))})`,x.drawImage(h,0,0),Ss(l,g,"multiply",.3);const y=un("bloom",a,o),M=y.getContext("2d");M.filter=`brightness(1.55) contrast(1.85) blur(${Math.max(2,a*.018)}px)`,M.drawImage(i,0,0),Ss(l,y,"screen",.28);const A=l.createLinearGradient(0,o*.8,0,o);A.addColorStop(0,"rgba(255,255,255,1)"),A.addColorStop(1,"rgba(96,96,104,1)"),l.save(),l.globalCompositeOperation="multiply",l.fillStyle=A,l.fillRect(0,o*.8,a,o*.2),l.restore(),n&&Ss(l,jf(a,o),"overlay",.055);const w=l.createRadialGradient(a*.5,o*.44,Math.min(a,o)*.18,a*.5,o*.44,Math.max(a,o)*.78);return w.addColorStop(0,"rgba(255,255,255,1)"),w.addColorStop(.55,"rgba(238,238,238,1)"),w.addColorStop(1,"rgba(150,150,154,1)"),l.save(),l.globalCompositeOperation="multiply",l.fillStyle=w,l.fillRect(0,0,a,o),l.restore(),!0}function Hu(i,t,e,n={}){const s=un("work",t,e);if(!ip(s,i,n))return"";const a=un("out",t,e),o=a.getContext("2d");Mr&&(o.filter="contrast(1.03) saturate(1.04)"),o.drawImage(s,0,0);try{const l=a.toDataURL("image/webp",.9);return l&&l.length>64?l:a.toDataURL("image/png")}catch{return""}}const es=new Map;async function sp(i,t,e=480){const n=`${i.id}@${e}`;if(es.has(n))return es.get(n);const s=await rc(i,t);if(!s)return"";const r=Math.round(Math.min(640,Math.max(320,e))),a=oi(i),o=Hu(s,r,Math.round(r*5/4),{grain:!0,element:a,seed:sc(`${i.parts.body}|${i.parts.horns}|${i.parts.acc}`)});if(Vu(6),o)for(es.set(n,o);es.size>6;)es.delete(es.keys().next().value);return o}const ns=new Map;async function rp(i,t){const e=`${i.parts.body}|${i.parts.horns}|${i.parts.acc}`;if(ns.has(e))return ns.get(e);const n=yr(80,100),s=n.getContext("2d",{willReadFrequently:!0});let r=!1;for(const o of["body","horns","acc"]){const l=Gn[`${o}:${i.parts[o]}`];if(!l)continue;const c=await al(t+l.img);c&&(s.drawImage(c,0,0,80,100),r=!0)}const a=r?Ou(n):null;if(a){const o=Gn[`eyes:${i.parts.eyes}`];if(o){const l=await al(t+o.img);if(l){const c=yr(80,100);c.getContext("2d",{willReadFrequently:!0}).drawImage(l,0,0,80,100);const f=Fu(c);f&&(a.face=f)}}for(ns.set(e,a);ns.size>24;)ns.delete(ns.keys().next().value)}return a}function Vu(i=6){for(;En.size>i;)En.delete(En.keys().next().value)}const fo=new Map,Wu="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";async function Xu(i,t,e=240){const n=`${i.id}@${e}`;if(fo.has(n))return fo.get(n);const s=await rc(i,t,{small:e<=256});if(!s)return"";const r=Hu(s,e,Math.round(e*5/4),{grain:e>256,element:oi(i),seed:sc(`${i.parts.body}|${i.parts.horns}|${i.parts.acc}`)});return r&&fo.set(n,r),r}const ap={common:1,rare:1.18,epic:1.42,legendary:1.75},Cn={fire:{ko:"불꽃",icon:"🔥",color:"#ff8a3c",glow:"rgba(255,138,60,.65)",basicName:"관통 화염구",basicDesc:"가장 가까운 적을 향해 꿰뚫는 화염구를 쏘고, 명중한 적을 불태웁니다.",skillName:"작열의 오라",skillDesc:"드래곤 주위가 불타는 고리로 덮여, 닿는 모든 적에게 지속 피해를 줍니다.",base:{hp:108,atk:14,aspd:1.12,crit:.05,speed:5},skill:{kind:"aura",cd:.8,radius:3.1,mult:.5,label:"화상"}},ice:{ko:"얼음",icon:"❄️",color:"#8fe6ff",glow:"rgba(143,230,255,.6)",basicName:"서리 파편",basicDesc:"부채꼴로 얼음 파편 3개를 흩뿌려 적을 느려지게 합니다.",skillName:"빙결의 회오리",skillDesc:"넓은 냉기 고리가 퍼지며 적을 얼려 이동 속도를 크게 떨어뜨립니다.",base:{hp:116,atk:11.5,aspd:1.2,crit:.05,speed:4.9},skill:{kind:"blizzard",cd:1.1,radius:4.4,mult:.42,slow:.5,label:"빙결"}},thunder:{ko:"번개",icon:"⚡",color:"#bb8cff",glow:"rgba(187,140,255,.65)",basicName:"뇌광 탄환",basicDesc:"매우 빠른 번개 탄을 연사합니다.",skillName:"연쇄 번개",skillDesc:"번개가 적들 사이를 튕기며 최대 4명에게 연쇄 피해를 줍니다.",base:{hp:100,atk:12,aspd:1.42,crit:.06,speed:5.3},skill:{kind:"chain",cd:3,radius:6.5,mult:.95,jumps:4,label:"감전"}},forest:{ko:"숲",icon:"🌿",color:"#a6d37e",glow:"rgba(166,211,126,.6)",basicName:"가시 잎사귀",basicDesc:"적을 추적하는 가시 잎을 날려 보냅니다.",skillName:"독 포자 & 재생",skillDesc:"독 포자를 퍼뜨려 지속 피해를 주고, 드래곤은 매초 체력을 회복합니다.",base:{hp:132,atk:10.5,aspd:1.15,crit:.04,speed:4.8},skill:{kind:"spores",cd:1,radius:3.4,mult:.3,regen:.018,label:"독"}},gold:{ko:"황금",icon:"👑",color:"#ffd35c",glow:"rgba(255,211,92,.65)",basicName:"황금 파동",basicDesc:"무겁고 느리지만 강력한 황금 구체를 발사합니다.",skillName:"황금 방패",skillDesc:"보호막을 얻고, 황금 충격파로 주변을 밀쳐내며 골드를 더 얻습니다.",base:{hp:128,atk:16.5,aspd:.92,crit:.05,speed:4.7},skill:{kind:"shield",cd:4.2,radius:3.8,mult:.75,shield:.22,gold:.12,label:"보호막"}},diamond:{ko:"다이아",icon:"💎",color:"#dff3ff",glow:"rgba(223,243,255,.7)",basicName:"프리즘 랜스",basicDesc:"관통력 높은 프리즘 창을 발사하며 치명타 확률이 높습니다.",skillName:"스타버스트",skillDesc:"여덟 갈래 프리즘 광선이 사방으로 뻗어 적을 꿰뚫습니다.",base:{hp:96,atk:13,aspd:1.18,crit:.12,speed:5.1},skill:{kind:"starburst",cd:3.2,radius:7,mult:.72,rays:8,label:"관통"}},white:{ko:"하양",icon:"🤍",color:"#ffe6c2",glow:"rgba(255,230,194,.6)",basicName:"빛의 깃털",basicDesc:"빠른 빛의 깃털을 쏘아 적을 밀쳐냅니다.",skillName:"성스러운 파동",skillDesc:"충격파가 퍼지며 주변 적을 강하게 밀어내고 피해를 줍니다.",base:{hp:112,atk:11,aspd:1.34,crit:.05,speed:5.2},skill:{kind:"shockwave",cd:2.6,radius:4.6,mult:.66,push:5.5,label:"밀치기"}},spotted:{ko:"점박이",icon:"🩵",color:"#9ff5dc",glow:"rgba(159,245,220,.6)",basicName:"튕기는 구슬",basicDesc:"적에 부딪히면 튕겨 나가는 에너지 구슬을 발사합니다.",skillName:"질풍 가속",skillDesc:"순간적으로 이동·공격 속도가 폭발하고, 회전 구슬이 주변을 지킵니다.",base:{hp:104,atk:11,aspd:1.26,crit:.05,speed:5.6},skill:{kind:"haste",cd:5,radius:2.6,mult:.5,haste:.55,label:"가속"}}},op={bg:{key:"move",label:"이동속도",unit:.03},wings:{key:"aspd",label:"공격속도",unit:.05},body:{key:"hp",label:"최대 체력",unit:.06},eyes:{key:"crit",label:"치명타",unit:.03},horns:{key:"skill",label:"스킬 피해",unit:.08},acc:{key:"gold",label:"골드 획득",unit:.06}},lp={common:1,rare:1.4,epic:1.9,legendary:2.5},cp={bg:"배경",wings:"날개",body:"몸",eyes:"눈",horns:"뿔",acc:"장식"};function $u(i){return["wings","body","eyes","horns","acc","bg"].map(t=>{const e=Gn[`${t}:${i.parts[t]}`],n=op[t],s=lp[e?e.rarity:"common"]||1,r=n.unit*s*100;return{slot:t,slotKo:cp[t],name:e?e.name:"-",element:e?e.element:"white",rarity:e?e.rarity:"common",key:n.key,label:n.label,pct:Math.round(r*10)/10}})}function hp(i){return i.reduce((t,e)=>t+e.pct,0)/100}function As(i,{perms:t={},run:e=null}={}){const n=oi(i),s=Cn[n]||Cn.white,r=ap[i.rarity]||1,a=$u(i),o=M=>hp(a.filter(A=>A.key===M)),l=(M,A)=>(t[M]||0)*A,c=e||{},h=M=>c.levels&&c.levels[M]||0,f=o("hp")+l("hp",is.hp)+h("maxhp")*.18,d=l("atk",is.atk)+h("atk")*.22+(c.skillBoost||0)*0,u=o("aspd")+l("aspd",is.aspd)+h("aspd")*.15+(c.haste||0),m=o("move")+l("move",is.move)+h("move")*.12,_=o("crit")+h("crit")*.07,p=o("skill")+h("skill")*.25,g=o("gold")+l("gold",is.gold)+h("gold")*.25,x=s.base.hp*r*(1+f);return{element:n,elementMeta:s,rarity:i.rarity,rarityMult:r,parts:a,maxHp:Math.round(x),atk:s.base.atk*r*(1+d),aspd:s.base.aspd*(1+u),crit:Math.min(.85,s.base.crit+_),critMul:1.9+(i.rarity==="legendary"?.25:0),speed:s.base.speed*(1+m),magnet:4.2*(1+l("magnet",is.magnet)+h("magnet")*.35),skillMult:1+p,skillRadius:1+h("skillSize")*.18,skillCd:Math.max(.45,1-h("cdr")*.08),goldMul:1+g,xpMul:1+h("gold")*.1,pierce:h("pierce"),projectiles:1+h("proj"),regen:h("regen")*.007,evolved:h("evolve")>0,attackRange:13,skill:s.skill,basicName:s.basicName,skillName:s.skillName}}const is=Object.fromEntries(Object.values(nl).map(i=>[i.id,i.unit]));const ac="187",up=0,ih=1,dp=2,wa=1,fp=2,or=3,Un=0,dn=1,Pe=2,Ts=0,ur=1,Se=2,sh=3,rh=4,pp=5,bs=100,mp=101,gp=102,xp=103,_p=104,vp=200,Mp=201,yp=202,Sp=203,qu=204,Yu=205,bp=206,wp=207,Ep=208,Ap=209,Tp=210,Cp=211,Rp=212,Pp=213,Lp=214,ll=0,cl=1,hl=2,Sr=3,ul=4,dl=5,fl=6,pl=7,oc=0,Ip=1,Dp=2,ii=0,Zu=1,Ku=2,Ju=3,Qu=4,ju=5,td=6,ed=7,nd=300,Ds=301,br=302,po=303,mo=304,wr=1e3,Rn=1001,ml=1002,Ye=1003,Np=1004,Gr=1005,tn=1006,go=1007,Vn=1008,gn=1009,id=1010,sd=1011,Er=1012,lc=1013,$n=1014,Pn=1015,qn=1016,cc=1017,hc=1018,Ns=1020,rd=35902,ad=35899,od=1021,ld=1022,Ln=1023,wi=1026,yi=1027,uc=1028,dc=1029,Vi=1030,fc=1031,pc=1033,Ea=33776,Aa=33777,Ta=33778,Ca=33779,gl=35840,xl=35841,_l=35842,vl=35843,Ml=36196,yl=37492,Sl=37496,bl=37488,wl=37489,La=37490,El=37491,Al=37808,Tl=37809,Cl=37810,Rl=37811,Pl=37812,Ll=37813,Il=37814,Dl=37815,Nl=37816,Ul=37817,Fl=37818,Ol=37819,Bl=37820,zl=37821,kl=36492,Gl=36494,Hl=36495,Vl=36283,Wl=36284,Ia=36285,Xl=36286,Up=3200,Da=0,Fp=1,Hn="",cn="srgb",Na="srgb-linear",Ua="linear",ve="srgb",xo=7680,Op=519,Bp=512,zp=513,kp=514,cd=515,Gp=516,Hp=517,hd=518,ud=519,dd=35044,_n=35048,ah="300 es",In=2e3,Ar=2001;function Vp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Fa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wp(){const i=Fa("canvas");return i.style.display="block",i}const oh={};function Oa(...i){const t="THREE."+i.shift();console.log(t,...i)}function fd(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Vt(...i){i=fd(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function de(...i){i=fd(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ra(...i){const t=i.join(" ");t in oh||(oh[t]=!0,Vt(...i))}function Xp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const $p={[ll]:ll,[hl]:fl,[ul]:ul,[Sr]:dl,[cl]:cl,[fl]:hl,[pl]:pl,[dl]:Sr};class Yi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_o=Math.PI/180,$l=180/Math.PI;function Ti(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]).toLowerCase()}function re(i,t,e){return Math.max(t,Math.min(e,i))}function qp(i,t){return(i%t+t)%t}function vo(i,t,e){return(1-e)*i+e*t}function Yp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function qa(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pd(i,t){if(t.constructor===Float32Array)return i;const e=qa(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function md(i,t){if(t.constructor===Float32Array)return i;const e=qa(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const Uc=class Uc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Uc.prototype.isVector2=!0;let St=Uc;class Zi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],u=r[a+1],m=r[a+2],_=r[a+3];if(f!==_||l!==d||c!==u||h!==m){let p=l*d+c*u+h*m+f*_;p<0&&(d=-d,u=-u,m=-m,_=-_,p=-p);let g=1-o;if(p<.9995){const x=Math.acos(p),y=Math.sin(x);g=Math.sin(g*x)/y,o=Math.sin(o*x)/y,l=l*g+d*o,c=c*g+u*o,h=h*g+m*o,f=f*g+_*o}else{l=l*g+d*o,c=c*g+u*o,h=h*g+m*o,f=f*g+_*o;const x=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=x,c*=x,h*=x,f*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],u=r[a+2],m=r[a+3];return t[e]=o*m+h*f+l*u-c*d,t[e+1]=l*m+h*d+c*f-o*u,t[e+2]=c*m+h*u+o*d-l*f,t[e+3]=h*m-o*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),u=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"YXZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"ZXY":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"ZYX":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"YZX":this._x=d*h*f+c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f-d*u*m;break;case"XZY":this._x=d*h*f-c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f+d*u*m;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+o+f;if(d>0){const u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>f){const u=2*Math.sqrt(1+n-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>f){const u=2*Math.sqrt(1+o-n-f);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{const u=2*Math.sqrt(1+f-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Fc=class Fc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Mo.copy(this).projectOnVector(t),this.sub(Mo)}reflect(t){return this.sub(Mo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Fc.prototype.isVector3=!0;let N=Fc;const Mo=new N,lh=new Zi,Oc=class Oc{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],m=n[8],_=s[0],p=s[3],g=s[6],x=s[1],y=s[4],M=s[7],A=s[2],w=s[5],v=s[8];return r[0]=a*_+o*x+l*A,r[3]=a*p+o*y+l*w,r[6]=a*g+o*M+l*v,r[1]=c*_+h*x+f*A,r[4]=c*p+h*y+f*w,r[7]=c*g+h*M+f*v,r[2]=d*_+u*x+m*A,r[5]=d*p+u*y+m*w,r[8]=d*g+u*M+m*v,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,d=o*l-h*r,u=c*r-a*l,m=e*f+n*d+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=f*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=u*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ra("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yo.makeScale(t,e)),this}rotate(t){return Ra("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yo.makeRotation(-t)),this}translate(t,e){return Ra("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Oc.prototype.isMatrix3=!0;let $t=Oc;const yo=new $t,ch=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hh=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zp(){const i={enabled:!0,workingColorSpace:Na,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ve&&(s.r=si(s.r),s.g=si(s.g),s.b=si(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ve&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hn?Ua:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Na]:{primaries:t,whitePoint:n,transfer:Ua,toXYZ:ch,fromXYZ:hh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:t,whitePoint:n,transfer:ve,toXYZ:ch,fromXYZ:hh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),i}const le=Zp();function si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ss;class Kp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ss===void 0&&(ss=Fa("canvas")),ss.width=t.width,ss.height=t.height;const s=ss.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ss}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){const e=Fa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=si(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(si(e[n]/255)*255):e[n]=si(e[n]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Jp=0;class mc{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Ti(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(So(s[a].image)):r.push(So(s[a]))}else r=So(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function So(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Kp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}let Qp=0;const bo=new N;class en extends Yi{constructor(t=en.DEFAULT_IMAGE,e=en.DEFAULT_MAPPING,n=Rn,s=Rn,r=tn,a=Vn,o=Ln,l=gn,c=en.DEFAULT_ANISOTROPY,h=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=Ti(),this.name="",this.source=new mc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bo).x}get height(){return this.source.getSize(bo).y}get depth(){return this.source.getSize(bo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wr:t.x=t.x-Math.floor(t.x);break;case Rn:t.x=t.x<0?0:1;break;case ml:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wr:t.y=t.y-Math.floor(t.y);break;case Rn:t.y=t.y<0?0:1;break;case ml:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=nd;en.DEFAULT_ANISOTROPY=1;const Bc=class Bc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+_)<.1&&Math.abs(m+p)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,M=(u+1)/2,A=(g+1)/2,w=(h+d)/4,v=(f+_)/4,S=(m+p)/4;return y>M&&y>A?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=v/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=S/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=v/r,s=S/r),this.set(n,s,r,e),this}let x=Math.sqrt((p-m)*(p-m)+(f-_)*(f-_)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(p-m)/x,this.y=(f-_)/x,this.z=(d-h)/x,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bc.prototype.isVector4=!0;let De=Bc;class jp extends Yi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new en({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new mc(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xn extends jp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class gd extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class t0 extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const $a=class $a{constructor(t,e,n,s,r,a,o,l,c,h,f,d,u,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,d,u,m,_,p)}set(t,e,n,s,r,a,o,l,c,h,f,d,u,m,_,p){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=d,g[3]=u,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $a().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/rs.setFromMatrixColumn(t,0).length(),r=1/rs.setFromMatrixColumn(t,1).length(),a=1/rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const d=a*h,u=a*f,m=o*h,_=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+m*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=m+u*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,u=l*f,m=c*h,_=c*f;e[0]=d+_*o,e[4]=m*o-u,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=u*o-m,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,u=l*f,m=c*h,_=c*f;e[0]=d-_*o,e[4]=-a*f,e[8]=m+u*o,e[1]=u+m*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,u=a*f,m=o*h,_=o*f;e[0]=l*h,e[4]=m*c-u,e[8]=d*c+_,e[1]=l*f,e[5]=_*c+d,e[9]=u*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,u=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=_-d*f,e[8]=m*f+u,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*f+m,e[10]=d-_*f}else if(t.order==="XZY"){const d=a*l,u=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+_,e[5]=a*h,e[9]=u*f-m,e[2]=m*f-u,e[6]=o*h,e[10]=_*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(e0,t,n0)}lookAt(t,e,n){const s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),di.crossVectors(n,pn),di.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),di.crossVectors(n,pn)),di.normalize(),Hr.crossVectors(pn,di),s[0]=di.x,s[4]=Hr.x,s[8]=pn.x,s[1]=di.y,s[5]=Hr.y,s[9]=pn.y,s[2]=di.z,s[6]=Hr.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],m=n[2],_=n[6],p=n[10],g=n[14],x=n[3],y=n[7],M=n[11],A=n[15],w=s[0],v=s[4],S=s[8],R=s[12],C=s[1],U=s[5],O=s[9],H=s[13],L=s[2],W=s[6],$=s[10],G=s[14],et=s[3],V=s[7],K=s[11],tt=s[15];return r[0]=a*w+o*C+l*L+c*et,r[4]=a*v+o*U+l*W+c*V,r[8]=a*S+o*O+l*$+c*K,r[12]=a*R+o*H+l*G+c*tt,r[1]=h*w+f*C+d*L+u*et,r[5]=h*v+f*U+d*W+u*V,r[9]=h*S+f*O+d*$+u*K,r[13]=h*R+f*H+d*G+u*tt,r[2]=m*w+_*C+p*L+g*et,r[6]=m*v+_*U+p*W+g*V,r[10]=m*S+_*O+p*$+g*K,r[14]=m*R+_*H+p*G+g*tt,r[3]=x*w+y*C+M*L+A*et,r[7]=x*v+y*U+M*W+A*V,r[11]=x*S+y*O+M*$+A*K,r[15]=x*R+y*H+M*G+A*tt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],m=t[3],_=t[7],p=t[11],g=t[15],x=l*u-c*d,y=o*u-c*f,M=o*d-l*f,A=a*u-c*h,w=a*d-l*h,v=a*f-o*h;return e*(_*x-p*y+g*M)-n*(m*x-p*A+g*w)+s*(m*y-_*A+g*v)-r*(m*M-_*w+p*v)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],m=t[12],_=t[13],p=t[14],g=t[15],x=e*o-n*a,y=e*l-s*a,M=e*c-r*a,A=n*l-s*o,w=n*c-r*o,v=s*c-r*l,S=h*_-f*m,R=h*p-d*m,C=h*g-u*m,U=f*p-d*_,O=f*g-u*_,H=d*g-u*p,L=x*H-y*O+M*U+A*C-w*R+v*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const W=1/L;return t[0]=(o*H-l*O+c*U)*W,t[1]=(s*O-n*H-r*U)*W,t[2]=(_*v-p*w+g*A)*W,t[3]=(d*w-f*v-u*A)*W,t[4]=(l*C-a*H-c*R)*W,t[5]=(e*H-s*C+r*R)*W,t[6]=(p*M-m*v-g*y)*W,t[7]=(h*v-d*M+u*y)*W,t[8]=(a*O-o*C+c*S)*W,t[9]=(n*C-e*O-r*S)*W,t[10]=(m*w-_*M+g*x)*W,t[11]=(f*M-h*w-u*x)*W,t[12]=(o*R-a*U-l*S)*W,t[13]=(e*U-n*R+s*S)*W,t[14]=(_*y-m*A-p*x)*W,t[15]=(h*A-f*y+d*x)*W,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,d=r*c,u=r*h,m=r*f,_=a*h,p=a*f,g=o*f,x=l*c,y=l*h,M=l*f,A=n.x,w=n.y,v=n.z;return s[0]=(1-(_+g))*A,s[1]=(u+M)*A,s[2]=(m-y)*A,s[3]=0,s[4]=(u-M)*w,s[5]=(1-(d+g))*w,s[6]=(p+x)*w,s[7]=0,s[8]=(m+y)*v,s[9]=(p-x)*v,s[10]=(1-(d+_))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=rs.set(s[0],s[1],s[2]).length();const o=rs.set(s[4],s[5],s[6]).length(),l=rs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),yn.copy(this);const c=1/a,h=1/o,f=1/l;return yn.elements[0]*=c,yn.elements[1]*=c,yn.elements[2]*=c,yn.elements[4]*=h,yn.elements[5]*=h,yn.elements[6]*=h,yn.elements[8]*=f,yn.elements[9]*=f,yn.elements[10]*=f,e.setFromRotationMatrix(yn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=In,l=!1){const c=this.elements,h=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s);let m,_;if(l)m=r/(a-r),_=a*r/(a-r);else if(o===In)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Ar)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=In,l=!1){const c=this.elements,h=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),u=-(n+s)/(n-s);let m,_;if(l)m=1/(a-r),_=a/(a-r);else if(o===In)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===Ar)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};$a.prototype.isMatrix4=!0;let ce=$a;const rs=new N,yn=new ce,e0=new N(0,0,0),n0=new N(1,1,1),di=new N,Hr=new N,pn=new N,uh=new ce,dh=new Zi;class Yn{constructor(t=0,e=0,n=0,s=Yn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-re(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return uh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return dh.setFromEuler(this),this.setFromQuaternion(dh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yn.DEFAULT_ORDER="XYZ";class xd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let i0=0;const fh=new N,as=new Zi,Jn=new ce,Vr=new N,Zs=new N,s0=new N,r0=new Zi,ph=new N(1,0,0),mh=new N(0,1,0),gh=new N(0,0,1),xh={type:"added"},a0={type:"removed"},os={type:"childadded",child:null},wo={type:"childremoved",child:null};class Ee extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=Ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ee.DEFAULT_UP.clone();const t=new N,e=new Yn,n=new Zi,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new $t}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=Ee.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.multiply(as),this}rotateOnWorldAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.premultiply(as),this}rotateX(t){return this.rotateOnAxis(ph,t)}rotateY(t){return this.rotateOnAxis(mh,t)}rotateZ(t){return this.rotateOnAxis(gh,t)}translateOnAxis(t,e){return fh.copy(t).applyQuaternion(this.quaternion),this.position.add(fh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ph,t)}translateY(t){return this.translateOnAxis(mh,t)}translateZ(t){return this.translateOnAxis(gh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vr.copy(t):Vr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(Zs,Vr,this.up):Jn.lookAt(Vr,Zs,this.up),this.quaternion.setFromRotationMatrix(Jn),s&&(Jn.extractRotation(s.matrixWorld),as.setFromRotationMatrix(Jn),this.quaternion.premultiply(as.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(de("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xh),os.child=t,this.dispatchEvent(os),os.child=null):de("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(a0),wo.child=t,this.dispatchEvent(wo),wo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xh),os.child=t,this.dispatchEvent(os),os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,t,s0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,r0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),u=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ee.DEFAULT_UP=new N(0,1,0);Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ve extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}}const o0={type:"move"};class Eo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,n),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,m=.005;c.inputState.pinching&&d>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(o0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const _d={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Wr={h:0,s:0,l:0};function Ao(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Bt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=qp(t,1),e=re(e,0,1),n=re(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ao(a,r,t+1/3),this.g=Ao(a,r,t),this.b=Ao(a,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=cn){function n(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){const n=_d[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=si(t.r),this.g=si(t.g),this.b=si(t.b),this}copyLinearToSRGB(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return le.workingToColorSpace(Qe.copy(this),t),Math.round(re(Qe.r*255,0,255))*65536+Math.round(re(Qe.g*255,0,255))*256+Math.round(re(Qe.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(Qe.copy(this),e);const n=Qe.r,s=Qe.g,r=Qe.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=cn){le.workingToColorSpace(Qe.copy(this),t);const e=Qe.r,n=Qe.g,s=Qe.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(Wr);const n=vo(fi.h,Wr.h,e),s=vo(fi.s,Wr.s,e),r=vo(fi.l,Wr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Qe=new Bt;Bt.NAMES=_d;class gc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Bt(t),this.near=e,this.far=n}clone(){return new gc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class l0 extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Sn=new N,Qn=new N,To=new N,jn=new N,ls=new N,cs=new N,_h=new N,Co=new N,Ro=new N,Po=new N,Lo=new De,Io=new De,Do=new De;class vn{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Sn.subVectors(t,e),s.cross(Sn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Sn.subVectors(s,e),Qn.subVectors(n,e),To.subVectors(t,e);const a=Sn.dot(Sn),o=Sn.dot(Qn),l=Sn.dot(To),c=Qn.dot(Qn),h=Qn.dot(To),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const d=1/f,u=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,jn.x),l.addScaledVector(a,jn.y),l.addScaledVector(o,jn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Lo.setScalar(0),Io.setScalar(0),Do.setScalar(0),Lo.fromBufferAttribute(t,e),Io.fromBufferAttribute(t,n),Do.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Lo,r.x),a.addScaledVector(Io,r.y),a.addScaledVector(Do,r.z),a}static isFrontFacing(t,e,n,s){return Sn.subVectors(n,e),Qn.subVectors(t,e),Sn.cross(Qn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sn.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),Sn.cross(Qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return vn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return vn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return vn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return vn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return vn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;ls.subVectors(s,n),cs.subVectors(r,n),Co.subVectors(t,n);const l=ls.dot(Co),c=cs.dot(Co);if(l<=0&&c<=0)return e.copy(n);Ro.subVectors(t,s);const h=ls.dot(Ro),f=cs.dot(Ro);if(h>=0&&f<=h)return e.copy(s);const d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(ls,a);Po.subVectors(t,r);const u=ls.dot(Po),m=cs.dot(Po);if(m>=0&&u<=m)return e.copy(r);const _=u*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(cs,o);const p=h*m-u*f;if(p<=0&&f-h>=0&&u-m>=0)return _h.subVectors(r,s),o=(f-h)/(f-h+(u-m)),e.copy(s).addScaledVector(_h,o);const g=1/(p+_+d);return a=_*g,o=d*g,e.copy(n).addScaledVector(ls,a).addScaledVector(cs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Ki{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,bn):bn.fromBufferAttribute(r,a),bn.applyMatrix4(t.matrixWorld),this.expandByPoint(bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xr.copy(n.boundingBox)),Xr.applyMatrix4(t.matrixWorld),this.union(Xr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bn),bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ks),$r.subVectors(this.max,Ks),hs.subVectors(t.a,Ks),us.subVectors(t.b,Ks),ds.subVectors(t.c,Ks),pi.subVectors(us,hs),mi.subVectors(ds,us),Li.subVectors(hs,ds);let e=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-Li.z,Li.y,pi.z,0,-pi.x,mi.z,0,-mi.x,Li.z,0,-Li.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-Li.y,Li.x,0];return!No(e,hs,us,ds,$r)||(e=[1,0,0,0,1,0,0,0,1],!No(e,hs,us,ds,$r))?!1:(qr.crossVectors(pi,mi),e=[qr.x,qr.y,qr.z],No(e,hs,us,ds,$r))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ti=[new N,new N,new N,new N,new N,new N,new N,new N],bn=new N,Xr=new Ki,hs=new N,us=new N,ds=new N,pi=new N,mi=new N,Li=new N,Ks=new N,$r=new N,qr=new N,Ii=new N;function No(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ii.fromArray(i,r);const o=s.x*Math.abs(Ii.x)+s.y*Math.abs(Ii.y)+s.z*Math.abs(Ii.z),l=t.dot(Ii),c=e.dot(Ii),h=n.dot(Ii);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Fe=new N,Yr=new St;let c0=0;class Oe extends Yi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:c0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=dd,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=t!==void 0?qa(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Yr.fromBufferAttribute(this,e),Yr.applyMatrix3(t),this.setXY(e,Yr.x,Yr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):pd(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):md(t,this.array)}}class vd extends Oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Md extends Oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class se extends Oe{constructor(t,e,n){super(new Float32Array(t),e,n)}}const h0=new Ki,Js=new N,Uo=new N;class Ji{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):h0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Js.subVectors(t,this.center);const e=Js.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Js,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Uo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Js.copy(t.center).add(Uo)),this.expandByPoint(Js.copy(t.center).sub(Uo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let u0=0;const xn=new ce,Fo=new Ee,fs=new N,mn=new Ki,Qs=new Ki,He=new N;class Te extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=Ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vp(t)?Md:vd)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,n){return xn.makeTranslation(t,e,n),this.applyMatrix4(xn),this}scale(t,e,n){return xn.makeScale(t,e,n),this.applyMatrix4(xn),this}lookAt(t){return Fo.lookAt(t),Fo.updateMatrix(),this.applyMatrix4(Fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new se(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ki);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&de('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Qs.setFromBufferAttribute(o),this.morphTargetsRelative?(He.addVectors(mn.min,Qs.min),mn.expandByPoint(He),He.addVectors(mn.max,Qs.max),mn.expandByPoint(He)):(mn.expandByPoint(Qs.min),mn.expandByPoint(Qs.max))}mn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)He.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(He));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)He.fromBufferAttribute(o,c),l&&(fs.fromBufferAttribute(t,c),He.add(fs)),s=Math.max(s,n.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&de('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){de("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Oe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new N,l[R]=new N;const h=new N,f=new N,d=new N,u=new St,m=new St,_=new St,p=new N,g=new N;function x(R,C,U){c[R]=c[C]=c[U]=1,h.fromBufferAttribute(n,R),f.fromBufferAttribute(n,C),d.fromBufferAttribute(n,U),u.fromBufferAttribute(r,R),m.fromBufferAttribute(r,C),_.fromBufferAttribute(r,U),f.sub(h),d.sub(h),m.sub(u),_.sub(u);const O=1/(m.x*_.y-_.x*m.y);isFinite(O)&&(p.copy(f).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(O),g.copy(d).multiplyScalar(m.x).addScaledVector(f,-_.x).multiplyScalar(O),o[R].add(p),o[C].add(p),o[U].add(p),l[R].add(g),l[C].add(g),l[U].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,C=y.length;R<C;++R){const U=y[R],O=U.start,H=U.count;for(let L=O,W=O+H;L<W;L+=3)x(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const M=new N,A=new N,w=new N,v=new N;function S(R){w.fromBufferAttribute(s,R),v.copy(w);const C=o[R];M.copy(C),M.sub(w.multiplyScalar(w.dot(C))).normalize(),A.crossVectors(v,C);const O=A.dot(l[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,O)}for(let R=0,C=n.count;R<C;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);const s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,f=new N;if(t)for(let d=0,u=t.count;d<u;d+=3){const m=t.getX(d+0),_=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h);let u=0,m=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?u=l[_]*o.data.stride+o.offset:u=l[_]*h;for(let g=0;g<h;g++)d[m++]=c[u++]}return new Oe(d,h,f)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Te,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){const d=c[h],u=t(d,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){const u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class d0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=dd,this.updateRanges=[],this.version=0,this.uuid=Ti()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=vh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=vh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function vh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ti()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const rn=new N;class Ba{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?qa(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Oa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Oe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ba(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Oa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):pd(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):md(t,this.data.array)}}const Oo=new N,f0=new N,p0=new $t;class _i{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Oo.subVectors(n,e).cross(f0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(Oo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||p0.getNormalMatrix(t),s=this.coplanarPoint(Oo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let m0=0;class li extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=Ti(),this.name="",this.type="Material",this.blending=ur,this.side=Un,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qu,this.blendDst=Yu,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Op,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xo,this.stencilZFail=xo,this.stencilZPass=xo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new _i().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new St().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new St().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ql extends li{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ps;const js=new N,ms=new N,gs=new N,xs=new St,tr=new St,yd=new ce,Zr=new N,er=new N,Kr=new N,Mh=new St,Bo=new St,yh=new St;class Sh extends Ee{constructor(t=new ql){if(super(),this.isSprite=!0,this.type="Sprite",ps===void 0){ps=new Te;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new d0(e,5);ps.setIndex([0,1,2,0,2,3]),ps.setAttribute("position",new Ba(n,3,0,!1)),ps.setAttribute("uv",new Ba(n,2,3,!1))}this.geometry=ps,this.material=t,this.center=new St(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&de('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ms.setFromMatrixScale(this.matrixWorld),yd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),gs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ms.multiplyScalar(-gs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Jr(Zr.set(-.5,-.5,0),gs,a,ms,s,r),Jr(er.set(.5,-.5,0),gs,a,ms,s,r),Jr(Kr.set(.5,.5,0),gs,a,ms,s,r),Mh.set(0,0),Bo.set(1,0),yh.set(1,1);let o=t.ray.intersectTriangle(Zr,er,Kr,!1,js);if(o===null&&(Jr(er.set(-.5,.5,0),gs,a,ms,s,r),Bo.set(0,1),o=t.ray.intersectTriangle(Zr,Kr,er,!1,js),o===null))return;const l=t.ray.origin.distanceTo(js);l<t.near||l>t.far||e.push({distance:l,point:js.clone(),uv:vn.getInterpolation(js,Zr,er,Kr,Mh,Bo,yh,new St),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function Jr(i,t,e,n,s,r){xs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(tr.x=r*xs.x-s*xs.y,tr.y=s*xs.x+r*xs.y):tr.copy(xs),i.copy(t),i.x+=tr.x,i.y+=tr.y,i.applyMatrix4(yd)}const ei=new N,zo=new N,Qr=new N,jr=new N;class xc{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ei.copy(this.origin).addScaledVector(this.direction,e),ei.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){zo.copy(t).add(e).multiplyScalar(.5),Qr.copy(e).sub(t).normalize(),jr.copy(this.origin).sub(zo);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Qr),o=jr.dot(this.direction),l=-jr.dot(Qr),c=jr.lengthSq(),h=Math.abs(1-a*a);let f,d,u,m;if(h>0)if(f=a*l-o,d=a*o-l,m=r*h,f>=0)if(d>=-m)if(d<=m){const _=1/h;f*=_,d*=_,u=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(zo).addScaledVector(Qr,d),u}intersectSphere(t,e){if(t.radius<0)return null;ei.subVectors(t.center,this.origin);const n=ei.dot(this.direction),s=ei.dot(ei)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ei)!==null}intersectTriangle(t,e,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,d=t.y-a.y,u=t.z-a.z,m=e.x-a.x,_=e.y-a.y,p=e.z-a.z,g=n.x-a.x,x=n.y-a.y,y=n.z-a.z,M=Math.abs(l),A=Math.abs(c),w=Math.abs(h);let v,S,R,C,U,O,H,L,W,$,G,et;if(M>=A&&M>=w?(R=l,O=f,W=m,et=g,l>=0?(v=c,S=h,C=d,U=u,H=_,L=p,$=x,G=y):(v=h,S=c,C=u,U=d,H=p,L=_,$=y,G=x)):A>=w?(R=c,O=d,W=_,et=x,c>=0?(v=h,S=l,C=u,U=f,H=p,L=m,$=y,G=g):(v=l,S=h,C=f,U=u,H=m,L=p,$=g,G=y)):(R=h,O=u,W=p,et=y,h>=0?(v=l,S=c,C=f,U=d,H=m,L=_,$=g,G=x):(v=c,S=l,C=d,U=f,H=_,L=m,$=x,G=g)),R===0)return null;const V=v/R,K=S/R,tt=1/R,Ct=C-V*O,Ht=U-K*O,Y=H-V*W,ht=L-K*W,bt=$-V*et,zt=G-K*et,ut=bt*ht-zt*Y,Ft=Ct*zt-Ht*bt,pe=Y*Ht-ht*Ct;if(s){if(ut<0||Ft<0||pe<0)return null}else if((ut<0||Ft<0||pe<0)&&(ut>0||Ft>0||pe>0))return null;const Nt=ut+Ft+pe;if(Nt===0)return null;const Jt=tt*(ut*O+Ft*W+pe*et);return(Nt>0?Jt<0:Jt>0)?null:this.at(Jt/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fe extends li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const bh=new ce,Di=new xc,ta=new Ji,wh=new N,ea=new N,na=new N,ia=new N,ko=new N,sa=new N,Eh=new N,ra=new N;class nt extends Ee{constructor(t=new Te,e=new fe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){sa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],f=r[l];h!==0&&(ko.fromBufferAttribute(f,t),a?sa.addScaledVector(ko,h):sa.addScaledVector(ko.sub(e),h))}e.add(sa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(r),Di.copy(t.ray).recast(t.near),!(ta.containsPoint(Di.origin)===!1&&(Di.intersectSphere(ta,wh)===null||Di.origin.distanceToSquared(wh)>(t.far-t.near)**2))&&(bh.copy(r).invert(),Di.copy(t.ray).applyMatrix4(bh),!(n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Di)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){const p=d[m],g=a[p.materialIndex],x=Math.max(p.start,u.start),y=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let M=x,A=y;M<A;M+=3){const w=o.getX(M),v=o.getX(M+1),S=o.getX(M+2);s=aa(this,g,t,n,c,h,f,w,v,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const m=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let p=m,g=_;p<g;p+=3){const x=o.getX(p),y=o.getX(p+1),M=o.getX(p+2);s=aa(this,a,t,n,c,h,f,x,y,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){const p=d[m],g=a[p.materialIndex],x=Math.max(p.start,u.start),y=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let M=x,A=y;M<A;M+=3){const w=M,v=M+1,S=M+2;s=aa(this,g,t,n,c,h,f,w,v,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const m=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let p=m,g=_;p<g;p+=3){const x=p,y=p+1,M=p+2;s=aa(this,a,t,n,c,h,f,x,y,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function g0(i,t,e,n,s,r,a,o){let l;if(t.side===dn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Un,o),l===null)return null;ra.copy(o),ra.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(ra);return c<e.near||c>e.far?null:{distance:c,point:ra.clone(),object:i}}function aa(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,ea),i.getVertexPosition(l,na),i.getVertexPosition(c,ia);const h=g0(i,t,e,n,ea,na,ia,Eh);if(h){const f=new N;vn.getBarycoord(Eh,ea,na,ia,f),s&&(h.uv=vn.getInterpolatedAttribute(s,o,l,c,f,new St)),r&&(h.uv1=vn.getInterpolatedAttribute(r,o,l,c,f,new St)),a&&(h.normal=vn.getInterpolatedAttribute(a,o,l,c,f,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new N,materialIndex:0};vn.getNormal(ea,na,ia,d.normal),h.face=d,h.barycoord=f}return h}class _c extends en{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ye,h=Ye,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vi extends Oe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const _s=new ce,Ah=new ce,oa=[],Th=new Ki,x0=new ce,nr=new nt,ir=new Ji;class $e extends nt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,x0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ki),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_s),Th.copy(t.boundingBox).applyMatrix4(_s),this.boundingBox.union(Th)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_s),ir.copy(t.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(ir)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(nr.geometry=this.geometry,nr.material=this.material,nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ir.copy(this.boundingSphere),ir.applyMatrix4(n),t.ray.intersectsSphere(ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_s),Ah.multiplyMatrices(n,_s),nr.matrixWorld=Ah,nr.raycast(t,oa);for(let a=0,o=oa.length;a<o;a++){const l=oa[a];l.instanceId=r,l.object=this,e.push(l)}oa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new vi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new _c(new Float32Array(s*this.count),s,this.count,uc,Pn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ni=new Ji,_0=new St(.5,.5),la=new N;class Tr{constructor(t=new _i,e=new _i,n=new _i,s=new _i,r=new _i,a=new _i){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=In,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],m=r[8],_=r[9],p=r[10],g=r[11],x=r[12],y=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-a,u-h,g-m,A-x).normalize(),s[1].setComponents(c+a,u+h,g+m,A+x).normalize(),s[2].setComponents(c+o,u+f,g+_,A+y).normalize(),s[3].setComponents(c-o,u-f,g-_,A-y).normalize(),n)s[4].setComponents(l,d,p,M).normalize(),s[5].setComponents(c-l,u-d,g-p,A-M).normalize();else if(s[4].setComponents(c-l,u-d,g-p,A-M).normalize(),e===In)s[5].setComponents(c+l,u+d,g+p,A+M).normalize();else if(e===Ar)s[5].setComponents(l,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ni.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ni.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ni)}intersectsSprite(t){Ni.center.set(0,0,0);const e=_0.distanceTo(t.center);return Ni.radius=.7071067811865476+e,Ni.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ni)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(la.x=s.normal.x>0?t.max.x:t.min.x,la.y=s.normal.y>0?t.max.y:t.min.y,la.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(la)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Ch=new ce;class vc{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];Ch.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Tr),n[s].setFromProjectionMatrix(Ch,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Tr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new vc().copy(this)}}class Sd extends li{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const za=new N,ka=new N,Rh=new ce,sr=new xc,ca=new Ji,Go=new N,Ph=new N;class v0 extends Ee{constructor(t=new Te,e=new Sd){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)za.fromBufferAttribute(e,s-1),ka.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=za.distanceTo(ka);t.setAttribute("lineDistance",new se(n,1))}else Vt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(s),ca.radius+=r,t.ray.intersectsSphere(ca)===!1)return;Rh.copy(s).invert(),sr.copy(t.ray).applyMatrix4(Rh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const u=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=u,p=m-1;_<p;_+=c){const g=h.getX(_),x=h.getX(_+1),y=ha(this,t,sr,l,g,x,_);y&&e.push(y)}if(this.isLineLoop){const _=h.getX(m-1),p=h.getX(u),g=ha(this,t,sr,l,_,p,m-1);g&&e.push(g)}}else{const u=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let _=u,p=m-1;_<p;_+=c){const g=ha(this,t,sr,l,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){const _=ha(this,t,sr,l,m-1,u,m-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ha(i,t,e,n,s,r,a){const o=i.geometry.attributes.position;if(za.fromBufferAttribute(o,s),ka.fromBufferAttribute(o,r),e.distanceSqToSegment(za,ka,Go,Ph)>n)return;Go.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Go);if(!(c<t.near||c>t.far))return{distance:c,point:Ph.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Lh=new N,Ih=new N;class M0 extends v0{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Lh.fromBufferAttribute(e,s),Ih.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Lh.distanceTo(Ih);t.setAttribute("lineDistance",new se(n,1))}else Vt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ya extends li{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Dh=new ce,Yl=new xc,ua=new Ji,da=new N;class Mc extends Ee{constructor(t=new Te,e=new Ya){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(s),ua.radius+=r,t.ray.intersectsSphere(ua)===!1)return;Dh.copy(s).invert(),Yl.copy(t.ray).applyMatrix4(Dh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let m=d,_=u;m<_;m++){const p=c.getX(m);da.fromBufferAttribute(f,p),Nh(da,p,l,s,t,e,this)}}else{const d=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let m=d,_=u;m<_;m++)da.fromBufferAttribute(f,m),Nh(da,m,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Nh(i,t,e,n,s,r,a){const o=Yl.distanceSqToPoint(i);if(o<e){const l=new N;Yl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class bd extends en{constructor(t=[],e=Ds,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class wd extends en{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Us extends en{constructor(t,e,n=$n,s,r,a,o=Ye,l=Ye,c,h=wi,f=1){if(h!==wi&&h!==yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:f};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new mc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Ed extends Us{constructor(t,e=$n,n=Ds,s,r,a=Ye,o=Ye,l,c=wi){const h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Ad extends en{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Re extends Te{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],f=[];let d=0,u=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(f,2));function m(_,p,g,x,y,M,A,w,v,S,R){const C=M/v,U=A/S,O=M/2,H=A/2,L=w/2,W=v+1,$=S+1;let G=0,et=0;const V=new N;for(let K=0;K<$;K++){const tt=K*U-H;for(let Ct=0;Ct<W;Ct++){const Ht=Ct*C-O;V[_]=Ht*x,V[p]=tt*y,V[g]=L,c.push(V.x,V.y,V.z),V[_]=0,V[p]=0,V[g]=w>0?1:-1,h.push(V.x,V.y,V.z),f.push(Ct/v),f.push(1-K/S),G+=1}}for(let K=0;K<S;K++)for(let tt=0;tt<v;tt++){const Ct=d+tt+W*K,Ht=d+tt+W*(K+1),Y=d+(tt+1)+W*(K+1),ht=d+(tt+1)+W*K;l.push(Ct,Ht,ht),l.push(Ht,Y,ht),et+=6}o.addGroup(u,et,R),u+=et,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Re(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Wn extends Te{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=e/2,f=Math.PI/2*t,d=e,u=2*f+d,m=n*2+r,_=s+1,p=new N,g=new N;for(let x=0;x<=m;x++){let y=0,M=0,A=0,w=0;if(x<=n){const R=x/n,C=R*Math.PI/2;M=-h-t*Math.cos(C),A=t*Math.sin(C),w=-t*Math.cos(C),y=R*f}else if(x<=n+r){const R=(x-n)/r;M=-h+R*e,A=t,w=0,y=f+R*d}else{const R=(x-n-r)/n,C=R*Math.PI/2;M=h+t*Math.sin(C),A=t*Math.cos(C),w=t*Math.sin(C),y=f+d+R*f}const v=Math.max(0,Math.min(1,y/u));let S=0;x===0?S=.5/s:x===m&&(S=-.5/s);for(let R=0;R<=s;R++){const C=R/s,U=C*Math.PI*2,O=Math.sin(U),H=Math.cos(U);g.x=-A*H,g.y=M,g.z=A*O,o.push(g.x,g.y,g.z),p.set(-A*H,w,A*O),p.normalize(),l.push(p.x,p.y,p.z),c.push(C+S,v)}if(x>0){const R=(x-1)*_;for(let C=0;C<s;C++){const U=R+C,O=R+C+1,H=x*_+C,L=x*_+C+1;a.push(U,O,H),a.push(O,L,H)}}}this.setIndex(a),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wn(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Fs extends Te{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new N,h=new St;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){const u=n+f/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(o,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fs(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Fn extends Te{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],d=[],u=[];let m=0;const _=[],p=n/2;let g=0;x(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new se(f,3)),this.setAttribute("normal",new se(d,3)),this.setAttribute("uv",new se(u,2));function x(){const M=new N,A=new N;let w=0;const v=(e-t)/n;for(let S=0;S<=r;S++){const R=[],C=S/r,U=C*(e-t)+t;for(let O=0;O<=s;O++){const H=O/s,L=H*l+o,W=Math.sin(L),$=Math.cos(L);A.x=U*W,A.y=-C*n+p,A.z=U*$,f.push(A.x,A.y,A.z),M.set(W,v,$).normalize(),d.push(M.x,M.y,M.z),u.push(H,1-C),R.push(m++)}_.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){const C=_[R][S],U=_[R+1][S],O=_[R+1][S+1],H=_[R][S+1];(t>0||R!==0)&&(h.push(C,U,H),w+=3),(e>0||R!==r-1)&&(h.push(U,O,H),w+=3)}c.addGroup(g,w,0),g+=w}function y(M){const A=m,w=new St,v=new N;let S=0;const R=M===!0?t:e,C=M===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,p*C,0),d.push(0,C,0),u.push(.5,.5),m++;const U=m;for(let O=0;O<=s;O++){const L=O/s*l+o,W=Math.cos(L),$=Math.sin(L);v.x=R*$,v.y=p*C,v.z=R*W,f.push(v.x,v.y,v.z),d.push(0,C,0),w.x=W*.5+.5,w.y=$*.5*C+.5,u.push(w.x,w.y),m++}for(let O=0;O<s;O++){const H=A+O,L=U+O;M===!0?h.push(L,L+1,H):h.push(L+1,L,H),S+=3}c.addGroup(g,S,M===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class hn extends Fn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new hn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Dr extends Te{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const y=new N,M=new N,A=new N;for(let w=0;w<e.length;w+=3)u(e[w+0],y),u(e[w+1],M),u(e[w+2],A),l(y,M,A,x)}function l(x,y,M,A){const w=A+1,v=[];for(let S=0;S<=w;S++){v[S]=[];const R=x.clone().lerp(M,S/w),C=y.clone().lerp(M,S/w),U=w-S;for(let O=0;O<=U;O++)O===0&&S===w?v[S][O]=R:v[S][O]=R.clone().lerp(C,O/U)}for(let S=0;S<w;S++)for(let R=0;R<2*(w-S)-1;R++){const C=Math.floor(R/2);R%2===0?(d(v[S][C+1]),d(v[S+1][C]),d(v[S][C])):(d(v[S][C+1]),d(v[S+1][C+1]),d(v[S+1][C]))}}function c(x){const y=new N;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(x),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function h(){const x=new N;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];const M=p(x)/2/Math.PI+.5,A=g(x)/Math.PI+.5;a.push(M,1-A)}m(),f()}function f(){for(let x=0;x<a.length;x+=6){const y=a[x+0],M=a[x+2],A=a[x+4],w=Math.max(y,M,A),v=Math.min(y,M,A);w>.9&&v<.1&&(y<.2&&(a[x+0]+=1),M<.2&&(a[x+2]+=1),A<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function u(x,y){const M=x*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function m(){const x=new N,y=new N,M=new N,A=new N,w=new St,v=new St,S=new St;for(let R=0,C=0;R<r.length;R+=9,C+=6){x.set(r[R+0],r[R+1],r[R+2]),y.set(r[R+3],r[R+4],r[R+5]),M.set(r[R+6],r[R+7],r[R+8]),w.set(a[C+0],a[C+1]),v.set(a[C+2],a[C+3]),S.set(a[C+4],a[C+5]),A.copy(x).add(y).add(M).divideScalar(3);const U=p(A);_(w,C+0,x,U),_(v,C+2,y,U),_(S,C+4,M,U)}}function _(x,y,M,A){A<0&&x.x===1&&(a[y]=x.x-1),M.x===0&&M.z===0&&(a[y]=A/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dr(t.vertices,t.indices,t.radius,t.detail)}}class Za extends Dr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Za(t.radius,t.detail)}}class Zn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Vt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],d=n[s+1]-h,u=(a-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new St:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new N,s=[],r=[],a=[],o=new N,l=new ce;for(let u=0;u<=t;u++){const m=u/t;s[u]=this.getTangentAt(m,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(re(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,m))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(re(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],u*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class yc extends Zn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new St){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class y0 extends yc{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Sc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+f)+(l-o)/f;d*=h,u*=h,s(a,o,d,u)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const Uh=new N,Fh=new N,Ho=new Sc,Vo=new Sc,Wo=new Sc;class Td extends Zn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Fh.subVectors(s[0],s[1]).add(s[0]),c=Fh);const f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Uh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Uh),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(f),u),_=Math.pow(f.distanceToSquared(d),u),p=Math.pow(d.distanceToSquared(h),u);_<1e-4&&(_=1),m<1e-4&&(m=_),p<1e-4&&(p=_),Ho.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,m,_,p),Vo.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,m,_,p),Wo.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,m,_,p)}else this.curveType==="catmullrom"&&(Ho.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Vo.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Wo.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(Ho.calc(l),Vo.calc(l),Wo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Oh(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function S0(i,t){const e=1-i;return e*e*t}function b0(i,t){return 2*(1-i)*i*t}function w0(i,t){return i*i*t}function dr(i,t,e,n){return S0(i,t)+b0(i,e)+w0(i,n)}function E0(i,t){const e=1-i;return e*e*e*t}function A0(i,t){const e=1-i;return 3*e*e*i*t}function T0(i,t){return 3*(1-i)*i*i*t}function C0(i,t){return i*i*i*t}function fr(i,t,e,n,s){return E0(i,t)+A0(i,e)+T0(i,n)+C0(i,s)}class Cd extends Zn{constructor(t=new St,e=new St,n=new St,s=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new St){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(fr(t,s.x,r.x,a.x,o.x),fr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class R0 extends Zn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(fr(t,s.x,r.x,a.x,o.x),fr(t,s.y,r.y,a.y,o.y),fr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Rd extends Zn{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class P0 extends Zn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Pd extends Zn{constructor(t=new St,e=new St,n=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new St){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(dr(t,s.x,r.x,a.x),dr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class L0 extends Zn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(dr(t,s.x,r.x,a.x),dr(t,s.y,r.y,a.y),dr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ld extends Zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Oh(o,l.x,c.x,h.x,f.x),Oh(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new St().fromArray(s))}return this}}var Bh=Object.freeze({__proto__:null,ArcCurve:y0,CatmullRomCurve3:Td,CubicBezierCurve:Cd,CubicBezierCurve3:R0,EllipseCurve:yc,LineCurve:Rd,LineCurve3:P0,QuadraticBezierCurve:Pd,QuadraticBezierCurve3:L0,SplineCurve:Ld});class I0 extends Zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bh[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Bh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class zh extends I0{constructor(t){super(),this.type="Path",this.currentPoint=new St,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Rd(this.currentPoint.clone(),new St(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Pd(this.currentPoint.clone(),new St(t,e),new St(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new Cd(this.currentPoint.clone(),new St(t,e),new St(n,s),new St(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Ld(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new yc(t,e,n,s,r,a,o,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Id extends zh{constructor(t){super(t),this.uuid=Ti(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new zh().fromJSON(s))}return this}}function D0(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Dd(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=B0(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,f=l;for(let d=e;d<s;d+=e){const u=i[d],m=i[d+1];u<o&&(o=u),m<l&&(l=m),u>h&&(h=u),m>f&&(f=m)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return Cr(r,a,e,o,l,c,0),a}function Dd(i,t,e,n,s){let r;if(s===Z0(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=kh(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=kh(a/n|0,i[a],i[a+1],r);return r&&Os(r,r.next)&&(Pr(r),r=r.next),r}function Wi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Os(e,e.next)||Ne(e.prev,e,e.next)===0)){if(Pr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Cr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&V0(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?U0(i,n,s,r):N0(i)){t.push(l.i,i.i,c.i),Pr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=F0(Wi(i),t),Cr(i,t,e,n,s,r,2)):a===2&&O0(i,t,e,n,s,r):Cr(Wi(i),t,e,n,s,r,1);break}}}function N0(i){const t=i.prev,e=i,n=i.next;if(Ne(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),d=Math.max(s,r,a),u=Math.max(o,l,c);let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=f&&m.y<=u&&lr(s,o,r,l,a,c,m.x,m.y)&&Ne(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function U0(i,t,e,n){const s=i.prev,r=i,a=i.next;if(Ne(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,d=a.y,u=Math.min(o,l,c),m=Math.min(h,f,d),_=Math.max(o,l,c),p=Math.max(h,f,d),g=Zl(u,m,t,e,n),x=Zl(_,p,t,e,n);let y=i.prevZ,M=i.nextZ;for(;y&&y.z>=g&&M&&M.z<=x;){if(y.x>=u&&y.x<=_&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&lr(o,h,l,f,c,d,y.x,y.y)&&Ne(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=u&&M.x<=_&&M.y>=m&&M.y<=p&&M!==s&&M!==a&&lr(o,h,l,f,c,d,M.x,M.y)&&Ne(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=g;){if(y.x>=u&&y.x<=_&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&lr(o,h,l,f,c,d,y.x,y.y)&&Ne(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=x;){if(M.x>=u&&M.x<=_&&M.y>=m&&M.y<=p&&M!==s&&M!==a&&lr(o,h,l,f,c,d,M.x,M.y)&&Ne(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function F0(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Os(n,s)&&Ud(n,e,e.next,s)&&Rr(n,s)&&Rr(s,n)&&(t.push(n.i,e.i,s.i),Pr(e),Pr(e.next),e=i=s),e=e.next}while(e!==i);return Wi(e)}function O0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&$0(a,o)){let l=Fd(a,o);a=Wi(a,a.next),l=Wi(l,l.next),Cr(a,t,e,n,s,r,0),Cr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function B0(i,t,e,n){const s=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Dd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(X0(c))}s.sort(z0);for(let r=0;r<s.length;r++)e=k0(s[r],e);return e}function z0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function k0(i,t){const e=G0(i,t);if(!e)return t;const n=Fd(e,i);return Wi(n,n.next),Wi(e,e.next)}function G0(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,a;if(Os(i,e))return e;do{if(Os(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Nd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const f=Math.abs(s-e.y)/(n-e.x);Rr(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&H0(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function H0(i,t){return Ne(i.prev,i,t.prev)<0&&Ne(t.next,i,i.next)<0}function V0(i,t,e,n){let s=i;do s.z===0&&(s.z=Zl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,W0(s)}function W0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Zl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function X0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Nd(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function lr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Nd(i,t,e,n,s,r,a,o)}function $0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!q0(i,t)&&(Rr(i,t)&&Rr(t,i)&&Y0(i,t)&&(Ne(i.prev,i,t.prev)||Ne(i,t.prev,t))||Os(i,t)&&Ne(i.prev,i,i.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Os(i,t){return i.x===t.x&&i.y===t.y}function Ud(i,t,e,n){const s=pa(Ne(i,t,e)),r=pa(Ne(i,t,n)),a=pa(Ne(e,n,i)),o=pa(Ne(e,n,t));return!!(s!==r&&a!==o||s===0&&fa(i,e,t)||r===0&&fa(i,n,t)||a===0&&fa(e,i,n)||o===0&&fa(e,t,n))}function fa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function pa(i){return i>0?1:i<0?-1:0}function q0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ud(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Rr(i,t){return Ne(i.prev,i,i.next)<0?Ne(i,t,i.next)>=0&&Ne(i,i.prev,t)>=0:Ne(i,t,i.prev)<0||Ne(i,i.next,t)<0}function Y0(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Fd(i,t){const e=Kl(i.i,i.x,i.y),n=Kl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function kh(i,t,e,n){const s=Kl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Pr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Kl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Z0(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class K0{static triangulate(t,e,n=2){return D0(t,e,n)}}class pr{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return pr.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Gh(t),Hh(n,t);let a=t.length;e.forEach(Gh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Hh(n,e[l]);const o=K0.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Gh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Hh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Bs extends Dr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Bs(t.radius,t.detail)}}class Hs extends Dr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Hs(t.radius,t.detail)}}class fn extends Te{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,d=e/l,u=[],m=[],_=[],p=[];for(let g=0;g<h;g++){const x=g*d-a;for(let y=0;y<c;y++){const M=y*f-r;m.push(M,-x,0),_.push(0,0,1),p.push(y/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){const y=x+c*g,M=x+c*(g+1),A=x+1+c*(g+1),w=x+1+c*g;u.push(y,M,w),u.push(M,A,w)}this.setIndex(u),this.setAttribute("position",new se(m,3)),this.setAttribute("normal",new se(_,3)),this.setAttribute("uv",new se(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ka extends Te{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let f=t;const d=(e-t)/s,u=new N,m=new St;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){const g=r+p/n*a;u.x=f*Math.cos(g),u.y=f*Math.sin(g),l.push(u.x,u.y,u.z),c.push(0,0,1),m.x=(u.x/e+1)/2,m.y=(u.y/e+1)/2,h.push(m.x,m.y)}f+=d}for(let _=0;_<s;_++){const p=_*(n+1);for(let g=0;g<n;g++){const x=g+p,y=x,M=x+n+1,A=x+n+2,w=x+1;o.push(y,M,w),o.push(M,A,w)}}this.setIndex(o),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ka(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class bc extends Te{constructor(t=new Id([new St(0,.5),new St(-.5,-.5),new St(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],a=[];let o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new se(s,3)),this.setAttribute("normal",new se(r,3)),this.setAttribute("uv",new se(a,2));function c(h){const f=s.length/3,d=h.extractPoints(e);let u=d.shape;const m=d.holes;pr.isClockWise(u)===!1&&(u=u.reverse());for(let p=0,g=m.length;p<g;p++){const x=m[p];pr.isClockWise(x)===!0&&(m[p]=x.reverse())}const _=pr.triangulateShape(u,m);for(let p=0,g=m.length;p<g;p++){const x=m[p];u=u.concat(x)}for(let p=0,g=u.length;p<g;p++){const x=u[p];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let p=0,g=_.length;p<g;p++){const x=_[p],y=x[0]+f,M=x[1]+f,A=x[2]+f;n.push(y,M,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return J0(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}return new bc(n,t.curveSegments)}}function J0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class ue extends Te{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],f=new N,d=new N,u=[],m=[],_=[],p=[];for(let g=0;g<=n;g++){const x=[],y=g/n,M=a+y*o,A=t*Math.cos(M),w=Math.sqrt(t*t-A*A);let v=0;g===0&&a===0?v=.5/e:g===n&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){const R=S/e,C=s+R*r;f.x=-w*Math.cos(C),f.y=A,f.z=w*Math.sin(C),m.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),p.push(R+v,1-y),x.push(c++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<e;x++){const y=h[g][x+1],M=h[g][x],A=h[g+1][x],w=h[g+1][x+1];(g!==0||a>0)&&u.push(y,M,w),(g!==n-1||l<Math.PI)&&u.push(M,A,w)}this.setIndex(u),this.setAttribute("position",new se(m,3)),this.setAttribute("normal",new se(_,3)),this.setAttribute("uv",new se(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ue(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Si extends Te{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],h=[],f=[],d=new N,u=new N,m=new N;for(let _=0;_<=n;_++){const p=a+_/n*o;for(let g=0;g<=s;g++){const x=g/s*r;u.x=(t+e*Math.cos(p))*Math.cos(x),u.y=(t+e*Math.cos(p))*Math.sin(x),u.z=e*Math.sin(p),c.push(u.x,u.y,u.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),m.subVectors(u,d).normalize(),h.push(m.x,m.y,m.z),f.push(g/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=s;p++){const g=(s+1)*_+p-1,x=(s+1)*(_-1)+p-1,y=(s+1)*(_-1)+p,M=(s+1)*_+p;l.push(g,x,M),l.push(x,y,M)}this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Si(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function zs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(Vh(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Vh(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function an(i){const t={};for(let e=0;e<i.length;e++){const n=zs(i[e]);for(const s in n)t[s]=n[s]}return t}function Vh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Q0(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Od(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}const j0={clone:zs,merge:an};var tm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xi extends li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tm,this.fragmentShader=em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zs(t.uniforms),this.uniformsGroups=Q0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Bt().setHex(s.value);break;case"v2":this.uniforms[n].value=new St().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new De().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $t().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ce().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class nm extends Xi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ce extends li{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Da,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ni extends li{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Bt(16777215),this.specular=new Bt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Da,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=oc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class im extends li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Up,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class sm extends li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Bd extends Ee{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class rm extends Bd{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Xo=new ce,Wh=new N,Xh=new N;class am{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tr,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Wh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wh),Xh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Xo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Xo,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ar||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Xo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const ma=new N,ga=new Zi,Bn=new N;class zd extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ma,ga,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,Bn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ma,ga,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,Bn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const gi=new N,$h=new St,qh=new St;class An extends zd{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=$l*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(_o*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $l*2*Math.atan(Math.tan(_o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gi.x,gi.y).multiplyScalar(-t/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gi.x,gi.y).multiplyScalar(-t/gi.z)}getViewSize(t,e){return this.getViewBounds(t,$h,qh),e.subVectors(qh,$h)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(_o*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class kd extends zd{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class om extends am{constructor(){super(new kd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Yh extends Bd{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new om}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const vs=-90,Ms=1;class Jl extends Ee{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new An(vs,Ms,t,e);s.layers=this.layers,this.add(s);const r=new An(vs,Ms,t,e);r.layers=this.layers,this.add(r);const a=new An(vs,Ms,t,e);a.layers=this.layers,this.add(a);const o=new An(vs,Ms,t,e);o.layers=this.layers,this.add(o);const l=new An(vs,Ms,t,e);l.layers=this.layers,this.add(l);const c=new An(vs,Ms,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class lm extends An{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function Zh(i,t,e,n){const s=cm(n);switch(e){case od:return i*t;case uc:return i*t/s.components*s.byteLength;case dc:return i*t/s.components*s.byteLength;case Vi:return i*t*2/s.components*s.byteLength;case fc:return i*t*2/s.components*s.byteLength;case ld:return i*t*3/s.components*s.byteLength;case Ln:return i*t*4/s.components*s.byteLength;case pc:return i*t*4/s.components*s.byteLength;case Ea:case Aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ta:case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xl:case vl:return Math.max(i,16)*Math.max(t,8)/4;case gl:case _l:return Math.max(i,8)*Math.max(t,8)/2;case Ml:case yl:case bl:case wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sl:case La:case El:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case kl:case Gl:case Hl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Vl:case Wl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ia:case Xl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cm(i){switch(i){case gn:case id:return{byteLength:1,components:1};case Er:case sd:case qn:return{byteLength:2,components:1};case cc:case hc:return{byteLength:2,components:4};case $n:case lc:case Pn:return{byteLength:4,components:1};case rd:case ad:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ac}}));typeof window!="undefined"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ac);function Gd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function hm(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){const h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((u,m)=>u.start-m.start);let d=0;for(let u=1;u<f.length;u++){const m=f[d],_=f[u];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,f[d]=_)}f.length=d+1;for(let u=0,m=f.length;u<m;u++){const _=f[u];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var um=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dm=`#ifdef USE_ALPHAHASH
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
#endif`,fm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xm=`#ifdef USE_AOMAP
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
#endif`,_m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vm=`#ifdef USE_BATCHING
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
#endif`,Mm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ym=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wm=`#ifdef USE_IRIDESCENCE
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
#endif`,Em=`#ifdef USE_BUMPMAP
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
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Nm=`#define PI 3.141592653589793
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
} // validated`,Um=`vec3 transformedNormal = objectNormal;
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
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,km="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$m=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ym=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Km=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jm=`#ifdef USE_GRADIENTMAP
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
}`,Qm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,eg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ng=`#ifdef USE_ENVMAP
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
#endif`,ig=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,og=`PhysicalMaterial material;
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
#endif`,lg=`uniform sampler2D dfgLUT;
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
}`,cg=`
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
#endif`,hg=`#if defined( RE_IndirectDiffuse )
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
#endif`,ug=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_g=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mg=`#if defined( USE_POINTS_UV )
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
#endif`,yg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Eg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ag=`#ifdef USE_MORPHTARGETS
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
#endif`,Tg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ig=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Dg=`#ifdef USE_NORMALMAP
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
#endif`,Ng=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ug=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Og=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zg=`float getShadowMask() {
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
}`,Kg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jg=`#ifdef USE_SKINNING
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
#endif`,Qg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jg=`#ifdef USE_SKINNING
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
#endif`,tx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ex=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ix=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sx=`#ifdef USE_TRANSMISSION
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
#endif`,rx=`#ifdef USE_TRANSMISSION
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
#endif`,ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ux=`uniform sampler2D t2D;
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
}`,dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fx=`uniform float backgroundBlurriness;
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
}`,px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gx=`#include <common>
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
}`,xx=`#if DEPTH_PACKING == 3200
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
}`,_x=`#define DISTANCE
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
}`,vx=`#define DISTANCE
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
}`,Mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sx=`uniform float scale;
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
}`,bx=`uniform vec3 diffuse;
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
}`,wx=`#include <common>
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
}`,Ex=`uniform vec3 diffuse;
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
}`,Ax=`#define LAMBERT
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
}`,Tx=`#define LAMBERT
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
}`,Cx=`#define MATCAP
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
}`,Rx=`#define MATCAP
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
}`,Px=`#define NORMAL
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
}`,Lx=`#define NORMAL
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
}`,Ix=`#define PHONG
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
}`,Dx=`#define PHONG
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
}`,Nx=`#define STANDARD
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
}`,Ux=`#define STANDARD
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
}`,Fx=`#define TOON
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
}`,Ox=`#define TOON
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
}`,Bx=`uniform float size;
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
}`,zx=`uniform vec3 diffuse;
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
}`,kx=`#include <common>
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
}`,Gx=`uniform vec3 color;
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
}`,Hx=`uniform float rotation;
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
}`,Vx=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:um,alphahash_pars_fragment:dm,alphamap_fragment:fm,alphamap_pars_fragment:pm,alphatest_fragment:mm,alphatest_pars_fragment:gm,aomap_fragment:xm,aomap_pars_fragment:_m,batching_pars_vertex:vm,batching_vertex:Mm,begin_vertex:ym,beginnormal_vertex:Sm,bsdfs:bm,iridescence_fragment:wm,bumpmap_pars_fragment:Em,clipping_planes_fragment:Am,clipping_planes_pars_fragment:Tm,clipping_planes_pars_vertex:Cm,clipping_planes_vertex:Rm,color_fragment:Pm,color_pars_fragment:Lm,color_pars_vertex:Im,color_vertex:Dm,common:Nm,defaultnormal_vertex:Um,displacementmap_pars_vertex:Fm,displacementmap_vertex:Om,emissivemap_fragment:Bm,emissivemap_pars_fragment:zm,colorspace_fragment:km,colorspace_pars_fragment:Gm,envmap_fragment:Hm,envmap_common_pars_fragment:Vm,envmap_pars_fragment:Wm,envmap_pars_vertex:Xm,envmap_physical_pars_fragment:ng,envmap_vertex:$m,fog_vertex:qm,fog_pars_vertex:Ym,fog_fragment:Zm,fog_pars_fragment:Km,gradientmap_pars_fragment:Jm,lightmap_pars_fragment:Qm,lights_lambert_fragment:jm,lights_lambert_pars_fragment:tg,lights_pars_begin:eg,lights_toon_fragment:ig,lights_toon_pars_fragment:sg,lights_phong_fragment:rg,lights_phong_pars_fragment:ag,lights_physical_fragment:og,lights_physical_pars_fragment:lg,lights_fragment_begin:cg,lights_fragment_maps:hg,lights_fragment_end:ug,lightprobes_pars_fragment:dg,logdepthbuf_fragment:fg,logdepthbuf_pars_fragment:pg,logdepthbuf_pars_vertex:mg,logdepthbuf_vertex:gg,map_fragment:xg,map_pars_fragment:_g,map_particle_fragment:vg,map_particle_pars_fragment:Mg,metalnessmap_fragment:yg,metalnessmap_pars_fragment:Sg,morphinstance_vertex:bg,morphcolor_vertex:wg,morphnormal_vertex:Eg,morphtarget_pars_vertex:Ag,morphtarget_vertex:Tg,normal_fragment_begin:Cg,normal_fragment_maps:Rg,normal_pars_fragment:Pg,normal_pars_vertex:Lg,normal_vertex:Ig,normalmap_pars_fragment:Dg,clearcoat_normal_fragment_begin:Ng,clearcoat_normal_fragment_maps:Ug,clearcoat_pars_fragment:Fg,iridescence_pars_fragment:Og,opaque_fragment:Bg,packing:zg,premultiplied_alpha_fragment:kg,project_vertex:Gg,dithering_fragment:Hg,dithering_pars_fragment:Vg,roughnessmap_fragment:Wg,roughnessmap_pars_fragment:Xg,shadowmap_pars_fragment:$g,shadowmap_pars_vertex:qg,shadowmap_vertex:Yg,shadowmask_pars_fragment:Zg,skinbase_vertex:Kg,skinning_pars_vertex:Jg,skinning_vertex:Qg,skinnormal_vertex:jg,specularmap_fragment:tx,specularmap_pars_fragment:ex,tonemapping_fragment:nx,tonemapping_pars_fragment:ix,transmission_fragment:sx,transmission_pars_fragment:rx,uv_pars_fragment:ax,uv_pars_vertex:ox,uv_vertex:lx,worldpos_vertex:cx,background_vert:hx,background_frag:ux,backgroundCube_vert:dx,backgroundCube_frag:fx,cube_vert:px,cube_frag:mx,depth_vert:gx,depth_frag:xx,distance_vert:_x,distance_frag:vx,equirect_vert:Mx,equirect_frag:yx,linedashed_vert:Sx,linedashed_frag:bx,meshbasic_vert:wx,meshbasic_frag:Ex,meshlambert_vert:Ax,meshlambert_frag:Tx,meshmatcap_vert:Cx,meshmatcap_frag:Rx,meshnormal_vert:Px,meshnormal_frag:Lx,meshphong_vert:Ix,meshphong_frag:Dx,meshphysical_vert:Nx,meshphysical_frag:Ux,meshtoon_vert:Fx,meshtoon_frag:Ox,points_vert:Bx,points_frag:zx,shadow_vert:kx,shadow_frag:Gx,sprite_vert:Hx,sprite_frag:Vx},Et={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},kn={basic:{uniforms:an([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:an([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:an([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:an([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:an([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Bt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:an([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:an([Et.points,Et.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:an([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:an([Et.common,Et.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:an([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:an([Et.sprite,Et.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:an([Et.common,Et.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:an([Et.lights,Et.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};kn.physical={uniforms:an([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};const xa={r:0,b:0,g:0},Wx=new ce,Hd=new $t;Hd.set(-1,0,0,0,1,0,0,0,1);function Xx(i,t,e,n,s,r){const a=new Bt(0);let o=s===!0?0:1,l,c,h=null,f=0,d=null;function u(x){let y=x.isScene===!0?x.background:null;if(y&&y.isTexture){const M=x.backgroundBlurriness>0;y=t.get(y,M)}return y}function m(x){let y=!1;const M=u(x);M===null?p(a,o):M&&M.isColor&&(p(M,1),y=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(x,y){const M=u(y);M&&M.isCubeTexture?(c===void 0&&(c=new nt(new Re(1,1,1),new Xi({name:"BackgroundCubeMaterial",uniforms:zs(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,w,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Wx.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Hd),c.material.toneMapped=le.getTransfer(M.colorSpace)!==ve,(h!==M||f!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new nt(new fn(2,2),new Xi({name:"BackgroundMaterial",uniforms:zs(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=le.getTransfer(M.colorSpace)!==ve,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,y){x.getRGB(xa,Od(i)),e.buffers.color.setClear(xa.r,xa.g,xa.b,y,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),o=y,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,p(a,o)},render:m,addToRenderList:_,dispose:g}}function $x(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(U,O,H,L,W){let $=!1;const G=f(U,L,H,O);r!==G&&(r=G,c(r.object)),$=u(U,L,H,W),$&&m(U,L,H,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,M(U,O,H,L),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function f(U,O,H,L){const W=L.wireframe===!0;let $=n[O.id];$===void 0&&($={},n[O.id]=$);const G=U.isInstancedMesh===!0?U.id:0;let et=$[G];et===void 0&&(et={},$[G]=et);let V=et[H.id];V===void 0&&(V={},et[H.id]=V);let K=V[W];return K===void 0&&(K=d(l()),V[W]=K),K}function d(U){const O=[],H=[],L=[];for(let W=0;W<e;W++)O[W]=0,H[W]=0,L[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:H,attributeDivisors:L,object:U,attributes:{},index:null}}function u(U,O,H,L){const W=r.attributes,$=O.attributes;let G=0;const et=H.getAttributes();for(const V in et)if(et[V].location>=0){const tt=W[V];let Ct=$[V];if(Ct===void 0&&(V==="instanceMatrix"&&U.instanceMatrix&&(Ct=U.instanceMatrix),V==="instanceColor"&&U.instanceColor&&(Ct=U.instanceColor)),tt===void 0||tt.attribute!==Ct||Ct&&tt.data!==Ct.data)return!0;G++}return r.attributesNum!==G||r.index!==L}function m(U,O,H,L){const W={},$=O.attributes;let G=0;const et=H.getAttributes();for(const V in et)if(et[V].location>=0){let tt=$[V];tt===void 0&&(V==="instanceMatrix"&&U.instanceMatrix&&(tt=U.instanceMatrix),V==="instanceColor"&&U.instanceColor&&(tt=U.instanceColor));const Ct={};Ct.attribute=tt,tt&&tt.data&&(Ct.data=tt.data),W[V]=Ct,G++}r.attributes=W,r.attributesNum=G,r.index=L}function _(){const U=r.newAttributes;for(let O=0,H=U.length;O<H;O++)U[O]=0}function p(U){g(U,0)}function g(U,O){const H=r.newAttributes,L=r.enabledAttributes,W=r.attributeDivisors;H[U]=1,L[U]===0&&(i.enableVertexAttribArray(U),L[U]=1),W[U]!==O&&(i.vertexAttribDivisor(U,O),W[U]=O)}function x(){const U=r.newAttributes,O=r.enabledAttributes;for(let H=0,L=O.length;H<L;H++)O[H]!==U[H]&&(i.disableVertexAttribArray(H),O[H]=0)}function y(U,O,H,L,W,$,G){G===!0?i.vertexAttribIPointer(U,O,H,W,$):i.vertexAttribPointer(U,O,H,L,W,$)}function M(U,O,H,L){_();const W=L.attributes,$=H.getAttributes(),G=O.defaultAttributeValues;for(const et in $){const V=$[et];if(V.location>=0){let K=W[et];if(K===void 0&&(et==="instanceMatrix"&&U.instanceMatrix&&(K=U.instanceMatrix),et==="instanceColor"&&U.instanceColor&&(K=U.instanceColor)),K!==void 0){const tt=K.normalized,Ct=K.itemSize,Ht=t.get(K);if(Ht===void 0)continue;const Y=Ht.buffer,ht=Ht.type,bt=Ht.bytesPerElement,zt=ht===i.INT||ht===i.UNSIGNED_INT||K.gpuType===lc;if(K.isInterleavedBufferAttribute){const ut=K.data,Ft=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,pe=K.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let Nt=0;Nt<V.locationSize;Nt++)g(V.location+Nt,ut.meshPerAttribute);U.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Nt=0;Nt<V.locationSize;Nt++)p(V.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Nt=0;Nt<V.locationSize;Nt++)y(V.location+Nt,Ct/V.locationSize,ht,tt,Ft*bt,(pe+Ct/V.locationSize*Nt)*bt,zt)}else{if(K.isInstancedBufferAttribute){for(let ut=0;ut<V.locationSize;ut++)g(V.location+ut,K.meshPerAttribute);U.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ut=0;ut<V.locationSize;ut++)p(V.location+ut);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let ut=0;ut<V.locationSize;ut++)y(V.location+ut,Ct/V.locationSize,ht,tt,Ct*bt,Ct/V.locationSize*ut*bt,zt)}}else if(G!==void 0){const tt=G[et];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(V.location,tt);break;case 3:i.vertexAttrib3fv(V.location,tt);break;case 4:i.vertexAttrib4fv(V.location,tt);break;default:i.vertexAttrib1fv(V.location,tt)}}}}x()}function A(){R();for(const U in n){const O=n[U];for(const H in O){const L=O[H];for(const W in L){const $=L[W];for(const G in $)h($[G].object),delete $[G];delete L[W]}}delete n[U]}}function w(U){if(n[U.id]===void 0)return;const O=n[U.id];for(const H in O){const L=O[H];for(const W in L){const $=L[W];for(const G in $)h($[G].object),delete $[G];delete L[W]}}delete n[U.id]}function v(U){for(const O in n){const H=n[O];for(const L in H){const W=H[L];if(W[U.id]===void 0)continue;const $=W[U.id];for(const G in $)h($[G].object),delete $[G];delete W[U.id]}}}function S(U){for(const O in n){const H=n[O],L=U.isInstancedMesh===!0?U.id:0,W=H[L];if(W!==void 0){for(const $ in W){const G=W[$];for(const et in G)h(G[et].object),delete G[et];delete W[$]}delete H[L],Object.keys(H).length===0&&delete n[O]}}}function R(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:p,disableUnusedAttributes:x}}function qx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Yx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Ln&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const S=v===qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==gn&&v!==Pn&&!S&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Vt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:M,maxSamples:A,samples:w}}function Zx(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new _i,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){const m=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,g=i.get(f);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{const x=r?0:n,y=x*4;let M=g.clippingState||null;l.value=M,M=h(m,d,y,u);for(let A=0;A!==y;++A)M[A]=e[A];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,m){const _=f!==null?f.length:0;let p=null;if(_!==0){if(p=l.value,m!==!0||p===null){const g=u+_*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<g)&&(p=new Float32Array(g));for(let y=0,M=u;y!==_;++y,M+=4)a.copy(f[y]).applyMatrix4(x,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}class wc extends Xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new bd(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Re(5,5,5),r=new Xi({name:"CubemapFromEquirect",uniforms:zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:Ts});r.uniforms.tEquirect.value=e;const a=new nt(s,r),o=e.minFilter;return e.minFilter===Vn&&(e.minFilter=tn),new Jl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const Kh=256,Kx=3,Jx=20,Vd=256,Wd=16,Qx=3,jx=new N,t_=new Bt;class Ga{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Jl(1,10,null),this._boxMesh=new nt(new Re(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=jx}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,m=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(t_));const p=new Jl(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=m,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Kh,Yp(t))}_fromTexture(t,e){t.mapping===Ds||t.mapping===br?this._setSize(t.image.length===0?Kh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=Jh(t,!1,!1),n=Math.log2(t)-Kx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Jh(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ds||t.mapping===br?(this._cubemapMaterial===null&&(this._cubemapMaterial=jh()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qh()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=e_(),this._integrationMaterial=n_());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Wd);for(let a=0;a<=n;a++){const o=Ga.lodToRoughness(a,n);if(a>n-Qx)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(Vd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=i_());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}}function Jh(i,t,e){return new wc(i,{minFilter:Vn,generateMipmaps:t,type:qn,colorSpace:Na,depthBuffer:e})}function Nr(i,t,e){return new Xi({name:i,uniforms:t,vertexShader:ne.cube_vert,fragmentShader:e,side:dn,blending:Ts,depthTest:!1,depthWrite:!1})}function e_(){return Nr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vd}u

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
	`)}function n_(){return Nr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wd}},`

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
	`)}function i_(){return Nr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Jx}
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
	`)}function Qh(){return Nr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function jh(){return Nr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function s_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?a(d):r(d)}function r(d){if(d&&d.isTexture){const u=d.mapping;if(u===po||u===mo)if(t.has(d)){const m=t.get(d).texture;return o(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const _=new wc(m.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const u=d.mapping,m=u===po||u===mo,_=u===Ds||u===br;if(m||_){let p=e.get(d);const g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Ga(i)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{const x=d.image;return m&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new Ga(i)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,u){return u===po?d.mapping=Ds:u===mo&&(d.mapping=br),d}function l(d){let u=0;const m=6;for(let _=0;_<m;_++)d[_]!==void 0&&u++;return u===m}function c(d){const u=d.target;u.removeEventListener("dispose",c);const m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function h(d){const u=d.target;u.removeEventListener("dispose",h);const m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function r_(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ra("WebGLRenderer: "+n+" extension not supported."),s}}}function a_(i,t,e,n){const s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(const p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);const _=r.get(m);_&&(t.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(m){const _=m.attributes;for(const p in _)t.update(_[p],i.ARRAY_BUFFER)}function f(m){const _=m.index,p=m.attributes.position;let g=0;if(p===void 0)return;const x=_!==null?_.array.length:p.array.length/3-1,y=p.count>=65535?Md:vd,M=new y(Math.ceil(x/3)*6,1),A=M.array;if(_!==null){const v=_.array;g=_.version;for(let S=0,R=0;S<x;S+=3){const C=v[S+0],U=v[S+1],O=v[S+2];A[R++]=C,A[R++]=U,A[R++]=U,A[R++]=O,A[R++]=O,A[R++]=C}}else{g=p.version;for(let v=0,S=0;v<x;v+=3){const R=v+0,C=v+1,U=v+2;A[S++]=R,A[S++]=C,A[S++]=C,A[S++]=U,A[S++]=U,A[S++]=R}}M.version=g;const w=r.get(m);w&&t.remove(w),r.set(m,M)}function d(m){const _=r.get(m);if(_){const p=m.index;p!==null&&_.version<p.version&&f(m)}else f(m);return r.get(m)}function u(){for(const m in s){const _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function o_(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,f*a,u),e.update(d,n,u))}function h(f,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,u);let _=0;for(let p=0;p<u;p++)_+=d[p];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function l_(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:de("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function c_(i,t,e){const n=new WeakMap,s=new De;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==f){let R=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();const u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let y=0;u===!0&&(y=1),m===!0&&(y=2),_===!0&&(y=3);let M=o.attributes.position.count*y,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const w=new Float32Array(M*A*4*f),v=new gd(w,M,A,f);v.type=Pn,v.needsUpdate=!0;const S=y*4;for(let C=0;C<f;C++){const U=p[C],O=g[C],H=x[C],L=M*A*4*C;for(let W=0;W<U.count;W++){const $=W*S;u===!0&&(s.fromBufferAttribute(U,W),w[L+$+0]=s.x,w[L+$+1]=s.y,w[L+$+2]=s.z,w[L+$+3]=0),m===!0&&(s.fromBufferAttribute(O,W),w[L+$+4]=s.x,w[L+$+5]=s.y,w[L+$+6]=s.z,w[L+$+7]=0),_===!0&&(s.fromBufferAttribute(H,W),w[L+$+8]=s.x,w[L+$+9]=s.y,w[L+$+10]=s.z,w[L+$+11]=H.itemSize===4?s.w:1)}}d={count:f,texture:v,size:new St(M,A)},n.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];const m=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function h_(i,t,e,n,s){let r=new WeakMap;function a(c){const h=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const u_={[Zu]:"LINEAR_TONE_MAPPING",[Ku]:"REINHARD_TONE_MAPPING",[Ju]:"CINEON_TONE_MAPPING",[Qu]:"ACES_FILMIC_TONE_MAPPING",[td]:"AGX_TONE_MAPPING",[ed]:"NEUTRAL_TONE_MAPPING",[ju]:"CUSTOM_TONE_MAPPING"};function d_(i,t,e,n,s,r){const a=new Xn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Te;h.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new se([0,2,0,0,2,0],2));const f=new nm({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new nt(h,f),u=new kd(-1,1,1,-1,0,1);let m=null,_=null,p=!1,g,x=null,y=[],M=!1;this.setSize=function(A,w){a.setSize(A,w),o!==null&&o.setSize(A,w),l!==null&&l.setSize(A,w);for(let v=0;v<y.length;v++){const S=y[v];S.setSize&&S.setSize(A,w)}},this.setEffects=function(A){y=A,M=y.length>0&&y[0].isRenderPass===!0;const w=a.width,v=a.height;y.length>0&&o===null&&(o=new Xn(w,v,{type:qn,depthBuffer:!1,stencilBuffer:!1}),l=new Xn(w,v,{type:qn,depthBuffer:!1,stencilBuffer:!1}));const S=s===!0&&y.some(R=>R.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Us(w,v),r===!0&&(c.format=yi,c.type=Ns)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let R=0;R<y.length;R++){const C=y[R];C.setSize&&C.setSize(w,v),S&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(A,w){if(p||A.toneMapping===ii&&y.length===0)return!1;if(x=w,w!==null){const v=w.width,S=w.height;(a.width!==v||a.height!==S)&&this.setSize(v,S)}return M===!1&&A.setRenderTarget(a),g=A.toneMapping,A.toneMapping=ii,!0},this.hasRenderPass=function(){return M},this.end=function(A,w){A.toneMapping=g,p=!0;let v=a,S=o;for(let R=0;R<y.length;R++){const C=y[R];C.enabled!==!1&&(C.render(A,S,v,w),C.needsSwap!==!1&&(v=S,S=S===o?l:o))}if(m!==A.outputColorSpace||_!==A.toneMapping){m=A.outputColorSpace,_=A.toneMapping,f.defines={},le.getTransfer(m)===ve&&(f.defines.SRGB_TRANSFER="");const R=u_[_];R&&(f.defines[R]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=v.texture,A.setRenderTarget(x),A.render(d,u),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}const Xd=new en,$d=new Us(1,1),qd=new Ed(1),Yd=new gd,Zd=new t0,Kd=new bd,tu=[],eu=[],nu=new Float32Array(16),iu=new Float32Array(9),su=new Float32Array(4);function Vs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=tu[s];if(r===void 0&&(r=new Float32Array(s),tu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ja(i,t){let e=eu[t];e===void 0&&(e=new Int32Array(t),eu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function f_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function p_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2fv(this.addr,t),ze(e,t)}}function m_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;i.uniform3fv(this.addr,t),ze(e,t)}}function g_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4fv(this.addr,t),ze(e,t)}}function x_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;su.set(n),i.uniformMatrix2fv(this.addr,!1,su),ze(e,n)}}function __(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;iu.set(n),i.uniformMatrix3fv(this.addr,!1,iu),ze(e,n)}}function v_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;nu.set(n),i.uniformMatrix4fv(this.addr,!1,nu),ze(e,n)}}function M_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function y_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2iv(this.addr,t),ze(e,t)}}function S_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3iv(this.addr,t),ze(e,t)}}function b_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4iv(this.addr,t),ze(e,t)}}function w_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function E_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2uiv(this.addr,t),ze(e,t)}}function A_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3uiv(this.addr,t),ze(e,t)}}function T_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4uiv(this.addr,t),ze(e,t)}}function Qa(i){return i.version===0&&(i.compareFunction=ud,i.needsUpdate=!0),i}function C_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Qa($d):r=Xd,e.setTexture2D(t||r,s)}function R_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Zd,s)}function P_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Qa(qd):r=Kd,e.setTextureCube(t||r,s)}function L_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Yd,s)}function I_(i){switch(i){case 5126:return f_;case 35664:return p_;case 35665:return m_;case 35666:return g_;case 35674:return x_;case 35675:return __;case 35676:return v_;case 5124:case 35670:return M_;case 35667:case 35671:return y_;case 35668:case 35672:return S_;case 35669:case 35673:return b_;case 5125:return w_;case 36294:return E_;case 36295:return A_;case 36296:return T_;case 35678:case 36198:case 36298:case 36306:case 35682:return C_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return P_;case 36289:case 36303:case 36311:case 36292:return L_}}function D_(i,t){i.uniform1fv(this.addr,t)}function N_(i,t){const e=Vs(t,this.size,2);i.uniform2fv(this.addr,e)}function U_(i,t){const e=Vs(t,this.size,3);i.uniform3fv(this.addr,e)}function F_(i,t){const e=Vs(t,this.size,4);i.uniform4fv(this.addr,e)}function O_(i,t){const e=Vs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function B_(i,t){const e=Vs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function z_(i,t){const e=Vs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function k_(i,t){i.uniform1iv(this.addr,t)}function G_(i,t){i.uniform2iv(this.addr,t)}function H_(i,t){i.uniform3iv(this.addr,t)}function V_(i,t){i.uniform4iv(this.addr,t)}function W_(i,t){i.uniform1uiv(this.addr,t)}function X_(i,t){i.uniform2uiv(this.addr,t)}function $_(i,t){i.uniform3uiv(this.addr,t)}function q_(i,t){i.uniform4uiv(this.addr,t)}function Y_(i,t,e){const n=this.cache,s=t.length,r=Ja(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Qa($d):a=Xd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Z_(i,t,e){const n=this.cache,s=t.length,r=Ja(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Zd,r[a])}function K_(i,t,e){const n=this.cache,s=t.length,r=Ja(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Qa(qd):a=Kd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function J_(i,t,e){const n=this.cache,s=t.length,r=Ja(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Yd,r[a])}function Q_(i){switch(i){case 5126:return D_;case 35664:return N_;case 35665:return U_;case 35666:return F_;case 35674:return O_;case 35675:return B_;case 35676:return z_;case 5124:case 35670:return k_;case 35667:case 35671:return G_;case 35668:case 35672:return H_;case 35669:case 35673:return V_;case 5125:return W_;case 36294:return X_;case 36295:return $_;case 36296:return q_;case 35678:case 36198:case 36298:case 36306:case 35682:return Y_;case 35679:case 36299:case 36307:return Z_;case 35680:case 36300:case 36308:case 36293:return K_;case 36289:case 36303:case 36311:case 36292:return J_}}class j_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=I_(e.type)}}class tv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Q_(e.type)}}class ev{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const $o=/(\w+)(\])?(\[|\.)?/g;function ru(i,t){i.seq.push(t),i.map[t.id]=t}function nv(i,t,e){const n=i.name,s=n.length;for($o.lastIndex=0;;){const r=$o.exec(n),a=$o.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ru(e,c===void 0?new j_(o,i,t):new tv(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new ev(o),ru(e,f)),e=f}}}class Pa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);nv(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function au(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const iv=37297;let sv=0;function rv(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const ou=new $t;function av(i){le._getMatrix(ou,le.workingColorSpace,i);const t=`mat3( ${ou.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case Ua:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function lu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+rv(i.getShaderSource(t),o)}else return r}function ov(i,t){const e=av(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const lv={[Zu]:"Linear",[Ku]:"Reinhard",[Ju]:"Cineon",[Qu]:"ACESFilmic",[td]:"AgX",[ed]:"Neutral",[ju]:"Custom"};function cv(i,t){const e=lv[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const _a=new N;function hv(){le.getLuminanceCoefficients(_a);const i=_a.x.toFixed(4),t=_a.y.toFixed(4),e=_a.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cr).join(`
`)}function dv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function fv(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function cr(i){return i!==""}function cu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function hu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const pv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ql(i){return i.replace(pv,mv)}function mv(i,t){const e=ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ql(e)}const gv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uu(i){return i.replace(gv,xv)}function xv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function du(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const _v={[wa]:"SHADOWMAP_TYPE_PCF",[or]:"SHADOWMAP_TYPE_VSM"};function vv(i){return _v[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Mv={[br]:"ENVMAP_MODE_REFRACTION"};function yv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Mv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Sv={[oc]:"ENVMAP_BLENDING_MULTIPLY",[Ip]:"ENVMAP_BLENDING_MIX",[Dp]:"ENVMAP_BLENDING_ADD"};function bv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Sv[i.combine]||"ENVMAP_BLENDING_NONE"}function wv(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=vv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=yv(e),f=bv(e),d=uv(e),u=dv(r),m=s.createProgram();let _,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(cr).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(cr).join(`
`),p.length>0&&(p+=`
`)):(_=[du(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cr).join(`
`),p=[du(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ii?"#define TONE_MAPPING":"",e.toneMapping!==ii?ne.tonemapping_pars_fragment:"",e.toneMapping!==ii?cv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,ov("linearToOutputTexel",e.outputColorSpace),hv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(cr).join(`
`)),a=Ql(a),a=cu(a,e),a=hu(a,e),o=Ql(o),o=cu(o,e),o=hu(o,e),a=uu(a),o=uu(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=g+_+a,y=g+p+o,M=au(s,s.VERTEX_SHADER,x),A=au(s,s.FRAGMENT_SHADER,y);s.attachShader(m,M),s.attachShader(m,A),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(C){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(m)||"",O=s.getShaderInfoLog(M)||"",H=s.getShaderInfoLog(A)||"",L=U.trim(),W=O.trim(),$=H.trim();let G=!0,et=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,A);else{const V=lu(s,M,"vertex"),K=lu(s,A,"fragment");de("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+V+`
`+K)}else L!==""?Vt("WebGLProgram: Program Info Log:",L):(W===""||$==="")&&(et=!1);et&&(C.diagnostics={runnable:G,programLog:L,vertexShader:{log:W,prefix:_},fragmentShader:{log:$,prefix:p}})}s.deleteShader(M),s.deleteShader(A),v=new Pa(s,m),S=fv(s,m)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(m,iv)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=sv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=A,this}let Ev=0;class Av{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Tv(t),e.set(t,n)),n}}class Tv{constructor(t){this.id=Ev++,this.code=t,this.usedTimes=0}}function Cv(i){return i===Vi||i===La||i===Ia}function Rv(i,t,e,n,s,r){const a=new xd,o=new Av,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,S,R,C,U,O){const H=C.fog,L=U.geometry,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,$=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,G=t.get(v.envMap||W,$),et=d[v.type];let V=n.precision;v.precision!==null&&(V=n.getMaxPrecision(v.precision),V!==v.precision&&Vt("WebGLProgram.getParameters:",v.precision,"not supported, using",V,"instead."));const K=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,tt=K!==void 0?K.length:0;let Ct=0;L.morphAttributes.position!==void 0&&(Ct=1),L.morphAttributes.normal!==void 0&&(Ct=2),L.morphAttributes.color!==void 0&&(Ct=3);let Ht,Y,ht,bt;if(et){const wt=kn[et];Ht=wt.vertexShader,Y=wt.fragmentShader}else{Ht=v.vertexShader,Y=v.fragmentShader;const wt=o.getVertexShaderStage(v),_e=o.getFragmentShaderStage(v);o.update(v,wt,_e),ht=wt.id,bt=_e.id}const zt=i.getRenderTarget(),ut=i.state.buffers.depth.getReversed(),Ft=U.isInstancedMesh===!0,pe=U.isBatchedMesh===!0,Nt=!!v.map,Jt=!!v.matcap,ie=!!G,Yt=ie&&G.isPMREMTexture===!0,Zt=!!v.aoMap,be=!!v.lightMap,ye=!!v.bumpMap&&v.wireframe===!1,ge=!!v.normalMap,nn=!!v.displacementMap,gt=!!v.emissiveMap,it=!!v.metalnessMap,ot=!!v.roughnessMap,Tt=v.anisotropy>0,P=v.clearcoat>0,Wt=v.diffuseRoughness>0,Qt=v.dispersion>0,te=v.retroreflectivity>0,at=v.iridescence>0,Kt=v.sheen>0,Rt=v.transmission>0,Xt=Tt&&!!v.anisotropyMap,T=P&&!!v.clearcoatMap,b=P&&!!v.clearcoatNormalMap,B=P&&!!v.clearcoatRoughnessMap,st=Wt&&!!v.diffuseRoughnessMap,j=at&&!!v.iridescenceMap,dt=at&&!!v.iridescenceThicknessMap,_t=Kt&&!!v.sheenColorMap,Z=Kt&&!!v.sheenRoughnessMap,J=!!v.specularMap,pt=!!v.specularColorMap,I=!!v.specularIntensityMap,Q=Rt&&!!v.transmissionMap,q=Rt&&!!v.thicknessMap,mt=!!v.gradientMap,ct=!!v.alphaMap,ft=v.alphaTest>0,kt=!!v.alphaHash,ee=!!v.extensions;let rt=ii;v.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(rt=i.toneMapping);const Gt=Yt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,jt={shaderID:et,shaderType:v.type,shaderName:v.name,vertexShader:Ht,fragmentShader:Y,defines:v.defines,customVertexShaderID:ht,customFragmentShaderID:bt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:V,batching:pe,batchingColor:pe&&U._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&U.instanceColor!==null,instancingMorph:Ft&&U.morphTexture!==null,outputColorSpace:zt===null?i.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Nt,matcap:Jt,envMap:ie,envMapMode:ie&&G.mapping,envMapPMREM:Yt,envMapMaxLod:Yt?Gt.length-1:null,envMapSize:Yt?Gt[0].width:null,aoMap:Zt,lightMap:be,bumpMap:ye,normalMap:ge,displacementMap:nn,emissiveMap:gt,normalMapObjectSpace:ge&&v.normalMapType===Fp,normalMapTangentSpace:ge&&v.normalMapType===Da,packedNormalMap:ge&&v.normalMapType===Da&&Cv(v.normalMap.format),metalnessMap:it,roughnessMap:ot,anisotropy:Tt,anisotropyMap:Xt,clearcoat:P,clearcoatMap:T,clearcoatNormalMap:b,clearcoatRoughnessMap:B,diffuseRoughness:Wt,diffuseRoughnessMap:st,dispersion:Qt,retroreflection:te,iridescence:at,iridescenceMap:j,iridescenceThicknessMap:dt,sheen:Kt,sheenColorMap:_t,sheenRoughnessMap:Z,specularMap:J,specularColorMap:pt,specularIntensityMap:I,transmission:Rt,transmissionMap:Q,thicknessMap:q,gradientMap:mt,opaque:v.transparent===!1&&v.blending===ur&&v.alphaToCoverage===!1,alphaMap:ct,alphaTest:ft,alphaHash:kt,combine:v.combine,mapUv:Nt&&u(v.map.channel),aoMapUv:Zt&&u(v.aoMap.channel),lightMapUv:be&&u(v.lightMap.channel),bumpMapUv:ye&&u(v.bumpMap.channel),normalMapUv:ge&&u(v.normalMap.channel),displacementMapUv:nn&&u(v.displacementMap.channel),emissiveMapUv:gt&&u(v.emissiveMap.channel),metalnessMapUv:it&&u(v.metalnessMap.channel),roughnessMapUv:ot&&u(v.roughnessMap.channel),anisotropyMapUv:Xt&&u(v.anisotropyMap.channel),clearcoatMapUv:T&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&u(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&u(v.diffuseRoughnessMap.channel),iridescenceMapUv:j&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:Z&&u(v.sheenRoughnessMap.channel),specularMapUv:J&&u(v.specularMap.channel),specularColorMapUv:pt&&u(v.specularColorMap.channel),specularIntensityMapUv:I&&u(v.specularIntensityMap.channel),transmissionMapUv:Q&&u(v.transmissionMap.channel),thicknessMapUv:q&&u(v.thicknessMap.channel),alphaMapUv:ct&&u(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ge||Tt),vertexNormals:!!L.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!L.attributes.uv&&(Nt||ct),fog:!!H,useFog:v.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||L.attributes.normal===void 0&&ge===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ut,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:Ct,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:O.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:Nt&&v.map.isVideoTexture===!0&&le.getTransfer(v.map.colorSpace)===ve,decodeVideoTextureEmissive:gt&&v.emissiveMap.isVideoTexture===!0&&le.getTransfer(v.emissiveMap.colorSpace)===ve,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Pe,flipSided:v.side===dn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ee&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&v.extensions.multiDraw===!0||pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return jt.vertexUv1s=l.has(1),jt.vertexUv2s=l.has(2),jt.vertexUv3s=l.has(3),l.clear(),jt}function _(v){const S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(const R in v.defines)S.push(R),S.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(p(S,v),g(S,v),S.push(i.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function p(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function g(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function x(v){const S=d[v.type];let R;if(S){const C=kn[S];R=j0.clone(C.uniforms)}else R=v.uniforms;return R}function y(v,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new wv(i,S,v,s),c.push(R),h.set(S,R)),R}function M(v){if(--v.usedTimes===0){const S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function A(v){o.remove(v)}function w(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:x,acquireProgram:y,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:w}}function Pv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Lv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function fu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function pu(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function o(d,u,m,_,p,g){let x=i[t];return x===void 0?(x={id:d.id,object:d,geometry:u,material:m,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:g},i[t]=x):(x.id=d.id,x.object=d,x.geometry=u,x.material=m,x.materialVariant=a(d),x.groupOrder=_,x.renderOrder=d.renderOrder,x.z=p,x.group=g),t++,x}function l(d,u,m,_,p,g,x){x.reversedDepth===!0&&(p=-p);const y=o(d,u,m,_,p,g);m.transmission>0?n.push(y):m.transparent===!0?s.push(y):e.push(y)}function c(d,u,m,_,p,g){const x=o(d,u,m,_,p,g);m.transmission>0?n.unshift(x):m.transparent===!0?s.unshift(x):e.unshift(x)}function h(d,u){e.length>1&&e.sort(d||Lv),n.length>1&&n.sort(u||fu),s.length>1&&s.sort(u||fu)}function f(){for(let d=t,u=i.length;d<u;d++){const m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Iv(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new pu,i.set(n,[a])):s>=r.length?(a=new pu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Dv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Bt};break;case"SpotLight":e={position:new N,direction:new N,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function Nv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Uv=0;function Fv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ov(i){const t=new Dv,e=Nv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);const s=new N,r=new ce,a=new ce;function o(c){let h=0,f=0,d=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let u=0,m=0,_=0,p=0,g=0,x=0,y=0,M=0,A=0,w=0,v=0,S=0,R=0,C=0;c.sort(Fv);for(let O=0,H=c.length;O<H;O++){const L=c[O],W=L.color,$=L.intensity,G=L.distance;let et=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Vi?et=L.shadow.map.texture:et=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=W.r*$,f+=W.g*$,d+=W.b*$;else if(L.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(L.sh.coefficients[V],$);C++}else if(L.isSunLight){const V=t.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const K=L.shadow,tt=e.get(L);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[m]=tt,n.sunShadowMap[m]=et;const Ct=K.getViewportCount();for(let Ht=0;Ht<Ct;Ht++)n.sunShadowMatrix[_+Ht]=K.getMatrix(Ht),n.sunShadowCascade[_+Ht]=K._cascadeData[Ht];_+=Ct,m++}n.sun[u]=V,u++}else if(L.isDirectionalLight){const V=t.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const K=L.shadow,tt=e.get(L);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,n.directionalShadow[p]=tt,n.directionalShadowMap[p]=et,n.directionalShadowMatrix[p]=L.shadow.matrix,A++}n.directional[p]=V,p++}else if(L.isSpotLight){const V=t.get(L);V.position.setFromMatrixPosition(L.matrixWorld),V.color.copy(W).multiplyScalar($),V.distance=G,V.coneCos=Math.cos(L.angle),V.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),V.decay=L.decay,n.spot[x]=V;const K=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,K.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[x]=K.matrix,L.castShadow){const tt=e.get(L);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,n.spotShadow[x]=tt,n.spotShadowMap[x]=et,v++}x++}else if(L.isRectAreaLight){const V=t.get(L);V.color.copy(W).multiplyScalar($),V.halfWidth.set(L.width*.5,0,0),V.halfHeight.set(0,L.height*.5,0),n.rectArea[y]=V,y++}else if(L.isPointLight){const V=t.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),V.distance=L.distance,V.decay=L.decay,L.castShadow){const K=L.shadow,tt=e.get(L);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,tt.shadowCameraNear=K.camera.near,tt.shadowCameraFar=K.camera.far,n.pointShadow[g]=tt,n.pointShadowMap[g]=et,n.pointShadowMatrix[g]=L.shadow.matrix,w++}n.point[g]=V,g++}else if(L.isHemisphereLight){const V=t.get(L);V.skyColor.copy(L.color).multiplyScalar($),V.groundColor.copy(L.groundColor).multiplyScalar($),n.hemi[M]=V,M++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;const U=n.hash;(U.sunLength!==u||U.directionalLength!==p||U.pointLength!==g||U.spotLength!==x||U.rectAreaLength!==y||U.hemiLength!==M||U.numSunShadows!==m||U.numDirectionalShadows!==A||U.numPointShadows!==w||U.numSpotShadows!==v||U.numSpotMaps!==S||U.numLightProbes!==C)&&(n.sun.length=u,n.directional.length=p,n.spot.length=x,n.rectArea.length=y,n.point.length=g,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,U.sunLength=u,U.directionalLength=p,U.pointLength=g,U.spotLength=x,U.rectAreaLength=y,U.hemiLength=M,U.numSunShadows=m,U.numDirectionalShadows=A,U.numPointShadows=w,U.numSpotShadows=v,U.numSpotMaps=S,U.numLightProbes=C,n.version=Uv++)}function l(c,h){let f=0,d=0,u=0,m=0,_=0,p=0;const g=h.matrixWorldInverse;for(let x=0,y=c.length;x<y;x++){const M=c[x];if(M.isSunLight){const A=n.sun[f];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),f++}else if(M.isDirectionalLight){const A=n.directional[d];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),d++}else if(M.isSpotLight){const A=n.spot[m];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),m++}else if(M.isRectAreaLight){const A=n.rectArea[_];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){const A=n.point[u];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){const A=n.hemi[p];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function mu(i){const t=new Ov(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Bv(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new mu(i),t.set(s,[o])):r>=a.length?(o=new mu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const zv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kv=`uniform sampler2D shadow_pass;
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
}`,Gv=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],Hv=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],gu=new ce,rr=new N,qo=new N;function Vv(i,t,e){let n=new Tr;const s=new St,r=new St,a=new De,o=new im,l=new sm,c={},h=e.maxTextureSize,f={[Un]:dn,[dn]:Un,[Pe]:Pe},d=new Xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:zv,fragmentShader:kv}),u=d.clone();u.defines.HORIZONTAL_PASS=1;const m=new Te;m.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new nt(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wa;let g=this.type;this.render=function(w,v,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===fp&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wa);const R=i.getRenderTarget(),C=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ts),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const H=g!==this.type;H&&v.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(W=>W.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,W=w.length;L<W;L++){const $=w[L],G=$.shadow;if(G===void 0){Vt("WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const et=G.getFrameExtents();s.multiply(et),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,G.mapSize.y=r.y));const V=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=V,G.map===null||H===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===or){if($.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Xn(s.x,s.y,{format:Vi,type:qn,minFilter:tn,magFilter:tn,generateMipmaps:!1}),G.map.texture.name=$.name+".shadowMap",G.map.depthTexture=new Us(s.x,s.y,Pn),G.map.depthTexture.name=$.name+".shadowMapDepth",G.map.depthTexture.format=wi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ye,G.map.depthTexture.magFilter=Ye}else $.isPointLight?(G.map=new wc(s.x),G.map.depthTexture=new Ed(s.x,$n)):(G.map=new Xn(s.x,s.y),G.map.depthTexture=new Us(s.x,s.y,$n)),G.map.depthTexture.name=$.name+".shadowMap",G.map.depthTexture.format=wi,this.type===wa?(G.map.depthTexture.compareFunction=V?hd:cd,G.map.depthTexture.minFilter=tn,G.map.depthTexture.magFilter=tn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ye,G.map.depthTexture.magFilter=Ye);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);const K=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();$.isPointLight!==!0&&G.updateMatrices($,S);const tt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:S.layers;for(let Ct=0;Ct<K;Ct++){const Ht=G.getCamera(Ct);if($.isPointLight){const Y=G.camera,ht=G.matrix,bt=$.distance||Y.far;bt!==Y.far&&(Y.far=bt,Y.updateProjectionMatrix()),rr.setFromMatrixPosition($.matrixWorld),Y.position.copy(rr),qo.copy(Y.position),qo.add(Gv[Ct]),Y.up.copy(Hv[Ct]),Y.lookAt(qo),Y.updateMatrixWorld(),ht.makeTranslation(-rr.x,-rr.y,-rr.z),gu.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),G._frustum.setFromProjectionMatrix(gu,Y.coordinateSystem,Y.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,Ct),i.clear();else{Ct===0&&(i.setRenderTarget(G.map),i.clear());const Y=G.getViewport(Ct);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),O.viewport(a)}n=G.getFrustum(Ct),M(v,S,Ht,$,tt,this.type)}G.isPointLightShadow!==!0&&this.type===or&&x(G,S),G.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(R,C,U)};function x(w,v){const S=t.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null?w.mapPass=new Xn(s.x,s.y,{format:Vi,type:qn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(v,null,S,d,_,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(v,null,S,u,_,null)}function y(w,v,S,R){let C=null;const U=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(U!==void 0)C=U;else if(C=S.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const O=C.uuid,H=v.uuid;let L=c[O];L===void 0&&(L={},c[O]=L);let W=L[H];W===void 0&&(W=C.clone(),L[H]=W,v.addEventListener("dispose",A)),C=W}if(C.visible=v.visible,C.wireframe=v.wireframe,R===or?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:f[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const O=i.properties.get(C);O.light=S}return C}function M(w,v,S,R,C,U){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&U===or)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);const L=t.update(w),W=w.material;if(Array.isArray(W)){const $=L.groups;for(let G=0,et=$.length;G<et;G++){const V=$[G],K=W[V.materialIndex];if(K&&K.visible){const tt=y(w,K,R,U);w.onBeforeShadow(i,w,v,S,L,tt,V),i.renderBufferDirect(S,null,L,tt,w,V),w.onAfterShadow(i,w,v,S,L,tt,V)}}}else if(W.visible){const $=y(w,W,R,U);w.onBeforeShadow(i,w,v,S,L,$,null),i.renderBufferDirect(S,null,L,$,w,null),w.onAfterShadow(i,w,v,S,L,$,null)}}const H=w.children;for(let L=0,W=H.length;L<W;L++)M(H[L],v,S,R,C,U)}function A(w){w.target.removeEventListener("dispose",A);for(const S in c){const R=c[S],C=w.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}function Wv(i,t){function e(){let I=!1;const Q=new De;let q=null;const mt=new De(0,0,0,0);return{setMask:function(ct){q!==ct&&!I&&(i.colorMask(ct,ct,ct,ct),q=ct)},setLocked:function(ct){I=ct},setClear:function(ct,ft,kt,ee,rt){rt===!0&&(ct*=ee,ft*=ee,kt*=ee),Q.set(ct,ft,kt,ee),mt.equals(Q)===!1&&(i.clearColor(ct,ft,kt,ee),mt.copy(Q))},reset:function(){I=!1,q=null,mt.set(-1,0,0,0)}}}function n(){let I=!1,Q=!1,q=null,mt=null,ct=null;return{setReversed:function(ft){if(Q!==ft){const kt=t.get("EXT_clip_control");ft?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),Q=ft;const ee=ct;ct=null,this.setClear(ee)}},getReversed:function(){return Q},setTest:function(ft){ft?ut(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(ft){q!==ft&&!I&&(i.depthMask(ft),q=ft)},setFunc:function(ft){if(Q&&(ft=$p[ft]),mt!==ft){switch(ft){case ll:i.depthFunc(i.NEVER);break;case cl:i.depthFunc(i.ALWAYS);break;case hl:i.depthFunc(i.LESS);break;case Sr:i.depthFunc(i.LEQUAL);break;case ul:i.depthFunc(i.EQUAL);break;case dl:i.depthFunc(i.GEQUAL);break;case fl:i.depthFunc(i.GREATER);break;case pl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=ft}},setLocked:function(ft){I=ft},setClear:function(ft){ct!==ft&&(ct=ft,Q&&(ft=1-ft),i.clearDepth(ft))},reset:function(){I=!1,q=null,mt=null,ct=null,Q=!1}}}function s(){let I=!1,Q=null,q=null,mt=null,ct=null,ft=null,kt=null,ee=null,rt=null;return{setTest:function(Gt){I||(Gt?ut(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(Gt){Q!==Gt&&!I&&(i.stencilMask(Gt),Q=Gt)},setFunc:function(Gt,jt,wt){(q!==Gt||mt!==jt||ct!==wt)&&(i.stencilFunc(Gt,jt,wt),q=Gt,mt=jt,ct=wt)},setOp:function(Gt,jt,wt){(ft!==Gt||kt!==jt||ee!==wt)&&(i.stencilOp(Gt,jt,wt),ft=Gt,kt=jt,ee=wt)},setLocked:function(Gt){I=Gt},setClear:function(Gt){rt!==Gt&&(i.clearStencil(Gt),rt=Gt)},reset:function(){I=!1,Q=null,q=null,mt=null,ct=null,ft=null,kt=null,ee=null,rt=null}}}const r=new e,a=new n,o=new s;let l={};const c=new WeakMap;let h={},f={},d={},u=new WeakMap,m=[],_=null,p=!1,g=null,x=null,y=null,M=null,A=null,w=null,v=null,S=new Bt(0,0,0),R=0,C=!1,U=null,O=null,H=null,L=null,W=null;const $=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,et=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=et>=1):V.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=et>=2);let K=null,tt={};const Ct=i.getParameter(i.SCISSOR_BOX),Ht=i.getParameter(i.VIEWPORT),Y=new De().fromArray(Ct),ht=new De().fromArray(Ht);function bt(I,Q,q,mt){const ct=new Uint8Array(4),ft=i.createTexture();i.bindTexture(I,ft),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<q;kt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(Q+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return ft}const zt={};zt[i.TEXTURE_2D]=bt(i.TEXTURE_2D,i.TEXTURE_2D,1),zt[i.TEXTURE_CUBE_MAP]=bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[i.TEXTURE_2D_ARRAY]=bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),zt[i.TEXTURE_3D]=bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ut(i.DEPTH_TEST),a.setFunc(Sr),ye(!1),ge(ih),ut(i.CULL_FACE),Zt(Ts);function ut(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Ft(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function pe(I,Q){return d[I]!==Q?(i.bindFramebuffer(I,Q),d[I]=Q,I===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Q),I===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Q),!0):!1}function Nt(I,Q){let q=m,mt=!1;if(I){q=u.get(Q),q===void 0&&(q=[],u.set(Q,q));const ct=I.textures;if(q.length!==ct.length||q[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,kt=ct.length;ft<kt;ft++)q[ft]=i.COLOR_ATTACHMENT0+ft;q.length=ct.length,mt=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,mt=!0);mt&&i.drawBuffers(q)}function Jt(I){return _!==I?(i.useProgram(I),_=I,!0):!1}const ie={[bs]:i.FUNC_ADD,[mp]:i.FUNC_SUBTRACT,[gp]:i.FUNC_REVERSE_SUBTRACT};ie[xp]=i.MIN,ie[_p]=i.MAX;const Yt={[vp]:i.ZERO,[Mp]:i.ONE,[yp]:i.SRC_COLOR,[qu]:i.SRC_ALPHA,[Tp]:i.SRC_ALPHA_SATURATE,[Ep]:i.DST_COLOR,[bp]:i.DST_ALPHA,[Sp]:i.ONE_MINUS_SRC_COLOR,[Yu]:i.ONE_MINUS_SRC_ALPHA,[Ap]:i.ONE_MINUS_DST_COLOR,[wp]:i.ONE_MINUS_DST_ALPHA,[Cp]:i.CONSTANT_COLOR,[Rp]:i.ONE_MINUS_CONSTANT_COLOR,[Pp]:i.CONSTANT_ALPHA,[Lp]:i.ONE_MINUS_CONSTANT_ALPHA};function Zt(I,Q,q,mt,ct,ft,kt,ee,rt,Gt){if(I===Ts){p===!0&&(Ft(i.BLEND),p=!1);return}if(p===!1&&(ut(i.BLEND),p=!0),I!==pp){if(I!==g||Gt!==C){if((x!==bs||A!==bs)&&(i.blendEquation(i.FUNC_ADD),x=bs,A=bs),Gt)switch(I){case ur:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Se:i.blendFunc(i.ONE,i.ONE);break;case sh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:de("WebGLState: Invalid blending: ",I);break}else switch(I){case ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Se:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sh:de("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rh:de("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:de("WebGLState: Invalid blending: ",I);break}y=null,M=null,w=null,v=null,S.set(0,0,0),R=0,g=I,C=Gt}return}ct=ct||Q,ft=ft||q,kt=kt||mt,(Q!==x||ct!==A)&&(i.blendEquationSeparate(ie[Q],ie[ct]),x=Q,A=ct),(q!==y||mt!==M||ft!==w||kt!==v)&&(i.blendFuncSeparate(Yt[q],Yt[mt],Yt[ft],Yt[kt]),y=q,M=mt,w=ft,v=kt),(ee.equals(S)===!1||rt!==R)&&(i.blendColor(ee.r,ee.g,ee.b,rt),S.copy(ee),R=rt),g=I,C=!1}function be(I,Q){I.side===Pe?Ft(i.CULL_FACE):ut(i.CULL_FACE);let q=I.side===dn;Q&&(q=!q),ye(q),I.blending===ur&&I.transparent===!1?Zt(Ts):Zt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const mt=I.stencilWrite;o.setTest(mt),mt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),gt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function ye(I){U!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),U=I)}function ge(I){I!==up?(ut(i.CULL_FACE),I!==O&&(I===ih?i.cullFace(i.BACK):I===dp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),O=I}function nn(I){I!==H&&(G&&i.lineWidth(I),H=I)}function gt(I,Q,q){I?(ut(i.POLYGON_OFFSET_FILL),(L!==Q||W!==q)&&(L=Q,W=q,a.getReversed()&&(Q=-Q,q=-q),i.polygonOffset(Q,q))):Ft(i.POLYGON_OFFSET_FILL)}function it(I){I?ut(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function ot(I){I===void 0&&(I=i.TEXTURE0+$-1),K!==I&&(i.activeTexture(I),K=I)}function Tt(I,Q,q){q===void 0&&(K===null?q=i.TEXTURE0+$-1:q=K);let mt=tt[q];mt===void 0&&(mt={type:void 0,texture:void 0},tt[q]=mt),(mt.type!==I||mt.texture!==Q)&&(K!==q&&(i.activeTexture(q),K=q),i.bindTexture(I,Q||zt[I]),mt.type=I,mt.texture=Q)}function P(){const I=tt[K];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Wt(){try{i.compressedTexImage2D(...arguments)}catch(I){de("WebGLState:",I)}}function Qt(){try{i.compressedTexImage3D(...arguments)}catch(I){de("WebGLState:",I)}}function te(){try{i.texSubImage2D(...arguments)}catch(I){de("WebGLState:",I)}}function at(){try{i.texSubImage3D(...arguments)}catch(I){de("WebGLState:",I)}}function Kt(){try{i.compressedTexSubImage2D(...arguments)}catch(I){de("WebGLState:",I)}}function Rt(){try{i.compressedTexSubImage3D(...arguments)}catch(I){de("WebGLState:",I)}}function Xt(){try{i.texStorage2D(...arguments)}catch(I){de("WebGLState:",I)}}function T(){try{i.texStorage3D(...arguments)}catch(I){de("WebGLState:",I)}}function b(){try{i.texImage2D(...arguments)}catch(I){de("WebGLState:",I)}}function B(){try{i.texImage3D(...arguments)}catch(I){de("WebGLState:",I)}}function st(I){return f[I]!==void 0?f[I]:i.getParameter(I)}function j(I,Q){f[I]!==Q&&(i.pixelStorei(I,Q),f[I]=Q)}function dt(I){Y.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Y.copy(I))}function _t(I){ht.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),ht.copy(I))}function Z(I,Q){let q=c.get(Q);q===void 0&&(q=new WeakMap,c.set(Q,q));let mt=q.get(I);mt===void 0&&(mt=i.getUniformBlockIndex(Q,I.name),i.uniformBlockBinding(Q,mt,mt),q.set(I,mt))}function J(I,Q,q){const ct=c.get(Q).get(I);l[ct]!==q&&(i.bindBufferBase(i.UNIFORM_BUFFER,ct,q),l[ct]=q)}function pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},K=null,tt={},d={},l={},u=new WeakMap,m=[],_=null,p=!1,g=null,x=null,y=null,M=null,A=null,w=null,v=null,S=new Bt(0,0,0),R=0,C=!1,U=null,O=null,H=null,L=null,W=null,Y.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ut,disable:Ft,bindFramebuffer:pe,drawBuffers:Nt,useProgram:Jt,setBlending:Zt,setMaterial:be,setFlipSided:ye,setCullFace:ge,setLineWidth:nn,setPolygonOffset:gt,setScissorTest:it,activeTexture:ot,bindTexture:Tt,unbindTexture:P,compressedTexImage2D:Wt,compressedTexImage3D:Qt,texImage2D:b,texImage3D:B,pixelStorei:j,getParameter:st,updateUBOMapping:Z,uniformBlockBinding:J,texStorage2D:Xt,texStorage3D:T,texSubImage2D:te,texSubImage3D:at,compressedTexSubImage2D:Kt,compressedTexSubImage3D:Rt,scissor:dt,viewport:_t,reset:pt}}function Xv(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new St,h=new WeakMap,f=new Set;let d;const u=new WeakMap,m=new Set,_=new FinalizationRegistry(T=>m.delete(T));let p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,b){return p?new OffscreenCanvas(T,b):Fa("canvas")}function x(T,b,B){let st=1;const j=Xt(T);if((j.width>B||j.height>B)&&(st=B/Math.max(j.width,j.height)),st<1)if(typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&T instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&T instanceof ImageBitmap||typeof VideoFrame!="undefined"&&T instanceof VideoFrame){const dt=Math.floor(st*j.width),_t=Math.floor(st*j.height);d===void 0&&(d=g(dt,_t));const Z=b?g(dt,_t):d;return Z.width=dt,Z.height=_t,Z.getContext("2d").drawImage(T,0,0,dt,_t),Vt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+dt+"x"+_t+")."),Z}else return"data"in T&&Vt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),T;return T}function y(T){return T.generateMipmaps}function M(T){i.generateMipmap(T)}function A(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(T,b,B,st,j,dt=!1){if(T!==null){if(i[T]!==void 0)return i[T];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let _t;st&&(_t=t.get("EXT_texture_norm16"),_t||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=b;if(b===i.RED&&(B===i.FLOAT&&(Z=i.R32F),B===i.HALF_FLOAT&&(Z=i.R16F),B===i.UNSIGNED_BYTE&&(Z=i.R8),B===i.UNSIGNED_SHORT&&_t&&(Z=_t.R16_EXT),B===i.SHORT&&_t&&(Z=_t.R16_SNORM_EXT)),b===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.R8UI),B===i.UNSIGNED_SHORT&&(Z=i.R16UI),B===i.UNSIGNED_INT&&(Z=i.R32UI),B===i.BYTE&&(Z=i.R8I),B===i.SHORT&&(Z=i.R16I),B===i.INT&&(Z=i.R32I)),b===i.RG&&(B===i.FLOAT&&(Z=i.RG32F),B===i.HALF_FLOAT&&(Z=i.RG16F),B===i.UNSIGNED_BYTE&&(Z=i.RG8),B===i.UNSIGNED_SHORT&&_t&&(Z=_t.RG16_EXT),B===i.SHORT&&_t&&(Z=_t.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RG8UI),B===i.UNSIGNED_SHORT&&(Z=i.RG16UI),B===i.UNSIGNED_INT&&(Z=i.RG32UI),B===i.BYTE&&(Z=i.RG8I),B===i.SHORT&&(Z=i.RG16I),B===i.INT&&(Z=i.RG32I)),b===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),B===i.UNSIGNED_INT&&(Z=i.RGB32UI),B===i.BYTE&&(Z=i.RGB8I),B===i.SHORT&&(Z=i.RGB16I),B===i.INT&&(Z=i.RGB32I)),b===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),B===i.UNSIGNED_INT&&(Z=i.RGBA32UI),B===i.BYTE&&(Z=i.RGBA8I),B===i.SHORT&&(Z=i.RGBA16I),B===i.INT&&(Z=i.RGBA32I)),b===i.RGB&&(B===i.UNSIGNED_SHORT&&_t&&(Z=_t.RGB16_EXT),B===i.SHORT&&_t&&(Z=_t.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),b===i.RGBA){const J=dt?Ua:le.getTransfer(j);B===i.FLOAT&&(Z=i.RGBA32F),B===i.HALF_FLOAT&&(Z=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Z=J===ve?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&_t&&(Z=_t.RGBA16_EXT),B===i.SHORT&&_t&&(Z=_t.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(T,b){let B;return T?b===null||b===$n||b===Ns?B=i.DEPTH24_STENCIL8:b===Pn?B=i.DEPTH32F_STENCIL8:b===Er&&(B=i.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===$n||b===Ns?B=i.DEPTH_COMPONENT24:b===Pn?B=i.DEPTH_COMPONENT32F:b===Er&&(B=i.DEPTH_COMPONENT16),B}function S(T,b){return y(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ye&&T.minFilter!==tn?Math.log2(Math.max(b.width,b.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?b.mipmaps.length:1}function R(T){const b=new WeakRef(T);n.get(T).__ref=b,m.add(b),_.register(T,b,b)}function C(T){const b=n.get(T).__ref;b!==void 0&&(m.delete(b),_.unregister(b))}function U(T){H(T.target)}function O(T){L(T.target)}function H(T){T.removeEventListener("dispose",U),C(T),$(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&f.delete(T)}function L(T){T.removeEventListener("dispose",O),C(T),et(T)}function W(){for(const T of m){const b=T.deref();b!==void 0&&(b.isRenderTarget===!0?L(b):H(b))}m.clear(),f.clear()}function $(T){const b=n.get(T);if(b.__webglInit===void 0)return;const B=T.source,st=u.get(B);if(st){const j=st[b.__cacheKey];j.usedTimes--,j.usedTimes===0&&G(T),Object.keys(st).length===0&&u.delete(B)}n.remove(T)}function G(T){const b=n.get(T);i.deleteTexture(b.__webglTexture);const B=T.source,st=u.get(B);delete st[b.__cacheKey],a.memory.textures--}function et(T){const b=n.get(T);b.__depthDisposeCallback&&b.__depthDisposeCallback();const B=T.depthTexture;if(B&&B.renderTarget===T&&H(B),T.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let dt=0;dt<b.__webglFramebuffer[j].length;dt++)i.deleteFramebuffer(b.__webglFramebuffer[j][dt]);else i.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)i.deleteFramebuffer(b.__webglFramebuffer[j]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const st=T.textures;for(let j=0,dt=st.length;j<dt;j++){const _t=n.get(st[j]);_t.__webglTexture&&(i.deleteTexture(_t.__webglTexture),a.memory.textures--),n.remove(st[j])}n.remove(T)}let V=0;function K(){V=0}function tt(){return V}function Ct(T){V=T}function Ht(){const T=V;return T>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,T}function Y(T){const b=[];return b.push(T.wrapS),b.push(T.wrapT),b.push(T.wrapR||0),b.push(T.magFilter),b.push(T.minFilter),b.push(T.anisotropy),b.push(T.internalFormat),b.push(T.format),b.push(T.type),b.push(T.generateMipmaps),b.push(T.mipmapsAutoUpdate),b.push(T.premultiplyAlpha),b.push(T.flipY),b.push(T.unpackAlignment),b.push(T.colorSpace),b.join()}function ht(T,b){const B=n.get(T);if(T.isVideoTexture&&Kt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&B.__version!==T.version){const st=T.image;if(st===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{be(B,T,b);return}}else T.isExternalTexture&&(B.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+b)}function bt(T,b){const B=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){be(B,T,b);return}else T.isExternalTexture&&(B.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+b)}function zt(T,b){const B=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){be(B,T,b);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+b)}function ut(T,b){const B=n.get(T);if(T.version>0&&B.__version!==T.version){ye(B,T,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+b)}const Ft={[wr]:i.REPEAT,[Rn]:i.CLAMP_TO_EDGE,[ml]:i.MIRRORED_REPEAT},pe={[Ye]:i.NEAREST,[Np]:i.NEAREST_MIPMAP_NEAREST,[Gr]:i.NEAREST_MIPMAP_LINEAR,[tn]:i.LINEAR,[go]:i.LINEAR_MIPMAP_NEAREST,[Vn]:i.LINEAR_MIPMAP_LINEAR},Nt={[Bp]:i.NEVER,[ud]:i.ALWAYS,[zp]:i.LESS,[cd]:i.LEQUAL,[kp]:i.EQUAL,[hd]:i.GEQUAL,[Gp]:i.GREATER,[Hp]:i.NOTEQUAL};function Jt(T,b){if(b.type===Pn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===tn||b.magFilter===go||b.magFilter===Gr||b.magFilter===Vn||b.minFilter===tn||b.minFilter===go||b.minFilter===Gr||b.minFilter===Vn)&&Vt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,Ft[b.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Ft[b.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Ft[b.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,pe[b.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,pe[b.minFilter]),b.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Nt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ye||b.minFilter!==Gr&&b.minFilter!==Vn||b.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ie(T,b){let B=!1;T.__webglInit===void 0&&(T.__webglInit=!0,b.addEventListener("dispose",U),R(b));const st=b.source;let j=u.get(st);j===void 0&&(j={},u.set(st,j));const dt=Y(b);if(dt!==T.__cacheKey){j[dt]===void 0&&(j[dt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),j[dt].usedTimes++;const _t=j[T.__cacheKey];_t!==void 0&&(j[T.__cacheKey].usedTimes--,_t.usedTimes===0&&G(b)),T.__cacheKey=dt,T.__webglTexture=j[dt].texture}return B}function Yt(T,b,B){return Math.floor(Math.floor(T/B)/b)}function Zt(T,b,B,st){const dt=T.updateRanges;if(dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,B,st,b.data);else{dt.sort((I,Q)=>I.start-Q.start);let _t=0;for(let I=1;I<dt.length;I++){const Q=dt[_t],q=dt[I],mt=Q.start+Q.count,ct=Yt(q.start,b.width,4),ft=Yt(Q.start,b.width,4);q.start<=mt+1&&ct===ft&&Yt(q.start+q.count-1,b.width,4)===ct?Q.count=Math.max(Q.count,q.start+q.count-Q.start):(++_t,dt[_t]=q)}dt.length=_t+1;const Z=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let I=0,Q=dt.length;I<Q;I++){const q=dt[I],mt=Math.floor(q.start/4),ct=Math.ceil(q.count/4),ft=mt%b.width,kt=Math.floor(mt/b.width),ee=ct,rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,kt),e.texSubImage2D(i.TEXTURE_2D,0,ft,kt,ee,rt,B,st,b.data)}T.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt)}}function be(T,b,B){let st=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(st=i.TEXTURE_3D);const j=ie(T,b),dt=b.source;e.bindTexture(st,T.__webglTexture,i.TEXTURE0+B);const _t=n.get(dt);if(dt.version!==_t.__version||j===!0){if(e.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap!="undefined"&&b.image instanceof ImageBitmap)===!1){const rt=le.getPrimaries(le.workingColorSpace),Gt=b.colorSpace===Hn?null:le.getPrimaries(b.colorSpace),jt=b.colorSpace===Hn||rt===Gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let J=x(b.image,!1,s.maxTextureSize);J=Rt(b,J);const pt=r.convert(b.format,b.colorSpace),I=r.convert(b.type);let Q=w(b.internalFormat,pt,I,b.normalized,b.colorSpace,b.isVideoTexture);Jt(st,b);let q;const mt=b.mipmaps,ct=b.isVideoTexture!==!0,ft=_t.__version===void 0||j===!0,kt=dt.dataReady,ee=S(b,J);if(b.isDepthTexture)Q=v(b.format===yi,b.type),ft&&(ct?e.texStorage2D(i.TEXTURE_2D,1,Q,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,Q,J.width,J.height,0,pt,I,null));else if(b.isDataTexture)if(mt.length>0){ct&&ft&&e.texStorage2D(i.TEXTURE_2D,ee,Q,mt[0].width,mt[0].height);for(let rt=0,Gt=mt.length;rt<Gt;rt++)q=mt[rt],ct?kt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,q.width,q.height,pt,I,q.data):e.texImage2D(i.TEXTURE_2D,rt,Q,q.width,q.height,0,pt,I,q.data);b.generateMipmaps=!1}else ct?(ft&&e.texStorage2D(i.TEXTURE_2D,ee,Q,J.width,J.height),kt&&Zt(b,J,pt,I)):e.texImage2D(i.TEXTURE_2D,0,Q,J.width,J.height,0,pt,I,J.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ct&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ee,Q,mt[0].width,mt[0].height,J.depth);for(let rt=0,Gt=mt.length;rt<Gt;rt++)if(q=mt[rt],b.format!==Ln)if(pt!==null)if(ct){if(kt)if(b.layerUpdates.size>0){const jt=Zh(q.width,q.height,b.format,b.type);for(const wt of b.layerUpdates){const _e=q.data.subarray(wt*jt/q.data.BYTES_PER_ELEMENT,(wt+1)*jt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,wt,q.width,q.height,1,pt,_e)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,q.width,q.height,J.depth,pt,q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,Q,q.width,q.height,J.depth,0,q.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?kt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,q.width,q.height,J.depth,pt,I,q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,Q,q.width,q.height,J.depth,0,pt,I,q.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ct&&ft&&e.texStorage2D(i.TEXTURE_2D,ee,Q,mt[0].width,mt[0].height);for(let rt=0,Gt=mt.length;rt<Gt;rt++)q=mt[rt],b.format!==Ln?pt!==null?ct?kt&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,q.width,q.height,pt,q.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,Q,q.width,q.height,0,q.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?kt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,q.width,q.height,pt,I,q.data):e.texImage2D(i.TEXTURE_2D,rt,Q,q.width,q.height,0,pt,I,q.data)}else if(b.isDataArrayTexture)if(ct){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ee,Q,J.width,J.height,J.depth),kt)if(b.layerUpdates.size>0){const rt=Zh(J.width,J.height,b.format,b.type);for(const Gt of b.layerUpdates){const jt=J.data.subarray(Gt*rt/J.data.BYTES_PER_ELEMENT,(Gt+1)*rt/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Gt,J.width,J.height,1,pt,I,jt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,pt,I,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Q,J.width,J.height,J.depth,0,pt,I,J.data);else if(b.isData3DTexture)ct?(ft&&e.texStorage3D(i.TEXTURE_3D,ee,Q,J.width,J.height,J.depth),kt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,pt,I,J.data)):e.texImage3D(i.TEXTURE_3D,0,Q,J.width,J.height,J.depth,0,pt,I,J.data);else if(b.isFramebufferTexture){if(ft)if(ct)e.texStorage2D(i.TEXTURE_2D,ee,Q,J.width,J.height);else{let rt=J.width,Gt=J.height;for(let jt=0;jt<ee;jt++)e.texImage2D(i.TEXTURE_2D,jt,Q,rt,Gt,0,pt,I,null),rt>>=1,Gt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){const rt=i.canvas;if(rt.hasAttribute("layoutsubtree")||rt.setAttribute("layoutsubtree","true"),J.parentNode!==rt){rt.appendChild(J),f.add(b),rt.onpaint=Gt=>{const jt=Gt.changedElements;for(const wt of f)jt.includes(wt.image)&&(wt.needsUpdate=!0)},rt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,J);else{const jt=i.RGBA,wt=i.RGBA,_e=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,jt,wt,_e,J)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(mt.length>0){if(ct&&ft){const rt=Xt(mt[0]);e.texStorage2D(i.TEXTURE_2D,ee,Q,rt.width,rt.height)}for(let rt=0,Gt=mt.length;rt<Gt;rt++)q=mt[rt],ct?kt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,pt,I,q):e.texImage2D(i.TEXTURE_2D,rt,Q,pt,I,q);b.generateMipmaps=!1}else if(ct){if(ft){const rt=Xt(J);e.texStorage2D(i.TEXTURE_2D,ee,Q,rt.width,rt.height)}kt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,I,J)}else e.texImage2D(i.TEXTURE_2D,0,Q,pt,I,J);y(b)&&b.mipmapsAutoUpdate===!0&&M(st),_t.__version=dt.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function ye(T,b,B){if(b.image.length!==6)return;const st=ie(T,b),j=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+B);const dt=n.get(j);if(j.version!==dt.__version||st===!0){e.activeTexture(i.TEXTURE0+B);const _t=le.getPrimaries(le.workingColorSpace),Z=b.colorSpace===Hn?null:le.getPrimaries(b.colorSpace),J=b.colorSpace===Hn||_t===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const pt=b.isCompressedTexture||b.image[0].isCompressedTexture,I=b.image[0]&&b.image[0].isDataTexture,Q=[];for(let wt=0;wt<6;wt++)!pt&&!I?Q[wt]=x(b.image[wt],!0,s.maxCubemapSize):Q[wt]=I?b.image[wt].image:b.image[wt],Q[wt]=Rt(b,Q[wt]);const q=Q[0],mt=r.convert(b.format,b.colorSpace),ct=r.convert(b.type);let ft=w(b.internalFormat,mt,ct,b.normalized,b.colorSpace);const kt=b.isVideoTexture!==!0,ee=dt.__version===void 0||st===!0,rt=j.dataReady;let Gt=S(b,q);Jt(i.TEXTURE_CUBE_MAP,b);let jt;if(b.isDepthTexture){if(ft=v(b.format===yi,b.type),ee)if(kt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ft,q.width,q.height);else for(let wt=0;wt<6;wt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,ft,q.width,q.height,0,mt,ct,null)}else if(pt){kt&&ee&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,ft,q.width,q.height);for(let wt=0;wt<6;wt++){jt=Q[wt].mipmaps;for(let _e=0;_e<jt.length;_e++){const ke=jt[_e];b.format!==Ln?mt!==null?kt?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,_e,0,0,ke.width,ke.height,mt,ke.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,_e,ft,ke.width,ke.height,0,ke.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,_e,0,0,ke.width,ke.height,mt,ct,ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,_e,ft,ke.width,ke.height,0,mt,ct,ke.data)}}}else{if(jt=b.mipmaps,kt&&ee){jt.length>0&&Gt++;const wt=Xt(Q[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,ft,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(I){kt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,Q[wt].width,Q[wt].height,mt,ct,Q[wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,ft,Q[wt].width,Q[wt].height,0,mt,ct,Q[wt].data);for(let _e=0;_e<jt.length;_e++){const ci=jt[_e].image[wt].image;kt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,_e+1,0,0,ci.width,ci.height,mt,ct,ci.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,_e+1,ft,ci.width,ci.height,0,mt,ct,ci.data)}}else{kt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,mt,ct,Q[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,ft,mt,ct,Q[wt]);for(let _e=0;_e<jt.length;_e++){const ke=jt[_e];kt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,_e+1,0,0,mt,ct,ke.image[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,_e+1,ft,mt,ct,ke.image[wt])}}}y(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),dt.__version=j.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function ge(T,b,B,st,j,dt){const _t=r.convert(B.format,B.colorSpace),Z=r.convert(B.type),J=w(B.internalFormat,_t,Z,B.normalized,B.colorSpace),pt=n.get(b),I=n.get(B);if(I.__renderTarget=b,!pt.__hasExternalTextures){const Q=Math.max(1,b.width>>dt),q=Math.max(1,b.height>>dt);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,dt,J,Q,q,b.depth,0,_t,Z,null):e.texImage2D(j,dt,J,Q,q,0,_t,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),at(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,j,I.__webglTexture,0,te(b)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,j,I.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function nn(T,b,B){if(i.bindRenderbuffer(i.RENDERBUFFER,T),b.depthBuffer){const st=b.depthTexture,j=st&&st.isDepthTexture?st.type:null,dt=v(b.stencilBuffer,j),_t=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;at(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te(b),dt,b.width,b.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,te(b),dt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,dt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,T)}else{const st=b.textures;for(let j=0;j<st.length;j++){const dt=st[j],_t=r.convert(dt.format,dt.colorSpace),Z=r.convert(dt.type),J=w(dt.internalFormat,_t,Z,dt.normalized,dt.colorSpace);at(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te(b),J,b.width,b.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,te(b),J,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,J,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function gt(T,b,B){const st=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=n.get(b.depthTexture);j.__renderTarget=b;const dt=st?b.depthTexture.image[0]:b.depthTexture.image;(!j.__webglTexture||dt.width!==b.width||dt.height!==b.height)&&(dt.width=b.width,dt.height=b.height,b.depthTexture.needsUpdate=!0),st?ut(b.depthTexture,0):ht(b.depthTexture,0);const _t=j.__webglTexture,Z=te(b),J=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,pt=b.depthTexture.format===yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===wi)at(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,J,_t,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,pt,J,_t,0);else if(b.depthTexture.format===yi)at(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,J,_t,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,pt,J,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function it(T){const b=n.get(T),B=T.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==T.depthTexture){const st=T.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),st){const j=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,st.removeEventListener("dispose",j)};st.addEventListener("dispose",j),b.__depthDisposeCallback=j}b.__boundDepthTexture=st}if(T.depthTexture&&!b.__autoAllocateDepthBuffer)if(B)for(let st=0;st<6;st++)gt(b.__webglFramebuffer[st],T,st);else T.texture.mipmaps.length>0?gt(b.__webglFramebuffer[0],T,0):gt(b.__webglFramebuffer,T,0);else if(B){b.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[st]),b.__webglDepthbuffer[st]===void 0)b.__webglDepthbuffer[st]=i.createRenderbuffer(),nn(b.__webglDepthbuffer[st],T,!1);else{const j=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=b.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,dt)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),nn(b.__webglDepthbuffer,T,!1);else{const j=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(T,b,B){const st=n.get(T);b!==void 0&&ge(st.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&it(T)}function Tt(T){const b=T.texture,B=n.get(T),st=n.get(b);T.addEventListener("dispose",O),R(T);const j=T.textures,dt=T.isWebGLCubeRenderTarget===!0,_t=j.length>1;if(_t||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=b.version,a.memory.textures++),dt){B.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0){B.__webglFramebuffer[Z]=[];for(let J=0;J<b.mipmaps.length;J++)B.__webglFramebuffer[Z][J]=i.createFramebuffer()}else B.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(b.mipmaps.length>0){B.__webglFramebuffer=[];for(let Z=0;Z<b.mipmaps.length;Z++)B.__webglFramebuffer[Z]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(_t)for(let Z=0,J=j.length;Z<J;Z++){const pt=n.get(j[Z]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&at(T)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Z=0;Z<j.length;Z++){const J=j[Z];B.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[Z]);const pt=r.convert(J.format,J.colorSpace),I=r.convert(J.type),Q=w(J.internalFormat,pt,I,J.normalized,J.colorSpace,T.isXRRenderTarget===!0),q=te(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,Q,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,B.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),nn(B.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),Jt(i.TEXTURE_CUBE_MAP,b);for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0)for(let J=0;J<b.mipmaps.length;J++)ge(B.__webglFramebuffer[Z][J],T,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else ge(B.__webglFramebuffer[Z],T,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);y(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let Z=0,J=j.length;Z<J;Z++){const pt=j[Z],I=n.get(pt);let Q=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Q=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,I.__webglTexture),Jt(Q,pt),ge(B.__webglFramebuffer,T,pt,i.COLOR_ATTACHMENT0+Z,Q,0),y(pt)&&M(Q)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Z=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,st.__webglTexture),Jt(Z,b),b.mipmaps.length>0)for(let J=0;J<b.mipmaps.length;J++)ge(B.__webglFramebuffer[J],T,b,i.COLOR_ATTACHMENT0,Z,J);else ge(B.__webglFramebuffer,T,b,i.COLOR_ATTACHMENT0,Z,0);y(b)?M(Z):b.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&it(T)}function P(T){const b=T.textures;for(let B=0,st=b.length;B<st;B++){const j=b[B];if(y(j)&&j.mipmapsAutoUpdate===!0){const dt=A(T),_t=n.get(j).__webglTexture;e.bindTexture(dt,_t),M(dt),e.unbindTexture()}}}const Wt=[];function Qt(T){if(T.samples>0){if(at(T)===!1){const b=T.textures,B=T.width,st=T.height;let j=i.COLOR_BUFFER_BIT;const dt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(T),Z=b.length>1;if(Z)for(let pt=0;pt<b.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let pt=0;pt<b.length;pt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[pt]);const I=n.get(b[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,B,st,0,0,B,st,j,i.NEAREST),l===!0&&(Wt.length=0,Wt.push(i.COLOR_ATTACHMENT0+pt),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Wt.push(dt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Wt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let pt=0;pt<b.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,_t.__webglColorRenderbuffer[pt]);const I=n.get(b[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,I,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){const b=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function te(T){return Math.min(s.maxSamples,T.samples)}function at(T){const b=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Kt(T){const b=a.render.frame;h.get(T)!==b&&(h.set(T,b),T.update())}function Rt(T,b){const B=T.colorSpace,st=T.format,j=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||B!==Na&&B!==Hn&&(le.getTransfer(B)===ve?(st!==Ln||j!==gn)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):de("WebGLTextures: Unsupported texture color space:",B)),b}function Xt(T){return typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame!="undefined"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Ht,this.resetTextureUnits=K,this.getTextureUnits=tt,this.setTextureUnits=Ct,this.setTexture2D=ht,this.setTexture2DArray=bt,this.setTexture3D=zt,this.setTextureCube=ut,this.rebindTextures=ot,this.setupRenderTarget=Tt,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=Qt,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=at,this.dispose=W}function $v(i,t){function e(n,s=Hn){let r;const a=le.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===cc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===hc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ad)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===id)return i.BYTE;if(n===sd)return i.SHORT;if(n===Er)return i.UNSIGNED_SHORT;if(n===lc)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===qn)return i.HALF_FLOAT;if(n===od)return i.ALPHA;if(n===ld)return i.RGB;if(n===Ln)return i.RGBA;if(n===wi)return i.DEPTH_COMPONENT;if(n===yi)return i.DEPTH_STENCIL;if(n===uc)return i.RED;if(n===dc)return i.RED_INTEGER;if(n===Vi)return i.RG;if(n===fc)return i.RG_INTEGER;if(n===pc)return i.RGBA_INTEGER;if(n===Ea||n===Aa||n===Ta||n===Ca)if(a===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gl||n===xl||n===_l||n===vl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ml||n===yl||n===Sl||n===bl||n===wl||n===La||n===El)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ml||n===yl)return a===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===bl)return r.COMPRESSED_R11_EAC;if(n===wl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===La)return r.COMPRESSED_RG11_EAC;if(n===El)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Al||n===Tl||n===Cl||n===Rl||n===Pl||n===Ll||n===Il||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Al)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ll)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Il)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ul)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ol)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kl||n===Gl||n===Hl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===kl)return a===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Gl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vl||n===Wl||n===Ia||n===Xl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ns?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const qv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yv=`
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

}`;class Zv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Ad(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Xi({vertexShader:qv,fragmentShader:Yv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new nt(new fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Kv extends Yi{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,m=null;const _=typeof XRWebGLBinding!="undefined",p=new Zv,g={},x=e.getContextAttributes();let y=null,M=null;const A=[],w=[],v=new St;let S=null,R=null;const C=new An;C.viewport=new De;const U=new An;U.viewport=new De;const O=[C,U],H=new lm;let L=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ht=A[Y];return ht===void 0&&(ht=new Eo,A[Y]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(Y){let ht=A[Y];return ht===void 0&&(ht=new Eo,A[Y]=ht),ht.getGripSpace()},this.getHand=function(Y){let ht=A[Y];return ht===void 0&&(ht=new Eo,A[Y]=ht),ht.getHandSpace()};function $(Y){const ht=w.indexOf(Y.inputSource);if(ht===-1)return;const bt=A[ht];bt!==void 0&&(bt.update(Y.inputSource,Y.frame,c||a),bt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",et);for(let Y=0;Y<A.length;Y++){const ht=w[Y];ht!==null&&(w[Y]=null,A[Y].disconnect(ht))}L=null,W=null,p.reset();for(const Y in g)delete g[Y];if(t.setRenderTarget(y),u=null,d=null,f=null,s=null,M=null,Ht.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),R!==null){const Y=R.camera;Y.fov=R.fov,Y.zoom=R.zoom,Y.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",G),s.addEventListener("inputsourceschange",et),x.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,zt=null,ut=null;x.depth&&(ut=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=x.stencil?yi:wi,zt=x.stencil?Ns:$n);const Ft={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Ft),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Xn(d.textureWidth,d.textureHeight,{format:Ln,type:gn,depthTexture:new Us(d.textureWidth,d.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const bt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new Xn(u.framebufferWidth,u.framebufferHeight,{format:Ln,type:gn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ht.setContext(s),Ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function et(Y){for(let ht=0;ht<Y.removed.length;ht++){const bt=Y.removed[ht],zt=w.indexOf(bt);zt>=0&&(w[zt]=null,A[zt].disconnect(bt))}for(let ht=0;ht<Y.added.length;ht++){const bt=Y.added[ht];let zt=w.indexOf(bt);if(zt===-1){for(let Ft=0;Ft<A.length;Ft++)if(Ft>=w.length){w.push(bt),zt=Ft;break}else if(w[Ft]===null){w[Ft]=bt,zt=Ft;break}if(zt===-1)break}const ut=A[zt];ut&&ut.connect(bt)}}function V(Y,ht){ht===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ht.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ht=Y.near,bt=Y.far;p.texture!==null&&(p.depthNear>0&&(ht=p.depthNear),p.depthFar>0&&(bt=p.depthFar)),H.near=U.near=C.near=ht,H.far=U.far=C.far=bt,(L!==H.near||W!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),L=H.near,W=H.far),H.layers.mask=Y.layers.mask|6,C.layers.mask=H.layers.mask&-5,U.layers.mask=H.layers.mask&-3;const zt=Y.parent,ut=H.cameras;V(H,zt);for(let Ft=0;Ft<ut.length;Ft++)V(ut[Ft],zt);H.projectionMatrix.copy(C.projectionMatrix),H.projectionMatrixInverse.copy(C.projectionMatrixInverse),R===null&&Y.isPerspectiveCamera&&(R={camera:Y,fov:Y.fov,zoom:Y.zoom}),K(Y,H,zt)};function K(Y,ht,bt){bt===null?Y.matrix.copy(ht.matrixWorld):(Y.matrix.copy(bt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ht.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ht.projectionMatrix),Y.projectionMatrixInverse.copy(ht.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=$l*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(H)},this.getCameraTexture=function(Y){return g[Y]};let tt=null;function Ct(Y,ht){if(h=ht.getViewerPose(c||a),m=ht,h!==null){const bt=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let zt=!1;bt.length!==H.cameras.length&&(H.cameras.length=0,zt=!0);for(let Nt=0;Nt<bt.length;Nt++){const Jt=bt[Nt];let ie=null;if(u!==null)ie=u.getViewport(Jt);else{const Zt=f.getViewSubImage(d,Jt);ie=Zt.viewport,Nt===0&&(t.setRenderTargetTextures(M,Zt.colorTexture,Zt.depthStencilTexture),t.setRenderTarget(M))}let Yt=O[Nt];Yt===void 0&&(Yt=new An,Yt.layers.enable(Nt),Yt.viewport=new De,O[Nt]=Yt),Yt.matrix.fromArray(Jt.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(Jt.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(ie.x,ie.y,ie.width,ie.height),Nt===0&&(H.matrix.copy(Yt.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),zt===!0&&H.cameras.push(Yt)}const ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();const Nt=f.getDepthInformation(bt[0]);Nt&&Nt.isValid&&Nt.texture&&p.init(Nt,s.renderState)}if(ut&&ut.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let Nt=0;Nt<bt.length;Nt++){const Jt=bt[Nt].camera;if(Jt){let ie=g[Jt];ie||(ie=new Ad,g[Jt]=ie);const Yt=f.getCameraImage(Jt);ie.sourceTexture=Yt}}}}for(let bt=0;bt<A.length;bt++){const zt=w[bt],ut=A[bt];zt!==null&&ut!==void 0&&ut.update(zt,ht,c||a)}tt&&tt(Y,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),m=null}const Ht=new Gd;Ht.setAnimationLoop(Ct),this.setAnimationLoop=function(Y){tt=Y},this.dispose=function(){}}}const Jv=new ce,Jd=new $t;Jd.set(-1,0,0,0,1,0,0,0,1);function Qv(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Od(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,x,y,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&u(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),_(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,x,y):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===dn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===dn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const x=t.get(g),y=x.envMap,M=x.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(Jv.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Jd),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,x,y){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*x,p.scale.value=y*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function u(p,g,x){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===dn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){const x=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jv(i,t,e,n){let s={},r={};function a(x,y){const M=y.program;n.uniformBlockBinding(x,M,s[x.id])}function o(x,y){let M=s[x.id];M===void 0&&(m(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",p));const A=y.program;n.updateUBOMapping(x,A);const w=t.render.frame;r[x.id]!==w&&(c(x),r[x.id]=w)}function l(x){const y=i.createBuffer(),M=x.__size,A=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(x){const y=s[x.id],M=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,v=M.length;w<v;w++){const S=M[w];if(Array.isArray(S))for(let R=0,C=S.length;R<C;R++)h(S[R],w,R,A);else h(S,w,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,y,M,A){if(d(x,y,M,A)===!0){const w=x.__offset,v=x.value;if(Array.isArray(v)){let S=0;for(let R=0;R<v.length;R++){const C=v[R],U=_(C,!0);f(C,x.__data,S),S+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,x.__data)}}function f(x,y,M){typeof x=="number"||typeof x=="boolean"?y[M]=x:x.isMatrix3?(y[M]=x.elements[0],y[M+1]=x.elements[1],y[M+2]=x.elements[2],y[M+3]=0,y[M+4]=x.elements[3],y[M+5]=x.elements[4],y[M+6]=x.elements[5],y[M+7]=0,y[M+8]=x.elements[6],y[M+9]=x.elements[7],y[M+10]=x.elements[8],y[M+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-M),M):x.toArray(y,M)}function d(x,y,M,A){const w=x.value,v=y+"_"+M;if(Array.isArray(w)){A[v]===void 0&&(A[v]=[]);const S=A[v];let R=!1;for(let C=0;C<w.length;C++)u(w[C],S,C)===!0&&(R=!0);return R}return u(w,A,v)}function u(x,y,M){if(y[M]===void 0)return typeof x=="number"||typeof x=="boolean"?y[M]=x:ArrayBuffer.isView(x)?y[M]=x.slice():y[M]=x.clone(),!0;{const A=y[M];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return y[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function m(x){const y=x.uniforms;let M=0;const A=16;for(let v=0,S=y.length;v<S;v++){const R=Array.isArray(y[v])?y[v]:[y[v]];for(let C=0,U=R.length;C<U;C++){const O=R[C],H=Array.isArray(O.value)?O.value:[O.value],L=Array.isArray(y[v])||Array.isArray(O.value);let W=M;for(let G=0,et=H.length;G<et;G++){const V=H[G],K=_(V,L),tt=M%A,Ct=tt%K.boundary,Ht=tt+Ct;M+=Ct,Ht!==0&&A-Ht<K.storage&&(M+=A-Ht),G===0&&(W=M),M+=K.storage}const $=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new $((M-W)/Float32Array.BYTES_PER_ELEMENT),O.__offset=W}}const w=M%A;return w>0&&(M+=A-w),x.__size=M,x.__cache={},this}function _(x,y){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(x){const y=x.target;y.removeEventListener("dispose",p),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(const x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:g}}const tM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let zn=null;function eM(){return zn===null&&(zn=new _c(tM,16,16,Vi,qn),zn.name="DFG_LUT",zn.minFilter=tn,zn.magFilter=tn,zn.wrapS=Rn,zn.wrapT=Rn,zn.generateMipmaps=!1,zn.needsUpdate=!0),zn}class nM{constructor(t={}){const{canvas:e=Wp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=gn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const _=u,p=new Set([pc,fc,dc]),g=new Set([gn,$n,Er,Ns,cc,hc]),x=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let A=null,w=null;const v=[],S=[];let R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let U=!1,O=null,H=null,L=null,W=null;this._outputColorSpace=cn;let $=0,G=0,et=null,V=-1,K=null;const tt=new De,Ct=new De;let Ht=null;const Y=new Bt(0);let ht=0,bt=e.width,zt=e.height,ut=1,Ft=null,pe=null;const Nt=new De(0,0,bt,zt),Jt=new De(0,0,bt,zt);let ie=!1;const Yt=new Tr,Zt=new vc;let be=!1,ye=!1;const ge=new ce,nn=new N,gt=new De,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ot=!1;function Tt(){return et===null?ut:1}let P=n;function Wt(E,F){return e.getContext(E,F)}let Qt,te,at,Kt,Rt,Xt,T,b,B,st,j,dt,_t,Z,J,pt,I,Q,q,mt,ct,ft,kt;try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ac}`),e.addEventListener("webglcontextlost",Gt,!1),e.addEventListener("webglcontextrestored",jt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),P===null){const F="webgl2";if(P=Wt(F,E),P===null)throw Wt(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ee()}catch(E){throw e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),de("WebGLRenderer: "+E.message),E}function ee(){Qt=new r_(P),Qt.init(),ct=new $v(P,Qt),te=new Yx(P,Qt,t,ct),at=new Wv(P,Qt),te.reversedDepthBuffer&&d&&at.buffers.depth.setReversed(!0),H=P.createFramebuffer(),L=P.createFramebuffer(),W=P.createFramebuffer(),Kt=new l_(P),Rt=new Pv,Xt=new Xv(P,Qt,at,Rt,te,ct,Kt),T=new s_(C),b=new hm(P),ft=new $x(P,b),B=new a_(P,b,Kt,ft),st=new h_(P,B,b,ft,Kt),Q=new c_(P,te,Xt),J=new Zx(Rt),j=new Rv(C,T,Qt,te,ft,J),dt=new Qv(C,Rt),_t=new Iv,Z=new Bv(Qt),I=new Xx(C,T,at,st,m,l),pt=new Vv(C,st,te),kt=new jv(P,Kt,te,at),q=new qx(P,Qt,Kt),mt=new o_(P,Qt,Kt),Kt.programs=j.programs,C.capabilities=te,C.extensions=Qt,C.properties=Rt,C.renderLists=_t,C.shadowMap=pt,C.state=at,C.info=Kt}_!==gn&&(R=new d_(_,e.width,e.height,o,s,r));const rt=new Kv(C,P);this.xr=rt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const E=Qt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Qt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(E){E!==void 0&&(ut=E,this.setSize(bt,zt,!1))},this.getSize=function(E){return E.set(bt,zt)},this.setSize=function(E,F,X=!0){if(rt.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=E,zt=F,e.width=Math.floor(E*ut),e.height=Math.floor(F*ut),X===!0&&(e.style.width=E+"px",e.style.height=F+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(bt*ut,zt*ut).floor()},this.setDrawingBufferSize=function(E,F,X){bt=E,zt=F,ut=X,e.width=Math.floor(E*X),e.height=Math.floor(F*X),this.setViewport(0,0,E,F)},this.setEffects=function(E){if(_===gn){de("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let F=0;F<E.length;F++)if(E[F].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(tt)},this.getViewport=function(E){return E.copy(Nt)},this.setViewport=function(E,F,X,z){E.isVector4?Nt.set(E.x,E.y,E.z,E.w):Nt.set(E,F,X,z),at.viewport(tt.copy(Nt).multiplyScalar(Tt()).round())},this.getScissor=function(E){return E.copy(Jt)},this.setScissor=function(E,F,X,z){E.isVector4?Jt.set(E.x,E.y,E.z,E.w):Jt.set(E,F,X,z),at.scissor(Ct.copy(Jt).multiplyScalar(Tt()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(E){at.setScissorTest(ie=E)},this.setOpaqueSort=function(E){Ft=E},this.setTransparentSort=function(E){pe=E},this.getClearColor=function(E){return E.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,X=!0){let z=0;if(E){let k=!1;if(et!==null){const vt=et.texture.format;k=p.has(vt)}if(k){const vt=et.texture.type,Lt=g.has(vt),xt=I.getClearColor(),At=I.getClearAlpha(),Ot=xt.r,qt=xt.g,ae=xt.b;Lt?(x[0]=Ot,x[1]=qt,x[2]=ae,x[3]=At,P.clearBufferuiv(P.COLOR,0,x)):(y[0]=Ot,y[1]=qt,y[2]=ae,y[3]=At,P.clearBufferiv(P.COLOR,0,y))}else z|=P.COLOR_BUFFER_BIT}F&&(z|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(z|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&P.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),O=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),I.dispose(),_t.dispose(),Z.dispose(),Xt.dispose(),Rt.dispose(),T.dispose(),st.dispose(),B.dispose(),ft.dispose(),kt.dispose(),j.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",kc),rt.removeEventListener("sessionend",Gc),Ci.stop()};function Gt(E){E.preventDefault(),Oa("WebGLRenderer: Context Lost."),U=!0}function jt(){Oa("WebGLRenderer: Context Restored."),U=!1;const E=Kt.autoReset,F=pt.enabled,X=pt.autoUpdate,z=pt.needsUpdate,k=pt.type;ee(),Kt.autoReset=E,pt.enabled=F,pt.autoUpdate=X,pt.needsUpdate=z,pt.type=k}function wt(E){de("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function _e(E){const F=E.target;F.removeEventListener("dispose",_e),ke(F)}function ke(E){ci(E),Rt.remove(E)}function ci(E){const F=Rt.get(E).programs;F!==void 0&&(F.forEach(function(X){j.releaseProgram(X)}),E.isShaderMaterial&&j.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,X,z,k,vt){F===null&&(F=it);const Lt=k.isMesh&&k.matrixWorld.determinantAffine()<0,xt=mf(E,F,X,z,k);at.setMaterial(z,Lt);let At=X.index,Ot=1;if(z.wireframe===!0){if(At=B.getWireframeAttribute(X),At===void 0)return;Ot=2}const qt=X.drawRange,ae=X.attributes.position;let It=qt.start*Ot,oe=(qt.start+qt.count)*Ot;vt!==null&&(It=Math.max(It,vt.start*Ot),oe=Math.min(oe,(vt.start+vt.count)*Ot)),At!==null?(It=Math.max(It,0),oe=Math.min(oe,At.count)):ae!=null&&(It=Math.max(It,0),oe=Math.min(oe,ae.count));const Ue=oe-It;if(Ue<0||Ue===1/0)return;ft.setup(k,z,xt,X,At);let Ae,we=q;if(At!==null&&(Ae=b.get(At),we=mt,we.setIndex(Ae)),k.isMesh)z.wireframe===!0?(at.setLineWidth(z.wireframeLinewidth*Tt()),we.setMode(P.LINES)):we.setMode(P.TRIANGLES);else if(k.isLine){let Ze=z.linewidth;Ze===void 0&&(Ze=1),at.setLineWidth(Ze*Tt()),k.isLineSegments?we.setMode(P.LINES):k.isLineLoop?we.setMode(P.LINE_LOOP):we.setMode(P.LINE_STRIP)}else k.isPoints?we.setMode(P.POINTS):k.isSprite&&we.setMode(P.TRIANGLES);if(k.isBatchedMesh)if(Qt.get("WEBGL_multi_draw"))we.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Ze=k._multiDrawStarts,Dt=k._multiDrawCounts,sn=k._multiDrawCount,me=At?b.get(At).bytesPerElement:1,Ri=Rt.get(z).currentProgram.getUniforms();for(let Ke=0;Ke<sn;Ke++)Ri.setValue(P,"_gl_DrawID",Ke),we.render(Ze[Ke]/me,Dt[Ke])}else if(k.isInstancedMesh)we.renderInstances(It,Ue,k.count);else if(X.isInstancedBufferGeometry){const Ze=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Dt=Math.min(X.instanceCount,Ze);we.renderInstances(It,Ue,Dt)}else we.render(It,Ue)};function zc(E,F,X,z){O!==null&&E.isNodeMaterial&&O.setObject(z,E),be===!0&&J.setState(E,X,!1),E.transparent===!0&&E.side===Pe&&E.forceSinglePass===!1?(E.side=dn,E.needsUpdate=!0,$s(E,F,z),E.side=Un,E.needsUpdate=!0,$s(E,F,z),E.side=Pe):$s(E,F,z)}this.compile=function(E,F,X=null){X===null&&(X=E),O!==null&&O.renderStart(E,F,X),w=Z.get(X),w.init(F),S.push(w),X.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(w.pushLight(k),k.castShadow&&w.pushShadow(k))}),E!==X&&E.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(w.pushLight(k),k.castShadow&&w.pushShadow(k))}),w.setupLights(),O!==null&&O.updateLights(w.state.lightsArray),ye=this.localClippingEnabled,be=J.init(this.clippingPlanes,ye),be===!0&&J.setGlobalState(this.clippingPlanes,F),O!==null&&pt.render(w.state.shadowsArray,X,F);const z=new Set;return E.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const vt=k.material;if(vt)if(Array.isArray(vt))for(let Lt=0;Lt<vt.length;Lt++){const xt=vt[Lt];zc(xt,X,F,k),z.add(xt)}else zc(vt,X,F,k),z.add(vt)}),w=S.pop(),O!==null&&O.renderEnd(),z},this.compileAsync=function(E,F,X=null){const z=this.compile(E,F,X);return new Promise(k=>{function vt(){if(z.forEach(function(Lt){const At=Rt.get(Lt).currentProgram;(At===void 0||At.isReady())&&z.delete(Lt)}),z.size===0){k(E);return}setTimeout(vt,10)}Qt.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let ao=null;function ff(E){ao&&ao(E)}function kc(){Ci.stop()}function Gc(){Ci.start()}const Ci=new Gd;Ci.setAnimationLoop(ff),typeof self!="undefined"&&Ci.setContext(self),this.setAnimationLoop=function(E){ao=E,rt.setAnimationLoop(E),E===null?Ci.stop():Ci.start()},rt.addEventListener("sessionstart",kc),rt.addEventListener("sessionend",Gc),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){de("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;O!==null&&O.renderStart(E,F);const X=rt.enabled===!0&&rt.isPresenting===!0,z=R!==null&&(et===null||X)&&R.begin(C,et);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(F),F=rt.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,F,et),w=Z.get(E,S.length),w.init(F),w.state.textureUnits=Xt.getTextureUnits(),S.push(w),ge.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Zt.setFromArrayCamera(F):Yt.setFromProjectionMatrix(ge,In,F.reversedDepth),ye=this.localClippingEnabled,be=J.init(this.clippingPlanes,ye),A=_t.get(E,v.length),A.init(),v.push(A),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){const Lt=C.xr.getDepthSensingMesh();Lt!==null&&oo(Lt,F,-1/0,C.sortObjects)}oo(E,F,0,C.sortObjects),A.finish(),O!==null&&O.updateLights(w.state.lightsArray),C.sortObjects===!0&&A.sort(Ft,pe),ot=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,ot&&I.addToRenderList(A,E),this.info.autoReset===!0&&this.info.reset(),be===!0&&J.beginShadows();const k=w.state.shadowsArray;if(pt.render(k,E,F),be===!0&&J.endShadows(),(z&&R.hasRenderPass())===!1){const Lt=A.opaque,xt=A.transmissive;if(w.setupLights(),F.isArrayCamera){const At=F.cameras;if(xt.length>0)for(let Ot=0,qt=At.length;Ot<qt;Ot++){const ae=At[Ot];Vc(Lt,xt,E,ae)}ot&&I.render(E);for(let Ot=0,qt=At.length;Ot<qt;Ot++){const ae=At[Ot];Hc(A,E,ae,ae.viewport)}}else xt.length>0&&Vc(Lt,xt,E,F),ot&&I.render(E),Hc(A,E,F)}et!==null&&G===0&&(Xt.updateMultisampleRenderTarget(et),Xt.updateRenderTargetMipmap(et)),z&&R.end(C),E.isScene===!0&&E.onAfterRender(C,E,F),ft.resetDefaultState(),V=-1,K=null,S.pop(),S.length>0?(w=S[S.length-1],Xt.setTextureUnits(w.state.textureUnits),be===!0&&J.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?A=v[v.length-1]:A=null,O!==null&&O.renderEnd()};function oo(E,F,X,z){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){const Lt=F.isArrayCamera?Zt:Yt;if(!E.frustumCulled||E.intersectsFrustum(Lt)){z&&gt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ge);const xt=st.update(E),At=E.material;At.visible&&A.push(E,xt,At,X,gt.z,null,F)}}else if(E.isMesh||E.isLine||E.isPoints){const Lt=F.isArrayCamera?Zt:Yt;if(!E.frustumCulled||E.intersectsFrustum(Lt)){const xt=st.update(E),At=E.material;if(z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),gt.copy(E.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),gt.copy(xt.boundingSphere.center)),gt.applyMatrix4(E.matrixWorld).applyMatrix4(ge)),Array.isArray(At)){const Ot=xt.groups;for(let qt=0,ae=Ot.length;qt<ae;qt++){const It=Ot[qt],oe=At[It.materialIndex];oe&&oe.visible&&A.push(E,xt,oe,X,gt.z,It,F)}}else At.visible&&A.push(E,xt,At,X,gt.z,null,F)}}}const vt=E.children;for(let Lt=0,xt=vt.length;Lt<xt;Lt++)oo(vt[Lt],F,X,z)}function Hc(E,F,X,z){const{opaque:k,transmissive:vt,transparent:Lt}=E;w.setupLightsView(X),be===!0&&J.setGlobalState(C.clippingPlanes,X),z&&at.viewport(tt.copy(z)),k.length>0&&Or(k,F,X),vt.length>0&&Or(vt,F,X),Lt.length>0&&Or(Lt,F,X),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Vc(E,F,X,z){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[z.id]===void 0){const It=Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[z.id]=new Xn(1,1,{generateMipmaps:!0,type:It?qn:gn,minFilter:Vn,samples:Math.max(4,te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}const vt=w.state.transmissionRenderTarget[z.id],Lt=z.viewport||tt;vt.setSize(Lt.z*C.transmissionResolutionScale,Lt.w*C.transmissionResolutionScale);const xt=C.getRenderTarget(),At=C.getActiveCubeFace(),Ot=C.getActiveMipmapLevel();C.setRenderTarget(vt),C.getClearColor(Y),ht=C.getClearAlpha(),ht<1&&C.setClearColor(16777215,.5),C.clear(),ot&&I.render(X);const qt=C.toneMapping;C.toneMapping=ii;const ae=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),w.setupLightsView(z),be===!0&&J.setGlobalState(C.clippingPlanes,z),Or(E,X,z),Xt.updateMultisampleRenderTarget(vt),Xt.updateRenderTargetMipmap(vt),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let oe=0,Ue=F.length;oe<Ue;oe++){const Ae=F[oe],{object:we,geometry:Ze,material:Dt,group:sn}=Ae;if(Dt.side===Pe&&we.layers.test(z.layers)){const me=Dt.side;Dt.side=dn,Dt.needsUpdate=!0,Wc(we,X,z,Ze,Dt,sn),Dt.side=me,Dt.needsUpdate=!0,It=!0}}It===!0&&(Xt.updateMultisampleRenderTarget(vt),Xt.updateRenderTargetMipmap(vt))}C.setRenderTarget(xt,At,Ot),C.setClearColor(Y,ht),ae!==void 0&&(z.viewport=ae),C.toneMapping=qt}function Or(E,F,X){const z=F.isScene===!0?F.overrideMaterial:null;for(let k=0,vt=E.length;k<vt;k++){const Lt=E[k],{object:xt,geometry:At,group:Ot}=Lt;let qt=Lt.material;qt.allowOverride===!0&&z!==null&&(qt=z),xt.layers.test(X.layers)&&Wc(xt,F,X,At,qt,Ot)}}function Wc(E,F,X,z,k,vt){O!==null&&k.isNodeMaterial&&O.setObject(E,k),E.onBeforeRender(C,F,X,z,k,vt),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),k.onBeforeRender(C,F,X,z,E,vt),k.transparent===!0&&k.side===Pe&&k.forceSinglePass===!1?(k.side=dn,k.needsUpdate=!0,C.renderBufferDirect(X,F,z,k,E,vt),k.side=Un,k.needsUpdate=!0,C.renderBufferDirect(X,F,z,k,E,vt),k.side=Pe):C.renderBufferDirect(X,F,z,k,E,vt),E.onAfterRender(C,F,X,z,k,vt)}function Xc(E){let F=0;for(const X of E)X.texture!==null&&F++;return F}function $s(E,F,X){F.isScene!==!0&&(F=it);const z=Rt.get(E),k=w.state.lights,vt=w.state.shadowsArray,Lt=k.state.version,xt=j.getParameters(E,k.state,vt,F,X,w.state.lightProbeGridArray),At=j.getProgramCacheKey(xt);let Ot=z.programs;z.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?F.environment:null,z.fog=F.fog;const qt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;z.envMap=T.get(E.envMap||z.environment,qt),z.envMapRotation=z.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Ot===void 0&&(E.addEventListener("dispose",_e),Ot=new Map,z.programs=Ot,z.programVariants=new Map);let ae=Ot.get(At);if(ae!==void 0){if(z.currentProgram===ae&&z.lightsStateVersion===Lt)return qc(E,xt),ae}else xt.uniforms=j.getUniforms(E),O!==null&&E.isNodeMaterial&&O.build(E,X,xt),E.onBeforeCompile(xt,C),ae=j.acquireProgram(xt,At),Ot.set(At,ae),z.uniforms=xt.uniforms;const It=z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(It.clippingPlanes=J.uniform),qc(E,xt),z.needsLights=xf(E),z.lightsStateVersion=Lt,z.needsLights&&(It.ambientLightColor.value=k.state.ambient,It.lightProbe.value=k.state.probe,It.sunLights.value=k.state.sun,It.sunLightShadows.value=k.state.sunShadow,It.directionalLights.value=k.state.directional,It.directionalLightShadows.value=k.state.directionalShadow,It.spotLights.value=k.state.spot,It.spotLightShadows.value=k.state.spotShadow,It.rectAreaLights.value=k.state.rectArea,It.ltc_1.value=k.state.rectAreaLTC1,It.ltc_2.value=k.state.rectAreaLTC2,It.pointLights.value=k.state.point,It.pointLightShadows.value=k.state.pointShadow,It.hemisphereLights.value=k.state.hemi,It.sunShadowMatrix.value=k.state.sunShadowMatrix,It.sunShadowCascade.value=k.state.sunShadowCascade,It.directionalShadowMatrix.value=k.state.directionalShadowMatrix,It.spotLightMatrix.value=k.state.spotLightMatrix,It.spotLightMap.value=k.state.spotLightMap,It.pointShadowMatrix.value=k.state.pointShadowMatrix),z.numLightProbeGrids=Xc(w.state.lightProbeGridArray),z.currentProgram=ae,z.uniformsList=null,ae}function pf(E,F,X,z,k){const vt=Rt.get(E),Lt=vt.currentProgram.id+","+z+","+k;let xt=vt.programVariants.get(Lt);return xt===void 0?(xt=$s(E,F,X),vt.programVariants.set(Lt,xt)):(vt.currentProgram=xt,vt.uniformsList=null,vt.outputColorSpace=z,vt.toneMapping=k),xt}function $c(E){if(E.uniformsList===null){const F=E.currentProgram.getUniforms();E.uniformsList=Pa.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function qc(E,F){const X=Rt.get(E);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function mf(E,F,X,z,k){F.isScene!==!0&&(F=it),Xt.resetTextureUnits();const vt=F.fog,Lt=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?F.environment:null,xt=et===null?C.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:le.workingColorSpace,At=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ot=T.get(z.envMap||Lt,At),qt=z.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ae=!!X.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),It=!!X.morphAttributes.position,oe=!!X.morphAttributes.normal,Ue=!!X.morphAttributes.color;let Ae=ii;z.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Ae=C.toneMapping);const we=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ze=we!==void 0?we.length:0,Dt=Rt.get(z),sn=w.state.lights;if(be===!0&&(ye===!0||E!==K)){const Le=E===K&&z.id===V;J.setState(z,E,Le)}let me=!1,Ri=!1;z.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==sn.state.version||k.isBatchedMesh&&Dt.batching===!1||!k.isBatchedMesh&&Dt.batching===!0||k.isBatchedMesh&&Dt.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Dt.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Dt.instancing===!1||!k.isInstancedMesh&&Dt.instancing===!0||k.isSkinnedMesh&&Dt.skinning===!1||!k.isSkinnedMesh&&Dt.skinning===!0||k.isInstancedMesh&&Dt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Dt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Dt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Dt.instancingMorph===!1&&k.morphTexture!==null||Dt.envMap!==Ot||z.fog===!0&&Dt.fog!==vt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==J.numPlanes||Dt.numIntersection!==J.numIntersection)||Dt.vertexAlphas!==qt||Dt.vertexTangents!==ae||Dt.morphTargets!==It||Dt.morphNormals!==oe||Dt.morphColors!==Ue||Dt.morphTargetsCount!==Ze||Dt.numLightProbeGrids!==Xc(w.state.lightProbeGridArray)?me=!0:(Dt.outputColorSpace!==xt||Dt.toneMapping!==Ae)&&(Ri=!0):(me=!0,Dt.__version=z.version);let Ke=Dt.currentProgram;(me===!0||Ri===!0)&&(Ke=Ri===!0?pf(z,F,k,xt,Ae):$s(z,F,k),O&&z.isNodeMaterial&&O.onUpdateProgram(z,Ke,Dt));let Br=!1,hi=!1,Pi=!1;const he=Ke.getUniforms(),We=Dt.uniforms;if(at.useProgram(Ke.program)&&(Br=!0,hi=!0,Pi=!0),z.id!==V&&(V=z.id,hi=!0),Br||K!==E){at.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),he.setValue(P,"projectionMatrix",E.projectionMatrix),he.setValue(P,"viewMatrix",E.matrixWorldInverse);const Ge=he.map.cameraPosition;Ge!==void 0&&Ge.setValue(P,nn.setFromMatrixPosition(E.matrixWorld)),te.logarithmicDepthBuffer&&he.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&he.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),K!==E&&(K=E,hi=!0,Pi=!0)}if(Dt.needsLights&&(sn.state.sunShadowMap.length>0&&he.setValue(P,"sunShadowMap",sn.state.sunShadowMap,Xt),sn.state.directionalShadowMap.length>0&&he.setValue(P,"directionalShadowMap",sn.state.directionalShadowMap,Xt),sn.state.spotShadowMap.length>0&&he.setValue(P,"spotShadowMap",sn.state.spotShadowMap,Xt),sn.state.pointShadowMap.length>0&&he.setValue(P,"pointShadowMap",sn.state.pointShadowMap,Xt)),k.isSkinnedMesh){he.setOptional(P,k,"bindMatrix"),he.setOptional(P,k,"bindMatrixInverse");const Le=k.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),he.setValue(P,"boneTexture",Le.boneTexture,Xt))}k.isBatchedMesh&&(he.setOptional(P,k,"batchingTexture"),he.setValue(P,"batchingTexture",k._matricesTexture,Xt),he.setOptional(P,k,"batchingIdTexture"),he.setValue(P,"batchingIdTexture",k._indirectTexture,Xt),he.setOptional(P,k,"batchingColorTexture"),k._colorsTexture!==null&&he.setValue(P,"batchingColorTexture",k._colorsTexture,Xt));const Mn=X.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&Q.update(k,X,Ke),(hi||Dt.receiveShadow!==k.receiveShadow)&&(Dt.receiveShadow=k.receiveShadow,he.setValue(P,"receiveShadow",k.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&F.environment!==null&&(We.envMapIntensity.value=F.environmentIntensity),We.dfgLUT!==void 0&&(We.dfgLUT.value=eM()),hi){if(he.setValue(P,"toneMappingExposure",C.toneMappingExposure),Dt.needsLights&&gf(We,Pi),vt&&z.fog===!0&&dt.refreshFogUniforms(We,vt),dt.refreshMaterialUniforms(We,z,ut,zt,w.state.transmissionRenderTarget[E.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){const Le=M;let Ge=0;for(const Kn of w.state.lightProbeGridArray)Kn.texture!==null&&(Le.textures[Ge]=Kn.texture,Le.min[Ge]=Kn.boundingBox.min,Le.max[Ge]=Kn.boundingBox.max,Le.resolution[Ge]=Kn.resolution,Ge++);for(const Kn in Le)Le[Kn].length=Ge;We.probesSH.value=Le.textures,We.probesMin.value=Le.min,We.probesMax.value=Le.max,We.probesResolution.value=Le.resolution}Pa.upload(P,$c(Dt),We,Xt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Pa.upload(P,$c(Dt),We,Xt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&he.setValue(P,"center",k.center),he.setValue(P,"modelViewMatrix",k.modelViewMatrix),he.setValue(P,"normalMatrix",k.normalMatrix),he.setValue(P,"modelMatrix",k.matrixWorld),z.uniformsGroups!==void 0){const Le=z.uniformsGroups;for(let Ge=0,Kn=Le.length;Ge<Kn;Ge++){const Zc=Le[Ge];kt.update(Zc,Ke),kt.bind(Zc,Ke)}}return Ke}function gf(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.sunLights.needsUpdate=F,E.sunLightShadows.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function xf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(E,F,X){const z=Rt.get(E);z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Rt.get(E.texture).__webglTexture=F,Rt.get(E.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:X,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){const X=Rt.get(E);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,X=0){et=E,$=F,G=X;let z=null,k=!1,vt=!1;if(E){const xt=Rt.get(E);if(xt.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(P.FRAMEBUFFER,xt.__webglFramebuffer),tt.copy(E.viewport),Ct.copy(E.scissor),Ht=E.scissorTest,at.viewport(tt),at.scissor(Ct),at.setScissorTest(Ht),V=-1;return}else if(xt.__webglFramebuffer===void 0)Xt.setupRenderTarget(E);else if(xt.__hasExternalTextures)Xt.rebindTextures(E,Rt.get(E.texture).__webglTexture,Rt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const qt=E.depthTexture;if(xt.__boundDepthTexture!==qt){if(qt!==null&&Rt.has(qt)&&(E.width!==qt.image.width||E.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(E)}}const At=E.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(vt=!0);const Ot=Rt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ot[F])?z=Ot[F][X]:z=Ot[F],k=!0):E.samples>0&&Xt.useMultisampledRTT(E)===!1?z=Rt.get(E).__webglMultisampledFramebuffer:Array.isArray(Ot)?z=Ot[X]:z=Ot,tt.copy(E.viewport),Ct.copy(E.scissor),Ht=E.scissorTest}else tt.copy(Nt).multiplyScalar(ut).floor(),Ct.copy(Jt).multiplyScalar(ut).floor(),Ht=ie;if(X!==0&&(z=H),at.bindFramebuffer(P.FRAMEBUFFER,z)&&at.drawBuffers(E,z),at.viewport(tt),at.scissor(Ct),at.setScissorTest(Ht),k){const xt=Rt.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+F,xt.__webglTexture,X)}else if(vt){const xt=F;for(let At=0;At<E.textures.length;At++){const Ot=Rt.get(E.textures[At]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+At,Ot.__webglTexture,X,xt)}}else if(E!==null&&X!==0){const xt=Rt.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,xt.__webglTexture,X)}V=-1};function Yc(E){const F=Rt.get(E);return(F.__readFormat!==E.format||F.__readType!==E.type)&&(F.__readFormat=E.format,F.__readType=E.type,F.__formatReadable=te.textureFormatReadable(E.format),F.__typeReadable=te.textureTypeReadable(E.type)),F}this.readRenderTargetPixels=function(E,F,X,z,k,vt,Lt,xt=0){if(!(E&&E.isWebGLRenderTarget)){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Rt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Lt!==void 0&&(At=At[Lt],Array.isArray(At)&&(At=At[0])),At){at.bindFramebuffer(P.FRAMEBUFFER,At);try{const Ot=E.textures[xt],qt=Ot.format,ae=Ot.type;E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+xt);const It=Yc(Ot);if(It.__formatReadable===!1){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(It.__typeReadable===!1){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-z&&X>=0&&X<=E.height-k&&P.readPixels(F,X,z,k,ct.convert(qt),ct.convert(ae),vt)}finally{const Ot=et!==null?Rt.get(et).__webglFramebuffer:null;at.bindFramebuffer(P.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(E,F,X,z,k,vt,Lt,xt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Rt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Lt!==void 0&&(At=At[Lt],Array.isArray(At)&&(At=At[0])),At)if(F>=0&&F<=E.width-z&&X>=0&&X<=E.height-k){at.bindFramebuffer(P.FRAMEBUFFER,At);const Ot=E.textures[xt],qt=Ot.format,ae=Ot.type;E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+xt);const It=Yc(Ot);if(It.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(It.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const oe=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,oe),P.bufferData(P.PIXEL_PACK_BUFFER,vt.byteLength,P.STREAM_READ),P.readPixels(F,X,z,k,ct.convert(qt),ct.convert(ae),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);const Ue=et!==null?Rt.get(et).__webglFramebuffer:null;at.bindFramebuffer(P.FRAMEBUFFER,Ue);const Ae=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Xp(P,Ae,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,oe),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,vt),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(oe),P.deleteSync(Ae),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,X=0){const z=Math.pow(2,-X),k=Math.floor(E.image.width*z),vt=Math.floor(E.image.height*z),Lt=F!==null?F.x:0,xt=F!==null?F.y:0;Xt.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,X,0,0,Lt,xt,k,vt),at.unbindTexture()},this.copyTextureToTexture=function(E,F,X=null,z=null,k=0,vt=0){let Lt,xt,At,Ot,qt,ae,It,oe,Ue;const Ae=E.isCompressedTexture?E.mipmaps[vt]:E.image;if(X!==null)Lt=X.max.x-X.min.x,xt=X.max.y-X.min.y,At=X.isBox3?X.max.z-X.min.z:1,Ot=X.min.x,qt=X.min.y,ae=X.isBox3?X.min.z:0;else{const he=Math.pow(2,-k);Lt=Math.floor(Ae.width*he),xt=Math.floor(Ae.height*he),E.isDataArrayTexture?At=Ae.depth:E.isData3DTexture?At=Math.floor(Ae.depth*he):At=1,Ot=0,qt=0,ae=0}z!==null?(It=z.x,oe=z.y,Ue=z.z):(It=0,oe=0,Ue=0);const we=ct.convert(F.format),Ze=ct.convert(F.type);let Dt;F.isData3DTexture?(Xt.setTexture3D(F,0),Dt=P.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Xt.setTexture2DArray(F,0),Dt=P.TEXTURE_2D_ARRAY):(Xt.setTexture2D(F,0),Dt=P.TEXTURE_2D),at.activeTexture(P.TEXTURE0),at.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,F.flipY),at.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),at.pixelStorei(P.UNPACK_ALIGNMENT,F.unpackAlignment);const sn=at.getParameter(P.UNPACK_ROW_LENGTH),me=at.getParameter(P.UNPACK_IMAGE_HEIGHT),Ri=at.getParameter(P.UNPACK_SKIP_PIXELS),Ke=at.getParameter(P.UNPACK_SKIP_ROWS),Br=at.getParameter(P.UNPACK_SKIP_IMAGES);at.pixelStorei(P.UNPACK_ROW_LENGTH,Ae.width),at.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ae.height),at.pixelStorei(P.UNPACK_SKIP_PIXELS,Ot),at.pixelStorei(P.UNPACK_SKIP_ROWS,qt),at.pixelStorei(P.UNPACK_SKIP_IMAGES,ae);const hi=E.isDataArrayTexture||E.isData3DTexture,Pi=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){const he=Rt.get(E),We=Rt.get(F),Mn=Rt.get(he.__renderTarget),Le=Rt.get(We.__renderTarget);at.bindFramebuffer(P.READ_FRAMEBUFFER,Mn.__webglFramebuffer),at.bindFramebuffer(P.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ge=0;Ge<At;Ge++)hi&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Rt.get(E).__webglTexture,k,ae+Ge),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Rt.get(F).__webglTexture,vt,Ue+Ge)),P.blitFramebuffer(Ot,qt,Ot+Lt,qt+xt,It,oe,It+Lt,oe+xt,P.DEPTH_BUFFER_BIT,P.NEAREST);at.bindFramebuffer(P.READ_FRAMEBUFFER,null),at.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(k!==0||E.isRenderTargetTexture||Rt.has(E)){const he=Rt.get(E),We=Rt.get(F);at.bindFramebuffer(P.READ_FRAMEBUFFER,L),at.bindFramebuffer(P.DRAW_FRAMEBUFFER,W);for(let Mn=0;Mn<At;Mn++)hi?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,he.__webglTexture,k,ae+Mn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,he.__webglTexture,k),Pi?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,We.__webglTexture,vt,Ue+Mn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,We.__webglTexture,vt),k!==0?P.blitFramebuffer(Ot,qt,Ot+Lt,qt+xt,It,oe,It+Lt,oe+xt,P.COLOR_BUFFER_BIT,P.NEAREST):Pi?P.copyTexSubImage3D(Dt,vt,It,oe,Ue+Mn,Ot,qt,Lt,xt):P.copyTexSubImage2D(Dt,vt,It,oe,Ot,qt,Lt,xt);at.bindFramebuffer(P.READ_FRAMEBUFFER,null),at.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Pi?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(Dt,vt,It,oe,Ue,Lt,xt,At,we,Ze,Ae.data):F.isCompressedArrayTexture?P.compressedTexSubImage3D(Dt,vt,It,oe,Ue,Lt,xt,At,we,Ae.data):P.texSubImage3D(Dt,vt,It,oe,Ue,Lt,xt,At,we,Ze,Ae):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,vt,It,oe,Lt,xt,we,Ze,Ae.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,vt,It,oe,Ae.width,Ae.height,we,Ae.data):P.texSubImage2D(P.TEXTURE_2D,vt,It,oe,Lt,xt,we,Ze,Ae);at.pixelStorei(P.UNPACK_ROW_LENGTH,sn),at.pixelStorei(P.UNPACK_IMAGE_HEIGHT,me),at.pixelStorei(P.UNPACK_SKIP_PIXELS,Ri),at.pixelStorei(P.UNPACK_SKIP_ROWS,Ke),at.pixelStorei(P.UNPACK_SKIP_IMAGES,Br),vt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&P.generateMipmap(Dt),at.unbindTexture()},this.initRenderTarget=function(E){Rt.get(E).__webglFramebuffer===void 0&&Xt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Xt.setTextureCube(E,0):E.isData3DTexture?Xt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Xt.setTexture2DArray(E,0):Xt.setTexture2D(E,0),at.unbindTexture()},this.resetState=function(){$=0,G=0,et=null,at.reset(),ft.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}}const mr={fire:{body:3805712,crest:9054738,belly:16742958,glow:16731402,eye:16757575,horn:16767408,membrane:12071450,metal:.18,rough:.5,aura:16747068,trim:16756838,vein:16734738},ice:{body:12446203,crest:8835048,belly:15399679,glow:6740223,eye:8382719,horn:14677759,membrane:13497087,metal:.1,rough:.18,aura:9430783,trim:11136255,vein:6740223},thunder:{body:2760530,crest:4928399,belly:11046143,glow:9067775,eye:13215487,horn:15787775,membrane:8019199,metal:.3,rough:.4,aura:12291327,trim:14204159,vein:10120191},forest:{body:2046492,crest:4156207,belly:10933118,glow:9429098,eye:14090127,horn:13624224,membrane:7315274,metal:.08,rough:.72,aura:10933118,trim:14217384,vein:9429098},gold:{body:8014352,crest:16761405,belly:16770979,glow:16756766,eye:16765788,horn:16773304,membrane:16766826,metal:.95,rough:.24,aura:16765788,trim:16771494,vein:16761405},diamond:{body:1316143,crest:3092324,belly:14676991,glow:11136255,eye:16748512,horn:16777215,membrane:13235711,metal:.6,rough:.14,aura:14676991,trim:16777215,vein:10478847},white:{body:15918802,crest:14470067,belly:16775920,glow:16770754,eye:16766874,horn:16774886,membrane:16775404,metal:.12,rough:.45,aura:16770754,trim:16774108,vein:16767400},spotted:{body:3123354,crest:1933175,belly:11071712,glow:7336148,eye:10483164,horn:14286838,membrane:9431256,metal:.22,rough:.4,aura:10483164,trim:14286838,vein:7336148}};function va(i){return mr[i]||mr.white}const iM={common:0,rare:1,epic:2,legendary:3};function ws(i,t,e,n=16,s=8){const r=new Td(i.map(u=>new N(...u))),a=r.computeFrenetFrames(n,!1),o=[],l=[],c=[],h=new N,f=new N;for(let u=0;u<=n;u++){const m=u/n;r.getPoint(m,h);const _=t+(e-t)*m,p=a.normals[Math.min(u,a.normals.length-1)],g=a.binormals[Math.min(u,a.binormals.length-1)];for(let x=0;x<=s;x++){const y=x/s*Math.PI*2;f.set(Math.cos(y)*p.x+Math.sin(y)*g.x,Math.cos(y)*p.y+Math.sin(y)*g.y,Math.cos(y)*p.z+Math.sin(y)*g.z).normalize(),o.push(h.x+f.x*_,h.y+f.y*_,h.z+f.z*_),l.push(f.x,f.y,f.z)}}for(let u=0;u<n;u++)for(let m=0;m<s;m++){const _=u*(s+1)+m,p=_+s+1;c.push(_,p,_+1,p,p+1,_+1)}const d=new Te;return d.setAttribute("position",new se(o,3)),d.setAttribute("normal",new se(l,3)),d.setIndex(c),d}function on(i,t={}){var e,n,s,r,a,o;return new Ce({color:i,flatShading:t.flat!==!1,metalness:(e=t.metal)!=null?e:.2,roughness:(n=t.rough)!=null?n:.5,emissive:(s=t.emissive)!=null?s:0,emissiveIntensity:(r=t.emissiveIntensity)!=null?r:.6,transparent:!!t.transparent,opacity:(a=t.opacity)!=null?a:1,side:(o=t.side)!=null?o:Un,depthWrite:t.depthWrite!==!1})}function Ma(i,t){const e=new Id(i.map(([r,a])=>new St(r,a))),n=new bc(e,8),s=new nt(n,t);return s.rotation.x=-Math.PI/2,s}function xu(i,t,e){const n=new Ve,s=.35+e*.24,r=on(t.membrane,{flat:!1,metal:t.metal*.6,rough:t.rough,emissive:t.glow,emissiveIntensity:.12+e*.1,transparent:!0,opacity:.94,side:Pe}),a=on(t.horn,{metal:.25,rough:.45,emissive:t.glow,emissiveIntensity:.1}),o=(f,d,u=.028)=>{const m=new N(d[0]-f[0],d[1]-f[1],d[2]-f[2]),_=m.length(),p=new Fn(u*.55,u,_,6),g=new nt(p,a);return g.position.set((f[0]+d[0])/2,(f[1]+d[1])/2,(f[2]+d[2])/2),g.quaternion.setFromUnitVectors(new N(0,1,0),m.normalize()),n.add(g),g};if(i==="ice"||i==="diamond"){const f=on(i==="ice"?14219007:16777215,{metal:.5,rough:.08,emissive:t.glow,emissiveIntensity:.35+e*.12,transparent:!0,opacity:.92}),d=[[1.15,.1,-.16,.36],[.95,.24,-.42,.29],[.78,.02,-.66,.24],[.5,.36,-.5,.18]];for(const[u,m,_,p]of d){const g=new hn(p,u,4,1),x=new nt(g,f);x.position.set(u*.48,m+.1,_*.5),x.rotation.z=-Math.PI/2+.22,x.rotation.x=_*.9,x.rotation.y=Math.PI/4,n.add(x)}return o([.05,.1,0],[.85,.16,-.18],.035),n}if(i==="forest"){const f=on(t.membrane,{flat:!1,rough:.62,metal:.05,emissive:t.glow,emissiveIntensity:.16,side:Pe});for(const[d,u]of[[0,1.05,.46,.2],[-.34,.92,.38,.16],[.34,.86,.34,.14]].entries()){const[m,_,p,g]=u,x=Ma([[0,0],[_*.45,p],[_,.02],[_*.45,-p]],f);x.position.set(.06,g+.12+d*.02,m),x.rotation.z=-.06*d,n.add(x),o([.02,g+.12,m],[_*.92,g+.14,m],.018)}return n}if(i==="white"||i==="gold"){const f=on(i==="gold"?16769162:t.membrane,{flat:!1,metal:i==="gold"?.85:.1,rough:i==="gold"?.3:.55,emissive:t.glow,emissiveIntensity:.16+e*.08,side:Pe});for(let d=0;d<6;d++){const u=.55+d*.14,m=Ma([[0,0],[u*.5,.17],[u,.05],[u*.5,-.15]],f);m.position.set(.05,.14+d*.035,-.05-d*.1),m.rotation.z=-.12+d*.1,m.rotation.y=-.12*d,n.add(m)}return o([.02,.12,0],[.95,.3,-.42],.03),n}if(i==="spotted"){const f=Ma([[0,0],[.55,.36],[1.05,.2],[1,-.28],[.5,-.4],[.06,-.16]],r);f.position.set(.04,.12,-.06),n.add(f);const d=on(16777215,{emissive:t.glow,emissiveIntensity:.9,rough:.3}),u=[[.4,-.02],[.62,.16],[.78,-.16],[.9,.04]];for(const[m,_]of u){const p=new nt(new ue(.045,6,5),d);p.position.set(m,.2,_-.02),n.add(p)}return o([.03,.14,0],[.92,.2,-.08],.03),n}const l=i==="thunder"?.06:.03,c=Ma([[0,0],[.3,-.18],[.82,-.2],[1.32,-.04],[1.16,.24+l],[1.24,.46+l],[.96,.36],[1,.66+l],[.72,.5],[.74,.82+l],[.46,.6],[.4,.9+l],[.16,.62],[.02,.68]],r);c.position.set(.02,.12,-.02),n.add(c),o([.02,.12,0],[.46,.12,-.14]),o([.46,.12,-.14],[1.3,.12,-.04],.022),o([.46,.12,-.14],[.72,.1,.5],.016),o([.02,.12,0],[.16,.1,.62],.02);const h=new nt(new hn(.055,.22,5),on(t.trim,{emissive:t.glow,emissiveIntensity:.7+s*.4,metal:.6,rough:.2}));return h.position.set(1.34,.16,-.04),h.rotation.z=-Math.PI/2+.3,n.add(h),n}function sM(i,t,e,n){const s=new Ve,r=on(t.horn,{metal:i==="gold"?.9:.25,rough:i==="gold"?.25:.42,emissive:t.glow,emissiveIntensity:i==="gold"?.2:.08+e*.05}),a=n;if(i==="forest")return s.add(new nt(ws([[0,0,0],[a*.08,.16,-.04],[a*.14,.34,-.14]],.05,.022),r)),s.add(new nt(ws([[a*.08,.16,-.04],[a*.2,.28,-.02],[a*.26,.38,.04]],.028,.008),r)),s.add(new nt(ws([[a*.12,.26,-.1],[a*.05,.4,-.16],[a*.02,.5,-.24]],.022,.007),r)),s;if(i==="ice"||i==="diamond"){const l=[[0,.26,-.02,.075,.16],[a*.1,.2,-.08,.06,-.5],[a*.02,.18,-.14,.05,1]];for(const[c,h,f,d,u]of l){const m=new nt(new hn(d,h,5),on(i==="ice"?14677759:16777215,{metal:.4,rough:.1,emissive:t.glow,emissiveIntensity:.4,transparent:!0,opacity:.95}));m.position.set(c,h*.4,f),m.rotation.z=u*.4+a*.25,m.rotation.x=-.3,s.add(m)}return s}if(i==="thunder"){const l=[[0,0,0],[a*.1,.14,-.02],[a*.02,.24,-.1],[a*.16,.36,-.14],[a*.06,.46,-.22]];return s.add(new nt(ws(l,.06,.006,18,6),r)),s}if(i==="gold"){const l=new nt(new hn(.09,.3,6),r);l.position.set(a*.09,.2,0),l.rotation.z=a*.25,s.add(l);const c=new nt(new Hs(.045,0),on(16731501,{emissive:16723285,emissiveIntensity:1.2,metal:.8,rough:.15}));return c.position.set(a*.09,.12,.05),s.add(c),s}if(i==="spotted"){const l=new nt(new Wn(.06,.1,4,8),r);return l.position.set(a*.11,.1,-.02),l.rotation.z=a*.3,s.add(l),s}const o=[[0,0,0],[a*.1,.16,-.05],[a*.18,.3,-.18],[a*.2,.36,-.34]];return s.add(new nt(ws(o,.07,.008,18,7),r)),s}function rM(i,t={}){var gt;const e=oi(i),n=va(e),s=iM[i.rarity]||0,r=(Gn[`wings:${i.parts.wings}`]||{}).element||e,a=(Gn[`horns:${i.parts.horns}`]||{}).element||e,o=(Gn[`eyes:${i.parts.eyes}`]||{}).element||e,l=(Gn[`acc:${i.parts.acc}`]||{}).element||e,c=(Gn[`bg:${i.parts.bg}`]||{}).element||e,h=new Ve,f=new Ve;h.add(f);const d=((gt=t.scale)!=null?gt:1)*(.98+s*.06);h.scale.setScalar(d);const u=on(n.body,{metal:n.metal+s*.04,rough:n.rough,emissive:n.vein,emissiveIntensity:.06+s*.05}),m=on(n.crest,{metal:n.metal*.8,rough:n.rough*.9,emissive:n.glow,emissiveIntensity:.1+s*.06}),_=on(n.belly,{metal:n.metal*.4,rough:Math.max(.2,n.rough*.8),emissive:n.glow,emissiveIntensity:.12+s*.08}),p=new nt(new ue(.38,14,10),u);p.scale.set(1,.84,1.34),p.position.set(0,.98,-.12),f.add(p);const g=new nt(new ue(.33,12,9),u);g.scale.set(.94,.86,1.02),g.position.set(0,.9,-.52),f.add(g);const x=new nt(new ue(.29,12,9),u);x.scale.set(.95,.98,.92),x.position.set(0,1.08,.26),f.add(x);const y=new nt(new ue(.24,12,9),_);y.scale.set(.66,.92,.46),y.position.set(0,.84,.44),f.add(y);for(let it=0;it<3;it++){const ot=new nt(new Re(.26-it*.05,.03,.1),m);ot.position.set(0,.72+it*.12,.5-it*.015),ot.rotation.x=.3,f.add(ot)}for(let it=0;it<5;it++){const ot=new nt(new hn(.05-it*.005,.2-it*.02,5),m);ot.position.set(0,1.28-it*.045,.02-it*.18),ot.rotation.x=-.4-it*.1,f.add(ot)}const M=on(n.horn,{metal:.4,rough:.35}),A=[],w=(it,ot,Tt)=>{const P=new Ve,Wt=new nt(new Wn(.125,.2,4,8),u);Wt.position.y=-.02,Tt||Wt.scale.set(1.15,1,1.1),P.add(Wt);const Qt=new nt(new Wn(.085,.24,4,8),u);Qt.position.set(0,-.26,Tt?.02:-.02),P.add(Qt);const te=new nt(new Re(.17,.07,.24),u);te.position.set(0,-.42,.06),P.add(te);for(let at=-1;at<=1;at++){const Kt=new nt(new hn(.022,.08,4),M);Kt.position.set(at*.055,-.43,.19),Kt.rotation.x=Math.PI/2.1,P.add(Kt)}return P.position.set(it,.5,ot),P.rotation.z=it>0?-.08:.08,f.add(P),A.push(P),P};w(.24,.26,!0),w(-.24,.26,!0),w(.28,-.42,!1),w(-.28,-.42,!1);const v=new nt(ws([[0,1.16,.28],[0,1.36,.4],[0,1.52,.5]],.145,.095,10,9),u);f.add(v);const S=new Ve;S.position.set(0,1.66,.58),f.add(S);const R=new nt(new ue(.165,12,10),u);R.scale.set(1,.95,1.15),S.add(R);for(const it of[-1,1]){const ot=new nt(new Re(.1,.045,.14),m);ot.position.set(it*.085,.085,.07),ot.rotation.z=it*.3,ot.rotation.x=.1,S.add(ot)}const C=new nt(new Fn(.052,.082,.24,8),u);C.rotation.x=Math.PI/2,C.position.set(0,-.045,.18),S.add(C);const U=new nt(new ue(.055,8,6),u);U.scale.set(1,.82,.8),U.position.set(0,-.045,.3),S.add(U);for(const it of[-1,1]){const ot=new nt(new ue(.016,5,4),new fe({color:1182228}));ot.position.set(it*.024,-.025,.335),S.add(ot)}const O=new nt(new Re(.1,.038,.2),_);O.position.set(0,-.1,.17),S.add(O);const H=new nt(new Re(.095,.012,.15),new fe({color:1707288}));H.position.set(0,-.08,.19),S.add(H);for(const it of[-1,1]){const ot=new nt(new hn(.028,.13,4),m);ot.position.set(it*.18,-.02,-.01),ot.rotation.z=it*-1.5,ot.rotation.y=it*.4,S.add(ot)}const L=mr[o]||n,W=new Ce({color:L.eye,emissive:L.eye,emissiveIntensity:2.4+s*.4,roughness:.15,metalness:.1,toneMapped:!1}),$=new fe({color:656912,toneMapped:!1});for(const it of[-1,1]){const ot=new nt(new ue(.062,10,8),W);ot.position.set(it*.105,.03,.095),ot.scale.set(.55,1,.85),ot.rotation.z=it*.3,ot.rotation.y=it*-.3,S.add(ot);const Tt=new nt(new Re(.013,.07,.02),$);Tt.position.set(it*.128,.03,.115),Tt.rotation.z=it*.3,S.add(Tt);const P=new Sh(new ql({map:gr(),color:L.eye,blending:Se,transparent:!0,depthWrite:!1,opacity:.5,toneMapped:!1}));P.scale.setScalar(.3),P.position.set(it*.12,.03,.12),S.add(P)}for(const it of[-1,1]){const ot=sM(a,va(a),s,it);ot.position.set(it*.085,.085,-.05),ot.rotation.x=-.22,ot.scale.setScalar(.92),S.add(ot)}const G=new Ve,et=new Ve;G.rotation.x=-.3,et.rotation.x=-.3,G.position.set(-.24,.96,-.24),et.position.set(.24,.96,-.24),G.scale.setScalar(.82),et.scale.setScalar(.82),G.add(xu(r,va(r),s));const V=xu(r,va(r),s);V.scale.x=-1,et.add(V),f.add(G,et);const K=[],tt=new Ve;tt.position.set(0,.84,-.74),f.add(tt);let Ct=tt,Ht=.12;for(let it=0;it<6;it++){const ot=new Ve,Tt=.2-it*.015,P=new nt(new hn(Ht,Tt+.06,7),it%2?m:u);P.rotation.x=Math.PI/2,P.position.z=-Tt/2-.02,ot.add(P);const Wt=new nt(new hn(.025,.09,4),m);Wt.position.set(0,Ht*.85,-Tt*.5),Wt.rotation.x=-.4,ot.add(Wt),ot.position.z=it===0?0:-.16,Ct.add(ot),Ct=ot,K.push(ot),Ht*=.78}const Y=new nt(new hn(.085,.24,5),m);Y.rotation.x=-Math.PI/2,Y.position.z=-.18,Ct.add(Y);const ht=mr[l]||n,bt=on(s>=2?16769162:ht.trim,{metal:.9,rough:.28,emissive:ht.glow,emissiveIntensity:.3}),zt=new nt(new Si(.18,.03,6,18),bt);zt.position.set(0,1.2,.34),zt.rotation.x=Math.PI/2-.4,f.add(zt);const ut=new nt(new Hs(.075,0),new Ce({color:ht.trim,emissive:ht.glow,emissiveIntensity:1.3,metalness:.7,roughness:.15,toneMapped:!1}));ut.position.set(0,1.03,.46),f.add(ut);const Ft=new Sh(new ql({map:gr(),color:ht.glow,blending:Se,transparent:!0,depthWrite:!1,opacity:.6,toneMapped:!1}));Ft.scale.setScalar(.34),Ft.position.copy(ut.position),f.add(Ft);const pe=new nt(new Si(.52,.01,4,48),new fe({color:(mr[c]||n).aura,transparent:!0,opacity:.5+s*.1,blending:Se,depthWrite:!1,toneMapped:!1}));pe.position.set(0,1.14,-.66),pe.rotation.x=.12,f.add(pe);const Nt=new nt(new Ka(.6,.74,40),new fe({color:aM(i.rarity),transparent:!0,opacity:.34+s*.14,blending:Se,side:Pe,depthWrite:!1,toneMapped:!1}));Nt.rotation.x=-Math.PI/2,Nt.position.y=.03,h.add(Nt);let Jt=null,ie=null;if(t.aura!==!1){const ot=new Float32Array(210),Tt=new Float32Array(210);for(let Qt=0;Qt<70;Qt++)Tt[Qt*3]=Math.random()*Math.PI*2,Tt[Qt*3+1]=.5+Math.random()*1.5,Tt[Qt*3+2]=.4+Math.random()*.62,ot[Qt*3+1]=Math.random()*2;const P=new Te;P.setAttribute("position",new Oe(ot,3));const Wt=new Ya({size:.15+s*.015,map:gr(),color:n.aura,transparent:!0,depthWrite:!1,blending:Se,opacity:.9,sizeAttenuation:!0,toneMapped:!1});Jt=new Mc(P,Wt),Jt.frustumCulled=!1,h.add(Jt),ie={arr:ot,seeds:Tt,count:70,geo:P}}const Yt=new Ee;Yt.position.set(0,-.03,.34),S.add(Yt);let Zt=Math.random()*10,be=0;const ye={moving:0,hurt:0};function ge(it,ot={}){var at;if(Zt+=it,ye.moving+=(((at=ot.moving)!=null?at:0)-ye.moving)*Math.min(1,it*8),ot.aim!==void 0){let Kt=ot.aim-h.rotation.y;for(;Kt>Math.PI;)Kt-=Math.PI*2;for(;Kt<-Math.PI;)Kt+=Math.PI*2;h.rotation.y+=Kt*Math.min(1,it*12)}ot.hurt&&(ye.hurt=Math.min(1,ye.hurt+ot.hurt));const Tt=ye.moving,P=ot.haste||0,Wt=7+Tt*5+P*6,Qt=.42+Tt*.26+P*.22;G.rotation.z=.36+Math.sin(Zt*Wt)*Qt*.45,et.rotation.z=-.36-Math.sin(Zt*Wt)*Qt*.45,G.rotation.y=.2+Math.sin(Zt*Wt+.6)*.07,et.rotation.y=-.2-Math.sin(Zt*Wt+.6)*.07,f.position.y=Math.sin(Zt*2.1)*.022+Math.abs(Math.sin(Zt*9))*.05*Tt,f.rotation.x=-Tt*.09+Math.sin(Zt*2.1)*.01,f.rotation.z=Math.sin(Zt*4.2)*.018*(.4+Tt),A.forEach((Kt,Rt)=>{Kt.rotation.x=Math.sin(Zt*12+(Rt%2?Math.PI:0))*.42*Tt}),K.forEach((Kt,Rt)=>{Kt.rotation.y=Math.sin(Zt*3.2-Rt*.55)*(.1+Tt*.08)+(Rt===0?-(ot.turnLag||0):0),Kt.rotation.x=Math.sin(Zt*2.4-Rt*.4)*.04});let te=0;if(ot.aim!==void 0){for(te=ot.aim-h.rotation.y;te>Math.PI;)te-=Math.PI*2;for(;te<-Math.PI;)te+=Math.PI*2;te=Math.max(-.45,Math.min(.45,te))}if(S.rotation.y+=(te*.55-S.rotation.y)*Math.min(1,it*6),S.rotation.x=Math.sin(Zt*2.3)*.03,ot.attack&&(be=1),be>0){be=Math.max(0,be-it*6);const Kt=Math.sin(be*Math.PI);S.position.z=.64+Kt*.06,O.scale.y=1+Kt*2.2,O.position.y=-.105-Kt*.025}else S.position.z=.64,O.scale.y=1,O.position.y=-.105;if(ye.hurt>0&&(ye.hurt=Math.max(0,ye.hurt-it*4),u.emissiveIntensity=.06+ye.hurt*1.5,u.emissive.setHex(ye.hurt>.02?16723789:n.vein)),pe.rotation.z+=it*.5,pe.material.opacity=.26+Math.sin(Zt*2)*.09+s*.07,ut.rotation.y+=it*1.4,Ft.material.opacity=.42+Math.sin(Zt*3)*.16,Nt.material.opacity=.22+Math.sin(Zt*1.7)*.06+s*.08,Nt.rotation.z+=it*.25,Jt){const Kt=ie.arr;for(let Rt=0;Rt<ie.count;Rt++){const Xt=ie.seeds[Rt*3],T=ie.seeds[Rt*3+1],b=ie.seeds[Rt*3+2],B=.35+Rt%5*.06;let st=Kt[Rt*3+1]+it*B;st>T&&(st=.05),Kt[Rt*3+1]=st;const j=Xt+Zt*(.5+Rt%3*.2);Kt[Rt*3]=Math.cos(j)*(b+.12)*(.6+st*.35),Kt[Rt*3+2]=Math.sin(j)*(b+.12)*(.6+st*.35)}ie.geo.attributes.position.needsUpdate=!0,Jt.material.opacity=.55+Math.sin(Zt*2.4)*.15+P*.3}}function nn(){h.traverse(it=>{it.geometry&&it.geometry.dispose(),it.material&&(Array.isArray(it.material)?it.material:[it.material]).forEach(Tt=>{Tt.map&&Tt.map.dispose&&Tt.map.dispose(),Tt.dispose()})})}return{group:h,update:ge,dispose:nn,mouth:Yt,headG:S,bodyG:f,state:ye}}function aM(i){return{common:11122895,rare:4180223,epic:11957247,legendary:16765517}[i]||11122895}function gr(){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25,"rgba(255,255,255,0.85)"),n.addColorStop(.55,"rgba(255,255,255,0.25)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64);const s=new wd(t);return s.needsUpdate=!0,s}function oM(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Te;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){const f=i[h];let d=0,u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.morphAttributes[m]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0;const f=[];for(let d=0;d<i.length;++d){const u=i[d].index;for(let m=0;m<u.count;++m)f.push(u.getX(m)+h);h+=i[d].attributes.position.count}l.setIndex(f)}for(const h in r){const f=_u(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(const h in a){const f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){const u=[];for(let _=0;_<a[h].length;++_)u.push(a[h][_][d]);const m=_u(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function _u(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new Oe(a,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const f=l/e;for(let d=0,u=h.count;d<u;d++)for(let m=0;m<e;m++){const _=h.getComponent(d,m);o.setComponent(d+f,m,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}function Ut(i,t){const e=new Bt(t),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)s[r*3]=e.r,s[r*3+1]=e.g,s[r*3+2]=e.b;return i.setAttribute("color",new Oe(s,3)),i}function je(i,t,e,n=.85){i.computeBoundingBox();const s=i.boundingBox,r=s.min.y,a=Math.max(1e-4,s.max.y-r),o=new Bt(t),l=new Bt(e),c=new Bt,h=i.attributes.position,f=h.count,d=new Float32Array(f*3);for(let u=0;u<f;u++){const m=Math.pow(Math.min(1,Math.max(0,(h.getY(u)-r)/a)),n);c.copy(l).lerp(o,m),d[u*3]=c.r,d[u*3+1]=c.g,d[u*3+2]=c.b}return i.setAttribute("color",new Oe(d,3)),i}function Qi(i){const t=i.map(n=>(n.attributes.normal||n.computeVertexNormals(),n.deleteAttribute("uv"),n.index?n.toNonIndexed():n)),e=oM(t,!1);return e||console.error("[enemies3d] merge failed"),e}function yt(i,{pos:t=[0,0,0],rot:e=[0,0,0],scale:n=[1,1,1]}={}){const s=new ce,r=new Zi().setFromEuler(new Yn(e[0],e[1],e[2]));return s.compose(new N(t[0],t[1],t[2]),r,new N(n[0],n[1],n[2])),i.applyMatrix4(s),i}const Ie=(i,t,e)=>new Re(i,t,e),Me=(i,t=10,e=8)=>new ue(i,t,e),ln=(i,t,e=5)=>new hn(i,t,e),Ha=(i,t,e=4,n=6)=>new Wn(i,t,e,n),Yo=(i,t=0)=>new Bs(i,t);function lM(){const i=[],t=new ue(.42,14,10);t.applyMatrix4(new ce().makeScale(1,.82,1)),i.push(je(yt(t,{pos:[0,.31,0]}),11141010,2783804));const e=new ue(.45,14,6);return e.applyMatrix4(new ce().makeScale(1,.3,1)),i.push(je(yt(e,{pos:[0,.13,0]}),7659644,2056494)),Qi(i)}function cM(){const i=[];i.push(je(yt(Me(.18,10,8),{pos:[0,.27,0]}),10354566,3116869,1.5));for(let t=0;t<3;t++){const e=t*2.1;i.push(Ut(yt(Me(.045,6,5),{pos:[Math.sin(e)*.09,.21+t*.06,Math.cos(e)*.09]}),15794140))}return Qi(i)}function hM(){const i=[],t=new ue(.075,8,6);t.applyMatrix4(new ce().makeScale(1.5,.55,.9)),i.push(Ut(yt(t,{pos:[-.15,.45,.32],rot:[.35,0,.3]}),16056304));for(let n=0;n<3;n++){const s=-.6+n*.6;i.push(Ut(yt(Me(.045-n*.006,6,5),{pos:[Math.sin(s)*.31,.2+n*.08,Math.cos(s)*.31]}),15007702))}for(const n of[-1,1])i.push(Ut(yt(Me(.095,8,6),{pos:[n*.145,.35,.345]}),16646141)),i.push(Ut(yt(Me(.058,7,6),{pos:[n*.148,.345,.405]}),397578)),i.push(Ut(yt(Me(.024,5,4),{pos:[n*.122,.382,.442]}),16777215));const e=new ue(.055,8,6);e.applyMatrix4(new ce().makeScale(1.3,.42,.32)),i.push(Ut(yt(e,{pos:[0,.235,.395]}),997914));for(let n=0;n<4;n++){const s=-1.1+n*.72;i.push(Ut(yt(Me(.07-n*.008,6,5),{pos:[Math.sin(s)*.36,.08,Math.cos(s)*.34]}),5882472))}return Qi(i)}function uM(){const i=[];i.push(je(yt(Me(.26,10,8),{pos:[0,.5,0],scale:[1,1.12,.86]}),9355861,4023591)),i.push(je(yt(Me(.17,8,6),{pos:[0,.63,-.12]}),8368711,4023591)),i.push(je(yt(Me(.24,11,9),{pos:[0,.86,.01],scale:[1,1.02,1]}),11065706,5541935)),i.push(Ut(yt(Ie(.3,.055,.14),{pos:[0,.95,.13],rot:[.18,0,0]}),6529082)),i.push(Ut(yt(ln(.055,.14,5),{pos:[0,.86,.22],rot:[Math.PI/2.4,0,0]}),10930542));for(const t of[-1,1])i.push(Ut(yt(ln(.075,.36,4),{pos:[t*.26,.92,-.01],rot:[0,0,t*1.18]}),8629580)),i.push(Ut(yt(ln(.035,.22,4),{pos:[t*.27,.92,.03],rot:[0,0,t*1.18]}),5143086));for(const t of[-1,1])i.push(Ut(yt(Me(.052,7,6),{pos:[t*.095,.9,.2]}),16769357)),i.push(Ut(yt(Me(.026,6,5),{pos:[t*.095,.9,.235]}),2755082)),i.push(Ut(yt(ln(.016,.06,4),{pos:[t*.05,.79,.21],rot:[Math.PI,0,0]}),16774880));i.push(Ut(yt(Me(.12,8,6),{pos:[.22,.64,.02],scale:[1,.8,1]}),9067051)),i.push(Ut(yt(Ie(.32,.075,.25),{pos:[0,.37,0]}),5913114)),i.push(Ut(yt(Ie(.07,.07,.02),{pos:[0,.37,.13]}),16765788)),i.push(Ut(yt(Ie(.2,.17,.025),{pos:[0,.27,.13]}),9067051));for(const t of[-1,1])i.push(Ut(yt(Ha(.055,.19,3,6),{pos:[t*.25,.53,.02],rot:[0,0,t*.42]}),7907398)),i.push(Ut(yt(Ha(.06,.15,3,6),{pos:[t*.11,.19,0]}),5537839)),i.push(Ut(yt(Me(.06,6,5),{pos:[t*.11,.09,.03],scale:[1.1,.7,1.3]}),4154662));return i.push(Ut(yt(Ie(.035,.3,.014),{pos:[.33,.62,.11],rot:[0,0,-.38]}),14345714)),i.push(Ut(yt(Ie(.11,.024,.026),{pos:[.27,.48,.11],rot:[0,0,-.38]}),7031338)),i.push(Ut(yt(Ie(.03,.09,.03),{pos:[.25,.44,.11],rot:[0,0,-.38]}),4861976)),i.push(Ut(yt(Ie(.012,.13,.02),{pos:[.355,.64,.12],rot:[0,0,-.38]}),10483164)),Qi(i)}function dM(){const i=[];i.push(je(yt(Me(.18,10,8),{pos:[0,.5,0],scale:[1,1.05,.95]}),9593040,3809116)),i.push(je(yt(Me(.135,9,7),{pos:[0,.66,.02]}),11040992,4860528));for(const t of[-1,1])i.push(Ut(yt(ln(.055,.22,4),{pos:[t*.09,.79,-.01],rot:[0,0,t*.24]}),8015028)),i.push(Ut(yt(ln(.028,.13,4),{pos:[t*.09,.78,.01],rot:[0,0,t*.24]}),3808082));for(const t of[-1,1])i.push(Ut(yt(Me(.038,6,5),{pos:[t*.058,.67,.115]}),16748480)),i.push(Ut(yt(Me(.018,5,4),{pos:[t*.058,.67,.14]}),3473423)),i.push(Ut(yt(ln(.012,.05,4),{pos:[t*.03,.585,.13],rot:[Math.PI,0,0]}),16774376));for(const t of[-1,1]){const e=new Te;e.setAttribute("position",new se([0,0,0,t*.58,.12,-.06,t*.4,-.16,.06,0,0,0,t*.4,-.16,.06,t*.14,-.3,.05,0,0,0,t*.3,.22,.03,t*.58,.12,-.06],3)),e.computeVertexNormals(),i.push(je(yt(e,{pos:[t*.11,.55,-.01]}),10514144,4924528))}for(const t of[-1,1])i.push(Ut(yt(Me(.035,5,4),{pos:[t*.06,.36,.05]}),4860528));return Qi(i)}function fM(){const i=[];i.push(Ut(yt(Ie(.24,.1,.16),{pos:[0,.42,0]}),14209730));for(let n=0;n<3;n++){i.push(Ut(yt(Ie(.055,.07,.05),{pos:[0,.47+n*.075,-.03]}),12564646));const s=new Si(.135-n*.008,.021,4,10,Math.PI*1.15);i.push(Ut(yt(s,{pos:[0,.5+n*.075,.01],rot:[Math.PI/2,0,-Math.PI*.075]}),15130832))}i.push(Ut(yt(Ie(.38,.06,.14),{pos:[0,.74,0]}),14472902)),i.push(je(yt(Me(.17,11,9),{pos:[0,.88,.02],scale:[.92,1,1.04]}),16184038,12433060)),i.push(Ut(yt(Ie(.13,.06,.1),{pos:[0,.79,.11]}),14999504));for(const n of[-1,1])i.push(Ut(yt(Me(.05,6,5),{pos:[n*.07,.885,.135]}),1182744)),i.push(Ut(yt(Me(.03,5,4),{pos:[n*.07,.885,.16]}),6742271)),i.push(Ut(yt(Ie(.03,.04,.02),{pos:[n*.035,.775,.155]}),16775920));const t=new Fn(.185,.19,.06,10);i.push(Ut(yt(t,{pos:[0,.945,.01]}),6972536)),i.push(Ut(yt(Ie(.05,.12,.04),{pos:[0,.89,.19]}),6051432)),i.push(Ut(yt(ln(.045,.1,4),{pos:[0,1,.01]}),8025232));for(const n of[-1,1])i.push(Ut(yt(Ha(.036,.2,3,5),{pos:[n*.21,.55,.02],rot:[0,0,n*.28]}),14736073)),i.push(Ut(yt(Ha(.042,.18,3,5),{pos:[n*.11,.22,0]}),14736073)),i.push(Ut(yt(Ie(.09,.05,.09),{pos:[n*.11,.09,.02]}),7038037));const e=new Fn(.17,.17,.035,10);i.push(Ut(yt(e,{pos:[-.31,.55,.1],rot:[Math.PI/2,0,.1]}),7031338)),i.push(Ut(yt(Me(.055,6,5),{pos:[-.31,.55,.135],scale:[1,1,.6]}),10134452)),i.push(Ut(yt(Ie(.045,.34,.016),{pos:[.33,.5,.1],rot:[0,0,-.34]}),11121862)),i.push(Ut(yt(Ie(.13,.026,.03),{pos:[.28,.37,.1],rot:[0,0,-.34]}),7031338)),i.push(Ut(yt(Ie(.03,.08,.03),{pos:[.27,.33,.1],rot:[0,0,-.34]}),4206620)),i.push(Ut(yt(Ie(.012,.2,.018),{pos:[.35,.52,.108],rot:[0,0,-.34]}),10478847));for(const n of[-1,1]){const s=new Te;s.setAttribute("position",new se([0,0,0,n*.16,-.44,-.08,0,-.5,-.02],3)),s.computeVertexNormals(),i.push(Ut(yt(s,{pos:[0,.72,-.09]}),3811914))}return Qi(i)}function pM(){const i=[];i.push(je(yt(Yo(.44,0),{pos:[0,.56,0],scale:[1.05,1.15,.9]}),7766170,3093570)),i.push(je(yt(Yo(.19,0),{pos:[0,1,.04]}),9081772,3883088));for(const e of[-1,1])i.push(je(yt(Me(.2,8,6),{pos:[e*.4,.83,0],scale:[1,.9,1]}),9147822,3883088)),i.push(je(yt(new Fn(.1,.13,.42,6),{pos:[e*.46,.55,.02],rot:[.08,0,e*.14]}),7897754,3356742)),i.push(je(yt(Yo(.16,0),{pos:[e*.5,.28,.04],scale:[1.1,.95,1.1]}),8555684,3093570)),i.push(je(yt(Ie(.2,.24,.22),{pos:[e*.17,.14,0]}),7173772,2764346)),i.push(Ut(yt(Me(.045,5,4),{pos:[e*.08,1.01,.17]}),16765788));i.push(Ut(yt(Me(.14,8,6),{pos:[0,.58,.32],scale:[1.1,1,.6]}),16751164)),i.push(Ut(yt(Me(.075,6,5),{pos:[0,.58,.37],scale:[1,.8,.5]}),16769184));const t=[[.02,.62,.33,.03,.26,Math.PI*.06],[-.14,.5,.3,.03,.22,Math.PI*.22],[.17,.46,.28,.028,.2,-Math.PI*.18],[0,.36,.26,.026,.2,Math.PI*.1]];for(const[e,n,s,r,a,o]of t)i.push(Ut(yt(Ie(r,a,.03),{pos:[e,n,s],rot:[0,0,o]}),16742958));i.push(Ut(yt(Ie(.02,.14,.03),{pos:[.42,.86,.1],rot:[0,0,.5]}),16747054)),i.push(Ut(yt(Ie(.02,.12,.03),{pos:[-.44,.82,.08],rot:[0,0,-.4]}),16747054)),i.push(Ut(yt(Me(.09,6,5),{pos:[.18,.92,.16],scale:[1.6,.4,1.2]}),4156218)),i.push(Ut(yt(Me(.07,6,5),{pos:[-.2,.72,.24],scale:[1.3,.4,1]}),3496239));for(let e=0;e<3;e++){const n=e/3*Math.PI*2+.4;i.push(Ut(yt(ln(.07,.2,3),{pos:[Math.cos(n)*.55,1.1+Math.sin(e)*.08,Math.sin(n)*.35],rot:[Math.sin(n)*.6,n,Math.cos(n)*.5]}),9081772))}return Qi(i)}function mM(i){const t=new Ve,e=new Ce({color:16756838,emissive:16738834,emissiveIntensity:2.1,roughness:.35,metalness:.1,toneMapped:!1}),n=new Ce({color:2892856,roughness:.7,metalness:.3,flatShading:!0}),s=new Ce({color:7038072,roughness:.8,metalness:.15,flatShading:!0,emissive:1378836,emissiveIntensity:1}),r=new Ce({color:5985648,roughness:.42,metalness:.6,flatShading:!0}),a=new Ce({color:16765788,roughness:.22,metalness:.95});if(i==="goblin-king"){const o=new Ce({color:9091151,roughness:.62,metalness:.05,flatShading:!0}),l=new Ce({color:7313982,roughness:.66,flatShading:!0}),c=new nt(new ue(.7,14,10),o);c.scale.set(1,1.2,.9),c.position.y=1.2,t.add(c);const h=new nt(new ue(.45,12,9),new Ce({color:11061610,roughness:.7,flatShading:!0}));h.scale.set(1,1.05,.55),h.position.set(0,1.05,.42),t.add(h);const f=new nt(new ue(.5,14,10),new Ce({color:10406236,roughness:.58,flatShading:!0}));f.position.y=2,t.add(f);const d=new nt(new ue(.34,10,8),l);d.scale.set(1.1,.7,.9),d.position.set(0,1.74,.16),t.add(d);for(const x of[-1,1]){const y=new nt(ln(.16,.75,4),new Ce({color:8366410,flatShading:!0}));y.position.set(x*.55,2.08,-.02),y.rotation.z=x*1.05,y.rotation.x=-.2,t.add(y);const M=new nt(new ue(.095,8,6),e);M.position.set(x*.2,2.06,.4),t.add(M);const A=new nt(new Re(.26,.07,.1),l);A.position.set(x*.2,2.18,.36),A.rotation.z=x*-.22,t.add(A);const w=new nt(ln(.055,.24,4),new Ce({color:16774368,roughness:.4,flatShading:!0}));w.position.set(x*.14,1.66,.44),w.rotation.x=Math.PI,t.add(w);const v=new nt(new ue(.3,10,8),r);v.scale.set(1.1,.7,1.1),v.position.set(x*.72,1.62,0),t.add(v);const S=new nt(ln(.09,.34,4),s);S.position.set(x*.82,1.85,0),S.rotation.z=x*.35,t.add(S);const R=new nt(new Wn(.17,.55,4,6),o);R.position.set(x*.78,1.14,.05),R.rotation.z=x*.18,t.add(R);const C=new nt(new Wn(.2,.4,4,6),l);C.position.set(x*.28,.42,0),t.add(C)}const u=new nt(new Fn(.42,.44,.14,12,1,!0),a);u.position.y=2.42,t.add(u);for(let x=0;x<8;x++){const y=x/8*Math.PI*2,M=new nt(ln(.075,.36,4),a);if(M.position.set(Math.cos(y)*.4,2.6,Math.sin(y)*.4),t.add(M),x%2===0){const A=new nt(new ue(.045,6,5),new Ce({color:16731540,emissive:13638238,emissiveIntensity:1.6,toneMapped:!1}));A.position.set(Math.cos(y)*.43,2.44,Math.sin(y)*.43),t.add(A)}}const m=new nt(new Fn(.1,.17,1.6,6),new Ce({color:7031338,roughness:.8,flatShading:!0}));m.position.set(1.05,1.22,.1),m.rotation.z=.55,t.add(m);const _=new nt(new Za(.28,0),s);_.position.set(1.42,1.78,.1),t.add(_);for(let x=0;x<5;x++){const y=x/5*Math.PI*2,M=new nt(ln(.06,.2,4),r);M.position.set(1.42+Math.cos(y)*.22,1.78+Math.sin(y)*.22,.1),M.rotation.z=-y,t.add(M)}const p=new nt(new fn(1.25,1.5,1,3),new Ce({color:4857658,roughness:.9,side:Pe,flatShading:!0}));p.position.set(0,1.15,-.42),p.rotation.x=.1,t.add(p);const g=new nt(new Si(.95,.055,6,28),new fe({color:16756813,transparent:!0,opacity:.55,blending:Se,depthWrite:!1,toneMapped:!1}));g.rotation.x=Math.PI/2,g.position.y=.1,t.add(g),t.userData.parts={club:m,headClub:_,aura:g}}else if(i==="bone-knight"){const o=new nt(new Re(.95,1,.62),n);o.position.y=1.5,t.add(o);const l=new nt(new Re(.7,.5,.2),r);l.position.set(0,1.62,.32),t.add(l);for(let p=0;p<3;p++){const g=new nt(new Re(.32-p*.06,.05,.03),new Ce({color:6742271,emissive:3394815,emissiveIntensity:1.8,toneMapped:!1}));g.position.set(0,1.78-p*.14,.43),t.add(g)}const c=new nt(new ue(.42,14,10),new Ce({color:16184038,roughness:.45,flatShading:!0}));c.position.y=2.3,t.add(c);const h=new nt(new Re(.34,.16,.3),new Ce({color:14999504,roughness:.5,flatShading:!0}));h.position.set(0,2,.16),t.add(h);for(const p of[-1,1]){const g=new nt(new ue(.1,8,6),new Ce({color:10483199,emissive:3394815,emissiveIntensity:2.4,toneMapped:!1}));g.position.set(p*.16,2.34,.34),t.add(g);const x=new nt(new ue(.145,8,6),new Ce({color:656914,roughness:.9}));x.position.set(p*.16,2.34,.3),t.add(x);const y=new nt(ln(.1,.6,5),n);y.position.set(p*.33,2.6,-.02),y.rotation.z=p*.55,t.add(y);const M=new nt(new ue(.26,10,8),r);M.scale.set(1,.8,1.1),M.position.set(p*.66,1.92,0),t.add(M);const A=new nt(new Wn(.12,.5,4,6),n);A.position.set(p*.7,1.5,0),t.add(A);const w=new nt(new Wn(.15,.5,4,6),n);w.position.set(p*.24,.6,0),t.add(w);const v=new nt(new Re(.3,.16,.45),r);v.position.set(p*.24,.2,.06),t.add(v)}const f=new nt(new Re(.16,1.9,.07),new Ce({color:13161704,metalness:.9,roughness:.18}));f.position.set(.88,1.5,.18),f.rotation.z=-.22,t.add(f);const d=new nt(new Re(.03,1.8,.02),new Ce({color:10478847,emissive:3394815,emissiveIntensity:1.2,toneMapped:!1}));d.position.set(.94,1.5,.22),d.rotation.z=-.22,t.add(d);const u=new nt(new Re(.55,.1,.14),r);u.position.set(.7,.62,.14),u.rotation.z=-.22,t.add(u);const m=new nt(new Si(.85,.05,6,28),new fe({color:6742271,transparent:!0,opacity:.6,blending:Se,depthWrite:!1,toneMapped:!1}));m.rotation.x=Math.PI/2,m.position.y=.9,t.add(m);const _=new nt(new fn(1.45,1.7,1,3),new Ce({color:1911622,roughness:.95,side:Pe,flatShading:!0}));_.position.set(0,1.3,-.44),_.rotation.x=.1,t.add(_),t.userData.parts={aura:m,blade:f}}else{const o=new nt(new Bs(1.1,1),s);o.position.y=1.5,t.add(o);const l=new nt(new ue(.42,10,8),e);l.position.set(0,1.95,.7),t.add(l);const c=new nt(new ue(.2,8,6),new fe({color:16773312,toneMapped:!1}));c.position.set(0,1.98,.85),t.add(c);for(let u=0;u<3;u++){const m=u/3*Math.PI*2+.5,_=new nt(new Re(.07,.06,.6),new fe({color:16752704,toneMapped:!1}));_.position.set(Math.cos(m)*.45,2.25,Math.sin(m)*.35+.15),_.rotation.y=m,t.add(_)}const h=[];for(let u=0;u<9;u++){const m=u/9*Math.PI*2,_=new nt(new hn(.19,.8,4),s);_.position.set(Math.cos(m)*1,1.5+Math.sin(u*2)*.45,Math.sin(m)*1),_.rotation.set(Math.sin(m)*.6,m,Math.cos(m)*.6),t.add(_),h.push(_)}for(const u of[-1,1]){const m=new nt(new Re(.78,.68,.78),s);m.position.set(u*1.3,.95,.22),t.add(m);const _=new nt(new ue(.12,6,5),e);_.position.set(u*1.3,1.2,.58),t.add(_);const p=new nt(new ue(.12,6,5),e);p.position.set(u*.34,2.1,.8),t.add(p);const g=new nt(new Re(.05,.4,.05),new fe({color:16752704,toneMapped:!1}));g.position.set(u*1.3,1,.6),g.rotation.z=u*.3,t.add(g)}const f=new nt(new Si(1.45,.07,6,32),new fe({color:16738846,transparent:!0,opacity:.6,blending:Se,depthWrite:!1,toneMapped:!1}));f.rotation.x=Math.PI/2,f.position.y=.12,t.add(f);const d=new nt(new Fs(1.9,24),new fe({color:16734738,transparent:!0,opacity:.2,blending:Se,depthWrite:!1,toneMapped:!1}));d.rotation.x=-Math.PI/2,d.position.y=.06,t.add(d),t.userData.parts={shards:h,heart:l,ring:f,pool:d}}return t}const Fi={slime:{name:"슬라임",geo:lM,hp:18,speed:1.5,dmg:7,xp:1,gold:1,radius:.42,cap:54,y:0},goblin:{name:"고블린",geo:uM,hp:30,speed:2.2,dmg:9,xp:2,gold:2,radius:.38,cap:46,y:0},bat:{name:"박쥐",geo:dM,hp:16,speed:3.1,dmg:6,xp:1,gold:1,radius:.3,cap:38,y:1.1,fly:!0},skeleton:{name:"해골 병사",geo:fM,hp:46,speed:1.9,dmg:11,xp:3,gold:3,radius:.36,cap:34,y:0},golem:{name:"엘리트 골렘",geo:pM,hp:190,speed:1.15,dmg:17,xp:9,gold:9,radius:.62,cap:14,y:0,elite:!0}},vu={"goblin-king":{name:"고블린 대왕",hpMul:9,dmg:18,radius:1.15,xp:60,gold:60,height:2.6},"bone-knight":{name:"해골 기사",hpMul:13,dmg:22,radius:1.2,xp:90,gold:90,height:2.8},"magma-golem":{name:"용암 골렘",hpMul:18,dmg:26,radius:1.5,xp:140,gold:140,height:3}},Va=new Map;function gM(i="slime"){let t=Va.get(i);if(t)return t;switch(i){case"slime":t=new ni({vertexColors:!0,transparent:!0,opacity:.72,depthWrite:!1,shininess:95,specular:14221284,emissive:1919524,side:Un});break;case"goblin":t=new ni({vertexColors:!0,shininess:26,specular:6969914,emissive:659974});break;case"bat":t=new ni({vertexColors:!0,shininess:40,specular:11571424,emissive:1575460,side:Pe});break;case"skeleton":t=new ni({vertexColors:!0,shininess:55,specular:16777215,emissive:658452});break;default:t=new ni({vertexColors:!0,flatShading:!0,shininess:8,specular:2760752,emissive:1705988});break}return Va.set(i,t),t}let Oi=null,Bi=null;function xM(){return Oi||(Oi=cM()),Bi||(Bi=new fe({vertexColors:!0,transparent:!1,toneMapped:!1,side:Un})),{geometry:Oi,material:Bi}}let zi=null,ki=null;function _M(){return zi||(zi=hM()),ki||(ki=new fe({vertexColors:!0,transparent:!0,opacity:1,depthWrite:!0,toneMapped:!1,side:Un})),{geometry:zi,material:ki}}const xr=new Map;function vM(i){return xr.has(i)||xr.set(i,Fi[i].geo()),xr.get(i)}function MM(){Va.forEach(i=>i.dispose()),Va.clear(),xr.forEach(i=>i.dispose()),xr.clear(),Oi==null||Oi.dispose(),Oi=null,Bi==null||Bi.dispose(),Bi=null,zi==null||zi.dispose(),zi=null,ki==null||ki.dispose(),ki=null}const qe=Math.PI*2;function Ei(i,t=i){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function ya(i,t,e,n,s){for(let r=-1;r<=1;r++)for(let a=-1;a<=1;a++){const o=t+r*i,l=e+a*i;o<-n||o>i+n||l<-n||l>i+n||s(o,l)}}function Ws(i,t=4,e=!0){const n=new wd(i);return n.colorSpace=e?cn:Hn,n.wrapS=n.wrapT=wr,n.anisotropy=t,n.minFilter=Vn,n.magFilter=tn,n}function yM(i=4){const e=Ei(1024),n=e.getContext("2d"),s=(u,m)=>u+Math.random()*(m-u);n.fillStyle="#15122a",n.fillRect(0,0,1024,1024);for(let u=0;u<26;u++){const m=90+Math.random()*240,_=Math.random()*1024,p=Math.random()*1024,g=u%3===0?"96,76,152":u%3===1?"44,62,84":"22,16,44";ya(1024,_,p,m,(x,y)=>{const M=n.createRadialGradient(x,y,0,x,y,m);M.addColorStop(0,`rgba(${g},0.12)`),M.addColorStop(1,`rgba(${g},0)`),n.fillStyle=M,n.beginPath(),n.arc(x,y,m,0,qe),n.fill()})}const r=7,a=1024/r,o=[],l=[];for(let u=0;u<r;u++){o[u]=[],l[u]=[];for(let m=0;m<r;m++)o[u][m]=s(-.24,.24)*a,l[u][m]=s(-.24,.24)*a}const c=(u,m)=>{const _=u%r,p=m%r;return[u*a+o[_][p],m*a+l[_][p]]},h=(u,m)=>{const[_,p,g,x]=u,y=m===3,M=m===2,A=m===4;let w=s(42,50),v=s(39,47),S=s(70,82);y&&(w=s(58,66),v=s(52,60),S=s(58,66)),M&&(w=s(35,41),v=s(53,60),S=s(74,84)),A&&(w=s(32,37),v=s(29,34),S=s(52,60));const R=s(10,18),C=Math.min(_[0],p[0],g[0],x[0]),U=Math.min(_[1],p[1],g[1],x[1]),O=Math.max(_[0],p[0],g[0],x[0]),H=Math.max(_[1],p[1],g[1],x[1]),L=n.createLinearGradient(C,U,O,H);L.addColorStop(0,`rgb(${Math.round(w+R)},${Math.round(v+R)},${Math.round(S+R*1.1)})`),L.addColorStop(.6,`rgb(${Math.round(w)},${Math.round(v)},${Math.round(S)})`),L.addColorStop(1,`rgb(${Math.round(w-6)},${Math.round(v-6)},${Math.round(S-9)})`);const W=()=>{n.beginPath(),n.moveTo(_[0],_[1]),n.lineTo(p[0],p[1]),n.lineTo(g[0],g[1]),n.lineTo(x[0],x[1]),n.closePath()};W(),n.fillStyle=L,n.fill(),n.strokeStyle="rgba(4,2,12,0.55)",n.lineWidth=2,n.lineJoin="round",W(),n.stroke(),n.strokeStyle=`rgba(206,200,255,${s(.1,.18)})`,n.lineWidth=1.6,n.beginPath(),n.moveTo(x[0],x[1]),n.lineTo(_[0],_[1]),n.lineTo(p[0],p[1]),n.stroke(),n.strokeStyle="rgba(2,1,8,0.35)",n.lineWidth=2.2,n.beginPath(),n.moveTo(p[0],p[1]),n.lineTo(g[0],g[1]),n.lineTo(x[0],x[1]),n.stroke();const $=Math.abs((O-C)*(H-U)),G=18+Math.floor($/700);for(let et=0;et<G;et++){const V=C+Math.random()*(O-C),K=U+Math.random()*(H-U),tt=.5+Math.random()*1.8,Ct=.02+Math.random()*.06;n.fillStyle=Math.random()>.5?`rgba(200,192,255,${Ct})`:`rgba(4,2,12,${Ct})`,n.beginPath(),n.arc(V,K,tt,0,qe),n.fill()}if(Math.random()>.6){const et=C+10+Math.random()*Math.max(1,O-C-20),V=U+10+Math.random()*Math.max(1,H-U-20),K=8+Math.random()*18,tt=n.createRadialGradient(et,V,0,et,V,K);tt.addColorStop(0,"rgba(4,2,12,0.22)"),tt.addColorStop(1,"rgba(4,2,12,0)"),n.fillStyle=tt,n.beginPath(),n.arc(et,V,K,0,qe),n.fill()}if(Math.random()>.68){let et=C+6+Math.random()*Math.max(1,O-C-12),V=U+6,K=Math.PI/2+(Math.random()-.5)*.6;n.strokeStyle="rgba(3,2,9,0.5)",n.lineWidth=1.4,n.beginPath(),n.moveTo(et,V);for(let tt=0;tt<3;tt++)K+=(Math.random()-.5)*1,et=Math.min(O-5,Math.max(C+5,et+Math.cos(K)*(6+Math.random()*14))),V=Math.min(H-5,Math.max(U+5,V+Math.sin(K)*(6+Math.random()*14))),n.lineTo(et,V);n.stroke()}},f=[];for(let u=0;u<r;u++)for(let m=0;m<r;m++){const _=[c(u,m),c(u+1,m),c(u+1,m+1),c(u,m+1)],p=Math.random(),g=p<.04?3:p<.14?2:p<.24?4:0;for(const[x,y]of[[0,0],[-1024,0],[0,-1024],[-1024,-1024]]){const M=_.map(([R,C])=>[R+x,C+y]),A=Math.min(...M.map(R=>R[0])),w=Math.max(...M.map(R=>R[0])),v=Math.min(...M.map(R=>R[1])),S=Math.max(...M.map(R=>R[1]));w<-4||A>1028||S<-4||v>1028||(h(M,g),f.push(M))}}for(let u=0;u<30;u++){const m=Math.random()*1024,_=Math.random()*1024,p=18+Math.random()*60,g=Math.random()>.55;ya(1024,m,_,p,(x,y)=>{const M=n.createRadialGradient(x,y,0,x,y,p);M.addColorStop(0,g?"rgba(62,124,84,0.13)":"rgba(60,76,140,0.11)"),M.addColorStop(1,g?"rgba(62,124,84,0)":"rgba(60,76,140,0)"),n.fillStyle=M,n.beginPath(),n.arc(x,y,p,0,qe),n.fill()})}for(let u=0;u<420;u++){const m=Math.random()*1024,_=Math.random()*1024,p=.6+Math.random()*1.4,g=.03+Math.random()*.06,x=Math.random()>.45;ya(1024,m,_,3,(y,M)=>{n.fillStyle=x?`rgba(196,186,240,${g})`:`rgba(6,4,16,${g})`,n.beginPath(),n.arc(y,M,p,0,qe),n.fill()})}for(let u=0;u<14;u++){const m=Math.random()*1024,_=Math.random()*1024,p=90+Math.random()*190;ya(1024,m,_,p,(g,x)=>{const y=n.createRadialGradient(g,x,0,g,x,p),M=Math.random()>.5;y.addColorStop(0,M?"rgba(6,4,16,0.16)":"rgba(150,140,220,0.05)"),y.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=y,n.beginPath(),n.arc(g,x,p,0,qe),n.fill()})}for(let u=0;u<2600;u++){const m=Math.random()*1024,_=Math.random()*1024,p=.4+Math.random()*1.1,g=.015+Math.random()*.045;n.fillStyle=Math.random()>.5?`rgba(210,200,255,${g})`:`rgba(3,2,10,${g})`,n.beginPath(),n.arc(m,_,p,0,qe),n.fill()}const d=Ws(e,i);return d.repeat.set(21,21),{map:d,normalMap:SM(f),quads:f.length}}function SM(i,t=512,e=4.2){const n=t/1024,s=Ei(t),r=s.getContext("2d");r.fillStyle="#101010",r.fillRect(0,0,t,t);const a=u=>{r.beginPath(),u.forEach(([m,_],p)=>p?r.lineTo(m*n,_*n):r.moveTo(m*n,_*n)),r.closePath()};r.fillStyle="#e2e2e2";for(const u of i)a(u),r.fill();r.save();for(const u of i)a(u),r.clip(),r.lineJoin="round",r.lineWidth=7,r.strokeStyle="#f2f2f2",r.save(),r.translate(-2,-2),a(u),r.stroke(),r.restore(),r.strokeStyle="#8a8a8a",r.save(),r.translate(2.5,2.5),a(u),r.stroke(),r.restore(),r.restore();const l=Ei(t).getContext("2d");try{l.filter="blur(2.5px)"}catch{}l.drawImage(s,0,0);const c=l.getImageData(0,0,t,t).data,h=new Uint8Array(t*t*4),f=(u,m)=>c[((m+t)%t*t+(u+t)%t)*4]/255;for(let u=0;u<t;u++)for(let m=0;m<t;m++){const _=f(m+1,u)-f(m-1,u),p=f(m,u+1)-f(m,u-1);let g=-_*e,x=-p*e,y=1;const M=Math.hypot(g,x,y)||1;g/=M,x/=M,y/=M;const A=(u*t+m)*4;h[A]=Math.round((g*.5+.5)*255),h[A+1]=Math.round((x*.5+.5)*255),h[A+2]=Math.round((y*.5+.5)*255),h[A+3]=255}const d=new _c(h,t,t,Ln);return d.wrapS=d.wrapT=wr,d.repeat.set(21,21),d.magFilter=tn,d.minFilter=Vn,d.generateMipmaps=!0,d.colorSpace=Hn,d.needsUpdate=!0,d}function bM(){const t=Ei(512),e=t.getContext("2d"),n=512/2,s=512/2;e.translate(n,s),e.lineCap="round";const r=(l,c,h,f=0)=>{e.beginPath(),e.strokeStyle=`rgba(255,255,255,${h})`,e.lineWidth=c,e.shadowColor=`rgba(255,255,255,${f})`,e.shadowBlur=f?12:0,e.arc(0,0,l,0,qe),e.stroke(),e.shadowBlur=0};r(512*.47,3,.85),r(512*.44,1.2,.4),r(512*.34,2.2,.55),r(512*.3,1,.3),r(512*.16,1.6,.5),r(512*.05,2,.7);for(let l=0;l<48;l++){const c=l/48*qe,h=l%4===0,f=512*.44,d=512*(h?.415:.428);e.strokeStyle=`rgba(255,255,255,${h?.7:.34})`,e.lineWidth=h?2.4:1.3,e.beginPath(),e.moveTo(Math.cos(c)*f,Math.sin(c)*f),e.lineTo(Math.cos(c)*d,Math.sin(c)*d),e.stroke()}for(let l=0;l<24;l++){const c=l/24*qe,h=512*.318;e.save(),e.rotate(c),e.translate(h,0),e.rotate(Math.PI/2),e.strokeStyle="rgba(255,255,255,0.42)",e.lineWidth=1.7;const f=2+l%3;for(let d=0;d<f;d++)e.beginPath(),e.moveTo((Math.random()-.5)*8,(Math.random()-.5)*10),e.lineTo((Math.random()-.5)*8,(Math.random()-.5)*10),e.stroke();e.restore()}e.strokeStyle="rgba(255,255,255,0.45)",e.lineWidth=1.8;const a=7;for(let l=0;l<2;l++){e.beginPath();for(let c=0;c<=a;c++){const h=c/a*qe+l*.45,f=512*.29,d=Math.cos(h)*f,u=Math.sin(h)*f;c===0?e.moveTo(d,u):e.lineTo(d,u)}e.stroke()}const o=e.createRadialGradient(0,0,0,0,0,512*.2);return o.addColorStop(0,"rgba(255,255,255,0.5)"),o.addColorStop(.45,"rgba(255,255,255,0.12)"),o.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=o,e.beginPath(),e.arc(0,0,512*.2,0,qe),e.fill(),Ws(t,4)}function wM(){const t=Ei(256),e=t.getContext("2d"),n=256/2,s=256/2,r=e.createRadialGradient(n,s,256*.2,n,s,256*.5);r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.5,"rgba(255,255,255,0.05)"),r.addColorStop(.72,"rgba(255,255,255,0.20)"),r.addColorStop(.845,"rgba(255,255,255,0.62)"),r.addColorStop(.905,"rgba(255,255,255,0.95)"),r.addColorStop(.945,"rgba(255,255,255,0.42)"),r.addColorStop(.985,"rgba(255,255,255,0.06)"),r.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=r,e.beginPath(),e.arc(n,s,256*.5,0,qe),e.fill();for(let a=0;a<54;a++){const o=a/54*qe+Math.random()*.05,l=.02+Math.random()*.05,c=256*(.62+Math.random()*.16),h=256*(.9+Math.random()*.06),f=.1+Math.random()*.34;e.strokeStyle=`rgba(255,255,255,${f})`,e.lineWidth=1+Math.random()*2.6,e.beginPath(),e.arc(n,s,(c+h)*.5,o-l,o+l),e.stroke()}for(let a=0;a<14;a++){const o=Math.random()*qe,l=256*.9,c=n+Math.cos(o)*l,h=s+Math.sin(o)*l,f=e.createRadialGradient(c,h,0,c,h,7);f.addColorStop(0,"rgba(255,255,255,0.95)"),f.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=f,e.beginPath(),e.arc(c,h,7,0,qe),e.fill()}return Ws(t,2)}function EM(){const t=Ei(128),e=t.getContext("2d"),n=e.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);n.addColorStop(0,"rgba(255,255,255,0.9)"),n.addColorStop(.35,"rgba(255,255,255,0.34)"),n.addColorStop(.7,"rgba(255,255,255,0.08)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,128,128);const s=Ws(t,2);return s.wrapS=s.wrapT=Rn,s}function AM(){const t=Ei(128),e=t.getContext("2d"),n=128/2,s=128/2,r=e.createRadialGradient(n,s,0,n,s,128*.24);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.5,"rgba(255,255,255,0.45)"),r.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=r,e.beginPath(),e.arc(n,s,128*.24,0,qe),e.fill(),e.globalCompositeOperation="lighter";for(const a of[0,Math.PI/2]){e.save(),e.translate(n,s),e.rotate(a);const o=e.createLinearGradient(-128*.5,0,128*.5,0);o.addColorStop(0,"rgba(255,255,255,0)"),o.addColorStop(.5,"rgba(255,255,255,0.85)"),o.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=o,e.fillRect(-128*.5,-2.2,128,4.4),e.restore()}return Ws(t,2)}function _r(){const t=Ei(64),e=t.getContext("2d"),n=e.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.4,"rgba(255,255,255,0.55)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64);const s=Ws(t,2);return s.wrapS=s.wrapT=Rn,s}const Ui=Math.PI*2;function Mu(i,t,e){i.computeBoundingBox();const n=i.boundingBox,s=Math.max(1e-4,n.max.y-n.min.y),r=new Bt(t),a=new Bt(e),o=new Bt,l=i.attributes.position,c=new Float32Array(l.count*3);for(let h=0;h<l.count;h++){const f=Math.min(1,Math.max(0,(l.getY(h)-n.min.y)/s));o.copy(a).lerp(r,Math.pow(f,.9)),c[h*3]=o.r,c[h*3+1]=o.g,c[h*3+2]=o.b}return i.setAttribute("color",new Oe(c,3)),i}function TM({renderer:i,scene:t,rng:e=Math.random}){var ge,nn;const n=new Ve;n.name="terrain",t.add(n);const s=Math.min(8,((nn=(ge=i==null?void 0:i.capabilities)==null?void 0:ge.getMaxAnisotropy)==null?void 0:nn.call(ge))||4),r=[],a=new fn(160,160),o=yM(s),l=new ni({map:o.map,normalMap:o.normalMap,normalScale:new St(1.5,1.5),color:16777215,specular:1840944,shininess:7,emissive:525850}),c=new nt(a,l);c.rotation.x=-Math.PI/2,c.receiveShadow=!1,n.add(c),r.push(a,l,o.normalMap);const h=bM(),f=new fe({map:h,transparent:!0,opacity:.12,color:9137407,blending:Se,depthWrite:!1,toneMapped:!1,side:Pe}),d=new fn(1,1),u=9,m=new $e(d,f,u);m.frustumCulled=!1;const _=[9137407,7297760,10124287,6258400,9137407,8019148,10451686,6969544,9401584],p=new Ee,g=[[0,0,17,0],[18,-24,8,.6],[-26,14,7,1.9],[34,28,6,3.1],[-38,-30,7.5,.9],[6,-46,6.5,2.4],[-10,44,7,4.2],[46,-8,5.5,5.1],[-50,34,6,2.9]];for(let gt=0;gt<u;gt++){const[it,ot,Tt,P]=g[gt];p.position.set(it,.045,ot),p.rotation.set(-Math.PI/2,0,P),p.scale.setScalar(Tt),p.updateMatrix(),m.setMatrixAt(gt,p.matrix);const Wt=new Bt(_[gt%_.length]);m.setColorAt&&m.setColorAt(gt,Wt)}m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0),n.add(m),r.push(d,f);const x=(gt,it)=>gt+e()*(it-gt),y=(gt,it)=>{const ot=e()*Ui,Tt=x(gt,it);return[Math.cos(ot)*Tt,Math.sin(ot)*Tt]},M=new Za(1,0);Mu(M,9077684,2761796);const A=new ni({color:16777215,vertexColors:!0,specular:2761792,shininess:8,flatShading:!0}),w=230,v=new $e(M,A,w);v.frustumCulled=!1;const S=[14209778,12564196,15260912,11116748,15787775];for(let gt=0;gt<w;gt++){const[it,ot]=y(2.4,74),Tt=gt%17===0?x(.24,.38):x(.05,.18);p.position.set(it,Tt*x(.05,.16),ot),p.rotation.set(e()*.4,e()*Ui,e()*.4),p.scale.set(Tt*x(1,1.5),Tt*x(.45,.8),Tt*x(1,1.5)),p.updateMatrix(),v.setMatrixAt(gt,p.matrix);const P=new Bt(S[gt%S.length]);P.offsetHSL(x(-.03,.03),0,x(-.05,.05)),v.setColorAt&&v.setColorAt(gt,P)}v.instanceMatrix.needsUpdate=!0,v.instanceColor&&(v.instanceColor.needsUpdate=!0),n.add(v),r.push(M,A);const R=new Fs(1,10),C=new fe({color:328460,transparent:!0,opacity:.22,depthWrite:!1}),U=new $e(R,C,w);U.frustumCulled=!1;for(let gt=0;gt<w;gt++){v.getMatrixAt(gt,p.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale);const it=Math.max(p.scale.x,p.scale.z)||.1;p.position.y=.025,p.rotation.set(-Math.PI/2,0,0),p.scale.setScalar(it*.95),p.updateMatrix(),U.setMatrixAt(gt,p.matrix)}U.instanceMatrix.needsUpdate=!0,n.add(U),r.push(R,C);const O=new Hs(1,0),H=(gt,it,ot)=>{const Tt=new ni({color:it,specular:16777215,shininess:90,emissive:ot,transparent:!0,opacity:.92,flatShading:!0}),P=new $e(O,Tt,gt);P.frustumCulled=!1;for(let Wt=0;Wt<gt;Wt++){const[Qt,te]=y(4,68),at=x(.4,1.1);p.position.set(Qt,at*.32,te),p.rotation.set(x(-.25,.25),e()*Ui,x(-.25,.25)),p.scale.set(x(.13,.26),at,x(.13,.26)),p.updateMatrix(),P.setMatrixAt(Wt,p.matrix)}return P.instanceMatrix.needsUpdate=!0,n.add(P),r.push(Tt),P};H(26,8018646,3085928),H(14,5224152,1327710);const L=new Fn(.17,.26,1,6,1,!1);Mu(L,8024726,1183266);const W=new ni({color:16777215,vertexColors:!0,specular:1709608,shininess:6,flatShading:!0}),$=18,G=new $e(L,W,$);G.frustumCulled=!1;for(let gt=0;gt<$;gt++){const[it,ot]=y(16,72),Tt=x(.5,1.5);p.position.set(it,Tt*.5-.06,ot),p.rotation.set(x(-.06,.06),e()*Ui,x(-.06,.06)),p.scale.set(x(.85,1.2),Tt,x(.85,1.2)),p.updateMatrix(),G.setMatrixAt(gt,p.matrix)}G.instanceMatrix.needsUpdate=!0,n.add(G),r.push(L,W);const et=new ue(1,6,5),V=new fe({color:8057040,transparent:!0,opacity:.5,blending:Se,depthWrite:!1,toneMapped:!1}),K=26,tt=new $e(et,V,K);tt.frustumCulled=!1;for(let gt=0;gt<K;gt++){const[it,ot]=y(3,62),Tt=x(.09,.2);p.position.set(it,x(.04,.2),ot),p.rotation.set(0,0,0),p.scale.set(Tt*x(1,1.8),Tt*x(.6,1.2),Tt*x(1,1.8)),p.updateMatrix(),tt.setMatrixAt(gt,p.matrix)}tt.instanceMatrix.needsUpdate=!0,n.add(tt),r.push(et,V);const Ct=_r(),Ht=20,Y=new fn(1,1),ht=new fe({map:Ct,color:16777215,transparent:!0,opacity:.16,blending:Se,depthWrite:!1,toneMapped:!1,side:Pe}),bt=new $e(Y,ht,Ht);bt.frustumCulled=!1,bt.renderOrder=1;const zt=[];for(let gt=0;gt<Ht;gt++){const[it,ot]=y(0,52),Tt=x(2.2,5.5),P=new Bt(e()>.55?9403391:7317759);P.multiplyScalar(x(.25,.6)),bt.setColorAt(gt,P),zt.push({x:it,z:ot,size:Tt,phase:e()*Ui,speed:x(.04,.12),rot:e()*Ui}),p.position.set(it,.16,ot),p.rotation.set(-Math.PI/2,0,e()*Ui),p.scale.setScalar(Tt),p.updateMatrix(),bt.setMatrixAt(gt,p.matrix)}bt.instanceMatrix.needsUpdate=!0,bt.instanceColor&&(bt.instanceColor.needsUpdate=!0),n.add(bt),r.push(Y,ht);const ut=150,Ft=new Float32Array(ut*3),pe=new Float32Array(ut*3),Nt=new Float32Array(ut*3);for(let gt=0;gt<ut;gt++){const[it,ot]=y(0,34);Ft[gt*3]=it,Ft[gt*3+1]=x(.1,3.2),Ft[gt*3+2]=ot,Nt[gt*3]=x(-.06,.06),Nt[gt*3+1]=x(.03,.14),Nt[gt*3+2]=x(-.06,.06);const Tt=new Bt(e()>.5?14208255:11069695);Tt.multiplyScalar(x(.3,.8)),pe[gt*3]=Tt.r,pe[gt*3+1]=Tt.g,pe[gt*3+2]=Tt.b}const Jt=new Te;Jt.setAttribute("position",new Oe(Ft,3)),Jt.setAttribute("color",new Oe(pe,3));const ie=new Ya({size:.11,map:Ct,vertexColors:!0,transparent:!0,opacity:.75,blending:Se,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}),Yt=new Mc(Jt,ie);Yt.frustumCulled=!1,n.add(Yt),r.push(Jt,ie);let Zt=0;function be(gt,it){Zt+=gt;for(let P=0;P<Ht;P++){const Wt=zt[P],Qt=Wt.x+Math.sin(Zt*Wt.speed+Wt.phase)*3.2,te=Wt.z+Math.cos(Zt*Wt.speed*.8+Wt.phase)*2.6;p.position.set(Qt,.16+Math.sin(Zt*Wt.speed*1.6+Wt.phase)*.05,te),p.rotation.set(-Math.PI/2,0,Wt.rot+Zt*Wt.speed*.4);const at=1+Math.sin(Zt*Wt.speed*2.2+Wt.phase)*.12;p.scale.setScalar(Wt.size*at),p.updateMatrix(),bt.setMatrixAt(P,p.matrix)}bt.instanceMatrix.needsUpdate=!0;const ot=it?it.position.x:0,Tt=it?it.position.z:0;for(let P=0;P<ut;P++)Ft[P*3]+=Nt[P*3]*gt,Ft[P*3+1]+=Nt[P*3+1]*gt,Ft[P*3+2]+=Nt[P*3+2]*gt,Ft[P*3+1]>3.4&&(Ft[P*3]=ot+(e()-.5)*26,Ft[P*3+1]=.06,Ft[P*3+2]=Tt+(e()-.5)*26);Jt.attributes.position.needsUpdate=!0}function ye(){r.forEach(gt=>{var it;return(it=gt.dispose)==null?void 0:it.call(gt)}),Y.dispose(),ht.dispose(),Jt.dispose(),ie.dispose(),n.removeFromParent()}return{group:n,floor:c,update:be,dispose:ye}}const Qd=Math.PI*2;class yu{constructor(t,{count:e=240,texture:n=null,size:s=1}={}){const r=new fn(s,s),a=new fe({map:n||_r(),transparent:!0,opacity:1,blending:Se,depthWrite:!1,depthTest:!0,toneMapped:!1,side:Pe});this.mesh=new $e(r,a,e),this.mesh.instanceMatrix.setUsage(_n),this.mesh.frustumCulled=!1,this.mesh.count=0,this.mesh.instanceColor=new vi(new Float32Array(e*3),3),this.mesh.instanceColor.setUsage(_n),this.mesh.renderOrder=3,t.add(this.mesh),this.count=e,this.nodes=Array.from({length:e},()=>({life:0,max:1,x:0,y:0,z:0,size:1,r:1,g:1,b:1,spin:0,rot:0})),this.cursor=0,this._dummy=new Ee}emit(t,e,n,s,r,a=.25,o=0){const l=this.nodes[this.cursor];this.cursor=(this.cursor+1)%this.count;const c=jd(r);return l.life=a,l.max=a,l.x=t,l.y=e,l.z=n,l.size=s,l.r=c.r,l.g=c.g,l.b=c.b,l.spin=o,l.rot=Math.random()*Qd,l}update(t,e){const n=this._dummy;let s=0;const r=e.quaternion;for(let a=0;a<this.count;a++){const o=this.nodes[a];if(o.life<=0||(o.life-=t,o.life<=0))continue;const l=o.life/o.max,c=o.spin?1+(1-l)*1.2:l,h=o.size*(.35+.65*(o.spin?1:Math.pow(l,.55)));n.position.set(o.x,o.y,o.z),n.quaternion.copy(r),o.spin&&n.rotateZ(o.rot+(1-l)*1.6),n.scale.setScalar(Math.max(1e-4,h*(o.spin?c:1))),n.updateMatrix(),this.mesh.setMatrixAt(s,n.matrix);const f=o.spin?l:Math.pow(l,1.35);this.mesh.instanceColor.setXYZ(s,o.r*f,o.g*f,o.b*f),s++}this.mesh.count=s,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}clear(){this.nodes.forEach(t=>t.life=0),this.mesh.count=0}}class CM{constructor(t,{slots:e=10}={}){const n=new fn(1,1),s=wM(),r=EM();this.slots=[];for(let a=0;a<e;a++){const o=new Ve;o.rotation.x=-Math.PI/2,o.visible=!1,o.renderOrder=2;const l=(d,u)=>{const m=new nt(n,new fe({map:d,transparent:!0,opacity:u,blending:Se,depthWrite:!1,depthTest:!0,toneMapped:!1,side:Pe}));return o.add(m),m},c=l(r,0),h=l(s,0),f=l(s,0);t.add(o),this.slots.push({group:o,wake:c,rim:h,echo:f,life:0,max:1,from:.3,to:1,radius:1,width:.4})}this.ringGeo=n,this.ringTex=s,this.discTex=r}spawn(t,e,n,s,r,a=.4){const o=this.slots.find(c=>c.life<=0)||this.slots[0];o.life=s,o.max=s,o.radius=r,o.width=a,o.group.visible=!0,o.group.position.set(t,.05,e),o.group.rotation.z=Math.random()*Qd;const l=jd(n);return o.rim.material.color.copy(l),o.echo.material.color.copy(l).multiplyScalar(.72),o.wake.material.color.copy(l).multiplyScalar(.5),o.rim.material.opacity=.9,o.echo.material.opacity=.6,o.wake.material.opacity=.35,o.group.scale.setScalar(.001),o}update(t){for(const e of this.slots){if(e.life<=0)continue;if(e.life-=t,e.life<=0){e.group.visible=!1;continue}const n=1-e.life/e.max,s=Math.pow(n,.58),r=e.from+(e.radius-e.from)*s;e.group.scale.setScalar(r),e.group.rotation.z+=t*.35;const a=Math.pow(1-n,1.35);e.rim.material.opacity=.95*a,e.echo.material.opacity=.55*Math.pow(1-Math.min(1,n*1.6),1.2),e.echo.scale.setScalar(.72+n*.1),e.wake.material.opacity=.32*Math.pow(1-n,2.2)}}dispose(){for(const t of this.slots)t.rim.material.dispose(),t.echo.material.dispose(),t.wake.material.dispose();this.ringGeo.dispose(),this.ringTex.dispose(),this.discTex.dispose()}}const Su=new Map;function jd(i){typeof i!="number"&&(i=16777215);let t=Su.get(i);return t||(t=new Bt(i),Su.set(i,t)),t}const tf=[{id:"atk",icon:"⚔️",title:"예리한 발톱",desc:"공격력 +22%",max:8,tier:"atk"},{id:"aspd",icon:"💨",title:"폭풍의 날갯짓",desc:"공격속도 +15%",max:8,tier:"speed"},{id:"proj",icon:"🎯",title:"분열하는 숨결",desc:"기본 공격 투사체 +1",max:4,tier:"atk"},{id:"move",icon:"👣",title:"가벼운 발놀림",desc:"이동속도 +12%",max:5,tier:"speed"},{id:"crit",icon:"💥",title:"치명적인 일격",desc:"치명타 확률 +7%",max:5,tier:"crit"},{id:"magnet",icon:"🧲",title:"탐욕의 자석",desc:"경험치 획득 범위 +35%",max:4,tier:"util"},{id:"skill",icon:"✨",title:"속성 각성",desc:"속성 스킬 피해 +25%",max:6,tier:"skill"},{id:"skillSize",icon:"🌊",title:"확산하는 기운",desc:"속성 스킬 범위 +18%",max:4,tier:"skill"},{id:"maxhp",icon:"❤️",title:"굳건한 심장",desc:"최대 체력 +18% · 즉시 회복",max:6,tier:"hp"},{id:"regen",icon:"🌱",title:"재생하는 비늘",desc:"초당 체력 회복 +0.7%",max:4,tier:"hp"},{id:"pierce",icon:"➡️",title:"꿰뚫는 송곳니",desc:"기본 공격 관통 +1",max:3,tier:"atk"},{id:"cdr",icon:"⏱️",title:"가속하는 마나",desc:"속성 스킬 쿨타임 -8%",max:4,tier:"skill"},{id:"gold",icon:"💰",title:"황금의 눈",desc:"골드 +25% · 경험치 +10%",max:4,tier:"util"},{id:"evolve",icon:"🐲",title:"드래곤 각성",desc:"속성 스킬이 진화합니다 (1회)",max:1,minLevel:5,tier:"evolve"}],ef=Object.fromEntries(tf.map(i=>[i.id,i]));function RM(i,t,e=Math.random,n=3){const s=tf.filter(l=>!((i[l.id]||0)>=l.max||l.minLevel&&t<l.minLevel)),r=[],a=s.find(l=>l.id==="evolve");a&&(r.push(a),s.splice(s.indexOf(a),1));const o=s.slice();for(;r.length<n&&o.length;){const l=Math.floor(e()*o.length);r.push(o.splice(l,1)[0])}for(;r.length<n;)r.push(ef.gold);return r.slice(0,n)}function bu(i){return Math.round(10+Math.pow(i,1.42)*8)}const wu=45,PM=76,LM=9.2,IM=15,ys=.62,ar=.55,Zo=.62,Ko=.5,wn=Math.PI*2,Sa=(i,t,e)=>i<t?t:i>e?e:i,Jo=(i,t,e)=>i+(t-i)*e,xi=(i,t,e,n)=>{const s=i-e,r=t-n;return s*s+r*r},DM=165,Qo=[55,110,165],NM=["goblin-king","bone-knight","magma-golem"],Eu=190,Au={fire:{speed:13,radius:.34,color:16742958,pierce:1,dmg:1,burn:1},ice:{speed:15,radius:.28,color:9430783,pierce:0,dmg:.72,spread:3,slow:.45},thunder:{speed:24,radius:.22,color:13215487,pierce:0,dmg:.85},forest:{speed:14,radius:.26,color:10933118,pierce:1,dmg:.9,homing:6},gold:{speed:9,radius:.5,color:16765788,pierce:2,dmg:1.5},diamond:{speed:27,radius:.2,color:14676991,pierce:2,dmg:1.05,crit:.15},white:{speed:19,radius:.26,color:16770754,pierce:0,dmg:.9,push:2.2},spotted:{speed:16,radius:.3,color:10483164,pierce:0,dmg:.9,bounces:3}};class UM{constructor(t,e,n={}){this.canvas=t,this.overlay=e,this.octx=e.getContext("2d"),this.dragon=n.dragon,this.meta=n.meta,this.sfx=n.sfx,this.perms=n.perms||(this.meta?this.meta.perms:{}),this.onLevelUp=n.onLevelUp||(()=>{}),this.onEnd=n.onEnd||(()=>{}),this.onHud=n.onHud||(()=>{}),this.onEvent=n.onEvent||(()=>{}),this.timeScale=1,this.ok=!1,this.raf=0,this.last=0,this.hudT=0,this.paused=!1,this.ended=!1,this.levelupOpen=!1,this.ready=!1,this.damageNumbers=[],this.pendingLevels=0,this.rng=zM(2654435769);try{this.renderer=new nM({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.setClearColor(1183786,1),this.renderer.outputColorSpace=cn,this.ok=!0}catch(o){this.ok=!1,this.glError=o;return}this.scene=new l0,this.scene.background=new Bt(1183786),this.scene.fog=new gc(1183786,60,140),this.camera=new An(wu,1,.1,200),this.camOffset=new N(0,13,10),this.camLook=new N,this.camShake=0;const s=new rm(12562687,1709360,1.45);this.scene.add(s);const r=new Yh(16773344,1.85);r.position.set(9,18,7),this.scene.add(r);const a=new Yh(8019199,.9);a.position.set(-8,10,-10),this.scene.add(a),this.terrain=TM({renderer:this.renderer,scene:this.scene,rng:this.rng}),this.ground=this.terrain.floor,this.buildHero(),this.buildPools(),this.resetState(),this._boundResize=()=>this.resize(),window.addEventListener("resize",this._boundResize),this.resize(),this.ready=!0}buildHero(){this.hero3d=rM(this.dragon,{scale:1.12*ys}),this.scene.add(this.hero3d.group),this.hero={x:0,z:0,vx:0,vz:0,aim:0,invuln:0,hurtFlash:0};const t=new nt(new Fs(.62,20),new fe({color:0,transparent:!0,opacity:.38,depthWrite:!1}));t.rotation.x=-Math.PI/2,t.position.y=.02,t.scale.setScalar(ys),this.heroShadow=t,this.scene.add(t);const e=new nt(new fn(2.6,2.6),new fe({map:gr(),color:16777215,transparent:!0,opacity:.28,blending:Se,depthWrite:!1,toneMapped:!1}));e.rotation.x=-Math.PI/2,e.position.y=.03,this.heroGlow=e,this.scene.add(e);const n=new nt(new Ka(.86,1,56),new fe({color:16777215,transparent:!0,opacity:0,blending:Se,side:Pe,depthWrite:!1,toneMapped:!1}));n.rotation.x=-Math.PI/2,n.position.y=.04,this.auraRing=n,this.scene.add(n),this.shieldMesh=new nt(new ue(1.15,16,12),new fe({color:16765788,transparent:!0,opacity:0,blending:Se,depthWrite:!1,toneMapped:!1,side:Pe})),this.shieldMesh.position.y=1*ys,this.shieldMesh.scale.setScalar(ys),this.scene.add(this.shieldMesh)}buildPools(){this.enemyMeshes={};for(const[u,m]of Object.entries(Fi)){const _=new $e(vM(u),gM(u),m.cap);_.instanceMatrix.setUsage(_n),_.frustumCulled=!1,_.count=0;const p=new Float32Array(m.cap*3).fill(1);_.instanceColor=new vi(p,3),_.instanceColor.setUsage(_n),this.scene.add(_),this.enemyMeshes[u]=_}const t=xM();this.slimeCoreMesh=new $e(t.geometry,t.material,Fi.slime.cap),this.slimeCoreMesh.instanceMatrix.setUsage(_n),this.slimeCoreMesh.frustumCulled=!1,this.slimeCoreMesh.count=0,this.scene.add(this.slimeCoreMesh);const e=_M();this.slimeFaceMesh=new $e(e.geometry,e.material,Fi.slime.cap),this.slimeFaceMesh.instanceMatrix.setUsage(_n),this.slimeFaceMesh.frustumCulled=!1,this.slimeFaceMesh.count=0,this.slimeFaceMesh.renderOrder=5,this.scene.add(this.slimeFaceMesh);const n=new fe({color:0,transparent:!0,opacity:.24,depthWrite:!1});this.shadowMesh=new $e(new Fs(.5,12),n,Eu+2),this.shadowMesh.instanceMatrix.setUsage(_n),this.shadowMesh.frustumCulled=!1,this.shadowMesh.count=0,this.scene.add(this.shadowMesh);const s=new Bs(1,1),r=new fe({color:16777215,transparent:!0,opacity:.95,blending:Se,depthWrite:!1,toneMapped:!1});this.projMesh=new $e(s,r,180),this.projMesh.instanceMatrix.setUsage(_n),this.projMesh.frustumCulled=!1,this.projMesh.count=0,this.projMesh.instanceColor=new vi(new Float32Array(540).fill(1),3),this.scene.add(this.projMesh);const a=new fe({map:_r(),color:16777215,transparent:!0,opacity:.55,blending:Se,depthWrite:!1,toneMapped:!1,side:Pe});this.projGlow=new $e(new fn(1,1),a,180),this.projGlow.instanceMatrix.setUsage(_n),this.projGlow.frustumCulled=!1,this.projGlow.count=0,this.projGlow.instanceColor=new vi(new Float32Array(540).fill(1),3),this.projGlow.renderOrder=2,this.scene.add(this.projGlow),this.bulletMesh=new $e(new Bs(1,0),new fe({color:16731501,transparent:!0,opacity:.95,blending:Se,depthWrite:!1,toneMapped:!1}),80),this.bulletMesh.instanceMatrix.setUsage(_n),this.bulletMesh.frustumCulled=!1,this.bulletMesh.count=0,this.scene.add(this.bulletMesh),this.gemMesh=new $e(new Hs(1,1),new fe({color:16777215,transparent:!0,opacity:.95,blending:Se,depthWrite:!1,toneMapped:!1}),320),this.gemMesh.instanceMatrix.setUsage(_n),this.gemMesh.frustumCulled=!1,this.gemMesh.count=0,this.gemMesh.instanceColor=new vi(new Float32Array(320*3).fill(1),3),this.scene.add(this.gemMesh),this.gemGlow=new $e(new fn(1,1),new fe({map:_r(),color:16777215,transparent:!0,opacity:.4,blending:Se,depthWrite:!1,toneMapped:!1,side:Pe}),320),this.gemGlow.instanceMatrix.setUsage(_n),this.gemGlow.frustumCulled=!1,this.gemGlow.count=0,this.gemGlow.instanceColor=new vi(new Float32Array(320*3).fill(1),3),this.gemGlow.renderOrder=2,this.scene.add(this.gemGlow),this.trail=new yu(this.scene,{count:380,texture:_r(),size:1}),this.flare=new yu(this.scene,{count:90,texture:AM(),size:1});const o=420,l=new Float32Array(o*3),c=new Float32Array(o*3);for(let u=0;u<o;u++)l[u*3+1]=-999;const h=new Te;h.setAttribute("position",new Oe(l,3)),h.setAttribute("color",new Oe(c,3));const f=new Ya({size:.22,map:gr(),vertexColors:!0,transparent:!0,opacity:1,blending:Se,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1});this.points=new Mc(h,f),this.points.frustumCulled=!1,this.scene.add(this.points),this.particleGeo=h,this.particleMat=f,this.particles=Array.from({length:o},()=>({life:0,max:1,x:0,y:-999,z:0,vx:0,vy:0,vz:0,r:1,g:1,b:1,grav:0})),this.particleCursor=0,this.rings=new CM(this.scene,{slots:10}),this.boltGeo=new Te;const d=64;this.boltPos=new Float32Array(d*3),this.boltGeo.setAttribute("position",new Oe(this.boltPos,3)),this.bolts=new M0(this.boltGeo,new Sd({color:14205695,transparent:!0,opacity:0,blending:Se,depthWrite:!1,toneMapped:!1})),this.bolts.frustumCulled=!1,this.bolts.visible=!1,this.boltLife=0,this.scene.add(this.bolts),this.beams=new Ve,this.scene.add(this.beams);for(let u=0;u<10;u++){const m=new nt(new Re(.12,.06,1),new fe({color:14676991,transparent:!0,opacity:0,blending:Se,depthWrite:!1,toneMapped:!1}));m.visible=!1,this.beams.add(m)}this.boss=null}resetState(){this.stats=As(this.dragon,{perms:this.perms,run:{levels:{}}}),this.levels={},this.time=0,this.wave=1,this.kills=0,this.goldEarned=0,this.gemsEarned=0,this.level=1,this.xp=0,this.xpNeed=bu(1),this.hp=this.stats.maxHp,this.maxHp=this.stats.maxHp,this.shield=0,this.hasteT=0,this.hero.invuln=0,this.hero.hurtFlash=0,this.attackCd=.35,this.skillCd=1.2,this.spawnCd=.4,this.bossIndex=0,this.bossSpawned=0,this.dmgDone=0,this.enemies=[],this.projectiles=[],this.bullets=[],this.gems=[],this.damageNumbers.length=0,this.pendingLevels=0,this.ended=!1,this.paused=!1,this.levelupOpen=!1,this.moveX=0,this.moveZ=0,this.attackPulse=0,this.keys=new Set,this.gameOverReason=null,this.startedAt=performance.now(),this.auraRing.material.color.setHex(parseInt(this.stats.elementMeta.color.slice(1),16)),this.lastHud=null}resize(){if(!this.ok)return;const t=this.canvas.getBoundingClientRect(),e=Math.max(1,Math.round(t.width||window.innerWidth)),n=Math.max(1,Math.round(t.height||window.innerHeight));this.renderer.setSize(e,n,!1),this.camera.aspect=e/n;const r=Math.max(LM,IM*this.camera.aspect)/(2*Math.tan(wu*Math.PI/360)*this.camera.aspect),a=PM*Math.PI/180;this.camOffset.set(0,Math.sin(a)*r,Math.cos(a)*r),this.camera.updateProjectionMatrix();const o=Math.min(window.devicePixelRatio||1,2);this.overlay.width=Math.round(e*o),this.overlay.height=Math.round(n*o),this.overlay.style.width=`${e}px`,this.overlay.style.height=`${n}px`,this.vw=e,this.vh=n,this.odpr=o;const l=this.octx;if(l){const c=l.createRadialGradient(e/2,n*.46,Math.min(e,n)*.34,e/2,n*.5,Math.max(e,n)*.74);c.addColorStop(0,"rgba(4,2,12,0)"),c.addColorStop(.68,"rgba(4,2,12,0.18)"),c.addColorStop(1,"rgba(3,1,10,0.72)"),this._vignette=c}this.placeCamera()}placeCamera(){if(!this.ok)return;const t=this.hero||{x:0,z:0};this.camera.position.set(t.x+this.camOffset.x,this.camOffset.y,t.z+this.camOffset.z),this.camLook.set(t.x,0,t.z),this.camera.lookAt(this.camLook),this.camera.updateMatrixWorld()}viewBounds(t=0){const e=this.camera,n=e.position;let s=1/0,r=-1/0,a=1/0,o=-1/0;const l=new N;for(let c=0;c<9;c++){l.set(c%3-1,Math.floor(c/3)-1,.5).unproject(e);const h=l.y-n.y;if(h>-1e-4)continue;const f=-n.y/h,d=n.x+(l.x-n.x)*f,u=n.z+(l.z-n.z)*f;d<s&&(s=d),d>r&&(r=d),u<a&&(a=u),u>o&&(o=u)}return{minX:s-t,maxX:r+t,minZ:a-t,maxZ:o+t,cx:(s+r)/2,cz:(a+o)/2,w:r-s,h:o-a}}ndcOf(t,e,n){return new N(t,e,n).project(this.camera)}offscreenPoint(t=.8,e=2.2){const n=this.viewBounds(),s=Math.max(.001,n.maxX-n.minX),r=Math.max(.001,n.maxZ-n.minZ);let a=this.rng()*2*(s+r);const o=t+this.rng()*e;return a<s?{x:n.minX+a,z:n.minZ-o}:(a-=s,a<s?{x:n.minX+a,z:n.maxZ+o}:(a-=s,a<r?{x:n.maxX+o,z:n.minZ+a}:(a-=r,{x:n.minX-o,z:n.minZ+Math.min(a,r)})))}bindInput(){const t=this.canvas.parentElement||this.canvas;this.pointer={active:!1,id:null,ox:0,oy:0,x:0,y:0};const e=n=>{const s=this.canvas.getBoundingClientRect();return{x:n.clientX-s.left,y:n.clientY-s.top}};this._onDown=n=>{if(this.paused||this.ended)return;const s=e(n);if(this.pointer.active=!0,this.pointer.id=n.pointerId,this.pointer.ox=s.x,this.pointer.oy=s.y,this.pointer.x=s.x,this.pointer.y=s.y,t.setPointerCapture)try{t.setPointerCapture(n.pointerId)}catch{}this.onEvent&&this.onEvent("joystick")},this._onMove=n=>{if(!this.pointer.active)return;const s=e(n);this.pointer.x=s.x,this.pointer.y=s.y;const r=s.x-this.pointer.ox,a=s.y-this.pointer.oy,o=Math.hypot(r,a),l=8,c=62;if(o>l){const h=Math.min(1,(o-l)/(c-l));this.moveX=r/o*h,this.moveZ=a/o*h}else this.moveX=0,this.moveZ=0},this._onUp=n=>{this.pointer&&n.pointerId!==this.pointer.id||(this.pointer.active=!1,this.moveX=0,this.moveZ=0)},this._onKey=n=>{const s=n.key.toLowerCase();["arrowup","arrowdown","arrowleft","arrowright","w","a","s","d"].includes(s)&&(this.keys.add(s),n.preventDefault(),this.syncKeys())},this._onKeyUp=n=>{const s=n.key.toLowerCase();this.keys.delete(s)&&this.syncKeys()},t.addEventListener("pointerdown",this._onDown),t.addEventListener("pointermove",this._onMove),t.addEventListener("pointerup",this._onUp),t.addEventListener("pointercancel",this._onUp),window.addEventListener("keydown",this._onKey),window.addEventListener("keyup",this._onKeyUp),this._el=t}syncKeys(){const t=this.keys;let e=0,n=0;(t.has("a")||t.has("arrowleft"))&&(e-=1),(t.has("d")||t.has("arrowright"))&&(e+=1),(t.has("w")||t.has("arrowup"))&&(n-=1),(t.has("s")||t.has("arrowdown"))&&(n+=1);const s=Math.hypot(e,n)||1;e||n?(this.moveX=e/s,this.moveZ=n/s,this.keyboardActive=!0):this.keyboardActive&&(this.keyboardActive=!1,this.moveX=0,this.moveZ=0)}unbindInput(){const t=this._el;t&&(t.removeEventListener("pointerdown",this._onDown),t.removeEventListener("pointermove",this._onMove),t.removeEventListener("pointerup",this._onUp),t.removeEventListener("pointercancel",this._onUp),window.removeEventListener("keydown",this._onKey),window.removeEventListener("keyup",this._onKeyUp))}start(){var e,n;if(!this.ok)return;this.stop(),this.resetState(),this.bindInput(),(n=(e=this.renderer).compile)==null||n.call(e,this.scene,this.camera),this.last=performance.now(),this.running=!0;const t=s=>{if(!this.running)return;this.raf=requestAnimationFrame(t);const r=(s-this.last)/1e3;this.last=s;const a=Math.min(.05,r)*this.timeScale;!this.paused&&!this.ended&&this.update(a),this.render(a)};this.raf=requestAnimationFrame(t)}stop(){this.running=!1,cancelAnimationFrame(this.raf),this.unbindInput()}dispose(){var t,e,n,s;this.stop(),window.removeEventListener("resize",this._boundResize),this.hero3d&&this.hero3d.dispose(),(t=this.terrain)==null||t.dispose(),(n=(e=this.rings)==null?void 0:e.dispose)==null||n.call(e),(s=this.scene)==null||s.traverse(r=>{r.geometry&&r.geometry.dispose(),r.material&&(Array.isArray(r.material)?r.material:[r.material]).forEach(o=>o.dispose())}),this.renderer&&this.renderer.dispose(),MM()}update(t){this.time+=t,this.wave=Math.min(9,Math.floor(this.time/20)+1);const e=this.stats.speed*(this.hasteT>0?1.55:1),n=Math.hypot(this.moveX,this.moveZ);if(n>.02){const h=this.moveX/Math.max(1,n),f=this.moveZ/Math.max(1,n);this.hero.x+=h*e*t*Math.min(1,n),this.hero.z+=f*e*t*Math.min(1,n),this.hero.aim=Math.atan2(h,f)}const s=55;this.hero.x=Sa(this.hero.x,-s,s),this.hero.z=Sa(this.hero.z,-s,s),this.hasteT>0&&(this.hasteT-=t),this.hero.invuln>0&&(this.hero.invuln-=t),this.hero.hurtFlash>0&&(this.hero.hurtFlash-=t);const r=this.stats.regen+(this.stats.element==="forest"?this.stats.skill.regen:0);r>0&&this.hp>0&&(this.hp=Math.min(this.maxHp,this.hp+this.maxHp*r*t));const a=this.nearestEnemy(this.hero.x,this.hero.z,13);a&&(this.hero.aim=Math.atan2(a.x-this.hero.x,a.z-this.hero.z)),this.attackCd-=t;const o=this.stats.aspd*(this.hasteT>0?1.35:1);if(this.attackCd<=0&&a&&(this.fireBasic(a),this.attackCd=1/Math.max(.15,o)),this.skillCd-=t,this.skillCd<=0&&(this.castSkill(),this.skillCd=Math.max(.5,this.stats.skill.cd*this.stats.skillCd)),this.time<DM){this.spawnCd-=t;const h=Sa(.6-this.time*.004,.13,.6);this.spawnCd<=0&&(this.spawnWave(),this.spawnCd=h)}this.bossIndex<Qo.length&&this.time>=Qo[this.bossIndex]&&(this.spawnBoss(NM[this.bossIndex]),this.bossIndex++),this.updateEnemies(t),this.updateProjectiles(t),this.updateBullets(t),this.updateGems(t),this.updateParticles(t),this.updateRings(t),this.updateBoss(t),this.hero3d.group.position.set(this.hero.x,0,this.hero.z),this.heroShadow.position.set(this.hero.x,.02,this.hero.z),this.heroGlow.position.set(this.hero.x,.03,this.hero.z),this.heroGlow.material.color.setHex(parseInt(this.stats.elementMeta.color.slice(1),16));const l=Math.min(1,Math.hypot(this.moveX,this.moveZ));if(this.hero3d.update(t,{moving:l,aim:this.hero.aim,attack:this.attackPulse>0,hurt:this.hero.hurtFlash>0?1:0,haste:this.hasteT>0?1:0}),this.attackPulse>0&&(this.attackPulse-=t*4),this.stats.element,["aura","blizzard","spores"].includes(this.stats.skill.kind)){const h=Math.max(1.2,this.stats.skill.radius*this.stats.skillRadius);this.auraRing.position.set(this.hero.x,.04,this.hero.z),this.auraRing.scale.setScalar(h),this.auraRing.material.opacity=.16+Math.sin(this.time*4)*.05}else this.auraRing.material.opacity=0;if(this.shieldMesh.position.set(this.hero.x,1*ys,this.hero.z),this.shieldMesh.material.opacity=this.shield>0?.16+Math.sin(this.time*6)*.05:0,this.shieldMesh.material.color.setHex(parseInt(this.stats.elementMeta.color.slice(1),16)),this.hudT+=t,this.hudT>.08){this.hudT=0;const h=this.hudState(),f=`${Math.round(h.hp)}|${h.level}|${h.kills}|${h.gold}|${h.gems}|${h.wave}|${Math.floor(h.time)}|${h.bossHpPct.toFixed(2)}`;f!==this.lastHud&&(this.lastHud=f,this.onHud(h))}this.hp<=0&&!this.ended&&this.finish(!1,"hp")}nearestEnemy(t,e,n=999){let s=null,r=n*n;for(const a of this.enemies){if(!a.active)continue;const o=xi(t,e,a.x,a.z);o<r&&(r=o,s=a)}return this.boss&&this.boss.alive&&xi(t,e,this.boss.x,this.boss.z)<r&&(s=this.boss),s}fireBasic(t){var c,h;const e=this.stats.element,n=Au[e]||Au.white,s=(n.spread||1)+Math.max(0,this.stats.projectiles-1),r=Math.atan2(t.x-this.hero.x,t.z-this.hero.z),a=this.stats.crit+(n.crit||0);for(let f=0;f<s;f++){const d=s>1?(f-(s-1)/2)*.14:0,u=r+d,m=this.rng()<a;let _=this.stats.atk*(n.dmg||1)*(.9+this.rng()*.2);m&&(_*=this.stats.critMul),this.projectiles.push({x:this.hero.x+Math.sin(u)*.6,z:this.hero.z+Math.cos(u)*.6,y:1.15,vx:Math.sin(u)*n.speed,vz:Math.cos(u)*n.speed,life:1.35,r:n.radius,dmg:_,crit:m,pierce:(n.pierce||0)+this.stats.pierce,hits:new Set,kind:e,color:n.color,burn:n.burn,slow:n.slow,push:n.push,homing:n.homing,bounces:n.bounces,trailT:0})}this.attackPulse=1;const o=this.hero.x+Math.sin(r)*.55,l=this.hero.z+Math.cos(r)*.55;this.flare.emit(o,1.1,l,.55,n.color,.15,1),this.trail.emit(o,1.1,l,.5,n.color,.18),(h=(c=this.sfx)==null?void 0:c.shoot)==null||h.call(c,e)}castSkill(){var c,h,f,d;const t=this.stats.skill,e=this.stats.skillMult*(this.stats.evolved?1.8:1),n=t.radius*this.stats.skillRadius*(this.stats.evolved?1.25:1),s=this.stats.atk,r=this.stats.element,a=parseInt(this.stats.elementMeta.color.slice(1),16),o=this.hero.x,l=this.hero.z;switch((h=(c=this.sfx)==null?void 0:c.skill)==null||h.call(c,r),t.kind){case"aura":{this.spawnRing(o,l,a,.4,n,.45);const u=s*t.mult*e;this.damageArea(o,l,n,u,{burn:1.2}),this.burst(o,l,.6,a,8);break}case"blizzard":{this.spawnRing(o,l,9430783,.6,n,1.6);const u=s*t.mult*e;this.damageArea(o,l,n,u,{slow:t.slow}),this.burst(o,l,1,9430783,12);break}case"chain":{let u={x:o,z:l};const m=new Set;let _=this.nearestEnemy(o,l,n);const p=[];for(let g=0;g<t.jumps&&_;g++){const x=s*t.mult*e*Math.pow(.85,g);this.hitEnemy(_,x,{crit:!1,element:r}),p.push([u.x,1.1,u.z],[_.x,1,_.z]),m.add(_),u={x:_.x,z:_.z},_=this.nearestEnemyExcluding(_.x,_.z,n,m)}p.length&&this.drawBolts(p,.28);break}case"spores":{this.spawnRing(o,l,10933118,.5,n,.9);const u=s*t.mult*e;this.damageArea(o,l,n,u,{poison:2}),this.burst(o,l,.8,10933118,7);break}case"shield":{const u=this.maxHp*(t.shield*(this.stats.evolved?1.6:1));this.shield=Math.min(this.maxHp*.8,this.shield+u),this.spawnRing(o,l,16765788,.5,n,.8),this.damageArea(o,l,n,s*t.mult*e,{push:2.5}),this.burst(o,l,1,16765788,10);break}case"starburst":{const u=t.rays;for(let m=0;m<u;m++){const _=m/u*wn+this.time;this.spawnBeam(o,l,_,n,.45),this.damageRay(o,l,_,n,.55,s*t.mult*e)}(d=(f=this.sfx)==null?void 0:f.zap)==null||d.call(f);break}case"shockwave":{this.spawnRing(o,l,16770754,.3,n,.6),this.damageArea(o,l,n,s*t.mult*e,{push:t.push*(this.stats.evolved?1.6:1)}),this.burst(o,l,.5,16770754,14);break}case"haste":{this.hasteT=2.5*(this.stats.evolved?1.6:1),this.spawnRing(o,l,10483164,.3,n*1.3,.5),this.damageArea(o,l,n,s*t.mult*e,{}),this.burst(o,l,.7,10483164,10);break}}}damageArea(t,e,n,s,r={}){const a=n*n;for(const o of this.enemies)o.active&&xi(t,e,o.x,o.z)<=a&&(this.hitEnemy(o,s,{element:this.stats.element}),r.slow&&(o.slowT=Math.max(o.slowT,1.6)),r.burn&&(o.burnT=Math.max(o.burnT,r.burn)),r.poison&&(o.poisonT=Math.max(o.poisonT,r.poison)),r.push&&this.pushEnemy(o,t,e,r.push));this.boss&&this.boss.alive&&xi(t,e,this.boss.x,this.boss.z)<=(n+this.boss.radius)**2&&this.hitEnemy(this.boss,s,{element:this.stats.element})}damageRay(t,e,n,s,r,a){const o=Math.sin(n),l=Math.cos(n);for(const c of this.enemies){if(!c.active)continue;const h=c.x-t,f=c.z-e,d=h*o+f*l;if(d<0||d>s)continue;Math.abs(h*l-f*o)<r+c.radius&&this.hitEnemy(c,a,{element:this.stats.element})}if(this.boss&&this.boss.alive){const c=this.boss.x-t,h=this.boss.z-e,f=c*o+h*l;f>0&&f<s&&Math.abs(c*l-h*o)<r+this.boss.radius&&this.hitEnemy(this.boss,a,{element:this.stats.element})}}pushEnemy(t,e,n,s){const r=t.x-e,a=t.z-n,o=Math.hypot(r,a)||1;t.kx=r/o*s,t.kz=a/o*s}hitEnemy(t,e,n={}){var o;if(!t||t.dead)return;t.hp-=e,t.flash=.12,t.flashEl=n.element||this.stats.element,this.dmgDone+=e;const s=!!n.crit||e>this.stats.atk*1.6,r=(t.fly?1.6:1)+(t.height||0)*.5;this.addDamageNumber(t.x,r,t.z,Math.round(e),s,t.flashEl),this.rng()<.5&&this.spark(t.x,r,t.z,n.element,s?6:3);const a=((o=Cn[t.flashEl])==null?void 0:o.color)||"#ffffff";s?(this.flare.emit(t.x,r,t.z,.8,a,.3,1),this.flare.emit(t.x,r,t.z,.5,16777215,.16,1)):this.rng()<.35&&this.flare.emit(t.x,r,t.z,.42,a,.18,1),t.hp<=0&&this.killEnemy(t)}killEnemy(t){var o,l;if(t.dead)return;t.dead=!0,t.active=!1,this.kills++;const e=t.type?Fi[t.type]:vu[t.kind],n=Math.round((e.gold||0)*this.stats.goldMul);this.goldEarned+=n;const s=t.boss?16747054:t.elite?9425151:12298495;this.burst(t.x,t.z,t.boss?2.4:t.elite?1.4:.9,s,t.boss?46:t.elite?16:8),this.flare.emit(t.x,t.fly?1.5:.9,t.z,t.boss?2.6:.8,s,t.boss?.6:.26,1),(t.boss||t.elite)&&(this.spawnRing(t.x,t.z,s,t.boss?.7:.45,t.boss?6:2.2,.5),this.trail.emit(t.x,.6,t.z,t.boss?3.4:1.4,s,.5));const r=e.xp||1,a=t.boss?8:t.elite?2:1;for(let c=0;c<a;c++){const h=this.rng()*wn,f=t.boss?1.8+this.rng()*2:.2+this.rng()*.5;this.gems.push({x:t.x+Math.cos(h)*f,z:t.z+Math.sin(h)*f,y:.4,vx:0,vz:0,value:Math.max(1,Math.round(r/a)),t:this.rng()*6})}t.boss?this.gemsEarned+=12:t.elite?this.gemsEarned+=2:this.rng()<.03&&(this.gemsEarned+=1),t.boss&&(this.onEvent("bossKilled"),t.group&&(this.scene.remove(t.group),t.group.traverse(c=>{c.geometry&&c.geometry.dispose(),c.material&&(Array.isArray(c.material)?c.material:[c.material]).forEach(h=>h.dispose())})),this.boss===t&&(this.boss=null),this.bossIndex>=Qo.length&&this.finish(!0,"victory")),(l=(o=this.sfx)==null?void 0:o.kill)==null||l.call(o)}spawnWave(){const t=this.time,e=[["slime",1]];t>12&&e.push(["bat",.7]),t>28&&e.push(["goblin",1]),t>50&&e.push(["skeleton",.8]),t>85&&e.push(["golem",.18]),t>120&&e.push(["golem",.3],["skeleton",1]);const n=t>100?5:t>30?4:3;for(let s=0;s<n;s++){const r=e.reduce((l,c)=>l+c[1],0);let a=this.rng()*r,o="slime";for(const[l,c]of e)if(a-=c,a<0){o=l;break}this.spawnEnemy(o)}}spawnEnemy(t){if(this.enemies.filter(a=>a.active).length>=Eu)return null;const e=Fi[t];if(!e)return null;1+this.time/70,this.placeCamera();const n=this.offscreenPoint(.9,2.4),s=this.enemies.find(a=>!a.active),r=s||{};return r.active=!0,r.dead=!1,r.type=t,r.elite=!!e.elite,r.boss=!1,r.fly=!!e.fly,r.x=n.x,r.z=n.z,r.y=e.y||0,r.hp=e.hp*FM(this.time)*(e.elite?1+this.time/120:1),r.maxHp=r.hp,r.speed=e.speed*(1+Math.min(.35,this.time/400)),r.dmg=e.dmg*(1+this.time/200),r.radius=e.radius*ar,r.flash=0,r.slowT=0,r.burnT=0,r.poisonT=0,r.kx=0,r.kz=0,r.bob=this.rng()*wn,r.height=0,r.scale=(e.elite?1.25:.92)+this.rng()*.12,s||this.enemies.push(r),r}spawnBoss(t){var r,a;const e=vu[t],n=mM(t);this.placeCamera();const s=this.offscreenPoint(2.5,3.5);n.scale.setScalar(Zo),n.position.set(s.x,0,s.z),this.scene.add(n),this.boss={boss:!0,kind:t,type:null,group:n,x:s.x,z:s.z,hp:180*e.hpMul*(1+this.time/150),maxHp:0,speed:1.25,dmg:e.dmg,radius:e.radius*Zo,height:e.height*Zo,flash:0,slowT:0,burnT:0,poisonT:0,kx:0,kz:0,alive:!0,dead:!1,cdb:2.2,name:e.name,bob:0},this.boss.maxHp=this.boss.hp,this.onEvent("bossSpawn",{name:e.name}),(a=(r=this.sfx)==null?void 0:r.boss)==null||a.call(r)}updateEnemies(t){const e=this.hero.x,n=this.hero.z,s={};for(const c of this.enemies){if(!c.active)continue;s[c.type]=(s[c.type]||0)+1;const h=e-c.x,f=n-c.z,d=Math.hypot(h,f)||1;let u=c.speed;if(c.slowT>0&&(c.slowT-=t,u*=.5),c.poisonT>0||c.burnT>0){const _=c.burnT>0?"fire":"forest";if(c.poisonT=Math.max(0,c.poisonT-t),c.burnT=Math.max(0,c.burnT-t),c.dotT=(c.dotT||0)+t,c.dotT>.4&&(c.dotT=0,this.hitEnemy(c,this.stats.atk*.16,{element:_}),c.dead))continue}const m=c.radius+Ko;d>m?(c.x+=h/d*u*t,c.z+=f/d*u*t):this.hero.invuln<=0&&this.hp>0&&(this.damageHero(c.dmg),this.pushEnemy(c,e,n,4)),(c.kx||c.kz)&&(c.x+=c.kx*t,c.z+=c.kz*t,c.kx*=.86,c.kz*=.86,Math.abs(c.kx)<.02&&(c.kx=0),Math.abs(c.kz)<.02&&(c.kz=0)),c.bob+=t*(c.fly?9:4),c.height=c.fly?Math.sin(c.bob)*.12:0,c.flash>0&&(c.flash-=t)}const r=new Ee,a={};for(const c of Object.keys(this.enemyMeshes))a[c]=[];for(const c of this.enemies)!c.active||!a[c.type]||a[c.type].push(c);let o=0;const l=this.shadowMesh.instanceMatrix.count;for(const[c,h]of Object.entries(this.enemyMeshes)){const f=a[c].slice(0,Fi[c].cap);h.count=f.length,c==="slime"&&(this.slimeCoreMesh.count=Math.min(f.length,this.slimeCoreMesh.instanceMatrix.count),this.slimeFaceMesh.count=Math.min(f.length,this.slimeFaceMesh.instanceMatrix.count)),f.forEach((d,u)=>{const m=d.bob;let _=1,p=1,g=0,x=0;if(c==="slime"){const w=Math.sin(m*2);_=1+w*.15,p=1-w*.11,g=Math.max(0,w)*.06}else if(c==="bat"){const w=Math.sin(m);x=w*.3,_=1+Math.sin(m*2)*.05,g=w*.05}else if(c==="goblin"){const w=Math.sin(m);_=1+Math.abs(w)*.05,g=Math.abs(w)*.035,x=w*.07}else if(c==="skeleton"){const w=Math.sin(m);_=1+Math.abs(w)*.035,g=Math.abs(w)*.02,x=w*.05}else{const w=Math.sin(m*.5);_=1+w*.03,p=1-w*.02,x=w*.03}const y=d.fly?(.9+Math.sin(m)*.12)*ar:0;r.position.set(d.x,y+g,d.z),r.rotation.set(0,Math.atan2(this.hero.x-d.x,this.hero.z-d.z),x);const M=d.flash>0?1.1:1,A=d.scale*ar;if(r.scale.set(A*M*p,A/M*_,A*M*p),r.updateMatrix(),h.setMatrixAt(u,r.matrix),d.flash>0){const w=Math.min(1,d.flash/.12),v=OM(d.flashEl);h.instanceColor.setXYZ(u,1+(v.r*2.6-1)*w,1+(v.g*2.6-1)*w,1+(v.b*2.6-1)*w)}else{const w=d.elite?1.06:1;h.instanceColor.setXYZ(u,w,w,w)}c==="slime"&&u<this.slimeCoreMesh.count&&(r.position.set(d.x,y+g,d.z),r.rotation.set(0,Math.atan2(this.hero.x-d.x,this.hero.z-d.z),0),r.scale.set(A*.92*p,A*.92*_,A*.92*p),r.updateMatrix(),this.slimeCoreMesh.setMatrixAt(u,r.matrix),this.slimeFaceMesh.setMatrixAt(u,r.matrix)),o<l&&(r.position.set(d.x,.02,d.z),r.rotation.set(-Math.PI/2,0,0),r.scale.setScalar(d.radius*1.55*(d.fly?.65:1)),r.updateMatrix(),this.shadowMesh.setMatrixAt(o,r.matrix),o++)}),h.instanceMatrix.needsUpdate=!0,h.instanceColor&&(h.instanceColor.needsUpdate=!0),c==="slime"&&(this.slimeCoreMesh.count=f.length,this.slimeCoreMesh.instanceMatrix.needsUpdate=!0,this.slimeFaceMesh.count=f.length,this.slimeFaceMesh.instanceMatrix.needsUpdate=!0)}o<l&&(r.position.set(this.hero.x,.02,this.hero.z),r.rotation.set(-Math.PI/2,0,0),r.scale.setScalar(1.1*ys),r.updateMatrix(),this.shadowMesh.setMatrixAt(o,r.matrix),o++),this.boss&&this.boss.alive&&o<l&&(r.position.set(this.boss.x,.025,this.boss.z),r.rotation.set(-Math.PI/2,0,0),r.scale.setScalar(this.boss.radius*2.1),r.updateMatrix(),this.shadowMesh.setMatrixAt(o,r.matrix),o++),this.shadowMesh.count=o,this.shadowMesh.instanceMatrix.needsUpdate=!0}damageHero(t){var n,s;if(this.hero.invuln>0)return;let e=t;if(this.shield>0){const r=Math.min(this.shield,e);this.shield-=r,e-=r,this.burst(this.hero.x,this.hero.z,.8,16765788,6)}e>0&&(this.hp=Math.max(0,this.hp-e)),this.hero.invuln=.75,this.hero.hurtFlash=.4,this.camShake=Math.min(.5,this.camShake+.28),(s=(n=this.sfx)==null?void 0:n.hurt)==null||s.call(n)}updateProjectiles(t){const e=[];for(const a of this.projectiles)if(a.life-=t,!(a.life<=0)){if(a.homing){const o=this.nearestEnemy(a.x,a.z,9);if(o){const l=Math.atan2(o.x-a.x,o.z-a.z),c=Math.hypot(a.vx,a.vz),h=Math.atan2(a.vx,a.vz);let f=l-h;for(;f>Math.PI;)f-=wn;for(;f<-Math.PI;)f+=wn;const d=Sa(f,-a.homing*t,a.homing*t),u=h+d;a.vx=Math.sin(u)*c,a.vz=Math.cos(u)*c}}a.x+=a.vx*t,a.z+=a.vz*t,a.trailT=(a.trailT||0)+t,a.trailT>.03&&(a.trailT=0,this.trail.emit(a.x,a.y,a.z,a.r*3.4,a.color,.2),this.rng()<.35&&this.spark(a.x,a.y,a.z,a.kind,1));for(const o of this.enemies){if(!o.active||a.hits.has(o))continue;const l=(o.radius+a.r)**2;if(xi(a.x,a.z,o.x,o.z)<l){if(a.hits.add(o),this.hitEnemy(o,a.dmg,{crit:a.crit,element:a.kind}),a.burn&&(o.burnT=Math.max(o.burnT,2.2)),a.slow&&(o.slowT=Math.max(o.slowT,1.4)),a.push&&this.pushEnemy(o,a.x,a.z,a.push),a.bounces&&a.bounces>0){const c=this.nearestEnemyExcluding(a.x,a.z,8,a.hits);if(c){const h=Math.atan2(c.x-a.x,c.z-a.z),f=Math.hypot(a.vx,a.vz);a.vx=Math.sin(h)*f,a.vz=Math.cos(h)*f,a.bounces--,a.life=Math.max(a.life,.6),a.hits=new Set(a.hits);continue}}if(a.pierce>0)a.pierce--;else{a.life=0;break}}}a.life<=0||(this.boss&&this.boss.alive&&!a.hits.has(this.boss)&&xi(a.x,a.z,this.boss.x,this.boss.z)<(this.boss.radius+a.r)**2&&(a.hits.add(this.boss),this.hitEnemy(this.boss,a.dmg,{crit:a.crit,element:a.kind}),a.pierce>0?a.pierce--:a.life=0),a.life>0&&e.push(a))}this.projectiles=e;const n=new Ee,s=this.camera.quaternion,r=Math.min(this.projectiles.length,180);this.projMesh.count=r,this.projGlow.count=r;for(let a=0;a<r;a++){const o=this.projectiles[a],l=1+Math.sin(this.time*22+a)*.12,c=Tu(o.color);n.position.set(o.x,o.y,o.z),n.rotation.set(0,Math.atan2(o.vx,o.vz),0),n.scale.set(o.r*.85*l,o.r*.85*l,o.r*2.2*l),n.updateMatrix(),this.projMesh.setMatrixAt(a,n.matrix),this.projMesh.instanceColor.setXYZ(a,.85+c.r*.5,.85+c.g*.5,.85+c.b*.5),n.position.set(o.x,o.y,o.z),n.quaternion.copy(s),n.scale.setScalar(o.r*4.2*l),n.updateMatrix(),this.projGlow.setMatrixAt(a,n.matrix),this.projGlow.instanceColor.setXYZ(a,c.r,c.g,c.b)}this.projMesh.instanceMatrix.needsUpdate=!0,this.projMesh.instanceColor.needsUpdate=!0,this.projGlow.instanceMatrix.needsUpdate=!0,this.projGlow.instanceColor.needsUpdate=!0}nearestEnemyExcluding(t,e,n,s){let r=null,a=n*n;for(const o of this.enemies){if(!o.active||s.has(o))continue;const l=xi(t,e,o.x,o.z);l<a&&(a=l,r=o)}return r}updateBoss(t){var l,c;const e=this.boss;if(!e)return;e.flash=Math.max(0,e.flash-t);const n=this.hero.x-e.x,s=this.hero.z-e.z,r=Math.hypot(n,s)||1,a=e.speed*(e.slowT>0?.5:1);e.slowT>0&&(e.slowT-=t),r>e.radius+Ko?(e.x+=n/r*a*t,e.z+=s/r*a*t):this.hero.invuln<=0&&this.damageHero(e.dmg),e.group.position.set(e.x,Math.sin(this.time*2)*.05,e.z),e.group.rotation.y=Math.atan2(n,s);const o=e.group.userData.parts;if(o&&(o.club&&(o.club.rotation.z=.55+Math.sin(this.time*1.8)*.14),o.headClub&&(o.headClub.position.y=1.78+Math.sin(this.time*1.8)*.05),o.shards&&o.shards.forEach((h,f)=>{h.rotation.y=this.time*.7+f,h.rotation.x=Math.sin(this.time*.9+f)*.4}),o.aura&&(o.aura.rotation.z=this.time*.9,o.aura.scale.setScalar(1+Math.sin(this.time*3)*.06)),o.ring&&(o.ring.rotation.z=this.time*.6),o.heart&&o.heart.scale.setScalar(1+Math.sin(this.time*4)*.08)),e.cdb-=t,e.cdb<=0){e.cdb=3.6;const h=10;for(let f=0;f<h;f++){const d=f/h*wn+this.time;this.bullets.push({x:e.x,z:e.z,vx:Math.sin(d)*5.2,vz:Math.cos(d)*5.2,life:3.2,dmg:e.dmg*.5,r:.28})}this.spawnRing(e.x,e.z,16738876,.4,2.6,.6),(c=(l=this.sfx)==null?void 0:l.boss)==null||c.call(l)}(e.burnT>0||e.poisonT>0)&&(e.burnT=Math.max(0,e.burnT-t),e.poisonT=Math.max(0,e.poisonT-t),e.dotT=(e.dotT||0)+t,e.dotT>.4&&(e.dotT=0,this.hitEnemy(e,this.stats.atk*.16,{element:"fire"})))}updateBullets(t){const e=[];for(const r of this.bullets)r.life-=t,r.x+=r.vx*t,r.z+=r.vz*t,r.t=(r.t||0)+t,r.t>.05&&(r.t=0,this.trail.emit(r.x,.9*ar+.1,r.z,.7,16731501,.22)),xi(r.x,r.z,this.hero.x,this.hero.z)<(r.r+Ko)**2&&(this.damageHero(r.dmg),this.flare.emit(r.x,.6,r.z,.7,16734842,.24,1),r.life=0),r.life>0&&e.push(r);this.bullets=e;const n=new Ee,s=Math.min(this.bullets.length,80);this.bulletMesh.count=s;for(let r=0;r<s;r++){const a=this.bullets[r];n.position.set(a.x,.9*ar,a.z);const o=1+Math.sin(this.time*18+r)*.14;n.scale.setScalar(a.r*1.6*o),n.rotation.set(0,this.time*8+r,0),n.updateMatrix(),this.bulletMesh.setMatrixAt(r,n.matrix)}this.bulletMesh.instanceMatrix.needsUpdate=!0}updateGems(t){var a,o;const e=this.stats.magnet,n=[],s=new Ee;let r=0;for(const l of this.gems){l.t+=t;const c=this.hero.x-l.x,h=this.hero.z-l.z,f=Math.hypot(c,h)||1;if(f<e){const d=6+(1-f/e)*26;l.x+=c/f*d*t,l.z+=h/f*d*t}if(f<.45){this.addXp(l.value),this.spark(l.x,.8,l.z,this.stats.element,2),(o=(a=this.sfx)==null?void 0:a.pickup)==null||o.call(a);continue}if(r<320){s.position.set(l.x,.34+Math.sin(l.t*4+l.x)*.06,l.z),s.rotation.set(0,l.t*2.4,0),s.scale.setScalar(l.value>=5?.17:l.value>=2?.13:.1),s.updateMatrix(),this.gemMesh.setMatrixAt(r,s.matrix);const d=l.value>=5?16765788:l.value>=2?9430783:10483164,u=Tu(d);this.gemMesh.instanceColor.setXYZ(r,u.r,u.g,u.b),s.position.set(l.x,.18,l.z),s.quaternion.copy(this.camera.quaternion),s.scale.setScalar(l.value>=5?1:.7),s.updateMatrix(),this.gemGlow.setMatrixAt(r,s.matrix),this.gemGlow.instanceColor.setXYZ(r,u.r,u.g,u.b),r++}l.t<90&&n.push(l)}this.gems=n,this.gemMesh.count=r,this.gemGlow.count=r,this.gemMesh.instanceMatrix.needsUpdate=!0,this.gemGlow.instanceMatrix.needsUpdate=!0,this.gemGlow.instanceColor.needsUpdate=!0,this.gemMesh.instanceColor&&(this.gemMesh.instanceColor.needsUpdate=!0)}addXp(t){for(this.xp+=t*this.stats.xpMul;this.xp>=this.xpNeed;)this.xp-=this.xpNeed,this.level++,this.xpNeed=bu(this.level),this.pendingLevels++;this.pendingLevels>0&&!this.levelupOpen&&this.openLevelUp()}openLevelUp(){var e,n;this.levelupOpen=!0,this.paused=!0,(n=(e=this.sfx)==null?void 0:e.levelup)==null||n.call(e);const t=RM(this.levels,this.level,this.rng,3);this.onLevelUp(t,this.level)}takeUpgrade(t){if(ef[t]){if(this.levels[t]=(this.levels[t]||0)+1,t==="maxhp"){const n=this.maxHp;this.stats=As(this.dragon,{perms:this.perms,run:{levels:this.levels}}),this.maxHp=this.stats.maxHp,this.hp=Math.min(this.maxHp,this.hp+(this.maxHp-n)+this.maxHp*.1)}else this.stats=As(this.dragon,{perms:this.perms,run:{levels:this.levels}}),this.maxHp=this.stats.maxHp;this.pendingLevels=Math.max(0,this.pendingLevels-1),this.levelupOpen=!1,this.pendingLevels>0?setTimeout(()=>{!this.levelupOpen&&!this.ended&&this.openLevelUp()},260):(this.paused=!1,this.last=performance.now())}}spark(t,e,n,s,r=1){var l;const a=typeof s=="string"&&((l=Cn[s])==null?void 0:l.color)||"#ffffff",o=new Bt(a);for(let c=0;c<r;c++){const h=this.particles[this.particleCursor];this.particleCursor=(this.particleCursor+1)%this.particles.length,h.x=t+(this.rng()-.5)*.3,h.y=e+(this.rng()-.5)*.3,h.z=n+(this.rng()-.5)*.3,h.vx=(this.rng()-.5)*3.2,h.vy=this.rng()*2.4+.4,h.vz=(this.rng()-.5)*3.2,h.life=.35+this.rng()*.3,h.max=h.life,h.r=o.r,h.g=o.g,h.b=o.b,h.grav=-5}}burst(t,e,n,s,r=10){const a=new Bt(s);for(let o=0;o<r;o++){const l=this.particles[this.particleCursor];this.particleCursor=(this.particleCursor+1)%this.particles.length;const c=this.rng()*wn,h=(1.5+this.rng()*5)*n;l.x=t,l.y=.5+this.rng()*.7,l.z=e,l.vx=Math.cos(c)*h,l.vy=1+this.rng()*3.5*n,l.vz=Math.sin(c)*h,l.life=.3+this.rng()*.45,l.max=l.life,l.r=a.r,l.g=a.g,l.b=a.b,l.grav=-7}}updateParticles(t){const e=this.particleGeo.attributes.position.array,n=this.particleGeo.attributes.color.array;for(let s=0;s<this.particles.length;s++){const r=this.particles[s];if(r.life>0){r.life-=t,r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t,r.vy+=r.grav*t;const a=Math.max(0,r.life/r.max);e[s*3]=r.x,e[s*3+1]=r.y,e[s*3+2]=r.z,n[s*3]=r.r*a,n[s*3+1]=r.g*a,n[s*3+2]=r.b*a,r.life<=0&&(e[s*3+1]=-999,n[s*3]=n[s*3+1]=n[s*3+2]=0)}}this.particleGeo.attributes.position.needsUpdate=!0,this.particleGeo.attributes.color.needsUpdate=!0}spawnRing(t,e,n,s,r,a=.4){this.rings.spawn(t,e,n,s,r,a)}updateRings(t){this.rings.update(t),this.boltLife>0&&(this.boltLife-=t,this.bolts.material.opacity=Math.max(0,this.boltLife/.28)*.9,this.boltLife<=0&&(this.bolts.visible=!1));for(const e of this.beams.children){if(!e.visible)continue;e.userData.life-=t;const n=Math.max(0,e.userData.life/e.userData.max);e.material.opacity=n*.9,e.scale.z=e.userData.len*(1-n*.3),e.userData.life<=0&&(e.visible=!1)}}drawBolts(t,e){let n=0;for(let s=0;s<t.length;s+=2){const r=t[s],a=t[s+1],o=4;let l=r[0],c=r[1],h=r[2];for(let f=1;f<=o;f++){const d=f/o,u=f===o?0:.35,m=Jo(r[0],a[0],d)+(this.rng()-.5)*u,_=Jo(r[1],a[1],d)+(this.rng()-.5)*u,p=Jo(r[2],a[2],d)+(this.rng()-.5)*u;n+5<this.boltPos.length&&(this.boltPos[n++]=l,this.boltPos[n++]=c,this.boltPos[n++]=h,this.boltPos[n++]=m,this.boltPos[n++]=_,this.boltPos[n++]=p),l=m,c=_,h=p}}for(;n<this.boltPos.length;n++)this.boltPos[n]=0;this.boltGeo.attributes.position.needsUpdate=!0,this.bolts.visible=!0,this.bolts.material.opacity=.9,this.boltLife=e}spawnBeam(t,e,n,s,r){const a=this.beams.children.find(o=>!o.visible)||this.beams.children[0];a.visible=!0,a.position.set(t+Math.sin(n)*s*.5,1,e+Math.cos(n)*s*.5),a.rotation.set(0,n,0),a.scale.set(1,1,s),a.userData={life:r,max:r,len:s},a.material.color.setHex(parseInt(this.stats.elementMeta.color.slice(1),16)),a.material.opacity=.9}addDamageNumber(t,e,n,s,r,a){this.damageNumbers.length>40&&this.damageNumbers.shift(),this.damageNumbers.push({x:t+(this.rng()-.5)*.55,z:n+(this.rng()-.5)*.42,y:e,value:s,crit:r,el:a||this.stats.element,t:0,life:r?.95:.78,vx:(this.rng()-.5)*.7,vz:(this.rng()-.5)*.3})}revive(t=3){var e,n,s;if(!this.ok)return!1;this.ended=!1,this.paused=!1,this.levelupOpen=!1,this.gameOverReason=null,this.hp=this.maxHp,this.shield=0,this.hero.invuln=Math.max(this.hero.invuln||0,t),this.hero.hurtFlash=0,this.camShake=0,this.hasteT=Math.max(this.hasteT||0,1.2);for(const r of this.enemies)r.active&&this.pushEnemy(r,this.hero.x,this.hero.z,7);for(const r of this.bullets)r.life=0;return this.burst(this.hero.x,this.hero.z,2.4,16765788,22),this.burst(this.hero.x,this.hero.z,1.2,10286847,14),this.last=performance.now(),(n=(e=this.sfx)==null?void 0:e.levelup)==null||n.call(e),(s=this.onHud)==null||s.call(this,this.hudState()),!0}finish(t,e){var s,r,a,o;if(this.ended)return;this.ended=!0,this.paused=!0,this.gameOverReason=e;const n={win:t,time:this.time,wave:this.wave,kills:this.kills,level:this.level,gold:this.goldEarned,gems:this.gemsEarned,dragon:this.dragon,element:this.stats.element,reason:e};t?(r=(s=this.sfx)==null?void 0:s.victory)==null||r.call(s):(o=(a=this.sfx)==null?void 0:a.defeat)==null||o.call(a),this.onEnd(n)}hudState(){const t=this.boss;return{hp:this.hp,maxHp:this.maxHp,shield:this.shield,xp:this.xp,xpNeed:this.xpNeed,level:this.level,time:this.time,wave:this.wave,kills:this.kills,gold:this.goldEarned,gems:this.gemsEarned,enemies:this.enemies.filter(e=>e.active).length,projectiles:this.projectiles.length,gemsOnGround:this.gems.length,bossName:t?t.name:null,bossHpPct:t?t.hp/t.maxHp:0,haste:this.hasteT>0?this.hasteT:0,paused:this.paused}}render(t=.016){if(!this.ok)return;const e=this.camShake;if(e>0&&(this.camShake=Math.max(0,e-t*1.6)),this.placeCamera(),e>0){const n=(this.rng()-.5)*e*1,s=(this.rng()-.5)*e*1;this.camera.position.x+=n,this.camera.position.z+=s}this.trail.update(Math.min(t,.05),this.camera),this.flare.update(Math.min(t,.05),this.camera),this.terrain.update(Math.min(t,.05),this.camera),this.renderer.render(this.scene,this.camera),this.renderOverlay(t)}renderOverlay(t){const e=this.octx;if(!e)return;const n=this.odpr||1;e.setTransform(n,0,0,n,0,0),e.clearRect(0,0,this.vw,this.vh);const s=this.camera,r=new N;if(e.textAlign="center",e.textBaseline="middle",e.lineJoin="round",this._vignette&&(e.fillStyle=this._vignette,e.fillRect(0,0,this.vw,this.vh)),this.hero&&this.hero.hurtFlash>0){const a=Math.min(1,this.hero.hurtFlash/.4);e.fillStyle=`rgba(255,40,70,${.2*a})`,e.fillRect(0,0,this.vw,this.vh)}for(const a of this.damageNumbers){a.t+=t;const o=a.t/a.life;if(o>=1)continue;const l=Math.pow(o,.62)*1.35;if(r.set(a.x+a.vx*o,a.y+l,a.z).project(s),r.z>1)continue;const c=(r.x*.5+.5)*this.vw,h=(-r.y*.5+.5)*this.vh;if(!Number.isFinite(c)||!Number.isFinite(h))continue;const f=o<.62?1:1-(o-.62)/.38,d=a.crit?1+.9*Math.exp(-a.t*18):1+.45*Math.exp(-a.t*22),u=(a.crit?26:17)*d*(1-o*.2),m=Number.isFinite(u)&&u>4?u:16,_=Cn[a.el]||Cn.white,p=a.crit?"#ffd35c":(_==null?void 0:_.color)||"#ffffff",g=`${a.value}`;e.globalAlpha=f,e.font=`900 ${m.toFixed(1)}px 'Pretendard', system-ui, sans-serif`,e.lineWidth=Math.max(2.2,m*.18),e.strokeStyle="rgba(8,4,18,0.95)",e.strokeText(g,c,h),a.crit&&(e.lineWidth=Math.max(1.5,m*.11),e.strokeStyle="rgba(255,190,80,0.55)",e.strokeText(g,c,h));const x=e.createLinearGradient(c,h-m*.7,c,h+m*.45);if(x.addColorStop(0,"#ffffff"),x.addColorStop(.45,a.crit?"#ffeaa6":BM(p,.6)),x.addColorStop(1,p),e.fillStyle=x,e.fillText(g,c,h),a.crit&&o<.42){const y=.85*(1-o/.42),M=m*.72*d;e.strokeStyle=`rgba(255,214,92,${y})`,e.lineWidth=2.2;for(let A=0;A<4;A++){const w=A*Math.PI/2+a.t*3.2;e.beginPath(),e.moveTo(c+Math.cos(w)*M*.55,h+Math.sin(w)*M*.45),e.lineTo(c+Math.cos(w)*M,h+Math.sin(w)*M*.85),e.stroke()}}}if(e.globalAlpha=1,this.damageNumbers=this.damageNumbers.filter(a=>a.t<a.life),this.pointer&&this.pointer.active&&!this.ended){const{ox:a,oy:o,x:l,y:c}=this.pointer,h=l-a,f=c-o,d=Math.hypot(h,f),u=62,m=Math.min(1,d/u),_=u-34,p=d?a+h/d*_*m:a,g=d?o+f/d*_*m:o,x=this.stats.elementMeta.color;if(e.beginPath(),e.arc(a,o,u+6,0,wn),e.fillStyle="rgba(10,5,22,0.42)",e.fill(),e.beginPath(),e.arc(a,o,u,0,wn),e.strokeStyle="rgba(190,170,255,0.55)",e.lineWidth=2.5,e.stroke(),e.beginPath(),e.arc(a,o,u-10,0,wn),e.strokeStyle="rgba(150,120,255,0.16)",e.lineWidth=1.5,e.stroke(),m>.05){const M=Math.atan2(g-o,p-a);e.beginPath(),e.moveTo(a,o),e.arc(a,o,u-4,M-.28,M+.28),e.closePath(),e.fillStyle="rgba(190,160,255,0.16)",e.fill()}e.beginPath(),e.arc(p,g,27,0,wn);const y=e.createRadialGradient(p-6,g-8,2,p,g,27);y.addColorStop(0,"rgba(255,255,255,0.98)"),y.addColorStop(.45,"rgba(215,195,255,0.9)"),y.addColorStop(1,x),e.fillStyle=y,e.shadowColor=x,e.shadowBlur=18,e.fill(),e.shadowBlur=0,e.strokeStyle="rgba(255,255,255,0.75)",e.lineWidth=2,e.stroke()}}}function FM(i){return 1+i/55}const Wa=new Map;function Tu(i){let t=Wa.get(i);return t||(t=new Bt(i),Wa.set(i,t)),t}function OM(i){var n;const t=((n=Cn[i])==null?void 0:n.color)||"#ffffff";let e=Wa.get(t);return e||(e=new Bt(t),Wa.set(t,e)),e}const Cu=new Map;function BM(i,t){const e=`${i}|${t}`;let n=Cu.get(e);return n||(n=`#${new Bt(i).lerp(new Bt(16777215),t).getHexString()}`,Cu.set(e,n),n)}function zM(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const kM="modulepreload",GM=function(i,t){return new URL(i,t).href},Ru={},nf=function(t,e,n){let s=Promise.resolve();if(e&&e.length>0){let c=function(h){return Promise.all(h.map(f=>Promise.resolve(f).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));s=c(e.map(h=>{if(h=GM(h,n),h in Ru)return;Ru[h]=!0;const f=h.endsWith(".css"),d=f?'[rel="stylesheet"]':"";if(n)for(let m=a.length-1;m>=0;m--){const _=a[m];if(_.href===h&&(!f||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${d}`))return;const u=document.createElement("link");if(u.rel=f?"stylesheet":kM,f||(u.as="script"),u.crossOrigin="",u.href=h,l&&u.setAttribute("nonce",l),document.head.appendChild(u),f)return new Promise((m,_)=>{u.addEventListener("load",m),u.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return t().catch(r)})},HM={VITE_AIT_REWARDED_AD_ID:"ait.v2.live.9690959050234026"},VM="ait-ad-test-rewarded-id",WM=4e3,XM=3e4,$M=import.meta&&HM||{},qM=String($M.VITE_AIT_REWARDED_AD_ID||"").trim()||VM;function Pu(i){try{return!!(i&&typeof i.isSupported=="function"&&i.isSupported()===!0)}catch{return!1}}function YM(){try{return typeof window!="undefined"&&window.ReactNativeWebView!=null}catch{return!1}}class ZM{constructor(t=qM){this.adGroupId=t,this.sdk=null,this.loadFn=null,this.showFn=null,this.supported=!1,this.loaded=!1,this.loading=!1,this.showing=!1,this.lastError=null,this.hooks={onStart:null,onEnd:null},this._inAd=!1,this._initPromise=null,this._cleanupLoad=null,this._loadWaiters=[]}init(t={}){return this.hooks={onStart:t.onStart||null,onEnd:t.onEnd||null},this._initPromise?this._initPromise:(this._initPromise=(async()=>{var e,n;if(!YM())return this.supported=!1,!1;try{this.sdk=await nf(()=>import("./dist-CXbuxBcb.js"),[],import.meta.url)}catch{this.sdk=null}return this.loadFn=((e=this.sdk)==null?void 0:e.loadFullScreenAd)||null,this.showFn=((n=this.sdk)==null?void 0:n.showFullScreenAd)||null,this.supported=Pu(this.loadFn)&&Pu(this.showFn),this.supported&&this.preload(),this.supported})(),this._initPromise)}ready(){return this._initPromise||this.init()}preload(){if(!(!this.supported||this.loading||this.loaded)){this.loading=!0;try{this._dropLoadListener(),this._cleanupLoad=this.loadFn({options:{adGroupId:this.adGroupId},onEvent:t=>{(t==null?void 0:t.type)==="loaded"&&(this.loaded=!0,this.loading=!1,this._flushLoadWaiters(!0))},onError:t=>{this.lastError=t,this.loading=!1,this.loaded=!1,this._flushLoadWaiters(!1)}})||null}catch(t){this.lastError=t,this.loading=!1,this.loaded=!1,this._flushLoadWaiters(!1)}}}async showRewarded(){return!this.supported&&(this._initPromise||await this.init(),!this.supported)?{status:"unsupported"}:this.showing?{status:"failed",reason:"busy"}:(this.loaded||(this.preload(),await this._waitForLoad(WM)),this.loaded?(this.showing=!0,new Promise(t=>{let e=!1,n=!1,s=null,r=0;const a=(o,l)=>{if(!e){e=!0,clearTimeout(r),this.showing=!1,this.loaded=!1;try{s==null||s()}catch{}this._notifyEnd(),this.preload(),t(l?{status:o,reason:l}:{status:o})}};this._notifyStart();try{s=this.showFn({options:{adGroupId:this.adGroupId},onEvent:o=>{switch(o==null?void 0:o.type){case"show":this._notifyStart();break;case"userEarnedReward":n=!0,clearTimeout(r),r=setTimeout(()=>a("rewarded","reward_timeout"),XM);break;case"dismissed":a(n?"rewarded":"dismissed");break;case"failedToShow":a("failed","failed_to_show");break;default:break}},onError:o=>{this.lastError=o,a("failed","error")}})||null}catch(o){this.lastError=o,a("failed","error")}})):{status:"failed",reason:"not_loaded"})}_notifyStart(){var t,e;if(!this._inAd){this._inAd=!0;try{(e=(t=this.hooks).onStart)==null||e.call(t)}catch{}}}_notifyEnd(){var t,e;if(this._inAd){this._inAd=!1;try{(e=(t=this.hooks).onEnd)==null||e.call(t)}catch{}}}_dropLoadListener(){var t;try{(t=this._cleanupLoad)==null||t.call(this)}catch{}this._cleanupLoad=null}_waitForLoad(t){return this.loaded?Promise.resolve(!0):new Promise(e=>{const n=r=>{clearTimeout(s),this._loadWaiters=this._loadWaiters.filter(a=>a!==n),e(r)},s=setTimeout(()=>n(!1),t);this._loadWaiters.push(n)})}_flushLoadWaiters(t){const e=this._loadWaiters;this._loadWaiters=[];for(const n of e)n(t)}}const Nn=new ZM,KM=52;function JM(){try{return typeof window!="undefined"&&window.ReactNativeWebView!=null}catch{return!1}}function Lu(i){if(!i)return;const t=document.documentElement,e=Number(i.top)||0,n=Number(i.bottom)||0,s=Number(i.left)||0,r=Number(i.right)||0;t.style.setProperty("--safe-t",`${e}px`),t.style.setProperty("--safe-b",`${n}px`),t.style.setProperty("--safe-l",`${s}px`),t.style.setProperty("--safe-r",`${r}px`)}async function QM(){var t,e;const i=document.documentElement;if(!JM())return i.style.setProperty("--capsule-top","0px"),!1;i.classList.add("in-toss"),i.style.setProperty("--capsule-top",`${KM}px`);try{const n=await nf(()=>import("./dist-CXbuxBcb.js"),[],import.meta.url),s=n.SafeArea||n.SafeAreaInsets;Lu((t=s==null?void 0:s.get)==null?void 0:t.call(s)),(e=s==null?void 0:s.subscribe)==null||e.call(s,{onEvent:Lu})}catch{}return!0}const Xs="./",lt=i=>document.querySelector(i),ja=i=>String(i).padStart(3,"0"),Es=i=>new Promise(t=>setTimeout(t,i)),Dn=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),to=i=>{const t=Math.max(0,Math.floor(i));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},ks=i=>{const t=Math.round(i);return t>=1e6?`${(t/1e6).toFixed(1)}M`:t>=1e4?`${Math.round(t/1e3)}K`:String(t)},Pt=new Gf,xe=new Rf,D={app:lt("#app"),screens:lt("#screens"),tabbar:lt("#tabbar"),goldNum:lt("#goldNum"),gemNum:lt("#gemNum"),soundBtn:lt("#soundBtn"),heroCard:lt("#heroCard"),heroName:lt("#heroName"),heroSub:lt("#heroSub"),heroStats:lt("#heroStats"),skillName:lt("#skillName"),skillTag:lt("#skillTag"),skillDesc:lt("#skillDesc"),partBonus:lt("#partBonus"),bestTime:lt("#bestTime"),bestWave:lt("#bestWave"),bestKills:lt("#bestKills"),battleBtn:lt("#battleBtn"),ctaSub:lt("#ctaSub"),upList:lt("#upList"),upNote:lt("#upNote"),roulette:lt("#roulette"),track:lt("#track"),centerFrame:lt("#centerFrame"),hatchCue:lt("#hatchCue"),oddsLine:lt("#oddsLine"),pull1:lt("#pull1"),pull5:lt("#pull5"),adPull1:lt("#adPull1"),gachaHint:lt("#gachaHint"),recentStrip:lt("#recentStrip"),recentCount:lt("#recentCount"),dragonGrid:lt("#dragonGrid"),dragonEmpty:lt("#dragonEmpty"),dexSummary:lt("#dexSummary"),battle:lt("#battle"),arena:lt("#arena"),overlay:lt("#arena2d"),hpFill:lt("#hpFill"),hpText:lt("#hpText"),xpFill:lt("#xpFill"),lvNum:lt("#lvNum"),timer:lt("#timer"),waveChip:lt("#waveChip"),killChip:lt("#killChip"),runGold:lt("#runGold"),pauseBtn:lt("#pauseBtn"),bossBar:lt("#bossBar"),bossName:lt("#bossName"),bossFill:lt("#bossFill"),joyHint:lt("#joyHint"),levelup:lt("#levelup"),luCards:lt("#luCards"),pauseMenu:lt("#pauseMenu"),pauseStats:lt("#pauseStats"),resumeBtn:lt("#resumeBtn"),quitBtn:lt("#quitBtn"),result:lt("#result"),resEyebrow:lt("#resEyebrow"),resTitle:lt("#resTitle"),resSub:lt("#resSub"),resTime:lt("#resTime"),resWave:lt("#resWave"),resKills:lt("#resKills"),resLevel:lt("#resLevel"),resGold:lt("#resGold"),resGem:lt("#resGem"),resNote:lt("#resNote"),againBtn:lt("#againBtn"),homeBtn:lt("#homeBtn"),reviveAdBtn:lt("#reviveAdBtn"),hatch:lt("#hatch"),hatchStage:lt("#hatchStage"),hatchStep:lt("#hatchStep"),hatchTitle:lt("#hatchTitle"),hatchSub:lt("#hatchSub"),hatchBtn:lt("#hatchBtn"),eggWrap:lt("#eggWrap"),hatchEggImg:lt("#hatchEggImg"),hatchClose:lt("#hatchClose"),revealWrap:lt("#revealWrap"),revealCard:lt("#revealCard"),nextHatch:lt("#nextHatch"),nextHatchSub:lt("#nextHatchSub"),equipNew:lt("#equipNew"),revealClose:lt("#revealClose"),detail:lt("#detail"),detailBox:lt("#detailBox"),toast:lt("#toast")};let Xa="home",vr=!1,jl=[],jo=!1,Mt=null,Ur=!1,eo=!1,ri=null,Rs=!1;const Ps=new Lf({el:D.roulette,track:D.track,frame:D.centerFrame,onTick:i=>xe.tick(i)});function On(i,t=1800){D.toast.textContent=i,D.toast.classList.add("show"),clearTimeout(On._t),On._t=setTimeout(()=>D.toast.classList.remove("show"),t)}function Tn(){D.goldNum.textContent=ks(Pt.gold),D.gemNum.textContent=ks(Pt.gems)}function no(i){Xa=i;for(const t of D.screens.querySelectorAll(".screen")){const e=t.dataset.screen===i;t.classList.toggle("is-on",e),t.hidden=!e,e&&(t.scrollTop=0)}for(const t of D.tabbar.querySelectorAll(".tab"))t.classList.toggle("is-on",t.dataset.tab===i);i==="home"&&ai(),i==="upgrade"&&Lr(),i==="dex"&&$i(),i==="gacha"&&(Nn.preload(),ay(),requestAnimationFrame(()=>{Ps._measure(),Ps.render(Ps.p)}),D.gachaHint.textContent=Pt.pending.length>0?`부화 대기 중인 알 ${Pt.pending.length}개 — [알 깨기]를 눌러 주세요!`:"전투에서 젬을 모아 전설의 드래곤을 노려보세요."),io()}function Ec(i){return Cn[oi(i)]||Cn.white}async function jM(i,t){if(!i||!i.getContext)return;const e=oi(t);let n=null;try{n=await rp(t,Xs)}catch{n=null}i.isConnected&&Yf(i,{element:e,profile:n,seed:sc(`${t.id}:${e}`)})}function Ac(i){for(const t of i.querySelectorAll("img.dc-canvas[data-dragon]")){const e=Pt.findDragon(t.dataset.dragon);if(!e)continue;const n=t.parentElement?t.parentElement.clientWidth:320,s=t.parentElement?t.parentElement.querySelector("canvas.dc-aura"):null;jM(s,e);const r=Math.round(Math.min(560,Math.max(300,n*Math.min(2,window.devicePixelRatio||1))));sp(e,Xs,r).then(a=>{!a||!t.isConnected||(t.onload=()=>t.classList.add("ready"),t.src=a,t.complete&&t.naturalWidth&&t.classList.add("ready"))}).catch(()=>{})}}function ty(i){return`<img class="dc-canvas" data-dragon="${i.id}" alt="" draggable="false" decoding="async" />
    <canvas class="dc-aura" data-aura="${oi(i)}" aria-hidden="true"></canvas>`}function ey(i,t=["wings","body","eyes","horns","acc","bg"]){return t.map(e=>{const n=ec(i,Xs).find(r=>r.layer===e);if(!n)return"";const s=bi[n.rarity].color;return`<li class="dc-trait" title="${Dn(n.layerKo)} · ${Dn(n.part.name)} (${bi[n.rarity].label})">
        <span class="k">${Dn(n.layerKo)}</span>
        <span class="v">${Dn(n.part.name)}</span>
        <span class="dot" style="--c:${s}"></span>
      </li>`}).join("")}function Tc(i,{isNew:t=!1,showTraits:e=!0}={}){const n=nc(i),s=Ec(i),r=Hi[i.egg];return`<article class="dc" data-rarity="${i.rarity}" style="--rar:${n.color}">
    <div class="dc-art">
      ${ty(i)}
      ${t?'<span class="dc-ribbon">NEW</span>':""}
      <div class="dc-badges">
        <span class="dc-badge">${n.label}</span>
        <span class="dc-badge ghost">${s.icon} ${s.ko}</span>
      </div>
      <div class="dc-shine"></div>
    </div>
    <div class="dc-meta">
      <div>
        <h3 class="dc-name">${Dn(Is(i))}</h3>
        <p class="dc-origin">🥚 ${Dn(r.name)} · 친화 ${Math.round((i.affinity||1)*100)}%</p>
      </div>
      <span class="dc-serial">#${ja(i.serial)}</span>
    </div>
    ${e?`<ul class="dc-traits">${ey(i)}</ul>`:""}
  </article>`}const ny=[["atk","ATK","공격력"],["spd","SPD","공격속도"],["hp","HP","체력"],["crit","CRIT","치명타"],["mov","MOV","이동"],["mag","MAG","자석"]];function sf(i){const t=[Math.round(i.atk),`${i.aspd.toFixed(2)}/s`,ks(i.maxHp),`${Math.round(i.crit*100)}%`,i.speed.toFixed(1),`${i.magnet.toFixed(1)}m`];return ny.map(([e,n,s],r)=>`<li class="${r<4?"big":"small"}"><i class="sic sic-${e}">${n}</i><span>${s}</span><b>${t[r]}</b></li>`).join("")}function ai(){const i=Pt.activeDragon();if(!i)return;const t=As(i,{perms:Pt.perms}),e=nc(i),n=Ec(i);Gs(D.heroCard),D.heroCard.innerHTML=Tc(i,{showTraits:!1}),Ac(D.heroCard),D.heroName.textContent=Is(i),D.heroSub.innerHTML=`<span class="pill" style="--c:${e.color}">${e.label}</span>
    <span class="pill ghost">${n.icon} ${n.ko}</span>
    <span class="serial">#${ja(i.serial)}</span>`,D.heroStats.innerHTML=sf(t),D.skillName.textContent=n.skillName,D.skillTag.textContent=`${n.ko} 속성`,D.skillDesc.textContent=n.skillDesc,D.partBonus.innerHTML=$u(i).map(s=>`<li><span class="bk">${Dn(s.slotKo)}</span>
        <span class="bv">${Dn(s.name)}</span>
        <span class="bp">+${s.pct}% ${s.label}</span></li>`).join(""),D.bestTime.textContent=to(Pt.best.time),D.bestWave.textContent=String(Pt.best.wave),D.bestKills.textContent=ks(Pt.best.kills),D.ctaSub.textContent=`기본 공격 ${n.basicName} · 3분 생존`}function Lr(){D.upList.innerHTML=ic.map(i=>{const t=Pt.permLevel(i.id),e=t>=i.max,n=Pt.permNextCost(i.id),s=!e&&Pt.gold>=n;return`<li class="up${e?" maxed":""}" data-id="${i.id}">
      <span class="up-icon">${i.icon}</span>
      <div class="up-body">
        <div class="up-head">
          <b>${i.name}</b>
          <span class="up-lv">Lv.${t}<i>/${i.max}</i></span>
        </div>
        <p class="up-desc">${i.desc(t)}${t<i.max?` <em>→ ${i.desc(t+1)}</em>`:""}</p>
        <div class="up-dots">${Array.from({length:i.max}).map((r,a)=>`<i class="${a<t?"on":""}"></i>`).join("")}</div>
      </div>
      <button class="up-buy ${s?"":"off"}" type="button" ${e?"disabled":""} data-buy="${i.id}">
        ${e?"MAX":`💰 ${ks(n)}`}
      </button>
    </li>`}).join(""),D.upNote.textContent=`보유 골드 💰 ${ks(Pt.gold)} · 골드는 전투에서 획득합니다.`}function io(){const i=Pt.pending.length;D.hatchCue.hidden=i===0,i>0&&(D.hatchCue.querySelector(".hc-text").textContent=i>1?`${i}개 부화`:"알 깨기!")}function iy(){if(jl.length){const i=jl.shift();if(Hi[i])return Hi[i]}return Nu()}function sy(i){const t=i===1?100:450,e=i===1?900:4e3;return Pt.gems>=t?(Pt.spend(0,t),!0):Pt.gold>=e?(Pt.spend(e,0),!0):(On(`젬이 부족해요 · 💎 ${t} 또는 💰 ${e.toLocaleString()} 필요`),!1)}async function so(i=1,{free:t=!1}={}){if(vr||!t&&!sy(i))return null;vr=!0,Tn(),xe.unlock(),D.pull1.disabled=!0,D.pull5.disabled=!0,D.adPull1&&(D.adPull1.disabled=!0),D.gachaHint.textContent=t?"무료 알이 굴러가는 중…":"알이 굴러가는 중…";const e=[];for(let s=0;s<i;s++)e.push(iy());const n=[];for(let s=0;s<i;s++){const r=i===1?3600:s===0?2200:760,a=i===1?tl(30,34):s===0?tl(22,25):tl(5,7);await Ps.spinTo(e[s].id,{duration:r,distance:a});const o=bi[e[s].rarity];Ps.setFrameColor(o.color,o.glow),xe.reveal(o.rank),Pt.pulls++,Pt.addPending(e[s].id),n.push(e[s].id),s<i-1&&await Es(280)}return Pt.save(),vr=!1,D.pull1.disabled=!1,D.pull5.disabled=!1,D.adPull1&&(D.adPull1.disabled=!1),io(),D.gachaHint.textContent=Pt.pending.length>0?`알 ${Pt.pending.length}개가 부화를 기다려요 — [알 깨기]를 눌러 주세요!`:"한 번 더 돌려볼까요?",Pt.pending.length&&Cc(),n}function tl(i,t){return i+Math.random()*(t-i)}function Iu(){const i=!!Nn.supported;D.app.classList.toggle("has-ads",i),D.adPull1&&(D.adPull1.hidden=!i,D.adPull1.disabled=!1)}function rf(i,t){return i.status==="unsupported"?"지금은 광고를 볼 수 없어요":i.status==="failed"?"광고를 불러오지 못했어요 · 잠시 후 다시 시도해 주세요":`광고를 끝까지 봐야 ${t} 받을 수 있어요`}async function af(){if(vr||Rs)return;Rs=!0,D.adPull1&&(D.adPull1.disabled=!0);const i=await Nn.showRewarded();if(D.adPull1&&(D.adPull1.disabled=!1),Rs=!1,i.status!=="rewarded"){On(rf(i,"무료 뽑기를"),2200);return}await so(1,{free:!0})}function Cc(){if(!Pt.pending.length)return;const i=Pt.pending[0],t=Hi[i.egg];D.hatchEggImg.src=t.img,D.hatchEggImg.alt=t.name,D.hatch.classList.add("open"),D.hatch.setAttribute("aria-hidden","false"),Rc(),Pc(),xe.click()}function ro(){Gs(D.revealCard),Vu(6),D.hatch.classList.remove("open"),D.hatch.setAttribute("aria-hidden","true"),Rc(),io(),Xa==="home"&&ai(),Xa==="dex"&&$i()}function Rc(){Gs(D.revealCard),D.hatchStage.hidden=!1,D.revealWrap.hidden=!0,D.revealCard.innerHTML="",D.eggWrap.classList.remove("shake","cracking","bursting"),D.eggWrap.style.opacity="",D.hatchBtn.hidden=!1,D.hatchBtn.disabled=!1,D.hatchTitle.textContent="알이 흔들리고 있어요…",D.hatchSub.textContent="톡톡 두드리면 곧 부화해요"}function Pc(){const i=Pt.pending.length;D.hatchStep.textContent=i?`부화 대기 ${i}개`:"";const t=i>0&&!D.revealWrap.hidden;D.nextHatch.hidden=!t,t&&(D.nextHatchSub.textContent=`${i}개 남음`)}async function Fr(){if(jo)return null;const i=Pt.pending[0];if(!i)return null;const t=Hi[i.egg];if(jo=!0,D.hatchBtn.disabled=!0,D.hatchTitle.textContent="흔들… 흔들…",D.hatchSub.textContent="금이 가고 있어요!",D.eggWrap.classList.remove("cracking","bursting"),D.eggWrap.classList.add("shake"),xe.crack(.35),await Es(180),xe.crack(.55),await Es(190),D.eggWrap.classList.remove("shake"),D.eggWrap.classList.add("cracking"),xe.crack(1),navigator.vibrate)try{navigator.vibrate([10,30,14])}catch{}await Es(420),D.eggWrap.classList.add("bursting"),D.hatchTitle.textContent="쩍—!";const e=tc(t.id),n=Pt.addDragon(e);return Pt.takePending(0),Pt.save(),Tn(),await Jf(n,Xs).catch(()=>{}),xe.burst(il(n.rarity)),await Es(200),ry(n),jo=!1,D.hatchBtn.disabled=!1,n}function ry(i){const t=nc(i);Gs(D.revealCard),D.hatchStage.hidden=!0,D.revealWrap.hidden=!1,D.revealCard.innerHTML=Tc(i,{isNew:!0}),Ac(D.revealCard);const e=D.revealCard.querySelector(".dc");requestAnimationFrame(()=>e&&e.classList.add("pop")),xe.reveal(Math.max(1,t.rank)),D.equipNew.dataset.id=i.id,D.equipNew.classList.toggle("is-equipped",Pt.activeId===i.id),Pc()}function Lc(i){const t=Pt.setActive(i);return t?(Tn(),xe.click(),t):null}function ay(){const i=Pt.dragons.slice(0,4);if(D.recentCount.textContent=`${Pt.dragons.length}마리`,!i.length){D.recentStrip.innerHTML='<p class="recent-empty">아직 부화한 드래곤이 없어요</p>';return}D.recentStrip.innerHTML=i.map(n=>`<button class="recent-item" type="button" data-id="${n.id}" style="--rar:${bi[n.rarity].color}" aria-label="${Dn(Is(n))} 상세">
        <img alt="" data-thumb="${n.id}" src="${Wu}" />
        <span>#${ja(n.serial)}</span>
      </button>`).join(""),D.recentStrip.querySelectorAll(".recent-item").forEach(n=>{const s=n.dataset.id;n.addEventListener("click",()=>Ic(s))});const t=new Map(i.map(n=>[n.id,n]));let e=Promise.resolve();for(const n of D.recentStrip.querySelectorAll("img[data-thumb]")){const s=t.get(n.dataset.thumb);s&&(e=e.then(()=>Xu(s,Xs,200)).then(r=>{r&&n.isConnected&&(n.src=r)}).catch(()=>{}))}}function $i(){const i=Pt.dragons;D.dragonEmpty.hidden=i.length>0,D.dexSummary.textContent=`부화 ${i.length}마리 · 6파츠 조합 · 80% 속성 친화`,D.dragonGrid.innerHTML=i.slice(0,48).map(s=>{const r=bi[s.rarity],a=s.id===Pt.activeId;return`<button class="dg${a?" is-active":""}" type="button" data-id="${s.id}" data-rarity="${s.rarity}" style="--rar:${r.color}"
        aria-label="${Dn(Is(s))} #${s.serial} 상세 보기">
        <span class="dg-art"><img alt="" draggable="false" data-thumb="${s.id}" src="${Wu}" /></span>
        <span class="dg-name">${Dn(Is(s))}</span>
        <span class="dg-sub"><i>#${ja(s.serial)}</i><span>${r.label}</span></span>
        ${a?'<span class="dg-active">출격 중</span>':""}
      </button>`}).join("");const t=new Map(i.map(s=>[s.id,s])),e=[...D.dragonGrid.querySelectorAll("img[data-thumb]")];let n=Promise.resolve();for(const s of e){const r=t.get(s.dataset.thumb);r&&(n=n.then(()=>Xu(r,Xs,220)).then(a=>{a&&s.isConnected&&(s.src=a)}).catch(()=>{}))}}function Ic(i){const t=Pt.findDragon(i);if(!t)return;const e=As(t,{perms:Pt.perms}),n=Ec(t),s=Pt.activeId===t.id;Gs(D.detailBox),D.detailBox.innerHTML=`
    ${Tc(t)}
    <div class="detail-stats">
      ${sf(e)}
    </div>
    <div class="panel detail-skill">
      <div class="panel-head"><h3>⚡ ${n.skillName}</h3><span class="panel-tag">${n.ko}</span></div>
      <p class="skill-desc">${n.basicDesc} ${n.skillDesc}</p>
    </div>
    <button class="btn btn-primary" type="button" id="detailEquip" ${s?"disabled":""}>
      <span class="btn-label">${s?"출격 중인 드래곤":"출격 드래곤으로 설정"}</span>
    </button>
    <button class="btn btn-ghost wide" type="button" id="detailClose"><span class="btn-label">닫기</span></button>`,Ac(D.detailBox),D.detail.classList.add("open"),D.detail.setAttribute("aria-hidden","false"),D.detailBox.querySelector("#detailClose").addEventListener("click",Ir);const r=D.detailBox.querySelector("#detailEquip");r&&!s&&r.addEventListener("click",()=>{Lc(t.id),Ir(),$i(),ai(),On(`${Is(t)} 출격 준비 완료!`)})}function Ir(){Gs(D.detailBox),D.detail.classList.remove("open"),D.detail.setAttribute("aria-hidden","true")}function oy(){const i=Pt.activeDragon();if(!i)return null;if(Mt&&Mt.dragon&&Mt.dragon.id===i.id)return Mt;if(Mt){Mt.dispose(),Mt=null;const t=D.arena,e=document.createElement("canvas");e.id="arena",e.className="arena-canvas",t.replaceWith(e),D.arena=e}return Mt=new UM(D.arena,D.overlay,{dragon:i,meta:Pt,sfx:xe,perms:Pt.perms,onHud:Nc,onLevelUp:ly,onEnd:hy,onEvent:cy}),Mt.ok?Mt:(On("이 브라우저에서 3D를 시작할 수 없어요 (WebGL 필요)"),null)}function Dc(){var t;Nn.preload(),eo=!1;const i=oy();i&&(no("home"),D.battle.hidden=!1,D.battle.setAttribute("aria-hidden","false"),document.body.classList.add("in-battle"),D.joyHint.classList.add("show"),setTimeout(()=>D.joyHint.classList.remove("show"),2600),D.bossBar.hidden=!0,Nc(i.hudState()),i.start(),Ur=!0,D.luCards.innerHTML="",D.levelup.classList.remove("open"),D.pauseMenu.classList.remove("open"),D.result.classList.remove("open"),requestAnimationFrame(()=>i.resize()),xe.unlock(),(t=xe.battleStart)==null||t.call(xe))}function of(){Ur=!1,D.battle.hidden=!0,D.battle.setAttribute("aria-hidden","true"),document.body.classList.remove("in-battle"),D.levelup.classList.remove("open"),D.pauseMenu.classList.remove("open"),D.result.classList.remove("open"),Mt&&(Mt.paused=!0,Mt.stop())}function Nc(i){if(!i)return;const t=Math.max(0,Math.min(1,i.hp/Math.max(1,i.maxHp)));D.hpFill.style.width=`${t*100}%`,D.hpFill.classList.toggle("low",t<.3);const e=Math.ceil(Math.min(i.hp,i.maxHp));D.hpText.textContent=i.shield>0?`${e} / ${i.maxHp}  +${Math.ceil(i.shield)}`:`${e} / ${i.maxHp}`,D.xpFill.style.width=`${Math.min(100,i.xp/Math.max(1,i.xpNeed)*100)}%`,D.lvNum.textContent=String(i.level),D.timer.textContent=to(i.time),D.waveChip.textContent=`웨이브 ${i.wave}`,D.killChip.textContent=`☠ ${i.kills}`,D.runGold.textContent=`💰 ${i.gold}  💎 ${i.gems}`;const n=!!i.bossName;D.bossBar.hidden=!n,n&&(D.bossName.textContent=i.bossName,D.bossFill.style.width=`${Math.max(0,i.bossHpPct*100)}%`)}function ly(i,t){D.levelup.classList.add("open"),D.levelup.setAttribute("aria-hidden","false"),D.luCards.innerHTML=i.map((n,s)=>`<button class="lucard tier-${n.tier}" type="button" data-id="${n.id}" style="--i:${s}">
        <span class="lu-icon">${n.icon}</span>
        <span class="lu-card-title">${n.title}</span>
        <span class="lu-card-desc">${n.desc}</span>
        <span class="lu-lv">${n.id==="evolve"?"각성":`Lv ${((Mt==null?void 0:Mt.levels[n.id])||0)+1}/${n.max}`}</span>
      </button>`).join("");const e=D.levelup.querySelector(".lu-sub");e&&(e.textContent=`일시정지 · Lv.${t} · 3장 중 1장을 고르세요`)}function lf(i){Mt&&(D.levelup.classList.remove("open"),D.levelup.setAttribute("aria-hidden","true"),Mt.takeUpgrade(i),xe.click(),Mt.pendingLevels>0)}function cy(i,t){i==="bossSpawn"&&(t&&t.name&&(D.bossName.textContent=t.name,D.bossBar.hidden=!1,D.bossFill.style.width="100%"),On(`⚠️ ${(t==null?void 0:t.name)||"보스"} 등장!`,2200))}function hy(i){Nn.preload();const t=!i.win&&i.reason==="hp"&&!eo&&!!Nn.supported;D.levelup.classList.remove("open"),D.pauseMenu.classList.remove("open"),t?ri=i:(ri=null,cf(i)),D.reviveAdBtn&&(D.reviveAdBtn.hidden=!t),uy(i),D.result.classList.add("open"),D.result.setAttribute("aria-hidden","false")}function cf(i){!i||i.claimed||(i.claimed=!0,i.goldReward=Math.round(i.gold+i.time*2),i.gemReward=Math.round(i.gems+8+i.kills/25+(i.win?45:0)+(i.wave-1)*2),Pt.addGold(i.goldReward),Pt.addGems(i.gemReward),Pt.recordRun({time:i.time,wave:i.wave,kills:i.kills,level:i.level,win:i.win}),Pt.save(),Tn())}function hf(){ri&&(cf(ri),ri=null)}function uy(i){D.resEyebrow.textContent=i.win?"VICTORY":"GAME OVER",D.resEyebrow.className=`res-eyebrow ${i.win?"win":""}`,D.resTitle.textContent=i.win?"전장을 정리했습니다!":"쓰러졌습니다",D.resSub.textContent=i.win?"용암 골렘을 쓰러뜨리고 3분의 전장을 지켜냈어요.":i.reason==="quit"?"전장에서 후퇴했습니다.":"더 강해져서 다시 도전해 보세요.",D.resTime.textContent=to(i.time),D.resWave.textContent=String(i.wave),D.resKills.textContent=String(i.kills),D.resLevel.textContent=String(i.level),D.resGold.textContent=i.claimed?`+${i.goldReward}`:"—",D.resGem.textContent=i.claimed?`+${i.gemReward}`:"—",D.resNote.textContent=i.claimed?`전투 골드 ${i.gold} + 생존 보너스 · 다음 판 영구 강화에 쓰세요`:"광고를 끝까지 보면 그 자리에서 부활해 이번 판을 이어갈 수 있어요"}async function dy(){if(!ri||Rs)return;Rs=!0,D.reviveAdBtn&&(D.reviveAdBtn.disabled=!0);const i=await Nn.showRewarded();if(D.reviveAdBtn&&(D.reviveAdBtn.disabled=!1),Rs=!1,i.status!=="rewarded"){On(rf(i,"부활을"),2200);return}uf()}function uf(){var i;return!ri||(ri=null,eo=!0,D.reviveAdBtn&&(D.reviveAdBtn.hidden=!0),D.result.classList.remove("open"),D.result.setAttribute("aria-hidden","true"),!Mt||!Mt.revive())?!1:(Ur=!0,Nc(Mt.hudState()),On("부활했습니다! 잠시 무적이에요",2400),(i=xe.levelup)==null||i.call(xe),!0)}D.tabbar.addEventListener("click",i=>{const t=i.target.closest(".tab");t&&no(t.dataset.tab)});D.soundBtn.addEventListener("click",()=>{xe.unlock();const i=xe.toggle();D.soundBtn.setAttribute("aria-pressed",String(i)),D.soundBtn.setAttribute("aria-label",i?"소리 끄기":"소리 켜기"),D.app.classList.toggle("muted",!i),i&&xe.click()});D.battleBtn.addEventListener("click",Dc);D.upList.addEventListener("click",i=>{var s;const t=i.target.closest("[data-buy]");if(!t)return;const e=t.dataset.buy,n=Pt.permNextCost(e);if(Number.isFinite(n)){if(Pt.gold<n){On("골드가 부족해요 · 전투에서 골드를 모아보세요");return}Pt.buyPerm(e)&&((s=xe.upgrade)==null||s.call(xe),Tn(),Lr(),ai())}});D.pull1.addEventListener("click",()=>so(1));D.pull5.addEventListener("click",()=>so(5));D.adPull1&&D.adPull1.addEventListener("click",af);D.reviveAdBtn&&D.reviveAdBtn.addEventListener("click",dy);D.hatchCue.addEventListener("click",Cc);D.dragonGrid.addEventListener("click",i=>{const t=i.target.closest(".dg");t&&Ic(t.dataset.id)});D.detail.addEventListener("click",i=>{i.target===D.detail&&Ir()});D.hatchClose.addEventListener("click",ro);D.hatchBtn.addEventListener("click",Fr);D.eggWrap.addEventListener("click",Fr);D.eggWrap.addEventListener("keydown",i=>{(i.key==="Enter"||i.key===" ")&&(i.preventDefault(),Fr())});D.nextHatch.addEventListener("click",async()=>{Rc(),Pc(),await Es(60),Fr()});D.equipNew.addEventListener("click",()=>{const i=D.equipNew.dataset.id;i&&(Lc(i),On("출격 드래곤을 교체했어요!"),D.equipNew.classList.add("is-equipped"),D.equipNew.querySelector(".btn-label").textContent="출격 중",ai(),$i())});D.revealClose.addEventListener("click",ro);D.pauseBtn.addEventListener("click",()=>{if(!Mt||!Ur||Mt.ended)return;Mt.paused=!0;const i=Mt.hudState();D.pauseStats.innerHTML=`<span>⏱ ${to(i.time)}</span><span>🌊 웨이브 ${i.wave}</span><span>☠ ${i.kills}</span><span>Lv.${i.level}</span>`,D.pauseMenu.classList.add("open")});D.resumeBtn.addEventListener("click",()=>{D.pauseMenu.classList.remove("open"),Mt&&(Mt.paused=!1,Mt.last=performance.now())});D.quitBtn.addEventListener("click",()=>{D.pauseMenu.classList.remove("open"),Mt&&!Mt.ended&&Mt.finish(!1,"quit")});D.againBtn.addEventListener("click",()=>{hf(),D.result.classList.remove("open"),Dc()});D.homeBtn.addEventListener("click",()=>{hf(),D.result.classList.remove("open"),of(),no("home"),ai()});D.luCards.addEventListener("click",i=>{const t=i.target.closest(".lucard");t&&lf(t.dataset.id)});document.addEventListener("keydown",i=>{if(i.key==="Escape"){if(D.detail.classList.contains("open"))return Ir();if(D.hatch.classList.contains("open"))return ro();if(D.pauseMenu.classList.contains("open")&&Mt&&!Mt.ended){D.pauseMenu.classList.remove("open"),Mt.paused=!1;return}Ur&&Mt&&!Mt.ended&&(Mt.paused=!0,D.pauseMenu.classList.add("open"))}});const df=()=>{try{xe.unlock()}catch{}window.removeEventListener("pointerdown",df)};window.addEventListener("pointerdown",df,{once:!0});D.oddsLine.textContent=`8종의 알 · ${Cf()}`;D.soundBtn.setAttribute("aria-pressed",String(xe.enabled));D.app.classList.toggle("muted",!xe.enabled);Ps.setFrameColor("#ff4dd2","rgba(255,77,210,.7)");ai();Lr();$i();Tn();io();QM();Nn.init({onStart:()=>xe.pauseForAd(),onEnd:()=>xe.resumeFromAd()}).then(()=>Iu()).catch(()=>Iu());const fy=Promise.all(Gi.map(i=>new Promise(t=>{const e=new Image;e.onload=t,e.onerror=t,e.src=i.img})));function py(){if(!Mt)return null;const i=Mt.hudState();return{...i,enemyCount:i.enemies,projectileCount:i.projectiles,gemCount:i.gemsOnGround,levelupOpen:Mt.levelupOpen,pendingLevels:Mt.pendingLevels,ended:Mt.ended,paused:Mt.paused,levels:{...Mt.levels},stats:{atk:Mt.stats.atk,aspd:Mt.stats.aspd,maxHp:Mt.stats.maxHp,crit:Mt.stats.crit,element:Mt.stats.element},ok:Mt.ok}}window.__dragonSurvivor={ready:!1,meta:Pt,ads:Nn,get arena(){return Mt},state:()=>({tab:Xa,gold:Pt.gold,gems:Pt.gems,busy:vr,activeId:Pt.activeId,dragons:Pt.dragons.length,pending:Pt.pending.length,hatchOpen:D.hatch.classList.contains("open"),detailOpen:D.detail.classList.contains("open"),battleOpen:!D.battle.hidden,battle:py(),perms:{...Pt.perms},best:{...Pt.best},levels:Mt?{...Mt.levels}:{},elapsed:Mt?Mt.time:0,ads:{supported:!!Nn.supported,groupId:Nn.adGroupId,reviveOffered:!!ri,reviveUsed:eo,reviveVisible:!!(D.reviveAdBtn&&!D.reviveAdBtn.hidden),freePullVisible:!!(D.adPull1&&!D.adPull1.hidden)}}),startBattle:Dc,leaveBattle:of,setTab:no,pull:so,queue:i=>{jl=[...i]},openHatch:Cc,hatchCurrent:Fr,closeHatch:ro,equipDragon:Lc,openDetail:Ic,closeDetail:Ir,buyUpgrade:i=>{const t=Pt.buyPerm(i);return t&&(Tn(),Lr(),ai()),t},pickLevelUp:lf,dev:{setTossFrame:i=>{const t=document.documentElement;return t.classList.toggle("in-toss",!!i),t.style.setProperty("--capsule-top",i?"52px":"0px"),!0},setTimeScale:i=>{Mt&&(Mt.timeScale=i)},setTime:i=>{Mt&&(Mt.time=i)},spawnEnemyAt:(i,t,e)=>{if(!Mt)return null;const n=Mt.spawnEnemy(i);return n&&(n.x=Mt.hero.x+(t||2),n.z=Mt.hero.z+(e||0)),!!n},hatch:i=>{const t=Pt.addDragon(tc(i||"white"));return Tn(),$i(),t.id},spawnBoss:i=>(Mt&&Mt.spawnBoss(i||"goblin-king"),!!Mt),damageHero:i=>{Mt&&Mt.damageHero(i)},setHp:i=>{Mt&&(Mt.hp=i)},grantXp:i=>{Mt&&Mt.addXp(i)},killBoss:()=>(Mt&&Mt.boss&&Mt.hitEnemy(Mt.boss,1e9,{}),!0),finish:i=>{Mt&&Mt.finish(!!i,"dev")},reviveNow:()=>uf(),adPull:()=>af(),addGold:i=>{Pt.addGold(i),Tn()},addGems:i=>{Pt.addGems(i),Tn()},resetSave:()=>{Pt.reset(),Tn(),ai(),$i(),Lr()},auraStats:Zf,statsApi:{computeStats:As},partCount:Ls.reduce((i,t)=>i+t.parts.length,0),elements:Object.keys(Cn),elementMeta:i=>Cn[i],signatureTrait:Bf,dragonElement:i=>{const t=Pt.findDragon(i||Pt.activeId);return t?oi(t):null}}};fy.then(()=>{window.__dragonSurvivor.ready=!0,D.app.classList.add("ready")});
