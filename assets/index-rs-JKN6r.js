var $f=Object.defineProperty;var qf=(i,t,e)=>t in i?$f(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var mh=(i,t,e)=>qf(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Yf=""+new URL("white-egg-BYvHLeYs.webp",import.meta.url).href,Zf=""+new URL("spotted-egg-DFDnlvji.webp",import.meta.url).href,Kf=""+new URL("forest-egg-Dw_IZfLQ.webp",import.meta.url).href,Jf=""+new URL("fire-egg-ChZnWZ4f.webp",import.meta.url).href,Qf=""+new URL("ice-egg-BEFVn_Qz.webp",import.meta.url).href,jf=""+new URL("thunder-egg-CMRwvceS.webp",import.meta.url).href,t0=""+new URL("golden-egg-xaoK80yb.webp",import.meta.url).href,e0=""+new URL("diamond-egg-QIeFIyTJ.webp",import.meta.url).href,Fi={common:{key:"common",label:"일반",color:"#a9b8cf",glow:"rgba(170,186,210,0.55)",rank:0},rare:{key:"rare",label:"희귀",color:"#3fc8ff",glow:"rgba(63,200,255,0.65)",rank:1},epic:{key:"epic",label:"영웅",color:"#b673ff",glow:"rgba(182,115,255,0.7)",rank:2},legendary:{key:"legendary",label:"전설",color:"#ffd24d",glow:"rgba(255,210,77,0.75)",rank:3,rainbow:!0}},es=[{id:"white",name:"하얀 알",rarity:"common",weight:30,img:Yf,banner:"🥚 하얀 알 획득!",desc:"어디서나 만날 수 있는 평범한 알. 그래도 첫 알은 언제나 두근거린다."},{id:"spotted",name:"점박이 알",rarity:"common",weight:26,img:Zf,banner:"🔵 점박이 알 획득!",desc:"민트빛 껍질에 동그란 점이 옹기종기. 톡톡 두드리면 웃음이 난다."},{id:"forest",name:"숲의 알",rarity:"common",weight:20,img:Kf,banner:"🌿 숲의 알 획득!",desc:"이끼와 작은 잎사귀가 감싼 알. 귀를 대면 숲의 숨소리가 들린다."},{id:"fire",name:"불꽃 알",rarity:"rare",weight:11,img:Jf,banner:"🔥 불꽃 알 획득!",desc:"흑요석 껍질 사이로 마그마가 흐른다. 만지면 따끈따끈."},{id:"ice",name:"얼음 알",rarity:"rare",weight:8,img:Qf,banner:"❄️ 얼음 알 획득!",desc:"사파이어빛 얼음 결정으로 빚은 알. 주위에 서리가 내린다."},{id:"thunder",name:"번개 알",rarity:"epic",weight:3.2,img:jf,banner:"⚡ 번개 알 강림!!",desc:"보랏빛 플라스마가 감돈다. 손끝이 찌릿, 하늘이 노려보는 기분."},{id:"golden",name:"황금알",rarity:"epic",weight:1.4,img:t0,banner:"⚡ 황금 번개!!",desc:"24K 순금에 용의 비늘이 새겨진 알. 만지는 순간 부자가 된 기분."},{id:"diamond",name:"다이아몬드알",rarity:"legendary",weight:.4,img:e0,banner:"🌈 무지개 번개!!!",desc:"무지개 빛을 갈라 품은 전설의 알. 세상에 단 하나뿐인 빛."}],ns=Object.fromEntries(es.map(i=>[i.id,i])),nu=es.reduce((i,t)=>i+t.weight,0);function iu(i=Math.random){let t=i()*nu;for(const e of es)if(t-=e.weight,t<0)return e;return es[es.length-1]}function gh(i=Math.random){return iu(i).id}function n0(){const i={};for(const e of es)i[e.rarity]=(i[e.rarity]||0)+e.weight;const t=e=>{const n=Math.round(e/nu*1e3)/10;return Number.isInteger(n)?`${n}%`:`${n.toFixed(1)}%`};return["common","rare","epic","legendary"].filter(e=>i[e]).map(e=>`${Fi[e].label} ${t(i[e])}`).join(" · ")}const xh="dragon-survivor.sound";class i0{constructor(){this.enabled=!0,this.ctx=null,this.master=null,this.noiseBuf=null,this.lastTick=0,this.adPaused=!1;try{localStorage.getItem(xh)==="off"&&(this.enabled=!1)}catch{}}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return!1;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.enabled?.9:0,this.master.connect(this.ctx.destination),this.noiseBuf=this._noiseBuffer()}return this.ctx.state==="suspended"&&this.ctx.resume(),!0}setEnabled(t){this.enabled=!!t,this.master&&(this.master.gain.cancelScheduledValues(this.ctx.currentTime),this.master.gain.setTargetAtTime(this.enabled?.9:0,this.ctx.currentTime,.02));try{localStorage.setItem(xh,this.enabled?"on":"off")}catch{}}toggle(){return this.setEnabled(!this.enabled),this.enabled}get ready(){return!!this.ctx&&this.ctx.state==="running"&&this.enabled}pauseForAd(){if(this.adPaused=!0,this.ctx&&this.ctx.state==="running")try{this.ctx.suspend()}catch{}}resumeFromAd(){if(this.adPaused=!1,this.ctx&&this.ctx.state==="suspended")try{this.ctx.resume()}catch{}}_noiseBuffer(){const t=Math.floor(this.ctx.sampleRate*1.2),e=this.ctx.createBuffer(1,t,this.ctx.sampleRate),n=e.getChannelData(0);for(let s=0;s<t;s++)n[s]=Math.random()*2-1;return e}_tone({freq:t,to:e,dur:n=.18,type:s="sine",vol:r=.18,at:a=0,attack:o=.006}){if(!this.ready)return;const l=this.ctx.currentTime+a,c=this.ctx.createOscillator(),h=this.ctx.createGain();c.type=s,c.frequency.setValueAtTime(t,l),e&&c.frequency.exponentialRampToValueAtTime(Math.max(20,e),l+n),h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(r,l+o),h.gain.exponentialRampToValueAtTime(1e-4,l+n),c.connect(h).connect(this.master),c.start(l),c.stop(l+n+.02)}_noise({dur:t=.5,vol:e=.25,at:n=0,from:s=6e3,to:r=200,type:a="lowpass",q:o=1}){if(!this.ready||!this.noiseBuf)return;const l=this.ctx.currentTime+n,c=this.ctx.createBufferSource();c.buffer=this.noiseBuf;const h=this.ctx.createBiquadFilter();h.type=a,h.Q.value=o,h.frequency.setValueAtTime(s,l),h.frequency.exponentialRampToValueAtTime(Math.max(60,r),l+t);const d=this.ctx.createGain();d.gain.setValueAtTime(1e-4,l),d.gain.exponentialRampToValueAtTime(e,l+.01),d.gain.exponentialRampToValueAtTime(1e-4,l+t),c.connect(h).connect(d).connect(this.master),c.start(l),c.stop(l+t+.02)}tick(t=1){if(!this.ready)return;const e=this.ctx.currentTime;if(e-this.lastTick<.022)return;this.lastTick=e;const n=Math.max(0,Math.min(1,t));this._tone({freq:620+520*n,to:430+260*n,dur:.055,type:"triangle",vol:.055}),this._tone({freq:1800+900*n,dur:.02,type:"square",vol:.012})}click(){this.ready&&this._tone({freq:660,to:990,dur:.07,type:"triangle",vol:.06})}crack(t=1){if(!this.ready)return;const e=Math.max(.1,Math.min(1,t));this._noise({dur:.07+.1*e,vol:.05+.16*e,from:9e3,to:1800,type:"highpass",q:2}),this._tone({freq:150-30*e,to:55,dur:.1+.06*e,type:"square",vol:.04+.05*e})}burst(t=1){if(!this.ready)return;this._noise({dur:.5,vol:.24,from:7e3,to:250,type:"lowpass",q:.8}),this._tone({freq:180,to:46,dur:.4,type:"sine",vol:.3}),this._tone({freq:90,to:40,dur:.55,type:"triangle",vol:.18,at:.02}),[523.25,659.25,783.99,1046.5,1318.5,1567.98].slice(0,3+t).forEach((n,s)=>this._tone({freq:n,dur:.34,type:"triangle",vol:.1,at:.1+s*.07})),this._noise({dur:.9,vol:.07,at:.2,from:12e3,to:5e3,type:"highpass"})}reveal(t=0){if(!this.ready)return;if(t<=0){this._tone({freq:523.25,dur:.22,type:"sine",vol:.16}),this._tone({freq:783.99,dur:.34,type:"sine",vol:.13,at:.09});return}if(t===1){[523.25,659.25,783.99,1046.5].forEach((n,s)=>this._tone({freq:n,dur:.26,type:"triangle",vol:.14,at:s*.065})),this._noise({dur:.3,vol:.05,at:.05,from:9e3,to:3e3,type:"highpass"});return}if(t===2){this._noise({dur:.55,vol:.2,at:0,from:7e3,to:300}),this._tone({freq:90,to:42,dur:.5,type:"sine",vol:.3}),[659.25,830.61,987.77,1318.5].forEach((n,s)=>this._tone({freq:n,dur:.3,type:"sawtooth",vol:.075,at:.05+s*.07})),this._tone({freq:1567.98,dur:.6,type:"sine",vol:.1,at:.36});return}this._noise({dur:.9,vol:.28,at:0,from:9e3,to:200}),this._tone({freq:70,to:30,dur:.9,type:"sine",vol:.4});const e=[523.25,659.25,783.99,1046.5,1318.5,1567.98,2093];e.forEach((n,s)=>this._tone({freq:n,dur:.42,type:"triangle",vol:.12,at:.06+s*.062})),e.forEach((n,s)=>this._tone({freq:n*2,dur:.5,type:"sine",vol:.05,at:.2+s*.062})),this._tone({freq:2093,dur:1.1,type:"sine",vol:.1,at:.55}),this._tone({freq:2637,dur:1.1,type:"sine",vol:.07,at:.66}),this._noise({dur:1.2,vol:.07,at:.5,from:12e3,to:6e3,type:"highpass"})}shoot(t="white"){if(!this.ready)return;const e=this.ctx.currentTime;if(this._lastShot&&e-this._lastShot<.045)return;this._lastShot=e;const n={fire:[420,180,"sawtooth",.05],ice:[880,1320,"triangle",.045],thunder:[1200,2400,"square",.03],forest:[520,760,"sine",.045],gold:[220,110,"sawtooth",.05],diamond:[1600,2600,"triangle",.035],white:[760,1180,"sine",.04],spotted:[640,980,"triangle",.04]},[s,r,a,o]=n[t]||n.white;this._tone({freq:s,to:r,dur:.09,type:a,vol:o})}skill(t="white"){if(!this.ready)return;const e={fire:180,ice:720,thunder:900,forest:420,gold:140,diamond:1400,white:620,spotted:520}[t]||460;this._noise({dur:.36,vol:.07,from:5e3,to:900,type:"lowpass",q:.9}),this._tone({freq:e,to:e*2.2,dur:.3,type:"triangle",vol:.1}),this._tone({freq:e*.5,to:e,dur:.35,type:"sine",vol:.08,at:.02})}zap(){this.ready&&(this._noise({dur:.18,vol:.1,from:11e3,to:3e3,type:"highpass",q:3}),this._tone({freq:2200,to:600,dur:.16,type:"sawtooth",vol:.05}))}kill(){if(!this.ready)return;const t=this.ctx.currentTime;this._lastKill&&t-this._lastKill<.06||(this._lastKill=t,this._tone({freq:240,to:90,dur:.08,type:"square",vol:.03}))}hurt(){this.ready&&(this._noise({dur:.24,vol:.13,from:1800,to:200,type:"lowpass",q:1.2}),this._tone({freq:140,to:60,dur:.26,type:"sawtooth",vol:.12}))}pickup(){if(!this.ready)return;const t=this.ctx.currentTime;this._lastPick&&t-this._lastPick<.07||(this._lastPick=t,this._tone({freq:1180,to:1720,dur:.06,type:"sine",vol:.03}))}levelup(){this.ready&&([523.25,659.25,783.99,1046.5,1318.5].forEach((t,e)=>this._tone({freq:t,dur:.3,type:"triangle",vol:.11,at:e*.06})),this._noise({dur:.5,vol:.05,from:9e3,to:4e3,type:"highpass"}))}upgrade(){this.ready&&[680,880,1180].forEach((t,e)=>this._tone({freq:t,dur:.16,type:"triangle",vol:.08,at:e*.05}))}boss(){this.ready&&(this._tone({freq:70,to:42,dur:1.1,type:"sawtooth",vol:.18}),this._tone({freq:105,to:62,dur:1,type:"square",vol:.07,at:.05}),this._noise({dur:1.2,vol:.06,from:900,to:120,type:"lowpass",q:1}))}battleStart(){this.ready&&[392,523.25,659.25].forEach((t,e)=>this._tone({freq:t,dur:.32,type:"triangle",vol:.09,at:e*.07}))}victory(){if(!this.ready)return;[523.25,659.25,783.99,1046.5,1318.5,1567.98,2093].forEach((e,n)=>this._tone({freq:e,dur:.4,type:"triangle",vol:.12,at:n*.09})),this._noise({dur:1.1,vol:.06,at:.2,from:12e3,to:6e3,type:"highpass"})}defeat(){this.ready&&([392,349.23,293.66,220].forEach((t,e)=>this._tone({freq:t,dur:.42,type:"triangle",vol:.1,at:e*.13})),this._tone({freq:110,to:55,dur:.9,type:"sine",vol:.12,at:.3}))}}const us=(i,t,e)=>i<t?t:i>e?e:i,s0=i=>1-Math.pow(1-i,3.2);class r0{constructor({el:t,track:e,frame:n,onTick:s}){for(this.el=t,this.track=e,this.frame=n,this.onTick=s||(()=>{}),this.items=[],this.cards=new Map,this.p=0,this.cardW=220,this.cardH=272,this.pitch=202,this.spinning=!1,this.winIndex=-1;this.items.length<60;)this.items.push(gh());this.render(this.p),this._measure(),this.render(this.p),window.addEventListener("resize",()=>{this._measure(),this.render(this.p)})}_measure(){const t=this.cards.get(Math.round(this.p))||this.cards.values().next().value;if(!t)return;const e=t.offsetWidth,n=t.offsetHeight;e>0&&(this.cardW=e,this.cardH=n,this.pitch=e*.8)}_fill(t){for(;this.items.length<=t;)this.items.push(gh())}_makeCard(t){const e=document.createElement("div");return e.className="card",e.dataset.index=String(t),e.innerHTML='<div class="card-art"><img alt="" draggable="false" decoding="async" /></div><div class="card-veil"></div><div class="card-name"></div>',this.track.appendChild(e),this._paintCard(e,this.items[t]),e}_paintCard(t,e){var r;const n=ns[e]||ns.white;t.dataset.egg=e,t.dataset.rarity=n.rarity,t.dataset.rank=String((r={common:0,rare:1,epic:2,legendary:3}[n.rarity])!=null?r:0);const s=t.querySelector("img");s.getAttribute("src")!==n.img&&(s.src=n.img,s.alt=n.name),t.querySelector(".card-name").textContent=n.name}render(t){const e=Math.floor(t)-5,n=Math.ceil(t)+5;for(const[s,r]of this.cards)(s<e-1||s>n+1)&&(r.remove(),this.cards.delete(s));for(let s=e;s<=n;s++){let r=this.cards.get(s);r?r.dataset.egg!==this.items[s]&&this._paintCard(r,this.items[s]):(r=this._makeCard(s),this.cards.set(s,r));const a=s-t,o=us(a,-5,5),l=us(-o*30,-66,66),c=a*this.pitch,h=-Math.abs(o)*this.cardW*.72,d=1/(1+Math.abs(o)*.05),f=us(1-Math.abs(o)*.24,.05,1);r.style.transform=`translate3d(${c.toFixed(1)}px, 0, ${h.toFixed(1)}px) rotateY(${l.toFixed(1)}deg) scale(${d.toFixed(3)})`,r.style.opacity=f.toFixed(3),r.style.zIndex=String(400-Math.round(Math.abs(o)*10)),r.classList.toggle("is-center",Math.abs(a)<.5),r.classList.toggle("is-win",s===this.winIndex&&Math.abs(a)<.5),r.querySelector(".card-veil").style.opacity=us(Math.abs(o)*.38,0,.86).toFixed(3)}}spinTo(t,{duration:e=4200,distance:n=38}={}){if(this.spinning)return Promise.resolve(null);this.spinning=!0,this.el.classList.add("spinning");const s=this.p,r=Math.round(s+n);return this._fill(r+12),this.items[r]=t,this.winIndex=-1,new Promise(a=>{const o=performance.now();let l=Math.round(s);const c=h=>{const d=us((h-o)/e,0,1);let f=s+(r-s)*s0(d);if(d>.8){const p=(d-.8)/.2;f+=Math.sin(p*Math.PI*2.6)*(1-p)*(1-p)*.45}this.p=f,this.render(f);const u=Math.round(f);if(u!==l){l=u;const p=us((r-f)/10,0,1);this.onTick(p,Math.max(0,r-f))}d<1?requestAnimationFrame(c):(this.p=r,this.winIndex=r,this.render(r),this.spinning=!1,this.el.classList.remove("spinning"),a(this.items[r]))};requestAnimationFrame(c)})}setFrameColor(t,e){this.el.style.setProperty("--rar",t),this.el.style.setProperty("--rar-glow",e||t)}centerRect(){return this.frame.getBoundingClientRect()}}const Ws=[{id:"bg",ko:"배경",parts:[{id:"ivory",name:"상아빛 배경",element:"white",rarity:"common",img:"parts/bg/ivory.webp",thumb:"parts/thumb/bg/ivory.webp"},{id:"spotted",name:"점박이 배경",element:"spotted",rarity:"common",img:"parts/bg/spotted.webp",thumb:"parts/thumb/bg/spotted.webp"},{id:"moss",name:"이끼빛 배경",element:"forest",rarity:"common",img:"parts/bg/moss.webp",thumb:"parts/thumb/bg/moss.webp"},{id:"sandstone",name:"사암빛 배경",element:"white",rarity:"common",img:"parts/bg/sandstone.webp",thumb:"parts/thumb/bg/sandstone.webp"},{id:"magma",name:"용암 배경",element:"fire",rarity:"rare",img:"parts/bg/magma.webp",thumb:"parts/thumb/bg/magma.webp"},{id:"frost",name:"빙하 배경",element:"ice",rarity:"rare",img:"parts/bg/frost.webp",thumb:"parts/thumb/bg/frost.webp"},{id:"pearl",name:"진주 배경",element:"ice",rarity:"rare",img:"parts/bg/pearl.webp",thumb:"parts/thumb/bg/pearl.webp"},{id:"storm",name:"뇌광 배경",element:"thunder",rarity:"epic",img:"parts/bg/storm.webp",thumb:"parts/thumb/bg/storm.webp"},{id:"gilded",name:"황금 배경",element:"gold",rarity:"epic",img:"parts/bg/gilded.webp",thumb:"parts/thumb/bg/gilded.webp"},{id:"tempest",name:"폭풍 배경",element:"thunder",rarity:"epic",img:"parts/bg/tempest.webp",thumb:"parts/thumb/bg/tempest.webp"},{id:"prism",name:"다이아 배경",element:"diamond",rarity:"legendary",img:"parts/bg/prism.webp",thumb:"parts/thumb/bg/prism.webp"},{id:"opal",name:"오팔 배경",element:"diamond",rarity:"legendary",img:"parts/bg/opal.webp",thumb:"parts/thumb/bg/opal.webp"}]},{id:"wings",ko:"날개",parts:[{id:"ivory",name:"상아빛 날개",element:"white",rarity:"common",img:"parts/wings/ivory.webp",thumb:"parts/thumb/wings/ivory.webp"},{id:"spotted",name:"점박이 날개",element:"spotted",rarity:"common",img:"parts/wings/spotted.webp",thumb:"parts/thumb/wings/spotted.webp"},{id:"moss",name:"이끼빛 날개",element:"forest",rarity:"common",img:"parts/wings/moss.webp",thumb:"parts/thumb/wings/moss.webp"},{id:"sandstone",name:"사암빛 날개",element:"white",rarity:"common",img:"parts/wings/sandstone.webp",thumb:"parts/thumb/wings/sandstone.webp"},{id:"magma",name:"용암 날개",element:"fire",rarity:"rare",img:"parts/wings/magma.webp",thumb:"parts/thumb/wings/magma.webp"},{id:"frost",name:"빙하 날개",element:"ice",rarity:"rare",img:"parts/wings/frost.webp",thumb:"parts/thumb/wings/frost.webp"},{id:"pearl",name:"진주 날개",element:"ice",rarity:"rare",img:"parts/wings/pearl.webp",thumb:"parts/thumb/wings/pearl.webp"},{id:"storm",name:"뇌광 날개",element:"thunder",rarity:"epic",img:"parts/wings/storm.webp",thumb:"parts/thumb/wings/storm.webp"},{id:"gilded",name:"황금 날개",element:"gold",rarity:"epic",img:"parts/wings/gilded.webp",thumb:"parts/thumb/wings/gilded.webp"},{id:"tempest",name:"폭풍 날개",element:"thunder",rarity:"epic",img:"parts/wings/tempest.webp",thumb:"parts/thumb/wings/tempest.webp"},{id:"prism",name:"다이아 날개",element:"diamond",rarity:"legendary",img:"parts/wings/prism.webp",thumb:"parts/thumb/wings/prism.webp"},{id:"opal",name:"오팔 날개",element:"diamond",rarity:"legendary",img:"parts/wings/opal.webp",thumb:"parts/thumb/wings/opal.webp"}]},{id:"body",ko:"몸",parts:[{id:"ivory",name:"상아빛 비늘",element:"white",rarity:"common",img:"parts/body/ivory.webp",thumb:"parts/thumb/body/ivory.webp"},{id:"spotted",name:"점박이 비늘",element:"spotted",rarity:"common",img:"parts/body/spotted.webp",thumb:"parts/thumb/body/spotted.webp"},{id:"moss",name:"이끼빛 비늘",element:"forest",rarity:"common",img:"parts/body/moss.webp",thumb:"parts/thumb/body/moss.webp"},{id:"sandstone",name:"사암빛 비늘",element:"white",rarity:"common",img:"parts/body/sandstone.webp",thumb:"parts/thumb/body/sandstone.webp"},{id:"magma",name:"용암 비늘",element:"fire",rarity:"rare",img:"parts/body/magma.webp",thumb:"parts/thumb/body/magma.webp"},{id:"frost",name:"빙하 비늘",element:"ice",rarity:"rare",img:"parts/body/frost.webp",thumb:"parts/thumb/body/frost.webp"},{id:"pearl",name:"진주 비늘",element:"ice",rarity:"rare",img:"parts/body/pearl.webp",thumb:"parts/thumb/body/pearl.webp"},{id:"storm",name:"뇌광 비늘",element:"thunder",rarity:"epic",img:"parts/body/storm.webp",thumb:"parts/thumb/body/storm.webp"},{id:"gilded",name:"황금 비늘",element:"gold",rarity:"epic",img:"parts/body/gilded.webp",thumb:"parts/thumb/body/gilded.webp"},{id:"tempest",name:"폭풍 비늘",element:"thunder",rarity:"epic",img:"parts/body/tempest.webp",thumb:"parts/thumb/body/tempest.webp"},{id:"prism",name:"다이아 비늘",element:"diamond",rarity:"legendary",img:"parts/body/prism.webp",thumb:"parts/thumb/body/prism.webp"},{id:"opal",name:"오팔 비늘",element:"diamond",rarity:"legendary",img:"parts/body/opal.webp",thumb:"parts/thumb/body/opal.webp"}]},{id:"eyes",ko:"눈",parts:[{id:"ivory",name:"상아빛 눈",element:"white",rarity:"common",img:"parts/eyes/ivory.webp",thumb:"parts/thumb/eyes/ivory.webp"},{id:"spotted",name:"점박이 눈",element:"spotted",rarity:"common",img:"parts/eyes/spotted.webp",thumb:"parts/thumb/eyes/spotted.webp"},{id:"moss",name:"이끼빛 눈",element:"forest",rarity:"common",img:"parts/eyes/moss.webp",thumb:"parts/thumb/eyes/moss.webp"},{id:"sandstone",name:"사암빛 눈",element:"white",rarity:"common",img:"parts/eyes/sandstone.webp",thumb:"parts/thumb/eyes/sandstone.webp"},{id:"magma",name:"용암 눈",element:"fire",rarity:"rare",img:"parts/eyes/magma.webp",thumb:"parts/thumb/eyes/magma.webp"},{id:"frost",name:"빙하 눈",element:"ice",rarity:"rare",img:"parts/eyes/frost.webp",thumb:"parts/thumb/eyes/frost.webp"},{id:"pearl",name:"진주 눈",element:"ice",rarity:"rare",img:"parts/eyes/pearl.webp",thumb:"parts/thumb/eyes/pearl.webp"},{id:"storm",name:"뇌광 눈",element:"thunder",rarity:"epic",img:"parts/eyes/storm.webp",thumb:"parts/thumb/eyes/storm.webp"},{id:"gilded",name:"황금 눈",element:"gold",rarity:"epic",img:"parts/eyes/gilded.webp",thumb:"parts/thumb/eyes/gilded.webp"},{id:"tempest",name:"폭풍 눈",element:"thunder",rarity:"epic",img:"parts/eyes/tempest.webp",thumb:"parts/thumb/eyes/tempest.webp"},{id:"prism",name:"다이아 눈",element:"diamond",rarity:"legendary",img:"parts/eyes/prism.webp",thumb:"parts/thumb/eyes/prism.webp"},{id:"opal",name:"오팔 눈",element:"diamond",rarity:"legendary",img:"parts/eyes/opal.webp",thumb:"parts/thumb/eyes/opal.webp"}]},{id:"horns",ko:"뿔",parts:[{id:"ivory",name:"상아빛 뿔",element:"white",rarity:"common",img:"parts/horns/ivory.webp",thumb:"parts/thumb/horns/ivory.webp"},{id:"spotted",name:"점박이 뿔",element:"spotted",rarity:"common",img:"parts/horns/spotted.webp",thumb:"parts/thumb/horns/spotted.webp"},{id:"moss",name:"이끼빛 뿔",element:"forest",rarity:"common",img:"parts/horns/moss.webp",thumb:"parts/thumb/horns/moss.webp"},{id:"sandstone",name:"사암빛 뿔",element:"white",rarity:"common",img:"parts/horns/sandstone.webp",thumb:"parts/thumb/horns/sandstone.webp"},{id:"magma",name:"용암 뿔",element:"fire",rarity:"rare",img:"parts/horns/magma.webp",thumb:"parts/thumb/horns/magma.webp"},{id:"frost",name:"빙하 뿔",element:"ice",rarity:"rare",img:"parts/horns/frost.webp",thumb:"parts/thumb/horns/frost.webp"},{id:"pearl",name:"진주 뿔",element:"ice",rarity:"rare",img:"parts/horns/pearl.webp",thumb:"parts/thumb/horns/pearl.webp"},{id:"storm",name:"뇌광 뿔",element:"thunder",rarity:"epic",img:"parts/horns/storm.webp",thumb:"parts/thumb/horns/storm.webp"},{id:"gilded",name:"황금 뿔",element:"gold",rarity:"epic",img:"parts/horns/gilded.webp",thumb:"parts/thumb/horns/gilded.webp"},{id:"tempest",name:"폭풍 뿔",element:"thunder",rarity:"epic",img:"parts/horns/tempest.webp",thumb:"parts/thumb/horns/tempest.webp"},{id:"prism",name:"다이아 뿔",element:"diamond",rarity:"legendary",img:"parts/horns/prism.webp",thumb:"parts/thumb/horns/prism.webp"},{id:"opal",name:"오팔 뿔",element:"diamond",rarity:"legendary",img:"parts/horns/opal.webp",thumb:"parts/thumb/horns/opal.webp"}]},{id:"acc",ko:"장식",parts:[{id:"ivory",name:"상아빛 목걸이",element:"white",rarity:"common",img:"parts/acc/ivory.webp",thumb:"parts/thumb/acc/ivory.webp"},{id:"spotted",name:"점박이 목걸이",element:"spotted",rarity:"common",img:"parts/acc/spotted.webp",thumb:"parts/thumb/acc/spotted.webp"},{id:"moss",name:"이끼빛 목걸이",element:"forest",rarity:"common",img:"parts/acc/moss.webp",thumb:"parts/thumb/acc/moss.webp"},{id:"sandstone",name:"사암빛 목걸이",element:"white",rarity:"common",img:"parts/acc/sandstone.webp",thumb:"parts/thumb/acc/sandstone.webp"},{id:"magma",name:"용암 목걸이",element:"fire",rarity:"rare",img:"parts/acc/magma.webp",thumb:"parts/thumb/acc/magma.webp"},{id:"frost",name:"빙하 목걸이",element:"ice",rarity:"rare",img:"parts/acc/frost.webp",thumb:"parts/thumb/acc/frost.webp"},{id:"pearl",name:"진주 목걸이",element:"ice",rarity:"rare",img:"parts/acc/pearl.webp",thumb:"parts/thumb/acc/pearl.webp"},{id:"storm",name:"뇌광 목걸이",element:"thunder",rarity:"epic",img:"parts/acc/storm.webp",thumb:"parts/thumb/acc/storm.webp"},{id:"gilded",name:"황금 목걸이",element:"gold",rarity:"epic",img:"parts/acc/gilded.webp",thumb:"parts/thumb/acc/gilded.webp"},{id:"tempest",name:"폭풍 목걸이",element:"thunder",rarity:"epic",img:"parts/acc/tempest.webp",thumb:"parts/thumb/acc/tempest.webp"},{id:"prism",name:"다이아 목걸이",element:"diamond",rarity:"legendary",img:"parts/acc/prism.webp",thumb:"parts/thumb/acc/prism.webp"},{id:"opal",name:"오팔 목걸이",element:"diamond",rarity:"legendary",img:"parts/acc/opal.webp",thumb:"parts/thumb/acc/opal.webp"}]}],ei=Object.fromEntries(Ws.flatMap(i=>i.parts.map(t=>[`${i.id}:${t.id}`,t]))),a0=.8,o0={white:["white","spotted"],spotted:["spotted","white","forest"],forest:["forest","spotted"],fire:["fire","gold"],ice:["ice","white"],thunder:["thunder","gold"],golden:["gold","fire"],gold:["gold","fire"],diamond:["diamond","thunder"]},yo={white:{ko:"하양",adj:"상아빛",color:"#FFF0D2",glow:"rgba(255,232,184,.6)",icon:"🤍"},spotted:{ko:"점박이",adj:"점무늬",color:"#A8EFDA",glow:"rgba(140,255,224,.55)",icon:"🩵"},forest:{ko:"숲",adj:"이끼빛",color:"#A6D37E",glow:"rgba(155,255,122,.55)",icon:"🌿"},fire:{ko:"불꽃",adj:"화염",color:"#FF9251",glow:"rgba(255,122,49,.65)",icon:"🔥"},ice:{ko:"얼음",adj:"서리",color:"#A6E4FF",glow:"rgba(122,230,255,.6)",icon:"❄️"},thunder:{ko:"번개",adj:"뇌광",color:"#BB8CFF",glow:"rgba(196,155,255,.6)",icon:"⚡"},gold:{ko:"황금",adj:"황금",color:"#FFD35C",glow:"rgba(255,198,58,.6)",icon:"👑"},golden:{ko:"황금",adj:"황금",color:"#FFD35C",glow:"rgba(255,198,58,.6)",icon:"👑"},diamond:{ko:"다이아",adj:"다이아",color:"#DFF3FF",glow:"rgba(198,245,255,.7)",icon:"💎"}},vh={common:50,rare:30,epic:15,legendary:5},ul={common:0,rare:1,epic:2,legendary:3},l0=["common","rare","epic","legendary"],c0=Object.fromEntries(Ws.map(i=>[i.id,i.parts]));function su(i,t){return(o0[t]||[t]).includes(i)}function h0(i,t){const e=i.reduce((s,r)=>s+vh[r.rarity],0);let n=t()*e;for(const s of i)if(n-=vh[s.rarity],n<0)return s;return i[i.length-1]}function d0(i,t,e=Math.random){const n=c0[i],s=e()<a0;let r=n.filter(a=>su(a.element,t)===s);return r.length||(r=n),h0(r,e)}function fc(i,t=Math.random){const e={};let n=0,s=0;for(const r of Ws){const a=d0(r.id,i,t);e[r.id]=a.id,n=Math.max(n,ul[a.rarity]),su(a.element,i)&&s++}return{egg:i,parts:e,rarity:l0[n],affinity:s/Ws.length}}function pc(i,t){return Ws.map(e=>{const n=ei[`${e.id}:${i.parts[e.id]}`];return{layer:e.id,layerKo:e.ko,part:n,url:t+n.img,rarity:n.rarity}})}function mc(i){return Fi[i.rarity]||Fi.common}function yi(i){const t=ei[`body:${i.parts.body}`];return t&&t.element||i.egg}function Xs(i){return`${(yo[yi(i)]||yo[i.egg]||yo.white).adj} 드래곤`}function u0(i){const t=pc(i,"");return t.reduce((e,n)=>ul[n.rarity]>ul[e.rarity]?n:e,t[0])}const So="dragon-survivor.save.v1",jr=240,_h=320,Mh=260,gc=[{id:"atk",name:"공격력",icon:"⚔️",unit:.06,max:25,base:80,growth:1.26,desc:i=>`모든 공격 피해 +${Math.round(i*6)}%`},{id:"aspd",name:"공격속도",icon:"💨",unit:.04,max:20,base:120,growth:1.3,desc:i=>`기본 공격 속도 +${Math.round(i*4)}%`},{id:"hp",name:"최대 체력",icon:"❤️",unit:.05,max:25,base:90,growth:1.26,desc:i=>`최대 체력 +${Math.round(i*5)}%`},{id:"move",name:"이동속도",icon:"👣",unit:.03,max:15,base:140,growth:1.3,desc:i=>`이동 속도 +${Math.round(i*3)}%`},{id:"magnet",name:"획득 범위",icon:"🧲",unit:.09,max:15,base:100,growth:1.28,desc:i=>`경험치 자석 범위 +${Math.round(i*9)}%`},{id:"gold",name:"골드 보너스",icon:"💰",unit:.05,max:20,base:130,growth:1.3,desc:i=>`골드 획득 +${Math.round(i*5)}%`},{id:"skillPower",name:"속성 스킬 위력",icon:"✨",unit:.06,max:20,base:150,growth:1.28,desc:i=>`속성 스킬 피해 +${Math.round(i*6)}%`},{id:"skillSize",name:"속성 스킬 범위",icon:"🌊",unit:.04,max:12,base:160,growth:1.3,desc:i=>`속성 스킬 범위 +${Math.round(i*4)}%`},{id:"skillCd",name:"스킬 쿨타임 감소",icon:"⏱️",unit:.03,max:12,base:180,growth:1.32,desc:i=>`속성 스킬 쿨타임 -${Math.round(i*3)}%`}],fl=Object.fromEntries(gc.map(i=>[i.id,i]));function f0(i,t){const e=i.base*Math.pow(i.growth,t);return Math.round(e/10)*10}function p0(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const fs=(i,t)=>Math.max(0,Math.min(t,Math.floor(Number(i)||0)));class m0{constructor(){this.gold=_h,this.gems=Mh,this.perms={},this.dragons=[],this.nextSerial=1,this.activeId=null,this.best={time:0,wave:1,kills:0,level:1},this.runs=0,this.wins=0,this.pulls=0,this.pending=[],this.progress={cleared:0,selected:1},this.created=0,this.load()}load(){let t=null;try{const e=localStorage.getItem(So);e&&(t=JSON.parse(e))}catch{t=null}if(t&&typeof t=="object"){this.gold=Math.max(0,Math.floor(Number(t.gold)||0)),this.gems=Math.max(0,Math.floor(Number(t.gems)||0)),this.perms={};for(const n of gc)this.perms[n.id]=fs(t.perms&&t.perms[n.id],n.max);this.dragons=Array.isArray(t.dragons)?t.dragons.filter(n=>n&&n.parts&&n.egg).slice(0,jr):[],this.nextSerial=Math.max(1,Math.floor(Number(t.nextSerial)||this.dragons.length+1)),this.activeId=t.activeId||null,this.best={...this.best,...t.best||{}},this.runs=fs(t.runs,1e9),this.wins=fs(t.wins,1e9),this.pulls=fs(t.pulls,1e9),this.pending=Array.isArray(t.pending)?t.pending.filter(n=>n&&n.uid&&n.egg):[];const e=t.progress&&typeof t.progress=="object"?t.progress:{};this.progress={cleared:fs(e.cleared,9999),selected:Math.max(1,fs(e.selected,9999)||1)},this.created=Number(t.created)||0}if(this.progress.selected>this.progress.cleared+1&&(this.progress.selected=Math.max(1,this.progress.cleared+1)),this.dragons.length||this.seedStarter(),!this.findDragon(this.activeId)){const e=this.dragons.reduce((n,s)=>pl(s.rarity)>pl(n.rarity)?s:n,this.dragons[0]);this.activeId=e?e.id:null}this.save()}save(){try{localStorage.setItem(So,JSON.stringify({v:1,gold:this.gold,gems:this.gems,perms:this.perms,dragons:this.dragons.slice(0,jr),nextSerial:this.nextSerial,activeId:this.activeId,best:this.best,runs:this.runs,wins:this.wins,pulls:this.pulls,pending:this.pending,progress:this.progress,created:this.created||Date.now()}))}catch{}}seedStarter(){const t=p0(7),e=fc("spotted",t);e.rarity="common";const n=this.addDragon(e);this.activeId=n.id}addDragon(t){const e=this.nextSerial++,n={id:`d${e.toString(36)}${Date.now().toString(36)}`,serial:e,egg:t.egg,parts:{...t.parts},rarity:t.rarity,affinity:typeof t.affinity=="number"?t.affinity:1,ts:Date.now()};return this.dragons.unshift(n),this.dragons.length>jr&&(this.dragons.length=jr),this.save(),n}findDragon(t){return this.dragons.find(e=>e.id===t)||null}activeDragon(){return this.findDragon(this.activeId)||this.dragons[0]||null}setActive(t){return this.findDragon(t)?(this.activeId=t,this.save(),this.findDragon(t)):null}addPending(t){const e=`p${Date.now().toString(36)}${Math.random().toString(36).slice(2,7)}`;return this.pending.push({uid:e,egg:t,ts:Date.now()}),this.save(),e}takePending(t=0){if(!this.pending.length)return null;const[e]=this.pending.splice(t,1);return this.save(),e||null}addGold(t){const e=Math.max(0,Math.round(Number(t)||0));return this.gold+=e,this.save(),this.gold}addGems(t){const e=Math.max(0,Math.round(Number(t)||0));return this.gems+=e,this.save(),this.gems}canAfford(t=0,e=0){return this.gold>=t&&this.gems>=e}spend(t=0,e=0){return this.canAfford(t,e)?(this.gold-=t,this.gems-=e,this.save(),!0):!1}permLevel(t){return this.perms[t]||0}permNextCost(t){const e=fl[t];return!e||this.permLevel(t)>=e.max?1/0:f0(e,this.permLevel(t))}buyPerm(t){if(!fl[t])return!1;const n=this.permNextCost(t);return!Number.isFinite(n)||this.gold<n?!1:(this.gold-=n,this.perms[t]=this.permLevel(t)+1,this.save(),!0)}stageCleared(t){return Number(t)<=this.progress.cleared}stageUnlocked(t){return Number(t)<=Math.max(1,this.progress.cleared+1)}selectStage(t){const e=Math.max(1,Math.floor(Number(t)||1));return this.stageUnlocked(e)?(this.progress.selected=e,this.save(),!0):!1}completeStage(t){const e=Math.max(1,Math.floor(Number(t)||1));let n=null;return e>this.progress.cleared&&(this.progress.cleared=e,n=e+1),this.progress.selected<=e&&(this.progress.selected=e+1),this.save(),n}recordRun({time:t=0,wave:e=1,kills:n=0,level:s=1,win:r=!1}={}){this.runs+=1,r&&(this.wins+=1),this.best.time=Math.max(this.best.time,Math.floor(t)),this.best.wave=Math.max(this.best.wave,Math.floor(e)),this.best.kills=Math.max(this.best.kills,Math.floor(n)),this.best.level=Math.max(this.best.level,Math.floor(s)),this.save()}reset(){try{localStorage.removeItem(So)}catch{}this.gold=_h,this.gems=Mh,this.perms={},this.dragons=[],this.nextSerial=1,this.activeId=null,this.best={time:0,wave:1,kills:0,level:1},this.runs=0,this.wins=0,this.pulls=0,this.pending=[],this.progress={cleared:0,selected:1},this.seedStarter(),this.save()}}function pl(i){var t;return(t={common:0,rare:1,epic:2,legendary:3}[i])!=null?t:0}const Ei=Math.PI*2,yr={fire:{ko:"불꽃",accent:"#ff7a2e",rgb:"255,132,52",hot:"255,236,176"},ice:{ko:"얼음",accent:"#8fe6ff",rgb:"150,228,255",hot:"245,253,255"},forest:{ko:"숲",accent:"#ffd85e",rgb:"255,214,112",hot:"255,248,208",leaf:"150,227,106"},thunder:{ko:"번개",accent:"#b48cff",rgb:"180,140,255",hot:"246,238,255"},gold:{ko:"황금",accent:"#ffcf4d",rgb:"255,206,80",hot:"255,247,206"},diamond:{ko:"다이아",accent:"#a9ecff",rgb:"172,236,255",hot:"255,255,255"},white:{ko:"하양",accent:"#ffe6c2",rgb:"255,232,198",hot:"255,255,255"},spotted:{ko:"점박이",accent:"#9ff5dc",rgb:"160,245,222",hot:"255,255,255"}};function zi(i,t){const e=document.createElement("canvas");return e.width=Math.max(1,Math.round(i)),e.height=Math.max(1,Math.round(t)),e}function g0(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function xc(i){let t=2166136261;for(let e=0;e<i.length;e++)t^=i.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}const ps=(i,t,e)=>i<t?t:i>e?e:i;function ru(i,t=40){if(!i)return null;let e;try{e=i.getContext("2d",{willReadFrequently:!0}).getImageData(0,0,i.width,i.height).data}catch{return null}const n=i.width,s=i.height;let r=0,a=0,o=0;for(let l=0;l<s;l++)for(let c=0;c<n;c++)e[(l*n+c)*4+3]<t||(r+=c,a+=l,o++);return o<6?null:{x:r/o/n,y:a/o/s}}function au(i){const t=i.width,e=i.height;let n;try{n=i.getContext("2d",{willReadFrequently:!0}).getImageData(0,0,t,e).data}catch{return null}const s=new Float32Array(t).fill(1),r=new Float32Array(t).fill(0),a=new Float32Array(e).fill(0),o=new Float32Array(e).fill(1);let l=0,c=.5,h=1;for(let u=0;u<e;u++){const p=u/e;for(let v=0;v<t;v++){if(n[(u*t+v)*4+3]<26)continue;l++;const g=v/t;p<s[v]&&(s[v]=p),p>r[v]&&(r[v]=p),g>a[u]&&(a[u]=g),g<o[u]&&(o[u]=g),p<h&&(h=p,c=g)}}if(!l)return null;const d=[];for(let u=0;u<t;u+=2)s[u]<.94&&r[u]>0&&d.push({x:u/t,y:s[u]});const f=[];for(let u=0;u<e;u+=2)a[u]>.03&&f.push({x:a[u],y:u/e});return{crest:d,back:f,head:{x:c,y:h}}}const sr=new Map;function os(i,t){let e=sr.get(i);if(!e)for(e=t(),sr.set(i,e);sr.size>24;)sr.delete(sr.keys().next().value);return e}function ml(i){return os(`glow:${i}`,()=>{const e=zi(96,96),n=e.getContext("2d"),s=n.createRadialGradient(96/2,96/2,0,96/2,96/2,96/2);return s.addColorStop(0,"rgba(255,255,255,0.95)"),s.addColorStop(.16,`rgba(${i},0.92)`),s.addColorStop(.48,`rgba(${i},0.34)`),s.addColorStop(1,`rgba(${i},0)`),n.fillStyle=s,n.fillRect(0,0,96,96),e})}function ou(i){return os(`dot:${i}`,()=>{const e=zi(64,64),n=e.getContext("2d"),s=n.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);return s.addColorStop(0,`rgba(${i},0.95)`),s.addColorStop(.4,`rgba(${i},0.55)`),s.addColorStop(1,`rgba(${i},0)`),n.fillStyle=s,n.fillRect(0,0,64,64),e})}function gl(i){return os(`star:${i}`,()=>{const e=zi(96,96),n=e.getContext("2d"),s=96/2,r=n.createRadialGradient(s,s,0,s,s,s);r.addColorStop(0,"rgba(255,255,255,0.8)"),r.addColorStop(.22,`rgba(${i},0.32)`),r.addColorStop(1,`rgba(${i},0)`),n.fillStyle=r,n.fillRect(0,0,96,96),n.globalCompositeOperation="lighter",n.fillStyle=`rgba(${i},0.95)`,n.beginPath();for(let a=0;a<8;a++){const o=-Math.PI/2+a*Math.PI/4,l=a%2===0?s*.96:s*.16,c=s+Math.cos(o)*l,h=s+Math.sin(o)*l;a===0?n.moveTo(c,h):n.lineTo(c,h)}return n.closePath(),n.fill(),e})}function x0(i){return os(`shaft:${i}`,()=>{const n=zi(192,448),s=n.getContext("2d"),r=s.createLinearGradient(0,0,192,0);r.addColorStop(0,`rgba(${i},0)`),r.addColorStop(.16,`rgba(${i},0.08)`),r.addColorStop(.3,`rgba(${i},0.3)`),r.addColorStop(.42,`rgba(${i},0.62)`),r.addColorStop(.5,`rgba(${i},0.72)`),r.addColorStop(.58,`rgba(${i},0.62)`),r.addColorStop(.7,`rgba(${i},0.3)`),r.addColorStop(.84,`rgba(${i},0.08)`),r.addColorStop(1,`rgba(${i},0)`),s.fillStyle=r,s.fillRect(0,0,192,448);const a=s.createLinearGradient(0,0,0,448);return a.addColorStop(0,"rgba(0,0,0,0.95)"),a.addColorStop(.4,"rgba(0,0,0,0.55)"),a.addColorStop(.8,"rgba(0,0,0,0.12)"),a.addColorStop(1,"rgba(0,0,0,0)"),s.globalCompositeOperation="destination-in",s.fillStyle=a,s.fillRect(0,0,192,448),s.globalCompositeOperation="source-over",n})}function v0(i){return os(`beam:${i}`,()=>{const n=zi(128,320),s=n.getContext("2d"),r=s.createLinearGradient(0,0,0,320);r.addColorStop(0,`rgba(${i},0.9)`),r.addColorStop(.55,`rgba(${i},0.4)`),r.addColorStop(1,`rgba(${i},0)`),s.fillStyle=r,s.fillRect(0,0,128,320);const a=s.createLinearGradient(0,0,128,0);return a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(.34,"rgba(0,0,0,0.45)"),a.addColorStop(.5,"rgba(0,0,0,1)"),a.addColorStop(.66,"rgba(0,0,0,0.45)"),a.addColorStop(1,"rgba(0,0,0,0)"),s.globalCompositeOperation="destination-in",s.fillStyle=a,s.fillRect(0,0,128,320),n})}function lu(){return os("snowflake",()=>{const t=zi(64,64),e=t.getContext("2d"),n=e.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.24,"rgba(240,248,255,0.92)"),n.addColorStop(.45,"rgba(198,222,242,0.8)"),n.addColorStop(.68,"rgba(160,190,215,0.42)"),n.addColorStop(.88,"rgba(140,172,200,0.14)"),n.addColorStop(1,"rgba(130,165,195,0)"),e.fillStyle=n,e.fillRect(0,0,64,64),t})}function cu(i){return os(`mist:${i}`,()=>{const e=zi(256,256),n=e.getContext("2d"),s=n.createRadialGradient(256/2,256/2,0,256/2,256/2,256/2);return s.addColorStop(0,`rgba(${i},0.55)`),s.addColorStop(.45,`rgba(${i},0.26)`),s.addColorStop(1,`rgba(${i},0)`),n.fillStyle=s,n.fillRect(0,0,256,256),e})}function tn(i,t){return i==="dot"?ou(t):i==="snow"?lu():i==="star"?gl(t):i==="beam"?v0(t):i==="shaft"?x0(t):i==="mist"?cu(t):ml(t)}const Ni=new Set,_0=3;let bo=null;function M0(i){bo||(bo=zi(16,20));const t=bo.getContext("2d",{willReadFrequently:!0});t.clearRect(0,0,16,20);try{t.drawImage(i,0,0,16,20)}catch{return 0}const e=t.getImageData(0,0,16,20).data;let n=0;for(let s=0;s<e.length;s+=4)n+=e[s+3]*(1+s%11)+e[s];return n}class y0{constructor(t,{element:e="white",profile:n=null,seed:s=1}={}){mh(this,"_loop",t=>{if(!this.running)return;if(!this.canvas.isConnected){this.stop();return}this.last||(this.last=t);let e=(t-this.last)/1e3;this.last=t,e>0||(e=0),e=Math.min(.05,e),this.t+=e,this.frames%30===29&&this._fit()&&this._init(),this.draw(e),this.frames++,this.raf=requestAnimationFrame(this._loop)});this.canvas=t,this.ctx=t.getContext("2d"),this.element=yr[e]||yr[e==="golden"?"gold":"white"],this.key=yr[e]?e:"white",this.profile=n,this.rand=g0(s||1),this.reduce=!1;try{this.reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{}this.frames=0,this.t=0,this.running=!1,this.raf=0,this.last=0,this.W=0,this.H=0,this.k=1,this.parts=[],this.sparks=[],this.embers=[],this.flakes=[],this.puffs=[],this.motes=[],this.arcs=[],this.beams=[],this.mist=[],this.spawnAcc=0,this.nextBolt=.4,this._fit(),this._init()}_fit(){const t=this.canvas.getBoundingClientRect(),e=t.width||this.canvas.clientWidth||320,n=t.height||e*1.25;let s=1;try{s=Math.min(window.devicePixelRatio||1,2)}catch{s=1}const r=Math.min(s,520/Math.max(1,e)),a=Math.round(e*r),o=Math.round(n*r);if(a===this.W&&o===this.H)return!1;let l=!1;return this.W&&Math.abs(a/o-this.W/this.H)>.02&&(l=!0),this.W=a,this.H=o,this.canvas.width=a,this.canvas.height=o,this.k=Math.max(.55,a/360),l}_r(){return this.rand()}_edge(){const t=this.profile;return!t||!t.crest.length?null:t}_edgePick(t=.5){const e=this._edge();if(!e)return{x:.5,y:.4};let s=this._r()<t||!e.back.length?e.crest:e.back;if(this.key==="fire"||this.key==="thunder"||this.key==="gold"){const r=s.filter(a=>a.y<.82);r.length&&(s=r)}return s[Math.floor(this._r()*s.length)%s.length]}_init(){const t=this.W,e=this.H,n=this.k,s=()=>this._r();if(this.parts=[],this.sparks=[],this.embers=[],this.arcs=[],this.spawnAcc=0,this.nextBolt=.3+s()*.5,this.flakes=[],this.puffs=[],this.key==="ice"){const l=t*e,c=Math.round(ps(l/2400,60,170)),h=Math.round(ps(l/5200,30,76)),d=Math.round(ps(l/34e3,7,14));for(let f=0;f<c;f++)this.flakes.push(this._newSnow(0,!0));for(let f=0;f<h;f++)this.flakes.push(this._newSnow(1,!0));for(let f=0;f<d;f++)this.puffs.push(this._newSnow(2,!0))}this.motes=[];const r=this.key==="white"||this.key==="spotted"?20:26;for(let l=0;l<r;l++)this.motes.push(this._newMote(!0));if(this.beams=[],this.key==="forest")for(let l=0;l<4;l++)this.beams.push({x:t*(.55+s()*.5),y:-e*(.04+s()*.06),w:(74+s()*74)*n,len:e*(1.1+s()*.45),a:.06+s()*.05,ang:.62+(s()-.5)*.2,ph:s()*Ei});this.mist=[];const a=this.key==="ice",o=a?8:3;for(let l=0;l<o;l++)this.mist.push({x:s()*t,y:e*(a?.42+s()*.6:.45+s()*.5),r:(a?92+s()*108:110+s()*120)*n,sx:a?1.9+s()*1.3:1,sy:a?.4+s()*.26:1,a:a?.07+s()*.06:.03+s()*.05,sp:(a?24+s()*32:6+s()*14)*n,ph:s()*Ei})}_newSnow(t,e=!1){const n=this.W,s=this.H,r=this.k,a=()=>this._r(),o=t===0?{r:(1.6+a()*2)*r,vy:(30+a()*40)*r,vx:-(5+a()*12)*r,sway:(9+a()*16)*r,a:.42+a()*.3}:t===1?{r:(5+a()*4)*r,vy:(40+a()*50)*r,vx:-(7+a()*16)*r,sway:(12+a()*24)*r,a:.55+a()*.3}:{r:(12+a()*13)*r,vy:(54+a()*50)*r,vx:-(18+a()*26)*r,sway:(22+a()*34)*r,a:.1+a()*.08};return{tier:t,x:e?a()*n:a()*n*1.15,y:e?a()*s:-30*r-a()*s*.25,...o,sw:1.05+a()*1.9,ph:a()*Ei,tw:.5+a()*1.6}}_newMote(t=!1){const e=this.W,n=this.H,s=this.k,r=this.key!=="ice"&&this.key!=="forest",a=this._edgePick(.6);return{x:t?this._r()*e:(a.x+(this._r()-.5)*.1)*e,y:t?this._r()*n:a.y*n+(this._r()-.5)*n*.1,vx:(this._r()-.5)*10*s,vy:(r?-1:1)*(8+this._r()*22)*s,r:(1.6+this._r()*3.4)*s,ph:this._r()*Ei,tw:.6+this._r()*1.8}}start(){return this.running?this:((!this.W||!this.H)&&this._fit(),this.reduce?(this._prewarm(),this.draw(1/60),this.frames=1,this):(this.running=!0,this.last=0,this.raf=requestAnimationFrame(this._loop),this))}stop(){return this.running=!1,this.raf&&cancelAnimationFrame(this.raf),this.raf=0,Ni.delete(this),this}_prewarm(){for(let t=0;t<60;t++)this.t+=1/30,this._step(1/30)}_step(t){const e=this.W,n=this.H,s=this.k,r=()=>this._r();if(this.key==="fire"){for(this.spawnAcc+=t*(70+90*s);this.spawnAcc>=1;){this.spawnAcc-=1;const a=this._edgePick(.62);this.parts.push({x:a.x*e+(r()-.5)*6*s,y:a.y*n+(r()-.5)*4*s,vx:(r()-.5)*26*s,vy:-(38+r()*62)*s,life:0,ttl:.34+r()*.5,w:(10+r()*15)*s,h:(20+r()*30)*s,ph:r()*Ei})}for(let a=this.parts.length-1;a>=0;a--){const o=this.parts[a];if(o.life+=t,o.life>=o.ttl){this.parts.splice(a,1);continue}o.x+=(o.vx+Math.sin(this.t*7+o.ph)*20*s)*t,o.y+=o.vy*t,o.vy*=1-1.1*t}if(r()<t*16){const a=this._edgePick(.6);a.y<.86&&this.embers.push({x:a.x*e,y:a.y*n,vx:(r()-.5)*16*s,vy:-(26+r()*46)*s,life:0,ttl:1.4+r()*1.6,r:(1.3+r()*2.2)*s,ph:r()*Ei})}for(let a=this.embers.length-1;a>=0;a--){const o=this.embers[a];if(o.life+=t,o.life>=o.ttl){this.embers.splice(a,1);continue}o.x+=(o.vx+Math.sin(this.t*2.4+o.ph)*12*s)*t,o.y+=o.vy*t}}if(this.key==="ice"){const a=Math.sin(this.t*.42)*.62+Math.sin(this.t*1.17+.8)*.38,o=l=>{const c=(l.tier===0?30:l.tier===1?22:15)*s*a;l.x+=(l.vx+c+Math.sin(this.t*l.sw+l.ph)*l.sway)*t,l.y+=l.vy*t};for(const l of this.flakes){o(l);const c=l.r*4+26*s;if(l.y>n+c||l.x<-c||l.x>e+c){const h=this._newSnow(l.tier,!1);l.x=h.x,l.y=-c,l.vx=h.vx,l.vy=h.vy,l.sway=h.sway,l.r=h.r,l.a=h.a,l.sw=h.sw,l.ph=h.ph,l.tw=h.tw}}for(const l of this.puffs){o(l);const c=l.r*3+40*s;if(l.y>n+c||l.x<-c||l.x>e+c){const h=this._newSnow(2,!1);l.x=h.x,l.y=-c,l.vx=h.vx,l.vy=h.vy,l.sway=h.sway,l.r=h.r,l.a=h.a,l.sw=h.sw,l.ph=h.ph}}}if(this.key==="thunder"){if(this.nextBolt-=t,this.nextBolt<=0){this.nextBolt=.24+r()*.85;for(let a=0;a<(r()<.35?2:1);a++){const o=this._edgePick(.5),l={x:o.x*e,y:o.y*n},c=-1.1+r()*2.2,h=[l];let{x:d,y:f}=l;const u=6+Math.floor(r()*5);for(let p=0;p<u;p++){const v=(5+r()*9)*s,m=c+(r()-.5)*1.9;d+=Math.cos(m)*v,f+=Math.sin(m)*v*.85+v*.25,h.push({x:d,y:f})}this.arcs.push({pts:h,life:0,ttl:.16+r()*.2,flick:r()*Ei});for(let p=0;p<6;p++){const v=r()*Ei,m=(50+r()*150)*s;this.sparks.push({x:d,y:f,vx:Math.cos(v)*m,vy:Math.sin(v)*m,life:0,ttl:.24+r()*.36,r:(.8+r()*1.6)*s})}}}for(let a=this.arcs.length-1;a>=0;a--)this.arcs[a].life+=t,this.arcs[a].life>=this.arcs[a].ttl&&this.arcs.splice(a,1);for(let a=this.sparks.length-1;a>=0;a--){const o=this.sparks[a];if(o.life+=t,o.life>=o.ttl){this.sparks.splice(a,1);continue}o.x+=o.vx*t,o.y+=o.vy*t,o.vx*=1-2.4*t,o.vy*=1-2.4*t}}if(this.key==="diamond"){if(r()<t*5.2){const a=this._edgePick(.55);this.arcs.push({x:a.x*e+(r()-.5)*26*s,y:a.y*n+(r()-.5)*26*s,s:(3+r()*7)*s,life:0,ttl:.34+r()*.42,hue:r()*360,rot:r()*.5})}for(let a=this.arcs.length-1;a>=0;a--)this.arcs[a].life+=t,this.arcs[a].life>=this.arcs[a].ttl&&this.arcs.splice(a,1)}if(this.key==="gold"){if(r()<t*3.2){const a=this._edgePick(.6);this.arcs.push({x:a.x*e+(r()-.5)*40*s,y:a.y*n+(r()-.5)*30*s,s:(6+r()*16)*s,life:0,ttl:.5+r()*.7})}for(let a=this.arcs.length-1;a>=0;a--)this.arcs[a].life+=t,this.arcs[a].life>=this.arcs[a].ttl&&this.arcs.splice(a,1)}for(const a of this.motes)if(a.x+=(a.vx+Math.sin(this.t*.9+a.ph)*7*s)*t,a.y+=a.vy*t,a.y<-20*s||a.y>n+20*s||a.x<-20*s||a.x>e+20*s){const o=this._newMote(!1);a.x=o.x,a.y=this.key==="ice"?-8*s:o.y,a.vx=o.vx,a.vy=o.vy,a.r=o.r,a.ph=o.ph,a.tw=o.tw}for(const a of this.mist)a.x+=a.sp*t,a.x-a.r*(a.sx||1)>e&&(a.x=-a.r*(a.sx||1))}draw(t){this._step(t);const e=this.ctx,n=this.W,s=this.H,r=this.k,a=this.element;e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.globalCompositeOperation="source-over",e.clearRect(0,0,n,s),e.imageSmoothingQuality="high";const o=ml(a.rgb),l=ou(a.rgb),c=ml(a.hot),h=this._edge();if(h){const d=Math.max(1,Math.floor(h.crest.length/16));e.globalCompositeOperation="lighter";for(let f=0;f<h.crest.length;f+=d){const u=h.crest[f],p=f*.7,v=(this.key==="fire"?.16:.1)+(this.key==="fire"?.09:.05)*Math.sin(this.t*3.4+p)+.03*Math.sin(this.t*8.1+p*1.7);e.globalAlpha=Math.max(0,v);const m=(this.key==="fire"?34:26)*r;e.drawImage(o,u.x*n-m,u.y*s-m,m*2,m*2)}}if(this.key==="fire"?this._paintFire(e,o,c,r):this.key==="ice"?this._paintIce(e,l,r):this.key==="forest"?this._paintForest(e,l,r):this.key==="thunder"?this._paintThunder(e,o,c,r):this.key==="gold"?this._paintGold(e,o,l,r):this.key==="diamond"?this._paintDiamond(e,o,r):this._paintMist(e,l,r),this.key!=="fire"&&this.key!=="forest"){e.globalCompositeOperation="source-over";const d=cu(a.rgb);for(const f of this.mist){const u=f.r*(f.sx||1),p=f.r*(f.sy||1);e.globalAlpha=f.a*(.8+.2*Math.sin(this.t*.5+f.ph)),e.drawImage(d,f.x-u,f.y-p,u*2,p*2)}}e.globalAlpha=1,e.globalCompositeOperation="source-over"}_paintFire(t,e,n,s){t.globalAlpha=1,this.W;for(const r of this.parts){const a=r.life/r.ttl,o=Math.sin(Math.PI*Math.min(1,a))**.7,l=r.h*(.55+.6*(1-a)),c=r.w*(.75+.4*(1-a)),h=Math.sin(this.t*6.4+r.ph)*c*.34,d=r.x,f=r.y+l;t.globalCompositeOperation="lighter",t.globalAlpha=.5*o,t.drawImage(e,d-c*.95,f-l*1.05,c*1.9,l*1.4),t.globalCompositeOperation="source-over",t.fillStyle=`rgba(255,116,28,${.42*o})`,t.beginPath(),t.moveTo(d-c*.5,f),t.bezierCurveTo(d-c*.46,f-l*.45,d-c*.16+h*.5,f-l*.78,d+h*.7,f-l),t.bezierCurveTo(d+c*.24+h*.5,f-l*.7,d+c*.48,f-l*.34,d+c*.5,f),t.closePath(),t.fill(),t.globalCompositeOperation="lighter",t.globalAlpha=.5*o;const u=c*.42;t.drawImage(n,d-u*.5,f-l*.62,u,l*.62)}t.globalCompositeOperation="lighter";for(const r of this.embers){const a=r.life/r.ttl,o=Math.sin(Math.PI*Math.min(1,a))*(.55+.45*Math.sin(this.t*9+r.ph));t.globalAlpha=ps(o,0,1)*.85;const l=r.r*3.2;t.drawImage(e,r.x-l,r.y-l,l*2,l*2)}t.globalAlpha=1,t.globalCompositeOperation="source-over"}_paintIce(t,e,n){const s=this._faceZone(),r=lu();t.globalCompositeOperation="source-over";for(const a of this.puffs){let o=a.a*(.74+.26*Math.sin(this.t*.7+a.ph));s&&(o*=this._faceFade(a.x,a.y,s,.7)),t.globalAlpha=o;const l=a.r*2.2;t.save(),t.translate(a.x,a.y),t.rotate(-.3),t.drawImage(r,-l*.72,-l*.52,l*1.44,l*1.04),t.restore()}for(const a of this.flakes){let o=a.a*(.76+.24*Math.sin(this.t*a.tw+a.ph));a.tier===1&&s&&(o*=this._faceFade(a.x,a.y,s,.3)),t.globalAlpha=o;const l=a.r*2.4;a.tier===1?(t.save(),t.translate(a.x,a.y),t.rotate(-.3+Math.sin(this.t*.4+a.ph)*.08),t.drawImage(r,-l*.6,-l*.5,l*1.2,l),t.restore()):t.drawImage(r,a.x-l*.5,a.y-l*.5,l,l)}t.globalCompositeOperation="lighter",t.globalAlpha=.16;for(const a of this.flakes){if(a.tier!==1)continue;const o=a.r*1.7;t.drawImage(e,a.x-o*.5,a.y-o*.5,o,o)}t.globalAlpha=1,t.globalCompositeOperation="source-over"}_paintForest(t,e,n){t.globalAlpha=1;const s=this.W,r=this.H;t.globalCompositeOperation="lighter";const a=t.createRadialGradient(s*.97,-r*.1,0,s*.97,-r*.1,Math.max(s,r)*.95);a.addColorStop(0,"rgba(255,240,190,0.32)"),a.addColorStop(.3,"rgba(255,232,166,0.15)"),a.addColorStop(.66,"rgba(255,224,148,0.04)"),a.addColorStop(1,"rgba(255,216,136,0)"),t.fillStyle=a,t.fillRect(0,0,s,r);const o=tn("shaft","255,234,176");for(const l of this.beams){const c=l.a*(.72+.28*Math.sin(this.t*.5+l.ph));t.save(),t.translate(l.x,l.y),t.rotate(l.ang+Math.sin(this.t*.35+l.ph)*.02),t.globalAlpha=c,t.drawImage(o,-l.w/2,0,l.w,l.len),t.restore()}this._carveFace(t,.6);for(const l of this.motes){const c=.35+.65*Math.abs(Math.sin(this.t*1.1+l.ph));t.globalAlpha=.42*c;const h=l.r*2.4;t.drawImage(e,l.x-h*.5,l.y-h*.5,h,h)}t.globalAlpha=1,t.globalCompositeOperation="source-over"}_faceZone(){const t=this.profile;return t?t.face?{x:t.face.x,y:t.face.y,rx:.3,ry:.24}:t.head?{x:ps(t.head.x+.03,.1,.9),y:ps(t.head.y+.14,.06,.92),rx:.3,ry:.24}:null:null}_faceFade(t,e,n,s=.7){const r=(t-n.x*this.W)/(n.rx*this.W),a=(e-n.y*this.H)/(n.ry*this.H),o=Math.min(1,Math.sqrt(r*r+a*a));return 1-s*.5*(1+Math.cos(Math.PI*o))}_carveFace(t,e=.55){const n=this._faceZone();if(!n)return;t.save(),t.globalCompositeOperation="destination-out",t.translate(n.x*this.W,n.y*this.H),t.scale(n.rx*this.W,n.ry*this.H);const s=t.createRadialGradient(0,0,0,0,0,1);s.addColorStop(0,`rgba(0,0,0,${e})`),s.addColorStop(.5,`rgba(0,0,0,${e*.72})`),s.addColorStop(.82,`rgba(0,0,0,${e*.22})`),s.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=s,t.fillRect(-1,-1,2,2),t.restore()}_paintThunder(t,e,n,s){t.globalAlpha=1;for(const r of this.arcs){const a=r.life/r.ttl,o=.62+.38*Math.abs(Math.sin(this.t*26+r.flick)),l=(1-a)**1.5*o,c=r.pts;t.globalCompositeOperation="lighter",t.lineJoin="round",t.lineCap="round",t.globalAlpha=l*.45,t.strokeStyle="rgba(150,102,255,0.9)",t.lineWidth=5.5*s,t.beginPath(),t.moveTo(c[0].x,c[0].y);for(let h=1;h<c.length;h++)t.lineTo(c[h].x,c[h].y);t.stroke(),t.globalAlpha=l,t.strokeStyle="rgba(250,246,255,0.95)",t.lineWidth=1.15*s,t.stroke()}t.globalCompositeOperation="lighter";for(const r of this.sparks){const a=r.life/r.ttl;t.globalAlpha=(1-a)*.85;const o=r.r*3;t.drawImage(n,r.x-o,r.y-o,o*2,o*2)}t.globalAlpha=1,t.globalCompositeOperation="source-over"}_paintGold(t,e,n,s){t.globalAlpha=1,this.W,this.H,t.globalCompositeOperation="lighter";for(const a of this.motes){const o=.3+.7*Math.abs(Math.sin(this.t*1.6+a.ph));t.globalAlpha=.5*o;const l=a.r*2.6;t.drawImage(n,a.x-l,a.y-l,l*2,l*2)}const r=gl("255,214,120");for(const a of this.arcs){const o=a.life/a.ttl,l=Math.sin(Math.PI*Math.min(1,o));t.globalAlpha=l*.9,t.drawImage(r,a.x-a.s,a.y-a.s,a.s*2,a.s*2)}t.globalAlpha=1,t.globalCompositeOperation="source-over"}_paintDiamond(t,e,n){t.globalAlpha=1;const s=gl("205,245,255");t.globalCompositeOperation="lighter";for(const r of this.arcs){const a=r.life/r.ttl,o=Math.sin(Math.PI*Math.min(1,a));t.save(),t.translate(r.x,r.y),t.rotate(r.rot+a*1.1);const l=r.s*(.55+.6*o);t.globalAlpha=o*.7,t.drawImage(s,-l,-l,l*2,l*2),t.restore();const c=(r.hue+a*140)%360;t.globalAlpha=o*.3,t.strokeStyle=`hsla(${c}, 100%, 86%, 0.9)`,t.lineWidth=.6*n,t.beginPath(),t.moveTo(r.x,r.y-r.s*.6),t.lineTo(r.x+r.s*.6,r.y),t.lineTo(r.x,r.y+r.s*.6),t.lineTo(r.x-r.s*.6,r.y),t.closePath(),t.stroke()}t.globalAlpha=1,t.globalCompositeOperation="source-over"}_paintMist(t,e,n){t.globalAlpha=1,t.globalCompositeOperation="source-over";for(const s of this.motes){const r=.3+.7*Math.abs(Math.sin(this.t*.9+s.ph));t.globalAlpha=.4*r;const a=s.r*2.6;t.drawImage(e,s.x-a,s.y-a,a*2,a*2)}t.globalAlpha=1}}function S0(i,t={}){if(!i||!i.getContext)return null;if(Ni.size>=_0){const n=Ni.values().next().value;n&&(n.stop(),Ni.delete(n))}const e=new y0(i,t);return Ni.add(e),e.start(),e}function js(i){for(const t of[...Ni])(!i||i.contains(t.canvas))&&(t.stop(),Ni.delete(t))}function b0(){return[...Ni].map(i=>({element:i.key,running:i.running,frames:i.frames,reduced:i.reduce,size:[i.W,i.H],flakes:i.flakes.length,puffs:i.puffs.length,checksum:M0(i.canvas)}))}const w0=18,zn=new Map,Lr=(()=>{try{const i=document.createElement("canvas").getContext("2d");return i.filter="blur(1px)",String(i.filter).indexOf("blur")===0}catch{return!1}})();function Ir(i,t){const e=document.createElement("canvas");return e.width=Math.max(1,Math.round(i)),e.height=Math.max(1,Math.round(t)),e}const rr=new Map;function yn(i,t,e){const n=`${i}@${Math.round(t)}x${Math.round(e)}`;let s=rr.get(n);if(!s||s.width!==Math.round(t)||s.height!==Math.round(e))for(s=Ir(t,e),rr.set(n,s);rr.size>24;)rr.delete(rr.keys().next().value);else s.getContext("2d").clearRect(0,0,s.width,s.height);return s}function xl(i){if(zn.has(i)){const e=zn.get(i);return zn.delete(i),zn.set(i,e),e}const t=new Promise(e=>{const n=new Image;n.decoding="async",n.onload=()=>e(n),n.onerror=()=>e(null),n.src=i});for(zn.set(i,t);zn.size>w0;){const e=zn.keys().next().value;zn.delete(e)}return t}async function vc(i,t,{small:e=!1}={}){const n=pc(i,t),s=[];for(const r of n){const a=e&&r.part.thumb?r.part.thumb:r.part.img,o=await xl(t+a);if(!o)return null;s.push({slot:r.layer,img:o})}return s}function E0(i,t){return vc(i,t).then(()=>!0)}function vl(i,t,e,n,s="blur"){const r=yn(s,t,e),a=r.getContext("2d");return Lr&&(a.filter=`blur(${n}px)`),a.imageSmoothingQuality="high",a.drawImage(i,0,0,t,e),r}function Ua(i,t,e,n=0,s="alpha"){const r=yn(s,t,e),a=r.getContext("2d");return n&&Lr&&(a.filter=`blur(${n}px)`),a.drawImage(i,0,0,t,e),a.filter="none",a.globalCompositeOperation="source-in",a.fillStyle="#fff",a.fillRect(0,0,t,e),a.globalCompositeOperation="source-over",r}function yh(i,t,e="masked"){const n=yn(e,i.width,i.height),s=n.getContext("2d");return s.drawImage(i,0,0),s.globalCompositeOperation="destination-in",s.drawImage(t,0,0),n}function hu(i,t,e="sub"){const n=yn(e,i.width,i.height),s=n.getContext("2d");return s.drawImage(i,0,0),s.globalCompositeOperation="destination-out",s.drawImage(t,0,0),n}function A0(i){const e=Ir(12,15).getContext("2d",{willReadFrequently:!0});e.drawImage(i,0,0,12,15);const n=e.getImageData(0,0,12,15).data;let s=0;for(let r=0;r<n.length;r+=4)s+=(n[r]*.3+n[r+1]*.59+n[r+2]*.11)/255;return s/(n.length/4)}let wo=null;function T0(i,t){if(!wo){const r=Ir(128,128),a=r.getContext("2d"),o=a.createImageData(128,128);for(let l=0;l<o.data.length;l+=4){const c=118+Math.random()*20;o.data[l]=o.data[l+1]=o.data[l+2]=c,o.data[l+3]=255}a.putImageData(o,0,0),wo=r}const e=yn("grain",i,t),n=e.getContext("2d"),s=n.createPattern(wo,"repeat");return n.fillStyle=s,n.fillRect(0,0,i,t),e}function C0(i,t,e){const n=yn(e,i.width,i.height),s=n.getContext("2d");return s.drawImage(i,0,0),s.globalCompositeOperation="source-in",s.fillStyle=`rgb(${t})`,s.fillRect(0,0,n.width,n.height),s.globalCompositeOperation="source-over",n}function R0(i){let t=i>>>0||1;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function P0(i,t,e,n,s,r,a){const o=yr[s]||yr.white,l=R0(r),c=Math.min(t,e)/100,h=Ua(n.body,t,e,0,"auraMask");let d=null;if(a){const v=vl(h,t,e,Math.max(2,t*.022),"auraSoft");d=hu(v,h,"auraBand"),Us(i,C0(d,o.rgb,"auraTint"),"screen",s==="fire"?.5:.36)}const f=(()=>{const v=yn("auraProf",80,100),m=v.getContext("2d",{willReadFrequently:!0});m.clearRect(0,0,80,100);for(const g of["body","horns","acc"])n[g]&&m.drawImage(n[g],0,0,80,100);return au(v)})(),u=(()=>{if(n.eyes){const v=yn("auraFace",80,100),m=v.getContext("2d",{willReadFrequently:!0});m.clearRect(0,0,80,100),m.drawImage(n.eyes,0,0,80,100);const g=ru(v);if(g)return{x:g.x,y:g.y,rx:.3,ry:.24}}return f&&f.head?{x:f.head.x+.03,y:Math.min(.92,f.head.y+.14),rx:.3,ry:.24}:null})(),p=(v,m,g)=>{if(!u)return 1;const x=(v-u.x*t)/(u.rx*t),y=(m-u.y*e)/(u.ry*e),_=Math.min(1,Math.sqrt(x*x+y*y));return 1-g*.5*(1+Math.cos(Math.PI*_))};if(i.save(),i.globalCompositeOperation="lighter",s==="fire"){const v=tn("glow",o.rgb),m=tn("glow",o.hot);if(f){const x=Math.max(1,Math.floor(f.crest.length/14));for(let y=0;y<f.crest.length;y+=x){const _=f.crest[y];if(_.y>.86)continue;const S=13*c*(.7+l()*.7),b=30*c*(.7+l()*.8);i.globalAlpha=.34+l()*.16,i.drawImage(v,_.x*t-S/2,_.y*e-b*.72,S,b)}for(let y=0;y<9;y++){const _=f.crest[Math.floor(l()*f.crest.length)];if(!_||_.y>.88)continue;const S=_.x*t,b=_.y*e+2*c,M=(2.5+l()*4)*c,w=(6+l()*10)*c,C=(l()-.5)*M*.8;i.globalAlpha=.4+l()*.25,i.fillStyle="rgba(255,124,34,1)",i.beginPath(),i.moveTo(S-M*.5,b),i.bezierCurveTo(S-M*.42,b-w*.45,S-M*.1+C,b-w*.8,S+C,b-w),i.bezierCurveTo(S+M*.2+C,b-w*.66,S+M*.44,b-w*.3,S+M*.5,b),i.closePath(),i.fill(),i.globalAlpha=.5+l()*.3,i.drawImage(m,S-M*.22,b-w*.62,M*.44,w*.58)}}const g=i.createLinearGradient(0,0,t*.75,e*.7);g.addColorStop(0,"rgba(255,150,60,0.16)"),g.addColorStop(.55,"rgba(255,110,40,0.05)"),g.addColorStop(1,"rgba(255,90,30,0)"),i.globalAlpha=1,i.fillStyle=g,i.fillRect(0,0,t,e)}else if(s==="ice"){const v=tn("dot",o.rgb),m=tn("snow",o.rgb),g=tn("mist",o.rgb);i.globalCompositeOperation="source-over";for(let x=0;x<5;x++){const y=(60+l()*80)*c,_=y*(.2+l()*.16);i.globalAlpha=.05+l()*.05,i.drawImage(g,l()*t-y*.5,e*(.45+l()*.6)-_*.5,y,_)}for(let x=0;x<90;x++){const y=l(),_=y>.93,S=y>.55&&!_,b=_?(6+l()*8)*c:S?(2.2+l()*2.4)*c:(1+l()*1.6)*c,M=l()*t,w=l()*e;let C=_?.07+l()*.06:S?.34+l()*.34:.26+l()*.3;(_||S)&&(C*=p(M,w,_?.72:.4)),i.globalAlpha=C;const T=b*(_?2.6:3.1);i.drawImage(m,M-T*.5,w-T*.5,T,T)}i.globalCompositeOperation="lighter";for(let x=0;x<16;x++){const y=(1.4+l()*2)*c,_=l()*t,S=l()*e;i.globalAlpha=(.2+l()*.25)*p(_,S,.5),i.drawImage(v,_-y*1.6,S-y*1.6,y*3.2,y*3.2)}}else if(s==="forest"){const v=tn("dot",o.rgb),m=tn("mist","255,236,182"),g=yn("auraLight",t,e),x=g.getContext("2d");x.clearRect(0,0,t,e);const y=t*.93,_=-e*.06,S=Math.max(t,e)*.95,b=x.createRadialGradient(y,_,0,y,_,S);b.addColorStop(0,"rgba(255,242,196,0.34)"),b.addColorStop(.28,"rgba(255,234,172,0.16)"),b.addColorStop(.6,"rgba(255,226,150,0.055)"),b.addColorStop(1,"rgba(255,216,132,0)"),x.fillStyle=b,x.fillRect(0,0,t,e);const M=x.createRadialGradient(t*.74,e*.05,0,t*.74,e*.05,S*.55);if(M.addColorStop(0,"rgba(255,238,178,0.1)"),M.addColorStop(.55,"rgba(255,228,150,0.04)"),M.addColorStop(1,"rgba(255,220,140,0)"),x.fillStyle=M,x.fillRect(0,0,t,e),u){x.save(),x.globalCompositeOperation="destination-out",x.translate(u.x*t,u.y*e),x.scale(u.rx*t*1.1,u.ry*e*1.15);const w=x.createRadialGradient(0,0,0,0,0,1);w.addColorStop(0,"rgba(0,0,0,0.82)"),w.addColorStop(.55,"rgba(0,0,0,0.5)"),w.addColorStop(1,"rgba(0,0,0,0)"),x.fillStyle=w,x.fillRect(-1,-1,2,2),x.restore()}i.globalAlpha=1,i.drawImage(g,0,0);for(let w=0;w<26;w++){const C=(1.2+l()*2.2)*c,T=l()*t,L=l()*e;i.globalAlpha=(.18+l()*.3)*p(T,L,.6),i.drawImage(v,T-C*1.6,L-C*1.6,C*3.2,C*3.2)}for(let w=0;w<3;w++){const C=(26+l()*34)*c,T=C*(.5+l()*.3);i.globalAlpha=.045+l()*.035,i.drawImage(m,l()*t-C*.5,e*(.3+l()*.55)-T*.5,C,T)}}else if(s==="thunder"){const v=tn("glow",o.hot),m=tn("glow",o.rgb);if(f){const g=Math.max(1,Math.floor(f.crest.length/10));for(let x=0;x<f.crest.length;x+=g){const y=f.crest[x],_=(16+l()*12)*c;i.globalAlpha=.16+l()*.12,i.drawImage(m,y.x*t-_,y.y*e-_,_*2,_*2)}}for(let g=0;g<14;g++){const x=(1.4+l()*2.6)*c;i.globalAlpha=.4+l()*.5,i.drawImage(v,l()*t-x,l()*e-x,x*2,x*2)}}else if(s==="gold"){const v=tn("glow",o.rgb),m=tn("star","255,216,120"),g=f?f.head:{x:.35,y:.22},x=96*c;i.globalAlpha=.22,i.drawImage(v,g.x*t-x,g.y*e-x,x*2,x*2);for(let _=0;_<7;_++){const S=(2.5+l()*6)*c,b=l()*t,M=l()*e*.9;i.globalAlpha=.45+l()*.45,i.drawImage(m,b-S,M-S,S*2,S*2)}const y=tn("dot",o.rgb);for(let _=0;_<20;_++){const S=(1.6+l()*3.6)*c;i.globalAlpha=.35+l()*.45,i.drawImage(y,l()*t-S,l()*e-S,S*2,S*2)}}else if(s==="diamond"){const v=tn("star","210,245,255"),m=tn("dot",o.rgb);for(let g=0;g<6;g++){const x=(1.1+l()*2)*c;i.globalAlpha=.3+l()*.2,i.drawImage(v,l()*t-x,l()*e*.9-x,x*2,x*2)}for(let g=0;g<10;g++){const x=(1.2+l()*2.6)*c;i.globalAlpha=.25+l()*.3,i.drawImage(m,l()*t-x,l()*e*.92-x,x*2,x*2)}}else{const v=tn("mist",o.rgb);for(let g=0;g<3;g++){const x=(50+l()*60)*c;i.globalAlpha=.1+l()*.08,i.drawImage(v,l()*t-x,e*(.55+l()*.35)-x,x*2,x*2)}const m=tn("dot",o.rgb);for(let g=0;g<14;g++){const x=(1.6+l()*3.2)*c;i.globalAlpha=.25+l()*.35,i.drawImage(m,l()*t-x,l()*e*.92-x,x*2,x*2)}}return i.restore(),d}function Us(i,t,e,n){i.save(),i.globalCompositeOperation=e,i.globalAlpha=n,i.drawImage(t,0,0),i.restore()}function L0(i,t,{finish:e=!0,grain:n=!0,element:s=null,seed:r=0}={}){const a=i.width,o=i.height,l=i.getContext("2d"),c={};for(const M of t)c[M.slot]=M.img;if(l.clearRect(0,0,a,o),l.imageSmoothingQuality="high",!c.bg)return!1;l.drawImage(c.bg,0,0,a,o);for(const M of["wings","body","eyes","horns","acc"]){const w=c[M];w&&l.drawImage(w,0,0,a,o)}if(s&&s!=="none"&&c.body&&P0(l,a,o,c,s,r,Lr),!e||!Lr||!c.body)return!0;const h=vl(c.bg,a,o,Math.max(2,a*.03),"env"),d=Ua(c.body,a,o,0,"bodyCrisp"),f=Ua(c.body,a,o,Math.max(1.5,a*.006),"bodySoft"),u=hu(f,d,"band"),p=yh(h,u,"rim");Us(l,p,"screen",.42);const v=(()=>{const M=yn("wrapMask",a,o),w=M.getContext("2d");return w.fillStyle="#fff",w.fillRect(0,0,a,o),w.globalCompositeOperation="destination-out",w.drawImage(vl(Ua(c.body,a,o,0,"bodyCrisp2"),a,o,Math.max(2,a*.012),"bodyBlur"),0,0),w.globalCompositeOperation="destination-in",w.drawImage(d,0,0),M})();Us(l,yh(h,v,"wrap"),"lighter",.34);const m=A0(h),g=yn("tone",a,o),x=g.getContext("2d");x.filter=`brightness(${Math.min(2.4,1/Math.max(.2,m))})`,x.drawImage(h,0,0),Us(l,g,"multiply",.3);const y=yn("bloom",a,o),_=y.getContext("2d");_.filter=`brightness(1.55) contrast(1.85) blur(${Math.max(2,a*.018)}px)`,_.drawImage(i,0,0),Us(l,y,"screen",.28);const S=l.createLinearGradient(0,o*.8,0,o);S.addColorStop(0,"rgba(255,255,255,1)"),S.addColorStop(1,"rgba(96,96,104,1)"),l.save(),l.globalCompositeOperation="multiply",l.fillStyle=S,l.fillRect(0,o*.8,a,o*.2),l.restore(),n&&Us(l,T0(a,o),"overlay",.055);const b=l.createRadialGradient(a*.5,o*.44,Math.min(a,o)*.18,a*.5,o*.44,Math.max(a,o)*.78);return b.addColorStop(0,"rgba(255,255,255,1)"),b.addColorStop(.55,"rgba(238,238,238,1)"),b.addColorStop(1,"rgba(150,150,154,1)"),l.save(),l.globalCompositeOperation="multiply",l.fillStyle=b,l.fillRect(0,0,a,o),l.restore(),!0}function du(i,t,e,n={}){const s=yn("work",t,e);if(!L0(s,i,n))return"";const a=yn("out",t,e),o=a.getContext("2d");Lr&&(o.filter="contrast(1.03) saturate(1.04)"),o.drawImage(s,0,0);try{const l=a.toDataURL("image/webp",.9);return l&&l.length>64?l:a.toDataURL("image/png")}catch{return""}}const ms=new Map;async function I0(i,t,e=480){const n=`${i.id}@${e}`;if(ms.has(n))return ms.get(n);const s=await vc(i,t);if(!s)return"";const r=Math.round(Math.min(640,Math.max(320,e))),a=yi(i),o=du(s,r,Math.round(r*5/4),{grain:!0,element:a,seed:xc(`${i.parts.body}|${i.parts.horns}|${i.parts.acc}`)});if(uu(6),o)for(ms.set(n,o);ms.size>6;)ms.delete(ms.keys().next().value);return o}const gs=new Map;async function D0(i,t){const e=`${i.parts.body}|${i.parts.horns}|${i.parts.acc}`;if(gs.has(e))return gs.get(e);const n=Ir(80,100),s=n.getContext("2d",{willReadFrequently:!0});let r=!1;for(const o of["body","horns","acc"]){const l=ei[`${o}:${i.parts[o]}`];if(!l)continue;const c=await xl(t+l.img);c&&(s.drawImage(c,0,0,80,100),r=!0)}const a=r?au(n):null;if(a){const o=ei[`eyes:${i.parts.eyes}`];if(o){const l=await xl(t+o.img);if(l){const c=Ir(80,100);c.getContext("2d",{willReadFrequently:!0}).drawImage(l,0,0,80,100);const d=ru(c);d&&(a.face=d)}}for(gs.set(e,a);gs.size>24;)gs.delete(gs.keys().next().value)}return a}function uu(i=6){for(;zn.size>i;)zn.delete(zn.keys().next().value)}const Eo=new Map,fu="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";async function pu(i,t,e=240){const n=`${i.id}@${e}`;if(Eo.has(n))return Eo.get(n);const s=await vc(i,t,{small:e<=256});if(!s)return"";const r=du(s,e,Math.round(e*5/4),{grain:e>256,element:yi(i),seed:xc(`${i.parts.body}|${i.parts.horns}|${i.parts.acc}`)});return r&&Eo.set(n,r),r}const N0={common:1,rare:1.18,epic:1.42,legendary:1.75},Wn={fire:{ko:"불꽃",icon:"🔥",color:"#ff8a3c",glow:"rgba(255,138,60,.65)",basicName:"관통 화염구",basicDesc:"가장 가까운 적을 향해 꿰뚫는 화염구를 쏘고, 명중한 적을 불태웁니다.",skillName:"작열의 오라",skillDesc:"드래곤 주위가 불타는 고리로 덮여, 닿는 모든 적에게 지속 피해를 줍니다.",base:{hp:108,atk:14,aspd:1.12,crit:.05,speed:5},skill:{kind:"aura",cd:.8,radius:3.1,mult:.5,label:"화상"}},ice:{ko:"얼음",icon:"❄️",color:"#8fe6ff",glow:"rgba(143,230,255,.6)",basicName:"서리 파편",basicDesc:"부채꼴로 얼음 파편 3개를 흩뿌려 적을 느려지게 합니다.",skillName:"빙결의 회오리",skillDesc:"넓은 냉기 고리가 퍼지며 적을 얼려 이동 속도를 크게 떨어뜨립니다.",base:{hp:116,atk:11.5,aspd:1.2,crit:.05,speed:4.9},skill:{kind:"blizzard",cd:1.1,radius:4.4,mult:.42,slow:.5,label:"빙결"}},thunder:{ko:"번개",icon:"⚡",color:"#bb8cff",glow:"rgba(187,140,255,.65)",basicName:"뇌광 탄환",basicDesc:"매우 빠른 번개 탄을 연사합니다.",skillName:"연쇄 번개",skillDesc:"번개가 적들 사이를 튕기며 최대 4명에게 연쇄 피해를 줍니다.",base:{hp:100,atk:12,aspd:1.42,crit:.06,speed:5.3},skill:{kind:"chain",cd:3,radius:6.5,mult:.95,jumps:4,label:"감전"}},forest:{ko:"숲",icon:"🌿",color:"#a6d37e",glow:"rgba(166,211,126,.6)",basicName:"가시 잎사귀",basicDesc:"적을 추적하는 가시 잎을 날려 보냅니다.",skillName:"독 포자 & 재생",skillDesc:"독 포자를 퍼뜨려 지속 피해를 주고, 드래곤은 매초 체력을 회복합니다.",base:{hp:132,atk:10.5,aspd:1.15,crit:.04,speed:4.8},skill:{kind:"spores",cd:1,radius:3.4,mult:.3,regen:.018,label:"독"}},gold:{ko:"황금",icon:"👑",color:"#ffd35c",glow:"rgba(255,211,92,.65)",basicName:"황금 파동",basicDesc:"무겁고 느리지만 강력한 황금 구체를 발사합니다.",skillName:"황금 방패",skillDesc:"보호막을 얻고, 황금 충격파로 주변을 밀쳐내며 골드를 더 얻습니다.",base:{hp:128,atk:16.5,aspd:.92,crit:.05,speed:4.7},skill:{kind:"shield",cd:4.2,radius:3.8,mult:.75,shield:.22,gold:.12,label:"보호막"}},diamond:{ko:"다이아",icon:"💎",color:"#dff3ff",glow:"rgba(223,243,255,.7)",basicName:"프리즘 랜스",basicDesc:"관통력 높은 프리즘 창을 발사하며 치명타 확률이 높습니다.",skillName:"스타버스트",skillDesc:"여덟 갈래 프리즘 광선이 사방으로 뻗어 적을 꿰뚫습니다.",base:{hp:96,atk:13,aspd:1.18,crit:.12,speed:5.1},skill:{kind:"starburst",cd:3.2,radius:7,mult:.72,rays:8,label:"관통"}},white:{ko:"하양",icon:"🤍",color:"#ffe6c2",glow:"rgba(255,230,194,.6)",basicName:"빛의 깃털",basicDesc:"빠른 빛의 깃털을 쏘아 적을 밀쳐냅니다.",skillName:"성스러운 파동",skillDesc:"충격파가 퍼지며 주변 적을 강하게 밀어내고 피해를 줍니다.",base:{hp:112,atk:11,aspd:1.34,crit:.05,speed:5.2},skill:{kind:"shockwave",cd:2.6,radius:4.6,mult:.66,push:5.5,label:"밀치기"}},spotted:{ko:"점박이",icon:"🩵",color:"#9ff5dc",glow:"rgba(159,245,220,.6)",basicName:"튕기는 구슬",basicDesc:"적에 부딪히면 튕겨 나가는 에너지 구슬을 발사합니다.",skillName:"질풍 가속",skillDesc:"순간적으로 이동·공격 속도가 폭발하고, 회전 구슬이 주변을 지킵니다.",base:{hp:104,atk:11,aspd:1.26,crit:.05,speed:5.6},skill:{kind:"haste",cd:5,radius:2.6,mult:.5,haste:.55,label:"가속"}}},U0={bg:{key:"move",label:"이동속도",unit:.03},wings:{key:"aspd",label:"공격속도",unit:.05},body:{key:"hp",label:"최대 체력",unit:.06},eyes:{key:"crit",label:"치명타",unit:.03},horns:{key:"skill",label:"스킬 피해",unit:.08},acc:{key:"gold",label:"골드 획득",unit:.06}},F0={common:1,rare:1.4,epic:1.9,legendary:2.5},k0={bg:"배경",wings:"날개",body:"몸",eyes:"눈",horns:"뿔",acc:"장식"};function mu(i){return["wings","body","eyes","horns","acc","bg"].map(t=>{const e=ei[`${t}:${i.parts[t]}`],n=U0[t],s=F0[e?e.rarity:"common"]||1,r=n.unit*s*100;return{slot:t,slotKo:k0[t],name:e?e.name:"-",element:e?e.element:"white",rarity:e?e.rarity:"common",key:n.key,label:n.label,pct:Math.round(r*10)/10}})}function O0(i){return i.reduce((t,e)=>t+e.pct,0)/100}function Ki(i,{perms:t={},run:e=null}={}){const n=yi(i),s=Wn[n]||Wn.white,r=N0[i.rarity]||1,a=mu(i),o=S=>O0(a.filter(b=>b.key===S)),l=(S,b)=>(t[S]||0)*b,c=e||{},h=S=>c.levels&&c.levels[S]||0,d=o("hp")+l("hp",hi.hp)+h("maxhp")*.18,f=l("atk",hi.atk)+h("atk")*.22+(c.skillBoost||0)*0,u=o("aspd")+l("aspd",hi.aspd)+h("aspd")*.15+(c.haste||0),p=o("move")+l("move",hi.move)+h("move")*.12,v=o("crit")+h("crit")*.07,m=1+h("skillLv"),g=o("skill")+h("skill")*.25+l("skillPower",hi.skillPower),x=o("gold")+l("gold",hi.gold)+h("gold")*.25,y=s.base.hp*r*(1+d);return{element:n,elementMeta:s,rarity:i.rarity,rarityMult:r,parts:a,maxHp:Math.round(y),atk:s.base.atk*r*(1+f),aspd:s.base.aspd*(1+u),crit:Math.min(.85,s.base.crit+v),critMul:1.9+(i.rarity==="legendary"?.25:0),speed:s.base.speed*(1+p),magnet:4.2*(1+l("magnet",hi.magnet)+h("magnet")*.35),skillMult:(1+g)*(1+.28*(m-1)),skillRadius:(1+h("skillSize")*.18+l("skillSize",hi.skillSize))*(1+.1*(m-1)),skillCd:Math.max(.4,(1-h("cdr")*.08)*(1-l("skillCd",hi.skillCd))*(1-.06*(m-1))),skillLevel:m,goldMul:1+x,xpMul:1+h("gold")*.1,pierce:h("pierce"),projectiles:1+h("proj"),regen:h("regen")*.007,evolved:h("evolve")>0,attackRange:13,skill:s.skill,skillJumps:(s.skill.jumps||0)+Math.round((m-1)*1),skillRays:(s.skill.rays||0)+(m-1),basicName:s.basicName,skillName:s.skillName}}const hi=Object.fromEntries(Object.values(fl).map(i=>[i.id,i.unit]));const _c="187",z0=0,Sh=1,B0=2,Fa=1,G0=2,vr=3,Zn=0,Sn=1,ye=2,zs=0,Sr=1,Qt=2,bh=3,wh=4,H0=5,Fs=100,V0=101,W0=102,X0=103,$0=104,q0=200,Y0=201,Z0=202,K0=203,gu=204,xu=205,J0=206,Q0=207,j0=208,tp=209,ep=210,np=211,ip=212,sp=213,rp=214,_l=0,Ml=1,yl=2,Dr=3,Sl=4,bl=5,wl=6,El=7,Mc=0,ap=1,op=2,xi=0,vu=1,_u=2,Mu=3,yu=4,Su=5,bu=6,wu=7,Eu=300,$s=301,Nr=302,Ao=303,To=304,Ur=1e3,Ln=1001,Al=1002,sn=1003,lp=1004,ta=1005,cn=1006,Co=1007,ii=1008,Cn=1009,Au=1010,Tu=1011,Fr=1012,yc=1013,ri=1014,Xn=1015,ai=1016,Sc=1017,bc=1018,qs=1020,Cu=35902,Ru=35899,Pu=1021,Lu=1022,$n=1023,ki=1026,Ui=1027,wc=1028,Ec=1029,is=1030,Ac=1031,Tc=1033,ka=33776,Oa=33777,za=33778,Ba=33779,Tl=35840,Cl=35841,Rl=35842,Pl=35843,Ll=36196,Il=37492,Dl=37496,Nl=37488,Ul=37489,Va=37490,Fl=37491,kl=37808,Ol=37809,zl=37810,Bl=37811,Gl=37812,Hl=37813,Vl=37814,Wl=37815,Xl=37816,$l=37817,ql=37818,Yl=37819,Zl=37820,Kl=37821,Jl=36492,Ql=36494,jl=36495,tc=36283,ec=36284,Wa=36285,nc=36286,cp=3200,Xa=0,hp=1,ni="",xn="srgb",$a="srgb-linear",qa="linear",Ee="srgb",Ro=7680,dp=519,up=512,fp=513,pp=514,Iu=515,mp=516,gp=517,Du=518,Nu=519,Uu=35044,An=35048,Eh="300 es",qn=2e3,kr=2001;function xp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ya(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vp(){const i=Ya("canvas");return i.style.display="block",i}const Ah={};function Za(...i){const t="THREE."+i.shift();console.log(t,...i)}function Fu(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Zt(...i){i=Fu(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ve(...i){i=Fu(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ga(...i){const t=i.join(" ");t in Ah||(Ah[t]=!0,Zt(...i))}function _p(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Mp={[_l]:_l,[yl]:wl,[Sl]:Sl,[Dr]:bl,[Ml]:Ml,[wl]:yl,[El]:El,[bl]:Dr};class ls{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Po=Math.PI/180,ic=180/Math.PI;function Bi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function ue(i,t,e){return Math.max(t,Math.min(e,i))}function yp(i,t){return(i%t+t)%t}function Lo(i,t,e){return(1-e)*i+e*t}function Sp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ao(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ku(i,t){if(t.constructor===Float32Array)return i;const e=ao(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ou(i,t){if(t.constructor===Float32Array)return i;const e=ao(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const th=class th{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};th.prototype.isVector2=!0;let bt=th;class cs{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[a+0],u=r[a+1],p=r[a+2],v=r[a+3];if(d!==v||l!==f||c!==u||h!==p){let m=l*f+c*u+h*p+d*v;m<0&&(f=-f,u=-u,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){const x=Math.acos(m),y=Math.sin(x);g=Math.sin(g*x)/y,o=Math.sin(o*x)/y,l=l*g+f*o,c=c*g+u*o,h=h*g+p*o,d=d*g+v*o}else{l=l*g+f*o,c=c*g+u*o,h=h*g+p*o,d=d*g+v*o;const x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],f=r[a+1],u=r[a+2],p=r[a+3];return t[e]=o*p+h*d+l*u-c*f,t[e+1]=l*p+h*f+c*d-o*u,t[e+2]=c*p+h*u+o*f-l*d,t[e+3]=h*p-o*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),f=l(n/2),u=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"YXZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"ZXY":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"ZYX":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"YZX":this._x=f*h*d+c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d-f*u*p;break;case"XZY":this._x=f*h*d-c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d+f*u*p;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+o+d;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>d){const u=2*Math.sqrt(1+n-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>d){const u=2*Math.sqrt(1+o-n-d);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{const u=2*Math.sqrt(1+d-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const eh=class eh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Th.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Th.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Io.copy(this).projectOnVector(t),this.sub(Io)}reflect(t){return this.sub(Io.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};eh.prototype.isVector3=!0;let F=eh;const Io=new F,Th=new cs,nh=class nh{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],p=n[8],v=s[0],m=s[3],g=s[6],x=s[1],y=s[4],_=s[7],S=s[2],b=s[5],M=s[8];return r[0]=a*v+o*x+l*S,r[3]=a*m+o*y+l*b,r[6]=a*g+o*_+l*M,r[1]=c*v+h*x+d*S,r[4]=c*m+h*y+d*b,r[7]=c*g+h*_+d*M,r[2]=f*v+u*x+p*S,r[5]=f*m+u*y+p*b,r[8]=f*g+u*_+p*M,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,f=o*l-h*r,u=c*r-a*l,p=e*d+n*f+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=d*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=u*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ga("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Do.makeScale(t,e)),this}rotate(t){return Ga("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Do.makeRotation(-t)),this}translate(t,e){return Ga("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Do.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};nh.prototype.isMatrix3=!0;let jt=nh;const Do=new jt,Ch=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rh=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bp(){const i={enabled:!0,workingColorSpace:$a,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ee&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ee&&(s.r=Bs(s.r),s.g=Bs(s.g),s.b=Bs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ni?qa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$a]:{primaries:t,whitePoint:n,transfer:qa,toXYZ:Ch,fromXYZ:Rh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:Ch,fromXYZ:Rh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),i}const me=bp();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let xs;class wp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{xs===void 0&&(xs=Ya("canvas")),xs.width=t.width,xs.height=t.height;const s=xs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=xs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){const e=Ya("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vi(e[n]/255)*255):e[n]=vi(e[n]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ep=0;class Cc{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=Bi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(No(s[a].image)):r.push(No(s[a]))}else r=No(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function No(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?wp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}let Ap=0;const Uo=new F;class dn extends ls{constructor(t=dn.DEFAULT_IMAGE,e=dn.DEFAULT_MAPPING,n=Ln,s=Ln,r=cn,a=ii,o=$n,l=Cn,c=dn.DEFAULT_ANISOTROPY,h=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Bi(),this.name="",this.source=new Cc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uo).x}get height(){return this.source.getSize(Uo).y}get depth(){return this.source.getSize(Uo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Eu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ur:t.x=t.x-Math.floor(t.x);break;case Ln:t.x=t.x<0?0:1;break;case Al:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ur:t.y=t.y-Math.floor(t.y);break;case Ln:t.y=t.y<0?0:1;break;case Al:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Eu;dn.DEFAULT_ANISOTROPY=1;const ih=class ih{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,_=(u+1)/2,S=(g+1)/2,b=(h+f)/4,M=(d+v)/4,w=(p+m)/4;return y>_&&y>S?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=b/n,r=M/n):_>S?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=b/s,r=w/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=M/r,s=w/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-p)*(m-p)+(d-v)*(d-v)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(d-v)/x,this.z=(f-h)/x,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ih.prototype.isVector4=!0;let ke=ih;class Tp extends ls{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new dn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Cc(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class si extends Tp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class zu extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Cp extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const ro=class ro{constructor(t,e,n,s,r,a,o,l,c,h,d,f,u,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,f,u,p,v,m)}set(t,e,n,s,r,a,o,l,c,h,d,f,u,p,v,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=f,g[3]=u,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ro().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/vs.setFromMatrixColumn(t,0).length(),r=1/vs.setFromMatrixColumn(t,1).length(),a=1/vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const f=a*h,u=a*d,p=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+p*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=p+u*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,u=l*d,p=c*h,v=c*d;e[0]=f+v*o,e[4]=p*o-u,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=u*o-p,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,u=l*d,p=c*h,v=c*d;e[0]=f-v*o,e[4]=-a*d,e[8]=p+u*o,e[1]=u+p*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,u=a*d,p=o*h,v=o*d;e[0]=l*h,e[4]=p*c-u,e[8]=f*c+v,e[1]=l*d,e[5]=v*c+f,e[9]=u*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,u=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=v-f*d,e[8]=p*d+u,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*d+p,e[10]=f-v*d}else if(t.order==="XZY"){const f=a*l,u=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+v,e[5]=a*h,e[9]=u*d-p,e[2]=p*d-u,e[6]=o*h,e[10]=v*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rp,t,Pp)}lookAt(t,e,n){const s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Ai.crossVectors(n,bn),Ai.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Ai.crossVectors(n,bn)),Ai.normalize(),ea.crossVectors(bn,Ai),s[0]=Ai.x,s[4]=ea.x,s[8]=bn.x,s[1]=Ai.y,s[5]=ea.y,s[9]=bn.y,s[2]=Ai.z,s[6]=ea.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],p=n[2],v=n[6],m=n[10],g=n[14],x=n[3],y=n[7],_=n[11],S=n[15],b=s[0],M=s[4],w=s[8],C=s[12],T=s[1],L=s[5],k=s[9],B=s[13],P=s[2],G=s[6],W=s[10],z=s[14],at=s[3],$=s[7],et=s[11],rt=s[15];return r[0]=a*b+o*T+l*P+c*at,r[4]=a*M+o*L+l*G+c*$,r[8]=a*w+o*k+l*W+c*et,r[12]=a*C+o*B+l*z+c*rt,r[1]=h*b+d*T+f*P+u*at,r[5]=h*M+d*L+f*G+u*$,r[9]=h*w+d*k+f*W+u*et,r[13]=h*C+d*B+f*z+u*rt,r[2]=p*b+v*T+m*P+g*at,r[6]=p*M+v*L+m*G+g*$,r[10]=p*w+v*k+m*W+g*et,r[14]=p*C+v*B+m*z+g*rt,r[3]=x*b+y*T+_*P+S*at,r[7]=x*M+y*L+_*G+S*$,r[11]=x*w+y*k+_*W+S*et,r[15]=x*C+y*B+_*z+S*rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],p=t[3],v=t[7],m=t[11],g=t[15],x=l*u-c*f,y=o*u-c*d,_=o*f-l*d,S=a*u-c*h,b=a*f-l*h,M=a*d-o*h;return e*(v*x-m*y+g*_)-n*(p*x-m*S+g*b)+s*(p*y-v*S+g*M)-r*(p*_-v*b+m*M)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],p=t[12],v=t[13],m=t[14],g=t[15],x=e*o-n*a,y=e*l-s*a,_=e*c-r*a,S=n*l-s*o,b=n*c-r*o,M=s*c-r*l,w=h*v-d*p,C=h*m-f*p,T=h*g-u*p,L=d*m-f*v,k=d*g-u*v,B=f*g-u*m,P=x*B-y*k+_*L+S*T-b*C+M*w;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/P;return t[0]=(o*B-l*k+c*L)*G,t[1]=(s*k-n*B-r*L)*G,t[2]=(v*M-m*b+g*S)*G,t[3]=(f*b-d*M-u*S)*G,t[4]=(l*T-a*B-c*C)*G,t[5]=(e*B-s*T+r*C)*G,t[6]=(m*_-p*M-g*y)*G,t[7]=(h*M-f*_+u*y)*G,t[8]=(a*k-o*T+c*w)*G,t[9]=(n*T-e*k-r*w)*G,t[10]=(p*b-v*_+g*x)*G,t[11]=(d*_-h*b-u*x)*G,t[12]=(o*C-a*L-l*w)*G,t[13]=(e*L-n*C+s*w)*G,t[14]=(v*y-p*S-m*x)*G,t[15]=(h*S-d*y+f*x)*G,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,f=r*c,u=r*h,p=r*d,v=a*h,m=a*d,g=o*d,x=l*c,y=l*h,_=l*d,S=n.x,b=n.y,M=n.z;return s[0]=(1-(v+g))*S,s[1]=(u+_)*S,s[2]=(p-y)*S,s[3]=0,s[4]=(u-_)*b,s[5]=(1-(f+g))*b,s[6]=(m+x)*b,s[7]=0,s[8]=(p+y)*M,s[9]=(m-x)*M,s[10]=(1-(f+v))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=vs.set(s[0],s[1],s[2]).length();const o=vs.set(s[4],s[5],s[6]).length(),l=vs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Un.copy(this);const c=1/a,h=1/o,d=1/l;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=d,Un.elements[9]*=d,Un.elements[10]*=d,e.setFromRotationMatrix(Un),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=qn,l=!1){const c=this.elements,h=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s);let p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===qn)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===kr)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=qn,l=!1){const c=this.elements,h=2/(e-t),d=2/(n-s),f=-(e+t)/(e-t),u=-(n+s)/(n-s);let p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===qn)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===kr)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ro.prototype.isMatrix4=!0;let ge=ro;const vs=new F,Un=new ge,Rp=new F(0,0,0),Pp=new F(1,1,1),Ai=new F,ea=new F,bn=new F,Ph=new ge,Lh=new cs;class oi{constructor(t=0,e=0,n=0,s=oi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ue(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ph.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ph,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Lh.setFromEuler(this),this.setFromQuaternion(Lh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}oi.DEFAULT_ORDER="XYZ";class Bu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Lp=0;const Ih=new F,_s=new cs,di=new ge,na=new F,ar=new F,Ip=new F,Dp=new cs,Dh=new F(1,0,0),Nh=new F(0,1,0),Uh=new F(0,0,1),Fh={type:"added"},Np={type:"removed"},Ms={type:"childadded",child:null},Fo={type:"childremoved",child:null};class Re extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Re.DEFAULT_UP.clone();const t=new F,e=new oi,n=new cs,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new jt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=Re.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.multiply(_s),this}rotateOnWorldAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.premultiply(_s),this}rotateX(t){return this.rotateOnAxis(Dh,t)}rotateY(t){return this.rotateOnAxis(Nh,t)}rotateZ(t){return this.rotateOnAxis(Uh,t)}translateOnAxis(t,e){return Ih.copy(t).applyQuaternion(this.quaternion),this.position.add(Ih.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Dh,t)}translateY(t){return this.translateOnAxis(Nh,t)}translateZ(t){return this.translateOnAxis(Uh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?na.copy(t):na.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(ar,na,this.up):di.lookAt(na,ar,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),_s.setFromRotationMatrix(di),this.quaternion.premultiply(_s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ve("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fh),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null):ve("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Np),Fo.child=t,this.dispatchEvent(Fo),Fo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fh),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,t,Ip),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,Dp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),u=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Re.DEFAULT_UP=new F(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class oe extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Up={type:"move"};class ko{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,p=.005;c.inputState.pinching&&f>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Up)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},ia={h:0,s:0,l:0};function Oo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ot{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=yp(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Oo(a,r,t+1/3),this.g=Oo(a,r,t),this.b=Oo(a,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=xn){function n(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xn){const n=Gu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=Bs(t.r),this.g=Bs(t.g),this.b=Bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xn){return me.workingToColorSpace(ln.copy(this),t),Math.round(ue(ln.r*255,0,255))*65536+Math.round(ue(ln.g*255,0,255))*256+Math.round(ue(ln.b*255,0,255))}getHexString(t=xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(ln.copy(this),e);const n=ln.r,s=ln.g,r=ln.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=xn){me.workingToColorSpace(ln.copy(this),t);const e=ln.r,n=ln.g,s=ln.b;return t!==xn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ti),this.setHSL(Ti.h+t,Ti.s+e,Ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ti),t.getHSL(ia);const n=Lo(Ti.h,ia.h,e),s=Lo(Ti.s,ia.s,e),r=Lo(Ti.l,ia.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ln=new Ot;Ot.NAMES=Gu;class Rc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ot(t),this.near=e,this.far=n}clone(){return new Rc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Fp extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Fn=new F,ui=new F,zo=new F,fi=new F,ys=new F,Ss=new F,kh=new F,Bo=new F,Go=new F,Ho=new F,Vo=new ke,Wo=new ke,Xo=new ke;class Pn{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Fn.subVectors(t,e),s.cross(Fn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Fn.subVectors(s,e),ui.subVectors(n,e),zo.subVectors(t,e);const a=Fn.dot(Fn),o=Fn.dot(ui),l=Fn.dot(zo),c=ui.dot(ui),h=ui.dot(zo),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const f=1/d,u=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-u-p,p,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fi.x),l.addScaledVector(a,fi.y),l.addScaledVector(o,fi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Vo.setScalar(0),Wo.setScalar(0),Xo.setScalar(0),Vo.fromBufferAttribute(t,e),Wo.fromBufferAttribute(t,n),Xo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Vo,r.x),a.addScaledVector(Wo,r.y),a.addScaledVector(Xo,r.z),a}static isFrontFacing(t,e,n,s){return Fn.subVectors(n,e),ui.subVectors(t,e),Fn.cross(ui).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Fn.cross(ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Pn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Pn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Pn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Pn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Pn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;ys.subVectors(s,n),Ss.subVectors(r,n),Bo.subVectors(t,n);const l=ys.dot(Bo),c=Ss.dot(Bo);if(l<=0&&c<=0)return e.copy(n);Go.subVectors(t,s);const h=ys.dot(Go),d=Ss.dot(Go);if(h>=0&&d<=h)return e.copy(s);const f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(ys,a);Ho.subVectors(t,r);const u=ys.dot(Ho),p=Ss.dot(Ho);if(p>=0&&u<=p)return e.copy(r);const v=u*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Ss,o);const m=h*p-u*d;if(m<=0&&d-h>=0&&u-p>=0)return kh.subVectors(r,s),o=(d-h)/(d-h+(u-p)),e.copy(s).addScaledVector(kh,o);const g=1/(m+v+f);return a=v*g,o=f*g,e.copy(n).addScaledVector(ys,a).addScaledVector(Ss,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class hs{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,kn):kn.fromBufferAttribute(r,a),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sa.copy(n.boundingBox)),sa.applyMatrix4(t.matrixWorld),this.union(sa)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(or),ra.subVectors(this.max,or),bs.subVectors(t.a,or),ws.subVectors(t.b,or),Es.subVectors(t.c,or),Ci.subVectors(ws,bs),Ri.subVectors(Es,ws),Wi.subVectors(bs,Es);let e=[0,-Ci.z,Ci.y,0,-Ri.z,Ri.y,0,-Wi.z,Wi.y,Ci.z,0,-Ci.x,Ri.z,0,-Ri.x,Wi.z,0,-Wi.x,-Ci.y,Ci.x,0,-Ri.y,Ri.x,0,-Wi.y,Wi.x,0];return!$o(e,bs,ws,Es,ra)||(e=[1,0,0,0,1,0,0,0,1],!$o(e,bs,ws,Es,ra))?!1:(aa.crossVectors(Ci,Ri),e=[aa.x,aa.y,aa.z],$o(e,bs,ws,Es,ra))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const pi=[new F,new F,new F,new F,new F,new F,new F,new F],kn=new F,sa=new hs,bs=new F,ws=new F,Es=new F,Ci=new F,Ri=new F,Wi=new F,or=new F,ra=new F,aa=new F,Xi=new F;function $o(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Xi.fromArray(i,r);const o=s.x*Math.abs(Xi.x)+s.y*Math.abs(Xi.y)+s.z*Math.abs(Xi.z),l=t.dot(Xi),c=e.dot(Xi),h=n.dot(Xi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Ge=new F,oa=new bt;let kp=0;class Xe extends ls{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Uu,this.updateRanges=[],this.gpuType=Xn,this.version=0,this._normalizationScale=t!==void 0?ao(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)oa.fromBufferAttribute(this,e),oa.applyMatrix3(t),this.setXY(e,oa.x,oa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ku(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ou(t,this.array)}}class Hu extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Vu extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ne extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Op=new hs,lr=new F,qo=new F;class ds{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Op.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;lr.subVectors(t,this.center);const e=lr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(lr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(lr.copy(t.center).add(qo)),this.expandByPoint(lr.copy(t.center).sub(qo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let zp=0;const Rn=new ge,Yo=new Re,As=new F,wn=new hs,cr=new hs,Ke=new F;class be extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xp(t)?Vu:Hu)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Rn.makeRotationFromQuaternion(t),this.applyMatrix4(Rn),this}rotateX(t){return Rn.makeRotationX(t),this.applyMatrix4(Rn),this}rotateY(t){return Rn.makeRotationY(t),this.applyMatrix4(Rn),this}rotateZ(t){return Rn.makeRotationZ(t),this.applyMatrix4(Rn),this}translate(t,e,n){return Rn.makeTranslation(t,e,n),this.applyMatrix4(Rn),this}scale(t,e,n){return Rn.makeScale(t,e,n),this.applyMatrix4(Rn),this}lookAt(t){return Yo.lookAt(t),Yo.updateMatrix(),this.applyMatrix4(Yo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ne(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ds);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];cr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ke.addVectors(wn.min,cr.min),wn.expandByPoint(Ke),Ke.addVectors(wn.max,cr.max),wn.expandByPoint(Ke)):(wn.expandByPoint(cr.min),wn.expandByPoint(cr.max))}wn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ke));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ke.fromBufferAttribute(o,c),l&&(As.fromBufferAttribute(t,c),Ke.add(As)),s=Math.max(s,n.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Xe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new F,l[C]=new F;const h=new F,d=new F,f=new F,u=new bt,p=new bt,v=new bt,m=new F,g=new F;function x(C,T,L){c[C]=c[T]=c[L]=1,h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,T),f.fromBufferAttribute(n,L),u.fromBufferAttribute(r,C),p.fromBufferAttribute(r,T),v.fromBufferAttribute(r,L),d.sub(h),f.sub(h),p.sub(u),v.sub(u);const k=1/(p.x*v.y-v.x*p.y);isFinite(k)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(k),g.copy(f).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(k),o[C].add(m),o[T].add(m),o[L].add(m),l[C].add(g),l[T].add(g),l[L].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,T=y.length;C<T;++C){const L=y[C],k=L.start,B=L.count;for(let P=k,G=k+B;P<G;P+=3)x(t.getX(P+0),t.getX(P+1),t.getX(P+2))}const _=new F,S=new F,b=new F,M=new F;function w(C){b.fromBufferAttribute(s,C),M.copy(b);const T=o[C];_.copy(T),_.sub(b.multiplyScalar(b.dot(T))).normalize(),S.crossVectors(M,T);const k=S.dot(l[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,k)}for(let C=0,T=n.count;C<T;++C)c[C]&&w(C);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);const s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,d=new F;if(t)for(let f=0,u=t.count;f<u;f+=3){const p=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h);let u=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?u=l[v]*o.data.stride+o.offset:u=l[v]*h;for(let g=0;g<h;g++)f[p++]=c[u++]}return new Xe(f,h,d)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new be,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const f=c[h],u=t(f,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){const u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Bp{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Uu,this.updateRanges=[],this.version=0,this.uuid=Bi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Oh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Oh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Oh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Bi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const pn=new F;class Ka{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?ao(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Za("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ka(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Za("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ku(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ou(t,this.data.array)}}const Zo=new F,Gp=new F,Hp=new jt;class Di{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Zo.subVectors(n,e).cross(Gp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(Zo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Hp.getNormalMatrix(t),s=this.coplanarPoint(Zo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Vp=0;class Si extends ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=Bi(),this.name="",this.type="Material",this.blending=Sr,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gu,this.blendDst=xu,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ro,this.stencilZFail=Ro,this.stencilZPass=Ro,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ot().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Di().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class sc extends Si{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ts;const hr=new F,Cs=new F,Rs=new F,Ps=new bt,dr=new bt,Wu=new ge,la=new F,ur=new F,ca=new F,zh=new bt,Ko=new bt,Bh=new bt;class Gh extends Re{constructor(t=new sc){if(super(),this.isSprite=!0,this.type="Sprite",Ts===void 0){Ts=new be;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Bp(e,5);Ts.setIndex([0,1,2,0,2,3]),Ts.setAttribute("position",new Ka(n,3,0,!1)),Ts.setAttribute("uv",new Ka(n,2,3,!1))}this.geometry=Ts,this.material=t,this.center=new bt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ve('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Cs.setFromMatrixScale(this.matrixWorld),Wu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Rs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Cs.multiplyScalar(-Rs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;ha(la.set(-.5,-.5,0),Rs,a,Cs,s,r),ha(ur.set(.5,-.5,0),Rs,a,Cs,s,r),ha(ca.set(.5,.5,0),Rs,a,Cs,s,r),zh.set(0,0),Ko.set(1,0),Bh.set(1,1);let o=t.ray.intersectTriangle(la,ur,ca,!1,hr);if(o===null&&(ha(ur.set(-.5,.5,0),Rs,a,Cs,s,r),Ko.set(0,1),o=t.ray.intersectTriangle(la,ca,ur,!1,hr),o===null))return;const l=t.ray.origin.distanceTo(hr);l<t.near||l>t.far||e.push({distance:l,point:hr.clone(),uv:Pn.getInterpolation(hr,la,ur,ca,zh,Ko,Bh,new bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function ha(i,t,e,n,s,r){Ps.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(dr.x=r*Ps.x-s*Ps.y,dr.y=s*Ps.x+r*Ps.y):dr.copy(Ps),i.copy(t),i.x+=dr.x,i.y+=dr.y,i.applyMatrix4(Wu)}const mi=new F,Jo=new F,da=new F,ua=new F;class Pc{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(mi.copy(this.origin).addScaledVector(this.direction,e),mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Jo.copy(t).add(e).multiplyScalar(.5),da.copy(e).sub(t).normalize(),ua.copy(this.origin).sub(Jo);const r=t.distanceTo(e)*.5,a=-this.direction.dot(da),o=ua.dot(this.direction),l=-ua.dot(da),c=ua.lengthSq(),h=Math.abs(1-a*a);let d,f,u,p;if(h>0)if(d=a*l-o,f=a*o-l,p=r*h,d>=0)if(f>=-p)if(f<=p){const v=1/h;d*=v,f*=v,u=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Jo).addScaledVector(da,f),u}intersectSphere(t,e){if(t.radius<0)return null;mi.subVectors(t.center,this.origin);const n=mi.dot(this.direction),s=mi.dot(mi)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,mi)!==null}intersectTriangle(t,e,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,f=t.y-a.y,u=t.z-a.z,p=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=n.x-a.x,x=n.y-a.y,y=n.z-a.z,_=Math.abs(l),S=Math.abs(c),b=Math.abs(h);let M,w,C,T,L,k,B,P,G,W,z,at;if(_>=S&&_>=b?(C=l,k=d,G=p,at=g,l>=0?(M=c,w=h,T=f,L=u,B=v,P=m,W=x,z=y):(M=h,w=c,T=u,L=f,B=m,P=v,W=y,z=x)):S>=b?(C=c,k=f,G=v,at=x,c>=0?(M=h,w=l,T=u,L=d,B=m,P=p,W=y,z=g):(M=l,w=h,T=d,L=u,B=p,P=m,W=g,z=y)):(C=h,k=u,G=m,at=y,h>=0?(M=l,w=c,T=d,L=f,B=p,P=v,W=g,z=x):(M=c,w=l,T=f,L=d,B=v,P=p,W=x,z=g)),C===0)return null;const $=M/C,et=w/C,rt=1/C,Rt=T-$*k,qt=L-et*k,J=B-$*G,ft=P-et*G,wt=W-$*at,Bt=z-et*at,pt=wt*ft-Bt*J,Ft=Rt*Bt-qt*wt,_e=J*qt-ft*Rt;if(s){if(pt<0||Ft<0||_e<0)return null}else if((pt<0||Ft<0||_e<0)&&(pt>0||Ft>0||_e>0))return null;const Ut=pt+Ft+_e;if(Ut===0)return null;const re=rt*(pt*k+Ft*G+_e*at);return(Ut>0?re<0:re>0)?null:this.at(re/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $t extends Si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=Mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Hh=new ge,$i=new Pc,fa=new ds,Vh=new F,pa=new F,ma=new F,ga=new F,Qo=new F,xa=new F,Wh=new F,va=new F;class N extends Re{constructor(t=new be,e=new $t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){xa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(Qo.fromBufferAttribute(d,t),a?xa.addScaledVector(Qo,h):xa.addScaledVector(Qo.sub(e),h))}e.add(xa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(r),$i.copy(t.ray).recast(t.near),!(fa.containsPoint($i.origin)===!1&&($i.intersectSphere(fa,Vh)===null||$i.origin.distanceToSquared(Vh)>(t.far-t.near)**2))&&(Hh.copy(r).invert(),$i.copy(t.ray).applyMatrix4(Hh),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$i)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){const m=f[p],g=a[m.materialIndex],x=Math.max(m.start,u.start),y=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let _=x,S=y;_<S;_+=3){const b=o.getX(_),M=o.getX(_+1),w=o.getX(_+2);s=_a(this,g,t,n,c,h,d,b,M,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let m=p,g=v;m<g;m+=3){const x=o.getX(m),y=o.getX(m+1),_=o.getX(m+2);s=_a(this,a,t,n,c,h,d,x,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){const m=f[p],g=a[m.materialIndex],x=Math.max(m.start,u.start),y=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let _=x,S=y;_<S;_+=3){const b=_,M=_+1,w=_+2;s=_a(this,g,t,n,c,h,d,b,M,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let m=p,g=v;m<g;m+=3){const x=m,y=m+1,_=m+2;s=_a(this,a,t,n,c,h,d,x,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Wp(i,t,e,n,s,r,a,o){let l;if(t.side===Sn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Zn,o),l===null)return null;va.copy(o),va.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(va);return c<e.near||c>e.far?null:{distance:c,point:va.clone(),object:i}}function _a(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,pa),i.getVertexPosition(l,ma),i.getVertexPosition(c,ga);const h=Wp(i,t,e,n,pa,ma,ga,Wh);if(h){const d=new F;Pn.getBarycoord(Wh,pa,ma,ga,d),s&&(h.uv=Pn.getInterpolatedAttribute(s,o,l,c,d,new bt)),r&&(h.uv1=Pn.getInterpolatedAttribute(r,o,l,c,d,new bt)),a&&(h.normal=Pn.getInterpolatedAttribute(a,o,l,c,d,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new F,materialIndex:0};Pn.getNormal(pa,ma,ga,f.normal),h.face=f,h.barycoord=d}return h}class Lc extends dn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=sn,h=sn,d,f){super(null,a,o,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gi extends Xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ls=new ge,Xh=new ge,Ma=[],$h=new hs,Xp=new ge,fr=new N,pr=new ds;class Je extends N{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new gi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Xp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new hs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),$h.copy(t.boundingBox).applyMatrix4(Ls),this.boundingBox.union($h)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ds),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),pr.copy(t.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(pr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(fr.geometry=this.geometry,fr.material=this.material,fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pr.copy(this.boundingSphere),pr.applyMatrix4(n),t.ray.intersectsSphere(pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ls),Xh.multiplyMatrices(n,Ls),fr.matrixWorld=Xh,fr.raycast(t,Ma);for(let a=0,o=Ma.length;a<o;a++){const l=Ma[a];l.instanceId=r,l.object=this,e.push(l)}Ma.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new gi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Lc(new Float32Array(s*this.count),s,this.count,wc,Xn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const qi=new ds,$p=new bt(.5,.5),ya=new F;class Or{constructor(t=new Di,e=new Di,n=new Di,s=new Di,r=new Di,a=new Di){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=qn,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],p=r[8],v=r[9],m=r[10],g=r[11],x=r[12],y=r[13],_=r[14],S=r[15];if(s[0].setComponents(c-a,u-h,g-p,S-x).normalize(),s[1].setComponents(c+a,u+h,g+p,S+x).normalize(),s[2].setComponents(c+o,u+d,g+v,S+y).normalize(),s[3].setComponents(c-o,u-d,g-v,S-y).normalize(),n)s[4].setComponents(l,f,m,_).normalize(),s[5].setComponents(c-l,u-f,g-m,S-_).normalize();else if(s[4].setComponents(c-l,u-f,g-m,S-_).normalize(),e===qn)s[5].setComponents(c+l,u+f,g+m,S+_).normalize();else if(e===kr)s[5].setComponents(l,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(t){qi.center.set(0,0,0);const e=$p.distanceTo(t.center);return qi.radius=.7071067811865476+e,qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(ya.x=s.normal.x>0?t.max.x:t.min.x,ya.y=s.normal.y>0?t.max.y:t.min.y,ya.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ya)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const qh=new ge;class Ic{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];qh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Or),n[s].setFromProjectionMatrix(qh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Or),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new Ic().copy(this)}}class Xu extends Si{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ja=new F,Qa=new F,Yh=new ge,mr=new Pc,Sa=new ds,jo=new F,Zh=new F;class qp extends Re{constructor(t=new be,e=new Xu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ja.fromBufferAttribute(e,s-1),Qa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ja.distanceTo(Qa);t.setAttribute("lineDistance",new ne(n,1))}else Zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(s),Sa.radius+=r,t.ray.intersectsSphere(Sa)===!1)return;Yh.copy(s).invert(),mr.copy(t.ray).applyMatrix4(Yh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const u=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=u,m=p-1;v<m;v+=c){const g=h.getX(v),x=h.getX(v+1),y=ba(this,t,mr,l,g,x,v);y&&e.push(y)}if(this.isLineLoop){const v=h.getX(p-1),m=h.getX(u),g=ba(this,t,mr,l,v,m,p-1);g&&e.push(g)}}else{const u=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let v=u,m=p-1;v<m;v+=c){const g=ba(this,t,mr,l,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){const v=ba(this,t,mr,l,p-1,u,p-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ba(i,t,e,n,s,r,a){const o=i.geometry.attributes.position;if(Ja.fromBufferAttribute(o,s),Qa.fromBufferAttribute(o,r),e.distanceSqToSegment(Ja,Qa,jo,Zh)>n)return;jo.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(jo);if(!(c<t.near||c>t.far))return{distance:c,point:Zh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Kh=new F,Jh=new F;class Yp extends qp{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Kh.fromBufferAttribute(e,s),Jh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Kh.distanceTo(Jh);t.setAttribute("lineDistance",new ne(n,1))}else Zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class oo extends Si{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Qh=new ge,rc=new Pc,wa=new ds,Ea=new F;class Dc extends Re{constructor(t=new be,e=new oo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(s),wa.radius+=r,t.ray.intersectsSphere(wa)===!1)return;Qh.copy(s).invert(),rc.copy(t.ray).applyMatrix4(Qh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let p=f,v=u;p<v;p++){const m=c.getX(p);Ea.fromBufferAttribute(d,m),jh(Ea,m,l,s,t,e,this)}}else{const f=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let p=f,v=u;p<v;p++)Ea.fromBufferAttribute(d,p),jh(Ea,p,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function jh(i,t,e,n,s,r,a){const o=rc.distanceSqToPoint(i);if(o<e){const l=new F;rc.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class $u extends dn{constructor(t=[],e=$s,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Nc extends dn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ys extends dn{constructor(t,e,n=ri,s,r,a,o=sn,l=sn,c,h=ki,d=1){if(h!==ki&&h!==Ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:d};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class qu extends Ys{constructor(t,e=ri,n=$s,s,r,a=sn,o=sn,l,c=ki){const h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Yu extends dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ae extends be{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let f=0,u=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(d,2));function p(v,m,g,x,y,_,S,b,M,w,C){const T=_/M,L=S/w,k=_/2,B=S/2,P=b/2,G=M+1,W=w+1;let z=0,at=0;const $=new F;for(let et=0;et<W;et++){const rt=et*L-B;for(let Rt=0;Rt<G;Rt++){const qt=Rt*T-k;$[v]=qt*x,$[m]=rt*y,$[g]=P,c.push($.x,$.y,$.z),$[v]=0,$[m]=0,$[g]=b>0?1:-1,h.push($.x,$.y,$.z),d.push(Rt/M),d.push(1-et/w),z+=1}}for(let et=0;et<w;et++)for(let rt=0;rt<M;rt++){const Rt=f+rt+G*et,qt=f+rt+G*(et+1),J=f+(rt+1)+G*(et+1),ft=f+(rt+1)+G*et;l.push(Rt,qt,ft),l.push(qt,J,ft),at+=6}o.addGroup(u,at,C),u+=at,f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ae(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Gn extends be{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,f=e,u=2*d+f,p=n*2+r,v=s+1,m=new F,g=new F;for(let x=0;x<=p;x++){let y=0,_=0,S=0,b=0;if(x<=n){const C=x/n,T=C*Math.PI/2;_=-h-t*Math.cos(T),S=t*Math.sin(T),b=-t*Math.cos(T),y=C*d}else if(x<=n+r){const C=(x-n)/r;_=-h+C*e,S=t,b=0,y=d+C*f}else{const C=(x-n-r)/n,T=C*Math.PI/2;_=h+t*Math.sin(T),S=t*Math.cos(T),b=t*Math.sin(T),y=d+f+C*d}const M=Math.max(0,Math.min(1,y/u));let w=0;x===0?w=.5/s:x===p&&(w=-.5/s);for(let C=0;C<=s;C++){const T=C/s,L=T*Math.PI*2,k=Math.sin(L),B=Math.cos(L);g.x=-S*B,g.y=_,g.z=S*k,o.push(g.x,g.y,g.z),m.set(-S*B,b,S*k),m.normalize(),l.push(m.x,m.y,m.z),c.push(T+w,M)}if(x>0){const C=(x-1)*v;for(let T=0;T<s;T++){const L=C+T,k=C+T+1,B=x*v+T,P=x*v+T+1;a.push(L,k,B),a.push(k,P,B)}}}this.setIndex(a),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gn(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Tn extends be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new F,h=new bt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){const u=n+d/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(o,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ze extends be{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],f=[],u=[];let p=0;const v=[],m=n/2;let g=0;x(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ne(d,3)),this.setAttribute("normal",new ne(f,3)),this.setAttribute("uv",new ne(u,2));function x(){const _=new F,S=new F;let b=0;const M=(e-t)/n;for(let w=0;w<=r;w++){const C=[],T=w/r,L=T*(e-t)+t;for(let k=0;k<=s;k++){const B=k/s,P=B*l+o,G=Math.sin(P),W=Math.cos(P);S.x=L*G,S.y=-T*n+m,S.z=L*W,d.push(S.x,S.y,S.z),_.set(G,M,W).normalize(),f.push(_.x,_.y,_.z),u.push(B,1-T),C.push(p++)}v.push(C)}for(let w=0;w<s;w++)for(let C=0;C<r;C++){const T=v[C][w],L=v[C+1][w],k=v[C+1][w+1],B=v[C][w+1];(t>0||C!==0)&&(h.push(T,L,B),b+=3),(e>0||C!==r-1)&&(h.push(L,k,B),b+=3)}c.addGroup(g,b,0),g+=b}function y(_){const S=p,b=new bt,M=new F;let w=0;const C=_===!0?t:e,T=_===!0?1:-1;for(let k=1;k<=s;k++)d.push(0,m*T,0),f.push(0,T,0),u.push(.5,.5),p++;const L=p;for(let k=0;k<=s;k++){const P=k/s*l+o,G=Math.cos(P),W=Math.sin(P);M.x=C*W,M.y=m*T,M.z=C*G,d.push(M.x,M.y,M.z),f.push(0,T,0),b.x=G*.5+.5,b.y=W*.5*T+.5,u.push(b.x,b.y),p++}for(let k=0;k<s;k++){const B=S+k,P=L+k;_===!0?h.push(P,P+1,B):h.push(P+1,P,B),w+=3}c.addGroup(g,w,_===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ze(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ve extends ze{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Ve(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class $r extends be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const y=new F,_=new F,S=new F;for(let b=0;b<e.length;b+=3)u(e[b+0],y),u(e[b+1],_),u(e[b+2],S),l(y,_,S,x)}function l(x,y,_,S){const b=S+1,M=[];for(let w=0;w<=b;w++){M[w]=[];const C=x.clone().lerp(_,w/b),T=y.clone().lerp(_,w/b),L=b-w;for(let k=0;k<=L;k++)k===0&&w===b?M[w][k]=C:M[w][k]=C.clone().lerp(T,k/L)}for(let w=0;w<b;w++)for(let C=0;C<2*(b-w)-1;C++){const T=Math.floor(C/2);C%2===0?(f(M[w][T+1]),f(M[w+1][T]),f(M[w][T])):(f(M[w][T+1]),f(M[w+1][T+1]),f(M[w+1][T]))}}function c(x){const y=new F;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(x),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){const x=new F;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];const _=m(x)/2/Math.PI+.5,S=g(x)/Math.PI+.5;a.push(_,1-S)}p(),d()}function d(){for(let x=0;x<a.length;x+=6){const y=a[x+0],_=a[x+2],S=a[x+4],b=Math.max(y,_,S),M=Math.min(y,_,S);b>.9&&M<.1&&(y<.2&&(a[x+0]+=1),_<.2&&(a[x+2]+=1),S<.2&&(a[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function u(x,y){const _=x*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function p(){const x=new F,y=new F,_=new F,S=new F,b=new bt,M=new bt,w=new bt;for(let C=0,T=0;C<r.length;C+=9,T+=6){x.set(r[C+0],r[C+1],r[C+2]),y.set(r[C+3],r[C+4],r[C+5]),_.set(r[C+6],r[C+7],r[C+8]),b.set(a[T+0],a[T+1]),M.set(a[T+2],a[T+3]),w.set(a[T+4],a[T+5]),S.copy(x).add(y).add(_).divideScalar(3);const L=m(S);v(b,T+0,x,L),v(M,T+2,y,L),v(w,T+4,_,L)}}function v(x,y,_,S){S<0&&x.x===1&&(a[y]=x.x-1),_.x===0&&_.z===0&&(a[y]=S/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $r(t.vertices,t.indices,t.radius,t.detail)}}class lo extends $r{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new lo(t.radius,t.detail)}}class li{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],f=n[s+1]-h,u=(a-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new bt:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new F,s=[],r=[],a=[],o=new F,l=new ge;for(let u=0;u<=t;u++){const p=u/t;s[u]=this.getTangentAt(p,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(ue(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,p))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(ue(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],u*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Uc extends li{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new bt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Zp extends Uc{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Fc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,u*=h,s(a,o,f,u)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const td=new F,ed=new F,tl=new Fc,el=new Fc,nl=new Fc;class Zu extends li{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ed.subVectors(s[0],s[1]).add(s[0]),c=ed);const d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(td.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=td),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(d),u),v=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),tl.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,p,v,m),el.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,p,v,m),nl.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(tl.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),el.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),nl.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(tl.calc(l),el.calc(l),nl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function nd(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Kp(i,t){const e=1-i;return e*e*t}function Jp(i,t){return 2*(1-i)*i*t}function Qp(i,t){return i*i*t}function br(i,t,e,n){return Kp(i,t)+Jp(i,e)+Qp(i,n)}function jp(i,t){const e=1-i;return e*e*e*t}function tm(i,t){const e=1-i;return 3*e*e*i*t}function em(i,t){return 3*(1-i)*i*i*t}function nm(i,t){return i*i*i*t}function wr(i,t,e,n,s){return jp(i,t)+tm(i,e)+em(i,n)+nm(i,s)}class Ku extends li{constructor(t=new bt,e=new bt,n=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new bt){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(wr(t,s.x,r.x,a.x,o.x),wr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class im extends li{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(wr(t,s.x,r.x,a.x,o.x),wr(t,s.y,r.y,a.y,o.y),wr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ju extends li{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class sm extends li{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qu extends li{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(br(t,s.x,r.x,a.x),br(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class rm extends li{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(br(t,s.x,r.x,a.x),br(t,s.y,r.y,a.y),br(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ju extends li{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(nd(o,l.x,c.x,h.x,d.x),nd(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new bt().fromArray(s))}return this}}var id=Object.freeze({__proto__:null,ArcCurve:Zp,CatmullRomCurve3:Zu,CubicBezierCurve:Ku,CubicBezierCurve3:im,EllipseCurve:Uc,LineCurve:Ju,LineCurve3:sm,QuadraticBezierCurve:Qu,QuadraticBezierCurve3:rm,SplineCurve:ju});class am extends li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new id[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new id[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class sd extends am{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Ju(this.currentPoint.clone(),new bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Qu(this.currentPoint.clone(),new bt(t,e),new bt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new Ku(this.currentPoint.clone(),new bt(t,e),new bt(n,s),new bt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new ju(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new Uc(t,e,n,s,r,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class tf extends sd{constructor(t){super(t),this.uuid=Bi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new sd().fromJSON(s))}return this}}function om(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=ef(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=um(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let f=e;f<s;f+=e){const u=i[f],p=i[f+1];u<o&&(o=u),p<l&&(l=p),u>h&&(h=u),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return zr(r,a,e,o,l,c,0),a}function ef(i,t,e,n,s){let r;if(s===bm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=rd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=rd(a/n|0,i[a],i[a+1],r);return r&&Zs(r,r.next)&&(Gr(r),r=r.next),r}function ss(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Zs(e,e.next)||Oe(e.prev,e,e.next)===0)){if(Gr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function zr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&xm(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?cm(i,n,s,r):lm(i)){t.push(l.i,i.i,c.i),Gr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=hm(ss(i),t),zr(i,t,e,n,s,r,2)):a===2&&dm(i,t,e,n,s,r):zr(ss(i),t,e,n,s,r,1);break}}}function lm(i){const t=i.prev,e=i,n=i.next;if(Oe(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),f=Math.max(s,r,a),u=Math.max(o,l,c);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=d&&p.y<=u&&_r(s,o,r,l,a,c,p.x,p.y)&&Oe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function cm(i,t,e,n){const s=i.prev,r=i,a=i.next;if(Oe(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,f=a.y,u=Math.min(o,l,c),p=Math.min(h,d,f),v=Math.max(o,l,c),m=Math.max(h,d,f),g=ac(u,p,t,e,n),x=ac(v,m,t,e,n);let y=i.prevZ,_=i.nextZ;for(;y&&y.z>=g&&_&&_.z<=x;){if(y.x>=u&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&_r(o,h,l,d,c,f,y.x,y.y)&&Oe(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=u&&_.x<=v&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&_r(o,h,l,d,c,f,_.x,_.y)&&Oe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=g;){if(y.x>=u&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&_r(o,h,l,d,c,f,y.x,y.y)&&Oe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=x;){if(_.x>=u&&_.x<=v&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&_r(o,h,l,d,c,f,_.x,_.y)&&Oe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function hm(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Zs(n,s)&&sf(n,e,e.next,s)&&Br(n,s)&&Br(s,n)&&(t.push(n.i,e.i,s.i),Gr(e),Gr(e.next),e=i=s),e=e.next}while(e!==i);return ss(e)}function dm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Mm(a,o)){let l=rf(a,o);a=ss(a,a.next),l=ss(l,l.next),zr(a,t,e,n,s,r,0),zr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function um(i,t,e,n){const s=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=ef(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(_m(c))}s.sort(fm);for(let r=0;r<s.length;r++)e=pm(s[r],e);return e}function fm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function pm(i,t){const e=mm(i,t);if(!e)return t;const n=rf(e,i);return ss(n,n.next),ss(e,e.next)}function mm(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,a;if(Zs(i,e))return e;do{if(Zs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&nf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const d=Math.abs(s-e.y)/(n-e.x);Br(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&gm(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function gm(i,t){return Oe(i.prev,i,t.prev)<0&&Oe(t.next,i,i.next)<0}function xm(i,t,e,n){let s=i;do s.z===0&&(s.z=ac(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,vm(s)}function vm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function ac(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function _m(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function nf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function _r(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&nf(i,t,e,n,s,r,a,o)}function Mm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ym(i,t)&&(Br(i,t)&&Br(t,i)&&Sm(i,t)&&(Oe(i.prev,i,t.prev)||Oe(i,t.prev,t))||Zs(i,t)&&Oe(i.prev,i,i.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Zs(i,t){return i.x===t.x&&i.y===t.y}function sf(i,t,e,n){const s=Ta(Oe(i,t,e)),r=Ta(Oe(i,t,n)),a=Ta(Oe(e,n,i)),o=Ta(Oe(e,n,t));return!!(s!==r&&a!==o||s===0&&Aa(i,e,t)||r===0&&Aa(i,n,t)||a===0&&Aa(e,i,n)||o===0&&Aa(e,t,n))}function Aa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ta(i){return i>0?1:i<0?-1:0}function ym(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&sf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Br(i,t){return Oe(i.prev,i,i.next)<0?Oe(i,t,i.next)>=0&&Oe(i,i.prev,t)>=0:Oe(i,t,i.prev)<0||Oe(i,i.next,t)<0}function Sm(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function rf(i,t){const e=oc(i.i,i.x,i.y),n=oc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function rd(i,t,e,n){const s=oc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Gr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function oc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class wm{static triangulate(t,e,n=2){return om(t,e,n)}}class Er{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Er.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];ad(t),od(n,t);let a=t.length;e.forEach(ad);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,od(n,e[l]);const o=wm.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function ad(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function od(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Ks extends $r{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ks(t.radius,t.detail)}}class Hn extends $r{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Hn(t.radius,t.detail)}}class un extends be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,f=e/l,u=[],p=[],v=[],m=[];for(let g=0;g<h;g++){const x=g*f-a;for(let y=0;y<c;y++){const _=y*d-r;p.push(_,-x,0),v.push(0,0,1),m.push(y/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){const y=x+c*g,_=x+c*(g+1),S=x+1+c*(g+1),b=x+1+c*g;u.push(y,_,b),u.push(_,S,b)}this.setIndex(u),this.setAttribute("position",new ne(p,3)),this.setAttribute("normal",new ne(v,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new un(t.width,t.height,t.widthSegments,t.heightSegments)}}class qr extends be{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let d=t;const f=(e-t)/s,u=new F,p=new bt;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const g=r+m/n*a;u.x=d*Math.cos(g),u.y=d*Math.sin(g),l.push(u.x,u.y,u.z),c.push(0,0,1),p.x=(u.x/e+1)/2,p.y=(u.y/e+1)/2,h.push(p.x,p.y)}d+=f}for(let v=0;v<s;v++){const m=v*(n+1);for(let g=0;g<n;g++){const x=g+m,y=x,_=x+n+1,S=x+n+2,b=x+1;o.push(y,_,b),o.push(_,S,b)}}this.setIndex(o),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class kc extends be{constructor(t=new tf([new bt(0,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],a=[];let o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ne(s,3)),this.setAttribute("normal",new ne(r,3)),this.setAttribute("uv",new ne(a,2));function c(h){const d=s.length/3,f=h.extractPoints(e);let u=f.shape;const p=f.holes;Er.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,g=p.length;m<g;m++){const x=p[m];Er.isClockWise(x)===!0&&(p[m]=x.reverse())}const v=Er.triangulateShape(u,p);for(let m=0,g=p.length;m<g;m++){const x=p[m];u=u.concat(x)}for(let m=0,g=u.length;m<g;m++){const x=u[m];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let m=0,g=v.length;m<g;m++){const x=v[m],y=x[0]+d,_=x[1]+d,S=x[2]+d;n.push(y,_,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Em(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}return new kc(n,t.curveSegments)}}function Em(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class ee extends be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new F,f=new F,u=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){const x=[],y=g/n,_=a+y*o,S=t*Math.cos(_),b=Math.sqrt(t*t-S*S);let M=0;g===0&&a===0?M=.5/e:g===n&&l===Math.PI&&(M=-.5/e);for(let w=0;w<=e;w++){const C=w/e,T=s+C*r;d.x=-b*Math.cos(T),d.y=S,d.z=b*Math.sin(T),p.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),m.push(C+M,1-y),x.push(c++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<e;x++){const y=h[g][x+1],_=h[g][x],S=h[g+1][x],b=h[g+1][x+1];(g!==0||a>0)&&u.push(y,_,b),(g!==n-1||l<Math.PI)&&u.push(_,S,b)}this.setIndex(u),this.setAttribute("position",new ne(p,3)),this.setAttribute("normal",new ne(v,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ee(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class He extends be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],h=[],d=[],f=new F,u=new F,p=new F;for(let v=0;v<=n;v++){const m=a+v/n*o;for(let g=0;g<=s;g++){const x=g/s*r;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),c.push(u.x,u.y,u.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),p.subVectors(u,f).normalize(),h.push(p.x,p.y,p.z),d.push(g/s),d.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){const g=(s+1)*v+m-1,x=(s+1)*(v-1)+m-1,y=(s+1)*(v-1)+m,_=(s+1)*v+m;l.push(g,x,_),l.push(x,y,_)}this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new He(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function Js(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(ld(s))s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ld(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function mn(i){const t={};for(let e=0;e<i.length;e++){const n=Js(i[e]);for(const s in n)t[s]=n[s]}return t}function ld(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Am(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function af(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}const Tm={clone:Js,merge:mn};var Cm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class rs extends Si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cm,this.fragmentShader=Rm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Js(t.uniforms),this.uniformsGroups=Am(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ot().setHex(s.value);break;case"v2":this.uniforms[n].value=new bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ke().fromArray(s.value);break;case"m3":this.uniforms[n].value=new jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Pm extends rs{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Gt extends Si{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xa,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class _n extends Si{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ot(16777215),this.specular=new Ot(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xa,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=Mc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Lm extends Si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Im extends Si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class of extends Re{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Dm extends of{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const il=new ge,cd=new F,hd=new F;class Nm{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Or,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;cd.setFromMatrixPosition(t.matrixWorld),e.position.copy(cd),hd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){il.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(il,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===kr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(il)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ca=new F,Ra=new cs,Jn=new F;class lf extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ca,Ra,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ca,Ra,Jn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Ca,Ra,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ca,Ra,Jn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Pi=new F,dd=new bt,ud=new bt;class Bn extends lf{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ic*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Po*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ic*2*Math.atan(Math.tan(Po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z)}getViewSize(t,e){return this.getViewBounds(t,dd,ud),e.subVectors(ud,dd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Po*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class cf extends lf{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Um extends Nm{constructor(){super(new cf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class fd extends of{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new Um}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Is=-90,Ds=1;class lc extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Bn(Is,Ds,t,e);s.layers=this.layers,this.add(s);const r=new Bn(Is,Ds,t,e);r.layers=this.layers,this.add(r);const a=new Bn(Is,Ds,t,e);a.layers=this.layers,this.add(a);const o=new Bn(Is,Ds,t,e);o.layers=this.layers,this.add(o);const l=new Bn(Is,Ds,t,e);l.layers=this.layers,this.add(l);const c=new Bn(Is,Ds,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Fm extends Bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function pd(i,t,e,n){const s=km(n);switch(e){case Pu:return i*t;case wc:return i*t/s.components*s.byteLength;case Ec:return i*t/s.components*s.byteLength;case is:return i*t*2/s.components*s.byteLength;case Ac:return i*t*2/s.components*s.byteLength;case Lu:return i*t*3/s.components*s.byteLength;case $n:return i*t*4/s.components*s.byteLength;case Tc:return i*t*4/s.components*s.byteLength;case ka:case Oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case za:case Ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cl:case Pl:return Math.max(i,16)*Math.max(t,8)/4;case Tl:case Rl:return Math.max(i,8)*Math.max(t,8)/2;case Ll:case Il:case Nl:case Ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Dl:case Va:case Fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case zl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case $l:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ql:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Zl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Kl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Jl:case Ql:case jl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case tc:case ec:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Wa:case nc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function km(i){switch(i){case Cn:case Au:return{byteLength:1,components:1};case Fr:case Tu:case ai:return{byteLength:2,components:1};case Sc:case bc:return{byteLength:2,components:4};case ri:case yc:case Xn:return{byteLength:4,components:1};case Cu:case Ru:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_c}}));typeof window!="undefined"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_c);function hf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Om(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((u,p)=>u.start-p.start);let f=0;for(let u=1;u<d.length;u++){const p=d[f],v=d[u];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,d[f]=v)}d.length=f+1;for(let u=0,p=d.length;u<p;u++){const v=d[u];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var zm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bm=`#ifdef USE_ALPHAHASH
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
#endif`,Gm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xm=`#ifdef USE_AOMAP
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
#endif`,$m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qm=`#ifdef USE_BATCHING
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
#endif`,Ym=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Km=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qm=`#ifdef USE_IRIDESCENCE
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
#endif`,jm=`#ifdef USE_BUMPMAP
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
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lg=`#define PI 3.141592653589793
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
} // validated`,cg=`vec3 transformedNormal = objectNormal;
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
#endif`,hg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ug=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pg="gl_FragColor = linearToOutputTexel( gl_FragColor );",mg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gg=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mg=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Eg=`#ifdef USE_GRADIENTMAP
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
}`,Ag=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Lg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ug=`PhysicalMaterial material;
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
#endif`,Fg=`uniform sampler2D dfgLUT;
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
}`,kg=`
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
#endif`,Og=`#if defined( RE_IndirectDiffuse )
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
#endif`,zg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$g=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yg=`#if defined( USE_POINTS_UV )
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
#endif`,Zg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qg=`#if defined( USE_MORPHCOLORS )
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
#endif`,jg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tx=`#ifdef USE_MORPHTARGETS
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
#endif`,ex=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ix=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ax=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ox=`#ifdef USE_NORMALMAP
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
#endif`,lx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ux=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,px=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_x=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bx=`float getShadowMask() {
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
}`,wx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ex=`#ifdef USE_SKINNING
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
#endif`,Ax=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tx=`#ifdef USE_SKINNING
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
#endif`,Cx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Px=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ix=`#ifdef USE_TRANSMISSION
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
#endif`,Dx=`#ifdef USE_TRANSMISSION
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
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ox=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zx=`uniform sampler2D t2D;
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
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gx=`uniform float backgroundBlurriness;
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
}`,Hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wx=`#include <common>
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
}`,Xx=`#if DEPTH_PACKING == 3200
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
}`,$x=`#define DISTANCE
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
}`,qx=`#define DISTANCE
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
}`,Yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kx=`uniform float scale;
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
}`,Jx=`uniform vec3 diffuse;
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
}`,Qx=`#include <common>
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
}`,jx=`uniform vec3 diffuse;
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
}`,tv=`#define LAMBERT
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
}`,ev=`#define LAMBERT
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
}`,nv=`#define MATCAP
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
}`,iv=`#define MATCAP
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
}`,sv=`#define NORMAL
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
}`,rv=`#define NORMAL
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
}`,av=`#define PHONG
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
}`,ov=`#define PHONG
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
}`,lv=`#define STANDARD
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
}`,cv=`#define STANDARD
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
}`,hv=`#define TOON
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
}`,dv=`#define TOON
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
}`,uv=`uniform float size;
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
}`,fv=`uniform vec3 diffuse;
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
}`,pv=`#include <common>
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
}`,mv=`uniform vec3 color;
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
}`,gv=`uniform float rotation;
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
}`,xv=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:zm,alphahash_pars_fragment:Bm,alphamap_fragment:Gm,alphamap_pars_fragment:Hm,alphatest_fragment:Vm,alphatest_pars_fragment:Wm,aomap_fragment:Xm,aomap_pars_fragment:$m,batching_pars_vertex:qm,batching_vertex:Ym,begin_vertex:Zm,beginnormal_vertex:Km,bsdfs:Jm,iridescence_fragment:Qm,bumpmap_pars_fragment:jm,clipping_planes_fragment:tg,clipping_planes_pars_fragment:eg,clipping_planes_pars_vertex:ng,clipping_planes_vertex:ig,color_fragment:sg,color_pars_fragment:rg,color_pars_vertex:ag,color_vertex:og,common:lg,defaultnormal_vertex:cg,displacementmap_pars_vertex:hg,displacementmap_vertex:dg,emissivemap_fragment:ug,emissivemap_pars_fragment:fg,colorspace_fragment:pg,colorspace_pars_fragment:mg,envmap_fragment:gg,envmap_common_pars_fragment:xg,envmap_pars_fragment:vg,envmap_pars_vertex:_g,envmap_physical_pars_fragment:Pg,envmap_vertex:Mg,fog_vertex:yg,fog_pars_vertex:Sg,fog_fragment:bg,fog_pars_fragment:wg,gradientmap_pars_fragment:Eg,lightmap_pars_fragment:Ag,lights_lambert_fragment:Tg,lights_lambert_pars_fragment:Cg,lights_pars_begin:Rg,lights_toon_fragment:Lg,lights_toon_pars_fragment:Ig,lights_phong_fragment:Dg,lights_phong_pars_fragment:Ng,lights_physical_fragment:Ug,lights_physical_pars_fragment:Fg,lights_fragment_begin:kg,lights_fragment_maps:Og,lights_fragment_end:zg,lightprobes_pars_fragment:Bg,logdepthbuf_fragment:Gg,logdepthbuf_pars_fragment:Hg,logdepthbuf_pars_vertex:Vg,logdepthbuf_vertex:Wg,map_fragment:Xg,map_pars_fragment:$g,map_particle_fragment:qg,map_particle_pars_fragment:Yg,metalnessmap_fragment:Zg,metalnessmap_pars_fragment:Kg,morphinstance_vertex:Jg,morphcolor_vertex:Qg,morphnormal_vertex:jg,morphtarget_pars_vertex:tx,morphtarget_vertex:ex,normal_fragment_begin:nx,normal_fragment_maps:ix,normal_pars_fragment:sx,normal_pars_vertex:rx,normal_vertex:ax,normalmap_pars_fragment:ox,clearcoat_normal_fragment_begin:lx,clearcoat_normal_fragment_maps:cx,clearcoat_pars_fragment:hx,iridescence_pars_fragment:dx,opaque_fragment:ux,packing:fx,premultiplied_alpha_fragment:px,project_vertex:mx,dithering_fragment:gx,dithering_pars_fragment:xx,roughnessmap_fragment:vx,roughnessmap_pars_fragment:_x,shadowmap_pars_fragment:Mx,shadowmap_pars_vertex:yx,shadowmap_vertex:Sx,shadowmask_pars_fragment:bx,skinbase_vertex:wx,skinning_pars_vertex:Ex,skinning_vertex:Ax,skinnormal_vertex:Tx,specularmap_fragment:Cx,specularmap_pars_fragment:Rx,tonemapping_fragment:Px,tonemapping_pars_fragment:Lx,transmission_fragment:Ix,transmission_pars_fragment:Dx,uv_pars_fragment:Nx,uv_pars_vertex:Ux,uv_vertex:Fx,worldpos_vertex:kx,background_vert:Ox,background_frag:zx,backgroundCube_vert:Bx,backgroundCube_frag:Gx,cube_vert:Hx,cube_frag:Vx,depth_vert:Wx,depth_frag:Xx,distance_vert:$x,distance_frag:qx,equirect_vert:Yx,equirect_frag:Zx,linedashed_vert:Kx,linedashed_frag:Jx,meshbasic_vert:Qx,meshbasic_frag:jx,meshlambert_vert:tv,meshlambert_frag:ev,meshmatcap_vert:nv,meshmatcap_frag:iv,meshnormal_vert:sv,meshnormal_frag:rv,meshphong_vert:av,meshphong_frag:ov,meshphysical_vert:lv,meshphysical_frag:cv,meshtoon_vert:hv,meshtoon_frag:dv,points_vert:uv,points_frag:fv,shadow_vert:pv,shadow_frag:mv,sprite_vert:gv,sprite_frag:xv},At={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},ti={basic:{uniforms:mn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:mn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Ot(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:mn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:mn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:mn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Ot(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:mn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:mn([At.points,At.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:mn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:mn([At.common,At.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:mn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:mn([At.sprite,At.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:mn([At.common,At.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:mn([At.lights,At.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};ti.physical={uniforms:mn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};const Pa={r:0,b:0,g:0},vv=new ge,df=new jt;df.set(-1,0,0,0,1,0,0,0,1);function _v(i,t,e,n,s,r){const a=new Ot(0);let o=s===!0?0:1,l,c,h=null,d=0,f=null;function u(x){let y=x.isScene===!0?x.background:null;if(y&&y.isTexture){const _=x.backgroundBlurriness>0;y=t.get(y,_)}return y}function p(x){let y=!1;const _=u(x);_===null?m(a,o):_&&_.isColor&&(m(_,1),y=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(x,y){const _=u(y);_&&_.isCubeTexture?(c===void 0&&(c=new N(new Ae(1,1,1),new rs({name:"BackgroundCubeMaterial",uniforms:Js(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,b,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(vv.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(df),c.material.toneMapped=me.getTransfer(_.colorSpace)!==Ee,(h!==_||d!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new N(new un(2,2),new rs({name:"BackgroundMaterial",uniforms:Js(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=me.getTransfer(_.colorSpace)!==Ee,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,f=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,y){x.getRGB(Pa,af(i)),e.buffers.color.setClear(Pa.r,Pa.g,Pa.b,y,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),o=y,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:p,addToRenderList:v,dispose:g}}function Mv(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(L,k,B,P,G){let W=!1;const z=d(L,P,B,k);r!==z&&(r=z,c(r.object)),W=u(L,P,B,G),W&&p(L,P,B,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,_(L,k,B,P),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function d(L,k,B,P){const G=P.wireframe===!0;let W=n[k.id];W===void 0&&(W={},n[k.id]=W);const z=L.isInstancedMesh===!0?L.id:0;let at=W[z];at===void 0&&(at={},W[z]=at);let $=at[B.id];$===void 0&&($={},at[B.id]=$);let et=$[G];return et===void 0&&(et=f(l()),$[G]=et),et}function f(L){const k=[],B=[],P=[];for(let G=0;G<e;G++)k[G]=0,B[G]=0,P[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:B,attributeDivisors:P,object:L,attributes:{},index:null}}function u(L,k,B,P){const G=r.attributes,W=k.attributes;let z=0;const at=B.getAttributes();for(const $ in at)if(at[$].location>=0){const rt=G[$];let Rt=W[$];if(Rt===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(Rt=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(Rt=L.instanceColor)),rt===void 0||rt.attribute!==Rt||Rt&&rt.data!==Rt.data)return!0;z++}return r.attributesNum!==z||r.index!==P}function p(L,k,B,P){const G={},W=k.attributes;let z=0;const at=B.getAttributes();for(const $ in at)if(at[$].location>=0){let rt=W[$];rt===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(rt=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(rt=L.instanceColor));const Rt={};Rt.attribute=rt,rt&&rt.data&&(Rt.data=rt.data),G[$]=Rt,z++}r.attributes=G,r.attributesNum=z,r.index=P}function v(){const L=r.newAttributes;for(let k=0,B=L.length;k<B;k++)L[k]=0}function m(L){g(L,0)}function g(L,k){const B=r.newAttributes,P=r.enabledAttributes,G=r.attributeDivisors;B[L]=1,P[L]===0&&(i.enableVertexAttribArray(L),P[L]=1),G[L]!==k&&(i.vertexAttribDivisor(L,k),G[L]=k)}function x(){const L=r.newAttributes,k=r.enabledAttributes;for(let B=0,P=k.length;B<P;B++)k[B]!==L[B]&&(i.disableVertexAttribArray(B),k[B]=0)}function y(L,k,B,P,G,W,z){z===!0?i.vertexAttribIPointer(L,k,B,G,W):i.vertexAttribPointer(L,k,B,P,G,W)}function _(L,k,B,P){v();const G=P.attributes,W=B.getAttributes(),z=k.defaultAttributeValues;for(const at in W){const $=W[at];if($.location>=0){let et=G[at];if(et===void 0&&(at==="instanceMatrix"&&L.instanceMatrix&&(et=L.instanceMatrix),at==="instanceColor"&&L.instanceColor&&(et=L.instanceColor)),et!==void 0){const rt=et.normalized,Rt=et.itemSize,qt=t.get(et);if(qt===void 0)continue;const J=qt.buffer,ft=qt.type,wt=qt.bytesPerElement,Bt=ft===i.INT||ft===i.UNSIGNED_INT||et.gpuType===yc;if(et.isInterleavedBufferAttribute){const pt=et.data,Ft=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,_e=et.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Ut=0;Ut<$.locationSize;Ut++)g($.location+Ut,pt.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Ut=0;Ut<$.locationSize;Ut++)m($.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Ut=0;Ut<$.locationSize;Ut++)y($.location+Ut,Rt/$.locationSize,ft,rt,Ft*wt,(_e+Rt/$.locationSize*Ut)*wt,Bt)}else{if(et.isInstancedBufferAttribute){for(let pt=0;pt<$.locationSize;pt++)g($.location+pt,et.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let pt=0;pt<$.locationSize;pt++)m($.location+pt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let pt=0;pt<$.locationSize;pt++)y($.location+pt,Rt/$.locationSize,ft,rt,Rt*wt,Rt/$.locationSize*pt*wt,Bt)}}else if(z!==void 0){const rt=z[at];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv($.location,rt);break;case 3:i.vertexAttrib3fv($.location,rt);break;case 4:i.vertexAttrib4fv($.location,rt);break;default:i.vertexAttrib1fv($.location,rt)}}}}x()}function S(){C();for(const L in n){const k=n[L];for(const B in k){const P=k[B];for(const G in P){const W=P[G];for(const z in W)h(W[z].object),delete W[z];delete P[G]}}delete n[L]}}function b(L){if(n[L.id]===void 0)return;const k=n[L.id];for(const B in k){const P=k[B];for(const G in P){const W=P[G];for(const z in W)h(W[z].object),delete W[z];delete P[G]}}delete n[L.id]}function M(L){for(const k in n){const B=n[k];for(const P in B){const G=B[P];if(G[L.id]===void 0)continue;const W=G[L.id];for(const z in W)h(W[z].object),delete W[z];delete G[L.id]}}}function w(L){for(const k in n){const B=n[k],P=L.isInstancedMesh===!0?L.id:0,G=B[P];if(G!==void 0){for(const W in G){const z=G[W];for(const at in z)h(z[at].object),delete z[at];delete G[W]}delete B[P],Object.keys(B).length===0&&delete n[k]}}}function C(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:M,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function yv(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Sv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(M){return!(M!==$n&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){const w=M===ai&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==Cn&&M!==Xn&&!w&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:_,maxSamples:S,samples:b}}function bv(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Di,o=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){const p=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{const x=r?0:n,y=x*4;let _=g.clippingState||null;l.value=_,_=h(p,f,y,u);for(let S=0;S!==y;++S)_[S]=e[S];g.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,p){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,p!==!0||m===null){const g=u+v*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,_=u;y!==v;++y,_+=4)a.copy(d[y]).applyMatrix4(x,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}class Oc extends si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new $u(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ae(5,5,5),r=new rs({name:"CubemapFromEquirect",uniforms:Js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:zs});r.uniforms.tEquirect.value=e;const a=new N(s,r),o=e.minFilter;return e.minFilter===ii&&(e.minFilter=cn),new lc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const md=256,wv=3,Ev=20,uf=256,ff=16,Av=3,Tv=new F,Cv=new Ot;class ja{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new lc(1,10,null),this._boxMesh=new N(new Ae(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=Tv}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Cv));const m=new lc(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(md,Sp(t))}_fromTexture(t,e){t.mapping===$s||t.mapping===Nr?this._setSize(t.image.length===0?md:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=gd(t,!1,!1),n=Math.log2(t)-wv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=gd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===$s||t.mapping===Nr?(this._cubemapMaterial===null&&(this._cubemapMaterial=vd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Rv(),this._integrationMaterial=Pv());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ff);for(let a=0;a<=n;a++){const o=ja.lodToRoughness(a,n);if(a>n-Av)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(uf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Lv());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}}function gd(i,t,e){return new Oc(i,{minFilter:ii,generateMipmaps:t,type:ai,colorSpace:$a,depthBuffer:e})}function Yr(i,t,e){return new rs({name:i,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:Sn,blending:zs,depthTest:!1,depthWrite:!1})}function Rv(){return Yr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${uf}u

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
	`)}function Pv(){return Yr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ff}},`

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
	`)}function Lv(){return Yr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ev}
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
	`)}function xd(){return Yr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vd(){return Yr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Iv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,u=!1){return f==null?null:u?a(f):r(f)}function r(f){if(f&&f.isTexture){const u=f.mapping;if(u===Ao||u===To)if(t.has(f)){const p=t.get(f).texture;return o(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const v=new Oc(p.height);return v.fromEquirectangularTexture(i,f),t.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const u=f.mapping,p=u===Ao||u===To,v=u===$s||u===Nr;if(p||v){let m=e.get(f);const g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new ja(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{const x=f.image;return p&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new ja(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,u){return u===Ao?f.mapping=$s:u===To&&(f.mapping=Nr),f}function l(f){let u=0;const p=6;for(let v=0;v<p;v++)f[v]!==void 0&&u++;return u===p}function c(f){const u=f.target;u.removeEventListener("dispose",c);const p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(f){const u=f.target;u.removeEventListener("dispose",h);const p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Dv(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ga("WebGLRenderer: "+n+" extension not supported."),s}}}function Nv(i,t,e,n){const s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(const m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);const v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(p){const v=p.attributes;for(const m in v)t.update(v[m],i.ARRAY_BUFFER)}function d(p){const v=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const x=v!==null?v.array.length:m.array.length/3-1,y=m.count>=65535?Vu:Hu,_=new y(Math.ceil(x/3)*6,1),S=_.array;if(v!==null){const M=v.array;g=v.version;for(let w=0,C=0;w<x;w+=3){const T=M[w+0],L=M[w+1],k=M[w+2];S[C++]=T,S[C++]=L,S[C++]=L,S[C++]=k,S[C++]=k,S[C++]=T}}else{g=m.version;for(let M=0,w=0;M<x;M+=3){const C=M+0,T=M+1,L=M+2;S[w++]=C,S[w++]=T,S[w++]=T,S[w++]=L,S[w++]=L,S[w++]=C}}_.version=g;const b=r.get(p);b&&t.remove(b),r.set(p,_)}function f(p){const v=r.get(p);if(v){const m=p.index;m!==null&&v.version<m.version&&d(p)}else d(p);return r.get(p)}function u(){for(const p in s){const v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function Uv(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,u){u!==0&&(i.drawElementsInstanced(n,f,r,d*a,u),e.update(f,n,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,u);let v=0;for(let m=0;m<u;m++)v+=f[m];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Fv(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ve("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function kv(i,t,e){const n=new WeakMap,s=new ke;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==d){let C=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();const u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let y=0;u===!0&&(y=1),p===!0&&(y=2),v===!0&&(y=3);let _=o.attributes.position.count*y,S=1;_>t.maxTextureSize&&(S=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const b=new Float32Array(_*S*4*d),M=new zu(b,_,S,d);M.type=Xn,M.needsUpdate=!0;const w=y*4;for(let T=0;T<d;T++){const L=m[T],k=g[T],B=x[T],P=_*S*4*T;for(let G=0;G<L.count;G++){const W=G*w;u===!0&&(s.fromBufferAttribute(L,G),b[P+W+0]=s.x,b[P+W+1]=s.y,b[P+W+2]=s.z,b[P+W+3]=0),p===!0&&(s.fromBufferAttribute(k,G),b[P+W+4]=s.x,b[P+W+5]=s.y,b[P+W+6]=s.z,b[P+W+7]=0),v===!0&&(s.fromBufferAttribute(B,G),b[P+W+8]=s.x,b[P+W+9]=s.y,b[P+W+10]=s.z,b[P+W+11]=B.itemSize===4?s.w:1)}}f={count:d,texture:M,size:new bt(_,S)},n.set(o,f),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let v=0;v<c.length;v++)u+=c[v];const p=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Ov(i,t,e,n,s){let r=new WeakMap;function a(c){const h=s.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const zv={[vu]:"LINEAR_TONE_MAPPING",[_u]:"REINHARD_TONE_MAPPING",[Mu]:"CINEON_TONE_MAPPING",[yu]:"ACES_FILMIC_TONE_MAPPING",[bu]:"AGX_TONE_MAPPING",[wu]:"NEUTRAL_TONE_MAPPING",[Su]:"CUSTOM_TONE_MAPPING"};function Bv(i,t,e,n,s,r){const a=new si(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new be;h.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ne([0,2,0,0,2,0],2));const d=new Pm({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new N(h,d),u=new cf(-1,1,1,-1,0,1);let p=null,v=null,m=!1,g,x=null,y=[],_=!1;this.setSize=function(S,b){a.setSize(S,b),o!==null&&o.setSize(S,b),l!==null&&l.setSize(S,b);for(let M=0;M<y.length;M++){const w=y[M];w.setSize&&w.setSize(S,b)}},this.setEffects=function(S){y=S,_=y.length>0&&y[0].isRenderPass===!0;const b=a.width,M=a.height;y.length>0&&o===null&&(o=new si(b,M,{type:ai,depthBuffer:!1,stencilBuffer:!1}),l=new si(b,M,{type:ai,depthBuffer:!1,stencilBuffer:!1}));const w=s===!0&&y.some(C=>C.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Ys(b,M),r===!0&&(c.format=Ui,c.type=qs)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let C=0;C<y.length;C++){const T=y[C];T.setSize&&T.setSize(b,M),w&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(S,b){if(m||S.toneMapping===xi&&y.length===0)return!1;if(x=b,b!==null){const M=b.width,w=b.height;(a.width!==M||a.height!==w)&&this.setSize(M,w)}return _===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=xi,!0},this.hasRenderPass=function(){return _},this.end=function(S,b){S.toneMapping=g,m=!0;let M=a,w=o;for(let C=0;C<y.length;C++){const T=y[C];T.enabled!==!1&&(T.render(S,w,M,b),T.needsSwap!==!1&&(M=w,w=w===o?l:o))}if(p!==S.outputColorSpace||v!==S.toneMapping){p=S.outputColorSpace,v=S.toneMapping,d.defines={},me.getTransfer(p)===Ee&&(d.defines.SRGB_TRANSFER="");const C=zv[v];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=M.texture,S.setRenderTarget(x),S.render(f,u),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}const pf=new dn,mf=new Ys(1,1),gf=new qu(1),xf=new zu,vf=new Cp,_f=new $u,_d=[],Md=[],yd=new Float32Array(16),Sd=new Float32Array(9),bd=new Float32Array(4);function tr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=_d[s];if(r===void 0&&(r=new Float32Array(s),_d[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function $e(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function co(i,t){let e=Md[t];e===void 0&&(e=new Int32Array(t),Md[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Gv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Hv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2fv(this.addr,t),qe(e,t)}}function Vv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;i.uniform3fv(this.addr,t),qe(e,t)}}function Wv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4fv(this.addr,t),qe(e,t)}}function Xv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if($e(e,n))return;bd.set(n),i.uniformMatrix2fv(this.addr,!1,bd),qe(e,n)}}function $v(i,t){const e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if($e(e,n))return;Sd.set(n),i.uniformMatrix3fv(this.addr,!1,Sd),qe(e,n)}}function qv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if($e(e,n))return;yd.set(n),i.uniformMatrix4fv(this.addr,!1,yd),qe(e,n)}}function Yv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Zv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2iv(this.addr,t),qe(e,t)}}function Kv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3iv(this.addr,t),qe(e,t)}}function Jv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4iv(this.addr,t),qe(e,t)}}function Qv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function jv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2uiv(this.addr,t),qe(e,t)}}function t1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3uiv(this.addr,t),qe(e,t)}}function e1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4uiv(this.addr,t),qe(e,t)}}function ho(i){return i.version===0&&(i.compareFunction=Nu,i.needsUpdate=!0),i}function n1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ho(mf):r=pf,e.setTexture2D(t||r,s)}function i1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||vf,s)}function s1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ho(gf):r=_f,e.setTextureCube(t||r,s)}function r1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||xf,s)}function a1(i){switch(i){case 5126:return Gv;case 35664:return Hv;case 35665:return Vv;case 35666:return Wv;case 35674:return Xv;case 35675:return $v;case 35676:return qv;case 5124:case 35670:return Yv;case 35667:case 35671:return Zv;case 35668:case 35672:return Kv;case 35669:case 35673:return Jv;case 5125:return Qv;case 36294:return jv;case 36295:return t1;case 36296:return e1;case 35678:case 36198:case 36298:case 36306:case 35682:return n1;case 35679:case 36299:case 36307:return i1;case 35680:case 36300:case 36308:case 36293:return s1;case 36289:case 36303:case 36311:case 36292:return r1}}function o1(i,t){i.uniform1fv(this.addr,t)}function l1(i,t){const e=tr(t,this.size,2);i.uniform2fv(this.addr,e)}function c1(i,t){const e=tr(t,this.size,3);i.uniform3fv(this.addr,e)}function h1(i,t){const e=tr(t,this.size,4);i.uniform4fv(this.addr,e)}function d1(i,t){const e=tr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function u1(i,t){const e=tr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function f1(i,t){const e=tr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function p1(i,t){i.uniform1iv(this.addr,t)}function m1(i,t){i.uniform2iv(this.addr,t)}function g1(i,t){i.uniform3iv(this.addr,t)}function x1(i,t){i.uniform4iv(this.addr,t)}function v1(i,t){i.uniform1uiv(this.addr,t)}function _1(i,t){i.uniform2uiv(this.addr,t)}function M1(i,t){i.uniform3uiv(this.addr,t)}function y1(i,t){i.uniform4uiv(this.addr,t)}function S1(i,t,e){const n=this.cache,s=t.length,r=co(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ho(mf):a=pf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function b1(i,t,e){const n=this.cache,s=t.length,r=co(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||vf,r[a])}function w1(i,t,e){const n=this.cache,s=t.length,r=co(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ho(gf):a=_f;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function E1(i,t,e){const n=this.cache,s=t.length,r=co(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||xf,r[a])}function A1(i){switch(i){case 5126:return o1;case 35664:return l1;case 35665:return c1;case 35666:return h1;case 35674:return d1;case 35675:return u1;case 35676:return f1;case 5124:case 35670:return p1;case 35667:case 35671:return m1;case 35668:case 35672:return g1;case 35669:case 35673:return x1;case 5125:return v1;case 36294:return _1;case 36295:return M1;case 36296:return y1;case 35678:case 36198:case 36298:case 36306:case 35682:return S1;case 35679:case 36299:case 36307:return b1;case 35680:case 36300:case 36308:case 36293:return w1;case 36289:case 36303:case 36311:case 36292:return E1}}class T1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=a1(e.type)}}class C1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=A1(e.type)}}class R1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const sl=/(\w+)(\])?(\[|\.)?/g;function wd(i,t){i.seq.push(t),i.map[t.id]=t}function P1(i,t,e){const n=i.name,s=n.length;for(sl.lastIndex=0;;){const r=sl.exec(n),a=sl.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){wd(e,c===void 0?new T1(o,i,t):new C1(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new R1(o),wd(e,d)),e=d}}}class Ha{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);P1(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Ed(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const L1=37297;let I1=0;function D1(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Ad=new jt;function N1(i){me._getMatrix(Ad,me.workingColorSpace,i);const t=`mat3( ${Ad.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case qa:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Td(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+D1(i.getShaderSource(t),o)}else return r}function U1(i,t){const e=N1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const F1={[vu]:"Linear",[_u]:"Reinhard",[Mu]:"Cineon",[yu]:"ACESFilmic",[bu]:"AgX",[wu]:"Neutral",[Su]:"Custom"};function k1(i,t){const e=F1[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const La=new F;function O1(){me.getLuminanceCoefficients(La);const i=La.x.toFixed(4),t=La.y.toFixed(4),e=La.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mr).join(`
`)}function B1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function G1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Mr(i){return i!==""}function Cd(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Rd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const H1=/^[ \t]*#include +<([\w\d./]+)>/gm;function cc(i){return i.replace(H1,V1)}function V1(i,t){const e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return cc(e)}const W1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pd(i){return i.replace(W1,X1)}function X1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ld(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const $1={[Fa]:"SHADOWMAP_TYPE_PCF",[vr]:"SHADOWMAP_TYPE_VSM"};function q1(i){return $1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Y1={[Nr]:"ENVMAP_MODE_REFRACTION"};function Z1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Y1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const K1={[Mc]:"ENVMAP_BLENDING_MULTIPLY",[ap]:"ENVMAP_BLENDING_MIX",[op]:"ENVMAP_BLENDING_ADD"};function J1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":K1[i.combine]||"ENVMAP_BLENDING_NONE"}function Q1(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=q1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Z1(e),d=J1(e),f=z1(e),u=B1(r),p=s.createProgram();let v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Mr).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Mr).join(`
`),m.length>0&&(m+=`
`)):(v=[Ld(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mr).join(`
`),m=[Ld(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?he.tonemapping_pars_fragment:"",e.toneMapping!==xi?k1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,U1("linearToOutputTexel",e.outputColorSpace),O1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Mr).join(`
`)),a=cc(a),a=Cd(a,e),a=Rd(a,e),o=cc(o),o=Cd(o,e),o=Rd(o,e),a=Pd(a),o=Pd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=g+v+a,y=g+m+o,_=Ed(s,s.VERTEX_SHADER,x),S=Ed(s,s.FRAGMENT_SHADER,y);s.attachShader(p,_),s.attachShader(p,S),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(T){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(p)||"",k=s.getShaderInfoLog(_)||"",B=s.getShaderInfoLog(S)||"",P=L.trim(),G=k.trim(),W=B.trim();let z=!0,at=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,_,S);else{const $=Td(s,_,"vertex"),et=Td(s,S,"fragment");ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+P+`
`+$+`
`+et)}else P!==""?Zt("WebGLProgram: Program Info Log:",P):(G===""||W==="")&&(at=!1);at&&(T.diagnostics={runnable:z,programLog:P,vertexShader:{log:G,prefix:v},fragmentShader:{log:W,prefix:m}})}s.deleteShader(_),s.deleteShader(S),M=new Ha(s,p),w=G1(s,p)}let M;this.getUniforms=function(){return M===void 0&&b(this),M};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,L1)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=I1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=S,this}let j1=0;class t_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new e_(t),e.set(t,n)),n}}class e_{constructor(t){this.id=j1++,this.code=t,this.usedTimes=0}}function n_(i){return i===is||i===Va||i===Wa}function i_(i,t,e,n,s,r){const a=new Bu,o=new t_,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,w,C,T,L,k){const B=T.fog,P=L.geometry,G=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?T.environment:null,W=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,z=t.get(M.envMap||G,W),at=f[M.type];let $=n.precision;M.precision!==null&&($=n.getMaxPrecision(M.precision),$!==M.precision&&Zt("WebGLProgram.getParameters:",M.precision,"not supported, using",$,"instead."));const et=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,rt=et!==void 0?et.length:0;let Rt=0;P.morphAttributes.position!==void 0&&(Rt=1),P.morphAttributes.normal!==void 0&&(Rt=2),P.morphAttributes.color!==void 0&&(Rt=3);let qt,J,ft,wt;if(at){const Et=ti[at];qt=Et.vertexShader,J=Et.fragmentShader}else{qt=M.vertexShader,J=M.fragmentShader;const Et=o.getVertexShaderStage(M),we=o.getFragmentShaderStage(M);o.update(M,Et,we),ft=Et.id,wt=we.id}const Bt=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Ft=L.isInstancedMesh===!0,_e=L.isBatchedMesh===!0,Ut=!!M.map,re=!!M.matcap,de=!!z,ie=de&&z.isPMREMTexture===!0,se=!!M.aoMap,Pe=!!M.lightMap,Ce=!!M.bumpMap&&M.wireframe===!1,Le=!!M.normalMap,Qe=!!M.displacementMap,Ne=!!M.emissiveMap,Z=!!M.metalnessMap,ot=!!M.roughnessMap,Lt=M.anisotropy>0,I=M.clearcoat>0,zt=M.diffuseRoughness>0,Vt=M.dispersion>0,le=M.retroreflectivity>0,dt=M.iridescence>0,Kt=M.sheen>0,Pt=M.transmission>0,Jt=Lt&&!!M.anisotropyMap,R=I&&!!M.clearcoatMap,E=I&&!!M.clearcoatNormalMap,H=I&&!!M.clearcoatRoughnessMap,lt=zt&&!!M.diffuseRoughnessMap,it=dt&&!!M.iridescenceMap,mt=dt&&!!M.iridescenceThicknessMap,Mt=Kt&&!!M.sheenColorMap,Q=Kt&&!!M.sheenRoughnessMap,tt=!!M.specularMap,xt=!!M.specularColorMap,U=!!M.specularIntensityMap,nt=Pt&&!!M.transmissionMap,K=Pt&&!!M.thicknessMap,vt=!!M.gradientMap,ut=!!M.alphaMap,gt=M.alphaTest>0,Wt=!!M.alphaHash,ce=!!M.extensions;let ht=xi;M.toneMapped&&(Bt===null||Bt.isXRRenderTarget===!0)&&(ht=i.toneMapping);const Xt=ie?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,ae={shaderID:at,shaderType:M.type,shaderName:M.name,vertexShader:qt,fragmentShader:J,defines:M.defines,customVertexShaderID:ft,customFragmentShaderID:wt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:$,batching:_e,batchingColor:_e&&L._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&L.instanceColor!==null,instancingMorph:Ft&&L.morphTexture!==null,outputColorSpace:Bt===null?i.outputColorSpace:Bt.isXRRenderTarget===!0?Bt.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Ut,matcap:re,envMap:de,envMapMode:de&&z.mapping,envMapPMREM:ie,envMapMaxLod:ie?Xt.length-1:null,envMapSize:ie?Xt[0].width:null,aoMap:se,lightMap:Pe,bumpMap:Ce,normalMap:Le,displacementMap:Qe,emissiveMap:Ne,normalMapObjectSpace:Le&&M.normalMapType===hp,normalMapTangentSpace:Le&&M.normalMapType===Xa,packedNormalMap:Le&&M.normalMapType===Xa&&n_(M.normalMap.format),metalnessMap:Z,roughnessMap:ot,anisotropy:Lt,anisotropyMap:Jt,clearcoat:I,clearcoatMap:R,clearcoatNormalMap:E,clearcoatRoughnessMap:H,diffuseRoughness:zt,diffuseRoughnessMap:lt,dispersion:Vt,retroreflection:le,iridescence:dt,iridescenceMap:it,iridescenceThicknessMap:mt,sheen:Kt,sheenColorMap:Mt,sheenRoughnessMap:Q,specularMap:tt,specularColorMap:xt,specularIntensityMap:U,transmission:Pt,transmissionMap:nt,thicknessMap:K,gradientMap:vt,opaque:M.transparent===!1&&M.blending===Sr&&M.alphaToCoverage===!1,alphaMap:ut,alphaTest:gt,alphaHash:Wt,combine:M.combine,mapUv:Ut&&u(M.map.channel),aoMapUv:se&&u(M.aoMap.channel),lightMapUv:Pe&&u(M.lightMap.channel),bumpMapUv:Ce&&u(M.bumpMap.channel),normalMapUv:Le&&u(M.normalMap.channel),displacementMapUv:Qe&&u(M.displacementMap.channel),emissiveMapUv:Ne&&u(M.emissiveMap.channel),metalnessMapUv:Z&&u(M.metalnessMap.channel),roughnessMapUv:ot&&u(M.roughnessMap.channel),anisotropyMapUv:Jt&&u(M.anisotropyMap.channel),clearcoatMapUv:R&&u(M.clearcoatMap.channel),clearcoatNormalMapUv:E&&u(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&u(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&u(M.diffuseRoughnessMap.channel),iridescenceMapUv:it&&u(M.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&u(M.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&u(M.sheenColorMap.channel),sheenRoughnessMapUv:Q&&u(M.sheenRoughnessMap.channel),specularMapUv:tt&&u(M.specularMap.channel),specularColorMapUv:xt&&u(M.specularColorMap.channel),specularIntensityMapUv:U&&u(M.specularIntensityMap.channel),transmissionMapUv:nt&&u(M.transmissionMap.channel),thicknessMapUv:K&&u(M.thicknessMap.channel),alphaMapUv:ut&&u(M.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Le||Lt),vertexNormals:!!P.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!P.attributes.uv&&(Ut||ut),fog:!!B,useFog:M.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||P.attributes.normal===void 0&&Le===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:Rt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:k.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ht,decodeVideoTexture:Ut&&M.map.isVideoTexture===!0&&me.getTransfer(M.map.colorSpace)===Ee,decodeVideoTextureEmissive:Ne&&M.emissiveMap.isVideoTexture===!0&&me.getTransfer(M.emissiveMap.colorSpace)===Ee,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ye,flipSided:M.side===Sn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ce&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&M.extensions.multiDraw===!0||_e)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ae.vertexUv1s=l.has(1),ae.vertexUv2s=l.has(2),ae.vertexUv3s=l.has(3),l.clear(),ae}function v(M){const w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(const C in M.defines)w.push(C),w.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(m(w,M),g(w,M),w.push(i.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function m(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapPMREM),M.push(w.envMapMaxLod),M.push(w.envMapSize),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.diffuseRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.numSunLights),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numSunLightShadows),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.numLightProbeGrids),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function g(M,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),M.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),M.push(a.mask)}function x(M){const w=f[M.type];let C;if(w){const T=ti[w];C=Tm.clone(T.uniforms)}else C=M.uniforms;return C}function y(M,w){let C=h.get(w);return C!==void 0?++C.usedTimes:(C=new Q1(i,w,M,s),c.push(C),h.set(w,C)),C}function _(M){if(--M.usedTimes===0){const w=c.indexOf(M);c[w]=c[c.length-1],c.pop(),h.delete(M.cacheKey),M.destroy()}}function S(M){o.remove(M)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:x,acquireProgram:y,releaseProgram:_,releaseShaderCache:S,programs:c,dispose:b}}function s_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function r_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Id(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Dd(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,p,v,m,g){let x=i[t];return x===void 0?(x={id:f.id,object:f,geometry:u,material:p,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:g},i[t]=x):(x.id=f.id,x.object=f,x.geometry=u,x.material=p,x.materialVariant=a(f),x.groupOrder=v,x.renderOrder=f.renderOrder,x.z=m,x.group=g),t++,x}function l(f,u,p,v,m,g,x){x.reversedDepth===!0&&(m=-m);const y=o(f,u,p,v,m,g);p.transmission>0?n.push(y):p.transparent===!0?s.push(y):e.push(y)}function c(f,u,p,v,m,g){const x=o(f,u,p,v,m,g);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function h(f,u){e.length>1&&e.sort(f||r_),n.length>1&&n.sort(u||Id),s.length>1&&s.sort(u||Id)}function d(){for(let f=t,u=i.length;f<u;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function a_(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Dd,i.set(n,[a])):s>=r.length?(a=new Dd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function o_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Ot};break;case"SpotLight":e={position:new F,direction:new F,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function l_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let c_=0;function h_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function d_(i){const t=new o_,e=l_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);const s=new F,r=new ge,a=new ge;function o(c){let h=0,d=0,f=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let u=0,p=0,v=0,m=0,g=0,x=0,y=0,_=0,S=0,b=0,M=0,w=0,C=0,T=0;c.sort(h_);for(let k=0,B=c.length;k<B;k++){const P=c[k],G=P.color,W=P.intensity,z=P.distance;let at=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===is?at=P.shadow.map.texture:at=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=G.r*W,d+=G.g*W,f+=G.b*W;else if(P.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(P.sh.coefficients[$],W);T++}else if(P.isSunLight){const $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const et=P.shadow,rt=e.get(P);rt.shadowIntensity=et.intensity,rt.shadowBias=et.bias,rt.shadowNormalBias=et.normalBias,rt.shadowRadius=et.radius,rt.shadowMapSize.copy(et.mapSize).multiply(et.getFrameExtents()),n.sunShadow[p]=rt,n.sunShadowMap[p]=at;const Rt=et.getViewportCount();for(let qt=0;qt<Rt;qt++)n.sunShadowMatrix[v+qt]=et.getMatrix(qt),n.sunShadowCascade[v+qt]=et._cascadeData[qt];v+=Rt,p++}n.sun[u]=$,u++}else if(P.isDirectionalLight){const $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const et=P.shadow,rt=e.get(P);rt.shadowIntensity=et.intensity,rt.shadowBias=et.bias,rt.shadowNormalBias=et.normalBias,rt.shadowRadius=et.radius,rt.shadowMapSize=et.mapSize,n.directionalShadow[m]=rt,n.directionalShadowMap[m]=at,n.directionalShadowMatrix[m]=P.shadow.matrix,S++}n.directional[m]=$,m++}else if(P.isSpotLight){const $=t.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(G).multiplyScalar(W),$.distance=z,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,n.spot[x]=$;const et=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,et.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[x]=et.matrix,P.castShadow){const rt=e.get(P);rt.shadowIntensity=et.intensity,rt.shadowBias=et.bias,rt.shadowNormalBias=et.normalBias,rt.shadowRadius=et.radius,rt.shadowMapSize=et.mapSize,n.spotShadow[x]=rt,n.spotShadowMap[x]=at,M++}x++}else if(P.isRectAreaLight){const $=t.get(P);$.color.copy(G).multiplyScalar(W),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),n.rectArea[y]=$,y++}else if(P.isPointLight){const $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),$.distance=P.distance,$.decay=P.decay,P.castShadow){const et=P.shadow,rt=e.get(P);rt.shadowIntensity=et.intensity,rt.shadowBias=et.bias,rt.shadowNormalBias=et.normalBias,rt.shadowRadius=et.radius,rt.shadowMapSize=et.mapSize,rt.shadowCameraNear=et.camera.near,rt.shadowCameraFar=et.camera.far,n.pointShadow[g]=rt,n.pointShadowMap[g]=at,n.pointShadowMatrix[g]=P.shadow.matrix,b++}n.point[g]=$,g++}else if(P.isHemisphereLight){const $=t.get(P);$.skyColor.copy(P.color).multiplyScalar(W),$.groundColor.copy(P.groundColor).multiplyScalar(W),n.hemi[_]=$,_++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const L=n.hash;(L.sunLength!==u||L.directionalLength!==m||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==y||L.hemiLength!==_||L.numSunShadows!==p||L.numDirectionalShadows!==S||L.numPointShadows!==b||L.numSpotShadows!==M||L.numSpotMaps!==w||L.numLightProbes!==T)&&(n.sun.length=u,n.directional.length=m,n.spot.length=x,n.rectArea.length=y,n.point.length=g,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+w-C,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=T,L.sunLength=u,L.directionalLength=m,L.pointLength=g,L.spotLength=x,L.rectAreaLength=y,L.hemiLength=_,L.numSunShadows=p,L.numDirectionalShadows=S,L.numPointShadows=b,L.numSpotShadows=M,L.numSpotMaps=w,L.numLightProbes=T,n.version=c_++)}function l(c,h){let d=0,f=0,u=0,p=0,v=0,m=0;const g=h.matrixWorldInverse;for(let x=0,y=c.length;x<y;x++){const _=c[x];if(_.isSunLight){const S=n.sun[d];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(g),d++}else if(_.isDirectionalLight){const S=n.directional[f];S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),f++}else if(_.isSpotLight){const S=n.spot[p];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),p++}else if(_.isRectAreaLight){const S=n.rectArea[v];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),v++}else if(_.isPointLight){const S=n.point[u];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(g),u++}else if(_.isHemisphereLight){const S=n.hemi[m];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Nd(i){const t=new d_(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function u_(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Nd(i),t.set(s,[o])):r>=a.length?(o=new Nd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const f_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,p_=`uniform sampler2D shadow_pass;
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
}`,m_=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],g_=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Ud=new ge,gr=new F,rl=new F;function x_(i,t,e){let n=new Or;const s=new bt,r=new bt,a=new ke,o=new Lm,l=new Im,c={},h=e.maxTextureSize,d={[Zn]:Sn,[Sn]:Zn,[ye]:ye},f=new rs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:f_,fragmentShader:p_}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const p=new be;p.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new N(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fa;let g=this.type;this.render=function(b,M,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===G0&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fa);const C=i.getRenderTarget(),T=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),k=i.state;k.setBlending(zs),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const B=g!==this.type;B&&M.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(G=>G.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,G=b.length;P<G;P++){const W=b[P],z=W.shadow;if(z===void 0){Zt("WebGLShadowMap:",W,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const at=z.getFrameExtents();s.multiply(at),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/at.x),s.x=r.x*at.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/at.y),s.y=r.y*at.y,z.mapSize.y=r.y));const $=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=$,z.map===null||B===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===vr){if(W.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new si(s.x,s.y,{format:is,type:ai,minFilter:cn,magFilter:cn,generateMipmaps:!1}),z.map.texture.name=W.name+".shadowMap",z.map.depthTexture=new Ys(s.x,s.y,Xn),z.map.depthTexture.name=W.name+".shadowMapDepth",z.map.depthTexture.format=ki,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=sn,z.map.depthTexture.magFilter=sn}else W.isPointLight?(z.map=new Oc(s.x),z.map.depthTexture=new qu(s.x,ri)):(z.map=new si(s.x,s.y),z.map.depthTexture=new Ys(s.x,s.y,ri)),z.map.depthTexture.name=W.name+".shadowMap",z.map.depthTexture.format=ki,this.type===Fa?(z.map.depthTexture.compareFunction=$?Du:Iu,z.map.depthTexture.minFilter=cn,z.map.depthTexture.magFilter=cn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=sn,z.map.depthTexture.magFilter=sn);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);const et=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();W.isPointLight!==!0&&z.updateMatrices(W,w);const rt=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:w.layers;for(let Rt=0;Rt<et;Rt++){const qt=z.getCamera(Rt);if(W.isPointLight){const J=z.camera,ft=z.matrix,wt=W.distance||J.far;wt!==J.far&&(J.far=wt,J.updateProjectionMatrix()),gr.setFromMatrixPosition(W.matrixWorld),J.position.copy(gr),rl.copy(J.position),rl.add(m_[Rt]),J.up.copy(g_[Rt]),J.lookAt(rl),J.updateMatrixWorld(),ft.makeTranslation(-gr.x,-gr.y,-gr.z),Ud.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Ud,J.coordinateSystem,J.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,Rt),i.clear();else{Rt===0&&(i.setRenderTarget(z.map),i.clear());const J=z.getViewport(Rt);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),k.viewport(a)}n=z.getFrustum(Rt),_(M,w,qt,W,rt,this.type)}z.isPointLightShadow!==!0&&this.type===vr&&x(z,w),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(C,T,L)};function x(b,M){const w=t.update(v);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null?b.mapPass=new si(s.x,s.y,{format:is,type:ai}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(M,null,w,f,v,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(M,null,w,u,v,null)}function y(b,M,w,C){let T=null;const L=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)T=L;else if(T=w.isPointLight===!0?l:o,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const k=T.uuid,B=M.uuid;let P=c[k];P===void 0&&(P={},c[k]=P);let G=P[B];G===void 0&&(G=T.clone(),P[B]=G,M.addEventListener("dispose",S)),T=G}if(T.visible=M.visible,T.wireframe=M.wireframe,C===vr?T.side=M.shadowSide!==null?M.shadowSide:M.side:T.side=M.shadowSide!==null?M.shadowSide:d[M.side],T.alphaMap=M.alphaMap,T.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,T.map=M.map,T.clipShadows=M.clipShadows,T.clippingPlanes=M.clippingPlanes,T.clipIntersection=M.clipIntersection,T.displacementMap=M.displacementMap,T.displacementScale=M.displacementScale,T.displacementBias=M.displacementBias,T.wireframeLinewidth=M.wireframeLinewidth,T.linewidth=M.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const k=i.properties.get(T);k.light=w}return T}function _(b,M,w,C,T,L){if(b.visible===!1)return;if(b.layers.test(T)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===vr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);const P=t.update(b),G=b.material;if(Array.isArray(G)){const W=P.groups;for(let z=0,at=W.length;z<at;z++){const $=W[z],et=G[$.materialIndex];if(et&&et.visible){const rt=y(b,et,C,L);b.onBeforeShadow(i,b,M,w,P,rt,$),i.renderBufferDirect(w,null,P,rt,b,$),b.onAfterShadow(i,b,M,w,P,rt,$)}}}else if(G.visible){const W=y(b,G,C,L);b.onBeforeShadow(i,b,M,w,P,W,null),i.renderBufferDirect(w,null,P,W,b,null),b.onAfterShadow(i,b,M,w,P,W,null)}}const B=b.children;for(let P=0,G=B.length;P<G;P++)_(B[P],M,w,C,T,L)}function S(b){b.target.removeEventListener("dispose",S);for(const w in c){const C=c[w],T=b.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}function v_(i,t){function e(){let U=!1;const nt=new ke;let K=null;const vt=new ke(0,0,0,0);return{setMask:function(ut){K!==ut&&!U&&(i.colorMask(ut,ut,ut,ut),K=ut)},setLocked:function(ut){U=ut},setClear:function(ut,gt,Wt,ce,ht){ht===!0&&(ut*=ce,gt*=ce,Wt*=ce),nt.set(ut,gt,Wt,ce),vt.equals(nt)===!1&&(i.clearColor(ut,gt,Wt,ce),vt.copy(nt))},reset:function(){U=!1,K=null,vt.set(-1,0,0,0)}}}function n(){let U=!1,nt=!1,K=null,vt=null,ut=null;return{setReversed:function(gt){if(nt!==gt){const Wt=t.get("EXT_clip_control");gt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),nt=gt;const ce=ut;ut=null,this.setClear(ce)}},getReversed:function(){return nt},setTest:function(gt){gt?pt(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(gt){K!==gt&&!U&&(i.depthMask(gt),K=gt)},setFunc:function(gt){if(nt&&(gt=Mp[gt]),vt!==gt){switch(gt){case _l:i.depthFunc(i.NEVER);break;case Ml:i.depthFunc(i.ALWAYS);break;case yl:i.depthFunc(i.LESS);break;case Dr:i.depthFunc(i.LEQUAL);break;case Sl:i.depthFunc(i.EQUAL);break;case bl:i.depthFunc(i.GEQUAL);break;case wl:i.depthFunc(i.GREATER);break;case El:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=gt}},setLocked:function(gt){U=gt},setClear:function(gt){ut!==gt&&(ut=gt,nt&&(gt=1-gt),i.clearDepth(gt))},reset:function(){U=!1,K=null,vt=null,ut=null,nt=!1}}}function s(){let U=!1,nt=null,K=null,vt=null,ut=null,gt=null,Wt=null,ce=null,ht=null;return{setTest:function(Xt){U||(Xt?pt(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(Xt){nt!==Xt&&!U&&(i.stencilMask(Xt),nt=Xt)},setFunc:function(Xt,ae,Et){(K!==Xt||vt!==ae||ut!==Et)&&(i.stencilFunc(Xt,ae,Et),K=Xt,vt=ae,ut=Et)},setOp:function(Xt,ae,Et){(gt!==Xt||Wt!==ae||ce!==Et)&&(i.stencilOp(Xt,ae,Et),gt=Xt,Wt=ae,ce=Et)},setLocked:function(Xt){U=Xt},setClear:function(Xt){ht!==Xt&&(i.clearStencil(Xt),ht=Xt)},reset:function(){U=!1,nt=null,K=null,vt=null,ut=null,gt=null,Wt=null,ce=null,ht=null}}}const r=new e,a=new n,o=new s;let l={};const c=new WeakMap;let h={},d={},f={},u=new WeakMap,p=[],v=null,m=!1,g=null,x=null,y=null,_=null,S=null,b=null,M=null,w=new Ot(0,0,0),C=0,T=!1,L=null,k=null,B=null,P=null,G=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,at=0;const $=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec($)[1]),z=at>=1):$.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),z=at>=2);let et=null,rt={};const Rt=i.getParameter(i.SCISSOR_BOX),qt=i.getParameter(i.VIEWPORT),J=new ke().fromArray(Rt),ft=new ke().fromArray(qt);function wt(U,nt,K,vt){const ut=new Uint8Array(4),gt=i.createTexture();i.bindTexture(U,gt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<K;Wt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(nt+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return gt}const Bt={};Bt[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Bt[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Bt[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Bt[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pt(i.DEPTH_TEST),a.setFunc(Dr),Ce(!1),Le(Sh),pt(i.CULL_FACE),se(zs);function pt(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Ft(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function _e(U,nt){return f[U]!==nt?(i.bindFramebuffer(U,nt),f[U]=nt,U===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=nt),U===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=nt),!0):!1}function Ut(U,nt){let K=p,vt=!1;if(U){K=u.get(nt),K===void 0&&(K=[],u.set(nt,K));const ut=U.textures;if(K.length!==ut.length||K[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,Wt=ut.length;gt<Wt;gt++)K[gt]=i.COLOR_ATTACHMENT0+gt;K.length=ut.length,vt=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,vt=!0);vt&&i.drawBuffers(K)}function re(U){return v!==U?(i.useProgram(U),v=U,!0):!1}const de={[Fs]:i.FUNC_ADD,[V0]:i.FUNC_SUBTRACT,[W0]:i.FUNC_REVERSE_SUBTRACT};de[X0]=i.MIN,de[$0]=i.MAX;const ie={[q0]:i.ZERO,[Y0]:i.ONE,[Z0]:i.SRC_COLOR,[gu]:i.SRC_ALPHA,[ep]:i.SRC_ALPHA_SATURATE,[j0]:i.DST_COLOR,[J0]:i.DST_ALPHA,[K0]:i.ONE_MINUS_SRC_COLOR,[xu]:i.ONE_MINUS_SRC_ALPHA,[tp]:i.ONE_MINUS_DST_COLOR,[Q0]:i.ONE_MINUS_DST_ALPHA,[np]:i.CONSTANT_COLOR,[ip]:i.ONE_MINUS_CONSTANT_COLOR,[sp]:i.CONSTANT_ALPHA,[rp]:i.ONE_MINUS_CONSTANT_ALPHA};function se(U,nt,K,vt,ut,gt,Wt,ce,ht,Xt){if(U===zs){m===!0&&(Ft(i.BLEND),m=!1);return}if(m===!1&&(pt(i.BLEND),m=!0),U!==H0){if(U!==g||Xt!==T){if((x!==Fs||S!==Fs)&&(i.blendEquation(i.FUNC_ADD),x=Fs,S=Fs),Xt)switch(U){case Sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qt:i.blendFunc(i.ONE,i.ONE);break;case bh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ve("WebGLState: Invalid blending: ",U);break}else switch(U){case Sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qt:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bh:ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wh:ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ve("WebGLState: Invalid blending: ",U);break}y=null,_=null,b=null,M=null,w.set(0,0,0),C=0,g=U,T=Xt}return}ut=ut||nt,gt=gt||K,Wt=Wt||vt,(nt!==x||ut!==S)&&(i.blendEquationSeparate(de[nt],de[ut]),x=nt,S=ut),(K!==y||vt!==_||gt!==b||Wt!==M)&&(i.blendFuncSeparate(ie[K],ie[vt],ie[gt],ie[Wt]),y=K,_=vt,b=gt,M=Wt),(ce.equals(w)===!1||ht!==C)&&(i.blendColor(ce.r,ce.g,ce.b,ht),w.copy(ce),C=ht),g=U,T=!1}function Pe(U,nt){U.side===ye?Ft(i.CULL_FACE):pt(i.CULL_FACE);let K=U.side===Sn;nt&&(K=!K),Ce(K),U.blending===Sr&&U.transparent===!1?se(zs):se(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const vt=U.stencilWrite;o.setTest(vt),vt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ne(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(U){L!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),L=U)}function Le(U){U!==z0?(pt(i.CULL_FACE),U!==k&&(U===Sh?i.cullFace(i.BACK):U===B0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),k=U}function Qe(U){U!==B&&(z&&i.lineWidth(U),B=U)}function Ne(U,nt,K){U?(pt(i.POLYGON_OFFSET_FILL),(P!==nt||G!==K)&&(P=nt,G=K,a.getReversed()&&(nt=-nt,K=-K),i.polygonOffset(nt,K))):Ft(i.POLYGON_OFFSET_FILL)}function Z(U){U?pt(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function ot(U){U===void 0&&(U=i.TEXTURE0+W-1),et!==U&&(i.activeTexture(U),et=U)}function Lt(U,nt,K){K===void 0&&(et===null?K=i.TEXTURE0+W-1:K=et);let vt=rt[K];vt===void 0&&(vt={type:void 0,texture:void 0},rt[K]=vt),(vt.type!==U||vt.texture!==nt)&&(et!==K&&(i.activeTexture(K),et=K),i.bindTexture(U,nt||Bt[U]),vt.type=U,vt.texture=nt)}function I(){const U=rt[et];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function zt(){try{i.compressedTexImage2D(...arguments)}catch(U){ve("WebGLState:",U)}}function Vt(){try{i.compressedTexImage3D(...arguments)}catch(U){ve("WebGLState:",U)}}function le(){try{i.texSubImage2D(...arguments)}catch(U){ve("WebGLState:",U)}}function dt(){try{i.texSubImage3D(...arguments)}catch(U){ve("WebGLState:",U)}}function Kt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){ve("WebGLState:",U)}}function Pt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){ve("WebGLState:",U)}}function Jt(){try{i.texStorage2D(...arguments)}catch(U){ve("WebGLState:",U)}}function R(){try{i.texStorage3D(...arguments)}catch(U){ve("WebGLState:",U)}}function E(){try{i.texImage2D(...arguments)}catch(U){ve("WebGLState:",U)}}function H(){try{i.texImage3D(...arguments)}catch(U){ve("WebGLState:",U)}}function lt(U){return d[U]!==void 0?d[U]:i.getParameter(U)}function it(U,nt){d[U]!==nt&&(i.pixelStorei(U,nt),d[U]=nt)}function mt(U){J.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),J.copy(U))}function Mt(U){ft.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ft.copy(U))}function Q(U,nt){let K=c.get(nt);K===void 0&&(K=new WeakMap,c.set(nt,K));let vt=K.get(U);vt===void 0&&(vt=i.getUniformBlockIndex(nt,U.name),i.uniformBlockBinding(nt,vt,vt),K.set(U,vt))}function tt(U,nt,K){const ut=c.get(nt).get(U);l[ut]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,ut,K),l[ut]=K)}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},et=null,rt={},f={},l={},u=new WeakMap,p=[],v=null,m=!1,g=null,x=null,y=null,_=null,S=null,b=null,M=null,w=new Ot(0,0,0),C=0,T=!1,L=null,k=null,B=null,P=null,G=null,J.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pt,disable:Ft,bindFramebuffer:_e,drawBuffers:Ut,useProgram:re,setBlending:se,setMaterial:Pe,setFlipSided:Ce,setCullFace:Le,setLineWidth:Qe,setPolygonOffset:Ne,setScissorTest:Z,activeTexture:ot,bindTexture:Lt,unbindTexture:I,compressedTexImage2D:zt,compressedTexImage3D:Vt,texImage2D:E,texImage3D:H,pixelStorei:it,getParameter:lt,updateUBOMapping:Q,uniformBlockBinding:tt,texStorage2D:Jt,texStorage3D:R,texSubImage2D:le,texSubImage3D:dt,compressedTexSubImage2D:Kt,compressedTexSubImage3D:Pt,scissor:mt,viewport:Mt,reset:xt}}function __(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,h=new WeakMap,d=new Set;let f;const u=new WeakMap,p=new Set,v=new FinalizationRegistry(R=>p.delete(R));let m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,E){return m?new OffscreenCanvas(R,E):Ya("canvas")}function x(R,E,H){let lt=1;const it=Jt(R);if((it.width>H||it.height>H)&&(lt=H/Math.max(it.width,it.height)),lt<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){const mt=Math.floor(lt*it.width),Mt=Math.floor(lt*it.height);f===void 0&&(f=g(mt,Mt));const Q=E?g(mt,Mt):f;return Q.width=mt,Q.height=Mt,Q.getContext("2d").drawImage(R,0,0,mt,Mt),Zt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+mt+"x"+Mt+")."),Q}else return"data"in R&&Zt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),R;return R}function y(R){return R.generateMipmaps}function _(R){i.generateMipmap(R)}function S(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(R,E,H,lt,it,mt=!1){if(R!==null){if(i[R]!==void 0)return i[R];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Mt;lt&&(Mt=t.get("EXT_texture_norm16"),Mt||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=E;if(E===i.RED&&(H===i.FLOAT&&(Q=i.R32F),H===i.HALF_FLOAT&&(Q=i.R16F),H===i.UNSIGNED_BYTE&&(Q=i.R8),H===i.UNSIGNED_SHORT&&Mt&&(Q=Mt.R16_EXT),H===i.SHORT&&Mt&&(Q=Mt.R16_SNORM_EXT)),E===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.R8UI),H===i.UNSIGNED_SHORT&&(Q=i.R16UI),H===i.UNSIGNED_INT&&(Q=i.R32UI),H===i.BYTE&&(Q=i.R8I),H===i.SHORT&&(Q=i.R16I),H===i.INT&&(Q=i.R32I)),E===i.RG&&(H===i.FLOAT&&(Q=i.RG32F),H===i.HALF_FLOAT&&(Q=i.RG16F),H===i.UNSIGNED_BYTE&&(Q=i.RG8),H===i.UNSIGNED_SHORT&&Mt&&(Q=Mt.RG16_EXT),H===i.SHORT&&Mt&&(Q=Mt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RG8UI),H===i.UNSIGNED_SHORT&&(Q=i.RG16UI),H===i.UNSIGNED_INT&&(Q=i.RG32UI),H===i.BYTE&&(Q=i.RG8I),H===i.SHORT&&(Q=i.RG16I),H===i.INT&&(Q=i.RG32I)),E===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),H===i.UNSIGNED_INT&&(Q=i.RGB32UI),H===i.BYTE&&(Q=i.RGB8I),H===i.SHORT&&(Q=i.RGB16I),H===i.INT&&(Q=i.RGB32I)),E===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),H===i.UNSIGNED_INT&&(Q=i.RGBA32UI),H===i.BYTE&&(Q=i.RGBA8I),H===i.SHORT&&(Q=i.RGBA16I),H===i.INT&&(Q=i.RGBA32I)),E===i.RGB&&(H===i.UNSIGNED_SHORT&&Mt&&(Q=Mt.RGB16_EXT),H===i.SHORT&&Mt&&(Q=Mt.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),E===i.RGBA){const tt=mt?qa:me.getTransfer(it);H===i.FLOAT&&(Q=i.RGBA32F),H===i.HALF_FLOAT&&(Q=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Q=tt===Ee?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&Mt&&(Q=Mt.RGBA16_EXT),H===i.SHORT&&Mt&&(Q=Mt.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function M(R,E){let H;return R?E===null||E===ri||E===qs?H=i.DEPTH24_STENCIL8:E===Xn?H=i.DEPTH32F_STENCIL8:E===Fr&&(H=i.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ri||E===qs?H=i.DEPTH_COMPONENT24:E===Xn?H=i.DEPTH_COMPONENT32F:E===Fr&&(H=i.DEPTH_COMPONENT16),H}function w(R,E){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==sn&&R.minFilter!==cn?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function C(R){const E=new WeakRef(R);n.get(R).__ref=E,p.add(E),v.register(R,E,E)}function T(R){const E=n.get(R).__ref;E!==void 0&&(p.delete(E),v.unregister(E))}function L(R){B(R.target)}function k(R){P(R.target)}function B(R){R.removeEventListener("dispose",L),T(R),W(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function P(R){R.removeEventListener("dispose",k),T(R),at(R)}function G(){for(const R of p){const E=R.deref();E!==void 0&&(E.isRenderTarget===!0?P(E):B(E))}p.clear(),d.clear()}function W(R){const E=n.get(R);if(E.__webglInit===void 0)return;const H=R.source,lt=u.get(H);if(lt){const it=lt[E.__cacheKey];it.usedTimes--,it.usedTimes===0&&z(R),Object.keys(lt).length===0&&u.delete(H)}n.remove(R)}function z(R){const E=n.get(R);i.deleteTexture(E.__webglTexture);const H=R.source,lt=u.get(H);delete lt[E.__cacheKey],a.memory.textures--}function at(R){const E=n.get(R);E.__depthDisposeCallback&&E.__depthDisposeCallback();const H=R.depthTexture;if(H&&H.renderTarget===R&&B(H),R.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(E.__webglFramebuffer[it]))for(let mt=0;mt<E.__webglFramebuffer[it].length;mt++)i.deleteFramebuffer(E.__webglFramebuffer[it][mt]);else i.deleteFramebuffer(E.__webglFramebuffer[it]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[it])}else{if(Array.isArray(E.__webglFramebuffer))for(let it=0;it<E.__webglFramebuffer.length;it++)i.deleteFramebuffer(E.__webglFramebuffer[it]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let it=0;it<E.__webglColorRenderbuffer.length;it++)E.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[it]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const lt=R.textures;for(let it=0,mt=lt.length;it<mt;it++){const Mt=n.get(lt[it]);Mt.__webglTexture&&(i.deleteTexture(Mt.__webglTexture),a.memory.textures--),n.remove(lt[it])}n.remove(R)}let $=0;function et(){$=0}function rt(){return $}function Rt(R){$=R}function qt(){const R=$;return R>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,R}function J(R){const E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.mipmapsAutoUpdate),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function ft(R,E){const H=n.get(R);if(R.isVideoTexture&&Kt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){const lt=R.image;if(lt===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{Pe(H,R,E);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+E)}function wt(R,E){const H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){Pe(H,R,E);return}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+E)}function Bt(R,E){const H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){Pe(H,R,E);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+E)}function pt(R,E){const H=n.get(R);if(R.version>0&&H.__version!==R.version){Ce(H,R,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+E)}const Ft={[Ur]:i.REPEAT,[Ln]:i.CLAMP_TO_EDGE,[Al]:i.MIRRORED_REPEAT},_e={[sn]:i.NEAREST,[lp]:i.NEAREST_MIPMAP_NEAREST,[ta]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[Co]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},Ut={[up]:i.NEVER,[Nu]:i.ALWAYS,[fp]:i.LESS,[Iu]:i.LEQUAL,[pp]:i.EQUAL,[Du]:i.GEQUAL,[mp]:i.GREATER,[gp]:i.NOTEQUAL};function re(R,E){if(E.type===Xn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===cn||E.magFilter===Co||E.magFilter===ta||E.magFilter===ii||E.minFilter===cn||E.minFilter===Co||E.minFilter===ta||E.minFilter===ii)&&Zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Ft[E.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Ft[E.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Ft[E.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,_e[E.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,_e[E.minFilter]),E.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ut[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===sn||E.minFilter!==ta&&E.minFilter!==ii||E.type===Xn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function de(R,E){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",L),C(E));const lt=E.source;let it=u.get(lt);it===void 0&&(it={},u.set(lt,it));const mt=J(E);if(mt!==R.__cacheKey){it[mt]===void 0&&(it[mt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),it[mt].usedTimes++;const Mt=it[R.__cacheKey];Mt!==void 0&&(it[R.__cacheKey].usedTimes--,Mt.usedTimes===0&&z(E)),R.__cacheKey=mt,R.__webglTexture=it[mt].texture}return H}function ie(R,E,H){return Math.floor(Math.floor(R/H)/E)}function se(R,E,H,lt){const mt=R.updateRanges;if(mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,H,lt,E.data);else{mt.sort((U,nt)=>U.start-nt.start);let Mt=0;for(let U=1;U<mt.length;U++){const nt=mt[Mt],K=mt[U],vt=nt.start+nt.count,ut=ie(K.start,E.width,4),gt=ie(nt.start,E.width,4);K.start<=vt+1&&ut===gt&&ie(K.start+K.count-1,E.width,4)===ut?nt.count=Math.max(nt.count,K.start+K.count-nt.start):(++Mt,mt[Mt]=K)}mt.length=Mt+1;const Q=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),xt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let U=0,nt=mt.length;U<nt;U++){const K=mt[U],vt=Math.floor(K.start/4),ut=Math.ceil(K.count/4),gt=vt%E.width,Wt=Math.floor(vt/E.width),ce=ut,ht=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Wt),e.texSubImage2D(i.TEXTURE_2D,0,gt,Wt,ce,ht,H,lt,E.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt)}}function Pe(R,E,H){let lt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(lt=i.TEXTURE_3D);const it=de(R,E),mt=E.source;e.bindTexture(lt,R.__webglTexture,i.TEXTURE0+H);const Mt=n.get(mt);if(mt.version!==Mt.__version||it===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap!="undefined"&&E.image instanceof ImageBitmap)===!1){const ht=me.getPrimaries(me.workingColorSpace),Xt=E.colorSpace===ni?null:me.getPrimaries(E.colorSpace),ae=E.colorSpace===ni||ht===Xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let tt=x(E.image,!1,s.maxTextureSize);tt=Pt(E,tt);const xt=r.convert(E.format,E.colorSpace),U=r.convert(E.type);let nt=b(E.internalFormat,xt,U,E.normalized,E.colorSpace,E.isVideoTexture);re(lt,E);let K;const vt=E.mipmaps,ut=E.isVideoTexture!==!0,gt=Mt.__version===void 0||it===!0,Wt=mt.dataReady,ce=w(E,tt);if(E.isDepthTexture)nt=M(E.format===Ui,E.type),gt&&(ut?e.texStorage2D(i.TEXTURE_2D,1,nt,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,nt,tt.width,tt.height,0,xt,U,null));else if(E.isDataTexture)if(vt.length>0){ut&&gt&&e.texStorage2D(i.TEXTURE_2D,ce,nt,vt[0].width,vt[0].height);for(let ht=0,Xt=vt.length;ht<Xt;ht++)K=vt[ht],ut?Wt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,K.width,K.height,xt,U,K.data):e.texImage2D(i.TEXTURE_2D,ht,nt,K.width,K.height,0,xt,U,K.data);E.generateMipmaps=!1}else ut?(gt&&e.texStorage2D(i.TEXTURE_2D,ce,nt,tt.width,tt.height),Wt&&se(E,tt,xt,U)):e.texImage2D(i.TEXTURE_2D,0,nt,tt.width,tt.height,0,xt,U,tt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ut&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ce,nt,vt[0].width,vt[0].height,tt.depth);for(let ht=0,Xt=vt.length;ht<Xt;ht++)if(K=vt[ht],E.format!==$n)if(xt!==null)if(ut){if(Wt)if(E.layerUpdates.size>0){const ae=pd(K.width,K.height,E.format,E.type);for(const Et of E.layerUpdates){const we=K.data.subarray(Et*ae/K.data.BYTES_PER_ELEMENT,(Et+1)*ae/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,Et,K.width,K.height,1,xt,we)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,K.width,K.height,tt.depth,xt,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,nt,K.width,K.height,tt.depth,0,K.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?Wt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,K.width,K.height,tt.depth,xt,U,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,nt,K.width,K.height,tt.depth,0,xt,U,K.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ut&&gt&&e.texStorage2D(i.TEXTURE_2D,ce,nt,vt[0].width,vt[0].height);for(let ht=0,Xt=vt.length;ht<Xt;ht++)K=vt[ht],E.format!==$n?xt!==null?ut?Wt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,K.width,K.height,xt,K.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,nt,K.width,K.height,0,K.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?Wt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,K.width,K.height,xt,U,K.data):e.texImage2D(i.TEXTURE_2D,ht,nt,K.width,K.height,0,xt,U,K.data)}else if(E.isDataArrayTexture)if(ut){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ce,nt,tt.width,tt.height,tt.depth),Wt)if(E.layerUpdates.size>0){const ht=pd(tt.width,tt.height,E.format,E.type);for(const Xt of E.layerUpdates){const ae=tt.data.subarray(Xt*ht/tt.data.BYTES_PER_ELEMENT,(Xt+1)*ht/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xt,tt.width,tt.height,1,xt,U,ae)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,xt,U,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,nt,tt.width,tt.height,tt.depth,0,xt,U,tt.data);else if(E.isData3DTexture)ut?(gt&&e.texStorage3D(i.TEXTURE_3D,ce,nt,tt.width,tt.height,tt.depth),Wt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,xt,U,tt.data)):e.texImage3D(i.TEXTURE_3D,0,nt,tt.width,tt.height,tt.depth,0,xt,U,tt.data);else if(E.isFramebufferTexture){if(gt)if(ut)e.texStorage2D(i.TEXTURE_2D,ce,nt,tt.width,tt.height);else{let ht=tt.width,Xt=tt.height;for(let ae=0;ae<ce;ae++)e.texImage2D(i.TEXTURE_2D,ae,nt,ht,Xt,0,xt,U,null),ht>>=1,Xt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){const ht=i.canvas;if(ht.hasAttribute("layoutsubtree")||ht.setAttribute("layoutsubtree","true"),tt.parentNode!==ht){ht.appendChild(tt),d.add(E),ht.onpaint=Xt=>{const ae=Xt.changedElements;for(const Et of d)ae.includes(Et.image)&&(Et.needsUpdate=!0)},ht.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,tt);else{const ae=i.RGBA,Et=i.RGBA,we=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ae,Et,we,tt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(vt.length>0){if(ut&&gt){const ht=Jt(vt[0]);e.texStorage2D(i.TEXTURE_2D,ce,nt,ht.width,ht.height)}for(let ht=0,Xt=vt.length;ht<Xt;ht++)K=vt[ht],ut?Wt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,xt,U,K):e.texImage2D(i.TEXTURE_2D,ht,nt,xt,U,K);E.generateMipmaps=!1}else if(ut){if(gt){const ht=Jt(tt);e.texStorage2D(i.TEXTURE_2D,ce,nt,ht.width,ht.height)}Wt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,U,tt)}else e.texImage2D(i.TEXTURE_2D,0,nt,xt,U,tt);y(E)&&E.mipmapsAutoUpdate===!0&&_(lt),Mt.__version=mt.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Ce(R,E,H){if(E.image.length!==6)return;const lt=de(R,E),it=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+H);const mt=n.get(it);if(it.version!==mt.__version||lt===!0){e.activeTexture(i.TEXTURE0+H);const Mt=me.getPrimaries(me.workingColorSpace),Q=E.colorSpace===ni?null:me.getPrimaries(E.colorSpace),tt=E.colorSpace===ni||Mt===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);const xt=E.isCompressedTexture||E.image[0].isCompressedTexture,U=E.image[0]&&E.image[0].isDataTexture,nt=[];for(let Et=0;Et<6;Et++)!xt&&!U?nt[Et]=x(E.image[Et],!0,s.maxCubemapSize):nt[Et]=U?E.image[Et].image:E.image[Et],nt[Et]=Pt(E,nt[Et]);const K=nt[0],vt=r.convert(E.format,E.colorSpace),ut=r.convert(E.type);let gt=b(E.internalFormat,vt,ut,E.normalized,E.colorSpace);const Wt=E.isVideoTexture!==!0,ce=mt.__version===void 0||lt===!0,ht=it.dataReady;let Xt=w(E,K);re(i.TEXTURE_CUBE_MAP,E);let ae;if(E.isDepthTexture){if(gt=M(E.format===Ui,E.type),ce)if(Wt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,gt,K.width,K.height);else for(let Et=0;Et<6;Et++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,gt,K.width,K.height,0,vt,ut,null)}else if(xt){Wt&&ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,gt,K.width,K.height);for(let Et=0;Et<6;Et++){ae=nt[Et].mipmaps;for(let we=0;we<ae.length;we++){const Ye=ae[we];E.format!==$n?vt!==null?Wt?ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,we,0,0,Ye.width,Ye.height,vt,Ye.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,we,gt,Ye.width,Ye.height,0,Ye.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,we,0,0,Ye.width,Ye.height,vt,ut,Ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,we,gt,Ye.width,Ye.height,0,vt,ut,Ye.data)}}}else{if(ae=E.mipmaps,Wt&&ce){ae.length>0&&Xt++;const Et=Jt(nt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,gt,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(U){Wt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,nt[Et].width,nt[Et].height,vt,ut,nt[Et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,gt,nt[Et].width,nt[Et].height,0,vt,ut,nt[Et].data);for(let we=0;we<ae.length;we++){const bi=ae[we].image[Et].image;Wt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,we+1,0,0,bi.width,bi.height,vt,ut,bi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,we+1,gt,bi.width,bi.height,0,vt,ut,bi.data)}}else{Wt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,vt,ut,nt[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,gt,vt,ut,nt[Et]);for(let we=0;we<ae.length;we++){const Ye=ae[we];Wt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,we+1,0,0,vt,ut,Ye.image[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,we+1,gt,vt,ut,Ye.image[Et])}}}y(E)&&E.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),mt.__version=it.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Le(R,E,H,lt,it,mt){const Mt=r.convert(H.format,H.colorSpace),Q=r.convert(H.type),tt=b(H.internalFormat,Mt,Q,H.normalized,H.colorSpace),xt=n.get(E),U=n.get(H);if(U.__renderTarget=E,!xt.__hasExternalTextures){const nt=Math.max(1,E.width>>mt),K=Math.max(1,E.height>>mt);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,mt,tt,nt,K,E.depth,0,Mt,Q,null):e.texImage2D(it,mt,tt,nt,K,0,Mt,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),dt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,it,U.__webglTexture,0,le(E)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,it,U.__webglTexture,mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(R,E,H){if(i.bindRenderbuffer(i.RENDERBUFFER,R),E.depthBuffer){const lt=E.depthTexture,it=lt&&lt.isDepthTexture?lt.type:null,mt=M(E.stencilBuffer,it),Mt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;dt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(E),mt,E.width,E.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(E),mt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,mt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,R)}else{const lt=E.textures;for(let it=0;it<lt.length;it++){const mt=lt[it],Mt=r.convert(mt.format,mt.colorSpace),Q=r.convert(mt.type),tt=b(mt.internalFormat,Mt,Q,mt.normalized,mt.colorSpace);dt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(E),tt,E.width,E.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(E),tt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,tt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ne(R,E,H){const lt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const it=n.get(E.depthTexture);it.__renderTarget=E;const mt=lt?E.depthTexture.image[0]:E.depthTexture.image;(!it.__webglTexture||mt.width!==E.width||mt.height!==E.height)&&(mt.width=E.width,mt.height=E.height,E.depthTexture.needsUpdate=!0),lt?pt(E.depthTexture,0):ft(E.depthTexture,0);const Mt=it.__webglTexture,Q=le(E),tt=lt?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,xt=E.depthTexture.format===Ui?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===ki)dt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,tt,Mt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,xt,tt,Mt,0);else if(E.depthTexture.format===Ui)dt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,tt,Mt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,xt,tt,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Z(R){const E=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){const lt=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),lt){const it=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,lt.removeEventListener("dispose",it)};lt.addEventListener("dispose",it),E.__depthDisposeCallback=it}E.__boundDepthTexture=lt}if(R.depthTexture&&!E.__autoAllocateDepthBuffer)if(H)for(let lt=0;lt<6;lt++)Ne(E.__webglFramebuffer[lt],R,lt);else R.texture.mipmaps.length>0?Ne(E.__webglFramebuffer[0],R,0):Ne(E.__webglFramebuffer,R,0);else if(H){E.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[lt]),E.__webglDepthbuffer[lt]===void 0)E.__webglDepthbuffer[lt]=i.createRenderbuffer(),Qe(E.__webglDepthbuffer[lt],R,!1);else{const it=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=E.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,mt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Qe(E.__webglDepthbuffer,R,!1);else{const it=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(R,E,H){const lt=n.get(R);E!==void 0&&Le(lt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Z(R)}function Lt(R){const E=R.texture,H=n.get(R),lt=n.get(E);R.addEventListener("dispose",k),C(R);const it=R.textures,mt=R.isWebGLCubeRenderTarget===!0,Mt=it.length>1;if(Mt||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=E.version,a.memory.textures++),mt){H.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0){H.__webglFramebuffer[Q]=[];for(let tt=0;tt<E.mipmaps.length;tt++)H.__webglFramebuffer[Q][tt]=i.createFramebuffer()}else H.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(E.mipmaps.length>0){H.__webglFramebuffer=[];for(let Q=0;Q<E.mipmaps.length;Q++)H.__webglFramebuffer[Q]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let Q=0,tt=it.length;Q<tt;Q++){const xt=n.get(it[Q]);xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&dt(R)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Q=0;Q<it.length;Q++){const tt=it[Q];H.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[Q]);const xt=r.convert(tt.format,tt.colorSpace),U=r.convert(tt.type),nt=b(tt.internalFormat,xt,U,tt.normalized,tt.colorSpace,R.isXRRenderTarget===!0),K=le(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,nt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,H.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Qe(H.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(mt){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),re(i.TEXTURE_CUBE_MAP,E);for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0)for(let tt=0;tt<E.mipmaps.length;tt++)Le(H.__webglFramebuffer[Q][tt],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,tt);else Le(H.__webglFramebuffer[Q],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);y(E)?_(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let Q=0,tt=it.length;Q<tt;Q++){const xt=it[Q],U=n.get(xt);let nt=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(nt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,U.__webglTexture),re(nt,xt),Le(H.__webglFramebuffer,R,xt,i.COLOR_ATTACHMENT0+Q,nt,0),y(xt)&&_(nt)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,lt.__webglTexture),re(Q,E),E.mipmaps.length>0)for(let tt=0;tt<E.mipmaps.length;tt++)Le(H.__webglFramebuffer[tt],R,E,i.COLOR_ATTACHMENT0,Q,tt);else Le(H.__webglFramebuffer,R,E,i.COLOR_ATTACHMENT0,Q,0);y(E)?_(Q):E.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Z(R)}function I(R){const E=R.textures;for(let H=0,lt=E.length;H<lt;H++){const it=E[H];if(y(it)&&it.mipmapsAutoUpdate===!0){const mt=S(R),Mt=n.get(it).__webglTexture;e.bindTexture(mt,Mt),_(mt),e.unbindTexture()}}}const zt=[];function Vt(R){if(R.samples>0){if(dt(R)===!1){const E=R.textures,H=R.width,lt=R.height;let it=i.COLOR_BUFFER_BIT;const mt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(R),Q=E.length>1;if(Q)for(let xt=0;xt<E.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let xt=0;xt<E.length;xt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[xt]);const U=n.get(E[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,H,lt,0,0,H,lt,it,i.NEAREST),l===!0&&(zt.length=0,zt.push(i.COLOR_ATTACHMENT0+xt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&zt.push(mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,zt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let xt=0;xt<E.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[xt]);const U=n.get(E[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,U,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const E=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function le(R){return Math.min(s.maxSamples,R.samples)}function dt(R){const E=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Kt(R){const E=a.render.frame;h.get(R)!==E&&(h.set(R,E),R.update())}function Pt(R,E){const H=R.colorSpace,lt=R.format,it=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==$a&&H!==ni&&(me.getTransfer(H)===Ee?(lt!==$n||it!==Cn)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ve("WebGLTextures: Unsupported texture color space:",H)),E}function Jt(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=qt,this.resetTextureUnits=et,this.getTextureUnits=rt,this.setTextureUnits=Rt,this.setTexture2D=ft,this.setTexture2DArray=wt,this.setTexture3D=Bt,this.setTextureCube=pt,this.rebindTextures=ot,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=Z,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=dt,this.dispose=G}function M_(i,t){function e(n,s=ni){let r;const a=me.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===Sc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ru)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Au)return i.BYTE;if(n===Tu)return i.SHORT;if(n===Fr)return i.UNSIGNED_SHORT;if(n===yc)return i.INT;if(n===ri)return i.UNSIGNED_INT;if(n===Xn)return i.FLOAT;if(n===ai)return i.HALF_FLOAT;if(n===Pu)return i.ALPHA;if(n===Lu)return i.RGB;if(n===$n)return i.RGBA;if(n===ki)return i.DEPTH_COMPONENT;if(n===Ui)return i.DEPTH_STENCIL;if(n===wc)return i.RED;if(n===Ec)return i.RED_INTEGER;if(n===is)return i.RG;if(n===Ac)return i.RG_INTEGER;if(n===Tc)return i.RGBA_INTEGER;if(n===ka||n===Oa||n===za||n===Ba)if(a===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tl||n===Cl||n===Rl||n===Pl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ll||n===Il||n===Dl||n===Nl||n===Ul||n===Va||n===Fl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ll||n===Il)return a===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Dl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Nl)return r.COMPRESSED_R11_EAC;if(n===Ul)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Va)return r.COMPRESSED_RG11_EAC;if(n===Fl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===kl||n===Ol||n===zl||n===Bl||n===Gl||n===Hl||n===Vl||n===Wl||n===Xl||n===$l||n===ql||n===Yl||n===Zl||n===Kl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===kl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ol)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$l)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ql)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jl||n===Ql||n===jl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Jl)return a===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tc||n===ec||n===Wa||n===nc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===tc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ec)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const y_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S_=`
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

}`;class b_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Yu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new rs({vertexShader:y_,fragmentShader:S_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new N(new un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class w_ extends ls{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,p=null;const v=typeof XRWebGLBinding!="undefined",m=new b_,g={},x=e.getContextAttributes();let y=null,_=null;const S=[],b=[],M=new bt;let w=null,C=null;const T=new Bn;T.viewport=new ke;const L=new Bn;L.viewport=new ke;const k=[T,L],B=new Fm;let P=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ft=S[J];return ft===void 0&&(ft=new ko,S[J]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(J){let ft=S[J];return ft===void 0&&(ft=new ko,S[J]=ft),ft.getGripSpace()},this.getHand=function(J){let ft=S[J];return ft===void 0&&(ft=new ko,S[J]=ft),ft.getHandSpace()};function W(J){const ft=b.indexOf(J.inputSource);if(ft===-1)return;const wt=S[ft];wt!==void 0&&(wt.update(J.inputSource,J.frame,c||a),wt.dispatchEvent({type:J.type,data:J.inputSource}))}function z(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",at);for(let J=0;J<S.length;J++){const ft=b[J];ft!==null&&(b[J]=null,S[J].disconnect(ft))}P=null,G=null,m.reset();for(const J in g)delete g[J];if(t.setRenderTarget(y),u=null,f=null,d=null,s=null,_=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(M.width,M.height,!1),C!==null){const J=C.camera;J.fov=C.fov,J.zoom=C.zoom,J.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",z),s.addEventListener("inputsourceschange",at),x.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(M),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Bt=null,pt=null;x.depth&&(pt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=x.stencil?Ui:ki,Bt=x.stencil?qs:ri);const Ft={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Ft),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new si(f.textureWidth,f.textureHeight,{format:$n,type:Cn,depthTexture:new Ys(f.textureWidth,f.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const wt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new si(u.framebufferWidth,u.framebufferHeight,{format:$n,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),qt.setContext(s),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function at(J){for(let ft=0;ft<J.removed.length;ft++){const wt=J.removed[ft],Bt=b.indexOf(wt);Bt>=0&&(b[Bt]=null,S[Bt].disconnect(wt))}for(let ft=0;ft<J.added.length;ft++){const wt=J.added[ft];let Bt=b.indexOf(wt);if(Bt===-1){for(let Ft=0;Ft<S.length;Ft++)if(Ft>=b.length){b.push(wt),Bt=Ft;break}else if(b[Ft]===null){b[Ft]=wt,Bt=Ft;break}if(Bt===-1)break}const pt=S[Bt];pt&&pt.connect(wt)}}function $(J,ft){ft===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ft.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ft=J.near,wt=J.far;m.texture!==null&&(m.depthNear>0&&(ft=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),B.near=L.near=T.near=ft,B.far=L.far=T.far=wt,(P!==B.near||G!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),P=B.near,G=B.far),B.layers.mask=J.layers.mask|6,T.layers.mask=B.layers.mask&-5,L.layers.mask=B.layers.mask&-3;const Bt=J.parent,pt=B.cameras;$(B,Bt);for(let Ft=0;Ft<pt.length;Ft++)$(pt[Ft],Bt);B.projectionMatrix.copy(T.projectionMatrix),B.projectionMatrixInverse.copy(T.projectionMatrixInverse),C===null&&J.isPerspectiveCamera&&(C={camera:J,fov:J.fov,zoom:J.zoom}),et(J,B,Bt)};function et(J,ft,wt){wt===null?J.matrix.copy(ft.matrixWorld):(J.matrix.copy(wt.matrixWorld),J.matrix.invert(),J.matrix.multiply(ft.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ft.projectionMatrix),J.projectionMatrixInverse.copy(ft.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ic*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(J){return g[J]};let rt=null;function Rt(J,ft){if(h=ft.getViewerPose(c||a),p=ft,h!==null){const wt=h.views;u!==null&&(t.setRenderTargetFramebuffer(_,u.framebuffer),t.setRenderTarget(_));let Bt=!1;wt.length!==B.cameras.length&&(B.cameras.length=0,Bt=!0);for(let Ut=0;Ut<wt.length;Ut++){const re=wt[Ut];let de=null;if(u!==null)de=u.getViewport(re);else{const se=d.getViewSubImage(f,re);de=se.viewport,Ut===0&&(t.setRenderTargetTextures(_,se.colorTexture,se.depthStencilTexture),t.setRenderTarget(_))}let ie=k[Ut];ie===void 0&&(ie=new Bn,ie.layers.enable(Ut),ie.viewport=new ke,k[Ut]=ie),ie.matrix.fromArray(re.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(re.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(de.x,de.y,de.width,de.height),Ut===0&&(B.matrix.copy(ie.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Bt===!0&&B.cameras.push(ie)}const pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();const Ut=d.getDepthInformation(wt[0]);Ut&&Ut.isValid&&Ut.texture&&m.init(Ut,s.renderState)}if(pt&&pt.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let Ut=0;Ut<wt.length;Ut++){const re=wt[Ut].camera;if(re){let de=g[re];de||(de=new Yu,g[re]=de);const ie=d.getCameraImage(re);de.sourceTexture=ie}}}}for(let wt=0;wt<S.length;wt++){const Bt=b[wt],pt=S[wt];Bt!==null&&pt!==void 0&&pt.update(Bt,ft,c||a)}rt&&rt(J,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),p=null}const qt=new hf;qt.setAnimationLoop(Rt),this.setAnimationLoop=function(J){rt=J},this.dispose=function(){}}}const E_=new ge,Mf=new jt;Mf.set(-1,0,0,0,1,0,0,0,1);function A_(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,af(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,y,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&u(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,x,y):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Sn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Sn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const x=t.get(g),y=x.envMap,_=x.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(E_.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Mf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=y*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Sn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const x=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function T_(i,t,e,n){let s={},r={};function a(x,y){const _=y.program;n.uniformBlockBinding(x,_,s[x.id])}function o(x,y){let _=s[x.id];_===void 0&&(p(x),_=l(x),s[x.id]=_,x.addEventListener("dispose",m));const S=y.program;n.updateUBOMapping(x,S);const b=t.render.frame;r[x.id]!==b&&(c(x),r[x.id]=b)}function l(x){const y=i.createBuffer(),_=x.__size,S=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,_,S),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(x){const y=s[x.id],_=x.uniforms,S=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let b=0,M=_.length;b<M;b++){const w=_[b];if(Array.isArray(w))for(let C=0,T=w.length;C<T;C++)h(w[C],b,C,S);else h(w,b,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,y,_,S){if(f(x,y,_,S)===!0){const b=x.__offset,M=x.value;if(Array.isArray(M)){let w=0;for(let C=0;C<M.length;C++){const T=M[C],L=v(T,!0);d(T,x.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(M,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,x.__data)}}function d(x,y,_){typeof x=="number"||typeof x=="boolean"?y[_]=x:x.isMatrix3?(y[_]=x.elements[0],y[_+1]=x.elements[1],y[_+2]=x.elements[2],y[_+3]=0,y[_+4]=x.elements[3],y[_+5]=x.elements[4],y[_+6]=x.elements[5],y[_+7]=0,y[_+8]=x.elements[6],y[_+9]=x.elements[7],y[_+10]=x.elements[8],y[_+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-_),_):x.toArray(y,_)}function f(x,y,_,S){const b=x.value,M=y+"_"+_;if(Array.isArray(b)){S[M]===void 0&&(S[M]=[]);const w=S[M];let C=!1;for(let T=0;T<b.length;T++)u(b[T],w,T)===!0&&(C=!0);return C}return u(b,S,M)}function u(x,y,_){if(y[_]===void 0)return typeof x=="number"||typeof x=="boolean"?y[_]=x:ArrayBuffer.isView(x)?y[_]=x.slice():y[_]=x.clone(),!0;{const S=y[_];if(typeof x=="number"||typeof x=="boolean"){if(S!==x)return y[_]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(S.equals(x)===!1)return S.copy(x),!0}}return!1}function p(x){const y=x.uniforms;let _=0;const S=16;for(let M=0,w=y.length;M<w;M++){const C=Array.isArray(y[M])?y[M]:[y[M]];for(let T=0,L=C.length;T<L;T++){const k=C[T],B=Array.isArray(k.value)?k.value:[k.value],P=Array.isArray(y[M])||Array.isArray(k.value);let G=_;for(let z=0,at=B.length;z<at;z++){const $=B[z],et=v($,P),rt=_%S,Rt=rt%et.boundary,qt=rt+Rt;_+=Rt,qt!==0&&S-qt<et.storage&&(_+=S-qt),z===0&&(G=_),_+=et.storage}const W=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new W((_-G)/Float32Array.BYTES_PER_ELEMENT),k.__offset=G}}const b=_%S;return b>0&&(_+=S-b),x.__size=_,x.__cache={},this}function v(x,y){const _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=16,_.storage=48):x.isMatrix4?(_.boundary=16,_.storage=64):x.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(_.boundary=16,_.storage=x.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(x){const y=x.target;y.removeEventListener("dispose",m),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(const x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:g}}const C_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Qn=null;function R_(){return Qn===null&&(Qn=new Lc(C_,16,16,is,ai),Qn.name="DFG_LUT",Qn.minFilter=cn,Qn.magFilter=cn,Qn.wrapS=Ln,Qn.wrapT=Ln,Qn.generateMipmaps=!1,Qn.needsUpdate=!0),Qn}class P_{constructor(t={}){const{canvas:e=vp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Cn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const v=u,m=new Set([Tc,Ac,Ec]),g=new Set([Cn,ri,Fr,qs,Sc,bc]),x=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]};let S=null,b=null;const M=[],w=[];let C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let L=!1,k=null,B=null,P=null,G=null;this._outputColorSpace=xn;let W=0,z=0,at=null,$=-1,et=null;const rt=new ke,Rt=new ke;let qt=null;const J=new Ot(0);let ft=0,wt=e.width,Bt=e.height,pt=1,Ft=null,_e=null;const Ut=new ke(0,0,wt,Bt),re=new ke(0,0,wt,Bt);let de=!1;const ie=new Or,se=new Ic;let Pe=!1,Ce=!1;const Le=new ge,Qe=new F,Ne=new ke,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ot=!1;function Lt(){return at===null?pt:1}let I=n;function zt(A,O){return e.getContext(A,O)}let Vt,le,dt,Kt,Pt,Jt,R,E,H,lt,it,mt,Mt,Q,tt,xt,U,nt,K,vt,ut,gt,Wt;try{const A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${_c}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",ae,!1),e.addEventListener("webglcontextcreationerror",Et,!1),I===null){const O="webgl2";if(I=zt(O,A),I===null)throw zt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ce()}catch(A){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),ve("WebGLRenderer: "+A.message),A}function ce(){Vt=new Dv(I),Vt.init(),ut=new M_(I,Vt),le=new Sv(I,Vt,t,ut),dt=new v_(I,Vt),le.reversedDepthBuffer&&f&&dt.buffers.depth.setReversed(!0),B=I.createFramebuffer(),P=I.createFramebuffer(),G=I.createFramebuffer(),Kt=new Fv(I),Pt=new s_,Jt=new __(I,Vt,dt,Pt,le,ut,Kt),R=new Iv(T),E=new Om(I),gt=new Mv(I,E),H=new Nv(I,E,Kt,gt),lt=new Ov(I,H,E,gt,Kt),nt=new kv(I,le,Jt),tt=new bv(Pt),it=new i_(T,R,Vt,le,gt,tt),mt=new A_(T,Pt),Mt=new a_,Q=new u_(Vt),U=new _v(T,R,dt,lt,p,l),xt=new x_(T,lt,le),Wt=new T_(I,Kt,le,dt),K=new yv(I,Vt,Kt),vt=new Uv(I,Vt,Kt),Kt.programs=it.programs,T.capabilities=le,T.extensions=Vt,T.properties=Pt,T.renderLists=Mt,T.shadowMap=xt,T.state=dt,T.info=Kt}v!==Cn&&(C=new Bv(v,e.width,e.height,o,s,r));const ht=new w_(T,I);this.xr=ht,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const A=Vt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Vt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(A){A!==void 0&&(pt=A,this.setSize(wt,Bt,!1))},this.getSize=function(A){return A.set(wt,Bt)},this.setSize=function(A,O,Y=!0){if(ht.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=A,Bt=O,e.width=Math.floor(A*pt),e.height=Math.floor(O*pt),Y===!0&&(e.style.width=A+"px",e.style.height=O+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(wt*pt,Bt*pt).floor()},this.setDrawingBufferSize=function(A,O,Y){wt=A,Bt=O,pt=Y,e.width=Math.floor(A*Y),e.height=Math.floor(O*Y),this.setViewport(0,0,A,O)},this.setEffects=function(A){if(v===Cn){ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let O=0;O<A.length;O++)if(A[O].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(rt)},this.getViewport=function(A){return A.copy(Ut)},this.setViewport=function(A,O,Y,V){A.isVector4?Ut.set(A.x,A.y,A.z,A.w):Ut.set(A,O,Y,V),dt.viewport(rt.copy(Ut).multiplyScalar(Lt()).round())},this.getScissor=function(A){return A.copy(re)},this.setScissor=function(A,O,Y,V){A.isVector4?re.set(A.x,A.y,A.z,A.w):re.set(A,O,Y,V),dt.scissor(Rt.copy(re).multiplyScalar(Lt()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(A){dt.setScissorTest(de=A)},this.setOpaqueSort=function(A){Ft=A},this.setTransparentSort=function(A){_e=A},this.getClearColor=function(A){return A.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,Y=!0){let V=0;if(A){let X=!1;if(at!==null){const yt=at.texture.format;X=m.has(yt)}if(X){const yt=at.texture.type,It=g.has(yt),_t=U.getClearColor(),Tt=U.getClearAlpha(),kt=_t.r,te=_t.g,fe=_t.b;It?(x[0]=kt,x[1]=te,x[2]=fe,x[3]=Tt,I.clearBufferuiv(I.COLOR,0,x)):(y[0]=kt,y[1]=te,y[2]=fe,y[3]=Tt,I.clearBufferiv(I.COLOR,0,y))}else V|=I.COLOR_BUFFER_BIT}O&&(V|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&I.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),k=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),U.dispose(),Mt.dispose(),Q.dispose(),Jt.dispose(),Pt.dispose(),R.dispose(),lt.dispose(),H.dispose(),gt.dispose(),Wt.dispose(),it.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",rh),ht.removeEventListener("sessionend",ah),Gi.stop()};function Xt(A){A.preventDefault(),Za("WebGLRenderer: Context Lost."),L=!0}function ae(){Za("WebGLRenderer: Context Restored."),L=!1;const A=Kt.autoReset,O=xt.enabled,Y=xt.autoUpdate,V=xt.needsUpdate,X=xt.type;ce(),Kt.autoReset=A,xt.enabled=O,xt.autoUpdate=Y,xt.needsUpdate=V,xt.type=X}function Et(A){ve("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function we(A){const O=A.target;O.removeEventListener("dispose",we),Ye(O)}function Ye(A){bi(A),Pt.remove(A)}function bi(A){const O=Pt.get(A).programs;O!==void 0&&(O.forEach(function(Y){it.releaseProgram(Y)}),A.isShaderMaterial&&it.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,Y,V,X,yt){O===null&&(O=Z);const It=X.isMesh&&X.matrixWorld.determinantAffine()<0,_t=Vf(A,O,Y,V,X);dt.setMaterial(V,It);let Tt=Y.index,kt=1;if(V.wireframe===!0){if(Tt=H.getWireframeAttribute(Y),Tt===void 0)return;kt=2}const te=Y.drawRange,fe=Y.attributes.position;let Dt=te.start*kt,pe=(te.start+te.count)*kt;yt!==null&&(Dt=Math.max(Dt,yt.start*kt),pe=Math.min(pe,(yt.start+yt.count)*kt)),Tt!==null?(Dt=Math.max(Dt,0),pe=Math.min(pe,Tt.count)):fe!=null&&(Dt=Math.max(Dt,0),pe=Math.min(pe,fe.count));const Be=pe-Dt;if(Be<0||Be===1/0)return;gt.setup(X,V,_t,Y,Tt);let De,Ie=K;if(Tt!==null&&(De=E.get(Tt),Ie=vt,Ie.setIndex(De)),X.isMesh)V.wireframe===!0?(dt.setLineWidth(V.wireframeLinewidth*Lt()),Ie.setMode(I.LINES)):Ie.setMode(I.TRIANGLES);else if(X.isLine){let rn=V.linewidth;rn===void 0&&(rn=1),dt.setLineWidth(rn*Lt()),X.isLineSegments?Ie.setMode(I.LINES):X.isLineLoop?Ie.setMode(I.LINE_LOOP):Ie.setMode(I.LINE_STRIP)}else X.isPoints?Ie.setMode(I.POINTS):X.isSprite&&Ie.setMode(I.TRIANGLES);if(X.isBatchedMesh)if(Vt.get("WEBGL_multi_draw"))Ie.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const rn=X._multiDrawStarts,Nt=X._multiDrawCounts,fn=X._multiDrawCount,Me=Tt?E.get(Tt).bytesPerElement:1,Hi=Pt.get(V).currentProgram.getUniforms();for(let an=0;an<fn;an++)Hi.setValue(I,"_gl_DrawID",an),Ie.render(rn[an]/Me,Nt[an])}else if(X.isInstancedMesh)Ie.renderInstances(Dt,Be,X.count);else if(Y.isInstancedBufferGeometry){const rn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Nt=Math.min(Y.instanceCount,rn);Ie.renderInstances(Dt,Be,Nt)}else Ie.render(Dt,Be)};function sh(A,O,Y,V){k!==null&&A.isNodeMaterial&&k.setObject(V,A),Pe===!0&&tt.setState(A,Y,!1),A.transparent===!0&&A.side===ye&&A.forceSinglePass===!1?(A.side=Sn,A.needsUpdate=!0,ir(A,O,V),A.side=Zn,A.needsUpdate=!0,ir(A,O,V),A.side=ye):ir(A,O,V)}this.compile=function(A,O,Y=null){Y===null&&(Y=A),k!==null&&k.renderStart(A,O,Y),b=Q.get(Y),b.init(O),w.push(b),Y.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),A!==Y&&A.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),b.setupLights(),k!==null&&k.updateLights(b.state.lightsArray),Ce=this.localClippingEnabled,Pe=tt.init(this.clippingPlanes,Ce),Pe===!0&&tt.setGlobalState(this.clippingPlanes,O),k!==null&&xt.render(b.state.shadowsArray,Y,O);const V=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const yt=X.material;if(yt)if(Array.isArray(yt))for(let It=0;It<yt.length;It++){const _t=yt[It];sh(_t,Y,O,X),V.add(_t)}else sh(yt,Y,O,X),V.add(yt)}),b=w.pop(),k!==null&&k.renderEnd(),V},this.compileAsync=function(A,O,Y=null){const V=this.compile(A,O,Y);return new Promise(X=>{function yt(){if(V.forEach(function(It){const Tt=Pt.get(It).currentProgram;(Tt===void 0||Tt.isReady())&&V.delete(It)}),V.size===0){X(A);return}setTimeout(yt,10)}Vt.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let _o=null;function Gf(A){_o&&_o(A)}function rh(){Gi.stop()}function ah(){Gi.start()}const Gi=new hf;Gi.setAnimationLoop(Gf),typeof self!="undefined"&&Gi.setContext(self),this.setAnimationLoop=function(A){_o=A,ht.setAnimationLoop(A),A===null?Gi.stop():Gi.start()},ht.addEventListener("sessionstart",rh),ht.addEventListener("sessionend",ah),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;k!==null&&k.renderStart(A,O);const Y=ht.enabled===!0&&ht.isPresenting===!0,V=C!==null&&(at===null||Y)&&C.begin(T,at);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(O),O=ht.getCamera()),A.isScene===!0&&A.onBeforeRender(T,A,O,at),b=Q.get(A,w.length),b.init(O),b.state.textureUnits=Jt.getTextureUnits(),w.push(b),Le.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?se.setFromArrayCamera(O):ie.setFromProjectionMatrix(Le,qn,O.reversedDepth),Ce=this.localClippingEnabled,Pe=tt.init(this.clippingPlanes,Ce),S=Mt.get(A,M.length),S.init(),M.push(S),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){const It=T.xr.getDepthSensingMesh();It!==null&&Mo(It,O,-1/0,T.sortObjects)}Mo(A,O,0,T.sortObjects),S.finish(),k!==null&&k.updateLights(b.state.lightsArray),T.sortObjects===!0&&S.sort(Ft,_e),ot=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,ot&&U.addToRenderList(S,A),this.info.autoReset===!0&&this.info.reset(),Pe===!0&&tt.beginShadows();const X=b.state.shadowsArray;if(xt.render(X,A,O),Pe===!0&&tt.endShadows(),(V&&C.hasRenderPass())===!1){const It=S.opaque,_t=S.transmissive;if(b.setupLights(),O.isArrayCamera){const Tt=O.cameras;if(_t.length>0)for(let kt=0,te=Tt.length;kt<te;kt++){const fe=Tt[kt];lh(It,_t,A,fe)}ot&&U.render(A);for(let kt=0,te=Tt.length;kt<te;kt++){const fe=Tt[kt];oh(S,A,fe,fe.viewport)}}else _t.length>0&&lh(It,_t,A,O),ot&&U.render(A),oh(S,A,O)}at!==null&&z===0&&(Jt.updateMultisampleRenderTarget(at),Jt.updateRenderTargetMipmap(at)),V&&C.end(T),A.isScene===!0&&A.onAfterRender(T,A,O),gt.resetDefaultState(),$=-1,et=null,w.pop(),w.length>0?(b=w[w.length-1],Jt.setTextureUnits(b.state.textureUnits),Pe===!0&&tt.setGlobalState(T.clippingPlanes,b.state.camera)):b=null,M.pop(),M.length>0?S=M[M.length-1]:S=null,k!==null&&k.renderEnd()};function Mo(A,O,Y,V){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){const It=O.isArrayCamera?se:ie;if(!A.frustumCulled||A.intersectsFrustum(It)){V&&Ne.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Le);const _t=lt.update(A),Tt=A.material;Tt.visible&&S.push(A,_t,Tt,Y,Ne.z,null,O)}}else if(A.isMesh||A.isLine||A.isPoints){const It=O.isArrayCamera?se:ie;if(!A.frustumCulled||A.intersectsFrustum(It)){const _t=lt.update(A),Tt=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ne.copy(A.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Ne.copy(_t.boundingSphere.center)),Ne.applyMatrix4(A.matrixWorld).applyMatrix4(Le)),Array.isArray(Tt)){const kt=_t.groups;for(let te=0,fe=kt.length;te<fe;te++){const Dt=kt[te],pe=Tt[Dt.materialIndex];pe&&pe.visible&&S.push(A,_t,pe,Y,Ne.z,Dt,O)}}else Tt.visible&&S.push(A,_t,Tt,Y,Ne.z,null,O)}}}const yt=A.children;for(let It=0,_t=yt.length;It<_t;It++)Mo(yt[It],O,Y,V)}function oh(A,O,Y,V){const{opaque:X,transmissive:yt,transparent:It}=A;b.setupLightsView(Y),Pe===!0&&tt.setGlobalState(T.clippingPlanes,Y),V&&dt.viewport(rt.copy(V)),X.length>0&&Jr(X,O,Y),yt.length>0&&Jr(yt,O,Y),It.length>0&&Jr(It,O,Y),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function lh(A,O,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[V.id]===void 0){const Dt=Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[V.id]=new si(1,1,{generateMipmaps:!0,type:Dt?ai:Cn,minFilter:ii,samples:Math.max(4,le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}const yt=b.state.transmissionRenderTarget[V.id],It=V.viewport||rt;yt.setSize(It.z*T.transmissionResolutionScale,It.w*T.transmissionResolutionScale);const _t=T.getRenderTarget(),Tt=T.getActiveCubeFace(),kt=T.getActiveMipmapLevel();T.setRenderTarget(yt),T.getClearColor(J),ft=T.getClearAlpha(),ft<1&&T.setClearColor(16777215,.5),T.clear(),ot&&U.render(Y);const te=T.toneMapping;T.toneMapping=xi;const fe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),b.setupLightsView(V),Pe===!0&&tt.setGlobalState(T.clippingPlanes,V),Jr(A,Y,V),Jt.updateMultisampleRenderTarget(yt),Jt.updateRenderTargetMipmap(yt),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let pe=0,Be=O.length;pe<Be;pe++){const De=O[pe],{object:Ie,geometry:rn,material:Nt,group:fn}=De;if(Nt.side===ye&&Ie.layers.test(V.layers)){const Me=Nt.side;Nt.side=Sn,Nt.needsUpdate=!0,ch(Ie,Y,V,rn,Nt,fn),Nt.side=Me,Nt.needsUpdate=!0,Dt=!0}}Dt===!0&&(Jt.updateMultisampleRenderTarget(yt),Jt.updateRenderTargetMipmap(yt))}T.setRenderTarget(_t,Tt,kt),T.setClearColor(J,ft),fe!==void 0&&(V.viewport=fe),T.toneMapping=te}function Jr(A,O,Y){const V=O.isScene===!0?O.overrideMaterial:null;for(let X=0,yt=A.length;X<yt;X++){const It=A[X],{object:_t,geometry:Tt,group:kt}=It;let te=It.material;te.allowOverride===!0&&V!==null&&(te=V),_t.layers.test(Y.layers)&&ch(_t,O,Y,Tt,te,kt)}}function ch(A,O,Y,V,X,yt){k!==null&&X.isNodeMaterial&&k.setObject(A,X),A.onBeforeRender(T,O,Y,V,X,yt),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(T,O,Y,V,A,yt),X.transparent===!0&&X.side===ye&&X.forceSinglePass===!1?(X.side=Sn,X.needsUpdate=!0,T.renderBufferDirect(Y,O,V,X,A,yt),X.side=Zn,X.needsUpdate=!0,T.renderBufferDirect(Y,O,V,X,A,yt),X.side=ye):T.renderBufferDirect(Y,O,V,X,A,yt),A.onAfterRender(T,O,Y,V,X,yt)}function hh(A){let O=0;for(const Y of A)Y.texture!==null&&O++;return O}function ir(A,O,Y){O.isScene!==!0&&(O=Z);const V=Pt.get(A),X=b.state.lights,yt=b.state.shadowsArray,It=X.state.version,_t=it.getParameters(A,X.state,yt,O,Y,b.state.lightProbeGridArray),Tt=it.getProgramCacheKey(_t);let kt=V.programs;V.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?O.environment:null,V.fog=O.fog;const te=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;V.envMap=R.get(A.envMap||V.environment,te),V.envMapRotation=V.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,kt===void 0&&(A.addEventListener("dispose",we),kt=new Map,V.programs=kt,V.programVariants=new Map);let fe=kt.get(Tt);if(fe!==void 0){if(V.currentProgram===fe&&V.lightsStateVersion===It)return uh(A,_t),fe}else _t.uniforms=it.getUniforms(A),k!==null&&A.isNodeMaterial&&k.build(A,Y,_t),A.onBeforeCompile(_t,T),fe=it.acquireProgram(_t,Tt),kt.set(Tt,fe),V.uniforms=_t.uniforms;const Dt=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Dt.clippingPlanes=tt.uniform),uh(A,_t),V.needsLights=Xf(A),V.lightsStateVersion=It,V.needsLights&&(Dt.ambientLightColor.value=X.state.ambient,Dt.lightProbe.value=X.state.probe,Dt.sunLights.value=X.state.sun,Dt.sunLightShadows.value=X.state.sunShadow,Dt.directionalLights.value=X.state.directional,Dt.directionalLightShadows.value=X.state.directionalShadow,Dt.spotLights.value=X.state.spot,Dt.spotLightShadows.value=X.state.spotShadow,Dt.rectAreaLights.value=X.state.rectArea,Dt.ltc_1.value=X.state.rectAreaLTC1,Dt.ltc_2.value=X.state.rectAreaLTC2,Dt.pointLights.value=X.state.point,Dt.pointLightShadows.value=X.state.pointShadow,Dt.hemisphereLights.value=X.state.hemi,Dt.sunShadowMatrix.value=X.state.sunShadowMatrix,Dt.sunShadowCascade.value=X.state.sunShadowCascade,Dt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Dt.spotLightMatrix.value=X.state.spotLightMatrix,Dt.spotLightMap.value=X.state.spotLightMap,Dt.pointShadowMatrix.value=X.state.pointShadowMatrix),V.numLightProbeGrids=hh(b.state.lightProbeGridArray),V.currentProgram=fe,V.uniformsList=null,fe}function Hf(A,O,Y,V,X){const yt=Pt.get(A),It=yt.currentProgram.id+","+V+","+X;let _t=yt.programVariants.get(It);return _t===void 0?(_t=ir(A,O,Y),yt.programVariants.set(It,_t)):(yt.currentProgram=_t,yt.uniformsList=null,yt.outputColorSpace=V,yt.toneMapping=X),_t}function dh(A){if(A.uniformsList===null){const O=A.currentProgram.getUniforms();A.uniformsList=Ha.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function uh(A,O){const Y=Pt.get(A);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function Vf(A,O,Y,V,X){O.isScene!==!0&&(O=Z),Jt.resetTextureUnits();const yt=O.fog,It=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?O.environment:null,_t=at===null?T.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:me.workingColorSpace,Tt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,kt=R.get(V.envMap||It,Tt),te=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,fe=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Dt=!!Y.morphAttributes.position,pe=!!Y.morphAttributes.normal,Be=!!Y.morphAttributes.color;let De=xi;V.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(De=T.toneMapping);const Ie=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,rn=Ie!==void 0?Ie.length:0,Nt=Pt.get(V),fn=b.state.lights;if(Pe===!0&&(Ce===!0||A!==et)){const Fe=A===et&&V.id===$;tt.setState(V,A,Fe)}let Me=!1,Hi=!1;V.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==fn.state.version||X.isBatchedMesh&&Nt.batching===!1||!X.isBatchedMesh&&Nt.batching===!0||X.isBatchedMesh&&Nt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Nt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Nt.instancing===!1||!X.isInstancedMesh&&Nt.instancing===!0||X.isSkinnedMesh&&Nt.skinning===!1||!X.isSkinnedMesh&&Nt.skinning===!0||X.isInstancedMesh&&Nt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Nt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Nt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Nt.instancingMorph===!1&&X.morphTexture!==null||Nt.envMap!==kt||V.fog===!0&&Nt.fog!==yt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==tt.numPlanes||Nt.numIntersection!==tt.numIntersection)||Nt.vertexAlphas!==te||Nt.vertexTangents!==fe||Nt.morphTargets!==Dt||Nt.morphNormals!==pe||Nt.morphColors!==Be||Nt.morphTargetsCount!==rn||Nt.numLightProbeGrids!==hh(b.state.lightProbeGridArray)?Me=!0:(Nt.outputColorSpace!==_t||Nt.toneMapping!==De)&&(Hi=!0):(Me=!0,Nt.__version=V.version);let an=Nt.currentProgram;(Me===!0||Hi===!0)&&(an=Hi===!0?Hf(V,O,X,_t,De):ir(V,O,X),k&&V.isNodeMaterial&&k.onUpdateProgram(V,an,Nt));let Qr=!1,wi=!1,Vi=!1;const xe=an.getUniforms(),je=Nt.uniforms;if(dt.useProgram(an.program)&&(Qr=!0,wi=!0,Vi=!0),V.id!==$&&($=V.id,wi=!0),Qr||et!==A){dt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),xe.setValue(I,"projectionMatrix",A.projectionMatrix),xe.setValue(I,"viewMatrix",A.matrixWorldInverse);const Ze=xe.map.cameraPosition;Ze!==void 0&&Ze.setValue(I,Qe.setFromMatrixPosition(A.matrixWorld)),le.logarithmicDepthBuffer&&xe.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&xe.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),et!==A&&(et=A,wi=!0,Vi=!0)}if(Nt.needsLights&&(fn.state.sunShadowMap.length>0&&xe.setValue(I,"sunShadowMap",fn.state.sunShadowMap,Jt),fn.state.directionalShadowMap.length>0&&xe.setValue(I,"directionalShadowMap",fn.state.directionalShadowMap,Jt),fn.state.spotShadowMap.length>0&&xe.setValue(I,"spotShadowMap",fn.state.spotShadowMap,Jt),fn.state.pointShadowMap.length>0&&xe.setValue(I,"pointShadowMap",fn.state.pointShadowMap,Jt)),X.isSkinnedMesh){xe.setOptional(I,X,"bindMatrix"),xe.setOptional(I,X,"bindMatrixInverse");const Fe=X.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),xe.setValue(I,"boneTexture",Fe.boneTexture,Jt))}X.isBatchedMesh&&(xe.setOptional(I,X,"batchingTexture"),xe.setValue(I,"batchingTexture",X._matricesTexture,Jt),xe.setOptional(I,X,"batchingIdTexture"),xe.setValue(I,"batchingIdTexture",X._indirectTexture,Jt),xe.setOptional(I,X,"batchingColorTexture"),X._colorsTexture!==null&&xe.setValue(I,"batchingColorTexture",X._colorsTexture,Jt));const Nn=Y.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&nt.update(X,Y,an),(wi||Nt.receiveShadow!==X.receiveShadow)&&(Nt.receiveShadow=X.receiveShadow,xe.setValue(I,"receiveShadow",X.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&O.environment!==null&&(je.envMapIntensity.value=O.environmentIntensity),je.dfgLUT!==void 0&&(je.dfgLUT.value=R_()),wi){if(xe.setValue(I,"toneMappingExposure",T.toneMappingExposure),Nt.needsLights&&Wf(je,Vi),yt&&V.fog===!0&&mt.refreshFogUniforms(je,yt),mt.refreshMaterialUniforms(je,V,pt,Bt,b.state.transmissionRenderTarget[A.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){const Fe=_;let Ze=0;for(const ci of b.state.lightProbeGridArray)ci.texture!==null&&(Fe.textures[Ze]=ci.texture,Fe.min[Ze]=ci.boundingBox.min,Fe.max[Ze]=ci.boundingBox.max,Fe.resolution[Ze]=ci.resolution,Ze++);for(const ci in Fe)Fe[ci].length=Ze;je.probesSH.value=Fe.textures,je.probesMin.value=Fe.min,je.probesMax.value=Fe.max,je.probesResolution.value=Fe.resolution}Ha.upload(I,dh(Nt),je,Jt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ha.upload(I,dh(Nt),je,Jt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&xe.setValue(I,"center",X.center),xe.setValue(I,"modelViewMatrix",X.modelViewMatrix),xe.setValue(I,"normalMatrix",X.normalMatrix),xe.setValue(I,"modelMatrix",X.matrixWorld),V.uniformsGroups!==void 0){const Fe=V.uniformsGroups;for(let Ze=0,ci=Fe.length;Ze<ci;Ze++){const ph=Fe[Ze];Wt.update(ph,an),Wt.bind(ph,an)}}return an}function Wf(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.sunLights.needsUpdate=O,A.sunLightShadows.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function Xf(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return at},this.setRenderTargetTextures=function(A,O,Y){const V=Pt.get(A);V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Pt.get(A.texture).__webglTexture=O,Pt.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){const Y=Pt.get(A);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,Y=0){at=A,W=O,z=Y;let V=null,X=!1,yt=!1;if(A){const _t=Pt.get(A);if(_t.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(I.FRAMEBUFFER,_t.__webglFramebuffer),rt.copy(A.viewport),Rt.copy(A.scissor),qt=A.scissorTest,dt.viewport(rt),dt.scissor(Rt),dt.setScissorTest(qt),$=-1;return}else if(_t.__webglFramebuffer===void 0)Jt.setupRenderTarget(A);else if(_t.__hasExternalTextures)Jt.rebindTextures(A,Pt.get(A.texture).__webglTexture,Pt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const te=A.depthTexture;if(_t.__boundDepthTexture!==te){if(te!==null&&Pt.has(te)&&(A.width!==te.image.width||A.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(A)}}const Tt=A.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(yt=!0);const kt=Pt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(kt[O])?V=kt[O][Y]:V=kt[O],X=!0):A.samples>0&&Jt.useMultisampledRTT(A)===!1?V=Pt.get(A).__webglMultisampledFramebuffer:Array.isArray(kt)?V=kt[Y]:V=kt,rt.copy(A.viewport),Rt.copy(A.scissor),qt=A.scissorTest}else rt.copy(Ut).multiplyScalar(pt).floor(),Rt.copy(re).multiplyScalar(pt).floor(),qt=de;if(Y!==0&&(V=B),dt.bindFramebuffer(I.FRAMEBUFFER,V)&&dt.drawBuffers(A,V),dt.viewport(rt),dt.scissor(Rt),dt.setScissorTest(qt),X){const _t=Pt.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+O,_t.__webglTexture,Y)}else if(yt){const _t=O;for(let Tt=0;Tt<A.textures.length;Tt++){const kt=Pt.get(A.textures[Tt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Tt,kt.__webglTexture,Y,_t)}}else if(A!==null&&Y!==0){const _t=Pt.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,_t.__webglTexture,Y)}$=-1};function fh(A){const O=Pt.get(A);return(O.__readFormat!==A.format||O.__readType!==A.type)&&(O.__readFormat=A.format,O.__readType=A.type,O.__formatReadable=le.textureFormatReadable(A.format),O.__typeReadable=le.textureTypeReadable(A.type)),O}this.readRenderTargetPixels=function(A,O,Y,V,X,yt,It,_t=0){if(!(A&&A.isWebGLRenderTarget)){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&It!==void 0&&(Tt=Tt[It],Array.isArray(Tt)&&(Tt=Tt[0])),Tt){dt.bindFramebuffer(I.FRAMEBUFFER,Tt);try{const kt=A.textures[_t],te=kt.format,fe=kt.type;A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+_t);const Dt=fh(kt);if(Dt.__formatReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Dt.__typeReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-V&&Y>=0&&Y<=A.height-X&&I.readPixels(O,Y,V,X,ut.convert(te),ut.convert(fe),yt)}finally{const kt=at!==null?Pt.get(at).__webglFramebuffer:null;dt.bindFramebuffer(I.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(A,O,Y,V,X,yt,It,_t=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&It!==void 0&&(Tt=Tt[It],Array.isArray(Tt)&&(Tt=Tt[0])),Tt)if(O>=0&&O<=A.width-V&&Y>=0&&Y<=A.height-X){dt.bindFramebuffer(I.FRAMEBUFFER,Tt);const kt=A.textures[_t],te=kt.format,fe=kt.type;A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+_t);const Dt=fh(kt);if(Dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const pe=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,pe),I.bufferData(I.PIXEL_PACK_BUFFER,yt.byteLength,I.STREAM_READ),I.readPixels(O,Y,V,X,ut.convert(te),ut.convert(fe),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);const Be=at!==null?Pt.get(at).__webglFramebuffer:null;dt.bindFramebuffer(I.FRAMEBUFFER,Be);const De=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await _p(I,De,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,pe),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,yt),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(pe),I.deleteSync(De),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,Y=0){const V=Math.pow(2,-Y),X=Math.floor(A.image.width*V),yt=Math.floor(A.image.height*V),It=O!==null?O.x:0,_t=O!==null?O.y:0;Jt.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,Y,0,0,It,_t,X,yt),dt.unbindTexture()},this.copyTextureToTexture=function(A,O,Y=null,V=null,X=0,yt=0){let It,_t,Tt,kt,te,fe,Dt,pe,Be;const De=A.isCompressedTexture?A.mipmaps[yt]:A.image;if(Y!==null)It=Y.max.x-Y.min.x,_t=Y.max.y-Y.min.y,Tt=Y.isBox3?Y.max.z-Y.min.z:1,kt=Y.min.x,te=Y.min.y,fe=Y.isBox3?Y.min.z:0;else{const xe=Math.pow(2,-X);It=Math.floor(De.width*xe),_t=Math.floor(De.height*xe),A.isDataArrayTexture?Tt=De.depth:A.isData3DTexture?Tt=Math.floor(De.depth*xe):Tt=1,kt=0,te=0,fe=0}V!==null?(Dt=V.x,pe=V.y,Be=V.z):(Dt=0,pe=0,Be=0);const Ie=ut.convert(O.format),rn=ut.convert(O.type);let Nt;O.isData3DTexture?(Jt.setTexture3D(O,0),Nt=I.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Jt.setTexture2DArray(O,0),Nt=I.TEXTURE_2D_ARRAY):(Jt.setTexture2D(O,0),Nt=I.TEXTURE_2D),dt.activeTexture(I.TEXTURE0),dt.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,O.flipY),dt.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),dt.pixelStorei(I.UNPACK_ALIGNMENT,O.unpackAlignment);const fn=dt.getParameter(I.UNPACK_ROW_LENGTH),Me=dt.getParameter(I.UNPACK_IMAGE_HEIGHT),Hi=dt.getParameter(I.UNPACK_SKIP_PIXELS),an=dt.getParameter(I.UNPACK_SKIP_ROWS),Qr=dt.getParameter(I.UNPACK_SKIP_IMAGES);dt.pixelStorei(I.UNPACK_ROW_LENGTH,De.width),dt.pixelStorei(I.UNPACK_IMAGE_HEIGHT,De.height),dt.pixelStorei(I.UNPACK_SKIP_PIXELS,kt),dt.pixelStorei(I.UNPACK_SKIP_ROWS,te),dt.pixelStorei(I.UNPACK_SKIP_IMAGES,fe);const wi=A.isDataArrayTexture||A.isData3DTexture,Vi=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){const xe=Pt.get(A),je=Pt.get(O),Nn=Pt.get(xe.__renderTarget),Fe=Pt.get(je.__renderTarget);dt.bindFramebuffer(I.READ_FRAMEBUFFER,Nn.__webglFramebuffer),dt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Ze=0;Ze<Tt;Ze++)wi&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Pt.get(A).__webglTexture,X,fe+Ze),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Pt.get(O).__webglTexture,yt,Be+Ze)),I.blitFramebuffer(kt,te,kt+It,te+_t,Dt,pe,Dt+It,pe+_t,I.DEPTH_BUFFER_BIT,I.NEAREST);dt.bindFramebuffer(I.READ_FRAMEBUFFER,null),dt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(X!==0||A.isRenderTargetTexture||Pt.has(A)){const xe=Pt.get(A),je=Pt.get(O);dt.bindFramebuffer(I.READ_FRAMEBUFFER,P),dt.bindFramebuffer(I.DRAW_FRAMEBUFFER,G);for(let Nn=0;Nn<Tt;Nn++)wi?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,xe.__webglTexture,X,fe+Nn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,xe.__webglTexture,X),Vi?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,je.__webglTexture,yt,Be+Nn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,je.__webglTexture,yt),X!==0?I.blitFramebuffer(kt,te,kt+It,te+_t,Dt,pe,Dt+It,pe+_t,I.COLOR_BUFFER_BIT,I.NEAREST):Vi?I.copyTexSubImage3D(Nt,yt,Dt,pe,Be+Nn,kt,te,It,_t):I.copyTexSubImage2D(Nt,yt,Dt,pe,kt,te,It,_t);dt.bindFramebuffer(I.READ_FRAMEBUFFER,null),dt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Vi?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(Nt,yt,Dt,pe,Be,It,_t,Tt,Ie,rn,De.data):O.isCompressedArrayTexture?I.compressedTexSubImage3D(Nt,yt,Dt,pe,Be,It,_t,Tt,Ie,De.data):I.texSubImage3D(Nt,yt,Dt,pe,Be,It,_t,Tt,Ie,rn,De):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,yt,Dt,pe,It,_t,Ie,rn,De.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,yt,Dt,pe,De.width,De.height,Ie,De.data):I.texSubImage2D(I.TEXTURE_2D,yt,Dt,pe,It,_t,Ie,rn,De);dt.pixelStorei(I.UNPACK_ROW_LENGTH,fn),dt.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Me),dt.pixelStorei(I.UNPACK_SKIP_PIXELS,Hi),dt.pixelStorei(I.UNPACK_SKIP_ROWS,an),dt.pixelStorei(I.UNPACK_SKIP_IMAGES,Qr),yt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&I.generateMipmap(Nt),dt.unbindTexture()},this.initRenderTarget=function(A){Pt.get(A).__webglFramebuffer===void 0&&Jt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Jt.setTextureCube(A,0):A.isData3DTexture?Jt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Jt.setTexture2DArray(A,0):Jt.setTexture2D(A,0),dt.unbindTexture()},this.resetState=function(){W=0,z=0,at=null,dt.reset(),gt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}}const Ar={fire:{body:3805712,crest:9054738,belly:16742958,glow:16731402,eye:16757575,horn:16767408,membrane:12071450,metal:.18,rough:.5,aura:16747068,trim:16756838,vein:16734738},ice:{body:12446203,crest:8835048,belly:15399679,glow:6740223,eye:8382719,horn:14677759,membrane:13497087,metal:.1,rough:.18,aura:9430783,trim:11136255,vein:6740223},thunder:{body:2760530,crest:4928399,belly:11046143,glow:9067775,eye:13215487,horn:15787775,membrane:8019199,metal:.3,rough:.4,aura:12291327,trim:14204159,vein:10120191},forest:{body:2046492,crest:4156207,belly:10933118,glow:9429098,eye:14090127,horn:13624224,membrane:7315274,metal:.08,rough:.72,aura:10933118,trim:14217384,vein:9429098},gold:{body:8014352,crest:16761405,belly:16770979,glow:16756766,eye:16765788,horn:16773304,membrane:16766826,metal:.95,rough:.24,aura:16765788,trim:16771494,vein:16761405},diamond:{body:1316143,crest:3092324,belly:14676991,glow:11136255,eye:16748512,horn:16777215,membrane:13235711,metal:.6,rough:.14,aura:14676991,trim:16777215,vein:10478847},white:{body:15918802,crest:14470067,belly:16775920,glow:16770754,eye:16766874,horn:16774886,membrane:16775404,metal:.12,rough:.45,aura:16770754,trim:16774108,vein:16767400},spotted:{body:3123354,crest:1933175,belly:11071712,glow:7336148,eye:10483164,horn:14286838,membrane:9431256,metal:.22,rough:.4,aura:10483164,trim:14286838,vein:7336148}};function Ia(i){return Ar[i]||Ar.white}const L_={common:0,rare:1,epic:2,legendary:3};function ks(i,t,e,n=16,s=8){const r=new Zu(i.map(u=>new F(...u))),a=r.computeFrenetFrames(n,!1),o=[],l=[],c=[],h=new F,d=new F;for(let u=0;u<=n;u++){const p=u/n;r.getPoint(p,h);const v=t+(e-t)*p,m=a.normals[Math.min(u,a.normals.length-1)],g=a.binormals[Math.min(u,a.binormals.length-1)];for(let x=0;x<=s;x++){const y=x/s*Math.PI*2;d.set(Math.cos(y)*m.x+Math.sin(y)*g.x,Math.cos(y)*m.y+Math.sin(y)*g.y,Math.cos(y)*m.z+Math.sin(y)*g.z).normalize(),o.push(h.x+d.x*v,h.y+d.y*v,h.z+d.z*v),l.push(d.x,d.y,d.z)}}for(let u=0;u<n;u++)for(let p=0;p<s;p++){const v=u*(s+1)+p,m=v+s+1;c.push(v,m,v+1,m,m+1,v+1)}const f=new be;return f.setAttribute("position",new ne(o,3)),f.setAttribute("normal",new ne(l,3)),f.setIndex(c),f}function vn(i,t={}){var e,n,s,r,a,o;return new Gt({color:i,flatShading:t.flat!==!1,metalness:(e=t.metal)!=null?e:.2,roughness:(n=t.rough)!=null?n:.5,emissive:(s=t.emissive)!=null?s:0,emissiveIntensity:(r=t.emissiveIntensity)!=null?r:.6,transparent:!!t.transparent,opacity:(a=t.opacity)!=null?a:1,side:(o=t.side)!=null?o:Zn,depthWrite:t.depthWrite!==!1})}function Da(i,t){const e=new tf(i.map(([r,a])=>new bt(r,a))),n=new kc(e,8),s=new N(n,t);return s.rotation.x=-Math.PI/2,s}function Fd(i,t,e){const n=new oe,s=.35+e*.24,r=vn(t.membrane,{flat:!1,metal:t.metal*.6,rough:t.rough,emissive:t.glow,emissiveIntensity:.12+e*.1,transparent:!0,opacity:.94,side:ye}),a=vn(t.horn,{metal:.25,rough:.45,emissive:t.glow,emissiveIntensity:.1}),o=(d,f,u=.028)=>{const p=new F(f[0]-d[0],f[1]-d[1],f[2]-d[2]),v=p.length(),m=new ze(u*.55,u,v,6),g=new N(m,a);return g.position.set((d[0]+f[0])/2,(d[1]+f[1])/2,(d[2]+f[2])/2),g.quaternion.setFromUnitVectors(new F(0,1,0),p.normalize()),n.add(g),g};if(i==="ice"||i==="diamond"){const d=vn(i==="ice"?14219007:16777215,{metal:.5,rough:.08,emissive:t.glow,emissiveIntensity:.35+e*.12,transparent:!0,opacity:.92}),f=[[1.15,.1,-.16,.36],[.95,.24,-.42,.29],[.78,.02,-.66,.24],[.5,.36,-.5,.18]];for(const[u,p,v,m]of f){const g=new Ve(m,u,4,1),x=new N(g,d);x.position.set(u*.48,p+.1,v*.5),x.rotation.z=-Math.PI/2+.22,x.rotation.x=v*.9,x.rotation.y=Math.PI/4,n.add(x)}return o([.05,.1,0],[.85,.16,-.18],.035),n}if(i==="forest"){const d=vn(t.membrane,{flat:!1,rough:.62,metal:.05,emissive:t.glow,emissiveIntensity:.16,side:ye});for(const[f,u]of[[0,1.05,.46,.2],[-.34,.92,.38,.16],[.34,.86,.34,.14]].entries()){const[p,v,m,g]=u,x=Da([[0,0],[v*.45,m],[v,.02],[v*.45,-m]],d);x.position.set(.06,g+.12+f*.02,p),x.rotation.z=-.06*f,n.add(x),o([.02,g+.12,p],[v*.92,g+.14,p],.018)}return n}if(i==="white"||i==="gold"){const d=vn(i==="gold"?16769162:t.membrane,{flat:!1,metal:i==="gold"?.85:.1,rough:i==="gold"?.3:.55,emissive:t.glow,emissiveIntensity:.16+e*.08,side:ye});for(let f=0;f<6;f++){const u=.55+f*.14,p=Da([[0,0],[u*.5,.17],[u,.05],[u*.5,-.15]],d);p.position.set(.05,.14+f*.035,-.05-f*.1),p.rotation.z=-.12+f*.1,p.rotation.y=-.12*f,n.add(p)}return o([.02,.12,0],[.95,.3,-.42],.03),n}if(i==="spotted"){const d=Da([[0,0],[.55,.36],[1.05,.2],[1,-.28],[.5,-.4],[.06,-.16]],r);d.position.set(.04,.12,-.06),n.add(d);const f=vn(16777215,{emissive:t.glow,emissiveIntensity:.9,rough:.3}),u=[[.4,-.02],[.62,.16],[.78,-.16],[.9,.04]];for(const[p,v]of u){const m=new N(new ee(.045,6,5),f);m.position.set(p,.2,v-.02),n.add(m)}return o([.03,.14,0],[.92,.2,-.08],.03),n}const l=i==="thunder"?.06:.03,c=Da([[0,0],[.3,-.18],[.82,-.2],[1.32,-.04],[1.16,.24+l],[1.24,.46+l],[.96,.36],[1,.66+l],[.72,.5],[.74,.82+l],[.46,.6],[.4,.9+l],[.16,.62],[.02,.68]],r);c.position.set(.02,.12,-.02),n.add(c),o([.02,.12,0],[.46,.12,-.14]),o([.46,.12,-.14],[1.3,.12,-.04],.022),o([.46,.12,-.14],[.72,.1,.5],.016),o([.02,.12,0],[.16,.1,.62],.02);const h=new N(new Ve(.055,.22,5),vn(t.trim,{emissive:t.glow,emissiveIntensity:.7+s*.4,metal:.6,rough:.2}));return h.position.set(1.34,.16,-.04),h.rotation.z=-Math.PI/2+.3,n.add(h),n}function I_(i,t,e,n){const s=new oe,r=vn(t.horn,{metal:i==="gold"?.9:.25,rough:i==="gold"?.25:.42,emissive:t.glow,emissiveIntensity:i==="gold"?.2:.08+e*.05}),a=n;if(i==="forest")return s.add(new N(ks([[0,0,0],[a*.08,.16,-.04],[a*.14,.34,-.14]],.05,.022),r)),s.add(new N(ks([[a*.08,.16,-.04],[a*.2,.28,-.02],[a*.26,.38,.04]],.028,.008),r)),s.add(new N(ks([[a*.12,.26,-.1],[a*.05,.4,-.16],[a*.02,.5,-.24]],.022,.007),r)),s;if(i==="ice"||i==="diamond"){const l=[[0,.26,-.02,.075,.16],[a*.1,.2,-.08,.06,-.5],[a*.02,.18,-.14,.05,1]];for(const[c,h,d,f,u]of l){const p=new N(new Ve(f,h,5),vn(i==="ice"?14677759:16777215,{metal:.4,rough:.1,emissive:t.glow,emissiveIntensity:.4,transparent:!0,opacity:.95}));p.position.set(c,h*.4,d),p.rotation.z=u*.4+a*.25,p.rotation.x=-.3,s.add(p)}return s}if(i==="thunder"){const l=[[0,0,0],[a*.1,.14,-.02],[a*.02,.24,-.1],[a*.16,.36,-.14],[a*.06,.46,-.22]];return s.add(new N(ks(l,.06,.006,18,6),r)),s}if(i==="gold"){const l=new N(new Ve(.09,.3,6),r);l.position.set(a*.09,.2,0),l.rotation.z=a*.25,s.add(l);const c=new N(new Hn(.045,0),vn(16731501,{emissive:16723285,emissiveIntensity:1.2,metal:.8,rough:.15}));return c.position.set(a*.09,.12,.05),s.add(c),s}if(i==="spotted"){const l=new N(new Gn(.06,.1,4,8),r);return l.position.set(a*.11,.1,-.02),l.rotation.z=a*.3,s.add(l),s}const o=[[0,0,0],[a*.1,.16,-.05],[a*.18,.3,-.18],[a*.2,.36,-.34]];return s.add(new N(ks(o,.07,.008,18,7),r)),s}function D_(i,t={}){var Ne;const e=yi(i),n=Ia(e),s=L_[i.rarity]||0,r=(ei[`wings:${i.parts.wings}`]||{}).element||e,a=(ei[`horns:${i.parts.horns}`]||{}).element||e,o=(ei[`eyes:${i.parts.eyes}`]||{}).element||e,l=(ei[`acc:${i.parts.acc}`]||{}).element||e,c=(ei[`bg:${i.parts.bg}`]||{}).element||e,h=new oe,d=new oe;h.add(d);const f=((Ne=t.scale)!=null?Ne:1)*(.98+s*.06);h.scale.setScalar(f);const u=vn(n.body,{metal:n.metal+s*.04,rough:n.rough,emissive:n.vein,emissiveIntensity:.06+s*.05}),p=vn(n.crest,{metal:n.metal*.8,rough:n.rough*.9,emissive:n.glow,emissiveIntensity:.1+s*.06}),v=vn(n.belly,{metal:n.metal*.4,rough:Math.max(.2,n.rough*.8),emissive:n.glow,emissiveIntensity:.12+s*.08}),m=new N(new ee(.38,14,10),u);m.scale.set(1,.84,1.34),m.position.set(0,.98,-.12),d.add(m);const g=new N(new ee(.33,12,9),u);g.scale.set(.94,.86,1.02),g.position.set(0,.9,-.52),d.add(g);const x=new N(new ee(.29,12,9),u);x.scale.set(.95,.98,.92),x.position.set(0,1.08,.26),d.add(x);const y=new N(new ee(.24,12,9),v);y.scale.set(.66,.92,.46),y.position.set(0,.84,.44),d.add(y);for(let Z=0;Z<3;Z++){const ot=new N(new Ae(.26-Z*.05,.03,.1),p);ot.position.set(0,.72+Z*.12,.5-Z*.015),ot.rotation.x=.3,d.add(ot)}for(let Z=0;Z<5;Z++){const ot=new N(new Ve(.05-Z*.005,.2-Z*.02,5),p);ot.position.set(0,1.28-Z*.045,.02-Z*.18),ot.rotation.x=-.4-Z*.1,d.add(ot)}const _=vn(n.horn,{metal:.4,rough:.35}),S=[],b=(Z,ot,Lt)=>{const I=new oe,zt=new N(new Gn(.125,.2,4,8),u);zt.position.y=-.02,Lt||zt.scale.set(1.15,1,1.1),I.add(zt);const Vt=new N(new Gn(.085,.24,4,8),u);Vt.position.set(0,-.26,Lt?.02:-.02),I.add(Vt);const le=new N(new Ae(.17,.07,.24),u);le.position.set(0,-.42,.06),I.add(le);for(let dt=-1;dt<=1;dt++){const Kt=new N(new Ve(.022,.08,4),_);Kt.position.set(dt*.055,-.43,.19),Kt.rotation.x=Math.PI/2.1,I.add(Kt)}return I.position.set(Z,.5,ot),I.rotation.z=Z>0?-.08:.08,d.add(I),S.push(I),I};b(.24,.26,!0),b(-.24,.26,!0),b(.28,-.42,!1),b(-.28,-.42,!1);const M=new N(ks([[0,1.16,.28],[0,1.36,.4],[0,1.52,.5]],.145,.095,10,9),u);d.add(M);const w=new oe;w.position.set(0,1.66,.58),d.add(w);const C=new N(new ee(.165,12,10),u);C.scale.set(1,.95,1.15),w.add(C);for(const Z of[-1,1]){const ot=new N(new Ae(.1,.045,.14),p);ot.position.set(Z*.085,.085,.07),ot.rotation.z=Z*.3,ot.rotation.x=.1,w.add(ot)}const T=new N(new ze(.052,.082,.24,8),u);T.rotation.x=Math.PI/2,T.position.set(0,-.045,.18),w.add(T);const L=new N(new ee(.055,8,6),u);L.scale.set(1,.82,.8),L.position.set(0,-.045,.3),w.add(L);for(const Z of[-1,1]){const ot=new N(new ee(.016,5,4),new $t({color:1182228}));ot.position.set(Z*.024,-.025,.335),w.add(ot)}const k=new N(new Ae(.1,.038,.2),v);k.position.set(0,-.1,.17),w.add(k);const B=new N(new Ae(.095,.012,.15),new $t({color:1707288}));B.position.set(0,-.08,.19),w.add(B);for(const Z of[-1,1]){const ot=new N(new Ve(.028,.13,4),p);ot.position.set(Z*.18,-.02,-.01),ot.rotation.z=Z*-1.5,ot.rotation.y=Z*.4,w.add(ot)}const P=Ar[o]||n,G=new Gt({color:P.eye,emissive:P.eye,emissiveIntensity:2.4+s*.4,roughness:.15,metalness:.1,toneMapped:!1}),W=new $t({color:656912,toneMapped:!1});for(const Z of[-1,1]){const ot=new N(new ee(.062,10,8),G);ot.position.set(Z*.105,.03,.095),ot.scale.set(.55,1,.85),ot.rotation.z=Z*.3,ot.rotation.y=Z*-.3,w.add(ot);const Lt=new N(new Ae(.013,.07,.02),W);Lt.position.set(Z*.128,.03,.115),Lt.rotation.z=Z*.3,w.add(Lt);const I=new Gh(new sc({map:Tr(),color:P.eye,blending:Qt,transparent:!0,depthWrite:!1,opacity:.5,toneMapped:!1}));I.scale.setScalar(.3),I.position.set(Z*.12,.03,.12),w.add(I)}for(const Z of[-1,1]){const ot=I_(a,Ia(a),s,Z);ot.position.set(Z*.085,.085,-.05),ot.rotation.x=-.22,ot.scale.setScalar(.92),w.add(ot)}const z=new oe,at=new oe;z.rotation.x=-.3,at.rotation.x=-.3,z.position.set(-.24,.96,-.24),at.position.set(.24,.96,-.24),z.scale.setScalar(.82),at.scale.setScalar(.82),z.add(Fd(r,Ia(r),s));const $=Fd(r,Ia(r),s);$.scale.x=-1,at.add($),d.add(z,at);const et=[],rt=new oe;rt.position.set(0,.84,-.74),d.add(rt);let Rt=rt,qt=.12;for(let Z=0;Z<6;Z++){const ot=new oe,Lt=.2-Z*.015,I=new N(new Ve(qt,Lt+.06,7),Z%2?p:u);I.rotation.x=Math.PI/2,I.position.z=-Lt/2-.02,ot.add(I);const zt=new N(new Ve(.025,.09,4),p);zt.position.set(0,qt*.85,-Lt*.5),zt.rotation.x=-.4,ot.add(zt),ot.position.z=Z===0?0:-.16,Rt.add(ot),Rt=ot,et.push(ot),qt*=.78}const J=new N(new Ve(.085,.24,5),p);J.rotation.x=-Math.PI/2,J.position.z=-.18,Rt.add(J);const ft=Ar[l]||n,wt=vn(s>=2?16769162:ft.trim,{metal:.9,rough:.28,emissive:ft.glow,emissiveIntensity:.3}),Bt=new N(new He(.18,.03,6,18),wt);Bt.position.set(0,1.2,.34),Bt.rotation.x=Math.PI/2-.4,d.add(Bt);const pt=new N(new Hn(.075,0),new Gt({color:ft.trim,emissive:ft.glow,emissiveIntensity:1.3,metalness:.7,roughness:.15,toneMapped:!1}));pt.position.set(0,1.03,.46),d.add(pt);const Ft=new Gh(new sc({map:Tr(),color:ft.glow,blending:Qt,transparent:!0,depthWrite:!1,opacity:.6,toneMapped:!1}));Ft.scale.setScalar(.34),Ft.position.copy(pt.position),d.add(Ft);const _e=new N(new He(.52,.01,4,48),new $t({color:(Ar[c]||n).aura,transparent:!0,opacity:.5+s*.1,blending:Qt,depthWrite:!1,toneMapped:!1}));_e.position.set(0,1.14,-.66),_e.rotation.x=.12,d.add(_e);const Ut=new N(new qr(.6,.74,40),new $t({color:N_(i.rarity),transparent:!0,opacity:.34+s*.14,blending:Qt,side:ye,depthWrite:!1,toneMapped:!1}));Ut.rotation.x=-Math.PI/2,Ut.position.y=.03,h.add(Ut);let re=null,de=null;if(t.aura!==!1){const ot=new Float32Array(210),Lt=new Float32Array(210);for(let Vt=0;Vt<70;Vt++)Lt[Vt*3]=Math.random()*Math.PI*2,Lt[Vt*3+1]=.5+Math.random()*1.5,Lt[Vt*3+2]=.4+Math.random()*.62,ot[Vt*3+1]=Math.random()*2;const I=new be;I.setAttribute("position",new Xe(ot,3));const zt=new oo({size:.15+s*.015,map:Tr(),color:n.aura,transparent:!0,depthWrite:!1,blending:Qt,opacity:.9,sizeAttenuation:!0,toneMapped:!1});re=new Dc(I,zt),re.frustumCulled=!1,h.add(re),de={arr:ot,seeds:Lt,count:70,geo:I}}const ie=new Re;ie.position.set(0,-.03,.34),w.add(ie);let se=Math.random()*10,Pe=0;const Ce={moving:0,hurt:0};function Le(Z,ot={}){var dt;if(se+=Z,Ce.moving+=(((dt=ot.moving)!=null?dt:0)-Ce.moving)*Math.min(1,Z*8),ot.aim!==void 0){let Kt=ot.aim-h.rotation.y;for(;Kt>Math.PI;)Kt-=Math.PI*2;for(;Kt<-Math.PI;)Kt+=Math.PI*2;h.rotation.y+=Kt*Math.min(1,Z*12)}ot.hurt&&(Ce.hurt=Math.min(1,Ce.hurt+ot.hurt));const Lt=Ce.moving,I=ot.haste||0,zt=7+Lt*5+I*6,Vt=.42+Lt*.26+I*.22;z.rotation.z=.36+Math.sin(se*zt)*Vt*.45,at.rotation.z=-.36-Math.sin(se*zt)*Vt*.45,z.rotation.y=.2+Math.sin(se*zt+.6)*.07,at.rotation.y=-.2-Math.sin(se*zt+.6)*.07,d.position.y=Math.sin(se*2.1)*.022+Math.abs(Math.sin(se*9))*.05*Lt,d.rotation.x=-Lt*.09+Math.sin(se*2.1)*.01,d.rotation.z=Math.sin(se*4.2)*.018*(.4+Lt),S.forEach((Kt,Pt)=>{Kt.rotation.x=Math.sin(se*12+(Pt%2?Math.PI:0))*.42*Lt}),et.forEach((Kt,Pt)=>{Kt.rotation.y=Math.sin(se*3.2-Pt*.55)*(.1+Lt*.08)+(Pt===0?-(ot.turnLag||0):0),Kt.rotation.x=Math.sin(se*2.4-Pt*.4)*.04});let le=0;if(ot.aim!==void 0){for(le=ot.aim-h.rotation.y;le>Math.PI;)le-=Math.PI*2;for(;le<-Math.PI;)le+=Math.PI*2;le=Math.max(-.45,Math.min(.45,le))}if(w.rotation.y+=(le*.55-w.rotation.y)*Math.min(1,Z*6),w.rotation.x=Math.sin(se*2.3)*.03,ot.attack&&(Pe=1),Pe>0){Pe=Math.max(0,Pe-Z*6);const Kt=Math.sin(Pe*Math.PI);w.position.z=.64+Kt*.06,k.scale.y=1+Kt*2.2,k.position.y=-.105-Kt*.025}else w.position.z=.64,k.scale.y=1,k.position.y=-.105;if(Ce.hurt>0&&(Ce.hurt=Math.max(0,Ce.hurt-Z*4),u.emissiveIntensity=.06+Ce.hurt*1.5,u.emissive.setHex(Ce.hurt>.02?16723789:n.vein)),_e.rotation.z+=Z*.5,_e.material.opacity=.26+Math.sin(se*2)*.09+s*.07,pt.rotation.y+=Z*1.4,Ft.material.opacity=.42+Math.sin(se*3)*.16,Ut.material.opacity=.22+Math.sin(se*1.7)*.06+s*.08,Ut.rotation.z+=Z*.25,re){const Kt=de.arr;for(let Pt=0;Pt<de.count;Pt++){const Jt=de.seeds[Pt*3],R=de.seeds[Pt*3+1],E=de.seeds[Pt*3+2],H=.35+Pt%5*.06;let lt=Kt[Pt*3+1]+Z*H;lt>R&&(lt=.05),Kt[Pt*3+1]=lt;const it=Jt+se*(.5+Pt%3*.2);Kt[Pt*3]=Math.cos(it)*(E+.12)*(.6+lt*.35),Kt[Pt*3+2]=Math.sin(it)*(E+.12)*(.6+lt*.35)}de.geo.attributes.position.needsUpdate=!0,re.material.opacity=.55+Math.sin(se*2.4)*.15+I*.3}}function Qe(){h.traverse(Z=>{Z.geometry&&Z.geometry.dispose(),Z.material&&(Array.isArray(Z.material)?Z.material:[Z.material]).forEach(Lt=>{Lt.map&&Lt.map.dispose&&Lt.map.dispose(),Lt.dispose()})})}return{group:h,update:Le,dispose:Qe,mouth:ie,headG:w,bodyG:d,state:Ce}}function N_(i){return{common:11122895,rare:4180223,epic:11957247,legendary:16765517}[i]||11122895}function Tr(){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25,"rgba(255,255,255,0.85)"),n.addColorStop(.55,"rgba(255,255,255,0.25)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64);const s=new Nc(t);return s.needsUpdate=!0,s}function U_(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new be;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){const d=i[h];let f=0,u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0;const d=[];for(let f=0;f<i.length;++f){const u=i[f].index;for(let p=0;p<u.count;++p)d.push(u.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(d)}for(const h in r){const d=kd(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in a){const d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){const u=[];for(let v=0;v<a[h].length;++v)u.push(a[h][v][f]);const p=kd(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function kd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new Xe(a,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const d=l/e;for(let f=0,u=h.count;f<u;f++)for(let p=0;p<e;p++){const v=h.getComponent(f,p);o.setComponent(f+d,p,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}function st(i,t){const e=new Ot(t),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)s[r*3]=e.r,s[r*3+1]=e.g,s[r*3+2]=e.b;return i.setAttribute("color",new Xe(s,3)),i}function Te(i,t,e,n=.85){i.computeBoundingBox();const s=i.boundingBox,r=s.min.y,a=Math.max(1e-4,s.max.y-r),o=new Ot(t),l=new Ot(e),c=new Ot,h=i.attributes.position,d=h.count,f=new Float32Array(d*3);for(let u=0;u<d;u++){const p=Math.pow(Math.min(1,Math.max(0,(h.getY(u)-r)/a)),n);c.copy(l).lerp(o,p),f[u*3]=c.r,f[u*3+1]=c.g,f[u*3+2]=c.b}return i.setAttribute("color",new Xe(f,3)),i}function Dn(i){const t=i.map(n=>(n.attributes.normal||n.computeVertexNormals(),n.deleteAttribute("uv"),n.index?n.toNonIndexed():n)),e=U_(t,!1);return e||console.error("[enemies3d] merge failed"),e}function q(i,{pos:t=[0,0,0],rot:e=[0,0,0],scale:n=[1,1,1]}={}){const s=new ge,r=new cs().setFromEuler(new oi(e[0],e[1],e[2]));return s.compose(new F(t[0],t[1],t[2]),r,new F(n[0],n[1],n[2])),i.applyMatrix4(s),i}const Ht=(i,t,e)=>new Ae(i,t,e),Ct=(i,t=10,e=8)=>new ee(i,t,e),Yt=(i,t,e=5)=>new Ve(i,t,e),Mn=(i,t,e=4,n=6)=>new Gn(i,t,e,n),Cr=(i,t=0)=>new Ks(i,t);function F_(){const i=[],t=new ee(.42,14,10);t.applyMatrix4(new ge().makeScale(1,.82,1)),i.push(Te(q(t,{pos:[0,.31,0]}),11141010,2783804));const e=new ee(.45,14,6);return e.applyMatrix4(new ge().makeScale(1,.3,1)),i.push(Te(q(e,{pos:[0,.13,0]}),7659644,2056494)),Dn(i)}function k_(){const i=[];i.push(Te(q(Ct(.18,10,8),{pos:[0,.27,0]}),10354566,3116869,1.5));for(let t=0;t<3;t++){const e=t*2.1;i.push(st(q(Ct(.045,6,5),{pos:[Math.sin(e)*.09,.21+t*.06,Math.cos(e)*.09]}),15794140))}return Dn(i)}function O_(){const i=[],t=new ee(.075,8,6);t.applyMatrix4(new ge().makeScale(1.5,.55,.9)),i.push(st(q(t,{pos:[-.15,.45,.32],rot:[.35,0,.3]}),16056304));for(let n=0;n<3;n++){const s=-.6+n*.6;i.push(st(q(Ct(.045-n*.006,6,5),{pos:[Math.sin(s)*.31,.2+n*.08,Math.cos(s)*.31]}),15007702))}for(const n of[-1,1])i.push(st(q(Ct(.095,8,6),{pos:[n*.145,.35,.345]}),16646141)),i.push(st(q(Ct(.058,7,6),{pos:[n*.148,.345,.405]}),397578)),i.push(st(q(Ct(.024,5,4),{pos:[n*.122,.382,.442]}),16777215));const e=new ee(.055,8,6);e.applyMatrix4(new ge().makeScale(1.3,.42,.32)),i.push(st(q(e,{pos:[0,.235,.395]}),997914));for(let n=0;n<4;n++){const s=-1.1+n*.72;i.push(st(q(Ct(.07-n*.008,6,5),{pos:[Math.sin(s)*.36,.08,Math.cos(s)*.34]}),5882472))}return Dn(i)}function z_(){const i=[];i.push(Te(q(Ct(.26,10,8),{pos:[0,.5,0],scale:[1,1.12,.86]}),9355861,4023591)),i.push(Te(q(Ct(.17,8,6),{pos:[0,.63,-.12]}),8368711,4023591)),i.push(Te(q(Ct(.24,11,9),{pos:[0,.86,.01],scale:[1,1.02,1]}),11065706,5541935)),i.push(st(q(Ht(.3,.055,.14),{pos:[0,.95,.13],rot:[.18,0,0]}),6529082)),i.push(st(q(Yt(.055,.14,5),{pos:[0,.86,.22],rot:[Math.PI/2.4,0,0]}),10930542));for(const t of[-1,1])i.push(st(q(Yt(.075,.36,4),{pos:[t*.26,.92,-.01],rot:[0,0,t*1.18]}),8629580)),i.push(st(q(Yt(.035,.22,4),{pos:[t*.27,.92,.03],rot:[0,0,t*1.18]}),5143086));for(const t of[-1,1])i.push(st(q(Ct(.052,7,6),{pos:[t*.095,.9,.2]}),16769357)),i.push(st(q(Ct(.026,6,5),{pos:[t*.095,.9,.235]}),2755082)),i.push(st(q(Yt(.016,.06,4),{pos:[t*.05,.79,.21],rot:[Math.PI,0,0]}),16774880));i.push(st(q(Ct(.12,8,6),{pos:[.22,.64,.02],scale:[1,.8,1]}),9067051)),i.push(st(q(Ht(.32,.075,.25),{pos:[0,.37,0]}),5913114)),i.push(st(q(Ht(.07,.07,.02),{pos:[0,.37,.13]}),16765788)),i.push(st(q(Ht(.2,.17,.025),{pos:[0,.27,.13]}),9067051));for(const t of[-1,1])i.push(st(q(Mn(.055,.19,3,6),{pos:[t*.25,.53,.02],rot:[0,0,t*.42]}),7907398)),i.push(st(q(Mn(.06,.15,3,6),{pos:[t*.11,.19,0]}),5537839)),i.push(st(q(Ct(.06,6,5),{pos:[t*.11,.09,.03],scale:[1.1,.7,1.3]}),4154662));return i.push(st(q(Ht(.035,.3,.014),{pos:[.33,.62,.11],rot:[0,0,-.38]}),14345714)),i.push(st(q(Ht(.11,.024,.026),{pos:[.27,.48,.11],rot:[0,0,-.38]}),7031338)),i.push(st(q(Ht(.03,.09,.03),{pos:[.25,.44,.11],rot:[0,0,-.38]}),4861976)),i.push(st(q(Ht(.012,.13,.02),{pos:[.355,.64,.12],rot:[0,0,-.38]}),10483164)),Dn(i)}function B_(){const i=[];i.push(Te(q(Ct(.18,10,8),{pos:[0,.5,0],scale:[1,1.05,.95]}),9593040,3809116)),i.push(Te(q(Ct(.135,9,7),{pos:[0,.66,.02]}),11040992,4860528));for(const t of[-1,1])i.push(st(q(Yt(.055,.22,4),{pos:[t*.09,.79,-.01],rot:[0,0,t*.24]}),8015028)),i.push(st(q(Yt(.028,.13,4),{pos:[t*.09,.78,.01],rot:[0,0,t*.24]}),3808082));for(const t of[-1,1])i.push(st(q(Ct(.038,6,5),{pos:[t*.058,.67,.115]}),16748480)),i.push(st(q(Ct(.018,5,4),{pos:[t*.058,.67,.14]}),3473423)),i.push(st(q(Yt(.012,.05,4),{pos:[t*.03,.585,.13],rot:[Math.PI,0,0]}),16774376));for(const t of[-1,1]){const e=new be;e.setAttribute("position",new ne([0,0,0,t*.58,.12,-.06,t*.4,-.16,.06,0,0,0,t*.4,-.16,.06,t*.14,-.3,.05,0,0,0,t*.3,.22,.03,t*.58,.12,-.06],3)),e.computeVertexNormals(),i.push(Te(q(e,{pos:[t*.11,.55,-.01]}),10514144,4924528))}for(const t of[-1,1])i.push(st(q(Ct(.035,5,4),{pos:[t*.06,.36,.05]}),4860528));return Dn(i)}function G_(){const i=[];i.push(st(q(Ht(.24,.1,.16),{pos:[0,.42,0]}),14209730));for(let n=0;n<3;n++){i.push(st(q(Ht(.055,.07,.05),{pos:[0,.47+n*.075,-.03]}),12564646));const s=new He(.135-n*.008,.021,4,10,Math.PI*1.15);i.push(st(q(s,{pos:[0,.5+n*.075,.01],rot:[Math.PI/2,0,-Math.PI*.075]}),15130832))}i.push(st(q(Ht(.38,.06,.14),{pos:[0,.74,0]}),14472902)),i.push(Te(q(Ct(.17,11,9),{pos:[0,.88,.02],scale:[.92,1,1.04]}),16184038,12433060)),i.push(st(q(Ht(.13,.06,.1),{pos:[0,.79,.11]}),14999504));for(const n of[-1,1])i.push(st(q(Ct(.05,6,5),{pos:[n*.07,.885,.135]}),1182744)),i.push(st(q(Ct(.03,5,4),{pos:[n*.07,.885,.16]}),6742271)),i.push(st(q(Ht(.03,.04,.02),{pos:[n*.035,.775,.155]}),16775920));const t=new ze(.185,.19,.06,10);i.push(st(q(t,{pos:[0,.945,.01]}),6972536)),i.push(st(q(Ht(.05,.12,.04),{pos:[0,.89,.19]}),6051432)),i.push(st(q(Yt(.045,.1,4),{pos:[0,1,.01]}),8025232));for(const n of[-1,1])i.push(st(q(Mn(.036,.2,3,5),{pos:[n*.21,.55,.02],rot:[0,0,n*.28]}),14736073)),i.push(st(q(Mn(.042,.18,3,5),{pos:[n*.11,.22,0]}),14736073)),i.push(st(q(Ht(.09,.05,.09),{pos:[n*.11,.09,.02]}),7038037));const e=new ze(.17,.17,.035,10);i.push(st(q(e,{pos:[-.31,.55,.1],rot:[Math.PI/2,0,.1]}),7031338)),i.push(st(q(Ct(.055,6,5),{pos:[-.31,.55,.135],scale:[1,1,.6]}),10134452)),i.push(st(q(Ht(.045,.34,.016),{pos:[.33,.5,.1],rot:[0,0,-.34]}),11121862)),i.push(st(q(Ht(.13,.026,.03),{pos:[.28,.37,.1],rot:[0,0,-.34]}),7031338)),i.push(st(q(Ht(.03,.08,.03),{pos:[.27,.33,.1],rot:[0,0,-.34]}),4206620)),i.push(st(q(Ht(.012,.2,.018),{pos:[.35,.52,.108],rot:[0,0,-.34]}),10478847));for(const n of[-1,1]){const s=new be;s.setAttribute("position",new ne([0,0,0,n*.16,-.44,-.08,0,-.5,-.02],3)),s.computeVertexNormals(),i.push(st(q(s,{pos:[0,.72,-.09]}),3811914))}return Dn(i)}function H_(){const i=[];i.push(Te(q(Cr(.44,0),{pos:[0,.56,0],scale:[1.05,1.15,.9]}),7766170,3093570)),i.push(Te(q(Cr(.19,0),{pos:[0,1,.04]}),9081772,3883088));for(const e of[-1,1])i.push(Te(q(Ct(.2,8,6),{pos:[e*.4,.83,0],scale:[1,.9,1]}),9147822,3883088)),i.push(Te(q(new ze(.1,.13,.42,6),{pos:[e*.46,.55,.02],rot:[.08,0,e*.14]}),7897754,3356742)),i.push(Te(q(Cr(.16,0),{pos:[e*.5,.28,.04],scale:[1.1,.95,1.1]}),8555684,3093570)),i.push(Te(q(Ht(.2,.24,.22),{pos:[e*.17,.14,0]}),7173772,2764346)),i.push(st(q(Ct(.045,5,4),{pos:[e*.08,1.01,.17]}),16765788));i.push(st(q(Ct(.14,8,6),{pos:[0,.58,.32],scale:[1.1,1,.6]}),16751164)),i.push(st(q(Ct(.075,6,5),{pos:[0,.58,.37],scale:[1,.8,.5]}),16769184));const t=[[.02,.62,.33,.03,.26,Math.PI*.06],[-.14,.5,.3,.03,.22,Math.PI*.22],[.17,.46,.28,.028,.2,-Math.PI*.18],[0,.36,.26,.026,.2,Math.PI*.1]];for(const[e,n,s,r,a,o]of t)i.push(st(q(Ht(r,a,.03),{pos:[e,n,s],rot:[0,0,o]}),16742958));i.push(st(q(Ht(.02,.14,.03),{pos:[.42,.86,.1],rot:[0,0,.5]}),16747054)),i.push(st(q(Ht(.02,.12,.03),{pos:[-.44,.82,.08],rot:[0,0,-.4]}),16747054)),i.push(st(q(Ct(.09,6,5),{pos:[.18,.92,.16],scale:[1.6,.4,1.2]}),4156218)),i.push(st(q(Ct(.07,6,5),{pos:[-.2,.72,.24],scale:[1.3,.4,1]}),3496239));for(let e=0;e<3;e++){const n=e/3*Math.PI*2+.4;i.push(st(q(Yt(.07,.2,3),{pos:[Math.cos(n)*.55,1.1+Math.sin(e)*.08,Math.sin(n)*.35],rot:[Math.sin(n)*.6,n,Math.cos(n)*.5]}),9081772))}return Dn(i)}function V_(){const i=[];i.push(Te(q(Ct(.2,10,8),{pos:[0,.4,0],scale:[1,1.06,.9]}),16742986,8002584)),i.push(st(q(Ct(.11,8,6),{pos:[0,.36,.14],scale:[1,1.1,.6]}),16761962)),i.push(Te(q(Ct(.19,11,9),{pos:[0,.66,.02],scale:[1,.95,1]}),16747100,9053208));for(const t of[-1,1])i.push(st(q(Yt(.05,.22,5),{pos:[t*.12,.82,-.02],rot:[.3,0,t*.35]}),2759204)),i.push(st(q(Yt(.04,.14,4),{pos:[t*.19,.66,0],rot:[0,0,t*1.3]}),14178868)),i.push(st(q(Ct(.045,7,6),{pos:[t*.075,.68,.16]}),16769357)),i.push(st(q(Ct(.022,5,4),{pos:[t*.075,.68,.19]}),2754050)),i.push(st(q(Yt(.012,.045,4),{pos:[t*.035,.58,.16],rot:[Math.PI,0,0]}),16773858));for(const t of[-1,1]){const e=new be;e.setAttribute("position",new ne([0,0,0,t*.38,.16,-.04,t*.25,-.07,.04,0,0,0,t*.25,-.07,.04,t*.08,-.15,.03],3)),e.computeVertexNormals(),i.push(Te(q(e,{pos:[t*.14,.5,-.06]}),14178884,6034452))}for(const t of[-1,1])i.push(st(q(Mn(.035,.16,3,5),{pos:[t*.2,.42,.03],rot:[0,0,t*.5]}),14704700)),i.push(st(q(Ct(.05,6,5),{pos:[t*.26,.3,.08]}),11549220)),i.push(st(q(Mn(.04,.1,3,5),{pos:[t*.09,.12,0]}),9054748));return i.push(st(q(Ct(.075,8,6),{pos:[.27,.34,.12]}),16754236)),i.push(st(q(Ct(.04,6,5),{pos:[.27,.36,.16]}),16771232)),i.push(st(q(Yt(.04,.28,4),{pos:[0,.34,-.2],rot:[-1.1,0,0]}),12075564)),Dn(i)}function W_(){const i=[];i.push(Te(q(Ct(.3,10,8),{pos:[0,.62,0],scale:[1.12,1,.86]}),8227418,3095076)),i.push(Te(q(Ct(.22,10,8),{pos:[0,.98,.03],scale:[1,.95,1]}),9740394,3819048)),i.push(st(q(Ht(.34,.08,.1),{pos:[0,1.04,.15],rot:[.15,0,0]}),6056506)),i.push(st(q(Ht(.26,.1,.16),{pos:[0,.86,.13]}),7305802));for(const t of[-1,1])i.push(st(q(Yt(.03,.12,4),{pos:[t*.09,.92,.16]}),16774366)),i.push(st(q(Ct(.04,6,5),{pos:[t*.08,.99,.18]}),16734780)),i.push(st(q(Ct(.018,5,4),{pos:[t*.08,.99,.2]}),1704962)),i.push(st(q(Yt(.05,.2,4),{pos:[t*.21,1,0],rot:[0,0,t*1.25]}),8227418));i.push(st(q(Yt(.05,.18,5),{pos:[0,1.2,0]}),1841684));for(const t of[-1,1])i.push(st(q(Ct(.13,8,6),{pos:[t*.3,.82,0],scale:[1.1,.8,1]}),9075290)),i.push(st(q(Mn(.07,.24,3,6),{pos:[t*.34,.62,.02],rot:[0,0,t*.25]}),7305802)),i.push(st(q(Ct(.09,6,5),{pos:[t*.38,.4,.05],scale:[1.1,.9,1.1]}),6056506)),i.push(st(q(Mn(.07,.2,3,6),{pos:[t*.12,.2,0]}),6056506)),i.push(st(q(Ct(.07,6,5),{pos:[t*.12,.08,.04],scale:[1.1,.7,1.4]}),3818536));return i.push(st(q(Ht(.4,.08,.3),{pos:[0,.42,0]}),4861976)),i.push(st(q(Ht(.22,.2,.03),{pos:[0,.32,.15]}),7031338)),i.push(st(q(Ht(.05,.66,.05),{pos:[.46,.72,.12],rot:[0,0,-.2]}),7031338)),i.push(st(q(Ht(.26,.2,.05),{pos:[.56,1.02,.12],rot:[0,0,-.2]}),12108496)),i.push(st(q(Ht(.2,.16,.04),{pos:[.37,1,.12],rot:[0,0,-.2]}),9410985)),Dn(i)}function X_(){const i=[];i.push(Te(q(Yt(.24,.62,8),{pos:[0,.46,0],rot:[Math.PI,0,0]}),15268863,4165572)),i.push(st(q(Ct(.15,9,7),{pos:[0,.52,0]}),10479871)),i.push(st(q(Ct(.08,7,6),{pos:[0,.52,.02]}),16777215)),i.push(Te(q(Ct(.17,10,8),{pos:[0,.74,.01]}),15924735,7321816)),i.push(st(q(Ct(.13,8,6),{pos:[0,.72,.06],scale:[1,1.05,.6]}),793648));for(const t of[-1,1])i.push(st(q(Ct(.028,6,5),{pos:[t*.05,.74,.14]}),11990271)),i.push(st(q(Yt(.035,.18,4),{pos:[t*.1,.86,-.01],rot:[.2,0,t*.4]}),14678271)),i.push(st(q(Yt(.04,.2,4),{pos:[t*.18,.5,.03],rot:[0,0,t*1.4]}),12578559));for(let t=0;t<3;t++){const e=t/3*Math.PI*2;i.push(st(q(Cr(.06,0),{pos:[Math.cos(e)*.26,.42+Math.sin(t*2)*.12,Math.sin(e)*.26]}),14219519))}return Dn(i)}function $_(){const i=[];i.push(Te(q(Ct(.26,10,8),{pos:[0,.44,0],scale:[1,.9,1.1]}),10130608,3025476)),i.push(Te(q(Ct(.18,10,8),{pos:[0,.66,.12]}),11248834,3485772)),i.push(st(q(Yt(.05,.16,4),{pos:[0,.64,.28],rot:[Math.PI/2.2,0,0]}),7301256));for(const t of[-1,1])i.push(st(q(Yt(.05,.24,4),{pos:[t*.1,.8,.04],rot:[-.2,0,t*.5]}),8024978)),i.push(st(q(Ht(.12,.05,.08),{pos:[t*.07,.72,.24],rot:[0,0,t*-.2]}),7301256)),i.push(st(q(Ct(.035,6,5),{pos:[t*.06,.69,.25]}),16756813)),i.push(st(q(Yt(.012,.05,4),{pos:[t*.035,.6,.24],rot:[Math.PI,0,0]}),16773858)),i.push(st(q(Mn(.05,.2,3,5),{pos:[t*.17,.24,.1]}),8682908)),i.push(st(q(Ct(.06,6,5),{pos:[t*.18,.1,.16],scale:[1,.7,1.3]}),6051444));for(const t of[-1,1]){const e=new be;e.setAttribute("position",new ne([0,0,0,t*.58,.22,-.08,t*.42,-.12,.04,0,0,0,t*.42,-.12,.04,t*.2,-.28,.02,0,0,0,t*.3,.26,-.02,t*.58,.22,-.08],3)),e.computeVertexNormals(),i.push(Te(q(e,{pos:[t*.18,.55,-.08]}),10130608,3485772))}return i.push(st(q(Yt(.05,.4,4),{pos:[0,.34,-.28],rot:[-1.2,0,0]}),7301256)),Dn(i)}function q_(){const i=[];i.push(Te(q(Ht(.34,.34,.24),{pos:[0,.66,0]}),11844560,4870246)),i.push(st(q(Ht(.38,.08,.26),{pos:[0,.5,0]}),5594226)),i.push(st(q(Ht(.2,.12,.03),{pos:[0,.7,.13]}),16765788)),i.push(Te(q(Ct(.17,10,8),{pos:[0,.96,.01],scale:[1,1.05,1]}),13160418,4870246)),i.push(st(q(Ht(.26,.05,.08),{pos:[0,.94,.13]}),1316382)),i.push(st(q(Ht(.2,.018,.02),{pos:[0,.95,.17]}),16738890)),i.push(st(q(Ht(.05,.2,.05),{pos:[0,1.06,0],rot:[0,0,0]}),14178876));for(const s of[-1,1])i.push(Te(q(Ct(.11,8,6),{pos:[s*.24,.82,0],scale:[1.1,.8,1]}),13160418,4870246)),i.push(st(q(Mn(.055,.2,3,6),{pos:[s*.26,.62,.02]}),9410221)),i.push(st(q(Ht(.1,.09,.11),{pos:[s*.27,.46,.03]}),5594226)),i.push(st(q(Ht(.14,.3,.16),{pos:[s*.1,.22,0]}),9410221)),i.push(st(q(Ht(.15,.09,.22),{pos:[s*.1,.06,.03]}),5594226));i.push(st(q(Ht(.06,.42,.3),{pos:[-.38,.55,.06]}),4151946)),i.push(st(q(Ht(.02,.3,.2),{pos:[-.42,.55,.06]}),16765788)),i.push(st(q(Ht(.05,.5,.05),{pos:[.4,.62,.12],rot:[0,0,-.12]}),5916208)),i.push(st(q(Cr(.14,0),{pos:[.42,.94,.12]}),9410221));for(let s=0;s<4;s++){const r=s/4*Math.PI*2;i.push(st(q(Yt(.04,.12,4),{pos:[.42+Math.cos(r)*.13,.94+Math.sin(r)*.13,.12],rot:[0,0,-r]}),7041672))}return Dn(i)}function Y_(i){const t=new oe,e=new Gt({color:16756838,emissive:16738834,emissiveIntensity:2.1,roughness:.35,metalness:.1,toneMapped:!1}),n=new Gt({color:2892856,roughness:.7,metalness:.3,flatShading:!0}),s=new Gt({color:7038072,roughness:.8,metalness:.15,flatShading:!0,emissive:1378836,emissiveIntensity:1}),r=new Gt({color:5985648,roughness:.42,metalness:.6,flatShading:!0}),a=new Gt({color:16765788,roughness:.22,metalness:.95});if(i==="goblin-king"){const o=new Gt({color:9091151,roughness:.62,metalness:.05,flatShading:!0}),l=new Gt({color:7313982,roughness:.66,flatShading:!0}),c=new N(new ee(.7,14,10),o);c.scale.set(1,1.2,.9),c.position.y=1.2,t.add(c);const h=new N(new ee(.45,12,9),new Gt({color:11061610,roughness:.7,flatShading:!0}));h.scale.set(1,1.05,.55),h.position.set(0,1.05,.42),t.add(h);const d=new N(new ee(.5,14,10),new Gt({color:10406236,roughness:.58,flatShading:!0}));d.position.y=2,t.add(d);const f=new N(new ee(.34,10,8),l);f.scale.set(1.1,.7,.9),f.position.set(0,1.74,.16),t.add(f);for(const y of[-1,1]){const _=new N(Yt(.16,.75,4),new Gt({color:8366410,flatShading:!0}));_.position.set(y*.55,2.08,-.02),_.rotation.z=y*1.05,_.rotation.x=-.2,t.add(_);const S=new N(new ee(.095,8,6),e);S.position.set(y*.2,2.06,.4),t.add(S);const b=new N(new Ae(.26,.07,.1),l);b.position.set(y*.2,2.18,.36),b.rotation.z=y*-.22,t.add(b);const M=new N(Yt(.055,.24,4),new Gt({color:16774368,roughness:.4,flatShading:!0}));M.position.set(y*.14,1.66,.44),M.rotation.x=Math.PI,t.add(M);const w=new N(new ee(.3,10,8),r);w.scale.set(1.1,.7,1.1),w.position.set(y*.72,1.62,0),t.add(w);const C=new N(Yt(.09,.34,4),s);C.position.set(y*.82,1.85,0),C.rotation.z=y*.35,t.add(C);const T=new N(new Gn(.17,.55,4,6),o);T.position.set(y*.78,1.14,.05),T.rotation.z=y*.18,t.add(T);const L=new N(new Gn(.2,.4,4,6),l);L.position.set(y*.28,.42,0),t.add(L)}const u=new N(new ze(.42,.44,.14,12,1,!0),a);u.position.y=2.42,t.add(u);for(let y=0;y<8;y++){const _=y/8*Math.PI*2,S=new N(Yt(.075,.36,4),a);if(S.position.set(Math.cos(_)*.4,2.6,Math.sin(_)*.4),t.add(S),y%2===0){const b=new N(new ee(.045,6,5),new Gt({color:16731540,emissive:13638238,emissiveIntensity:1.6,toneMapped:!1}));b.position.set(Math.cos(_)*.43,2.44,Math.sin(_)*.43),t.add(b)}}const p=new oe;p.position.set(.82,1.55,.05),t.add(p);const v=new N(new ze(.1,.17,1.6,6),new Gt({color:7031338,roughness:.8,flatShading:!0}));v.position.set(.23,-.33,.05),v.rotation.z=.55,p.add(v);const m=new N(new lo(.28,0),s);m.position.set(.6,.23,.05),p.add(m);for(let y=0;y<5;y++){const _=y/5*Math.PI*2,S=new N(Yt(.06,.2,4),r);S.position.set(.6+Math.cos(_)*.22,.23+Math.sin(_)*.22,.05),S.rotation.z=-_,p.add(S)}const g=new N(new un(1.25,1.5,1,3),new Gt({color:4857658,roughness:.9,side:ye,flatShading:!0}));g.position.set(0,1.15,-.42),g.rotation.x=.1,t.add(g);const x=new N(new He(.95,.055,6,28),new $t({color:16756813,transparent:!0,opacity:.55,blending:Qt,depthWrite:!1,toneMapped:!1}));x.rotation.x=Math.PI/2,x.position.y=.1,t.add(x),t.userData.parts={clubArm:p,headClub:m,aura:x,head:d,body:c}}else if(i==="bone-knight"){const o=new N(new Ae(.95,1,.62),n);o.position.y=1.5,t.add(o);const l=new N(new Ae(.7,.5,.2),r);l.position.set(0,1.62,.32),t.add(l);for(let g=0;g<3;g++){const x=new N(new Ae(.32-g*.06,.05,.03),new Gt({color:6742271,emissive:3394815,emissiveIntensity:1.8,toneMapped:!1}));x.position.set(0,1.78-g*.14,.43),t.add(x)}const c=new N(new ee(.42,14,10),new Gt({color:16184038,roughness:.45,flatShading:!0}));c.position.y=2.3,t.add(c);const h=new N(new Ae(.34,.16,.3),new Gt({color:14999504,roughness:.5,flatShading:!0}));h.position.set(0,2,.16),t.add(h);for(const g of[-1,1]){const x=new N(new ee(.1,8,6),new Gt({color:10483199,emissive:3394815,emissiveIntensity:2.4,toneMapped:!1}));x.position.set(g*.16,2.34,.34),t.add(x);const y=new N(new ee(.145,8,6),new Gt({color:656914,roughness:.9}));y.position.set(g*.16,2.34,.3),t.add(y);const _=new N(Yt(.1,.6,5),n);_.position.set(g*.33,2.6,-.02),_.rotation.z=g*.55,t.add(_);const S=new N(new ee(.26,10,8),r);S.scale.set(1,.8,1.1),S.position.set(g*.66,1.92,0),t.add(S);const b=new N(new Gn(.12,.5,4,6),n);b.position.set(g*.7,1.5,0),t.add(b);const M=new N(new Gn(.15,.5,4,6),n);M.position.set(g*.24,.6,0),t.add(M);const w=new N(new Ae(.3,.16,.45),r);w.position.set(g*.24,.2,.06),t.add(w)}const d=new oe;d.position.set(.68,1.62,.08),t.add(d);const f=new N(new Ae(.16,1.9,.07),new Gt({color:13161704,metalness:.9,roughness:.18}));f.position.set(.2,-.12,.1),f.rotation.z=-.22,d.add(f);const u=new N(new Ae(.03,1.8,.02),new Gt({color:10478847,emissive:3394815,emissiveIntensity:1.2,toneMapped:!1}));u.position.set(.26,-.12,.14),u.rotation.z=-.22,d.add(u);const p=new N(new Ae(.55,.1,.14),r);p.position.set(.02,-1,.06),p.rotation.z=-.22,d.add(p);const v=new N(new He(.85,.05,6,28),new $t({color:6742271,transparent:!0,opacity:.6,blending:Qt,depthWrite:!1,toneMapped:!1}));v.rotation.x=Math.PI/2,v.position.y=.9,t.add(v);const m=new N(new un(1.45,1.7,1,3),new Gt({color:1911622,roughness:.95,side:ye,flatShading:!0}));m.position.set(0,1.3,-.44),m.rotation.x=.1,t.add(m),t.userData.parts={aura:v,blade:f,swordArm:d,skull:c}}else if(i==="storm-wyvern"){const o=new Gt({color:5982854,roughness:.55,metalness:.25,flatShading:!0}),l=new Gt({color:3549784,roughness:.7,flatShading:!0}),c=new Gt({color:12574975,emissive:8019199,emissiveIntensity:2.2,toneMapped:!1}),h=new N(new ee(.62,12,10),o);h.scale.set(.9,.85,1.7),h.position.y=1.7,t.add(h);for(let _=0;_<3;_++){const S=new N(new ee(.42-_*.08,10,8),o);S.position.set(0,1.72+_*.12,.7+_*.34),t.add(S)}const d=new oe;d.position.set(0,2.15,1.75),t.add(d);const f=new N(new ee(.4,12,10),o);f.scale.set(.95,.85,1.25),d.add(f);const u=new N(new Ae(.34,.24,.5),l);u.position.set(0,-.06,.42),d.add(u);for(const _ of[-1,1]){const S=new N(Yt(.1,.8,5),l);S.position.set(_*.26,.22,-.18),S.rotation.set(-.9,0,_*.4),d.add(S);const b=new N(new ee(.075,7,6),c);b.position.set(_*.22,.08,.34),d.add(b);const M=new N(Yt(.035,.16,4),new Gt({color:16774374,flatShading:!0}));M.position.set(_*.13,-.2,.56),M.rotation.x=Math.PI,d.add(M)}const p=_=>{const S=new oe;S.position.set(_*.5,1.95,.2),t.add(S);const b=new N(new ze(.05,.07,1.5,4),l);b.rotation.z=_*Math.PI*.42,b.position.set(_*.62,.1,0),S.add(b);const M=new be;M.setAttribute("position",new ne([0,0,0,_*1.35,.35,-.2,_*1,-.35,.15,0,0,0,_*1,-.35,.15,_*.55,-.55,.1,0,0,0,_*.55,-.55,.1,_*.2,-.3,.05],3)),M.computeVertexNormals();const w=new N(M,new Gt({color:6969504,roughness:.6,side:ye,flatShading:!0,transparent:!0,opacity:.92}));S.add(w);const C=new N(Yt(.06,.24,4),c);return C.position.set(_*1.36,.4,-.2),C.rotation.z=_*-.5,S.add(C),S},v=p(-1),m=p(1),g=new oe;g.position.set(0,1.6,-1),t.add(g);for(let _=0;_<4;_++){const S=new N(new Ve(.2-_*.035,.55,5),o);S.position.set(0,-_*.06,-_*.42),S.rotation.x=Math.PI/2,g.add(S)}const x=new N(Yt(.11,.5,4),c);x.position.set(0,0,-1.75),x.rotation.x=-Math.PI/2,g.add(x);for(let _=0;_<3;_++){const S=new N(Yt(.07,.3,4),c);S.position.set(0,2.25-_*.05,.5-_*.4),S.rotation.x=-.3,t.add(S)}const y=new N(new He(1.15,.05,6,30),new $t({color:11570431,transparent:!0,opacity:.55,blending:Qt,depthWrite:!1,toneMapped:!1}));y.rotation.x=Math.PI/2,y.position.y=.4,t.add(y),t.userData.parts={wingL:v,wingR:m,tail:g,head:d,aura:y}}else if(i==="frost-lich"){const o=new Gt({color:2375786,roughness:.75,metalness:.1,flatShading:!0}),l=new Gt({color:1319480,roughness:.85,flatShading:!0}),c=new Gt({color:10478847,emissive:3119824,emissiveIntensity:1.4,roughness:.2,metalness:.3,toneMapped:!1}),h=new N(new Ve(.95,1.7,9),o);h.position.y=.85,t.add(h);const d=new N(new ze(.98,1.05,.16,9),l);d.position.y=.08,t.add(d);const f=new N(new Ae(1.05,.12,.16),c);f.position.set(0,1.2,.42),t.add(f);const u=new N(new ee(.42,12,8),l);u.scale.set(1.35,.5,.9),u.position.y=1.55,t.add(u);const p=new N(new Ve(.4,.7,8),o);p.position.y=2,t.add(p);const v=new N(new ee(.24,12,9),new Gt({color:15793151,roughness:.35,flatShading:!0}));v.position.set(0,1.93,.16),t.add(v);const m=new N(new Ae(.2,.1,.14),new Gt({color:13166836,flatShading:!0}));m.position.set(0,1.79,.24),t.add(m);for(const w of[-1,1]){const C=new N(new ee(.06,7,6),c);C.position.set(w*.09,1.95,.33),t.add(C);const T=new N(Yt(.035,.22,4),c);T.position.set(w*.3,2.3,0),T.rotation.z=w*.5,t.add(T);const L=new N(new Gn(.11,.5,4,6),o);L.position.set(w*.42,1.28,.05),L.rotation.z=w*.3,t.add(L);const k=new N(new ee(.1,7,6),new Gt({color:14677247,flatShading:!0}));k.position.set(w*.5,.98,.16),t.add(k)}const g=new oe;g.position.set(.52,1.5,.1),t.add(g);const x=new N(new ze(.045,.055,2.1,6),l);x.position.set(.12,-.5,.1),x.rotation.z=-.14,g.add(x);const y=new N(new Hn(.26,0),c);y.position.set(.28,.6,.12),g.add(y);const _=new N(new Hn(.12,0),new $t({color:16777215,toneMapped:!1}));_.position.set(.28,.6,.12),g.add(_);const S=[];for(let w=0;w<5;w++){const C=w/5*Math.PI*2,T=new N(new Hn(.16,0),c);T.position.set(Math.cos(C)*1.05,1.4+Math.sin(w*2)*.35,Math.sin(C)*1.05),t.add(T),S.push(T)}const b=new N(new He(1.25,.05,6,32),new $t({color:9430783,transparent:!0,opacity:.5,blending:Qt,depthWrite:!1,toneMapped:!1}));b.rotation.x=Math.PI/2,b.position.y=.1,t.add(b);const M=new N(new Tn(1.6,24),new $t({color:5224152,transparent:!0,opacity:.18,blending:Qt,depthWrite:!1,toneMapped:!1}));M.rotation.x=-Math.PI/2,M.position.y=.05,t.add(M),t.userData.parts={staffArm:g,crown:y,crownCore:_,shards:S,aura:b,pool:M}}else if(i==="abyss-hydra"){const o=new Gt({color:2062952,roughness:.58,metalness:.15,flatShading:!0}),l=new Gt({color:1002048,roughness:.74,flatShading:!0}),c=new Gt({color:8191968,emissive:1755290,emissiveIntensity:2.4,toneMapped:!1}),h=new N(Ct(.9,14,11),o);h.scale.set(1.08,.66,1.24),h.position.y=.8,t.add(h);const d=new N(Ct(.72,12,9),new Gt({color:3582096,roughness:.7,flatShading:!0}));d.scale.set(1.1,.6,.8),d.position.set(0,.6,.5),t.add(d);const f=(_,S,b)=>{const M=new oe;M.position.set(_*b,.95,-.05),t.add(M);const w=new N(new ze(.2,.32,1.75,7),o);w.position.set(_*.26,.78,.06),w.rotation.z=-_*.52,M.add(w);for(let B=0;B<3;B++){const P=new N(Yt(.09,.3,4),l);P.position.set(_*(.1+B*.06),.35+B*.34,-.06),P.rotation.x=-.35,M.add(P)}const C=new oe;C.position.set(_*.66,1.6+S,.18),M.add(C);const T=new N(Ct(.34,12,9),o);T.scale.set(.92,.88,1.3),C.add(T);const L=new N(Ht(.32,.2,.5),l);L.position.set(0,-.06,.4),C.add(L);const k=new N(Ht(.24,.1,.4),new Gt({color:14221298,roughness:.45,flatShading:!0}));k.position.set(0,-.2,.36),C.add(k);for(const B of[-1,1]){const P=new N(Ct(.075,7,6),c);P.position.set(B*.18,.1,.26),C.add(P);const G=new N(Yt(.075,.42,5),l);G.position.set(B*.22,.3,-.16),G.rotation.set(-.9,0,B*.35),C.add(G)}for(let B=-1;B<=1;B++){const P=new N(Yt(.06,.42,4),c);P.position.set(B*.2,.2,-.24),P.rotation.set(-.55,0,B*.4),C.add(P)}return M},u=f(-1,.02,.78),p=f(1,.02,.78),v=f(0,.5,0);for(let _=0;_<5;_++){const S=new N(Yt(.13,.5-_*.04,4),c);S.position.set(0,1.42-_*.04,.3-_*.42),S.rotation.x=-.3,t.add(S)}const m=new oe;m.position.set(0,.8,-1.05),t.add(m);for(let _=0;_<4;_++){const S=new N(Yt(.22-_*.04,.62,5),o);S.position.set(0,-.02-_*.05,-_*.44),S.rotation.x=-Math.PI/2.3,m.add(S)}const g=[];for(let _=0;_<6;_++){const S=_/6*Math.PI*2,b=new N(new ze(.08,.16,1,5),l);b.position.set(Math.cos(S)*.95,.38,Math.sin(S)*.95),b.rotation.z=Math.cos(S)*.6,b.rotation.x=Math.sin(S)*.6,t.add(b),g.push(b)}const x=new N(new He(1.35,.07,6,30),new $t({color:5232800,transparent:!0,opacity:.6,blending:Qt,depthWrite:!1,toneMapped:!1}));x.rotation.x=Math.PI/2,x.position.y=.08,t.add(x);const y=new N(new Tn(2,24),new $t({color:3123343,transparent:!0,opacity:.2,blending:Qt,depthWrite:!1,toneMapped:!1}));y.rotation.x=-Math.PI/2,y.position.y=.05,t.add(y),t.userData.parts={neckL:u,neckR:p,neckC:v,tail:m,tentacles:g,aura:x,pool:y}}else if(i==="dune-scorpion"){const o=new Gt({color:13669701,roughness:.5,metalness:.3,flatShading:!0}),l=new Gt({color:9067042,roughness:.68,flatShading:!0}),c=new Gt({color:16773280,emissive:13666842,emissiveIntensity:2.2,toneMapped:!1}),h=new N(Ct(.85,14,10),o);h.scale.set(1.3,.6,1.4),h.position.y=.8,t.add(h);for(let S=0;S<3;S++){const b=new N(Ht(1.25-S*.2,.18,.46),l);b.position.set(0,1.12+S*.03,.4-S*.36),b.rotation.x=.12,t.add(b)}const d=new N(Ht(.16,.1,1.5),c);d.position.set(0,1.18,-.1),t.add(d);for(const S of[-1,1]){const b=new N(Ct(.085,7,6),c);b.position.set(S*.24,.96,.8),t.add(b)}const f=S=>{const b=new oe;b.position.set(S*.78,.85,.5),t.add(b);const M=new N(Mn(.15,.62,3,6),o);M.position.set(S*.38,.02,.28),M.rotation.z=S*1,b.add(M);const w=new oe;w.position.set(S*.74,-.02,.62),b.add(w);const C=new N(Ct(.34,10,8),l);C.scale.set(1.2,.7,1.2),w.add(C);for(const T of[-1,1]){const L=new N(Yt(.11,.62,4),o);L.position.set(T*.2,.06,.38),L.rotation.set(Math.PI/2.1,0,T*.3),w.add(L);const k=new N(Yt(.05,.2,4),c);k.position.set(T*.24,.06,.66),k.rotation.set(Math.PI/2.1,0,T*.3),w.add(k)}return b},u=f(-1),p=f(1),v=new oe;v.position.set(0,.98,-.85),t.add(v);let m=0,g=0;for(let S=0;S<6;S++){const b=new N(Ct(.3-S*.03,9,7),S%2?l:o);m+=.34-S*.03,g-=.14-S*.02,b.position.set(0,m,g),v.add(b)}const x=new N(Yt(.2,.8,5),c);x.position.set(0,1.92,-.5),x.rotation.x=Math.PI*.66,v.add(x);for(const S of[-1,1])for(let b=0;b<3;b++){const M=new N(Mn(.08,.7,3,5),l);M.position.set(S*.85,.5,.55-b*.5),M.rotation.z=S*1,M.rotation.x=-.2+b*.18,t.add(M)}const y=new N(new He(1.3,.06,6,28),new $t({color:16761962,transparent:!0,opacity:.55,blending:Qt,depthWrite:!1,toneMapped:!1}));y.rotation.x=Math.PI/2,y.position.y=.07,t.add(y);const _=new N(new Tn(1.9,24),new $t({color:14198880,transparent:!0,opacity:.22,blending:Qt,depthWrite:!1,toneMapped:!1}));_.rotation.x=-Math.PI/2,_.position.y=.05,t.add(_),t.userData.parts={clawL:u,clawR:p,tail:v,aura:y,pool:_}}else if(i==="thunder-griffin"){const o=new Gt({color:9076656,roughness:.6,metalness:.15,flatShading:!0}),l=new Gt({color:5918848,roughness:.72,flatShading:!0}),c=new Gt({color:14209264,roughness:.45,flatShading:!0,side:ye}),h=new Gt({color:14216447,emissive:6986495,emissiveIntensity:2.3,toneMapped:!1}),d=new N(Ct(.86,14,10),o);d.scale.set(1,.9,1.45),d.position.y=1.45,t.add(d);const f=new N(Ct(.5,12,9),c);f.scale.set(1,.85,.7),f.position.set(0,1.35,.65),t.add(f);const u=new oe;u.position.set(0,2.15,1),t.add(u);const p=new N(Ct(.36,12,9),c);p.scale.set(.95,.95,1.1),u.add(p);const v=new N(Yt(.15,.44,5),new Gt({color:16762957,roughness:.35,metalness:.4,flatShading:!0}));v.position.set(0,-.05,.5),v.rotation.x=Math.PI/2,u.add(v);for(const S of[-1,1]){const b=new N(Ct(.07,7,6),h);b.position.set(S*.17,.1,.28),u.add(b);const M=new N(Yt(.07,.42,4),h);M.position.set(S*.2,.32,-.08),M.rotation.z=-S*.5,u.add(M)}const m=S=>{const b=new oe;b.position.set(S*.5,1.9,.2),t.add(b);const M=new N(new ze(.06,.09,1.5,4),l);M.position.set(S*.72,.1,.08),M.rotation.z=S*1.45,b.add(M);const w=new be;w.setAttribute("position",new ne([0,0,0,S*1.5,.16,.28,S*1.15,-.02,.95,0,0,0,S*1.15,-.02,.95,S*.6,-.02,1,0,0,0,S*.6,-.02,1,S*.18,0,.55],3)),w.computeVertexNormals(),b.add(new N(w,c));for(let C=0;C<4;C++){const T=new N(Yt(.05,.4,4),C===0?h:c);T.position.set(S*(1.28-C*.3),.06,.55+C*.16),T.rotation.set(Math.PI/2.1,0,S*-.5),b.add(T)}return b},g=m(-1),x=m(1);for(const S of[-1,1]){const b=new N(Mn(.11,.5,3,6),c);b.position.set(S*.38,.72,.85),t.add(b);for(let w=0;w<3;w++){const C=new N(Yt(.04,.2,4),new Gt({color:3024704,flatShading:!0}));C.position.set(S*.38+(w-1)*.11,.42,1.02),C.rotation.x=Math.PI,t.add(C)}const M=new N(Mn(.14,.55,3,6),l);M.position.set(S*.42,.7,-.55),t.add(M)}const y=new oe;y.position.set(0,1.55,-1.2),t.add(y);for(let S=0;S<5;S++){const b=new N(Yt(.09,.7,4),h);b.position.set((S-2)*.12,-.1-Math.abs(S-2)*.05,-.3),b.rotation.x=-Math.PI/2.4,b.rotation.z=(S-2)*.12,y.add(b)}const _=new N(new He(1.15,.06,6,30),new $t({color:10930431,transparent:!0,opacity:.55,blending:Qt,depthWrite:!1,toneMapped:!1}));_.rotation.x=Math.PI/2,_.position.y=.08,t.add(_),t.userData.parts={wingL:g,wingR:x,head:u,tail:y,aura:_}}else if(i==="iron-titan"){const o=new Gt({color:6976648,roughness:.35,metalness:.85,flatShading:!0}),l=new Gt({color:3817552,roughness:.5,metalness:.7,flatShading:!0}),c=new Gt({color:16756813,emissive:16730650,emissiveIntensity:2.2,toneMapped:!1}),h=new N(Ht(1.35,1.3,.95),o);h.position.y=1.9,t.add(h);const d=new N(Ht(.9,.7,.14),l);d.position.set(0,1.98,.52),t.add(d);const f=new N(Ct(.22,10,8),c);f.position.set(0,1.95,.6),t.add(f);const u=new N(new He(.36,.06,6,20),l);u.position.set(0,1.95,.6),t.add(u);const p=new N(Ht(.62,.5,.58),o);p.position.y=2.86,t.add(p);const v=new N(Ht(.46,.1,.06),c);v.position.set(0,2.9,.31),t.add(v);const m=new N(Ht(.1,.46,.5),l);m.position.set(0,3.2,-.05),t.add(m);const g=b=>{const M=new oe;M.position.set(b*.95,2.28,.02),t.add(M);const w=new N(Ht(.5,.5,.66),l);w.position.set(b*.08,.02,0),M.add(w);const C=new N(Ht(.26,.66,.3),o);C.position.set(b*.14,-.5,.06),M.add(C);const T=new N(new ze(.13,.16,.9,8),l);T.position.set(b*.14,-.95,.34),T.rotation.x=Math.PI/2,M.add(T);const L=new N(new He(.1,.035,5,12),c);return L.position.set(b*.14,-.95,.8),M.add(L),M},x=g(-1),y=g(1);for(const b of[-1,1]){const M=new N(Ht(.4,.4,.5),l);M.position.set(b*.4,1.2,0),t.add(M);const w=new N(Ht(.44,1,.52),o);w.position.set(b*.4,.62,0),t.add(w);const C=new N(Ht(.52,.2,.72),l);C.position.set(b*.4,.1,.06),t.add(C)}const _=new N(new He(1.5,.07,6,30),new $t({color:16738876,transparent:!0,opacity:.6,blending:Qt,depthWrite:!1,toneMapped:!1}));_.rotation.x=Math.PI/2,_.position.y=.1,t.add(_);const S=new N(new Tn(2,24),new $t({color:16734762,transparent:!0,opacity:.16,blending:Qt,depthWrite:!1,toneMapped:!1}));S.rotation.x=-Math.PI/2,S.position.y=.05,t.add(S),t.userData.parts={armL:x,armR:y,head:p,core:f,ring:_,pool:S}}else if(i==="void-dragon"){const o=new Gt({color:3810392,roughness:.5,metalness:.35,flatShading:!0}),l=new Gt({color:1970740,roughness:.7,flatShading:!0}),c=new Gt({color:13667583,emissive:9054975,emissiveIntensity:2.4,toneMapped:!1}),h=new N(Ct(.9,14,11),o);h.scale.set(1,.88,1.7),h.position.y=1.75,t.add(h);const d=new N(new ze(.3,.44,1.1,7),o);d.position.set(0,2.25,1),d.rotation.x=-.6,t.add(d);const f=new oe;f.position.set(0,2.62,1.55),t.add(f);const u=new N(Ct(.34,12,9),o);u.scale.set(1,.9,1.35),f.add(u);const p=new N(Ht(.3,.2,.5),l);p.position.set(0,-.04,.4),f.add(p);for(const C of[-1,1]){const T=new N(Yt(.09,.7,5),l);T.position.set(C*.22,.3,-.1),T.rotation.set(-.8,0,C*.35),f.add(T);const L=new N(Ct(.07,7,6),c);L.position.set(C*.18,.08,.3),f.add(L)}const v=C=>{const T=new oe;T.position.set(C*.45,1.98,.2),t.add(T);const L=new N(new ze(.07,.1,1.75,4),l);L.position.set(C*.82,.12,.02),L.rotation.z=C*1.45,T.add(L);const k=new be;k.setAttribute("position",new ne([0,0,0,C*1.75,.2,.3,C*1.35,-.02,1.1,0,0,0,C*1.35,-.02,1.1,C*.72,-.02,1.2,0,0,0,C*.72,-.02,1.2,C*.22,0,.65],3)),k.computeVertexNormals(),T.add(new N(k,new Gt({color:6961824,roughness:.55,side:ye,flatShading:!0,transparent:!0,opacity:.95,emissive:2755140,emissiveIntensity:.8})));for(let B=0;B<3;B++){const P=new N(Yt(.06,.5,4),c);P.position.set(C*(1.6-B*.42),.12,.35+B*.3),P.rotation.set(Math.PI/2.1,0,C*-.5),T.add(P)}return T},m=v(-1),g=v(1),x=new oe;x.position.set(0,1.55,-1.35),t.add(x);for(let C=0;C<5;C++){const T=new N(Ct(.24-C*.035,8,6),o);T.position.set(0,-C*.06,-C*.42),x.add(T)}const y=new N(new Hn(.18,0),c);y.position.set(0,-.32,-2.25),x.add(y);const _=new N(Ct(.3,12,9),new Gt({color:656406,roughness:.3,metalness:.6}));_.position.set(0,1.85,.72),t.add(_);const S=new N(new He(.4,.04,6,24),c);S.position.set(0,1.85,.72),t.add(S);const b=[];for(let C=0;C<5;C++){const T=C/5*Math.PI*2,L=new N(new Hn(.14,0),c);L.position.set(Math.cos(T)*1.2,1.6+Math.sin(C*2)*.4,Math.sin(T)*1.2),t.add(L),b.push(L)}const M=new N(new He(1.35,.06,6,32),new $t({color:13134847,transparent:!0,opacity:.55,blending:Qt,depthWrite:!1,toneMapped:!1}));M.rotation.x=Math.PI/2,M.position.y=.08,t.add(M);const w=new N(new Tn(1.9,24),new $t({color:9054975,transparent:!0,opacity:.2,blending:Qt,depthWrite:!1,toneMapped:!1}));w.rotation.x=-Math.PI/2,w.position.y=.05,t.add(w),t.userData.parts={wingL:m,wingR:g,head:f,tail:x,core:S,shards:b,aura:M,pool:w}}else{const o=new N(new Ks(1.1,1),s);o.position.y=1.5,t.add(o);const l=new N(new ee(.42,10,8),e);l.position.set(0,1.95,.7),t.add(l);const c=new N(new ee(.2,8,6),new $t({color:16773312,toneMapped:!1}));c.position.set(0,1.98,.85),t.add(c);for(let m=0;m<3;m++){const g=m/3*Math.PI*2+.5,x=new N(new Ae(.07,.06,.6),new $t({color:16752704,toneMapped:!1}));x.position.set(Math.cos(g)*.45,2.25,Math.sin(g)*.35+.15),x.rotation.y=g,t.add(x)}const h=[];for(let m=0;m<9;m++){const g=m/9*Math.PI*2,x=new N(new Ve(.19,.8,4),s);x.position.set(Math.cos(g)*1,1.5+Math.sin(m*2)*.45,Math.sin(g)*1),x.rotation.set(Math.sin(g)*.6,g,Math.cos(g)*.6),t.add(x),h.push(x)}const d=m=>{const g=new oe;g.position.set(m*1.3,1.62,.05),t.add(g);const x=new N(new ze(.26,.3,.75,6),s);x.position.set(0,-.3,.06),g.add(x);const y=new N(new Ae(.78,.68,.78),s);y.position.set(0,-.7,.2),g.add(y);const _=new N(new ee(.12,6,5),e);_.position.set(0,-.45,.56),g.add(_);const S=new N(new Ae(.05,.4,.05),new $t({color:16752704,toneMapped:!1}));return S.position.set(0,-.5,.62),S.rotation.z=m*.3,g.add(S),g},f=d(-1),u=d(1);for(const m of[-1,1]){const g=new N(new ee(.12,6,5),e);g.position.set(m*.34,2.1,.8),t.add(g)}const p=new N(new He(1.45,.07,6,32),new $t({color:16738846,transparent:!0,opacity:.6,blending:Qt,depthWrite:!1,toneMapped:!1}));p.rotation.x=Math.PI/2,p.position.y=.12,t.add(p);const v=new N(new Tn(1.9,24),new $t({color:16734738,transparent:!0,opacity:.2,blending:Qt,depthWrite:!1,toneMapped:!1}));v.rotation.x=-Math.PI/2,v.position.y=.06,t.add(v),t.userData.parts={shards:h,heart:l,ring:p,pool:v,armL:f,armR:u}}return t}const Zi={slime:{name:"슬라임",geo:F_,hp:18,speed:1.5,dmg:7,xp:1,gold:1,radius:.42,cap:70,y:0},goblin:{name:"고블린",geo:z_,hp:30,speed:2.2,dmg:9,xp:2,gold:2,radius:.38,cap:64,y:0},bat:{name:"박쥐",geo:B_,hp:16,speed:3.1,dmg:6,xp:1,gold:1,radius:.3,cap:56,y:1.1,fly:!0},skeleton:{name:"해골 병사",geo:G_,hp:46,speed:1.9,dmg:11,xp:3,gold:3,radius:.36,cap:56,y:0},imp:{name:"화염 임프",geo:V_,hp:30,speed:2.5,dmg:8,xp:2,gold:2,radius:.3,cap:40,y:0,ranged:{range:5.4,cd:1.9,speed:7.2,dmg:9,color:16747068,r:.2}},orc:{name:"오크 광전사",geo:W_,hp:82,speed:2.35,dmg:14,xp:4,gold:4,radius:.44,cap:44,y:0},wisp:{name:"서리 정령",geo:X_,hp:34,speed:1.7,dmg:9,xp:3,gold:3,radius:.3,cap:40,y:.8,fly:!0,ranged:{range:5.8,cd:2.3,speed:6.4,dmg:11,color:9430783,r:.22}},gargoyle:{name:"가고일",geo:$_,hp:70,speed:2.9,dmg:13,xp:4,gold:4,radius:.38,cap:40,y:1,fly:!0},knight:{name:"갑옷 기사",geo:q_,hp:160,speed:1.6,dmg:18,xp:7,gold:7,radius:.5,cap:32,y:0,armor:.25},golem:{name:"엘리트 골렘",geo:H_,hp:190,speed:1.15,dmg:17,xp:9,gold:9,radius:.62,cap:22,y:0,elite:!0}},Od={"goblin-king":{name:"고블린 대왕",hpMul:9,dmg:18,radius:1.15,xp:60,gold:60,height:2.6,flyH:0},"bone-knight":{name:"해골 기사",hpMul:13,dmg:22,radius:1.2,xp:90,gold:90,height:2.8,flyH:0},"magma-golem":{name:"용암 골렘",hpMul:18,dmg:26,radius:1.5,xp:140,gold:140,height:3,flyH:0},"storm-wyvern":{name:"폭풍 와이번",hpMul:16,dmg:24,radius:1.3,xp:130,gold:130,height:2.6,flyH:.85,fly:!0},"frost-lich":{name:"서리 리치",hpMul:20,dmg:28,radius:1.25,xp:170,gold:170,height:2.7,flyH:.35,fly:!0},"abyss-hydra":{name:"심연의 히드라",hpMul:24,dmg:30,radius:1.45,xp:210,gold:210,height:3,flyH:0},"dune-scorpion":{name:"사막 스콜피온 킹",hpMul:26,dmg:32,radius:1.4,xp:240,gold:240,height:2.8,flyH:0},"thunder-griffin":{name:"천둥 그리핀",hpMul:28,dmg:34,radius:1.35,xp:270,gold:270,height:2.9,flyH:.9,fly:!0},"iron-titan":{name:"강철 타이탄",hpMul:34,dmg:36,radius:1.6,xp:320,gold:320,height:3.3,flyH:0},"void-dragon":{name:"공허 드래곤 로드",hpMul:40,dmg:40,radius:1.55,xp:380,gold:380,height:3.1,flyH:.3,fly:!0}},to=new Map;function Z_(i="slime"){let t=to.get(i);if(t)return t;switch(i){case"slime":t=new _n({vertexColors:!0,transparent:!0,opacity:.72,depthWrite:!1,shininess:95,specular:14221284,emissive:1919524,side:Zn});break;case"goblin":t=new _n({vertexColors:!0,shininess:26,specular:6969914,emissive:659974});break;case"bat":t=new _n({vertexColors:!0,shininess:40,specular:11571424,emissive:1575460,side:ye});break;case"skeleton":t=new _n({vertexColors:!0,shininess:55,specular:16777215,emissive:658452});break;case"imp":t=new _n({vertexColors:!0,shininess:42,specular:16756880,emissive:3803654,flatShading:!0});break;case"orc":t=new _n({vertexColors:!0,shininess:18,specular:6974026,emissive:658952});break;case"wisp":t=new _n({vertexColors:!0,shininess:120,specular:16777215,emissive:2779792,transparent:!0,opacity:.9});break;case"gargoyle":t=new _n({vertexColors:!0,flatShading:!0,shininess:12,specular:3814996,emissive:789016});break;case"knight":t=new _n({vertexColors:!0,shininess:90,specular:14673654,emissive:1316382});break;default:t=new _n({vertexColors:!0,flatShading:!0,shininess:8,specular:2760752,emissive:1705988});break}return to.set(i,t),t}let Ji=null,Qi=null;function K_(){return Ji||(Ji=k_()),Qi||(Qi=new $t({vertexColors:!0,transparent:!1,toneMapped:!1,side:Zn})),{geometry:Ji,material:Qi}}let ji=null,ts=null;function J_(){return ji||(ji=O_()),ts||(ts=new $t({vertexColors:!0,transparent:!0,opacity:1,depthWrite:!0,toneMapped:!1,side:Zn})),{geometry:ji,material:ts}}const Rr=new Map;function Q_(i){return Rr.has(i)||Rr.set(i,Zi[i].geo()),Rr.get(i)}function j_(){to.forEach(i=>i.dispose()),to.clear(),Rr.forEach(i=>i.dispose()),Rr.clear(),Ji==null||Ji.dispose(),Ji=null,Qi==null||Qi.dispose(),Qi=null,ji==null||ji.dispose(),ji=null,ts==null||ts.dispose(),ts=null}const en=Math.PI*2;function Oi(i,t=i){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function xr(i,t,e,n,s){for(let r=-1;r<=1;r++)for(let a=-1;a<=1;a++){const o=t+r*i,l=e+a*i;o<-n||o>i+n||l<-n||l>i+n||s(o,l)}}function er(i,t=4,e=!0){const n=new Nc(i);return n.colorSpace=e?xn:ni,n.wrapS=n.wrapT=Ur,n.anisotropy=t,n.minFilter=ii,n.magFilter=cn,n}function tM(i=4){const e=Oi(1024),n=e.getContext("2d"),s=(p,v)=>p+Math.random()*(v-p);n.fillStyle="#15122a",n.fillRect(0,0,1024,1024);for(let p=0;p<26;p++){const v=90+Math.random()*240,m=Math.random()*1024,g=Math.random()*1024,x=p%3===0?"96,76,152":p%3===1?"44,62,84":"22,16,44";xr(1024,m,g,v,(y,_)=>{const S=n.createRadialGradient(y,_,0,y,_,v);S.addColorStop(0,`rgba(${x},0.12)`),S.addColorStop(1,`rgba(${x},0)`),n.fillStyle=S,n.beginPath(),n.arc(y,_,v,0,en),n.fill()})}const r=7,a=1024/r,o=[],l=[];for(let p=0;p<r;p++){o[p]=[],l[p]=[];for(let v=0;v<r;v++)o[p][v]=s(-.24,.24)*a,l[p][v]=s(-.24,.24)*a}const c=(p,v)=>{const m=p%r,g=v%r;return[p*a+o[m][g],v*a+l[m][g]]},h=[];for(let p=0;p<r;p++)for(let v=0;v<r;v++){const m=[c(p,v),c(p+1,v),c(p+1,v+1),c(p,v+1)],g=Math.random(),x=g<.04?3:g<.14?2:g<.24?4:0,y=x===3,_=x===2,S=x===4;let b=s(42,50),M=s(39,47),w=s(70,82);y&&(b=s(58,66),M=s(52,60),w=s(58,66)),_&&(b=s(35,41),M=s(53,60),w=s(74,84)),S&&(b=s(32,37),M=s(29,34),w=s(52,60));const C=s(10,18),T=Math.min(m[0][0],m[1][0],m[2][0],m[3][0]),L=Math.min(m[0][1],m[1][1],m[2][1],m[3][1]),k=Math.max(m[0][0],m[1][0],m[2][0],m[3][0]),B=Math.max(m[0][1],m[1][1],m[2][1],m[3][1]),P=Math.abs((k-T)*(B-L)),G=[],W=18+Math.floor(P/700);for(let $=0;$<W;$++)G.push({x:T+Math.random()*(k-T),y:L+Math.random()*(B-L),r:.5+Math.random()*1.8,a:.02+Math.random()*.06,lit:Math.random()>.5});let z=null;Math.random()>.6&&(z={x:T+10+Math.random()*Math.max(1,k-T-20),y:L+10+Math.random()*Math.max(1,B-L-20),r:8+Math.random()*18});let at=null;if(Math.random()>.68){let $=T+6+Math.random()*Math.max(1,k-T-12),et=L+6,rt=Math.PI/2+(Math.random()-.5)*.6;at=[[$,et]];for(let Rt=0;Rt<3;Rt++)rt+=(Math.random()-.5)*1,$=Math.min(k-5,Math.max(T+5,$+Math.cos(rt)*(6+Math.random()*14))),et=Math.min(B-5,Math.max(L+5,et+Math.sin(rt)*(6+Math.random()*14))),at.push([$,et])}h.push({quad:m,r0:b,g0:M,b0:w,lift:C,grain:G,hollow:z,crack:at,bevel:s(.1,.18)})}const d=(p,v,m)=>{const g=p.quad.map(([W,z])=>[W+v,z+m]),[x,y,_,S]=g,b=Math.min(x[0],y[0],_[0],S[0]),M=Math.min(x[1],y[1],_[1],S[1]),w=Math.max(x[0],y[0],_[0],S[0]),C=Math.max(x[1],y[1],_[1],S[1]),{r0:T,g0:L,b0:k,lift:B}=p,P=n.createLinearGradient(b,M,w,C);P.addColorStop(0,`rgb(${Math.round(T+B)},${Math.round(L+B)},${Math.round(k+B*1.1)})`),P.addColorStop(.6,`rgb(${Math.round(T)},${Math.round(L)},${Math.round(k)})`),P.addColorStop(1,`rgb(${Math.round(T-6)},${Math.round(L-6)},${Math.round(k-9)})`);const G=()=>{n.beginPath(),n.moveTo(x[0],x[1]),n.lineTo(y[0],y[1]),n.lineTo(_[0],_[1]),n.lineTo(S[0],S[1]),n.closePath()};G(),n.fillStyle=P,n.fill(),n.strokeStyle="rgba(4,2,12,0.55)",n.lineWidth=2,n.lineJoin="round",G(),n.stroke(),n.strokeStyle=`rgba(206,200,255,${p.bevel})`,n.lineWidth=1.6,n.beginPath(),n.moveTo(S[0],S[1]),n.lineTo(x[0],x[1]),n.lineTo(y[0],y[1]),n.stroke(),n.strokeStyle="rgba(2,1,8,0.35)",n.lineWidth=2.2,n.beginPath(),n.moveTo(y[0],y[1]),n.lineTo(_[0],_[1]),n.lineTo(S[0],S[1]),n.stroke();for(const W of p.grain)n.fillStyle=W.lit?`rgba(200,192,255,${W.a})`:`rgba(4,2,12,${W.a})`,n.beginPath(),n.arc(W.x+v,W.y+m,W.r,0,en),n.fill();if(p.hollow){const W=p.hollow,z=n.createRadialGradient(W.x+v,W.y+m,0,W.x+v,W.y+m,W.r);z.addColorStop(0,"rgba(4,2,12,0.22)"),z.addColorStop(1,"rgba(4,2,12,0)"),n.fillStyle=z,n.beginPath(),n.arc(W.x+v,W.y+m,W.r,0,en),n.fill()}p.crack&&(n.strokeStyle="rgba(3,2,9,0.5)",n.lineWidth=1.4,n.beginPath(),p.crack.forEach(([W,z],at)=>{at===0?n.moveTo(W+v,z+m):n.lineTo(W+v,z+m)}),n.stroke())},f=[];for(const p of h)for(const v of[-1024,0,1024])for(const m of[-1024,0,1024]){const g=Math.min(...p.quad.map(S=>S[0]))+v,x=Math.max(...p.quad.map(S=>S[0]))+v,y=Math.min(...p.quad.map(S=>S[1]))+m,_=Math.max(...p.quad.map(S=>S[1]))+m;x<-4||g>1028||_<-4||y>1028||(d(p,v,m),f.push(p.quad.map(([S,b])=>[S+v,b+m])))}for(let p=0;p<30;p++){const v=Math.random()*1024,m=Math.random()*1024,g=18+Math.random()*60,x=Math.random()>.55;xr(1024,v,m,g,(y,_)=>{const S=n.createRadialGradient(y,_,0,y,_,g);S.addColorStop(0,x?"rgba(62,124,84,0.13)":"rgba(60,76,140,0.11)"),S.addColorStop(1,x?"rgba(62,124,84,0)":"rgba(60,76,140,0)"),n.fillStyle=S,n.beginPath(),n.arc(y,_,g,0,en),n.fill()})}for(let p=0;p<420;p++){const v=Math.random()*1024,m=Math.random()*1024,g=.6+Math.random()*1.4,x=.03+Math.random()*.06,y=Math.random()>.45;xr(1024,v,m,3,(_,S)=>{n.fillStyle=y?`rgba(196,186,240,${x})`:`rgba(6,4,16,${x})`,n.beginPath(),n.arc(_,S,g,0,en),n.fill()})}for(let p=0;p<14;p++){const v=Math.random()*1024,m=Math.random()*1024,g=90+Math.random()*190;xr(1024,v,m,g,(x,y)=>{const _=n.createRadialGradient(x,y,0,x,y,g),S=Math.random()>.5;_.addColorStop(0,S?"rgba(6,4,16,0.16)":"rgba(150,140,220,0.05)"),_.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=_,n.beginPath(),n.arc(x,y,g,0,en),n.fill()})}for(let p=0;p<2600;p++){const v=Math.random()*1024,m=Math.random()*1024,g=.4+Math.random()*1.1,x=.015+Math.random()*.045,y=Math.random()>.5?`rgba(210,200,255,${x})`:`rgba(3,2,10,${x})`;xr(1024,v,m,2,(_,S)=>{n.fillStyle=y,n.beginPath(),n.arc(_,S,g,0,en),n.fill()})}const u=er(e,i);return u.repeat.set(21,21),{map:u,normalMap:eM(f),quads:f.length}}function eM(i,t=512,e=4.2){const n=t/1024,s=Oi(t),r=s.getContext("2d");r.fillStyle="#101010",r.fillRect(0,0,t,t);const a=u=>{r.beginPath(),u.forEach(([p,v],m)=>m?r.lineTo(p*n,v*n):r.moveTo(p*n,v*n)),r.closePath()};r.fillStyle="#e2e2e2";for(const u of i)a(u),r.fill();r.save();for(const u of i)a(u),r.clip(),r.lineJoin="round",r.lineWidth=7,r.strokeStyle="#f2f2f2",r.save(),r.translate(-2,-2),a(u),r.stroke(),r.restore(),r.strokeStyle="#8a8a8a",r.save(),r.translate(2.5,2.5),a(u),r.stroke(),r.restore(),r.restore();const l=Oi(t).getContext("2d");try{l.filter="blur(2.5px)"}catch{}for(let u=-1;u<=1;u++)for(let p=-1;p<=1;p++)l.drawImage(s,u*t,p*t);const c=l.getImageData(0,0,t,t).data,h=new Uint8Array(t*t*4),d=(u,p)=>c[((p+t)%t*t+(u+t)%t)*4]/255;for(let u=0;u<t;u++)for(let p=0;p<t;p++){const v=d(p+1,u)-d(p-1,u),m=d(p,u+1)-d(p,u-1);let g=-v*e,x=-m*e,y=1;const _=Math.hypot(g,x,y)||1;g/=_,x/=_,y/=_;const S=(u*t+p)*4;h[S]=Math.round((g*.5+.5)*255),h[S+1]=Math.round((x*.5+.5)*255),h[S+2]=Math.round((y*.5+.5)*255),h[S+3]=255}const f=new Lc(h,t,t,$n);return f.wrapS=f.wrapT=Ur,f.repeat.set(21,21),f.magFilter=cn,f.minFilter=ii,f.generateMipmaps=!0,f.colorSpace=ni,f.needsUpdate=!0,f}function yf(){const t=Oi(512),e=t.getContext("2d"),n=512/2,s=512/2;e.translate(n,s),e.lineCap="round";const r=(l,c,h,d=0)=>{e.beginPath(),e.strokeStyle=`rgba(255,255,255,${h})`,e.lineWidth=c,e.shadowColor=`rgba(255,255,255,${d})`,e.shadowBlur=d?12:0,e.arc(0,0,l,0,en),e.stroke(),e.shadowBlur=0};r(512*.47,3,.85),r(512*.44,1.2,.4),r(512*.34,2.2,.55),r(512*.3,1,.3),r(512*.16,1.6,.5),r(512*.05,2,.7);for(let l=0;l<48;l++){const c=l/48*en,h=l%4===0,d=512*.44,f=512*(h?.415:.428);e.strokeStyle=`rgba(255,255,255,${h?.7:.34})`,e.lineWidth=h?2.4:1.3,e.beginPath(),e.moveTo(Math.cos(c)*d,Math.sin(c)*d),e.lineTo(Math.cos(c)*f,Math.sin(c)*f),e.stroke()}for(let l=0;l<24;l++){const c=l/24*en,h=512*.318;e.save(),e.rotate(c),e.translate(h,0),e.rotate(Math.PI/2),e.strokeStyle="rgba(255,255,255,0.42)",e.lineWidth=1.7;const d=2+l%3;for(let f=0;f<d;f++)e.beginPath(),e.moveTo((Math.random()-.5)*8,(Math.random()-.5)*10),e.lineTo((Math.random()-.5)*8,(Math.random()-.5)*10),e.stroke();e.restore()}e.strokeStyle="rgba(255,255,255,0.45)",e.lineWidth=1.8;const a=7;for(let l=0;l<2;l++){e.beginPath();for(let c=0;c<=a;c++){const h=c/a*en+l*.45,d=512*.29,f=Math.cos(h)*d,u=Math.sin(h)*d;c===0?e.moveTo(f,u):e.lineTo(f,u)}e.stroke()}const o=e.createRadialGradient(0,0,0,0,0,512*.2);return o.addColorStop(0,"rgba(255,255,255,0.5)"),o.addColorStop(.45,"rgba(255,255,255,0.12)"),o.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=o,e.beginPath(),e.arc(0,0,512*.2,0,en),e.fill(),er(t,4)}function Sf(){const t=Oi(256),e=t.getContext("2d"),n=256/2,s=256/2,r=e.createRadialGradient(n,s,256*.2,n,s,256*.5);r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.5,"rgba(255,255,255,0.05)"),r.addColorStop(.72,"rgba(255,255,255,0.20)"),r.addColorStop(.845,"rgba(255,255,255,0.62)"),r.addColorStop(.905,"rgba(255,255,255,0.95)"),r.addColorStop(.945,"rgba(255,255,255,0.42)"),r.addColorStop(.985,"rgba(255,255,255,0.06)"),r.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=r,e.beginPath(),e.arc(n,s,256*.5,0,en),e.fill();for(let a=0;a<54;a++){const o=a/54*en+Math.random()*.05,l=.02+Math.random()*.05,c=256*(.62+Math.random()*.16),h=256*(.9+Math.random()*.06),d=.1+Math.random()*.34;e.strokeStyle=`rgba(255,255,255,${d})`,e.lineWidth=1+Math.random()*2.6,e.beginPath(),e.arc(n,s,(c+h)*.5,o-l,o+l),e.stroke()}for(let a=0;a<14;a++){const o=Math.random()*en,l=256*.9,c=n+Math.cos(o)*l,h=s+Math.sin(o)*l,d=e.createRadialGradient(c,h,0,c,h,7);d.addColorStop(0,"rgba(255,255,255,0.95)"),d.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=d,e.beginPath(),e.arc(c,h,7,0,en),e.fill()}return er(t,2)}function bf(){const t=Oi(128),e=t.getContext("2d"),n=e.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);n.addColorStop(0,"rgba(255,255,255,0.9)"),n.addColorStop(.35,"rgba(255,255,255,0.34)"),n.addColorStop(.7,"rgba(255,255,255,0.08)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,128,128);const s=er(t,2);return s.wrapS=s.wrapT=Ln,s}function nM(){const t=Oi(128),e=t.getContext("2d"),n=128/2,s=128/2,r=e.createRadialGradient(n,s,0,n,s,128*.24);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.5,"rgba(255,255,255,0.45)"),r.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=r,e.beginPath(),e.arc(n,s,128*.24,0,en),e.fill(),e.globalCompositeOperation="lighter";for(const a of[0,Math.PI/2]){e.save(),e.translate(n,s),e.rotate(a);const o=e.createLinearGradient(-128*.5,0,128*.5,0);o.addColorStop(0,"rgba(255,255,255,0)"),o.addColorStop(.5,"rgba(255,255,255,0.85)"),o.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=o,e.fillRect(-128*.5,-2.2,128,4.4),e.restore()}return er(t,2)}function Gs(){const t=Oi(64),e=t.getContext("2d"),n=e.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.4,"rgba(255,255,255,0.55)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64);const s=er(t,2);return s.wrapS=s.wrapT=Ln,s}const Yi=Math.PI*2;function zd(i,t,e){i.computeBoundingBox();const n=i.boundingBox,s=Math.max(1e-4,n.max.y-n.min.y),r=new Ot(t),a=new Ot(e),o=new Ot,l=i.attributes.position,c=new Float32Array(l.count*3);for(let h=0;h<l.count;h++){const d=Math.min(1,Math.max(0,(l.getY(h)-n.min.y)/s));o.copy(a).lerp(r,Math.pow(d,.9)),c[h*3]=o.r,c[h*3+1]=o.g,c[h*3+2]=o.b}return i.setAttribute("color",new Xe(c,3)),i}function iM({renderer:i,scene:t,rng:e=Math.random}){var Qe,Ne;const n=new oe;n.name="terrain",t.add(n);const s=Math.min(8,((Ne=(Qe=i==null?void 0:i.capabilities)==null?void 0:Qe.getMaxAnisotropy)==null?void 0:Ne.call(Qe))||4),r=[],a=new un(160,160),o=tM(s),l=new _n({map:o.map,normalMap:o.normalMap,normalScale:new bt(1.5,1.5),color:16777215,specular:1840944,shininess:7,emissive:525850}),c=new N(a,l);c.rotation.x=-Math.PI/2,c.receiveShadow=!1,n.add(c),r.push(a,l,o.normalMap);const h=yf(),d=new $t({map:h,transparent:!0,opacity:.12,color:9137407,blending:Qt,depthWrite:!1,toneMapped:!1,side:ye}),f=new un(1,1),u=9,p=new Je(f,d,u);p.frustumCulled=!1;const v=[9137407,7297760,10124287,6258400,9137407,8019148,10451686,6969544,9401584],m=new Re,g=[[0,0,17,0],[18,-24,8,.6],[-26,14,7,1.9],[34,28,6,3.1],[-38,-30,7.5,.9],[6,-46,6.5,2.4],[-10,44,7,4.2],[46,-8,5.5,5.1],[-50,34,6,2.9]];for(let Z=0;Z<u;Z++){const[ot,Lt,I,zt]=g[Z];m.position.set(ot,.045,Lt),m.rotation.set(-Math.PI/2,0,zt),m.scale.setScalar(I),m.updateMatrix(),p.setMatrixAt(Z,m.matrix);const Vt=new Ot(v[Z%v.length]);p.setColorAt&&p.setColorAt(Z,Vt)}p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0),n.add(p),r.push(f,d);const x=(Z,ot)=>Z+e()*(ot-Z),y=(Z,ot)=>{const Lt=e()*Yi,I=x(Z,ot);return[Math.cos(Lt)*I,Math.sin(Lt)*I]},_=new lo(1,0);zd(_,9077684,2761796);const S=new _n({color:16777215,vertexColors:!0,specular:2761792,shininess:8,flatShading:!0}),b=230,M=new Je(_,S,b);M.frustumCulled=!1;const w=[14209778,12564196,15260912,11116748,15787775];for(let Z=0;Z<b;Z++){const[ot,Lt]=y(2.4,74),I=Z%17===0?x(.24,.38):x(.05,.18);m.position.set(ot,I*x(.05,.16),Lt),m.rotation.set(e()*.4,e()*Yi,e()*.4),m.scale.set(I*x(1,1.5),I*x(.45,.8),I*x(1,1.5)),m.updateMatrix(),M.setMatrixAt(Z,m.matrix);const zt=new Ot(w[Z%w.length]);zt.offsetHSL(x(-.03,.03),0,x(-.05,.05)),M.setColorAt&&M.setColorAt(Z,zt)}M.instanceMatrix.needsUpdate=!0,M.instanceColor&&(M.instanceColor.needsUpdate=!0),n.add(M),r.push(_,S);const C=new Tn(1,10),T=new $t({color:328460,transparent:!0,opacity:.22,depthWrite:!1}),L=new Je(C,T,b);L.frustumCulled=!1;for(let Z=0;Z<b;Z++){M.getMatrixAt(Z,m.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale);const ot=Math.max(m.scale.x,m.scale.z)||.1;m.position.y=.025,m.rotation.set(-Math.PI/2,0,0),m.scale.setScalar(ot*.95),m.updateMatrix(),L.setMatrixAt(Z,m.matrix)}L.instanceMatrix.needsUpdate=!0,n.add(L),r.push(C,T);const k=new Hn(1,0),B=(Z,ot,Lt)=>{const I=new _n({color:ot,specular:16777215,shininess:90,emissive:Lt,transparent:!0,opacity:.92,flatShading:!0}),zt=new Je(k,I,Z);zt.frustumCulled=!1;for(let Vt=0;Vt<Z;Vt++){const[le,dt]=y(4,68),Kt=x(.4,1.1);m.position.set(le,Kt*.32,dt),m.rotation.set(x(-.25,.25),e()*Yi,x(-.25,.25)),m.scale.set(x(.13,.26),Kt,x(.13,.26)),m.updateMatrix(),zt.setMatrixAt(Vt,m.matrix)}return zt.instanceMatrix.needsUpdate=!0,n.add(zt),r.push(I),zt};B(26,8018646,3085928),B(14,5224152,1327710);const P=new ze(.17,.26,1,6,1,!1);zd(P,8024726,1183266);const G=new _n({color:16777215,vertexColors:!0,specular:1709608,shininess:6,flatShading:!0}),W=18,z=new Je(P,G,W);z.frustumCulled=!1;for(let Z=0;Z<W;Z++){const[ot,Lt]=y(16,72),I=x(.5,1.5);m.position.set(ot,I*.5-.06,Lt),m.rotation.set(x(-.06,.06),e()*Yi,x(-.06,.06)),m.scale.set(x(.85,1.2),I,x(.85,1.2)),m.updateMatrix(),z.setMatrixAt(Z,m.matrix)}z.instanceMatrix.needsUpdate=!0,n.add(z),r.push(P,G);const at=new ee(1,6,5),$=new $t({color:8057040,transparent:!0,opacity:.5,blending:Qt,depthWrite:!1,toneMapped:!1}),et=26,rt=new Je(at,$,et);rt.frustumCulled=!1;for(let Z=0;Z<et;Z++){const[ot,Lt]=y(3,62),I=x(.09,.2);m.position.set(ot,x(.04,.2),Lt),m.rotation.set(0,0,0),m.scale.set(I*x(1,1.8),I*x(.6,1.2),I*x(1,1.8)),m.updateMatrix(),rt.setMatrixAt(Z,m.matrix)}rt.instanceMatrix.needsUpdate=!0,n.add(rt),r.push(at,$);const Rt=Gs(),qt=20,J=new un(1,1),ft=new $t({map:Rt,color:16777215,transparent:!0,opacity:.16,blending:Qt,depthWrite:!1,toneMapped:!1,side:ye}),wt=new Je(J,ft,qt);wt.frustumCulled=!1,wt.renderOrder=1;const Bt=[];for(let Z=0;Z<qt;Z++){const[ot,Lt]=y(0,52),I=x(2.2,5.5),zt=new Ot(e()>.55?9403391:7317759);zt.multiplyScalar(x(.25,.6)),wt.setColorAt(Z,zt),Bt.push({x:ot,z:Lt,size:I,phase:e()*Yi,speed:x(.04,.12),rot:e()*Yi}),m.position.set(ot,.16,Lt),m.rotation.set(-Math.PI/2,0,e()*Yi),m.scale.setScalar(I),m.updateMatrix(),wt.setMatrixAt(Z,m.matrix)}wt.instanceMatrix.needsUpdate=!0,wt.instanceColor&&(wt.instanceColor.needsUpdate=!0),n.add(wt),r.push(J,ft);const pt=150,Ft=new Float32Array(pt*3),_e=new Float32Array(pt*3),Ut=new Float32Array(pt*3);for(let Z=0;Z<pt;Z++){const[ot,Lt]=y(0,34);Ft[Z*3]=ot,Ft[Z*3+1]=x(.1,3.2),Ft[Z*3+2]=Lt,Ut[Z*3]=x(-.06,.06),Ut[Z*3+1]=x(.03,.14),Ut[Z*3+2]=x(-.06,.06);const I=new Ot(e()>.5?14208255:11069695);I.multiplyScalar(x(.3,.8)),_e[Z*3]=I.r,_e[Z*3+1]=I.g,_e[Z*3+2]=I.b}const re=new be;re.setAttribute("position",new Xe(Ft,3)),re.setAttribute("color",new Xe(_e,3));const de=new oo({size:.11,map:Rt,vertexColors:!0,transparent:!0,opacity:.75,blending:Qt,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}),ie=new Dc(re,de);ie.frustumCulled=!1,n.add(ie),r.push(re,de);let se=0;function Pe(Z,ot){se+=Z;for(let zt=0;zt<qt;zt++){const Vt=Bt[zt],le=Vt.x+Math.sin(se*Vt.speed+Vt.phase)*3.2,dt=Vt.z+Math.cos(se*Vt.speed*.8+Vt.phase)*2.6;m.position.set(le,.16+Math.sin(se*Vt.speed*1.6+Vt.phase)*.05,dt),m.rotation.set(-Math.PI/2,0,Vt.rot+se*Vt.speed*.4);const Kt=1+Math.sin(se*Vt.speed*2.2+Vt.phase)*.12;m.scale.setScalar(Vt.size*Kt),m.updateMatrix(),wt.setMatrixAt(zt,m.matrix)}wt.instanceMatrix.needsUpdate=!0;const Lt=ot?ot.position.x:0,I=ot?ot.position.z:0;for(let zt=0;zt<pt;zt++)Ft[zt*3]+=Ut[zt*3]*Z,Ft[zt*3+1]+=Ut[zt*3+1]*Z,Ft[zt*3+2]+=Ut[zt*3+2]*Z,Ft[zt*3+1]>3.4&&(Ft[zt*3]=Lt+(e()-.5)*26,Ft[zt*3+1]=.06,Ft[zt*3+2]=I+(e()-.5)*26);re.attributes.position.needsUpdate=!0}function Ce(){r.forEach(Z=>{var ot;return(ot=Z.dispose)==null?void 0:ot.call(Z)}),J.dispose(),ft.dispose(),re.dispose(),de.dispose(),n.removeFromParent()}function Le(Z){var ot,Lt;Z&&(l.color.setHex((ot=Z.floor)!=null?ot:16777215),d.color.setHex((Lt=Z.sigil)!=null?Lt:9137407))}return{group:n,floor:c,update:Pe,dispose:Ce,tint:Le}}const wf=Math.PI*2;class Bd{constructor(t,{count:e=240,texture:n=null,size:s=1}={}){const r=new un(s,s),a=new $t({map:n||Gs(),transparent:!0,opacity:1,blending:Qt,depthWrite:!1,depthTest:!0,toneMapped:!1,side:ye});this.mesh=new Je(r,a,e),this.mesh.instanceMatrix.setUsage(An),this.mesh.frustumCulled=!1,this.mesh.count=0,this.mesh.instanceColor=new gi(new Float32Array(e*3),3),this.mesh.instanceColor.setUsage(An),this.mesh.renderOrder=3,t.add(this.mesh),this.count=e,this.nodes=Array.from({length:e},()=>({life:0,max:1,x:0,y:0,z:0,size:1,r:1,g:1,b:1,spin:0,rot:0})),this.cursor=0,this._dummy=new Re}emit(t,e,n,s,r,a=.25,o=0){const l=this.nodes[this.cursor];this.cursor=(this.cursor+1)%this.count;const c=zc(r);return l.life=a,l.max=a,l.x=t,l.y=e,l.z=n,l.size=s,l.r=c.r,l.g=c.g,l.b=c.b,l.spin=o,l.rot=Math.random()*wf,l}update(t,e){const n=this._dummy;let s=0;const r=e.quaternion;for(let a=0;a<this.count;a++){const o=this.nodes[a];if(o.life<=0||(o.life-=t,o.life<=0))continue;const l=o.life/o.max,c=o.spin?1+(1-l)*1.2:l,h=o.size*(.35+.65*(o.spin?1:Math.pow(l,.55)));n.position.set(o.x,o.y,o.z),n.quaternion.copy(r),o.spin&&n.rotateZ(o.rot+(1-l)*1.6),n.scale.setScalar(Math.max(1e-4,h*(o.spin?c:1))),n.updateMatrix(),this.mesh.setMatrixAt(s,n.matrix);const d=o.spin?l:Math.pow(l,1.35);this.mesh.instanceColor.setXYZ(s,o.r*d,o.g*d,o.b*d),s++}this.mesh.count=s,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}clear(){this.nodes.forEach(t=>t.life=0),this.mesh.count=0}}class sM{constructor(t,{slots:e=10}={}){const n=new un(1,1),s=Sf(),r=bf();this.slots=[];for(let a=0;a<e;a++){const o=new oe;o.rotation.x=-Math.PI/2,o.visible=!1,o.renderOrder=2;const l=(f,u)=>{const p=new N(n,new $t({map:f,transparent:!0,opacity:u,blending:Qt,depthWrite:!1,depthTest:!0,toneMapped:!1,side:ye}));return o.add(p),p},c=l(r,0),h=l(s,0),d=l(s,0);t.add(o),this.slots.push({group:o,wake:c,rim:h,echo:d,life:0,max:1,from:.3,to:1,radius:1,width:.4})}this.ringGeo=n,this.ringTex=s,this.discTex=r}spawn(t,e,n,s,r,a=.4){const o=this.slots.find(c=>c.life<=0)||this.slots[0];o.life=s,o.max=s,o.radius=r,o.width=a,o.group.visible=!0,o.group.position.set(t,.05,e),o.group.rotation.z=Math.random()*wf;const l=zc(n);return o.rim.material.color.copy(l),o.echo.material.color.copy(l).multiplyScalar(.72),o.wake.material.color.copy(l).multiplyScalar(.5),o.rim.material.opacity=.9,o.echo.material.opacity=.6,o.wake.material.opacity=.35,o.group.scale.setScalar(.001),o}update(t){for(const e of this.slots){if(e.life<=0)continue;if(e.life-=t,e.life<=0){e.group.visible=!1;continue}const n=1-e.life/e.max,s=Math.pow(n,.58),r=e.from+(e.radius-e.from)*s;e.group.scale.setScalar(r),e.group.rotation.z+=t*.35;const a=Math.pow(1-n,1.35);e.rim.material.opacity=.95*a,e.echo.material.opacity=.55*Math.pow(1-Math.min(1,n*1.6),1.2),e.echo.scale.setScalar(.72+n*.1),e.wake.material.opacity=.32*Math.pow(1-n,2.2)}}dispose(){for(const t of this.slots)t.rim.material.dispose(),t.echo.material.dispose(),t.wake.material.dispose();this.ringGeo.dispose(),this.ringTex.dispose(),this.discTex.dispose()}}class rM{constructor(t,{slots:e=8}={}){this.geoCache=new Map,this.slots=[];for(let n=0;n<e;n++){const s=new oe;s.visible=!1,s.renderOrder=2;const r=l=>{const c=new N(l,new $t({color:16738876,transparent:!0,opacity:0,blending:Qt,depthWrite:!1,depthTest:!0,toneMapped:!1,side:ye}));return c.rotation.x=Math.PI/2,s.add(c),c},a=r(this._circleGeo(Math.PI*2)),o=r(this._ringGeo(Math.PI*2));t.add(s),this.slots.push({root:s,fill:a,outline:o,life:0,max:1,mode:"circle",radius:1})}}_circleGeo(t){const e=`c${t.toFixed(3)}`;let n=this.geoCache.get(e);return n||(n=new Tn(1,Math.max(12,Math.ceil(t*14)),Math.PI/2-t/2,t),this.geoCache.set(e,n)),n}_ringGeo(t){const e=`r${t.toFixed(3)}`;let n=this.geoCache.get(e);return n||(n=new qr(.93,1,Math.max(16,Math.ceil(t*20)),1,Math.PI/2-t/2,t),this.geoCache.set(e,n)),n}spawn(t){var s;const e=this.slots.find(r=>r.life<=0)||this.slots[0],n=zc((s=t.color)!=null?s:16738876);if(e.life=e.max=Math.max(.15,t.dur||.8),e.mode=t.shape||"circle",e.radius=t.radius||1,e.root.visible=!0,e.root.position.set(t.x,.06,t.z),e.root.rotation.set(0,t.angle||0,0),e.fill.material.color.copy(n),e.outline.material.color.copy(n),e.fill.material.opacity=.08,e.outline.material.opacity=.4,e.mode==="line"){const r=t.length||8,a=t.width||1.6;e.fill.geometry=this._lineGeo(),e.fill.scale.set(a,r,1),e.fill.position.set(0,r/2,0),e.outline.geometry=this._lineGeo(),e.outline.scale.set(a*.16,r,1),e.outline.position.set(0,r/2,0)}else if(e.mode==="cone"){const r=Math.max(.2,Math.min(Math.PI*2,t.arc||1.2));e.fill.geometry=this._circleGeo(r),e.fill.scale.setScalar(e.radius),e.fill.position.set(0,0,0),e.outline.geometry=this._ringGeo(r),e.outline.scale.setScalar(e.radius),e.outline.position.set(0,0,0)}else e.fill.geometry=this._circleGeo(Math.PI*2),e.fill.scale.setScalar(e.radius),e.fill.position.set(0,0,0),e.outline.geometry=this._ringGeo(Math.PI*2),e.outline.scale.setScalar(e.radius),e.outline.position.set(0,0,0);return e}_lineGeo(){let t=this.geoCache.get("line");return t||(t=new un(1,1),this.geoCache.set("line",t)),t}update(t){for(const e of this.slots){if(e.life<=0)continue;if(e.life-=t,e.life<=0){e.root.visible=!1;continue}const n=1-e.life/e.max,s=e.mode==="circle"?1+Math.sin(n*Math.PI)*.02:1;e.root.scale.setScalar(s),e.fill.material.opacity=.07+Math.pow(n,.8)*.3,e.outline.material.opacity=.32+n*.55+Math.sin(n*18)*.06}}clear(){for(const t of this.slots)t.life=0,t.root.visible=!1}dispose(){for(const t of this.slots)t.fill.material.dispose(),t.outline.material.dispose(),t.root.removeFromParent();this.geoCache.forEach(t=>t.dispose()),this.geoCache.clear()}}const Gd=new Map;function zc(i){typeof i!="number"&&(i=16777215);let t=Gd.get(i);return t||(t=new Ot(i),Gd.set(i,t)),t}const nn=Math.PI*2,gn=(i,t,e)=>i<t?t:i>e?e:i,Hd={fire:{main:16734736,hot:16761933,deep:9376256,ground:16742958},ice:{main:3982591,hot:14088191,deep:1000888,ground:8379647},thunder:{main:9389567,hot:14863615,deep:3476136,ground:11633663},forest:{main:6541110,hot:14221194,deep:1333792,ground:9099866},gold:{main:16756736,hot:16771466,deep:9064960,ground:16761402},diamond:{main:7325951,hot:15924223,deep:2060224,ground:13496063},white:{main:16763002,hot:16774882,deep:12085788,ground:16770754},spotted:{main:2285748,hot:14221302,deep:752226,ground:9433820}};function Ef(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Bc(i,t,e){const n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);const s=new Nc(n);return s.colorSpace=xn,s.wrapS=s.wrapT=Ln,s}function aM(){return Bc(8,128,i=>{const t=i.createLinearGradient(0,128,0,0);t.addColorStop(0,"rgba(255,255,255,0.98)"),t.addColorStop(.22,"rgba(255,255,255,0.72)"),t.addColorStop(.62,"rgba(255,255,255,0.22)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,8,128)})}function oM(){return Bc(512,512,t=>{t.translate(256,256),t.lineCap="round",t.globalCompositeOperation="lighter";const n=22;for(let r=0;r<n;r++){const a=r/n*nn+(r%2?.05:-.03),o=512*(.34+.14*(r*37%11)/11),l=r%3===0?34:18,c=t.createLinearGradient(Math.cos(a)*512*.03,Math.sin(a)*512*.03,Math.cos(a)*o,Math.sin(a)*o);c.addColorStop(0,"rgba(255,255,255,0.35)"),c.addColorStop(.5,"rgba(255,255,255,0.95)"),c.addColorStop(1,"rgba(255,255,255,0)"),t.strokeStyle=c,t.lineWidth=l,t.beginPath(),t.moveTo(Math.cos(a)*512*.03,Math.sin(a)*512*.03),t.lineTo(Math.cos(a)*o,Math.sin(a)*o),t.stroke()}const s=t.createRadialGradient(0,0,0,0,0,512*.26);s.addColorStop(0,"rgba(255,255,255,0.95)"),s.addColorStop(.38,"rgba(255,255,255,0.32)"),s.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=s,t.beginPath(),t.arc(0,0,512*.26,0,nn),t.fill()})}function lM(){return Bc(512,512,t=>{t.translate(256,256),t.lineCap="round";const n=Ef(1234);for(let r=0;r<16;r++){const a=r/16*nn+n()*.2;let o=512*.12,l=Math.cos(a)*o,c=Math.sin(a)*o;t.beginPath(),t.moveTo(l,c);for(let h=0;h<6;h++){o+=512*(.05+n()*.035);const d=(n()-.5)*.5;l=Math.cos(a+d)*o,c=Math.sin(a+d)*o,t.lineTo(l,c)}t.strokeStyle=`rgba(255,255,255,${.5-r*.01})`,t.lineWidth=4,t.stroke()}const s=t.createRadialGradient(0,0,512*.05,0,0,512*.34);s.addColorStop(0,"rgba(255,255,255,0.32)"),s.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=s,t.beginPath(),t.arc(0,0,512*.34,0,nn),t.fill()})}const Ue=i=>1-Math.pow(1-gn(i,0,1),2.2);function cM(i,t,e,n){const s=new oe;s.visible=!1,s.renderOrder=4,i.add(s);const r=x=>new $t({transparent:!0,opacity:0,blending:Qt,depthWrite:!1,depthTest:!0,toneMapped:!1,side:ye,...x}),a=new N(t.plane,r({map:e.rune,color:n.main}));a.rotation.x=-Math.PI/2,a.position.y=.075,s.add(a);const o=new N(t.plane,r({map:e.ray,color:n.main}));o.rotation.x=-Math.PI/2,o.position.y=.09,s.add(o);const l=new N(t.plane,r({map:e.disc,color:n.main}));l.rotation.x=-Math.PI/2,l.position.y=.05,s.add(l);const c=new N(t.plane,r({map:e.crack,color:n.hot}));c.rotation.x=-Math.PI/2,c.position.y=.06,s.add(c);const h=[];for(let x=0;x<4;x++){const y=new N(t.torus,r({color:n.main}));y.rotation.x=Math.PI/2,y.position.y=.12,s.add(y),h.push(y)}const d=[];for(let x=0;x<6;x++){const y=new N(t.flame,r({map:e.pillar,color:n.main}));y.position.y=.5,s.add(y),d.push(y)}const f=[];for(let x=0;x<7;x++){const y=new N(t.spike,r({color:n.hot}));y.visible=!1,s.add(y);const _={angle:0,tilt:0,radius:.2,height:1,delay:0,width:.11,axis:new F(0,0,1)};y.userData=_,f.push(y)}const u=new Je(t.shard,r({color:n.hot}),40);u.frustumCulled=!1,u.count=0,u.instanceMatrix.setUsage(An),s.add(u);const p=new N(t.sphere,r({map:e.dot,color:n.hot}));s.add(p);const v=new N(t.dome,r({color:n.main}));s.add(v);const m=new Re,g=Array.from({length:40},()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,s:1,rot:0,spin:0,tilt:0,grav:-9}));return{group:s,rune:a,rays:o,disc:l,crack:c,rings:h,pillars:d,spikes:f,shards:u,core:p,dome:v,dummy:m,shardData:g,kind:null,t:0,dur:0,radius:2,power:1,evolved:0,shardCount:0,ringCount:0,pillarCount:0,spikeCount:0,seed:0,x:0,z:0}}function hM(i,t,e,n){const s=c=>new $t({transparent:!0,opacity:0,blending:Qt,depthWrite:!1,depthTest:!0,toneMapped:!1,side:ye,...c}),r=new oe;r.visible=!1,i.add(r);const a=new N(t.column,s({map:e.pillar,color:n.main}));a.position.y=5,a.scale.set(.2,12,.2),r.add(a);const o=new N(t.torus,s({color:n.main}));o.rotation.x=Math.PI/2,o.position.y=.08,r.add(o);const l=new N(t.sphere,s({map:e.dot,color:n.hot}));return l.scale.setScalar(.5),r.add(l),{group:r,column:a,ring:o,spark:l,t:1,delay:0,dur:.5,radius:1.6,width:.2,height:12,x:0,z:0}}function dM(i,t,e,n){const s=new $t({map:e.rune,color:n.main,transparent:!0,opacity:0,blending:Qt,depthWrite:!1,depthTest:!0,toneMapped:!1,side:ye}),r=new N(t.plane,s);return r.rotation.x=-Math.PI/2,r.position.y=.03,r.visible=!1,i.add(r),{mesh:r,mat:s,t:0,life:0,radius:1,spin:0,kind:null}}class uM{constructor(t,e){this.scene=t,this.element=e,this.pal=Hd[e]||Hd.white,this.rnd=Ef(5370791),this.time=0,this.casts=0,this.tex={rune:yf(),ring:Sf(),disc:bf(),dot:Gs(),pillar:aM(),ray:oM(),crack:lM()},this.geo={plane:new un(1,1),torus:new He(1,.028,6,64),column:new ze(.34,1,1,16,1,!0),flame:new Ve(1,1,12),spike:new Ve(1,1,6),shard:new Ve(.13,.52,5),sphere:new ee(1,14,10),dome:new ee(1,22,12,0,nn,0,Math.PI/2)},this.rigs=Array.from({length:9},()=>cM(t,this.geo,this.tex,this.pal)),this.strikes=Array.from({length:10},()=>hM(t,this.geo,this.tex,this.pal)),this.decals=Array.from({length:14},()=>dM(t,this.geo,this.tex,this.pal)),this.cursor=0}cast(t,e,n,s={}){const r=this.rigs.find(o=>o.t>=o.dur)||this.rigs[this.cursor++%this.rigs.length];this.resetRig(r),this.casts++,r.kind=t,r.x=e,r.z=n,r.t=0,r.radius=s.radius||3,r.power=gn(s.level||1,1,6),r.evolved=s.evolved?1:0;const a=r.power+r.evolved;switch(r.group.position.set(e,0,n),r.group.visible=!0,r.seed=this.rnd()*nn,r.rays.material.color.setHex(this.pal.main),r.crack.material.color.setHex(this.pal.deep),t){case"aura":r.dur=.95,r.ringCount=2,r.pillarCount=Math.min(6,2+a),r.spikeCount=Math.min(7,3+a),this.placeSpikes(r,{radius:.4,height:3.4,tilt:.5,jitter:.5,width:.14}),this.seedShards(r,16+a*4,{speed:3.4+a*.5,up:5,spread:.9,scale:1.15});break;case"blizzard":r.dur=1.3,r.ringCount=4,r.pillarCount=Math.min(6,2+Math.floor(a/2)),r.spikeCount=Math.min(7,4+a),this.placeSpikes(r,{radius:.55,height:4.2,tilt:.62,jitter:.3,width:.13}),this.seedShards(r,20+a*4,{speed:6.2+a*.7,up:2.6,spread:.35,scale:1.35});break;case"chain":r.dur=.62,r.ringCount=2,r.pillarCount=1,r.spikeCount=0,this.seedShards(r,12+a*3,{speed:4.2,up:6.5,spread:.6,scale:.9});for(const[o,l]of s.targets||[])this.strike(o,l,{delay:.05,height:12,width:.15,radius:.62+a*.04});break;case"spores":r.dur=1.6,r.ringCount=2,r.pillarCount=Math.min(6,3+a),r.spikeCount=Math.min(7,2+a),this.placeSpikes(r,{radius:.5,height:2.4,tilt:.55,jitter:.5,width:.11}),this.seedShards(r,14+a*3,{speed:1.7,up:1.2,spread:.55,scale:.9,grav:-.4});break;case"shield":r.dur=1.1,r.ringCount=2,r.pillarCount=Math.min(6,2+a),r.spikeCount=0,this.seedShards(r,14+a*3,{speed:5.2,up:2.8,spread:.45,scale:1});break;case"starburst":r.dur=1,r.ringCount=3,r.pillarCount=Math.min(6,1+Math.floor(a/2)),r.spikeCount=Math.min(7,3+a),this.placeSpikes(r,{radius:.48,height:3.6,tilt:.55,jitter:.35,width:.12}),this.seedShards(r,20+a*4,{speed:8+a*.7,up:2,spread:.25,scale:1.5});break;case"shockwave":r.dur=1.35,r.ringCount=4,r.pillarCount=Math.min(6,3+a),r.spikeCount=0,this.seedShards(r,14+a*3,{speed:3.6,up:3.6,spread:.6,scale:.9,grav:-1.6});break;case"haste":r.dur=1.6,r.ringCount=4,r.pillarCount=2,r.spikeCount=0,this.seedShards(r,16+a*4,{speed:.2,up:.1,spread:0,scale:.95});break;default:r.dur=.6,r.ringCount=2,this.seedShards(r,12,{speed:3,up:2,spread:.5,scale:1});break}return this.setPalette(r),r}setPalette(t){const{main:e,hot:n,deep:s}=this.pal;t.rune.material.color.setHex(e),t.rays.material.color.setHex(e),t.disc.material.color.setHex(e),t.disc.material.color.setHex(e),t.crack.material.color.setHex(s),t.core.material.color.setHex(n),t.dome.material.color.setHex(e);for(const r of t.rings)r.material.color.setHex(e);for(const r of t.pillars)r.material.color.setHex(e);for(const r of t.spikes)r.material.color.setHex(e);t.shards.material.color.setHex(t.kind==="spores"?e:n)}placeSpikes(t,e){const n=t.radius;for(let s=0;s<t.spikes.length;s++){const a=t.spikes[s].userData,o=s/Math.max(1,t.spikes.length)*nn+this.rnd()*e.jitter;a.angle=o,a.radius=n*(e.radius+(this.rnd()-.5)*.18),a.height=e.height*(.7+this.rnd()*.7),a.tilt=e.tilt*(.7+this.rnd()*.6),a.width=e.width||.11,a.delay=this.rnd()*.12,a.axis.set(-Math.sin(o),0,Math.cos(o)).normalize()}}seedShards(t,e,n){var a;const s=Math.min(t.shardData.length,Math.round(e));t.shardCount=s;const r=t.radius;for(let o=0;o<s;o++){const l=t.shardData[o],c=o/s*nn+this.rnd()*.5,h=n.spread?r*(.22+this.rnd()*n.spread):r*.55;l.x=Math.cos(c)*h,l.z=Math.sin(c)*h,l.y=.35+this.rnd()*.5,l.vx=Math.cos(c)*n.speed*(.6+this.rnd()*.8),l.vz=Math.sin(c)*n.speed*(.6+this.rnd()*.8),l.vy=n.up*(.5+this.rnd()*.9),l.s=n.scale*(.75+this.rnd()*.6),l.rot=this.rnd()*nn,l.spin=(this.rnd()-.5)*12,l.tilt=this.rnd()*nn,l.grav=(a=n.grav)!=null?a:-9}}strike(t,e,n={}){const s=this.strikes.find(r=>r.t>=r.dur)||this.strikes[this.cursor++%this.strikes.length];return s.t=0,s.delay=n.delay||0,s.dur=n.dur||.55,s.radius=n.radius||1.6,s.x=t,s.z=e,s.group.position.set(t,0,e),s.group.visible=!0,s.width=n.width||.22,s.height=n.height||14,s.column.scale.set(s.width,s.height,s.width),s.column.position.y=s.height/2,s.column.material.color.setHex(this.pal.main),s.ring.material.color.setHex(this.pal.main),s.spark.material.color.setHex(this.pal.hot),s}decal(t,e,n,s,r=2){const a=this.decals.find(l=>l.t>=l.life)||this.decals[this.cursor++%this.decals.length];a.kind=t,a.t=0,a.life=r,a.radius=s,a.spin=t==="poison"?.5:.22,a.mesh.position.set(e,.03,n),a.mesh.rotation.z=this.rnd()*nn,a.mesh.scale.setScalar(s*2),a.mesh.visible=!0;const o=t==="poison"?8839258:t==="frost"?10479871:t==="holy"?16773336:t==="shadow"?9067775:this.pal.ground;return a.mat.color.setHex(o),a.mat.map=t==="poison"?this.tex.ray:this.tex.rune,a.mat.needsUpdate=!0,a}resetRig(t){t.group.visible=!1,t.rune.material.opacity=0,t.rune.scale.setScalar(.001),t.rays.material.opacity=0,t.rays.scale.setScalar(.001),t.disc.material.opacity=0,t.disc.scale.setScalar(.001),t.crack.material.opacity=0,t.crack.scale.setScalar(.001);for(const e of t.rings)e.material.opacity=0,e.scale.setScalar(.001),e.rotation.set(Math.PI/2,0,0),e.position.set(0,.12,0);for(const e of t.pillars)e.material.opacity=0,e.scale.set(.001,.001,.001),e.position.set(0,.5,0),e.rotation.set(0,0,0);for(const e of t.spikes)e.visible=!1,e.material.opacity=0;t.core.material.opacity=0,t.core.scale.setScalar(.001),t.dome.material.opacity=0,t.dome.scale.setScalar(.001),t.shards.count=0,t.shardCount=0,t.ringCount=0,t.pillarCount=0,t.spikeCount=0}update(t){this.time+=t;for(const e of this.rigs){if(e.t>=e.dur){e.group.visible&&(e.group.visible=!1,e.shards.count=0);continue}e.t+=t;const n=gn(e.t/e.dur,0,1);(Vd[e.kind]||Vd.aura)(this,e,n,t),this.updateSpikes(e,n),this.updateShards(e,t,n)}for(const e of this.strikes){if(e.t>=e.dur){e.group.visible&&(e.group.visible=!1);continue}e.t+=t;const n=e.t-e.delay;if(n<0)continue;const s=gn(n/(e.dur-e.delay),0,1),r=Math.exp(-n*10);e.column.material.opacity=.9*r+.1*(1-s);const a=e.height*(.5+.5*Ue(s)),o=e.width*(1+(1-s)*.7);e.column.scale.set(o,a,o),e.column.position.y=a/2,e.ring.material.opacity=.95*(1-s),e.ring.scale.setScalar(e.radius*(.35+Ue(s)*.9)),e.ring.rotation.z+=t*2.4,e.spark.material.opacity=Math.exp(-n*12),e.spark.scale.setScalar(e.radius*(.22+r*.45))}for(const e of this.decals){if(e.t>=e.life){e.mesh.visible&&(e.mesh.visible=!1);continue}e.t+=t;const n=e.t/e.life,s=Math.min(1,e.t/.15)*(1-Math.pow(n,3));e.mat.opacity=.5*s*(.85+Math.sin(this.time*(e.kind==="poison"?6:3))*.15),e.mesh.rotation.z+=t*e.spin}}updateSpikes(t,e){for(let n=0;n<t.spikeCount;n++){const s=t.spikes[n],r=s.userData,a=gn((e-r.delay)/.32,0,1);if(a<=0){s.visible=!1;continue}s.visible=!0;const o=Math.sin(Math.PI*Math.min(1,a*1.6))*.6+.4,l=r.height*Ue(a)*(1-e*.15),c=Math.max(.04,r.radius*(r.width||.11));s.position.set(Math.cos(r.angle)*r.radius,l/2*Math.cos(r.tilt),Math.sin(r.angle)*r.radius),s.scale.set(c*o,Math.max(.001,l),c*o),s.quaternion.setFromAxisAngle(r.axis,r.tilt),s.material.opacity=.95*Math.pow(1-e,1.15)}}updateShards(t,e,n){var o;if(!t.shardCount){t.shards.count=0;return}const s=t.dummy,r=1-Math.pow(n,2);let a=0;for(let l=0;l<t.shardCount;l++){const c=t.shardData[l];if(t.kind==="haste"){const d=c.rot+this.time*8,f=t.radius*(.6+l%3*.16);c.x=Math.cos(d)*f,c.z=Math.sin(d)*f,c.y=.4+l%5*.5+n*1.8}else c.x+=c.vx*e,c.z+=c.vz*e,c.y+=c.vy*e,c.vy+=((o=c.grav)!=null?o:-9)*e,c.y<.1&&(c.y=.1,c.vy=0,c.vx*=.86,c.vz*=.86);s.position.set(c.x,c.y,c.z),s.rotation.set(c.tilt+this.time*c.spin,c.rot+this.time*c.spin*.7,0);const h=c.s*(.55+r*.6);s.scale.setScalar(Math.max(1e-4,h)),s.updateMatrix(),t.shards.setMatrixAt(a++,s.matrix)}t.shards.count=a,t.shards.instanceMatrix.needsUpdate=!0}clear(){for(const t of this.rigs)t.t=t.dur,t.group.visible=!1,t.shards.count=0;for(const t of this.strikes)t.t=t.dur,t.group.visible=!1;for(const t of this.decals)t.t=t.life,t.mesh.visible=!1}info(){return{element:this.element,casts:this.casts,rigs:this.rigs.filter(t=>t.t<t.dur&&t.group.visible).length,strikes:this.strikes.filter(t=>t.t<t.dur&&t.group.visible).length,decals:this.decals.filter(t=>t.t<t.life&&t.mesh.visible).length,shards:this.rigs.reduce((t,e)=>t+(e.t<e.dur?e.shardCount:0),0),spikes:this.rigs.reduce((t,e)=>t+(e.t<e.dur?e.spikeCount:0),0),kinds:this.rigs.filter(t=>t.t<t.dur).map(t=>t.kind)}}dispose(){for(const t of this.rigs){t.group.removeFromParent(),t.rune.material.dispose(),t.rays.material.dispose(),t.disc.material.dispose(),t.crack.material.dispose();for(const e of t.rings)e.material.dispose();for(const e of t.pillars)e.material.dispose();for(const e of t.spikes)e.material.dispose();t.shards.material.dispose(),t.core.material.dispose(),t.dome.material.dispose()}for(const t of this.strikes)t.group.removeFromParent(),t.column.material.dispose(),t.ring.material.dispose(),t.spark.material.dispose();for(const t of this.decals)t.mesh.removeFromParent(),t.mat.dispose();Object.values(this.geo).forEach(t=>t.dispose()),Object.values(this.tex).forEach(t=>{var e;return(e=t.dispose)==null?void 0:e.call(t)})}}function Li(i,t,e,n=1.15,s=.6){const r=gn(t/.78,0,1);i.rays.material.opacity=.95*Math.pow(1-r,1.5),i.rays.scale.setScalar(i.radius*(.4+Ue(r)*n)),i.rays.rotation.z+=s*e,i.disc.material.opacity=.34*Math.min(1,t/.08)*Math.pow(1-t,1.6),i.disc.scale.setScalar(i.radius*(1+.35*Ue(t))),i.crack.material.opacity=.55*Math.min(1,t/.1)*Math.pow(1-t,1.7),i.crack.scale.setScalar(i.radius*(.7+.55*Ue(t)))}const Vd={aura(i,t,e,n){const s=t.radius;Li(t,e,n,1.1,1.4),t.rune.material.opacity=.55*Math.min(1,e/.1)*Math.pow(1-e,1.3),t.rune.scale.setScalar(s*(1.05+.3*e)),t.rune.rotation.z+=n*1.1;for(let r=0;r<4;r++){const a=gn((e-r*.09)/.85,0,1),o=t.rings[r];o.material.opacity=r<t.ringCount?.7*Math.pow(1-a,1.2):0,o.scale.setScalar(s*(.3+.95*Ue(a))),o.position.y=.1+a*.9,o.rotation.x=Math.PI/2-.08+a*.12}for(let r=0;r<t.pillarCount;r++){const a=t.pillars[r],o=t.seed+r/t.pillarCount*nn,l=s*(.3+r*37%100/240),c=Math.min(1,e/.18),h=(5.5+r%3*1.6)*c*(1-e*.3);a.position.set(Math.cos(o)*l,h/2,Math.sin(o)*l),a.scale.set(s*.07,h,s*.07),a.material.opacity=.8*c*Math.pow(1-e,1.05),a.rotation.y+=n*(2+r*.4)}t.core.material.opacity=Math.exp(-e*9),t.core.position.set(0,.7,0),t.core.scale.setScalar(s*(.32+e*.6)),t.dome.material.opacity=0},blizzard(i,t,e,n){const s=t.radius;Li(t,e,n,1.2,.5),t.rune.material.opacity=.6*Math.min(1,e/.12)*Math.pow(1-e,1.1),t.rune.scale.setScalar(s*(.95+.4*Ue(e))),t.rune.rotation.z-=n*.6;for(let r=0;r<4;r++){const a=gn((e-r*.12)/.82,0,1),o=t.rings[r];o.material.opacity=r<t.ringCount?.75*Math.pow(1-a,1.35):0,o.scale.setScalar(s*(.25+1.1*Ue(a))),o.position.y=.12+a*.22,o.rotation.x=Math.PI/2}for(let r=0;r<t.pillarCount;r++){const a=t.pillars[r],o=t.seed+r/t.pillarCount*nn+.6,l=Math.min(1,e/.16);a.position.set(Math.cos(o)*s*.62,3,Math.sin(o)*s*.62),a.scale.set(s*.06,6*l*(1-e*.35),s*.06),a.material.opacity=.65*l*Math.pow(1-e,1.4)}t.dome.material.opacity=.24*Math.pow(1-e,1.7),t.dome.scale.setScalar(s*(.35+Ue(e)*.9)),t.core.material.opacity=.85*Math.exp(-e*9),t.core.position.set(0,.5,0),t.core.scale.setScalar(s*(.3+e*.45))},chain(i,t,e,n){const s=t.radius;Li(t,e,n,.9,5.5),t.rune.material.opacity=.85*Math.exp(-e*4.5),t.rune.scale.setScalar(s*(.45+Ue(e)*.6)),t.rune.rotation.z+=n*4;for(let o=0;o<4;o++){const l=gn((e-o*.07)/.7,0,1),c=t.rings[o];c.material.opacity=o<t.ringCount?.9*Math.pow(1-l,1.6):0,c.scale.setScalar(s*(.28+.82*Ue(l))),c.position.y=.12+l*.55}const r=t.pillars[0],a=16*Math.min(1,e/.1);r.position.set(0,a/2,0),r.scale.set(s*.13,a,s*.13),r.material.opacity=.95*Math.exp(-e*7),t.core.material.opacity=Math.exp(-e*10),t.core.position.set(0,1,0),t.core.scale.setScalar(s*(.3+e*.7)),t.dome.material.opacity=0},spores(i,t,e,n){const s=t.radius;Li(t,e,n,1.15,.35),t.rune.material.opacity=.5*Math.min(1,e/.15)*Math.pow(1-e,.9),t.rune.scale.setScalar(s*(1+.32*e)),t.rune.rotation.z+=n*.4;for(let r=0;r<4;r++){const a=gn((e-r*.16)/.86,0,1),o=t.rings[r];o.material.opacity=r<t.ringCount?.6*Math.pow(1-a,1.2):0,o.scale.setScalar(s*(.32+1*Ue(a))),o.position.y=.1+a*.28}for(let r=0;r<t.pillarCount;r++){const a=t.pillars[r],o=t.seed+r/t.pillarCount*nn,l=s*(.22+r*53%100/210),c=Math.min(1,e/.32);a.position.set(Math.cos(o)*l,1.7,Math.sin(o)*l),a.scale.set(s*.09,3.4*c*(1-e*.25),s*.09),a.material.opacity=.42*c*Math.pow(1-e,1.15)}t.core.material.opacity=.55*Math.sin(Math.PI*Math.min(1,e*1.4)),t.core.position.set(0,.6,0),t.core.scale.setScalar(s*(.45+e*.4)),t.dome.material.opacity=0},shield(i,t,e,n){const s=t.radius;Li(t,e,n,1,1.2),t.rune.material.opacity=.62*Math.min(1,e/.1)*Math.pow(1-e,1.2),t.rune.scale.setScalar(s*(.85+.4*Ue(e))),t.rune.rotation.z-=n*1.3;for(let r=0;r<4;r++){const a=gn((e-r*.11)/.76,0,1),o=t.rings[r];o.material.opacity=r<t.ringCount?.85*Math.pow(1-a,1.25):0,o.scale.setScalar(s*(.4+.82*Ue(a))),o.position.y=.12+a*.45}t.dome.material.opacity=.34*Math.sin(Math.PI*Math.min(1,e*1.1)),t.dome.scale.setScalar(s*(.5+Ue(e)*.6));for(let r=0;r<t.pillarCount;r++){const a=t.pillars[r],o=t.seed+r/Math.max(1,t.pillarCount)*nn+e*1.5,l=Math.min(1,e/.18),c=12*l*(1-e*.3);a.position.set(Math.cos(o)*s*.42,c/2,Math.sin(o)*s*.42),a.scale.set(s*.07,c,s*.07),a.material.opacity=.7*l*Math.pow(1-e,1.15)}t.core.material.opacity=.9*Math.exp(-e*7),t.core.position.set(0,.8,0),t.core.scale.setScalar(s*(.35+e*.45))},starburst(i,t,e,n){const s=t.radius;Li(t,e,n,1.25,3.2),t.rune.material.opacity=.7*Math.min(1,e/.08)*Math.pow(1-e,1.1),t.rune.scale.setScalar(s*(.8+.5*Ue(e))),t.rune.rotation.z+=n*3;for(let r=0;r<4;r++){const a=gn((e-r*.08)/.76,0,1),o=t.rings[r];o.material.opacity=r<t.ringCount?.8*Math.pow(1-a,1.3):0,o.scale.setScalar(s*(.25+.95*Ue(a))),o.position.y=.12+a*.6}for(let r=0;r<t.pillarCount;r++){const a=t.pillars[r],o=t.seed+r/t.pillarCount*nn,l=Math.min(1,e/.14),c=9*l*(1-e*.45);a.position.set(Math.cos(o)*s*.5,c/2,Math.sin(o)*s*.5),a.scale.set(s*.06,c,s*.06),a.material.opacity=.7*l*Math.pow(1-e,1.25)}t.dome.material.opacity=.18*Math.exp(-e*5),t.dome.scale.setScalar(s*(.55+Ue(e)*.5)),t.core.material.opacity=Math.exp(-e*8),t.core.position.set(0,.9,0),t.core.scale.setScalar(s*(.3+e*.75))},shockwave(i,t,e,n){const s=t.radius;Li(t,e,n,1.2,.9),t.rune.material.opacity=.65*Math.min(1,e/.12)*Math.pow(1-e,1.1),t.rune.scale.setScalar(s*(.85+.45*Ue(e))),t.rune.rotation.z+=n*.9;for(let r=0;r<4;r++){const a=gn((e-r*.12)/.82,0,1),o=t.rings[r];o.material.opacity=r<t.ringCount?.8*Math.pow(1-a,1.4):0,o.scale.setScalar(s*(.3+1.05*Ue(a))),o.position.y=.12+a*.32}for(let r=0;r<t.pillarCount;r++){const a=t.pillars[r],o=t.seed+r/t.pillarCount*nn,l=r*.05,c=gn((e-l)/.5,0,1),h=18*Math.min(1,c*2.4)*(1-c*.15);a.position.set(Math.cos(o)*s*.68,h/2,Math.sin(o)*s*.68),a.scale.set(s*.075,h,s*.075),a.material.opacity=.85*Math.pow(1-c,1.1)}t.dome.material.opacity=.22*Math.pow(1-e,1.5),t.dome.scale.setScalar(s*(.4+Ue(e)*.95)),t.core.material.opacity=Math.exp(-e*7),t.core.position.set(0,.8,0),t.core.scale.setScalar(s*(.35+e*.5))},haste(i,t,e,n){const s=t.radius;Li(t,e,n,.95,4.2),t.rune.material.opacity=.55*Math.min(1,e/.1)*Math.pow(1-e,1.2),t.rune.scale.setScalar(s*(.85+.5*Ue(e))),t.rune.rotation.z+=n*4;for(let r=0;r<4;r++){const a=t.rings[r],o=gn((e-r*.12)/.86,0,1),l=s*(.45+.6*Ue(o))*(1-r*.1);a.scale.setScalar(l),a.position.y=.25+r*.5+e*2.6,a.rotation.x=Math.PI/2-.26+Math.sin(i.time*3.2+r)*.07,a.rotation.z=i.time*(2.6+r*.7),a.material.opacity=.72*Math.pow(1-o,1.1)}for(let r=0;r<t.pillarCount;r++){const a=t.pillars[r],o=t.seed+e*5+r*Math.PI,l=4*(1-e*.4);a.position.set(Math.cos(o)*s*.55,l/2,Math.sin(o)*s*.55),a.scale.set(s*.06,l,s*.06),a.material.opacity=.5*Math.pow(1-e,1.2)}t.core.material.opacity=.45*Math.sin(Math.PI*Math.min(1,e*2)),t.core.position.set(0,.7,0),t.core.scale.setScalar(s*(.3+e*.4)),t.dome.material.opacity=0}},Gc=9999,fM=10,pM=1.5,mM=4,gM=.22,xM=.12,vM=.1,eo=["goblin-king","bone-knight","magma-golem","storm-wyvern","frost-lich","abyss-hydra","dune-scorpion","thunder-griffin","iron-titan","void-dragon"],Hc={"goblin-king":"고블린 대왕","bone-knight":"해골 기사","magma-golem":"용암 골렘","storm-wyvern":"폭풍 와이번","frost-lich":"서리 리치","abyss-hydra":"심연의 히드라","dune-scorpion":"사막 스콜피온 킹","thunder-griffin":"천둥 그리핀","iron-titan":"강철 타이탄","void-dragon":"공허 드래곤 로드"},Wd=[{id:"ruins",ko:"고대 폐허",sky:1183786,fog:1183786,hemiSky:12562687,hemiGround:1709360,key:16773344,rim:8019199,floor:16777215,sigil:9137407,accent:"#8b6cff",accentHex:9137407},{id:"ember",ko:"불의 협곡",sky:1772562,fog:1772562,hemiSky:16760976,hemiGround:2756108,key:16767408,rim:16738876,floor:16767432,sigil:16742972,accent:"#ff8a4c",accentHex:16742972},{id:"frost",ko:"서리 왕국",sky:857896,fog:857896,hemiSky:14085375,hemiGround:1055790,key:15398655,rim:5224152,floor:14479615,sigil:8050943,accent:"#7ad8ff",accentHex:8050943},{id:"storm",ko:"뇌운 고원",sky:1314854,fog:1314854,hemiSky:13681919,hemiGround:1314858,key:15788287,rim:10119935,floor:15129855,sigil:11570431,accent:"#b08cff",accentHex:11570431},{id:"abyss",ko:"심연 회랑",sky:528408,fog:528408,hemiSky:10471640,hemiGround:397338,key:13166847,rim:3116943,floor:13164776,sigil:5232832,accent:"#4fd8c0",accentHex:5232832},{id:"void",ko:"공허의 왕좌",sky:656402,fog:656402,hemiSky:16754896,hemiGround:1311759,key:16767212,rim:16727183,floor:16767210,sigil:16731540,accent:"#ff4d94",accentHex:16731540}],_M=["고대의 문","무너진 광장","이끼 낀 회랑","폐허의 제단","폐허의 군주","불씨 협곡","용암 굽이","재의 계단","화염 성채","불의 왕좌","서리 관문","얼어붙은 호수","빙결의 탑","눈보라 성채","서리의 여왕","뇌운 고원","번개 협로","폭풍의 첨탑","천둥 신전","폭풍의 군주","심연 회랑","가라앉은 성","그림자 미궁","심연의 제단","심해의 왕좌","공허의 입구","부서진 차원","종말의 계단","공허의 성좌","드래곤의 왕좌"],MM={slime:i=>Math.max(2.2,7-i*.16),bat:i=>i>=1?2+Math.min(2,i*.07):0,goblin:i=>i>=2?2.6+Math.min(1.4,(i-2)*.06):0,imp:i=>i>=4?1.6+Math.min(2.2,(i-4)*.1):0,skeleton:i=>i>=6?2.4:0,orc:i=>i>=9?2+Math.min(1.6,(i-9)*.09):0,wisp:i=>i>=11?1.6+Math.min(1.8,(i-11)*.1):0,gargoyle:i=>i>=13?1.8+Math.min(1,(i-13)*.08):0,knight:i=>i>=16?1.4+Math.min(1.6,(i-16)*.1):0,golem:i=>i>=18?.2+Math.min(.8,(i-18)*.06):0},yM=["slime","bat","goblin","imp","skeleton","orc","wisp","gargoyle","knight","golem"];function SM(i,t){if(!t.length)return null;const e=t.filter(([r])=>r!=="slime"),n=e.length?e:t;return{type:n[(i*5+1)%n.length][0],mult:1.9}}function bM(i){const t=yM.map(n=>[n,MM[n](i)]).filter(([,n])=>n>0),e=SM(i,t);if(e)for(const n of t)n[0]===e.type&&(n[1]*=e.mult);return{pool:t,flavor:e}}function Af(i){const t=Math.max(1,Math.floor(Number(i)||1));return eo[(t-1)%eo.length]}function Vc(i){const t=Math.max(1,Math.floor(Number(i)||1));return Math.floor((t-1)/fM)}function hc(i){return Math.pow(pM,Vc(i))}function Tf(i){return Math.min(mM,hc(i))}function wM(i){if(Vc(i)<=0)return"";const e=Tf(i);return`거대화 ×${String(Number(e.toFixed(3)))}`}function EM(i){const t=Af(i),e=i<=3?1:i<=6?2:i<=12?3:4,n={1:[.72],2:[.42,.88],3:[.36,.62,.9],4:[.3,.52,.74,.95]}[e],s=eo.filter(o=>o!==t),r=[],a=e-1;for(let o=0;o<a;o++)r.push({kind:s[(i+o*3)%s.length],frac:n[o]});return r.push({kind:t,frac:n[e-1]}),r}const AM=(i,t,e)=>i<t?t:i>e?e:i,al=new Map;function TM(i){const t=AM(Math.round(Number(i)||1),1,Gc);if(al.has(t))return al.get(t);const e=Wd[Math.min(Wd.length-1,Math.floor((t-1)/5))],{pool:n,flavor:s}=bM(t),r=EM(t),a=Math.round(60+Math.min(60,(t-1)*1.5)),o=Af(t),l=Vc(t),c=Tf(t),h=(1+(t-1)*.2)*(1+(hc(t)-1)*.7),d={n:t,level:t,name:_M[t-1]||`${e.ko} ${Math.floor((t-1)/5)+1}장`,theme:e,duration:a,waveCount:5+Math.floor(t/2),pool:n,flavor:s?s.type:null,bossPlan:r,bossTimes:r.map(f=>Math.round(a*f.frac)),bossKind:o,bossCycle:l,bossScale:c,bossScaleRaw:hc(t),bossCycleLabel:wM(t),hpMul:1+(t-1)*gM,dmgMul:1+Math.min(8,(t-1)*xM),speedMul:1+Math.min(.32,(t-1)*.008),bossHpMul:h,bossDmgMul:1+Math.min(8,(t-1)*vM),maxEnemies:Math.min(420,110+t*7),batch:Math.min(12,3+Math.floor(t/3)),spawnInterval:Math.max(.16,.62-t*.012),goldMul:1+(t-1)*.18,gemMul:1+(t-1)*.12,firstClearGems:12+t*3};return d.bossNames=r.map(f=>Hc[f.kind]),d.desc=`${e.ko} · ${a}초 · 보스 ${r.length} · 군단 ${d.batch}기 동시 습격`,al.set(t,d),d}const In=TM,Xd={"goblin-king":[{id:"slam",name:"철퇴 내려찍기",shape:"circle",radius:3,windup:.95,active:.24,recover:.55,cd:3.4,dmgMul:1.3,effect:"slam",range:8,color:16756813},{id:"leap",name:"분노의 도약",shape:"circle",radius:3.4,windup:.8,active:.52,recover:.62,cd:5.2,dmgMul:1.55,effect:"leap",range:22,color:16747068},{id:"summon",name:"부하 소환",shape:"none",windup:1.05,active:.2,recover:.5,cd:8,effect:"summon",minions:[["goblin",3],["bat",2]],range:99,color:9355861}],"bone-knight":[{id:"sweep",name:"대검 휘두르기",shape:"cone",arc:2,radius:3.6,windup:.72,active:.28,recover:.5,cd:2.9,dmgMul:1.2,effect:"sweep",range:6,color:6742271},{id:"dash",name:"돌진 베기",shape:"line",length:10,width:1.7,windup:.75,active:.42,recover:.55,cd:4.8,dmgMul:1.45,effect:"dash",range:18,color:10478847},{id:"wave",name:"원거리 검기",shape:"cone",arc:1.1,radius:9,windup:.9,active:.25,recover:.5,cd:5.4,dmgMul:.62,effect:"volley",shots:5,spread:.5,bulletSpeed:6.6,range:16,color:6742271}],"magma-golem":[{id:"dualslam",name:"양팔 내려찍기",shape:"circle",radius:2.7,windup:1,active:.3,recover:.6,cd:3.1,dmgMul:1.35,effect:"dualslam",range:7,color:16734738},{id:"eruption",name:"용암 폭발",shape:"multi",radius:2,windup:1.2,active:.6,recover:.6,cd:6,dmgMul:.9,effect:"eruption",strikes:5,range:16,color:16742958},{id:"spin",name:"회전 화염탄",shape:"none",windup:.85,active:1.5,recover:.6,cd:5.6,dmgMul:.5,effect:"spiral",shots:14,bulletSpeed:5.2,range:99,color:16752704}],"storm-wyvern":[{id:"dive",name:"급강하",shape:"line",length:13,width:2.1,windup:.85,active:.45,recover:.65,cd:3.8,dmgMul:1.5,effect:"dash",range:20,color:11570431},{id:"bolts",name:"번개 낙뢰",shape:"multi",radius:1.9,windup:.95,active:.5,recover:.6,cd:4.8,dmgMul:1.05,effect:"eruption",strikes:3,range:16,color:10119935},{id:"gale",name:"폭풍 깃털",shape:"none",windup:.9,active:1.2,recover:.6,cd:5.8,dmgMul:.48,effect:"spiral",shots:16,bulletSpeed:6.2,range:99,color:13215487}],"frost-lich":[{id:"nova",name:"서리 폭발",shape:"circle",radius:5.2,windup:1.15,active:.32,recover:.7,cd:4.4,dmgMul:1.25,effect:"nova",range:99,color:9430783},{id:"spears",name:"빙창 세례",shape:"multi",radius:2,windup:.9,active:.38,recover:.6,cd:3.9,dmgMul:1.25,effect:"eruption",strikes:4,range:14,color:8050943},{id:"blink",name:"순간이동 참격",shape:"cone",arc:1.5,radius:4.2,windup:.8,active:.3,recover:.55,cd:6.2,dmgMul:1.15,effect:"blink",range:99,color:10938623}],"abyss-hydra":[{id:"breath3",name:"삼두 브레스",shape:"cone",arc:1.25,radius:7.5,windup:1,active:.5,recover:.55,cd:3.6,dmgMul:.78,effect:"breath3",shots:3,spread:.5,bulletSpeed:6.4,range:15,color:3790512},{id:"poisonpool",name:"독 웅덩이",shape:"none",windup:1.15,active:.2,recover:.55,cd:6.2,dmgMul:.5,effect:"zone",pools:3,radius:2.2,life:4.2,slow:.6,range:99,color:5232800},{id:"tentacles",name:"촉수 강타",shape:"none",windup:1,active:.3,recover:.6,cd:5.4,dmgMul:1,effect:"ringstrikes",strikes:8,radius:1.6,ring:4.4,range:99,color:3123343}],"dune-scorpion":[{id:"pincer",name:"집게 협공",shape:"cone",arc:2.2,radius:3.4,windup:.7,active:.3,recover:.5,cd:3,dmgMul:1.2,effect:"sweep",range:6,color:16758349},{id:"stingchain",name:"모래 추적 침",shape:"none",windup:.85,active:.2,recover:.55,cd:4.6,dmgMul:.9,effect:"chain",links:4,radius:1.7,gap:.32,range:20,color:16765562},{id:"sinkhole",name:"모래 늪",shape:"none",windup:1.25,active:.2,recover:.6,cd:6.4,dmgMul:.42,effect:"zone",pools:2,radius:3,life:5,slow:.45,range:99,color:14723168}],"thunder-griffin":[{id:"divebomb",name:"낙뢰 강하",shape:"line",length:13,width:2,windup:.8,active:.42,recover:.6,cd:3.5,dmgMul:1.5,effect:"dash",range:22,color:10470655},{id:"chainbolt",name:"연쇄 번개",shape:"none",windup:.9,active:.2,recover:.55,cd:4.4,dmgMul:.85,effect:"chain",links:5,radius:1.6,gap:.24,range:99,color:10930431},{id:"cyclone",name:"회오리 깃털",shape:"none",windup:.9,active:1.4,recover:.6,cd:5.6,dmgMul:.46,effect:"spiral",shots:18,bulletSpeed:6.4,range:99,color:13690111}],"iron-titan":[{id:"stomp",name:"지진 발구르기",shape:"circle",radius:4.4,windup:1,active:.3,recover:.65,cd:3.8,dmgMul:1.15,effect:"shockwave",waves:2,range:99,color:10466504},{id:"lasersweep",name:"회전 레이저",shape:"laser",length:15,width:.9,windup:1,active:2.2,recover:.7,cd:6,dmgMul:.8,effect:"laser",turnRate:1.35,range:99,color:16734794},{id:"missiles",name:"유도 미사일",shape:"none",windup:1,active:.3,recover:.6,cd:5.2,dmgMul:.95,effect:"eruption",strikes:6,radius:1.8,range:99,color:16753229}],"void-dragon":[{id:"voidbreath",name:"공허 브레스",shape:"cone",arc:1.55,radius:8.5,windup:1.05,active:.55,recover:.6,cd:3.9,dmgMul:.82,effect:"breath3",shots:3,spread:.52,bulletSpeed:6.8,range:16,color:13134847},{id:"singularity",name:"특이점",shape:"circle",radius:4,windup:1.2,active:1.4,recover:.7,cd:7,dmgMul:1.4,effect:"pull",pull:6.5,range:99,color:10112511},{id:"rifts",name:"차원 균열",shape:"none",windup:1.05,active:.3,recover:.6,cd:5.8,dmgMul:1,effect:"rift",rifts:5,radius:2,range:99,color:13659135}]};function Cf(i){return Xd[i]||Xd["goblin-king"]}const Rf=[{id:"atk",icon:"⚔️",title:"예리한 발톱",desc:"공격력 +22%",max:8,tier:"atk"},{id:"aspd",icon:"💨",title:"폭풍의 날갯짓",desc:"공격속도 +15%",max:8,tier:"speed"},{id:"proj",icon:"🎯",title:"분열하는 숨결",desc:"기본 공격 투사체 +1",max:4,tier:"atk"},{id:"move",icon:"👣",title:"가벼운 발놀림",desc:"이동속도 +12%",max:5,tier:"speed"},{id:"crit",icon:"💥",title:"치명적인 일격",desc:"치명타 확률 +7%",max:5,tier:"crit"},{id:"magnet",icon:"🧲",title:"탐욕의 자석",desc:"경험치 획득 범위 +35%",max:4,tier:"util"},{id:"skill",icon:"✨",title:"속성 각성",desc:"속성 스킬 피해 +25%",max:6,tier:"skill"},{id:"skillSize",icon:"🌊",title:"확산하는 기운",desc:"속성 스킬 범위 +18%",max:4,tier:"skill"},{id:"maxhp",icon:"❤️",title:"굳건한 심장",desc:"최대 체력 +18% · 즉시 회복",max:6,tier:"hp"},{id:"regen",icon:"🌱",title:"재생하는 비늘",desc:"초당 체력 회복 +0.7%",max:4,tier:"hp"},{id:"pierce",icon:"➡️",title:"꿰뚫는 송곳니",desc:"기본 공격 관통 +1",max:3,tier:"atk"},{id:"cdr",icon:"⏱️",title:"가속하는 마나",desc:"속성 스킬 쿨타임 -8%",max:4,tier:"skill"},{id:"gold",icon:"💰",title:"황금의 눈",desc:"골드 +25% · 경험치 +10%",max:4,tier:"util"},{id:"evolve",icon:"🐲",title:"드래곤 각성",desc:"속성 스킬이 진화합니다 (1회)",max:1,minLevel:5,tier:"evolve"}],Pf=Object.fromEntries(Rf.map(i=>[i.id,i])),no=5,CM={aura:"위력 +28% · 범위 +10% · 불기둥 +1",blizzard:"위력 +28% · 범위 +10% · 얼음 파편 +4",chain:"위력 +28% · 연쇄 +1 · 범위 +10%",spores:"위력 +28% · 범위 +10% · 포자 +3",shield:"보호막 +15% · 위력 +28% · 범위 +10%",starburst:"위력 +28% · 광선 +1 · 범위 +10%",shockwave:"위력 +28% · 밀치기 +8% · 범위 +10%",haste:"가속 지속 +0.4초 · 위력 +28% · 범위 +10%"};function RM(i,t){var s;const e=Math.min(no,t+1),n=(s=i==null?void 0:i.skill)==null?void 0:s.kind;return{id:"skillLv",icon:(i==null?void 0:i.icon)||"✨",title:(i==null?void 0:i.skillName)||"속성 스킬",desc:CM[n]||"위력 +28% · 범위 +10%",lvLabel:`Lv.${t} → ${e}`,tag:i?`${i.ko} 속성`:"속성 스킬",color:(i==null?void 0:i.color)||"#ffd35c",max:no,tier:"element",element:!0}}function PM(i,t,e=Math.random,n=3,s={}){const r=Rf.filter(c=>!((i[c.id]||0)>=c.max||c.minLevel&&t<c.minLevel)),a=[];if(s.elementMeta){const c=1+(i.skillLv||0);c<no&&a.push(RM(s.elementMeta,c))}const o=r.find(c=>c.id==="evolve");o&&(a.push(o),r.splice(r.indexOf(o),1));const l=r.slice();for(;a.length<n&&l.length;){const c=Math.floor(e()*l.length);a.push(l.splice(c,1)[0])}for(;a.length<n;)a.push(Pf.gold);return a.slice(0,n)}function $d(i){return Math.round(10+Math.pow(i,1.42)*8)}const LM={},qd=45,IM=76,DM=9.2,NM=15,Ns=.62,ol=.55,Na=.62,En=.5,We=Math.PI*2,jn=(i,t,e)=>i<t?t:i>e?e:i,Ii=(i,t,e)=>i+(t-i)*e,On=(i,t,e,n)=>{const s=i-e,r=t-n;return s*s+r*r},Yd=340,Zd={fire:{speed:13,radius:.34,color:16742958,pierce:1,dmg:1,burn:1},ice:{speed:15,radius:.28,color:9430783,pierce:0,dmg:.72,spread:3,slow:.45},thunder:{speed:24,radius:.22,color:13215487,pierce:0,dmg:.85},forest:{speed:14,radius:.26,color:10933118,pierce:1,dmg:.9,homing:6},gold:{speed:9,radius:.5,color:16765788,pierce:2,dmg:1.5},diamond:{speed:27,radius:.2,color:14676991,pierce:2,dmg:1.05,crit:.15},white:{speed:19,radius:.26,color:16770754,pierce:0,dmg:.9,push:2.2},spotted:{speed:16,radius:.3,color:10483164,pierce:0,dmg:.9,bounces:3}};class UM{constructor(t,e,n={}){this.canvas=t,this.overlay=e,this.octx=e.getContext("2d"),this.dragon=n.dragon,this.meta=n.meta,this.sfx=n.sfx,this.perms=n.perms||(this.meta?this.meta.perms:{}),this.onLevelUp=n.onLevelUp||(()=>{}),this.onEnd=n.onEnd||(()=>{}),this.onHud=n.onHud||(()=>{}),this.onEvent=n.onEvent||(()=>{}),this.timeScale=1,this.ok=!1,this.raf=0,this.last=0,this.hudT=0,this.paused=!1,this.ended=!1,this.levelupOpen=!1,this.ready=!1,this.damageNumbers=[],this.pendingLevels=0,this.rng=OM(2654435769);try{this.renderer=new P_({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.setClearColor(1183786,1),this.renderer.outputColorSpace=xn,this.ok=!0}catch(o){this.ok=!1,this.glError=o;return}this.scene=new Fp,this.scene.background=new Ot(1183786),this.scene.fog=new Rc(1183786,60,140),this.camera=new Bn(qd,1,.1,200),this.camOffset=new F(0,13,10),this.camZoom=1,this.camLook=new F,this.camShake=0;const s=new Dm(12562687,1709360,1.45);this.scene.add(s),this.hemi=s;const r=new fd(16773344,1.85);r.position.set(9,18,7),this.scene.add(r),this.keyLight=r;const a=new fd(8019199,.9);a.position.set(-8,10,-10),this.scene.add(a),this.rimLight=a,this.stage=n.stage||In(1),this.terrain=iM({renderer:this.renderer,scene:this.scene,rng:this.rng}),this.ground=this.terrain.floor,this.applyTheme(this.stage.theme),this.buildHero(),this.buildPools(),this.resetState(),this._boundResize=()=>this.resize(),window.addEventListener("resize",this._boundResize),this.resize(),this.ready=!0}applyTheme(t){var e,n,s;t&&(this.theme=t,this.scene.background&&this.scene.background.setHex(t.sky),this.scene.fog&&this.scene.fog.color.setHex(t.fog),this.hemi&&(this.hemi.color.setHex(t.hemiSky),this.hemi.groundColor.setHex(t.hemiGround)),this.keyLight&&this.keyLight.color.setHex(t.key),this.rimLight&&this.rimLight.color.setHex(t.rim),(e=this.renderer)==null||e.setClearColor(t.sky,1),(s=(n=this.terrain)==null?void 0:n.tint)==null||s.call(n,t))}setStage(t){this.stage=t||this.stage||In(1),this.applyTheme(this.stage.theme);const e=this.stage.bossScale||1;return this.camZoom=1+Math.min(.45,(e-1)*.18),this.ok&&this.resize(),this.stage}get boss(){return this.bosses.find(t=>t.alive)||this.bosses[0]||null}buildHero(){this.hero3d=D_(this.dragon,{scale:1.12*Ns}),this.scene.add(this.hero3d.group),this.hero={x:0,z:0,vx:0,vz:0,aim:0,invuln:0,hurtFlash:0,contactCd:0};const t=new N(new Tn(.62,20),new $t({color:0,transparent:!0,opacity:.38,depthWrite:!1}));t.rotation.x=-Math.PI/2,t.position.y=.02,t.scale.setScalar(Ns),this.heroShadow=t,this.scene.add(t);const e=new N(new un(2.6,2.6),new $t({map:Tr(),color:16777215,transparent:!0,opacity:.28,blending:Qt,depthWrite:!1,toneMapped:!1}));e.rotation.x=-Math.PI/2,e.position.y=.03,this.heroGlow=e,this.scene.add(e);const n=new N(new qr(.86,1,56),new $t({color:16777215,transparent:!0,opacity:0,blending:Qt,side:ye,depthWrite:!1,toneMapped:!1}));n.rotation.x=-Math.PI/2,n.position.y=.04,this.auraRing=n,this.scene.add(n),this.shieldMesh=new N(new ee(1.15,16,12),new $t({color:16765788,transparent:!0,opacity:0,blending:Qt,depthWrite:!1,toneMapped:!1,side:ye})),this.shieldMesh.position.y=1*Ns,this.shieldMesh.scale.setScalar(Ns),this.scene.add(this.shieldMesh)}buildPools(){this.enemyMeshes={};for(const[u,p]of Object.entries(Zi)){const v=new Je(Q_(u),Z_(u),p.cap);v.instanceMatrix.setUsage(An),v.frustumCulled=!1,v.count=0;const m=new Float32Array(p.cap*3).fill(1);v.instanceColor=new gi(m,3),v.instanceColor.setUsage(An),this.scene.add(v),this.enemyMeshes[u]=v}const t=K_();this.slimeCoreMesh=new Je(t.geometry,t.material,Zi.slime.cap),this.slimeCoreMesh.instanceMatrix.setUsage(An),this.slimeCoreMesh.frustumCulled=!1,this.slimeCoreMesh.count=0,this.scene.add(this.slimeCoreMesh);const e=J_();this.slimeFaceMesh=new Je(e.geometry,e.material,Zi.slime.cap),this.slimeFaceMesh.instanceMatrix.setUsage(An),this.slimeFaceMesh.frustumCulled=!1,this.slimeFaceMesh.count=0,this.slimeFaceMesh.renderOrder=5,this.scene.add(this.slimeFaceMesh);const n=new $t({color:0,transparent:!0,opacity:.24,depthWrite:!1});this.shadowMesh=new Je(new Tn(.5,12),n,Yd+8),this.shadowMesh.instanceMatrix.setUsage(An),this.shadowMesh.frustumCulled=!1,this.shadowMesh.count=0,this.scene.add(this.shadowMesh);const s=new Ks(1,1),r=new $t({color:16777215,transparent:!0,opacity:.95,blending:Qt,depthWrite:!1,toneMapped:!1});this.projMesh=new Je(s,r,180),this.projMesh.instanceMatrix.setUsage(An),this.projMesh.frustumCulled=!1,this.projMesh.count=0,this.projMesh.instanceColor=new gi(new Float32Array(540).fill(1),3),this.scene.add(this.projMesh);const a=new $t({map:Gs(),color:16777215,transparent:!0,opacity:.55,blending:Qt,depthWrite:!1,toneMapped:!1,side:ye});this.projGlow=new Je(new un(1,1),a,180),this.projGlow.instanceMatrix.setUsage(An),this.projGlow.frustumCulled=!1,this.projGlow.count=0,this.projGlow.instanceColor=new gi(new Float32Array(540).fill(1),3),this.projGlow.renderOrder=2,this.scene.add(this.projGlow),this.bulletMesh=new Je(new Ks(1,0),new $t({color:16777215,transparent:!0,opacity:.95,blending:Qt,depthWrite:!1,toneMapped:!1}),180),this.bulletMesh.instanceMatrix.setUsage(An),this.bulletMesh.frustumCulled=!1,this.bulletMesh.count=0,this.bulletMesh.instanceColor=new gi(new Float32Array(540).fill(1),3),this.scene.add(this.bulletMesh),this.gemMesh=new Je(new Hn(1,1),new $t({color:16777215,transparent:!0,opacity:.95,blending:Qt,depthWrite:!1,toneMapped:!1}),320),this.gemMesh.instanceMatrix.setUsage(An),this.gemMesh.frustumCulled=!1,this.gemMesh.count=0,this.gemMesh.instanceColor=new gi(new Float32Array(320*3).fill(1),3),this.scene.add(this.gemMesh),this.gemGlow=new Je(new un(1,1),new $t({map:Gs(),color:16777215,transparent:!0,opacity:.4,blending:Qt,depthWrite:!1,toneMapped:!1,side:ye}),320),this.gemGlow.instanceMatrix.setUsage(An),this.gemGlow.frustumCulled=!1,this.gemGlow.count=0,this.gemGlow.instanceColor=new gi(new Float32Array(320*3).fill(1),3),this.gemGlow.renderOrder=2,this.scene.add(this.gemGlow),this.trail=new Bd(this.scene,{count:380,texture:Gs(),size:1}),this.flare=new Bd(this.scene,{count:90,texture:nM(),size:1});const o=420,l=new Float32Array(o*3),c=new Float32Array(o*3);for(let u=0;u<o;u++)l[u*3+1]=-999;const h=new be;h.setAttribute("position",new Xe(l,3)),h.setAttribute("color",new Xe(c,3));const d=new oo({size:.22,map:Tr(),vertexColors:!0,transparent:!0,opacity:1,blending:Qt,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1});this.points=new Dc(h,d),this.points.frustumCulled=!1,this.scene.add(this.points),this.particleGeo=h,this.particleMat=d,this.particles=Array.from({length:o},()=>({life:0,max:1,x:0,y:-999,z:0,vx:0,vy:0,vz:0,r:1,g:1,b:1,grav:0})),this.particleCursor=0,this.rings=new sM(this.scene,{slots:10}),this.boltGeo=new be;const f=360;this.boltPos=new Float32Array(f*3),this.boltGeo.setAttribute("position",new Xe(this.boltPos,3)),this.bolts=new Yp(this.boltGeo,new Xu({color:14205695,transparent:!0,opacity:0,blending:Qt,depthWrite:!1,toneMapped:!1})),this.bolts.frustumCulled=!1,this.bolts.visible=!1,this.boltLife=0,this.scene.add(this.bolts),this.beams=new oe,this.scene.add(this.beams);for(let u=0;u<16;u++){const p=new N(new Ae(.12,.06,1),new $t({color:14676991,transparent:!0,opacity:0,blending:Qt,depthWrite:!1,toneMapped:!1}));p.visible=!1,this.beams.add(p)}this.telegraph=new rM(this.scene,{slots:10}),this.bosses=[]}resetState(){var t,e;this.stage=this.stage||In(1),this.stats=Ki(this.dragon,{perms:this.perms,run:{levels:{}}}),(!this.skillfx||this.skillfx.element!==this.stats.element)&&((t=this.skillfx)==null||t.dispose(),this.skillfx=new uM(this.scene,this.stats.element)),this.skillfx.clear(),this.skillCasts=0,this.skillFlash=null,this.levels={},this.time=0,this.wave=1,this.kills=0,this.goldEarned=0,this.gemsEarned=0,this.level=1,this.xp=0,this.xpNeed=$d(1),this.hp=this.stats.maxHp,this.maxHp=this.stats.maxHp,this.shield=0,this.hasteT=0,this.hero.invuln=0,this.hero.hurtFlash=0,this.hero.contactCd=0,this.attackCd=.35,this.skillCd=1.2,this.spawnCd=.4,this.bossIndex=0,this.bossSpawned=0,this.bossesSpawned=0,this.dmgDone=0;for(const n of this.bosses||[])this.removeBossBody(n);this.bosses=[],this.strikes=[],this.chains=[],this.shockwaves=[],this.lasers=[],this.pulls=[],this.clearHazards(),this.hero.slowT=0,(e=this.telegraph)==null||e.clear(),this.enemies=[],this.projectiles=[],this.bullets=[],this.gems=[],this.damageNumbers.length=0,this.pendingLevels=0,this.ended=!1,this.paused=!1,this.levelupOpen=!1,this.moveX=0,this.moveZ=0,this.attackPulse=0,this.keys=new Set,this.gameOverReason=null,this.startedAt=performance.now(),this.auraRing.material.color.setHex(parseInt(this.stats.elementMeta.color.slice(1),16)),this.lastHud=null}resize(){if(!this.ok)return;const t=this.canvas.getBoundingClientRect(),e=Math.max(1,Math.round(t.width||window.innerWidth)),n=Math.max(1,Math.round(t.height||window.innerHeight));this.renderer.setSize(e,n,!1),this.camera.aspect=e/n;const r=Math.max(DM,NM*this.camera.aspect)*(this.camZoom||1)/(2*Math.tan(qd*Math.PI/360)*this.camera.aspect),a=IM*Math.PI/180;this.camOffset.set(0,Math.sin(a)*r,Math.cos(a)*r),this.camera.updateProjectionMatrix();const o=Math.min(window.devicePixelRatio||1,2);this.overlay.width=Math.round(e*o),this.overlay.height=Math.round(n*o),this.overlay.style.width=`${e}px`,this.overlay.style.height=`${n}px`,this.vw=e,this.vh=n,this.odpr=o;const l=this.octx;if(l){const c=l.createRadialGradient(e/2,n*.46,Math.min(e,n)*.34,e/2,n*.5,Math.max(e,n)*.74);c.addColorStop(0,"rgba(4,2,12,0)"),c.addColorStop(.68,"rgba(4,2,12,0.18)"),c.addColorStop(1,"rgba(3,1,10,0.72)"),this._vignette=c}this.placeCamera()}placeCamera(){if(!this.ok)return;const t=this.hero||{x:0,z:0};this.camera.position.set(t.x+this.camOffset.x,this.camOffset.y,t.z+this.camOffset.z),this.camLook.set(t.x,0,t.z),this.camera.lookAt(this.camLook),this.camera.updateMatrixWorld()}viewBounds(t=0){const e=this.camera,n=e.position;let s=1/0,r=-1/0,a=1/0,o=-1/0;const l=new F;for(let c=0;c<9;c++){l.set(c%3-1,Math.floor(c/3)-1,.5).unproject(e);const h=l.y-n.y;if(h>-1e-4)continue;const d=-n.y/h,f=n.x+(l.x-n.x)*d,u=n.z+(l.z-n.z)*d;f<s&&(s=f),f>r&&(r=f),u<a&&(a=u),u>o&&(o=u)}return{minX:s-t,maxX:r+t,minZ:a-t,maxZ:o+t,cx:(s+r)/2,cz:(a+o)/2,w:r-s,h:o-a}}ndcOf(t,e,n){return new F(t,e,n).project(this.camera)}offscreenPoint(t=.8,e=2.2){const n=this.viewBounds(),s=Math.max(.001,n.maxX-n.minX),r=Math.max(.001,n.maxZ-n.minZ);let a=this.rng()*2*(s+r);const o=t+this.rng()*e;return a<s?{x:n.minX+a,z:n.minZ-o}:(a-=s,a<s?{x:n.minX+a,z:n.maxZ+o}:(a-=s,a<r?{x:n.maxX+o,z:n.minZ+a}:(a-=r,{x:n.minX-o,z:n.minZ+Math.min(a,r)})))}bindInput(){const t=this.canvas.parentElement||this.canvas;this.pointer={active:!1,id:null,ox:0,oy:0,x:0,y:0};const e=n=>{const s=this.canvas.getBoundingClientRect();return{x:n.clientX-s.left,y:n.clientY-s.top}};this._onDown=n=>{if(this.paused||this.ended)return;const s=e(n);if(this.pointer.active=!0,this.pointer.id=n.pointerId,this.pointer.ox=s.x,this.pointer.oy=s.y,this.pointer.x=s.x,this.pointer.y=s.y,t.setPointerCapture)try{t.setPointerCapture(n.pointerId)}catch{}this.onEvent&&this.onEvent("joystick")},this._onMove=n=>{if(!this.pointer.active)return;const s=e(n);this.pointer.x=s.x,this.pointer.y=s.y;const r=s.x-this.pointer.ox,a=s.y-this.pointer.oy,o=Math.hypot(r,a),l=8,c=62;if(o>l){const h=Math.min(1,(o-l)/(c-l));this.moveX=r/o*h,this.moveZ=a/o*h}else this.moveX=0,this.moveZ=0},this._onUp=n=>{this.pointer&&n.pointerId!==this.pointer.id||(this.pointer.active=!1,this.moveX=0,this.moveZ=0)},this._onKey=n=>{const s=n.key.toLowerCase();["arrowup","arrowdown","arrowleft","arrowright","w","a","s","d"].includes(s)&&(this.keys.add(s),n.preventDefault(),this.syncKeys())},this._onKeyUp=n=>{const s=n.key.toLowerCase();this.keys.delete(s)&&this.syncKeys()},t.addEventListener("pointerdown",this._onDown),t.addEventListener("pointermove",this._onMove),t.addEventListener("pointerup",this._onUp),t.addEventListener("pointercancel",this._onUp),window.addEventListener("keydown",this._onKey),window.addEventListener("keyup",this._onKeyUp),this._el=t}syncKeys(){const t=this.keys;let e=0,n=0;(t.has("a")||t.has("arrowleft"))&&(e-=1),(t.has("d")||t.has("arrowright"))&&(e+=1),(t.has("w")||t.has("arrowup"))&&(n-=1),(t.has("s")||t.has("arrowdown"))&&(n+=1);const s=Math.hypot(e,n)||1;e||n?(this.moveX=e/s,this.moveZ=n/s,this.keyboardActive=!0):this.keyboardActive&&(this.keyboardActive=!1,this.moveX=0,this.moveZ=0)}unbindInput(){const t=this._el;t&&(t.removeEventListener("pointerdown",this._onDown),t.removeEventListener("pointermove",this._onMove),t.removeEventListener("pointerup",this._onUp),t.removeEventListener("pointercancel",this._onUp),window.removeEventListener("keydown",this._onKey),window.removeEventListener("keyup",this._onKeyUp))}start(){var e,n;if(!this.ok)return;this.stop(),this.resetState(),this.bindInput(),(n=(e=this.renderer).compile)==null||n.call(e,this.scene,this.camera),this.last=performance.now(),this.running=!0;const t=s=>{if(!this.running)return;this.raf=requestAnimationFrame(t);const r=(s-this.last)/1e3;this.last=s;const a=Math.min(.05,r)*this.timeScale;!this.paused&&!this.ended&&this.update(a),this.render(a)};this.raf=requestAnimationFrame(t)}stop(){this.running=!1,cancelAnimationFrame(this.raf),this.unbindInput()}dispose(){var t,e,n,s,r,a,o,l;this.stop(),window.removeEventListener("resize",this._boundResize);for(const c of this.bosses||[])this.removeBossBody(c);this.bosses=[],this.clearHazards(),(e=(t=this.telegraph)==null?void 0:t.dispose)==null||e.call(t),(s=(n=this.skillfx)==null?void 0:n.dispose)==null||s.call(n),this.skillfx=null,this.hero3d&&this.hero3d.dispose(),(r=this.terrain)==null||r.dispose(),(o=(a=this.rings)==null?void 0:a.dispose)==null||o.call(a),(l=this.scene)==null||l.traverse(c=>{c.geometry&&c.geometry.dispose(),c.material&&(Array.isArray(c.material)?c.material:[c.material]).forEach(d=>d.dispose())}),this.renderer&&this.renderer.dispose(),j_()}update(t){var u;this.time+=t;const e=this.stage||(this.stage=In(1)),n=e.duration/Math.max(1,e.waveCount);this.wave=Math.min(e.waveCount,Math.floor(this.time/n)+1),this.hero.slowT>0&&(this.hero.slowT=Math.max(0,this.hero.slowT-t));const s=this.stats.speed*(this.hasteT>0?1.55:1)*(this.hero.slowT>0?.55:1),r=Math.hypot(this.moveX,this.moveZ);if(r>.02){const p=this.moveX/Math.max(1,r),v=this.moveZ/Math.max(1,r);this.hero.x+=p*s*t*Math.min(1,r),this.hero.z+=v*s*t*Math.min(1,r),this.hero.aim=Math.atan2(p,v)}const a=55;this.hero.x=jn(this.hero.x,-a,a),this.hero.z=jn(this.hero.z,-a,a),this.hasteT>0&&(this.hasteT-=t),this.hero.invuln>0&&(this.hero.invuln-=t),this.hero.contactCd>0&&(this.hero.contactCd=Math.max(0,this.hero.contactCd-t)),this.hero.hurtFlash>0&&(this.hero.hurtFlash-=t);const o=this.stats.regen+(this.stats.element==="forest"?this.stats.skill.regen:0);o>0&&this.hp>0&&(this.hp=Math.min(this.maxHp,this.hp+this.maxHp*o*t));const l=this.nearestEnemy(this.hero.x,this.hero.z,13);l&&(this.hero.aim=Math.atan2(l.x-this.hero.x,l.z-this.hero.z)),this.attackCd-=t;const c=this.stats.aspd*(this.hasteT>0?1.35:1);this.attackCd<=0&&l&&(this.fireBasic(l),this.attackCd=1/Math.max(.15,c)),this.skillCd-=t,this.skillCd<=0&&(this.castSkill(),this.skillCd=Math.max(.5,this.stats.skill.cd*this.stats.skillCd));const h=this.bosses.some(p=>p.alive);if(this.time<e.duration||h){this.spawnCd-=t;const p=Math.min(1,this.time/e.duration);let v=jn(e.spawnInterval*(1-p*.4),.12,.7);this.time>e.duration&&(v*=2.2),this.spawnCd<=0&&(this.spawnWave(),this.spawnCd=v)}for(;this.bossIndex<e.bossTimes.length&&this.time>=e.bossTimes[this.bossIndex];)this.spawnBoss(e.bossPlan[this.bossIndex].kind),this.bossIndex++;this.updateEnemies(t),this.updateProjectiles(t),this.updateBullets(t),this.updateGems(t),this.updateParticles(t),this.updateRings(t),this.updateBosses(t),this.updateStrikes(t),this.updateChains(t),this.updateZones(t),this.updateShockwaves(t),this.updateLasers(t),this.updatePulls(t),this.telegraph.update(t),(u=this.skillfx)==null||u.update(t),this.skillFlash&&(this.skillFlash.t+=t,this.skillFlash.t>=this.skillFlash.dur&&(this.skillFlash=null)),this.hero3d.group.position.set(this.hero.x,0,this.hero.z),this.heroShadow.position.set(this.hero.x,.02,this.hero.z),this.heroGlow.position.set(this.hero.x,.03,this.hero.z),this.heroGlow.material.color.setHex(parseInt(this.stats.elementMeta.color.slice(1),16));const d=Math.min(1,Math.hypot(this.moveX,this.moveZ));if(this.hero3d.update(t,{moving:d,aim:this.hero.aim,attack:this.attackPulse>0,hurt:this.hero.hurtFlash>0?1:0,haste:this.hasteT>0?1:0}),this.attackPulse>0&&(this.attackPulse-=t*4),this.stats.element,["aura","blizzard","spores"].includes(this.stats.skill.kind)){const p=Math.max(1.2,this.stats.skill.radius*this.stats.skillRadius);this.auraRing.position.set(this.hero.x,.04,this.hero.z),this.auraRing.scale.setScalar(p),this.auraRing.material.opacity=.16+Math.sin(this.time*4)*.05}else this.auraRing.material.opacity=0;if(this.shieldMesh.position.set(this.hero.x,1*Ns,this.hero.z),this.shieldMesh.material.opacity=this.shield>0?.16+Math.sin(this.time*6)*.05:0,this.shieldMesh.material.color.setHex(parseInt(this.stats.elementMeta.color.slice(1),16)),this.hudT+=t,this.hudT>.08){this.hudT=0;const p=this.hudState(),v=`${Math.round(p.hp)}|${p.level}|${p.kills}|${p.gold}|${p.gems}|${p.wave}|${Math.floor(p.time)}|${p.skillLevel}|${p.bosses.map(m=>`${m.kind}:${m.hpPct.toFixed(2)}`).join(",")}`;v!==this.lastHud&&(this.lastHud=v,this.onHud(p))}this.hp<=0&&!this.ended&&this.finish(!1,"hp"),this.checkStageClear()}nearestEnemy(t,e,n=999){let s=null,r=n*n;for(const a of this.enemies){if(!a.active)continue;const o=On(t,e,a.x,a.z);o<r&&(r=o,s=a)}for(const a of this.bosses){if(!a.alive)continue;const o=On(t,e,a.x,a.z);o>n*n||(o<r*6.25||o<12.25)&&(r=o,s=a)}return s}fireBasic(t){var c,h;const e=this.stats.element,n=Zd[e]||Zd.white,s=(n.spread||1)+Math.max(0,this.stats.projectiles-1),r=Math.atan2(t.x-this.hero.x,t.z-this.hero.z),a=this.stats.crit+(n.crit||0);for(let d=0;d<s;d++){const f=s>1?(d-(s-1)/2)*.14:0,u=r+f,p=this.rng()<a;let v=this.stats.atk*(n.dmg||1)*(.9+this.rng()*.2);p&&(v*=this.stats.critMul),this.projectiles.push({x:this.hero.x+Math.sin(u)*.6,z:this.hero.z+Math.cos(u)*.6,y:1.15,vx:Math.sin(u)*n.speed,vz:Math.cos(u)*n.speed,life:1.35,r:n.radius,dmg:v,crit:p,pierce:(n.pierce||0)+this.stats.pierce,hits:new Set,kind:e,color:n.color,burn:n.burn,slow:n.slow,push:n.push,homing:n.homing,bounces:n.bounces,trailT:0})}this.attackPulse=1;const o=this.hero.x+Math.sin(r)*.55,l=this.hero.z+Math.cos(r)*.55;this.flare.emit(o,1.1,l,.55,n.color,.15,1),this.trail.emit(o,1.1,l,.5,n.color,.18),(h=(c=this.sfx)==null?void 0:c.shoot)==null||h.call(c,e)}castSkill(){var d,f,u,p,v,m,g,x,y,_,S,b,M,w,C,T,L,k,B,P;const t=this.stats.skill,e=this.stats.skillMult*(this.stats.evolved?1.8:1),n=t.radius*this.stats.skillRadius*(this.stats.evolved?1.25:1),s=this.stats.atk,r=this.stats.element,a=parseInt(this.stats.elementMeta.color.slice(1),16),o=this.hero.x,l=this.hero.z,c=this.stats.skillLevel,h={radius:n,level:c,evolved:this.stats.evolved};switch(this.skillCasts=(this.skillCasts||0)+1,this.skillFlash={t:0,dur:.32,color:a},(f=(d=this.sfx)==null?void 0:d.skill)==null||f.call(d,r),t.kind){case"aura":{this.spawnRing(o,l,a,.45,n*.92,.3);const G=s*t.mult*e;this.damageArea(o,l,n,G,{burn:1.2}),this.burst(o,l,.6,a,8+c*2),(u=this.skillfx)==null||u.cast("aura",o,l,h),(p=this.skillfx)==null||p.decal("scorch",o,l,n*.85,1.5),this.camShake=Math.min(.6,this.camShake+.05);break}case"blizzard":{this.spawnRing(o,l,9430783,.6,n*.96,.35);const G=s*t.mult*e;this.damageArea(o,l,n,G,{slow:t.slow+.03*(c-1)}),this.burst(o,l,1,9430783,12+c*2),(v=this.skillfx)==null||v.cast("blizzard",o,l,h),(m=this.skillfx)==null||m.decal("frost",o,l,n*1.02,2.4);break}case"chain":{let G={x:o,z:l};const W=new Set;let z=this.nearestEnemy(o,l,n);const at=[],$=[],et=this.stats.skillJumps||t.jumps;for(let rt=0;rt<et&&z;rt++){const Rt=s*t.mult*e*Math.pow(.88,rt);this.hitEnemy(z,Rt,{crit:!1,element:r}),at.push([G.x,1.1,G.z],[z.x,1,z.z]),$.push([z.x,z.z]),W.add(z),G={x:z.x,z:z.z},z=this.nearestEnemyExcluding(z.x,z.z,n,W)}at.length&&this.drawBolts(at,.3),(g=this.skillfx)==null||g.cast("chain",o,l,{...h,targets:$}),(x=this.skillfx)==null||x.decal("shadow",o,l,n*.32,1.1),this.camShake=Math.min(.6,this.camShake+.08);break}case"spores":{this.spawnRing(o,l,10933118,.5,n*.9,.26);const G=s*t.mult*e;this.damageArea(o,l,n,G,{poison:2+c*.25}),this.burst(o,l,.8,10933118,7+c*2),(y=this.skillfx)==null||y.cast("spores",o,l,h),(_=this.skillfx)==null||_.decal("poison",o,l,n*.95,2.8);break}case"shield":{const G=this.maxHp*(t.shield*(1+.15*(c-1))*(this.stats.evolved?1.6:1));this.shield=Math.min(this.maxHp*.8,this.shield+G),this.spawnRing(o,l,16765788,.5,n*.9,.3),this.damageArea(o,l,n,s*t.mult*e,{push:2.5}),this.burst(o,l,1,16765788,10+c*2),(S=this.skillfx)==null||S.cast("shield",o,l,h),(b=this.skillfx)==null||b.decal("holy",o,l,n*.8,1.2);break}case"starburst":{const G=this.stats.skillRays||t.rays;for(let W=0;W<G;W++){const z=W/G*We+this.time;this.spawnBeam(o,l,z,n,.5,2.4),this.damageRay(o,l,z,n,.55+.03*(c-1),s*t.mult*e)}(w=(M=this.sfx)==null?void 0:M.zap)==null||w.call(M),(C=this.skillfx)==null||C.cast("starburst",o,l,h),(T=this.skillfx)==null||T.decal("holy",o,l,n*.6,.9),this.camShake=Math.min(.6,this.camShake+.05);break}case"shockwave":{this.spawnRing(o,l,16770754,.35,n*.95,.36),this.damageArea(o,l,n,s*t.mult*e,{push:t.push*(1+.08*(c-1))*(this.stats.evolved?1.6:1)}),this.burst(o,l,.5,16770754,14+c*2),(L=this.skillfx)==null||L.cast("shockwave",o,l,h),(k=this.skillfx)==null||k.decal("holy",o,l,n*.9,1.4);break}case"haste":{this.hasteT=(2.5+.4*(c-1))*(this.stats.evolved?1.6:1),this.spawnRing(o,l,10483164,.35,n*1.15,.3),this.damageArea(o,l,n,s*t.mult*e,{}),this.burst(o,l,.7,10483164,10+c*2),(B=this.skillfx)==null||B.cast("haste",o,l,h),(P=this.skillfx)==null||P.decal("wind",o,l,n*.95,1.3);break}}}damageArea(t,e,n,s,r={}){const a=n*n;for(const o of this.enemies)o.active&&On(t,e,o.x,o.z)<=a&&(this.hitEnemy(o,s,{element:this.stats.element}),r.slow&&(o.slowT=Math.max(o.slowT,1.6)),r.burn&&(o.burnT=Math.max(o.burnT,r.burn)),r.poison&&(o.poisonT=Math.max(o.poisonT,r.poison)),r.push&&this.pushEnemy(o,t,e,r.push));for(const o of this.bosses)o.alive&&On(t,e,o.x,o.z)<=(n+o.radius)**2&&(this.hitEnemy(o,s,{element:this.stats.element}),r.slow&&(o.slowT=Math.max(o.slowT,1.6)),r.burn&&(o.burnT=Math.max(o.burnT,r.burn)),r.poison&&(o.poisonT=Math.max(o.poisonT,r.poison)))}damageRay(t,e,n,s,r,a){const o=Math.sin(n),l=Math.cos(n);for(const c of this.enemies){if(!c.active)continue;const h=c.x-t,d=c.z-e,f=h*o+d*l;if(f<0||f>s)continue;Math.abs(h*l-d*o)<r+c.radius&&this.hitEnemy(c,a,{element:this.stats.element})}for(const c of this.bosses){if(!c.alive)continue;const h=c.x-t,d=c.z-e,f=h*o+d*l;f>0&&f<s&&Math.abs(h*l-d*o)<r+c.radius&&this.hitEnemy(c,a,{element:this.stats.element})}}pushEnemy(t,e,n,s){const r=t.x-e,a=t.z-n,o=Math.hypot(r,a)||1;t.kx=r/o*s,t.kz=a/o*s}hitEnemy(t,e,n={}){var l;if(!t||t.dead)return;const s=t.armor||0;s>0&&(e*=1-s),t.hp-=e,t.flash=.12,t.flashEl=n.element||this.stats.element,this.dmgDone+=e;const r=!!n.crit||e>this.stats.atk*1.6,a=(t.fly?1.6:1)+(t.height||0)*.5;this.addDamageNumber(t.x,a,t.z,Math.round(e),r,t.flashEl),this.rng()<.5&&this.spark(t.x,a,t.z,n.element,r?6:3);const o=((l=Wn[t.flashEl])==null?void 0:l.color)||"#ffffff";r?(this.flare.emit(t.x,a,t.z,.8,o,.3,1),this.flare.emit(t.x,a,t.z,.5,16777215,.16,1)):this.rng()<.35&&this.flare.emit(t.x,a,t.z,.42,o,.18,1),t.hp<=0&&this.killEnemy(t)}killEnemy(t){var o,l;if(t.dead)return;t.dead=!0,t.active=!1,this.kills++;const e=t.type?Zi[t.type]:Od[t.kind],n=Math.round((e.gold||0)*this.stats.goldMul);this.goldEarned+=n;const s=t.boss?16747054:t.elite?9425151:12298495;this.burst(t.x,t.z,t.boss?2.4:t.elite?1.4:.9,s,t.boss?46:t.elite?16:8),this.flare.emit(t.x,t.fly?1.5:.9,t.z,t.boss?2.6:.8,s,t.boss?.6:.26,1),(t.boss||t.elite)&&(this.spawnRing(t.x,t.z,s,t.boss?.7:.45,t.boss?6:2.2,.5),this.trail.emit(t.x,.6,t.z,t.boss?3.4:1.4,s,.5));const r=e.xp||1,a=t.boss?8:t.elite?2:1;for(let c=0;c<a;c++){const h=this.rng()*We,d=t.boss?1.8+this.rng()*2:.2+this.rng()*.5;this.gems.push({x:t.x+Math.cos(h)*d,z:t.z+Math.sin(h)*d,y:.4,vx:0,vz:0,value:Math.max(1,Math.round(r/a)),t:this.rng()*6})}if(t.boss?this.gemsEarned+=12:t.elite?this.gemsEarned+=2:this.rng()<.03&&(this.gemsEarned+=1),t.boss){this.onEvent("bossKilled",{name:t.name,kind:t.kind}),this.removeBossBody(t);const c=this.bosses.indexOf(t);c>=0&&this.bosses.splice(c,1),this.checkStageClear()}(l=(o=this.sfx)==null?void 0:o.kill)==null||l.call(o)}removeBossBody(t){!t||!t.group||(this.scene.remove(t.group),t.group.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(n=>n.dispose())}),t.group=null)}checkStageClear(){if(this.ended)return!1;const t=this.stage;return!t||this.bossIndex<t.bossTimes.length||this.bosses.some(e=>e.alive)?!1:(this.finish(!0,"victory"),!0)}spawnWave(){const t=this.stage;if(!t)return;const e=t.pool,n=e.reduce((r,a)=>r+a[1],0),s=t.batch+(this.rng()<.4?1:0);for(let r=0;r<s;r++){let a=this.rng()*n,o=e[0][0];for(const[l,c]of e)if(a-=c,a<0){o=l;break}this.spawnEnemy(o)}}spawnEnemy(t,e={}){const n=Zi[t];if(!n)return null;const s=this.stage,r=s?s.maxEnemies:Yd,a=this.enemies.reduce((p,v)=>p+(v.active?1:0),0)+this.bosses.length;if(e.x===void 0&&a>=r)return null;const o=s?s.hpMul:1,l=s?s.dmgMul:1,c=s?s.speedMul:1,h=s?Math.min(1,this.time/s.duration):0;let d;e.x!==void 0?d={x:e.x,z:e.z}:(this.placeCamera(),d=this.offscreenPoint(.9,2.4));const f=this.enemies.find(p=>!p.active),u=f||{};return u.active=!0,u.dead=!1,u.type=t,u.elite=!!n.elite,u.boss=!1,u.fly=!!n.fly,u.x=d.x,u.z=d.z,u.y=n.y||0,u.hp=n.hp*o*(1+h*.8)*(n.elite?1+this.time/120:1),u.maxHp=u.hp,u.speed=n.speed*c,u.dmg=n.dmg*l,u.radius=n.radius*ol,u.armor=n.armor||0,u.ranged=n.ranged?{...n.ranged,dmg:n.ranged.dmg*l}:null,u.fireCd=n.ranged?.7+this.rng()*n.ranged.cd:0,u.flash=0,u.slowT=0,u.burnT=0,u.poisonT=0,u.kx=0,u.kz=0,u.bob=this.rng()*We,u.height=0,u.scale=(n.elite?1.25:.92)+this.rng()*.12,f||this.enemies.push(u),u}spawnBoss(t,e={},n){var v,m;const s=Od[t];if(!s)return null;typeof e=="number"&&(e={x:e,z:n!=null?n:0});const r=Y_(t);let a;e.x!==void 0?a={x:e.x,z:e.z}:(this.placeCamera(),a=this.offscreenPoint(2.5,3.5));const o=s.flyH||0,l=this.stage,c=Math.max(.5,Number(e.scaleMul)||(l?l.bossScale:1)||1);r.scale.setScalar(Na*c),r.position.set(a.x,o,a.z),this.scene.add(r);const h=l?Math.min(1,this.time/l.duration):0,d=l?l.bossPlan.length:1,f=1/(1+.3*Math.max(0,d-1)),u=48*s.hpMul*(l?l.bossHpMul:1)*(1+h*.35)*f,p={boss:!0,kind:t,type:null,group:r,parts:r.userData.parts||{},x:a.x,z:a.z,homeY:o,hp:u,maxHp:u,speed:1.25*(s.fly?1.15:1)/(1+(c-1)*.22),dmg:s.dmg*(l?l.bossDmgMul:1),radius:s.radius*Na*c,height:s.height*Na*c,scaleMul:c,flash:0,slowT:0,burnT:0,poisonT:0,dotT:0,kx:0,kz:0,alive:!0,dead:!1,name:s.name,fly:!!s.fly,facing:0,state:"walk",t:0,animP:0,pose:0,atkCd:1.5+this.rng()*1.2,cds:{},lastMoveId:null,move:null,tx:a.x,tz:a.z,dashing:null,spiraling:null,touchCd:0,bob:this.rng()*We,telegraph:null};return this.bosses.push(p),this.bossesSpawned=(this.bossesSpawned||0)+1,this.onEvent("bossSpawn",{name:s.name,kind:t}),(m=(v=this.sfx)==null?void 0:v.boss)==null||m.call(v),p}updateEnemies(t){const e=this.hero.x,n=this.hero.z,s={};for(const c of this.enemies){if(!c.active)continue;s[c.type]=(s[c.type]||0)+1;const h=e-c.x,d=n-c.z,f=Math.hypot(h,d)||1;let u=c.speed;if(c.slowT>0&&(c.slowT-=t,u*=.5),c.poisonT>0||c.burnT>0){const m=c.burnT>0?"fire":"forest";if(c.poisonT=Math.max(0,c.poisonT-t),c.burnT=Math.max(0,c.burnT-t),c.dotT=(c.dotT||0)+t,c.dotT>.4&&(c.dotT=0,this.hitEnemy(c,this.stats.atk*.16,{element:m}),c.dead))continue}const p=c.radius+En;let v=!1;c.ranged&&(c.fireCd-=t,f<=c.ranged.range&&f>p&&(v=!0,c.fireCd<=0&&this.hp>0&&this.hero.invuln<=0&&(c.fireCd=c.ranged.cd,this.fireEnemyBullet(c.x,c.z,Math.atan2(h,d),c.ranged.speed,c.ranged.dmg,c.ranged.color,c.ranged.r)))),v?this.hp>0&&this.hero.contactCd<=0&&f<=p&&(this.hero.contactCd=.36+this.rng()*.12,this.damageHero(c.dmg,.3),this.pushEnemy(c,e,n,1.8)):f>p?(c.x+=h/f*u*t,c.z+=d/f*u*t):this.hp>0&&this.hero.contactCd<=0&&(this.hero.contactCd=.36+this.rng()*.12,this.damageHero(c.dmg,.3),this.pushEnemy(c,e,n,1.8)),(c.kx||c.kz)&&(c.x+=c.kx*t,c.z+=c.kz*t,c.kx*=.86,c.kz*=.86,Math.abs(c.kx)<.02&&(c.kx=0),Math.abs(c.kz)<.02&&(c.kz=0));for(const m of this.bosses){if(!m.alive)continue;const g=m.radius+c.radius+.9,x=c.x-m.x,y=c.z-m.z,_=Math.hypot(x,y);if(_>.001&&_<g){const S=(g-_)*Math.min(.6,t*14);c.x+=x/_*S,c.z+=y/_*S}}c.bob+=t*(c.fly?9:4),c.height=c.fly?Math.sin(c.bob)*.12:0,c.flash>0&&(c.flash-=t)}const r=new Re,a={};for(const c of Object.keys(this.enemyMeshes))a[c]=[];for(const c of this.enemies)!c.active||!a[c.type]||a[c.type].push(c);let o=0;const l=this.shadowMesh.instanceMatrix.count;for(const[c,h]of Object.entries(this.enemyMeshes)){const d=a[c].slice(0,Zi[c].cap);h.count=d.length,c==="slime"&&(this.slimeCoreMesh.count=Math.min(d.length,this.slimeCoreMesh.instanceMatrix.count),this.slimeFaceMesh.count=Math.min(d.length,this.slimeFaceMesh.instanceMatrix.count)),d.forEach((f,u)=>{const p=f.bob;let v=1,m=1,g=0,x=0;if(c==="slime"){const b=Math.sin(p*2);v=1+b*.15,m=1-b*.11,g=Math.max(0,b)*.06}else if(c==="bat"){const b=Math.sin(p);x=b*.3,v=1+Math.sin(p*2)*.05,g=b*.05}else if(c==="goblin"){const b=Math.sin(p);v=1+Math.abs(b)*.05,g=Math.abs(b)*.035,x=b*.07}else if(c==="skeleton"){const b=Math.sin(p);v=1+Math.abs(b)*.035,g=Math.abs(b)*.02,x=b*.05}else{const b=Math.sin(p*.5);v=1+b*.03,m=1-b*.02,x=b*.03}const y=f.fly?(.9+Math.sin(p)*.12)*ol:0;r.position.set(f.x,y+g,f.z),r.rotation.set(0,Math.atan2(this.hero.x-f.x,this.hero.z-f.z),x);const _=f.flash>0?1.1:1,S=f.scale*ol;if(r.scale.set(S*_*m,S/_*v,S*_*m),r.updateMatrix(),h.setMatrixAt(u,r.matrix),f.flash>0){const b=Math.min(1,f.flash/.12),M=FM(f.flashEl);h.instanceColor.setXYZ(u,1+(M.r*2.6-1)*b,1+(M.g*2.6-1)*b,1+(M.b*2.6-1)*b)}else{const b=f.elite?1.06:1;h.instanceColor.setXYZ(u,b,b,b)}c==="slime"&&u<this.slimeCoreMesh.count&&(r.position.set(f.x,y+g,f.z),r.rotation.set(0,Math.atan2(this.hero.x-f.x,this.hero.z-f.z),0),r.scale.set(S*.92*m,S*.92*v,S*.92*m),r.updateMatrix(),this.slimeCoreMesh.setMatrixAt(u,r.matrix),this.slimeFaceMesh.setMatrixAt(u,r.matrix)),o<l&&(r.position.set(f.x,.02,f.z),r.rotation.set(-Math.PI/2,0,0),r.scale.setScalar(f.radius*1.55*(f.fly?.65:1)),r.updateMatrix(),this.shadowMesh.setMatrixAt(o,r.matrix),o++)}),h.instanceMatrix.needsUpdate=!0,h.instanceColor&&(h.instanceColor.needsUpdate=!0),c==="slime"&&(this.slimeCoreMesh.count=d.length,this.slimeCoreMesh.instanceMatrix.needsUpdate=!0,this.slimeFaceMesh.count=d.length,this.slimeFaceMesh.instanceMatrix.needsUpdate=!0)}o<l&&(r.position.set(this.hero.x,.02,this.hero.z),r.rotation.set(-Math.PI/2,0,0),r.scale.setScalar(1.1*Ns),r.updateMatrix(),this.shadowMesh.setMatrixAt(o,r.matrix),o++);for(const c of this.bosses)!c.alive||o>=l||(r.position.set(c.x,.025,c.z),r.rotation.set(-Math.PI/2,0,0),r.scale.setScalar(c.radius*2.1),r.updateMatrix(),this.shadowMesh.setMatrixAt(o,r.matrix),o++);this.shadowMesh.count=o,this.shadowMesh.instanceMatrix.needsUpdate=!0}damageHero(t,e=.75){var s,r;if(this.hero.invuln>0)return;let n=t;if(this.shield>0){const a=Math.min(this.shield,n);this.shield-=a,n-=a,this.burst(this.hero.x,this.hero.z,.8,16765788,6)}n>0&&(this.hp=Math.max(0,this.hp-n)),this.hero.invuln=Math.max(this.hero.invuln,e),this.hero.hurtFlash=.4,this.camShake=Math.min(.5,this.camShake+.28),(r=(s=this.sfx)==null?void 0:s.hurt)==null||r.call(s)}updateProjectiles(t){const e=[];for(const a of this.projectiles)if(a.life-=t,!(a.life<=0)){if(a.homing){const o=this.nearestEnemy(a.x,a.z,9);if(o){const l=Math.atan2(o.x-a.x,o.z-a.z),c=Math.hypot(a.vx,a.vz),h=Math.atan2(a.vx,a.vz);let d=l-h;for(;d>Math.PI;)d-=We;for(;d<-Math.PI;)d+=We;const f=jn(d,-a.homing*t,a.homing*t),u=h+f;a.vx=Math.sin(u)*c,a.vz=Math.cos(u)*c}}a.x+=a.vx*t,a.z+=a.vz*t,a.trailT=(a.trailT||0)+t,a.trailT>.03&&(a.trailT=0,this.trail.emit(a.x,a.y,a.z,a.r*3.4,a.color,.2),this.rng()<.35&&this.spark(a.x,a.y,a.z,a.kind,1));for(const o of this.enemies){if(!o.active||a.hits.has(o))continue;const l=(o.radius+a.r)**2;if(On(a.x,a.z,o.x,o.z)<l){if(a.hits.add(o),this.hitEnemy(o,a.dmg,{crit:a.crit,element:a.kind}),a.burn&&(o.burnT=Math.max(o.burnT,2.2)),a.slow&&(o.slowT=Math.max(o.slowT,1.4)),a.push&&this.pushEnemy(o,a.x,a.z,a.push),a.bounces&&a.bounces>0){const c=this.nearestEnemyExcluding(a.x,a.z,8,a.hits);if(c){const h=Math.atan2(c.x-a.x,c.z-a.z),d=Math.hypot(a.vx,a.vz);a.vx=Math.sin(h)*d,a.vz=Math.cos(h)*d,a.bounces--,a.life=Math.max(a.life,.6),a.hits=new Set(a.hits);continue}}if(a.pierce>0)a.pierce--;else{a.life=0;break}}}if(!(a.life<=0)){for(const o of this.bosses)if(!(!o.alive||a.hits.has(o))&&On(a.x,a.z,o.x,o.z)<(o.radius+a.r)**2)if(a.hits.add(o),this.hitEnemy(o,a.dmg,{crit:a.crit,element:a.kind}),a.burn&&(o.burnT=Math.max(o.burnT,2.2)),a.slow&&(o.slowT=Math.max(o.slowT,1.4)),a.pierce>0)a.pierce--;else{a.life=0;break}a.life>0&&e.push(a)}}this.projectiles=e;const n=new Re,s=this.camera.quaternion,r=Math.min(this.projectiles.length,180);this.projMesh.count=r,this.projGlow.count=r;for(let a=0;a<r;a++){const o=this.projectiles[a],l=1+Math.sin(this.time*22+a)*.12,c=ll(o.color);n.position.set(o.x,o.y,o.z),n.rotation.set(0,Math.atan2(o.vx,o.vz),0),n.scale.set(o.r*.85*l,o.r*.85*l,o.r*2.2*l),n.updateMatrix(),this.projMesh.setMatrixAt(a,n.matrix),this.projMesh.instanceColor.setXYZ(a,.85+c.r*.5,.85+c.g*.5,.85+c.b*.5),n.position.set(o.x,o.y,o.z),n.quaternion.copy(s),n.scale.setScalar(o.r*4.2*l),n.updateMatrix(),this.projGlow.setMatrixAt(a,n.matrix),this.projGlow.instanceColor.setXYZ(a,c.r,c.g,c.b)}this.projMesh.instanceMatrix.needsUpdate=!0,this.projMesh.instanceColor.needsUpdate=!0,this.projGlow.instanceMatrix.needsUpdate=!0,this.projGlow.instanceColor.needsUpdate=!0}nearestEnemyExcluding(t,e,n,s){let r=null,a=n*n;for(const o of this.enemies){if(!o.active||s.has(o))continue;const l=On(t,e,o.x,o.z);l<a&&(a=l,r=o)}return r}updateBosses(t){for(const e of[...this.bosses])e.alive&&this.updateBoss(e,t)}updateBoss(t,e){t.flash=Math.max(0,t.flash-e),t.slowT>0&&(t.slowT-=e);const n=this.hero.x,s=this.hero.z,r=n-t.x,a=s-t.z,o=Math.hypot(r,a)||1;if(t.burnT>0||t.poisonT>0){const l=t.burnT>0?"fire":"forest";if(t.burnT=Math.max(0,t.burnT-e),t.poisonT=Math.max(0,t.poisonT-e),t.dotT=(t.dotT||0)+e,t.dotT>.4&&(t.dotT=0,this.hitEnemy(t,this.stats.atk*.16,{element:l}),!t.alive))return}if(t.state==="walk"){const l=t.fly?3:.2,c=t.radius+En+l;if(t.facing=Math.atan2(r,a),o>c){const h=t.speed*(t.slowT>0?.5:1);t.x+=r/o*h*e,t.z+=a/o*h*e}t.touchCd=Math.max(0,(t.touchCd||0)-e),o<t.radius+En+.3&&t.touchCd<=0&&this.hero.invuln<=0&&this.hp>0&&(this.damageHero(t.dmg*.55),t.touchCd=1.2),t.pose=0,t.atkCd-=e,t.atkCd<=0&&o<=14&&this.startBossMove(t,o)}else if(t.state==="windup"){t.t-=e;const l=t.move.windup>0?jn(1-t.t/t.move.windup,0,1):1;t.pose=-l,t.t<=0&&(t.state="strike",t.t=t.move.active,t.pose=1,this.strikeBossMove(t))}else t.state==="strike"?(t.t-=e,t.pose=1,t.dashing&&this.updateBossDash(t,e),t.spiraling&&this.updateBossSpiral(t,e),t.t<=0&&(t.state="recover",t.t=t.move.recover)):t.state==="recover"&&(t.t-=e,t.pose=jn(t.t/Math.max(.001,t.move.recover),0,1),t.t<=0&&(t.state="walk",t.pose=0,t.atkCd=.5+this.rng()*.5));(t.kx||t.kz)&&(t.x+=t.kx*e,t.z+=t.kz*e,t.kx*=.85,t.kz*=.85,Math.abs(t.kx)<.02&&(t.kx=0),Math.abs(t.kz)<.02&&(t.kz=0));for(const l of Object.keys(t.cds))t.cds[l]>0&&(t.cds[l]=Math.max(0,t.cds[l]-e));if(this.separateBossFromHero(t),t.group){const l=t.homeY+Math.sin(this.time*2+t.bob)*(t.fly?.16:.05);t.group.position.set(t.x,t.dashing&&t.dashing.arc?t.group.position.y:l,t.z),t.group.rotation.y=t.facing}this.applyBossPose(t)}separateBossFromHero(t){const e=t.radius+En+.2,n=t.x-this.hero.x,s=t.z-this.hero.z,r=Math.hypot(n,s);if(r>=e)return;const a=r>.001?n/r:Math.sin(t.facing||0),o=r>.001?s/r:Math.cos(t.facing||0);t.x=this.hero.x+a*e,t.z=this.hero.z+o*e}startBossMove(t,e,n=null){var l,c,h;const s=Cf(t.kind),r=n?s.filter(d=>d.id===n):s.filter(d=>(t.cds[d.id]||0)<=0&&e<=d.range);if(!r.length){t.atkCd=.45;return}const a=r.find(d=>d.id!==t.lastMoveId)||r[0];t.move=a,t.lastMoveId=a.id,t.state="windup",t.t=a.windup,t.pose=0,t.facing=Math.atan2(this.hero.x-t.x,this.hero.z-t.z),t.tx=this.hero.x,t.tz=this.hero.z;const o=(l=a.color)!=null?l:16738876;if(a.shape==="circle"||a.shape==="cone"||a.shape==="line"||a.shape==="laser"){const d=a.shape==="cone"||a.shape==="line"||a.shape==="laser";t.telegraph=this.telegraph.spawn({shape:a.shape,x:d?t.x:t.tx,z:d?t.z:t.tz,angle:t.facing,radius:a.radius||2.5,arc:a.arc||We,length:a.length||8,width:a.width||1.6,dur:a.windup,color:o})}this.onEvent("bossAttack",{name:t.name,move:a.name}),(h=(c=this.sfx)==null?void 0:c.boss)==null||h.call(c)}strikeBossMove(t){var r;const e=t.move;if(!e)return;const n=t.dmg*(e.dmgMul||1),s=(r=e.color)!=null?r:16738876;switch(t.telegraph&&t.telegraph.life>0&&(t.telegraph.life=Math.min(t.telegraph.life,.09)),e.effect){case"slam":this.bossStrikeCircle(t.tx,t.tz,e.radius,n,s);break;case"dualslam":this.bossStrikeCircle(t.x+Math.sin(t.facing)*1.7,t.z+Math.cos(t.facing)*1.7,e.radius*.8,n*.85,s),this.bossStrikeCircle(t.tx,t.tz,e.radius,n,s);break;case"leap":t.dashing={fromX:t.x,fromZ:t.z,toX:t.tx,toZ:t.tz,t:0,dur:e.active,radius:e.radius,dmg:n,color:s,arc:!0,hit:!1};{const a=t.tx-t.x,o=t.tz-t.z,l=Math.hypot(a,o);if(l>.01){const c=t.radius+En+.5;t.dashing.toX=t.tx-a/l*c,t.dashing.toZ=t.tz-o/l*c}}break;case"summon":{const a=e.minions||[["goblin",3]];for(const[o,l]of a)for(let c=0;c<l;c++){const h=this.rng()*We,d=1.5+this.rng()*1.8,f=this.spawnEnemy(o,{x:t.x+Math.cos(h)*d,z:t.z+Math.sin(h)*d});f&&this.burst(f.x,f.z,.6,s,6)}this.spawnRing(t.x,t.z,s,.55,3,.6),this.burst(t.x,t.z,1.6,s,18);break}case"sweep":{this.bossConeHit(t,e.arc,e.radius,n),this.spawnRing(t.x,t.z,s,.4,e.radius,.6);for(let a=0;a<10;a++){const o=t.facing+(this.rng()-.5)*e.arc,l=e.radius*(.55+this.rng()*.45);this.burst(t.x+Math.sin(o)*l,t.z+Math.cos(o)*l,.8,s,3)}this.camShake=Math.min(.7,this.camShake+.22);break}case"dash":{t.dashing={fromX:t.x,fromZ:t.z,toX:t.x+Math.sin(t.facing)*e.length,toZ:t.z+Math.cos(t.facing)*e.length,t:0,dur:e.active,width:e.width,dmg:n,color:s,line:!0,hit:!1},this.trail.emit(t.x,1.2,t.z,2.4,s,.4);break}case"volley":{const a=e.shots||5,o=e.spread||.5;for(let l=0;l<a;l++){const c=t.facing+(a>1?(l-(a-1)/2)*(o/(a-1)):0);this.fireEnemyBullet(t.x+Math.sin(c)*.8,t.z+Math.cos(c)*.8,c,e.bulletSpeed||6,n,s,.26)}this.spawnRing(t.x,t.z,s,.35,2,.5);break}case"eruption":{const a=e.strikes||4;for(let o=0;o<a;o++){const l=o/a*We+this.rng()*.6,c=o===0?0:1.4+this.rng()*2.4,h=this.hero.x+Math.sin(l)*c,d=this.hero.z+Math.cos(l)*c;this.spawnStrike(h,d,e.radius,n,s,.45+o*.16)}break}case"spiral":t.spiraling={t:0,dur:e.active,interval:e.active/Math.max(1,e.shots||12),acc:0,fired:0,shots:e.shots||12,dmg:n,speed:e.bulletSpeed||5.2,color:s};break;case"nova":{this.bossStrikeCircle(t.x,t.z,e.radius,n,s),this.spawnRing(t.x,t.z,16777215,.5,e.radius*.75,.5);break}case"spears":{const a=e.strikes||3;for(let o=0;o<a;o++){const l=t.facing+(o-(a-1)/2)*.7;this.spawnStrike(this.hero.x+Math.sin(l)*1.6,this.hero.z+Math.cos(l)*1.6,e.radius,n,s,.4+o*.18)}break}case"blink":{const a=t.x,o=t.z,l=Math.atan2(this.hero.x-t.x,this.hero.z-t.z)+(this.rng()<.5?1:-1)*1.9;t.x=jn(this.hero.x+Math.sin(l)*2.8,-55,55),t.z=jn(this.hero.z+Math.cos(l)*2.8,-55,55),t.facing=Math.atan2(this.hero.x-t.x,this.hero.z-t.z),this.spawnRing(a,o,s,.4,2.2,.5),this.spawnRing(t.x,t.z,s,.4,2.2,.5),this.burst(t.x,t.z,1.2,s,12),this.bossConeHit(t,e.arc,e.radius,n);break}case"breath3":{const a=Math.max(1,e.shots||3),o=e.spread||.5,l=e.bulletSpeed||6.4;for(let c=0;c<a;c++){const h=t.facing+(c-(a-1)/2)*o*.62;this.fireEnemyBullet(t.x+Math.sin(h)*.9,t.z+Math.cos(h)*.9,h,l,n,s,.32)}for(let c=0;c<a;c++){const h=t.facing+(c-(a-1)/2)*o;this.fireEnemyBullet(t.x+Math.sin(h)*1.4,t.z+Math.cos(h)*1.4,h,l*.82,n*.75,s,.3)}this.spawnRing(t.x,t.z,s,.55,2.2,.45);break}case"zone":{const a=Math.max(1,e.pools||2);for(let o=0;o<a;o++){const l=o/a*We+this.rng()*.5,c=o===0?0:1.8+this.rng()*2.2;this.spawnZone(this.hero.x+Math.sin(l)*c,this.hero.z+Math.cos(l)*c,e.radius||2.2,n,s,e.life||4,e.slow||0,.55+o*.12)}this.spawnRing(t.x,t.z,s,.3,2,.5);break}case"chain":{this.chains.push({links:Math.max(1,e.links||4),fired:0,acc:0,gap:e.gap||.3,radius:e.radius||1.6,dmg:n,color:s});break}case"ringstrikes":{const a=Math.max(3,e.strikes||8),o=e.ring||4.2;for(let l=0;l<a;l++){const c=l/a*We+this.rng()*.18;this.spawnStrike(t.x+Math.sin(c)*o,t.z+Math.cos(c)*o,e.radius||1.6,n,s,.4+l*.055)}this.spawnRing(t.x,t.z,s,.5,o,.6);break}case"shockwave":{const a=Math.max(1,e.waves||1);for(let o=0;o<a;o++)this.spawnShockwave(t.x,t.z,e.radius*1.9+o*2.4,n,s,8.5,o*.42);this.spawnRing(t.x,t.z,s,.4,e.radius,.5),this.camShake=Math.min(.9,this.camShake+.25);break}case"laser":{this.spawnLaser(t,e,n,s);break}case"pull":{this.spawnPull(t,e,n,s);break}case"rift":{const a=Math.max(2,e.rifts||5);this.spawnStrike(this.hero.x,this.hero.z,e.radius*1.2,n,s,.5);for(let o=0;o<a-1;o++){const l=o/(a-1)*We+this.rng()*.4,c=2+this.rng()*3.6;this.spawnStrike(this.hero.x+Math.sin(l)*c,this.hero.z+Math.cos(l)*c,e.radius,n,s,.75+o*.1)}this.spawnRing(t.x,t.z,s,.6,2.4,.6);break}}t.cds[e.id]=e.cd}updateBossDash(t,e){const n=t.dashing;n.t+=e;const s=Math.min(1,n.t/n.dur);t.x=Ii(n.fromX,n.toX,s),t.z=Ii(n.fromZ,n.toZ,s),n.arc&&t.group&&(t.group.position.y=t.homeY+Math.sin(s*Math.PI)*1.5),n.hit||(n.line?this.pointNearSegment(this.hero.x,this.hero.z,n.fromX,n.fromZ,n.toX,n.toZ)<n.width+En&&(n.hit=!0,this.damageHero(n.dmg)):On(t.x,t.z,this.hero.x,this.hero.z)<(n.radius+En)**2&&(n.hit=!0,this.damageHero(n.dmg))),s>=1&&(n.arc?this.bossStrikeCircle(t.x,t.z,n.radius,n.dmg*.8,n.color):n.line&&this.burst(t.x,t.z,1.4,n.color,12),t.dashing=null)}updateBossSpiral(t,e){const n=t.spiraling;for(n.t+=e,n.acc+=e;n.fired<n.shots&&n.acc>=n.interval;){n.acc-=n.interval;const s=n.fired*.85+this.rng()*.2;this.fireEnemyBullet(t.x+Math.sin(s)*.9,t.z+Math.cos(s)*.9,s,n.speed,n.dmg,n.color,.24),n.fired++}n.t>=n.dur&&(t.spiraling=null)}spawnStrike(t,e,n,s,r,a){this.strikes.push({x:t,z:e,radius:n,dmg:s,color:r,t:a,telegraph:this.telegraph.spawn({shape:"circle",x:t,z:e,radius:n,dur:a,color:r})})}updateStrikes(t){if(!this.strikes.length)return;const e=[];for(const n of this.strikes)n.t-=t,n.t<=0?this.bossStrikeCircle(n.x,n.z,n.radius,n.dmg,n.color):e.push(n);this.strikes=e}spawnZone(t,e,n,s,r,a=4,o=0,l=.5){if(this.zones.length>24)return null;this.telegraph.spawn({shape:"circle",x:t,z:e,radius:n,dur:l,color:r});const c=new N(new Tn(1,28),new $t({color:r,transparent:!0,opacity:0,blending:Qt,depthWrite:!1,toneMapped:!1}));c.rotation.x=-Math.PI/2,c.position.set(t,.055,e),c.scale.setScalar(n),this.scene.add(c);const h={x:t,z:e,radius:n,dmg:s,color:r,life:a,t:-l,slow:o,mesh:c,tick:0};return this.zones.push(h),h}updateZones(t){if(!this.zones.length)return;const e=[];for(const n of this.zones){if(n.t+=t,n.t<0){e.push(n);continue}if(n.t>=n.life){this.scene.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material.dispose();continue}n.mesh.material.opacity=.14+Math.min(.12,n.t*.1)+Math.sin(this.time*3.4)*.04,n.mesh.rotation.z+=t*.35;const s=On(n.x,n.z,this.hero.x,this.hero.z)<(n.radius+En)**2;s&&n.slow&&(this.hero.slowT=Math.max(this.hero.slowT,.2)),n.tick-=t,s&&n.tick<=0&&this.hp>0&&(n.tick=.55,this.damageHero(n.dmg),this.flare.emit(this.hero.x,.5,this.hero.z,n.radius*.5,n.color,.2,1)),e.push(n)}this.zones=e}clearZones(){var t;for(const e of this.zones||[])(t=this.scene)==null||t.remove(e.mesh),e.mesh.geometry.dispose(),e.mesh.material.dispose();this.zones=[]}clearHazards(){var t,e,n;this.clearZones();for(const s of this.lasers||[])(t=this.scene)==null||t.remove(s.mesh),s.mesh.geometry.dispose(),s.mesh.material.dispose();for(const s of this.pulls||[])(e=this.scene)==null||e.remove(s.mesh),(n=this.scene)==null||n.remove(s.core),s.mesh.geometry.dispose(),s.mesh.material.dispose(),s.core.geometry.dispose(),s.core.material.dispose();this.zones=[],this.lasers=[],this.pulls=[],this.shockwaves=[],this.chains=[]}spawnShockwave(t,e,n,s,r,a=8.5,o=0){this.shockwaves.push({x:t,z:e,r:0,maxR:n,dmg:s,color:r,speed:a,delay:o,hit:!1,emit:0}),this.spawnRing(t,e,r,.35,Math.max(1.2,n*.35),.4)}updateShockwaves(t){if(!this.shockwaves.length)return;const e=[];for(const n of this.shockwaves){if(n.delay>0){n.delay-=t,e.push(n);continue}n.r+=n.speed*t,n.emit-=t,n.emit<=0&&(n.emit=.07,this.spawnRing(n.x,n.z,n.color,.28,n.r,.22));const s=Math.hypot(this.hero.x-n.x,this.hero.z-n.z);!n.hit&&Math.abs(s-n.r)<.55+En&&(n.hit=!0,this.damageHero(n.dmg),this.camShake=Math.min(.9,this.camShake+.18)),n.r<n.maxR&&e.push(n)}this.shockwaves=e}updateChains(t){if(!this.chains.length)return;const e=[];for(const n of this.chains){for(n.acc+=t;n.fired<n.links&&n.acc>=n.fired*n.gap;)this.spawnStrike(this.hero.x,this.hero.z,n.radius,n.dmg,n.color,.4),this.spawnRing(this.hero.x,this.hero.z,n.color,.25,n.radius*.7,.4),n.fired++;n.fired<n.links&&e.push(n)}this.chains=e}spawnLaser(t,e,n,s){var l;const r=e.length||14,a=e.width||.9,o=new N(new Ae(1,1,1),new $t({color:s,transparent:!0,opacity:.7,blending:Qt,depthWrite:!1,toneMapped:!1}));o.scale.set(a*1.5,.045,r),o.position.y=.12,this.scene.add(o),this.lasers.push({boss:t,mesh:o,angle:t.facing,rate:e.turnRate||1.2,t:0,dur:e.active||2,length:r,width:a,dmg:n,color:s,hitCd:0}),(l=this.onEvent)==null||l.call(this,"bossAttack",{name:t.name,move:e.name})}updateLasers(t){if(!this.lasers.length)return;const e=[];for(const n of this.lasers){const s=n.boss;if(!s||!s.alive){this.scene.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material.dispose();continue}n.t+=t,n.angle+=n.rate*t,n.mesh.position.set(s.x+Math.sin(n.angle)*n.length*.5,.12,s.z+Math.cos(n.angle)*n.length*.5),n.mesh.rotation.y=n.angle,n.mesh.material.opacity=.45+Math.sin(n.t*18)*.2,n.hitCd-=t,n.hitCd<=0&&this.pointNearSegment(this.hero.x,this.hero.z,s.x,s.z,s.x+Math.sin(n.angle)*n.length,s.z+Math.cos(n.angle)*n.length)<n.width+En&&(n.hitCd=.34,this.damageHero(n.dmg),this.burst(this.hero.x,this.hero.z,.5,n.color,4)),n.t<n.dur?e.push(n):(this.scene.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material.dispose())}this.lasers=e}spawnPull(t,e,n,s){const r=new N(new He(1,.08,6,30),new $t({color:s,transparent:!0,opacity:.7,blending:Qt,depthWrite:!1,toneMapped:!1}));r.rotation.x=-Math.PI/2,r.position.set(t.x,.1,t.z),r.scale.setScalar(e.radius||4),this.scene.add(r);const a=new N(new ee(.5,12,10),new $t({color:328204,toneMapped:!1}));a.position.set(t.x,1,t.z),this.scene.add(a),this.pulls.push({x:t.x,z:t.z,radius:e.radius||4,strength:e.pull||5,t:0,dur:e.active||1.2,dmg:n,color:s,mesh:r,core:a})}updatePulls(t){if(!this.pulls.length)return;const e=[];for(const n of this.pulls){n.t+=t;const s=n.x-this.hero.x,r=n.z-this.hero.z,a=Math.hypot(s,r);if(a>.4&&a<n.radius*2.6){const o=n.strength*.6*t/a;this.hero.x+=s*o,this.hero.z+=r*o}n.mesh.rotation.z+=t*2.4,n.mesh.scale.setScalar(n.radius*(.7+Math.sin(n.t*5)*.1+n.t*.12)),n.core.scale.setScalar(1+Math.sin(n.t*9)*.18),n.t>=n.dur?(this.bossStrikeCircle(n.x,n.z,n.radius,n.dmg,n.color),this.scene.remove(n.mesh),this.scene.remove(n.core),n.mesh.geometry.dispose(),n.mesh.material.dispose(),n.core.geometry.dispose(),n.core.material.dispose()):e.push(n)}this.pulls=e}bossStrikeCircle(t,e,n,s,r){var a,o;this.hp>0&&On(t,e,this.hero.x,this.hero.z)<(n+En)**2&&this.damageHero(s),this.flare.emit(t,.9,e,n*1.7,16777215,.2,1),this.spawnRing(t,e,16777215,.24,n*1.02,.9),this.spawnRing(t,e,r,.5,n,.7),this.flare.emit(t,.7,e,n*.85,r,.3,1),this.burst(t,e,Math.min(2.2,.5+n*.4),r,Math.round(8+n*3)),this.camShake=Math.min(.9,this.camShake+.2+n*.03),(o=(a=this.sfx)==null?void 0:a.zap)==null||o.call(a)}bossConeHit(t,e,n,s){const r=this.hero.x-t.x,a=this.hero.z-t.z;if(Math.hypot(r,a)>n+En)return!1;let l=Math.atan2(r,a)-t.facing;for(;l>Math.PI;)l-=We;for(;l<-Math.PI;)l+=We;return Math.abs(l)>e/2+.1?!1:(this.damageHero(s),!0)}pointNearSegment(t,e,n,s,r,a){const o=r-n,l=a-s,c=o*o+l*l||1,h=jn(((t-n)*o+(e-s)*l)/c,0,1),d=n+o*h,f=s+l*h;return Math.hypot(t-d,e-f)}applyBossPose(t){const e=t.parts||{};if(!t.group)return;const n=Na*(t.scaleMul||1),s=this.time,r=t.pose||0,a=Math.max(0,-r),o=Math.max(0,r),l=t.fly?o*.05:o*.12;switch(t.group.scale.set(n*(1+o*.06),n*(1-l+a*.03),n*(1+o*.06)),t.kind){case"goblin-king":e.clubArm&&(e.clubArm.rotation.y=-1.3*a+1.25*o,e.clubArm.rotation.x=-.2-a*.45+o*.35),e.headClub&&(e.headClub.rotation.y=s*1.2),t.group.rotation.x=o*.16,t.group.position.y+=o*.02;break;case"bone-knight":e.swordArm&&(e.swordArm.rotation.y=-1.1*a+1.25*o,e.swordArm.rotation.x=a*.55+o*.25),t.group.rotation.x=o*.14;break;case"magma-golem":e.armL&&(e.armL.rotation.x=-.1-a*1.2+o*1.05),e.armR&&(e.armR.rotation.x=-.1-a*1.2+o*1.05),t.group.rotation.x=o*.1;break;case"storm-wyvern":e.wingL&&(e.wingL.rotation.z=.15+Math.sin(s*5.5)*.35-a*.5+o*.7,e.wingL.rotation.x=-a*.3),e.wingR&&(e.wingR.rotation.z=-.15-Math.sin(s*5.5)*.35+a*.5-o*.7,e.wingR.rotation.x=-a*.3),e.tail&&(e.tail.rotation.y=Math.sin(s*1.6)*.3),t.group.rotation.x=a*.35-o*.3;break;case"frost-lich":e.staffArm&&(e.staffArm.rotation.x=-.1-a*1+o*.85,e.staffArm.rotation.z=-a*.12),e.crown&&(e.crown.rotation.y=s*2.2),t.group.rotation.x=o*.08;break;case"abyss-hydra":e.neckC&&(e.neckC.rotation.x=-a*.55-o*.35),e.neckL&&(e.neckL.rotation.x=-a*.4+o*.3,e.neckL.rotation.y=Math.sin(s*1.8)*.12),e.neckR&&(e.neckR.rotation.x=-a*.4+o*.3,e.neckR.rotation.y=-Math.sin(s*1.8)*.12),e.tail&&(e.tail.rotation.y=Math.sin(s*1.4)*.28),t.group.rotation.x=o*.08;break;case"dune-scorpion":e.clawL&&(e.clawL.rotation.y=-a*.7+o*.9),e.clawR&&(e.clawR.rotation.y=a*.7-o*.9),e.tail&&(e.tail.rotation.x=-a*.45+o*.55,e.tail.rotation.y=Math.sin(s*1.5)*.2),t.group.rotation.x=o*.1;break;case"thunder-griffin":e.wingL&&(e.wingL.rotation.z=.12+Math.sin(s*6)*.3-a*.55+o*.75,e.wingL.rotation.x=-a*.25),e.wingR&&(e.wingR.rotation.z=-.12-Math.sin(s*6)*.3+a*.55-o*.75,e.wingR.rotation.x=-a*.25),e.head&&(e.head.rotation.x=-a*.35+o*.45),t.group.rotation.x=a*.25-o*.22;break;case"iron-titan":e.armL&&(e.armL.rotation.x=-a*.5+o*.9),e.armR&&(e.armR.rotation.x=-a*.5+o*.9),e.head&&(e.head.rotation.y=Math.sin(s*.9)*.15),t.group.rotation.x=o*.09;break;case"void-dragon":e.wingL&&(e.wingL.rotation.z=.1+Math.sin(s*5)*.28-a*.5+o*.65,e.wingL.rotation.x=-a*.28),e.wingR&&(e.wingR.rotation.z=-.1-Math.sin(s*5)*.28+a*.5-o*.65,e.wingR.rotation.x=-a*.28),e.head&&(e.head.rotation.x=-a*.3+o*.4),e.tail&&(e.tail.rotation.y=Math.sin(s*1.5)*.25),t.group.rotation.x=a*.18-o*.2;break}e.aura&&(e.aura.rotation.z=s*.8,e.aura.scale.setScalar(1+Math.sin(s*3)*.07+o*.12)),e.ring&&(e.ring.rotation.z=s*.6),e.heart&&e.heart.scale.setScalar(1+Math.sin(s*4)*.08+o*.15),e.shards&&e.shards.forEach((c,h)=>{c.rotation.y=s*.7+h,c.rotation.x=Math.sin(s*.9+h)*.4,c.position.y=c.position.y||0}),e.pool&&(e.pool.material.opacity=.16+Math.sin(s*2.4)*.06+o*.1),t.telegraph&&t.state==="windup"&&t.telegraph.root.visible&&(t.telegraph.root.rotation.y=t.facing)}fireEnemyBullet(t,e,n,s,r,a,o=.22){if(this.bullets.length>170)return null;const l={x:t,z:e,vx:Math.sin(n)*s,vz:Math.cos(n)*s,life:2.9,dmg:r,r:o,color:a!=null?a:16731501,t:0};return this.bullets.push(l),this.flare.emit(t,.8,e,.45,l.color,.16,1),l}updateBullets(t){var r,a,o;const e=[];for(const l of this.bullets)l.life-=t,l.x+=l.vx*t,l.z+=l.vz*t,l.t=(l.t||0)+t,l.t>.05&&(l.t=0,this.trail.emit(l.x,.7,l.z,.7,(r=l.color)!=null?r:16731501,.22)),On(l.x,l.z,this.hero.x,this.hero.z)<(l.r+En)**2&&(this.damageHero(l.dmg),this.flare.emit(l.x,.6,l.z,.7,(a=l.color)!=null?a:16734842,.24,1),l.life=0),l.life>0&&e.push(l);this.bullets=e;const n=new Re,s=Math.min(this.bullets.length,180);this.bulletMesh.count=s;for(let l=0;l<s;l++){const c=this.bullets[l];n.position.set(c.x,.72,c.z);const h=1+Math.sin(this.time*18+l)*.14;n.scale.setScalar(c.r*1.7*h),n.rotation.set(0,this.time*8+l,0),n.updateMatrix(),this.bulletMesh.setMatrixAt(l,n.matrix);const d=ll((o=c.color)!=null?o:16731501);this.bulletMesh.instanceColor.setXYZ(l,d.r*1.6,d.g*1.6,d.b*1.6)}this.bulletMesh.instanceMatrix.needsUpdate=!0,this.bulletMesh.instanceColor.needsUpdate=!0}updateGems(t){var a,o;const e=this.stats.magnet,n=[],s=new Re;let r=0;for(const l of this.gems){l.t+=t;const c=this.hero.x-l.x,h=this.hero.z-l.z,d=Math.hypot(c,h)||1;if(d<e){const f=6+(1-d/e)*26;l.x+=c/d*f*t,l.z+=h/d*f*t}if(d<.45){this.addXp(l.value),this.spark(l.x,.8,l.z,this.stats.element,2),(o=(a=this.sfx)==null?void 0:a.pickup)==null||o.call(a);continue}if(r<320){s.position.set(l.x,.34+Math.sin(l.t*4+l.x)*.06,l.z),s.rotation.set(0,l.t*2.4,0),s.scale.setScalar(l.value>=5?.17:l.value>=2?.13:.1),s.updateMatrix(),this.gemMesh.setMatrixAt(r,s.matrix);const f=l.value>=5?16765788:l.value>=2?9430783:10483164,u=ll(f);this.gemMesh.instanceColor.setXYZ(r,u.r,u.g,u.b),s.position.set(l.x,.18,l.z),s.quaternion.copy(this.camera.quaternion),s.scale.setScalar(l.value>=5?1:.7),s.updateMatrix(),this.gemGlow.setMatrixAt(r,s.matrix),this.gemGlow.instanceColor.setXYZ(r,u.r,u.g,u.b),r++}l.t<90&&n.push(l)}this.gems=n,this.gemMesh.count=r,this.gemGlow.count=r,this.gemMesh.instanceMatrix.needsUpdate=!0,this.gemGlow.instanceMatrix.needsUpdate=!0,this.gemGlow.instanceColor.needsUpdate=!0,this.gemMesh.instanceColor&&(this.gemMesh.instanceColor.needsUpdate=!0)}addXp(t){for(this.xp+=t*this.stats.xpMul;this.xp>=this.xpNeed;)this.xp-=this.xpNeed,this.level++,this.xpNeed=$d(this.level),this.pendingLevels++;this.pendingLevels>0&&!this.levelupOpen&&this.openLevelUp()}openLevelUp(){var e,n;this.levelupOpen=!0,this.paused=!0,(n=(e=this.sfx)==null?void 0:e.levelup)==null||n.call(e);const t=PM(this.levels,this.level,this.rng,3,{elementMeta:this.stats.elementMeta});this.onLevelUp(t,this.level)}takeUpgrade(t){if(t==="skillLv"?LM:Pf[t]){if(this.levels[t]=(this.levels[t]||0)+1,t==="maxhp"){const n=this.maxHp;this.stats=Ki(this.dragon,{perms:this.perms,run:{levels:this.levels}}),this.maxHp=this.stats.maxHp,this.hp=Math.min(this.maxHp,this.hp+(this.maxHp-n)+this.maxHp*.1)}else this.stats=Ki(this.dragon,{perms:this.perms,run:{levels:this.levels}}),this.maxHp=this.stats.maxHp;this.pendingLevels=Math.max(0,this.pendingLevels-1),this.levelupOpen=!1,this.pendingLevels>0?setTimeout(()=>{!this.levelupOpen&&!this.ended&&this.openLevelUp()},260):(this.paused=!1,this.last=performance.now())}}stepSkillFx(t=.2){var n;const e=Math.max(0,Math.round(t*60));for(let s=0;s<e;s++)(n=this.skillfx)==null||n.update(1/60);return this.paused=!0,!0}setSkillLevel(t){return this.levels.skillLv=jn(Math.round(Number(t)||1)-1,0,no-1),this.stats=Ki(this.dragon,{perms:this.perms,run:{levels:this.levels}}),this.maxHp=this.stats.maxHp,this.stats.skillLevel}spark(t,e,n,s,r=1){var l;const a=typeof s=="string"&&((l=Wn[s])==null?void 0:l.color)||"#ffffff",o=new Ot(a);for(let c=0;c<r;c++){const h=this.particles[this.particleCursor];this.particleCursor=(this.particleCursor+1)%this.particles.length,h.x=t+(this.rng()-.5)*.3,h.y=e+(this.rng()-.5)*.3,h.z=n+(this.rng()-.5)*.3,h.vx=(this.rng()-.5)*3.2,h.vy=this.rng()*2.4+.4,h.vz=(this.rng()-.5)*3.2,h.life=.35+this.rng()*.3,h.max=h.life,h.r=o.r,h.g=o.g,h.b=o.b,h.grav=-5}}burst(t,e,n,s,r=10){const a=new Ot(s);for(let o=0;o<r;o++){const l=this.particles[this.particleCursor];this.particleCursor=(this.particleCursor+1)%this.particles.length;const c=this.rng()*We,h=(1.5+this.rng()*5)*n;l.x=t,l.y=.5+this.rng()*.7,l.z=e,l.vx=Math.cos(c)*h,l.vy=1+this.rng()*3.5*n,l.vz=Math.sin(c)*h,l.life=.3+this.rng()*.45,l.max=l.life,l.r=a.r,l.g=a.g,l.b=a.b,l.grav=-7}}updateParticles(t){const e=this.particleGeo.attributes.position.array,n=this.particleGeo.attributes.color.array;for(let s=0;s<this.particles.length;s++){const r=this.particles[s];if(r.life>0){r.life-=t,r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t,r.vy+=r.grav*t;const a=Math.max(0,r.life/r.max);e[s*3]=r.x,e[s*3+1]=r.y,e[s*3+2]=r.z,n[s*3]=r.r*a,n[s*3+1]=r.g*a,n[s*3+2]=r.b*a,r.life<=0&&(e[s*3+1]=-999,n[s*3]=n[s*3+1]=n[s*3+2]=0)}}this.particleGeo.attributes.position.needsUpdate=!0,this.particleGeo.attributes.color.needsUpdate=!0}spawnRing(t,e,n,s,r,a=.4){this.rings.spawn(t,e,n,s,r,a)}updateRings(t){this.rings.update(t),this.boltLife>0&&(this.boltLife-=t,this.bolts.material.opacity=Math.max(0,this.boltLife/.28)*.9,this.boltLife<=0&&(this.bolts.visible=!1));for(const e of this.beams.children){if(!e.visible)continue;e.userData.life-=t;const n=Math.max(0,e.userData.life/e.userData.max);e.material.opacity=n*.9,e.scale.z=e.userData.len*(1-n*.3),e.userData.life<=0&&(e.visible=!1)}}drawBolts(t,e){let n=0;for(let s=0;s<t.length;s+=2){const r=t[s],a=t[s+1],o=4;let l=r[0],c=r[1],h=r[2];for(let d=1;d<=o;d++){const f=d/o,u=d===o?0:.45,p=Ii(r[0],a[0],f)+(this.rng()-.5)*u,v=Ii(r[1],a[1],f)+(this.rng()-.5)*u,m=Ii(r[2],a[2],f)+(this.rng()-.5)*u;for(let g=-1;g<=1;g++){const x=g*.09,y=g*.05;n+5<this.boltPos.length&&(this.boltPos[n++]=l+x,this.boltPos[n++]=c+g*.05,this.boltPos[n++]=h+y,this.boltPos[n++]=p+x,this.boltPos[n++]=v+g*.05,this.boltPos[n++]=m+y)}l=p,c=v,h=m}}for(;n<this.boltPos.length;n++)this.boltPos[n]=0;this.boltGeo.attributes.position.needsUpdate=!0,this.bolts.visible=!0,this.bolts.material.color.setHex(parseInt(this.stats.elementMeta.color.slice(1),16)),this.bolts.material.opacity=.95,this.boltLife=e;for(let s=0;s<t.length;s+=2){const r=t[s],a=t[s+1];for(let o=1;o<4;o++){const l=o/4;this.flare.emit(Ii(r[0],a[0],l),Ii(r[1],a[1],l),Ii(r[2],a[2],l),1.15,parseInt(this.stats.elementMeta.color.slice(1),16),.26,1)}}}spawnBeam(t,e,n,s,r,a=1){const o=this.beams.children.find(l=>!l.visible)||this.beams.children[0];o.visible=!0,o.position.set(t+Math.sin(n)*s*.5,1,e+Math.cos(n)*s*.5),o.rotation.set(0,n,0),o.scale.set(a,a*.9,s),o.userData={life:r,max:r,len:s},o.material.color.setHex(parseInt(this.stats.elementMeta.color.slice(1),16)),o.material.opacity=.9}addDamageNumber(t,e,n,s,r,a){this.damageNumbers.length>40&&this.damageNumbers.shift(),this.damageNumbers.push({x:t+(this.rng()-.5)*.55,z:n+(this.rng()-.5)*.42,y:e,value:s,crit:r,el:a||this.stats.element,t:0,life:r?.95:.78,vx:(this.rng()-.5)*.7,vz:(this.rng()-.5)*.3})}revive(t=3){var e,n,s;if(!this.ok)return!1;this.ended=!1,this.paused=!1,this.levelupOpen=!1,this.gameOverReason=null,this.hp=this.maxHp,this.shield=0,this.hero.invuln=Math.max(this.hero.invuln||0,t),this.hero.hurtFlash=0,this.camShake=0,this.hasteT=Math.max(this.hasteT||0,1.2);for(const r of this.enemies)r.active&&this.pushEnemy(r,this.hero.x,this.hero.z,7);for(const r of this.bosses)r.alive&&this.pushEnemy(r,this.hero.x,this.hero.z,5);for(const r of this.bullets)r.life=0;return this.strikes=[],this.telegraph.clear(),this.burst(this.hero.x,this.hero.z,2.4,16765788,22),this.burst(this.hero.x,this.hero.z,1.2,10286847,14),this.last=performance.now(),(n=(e=this.sfx)==null?void 0:e.levelup)==null||n.call(e),(s=this.onHud)==null||s.call(this,this.hudState()),!0}finish(t,e){var s,r,a,o;if(this.ended)return;this.ended=!0,this.paused=!0,this.gameOverReason=e,this.telegraph.clear();const n={win:t,time:this.time,wave:this.wave,stage:this.stage?this.stage.n:1,stageName:this.stage?this.stage.name:"",waveCount:this.stage?this.stage.waveCount:1,kills:this.kills,level:this.level,gold:this.goldEarned,gems:this.gemsEarned,dragon:this.dragon,element:this.stats.element,reason:e};t?(r=(s=this.sfx)==null?void 0:s.victory)==null||r.call(s):(o=(a=this.sfx)==null?void 0:a.defeat)==null||o.call(a),this.onEnd(n)}hudState(){const t=this.bosses.filter(e=>e.alive).map(e=>({kind:e.kind,name:e.name,hp:Math.max(0,e.hp),maxHp:e.maxHp,hpPct:Math.max(0,e.hp/e.maxHp),dist:Math.hypot(e.x-this.hero.x,e.z-this.hero.z),state:e.state})).sort((e,n)=>e.dist-n.dist);return{hp:this.hp,maxHp:this.maxHp,shield:this.shield,xp:this.xp,xpNeed:this.xpNeed,level:this.level,time:this.time,wave:this.wave,stage:this.stage?this.stage.n:1,stageName:this.stage?this.stage.name:"",stageDuration:this.stage?this.stage.duration:0,kills:this.kills,gold:this.goldEarned,gems:this.gemsEarned,enemies:this.enemies.filter(e=>e.active).length,projectiles:this.projectiles.length,gemsOnGround:this.gems.length,bosses:t,bossName:t[0]?t[0].name:null,bossHpPct:t[0]?t[0].hpPct:0,haste:this.hasteT>0?this.hasteT:0,paused:this.paused,skillName:this.stats.skillName,skillIcon:this.stats.elementMeta.icon,skillLevel:this.stats.skillLevel,skillCasts:this.skillCasts||0,skillKind:this.stats.skill.kind,skillColor:this.stats.elementMeta.color}}render(t=.016){if(!this.ok)return;const e=this.camShake;if(e>0&&(this.camShake=Math.max(0,e-t*1.6)),this.placeCamera(),e>0){const n=(this.rng()-.5)*e*1,s=(this.rng()-.5)*e*1;this.camera.position.x+=n,this.camera.position.z+=s}this.trail.update(Math.min(t,.05),this.camera),this.flare.update(Math.min(t,.05),this.camera),this.terrain.update(Math.min(t,.05),this.camera),this.renderer.render(this.scene,this.camera),this.renderOverlay(t)}renderOverlay(t){const e=this.octx;if(!e)return;const n=this.odpr||1;e.setTransform(n,0,0,n,0,0),e.clearRect(0,0,this.vw,this.vh);const s=this.camera,r=new F;if(e.textAlign="center",e.textBaseline="middle",e.lineJoin="round",this._vignette&&(e.fillStyle=this._vignette,e.fillRect(0,0,this.vw,this.vh)),this.hero&&this.hero.hurtFlash>0){const a=Math.min(1,this.hero.hurtFlash/.4);e.fillStyle=`rgba(255,40,70,${.2*a})`,e.fillRect(0,0,this.vw,this.vh)}if(this.skillFlash){const a=Math.max(0,1-this.skillFlash.t/this.skillFlash.dur),o=this.stats.elementMeta.color,l=this.vw*.5,c=this.vh*.52,h=e.createRadialGradient(l,c,0,l,c,Math.max(this.vw,this.vh)*.62);h.addColorStop(0,cl(o,0)),h.addColorStop(.62,cl(o,.045*a)),h.addColorStop(1,cl(o,.3*a*a)),e.fillStyle=h,e.fillRect(0,0,this.vw,this.vh)}for(const a of this.damageNumbers){a.t+=t;const o=a.t/a.life;if(o>=1)continue;const l=Math.pow(o,.62)*1.35;if(r.set(a.x+a.vx*o,a.y+l,a.z).project(s),r.z>1)continue;const c=(r.x*.5+.5)*this.vw,h=(-r.y*.5+.5)*this.vh;if(!Number.isFinite(c)||!Number.isFinite(h))continue;const d=o<.62?1:1-(o-.62)/.38,f=a.crit?1+.9*Math.exp(-a.t*18):1+.45*Math.exp(-a.t*22),u=(a.crit?26:17)*f*(1-o*.2),p=Number.isFinite(u)&&u>4?u:16,v=Wn[a.el]||Wn.white,m=a.crit?"#ffd35c":(v==null?void 0:v.color)||"#ffffff",g=`${a.value}`;e.globalAlpha=d,e.font=`900 ${p.toFixed(1)}px 'Pretendard', system-ui, sans-serif`,e.lineWidth=Math.max(2.2,p*.18),e.strokeStyle="rgba(8,4,18,0.95)",e.strokeText(g,c,h),a.crit&&(e.lineWidth=Math.max(1.5,p*.11),e.strokeStyle="rgba(255,190,80,0.55)",e.strokeText(g,c,h));const x=e.createLinearGradient(c,h-p*.7,c,h+p*.45);if(x.addColorStop(0,"#ffffff"),x.addColorStop(.45,a.crit?"#ffeaa6":kM(m,.6)),x.addColorStop(1,m),e.fillStyle=x,e.fillText(g,c,h),a.crit&&o<.42){const y=.85*(1-o/.42),_=p*.72*f;e.strokeStyle=`rgba(255,214,92,${y})`,e.lineWidth=2.2;for(let S=0;S<4;S++){const b=S*Math.PI/2+a.t*3.2;e.beginPath(),e.moveTo(c+Math.cos(b)*_*.55,h+Math.sin(b)*_*.45),e.lineTo(c+Math.cos(b)*_,h+Math.sin(b)*_*.85),e.stroke()}}}if(e.globalAlpha=1,this.damageNumbers=this.damageNumbers.filter(a=>a.t<a.life),this.pointer&&this.pointer.active&&!this.ended){const{ox:a,oy:o,x:l,y:c}=this.pointer,h=l-a,d=c-o,f=Math.hypot(h,d),u=62,p=Math.min(1,f/u),v=u-34,m=f?a+h/f*v*p:a,g=f?o+d/f*v*p:o,x=this.stats.elementMeta.color;if(e.beginPath(),e.arc(a,o,u+6,0,We),e.fillStyle="rgba(10,5,22,0.42)",e.fill(),e.beginPath(),e.arc(a,o,u,0,We),e.strokeStyle="rgba(190,170,255,0.55)",e.lineWidth=2.5,e.stroke(),e.beginPath(),e.arc(a,o,u-10,0,We),e.strokeStyle="rgba(150,120,255,0.16)",e.lineWidth=1.5,e.stroke(),p>.05){const _=Math.atan2(g-o,m-a);e.beginPath(),e.moveTo(a,o),e.arc(a,o,u-4,_-.28,_+.28),e.closePath(),e.fillStyle="rgba(190,160,255,0.16)",e.fill()}e.beginPath(),e.arc(m,g,27,0,We);const y=e.createRadialGradient(m-6,g-8,2,m,g,27);y.addColorStop(0,"rgba(255,255,255,0.98)"),y.addColorStop(.45,"rgba(215,195,255,0.9)"),y.addColorStop(1,x),e.fillStyle=y,e.shadowColor=x,e.shadowBlur=18,e.fill(),e.shadowBlur=0,e.strokeStyle="rgba(255,255,255,0.75)",e.lineWidth=2,e.stroke()}}}const io=new Map;function ll(i){let t=io.get(i);return t||(t=new Ot(i),io.set(i,t)),t}function FM(i){var n;const t=((n=Wn[i])==null?void 0:n.color)||"#ffffff";let e=io.get(t);return e||(e=new Ot(t),io.set(t,e)),e}const Kd=new Map;function kM(i,t){const e=`${i}|${t}`;let n=Kd.get(e);return n||(n=`#${new Ot(i).lerp(new Ot(16777215),t).getHexString()}`,Kd.set(e,n),n)}function cl(i,t){const e=parseInt(i.slice(1),16);return`rgba(${e>>16&255},${e>>8&255},${e&255},${t})`}function OM(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const zM="modulepreload",BM=function(i,t){return new URL(i,t).href},Jd={},Lf=function(t,e,n){let s=Promise.resolve();if(e&&e.length>0){let c=function(h){return Promise.all(h.map(d=>Promise.resolve(d).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));s=c(e.map(h=>{if(h=BM(h,n),h in Jd)return;Jd[h]=!0;const d=h.endsWith(".css"),f=d?'[rel="stylesheet"]':"";if(n)for(let p=a.length-1;p>=0;p--){const v=a[p];if(v.href===h&&(!d||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${f}`))return;const u=document.createElement("link");if(u.rel=d?"stylesheet":zM,d||(u.as="script"),u.crossOrigin="",u.href=h,l&&u.setAttribute("nonce",l),document.head.appendChild(u),d)return new Promise((p,v)=>{u.addEventListener("load",p),u.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return t().catch(r)})},GM={VITE_AIT_REWARDED_AD_ID:"ait.v2.live.9690959050234026"},HM="ait-ad-test-rewarded-id",VM=4e3,WM=3e4,XM=import.meta&&GM||{},$M=String(XM.VITE_AIT_REWARDED_AD_ID||"").trim()||HM;function Qd(i){try{return!!(i&&typeof i.isSupported=="function"&&i.isSupported()===!0)}catch{return!1}}function qM(){try{return typeof window!="undefined"&&window.ReactNativeWebView!=null}catch{return!1}}class YM{constructor(t=$M){this.adGroupId=t,this.sdk=null,this.loadFn=null,this.showFn=null,this.supported=!1,this.loaded=!1,this.loading=!1,this.showing=!1,this.lastError=null,this.hooks={onStart:null,onEnd:null},this._inAd=!1,this._initPromise=null,this._cleanupLoad=null,this._loadWaiters=[]}init(t={}){return this.hooks={onStart:t.onStart||null,onEnd:t.onEnd||null},this._initPromise?this._initPromise:(this._initPromise=(async()=>{var e,n;if(!qM())return this.supported=!1,!1;try{this.sdk=await Lf(()=>import("./dist-CXbuxBcb.js"),[],import.meta.url)}catch{this.sdk=null}return this.loadFn=((e=this.sdk)==null?void 0:e.loadFullScreenAd)||null,this.showFn=((n=this.sdk)==null?void 0:n.showFullScreenAd)||null,this.supported=Qd(this.loadFn)&&Qd(this.showFn),this.supported&&this.preload(),this.supported})(),this._initPromise)}ready(){return this._initPromise||this.init()}preload(){if(!(!this.supported||this.loading||this.loaded)){this.loading=!0;try{this._dropLoadListener(),this._cleanupLoad=this.loadFn({options:{adGroupId:this.adGroupId},onEvent:t=>{(t==null?void 0:t.type)==="loaded"&&(this.loaded=!0,this.loading=!1,this._flushLoadWaiters(!0))},onError:t=>{this.lastError=t,this.loading=!1,this.loaded=!1,this._flushLoadWaiters(!1)}})||null}catch(t){this.lastError=t,this.loading=!1,this.loaded=!1,this._flushLoadWaiters(!1)}}}async showRewarded(){return!this.supported&&(this._initPromise||await this.init(),!this.supported)?{status:"unsupported"}:this.showing?{status:"failed",reason:"busy"}:(this.loaded||(this.preload(),await this._waitForLoad(VM)),this.loaded?(this.showing=!0,new Promise(t=>{let e=!1,n=!1,s=null,r=0;const a=(o,l)=>{if(!e){e=!0,clearTimeout(r),this.showing=!1,this.loaded=!1;try{s==null||s()}catch{}this._notifyEnd(),this.preload(),t(l?{status:o,reason:l}:{status:o})}};this._notifyStart();try{s=this.showFn({options:{adGroupId:this.adGroupId},onEvent:o=>{switch(o==null?void 0:o.type){case"show":this._notifyStart();break;case"userEarnedReward":n=!0,clearTimeout(r),r=setTimeout(()=>a("rewarded","reward_timeout"),WM);break;case"dismissed":a(n?"rewarded":"dismissed");break;case"failedToShow":a("failed","failed_to_show");break;default:break}},onError:o=>{this.lastError=o,a("failed","error")}})||null}catch(o){this.lastError=o,a("failed","error")}})):{status:"failed",reason:"not_loaded"})}_notifyStart(){var t,e;if(!this._inAd){this._inAd=!0;try{(e=(t=this.hooks).onStart)==null||e.call(t)}catch{}}}_notifyEnd(){var t,e;if(this._inAd){this._inAd=!1;try{(e=(t=this.hooks).onEnd)==null||e.call(t)}catch{}}}_dropLoadListener(){var t;try{(t=this._cleanupLoad)==null||t.call(this)}catch{}this._cleanupLoad=null}_waitForLoad(t){return this.loaded?Promise.resolve(!0):new Promise(e=>{const n=r=>{clearTimeout(s),this._loadWaiters=this._loadWaiters.filter(a=>a!==n),e(r)},s=setTimeout(()=>n(!1),t);this._loadWaiters.push(n)})}_flushLoadWaiters(t){const e=this._loadWaiters;this._loadWaiters=[];for(const n of e)n(t)}}const Yn=new YM,ZM=52;function KM(){try{return typeof window!="undefined"&&window.ReactNativeWebView!=null}catch{return!1}}function jd(i){if(!i)return;const t=document.documentElement,e=Number(i.top)||0,n=Number(i.bottom)||0,s=Number(i.left)||0,r=Number(i.right)||0;t.style.setProperty("--safe-t",`${e}px`),t.style.setProperty("--safe-b",`${n}px`),t.style.setProperty("--safe-l",`${s}px`),t.style.setProperty("--safe-r",`${r}px`)}async function JM(){var t,e;const i=document.documentElement;if(!KM())return i.style.setProperty("--capsule-top","0px"),!1;i.classList.add("in-toss"),i.style.setProperty("--capsule-top",`${ZM}px`);try{const n=await Lf(()=>import("./dist-CXbuxBcb.js"),[],import.meta.url),s=n.SafeArea||n.SafeAreaInsets;jd((t=s==null?void 0:s.get)==null?void 0:t.call(s)),(e=s==null?void 0:s.subscribe)==null||e.call(s,{onEvent:jd})}catch{}return!0}const nr="./",ct=i=>document.querySelector(i),uo=i=>String(i).padStart(3,"0"),Os=i=>new Promise(t=>setTimeout(t,i)),hn=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),fo=i=>{const t=Math.max(0,Math.floor(i));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},Qs=i=>{const t=Math.round(i);return t>=1e6?`${(t/1e6).toFixed(1)}M`:t>=1e4?`${Math.round(t/1e3)}K`:String(t)},St=new m0,Se=new i0,D={app:ct("#app"),screens:ct("#screens"),tabbar:ct("#tabbar"),goldNum:ct("#goldNum"),gemNum:ct("#gemNum"),soundBtn:ct("#soundBtn"),heroCard:ct("#heroCard"),heroName:ct("#heroName"),heroSub:ct("#heroSub"),heroStats:ct("#heroStats"),skillName:ct("#skillName"),skillTag:ct("#skillTag"),skillDesc:ct("#skillDesc"),partBonus:ct("#partBonus"),bestTime:ct("#bestTime"),bestWave:ct("#bestWave"),bestKills:ct("#bestKills"),battleBtn:ct("#battleBtn"),ctaSub:ct("#ctaSub"),upList:ct("#upList"),upNote:ct("#upNote"),roulette:ct("#roulette"),track:ct("#track"),centerFrame:ct("#centerFrame"),hatchCue:ct("#hatchCue"),oddsLine:ct("#oddsLine"),pull1:ct("#pull1"),pull5:ct("#pull5"),adPull1:ct("#adPull1"),gachaHint:ct("#gachaHint"),recentStrip:ct("#recentStrip"),recentCount:ct("#recentCount"),dragonGrid:ct("#dragonGrid"),dragonEmpty:ct("#dragonEmpty"),dexSummary:ct("#dexSummary"),battle:ct("#battle"),arena:ct("#arena"),overlay:ct("#arena2d"),hpFill:ct("#hpFill"),hpText:ct("#hpText"),xpFill:ct("#xpFill"),lvNum:ct("#lvNum"),timer:ct("#timer"),waveChip:ct("#waveChip"),killChip:ct("#killChip"),runGold:ct("#runGold"),pauseBtn:ct("#pauseBtn"),bossGroup:ct("#bossGroup"),skillChip:ct("#skillChip"),hudSkillIcon:ct("#hudSkillIcon"),hudSkillName:ct("#hudSkillName"),hudSkillLv:ct("#hudSkillLv"),stageStrip:ct("#stageStrip"),stageTag:ct("#stageTag"),stageDesc:ct("#stageDesc"),joyHint:ct("#joyHint"),levelup:ct("#levelup"),luCards:ct("#luCards"),pauseMenu:ct("#pauseMenu"),pauseStats:ct("#pauseStats"),resumeBtn:ct("#resumeBtn"),quitBtn:ct("#quitBtn"),result:ct("#result"),resEyebrow:ct("#resEyebrow"),resTitle:ct("#resTitle"),resSub:ct("#resSub"),resTime:ct("#resTime"),resWave:ct("#resWave"),resKills:ct("#resKills"),resLevel:ct("#resLevel"),resGold:ct("#resGold"),resGem:ct("#resGem"),resNote:ct("#resNote"),againBtn:ct("#againBtn"),homeBtn:ct("#homeBtn"),reviveAdBtn:ct("#reviveAdBtn"),hatch:ct("#hatch"),hatchStage:ct("#hatchStage"),hatchStep:ct("#hatchStep"),hatchTitle:ct("#hatchTitle"),hatchSub:ct("#hatchSub"),hatchBtn:ct("#hatchBtn"),eggWrap:ct("#eggWrap"),hatchEggImg:ct("#hatchEggImg"),hatchClose:ct("#hatchClose"),revealWrap:ct("#revealWrap"),revealCard:ct("#revealCard"),nextHatch:ct("#nextHatch"),nextHatchSub:ct("#nextHatchSub"),equipNew:ct("#equipNew"),revealClose:ct("#revealClose"),detail:ct("#detail"),detailBox:ct("#detailBox"),toast:ct("#toast")};let so="home",Pr=!1,dc=[],hl=!1,j=null,Zr=!1,po=!1,_i=null,Hs=!1,uc="";const Vs=new r0({el:D.roulette,track:D.track,frame:D.centerFrame,onTick:i=>Se.tick(i)});function Kn(i,t=1800){D.toast.textContent=i,D.toast.classList.add("show"),clearTimeout(Kn._t),Kn._t=setTimeout(()=>D.toast.classList.remove("show"),t)}function Vn(){D.goldNum.textContent=Qs(St.gold),D.gemNum.textContent=Qs(St.gems)}function mo(i){so=i;for(const t of D.screens.querySelectorAll(".screen")){const e=t.dataset.screen===i;t.classList.toggle("is-on",e),t.hidden=!e,e&&(t.scrollTop=0)}for(const t of D.tabbar.querySelectorAll(".tab"))t.classList.toggle("is-on",t.dataset.tab===i);i==="home"&&Mi(),i==="upgrade"&&Wr(),i==="dex"&&as(),i==="gacha"&&(Yn.preload(),ay(),requestAnimationFrame(()=>{Vs._measure(),Vs.render(Vs.p)}),D.gachaHint.textContent=St.pending.length>0?`부화 대기 중인 알 ${St.pending.length}개 — [알 깨기]를 눌러 주세요!`:"전투에서 젬을 모아 전설의 드래곤을 노려보세요."),go()}function Wc(i){return Wn[yi(i)]||Wn.white}async function QM(i,t){if(!i||!i.getContext)return;const e=yi(t);let n=null;try{n=await D0(t,nr)}catch{n=null}i.isConnected&&S0(i,{element:e,profile:n,seed:xc(`${t.id}:${e}`)})}function Xc(i){for(const t of i.querySelectorAll("img.dc-canvas[data-dragon]")){const e=St.findDragon(t.dataset.dragon);if(!e)continue;const n=t.parentElement?t.parentElement.clientWidth:320,s=t.parentElement?t.parentElement.querySelector("canvas.dc-aura"):null;QM(s,e);const r=Math.round(Math.min(560,Math.max(300,n*Math.min(2,window.devicePixelRatio||1))));I0(e,nr,r).then(a=>{!a||!t.isConnected||(t.onload=()=>t.classList.add("ready"),t.src=a,t.complete&&t.naturalWidth&&t.classList.add("ready"))}).catch(()=>{})}}function jM(i){return`<img class="dc-canvas" data-dragon="${i.id}" alt="" draggable="false" decoding="async" />
    <canvas class="dc-aura" data-aura="${yi(i)}" aria-hidden="true"></canvas>`}function ty(i,t=["wings","body","eyes","horns","acc","bg"]){return t.map(e=>{const n=pc(i,nr).find(r=>r.layer===e);if(!n)return"";const s=Fi[n.rarity].color;return`<li class="dc-trait" title="${hn(n.layerKo)} · ${hn(n.part.name)} (${Fi[n.rarity].label})">
        <span class="k">${hn(n.layerKo)}</span>
        <span class="v">${hn(n.part.name)}</span>
        <span class="dot" style="--c:${s}"></span>
      </li>`}).join("")}function $c(i,{isNew:t=!1,showTraits:e=!0}={}){const n=mc(i),s=Wc(i),r=ns[i.egg];return`<article class="dc" data-rarity="${i.rarity}" style="--rar:${n.color}">
    <div class="dc-art">
      ${jM(i)}
      ${t?'<span class="dc-ribbon">NEW</span>':""}
      <div class="dc-badges">
        <span class="dc-badge">${n.label}</span>
        <span class="dc-badge ghost">${s.icon} ${s.ko}</span>
      </div>
      <div class="dc-shine"></div>
    </div>
    <div class="dc-meta">
      <div>
        <h3 class="dc-name">${hn(Xs(i))}</h3>
        <p class="dc-origin">🥚 ${hn(r.name)} · 친화 ${Math.round((i.affinity||1)*100)}%</p>
      </div>
      <span class="dc-serial">#${uo(i.serial)}</span>
    </div>
    ${e?`<ul class="dc-traits">${ty(i)}</ul>`:""}
  </article>`}const ey=[["atk","ATK","공격력"],["spd","SPD","공격속도"],["hp","HP","체력"],["crit","CRIT","치명타"],["mov","MOV","이동"],["mag","MAG","자석"]];function If(i){const t=[Math.round(i.atk),`${i.aspd.toFixed(2)}/s`,Qs(i.maxHp),`${Math.round(i.crit*100)}%`,i.speed.toFixed(1),`${i.magnet.toFixed(1)}m`];return ey.map(([e,n,s],r)=>`<li class="${r<4?"big":"small"}"><i class="sic sic-${e}">${n}</i><span>${s}</span><b>${t[r]}</b></li>`).join("")}function Mi(){const i=St.activeDragon();if(!i)return;const t=Ki(i,{perms:St.perms}),e=mc(i),n=Wc(i);js(D.heroCard),D.heroCard.innerHTML=$c(i,{showTraits:!1}),Xc(D.heroCard),D.heroName.textContent=Xs(i),D.heroSub.innerHTML=`<span class="pill" style="--c:${e.color}">${e.label}</span>
    <span class="pill ghost">${n.icon} ${n.ko}</span>
    <span class="serial">#${uo(i.serial)}</span>`,D.heroStats.innerHTML=If(t),D.skillName.textContent=n.skillName,D.skillTag.textContent=`${n.ko} 속성`,D.skillDesc.textContent=n.skillDesc,D.partBonus.innerHTML=mu(i).map(s=>`<li><span class="bk">${hn(s.slotKo)}</span>
        <span class="bv">${hn(s.name)}</span>
        <span class="bp">+${s.pct}% ${s.label}</span></li>`).join(""),D.bestTime.textContent=fo(St.best.time),D.bestWave.textContent=String(St.best.wave),D.bestKills.textContent=Qs(St.best.kills),Vr(),Hr()}function Hr(){const i=In(St.progress.selected),t=D.battleBtn.querySelector(".cta-main");t&&(t.textContent=`스테이지 ${i.n} 출격`);const e=i.bossCycleLabel?` · ${i.bossCycleLabel}`:"";D.ctaSub.textContent=`${i.name} · 보스 ${i.bossPlan.length} · ${i.duration}초 생존${e}`}function ny(i){return(Hc[i]||i).replace(/^사막 /,"")}function Vr(){const i=St.progress.cleared,t=St.progress.selected,e=Math.max(1,i+1),n=Math.min(Gc,Math.max(12,e+4));D.stageTag.textContent=`${i} / ∞`,D.stageStrip.innerHTML=Array.from({length:n},(o,l)=>{const c=l+1,h=In(c),d=St.stageUnlocked(c),f=St.stageCleared(c),u=c===t,p=h.bossCycleLabel?`×${String(Number(h.bossScale.toFixed(3)))}`:"👑";return`<button type="button" role="option" aria-selected="${u}" data-stage="${c}"
      class="stage${u?" is-on":""}${f?" is-done":""}${d?"":" is-locked"}"
      ${d?"":"disabled"} title="S${c} ${hn(h.name)} · ${hn(h.bossNames.join(" / "))}${h.bossCycleLabel?" · "+hn(h.bossCycleLabel):""}">
      <span class="stage-no">${c}</span>
      <span class="stage-name">${hn(ny(h.bossKind))}</span>
      <span class="stage-boss${h.bossCycleLabel?" is-cycle":""}">${f?"✓":d?p:"🔒"}</span>
    </button>`}).join("");const s=In(t);D.stageDesc.textContent=`S${t} ${s.name} · ${s.theme.ko} · 보스 ${s.bossNames.join(" / ")}${s.bossCycleLabel?` · ${s.bossCycleLabel}`:""}`;const r=Math.max(0,t-1),a=62;D.stageStrip.clientWidth>0&&(D.stageStrip.scrollLeft=Math.max(0,r*a-D.stageStrip.clientWidth/2+a/2))}function Wr(){D.upList.innerHTML=gc.map(i=>{const t=St.permLevel(i.id),e=t>=i.max,n=St.permNextCost(i.id),s=!e&&St.gold>=n;return`<li class="up${e?" maxed":""}" data-id="${i.id}">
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
        ${e?"MAX":`💰 ${Qs(n)}`}
      </button>
    </li>`}).join(""),D.upNote.textContent=`보유 골드 💰 ${Qs(St.gold)} · 골드는 전투에서 획득합니다.`}function go(){const i=St.pending.length;D.hatchCue.hidden=i===0,i>0&&(D.hatchCue.querySelector(".hc-text").textContent=i>1?`${i}개 부화`:"알 깨기!")}function iy(){if(dc.length){const i=dc.shift();if(ns[i])return ns[i]}return iu()}function sy(i){const t=i===1?100:450,e=i===1?900:4e3;return St.gems>=t?(St.spend(0,t),!0):St.gold>=e?(St.spend(e,0),!0):(Kn(`젬이 부족해요 · 💎 ${t} 또는 💰 ${e.toLocaleString()} 필요`),!1)}async function xo(i=1,{free:t=!1}={}){if(Pr||!t&&!sy(i))return null;Pr=!0,Vn(),Se.unlock(),D.pull1.disabled=!0,D.pull5.disabled=!0,D.adPull1&&(D.adPull1.disabled=!0),D.gachaHint.textContent=t?"무료 알이 굴러가는 중…":"알이 굴러가는 중…";const e=[];for(let s=0;s<i;s++)e.push(iy());const n=[];for(let s=0;s<i;s++){const r=i===1?3600:s===0?2200:760,a=i===1?dl(30,34):s===0?dl(22,25):dl(5,7);await Vs.spinTo(e[s].id,{duration:r,distance:a});const o=Fi[e[s].rarity];Vs.setFrameColor(o.color,o.glow),Se.reveal(o.rank),St.pulls++,St.addPending(e[s].id),n.push(e[s].id),s<i-1&&await Os(280)}return St.save(),Pr=!1,D.pull1.disabled=!1,D.pull5.disabled=!1,D.adPull1&&(D.adPull1.disabled=!1),go(),D.gachaHint.textContent=St.pending.length>0?`알 ${St.pending.length}개가 부화를 기다려요 — [알 깨기]를 눌러 주세요!`:"한 번 더 돌려볼까요?",St.pending.length&&qc(),n}function dl(i,t){return i+Math.random()*(t-i)}function tu(){const i=!!Yn.supported;D.app.classList.toggle("has-ads",i),D.adPull1&&(D.adPull1.hidden=!i,D.adPull1.disabled=!1)}function Df(i,t){return i.status==="unsupported"?"지금은 광고를 볼 수 없어요":i.status==="failed"?"광고를 불러오지 못했어요 · 잠시 후 다시 시도해 주세요":`광고를 끝까지 봐야 ${t} 받을 수 있어요`}async function Nf(){if(Pr||Hs)return;Hs=!0,D.adPull1&&(D.adPull1.disabled=!0);const i=await Yn.showRewarded();if(D.adPull1&&(D.adPull1.disabled=!1),Hs=!1,i.status!=="rewarded"){Kn(Df(i,"무료 뽑기를"),2200);return}await xo(1,{free:!0})}function qc(){if(!St.pending.length)return;const i=St.pending[0],t=ns[i.egg];D.hatchEggImg.src=t.img,D.hatchEggImg.alt=t.name,D.hatch.classList.add("open"),D.hatch.setAttribute("aria-hidden","false"),Yc(),Zc(),Se.click()}function vo(){js(D.revealCard),uu(6),D.hatch.classList.remove("open"),D.hatch.setAttribute("aria-hidden","true"),Yc(),go(),so==="home"&&Mi(),so==="dex"&&as()}function Yc(){js(D.revealCard),D.hatchStage.hidden=!1,D.revealWrap.hidden=!0,D.revealCard.innerHTML="",D.eggWrap.classList.remove("shake","cracking","bursting"),D.eggWrap.style.opacity="",D.hatchBtn.hidden=!1,D.hatchBtn.disabled=!1,D.hatchTitle.textContent="알이 흔들리고 있어요…",D.hatchSub.textContent="톡톡 두드리면 곧 부화해요"}function Zc(){const i=St.pending.length;D.hatchStep.textContent=i?`부화 대기 ${i}개`:"";const t=i>0&&!D.revealWrap.hidden;D.nextHatch.hidden=!t,t&&(D.nextHatchSub.textContent=`${i}개 남음`)}async function Kr(){if(hl)return null;const i=St.pending[0];if(!i)return null;const t=ns[i.egg];if(hl=!0,D.hatchBtn.disabled=!0,D.hatchTitle.textContent="흔들… 흔들…",D.hatchSub.textContent="금이 가고 있어요!",D.eggWrap.classList.remove("cracking","bursting"),D.eggWrap.classList.add("shake"),Se.crack(.35),await Os(180),Se.crack(.55),await Os(190),D.eggWrap.classList.remove("shake"),D.eggWrap.classList.add("cracking"),Se.crack(1),navigator.vibrate)try{navigator.vibrate([10,30,14])}catch{}await Os(420),D.eggWrap.classList.add("bursting"),D.hatchTitle.textContent="쩍—!";const e=fc(t.id),n=St.addDragon(e);return St.takePending(0),St.save(),Vn(),await E0(n,nr).catch(()=>{}),Se.burst(pl(n.rarity)),await Os(200),ry(n),hl=!1,D.hatchBtn.disabled=!1,n}function ry(i){const t=mc(i);js(D.revealCard),D.hatchStage.hidden=!0,D.revealWrap.hidden=!1,D.revealCard.innerHTML=$c(i,{isNew:!0}),Xc(D.revealCard);const e=D.revealCard.querySelector(".dc");requestAnimationFrame(()=>e&&e.classList.add("pop")),Se.reveal(Math.max(1,t.rank)),D.equipNew.dataset.id=i.id,D.equipNew.classList.toggle("is-equipped",St.activeId===i.id),Zc()}function Kc(i){const t=St.setActive(i);return t?(Vn(),Se.click(),t):null}function ay(){const i=St.dragons.slice(0,4);if(D.recentCount.textContent=`${St.dragons.length}마리`,!i.length){D.recentStrip.innerHTML='<p class="recent-empty">아직 부화한 드래곤이 없어요</p>';return}D.recentStrip.innerHTML=i.map(n=>`<button class="recent-item" type="button" data-id="${n.id}" style="--rar:${Fi[n.rarity].color}" aria-label="${hn(Xs(n))} 상세">
        <img alt="" data-thumb="${n.id}" src="${fu}" />
        <span>#${uo(n.serial)}</span>
      </button>`).join(""),D.recentStrip.querySelectorAll(".recent-item").forEach(n=>{const s=n.dataset.id;n.addEventListener("click",()=>Jc(s))});const t=new Map(i.map(n=>[n.id,n]));let e=Promise.resolve();for(const n of D.recentStrip.querySelectorAll("img[data-thumb]")){const s=t.get(n.dataset.thumb);s&&(e=e.then(()=>pu(s,nr,200)).then(r=>{r&&n.isConnected&&(n.src=r)}).catch(()=>{}))}}function as(){const i=St.dragons;D.dragonEmpty.hidden=i.length>0,D.dexSummary.textContent=`부화 ${i.length}마리 · 6파츠 조합 · 80% 속성 친화`,D.dragonGrid.innerHTML=i.slice(0,48).map(s=>{const r=Fi[s.rarity],a=s.id===St.activeId;return`<button class="dg${a?" is-active":""}" type="button" data-id="${s.id}" data-rarity="${s.rarity}" style="--rar:${r.color}"
        aria-label="${hn(Xs(s))} #${s.serial} 상세 보기">
        <span class="dg-art"><img alt="" draggable="false" data-thumb="${s.id}" src="${fu}" /></span>
        <span class="dg-name">${hn(Xs(s))}</span>
        <span class="dg-sub"><i>#${uo(s.serial)}</i><span>${r.label}</span></span>
        ${a?'<span class="dg-active">출격 중</span>':""}
      </button>`}).join("");const t=new Map(i.map(s=>[s.id,s])),e=[...D.dragonGrid.querySelectorAll("img[data-thumb]")];let n=Promise.resolve();for(const s of e){const r=t.get(s.dataset.thumb);r&&(n=n.then(()=>pu(r,nr,220)).then(a=>{a&&s.isConnected&&(s.src=a)}).catch(()=>{}))}}function Jc(i){const t=St.findDragon(i);if(!t)return;const e=Ki(t,{perms:St.perms}),n=Wc(t),s=St.activeId===t.id;js(D.detailBox),D.detailBox.innerHTML=`
    ${$c(t)}
    <div class="detail-stats">
      ${If(e)}
    </div>
    <div class="panel detail-skill">
      <div class="panel-head"><h3>⚡ ${n.skillName}</h3><span class="panel-tag">${n.ko}</span></div>
      <p class="skill-desc">${n.basicDesc} ${n.skillDesc}</p>
    </div>
    <button class="btn btn-primary" type="button" id="detailEquip" ${s?"disabled":""}>
      <span class="btn-label">${s?"출격 중인 드래곤":"출격 드래곤으로 설정"}</span>
    </button>
    <button class="btn btn-ghost wide" type="button" id="detailClose"><span class="btn-label">닫기</span></button>`,Xc(D.detailBox),D.detail.classList.add("open"),D.detail.setAttribute("aria-hidden","false"),D.detailBox.querySelector("#detailClose").addEventListener("click",Xr);const r=D.detailBox.querySelector("#detailEquip");r&&!s&&r.addEventListener("click",()=>{Kc(t.id),Xr(),as(),Mi(),Kn(`${Xs(t)} 출격 준비 완료!`)})}function Xr(){js(D.detailBox),D.detail.classList.remove("open"),D.detail.setAttribute("aria-hidden","true")}function oy(){const i=St.activeDragon();if(!i)return null;if(j&&j.dragon&&j.dragon.id===i.id)return j;if(j){j.dispose(),j=null;const t=D.arena,e=document.createElement("canvas");e.id="arena",e.className="arena-canvas",t.replaceWith(e),D.arena=e}return j=new UM(D.arena,D.overlay,{dragon:i,meta:St,sfx:Se,perms:St.perms,stage:In(St.progress.selected),onHud:jc,onLevelUp:ly,onEnd:hy,onEvent:cy}),j.ok?j:(Kn("이 브라우저에서 3D를 시작할 수 없어요 (WebGL 필요)"),null)}function Qc(){var t;Yn.preload(),po=!1;const i=oy();i&&(i.setStage(In(St.progress.selected)),mo("home"),D.battle.hidden=!1,D.battle.setAttribute("aria-hidden","false"),document.body.classList.add("in-battle"),D.joyHint.classList.add("show"),setTimeout(()=>D.joyHint.classList.remove("show"),2600),D.bossGroup.hidden=!0,D.bossGroup.innerHTML="",uc="",jc(i.hudState()),i.start(),Zr=!0,D.luCards.innerHTML="",D.levelup.classList.remove("open"),D.pauseMenu.classList.remove("open"),D.result.classList.remove("open"),requestAnimationFrame(()=>i.resize()),Se.unlock(),(t=Se.battleStart)==null||t.call(Se))}function Uf(){Zr=!1,D.battle.hidden=!0,D.battle.setAttribute("aria-hidden","true"),document.body.classList.remove("in-battle"),D.levelup.classList.remove("open"),D.pauseMenu.classList.remove("open"),D.result.classList.remove("open"),j&&(j.paused=!0,j.stop())}let eu=-1;function jc(i){if(!i)return;const t=Math.max(0,Math.min(1,i.hp/Math.max(1,i.maxHp)));D.hpFill.style.width=`${t*100}%`,D.hpFill.classList.toggle("low",t<.3);const e=Math.ceil(Math.min(i.hp,i.maxHp));D.hpText.textContent=i.shield>0?`${e} / ${i.maxHp}  +${Math.ceil(i.shield)}`:`${e} / ${i.maxHp}`,D.xpFill.style.width=`${Math.min(100,i.xp/Math.max(1,i.xpNeed)*100)}%`,D.lvNum.textContent=String(i.level),D.timer.textContent=fo(i.time),D.waveChip.textContent=`S${i.stage} · 웨이브 ${i.wave}`,D.killChip.textContent=`☠ ${i.kills}`,D.runGold.textContent=`💰 ${i.gold}  💎 ${i.gems}`,D.skillChip&&i.skillName&&(D.skillChip.style.setProperty("--el",i.skillColor||"#ffd35c"),D.hudSkillIcon&&(D.hudSkillIcon.textContent=i.skillIcon||"✨"),D.hudSkillName&&(D.hudSkillName.textContent=i.skillName),D.hudSkillLv&&(D.hudSkillLv.textContent=`Lv.${i.skillLevel||1}`),i.skillCasts!==void 0&&i.skillCasts!==eu&&(eu=i.skillCasts,D.skillChip.classList.remove("cast"),D.skillChip.offsetWidth,D.skillChip.classList.add("cast")));const n=i.bosses&&i.bosses.length>0,s=n?i.bosses.map(r=>`${r.kind}:${r.name}`).join("|"):"";if(s!==uc&&(uc=s,D.bossGroup.hidden=!n,D.bossGroup.classList.toggle("multi",n&&i.bosses.length>1),D.bossGroup.innerHTML=n?i.bosses.map(r=>`<div class="bossbar" data-kind="${r.kind}">
              <span>${hn(r.name)}</span>
              <div class="bossbar-track"><i style="width:${Math.max(0,r.hpPct*100)}%"></i></div>
            </div>`).join(""):""),n){const r=D.bossGroup.querySelectorAll(".bossbar");i.bosses.forEach((a,o)=>{const l=r[o]&&r[o].querySelector(".bossbar-track i");l&&(l.style.width=`${Math.max(0,a.hpPct*100)}%`)})}}function ly(i,t){D.levelup.classList.add("open"),D.levelup.setAttribute("aria-hidden","false"),D.luCards.innerHTML=i.map((n,s)=>`<button class="lucard tier-${n.tier}" type="button" data-id="${n.id}" style="--i:${s}${n.color?`;--el:${n.color}`:""}">
        <span class="lu-icon">${n.icon}</span>
        <span class="lu-card-title">${n.title}</span>
        <span class="lu-card-desc">${n.desc}</span>
        <span class="lu-lv">${n.lvLabel||(n.id==="evolve"?"각성":`Lv ${((j==null?void 0:j.levels[n.id])||0)+1}/${n.max}`)}</span>
      </button>`).join("");const e=D.levelup.querySelector(".lu-sub");e&&(e.textContent=`일시정지 · Lv.${t} · 3장 중 1장을 고르세요`)}function Ff(i){j&&(D.levelup.classList.remove("open"),D.levelup.setAttribute("aria-hidden","true"),j.takeUpgrade(i),Se.click(),j.pendingLevels>0)}function cy(i,t){i==="bossSpawn"&&Kn(`⚠️ ${(t==null?void 0:t.name)||"보스"} 등장!`,2200)}function hy(i){Yn.preload();const t=!i.win&&i.reason==="hp"&&!po&&!!Yn.supported;D.levelup.classList.remove("open"),D.pauseMenu.classList.remove("open"),t?_i=i:(_i=null,kf(i)),D.reviveAdBtn&&(D.reviveAdBtn.hidden=!t),dy(i),D.result.classList.add("open"),D.result.setAttribute("aria-hidden","false")}function kf(i){if(!i||i.claimed)return;i.claimed=!0;const t=In(i.stage||1),e=i.win&&!St.stageCleared(i.stage||1);i.goldReward=Math.round((i.gold+i.time*2)*t.goldMul),i.gemReward=Math.round((i.gems+8+i.kills/25+(i.win?45:0)+(i.wave-1)*2)*t.gemMul+(e?t.firstClearGems:0)),St.addGold(i.goldReward),St.addGems(i.gemReward),St.recordRun({time:i.time,wave:i.wave,kills:i.kills,level:i.level,win:i.win}),i.win&&(i.unlocked=St.completeStage(i.stage||1),i.firstClear=e),St.save(),Vn(),Vr(),Hr()}function Of(){_i&&(kf(_i),_i=null)}function dy(i){const t=i.stage||1,e=In(t);D.resEyebrow.textContent=i.win?`STAGE ${t} CLEAR`:`STAGE ${t} FAILED`,D.resEyebrow.className=`res-eyebrow ${i.win?"win":""}`,D.resTitle.textContent=i.win?`${e.name} 정리 완료!`:"쓰러졌습니다",D.resSub.textContent=i.win?i.unlocked?`스테이지 ${i.unlocked} 해금! 바로 다음 전장에 도전할 수 있어요.`:"이미 정리한 전장입니다 · 더 높은 스테이지에 도전해 보세요.":i.reason==="quit"?"전장에서 후퇴했습니다.":"더 강해져서 다시 도전해 보세요.",D.resTime.textContent=fo(i.time),D.resWave.textContent=`${i.wave}/${i.waveCount||i.wave}`,D.resKills.textContent=String(i.kills),D.resLevel.textContent=String(i.level),D.resGold.textContent=i.claimed?`+${i.goldReward}`:"—",D.resGem.textContent=i.claimed?`+${i.gemReward}`:"—",D.resNote.textContent=i.claimed?`전투 골드 ${i.gold} + 생존 보너스${i.firstClear?" + 첫 클리어 젬 보너스":""} · 다음 판 영구 강화에 쓰세요`:"광고를 끝까지 보면 그 자리에서 부활해 이번 판을 이어갈 수 있어요"}async function uy(){if(!_i||Hs)return;Hs=!0,D.reviveAdBtn&&(D.reviveAdBtn.disabled=!0);const i=await Yn.showRewarded();if(D.reviveAdBtn&&(D.reviveAdBtn.disabled=!1),Hs=!1,i.status!=="rewarded"){Kn(Df(i,"부활을"),2200);return}zf()}function zf(){var i;return!_i||(_i=null,po=!0,D.reviveAdBtn&&(D.reviveAdBtn.hidden=!0),D.result.classList.remove("open"),D.result.setAttribute("aria-hidden","true"),!j||!j.revive())?!1:(Zr=!0,jc(j.hudState()),Kn("부활했습니다! 잠시 무적이에요",2400),(i=Se.levelup)==null||i.call(Se),!0)}D.tabbar.addEventListener("click",i=>{const t=i.target.closest(".tab");t&&mo(t.dataset.tab)});D.soundBtn.addEventListener("click",()=>{Se.unlock();const i=Se.toggle();D.soundBtn.setAttribute("aria-pressed",String(i)),D.soundBtn.setAttribute("aria-label",i?"소리 끄기":"소리 켜기"),D.app.classList.toggle("muted",!i),i&&Se.click()});D.battleBtn.addEventListener("click",Qc);D.stageStrip.addEventListener("click",i=>{const t=i.target.closest(".stage");if(!t||t.disabled)return;const e=Number(t.dataset.stage);St.selectStage(e)&&(Se.click(),Vr(),Hr())});D.upList.addEventListener("click",i=>{var s;const t=i.target.closest("[data-buy]");if(!t)return;const e=t.dataset.buy,n=St.permNextCost(e);if(Number.isFinite(n)){if(St.gold<n){Kn("골드가 부족해요 · 전투에서 골드를 모아보세요");return}St.buyPerm(e)&&((s=Se.upgrade)==null||s.call(Se),Vn(),Wr(),Mi())}});D.pull1.addEventListener("click",()=>xo(1));D.pull5.addEventListener("click",()=>xo(5));D.adPull1&&D.adPull1.addEventListener("click",Nf);D.reviveAdBtn&&D.reviveAdBtn.addEventListener("click",uy);D.hatchCue.addEventListener("click",qc);D.dragonGrid.addEventListener("click",i=>{const t=i.target.closest(".dg");t&&Jc(t.dataset.id)});D.detail.addEventListener("click",i=>{i.target===D.detail&&Xr()});D.hatchClose.addEventListener("click",vo);D.hatchBtn.addEventListener("click",Kr);D.eggWrap.addEventListener("click",Kr);D.eggWrap.addEventListener("keydown",i=>{(i.key==="Enter"||i.key===" ")&&(i.preventDefault(),Kr())});D.nextHatch.addEventListener("click",async()=>{Yc(),Zc(),await Os(60),Kr()});D.equipNew.addEventListener("click",()=>{const i=D.equipNew.dataset.id;i&&(Kc(i),Kn("출격 드래곤을 교체했어요!"),D.equipNew.classList.add("is-equipped"),D.equipNew.querySelector(".btn-label").textContent="출격 중",Mi(),as())});D.revealClose.addEventListener("click",vo);D.pauseBtn.addEventListener("click",()=>{if(!j||!Zr||j.ended)return;j.paused=!0;const i=j.hudState();D.pauseStats.innerHTML=`<span>⏱ ${fo(i.time)}</span><span>🌊 웨이브 ${i.wave}</span><span>☠ ${i.kills}</span><span>Lv.${i.level}</span>`,D.pauseMenu.classList.add("open")});D.resumeBtn.addEventListener("click",()=>{D.pauseMenu.classList.remove("open"),j&&(j.paused=!1,j.last=performance.now())});D.quitBtn.addEventListener("click",()=>{D.pauseMenu.classList.remove("open"),j&&!j.ended&&j.finish(!1,"quit")});D.againBtn.addEventListener("click",()=>{Of(),D.result.classList.remove("open"),Qc()});D.homeBtn.addEventListener("click",()=>{Of(),D.result.classList.remove("open"),Uf(),mo("home"),Mi()});D.luCards.addEventListener("click",i=>{const t=i.target.closest(".lucard");t&&Ff(t.dataset.id)});document.addEventListener("keydown",i=>{if(i.key==="Escape"){if(D.detail.classList.contains("open"))return Xr();if(D.hatch.classList.contains("open"))return vo();if(D.pauseMenu.classList.contains("open")&&j&&!j.ended){D.pauseMenu.classList.remove("open"),j.paused=!1;return}Zr&&j&&!j.ended&&(j.paused=!0,D.pauseMenu.classList.add("open"))}});const Bf=()=>{try{Se.unlock()}catch{}window.removeEventListener("pointerdown",Bf)};window.addEventListener("pointerdown",Bf,{once:!0});D.oddsLine.textContent=`8종의 알 · ${n0()}`;D.soundBtn.setAttribute("aria-pressed",String(Se.enabled));D.app.classList.toggle("muted",!Se.enabled);Vs.setFrameColor("#ff4dd2","rgba(255,77,210,.7)");Mi();Wr();as();Vn();go();JM();Yn.init({onStart:()=>Se.pauseForAd(),onEnd:()=>Se.resumeFromAd()}).then(()=>tu()).catch(()=>tu());const fy=Promise.all(es.map(i=>new Promise(t=>{const e=new Image;e.onload=t,e.onerror=t,e.src=i.img})));function py(){if(!j)return null;const i=j.hudState();return{...i,enemyCount:i.enemies,projectileCount:i.projectiles,gemCount:i.gemsOnGround,levelupOpen:j.levelupOpen,pendingLevels:j.pendingLevels,ended:j.ended,paused:j.paused,levels:{...j.levels},stats:{atk:j.stats.atk,aspd:j.stats.aspd,maxHp:j.stats.maxHp,crit:j.stats.crit,element:j.stats.element,skillLevel:j.stats.skillLevel,skillMult:j.stats.skillMult,skillRadius:j.stats.skillRadius,skillCd:j.stats.skillCd},skillCasts:j.skillCasts||0,ok:j.ok}}window.__dragonSurvivor={ready:!1,meta:St,ads:Yn,get arena(){return j},state:()=>({tab:so,gold:St.gold,gems:St.gems,busy:Pr,activeId:St.activeId,dragons:St.dragons.length,pending:St.pending.length,hatchOpen:D.hatch.classList.contains("open"),detailOpen:D.detail.classList.contains("open"),battleOpen:!D.battle.hidden,battle:py(),perms:{...St.perms},best:{...St.best},stage:St.progress.selected,progress:{...St.progress},stages:Gc,infinite:!0,levels:j?{...j.levels}:{},elapsed:j?j.time:0,ads:{supported:!!Yn.supported,groupId:Yn.adGroupId,reviveOffered:!!_i,reviveUsed:po,reviveVisible:!!(D.reviveAdBtn&&!D.reviveAdBtn.hidden),freePullVisible:!!(D.adPull1&&!D.adPull1.hidden)}}),startBattle:Qc,leaveBattle:Uf,setTab:mo,pull:xo,queue:i=>{dc=[...i]},openHatch:qc,hatchCurrent:Kr,closeHatch:vo,equipDragon:Kc,openDetail:Jc,closeDetail:Xr,buyUpgrade:i=>{const t=St.buyPerm(i);return t&&(Vn(),Wr(),Mi()),t},pickLevelUp:Ff,dev:{setTossFrame:i=>{const t=document.documentElement;return t.classList.toggle("in-toss",!!i),t.style.setProperty("--capsule-top",i?"52px":"0px"),!0},setTimeScale:i=>{j&&(j.timeScale=i)},setTime:i=>{j&&(j.time=i)},spawnEnemyAt:(i,t,e)=>{if(!j)return null;const n=j.spawnEnemy(i);return n&&(n.x=j.hero.x+(t||2),n.z=j.hero.z+(e||0)),!!n},hatch:i=>{const t=St.addDragon(fc(i||"white"));return Vn(),as(),t.id},spawnBoss:(i,t,e)=>j?(j.spawnBoss(i||"goblin-king",t===void 0?{}:{x:t,z:e}),!0):!1,bossInfo:()=>j?j.bosses.map(i=>({kind:i.kind,name:i.name,hp:i.hp,maxHp:i.maxHp,x:i.x,z:i.z,state:i.state,move:i.move?i.move.id:null,pose:i.pose,alive:i.alive})):[],forceBossMove:i=>{if(!j)return!1;const t=j.bosses.find(e=>e.alive);return t?(t.cds={},j.startBossMove(t,1,i),t.move?t.move.id:null):!1},forceBossMoveAll:i=>{if(!j)return!1;for(const t of j.bosses)t.alive&&(t.cds={},j.startBossMove(t,1,i));return!0},selectStage:i=>{const t=St.selectStage(i);return t&&(Vr(),Hr()),t},clearStage:i=>{const t=St.completeStage(i);return Vr(),Hr(),t},stageInfo:i=>{const t=In(i||St.progress.selected);return{n:t.n,name:t.name,theme:t.theme.ko,duration:t.duration,waveCount:t.waveCount,bossTimes:t.bossTimes,bossKinds:t.bossPlan.map(e=>e.kind),bossKind:t.bossKind,bossCycle:t.bossCycle,bossScale:t.bossScale,bossCycleLabel:t.bossCycleLabel,bossHpMul:t.bossHpMul,pool:t.pool.map(([e,n])=>[e,Math.round(n*100)/100]),maxEnemies:t.maxEnemies,batch:t.batch,hpMul:t.hpMul,dmgMul:t.dmgMul,bossDmgMul:t.bossDmgMul,goldMul:t.goldMul}},bossCatalog:()=>eo.map((i,t)=>({index:t,kind:i,name:Hc[i],moves:Cf(i).map(e=>({id:e.id,name:e.name,effect:e.effect,shape:e.shape}))})),spawnBossScaled:(i,t,e,n)=>j?(j.spawnBoss(i,{x:e,z:n,scaleMul:t}),!0):!1,hazardInfo:()=>j?{zones:j.zones.length,shockwaves:j.shockwaves.length,lasers:j.lasers.length,pulls:j.pulls.length,chains:j.chains.length,strikes:j.strikes.length,bullets:j.bullets.length}:null,seamStats:()=>{if(!j)return null;const i=j.terrain.floor.material,e=i.map.image,n=e.width,s=e.height,r=document.createElement("canvas");r.width=n,r.height=s;const a=r.getContext("2d");a.drawImage(e,0,0);const o=a.getImageData(0,0,n,s).data,l=(d,f)=>{let u=0;for(let p=0;p<s;p++){const v=(p*n+d)*4,m=(p*n+f)*4;u+=Math.abs(o[v]-o[m])+Math.abs(o[v+1]-o[m+1])+Math.abs(o[v+2]-o[m+2])}return u/(s*3)},c=i.normalMap;let h=null;if(c&&c.image&&c.image.data){const d=c.image.width,f=c.image.data,u=(p,v)=>{let m=0;for(let g=0;g<d;g++){const x=(g*d+p)*4,y=(g*d+v)*4;m+=Math.abs(f[x]-f[y])+Math.abs(f[x+1]-f[y+1])}return m/(d*2)};h={edge:u(0,d-1),inner:u(d>>1,(d>>1)+1)}}return{width:n,edge:l(0,n-1),inner:l(n>>1,(n>>1)+1),rowEdge:(()=>{let d=0;for(let f=0;f<n;f++){const u=f*4,p=((s-1)*n+f)*4;d+=Math.abs(o[u]-o[p])+Math.abs(o[u+1]-o[p+1])+Math.abs(o[u+2]-o[p+2])}return d/(n*3)})(),normal:h}},damageHero:i=>{j&&j.damageHero(i)},setHp:i=>{j&&(j.hp=i)},grantXp:i=>{j&&j.addXp(i)},killBoss:i=>{if(!j)return!1;const t=i?j.bosses.filter(e=>e.kind===i):[...j.bosses];for(const e of t)j.hitEnemy(e,1e12,{});return!0},castSkillNow:()=>j?(j.castSkill(),!0):!1,setSkillLevel:i=>j?j.setSkillLevel(i):0,stepSkillFx:i=>j?j.stepSkillFx(i):!1,resumeBattle:()=>(j&&(j.paused=!1,j.last=performance.now()),!0),skillFx:()=>j!=null&&j.skillfx?j.skillfx.info():null,skillInfo:()=>j?{name:j.stats.skillName,kind:j.stats.skill.kind,level:j.stats.skillLevel,mult:j.stats.skillMult,radius:j.stats.skill.radius*j.stats.skillRadius,cd:j.stats.skill.cd*j.stats.skillCd,jumps:j.stats.skillJumps,rays:j.stats.skillRays}:null,finish:i=>{j&&j.finish(!!i,"dev")},reviveNow:()=>zf(),adPull:()=>Nf(),addGold:i=>{St.addGold(i),Vn()},addGems:i=>{St.addGems(i),Vn()},resetSave:()=>{St.reset(),Vn(),Mi(),as(),Wr()},auraStats:b0,statsApi:{computeStats:Ki},partCount:Ws.reduce((i,t)=>i+t.parts.length,0),elements:Object.keys(Wn),elementMeta:i=>Wn[i],signatureTrait:u0,dragonElement:i=>{const t=St.findDragon(i||St.activeId);return t?yi(t):null}}};fy.then(()=>{window.__dragonSurvivor.ready=!0,D.app.classList.add("ready")});
