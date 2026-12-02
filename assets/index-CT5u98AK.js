var Af=Object.defineProperty;var Tf=(i,t,e)=>t in i?Af(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var ih=(i,t,e)=>Tf(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Cf=""+new URL("white-egg-BYvHLeYs.webp",import.meta.url).href,Rf=""+new URL("spotted-egg-DFDnlvji.webp",import.meta.url).href,Pf=""+new URL("forest-egg-Dw_IZfLQ.webp",import.meta.url).href,Lf=""+new URL("fire-egg-ChZnWZ4f.webp",import.meta.url).href,If=""+new URL("ice-egg-BEFVn_Qz.webp",import.meta.url).href,Df=""+new URL("thunder-egg-CMRwvceS.webp",import.meta.url).href,Nf=""+new URL("golden-egg-xaoK80yb.webp",import.meta.url).href,Uf=""+new URL("diamond-egg-QIeFIyTJ.webp",import.meta.url).href,Ri={common:{key:"common",label:"일반",color:"#a9b8cf",glow:"rgba(170,186,210,0.55)",rank:0},rare:{key:"rare",label:"희귀",color:"#3fc8ff",glow:"rgba(63,200,255,0.65)",rank:1},epic:{key:"epic",label:"영웅",color:"#b673ff",glow:"rgba(182,115,255,0.7)",rank:2},legendary:{key:"legendary",label:"전설",color:"#ffd24d",glow:"rgba(255,210,77,0.75)",rank:3,rainbow:!0}},Yi=[{id:"white",name:"하얀 알",rarity:"common",weight:30,img:Cf,banner:"🥚 하얀 알 획득!",desc:"어디서나 만날 수 있는 평범한 알. 그래도 첫 알은 언제나 두근거린다."},{id:"spotted",name:"점박이 알",rarity:"common",weight:26,img:Rf,banner:"🔵 점박이 알 획득!",desc:"민트빛 껍질에 동그란 점이 옹기종기. 톡톡 두드리면 웃음이 난다."},{id:"forest",name:"숲의 알",rarity:"common",weight:20,img:Pf,banner:"🌿 숲의 알 획득!",desc:"이끼와 작은 잎사귀가 감싼 알. 귀를 대면 숲의 숨소리가 들린다."},{id:"fire",name:"불꽃 알",rarity:"rare",weight:11,img:Lf,banner:"🔥 불꽃 알 획득!",desc:"흑요석 껍질 사이로 마그마가 흐른다. 만지면 따끈따끈."},{id:"ice",name:"얼음 알",rarity:"rare",weight:8,img:If,banner:"❄️ 얼음 알 획득!",desc:"사파이어빛 얼음 결정으로 빚은 알. 주위에 서리가 내린다."},{id:"thunder",name:"번개 알",rarity:"epic",weight:3.2,img:Df,banner:"⚡ 번개 알 강림!!",desc:"보랏빛 플라스마가 감돈다. 손끝이 찌릿, 하늘이 노려보는 기분."},{id:"golden",name:"황금알",rarity:"epic",weight:1.4,img:Nf,banner:"⚡ 황금 번개!!",desc:"24K 순금에 용의 비늘이 새겨진 알. 만지는 순간 부자가 된 기분."},{id:"diamond",name:"다이아몬드알",rarity:"legendary",weight:.4,img:Uf,banner:"🌈 무지개 번개!!!",desc:"무지개 빛을 갈라 품은 전설의 알. 세상에 단 하나뿐인 빛."}],Zi=Object.fromEntries(Yi.map(i=>[i.id,i])),Hu=Yi.reduce((i,t)=>i+t.weight,0);function Vu(i=Math.random){let t=i()*Hu;for(const e of Yi)if(t-=e.weight,t<0)return e;return Yi[Yi.length-1]}function sh(i=Math.random){return Vu(i).id}function Ff(){const i={};for(const e of Yi)i[e.rarity]=(i[e.rarity]||0)+e.weight;const t=e=>{const n=Math.round(e/Hu*1e3)/10;return Number.isInteger(n)?`${n}%`:`${n.toFixed(1)}%`};return["common","rare","epic","legendary"].filter(e=>i[e]).map(e=>`${Ri[e].label} ${t(i[e])}`).join(" · ")}const rh="dragon-survivor.sound";class Of{constructor(){this.enabled=!0,this.ctx=null,this.master=null,this.noiseBuf=null,this.lastTick=0,this.adPaused=!1;try{localStorage.getItem(rh)==="off"&&(this.enabled=!1)}catch{}}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return!1;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.enabled?.9:0,this.master.connect(this.ctx.destination),this.noiseBuf=this._noiseBuffer()}return this.ctx.state==="suspended"&&this.ctx.resume(),!0}setEnabled(t){this.enabled=!!t,this.master&&(this.master.gain.cancelScheduledValues(this.ctx.currentTime),this.master.gain.setTargetAtTime(this.enabled?.9:0,this.ctx.currentTime,.02));try{localStorage.setItem(rh,this.enabled?"on":"off")}catch{}}toggle(){return this.setEnabled(!this.enabled),this.enabled}get ready(){return!!this.ctx&&this.ctx.state==="running"&&this.enabled}pauseForAd(){if(this.adPaused=!0,this.ctx&&this.ctx.state==="running")try{this.ctx.suspend()}catch{}}resumeFromAd(){if(this.adPaused=!1,this.ctx&&this.ctx.state==="suspended")try{this.ctx.resume()}catch{}}_noiseBuffer(){const t=Math.floor(this.ctx.sampleRate*1.2),e=this.ctx.createBuffer(1,t,this.ctx.sampleRate),n=e.getChannelData(0);for(let s=0;s<t;s++)n[s]=Math.random()*2-1;return e}_tone({freq:t,to:e,dur:n=.18,type:s="sine",vol:r=.18,at:a=0,attack:o=.006}){if(!this.ready)return;const l=this.ctx.currentTime+a,c=this.ctx.createOscillator(),h=this.ctx.createGain();c.type=s,c.frequency.setValueAtTime(t,l),e&&c.frequency.exponentialRampToValueAtTime(Math.max(20,e),l+n),h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(r,l+o),h.gain.exponentialRampToValueAtTime(1e-4,l+n),c.connect(h).connect(this.master),c.start(l),c.stop(l+n+.02)}_noise({dur:t=.5,vol:e=.25,at:n=0,from:s=6e3,to:r=200,type:a="lowpass",q:o=1}){if(!this.ready||!this.noiseBuf)return;const l=this.ctx.currentTime+n,c=this.ctx.createBufferSource();c.buffer=this.noiseBuf;const h=this.ctx.createBiquadFilter();h.type=a,h.Q.value=o,h.frequency.setValueAtTime(s,l),h.frequency.exponentialRampToValueAtTime(Math.max(60,r),l+t);const d=this.ctx.createGain();d.gain.setValueAtTime(1e-4,l),d.gain.exponentialRampToValueAtTime(e,l+.01),d.gain.exponentialRampToValueAtTime(1e-4,l+t),c.connect(h).connect(d).connect(this.master),c.start(l),c.stop(l+t+.02)}tick(t=1){if(!this.ready)return;const e=this.ctx.currentTime;if(e-this.lastTick<.022)return;this.lastTick=e;const n=Math.max(0,Math.min(1,t));this._tone({freq:620+520*n,to:430+260*n,dur:.055,type:"triangle",vol:.055}),this._tone({freq:1800+900*n,dur:.02,type:"square",vol:.012})}click(){this.ready&&this._tone({freq:660,to:990,dur:.07,type:"triangle",vol:.06})}crack(t=1){if(!this.ready)return;const e=Math.max(.1,Math.min(1,t));this._noise({dur:.07+.1*e,vol:.05+.16*e,from:9e3,to:1800,type:"highpass",q:2}),this._tone({freq:150-30*e,to:55,dur:.1+.06*e,type:"square",vol:.04+.05*e})}burst(t=1){if(!this.ready)return;this._noise({dur:.5,vol:.24,from:7e3,to:250,type:"lowpass",q:.8}),this._tone({freq:180,to:46,dur:.4,type:"sine",vol:.3}),this._tone({freq:90,to:40,dur:.55,type:"triangle",vol:.18,at:.02}),[523.25,659.25,783.99,1046.5,1318.5,1567.98].slice(0,3+t).forEach((n,s)=>this._tone({freq:n,dur:.34,type:"triangle",vol:.1,at:.1+s*.07})),this._noise({dur:.9,vol:.07,at:.2,from:12e3,to:5e3,type:"highpass"})}reveal(t=0){if(!this.ready)return;if(t<=0){this._tone({freq:523.25,dur:.22,type:"sine",vol:.16}),this._tone({freq:783.99,dur:.34,type:"sine",vol:.13,at:.09});return}if(t===1){[523.25,659.25,783.99,1046.5].forEach((n,s)=>this._tone({freq:n,dur:.26,type:"triangle",vol:.14,at:s*.065})),this._noise({dur:.3,vol:.05,at:.05,from:9e3,to:3e3,type:"highpass"});return}if(t===2){this._noise({dur:.55,vol:.2,at:0,from:7e3,to:300}),this._tone({freq:90,to:42,dur:.5,type:"sine",vol:.3}),[659.25,830.61,987.77,1318.5].forEach((n,s)=>this._tone({freq:n,dur:.3,type:"sawtooth",vol:.075,at:.05+s*.07})),this._tone({freq:1567.98,dur:.6,type:"sine",vol:.1,at:.36});return}this._noise({dur:.9,vol:.28,at:0,from:9e3,to:200}),this._tone({freq:70,to:30,dur:.9,type:"sine",vol:.4});const e=[523.25,659.25,783.99,1046.5,1318.5,1567.98,2093];e.forEach((n,s)=>this._tone({freq:n,dur:.42,type:"triangle",vol:.12,at:.06+s*.062})),e.forEach((n,s)=>this._tone({freq:n*2,dur:.5,type:"sine",vol:.05,at:.2+s*.062})),this._tone({freq:2093,dur:1.1,type:"sine",vol:.1,at:.55}),this._tone({freq:2637,dur:1.1,type:"sine",vol:.07,at:.66}),this._noise({dur:1.2,vol:.07,at:.5,from:12e3,to:6e3,type:"highpass"})}shoot(t="white"){if(!this.ready)return;const e=this.ctx.currentTime;if(this._lastShot&&e-this._lastShot<.045)return;this._lastShot=e;const n={fire:[420,180,"sawtooth",.05],ice:[880,1320,"triangle",.045],thunder:[1200,2400,"square",.03],forest:[520,760,"sine",.045],gold:[220,110,"sawtooth",.05],diamond:[1600,2600,"triangle",.035],white:[760,1180,"sine",.04],spotted:[640,980,"triangle",.04]},[s,r,a,o]=n[t]||n.white;this._tone({freq:s,to:r,dur:.09,type:a,vol:o})}skill(t="white"){if(!this.ready)return;const e={fire:180,ice:720,thunder:900,forest:420,gold:140,diamond:1400,white:620,spotted:520}[t]||460;this._noise({dur:.36,vol:.07,from:5e3,to:900,type:"lowpass",q:.9}),this._tone({freq:e,to:e*2.2,dur:.3,type:"triangle",vol:.1}),this._tone({freq:e*.5,to:e,dur:.35,type:"sine",vol:.08,at:.02})}zap(){this.ready&&(this._noise({dur:.18,vol:.1,from:11e3,to:3e3,type:"highpass",q:3}),this._tone({freq:2200,to:600,dur:.16,type:"sawtooth",vol:.05}))}kill(){if(!this.ready)return;const t=this.ctx.currentTime;this._lastKill&&t-this._lastKill<.06||(this._lastKill=t,this._tone({freq:240,to:90,dur:.08,type:"square",vol:.03}))}hurt(){this.ready&&(this._noise({dur:.24,vol:.13,from:1800,to:200,type:"lowpass",q:1.2}),this._tone({freq:140,to:60,dur:.26,type:"sawtooth",vol:.12}))}pickup(){if(!this.ready)return;const t=this.ctx.currentTime;this._lastPick&&t-this._lastPick<.07||(this._lastPick=t,this._tone({freq:1180,to:1720,dur:.06,type:"sine",vol:.03}))}levelup(){this.ready&&([523.25,659.25,783.99,1046.5,1318.5].forEach((t,e)=>this._tone({freq:t,dur:.3,type:"triangle",vol:.11,at:e*.06})),this._noise({dur:.5,vol:.05,from:9e3,to:4e3,type:"highpass"}))}upgrade(){this.ready&&[680,880,1180].forEach((t,e)=>this._tone({freq:t,dur:.16,type:"triangle",vol:.08,at:e*.05}))}boss(){this.ready&&(this._tone({freq:70,to:42,dur:1.1,type:"sawtooth",vol:.18}),this._tone({freq:105,to:62,dur:1,type:"square",vol:.07,at:.05}),this._noise({dur:1.2,vol:.06,from:900,to:120,type:"lowpass",q:1}))}battleStart(){this.ready&&[392,523.25,659.25].forEach((t,e)=>this._tone({freq:t,dur:.32,type:"triangle",vol:.09,at:e*.07}))}victory(){if(!this.ready)return;[523.25,659.25,783.99,1046.5,1318.5,1567.98,2093].forEach((e,n)=>this._tone({freq:e,dur:.4,type:"triangle",vol:.12,at:n*.09})),this._noise({dur:1.1,vol:.06,at:.2,from:12e3,to:6e3,type:"highpass"})}defeat(){this.ready&&([392,349.23,293.66,220].forEach((t,e)=>this._tone({freq:t,dur:.42,type:"triangle",vol:.1,at:e*.13})),this._tone({freq:110,to:55,dur:.9,type:"sine",vol:.12,at:.3}))}}const rs=(i,t,e)=>i<t?t:i>e?e:i,kf=i=>1-Math.pow(1-i,3.2);class Bf{constructor({el:t,track:e,frame:n,onTick:s}){for(this.el=t,this.track=e,this.frame=n,this.onTick=s||(()=>{}),this.items=[],this.cards=new Map,this.p=0,this.cardW=220,this.cardH=272,this.pitch=202,this.spinning=!1,this.winIndex=-1;this.items.length<60;)this.items.push(sh());this.render(this.p),this._measure(),this.render(this.p),window.addEventListener("resize",()=>{this._measure(),this.render(this.p)})}_measure(){const t=this.cards.get(Math.round(this.p))||this.cards.values().next().value;if(!t)return;const e=t.offsetWidth,n=t.offsetHeight;e>0&&(this.cardW=e,this.cardH=n,this.pitch=e*.8)}_fill(t){for(;this.items.length<=t;)this.items.push(sh())}_makeCard(t){const e=document.createElement("div");return e.className="card",e.dataset.index=String(t),e.innerHTML='<div class="card-art"><img alt="" draggable="false" decoding="async" /></div><div class="card-veil"></div><div class="card-name"></div>',this.track.appendChild(e),this._paintCard(e,this.items[t]),e}_paintCard(t,e){var r;const n=Zi[e]||Zi.white;t.dataset.egg=e,t.dataset.rarity=n.rarity,t.dataset.rank=String((r={common:0,rare:1,epic:2,legendary:3}[n.rarity])!=null?r:0);const s=t.querySelector("img");s.getAttribute("src")!==n.img&&(s.src=n.img,s.alt=n.name),t.querySelector(".card-name").textContent=n.name}render(t){const e=Math.floor(t)-5,n=Math.ceil(t)+5;for(const[s,r]of this.cards)(s<e-1||s>n+1)&&(r.remove(),this.cards.delete(s));for(let s=e;s<=n;s++){let r=this.cards.get(s);r?r.dataset.egg!==this.items[s]&&this._paintCard(r,this.items[s]):(r=this._makeCard(s),this.cards.set(s,r));const a=s-t,o=rs(a,-5,5),l=rs(-o*30,-66,66),c=a*this.pitch,h=-Math.abs(o)*this.cardW*.72,d=1/(1+Math.abs(o)*.05),f=rs(1-Math.abs(o)*.24,.05,1);r.style.transform=`translate3d(${c.toFixed(1)}px, 0, ${h.toFixed(1)}px) rotateY(${l.toFixed(1)}deg) scale(${d.toFixed(3)})`,r.style.opacity=f.toFixed(3),r.style.zIndex=String(400-Math.round(Math.abs(o)*10)),r.classList.toggle("is-center",Math.abs(a)<.5),r.classList.toggle("is-win",s===this.winIndex&&Math.abs(a)<.5),r.querySelector(".card-veil").style.opacity=rs(Math.abs(o)*.38,0,.86).toFixed(3)}}spinTo(t,{duration:e=4200,distance:n=38}={}){if(this.spinning)return Promise.resolve(null);this.spinning=!0,this.el.classList.add("spinning");const s=this.p,r=Math.round(s+n);return this._fill(r+12),this.items[r]=t,this.winIndex=-1,new Promise(a=>{const o=performance.now();let l=Math.round(s);const c=h=>{const d=rs((h-o)/e,0,1);let f=s+(r-s)*kf(d);if(d>.8){const p=(d-.8)/.2;f+=Math.sin(p*Math.PI*2.6)*(1-p)*(1-p)*.45}this.p=f,this.render(f);const u=Math.round(f);if(u!==l){l=u;const p=rs((r-f)/10,0,1);this.onTick(p,Math.max(0,r-f))}d<1?requestAnimationFrame(c):(this.p=r,this.winIndex=r,this.render(r),this.spinning=!1,this.el.classList.remove("spinning"),a(this.items[r]))};requestAnimationFrame(c)})}setFrameColor(t,e){this.el.style.setProperty("--rar",t),this.el.style.setProperty("--rar-glow",e||t)}centerRect(){return this.frame.getBoundingClientRect()}}const zs=[{id:"bg",ko:"배경",parts:[{id:"ivory",name:"상아빛 배경",element:"white",rarity:"common",img:"parts/bg/ivory.webp",thumb:"parts/thumb/bg/ivory.webp"},{id:"spotted",name:"점박이 배경",element:"spotted",rarity:"common",img:"parts/bg/spotted.webp",thumb:"parts/thumb/bg/spotted.webp"},{id:"moss",name:"이끼빛 배경",element:"forest",rarity:"common",img:"parts/bg/moss.webp",thumb:"parts/thumb/bg/moss.webp"},{id:"sandstone",name:"사암빛 배경",element:"white",rarity:"common",img:"parts/bg/sandstone.webp",thumb:"parts/thumb/bg/sandstone.webp"},{id:"magma",name:"용암 배경",element:"fire",rarity:"rare",img:"parts/bg/magma.webp",thumb:"parts/thumb/bg/magma.webp"},{id:"frost",name:"빙하 배경",element:"ice",rarity:"rare",img:"parts/bg/frost.webp",thumb:"parts/thumb/bg/frost.webp"},{id:"pearl",name:"진주 배경",element:"ice",rarity:"rare",img:"parts/bg/pearl.webp",thumb:"parts/thumb/bg/pearl.webp"},{id:"storm",name:"뇌광 배경",element:"thunder",rarity:"epic",img:"parts/bg/storm.webp",thumb:"parts/thumb/bg/storm.webp"},{id:"gilded",name:"황금 배경",element:"gold",rarity:"epic",img:"parts/bg/gilded.webp",thumb:"parts/thumb/bg/gilded.webp"},{id:"tempest",name:"폭풍 배경",element:"thunder",rarity:"epic",img:"parts/bg/tempest.webp",thumb:"parts/thumb/bg/tempest.webp"},{id:"prism",name:"다이아 배경",element:"diamond",rarity:"legendary",img:"parts/bg/prism.webp",thumb:"parts/thumb/bg/prism.webp"},{id:"opal",name:"오팔 배경",element:"diamond",rarity:"legendary",img:"parts/bg/opal.webp",thumb:"parts/thumb/bg/opal.webp"}]},{id:"wings",ko:"날개",parts:[{id:"ivory",name:"상아빛 날개",element:"white",rarity:"common",img:"parts/wings/ivory.webp",thumb:"parts/thumb/wings/ivory.webp"},{id:"spotted",name:"점박이 날개",element:"spotted",rarity:"common",img:"parts/wings/spotted.webp",thumb:"parts/thumb/wings/spotted.webp"},{id:"moss",name:"이끼빛 날개",element:"forest",rarity:"common",img:"parts/wings/moss.webp",thumb:"parts/thumb/wings/moss.webp"},{id:"sandstone",name:"사암빛 날개",element:"white",rarity:"common",img:"parts/wings/sandstone.webp",thumb:"parts/thumb/wings/sandstone.webp"},{id:"magma",name:"용암 날개",element:"fire",rarity:"rare",img:"parts/wings/magma.webp",thumb:"parts/thumb/wings/magma.webp"},{id:"frost",name:"빙하 날개",element:"ice",rarity:"rare",img:"parts/wings/frost.webp",thumb:"parts/thumb/wings/frost.webp"},{id:"pearl",name:"진주 날개",element:"ice",rarity:"rare",img:"parts/wings/pearl.webp",thumb:"parts/thumb/wings/pearl.webp"},{id:"storm",name:"뇌광 날개",element:"thunder",rarity:"epic",img:"parts/wings/storm.webp",thumb:"parts/thumb/wings/storm.webp"},{id:"gilded",name:"황금 날개",element:"gold",rarity:"epic",img:"parts/wings/gilded.webp",thumb:"parts/thumb/wings/gilded.webp"},{id:"tempest",name:"폭풍 날개",element:"thunder",rarity:"epic",img:"parts/wings/tempest.webp",thumb:"parts/thumb/wings/tempest.webp"},{id:"prism",name:"다이아 날개",element:"diamond",rarity:"legendary",img:"parts/wings/prism.webp",thumb:"parts/thumb/wings/prism.webp"},{id:"opal",name:"오팔 날개",element:"diamond",rarity:"legendary",img:"parts/wings/opal.webp",thumb:"parts/thumb/wings/opal.webp"}]},{id:"body",ko:"몸",parts:[{id:"ivory",name:"상아빛 비늘",element:"white",rarity:"common",img:"parts/body/ivory.webp",thumb:"parts/thumb/body/ivory.webp"},{id:"spotted",name:"점박이 비늘",element:"spotted",rarity:"common",img:"parts/body/spotted.webp",thumb:"parts/thumb/body/spotted.webp"},{id:"moss",name:"이끼빛 비늘",element:"forest",rarity:"common",img:"parts/body/moss.webp",thumb:"parts/thumb/body/moss.webp"},{id:"sandstone",name:"사암빛 비늘",element:"white",rarity:"common",img:"parts/body/sandstone.webp",thumb:"parts/thumb/body/sandstone.webp"},{id:"magma",name:"용암 비늘",element:"fire",rarity:"rare",img:"parts/body/magma.webp",thumb:"parts/thumb/body/magma.webp"},{id:"frost",name:"빙하 비늘",element:"ice",rarity:"rare",img:"parts/body/frost.webp",thumb:"parts/thumb/body/frost.webp"},{id:"pearl",name:"진주 비늘",element:"ice",rarity:"rare",img:"parts/body/pearl.webp",thumb:"parts/thumb/body/pearl.webp"},{id:"storm",name:"뇌광 비늘",element:"thunder",rarity:"epic",img:"parts/body/storm.webp",thumb:"parts/thumb/body/storm.webp"},{id:"gilded",name:"황금 비늘",element:"gold",rarity:"epic",img:"parts/body/gilded.webp",thumb:"parts/thumb/body/gilded.webp"},{id:"tempest",name:"폭풍 비늘",element:"thunder",rarity:"epic",img:"parts/body/tempest.webp",thumb:"parts/thumb/body/tempest.webp"},{id:"prism",name:"다이아 비늘",element:"diamond",rarity:"legendary",img:"parts/body/prism.webp",thumb:"parts/thumb/body/prism.webp"},{id:"opal",name:"오팔 비늘",element:"diamond",rarity:"legendary",img:"parts/body/opal.webp",thumb:"parts/thumb/body/opal.webp"}]},{id:"eyes",ko:"눈",parts:[{id:"ivory",name:"상아빛 눈",element:"white",rarity:"common",img:"parts/eyes/ivory.webp",thumb:"parts/thumb/eyes/ivory.webp"},{id:"spotted",name:"점박이 눈",element:"spotted",rarity:"common",img:"parts/eyes/spotted.webp",thumb:"parts/thumb/eyes/spotted.webp"},{id:"moss",name:"이끼빛 눈",element:"forest",rarity:"common",img:"parts/eyes/moss.webp",thumb:"parts/thumb/eyes/moss.webp"},{id:"sandstone",name:"사암빛 눈",element:"white",rarity:"common",img:"parts/eyes/sandstone.webp",thumb:"parts/thumb/eyes/sandstone.webp"},{id:"magma",name:"용암 눈",element:"fire",rarity:"rare",img:"parts/eyes/magma.webp",thumb:"parts/thumb/eyes/magma.webp"},{id:"frost",name:"빙하 눈",element:"ice",rarity:"rare",img:"parts/eyes/frost.webp",thumb:"parts/thumb/eyes/frost.webp"},{id:"pearl",name:"진주 눈",element:"ice",rarity:"rare",img:"parts/eyes/pearl.webp",thumb:"parts/thumb/eyes/pearl.webp"},{id:"storm",name:"뇌광 눈",element:"thunder",rarity:"epic",img:"parts/eyes/storm.webp",thumb:"parts/thumb/eyes/storm.webp"},{id:"gilded",name:"황금 눈",element:"gold",rarity:"epic",img:"parts/eyes/gilded.webp",thumb:"parts/thumb/eyes/gilded.webp"},{id:"tempest",name:"폭풍 눈",element:"thunder",rarity:"epic",img:"parts/eyes/tempest.webp",thumb:"parts/thumb/eyes/tempest.webp"},{id:"prism",name:"다이아 눈",element:"diamond",rarity:"legendary",img:"parts/eyes/prism.webp",thumb:"parts/thumb/eyes/prism.webp"},{id:"opal",name:"오팔 눈",element:"diamond",rarity:"legendary",img:"parts/eyes/opal.webp",thumb:"parts/thumb/eyes/opal.webp"}]},{id:"horns",ko:"뿔",parts:[{id:"ivory",name:"상아빛 뿔",element:"white",rarity:"common",img:"parts/horns/ivory.webp",thumb:"parts/thumb/horns/ivory.webp"},{id:"spotted",name:"점박이 뿔",element:"spotted",rarity:"common",img:"parts/horns/spotted.webp",thumb:"parts/thumb/horns/spotted.webp"},{id:"moss",name:"이끼빛 뿔",element:"forest",rarity:"common",img:"parts/horns/moss.webp",thumb:"parts/thumb/horns/moss.webp"},{id:"sandstone",name:"사암빛 뿔",element:"white",rarity:"common",img:"parts/horns/sandstone.webp",thumb:"parts/thumb/horns/sandstone.webp"},{id:"magma",name:"용암 뿔",element:"fire",rarity:"rare",img:"parts/horns/magma.webp",thumb:"parts/thumb/horns/magma.webp"},{id:"frost",name:"빙하 뿔",element:"ice",rarity:"rare",img:"parts/horns/frost.webp",thumb:"parts/thumb/horns/frost.webp"},{id:"pearl",name:"진주 뿔",element:"ice",rarity:"rare",img:"parts/horns/pearl.webp",thumb:"parts/thumb/horns/pearl.webp"},{id:"storm",name:"뇌광 뿔",element:"thunder",rarity:"epic",img:"parts/horns/storm.webp",thumb:"parts/thumb/horns/storm.webp"},{id:"gilded",name:"황금 뿔",element:"gold",rarity:"epic",img:"parts/horns/gilded.webp",thumb:"parts/thumb/horns/gilded.webp"},{id:"tempest",name:"폭풍 뿔",element:"thunder",rarity:"epic",img:"parts/horns/tempest.webp",thumb:"parts/thumb/horns/tempest.webp"},{id:"prism",name:"다이아 뿔",element:"diamond",rarity:"legendary",img:"parts/horns/prism.webp",thumb:"parts/thumb/horns/prism.webp"},{id:"opal",name:"오팔 뿔",element:"diamond",rarity:"legendary",img:"parts/horns/opal.webp",thumb:"parts/thumb/horns/opal.webp"}]},{id:"acc",ko:"장식",parts:[{id:"ivory",name:"상아빛 목걸이",element:"white",rarity:"common",img:"parts/acc/ivory.webp",thumb:"parts/thumb/acc/ivory.webp"},{id:"spotted",name:"점박이 목걸이",element:"spotted",rarity:"common",img:"parts/acc/spotted.webp",thumb:"parts/thumb/acc/spotted.webp"},{id:"moss",name:"이끼빛 목걸이",element:"forest",rarity:"common",img:"parts/acc/moss.webp",thumb:"parts/thumb/acc/moss.webp"},{id:"sandstone",name:"사암빛 목걸이",element:"white",rarity:"common",img:"parts/acc/sandstone.webp",thumb:"parts/thumb/acc/sandstone.webp"},{id:"magma",name:"용암 목걸이",element:"fire",rarity:"rare",img:"parts/acc/magma.webp",thumb:"parts/thumb/acc/magma.webp"},{id:"frost",name:"빙하 목걸이",element:"ice",rarity:"rare",img:"parts/acc/frost.webp",thumb:"parts/thumb/acc/frost.webp"},{id:"pearl",name:"진주 목걸이",element:"ice",rarity:"rare",img:"parts/acc/pearl.webp",thumb:"parts/thumb/acc/pearl.webp"},{id:"storm",name:"뇌광 목걸이",element:"thunder",rarity:"epic",img:"parts/acc/storm.webp",thumb:"parts/thumb/acc/storm.webp"},{id:"gilded",name:"황금 목걸이",element:"gold",rarity:"epic",img:"parts/acc/gilded.webp",thumb:"parts/thumb/acc/gilded.webp"},{id:"tempest",name:"폭풍 목걸이",element:"thunder",rarity:"epic",img:"parts/acc/tempest.webp",thumb:"parts/thumb/acc/tempest.webp"},{id:"prism",name:"다이아 목걸이",element:"diamond",rarity:"legendary",img:"parts/acc/prism.webp",thumb:"parts/thumb/acc/prism.webp"},{id:"opal",name:"오팔 목걸이",element:"diamond",rarity:"legendary",img:"parts/acc/opal.webp",thumb:"parts/thumb/acc/opal.webp"}]}],qn=Object.fromEntries(zs.flatMap(i=>i.parts.map(t=>[`${i.id}:${t.id}`,t]))),zf=.8,Gf={white:["white","spotted"],spotted:["spotted","white","forest"],forest:["forest","spotted"],fire:["fire","gold"],ice:["ice","white"],thunder:["thunder","gold"],golden:["gold","fire"],gold:["gold","fire"],diamond:["diamond","thunder"]},go={white:{ko:"하양",adj:"상아빛",color:"#FFF0D2",glow:"rgba(255,232,184,.6)",icon:"🤍"},spotted:{ko:"점박이",adj:"점무늬",color:"#A8EFDA",glow:"rgba(140,255,224,.55)",icon:"🩵"},forest:{ko:"숲",adj:"이끼빛",color:"#A6D37E",glow:"rgba(155,255,122,.55)",icon:"🌿"},fire:{ko:"불꽃",adj:"화염",color:"#FF9251",glow:"rgba(255,122,49,.65)",icon:"🔥"},ice:{ko:"얼음",adj:"서리",color:"#A6E4FF",glow:"rgba(122,230,255,.6)",icon:"❄️"},thunder:{ko:"번개",adj:"뇌광",color:"#BB8CFF",glow:"rgba(196,155,255,.6)",icon:"⚡"},gold:{ko:"황금",adj:"황금",color:"#FFD35C",glow:"rgba(255,198,58,.6)",icon:"👑"},golden:{ko:"황금",adj:"황금",color:"#FFD35C",glow:"rgba(255,198,58,.6)",icon:"👑"},diamond:{ko:"다이아",adj:"다이아",color:"#DFF3FF",glow:"rgba(198,245,255,.7)",icon:"💎"}},ah={common:50,rare:30,epic:15,legendary:5},al={common:0,rare:1,epic:2,legendary:3},Hf=["common","rare","epic","legendary"],Vf=Object.fromEntries(zs.map(i=>[i.id,i.parts]));function Wu(i,t){return(Gf[t]||[t]).includes(i)}function Wf(i,t){const e=i.reduce((s,r)=>s+ah[r.rarity],0);let n=t()*e;for(const s of i)if(n-=ah[s.rarity],n<0)return s;return i[i.length-1]}function Xf(i,t,e=Math.random){const n=Vf[i],s=e()<zf;let r=n.filter(a=>Wu(a.element,t)===s);return r.length||(r=n),Wf(r,e)}function ac(i,t=Math.random){const e={};let n=0,s=0;for(const r of zs){const a=Xf(r.id,i,t);e[r.id]=a.id,n=Math.max(n,al[a.rarity]),Wu(a.element,i)&&s++}return{egg:i,parts:e,rarity:Hf[n],affinity:s/zs.length}}function oc(i,t){return zs.map(e=>{const n=qn[`${e.id}:${i.parts[e.id]}`];return{layer:e.id,layerKo:e.ko,part:n,url:t+n.img,rarity:n.rarity}})}function lc(i){return Ri[i.rarity]||Ri.common}function gi(i){const t=qn[`body:${i.parts.body}`];return t&&t.element||i.egg}function Gs(i){return`${(go[gi(i)]||go[i.egg]||go.white).adj} 드래곤`}function $f(i){const t=oc(i,"");return t.reduce((e,n)=>al[n.rarity]>al[e.rarity]?n:e,t[0])}const xo="dragon-survivor.save.v1",Jr=240,oh=320,lh=260,cc=[{id:"atk",name:"공격력",icon:"⚔️",unit:.06,max:25,base:80,growth:1.26,desc:i=>`모든 공격 피해 +${Math.round(i*6)}%`},{id:"aspd",name:"공격속도",icon:"💨",unit:.04,max:20,base:120,growth:1.3,desc:i=>`기본 공격 속도 +${Math.round(i*4)}%`},{id:"hp",name:"최대 체력",icon:"❤️",unit:.05,max:25,base:90,growth:1.26,desc:i=>`최대 체력 +${Math.round(i*5)}%`},{id:"move",name:"이동속도",icon:"👣",unit:.03,max:15,base:140,growth:1.3,desc:i=>`이동 속도 +${Math.round(i*3)}%`},{id:"magnet",name:"획득 범위",icon:"🧲",unit:.09,max:15,base:100,growth:1.28,desc:i=>`경험치 자석 범위 +${Math.round(i*9)}%`},{id:"gold",name:"골드 보너스",icon:"💰",unit:.05,max:20,base:130,growth:1.3,desc:i=>`골드 획득 +${Math.round(i*5)}%`}],ol=Object.fromEntries(cc.map(i=>[i.id,i]));function qf(i,t){const e=i.base*Math.pow(i.growth,t);return Math.round(e/10)*10}function Yf(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const as=(i,t)=>Math.max(0,Math.min(t,Math.floor(Number(i)||0)));class Zf{constructor(){this.gold=oh,this.gems=lh,this.perms={},this.dragons=[],this.nextSerial=1,this.activeId=null,this.best={time:0,wave:1,kills:0,level:1},this.runs=0,this.wins=0,this.pulls=0,this.pending=[],this.progress={cleared:0,selected:1},this.created=0,this.load()}load(){let t=null;try{const e=localStorage.getItem(xo);e&&(t=JSON.parse(e))}catch{t=null}if(t&&typeof t=="object"){this.gold=Math.max(0,Math.floor(Number(t.gold)||0)),this.gems=Math.max(0,Math.floor(Number(t.gems)||0)),this.perms={};for(const n of cc)this.perms[n.id]=as(t.perms&&t.perms[n.id],n.max);this.dragons=Array.isArray(t.dragons)?t.dragons.filter(n=>n&&n.parts&&n.egg).slice(0,Jr):[],this.nextSerial=Math.max(1,Math.floor(Number(t.nextSerial)||this.dragons.length+1)),this.activeId=t.activeId||null,this.best={...this.best,...t.best||{}},this.runs=as(t.runs,1e9),this.wins=as(t.wins,1e9),this.pulls=as(t.pulls,1e9),this.pending=Array.isArray(t.pending)?t.pending.filter(n=>n&&n.uid&&n.egg):[];const e=t.progress&&typeof t.progress=="object"?t.progress:{};this.progress={cleared:as(e.cleared,99),selected:Math.max(1,as(e.selected,99)||1)},this.created=Number(t.created)||0}if(this.progress.selected>this.progress.cleared+1&&(this.progress.selected=Math.max(1,this.progress.cleared+1)),this.dragons.length||this.seedStarter(),!this.findDragon(this.activeId)){const e=this.dragons.reduce((n,s)=>ll(s.rarity)>ll(n.rarity)?s:n,this.dragons[0]);this.activeId=e?e.id:null}this.save()}save(){try{localStorage.setItem(xo,JSON.stringify({v:1,gold:this.gold,gems:this.gems,perms:this.perms,dragons:this.dragons.slice(0,Jr),nextSerial:this.nextSerial,activeId:this.activeId,best:this.best,runs:this.runs,wins:this.wins,pulls:this.pulls,pending:this.pending,progress:this.progress,created:this.created||Date.now()}))}catch{}}seedStarter(){const t=Yf(7),e=ac("spotted",t);e.rarity="common";const n=this.addDragon(e);this.activeId=n.id}addDragon(t){const e=this.nextSerial++,n={id:`d${e.toString(36)}${Date.now().toString(36)}`,serial:e,egg:t.egg,parts:{...t.parts},rarity:t.rarity,affinity:typeof t.affinity=="number"?t.affinity:1,ts:Date.now()};return this.dragons.unshift(n),this.dragons.length>Jr&&(this.dragons.length=Jr),this.save(),n}findDragon(t){return this.dragons.find(e=>e.id===t)||null}activeDragon(){return this.findDragon(this.activeId)||this.dragons[0]||null}setActive(t){return this.findDragon(t)?(this.activeId=t,this.save(),this.findDragon(t)):null}addPending(t){const e=`p${Date.now().toString(36)}${Math.random().toString(36).slice(2,7)}`;return this.pending.push({uid:e,egg:t,ts:Date.now()}),this.save(),e}takePending(t=0){if(!this.pending.length)return null;const[e]=this.pending.splice(t,1);return this.save(),e||null}addGold(t){const e=Math.max(0,Math.round(Number(t)||0));return this.gold+=e,this.save(),this.gold}addGems(t){const e=Math.max(0,Math.round(Number(t)||0));return this.gems+=e,this.save(),this.gems}canAfford(t=0,e=0){return this.gold>=t&&this.gems>=e}spend(t=0,e=0){return this.canAfford(t,e)?(this.gold-=t,this.gems-=e,this.save(),!0):!1}permLevel(t){return this.perms[t]||0}permNextCost(t){const e=ol[t];return!e||this.permLevel(t)>=e.max?1/0:qf(e,this.permLevel(t))}buyPerm(t){if(!ol[t])return!1;const n=this.permNextCost(t);return!Number.isFinite(n)||this.gold<n?!1:(this.gold-=n,this.perms[t]=this.permLevel(t)+1,this.save(),!0)}stageCleared(t){return Number(t)<=this.progress.cleared}stageUnlocked(t){return Number(t)<=Math.max(1,this.progress.cleared+1)}selectStage(t){const e=Math.max(1,Math.floor(Number(t)||1));return this.stageUnlocked(e)?(this.progress.selected=e,this.save(),!0):!1}completeStage(t){const e=Math.max(1,Math.floor(Number(t)||1));let n=null;return e>this.progress.cleared&&(this.progress.cleared=e,n=e+1),this.progress.selected<=e&&(this.progress.selected=e+1),this.save(),n}recordRun({time:t=0,wave:e=1,kills:n=0,level:s=1,win:r=!1}={}){this.runs+=1,r&&(this.wins+=1),this.best.time=Math.max(this.best.time,Math.floor(t)),this.best.wave=Math.max(this.best.wave,Math.floor(e)),this.best.kills=Math.max(this.best.kills,Math.floor(n)),this.best.level=Math.max(this.best.level,Math.floor(s)),this.save()}reset(){try{localStorage.removeItem(xo)}catch{}this.gold=oh,this.gems=lh,this.perms={},this.dragons=[],this.nextSerial=1,this.activeId=null,this.best={time:0,wave:1,kills:0,level:1},this.runs=0,this.wins=0,this.pulls=0,this.pending=[],this.progress={cleared:0,selected:1},this.seedStarter(),this.save()}}function ll(i){var t;return(t={common:0,rare:1,epic:2,legendary:3}[i])!=null?t:0}const Mi=Math.PI*2,vr={fire:{ko:"불꽃",accent:"#ff7a2e",rgb:"255,132,52",hot:"255,236,176"},ice:{ko:"얼음",accent:"#8fe6ff",rgb:"150,228,255",hot:"245,253,255"},forest:{ko:"숲",accent:"#ffd85e",rgb:"255,214,112",hot:"255,248,208",leaf:"150,227,106"},thunder:{ko:"번개",accent:"#b48cff",rgb:"180,140,255",hot:"246,238,255"},gold:{ko:"황금",accent:"#ffcf4d",rgb:"255,206,80",hot:"255,247,206"},diamond:{ko:"다이아",accent:"#a9ecff",rgb:"172,236,255",hot:"255,255,255"},white:{ko:"하양",accent:"#ffe6c2",rgb:"255,232,198",hot:"255,255,255"},spotted:{ko:"점박이",accent:"#9ff5dc",rgb:"160,245,222",hot:"255,255,255"}};function Di(i,t){const e=document.createElement("canvas");return e.width=Math.max(1,Math.round(i)),e.height=Math.max(1,Math.round(t)),e}function Kf(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function hc(i){let t=2166136261;for(let e=0;e<i.length;e++)t^=i.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}const os=(i,t,e)=>i<t?t:i>e?e:i;function Xu(i,t=40){if(!i)return null;let e;try{e=i.getContext("2d",{willReadFrequently:!0}).getImageData(0,0,i.width,i.height).data}catch{return null}const n=i.width,s=i.height;let r=0,a=0,o=0;for(let l=0;l<s;l++)for(let c=0;c<n;c++)e[(l*n+c)*4+3]<t||(r+=c,a+=l,o++);return o<6?null:{x:r/o/n,y:a/o/s}}function $u(i){const t=i.width,e=i.height;let n;try{n=i.getContext("2d",{willReadFrequently:!0}).getImageData(0,0,t,e).data}catch{return null}const s=new Float32Array(t).fill(1),r=new Float32Array(t).fill(0),a=new Float32Array(e).fill(0),o=new Float32Array(e).fill(1);let l=0,c=.5,h=1;for(let u=0;u<e;u++){const p=u/e;for(let v=0;v<t;v++){if(n[(u*t+v)*4+3]<26)continue;l++;const g=v/t;p<s[v]&&(s[v]=p),p>r[v]&&(r[v]=p),g>a[u]&&(a[u]=g),g<o[u]&&(o[u]=g),p<h&&(h=p,c=g)}}if(!l)return null;const d=[];for(let u=0;u<t;u+=2)s[u]<.94&&r[u]>0&&d.push({x:u/t,y:s[u]});const f=[];for(let u=0;u<e;u+=2)a[u]>.03&&f.push({x:a[u],y:u/e});return{crest:d,back:f,head:{x:c,y:h}}}const tr=new Map;function ts(i,t){let e=tr.get(i);if(!e)for(e=t(),tr.set(i,e);tr.size>24;)tr.delete(tr.keys().next().value);return e}function cl(i){return ts(`glow:${i}`,()=>{const e=Di(96,96),n=e.getContext("2d"),s=n.createRadialGradient(96/2,96/2,0,96/2,96/2,96/2);return s.addColorStop(0,"rgba(255,255,255,0.95)"),s.addColorStop(.16,`rgba(${i},0.92)`),s.addColorStop(.48,`rgba(${i},0.34)`),s.addColorStop(1,`rgba(${i},0)`),n.fillStyle=s,n.fillRect(0,0,96,96),e})}function qu(i){return ts(`dot:${i}`,()=>{const e=Di(64,64),n=e.getContext("2d"),s=n.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);return s.addColorStop(0,`rgba(${i},0.95)`),s.addColorStop(.4,`rgba(${i},0.55)`),s.addColorStop(1,`rgba(${i},0)`),n.fillStyle=s,n.fillRect(0,0,64,64),e})}function hl(i){return ts(`star:${i}`,()=>{const e=Di(96,96),n=e.getContext("2d"),s=96/2,r=n.createRadialGradient(s,s,0,s,s,s);r.addColorStop(0,"rgba(255,255,255,0.8)"),r.addColorStop(.22,`rgba(${i},0.32)`),r.addColorStop(1,`rgba(${i},0)`),n.fillStyle=r,n.fillRect(0,0,96,96),n.globalCompositeOperation="lighter",n.fillStyle=`rgba(${i},0.95)`,n.beginPath();for(let a=0;a<8;a++){const o=-Math.PI/2+a*Math.PI/4,l=a%2===0?s*.96:s*.16,c=s+Math.cos(o)*l,h=s+Math.sin(o)*l;a===0?n.moveTo(c,h):n.lineTo(c,h)}return n.closePath(),n.fill(),e})}function Jf(i){return ts(`shaft:${i}`,()=>{const n=Di(192,448),s=n.getContext("2d"),r=s.createLinearGradient(0,0,192,0);r.addColorStop(0,`rgba(${i},0)`),r.addColorStop(.16,`rgba(${i},0.08)`),r.addColorStop(.3,`rgba(${i},0.3)`),r.addColorStop(.42,`rgba(${i},0.62)`),r.addColorStop(.5,`rgba(${i},0.72)`),r.addColorStop(.58,`rgba(${i},0.62)`),r.addColorStop(.7,`rgba(${i},0.3)`),r.addColorStop(.84,`rgba(${i},0.08)`),r.addColorStop(1,`rgba(${i},0)`),s.fillStyle=r,s.fillRect(0,0,192,448);const a=s.createLinearGradient(0,0,0,448);return a.addColorStop(0,"rgba(0,0,0,0.95)"),a.addColorStop(.4,"rgba(0,0,0,0.55)"),a.addColorStop(.8,"rgba(0,0,0,0.12)"),a.addColorStop(1,"rgba(0,0,0,0)"),s.globalCompositeOperation="destination-in",s.fillStyle=a,s.fillRect(0,0,192,448),s.globalCompositeOperation="source-over",n})}function Qf(i){return ts(`beam:${i}`,()=>{const n=Di(128,320),s=n.getContext("2d"),r=s.createLinearGradient(0,0,0,320);r.addColorStop(0,`rgba(${i},0.9)`),r.addColorStop(.55,`rgba(${i},0.4)`),r.addColorStop(1,`rgba(${i},0)`),s.fillStyle=r,s.fillRect(0,0,128,320);const a=s.createLinearGradient(0,0,128,0);return a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(.34,"rgba(0,0,0,0.45)"),a.addColorStop(.5,"rgba(0,0,0,1)"),a.addColorStop(.66,"rgba(0,0,0,0.45)"),a.addColorStop(1,"rgba(0,0,0,0)"),s.globalCompositeOperation="destination-in",s.fillStyle=a,s.fillRect(0,0,128,320),n})}function Yu(){return ts("snowflake",()=>{const t=Di(64,64),e=t.getContext("2d"),n=e.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.24,"rgba(240,248,255,0.92)"),n.addColorStop(.45,"rgba(198,222,242,0.8)"),n.addColorStop(.68,"rgba(160,190,215,0.42)"),n.addColorStop(.88,"rgba(140,172,200,0.14)"),n.addColorStop(1,"rgba(130,165,195,0)"),e.fillStyle=n,e.fillRect(0,0,64,64),t})}function Zu(i){return ts(`mist:${i}`,()=>{const e=Di(256,256),n=e.getContext("2d"),s=n.createRadialGradient(256/2,256/2,0,256/2,256/2,256/2);return s.addColorStop(0,`rgba(${i},0.55)`),s.addColorStop(.45,`rgba(${i},0.26)`),s.addColorStop(1,`rgba(${i},0)`),n.fillStyle=s,n.fillRect(0,0,256,256),e})}function Ye(i,t){return i==="dot"?qu(t):i==="snow"?Yu():i==="star"?hl(t):i==="beam"?Qf(t):i==="shaft"?Jf(t):i==="mist"?Zu(t):cl(t)}const Ti=new Set,jf=3;let vo=null;function tp(i){vo||(vo=Di(16,20));const t=vo.getContext("2d",{willReadFrequently:!0});t.clearRect(0,0,16,20);try{t.drawImage(i,0,0,16,20)}catch{return 0}const e=t.getImageData(0,0,16,20).data;let n=0;for(let s=0;s<e.length;s+=4)n+=e[s+3]*(1+s%11)+e[s];return n}class ep{constructor(t,{element:e="white",profile:n=null,seed:s=1}={}){ih(this,"_loop",t=>{if(!this.running)return;if(!this.canvas.isConnected){this.stop();return}this.last||(this.last=t);let e=(t-this.last)/1e3;this.last=t,e>0||(e=0),e=Math.min(.05,e),this.t+=e,this.frames%30===29&&this._fit()&&this._init(),this.draw(e),this.frames++,this.raf=requestAnimationFrame(this._loop)});this.canvas=t,this.ctx=t.getContext("2d"),this.element=vr[e]||vr[e==="golden"?"gold":"white"],this.key=vr[e]?e:"white",this.profile=n,this.rand=Kf(s||1),this.reduce=!1;try{this.reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{}this.frames=0,this.t=0,this.running=!1,this.raf=0,this.last=0,this.W=0,this.H=0,this.k=1,this.parts=[],this.sparks=[],this.embers=[],this.flakes=[],this.puffs=[],this.motes=[],this.arcs=[],this.beams=[],this.mist=[],this.spawnAcc=0,this.nextBolt=.4,this._fit(),this._init()}_fit(){const t=this.canvas.getBoundingClientRect(),e=t.width||this.canvas.clientWidth||320,n=t.height||e*1.25;let s=1;try{s=Math.min(window.devicePixelRatio||1,2)}catch{s=1}const r=Math.min(s,520/Math.max(1,e)),a=Math.round(e*r),o=Math.round(n*r);if(a===this.W&&o===this.H)return!1;let l=!1;return this.W&&Math.abs(a/o-this.W/this.H)>.02&&(l=!0),this.W=a,this.H=o,this.canvas.width=a,this.canvas.height=o,this.k=Math.max(.55,a/360),l}_r(){return this.rand()}_edge(){const t=this.profile;return!t||!t.crest.length?null:t}_edgePick(t=.5){const e=this._edge();if(!e)return{x:.5,y:.4};let s=this._r()<t||!e.back.length?e.crest:e.back;if(this.key==="fire"||this.key==="thunder"||this.key==="gold"){const r=s.filter(a=>a.y<.82);r.length&&(s=r)}return s[Math.floor(this._r()*s.length)%s.length]}_init(){const t=this.W,e=this.H,n=this.k,s=()=>this._r();if(this.parts=[],this.sparks=[],this.embers=[],this.arcs=[],this.spawnAcc=0,this.nextBolt=.3+s()*.5,this.flakes=[],this.puffs=[],this.key==="ice"){const l=t*e,c=Math.round(os(l/2400,60,170)),h=Math.round(os(l/5200,30,76)),d=Math.round(os(l/34e3,7,14));for(let f=0;f<c;f++)this.flakes.push(this._newSnow(0,!0));for(let f=0;f<h;f++)this.flakes.push(this._newSnow(1,!0));for(let f=0;f<d;f++)this.puffs.push(this._newSnow(2,!0))}this.motes=[];const r=this.key==="white"||this.key==="spotted"?20:26;for(let l=0;l<r;l++)this.motes.push(this._newMote(!0));if(this.beams=[],this.key==="forest")for(let l=0;l<4;l++)this.beams.push({x:t*(.55+s()*.5),y:-e*(.04+s()*.06),w:(74+s()*74)*n,len:e*(1.1+s()*.45),a:.06+s()*.05,ang:.62+(s()-.5)*.2,ph:s()*Mi});this.mist=[];const a=this.key==="ice",o=a?8:3;for(let l=0;l<o;l++)this.mist.push({x:s()*t,y:e*(a?.42+s()*.6:.45+s()*.5),r:(a?92+s()*108:110+s()*120)*n,sx:a?1.9+s()*1.3:1,sy:a?.4+s()*.26:1,a:a?.07+s()*.06:.03+s()*.05,sp:(a?24+s()*32:6+s()*14)*n,ph:s()*Mi})}_newSnow(t,e=!1){const n=this.W,s=this.H,r=this.k,a=()=>this._r(),o=t===0?{r:(1.6+a()*2)*r,vy:(30+a()*40)*r,vx:-(5+a()*12)*r,sway:(9+a()*16)*r,a:.42+a()*.3}:t===1?{r:(5+a()*4)*r,vy:(40+a()*50)*r,vx:-(7+a()*16)*r,sway:(12+a()*24)*r,a:.55+a()*.3}:{r:(12+a()*13)*r,vy:(54+a()*50)*r,vx:-(18+a()*26)*r,sway:(22+a()*34)*r,a:.1+a()*.08};return{tier:t,x:e?a()*n:a()*n*1.15,y:e?a()*s:-30*r-a()*s*.25,...o,sw:1.05+a()*1.9,ph:a()*Mi,tw:.5+a()*1.6}}_newMote(t=!1){const e=this.W,n=this.H,s=this.k,r=this.key!=="ice"&&this.key!=="forest",a=this._edgePick(.6);return{x:t?this._r()*e:(a.x+(this._r()-.5)*.1)*e,y:t?this._r()*n:a.y*n+(this._r()-.5)*n*.1,vx:(this._r()-.5)*10*s,vy:(r?-1:1)*(8+this._r()*22)*s,r:(1.6+this._r()*3.4)*s,ph:this._r()*Mi,tw:.6+this._r()*1.8}}start(){return this.running?this:((!this.W||!this.H)&&this._fit(),this.reduce?(this._prewarm(),this.draw(1/60),this.frames=1,this):(this.running=!0,this.last=0,this.raf=requestAnimationFrame(this._loop),this))}stop(){return this.running=!1,this.raf&&cancelAnimationFrame(this.raf),this.raf=0,Ti.delete(this),this}_prewarm(){for(let t=0;t<60;t++)this.t+=1/30,this._step(1/30)}_step(t){const e=this.W,n=this.H,s=this.k,r=()=>this._r();if(this.key==="fire"){for(this.spawnAcc+=t*(70+90*s);this.spawnAcc>=1;){this.spawnAcc-=1;const a=this._edgePick(.62);this.parts.push({x:a.x*e+(r()-.5)*6*s,y:a.y*n+(r()-.5)*4*s,vx:(r()-.5)*26*s,vy:-(38+r()*62)*s,life:0,ttl:.34+r()*.5,w:(10+r()*15)*s,h:(20+r()*30)*s,ph:r()*Mi})}for(let a=this.parts.length-1;a>=0;a--){const o=this.parts[a];if(o.life+=t,o.life>=o.ttl){this.parts.splice(a,1);continue}o.x+=(o.vx+Math.sin(this.t*7+o.ph)*20*s)*t,o.y+=o.vy*t,o.vy*=1-1.1*t}if(r()<t*16){const a=this._edgePick(.6);a.y<.86&&this.embers.push({x:a.x*e,y:a.y*n,vx:(r()-.5)*16*s,vy:-(26+r()*46)*s,life:0,ttl:1.4+r()*1.6,r:(1.3+r()*2.2)*s,ph:r()*Mi})}for(let a=this.embers.length-1;a>=0;a--){const o=this.embers[a];if(o.life+=t,o.life>=o.ttl){this.embers.splice(a,1);continue}o.x+=(o.vx+Math.sin(this.t*2.4+o.ph)*12*s)*t,o.y+=o.vy*t}}if(this.key==="ice"){const a=Math.sin(this.t*.42)*.62+Math.sin(this.t*1.17+.8)*.38,o=l=>{const c=(l.tier===0?30:l.tier===1?22:15)*s*a;l.x+=(l.vx+c+Math.sin(this.t*l.sw+l.ph)*l.sway)*t,l.y+=l.vy*t};for(const l of this.flakes){o(l);const c=l.r*4+26*s;if(l.y>n+c||l.x<-c||l.x>e+c){const h=this._newSnow(l.tier,!1);l.x=h.x,l.y=-c,l.vx=h.vx,l.vy=h.vy,l.sway=h.sway,l.r=h.r,l.a=h.a,l.sw=h.sw,l.ph=h.ph,l.tw=h.tw}}for(const l of this.puffs){o(l);const c=l.r*3+40*s;if(l.y>n+c||l.x<-c||l.x>e+c){const h=this._newSnow(2,!1);l.x=h.x,l.y=-c,l.vx=h.vx,l.vy=h.vy,l.sway=h.sway,l.r=h.r,l.a=h.a,l.sw=h.sw,l.ph=h.ph}}}if(this.key==="thunder"){if(this.nextBolt-=t,this.nextBolt<=0){this.nextBolt=.24+r()*.85;for(let a=0;a<(r()<.35?2:1);a++){const o=this._edgePick(.5),l={x:o.x*e,y:o.y*n},c=-1.1+r()*2.2,h=[l];let{x:d,y:f}=l;const u=6+Math.floor(r()*5);for(let p=0;p<u;p++){const v=(5+r()*9)*s,m=c+(r()-.5)*1.9;d+=Math.cos(m)*v,f+=Math.sin(m)*v*.85+v*.25,h.push({x:d,y:f})}this.arcs.push({pts:h,life:0,ttl:.16+r()*.2,flick:r()*Mi});for(let p=0;p<6;p++){const v=r()*Mi,m=(50+r()*150)*s;this.sparks.push({x:d,y:f,vx:Math.cos(v)*m,vy:Math.sin(v)*m,life:0,ttl:.24+r()*.36,r:(.8+r()*1.6)*s})}}}for(let a=this.arcs.length-1;a>=0;a--)this.arcs[a].life+=t,this.arcs[a].life>=this.arcs[a].ttl&&this.arcs.splice(a,1);for(let a=this.sparks.length-1;a>=0;a--){const o=this.sparks[a];if(o.life+=t,o.life>=o.ttl){this.sparks.splice(a,1);continue}o.x+=o.vx*t,o.y+=o.vy*t,o.vx*=1-2.4*t,o.vy*=1-2.4*t}}if(this.key==="diamond"){if(r()<t*5.2){const a=this._edgePick(.55);this.arcs.push({x:a.x*e+(r()-.5)*26*s,y:a.y*n+(r()-.5)*26*s,s:(3+r()*7)*s,life:0,ttl:.34+r()*.42,hue:r()*360,rot:r()*.5})}for(let a=this.arcs.length-1;a>=0;a--)this.arcs[a].life+=t,this.arcs[a].life>=this.arcs[a].ttl&&this.arcs.splice(a,1)}if(this.key==="gold"){if(r()<t*3.2){const a=this._edgePick(.6);this.arcs.push({x:a.x*e+(r()-.5)*40*s,y:a.y*n+(r()-.5)*30*s,s:(6+r()*16)*s,life:0,ttl:.5+r()*.7})}for(let a=this.arcs.length-1;a>=0;a--)this.arcs[a].life+=t,this.arcs[a].life>=this.arcs[a].ttl&&this.arcs.splice(a,1)}for(const a of this.motes)if(a.x+=(a.vx+Math.sin(this.t*.9+a.ph)*7*s)*t,a.y+=a.vy*t,a.y<-20*s||a.y>n+20*s||a.x<-20*s||a.x>e+20*s){const o=this._newMote(!1);a.x=o.x,a.y=this.key==="ice"?-8*s:o.y,a.vx=o.vx,a.vy=o.vy,a.r=o.r,a.ph=o.ph,a.tw=o.tw}for(const a of this.mist)a.x+=a.sp*t,a.x-a.r*(a.sx||1)>e&&(a.x=-a.r*(a.sx||1))}draw(t){this._step(t);const e=this.ctx,n=this.W,s=this.H,r=this.k,a=this.element;e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.globalCompositeOperation="source-over",e.clearRect(0,0,n,s),e.imageSmoothingQuality="high";const o=cl(a.rgb),l=qu(a.rgb),c=cl(a.hot),h=this._edge();if(h){const d=Math.max(1,Math.floor(h.crest.length/16));e.globalCompositeOperation="lighter";for(let f=0;f<h.crest.length;f+=d){const u=h.crest[f],p=f*.7,v=(this.key==="fire"?.16:.1)+(this.key==="fire"?.09:.05)*Math.sin(this.t*3.4+p)+.03*Math.sin(this.t*8.1+p*1.7);e.globalAlpha=Math.max(0,v);const m=(this.key==="fire"?34:26)*r;e.drawImage(o,u.x*n-m,u.y*s-m,m*2,m*2)}}if(this.key==="fire"?this._paintFire(e,o,c,r):this.key==="ice"?this._paintIce(e,l,r):this.key==="forest"?this._paintForest(e,l,r):this.key==="thunder"?this._paintThunder(e,o,c,r):this.key==="gold"?this._paintGold(e,o,l,r):this.key==="diamond"?this._paintDiamond(e,o,r):this._paintMist(e,l,r),this.key!=="fire"&&this.key!=="forest"){e.globalCompositeOperation="source-over";const d=Zu(a.rgb);for(const f of this.mist){const u=f.r*(f.sx||1),p=f.r*(f.sy||1);e.globalAlpha=f.a*(.8+.2*Math.sin(this.t*.5+f.ph)),e.drawImage(d,f.x-u,f.y-p,u*2,p*2)}}e.globalAlpha=1,e.globalCompositeOperation="source-over"}_paintFire(t,e,n,s){t.globalAlpha=1,this.W;for(const r of this.parts){const a=r.life/r.ttl,o=Math.sin(Math.PI*Math.min(1,a))**.7,l=r.h*(.55+.6*(1-a)),c=r.w*(.75+.4*(1-a)),h=Math.sin(this.t*6.4+r.ph)*c*.34,d=r.x,f=r.y+l;t.globalCompositeOperation="lighter",t.globalAlpha=.5*o,t.drawImage(e,d-c*.95,f-l*1.05,c*1.9,l*1.4),t.globalCompositeOperation="source-over",t.fillStyle=`rgba(255,116,28,${.42*o})`,t.beginPath(),t.moveTo(d-c*.5,f),t.bezierCurveTo(d-c*.46,f-l*.45,d-c*.16+h*.5,f-l*.78,d+h*.7,f-l),t.bezierCurveTo(d+c*.24+h*.5,f-l*.7,d+c*.48,f-l*.34,d+c*.5,f),t.closePath(),t.fill(),t.globalCompositeOperation="lighter",t.globalAlpha=.5*o;const u=c*.42;t.drawImage(n,d-u*.5,f-l*.62,u,l*.62)}t.globalCompositeOperation="lighter";for(const r of this.embers){const a=r.life/r.ttl,o=Math.sin(Math.PI*Math.min(1,a))*(.55+.45*Math.sin(this.t*9+r.ph));t.globalAlpha=os(o,0,1)*.85;const l=r.r*3.2;t.drawImage(e,r.x-l,r.y-l,l*2,l*2)}t.globalAlpha=1,t.globalCompositeOperation="source-over"}_paintIce(t,e,n){const s=this._faceZone(),r=Yu();t.globalCompositeOperation="source-over";for(const a of this.puffs){let o=a.a*(.74+.26*Math.sin(this.t*.7+a.ph));s&&(o*=this._faceFade(a.x,a.y,s,.7)),t.globalAlpha=o;const l=a.r*2.2;t.save(),t.translate(a.x,a.y),t.rotate(-.3),t.drawImage(r,-l*.72,-l*.52,l*1.44,l*1.04),t.restore()}for(const a of this.flakes){let o=a.a*(.76+.24*Math.sin(this.t*a.tw+a.ph));a.tier===1&&s&&(o*=this._faceFade(a.x,a.y,s,.3)),t.globalAlpha=o;const l=a.r*2.4;a.tier===1?(t.save(),t.translate(a.x,a.y),t.rotate(-.3+Math.sin(this.t*.4+a.ph)*.08),t.drawImage(r,-l*.6,-l*.5,l*1.2,l),t.restore()):t.drawImage(r,a.x-l*.5,a.y-l*.5,l,l)}t.globalCompositeOperation="lighter",t.globalAlpha=.16;for(const a of this.flakes){if(a.tier!==1)continue;const o=a.r*1.7;t.drawImage(e,a.x-o*.5,a.y-o*.5,o,o)}t.globalAlpha=1,t.globalCompositeOperation="source-over"}_paintForest(t,e,n){t.globalAlpha=1;const s=this.W,r=this.H;t.globalCompositeOperation="lighter";const a=t.createRadialGradient(s*.97,-r*.1,0,s*.97,-r*.1,Math.max(s,r)*.95);a.addColorStop(0,"rgba(255,240,190,0.32)"),a.addColorStop(.3,"rgba(255,232,166,0.15)"),a.addColorStop(.66,"rgba(255,224,148,0.04)"),a.addColorStop(1,"rgba(255,216,136,0)"),t.fillStyle=a,t.fillRect(0,0,s,r);const o=Ye("shaft","255,234,176");for(const l of this.beams){const c=l.a*(.72+.28*Math.sin(this.t*.5+l.ph));t.save(),t.translate(l.x,l.y),t.rotate(l.ang+Math.sin(this.t*.35+l.ph)*.02),t.globalAlpha=c,t.drawImage(o,-l.w/2,0,l.w,l.len),t.restore()}this._carveFace(t,.6);for(const l of this.motes){const c=.35+.65*Math.abs(Math.sin(this.t*1.1+l.ph));t.globalAlpha=.42*c;const h=l.r*2.4;t.drawImage(e,l.x-h*.5,l.y-h*.5,h,h)}t.globalAlpha=1,t.globalCompositeOperation="source-over"}_faceZone(){const t=this.profile;return t?t.face?{x:t.face.x,y:t.face.y,rx:.3,ry:.24}:t.head?{x:os(t.head.x+.03,.1,.9),y:os(t.head.y+.14,.06,.92),rx:.3,ry:.24}:null:null}_faceFade(t,e,n,s=.7){const r=(t-n.x*this.W)/(n.rx*this.W),a=(e-n.y*this.H)/(n.ry*this.H),o=Math.min(1,Math.sqrt(r*r+a*a));return 1-s*.5*(1+Math.cos(Math.PI*o))}_carveFace(t,e=.55){const n=this._faceZone();if(!n)return;t.save(),t.globalCompositeOperation="destination-out",t.translate(n.x*this.W,n.y*this.H),t.scale(n.rx*this.W,n.ry*this.H);const s=t.createRadialGradient(0,0,0,0,0,1);s.addColorStop(0,`rgba(0,0,0,${e})`),s.addColorStop(.5,`rgba(0,0,0,${e*.72})`),s.addColorStop(.82,`rgba(0,0,0,${e*.22})`),s.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=s,t.fillRect(-1,-1,2,2),t.restore()}_paintThunder(t,e,n,s){t.globalAlpha=1;for(const r of this.arcs){const a=r.life/r.ttl,o=.62+.38*Math.abs(Math.sin(this.t*26+r.flick)),l=(1-a)**1.5*o,c=r.pts;t.globalCompositeOperation="lighter",t.lineJoin="round",t.lineCap="round",t.globalAlpha=l*.45,t.strokeStyle="rgba(150,102,255,0.9)",t.lineWidth=5.5*s,t.beginPath(),t.moveTo(c[0].x,c[0].y);for(let h=1;h<c.length;h++)t.lineTo(c[h].x,c[h].y);t.stroke(),t.globalAlpha=l,t.strokeStyle="rgba(250,246,255,0.95)",t.lineWidth=1.15*s,t.stroke()}t.globalCompositeOperation="lighter";for(const r of this.sparks){const a=r.life/r.ttl;t.globalAlpha=(1-a)*.85;const o=r.r*3;t.drawImage(n,r.x-o,r.y-o,o*2,o*2)}t.globalAlpha=1,t.globalCompositeOperation="source-over"}_paintGold(t,e,n,s){t.globalAlpha=1,this.W,this.H,t.globalCompositeOperation="lighter";for(const a of this.motes){const o=.3+.7*Math.abs(Math.sin(this.t*1.6+a.ph));t.globalAlpha=.5*o;const l=a.r*2.6;t.drawImage(n,a.x-l,a.y-l,l*2,l*2)}const r=hl("255,214,120");for(const a of this.arcs){const o=a.life/a.ttl,l=Math.sin(Math.PI*Math.min(1,o));t.globalAlpha=l*.9,t.drawImage(r,a.x-a.s,a.y-a.s,a.s*2,a.s*2)}t.globalAlpha=1,t.globalCompositeOperation="source-over"}_paintDiamond(t,e,n){t.globalAlpha=1;const s=hl("205,245,255");t.globalCompositeOperation="lighter";for(const r of this.arcs){const a=r.life/r.ttl,o=Math.sin(Math.PI*Math.min(1,a));t.save(),t.translate(r.x,r.y),t.rotate(r.rot+a*1.1);const l=r.s*(.55+.6*o);t.globalAlpha=o*.7,t.drawImage(s,-l,-l,l*2,l*2),t.restore();const c=(r.hue+a*140)%360;t.globalAlpha=o*.3,t.strokeStyle=`hsla(${c}, 100%, 86%, 0.9)`,t.lineWidth=.6*n,t.beginPath(),t.moveTo(r.x,r.y-r.s*.6),t.lineTo(r.x+r.s*.6,r.y),t.lineTo(r.x,r.y+r.s*.6),t.lineTo(r.x-r.s*.6,r.y),t.closePath(),t.stroke()}t.globalAlpha=1,t.globalCompositeOperation="source-over"}_paintMist(t,e,n){t.globalAlpha=1,t.globalCompositeOperation="source-over";for(const s of this.motes){const r=.3+.7*Math.abs(Math.sin(this.t*.9+s.ph));t.globalAlpha=.4*r;const a=s.r*2.6;t.drawImage(e,s.x-a,s.y-a,a*2,a*2)}t.globalAlpha=1}}function np(i,t={}){if(!i||!i.getContext)return null;if(Ti.size>=jf){const n=Ti.values().next().value;n&&(n.stop(),Ti.delete(n))}const e=new ep(i,t);return Ti.add(e),e.start(),e}function Zs(i){for(const t of[...Ti])(!i||i.contains(t.canvas))&&(t.stop(),Ti.delete(t))}function ip(){return[...Ti].map(i=>({element:i.key,running:i.running,frames:i.frames,reduced:i.reduce,size:[i.W,i.H],flakes:i.flakes.length,puffs:i.puffs.length,checksum:tp(i.canvas)}))}const sp=18,Pn=new Map,Rr=(()=>{try{const i=document.createElement("canvas").getContext("2d");return i.filter="blur(1px)",String(i.filter).indexOf("blur")===0}catch{return!1}})();function Pr(i,t){const e=document.createElement("canvas");return e.width=Math.max(1,Math.round(i)),e.height=Math.max(1,Math.round(t)),e}const er=new Map;function gn(i,t,e){const n=`${i}@${Math.round(t)}x${Math.round(e)}`;let s=er.get(n);if(!s||s.width!==Math.round(t)||s.height!==Math.round(e))for(s=Pr(t,e),er.set(n,s);er.size>24;)er.delete(er.keys().next().value);else s.getContext("2d").clearRect(0,0,s.width,s.height);return s}function ul(i){if(Pn.has(i)){const e=Pn.get(i);return Pn.delete(i),Pn.set(i,e),e}const t=new Promise(e=>{const n=new Image;n.decoding="async",n.onload=()=>e(n),n.onerror=()=>e(null),n.src=i});for(Pn.set(i,t);Pn.size>sp;){const e=Pn.keys().next().value;Pn.delete(e)}return t}async function uc(i,t,{small:e=!1}={}){const n=oc(i,t),s=[];for(const r of n){const a=e&&r.part.thumb?r.part.thumb:r.part.img,o=await ul(t+a);if(!o)return null;s.push({slot:r.layer,img:o})}return s}function rp(i,t){return uc(i,t).then(()=>!0)}function dl(i,t,e,n,s="blur"){const r=gn(s,t,e),a=r.getContext("2d");return Rr&&(a.filter=`blur(${n}px)`),a.imageSmoothingQuality="high",a.drawImage(i,0,0,t,e),r}function Ia(i,t,e,n=0,s="alpha"){const r=gn(s,t,e),a=r.getContext("2d");return n&&Rr&&(a.filter=`blur(${n}px)`),a.drawImage(i,0,0,t,e),a.filter="none",a.globalCompositeOperation="source-in",a.fillStyle="#fff",a.fillRect(0,0,t,e),a.globalCompositeOperation="source-over",r}function ch(i,t,e="masked"){const n=gn(e,i.width,i.height),s=n.getContext("2d");return s.drawImage(i,0,0),s.globalCompositeOperation="destination-in",s.drawImage(t,0,0),n}function Ku(i,t,e="sub"){const n=gn(e,i.width,i.height),s=n.getContext("2d");return s.drawImage(i,0,0),s.globalCompositeOperation="destination-out",s.drawImage(t,0,0),n}function ap(i){const e=Pr(12,15).getContext("2d",{willReadFrequently:!0});e.drawImage(i,0,0,12,15);const n=e.getImageData(0,0,12,15).data;let s=0;for(let r=0;r<n.length;r+=4)s+=(n[r]*.3+n[r+1]*.59+n[r+2]*.11)/255;return s/(n.length/4)}let _o=null;function op(i,t){if(!_o){const r=Pr(128,128),a=r.getContext("2d"),o=a.createImageData(128,128);for(let l=0;l<o.data.length;l+=4){const c=118+Math.random()*20;o.data[l]=o.data[l+1]=o.data[l+2]=c,o.data[l+3]=255}a.putImageData(o,0,0),_o=r}const e=gn("grain",i,t),n=e.getContext("2d"),s=n.createPattern(_o,"repeat");return n.fillStyle=s,n.fillRect(0,0,i,t),e}function lp(i,t,e){const n=gn(e,i.width,i.height),s=n.getContext("2d");return s.drawImage(i,0,0),s.globalCompositeOperation="source-in",s.fillStyle=`rgb(${t})`,s.fillRect(0,0,n.width,n.height),s.globalCompositeOperation="source-over",n}function cp(i){let t=i>>>0||1;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function hp(i,t,e,n,s,r,a){const o=vr[s]||vr.white,l=cp(r),c=Math.min(t,e)/100,h=Ia(n.body,t,e,0,"auraMask");let d=null;if(a){const v=dl(h,t,e,Math.max(2,t*.022),"auraSoft");d=Ku(v,h,"auraBand"),Ps(i,lp(d,o.rgb,"auraTint"),"screen",s==="fire"?.5:.36)}const f=(()=>{const v=gn("auraProf",80,100),m=v.getContext("2d",{willReadFrequently:!0});m.clearRect(0,0,80,100);for(const g of["body","horns","acc"])n[g]&&m.drawImage(n[g],0,0,80,100);return $u(v)})(),u=(()=>{if(n.eyes){const v=gn("auraFace",80,100),m=v.getContext("2d",{willReadFrequently:!0});m.clearRect(0,0,80,100),m.drawImage(n.eyes,0,0,80,100);const g=Xu(v);if(g)return{x:g.x,y:g.y,rx:.3,ry:.24}}return f&&f.head?{x:f.head.x+.03,y:Math.min(.92,f.head.y+.14),rx:.3,ry:.24}:null})(),p=(v,m,g)=>{if(!u)return 1;const x=(v-u.x*t)/(u.rx*t),y=(m-u.y*e)/(u.ry*e),_=Math.min(1,Math.sqrt(x*x+y*y));return 1-g*.5*(1+Math.cos(Math.PI*_))};if(i.save(),i.globalCompositeOperation="lighter",s==="fire"){const v=Ye("glow",o.rgb),m=Ye("glow",o.hot);if(f){const x=Math.max(1,Math.floor(f.crest.length/14));for(let y=0;y<f.crest.length;y+=x){const _=f.crest[y];if(_.y>.86)continue;const b=13*c*(.7+l()*.7),E=30*c*(.7+l()*.8);i.globalAlpha=.34+l()*.16,i.drawImage(v,_.x*t-b/2,_.y*e-E*.72,b,E)}for(let y=0;y<9;y++){const _=f.crest[Math.floor(l()*f.crest.length)];if(!_||_.y>.88)continue;const b=_.x*t,E=_.y*e+2*c,M=(2.5+l()*4)*c,S=(6+l()*10)*c,R=(l()-.5)*M*.8;i.globalAlpha=.4+l()*.25,i.fillStyle="rgba(255,124,34,1)",i.beginPath(),i.moveTo(b-M*.5,E),i.bezierCurveTo(b-M*.42,E-S*.45,b-M*.1+R,E-S*.8,b+R,E-S),i.bezierCurveTo(b+M*.2+R,E-S*.66,b+M*.44,E-S*.3,b+M*.5,E),i.closePath(),i.fill(),i.globalAlpha=.5+l()*.3,i.drawImage(m,b-M*.22,E-S*.62,M*.44,S*.58)}}const g=i.createLinearGradient(0,0,t*.75,e*.7);g.addColorStop(0,"rgba(255,150,60,0.16)"),g.addColorStop(.55,"rgba(255,110,40,0.05)"),g.addColorStop(1,"rgba(255,90,30,0)"),i.globalAlpha=1,i.fillStyle=g,i.fillRect(0,0,t,e)}else if(s==="ice"){const v=Ye("dot",o.rgb),m=Ye("snow",o.rgb),g=Ye("mist",o.rgb);i.globalCompositeOperation="source-over";for(let x=0;x<5;x++){const y=(60+l()*80)*c,_=y*(.2+l()*.16);i.globalAlpha=.05+l()*.05,i.drawImage(g,l()*t-y*.5,e*(.45+l()*.6)-_*.5,y,_)}for(let x=0;x<90;x++){const y=l(),_=y>.93,b=y>.55&&!_,E=_?(6+l()*8)*c:b?(2.2+l()*2.4)*c:(1+l()*1.6)*c,M=l()*t,S=l()*e;let R=_?.07+l()*.06:b?.34+l()*.34:.26+l()*.3;(_||b)&&(R*=p(M,S,_?.72:.4)),i.globalAlpha=R;const T=E*(_?2.6:3.1);i.drawImage(m,M-T*.5,S-T*.5,T,T)}i.globalCompositeOperation="lighter";for(let x=0;x<16;x++){const y=(1.4+l()*2)*c,_=l()*t,b=l()*e;i.globalAlpha=(.2+l()*.25)*p(_,b,.5),i.drawImage(v,_-y*1.6,b-y*1.6,y*3.2,y*3.2)}}else if(s==="forest"){const v=Ye("dot",o.rgb),m=Ye("mist","255,236,182"),g=gn("auraLight",t,e),x=g.getContext("2d");x.clearRect(0,0,t,e);const y=t*.93,_=-e*.06,b=Math.max(t,e)*.95,E=x.createRadialGradient(y,_,0,y,_,b);E.addColorStop(0,"rgba(255,242,196,0.34)"),E.addColorStop(.28,"rgba(255,234,172,0.16)"),E.addColorStop(.6,"rgba(255,226,150,0.055)"),E.addColorStop(1,"rgba(255,216,132,0)"),x.fillStyle=E,x.fillRect(0,0,t,e);const M=x.createRadialGradient(t*.74,e*.05,0,t*.74,e*.05,b*.55);if(M.addColorStop(0,"rgba(255,238,178,0.1)"),M.addColorStop(.55,"rgba(255,228,150,0.04)"),M.addColorStop(1,"rgba(255,220,140,0)"),x.fillStyle=M,x.fillRect(0,0,t,e),u){x.save(),x.globalCompositeOperation="destination-out",x.translate(u.x*t,u.y*e),x.scale(u.rx*t*1.1,u.ry*e*1.15);const S=x.createRadialGradient(0,0,0,0,0,1);S.addColorStop(0,"rgba(0,0,0,0.82)"),S.addColorStop(.55,"rgba(0,0,0,0.5)"),S.addColorStop(1,"rgba(0,0,0,0)"),x.fillStyle=S,x.fillRect(-1,-1,2,2),x.restore()}i.globalAlpha=1,i.drawImage(g,0,0);for(let S=0;S<26;S++){const R=(1.2+l()*2.2)*c,T=l()*t,N=l()*e;i.globalAlpha=(.18+l()*.3)*p(T,N,.6),i.drawImage(v,T-R*1.6,N-R*1.6,R*3.2,R*3.2)}for(let S=0;S<3;S++){const R=(26+l()*34)*c,T=R*(.5+l()*.3);i.globalAlpha=.045+l()*.035,i.drawImage(m,l()*t-R*.5,e*(.3+l()*.55)-T*.5,R,T)}}else if(s==="thunder"){const v=Ye("glow",o.hot),m=Ye("glow",o.rgb);if(f){const g=Math.max(1,Math.floor(f.crest.length/10));for(let x=0;x<f.crest.length;x+=g){const y=f.crest[x],_=(16+l()*12)*c;i.globalAlpha=.16+l()*.12,i.drawImage(m,y.x*t-_,y.y*e-_,_*2,_*2)}}for(let g=0;g<14;g++){const x=(1.4+l()*2.6)*c;i.globalAlpha=.4+l()*.5,i.drawImage(v,l()*t-x,l()*e-x,x*2,x*2)}}else if(s==="gold"){const v=Ye("glow",o.rgb),m=Ye("star","255,216,120"),g=f?f.head:{x:.35,y:.22},x=96*c;i.globalAlpha=.22,i.drawImage(v,g.x*t-x,g.y*e-x,x*2,x*2);for(let _=0;_<7;_++){const b=(2.5+l()*6)*c,E=l()*t,M=l()*e*.9;i.globalAlpha=.45+l()*.45,i.drawImage(m,E-b,M-b,b*2,b*2)}const y=Ye("dot",o.rgb);for(let _=0;_<20;_++){const b=(1.6+l()*3.6)*c;i.globalAlpha=.35+l()*.45,i.drawImage(y,l()*t-b,l()*e-b,b*2,b*2)}}else if(s==="diamond"){const v=Ye("star","210,245,255"),m=Ye("dot",o.rgb);for(let g=0;g<6;g++){const x=(1.1+l()*2)*c;i.globalAlpha=.3+l()*.2,i.drawImage(v,l()*t-x,l()*e*.9-x,x*2,x*2)}for(let g=0;g<10;g++){const x=(1.2+l()*2.6)*c;i.globalAlpha=.25+l()*.3,i.drawImage(m,l()*t-x,l()*e*.92-x,x*2,x*2)}}else{const v=Ye("mist",o.rgb);for(let g=0;g<3;g++){const x=(50+l()*60)*c;i.globalAlpha=.1+l()*.08,i.drawImage(v,l()*t-x,e*(.55+l()*.35)-x,x*2,x*2)}const m=Ye("dot",o.rgb);for(let g=0;g<14;g++){const x=(1.6+l()*3.2)*c;i.globalAlpha=.25+l()*.35,i.drawImage(m,l()*t-x,l()*e*.92-x,x*2,x*2)}}return i.restore(),d}function Ps(i,t,e,n){i.save(),i.globalCompositeOperation=e,i.globalAlpha=n,i.drawImage(t,0,0),i.restore()}function up(i,t,{finish:e=!0,grain:n=!0,element:s=null,seed:r=0}={}){const a=i.width,o=i.height,l=i.getContext("2d"),c={};for(const M of t)c[M.slot]=M.img;if(l.clearRect(0,0,a,o),l.imageSmoothingQuality="high",!c.bg)return!1;l.drawImage(c.bg,0,0,a,o);for(const M of["wings","body","eyes","horns","acc"]){const S=c[M];S&&l.drawImage(S,0,0,a,o)}if(s&&s!=="none"&&c.body&&hp(l,a,o,c,s,r,Rr),!e||!Rr||!c.body)return!0;const h=dl(c.bg,a,o,Math.max(2,a*.03),"env"),d=Ia(c.body,a,o,0,"bodyCrisp"),f=Ia(c.body,a,o,Math.max(1.5,a*.006),"bodySoft"),u=Ku(f,d,"band"),p=ch(h,u,"rim");Ps(l,p,"screen",.42);const v=(()=>{const M=gn("wrapMask",a,o),S=M.getContext("2d");return S.fillStyle="#fff",S.fillRect(0,0,a,o),S.globalCompositeOperation="destination-out",S.drawImage(dl(Ia(c.body,a,o,0,"bodyCrisp2"),a,o,Math.max(2,a*.012),"bodyBlur"),0,0),S.globalCompositeOperation="destination-in",S.drawImage(d,0,0),M})();Ps(l,ch(h,v,"wrap"),"lighter",.34);const m=ap(h),g=gn("tone",a,o),x=g.getContext("2d");x.filter=`brightness(${Math.min(2.4,1/Math.max(.2,m))})`,x.drawImage(h,0,0),Ps(l,g,"multiply",.3);const y=gn("bloom",a,o),_=y.getContext("2d");_.filter=`brightness(1.55) contrast(1.85) blur(${Math.max(2,a*.018)}px)`,_.drawImage(i,0,0),Ps(l,y,"screen",.28);const b=l.createLinearGradient(0,o*.8,0,o);b.addColorStop(0,"rgba(255,255,255,1)"),b.addColorStop(1,"rgba(96,96,104,1)"),l.save(),l.globalCompositeOperation="multiply",l.fillStyle=b,l.fillRect(0,o*.8,a,o*.2),l.restore(),n&&Ps(l,op(a,o),"overlay",.055);const E=l.createRadialGradient(a*.5,o*.44,Math.min(a,o)*.18,a*.5,o*.44,Math.max(a,o)*.78);return E.addColorStop(0,"rgba(255,255,255,1)"),E.addColorStop(.55,"rgba(238,238,238,1)"),E.addColorStop(1,"rgba(150,150,154,1)"),l.save(),l.globalCompositeOperation="multiply",l.fillStyle=E,l.fillRect(0,0,a,o),l.restore(),!0}function Ju(i,t,e,n={}){const s=gn("work",t,e);if(!up(s,i,n))return"";const a=gn("out",t,e),o=a.getContext("2d");Rr&&(o.filter="contrast(1.03) saturate(1.04)"),o.drawImage(s,0,0);try{const l=a.toDataURL("image/webp",.9);return l&&l.length>64?l:a.toDataURL("image/png")}catch{return""}}const ls=new Map;async function dp(i,t,e=480){const n=`${i.id}@${e}`;if(ls.has(n))return ls.get(n);const s=await uc(i,t);if(!s)return"";const r=Math.round(Math.min(640,Math.max(320,e))),a=gi(i),o=Ju(s,r,Math.round(r*5/4),{grain:!0,element:a,seed:hc(`${i.parts.body}|${i.parts.horns}|${i.parts.acc}`)});if(Qu(6),o)for(ls.set(n,o);ls.size>6;)ls.delete(ls.keys().next().value);return o}const cs=new Map;async function fp(i,t){const e=`${i.parts.body}|${i.parts.horns}|${i.parts.acc}`;if(cs.has(e))return cs.get(e);const n=Pr(80,100),s=n.getContext("2d",{willReadFrequently:!0});let r=!1;for(const o of["body","horns","acc"]){const l=qn[`${o}:${i.parts[o]}`];if(!l)continue;const c=await ul(t+l.img);c&&(s.drawImage(c,0,0,80,100),r=!0)}const a=r?$u(n):null;if(a){const o=qn[`eyes:${i.parts.eyes}`];if(o){const l=await ul(t+o.img);if(l){const c=Pr(80,100);c.getContext("2d",{willReadFrequently:!0}).drawImage(l,0,0,80,100);const d=Xu(c);d&&(a.face=d)}}for(cs.set(e,a);cs.size>24;)cs.delete(cs.keys().next().value)}return a}function Qu(i=6){for(;Pn.size>i;)Pn.delete(Pn.keys().next().value)}const Mo=new Map,ju="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";async function td(i,t,e=240){const n=`${i.id}@${e}`;if(Mo.has(n))return Mo.get(n);const s=await uc(i,t,{small:e<=256});if(!s)return"";const r=Ju(s,e,Math.round(e*5/4),{grain:e>256,element:gi(i),seed:hc(`${i.parts.body}|${i.parts.horns}|${i.parts.acc}`)});return r&&Mo.set(n,r),r}const pp={common:1,rare:1.18,epic:1.42,legendary:1.75},Nn={fire:{ko:"불꽃",icon:"🔥",color:"#ff8a3c",glow:"rgba(255,138,60,.65)",basicName:"관통 화염구",basicDesc:"가장 가까운 적을 향해 꿰뚫는 화염구를 쏘고, 명중한 적을 불태웁니다.",skillName:"작열의 오라",skillDesc:"드래곤 주위가 불타는 고리로 덮여, 닿는 모든 적에게 지속 피해를 줍니다.",base:{hp:108,atk:14,aspd:1.12,crit:.05,speed:5},skill:{kind:"aura",cd:.8,radius:3.1,mult:.5,label:"화상"}},ice:{ko:"얼음",icon:"❄️",color:"#8fe6ff",glow:"rgba(143,230,255,.6)",basicName:"서리 파편",basicDesc:"부채꼴로 얼음 파편 3개를 흩뿌려 적을 느려지게 합니다.",skillName:"빙결의 회오리",skillDesc:"넓은 냉기 고리가 퍼지며 적을 얼려 이동 속도를 크게 떨어뜨립니다.",base:{hp:116,atk:11.5,aspd:1.2,crit:.05,speed:4.9},skill:{kind:"blizzard",cd:1.1,radius:4.4,mult:.42,slow:.5,label:"빙결"}},thunder:{ko:"번개",icon:"⚡",color:"#bb8cff",glow:"rgba(187,140,255,.65)",basicName:"뇌광 탄환",basicDesc:"매우 빠른 번개 탄을 연사합니다.",skillName:"연쇄 번개",skillDesc:"번개가 적들 사이를 튕기며 최대 4명에게 연쇄 피해를 줍니다.",base:{hp:100,atk:12,aspd:1.42,crit:.06,speed:5.3},skill:{kind:"chain",cd:3,radius:6.5,mult:.95,jumps:4,label:"감전"}},forest:{ko:"숲",icon:"🌿",color:"#a6d37e",glow:"rgba(166,211,126,.6)",basicName:"가시 잎사귀",basicDesc:"적을 추적하는 가시 잎을 날려 보냅니다.",skillName:"독 포자 & 재생",skillDesc:"독 포자를 퍼뜨려 지속 피해를 주고, 드래곤은 매초 체력을 회복합니다.",base:{hp:132,atk:10.5,aspd:1.15,crit:.04,speed:4.8},skill:{kind:"spores",cd:1,radius:3.4,mult:.3,regen:.018,label:"독"}},gold:{ko:"황금",icon:"👑",color:"#ffd35c",glow:"rgba(255,211,92,.65)",basicName:"황금 파동",basicDesc:"무겁고 느리지만 강력한 황금 구체를 발사합니다.",skillName:"황금 방패",skillDesc:"보호막을 얻고, 황금 충격파로 주변을 밀쳐내며 골드를 더 얻습니다.",base:{hp:128,atk:16.5,aspd:.92,crit:.05,speed:4.7},skill:{kind:"shield",cd:4.2,radius:3.8,mult:.75,shield:.22,gold:.12,label:"보호막"}},diamond:{ko:"다이아",icon:"💎",color:"#dff3ff",glow:"rgba(223,243,255,.7)",basicName:"프리즘 랜스",basicDesc:"관통력 높은 프리즘 창을 발사하며 치명타 확률이 높습니다.",skillName:"스타버스트",skillDesc:"여덟 갈래 프리즘 광선이 사방으로 뻗어 적을 꿰뚫습니다.",base:{hp:96,atk:13,aspd:1.18,crit:.12,speed:5.1},skill:{kind:"starburst",cd:3.2,radius:7,mult:.72,rays:8,label:"관통"}},white:{ko:"하양",icon:"🤍",color:"#ffe6c2",glow:"rgba(255,230,194,.6)",basicName:"빛의 깃털",basicDesc:"빠른 빛의 깃털을 쏘아 적을 밀쳐냅니다.",skillName:"성스러운 파동",skillDesc:"충격파가 퍼지며 주변 적을 강하게 밀어내고 피해를 줍니다.",base:{hp:112,atk:11,aspd:1.34,crit:.05,speed:5.2},skill:{kind:"shockwave",cd:2.6,radius:4.6,mult:.66,push:5.5,label:"밀치기"}},spotted:{ko:"점박이",icon:"🩵",color:"#9ff5dc",glow:"rgba(159,245,220,.6)",basicName:"튕기는 구슬",basicDesc:"적에 부딪히면 튕겨 나가는 에너지 구슬을 발사합니다.",skillName:"질풍 가속",skillDesc:"순간적으로 이동·공격 속도가 폭발하고, 회전 구슬이 주변을 지킵니다.",base:{hp:104,atk:11,aspd:1.26,crit:.05,speed:5.6},skill:{kind:"haste",cd:5,radius:2.6,mult:.5,haste:.55,label:"가속"}}},mp={bg:{key:"move",label:"이동속도",unit:.03},wings:{key:"aspd",label:"공격속도",unit:.05},body:{key:"hp",label:"최대 체력",unit:.06},eyes:{key:"crit",label:"치명타",unit:.03},horns:{key:"skill",label:"스킬 피해",unit:.08},acc:{key:"gold",label:"골드 획득",unit:.06}},gp={common:1,rare:1.4,epic:1.9,legendary:2.5},xp={bg:"배경",wings:"날개",body:"몸",eyes:"눈",horns:"뿔",acc:"장식"};function ed(i){return["wings","body","eyes","horns","acc","bg"].map(t=>{const e=qn[`${t}:${i.parts[t]}`],n=mp[t],s=gp[e?e.rarity:"common"]||1,r=n.unit*s*100;return{slot:t,slotKo:xp[t],name:e?e.name:"-",element:e?e.element:"white",rarity:e?e.rarity:"common",key:n.key,label:n.label,pct:Math.round(r*10)/10}})}function vp(i){return i.reduce((t,e)=>t+e.pct,0)/100}function Ns(i,{perms:t={},run:e=null}={}){const n=gi(i),s=Nn[n]||Nn.white,r=pp[i.rarity]||1,a=ed(i),o=_=>vp(a.filter(b=>b.key===_)),l=(_,b)=>(t[_]||0)*b,c=e||{},h=_=>c.levels&&c.levels[_]||0,d=o("hp")+l("hp",hs.hp)+h("maxhp")*.18,f=l("atk",hs.atk)+h("atk")*.22+(c.skillBoost||0)*0,u=o("aspd")+l("aspd",hs.aspd)+h("aspd")*.15+(c.haste||0),p=o("move")+l("move",hs.move)+h("move")*.12,v=o("crit")+h("crit")*.07,m=o("skill")+h("skill")*.25,g=o("gold")+l("gold",hs.gold)+h("gold")*.25,x=s.base.hp*r*(1+d);return{element:n,elementMeta:s,rarity:i.rarity,rarityMult:r,parts:a,maxHp:Math.round(x),atk:s.base.atk*r*(1+f),aspd:s.base.aspd*(1+u),crit:Math.min(.85,s.base.crit+v),critMul:1.9+(i.rarity==="legendary"?.25:0),speed:s.base.speed*(1+p),magnet:4.2*(1+l("magnet",hs.magnet)+h("magnet")*.35),skillMult:1+m,skillRadius:1+h("skillSize")*.18,skillCd:Math.max(.45,1-h("cdr")*.08),goldMul:1+g,xpMul:1+h("gold")*.1,pierce:h("pierce"),projectiles:1+h("proj"),regen:h("regen")*.007,evolved:h("evolve")>0,attackRange:13,skill:s.skill,basicName:s.basicName,skillName:s.skillName}}const hs=Object.fromEntries(Object.values(ol).map(i=>[i.id,i.unit]));const dc="187",_p=0,hh=1,Mp=2,Da=1,yp=2,mr=3,zn=0,xn=1,De=2,Us=0,_r=1,xe=2,uh=3,dh=4,Sp=5,Ls=100,bp=101,wp=102,Ep=103,Ap=104,Tp=200,Cp=201,Rp=202,Pp=203,nd=204,id=205,Lp=206,Ip=207,Dp=208,Np=209,Up=210,Fp=211,Op=212,kp=213,Bp=214,fl=0,pl=1,ml=2,Lr=3,gl=4,xl=5,vl=6,_l=7,fc=0,zp=1,Gp=2,ui=0,sd=1,rd=2,ad=3,od=4,ld=5,cd=6,hd=7,ud=300,Hs=301,Ir=302,yo=303,So=304,Dr=1e3,Un=1001,Ml=1002,Qe=1003,Hp=1004,Qr=1005,rn=1006,bo=1007,Kn=1008,Mn=1009,dd=1010,fd=1011,Nr=1012,pc=1013,Qn=1014,Fn=1015,jn=1016,mc=1017,gc=1018,Vs=1020,pd=35902,md=35899,gd=1021,xd=1022,On=1023,Pi=1026,Ci=1027,xc=1028,vc=1029,Ki=1030,_c=1031,Mc=1033,Na=33776,Ua=33777,Fa=33778,Oa=33779,yl=35840,Sl=35841,bl=35842,wl=35843,El=36196,Al=37492,Tl=37496,Cl=37488,Rl=37489,za=37490,Pl=37491,Ll=37808,Il=37809,Dl=37810,Nl=37811,Ul=37812,Fl=37813,Ol=37814,kl=37815,Bl=37816,zl=37817,Gl=37818,Hl=37819,Vl=37820,Wl=37821,Xl=36492,$l=36494,ql=36495,Yl=36283,Zl=36284,Ga=36285,Kl=36286,Vp=3200,Ha=0,Wp=1,Yn="",pn="srgb",Va="srgb-linear",Wa="linear",Se="srgb",wo=7680,Xp=519,$p=512,qp=513,Yp=514,vd=515,Zp=516,Kp=517,_d=518,Md=519,yd=35044,Sn=35048,fh="300 es",kn=2e3,Ur=2001;function Jp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Xa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qp(){const i=Xa("canvas");return i.style.display="block",i}const ph={};function $a(...i){const t="THREE."+i.shift();console.log(t,...i)}function Sd(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xt(...i){i=Sd(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ge(...i){i=Sd(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ka(...i){const t=i.join(" ");t in ph||(ph[t]=!0,Xt(...i))}function jp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const t0={[fl]:fl,[ml]:vl,[gl]:gl,[Lr]:xl,[pl]:pl,[vl]:ml,[_l]:_l,[xl]:Lr};class es{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Eo=Math.PI/180,Jl=180/Math.PI;function Ni(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function e0(i,t){return(i%t+t)%t}function Ao(i,t,e){return(1-e)*i+e*t}function n0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function eo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bd(i,t){if(t.constructor===Float32Array)return i;const e=eo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function wd(i,t){if(t.constructor===Float32Array)return i;const e=eo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const Hc=class Hc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hc.prototype.isVector2=!0;let bt=Hc;class ns{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[a+0],u=r[a+1],p=r[a+2],v=r[a+3];if(d!==v||l!==f||c!==u||h!==p){let m=l*f+c*u+h*p+d*v;m<0&&(f=-f,u=-u,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){const x=Math.acos(m),y=Math.sin(x);g=Math.sin(g*x)/y,o=Math.sin(o*x)/y,l=l*g+f*o,c=c*g+u*o,h=h*g+p*o,d=d*g+v*o}else{l=l*g+f*o,c=c*g+u*o,h=h*g+p*o,d=d*g+v*o;const x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],f=r[a+1],u=r[a+2],p=r[a+3];return t[e]=o*p+h*d+l*u-c*f,t[e+1]=l*p+h*f+c*d-o*u,t[e+2]=c*p+h*u+o*f-l*d,t[e+3]=h*p-o*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),f=l(n/2),u=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"YXZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"ZXY":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"ZYX":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"YZX":this._x=f*h*d+c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d-f*u*p;break;case"XZY":this._x=f*h*d-c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d+f*u*p;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+o+d;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>d){const u=2*Math.sqrt(1+n-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>d){const u=2*Math.sqrt(1+o-n-d);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{const u=2*Math.sqrt(1+d-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Vc=class Vc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(mh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(mh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return To.copy(this).projectOnVector(t),this.sub(To)}reflect(t){return this.sub(To.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vc.prototype.isVector3=!0;let U=Vc;const To=new U,mh=new ns,Wc=class Wc{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],p=n[8],v=s[0],m=s[3],g=s[6],x=s[1],y=s[4],_=s[7],b=s[2],E=s[5],M=s[8];return r[0]=a*v+o*x+l*b,r[3]=a*m+o*y+l*E,r[6]=a*g+o*_+l*M,r[1]=c*v+h*x+d*b,r[4]=c*m+h*y+d*E,r[7]=c*g+h*_+d*M,r[2]=f*v+u*x+p*b,r[5]=f*m+u*y+p*E,r[8]=f*g+u*_+p*M,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,f=o*l-h*r,u=c*r-a*l,p=e*d+n*f+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=d*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=u*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ka("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Co.makeScale(t,e)),this}rotate(t){return ka("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Co.makeRotation(-t)),this}translate(t,e){return ka("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Co.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Wc.prototype.isMatrix3=!0;let Yt=Wc;const Co=new Yt,gh=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xh=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function i0(){const i={enabled:!0,workingColorSpace:Va,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Se&&(s.r=di(s.r),s.g=di(s.g),s.b=di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Se&&(s.r=Fs(s.r),s.g=Fs(s.g),s.b=Fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yn?Wa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Va]:{primaries:t,whitePoint:n,transfer:Wa,toXYZ:gh,fromXYZ:xh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:gh,fromXYZ:xh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),i}const fe=i0();function di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let us;class s0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{us===void 0&&(us=Xa("canvas")),us.width=t.width,us.height=t.height;const s=us.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=us}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){const e=Xa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=di(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(di(e[n]/255)*255):e[n]=di(e[n]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let r0=0;class yc{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=Ni(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ro(s[a].image)):r.push(Ro(s[a]))}else r=Ro(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ro(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?s0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}let a0=0;const Po=new U;class an extends es{constructor(t=an.DEFAULT_IMAGE,e=an.DEFAULT_MAPPING,n=Un,s=Un,r=rn,a=Kn,o=On,l=Mn,c=an.DEFAULT_ANISOTROPY,h=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=Ni(),this.name="",this.source=new yc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Po).x}get height(){return this.source.getSize(Po).y}get depth(){return this.source.getSize(Po).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ud)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Dr:t.x=t.x-Math.floor(t.x);break;case Un:t.x=t.x<0?0:1;break;case Ml:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Dr:t.y=t.y-Math.floor(t.y);break;case Un:t.y=t.y<0?0:1;break;case Ml:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=ud;an.DEFAULT_ANISOTROPY=1;const Xc=class Xc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,_=(u+1)/2,b=(g+1)/2,E=(h+f)/4,M=(d+v)/4,S=(p+m)/4;return y>_&&y>b?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=E/n,r=M/n):_>b?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=E/s,r=S/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=M/r,s=S/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-p)*(m-p)+(d-v)*(d-v)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(d-v)/x,this.z=(f-h)/x,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Xc.prototype.isVector4=!0;let Fe=Xc;class o0 extends es{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new an({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new yc(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Jn extends o0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ed extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class l0 extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const to=class to{constructor(t,e,n,s,r,a,o,l,c,h,d,f,u,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,f,u,p,v,m)}set(t,e,n,s,r,a,o,l,c,h,d,f,u,p,v,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=f,g[3]=u,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new to().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/ds.setFromMatrixColumn(t,0).length(),r=1/ds.setFromMatrixColumn(t,1).length(),a=1/ds.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const f=a*h,u=a*d,p=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+p*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=p+u*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,u=l*d,p=c*h,v=c*d;e[0]=f+v*o,e[4]=p*o-u,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=u*o-p,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,u=l*d,p=c*h,v=c*d;e[0]=f-v*o,e[4]=-a*d,e[8]=p+u*o,e[1]=u+p*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,u=a*d,p=o*h,v=o*d;e[0]=l*h,e[4]=p*c-u,e[8]=f*c+v,e[1]=l*d,e[5]=v*c+f,e[9]=u*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,u=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=v-f*d,e[8]=p*d+u,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*d+p,e[10]=f-v*d}else if(t.order==="XZY"){const f=a*l,u=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+v,e[5]=a*h,e[9]=u*d-p,e[2]=p*d-u,e[6]=o*h,e[10]=v*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(c0,t,h0)}lookAt(t,e,n){const s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),yi.crossVectors(n,vn),yi.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),yi.crossVectors(n,vn)),yi.normalize(),jr.crossVectors(vn,yi),s[0]=yi.x,s[4]=jr.x,s[8]=vn.x,s[1]=yi.y,s[5]=jr.y,s[9]=vn.y,s[2]=yi.z,s[6]=jr.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],p=n[2],v=n[6],m=n[10],g=n[14],x=n[3],y=n[7],_=n[11],b=n[15],E=s[0],M=s[4],S=s[8],R=s[12],T=s[1],N=s[5],O=s[9],H=s[13],I=s[2],X=s[6],V=s[10],k=s[14],rt=s[3],$=s[7],et=s[11],st=s[15];return r[0]=a*E+o*T+l*I+c*rt,r[4]=a*M+o*N+l*X+c*$,r[8]=a*S+o*O+l*V+c*et,r[12]=a*R+o*H+l*k+c*st,r[1]=h*E+d*T+f*I+u*rt,r[5]=h*M+d*N+f*X+u*$,r[9]=h*S+d*O+f*V+u*et,r[13]=h*R+d*H+f*k+u*st,r[2]=p*E+v*T+m*I+g*rt,r[6]=p*M+v*N+m*X+g*$,r[10]=p*S+v*O+m*V+g*et,r[14]=p*R+v*H+m*k+g*st,r[3]=x*E+y*T+_*I+b*rt,r[7]=x*M+y*N+_*X+b*$,r[11]=x*S+y*O+_*V+b*et,r[15]=x*R+y*H+_*k+b*st,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],p=t[3],v=t[7],m=t[11],g=t[15],x=l*u-c*f,y=o*u-c*d,_=o*f-l*d,b=a*u-c*h,E=a*f-l*h,M=a*d-o*h;return e*(v*x-m*y+g*_)-n*(p*x-m*b+g*E)+s*(p*y-v*b+g*M)-r*(p*_-v*E+m*M)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],p=t[12],v=t[13],m=t[14],g=t[15],x=e*o-n*a,y=e*l-s*a,_=e*c-r*a,b=n*l-s*o,E=n*c-r*o,M=s*c-r*l,S=h*v-d*p,R=h*m-f*p,T=h*g-u*p,N=d*m-f*v,O=d*g-u*v,H=f*g-u*m,I=x*H-y*O+_*N+b*T-E*R+M*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const X=1/I;return t[0]=(o*H-l*O+c*N)*X,t[1]=(s*O-n*H-r*N)*X,t[2]=(v*M-m*E+g*b)*X,t[3]=(f*E-d*M-u*b)*X,t[4]=(l*T-a*H-c*R)*X,t[5]=(e*H-s*T+r*R)*X,t[6]=(m*_-p*M-g*y)*X,t[7]=(h*M-f*_+u*y)*X,t[8]=(a*O-o*T+c*S)*X,t[9]=(n*T-e*O-r*S)*X,t[10]=(p*E-v*_+g*x)*X,t[11]=(d*_-h*E-u*x)*X,t[12]=(o*R-a*N-l*S)*X,t[13]=(e*N-n*R+s*S)*X,t[14]=(v*y-p*b-m*x)*X,t[15]=(h*b-d*y+f*x)*X,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,f=r*c,u=r*h,p=r*d,v=a*h,m=a*d,g=o*d,x=l*c,y=l*h,_=l*d,b=n.x,E=n.y,M=n.z;return s[0]=(1-(v+g))*b,s[1]=(u+_)*b,s[2]=(p-y)*b,s[3]=0,s[4]=(u-_)*E,s[5]=(1-(f+g))*E,s[6]=(m+x)*E,s[7]=0,s[8]=(p+y)*M,s[9]=(m-x)*M,s[10]=(1-(f+v))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ds.set(s[0],s[1],s[2]).length();const o=ds.set(s[4],s[5],s[6]).length(),l=ds.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Tn.copy(this);const c=1/a,h=1/o,d=1/l;return Tn.elements[0]*=c,Tn.elements[1]*=c,Tn.elements[2]*=c,Tn.elements[4]*=h,Tn.elements[5]*=h,Tn.elements[6]*=h,Tn.elements[8]*=d,Tn.elements[9]*=d,Tn.elements[10]*=d,e.setFromRotationMatrix(Tn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=kn,l=!1){const c=this.elements,h=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s);let p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===kn)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ur)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=kn,l=!1){const c=this.elements,h=2/(e-t),d=2/(n-s),f=-(e+t)/(e-t),u=-(n+s)/(n-s);let p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===kn)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ur)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};to.prototype.isMatrix4=!0;let pe=to;const ds=new U,Tn=new pe,c0=new U(0,0,0),h0=new U(1,1,1),yi=new U,jr=new U,vn=new U,vh=new pe,_h=new ns;class ti{constructor(t=0,e=0,n=0,s=ti.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return vh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _h.setFromEuler(this),this.setFromQuaternion(_h,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ti.DEFAULT_ORDER="XYZ";class Ad{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let u0=0;const Mh=new U,fs=new ns,si=new pe,ta=new U,nr=new U,d0=new U,f0=new ns,yh=new U(1,0,0),Sh=new U(0,1,0),bh=new U(0,0,1),wh={type:"added"},p0={type:"removed"},ps={type:"childadded",child:null},Lo={type:"childremoved",child:null};class Pe extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pe.DEFAULT_UP.clone();const t=new U,e=new ti,n=new ns,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new Yt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=Pe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ad,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.multiply(fs),this}rotateOnWorldAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.premultiply(fs),this}rotateX(t){return this.rotateOnAxis(yh,t)}rotateY(t){return this.rotateOnAxis(Sh,t)}rotateZ(t){return this.rotateOnAxis(bh,t)}translateOnAxis(t,e){return Mh.copy(t).applyQuaternion(this.quaternion),this.position.add(Mh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yh,t)}translateY(t){return this.translateOnAxis(Sh,t)}translateZ(t){return this.translateOnAxis(bh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ta.copy(t):ta.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(nr,ta,this.up):si.lookAt(ta,nr,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),fs.setFromRotationMatrix(si),this.quaternion.premultiply(fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ge("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wh),ps.child=t,this.dispatchEvent(ps),ps.child=null):ge("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(p0),Lo.child=t,this.dispatchEvent(Lo),Lo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),si.multiply(t.parent.matrixWorld)),t.applyMatrix4(si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wh),ps.child=t,this.dispatchEvent(ps),ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,t,d0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,f0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),u=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Pe.DEFAULT_UP=new U(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ie extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const m0={type:"move"};class Io{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,p=.005;c.inputState.pinching&&f>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(m0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Td={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},ea={h:0,s:0,l:0};function Do(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ot{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=e0(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Do(a,r,t+1/3),this.g=Do(a,r,t),this.b=Do(a,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=pn){function n(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pn){const n=Td[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=di(t.r),this.g=di(t.g),this.b=di(t.b),this}copyLinearToSRGB(t){return this.r=Fs(t.r),this.g=Fs(t.g),this.b=Fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pn){return fe.workingToColorSpace(nn.copy(this),t),Math.round(le(nn.r*255,0,255))*65536+Math.round(le(nn.g*255,0,255))*256+Math.round(le(nn.b*255,0,255))}getHexString(t=pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(nn.copy(this),e);const n=nn.r,s=nn.g,r=nn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=pn){fe.workingToColorSpace(nn.copy(this),t);const e=nn.r,n=nn.g,s=nn.b;return t!==pn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Si),this.setHSL(Si.h+t,Si.s+e,Si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Si),t.getHSL(ea);const n=Ao(Si.h,ea.h,e),s=Ao(Si.s,ea.s,e),r=Ao(Si.l,ea.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const nn=new Ot;Ot.NAMES=Td;class Sc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ot(t),this.near=e,this.far=n}clone(){return new Sc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class g0 extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Cn=new U,ri=new U,No=new U,ai=new U,ms=new U,gs=new U,Eh=new U,Uo=new U,Fo=new U,Oo=new U,ko=new Fe,Bo=new Fe,zo=new Fe;class bn{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Cn.subVectors(t,e),s.cross(Cn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Cn.subVectors(s,e),ri.subVectors(n,e),No.subVectors(t,e);const a=Cn.dot(Cn),o=Cn.dot(ri),l=Cn.dot(No),c=ri.dot(ri),h=ri.dot(No),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const f=1/d,u=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-u-p,p,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ai.x),l.addScaledVector(a,ai.y),l.addScaledVector(o,ai.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ko.setScalar(0),Bo.setScalar(0),zo.setScalar(0),ko.fromBufferAttribute(t,e),Bo.fromBufferAttribute(t,n),zo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ko,r.x),a.addScaledVector(Bo,r.y),a.addScaledVector(zo,r.z),a}static isFrontFacing(t,e,n,s){return Cn.subVectors(n,e),ri.subVectors(t,e),Cn.cross(ri).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Cn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Cn.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return bn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return bn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return bn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return bn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return bn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;ms.subVectors(s,n),gs.subVectors(r,n),Uo.subVectors(t,n);const l=ms.dot(Uo),c=gs.dot(Uo);if(l<=0&&c<=0)return e.copy(n);Fo.subVectors(t,s);const h=ms.dot(Fo),d=gs.dot(Fo);if(h>=0&&d<=h)return e.copy(s);const f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(ms,a);Oo.subVectors(t,r);const u=ms.dot(Oo),p=gs.dot(Oo);if(p>=0&&u<=p)return e.copy(r);const v=u*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(gs,o);const m=h*p-u*d;if(m<=0&&d-h>=0&&u-p>=0)return Eh.subVectors(r,s),o=(d-h)/(d-h+(u-p)),e.copy(s).addScaledVector(Eh,o);const g=1/(m+v+f);return a=v*g,o=f*g,e.copy(n).addScaledVector(ms,a).addScaledVector(gs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class is{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Rn):Rn.fromBufferAttribute(r,a),Rn.applyMatrix4(t.matrixWorld),this.expandByPoint(Rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),na.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),na.copy(n.boundingBox)),na.applyMatrix4(t.matrixWorld),this.union(na)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Rn),Rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ir),ia.subVectors(this.max,ir),xs.subVectors(t.a,ir),vs.subVectors(t.b,ir),_s.subVectors(t.c,ir),bi.subVectors(vs,xs),wi.subVectors(_s,vs),ki.subVectors(xs,_s);let e=[0,-bi.z,bi.y,0,-wi.z,wi.y,0,-ki.z,ki.y,bi.z,0,-bi.x,wi.z,0,-wi.x,ki.z,0,-ki.x,-bi.y,bi.x,0,-wi.y,wi.x,0,-ki.y,ki.x,0];return!Go(e,xs,vs,_s,ia)||(e=[1,0,0,0,1,0,0,0,1],!Go(e,xs,vs,_s,ia))?!1:(sa.crossVectors(bi,wi),e=[sa.x,sa.y,sa.z],Go(e,xs,vs,_s,ia))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const oi=[new U,new U,new U,new U,new U,new U,new U,new U],Rn=new U,na=new is,xs=new U,vs=new U,_s=new U,bi=new U,wi=new U,ki=new U,ir=new U,ia=new U,sa=new U,Bi=new U;function Go(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Bi.fromArray(i,r);const o=s.x*Math.abs(Bi.x)+s.y*Math.abs(Bi.y)+s.z*Math.abs(Bi.z),l=t.dot(Bi),c=e.dot(Bi),h=n.dot(Bi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Be=new U,ra=new bt;let x0=0;class ze extends es{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:x0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yd,this.updateRanges=[],this.gpuType=Fn,this.version=0,this._normalizationScale=t!==void 0?eo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ra.fromBufferAttribute(this,e),ra.applyMatrix3(t),this.setXY(e,ra.x,ra.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bd(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):wd(t,this.array)}}class Cd extends ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Rd extends ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class te extends ze{constructor(t,e,n){super(new Float32Array(t),e,n)}}const v0=new is,sr=new U,Ho=new U;class ss{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):v0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sr.subVectors(t,this.center);const e=sr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(sr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ho.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sr.copy(t.center).add(Ho)),this.expandByPoint(sr.copy(t.center).sub(Ho))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let _0=0;const yn=new pe,Vo=new Pe,Ms=new U,_n=new is,rr=new is,Xe=new U;class we extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jp(t)?Rd:Cd)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,n){return yn.makeTranslation(t,e,n),this.applyMatrix4(yn),this}scale(t,e,n){return yn.makeScale(t,e,n),this.applyMatrix4(yn),this}lookAt(t){return Vo.lookAt(t),Vo.updateMatrix(),this.applyMatrix4(Vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new te(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(_n.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];rr.setFromBufferAttribute(o),this.morphTargetsRelative?(Xe.addVectors(_n.min,rr.min),_n.expandByPoint(Xe),Xe.addVectors(_n.max,rr.max),_n.expandByPoint(Xe)):(_n.expandByPoint(rr.min),_n.expandByPoint(rr.max))}_n.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Xe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Xe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Xe.fromBufferAttribute(o,c),l&&(Ms.fromBufferAttribute(t,c),Xe.add(Ms)),s=Math.max(s,n.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ze(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new U,l[R]=new U;const h=new U,d=new U,f=new U,u=new bt,p=new bt,v=new bt,m=new U,g=new U;function x(R,T,N){c[R]=c[T]=c[N]=1,h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,T),f.fromBufferAttribute(n,N),u.fromBufferAttribute(r,R),p.fromBufferAttribute(r,T),v.fromBufferAttribute(r,N),d.sub(h),f.sub(h),p.sub(u),v.sub(u);const O=1/(p.x*v.y-v.x*p.y);isFinite(O)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(O),g.copy(f).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(O),o[R].add(m),o[T].add(m),o[N].add(m),l[R].add(g),l[T].add(g),l[N].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,T=y.length;R<T;++R){const N=y[R],O=N.start,H=N.count;for(let I=O,X=O+H;I<X;I+=3)x(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const _=new U,b=new U,E=new U,M=new U;function S(R){E.fromBufferAttribute(s,R),M.copy(E);const T=o[R];_.copy(T),_.sub(E.multiplyScalar(E.dot(T))).normalize(),b.crossVectors(M,T);const O=b.dot(l[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,O)}for(let R=0,T=n.count;R<T;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);const s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,d=new U;if(t)for(let f=0,u=t.count;f<u;f+=3){const p=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h);let u=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?u=l[v]*o.data.stride+o.offset:u=l[v]*h;for(let g=0;g<h;g++)f[p++]=c[u++]}return new ze(f,h,d)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new we,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const f=c[h],u=t(f,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){const u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class M0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=yd,this.updateRanges=[],this.version=0,this.uuid=Ni()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Ah(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Ah(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Ah(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ni()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const ln=new U;class qa{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?eo(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){$a("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ze(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new qa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){$a("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bd(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):wd(t,this.data.array)}}const Wo=new U,y0=new U,S0=new Yt;class Ai{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Wo.subVectors(n,e).cross(y0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(Wo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||S0.getNormalMatrix(t),s=this.coplanarPoint(Wo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let b0=0;class xi extends es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=Ni(),this.name="",this.type="Material",this.blending=_r,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nd,this.blendDst=id,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wo,this.stencilZFail=wo,this.stencilZPass=wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ot().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ai().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ql extends xi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ys;const ar=new U,Ss=new U,bs=new U,ws=new bt,or=new bt,Pd=new pe,aa=new U,lr=new U,oa=new U,Th=new bt,Xo=new bt,Ch=new bt;class Rh extends Pe{constructor(t=new Ql){if(super(),this.isSprite=!0,this.type="Sprite",ys===void 0){ys=new we;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new M0(e,5);ys.setIndex([0,1,2,0,2,3]),ys.setAttribute("position",new qa(n,3,0,!1)),ys.setAttribute("uv",new qa(n,2,3,!1))}this.geometry=ys,this.material=t,this.center=new bt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ge('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ss.setFromMatrixScale(this.matrixWorld),Pd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),bs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ss.multiplyScalar(-bs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;la(aa.set(-.5,-.5,0),bs,a,Ss,s,r),la(lr.set(.5,-.5,0),bs,a,Ss,s,r),la(oa.set(.5,.5,0),bs,a,Ss,s,r),Th.set(0,0),Xo.set(1,0),Ch.set(1,1);let o=t.ray.intersectTriangle(aa,lr,oa,!1,ar);if(o===null&&(la(lr.set(-.5,.5,0),bs,a,Ss,s,r),Xo.set(0,1),o=t.ray.intersectTriangle(aa,oa,lr,!1,ar),o===null))return;const l=t.ray.origin.distanceTo(ar);l<t.near||l>t.far||e.push({distance:l,point:ar.clone(),uv:bn.getInterpolation(ar,aa,lr,oa,Th,Xo,Ch,new bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function la(i,t,e,n,s,r){ws.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(or.x=r*ws.x-s*ws.y,or.y=s*ws.x+r*ws.y):or.copy(ws),i.copy(t),i.x+=or.x,i.y+=or.y,i.applyMatrix4(Pd)}const li=new U,$o=new U,ca=new U,ha=new U;class bc{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){$o.copy(t).add(e).multiplyScalar(.5),ca.copy(e).sub(t).normalize(),ha.copy(this.origin).sub($o);const r=t.distanceTo(e)*.5,a=-this.direction.dot(ca),o=ha.dot(this.direction),l=-ha.dot(ca),c=ha.lengthSq(),h=Math.abs(1-a*a);let d,f,u,p;if(h>0)if(d=a*l-o,f=a*o-l,p=r*h,d>=0)if(f>=-p)if(f<=p){const v=1/h;d*=v,f*=v,u=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy($o).addScaledVector(ca,f),u}intersectSphere(t,e){if(t.radius<0)return null;li.subVectors(t.center,this.origin);const n=li.dot(this.direction),s=li.dot(li)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,f=t.y-a.y,u=t.z-a.z,p=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=n.x-a.x,x=n.y-a.y,y=n.z-a.z,_=Math.abs(l),b=Math.abs(c),E=Math.abs(h);let M,S,R,T,N,O,H,I,X,V,k,rt;if(_>=b&&_>=E?(R=l,O=d,X=p,rt=g,l>=0?(M=c,S=h,T=f,N=u,H=v,I=m,V=x,k=y):(M=h,S=c,T=u,N=f,H=m,I=v,V=y,k=x)):b>=E?(R=c,O=f,X=v,rt=x,c>=0?(M=h,S=l,T=u,N=d,H=m,I=p,V=y,k=g):(M=l,S=h,T=d,N=u,H=p,I=m,V=g,k=y)):(R=h,O=u,X=m,rt=y,h>=0?(M=l,S=c,T=d,N=f,H=p,I=v,V=g,k=x):(M=c,S=l,T=f,N=d,H=v,I=p,V=x,k=g)),R===0)return null;const $=M/R,et=S/R,st=1/R,Ct=T-$*O,Wt=N-et*O,J=H-$*X,ft=I-et*X,wt=V-$*rt,Bt=k-et*rt,pt=wt*ft-Bt*J,Ut=Ct*Bt-Wt*wt,ve=J*Wt-ft*Ct;if(s){if(pt<0||Ut<0||ve<0)return null}else if((pt<0||Ut<0||ve<0)&&(pt>0||Ut>0||ve>0))return null;const Nt=pt+Ut+ve;if(Nt===0)return null;const jt=st*(pt*O+Ut*X+ve*rt);return(Nt>0?jt<0:jt>0)?null:this.at(jt/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class oe extends xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ph=new pe,zi=new bc,ua=new ss,Lh=new U,da=new U,fa=new U,pa=new U,qo=new U,ma=new U,Ih=new U,ga=new U;class Y extends Pe{constructor(t=new we,e=new oe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){ma.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(qo.fromBufferAttribute(d,t),a?ma.addScaledVector(qo,h):ma.addScaledVector(qo.sub(e),h))}e.add(ma)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(r),zi.copy(t.ray).recast(t.near),!(ua.containsPoint(zi.origin)===!1&&(zi.intersectSphere(ua,Lh)===null||zi.origin.distanceToSquared(Lh)>(t.far-t.near)**2))&&(Ph.copy(r).invert(),zi.copy(t.ray).applyMatrix4(Ph),!(n.boundingBox!==null&&zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){const m=f[p],g=a[m.materialIndex],x=Math.max(m.start,u.start),y=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let _=x,b=y;_<b;_+=3){const E=o.getX(_),M=o.getX(_+1),S=o.getX(_+2);s=xa(this,g,t,n,c,h,d,E,M,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let m=p,g=v;m<g;m+=3){const x=o.getX(m),y=o.getX(m+1),_=o.getX(m+2);s=xa(this,a,t,n,c,h,d,x,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){const m=f[p],g=a[m.materialIndex],x=Math.max(m.start,u.start),y=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let _=x,b=y;_<b;_+=3){const E=_,M=_+1,S=_+2;s=xa(this,g,t,n,c,h,d,E,M,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let m=p,g=v;m<g;m+=3){const x=m,y=m+1,_=m+2;s=xa(this,a,t,n,c,h,d,x,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function w0(i,t,e,n,s,r,a,o){let l;if(t.side===xn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===zn,o),l===null)return null;ga.copy(o),ga.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(ga);return c<e.near||c>e.far?null:{distance:c,point:ga.clone(),object:i}}function xa(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,da),i.getVertexPosition(l,fa),i.getVertexPosition(c,pa);const h=w0(i,t,e,n,da,fa,pa,Ih);if(h){const d=new U;bn.getBarycoord(Ih,da,fa,pa,d),s&&(h.uv=bn.getInterpolatedAttribute(s,o,l,c,d,new bt)),r&&(h.uv1=bn.getInterpolatedAttribute(r,o,l,c,d,new bt)),a&&(h.normal=bn.getInterpolatedAttribute(a,o,l,c,d,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new U,materialIndex:0};bn.getNormal(da,fa,pa,f.normal),h.face=f,h.barycoord=d}return h}class wc extends an{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Qe,h=Qe,d,f){super(null,a,o,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class hi extends ze{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Es=new pe,Dh=new pe,va=[],Nh=new is,E0=new pe,cr=new Y,hr=new ss;class Ze extends Y{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new hi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,E0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new is),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Es),Nh.copy(t.boundingBox).applyMatrix4(Es),this.boundingBox.union(Nh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Es),hr.copy(t.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(hr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(cr.geometry=this.geometry,cr.material=this.material,cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hr.copy(this.boundingSphere),hr.applyMatrix4(n),t.ray.intersectsSphere(hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Es),Dh.multiplyMatrices(n,Es),cr.matrixWorld=Dh,cr.raycast(t,va);for(let a=0,o=va.length;a<o;a++){const l=va[a];l.instanceId=r,l.object=this,e.push(l)}va.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new hi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new wc(new Float32Array(s*this.count),s,this.count,xc,Fn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Gi=new ss,A0=new bt(.5,.5),_a=new U;class Fr{constructor(t=new Ai,e=new Ai,n=new Ai,s=new Ai,r=new Ai,a=new Ai){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=kn,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],p=r[8],v=r[9],m=r[10],g=r[11],x=r[12],y=r[13],_=r[14],b=r[15];if(s[0].setComponents(c-a,u-h,g-p,b-x).normalize(),s[1].setComponents(c+a,u+h,g+p,b+x).normalize(),s[2].setComponents(c+o,u+d,g+v,b+y).normalize(),s[3].setComponents(c-o,u-d,g-v,b-y).normalize(),n)s[4].setComponents(l,f,m,_).normalize(),s[5].setComponents(c-l,u-f,g-m,b-_).normalize();else if(s[4].setComponents(c-l,u-f,g-m,b-_).normalize(),e===kn)s[5].setComponents(c+l,u+f,g+m,b+_).normalize();else if(e===Ur)s[5].setComponents(l,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){Gi.center.set(0,0,0);const e=A0.distanceTo(t.center);return Gi.radius=.7071067811865476+e,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(_a.x=s.normal.x>0?t.max.x:t.min.x,_a.y=s.normal.y>0?t.max.y:t.min.y,_a.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_a)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Uh=new pe;class Ec{constructor(){this.coordinateSystem=kn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];Uh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Fr),n[s].setFromProjectionMatrix(Uh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Fr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new Ec().copy(this)}}class Ld extends xi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ya=new U,Za=new U,Fh=new pe,ur=new bc,Ma=new ss,Yo=new U,Oh=new U;class T0 extends Pe{constructor(t=new we,e=new Ld){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ya.fromBufferAttribute(e,s-1),Za.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ya.distanceTo(Za);t.setAttribute("lineDistance",new te(n,1))}else Xt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(s),Ma.radius+=r,t.ray.intersectsSphere(Ma)===!1)return;Fh.copy(s).invert(),ur.copy(t.ray).applyMatrix4(Fh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const u=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=u,m=p-1;v<m;v+=c){const g=h.getX(v),x=h.getX(v+1),y=ya(this,t,ur,l,g,x,v);y&&e.push(y)}if(this.isLineLoop){const v=h.getX(p-1),m=h.getX(u),g=ya(this,t,ur,l,v,m,p-1);g&&e.push(g)}}else{const u=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let v=u,m=p-1;v<m;v+=c){const g=ya(this,t,ur,l,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){const v=ya(this,t,ur,l,p-1,u,p-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ya(i,t,e,n,s,r,a){const o=i.geometry.attributes.position;if(Ya.fromBufferAttribute(o,s),Za.fromBufferAttribute(o,r),e.distanceSqToSegment(Ya,Za,Yo,Oh)>n)return;Yo.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Yo);if(!(c<t.near||c>t.far))return{distance:c,point:Oh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const kh=new U,Bh=new U;class C0 extends T0{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)kh.fromBufferAttribute(e,s),Bh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+kh.distanceTo(Bh);t.setAttribute("lineDistance",new te(n,1))}else Xt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class no extends xi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const zh=new pe,jl=new bc,Sa=new ss,ba=new U;class Ac extends Pe{constructor(t=new we,e=new no){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(s),Sa.radius+=r,t.ray.intersectsSphere(Sa)===!1)return;zh.copy(s).invert(),jl.copy(t.ray).applyMatrix4(zh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let p=f,v=u;p<v;p++){const m=c.getX(p);ba.fromBufferAttribute(d,m),Gh(ba,m,l,s,t,e,this)}}else{const f=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let p=f,v=u;p<v;p++)ba.fromBufferAttribute(d,p),Gh(ba,p,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Gh(i,t,e,n,s,r,a){const o=jl.distanceSqToPoint(i);if(o<e){const l=new U;jl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Id extends an{constructor(t=[],e=Hs,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Dd extends an{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ws extends an{constructor(t,e,n=Qn,s,r,a,o=Qe,l=Qe,c,h=Pi,d=1){if(h!==Pi&&h!==Ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:d};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new yc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Nd extends Ws{constructor(t,e=Qn,n=Hs,s,r,a=Qe,o=Qe,l,c=Pi){const h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Ud extends an{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ae extends we{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let f=0,u=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(d,2));function p(v,m,g,x,y,_,b,E,M,S,R){const T=_/M,N=b/S,O=_/2,H=b/2,I=E/2,X=M+1,V=S+1;let k=0,rt=0;const $=new U;for(let et=0;et<V;et++){const st=et*N-H;for(let Ct=0;Ct<X;Ct++){const Wt=Ct*T-O;$[v]=Wt*x,$[m]=st*y,$[g]=I,c.push($.x,$.y,$.z),$[v]=0,$[m]=0,$[g]=E>0?1:-1,h.push($.x,$.y,$.z),d.push(Ct/M),d.push(1-et/S),k+=1}}for(let et=0;et<S;et++)for(let st=0;st<M;st++){const Ct=f+st+X*et,Wt=f+st+X*(et+1),J=f+(st+1)+X*(et+1),ft=f+(st+1)+X*et;l.push(Ct,Wt,ft),l.push(Wt,J,ft),rt+=6}o.addGroup(u,rt,R),u+=rt,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ae(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class In extends we{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,f=e,u=2*d+f,p=n*2+r,v=s+1,m=new U,g=new U;for(let x=0;x<=p;x++){let y=0,_=0,b=0,E=0;if(x<=n){const R=x/n,T=R*Math.PI/2;_=-h-t*Math.cos(T),b=t*Math.sin(T),E=-t*Math.cos(T),y=R*d}else if(x<=n+r){const R=(x-n)/r;_=-h+R*e,b=t,E=0,y=d+R*f}else{const R=(x-n-r)/n,T=R*Math.PI/2;_=h+t*Math.sin(T),b=t*Math.cos(T),E=t*Math.sin(T),y=d+f+R*d}const M=Math.max(0,Math.min(1,y/u));let S=0;x===0?S=.5/s:x===p&&(S=-.5/s);for(let R=0;R<=s;R++){const T=R/s,N=T*Math.PI*2,O=Math.sin(N),H=Math.cos(N);g.x=-b*H,g.y=_,g.z=b*O,o.push(g.x,g.y,g.z),m.set(-b*H,E,b*O),m.normalize(),l.push(m.x,m.y,m.z),c.push(T+S,M)}if(x>0){const R=(x-1)*v;for(let T=0;T<s;T++){const N=R+T,O=R+T+1,H=x*v+T,I=x*v+T+1;a.push(N,O,H),a.push(O,I,H)}}}this.setIndex(a),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new In(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Li extends we{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new U,h=new bt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){const u=n+d/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(o,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Li(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class un extends we{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],f=[],u=[];let p=0;const v=[],m=n/2;let g=0;x(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new te(d,3)),this.setAttribute("normal",new te(f,3)),this.setAttribute("uv",new te(u,2));function x(){const _=new U,b=new U;let E=0;const M=(e-t)/n;for(let S=0;S<=r;S++){const R=[],T=S/r,N=T*(e-t)+t;for(let O=0;O<=s;O++){const H=O/s,I=H*l+o,X=Math.sin(I),V=Math.cos(I);b.x=N*X,b.y=-T*n+m,b.z=N*V,d.push(b.x,b.y,b.z),_.set(X,M,V).normalize(),f.push(_.x,_.y,_.z),u.push(H,1-T),R.push(p++)}v.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){const T=v[R][S],N=v[R+1][S],O=v[R+1][S+1],H=v[R][S+1];(t>0||R!==0)&&(h.push(T,N,H),E+=3),(e>0||R!==r-1)&&(h.push(N,O,H),E+=3)}c.addGroup(g,E,0),g+=E}function y(_){const b=p,E=new bt,M=new U;let S=0;const R=_===!0?t:e,T=_===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,m*T,0),f.push(0,T,0),u.push(.5,.5),p++;const N=p;for(let O=0;O<=s;O++){const I=O/s*l+o,X=Math.cos(I),V=Math.sin(I);M.x=R*V,M.y=m*T,M.z=R*X,d.push(M.x,M.y,M.z),f.push(0,T,0),E.x=X*.5+.5,E.y=V*.5*T+.5,u.push(E.x,E.y),p++}for(let O=0;O<s;O++){const H=b+O,I=N+O;_===!0?h.push(I,I+1,H):h.push(I+1,I,H),S+=3}c.addGroup(g,S,_===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new un(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Je extends un{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Je(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Wr extends we{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const y=new U,_=new U,b=new U;for(let E=0;E<e.length;E+=3)u(e[E+0],y),u(e[E+1],_),u(e[E+2],b),l(y,_,b,x)}function l(x,y,_,b){const E=b+1,M=[];for(let S=0;S<=E;S++){M[S]=[];const R=x.clone().lerp(_,S/E),T=y.clone().lerp(_,S/E),N=E-S;for(let O=0;O<=N;O++)O===0&&S===E?M[S][O]=R:M[S][O]=R.clone().lerp(T,O/N)}for(let S=0;S<E;S++)for(let R=0;R<2*(E-S)-1;R++){const T=Math.floor(R/2);R%2===0?(f(M[S][T+1]),f(M[S+1][T]),f(M[S][T])):(f(M[S][T+1]),f(M[S+1][T+1]),f(M[S+1][T]))}}function c(x){const y=new U;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(x),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){const x=new U;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];const _=m(x)/2/Math.PI+.5,b=g(x)/Math.PI+.5;a.push(_,1-b)}p(),d()}function d(){for(let x=0;x<a.length;x+=6){const y=a[x+0],_=a[x+2],b=a[x+4],E=Math.max(y,_,b),M=Math.min(y,_,b);E>.9&&M<.1&&(y<.2&&(a[x+0]+=1),_<.2&&(a[x+2]+=1),b<.2&&(a[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function u(x,y){const _=x*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function p(){const x=new U,y=new U,_=new U,b=new U,E=new bt,M=new bt,S=new bt;for(let R=0,T=0;R<r.length;R+=9,T+=6){x.set(r[R+0],r[R+1],r[R+2]),y.set(r[R+3],r[R+4],r[R+5]),_.set(r[R+6],r[R+7],r[R+8]),E.set(a[T+0],a[T+1]),M.set(a[T+2],a[T+3]),S.set(a[T+4],a[T+5]),b.copy(x).add(y).add(_).divideScalar(3);const N=m(b);v(E,T+0,x,N),v(M,T+2,y,N),v(S,T+4,_,N)}}function v(x,y,_,b){b<0&&x.x===1&&(a[y]=x.x-1),_.x===0&&_.z===0&&(a[y]=b/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wr(t.vertices,t.indices,t.radius,t.detail)}}class io extends Wr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new io(t.radius,t.detail)}}class ni{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],f=n[s+1]-h,u=(a-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new bt:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new U,s=[],r=[],a=[],o=new U,l=new pe;for(let u=0;u<=t;u++){const p=u/t;s[u]=this.getTangentAt(p,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(le(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,p))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(le(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],u*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Tc extends ni{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new bt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class R0 extends Tc{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Cc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,u*=h,s(a,o,f,u)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const Hh=new U,Vh=new U,Zo=new Cc,Ko=new Cc,Jo=new Cc;class Fd extends ni{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Vh.subVectors(s[0],s[1]).add(s[0]),c=Vh);const d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Hh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Hh),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(d),u),v=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Zo.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,p,v,m),Ko.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,p,v,m),Jo.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(Zo.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Ko.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Jo.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(Zo.calc(l),Ko.calc(l),Jo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Wh(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function P0(i,t){const e=1-i;return e*e*t}function L0(i,t){return 2*(1-i)*i*t}function I0(i,t){return i*i*t}function Mr(i,t,e,n){return P0(i,t)+L0(i,e)+I0(i,n)}function D0(i,t){const e=1-i;return e*e*e*t}function N0(i,t){const e=1-i;return 3*e*e*i*t}function U0(i,t){return 3*(1-i)*i*i*t}function F0(i,t){return i*i*i*t}function yr(i,t,e,n,s){return D0(i,t)+N0(i,e)+U0(i,n)+F0(i,s)}class Od extends ni{constructor(t=new bt,e=new bt,n=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new bt){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(yr(t,s.x,r.x,a.x,o.x),yr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class O0 extends ni{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(yr(t,s.x,r.x,a.x,o.x),yr(t,s.y,r.y,a.y,o.y),yr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class kd extends ni{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class k0 extends ni{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bd extends ni{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Mr(t,s.x,r.x,a.x),Mr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class B0 extends ni{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Mr(t,s.x,r.x,a.x),Mr(t,s.y,r.y,a.y),Mr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zd extends ni{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Wh(o,l.x,c.x,h.x,d.x),Wh(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new bt().fromArray(s))}return this}}var Xh=Object.freeze({__proto__:null,ArcCurve:R0,CatmullRomCurve3:Fd,CubicBezierCurve:Od,CubicBezierCurve3:O0,EllipseCurve:Tc,LineCurve:kd,LineCurve3:k0,QuadraticBezierCurve:Bd,QuadraticBezierCurve3:B0,SplineCurve:zd});class z0 extends ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xh[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Xh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class $h extends z0{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new kd(this.currentPoint.clone(),new bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Bd(this.currentPoint.clone(),new bt(t,e),new bt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new Od(this.currentPoint.clone(),new bt(t,e),new bt(n,s),new bt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new zd(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new Tc(t,e,n,s,r,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Gd extends $h{constructor(t){super(t),this.uuid=Ni(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new $h().fromJSON(s))}return this}}function G0(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Hd(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=$0(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let f=e;f<s;f+=e){const u=i[f],p=i[f+1];u<o&&(o=u),p<l&&(l=p),u>h&&(h=u),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Or(r,a,e,o,l,c,0),a}function Hd(i,t,e,n,s){let r;if(s===im(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=qh(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=qh(a/n|0,i[a],i[a+1],r);return r&&Xs(r,r.next)&&(Br(r),r=r.next),r}function Ji(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Xs(e,e.next)||Oe(e.prev,e,e.next)===0)){if(Br(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Or(i,t,e,n,s,r,a){if(!i)return;!a&&r&&J0(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?V0(i,n,s,r):H0(i)){t.push(l.i,i.i,c.i),Br(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=W0(Ji(i),t),Or(i,t,e,n,s,r,2)):a===2&&X0(i,t,e,n,s,r):Or(Ji(i),t,e,n,s,r,1);break}}}function H0(i){const t=i.prev,e=i,n=i.next;if(Oe(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),f=Math.max(s,r,a),u=Math.max(o,l,c);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=d&&p.y<=u&&gr(s,o,r,l,a,c,p.x,p.y)&&Oe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function V0(i,t,e,n){const s=i.prev,r=i,a=i.next;if(Oe(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,f=a.y,u=Math.min(o,l,c),p=Math.min(h,d,f),v=Math.max(o,l,c),m=Math.max(h,d,f),g=tc(u,p,t,e,n),x=tc(v,m,t,e,n);let y=i.prevZ,_=i.nextZ;for(;y&&y.z>=g&&_&&_.z<=x;){if(y.x>=u&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&gr(o,h,l,d,c,f,y.x,y.y)&&Oe(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=u&&_.x<=v&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&gr(o,h,l,d,c,f,_.x,_.y)&&Oe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=g;){if(y.x>=u&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&gr(o,h,l,d,c,f,y.x,y.y)&&Oe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=x;){if(_.x>=u&&_.x<=v&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&gr(o,h,l,d,c,f,_.x,_.y)&&Oe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function W0(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Xs(n,s)&&Wd(n,e,e.next,s)&&kr(n,s)&&kr(s,n)&&(t.push(n.i,e.i,s.i),Br(e),Br(e.next),e=i=s),e=e.next}while(e!==i);return Ji(e)}function X0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&tm(a,o)){let l=Xd(a,o);a=Ji(a,a.next),l=Ji(l,l.next),Or(a,t,e,n,s,r,0),Or(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function $0(i,t,e,n){const s=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Hd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(j0(c))}s.sort(q0);for(let r=0;r<s.length;r++)e=Y0(s[r],e);return e}function q0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Y0(i,t){const e=Z0(i,t);if(!e)return t;const n=Xd(e,i);return Ji(n,n.next),Ji(e,e.next)}function Z0(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,a;if(Xs(i,e))return e;do{if(Xs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Vd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const d=Math.abs(s-e.y)/(n-e.x);kr(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&K0(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function K0(i,t){return Oe(i.prev,i,t.prev)<0&&Oe(t.next,i,i.next)<0}function J0(i,t,e,n){let s=i;do s.z===0&&(s.z=tc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Q0(s)}function Q0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function tc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function j0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Vd(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function gr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Vd(i,t,e,n,s,r,a,o)}function tm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!em(i,t)&&(kr(i,t)&&kr(t,i)&&nm(i,t)&&(Oe(i.prev,i,t.prev)||Oe(i,t.prev,t))||Xs(i,t)&&Oe(i.prev,i,i.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Xs(i,t){return i.x===t.x&&i.y===t.y}function Wd(i,t,e,n){const s=Ea(Oe(i,t,e)),r=Ea(Oe(i,t,n)),a=Ea(Oe(e,n,i)),o=Ea(Oe(e,n,t));return!!(s!==r&&a!==o||s===0&&wa(i,e,t)||r===0&&wa(i,n,t)||a===0&&wa(e,i,n)||o===0&&wa(e,t,n))}function wa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ea(i){return i>0?1:i<0?-1:0}function em(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Wd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function kr(i,t){return Oe(i.prev,i,i.next)<0?Oe(i,t,i.next)>=0&&Oe(i,i.prev,t)>=0:Oe(i,t,i.prev)<0||Oe(i,i.next,t)<0}function nm(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Xd(i,t){const e=ec(i.i,i.x,i.y),n=ec(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function qh(i,t,e,n){const s=ec(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Br(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ec(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function im(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class sm{static triangulate(t,e,n=2){return G0(t,e,n)}}class Sr{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Sr.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Yh(t),Zh(n,t);let a=t.length;e.forEach(Yh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Zh(n,e[l]);const o=sm.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Yh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Zh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class $s extends Wr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new $s(t.radius,t.detail)}}class fi extends Wr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new fi(t.radius,t.detail)}}class dn extends we{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,f=e/l,u=[],p=[],v=[],m=[];for(let g=0;g<h;g++){const x=g*f-a;for(let y=0;y<c;y++){const _=y*d-r;p.push(_,-x,0),v.push(0,0,1),m.push(y/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){const y=x+c*g,_=x+c*(g+1),b=x+1+c*(g+1),E=x+1+c*g;u.push(y,_,E),u.push(_,b,E)}this.setIndex(u),this.setAttribute("position",new te(p,3)),this.setAttribute("normal",new te(v,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Xr extends we{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let d=t;const f=(e-t)/s,u=new U,p=new bt;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const g=r+m/n*a;u.x=d*Math.cos(g),u.y=d*Math.sin(g),l.push(u.x,u.y,u.z),c.push(0,0,1),p.x=(u.x/e+1)/2,p.y=(u.y/e+1)/2,h.push(p.x,p.y)}d+=f}for(let v=0;v<s;v++){const m=v*(n+1);for(let g=0;g<n;g++){const x=g+m,y=x,_=x+n+1,b=x+n+2,E=x+1;o.push(y,_,E),o.push(_,b,E)}}this.setIndex(o),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Rc extends we{constructor(t=new Gd([new bt(0,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],a=[];let o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new te(s,3)),this.setAttribute("normal",new te(r,3)),this.setAttribute("uv",new te(a,2));function c(h){const d=s.length/3,f=h.extractPoints(e);let u=f.shape;const p=f.holes;Sr.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,g=p.length;m<g;m++){const x=p[m];Sr.isClockWise(x)===!0&&(p[m]=x.reverse())}const v=Sr.triangulateShape(u,p);for(let m=0,g=p.length;m<g;m++){const x=p[m];u=u.concat(x)}for(let m=0,g=u.length;m<g;m++){const x=u[m];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let m=0,g=v.length;m<g;m++){const x=v[m],y=x[0]+d,_=x[1]+d,b=x[2]+d;n.push(y,_,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return rm(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}return new Rc(n,t.curveSegments)}}function rm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class ne extends we{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new U,f=new U,u=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){const x=[],y=g/n,_=a+y*o,b=t*Math.cos(_),E=Math.sqrt(t*t-b*b);let M=0;g===0&&a===0?M=.5/e:g===n&&l===Math.PI&&(M=-.5/e);for(let S=0;S<=e;S++){const R=S/e,T=s+R*r;d.x=-E*Math.cos(T),d.y=b,d.z=E*Math.sin(T),p.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),m.push(R+M,1-y),x.push(c++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<e;x++){const y=h[g][x+1],_=h[g][x],b=h[g+1][x],E=h[g+1][x+1];(g!==0||a>0)&&u.push(y,_,E),(g!==n-1||l<Math.PI)&&u.push(_,b,E)}this.setIndex(u),this.setAttribute("position",new te(p,3)),this.setAttribute("normal",new te(v,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ne(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Zn extends we{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],h=[],d=[],f=new U,u=new U,p=new U;for(let v=0;v<=n;v++){const m=a+v/n*o;for(let g=0;g<=s;g++){const x=g/s*r;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),c.push(u.x,u.y,u.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),p.subVectors(u,f).normalize(),h.push(p.x,p.y,p.z),d.push(g/s),d.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){const g=(s+1)*v+m-1,x=(s+1)*(v-1)+m-1,y=(s+1)*(v-1)+m,_=(s+1)*v+m;l.push(g,x,_),l.push(x,y,_)}this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function qs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(Kh(s))s.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Kh(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function cn(i){const t={};for(let e=0;e<i.length;e++){const n=qs(i[e]);for(const s in n)t[s]=n[s]}return t}function Kh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function am(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function $d(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}const om={clone:qs,merge:cn};var lm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qi extends xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lm,this.fragmentShader=cm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qs(t.uniforms),this.uniformsGroups=am(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ot().setHex(s.value);break;case"v2":this.uniforms[n].value=new bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Yt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class hm extends Qi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ue extends xi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ha,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class fn extends xi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ot(16777215),this.specular=new Ot(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ha,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=fc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class um extends xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class dm extends xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class qd extends Pe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class fm extends qd{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Qo=new pe,Jh=new U,Qh=new U;class pm{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fr,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Jh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jh),Qh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Qo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Qo,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ur||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Qo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Aa=new U,Ta=new ns,Hn=new U;class Yd extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Aa,Ta,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ta,Hn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Aa,Ta,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ta,Hn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ei=new U,jh=new bt,tu=new bt;class Ln extends Yd{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Jl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Eo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Jl*2*Math.atan(Math.tan(Eo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,jh,tu),e.subVectors(tu,jh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Eo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Zd extends Yd{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class mm extends pm{constructor(){super(new Zd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class eu extends qd{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new mm}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const As=-90,Ts=1;class nc extends Pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ln(As,Ts,t,e);s.layers=this.layers,this.add(s);const r=new Ln(As,Ts,t,e);r.layers=this.layers,this.add(r);const a=new Ln(As,Ts,t,e);a.layers=this.layers,this.add(a);const o=new Ln(As,Ts,t,e);o.layers=this.layers,this.add(o);const l=new Ln(As,Ts,t,e);l.layers=this.layers,this.add(l);const c=new Ln(As,Ts,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class gm extends Ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function nu(i,t,e,n){const s=xm(n);switch(e){case gd:return i*t;case xc:return i*t/s.components*s.byteLength;case vc:return i*t/s.components*s.byteLength;case Ki:return i*t*2/s.components*s.byteLength;case _c:return i*t*2/s.components*s.byteLength;case xd:return i*t*3/s.components*s.byteLength;case On:return i*t*4/s.components*s.byteLength;case Mc:return i*t*4/s.components*s.byteLength;case Na:case Ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fa:case Oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sl:case wl:return Math.max(i,16)*Math.max(t,8)/4;case yl:case bl:return Math.max(i,8)*Math.max(t,8)/2;case El:case Al:case Cl:case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tl:case za:case Pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case kl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Vl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Wl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Xl:case $l:case ql:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Yl:case Zl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ga:case Kl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function xm(i){switch(i){case Mn:case dd:return{byteLength:1,components:1};case Nr:case fd:case jn:return{byteLength:2,components:1};case mc:case gc:return{byteLength:2,components:4};case Qn:case pc:case Fn:return{byteLength:4,components:1};case pd:case md:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:dc}}));typeof window!="undefined"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=dc);function Kd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function vm(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((u,p)=>u.start-p.start);let f=0;for(let u=1;u<d.length;u++){const p=d[f],v=d[u];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,d[f]=v)}d.length=f+1;for(let u=0,p=d.length;u<p;u++){const v=d[u];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var _m=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mm=`#ifdef USE_ALPHAHASH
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
#endif`,ym=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Em=`#ifdef USE_AOMAP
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
#endif`,Am=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tm=`#ifdef USE_BATCHING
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
#endif`,Cm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Im=`#ifdef USE_IRIDESCENCE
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
#endif`,Dm=`#ifdef USE_BUMPMAP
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
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hm=`#define PI 3.141592653589793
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
} // validated`,Vm=`vec3 transformedNormal = objectNormal;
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
#endif`,Wm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$m=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ym="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Km=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qm=`#ifdef USE_ENVMAP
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
#endif`,jm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tg=`#ifdef USE_ENVMAP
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
#endif`,eg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ng=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ig=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rg=`#ifdef USE_GRADIENTMAP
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
}`,ag=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,og=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,hg=`#ifdef USE_ENVMAP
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
#endif`,ug=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mg=`PhysicalMaterial material;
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
#endif`,gg=`uniform sampler2D dfgLUT;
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
}`,xg=`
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
#endif`,vg=`#if defined( RE_IndirectDiffuse )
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
#endif`,_g=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Eg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ag=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cg=`#if defined( USE_POINTS_UV )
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
#endif`,Rg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ig=`#if defined( USE_MORPHCOLORS )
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
#endif`,Dg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ng=`#ifdef USE_MORPHTARGETS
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
#endif`,Ug=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Og=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Gg=`#ifdef USE_NORMALMAP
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
#endif`,Hg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$g=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ex=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ix=`float getShadowMask() {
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
}`,sx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rx=`#ifdef USE_SKINNING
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
#endif`,ax=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ox=`#ifdef USE_SKINNING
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
#endif`,lx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ux=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dx=`#ifdef USE_TRANSMISSION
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
#endif`,fx=`#ifdef USE_TRANSMISSION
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
#endif`,px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const vx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_x=`uniform sampler2D t2D;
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
}`,Mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yx=`uniform float backgroundBlurriness;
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
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wx=`#include <common>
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
}`,Ex=`#if DEPTH_PACKING == 3200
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
}`,Ax=`#define DISTANCE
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
}`,Tx=`#define DISTANCE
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
}`,Cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Px=`uniform float scale;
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
}`,Lx=`uniform vec3 diffuse;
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
}`,Ix=`#include <common>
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
}`,Dx=`uniform vec3 diffuse;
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
}`,Nx=`#define LAMBERT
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
}`,Ux=`#define LAMBERT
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
}`,Fx=`#define MATCAP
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
}`,Ox=`#define MATCAP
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
}`,kx=`#define NORMAL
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
}`,Bx=`#define NORMAL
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
}`,zx=`#define PHONG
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
}`,Gx=`#define PHONG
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
}`,Hx=`#define STANDARD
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
}`,Vx=`#define STANDARD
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
}`,Wx=`#define TOON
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
}`,Xx=`#define TOON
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
}`,$x=`uniform float size;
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
}`,qx=`uniform vec3 diffuse;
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
}`,Yx=`#include <common>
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
}`,Zx=`uniform vec3 color;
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
}`,Kx=`uniform float rotation;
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
}`,Jx=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:_m,alphahash_pars_fragment:Mm,alphamap_fragment:ym,alphamap_pars_fragment:Sm,alphatest_fragment:bm,alphatest_pars_fragment:wm,aomap_fragment:Em,aomap_pars_fragment:Am,batching_pars_vertex:Tm,batching_vertex:Cm,begin_vertex:Rm,beginnormal_vertex:Pm,bsdfs:Lm,iridescence_fragment:Im,bumpmap_pars_fragment:Dm,clipping_planes_fragment:Nm,clipping_planes_pars_fragment:Um,clipping_planes_pars_vertex:Fm,clipping_planes_vertex:Om,color_fragment:km,color_pars_fragment:Bm,color_pars_vertex:zm,color_vertex:Gm,common:Hm,defaultnormal_vertex:Vm,displacementmap_pars_vertex:Wm,displacementmap_vertex:Xm,emissivemap_fragment:$m,emissivemap_pars_fragment:qm,colorspace_fragment:Ym,colorspace_pars_fragment:Zm,envmap_fragment:Km,envmap_common_pars_fragment:Jm,envmap_pars_fragment:Qm,envmap_pars_vertex:jm,envmap_physical_pars_fragment:hg,envmap_vertex:tg,fog_vertex:eg,fog_pars_vertex:ng,fog_fragment:ig,fog_pars_fragment:sg,gradientmap_pars_fragment:rg,lightmap_pars_fragment:ag,lights_lambert_fragment:og,lights_lambert_pars_fragment:lg,lights_pars_begin:cg,lights_toon_fragment:ug,lights_toon_pars_fragment:dg,lights_phong_fragment:fg,lights_phong_pars_fragment:pg,lights_physical_fragment:mg,lights_physical_pars_fragment:gg,lights_fragment_begin:xg,lights_fragment_maps:vg,lights_fragment_end:_g,lightprobes_pars_fragment:Mg,logdepthbuf_fragment:yg,logdepthbuf_pars_fragment:Sg,logdepthbuf_pars_vertex:bg,logdepthbuf_vertex:wg,map_fragment:Eg,map_pars_fragment:Ag,map_particle_fragment:Tg,map_particle_pars_fragment:Cg,metalnessmap_fragment:Rg,metalnessmap_pars_fragment:Pg,morphinstance_vertex:Lg,morphcolor_vertex:Ig,morphnormal_vertex:Dg,morphtarget_pars_vertex:Ng,morphtarget_vertex:Ug,normal_fragment_begin:Fg,normal_fragment_maps:Og,normal_pars_fragment:kg,normal_pars_vertex:Bg,normal_vertex:zg,normalmap_pars_fragment:Gg,clearcoat_normal_fragment_begin:Hg,clearcoat_normal_fragment_maps:Vg,clearcoat_pars_fragment:Wg,iridescence_pars_fragment:Xg,opaque_fragment:$g,packing:qg,premultiplied_alpha_fragment:Yg,project_vertex:Zg,dithering_fragment:Kg,dithering_pars_fragment:Jg,roughnessmap_fragment:Qg,roughnessmap_pars_fragment:jg,shadowmap_pars_fragment:tx,shadowmap_pars_vertex:ex,shadowmap_vertex:nx,shadowmask_pars_fragment:ix,skinbase_vertex:sx,skinning_pars_vertex:rx,skinning_vertex:ax,skinnormal_vertex:ox,specularmap_fragment:lx,specularmap_pars_fragment:cx,tonemapping_fragment:hx,tonemapping_pars_fragment:ux,transmission_fragment:dx,transmission_pars_fragment:fx,uv_pars_fragment:px,uv_pars_vertex:mx,uv_vertex:gx,worldpos_vertex:xx,background_vert:vx,background_frag:_x,backgroundCube_vert:Mx,backgroundCube_frag:yx,cube_vert:Sx,cube_frag:bx,depth_vert:wx,depth_frag:Ex,distance_vert:Ax,distance_frag:Tx,equirect_vert:Cx,equirect_frag:Rx,linedashed_vert:Px,linedashed_frag:Lx,meshbasic_vert:Ix,meshbasic_frag:Dx,meshlambert_vert:Nx,meshlambert_frag:Ux,meshmatcap_vert:Fx,meshmatcap_frag:Ox,meshnormal_vert:kx,meshnormal_frag:Bx,meshphong_vert:zx,meshphong_frag:Gx,meshphysical_vert:Hx,meshphysical_frag:Vx,meshtoon_vert:Wx,meshtoon_frag:Xx,points_vert:$x,points_frag:qx,shadow_vert:Yx,shadow_frag:Zx,sprite_vert:Kx,sprite_frag:Jx},At={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},$n={basic:{uniforms:cn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:cn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Ot(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:cn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:cn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:cn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Ot(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:cn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:cn([At.points,At.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:cn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:cn([At.common,At.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:cn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:cn([At.sprite,At.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:cn([At.common,At.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:cn([At.lights,At.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};$n.physical={uniforms:cn([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};const Ca={r:0,b:0,g:0},Qx=new pe,Jd=new Yt;Jd.set(-1,0,0,0,1,0,0,0,1);function jx(i,t,e,n,s,r){const a=new Ot(0);let o=s===!0?0:1,l,c,h=null,d=0,f=null;function u(x){let y=x.isScene===!0?x.background:null;if(y&&y.isTexture){const _=x.backgroundBlurriness>0;y=t.get(y,_)}return y}function p(x){let y=!1;const _=u(x);_===null?m(a,o):_&&_.isColor&&(m(_,1),y=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(x,y){const _=u(y);_&&_.isCubeTexture?(c===void 0&&(c=new Y(new Ae(1,1,1),new Qi({name:"BackgroundCubeMaterial",uniforms:qs($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,E,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Qx.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jd),c.material.toneMapped=fe.getTransfer(_.colorSpace)!==Se,(h!==_||d!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Y(new dn(2,2),new Qi({name:"BackgroundMaterial",uniforms:qs($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=fe.getTransfer(_.colorSpace)!==Se,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,f=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,y){x.getRGB(Ca,$d(i)),e.buffers.color.setClear(Ca.r,Ca.g,Ca.b,y,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),o=y,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:p,addToRenderList:v,dispose:g}}function tv(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(N,O,H,I,X){let V=!1;const k=d(N,I,H,O);r!==k&&(r=k,c(r.object)),V=u(N,I,H,X),V&&p(N,I,H,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,_(N,O,H,I),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function d(N,O,H,I){const X=I.wireframe===!0;let V=n[O.id];V===void 0&&(V={},n[O.id]=V);const k=N.isInstancedMesh===!0?N.id:0;let rt=V[k];rt===void 0&&(rt={},V[k]=rt);let $=rt[H.id];$===void 0&&($={},rt[H.id]=$);let et=$[X];return et===void 0&&(et=f(l()),$[X]=et),et}function f(N){const O=[],H=[],I=[];for(let X=0;X<e;X++)O[X]=0,H[X]=0,I[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:H,attributeDivisors:I,object:N,attributes:{},index:null}}function u(N,O,H,I){const X=r.attributes,V=O.attributes;let k=0;const rt=H.getAttributes();for(const $ in rt)if(rt[$].location>=0){const st=X[$];let Ct=V[$];if(Ct===void 0&&($==="instanceMatrix"&&N.instanceMatrix&&(Ct=N.instanceMatrix),$==="instanceColor"&&N.instanceColor&&(Ct=N.instanceColor)),st===void 0||st.attribute!==Ct||Ct&&st.data!==Ct.data)return!0;k++}return r.attributesNum!==k||r.index!==I}function p(N,O,H,I){const X={},V=O.attributes;let k=0;const rt=H.getAttributes();for(const $ in rt)if(rt[$].location>=0){let st=V[$];st===void 0&&($==="instanceMatrix"&&N.instanceMatrix&&(st=N.instanceMatrix),$==="instanceColor"&&N.instanceColor&&(st=N.instanceColor));const Ct={};Ct.attribute=st,st&&st.data&&(Ct.data=st.data),X[$]=Ct,k++}r.attributes=X,r.attributesNum=k,r.index=I}function v(){const N=r.newAttributes;for(let O=0,H=N.length;O<H;O++)N[O]=0}function m(N){g(N,0)}function g(N,O){const H=r.newAttributes,I=r.enabledAttributes,X=r.attributeDivisors;H[N]=1,I[N]===0&&(i.enableVertexAttribArray(N),I[N]=1),X[N]!==O&&(i.vertexAttribDivisor(N,O),X[N]=O)}function x(){const N=r.newAttributes,O=r.enabledAttributes;for(let H=0,I=O.length;H<I;H++)O[H]!==N[H]&&(i.disableVertexAttribArray(H),O[H]=0)}function y(N,O,H,I,X,V,k){k===!0?i.vertexAttribIPointer(N,O,H,X,V):i.vertexAttribPointer(N,O,H,I,X,V)}function _(N,O,H,I){v();const X=I.attributes,V=H.getAttributes(),k=O.defaultAttributeValues;for(const rt in V){const $=V[rt];if($.location>=0){let et=X[rt];if(et===void 0&&(rt==="instanceMatrix"&&N.instanceMatrix&&(et=N.instanceMatrix),rt==="instanceColor"&&N.instanceColor&&(et=N.instanceColor)),et!==void 0){const st=et.normalized,Ct=et.itemSize,Wt=t.get(et);if(Wt===void 0)continue;const J=Wt.buffer,ft=Wt.type,wt=Wt.bytesPerElement,Bt=ft===i.INT||ft===i.UNSIGNED_INT||et.gpuType===pc;if(et.isInterleavedBufferAttribute){const pt=et.data,Ut=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,ve=et.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Nt=0;Nt<$.locationSize;Nt++)g($.location+Nt,pt.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Nt=0;Nt<$.locationSize;Nt++)m($.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Nt=0;Nt<$.locationSize;Nt++)y($.location+Nt,Ct/$.locationSize,ft,st,Ut*wt,(ve+Ct/$.locationSize*Nt)*wt,Bt)}else{if(et.isInstancedBufferAttribute){for(let pt=0;pt<$.locationSize;pt++)g($.location+pt,et.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let pt=0;pt<$.locationSize;pt++)m($.location+pt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let pt=0;pt<$.locationSize;pt++)y($.location+pt,Ct/$.locationSize,ft,st,Ct*wt,Ct/$.locationSize*pt*wt,Bt)}}else if(k!==void 0){const st=k[rt];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv($.location,st);break;case 3:i.vertexAttrib3fv($.location,st);break;case 4:i.vertexAttrib4fv($.location,st);break;default:i.vertexAttrib1fv($.location,st)}}}}x()}function b(){R();for(const N in n){const O=n[N];for(const H in O){const I=O[H];for(const X in I){const V=I[X];for(const k in V)h(V[k].object),delete V[k];delete I[X]}}delete n[N]}}function E(N){if(n[N.id]===void 0)return;const O=n[N.id];for(const H in O){const I=O[H];for(const X in I){const V=I[X];for(const k in V)h(V[k].object),delete V[k];delete I[X]}}delete n[N.id]}function M(N){for(const O in n){const H=n[O];for(const I in H){const X=H[I];if(X[N.id]===void 0)continue;const V=X[N.id];for(const k in V)h(V[k].object),delete V[k];delete X[N.id]}}}function S(N){for(const O in n){const H=n[O],I=N.isInstancedMesh===!0?N.id:0,X=H[I];if(X!==void 0){for(const V in X){const k=X[V];for(const rt in k)h(k[rt].object),delete k[rt];delete X[V]}delete H[I],Object.keys(H).length===0&&delete n[O]}}}function R(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:M,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function ev(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function nv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(M){return!(M!==On&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){const S=M===jn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==Mn&&M!==Fn&&!S&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Xt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:_,maxSamples:b,samples:E}}function iv(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Ai,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){const p=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{const x=r?0:n,y=x*4;let _=g.clippingState||null;l.value=_,_=h(p,f,y,u);for(let b=0;b!==y;++b)_[b]=e[b];g.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,p){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,p!==!0||m===null){const g=u+v*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,_=u;y!==v;++y,_+=4)a.copy(d[y]).applyMatrix4(x,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}class Pc extends Jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Id(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ae(5,5,5),r=new Qi({name:"CubemapFromEquirect",uniforms:qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:Us});r.uniforms.tEquirect.value=e;const a=new Y(s,r),o=e.minFilter;return e.minFilter===Kn&&(e.minFilter=rn),new nc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const iu=256,sv=3,rv=20,Qd=256,jd=16,av=3,ov=new U,lv=new Ot;class Ka{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new nc(1,10,null),this._boxMesh=new Y(new Ae(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=ov}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(lv));const m=new nc(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=au(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ru(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(iu,n0(t))}_fromTexture(t,e){t.mapping===Hs||t.mapping===Ir?this._setSize(t.image.length===0?iu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=su(t,!1,!1),n=Math.log2(t)-sv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=su(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Hs||t.mapping===Ir?(this._cubemapMaterial===null&&(this._cubemapMaterial=au()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ru()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=cv(),this._integrationMaterial=hv());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/jd);for(let a=0;a<=n;a++){const o=Ka.lodToRoughness(a,n);if(a>n-av)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(Qd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=uv());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}}function su(i,t,e){return new Pc(i,{minFilter:Kn,generateMipmaps:t,type:jn,colorSpace:Va,depthBuffer:e})}function $r(i,t,e){return new Qi({name:i,uniforms:t,vertexShader:re.cube_vert,fragmentShader:e,side:xn,blending:Us,depthTest:!1,depthWrite:!1})}function cv(){return $r("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qd}u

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
	`)}function hv(){return $r("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jd}},`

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
	`)}function uv(){return $r("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rv}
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
	`)}function ru(){return $r("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function au(){return $r("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function dv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,u=!1){return f==null?null:u?a(f):r(f)}function r(f){if(f&&f.isTexture){const u=f.mapping;if(u===yo||u===So)if(t.has(f)){const p=t.get(f).texture;return o(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const v=new Pc(p.height);return v.fromEquirectangularTexture(i,f),t.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const u=f.mapping,p=u===yo||u===So,v=u===Hs||u===Ir;if(p||v){let m=e.get(f);const g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Ka(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{const x=f.image;return p&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new Ka(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,u){return u===yo?f.mapping=Hs:u===So&&(f.mapping=Ir),f}function l(f){let u=0;const p=6;for(let v=0;v<p;v++)f[v]!==void 0&&u++;return u===p}function c(f){const u=f.target;u.removeEventListener("dispose",c);const p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(f){const u=f.target;u.removeEventListener("dispose",h);const p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function fv(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ka("WebGLRenderer: "+n+" extension not supported."),s}}}function pv(i,t,e,n){const s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(const m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);const v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(p){const v=p.attributes;for(const m in v)t.update(v[m],i.ARRAY_BUFFER)}function d(p){const v=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const x=v!==null?v.array.length:m.array.length/3-1,y=m.count>=65535?Rd:Cd,_=new y(Math.ceil(x/3)*6,1),b=_.array;if(v!==null){const M=v.array;g=v.version;for(let S=0,R=0;S<x;S+=3){const T=M[S+0],N=M[S+1],O=M[S+2];b[R++]=T,b[R++]=N,b[R++]=N,b[R++]=O,b[R++]=O,b[R++]=T}}else{g=m.version;for(let M=0,S=0;M<x;M+=3){const R=M+0,T=M+1,N=M+2;b[S++]=R,b[S++]=T,b[S++]=T,b[S++]=N,b[S++]=N,b[S++]=R}}_.version=g;const E=r.get(p);E&&t.remove(E),r.set(p,_)}function f(p){const v=r.get(p);if(v){const m=p.index;m!==null&&v.version<m.version&&d(p)}else d(p);return r.get(p)}function u(){for(const p in s){const v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function mv(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,u){u!==0&&(i.drawElementsInstanced(n,f,r,d*a,u),e.update(f,n,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,u);let v=0;for(let m=0;m<u;m++)v+=f[m];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function gv(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ge("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function xv(i,t,e){const n=new WeakMap,s=new Fe;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==d){let R=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();const u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let y=0;u===!0&&(y=1),p===!0&&(y=2),v===!0&&(y=3);let _=o.attributes.position.count*y,b=1;_>t.maxTextureSize&&(b=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const E=new Float32Array(_*b*4*d),M=new Ed(E,_,b,d);M.type=Fn,M.needsUpdate=!0;const S=y*4;for(let T=0;T<d;T++){const N=m[T],O=g[T],H=x[T],I=_*b*4*T;for(let X=0;X<N.count;X++){const V=X*S;u===!0&&(s.fromBufferAttribute(N,X),E[I+V+0]=s.x,E[I+V+1]=s.y,E[I+V+2]=s.z,E[I+V+3]=0),p===!0&&(s.fromBufferAttribute(O,X),E[I+V+4]=s.x,E[I+V+5]=s.y,E[I+V+6]=s.z,E[I+V+7]=0),v===!0&&(s.fromBufferAttribute(H,X),E[I+V+8]=s.x,E[I+V+9]=s.y,E[I+V+10]=s.z,E[I+V+11]=H.itemSize===4?s.w:1)}}f={count:d,texture:M,size:new bt(_,b)},n.set(o,f),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let v=0;v<c.length;v++)u+=c[v];const p=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function vv(i,t,e,n,s){let r=new WeakMap;function a(c){const h=s.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const _v={[sd]:"LINEAR_TONE_MAPPING",[rd]:"REINHARD_TONE_MAPPING",[ad]:"CINEON_TONE_MAPPING",[od]:"ACES_FILMIC_TONE_MAPPING",[cd]:"AGX_TONE_MAPPING",[hd]:"NEUTRAL_TONE_MAPPING",[ld]:"CUSTOM_TONE_MAPPING"};function Mv(i,t,e,n,s,r){const a=new Jn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new we;h.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new te([0,2,0,0,2,0],2));const d=new hm({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Y(h,d),u=new Zd(-1,1,1,-1,0,1);let p=null,v=null,m=!1,g,x=null,y=[],_=!1;this.setSize=function(b,E){a.setSize(b,E),o!==null&&o.setSize(b,E),l!==null&&l.setSize(b,E);for(let M=0;M<y.length;M++){const S=y[M];S.setSize&&S.setSize(b,E)}},this.setEffects=function(b){y=b,_=y.length>0&&y[0].isRenderPass===!0;const E=a.width,M=a.height;y.length>0&&o===null&&(o=new Jn(E,M,{type:jn,depthBuffer:!1,stencilBuffer:!1}),l=new Jn(E,M,{type:jn,depthBuffer:!1,stencilBuffer:!1}));const S=s===!0&&y.some(R=>R.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Ws(E,M),r===!0&&(c.format=Ci,c.type=Vs)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let R=0;R<y.length;R++){const T=y[R];T.setSize&&T.setSize(E,M),S&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(b,E){if(m||b.toneMapping===ui&&y.length===0)return!1;if(x=E,E!==null){const M=E.width,S=E.height;(a.width!==M||a.height!==S)&&this.setSize(M,S)}return _===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=ui,!0},this.hasRenderPass=function(){return _},this.end=function(b,E){b.toneMapping=g,m=!0;let M=a,S=o;for(let R=0;R<y.length;R++){const T=y[R];T.enabled!==!1&&(T.render(b,S,M,E),T.needsSwap!==!1&&(M=S,S=S===o?l:o))}if(p!==b.outputColorSpace||v!==b.toneMapping){p=b.outputColorSpace,v=b.toneMapping,d.defines={},fe.getTransfer(p)===Se&&(d.defines.SRGB_TRANSFER="");const R=_v[v];R&&(d.defines[R]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=M.texture,b.setRenderTarget(x),b.render(f,u),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}const tf=new an,ef=new Ws(1,1),nf=new Nd(1),sf=new Ed,rf=new l0,af=new Id,ou=[],lu=[],cu=new Float32Array(16),hu=new Float32Array(9),uu=new Float32Array(4);function Ks(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=ou[s];if(r===void 0&&(r=new Float32Array(s),ou[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function so(i,t){let e=lu[t];e===void 0&&(e=new Int32Array(t),lu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function yv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Sv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function bv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function wv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function Ev(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,n))return;uu.set(n),i.uniformMatrix2fv(this.addr,!1,uu),He(e,n)}}function Av(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,n))return;hu.set(n),i.uniformMatrix3fv(this.addr,!1,hu),He(e,n)}}function Tv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,n))return;cu.set(n),i.uniformMatrix4fv(this.addr,!1,cu),He(e,n)}}function Cv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Rv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function Pv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function Lv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function Iv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Dv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function Nv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function Uv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function ro(i){return i.version===0&&(i.compareFunction=Md,i.needsUpdate=!0),i}function Fv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ro(ef):r=tf,e.setTexture2D(t||r,s)}function Ov(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||rf,s)}function kv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ro(nf):r=af,e.setTextureCube(t||r,s)}function Bv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||sf,s)}function zv(i){switch(i){case 5126:return yv;case 35664:return Sv;case 35665:return bv;case 35666:return wv;case 35674:return Ev;case 35675:return Av;case 35676:return Tv;case 5124:case 35670:return Cv;case 35667:case 35671:return Rv;case 35668:case 35672:return Pv;case 35669:case 35673:return Lv;case 5125:return Iv;case 36294:return Dv;case 36295:return Nv;case 36296:return Uv;case 35678:case 36198:case 36298:case 36306:case 35682:return Fv;case 35679:case 36299:case 36307:return Ov;case 35680:case 36300:case 36308:case 36293:return kv;case 36289:case 36303:case 36311:case 36292:return Bv}}function Gv(i,t){i.uniform1fv(this.addr,t)}function Hv(i,t){const e=Ks(t,this.size,2);i.uniform2fv(this.addr,e)}function Vv(i,t){const e=Ks(t,this.size,3);i.uniform3fv(this.addr,e)}function Wv(i,t){const e=Ks(t,this.size,4);i.uniform4fv(this.addr,e)}function Xv(i,t){const e=Ks(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function $v(i,t){const e=Ks(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function qv(i,t){const e=Ks(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Yv(i,t){i.uniform1iv(this.addr,t)}function Zv(i,t){i.uniform2iv(this.addr,t)}function Kv(i,t){i.uniform3iv(this.addr,t)}function Jv(i,t){i.uniform4iv(this.addr,t)}function Qv(i,t){i.uniform1uiv(this.addr,t)}function jv(i,t){i.uniform2uiv(this.addr,t)}function t_(i,t){i.uniform3uiv(this.addr,t)}function e_(i,t){i.uniform4uiv(this.addr,t)}function n_(i,t,e){const n=this.cache,s=t.length,r=so(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),He(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ro(ef):a=tf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function i_(i,t,e){const n=this.cache,s=t.length,r=so(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||rf,r[a])}function s_(i,t,e){const n=this.cache,s=t.length,r=so(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),He(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ro(nf):a=af;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function r_(i,t,e){const n=this.cache,s=t.length,r=so(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||sf,r[a])}function a_(i){switch(i){case 5126:return Gv;case 35664:return Hv;case 35665:return Vv;case 35666:return Wv;case 35674:return Xv;case 35675:return $v;case 35676:return qv;case 5124:case 35670:return Yv;case 35667:case 35671:return Zv;case 35668:case 35672:return Kv;case 35669:case 35673:return Jv;case 5125:return Qv;case 36294:return jv;case 36295:return t_;case 36296:return e_;case 35678:case 36198:case 36298:case 36306:case 35682:return n_;case 35679:case 36299:case 36307:return i_;case 35680:case 36300:case 36308:case 36293:return s_;case 36289:case 36303:case 36311:case 36292:return r_}}class o_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=zv(e.type)}}class l_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=a_(e.type)}}class c_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const jo=/(\w+)(\])?(\[|\.)?/g;function du(i,t){i.seq.push(t),i.map[t.id]=t}function h_(i,t,e){const n=i.name,s=n.length;for(jo.lastIndex=0;;){const r=jo.exec(n),a=jo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){du(e,c===void 0?new o_(o,i,t):new l_(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new c_(o),du(e,d)),e=d}}}class Ba{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);h_(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function fu(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const u_=37297;let d_=0;function f_(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const pu=new Yt;function p_(i){fe._getMatrix(pu,fe.workingColorSpace,i);const t=`mat3( ${pu.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case Wa:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function mu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+f_(i.getShaderSource(t),o)}else return r}function m_(i,t){const e=p_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const g_={[sd]:"Linear",[rd]:"Reinhard",[ad]:"Cineon",[od]:"ACESFilmic",[cd]:"AgX",[hd]:"Neutral",[ld]:"Custom"};function x_(i,t){const e=g_[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ra=new U;function v_(){fe.getLuminanceCoefficients(Ra);const i=Ra.x.toFixed(4),t=Ra.y.toFixed(4),e=Ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function __(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xr).join(`
`)}function M_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function y_(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function xr(i){return i!==""}function gu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function xu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const S_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ic(i){return i.replace(S_,b_)}function b_(i,t){const e=re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ic(e)}const w_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vu(i){return i.replace(w_,E_)}function E_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _u(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const A_={[Da]:"SHADOWMAP_TYPE_PCF",[mr]:"SHADOWMAP_TYPE_VSM"};function T_(i){return A_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const C_={[Ir]:"ENVMAP_MODE_REFRACTION"};function R_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":C_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const P_={[fc]:"ENVMAP_BLENDING_MULTIPLY",[zp]:"ENVMAP_BLENDING_MIX",[Gp]:"ENVMAP_BLENDING_ADD"};function L_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":P_[i.combine]||"ENVMAP_BLENDING_NONE"}function I_(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=T_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=R_(e),d=L_(e),f=__(e),u=M_(r),p=s.createProgram();let v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(xr).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(xr).join(`
`),m.length>0&&(m+=`
`)):(v=[_u(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xr).join(`
`),m=[_u(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ui?"#define TONE_MAPPING":"",e.toneMapping!==ui?re.tonemapping_pars_fragment:"",e.toneMapping!==ui?x_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,m_("linearToOutputTexel",e.outputColorSpace),v_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xr).join(`
`)),a=ic(a),a=gu(a,e),a=xu(a,e),o=ic(o),o=gu(o,e),o=xu(o,e),a=vu(a),o=vu(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=g+v+a,y=g+m+o,_=fu(s,s.VERTEX_SHADER,x),b=fu(s,s.FRAGMENT_SHADER,y);s.attachShader(p,_),s.attachShader(p,b),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(T){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(_)||"",H=s.getShaderInfoLog(b)||"",I=N.trim(),X=O.trim(),V=H.trim();let k=!0,rt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,_,b);else{const $=mu(s,_,"vertex"),et=mu(s,b,"fragment");ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+I+`
`+$+`
`+et)}else I!==""?Xt("WebGLProgram: Program Info Log:",I):(X===""||V==="")&&(rt=!1);rt&&(T.diagnostics={runnable:k,programLog:I,vertexShader:{log:X,prefix:v},fragmentShader:{log:V,prefix:m}})}s.deleteShader(_),s.deleteShader(b),M=new Ba(s,p),S=y_(s,p)}let M;this.getUniforms=function(){return M===void 0&&E(this),M};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,u_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=d_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=b,this}let D_=0;class N_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new U_(t),e.set(t,n)),n}}class U_{constructor(t){this.id=D_++,this.code=t,this.usedTimes=0}}function F_(i){return i===Ki||i===za||i===Ga}function O_(i,t,e,n,s,r){const a=new Ad,o=new N_,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,S,R,T,N,O){const H=T.fog,I=N.geometry,X=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?T.environment:null,V=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,k=t.get(M.envMap||X,V),rt=f[M.type];let $=n.precision;M.precision!==null&&($=n.getMaxPrecision(M.precision),$!==M.precision&&Xt("WebGLProgram.getParameters:",M.precision,"not supported, using",$,"instead."));const et=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,st=et!==void 0?et.length:0;let Ct=0;I.morphAttributes.position!==void 0&&(Ct=1),I.morphAttributes.normal!==void 0&&(Ct=2),I.morphAttributes.color!==void 0&&(Ct=3);let Wt,J,ft,wt;if(rt){const Et=$n[rt];Wt=Et.vertexShader,J=Et.fragmentShader}else{Wt=M.vertexShader,J=M.fragmentShader;const Et=o.getVertexShaderStage(M),ye=o.getFragmentShaderStage(M);o.update(M,Et,ye),ft=Et.id,wt=ye.id}const Bt=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Ut=N.isInstancedMesh===!0,ve=N.isBatchedMesh===!0,Nt=!!M.map,jt=!!M.matcap,ae=!!k,Kt=ae&&k.isPMREMTexture===!0,Jt=!!M.aoMap,Te=!!M.lightMap,Ee=!!M.bumpMap&&M.wireframe===!1,Ce=!!M.normalMap,$e=!!M.displacementMap,Ne=!!M.emissiveMap,Z=!!M.metalnessMap,at=!!M.roughnessMap,Pt=M.anisotropy>0,P=M.clearcoat>0,kt=M.diffuseRoughness>0,zt=M.dispersion>0,ie=M.retroreflectivity>0,ht=M.iridescence>0,$t=M.sheen>0,Rt=M.transmission>0,qt=Pt&&!!M.anisotropyMap,C=P&&!!M.clearcoatMap,w=P&&!!M.clearcoatNormalMap,B=P&&!!M.clearcoatRoughnessMap,ot=kt&&!!M.diffuseRoughnessMap,nt=ht&&!!M.iridescenceMap,mt=ht&&!!M.iridescenceThicknessMap,Mt=$t&&!!M.sheenColorMap,Q=$t&&!!M.sheenRoughnessMap,j=!!M.specularMap,xt=!!M.specularColorMap,D=!!M.specularIntensityMap,tt=Rt&&!!M.transmissionMap,K=Rt&&!!M.thicknessMap,vt=!!M.gradientMap,ut=!!M.alphaMap,gt=M.alphaTest>0,Gt=!!M.alphaHash,se=!!M.extensions;let lt=ui;M.toneMapped&&(Bt===null||Bt.isXRRenderTarget===!0)&&(lt=i.toneMapping);const Vt=Kt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,ee={shaderID:rt,shaderType:M.type,shaderName:M.name,vertexShader:Wt,fragmentShader:J,defines:M.defines,customVertexShaderID:ft,customFragmentShaderID:wt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:$,batching:ve,batchingColor:ve&&N._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&N.instanceColor!==null,instancingMorph:Ut&&N.morphTexture!==null,outputColorSpace:Bt===null?i.outputColorSpace:Bt.isXRRenderTarget===!0?Bt.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Nt,matcap:jt,envMap:ae,envMapMode:ae&&k.mapping,envMapPMREM:Kt,envMapMaxLod:Kt?Vt.length-1:null,envMapSize:Kt?Vt[0].width:null,aoMap:Jt,lightMap:Te,bumpMap:Ee,normalMap:Ce,displacementMap:$e,emissiveMap:Ne,normalMapObjectSpace:Ce&&M.normalMapType===Wp,normalMapTangentSpace:Ce&&M.normalMapType===Ha,packedNormalMap:Ce&&M.normalMapType===Ha&&F_(M.normalMap.format),metalnessMap:Z,roughnessMap:at,anisotropy:Pt,anisotropyMap:qt,clearcoat:P,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:B,diffuseRoughness:kt,diffuseRoughnessMap:ot,dispersion:zt,retroreflection:ie,iridescence:ht,iridescenceMap:nt,iridescenceThicknessMap:mt,sheen:$t,sheenColorMap:Mt,sheenRoughnessMap:Q,specularMap:j,specularColorMap:xt,specularIntensityMap:D,transmission:Rt,transmissionMap:tt,thicknessMap:K,gradientMap:vt,opaque:M.transparent===!1&&M.blending===_r&&M.alphaToCoverage===!1,alphaMap:ut,alphaTest:gt,alphaHash:Gt,combine:M.combine,mapUv:Nt&&u(M.map.channel),aoMapUv:Jt&&u(M.aoMap.channel),lightMapUv:Te&&u(M.lightMap.channel),bumpMapUv:Ee&&u(M.bumpMap.channel),normalMapUv:Ce&&u(M.normalMap.channel),displacementMapUv:$e&&u(M.displacementMap.channel),emissiveMapUv:Ne&&u(M.emissiveMap.channel),metalnessMapUv:Z&&u(M.metalnessMap.channel),roughnessMapUv:at&&u(M.roughnessMap.channel),anisotropyMapUv:qt&&u(M.anisotropyMap.channel),clearcoatMapUv:C&&u(M.clearcoatMap.channel),clearcoatNormalMapUv:w&&u(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&u(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&u(M.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&u(M.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&u(M.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&u(M.sheenColorMap.channel),sheenRoughnessMapUv:Q&&u(M.sheenRoughnessMap.channel),specularMapUv:j&&u(M.specularMap.channel),specularColorMapUv:xt&&u(M.specularColorMap.channel),specularIntensityMapUv:D&&u(M.specularIntensityMap.channel),transmissionMapUv:tt&&u(M.transmissionMap.channel),thicknessMapUv:K&&u(M.thicknessMap.channel),alphaMapUv:ut&&u(M.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Ce||Pt),vertexNormals:!!I.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!I.attributes.uv&&(Nt||ut),fog:!!H,useFog:M.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||I.attributes.normal===void 0&&Ce===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:Ct,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:O.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,decodeVideoTexture:Nt&&M.map.isVideoTexture===!0&&fe.getTransfer(M.map.colorSpace)===Se,decodeVideoTextureEmissive:Ne&&M.emissiveMap.isVideoTexture===!0&&fe.getTransfer(M.emissiveMap.colorSpace)===Se,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===De,flipSided:M.side===xn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:se&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&M.extensions.multiDraw===!0||ve)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ee.vertexUv1s=l.has(1),ee.vertexUv2s=l.has(2),ee.vertexUv3s=l.has(3),l.clear(),ee}function v(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const R in M.defines)S.push(R),S.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(m(S,M),g(S,M),S.push(i.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function m(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapPMREM),M.push(S.envMapMaxLod),M.push(S.envMapSize),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.diffuseRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.numSunLights),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numSunLightShadows),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.numLightProbeGrids),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function g(M,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),M.push(a.mask)}function x(M){const S=f[M.type];let R;if(S){const T=$n[S];R=om.clone(T.uniforms)}else R=M.uniforms;return R}function y(M,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new I_(i,S,M,s),c.push(R),h.set(S,R)),R}function _(M){if(--M.usedTimes===0){const S=c.indexOf(M);c[S]=c[c.length-1],c.pop(),h.delete(M.cacheKey),M.destroy()}}function b(M){o.remove(M)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:x,acquireProgram:y,releaseProgram:_,releaseShaderCache:b,programs:c,dispose:E}}function k_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function B_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Mu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function yu(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,p,v,m,g){let x=i[t];return x===void 0?(x={id:f.id,object:f,geometry:u,material:p,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:g},i[t]=x):(x.id=f.id,x.object=f,x.geometry=u,x.material=p,x.materialVariant=a(f),x.groupOrder=v,x.renderOrder=f.renderOrder,x.z=m,x.group=g),t++,x}function l(f,u,p,v,m,g,x){x.reversedDepth===!0&&(m=-m);const y=o(f,u,p,v,m,g);p.transmission>0?n.push(y):p.transparent===!0?s.push(y):e.push(y)}function c(f,u,p,v,m,g){const x=o(f,u,p,v,m,g);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function h(f,u){e.length>1&&e.sort(f||B_),n.length>1&&n.sort(u||Mu),s.length>1&&s.sort(u||Mu)}function d(){for(let f=t,u=i.length;f<u;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function z_(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new yu,i.set(n,[a])):s>=r.length?(a=new yu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function G_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Ot};break;case"SpotLight":e={position:new U,direction:new U,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function H_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let V_=0;function W_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function X_(i){const t=new G_,e=H_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);const s=new U,r=new pe,a=new pe;function o(c){let h=0,d=0,f=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let u=0,p=0,v=0,m=0,g=0,x=0,y=0,_=0,b=0,E=0,M=0,S=0,R=0,T=0;c.sort(W_);for(let O=0,H=c.length;O<H;O++){const I=c[O],X=I.color,V=I.intensity,k=I.distance;let rt=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ki?rt=I.shadow.map.texture:rt=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=X.r*V,d+=X.g*V,f+=X.b*V;else if(I.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(I.sh.coefficients[$],V);T++}else if(I.isSunLight){const $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const et=I.shadow,st=e.get(I);st.shadowIntensity=et.intensity,st.shadowBias=et.bias,st.shadowNormalBias=et.normalBias,st.shadowRadius=et.radius,st.shadowMapSize.copy(et.mapSize).multiply(et.getFrameExtents()),n.sunShadow[p]=st,n.sunShadowMap[p]=rt;const Ct=et.getViewportCount();for(let Wt=0;Wt<Ct;Wt++)n.sunShadowMatrix[v+Wt]=et.getMatrix(Wt),n.sunShadowCascade[v+Wt]=et._cascadeData[Wt];v+=Ct,p++}n.sun[u]=$,u++}else if(I.isDirectionalLight){const $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const et=I.shadow,st=e.get(I);st.shadowIntensity=et.intensity,st.shadowBias=et.bias,st.shadowNormalBias=et.normalBias,st.shadowRadius=et.radius,st.shadowMapSize=et.mapSize,n.directionalShadow[m]=st,n.directionalShadowMap[m]=rt,n.directionalShadowMatrix[m]=I.shadow.matrix,b++}n.directional[m]=$,m++}else if(I.isSpotLight){const $=t.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(X).multiplyScalar(V),$.distance=k,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,n.spot[x]=$;const et=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,et.updateMatrices(I),I.castShadow&&R++),n.spotLightMatrix[x]=et.matrix,I.castShadow){const st=e.get(I);st.shadowIntensity=et.intensity,st.shadowBias=et.bias,st.shadowNormalBias=et.normalBias,st.shadowRadius=et.radius,st.shadowMapSize=et.mapSize,n.spotShadow[x]=st,n.spotShadowMap[x]=rt,M++}x++}else if(I.isRectAreaLight){const $=t.get(I);$.color.copy(X).multiplyScalar(V),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),n.rectArea[y]=$,y++}else if(I.isPointLight){const $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),$.distance=I.distance,$.decay=I.decay,I.castShadow){const et=I.shadow,st=e.get(I);st.shadowIntensity=et.intensity,st.shadowBias=et.bias,st.shadowNormalBias=et.normalBias,st.shadowRadius=et.radius,st.shadowMapSize=et.mapSize,st.shadowCameraNear=et.camera.near,st.shadowCameraFar=et.camera.far,n.pointShadow[g]=st,n.pointShadowMap[g]=rt,n.pointShadowMatrix[g]=I.shadow.matrix,E++}n.point[g]=$,g++}else if(I.isHemisphereLight){const $=t.get(I);$.skyColor.copy(I.color).multiplyScalar(V),$.groundColor.copy(I.groundColor).multiplyScalar(V),n.hemi[_]=$,_++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const N=n.hash;(N.sunLength!==u||N.directionalLength!==m||N.pointLength!==g||N.spotLength!==x||N.rectAreaLength!==y||N.hemiLength!==_||N.numSunShadows!==p||N.numDirectionalShadows!==b||N.numPointShadows!==E||N.numSpotShadows!==M||N.numSpotMaps!==S||N.numLightProbes!==T)&&(n.sun.length=u,n.directional.length=m,n.spot.length=x,n.rectArea.length=y,n.point.length=g,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=T,N.sunLength=u,N.directionalLength=m,N.pointLength=g,N.spotLength=x,N.rectAreaLength=y,N.hemiLength=_,N.numSunShadows=p,N.numDirectionalShadows=b,N.numPointShadows=E,N.numSpotShadows=M,N.numSpotMaps=S,N.numLightProbes=T,n.version=V_++)}function l(c,h){let d=0,f=0,u=0,p=0,v=0,m=0;const g=h.matrixWorldInverse;for(let x=0,y=c.length;x<y;x++){const _=c[x];if(_.isSunLight){const b=n.sun[d];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(g),d++}else if(_.isDirectionalLight){const b=n.directional[f];b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),f++}else if(_.isSpotLight){const b=n.spot[p];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),p++}else if(_.isRectAreaLight){const b=n.rectArea[v];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),v++}else if(_.isPointLight){const b=n.point[u];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),u++}else if(_.isHemisphereLight){const b=n.hemi[m];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Su(i){const t=new X_(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function $_(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Su(i),t.set(s,[o])):r>=a.length?(o=new Su(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const q_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y_=`uniform sampler2D shadow_pass;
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
}`,Z_=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],K_=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],bu=new pe,dr=new U,tl=new U;function J_(i,t,e){let n=new Fr;const s=new bt,r=new bt,a=new Fe,o=new um,l=new dm,c={},h=e.maxTextureSize,d={[zn]:xn,[xn]:zn,[De]:De},f=new Qi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:q_,fragmentShader:Y_}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const p=new we;p.setAttribute("position",new ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Y(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Da;let g=this.type;this.render=function(E,M,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===yp&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Da);const R=i.getRenderTarget(),T=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Us),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const H=g!==this.type;H&&M.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(X=>X.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,X=E.length;I<X;I++){const V=E[I],k=V.shadow;if(k===void 0){Xt("WebGLShadowMap:",V,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const rt=k.getFrameExtents();s.multiply(rt),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,k.mapSize.y=r.y));const $=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=$,k.map===null||H===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===mr){if(V.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Jn(s.x,s.y,{format:Ki,type:jn,minFilter:rn,magFilter:rn,generateMipmaps:!1}),k.map.texture.name=V.name+".shadowMap",k.map.depthTexture=new Ws(s.x,s.y,Fn),k.map.depthTexture.name=V.name+".shadowMapDepth",k.map.depthTexture.format=Pi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Qe,k.map.depthTexture.magFilter=Qe}else V.isPointLight?(k.map=new Pc(s.x),k.map.depthTexture=new Nd(s.x,Qn)):(k.map=new Jn(s.x,s.y),k.map.depthTexture=new Ws(s.x,s.y,Qn)),k.map.depthTexture.name=V.name+".shadowMap",k.map.depthTexture.format=Pi,this.type===Da?(k.map.depthTexture.compareFunction=$?_d:vd,k.map.depthTexture.minFilter=rn,k.map.depthTexture.magFilter=rn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Qe,k.map.depthTexture.magFilter=Qe);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);const et=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();V.isPointLight!==!0&&k.updateMatrices(V,S);const st=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let Ct=0;Ct<et;Ct++){const Wt=k.getCamera(Ct);if(V.isPointLight){const J=k.camera,ft=k.matrix,wt=V.distance||J.far;wt!==J.far&&(J.far=wt,J.updateProjectionMatrix()),dr.setFromMatrixPosition(V.matrixWorld),J.position.copy(dr),tl.copy(J.position),tl.add(Z_[Ct]),J.up.copy(K_[Ct]),J.lookAt(tl),J.updateMatrixWorld(),ft.makeTranslation(-dr.x,-dr.y,-dr.z),bu.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),k._frustum.setFromProjectionMatrix(bu,J.coordinateSystem,J.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,Ct),i.clear();else{Ct===0&&(i.setRenderTarget(k.map),i.clear());const J=k.getViewport(Ct);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),O.viewport(a)}n=k.getFrustum(Ct),_(M,S,Wt,V,st,this.type)}k.isPointLightShadow!==!0&&this.type===mr&&x(k,S),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(R,T,N)};function x(E,M){const S=t.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null?E.mapPass=new Jn(s.x,s.y,{format:Ki,type:jn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(M,null,S,f,v,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(M,null,S,u,v,null)}function y(E,M,S,R){let T=null;const N=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)T=N;else if(T=S.isPointLight===!0?l:o,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const O=T.uuid,H=M.uuid;let I=c[O];I===void 0&&(I={},c[O]=I);let X=I[H];X===void 0&&(X=T.clone(),I[H]=X,M.addEventListener("dispose",b)),T=X}if(T.visible=M.visible,T.wireframe=M.wireframe,R===mr?T.side=M.shadowSide!==null?M.shadowSide:M.side:T.side=M.shadowSide!==null?M.shadowSide:d[M.side],T.alphaMap=M.alphaMap,T.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,T.map=M.map,T.clipShadows=M.clipShadows,T.clippingPlanes=M.clippingPlanes,T.clipIntersection=M.clipIntersection,T.displacementMap=M.displacementMap,T.displacementScale=M.displacementScale,T.displacementBias=M.displacementBias,T.wireframeLinewidth=M.wireframeLinewidth,T.linewidth=M.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const O=i.properties.get(T);O.light=S}return T}function _(E,M,S,R,T,N){if(E.visible===!1)return;if(E.layers.test(T)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&N===mr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const I=t.update(E),X=E.material;if(Array.isArray(X)){const V=I.groups;for(let k=0,rt=V.length;k<rt;k++){const $=V[k],et=X[$.materialIndex];if(et&&et.visible){const st=y(E,et,R,N);E.onBeforeShadow(i,E,M,S,I,st,$),i.renderBufferDirect(S,null,I,st,E,$),E.onAfterShadow(i,E,M,S,I,st,$)}}}else if(X.visible){const V=y(E,X,R,N);E.onBeforeShadow(i,E,M,S,I,V,null),i.renderBufferDirect(S,null,I,V,E,null),E.onAfterShadow(i,E,M,S,I,V,null)}}const H=E.children;for(let I=0,X=H.length;I<X;I++)_(H[I],M,S,R,T,N)}function b(E){E.target.removeEventListener("dispose",b);for(const S in c){const R=c[S],T=E.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}function Q_(i,t){function e(){let D=!1;const tt=new Fe;let K=null;const vt=new Fe(0,0,0,0);return{setMask:function(ut){K!==ut&&!D&&(i.colorMask(ut,ut,ut,ut),K=ut)},setLocked:function(ut){D=ut},setClear:function(ut,gt,Gt,se,lt){lt===!0&&(ut*=se,gt*=se,Gt*=se),tt.set(ut,gt,Gt,se),vt.equals(tt)===!1&&(i.clearColor(ut,gt,Gt,se),vt.copy(tt))},reset:function(){D=!1,K=null,vt.set(-1,0,0,0)}}}function n(){let D=!1,tt=!1,K=null,vt=null,ut=null;return{setReversed:function(gt){if(tt!==gt){const Gt=t.get("EXT_clip_control");gt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),tt=gt;const se=ut;ut=null,this.setClear(se)}},getReversed:function(){return tt},setTest:function(gt){gt?pt(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(gt){K!==gt&&!D&&(i.depthMask(gt),K=gt)},setFunc:function(gt){if(tt&&(gt=t0[gt]),vt!==gt){switch(gt){case fl:i.depthFunc(i.NEVER);break;case pl:i.depthFunc(i.ALWAYS);break;case ml:i.depthFunc(i.LESS);break;case Lr:i.depthFunc(i.LEQUAL);break;case gl:i.depthFunc(i.EQUAL);break;case xl:i.depthFunc(i.GEQUAL);break;case vl:i.depthFunc(i.GREATER);break;case _l:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=gt}},setLocked:function(gt){D=gt},setClear:function(gt){ut!==gt&&(ut=gt,tt&&(gt=1-gt),i.clearDepth(gt))},reset:function(){D=!1,K=null,vt=null,ut=null,tt=!1}}}function s(){let D=!1,tt=null,K=null,vt=null,ut=null,gt=null,Gt=null,se=null,lt=null;return{setTest:function(Vt){D||(Vt?pt(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(Vt){tt!==Vt&&!D&&(i.stencilMask(Vt),tt=Vt)},setFunc:function(Vt,ee,Et){(K!==Vt||vt!==ee||ut!==Et)&&(i.stencilFunc(Vt,ee,Et),K=Vt,vt=ee,ut=Et)},setOp:function(Vt,ee,Et){(gt!==Vt||Gt!==ee||se!==Et)&&(i.stencilOp(Vt,ee,Et),gt=Vt,Gt=ee,se=Et)},setLocked:function(Vt){D=Vt},setClear:function(Vt){lt!==Vt&&(i.clearStencil(Vt),lt=Vt)},reset:function(){D=!1,tt=null,K=null,vt=null,ut=null,gt=null,Gt=null,se=null,lt=null}}}const r=new e,a=new n,o=new s;let l={};const c=new WeakMap;let h={},d={},f={},u=new WeakMap,p=[],v=null,m=!1,g=null,x=null,y=null,_=null,b=null,E=null,M=null,S=new Ot(0,0,0),R=0,T=!1,N=null,O=null,H=null,I=null,X=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,rt=0;const $=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec($)[1]),k=rt>=1):$.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),k=rt>=2);let et=null,st={};const Ct=i.getParameter(i.SCISSOR_BOX),Wt=i.getParameter(i.VIEWPORT),J=new Fe().fromArray(Ct),ft=new Fe().fromArray(Wt);function wt(D,tt,K,vt){const ut=new Uint8Array(4),gt=i.createTexture();i.bindTexture(D,gt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<K;Gt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(tt+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return gt}const Bt={};Bt[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Bt[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Bt[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Bt[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pt(i.DEPTH_TEST),a.setFunc(Lr),Ee(!1),Ce(hh),pt(i.CULL_FACE),Jt(Us);function pt(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Ut(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function ve(D,tt){return f[D]!==tt?(i.bindFramebuffer(D,tt),f[D]=tt,D===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=tt),D===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=tt),!0):!1}function Nt(D,tt){let K=p,vt=!1;if(D){K=u.get(tt),K===void 0&&(K=[],u.set(tt,K));const ut=D.textures;if(K.length!==ut.length||K[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,Gt=ut.length;gt<Gt;gt++)K[gt]=i.COLOR_ATTACHMENT0+gt;K.length=ut.length,vt=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,vt=!0);vt&&i.drawBuffers(K)}function jt(D){return v!==D?(i.useProgram(D),v=D,!0):!1}const ae={[Ls]:i.FUNC_ADD,[bp]:i.FUNC_SUBTRACT,[wp]:i.FUNC_REVERSE_SUBTRACT};ae[Ep]=i.MIN,ae[Ap]=i.MAX;const Kt={[Tp]:i.ZERO,[Cp]:i.ONE,[Rp]:i.SRC_COLOR,[nd]:i.SRC_ALPHA,[Up]:i.SRC_ALPHA_SATURATE,[Dp]:i.DST_COLOR,[Lp]:i.DST_ALPHA,[Pp]:i.ONE_MINUS_SRC_COLOR,[id]:i.ONE_MINUS_SRC_ALPHA,[Np]:i.ONE_MINUS_DST_COLOR,[Ip]:i.ONE_MINUS_DST_ALPHA,[Fp]:i.CONSTANT_COLOR,[Op]:i.ONE_MINUS_CONSTANT_COLOR,[kp]:i.CONSTANT_ALPHA,[Bp]:i.ONE_MINUS_CONSTANT_ALPHA};function Jt(D,tt,K,vt,ut,gt,Gt,se,lt,Vt){if(D===Us){m===!0&&(Ut(i.BLEND),m=!1);return}if(m===!1&&(pt(i.BLEND),m=!0),D!==Sp){if(D!==g||Vt!==T){if((x!==Ls||b!==Ls)&&(i.blendEquation(i.FUNC_ADD),x=Ls,b=Ls),Vt)switch(D){case _r:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xe:i.blendFunc(i.ONE,i.ONE);break;case uh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ge("WebGLState: Invalid blending: ",D);break}else switch(D){case _r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xe:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case uh:ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dh:ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ge("WebGLState: Invalid blending: ",D);break}y=null,_=null,E=null,M=null,S.set(0,0,0),R=0,g=D,T=Vt}return}ut=ut||tt,gt=gt||K,Gt=Gt||vt,(tt!==x||ut!==b)&&(i.blendEquationSeparate(ae[tt],ae[ut]),x=tt,b=ut),(K!==y||vt!==_||gt!==E||Gt!==M)&&(i.blendFuncSeparate(Kt[K],Kt[vt],Kt[gt],Kt[Gt]),y=K,_=vt,E=gt,M=Gt),(se.equals(S)===!1||lt!==R)&&(i.blendColor(se.r,se.g,se.b,lt),S.copy(se),R=lt),g=D,T=!1}function Te(D,tt){D.side===De?Ut(i.CULL_FACE):pt(i.CULL_FACE);let K=D.side===xn;tt&&(K=!K),Ee(K),D.blending===_r&&D.transparent===!1?Jt(Us):Jt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);const vt=D.stencilWrite;o.setTest(vt),vt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ne(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(D){N!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),N=D)}function Ce(D){D!==_p?(pt(i.CULL_FACE),D!==O&&(D===hh?i.cullFace(i.BACK):D===Mp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),O=D}function $e(D){D!==H&&(k&&i.lineWidth(D),H=D)}function Ne(D,tt,K){D?(pt(i.POLYGON_OFFSET_FILL),(I!==tt||X!==K)&&(I=tt,X=K,a.getReversed()&&(tt=-tt,K=-K),i.polygonOffset(tt,K))):Ut(i.POLYGON_OFFSET_FILL)}function Z(D){D?pt(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function at(D){D===void 0&&(D=i.TEXTURE0+V-1),et!==D&&(i.activeTexture(D),et=D)}function Pt(D,tt,K){K===void 0&&(et===null?K=i.TEXTURE0+V-1:K=et);let vt=st[K];vt===void 0&&(vt={type:void 0,texture:void 0},st[K]=vt),(vt.type!==D||vt.texture!==tt)&&(et!==K&&(i.activeTexture(K),et=K),i.bindTexture(D,tt||Bt[D]),vt.type=D,vt.texture=tt)}function P(){const D=st[et];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function kt(){try{i.compressedTexImage2D(...arguments)}catch(D){ge("WebGLState:",D)}}function zt(){try{i.compressedTexImage3D(...arguments)}catch(D){ge("WebGLState:",D)}}function ie(){try{i.texSubImage2D(...arguments)}catch(D){ge("WebGLState:",D)}}function ht(){try{i.texSubImage3D(...arguments)}catch(D){ge("WebGLState:",D)}}function $t(){try{i.compressedTexSubImage2D(...arguments)}catch(D){ge("WebGLState:",D)}}function Rt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){ge("WebGLState:",D)}}function qt(){try{i.texStorage2D(...arguments)}catch(D){ge("WebGLState:",D)}}function C(){try{i.texStorage3D(...arguments)}catch(D){ge("WebGLState:",D)}}function w(){try{i.texImage2D(...arguments)}catch(D){ge("WebGLState:",D)}}function B(){try{i.texImage3D(...arguments)}catch(D){ge("WebGLState:",D)}}function ot(D){return d[D]!==void 0?d[D]:i.getParameter(D)}function nt(D,tt){d[D]!==tt&&(i.pixelStorei(D,tt),d[D]=tt)}function mt(D){J.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),J.copy(D))}function Mt(D){ft.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),ft.copy(D))}function Q(D,tt){let K=c.get(tt);K===void 0&&(K=new WeakMap,c.set(tt,K));let vt=K.get(D);vt===void 0&&(vt=i.getUniformBlockIndex(tt,D.name),i.uniformBlockBinding(tt,vt,vt),K.set(D,vt))}function j(D,tt,K){const ut=c.get(tt).get(D);l[ut]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,ut,K),l[ut]=K)}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},et=null,st={},f={},l={},u=new WeakMap,p=[],v=null,m=!1,g=null,x=null,y=null,_=null,b=null,E=null,M=null,S=new Ot(0,0,0),R=0,T=!1,N=null,O=null,H=null,I=null,X=null,J.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pt,disable:Ut,bindFramebuffer:ve,drawBuffers:Nt,useProgram:jt,setBlending:Jt,setMaterial:Te,setFlipSided:Ee,setCullFace:Ce,setLineWidth:$e,setPolygonOffset:Ne,setScissorTest:Z,activeTexture:at,bindTexture:Pt,unbindTexture:P,compressedTexImage2D:kt,compressedTexImage3D:zt,texImage2D:w,texImage3D:B,pixelStorei:nt,getParameter:ot,updateUBOMapping:Q,uniformBlockBinding:j,texStorage2D:qt,texStorage3D:C,texSubImage2D:ie,texSubImage3D:ht,compressedTexSubImage2D:$t,compressedTexSubImage3D:Rt,scissor:mt,viewport:Mt,reset:xt}}function j_(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,h=new WeakMap,d=new Set;let f;const u=new WeakMap,p=new Set,v=new FinalizationRegistry(C=>p.delete(C));let m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,w){return m?new OffscreenCanvas(C,w):Xa("canvas")}function x(C,w,B){let ot=1;const nt=qt(C);if((nt.width>B||nt.height>B)&&(ot=B/Math.max(nt.width,nt.height)),ot<1)if(typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&C instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&C instanceof ImageBitmap||typeof VideoFrame!="undefined"&&C instanceof VideoFrame){const mt=Math.floor(ot*nt.width),Mt=Math.floor(ot*nt.height);f===void 0&&(f=g(mt,Mt));const Q=w?g(mt,Mt):f;return Q.width=mt,Q.height=Mt,Q.getContext("2d").drawImage(C,0,0,mt,Mt),Xt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+mt+"x"+Mt+")."),Q}else return"data"in C&&Xt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),C;return C}function y(C){return C.generateMipmaps}function _(C){i.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(C,w,B,ot,nt,mt=!1){if(C!==null){if(i[C]!==void 0)return i[C];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Mt;ot&&(Mt=t.get("EXT_texture_norm16"),Mt||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=w;if(w===i.RED&&(B===i.FLOAT&&(Q=i.R32F),B===i.HALF_FLOAT&&(Q=i.R16F),B===i.UNSIGNED_BYTE&&(Q=i.R8),B===i.UNSIGNED_SHORT&&Mt&&(Q=Mt.R16_EXT),B===i.SHORT&&Mt&&(Q=Mt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Q=i.R8UI),B===i.UNSIGNED_SHORT&&(Q=i.R16UI),B===i.UNSIGNED_INT&&(Q=i.R32UI),B===i.BYTE&&(Q=i.R8I),B===i.SHORT&&(Q=i.R16I),B===i.INT&&(Q=i.R32I)),w===i.RG&&(B===i.FLOAT&&(Q=i.RG32F),B===i.HALF_FLOAT&&(Q=i.RG16F),B===i.UNSIGNED_BYTE&&(Q=i.RG8),B===i.UNSIGNED_SHORT&&Mt&&(Q=Mt.RG16_EXT),B===i.SHORT&&Mt&&(Q=Mt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Q=i.RG8UI),B===i.UNSIGNED_SHORT&&(Q=i.RG16UI),B===i.UNSIGNED_INT&&(Q=i.RG32UI),B===i.BYTE&&(Q=i.RG8I),B===i.SHORT&&(Q=i.RG16I),B===i.INT&&(Q=i.RG32I)),w===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),B===i.UNSIGNED_INT&&(Q=i.RGB32UI),B===i.BYTE&&(Q=i.RGB8I),B===i.SHORT&&(Q=i.RGB16I),B===i.INT&&(Q=i.RGB32I)),w===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),B===i.UNSIGNED_INT&&(Q=i.RGBA32UI),B===i.BYTE&&(Q=i.RGBA8I),B===i.SHORT&&(Q=i.RGBA16I),B===i.INT&&(Q=i.RGBA32I)),w===i.RGB&&(B===i.UNSIGNED_SHORT&&Mt&&(Q=Mt.RGB16_EXT),B===i.SHORT&&Mt&&(Q=Mt.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),w===i.RGBA){const j=mt?Wa:fe.getTransfer(nt);B===i.FLOAT&&(Q=i.RGBA32F),B===i.HALF_FLOAT&&(Q=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Q=j===Se?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&Mt&&(Q=Mt.RGBA16_EXT),B===i.SHORT&&Mt&&(Q=Mt.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function M(C,w){let B;return C?w===null||w===Qn||w===Vs?B=i.DEPTH24_STENCIL8:w===Fn?B=i.DEPTH32F_STENCIL8:w===Nr&&(B=i.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Qn||w===Vs?B=i.DEPTH_COMPONENT24:w===Fn?B=i.DEPTH_COMPONENT32F:w===Nr&&(B=i.DEPTH_COMPONENT16),B}function S(C,w){return y(C)===!0||C.isFramebufferTexture&&C.minFilter!==Qe&&C.minFilter!==rn?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function R(C){const w=new WeakRef(C);n.get(C).__ref=w,p.add(w),v.register(C,w,w)}function T(C){const w=n.get(C).__ref;w!==void 0&&(p.delete(w),v.unregister(w))}function N(C){H(C.target)}function O(C){I(C.target)}function H(C){C.removeEventListener("dispose",N),T(C),V(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function I(C){C.removeEventListener("dispose",O),T(C),rt(C)}function X(){for(const C of p){const w=C.deref();w!==void 0&&(w.isRenderTarget===!0?I(w):H(w))}p.clear(),d.clear()}function V(C){const w=n.get(C);if(w.__webglInit===void 0)return;const B=C.source,ot=u.get(B);if(ot){const nt=ot[w.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&k(C),Object.keys(ot).length===0&&u.delete(B)}n.remove(C)}function k(C){const w=n.get(C);i.deleteTexture(w.__webglTexture);const B=C.source,ot=u.get(B);delete ot[w.__cacheKey],a.memory.textures--}function rt(C){const w=n.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();const B=C.depthTexture;if(B&&B.renderTarget===C&&H(B),C.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(w.__webglFramebuffer[nt]))for(let mt=0;mt<w.__webglFramebuffer[nt].length;mt++)i.deleteFramebuffer(w.__webglFramebuffer[nt][mt]);else i.deleteFramebuffer(w.__webglFramebuffer[nt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[nt])}else{if(Array.isArray(w.__webglFramebuffer))for(let nt=0;nt<w.__webglFramebuffer.length;nt++)i.deleteFramebuffer(w.__webglFramebuffer[nt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let nt=0;nt<w.__webglColorRenderbuffer.length;nt++)w.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[nt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const ot=C.textures;for(let nt=0,mt=ot.length;nt<mt;nt++){const Mt=n.get(ot[nt]);Mt.__webglTexture&&(i.deleteTexture(Mt.__webglTexture),a.memory.textures--),n.remove(ot[nt])}n.remove(C)}let $=0;function et(){$=0}function st(){return $}function Ct(C){$=C}function Wt(){const C=$;return C>=s.maxTextures&&Xt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,C}function J(C){const w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function ft(C,w){const B=n.get(C);if(C.isVideoTexture&&$t(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&B.__version!==C.version){const ot=C.image;if(ot===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(B,C,w);return}}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+w)}function wt(C,w){const B=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){Te(B,C,w);return}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+w)}function Bt(C,w){const B=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){Te(B,C,w);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+w)}function pt(C,w){const B=n.get(C);if(C.version>0&&B.__version!==C.version){Ee(B,C,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+w)}const Ut={[Dr]:i.REPEAT,[Un]:i.CLAMP_TO_EDGE,[Ml]:i.MIRRORED_REPEAT},ve={[Qe]:i.NEAREST,[Hp]:i.NEAREST_MIPMAP_NEAREST,[Qr]:i.NEAREST_MIPMAP_LINEAR,[rn]:i.LINEAR,[bo]:i.LINEAR_MIPMAP_NEAREST,[Kn]:i.LINEAR_MIPMAP_LINEAR},Nt={[$p]:i.NEVER,[Md]:i.ALWAYS,[qp]:i.LESS,[vd]:i.LEQUAL,[Yp]:i.EQUAL,[_d]:i.GEQUAL,[Zp]:i.GREATER,[Kp]:i.NOTEQUAL};function jt(C,w){if(w.type===Fn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===rn||w.magFilter===bo||w.magFilter===Qr||w.magFilter===Kn||w.minFilter===rn||w.minFilter===bo||w.minFilter===Qr||w.minFilter===Kn)&&Xt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Ut[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Ut[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Ut[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ve[w.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ve[w.minFilter]),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Nt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Qe||w.minFilter!==Qr&&w.minFilter!==Kn||w.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ae(C,w){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",N),R(w));const ot=w.source;let nt=u.get(ot);nt===void 0&&(nt={},u.set(ot,nt));const mt=J(w);if(mt!==C.__cacheKey){nt[mt]===void 0&&(nt[mt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),nt[mt].usedTimes++;const Mt=nt[C.__cacheKey];Mt!==void 0&&(nt[C.__cacheKey].usedTimes--,Mt.usedTimes===0&&k(w)),C.__cacheKey=mt,C.__webglTexture=nt[mt].texture}return B}function Kt(C,w,B){return Math.floor(Math.floor(C/B)/w)}function Jt(C,w,B,ot){const mt=C.updateRanges;if(mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,B,ot,w.data);else{mt.sort((D,tt)=>D.start-tt.start);let Mt=0;for(let D=1;D<mt.length;D++){const tt=mt[Mt],K=mt[D],vt=tt.start+tt.count,ut=Kt(K.start,w.width,4),gt=Kt(tt.start,w.width,4);K.start<=vt+1&&ut===gt&&Kt(K.start+K.count-1,w.width,4)===ut?tt.count=Math.max(tt.count,K.start+K.count-tt.start):(++Mt,mt[Mt]=K)}mt.length=Mt+1;const Q=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),xt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let D=0,tt=mt.length;D<tt;D++){const K=mt[D],vt=Math.floor(K.start/4),ut=Math.ceil(K.count/4),gt=vt%w.width,Gt=Math.floor(vt/w.width),se=ut,lt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Gt),e.texSubImage2D(i.TEXTURE_2D,0,gt,Gt,se,lt,B,ot,w.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt)}}function Te(C,w,B){let ot=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ot=i.TEXTURE_3D);const nt=ae(C,w),mt=w.source;e.bindTexture(ot,C.__webglTexture,i.TEXTURE0+B);const Mt=n.get(mt);if(mt.version!==Mt.__version||nt===!0){if(e.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap!="undefined"&&w.image instanceof ImageBitmap)===!1){const lt=fe.getPrimaries(fe.workingColorSpace),Vt=w.colorSpace===Yn?null:fe.getPrimaries(w.colorSpace),ee=w.colorSpace===Yn||lt===Vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let j=x(w.image,!1,s.maxTextureSize);j=Rt(w,j);const xt=r.convert(w.format,w.colorSpace),D=r.convert(w.type);let tt=E(w.internalFormat,xt,D,w.normalized,w.colorSpace,w.isVideoTexture);jt(ot,w);let K;const vt=w.mipmaps,ut=w.isVideoTexture!==!0,gt=Mt.__version===void 0||nt===!0,Gt=mt.dataReady,se=S(w,j);if(w.isDepthTexture)tt=M(w.format===Ci,w.type),gt&&(ut?e.texStorage2D(i.TEXTURE_2D,1,tt,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,tt,j.width,j.height,0,xt,D,null));else if(w.isDataTexture)if(vt.length>0){ut&&gt&&e.texStorage2D(i.TEXTURE_2D,se,tt,vt[0].width,vt[0].height);for(let lt=0,Vt=vt.length;lt<Vt;lt++)K=vt[lt],ut?Gt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,K.width,K.height,xt,D,K.data):e.texImage2D(i.TEXTURE_2D,lt,tt,K.width,K.height,0,xt,D,K.data);w.generateMipmaps=!1}else ut?(gt&&e.texStorage2D(i.TEXTURE_2D,se,tt,j.width,j.height),Gt&&Jt(w,j,xt,D)):e.texImage2D(i.TEXTURE_2D,0,tt,j.width,j.height,0,xt,D,j.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ut&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,se,tt,vt[0].width,vt[0].height,j.depth);for(let lt=0,Vt=vt.length;lt<Vt;lt++)if(K=vt[lt],w.format!==On)if(xt!==null)if(ut){if(Gt)if(w.layerUpdates.size>0){const ee=nu(K.width,K.height,w.format,w.type);for(const Et of w.layerUpdates){const ye=K.data.subarray(Et*ee/K.data.BYTES_PER_ELEMENT,(Et+1)*ee/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,Et,K.width,K.height,1,xt,ye)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,K.width,K.height,j.depth,xt,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,tt,K.width,K.height,j.depth,0,K.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?Gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,K.width,K.height,j.depth,xt,D,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,tt,K.width,K.height,j.depth,0,xt,D,K.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ut&&gt&&e.texStorage2D(i.TEXTURE_2D,se,tt,vt[0].width,vt[0].height);for(let lt=0,Vt=vt.length;lt<Vt;lt++)K=vt[lt],w.format!==On?xt!==null?ut?Gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,K.width,K.height,xt,K.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,tt,K.width,K.height,0,K.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?Gt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,K.width,K.height,xt,D,K.data):e.texImage2D(i.TEXTURE_2D,lt,tt,K.width,K.height,0,xt,D,K.data)}else if(w.isDataArrayTexture)if(ut){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,se,tt,j.width,j.height,j.depth),Gt)if(w.layerUpdates.size>0){const lt=nu(j.width,j.height,w.format,w.type);for(const Vt of w.layerUpdates){const ee=j.data.subarray(Vt*lt/j.data.BYTES_PER_ELEMENT,(Vt+1)*lt/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Vt,j.width,j.height,1,xt,D,ee)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,xt,D,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,tt,j.width,j.height,j.depth,0,xt,D,j.data);else if(w.isData3DTexture)ut?(gt&&e.texStorage3D(i.TEXTURE_3D,se,tt,j.width,j.height,j.depth),Gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,xt,D,j.data)):e.texImage3D(i.TEXTURE_3D,0,tt,j.width,j.height,j.depth,0,xt,D,j.data);else if(w.isFramebufferTexture){if(gt)if(ut)e.texStorage2D(i.TEXTURE_2D,se,tt,j.width,j.height);else{let lt=j.width,Vt=j.height;for(let ee=0;ee<se;ee++)e.texImage2D(i.TEXTURE_2D,ee,tt,lt,Vt,0,xt,D,null),lt>>=1,Vt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){const lt=i.canvas;if(lt.hasAttribute("layoutsubtree")||lt.setAttribute("layoutsubtree","true"),j.parentNode!==lt){lt.appendChild(j),d.add(w),lt.onpaint=Vt=>{const ee=Vt.changedElements;for(const Et of d)ee.includes(Et.image)&&(Et.needsUpdate=!0)},lt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,j);else{const ee=i.RGBA,Et=i.RGBA,ye=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ee,Et,ye,j)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(vt.length>0){if(ut&&gt){const lt=qt(vt[0]);e.texStorage2D(i.TEXTURE_2D,se,tt,lt.width,lt.height)}for(let lt=0,Vt=vt.length;lt<Vt;lt++)K=vt[lt],ut?Gt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,xt,D,K):e.texImage2D(i.TEXTURE_2D,lt,tt,xt,D,K);w.generateMipmaps=!1}else if(ut){if(gt){const lt=qt(j);e.texStorage2D(i.TEXTURE_2D,se,tt,lt.width,lt.height)}Gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,D,j)}else e.texImage2D(i.TEXTURE_2D,0,tt,xt,D,j);y(w)&&w.mipmapsAutoUpdate===!0&&_(ot),Mt.__version=mt.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Ee(C,w,B){if(w.image.length!==6)return;const ot=ae(C,w),nt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+B);const mt=n.get(nt);if(nt.version!==mt.__version||ot===!0){e.activeTexture(i.TEXTURE0+B);const Mt=fe.getPrimaries(fe.workingColorSpace),Q=w.colorSpace===Yn?null:fe.getPrimaries(w.colorSpace),j=w.colorSpace===Yn||Mt===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const xt=w.isCompressedTexture||w.image[0].isCompressedTexture,D=w.image[0]&&w.image[0].isDataTexture,tt=[];for(let Et=0;Et<6;Et++)!xt&&!D?tt[Et]=x(w.image[Et],!0,s.maxCubemapSize):tt[Et]=D?w.image[Et].image:w.image[Et],tt[Et]=Rt(w,tt[Et]);const K=tt[0],vt=r.convert(w.format,w.colorSpace),ut=r.convert(w.type);let gt=E(w.internalFormat,vt,ut,w.normalized,w.colorSpace);const Gt=w.isVideoTexture!==!0,se=mt.__version===void 0||ot===!0,lt=nt.dataReady;let Vt=S(w,K);jt(i.TEXTURE_CUBE_MAP,w);let ee;if(w.isDepthTexture){if(gt=M(w.format===Ci,w.type),se)if(Gt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,gt,K.width,K.height);else for(let Et=0;Et<6;Et++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,gt,K.width,K.height,0,vt,ut,null)}else if(xt){Gt&&se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,gt,K.width,K.height);for(let Et=0;Et<6;Et++){ee=tt[Et].mipmaps;for(let ye=0;ye<ee.length;ye++){const Ve=ee[ye];w.format!==On?vt!==null?Gt?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ye,0,0,Ve.width,Ve.height,vt,Ve.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ye,gt,Ve.width,Ve.height,0,Ve.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ye,0,0,Ve.width,Ve.height,vt,ut,Ve.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ye,gt,Ve.width,Ve.height,0,vt,ut,Ve.data)}}}else{if(ee=w.mipmaps,Gt&&se){ee.length>0&&Vt++;const Et=qt(tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,gt,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(D){Gt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,tt[Et].width,tt[Et].height,vt,ut,tt[Et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,gt,tt[Et].width,tt[Et].height,0,vt,ut,tt[Et].data);for(let ye=0;ye<ee.length;ye++){const vi=ee[ye].image[Et].image;Gt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ye+1,0,0,vi.width,vi.height,vt,ut,vi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ye+1,gt,vi.width,vi.height,0,vt,ut,vi.data)}}else{Gt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,vt,ut,tt[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,gt,vt,ut,tt[Et]);for(let ye=0;ye<ee.length;ye++){const Ve=ee[ye];Gt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ye+1,0,0,vt,ut,Ve.image[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ye+1,gt,vt,ut,Ve.image[Et])}}}y(w)&&w.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),mt.__version=nt.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Ce(C,w,B,ot,nt,mt){const Mt=r.convert(B.format,B.colorSpace),Q=r.convert(B.type),j=E(B.internalFormat,Mt,Q,B.normalized,B.colorSpace),xt=n.get(w),D=n.get(B);if(D.__renderTarget=w,!xt.__hasExternalTextures){const tt=Math.max(1,w.width>>mt),K=Math.max(1,w.height>>mt);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,mt,j,tt,K,w.depth,0,Mt,Q,null):e.texImage2D(nt,mt,j,tt,K,0,Mt,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),ht(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,nt,D.__webglTexture,0,ie(w)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,nt,D.__webglTexture,mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function $e(C,w,B){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer){const ot=w.depthTexture,nt=ot&&ot.isDepthTexture?ot.type:null,mt=M(w.stencilBuffer,nt),Mt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ht(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie(w),mt,w.width,w.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie(w),mt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,mt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,C)}else{const ot=w.textures;for(let nt=0;nt<ot.length;nt++){const mt=ot[nt],Mt=r.convert(mt.format,mt.colorSpace),Q=r.convert(mt.type),j=E(mt.internalFormat,Mt,Q,mt.normalized,mt.colorSpace);ht(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie(w),j,w.width,w.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie(w),j,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,j,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ne(C,w,B){const ot=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const nt=n.get(w.depthTexture);nt.__renderTarget=w;const mt=ot?w.depthTexture.image[0]:w.depthTexture.image;(!nt.__webglTexture||mt.width!==w.width||mt.height!==w.height)&&(mt.width=w.width,mt.height=w.height,w.depthTexture.needsUpdate=!0),ot?pt(w.depthTexture,0):ft(w.depthTexture,0);const Mt=nt.__webglTexture,Q=ie(w),j=ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,xt=w.depthTexture.format===Ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Pi)ht(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,j,Mt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,xt,j,Mt,0);else if(w.depthTexture.format===Ci)ht(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,j,Mt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,xt,j,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Z(C){const w=n.get(C),B=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){const ot=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ot){const nt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ot.removeEventListener("dispose",nt)};ot.addEventListener("dispose",nt),w.__depthDisposeCallback=nt}w.__boundDepthTexture=ot}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(B)for(let ot=0;ot<6;ot++)Ne(w.__webglFramebuffer[ot],C,ot);else C.texture.mipmaps.length>0?Ne(w.__webglFramebuffer[0],C,0):Ne(w.__webglFramebuffer,C,0);else if(B){w.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ot]),w.__webglDepthbuffer[ot]===void 0)w.__webglDepthbuffer[ot]=i.createRenderbuffer(),$e(w.__webglDepthbuffer[ot],C,!1);else{const nt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=w.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,mt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),$e(w.__webglDepthbuffer,C,!1);else{const nt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(C,w,B){const ot=n.get(C);w!==void 0&&Ce(ot.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Z(C)}function Pt(C){const w=C.texture,B=n.get(C),ot=n.get(w);C.addEventListener("dispose",O),R(C);const nt=C.textures,mt=C.isWebGLCubeRenderTarget===!0,Mt=nt.length>1;if(Mt||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=w.version,a.memory.textures++),mt){B.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(w.mipmaps.length>0){B.__webglFramebuffer[Q]=[];for(let j=0;j<w.mipmaps.length;j++)B.__webglFramebuffer[Q][j]=i.createFramebuffer()}else B.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(w.mipmaps.length>0){B.__webglFramebuffer=[];for(let Q=0;Q<w.mipmaps.length;Q++)B.__webglFramebuffer[Q]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let Q=0,j=nt.length;Q<j;Q++){const xt=n.get(nt[Q]);xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ht(C)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Q=0;Q<nt.length;Q++){const j=nt[Q];B.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[Q]);const xt=r.convert(j.format,j.colorSpace),D=r.convert(j.type),tt=E(j.internalFormat,xt,D,j.normalized,j.colorSpace,C.isXRRenderTarget===!0),K=ie(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,tt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,B.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),$e(B.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(mt){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),jt(i.TEXTURE_CUBE_MAP,w);for(let Q=0;Q<6;Q++)if(w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)Ce(B.__webglFramebuffer[Q][j],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,j);else Ce(B.__webglFramebuffer[Q],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);y(w)?_(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let Q=0,j=nt.length;Q<j;Q++){const xt=nt[Q],D=n.get(xt);let tt=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(tt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,D.__webglTexture),jt(tt,xt),Ce(B.__webglFramebuffer,C,xt,i.COLOR_ATTACHMENT0+Q,tt,0),y(xt)&&_(tt)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,ot.__webglTexture),jt(Q,w),w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)Ce(B.__webglFramebuffer[j],C,w,i.COLOR_ATTACHMENT0,Q,j);else Ce(B.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,Q,0);y(w)?_(Q):w.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Z(C)}function P(C){const w=C.textures;for(let B=0,ot=w.length;B<ot;B++){const nt=w[B];if(y(nt)&&nt.mipmapsAutoUpdate===!0){const mt=b(C),Mt=n.get(nt).__webglTexture;e.bindTexture(mt,Mt),_(mt),e.unbindTexture()}}}const kt=[];function zt(C){if(C.samples>0){if(ht(C)===!1){const w=C.textures,B=C.width,ot=C.height;let nt=i.COLOR_BUFFER_BIT;const mt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(C),Q=w.length>1;if(Q)for(let xt=0;xt<w.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let xt=0;xt<w.length;xt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[xt]);const D=n.get(w[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,D,0)}i.blitFramebuffer(0,0,B,ot,0,0,B,ot,nt,i.NEAREST),l===!0&&(kt.length=0,kt.push(i.COLOR_ATTACHMENT0+xt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&kt.push(mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let xt=0;xt<w.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[xt]);const D=n.get(w[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,D,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const w=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ie(C){return Math.min(s.maxSamples,C.samples)}function ht(C){const w=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function $t(C){const w=a.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function Rt(C,w){const B=C.colorSpace,ot=C.format,nt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==Va&&B!==Yn&&(fe.getTransfer(B)===Se?(ot!==On||nt!==Mn)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ge("WebGLTextures: Unsupported texture color space:",B)),w}function qt(C){return typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame!="undefined"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Wt,this.resetTextureUnits=et,this.getTextureUnits=st,this.setTextureUnits=Ct,this.setTexture2D=ft,this.setTexture2DArray=wt,this.setTexture3D=Bt,this.setTextureCube=pt,this.rebindTextures=at,this.setupRenderTarget=Pt,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=Z,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=ht,this.dispose=X}function tM(i,t){function e(n,s=Yn){let r;const a=fe.getTransfer(s);if(n===Mn)return i.UNSIGNED_BYTE;if(n===mc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===gc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===pd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===md)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===dd)return i.BYTE;if(n===fd)return i.SHORT;if(n===Nr)return i.UNSIGNED_SHORT;if(n===pc)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===jn)return i.HALF_FLOAT;if(n===gd)return i.ALPHA;if(n===xd)return i.RGB;if(n===On)return i.RGBA;if(n===Pi)return i.DEPTH_COMPONENT;if(n===Ci)return i.DEPTH_STENCIL;if(n===xc)return i.RED;if(n===vc)return i.RED_INTEGER;if(n===Ki)return i.RG;if(n===_c)return i.RG_INTEGER;if(n===Mc)return i.RGBA_INTEGER;if(n===Na||n===Ua||n===Fa||n===Oa)if(a===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yl||n===Sl||n===bl||n===wl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===El||n===Al||n===Tl||n===Cl||n===Rl||n===za||n===Pl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===El||n===Al)return a===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Cl)return r.COMPRESSED_R11_EAC;if(n===Rl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===za)return r.COMPRESSED_RG11_EAC;if(n===Pl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ll||n===Il||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===kl||n===Bl||n===zl||n===Gl||n===Hl||n===Vl||n===Wl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ll)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Il)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ul)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ol)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xl||n===$l||n===ql)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Xl)return a===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yl||n===Zl||n===Ga||n===Kl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ga)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const eM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nM=`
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

}`;class iM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Ud(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Qi({vertexShader:eM,fragmentShader:nM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Y(new dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class sM extends es{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,p=null;const v=typeof XRWebGLBinding!="undefined",m=new iM,g={},x=e.getContextAttributes();let y=null,_=null;const b=[],E=[],M=new bt;let S=null,R=null;const T=new Ln;T.viewport=new Fe;const N=new Ln;N.viewport=new Fe;const O=[T,N],H=new gm;let I=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ft=b[J];return ft===void 0&&(ft=new Io,b[J]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(J){let ft=b[J];return ft===void 0&&(ft=new Io,b[J]=ft),ft.getGripSpace()},this.getHand=function(J){let ft=b[J];return ft===void 0&&(ft=new Io,b[J]=ft),ft.getHandSpace()};function V(J){const ft=E.indexOf(J.inputSource);if(ft===-1)return;const wt=b[ft];wt!==void 0&&(wt.update(J.inputSource,J.frame,c||a),wt.dispatchEvent({type:J.type,data:J.inputSource}))}function k(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",rt);for(let J=0;J<b.length;J++){const ft=E[J];ft!==null&&(E[J]=null,b[J].disconnect(ft))}I=null,X=null,m.reset();for(const J in g)delete g[J];if(t.setRenderTarget(y),u=null,f=null,d=null,s=null,_=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(M.width,M.height,!1),R!==null){const J=R.camera;J.fov=R.fov,J.zoom=R.zoom,J.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",k),s.addEventListener("inputsourceschange",rt),x.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(M),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Bt=null,pt=null;x.depth&&(pt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=x.stencil?Ci:Pi,Bt=x.stencil?Vs:Qn);const Ut={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Ut),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Jn(f.textureWidth,f.textureHeight,{format:On,type:Mn,depthTexture:new Ws(f.textureWidth,f.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const wt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new Jn(u.framebufferWidth,u.framebufferHeight,{format:On,type:Mn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Wt.setContext(s),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function rt(J){for(let ft=0;ft<J.removed.length;ft++){const wt=J.removed[ft],Bt=E.indexOf(wt);Bt>=0&&(E[Bt]=null,b[Bt].disconnect(wt))}for(let ft=0;ft<J.added.length;ft++){const wt=J.added[ft];let Bt=E.indexOf(wt);if(Bt===-1){for(let Ut=0;Ut<b.length;Ut++)if(Ut>=E.length){E.push(wt),Bt=Ut;break}else if(E[Ut]===null){E[Ut]=wt,Bt=Ut;break}if(Bt===-1)break}const pt=b[Bt];pt&&pt.connect(wt)}}function $(J,ft){ft===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ft.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ft=J.near,wt=J.far;m.texture!==null&&(m.depthNear>0&&(ft=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),H.near=N.near=T.near=ft,H.far=N.far=T.far=wt,(I!==H.near||X!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),I=H.near,X=H.far),H.layers.mask=J.layers.mask|6,T.layers.mask=H.layers.mask&-5,N.layers.mask=H.layers.mask&-3;const Bt=J.parent,pt=H.cameras;$(H,Bt);for(let Ut=0;Ut<pt.length;Ut++)$(pt[Ut],Bt);H.projectionMatrix.copy(T.projectionMatrix),H.projectionMatrixInverse.copy(T.projectionMatrixInverse),R===null&&J.isPerspectiveCamera&&(R={camera:J,fov:J.fov,zoom:J.zoom}),et(J,H,Bt)};function et(J,ft,wt){wt===null?J.matrix.copy(ft.matrixWorld):(J.matrix.copy(wt.matrixWorld),J.matrix.invert(),J.matrix.multiply(ft.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ft.projectionMatrix),J.projectionMatrixInverse.copy(ft.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Jl*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(J){return g[J]};let st=null;function Ct(J,ft){if(h=ft.getViewerPose(c||a),p=ft,h!==null){const wt=h.views;u!==null&&(t.setRenderTargetFramebuffer(_,u.framebuffer),t.setRenderTarget(_));let Bt=!1;wt.length!==H.cameras.length&&(H.cameras.length=0,Bt=!0);for(let Nt=0;Nt<wt.length;Nt++){const jt=wt[Nt];let ae=null;if(u!==null)ae=u.getViewport(jt);else{const Jt=d.getViewSubImage(f,jt);ae=Jt.viewport,Nt===0&&(t.setRenderTargetTextures(_,Jt.colorTexture,Jt.depthStencilTexture),t.setRenderTarget(_))}let Kt=O[Nt];Kt===void 0&&(Kt=new Ln,Kt.layers.enable(Nt),Kt.viewport=new Fe,O[Nt]=Kt),Kt.matrix.fromArray(jt.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(jt.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(ae.x,ae.y,ae.width,ae.height),Nt===0&&(H.matrix.copy(Kt.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Bt===!0&&H.cameras.push(Kt)}const pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();const Nt=d.getDepthInformation(wt[0]);Nt&&Nt.isValid&&Nt.texture&&m.init(Nt,s.renderState)}if(pt&&pt.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let Nt=0;Nt<wt.length;Nt++){const jt=wt[Nt].camera;if(jt){let ae=g[jt];ae||(ae=new Ud,g[jt]=ae);const Kt=d.getCameraImage(jt);ae.sourceTexture=Kt}}}}for(let wt=0;wt<b.length;wt++){const Bt=E[wt],pt=b[wt];Bt!==null&&pt!==void 0&&pt.update(Bt,ft,c||a)}st&&st(J,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),p=null}const Wt=new Kd;Wt.setAnimationLoop(Ct),this.setAnimationLoop=function(J){st=J},this.dispose=function(){}}}const rM=new pe,of=new Yt;of.set(-1,0,0,0,1,0,0,0,1);function aM(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,$d(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,y,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&u(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,x,y):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===xn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===xn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const x=t.get(g),y=x.envMap,_=x.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(rM.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(of),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=y*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===xn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const x=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function oM(i,t,e,n){let s={},r={};function a(x,y){const _=y.program;n.uniformBlockBinding(x,_,s[x.id])}function o(x,y){let _=s[x.id];_===void 0&&(p(x),_=l(x),s[x.id]=_,x.addEventListener("dispose",m));const b=y.program;n.updateUBOMapping(x,b);const E=t.render.frame;r[x.id]!==E&&(c(x),r[x.id]=E)}function l(x){const y=i.createBuffer(),_=x.__size,b=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,_,b),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(x){const y=s[x.id],_=x.uniforms,b=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let E=0,M=_.length;E<M;E++){const S=_[E];if(Array.isArray(S))for(let R=0,T=S.length;R<T;R++)h(S[R],E,R,b);else h(S,E,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,y,_,b){if(f(x,y,_,b)===!0){const E=x.__offset,M=x.value;if(Array.isArray(M)){let S=0;for(let R=0;R<M.length;R++){const T=M[R],N=v(T,!0);d(T,x.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(M,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,x.__data)}}function d(x,y,_){typeof x=="number"||typeof x=="boolean"?y[_]=x:x.isMatrix3?(y[_]=x.elements[0],y[_+1]=x.elements[1],y[_+2]=x.elements[2],y[_+3]=0,y[_+4]=x.elements[3],y[_+5]=x.elements[4],y[_+6]=x.elements[5],y[_+7]=0,y[_+8]=x.elements[6],y[_+9]=x.elements[7],y[_+10]=x.elements[8],y[_+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-_),_):x.toArray(y,_)}function f(x,y,_,b){const E=x.value,M=y+"_"+_;if(Array.isArray(E)){b[M]===void 0&&(b[M]=[]);const S=b[M];let R=!1;for(let T=0;T<E.length;T++)u(E[T],S,T)===!0&&(R=!0);return R}return u(E,b,M)}function u(x,y,_){if(y[_]===void 0)return typeof x=="number"||typeof x=="boolean"?y[_]=x:ArrayBuffer.isView(x)?y[_]=x.slice():y[_]=x.clone(),!0;{const b=y[_];if(typeof x=="number"||typeof x=="boolean"){if(b!==x)return y[_]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(b.equals(x)===!1)return b.copy(x),!0}}return!1}function p(x){const y=x.uniforms;let _=0;const b=16;for(let M=0,S=y.length;M<S;M++){const R=Array.isArray(y[M])?y[M]:[y[M]];for(let T=0,N=R.length;T<N;T++){const O=R[T],H=Array.isArray(O.value)?O.value:[O.value],I=Array.isArray(y[M])||Array.isArray(O.value);let X=_;for(let k=0,rt=H.length;k<rt;k++){const $=H[k],et=v($,I),st=_%b,Ct=st%et.boundary,Wt=st+Ct;_+=Ct,Wt!==0&&b-Wt<et.storage&&(_+=b-Wt),k===0&&(X=_),_+=et.storage}const V=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new V((_-X)/Float32Array.BYTES_PER_ELEMENT),O.__offset=X}}const E=_%b;return E>0&&(_+=b-E),x.__size=_,x.__cache={},this}function v(x,y){const _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=16,_.storage=48):x.isMatrix4?(_.boundary=16,_.storage=64):x.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(_.boundary=16,_.storage=x.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(x){const y=x.target;y.removeEventListener("dispose",m),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(const x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:g}}const lM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Vn=null;function cM(){return Vn===null&&(Vn=new wc(lM,16,16,Ki,jn),Vn.name="DFG_LUT",Vn.minFilter=rn,Vn.magFilter=rn,Vn.wrapS=Un,Vn.wrapT=Un,Vn.generateMipmaps=!1,Vn.needsUpdate=!0),Vn}class hM{constructor(t={}){const{canvas:e=Qp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Mn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const v=u,m=new Set([Mc,_c,vc]),g=new Set([Mn,Qn,Nr,Vs,mc,gc]),x=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]};let b=null,E=null;const M=[],S=[];let R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let N=!1,O=null,H=null,I=null,X=null;this._outputColorSpace=pn;let V=0,k=0,rt=null,$=-1,et=null;const st=new Fe,Ct=new Fe;let Wt=null;const J=new Ot(0);let ft=0,wt=e.width,Bt=e.height,pt=1,Ut=null,ve=null;const Nt=new Fe(0,0,wt,Bt),jt=new Fe(0,0,wt,Bt);let ae=!1;const Kt=new Fr,Jt=new Ec;let Te=!1,Ee=!1;const Ce=new pe,$e=new U,Ne=new Fe,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let at=!1;function Pt(){return rt===null?pt:1}let P=n;function kt(A,F){return e.getContext(A,F)}let zt,ie,ht,$t,Rt,qt,C,w,B,ot,nt,mt,Mt,Q,j,xt,D,tt,K,vt,ut,gt,Gt;try{const A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${dc}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",ee,!1),e.addEventListener("webglcontextcreationerror",Et,!1),P===null){const F="webgl2";if(P=kt(F,A),P===null)throw kt(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}se()}catch(A){throw e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",ee,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),ge("WebGLRenderer: "+A.message),A}function se(){zt=new fv(P),zt.init(),ut=new tM(P,zt),ie=new nv(P,zt,t,ut),ht=new Q_(P,zt),ie.reversedDepthBuffer&&f&&ht.buffers.depth.setReversed(!0),H=P.createFramebuffer(),I=P.createFramebuffer(),X=P.createFramebuffer(),$t=new gv(P),Rt=new k_,qt=new j_(P,zt,ht,Rt,ie,ut,$t),C=new dv(T),w=new vm(P),gt=new tv(P,w),B=new pv(P,w,$t,gt),ot=new vv(P,B,w,gt,$t),tt=new xv(P,ie,qt),j=new iv(Rt),nt=new O_(T,C,zt,ie,gt,j),mt=new aM(T,Rt),Mt=new z_,Q=new $_(zt),D=new jx(T,C,ht,ot,p,l),xt=new J_(T,ot,ie),Gt=new oM(P,$t,ie,ht),K=new ev(P,zt,$t),vt=new mv(P,zt,$t),$t.programs=nt.programs,T.capabilities=ie,T.extensions=zt,T.properties=Rt,T.renderLists=Mt,T.shadowMap=xt,T.state=ht,T.info=$t}v!==Mn&&(R=new Mv(v,e.width,e.height,o,s,r));const lt=new sM(T,P);this.xr=lt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const A=zt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=zt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(A){A!==void 0&&(pt=A,this.setSize(wt,Bt,!1))},this.getSize=function(A){return A.set(wt,Bt)},this.setSize=function(A,F,q=!0){if(lt.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=A,Bt=F,e.width=Math.floor(A*pt),e.height=Math.floor(F*pt),q===!0&&(e.style.width=A+"px",e.style.height=F+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(wt*pt,Bt*pt).floor()},this.setDrawingBufferSize=function(A,F,q){wt=A,Bt=F,pt=q,e.width=Math.floor(A*q),e.height=Math.floor(F*q),this.setViewport(0,0,A,F)},this.setEffects=function(A){if(v===Mn){ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let F=0;F<A.length;F++)if(A[F].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(st)},this.getViewport=function(A){return A.copy(Nt)},this.setViewport=function(A,F,q,z){A.isVector4?Nt.set(A.x,A.y,A.z,A.w):Nt.set(A,F,q,z),ht.viewport(st.copy(Nt).multiplyScalar(Pt()).round())},this.getScissor=function(A){return A.copy(jt)},this.setScissor=function(A,F,q,z){A.isVector4?jt.set(A.x,A.y,A.z,A.w):jt.set(A,F,q,z),ht.scissor(Ct.copy(jt).multiplyScalar(Pt()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(A){ht.setScissorTest(ae=A)},this.setOpaqueSort=function(A){Ut=A},this.setTransparentSort=function(A){ve=A},this.getClearColor=function(A){return A.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,q=!0){let z=0;if(A){let G=!1;if(rt!==null){const yt=rt.texture.format;G=m.has(yt)}if(G){const yt=rt.texture.type,Lt=g.has(yt),_t=D.getClearColor(),Tt=D.getClearAlpha(),Ft=_t.r,Zt=_t.g,ce=_t.b;Lt?(x[0]=Ft,x[1]=Zt,x[2]=ce,x[3]=Tt,P.clearBufferuiv(P.COLOR,0,x)):(y[0]=Ft,y[1]=Zt,y[2]=ce,y[3]=Tt,P.clearBufferiv(P.COLOR,0,y))}else z|=P.COLOR_BUFFER_BIT}F&&(z|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(z|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&P.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",ee,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),D.dispose(),Mt.dispose(),Q.dispose(),qt.dispose(),Rt.dispose(),C.dispose(),ot.dispose(),B.dispose(),gt.dispose(),Gt.dispose(),nt.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",qc),lt.removeEventListener("sessionend",Yc),Ui.stop()};function Vt(A){A.preventDefault(),$a("WebGLRenderer: Context Lost."),N=!0}function ee(){$a("WebGLRenderer: Context Restored."),N=!1;const A=$t.autoReset,F=xt.enabled,q=xt.autoUpdate,z=xt.needsUpdate,G=xt.type;se(),$t.autoReset=A,xt.enabled=F,xt.autoUpdate=q,xt.needsUpdate=z,xt.type=G}function Et(A){ge("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ye(A){const F=A.target;F.removeEventListener("dispose",ye),Ve(F)}function Ve(A){vi(A),Rt.remove(A)}function vi(A){const F=Rt.get(A).programs;F!==void 0&&(F.forEach(function(q){nt.releaseProgram(q)}),A.isShaderMaterial&&nt.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,q,z,G,yt){F===null&&(F=Z);const Lt=G.isMesh&&G.matrixWorld.determinantAffine()<0,_t=bf(A,F,q,z,G);ht.setMaterial(z,Lt);let Tt=q.index,Ft=1;if(z.wireframe===!0){if(Tt=B.getWireframeAttribute(q),Tt===void 0)return;Ft=2}const Zt=q.drawRange,ce=q.attributes.position;let It=Zt.start*Ft,he=(Zt.start+Zt.count)*Ft;yt!==null&&(It=Math.max(It,yt.start*Ft),he=Math.min(he,(yt.start+yt.count)*Ft)),Tt!==null?(It=Math.max(It,0),he=Math.min(he,Tt.count)):ce!=null&&(It=Math.max(It,0),he=Math.min(he,ce.count));const ke=he-It;if(ke<0||ke===1/0)return;gt.setup(G,z,_t,q,Tt);let Le,Re=K;if(Tt!==null&&(Le=w.get(Tt),Re=vt,Re.setIndex(Le)),G.isMesh)z.wireframe===!0?(ht.setLineWidth(z.wireframeLinewidth*Pt()),Re.setMode(P.LINES)):Re.setMode(P.TRIANGLES);else if(G.isLine){let je=z.linewidth;je===void 0&&(je=1),ht.setLineWidth(je*Pt()),G.isLineSegments?Re.setMode(P.LINES):G.isLineLoop?Re.setMode(P.LINE_LOOP):Re.setMode(P.LINE_STRIP)}else G.isPoints?Re.setMode(P.POINTS):G.isSprite&&Re.setMode(P.TRIANGLES);if(G.isBatchedMesh)if(zt.get("WEBGL_multi_draw"))Re.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const je=G._multiDrawStarts,Dt=G._multiDrawCounts,on=G._multiDrawCount,_e=Tt?w.get(Tt).bytesPerElement:1,Fi=Rt.get(z).currentProgram.getUniforms();for(let tn=0;tn<on;tn++)Fi.setValue(P,"_gl_DrawID",tn),Re.render(je[tn]/_e,Dt[tn])}else if(G.isInstancedMesh)Re.renderInstances(It,ke,G.count);else if(q.isInstancedBufferGeometry){const je=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Dt=Math.min(q.instanceCount,je);Re.renderInstances(It,ke,Dt)}else Re.render(It,ke)};function $c(A,F,q,z){O!==null&&A.isNodeMaterial&&O.setObject(z,A),Te===!0&&j.setState(A,q,!1),A.transparent===!0&&A.side===De&&A.forceSinglePass===!1?(A.side=xn,A.needsUpdate=!0,js(A,F,z),A.side=zn,A.needsUpdate=!0,js(A,F,z),A.side=De):js(A,F,z)}this.compile=function(A,F,q=null){q===null&&(q=A),O!==null&&O.renderStart(A,F,q),E=Q.get(q),E.init(F),S.push(E),q.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),A!==q&&A.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),E.setupLights(),O!==null&&O.updateLights(E.state.lightsArray),Ee=this.localClippingEnabled,Te=j.init(this.clippingPlanes,Ee),Te===!0&&j.setGlobalState(this.clippingPlanes,F),O!==null&&xt.render(E.state.shadowsArray,q,F);const z=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const yt=G.material;if(yt)if(Array.isArray(yt))for(let Lt=0;Lt<yt.length;Lt++){const _t=yt[Lt];$c(_t,q,F,G),z.add(_t)}else $c(yt,q,F,G),z.add(yt)}),E=S.pop(),O!==null&&O.renderEnd(),z},this.compileAsync=function(A,F,q=null){const z=this.compile(A,F,q);return new Promise(G=>{function yt(){if(z.forEach(function(Lt){const Tt=Rt.get(Lt).currentProgram;(Tt===void 0||Tt.isReady())&&z.delete(Lt)}),z.size===0){G(A);return}setTimeout(yt,10)}zt.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let po=null;function yf(A){po&&po(A)}function qc(){Ui.stop()}function Yc(){Ui.start()}const Ui=new Kd;Ui.setAnimationLoop(yf),typeof self!="undefined"&&Ui.setContext(self),this.setAnimationLoop=function(A){po=A,lt.setAnimationLoop(A),A===null?Ui.stop():Ui.start()},lt.addEventListener("sessionstart",qc),lt.addEventListener("sessionend",Yc),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;O!==null&&O.renderStart(A,F);const q=lt.enabled===!0&&lt.isPresenting===!0,z=R!==null&&(rt===null||q)&&R.begin(T,rt);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(F),F=lt.getCamera()),A.isScene===!0&&A.onBeforeRender(T,A,F,rt),E=Q.get(A,S.length),E.init(F),E.state.textureUnits=qt.getTextureUnits(),S.push(E),Ce.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Jt.setFromArrayCamera(F):Kt.setFromProjectionMatrix(Ce,kn,F.reversedDepth),Ee=this.localClippingEnabled,Te=j.init(this.clippingPlanes,Ee),b=Mt.get(A,M.length),b.init(),M.push(b),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){const Lt=T.xr.getDepthSensingMesh();Lt!==null&&mo(Lt,F,-1/0,T.sortObjects)}mo(A,F,0,T.sortObjects),b.finish(),O!==null&&O.updateLights(E.state.lightsArray),T.sortObjects===!0&&b.sort(Ut,ve),at=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,at&&D.addToRenderList(b,A),this.info.autoReset===!0&&this.info.reset(),Te===!0&&j.beginShadows();const G=E.state.shadowsArray;if(xt.render(G,A,F),Te===!0&&j.endShadows(),(z&&R.hasRenderPass())===!1){const Lt=b.opaque,_t=b.transmissive;if(E.setupLights(),F.isArrayCamera){const Tt=F.cameras;if(_t.length>0)for(let Ft=0,Zt=Tt.length;Ft<Zt;Ft++){const ce=Tt[Ft];Kc(Lt,_t,A,ce)}at&&D.render(A);for(let Ft=0,Zt=Tt.length;Ft<Zt;Ft++){const ce=Tt[Ft];Zc(b,A,ce,ce.viewport)}}else _t.length>0&&Kc(Lt,_t,A,F),at&&D.render(A),Zc(b,A,F)}rt!==null&&k===0&&(qt.updateMultisampleRenderTarget(rt),qt.updateRenderTargetMipmap(rt)),z&&R.end(T),A.isScene===!0&&A.onAfterRender(T,A,F),gt.resetDefaultState(),$=-1,et=null,S.pop(),S.length>0?(E=S[S.length-1],qt.setTextureUnits(E.state.textureUnits),Te===!0&&j.setGlobalState(T.clippingPlanes,E.state.camera)):E=null,M.pop(),M.length>0?b=M[M.length-1]:b=null,O!==null&&O.renderEnd()};function mo(A,F,q,z){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){const Lt=F.isArrayCamera?Jt:Kt;if(!A.frustumCulled||A.intersectsFrustum(Lt)){z&&Ne.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ce);const _t=ot.update(A),Tt=A.material;Tt.visible&&b.push(A,_t,Tt,q,Ne.z,null,F)}}else if(A.isMesh||A.isLine||A.isPoints){const Lt=F.isArrayCamera?Jt:Kt;if(!A.frustumCulled||A.intersectsFrustum(Lt)){const _t=ot.update(A),Tt=A.material;if(z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ne.copy(A.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Ne.copy(_t.boundingSphere.center)),Ne.applyMatrix4(A.matrixWorld).applyMatrix4(Ce)),Array.isArray(Tt)){const Ft=_t.groups;for(let Zt=0,ce=Ft.length;Zt<ce;Zt++){const It=Ft[Zt],he=Tt[It.materialIndex];he&&he.visible&&b.push(A,_t,he,q,Ne.z,It,F)}}else Tt.visible&&b.push(A,_t,Tt,q,Ne.z,null,F)}}}const yt=A.children;for(let Lt=0,_t=yt.length;Lt<_t;Lt++)mo(yt[Lt],F,q,z)}function Zc(A,F,q,z){const{opaque:G,transmissive:yt,transparent:Lt}=A;E.setupLightsView(q),Te===!0&&j.setGlobalState(T.clippingPlanes,q),z&&ht.viewport(st.copy(z)),G.length>0&&Zr(G,F,q),yt.length>0&&Zr(yt,F,q),Lt.length>0&&Zr(Lt,F,q),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function Kc(A,F,q,z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[z.id]===void 0){const It=zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[z.id]=new Jn(1,1,{generateMipmaps:!0,type:It?jn:Mn,minFilter:Kn,samples:Math.max(4,ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}const yt=E.state.transmissionRenderTarget[z.id],Lt=z.viewport||st;yt.setSize(Lt.z*T.transmissionResolutionScale,Lt.w*T.transmissionResolutionScale);const _t=T.getRenderTarget(),Tt=T.getActiveCubeFace(),Ft=T.getActiveMipmapLevel();T.setRenderTarget(yt),T.getClearColor(J),ft=T.getClearAlpha(),ft<1&&T.setClearColor(16777215,.5),T.clear(),at&&D.render(q);const Zt=T.toneMapping;T.toneMapping=ui;const ce=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),E.setupLightsView(z),Te===!0&&j.setGlobalState(T.clippingPlanes,z),Zr(A,q,z),qt.updateMultisampleRenderTarget(yt),qt.updateRenderTargetMipmap(yt),zt.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let he=0,ke=F.length;he<ke;he++){const Le=F[he],{object:Re,geometry:je,material:Dt,group:on}=Le;if(Dt.side===De&&Re.layers.test(z.layers)){const _e=Dt.side;Dt.side=xn,Dt.needsUpdate=!0,Jc(Re,q,z,je,Dt,on),Dt.side=_e,Dt.needsUpdate=!0,It=!0}}It===!0&&(qt.updateMultisampleRenderTarget(yt),qt.updateRenderTargetMipmap(yt))}T.setRenderTarget(_t,Tt,Ft),T.setClearColor(J,ft),ce!==void 0&&(z.viewport=ce),T.toneMapping=Zt}function Zr(A,F,q){const z=F.isScene===!0?F.overrideMaterial:null;for(let G=0,yt=A.length;G<yt;G++){const Lt=A[G],{object:_t,geometry:Tt,group:Ft}=Lt;let Zt=Lt.material;Zt.allowOverride===!0&&z!==null&&(Zt=z),_t.layers.test(q.layers)&&Jc(_t,F,q,Tt,Zt,Ft)}}function Jc(A,F,q,z,G,yt){O!==null&&G.isNodeMaterial&&O.setObject(A,G),A.onBeforeRender(T,F,q,z,G,yt),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(T,F,q,z,A,yt),G.transparent===!0&&G.side===De&&G.forceSinglePass===!1?(G.side=xn,G.needsUpdate=!0,T.renderBufferDirect(q,F,z,G,A,yt),G.side=zn,G.needsUpdate=!0,T.renderBufferDirect(q,F,z,G,A,yt),G.side=De):T.renderBufferDirect(q,F,z,G,A,yt),A.onAfterRender(T,F,q,z,G,yt)}function Qc(A){let F=0;for(const q of A)q.texture!==null&&F++;return F}function js(A,F,q){F.isScene!==!0&&(F=Z);const z=Rt.get(A),G=E.state.lights,yt=E.state.shadowsArray,Lt=G.state.version,_t=nt.getParameters(A,G.state,yt,F,q,E.state.lightProbeGridArray),Tt=nt.getProgramCacheKey(_t);let Ft=z.programs;z.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?F.environment:null,z.fog=F.fog;const Zt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;z.envMap=C.get(A.envMap||z.environment,Zt),z.envMapRotation=z.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Ft===void 0&&(A.addEventListener("dispose",ye),Ft=new Map,z.programs=Ft,z.programVariants=new Map);let ce=Ft.get(Tt);if(ce!==void 0){if(z.currentProgram===ce&&z.lightsStateVersion===Lt)return th(A,_t),ce}else _t.uniforms=nt.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,q,_t),A.onBeforeCompile(_t,T),ce=nt.acquireProgram(_t,Tt),Ft.set(Tt,ce),z.uniforms=_t.uniforms;const It=z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(It.clippingPlanes=j.uniform),th(A,_t),z.needsLights=Ef(A),z.lightsStateVersion=Lt,z.needsLights&&(It.ambientLightColor.value=G.state.ambient,It.lightProbe.value=G.state.probe,It.sunLights.value=G.state.sun,It.sunLightShadows.value=G.state.sunShadow,It.directionalLights.value=G.state.directional,It.directionalLightShadows.value=G.state.directionalShadow,It.spotLights.value=G.state.spot,It.spotLightShadows.value=G.state.spotShadow,It.rectAreaLights.value=G.state.rectArea,It.ltc_1.value=G.state.rectAreaLTC1,It.ltc_2.value=G.state.rectAreaLTC2,It.pointLights.value=G.state.point,It.pointLightShadows.value=G.state.pointShadow,It.hemisphereLights.value=G.state.hemi,It.sunShadowMatrix.value=G.state.sunShadowMatrix,It.sunShadowCascade.value=G.state.sunShadowCascade,It.directionalShadowMatrix.value=G.state.directionalShadowMatrix,It.spotLightMatrix.value=G.state.spotLightMatrix,It.spotLightMap.value=G.state.spotLightMap,It.pointShadowMatrix.value=G.state.pointShadowMatrix),z.numLightProbeGrids=Qc(E.state.lightProbeGridArray),z.currentProgram=ce,z.uniformsList=null,ce}function Sf(A,F,q,z,G){const yt=Rt.get(A),Lt=yt.currentProgram.id+","+z+","+G;let _t=yt.programVariants.get(Lt);return _t===void 0?(_t=js(A,F,q),yt.programVariants.set(Lt,_t)):(yt.currentProgram=_t,yt.uniformsList=null,yt.outputColorSpace=z,yt.toneMapping=G),_t}function jc(A){if(A.uniformsList===null){const F=A.currentProgram.getUniforms();A.uniformsList=Ba.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function th(A,F){const q=Rt.get(A);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function bf(A,F,q,z,G){F.isScene!==!0&&(F=Z),qt.resetTextureUnits();const yt=F.fog,Lt=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?F.environment:null,_t=rt===null?T.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:fe.workingColorSpace,Tt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ft=C.get(z.envMap||Lt,Tt),Zt=z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ce=!!q.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),It=!!q.morphAttributes.position,he=!!q.morphAttributes.normal,ke=!!q.morphAttributes.color;let Le=ui;z.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Le=T.toneMapping);const Re=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,je=Re!==void 0?Re.length:0,Dt=Rt.get(z),on=E.state.lights;if(Te===!0&&(Ee===!0||A!==et)){const Ue=A===et&&z.id===$;j.setState(z,A,Ue)}let _e=!1,Fi=!1;z.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==on.state.version||G.isBatchedMesh&&Dt.batching===!1||!G.isBatchedMesh&&Dt.batching===!0||G.isBatchedMesh&&Dt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Dt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Dt.instancing===!1||!G.isInstancedMesh&&Dt.instancing===!0||G.isSkinnedMesh&&Dt.skinning===!1||!G.isSkinnedMesh&&Dt.skinning===!0||G.isInstancedMesh&&Dt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Dt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Dt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Dt.instancingMorph===!1&&G.morphTexture!==null||Dt.envMap!==Ft||z.fog===!0&&Dt.fog!==yt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==j.numPlanes||Dt.numIntersection!==j.numIntersection)||Dt.vertexAlphas!==Zt||Dt.vertexTangents!==ce||Dt.morphTargets!==It||Dt.morphNormals!==he||Dt.morphColors!==ke||Dt.morphTargetsCount!==je||Dt.numLightProbeGrids!==Qc(E.state.lightProbeGridArray)?_e=!0:(Dt.outputColorSpace!==_t||Dt.toneMapping!==Le)&&(Fi=!0):(_e=!0,Dt.__version=z.version);let tn=Dt.currentProgram;(_e===!0||Fi===!0)&&(tn=Fi===!0?Sf(z,F,G,_t,Le):js(z,F,G),O&&z.isNodeMaterial&&O.onUpdateProgram(z,tn,Dt));let Kr=!1,_i=!1,Oi=!1;const me=tn.getUniforms(),qe=Dt.uniforms;if(ht.useProgram(tn.program)&&(Kr=!0,_i=!0,Oi=!0),z.id!==$&&($=z.id,_i=!0),Kr||et!==A){ht.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),me.setValue(P,"projectionMatrix",A.projectionMatrix),me.setValue(P,"viewMatrix",A.matrixWorldInverse);const We=me.map.cameraPosition;We!==void 0&&We.setValue(P,$e.setFromMatrixPosition(A.matrixWorld)),ie.logarithmicDepthBuffer&&me.setValue(P,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&me.setValue(P,"isOrthographic",A.isOrthographicCamera===!0),et!==A&&(et=A,_i=!0,Oi=!0)}if(Dt.needsLights&&(on.state.sunShadowMap.length>0&&me.setValue(P,"sunShadowMap",on.state.sunShadowMap,qt),on.state.directionalShadowMap.length>0&&me.setValue(P,"directionalShadowMap",on.state.directionalShadowMap,qt),on.state.spotShadowMap.length>0&&me.setValue(P,"spotShadowMap",on.state.spotShadowMap,qt),on.state.pointShadowMap.length>0&&me.setValue(P,"pointShadowMap",on.state.pointShadowMap,qt)),G.isSkinnedMesh){me.setOptional(P,G,"bindMatrix"),me.setOptional(P,G,"bindMatrixInverse");const Ue=G.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),me.setValue(P,"boneTexture",Ue.boneTexture,qt))}G.isBatchedMesh&&(me.setOptional(P,G,"batchingTexture"),me.setValue(P,"batchingTexture",G._matricesTexture,qt),me.setOptional(P,G,"batchingIdTexture"),me.setValue(P,"batchingIdTexture",G._indirectTexture,qt),me.setOptional(P,G,"batchingColorTexture"),G._colorsTexture!==null&&me.setValue(P,"batchingColorTexture",G._colorsTexture,qt));const An=q.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&tt.update(G,q,tn),(_i||Dt.receiveShadow!==G.receiveShadow)&&(Dt.receiveShadow=G.receiveShadow,me.setValue(P,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&F.environment!==null&&(qe.envMapIntensity.value=F.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=cM()),_i){if(me.setValue(P,"toneMappingExposure",T.toneMappingExposure),Dt.needsLights&&wf(qe,Oi),yt&&z.fog===!0&&mt.refreshFogUniforms(qe,yt),mt.refreshMaterialUniforms(qe,z,pt,Bt,E.state.transmissionRenderTarget[A.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){const Ue=_;let We=0;for(const ii of E.state.lightProbeGridArray)ii.texture!==null&&(Ue.textures[We]=ii.texture,Ue.min[We]=ii.boundingBox.min,Ue.max[We]=ii.boundingBox.max,Ue.resolution[We]=ii.resolution,We++);for(const ii in Ue)Ue[ii].length=We;qe.probesSH.value=Ue.textures,qe.probesMin.value=Ue.min,qe.probesMax.value=Ue.max,qe.probesResolution.value=Ue.resolution}Ba.upload(P,jc(Dt),qe,qt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Ba.upload(P,jc(Dt),qe,qt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&me.setValue(P,"center",G.center),me.setValue(P,"modelViewMatrix",G.modelViewMatrix),me.setValue(P,"normalMatrix",G.normalMatrix),me.setValue(P,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){const Ue=z.uniformsGroups;for(let We=0,ii=Ue.length;We<ii;We++){const nh=Ue[We];Gt.update(nh,tn),Gt.bind(nh,tn)}}return tn}function wf(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.sunLights.needsUpdate=F,A.sunLightShadows.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function Ef(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return rt},this.setRenderTargetTextures=function(A,F,q){const z=Rt.get(A);z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Rt.get(A.texture).__webglTexture=F,Rt.get(A.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:q,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){const q=Rt.get(A);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,q=0){rt=A,V=F,k=q;let z=null,G=!1,yt=!1;if(A){const _t=Rt.get(A);if(_t.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(P.FRAMEBUFFER,_t.__webglFramebuffer),st.copy(A.viewport),Ct.copy(A.scissor),Wt=A.scissorTest,ht.viewport(st),ht.scissor(Ct),ht.setScissorTest(Wt),$=-1;return}else if(_t.__webglFramebuffer===void 0)qt.setupRenderTarget(A);else if(_t.__hasExternalTextures)qt.rebindTextures(A,Rt.get(A.texture).__webglTexture,Rt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Zt=A.depthTexture;if(_t.__boundDepthTexture!==Zt){if(Zt!==null&&Rt.has(Zt)&&(A.width!==Zt.image.width||A.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(A)}}const Tt=A.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(yt=!0);const Ft=Rt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ft[F])?z=Ft[F][q]:z=Ft[F],G=!0):A.samples>0&&qt.useMultisampledRTT(A)===!1?z=Rt.get(A).__webglMultisampledFramebuffer:Array.isArray(Ft)?z=Ft[q]:z=Ft,st.copy(A.viewport),Ct.copy(A.scissor),Wt=A.scissorTest}else st.copy(Nt).multiplyScalar(pt).floor(),Ct.copy(jt).multiplyScalar(pt).floor(),Wt=ae;if(q!==0&&(z=H),ht.bindFramebuffer(P.FRAMEBUFFER,z)&&ht.drawBuffers(A,z),ht.viewport(st),ht.scissor(Ct),ht.setScissorTest(Wt),G){const _t=Rt.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+F,_t.__webglTexture,q)}else if(yt){const _t=F;for(let Tt=0;Tt<A.textures.length;Tt++){const Ft=Rt.get(A.textures[Tt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Tt,Ft.__webglTexture,q,_t)}}else if(A!==null&&q!==0){const _t=Rt.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,_t.__webglTexture,q)}$=-1};function eh(A){const F=Rt.get(A);return(F.__readFormat!==A.format||F.__readType!==A.type)&&(F.__readFormat=A.format,F.__readType=A.type,F.__formatReadable=ie.textureFormatReadable(A.format),F.__typeReadable=ie.textureTypeReadable(A.type)),F}this.readRenderTargetPixels=function(A,F,q,z,G,yt,Lt,_t=0){if(!(A&&A.isWebGLRenderTarget)){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Rt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Lt!==void 0&&(Tt=Tt[Lt],Array.isArray(Tt)&&(Tt=Tt[0])),Tt){ht.bindFramebuffer(P.FRAMEBUFFER,Tt);try{const Ft=A.textures[_t],Zt=Ft.format,ce=Ft.type;A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+_t);const It=eh(Ft);if(It.__formatReadable===!1){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(It.__typeReadable===!1){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-z&&q>=0&&q<=A.height-G&&P.readPixels(F,q,z,G,ut.convert(Zt),ut.convert(ce),yt)}finally{const Ft=rt!==null?Rt.get(rt).__webglFramebuffer:null;ht.bindFramebuffer(P.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(A,F,q,z,G,yt,Lt,_t=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Rt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Lt!==void 0&&(Tt=Tt[Lt],Array.isArray(Tt)&&(Tt=Tt[0])),Tt)if(F>=0&&F<=A.width-z&&q>=0&&q<=A.height-G){ht.bindFramebuffer(P.FRAMEBUFFER,Tt);const Ft=A.textures[_t],Zt=Ft.format,ce=Ft.type;A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+_t);const It=eh(Ft);if(It.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(It.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const he=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,he),P.bufferData(P.PIXEL_PACK_BUFFER,yt.byteLength,P.STREAM_READ),P.readPixels(F,q,z,G,ut.convert(Zt),ut.convert(ce),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);const ke=rt!==null?Rt.get(rt).__webglFramebuffer:null;ht.bindFramebuffer(P.FRAMEBUFFER,ke);const Le=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await jp(P,Le,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,he),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,yt),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(he),P.deleteSync(Le),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,q=0){const z=Math.pow(2,-q),G=Math.floor(A.image.width*z),yt=Math.floor(A.image.height*z),Lt=F!==null?F.x:0,_t=F!==null?F.y:0;qt.setTexture2D(A,0),P.copyTexSubImage2D(P.TEXTURE_2D,q,0,0,Lt,_t,G,yt),ht.unbindTexture()},this.copyTextureToTexture=function(A,F,q=null,z=null,G=0,yt=0){let Lt,_t,Tt,Ft,Zt,ce,It,he,ke;const Le=A.isCompressedTexture?A.mipmaps[yt]:A.image;if(q!==null)Lt=q.max.x-q.min.x,_t=q.max.y-q.min.y,Tt=q.isBox3?q.max.z-q.min.z:1,Ft=q.min.x,Zt=q.min.y,ce=q.isBox3?q.min.z:0;else{const me=Math.pow(2,-G);Lt=Math.floor(Le.width*me),_t=Math.floor(Le.height*me),A.isDataArrayTexture?Tt=Le.depth:A.isData3DTexture?Tt=Math.floor(Le.depth*me):Tt=1,Ft=0,Zt=0,ce=0}z!==null?(It=z.x,he=z.y,ke=z.z):(It=0,he=0,ke=0);const Re=ut.convert(F.format),je=ut.convert(F.type);let Dt;F.isData3DTexture?(qt.setTexture3D(F,0),Dt=P.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(qt.setTexture2DArray(F,0),Dt=P.TEXTURE_2D_ARRAY):(qt.setTexture2D(F,0),Dt=P.TEXTURE_2D),ht.activeTexture(P.TEXTURE0),ht.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,F.flipY),ht.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ht.pixelStorei(P.UNPACK_ALIGNMENT,F.unpackAlignment);const on=ht.getParameter(P.UNPACK_ROW_LENGTH),_e=ht.getParameter(P.UNPACK_IMAGE_HEIGHT),Fi=ht.getParameter(P.UNPACK_SKIP_PIXELS),tn=ht.getParameter(P.UNPACK_SKIP_ROWS),Kr=ht.getParameter(P.UNPACK_SKIP_IMAGES);ht.pixelStorei(P.UNPACK_ROW_LENGTH,Le.width),ht.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Le.height),ht.pixelStorei(P.UNPACK_SKIP_PIXELS,Ft),ht.pixelStorei(P.UNPACK_SKIP_ROWS,Zt),ht.pixelStorei(P.UNPACK_SKIP_IMAGES,ce);const _i=A.isDataArrayTexture||A.isData3DTexture,Oi=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){const me=Rt.get(A),qe=Rt.get(F),An=Rt.get(me.__renderTarget),Ue=Rt.get(qe.__renderTarget);ht.bindFramebuffer(P.READ_FRAMEBUFFER,An.__webglFramebuffer),ht.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let We=0;We<Tt;We++)_i&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Rt.get(A).__webglTexture,G,ce+We),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Rt.get(F).__webglTexture,yt,ke+We)),P.blitFramebuffer(Ft,Zt,Ft+Lt,Zt+_t,It,he,It+Lt,he+_t,P.DEPTH_BUFFER_BIT,P.NEAREST);ht.bindFramebuffer(P.READ_FRAMEBUFFER,null),ht.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(G!==0||A.isRenderTargetTexture||Rt.has(A)){const me=Rt.get(A),qe=Rt.get(F);ht.bindFramebuffer(P.READ_FRAMEBUFFER,I),ht.bindFramebuffer(P.DRAW_FRAMEBUFFER,X);for(let An=0;An<Tt;An++)_i?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,me.__webglTexture,G,ce+An):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,me.__webglTexture,G),Oi?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,qe.__webglTexture,yt,ke+An):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,qe.__webglTexture,yt),G!==0?P.blitFramebuffer(Ft,Zt,Ft+Lt,Zt+_t,It,he,It+Lt,he+_t,P.COLOR_BUFFER_BIT,P.NEAREST):Oi?P.copyTexSubImage3D(Dt,yt,It,he,ke+An,Ft,Zt,Lt,_t):P.copyTexSubImage2D(Dt,yt,It,he,Ft,Zt,Lt,_t);ht.bindFramebuffer(P.READ_FRAMEBUFFER,null),ht.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Oi?A.isDataTexture||A.isData3DTexture?P.texSubImage3D(Dt,yt,It,he,ke,Lt,_t,Tt,Re,je,Le.data):F.isCompressedArrayTexture?P.compressedTexSubImage3D(Dt,yt,It,he,ke,Lt,_t,Tt,Re,Le.data):P.texSubImage3D(Dt,yt,It,he,ke,Lt,_t,Tt,Re,je,Le):A.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,yt,It,he,Lt,_t,Re,je,Le.data):A.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,yt,It,he,Le.width,Le.height,Re,Le.data):P.texSubImage2D(P.TEXTURE_2D,yt,It,he,Lt,_t,Re,je,Le);ht.pixelStorei(P.UNPACK_ROW_LENGTH,on),ht.pixelStorei(P.UNPACK_IMAGE_HEIGHT,_e),ht.pixelStorei(P.UNPACK_SKIP_PIXELS,Fi),ht.pixelStorei(P.UNPACK_SKIP_ROWS,tn),ht.pixelStorei(P.UNPACK_SKIP_IMAGES,Kr),yt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&P.generateMipmap(Dt),ht.unbindTexture()},this.initRenderTarget=function(A){Rt.get(A).__webglFramebuffer===void 0&&qt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?qt.setTextureCube(A,0):A.isData3DTexture?qt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?qt.setTexture2DArray(A,0):qt.setTexture2D(A,0),ht.unbindTexture()},this.resetState=function(){V=0,k=0,rt=null,ht.reset(),gt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}}const br={fire:{body:3805712,crest:9054738,belly:16742958,glow:16731402,eye:16757575,horn:16767408,membrane:12071450,metal:.18,rough:.5,aura:16747068,trim:16756838,vein:16734738},ice:{body:12446203,crest:8835048,belly:15399679,glow:6740223,eye:8382719,horn:14677759,membrane:13497087,metal:.1,rough:.18,aura:9430783,trim:11136255,vein:6740223},thunder:{body:2760530,crest:4928399,belly:11046143,glow:9067775,eye:13215487,horn:15787775,membrane:8019199,metal:.3,rough:.4,aura:12291327,trim:14204159,vein:10120191},forest:{body:2046492,crest:4156207,belly:10933118,glow:9429098,eye:14090127,horn:13624224,membrane:7315274,metal:.08,rough:.72,aura:10933118,trim:14217384,vein:9429098},gold:{body:8014352,crest:16761405,belly:16770979,glow:16756766,eye:16765788,horn:16773304,membrane:16766826,metal:.95,rough:.24,aura:16765788,trim:16771494,vein:16761405},diamond:{body:1316143,crest:3092324,belly:14676991,glow:11136255,eye:16748512,horn:16777215,membrane:13235711,metal:.6,rough:.14,aura:14676991,trim:16777215,vein:10478847},white:{body:15918802,crest:14470067,belly:16775920,glow:16770754,eye:16766874,horn:16774886,membrane:16775404,metal:.12,rough:.45,aura:16770754,trim:16774108,vein:16767400},spotted:{body:3123354,crest:1933175,belly:11071712,glow:7336148,eye:10483164,horn:14286838,membrane:9431256,metal:.22,rough:.4,aura:10483164,trim:14286838,vein:7336148}};function Pa(i){return br[i]||br.white}const uM={common:0,rare:1,epic:2,legendary:3};function Is(i,t,e,n=16,s=8){const r=new Fd(i.map(u=>new U(...u))),a=r.computeFrenetFrames(n,!1),o=[],l=[],c=[],h=new U,d=new U;for(let u=0;u<=n;u++){const p=u/n;r.getPoint(p,h);const v=t+(e-t)*p,m=a.normals[Math.min(u,a.normals.length-1)],g=a.binormals[Math.min(u,a.binormals.length-1)];for(let x=0;x<=s;x++){const y=x/s*Math.PI*2;d.set(Math.cos(y)*m.x+Math.sin(y)*g.x,Math.cos(y)*m.y+Math.sin(y)*g.y,Math.cos(y)*m.z+Math.sin(y)*g.z).normalize(),o.push(h.x+d.x*v,h.y+d.y*v,h.z+d.z*v),l.push(d.x,d.y,d.z)}}for(let u=0;u<n;u++)for(let p=0;p<s;p++){const v=u*(s+1)+p,m=v+s+1;c.push(v,m,v+1,m,m+1,v+1)}const f=new we;return f.setAttribute("position",new te(o,3)),f.setAttribute("normal",new te(l,3)),f.setIndex(c),f}function hn(i,t={}){var e,n,s,r,a,o;return new ue({color:i,flatShading:t.flat!==!1,metalness:(e=t.metal)!=null?e:.2,roughness:(n=t.rough)!=null?n:.5,emissive:(s=t.emissive)!=null?s:0,emissiveIntensity:(r=t.emissiveIntensity)!=null?r:.6,transparent:!!t.transparent,opacity:(a=t.opacity)!=null?a:1,side:(o=t.side)!=null?o:zn,depthWrite:t.depthWrite!==!1})}function La(i,t){const e=new Gd(i.map(([r,a])=>new bt(r,a))),n=new Rc(e,8),s=new Y(n,t);return s.rotation.x=-Math.PI/2,s}function wu(i,t,e){const n=new Ie,s=.35+e*.24,r=hn(t.membrane,{flat:!1,metal:t.metal*.6,rough:t.rough,emissive:t.glow,emissiveIntensity:.12+e*.1,transparent:!0,opacity:.94,side:De}),a=hn(t.horn,{metal:.25,rough:.45,emissive:t.glow,emissiveIntensity:.1}),o=(d,f,u=.028)=>{const p=new U(f[0]-d[0],f[1]-d[1],f[2]-d[2]),v=p.length(),m=new un(u*.55,u,v,6),g=new Y(m,a);return g.position.set((d[0]+f[0])/2,(d[1]+f[1])/2,(d[2]+f[2])/2),g.quaternion.setFromUnitVectors(new U(0,1,0),p.normalize()),n.add(g),g};if(i==="ice"||i==="diamond"){const d=hn(i==="ice"?14219007:16777215,{metal:.5,rough:.08,emissive:t.glow,emissiveIntensity:.35+e*.12,transparent:!0,opacity:.92}),f=[[1.15,.1,-.16,.36],[.95,.24,-.42,.29],[.78,.02,-.66,.24],[.5,.36,-.5,.18]];for(const[u,p,v,m]of f){const g=new Je(m,u,4,1),x=new Y(g,d);x.position.set(u*.48,p+.1,v*.5),x.rotation.z=-Math.PI/2+.22,x.rotation.x=v*.9,x.rotation.y=Math.PI/4,n.add(x)}return o([.05,.1,0],[.85,.16,-.18],.035),n}if(i==="forest"){const d=hn(t.membrane,{flat:!1,rough:.62,metal:.05,emissive:t.glow,emissiveIntensity:.16,side:De});for(const[f,u]of[[0,1.05,.46,.2],[-.34,.92,.38,.16],[.34,.86,.34,.14]].entries()){const[p,v,m,g]=u,x=La([[0,0],[v*.45,m],[v,.02],[v*.45,-m]],d);x.position.set(.06,g+.12+f*.02,p),x.rotation.z=-.06*f,n.add(x),o([.02,g+.12,p],[v*.92,g+.14,p],.018)}return n}if(i==="white"||i==="gold"){const d=hn(i==="gold"?16769162:t.membrane,{flat:!1,metal:i==="gold"?.85:.1,rough:i==="gold"?.3:.55,emissive:t.glow,emissiveIntensity:.16+e*.08,side:De});for(let f=0;f<6;f++){const u=.55+f*.14,p=La([[0,0],[u*.5,.17],[u,.05],[u*.5,-.15]],d);p.position.set(.05,.14+f*.035,-.05-f*.1),p.rotation.z=-.12+f*.1,p.rotation.y=-.12*f,n.add(p)}return o([.02,.12,0],[.95,.3,-.42],.03),n}if(i==="spotted"){const d=La([[0,0],[.55,.36],[1.05,.2],[1,-.28],[.5,-.4],[.06,-.16]],r);d.position.set(.04,.12,-.06),n.add(d);const f=hn(16777215,{emissive:t.glow,emissiveIntensity:.9,rough:.3}),u=[[.4,-.02],[.62,.16],[.78,-.16],[.9,.04]];for(const[p,v]of u){const m=new Y(new ne(.045,6,5),f);m.position.set(p,.2,v-.02),n.add(m)}return o([.03,.14,0],[.92,.2,-.08],.03),n}const l=i==="thunder"?.06:.03,c=La([[0,0],[.3,-.18],[.82,-.2],[1.32,-.04],[1.16,.24+l],[1.24,.46+l],[.96,.36],[1,.66+l],[.72,.5],[.74,.82+l],[.46,.6],[.4,.9+l],[.16,.62],[.02,.68]],r);c.position.set(.02,.12,-.02),n.add(c),o([.02,.12,0],[.46,.12,-.14]),o([.46,.12,-.14],[1.3,.12,-.04],.022),o([.46,.12,-.14],[.72,.1,.5],.016),o([.02,.12,0],[.16,.1,.62],.02);const h=new Y(new Je(.055,.22,5),hn(t.trim,{emissive:t.glow,emissiveIntensity:.7+s*.4,metal:.6,rough:.2}));return h.position.set(1.34,.16,-.04),h.rotation.z=-Math.PI/2+.3,n.add(h),n}function dM(i,t,e,n){const s=new Ie,r=hn(t.horn,{metal:i==="gold"?.9:.25,rough:i==="gold"?.25:.42,emissive:t.glow,emissiveIntensity:i==="gold"?.2:.08+e*.05}),a=n;if(i==="forest")return s.add(new Y(Is([[0,0,0],[a*.08,.16,-.04],[a*.14,.34,-.14]],.05,.022),r)),s.add(new Y(Is([[a*.08,.16,-.04],[a*.2,.28,-.02],[a*.26,.38,.04]],.028,.008),r)),s.add(new Y(Is([[a*.12,.26,-.1],[a*.05,.4,-.16],[a*.02,.5,-.24]],.022,.007),r)),s;if(i==="ice"||i==="diamond"){const l=[[0,.26,-.02,.075,.16],[a*.1,.2,-.08,.06,-.5],[a*.02,.18,-.14,.05,1]];for(const[c,h,d,f,u]of l){const p=new Y(new Je(f,h,5),hn(i==="ice"?14677759:16777215,{metal:.4,rough:.1,emissive:t.glow,emissiveIntensity:.4,transparent:!0,opacity:.95}));p.position.set(c,h*.4,d),p.rotation.z=u*.4+a*.25,p.rotation.x=-.3,s.add(p)}return s}if(i==="thunder"){const l=[[0,0,0],[a*.1,.14,-.02],[a*.02,.24,-.1],[a*.16,.36,-.14],[a*.06,.46,-.22]];return s.add(new Y(Is(l,.06,.006,18,6),r)),s}if(i==="gold"){const l=new Y(new Je(.09,.3,6),r);l.position.set(a*.09,.2,0),l.rotation.z=a*.25,s.add(l);const c=new Y(new fi(.045,0),hn(16731501,{emissive:16723285,emissiveIntensity:1.2,metal:.8,rough:.15}));return c.position.set(a*.09,.12,.05),s.add(c),s}if(i==="spotted"){const l=new Y(new In(.06,.1,4,8),r);return l.position.set(a*.11,.1,-.02),l.rotation.z=a*.3,s.add(l),s}const o=[[0,0,0],[a*.1,.16,-.05],[a*.18,.3,-.18],[a*.2,.36,-.34]];return s.add(new Y(Is(o,.07,.008,18,7),r)),s}function fM(i,t={}){var Ne;const e=gi(i),n=Pa(e),s=uM[i.rarity]||0,r=(qn[`wings:${i.parts.wings}`]||{}).element||e,a=(qn[`horns:${i.parts.horns}`]||{}).element||e,o=(qn[`eyes:${i.parts.eyes}`]||{}).element||e,l=(qn[`acc:${i.parts.acc}`]||{}).element||e,c=(qn[`bg:${i.parts.bg}`]||{}).element||e,h=new Ie,d=new Ie;h.add(d);const f=((Ne=t.scale)!=null?Ne:1)*(.98+s*.06);h.scale.setScalar(f);const u=hn(n.body,{metal:n.metal+s*.04,rough:n.rough,emissive:n.vein,emissiveIntensity:.06+s*.05}),p=hn(n.crest,{metal:n.metal*.8,rough:n.rough*.9,emissive:n.glow,emissiveIntensity:.1+s*.06}),v=hn(n.belly,{metal:n.metal*.4,rough:Math.max(.2,n.rough*.8),emissive:n.glow,emissiveIntensity:.12+s*.08}),m=new Y(new ne(.38,14,10),u);m.scale.set(1,.84,1.34),m.position.set(0,.98,-.12),d.add(m);const g=new Y(new ne(.33,12,9),u);g.scale.set(.94,.86,1.02),g.position.set(0,.9,-.52),d.add(g);const x=new Y(new ne(.29,12,9),u);x.scale.set(.95,.98,.92),x.position.set(0,1.08,.26),d.add(x);const y=new Y(new ne(.24,12,9),v);y.scale.set(.66,.92,.46),y.position.set(0,.84,.44),d.add(y);for(let Z=0;Z<3;Z++){const at=new Y(new Ae(.26-Z*.05,.03,.1),p);at.position.set(0,.72+Z*.12,.5-Z*.015),at.rotation.x=.3,d.add(at)}for(let Z=0;Z<5;Z++){const at=new Y(new Je(.05-Z*.005,.2-Z*.02,5),p);at.position.set(0,1.28-Z*.045,.02-Z*.18),at.rotation.x=-.4-Z*.1,d.add(at)}const _=hn(n.horn,{metal:.4,rough:.35}),b=[],E=(Z,at,Pt)=>{const P=new Ie,kt=new Y(new In(.125,.2,4,8),u);kt.position.y=-.02,Pt||kt.scale.set(1.15,1,1.1),P.add(kt);const zt=new Y(new In(.085,.24,4,8),u);zt.position.set(0,-.26,Pt?.02:-.02),P.add(zt);const ie=new Y(new Ae(.17,.07,.24),u);ie.position.set(0,-.42,.06),P.add(ie);for(let ht=-1;ht<=1;ht++){const $t=new Y(new Je(.022,.08,4),_);$t.position.set(ht*.055,-.43,.19),$t.rotation.x=Math.PI/2.1,P.add($t)}return P.position.set(Z,.5,at),P.rotation.z=Z>0?-.08:.08,d.add(P),b.push(P),P};E(.24,.26,!0),E(-.24,.26,!0),E(.28,-.42,!1),E(-.28,-.42,!1);const M=new Y(Is([[0,1.16,.28],[0,1.36,.4],[0,1.52,.5]],.145,.095,10,9),u);d.add(M);const S=new Ie;S.position.set(0,1.66,.58),d.add(S);const R=new Y(new ne(.165,12,10),u);R.scale.set(1,.95,1.15),S.add(R);for(const Z of[-1,1]){const at=new Y(new Ae(.1,.045,.14),p);at.position.set(Z*.085,.085,.07),at.rotation.z=Z*.3,at.rotation.x=.1,S.add(at)}const T=new Y(new un(.052,.082,.24,8),u);T.rotation.x=Math.PI/2,T.position.set(0,-.045,.18),S.add(T);const N=new Y(new ne(.055,8,6),u);N.scale.set(1,.82,.8),N.position.set(0,-.045,.3),S.add(N);for(const Z of[-1,1]){const at=new Y(new ne(.016,5,4),new oe({color:1182228}));at.position.set(Z*.024,-.025,.335),S.add(at)}const O=new Y(new Ae(.1,.038,.2),v);O.position.set(0,-.1,.17),S.add(O);const H=new Y(new Ae(.095,.012,.15),new oe({color:1707288}));H.position.set(0,-.08,.19),S.add(H);for(const Z of[-1,1]){const at=new Y(new Je(.028,.13,4),p);at.position.set(Z*.18,-.02,-.01),at.rotation.z=Z*-1.5,at.rotation.y=Z*.4,S.add(at)}const I=br[o]||n,X=new ue({color:I.eye,emissive:I.eye,emissiveIntensity:2.4+s*.4,roughness:.15,metalness:.1,toneMapped:!1}),V=new oe({color:656912,toneMapped:!1});for(const Z of[-1,1]){const at=new Y(new ne(.062,10,8),X);at.position.set(Z*.105,.03,.095),at.scale.set(.55,1,.85),at.rotation.z=Z*.3,at.rotation.y=Z*-.3,S.add(at);const Pt=new Y(new Ae(.013,.07,.02),V);Pt.position.set(Z*.128,.03,.115),Pt.rotation.z=Z*.3,S.add(Pt);const P=new Rh(new Ql({map:wr(),color:I.eye,blending:xe,transparent:!0,depthWrite:!1,opacity:.5,toneMapped:!1}));P.scale.setScalar(.3),P.position.set(Z*.12,.03,.12),S.add(P)}for(const Z of[-1,1]){const at=dM(a,Pa(a),s,Z);at.position.set(Z*.085,.085,-.05),at.rotation.x=-.22,at.scale.setScalar(.92),S.add(at)}const k=new Ie,rt=new Ie;k.rotation.x=-.3,rt.rotation.x=-.3,k.position.set(-.24,.96,-.24),rt.position.set(.24,.96,-.24),k.scale.setScalar(.82),rt.scale.setScalar(.82),k.add(wu(r,Pa(r),s));const $=wu(r,Pa(r),s);$.scale.x=-1,rt.add($),d.add(k,rt);const et=[],st=new Ie;st.position.set(0,.84,-.74),d.add(st);let Ct=st,Wt=.12;for(let Z=0;Z<6;Z++){const at=new Ie,Pt=.2-Z*.015,P=new Y(new Je(Wt,Pt+.06,7),Z%2?p:u);P.rotation.x=Math.PI/2,P.position.z=-Pt/2-.02,at.add(P);const kt=new Y(new Je(.025,.09,4),p);kt.position.set(0,Wt*.85,-Pt*.5),kt.rotation.x=-.4,at.add(kt),at.position.z=Z===0?0:-.16,Ct.add(at),Ct=at,et.push(at),Wt*=.78}const J=new Y(new Je(.085,.24,5),p);J.rotation.x=-Math.PI/2,J.position.z=-.18,Ct.add(J);const ft=br[l]||n,wt=hn(s>=2?16769162:ft.trim,{metal:.9,rough:.28,emissive:ft.glow,emissiveIntensity:.3}),Bt=new Y(new Zn(.18,.03,6,18),wt);Bt.position.set(0,1.2,.34),Bt.rotation.x=Math.PI/2-.4,d.add(Bt);const pt=new Y(new fi(.075,0),new ue({color:ft.trim,emissive:ft.glow,emissiveIntensity:1.3,metalness:.7,roughness:.15,toneMapped:!1}));pt.position.set(0,1.03,.46),d.add(pt);const Ut=new Rh(new Ql({map:wr(),color:ft.glow,blending:xe,transparent:!0,depthWrite:!1,opacity:.6,toneMapped:!1}));Ut.scale.setScalar(.34),Ut.position.copy(pt.position),d.add(Ut);const ve=new Y(new Zn(.52,.01,4,48),new oe({color:(br[c]||n).aura,transparent:!0,opacity:.5+s*.1,blending:xe,depthWrite:!1,toneMapped:!1}));ve.position.set(0,1.14,-.66),ve.rotation.x=.12,d.add(ve);const Nt=new Y(new Xr(.6,.74,40),new oe({color:pM(i.rarity),transparent:!0,opacity:.34+s*.14,blending:xe,side:De,depthWrite:!1,toneMapped:!1}));Nt.rotation.x=-Math.PI/2,Nt.position.y=.03,h.add(Nt);let jt=null,ae=null;if(t.aura!==!1){const at=new Float32Array(210),Pt=new Float32Array(210);for(let zt=0;zt<70;zt++)Pt[zt*3]=Math.random()*Math.PI*2,Pt[zt*3+1]=.5+Math.random()*1.5,Pt[zt*3+2]=.4+Math.random()*.62,at[zt*3+1]=Math.random()*2;const P=new we;P.setAttribute("position",new ze(at,3));const kt=new no({size:.15+s*.015,map:wr(),color:n.aura,transparent:!0,depthWrite:!1,blending:xe,opacity:.9,sizeAttenuation:!0,toneMapped:!1});jt=new Ac(P,kt),jt.frustumCulled=!1,h.add(jt),ae={arr:at,seeds:Pt,count:70,geo:P}}const Kt=new Pe;Kt.position.set(0,-.03,.34),S.add(Kt);let Jt=Math.random()*10,Te=0;const Ee={moving:0,hurt:0};function Ce(Z,at={}){var ht;if(Jt+=Z,Ee.moving+=(((ht=at.moving)!=null?ht:0)-Ee.moving)*Math.min(1,Z*8),at.aim!==void 0){let $t=at.aim-h.rotation.y;for(;$t>Math.PI;)$t-=Math.PI*2;for(;$t<-Math.PI;)$t+=Math.PI*2;h.rotation.y+=$t*Math.min(1,Z*12)}at.hurt&&(Ee.hurt=Math.min(1,Ee.hurt+at.hurt));const Pt=Ee.moving,P=at.haste||0,kt=7+Pt*5+P*6,zt=.42+Pt*.26+P*.22;k.rotation.z=.36+Math.sin(Jt*kt)*zt*.45,rt.rotation.z=-.36-Math.sin(Jt*kt)*zt*.45,k.rotation.y=.2+Math.sin(Jt*kt+.6)*.07,rt.rotation.y=-.2-Math.sin(Jt*kt+.6)*.07,d.position.y=Math.sin(Jt*2.1)*.022+Math.abs(Math.sin(Jt*9))*.05*Pt,d.rotation.x=-Pt*.09+Math.sin(Jt*2.1)*.01,d.rotation.z=Math.sin(Jt*4.2)*.018*(.4+Pt),b.forEach(($t,Rt)=>{$t.rotation.x=Math.sin(Jt*12+(Rt%2?Math.PI:0))*.42*Pt}),et.forEach(($t,Rt)=>{$t.rotation.y=Math.sin(Jt*3.2-Rt*.55)*(.1+Pt*.08)+(Rt===0?-(at.turnLag||0):0),$t.rotation.x=Math.sin(Jt*2.4-Rt*.4)*.04});let ie=0;if(at.aim!==void 0){for(ie=at.aim-h.rotation.y;ie>Math.PI;)ie-=Math.PI*2;for(;ie<-Math.PI;)ie+=Math.PI*2;ie=Math.max(-.45,Math.min(.45,ie))}if(S.rotation.y+=(ie*.55-S.rotation.y)*Math.min(1,Z*6),S.rotation.x=Math.sin(Jt*2.3)*.03,at.attack&&(Te=1),Te>0){Te=Math.max(0,Te-Z*6);const $t=Math.sin(Te*Math.PI);S.position.z=.64+$t*.06,O.scale.y=1+$t*2.2,O.position.y=-.105-$t*.025}else S.position.z=.64,O.scale.y=1,O.position.y=-.105;if(Ee.hurt>0&&(Ee.hurt=Math.max(0,Ee.hurt-Z*4),u.emissiveIntensity=.06+Ee.hurt*1.5,u.emissive.setHex(Ee.hurt>.02?16723789:n.vein)),ve.rotation.z+=Z*.5,ve.material.opacity=.26+Math.sin(Jt*2)*.09+s*.07,pt.rotation.y+=Z*1.4,Ut.material.opacity=.42+Math.sin(Jt*3)*.16,Nt.material.opacity=.22+Math.sin(Jt*1.7)*.06+s*.08,Nt.rotation.z+=Z*.25,jt){const $t=ae.arr;for(let Rt=0;Rt<ae.count;Rt++){const qt=ae.seeds[Rt*3],C=ae.seeds[Rt*3+1],w=ae.seeds[Rt*3+2],B=.35+Rt%5*.06;let ot=$t[Rt*3+1]+Z*B;ot>C&&(ot=.05),$t[Rt*3+1]=ot;const nt=qt+Jt*(.5+Rt%3*.2);$t[Rt*3]=Math.cos(nt)*(w+.12)*(.6+ot*.35),$t[Rt*3+2]=Math.sin(nt)*(w+.12)*(.6+ot*.35)}ae.geo.attributes.position.needsUpdate=!0,jt.material.opacity=.55+Math.sin(Jt*2.4)*.15+P*.3}}function $e(){h.traverse(Z=>{Z.geometry&&Z.geometry.dispose(),Z.material&&(Array.isArray(Z.material)?Z.material:[Z.material]).forEach(Pt=>{Pt.map&&Pt.map.dispose&&Pt.map.dispose(),Pt.dispose()})})}return{group:h,update:Ce,dispose:$e,mouth:Kt,headG:S,bodyG:d,state:Ee}}function pM(i){return{common:11122895,rare:4180223,epic:11957247,legendary:16765517}[i]||11122895}function wr(){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25,"rgba(255,255,255,0.85)"),n.addColorStop(.55,"rgba(255,255,255,0.25)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64);const s=new Dd(t);return s.needsUpdate=!0,s}function mM(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new we;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){const d=i[h];let f=0,u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0;const d=[];for(let f=0;f<i.length;++f){const u=i[f].index;for(let p=0;p<u.count;++p)d.push(u.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(d)}for(const h in r){const d=Eu(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in a){const d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){const u=[];for(let v=0;v<a[h].length;++v)u.push(a[h][v][f]);const p=Eu(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Eu(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new ze(a,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const d=l/e;for(let f=0,u=h.count;f<u;f++)for(let p=0;p<e;p++){const v=h.getComponent(f,p);o.setComponent(f+d,p,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}function it(i,t){const e=new Ot(t),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)s[r*3]=e.r,s[r*3+1]=e.g,s[r*3+2]=e.b;return i.setAttribute("color",new ze(s,3)),i}function be(i,t,e,n=.85){i.computeBoundingBox();const s=i.boundingBox,r=s.min.y,a=Math.max(1e-4,s.max.y-r),o=new Ot(t),l=new Ot(e),c=new Ot,h=i.attributes.position,d=h.count,f=new Float32Array(d*3);for(let u=0;u<d;u++){const p=Math.pow(Math.min(1,Math.max(0,(h.getY(u)-r)/a)),n);c.copy(l).lerp(o,p),f[u*3]=c.r,f[u*3+1]=c.g,f[u*3+2]=c.b}return i.setAttribute("color",new ze(f,3)),i}function En(i){const t=i.map(n=>(n.attributes.normal||n.computeVertexNormals(),n.deleteAttribute("uv"),n.index?n.toNonIndexed():n)),e=mM(t,!1);return e||console.error("[enemies3d] merge failed"),e}function W(i,{pos:t=[0,0,0],rot:e=[0,0,0],scale:n=[1,1,1]}={}){const s=new pe,r=new ns().setFromEuler(new ti(e[0],e[1],e[2]));return s.compose(new U(t[0],t[1],t[2]),r,new U(n[0],n[1],n[2])),i.applyMatrix4(s),i}const Qt=(i,t,e)=>new Ae(i,t,e),Ht=(i,t=10,e=8)=>new ne(i,t,e),de=(i,t,e=5)=>new Je(i,t,e),ei=(i,t,e=4,n=6)=>new In(i,t,e,n),Er=(i,t=0)=>new $s(i,t);function gM(){const i=[],t=new ne(.42,14,10);t.applyMatrix4(new pe().makeScale(1,.82,1)),i.push(be(W(t,{pos:[0,.31,0]}),11141010,2783804));const e=new ne(.45,14,6);return e.applyMatrix4(new pe().makeScale(1,.3,1)),i.push(be(W(e,{pos:[0,.13,0]}),7659644,2056494)),En(i)}function xM(){const i=[];i.push(be(W(Ht(.18,10,8),{pos:[0,.27,0]}),10354566,3116869,1.5));for(let t=0;t<3;t++){const e=t*2.1;i.push(it(W(Ht(.045,6,5),{pos:[Math.sin(e)*.09,.21+t*.06,Math.cos(e)*.09]}),15794140))}return En(i)}function vM(){const i=[],t=new ne(.075,8,6);t.applyMatrix4(new pe().makeScale(1.5,.55,.9)),i.push(it(W(t,{pos:[-.15,.45,.32],rot:[.35,0,.3]}),16056304));for(let n=0;n<3;n++){const s=-.6+n*.6;i.push(it(W(Ht(.045-n*.006,6,5),{pos:[Math.sin(s)*.31,.2+n*.08,Math.cos(s)*.31]}),15007702))}for(const n of[-1,1])i.push(it(W(Ht(.095,8,6),{pos:[n*.145,.35,.345]}),16646141)),i.push(it(W(Ht(.058,7,6),{pos:[n*.148,.345,.405]}),397578)),i.push(it(W(Ht(.024,5,4),{pos:[n*.122,.382,.442]}),16777215));const e=new ne(.055,8,6);e.applyMatrix4(new pe().makeScale(1.3,.42,.32)),i.push(it(W(e,{pos:[0,.235,.395]}),997914));for(let n=0;n<4;n++){const s=-1.1+n*.72;i.push(it(W(Ht(.07-n*.008,6,5),{pos:[Math.sin(s)*.36,.08,Math.cos(s)*.34]}),5882472))}return En(i)}function _M(){const i=[];i.push(be(W(Ht(.26,10,8),{pos:[0,.5,0],scale:[1,1.12,.86]}),9355861,4023591)),i.push(be(W(Ht(.17,8,6),{pos:[0,.63,-.12]}),8368711,4023591)),i.push(be(W(Ht(.24,11,9),{pos:[0,.86,.01],scale:[1,1.02,1]}),11065706,5541935)),i.push(it(W(Qt(.3,.055,.14),{pos:[0,.95,.13],rot:[.18,0,0]}),6529082)),i.push(it(W(de(.055,.14,5),{pos:[0,.86,.22],rot:[Math.PI/2.4,0,0]}),10930542));for(const t of[-1,1])i.push(it(W(de(.075,.36,4),{pos:[t*.26,.92,-.01],rot:[0,0,t*1.18]}),8629580)),i.push(it(W(de(.035,.22,4),{pos:[t*.27,.92,.03],rot:[0,0,t*1.18]}),5143086));for(const t of[-1,1])i.push(it(W(Ht(.052,7,6),{pos:[t*.095,.9,.2]}),16769357)),i.push(it(W(Ht(.026,6,5),{pos:[t*.095,.9,.235]}),2755082)),i.push(it(W(de(.016,.06,4),{pos:[t*.05,.79,.21],rot:[Math.PI,0,0]}),16774880));i.push(it(W(Ht(.12,8,6),{pos:[.22,.64,.02],scale:[1,.8,1]}),9067051)),i.push(it(W(Qt(.32,.075,.25),{pos:[0,.37,0]}),5913114)),i.push(it(W(Qt(.07,.07,.02),{pos:[0,.37,.13]}),16765788)),i.push(it(W(Qt(.2,.17,.025),{pos:[0,.27,.13]}),9067051));for(const t of[-1,1])i.push(it(W(ei(.055,.19,3,6),{pos:[t*.25,.53,.02],rot:[0,0,t*.42]}),7907398)),i.push(it(W(ei(.06,.15,3,6),{pos:[t*.11,.19,0]}),5537839)),i.push(it(W(Ht(.06,6,5),{pos:[t*.11,.09,.03],scale:[1.1,.7,1.3]}),4154662));return i.push(it(W(Qt(.035,.3,.014),{pos:[.33,.62,.11],rot:[0,0,-.38]}),14345714)),i.push(it(W(Qt(.11,.024,.026),{pos:[.27,.48,.11],rot:[0,0,-.38]}),7031338)),i.push(it(W(Qt(.03,.09,.03),{pos:[.25,.44,.11],rot:[0,0,-.38]}),4861976)),i.push(it(W(Qt(.012,.13,.02),{pos:[.355,.64,.12],rot:[0,0,-.38]}),10483164)),En(i)}function MM(){const i=[];i.push(be(W(Ht(.18,10,8),{pos:[0,.5,0],scale:[1,1.05,.95]}),9593040,3809116)),i.push(be(W(Ht(.135,9,7),{pos:[0,.66,.02]}),11040992,4860528));for(const t of[-1,1])i.push(it(W(de(.055,.22,4),{pos:[t*.09,.79,-.01],rot:[0,0,t*.24]}),8015028)),i.push(it(W(de(.028,.13,4),{pos:[t*.09,.78,.01],rot:[0,0,t*.24]}),3808082));for(const t of[-1,1])i.push(it(W(Ht(.038,6,5),{pos:[t*.058,.67,.115]}),16748480)),i.push(it(W(Ht(.018,5,4),{pos:[t*.058,.67,.14]}),3473423)),i.push(it(W(de(.012,.05,4),{pos:[t*.03,.585,.13],rot:[Math.PI,0,0]}),16774376));for(const t of[-1,1]){const e=new we;e.setAttribute("position",new te([0,0,0,t*.58,.12,-.06,t*.4,-.16,.06,0,0,0,t*.4,-.16,.06,t*.14,-.3,.05,0,0,0,t*.3,.22,.03,t*.58,.12,-.06],3)),e.computeVertexNormals(),i.push(be(W(e,{pos:[t*.11,.55,-.01]}),10514144,4924528))}for(const t of[-1,1])i.push(it(W(Ht(.035,5,4),{pos:[t*.06,.36,.05]}),4860528));return En(i)}function yM(){const i=[];i.push(it(W(Qt(.24,.1,.16),{pos:[0,.42,0]}),14209730));for(let n=0;n<3;n++){i.push(it(W(Qt(.055,.07,.05),{pos:[0,.47+n*.075,-.03]}),12564646));const s=new Zn(.135-n*.008,.021,4,10,Math.PI*1.15);i.push(it(W(s,{pos:[0,.5+n*.075,.01],rot:[Math.PI/2,0,-Math.PI*.075]}),15130832))}i.push(it(W(Qt(.38,.06,.14),{pos:[0,.74,0]}),14472902)),i.push(be(W(Ht(.17,11,9),{pos:[0,.88,.02],scale:[.92,1,1.04]}),16184038,12433060)),i.push(it(W(Qt(.13,.06,.1),{pos:[0,.79,.11]}),14999504));for(const n of[-1,1])i.push(it(W(Ht(.05,6,5),{pos:[n*.07,.885,.135]}),1182744)),i.push(it(W(Ht(.03,5,4),{pos:[n*.07,.885,.16]}),6742271)),i.push(it(W(Qt(.03,.04,.02),{pos:[n*.035,.775,.155]}),16775920));const t=new un(.185,.19,.06,10);i.push(it(W(t,{pos:[0,.945,.01]}),6972536)),i.push(it(W(Qt(.05,.12,.04),{pos:[0,.89,.19]}),6051432)),i.push(it(W(de(.045,.1,4),{pos:[0,1,.01]}),8025232));for(const n of[-1,1])i.push(it(W(ei(.036,.2,3,5),{pos:[n*.21,.55,.02],rot:[0,0,n*.28]}),14736073)),i.push(it(W(ei(.042,.18,3,5),{pos:[n*.11,.22,0]}),14736073)),i.push(it(W(Qt(.09,.05,.09),{pos:[n*.11,.09,.02]}),7038037));const e=new un(.17,.17,.035,10);i.push(it(W(e,{pos:[-.31,.55,.1],rot:[Math.PI/2,0,.1]}),7031338)),i.push(it(W(Ht(.055,6,5),{pos:[-.31,.55,.135],scale:[1,1,.6]}),10134452)),i.push(it(W(Qt(.045,.34,.016),{pos:[.33,.5,.1],rot:[0,0,-.34]}),11121862)),i.push(it(W(Qt(.13,.026,.03),{pos:[.28,.37,.1],rot:[0,0,-.34]}),7031338)),i.push(it(W(Qt(.03,.08,.03),{pos:[.27,.33,.1],rot:[0,0,-.34]}),4206620)),i.push(it(W(Qt(.012,.2,.018),{pos:[.35,.52,.108],rot:[0,0,-.34]}),10478847));for(const n of[-1,1]){const s=new we;s.setAttribute("position",new te([0,0,0,n*.16,-.44,-.08,0,-.5,-.02],3)),s.computeVertexNormals(),i.push(it(W(s,{pos:[0,.72,-.09]}),3811914))}return En(i)}function SM(){const i=[];i.push(be(W(Er(.44,0),{pos:[0,.56,0],scale:[1.05,1.15,.9]}),7766170,3093570)),i.push(be(W(Er(.19,0),{pos:[0,1,.04]}),9081772,3883088));for(const e of[-1,1])i.push(be(W(Ht(.2,8,6),{pos:[e*.4,.83,0],scale:[1,.9,1]}),9147822,3883088)),i.push(be(W(new un(.1,.13,.42,6),{pos:[e*.46,.55,.02],rot:[.08,0,e*.14]}),7897754,3356742)),i.push(be(W(Er(.16,0),{pos:[e*.5,.28,.04],scale:[1.1,.95,1.1]}),8555684,3093570)),i.push(be(W(Qt(.2,.24,.22),{pos:[e*.17,.14,0]}),7173772,2764346)),i.push(it(W(Ht(.045,5,4),{pos:[e*.08,1.01,.17]}),16765788));i.push(it(W(Ht(.14,8,6),{pos:[0,.58,.32],scale:[1.1,1,.6]}),16751164)),i.push(it(W(Ht(.075,6,5),{pos:[0,.58,.37],scale:[1,.8,.5]}),16769184));const t=[[.02,.62,.33,.03,.26,Math.PI*.06],[-.14,.5,.3,.03,.22,Math.PI*.22],[.17,.46,.28,.028,.2,-Math.PI*.18],[0,.36,.26,.026,.2,Math.PI*.1]];for(const[e,n,s,r,a,o]of t)i.push(it(W(Qt(r,a,.03),{pos:[e,n,s],rot:[0,0,o]}),16742958));i.push(it(W(Qt(.02,.14,.03),{pos:[.42,.86,.1],rot:[0,0,.5]}),16747054)),i.push(it(W(Qt(.02,.12,.03),{pos:[-.44,.82,.08],rot:[0,0,-.4]}),16747054)),i.push(it(W(Ht(.09,6,5),{pos:[.18,.92,.16],scale:[1.6,.4,1.2]}),4156218)),i.push(it(W(Ht(.07,6,5),{pos:[-.2,.72,.24],scale:[1.3,.4,1]}),3496239));for(let e=0;e<3;e++){const n=e/3*Math.PI*2+.4;i.push(it(W(de(.07,.2,3),{pos:[Math.cos(n)*.55,1.1+Math.sin(e)*.08,Math.sin(n)*.35],rot:[Math.sin(n)*.6,n,Math.cos(n)*.5]}),9081772))}return En(i)}function bM(){const i=[];i.push(be(W(Ht(.2,10,8),{pos:[0,.4,0],scale:[1,1.06,.9]}),16742986,8002584)),i.push(it(W(Ht(.11,8,6),{pos:[0,.36,.14],scale:[1,1.1,.6]}),16761962)),i.push(be(W(Ht(.19,11,9),{pos:[0,.66,.02],scale:[1,.95,1]}),16747100,9053208));for(const t of[-1,1])i.push(it(W(de(.05,.22,5),{pos:[t*.12,.82,-.02],rot:[.3,0,t*.35]}),2759204)),i.push(it(W(de(.04,.14,4),{pos:[t*.19,.66,0],rot:[0,0,t*1.3]}),14178868)),i.push(it(W(Ht(.045,7,6),{pos:[t*.075,.68,.16]}),16769357)),i.push(it(W(Ht(.022,5,4),{pos:[t*.075,.68,.19]}),2754050)),i.push(it(W(de(.012,.045,4),{pos:[t*.035,.58,.16],rot:[Math.PI,0,0]}),16773858));for(const t of[-1,1]){const e=new we;e.setAttribute("position",new te([0,0,0,t*.38,.16,-.04,t*.25,-.07,.04,0,0,0,t*.25,-.07,.04,t*.08,-.15,.03],3)),e.computeVertexNormals(),i.push(be(W(e,{pos:[t*.14,.5,-.06]}),14178884,6034452))}for(const t of[-1,1])i.push(it(W(ei(.035,.16,3,5),{pos:[t*.2,.42,.03],rot:[0,0,t*.5]}),14704700)),i.push(it(W(Ht(.05,6,5),{pos:[t*.26,.3,.08]}),11549220)),i.push(it(W(ei(.04,.1,3,5),{pos:[t*.09,.12,0]}),9054748));return i.push(it(W(Ht(.075,8,6),{pos:[.27,.34,.12]}),16754236)),i.push(it(W(Ht(.04,6,5),{pos:[.27,.36,.16]}),16771232)),i.push(it(W(de(.04,.28,4),{pos:[0,.34,-.2],rot:[-1.1,0,0]}),12075564)),En(i)}function wM(){const i=[];i.push(be(W(Ht(.3,10,8),{pos:[0,.62,0],scale:[1.12,1,.86]}),8227418,3095076)),i.push(be(W(Ht(.22,10,8),{pos:[0,.98,.03],scale:[1,.95,1]}),9740394,3819048)),i.push(it(W(Qt(.34,.08,.1),{pos:[0,1.04,.15],rot:[.15,0,0]}),6056506)),i.push(it(W(Qt(.26,.1,.16),{pos:[0,.86,.13]}),7305802));for(const t of[-1,1])i.push(it(W(de(.03,.12,4),{pos:[t*.09,.92,.16]}),16774366)),i.push(it(W(Ht(.04,6,5),{pos:[t*.08,.99,.18]}),16734780)),i.push(it(W(Ht(.018,5,4),{pos:[t*.08,.99,.2]}),1704962)),i.push(it(W(de(.05,.2,4),{pos:[t*.21,1,0],rot:[0,0,t*1.25]}),8227418));i.push(it(W(de(.05,.18,5),{pos:[0,1.2,0]}),1841684));for(const t of[-1,1])i.push(it(W(Ht(.13,8,6),{pos:[t*.3,.82,0],scale:[1.1,.8,1]}),9075290)),i.push(it(W(ei(.07,.24,3,6),{pos:[t*.34,.62,.02],rot:[0,0,t*.25]}),7305802)),i.push(it(W(Ht(.09,6,5),{pos:[t*.38,.4,.05],scale:[1.1,.9,1.1]}),6056506)),i.push(it(W(ei(.07,.2,3,6),{pos:[t*.12,.2,0]}),6056506)),i.push(it(W(Ht(.07,6,5),{pos:[t*.12,.08,.04],scale:[1.1,.7,1.4]}),3818536));return i.push(it(W(Qt(.4,.08,.3),{pos:[0,.42,0]}),4861976)),i.push(it(W(Qt(.22,.2,.03),{pos:[0,.32,.15]}),7031338)),i.push(it(W(Qt(.05,.66,.05),{pos:[.46,.72,.12],rot:[0,0,-.2]}),7031338)),i.push(it(W(Qt(.26,.2,.05),{pos:[.56,1.02,.12],rot:[0,0,-.2]}),12108496)),i.push(it(W(Qt(.2,.16,.04),{pos:[.37,1,.12],rot:[0,0,-.2]}),9410985)),En(i)}function EM(){const i=[];i.push(be(W(de(.24,.62,8),{pos:[0,.46,0],rot:[Math.PI,0,0]}),15268863,4165572)),i.push(it(W(Ht(.15,9,7),{pos:[0,.52,0]}),10479871)),i.push(it(W(Ht(.08,7,6),{pos:[0,.52,.02]}),16777215)),i.push(be(W(Ht(.17,10,8),{pos:[0,.74,.01]}),15924735,7321816)),i.push(it(W(Ht(.13,8,6),{pos:[0,.72,.06],scale:[1,1.05,.6]}),793648));for(const t of[-1,1])i.push(it(W(Ht(.028,6,5),{pos:[t*.05,.74,.14]}),11990271)),i.push(it(W(de(.035,.18,4),{pos:[t*.1,.86,-.01],rot:[.2,0,t*.4]}),14678271)),i.push(it(W(de(.04,.2,4),{pos:[t*.18,.5,.03],rot:[0,0,t*1.4]}),12578559));for(let t=0;t<3;t++){const e=t/3*Math.PI*2;i.push(it(W(Er(.06,0),{pos:[Math.cos(e)*.26,.42+Math.sin(t*2)*.12,Math.sin(e)*.26]}),14219519))}return En(i)}function AM(){const i=[];i.push(be(W(Ht(.26,10,8),{pos:[0,.44,0],scale:[1,.9,1.1]}),10130608,3025476)),i.push(be(W(Ht(.18,10,8),{pos:[0,.66,.12]}),11248834,3485772)),i.push(it(W(de(.05,.16,4),{pos:[0,.64,.28],rot:[Math.PI/2.2,0,0]}),7301256));for(const t of[-1,1])i.push(it(W(de(.05,.24,4),{pos:[t*.1,.8,.04],rot:[-.2,0,t*.5]}),8024978)),i.push(it(W(Qt(.12,.05,.08),{pos:[t*.07,.72,.24],rot:[0,0,t*-.2]}),7301256)),i.push(it(W(Ht(.035,6,5),{pos:[t*.06,.69,.25]}),16756813)),i.push(it(W(de(.012,.05,4),{pos:[t*.035,.6,.24],rot:[Math.PI,0,0]}),16773858)),i.push(it(W(ei(.05,.2,3,5),{pos:[t*.17,.24,.1]}),8682908)),i.push(it(W(Ht(.06,6,5),{pos:[t*.18,.1,.16],scale:[1,.7,1.3]}),6051444));for(const t of[-1,1]){const e=new we;e.setAttribute("position",new te([0,0,0,t*.58,.22,-.08,t*.42,-.12,.04,0,0,0,t*.42,-.12,.04,t*.2,-.28,.02,0,0,0,t*.3,.26,-.02,t*.58,.22,-.08],3)),e.computeVertexNormals(),i.push(be(W(e,{pos:[t*.18,.55,-.08]}),10130608,3485772))}return i.push(it(W(de(.05,.4,4),{pos:[0,.34,-.28],rot:[-1.2,0,0]}),7301256)),En(i)}function TM(){const i=[];i.push(be(W(Qt(.34,.34,.24),{pos:[0,.66,0]}),11844560,4870246)),i.push(it(W(Qt(.38,.08,.26),{pos:[0,.5,0]}),5594226)),i.push(it(W(Qt(.2,.12,.03),{pos:[0,.7,.13]}),16765788)),i.push(be(W(Ht(.17,10,8),{pos:[0,.96,.01],scale:[1,1.05,1]}),13160418,4870246)),i.push(it(W(Qt(.26,.05,.08),{pos:[0,.94,.13]}),1316382)),i.push(it(W(Qt(.2,.018,.02),{pos:[0,.95,.17]}),16738890)),i.push(it(W(Qt(.05,.2,.05),{pos:[0,1.06,0],rot:[0,0,0]}),14178876));for(const s of[-1,1])i.push(be(W(Ht(.11,8,6),{pos:[s*.24,.82,0],scale:[1.1,.8,1]}),13160418,4870246)),i.push(it(W(ei(.055,.2,3,6),{pos:[s*.26,.62,.02]}),9410221)),i.push(it(W(Qt(.1,.09,.11),{pos:[s*.27,.46,.03]}),5594226)),i.push(it(W(Qt(.14,.3,.16),{pos:[s*.1,.22,0]}),9410221)),i.push(it(W(Qt(.15,.09,.22),{pos:[s*.1,.06,.03]}),5594226));i.push(it(W(Qt(.06,.42,.3),{pos:[-.38,.55,.06]}),4151946)),i.push(it(W(Qt(.02,.3,.2),{pos:[-.42,.55,.06]}),16765788)),i.push(it(W(Qt(.05,.5,.05),{pos:[.4,.62,.12],rot:[0,0,-.12]}),5916208)),i.push(it(W(Er(.14,0),{pos:[.42,.94,.12]}),9410221));for(let s=0;s<4;s++){const r=s/4*Math.PI*2;i.push(it(W(de(.04,.12,4),{pos:[.42+Math.cos(r)*.13,.94+Math.sin(r)*.13,.12],rot:[0,0,-r]}),7041672))}return En(i)}function CM(i){const t=new Ie,e=new ue({color:16756838,emissive:16738834,emissiveIntensity:2.1,roughness:.35,metalness:.1,toneMapped:!1}),n=new ue({color:2892856,roughness:.7,metalness:.3,flatShading:!0}),s=new ue({color:7038072,roughness:.8,metalness:.15,flatShading:!0,emissive:1378836,emissiveIntensity:1}),r=new ue({color:5985648,roughness:.42,metalness:.6,flatShading:!0}),a=new ue({color:16765788,roughness:.22,metalness:.95});if(i==="goblin-king"){const o=new ue({color:9091151,roughness:.62,metalness:.05,flatShading:!0}),l=new ue({color:7313982,roughness:.66,flatShading:!0}),c=new Y(new ne(.7,14,10),o);c.scale.set(1,1.2,.9),c.position.y=1.2,t.add(c);const h=new Y(new ne(.45,12,9),new ue({color:11061610,roughness:.7,flatShading:!0}));h.scale.set(1,1.05,.55),h.position.set(0,1.05,.42),t.add(h);const d=new Y(new ne(.5,14,10),new ue({color:10406236,roughness:.58,flatShading:!0}));d.position.y=2,t.add(d);const f=new Y(new ne(.34,10,8),l);f.scale.set(1.1,.7,.9),f.position.set(0,1.74,.16),t.add(f);for(const y of[-1,1]){const _=new Y(de(.16,.75,4),new ue({color:8366410,flatShading:!0}));_.position.set(y*.55,2.08,-.02),_.rotation.z=y*1.05,_.rotation.x=-.2,t.add(_);const b=new Y(new ne(.095,8,6),e);b.position.set(y*.2,2.06,.4),t.add(b);const E=new Y(new Ae(.26,.07,.1),l);E.position.set(y*.2,2.18,.36),E.rotation.z=y*-.22,t.add(E);const M=new Y(de(.055,.24,4),new ue({color:16774368,roughness:.4,flatShading:!0}));M.position.set(y*.14,1.66,.44),M.rotation.x=Math.PI,t.add(M);const S=new Y(new ne(.3,10,8),r);S.scale.set(1.1,.7,1.1),S.position.set(y*.72,1.62,0),t.add(S);const R=new Y(de(.09,.34,4),s);R.position.set(y*.82,1.85,0),R.rotation.z=y*.35,t.add(R);const T=new Y(new In(.17,.55,4,6),o);T.position.set(y*.78,1.14,.05),T.rotation.z=y*.18,t.add(T);const N=new Y(new In(.2,.4,4,6),l);N.position.set(y*.28,.42,0),t.add(N)}const u=new Y(new un(.42,.44,.14,12,1,!0),a);u.position.y=2.42,t.add(u);for(let y=0;y<8;y++){const _=y/8*Math.PI*2,b=new Y(de(.075,.36,4),a);if(b.position.set(Math.cos(_)*.4,2.6,Math.sin(_)*.4),t.add(b),y%2===0){const E=new Y(new ne(.045,6,5),new ue({color:16731540,emissive:13638238,emissiveIntensity:1.6,toneMapped:!1}));E.position.set(Math.cos(_)*.43,2.44,Math.sin(_)*.43),t.add(E)}}const p=new Ie;p.position.set(.82,1.55,.05),t.add(p);const v=new Y(new un(.1,.17,1.6,6),new ue({color:7031338,roughness:.8,flatShading:!0}));v.position.set(.23,-.33,.05),v.rotation.z=.55,p.add(v);const m=new Y(new io(.28,0),s);m.position.set(.6,.23,.05),p.add(m);for(let y=0;y<5;y++){const _=y/5*Math.PI*2,b=new Y(de(.06,.2,4),r);b.position.set(.6+Math.cos(_)*.22,.23+Math.sin(_)*.22,.05),b.rotation.z=-_,p.add(b)}const g=new Y(new dn(1.25,1.5,1,3),new ue({color:4857658,roughness:.9,side:De,flatShading:!0}));g.position.set(0,1.15,-.42),g.rotation.x=.1,t.add(g);const x=new Y(new Zn(.95,.055,6,28),new oe({color:16756813,transparent:!0,opacity:.55,blending:xe,depthWrite:!1,toneMapped:!1}));x.rotation.x=Math.PI/2,x.position.y=.1,t.add(x),t.userData.parts={clubArm:p,headClub:m,aura:x,head:d,body:c}}else if(i==="bone-knight"){const o=new Y(new Ae(.95,1,.62),n);o.position.y=1.5,t.add(o);const l=new Y(new Ae(.7,.5,.2),r);l.position.set(0,1.62,.32),t.add(l);for(let g=0;g<3;g++){const x=new Y(new Ae(.32-g*.06,.05,.03),new ue({color:6742271,emissive:3394815,emissiveIntensity:1.8,toneMapped:!1}));x.position.set(0,1.78-g*.14,.43),t.add(x)}const c=new Y(new ne(.42,14,10),new ue({color:16184038,roughness:.45,flatShading:!0}));c.position.y=2.3,t.add(c);const h=new Y(new Ae(.34,.16,.3),new ue({color:14999504,roughness:.5,flatShading:!0}));h.position.set(0,2,.16),t.add(h);for(const g of[-1,1]){const x=new Y(new ne(.1,8,6),new ue({color:10483199,emissive:3394815,emissiveIntensity:2.4,toneMapped:!1}));x.position.set(g*.16,2.34,.34),t.add(x);const y=new Y(new ne(.145,8,6),new ue({color:656914,roughness:.9}));y.position.set(g*.16,2.34,.3),t.add(y);const _=new Y(de(.1,.6,5),n);_.position.set(g*.33,2.6,-.02),_.rotation.z=g*.55,t.add(_);const b=new Y(new ne(.26,10,8),r);b.scale.set(1,.8,1.1),b.position.set(g*.66,1.92,0),t.add(b);const E=new Y(new In(.12,.5,4,6),n);E.position.set(g*.7,1.5,0),t.add(E);const M=new Y(new In(.15,.5,4,6),n);M.position.set(g*.24,.6,0),t.add(M);const S=new Y(new Ae(.3,.16,.45),r);S.position.set(g*.24,.2,.06),t.add(S)}const d=new Ie;d.position.set(.68,1.62,.08),t.add(d);const f=new Y(new Ae(.16,1.9,.07),new ue({color:13161704,metalness:.9,roughness:.18}));f.position.set(.2,-.12,.1),f.rotation.z=-.22,d.add(f);const u=new Y(new Ae(.03,1.8,.02),new ue({color:10478847,emissive:3394815,emissiveIntensity:1.2,toneMapped:!1}));u.position.set(.26,-.12,.14),u.rotation.z=-.22,d.add(u);const p=new Y(new Ae(.55,.1,.14),r);p.position.set(.02,-1,.06),p.rotation.z=-.22,d.add(p);const v=new Y(new Zn(.85,.05,6,28),new oe({color:6742271,transparent:!0,opacity:.6,blending:xe,depthWrite:!1,toneMapped:!1}));v.rotation.x=Math.PI/2,v.position.y=.9,t.add(v);const m=new Y(new dn(1.45,1.7,1,3),new ue({color:1911622,roughness:.95,side:De,flatShading:!0}));m.position.set(0,1.3,-.44),m.rotation.x=.1,t.add(m),t.userData.parts={aura:v,blade:f,swordArm:d,skull:c}}else if(i==="storm-wyvern"){const o=new ue({color:5982854,roughness:.55,metalness:.25,flatShading:!0}),l=new ue({color:3549784,roughness:.7,flatShading:!0}),c=new ue({color:12574975,emissive:8019199,emissiveIntensity:2.2,toneMapped:!1}),h=new Y(new ne(.62,12,10),o);h.scale.set(.9,.85,1.7),h.position.y=1.7,t.add(h);for(let _=0;_<3;_++){const b=new Y(new ne(.42-_*.08,10,8),o);b.position.set(0,1.72+_*.12,.7+_*.34),t.add(b)}const d=new Ie;d.position.set(0,2.15,1.75),t.add(d);const f=new Y(new ne(.4,12,10),o);f.scale.set(.95,.85,1.25),d.add(f);const u=new Y(new Ae(.34,.24,.5),l);u.position.set(0,-.06,.42),d.add(u);for(const _ of[-1,1]){const b=new Y(de(.1,.8,5),l);b.position.set(_*.26,.22,-.18),b.rotation.set(-.9,0,_*.4),d.add(b);const E=new Y(new ne(.075,7,6),c);E.position.set(_*.22,.08,.34),d.add(E);const M=new Y(de(.035,.16,4),new ue({color:16774374,flatShading:!0}));M.position.set(_*.13,-.2,.56),M.rotation.x=Math.PI,d.add(M)}const p=_=>{const b=new Ie;b.position.set(_*.5,1.95,.2),t.add(b);const E=new Y(new un(.05,.07,1.5,4),l);E.rotation.z=_*Math.PI*.42,E.position.set(_*.62,.1,0),b.add(E);const M=new we;M.setAttribute("position",new te([0,0,0,_*1.35,.35,-.2,_*1,-.35,.15,0,0,0,_*1,-.35,.15,_*.55,-.55,.1,0,0,0,_*.55,-.55,.1,_*.2,-.3,.05],3)),M.computeVertexNormals();const S=new Y(M,new ue({color:6969504,roughness:.6,side:De,flatShading:!0,transparent:!0,opacity:.92}));b.add(S);const R=new Y(de(.06,.24,4),c);return R.position.set(_*1.36,.4,-.2),R.rotation.z=_*-.5,b.add(R),b},v=p(-1),m=p(1),g=new Ie;g.position.set(0,1.6,-1),t.add(g);for(let _=0;_<4;_++){const b=new Y(new Je(.2-_*.035,.55,5),o);b.position.set(0,-_*.06,-_*.42),b.rotation.x=Math.PI/2,g.add(b)}const x=new Y(de(.11,.5,4),c);x.position.set(0,0,-1.75),x.rotation.x=-Math.PI/2,g.add(x);for(let _=0;_<3;_++){const b=new Y(de(.07,.3,4),c);b.position.set(0,2.25-_*.05,.5-_*.4),b.rotation.x=-.3,t.add(b)}const y=new Y(new Zn(1.15,.05,6,30),new oe({color:11570431,transparent:!0,opacity:.55,blending:xe,depthWrite:!1,toneMapped:!1}));y.rotation.x=Math.PI/2,y.position.y=.4,t.add(y),t.userData.parts={wingL:v,wingR:m,tail:g,head:d,aura:y}}else if(i==="frost-lich"){const o=new ue({color:2375786,roughness:.75,metalness:.1,flatShading:!0}),l=new ue({color:1319480,roughness:.85,flatShading:!0}),c=new ue({color:10478847,emissive:3119824,emissiveIntensity:1.4,roughness:.2,metalness:.3,toneMapped:!1}),h=new Y(new Je(.95,1.7,9),o);h.position.y=.85,t.add(h);const d=new Y(new un(.98,1.05,.16,9),l);d.position.y=.08,t.add(d);const f=new Y(new Ae(1.05,.12,.16),c);f.position.set(0,1.2,.42),t.add(f);const u=new Y(new ne(.42,12,8),l);u.scale.set(1.35,.5,.9),u.position.y=1.55,t.add(u);const p=new Y(new Je(.4,.7,8),o);p.position.y=2,t.add(p);const v=new Y(new ne(.24,12,9),new ue({color:15793151,roughness:.35,flatShading:!0}));v.position.set(0,1.93,.16),t.add(v);const m=new Y(new Ae(.2,.1,.14),new ue({color:13166836,flatShading:!0}));m.position.set(0,1.79,.24),t.add(m);for(const S of[-1,1]){const R=new Y(new ne(.06,7,6),c);R.position.set(S*.09,1.95,.33),t.add(R);const T=new Y(de(.035,.22,4),c);T.position.set(S*.3,2.3,0),T.rotation.z=S*.5,t.add(T);const N=new Y(new In(.11,.5,4,6),o);N.position.set(S*.42,1.28,.05),N.rotation.z=S*.3,t.add(N);const O=new Y(new ne(.1,7,6),new ue({color:14677247,flatShading:!0}));O.position.set(S*.5,.98,.16),t.add(O)}const g=new Ie;g.position.set(.52,1.5,.1),t.add(g);const x=new Y(new un(.045,.055,2.1,6),l);x.position.set(.12,-.5,.1),x.rotation.z=-.14,g.add(x);const y=new Y(new fi(.26,0),c);y.position.set(.28,.6,.12),g.add(y);const _=new Y(new fi(.12,0),new oe({color:16777215,toneMapped:!1}));_.position.set(.28,.6,.12),g.add(_);const b=[];for(let S=0;S<5;S++){const R=S/5*Math.PI*2,T=new Y(new fi(.16,0),c);T.position.set(Math.cos(R)*1.05,1.4+Math.sin(S*2)*.35,Math.sin(R)*1.05),t.add(T),b.push(T)}const E=new Y(new Zn(1.25,.05,6,32),new oe({color:9430783,transparent:!0,opacity:.5,blending:xe,depthWrite:!1,toneMapped:!1}));E.rotation.x=Math.PI/2,E.position.y=.1,t.add(E);const M=new Y(new Li(1.6,24),new oe({color:5224152,transparent:!0,opacity:.18,blending:xe,depthWrite:!1,toneMapped:!1}));M.rotation.x=-Math.PI/2,M.position.y=.05,t.add(M),t.userData.parts={staffArm:g,crown:y,crownCore:_,shards:b,aura:E,pool:M}}else{const o=new Y(new $s(1.1,1),s);o.position.y=1.5,t.add(o);const l=new Y(new ne(.42,10,8),e);l.position.set(0,1.95,.7),t.add(l);const c=new Y(new ne(.2,8,6),new oe({color:16773312,toneMapped:!1}));c.position.set(0,1.98,.85),t.add(c);for(let m=0;m<3;m++){const g=m/3*Math.PI*2+.5,x=new Y(new Ae(.07,.06,.6),new oe({color:16752704,toneMapped:!1}));x.position.set(Math.cos(g)*.45,2.25,Math.sin(g)*.35+.15),x.rotation.y=g,t.add(x)}const h=[];for(let m=0;m<9;m++){const g=m/9*Math.PI*2,x=new Y(new Je(.19,.8,4),s);x.position.set(Math.cos(g)*1,1.5+Math.sin(m*2)*.45,Math.sin(g)*1),x.rotation.set(Math.sin(g)*.6,g,Math.cos(g)*.6),t.add(x),h.push(x)}const d=m=>{const g=new Ie;g.position.set(m*1.3,1.62,.05),t.add(g);const x=new Y(new un(.26,.3,.75,6),s);x.position.set(0,-.3,.06),g.add(x);const y=new Y(new Ae(.78,.68,.78),s);y.position.set(0,-.7,.2),g.add(y);const _=new Y(new ne(.12,6,5),e);_.position.set(0,-.45,.56),g.add(_);const b=new Y(new Ae(.05,.4,.05),new oe({color:16752704,toneMapped:!1}));return b.position.set(0,-.5,.62),b.rotation.z=m*.3,g.add(b),g},f=d(-1),u=d(1);for(const m of[-1,1]){const g=new Y(new ne(.12,6,5),e);g.position.set(m*.34,2.1,.8),t.add(g)}const p=new Y(new Zn(1.45,.07,6,32),new oe({color:16738846,transparent:!0,opacity:.6,blending:xe,depthWrite:!1,toneMapped:!1}));p.rotation.x=Math.PI/2,p.position.y=.12,t.add(p);const v=new Y(new Li(1.9,24),new oe({color:16734738,transparent:!0,opacity:.2,blending:xe,depthWrite:!1,toneMapped:!1}));v.rotation.x=-Math.PI/2,v.position.y=.06,t.add(v),t.userData.parts={shards:h,heart:l,ring:p,pool:v,armL:f,armR:u}}return t}const Vi={slime:{name:"슬라임",geo:gM,hp:18,speed:1.5,dmg:7,xp:1,gold:1,radius:.42,cap:70,y:0},goblin:{name:"고블린",geo:_M,hp:30,speed:2.2,dmg:9,xp:2,gold:2,radius:.38,cap:64,y:0},bat:{name:"박쥐",geo:MM,hp:16,speed:3.1,dmg:6,xp:1,gold:1,radius:.3,cap:56,y:1.1,fly:!0},skeleton:{name:"해골 병사",geo:yM,hp:46,speed:1.9,dmg:11,xp:3,gold:3,radius:.36,cap:56,y:0},imp:{name:"화염 임프",geo:bM,hp:30,speed:2.5,dmg:8,xp:2,gold:2,radius:.3,cap:40,y:0,ranged:{range:5.4,cd:1.9,speed:7.2,dmg:9,color:16747068,r:.2}},orc:{name:"오크 광전사",geo:wM,hp:82,speed:2.35,dmg:14,xp:4,gold:4,radius:.44,cap:44,y:0},wisp:{name:"서리 정령",geo:EM,hp:34,speed:1.7,dmg:9,xp:3,gold:3,radius:.3,cap:40,y:.8,fly:!0,ranged:{range:5.8,cd:2.3,speed:6.4,dmg:11,color:9430783,r:.22}},gargoyle:{name:"가고일",geo:AM,hp:70,speed:2.9,dmg:13,xp:4,gold:4,radius:.38,cap:40,y:1,fly:!0},knight:{name:"갑옷 기사",geo:TM,hp:160,speed:1.6,dmg:18,xp:7,gold:7,radius:.5,cap:32,y:0,armor:.25},golem:{name:"엘리트 골렘",geo:SM,hp:190,speed:1.15,dmg:17,xp:9,gold:9,radius:.62,cap:22,y:0,elite:!0}},Au={"goblin-king":{name:"고블린 대왕",hpMul:9,dmg:18,radius:1.15,xp:60,gold:60,height:2.6,flyH:0},"bone-knight":{name:"해골 기사",hpMul:13,dmg:22,radius:1.2,xp:90,gold:90,height:2.8,flyH:0},"magma-golem":{name:"용암 골렘",hpMul:18,dmg:26,radius:1.5,xp:140,gold:140,height:3,flyH:0},"storm-wyvern":{name:"폭풍 와이번",hpMul:16,dmg:24,radius:1.3,xp:130,gold:130,height:2.6,flyH:.85,fly:!0},"frost-lich":{name:"서리 리치",hpMul:20,dmg:28,radius:1.25,xp:170,gold:170,height:2.7,flyH:.35,fly:!0}},Ja=new Map;function RM(i="slime"){let t=Ja.get(i);if(t)return t;switch(i){case"slime":t=new fn({vertexColors:!0,transparent:!0,opacity:.72,depthWrite:!1,shininess:95,specular:14221284,emissive:1919524,side:zn});break;case"goblin":t=new fn({vertexColors:!0,shininess:26,specular:6969914,emissive:659974});break;case"bat":t=new fn({vertexColors:!0,shininess:40,specular:11571424,emissive:1575460,side:De});break;case"skeleton":t=new fn({vertexColors:!0,shininess:55,specular:16777215,emissive:658452});break;case"imp":t=new fn({vertexColors:!0,shininess:42,specular:16756880,emissive:3803654,flatShading:!0});break;case"orc":t=new fn({vertexColors:!0,shininess:18,specular:6974026,emissive:658952});break;case"wisp":t=new fn({vertexColors:!0,shininess:120,specular:16777215,emissive:2779792,transparent:!0,opacity:.9});break;case"gargoyle":t=new fn({vertexColors:!0,flatShading:!0,shininess:12,specular:3814996,emissive:789016});break;case"knight":t=new fn({vertexColors:!0,shininess:90,specular:14673654,emissive:1316382});break;default:t=new fn({vertexColors:!0,flatShading:!0,shininess:8,specular:2760752,emissive:1705988});break}return Ja.set(i,t),t}let Wi=null,Xi=null;function PM(){return Wi||(Wi=xM()),Xi||(Xi=new oe({vertexColors:!0,transparent:!1,toneMapped:!1,side:zn})),{geometry:Wi,material:Xi}}let $i=null,qi=null;function LM(){return $i||($i=vM()),qi||(qi=new oe({vertexColors:!0,transparent:!0,opacity:1,depthWrite:!0,toneMapped:!1,side:zn})),{geometry:$i,material:qi}}const Ar=new Map;function IM(i){return Ar.has(i)||Ar.set(i,Vi[i].geo()),Ar.get(i)}function DM(){Ja.forEach(i=>i.dispose()),Ja.clear(),Ar.forEach(i=>i.dispose()),Ar.clear(),Wi==null||Wi.dispose(),Wi=null,Xi==null||Xi.dispose(),Xi=null,$i==null||$i.dispose(),$i=null,qi==null||qi.dispose(),qi=null}const Ke=Math.PI*2;function Ii(i,t=i){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function fr(i,t,e,n,s){for(let r=-1;r<=1;r++)for(let a=-1;a<=1;a++){const o=t+r*i,l=e+a*i;o<-n||o>i+n||l<-n||l>i+n||s(o,l)}}function Js(i,t=4,e=!0){const n=new Dd(i);return n.colorSpace=e?pn:Yn,n.wrapS=n.wrapT=Dr,n.anisotropy=t,n.minFilter=Kn,n.magFilter=rn,n}function NM(i=4){const e=Ii(1024),n=e.getContext("2d"),s=(p,v)=>p+Math.random()*(v-p);n.fillStyle="#15122a",n.fillRect(0,0,1024,1024);for(let p=0;p<26;p++){const v=90+Math.random()*240,m=Math.random()*1024,g=Math.random()*1024,x=p%3===0?"96,76,152":p%3===1?"44,62,84":"22,16,44";fr(1024,m,g,v,(y,_)=>{const b=n.createRadialGradient(y,_,0,y,_,v);b.addColorStop(0,`rgba(${x},0.12)`),b.addColorStop(1,`rgba(${x},0)`),n.fillStyle=b,n.beginPath(),n.arc(y,_,v,0,Ke),n.fill()})}const r=7,a=1024/r,o=[],l=[];for(let p=0;p<r;p++){o[p]=[],l[p]=[];for(let v=0;v<r;v++)o[p][v]=s(-.24,.24)*a,l[p][v]=s(-.24,.24)*a}const c=(p,v)=>{const m=p%r,g=v%r;return[p*a+o[m][g],v*a+l[m][g]]},h=[];for(let p=0;p<r;p++)for(let v=0;v<r;v++){const m=[c(p,v),c(p+1,v),c(p+1,v+1),c(p,v+1)],g=Math.random(),x=g<.04?3:g<.14?2:g<.24?4:0,y=x===3,_=x===2,b=x===4;let E=s(42,50),M=s(39,47),S=s(70,82);y&&(E=s(58,66),M=s(52,60),S=s(58,66)),_&&(E=s(35,41),M=s(53,60),S=s(74,84)),b&&(E=s(32,37),M=s(29,34),S=s(52,60));const R=s(10,18),T=Math.min(m[0][0],m[1][0],m[2][0],m[3][0]),N=Math.min(m[0][1],m[1][1],m[2][1],m[3][1]),O=Math.max(m[0][0],m[1][0],m[2][0],m[3][0]),H=Math.max(m[0][1],m[1][1],m[2][1],m[3][1]),I=Math.abs((O-T)*(H-N)),X=[],V=18+Math.floor(I/700);for(let $=0;$<V;$++)X.push({x:T+Math.random()*(O-T),y:N+Math.random()*(H-N),r:.5+Math.random()*1.8,a:.02+Math.random()*.06,lit:Math.random()>.5});let k=null;Math.random()>.6&&(k={x:T+10+Math.random()*Math.max(1,O-T-20),y:N+10+Math.random()*Math.max(1,H-N-20),r:8+Math.random()*18});let rt=null;if(Math.random()>.68){let $=T+6+Math.random()*Math.max(1,O-T-12),et=N+6,st=Math.PI/2+(Math.random()-.5)*.6;rt=[[$,et]];for(let Ct=0;Ct<3;Ct++)st+=(Math.random()-.5)*1,$=Math.min(O-5,Math.max(T+5,$+Math.cos(st)*(6+Math.random()*14))),et=Math.min(H-5,Math.max(N+5,et+Math.sin(st)*(6+Math.random()*14))),rt.push([$,et])}h.push({quad:m,r0:E,g0:M,b0:S,lift:R,grain:X,hollow:k,crack:rt,bevel:s(.1,.18)})}const d=(p,v,m)=>{const g=p.quad.map(([V,k])=>[V+v,k+m]),[x,y,_,b]=g,E=Math.min(x[0],y[0],_[0],b[0]),M=Math.min(x[1],y[1],_[1],b[1]),S=Math.max(x[0],y[0],_[0],b[0]),R=Math.max(x[1],y[1],_[1],b[1]),{r0:T,g0:N,b0:O,lift:H}=p,I=n.createLinearGradient(E,M,S,R);I.addColorStop(0,`rgb(${Math.round(T+H)},${Math.round(N+H)},${Math.round(O+H*1.1)})`),I.addColorStop(.6,`rgb(${Math.round(T)},${Math.round(N)},${Math.round(O)})`),I.addColorStop(1,`rgb(${Math.round(T-6)},${Math.round(N-6)},${Math.round(O-9)})`);const X=()=>{n.beginPath(),n.moveTo(x[0],x[1]),n.lineTo(y[0],y[1]),n.lineTo(_[0],_[1]),n.lineTo(b[0],b[1]),n.closePath()};X(),n.fillStyle=I,n.fill(),n.strokeStyle="rgba(4,2,12,0.55)",n.lineWidth=2,n.lineJoin="round",X(),n.stroke(),n.strokeStyle=`rgba(206,200,255,${p.bevel})`,n.lineWidth=1.6,n.beginPath(),n.moveTo(b[0],b[1]),n.lineTo(x[0],x[1]),n.lineTo(y[0],y[1]),n.stroke(),n.strokeStyle="rgba(2,1,8,0.35)",n.lineWidth=2.2,n.beginPath(),n.moveTo(y[0],y[1]),n.lineTo(_[0],_[1]),n.lineTo(b[0],b[1]),n.stroke();for(const V of p.grain)n.fillStyle=V.lit?`rgba(200,192,255,${V.a})`:`rgba(4,2,12,${V.a})`,n.beginPath(),n.arc(V.x+v,V.y+m,V.r,0,Ke),n.fill();if(p.hollow){const V=p.hollow,k=n.createRadialGradient(V.x+v,V.y+m,0,V.x+v,V.y+m,V.r);k.addColorStop(0,"rgba(4,2,12,0.22)"),k.addColorStop(1,"rgba(4,2,12,0)"),n.fillStyle=k,n.beginPath(),n.arc(V.x+v,V.y+m,V.r,0,Ke),n.fill()}p.crack&&(n.strokeStyle="rgba(3,2,9,0.5)",n.lineWidth=1.4,n.beginPath(),p.crack.forEach(([V,k],rt)=>{rt===0?n.moveTo(V+v,k+m):n.lineTo(V+v,k+m)}),n.stroke())},f=[];for(const p of h)for(const v of[-1024,0,1024])for(const m of[-1024,0,1024]){const g=Math.min(...p.quad.map(b=>b[0]))+v,x=Math.max(...p.quad.map(b=>b[0]))+v,y=Math.min(...p.quad.map(b=>b[1]))+m,_=Math.max(...p.quad.map(b=>b[1]))+m;x<-4||g>1028||_<-4||y>1028||(d(p,v,m),f.push(p.quad.map(([b,E])=>[b+v,E+m])))}for(let p=0;p<30;p++){const v=Math.random()*1024,m=Math.random()*1024,g=18+Math.random()*60,x=Math.random()>.55;fr(1024,v,m,g,(y,_)=>{const b=n.createRadialGradient(y,_,0,y,_,g);b.addColorStop(0,x?"rgba(62,124,84,0.13)":"rgba(60,76,140,0.11)"),b.addColorStop(1,x?"rgba(62,124,84,0)":"rgba(60,76,140,0)"),n.fillStyle=b,n.beginPath(),n.arc(y,_,g,0,Ke),n.fill()})}for(let p=0;p<420;p++){const v=Math.random()*1024,m=Math.random()*1024,g=.6+Math.random()*1.4,x=.03+Math.random()*.06,y=Math.random()>.45;fr(1024,v,m,3,(_,b)=>{n.fillStyle=y?`rgba(196,186,240,${x})`:`rgba(6,4,16,${x})`,n.beginPath(),n.arc(_,b,g,0,Ke),n.fill()})}for(let p=0;p<14;p++){const v=Math.random()*1024,m=Math.random()*1024,g=90+Math.random()*190;fr(1024,v,m,g,(x,y)=>{const _=n.createRadialGradient(x,y,0,x,y,g),b=Math.random()>.5;_.addColorStop(0,b?"rgba(6,4,16,0.16)":"rgba(150,140,220,0.05)"),_.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=_,n.beginPath(),n.arc(x,y,g,0,Ke),n.fill()})}for(let p=0;p<2600;p++){const v=Math.random()*1024,m=Math.random()*1024,g=.4+Math.random()*1.1,x=.015+Math.random()*.045,y=Math.random()>.5?`rgba(210,200,255,${x})`:`rgba(3,2,10,${x})`;fr(1024,v,m,2,(_,b)=>{n.fillStyle=y,n.beginPath(),n.arc(_,b,g,0,Ke),n.fill()})}const u=Js(e,i);return u.repeat.set(21,21),{map:u,normalMap:UM(f),quads:f.length}}function UM(i,t=512,e=4.2){const n=t/1024,s=Ii(t),r=s.getContext("2d");r.fillStyle="#101010",r.fillRect(0,0,t,t);const a=u=>{r.beginPath(),u.forEach(([p,v],m)=>m?r.lineTo(p*n,v*n):r.moveTo(p*n,v*n)),r.closePath()};r.fillStyle="#e2e2e2";for(const u of i)a(u),r.fill();r.save();for(const u of i)a(u),r.clip(),r.lineJoin="round",r.lineWidth=7,r.strokeStyle="#f2f2f2",r.save(),r.translate(-2,-2),a(u),r.stroke(),r.restore(),r.strokeStyle="#8a8a8a",r.save(),r.translate(2.5,2.5),a(u),r.stroke(),r.restore(),r.restore();const l=Ii(t).getContext("2d");try{l.filter="blur(2.5px)"}catch{}for(let u=-1;u<=1;u++)for(let p=-1;p<=1;p++)l.drawImage(s,u*t,p*t);const c=l.getImageData(0,0,t,t).data,h=new Uint8Array(t*t*4),d=(u,p)=>c[((p+t)%t*t+(u+t)%t)*4]/255;for(let u=0;u<t;u++)for(let p=0;p<t;p++){const v=d(p+1,u)-d(p-1,u),m=d(p,u+1)-d(p,u-1);let g=-v*e,x=-m*e,y=1;const _=Math.hypot(g,x,y)||1;g/=_,x/=_,y/=_;const b=(u*t+p)*4;h[b]=Math.round((g*.5+.5)*255),h[b+1]=Math.round((x*.5+.5)*255),h[b+2]=Math.round((y*.5+.5)*255),h[b+3]=255}const f=new wc(h,t,t,On);return f.wrapS=f.wrapT=Dr,f.repeat.set(21,21),f.magFilter=rn,f.minFilter=Kn,f.generateMipmaps=!0,f.colorSpace=Yn,f.needsUpdate=!0,f}function FM(){const t=Ii(512),e=t.getContext("2d"),n=512/2,s=512/2;e.translate(n,s),e.lineCap="round";const r=(l,c,h,d=0)=>{e.beginPath(),e.strokeStyle=`rgba(255,255,255,${h})`,e.lineWidth=c,e.shadowColor=`rgba(255,255,255,${d})`,e.shadowBlur=d?12:0,e.arc(0,0,l,0,Ke),e.stroke(),e.shadowBlur=0};r(512*.47,3,.85),r(512*.44,1.2,.4),r(512*.34,2.2,.55),r(512*.3,1,.3),r(512*.16,1.6,.5),r(512*.05,2,.7);for(let l=0;l<48;l++){const c=l/48*Ke,h=l%4===0,d=512*.44,f=512*(h?.415:.428);e.strokeStyle=`rgba(255,255,255,${h?.7:.34})`,e.lineWidth=h?2.4:1.3,e.beginPath(),e.moveTo(Math.cos(c)*d,Math.sin(c)*d),e.lineTo(Math.cos(c)*f,Math.sin(c)*f),e.stroke()}for(let l=0;l<24;l++){const c=l/24*Ke,h=512*.318;e.save(),e.rotate(c),e.translate(h,0),e.rotate(Math.PI/2),e.strokeStyle="rgba(255,255,255,0.42)",e.lineWidth=1.7;const d=2+l%3;for(let f=0;f<d;f++)e.beginPath(),e.moveTo((Math.random()-.5)*8,(Math.random()-.5)*10),e.lineTo((Math.random()-.5)*8,(Math.random()-.5)*10),e.stroke();e.restore()}e.strokeStyle="rgba(255,255,255,0.45)",e.lineWidth=1.8;const a=7;for(let l=0;l<2;l++){e.beginPath();for(let c=0;c<=a;c++){const h=c/a*Ke+l*.45,d=512*.29,f=Math.cos(h)*d,u=Math.sin(h)*d;c===0?e.moveTo(f,u):e.lineTo(f,u)}e.stroke()}const o=e.createRadialGradient(0,0,0,0,0,512*.2);return o.addColorStop(0,"rgba(255,255,255,0.5)"),o.addColorStop(.45,"rgba(255,255,255,0.12)"),o.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=o,e.beginPath(),e.arc(0,0,512*.2,0,Ke),e.fill(),Js(t,4)}function OM(){const t=Ii(256),e=t.getContext("2d"),n=256/2,s=256/2,r=e.createRadialGradient(n,s,256*.2,n,s,256*.5);r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.5,"rgba(255,255,255,0.05)"),r.addColorStop(.72,"rgba(255,255,255,0.20)"),r.addColorStop(.845,"rgba(255,255,255,0.62)"),r.addColorStop(.905,"rgba(255,255,255,0.95)"),r.addColorStop(.945,"rgba(255,255,255,0.42)"),r.addColorStop(.985,"rgba(255,255,255,0.06)"),r.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=r,e.beginPath(),e.arc(n,s,256*.5,0,Ke),e.fill();for(let a=0;a<54;a++){const o=a/54*Ke+Math.random()*.05,l=.02+Math.random()*.05,c=256*(.62+Math.random()*.16),h=256*(.9+Math.random()*.06),d=.1+Math.random()*.34;e.strokeStyle=`rgba(255,255,255,${d})`,e.lineWidth=1+Math.random()*2.6,e.beginPath(),e.arc(n,s,(c+h)*.5,o-l,o+l),e.stroke()}for(let a=0;a<14;a++){const o=Math.random()*Ke,l=256*.9,c=n+Math.cos(o)*l,h=s+Math.sin(o)*l,d=e.createRadialGradient(c,h,0,c,h,7);d.addColorStop(0,"rgba(255,255,255,0.95)"),d.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=d,e.beginPath(),e.arc(c,h,7,0,Ke),e.fill()}return Js(t,2)}function kM(){const t=Ii(128),e=t.getContext("2d"),n=e.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);n.addColorStop(0,"rgba(255,255,255,0.9)"),n.addColorStop(.35,"rgba(255,255,255,0.34)"),n.addColorStop(.7,"rgba(255,255,255,0.08)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,128,128);const s=Js(t,2);return s.wrapS=s.wrapT=Un,s}function BM(){const t=Ii(128),e=t.getContext("2d"),n=128/2,s=128/2,r=e.createRadialGradient(n,s,0,n,s,128*.24);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.5,"rgba(255,255,255,0.45)"),r.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=r,e.beginPath(),e.arc(n,s,128*.24,0,Ke),e.fill(),e.globalCompositeOperation="lighter";for(const a of[0,Math.PI/2]){e.save(),e.translate(n,s),e.rotate(a);const o=e.createLinearGradient(-128*.5,0,128*.5,0);o.addColorStop(0,"rgba(255,255,255,0)"),o.addColorStop(.5,"rgba(255,255,255,0.85)"),o.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=o,e.fillRect(-128*.5,-2.2,128,4.4),e.restore()}return Js(t,2)}function Tr(){const t=Ii(64),e=t.getContext("2d"),n=e.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.4,"rgba(255,255,255,0.55)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64);const s=Js(t,2);return s.wrapS=s.wrapT=Un,s}const Hi=Math.PI*2;function Tu(i,t,e){i.computeBoundingBox();const n=i.boundingBox,s=Math.max(1e-4,n.max.y-n.min.y),r=new Ot(t),a=new Ot(e),o=new Ot,l=i.attributes.position,c=new Float32Array(l.count*3);for(let h=0;h<l.count;h++){const d=Math.min(1,Math.max(0,(l.getY(h)-n.min.y)/s));o.copy(a).lerp(r,Math.pow(d,.9)),c[h*3]=o.r,c[h*3+1]=o.g,c[h*3+2]=o.b}return i.setAttribute("color",new ze(c,3)),i}function zM({renderer:i,scene:t,rng:e=Math.random}){var $e,Ne;const n=new Ie;n.name="terrain",t.add(n);const s=Math.min(8,((Ne=($e=i==null?void 0:i.capabilities)==null?void 0:$e.getMaxAnisotropy)==null?void 0:Ne.call($e))||4),r=[],a=new dn(160,160),o=NM(s),l=new fn({map:o.map,normalMap:o.normalMap,normalScale:new bt(1.5,1.5),color:16777215,specular:1840944,shininess:7,emissive:525850}),c=new Y(a,l);c.rotation.x=-Math.PI/2,c.receiveShadow=!1,n.add(c),r.push(a,l,o.normalMap);const h=FM(),d=new oe({map:h,transparent:!0,opacity:.12,color:9137407,blending:xe,depthWrite:!1,toneMapped:!1,side:De}),f=new dn(1,1),u=9,p=new Ze(f,d,u);p.frustumCulled=!1;const v=[9137407,7297760,10124287,6258400,9137407,8019148,10451686,6969544,9401584],m=new Pe,g=[[0,0,17,0],[18,-24,8,.6],[-26,14,7,1.9],[34,28,6,3.1],[-38,-30,7.5,.9],[6,-46,6.5,2.4],[-10,44,7,4.2],[46,-8,5.5,5.1],[-50,34,6,2.9]];for(let Z=0;Z<u;Z++){const[at,Pt,P,kt]=g[Z];m.position.set(at,.045,Pt),m.rotation.set(-Math.PI/2,0,kt),m.scale.setScalar(P),m.updateMatrix(),p.setMatrixAt(Z,m.matrix);const zt=new Ot(v[Z%v.length]);p.setColorAt&&p.setColorAt(Z,zt)}p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0),n.add(p),r.push(f,d);const x=(Z,at)=>Z+e()*(at-Z),y=(Z,at)=>{const Pt=e()*Hi,P=x(Z,at);return[Math.cos(Pt)*P,Math.sin(Pt)*P]},_=new io(1,0);Tu(_,9077684,2761796);const b=new fn({color:16777215,vertexColors:!0,specular:2761792,shininess:8,flatShading:!0}),E=230,M=new Ze(_,b,E);M.frustumCulled=!1;const S=[14209778,12564196,15260912,11116748,15787775];for(let Z=0;Z<E;Z++){const[at,Pt]=y(2.4,74),P=Z%17===0?x(.24,.38):x(.05,.18);m.position.set(at,P*x(.05,.16),Pt),m.rotation.set(e()*.4,e()*Hi,e()*.4),m.scale.set(P*x(1,1.5),P*x(.45,.8),P*x(1,1.5)),m.updateMatrix(),M.setMatrixAt(Z,m.matrix);const kt=new Ot(S[Z%S.length]);kt.offsetHSL(x(-.03,.03),0,x(-.05,.05)),M.setColorAt&&M.setColorAt(Z,kt)}M.instanceMatrix.needsUpdate=!0,M.instanceColor&&(M.instanceColor.needsUpdate=!0),n.add(M),r.push(_,b);const R=new Li(1,10),T=new oe({color:328460,transparent:!0,opacity:.22,depthWrite:!1}),N=new Ze(R,T,E);N.frustumCulled=!1;for(let Z=0;Z<E;Z++){M.getMatrixAt(Z,m.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale);const at=Math.max(m.scale.x,m.scale.z)||.1;m.position.y=.025,m.rotation.set(-Math.PI/2,0,0),m.scale.setScalar(at*.95),m.updateMatrix(),N.setMatrixAt(Z,m.matrix)}N.instanceMatrix.needsUpdate=!0,n.add(N),r.push(R,T);const O=new fi(1,0),H=(Z,at,Pt)=>{const P=new fn({color:at,specular:16777215,shininess:90,emissive:Pt,transparent:!0,opacity:.92,flatShading:!0}),kt=new Ze(O,P,Z);kt.frustumCulled=!1;for(let zt=0;zt<Z;zt++){const[ie,ht]=y(4,68),$t=x(.4,1.1);m.position.set(ie,$t*.32,ht),m.rotation.set(x(-.25,.25),e()*Hi,x(-.25,.25)),m.scale.set(x(.13,.26),$t,x(.13,.26)),m.updateMatrix(),kt.setMatrixAt(zt,m.matrix)}return kt.instanceMatrix.needsUpdate=!0,n.add(kt),r.push(P),kt};H(26,8018646,3085928),H(14,5224152,1327710);const I=new un(.17,.26,1,6,1,!1);Tu(I,8024726,1183266);const X=new fn({color:16777215,vertexColors:!0,specular:1709608,shininess:6,flatShading:!0}),V=18,k=new Ze(I,X,V);k.frustumCulled=!1;for(let Z=0;Z<V;Z++){const[at,Pt]=y(16,72),P=x(.5,1.5);m.position.set(at,P*.5-.06,Pt),m.rotation.set(x(-.06,.06),e()*Hi,x(-.06,.06)),m.scale.set(x(.85,1.2),P,x(.85,1.2)),m.updateMatrix(),k.setMatrixAt(Z,m.matrix)}k.instanceMatrix.needsUpdate=!0,n.add(k),r.push(I,X);const rt=new ne(1,6,5),$=new oe({color:8057040,transparent:!0,opacity:.5,blending:xe,depthWrite:!1,toneMapped:!1}),et=26,st=new Ze(rt,$,et);st.frustumCulled=!1;for(let Z=0;Z<et;Z++){const[at,Pt]=y(3,62),P=x(.09,.2);m.position.set(at,x(.04,.2),Pt),m.rotation.set(0,0,0),m.scale.set(P*x(1,1.8),P*x(.6,1.2),P*x(1,1.8)),m.updateMatrix(),st.setMatrixAt(Z,m.matrix)}st.instanceMatrix.needsUpdate=!0,n.add(st),r.push(rt,$);const Ct=Tr(),Wt=20,J=new dn(1,1),ft=new oe({map:Ct,color:16777215,transparent:!0,opacity:.16,blending:xe,depthWrite:!1,toneMapped:!1,side:De}),wt=new Ze(J,ft,Wt);wt.frustumCulled=!1,wt.renderOrder=1;const Bt=[];for(let Z=0;Z<Wt;Z++){const[at,Pt]=y(0,52),P=x(2.2,5.5),kt=new Ot(e()>.55?9403391:7317759);kt.multiplyScalar(x(.25,.6)),wt.setColorAt(Z,kt),Bt.push({x:at,z:Pt,size:P,phase:e()*Hi,speed:x(.04,.12),rot:e()*Hi}),m.position.set(at,.16,Pt),m.rotation.set(-Math.PI/2,0,e()*Hi),m.scale.setScalar(P),m.updateMatrix(),wt.setMatrixAt(Z,m.matrix)}wt.instanceMatrix.needsUpdate=!0,wt.instanceColor&&(wt.instanceColor.needsUpdate=!0),n.add(wt),r.push(J,ft);const pt=150,Ut=new Float32Array(pt*3),ve=new Float32Array(pt*3),Nt=new Float32Array(pt*3);for(let Z=0;Z<pt;Z++){const[at,Pt]=y(0,34);Ut[Z*3]=at,Ut[Z*3+1]=x(.1,3.2),Ut[Z*3+2]=Pt,Nt[Z*3]=x(-.06,.06),Nt[Z*3+1]=x(.03,.14),Nt[Z*3+2]=x(-.06,.06);const P=new Ot(e()>.5?14208255:11069695);P.multiplyScalar(x(.3,.8)),ve[Z*3]=P.r,ve[Z*3+1]=P.g,ve[Z*3+2]=P.b}const jt=new we;jt.setAttribute("position",new ze(Ut,3)),jt.setAttribute("color",new ze(ve,3));const ae=new no({size:.11,map:Ct,vertexColors:!0,transparent:!0,opacity:.75,blending:xe,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}),Kt=new Ac(jt,ae);Kt.frustumCulled=!1,n.add(Kt),r.push(jt,ae);let Jt=0;function Te(Z,at){Jt+=Z;for(let kt=0;kt<Wt;kt++){const zt=Bt[kt],ie=zt.x+Math.sin(Jt*zt.speed+zt.phase)*3.2,ht=zt.z+Math.cos(Jt*zt.speed*.8+zt.phase)*2.6;m.position.set(ie,.16+Math.sin(Jt*zt.speed*1.6+zt.phase)*.05,ht),m.rotation.set(-Math.PI/2,0,zt.rot+Jt*zt.speed*.4);const $t=1+Math.sin(Jt*zt.speed*2.2+zt.phase)*.12;m.scale.setScalar(zt.size*$t),m.updateMatrix(),wt.setMatrixAt(kt,m.matrix)}wt.instanceMatrix.needsUpdate=!0;const Pt=at?at.position.x:0,P=at?at.position.z:0;for(let kt=0;kt<pt;kt++)Ut[kt*3]+=Nt[kt*3]*Z,Ut[kt*3+1]+=Nt[kt*3+1]*Z,Ut[kt*3+2]+=Nt[kt*3+2]*Z,Ut[kt*3+1]>3.4&&(Ut[kt*3]=Pt+(e()-.5)*26,Ut[kt*3+1]=.06,Ut[kt*3+2]=P+(e()-.5)*26);jt.attributes.position.needsUpdate=!0}function Ee(){r.forEach(Z=>{var at;return(at=Z.dispose)==null?void 0:at.call(Z)}),J.dispose(),ft.dispose(),jt.dispose(),ae.dispose(),n.removeFromParent()}function Ce(Z){var at,Pt;Z&&(l.color.setHex((at=Z.floor)!=null?at:16777215),d.color.setHex((Pt=Z.sigil)!=null?Pt:9137407))}return{group:n,floor:c,update:Te,dispose:Ee,tint:Ce}}const lf=Math.PI*2;class Cu{constructor(t,{count:e=240,texture:n=null,size:s=1}={}){const r=new dn(s,s),a=new oe({map:n||Tr(),transparent:!0,opacity:1,blending:xe,depthWrite:!1,depthTest:!0,toneMapped:!1,side:De});this.mesh=new Ze(r,a,e),this.mesh.instanceMatrix.setUsage(Sn),this.mesh.frustumCulled=!1,this.mesh.count=0,this.mesh.instanceColor=new hi(new Float32Array(e*3),3),this.mesh.instanceColor.setUsage(Sn),this.mesh.renderOrder=3,t.add(this.mesh),this.count=e,this.nodes=Array.from({length:e},()=>({life:0,max:1,x:0,y:0,z:0,size:1,r:1,g:1,b:1,spin:0,rot:0})),this.cursor=0,this._dummy=new Pe}emit(t,e,n,s,r,a=.25,o=0){const l=this.nodes[this.cursor];this.cursor=(this.cursor+1)%this.count;const c=Lc(r);return l.life=a,l.max=a,l.x=t,l.y=e,l.z=n,l.size=s,l.r=c.r,l.g=c.g,l.b=c.b,l.spin=o,l.rot=Math.random()*lf,l}update(t,e){const n=this._dummy;let s=0;const r=e.quaternion;for(let a=0;a<this.count;a++){const o=this.nodes[a];if(o.life<=0||(o.life-=t,o.life<=0))continue;const l=o.life/o.max,c=o.spin?1+(1-l)*1.2:l,h=o.size*(.35+.65*(o.spin?1:Math.pow(l,.55)));n.position.set(o.x,o.y,o.z),n.quaternion.copy(r),o.spin&&n.rotateZ(o.rot+(1-l)*1.6),n.scale.setScalar(Math.max(1e-4,h*(o.spin?c:1))),n.updateMatrix(),this.mesh.setMatrixAt(s,n.matrix);const d=o.spin?l:Math.pow(l,1.35);this.mesh.instanceColor.setXYZ(s,o.r*d,o.g*d,o.b*d),s++}this.mesh.count=s,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}clear(){this.nodes.forEach(t=>t.life=0),this.mesh.count=0}}class GM{constructor(t,{slots:e=10}={}){const n=new dn(1,1),s=OM(),r=kM();this.slots=[];for(let a=0;a<e;a++){const o=new Ie;o.rotation.x=-Math.PI/2,o.visible=!1,o.renderOrder=2;const l=(f,u)=>{const p=new Y(n,new oe({map:f,transparent:!0,opacity:u,blending:xe,depthWrite:!1,depthTest:!0,toneMapped:!1,side:De}));return o.add(p),p},c=l(r,0),h=l(s,0),d=l(s,0);t.add(o),this.slots.push({group:o,wake:c,rim:h,echo:d,life:0,max:1,from:.3,to:1,radius:1,width:.4})}this.ringGeo=n,this.ringTex=s,this.discTex=r}spawn(t,e,n,s,r,a=.4){const o=this.slots.find(c=>c.life<=0)||this.slots[0];o.life=s,o.max=s,o.radius=r,o.width=a,o.group.visible=!0,o.group.position.set(t,.05,e),o.group.rotation.z=Math.random()*lf;const l=Lc(n);return o.rim.material.color.copy(l),o.echo.material.color.copy(l).multiplyScalar(.72),o.wake.material.color.copy(l).multiplyScalar(.5),o.rim.material.opacity=.9,o.echo.material.opacity=.6,o.wake.material.opacity=.35,o.group.scale.setScalar(.001),o}update(t){for(const e of this.slots){if(e.life<=0)continue;if(e.life-=t,e.life<=0){e.group.visible=!1;continue}const n=1-e.life/e.max,s=Math.pow(n,.58),r=e.from+(e.radius-e.from)*s;e.group.scale.setScalar(r),e.group.rotation.z+=t*.35;const a=Math.pow(1-n,1.35);e.rim.material.opacity=.95*a,e.echo.material.opacity=.55*Math.pow(1-Math.min(1,n*1.6),1.2),e.echo.scale.setScalar(.72+n*.1),e.wake.material.opacity=.32*Math.pow(1-n,2.2)}}dispose(){for(const t of this.slots)t.rim.material.dispose(),t.echo.material.dispose(),t.wake.material.dispose();this.ringGeo.dispose(),this.ringTex.dispose(),this.discTex.dispose()}}class HM{constructor(t,{slots:e=8}={}){this.geoCache=new Map,this.slots=[];for(let n=0;n<e;n++){const s=new Ie;s.visible=!1,s.renderOrder=2;const r=l=>{const c=new Y(l,new oe({color:16738876,transparent:!0,opacity:0,blending:xe,depthWrite:!1,depthTest:!0,toneMapped:!1,side:De}));return c.rotation.x=Math.PI/2,s.add(c),c},a=r(this._circleGeo(Math.PI*2)),o=r(this._ringGeo(Math.PI*2));t.add(s),this.slots.push({root:s,fill:a,outline:o,life:0,max:1,mode:"circle",radius:1})}}_circleGeo(t){const e=`c${t.toFixed(3)}`;let n=this.geoCache.get(e);return n||(n=new Li(1,Math.max(12,Math.ceil(t*14)),Math.PI/2-t/2,t),this.geoCache.set(e,n)),n}_ringGeo(t){const e=`r${t.toFixed(3)}`;let n=this.geoCache.get(e);return n||(n=new Xr(.93,1,Math.max(16,Math.ceil(t*20)),1,Math.PI/2-t/2,t),this.geoCache.set(e,n)),n}spawn(t){var s;const e=this.slots.find(r=>r.life<=0)||this.slots[0],n=Lc((s=t.color)!=null?s:16738876);if(e.life=e.max=Math.max(.15,t.dur||.8),e.mode=t.shape||"circle",e.radius=t.radius||1,e.root.visible=!0,e.root.position.set(t.x,.06,t.z),e.root.rotation.set(0,t.angle||0,0),e.fill.material.color.copy(n),e.outline.material.color.copy(n),e.fill.material.opacity=.08,e.outline.material.opacity=.4,e.mode==="line"){const r=t.length||8,a=t.width||1.6;e.fill.geometry=this._lineGeo(),e.fill.scale.set(a,r,1),e.fill.position.set(0,r/2,0),e.outline.geometry=this._lineGeo(),e.outline.scale.set(a*.16,r,1),e.outline.position.set(0,r/2,0)}else if(e.mode==="cone"){const r=Math.max(.2,Math.min(Math.PI*2,t.arc||1.2));e.fill.geometry=this._circleGeo(r),e.fill.scale.setScalar(e.radius),e.fill.position.set(0,0,0),e.outline.geometry=this._ringGeo(r),e.outline.scale.setScalar(e.radius),e.outline.position.set(0,0,0)}else e.fill.geometry=this._circleGeo(Math.PI*2),e.fill.scale.setScalar(e.radius),e.fill.position.set(0,0,0),e.outline.geometry=this._ringGeo(Math.PI*2),e.outline.scale.setScalar(e.radius),e.outline.position.set(0,0,0);return e}_lineGeo(){let t=this.geoCache.get("line");return t||(t=new dn(1,1),this.geoCache.set("line",t)),t}update(t){for(const e of this.slots){if(e.life<=0)continue;if(e.life-=t,e.life<=0){e.root.visible=!1;continue}const n=1-e.life/e.max,s=e.mode==="circle"?1+Math.sin(n*Math.PI)*.02:1;e.root.scale.setScalar(s),e.fill.material.opacity=.07+Math.pow(n,.8)*.3,e.outline.material.opacity=.32+n*.55+Math.sin(n*18)*.06}}clear(){for(const t of this.slots)t.life=0,t.root.visible=!1}dispose(){for(const t of this.slots)t.fill.material.dispose(),t.outline.material.dispose(),t.root.removeFromParent();this.geoCache.forEach(t=>t.dispose()),this.geoCache.clear()}}const Ru=new Map;function Lc(i){typeof i!="number"&&(i=16777215);let t=Ru.get(i);return t||(t=new Ot(i),Ru.set(i,t)),t}const Os=30,Pu=["goblin-king","bone-knight","magma-golem","storm-wyvern","frost-lich"],VM={"goblin-king":"고블린 대왕","bone-knight":"해골 기사","magma-golem":"용암 골렘","storm-wyvern":"폭풍 와이번","frost-lich":"서리 리치"},Lu=[{id:"ruins",ko:"고대 폐허",sky:1183786,fog:1183786,hemiSky:12562687,hemiGround:1709360,key:16773344,rim:8019199,floor:16777215,sigil:9137407,accent:"#8b6cff",accentHex:9137407},{id:"ember",ko:"불의 협곡",sky:1772562,fog:1772562,hemiSky:16760976,hemiGround:2756108,key:16767408,rim:16738876,floor:16767432,sigil:16742972,accent:"#ff8a4c",accentHex:16742972},{id:"frost",ko:"서리 왕국",sky:857896,fog:857896,hemiSky:14085375,hemiGround:1055790,key:15398655,rim:5224152,floor:14479615,sigil:8050943,accent:"#7ad8ff",accentHex:8050943},{id:"storm",ko:"뇌운 고원",sky:1314854,fog:1314854,hemiSky:13681919,hemiGround:1314858,key:15788287,rim:10119935,floor:15129855,sigil:11570431,accent:"#b08cff",accentHex:11570431},{id:"abyss",ko:"심연 회랑",sky:528408,fog:528408,hemiSky:10471640,hemiGround:397338,key:13166847,rim:3116943,floor:13164776,sigil:5232832,accent:"#4fd8c0",accentHex:5232832},{id:"void",ko:"공허의 왕좌",sky:656402,fog:656402,hemiSky:16754896,hemiGround:1311759,key:16767212,rim:16727183,floor:16767210,sigil:16731540,accent:"#ff4d94",accentHex:16731540}],WM=["고대의 문","무너진 광장","이끼 낀 회랑","폐허의 제단","폐허의 군주","불씨 협곡","용암 굽이","재의 계단","화염 성채","불의 왕좌","서리 관문","얼어붙은 호수","빙결의 탑","눈보라 성채","서리의 여왕","뇌운 고원","번개 협로","폭풍의 첨탑","천둥 신전","폭풍의 군주","심연 회랑","가라앉은 성","그림자 미궁","심연의 제단","심해의 왕좌","공허의 입구","부서진 차원","종말의 계단","공허의 성좌","드래곤의 왕좌"],XM={slime:i=>Math.max(2.2,7-i*.16),bat:i=>i>=1?2+Math.min(2,i*.07):0,goblin:i=>i>=2?2.6+Math.min(1.4,(i-2)*.06):0,imp:i=>i>=4?1.6+Math.min(2.2,(i-4)*.1):0,skeleton:i=>i>=6?2.4:0,orc:i=>i>=9?2+Math.min(1.6,(i-9)*.09):0,wisp:i=>i>=11?1.6+Math.min(1.8,(i-11)*.1):0,gargoyle:i=>i>=13?1.8+Math.min(1,(i-13)*.08):0,knight:i=>i>=16?1.4+Math.min(1.6,(i-16)*.1):0,golem:i=>i>=18?.2+Math.min(.8,(i-18)*.06):0},$M=["slime","bat","goblin","imp","skeleton","orc","wisp","gargoyle","knight","golem"];function qM(i,t){if(!t.length)return null;const e=t.filter(([r])=>r!=="slime"),n=e.length?e:t;return{type:n[(i*5+1)%n.length][0],mult:1.9}}function YM(i){const t=$M.map(n=>[n,XM[n](i)]).filter(([,n])=>n>0),e=qM(i,t);if(e)for(const n of t)n[0]===e.type&&(n[1]*=e.mult);return{pool:t,flavor:e}}function ZM(i){if(i<=3)return[{kind:["goblin-king","bone-knight","magma-golem"][i-1],frac:.72}];if(i===4)return[{kind:"goblin-king",frac:.45},{kind:"bone-knight",frac:.86}];if(i===5)return[{kind:"bone-knight",frac:.42},{kind:"magma-golem",frac:.85}];if(i===6)return[{kind:"storm-wyvern",frac:.4},{kind:"goblin-king",frac:.82}];const t=i<=9?2:i<=15||i<=23?3:i===30?4:3;return(i<=9?[.45,.9]:t===3?[.4,.7,.95]:[.38,.6,.8,.97]).map((n,s)=>({kind:Pu[(i+s)%Pu.length],frac:n}))}const KM=(i,t,e)=>i<t?t:i>e?e:i,el=new Map;function wn(i){if(i=KM(Math.round(Number(i)||1),1,Os),el.has(i))return el.get(i);const t=Lu[Math.min(Lu.length-1,Math.floor((i-1)/5))],{pool:e,flavor:n}=YM(i),s=ZM(i),r=Math.round(60+Math.min(54,(i-1)*1.8)),a={n:i,name:WM[i-1]||`${i} 스테이지`,theme:t,duration:r,waveCount:5+Math.floor(i/2),pool:e,flavor:n?n.type:null,bossPlan:s,bossTimes:s.map(o=>Math.round(r*o.frac)),hpMul:1+(i-1)*.24,dmgMul:1+(i-1)*.085,speedMul:1+Math.min(.32,(i-1)*.011),bossHpMul:1+(i-1)*.15,bossDmgMul:1+(i-1)*.07,maxEnemies:Math.min(340,110+i*7),batch:Math.min(10,3+Math.floor(i/3)),spawnInterval:Math.max(.16,.62-i*.012),goldMul:1+(i-1)*.18,gemMul:1+(i-1)*.12,firstClearGems:12+i*3};return a.bossNames=s.map(o=>VM[o.kind]),a.desc=`${t.ko} · ${r}초 · 보스 ${s.length} · 군단 ${a.batch}기 동시 습격`,el.set(i,a),a}const Iu={"goblin-king":[{id:"slam",name:"철퇴 내려찍기",shape:"circle",radius:3,windup:.95,active:.24,recover:.55,cd:3.4,dmgMul:1.3,effect:"slam",range:8,color:16756813},{id:"leap",name:"분노의 도약",shape:"circle",radius:3.4,windup:.8,active:.52,recover:.62,cd:5.2,dmgMul:1.55,effect:"leap",range:22,color:16747068},{id:"summon",name:"부하 소환",shape:"none",windup:1.05,active:.2,recover:.5,cd:8,effect:"summon",minions:[["goblin",3],["bat",2]],range:99,color:9355861}],"bone-knight":[{id:"sweep",name:"대검 휘두르기",shape:"cone",arc:2,radius:3.6,windup:.72,active:.28,recover:.5,cd:2.9,dmgMul:1.2,effect:"sweep",range:6,color:6742271},{id:"dash",name:"돌진 베기",shape:"line",length:10,width:1.7,windup:.75,active:.42,recover:.55,cd:4.8,dmgMul:1.45,effect:"dash",range:18,color:10478847},{id:"wave",name:"원거리 검기",shape:"cone",arc:1.1,radius:9,windup:.9,active:.25,recover:.5,cd:5.4,dmgMul:.62,effect:"volley",shots:5,spread:.5,bulletSpeed:6.6,range:16,color:6742271}],"magma-golem":[{id:"dualslam",name:"양팔 내려찍기",shape:"circle",radius:2.7,windup:1,active:.3,recover:.6,cd:3.1,dmgMul:1.35,effect:"dualslam",range:7,color:16734738},{id:"eruption",name:"용암 폭발",shape:"multi",radius:2,windup:1.2,active:.6,recover:.6,cd:6,dmgMul:.9,effect:"eruption",strikes:5,range:16,color:16742958},{id:"spin",name:"회전 화염탄",shape:"none",windup:.85,active:1.5,recover:.6,cd:5.6,dmgMul:.5,effect:"spiral",shots:14,bulletSpeed:5.2,range:99,color:16752704}],"storm-wyvern":[{id:"dive",name:"급강하",shape:"line",length:13,width:2.1,windup:.85,active:.45,recover:.65,cd:3.8,dmgMul:1.5,effect:"dash",range:20,color:11570431},{id:"bolts",name:"번개 낙뢰",shape:"multi",radius:1.9,windup:.95,active:.5,recover:.6,cd:4.8,dmgMul:1.05,effect:"eruption",strikes:3,range:16,color:10119935},{id:"gale",name:"폭풍 깃털",shape:"none",windup:.9,active:1.2,recover:.6,cd:5.8,dmgMul:.48,effect:"spiral",shots:16,bulletSpeed:6.2,range:99,color:13215487}],"frost-lich":[{id:"nova",name:"서리 폭발",shape:"circle",radius:5.2,windup:1.15,active:.32,recover:.7,cd:4.4,dmgMul:1.25,effect:"nova",range:99,color:9430783},{id:"spears",name:"빙창 세례",shape:"multi",radius:2,windup:.9,active:.38,recover:.6,cd:3.9,dmgMul:1.25,effect:"eruption",strikes:4,range:14,color:8050943},{id:"blink",name:"순간이동 참격",shape:"cone",arc:1.5,radius:4.2,windup:.8,active:.3,recover:.55,cd:6.2,dmgMul:1.15,effect:"blink",range:99,color:10938623}]};function JM(i){return Iu[i]||Iu["goblin-king"]}const cf=[{id:"atk",icon:"⚔️",title:"예리한 발톱",desc:"공격력 +22%",max:8,tier:"atk"},{id:"aspd",icon:"💨",title:"폭풍의 날갯짓",desc:"공격속도 +15%",max:8,tier:"speed"},{id:"proj",icon:"🎯",title:"분열하는 숨결",desc:"기본 공격 투사체 +1",max:4,tier:"atk"},{id:"move",icon:"👣",title:"가벼운 발놀림",desc:"이동속도 +12%",max:5,tier:"speed"},{id:"crit",icon:"💥",title:"치명적인 일격",desc:"치명타 확률 +7%",max:5,tier:"crit"},{id:"magnet",icon:"🧲",title:"탐욕의 자석",desc:"경험치 획득 범위 +35%",max:4,tier:"util"},{id:"skill",icon:"✨",title:"속성 각성",desc:"속성 스킬 피해 +25%",max:6,tier:"skill"},{id:"skillSize",icon:"🌊",title:"확산하는 기운",desc:"속성 스킬 범위 +18%",max:4,tier:"skill"},{id:"maxhp",icon:"❤️",title:"굳건한 심장",desc:"최대 체력 +18% · 즉시 회복",max:6,tier:"hp"},{id:"regen",icon:"🌱",title:"재생하는 비늘",desc:"초당 체력 회복 +0.7%",max:4,tier:"hp"},{id:"pierce",icon:"➡️",title:"꿰뚫는 송곳니",desc:"기본 공격 관통 +1",max:3,tier:"atk"},{id:"cdr",icon:"⏱️",title:"가속하는 마나",desc:"속성 스킬 쿨타임 -8%",max:4,tier:"skill"},{id:"gold",icon:"💰",title:"황금의 눈",desc:"골드 +25% · 경험치 +10%",max:4,tier:"util"},{id:"evolve",icon:"🐲",title:"드래곤 각성",desc:"속성 스킬이 진화합니다 (1회)",max:1,minLevel:5,tier:"evolve"}],hf=Object.fromEntries(cf.map(i=>[i.id,i]));function QM(i,t,e=Math.random,n=3){const s=cf.filter(l=>!((i[l.id]||0)>=l.max||l.minLevel&&t<l.minLevel)),r=[],a=s.find(l=>l.id==="evolve");a&&(r.push(a),s.splice(s.indexOf(a),1));const o=s.slice();for(;r.length<n&&o.length;){const l=Math.floor(e()*o.length);r.push(o.splice(l,1)[0])}for(;r.length<n;)r.push(hf.gold);return r.slice(0,n)}function Du(i){return Math.round(10+Math.pow(i,1.42)*8)}const Nu=45,jM=76,t1=9.2,e1=15,Cs=.62,nl=.55,Rs=.62,Wn=.5,sn=Math.PI*2,ci=(i,t,e)=>i<t?t:i>e?e:i,pr=(i,t,e)=>i+(t-i)*e,Xn=(i,t,e,n)=>{const s=i-e,r=t-n;return s*s+r*r},Uu=340,Fu={fire:{speed:13,radius:.34,color:16742958,pierce:1,dmg:1,burn:1},ice:{speed:15,radius:.28,color:9430783,pierce:0,dmg:.72,spread:3,slow:.45},thunder:{speed:24,radius:.22,color:13215487,pierce:0,dmg:.85},forest:{speed:14,radius:.26,color:10933118,pierce:1,dmg:.9,homing:6},gold:{speed:9,radius:.5,color:16765788,pierce:2,dmg:1.5},diamond:{speed:27,radius:.2,color:14676991,pierce:2,dmg:1.05,crit:.15},white:{speed:19,radius:.26,color:16770754,pierce:0,dmg:.9,push:2.2},spotted:{speed:16,radius:.3,color:10483164,pierce:0,dmg:.9,bounces:3}};class n1{constructor(t,e,n={}){this.canvas=t,this.overlay=e,this.octx=e.getContext("2d"),this.dragon=n.dragon,this.meta=n.meta,this.sfx=n.sfx,this.perms=n.perms||(this.meta?this.meta.perms:{}),this.onLevelUp=n.onLevelUp||(()=>{}),this.onEnd=n.onEnd||(()=>{}),this.onHud=n.onHud||(()=>{}),this.onEvent=n.onEvent||(()=>{}),this.timeScale=1,this.ok=!1,this.raf=0,this.last=0,this.hudT=0,this.paused=!1,this.ended=!1,this.levelupOpen=!1,this.ready=!1,this.damageNumbers=[],this.pendingLevels=0,this.rng=r1(2654435769);try{this.renderer=new hM({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.setClearColor(1183786,1),this.renderer.outputColorSpace=pn,this.ok=!0}catch(o){this.ok=!1,this.glError=o;return}this.scene=new g0,this.scene.background=new Ot(1183786),this.scene.fog=new Sc(1183786,60,140),this.camera=new Ln(Nu,1,.1,200),this.camOffset=new U(0,13,10),this.camLook=new U,this.camShake=0;const s=new fm(12562687,1709360,1.45);this.scene.add(s),this.hemi=s;const r=new eu(16773344,1.85);r.position.set(9,18,7),this.scene.add(r),this.keyLight=r;const a=new eu(8019199,.9);a.position.set(-8,10,-10),this.scene.add(a),this.rimLight=a,this.stage=n.stage||wn(1),this.terrain=zM({renderer:this.renderer,scene:this.scene,rng:this.rng}),this.ground=this.terrain.floor,this.applyTheme(this.stage.theme),this.buildHero(),this.buildPools(),this.resetState(),this._boundResize=()=>this.resize(),window.addEventListener("resize",this._boundResize),this.resize(),this.ready=!0}applyTheme(t){var e,n,s;t&&(this.theme=t,this.scene.background&&this.scene.background.setHex(t.sky),this.scene.fog&&this.scene.fog.color.setHex(t.fog),this.hemi&&(this.hemi.color.setHex(t.hemiSky),this.hemi.groundColor.setHex(t.hemiGround)),this.keyLight&&this.keyLight.color.setHex(t.key),this.rimLight&&this.rimLight.color.setHex(t.rim),(e=this.renderer)==null||e.setClearColor(t.sky,1),(s=(n=this.terrain)==null?void 0:n.tint)==null||s.call(n,t))}setStage(t){return this.stage=t||this.stage||wn(1),this.applyTheme(this.stage.theme),this.stage}get boss(){return this.bosses.find(t=>t.alive)||this.bosses[0]||null}buildHero(){this.hero3d=fM(this.dragon,{scale:1.12*Cs}),this.scene.add(this.hero3d.group),this.hero={x:0,z:0,vx:0,vz:0,aim:0,invuln:0,hurtFlash:0};const t=new Y(new Li(.62,20),new oe({color:0,transparent:!0,opacity:.38,depthWrite:!1}));t.rotation.x=-Math.PI/2,t.position.y=.02,t.scale.setScalar(Cs),this.heroShadow=t,this.scene.add(t);const e=new Y(new dn(2.6,2.6),new oe({map:wr(),color:16777215,transparent:!0,opacity:.28,blending:xe,depthWrite:!1,toneMapped:!1}));e.rotation.x=-Math.PI/2,e.position.y=.03,this.heroGlow=e,this.scene.add(e);const n=new Y(new Xr(.86,1,56),new oe({color:16777215,transparent:!0,opacity:0,blending:xe,side:De,depthWrite:!1,toneMapped:!1}));n.rotation.x=-Math.PI/2,n.position.y=.04,this.auraRing=n,this.scene.add(n),this.shieldMesh=new Y(new ne(1.15,16,12),new oe({color:16765788,transparent:!0,opacity:0,blending:xe,depthWrite:!1,toneMapped:!1,side:De})),this.shieldMesh.position.y=1*Cs,this.shieldMesh.scale.setScalar(Cs),this.scene.add(this.shieldMesh)}buildPools(){this.enemyMeshes={};for(const[u,p]of Object.entries(Vi)){const v=new Ze(IM(u),RM(u),p.cap);v.instanceMatrix.setUsage(Sn),v.frustumCulled=!1,v.count=0;const m=new Float32Array(p.cap*3).fill(1);v.instanceColor=new hi(m,3),v.instanceColor.setUsage(Sn),this.scene.add(v),this.enemyMeshes[u]=v}const t=PM();this.slimeCoreMesh=new Ze(t.geometry,t.material,Vi.slime.cap),this.slimeCoreMesh.instanceMatrix.setUsage(Sn),this.slimeCoreMesh.frustumCulled=!1,this.slimeCoreMesh.count=0,this.scene.add(this.slimeCoreMesh);const e=LM();this.slimeFaceMesh=new Ze(e.geometry,e.material,Vi.slime.cap),this.slimeFaceMesh.instanceMatrix.setUsage(Sn),this.slimeFaceMesh.frustumCulled=!1,this.slimeFaceMesh.count=0,this.slimeFaceMesh.renderOrder=5,this.scene.add(this.slimeFaceMesh);const n=new oe({color:0,transparent:!0,opacity:.24,depthWrite:!1});this.shadowMesh=new Ze(new Li(.5,12),n,Uu+8),this.shadowMesh.instanceMatrix.setUsage(Sn),this.shadowMesh.frustumCulled=!1,this.shadowMesh.count=0,this.scene.add(this.shadowMesh);const s=new $s(1,1),r=new oe({color:16777215,transparent:!0,opacity:.95,blending:xe,depthWrite:!1,toneMapped:!1});this.projMesh=new Ze(s,r,180),this.projMesh.instanceMatrix.setUsage(Sn),this.projMesh.frustumCulled=!1,this.projMesh.count=0,this.projMesh.instanceColor=new hi(new Float32Array(540).fill(1),3),this.scene.add(this.projMesh);const a=new oe({map:Tr(),color:16777215,transparent:!0,opacity:.55,blending:xe,depthWrite:!1,toneMapped:!1,side:De});this.projGlow=new Ze(new dn(1,1),a,180),this.projGlow.instanceMatrix.setUsage(Sn),this.projGlow.frustumCulled=!1,this.projGlow.count=0,this.projGlow.instanceColor=new hi(new Float32Array(540).fill(1),3),this.projGlow.renderOrder=2,this.scene.add(this.projGlow),this.bulletMesh=new Ze(new $s(1,0),new oe({color:16777215,transparent:!0,opacity:.95,blending:xe,depthWrite:!1,toneMapped:!1}),180),this.bulletMesh.instanceMatrix.setUsage(Sn),this.bulletMesh.frustumCulled=!1,this.bulletMesh.count=0,this.bulletMesh.instanceColor=new hi(new Float32Array(540).fill(1),3),this.scene.add(this.bulletMesh),this.gemMesh=new Ze(new fi(1,1),new oe({color:16777215,transparent:!0,opacity:.95,blending:xe,depthWrite:!1,toneMapped:!1}),320),this.gemMesh.instanceMatrix.setUsage(Sn),this.gemMesh.frustumCulled=!1,this.gemMesh.count=0,this.gemMesh.instanceColor=new hi(new Float32Array(320*3).fill(1),3),this.scene.add(this.gemMesh),this.gemGlow=new Ze(new dn(1,1),new oe({map:Tr(),color:16777215,transparent:!0,opacity:.4,blending:xe,depthWrite:!1,toneMapped:!1,side:De}),320),this.gemGlow.instanceMatrix.setUsage(Sn),this.gemGlow.frustumCulled=!1,this.gemGlow.count=0,this.gemGlow.instanceColor=new hi(new Float32Array(320*3).fill(1),3),this.gemGlow.renderOrder=2,this.scene.add(this.gemGlow),this.trail=new Cu(this.scene,{count:380,texture:Tr(),size:1}),this.flare=new Cu(this.scene,{count:90,texture:BM(),size:1});const o=420,l=new Float32Array(o*3),c=new Float32Array(o*3);for(let u=0;u<o;u++)l[u*3+1]=-999;const h=new we;h.setAttribute("position",new ze(l,3)),h.setAttribute("color",new ze(c,3));const d=new no({size:.22,map:wr(),vertexColors:!0,transparent:!0,opacity:1,blending:xe,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1});this.points=new Ac(h,d),this.points.frustumCulled=!1,this.scene.add(this.points),this.particleGeo=h,this.particleMat=d,this.particles=Array.from({length:o},()=>({life:0,max:1,x:0,y:-999,z:0,vx:0,vy:0,vz:0,r:1,g:1,b:1,grav:0})),this.particleCursor=0,this.rings=new GM(this.scene,{slots:10}),this.boltGeo=new we;const f=64;this.boltPos=new Float32Array(f*3),this.boltGeo.setAttribute("position",new ze(this.boltPos,3)),this.bolts=new C0(this.boltGeo,new Ld({color:14205695,transparent:!0,opacity:0,blending:xe,depthWrite:!1,toneMapped:!1})),this.bolts.frustumCulled=!1,this.bolts.visible=!1,this.boltLife=0,this.scene.add(this.bolts),this.beams=new Ie,this.scene.add(this.beams);for(let u=0;u<10;u++){const p=new Y(new Ae(.12,.06,1),new oe({color:14676991,transparent:!0,opacity:0,blending:xe,depthWrite:!1,toneMapped:!1}));p.visible=!1,this.beams.add(p)}this.telegraph=new HM(this.scene,{slots:10}),this.bosses=[]}resetState(){var t;this.stage=this.stage||wn(1),this.stats=Ns(this.dragon,{perms:this.perms,run:{levels:{}}}),this.levels={},this.time=0,this.wave=1,this.kills=0,this.goldEarned=0,this.gemsEarned=0,this.level=1,this.xp=0,this.xpNeed=Du(1),this.hp=this.stats.maxHp,this.maxHp=this.stats.maxHp,this.shield=0,this.hasteT=0,this.hero.invuln=0,this.hero.hurtFlash=0,this.attackCd=.35,this.skillCd=1.2,this.spawnCd=.4,this.bossIndex=0,this.bossSpawned=0,this.bossesSpawned=0,this.dmgDone=0;for(const e of this.bosses||[])this.removeBossBody(e);this.bosses=[],this.strikes=[],(t=this.telegraph)==null||t.clear(),this.enemies=[],this.projectiles=[],this.bullets=[],this.gems=[],this.damageNumbers.length=0,this.pendingLevels=0,this.ended=!1,this.paused=!1,this.levelupOpen=!1,this.moveX=0,this.moveZ=0,this.attackPulse=0,this.keys=new Set,this.gameOverReason=null,this.startedAt=performance.now(),this.auraRing.material.color.setHex(parseInt(this.stats.elementMeta.color.slice(1),16)),this.lastHud=null}resize(){if(!this.ok)return;const t=this.canvas.getBoundingClientRect(),e=Math.max(1,Math.round(t.width||window.innerWidth)),n=Math.max(1,Math.round(t.height||window.innerHeight));this.renderer.setSize(e,n,!1),this.camera.aspect=e/n;const r=Math.max(t1,e1*this.camera.aspect)/(2*Math.tan(Nu*Math.PI/360)*this.camera.aspect),a=jM*Math.PI/180;this.camOffset.set(0,Math.sin(a)*r,Math.cos(a)*r),this.camera.updateProjectionMatrix();const o=Math.min(window.devicePixelRatio||1,2);this.overlay.width=Math.round(e*o),this.overlay.height=Math.round(n*o),this.overlay.style.width=`${e}px`,this.overlay.style.height=`${n}px`,this.vw=e,this.vh=n,this.odpr=o;const l=this.octx;if(l){const c=l.createRadialGradient(e/2,n*.46,Math.min(e,n)*.34,e/2,n*.5,Math.max(e,n)*.74);c.addColorStop(0,"rgba(4,2,12,0)"),c.addColorStop(.68,"rgba(4,2,12,0.18)"),c.addColorStop(1,"rgba(3,1,10,0.72)"),this._vignette=c}this.placeCamera()}placeCamera(){if(!this.ok)return;const t=this.hero||{x:0,z:0};this.camera.position.set(t.x+this.camOffset.x,this.camOffset.y,t.z+this.camOffset.z),this.camLook.set(t.x,0,t.z),this.camera.lookAt(this.camLook),this.camera.updateMatrixWorld()}viewBounds(t=0){const e=this.camera,n=e.position;let s=1/0,r=-1/0,a=1/0,o=-1/0;const l=new U;for(let c=0;c<9;c++){l.set(c%3-1,Math.floor(c/3)-1,.5).unproject(e);const h=l.y-n.y;if(h>-1e-4)continue;const d=-n.y/h,f=n.x+(l.x-n.x)*d,u=n.z+(l.z-n.z)*d;f<s&&(s=f),f>r&&(r=f),u<a&&(a=u),u>o&&(o=u)}return{minX:s-t,maxX:r+t,minZ:a-t,maxZ:o+t,cx:(s+r)/2,cz:(a+o)/2,w:r-s,h:o-a}}ndcOf(t,e,n){return new U(t,e,n).project(this.camera)}offscreenPoint(t=.8,e=2.2){const n=this.viewBounds(),s=Math.max(.001,n.maxX-n.minX),r=Math.max(.001,n.maxZ-n.minZ);let a=this.rng()*2*(s+r);const o=t+this.rng()*e;return a<s?{x:n.minX+a,z:n.minZ-o}:(a-=s,a<s?{x:n.minX+a,z:n.maxZ+o}:(a-=s,a<r?{x:n.maxX+o,z:n.minZ+a}:(a-=r,{x:n.minX-o,z:n.minZ+Math.min(a,r)})))}bindInput(){const t=this.canvas.parentElement||this.canvas;this.pointer={active:!1,id:null,ox:0,oy:0,x:0,y:0};const e=n=>{const s=this.canvas.getBoundingClientRect();return{x:n.clientX-s.left,y:n.clientY-s.top}};this._onDown=n=>{if(this.paused||this.ended)return;const s=e(n);if(this.pointer.active=!0,this.pointer.id=n.pointerId,this.pointer.ox=s.x,this.pointer.oy=s.y,this.pointer.x=s.x,this.pointer.y=s.y,t.setPointerCapture)try{t.setPointerCapture(n.pointerId)}catch{}this.onEvent&&this.onEvent("joystick")},this._onMove=n=>{if(!this.pointer.active)return;const s=e(n);this.pointer.x=s.x,this.pointer.y=s.y;const r=s.x-this.pointer.ox,a=s.y-this.pointer.oy,o=Math.hypot(r,a),l=8,c=62;if(o>l){const h=Math.min(1,(o-l)/(c-l));this.moveX=r/o*h,this.moveZ=a/o*h}else this.moveX=0,this.moveZ=0},this._onUp=n=>{this.pointer&&n.pointerId!==this.pointer.id||(this.pointer.active=!1,this.moveX=0,this.moveZ=0)},this._onKey=n=>{const s=n.key.toLowerCase();["arrowup","arrowdown","arrowleft","arrowright","w","a","s","d"].includes(s)&&(this.keys.add(s),n.preventDefault(),this.syncKeys())},this._onKeyUp=n=>{const s=n.key.toLowerCase();this.keys.delete(s)&&this.syncKeys()},t.addEventListener("pointerdown",this._onDown),t.addEventListener("pointermove",this._onMove),t.addEventListener("pointerup",this._onUp),t.addEventListener("pointercancel",this._onUp),window.addEventListener("keydown",this._onKey),window.addEventListener("keyup",this._onKeyUp),this._el=t}syncKeys(){const t=this.keys;let e=0,n=0;(t.has("a")||t.has("arrowleft"))&&(e-=1),(t.has("d")||t.has("arrowright"))&&(e+=1),(t.has("w")||t.has("arrowup"))&&(n-=1),(t.has("s")||t.has("arrowdown"))&&(n+=1);const s=Math.hypot(e,n)||1;e||n?(this.moveX=e/s,this.moveZ=n/s,this.keyboardActive=!0):this.keyboardActive&&(this.keyboardActive=!1,this.moveX=0,this.moveZ=0)}unbindInput(){const t=this._el;t&&(t.removeEventListener("pointerdown",this._onDown),t.removeEventListener("pointermove",this._onMove),t.removeEventListener("pointerup",this._onUp),t.removeEventListener("pointercancel",this._onUp),window.removeEventListener("keydown",this._onKey),window.removeEventListener("keyup",this._onKeyUp))}start(){var e,n;if(!this.ok)return;this.stop(),this.resetState(),this.bindInput(),(n=(e=this.renderer).compile)==null||n.call(e,this.scene,this.camera),this.last=performance.now(),this.running=!0;const t=s=>{if(!this.running)return;this.raf=requestAnimationFrame(t);const r=(s-this.last)/1e3;this.last=s;const a=Math.min(.05,r)*this.timeScale;!this.paused&&!this.ended&&this.update(a),this.render(a)};this.raf=requestAnimationFrame(t)}stop(){this.running=!1,cancelAnimationFrame(this.raf),this.unbindInput()}dispose(){var t,e,n,s,r,a;this.stop(),window.removeEventListener("resize",this._boundResize);for(const o of this.bosses||[])this.removeBossBody(o);this.bosses=[],(e=(t=this.telegraph)==null?void 0:t.dispose)==null||e.call(t),this.hero3d&&this.hero3d.dispose(),(n=this.terrain)==null||n.dispose(),(r=(s=this.rings)==null?void 0:s.dispose)==null||r.call(s),(a=this.scene)==null||a.traverse(o=>{o.geometry&&o.geometry.dispose(),o.material&&(Array.isArray(o.material)?o.material:[o.material]).forEach(c=>c.dispose())}),this.renderer&&this.renderer.dispose(),DM()}update(t){this.time+=t;const e=this.stage||(this.stage=wn(1)),n=e.duration/Math.max(1,e.waveCount);this.wave=Math.min(e.waveCount,Math.floor(this.time/n)+1);const s=this.stats.speed*(this.hasteT>0?1.55:1),r=Math.hypot(this.moveX,this.moveZ);if(r>.02){const u=this.moveX/Math.max(1,r),p=this.moveZ/Math.max(1,r);this.hero.x+=u*s*t*Math.min(1,r),this.hero.z+=p*s*t*Math.min(1,r),this.hero.aim=Math.atan2(u,p)}const a=55;this.hero.x=ci(this.hero.x,-a,a),this.hero.z=ci(this.hero.z,-a,a),this.hasteT>0&&(this.hasteT-=t),this.hero.invuln>0&&(this.hero.invuln-=t),this.hero.hurtFlash>0&&(this.hero.hurtFlash-=t);const o=this.stats.regen+(this.stats.element==="forest"?this.stats.skill.regen:0);o>0&&this.hp>0&&(this.hp=Math.min(this.maxHp,this.hp+this.maxHp*o*t));const l=this.nearestEnemy(this.hero.x,this.hero.z,13);l&&(this.hero.aim=Math.atan2(l.x-this.hero.x,l.z-this.hero.z)),this.attackCd-=t;const c=this.stats.aspd*(this.hasteT>0?1.35:1);this.attackCd<=0&&l&&(this.fireBasic(l),this.attackCd=1/Math.max(.15,c)),this.skillCd-=t,this.skillCd<=0&&(this.castSkill(),this.skillCd=Math.max(.5,this.stats.skill.cd*this.stats.skillCd));const h=this.bosses.some(u=>u.alive);if(this.time<e.duration||h){this.spawnCd-=t;const u=Math.min(1,this.time/e.duration);let p=ci(e.spawnInterval*(1-u*.4),.12,.7);this.time>e.duration&&(p*=2.2),this.spawnCd<=0&&(this.spawnWave(),this.spawnCd=p)}for(;this.bossIndex<e.bossTimes.length&&this.time>=e.bossTimes[this.bossIndex];)this.spawnBoss(e.bossPlan[this.bossIndex].kind),this.bossIndex++;this.updateEnemies(t),this.updateProjectiles(t),this.updateBullets(t),this.updateGems(t),this.updateParticles(t),this.updateRings(t),this.updateBosses(t),this.updateStrikes(t),this.telegraph.update(t),this.hero3d.group.position.set(this.hero.x,0,this.hero.z),this.heroShadow.position.set(this.hero.x,.02,this.hero.z),this.heroGlow.position.set(this.hero.x,.03,this.hero.z),this.heroGlow.material.color.setHex(parseInt(this.stats.elementMeta.color.slice(1),16));const d=Math.min(1,Math.hypot(this.moveX,this.moveZ));if(this.hero3d.update(t,{moving:d,aim:this.hero.aim,attack:this.attackPulse>0,hurt:this.hero.hurtFlash>0?1:0,haste:this.hasteT>0?1:0}),this.attackPulse>0&&(this.attackPulse-=t*4),this.stats.element,["aura","blizzard","spores"].includes(this.stats.skill.kind)){const u=Math.max(1.2,this.stats.skill.radius*this.stats.skillRadius);this.auraRing.position.set(this.hero.x,.04,this.hero.z),this.auraRing.scale.setScalar(u),this.auraRing.material.opacity=.16+Math.sin(this.time*4)*.05}else this.auraRing.material.opacity=0;if(this.shieldMesh.position.set(this.hero.x,1*Cs,this.hero.z),this.shieldMesh.material.opacity=this.shield>0?.16+Math.sin(this.time*6)*.05:0,this.shieldMesh.material.color.setHex(parseInt(this.stats.elementMeta.color.slice(1),16)),this.hudT+=t,this.hudT>.08){this.hudT=0;const u=this.hudState(),p=`${Math.round(u.hp)}|${u.level}|${u.kills}|${u.gold}|${u.gems}|${u.wave}|${Math.floor(u.time)}|${u.bosses.map(v=>`${v.kind}:${v.hpPct.toFixed(2)}`).join(",")}`;p!==this.lastHud&&(this.lastHud=p,this.onHud(u))}this.hp<=0&&!this.ended&&this.finish(!1,"hp"),this.checkStageClear()}nearestEnemy(t,e,n=999){let s=null,r=n*n;for(const a of this.enemies){if(!a.active)continue;const o=Xn(t,e,a.x,a.z);o<r&&(r=o,s=a)}for(const a of this.bosses){if(!a.alive)continue;const o=Xn(t,e,a.x,a.z);o>n*n||(o<r*6.25||o<12.25)&&(r=o,s=a)}return s}fireBasic(t){var c,h;const e=this.stats.element,n=Fu[e]||Fu.white,s=(n.spread||1)+Math.max(0,this.stats.projectiles-1),r=Math.atan2(t.x-this.hero.x,t.z-this.hero.z),a=this.stats.crit+(n.crit||0);for(let d=0;d<s;d++){const f=s>1?(d-(s-1)/2)*.14:0,u=r+f,p=this.rng()<a;let v=this.stats.atk*(n.dmg||1)*(.9+this.rng()*.2);p&&(v*=this.stats.critMul),this.projectiles.push({x:this.hero.x+Math.sin(u)*.6,z:this.hero.z+Math.cos(u)*.6,y:1.15,vx:Math.sin(u)*n.speed,vz:Math.cos(u)*n.speed,life:1.35,r:n.radius,dmg:v,crit:p,pierce:(n.pierce||0)+this.stats.pierce,hits:new Set,kind:e,color:n.color,burn:n.burn,slow:n.slow,push:n.push,homing:n.homing,bounces:n.bounces,trailT:0})}this.attackPulse=1;const o=this.hero.x+Math.sin(r)*.55,l=this.hero.z+Math.cos(r)*.55;this.flare.emit(o,1.1,l,.55,n.color,.15,1),this.trail.emit(o,1.1,l,.5,n.color,.18),(h=(c=this.sfx)==null?void 0:c.shoot)==null||h.call(c,e)}castSkill(){var c,h,d,f;const t=this.stats.skill,e=this.stats.skillMult*(this.stats.evolved?1.8:1),n=t.radius*this.stats.skillRadius*(this.stats.evolved?1.25:1),s=this.stats.atk,r=this.stats.element,a=parseInt(this.stats.elementMeta.color.slice(1),16),o=this.hero.x,l=this.hero.z;switch((h=(c=this.sfx)==null?void 0:c.skill)==null||h.call(c,r),t.kind){case"aura":{this.spawnRing(o,l,a,.4,n,.45);const u=s*t.mult*e;this.damageArea(o,l,n,u,{burn:1.2}),this.burst(o,l,.6,a,8);break}case"blizzard":{this.spawnRing(o,l,9430783,.6,n,1.6);const u=s*t.mult*e;this.damageArea(o,l,n,u,{slow:t.slow}),this.burst(o,l,1,9430783,12);break}case"chain":{let u={x:o,z:l};const p=new Set;let v=this.nearestEnemy(o,l,n);const m=[];for(let g=0;g<t.jumps&&v;g++){const x=s*t.mult*e*Math.pow(.85,g);this.hitEnemy(v,x,{crit:!1,element:r}),m.push([u.x,1.1,u.z],[v.x,1,v.z]),p.add(v),u={x:v.x,z:v.z},v=this.nearestEnemyExcluding(v.x,v.z,n,p)}m.length&&this.drawBolts(m,.28);break}case"spores":{this.spawnRing(o,l,10933118,.5,n,.9);const u=s*t.mult*e;this.damageArea(o,l,n,u,{poison:2}),this.burst(o,l,.8,10933118,7);break}case"shield":{const u=this.maxHp*(t.shield*(this.stats.evolved?1.6:1));this.shield=Math.min(this.maxHp*.8,this.shield+u),this.spawnRing(o,l,16765788,.5,n,.8),this.damageArea(o,l,n,s*t.mult*e,{push:2.5}),this.burst(o,l,1,16765788,10);break}case"starburst":{const u=t.rays;for(let p=0;p<u;p++){const v=p/u*sn+this.time;this.spawnBeam(o,l,v,n,.45),this.damageRay(o,l,v,n,.55,s*t.mult*e)}(f=(d=this.sfx)==null?void 0:d.zap)==null||f.call(d);break}case"shockwave":{this.spawnRing(o,l,16770754,.3,n,.6),this.damageArea(o,l,n,s*t.mult*e,{push:t.push*(this.stats.evolved?1.6:1)}),this.burst(o,l,.5,16770754,14);break}case"haste":{this.hasteT=2.5*(this.stats.evolved?1.6:1),this.spawnRing(o,l,10483164,.3,n*1.3,.5),this.damageArea(o,l,n,s*t.mult*e,{}),this.burst(o,l,.7,10483164,10);break}}}damageArea(t,e,n,s,r={}){const a=n*n;for(const o of this.enemies)o.active&&Xn(t,e,o.x,o.z)<=a&&(this.hitEnemy(o,s,{element:this.stats.element}),r.slow&&(o.slowT=Math.max(o.slowT,1.6)),r.burn&&(o.burnT=Math.max(o.burnT,r.burn)),r.poison&&(o.poisonT=Math.max(o.poisonT,r.poison)),r.push&&this.pushEnemy(o,t,e,r.push));for(const o of this.bosses)o.alive&&Xn(t,e,o.x,o.z)<=(n+o.radius)**2&&(this.hitEnemy(o,s,{element:this.stats.element}),r.slow&&(o.slowT=Math.max(o.slowT,1.6)),r.burn&&(o.burnT=Math.max(o.burnT,r.burn)),r.poison&&(o.poisonT=Math.max(o.poisonT,r.poison)))}damageRay(t,e,n,s,r,a){const o=Math.sin(n),l=Math.cos(n);for(const c of this.enemies){if(!c.active)continue;const h=c.x-t,d=c.z-e,f=h*o+d*l;if(f<0||f>s)continue;Math.abs(h*l-d*o)<r+c.radius&&this.hitEnemy(c,a,{element:this.stats.element})}for(const c of this.bosses){if(!c.alive)continue;const h=c.x-t,d=c.z-e,f=h*o+d*l;f>0&&f<s&&Math.abs(h*l-d*o)<r+c.radius&&this.hitEnemy(c,a,{element:this.stats.element})}}pushEnemy(t,e,n,s){const r=t.x-e,a=t.z-n,o=Math.hypot(r,a)||1;t.kx=r/o*s,t.kz=a/o*s}hitEnemy(t,e,n={}){var l;if(!t||t.dead)return;const s=t.armor||0;s>0&&(e*=1-s),t.hp-=e,t.flash=.12,t.flashEl=n.element||this.stats.element,this.dmgDone+=e;const r=!!n.crit||e>this.stats.atk*1.6,a=(t.fly?1.6:1)+(t.height||0)*.5;this.addDamageNumber(t.x,a,t.z,Math.round(e),r,t.flashEl),this.rng()<.5&&this.spark(t.x,a,t.z,n.element,r?6:3);const o=((l=Nn[t.flashEl])==null?void 0:l.color)||"#ffffff";r?(this.flare.emit(t.x,a,t.z,.8,o,.3,1),this.flare.emit(t.x,a,t.z,.5,16777215,.16,1)):this.rng()<.35&&this.flare.emit(t.x,a,t.z,.42,o,.18,1),t.hp<=0&&this.killEnemy(t)}killEnemy(t){var o,l;if(t.dead)return;t.dead=!0,t.active=!1,this.kills++;const e=t.type?Vi[t.type]:Au[t.kind],n=Math.round((e.gold||0)*this.stats.goldMul);this.goldEarned+=n;const s=t.boss?16747054:t.elite?9425151:12298495;this.burst(t.x,t.z,t.boss?2.4:t.elite?1.4:.9,s,t.boss?46:t.elite?16:8),this.flare.emit(t.x,t.fly?1.5:.9,t.z,t.boss?2.6:.8,s,t.boss?.6:.26,1),(t.boss||t.elite)&&(this.spawnRing(t.x,t.z,s,t.boss?.7:.45,t.boss?6:2.2,.5),this.trail.emit(t.x,.6,t.z,t.boss?3.4:1.4,s,.5));const r=e.xp||1,a=t.boss?8:t.elite?2:1;for(let c=0;c<a;c++){const h=this.rng()*sn,d=t.boss?1.8+this.rng()*2:.2+this.rng()*.5;this.gems.push({x:t.x+Math.cos(h)*d,z:t.z+Math.sin(h)*d,y:.4,vx:0,vz:0,value:Math.max(1,Math.round(r/a)),t:this.rng()*6})}if(t.boss?this.gemsEarned+=12:t.elite?this.gemsEarned+=2:this.rng()<.03&&(this.gemsEarned+=1),t.boss){this.onEvent("bossKilled",{name:t.name,kind:t.kind}),this.removeBossBody(t);const c=this.bosses.indexOf(t);c>=0&&this.bosses.splice(c,1),this.checkStageClear()}(l=(o=this.sfx)==null?void 0:o.kill)==null||l.call(o)}removeBossBody(t){!t||!t.group||(this.scene.remove(t.group),t.group.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(n=>n.dispose())}),t.group=null)}checkStageClear(){if(this.ended)return!1;const t=this.stage;return!t||this.bossIndex<t.bossTimes.length||this.bosses.some(e=>e.alive)?!1:(this.finish(!0,"victory"),!0)}spawnWave(){const t=this.stage;if(!t)return;const e=t.pool,n=e.reduce((r,a)=>r+a[1],0),s=t.batch+(this.rng()<.4?1:0);for(let r=0;r<s;r++){let a=this.rng()*n,o=e[0][0];for(const[l,c]of e)if(a-=c,a<0){o=l;break}this.spawnEnemy(o)}}spawnEnemy(t,e={}){const n=Vi[t];if(!n)return null;const s=this.stage,r=s?s.maxEnemies:Uu,a=this.enemies.reduce((p,v)=>p+(v.active?1:0),0)+this.bosses.length;if(e.x===void 0&&a>=r)return null;const o=s?s.hpMul:1,l=s?s.dmgMul:1,c=s?s.speedMul:1,h=s?Math.min(1,this.time/s.duration):0;let d;e.x!==void 0?d={x:e.x,z:e.z}:(this.placeCamera(),d=this.offscreenPoint(.9,2.4));const f=this.enemies.find(p=>!p.active),u=f||{};return u.active=!0,u.dead=!1,u.type=t,u.elite=!!n.elite,u.boss=!1,u.fly=!!n.fly,u.x=d.x,u.z=d.z,u.y=n.y||0,u.hp=n.hp*o*(1+h*.8)*(n.elite?1+this.time/120:1),u.maxHp=u.hp,u.speed=n.speed*c,u.dmg=n.dmg*l,u.radius=n.radius*nl,u.armor=n.armor||0,u.ranged=n.ranged?{...n.ranged,dmg:n.ranged.dmg*l}:null,u.fireCd=n.ranged?.7+this.rng()*n.ranged.cd:0,u.flash=0,u.slowT=0,u.burnT=0,u.poisonT=0,u.kx=0,u.kz=0,u.bob=this.rng()*sn,u.height=0,u.scale=(n.elite?1.25:.92)+this.rng()*.12,f||this.enemies.push(u),u}spawnBoss(t,e={},n){var p,v;const s=Au[t];if(!s)return null;typeof e=="number"&&(e={x:e,z:n!=null?n:0});const r=CM(t);let a;e.x!==void 0?a={x:e.x,z:e.z}:(this.placeCamera(),a=this.offscreenPoint(2.5,3.5));const o=s.flyH||0;r.scale.setScalar(Rs),r.position.set(a.x,o,a.z),this.scene.add(r);const l=this.stage,c=l?Math.min(1,this.time/l.duration):0,h=l?l.bossPlan.length:1,d=1/(1+.3*Math.max(0,h-1)),f=48*s.hpMul*(l?l.bossHpMul:1)*(1+c*.35)*d,u={boss:!0,kind:t,type:null,group:r,parts:r.userData.parts||{},x:a.x,z:a.z,homeY:o,hp:f,maxHp:f,speed:1.25*(s.fly?1.15:1),dmg:s.dmg*(l?l.bossDmgMul:1),radius:s.radius*Rs,height:s.height*Rs,flash:0,slowT:0,burnT:0,poisonT:0,dotT:0,kx:0,kz:0,alive:!0,dead:!1,name:s.name,fly:!!s.fly,facing:0,state:"walk",t:0,animP:0,pose:0,atkCd:1.5+this.rng()*1.2,cds:{},lastMoveId:null,move:null,tx:a.x,tz:a.z,dashing:null,spiraling:null,touchCd:0,bob:this.rng()*sn,telegraph:null};return this.bosses.push(u),this.bossesSpawned=(this.bossesSpawned||0)+1,this.onEvent("bossSpawn",{name:s.name,kind:t}),(v=(p=this.sfx)==null?void 0:p.boss)==null||v.call(p),u}updateEnemies(t){const e=this.hero.x,n=this.hero.z,s={};for(const c of this.enemies){if(!c.active)continue;s[c.type]=(s[c.type]||0)+1;const h=e-c.x,d=n-c.z,f=Math.hypot(h,d)||1;let u=c.speed;if(c.slowT>0&&(c.slowT-=t,u*=.5),c.poisonT>0||c.burnT>0){const m=c.burnT>0?"fire":"forest";if(c.poisonT=Math.max(0,c.poisonT-t),c.burnT=Math.max(0,c.burnT-t),c.dotT=(c.dotT||0)+t,c.dotT>.4&&(c.dotT=0,this.hitEnemy(c,this.stats.atk*.16,{element:m}),c.dead))continue}const p=c.radius+Wn;let v=!1;c.ranged&&(c.fireCd-=t,f<=c.ranged.range&&f>p&&(v=!0,c.fireCd<=0&&this.hp>0&&this.hero.invuln<=0&&(c.fireCd=c.ranged.cd,this.fireEnemyBullet(c.x,c.z,Math.atan2(h,d),c.ranged.speed,c.ranged.dmg,c.ranged.color,c.ranged.r)))),v?this.hero.invuln<=0&&this.hp>0&&f<=p&&(this.damageHero(c.dmg),this.pushEnemy(c,e,n,4)):f>p?(c.x+=h/f*u*t,c.z+=d/f*u*t):this.hero.invuln<=0&&this.hp>0&&(this.damageHero(c.dmg),this.pushEnemy(c,e,n,4)),(c.kx||c.kz)&&(c.x+=c.kx*t,c.z+=c.kz*t,c.kx*=.86,c.kz*=.86,Math.abs(c.kx)<.02&&(c.kx=0),Math.abs(c.kz)<.02&&(c.kz=0));for(const m of this.bosses){if(!m.alive)continue;const g=m.radius+c.radius+.9,x=c.x-m.x,y=c.z-m.z,_=Math.hypot(x,y);if(_>.001&&_<g){const b=(g-_)*Math.min(.6,t*14);c.x+=x/_*b,c.z+=y/_*b}}c.bob+=t*(c.fly?9:4),c.height=c.fly?Math.sin(c.bob)*.12:0,c.flash>0&&(c.flash-=t)}const r=new Pe,a={};for(const c of Object.keys(this.enemyMeshes))a[c]=[];for(const c of this.enemies)!c.active||!a[c.type]||a[c.type].push(c);let o=0;const l=this.shadowMesh.instanceMatrix.count;for(const[c,h]of Object.entries(this.enemyMeshes)){const d=a[c].slice(0,Vi[c].cap);h.count=d.length,c==="slime"&&(this.slimeCoreMesh.count=Math.min(d.length,this.slimeCoreMesh.instanceMatrix.count),this.slimeFaceMesh.count=Math.min(d.length,this.slimeFaceMesh.instanceMatrix.count)),d.forEach((f,u)=>{const p=f.bob;let v=1,m=1,g=0,x=0;if(c==="slime"){const E=Math.sin(p*2);v=1+E*.15,m=1-E*.11,g=Math.max(0,E)*.06}else if(c==="bat"){const E=Math.sin(p);x=E*.3,v=1+Math.sin(p*2)*.05,g=E*.05}else if(c==="goblin"){const E=Math.sin(p);v=1+Math.abs(E)*.05,g=Math.abs(E)*.035,x=E*.07}else if(c==="skeleton"){const E=Math.sin(p);v=1+Math.abs(E)*.035,g=Math.abs(E)*.02,x=E*.05}else{const E=Math.sin(p*.5);v=1+E*.03,m=1-E*.02,x=E*.03}const y=f.fly?(.9+Math.sin(p)*.12)*nl:0;r.position.set(f.x,y+g,f.z),r.rotation.set(0,Math.atan2(this.hero.x-f.x,this.hero.z-f.z),x);const _=f.flash>0?1.1:1,b=f.scale*nl;if(r.scale.set(b*_*m,b/_*v,b*_*m),r.updateMatrix(),h.setMatrixAt(u,r.matrix),f.flash>0){const E=Math.min(1,f.flash/.12),M=i1(f.flashEl);h.instanceColor.setXYZ(u,1+(M.r*2.6-1)*E,1+(M.g*2.6-1)*E,1+(M.b*2.6-1)*E)}else{const E=f.elite?1.06:1;h.instanceColor.setXYZ(u,E,E,E)}c==="slime"&&u<this.slimeCoreMesh.count&&(r.position.set(f.x,y+g,f.z),r.rotation.set(0,Math.atan2(this.hero.x-f.x,this.hero.z-f.z),0),r.scale.set(b*.92*m,b*.92*v,b*.92*m),r.updateMatrix(),this.slimeCoreMesh.setMatrixAt(u,r.matrix),this.slimeFaceMesh.setMatrixAt(u,r.matrix)),o<l&&(r.position.set(f.x,.02,f.z),r.rotation.set(-Math.PI/2,0,0),r.scale.setScalar(f.radius*1.55*(f.fly?.65:1)),r.updateMatrix(),this.shadowMesh.setMatrixAt(o,r.matrix),o++)}),h.instanceMatrix.needsUpdate=!0,h.instanceColor&&(h.instanceColor.needsUpdate=!0),c==="slime"&&(this.slimeCoreMesh.count=d.length,this.slimeCoreMesh.instanceMatrix.needsUpdate=!0,this.slimeFaceMesh.count=d.length,this.slimeFaceMesh.instanceMatrix.needsUpdate=!0)}o<l&&(r.position.set(this.hero.x,.02,this.hero.z),r.rotation.set(-Math.PI/2,0,0),r.scale.setScalar(1.1*Cs),r.updateMatrix(),this.shadowMesh.setMatrixAt(o,r.matrix),o++);for(const c of this.bosses)!c.alive||o>=l||(r.position.set(c.x,.025,c.z),r.rotation.set(-Math.PI/2,0,0),r.scale.setScalar(c.radius*2.1),r.updateMatrix(),this.shadowMesh.setMatrixAt(o,r.matrix),o++);this.shadowMesh.count=o,this.shadowMesh.instanceMatrix.needsUpdate=!0}damageHero(t){var n,s;if(this.hero.invuln>0)return;let e=t;if(this.shield>0){const r=Math.min(this.shield,e);this.shield-=r,e-=r,this.burst(this.hero.x,this.hero.z,.8,16765788,6)}e>0&&(this.hp=Math.max(0,this.hp-e)),this.hero.invuln=.75,this.hero.hurtFlash=.4,this.camShake=Math.min(.5,this.camShake+.28),(s=(n=this.sfx)==null?void 0:n.hurt)==null||s.call(n)}updateProjectiles(t){const e=[];for(const a of this.projectiles)if(a.life-=t,!(a.life<=0)){if(a.homing){const o=this.nearestEnemy(a.x,a.z,9);if(o){const l=Math.atan2(o.x-a.x,o.z-a.z),c=Math.hypot(a.vx,a.vz),h=Math.atan2(a.vx,a.vz);let d=l-h;for(;d>Math.PI;)d-=sn;for(;d<-Math.PI;)d+=sn;const f=ci(d,-a.homing*t,a.homing*t),u=h+f;a.vx=Math.sin(u)*c,a.vz=Math.cos(u)*c}}a.x+=a.vx*t,a.z+=a.vz*t,a.trailT=(a.trailT||0)+t,a.trailT>.03&&(a.trailT=0,this.trail.emit(a.x,a.y,a.z,a.r*3.4,a.color,.2),this.rng()<.35&&this.spark(a.x,a.y,a.z,a.kind,1));for(const o of this.enemies){if(!o.active||a.hits.has(o))continue;const l=(o.radius+a.r)**2;if(Xn(a.x,a.z,o.x,o.z)<l){if(a.hits.add(o),this.hitEnemy(o,a.dmg,{crit:a.crit,element:a.kind}),a.burn&&(o.burnT=Math.max(o.burnT,2.2)),a.slow&&(o.slowT=Math.max(o.slowT,1.4)),a.push&&this.pushEnemy(o,a.x,a.z,a.push),a.bounces&&a.bounces>0){const c=this.nearestEnemyExcluding(a.x,a.z,8,a.hits);if(c){const h=Math.atan2(c.x-a.x,c.z-a.z),d=Math.hypot(a.vx,a.vz);a.vx=Math.sin(h)*d,a.vz=Math.cos(h)*d,a.bounces--,a.life=Math.max(a.life,.6),a.hits=new Set(a.hits);continue}}if(a.pierce>0)a.pierce--;else{a.life=0;break}}}if(!(a.life<=0)){for(const o of this.bosses)if(!(!o.alive||a.hits.has(o))&&Xn(a.x,a.z,o.x,o.z)<(o.radius+a.r)**2)if(a.hits.add(o),this.hitEnemy(o,a.dmg,{crit:a.crit,element:a.kind}),a.burn&&(o.burnT=Math.max(o.burnT,2.2)),a.slow&&(o.slowT=Math.max(o.slowT,1.4)),a.pierce>0)a.pierce--;else{a.life=0;break}a.life>0&&e.push(a)}}this.projectiles=e;const n=new Pe,s=this.camera.quaternion,r=Math.min(this.projectiles.length,180);this.projMesh.count=r,this.projGlow.count=r;for(let a=0;a<r;a++){const o=this.projectiles[a],l=1+Math.sin(this.time*22+a)*.12,c=il(o.color);n.position.set(o.x,o.y,o.z),n.rotation.set(0,Math.atan2(o.vx,o.vz),0),n.scale.set(o.r*.85*l,o.r*.85*l,o.r*2.2*l),n.updateMatrix(),this.projMesh.setMatrixAt(a,n.matrix),this.projMesh.instanceColor.setXYZ(a,.85+c.r*.5,.85+c.g*.5,.85+c.b*.5),n.position.set(o.x,o.y,o.z),n.quaternion.copy(s),n.scale.setScalar(o.r*4.2*l),n.updateMatrix(),this.projGlow.setMatrixAt(a,n.matrix),this.projGlow.instanceColor.setXYZ(a,c.r,c.g,c.b)}this.projMesh.instanceMatrix.needsUpdate=!0,this.projMesh.instanceColor.needsUpdate=!0,this.projGlow.instanceMatrix.needsUpdate=!0,this.projGlow.instanceColor.needsUpdate=!0}nearestEnemyExcluding(t,e,n,s){let r=null,a=n*n;for(const o of this.enemies){if(!o.active||s.has(o))continue;const l=Xn(t,e,o.x,o.z);l<a&&(a=l,r=o)}return r}updateBosses(t){for(const e of[...this.bosses])e.alive&&this.updateBoss(e,t)}updateBoss(t,e){t.flash=Math.max(0,t.flash-e),t.slowT>0&&(t.slowT-=e);const n=this.hero.x,s=this.hero.z,r=n-t.x,a=s-t.z,o=Math.hypot(r,a)||1;if(t.burnT>0||t.poisonT>0){const l=t.burnT>0?"fire":"forest";if(t.burnT=Math.max(0,t.burnT-e),t.poisonT=Math.max(0,t.poisonT-e),t.dotT=(t.dotT||0)+e,t.dotT>.4&&(t.dotT=0,this.hitEnemy(t,this.stats.atk*.16,{element:l}),!t.alive))return}if(t.state==="walk"){const l=t.fly?3:.2,c=t.radius+Wn+l;if(t.facing=Math.atan2(r,a),o>c){const h=t.speed*(t.slowT>0?.5:1);t.x+=r/o*h*e,t.z+=a/o*h*e}t.touchCd=Math.max(0,(t.touchCd||0)-e),o<t.radius+Wn+.3&&t.touchCd<=0&&this.hero.invuln<=0&&this.hp>0&&(this.damageHero(t.dmg*.55),t.touchCd=1.2),t.pose=0,t.atkCd-=e,t.atkCd<=0&&o<=14&&this.startBossMove(t,o)}else if(t.state==="windup"){t.t-=e;const l=t.move.windup>0?ci(1-t.t/t.move.windup,0,1):1;t.pose=-l,t.t<=0&&(t.state="strike",t.t=t.move.active,t.pose=1,this.strikeBossMove(t))}else t.state==="strike"?(t.t-=e,t.pose=1,t.dashing&&this.updateBossDash(t,e),t.spiraling&&this.updateBossSpiral(t,e),t.t<=0&&(t.state="recover",t.t=t.move.recover)):t.state==="recover"&&(t.t-=e,t.pose=ci(t.t/Math.max(.001,t.move.recover),0,1),t.t<=0&&(t.state="walk",t.pose=0,t.atkCd=.5+this.rng()*.5));(t.kx||t.kz)&&(t.x+=t.kx*e,t.z+=t.kz*e,t.kx*=.85,t.kz*=.85,Math.abs(t.kx)<.02&&(t.kx=0),Math.abs(t.kz)<.02&&(t.kz=0));for(const l of Object.keys(t.cds))t.cds[l]>0&&(t.cds[l]=Math.max(0,t.cds[l]-e));if(this.separateBossFromHero(t),t.group){const l=t.homeY+Math.sin(this.time*2+t.bob)*(t.fly?.16:.05);t.group.position.set(t.x,t.dashing&&t.dashing.arc?t.group.position.y:l,t.z),t.group.rotation.y=t.facing}this.applyBossPose(t)}separateBossFromHero(t){const e=t.radius+Wn+.2,n=t.x-this.hero.x,s=t.z-this.hero.z,r=Math.hypot(n,s);if(r>=e)return;const a=r>.001?n/r:Math.sin(t.facing||0),o=r>.001?s/r:Math.cos(t.facing||0);t.x=this.hero.x+a*e,t.z=this.hero.z+o*e}startBossMove(t,e,n=null){var l,c,h;const s=JM(t.kind),r=n?s.filter(d=>d.id===n):s.filter(d=>(t.cds[d.id]||0)<=0&&e<=d.range);if(!r.length){t.atkCd=.45;return}const a=r.find(d=>d.id!==t.lastMoveId)||r[0];t.move=a,t.lastMoveId=a.id,t.state="windup",t.t=a.windup,t.pose=0,t.facing=Math.atan2(this.hero.x-t.x,this.hero.z-t.z),t.tx=this.hero.x,t.tz=this.hero.z;const o=(l=a.color)!=null?l:16738876;if(a.shape==="circle"||a.shape==="cone"||a.shape==="line"){const d=a.shape==="cone"||a.shape==="line";t.telegraph=this.telegraph.spawn({shape:a.shape,x:d?t.x:t.tx,z:d?t.z:t.tz,angle:t.facing,radius:a.radius||2.5,arc:a.arc||sn,length:a.length||8,width:a.width||1.6,dur:a.windup,color:o})}this.onEvent("bossAttack",{name:t.name,move:a.name}),(h=(c=this.sfx)==null?void 0:c.boss)==null||h.call(c)}strikeBossMove(t){var r;const e=t.move;if(!e)return;const n=t.dmg*(e.dmgMul||1),s=(r=e.color)!=null?r:16738876;switch(t.telegraph&&t.telegraph.life>0&&(t.telegraph.life=Math.min(t.telegraph.life,.09)),e.effect){case"slam":this.bossStrikeCircle(t.tx,t.tz,e.radius,n,s);break;case"dualslam":this.bossStrikeCircle(t.x+Math.sin(t.facing)*1.7,t.z+Math.cos(t.facing)*1.7,e.radius*.8,n*.85,s),this.bossStrikeCircle(t.tx,t.tz,e.radius,n,s);break;case"leap":t.dashing={fromX:t.x,fromZ:t.z,toX:t.tx,toZ:t.tz,t:0,dur:e.active,radius:e.radius,dmg:n,color:s,arc:!0,hit:!1};{const a=t.tx-t.x,o=t.tz-t.z,l=Math.hypot(a,o);if(l>.01){const c=t.radius+Wn+.5;t.dashing.toX=t.tx-a/l*c,t.dashing.toZ=t.tz-o/l*c}}break;case"summon":{const a=e.minions||[["goblin",3]];for(const[o,l]of a)for(let c=0;c<l;c++){const h=this.rng()*sn,d=1.5+this.rng()*1.8,f=this.spawnEnemy(o,{x:t.x+Math.cos(h)*d,z:t.z+Math.sin(h)*d});f&&this.burst(f.x,f.z,.6,s,6)}this.spawnRing(t.x,t.z,s,.55,3,.6),this.burst(t.x,t.z,1.6,s,18);break}case"sweep":{this.bossConeHit(t,e.arc,e.radius,n),this.spawnRing(t.x,t.z,s,.4,e.radius,.6);for(let a=0;a<10;a++){const o=t.facing+(this.rng()-.5)*e.arc,l=e.radius*(.55+this.rng()*.45);this.burst(t.x+Math.sin(o)*l,t.z+Math.cos(o)*l,.8,s,3)}this.camShake=Math.min(.7,this.camShake+.22);break}case"dash":{t.dashing={fromX:t.x,fromZ:t.z,toX:t.x+Math.sin(t.facing)*e.length,toZ:t.z+Math.cos(t.facing)*e.length,t:0,dur:e.active,width:e.width,dmg:n,color:s,line:!0,hit:!1},this.trail.emit(t.x,1.2,t.z,2.4,s,.4);break}case"volley":{const a=e.shots||5,o=e.spread||.5;for(let l=0;l<a;l++){const c=t.facing+(a>1?(l-(a-1)/2)*(o/(a-1)):0);this.fireEnemyBullet(t.x+Math.sin(c)*.8,t.z+Math.cos(c)*.8,c,e.bulletSpeed||6,n,s,.26)}this.spawnRing(t.x,t.z,s,.35,2,.5);break}case"eruption":{const a=e.strikes||4;for(let o=0;o<a;o++){const l=o/a*sn+this.rng()*.6,c=o===0?0:1.4+this.rng()*2.4,h=this.hero.x+Math.sin(l)*c,d=this.hero.z+Math.cos(l)*c;this.spawnStrike(h,d,e.radius,n,s,.45+o*.16)}break}case"spiral":t.spiraling={t:0,dur:e.active,interval:e.active/Math.max(1,e.shots||12),acc:0,fired:0,shots:e.shots||12,dmg:n,speed:e.bulletSpeed||5.2,color:s};break;case"nova":{this.bossStrikeCircle(t.x,t.z,e.radius,n,s),this.spawnRing(t.x,t.z,16777215,.5,e.radius*.75,.5);break}case"spears":{const a=e.strikes||3;for(let o=0;o<a;o++){const l=t.facing+(o-(a-1)/2)*.7;this.spawnStrike(this.hero.x+Math.sin(l)*1.6,this.hero.z+Math.cos(l)*1.6,e.radius,n,s,.4+o*.18)}break}case"blink":{const a=t.x,o=t.z,l=Math.atan2(this.hero.x-t.x,this.hero.z-t.z)+(this.rng()<.5?1:-1)*1.9;t.x=ci(this.hero.x+Math.sin(l)*2.8,-55,55),t.z=ci(this.hero.z+Math.cos(l)*2.8,-55,55),t.facing=Math.atan2(this.hero.x-t.x,this.hero.z-t.z),this.spawnRing(a,o,s,.4,2.2,.5),this.spawnRing(t.x,t.z,s,.4,2.2,.5),this.burst(t.x,t.z,1.2,s,12),this.bossConeHit(t,e.arc,e.radius,n);break}}t.cds[e.id]=e.cd}updateBossDash(t,e){const n=t.dashing;n.t+=e;const s=Math.min(1,n.t/n.dur);t.x=pr(n.fromX,n.toX,s),t.z=pr(n.fromZ,n.toZ,s),n.arc&&t.group&&(t.group.position.y=t.homeY+Math.sin(s*Math.PI)*1.5),n.hit||(n.line?this.pointNearSegment(this.hero.x,this.hero.z,n.fromX,n.fromZ,n.toX,n.toZ)<n.width+Wn&&(n.hit=!0,this.damageHero(n.dmg)):Xn(t.x,t.z,this.hero.x,this.hero.z)<(n.radius+Wn)**2&&(n.hit=!0,this.damageHero(n.dmg))),s>=1&&(n.arc?this.bossStrikeCircle(t.x,t.z,n.radius,n.dmg*.8,n.color):n.line&&this.burst(t.x,t.z,1.4,n.color,12),t.dashing=null)}updateBossSpiral(t,e){const n=t.spiraling;for(n.t+=e,n.acc+=e;n.fired<n.shots&&n.acc>=n.interval;){n.acc-=n.interval;const s=n.fired*.85+this.rng()*.2;this.fireEnemyBullet(t.x+Math.sin(s)*.9,t.z+Math.cos(s)*.9,s,n.speed,n.dmg,n.color,.24),n.fired++}n.t>=n.dur&&(t.spiraling=null)}spawnStrike(t,e,n,s,r,a){this.strikes.push({x:t,z:e,radius:n,dmg:s,color:r,t:a,telegraph:this.telegraph.spawn({shape:"circle",x:t,z:e,radius:n,dur:a,color:r})})}updateStrikes(t){if(!this.strikes.length)return;const e=[];for(const n of this.strikes)n.t-=t,n.t<=0?this.bossStrikeCircle(n.x,n.z,n.radius,n.dmg,n.color):e.push(n);this.strikes=e}bossStrikeCircle(t,e,n,s,r){var a,o;this.hp>0&&Xn(t,e,this.hero.x,this.hero.z)<(n+Wn)**2&&this.damageHero(s),this.flare.emit(t,.9,e,n*1.7,16777215,.2,1),this.spawnRing(t,e,16777215,.24,n*1.02,.9),this.spawnRing(t,e,r,.5,n,.7),this.flare.emit(t,.7,e,n*.85,r,.3,1),this.burst(t,e,Math.min(2.2,.5+n*.4),r,Math.round(8+n*3)),this.camShake=Math.min(.9,this.camShake+.2+n*.03),(o=(a=this.sfx)==null?void 0:a.zap)==null||o.call(a)}bossConeHit(t,e,n,s){const r=this.hero.x-t.x,a=this.hero.z-t.z;if(Math.hypot(r,a)>n+Wn)return!1;let l=Math.atan2(r,a)-t.facing;for(;l>Math.PI;)l-=sn;for(;l<-Math.PI;)l+=sn;return Math.abs(l)>e/2+.1?!1:(this.damageHero(s),!0)}pointNearSegment(t,e,n,s,r,a){const o=r-n,l=a-s,c=o*o+l*l||1,h=ci(((t-n)*o+(e-s)*l)/c,0,1),d=n+o*h,f=s+l*h;return Math.hypot(t-d,e-f)}applyBossPose(t){const e=t.parts||{};if(!t.group)return;const n=this.time,s=t.pose||0,r=Math.max(0,-s),a=Math.max(0,s),o=t.fly?a*.05:a*.12;switch(t.group.scale.set(Rs*(1+a*.06),Rs*(1-o+r*.03),Rs*(1+a*.06)),t.kind){case"goblin-king":e.clubArm&&(e.clubArm.rotation.y=-1.3*r+1.25*a,e.clubArm.rotation.x=-.2-r*.45+a*.35),e.headClub&&(e.headClub.rotation.y=n*1.2),t.group.rotation.x=a*.16,t.group.position.y+=a*.02;break;case"bone-knight":e.swordArm&&(e.swordArm.rotation.y=-1.1*r+1.25*a,e.swordArm.rotation.x=r*.55+a*.25),t.group.rotation.x=a*.14;break;case"magma-golem":e.armL&&(e.armL.rotation.x=-.1-r*1.2+a*1.05),e.armR&&(e.armR.rotation.x=-.1-r*1.2+a*1.05),t.group.rotation.x=a*.1;break;case"storm-wyvern":e.wingL&&(e.wingL.rotation.z=.15+Math.sin(n*5.5)*.35-r*.5+a*.7,e.wingL.rotation.x=-r*.3),e.wingR&&(e.wingR.rotation.z=-.15-Math.sin(n*5.5)*.35+r*.5-a*.7,e.wingR.rotation.x=-r*.3),e.tail&&(e.tail.rotation.y=Math.sin(n*1.6)*.3),t.group.rotation.x=r*.35-a*.3;break;case"frost-lich":e.staffArm&&(e.staffArm.rotation.x=-.1-r*1+a*.85,e.staffArm.rotation.z=-r*.12),e.crown&&(e.crown.rotation.y=n*2.2),t.group.rotation.x=a*.08;break}e.aura&&(e.aura.rotation.z=n*.8,e.aura.scale.setScalar(1+Math.sin(n*3)*.07+a*.12)),e.ring&&(e.ring.rotation.z=n*.6),e.heart&&e.heart.scale.setScalar(1+Math.sin(n*4)*.08+a*.15),e.shards&&e.shards.forEach((l,c)=>{l.rotation.y=n*.7+c,l.rotation.x=Math.sin(n*.9+c)*.4,l.position.y=l.position.y||0}),e.pool&&(e.pool.material.opacity=.16+Math.sin(n*2.4)*.06+a*.1),t.telegraph&&t.state==="windup"&&t.telegraph.root.visible&&(t.telegraph.root.rotation.y=t.facing)}fireEnemyBullet(t,e,n,s,r,a,o=.22){if(this.bullets.length>170)return null;const l={x:t,z:e,vx:Math.sin(n)*s,vz:Math.cos(n)*s,life:2.9,dmg:r,r:o,color:a!=null?a:16731501,t:0};return this.bullets.push(l),this.flare.emit(t,.8,e,.45,l.color,.16,1),l}updateBullets(t){var r,a,o;const e=[];for(const l of this.bullets)l.life-=t,l.x+=l.vx*t,l.z+=l.vz*t,l.t=(l.t||0)+t,l.t>.05&&(l.t=0,this.trail.emit(l.x,.7,l.z,.7,(r=l.color)!=null?r:16731501,.22)),Xn(l.x,l.z,this.hero.x,this.hero.z)<(l.r+Wn)**2&&(this.damageHero(l.dmg),this.flare.emit(l.x,.6,l.z,.7,(a=l.color)!=null?a:16734842,.24,1),l.life=0),l.life>0&&e.push(l);this.bullets=e;const n=new Pe,s=Math.min(this.bullets.length,180);this.bulletMesh.count=s;for(let l=0;l<s;l++){const c=this.bullets[l];n.position.set(c.x,.72,c.z);const h=1+Math.sin(this.time*18+l)*.14;n.scale.setScalar(c.r*1.7*h),n.rotation.set(0,this.time*8+l,0),n.updateMatrix(),this.bulletMesh.setMatrixAt(l,n.matrix);const d=il((o=c.color)!=null?o:16731501);this.bulletMesh.instanceColor.setXYZ(l,d.r*1.6,d.g*1.6,d.b*1.6)}this.bulletMesh.instanceMatrix.needsUpdate=!0,this.bulletMesh.instanceColor.needsUpdate=!0}updateGems(t){var a,o;const e=this.stats.magnet,n=[],s=new Pe;let r=0;for(const l of this.gems){l.t+=t;const c=this.hero.x-l.x,h=this.hero.z-l.z,d=Math.hypot(c,h)||1;if(d<e){const f=6+(1-d/e)*26;l.x+=c/d*f*t,l.z+=h/d*f*t}if(d<.45){this.addXp(l.value),this.spark(l.x,.8,l.z,this.stats.element,2),(o=(a=this.sfx)==null?void 0:a.pickup)==null||o.call(a);continue}if(r<320){s.position.set(l.x,.34+Math.sin(l.t*4+l.x)*.06,l.z),s.rotation.set(0,l.t*2.4,0),s.scale.setScalar(l.value>=5?.17:l.value>=2?.13:.1),s.updateMatrix(),this.gemMesh.setMatrixAt(r,s.matrix);const f=l.value>=5?16765788:l.value>=2?9430783:10483164,u=il(f);this.gemMesh.instanceColor.setXYZ(r,u.r,u.g,u.b),s.position.set(l.x,.18,l.z),s.quaternion.copy(this.camera.quaternion),s.scale.setScalar(l.value>=5?1:.7),s.updateMatrix(),this.gemGlow.setMatrixAt(r,s.matrix),this.gemGlow.instanceColor.setXYZ(r,u.r,u.g,u.b),r++}l.t<90&&n.push(l)}this.gems=n,this.gemMesh.count=r,this.gemGlow.count=r,this.gemMesh.instanceMatrix.needsUpdate=!0,this.gemGlow.instanceMatrix.needsUpdate=!0,this.gemGlow.instanceColor.needsUpdate=!0,this.gemMesh.instanceColor&&(this.gemMesh.instanceColor.needsUpdate=!0)}addXp(t){for(this.xp+=t*this.stats.xpMul;this.xp>=this.xpNeed;)this.xp-=this.xpNeed,this.level++,this.xpNeed=Du(this.level),this.pendingLevels++;this.pendingLevels>0&&!this.levelupOpen&&this.openLevelUp()}openLevelUp(){var e,n;this.levelupOpen=!0,this.paused=!0,(n=(e=this.sfx)==null?void 0:e.levelup)==null||n.call(e);const t=QM(this.levels,this.level,this.rng,3);this.onLevelUp(t,this.level)}takeUpgrade(t){if(hf[t]){if(this.levels[t]=(this.levels[t]||0)+1,t==="maxhp"){const n=this.maxHp;this.stats=Ns(this.dragon,{perms:this.perms,run:{levels:this.levels}}),this.maxHp=this.stats.maxHp,this.hp=Math.min(this.maxHp,this.hp+(this.maxHp-n)+this.maxHp*.1)}else this.stats=Ns(this.dragon,{perms:this.perms,run:{levels:this.levels}}),this.maxHp=this.stats.maxHp;this.pendingLevels=Math.max(0,this.pendingLevels-1),this.levelupOpen=!1,this.pendingLevels>0?setTimeout(()=>{!this.levelupOpen&&!this.ended&&this.openLevelUp()},260):(this.paused=!1,this.last=performance.now())}}spark(t,e,n,s,r=1){var l;const a=typeof s=="string"&&((l=Nn[s])==null?void 0:l.color)||"#ffffff",o=new Ot(a);for(let c=0;c<r;c++){const h=this.particles[this.particleCursor];this.particleCursor=(this.particleCursor+1)%this.particles.length,h.x=t+(this.rng()-.5)*.3,h.y=e+(this.rng()-.5)*.3,h.z=n+(this.rng()-.5)*.3,h.vx=(this.rng()-.5)*3.2,h.vy=this.rng()*2.4+.4,h.vz=(this.rng()-.5)*3.2,h.life=.35+this.rng()*.3,h.max=h.life,h.r=o.r,h.g=o.g,h.b=o.b,h.grav=-5}}burst(t,e,n,s,r=10){const a=new Ot(s);for(let o=0;o<r;o++){const l=this.particles[this.particleCursor];this.particleCursor=(this.particleCursor+1)%this.particles.length;const c=this.rng()*sn,h=(1.5+this.rng()*5)*n;l.x=t,l.y=.5+this.rng()*.7,l.z=e,l.vx=Math.cos(c)*h,l.vy=1+this.rng()*3.5*n,l.vz=Math.sin(c)*h,l.life=.3+this.rng()*.45,l.max=l.life,l.r=a.r,l.g=a.g,l.b=a.b,l.grav=-7}}updateParticles(t){const e=this.particleGeo.attributes.position.array,n=this.particleGeo.attributes.color.array;for(let s=0;s<this.particles.length;s++){const r=this.particles[s];if(r.life>0){r.life-=t,r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t,r.vy+=r.grav*t;const a=Math.max(0,r.life/r.max);e[s*3]=r.x,e[s*3+1]=r.y,e[s*3+2]=r.z,n[s*3]=r.r*a,n[s*3+1]=r.g*a,n[s*3+2]=r.b*a,r.life<=0&&(e[s*3+1]=-999,n[s*3]=n[s*3+1]=n[s*3+2]=0)}}this.particleGeo.attributes.position.needsUpdate=!0,this.particleGeo.attributes.color.needsUpdate=!0}spawnRing(t,e,n,s,r,a=.4){this.rings.spawn(t,e,n,s,r,a)}updateRings(t){this.rings.update(t),this.boltLife>0&&(this.boltLife-=t,this.bolts.material.opacity=Math.max(0,this.boltLife/.28)*.9,this.boltLife<=0&&(this.bolts.visible=!1));for(const e of this.beams.children){if(!e.visible)continue;e.userData.life-=t;const n=Math.max(0,e.userData.life/e.userData.max);e.material.opacity=n*.9,e.scale.z=e.userData.len*(1-n*.3),e.userData.life<=0&&(e.visible=!1)}}drawBolts(t,e){let n=0;for(let s=0;s<t.length;s+=2){const r=t[s],a=t[s+1],o=4;let l=r[0],c=r[1],h=r[2];for(let d=1;d<=o;d++){const f=d/o,u=d===o?0:.35,p=pr(r[0],a[0],f)+(this.rng()-.5)*u,v=pr(r[1],a[1],f)+(this.rng()-.5)*u,m=pr(r[2],a[2],f)+(this.rng()-.5)*u;n+5<this.boltPos.length&&(this.boltPos[n++]=l,this.boltPos[n++]=c,this.boltPos[n++]=h,this.boltPos[n++]=p,this.boltPos[n++]=v,this.boltPos[n++]=m),l=p,c=v,h=m}}for(;n<this.boltPos.length;n++)this.boltPos[n]=0;this.boltGeo.attributes.position.needsUpdate=!0,this.bolts.visible=!0,this.bolts.material.opacity=.9,this.boltLife=e}spawnBeam(t,e,n,s,r){const a=this.beams.children.find(o=>!o.visible)||this.beams.children[0];a.visible=!0,a.position.set(t+Math.sin(n)*s*.5,1,e+Math.cos(n)*s*.5),a.rotation.set(0,n,0),a.scale.set(1,1,s),a.userData={life:r,max:r,len:s},a.material.color.setHex(parseInt(this.stats.elementMeta.color.slice(1),16)),a.material.opacity=.9}addDamageNumber(t,e,n,s,r,a){this.damageNumbers.length>40&&this.damageNumbers.shift(),this.damageNumbers.push({x:t+(this.rng()-.5)*.55,z:n+(this.rng()-.5)*.42,y:e,value:s,crit:r,el:a||this.stats.element,t:0,life:r?.95:.78,vx:(this.rng()-.5)*.7,vz:(this.rng()-.5)*.3})}revive(t=3){var e,n,s;if(!this.ok)return!1;this.ended=!1,this.paused=!1,this.levelupOpen=!1,this.gameOverReason=null,this.hp=this.maxHp,this.shield=0,this.hero.invuln=Math.max(this.hero.invuln||0,t),this.hero.hurtFlash=0,this.camShake=0,this.hasteT=Math.max(this.hasteT||0,1.2);for(const r of this.enemies)r.active&&this.pushEnemy(r,this.hero.x,this.hero.z,7);for(const r of this.bosses)r.alive&&this.pushEnemy(r,this.hero.x,this.hero.z,5);for(const r of this.bullets)r.life=0;return this.strikes=[],this.telegraph.clear(),this.burst(this.hero.x,this.hero.z,2.4,16765788,22),this.burst(this.hero.x,this.hero.z,1.2,10286847,14),this.last=performance.now(),(n=(e=this.sfx)==null?void 0:e.levelup)==null||n.call(e),(s=this.onHud)==null||s.call(this,this.hudState()),!0}finish(t,e){var s,r,a,o;if(this.ended)return;this.ended=!0,this.paused=!0,this.gameOverReason=e,this.telegraph.clear();const n={win:t,time:this.time,wave:this.wave,stage:this.stage?this.stage.n:1,stageName:this.stage?this.stage.name:"",waveCount:this.stage?this.stage.waveCount:1,kills:this.kills,level:this.level,gold:this.goldEarned,gems:this.gemsEarned,dragon:this.dragon,element:this.stats.element,reason:e};t?(r=(s=this.sfx)==null?void 0:s.victory)==null||r.call(s):(o=(a=this.sfx)==null?void 0:a.defeat)==null||o.call(a),this.onEnd(n)}hudState(){const t=this.bosses.filter(e=>e.alive).map(e=>({kind:e.kind,name:e.name,hp:Math.max(0,e.hp),maxHp:e.maxHp,hpPct:Math.max(0,e.hp/e.maxHp),dist:Math.hypot(e.x-this.hero.x,e.z-this.hero.z),state:e.state})).sort((e,n)=>e.dist-n.dist);return{hp:this.hp,maxHp:this.maxHp,shield:this.shield,xp:this.xp,xpNeed:this.xpNeed,level:this.level,time:this.time,wave:this.wave,stage:this.stage?this.stage.n:1,stageName:this.stage?this.stage.name:"",stageDuration:this.stage?this.stage.duration:0,kills:this.kills,gold:this.goldEarned,gems:this.gemsEarned,enemies:this.enemies.filter(e=>e.active).length,projectiles:this.projectiles.length,gemsOnGround:this.gems.length,bosses:t,bossName:t[0]?t[0].name:null,bossHpPct:t[0]?t[0].hpPct:0,haste:this.hasteT>0?this.hasteT:0,paused:this.paused}}render(t=.016){if(!this.ok)return;const e=this.camShake;if(e>0&&(this.camShake=Math.max(0,e-t*1.6)),this.placeCamera(),e>0){const n=(this.rng()-.5)*e*1,s=(this.rng()-.5)*e*1;this.camera.position.x+=n,this.camera.position.z+=s}this.trail.update(Math.min(t,.05),this.camera),this.flare.update(Math.min(t,.05),this.camera),this.terrain.update(Math.min(t,.05),this.camera),this.renderer.render(this.scene,this.camera),this.renderOverlay(t)}renderOverlay(t){const e=this.octx;if(!e)return;const n=this.odpr||1;e.setTransform(n,0,0,n,0,0),e.clearRect(0,0,this.vw,this.vh);const s=this.camera,r=new U;if(e.textAlign="center",e.textBaseline="middle",e.lineJoin="round",this._vignette&&(e.fillStyle=this._vignette,e.fillRect(0,0,this.vw,this.vh)),this.hero&&this.hero.hurtFlash>0){const a=Math.min(1,this.hero.hurtFlash/.4);e.fillStyle=`rgba(255,40,70,${.2*a})`,e.fillRect(0,0,this.vw,this.vh)}for(const a of this.damageNumbers){a.t+=t;const o=a.t/a.life;if(o>=1)continue;const l=Math.pow(o,.62)*1.35;if(r.set(a.x+a.vx*o,a.y+l,a.z).project(s),r.z>1)continue;const c=(r.x*.5+.5)*this.vw,h=(-r.y*.5+.5)*this.vh;if(!Number.isFinite(c)||!Number.isFinite(h))continue;const d=o<.62?1:1-(o-.62)/.38,f=a.crit?1+.9*Math.exp(-a.t*18):1+.45*Math.exp(-a.t*22),u=(a.crit?26:17)*f*(1-o*.2),p=Number.isFinite(u)&&u>4?u:16,v=Nn[a.el]||Nn.white,m=a.crit?"#ffd35c":(v==null?void 0:v.color)||"#ffffff",g=`${a.value}`;e.globalAlpha=d,e.font=`900 ${p.toFixed(1)}px 'Pretendard', system-ui, sans-serif`,e.lineWidth=Math.max(2.2,p*.18),e.strokeStyle="rgba(8,4,18,0.95)",e.strokeText(g,c,h),a.crit&&(e.lineWidth=Math.max(1.5,p*.11),e.strokeStyle="rgba(255,190,80,0.55)",e.strokeText(g,c,h));const x=e.createLinearGradient(c,h-p*.7,c,h+p*.45);if(x.addColorStop(0,"#ffffff"),x.addColorStop(.45,a.crit?"#ffeaa6":s1(m,.6)),x.addColorStop(1,m),e.fillStyle=x,e.fillText(g,c,h),a.crit&&o<.42){const y=.85*(1-o/.42),_=p*.72*f;e.strokeStyle=`rgba(255,214,92,${y})`,e.lineWidth=2.2;for(let b=0;b<4;b++){const E=b*Math.PI/2+a.t*3.2;e.beginPath(),e.moveTo(c+Math.cos(E)*_*.55,h+Math.sin(E)*_*.45),e.lineTo(c+Math.cos(E)*_,h+Math.sin(E)*_*.85),e.stroke()}}}if(e.globalAlpha=1,this.damageNumbers=this.damageNumbers.filter(a=>a.t<a.life),this.pointer&&this.pointer.active&&!this.ended){const{ox:a,oy:o,x:l,y:c}=this.pointer,h=l-a,d=c-o,f=Math.hypot(h,d),u=62,p=Math.min(1,f/u),v=u-34,m=f?a+h/f*v*p:a,g=f?o+d/f*v*p:o,x=this.stats.elementMeta.color;if(e.beginPath(),e.arc(a,o,u+6,0,sn),e.fillStyle="rgba(10,5,22,0.42)",e.fill(),e.beginPath(),e.arc(a,o,u,0,sn),e.strokeStyle="rgba(190,170,255,0.55)",e.lineWidth=2.5,e.stroke(),e.beginPath(),e.arc(a,o,u-10,0,sn),e.strokeStyle="rgba(150,120,255,0.16)",e.lineWidth=1.5,e.stroke(),p>.05){const _=Math.atan2(g-o,m-a);e.beginPath(),e.moveTo(a,o),e.arc(a,o,u-4,_-.28,_+.28),e.closePath(),e.fillStyle="rgba(190,160,255,0.16)",e.fill()}e.beginPath(),e.arc(m,g,27,0,sn);const y=e.createRadialGradient(m-6,g-8,2,m,g,27);y.addColorStop(0,"rgba(255,255,255,0.98)"),y.addColorStop(.45,"rgba(215,195,255,0.9)"),y.addColorStop(1,x),e.fillStyle=y,e.shadowColor=x,e.shadowBlur=18,e.fill(),e.shadowBlur=0,e.strokeStyle="rgba(255,255,255,0.75)",e.lineWidth=2,e.stroke()}}}const Qa=new Map;function il(i){let t=Qa.get(i);return t||(t=new Ot(i),Qa.set(i,t)),t}function i1(i){var n;const t=((n=Nn[i])==null?void 0:n.color)||"#ffffff";let e=Qa.get(t);return e||(e=new Ot(t),Qa.set(t,e)),e}const Ou=new Map;function s1(i,t){const e=`${i}|${t}`;let n=Ou.get(e);return n||(n=`#${new Ot(i).lerp(new Ot(16777215),t).getHexString()}`,Ou.set(e,n),n)}function r1(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const a1="modulepreload",o1=function(i,t){return new URL(i,t).href},ku={},uf=function(t,e,n){let s=Promise.resolve();if(e&&e.length>0){let c=function(h){return Promise.all(h.map(d=>Promise.resolve(d).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));s=c(e.map(h=>{if(h=o1(h,n),h in ku)return;ku[h]=!0;const d=h.endsWith(".css"),f=d?'[rel="stylesheet"]':"";if(n)for(let p=a.length-1;p>=0;p--){const v=a[p];if(v.href===h&&(!d||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${f}`))return;const u=document.createElement("link");if(u.rel=d?"stylesheet":a1,d||(u.as="script"),u.crossOrigin="",u.href=h,l&&u.setAttribute("nonce",l),document.head.appendChild(u),d)return new Promise((p,v)=>{u.addEventListener("load",p),u.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return t().catch(r)})},l1={VITE_AIT_REWARDED_AD_ID:"ait.v2.live.9690959050234026"},c1="ait-ad-test-rewarded-id",h1=4e3,u1=3e4,d1=import.meta&&l1||{},f1=String(d1.VITE_AIT_REWARDED_AD_ID||"").trim()||c1;function Bu(i){try{return!!(i&&typeof i.isSupported=="function"&&i.isSupported()===!0)}catch{return!1}}function p1(){try{return typeof window!="undefined"&&window.ReactNativeWebView!=null}catch{return!1}}class m1{constructor(t=f1){this.adGroupId=t,this.sdk=null,this.loadFn=null,this.showFn=null,this.supported=!1,this.loaded=!1,this.loading=!1,this.showing=!1,this.lastError=null,this.hooks={onStart:null,onEnd:null},this._inAd=!1,this._initPromise=null,this._cleanupLoad=null,this._loadWaiters=[]}init(t={}){return this.hooks={onStart:t.onStart||null,onEnd:t.onEnd||null},this._initPromise?this._initPromise:(this._initPromise=(async()=>{var e,n;if(!p1())return this.supported=!1,!1;try{this.sdk=await uf(()=>import("./dist-CXbuxBcb.js"),[],import.meta.url)}catch{this.sdk=null}return this.loadFn=((e=this.sdk)==null?void 0:e.loadFullScreenAd)||null,this.showFn=((n=this.sdk)==null?void 0:n.showFullScreenAd)||null,this.supported=Bu(this.loadFn)&&Bu(this.showFn),this.supported&&this.preload(),this.supported})(),this._initPromise)}ready(){return this._initPromise||this.init()}preload(){if(!(!this.supported||this.loading||this.loaded)){this.loading=!0;try{this._dropLoadListener(),this._cleanupLoad=this.loadFn({options:{adGroupId:this.adGroupId},onEvent:t=>{(t==null?void 0:t.type)==="loaded"&&(this.loaded=!0,this.loading=!1,this._flushLoadWaiters(!0))},onError:t=>{this.lastError=t,this.loading=!1,this.loaded=!1,this._flushLoadWaiters(!1)}})||null}catch(t){this.lastError=t,this.loading=!1,this.loaded=!1,this._flushLoadWaiters(!1)}}}async showRewarded(){return!this.supported&&(this._initPromise||await this.init(),!this.supported)?{status:"unsupported"}:this.showing?{status:"failed",reason:"busy"}:(this.loaded||(this.preload(),await this._waitForLoad(h1)),this.loaded?(this.showing=!0,new Promise(t=>{let e=!1,n=!1,s=null,r=0;const a=(o,l)=>{if(!e){e=!0,clearTimeout(r),this.showing=!1,this.loaded=!1;try{s==null||s()}catch{}this._notifyEnd(),this.preload(),t(l?{status:o,reason:l}:{status:o})}};this._notifyStart();try{s=this.showFn({options:{adGroupId:this.adGroupId},onEvent:o=>{switch(o==null?void 0:o.type){case"show":this._notifyStart();break;case"userEarnedReward":n=!0,clearTimeout(r),r=setTimeout(()=>a("rewarded","reward_timeout"),u1);break;case"dismissed":a(n?"rewarded":"dismissed");break;case"failedToShow":a("failed","failed_to_show");break;default:break}},onError:o=>{this.lastError=o,a("failed","error")}})||null}catch(o){this.lastError=o,a("failed","error")}})):{status:"failed",reason:"not_loaded"})}_notifyStart(){var t,e;if(!this._inAd){this._inAd=!0;try{(e=(t=this.hooks).onStart)==null||e.call(t)}catch{}}}_notifyEnd(){var t,e;if(this._inAd){this._inAd=!1;try{(e=(t=this.hooks).onEnd)==null||e.call(t)}catch{}}}_dropLoadListener(){var t;try{(t=this._cleanupLoad)==null||t.call(this)}catch{}this._cleanupLoad=null}_waitForLoad(t){return this.loaded?Promise.resolve(!0):new Promise(e=>{const n=r=>{clearTimeout(s),this._loadWaiters=this._loadWaiters.filter(a=>a!==n),e(r)},s=setTimeout(()=>n(!1),t);this._loadWaiters.push(n)})}_flushLoadWaiters(t){const e=this._loadWaiters;this._loadWaiters=[];for(const n of e)n(t)}}const Bn=new m1,g1=52;function x1(){try{return typeof window!="undefined"&&window.ReactNativeWebView!=null}catch{return!1}}function zu(i){if(!i)return;const t=document.documentElement,e=Number(i.top)||0,n=Number(i.bottom)||0,s=Number(i.left)||0,r=Number(i.right)||0;t.style.setProperty("--safe-t",`${e}px`),t.style.setProperty("--safe-b",`${n}px`),t.style.setProperty("--safe-l",`${s}px`),t.style.setProperty("--safe-r",`${r}px`)}async function v1(){var t,e;const i=document.documentElement;if(!x1())return i.style.setProperty("--capsule-top","0px"),!1;i.classList.add("in-toss"),i.style.setProperty("--capsule-top",`${g1}px`);try{const n=await uf(()=>import("./dist-CXbuxBcb.js"),[],import.meta.url),s=n.SafeArea||n.SafeAreaInsets;zu((t=s==null?void 0:s.get)==null?void 0:t.call(s)),(e=s==null?void 0:s.subscribe)==null||e.call(s,{onEvent:zu})}catch{}return!0}const Qs="./",ct=i=>document.querySelector(i),ao=i=>String(i).padStart(3,"0"),Ds=i=>new Promise(t=>setTimeout(t,i)),mn=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),oo=i=>{const t=Math.max(0,Math.floor(i));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},Ys=i=>{const t=Math.round(i);return t>=1e6?`${(t/1e6).toFixed(1)}M`:t>=1e4?`${Math.round(t/1e3)}K`:String(t)},St=new Zf,Me=new Of,L={app:ct("#app"),screens:ct("#screens"),tabbar:ct("#tabbar"),goldNum:ct("#goldNum"),gemNum:ct("#gemNum"),soundBtn:ct("#soundBtn"),heroCard:ct("#heroCard"),heroName:ct("#heroName"),heroSub:ct("#heroSub"),heroStats:ct("#heroStats"),skillName:ct("#skillName"),skillTag:ct("#skillTag"),skillDesc:ct("#skillDesc"),partBonus:ct("#partBonus"),bestTime:ct("#bestTime"),bestWave:ct("#bestWave"),bestKills:ct("#bestKills"),battleBtn:ct("#battleBtn"),ctaSub:ct("#ctaSub"),upList:ct("#upList"),upNote:ct("#upNote"),roulette:ct("#roulette"),track:ct("#track"),centerFrame:ct("#centerFrame"),hatchCue:ct("#hatchCue"),oddsLine:ct("#oddsLine"),pull1:ct("#pull1"),pull5:ct("#pull5"),adPull1:ct("#adPull1"),gachaHint:ct("#gachaHint"),recentStrip:ct("#recentStrip"),recentCount:ct("#recentCount"),dragonGrid:ct("#dragonGrid"),dragonEmpty:ct("#dragonEmpty"),dexSummary:ct("#dexSummary"),battle:ct("#battle"),arena:ct("#arena"),overlay:ct("#arena2d"),hpFill:ct("#hpFill"),hpText:ct("#hpText"),xpFill:ct("#xpFill"),lvNum:ct("#lvNum"),timer:ct("#timer"),waveChip:ct("#waveChip"),killChip:ct("#killChip"),runGold:ct("#runGold"),pauseBtn:ct("#pauseBtn"),bossGroup:ct("#bossGroup"),stageStrip:ct("#stageStrip"),stageTag:ct("#stageTag"),stageDesc:ct("#stageDesc"),joyHint:ct("#joyHint"),levelup:ct("#levelup"),luCards:ct("#luCards"),pauseMenu:ct("#pauseMenu"),pauseStats:ct("#pauseStats"),resumeBtn:ct("#resumeBtn"),quitBtn:ct("#quitBtn"),result:ct("#result"),resEyebrow:ct("#resEyebrow"),resTitle:ct("#resTitle"),resSub:ct("#resSub"),resTime:ct("#resTime"),resWave:ct("#resWave"),resKills:ct("#resKills"),resLevel:ct("#resLevel"),resGold:ct("#resGold"),resGem:ct("#resGem"),resNote:ct("#resNote"),againBtn:ct("#againBtn"),homeBtn:ct("#homeBtn"),reviveAdBtn:ct("#reviveAdBtn"),hatch:ct("#hatch"),hatchStage:ct("#hatchStage"),hatchStep:ct("#hatchStep"),hatchTitle:ct("#hatchTitle"),hatchSub:ct("#hatchSub"),hatchBtn:ct("#hatchBtn"),eggWrap:ct("#eggWrap"),hatchEggImg:ct("#hatchEggImg"),hatchClose:ct("#hatchClose"),revealWrap:ct("#revealWrap"),revealCard:ct("#revealCard"),nextHatch:ct("#nextHatch"),nextHatchSub:ct("#nextHatchSub"),equipNew:ct("#equipNew"),revealClose:ct("#revealClose"),detail:ct("#detail"),detailBox:ct("#detailBox"),toast:ct("#toast")};let ja="home",Cr=!1,sc=[],sl=!1,dt=null,qr=!1,lo=!1,pi=null,ks=!1,rc="";const Bs=new Bf({el:L.roulette,track:L.track,frame:L.centerFrame,onTick:i=>Me.tick(i)});function Gn(i,t=1800){L.toast.textContent=i,L.toast.classList.add("show"),clearTimeout(Gn._t),Gn._t=setTimeout(()=>L.toast.classList.remove("show"),t)}function Dn(){L.goldNum.textContent=Ys(St.gold),L.gemNum.textContent=Ys(St.gems)}function co(i){ja=i;for(const t of L.screens.querySelectorAll(".screen")){const e=t.dataset.screen===i;t.classList.toggle("is-on",e),t.hidden=!e,e&&(t.scrollTop=0)}for(const t of L.tabbar.querySelectorAll(".tab"))t.classList.toggle("is-on",t.dataset.tab===i);i==="home"&&mi(),i==="upgrade"&&Hr(),i==="dex"&&ji(),i==="gacha"&&(Bn.preload(),A1(),requestAnimationFrame(()=>{Bs._measure(),Bs.render(Bs.p)}),L.gachaHint.textContent=St.pending.length>0?`부화 대기 중인 알 ${St.pending.length}개 — [알 깨기]를 눌러 주세요!`:"전투에서 젬을 모아 전설의 드래곤을 노려보세요."),ho()}function Ic(i){return Nn[gi(i)]||Nn.white}async function _1(i,t){if(!i||!i.getContext)return;const e=gi(t);let n=null;try{n=await fp(t,Qs)}catch{n=null}i.isConnected&&np(i,{element:e,profile:n,seed:hc(`${t.id}:${e}`)})}function Dc(i){for(const t of i.querySelectorAll("img.dc-canvas[data-dragon]")){const e=St.findDragon(t.dataset.dragon);if(!e)continue;const n=t.parentElement?t.parentElement.clientWidth:320,s=t.parentElement?t.parentElement.querySelector("canvas.dc-aura"):null;_1(s,e);const r=Math.round(Math.min(560,Math.max(300,n*Math.min(2,window.devicePixelRatio||1))));dp(e,Qs,r).then(a=>{!a||!t.isConnected||(t.onload=()=>t.classList.add("ready"),t.src=a,t.complete&&t.naturalWidth&&t.classList.add("ready"))}).catch(()=>{})}}function M1(i){return`<img class="dc-canvas" data-dragon="${i.id}" alt="" draggable="false" decoding="async" />
    <canvas class="dc-aura" data-aura="${gi(i)}" aria-hidden="true"></canvas>`}function y1(i,t=["wings","body","eyes","horns","acc","bg"]){return t.map(e=>{const n=oc(i,Qs).find(r=>r.layer===e);if(!n)return"";const s=Ri[n.rarity].color;return`<li class="dc-trait" title="${mn(n.layerKo)} · ${mn(n.part.name)} (${Ri[n.rarity].label})">
        <span class="k">${mn(n.layerKo)}</span>
        <span class="v">${mn(n.part.name)}</span>
        <span class="dot" style="--c:${s}"></span>
      </li>`}).join("")}function Nc(i,{isNew:t=!1,showTraits:e=!0}={}){const n=lc(i),s=Ic(i),r=Zi[i.egg];return`<article class="dc" data-rarity="${i.rarity}" style="--rar:${n.color}">
    <div class="dc-art">
      ${M1(i)}
      ${t?'<span class="dc-ribbon">NEW</span>':""}
      <div class="dc-badges">
        <span class="dc-badge">${n.label}</span>
        <span class="dc-badge ghost">${s.icon} ${s.ko}</span>
      </div>
      <div class="dc-shine"></div>
    </div>
    <div class="dc-meta">
      <div>
        <h3 class="dc-name">${mn(Gs(i))}</h3>
        <p class="dc-origin">🥚 ${mn(r.name)} · 친화 ${Math.round((i.affinity||1)*100)}%</p>
      </div>
      <span class="dc-serial">#${ao(i.serial)}</span>
    </div>
    ${e?`<ul class="dc-traits">${y1(i)}</ul>`:""}
  </article>`}const S1=[["atk","ATK","공격력"],["spd","SPD","공격속도"],["hp","HP","체력"],["crit","CRIT","치명타"],["mov","MOV","이동"],["mag","MAG","자석"]];function df(i){const t=[Math.round(i.atk),`${i.aspd.toFixed(2)}/s`,Ys(i.maxHp),`${Math.round(i.crit*100)}%`,i.speed.toFixed(1),`${i.magnet.toFixed(1)}m`];return S1.map(([e,n,s],r)=>`<li class="${r<4?"big":"small"}"><i class="sic sic-${e}">${n}</i><span>${s}</span><b>${t[r]}</b></li>`).join("")}function mi(){const i=St.activeDragon();if(!i)return;const t=Ns(i,{perms:St.perms}),e=lc(i),n=Ic(i);Zs(L.heroCard),L.heroCard.innerHTML=Nc(i,{showTraits:!1}),Dc(L.heroCard),L.heroName.textContent=Gs(i),L.heroSub.innerHTML=`<span class="pill" style="--c:${e.color}">${e.label}</span>
    <span class="pill ghost">${n.icon} ${n.ko}</span>
    <span class="serial">#${ao(i.serial)}</span>`,L.heroStats.innerHTML=df(t),L.skillName.textContent=n.skillName,L.skillTag.textContent=`${n.ko} 속성`,L.skillDesc.textContent=n.skillDesc,L.partBonus.innerHTML=ed(i).map(s=>`<li><span class="bk">${mn(s.slotKo)}</span>
        <span class="bv">${mn(s.name)}</span>
        <span class="bp">+${s.pct}% ${s.label}</span></li>`).join(""),L.bestTime.textContent=oo(St.best.time),L.bestWave.textContent=String(St.best.wave),L.bestKills.textContent=Ys(St.best.kills),Gr(),zr()}function zr(){const i=wn(St.progress.selected),t=L.battleBtn.querySelector(".cta-main");t&&(t.textContent=`스테이지 ${i.n} 출격`),L.ctaSub.textContent=`${i.name} · 보스 ${i.bossPlan.length} · ${i.duration}초 생존`}function Gr(){const i=St.progress.cleared,t=St.progress.selected;L.stageTag.textContent=`${Math.min(i,Os)} / ${Os}`,L.stageStrip.innerHTML=Array.from({length:Os},(r,a)=>{const o=a+1,l=wn(o),c=St.stageUnlocked(o),h=St.stageCleared(o),d=o===t;return`<button type="button" role="option" aria-selected="${d}" data-stage="${o}"
      class="stage${d?" is-on":""}${h?" is-done":""}${c?"":" is-locked"}"
      ${c?"":"disabled"} title="S${o} ${mn(l.name)}">
      <span class="stage-no">${o}</span>
      <span class="stage-name">${mn(l.name)}</span>
      <span class="stage-boss">${h?"✓":c?`👑${l.bossPlan.length}`:"🔒"}</span>
    </button>`}).join("");const e=wn(t);L.stageDesc.textContent=`S${t} ${e.name} · ${e.theme.ko} · 보스 ${e.bossNames.join(" / ")}`;const n=Math.max(0,t-1),s=62;L.stageStrip.clientWidth>0&&(L.stageStrip.scrollLeft=Math.max(0,n*s-L.stageStrip.clientWidth/2+s/2))}function Hr(){L.upList.innerHTML=cc.map(i=>{const t=St.permLevel(i.id),e=t>=i.max,n=St.permNextCost(i.id),s=!e&&St.gold>=n;return`<li class="up${e?" maxed":""}" data-id="${i.id}">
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
        ${e?"MAX":`💰 ${Ys(n)}`}
      </button>
    </li>`}).join(""),L.upNote.textContent=`보유 골드 💰 ${Ys(St.gold)} · 골드는 전투에서 획득합니다.`}function ho(){const i=St.pending.length;L.hatchCue.hidden=i===0,i>0&&(L.hatchCue.querySelector(".hc-text").textContent=i>1?`${i}개 부화`:"알 깨기!")}function b1(){if(sc.length){const i=sc.shift();if(Zi[i])return Zi[i]}return Vu()}function w1(i){const t=i===1?100:450,e=i===1?900:4e3;return St.gems>=t?(St.spend(0,t),!0):St.gold>=e?(St.spend(e,0),!0):(Gn(`젬이 부족해요 · 💎 ${t} 또는 💰 ${e.toLocaleString()} 필요`),!1)}async function uo(i=1,{free:t=!1}={}){if(Cr||!t&&!w1(i))return null;Cr=!0,Dn(),Me.unlock(),L.pull1.disabled=!0,L.pull5.disabled=!0,L.adPull1&&(L.adPull1.disabled=!0),L.gachaHint.textContent=t?"무료 알이 굴러가는 중…":"알이 굴러가는 중…";const e=[];for(let s=0;s<i;s++)e.push(b1());const n=[];for(let s=0;s<i;s++){const r=i===1?3600:s===0?2200:760,a=i===1?rl(30,34):s===0?rl(22,25):rl(5,7);await Bs.spinTo(e[s].id,{duration:r,distance:a});const o=Ri[e[s].rarity];Bs.setFrameColor(o.color,o.glow),Me.reveal(o.rank),St.pulls++,St.addPending(e[s].id),n.push(e[s].id),s<i-1&&await Ds(280)}return St.save(),Cr=!1,L.pull1.disabled=!1,L.pull5.disabled=!1,L.adPull1&&(L.adPull1.disabled=!1),ho(),L.gachaHint.textContent=St.pending.length>0?`알 ${St.pending.length}개가 부화를 기다려요 — [알 깨기]를 눌러 주세요!`:"한 번 더 돌려볼까요?",St.pending.length&&Uc(),n}function rl(i,t){return i+Math.random()*(t-i)}function Gu(){const i=!!Bn.supported;L.app.classList.toggle("has-ads",i),L.adPull1&&(L.adPull1.hidden=!i,L.adPull1.disabled=!1)}function ff(i,t){return i.status==="unsupported"?"지금은 광고를 볼 수 없어요":i.status==="failed"?"광고를 불러오지 못했어요 · 잠시 후 다시 시도해 주세요":`광고를 끝까지 봐야 ${t} 받을 수 있어요`}async function pf(){if(Cr||ks)return;ks=!0,L.adPull1&&(L.adPull1.disabled=!0);const i=await Bn.showRewarded();if(L.adPull1&&(L.adPull1.disabled=!1),ks=!1,i.status!=="rewarded"){Gn(ff(i,"무료 뽑기를"),2200);return}await uo(1,{free:!0})}function Uc(){if(!St.pending.length)return;const i=St.pending[0],t=Zi[i.egg];L.hatchEggImg.src=t.img,L.hatchEggImg.alt=t.name,L.hatch.classList.add("open"),L.hatch.setAttribute("aria-hidden","false"),Fc(),Oc(),Me.click()}function fo(){Zs(L.revealCard),Qu(6),L.hatch.classList.remove("open"),L.hatch.setAttribute("aria-hidden","true"),Fc(),ho(),ja==="home"&&mi(),ja==="dex"&&ji()}function Fc(){Zs(L.revealCard),L.hatchStage.hidden=!1,L.revealWrap.hidden=!0,L.revealCard.innerHTML="",L.eggWrap.classList.remove("shake","cracking","bursting"),L.eggWrap.style.opacity="",L.hatchBtn.hidden=!1,L.hatchBtn.disabled=!1,L.hatchTitle.textContent="알이 흔들리고 있어요…",L.hatchSub.textContent="톡톡 두드리면 곧 부화해요"}function Oc(){const i=St.pending.length;L.hatchStep.textContent=i?`부화 대기 ${i}개`:"";const t=i>0&&!L.revealWrap.hidden;L.nextHatch.hidden=!t,t&&(L.nextHatchSub.textContent=`${i}개 남음`)}async function Yr(){if(sl)return null;const i=St.pending[0];if(!i)return null;const t=Zi[i.egg];if(sl=!0,L.hatchBtn.disabled=!0,L.hatchTitle.textContent="흔들… 흔들…",L.hatchSub.textContent="금이 가고 있어요!",L.eggWrap.classList.remove("cracking","bursting"),L.eggWrap.classList.add("shake"),Me.crack(.35),await Ds(180),Me.crack(.55),await Ds(190),L.eggWrap.classList.remove("shake"),L.eggWrap.classList.add("cracking"),Me.crack(1),navigator.vibrate)try{navigator.vibrate([10,30,14])}catch{}await Ds(420),L.eggWrap.classList.add("bursting"),L.hatchTitle.textContent="쩍—!";const e=ac(t.id),n=St.addDragon(e);return St.takePending(0),St.save(),Dn(),await rp(n,Qs).catch(()=>{}),Me.burst(ll(n.rarity)),await Ds(200),E1(n),sl=!1,L.hatchBtn.disabled=!1,n}function E1(i){const t=lc(i);Zs(L.revealCard),L.hatchStage.hidden=!0,L.revealWrap.hidden=!1,L.revealCard.innerHTML=Nc(i,{isNew:!0}),Dc(L.revealCard);const e=L.revealCard.querySelector(".dc");requestAnimationFrame(()=>e&&e.classList.add("pop")),Me.reveal(Math.max(1,t.rank)),L.equipNew.dataset.id=i.id,L.equipNew.classList.toggle("is-equipped",St.activeId===i.id),Oc()}function kc(i){const t=St.setActive(i);return t?(Dn(),Me.click(),t):null}function A1(){const i=St.dragons.slice(0,4);if(L.recentCount.textContent=`${St.dragons.length}마리`,!i.length){L.recentStrip.innerHTML='<p class="recent-empty">아직 부화한 드래곤이 없어요</p>';return}L.recentStrip.innerHTML=i.map(n=>`<button class="recent-item" type="button" data-id="${n.id}" style="--rar:${Ri[n.rarity].color}" aria-label="${mn(Gs(n))} 상세">
        <img alt="" data-thumb="${n.id}" src="${ju}" />
        <span>#${ao(n.serial)}</span>
      </button>`).join(""),L.recentStrip.querySelectorAll(".recent-item").forEach(n=>{const s=n.dataset.id;n.addEventListener("click",()=>Bc(s))});const t=new Map(i.map(n=>[n.id,n]));let e=Promise.resolve();for(const n of L.recentStrip.querySelectorAll("img[data-thumb]")){const s=t.get(n.dataset.thumb);s&&(e=e.then(()=>td(s,Qs,200)).then(r=>{r&&n.isConnected&&(n.src=r)}).catch(()=>{}))}}function ji(){const i=St.dragons;L.dragonEmpty.hidden=i.length>0,L.dexSummary.textContent=`부화 ${i.length}마리 · 6파츠 조합 · 80% 속성 친화`,L.dragonGrid.innerHTML=i.slice(0,48).map(s=>{const r=Ri[s.rarity],a=s.id===St.activeId;return`<button class="dg${a?" is-active":""}" type="button" data-id="${s.id}" data-rarity="${s.rarity}" style="--rar:${r.color}"
        aria-label="${mn(Gs(s))} #${s.serial} 상세 보기">
        <span class="dg-art"><img alt="" draggable="false" data-thumb="${s.id}" src="${ju}" /></span>
        <span class="dg-name">${mn(Gs(s))}</span>
        <span class="dg-sub"><i>#${ao(s.serial)}</i><span>${r.label}</span></span>
        ${a?'<span class="dg-active">출격 중</span>':""}
      </button>`}).join("");const t=new Map(i.map(s=>[s.id,s])),e=[...L.dragonGrid.querySelectorAll("img[data-thumb]")];let n=Promise.resolve();for(const s of e){const r=t.get(s.dataset.thumb);r&&(n=n.then(()=>td(r,Qs,220)).then(a=>{a&&s.isConnected&&(s.src=a)}).catch(()=>{}))}}function Bc(i){const t=St.findDragon(i);if(!t)return;const e=Ns(t,{perms:St.perms}),n=Ic(t),s=St.activeId===t.id;Zs(L.detailBox),L.detailBox.innerHTML=`
    ${Nc(t)}
    <div class="detail-stats">
      ${df(e)}
    </div>
    <div class="panel detail-skill">
      <div class="panel-head"><h3>⚡ ${n.skillName}</h3><span class="panel-tag">${n.ko}</span></div>
      <p class="skill-desc">${n.basicDesc} ${n.skillDesc}</p>
    </div>
    <button class="btn btn-primary" type="button" id="detailEquip" ${s?"disabled":""}>
      <span class="btn-label">${s?"출격 중인 드래곤":"출격 드래곤으로 설정"}</span>
    </button>
    <button class="btn btn-ghost wide" type="button" id="detailClose"><span class="btn-label">닫기</span></button>`,Dc(L.detailBox),L.detail.classList.add("open"),L.detail.setAttribute("aria-hidden","false"),L.detailBox.querySelector("#detailClose").addEventListener("click",Vr);const r=L.detailBox.querySelector("#detailEquip");r&&!s&&r.addEventListener("click",()=>{kc(t.id),Vr(),ji(),mi(),Gn(`${Gs(t)} 출격 준비 완료!`)})}function Vr(){Zs(L.detailBox),L.detail.classList.remove("open"),L.detail.setAttribute("aria-hidden","true")}function T1(){const i=St.activeDragon();if(!i)return null;if(dt&&dt.dragon&&dt.dragon.id===i.id)return dt;if(dt){dt.dispose(),dt=null;const t=L.arena,e=document.createElement("canvas");e.id="arena",e.className="arena-canvas",t.replaceWith(e),L.arena=e}return dt=new n1(L.arena,L.overlay,{dragon:i,meta:St,sfx:Me,perms:St.perms,stage:wn(St.progress.selected),onHud:Gc,onLevelUp:C1,onEnd:P1,onEvent:R1}),dt.ok?dt:(Gn("이 브라우저에서 3D를 시작할 수 없어요 (WebGL 필요)"),null)}function zc(){var t;Bn.preload(),lo=!1;const i=T1();i&&(i.setStage(wn(St.progress.selected)),co("home"),L.battle.hidden=!1,L.battle.setAttribute("aria-hidden","false"),document.body.classList.add("in-battle"),L.joyHint.classList.add("show"),setTimeout(()=>L.joyHint.classList.remove("show"),2600),L.bossGroup.hidden=!0,L.bossGroup.innerHTML="",rc="",Gc(i.hudState()),i.start(),qr=!0,L.luCards.innerHTML="",L.levelup.classList.remove("open"),L.pauseMenu.classList.remove("open"),L.result.classList.remove("open"),requestAnimationFrame(()=>i.resize()),Me.unlock(),(t=Me.battleStart)==null||t.call(Me))}function mf(){qr=!1,L.battle.hidden=!0,L.battle.setAttribute("aria-hidden","true"),document.body.classList.remove("in-battle"),L.levelup.classList.remove("open"),L.pauseMenu.classList.remove("open"),L.result.classList.remove("open"),dt&&(dt.paused=!0,dt.stop())}function Gc(i){if(!i)return;const t=Math.max(0,Math.min(1,i.hp/Math.max(1,i.maxHp)));L.hpFill.style.width=`${t*100}%`,L.hpFill.classList.toggle("low",t<.3);const e=Math.ceil(Math.min(i.hp,i.maxHp));L.hpText.textContent=i.shield>0?`${e} / ${i.maxHp}  +${Math.ceil(i.shield)}`:`${e} / ${i.maxHp}`,L.xpFill.style.width=`${Math.min(100,i.xp/Math.max(1,i.xpNeed)*100)}%`,L.lvNum.textContent=String(i.level),L.timer.textContent=oo(i.time),L.waveChip.textContent=`S${i.stage} · 웨이브 ${i.wave}`,L.killChip.textContent=`☠ ${i.kills}`,L.runGold.textContent=`💰 ${i.gold}  💎 ${i.gems}`;const n=i.bosses&&i.bosses.length>0,s=n?i.bosses.map(r=>`${r.kind}:${r.name}`).join("|"):"";if(s!==rc&&(rc=s,L.bossGroup.hidden=!n,L.bossGroup.classList.toggle("multi",n&&i.bosses.length>1),L.bossGroup.innerHTML=n?i.bosses.map(r=>`<div class="bossbar" data-kind="${r.kind}">
              <span>${mn(r.name)}</span>
              <div class="bossbar-track"><i style="width:${Math.max(0,r.hpPct*100)}%"></i></div>
            </div>`).join(""):""),n){const r=L.bossGroup.querySelectorAll(".bossbar");i.bosses.forEach((a,o)=>{const l=r[o]&&r[o].querySelector(".bossbar-track i");l&&(l.style.width=`${Math.max(0,a.hpPct*100)}%`)})}}function C1(i,t){L.levelup.classList.add("open"),L.levelup.setAttribute("aria-hidden","false"),L.luCards.innerHTML=i.map((n,s)=>`<button class="lucard tier-${n.tier}" type="button" data-id="${n.id}" style="--i:${s}">
        <span class="lu-icon">${n.icon}</span>
        <span class="lu-card-title">${n.title}</span>
        <span class="lu-card-desc">${n.desc}</span>
        <span class="lu-lv">${n.id==="evolve"?"각성":`Lv ${((dt==null?void 0:dt.levels[n.id])||0)+1}/${n.max}`}</span>
      </button>`).join("");const e=L.levelup.querySelector(".lu-sub");e&&(e.textContent=`일시정지 · Lv.${t} · 3장 중 1장을 고르세요`)}function gf(i){dt&&(L.levelup.classList.remove("open"),L.levelup.setAttribute("aria-hidden","true"),dt.takeUpgrade(i),Me.click(),dt.pendingLevels>0)}function R1(i,t){i==="bossSpawn"&&Gn(`⚠️ ${(t==null?void 0:t.name)||"보스"} 등장!`,2200)}function P1(i){Bn.preload();const t=!i.win&&i.reason==="hp"&&!lo&&!!Bn.supported;L.levelup.classList.remove("open"),L.pauseMenu.classList.remove("open"),t?pi=i:(pi=null,xf(i)),L.reviveAdBtn&&(L.reviveAdBtn.hidden=!t),L1(i),L.result.classList.add("open"),L.result.setAttribute("aria-hidden","false")}function xf(i){if(!i||i.claimed)return;i.claimed=!0;const t=wn(i.stage||1),e=i.win&&!St.stageCleared(i.stage||1);i.goldReward=Math.round((i.gold+i.time*2)*t.goldMul),i.gemReward=Math.round((i.gems+8+i.kills/25+(i.win?45:0)+(i.wave-1)*2)*t.gemMul+(e?t.firstClearGems:0)),St.addGold(i.goldReward),St.addGems(i.gemReward),St.recordRun({time:i.time,wave:i.wave,kills:i.kills,level:i.level,win:i.win}),i.win&&(i.unlocked=St.completeStage(i.stage||1),i.firstClear=e),St.save(),Dn(),Gr(),zr()}function vf(){pi&&(xf(pi),pi=null)}function L1(i){const t=i.stage||1,e=wn(t);L.resEyebrow.textContent=i.win?`STAGE ${t} CLEAR`:`STAGE ${t} FAILED`,L.resEyebrow.className=`res-eyebrow ${i.win?"win":""}`,L.resTitle.textContent=i.win?`${e.name} 정리 완료!`:"쓰러졌습니다",L.resSub.textContent=i.win?i.unlocked&&i.unlocked<=Os?`스테이지 ${i.unlocked} 해금! 바로 다음 전장에 도전할 수 있어요.`:"이미 정리한 전장입니다 · 더 높은 스테이지에 도전해 보세요.":i.reason==="quit"?"전장에서 후퇴했습니다.":"더 강해져서 다시 도전해 보세요.",L.resTime.textContent=oo(i.time),L.resWave.textContent=`${i.wave}/${i.waveCount||i.wave}`,L.resKills.textContent=String(i.kills),L.resLevel.textContent=String(i.level),L.resGold.textContent=i.claimed?`+${i.goldReward}`:"—",L.resGem.textContent=i.claimed?`+${i.gemReward}`:"—",L.resNote.textContent=i.claimed?`전투 골드 ${i.gold} + 생존 보너스${i.firstClear?" + 첫 클리어 젬 보너스":""} · 다음 판 영구 강화에 쓰세요`:"광고를 끝까지 보면 그 자리에서 부활해 이번 판을 이어갈 수 있어요"}async function I1(){if(!pi||ks)return;ks=!0,L.reviveAdBtn&&(L.reviveAdBtn.disabled=!0);const i=await Bn.showRewarded();if(L.reviveAdBtn&&(L.reviveAdBtn.disabled=!1),ks=!1,i.status!=="rewarded"){Gn(ff(i,"부활을"),2200);return}_f()}function _f(){var i;return!pi||(pi=null,lo=!0,L.reviveAdBtn&&(L.reviveAdBtn.hidden=!0),L.result.classList.remove("open"),L.result.setAttribute("aria-hidden","true"),!dt||!dt.revive())?!1:(qr=!0,Gc(dt.hudState()),Gn("부활했습니다! 잠시 무적이에요",2400),(i=Me.levelup)==null||i.call(Me),!0)}L.tabbar.addEventListener("click",i=>{const t=i.target.closest(".tab");t&&co(t.dataset.tab)});L.soundBtn.addEventListener("click",()=>{Me.unlock();const i=Me.toggle();L.soundBtn.setAttribute("aria-pressed",String(i)),L.soundBtn.setAttribute("aria-label",i?"소리 끄기":"소리 켜기"),L.app.classList.toggle("muted",!i),i&&Me.click()});L.battleBtn.addEventListener("click",zc);L.stageStrip.addEventListener("click",i=>{const t=i.target.closest(".stage");if(!t||t.disabled)return;const e=Number(t.dataset.stage);St.selectStage(e)&&(Me.click(),Gr(),zr())});L.upList.addEventListener("click",i=>{var s;const t=i.target.closest("[data-buy]");if(!t)return;const e=t.dataset.buy,n=St.permNextCost(e);if(Number.isFinite(n)){if(St.gold<n){Gn("골드가 부족해요 · 전투에서 골드를 모아보세요");return}St.buyPerm(e)&&((s=Me.upgrade)==null||s.call(Me),Dn(),Hr(),mi())}});L.pull1.addEventListener("click",()=>uo(1));L.pull5.addEventListener("click",()=>uo(5));L.adPull1&&L.adPull1.addEventListener("click",pf);L.reviveAdBtn&&L.reviveAdBtn.addEventListener("click",I1);L.hatchCue.addEventListener("click",Uc);L.dragonGrid.addEventListener("click",i=>{const t=i.target.closest(".dg");t&&Bc(t.dataset.id)});L.detail.addEventListener("click",i=>{i.target===L.detail&&Vr()});L.hatchClose.addEventListener("click",fo);L.hatchBtn.addEventListener("click",Yr);L.eggWrap.addEventListener("click",Yr);L.eggWrap.addEventListener("keydown",i=>{(i.key==="Enter"||i.key===" ")&&(i.preventDefault(),Yr())});L.nextHatch.addEventListener("click",async()=>{Fc(),Oc(),await Ds(60),Yr()});L.equipNew.addEventListener("click",()=>{const i=L.equipNew.dataset.id;i&&(kc(i),Gn("출격 드래곤을 교체했어요!"),L.equipNew.classList.add("is-equipped"),L.equipNew.querySelector(".btn-label").textContent="출격 중",mi(),ji())});L.revealClose.addEventListener("click",fo);L.pauseBtn.addEventListener("click",()=>{if(!dt||!qr||dt.ended)return;dt.paused=!0;const i=dt.hudState();L.pauseStats.innerHTML=`<span>⏱ ${oo(i.time)}</span><span>🌊 웨이브 ${i.wave}</span><span>☠ ${i.kills}</span><span>Lv.${i.level}</span>`,L.pauseMenu.classList.add("open")});L.resumeBtn.addEventListener("click",()=>{L.pauseMenu.classList.remove("open"),dt&&(dt.paused=!1,dt.last=performance.now())});L.quitBtn.addEventListener("click",()=>{L.pauseMenu.classList.remove("open"),dt&&!dt.ended&&dt.finish(!1,"quit")});L.againBtn.addEventListener("click",()=>{vf(),L.result.classList.remove("open"),zc()});L.homeBtn.addEventListener("click",()=>{vf(),L.result.classList.remove("open"),mf(),co("home"),mi()});L.luCards.addEventListener("click",i=>{const t=i.target.closest(".lucard");t&&gf(t.dataset.id)});document.addEventListener("keydown",i=>{if(i.key==="Escape"){if(L.detail.classList.contains("open"))return Vr();if(L.hatch.classList.contains("open"))return fo();if(L.pauseMenu.classList.contains("open")&&dt&&!dt.ended){L.pauseMenu.classList.remove("open"),dt.paused=!1;return}qr&&dt&&!dt.ended&&(dt.paused=!0,L.pauseMenu.classList.add("open"))}});const Mf=()=>{try{Me.unlock()}catch{}window.removeEventListener("pointerdown",Mf)};window.addEventListener("pointerdown",Mf,{once:!0});L.oddsLine.textContent=`8종의 알 · ${Ff()}`;L.soundBtn.setAttribute("aria-pressed",String(Me.enabled));L.app.classList.toggle("muted",!Me.enabled);Bs.setFrameColor("#ff4dd2","rgba(255,77,210,.7)");mi();Hr();ji();Dn();ho();v1();Bn.init({onStart:()=>Me.pauseForAd(),onEnd:()=>Me.resumeFromAd()}).then(()=>Gu()).catch(()=>Gu());const D1=Promise.all(Yi.map(i=>new Promise(t=>{const e=new Image;e.onload=t,e.onerror=t,e.src=i.img})));function N1(){if(!dt)return null;const i=dt.hudState();return{...i,enemyCount:i.enemies,projectileCount:i.projectiles,gemCount:i.gemsOnGround,levelupOpen:dt.levelupOpen,pendingLevels:dt.pendingLevels,ended:dt.ended,paused:dt.paused,levels:{...dt.levels},stats:{atk:dt.stats.atk,aspd:dt.stats.aspd,maxHp:dt.stats.maxHp,crit:dt.stats.crit,element:dt.stats.element},ok:dt.ok}}window.__dragonSurvivor={ready:!1,meta:St,ads:Bn,get arena(){return dt},state:()=>({tab:ja,gold:St.gold,gems:St.gems,busy:Cr,activeId:St.activeId,dragons:St.dragons.length,pending:St.pending.length,hatchOpen:L.hatch.classList.contains("open"),detailOpen:L.detail.classList.contains("open"),battleOpen:!L.battle.hidden,battle:N1(),perms:{...St.perms},best:{...St.best},stage:St.progress.selected,progress:{...St.progress},stages:Os,levels:dt?{...dt.levels}:{},elapsed:dt?dt.time:0,ads:{supported:!!Bn.supported,groupId:Bn.adGroupId,reviveOffered:!!pi,reviveUsed:lo,reviveVisible:!!(L.reviveAdBtn&&!L.reviveAdBtn.hidden),freePullVisible:!!(L.adPull1&&!L.adPull1.hidden)}}),startBattle:zc,leaveBattle:mf,setTab:co,pull:uo,queue:i=>{sc=[...i]},openHatch:Uc,hatchCurrent:Yr,closeHatch:fo,equipDragon:kc,openDetail:Bc,closeDetail:Vr,buyUpgrade:i=>{const t=St.buyPerm(i);return t&&(Dn(),Hr(),mi()),t},pickLevelUp:gf,dev:{setTossFrame:i=>{const t=document.documentElement;return t.classList.toggle("in-toss",!!i),t.style.setProperty("--capsule-top",i?"52px":"0px"),!0},setTimeScale:i=>{dt&&(dt.timeScale=i)},setTime:i=>{dt&&(dt.time=i)},spawnEnemyAt:(i,t,e)=>{if(!dt)return null;const n=dt.spawnEnemy(i);return n&&(n.x=dt.hero.x+(t||2),n.z=dt.hero.z+(e||0)),!!n},hatch:i=>{const t=St.addDragon(ac(i||"white"));return Dn(),ji(),t.id},spawnBoss:(i,t,e)=>dt?(dt.spawnBoss(i||"goblin-king",t===void 0?{}:{x:t,z:e}),!0):!1,bossInfo:()=>dt?dt.bosses.map(i=>({kind:i.kind,name:i.name,hp:i.hp,maxHp:i.maxHp,x:i.x,z:i.z,state:i.state,move:i.move?i.move.id:null,pose:i.pose,alive:i.alive})):[],forceBossMove:i=>{if(!dt)return!1;const t=dt.bosses.find(e=>e.alive);return t?(t.cds={},dt.startBossMove(t,1,i),t.move?t.move.id:null):!1},forceBossMoveAll:i=>{if(!dt)return!1;for(const t of dt.bosses)t.alive&&(t.cds={},dt.startBossMove(t,1,i));return!0},selectStage:i=>{const t=St.selectStage(i);return t&&(Gr(),zr()),t},clearStage:i=>{const t=St.completeStage(i);return Gr(),zr(),t},stageInfo:i=>{const t=wn(i||St.progress.selected);return{n:t.n,name:t.name,theme:t.theme.ko,duration:t.duration,waveCount:t.waveCount,bossTimes:t.bossTimes,bossKinds:t.bossPlan.map(e=>e.kind),pool:t.pool.map(([e,n])=>[e,Math.round(n*100)/100]),maxEnemies:t.maxEnemies,batch:t.batch,hpMul:t.hpMul,goldMul:t.goldMul}},seamStats:()=>{if(!dt)return null;const i=dt.terrain.floor.material,e=i.map.image,n=e.width,s=e.height,r=document.createElement("canvas");r.width=n,r.height=s;const a=r.getContext("2d");a.drawImage(e,0,0);const o=a.getImageData(0,0,n,s).data,l=(d,f)=>{let u=0;for(let p=0;p<s;p++){const v=(p*n+d)*4,m=(p*n+f)*4;u+=Math.abs(o[v]-o[m])+Math.abs(o[v+1]-o[m+1])+Math.abs(o[v+2]-o[m+2])}return u/(s*3)},c=i.normalMap;let h=null;if(c&&c.image&&c.image.data){const d=c.image.width,f=c.image.data,u=(p,v)=>{let m=0;for(let g=0;g<d;g++){const x=(g*d+p)*4,y=(g*d+v)*4;m+=Math.abs(f[x]-f[y])+Math.abs(f[x+1]-f[y+1])}return m/(d*2)};h={edge:u(0,d-1),inner:u(d>>1,(d>>1)+1)}}return{width:n,edge:l(0,n-1),inner:l(n>>1,(n>>1)+1),rowEdge:(()=>{let d=0;for(let f=0;f<n;f++){const u=f*4,p=((s-1)*n+f)*4;d+=Math.abs(o[u]-o[p])+Math.abs(o[u+1]-o[p+1])+Math.abs(o[u+2]-o[p+2])}return d/(n*3)})(),normal:h}},damageHero:i=>{dt&&dt.damageHero(i)},setHp:i=>{dt&&(dt.hp=i)},grantXp:i=>{dt&&dt.addXp(i)},killBoss:i=>{if(!dt)return!1;const t=i?dt.bosses.filter(e=>e.kind===i):[...dt.bosses];for(const e of t)dt.hitEnemy(e,1e12,{});return!0},finish:i=>{dt&&dt.finish(!!i,"dev")},reviveNow:()=>_f(),adPull:()=>pf(),addGold:i=>{St.addGold(i),Dn()},addGems:i=>{St.addGems(i),Dn()},resetSave:()=>{St.reset(),Dn(),mi(),ji(),Hr()},auraStats:ip,statsApi:{computeStats:Ns},partCount:zs.reduce((i,t)=>i+t.parts.length,0),elements:Object.keys(Nn),elementMeta:i=>Nn[i],signatureTrait:$f,dragonElement:i=>{const t=St.findDragon(i||St.activeId);return t?gi(t):null}}};D1.then(()=>{window.__dragonSurvivor.ready=!0,L.app.classList.add("ready")});
