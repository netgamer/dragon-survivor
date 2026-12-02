var If=Object.defineProperty;var Df=(i,t,e)=>t in i?If(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var oh=(i,t,e)=>Df(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Nf=""+new URL("white-egg-BYvHLeYs.webp",import.meta.url).href,Uf=""+new URL("spotted-egg-DFDnlvji.webp",import.meta.url).href,Ff=""+new URL("forest-egg-Dw_IZfLQ.webp",import.meta.url).href,Of=""+new URL("fire-egg-ChZnWZ4f.webp",import.meta.url).href,kf=""+new URL("ice-egg-BEFVn_Qz.webp",import.meta.url).href,Bf=""+new URL("thunder-egg-CMRwvceS.webp",import.meta.url).href,zf=""+new URL("golden-egg-xaoK80yb.webp",import.meta.url).href,Gf=""+new URL("diamond-egg-QIeFIyTJ.webp",import.meta.url).href,Pi={common:{key:"common",label:"일반",color:"#a9b8cf",glow:"rgba(170,186,210,0.55)",rank:0},rare:{key:"rare",label:"희귀",color:"#3fc8ff",glow:"rgba(63,200,255,0.65)",rank:1},epic:{key:"epic",label:"영웅",color:"#b673ff",glow:"rgba(182,115,255,0.7)",rank:2},legendary:{key:"legendary",label:"전설",color:"#ffd24d",glow:"rgba(255,210,77,0.75)",rank:3,rainbow:!0}},Yi=[{id:"white",name:"하얀 알",rarity:"common",weight:30,img:Nf,banner:"🥚 하얀 알 획득!",desc:"어디서나 만날 수 있는 평범한 알. 그래도 첫 알은 언제나 두근거린다."},{id:"spotted",name:"점박이 알",rarity:"common",weight:26,img:Uf,banner:"🔵 점박이 알 획득!",desc:"민트빛 껍질에 동그란 점이 옹기종기. 톡톡 두드리면 웃음이 난다."},{id:"forest",name:"숲의 알",rarity:"common",weight:20,img:Ff,banner:"🌿 숲의 알 획득!",desc:"이끼와 작은 잎사귀가 감싼 알. 귀를 대면 숲의 숨소리가 들린다."},{id:"fire",name:"불꽃 알",rarity:"rare",weight:11,img:Of,banner:"🔥 불꽃 알 획득!",desc:"흑요석 껍질 사이로 마그마가 흐른다. 만지면 따끈따끈."},{id:"ice",name:"얼음 알",rarity:"rare",weight:8,img:kf,banner:"❄️ 얼음 알 획득!",desc:"사파이어빛 얼음 결정으로 빚은 알. 주위에 서리가 내린다."},{id:"thunder",name:"번개 알",rarity:"epic",weight:3.2,img:Bf,banner:"⚡ 번개 알 강림!!",desc:"보랏빛 플라스마가 감돈다. 손끝이 찌릿, 하늘이 노려보는 기분."},{id:"golden",name:"황금알",rarity:"epic",weight:1.4,img:zf,banner:"⚡ 황금 번개!!",desc:"24K 순금에 용의 비늘이 새겨진 알. 만지는 순간 부자가 된 기분."},{id:"diamond",name:"다이아몬드알",rarity:"legendary",weight:.4,img:Gf,banner:"🌈 무지개 번개!!!",desc:"무지개 빛을 갈라 품은 전설의 알. 세상에 단 하나뿐인 빛."}],Zi=Object.fromEntries(Yi.map(i=>[i.id,i])),Xu=Yi.reduce((i,t)=>i+t.weight,0);function $u(i=Math.random){let t=i()*Xu;for(const e of Yi)if(t-=e.weight,t<0)return e;return Yi[Yi.length-1]}function lh(i=Math.random){return $u(i).id}function Hf(){const i={};for(const e of Yi)i[e.rarity]=(i[e.rarity]||0)+e.weight;const t=e=>{const n=Math.round(e/Xu*1e3)/10;return Number.isInteger(n)?`${n}%`:`${n.toFixed(1)}%`};return["common","rare","epic","legendary"].filter(e=>i[e]).map(e=>`${Pi[e].label} ${t(i[e])}`).join(" · ")}const ch="dragon-survivor.sound";class Vf{constructor(){this.enabled=!0,this.ctx=null,this.master=null,this.noiseBuf=null,this.lastTick=0,this.adPaused=!1;try{localStorage.getItem(ch)==="off"&&(this.enabled=!1)}catch{}}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return!1;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.enabled?.9:0,this.master.connect(this.ctx.destination),this.noiseBuf=this._noiseBuffer()}return this.ctx.state==="suspended"&&this.ctx.resume(),!0}setEnabled(t){this.enabled=!!t,this.master&&(this.master.gain.cancelScheduledValues(this.ctx.currentTime),this.master.gain.setTargetAtTime(this.enabled?.9:0,this.ctx.currentTime,.02));try{localStorage.setItem(ch,this.enabled?"on":"off")}catch{}}toggle(){return this.setEnabled(!this.enabled),this.enabled}get ready(){return!!this.ctx&&this.ctx.state==="running"&&this.enabled}pauseForAd(){if(this.adPaused=!0,this.ctx&&this.ctx.state==="running")try{this.ctx.suspend()}catch{}}resumeFromAd(){if(this.adPaused=!1,this.ctx&&this.ctx.state==="suspended")try{this.ctx.resume()}catch{}}_noiseBuffer(){const t=Math.floor(this.ctx.sampleRate*1.2),e=this.ctx.createBuffer(1,t,this.ctx.sampleRate),n=e.getChannelData(0);for(let s=0;s<t;s++)n[s]=Math.random()*2-1;return e}_tone({freq:t,to:e,dur:n=.18,type:s="sine",vol:r=.18,at:a=0,attack:o=.006}){if(!this.ready)return;const l=this.ctx.currentTime+a,c=this.ctx.createOscillator(),h=this.ctx.createGain();c.type=s,c.frequency.setValueAtTime(t,l),e&&c.frequency.exponentialRampToValueAtTime(Math.max(20,e),l+n),h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(r,l+o),h.gain.exponentialRampToValueAtTime(1e-4,l+n),c.connect(h).connect(this.master),c.start(l),c.stop(l+n+.02)}_noise({dur:t=.5,vol:e=.25,at:n=0,from:s=6e3,to:r=200,type:a="lowpass",q:o=1}){if(!this.ready||!this.noiseBuf)return;const l=this.ctx.currentTime+n,c=this.ctx.createBufferSource();c.buffer=this.noiseBuf;const h=this.ctx.createBiquadFilter();h.type=a,h.Q.value=o,h.frequency.setValueAtTime(s,l),h.frequency.exponentialRampToValueAtTime(Math.max(60,r),l+t);const d=this.ctx.createGain();d.gain.setValueAtTime(1e-4,l),d.gain.exponentialRampToValueAtTime(e,l+.01),d.gain.exponentialRampToValueAtTime(1e-4,l+t),c.connect(h).connect(d).connect(this.master),c.start(l),c.stop(l+t+.02)}tick(t=1){if(!this.ready)return;const e=this.ctx.currentTime;if(e-this.lastTick<.022)return;this.lastTick=e;const n=Math.max(0,Math.min(1,t));this._tone({freq:620+520*n,to:430+260*n,dur:.055,type:"triangle",vol:.055}),this._tone({freq:1800+900*n,dur:.02,type:"square",vol:.012})}click(){this.ready&&this._tone({freq:660,to:990,dur:.07,type:"triangle",vol:.06})}crack(t=1){if(!this.ready)return;const e=Math.max(.1,Math.min(1,t));this._noise({dur:.07+.1*e,vol:.05+.16*e,from:9e3,to:1800,type:"highpass",q:2}),this._tone({freq:150-30*e,to:55,dur:.1+.06*e,type:"square",vol:.04+.05*e})}burst(t=1){if(!this.ready)return;this._noise({dur:.5,vol:.24,from:7e3,to:250,type:"lowpass",q:.8}),this._tone({freq:180,to:46,dur:.4,type:"sine",vol:.3}),this._tone({freq:90,to:40,dur:.55,type:"triangle",vol:.18,at:.02}),[523.25,659.25,783.99,1046.5,1318.5,1567.98].slice(0,3+t).forEach((n,s)=>this._tone({freq:n,dur:.34,type:"triangle",vol:.1,at:.1+s*.07})),this._noise({dur:.9,vol:.07,at:.2,from:12e3,to:5e3,type:"highpass"})}reveal(t=0){if(!this.ready)return;if(t<=0){this._tone({freq:523.25,dur:.22,type:"sine",vol:.16}),this._tone({freq:783.99,dur:.34,type:"sine",vol:.13,at:.09});return}if(t===1){[523.25,659.25,783.99,1046.5].forEach((n,s)=>this._tone({freq:n,dur:.26,type:"triangle",vol:.14,at:s*.065})),this._noise({dur:.3,vol:.05,at:.05,from:9e3,to:3e3,type:"highpass"});return}if(t===2){this._noise({dur:.55,vol:.2,at:0,from:7e3,to:300}),this._tone({freq:90,to:42,dur:.5,type:"sine",vol:.3}),[659.25,830.61,987.77,1318.5].forEach((n,s)=>this._tone({freq:n,dur:.3,type:"sawtooth",vol:.075,at:.05+s*.07})),this._tone({freq:1567.98,dur:.6,type:"sine",vol:.1,at:.36});return}this._noise({dur:.9,vol:.28,at:0,from:9e3,to:200}),this._tone({freq:70,to:30,dur:.9,type:"sine",vol:.4});const e=[523.25,659.25,783.99,1046.5,1318.5,1567.98,2093];e.forEach((n,s)=>this._tone({freq:n,dur:.42,type:"triangle",vol:.12,at:.06+s*.062})),e.forEach((n,s)=>this._tone({freq:n*2,dur:.5,type:"sine",vol:.05,at:.2+s*.062})),this._tone({freq:2093,dur:1.1,type:"sine",vol:.1,at:.55}),this._tone({freq:2637,dur:1.1,type:"sine",vol:.07,at:.66}),this._noise({dur:1.2,vol:.07,at:.5,from:12e3,to:6e3,type:"highpass"})}shoot(t="white"){if(!this.ready)return;const e=this.ctx.currentTime;if(this._lastShot&&e-this._lastShot<.045)return;this._lastShot=e;const n={fire:[420,180,"sawtooth",.05],ice:[880,1320,"triangle",.045],thunder:[1200,2400,"square",.03],forest:[520,760,"sine",.045],gold:[220,110,"sawtooth",.05],diamond:[1600,2600,"triangle",.035],white:[760,1180,"sine",.04],spotted:[640,980,"triangle",.04]},[s,r,a,o]=n[t]||n.white;this._tone({freq:s,to:r,dur:.09,type:a,vol:o})}skill(t="white"){if(!this.ready)return;const e={fire:180,ice:720,thunder:900,forest:420,gold:140,diamond:1400,white:620,spotted:520}[t]||460;this._noise({dur:.36,vol:.07,from:5e3,to:900,type:"lowpass",q:.9}),this._tone({freq:e,to:e*2.2,dur:.3,type:"triangle",vol:.1}),this._tone({freq:e*.5,to:e,dur:.35,type:"sine",vol:.08,at:.02})}zap(){this.ready&&(this._noise({dur:.18,vol:.1,from:11e3,to:3e3,type:"highpass",q:3}),this._tone({freq:2200,to:600,dur:.16,type:"sawtooth",vol:.05}))}kill(){if(!this.ready)return;const t=this.ctx.currentTime;this._lastKill&&t-this._lastKill<.06||(this._lastKill=t,this._tone({freq:240,to:90,dur:.08,type:"square",vol:.03}))}hurt(){this.ready&&(this._noise({dur:.24,vol:.13,from:1800,to:200,type:"lowpass",q:1.2}),this._tone({freq:140,to:60,dur:.26,type:"sawtooth",vol:.12}))}pickup(){if(!this.ready)return;const t=this.ctx.currentTime;this._lastPick&&t-this._lastPick<.07||(this._lastPick=t,this._tone({freq:1180,to:1720,dur:.06,type:"sine",vol:.03}))}levelup(){this.ready&&([523.25,659.25,783.99,1046.5,1318.5].forEach((t,e)=>this._tone({freq:t,dur:.3,type:"triangle",vol:.11,at:e*.06})),this._noise({dur:.5,vol:.05,from:9e3,to:4e3,type:"highpass"}))}upgrade(){this.ready&&[680,880,1180].forEach((t,e)=>this._tone({freq:t,dur:.16,type:"triangle",vol:.08,at:e*.05}))}boss(){this.ready&&(this._tone({freq:70,to:42,dur:1.1,type:"sawtooth",vol:.18}),this._tone({freq:105,to:62,dur:1,type:"square",vol:.07,at:.05}),this._noise({dur:1.2,vol:.06,from:900,to:120,type:"lowpass",q:1}))}battleStart(){this.ready&&[392,523.25,659.25].forEach((t,e)=>this._tone({freq:t,dur:.32,type:"triangle",vol:.09,at:e*.07}))}victory(){if(!this.ready)return;[523.25,659.25,783.99,1046.5,1318.5,1567.98,2093].forEach((e,n)=>this._tone({freq:e,dur:.4,type:"triangle",vol:.12,at:n*.09})),this._noise({dur:1.1,vol:.06,at:.2,from:12e3,to:6e3,type:"highpass"})}defeat(){this.ready&&([392,349.23,293.66,220].forEach((t,e)=>this._tone({freq:t,dur:.42,type:"triangle",vol:.1,at:e*.13})),this._tone({freq:110,to:55,dur:.9,type:"sine",vol:.12,at:.3}))}}const rs=(i,t,e)=>i<t?t:i>e?e:i,Wf=i=>1-Math.pow(1-i,3.2);class Xf{constructor({el:t,track:e,frame:n,onTick:s}){for(this.el=t,this.track=e,this.frame=n,this.onTick=s||(()=>{}),this.items=[],this.cards=new Map,this.p=0,this.cardW=220,this.cardH=272,this.pitch=202,this.spinning=!1,this.winIndex=-1;this.items.length<60;)this.items.push(lh());this.render(this.p),this._measure(),this.render(this.p),window.addEventListener("resize",()=>{this._measure(),this.render(this.p)})}_measure(){const t=this.cards.get(Math.round(this.p))||this.cards.values().next().value;if(!t)return;const e=t.offsetWidth,n=t.offsetHeight;e>0&&(this.cardW=e,this.cardH=n,this.pitch=e*.8)}_fill(t){for(;this.items.length<=t;)this.items.push(lh())}_makeCard(t){const e=document.createElement("div");return e.className="card",e.dataset.index=String(t),e.innerHTML='<div class="card-art"><img alt="" draggable="false" decoding="async" /></div><div class="card-veil"></div><div class="card-name"></div>',this.track.appendChild(e),this._paintCard(e,this.items[t]),e}_paintCard(t,e){var r;const n=Zi[e]||Zi.white;t.dataset.egg=e,t.dataset.rarity=n.rarity,t.dataset.rank=String((r={common:0,rare:1,epic:2,legendary:3}[n.rarity])!=null?r:0);const s=t.querySelector("img");s.getAttribute("src")!==n.img&&(s.src=n.img,s.alt=n.name),t.querySelector(".card-name").textContent=n.name}render(t){const e=Math.floor(t)-5,n=Math.ceil(t)+5;for(const[s,r]of this.cards)(s<e-1||s>n+1)&&(r.remove(),this.cards.delete(s));for(let s=e;s<=n;s++){let r=this.cards.get(s);r?r.dataset.egg!==this.items[s]&&this._paintCard(r,this.items[s]):(r=this._makeCard(s),this.cards.set(s,r));const a=s-t,o=rs(a,-5,5),l=rs(-o*30,-66,66),c=a*this.pitch,h=-Math.abs(o)*this.cardW*.72,d=1/(1+Math.abs(o)*.05),f=rs(1-Math.abs(o)*.24,.05,1);r.style.transform=`translate3d(${c.toFixed(1)}px, 0, ${h.toFixed(1)}px) rotateY(${l.toFixed(1)}deg) scale(${d.toFixed(3)})`,r.style.opacity=f.toFixed(3),r.style.zIndex=String(400-Math.round(Math.abs(o)*10)),r.classList.toggle("is-center",Math.abs(a)<.5),r.classList.toggle("is-win",s===this.winIndex&&Math.abs(a)<.5),r.querySelector(".card-veil").style.opacity=rs(Math.abs(o)*.38,0,.86).toFixed(3)}}spinTo(t,{duration:e=4200,distance:n=38}={}){if(this.spinning)return Promise.resolve(null);this.spinning=!0,this.el.classList.add("spinning");const s=this.p,r=Math.round(s+n);return this._fill(r+12),this.items[r]=t,this.winIndex=-1,new Promise(a=>{const o=performance.now();let l=Math.round(s);const c=h=>{const d=rs((h-o)/e,0,1);let f=s+(r-s)*Wf(d);if(d>.8){const p=(d-.8)/.2;f+=Math.sin(p*Math.PI*2.6)*(1-p)*(1-p)*.45}this.p=f,this.render(f);const u=Math.round(f);if(u!==l){l=u;const p=rs((r-f)/10,0,1);this.onTick(p,Math.max(0,r-f))}d<1?requestAnimationFrame(c):(this.p=r,this.winIndex=r,this.render(r),this.spinning=!1,this.el.classList.remove("spinning"),a(this.items[r]))};requestAnimationFrame(c)})}setFrameColor(t,e){this.el.style.setProperty("--rar",t),this.el.style.setProperty("--rar-glow",e||t)}centerRect(){return this.frame.getBoundingClientRect()}}const ks=[{id:"bg",ko:"배경",parts:[{id:"ivory",name:"상아빛 배경",element:"white",rarity:"common",img:"parts/bg/ivory.webp",thumb:"parts/thumb/bg/ivory.webp"},{id:"spotted",name:"점박이 배경",element:"spotted",rarity:"common",img:"parts/bg/spotted.webp",thumb:"parts/thumb/bg/spotted.webp"},{id:"moss",name:"이끼빛 배경",element:"forest",rarity:"common",img:"parts/bg/moss.webp",thumb:"parts/thumb/bg/moss.webp"},{id:"sandstone",name:"사암빛 배경",element:"white",rarity:"common",img:"parts/bg/sandstone.webp",thumb:"parts/thumb/bg/sandstone.webp"},{id:"magma",name:"용암 배경",element:"fire",rarity:"rare",img:"parts/bg/magma.webp",thumb:"parts/thumb/bg/magma.webp"},{id:"frost",name:"빙하 배경",element:"ice",rarity:"rare",img:"parts/bg/frost.webp",thumb:"parts/thumb/bg/frost.webp"},{id:"pearl",name:"진주 배경",element:"ice",rarity:"rare",img:"parts/bg/pearl.webp",thumb:"parts/thumb/bg/pearl.webp"},{id:"storm",name:"뇌광 배경",element:"thunder",rarity:"epic",img:"parts/bg/storm.webp",thumb:"parts/thumb/bg/storm.webp"},{id:"gilded",name:"황금 배경",element:"gold",rarity:"epic",img:"parts/bg/gilded.webp",thumb:"parts/thumb/bg/gilded.webp"},{id:"tempest",name:"폭풍 배경",element:"thunder",rarity:"epic",img:"parts/bg/tempest.webp",thumb:"parts/thumb/bg/tempest.webp"},{id:"prism",name:"다이아 배경",element:"diamond",rarity:"legendary",img:"parts/bg/prism.webp",thumb:"parts/thumb/bg/prism.webp"},{id:"opal",name:"오팔 배경",element:"diamond",rarity:"legendary",img:"parts/bg/opal.webp",thumb:"parts/thumb/bg/opal.webp"}]},{id:"wings",ko:"날개",parts:[{id:"ivory",name:"상아빛 날개",element:"white",rarity:"common",img:"parts/wings/ivory.webp",thumb:"parts/thumb/wings/ivory.webp"},{id:"spotted",name:"점박이 날개",element:"spotted",rarity:"common",img:"parts/wings/spotted.webp",thumb:"parts/thumb/wings/spotted.webp"},{id:"moss",name:"이끼빛 날개",element:"forest",rarity:"common",img:"parts/wings/moss.webp",thumb:"parts/thumb/wings/moss.webp"},{id:"sandstone",name:"사암빛 날개",element:"white",rarity:"common",img:"parts/wings/sandstone.webp",thumb:"parts/thumb/wings/sandstone.webp"},{id:"magma",name:"용암 날개",element:"fire",rarity:"rare",img:"parts/wings/magma.webp",thumb:"parts/thumb/wings/magma.webp"},{id:"frost",name:"빙하 날개",element:"ice",rarity:"rare",img:"parts/wings/frost.webp",thumb:"parts/thumb/wings/frost.webp"},{id:"pearl",name:"진주 날개",element:"ice",rarity:"rare",img:"parts/wings/pearl.webp",thumb:"parts/thumb/wings/pearl.webp"},{id:"storm",name:"뇌광 날개",element:"thunder",rarity:"epic",img:"parts/wings/storm.webp",thumb:"parts/thumb/wings/storm.webp"},{id:"gilded",name:"황금 날개",element:"gold",rarity:"epic",img:"parts/wings/gilded.webp",thumb:"parts/thumb/wings/gilded.webp"},{id:"tempest",name:"폭풍 날개",element:"thunder",rarity:"epic",img:"parts/wings/tempest.webp",thumb:"parts/thumb/wings/tempest.webp"},{id:"prism",name:"다이아 날개",element:"diamond",rarity:"legendary",img:"parts/wings/prism.webp",thumb:"parts/thumb/wings/prism.webp"},{id:"opal",name:"오팔 날개",element:"diamond",rarity:"legendary",img:"parts/wings/opal.webp",thumb:"parts/thumb/wings/opal.webp"}]},{id:"body",ko:"몸",parts:[{id:"ivory",name:"상아빛 비늘",element:"white",rarity:"common",img:"parts/body/ivory.webp",thumb:"parts/thumb/body/ivory.webp"},{id:"spotted",name:"점박이 비늘",element:"spotted",rarity:"common",img:"parts/body/spotted.webp",thumb:"parts/thumb/body/spotted.webp"},{id:"moss",name:"이끼빛 비늘",element:"forest",rarity:"common",img:"parts/body/moss.webp",thumb:"parts/thumb/body/moss.webp"},{id:"sandstone",name:"사암빛 비늘",element:"white",rarity:"common",img:"parts/body/sandstone.webp",thumb:"parts/thumb/body/sandstone.webp"},{id:"magma",name:"용암 비늘",element:"fire",rarity:"rare",img:"parts/body/magma.webp",thumb:"parts/thumb/body/magma.webp"},{id:"frost",name:"빙하 비늘",element:"ice",rarity:"rare",img:"parts/body/frost.webp",thumb:"parts/thumb/body/frost.webp"},{id:"pearl",name:"진주 비늘",element:"ice",rarity:"rare",img:"parts/body/pearl.webp",thumb:"parts/thumb/body/pearl.webp"},{id:"storm",name:"뇌광 비늘",element:"thunder",rarity:"epic",img:"parts/body/storm.webp",thumb:"parts/thumb/body/storm.webp"},{id:"gilded",name:"황금 비늘",element:"gold",rarity:"epic",img:"parts/body/gilded.webp",thumb:"parts/thumb/body/gilded.webp"},{id:"tempest",name:"폭풍 비늘",element:"thunder",rarity:"epic",img:"parts/body/tempest.webp",thumb:"parts/thumb/body/tempest.webp"},{id:"prism",name:"다이아 비늘",element:"diamond",rarity:"legendary",img:"parts/body/prism.webp",thumb:"parts/thumb/body/prism.webp"},{id:"opal",name:"오팔 비늘",element:"diamond",rarity:"legendary",img:"parts/body/opal.webp",thumb:"parts/thumb/body/opal.webp"}]},{id:"eyes",ko:"눈",parts:[{id:"ivory",name:"상아빛 눈",element:"white",rarity:"common",img:"parts/eyes/ivory.webp",thumb:"parts/thumb/eyes/ivory.webp"},{id:"spotted",name:"점박이 눈",element:"spotted",rarity:"common",img:"parts/eyes/spotted.webp",thumb:"parts/thumb/eyes/spotted.webp"},{id:"moss",name:"이끼빛 눈",element:"forest",rarity:"common",img:"parts/eyes/moss.webp",thumb:"parts/thumb/eyes/moss.webp"},{id:"sandstone",name:"사암빛 눈",element:"white",rarity:"common",img:"parts/eyes/sandstone.webp",thumb:"parts/thumb/eyes/sandstone.webp"},{id:"magma",name:"용암 눈",element:"fire",rarity:"rare",img:"parts/eyes/magma.webp",thumb:"parts/thumb/eyes/magma.webp"},{id:"frost",name:"빙하 눈",element:"ice",rarity:"rare",img:"parts/eyes/frost.webp",thumb:"parts/thumb/eyes/frost.webp"},{id:"pearl",name:"진주 눈",element:"ice",rarity:"rare",img:"parts/eyes/pearl.webp",thumb:"parts/thumb/eyes/pearl.webp"},{id:"storm",name:"뇌광 눈",element:"thunder",rarity:"epic",img:"parts/eyes/storm.webp",thumb:"parts/thumb/eyes/storm.webp"},{id:"gilded",name:"황금 눈",element:"gold",rarity:"epic",img:"parts/eyes/gilded.webp",thumb:"parts/thumb/eyes/gilded.webp"},{id:"tempest",name:"폭풍 눈",element:"thunder",rarity:"epic",img:"parts/eyes/tempest.webp",thumb:"parts/thumb/eyes/tempest.webp"},{id:"prism",name:"다이아 눈",element:"diamond",rarity:"legendary",img:"parts/eyes/prism.webp",thumb:"parts/thumb/eyes/prism.webp"},{id:"opal",name:"오팔 눈",element:"diamond",rarity:"legendary",img:"parts/eyes/opal.webp",thumb:"parts/thumb/eyes/opal.webp"}]},{id:"horns",ko:"뿔",parts:[{id:"ivory",name:"상아빛 뿔",element:"white",rarity:"common",img:"parts/horns/ivory.webp",thumb:"parts/thumb/horns/ivory.webp"},{id:"spotted",name:"점박이 뿔",element:"spotted",rarity:"common",img:"parts/horns/spotted.webp",thumb:"parts/thumb/horns/spotted.webp"},{id:"moss",name:"이끼빛 뿔",element:"forest",rarity:"common",img:"parts/horns/moss.webp",thumb:"parts/thumb/horns/moss.webp"},{id:"sandstone",name:"사암빛 뿔",element:"white",rarity:"common",img:"parts/horns/sandstone.webp",thumb:"parts/thumb/horns/sandstone.webp"},{id:"magma",name:"용암 뿔",element:"fire",rarity:"rare",img:"parts/horns/magma.webp",thumb:"parts/thumb/horns/magma.webp"},{id:"frost",name:"빙하 뿔",element:"ice",rarity:"rare",img:"parts/horns/frost.webp",thumb:"parts/thumb/horns/frost.webp"},{id:"pearl",name:"진주 뿔",element:"ice",rarity:"rare",img:"parts/horns/pearl.webp",thumb:"parts/thumb/horns/pearl.webp"},{id:"storm",name:"뇌광 뿔",element:"thunder",rarity:"epic",img:"parts/horns/storm.webp",thumb:"parts/thumb/horns/storm.webp"},{id:"gilded",name:"황금 뿔",element:"gold",rarity:"epic",img:"parts/horns/gilded.webp",thumb:"parts/thumb/horns/gilded.webp"},{id:"tempest",name:"폭풍 뿔",element:"thunder",rarity:"epic",img:"parts/horns/tempest.webp",thumb:"parts/thumb/horns/tempest.webp"},{id:"prism",name:"다이아 뿔",element:"diamond",rarity:"legendary",img:"parts/horns/prism.webp",thumb:"parts/thumb/horns/prism.webp"},{id:"opal",name:"오팔 뿔",element:"diamond",rarity:"legendary",img:"parts/horns/opal.webp",thumb:"parts/thumb/horns/opal.webp"}]},{id:"acc",ko:"장식",parts:[{id:"ivory",name:"상아빛 목걸이",element:"white",rarity:"common",img:"parts/acc/ivory.webp",thumb:"parts/thumb/acc/ivory.webp"},{id:"spotted",name:"점박이 목걸이",element:"spotted",rarity:"common",img:"parts/acc/spotted.webp",thumb:"parts/thumb/acc/spotted.webp"},{id:"moss",name:"이끼빛 목걸이",element:"forest",rarity:"common",img:"parts/acc/moss.webp",thumb:"parts/thumb/acc/moss.webp"},{id:"sandstone",name:"사암빛 목걸이",element:"white",rarity:"common",img:"parts/acc/sandstone.webp",thumb:"parts/thumb/acc/sandstone.webp"},{id:"magma",name:"용암 목걸이",element:"fire",rarity:"rare",img:"parts/acc/magma.webp",thumb:"parts/thumb/acc/magma.webp"},{id:"frost",name:"빙하 목걸이",element:"ice",rarity:"rare",img:"parts/acc/frost.webp",thumb:"parts/thumb/acc/frost.webp"},{id:"pearl",name:"진주 목걸이",element:"ice",rarity:"rare",img:"parts/acc/pearl.webp",thumb:"parts/thumb/acc/pearl.webp"},{id:"storm",name:"뇌광 목걸이",element:"thunder",rarity:"epic",img:"parts/acc/storm.webp",thumb:"parts/thumb/acc/storm.webp"},{id:"gilded",name:"황금 목걸이",element:"gold",rarity:"epic",img:"parts/acc/gilded.webp",thumb:"parts/thumb/acc/gilded.webp"},{id:"tempest",name:"폭풍 목걸이",element:"thunder",rarity:"epic",img:"parts/acc/tempest.webp",thumb:"parts/thumb/acc/tempest.webp"},{id:"prism",name:"다이아 목걸이",element:"diamond",rarity:"legendary",img:"parts/acc/prism.webp",thumb:"parts/thumb/acc/prism.webp"},{id:"opal",name:"오팔 목걸이",element:"diamond",rarity:"legendary",img:"parts/acc/opal.webp",thumb:"parts/thumb/acc/opal.webp"}]}],Jn=Object.fromEntries(ks.flatMap(i=>i.parts.map(t=>[`${i.id}:${t.id}`,t]))),$f=.8,qf={white:["white","spotted"],spotted:["spotted","white","forest"],forest:["forest","spotted"],fire:["fire","gold"],ice:["ice","white"],thunder:["thunder","gold"],golden:["gold","fire"],gold:["gold","fire"],diamond:["diamond","thunder"]},go={white:{ko:"하양",adj:"상아빛",color:"#FFF0D2",glow:"rgba(255,232,184,.6)",icon:"🤍"},spotted:{ko:"점박이",adj:"점무늬",color:"#A8EFDA",glow:"rgba(140,255,224,.55)",icon:"🩵"},forest:{ko:"숲",adj:"이끼빛",color:"#A6D37E",glow:"rgba(155,255,122,.55)",icon:"🌿"},fire:{ko:"불꽃",adj:"화염",color:"#FF9251",glow:"rgba(255,122,49,.65)",icon:"🔥"},ice:{ko:"얼음",adj:"서리",color:"#A6E4FF",glow:"rgba(122,230,255,.6)",icon:"❄️"},thunder:{ko:"번개",adj:"뇌광",color:"#BB8CFF",glow:"rgba(196,155,255,.6)",icon:"⚡"},gold:{ko:"황금",adj:"황금",color:"#FFD35C",glow:"rgba(255,198,58,.6)",icon:"👑"},golden:{ko:"황금",adj:"황금",color:"#FFD35C",glow:"rgba(255,198,58,.6)",icon:"👑"},diamond:{ko:"다이아",adj:"다이아",color:"#DFF3FF",glow:"rgba(198,245,255,.7)",icon:"💎"}},hh={common:50,rare:30,epic:15,legendary:5},al={common:0,rare:1,epic:2,legendary:3},Yf=["common","rare","epic","legendary"],Zf=Object.fromEntries(ks.map(i=>[i.id,i.parts]));function qu(i,t){return(qf[t]||[t]).includes(i)}function Kf(i,t){const e=i.reduce((s,r)=>s+hh[r.rarity],0);let n=t()*e;for(const s of i)if(n-=hh[s.rarity],n<0)return s;return i[i.length-1]}function Jf(i,t,e=Math.random){const n=Zf[i],s=e()<$f;let r=n.filter(a=>qu(a.element,t)===s);return r.length||(r=n),Kf(r,e)}function oc(i,t=Math.random){const e={};let n=0,s=0;for(const r of ks){const a=Jf(r.id,i,t);e[r.id]=a.id,n=Math.max(n,al[a.rarity]),qu(a.element,i)&&s++}return{egg:i,parts:e,rarity:Yf[n],affinity:s/ks.length}}function lc(i,t){return ks.map(e=>{const n=Jn[`${e.id}:${i.parts[e.id]}`];return{layer:e.id,layerKo:e.ko,part:n,url:t+n.img,rarity:n.rarity}})}function cc(i){return Pi[i.rarity]||Pi.common}function xi(i){const t=Jn[`body:${i.parts.body}`];return t&&t.element||i.egg}function Bs(i){return`${(go[xi(i)]||go[i.egg]||go.white).adj} 드래곤`}function Qf(i){const t=lc(i,"");return t.reduce((e,n)=>al[n.rarity]>al[e.rarity]?n:e,t[0])}const xo="dragon-survivor.save.v1",Zr=240,uh=320,dh=260,hc=[{id:"atk",name:"공격력",icon:"⚔️",unit:.06,max:25,base:80,growth:1.26,desc:i=>`모든 공격 피해 +${Math.round(i*6)}%`},{id:"aspd",name:"공격속도",icon:"💨",unit:.04,max:20,base:120,growth:1.3,desc:i=>`기본 공격 속도 +${Math.round(i*4)}%`},{id:"hp",name:"최대 체력",icon:"❤️",unit:.05,max:25,base:90,growth:1.26,desc:i=>`최대 체력 +${Math.round(i*5)}%`},{id:"move",name:"이동속도",icon:"👣",unit:.03,max:15,base:140,growth:1.3,desc:i=>`이동 속도 +${Math.round(i*3)}%`},{id:"magnet",name:"획득 범위",icon:"🧲",unit:.09,max:15,base:100,growth:1.28,desc:i=>`경험치 자석 범위 +${Math.round(i*9)}%`},{id:"gold",name:"골드 보너스",icon:"💰",unit:.05,max:20,base:130,growth:1.3,desc:i=>`골드 획득 +${Math.round(i*5)}%`}],ol=Object.fromEntries(hc.map(i=>[i.id,i]));function jf(i,t){const e=i.base*Math.pow(i.growth,t);return Math.round(e/10)*10}function tp(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const as=(i,t)=>Math.max(0,Math.min(t,Math.floor(Number(i)||0)));class ep{constructor(){this.gold=uh,this.gems=dh,this.perms={},this.dragons=[],this.nextSerial=1,this.activeId=null,this.best={time:0,wave:1,kills:0,level:1},this.runs=0,this.wins=0,this.pulls=0,this.pending=[],this.progress={cleared:0,selected:1},this.created=0,this.load()}load(){let t=null;try{const e=localStorage.getItem(xo);e&&(t=JSON.parse(e))}catch{t=null}if(t&&typeof t=="object"){this.gold=Math.max(0,Math.floor(Number(t.gold)||0)),this.gems=Math.max(0,Math.floor(Number(t.gems)||0)),this.perms={};for(const n of hc)this.perms[n.id]=as(t.perms&&t.perms[n.id],n.max);this.dragons=Array.isArray(t.dragons)?t.dragons.filter(n=>n&&n.parts&&n.egg).slice(0,Zr):[],this.nextSerial=Math.max(1,Math.floor(Number(t.nextSerial)||this.dragons.length+1)),this.activeId=t.activeId||null,this.best={...this.best,...t.best||{}},this.runs=as(t.runs,1e9),this.wins=as(t.wins,1e9),this.pulls=as(t.pulls,1e9),this.pending=Array.isArray(t.pending)?t.pending.filter(n=>n&&n.uid&&n.egg):[];const e=t.progress&&typeof t.progress=="object"?t.progress:{};this.progress={cleared:as(e.cleared,9999),selected:Math.max(1,as(e.selected,9999)||1)},this.created=Number(t.created)||0}if(this.progress.selected>this.progress.cleared+1&&(this.progress.selected=Math.max(1,this.progress.cleared+1)),this.dragons.length||this.seedStarter(),!this.findDragon(this.activeId)){const e=this.dragons.reduce((n,s)=>ll(s.rarity)>ll(n.rarity)?s:n,this.dragons[0]);this.activeId=e?e.id:null}this.save()}save(){try{localStorage.setItem(xo,JSON.stringify({v:1,gold:this.gold,gems:this.gems,perms:this.perms,dragons:this.dragons.slice(0,Zr),nextSerial:this.nextSerial,activeId:this.activeId,best:this.best,runs:this.runs,wins:this.wins,pulls:this.pulls,pending:this.pending,progress:this.progress,created:this.created||Date.now()}))}catch{}}seedStarter(){const t=tp(7),e=oc("spotted",t);e.rarity="common";const n=this.addDragon(e);this.activeId=n.id}addDragon(t){const e=this.nextSerial++,n={id:`d${e.toString(36)}${Date.now().toString(36)}`,serial:e,egg:t.egg,parts:{...t.parts},rarity:t.rarity,affinity:typeof t.affinity=="number"?t.affinity:1,ts:Date.now()};return this.dragons.unshift(n),this.dragons.length>Zr&&(this.dragons.length=Zr),this.save(),n}findDragon(t){return this.dragons.find(e=>e.id===t)||null}activeDragon(){return this.findDragon(this.activeId)||this.dragons[0]||null}setActive(t){return this.findDragon(t)?(this.activeId=t,this.save(),this.findDragon(t)):null}addPending(t){const e=`p${Date.now().toString(36)}${Math.random().toString(36).slice(2,7)}`;return this.pending.push({uid:e,egg:t,ts:Date.now()}),this.save(),e}takePending(t=0){if(!this.pending.length)return null;const[e]=this.pending.splice(t,1);return this.save(),e||null}addGold(t){const e=Math.max(0,Math.round(Number(t)||0));return this.gold+=e,this.save(),this.gold}addGems(t){const e=Math.max(0,Math.round(Number(t)||0));return this.gems+=e,this.save(),this.gems}canAfford(t=0,e=0){return this.gold>=t&&this.gems>=e}spend(t=0,e=0){return this.canAfford(t,e)?(this.gold-=t,this.gems-=e,this.save(),!0):!1}permLevel(t){return this.perms[t]||0}permNextCost(t){const e=ol[t];return!e||this.permLevel(t)>=e.max?1/0:jf(e,this.permLevel(t))}buyPerm(t){if(!ol[t])return!1;const n=this.permNextCost(t);return!Number.isFinite(n)||this.gold<n?!1:(this.gold-=n,this.perms[t]=this.permLevel(t)+1,this.save(),!0)}stageCleared(t){return Number(t)<=this.progress.cleared}stageUnlocked(t){return Number(t)<=Math.max(1,this.progress.cleared+1)}selectStage(t){const e=Math.max(1,Math.floor(Number(t)||1));return this.stageUnlocked(e)?(this.progress.selected=e,this.save(),!0):!1}completeStage(t){const e=Math.max(1,Math.floor(Number(t)||1));let n=null;return e>this.progress.cleared&&(this.progress.cleared=e,n=e+1),this.progress.selected<=e&&(this.progress.selected=e+1),this.save(),n}recordRun({time:t=0,wave:e=1,kills:n=0,level:s=1,win:r=!1}={}){this.runs+=1,r&&(this.wins+=1),this.best.time=Math.max(this.best.time,Math.floor(t)),this.best.wave=Math.max(this.best.wave,Math.floor(e)),this.best.kills=Math.max(this.best.kills,Math.floor(n)),this.best.level=Math.max(this.best.level,Math.floor(s)),this.save()}reset(){try{localStorage.removeItem(xo)}catch{}this.gold=uh,this.gems=dh,this.perms={},this.dragons=[],this.nextSerial=1,this.activeId=null,this.best={time:0,wave:1,kills:0,level:1},this.runs=0,this.wins=0,this.pulls=0,this.pending=[],this.progress={cleared:0,selected:1},this.seedStarter(),this.save()}}function ll(i){var t;return(t={common:0,rare:1,epic:2,legendary:3}[i])!=null?t:0}const yi=Math.PI*2,gr={fire:{ko:"불꽃",accent:"#ff7a2e",rgb:"255,132,52",hot:"255,236,176"},ice:{ko:"얼음",accent:"#8fe6ff",rgb:"150,228,255",hot:"245,253,255"},forest:{ko:"숲",accent:"#ffd85e",rgb:"255,214,112",hot:"255,248,208",leaf:"150,227,106"},thunder:{ko:"번개",accent:"#b48cff",rgb:"180,140,255",hot:"246,238,255"},gold:{ko:"황금",accent:"#ffcf4d",rgb:"255,206,80",hot:"255,247,206"},diamond:{ko:"다이아",accent:"#a9ecff",rgb:"172,236,255",hot:"255,255,255"},white:{ko:"하양",accent:"#ffe6c2",rgb:"255,232,198",hot:"255,255,255"},spotted:{ko:"점박이",accent:"#9ff5dc",rgb:"160,245,222",hot:"255,255,255"}};function Di(i,t){const e=document.createElement("canvas");return e.width=Math.max(1,Math.round(i)),e.height=Math.max(1,Math.round(t)),e}function np(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function uc(i){let t=2166136261;for(let e=0;e<i.length;e++)t^=i.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}const os=(i,t,e)=>i<t?t:i>e?e:i;function Yu(i,t=40){if(!i)return null;let e;try{e=i.getContext("2d",{willReadFrequently:!0}).getImageData(0,0,i.width,i.height).data}catch{return null}const n=i.width,s=i.height;let r=0,a=0,o=0;for(let l=0;l<s;l++)for(let c=0;c<n;c++)e[(l*n+c)*4+3]<t||(r+=c,a+=l,o++);return o<6?null:{x:r/o/n,y:a/o/s}}function Zu(i){const t=i.width,e=i.height;let n;try{n=i.getContext("2d",{willReadFrequently:!0}).getImageData(0,0,t,e).data}catch{return null}const s=new Float32Array(t).fill(1),r=new Float32Array(t).fill(0),a=new Float32Array(e).fill(0),o=new Float32Array(e).fill(1);let l=0,c=.5,h=1;for(let u=0;u<e;u++){const p=u/e;for(let v=0;v<t;v++){if(n[(u*t+v)*4+3]<26)continue;l++;const g=v/t;p<s[v]&&(s[v]=p),p>r[v]&&(r[v]=p),g>a[u]&&(a[u]=g),g<o[u]&&(o[u]=g),p<h&&(h=p,c=g)}}if(!l)return null;const d=[];for(let u=0;u<t;u+=2)s[u]<.94&&r[u]>0&&d.push({x:u/t,y:s[u]});const f=[];for(let u=0;u<e;u+=2)a[u]>.03&&f.push({x:a[u],y:u/e});return{crest:d,back:f,head:{x:c,y:h}}}const Qs=new Map;function ts(i,t){let e=Qs.get(i);if(!e)for(e=t(),Qs.set(i,e);Qs.size>24;)Qs.delete(Qs.keys().next().value);return e}function cl(i){return ts(`glow:${i}`,()=>{const e=Di(96,96),n=e.getContext("2d"),s=n.createRadialGradient(96/2,96/2,0,96/2,96/2,96/2);return s.addColorStop(0,"rgba(255,255,255,0.95)"),s.addColorStop(.16,`rgba(${i},0.92)`),s.addColorStop(.48,`rgba(${i},0.34)`),s.addColorStop(1,`rgba(${i},0)`),n.fillStyle=s,n.fillRect(0,0,96,96),e})}function Ku(i){return ts(`dot:${i}`,()=>{const e=Di(64,64),n=e.getContext("2d"),s=n.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);return s.addColorStop(0,`rgba(${i},0.95)`),s.addColorStop(.4,`rgba(${i},0.55)`),s.addColorStop(1,`rgba(${i},0)`),n.fillStyle=s,n.fillRect(0,0,64,64),e})}function hl(i){return ts(`star:${i}`,()=>{const e=Di(96,96),n=e.getContext("2d"),s=96/2,r=n.createRadialGradient(s,s,0,s,s,s);r.addColorStop(0,"rgba(255,255,255,0.8)"),r.addColorStop(.22,`rgba(${i},0.32)`),r.addColorStop(1,`rgba(${i},0)`),n.fillStyle=r,n.fillRect(0,0,96,96),n.globalCompositeOperation="lighter",n.fillStyle=`rgba(${i},0.95)`,n.beginPath();for(let a=0;a<8;a++){const o=-Math.PI/2+a*Math.PI/4,l=a%2===0?s*.96:s*.16,c=s+Math.cos(o)*l,h=s+Math.sin(o)*l;a===0?n.moveTo(c,h):n.lineTo(c,h)}return n.closePath(),n.fill(),e})}function ip(i){return ts(`shaft:${i}`,()=>{const n=Di(192,448),s=n.getContext("2d"),r=s.createLinearGradient(0,0,192,0);r.addColorStop(0,`rgba(${i},0)`),r.addColorStop(.16,`rgba(${i},0.08)`),r.addColorStop(.3,`rgba(${i},0.3)`),r.addColorStop(.42,`rgba(${i},0.62)`),r.addColorStop(.5,`rgba(${i},0.72)`),r.addColorStop(.58,`rgba(${i},0.62)`),r.addColorStop(.7,`rgba(${i},0.3)`),r.addColorStop(.84,`rgba(${i},0.08)`),r.addColorStop(1,`rgba(${i},0)`),s.fillStyle=r,s.fillRect(0,0,192,448);const a=s.createLinearGradient(0,0,0,448);return a.addColorStop(0,"rgba(0,0,0,0.95)"),a.addColorStop(.4,"rgba(0,0,0,0.55)"),a.addColorStop(.8,"rgba(0,0,0,0.12)"),a.addColorStop(1,"rgba(0,0,0,0)"),s.globalCompositeOperation="destination-in",s.fillStyle=a,s.fillRect(0,0,192,448),s.globalCompositeOperation="source-over",n})}function sp(i){return ts(`beam:${i}`,()=>{const n=Di(128,320),s=n.getContext("2d"),r=s.createLinearGradient(0,0,0,320);r.addColorStop(0,`rgba(${i},0.9)`),r.addColorStop(.55,`rgba(${i},0.4)`),r.addColorStop(1,`rgba(${i},0)`),s.fillStyle=r,s.fillRect(0,0,128,320);const a=s.createLinearGradient(0,0,128,0);return a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(.34,"rgba(0,0,0,0.45)"),a.addColorStop(.5,"rgba(0,0,0,1)"),a.addColorStop(.66,"rgba(0,0,0,0.45)"),a.addColorStop(1,"rgba(0,0,0,0)"),s.globalCompositeOperation="destination-in",s.fillStyle=a,s.fillRect(0,0,128,320),n})}function Ju(){return ts("snowflake",()=>{const t=Di(64,64),e=t.getContext("2d"),n=e.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.24,"rgba(240,248,255,0.92)"),n.addColorStop(.45,"rgba(198,222,242,0.8)"),n.addColorStop(.68,"rgba(160,190,215,0.42)"),n.addColorStop(.88,"rgba(140,172,200,0.14)"),n.addColorStop(1,"rgba(130,165,195,0)"),e.fillStyle=n,e.fillRect(0,0,64,64),t})}function Qu(i){return ts(`mist:${i}`,()=>{const e=Di(256,256),n=e.getContext("2d"),s=n.createRadialGradient(256/2,256/2,0,256/2,256/2,256/2);return s.addColorStop(0,`rgba(${i},0.55)`),s.addColorStop(.45,`rgba(${i},0.26)`),s.addColorStop(1,`rgba(${i},0)`),n.fillStyle=s,n.fillRect(0,0,256,256),e})}function Je(i,t){return i==="dot"?Ku(t):i==="snow"?Ju():i==="star"?hl(t):i==="beam"?sp(t):i==="shaft"?ip(t):i==="mist"?Qu(t):cl(t)}const Ci=new Set,rp=3;let vo=null;function ap(i){vo||(vo=Di(16,20));const t=vo.getContext("2d",{willReadFrequently:!0});t.clearRect(0,0,16,20);try{t.drawImage(i,0,0,16,20)}catch{return 0}const e=t.getImageData(0,0,16,20).data;let n=0;for(let s=0;s<e.length;s+=4)n+=e[s+3]*(1+s%11)+e[s];return n}class op{constructor(t,{element:e="white",profile:n=null,seed:s=1}={}){oh(this,"_loop",t=>{if(!this.running)return;if(!this.canvas.isConnected){this.stop();return}this.last||(this.last=t);let e=(t-this.last)/1e3;this.last=t,e>0||(e=0),e=Math.min(.05,e),this.t+=e,this.frames%30===29&&this._fit()&&this._init(),this.draw(e),this.frames++,this.raf=requestAnimationFrame(this._loop)});this.canvas=t,this.ctx=t.getContext("2d"),this.element=gr[e]||gr[e==="golden"?"gold":"white"],this.key=gr[e]?e:"white",this.profile=n,this.rand=np(s||1),this.reduce=!1;try{this.reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{}this.frames=0,this.t=0,this.running=!1,this.raf=0,this.last=0,this.W=0,this.H=0,this.k=1,this.parts=[],this.sparks=[],this.embers=[],this.flakes=[],this.puffs=[],this.motes=[],this.arcs=[],this.beams=[],this.mist=[],this.spawnAcc=0,this.nextBolt=.4,this._fit(),this._init()}_fit(){const t=this.canvas.getBoundingClientRect(),e=t.width||this.canvas.clientWidth||320,n=t.height||e*1.25;let s=1;try{s=Math.min(window.devicePixelRatio||1,2)}catch{s=1}const r=Math.min(s,520/Math.max(1,e)),a=Math.round(e*r),o=Math.round(n*r);if(a===this.W&&o===this.H)return!1;let l=!1;return this.W&&Math.abs(a/o-this.W/this.H)>.02&&(l=!0),this.W=a,this.H=o,this.canvas.width=a,this.canvas.height=o,this.k=Math.max(.55,a/360),l}_r(){return this.rand()}_edge(){const t=this.profile;return!t||!t.crest.length?null:t}_edgePick(t=.5){const e=this._edge();if(!e)return{x:.5,y:.4};let s=this._r()<t||!e.back.length?e.crest:e.back;if(this.key==="fire"||this.key==="thunder"||this.key==="gold"){const r=s.filter(a=>a.y<.82);r.length&&(s=r)}return s[Math.floor(this._r()*s.length)%s.length]}_init(){const t=this.W,e=this.H,n=this.k,s=()=>this._r();if(this.parts=[],this.sparks=[],this.embers=[],this.arcs=[],this.spawnAcc=0,this.nextBolt=.3+s()*.5,this.flakes=[],this.puffs=[],this.key==="ice"){const l=t*e,c=Math.round(os(l/2400,60,170)),h=Math.round(os(l/5200,30,76)),d=Math.round(os(l/34e3,7,14));for(let f=0;f<c;f++)this.flakes.push(this._newSnow(0,!0));for(let f=0;f<h;f++)this.flakes.push(this._newSnow(1,!0));for(let f=0;f<d;f++)this.puffs.push(this._newSnow(2,!0))}this.motes=[];const r=this.key==="white"||this.key==="spotted"?20:26;for(let l=0;l<r;l++)this.motes.push(this._newMote(!0));if(this.beams=[],this.key==="forest")for(let l=0;l<4;l++)this.beams.push({x:t*(.55+s()*.5),y:-e*(.04+s()*.06),w:(74+s()*74)*n,len:e*(1.1+s()*.45),a:.06+s()*.05,ang:.62+(s()-.5)*.2,ph:s()*yi});this.mist=[];const a=this.key==="ice",o=a?8:3;for(let l=0;l<o;l++)this.mist.push({x:s()*t,y:e*(a?.42+s()*.6:.45+s()*.5),r:(a?92+s()*108:110+s()*120)*n,sx:a?1.9+s()*1.3:1,sy:a?.4+s()*.26:1,a:a?.07+s()*.06:.03+s()*.05,sp:(a?24+s()*32:6+s()*14)*n,ph:s()*yi})}_newSnow(t,e=!1){const n=this.W,s=this.H,r=this.k,a=()=>this._r(),o=t===0?{r:(1.6+a()*2)*r,vy:(30+a()*40)*r,vx:-(5+a()*12)*r,sway:(9+a()*16)*r,a:.42+a()*.3}:t===1?{r:(5+a()*4)*r,vy:(40+a()*50)*r,vx:-(7+a()*16)*r,sway:(12+a()*24)*r,a:.55+a()*.3}:{r:(12+a()*13)*r,vy:(54+a()*50)*r,vx:-(18+a()*26)*r,sway:(22+a()*34)*r,a:.1+a()*.08};return{tier:t,x:e?a()*n:a()*n*1.15,y:e?a()*s:-30*r-a()*s*.25,...o,sw:1.05+a()*1.9,ph:a()*yi,tw:.5+a()*1.6}}_newMote(t=!1){const e=this.W,n=this.H,s=this.k,r=this.key!=="ice"&&this.key!=="forest",a=this._edgePick(.6);return{x:t?this._r()*e:(a.x+(this._r()-.5)*.1)*e,y:t?this._r()*n:a.y*n+(this._r()-.5)*n*.1,vx:(this._r()-.5)*10*s,vy:(r?-1:1)*(8+this._r()*22)*s,r:(1.6+this._r()*3.4)*s,ph:this._r()*yi,tw:.6+this._r()*1.8}}start(){return this.running?this:((!this.W||!this.H)&&this._fit(),this.reduce?(this._prewarm(),this.draw(1/60),this.frames=1,this):(this.running=!0,this.last=0,this.raf=requestAnimationFrame(this._loop),this))}stop(){return this.running=!1,this.raf&&cancelAnimationFrame(this.raf),this.raf=0,Ci.delete(this),this}_prewarm(){for(let t=0;t<60;t++)this.t+=1/30,this._step(1/30)}_step(t){const e=this.W,n=this.H,s=this.k,r=()=>this._r();if(this.key==="fire"){for(this.spawnAcc+=t*(70+90*s);this.spawnAcc>=1;){this.spawnAcc-=1;const a=this._edgePick(.62);this.parts.push({x:a.x*e+(r()-.5)*6*s,y:a.y*n+(r()-.5)*4*s,vx:(r()-.5)*26*s,vy:-(38+r()*62)*s,life:0,ttl:.34+r()*.5,w:(10+r()*15)*s,h:(20+r()*30)*s,ph:r()*yi})}for(let a=this.parts.length-1;a>=0;a--){const o=this.parts[a];if(o.life+=t,o.life>=o.ttl){this.parts.splice(a,1);continue}o.x+=(o.vx+Math.sin(this.t*7+o.ph)*20*s)*t,o.y+=o.vy*t,o.vy*=1-1.1*t}if(r()<t*16){const a=this._edgePick(.6);a.y<.86&&this.embers.push({x:a.x*e,y:a.y*n,vx:(r()-.5)*16*s,vy:-(26+r()*46)*s,life:0,ttl:1.4+r()*1.6,r:(1.3+r()*2.2)*s,ph:r()*yi})}for(let a=this.embers.length-1;a>=0;a--){const o=this.embers[a];if(o.life+=t,o.life>=o.ttl){this.embers.splice(a,1);continue}o.x+=(o.vx+Math.sin(this.t*2.4+o.ph)*12*s)*t,o.y+=o.vy*t}}if(this.key==="ice"){const a=Math.sin(this.t*.42)*.62+Math.sin(this.t*1.17+.8)*.38,o=l=>{const c=(l.tier===0?30:l.tier===1?22:15)*s*a;l.x+=(l.vx+c+Math.sin(this.t*l.sw+l.ph)*l.sway)*t,l.y+=l.vy*t};for(const l of this.flakes){o(l);const c=l.r*4+26*s;if(l.y>n+c||l.x<-c||l.x>e+c){const h=this._newSnow(l.tier,!1);l.x=h.x,l.y=-c,l.vx=h.vx,l.vy=h.vy,l.sway=h.sway,l.r=h.r,l.a=h.a,l.sw=h.sw,l.ph=h.ph,l.tw=h.tw}}for(const l of this.puffs){o(l);const c=l.r*3+40*s;if(l.y>n+c||l.x<-c||l.x>e+c){const h=this._newSnow(2,!1);l.x=h.x,l.y=-c,l.vx=h.vx,l.vy=h.vy,l.sway=h.sway,l.r=h.r,l.a=h.a,l.sw=h.sw,l.ph=h.ph}}}if(this.key==="thunder"){if(this.nextBolt-=t,this.nextBolt<=0){this.nextBolt=.24+r()*.85;for(let a=0;a<(r()<.35?2:1);a++){const o=this._edgePick(.5),l={x:o.x*e,y:o.y*n},c=-1.1+r()*2.2,h=[l];let{x:d,y:f}=l;const u=6+Math.floor(r()*5);for(let p=0;p<u;p++){const v=(5+r()*9)*s,m=c+(r()-.5)*1.9;d+=Math.cos(m)*v,f+=Math.sin(m)*v*.85+v*.25,h.push({x:d,y:f})}this.arcs.push({pts:h,life:0,ttl:.16+r()*.2,flick:r()*yi});for(let p=0;p<6;p++){const v=r()*yi,m=(50+r()*150)*s;this.sparks.push({x:d,y:f,vx:Math.cos(v)*m,vy:Math.sin(v)*m,life:0,ttl:.24+r()*.36,r:(.8+r()*1.6)*s})}}}for(let a=this.arcs.length-1;a>=0;a--)this.arcs[a].life+=t,this.arcs[a].life>=this.arcs[a].ttl&&this.arcs.splice(a,1);for(let a=this.sparks.length-1;a>=0;a--){const o=this.sparks[a];if(o.life+=t,o.life>=o.ttl){this.sparks.splice(a,1);continue}o.x+=o.vx*t,o.y+=o.vy*t,o.vx*=1-2.4*t,o.vy*=1-2.4*t}}if(this.key==="diamond"){if(r()<t*5.2){const a=this._edgePick(.55);this.arcs.push({x:a.x*e+(r()-.5)*26*s,y:a.y*n+(r()-.5)*26*s,s:(3+r()*7)*s,life:0,ttl:.34+r()*.42,hue:r()*360,rot:r()*.5})}for(let a=this.arcs.length-1;a>=0;a--)this.arcs[a].life+=t,this.arcs[a].life>=this.arcs[a].ttl&&this.arcs.splice(a,1)}if(this.key==="gold"){if(r()<t*3.2){const a=this._edgePick(.6);this.arcs.push({x:a.x*e+(r()-.5)*40*s,y:a.y*n+(r()-.5)*30*s,s:(6+r()*16)*s,life:0,ttl:.5+r()*.7})}for(let a=this.arcs.length-1;a>=0;a--)this.arcs[a].life+=t,this.arcs[a].life>=this.arcs[a].ttl&&this.arcs.splice(a,1)}for(const a of this.motes)if(a.x+=(a.vx+Math.sin(this.t*.9+a.ph)*7*s)*t,a.y+=a.vy*t,a.y<-20*s||a.y>n+20*s||a.x<-20*s||a.x>e+20*s){const o=this._newMote(!1);a.x=o.x,a.y=this.key==="ice"?-8*s:o.y,a.vx=o.vx,a.vy=o.vy,a.r=o.r,a.ph=o.ph,a.tw=o.tw}for(const a of this.mist)a.x+=a.sp*t,a.x-a.r*(a.sx||1)>e&&(a.x=-a.r*(a.sx||1))}draw(t){this._step(t);const e=this.ctx,n=this.W,s=this.H,r=this.k,a=this.element;e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.globalCompositeOperation="source-over",e.clearRect(0,0,n,s),e.imageSmoothingQuality="high";const o=cl(a.rgb),l=Ku(a.rgb),c=cl(a.hot),h=this._edge();if(h){const d=Math.max(1,Math.floor(h.crest.length/16));e.globalCompositeOperation="lighter";for(let f=0;f<h.crest.length;f+=d){const u=h.crest[f],p=f*.7,v=(this.key==="fire"?.16:.1)+(this.key==="fire"?.09:.05)*Math.sin(this.t*3.4+p)+.03*Math.sin(this.t*8.1+p*1.7);e.globalAlpha=Math.max(0,v);const m=(this.key==="fire"?34:26)*r;e.drawImage(o,u.x*n-m,u.y*s-m,m*2,m*2)}}if(this.key==="fire"?this._paintFire(e,o,c,r):this.key==="ice"?this._paintIce(e,l,r):this.key==="forest"?this._paintForest(e,l,r):this.key==="thunder"?this._paintThunder(e,o,c,r):this.key==="gold"?this._paintGold(e,o,l,r):this.key==="diamond"?this._paintDiamond(e,o,r):this._paintMist(e,l,r),this.key!=="fire"&&this.key!=="forest"){e.globalCompositeOperation="source-over";const d=Qu(a.rgb);for(const f of this.mist){const u=f.r*(f.sx||1),p=f.r*(f.sy||1);e.globalAlpha=f.a*(.8+.2*Math.sin(this.t*.5+f.ph)),e.drawImage(d,f.x-u,f.y-p,u*2,p*2)}}e.globalAlpha=1,e.globalCompositeOperation="source-over"}_paintFire(t,e,n,s){t.globalAlpha=1,this.W;for(const r of this.parts){const a=r.life/r.ttl,o=Math.sin(Math.PI*Math.min(1,a))**.7,l=r.h*(.55+.6*(1-a)),c=r.w*(.75+.4*(1-a)),h=Math.sin(this.t*6.4+r.ph)*c*.34,d=r.x,f=r.y+l;t.globalCompositeOperation="lighter",t.globalAlpha=.5*o,t.drawImage(e,d-c*.95,f-l*1.05,c*1.9,l*1.4),t.globalCompositeOperation="source-over",t.fillStyle=`rgba(255,116,28,${.42*o})`,t.beginPath(),t.moveTo(d-c*.5,f),t.bezierCurveTo(d-c*.46,f-l*.45,d-c*.16+h*.5,f-l*.78,d+h*.7,f-l),t.bezierCurveTo(d+c*.24+h*.5,f-l*.7,d+c*.48,f-l*.34,d+c*.5,f),t.closePath(),t.fill(),t.globalCompositeOperation="lighter",t.globalAlpha=.5*o;const u=c*.42;t.drawImage(n,d-u*.5,f-l*.62,u,l*.62)}t.globalCompositeOperation="lighter";for(const r of this.embers){const a=r.life/r.ttl,o=Math.sin(Math.PI*Math.min(1,a))*(.55+.45*Math.sin(this.t*9+r.ph));t.globalAlpha=os(o,0,1)*.85;const l=r.r*3.2;t.drawImage(e,r.x-l,r.y-l,l*2,l*2)}t.globalAlpha=1,t.globalCompositeOperation="source-over"}_paintIce(t,e,n){const s=this._faceZone(),r=Ju();t.globalCompositeOperation="source-over";for(const a of this.puffs){let o=a.a*(.74+.26*Math.sin(this.t*.7+a.ph));s&&(o*=this._faceFade(a.x,a.y,s,.7)),t.globalAlpha=o;const l=a.r*2.2;t.save(),t.translate(a.x,a.y),t.rotate(-.3),t.drawImage(r,-l*.72,-l*.52,l*1.44,l*1.04),t.restore()}for(const a of this.flakes){let o=a.a*(.76+.24*Math.sin(this.t*a.tw+a.ph));a.tier===1&&s&&(o*=this._faceFade(a.x,a.y,s,.3)),t.globalAlpha=o;const l=a.r*2.4;a.tier===1?(t.save(),t.translate(a.x,a.y),t.rotate(-.3+Math.sin(this.t*.4+a.ph)*.08),t.drawImage(r,-l*.6,-l*.5,l*1.2,l),t.restore()):t.drawImage(r,a.x-l*.5,a.y-l*.5,l,l)}t.globalCompositeOperation="lighter",t.globalAlpha=.16;for(const a of this.flakes){if(a.tier!==1)continue;const o=a.r*1.7;t.drawImage(e,a.x-o*.5,a.y-o*.5,o,o)}t.globalAlpha=1,t.globalCompositeOperation="source-over"}_paintForest(t,e,n){t.globalAlpha=1;const s=this.W,r=this.H;t.globalCompositeOperation="lighter";const a=t.createRadialGradient(s*.97,-r*.1,0,s*.97,-r*.1,Math.max(s,r)*.95);a.addColorStop(0,"rgba(255,240,190,0.32)"),a.addColorStop(.3,"rgba(255,232,166,0.15)"),a.addColorStop(.66,"rgba(255,224,148,0.04)"),a.addColorStop(1,"rgba(255,216,136,0)"),t.fillStyle=a,t.fillRect(0,0,s,r);const o=Je("shaft","255,234,176");for(const l of this.beams){const c=l.a*(.72+.28*Math.sin(this.t*.5+l.ph));t.save(),t.translate(l.x,l.y),t.rotate(l.ang+Math.sin(this.t*.35+l.ph)*.02),t.globalAlpha=c,t.drawImage(o,-l.w/2,0,l.w,l.len),t.restore()}this._carveFace(t,.6);for(const l of this.motes){const c=.35+.65*Math.abs(Math.sin(this.t*1.1+l.ph));t.globalAlpha=.42*c;const h=l.r*2.4;t.drawImage(e,l.x-h*.5,l.y-h*.5,h,h)}t.globalAlpha=1,t.globalCompositeOperation="source-over"}_faceZone(){const t=this.profile;return t?t.face?{x:t.face.x,y:t.face.y,rx:.3,ry:.24}:t.head?{x:os(t.head.x+.03,.1,.9),y:os(t.head.y+.14,.06,.92),rx:.3,ry:.24}:null:null}_faceFade(t,e,n,s=.7){const r=(t-n.x*this.W)/(n.rx*this.W),a=(e-n.y*this.H)/(n.ry*this.H),o=Math.min(1,Math.sqrt(r*r+a*a));return 1-s*.5*(1+Math.cos(Math.PI*o))}_carveFace(t,e=.55){const n=this._faceZone();if(!n)return;t.save(),t.globalCompositeOperation="destination-out",t.translate(n.x*this.W,n.y*this.H),t.scale(n.rx*this.W,n.ry*this.H);const s=t.createRadialGradient(0,0,0,0,0,1);s.addColorStop(0,`rgba(0,0,0,${e})`),s.addColorStop(.5,`rgba(0,0,0,${e*.72})`),s.addColorStop(.82,`rgba(0,0,0,${e*.22})`),s.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=s,t.fillRect(-1,-1,2,2),t.restore()}_paintThunder(t,e,n,s){t.globalAlpha=1;for(const r of this.arcs){const a=r.life/r.ttl,o=.62+.38*Math.abs(Math.sin(this.t*26+r.flick)),l=(1-a)**1.5*o,c=r.pts;t.globalCompositeOperation="lighter",t.lineJoin="round",t.lineCap="round",t.globalAlpha=l*.45,t.strokeStyle="rgba(150,102,255,0.9)",t.lineWidth=5.5*s,t.beginPath(),t.moveTo(c[0].x,c[0].y);for(let h=1;h<c.length;h++)t.lineTo(c[h].x,c[h].y);t.stroke(),t.globalAlpha=l,t.strokeStyle="rgba(250,246,255,0.95)",t.lineWidth=1.15*s,t.stroke()}t.globalCompositeOperation="lighter";for(const r of this.sparks){const a=r.life/r.ttl;t.globalAlpha=(1-a)*.85;const o=r.r*3;t.drawImage(n,r.x-o,r.y-o,o*2,o*2)}t.globalAlpha=1,t.globalCompositeOperation="source-over"}_paintGold(t,e,n,s){t.globalAlpha=1,this.W,this.H,t.globalCompositeOperation="lighter";for(const a of this.motes){const o=.3+.7*Math.abs(Math.sin(this.t*1.6+a.ph));t.globalAlpha=.5*o;const l=a.r*2.6;t.drawImage(n,a.x-l,a.y-l,l*2,l*2)}const r=hl("255,214,120");for(const a of this.arcs){const o=a.life/a.ttl,l=Math.sin(Math.PI*Math.min(1,o));t.globalAlpha=l*.9,t.drawImage(r,a.x-a.s,a.y-a.s,a.s*2,a.s*2)}t.globalAlpha=1,t.globalCompositeOperation="source-over"}_paintDiamond(t,e,n){t.globalAlpha=1;const s=hl("205,245,255");t.globalCompositeOperation="lighter";for(const r of this.arcs){const a=r.life/r.ttl,o=Math.sin(Math.PI*Math.min(1,a));t.save(),t.translate(r.x,r.y),t.rotate(r.rot+a*1.1);const l=r.s*(.55+.6*o);t.globalAlpha=o*.7,t.drawImage(s,-l,-l,l*2,l*2),t.restore();const c=(r.hue+a*140)%360;t.globalAlpha=o*.3,t.strokeStyle=`hsla(${c}, 100%, 86%, 0.9)`,t.lineWidth=.6*n,t.beginPath(),t.moveTo(r.x,r.y-r.s*.6),t.lineTo(r.x+r.s*.6,r.y),t.lineTo(r.x,r.y+r.s*.6),t.lineTo(r.x-r.s*.6,r.y),t.closePath(),t.stroke()}t.globalAlpha=1,t.globalCompositeOperation="source-over"}_paintMist(t,e,n){t.globalAlpha=1,t.globalCompositeOperation="source-over";for(const s of this.motes){const r=.3+.7*Math.abs(Math.sin(this.t*.9+s.ph));t.globalAlpha=.4*r;const a=s.r*2.6;t.drawImage(e,s.x-a,s.y-a,a*2,a*2)}t.globalAlpha=1}}function lp(i,t={}){if(!i||!i.getContext)return null;if(Ci.size>=rp){const n=Ci.values().next().value;n&&(n.stop(),Ci.delete(n))}const e=new op(i,t);return Ci.add(e),e.start(),e}function qs(i){for(const t of[...Ci])(!i||i.contains(t.canvas))&&(t.stop(),Ci.delete(t))}function cp(){return[...Ci].map(i=>({element:i.key,running:i.running,frames:i.frames,reduced:i.reduce,size:[i.W,i.H],flakes:i.flakes.length,puffs:i.puffs.length,checksum:ap(i.canvas)}))}const hp=18,Un=new Map,Tr=(()=>{try{const i=document.createElement("canvas").getContext("2d");return i.filter="blur(1px)",String(i.filter).indexOf("blur")===0}catch{return!1}})();function Cr(i,t){const e=document.createElement("canvas");return e.width=Math.max(1,Math.round(i)),e.height=Math.max(1,Math.round(t)),e}const js=new Map;function vn(i,t,e){const n=`${i}@${Math.round(t)}x${Math.round(e)}`;let s=js.get(n);if(!s||s.width!==Math.round(t)||s.height!==Math.round(e))for(s=Cr(t,e),js.set(n,s);js.size>24;)js.delete(js.keys().next().value);else s.getContext("2d").clearRect(0,0,s.width,s.height);return s}function ul(i){if(Un.has(i)){const e=Un.get(i);return Un.delete(i),Un.set(i,e),e}const t=new Promise(e=>{const n=new Image;n.decoding="async",n.onload=()=>e(n),n.onerror=()=>e(null),n.src=i});for(Un.set(i,t);Un.size>hp;){const e=Un.keys().next().value;Un.delete(e)}return t}async function dc(i,t,{small:e=!1}={}){const n=lc(i,t),s=[];for(const r of n){const a=e&&r.part.thumb?r.part.thumb:r.part.img,o=await ul(t+a);if(!o)return null;s.push({slot:r.layer,img:o})}return s}function up(i,t){return dc(i,t).then(()=>!0)}function dl(i,t,e,n,s="blur"){const r=vn(s,t,e),a=r.getContext("2d");return Tr&&(a.filter=`blur(${n}px)`),a.imageSmoothingQuality="high",a.drawImage(i,0,0,t,e),r}function La(i,t,e,n=0,s="alpha"){const r=vn(s,t,e),a=r.getContext("2d");return n&&Tr&&(a.filter=`blur(${n}px)`),a.drawImage(i,0,0,t,e),a.filter="none",a.globalCompositeOperation="source-in",a.fillStyle="#fff",a.fillRect(0,0,t,e),a.globalCompositeOperation="source-over",r}function fh(i,t,e="masked"){const n=vn(e,i.width,i.height),s=n.getContext("2d");return s.drawImage(i,0,0),s.globalCompositeOperation="destination-in",s.drawImage(t,0,0),n}function ju(i,t,e="sub"){const n=vn(e,i.width,i.height),s=n.getContext("2d");return s.drawImage(i,0,0),s.globalCompositeOperation="destination-out",s.drawImage(t,0,0),n}function dp(i){const e=Cr(12,15).getContext("2d",{willReadFrequently:!0});e.drawImage(i,0,0,12,15);const n=e.getImageData(0,0,12,15).data;let s=0;for(let r=0;r<n.length;r+=4)s+=(n[r]*.3+n[r+1]*.59+n[r+2]*.11)/255;return s/(n.length/4)}let _o=null;function fp(i,t){if(!_o){const r=Cr(128,128),a=r.getContext("2d"),o=a.createImageData(128,128);for(let l=0;l<o.data.length;l+=4){const c=118+Math.random()*20;o.data[l]=o.data[l+1]=o.data[l+2]=c,o.data[l+3]=255}a.putImageData(o,0,0),_o=r}const e=vn("grain",i,t),n=e.getContext("2d"),s=n.createPattern(_o,"repeat");return n.fillStyle=s,n.fillRect(0,0,i,t),e}function pp(i,t,e){const n=vn(e,i.width,i.height),s=n.getContext("2d");return s.drawImage(i,0,0),s.globalCompositeOperation="source-in",s.fillStyle=`rgb(${t})`,s.fillRect(0,0,n.width,n.height),s.globalCompositeOperation="source-over",n}function mp(i){let t=i>>>0||1;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function gp(i,t,e,n,s,r,a){const o=gr[s]||gr.white,l=mp(r),c=Math.min(t,e)/100,h=La(n.body,t,e,0,"auraMask");let d=null;if(a){const v=dl(h,t,e,Math.max(2,t*.022),"auraSoft");d=ju(v,h,"auraBand"),Rs(i,pp(d,o.rgb,"auraTint"),"screen",s==="fire"?.5:.36)}const f=(()=>{const v=vn("auraProf",80,100),m=v.getContext("2d",{willReadFrequently:!0});m.clearRect(0,0,80,100);for(const g of["body","horns","acc"])n[g]&&m.drawImage(n[g],0,0,80,100);return Zu(v)})(),u=(()=>{if(n.eyes){const v=vn("auraFace",80,100),m=v.getContext("2d",{willReadFrequently:!0});m.clearRect(0,0,80,100),m.drawImage(n.eyes,0,0,80,100);const g=Yu(v);if(g)return{x:g.x,y:g.y,rx:.3,ry:.24}}return f&&f.head?{x:f.head.x+.03,y:Math.min(.92,f.head.y+.14),rx:.3,ry:.24}:null})(),p=(v,m,g)=>{if(!u)return 1;const x=(v-u.x*t)/(u.rx*t),S=(m-u.y*e)/(u.ry*e),_=Math.min(1,Math.sqrt(x*x+S*S));return 1-g*.5*(1+Math.cos(Math.PI*_))};if(i.save(),i.globalCompositeOperation="lighter",s==="fire"){const v=Je("glow",o.rgb),m=Je("glow",o.hot);if(f){const x=Math.max(1,Math.floor(f.crest.length/14));for(let S=0;S<f.crest.length;S+=x){const _=f.crest[S];if(_.y>.86)continue;const y=13*c*(.7+l()*.7),b=30*c*(.7+l()*.8);i.globalAlpha=.34+l()*.16,i.drawImage(v,_.x*t-y/2,_.y*e-b*.72,y,b)}for(let S=0;S<9;S++){const _=f.crest[Math.floor(l()*f.crest.length)];if(!_||_.y>.88)continue;const y=_.x*t,b=_.y*e+2*c,M=(2.5+l()*4)*c,w=(6+l()*10)*c,C=(l()-.5)*M*.8;i.globalAlpha=.4+l()*.25,i.fillStyle="rgba(255,124,34,1)",i.beginPath(),i.moveTo(y-M*.5,b),i.bezierCurveTo(y-M*.42,b-w*.45,y-M*.1+C,b-w*.8,y+C,b-w),i.bezierCurveTo(y+M*.2+C,b-w*.66,y+M*.44,b-w*.3,y+M*.5,b),i.closePath(),i.fill(),i.globalAlpha=.5+l()*.3,i.drawImage(m,y-M*.22,b-w*.62,M*.44,w*.58)}}const g=i.createLinearGradient(0,0,t*.75,e*.7);g.addColorStop(0,"rgba(255,150,60,0.16)"),g.addColorStop(.55,"rgba(255,110,40,0.05)"),g.addColorStop(1,"rgba(255,90,30,0)"),i.globalAlpha=1,i.fillStyle=g,i.fillRect(0,0,t,e)}else if(s==="ice"){const v=Je("dot",o.rgb),m=Je("snow",o.rgb),g=Je("mist",o.rgb);i.globalCompositeOperation="source-over";for(let x=0;x<5;x++){const S=(60+l()*80)*c,_=S*(.2+l()*.16);i.globalAlpha=.05+l()*.05,i.drawImage(g,l()*t-S*.5,e*(.45+l()*.6)-_*.5,S,_)}for(let x=0;x<90;x++){const S=l(),_=S>.93,y=S>.55&&!_,b=_?(6+l()*8)*c:y?(2.2+l()*2.4)*c:(1+l()*1.6)*c,M=l()*t,w=l()*e;let C=_?.07+l()*.06:y?.34+l()*.34:.26+l()*.3;(_||y)&&(C*=p(M,w,_?.72:.4)),i.globalAlpha=C;const T=b*(_?2.6:3.1);i.drawImage(m,M-T*.5,w-T*.5,T,T)}i.globalCompositeOperation="lighter";for(let x=0;x<16;x++){const S=(1.4+l()*2)*c,_=l()*t,y=l()*e;i.globalAlpha=(.2+l()*.25)*p(_,y,.5),i.drawImage(v,_-S*1.6,y-S*1.6,S*3.2,S*3.2)}}else if(s==="forest"){const v=Je("dot",o.rgb),m=Je("mist","255,236,182"),g=vn("auraLight",t,e),x=g.getContext("2d");x.clearRect(0,0,t,e);const S=t*.93,_=-e*.06,y=Math.max(t,e)*.95,b=x.createRadialGradient(S,_,0,S,_,y);b.addColorStop(0,"rgba(255,242,196,0.34)"),b.addColorStop(.28,"rgba(255,234,172,0.16)"),b.addColorStop(.6,"rgba(255,226,150,0.055)"),b.addColorStop(1,"rgba(255,216,132,0)"),x.fillStyle=b,x.fillRect(0,0,t,e);const M=x.createRadialGradient(t*.74,e*.05,0,t*.74,e*.05,y*.55);if(M.addColorStop(0,"rgba(255,238,178,0.1)"),M.addColorStop(.55,"rgba(255,228,150,0.04)"),M.addColorStop(1,"rgba(255,220,140,0)"),x.fillStyle=M,x.fillRect(0,0,t,e),u){x.save(),x.globalCompositeOperation="destination-out",x.translate(u.x*t,u.y*e),x.scale(u.rx*t*1.1,u.ry*e*1.15);const w=x.createRadialGradient(0,0,0,0,0,1);w.addColorStop(0,"rgba(0,0,0,0.82)"),w.addColorStop(.55,"rgba(0,0,0,0.5)"),w.addColorStop(1,"rgba(0,0,0,0)"),x.fillStyle=w,x.fillRect(-1,-1,2,2),x.restore()}i.globalAlpha=1,i.drawImage(g,0,0);for(let w=0;w<26;w++){const C=(1.2+l()*2.2)*c,T=l()*t,I=l()*e;i.globalAlpha=(.18+l()*.3)*p(T,I,.6),i.drawImage(v,T-C*1.6,I-C*1.6,C*3.2,C*3.2)}for(let w=0;w<3;w++){const C=(26+l()*34)*c,T=C*(.5+l()*.3);i.globalAlpha=.045+l()*.035,i.drawImage(m,l()*t-C*.5,e*(.3+l()*.55)-T*.5,C,T)}}else if(s==="thunder"){const v=Je("glow",o.hot),m=Je("glow",o.rgb);if(f){const g=Math.max(1,Math.floor(f.crest.length/10));for(let x=0;x<f.crest.length;x+=g){const S=f.crest[x],_=(16+l()*12)*c;i.globalAlpha=.16+l()*.12,i.drawImage(m,S.x*t-_,S.y*e-_,_*2,_*2)}}for(let g=0;g<14;g++){const x=(1.4+l()*2.6)*c;i.globalAlpha=.4+l()*.5,i.drawImage(v,l()*t-x,l()*e-x,x*2,x*2)}}else if(s==="gold"){const v=Je("glow",o.rgb),m=Je("star","255,216,120"),g=f?f.head:{x:.35,y:.22},x=96*c;i.globalAlpha=.22,i.drawImage(v,g.x*t-x,g.y*e-x,x*2,x*2);for(let _=0;_<7;_++){const y=(2.5+l()*6)*c,b=l()*t,M=l()*e*.9;i.globalAlpha=.45+l()*.45,i.drawImage(m,b-y,M-y,y*2,y*2)}const S=Je("dot",o.rgb);for(let _=0;_<20;_++){const y=(1.6+l()*3.6)*c;i.globalAlpha=.35+l()*.45,i.drawImage(S,l()*t-y,l()*e-y,y*2,y*2)}}else if(s==="diamond"){const v=Je("star","210,245,255"),m=Je("dot",o.rgb);for(let g=0;g<6;g++){const x=(1.1+l()*2)*c;i.globalAlpha=.3+l()*.2,i.drawImage(v,l()*t-x,l()*e*.9-x,x*2,x*2)}for(let g=0;g<10;g++){const x=(1.2+l()*2.6)*c;i.globalAlpha=.25+l()*.3,i.drawImage(m,l()*t-x,l()*e*.92-x,x*2,x*2)}}else{const v=Je("mist",o.rgb);for(let g=0;g<3;g++){const x=(50+l()*60)*c;i.globalAlpha=.1+l()*.08,i.drawImage(v,l()*t-x,e*(.55+l()*.35)-x,x*2,x*2)}const m=Je("dot",o.rgb);for(let g=0;g<14;g++){const x=(1.6+l()*3.2)*c;i.globalAlpha=.25+l()*.35,i.drawImage(m,l()*t-x,l()*e*.92-x,x*2,x*2)}}return i.restore(),d}function Rs(i,t,e,n){i.save(),i.globalCompositeOperation=e,i.globalAlpha=n,i.drawImage(t,0,0),i.restore()}function xp(i,t,{finish:e=!0,grain:n=!0,element:s=null,seed:r=0}={}){const a=i.width,o=i.height,l=i.getContext("2d"),c={};for(const M of t)c[M.slot]=M.img;if(l.clearRect(0,0,a,o),l.imageSmoothingQuality="high",!c.bg)return!1;l.drawImage(c.bg,0,0,a,o);for(const M of["wings","body","eyes","horns","acc"]){const w=c[M];w&&l.drawImage(w,0,0,a,o)}if(s&&s!=="none"&&c.body&&gp(l,a,o,c,s,r,Tr),!e||!Tr||!c.body)return!0;const h=dl(c.bg,a,o,Math.max(2,a*.03),"env"),d=La(c.body,a,o,0,"bodyCrisp"),f=La(c.body,a,o,Math.max(1.5,a*.006),"bodySoft"),u=ju(f,d,"band"),p=fh(h,u,"rim");Rs(l,p,"screen",.42);const v=(()=>{const M=vn("wrapMask",a,o),w=M.getContext("2d");return w.fillStyle="#fff",w.fillRect(0,0,a,o),w.globalCompositeOperation="destination-out",w.drawImage(dl(La(c.body,a,o,0,"bodyCrisp2"),a,o,Math.max(2,a*.012),"bodyBlur"),0,0),w.globalCompositeOperation="destination-in",w.drawImage(d,0,0),M})();Rs(l,fh(h,v,"wrap"),"lighter",.34);const m=dp(h),g=vn("tone",a,o),x=g.getContext("2d");x.filter=`brightness(${Math.min(2.4,1/Math.max(.2,m))})`,x.drawImage(h,0,0),Rs(l,g,"multiply",.3);const S=vn("bloom",a,o),_=S.getContext("2d");_.filter=`brightness(1.55) contrast(1.85) blur(${Math.max(2,a*.018)}px)`,_.drawImage(i,0,0),Rs(l,S,"screen",.28);const y=l.createLinearGradient(0,o*.8,0,o);y.addColorStop(0,"rgba(255,255,255,1)"),y.addColorStop(1,"rgba(96,96,104,1)"),l.save(),l.globalCompositeOperation="multiply",l.fillStyle=y,l.fillRect(0,o*.8,a,o*.2),l.restore(),n&&Rs(l,fp(a,o),"overlay",.055);const b=l.createRadialGradient(a*.5,o*.44,Math.min(a,o)*.18,a*.5,o*.44,Math.max(a,o)*.78);return b.addColorStop(0,"rgba(255,255,255,1)"),b.addColorStop(.55,"rgba(238,238,238,1)"),b.addColorStop(1,"rgba(150,150,154,1)"),l.save(),l.globalCompositeOperation="multiply",l.fillStyle=b,l.fillRect(0,0,a,o),l.restore(),!0}function td(i,t,e,n={}){const s=vn("work",t,e);if(!xp(s,i,n))return"";const a=vn("out",t,e),o=a.getContext("2d");Tr&&(o.filter="contrast(1.03) saturate(1.04)"),o.drawImage(s,0,0);try{const l=a.toDataURL("image/webp",.9);return l&&l.length>64?l:a.toDataURL("image/png")}catch{return""}}const ls=new Map;async function vp(i,t,e=480){const n=`${i.id}@${e}`;if(ls.has(n))return ls.get(n);const s=await dc(i,t);if(!s)return"";const r=Math.round(Math.min(640,Math.max(320,e))),a=xi(i),o=td(s,r,Math.round(r*5/4),{grain:!0,element:a,seed:uc(`${i.parts.body}|${i.parts.horns}|${i.parts.acc}`)});if(ed(6),o)for(ls.set(n,o);ls.size>6;)ls.delete(ls.keys().next().value);return o}const cs=new Map;async function _p(i,t){const e=`${i.parts.body}|${i.parts.horns}|${i.parts.acc}`;if(cs.has(e))return cs.get(e);const n=Cr(80,100),s=n.getContext("2d",{willReadFrequently:!0});let r=!1;for(const o of["body","horns","acc"]){const l=Jn[`${o}:${i.parts[o]}`];if(!l)continue;const c=await ul(t+l.img);c&&(s.drawImage(c,0,0,80,100),r=!0)}const a=r?Zu(n):null;if(a){const o=Jn[`eyes:${i.parts.eyes}`];if(o){const l=await ul(t+o.img);if(l){const c=Cr(80,100);c.getContext("2d",{willReadFrequently:!0}).drawImage(l,0,0,80,100);const d=Yu(c);d&&(a.face=d)}}for(cs.set(e,a);cs.size>24;)cs.delete(cs.keys().next().value)}return a}function ed(i=6){for(;Un.size>i;)Un.delete(Un.keys().next().value)}const Mo=new Map,nd="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";async function id(i,t,e=240){const n=`${i.id}@${e}`;if(Mo.has(n))return Mo.get(n);const s=await dc(i,t,{small:e<=256});if(!s)return"";const r=td(s,e,Math.round(e*5/4),{grain:e>256,element:xi(i),seed:uc(`${i.parts.body}|${i.parts.horns}|${i.parts.acc}`)});return r&&Mo.set(n,r),r}const Mp={common:1,rare:1.18,epic:1.42,legendary:1.75},zn={fire:{ko:"불꽃",icon:"🔥",color:"#ff8a3c",glow:"rgba(255,138,60,.65)",basicName:"관통 화염구",basicDesc:"가장 가까운 적을 향해 꿰뚫는 화염구를 쏘고, 명중한 적을 불태웁니다.",skillName:"작열의 오라",skillDesc:"드래곤 주위가 불타는 고리로 덮여, 닿는 모든 적에게 지속 피해를 줍니다.",base:{hp:108,atk:14,aspd:1.12,crit:.05,speed:5},skill:{kind:"aura",cd:.8,radius:3.1,mult:.5,label:"화상"}},ice:{ko:"얼음",icon:"❄️",color:"#8fe6ff",glow:"rgba(143,230,255,.6)",basicName:"서리 파편",basicDesc:"부채꼴로 얼음 파편 3개를 흩뿌려 적을 느려지게 합니다.",skillName:"빙결의 회오리",skillDesc:"넓은 냉기 고리가 퍼지며 적을 얼려 이동 속도를 크게 떨어뜨립니다.",base:{hp:116,atk:11.5,aspd:1.2,crit:.05,speed:4.9},skill:{kind:"blizzard",cd:1.1,radius:4.4,mult:.42,slow:.5,label:"빙결"}},thunder:{ko:"번개",icon:"⚡",color:"#bb8cff",glow:"rgba(187,140,255,.65)",basicName:"뇌광 탄환",basicDesc:"매우 빠른 번개 탄을 연사합니다.",skillName:"연쇄 번개",skillDesc:"번개가 적들 사이를 튕기며 최대 4명에게 연쇄 피해를 줍니다.",base:{hp:100,atk:12,aspd:1.42,crit:.06,speed:5.3},skill:{kind:"chain",cd:3,radius:6.5,mult:.95,jumps:4,label:"감전"}},forest:{ko:"숲",icon:"🌿",color:"#a6d37e",glow:"rgba(166,211,126,.6)",basicName:"가시 잎사귀",basicDesc:"적을 추적하는 가시 잎을 날려 보냅니다.",skillName:"독 포자 & 재생",skillDesc:"독 포자를 퍼뜨려 지속 피해를 주고, 드래곤은 매초 체력을 회복합니다.",base:{hp:132,atk:10.5,aspd:1.15,crit:.04,speed:4.8},skill:{kind:"spores",cd:1,radius:3.4,mult:.3,regen:.018,label:"독"}},gold:{ko:"황금",icon:"👑",color:"#ffd35c",glow:"rgba(255,211,92,.65)",basicName:"황금 파동",basicDesc:"무겁고 느리지만 강력한 황금 구체를 발사합니다.",skillName:"황금 방패",skillDesc:"보호막을 얻고, 황금 충격파로 주변을 밀쳐내며 골드를 더 얻습니다.",base:{hp:128,atk:16.5,aspd:.92,crit:.05,speed:4.7},skill:{kind:"shield",cd:4.2,radius:3.8,mult:.75,shield:.22,gold:.12,label:"보호막"}},diamond:{ko:"다이아",icon:"💎",color:"#dff3ff",glow:"rgba(223,243,255,.7)",basicName:"프리즘 랜스",basicDesc:"관통력 높은 프리즘 창을 발사하며 치명타 확률이 높습니다.",skillName:"스타버스트",skillDesc:"여덟 갈래 프리즘 광선이 사방으로 뻗어 적을 꿰뚫습니다.",base:{hp:96,atk:13,aspd:1.18,crit:.12,speed:5.1},skill:{kind:"starburst",cd:3.2,radius:7,mult:.72,rays:8,label:"관통"}},white:{ko:"하양",icon:"🤍",color:"#ffe6c2",glow:"rgba(255,230,194,.6)",basicName:"빛의 깃털",basicDesc:"빠른 빛의 깃털을 쏘아 적을 밀쳐냅니다.",skillName:"성스러운 파동",skillDesc:"충격파가 퍼지며 주변 적을 강하게 밀어내고 피해를 줍니다.",base:{hp:112,atk:11,aspd:1.34,crit:.05,speed:5.2},skill:{kind:"shockwave",cd:2.6,radius:4.6,mult:.66,push:5.5,label:"밀치기"}},spotted:{ko:"점박이",icon:"🩵",color:"#9ff5dc",glow:"rgba(159,245,220,.6)",basicName:"튕기는 구슬",basicDesc:"적에 부딪히면 튕겨 나가는 에너지 구슬을 발사합니다.",skillName:"질풍 가속",skillDesc:"순간적으로 이동·공격 속도가 폭발하고, 회전 구슬이 주변을 지킵니다.",base:{hp:104,atk:11,aspd:1.26,crit:.05,speed:5.6},skill:{kind:"haste",cd:5,radius:2.6,mult:.5,haste:.55,label:"가속"}}},yp={bg:{key:"move",label:"이동속도",unit:.03},wings:{key:"aspd",label:"공격속도",unit:.05},body:{key:"hp",label:"최대 체력",unit:.06},eyes:{key:"crit",label:"치명타",unit:.03},horns:{key:"skill",label:"스킬 피해",unit:.08},acc:{key:"gold",label:"골드 획득",unit:.06}},Sp={common:1,rare:1.4,epic:1.9,legendary:2.5},bp={bg:"배경",wings:"날개",body:"몸",eyes:"눈",horns:"뿔",acc:"장식"};function sd(i){return["wings","body","eyes","horns","acc","bg"].map(t=>{const e=Jn[`${t}:${i.parts[t]}`],n=yp[t],s=Sp[e?e.rarity:"common"]||1,r=n.unit*s*100;return{slot:t,slotKo:bp[t],name:e?e.name:"-",element:e?e.element:"white",rarity:e?e.rarity:"common",key:n.key,label:n.label,pct:Math.round(r*10)/10}})}function wp(i){return i.reduce((t,e)=>t+e.pct,0)/100}function Ds(i,{perms:t={},run:e=null}={}){const n=xi(i),s=zn[n]||zn.white,r=Mp[i.rarity]||1,a=sd(i),o=_=>wp(a.filter(y=>y.key===_)),l=(_,y)=>(t[_]||0)*y,c=e||{},h=_=>c.levels&&c.levels[_]||0,d=o("hp")+l("hp",hs.hp)+h("maxhp")*.18,f=l("atk",hs.atk)+h("atk")*.22+(c.skillBoost||0)*0,u=o("aspd")+l("aspd",hs.aspd)+h("aspd")*.15+(c.haste||0),p=o("move")+l("move",hs.move)+h("move")*.12,v=o("crit")+h("crit")*.07,m=o("skill")+h("skill")*.25,g=o("gold")+l("gold",hs.gold)+h("gold")*.25,x=s.base.hp*r*(1+d);return{element:n,elementMeta:s,rarity:i.rarity,rarityMult:r,parts:a,maxHp:Math.round(x),atk:s.base.atk*r*(1+f),aspd:s.base.aspd*(1+u),crit:Math.min(.85,s.base.crit+v),critMul:1.9+(i.rarity==="legendary"?.25:0),speed:s.base.speed*(1+p),magnet:4.2*(1+l("magnet",hs.magnet)+h("magnet")*.35),skillMult:1+m,skillRadius:1+h("skillSize")*.18,skillCd:Math.max(.45,1-h("cdr")*.08),goldMul:1+g,xpMul:1+h("gold")*.1,pierce:h("pierce"),projectiles:1+h("proj"),regen:h("regen")*.007,evolved:h("evolve")>0,attackRange:13,skill:s.skill,basicName:s.basicName,skillName:s.skillName}}const hs=Object.fromEntries(Object.values(ol).map(i=>[i.id,i.unit]));const fc="187",Ep=0,ph=1,Ap=2,Ia=1,Tp=2,fr=3,$n=0,_n=1,Ce=2,Ns=0,xr=1,te=2,mh=3,gh=4,Cp=5,Ps=100,Rp=101,Pp=102,Lp=103,Ip=104,Dp=200,Np=201,Up=202,Fp=203,rd=204,ad=205,Op=206,kp=207,Bp=208,zp=209,Gp=210,Hp=211,Vp=212,Wp=213,Xp=214,fl=0,pl=1,ml=2,Rr=3,gl=4,xl=5,vl=6,_l=7,pc=0,$p=1,qp=2,fi=0,od=1,ld=2,cd=3,hd=4,ud=5,dd=6,fd=7,pd=300,zs=301,Pr=302,yo=303,So=304,Lr=1e3,Gn=1001,Ml=1002,en=1003,Yp=1004,Kr=1005,on=1006,bo=1007,jn=1008,wn=1009,md=1010,gd=1011,Ir=1012,mc=1013,ei=1014,Hn=1015,ni=1016,gc=1017,xc=1018,Gs=1020,xd=35902,vd=35899,_d=1021,Md=1022,Vn=1023,Li=1026,Ri=1027,vc=1028,_c=1029,Ki=1030,Mc=1031,yc=1033,Da=33776,Na=33777,Ua=33778,Fa=33779,yl=35840,Sl=35841,bl=35842,wl=35843,El=36196,Al=37492,Tl=37496,Cl=37488,Rl=37489,Ba=37490,Pl=37491,Ll=37808,Il=37809,Dl=37810,Nl=37811,Ul=37812,Fl=37813,Ol=37814,kl=37815,Bl=37816,zl=37817,Gl=37818,Hl=37819,Vl=37820,Wl=37821,Xl=36492,$l=36494,ql=36495,Yl=36283,Zl=36284,za=36285,Kl=36286,Zp=3200,Ga=0,Kp=1,Qn="",gn="srgb",Ha="srgb-linear",Va="linear",we="srgb",wo=7680,Jp=519,Qp=512,jp=513,t0=514,yd=515,e0=516,n0=517,Sd=518,bd=519,wd=35044,An=35048,xh="300 es",Wn=2e3,Dr=2001;function i0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Wa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function s0(){const i=Wa("canvas");return i.style.display="block",i}const vh={};function Xa(...i){const t="THREE."+i.shift();console.log(t,...i)}function Ed(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Zt(...i){i=Ed(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ve(...i){i=Ed(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Oa(...i){const t=i.join(" ");t in vh||(vh[t]=!0,Zt(...i))}function r0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const a0={[fl]:fl,[ml]:vl,[gl]:gl,[Rr]:xl,[pl]:pl,[vl]:ml,[_l]:_l,[xl]:Rr};class es{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Eo=Math.PI/180,Jl=180/Math.PI;function Ni(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function de(i,t,e){return Math.max(t,Math.min(e,i))}function o0(i,t){return(i%t+t)%t}function Ao(i,t,e){return(1-e)*i+e*t}function l0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function eo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ad(i,t){if(t.constructor===Float32Array)return i;const e=eo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Td(i,t){if(t.constructor===Float32Array)return i;const e=eo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const $c=class $c{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$c.prototype.isVector2=!0;let bt=$c;class ns{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[a+0],u=r[a+1],p=r[a+2],v=r[a+3];if(d!==v||l!==f||c!==u||h!==p){let m=l*f+c*u+h*p+d*v;m<0&&(f=-f,u=-u,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){const x=Math.acos(m),S=Math.sin(x);g=Math.sin(g*x)/S,o=Math.sin(o*x)/S,l=l*g+f*o,c=c*g+u*o,h=h*g+p*o,d=d*g+v*o}else{l=l*g+f*o,c=c*g+u*o,h=h*g+p*o,d=d*g+v*o;const x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],f=r[a+1],u=r[a+2],p=r[a+3];return t[e]=o*p+h*d+l*u-c*f,t[e+1]=l*p+h*f+c*d-o*u,t[e+2]=c*p+h*u+o*f-l*d,t[e+3]=h*p-o*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),f=l(n/2),u=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"YXZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"ZXY":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"ZYX":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"YZX":this._x=f*h*d+c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d-f*u*p;break;case"XZY":this._x=f*h*d-c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d+f*u*p;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+o+d;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>d){const u=2*Math.sqrt(1+n-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>d){const u=2*Math.sqrt(1+o-n-d);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{const u=2*Math.sqrt(1+d-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const qc=class qc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_h.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_h.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return To.copy(this).projectOnVector(t),this.sub(To)}reflect(t){return this.sub(To.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};qc.prototype.isVector3=!0;let F=qc;const To=new F,_h=new ns,Yc=class Yc{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],p=n[8],v=s[0],m=s[3],g=s[6],x=s[1],S=s[4],_=s[7],y=s[2],b=s[5],M=s[8];return r[0]=a*v+o*x+l*y,r[3]=a*m+o*S+l*b,r[6]=a*g+o*_+l*M,r[1]=c*v+h*x+d*y,r[4]=c*m+h*S+d*b,r[7]=c*g+h*_+d*M,r[2]=f*v+u*x+p*y,r[5]=f*m+u*S+p*b,r[8]=f*g+u*_+p*M,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,f=o*l-h*r,u=c*r-a*l,p=e*d+n*f+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=d*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=u*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Oa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Co.makeScale(t,e)),this}rotate(t){return Oa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Co.makeRotation(-t)),this}translate(t,e){return Oa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Co.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Yc.prototype.isMatrix3=!0;let Qt=Yc;const Co=new Qt,Mh=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yh=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function c0(){const i={enabled:!0,workingColorSpace:Ha,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===we&&(s.r=pi(s.r),s.g=pi(s.g),s.b=pi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===we&&(s.r=Us(s.r),s.g=Us(s.g),s.b=Us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qn?Va:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ha]:{primaries:t,whitePoint:n,transfer:Va,toXYZ:Mh,fromXYZ:yh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:t,whitePoint:n,transfer:we,toXYZ:Mh,fromXYZ:yh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),i}const me=c0();function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let us;class h0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{us===void 0&&(us=Wa("canvas")),us.width=t.width,us.height=t.height;const s=us.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=us}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){const e=Wa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=pi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(pi(e[n]/255)*255):e[n]=pi(e[n]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let u0=0;class Sc{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=Ni(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ro(s[a].image)):r.push(Ro(s[a]))}else r=Ro(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ro(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?h0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}let d0=0;const Po=new F;class cn extends es{constructor(t=cn.DEFAULT_IMAGE,e=cn.DEFAULT_MAPPING,n=Gn,s=Gn,r=on,a=jn,o=Vn,l=wn,c=cn.DEFAULT_ANISOTROPY,h=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=Ni(),this.name="",this.source=new Sc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Po).x}get height(){return this.source.getSize(Po).y}get depth(){return this.source.getSize(Po).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Lr:t.x=t.x-Math.floor(t.x);break;case Gn:t.x=t.x<0?0:1;break;case Ml:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Lr:t.y=t.y-Math.floor(t.y);break;case Gn:t.y=t.y<0?0:1;break;case Ml:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=pd;cn.DEFAULT_ANISOTROPY=1;const Zc=class Zc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,_=(u+1)/2,y=(g+1)/2,b=(h+f)/4,M=(d+v)/4,w=(p+m)/4;return S>_&&S>y?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=b/n,r=M/n):_>y?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=b/s,r=w/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=M/r,s=w/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-p)*(m-p)+(d-v)*(d-v)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(d-v)/x,this.z=(f-h)/x,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Zc.prototype.isVector4=!0;let Fe=Zc;class f0 extends es{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new cn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Sc(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ti extends f0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Cd extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class p0 extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const to=class to{constructor(t,e,n,s,r,a,o,l,c,h,d,f,u,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,f,u,p,v,m)}set(t,e,n,s,r,a,o,l,c,h,d,f,u,p,v,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=f,g[3]=u,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new to().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/ds.setFromMatrixColumn(t,0).length(),r=1/ds.setFromMatrixColumn(t,1).length(),a=1/ds.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const f=a*h,u=a*d,p=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+p*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=p+u*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,u=l*d,p=c*h,v=c*d;e[0]=f+v*o,e[4]=p*o-u,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=u*o-p,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,u=l*d,p=c*h,v=c*d;e[0]=f-v*o,e[4]=-a*d,e[8]=p+u*o,e[1]=u+p*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,u=a*d,p=o*h,v=o*d;e[0]=l*h,e[4]=p*c-u,e[8]=f*c+v,e[1]=l*d,e[5]=v*c+f,e[9]=u*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,u=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=v-f*d,e[8]=p*d+u,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*d+p,e[10]=f-v*d}else if(t.order==="XZY"){const f=a*l,u=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+v,e[5]=a*h,e[9]=u*d-p,e[2]=p*d-u,e[6]=o*h,e[10]=v*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(m0,t,g0)}lookAt(t,e,n){const s=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Si.crossVectors(n,Mn),Si.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Si.crossVectors(n,Mn)),Si.normalize(),Jr.crossVectors(Mn,Si),s[0]=Si.x,s[4]=Jr.x,s[8]=Mn.x,s[1]=Si.y,s[5]=Jr.y,s[9]=Mn.y,s[2]=Si.z,s[6]=Jr.z,s[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],p=n[2],v=n[6],m=n[10],g=n[14],x=n[3],S=n[7],_=n[11],y=n[15],b=s[0],M=s[4],w=s[8],C=s[12],T=s[1],I=s[5],k=s[9],B=s[13],P=s[2],X=s[6],W=s[10],z=s[14],rt=s[3],q=s[7],et=s[11],st=s[15];return r[0]=a*b+o*T+l*P+c*rt,r[4]=a*M+o*I+l*X+c*q,r[8]=a*w+o*k+l*W+c*et,r[12]=a*C+o*B+l*z+c*st,r[1]=h*b+d*T+f*P+u*rt,r[5]=h*M+d*I+f*X+u*q,r[9]=h*w+d*k+f*W+u*et,r[13]=h*C+d*B+f*z+u*st,r[2]=p*b+v*T+m*P+g*rt,r[6]=p*M+v*I+m*X+g*q,r[10]=p*w+v*k+m*W+g*et,r[14]=p*C+v*B+m*z+g*st,r[3]=x*b+S*T+_*P+y*rt,r[7]=x*M+S*I+_*X+y*q,r[11]=x*w+S*k+_*W+y*et,r[15]=x*C+S*B+_*z+y*st,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],p=t[3],v=t[7],m=t[11],g=t[15],x=l*u-c*f,S=o*u-c*d,_=o*f-l*d,y=a*u-c*h,b=a*f-l*h,M=a*d-o*h;return e*(v*x-m*S+g*_)-n*(p*x-m*y+g*b)+s*(p*S-v*y+g*M)-r*(p*_-v*b+m*M)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],p=t[12],v=t[13],m=t[14],g=t[15],x=e*o-n*a,S=e*l-s*a,_=e*c-r*a,y=n*l-s*o,b=n*c-r*o,M=s*c-r*l,w=h*v-d*p,C=h*m-f*p,T=h*g-u*p,I=d*m-f*v,k=d*g-u*v,B=f*g-u*m,P=x*B-S*k+_*I+y*T-b*C+M*w;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const X=1/P;return t[0]=(o*B-l*k+c*I)*X,t[1]=(s*k-n*B-r*I)*X,t[2]=(v*M-m*b+g*y)*X,t[3]=(f*b-d*M-u*y)*X,t[4]=(l*T-a*B-c*C)*X,t[5]=(e*B-s*T+r*C)*X,t[6]=(m*_-p*M-g*S)*X,t[7]=(h*M-f*_+u*S)*X,t[8]=(a*k-o*T+c*w)*X,t[9]=(n*T-e*k-r*w)*X,t[10]=(p*b-v*_+g*x)*X,t[11]=(d*_-h*b-u*x)*X,t[12]=(o*C-a*I-l*w)*X,t[13]=(e*I-n*C+s*w)*X,t[14]=(v*S-p*y-m*x)*X,t[15]=(h*y-d*S+f*x)*X,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,f=r*c,u=r*h,p=r*d,v=a*h,m=a*d,g=o*d,x=l*c,S=l*h,_=l*d,y=n.x,b=n.y,M=n.z;return s[0]=(1-(v+g))*y,s[1]=(u+_)*y,s[2]=(p-S)*y,s[3]=0,s[4]=(u-_)*b,s[5]=(1-(f+g))*b,s[6]=(m+x)*b,s[7]=0,s[8]=(p+S)*M,s[9]=(m-x)*M,s[10]=(1-(f+v))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ds.set(s[0],s[1],s[2]).length();const o=ds.set(s[4],s[5],s[6]).length(),l=ds.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ln.copy(this);const c=1/a,h=1/o,d=1/l;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=d,Ln.elements[9]*=d,Ln.elements[10]*=d,e.setFromRotationMatrix(Ln),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Wn,l=!1){const c=this.elements,h=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s);let p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===Wn)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Dr)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Wn,l=!1){const c=this.elements,h=2/(e-t),d=2/(n-s),f=-(e+t)/(e-t),u=-(n+s)/(n-s);let p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===Wn)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===Dr)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};to.prototype.isMatrix4=!0;let ge=to;const ds=new F,Ln=new ge,m0=new F(0,0,0),g0=new F(1,1,1),Si=new F,Jr=new F,Mn=new F,Sh=new ge,bh=new ns;class ii{constructor(t=0,e=0,n=0,s=ii.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Sh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bh.setFromEuler(this),this.setFromQuaternion(bh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ii.DEFAULT_ORDER="XYZ";class Rd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let x0=0;const wh=new F,fs=new ns,ai=new ge,Qr=new F,tr=new F,v0=new F,_0=new ns,Eh=new F(1,0,0),Ah=new F(0,1,0),Th=new F(0,0,1),Ch={type:"added"},M0={type:"removed"},ps={type:"childadded",child:null},Lo={type:"childremoved",child:null};class Ie extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ie.DEFAULT_UP.clone();const t=new F,e=new ii,n=new ns,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new Qt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=Ie.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.multiply(fs),this}rotateOnWorldAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.premultiply(fs),this}rotateX(t){return this.rotateOnAxis(Eh,t)}rotateY(t){return this.rotateOnAxis(Ah,t)}rotateZ(t){return this.rotateOnAxis(Th,t)}translateOnAxis(t,e){return wh.copy(t).applyQuaternion(this.quaternion),this.position.add(wh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Eh,t)}translateY(t){return this.translateOnAxis(Ah,t)}translateZ(t){return this.translateOnAxis(Th,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qr.copy(t):Qr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(tr,Qr,this.up):ai.lookAt(Qr,tr,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),fs.setFromRotationMatrix(ai),this.quaternion.premultiply(fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ve("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ch),ps.child=t,this.dispatchEvent(ps),ps.child=null):ve("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(M0),Lo.child=t,this.dispatchEvent(Lo),Lo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ch),ps.child=t,this.dispatchEvent(ps),ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,t,v0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,_0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),u=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ie.DEFAULT_UP=new F(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ue extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}}const y0={type:"move"};class Io{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,p=.005;c.inputState.pinching&&f>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(y0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ue;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},jr={h:0,s:0,l:0};function Do(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=gn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=o0(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Do(a,r,t+1/3),this.g=Do(a,r,t),this.b=Do(a,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=gn){function n(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=gn){const n=Pd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}copyLinearToSRGB(t){return this.r=Us(t.r),this.g=Us(t.g),this.b=Us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=gn){return me.workingToColorSpace(an.copy(this),t),Math.round(de(an.r*255,0,255))*65536+Math.round(de(an.g*255,0,255))*256+Math.round(de(an.b*255,0,255))}getHexString(t=gn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(an.copy(this),e);const n=an.r,s=an.g,r=an.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=gn){me.workingToColorSpace(an.copy(this),t);const e=an.r,n=an.g,s=an.b;return t!==gn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(bi),this.setHSL(bi.h+t,bi.s+e,bi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(bi),t.getHSL(jr);const n=Ao(bi.h,jr.h,e),s=Ao(bi.s,jr.s,e),r=Ao(bi.l,jr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const an=new kt;kt.NAMES=Pd;class bc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new kt(t),this.near=e,this.far=n}clone(){return new bc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class S0 extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const In=new F,oi=new F,No=new F,li=new F,ms=new F,gs=new F,Rh=new F,Uo=new F,Fo=new F,Oo=new F,ko=new Fe,Bo=new Fe,zo=new Fe;class Tn{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),In.subVectors(t,e),s.cross(In);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){In.subVectors(s,e),oi.subVectors(n,e),No.subVectors(t,e);const a=In.dot(In),o=In.dot(oi),l=In.dot(No),c=oi.dot(oi),h=oi.dot(No),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const f=1/d,u=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-u-p,p,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,li.x),l.addScaledVector(a,li.y),l.addScaledVector(o,li.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ko.setScalar(0),Bo.setScalar(0),zo.setScalar(0),ko.fromBufferAttribute(t,e),Bo.fromBufferAttribute(t,n),zo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ko,r.x),a.addScaledVector(Bo,r.y),a.addScaledVector(zo,r.z),a}static isFrontFacing(t,e,n,s){return In.subVectors(n,e),oi.subVectors(t,e),In.cross(oi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),In.cross(oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Tn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Tn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Tn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Tn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Tn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;ms.subVectors(s,n),gs.subVectors(r,n),Uo.subVectors(t,n);const l=ms.dot(Uo),c=gs.dot(Uo);if(l<=0&&c<=0)return e.copy(n);Fo.subVectors(t,s);const h=ms.dot(Fo),d=gs.dot(Fo);if(h>=0&&d<=h)return e.copy(s);const f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(ms,a);Oo.subVectors(t,r);const u=ms.dot(Oo),p=gs.dot(Oo);if(p>=0&&u<=p)return e.copy(r);const v=u*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(gs,o);const m=h*p-u*d;if(m<=0&&d-h>=0&&u-p>=0)return Rh.subVectors(r,s),o=(d-h)/(d-h+(u-p)),e.copy(s).addScaledVector(Rh,o);const g=1/(m+v+f);return a=v*g,o=f*g,e.copy(n).addScaledVector(ms,a).addScaledVector(gs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class is{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Dn):Dn.fromBufferAttribute(r,a),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ta.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ta.copy(n.boundingBox)),ta.applyMatrix4(t.matrixWorld),this.union(ta)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(er),ea.subVectors(this.max,er),xs.subVectors(t.a,er),vs.subVectors(t.b,er),_s.subVectors(t.c,er),wi.subVectors(vs,xs),Ei.subVectors(_s,vs),ki.subVectors(xs,_s);let e=[0,-wi.z,wi.y,0,-Ei.z,Ei.y,0,-ki.z,ki.y,wi.z,0,-wi.x,Ei.z,0,-Ei.x,ki.z,0,-ki.x,-wi.y,wi.x,0,-Ei.y,Ei.x,0,-ki.y,ki.x,0];return!Go(e,xs,vs,_s,ea)||(e=[1,0,0,0,1,0,0,0,1],!Go(e,xs,vs,_s,ea))?!1:(na.crossVectors(wi,Ei),e=[na.x,na.y,na.z],Go(e,xs,vs,_s,ea))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ci=[new F,new F,new F,new F,new F,new F,new F,new F],Dn=new F,ta=new is,xs=new F,vs=new F,_s=new F,wi=new F,Ei=new F,ki=new F,er=new F,ea=new F,na=new F,Bi=new F;function Go(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Bi.fromArray(i,r);const o=s.x*Math.abs(Bi.x)+s.y*Math.abs(Bi.y)+s.z*Math.abs(Bi.z),l=t.dot(Bi),c=e.dot(Bi),h=n.dot(Bi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const ze=new F,ia=new bt;let b0=0;class Ve extends es{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:b0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wd,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=t!==void 0?eo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ia.fromBufferAttribute(this,e),ia.applyMatrix3(t),this.setXY(e,ia.x,ia.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ad(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Td(t,this.array)}}class Ld extends Ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Id extends Ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ee extends Ve{constructor(t,e,n){super(new Float32Array(t),e,n)}}const w0=new is,nr=new F,Ho=new F;class ss{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):w0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;nr.subVectors(t,this.center);const e=nr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(nr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ho.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(nr.copy(t.center).add(Ho)),this.expandByPoint(nr.copy(t.center).sub(Ho))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let E0=0;const En=new ge,Vo=new Ie,Ms=new F,yn=new is,ir=new is,Ye=new F;class Se extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(i0(t)?Id:Ld)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,n){return En.makeTranslation(t,e,n),this.applyMatrix4(En),this}scale(t,e,n){return En.makeScale(t,e,n),this.applyMatrix4(En),this}lookAt(t){return Vo.lookAt(t),Vo.updateMatrix(),this.applyMatrix4(Vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ee(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const n=this.boundingSphere.center;if(yn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];ir.setFromBufferAttribute(o),this.morphTargetsRelative?(Ye.addVectors(yn.min,ir.min),yn.expandByPoint(Ye),Ye.addVectors(yn.max,ir.max),yn.expandByPoint(Ye)):(yn.expandByPoint(ir.min),yn.expandByPoint(ir.max))}yn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ye.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ye));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ye.fromBufferAttribute(o,c),l&&(Ms.fromBufferAttribute(t,c),Ye.add(Ms)),s=Math.max(s,n.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ve(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new F,l[C]=new F;const h=new F,d=new F,f=new F,u=new bt,p=new bt,v=new bt,m=new F,g=new F;function x(C,T,I){c[C]=c[T]=c[I]=1,h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,T),f.fromBufferAttribute(n,I),u.fromBufferAttribute(r,C),p.fromBufferAttribute(r,T),v.fromBufferAttribute(r,I),d.sub(h),f.sub(h),p.sub(u),v.sub(u);const k=1/(p.x*v.y-v.x*p.y);isFinite(k)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(k),g.copy(f).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(k),o[C].add(m),o[T].add(m),o[I].add(m),l[C].add(g),l[T].add(g),l[I].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let C=0,T=S.length;C<T;++C){const I=S[C],k=I.start,B=I.count;for(let P=k,X=k+B;P<X;P+=3)x(t.getX(P+0),t.getX(P+1),t.getX(P+2))}const _=new F,y=new F,b=new F,M=new F;function w(C){b.fromBufferAttribute(s,C),M.copy(b);const T=o[C];_.copy(T),_.sub(b.multiplyScalar(b.dot(T))).normalize(),y.crossVectors(M,T);const k=y.dot(l[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,k)}for(let C=0,T=n.count;C<T;++C)c[C]&&w(C);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);const s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,d=new F;if(t)for(let f=0,u=t.count;f<u;f+=3){const p=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h);let u=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?u=l[v]*o.data.stride+o.offset:u=l[v]*h;for(let g=0;g<h;g++)f[p++]=c[u++]}return new Ve(f,h,d)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Se,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const f=c[h],u=t(f,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){const u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class A0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=wd,this.updateRanges=[],this.version=0,this.uuid=Ni()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Ph(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Ph(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Ph(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ni()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const un=new F;class $a{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?eo(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Xa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new $a(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Xa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ad(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Td(t,this.data.array)}}const Wo=new F,T0=new F,C0=new Qt;class Ti{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Wo.subVectors(n,e).cross(T0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(Wo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||C0.getNormalMatrix(t),s=this.coplanarPoint(Wo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let R0=0;class vi extends es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=Ni(),this.name="",this.type="Material",this.blending=xr,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rd,this.blendDst=ad,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wo,this.stencilZFail=wo,this.stencilZPass=wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ti().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ql extends vi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ys;const sr=new F,Ss=new F,bs=new F,ws=new bt,rr=new bt,Dd=new ge,sa=new F,ar=new F,ra=new F,Lh=new bt,Xo=new bt,Ih=new bt;class Dh extends Ie{constructor(t=new Ql){if(super(),this.isSprite=!0,this.type="Sprite",ys===void 0){ys=new Se;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new A0(e,5);ys.setIndex([0,1,2,0,2,3]),ys.setAttribute("position",new $a(n,3,0,!1)),ys.setAttribute("uv",new $a(n,2,3,!1))}this.geometry=ys,this.material=t,this.center=new bt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ve('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ss.setFromMatrixScale(this.matrixWorld),Dd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),bs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ss.multiplyScalar(-bs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;aa(sa.set(-.5,-.5,0),bs,a,Ss,s,r),aa(ar.set(.5,-.5,0),bs,a,Ss,s,r),aa(ra.set(.5,.5,0),bs,a,Ss,s,r),Lh.set(0,0),Xo.set(1,0),Ih.set(1,1);let o=t.ray.intersectTriangle(sa,ar,ra,!1,sr);if(o===null&&(aa(ar.set(-.5,.5,0),bs,a,Ss,s,r),Xo.set(0,1),o=t.ray.intersectTriangle(sa,ra,ar,!1,sr),o===null))return;const l=t.ray.origin.distanceTo(sr);l<t.near||l>t.far||e.push({distance:l,point:sr.clone(),uv:Tn.getInterpolation(sr,sa,ar,ra,Lh,Xo,Ih,new bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function aa(i,t,e,n,s,r){ws.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(rr.x=r*ws.x-s*ws.y,rr.y=s*ws.x+r*ws.y):rr.copy(ws),i.copy(t),i.x+=rr.x,i.y+=rr.y,i.applyMatrix4(Dd)}const hi=new F,$o=new F,oa=new F,la=new F;class wc{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hi.copy(this.origin).addScaledVector(this.direction,e),hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){$o.copy(t).add(e).multiplyScalar(.5),oa.copy(e).sub(t).normalize(),la.copy(this.origin).sub($o);const r=t.distanceTo(e)*.5,a=-this.direction.dot(oa),o=la.dot(this.direction),l=-la.dot(oa),c=la.lengthSq(),h=Math.abs(1-a*a);let d,f,u,p;if(h>0)if(d=a*l-o,f=a*o-l,p=r*h,d>=0)if(f>=-p)if(f<=p){const v=1/h;d*=v,f*=v,u=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy($o).addScaledVector(oa,f),u}intersectSphere(t,e){if(t.radius<0)return null;hi.subVectors(t.center,this.origin);const n=hi.dot(this.direction),s=hi.dot(hi)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,hi)!==null}intersectTriangle(t,e,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,f=t.y-a.y,u=t.z-a.z,p=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=n.x-a.x,x=n.y-a.y,S=n.z-a.z,_=Math.abs(l),y=Math.abs(c),b=Math.abs(h);let M,w,C,T,I,k,B,P,X,W,z,rt;if(_>=y&&_>=b?(C=l,k=d,X=p,rt=g,l>=0?(M=c,w=h,T=f,I=u,B=v,P=m,W=x,z=S):(M=h,w=c,T=u,I=f,B=m,P=v,W=S,z=x)):y>=b?(C=c,k=f,X=v,rt=x,c>=0?(M=h,w=l,T=u,I=d,B=m,P=p,W=S,z=g):(M=l,w=h,T=d,I=u,B=p,P=m,W=g,z=S)):(C=h,k=u,X=m,rt=S,h>=0?(M=l,w=c,T=d,I=f,B=p,P=v,W=g,z=x):(M=c,w=l,T=f,I=d,B=v,P=p,W=x,z=g)),C===0)return null;const q=M/C,et=w/C,st=1/C,Rt=T-q*k,$t=I-et*k,J=B-q*X,ft=P-et*X,wt=W-q*rt,zt=z-et*rt,pt=wt*ft-zt*J,Ft=Rt*zt-$t*wt,_e=J*$t-ft*Rt;if(s){if(pt<0||Ft<0||_e<0)return null}else if((pt<0||Ft<0||_e<0)&&(pt>0||Ft>0||_e>0))return null;const Ut=pt+Ft+_e;if(Ut===0)return null;const se=st*(pt*k+Ft*X+_e*rt);return(Ut>0?se<0:se>0)?null:this.at(se/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Yt extends vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Nh=new ge,zi=new wc,ca=new ss,Uh=new F,ha=new F,ua=new F,da=new F,qo=new F,fa=new F,Fh=new F,pa=new F;class U extends Ie{constructor(t=new Se,e=new Yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){fa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(qo.fromBufferAttribute(d,t),a?fa.addScaledVector(qo,h):fa.addScaledVector(qo.sub(e),h))}e.add(fa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(r),zi.copy(t.ray).recast(t.near),!(ca.containsPoint(zi.origin)===!1&&(zi.intersectSphere(ca,Uh)===null||zi.origin.distanceToSquared(Uh)>(t.far-t.near)**2))&&(Nh.copy(r).invert(),zi.copy(t.ray).applyMatrix4(Nh),!(n.boundingBox!==null&&zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){const m=f[p],g=a[m.materialIndex],x=Math.max(m.start,u.start),S=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let _=x,y=S;_<y;_+=3){const b=o.getX(_),M=o.getX(_+1),w=o.getX(_+2);s=ma(this,g,t,n,c,h,d,b,M,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let m=p,g=v;m<g;m+=3){const x=o.getX(m),S=o.getX(m+1),_=o.getX(m+2);s=ma(this,a,t,n,c,h,d,x,S,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){const m=f[p],g=a[m.materialIndex],x=Math.max(m.start,u.start),S=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let _=x,y=S;_<y;_+=3){const b=_,M=_+1,w=_+2;s=ma(this,g,t,n,c,h,d,b,M,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let m=p,g=v;m<g;m+=3){const x=m,S=m+1,_=m+2;s=ma(this,a,t,n,c,h,d,x,S,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function P0(i,t,e,n,s,r,a,o){let l;if(t.side===_n?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===$n,o),l===null)return null;pa.copy(o),pa.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(pa);return c<e.near||c>e.far?null:{distance:c,point:pa.clone(),object:i}}function ma(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,ha),i.getVertexPosition(l,ua),i.getVertexPosition(c,da);const h=P0(i,t,e,n,ha,ua,da,Fh);if(h){const d=new F;Tn.getBarycoord(Fh,ha,ua,da,d),s&&(h.uv=Tn.getInterpolatedAttribute(s,o,l,c,d,new bt)),r&&(h.uv1=Tn.getInterpolatedAttribute(r,o,l,c,d,new bt)),a&&(h.normal=Tn.getInterpolatedAttribute(a,o,l,c,d,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new F,materialIndex:0};Tn.getNormal(ha,ua,da,f.normal),h.face=f,h.barycoord=d}return h}class Ec extends cn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=en,h=en,d,f){super(null,a,o,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class di extends Ve{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Es=new ge,Oh=new ge,ga=[],kh=new is,L0=new ge,or=new U,lr=new ss;class Qe extends U{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new di(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,L0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new is),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Es),kh.copy(t.boundingBox).applyMatrix4(Es),this.boundingBox.union(kh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Es),lr.copy(t.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(lr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(or.geometry=this.geometry,or.material=this.material,or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lr.copy(this.boundingSphere),lr.applyMatrix4(n),t.ray.intersectsSphere(lr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Es),Oh.multiplyMatrices(n,Es),or.matrixWorld=Oh,or.raycast(t,ga);for(let a=0,o=ga.length;a<o;a++){const l=ga[a];l.instanceId=r,l.object=this,e.push(l)}ga.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new di(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ec(new Float32Array(s*this.count),s,this.count,vc,Hn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Gi=new ss,I0=new bt(.5,.5),xa=new F;class Nr{constructor(t=new Ti,e=new Ti,n=new Ti,s=new Ti,r=new Ti,a=new Ti){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wn,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],p=r[8],v=r[9],m=r[10],g=r[11],x=r[12],S=r[13],_=r[14],y=r[15];if(s[0].setComponents(c-a,u-h,g-p,y-x).normalize(),s[1].setComponents(c+a,u+h,g+p,y+x).normalize(),s[2].setComponents(c+o,u+d,g+v,y+S).normalize(),s[3].setComponents(c-o,u-d,g-v,y-S).normalize(),n)s[4].setComponents(l,f,m,_).normalize(),s[5].setComponents(c-l,u-f,g-m,y-_).normalize();else if(s[4].setComponents(c-l,u-f,g-m,y-_).normalize(),e===Wn)s[5].setComponents(c+l,u+f,g+m,y+_).normalize();else if(e===Dr)s[5].setComponents(l,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){Gi.center.set(0,0,0);const e=I0.distanceTo(t.center);return Gi.radius=.7071067811865476+e,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(xa.x=s.normal.x>0?t.max.x:t.min.x,xa.y=s.normal.y>0?t.max.y:t.min.y,xa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Bh=new ge;class Ac{constructor(){this.coordinateSystem=Wn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];Bh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Nr),n[s].setFromProjectionMatrix(Bh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Nr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new Ac().copy(this)}}class Nd extends vi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const qa=new F,Ya=new F,zh=new ge,cr=new wc,va=new ss,Yo=new F,Gh=new F;class D0 extends Ie{constructor(t=new Se,e=new Nd){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)qa.fromBufferAttribute(e,s-1),Ya.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=qa.distanceTo(Ya);t.setAttribute("lineDistance",new ee(n,1))}else Zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(s),va.radius+=r,t.ray.intersectsSphere(va)===!1)return;zh.copy(s).invert(),cr.copy(t.ray).applyMatrix4(zh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const u=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=u,m=p-1;v<m;v+=c){const g=h.getX(v),x=h.getX(v+1),S=_a(this,t,cr,l,g,x,v);S&&e.push(S)}if(this.isLineLoop){const v=h.getX(p-1),m=h.getX(u),g=_a(this,t,cr,l,v,m,p-1);g&&e.push(g)}}else{const u=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let v=u,m=p-1;v<m;v+=c){const g=_a(this,t,cr,l,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){const v=_a(this,t,cr,l,p-1,u,p-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function _a(i,t,e,n,s,r,a){const o=i.geometry.attributes.position;if(qa.fromBufferAttribute(o,s),Ya.fromBufferAttribute(o,r),e.distanceSqToSegment(qa,Ya,Yo,Gh)>n)return;Yo.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Yo);if(!(c<t.near||c>t.far))return{distance:c,point:Gh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Hh=new F,Vh=new F;class N0 extends D0{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Hh.fromBufferAttribute(e,s),Vh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Hh.distanceTo(Vh);t.setAttribute("lineDistance",new ee(n,1))}else Zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class no extends vi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Wh=new ge,jl=new wc,Ma=new ss,ya=new F;class Tc extends Ie{constructor(t=new Se,e=new no){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(s),Ma.radius+=r,t.ray.intersectsSphere(Ma)===!1)return;Wh.copy(s).invert(),jl.copy(t.ray).applyMatrix4(Wh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let p=f,v=u;p<v;p++){const m=c.getX(p);ya.fromBufferAttribute(d,m),Xh(ya,m,l,s,t,e,this)}}else{const f=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let p=f,v=u;p<v;p++)ya.fromBufferAttribute(d,p),Xh(ya,p,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Xh(i,t,e,n,s,r,a){const o=jl.distanceSqToPoint(i);if(o<e){const l=new F;jl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Ud extends cn{constructor(t=[],e=zs,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Fd extends cn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Hs extends cn{constructor(t,e,n=ei,s,r,a,o=en,l=en,c,h=Li,d=1){if(h!==Li&&h!==Ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:d};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Od extends Hs{constructor(t,e=ei,n=zs,s,r,a=en,o=en,l,c=Li){const h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class kd extends cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ee extends Se{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let f=0,u=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(d,2));function p(v,m,g,x,S,_,y,b,M,w,C){const T=_/M,I=y/w,k=_/2,B=y/2,P=b/2,X=M+1,W=w+1;let z=0,rt=0;const q=new F;for(let et=0;et<W;et++){const st=et*I-B;for(let Rt=0;Rt<X;Rt++){const $t=Rt*T-k;q[v]=$t*x,q[m]=st*S,q[g]=P,c.push(q.x,q.y,q.z),q[v]=0,q[m]=0,q[g]=b>0?1:-1,h.push(q.x,q.y,q.z),d.push(Rt/M),d.push(1-et/w),z+=1}}for(let et=0;et<w;et++)for(let st=0;st<M;st++){const Rt=f+st+X*et,$t=f+st+X*(et+1),J=f+(st+1)+X*(et+1),ft=f+(st+1)+X*et;l.push(Rt,$t,ft),l.push($t,J,ft),rt+=6}o.addGroup(u,rt,C),u+=rt,f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ee(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class On extends Se{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,f=e,u=2*d+f,p=n*2+r,v=s+1,m=new F,g=new F;for(let x=0;x<=p;x++){let S=0,_=0,y=0,b=0;if(x<=n){const C=x/n,T=C*Math.PI/2;_=-h-t*Math.cos(T),y=t*Math.sin(T),b=-t*Math.cos(T),S=C*d}else if(x<=n+r){const C=(x-n)/r;_=-h+C*e,y=t,b=0,S=d+C*f}else{const C=(x-n-r)/n,T=C*Math.PI/2;_=h+t*Math.sin(T),y=t*Math.cos(T),b=t*Math.sin(T),S=d+f+C*d}const M=Math.max(0,Math.min(1,S/u));let w=0;x===0?w=.5/s:x===p&&(w=-.5/s);for(let C=0;C<=s;C++){const T=C/s,I=T*Math.PI*2,k=Math.sin(I),B=Math.cos(I);g.x=-y*B,g.y=_,g.z=y*k,o.push(g.x,g.y,g.z),m.set(-y*B,b,y*k),m.normalize(),l.push(m.x,m.y,m.z),c.push(T+w,M)}if(x>0){const C=(x-1)*v;for(let T=0;T<s;T++){const I=C+T,k=C+T+1,B=x*v+T,P=x*v+T+1;a.push(I,k,B),a.push(k,P,B)}}}this.setIndex(a),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new On(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class bn extends Se{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new F,h=new bt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){const u=n+d/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(o,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ke extends Se{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],f=[],u=[];let p=0;const v=[],m=n/2;let g=0;x(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ee(d,3)),this.setAttribute("normal",new ee(f,3)),this.setAttribute("uv",new ee(u,2));function x(){const _=new F,y=new F;let b=0;const M=(e-t)/n;for(let w=0;w<=r;w++){const C=[],T=w/r,I=T*(e-t)+t;for(let k=0;k<=s;k++){const B=k/s,P=B*l+o,X=Math.sin(P),W=Math.cos(P);y.x=I*X,y.y=-T*n+m,y.z=I*W,d.push(y.x,y.y,y.z),_.set(X,M,W).normalize(),f.push(_.x,_.y,_.z),u.push(B,1-T),C.push(p++)}v.push(C)}for(let w=0;w<s;w++)for(let C=0;C<r;C++){const T=v[C][w],I=v[C+1][w],k=v[C+1][w+1],B=v[C][w+1];(t>0||C!==0)&&(h.push(T,I,B),b+=3),(e>0||C!==r-1)&&(h.push(I,k,B),b+=3)}c.addGroup(g,b,0),g+=b}function S(_){const y=p,b=new bt,M=new F;let w=0;const C=_===!0?t:e,T=_===!0?1:-1;for(let k=1;k<=s;k++)d.push(0,m*T,0),f.push(0,T,0),u.push(.5,.5),p++;const I=p;for(let k=0;k<=s;k++){const P=k/s*l+o,X=Math.cos(P),W=Math.sin(P);M.x=C*W,M.y=m*T,M.z=C*X,d.push(M.x,M.y,M.z),f.push(0,T,0),b.x=X*.5+.5,b.y=W*.5*T+.5,u.push(b.x,b.y),p++}for(let k=0;k<s;k++){const B=y+k,P=I+k;_===!0?h.push(P,P+1,B):h.push(P+1,P,B),w+=3}c.addGroup(g,w,_===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ke(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class tn extends ke{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new tn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Hr extends Se{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const S=new F,_=new F,y=new F;for(let b=0;b<e.length;b+=3)u(e[b+0],S),u(e[b+1],_),u(e[b+2],y),l(S,_,y,x)}function l(x,S,_,y){const b=y+1,M=[];for(let w=0;w<=b;w++){M[w]=[];const C=x.clone().lerp(_,w/b),T=S.clone().lerp(_,w/b),I=b-w;for(let k=0;k<=I;k++)k===0&&w===b?M[w][k]=C:M[w][k]=C.clone().lerp(T,k/I)}for(let w=0;w<b;w++)for(let C=0;C<2*(b-w)-1;C++){const T=Math.floor(C/2);C%2===0?(f(M[w][T+1]),f(M[w+1][T]),f(M[w][T])):(f(M[w][T+1]),f(M[w+1][T+1]),f(M[w+1][T]))}}function c(x){const S=new F;for(let _=0;_<r.length;_+=3)S.x=r[_+0],S.y=r[_+1],S.z=r[_+2],S.normalize().multiplyScalar(x),r[_+0]=S.x,r[_+1]=S.y,r[_+2]=S.z}function h(){const x=new F;for(let S=0;S<r.length;S+=3){x.x=r[S+0],x.y=r[S+1],x.z=r[S+2];const _=m(x)/2/Math.PI+.5,y=g(x)/Math.PI+.5;a.push(_,1-y)}p(),d()}function d(){for(let x=0;x<a.length;x+=6){const S=a[x+0],_=a[x+2],y=a[x+4],b=Math.max(S,_,y),M=Math.min(S,_,y);b>.9&&M<.1&&(S<.2&&(a[x+0]+=1),_<.2&&(a[x+2]+=1),y<.2&&(a[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function u(x,S){const _=x*3;S.x=t[_+0],S.y=t[_+1],S.z=t[_+2]}function p(){const x=new F,S=new F,_=new F,y=new F,b=new bt,M=new bt,w=new bt;for(let C=0,T=0;C<r.length;C+=9,T+=6){x.set(r[C+0],r[C+1],r[C+2]),S.set(r[C+3],r[C+4],r[C+5]),_.set(r[C+6],r[C+7],r[C+8]),b.set(a[T+0],a[T+1]),M.set(a[T+2],a[T+3]),w.set(a[T+4],a[T+5]),y.copy(x).add(S).add(_).divideScalar(3);const I=m(y);v(b,T+0,x,I),v(M,T+2,S,I),v(w,T+4,_,I)}}function v(x,S,_,y){y<0&&x.x===1&&(a[S]=x.x-1),_.x===0&&_.z===0&&(a[S]=y/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hr(t.vertices,t.indices,t.radius,t.detail)}}class io extends Hr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new io(t.radius,t.detail)}}class si{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],f=n[s+1]-h,u=(a-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new bt:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new F,s=[],r=[],a=[],o=new F,l=new ge;for(let u=0;u<=t;u++){const p=u/t;s[u]=this.getTangentAt(p,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(de(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,p))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(de(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],u*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Cc extends si{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new bt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class U0 extends Cc{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Rc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,u*=h,s(a,o,f,u)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const $h=new F,qh=new F,Zo=new Rc,Ko=new Rc,Jo=new Rc;class Bd extends si{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(qh.subVectors(s[0],s[1]).add(s[0]),c=qh);const d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:($h.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=$h),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(d),u),v=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Zo.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,p,v,m),Ko.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,p,v,m),Jo.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(Zo.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Ko.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Jo.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(Zo.calc(l),Ko.calc(l),Jo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Yh(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function F0(i,t){const e=1-i;return e*e*t}function O0(i,t){return 2*(1-i)*i*t}function k0(i,t){return i*i*t}function vr(i,t,e,n){return F0(i,t)+O0(i,e)+k0(i,n)}function B0(i,t){const e=1-i;return e*e*e*t}function z0(i,t){const e=1-i;return 3*e*e*i*t}function G0(i,t){return 3*(1-i)*i*i*t}function H0(i,t){return i*i*i*t}function _r(i,t,e,n,s){return B0(i,t)+z0(i,e)+G0(i,n)+H0(i,s)}class zd extends si{constructor(t=new bt,e=new bt,n=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new bt){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(_r(t,s.x,r.x,a.x,o.x),_r(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class V0 extends si{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(_r(t,s.x,r.x,a.x,o.x),_r(t,s.y,r.y,a.y,o.y),_r(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Gd extends si{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class W0 extends si{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hd extends si{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(vr(t,s.x,r.x,a.x),vr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class X0 extends si{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(vr(t,s.x,r.x,a.x),vr(t,s.y,r.y,a.y),vr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vd extends si{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Yh(o,l.x,c.x,h.x,d.x),Yh(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new bt().fromArray(s))}return this}}var Zh=Object.freeze({__proto__:null,ArcCurve:U0,CatmullRomCurve3:Bd,CubicBezierCurve:zd,CubicBezierCurve3:V0,EllipseCurve:Cc,LineCurve:Gd,LineCurve3:W0,QuadraticBezierCurve:Hd,QuadraticBezierCurve3:X0,SplineCurve:Vd});class $0 extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zh[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Zh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Kh extends $0{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Gd(this.currentPoint.clone(),new bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Hd(this.currentPoint.clone(),new bt(t,e),new bt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new zd(this.currentPoint.clone(),new bt(t,e),new bt(n,s),new bt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Vd(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new Cc(t,e,n,s,r,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Wd extends Kh{constructor(t){super(t),this.uuid=Ni(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Kh().fromJSON(s))}return this}}function q0(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Xd(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Q0(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let f=e;f<s;f+=e){const u=i[f],p=i[f+1];u<o&&(o=u),p<l&&(l=p),u>h&&(h=u),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Ur(r,a,e,o,l,c,0),a}function Xd(i,t,e,n,s){let r;if(s===cm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Jh(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Jh(a/n|0,i[a],i[a+1],r);return r&&Vs(r,r.next)&&(Or(r),r=r.next),r}function Ji(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Vs(e,e.next)||Oe(e.prev,e,e.next)===0)){if(Or(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ur(i,t,e,n,s,r,a){if(!i)return;!a&&r&&im(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Z0(i,n,s,r):Y0(i)){t.push(l.i,i.i,c.i),Or(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=K0(Ji(i),t),Ur(i,t,e,n,s,r,2)):a===2&&J0(i,t,e,n,s,r):Ur(Ji(i),t,e,n,s,r,1);break}}}function Y0(i){const t=i.prev,e=i,n=i.next;if(Oe(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),f=Math.max(s,r,a),u=Math.max(o,l,c);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=d&&p.y<=u&&pr(s,o,r,l,a,c,p.x,p.y)&&Oe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Z0(i,t,e,n){const s=i.prev,r=i,a=i.next;if(Oe(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,f=a.y,u=Math.min(o,l,c),p=Math.min(h,d,f),v=Math.max(o,l,c),m=Math.max(h,d,f),g=tc(u,p,t,e,n),x=tc(v,m,t,e,n);let S=i.prevZ,_=i.nextZ;for(;S&&S.z>=g&&_&&_.z<=x;){if(S.x>=u&&S.x<=v&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&pr(o,h,l,d,c,f,S.x,S.y)&&Oe(S.prev,S,S.next)>=0||(S=S.prevZ,_.x>=u&&_.x<=v&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&pr(o,h,l,d,c,f,_.x,_.y)&&Oe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;S&&S.z>=g;){if(S.x>=u&&S.x<=v&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&pr(o,h,l,d,c,f,S.x,S.y)&&Oe(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;_&&_.z<=x;){if(_.x>=u&&_.x<=v&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&pr(o,h,l,d,c,f,_.x,_.y)&&Oe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function K0(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Vs(n,s)&&qd(n,e,e.next,s)&&Fr(n,s)&&Fr(s,n)&&(t.push(n.i,e.i,s.i),Or(e),Or(e.next),e=i=s),e=e.next}while(e!==i);return Ji(e)}function J0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&am(a,o)){let l=Yd(a,o);a=Ji(a,a.next),l=Ji(l,l.next),Ur(a,t,e,n,s,r,0),Ur(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Q0(i,t,e,n){const s=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Xd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(rm(c))}s.sort(j0);for(let r=0;r<s.length;r++)e=tm(s[r],e);return e}function j0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function tm(i,t){const e=em(i,t);if(!e)return t;const n=Yd(e,i);return Ji(n,n.next),Ji(e,e.next)}function em(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,a;if(Vs(i,e))return e;do{if(Vs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&$d(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const d=Math.abs(s-e.y)/(n-e.x);Fr(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&nm(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function nm(i,t){return Oe(i.prev,i,t.prev)<0&&Oe(t.next,i,i.next)<0}function im(i,t,e,n){let s=i;do s.z===0&&(s.z=tc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,sm(s)}function sm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function tc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function rm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function $d(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function pr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&$d(i,t,e,n,s,r,a,o)}function am(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!om(i,t)&&(Fr(i,t)&&Fr(t,i)&&lm(i,t)&&(Oe(i.prev,i,t.prev)||Oe(i,t.prev,t))||Vs(i,t)&&Oe(i.prev,i,i.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Vs(i,t){return i.x===t.x&&i.y===t.y}function qd(i,t,e,n){const s=ba(Oe(i,t,e)),r=ba(Oe(i,t,n)),a=ba(Oe(e,n,i)),o=ba(Oe(e,n,t));return!!(s!==r&&a!==o||s===0&&Sa(i,e,t)||r===0&&Sa(i,n,t)||a===0&&Sa(e,i,n)||o===0&&Sa(e,t,n))}function Sa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ba(i){return i>0?1:i<0?-1:0}function om(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&qd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Fr(i,t){return Oe(i.prev,i,i.next)<0?Oe(i,t,i.next)>=0&&Oe(i,i.prev,t)>=0:Oe(i,t,i.prev)<0||Oe(i,i.next,t)<0}function lm(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Yd(i,t){const e=ec(i.i,i.x,i.y),n=ec(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Jh(i,t,e,n){const s=ec(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Or(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ec(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function cm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class hm{static triangulate(t,e,n=2){return q0(t,e,n)}}class Mr{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Mr.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Qh(t),jh(n,t);let a=t.length;e.forEach(Qh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,jh(n,e[l]);const o=hm.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Qh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function jh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Ws extends Hr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ws(t.radius,t.detail)}}class kn extends Hr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new kn(t.radius,t.detail)}}class pn extends Se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,f=e/l,u=[],p=[],v=[],m=[];for(let g=0;g<h;g++){const x=g*f-a;for(let S=0;S<c;S++){const _=S*d-r;p.push(_,-x,0),v.push(0,0,1),m.push(S/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){const S=x+c*g,_=x+c*(g+1),y=x+1+c*(g+1),b=x+1+c*g;u.push(S,_,b),u.push(_,y,b)}this.setIndex(u),this.setAttribute("position",new ee(p,3)),this.setAttribute("normal",new ee(v,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Vr extends Se{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let d=t;const f=(e-t)/s,u=new F,p=new bt;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const g=r+m/n*a;u.x=d*Math.cos(g),u.y=d*Math.sin(g),l.push(u.x,u.y,u.z),c.push(0,0,1),p.x=(u.x/e+1)/2,p.y=(u.y/e+1)/2,h.push(p.x,p.y)}d+=f}for(let v=0;v<s;v++){const m=v*(n+1);for(let g=0;g<n;g++){const x=g+m,S=x,_=x+n+1,y=x+n+2,b=x+1;o.push(S,_,b),o.push(_,y,b)}}this.setIndex(o),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Pc extends Se{constructor(t=new Wd([new bt(0,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],a=[];let o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ee(s,3)),this.setAttribute("normal",new ee(r,3)),this.setAttribute("uv",new ee(a,2));function c(h){const d=s.length/3,f=h.extractPoints(e);let u=f.shape;const p=f.holes;Mr.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,g=p.length;m<g;m++){const x=p[m];Mr.isClockWise(x)===!0&&(p[m]=x.reverse())}const v=Mr.triangulateShape(u,p);for(let m=0,g=p.length;m<g;m++){const x=p[m];u=u.concat(x)}for(let m=0,g=u.length;m<g;m++){const x=u[m];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let m=0,g=v.length;m<g;m++){const x=v[m],S=x[0]+d,_=x[1]+d,y=x[2]+d;n.push(S,_,y),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return um(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}return new Pc(n,t.curveSegments)}}function um(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class re extends Se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new F,f=new F,u=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){const x=[],S=g/n,_=a+S*o,y=t*Math.cos(_),b=Math.sqrt(t*t-y*y);let M=0;g===0&&a===0?M=.5/e:g===n&&l===Math.PI&&(M=-.5/e);for(let w=0;w<=e;w++){const C=w/e,T=s+C*r;d.x=-b*Math.cos(T),d.y=y,d.z=b*Math.sin(T),p.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),m.push(C+M,1-S),x.push(c++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<e;x++){const S=h[g][x+1],_=h[g][x],y=h[g+1][x],b=h[g+1][x+1];(g!==0||a>0)&&u.push(S,_,b),(g!==n-1||l<Math.PI)&&u.push(_,y,b)}this.setIndex(u),this.setAttribute("position",new ee(p,3)),this.setAttribute("normal",new ee(v,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new re(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class He extends Se{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],h=[],d=[],f=new F,u=new F,p=new F;for(let v=0;v<=n;v++){const m=a+v/n*o;for(let g=0;g<=s;g++){const x=g/s*r;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),c.push(u.x,u.y,u.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),p.subVectors(u,f).normalize(),h.push(p.x,p.y,p.z),d.push(g/s),d.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){const g=(s+1)*v+m-1,x=(s+1)*(v-1)+m-1,S=(s+1)*(v-1)+m,_=(s+1)*v+m;l.push(g,x,_),l.push(x,S,_)}this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new He(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function Xs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(tu(s))s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(tu(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function dn(i){const t={};for(let e=0;e<i.length;e++){const n=Xs(i[e]);for(const s in n)t[s]=n[s]}return t}function tu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function dm(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Zd(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}const fm={clone:Xs,merge:dn};var pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qi extends vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pm,this.fragmentShader=mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xs(t.uniforms),this.uniformsGroups=dm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new kt().setHex(s.value);break;case"v2":this.uniforms[n].value=new bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class gm extends Qi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Gt extends vi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class mn extends vi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new kt(16777215),this.specular=new kt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=pc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class xm extends vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class vm extends vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Kd extends Ie{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class _m extends Kd{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Qo=new ge,eu=new F,nu=new F;class Mm{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=wn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nr,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;eu.setFromMatrixPosition(t.matrixWorld),e.position.copy(eu),nu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Qo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Qo,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Dr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Qo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const wa=new F,Ea=new ns,Yn=new F;class Jd extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(wa,Ea,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wa,Ea,Yn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(wa,Ea,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wa,Ea,Yn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ai=new F,iu=new bt,su=new bt;class Fn extends Jd{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Jl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Eo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Jl*2*Math.atan(Math.tan(Eo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z)}getViewSize(t,e){return this.getViewBounds(t,iu,su),e.subVectors(su,iu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Eo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Qd extends Jd{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class ym extends Mm{constructor(){super(new Qd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ru extends Kd{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new ym}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const As=-90,Ts=1;class nc extends Ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Fn(As,Ts,t,e);s.layers=this.layers,this.add(s);const r=new Fn(As,Ts,t,e);r.layers=this.layers,this.add(r);const a=new Fn(As,Ts,t,e);a.layers=this.layers,this.add(a);const o=new Fn(As,Ts,t,e);o.layers=this.layers,this.add(o);const l=new Fn(As,Ts,t,e);l.layers=this.layers,this.add(l);const c=new Fn(As,Ts,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Sm extends Fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function au(i,t,e,n){const s=bm(n);switch(e){case _d:return i*t;case vc:return i*t/s.components*s.byteLength;case _c:return i*t/s.components*s.byteLength;case Ki:return i*t*2/s.components*s.byteLength;case Mc:return i*t*2/s.components*s.byteLength;case Md:return i*t*3/s.components*s.byteLength;case Vn:return i*t*4/s.components*s.byteLength;case yc:return i*t*4/s.components*s.byteLength;case Da:case Na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ua:case Fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sl:case wl:return Math.max(i,16)*Math.max(t,8)/4;case yl:case bl:return Math.max(i,8)*Math.max(t,8)/2;case El:case Al:case Cl:case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tl:case Ba:case Pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case kl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Vl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Wl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Xl:case $l:case ql:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Yl:case Zl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case za:case Kl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bm(i){switch(i){case wn:case md:return{byteLength:1,components:1};case Ir:case gd:case ni:return{byteLength:2,components:1};case gc:case xc:return{byteLength:2,components:4};case ei:case mc:case Hn:return{byteLength:4,components:1};case xd:case vd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fc}}));typeof window!="undefined"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fc);function jd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function wm(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((u,p)=>u.start-p.start);let f=0;for(let u=1;u<d.length;u++){const p=d[f],v=d[u];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,d[f]=v)}d.length=f+1;for(let u=0,p=d.length;u<p;u++){const v=d[u];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Am=`#ifdef USE_ALPHAHASH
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
#endif`,Tm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lm=`#ifdef USE_AOMAP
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
#endif`,Im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dm=`#ifdef USE_BATCHING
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
#endif`,Nm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Um=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Om=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,km=`#ifdef USE_IRIDESCENCE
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
#endif`,Bm=`#ifdef USE_BUMPMAP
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
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ym=`#define PI 3.141592653589793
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
} // validated`,Zm=`vec3 transformedNormal = objectNormal;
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
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tg="gl_FragColor = linearToOutputTexel( gl_FragColor );",eg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ng=`#ifdef USE_ENVMAP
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
#endif`,ig=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ag=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ug=`#ifdef USE_GRADIENTMAP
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
}`,dg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,gg=`#ifdef USE_ENVMAP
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
#endif`,xg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_g=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yg=`PhysicalMaterial material;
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
#endif`,Sg=`uniform sampler2D dfgLUT;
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
}`,bg=`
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
#endif`,wg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Eg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ag=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ig=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ng=`#if defined( USE_POINTS_UV )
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
#endif`,Ug=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Bg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zg=`#ifdef USE_MORPHTARGETS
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
#endif`,Gg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$g=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qg=`#ifdef USE_NORMALMAP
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
#endif`,Yg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ex=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ix=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ax=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cx=`float getShadowMask() {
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
}`,hx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ux=`#ifdef USE_SKINNING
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
#endif`,dx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fx=`#ifdef USE_SKINNING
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
#endif`,px=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vx=`#ifdef USE_TRANSMISSION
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
#endif`,_x=`#ifdef USE_TRANSMISSION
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
#endif`,Mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const wx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ex=`uniform sampler2D t2D;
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
}`,Ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tx=`uniform float backgroundBlurriness;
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
}`,Cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Px=`#include <common>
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
}`,Lx=`#if DEPTH_PACKING == 3200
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
}`,Ix=`#define DISTANCE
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
}`,Dx=`#define DISTANCE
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
}`,Nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ux=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fx=`uniform float scale;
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
}`,Ox=`uniform vec3 diffuse;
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
}`,kx=`#include <common>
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
}`,Bx=`uniform vec3 diffuse;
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
}`,zx=`#define LAMBERT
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
}`,Gx=`#define LAMBERT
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
}`,Hx=`#define MATCAP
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
}`,Vx=`#define MATCAP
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
}`,Wx=`#define NORMAL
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
}`,Xx=`#define NORMAL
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
}`,$x=`#define PHONG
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
}`,qx=`#define PHONG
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
}`,Yx=`#define STANDARD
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
}`,Zx=`#define STANDARD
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
}`,Kx=`#define TOON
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
}`,Jx=`#define TOON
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
}`,Qx=`uniform float size;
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
}`,jx=`uniform vec3 diffuse;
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
}`,tv=`#include <common>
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
}`,ev=`uniform vec3 color;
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
}`,nv=`uniform float rotation;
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
}`,iv=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:Em,alphahash_pars_fragment:Am,alphamap_fragment:Tm,alphamap_pars_fragment:Cm,alphatest_fragment:Rm,alphatest_pars_fragment:Pm,aomap_fragment:Lm,aomap_pars_fragment:Im,batching_pars_vertex:Dm,batching_vertex:Nm,begin_vertex:Um,beginnormal_vertex:Fm,bsdfs:Om,iridescence_fragment:km,bumpmap_pars_fragment:Bm,clipping_planes_fragment:zm,clipping_planes_pars_fragment:Gm,clipping_planes_pars_vertex:Hm,clipping_planes_vertex:Vm,color_fragment:Wm,color_pars_fragment:Xm,color_pars_vertex:$m,color_vertex:qm,common:Ym,defaultnormal_vertex:Zm,displacementmap_pars_vertex:Km,displacementmap_vertex:Jm,emissivemap_fragment:Qm,emissivemap_pars_fragment:jm,colorspace_fragment:tg,colorspace_pars_fragment:eg,envmap_fragment:ng,envmap_common_pars_fragment:ig,envmap_pars_fragment:sg,envmap_pars_vertex:rg,envmap_physical_pars_fragment:gg,envmap_vertex:ag,fog_vertex:og,fog_pars_vertex:lg,fog_fragment:cg,fog_pars_fragment:hg,gradientmap_pars_fragment:ug,lightmap_pars_fragment:dg,lights_lambert_fragment:fg,lights_lambert_pars_fragment:pg,lights_pars_begin:mg,lights_toon_fragment:xg,lights_toon_pars_fragment:vg,lights_phong_fragment:_g,lights_phong_pars_fragment:Mg,lights_physical_fragment:yg,lights_physical_pars_fragment:Sg,lights_fragment_begin:bg,lights_fragment_maps:wg,lights_fragment_end:Eg,lightprobes_pars_fragment:Ag,logdepthbuf_fragment:Tg,logdepthbuf_pars_fragment:Cg,logdepthbuf_pars_vertex:Rg,logdepthbuf_vertex:Pg,map_fragment:Lg,map_pars_fragment:Ig,map_particle_fragment:Dg,map_particle_pars_fragment:Ng,metalnessmap_fragment:Ug,metalnessmap_pars_fragment:Fg,morphinstance_vertex:Og,morphcolor_vertex:kg,morphnormal_vertex:Bg,morphtarget_pars_vertex:zg,morphtarget_vertex:Gg,normal_fragment_begin:Hg,normal_fragment_maps:Vg,normal_pars_fragment:Wg,normal_pars_vertex:Xg,normal_vertex:$g,normalmap_pars_fragment:qg,clearcoat_normal_fragment_begin:Yg,clearcoat_normal_fragment_maps:Zg,clearcoat_pars_fragment:Kg,iridescence_pars_fragment:Jg,opaque_fragment:Qg,packing:jg,premultiplied_alpha_fragment:tx,project_vertex:ex,dithering_fragment:nx,dithering_pars_fragment:ix,roughnessmap_fragment:sx,roughnessmap_pars_fragment:rx,shadowmap_pars_fragment:ax,shadowmap_pars_vertex:ox,shadowmap_vertex:lx,shadowmask_pars_fragment:cx,skinbase_vertex:hx,skinning_pars_vertex:ux,skinning_vertex:dx,skinnormal_vertex:fx,specularmap_fragment:px,specularmap_pars_fragment:mx,tonemapping_fragment:gx,tonemapping_pars_fragment:xx,transmission_fragment:vx,transmission_pars_fragment:_x,uv_pars_fragment:Mx,uv_pars_vertex:yx,uv_vertex:Sx,worldpos_vertex:bx,background_vert:wx,background_frag:Ex,backgroundCube_vert:Ax,backgroundCube_frag:Tx,cube_vert:Cx,cube_frag:Rx,depth_vert:Px,depth_frag:Lx,distance_vert:Ix,distance_frag:Dx,equirect_vert:Nx,equirect_frag:Ux,linedashed_vert:Fx,linedashed_frag:Ox,meshbasic_vert:kx,meshbasic_frag:Bx,meshlambert_vert:zx,meshlambert_frag:Gx,meshmatcap_vert:Hx,meshmatcap_frag:Vx,meshnormal_vert:Wx,meshnormal_frag:Xx,meshphong_vert:$x,meshphong_frag:qx,meshphysical_vert:Yx,meshphysical_frag:Zx,meshtoon_vert:Kx,meshtoon_frag:Jx,points_vert:Qx,points_frag:jx,shadow_vert:tv,shadow_frag:ev,sprite_vert:nv,sprite_frag:iv},At={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},Kn={basic:{uniforms:dn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:dn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new kt(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:dn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:dn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:dn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new kt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:dn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:dn([At.points,At.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:dn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:dn([At.common,At.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:dn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:dn([At.sprite,At.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:dn([At.common,At.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:dn([At.lights,At.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Kn.physical={uniforms:dn([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};const Aa={r:0,b:0,g:0},sv=new ge,tf=new Qt;tf.set(-1,0,0,0,1,0,0,0,1);function rv(i,t,e,n,s,r){const a=new kt(0);let o=s===!0?0:1,l,c,h=null,d=0,f=null;function u(x){let S=x.isScene===!0?x.background:null;if(S&&S.isTexture){const _=x.backgroundBlurriness>0;S=t.get(S,_)}return S}function p(x){let S=!1;const _=u(x);_===null?m(a,o):_&&_.isColor&&(m(_,1),S=!0);const y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(x,S){const _=u(S);_&&_.isCubeTexture?(c===void 0&&(c=new U(new Ee(1,1,1),new Qi({name:"BackgroundCubeMaterial",uniforms:Xs(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,b,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(sv.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(tf),c.material.toneMapped=me.getTransfer(_.colorSpace)!==we,(h!==_||d!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new U(new pn(2,2),new Qi({name:"BackgroundMaterial",uniforms:Xs(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=me.getTransfer(_.colorSpace)!==we,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,f=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,S){x.getRGB(Aa,Zd(i)),e.buffers.color.setClear(Aa.r,Aa.g,Aa.b,S,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,S=1){a.set(x),o=S,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:p,addToRenderList:v,dispose:g}}function av(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(I,k,B,P,X){let W=!1;const z=d(I,P,B,k);r!==z&&(r=z,c(r.object)),W=u(I,P,B,X),W&&p(I,P,B,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,_(I,k,B,P),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function d(I,k,B,P){const X=P.wireframe===!0;let W=n[k.id];W===void 0&&(W={},n[k.id]=W);const z=I.isInstancedMesh===!0?I.id:0;let rt=W[z];rt===void 0&&(rt={},W[z]=rt);let q=rt[B.id];q===void 0&&(q={},rt[B.id]=q);let et=q[X];return et===void 0&&(et=f(l()),q[X]=et),et}function f(I){const k=[],B=[],P=[];for(let X=0;X<e;X++)k[X]=0,B[X]=0,P[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:B,attributeDivisors:P,object:I,attributes:{},index:null}}function u(I,k,B,P){const X=r.attributes,W=k.attributes;let z=0;const rt=B.getAttributes();for(const q in rt)if(rt[q].location>=0){const st=X[q];let Rt=W[q];if(Rt===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(Rt=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(Rt=I.instanceColor)),st===void 0||st.attribute!==Rt||Rt&&st.data!==Rt.data)return!0;z++}return r.attributesNum!==z||r.index!==P}function p(I,k,B,P){const X={},W=k.attributes;let z=0;const rt=B.getAttributes();for(const q in rt)if(rt[q].location>=0){let st=W[q];st===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(st=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(st=I.instanceColor));const Rt={};Rt.attribute=st,st&&st.data&&(Rt.data=st.data),X[q]=Rt,z++}r.attributes=X,r.attributesNum=z,r.index=P}function v(){const I=r.newAttributes;for(let k=0,B=I.length;k<B;k++)I[k]=0}function m(I){g(I,0)}function g(I,k){const B=r.newAttributes,P=r.enabledAttributes,X=r.attributeDivisors;B[I]=1,P[I]===0&&(i.enableVertexAttribArray(I),P[I]=1),X[I]!==k&&(i.vertexAttribDivisor(I,k),X[I]=k)}function x(){const I=r.newAttributes,k=r.enabledAttributes;for(let B=0,P=k.length;B<P;B++)k[B]!==I[B]&&(i.disableVertexAttribArray(B),k[B]=0)}function S(I,k,B,P,X,W,z){z===!0?i.vertexAttribIPointer(I,k,B,X,W):i.vertexAttribPointer(I,k,B,P,X,W)}function _(I,k,B,P){v();const X=P.attributes,W=B.getAttributes(),z=k.defaultAttributeValues;for(const rt in W){const q=W[rt];if(q.location>=0){let et=X[rt];if(et===void 0&&(rt==="instanceMatrix"&&I.instanceMatrix&&(et=I.instanceMatrix),rt==="instanceColor"&&I.instanceColor&&(et=I.instanceColor)),et!==void 0){const st=et.normalized,Rt=et.itemSize,$t=t.get(et);if($t===void 0)continue;const J=$t.buffer,ft=$t.type,wt=$t.bytesPerElement,zt=ft===i.INT||ft===i.UNSIGNED_INT||et.gpuType===mc;if(et.isInterleavedBufferAttribute){const pt=et.data,Ft=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,_e=et.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Ut=0;Ut<q.locationSize;Ut++)g(q.location+Ut,pt.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Ut=0;Ut<q.locationSize;Ut++)m(q.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Ut=0;Ut<q.locationSize;Ut++)S(q.location+Ut,Rt/q.locationSize,ft,st,Ft*wt,(_e+Rt/q.locationSize*Ut)*wt,zt)}else{if(et.isInstancedBufferAttribute){for(let pt=0;pt<q.locationSize;pt++)g(q.location+pt,et.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let pt=0;pt<q.locationSize;pt++)m(q.location+pt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let pt=0;pt<q.locationSize;pt++)S(q.location+pt,Rt/q.locationSize,ft,st,Rt*wt,Rt/q.locationSize*pt*wt,zt)}}else if(z!==void 0){const st=z[rt];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(q.location,st);break;case 3:i.vertexAttrib3fv(q.location,st);break;case 4:i.vertexAttrib4fv(q.location,st);break;default:i.vertexAttrib1fv(q.location,st)}}}}x()}function y(){C();for(const I in n){const k=n[I];for(const B in k){const P=k[B];for(const X in P){const W=P[X];for(const z in W)h(W[z].object),delete W[z];delete P[X]}}delete n[I]}}function b(I){if(n[I.id]===void 0)return;const k=n[I.id];for(const B in k){const P=k[B];for(const X in P){const W=P[X];for(const z in W)h(W[z].object),delete W[z];delete P[X]}}delete n[I.id]}function M(I){for(const k in n){const B=n[k];for(const P in B){const X=B[P];if(X[I.id]===void 0)continue;const W=X[I.id];for(const z in W)h(W[z].object),delete W[z];delete X[I.id]}}}function w(I){for(const k in n){const B=n[k],P=I.isInstancedMesh===!0?I.id:0,X=B[P];if(X!==void 0){for(const W in X){const z=X[W];for(const rt in z)h(z[rt].object),delete z[rt];delete X[W]}delete B[P],Object.keys(B).length===0&&delete n[k]}}}function C(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:T,dispose:y,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:M,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function ov(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function lv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(M){return!(M!==Vn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){const w=M===ni&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==wn&&M!==Hn&&!w&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:_,maxSamples:y,samples:b}}function cv(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Ti,o=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){const p=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{const x=r?0:n,S=x*4;let _=g.clippingState||null;l.value=_,_=h(p,f,S,u);for(let y=0;y!==S;++y)_[y]=e[y];g.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,p){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,p!==!0||m===null){const g=u+v*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,_=u;S!==v;++S,_+=4)a.copy(d[S]).applyMatrix4(x,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}class Lc extends ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ud(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ee(5,5,5),r=new Qi({name:"CubemapFromEquirect",uniforms:Xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:Ns});r.uniforms.tEquirect.value=e;const a=new U(s,r),o=e.minFilter;return e.minFilter===jn&&(e.minFilter=on),new nc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const ou=256,hv=3,uv=20,ef=256,nf=16,dv=3,fv=new F,pv=new kt;class Za{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new nc(1,10,null),this._boxMesh=new U(new Ee(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=fv}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(pv));const m=new nc(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ou,l0(t))}_fromTexture(t,e){t.mapping===zs||t.mapping===Pr?this._setSize(t.image.length===0?ou:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=lu(t,!1,!1),n=Math.log2(t)-hv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=lu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===zs||t.mapping===Pr?(this._cubemapMaterial===null&&(this._cubemapMaterial=hu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=mv(),this._integrationMaterial=gv());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/nf);for(let a=0;a<=n;a++){const o=Za.lodToRoughness(a,n);if(a>n-dv)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(ef*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=xv());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}}function lu(i,t,e){return new Lc(i,{minFilter:jn,generateMipmaps:t,type:ni,colorSpace:Ha,depthBuffer:e})}function Wr(i,t,e){return new Qi({name:i,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:_n,blending:Ns,depthTest:!1,depthWrite:!1})}function mv(){return Wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ef}u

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
	`)}function gv(){return Wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:nf}},`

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
	`)}function xv(){return Wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${uv}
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
	`)}function cu(){return Wr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function hu(){return Wr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function vv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,u=!1){return f==null?null:u?a(f):r(f)}function r(f){if(f&&f.isTexture){const u=f.mapping;if(u===yo||u===So)if(t.has(f)){const p=t.get(f).texture;return o(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const v=new Lc(p.height);return v.fromEquirectangularTexture(i,f),t.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const u=f.mapping,p=u===yo||u===So,v=u===zs||u===Pr;if(p||v){let m=e.get(f);const g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Za(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{const x=f.image;return p&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new Za(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,u){return u===yo?f.mapping=zs:u===So&&(f.mapping=Pr),f}function l(f){let u=0;const p=6;for(let v=0;v<p;v++)f[v]!==void 0&&u++;return u===p}function c(f){const u=f.target;u.removeEventListener("dispose",c);const p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(f){const u=f.target;u.removeEventListener("dispose",h);const p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function _v(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Oa("WebGLRenderer: "+n+" extension not supported."),s}}}function Mv(i,t,e,n){const s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(const m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);const v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(p){const v=p.attributes;for(const m in v)t.update(v[m],i.ARRAY_BUFFER)}function d(p){const v=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const x=v!==null?v.array.length:m.array.length/3-1,S=m.count>=65535?Id:Ld,_=new S(Math.ceil(x/3)*6,1),y=_.array;if(v!==null){const M=v.array;g=v.version;for(let w=0,C=0;w<x;w+=3){const T=M[w+0],I=M[w+1],k=M[w+2];y[C++]=T,y[C++]=I,y[C++]=I,y[C++]=k,y[C++]=k,y[C++]=T}}else{g=m.version;for(let M=0,w=0;M<x;M+=3){const C=M+0,T=M+1,I=M+2;y[w++]=C,y[w++]=T,y[w++]=T,y[w++]=I,y[w++]=I,y[w++]=C}}_.version=g;const b=r.get(p);b&&t.remove(b),r.set(p,_)}function f(p){const v=r.get(p);if(v){const m=p.index;m!==null&&v.version<m.version&&d(p)}else d(p);return r.get(p)}function u(){for(const p in s){const v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function yv(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,u){u!==0&&(i.drawElementsInstanced(n,f,r,d*a,u),e.update(f,n,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,u);let v=0;for(let m=0;m<u;m++)v+=f[m];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Sv(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ve("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function bv(i,t,e){const n=new WeakMap,s=new Fe;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==d){let C=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();const u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let S=0;u===!0&&(S=1),p===!0&&(S=2),v===!0&&(S=3);let _=o.attributes.position.count*S,y=1;_>t.maxTextureSize&&(y=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const b=new Float32Array(_*y*4*d),M=new Cd(b,_,y,d);M.type=Hn,M.needsUpdate=!0;const w=S*4;for(let T=0;T<d;T++){const I=m[T],k=g[T],B=x[T],P=_*y*4*T;for(let X=0;X<I.count;X++){const W=X*w;u===!0&&(s.fromBufferAttribute(I,X),b[P+W+0]=s.x,b[P+W+1]=s.y,b[P+W+2]=s.z,b[P+W+3]=0),p===!0&&(s.fromBufferAttribute(k,X),b[P+W+4]=s.x,b[P+W+5]=s.y,b[P+W+6]=s.z,b[P+W+7]=0),v===!0&&(s.fromBufferAttribute(B,X),b[P+W+8]=s.x,b[P+W+9]=s.y,b[P+W+10]=s.z,b[P+W+11]=B.itemSize===4?s.w:1)}}f={count:d,texture:M,size:new bt(_,y)},n.set(o,f),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let v=0;v<c.length;v++)u+=c[v];const p=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function wv(i,t,e,n,s){let r=new WeakMap;function a(c){const h=s.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const Ev={[od]:"LINEAR_TONE_MAPPING",[ld]:"REINHARD_TONE_MAPPING",[cd]:"CINEON_TONE_MAPPING",[hd]:"ACES_FILMIC_TONE_MAPPING",[dd]:"AGX_TONE_MAPPING",[fd]:"NEUTRAL_TONE_MAPPING",[ud]:"CUSTOM_TONE_MAPPING"};function Av(i,t,e,n,s,r){const a=new ti(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Se;h.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ee([0,2,0,0,2,0],2));const d=new gm({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new U(h,d),u=new Qd(-1,1,1,-1,0,1);let p=null,v=null,m=!1,g,x=null,S=[],_=!1;this.setSize=function(y,b){a.setSize(y,b),o!==null&&o.setSize(y,b),l!==null&&l.setSize(y,b);for(let M=0;M<S.length;M++){const w=S[M];w.setSize&&w.setSize(y,b)}},this.setEffects=function(y){S=y,_=S.length>0&&S[0].isRenderPass===!0;const b=a.width,M=a.height;S.length>0&&o===null&&(o=new ti(b,M,{type:ni,depthBuffer:!1,stencilBuffer:!1}),l=new ti(b,M,{type:ni,depthBuffer:!1,stencilBuffer:!1}));const w=s===!0&&S.some(C=>C.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Hs(b,M),r===!0&&(c.format=Ri,c.type=Gs)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let C=0;C<S.length;C++){const T=S[C];T.setSize&&T.setSize(b,M),w&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(y,b){if(m||y.toneMapping===fi&&S.length===0)return!1;if(x=b,b!==null){const M=b.width,w=b.height;(a.width!==M||a.height!==w)&&this.setSize(M,w)}return _===!1&&y.setRenderTarget(a),g=y.toneMapping,y.toneMapping=fi,!0},this.hasRenderPass=function(){return _},this.end=function(y,b){y.toneMapping=g,m=!0;let M=a,w=o;for(let C=0;C<S.length;C++){const T=S[C];T.enabled!==!1&&(T.render(y,w,M,b),T.needsSwap!==!1&&(M=w,w=w===o?l:o))}if(p!==y.outputColorSpace||v!==y.toneMapping){p=y.outputColorSpace,v=y.toneMapping,d.defines={},me.getTransfer(p)===we&&(d.defines.SRGB_TRANSFER="");const C=Ev[v];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=M.texture,y.setRenderTarget(x),y.render(f,u),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}const sf=new cn,rf=new Hs(1,1),af=new Od(1),of=new Cd,lf=new p0,cf=new Ud,uu=[],du=[],fu=new Float32Array(16),pu=new Float32Array(9),mu=new Float32Array(4);function Ys(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=uu[s];if(r===void 0&&(r=new Float32Array(s),uu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function We(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Xe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function so(i,t){let e=du[t];e===void 0&&(e=new Int32Array(t),du[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Tv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Cv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2fv(this.addr,t),Xe(e,t)}}function Rv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;i.uniform3fv(this.addr,t),Xe(e,t)}}function Pv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4fv(this.addr,t),Xe(e,t)}}function Lv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;mu.set(n),i.uniformMatrix2fv(this.addr,!1,mu),Xe(e,n)}}function Iv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;pu.set(n),i.uniformMatrix3fv(this.addr,!1,pu),Xe(e,n)}}function Dv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;fu.set(n),i.uniformMatrix4fv(this.addr,!1,fu),Xe(e,n)}}function Nv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Uv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2iv(this.addr,t),Xe(e,t)}}function Fv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3iv(this.addr,t),Xe(e,t)}}function Ov(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4iv(this.addr,t),Xe(e,t)}}function kv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Bv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2uiv(this.addr,t),Xe(e,t)}}function zv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3uiv(this.addr,t),Xe(e,t)}}function Gv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4uiv(this.addr,t),Xe(e,t)}}function ro(i){return i.version===0&&(i.compareFunction=bd,i.needsUpdate=!0),i}function Hv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ro(rf):r=sf,e.setTexture2D(t||r,s)}function Vv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||lf,s)}function Wv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ro(af):r=cf,e.setTextureCube(t||r,s)}function Xv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||of,s)}function $v(i){switch(i){case 5126:return Tv;case 35664:return Cv;case 35665:return Rv;case 35666:return Pv;case 35674:return Lv;case 35675:return Iv;case 35676:return Dv;case 5124:case 35670:return Nv;case 35667:case 35671:return Uv;case 35668:case 35672:return Fv;case 35669:case 35673:return Ov;case 5125:return kv;case 36294:return Bv;case 36295:return zv;case 36296:return Gv;case 35678:case 36198:case 36298:case 36306:case 35682:return Hv;case 35679:case 36299:case 36307:return Vv;case 35680:case 36300:case 36308:case 36293:return Wv;case 36289:case 36303:case 36311:case 36292:return Xv}}function qv(i,t){i.uniform1fv(this.addr,t)}function Yv(i,t){const e=Ys(t,this.size,2);i.uniform2fv(this.addr,e)}function Zv(i,t){const e=Ys(t,this.size,3);i.uniform3fv(this.addr,e)}function Kv(i,t){const e=Ys(t,this.size,4);i.uniform4fv(this.addr,e)}function Jv(i,t){const e=Ys(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Qv(i,t){const e=Ys(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function jv(i,t){const e=Ys(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function t_(i,t){i.uniform1iv(this.addr,t)}function e_(i,t){i.uniform2iv(this.addr,t)}function n_(i,t){i.uniform3iv(this.addr,t)}function i_(i,t){i.uniform4iv(this.addr,t)}function s_(i,t){i.uniform1uiv(this.addr,t)}function r_(i,t){i.uniform2uiv(this.addr,t)}function a_(i,t){i.uniform3uiv(this.addr,t)}function o_(i,t){i.uniform4uiv(this.addr,t)}function l_(i,t,e){const n=this.cache,s=t.length,r=so(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ro(rf):a=sf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function c_(i,t,e){const n=this.cache,s=t.length,r=so(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||lf,r[a])}function h_(i,t,e){const n=this.cache,s=t.length,r=so(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ro(af):a=cf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function u_(i,t,e){const n=this.cache,s=t.length,r=so(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||of,r[a])}function d_(i){switch(i){case 5126:return qv;case 35664:return Yv;case 35665:return Zv;case 35666:return Kv;case 35674:return Jv;case 35675:return Qv;case 35676:return jv;case 5124:case 35670:return t_;case 35667:case 35671:return e_;case 35668:case 35672:return n_;case 35669:case 35673:return i_;case 5125:return s_;case 36294:return r_;case 36295:return a_;case 36296:return o_;case 35678:case 36198:case 36298:case 36306:case 35682:return l_;case 35679:case 36299:case 36307:return c_;case 35680:case 36300:case 36308:case 36293:return h_;case 36289:case 36303:case 36311:case 36292:return u_}}class f_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$v(e.type)}}class p_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=d_(e.type)}}class m_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const jo=/(\w+)(\])?(\[|\.)?/g;function gu(i,t){i.seq.push(t),i.map[t.id]=t}function g_(i,t,e){const n=i.name,s=n.length;for(jo.lastIndex=0;;){const r=jo.exec(n),a=jo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){gu(e,c===void 0?new f_(o,i,t):new p_(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new m_(o),gu(e,d)),e=d}}}class ka{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);g_(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function xu(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const x_=37297;let v_=0;function __(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const vu=new Qt;function M_(i){me._getMatrix(vu,me.workingColorSpace,i);const t=`mat3( ${vu.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case Va:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function _u(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+__(i.getShaderSource(t),o)}else return r}function y_(i,t){const e=M_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const S_={[od]:"Linear",[ld]:"Reinhard",[cd]:"Cineon",[hd]:"ACESFilmic",[dd]:"AgX",[fd]:"Neutral",[ud]:"Custom"};function b_(i,t){const e=S_[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ta=new F;function w_(){me.getLuminanceCoefficients(Ta);const i=Ta.x.toFixed(4),t=Ta.y.toFixed(4),e=Ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function E_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mr).join(`
`)}function A_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function T_(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function mr(i){return i!==""}function Mu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function yu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const C_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ic(i){return i.replace(C_,R_)}function R_(i,t){const e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ic(e)}const P_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Su(i){return i.replace(P_,L_)}function L_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const I_={[Ia]:"SHADOWMAP_TYPE_PCF",[fr]:"SHADOWMAP_TYPE_VSM"};function D_(i){return I_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const N_={[Pr]:"ENVMAP_MODE_REFRACTION"};function U_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":N_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const F_={[pc]:"ENVMAP_BLENDING_MULTIPLY",[$p]:"ENVMAP_BLENDING_MIX",[qp]:"ENVMAP_BLENDING_ADD"};function O_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":F_[i.combine]||"ENVMAP_BLENDING_NONE"}function k_(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=D_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=U_(e),d=O_(e),f=E_(e),u=A_(r),p=s.createProgram();let v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(mr).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(mr).join(`
`),m.length>0&&(m+=`
`)):(v=[bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mr).join(`
`),m=[bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?ce.tonemapping_pars_fragment:"",e.toneMapping!==fi?b_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,y_("linearToOutputTexel",e.outputColorSpace),w_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mr).join(`
`)),a=ic(a),a=Mu(a,e),a=yu(a,e),o=ic(o),o=Mu(o,e),o=yu(o,e),a=Su(a),o=Su(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=g+v+a,S=g+m+o,_=xu(s,s.VERTEX_SHADER,x),y=xu(s,s.FRAGMENT_SHADER,S);s.attachShader(p,_),s.attachShader(p,y),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(T){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(p)||"",k=s.getShaderInfoLog(_)||"",B=s.getShaderInfoLog(y)||"",P=I.trim(),X=k.trim(),W=B.trim();let z=!0,rt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,_,y);else{const q=_u(s,_,"vertex"),et=_u(s,y,"fragment");ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+P+`
`+q+`
`+et)}else P!==""?Zt("WebGLProgram: Program Info Log:",P):(X===""||W==="")&&(rt=!1);rt&&(T.diagnostics={runnable:z,programLog:P,vertexShader:{log:X,prefix:v},fragmentShader:{log:W,prefix:m}})}s.deleteShader(_),s.deleteShader(y),M=new ka(s,p),w=T_(s,p)}let M;this.getUniforms=function(){return M===void 0&&b(this),M};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,x_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=v_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=y,this}let B_=0;class z_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new G_(t),e.set(t,n)),n}}class G_{constructor(t){this.id=B_++,this.code=t,this.usedTimes=0}}function H_(i){return i===Ki||i===Ba||i===za}function V_(i,t,e,n,s,r){const a=new Rd,o=new z_,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,w,C,T,I,k){const B=T.fog,P=I.geometry,X=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?T.environment:null,W=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,z=t.get(M.envMap||X,W),rt=f[M.type];let q=n.precision;M.precision!==null&&(q=n.getMaxPrecision(M.precision),q!==M.precision&&Zt("WebGLProgram.getParameters:",M.precision,"not supported, using",q,"instead."));const et=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,st=et!==void 0?et.length:0;let Rt=0;P.morphAttributes.position!==void 0&&(Rt=1),P.morphAttributes.normal!==void 0&&(Rt=2),P.morphAttributes.color!==void 0&&(Rt=3);let $t,J,ft,wt;if(rt){const Et=Kn[rt];$t=Et.vertexShader,J=Et.fragmentShader}else{$t=M.vertexShader,J=M.fragmentShader;const Et=o.getVertexShaderStage(M),be=o.getFragmentShaderStage(M);o.update(M,Et,be),ft=Et.id,wt=be.id}const zt=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Ft=I.isInstancedMesh===!0,_e=I.isBatchedMesh===!0,Ut=!!M.map,se=!!M.matcap,he=!!z,ne=he&&z.isPMREMTexture===!0,ie=!!M.aoMap,Re=!!M.lightMap,Te=!!M.bumpMap&&M.wireframe===!1,Pe=!!M.normalMap,Ze=!!M.displacementMap,Ne=!!M.emissiveMap,Z=!!M.metalnessMap,at=!!M.roughnessMap,Lt=M.anisotropy>0,L=M.clearcoat>0,Bt=M.diffuseRoughness>0,Vt=M.dispersion>0,oe=M.retroreflectivity>0,ut=M.iridescence>0,Kt=M.sheen>0,Pt=M.transmission>0,Jt=Lt&&!!M.anisotropyMap,R=L&&!!M.clearcoatMap,E=L&&!!M.clearcoatNormalMap,G=L&&!!M.clearcoatRoughnessMap,ot=Bt&&!!M.diffuseRoughnessMap,nt=ut&&!!M.iridescenceMap,mt=ut&&!!M.iridescenceThicknessMap,Mt=Kt&&!!M.sheenColorMap,Q=Kt&&!!M.sheenRoughnessMap,j=!!M.specularMap,xt=!!M.specularColorMap,N=!!M.specularIntensityMap,tt=Pt&&!!M.transmissionMap,K=Pt&&!!M.thicknessMap,vt=!!M.gradientMap,dt=!!M.alphaMap,gt=M.alphaTest>0,Wt=!!M.alphaHash,le=!!M.extensions;let ct=fi;M.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(ct=i.toneMapping);const Xt=ne?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,ae={shaderID:rt,shaderType:M.type,shaderName:M.name,vertexShader:$t,fragmentShader:J,defines:M.defines,customVertexShaderID:ft,customFragmentShaderID:wt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:q,batching:_e,batchingColor:_e&&I._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&I.instanceColor!==null,instancingMorph:Ft&&I.morphTexture!==null,outputColorSpace:zt===null?i.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Ut,matcap:se,envMap:he,envMapMode:he&&z.mapping,envMapPMREM:ne,envMapMaxLod:ne?Xt.length-1:null,envMapSize:ne?Xt[0].width:null,aoMap:ie,lightMap:Re,bumpMap:Te,normalMap:Pe,displacementMap:Ze,emissiveMap:Ne,normalMapObjectSpace:Pe&&M.normalMapType===Kp,normalMapTangentSpace:Pe&&M.normalMapType===Ga,packedNormalMap:Pe&&M.normalMapType===Ga&&H_(M.normalMap.format),metalnessMap:Z,roughnessMap:at,anisotropy:Lt,anisotropyMap:Jt,clearcoat:L,clearcoatMap:R,clearcoatNormalMap:E,clearcoatRoughnessMap:G,diffuseRoughness:Bt,diffuseRoughnessMap:ot,dispersion:Vt,retroreflection:oe,iridescence:ut,iridescenceMap:nt,iridescenceThicknessMap:mt,sheen:Kt,sheenColorMap:Mt,sheenRoughnessMap:Q,specularMap:j,specularColorMap:xt,specularIntensityMap:N,transmission:Pt,transmissionMap:tt,thicknessMap:K,gradientMap:vt,opaque:M.transparent===!1&&M.blending===xr&&M.alphaToCoverage===!1,alphaMap:dt,alphaTest:gt,alphaHash:Wt,combine:M.combine,mapUv:Ut&&u(M.map.channel),aoMapUv:ie&&u(M.aoMap.channel),lightMapUv:Re&&u(M.lightMap.channel),bumpMapUv:Te&&u(M.bumpMap.channel),normalMapUv:Pe&&u(M.normalMap.channel),displacementMapUv:Ze&&u(M.displacementMap.channel),emissiveMapUv:Ne&&u(M.emissiveMap.channel),metalnessMapUv:Z&&u(M.metalnessMap.channel),roughnessMapUv:at&&u(M.roughnessMap.channel),anisotropyMapUv:Jt&&u(M.anisotropyMap.channel),clearcoatMapUv:R&&u(M.clearcoatMap.channel),clearcoatNormalMapUv:E&&u(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&u(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&u(M.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&u(M.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&u(M.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&u(M.sheenColorMap.channel),sheenRoughnessMapUv:Q&&u(M.sheenRoughnessMap.channel),specularMapUv:j&&u(M.specularMap.channel),specularColorMapUv:xt&&u(M.specularColorMap.channel),specularIntensityMapUv:N&&u(M.specularIntensityMap.channel),transmissionMapUv:tt&&u(M.transmissionMap.channel),thicknessMapUv:K&&u(M.thicknessMap.channel),alphaMapUv:dt&&u(M.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Pe||Lt),vertexNormals:!!P.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!P.attributes.uv&&(Ut||dt),fog:!!B,useFog:M.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||P.attributes.normal===void 0&&Pe===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:Rt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:k.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,decodeVideoTexture:Ut&&M.map.isVideoTexture===!0&&me.getTransfer(M.map.colorSpace)===we,decodeVideoTextureEmissive:Ne&&M.emissiveMap.isVideoTexture===!0&&me.getTransfer(M.emissiveMap.colorSpace)===we,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ce,flipSided:M.side===_n,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:le&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&M.extensions.multiDraw===!0||_e)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ae.vertexUv1s=l.has(1),ae.vertexUv2s=l.has(2),ae.vertexUv3s=l.has(3),l.clear(),ae}function v(M){const w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(const C in M.defines)w.push(C),w.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(m(w,M),g(w,M),w.push(i.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function m(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapPMREM),M.push(w.envMapMaxLod),M.push(w.envMapSize),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.diffuseRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.numSunLights),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numSunLightShadows),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.numLightProbeGrids),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function g(M,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),M.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),M.push(a.mask)}function x(M){const w=f[M.type];let C;if(w){const T=Kn[w];C=fm.clone(T.uniforms)}else C=M.uniforms;return C}function S(M,w){let C=h.get(w);return C!==void 0?++C.usedTimes:(C=new k_(i,w,M,s),c.push(C),h.set(w,C)),C}function _(M){if(--M.usedTimes===0){const w=c.indexOf(M);c[w]=c[c.length-1],c.pop(),h.delete(M.cacheKey),M.destroy()}}function y(M){o.remove(M)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:x,acquireProgram:S,releaseProgram:_,releaseShaderCache:y,programs:c,dispose:b}}function W_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function X_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function wu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Eu(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,p,v,m,g){let x=i[t];return x===void 0?(x={id:f.id,object:f,geometry:u,material:p,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:g},i[t]=x):(x.id=f.id,x.object=f,x.geometry=u,x.material=p,x.materialVariant=a(f),x.groupOrder=v,x.renderOrder=f.renderOrder,x.z=m,x.group=g),t++,x}function l(f,u,p,v,m,g,x){x.reversedDepth===!0&&(m=-m);const S=o(f,u,p,v,m,g);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):e.push(S)}function c(f,u,p,v,m,g){const x=o(f,u,p,v,m,g);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function h(f,u){e.length>1&&e.sort(f||X_),n.length>1&&n.sort(u||wu),s.length>1&&s.sort(u||wu)}function d(){for(let f=t,u=i.length;f<u;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function $_(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Eu,i.set(n,[a])):s>=r.length?(a=new Eu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function q_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new kt};break;case"SpotLight":e={position:new F,direction:new F,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function Y_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Z_=0;function K_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function J_(i){const t=new q_,e=Y_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);const s=new F,r=new ge,a=new ge;function o(c){let h=0,d=0,f=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let u=0,p=0,v=0,m=0,g=0,x=0,S=0,_=0,y=0,b=0,M=0,w=0,C=0,T=0;c.sort(K_);for(let k=0,B=c.length;k<B;k++){const P=c[k],X=P.color,W=P.intensity,z=P.distance;let rt=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ki?rt=P.shadow.map.texture:rt=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=X.r*W,d+=X.g*W,f+=X.b*W;else if(P.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(P.sh.coefficients[q],W);T++}else if(P.isSunLight){const q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const et=P.shadow,st=e.get(P);st.shadowIntensity=et.intensity,st.shadowBias=et.bias,st.shadowNormalBias=et.normalBias,st.shadowRadius=et.radius,st.shadowMapSize.copy(et.mapSize).multiply(et.getFrameExtents()),n.sunShadow[p]=st,n.sunShadowMap[p]=rt;const Rt=et.getViewportCount();for(let $t=0;$t<Rt;$t++)n.sunShadowMatrix[v+$t]=et.getMatrix($t),n.sunShadowCascade[v+$t]=et._cascadeData[$t];v+=Rt,p++}n.sun[u]=q,u++}else if(P.isDirectionalLight){const q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const et=P.shadow,st=e.get(P);st.shadowIntensity=et.intensity,st.shadowBias=et.bias,st.shadowNormalBias=et.normalBias,st.shadowRadius=et.radius,st.shadowMapSize=et.mapSize,n.directionalShadow[m]=st,n.directionalShadowMap[m]=rt,n.directionalShadowMatrix[m]=P.shadow.matrix,y++}n.directional[m]=q,m++}else if(P.isSpotLight){const q=t.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(X).multiplyScalar(W),q.distance=z,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,n.spot[x]=q;const et=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,et.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[x]=et.matrix,P.castShadow){const st=e.get(P);st.shadowIntensity=et.intensity,st.shadowBias=et.bias,st.shadowNormalBias=et.normalBias,st.shadowRadius=et.radius,st.shadowMapSize=et.mapSize,n.spotShadow[x]=st,n.spotShadowMap[x]=rt,M++}x++}else if(P.isRectAreaLight){const q=t.get(P);q.color.copy(X).multiplyScalar(W),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),n.rectArea[S]=q,S++}else if(P.isPointLight){const q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){const et=P.shadow,st=e.get(P);st.shadowIntensity=et.intensity,st.shadowBias=et.bias,st.shadowNormalBias=et.normalBias,st.shadowRadius=et.radius,st.shadowMapSize=et.mapSize,st.shadowCameraNear=et.camera.near,st.shadowCameraFar=et.camera.far,n.pointShadow[g]=st,n.pointShadowMap[g]=rt,n.pointShadowMatrix[g]=P.shadow.matrix,b++}n.point[g]=q,g++}else if(P.isHemisphereLight){const q=t.get(P);q.skyColor.copy(P.color).multiplyScalar(W),q.groundColor.copy(P.groundColor).multiplyScalar(W),n.hemi[_]=q,_++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const I=n.hash;(I.sunLength!==u||I.directionalLength!==m||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==S||I.hemiLength!==_||I.numSunShadows!==p||I.numDirectionalShadows!==y||I.numPointShadows!==b||I.numSpotShadows!==M||I.numSpotMaps!==w||I.numLightProbes!==T)&&(n.sun.length=u,n.directional.length=m,n.spot.length=x,n.rectArea.length=S,n.point.length=g,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+w-C,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=T,I.sunLength=u,I.directionalLength=m,I.pointLength=g,I.spotLength=x,I.rectAreaLength=S,I.hemiLength=_,I.numSunShadows=p,I.numDirectionalShadows=y,I.numPointShadows=b,I.numSpotShadows=M,I.numSpotMaps=w,I.numLightProbes=T,n.version=Z_++)}function l(c,h){let d=0,f=0,u=0,p=0,v=0,m=0;const g=h.matrixWorldInverse;for(let x=0,S=c.length;x<S;x++){const _=c[x];if(_.isSunLight){const y=n.sun[d];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),d++}else if(_.isDirectionalLight){const y=n.directional[f];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(_.isSpotLight){const y=n.spot[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),p++}else if(_.isRectAreaLight){const y=n.rectArea[v];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),v++}else if(_.isPointLight){const y=n.point[u];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),u++}else if(_.isHemisphereLight){const y=n.hemi[m];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Au(i){const t=new J_(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Q_(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Au(i),t.set(s,[o])):r>=a.length?(o=new Au(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const j_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t1=`uniform sampler2D shadow_pass;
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
}`,e1=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],n1=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Tu=new ge,hr=new F,tl=new F;function i1(i,t,e){let n=new Nr;const s=new bt,r=new bt,a=new Fe,o=new xm,l=new vm,c={},h=e.maxTextureSize,d={[$n]:_n,[_n]:$n,[Ce]:Ce},f=new Qi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:j_,fragmentShader:t1}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const p=new Se;p.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new U(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ia;let g=this.type;this.render=function(b,M,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Tp&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ia);const C=i.getRenderTarget(),T=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Ns),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const B=g!==this.type;B&&M.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(X=>X.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,X=b.length;P<X;P++){const W=b[P],z=W.shadow;if(z===void 0){Zt("WebGLShadowMap:",W,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const rt=z.getFrameExtents();s.multiply(rt),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,z.mapSize.y=r.y));const q=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=q,z.map===null||B===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===fr){if(W.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new ti(s.x,s.y,{format:Ki,type:ni,minFilter:on,magFilter:on,generateMipmaps:!1}),z.map.texture.name=W.name+".shadowMap",z.map.depthTexture=new Hs(s.x,s.y,Hn),z.map.depthTexture.name=W.name+".shadowMapDepth",z.map.depthTexture.format=Li,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=en,z.map.depthTexture.magFilter=en}else W.isPointLight?(z.map=new Lc(s.x),z.map.depthTexture=new Od(s.x,ei)):(z.map=new ti(s.x,s.y),z.map.depthTexture=new Hs(s.x,s.y,ei)),z.map.depthTexture.name=W.name+".shadowMap",z.map.depthTexture.format=Li,this.type===Ia?(z.map.depthTexture.compareFunction=q?Sd:yd,z.map.depthTexture.minFilter=on,z.map.depthTexture.magFilter=on):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=en,z.map.depthTexture.magFilter=en);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);const et=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();W.isPointLight!==!0&&z.updateMatrices(W,w);const st=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:w.layers;for(let Rt=0;Rt<et;Rt++){const $t=z.getCamera(Rt);if(W.isPointLight){const J=z.camera,ft=z.matrix,wt=W.distance||J.far;wt!==J.far&&(J.far=wt,J.updateProjectionMatrix()),hr.setFromMatrixPosition(W.matrixWorld),J.position.copy(hr),tl.copy(J.position),tl.add(e1[Rt]),J.up.copy(n1[Rt]),J.lookAt(tl),J.updateMatrixWorld(),ft.makeTranslation(-hr.x,-hr.y,-hr.z),Tu.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Tu,J.coordinateSystem,J.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,Rt),i.clear();else{Rt===0&&(i.setRenderTarget(z.map),i.clear());const J=z.getViewport(Rt);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),k.viewport(a)}n=z.getFrustum(Rt),_(M,w,$t,W,st,this.type)}z.isPointLightShadow!==!0&&this.type===fr&&x(z,w),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(C,T,I)};function x(b,M){const w=t.update(v);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null?b.mapPass=new ti(s.x,s.y,{format:Ki,type:ni}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(M,null,w,f,v,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(M,null,w,u,v,null)}function S(b,M,w,C){let T=null;const I=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)T=I;else if(T=w.isPointLight===!0?l:o,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const k=T.uuid,B=M.uuid;let P=c[k];P===void 0&&(P={},c[k]=P);let X=P[B];X===void 0&&(X=T.clone(),P[B]=X,M.addEventListener("dispose",y)),T=X}if(T.visible=M.visible,T.wireframe=M.wireframe,C===fr?T.side=M.shadowSide!==null?M.shadowSide:M.side:T.side=M.shadowSide!==null?M.shadowSide:d[M.side],T.alphaMap=M.alphaMap,T.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,T.map=M.map,T.clipShadows=M.clipShadows,T.clippingPlanes=M.clippingPlanes,T.clipIntersection=M.clipIntersection,T.displacementMap=M.displacementMap,T.displacementScale=M.displacementScale,T.displacementBias=M.displacementBias,T.wireframeLinewidth=M.wireframeLinewidth,T.linewidth=M.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const k=i.properties.get(T);k.light=w}return T}function _(b,M,w,C,T,I){if(b.visible===!1)return;if(b.layers.test(T)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===fr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);const P=t.update(b),X=b.material;if(Array.isArray(X)){const W=P.groups;for(let z=0,rt=W.length;z<rt;z++){const q=W[z],et=X[q.materialIndex];if(et&&et.visible){const st=S(b,et,C,I);b.onBeforeShadow(i,b,M,w,P,st,q),i.renderBufferDirect(w,null,P,st,b,q),b.onAfterShadow(i,b,M,w,P,st,q)}}}else if(X.visible){const W=S(b,X,C,I);b.onBeforeShadow(i,b,M,w,P,W,null),i.renderBufferDirect(w,null,P,W,b,null),b.onAfterShadow(i,b,M,w,P,W,null)}}const B=b.children;for(let P=0,X=B.length;P<X;P++)_(B[P],M,w,C,T,I)}function y(b){b.target.removeEventListener("dispose",y);for(const w in c){const C=c[w],T=b.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}function s1(i,t){function e(){let N=!1;const tt=new Fe;let K=null;const vt=new Fe(0,0,0,0);return{setMask:function(dt){K!==dt&&!N&&(i.colorMask(dt,dt,dt,dt),K=dt)},setLocked:function(dt){N=dt},setClear:function(dt,gt,Wt,le,ct){ct===!0&&(dt*=le,gt*=le,Wt*=le),tt.set(dt,gt,Wt,le),vt.equals(tt)===!1&&(i.clearColor(dt,gt,Wt,le),vt.copy(tt))},reset:function(){N=!1,K=null,vt.set(-1,0,0,0)}}}function n(){let N=!1,tt=!1,K=null,vt=null,dt=null;return{setReversed:function(gt){if(tt!==gt){const Wt=t.get("EXT_clip_control");gt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),tt=gt;const le=dt;dt=null,this.setClear(le)}},getReversed:function(){return tt},setTest:function(gt){gt?pt(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(gt){K!==gt&&!N&&(i.depthMask(gt),K=gt)},setFunc:function(gt){if(tt&&(gt=a0[gt]),vt!==gt){switch(gt){case fl:i.depthFunc(i.NEVER);break;case pl:i.depthFunc(i.ALWAYS);break;case ml:i.depthFunc(i.LESS);break;case Rr:i.depthFunc(i.LEQUAL);break;case gl:i.depthFunc(i.EQUAL);break;case xl:i.depthFunc(i.GEQUAL);break;case vl:i.depthFunc(i.GREATER);break;case _l:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=gt}},setLocked:function(gt){N=gt},setClear:function(gt){dt!==gt&&(dt=gt,tt&&(gt=1-gt),i.clearDepth(gt))},reset:function(){N=!1,K=null,vt=null,dt=null,tt=!1}}}function s(){let N=!1,tt=null,K=null,vt=null,dt=null,gt=null,Wt=null,le=null,ct=null;return{setTest:function(Xt){N||(Xt?pt(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(Xt){tt!==Xt&&!N&&(i.stencilMask(Xt),tt=Xt)},setFunc:function(Xt,ae,Et){(K!==Xt||vt!==ae||dt!==Et)&&(i.stencilFunc(Xt,ae,Et),K=Xt,vt=ae,dt=Et)},setOp:function(Xt,ae,Et){(gt!==Xt||Wt!==ae||le!==Et)&&(i.stencilOp(Xt,ae,Et),gt=Xt,Wt=ae,le=Et)},setLocked:function(Xt){N=Xt},setClear:function(Xt){ct!==Xt&&(i.clearStencil(Xt),ct=Xt)},reset:function(){N=!1,tt=null,K=null,vt=null,dt=null,gt=null,Wt=null,le=null,ct=null}}}const r=new e,a=new n,o=new s;let l={};const c=new WeakMap;let h={},d={},f={},u=new WeakMap,p=[],v=null,m=!1,g=null,x=null,S=null,_=null,y=null,b=null,M=null,w=new kt(0,0,0),C=0,T=!1,I=null,k=null,B=null,P=null,X=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,rt=0;const q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(q)[1]),z=rt>=1):q.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),z=rt>=2);let et=null,st={};const Rt=i.getParameter(i.SCISSOR_BOX),$t=i.getParameter(i.VIEWPORT),J=new Fe().fromArray(Rt),ft=new Fe().fromArray($t);function wt(N,tt,K,vt){const dt=new Uint8Array(4),gt=i.createTexture();i.bindTexture(N,gt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<K;Wt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(tt+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return gt}const zt={};zt[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),zt[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),zt[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pt(i.DEPTH_TEST),a.setFunc(Rr),Te(!1),Pe(ph),pt(i.CULL_FACE),ie(Ns);function pt(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Ft(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function _e(N,tt){return f[N]!==tt?(i.bindFramebuffer(N,tt),f[N]=tt,N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=tt),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=tt),!0):!1}function Ut(N,tt){let K=p,vt=!1;if(N){K=u.get(tt),K===void 0&&(K=[],u.set(tt,K));const dt=N.textures;if(K.length!==dt.length||K[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,Wt=dt.length;gt<Wt;gt++)K[gt]=i.COLOR_ATTACHMENT0+gt;K.length=dt.length,vt=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,vt=!0);vt&&i.drawBuffers(K)}function se(N){return v!==N?(i.useProgram(N),v=N,!0):!1}const he={[Ps]:i.FUNC_ADD,[Rp]:i.FUNC_SUBTRACT,[Pp]:i.FUNC_REVERSE_SUBTRACT};he[Lp]=i.MIN,he[Ip]=i.MAX;const ne={[Dp]:i.ZERO,[Np]:i.ONE,[Up]:i.SRC_COLOR,[rd]:i.SRC_ALPHA,[Gp]:i.SRC_ALPHA_SATURATE,[Bp]:i.DST_COLOR,[Op]:i.DST_ALPHA,[Fp]:i.ONE_MINUS_SRC_COLOR,[ad]:i.ONE_MINUS_SRC_ALPHA,[zp]:i.ONE_MINUS_DST_COLOR,[kp]:i.ONE_MINUS_DST_ALPHA,[Hp]:i.CONSTANT_COLOR,[Vp]:i.ONE_MINUS_CONSTANT_COLOR,[Wp]:i.CONSTANT_ALPHA,[Xp]:i.ONE_MINUS_CONSTANT_ALPHA};function ie(N,tt,K,vt,dt,gt,Wt,le,ct,Xt){if(N===Ns){m===!0&&(Ft(i.BLEND),m=!1);return}if(m===!1&&(pt(i.BLEND),m=!0),N!==Cp){if(N!==g||Xt!==T){if((x!==Ps||y!==Ps)&&(i.blendEquation(i.FUNC_ADD),x=Ps,y=Ps),Xt)switch(N){case xr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case te:i.blendFunc(i.ONE,i.ONE);break;case mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ve("WebGLState: Invalid blending: ",N);break}else switch(N){case xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case te:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mh:ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gh:ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ve("WebGLState: Invalid blending: ",N);break}S=null,_=null,b=null,M=null,w.set(0,0,0),C=0,g=N,T=Xt}return}dt=dt||tt,gt=gt||K,Wt=Wt||vt,(tt!==x||dt!==y)&&(i.blendEquationSeparate(he[tt],he[dt]),x=tt,y=dt),(K!==S||vt!==_||gt!==b||Wt!==M)&&(i.blendFuncSeparate(ne[K],ne[vt],ne[gt],ne[Wt]),S=K,_=vt,b=gt,M=Wt),(le.equals(w)===!1||ct!==C)&&(i.blendColor(le.r,le.g,le.b,ct),w.copy(le),C=ct),g=N,T=!1}function Re(N,tt){N.side===Ce?Ft(i.CULL_FACE):pt(i.CULL_FACE);let K=N.side===_n;tt&&(K=!K),Te(K),N.blending===xr&&N.transparent===!1?ie(Ns):ie(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const vt=N.stencilWrite;o.setTest(vt),vt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ne(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function Te(N){I!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),I=N)}function Pe(N){N!==Ep?(pt(i.CULL_FACE),N!==k&&(N===ph?i.cullFace(i.BACK):N===Ap?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),k=N}function Ze(N){N!==B&&(z&&i.lineWidth(N),B=N)}function Ne(N,tt,K){N?(pt(i.POLYGON_OFFSET_FILL),(P!==tt||X!==K)&&(P=tt,X=K,a.getReversed()&&(tt=-tt,K=-K),i.polygonOffset(tt,K))):Ft(i.POLYGON_OFFSET_FILL)}function Z(N){N?pt(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function at(N){N===void 0&&(N=i.TEXTURE0+W-1),et!==N&&(i.activeTexture(N),et=N)}function Lt(N,tt,K){K===void 0&&(et===null?K=i.TEXTURE0+W-1:K=et);let vt=st[K];vt===void 0&&(vt={type:void 0,texture:void 0},st[K]=vt),(vt.type!==N||vt.texture!==tt)&&(et!==K&&(i.activeTexture(K),et=K),i.bindTexture(N,tt||zt[N]),vt.type=N,vt.texture=tt)}function L(){const N=st[et];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Bt(){try{i.compressedTexImage2D(...arguments)}catch(N){ve("WebGLState:",N)}}function Vt(){try{i.compressedTexImage3D(...arguments)}catch(N){ve("WebGLState:",N)}}function oe(){try{i.texSubImage2D(...arguments)}catch(N){ve("WebGLState:",N)}}function ut(){try{i.texSubImage3D(...arguments)}catch(N){ve("WebGLState:",N)}}function Kt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){ve("WebGLState:",N)}}function Pt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){ve("WebGLState:",N)}}function Jt(){try{i.texStorage2D(...arguments)}catch(N){ve("WebGLState:",N)}}function R(){try{i.texStorage3D(...arguments)}catch(N){ve("WebGLState:",N)}}function E(){try{i.texImage2D(...arguments)}catch(N){ve("WebGLState:",N)}}function G(){try{i.texImage3D(...arguments)}catch(N){ve("WebGLState:",N)}}function ot(N){return d[N]!==void 0?d[N]:i.getParameter(N)}function nt(N,tt){d[N]!==tt&&(i.pixelStorei(N,tt),d[N]=tt)}function mt(N){J.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),J.copy(N))}function Mt(N){ft.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),ft.copy(N))}function Q(N,tt){let K=c.get(tt);K===void 0&&(K=new WeakMap,c.set(tt,K));let vt=K.get(N);vt===void 0&&(vt=i.getUniformBlockIndex(tt,N.name),i.uniformBlockBinding(tt,vt,vt),K.set(N,vt))}function j(N,tt,K){const dt=c.get(tt).get(N);l[dt]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,dt,K),l[dt]=K)}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},et=null,st={},f={},l={},u=new WeakMap,p=[],v=null,m=!1,g=null,x=null,S=null,_=null,y=null,b=null,M=null,w=new kt(0,0,0),C=0,T=!1,I=null,k=null,B=null,P=null,X=null,J.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pt,disable:Ft,bindFramebuffer:_e,drawBuffers:Ut,useProgram:se,setBlending:ie,setMaterial:Re,setFlipSided:Te,setCullFace:Pe,setLineWidth:Ze,setPolygonOffset:Ne,setScissorTest:Z,activeTexture:at,bindTexture:Lt,unbindTexture:L,compressedTexImage2D:Bt,compressedTexImage3D:Vt,texImage2D:E,texImage3D:G,pixelStorei:nt,getParameter:ot,updateUBOMapping:Q,uniformBlockBinding:j,texStorage2D:Jt,texStorage3D:R,texSubImage2D:oe,texSubImage3D:ut,compressedTexSubImage2D:Kt,compressedTexSubImage3D:Pt,scissor:mt,viewport:Mt,reset:xt}}function r1(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,h=new WeakMap,d=new Set;let f;const u=new WeakMap,p=new Set,v=new FinalizationRegistry(R=>p.delete(R));let m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,E){return m?new OffscreenCanvas(R,E):Wa("canvas")}function x(R,E,G){let ot=1;const nt=Jt(R);if((nt.width>G||nt.height>G)&&(ot=G/Math.max(nt.width,nt.height)),ot<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){const mt=Math.floor(ot*nt.width),Mt=Math.floor(ot*nt.height);f===void 0&&(f=g(mt,Mt));const Q=E?g(mt,Mt):f;return Q.width=mt,Q.height=Mt,Q.getContext("2d").drawImage(R,0,0,mt,Mt),Zt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+mt+"x"+Mt+")."),Q}else return"data"in R&&Zt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),R;return R}function S(R){return R.generateMipmaps}function _(R){i.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(R,E,G,ot,nt,mt=!1){if(R!==null){if(i[R]!==void 0)return i[R];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Mt;ot&&(Mt=t.get("EXT_texture_norm16"),Mt||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=E;if(E===i.RED&&(G===i.FLOAT&&(Q=i.R32F),G===i.HALF_FLOAT&&(Q=i.R16F),G===i.UNSIGNED_BYTE&&(Q=i.R8),G===i.UNSIGNED_SHORT&&Mt&&(Q=Mt.R16_EXT),G===i.SHORT&&Mt&&(Q=Mt.R16_SNORM_EXT)),E===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.R8UI),G===i.UNSIGNED_SHORT&&(Q=i.R16UI),G===i.UNSIGNED_INT&&(Q=i.R32UI),G===i.BYTE&&(Q=i.R8I),G===i.SHORT&&(Q=i.R16I),G===i.INT&&(Q=i.R32I)),E===i.RG&&(G===i.FLOAT&&(Q=i.RG32F),G===i.HALF_FLOAT&&(Q=i.RG16F),G===i.UNSIGNED_BYTE&&(Q=i.RG8),G===i.UNSIGNED_SHORT&&Mt&&(Q=Mt.RG16_EXT),G===i.SHORT&&Mt&&(Q=Mt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RG8UI),G===i.UNSIGNED_SHORT&&(Q=i.RG16UI),G===i.UNSIGNED_INT&&(Q=i.RG32UI),G===i.BYTE&&(Q=i.RG8I),G===i.SHORT&&(Q=i.RG16I),G===i.INT&&(Q=i.RG32I)),E===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),G===i.UNSIGNED_INT&&(Q=i.RGB32UI),G===i.BYTE&&(Q=i.RGB8I),G===i.SHORT&&(Q=i.RGB16I),G===i.INT&&(Q=i.RGB32I)),E===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),G===i.UNSIGNED_INT&&(Q=i.RGBA32UI),G===i.BYTE&&(Q=i.RGBA8I),G===i.SHORT&&(Q=i.RGBA16I),G===i.INT&&(Q=i.RGBA32I)),E===i.RGB&&(G===i.UNSIGNED_SHORT&&Mt&&(Q=Mt.RGB16_EXT),G===i.SHORT&&Mt&&(Q=Mt.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),E===i.RGBA){const j=mt?Va:me.getTransfer(nt);G===i.FLOAT&&(Q=i.RGBA32F),G===i.HALF_FLOAT&&(Q=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Q=j===we?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&Mt&&(Q=Mt.RGBA16_EXT),G===i.SHORT&&Mt&&(Q=Mt.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function M(R,E){let G;return R?E===null||E===ei||E===Gs?G=i.DEPTH24_STENCIL8:E===Hn?G=i.DEPTH32F_STENCIL8:E===Ir&&(G=i.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ei||E===Gs?G=i.DEPTH_COMPONENT24:E===Hn?G=i.DEPTH_COMPONENT32F:E===Ir&&(G=i.DEPTH_COMPONENT16),G}function w(R,E){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==en&&R.minFilter!==on?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function C(R){const E=new WeakRef(R);n.get(R).__ref=E,p.add(E),v.register(R,E,E)}function T(R){const E=n.get(R).__ref;E!==void 0&&(p.delete(E),v.unregister(E))}function I(R){B(R.target)}function k(R){P(R.target)}function B(R){R.removeEventListener("dispose",I),T(R),W(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function P(R){R.removeEventListener("dispose",k),T(R),rt(R)}function X(){for(const R of p){const E=R.deref();E!==void 0&&(E.isRenderTarget===!0?P(E):B(E))}p.clear(),d.clear()}function W(R){const E=n.get(R);if(E.__webglInit===void 0)return;const G=R.source,ot=u.get(G);if(ot){const nt=ot[E.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&z(R),Object.keys(ot).length===0&&u.delete(G)}n.remove(R)}function z(R){const E=n.get(R);i.deleteTexture(E.__webglTexture);const G=R.source,ot=u.get(G);delete ot[E.__cacheKey],a.memory.textures--}function rt(R){const E=n.get(R);E.__depthDisposeCallback&&E.__depthDisposeCallback();const G=R.depthTexture;if(G&&G.renderTarget===R&&B(G),R.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(E.__webglFramebuffer[nt]))for(let mt=0;mt<E.__webglFramebuffer[nt].length;mt++)i.deleteFramebuffer(E.__webglFramebuffer[nt][mt]);else i.deleteFramebuffer(E.__webglFramebuffer[nt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[nt])}else{if(Array.isArray(E.__webglFramebuffer))for(let nt=0;nt<E.__webglFramebuffer.length;nt++)i.deleteFramebuffer(E.__webglFramebuffer[nt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let nt=0;nt<E.__webglColorRenderbuffer.length;nt++)E.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[nt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const ot=R.textures;for(let nt=0,mt=ot.length;nt<mt;nt++){const Mt=n.get(ot[nt]);Mt.__webglTexture&&(i.deleteTexture(Mt.__webglTexture),a.memory.textures--),n.remove(ot[nt])}n.remove(R)}let q=0;function et(){q=0}function st(){return q}function Rt(R){q=R}function $t(){const R=q;return R>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,R}function J(R){const E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.mipmapsAutoUpdate),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function ft(R,E){const G=n.get(R);if(R.isVideoTexture&&Kt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){const ot=R.image;if(ot===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{Re(G,R,E);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+E)}function wt(R,E){const G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){Re(G,R,E);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+E)}function zt(R,E){const G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){Re(G,R,E);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+E)}function pt(R,E){const G=n.get(R);if(R.version>0&&G.__version!==R.version){Te(G,R,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+E)}const Ft={[Lr]:i.REPEAT,[Gn]:i.CLAMP_TO_EDGE,[Ml]:i.MIRRORED_REPEAT},_e={[en]:i.NEAREST,[Yp]:i.NEAREST_MIPMAP_NEAREST,[Kr]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[bo]:i.LINEAR_MIPMAP_NEAREST,[jn]:i.LINEAR_MIPMAP_LINEAR},Ut={[Qp]:i.NEVER,[bd]:i.ALWAYS,[jp]:i.LESS,[yd]:i.LEQUAL,[t0]:i.EQUAL,[Sd]:i.GEQUAL,[e0]:i.GREATER,[n0]:i.NOTEQUAL};function se(R,E){if(E.type===Hn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===on||E.magFilter===bo||E.magFilter===Kr||E.magFilter===jn||E.minFilter===on||E.minFilter===bo||E.minFilter===Kr||E.minFilter===jn)&&Zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Ft[E.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Ft[E.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Ft[E.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,_e[E.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,_e[E.minFilter]),E.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ut[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===en||E.minFilter!==Kr&&E.minFilter!==jn||E.type===Hn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function he(R,E){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",I),C(E));const ot=E.source;let nt=u.get(ot);nt===void 0&&(nt={},u.set(ot,nt));const mt=J(E);if(mt!==R.__cacheKey){nt[mt]===void 0&&(nt[mt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),nt[mt].usedTimes++;const Mt=nt[R.__cacheKey];Mt!==void 0&&(nt[R.__cacheKey].usedTimes--,Mt.usedTimes===0&&z(E)),R.__cacheKey=mt,R.__webglTexture=nt[mt].texture}return G}function ne(R,E,G){return Math.floor(Math.floor(R/G)/E)}function ie(R,E,G,ot){const mt=R.updateRanges;if(mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,G,ot,E.data);else{mt.sort((N,tt)=>N.start-tt.start);let Mt=0;for(let N=1;N<mt.length;N++){const tt=mt[Mt],K=mt[N],vt=tt.start+tt.count,dt=ne(K.start,E.width,4),gt=ne(tt.start,E.width,4);K.start<=vt+1&&dt===gt&&ne(K.start+K.count-1,E.width,4)===dt?tt.count=Math.max(tt.count,K.start+K.count-tt.start):(++Mt,mt[Mt]=K)}mt.length=Mt+1;const Q=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),xt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let N=0,tt=mt.length;N<tt;N++){const K=mt[N],vt=Math.floor(K.start/4),dt=Math.ceil(K.count/4),gt=vt%E.width,Wt=Math.floor(vt/E.width),le=dt,ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Wt),e.texSubImage2D(i.TEXTURE_2D,0,gt,Wt,le,ct,G,ot,E.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt)}}function Re(R,E,G){let ot=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ot=i.TEXTURE_3D);const nt=he(R,E),mt=E.source;e.bindTexture(ot,R.__webglTexture,i.TEXTURE0+G);const Mt=n.get(mt);if(mt.version!==Mt.__version||nt===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap!="undefined"&&E.image instanceof ImageBitmap)===!1){const ct=me.getPrimaries(me.workingColorSpace),Xt=E.colorSpace===Qn?null:me.getPrimaries(E.colorSpace),ae=E.colorSpace===Qn||ct===Xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let j=x(E.image,!1,s.maxTextureSize);j=Pt(E,j);const xt=r.convert(E.format,E.colorSpace),N=r.convert(E.type);let tt=b(E.internalFormat,xt,N,E.normalized,E.colorSpace,E.isVideoTexture);se(ot,E);let K;const vt=E.mipmaps,dt=E.isVideoTexture!==!0,gt=Mt.__version===void 0||nt===!0,Wt=mt.dataReady,le=w(E,j);if(E.isDepthTexture)tt=M(E.format===Ri,E.type),gt&&(dt?e.texStorage2D(i.TEXTURE_2D,1,tt,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,tt,j.width,j.height,0,xt,N,null));else if(E.isDataTexture)if(vt.length>0){dt&&gt&&e.texStorage2D(i.TEXTURE_2D,le,tt,vt[0].width,vt[0].height);for(let ct=0,Xt=vt.length;ct<Xt;ct++)K=vt[ct],dt?Wt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,K.width,K.height,xt,N,K.data):e.texImage2D(i.TEXTURE_2D,ct,tt,K.width,K.height,0,xt,N,K.data);E.generateMipmaps=!1}else dt?(gt&&e.texStorage2D(i.TEXTURE_2D,le,tt,j.width,j.height),Wt&&ie(E,j,xt,N)):e.texImage2D(i.TEXTURE_2D,0,tt,j.width,j.height,0,xt,N,j.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){dt&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,le,tt,vt[0].width,vt[0].height,j.depth);for(let ct=0,Xt=vt.length;ct<Xt;ct++)if(K=vt[ct],E.format!==Vn)if(xt!==null)if(dt){if(Wt)if(E.layerUpdates.size>0){const ae=au(K.width,K.height,E.format,E.type);for(const Et of E.layerUpdates){const be=K.data.subarray(Et*ae/K.data.BYTES_PER_ELEMENT,(Et+1)*ae/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,Et,K.width,K.height,1,xt,be)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,K.width,K.height,j.depth,xt,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,tt,K.width,K.height,j.depth,0,K.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?Wt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,K.width,K.height,j.depth,xt,N,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,tt,K.width,K.height,j.depth,0,xt,N,K.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{dt&&gt&&e.texStorage2D(i.TEXTURE_2D,le,tt,vt[0].width,vt[0].height);for(let ct=0,Xt=vt.length;ct<Xt;ct++)K=vt[ct],E.format!==Vn?xt!==null?dt?Wt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,K.width,K.height,xt,K.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,tt,K.width,K.height,0,K.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?Wt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,K.width,K.height,xt,N,K.data):e.texImage2D(i.TEXTURE_2D,ct,tt,K.width,K.height,0,xt,N,K.data)}else if(E.isDataArrayTexture)if(dt){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,le,tt,j.width,j.height,j.depth),Wt)if(E.layerUpdates.size>0){const ct=au(j.width,j.height,E.format,E.type);for(const Xt of E.layerUpdates){const ae=j.data.subarray(Xt*ct/j.data.BYTES_PER_ELEMENT,(Xt+1)*ct/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xt,j.width,j.height,1,xt,N,ae)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,xt,N,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,tt,j.width,j.height,j.depth,0,xt,N,j.data);else if(E.isData3DTexture)dt?(gt&&e.texStorage3D(i.TEXTURE_3D,le,tt,j.width,j.height,j.depth),Wt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,xt,N,j.data)):e.texImage3D(i.TEXTURE_3D,0,tt,j.width,j.height,j.depth,0,xt,N,j.data);else if(E.isFramebufferTexture){if(gt)if(dt)e.texStorage2D(i.TEXTURE_2D,le,tt,j.width,j.height);else{let ct=j.width,Xt=j.height;for(let ae=0;ae<le;ae++)e.texImage2D(i.TEXTURE_2D,ae,tt,ct,Xt,0,xt,N,null),ct>>=1,Xt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){const ct=i.canvas;if(ct.hasAttribute("layoutsubtree")||ct.setAttribute("layoutsubtree","true"),j.parentNode!==ct){ct.appendChild(j),d.add(E),ct.onpaint=Xt=>{const ae=Xt.changedElements;for(const Et of d)ae.includes(Et.image)&&(Et.needsUpdate=!0)},ct.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,j);else{const ae=i.RGBA,Et=i.RGBA,be=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ae,Et,be,j)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(vt.length>0){if(dt&&gt){const ct=Jt(vt[0]);e.texStorage2D(i.TEXTURE_2D,le,tt,ct.width,ct.height)}for(let ct=0,Xt=vt.length;ct<Xt;ct++)K=vt[ct],dt?Wt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,xt,N,K):e.texImage2D(i.TEXTURE_2D,ct,tt,xt,N,K);E.generateMipmaps=!1}else if(dt){if(gt){const ct=Jt(j);e.texStorage2D(i.TEXTURE_2D,le,tt,ct.width,ct.height)}Wt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,N,j)}else e.texImage2D(i.TEXTURE_2D,0,tt,xt,N,j);S(E)&&E.mipmapsAutoUpdate===!0&&_(ot),Mt.__version=mt.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Te(R,E,G){if(E.image.length!==6)return;const ot=he(R,E),nt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+G);const mt=n.get(nt);if(nt.version!==mt.__version||ot===!0){e.activeTexture(i.TEXTURE0+G);const Mt=me.getPrimaries(me.workingColorSpace),Q=E.colorSpace===Qn?null:me.getPrimaries(E.colorSpace),j=E.colorSpace===Qn||Mt===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const xt=E.isCompressedTexture||E.image[0].isCompressedTexture,N=E.image[0]&&E.image[0].isDataTexture,tt=[];for(let Et=0;Et<6;Et++)!xt&&!N?tt[Et]=x(E.image[Et],!0,s.maxCubemapSize):tt[Et]=N?E.image[Et].image:E.image[Et],tt[Et]=Pt(E,tt[Et]);const K=tt[0],vt=r.convert(E.format,E.colorSpace),dt=r.convert(E.type);let gt=b(E.internalFormat,vt,dt,E.normalized,E.colorSpace);const Wt=E.isVideoTexture!==!0,le=mt.__version===void 0||ot===!0,ct=nt.dataReady;let Xt=w(E,K);se(i.TEXTURE_CUBE_MAP,E);let ae;if(E.isDepthTexture){if(gt=M(E.format===Ri,E.type),le)if(Wt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,gt,K.width,K.height);else for(let Et=0;Et<6;Et++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,gt,K.width,K.height,0,vt,dt,null)}else if(xt){Wt&&le&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,gt,K.width,K.height);for(let Et=0;Et<6;Et++){ae=tt[Et].mipmaps;for(let be=0;be<ae.length;be++){const $e=ae[be];E.format!==Vn?vt!==null?Wt?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,be,0,0,$e.width,$e.height,vt,$e.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,be,gt,$e.width,$e.height,0,$e.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,be,0,0,$e.width,$e.height,vt,dt,$e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,be,gt,$e.width,$e.height,0,vt,dt,$e.data)}}}else{if(ae=E.mipmaps,Wt&&le){ae.length>0&&Xt++;const Et=Jt(tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,gt,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(N){Wt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,tt[Et].width,tt[Et].height,vt,dt,tt[Et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,gt,tt[Et].width,tt[Et].height,0,vt,dt,tt[Et].data);for(let be=0;be<ae.length;be++){const _i=ae[be].image[Et].image;Wt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,be+1,0,0,_i.width,_i.height,vt,dt,_i.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,be+1,gt,_i.width,_i.height,0,vt,dt,_i.data)}}else{Wt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,vt,dt,tt[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,gt,vt,dt,tt[Et]);for(let be=0;be<ae.length;be++){const $e=ae[be];Wt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,be+1,0,0,vt,dt,$e.image[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,be+1,gt,vt,dt,$e.image[Et])}}}S(E)&&E.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),mt.__version=nt.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Pe(R,E,G,ot,nt,mt){const Mt=r.convert(G.format,G.colorSpace),Q=r.convert(G.type),j=b(G.internalFormat,Mt,Q,G.normalized,G.colorSpace),xt=n.get(E),N=n.get(G);if(N.__renderTarget=E,!xt.__hasExternalTextures){const tt=Math.max(1,E.width>>mt),K=Math.max(1,E.height>>mt);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,mt,j,tt,K,E.depth,0,Mt,Q,null):e.texImage2D(nt,mt,j,tt,K,0,Mt,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),ut(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,nt,N.__webglTexture,0,oe(E)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,nt,N.__webglTexture,mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(R,E,G){if(i.bindRenderbuffer(i.RENDERBUFFER,R),E.depthBuffer){const ot=E.depthTexture,nt=ot&&ot.isDepthTexture?ot.type:null,mt=M(E.stencilBuffer,nt),Mt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ut(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe(E),mt,E.width,E.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe(E),mt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,mt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,R)}else{const ot=E.textures;for(let nt=0;nt<ot.length;nt++){const mt=ot[nt],Mt=r.convert(mt.format,mt.colorSpace),Q=r.convert(mt.type),j=b(mt.internalFormat,Mt,Q,mt.normalized,mt.colorSpace);ut(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe(E),j,E.width,E.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe(E),j,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,j,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ne(R,E,G){const ot=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const nt=n.get(E.depthTexture);nt.__renderTarget=E;const mt=ot?E.depthTexture.image[0]:E.depthTexture.image;(!nt.__webglTexture||mt.width!==E.width||mt.height!==E.height)&&(mt.width=E.width,mt.height=E.height,E.depthTexture.needsUpdate=!0),ot?pt(E.depthTexture,0):ft(E.depthTexture,0);const Mt=nt.__webglTexture,Q=oe(E),j=ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,xt=E.depthTexture.format===Ri?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Li)ut(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,j,Mt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,xt,j,Mt,0);else if(E.depthTexture.format===Ri)ut(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,j,Mt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,xt,j,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Z(R){const E=n.get(R),G=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){const ot=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ot){const nt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ot.removeEventListener("dispose",nt)};ot.addEventListener("dispose",nt),E.__depthDisposeCallback=nt}E.__boundDepthTexture=ot}if(R.depthTexture&&!E.__autoAllocateDepthBuffer)if(G)for(let ot=0;ot<6;ot++)Ne(E.__webglFramebuffer[ot],R,ot);else R.texture.mipmaps.length>0?Ne(E.__webglFramebuffer[0],R,0):Ne(E.__webglFramebuffer,R,0);else if(G){E.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ot]),E.__webglDepthbuffer[ot]===void 0)E.__webglDepthbuffer[ot]=i.createRenderbuffer(),Ze(E.__webglDepthbuffer[ot],R,!1);else{const nt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=E.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,mt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Ze(E.__webglDepthbuffer,R,!1);else{const nt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(R,E,G){const ot=n.get(R);E!==void 0&&Pe(ot.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Z(R)}function Lt(R){const E=R.texture,G=n.get(R),ot=n.get(E);R.addEventListener("dispose",k),C(R);const nt=R.textures,mt=R.isWebGLCubeRenderTarget===!0,Mt=nt.length>1;if(Mt||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=E.version,a.memory.textures++),mt){G.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0){G.__webglFramebuffer[Q]=[];for(let j=0;j<E.mipmaps.length;j++)G.__webglFramebuffer[Q][j]=i.createFramebuffer()}else G.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(E.mipmaps.length>0){G.__webglFramebuffer=[];for(let Q=0;Q<E.mipmaps.length;Q++)G.__webglFramebuffer[Q]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let Q=0,j=nt.length;Q<j;Q++){const xt=n.get(nt[Q]);xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&ut(R)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Q=0;Q<nt.length;Q++){const j=nt[Q];G.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[Q]);const xt=r.convert(j.format,j.colorSpace),N=r.convert(j.type),tt=b(j.internalFormat,xt,N,j.normalized,j.colorSpace,R.isXRRenderTarget===!0),K=oe(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,tt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,G.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Ze(G.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(mt){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),se(i.TEXTURE_CUBE_MAP,E);for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0)for(let j=0;j<E.mipmaps.length;j++)Pe(G.__webglFramebuffer[Q][j],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,j);else Pe(G.__webglFramebuffer[Q],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);S(E)?_(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let Q=0,j=nt.length;Q<j;Q++){const xt=nt[Q],N=n.get(xt);let tt=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(tt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,N.__webglTexture),se(tt,xt),Pe(G.__webglFramebuffer,R,xt,i.COLOR_ATTACHMENT0+Q,tt,0),S(xt)&&_(tt)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,ot.__webglTexture),se(Q,E),E.mipmaps.length>0)for(let j=0;j<E.mipmaps.length;j++)Pe(G.__webglFramebuffer[j],R,E,i.COLOR_ATTACHMENT0,Q,j);else Pe(G.__webglFramebuffer,R,E,i.COLOR_ATTACHMENT0,Q,0);S(E)?_(Q):E.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Z(R)}function L(R){const E=R.textures;for(let G=0,ot=E.length;G<ot;G++){const nt=E[G];if(S(nt)&&nt.mipmapsAutoUpdate===!0){const mt=y(R),Mt=n.get(nt).__webglTexture;e.bindTexture(mt,Mt),_(mt),e.unbindTexture()}}}const Bt=[];function Vt(R){if(R.samples>0){if(ut(R)===!1){const E=R.textures,G=R.width,ot=R.height;let nt=i.COLOR_BUFFER_BIT;const mt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(R),Q=E.length>1;if(Q)for(let xt=0;xt<E.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let xt=0;xt<E.length;xt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[xt]);const N=n.get(E[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,G,ot,0,0,G,ot,nt,i.NEAREST),l===!0&&(Bt.length=0,Bt.push(i.COLOR_ATTACHMENT0+xt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Bt.push(mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Bt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let xt=0;xt<E.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[xt]);const N=n.get(E[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,N,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const E=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function oe(R){return Math.min(s.maxSamples,R.samples)}function ut(R){const E=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Kt(R){const E=a.render.frame;h.get(R)!==E&&(h.set(R,E),R.update())}function Pt(R,E){const G=R.colorSpace,ot=R.format,nt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==Ha&&G!==Qn&&(me.getTransfer(G)===we?(ot!==Vn||nt!==wn)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ve("WebGLTextures: Unsupported texture color space:",G)),E}function Jt(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=$t,this.resetTextureUnits=et,this.getTextureUnits=st,this.setTextureUnits=Rt,this.setTexture2D=ft,this.setTexture2DArray=wt,this.setTexture3D=zt,this.setTextureCube=pt,this.rebindTextures=at,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=Z,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=ut,this.dispose=X}function a1(i,t){function e(n,s=Qn){let r;const a=me.getTransfer(s);if(n===wn)return i.UNSIGNED_BYTE;if(n===gc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===md)return i.BYTE;if(n===gd)return i.SHORT;if(n===Ir)return i.UNSIGNED_SHORT;if(n===mc)return i.INT;if(n===ei)return i.UNSIGNED_INT;if(n===Hn)return i.FLOAT;if(n===ni)return i.HALF_FLOAT;if(n===_d)return i.ALPHA;if(n===Md)return i.RGB;if(n===Vn)return i.RGBA;if(n===Li)return i.DEPTH_COMPONENT;if(n===Ri)return i.DEPTH_STENCIL;if(n===vc)return i.RED;if(n===_c)return i.RED_INTEGER;if(n===Ki)return i.RG;if(n===Mc)return i.RG_INTEGER;if(n===yc)return i.RGBA_INTEGER;if(n===Da||n===Na||n===Ua||n===Fa)if(a===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yl||n===Sl||n===bl||n===wl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===El||n===Al||n===Tl||n===Cl||n===Rl||n===Ba||n===Pl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===El||n===Al)return a===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Cl)return r.COMPRESSED_R11_EAC;if(n===Rl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ba)return r.COMPRESSED_RG11_EAC;if(n===Pl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ll||n===Il||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===kl||n===Bl||n===zl||n===Gl||n===Hl||n===Vl||n===Wl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ll)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Il)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ul)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ol)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xl||n===$l||n===ql)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Xl)return a===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yl||n===Zl||n===za||n===Kl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const o1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l1=`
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

}`;class c1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new kd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Qi({vertexShader:o1,fragmentShader:l1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new U(new pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class h1 extends es{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,p=null;const v=typeof XRWebGLBinding!="undefined",m=new c1,g={},x=e.getContextAttributes();let S=null,_=null;const y=[],b=[],M=new bt;let w=null,C=null;const T=new Fn;T.viewport=new Fe;const I=new Fn;I.viewport=new Fe;const k=[T,I],B=new Sm;let P=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ft=y[J];return ft===void 0&&(ft=new Io,y[J]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(J){let ft=y[J];return ft===void 0&&(ft=new Io,y[J]=ft),ft.getGripSpace()},this.getHand=function(J){let ft=y[J];return ft===void 0&&(ft=new Io,y[J]=ft),ft.getHandSpace()};function W(J){const ft=b.indexOf(J.inputSource);if(ft===-1)return;const wt=y[ft];wt!==void 0&&(wt.update(J.inputSource,J.frame,c||a),wt.dispatchEvent({type:J.type,data:J.inputSource}))}function z(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",rt);for(let J=0;J<y.length;J++){const ft=b[J];ft!==null&&(b[J]=null,y[J].disconnect(ft))}P=null,X=null,m.reset();for(const J in g)delete g[J];if(t.setRenderTarget(S),u=null,f=null,d=null,s=null,_=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(M.width,M.height,!1),C!==null){const J=C.camera;J.fov=C.fov,J.zoom=C.zoom,J.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",z),s.addEventListener("inputsourceschange",rt),x.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(M),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,zt=null,pt=null;x.depth&&(pt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=x.stencil?Ri:Li,zt=x.stencil?Gs:ei);const Ft={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Ft),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new ti(f.textureWidth,f.textureHeight,{format:Vn,type:wn,depthTexture:new Hs(f.textureWidth,f.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const wt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new ti(u.framebufferWidth,u.framebufferHeight,{format:Vn,type:wn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),$t.setContext(s),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function rt(J){for(let ft=0;ft<J.removed.length;ft++){const wt=J.removed[ft],zt=b.indexOf(wt);zt>=0&&(b[zt]=null,y[zt].disconnect(wt))}for(let ft=0;ft<J.added.length;ft++){const wt=J.added[ft];let zt=b.indexOf(wt);if(zt===-1){for(let Ft=0;Ft<y.length;Ft++)if(Ft>=b.length){b.push(wt),zt=Ft;break}else if(b[Ft]===null){b[Ft]=wt,zt=Ft;break}if(zt===-1)break}const pt=y[zt];pt&&pt.connect(wt)}}function q(J,ft){ft===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ft.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ft=J.near,wt=J.far;m.texture!==null&&(m.depthNear>0&&(ft=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),B.near=I.near=T.near=ft,B.far=I.far=T.far=wt,(P!==B.near||X!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),P=B.near,X=B.far),B.layers.mask=J.layers.mask|6,T.layers.mask=B.layers.mask&-5,I.layers.mask=B.layers.mask&-3;const zt=J.parent,pt=B.cameras;q(B,zt);for(let Ft=0;Ft<pt.length;Ft++)q(pt[Ft],zt);B.projectionMatrix.copy(T.projectionMatrix),B.projectionMatrixInverse.copy(T.projectionMatrixInverse),C===null&&J.isPerspectiveCamera&&(C={camera:J,fov:J.fov,zoom:J.zoom}),et(J,B,zt)};function et(J,ft,wt){wt===null?J.matrix.copy(ft.matrixWorld):(J.matrix.copy(wt.matrixWorld),J.matrix.invert(),J.matrix.multiply(ft.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ft.projectionMatrix),J.projectionMatrixInverse.copy(ft.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Jl*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(J){return g[J]};let st=null;function Rt(J,ft){if(h=ft.getViewerPose(c||a),p=ft,h!==null){const wt=h.views;u!==null&&(t.setRenderTargetFramebuffer(_,u.framebuffer),t.setRenderTarget(_));let zt=!1;wt.length!==B.cameras.length&&(B.cameras.length=0,zt=!0);for(let Ut=0;Ut<wt.length;Ut++){const se=wt[Ut];let he=null;if(u!==null)he=u.getViewport(se);else{const ie=d.getViewSubImage(f,se);he=ie.viewport,Ut===0&&(t.setRenderTargetTextures(_,ie.colorTexture,ie.depthStencilTexture),t.setRenderTarget(_))}let ne=k[Ut];ne===void 0&&(ne=new Fn,ne.layers.enable(Ut),ne.viewport=new Fe,k[Ut]=ne),ne.matrix.fromArray(se.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(se.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(he.x,he.y,he.width,he.height),Ut===0&&(B.matrix.copy(ne.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),zt===!0&&B.cameras.push(ne)}const pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();const Ut=d.getDepthInformation(wt[0]);Ut&&Ut.isValid&&Ut.texture&&m.init(Ut,s.renderState)}if(pt&&pt.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let Ut=0;Ut<wt.length;Ut++){const se=wt[Ut].camera;if(se){let he=g[se];he||(he=new kd,g[se]=he);const ne=d.getCameraImage(se);he.sourceTexture=ne}}}}for(let wt=0;wt<y.length;wt++){const zt=b[wt],pt=y[wt];zt!==null&&pt!==void 0&&pt.update(zt,ft,c||a)}st&&st(J,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),p=null}const $t=new jd;$t.setAnimationLoop(Rt),this.setAnimationLoop=function(J){st=J},this.dispose=function(){}}}const u1=new ge,hf=new Qt;hf.set(-1,0,0,0,1,0,0,0,1);function d1(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Zd(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,S,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&u(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,x,S):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===_n&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===_n&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const x=t.get(g),S=x.envMap,_=x.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(u1.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(hf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=S*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===_n&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const x=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function f1(i,t,e,n){let s={},r={};function a(x,S){const _=S.program;n.uniformBlockBinding(x,_,s[x.id])}function o(x,S){let _=s[x.id];_===void 0&&(p(x),_=l(x),s[x.id]=_,x.addEventListener("dispose",m));const y=S.program;n.updateUBOMapping(x,y);const b=t.render.frame;r[x.id]!==b&&(c(x),r[x.id]=b)}function l(x){const S=i.createBuffer(),_=x.__size,y=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,_,y),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(x){const S=s[x.id],_=x.uniforms,y=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,M=_.length;b<M;b++){const w=_[b];if(Array.isArray(w))for(let C=0,T=w.length;C<T;C++)h(w[C],b,C,y);else h(w,b,0,y)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,S,_,y){if(f(x,S,_,y)===!0){const b=x.__offset,M=x.value;if(Array.isArray(M)){let w=0;for(let C=0;C<M.length;C++){const T=M[C],I=v(T,!0);d(T,x.__data,w),w+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(M,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,x.__data)}}function d(x,S,_){typeof x=="number"||typeof x=="boolean"?S[_]=x:x.isMatrix3?(S[_]=x.elements[0],S[_+1]=x.elements[1],S[_+2]=x.elements[2],S[_+3]=0,S[_+4]=x.elements[3],S[_+5]=x.elements[4],S[_+6]=x.elements[5],S[_+7]=0,S[_+8]=x.elements[6],S[_+9]=x.elements[7],S[_+10]=x.elements[8],S[_+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-_),_):x.toArray(S,_)}function f(x,S,_,y){const b=x.value,M=S+"_"+_;if(Array.isArray(b)){y[M]===void 0&&(y[M]=[]);const w=y[M];let C=!1;for(let T=0;T<b.length;T++)u(b[T],w,T)===!0&&(C=!0);return C}return u(b,y,M)}function u(x,S,_){if(S[_]===void 0)return typeof x=="number"||typeof x=="boolean"?S[_]=x:ArrayBuffer.isView(x)?S[_]=x.slice():S[_]=x.clone(),!0;{const y=S[_];if(typeof x=="number"||typeof x=="boolean"){if(y!==x)return S[_]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(y.equals(x)===!1)return y.copy(x),!0}}return!1}function p(x){const S=x.uniforms;let _=0;const y=16;for(let M=0,w=S.length;M<w;M++){const C=Array.isArray(S[M])?S[M]:[S[M]];for(let T=0,I=C.length;T<I;T++){const k=C[T],B=Array.isArray(k.value)?k.value:[k.value],P=Array.isArray(S[M])||Array.isArray(k.value);let X=_;for(let z=0,rt=B.length;z<rt;z++){const q=B[z],et=v(q,P),st=_%y,Rt=st%et.boundary,$t=st+Rt;_+=Rt,$t!==0&&y-$t<et.storage&&(_+=y-$t),z===0&&(X=_),_+=et.storage}const W=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new W((_-X)/Float32Array.BYTES_PER_ELEMENT),k.__offset=X}}const b=_%y;return b>0&&(_+=y-b),x.__size=_,x.__cache={},this}function v(x,S){const _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=16,_.storage=48):x.isMatrix4?(_.boundary=16,_.storage=64):x.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(_.boundary=16,_.storage=x.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(x){const S=x.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(const x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:g}}const p1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Zn=null;function m1(){return Zn===null&&(Zn=new Ec(p1,16,16,Ki,ni),Zn.name="DFG_LUT",Zn.minFilter=on,Zn.magFilter=on,Zn.wrapS=Gn,Zn.wrapT=Gn,Zn.generateMipmaps=!1,Zn.needsUpdate=!0),Zn}class g1{constructor(t={}){const{canvas:e=s0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=wn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const v=u,m=new Set([yc,Mc,_c]),g=new Set([wn,ei,Ir,Gs,gc,xc]),x=new Uint32Array(4),S=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]};let y=null,b=null;const M=[],w=[];let C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let I=!1,k=null,B=null,P=null,X=null;this._outputColorSpace=gn;let W=0,z=0,rt=null,q=-1,et=null;const st=new Fe,Rt=new Fe;let $t=null;const J=new kt(0);let ft=0,wt=e.width,zt=e.height,pt=1,Ft=null,_e=null;const Ut=new Fe(0,0,wt,zt),se=new Fe(0,0,wt,zt);let he=!1;const ne=new Nr,ie=new Ac;let Re=!1,Te=!1;const Pe=new ge,Ze=new F,Ne=new Fe,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let at=!1;function Lt(){return rt===null?pt:1}let L=n;function Bt(A,O){return e.getContext(A,O)}let Vt,oe,ut,Kt,Pt,Jt,R,E,G,ot,nt,mt,Mt,Q,j,xt,N,tt,K,vt,dt,gt,Wt;try{const A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${fc}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",ae,!1),e.addEventListener("webglcontextcreationerror",Et,!1),L===null){const O="webgl2";if(L=Bt(O,A),L===null)throw Bt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}le()}catch(A){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),ve("WebGLRenderer: "+A.message),A}function le(){Vt=new _v(L),Vt.init(),dt=new a1(L,Vt),oe=new lv(L,Vt,t,dt),ut=new s1(L,Vt),oe.reversedDepthBuffer&&f&&ut.buffers.depth.setReversed(!0),B=L.createFramebuffer(),P=L.createFramebuffer(),X=L.createFramebuffer(),Kt=new Sv(L),Pt=new W_,Jt=new r1(L,Vt,ut,Pt,oe,dt,Kt),R=new vv(T),E=new wm(L),gt=new av(L,E),G=new Mv(L,E,Kt,gt),ot=new wv(L,G,E,gt,Kt),tt=new bv(L,oe,Jt),j=new cv(Pt),nt=new V_(T,R,Vt,oe,gt,j),mt=new d1(T,Pt),Mt=new $_,Q=new Q_(Vt),N=new rv(T,R,ut,ot,p,l),xt=new i1(T,ot,oe),Wt=new f1(L,Kt,oe,ut),K=new ov(L,Vt,Kt),vt=new yv(L,Vt,Kt),Kt.programs=nt.programs,T.capabilities=oe,T.extensions=Vt,T.properties=Pt,T.renderLists=Mt,T.shadowMap=xt,T.state=ut,T.info=Kt}v!==wn&&(C=new Av(v,e.width,e.height,o,s,r));const ct=new h1(T,L);this.xr=ct,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const A=Vt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Vt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(A){A!==void 0&&(pt=A,this.setSize(wt,zt,!1))},this.getSize=function(A){return A.set(wt,zt)},this.setSize=function(A,O,Y=!0){if(ct.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=A,zt=O,e.width=Math.floor(A*pt),e.height=Math.floor(O*pt),Y===!0&&(e.style.width=A+"px",e.style.height=O+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(wt*pt,zt*pt).floor()},this.setDrawingBufferSize=function(A,O,Y){wt=A,zt=O,pt=Y,e.width=Math.floor(A*Y),e.height=Math.floor(O*Y),this.setViewport(0,0,A,O)},this.setEffects=function(A){if(v===wn){ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let O=0;O<A.length;O++)if(A[O].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(st)},this.getViewport=function(A){return A.copy(Ut)},this.setViewport=function(A,O,Y,H){A.isVector4?Ut.set(A.x,A.y,A.z,A.w):Ut.set(A,O,Y,H),ut.viewport(st.copy(Ut).multiplyScalar(Lt()).round())},this.getScissor=function(A){return A.copy(se)},this.setScissor=function(A,O,Y,H){A.isVector4?se.set(A.x,A.y,A.z,A.w):se.set(A,O,Y,H),ut.scissor(Rt.copy(se).multiplyScalar(Lt()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(A){ut.setScissorTest(he=A)},this.setOpaqueSort=function(A){Ft=A},this.setTransparentSort=function(A){_e=A},this.getClearColor=function(A){return A.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,Y=!0){let H=0;if(A){let V=!1;if(rt!==null){const yt=rt.texture.format;V=m.has(yt)}if(V){const yt=rt.texture.type,It=g.has(yt),_t=N.getClearColor(),Tt=N.getClearAlpha(),Ot=_t.r,jt=_t.g,fe=_t.b;It?(x[0]=Ot,x[1]=jt,x[2]=fe,x[3]=Tt,L.clearBufferuiv(L.COLOR,0,x)):(S[0]=Ot,S[1]=jt,S[2]=fe,S[3]=Tt,L.clearBufferiv(L.COLOR,0,S))}else H|=L.COLOR_BUFFER_BIT}O&&(H|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(H|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&L.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),k=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),N.dispose(),Mt.dispose(),Q.dispose(),Jt.dispose(),Pt.dispose(),R.dispose(),ot.dispose(),G.dispose(),gt.dispose(),Wt.dispose(),nt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Jc),ct.removeEventListener("sessionend",Qc),Ui.stop()};function Xt(A){A.preventDefault(),Xa("WebGLRenderer: Context Lost."),I=!0}function ae(){Xa("WebGLRenderer: Context Restored."),I=!1;const A=Kt.autoReset,O=xt.enabled,Y=xt.autoUpdate,H=xt.needsUpdate,V=xt.type;le(),Kt.autoReset=A,xt.enabled=O,xt.autoUpdate=Y,xt.needsUpdate=H,xt.type=V}function Et(A){ve("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function be(A){const O=A.target;O.removeEventListener("dispose",be),$e(O)}function $e(A){_i(A),Pt.remove(A)}function _i(A){const O=Pt.get(A).programs;O!==void 0&&(O.forEach(function(Y){nt.releaseProgram(Y)}),A.isShaderMaterial&&nt.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,Y,H,V,yt){O===null&&(O=Z);const It=V.isMesh&&V.matrixWorld.determinantAffine()<0,_t=Rf(A,O,Y,H,V);ut.setMaterial(H,It);let Tt=Y.index,Ot=1;if(H.wireframe===!0){if(Tt=G.getWireframeAttribute(Y),Tt===void 0)return;Ot=2}const jt=Y.drawRange,fe=Y.attributes.position;let Dt=jt.start*Ot,pe=(jt.start+jt.count)*Ot;yt!==null&&(Dt=Math.max(Dt,yt.start*Ot),pe=Math.min(pe,(yt.start+yt.count)*Ot)),Tt!==null?(Dt=Math.max(Dt,0),pe=Math.min(pe,Tt.count)):fe!=null&&(Dt=Math.max(Dt,0),pe=Math.min(pe,fe.count));const Be=pe-Dt;if(Be<0||Be===1/0)return;gt.setup(V,H,_t,Y,Tt);let De,Le=K;if(Tt!==null&&(De=E.get(Tt),Le=vt,Le.setIndex(De)),V.isMesh)H.wireframe===!0?(ut.setLineWidth(H.wireframeLinewidth*Lt()),Le.setMode(L.LINES)):Le.setMode(L.TRIANGLES);else if(V.isLine){let nn=H.linewidth;nn===void 0&&(nn=1),ut.setLineWidth(nn*Lt()),V.isLineSegments?Le.setMode(L.LINES):V.isLineLoop?Le.setMode(L.LINE_LOOP):Le.setMode(L.LINE_STRIP)}else V.isPoints?Le.setMode(L.POINTS):V.isSprite&&Le.setMode(L.TRIANGLES);if(V.isBatchedMesh)if(Vt.get("WEBGL_multi_draw"))Le.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const nn=V._multiDrawStarts,Nt=V._multiDrawCounts,hn=V._multiDrawCount,Me=Tt?E.get(Tt).bytesPerElement:1,Fi=Pt.get(H).currentProgram.getUniforms();for(let sn=0;sn<hn;sn++)Fi.setValue(L,"_gl_DrawID",sn),Le.render(nn[sn]/Me,Nt[sn])}else if(V.isInstancedMesh)Le.renderInstances(Dt,Be,V.count);else if(Y.isInstancedBufferGeometry){const nn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Nt=Math.min(Y.instanceCount,nn);Le.renderInstances(Dt,Be,Nt)}else Le.render(Dt,Be)};function Kc(A,O,Y,H){k!==null&&A.isNodeMaterial&&k.setObject(H,A),Re===!0&&j.setState(A,Y,!1),A.transparent===!0&&A.side===Ce&&A.forceSinglePass===!1?(A.side=_n,A.needsUpdate=!0,Js(A,O,H),A.side=$n,A.needsUpdate=!0,Js(A,O,H),A.side=Ce):Js(A,O,H)}this.compile=function(A,O,Y=null){Y===null&&(Y=A),k!==null&&k.renderStart(A,O,Y),b=Q.get(Y),b.init(O),w.push(b),Y.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),A!==Y&&A.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),b.setupLights(),k!==null&&k.updateLights(b.state.lightsArray),Te=this.localClippingEnabled,Re=j.init(this.clippingPlanes,Te),Re===!0&&j.setGlobalState(this.clippingPlanes,O),k!==null&&xt.render(b.state.shadowsArray,Y,O);const H=new Set;return A.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const yt=V.material;if(yt)if(Array.isArray(yt))for(let It=0;It<yt.length;It++){const _t=yt[It];Kc(_t,Y,O,V),H.add(_t)}else Kc(yt,Y,O,V),H.add(yt)}),b=w.pop(),k!==null&&k.renderEnd(),H},this.compileAsync=function(A,O,Y=null){const H=this.compile(A,O,Y);return new Promise(V=>{function yt(){if(H.forEach(function(It){const Tt=Pt.get(It).currentProgram;(Tt===void 0||Tt.isReady())&&H.delete(It)}),H.size===0){V(A);return}setTimeout(yt,10)}Vt.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let po=null;function Tf(A){po&&po(A)}function Jc(){Ui.stop()}function Qc(){Ui.start()}const Ui=new jd;Ui.setAnimationLoop(Tf),typeof self!="undefined"&&Ui.setContext(self),this.setAnimationLoop=function(A){po=A,ct.setAnimationLoop(A),A===null?Ui.stop():Ui.start()},ct.addEventListener("sessionstart",Jc),ct.addEventListener("sessionend",Qc),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;k!==null&&k.renderStart(A,O);const Y=ct.enabled===!0&&ct.isPresenting===!0,H=C!==null&&(rt===null||Y)&&C.begin(T,rt);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(O),O=ct.getCamera()),A.isScene===!0&&A.onBeforeRender(T,A,O,rt),b=Q.get(A,w.length),b.init(O),b.state.textureUnits=Jt.getTextureUnits(),w.push(b),Pe.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ie.setFromArrayCamera(O):ne.setFromProjectionMatrix(Pe,Wn,O.reversedDepth),Te=this.localClippingEnabled,Re=j.init(this.clippingPlanes,Te),y=Mt.get(A,M.length),y.init(),M.push(y),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){const It=T.xr.getDepthSensingMesh();It!==null&&mo(It,O,-1/0,T.sortObjects)}mo(A,O,0,T.sortObjects),y.finish(),k!==null&&k.updateLights(b.state.lightsArray),T.sortObjects===!0&&y.sort(Ft,_e),at=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,at&&N.addToRenderList(y,A),this.info.autoReset===!0&&this.info.reset(),Re===!0&&j.beginShadows();const V=b.state.shadowsArray;if(xt.render(V,A,O),Re===!0&&j.endShadows(),(H&&C.hasRenderPass())===!1){const It=y.opaque,_t=y.transmissive;if(b.setupLights(),O.isArrayCamera){const Tt=O.cameras;if(_t.length>0)for(let Ot=0,jt=Tt.length;Ot<jt;Ot++){const fe=Tt[Ot];th(It,_t,A,fe)}at&&N.render(A);for(let Ot=0,jt=Tt.length;Ot<jt;Ot++){const fe=Tt[Ot];jc(y,A,fe,fe.viewport)}}else _t.length>0&&th(It,_t,A,O),at&&N.render(A),jc(y,A,O)}rt!==null&&z===0&&(Jt.updateMultisampleRenderTarget(rt),Jt.updateRenderTargetMipmap(rt)),H&&C.end(T),A.isScene===!0&&A.onAfterRender(T,A,O),gt.resetDefaultState(),q=-1,et=null,w.pop(),w.length>0?(b=w[w.length-1],Jt.setTextureUnits(b.state.textureUnits),Re===!0&&j.setGlobalState(T.clippingPlanes,b.state.camera)):b=null,M.pop(),M.length>0?y=M[M.length-1]:y=null,k!==null&&k.renderEnd()};function mo(A,O,Y,H){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){const It=O.isArrayCamera?ie:ne;if(!A.frustumCulled||A.intersectsFrustum(It)){H&&Ne.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Pe);const _t=ot.update(A),Tt=A.material;Tt.visible&&y.push(A,_t,Tt,Y,Ne.z,null,O)}}else if(A.isMesh||A.isLine||A.isPoints){const It=O.isArrayCamera?ie:ne;if(!A.frustumCulled||A.intersectsFrustum(It)){const _t=ot.update(A),Tt=A.material;if(H&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ne.copy(A.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Ne.copy(_t.boundingSphere.center)),Ne.applyMatrix4(A.matrixWorld).applyMatrix4(Pe)),Array.isArray(Tt)){const Ot=_t.groups;for(let jt=0,fe=Ot.length;jt<fe;jt++){const Dt=Ot[jt],pe=Tt[Dt.materialIndex];pe&&pe.visible&&y.push(A,_t,pe,Y,Ne.z,Dt,O)}}else Tt.visible&&y.push(A,_t,Tt,Y,Ne.z,null,O)}}}const yt=A.children;for(let It=0,_t=yt.length;It<_t;It++)mo(yt[It],O,Y,H)}function jc(A,O,Y,H){const{opaque:V,transmissive:yt,transparent:It}=A;b.setupLightsView(Y),Re===!0&&j.setGlobalState(T.clippingPlanes,Y),H&&ut.viewport(st.copy(H)),V.length>0&&qr(V,O,Y),yt.length>0&&qr(yt,O,Y),It.length>0&&qr(It,O,Y),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function th(A,O,Y,H){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[H.id]===void 0){const Dt=Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[H.id]=new ti(1,1,{generateMipmaps:!0,type:Dt?ni:wn,minFilter:jn,samples:Math.max(4,oe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}const yt=b.state.transmissionRenderTarget[H.id],It=H.viewport||st;yt.setSize(It.z*T.transmissionResolutionScale,It.w*T.transmissionResolutionScale);const _t=T.getRenderTarget(),Tt=T.getActiveCubeFace(),Ot=T.getActiveMipmapLevel();T.setRenderTarget(yt),T.getClearColor(J),ft=T.getClearAlpha(),ft<1&&T.setClearColor(16777215,.5),T.clear(),at&&N.render(Y);const jt=T.toneMapping;T.toneMapping=fi;const fe=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),b.setupLightsView(H),Re===!0&&j.setGlobalState(T.clippingPlanes,H),qr(A,Y,H),Jt.updateMultisampleRenderTarget(yt),Jt.updateRenderTargetMipmap(yt),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let pe=0,Be=O.length;pe<Be;pe++){const De=O[pe],{object:Le,geometry:nn,material:Nt,group:hn}=De;if(Nt.side===Ce&&Le.layers.test(H.layers)){const Me=Nt.side;Nt.side=_n,Nt.needsUpdate=!0,eh(Le,Y,H,nn,Nt,hn),Nt.side=Me,Nt.needsUpdate=!0,Dt=!0}}Dt===!0&&(Jt.updateMultisampleRenderTarget(yt),Jt.updateRenderTargetMipmap(yt))}T.setRenderTarget(_t,Tt,Ot),T.setClearColor(J,ft),fe!==void 0&&(H.viewport=fe),T.toneMapping=jt}function qr(A,O,Y){const H=O.isScene===!0?O.overrideMaterial:null;for(let V=0,yt=A.length;V<yt;V++){const It=A[V],{object:_t,geometry:Tt,group:Ot}=It;let jt=It.material;jt.allowOverride===!0&&H!==null&&(jt=H),_t.layers.test(Y.layers)&&eh(_t,O,Y,Tt,jt,Ot)}}function eh(A,O,Y,H,V,yt){k!==null&&V.isNodeMaterial&&k.setObject(A,V),A.onBeforeRender(T,O,Y,H,V,yt),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),V.onBeforeRender(T,O,Y,H,A,yt),V.transparent===!0&&V.side===Ce&&V.forceSinglePass===!1?(V.side=_n,V.needsUpdate=!0,T.renderBufferDirect(Y,O,H,V,A,yt),V.side=$n,V.needsUpdate=!0,T.renderBufferDirect(Y,O,H,V,A,yt),V.side=Ce):T.renderBufferDirect(Y,O,H,V,A,yt),A.onAfterRender(T,O,Y,H,V,yt)}function nh(A){let O=0;for(const Y of A)Y.texture!==null&&O++;return O}function Js(A,O,Y){O.isScene!==!0&&(O=Z);const H=Pt.get(A),V=b.state.lights,yt=b.state.shadowsArray,It=V.state.version,_t=nt.getParameters(A,V.state,yt,O,Y,b.state.lightProbeGridArray),Tt=nt.getProgramCacheKey(_t);let Ot=H.programs;H.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?O.environment:null,H.fog=O.fog;const jt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;H.envMap=R.get(A.envMap||H.environment,jt),H.envMapRotation=H.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,Ot===void 0&&(A.addEventListener("dispose",be),Ot=new Map,H.programs=Ot,H.programVariants=new Map);let fe=Ot.get(Tt);if(fe!==void 0){if(H.currentProgram===fe&&H.lightsStateVersion===It)return sh(A,_t),fe}else _t.uniforms=nt.getUniforms(A),k!==null&&A.isNodeMaterial&&k.build(A,Y,_t),A.onBeforeCompile(_t,T),fe=nt.acquireProgram(_t,Tt),Ot.set(Tt,fe),H.uniforms=_t.uniforms;const Dt=H.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Dt.clippingPlanes=j.uniform),sh(A,_t),H.needsLights=Lf(A),H.lightsStateVersion=It,H.needsLights&&(Dt.ambientLightColor.value=V.state.ambient,Dt.lightProbe.value=V.state.probe,Dt.sunLights.value=V.state.sun,Dt.sunLightShadows.value=V.state.sunShadow,Dt.directionalLights.value=V.state.directional,Dt.directionalLightShadows.value=V.state.directionalShadow,Dt.spotLights.value=V.state.spot,Dt.spotLightShadows.value=V.state.spotShadow,Dt.rectAreaLights.value=V.state.rectArea,Dt.ltc_1.value=V.state.rectAreaLTC1,Dt.ltc_2.value=V.state.rectAreaLTC2,Dt.pointLights.value=V.state.point,Dt.pointLightShadows.value=V.state.pointShadow,Dt.hemisphereLights.value=V.state.hemi,Dt.sunShadowMatrix.value=V.state.sunShadowMatrix,Dt.sunShadowCascade.value=V.state.sunShadowCascade,Dt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Dt.spotLightMatrix.value=V.state.spotLightMatrix,Dt.spotLightMap.value=V.state.spotLightMap,Dt.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=nh(b.state.lightProbeGridArray),H.currentProgram=fe,H.uniformsList=null,fe}function Cf(A,O,Y,H,V){const yt=Pt.get(A),It=yt.currentProgram.id+","+H+","+V;let _t=yt.programVariants.get(It);return _t===void 0?(_t=Js(A,O,Y),yt.programVariants.set(It,_t)):(yt.currentProgram=_t,yt.uniformsList=null,yt.outputColorSpace=H,yt.toneMapping=V),_t}function ih(A){if(A.uniformsList===null){const O=A.currentProgram.getUniforms();A.uniformsList=ka.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function sh(A,O){const Y=Pt.get(A);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function Rf(A,O,Y,H,V){O.isScene!==!0&&(O=Z),Jt.resetTextureUnits();const yt=O.fog,It=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?O.environment:null,_t=rt===null?T.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:me.workingColorSpace,Tt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ot=R.get(H.envMap||It,Tt),jt=H.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,fe=!!Y.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Dt=!!Y.morphAttributes.position,pe=!!Y.morphAttributes.normal,Be=!!Y.morphAttributes.color;let De=fi;H.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(De=T.toneMapping);const Le=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,nn=Le!==void 0?Le.length:0,Nt=Pt.get(H),hn=b.state.lights;if(Re===!0&&(Te===!0||A!==et)){const Ue=A===et&&H.id===q;j.setState(H,A,Ue)}let Me=!1,Fi=!1;H.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==hn.state.version||V.isBatchedMesh&&Nt.batching===!1||!V.isBatchedMesh&&Nt.batching===!0||V.isBatchedMesh&&Nt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Nt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Nt.instancing===!1||!V.isInstancedMesh&&Nt.instancing===!0||V.isSkinnedMesh&&Nt.skinning===!1||!V.isSkinnedMesh&&Nt.skinning===!0||V.isInstancedMesh&&Nt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Nt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Nt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Nt.instancingMorph===!1&&V.morphTexture!==null||Nt.envMap!==Ot||H.fog===!0&&Nt.fog!==yt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==j.numPlanes||Nt.numIntersection!==j.numIntersection)||Nt.vertexAlphas!==jt||Nt.vertexTangents!==fe||Nt.morphTargets!==Dt||Nt.morphNormals!==pe||Nt.morphColors!==Be||Nt.morphTargetsCount!==nn||Nt.numLightProbeGrids!==nh(b.state.lightProbeGridArray)?Me=!0:(Nt.outputColorSpace!==_t||Nt.toneMapping!==De)&&(Fi=!0):(Me=!0,Nt.__version=H.version);let sn=Nt.currentProgram;(Me===!0||Fi===!0)&&(sn=Fi===!0?Cf(H,O,V,_t,De):Js(H,O,V),k&&H.isNodeMaterial&&k.onUpdateProgram(H,sn,Nt));let Yr=!1,Mi=!1,Oi=!1;const xe=sn.getUniforms(),Ke=Nt.uniforms;if(ut.useProgram(sn.program)&&(Yr=!0,Mi=!0,Oi=!0),H.id!==q&&(q=H.id,Mi=!0),Yr||et!==A){ut.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),xe.setValue(L,"projectionMatrix",A.projectionMatrix),xe.setValue(L,"viewMatrix",A.matrixWorldInverse);const qe=xe.map.cameraPosition;qe!==void 0&&qe.setValue(L,Ze.setFromMatrixPosition(A.matrixWorld)),oe.logarithmicDepthBuffer&&xe.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&xe.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),et!==A&&(et=A,Mi=!0,Oi=!0)}if(Nt.needsLights&&(hn.state.sunShadowMap.length>0&&xe.setValue(L,"sunShadowMap",hn.state.sunShadowMap,Jt),hn.state.directionalShadowMap.length>0&&xe.setValue(L,"directionalShadowMap",hn.state.directionalShadowMap,Jt),hn.state.spotShadowMap.length>0&&xe.setValue(L,"spotShadowMap",hn.state.spotShadowMap,Jt),hn.state.pointShadowMap.length>0&&xe.setValue(L,"pointShadowMap",hn.state.pointShadowMap,Jt)),V.isSkinnedMesh){xe.setOptional(L,V,"bindMatrix"),xe.setOptional(L,V,"bindMatrixInverse");const Ue=V.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),xe.setValue(L,"boneTexture",Ue.boneTexture,Jt))}V.isBatchedMesh&&(xe.setOptional(L,V,"batchingTexture"),xe.setValue(L,"batchingTexture",V._matricesTexture,Jt),xe.setOptional(L,V,"batchingIdTexture"),xe.setValue(L,"batchingIdTexture",V._indirectTexture,Jt),xe.setOptional(L,V,"batchingColorTexture"),V._colorsTexture!==null&&xe.setValue(L,"batchingColorTexture",V._colorsTexture,Jt));const Pn=Y.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&tt.update(V,Y,sn),(Mi||Nt.receiveShadow!==V.receiveShadow)&&(Nt.receiveShadow=V.receiveShadow,xe.setValue(L,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&O.environment!==null&&(Ke.envMapIntensity.value=O.environmentIntensity),Ke.dfgLUT!==void 0&&(Ke.dfgLUT.value=m1()),Mi){if(xe.setValue(L,"toneMappingExposure",T.toneMappingExposure),Nt.needsLights&&Pf(Ke,Oi),yt&&H.fog===!0&&mt.refreshFogUniforms(Ke,yt),mt.refreshMaterialUniforms(Ke,H,pt,zt,b.state.transmissionRenderTarget[A.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){const Ue=_;let qe=0;for(const ri of b.state.lightProbeGridArray)ri.texture!==null&&(Ue.textures[qe]=ri.texture,Ue.min[qe]=ri.boundingBox.min,Ue.max[qe]=ri.boundingBox.max,Ue.resolution[qe]=ri.resolution,qe++);for(const ri in Ue)Ue[ri].length=qe;Ke.probesSH.value=Ue.textures,Ke.probesMin.value=Ue.min,Ke.probesMax.value=Ue.max,Ke.probesResolution.value=Ue.resolution}ka.upload(L,ih(Nt),Ke,Jt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ka.upload(L,ih(Nt),Ke,Jt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&xe.setValue(L,"center",V.center),xe.setValue(L,"modelViewMatrix",V.modelViewMatrix),xe.setValue(L,"normalMatrix",V.normalMatrix),xe.setValue(L,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){const Ue=H.uniformsGroups;for(let qe=0,ri=Ue.length;qe<ri;qe++){const ah=Ue[qe];Wt.update(ah,sn),Wt.bind(ah,sn)}}return sn}function Pf(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.sunLights.needsUpdate=O,A.sunLightShadows.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function Lf(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return rt},this.setRenderTargetTextures=function(A,O,Y){const H=Pt.get(A);H.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Pt.get(A.texture).__webglTexture=O,Pt.get(A.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Y,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){const Y=Pt.get(A);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,Y=0){rt=A,W=O,z=Y;let H=null,V=!1,yt=!1;if(A){const _t=Pt.get(A);if(_t.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(L.FRAMEBUFFER,_t.__webglFramebuffer),st.copy(A.viewport),Rt.copy(A.scissor),$t=A.scissorTest,ut.viewport(st),ut.scissor(Rt),ut.setScissorTest($t),q=-1;return}else if(_t.__webglFramebuffer===void 0)Jt.setupRenderTarget(A);else if(_t.__hasExternalTextures)Jt.rebindTextures(A,Pt.get(A.texture).__webglTexture,Pt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const jt=A.depthTexture;if(_t.__boundDepthTexture!==jt){if(jt!==null&&Pt.has(jt)&&(A.width!==jt.image.width||A.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(A)}}const Tt=A.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(yt=!0);const Ot=Pt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ot[O])?H=Ot[O][Y]:H=Ot[O],V=!0):A.samples>0&&Jt.useMultisampledRTT(A)===!1?H=Pt.get(A).__webglMultisampledFramebuffer:Array.isArray(Ot)?H=Ot[Y]:H=Ot,st.copy(A.viewport),Rt.copy(A.scissor),$t=A.scissorTest}else st.copy(Ut).multiplyScalar(pt).floor(),Rt.copy(se).multiplyScalar(pt).floor(),$t=he;if(Y!==0&&(H=B),ut.bindFramebuffer(L.FRAMEBUFFER,H)&&ut.drawBuffers(A,H),ut.viewport(st),ut.scissor(Rt),ut.setScissorTest($t),V){const _t=Pt.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+O,_t.__webglTexture,Y)}else if(yt){const _t=O;for(let Tt=0;Tt<A.textures.length;Tt++){const Ot=Pt.get(A.textures[Tt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Tt,Ot.__webglTexture,Y,_t)}}else if(A!==null&&Y!==0){const _t=Pt.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,_t.__webglTexture,Y)}q=-1};function rh(A){const O=Pt.get(A);return(O.__readFormat!==A.format||O.__readType!==A.type)&&(O.__readFormat=A.format,O.__readType=A.type,O.__formatReadable=oe.textureFormatReadable(A.format),O.__typeReadable=oe.textureTypeReadable(A.type)),O}this.readRenderTargetPixels=function(A,O,Y,H,V,yt,It,_t=0){if(!(A&&A.isWebGLRenderTarget)){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&It!==void 0&&(Tt=Tt[It],Array.isArray(Tt)&&(Tt=Tt[0])),Tt){ut.bindFramebuffer(L.FRAMEBUFFER,Tt);try{const Ot=A.textures[_t],jt=Ot.format,fe=Ot.type;A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+_t);const Dt=rh(Ot);if(Dt.__formatReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Dt.__typeReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-H&&Y>=0&&Y<=A.height-V&&L.readPixels(O,Y,H,V,dt.convert(jt),dt.convert(fe),yt)}finally{const Ot=rt!==null?Pt.get(rt).__webglFramebuffer:null;ut.bindFramebuffer(L.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(A,O,Y,H,V,yt,It,_t=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&It!==void 0&&(Tt=Tt[It],Array.isArray(Tt)&&(Tt=Tt[0])),Tt)if(O>=0&&O<=A.width-H&&Y>=0&&Y<=A.height-V){ut.bindFramebuffer(L.FRAMEBUFFER,Tt);const Ot=A.textures[_t],jt=Ot.format,fe=Ot.type;A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+_t);const Dt=rh(Ot);if(Dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const pe=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,pe),L.bufferData(L.PIXEL_PACK_BUFFER,yt.byteLength,L.STREAM_READ),L.readPixels(O,Y,H,V,dt.convert(jt),dt.convert(fe),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);const Be=rt!==null?Pt.get(rt).__webglFramebuffer:null;ut.bindFramebuffer(L.FRAMEBUFFER,Be);const De=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await r0(L,De,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,pe),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,yt),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(pe),L.deleteSync(De),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,Y=0){const H=Math.pow(2,-Y),V=Math.floor(A.image.width*H),yt=Math.floor(A.image.height*H),It=O!==null?O.x:0,_t=O!==null?O.y:0;Jt.setTexture2D(A,0),L.copyTexSubImage2D(L.TEXTURE_2D,Y,0,0,It,_t,V,yt),ut.unbindTexture()},this.copyTextureToTexture=function(A,O,Y=null,H=null,V=0,yt=0){let It,_t,Tt,Ot,jt,fe,Dt,pe,Be;const De=A.isCompressedTexture?A.mipmaps[yt]:A.image;if(Y!==null)It=Y.max.x-Y.min.x,_t=Y.max.y-Y.min.y,Tt=Y.isBox3?Y.max.z-Y.min.z:1,Ot=Y.min.x,jt=Y.min.y,fe=Y.isBox3?Y.min.z:0;else{const xe=Math.pow(2,-V);It=Math.floor(De.width*xe),_t=Math.floor(De.height*xe),A.isDataArrayTexture?Tt=De.depth:A.isData3DTexture?Tt=Math.floor(De.depth*xe):Tt=1,Ot=0,jt=0,fe=0}H!==null?(Dt=H.x,pe=H.y,Be=H.z):(Dt=0,pe=0,Be=0);const Le=dt.convert(O.format),nn=dt.convert(O.type);let Nt;O.isData3DTexture?(Jt.setTexture3D(O,0),Nt=L.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Jt.setTexture2DArray(O,0),Nt=L.TEXTURE_2D_ARRAY):(Jt.setTexture2D(O,0),Nt=L.TEXTURE_2D),ut.activeTexture(L.TEXTURE0),ut.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,O.flipY),ut.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ut.pixelStorei(L.UNPACK_ALIGNMENT,O.unpackAlignment);const hn=ut.getParameter(L.UNPACK_ROW_LENGTH),Me=ut.getParameter(L.UNPACK_IMAGE_HEIGHT),Fi=ut.getParameter(L.UNPACK_SKIP_PIXELS),sn=ut.getParameter(L.UNPACK_SKIP_ROWS),Yr=ut.getParameter(L.UNPACK_SKIP_IMAGES);ut.pixelStorei(L.UNPACK_ROW_LENGTH,De.width),ut.pixelStorei(L.UNPACK_IMAGE_HEIGHT,De.height),ut.pixelStorei(L.UNPACK_SKIP_PIXELS,Ot),ut.pixelStorei(L.UNPACK_SKIP_ROWS,jt),ut.pixelStorei(L.UNPACK_SKIP_IMAGES,fe);const Mi=A.isDataArrayTexture||A.isData3DTexture,Oi=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){const xe=Pt.get(A),Ke=Pt.get(O),Pn=Pt.get(xe.__renderTarget),Ue=Pt.get(Ke.__renderTarget);ut.bindFramebuffer(L.READ_FRAMEBUFFER,Pn.__webglFramebuffer),ut.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let qe=0;qe<Tt;qe++)Mi&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pt.get(A).__webglTexture,V,fe+qe),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pt.get(O).__webglTexture,yt,Be+qe)),L.blitFramebuffer(Ot,jt,Ot+It,jt+_t,Dt,pe,Dt+It,pe+_t,L.DEPTH_BUFFER_BIT,L.NEAREST);ut.bindFramebuffer(L.READ_FRAMEBUFFER,null),ut.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(V!==0||A.isRenderTargetTexture||Pt.has(A)){const xe=Pt.get(A),Ke=Pt.get(O);ut.bindFramebuffer(L.READ_FRAMEBUFFER,P),ut.bindFramebuffer(L.DRAW_FRAMEBUFFER,X);for(let Pn=0;Pn<Tt;Pn++)Mi?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,xe.__webglTexture,V,fe+Pn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,xe.__webglTexture,V),Oi?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ke.__webglTexture,yt,Be+Pn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ke.__webglTexture,yt),V!==0?L.blitFramebuffer(Ot,jt,Ot+It,jt+_t,Dt,pe,Dt+It,pe+_t,L.COLOR_BUFFER_BIT,L.NEAREST):Oi?L.copyTexSubImage3D(Nt,yt,Dt,pe,Be+Pn,Ot,jt,It,_t):L.copyTexSubImage2D(Nt,yt,Dt,pe,Ot,jt,It,_t);ut.bindFramebuffer(L.READ_FRAMEBUFFER,null),ut.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Oi?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(Nt,yt,Dt,pe,Be,It,_t,Tt,Le,nn,De.data):O.isCompressedArrayTexture?L.compressedTexSubImage3D(Nt,yt,Dt,pe,Be,It,_t,Tt,Le,De.data):L.texSubImage3D(Nt,yt,Dt,pe,Be,It,_t,Tt,Le,nn,De):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,yt,Dt,pe,It,_t,Le,nn,De.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,yt,Dt,pe,De.width,De.height,Le,De.data):L.texSubImage2D(L.TEXTURE_2D,yt,Dt,pe,It,_t,Le,nn,De);ut.pixelStorei(L.UNPACK_ROW_LENGTH,hn),ut.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Me),ut.pixelStorei(L.UNPACK_SKIP_PIXELS,Fi),ut.pixelStorei(L.UNPACK_SKIP_ROWS,sn),ut.pixelStorei(L.UNPACK_SKIP_IMAGES,Yr),yt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&L.generateMipmap(Nt),ut.unbindTexture()},this.initRenderTarget=function(A){Pt.get(A).__webglFramebuffer===void 0&&Jt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Jt.setTextureCube(A,0):A.isData3DTexture?Jt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Jt.setTexture2DArray(A,0):Jt.setTexture2D(A,0),ut.unbindTexture()},this.resetState=function(){W=0,z=0,rt=null,ut.reset(),gt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}}const yr={fire:{body:3805712,crest:9054738,belly:16742958,glow:16731402,eye:16757575,horn:16767408,membrane:12071450,metal:.18,rough:.5,aura:16747068,trim:16756838,vein:16734738},ice:{body:12446203,crest:8835048,belly:15399679,glow:6740223,eye:8382719,horn:14677759,membrane:13497087,metal:.1,rough:.18,aura:9430783,trim:11136255,vein:6740223},thunder:{body:2760530,crest:4928399,belly:11046143,glow:9067775,eye:13215487,horn:15787775,membrane:8019199,metal:.3,rough:.4,aura:12291327,trim:14204159,vein:10120191},forest:{body:2046492,crest:4156207,belly:10933118,glow:9429098,eye:14090127,horn:13624224,membrane:7315274,metal:.08,rough:.72,aura:10933118,trim:14217384,vein:9429098},gold:{body:8014352,crest:16761405,belly:16770979,glow:16756766,eye:16765788,horn:16773304,membrane:16766826,metal:.95,rough:.24,aura:16765788,trim:16771494,vein:16761405},diamond:{body:1316143,crest:3092324,belly:14676991,glow:11136255,eye:16748512,horn:16777215,membrane:13235711,metal:.6,rough:.14,aura:14676991,trim:16777215,vein:10478847},white:{body:15918802,crest:14470067,belly:16775920,glow:16770754,eye:16766874,horn:16774886,membrane:16775404,metal:.12,rough:.45,aura:16770754,trim:16774108,vein:16767400},spotted:{body:3123354,crest:1933175,belly:11071712,glow:7336148,eye:10483164,horn:14286838,membrane:9431256,metal:.22,rough:.4,aura:10483164,trim:14286838,vein:7336148}};function Ca(i){return yr[i]||yr.white}const x1={common:0,rare:1,epic:2,legendary:3};function Ls(i,t,e,n=16,s=8){const r=new Bd(i.map(u=>new F(...u))),a=r.computeFrenetFrames(n,!1),o=[],l=[],c=[],h=new F,d=new F;for(let u=0;u<=n;u++){const p=u/n;r.getPoint(p,h);const v=t+(e-t)*p,m=a.normals[Math.min(u,a.normals.length-1)],g=a.binormals[Math.min(u,a.binormals.length-1)];for(let x=0;x<=s;x++){const S=x/s*Math.PI*2;d.set(Math.cos(S)*m.x+Math.sin(S)*g.x,Math.cos(S)*m.y+Math.sin(S)*g.y,Math.cos(S)*m.z+Math.sin(S)*g.z).normalize(),o.push(h.x+d.x*v,h.y+d.y*v,h.z+d.z*v),l.push(d.x,d.y,d.z)}}for(let u=0;u<n;u++)for(let p=0;p<s;p++){const v=u*(s+1)+p,m=v+s+1;c.push(v,m,v+1,m,m+1,v+1)}const f=new Se;return f.setAttribute("position",new ee(o,3)),f.setAttribute("normal",new ee(l,3)),f.setIndex(c),f}function fn(i,t={}){var e,n,s,r,a,o;return new Gt({color:i,flatShading:t.flat!==!1,metalness:(e=t.metal)!=null?e:.2,roughness:(n=t.rough)!=null?n:.5,emissive:(s=t.emissive)!=null?s:0,emissiveIntensity:(r=t.emissiveIntensity)!=null?r:.6,transparent:!!t.transparent,opacity:(a=t.opacity)!=null?a:1,side:(o=t.side)!=null?o:$n,depthWrite:t.depthWrite!==!1})}function Ra(i,t){const e=new Wd(i.map(([r,a])=>new bt(r,a))),n=new Pc(e,8),s=new U(n,t);return s.rotation.x=-Math.PI/2,s}function Cu(i,t,e){const n=new ue,s=.35+e*.24,r=fn(t.membrane,{flat:!1,metal:t.metal*.6,rough:t.rough,emissive:t.glow,emissiveIntensity:.12+e*.1,transparent:!0,opacity:.94,side:Ce}),a=fn(t.horn,{metal:.25,rough:.45,emissive:t.glow,emissiveIntensity:.1}),o=(d,f,u=.028)=>{const p=new F(f[0]-d[0],f[1]-d[1],f[2]-d[2]),v=p.length(),m=new ke(u*.55,u,v,6),g=new U(m,a);return g.position.set((d[0]+f[0])/2,(d[1]+f[1])/2,(d[2]+f[2])/2),g.quaternion.setFromUnitVectors(new F(0,1,0),p.normalize()),n.add(g),g};if(i==="ice"||i==="diamond"){const d=fn(i==="ice"?14219007:16777215,{metal:.5,rough:.08,emissive:t.glow,emissiveIntensity:.35+e*.12,transparent:!0,opacity:.92}),f=[[1.15,.1,-.16,.36],[.95,.24,-.42,.29],[.78,.02,-.66,.24],[.5,.36,-.5,.18]];for(const[u,p,v,m]of f){const g=new tn(m,u,4,1),x=new U(g,d);x.position.set(u*.48,p+.1,v*.5),x.rotation.z=-Math.PI/2+.22,x.rotation.x=v*.9,x.rotation.y=Math.PI/4,n.add(x)}return o([.05,.1,0],[.85,.16,-.18],.035),n}if(i==="forest"){const d=fn(t.membrane,{flat:!1,rough:.62,metal:.05,emissive:t.glow,emissiveIntensity:.16,side:Ce});for(const[f,u]of[[0,1.05,.46,.2],[-.34,.92,.38,.16],[.34,.86,.34,.14]].entries()){const[p,v,m,g]=u,x=Ra([[0,0],[v*.45,m],[v,.02],[v*.45,-m]],d);x.position.set(.06,g+.12+f*.02,p),x.rotation.z=-.06*f,n.add(x),o([.02,g+.12,p],[v*.92,g+.14,p],.018)}return n}if(i==="white"||i==="gold"){const d=fn(i==="gold"?16769162:t.membrane,{flat:!1,metal:i==="gold"?.85:.1,rough:i==="gold"?.3:.55,emissive:t.glow,emissiveIntensity:.16+e*.08,side:Ce});for(let f=0;f<6;f++){const u=.55+f*.14,p=Ra([[0,0],[u*.5,.17],[u,.05],[u*.5,-.15]],d);p.position.set(.05,.14+f*.035,-.05-f*.1),p.rotation.z=-.12+f*.1,p.rotation.y=-.12*f,n.add(p)}return o([.02,.12,0],[.95,.3,-.42],.03),n}if(i==="spotted"){const d=Ra([[0,0],[.55,.36],[1.05,.2],[1,-.28],[.5,-.4],[.06,-.16]],r);d.position.set(.04,.12,-.06),n.add(d);const f=fn(16777215,{emissive:t.glow,emissiveIntensity:.9,rough:.3}),u=[[.4,-.02],[.62,.16],[.78,-.16],[.9,.04]];for(const[p,v]of u){const m=new U(new re(.045,6,5),f);m.position.set(p,.2,v-.02),n.add(m)}return o([.03,.14,0],[.92,.2,-.08],.03),n}const l=i==="thunder"?.06:.03,c=Ra([[0,0],[.3,-.18],[.82,-.2],[1.32,-.04],[1.16,.24+l],[1.24,.46+l],[.96,.36],[1,.66+l],[.72,.5],[.74,.82+l],[.46,.6],[.4,.9+l],[.16,.62],[.02,.68]],r);c.position.set(.02,.12,-.02),n.add(c),o([.02,.12,0],[.46,.12,-.14]),o([.46,.12,-.14],[1.3,.12,-.04],.022),o([.46,.12,-.14],[.72,.1,.5],.016),o([.02,.12,0],[.16,.1,.62],.02);const h=new U(new tn(.055,.22,5),fn(t.trim,{emissive:t.glow,emissiveIntensity:.7+s*.4,metal:.6,rough:.2}));return h.position.set(1.34,.16,-.04),h.rotation.z=-Math.PI/2+.3,n.add(h),n}function v1(i,t,e,n){const s=new ue,r=fn(t.horn,{metal:i==="gold"?.9:.25,rough:i==="gold"?.25:.42,emissive:t.glow,emissiveIntensity:i==="gold"?.2:.08+e*.05}),a=n;if(i==="forest")return s.add(new U(Ls([[0,0,0],[a*.08,.16,-.04],[a*.14,.34,-.14]],.05,.022),r)),s.add(new U(Ls([[a*.08,.16,-.04],[a*.2,.28,-.02],[a*.26,.38,.04]],.028,.008),r)),s.add(new U(Ls([[a*.12,.26,-.1],[a*.05,.4,-.16],[a*.02,.5,-.24]],.022,.007),r)),s;if(i==="ice"||i==="diamond"){const l=[[0,.26,-.02,.075,.16],[a*.1,.2,-.08,.06,-.5],[a*.02,.18,-.14,.05,1]];for(const[c,h,d,f,u]of l){const p=new U(new tn(f,h,5),fn(i==="ice"?14677759:16777215,{metal:.4,rough:.1,emissive:t.glow,emissiveIntensity:.4,transparent:!0,opacity:.95}));p.position.set(c,h*.4,d),p.rotation.z=u*.4+a*.25,p.rotation.x=-.3,s.add(p)}return s}if(i==="thunder"){const l=[[0,0,0],[a*.1,.14,-.02],[a*.02,.24,-.1],[a*.16,.36,-.14],[a*.06,.46,-.22]];return s.add(new U(Ls(l,.06,.006,18,6),r)),s}if(i==="gold"){const l=new U(new tn(.09,.3,6),r);l.position.set(a*.09,.2,0),l.rotation.z=a*.25,s.add(l);const c=new U(new kn(.045,0),fn(16731501,{emissive:16723285,emissiveIntensity:1.2,metal:.8,rough:.15}));return c.position.set(a*.09,.12,.05),s.add(c),s}if(i==="spotted"){const l=new U(new On(.06,.1,4,8),r);return l.position.set(a*.11,.1,-.02),l.rotation.z=a*.3,s.add(l),s}const o=[[0,0,0],[a*.1,.16,-.05],[a*.18,.3,-.18],[a*.2,.36,-.34]];return s.add(new U(Ls(o,.07,.008,18,7),r)),s}function _1(i,t={}){var Ne;const e=xi(i),n=Ca(e),s=x1[i.rarity]||0,r=(Jn[`wings:${i.parts.wings}`]||{}).element||e,a=(Jn[`horns:${i.parts.horns}`]||{}).element||e,o=(Jn[`eyes:${i.parts.eyes}`]||{}).element||e,l=(Jn[`acc:${i.parts.acc}`]||{}).element||e,c=(Jn[`bg:${i.parts.bg}`]||{}).element||e,h=new ue,d=new ue;h.add(d);const f=((Ne=t.scale)!=null?Ne:1)*(.98+s*.06);h.scale.setScalar(f);const u=fn(n.body,{metal:n.metal+s*.04,rough:n.rough,emissive:n.vein,emissiveIntensity:.06+s*.05}),p=fn(n.crest,{metal:n.metal*.8,rough:n.rough*.9,emissive:n.glow,emissiveIntensity:.1+s*.06}),v=fn(n.belly,{metal:n.metal*.4,rough:Math.max(.2,n.rough*.8),emissive:n.glow,emissiveIntensity:.12+s*.08}),m=new U(new re(.38,14,10),u);m.scale.set(1,.84,1.34),m.position.set(0,.98,-.12),d.add(m);const g=new U(new re(.33,12,9),u);g.scale.set(.94,.86,1.02),g.position.set(0,.9,-.52),d.add(g);const x=new U(new re(.29,12,9),u);x.scale.set(.95,.98,.92),x.position.set(0,1.08,.26),d.add(x);const S=new U(new re(.24,12,9),v);S.scale.set(.66,.92,.46),S.position.set(0,.84,.44),d.add(S);for(let Z=0;Z<3;Z++){const at=new U(new Ee(.26-Z*.05,.03,.1),p);at.position.set(0,.72+Z*.12,.5-Z*.015),at.rotation.x=.3,d.add(at)}for(let Z=0;Z<5;Z++){const at=new U(new tn(.05-Z*.005,.2-Z*.02,5),p);at.position.set(0,1.28-Z*.045,.02-Z*.18),at.rotation.x=-.4-Z*.1,d.add(at)}const _=fn(n.horn,{metal:.4,rough:.35}),y=[],b=(Z,at,Lt)=>{const L=new ue,Bt=new U(new On(.125,.2,4,8),u);Bt.position.y=-.02,Lt||Bt.scale.set(1.15,1,1.1),L.add(Bt);const Vt=new U(new On(.085,.24,4,8),u);Vt.position.set(0,-.26,Lt?.02:-.02),L.add(Vt);const oe=new U(new Ee(.17,.07,.24),u);oe.position.set(0,-.42,.06),L.add(oe);for(let ut=-1;ut<=1;ut++){const Kt=new U(new tn(.022,.08,4),_);Kt.position.set(ut*.055,-.43,.19),Kt.rotation.x=Math.PI/2.1,L.add(Kt)}return L.position.set(Z,.5,at),L.rotation.z=Z>0?-.08:.08,d.add(L),y.push(L),L};b(.24,.26,!0),b(-.24,.26,!0),b(.28,-.42,!1),b(-.28,-.42,!1);const M=new U(Ls([[0,1.16,.28],[0,1.36,.4],[0,1.52,.5]],.145,.095,10,9),u);d.add(M);const w=new ue;w.position.set(0,1.66,.58),d.add(w);const C=new U(new re(.165,12,10),u);C.scale.set(1,.95,1.15),w.add(C);for(const Z of[-1,1]){const at=new U(new Ee(.1,.045,.14),p);at.position.set(Z*.085,.085,.07),at.rotation.z=Z*.3,at.rotation.x=.1,w.add(at)}const T=new U(new ke(.052,.082,.24,8),u);T.rotation.x=Math.PI/2,T.position.set(0,-.045,.18),w.add(T);const I=new U(new re(.055,8,6),u);I.scale.set(1,.82,.8),I.position.set(0,-.045,.3),w.add(I);for(const Z of[-1,1]){const at=new U(new re(.016,5,4),new Yt({color:1182228}));at.position.set(Z*.024,-.025,.335),w.add(at)}const k=new U(new Ee(.1,.038,.2),v);k.position.set(0,-.1,.17),w.add(k);const B=new U(new Ee(.095,.012,.15),new Yt({color:1707288}));B.position.set(0,-.08,.19),w.add(B);for(const Z of[-1,1]){const at=new U(new tn(.028,.13,4),p);at.position.set(Z*.18,-.02,-.01),at.rotation.z=Z*-1.5,at.rotation.y=Z*.4,w.add(at)}const P=yr[o]||n,X=new Gt({color:P.eye,emissive:P.eye,emissiveIntensity:2.4+s*.4,roughness:.15,metalness:.1,toneMapped:!1}),W=new Yt({color:656912,toneMapped:!1});for(const Z of[-1,1]){const at=new U(new re(.062,10,8),X);at.position.set(Z*.105,.03,.095),at.scale.set(.55,1,.85),at.rotation.z=Z*.3,at.rotation.y=Z*-.3,w.add(at);const Lt=new U(new Ee(.013,.07,.02),W);Lt.position.set(Z*.128,.03,.115),Lt.rotation.z=Z*.3,w.add(Lt);const L=new Dh(new Ql({map:Sr(),color:P.eye,blending:te,transparent:!0,depthWrite:!1,opacity:.5,toneMapped:!1}));L.scale.setScalar(.3),L.position.set(Z*.12,.03,.12),w.add(L)}for(const Z of[-1,1]){const at=v1(a,Ca(a),s,Z);at.position.set(Z*.085,.085,-.05),at.rotation.x=-.22,at.scale.setScalar(.92),w.add(at)}const z=new ue,rt=new ue;z.rotation.x=-.3,rt.rotation.x=-.3,z.position.set(-.24,.96,-.24),rt.position.set(.24,.96,-.24),z.scale.setScalar(.82),rt.scale.setScalar(.82),z.add(Cu(r,Ca(r),s));const q=Cu(r,Ca(r),s);q.scale.x=-1,rt.add(q),d.add(z,rt);const et=[],st=new ue;st.position.set(0,.84,-.74),d.add(st);let Rt=st,$t=.12;for(let Z=0;Z<6;Z++){const at=new ue,Lt=.2-Z*.015,L=new U(new tn($t,Lt+.06,7),Z%2?p:u);L.rotation.x=Math.PI/2,L.position.z=-Lt/2-.02,at.add(L);const Bt=new U(new tn(.025,.09,4),p);Bt.position.set(0,$t*.85,-Lt*.5),Bt.rotation.x=-.4,at.add(Bt),at.position.z=Z===0?0:-.16,Rt.add(at),Rt=at,et.push(at),$t*=.78}const J=new U(new tn(.085,.24,5),p);J.rotation.x=-Math.PI/2,J.position.z=-.18,Rt.add(J);const ft=yr[l]||n,wt=fn(s>=2?16769162:ft.trim,{metal:.9,rough:.28,emissive:ft.glow,emissiveIntensity:.3}),zt=new U(new He(.18,.03,6,18),wt);zt.position.set(0,1.2,.34),zt.rotation.x=Math.PI/2-.4,d.add(zt);const pt=new U(new kn(.075,0),new Gt({color:ft.trim,emissive:ft.glow,emissiveIntensity:1.3,metalness:.7,roughness:.15,toneMapped:!1}));pt.position.set(0,1.03,.46),d.add(pt);const Ft=new Dh(new Ql({map:Sr(),color:ft.glow,blending:te,transparent:!0,depthWrite:!1,opacity:.6,toneMapped:!1}));Ft.scale.setScalar(.34),Ft.position.copy(pt.position),d.add(Ft);const _e=new U(new He(.52,.01,4,48),new Yt({color:(yr[c]||n).aura,transparent:!0,opacity:.5+s*.1,blending:te,depthWrite:!1,toneMapped:!1}));_e.position.set(0,1.14,-.66),_e.rotation.x=.12,d.add(_e);const Ut=new U(new Vr(.6,.74,40),new Yt({color:M1(i.rarity),transparent:!0,opacity:.34+s*.14,blending:te,side:Ce,depthWrite:!1,toneMapped:!1}));Ut.rotation.x=-Math.PI/2,Ut.position.y=.03,h.add(Ut);let se=null,he=null;if(t.aura!==!1){const at=new Float32Array(210),Lt=new Float32Array(210);for(let Vt=0;Vt<70;Vt++)Lt[Vt*3]=Math.random()*Math.PI*2,Lt[Vt*3+1]=.5+Math.random()*1.5,Lt[Vt*3+2]=.4+Math.random()*.62,at[Vt*3+1]=Math.random()*2;const L=new Se;L.setAttribute("position",new Ve(at,3));const Bt=new no({size:.15+s*.015,map:Sr(),color:n.aura,transparent:!0,depthWrite:!1,blending:te,opacity:.9,sizeAttenuation:!0,toneMapped:!1});se=new Tc(L,Bt),se.frustumCulled=!1,h.add(se),he={arr:at,seeds:Lt,count:70,geo:L}}const ne=new Ie;ne.position.set(0,-.03,.34),w.add(ne);let ie=Math.random()*10,Re=0;const Te={moving:0,hurt:0};function Pe(Z,at={}){var ut;if(ie+=Z,Te.moving+=(((ut=at.moving)!=null?ut:0)-Te.moving)*Math.min(1,Z*8),at.aim!==void 0){let Kt=at.aim-h.rotation.y;for(;Kt>Math.PI;)Kt-=Math.PI*2;for(;Kt<-Math.PI;)Kt+=Math.PI*2;h.rotation.y+=Kt*Math.min(1,Z*12)}at.hurt&&(Te.hurt=Math.min(1,Te.hurt+at.hurt));const Lt=Te.moving,L=at.haste||0,Bt=7+Lt*5+L*6,Vt=.42+Lt*.26+L*.22;z.rotation.z=.36+Math.sin(ie*Bt)*Vt*.45,rt.rotation.z=-.36-Math.sin(ie*Bt)*Vt*.45,z.rotation.y=.2+Math.sin(ie*Bt+.6)*.07,rt.rotation.y=-.2-Math.sin(ie*Bt+.6)*.07,d.position.y=Math.sin(ie*2.1)*.022+Math.abs(Math.sin(ie*9))*.05*Lt,d.rotation.x=-Lt*.09+Math.sin(ie*2.1)*.01,d.rotation.z=Math.sin(ie*4.2)*.018*(.4+Lt),y.forEach((Kt,Pt)=>{Kt.rotation.x=Math.sin(ie*12+(Pt%2?Math.PI:0))*.42*Lt}),et.forEach((Kt,Pt)=>{Kt.rotation.y=Math.sin(ie*3.2-Pt*.55)*(.1+Lt*.08)+(Pt===0?-(at.turnLag||0):0),Kt.rotation.x=Math.sin(ie*2.4-Pt*.4)*.04});let oe=0;if(at.aim!==void 0){for(oe=at.aim-h.rotation.y;oe>Math.PI;)oe-=Math.PI*2;for(;oe<-Math.PI;)oe+=Math.PI*2;oe=Math.max(-.45,Math.min(.45,oe))}if(w.rotation.y+=(oe*.55-w.rotation.y)*Math.min(1,Z*6),w.rotation.x=Math.sin(ie*2.3)*.03,at.attack&&(Re=1),Re>0){Re=Math.max(0,Re-Z*6);const Kt=Math.sin(Re*Math.PI);w.position.z=.64+Kt*.06,k.scale.y=1+Kt*2.2,k.position.y=-.105-Kt*.025}else w.position.z=.64,k.scale.y=1,k.position.y=-.105;if(Te.hurt>0&&(Te.hurt=Math.max(0,Te.hurt-Z*4),u.emissiveIntensity=.06+Te.hurt*1.5,u.emissive.setHex(Te.hurt>.02?16723789:n.vein)),_e.rotation.z+=Z*.5,_e.material.opacity=.26+Math.sin(ie*2)*.09+s*.07,pt.rotation.y+=Z*1.4,Ft.material.opacity=.42+Math.sin(ie*3)*.16,Ut.material.opacity=.22+Math.sin(ie*1.7)*.06+s*.08,Ut.rotation.z+=Z*.25,se){const Kt=he.arr;for(let Pt=0;Pt<he.count;Pt++){const Jt=he.seeds[Pt*3],R=he.seeds[Pt*3+1],E=he.seeds[Pt*3+2],G=.35+Pt%5*.06;let ot=Kt[Pt*3+1]+Z*G;ot>R&&(ot=.05),Kt[Pt*3+1]=ot;const nt=Jt+ie*(.5+Pt%3*.2);Kt[Pt*3]=Math.cos(nt)*(E+.12)*(.6+ot*.35),Kt[Pt*3+2]=Math.sin(nt)*(E+.12)*(.6+ot*.35)}he.geo.attributes.position.needsUpdate=!0,se.material.opacity=.55+Math.sin(ie*2.4)*.15+L*.3}}function Ze(){h.traverse(Z=>{Z.geometry&&Z.geometry.dispose(),Z.material&&(Array.isArray(Z.material)?Z.material:[Z.material]).forEach(Lt=>{Lt.map&&Lt.map.dispose&&Lt.map.dispose(),Lt.dispose()})})}return{group:h,update:Pe,dispose:Ze,mouth:ne,headG:w,bodyG:d,state:Te}}function M1(i){return{common:11122895,rare:4180223,epic:11957247,legendary:16765517}[i]||11122895}function Sr(){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25,"rgba(255,255,255,0.85)"),n.addColorStop(.55,"rgba(255,255,255,0.25)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64);const s=new Fd(t);return s.needsUpdate=!0,s}function y1(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Se;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){const d=i[h];let f=0,u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0;const d=[];for(let f=0;f<i.length;++f){const u=i[f].index;for(let p=0;p<u.count;++p)d.push(u.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(d)}for(const h in r){const d=Ru(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in a){const d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){const u=[];for(let v=0;v<a[h].length;++v)u.push(a[h][v][f]);const p=Ru(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Ru(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new Ve(a,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const d=l/e;for(let f=0,u=h.count;f<u;f++)for(let p=0;p<e;p++){const v=h.getComponent(f,p);o.setComponent(f+d,p,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}function it(i,t){const e=new kt(t),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)s[r*3]=e.r,s[r*3+1]=e.g,s[r*3+2]=e.b;return i.setAttribute("color",new Ve(s,3)),i}function Ae(i,t,e,n=.85){i.computeBoundingBox();const s=i.boundingBox,r=s.min.y,a=Math.max(1e-4,s.max.y-r),o=new kt(t),l=new kt(e),c=new kt,h=i.attributes.position,d=h.count,f=new Float32Array(d*3);for(let u=0;u<d;u++){const p=Math.pow(Math.min(1,Math.max(0,(h.getY(u)-r)/a)),n);c.copy(l).lerp(o,p),f[u*3]=c.r,f[u*3+1]=c.g,f[u*3+2]=c.b}return i.setAttribute("color",new Ve(f,3)),i}function Rn(i){const t=i.map(n=>(n.attributes.normal||n.computeVertexNormals(),n.deleteAttribute("uv"),n.index?n.toNonIndexed():n)),e=y1(t,!1);return e||console.error("[enemies3d] merge failed"),e}function $(i,{pos:t=[0,0,0],rot:e=[0,0,0],scale:n=[1,1,1]}={}){const s=new ge,r=new ns().setFromEuler(new ii(e[0],e[1],e[2]));return s.compose(new F(t[0],t[1],t[2]),r,new F(n[0],n[1],n[2])),i.applyMatrix4(s),i}const Ht=(i,t,e)=>new Ee(i,t,e),Ct=(i,t=10,e=8)=>new re(i,t,e),qt=(i,t,e=5)=>new tn(i,t,e),xn=(i,t,e=4,n=6)=>new On(i,t,e,n),br=(i,t=0)=>new Ws(i,t);function S1(){const i=[],t=new re(.42,14,10);t.applyMatrix4(new ge().makeScale(1,.82,1)),i.push(Ae($(t,{pos:[0,.31,0]}),11141010,2783804));const e=new re(.45,14,6);return e.applyMatrix4(new ge().makeScale(1,.3,1)),i.push(Ae($(e,{pos:[0,.13,0]}),7659644,2056494)),Rn(i)}function b1(){const i=[];i.push(Ae($(Ct(.18,10,8),{pos:[0,.27,0]}),10354566,3116869,1.5));for(let t=0;t<3;t++){const e=t*2.1;i.push(it($(Ct(.045,6,5),{pos:[Math.sin(e)*.09,.21+t*.06,Math.cos(e)*.09]}),15794140))}return Rn(i)}function w1(){const i=[],t=new re(.075,8,6);t.applyMatrix4(new ge().makeScale(1.5,.55,.9)),i.push(it($(t,{pos:[-.15,.45,.32],rot:[.35,0,.3]}),16056304));for(let n=0;n<3;n++){const s=-.6+n*.6;i.push(it($(Ct(.045-n*.006,6,5),{pos:[Math.sin(s)*.31,.2+n*.08,Math.cos(s)*.31]}),15007702))}for(const n of[-1,1])i.push(it($(Ct(.095,8,6),{pos:[n*.145,.35,.345]}),16646141)),i.push(it($(Ct(.058,7,6),{pos:[n*.148,.345,.405]}),397578)),i.push(it($(Ct(.024,5,4),{pos:[n*.122,.382,.442]}),16777215));const e=new re(.055,8,6);e.applyMatrix4(new ge().makeScale(1.3,.42,.32)),i.push(it($(e,{pos:[0,.235,.395]}),997914));for(let n=0;n<4;n++){const s=-1.1+n*.72;i.push(it($(Ct(.07-n*.008,6,5),{pos:[Math.sin(s)*.36,.08,Math.cos(s)*.34]}),5882472))}return Rn(i)}function E1(){const i=[];i.push(Ae($(Ct(.26,10,8),{pos:[0,.5,0],scale:[1,1.12,.86]}),9355861,4023591)),i.push(Ae($(Ct(.17,8,6),{pos:[0,.63,-.12]}),8368711,4023591)),i.push(Ae($(Ct(.24,11,9),{pos:[0,.86,.01],scale:[1,1.02,1]}),11065706,5541935)),i.push(it($(Ht(.3,.055,.14),{pos:[0,.95,.13],rot:[.18,0,0]}),6529082)),i.push(it($(qt(.055,.14,5),{pos:[0,.86,.22],rot:[Math.PI/2.4,0,0]}),10930542));for(const t of[-1,1])i.push(it($(qt(.075,.36,4),{pos:[t*.26,.92,-.01],rot:[0,0,t*1.18]}),8629580)),i.push(it($(qt(.035,.22,4),{pos:[t*.27,.92,.03],rot:[0,0,t*1.18]}),5143086));for(const t of[-1,1])i.push(it($(Ct(.052,7,6),{pos:[t*.095,.9,.2]}),16769357)),i.push(it($(Ct(.026,6,5),{pos:[t*.095,.9,.235]}),2755082)),i.push(it($(qt(.016,.06,4),{pos:[t*.05,.79,.21],rot:[Math.PI,0,0]}),16774880));i.push(it($(Ct(.12,8,6),{pos:[.22,.64,.02],scale:[1,.8,1]}),9067051)),i.push(it($(Ht(.32,.075,.25),{pos:[0,.37,0]}),5913114)),i.push(it($(Ht(.07,.07,.02),{pos:[0,.37,.13]}),16765788)),i.push(it($(Ht(.2,.17,.025),{pos:[0,.27,.13]}),9067051));for(const t of[-1,1])i.push(it($(xn(.055,.19,3,6),{pos:[t*.25,.53,.02],rot:[0,0,t*.42]}),7907398)),i.push(it($(xn(.06,.15,3,6),{pos:[t*.11,.19,0]}),5537839)),i.push(it($(Ct(.06,6,5),{pos:[t*.11,.09,.03],scale:[1.1,.7,1.3]}),4154662));return i.push(it($(Ht(.035,.3,.014),{pos:[.33,.62,.11],rot:[0,0,-.38]}),14345714)),i.push(it($(Ht(.11,.024,.026),{pos:[.27,.48,.11],rot:[0,0,-.38]}),7031338)),i.push(it($(Ht(.03,.09,.03),{pos:[.25,.44,.11],rot:[0,0,-.38]}),4861976)),i.push(it($(Ht(.012,.13,.02),{pos:[.355,.64,.12],rot:[0,0,-.38]}),10483164)),Rn(i)}function A1(){const i=[];i.push(Ae($(Ct(.18,10,8),{pos:[0,.5,0],scale:[1,1.05,.95]}),9593040,3809116)),i.push(Ae($(Ct(.135,9,7),{pos:[0,.66,.02]}),11040992,4860528));for(const t of[-1,1])i.push(it($(qt(.055,.22,4),{pos:[t*.09,.79,-.01],rot:[0,0,t*.24]}),8015028)),i.push(it($(qt(.028,.13,4),{pos:[t*.09,.78,.01],rot:[0,0,t*.24]}),3808082));for(const t of[-1,1])i.push(it($(Ct(.038,6,5),{pos:[t*.058,.67,.115]}),16748480)),i.push(it($(Ct(.018,5,4),{pos:[t*.058,.67,.14]}),3473423)),i.push(it($(qt(.012,.05,4),{pos:[t*.03,.585,.13],rot:[Math.PI,0,0]}),16774376));for(const t of[-1,1]){const e=new Se;e.setAttribute("position",new ee([0,0,0,t*.58,.12,-.06,t*.4,-.16,.06,0,0,0,t*.4,-.16,.06,t*.14,-.3,.05,0,0,0,t*.3,.22,.03,t*.58,.12,-.06],3)),e.computeVertexNormals(),i.push(Ae($(e,{pos:[t*.11,.55,-.01]}),10514144,4924528))}for(const t of[-1,1])i.push(it($(Ct(.035,5,4),{pos:[t*.06,.36,.05]}),4860528));return Rn(i)}function T1(){const i=[];i.push(it($(Ht(.24,.1,.16),{pos:[0,.42,0]}),14209730));for(let n=0;n<3;n++){i.push(it($(Ht(.055,.07,.05),{pos:[0,.47+n*.075,-.03]}),12564646));const s=new He(.135-n*.008,.021,4,10,Math.PI*1.15);i.push(it($(s,{pos:[0,.5+n*.075,.01],rot:[Math.PI/2,0,-Math.PI*.075]}),15130832))}i.push(it($(Ht(.38,.06,.14),{pos:[0,.74,0]}),14472902)),i.push(Ae($(Ct(.17,11,9),{pos:[0,.88,.02],scale:[.92,1,1.04]}),16184038,12433060)),i.push(it($(Ht(.13,.06,.1),{pos:[0,.79,.11]}),14999504));for(const n of[-1,1])i.push(it($(Ct(.05,6,5),{pos:[n*.07,.885,.135]}),1182744)),i.push(it($(Ct(.03,5,4),{pos:[n*.07,.885,.16]}),6742271)),i.push(it($(Ht(.03,.04,.02),{pos:[n*.035,.775,.155]}),16775920));const t=new ke(.185,.19,.06,10);i.push(it($(t,{pos:[0,.945,.01]}),6972536)),i.push(it($(Ht(.05,.12,.04),{pos:[0,.89,.19]}),6051432)),i.push(it($(qt(.045,.1,4),{pos:[0,1,.01]}),8025232));for(const n of[-1,1])i.push(it($(xn(.036,.2,3,5),{pos:[n*.21,.55,.02],rot:[0,0,n*.28]}),14736073)),i.push(it($(xn(.042,.18,3,5),{pos:[n*.11,.22,0]}),14736073)),i.push(it($(Ht(.09,.05,.09),{pos:[n*.11,.09,.02]}),7038037));const e=new ke(.17,.17,.035,10);i.push(it($(e,{pos:[-.31,.55,.1],rot:[Math.PI/2,0,.1]}),7031338)),i.push(it($(Ct(.055,6,5),{pos:[-.31,.55,.135],scale:[1,1,.6]}),10134452)),i.push(it($(Ht(.045,.34,.016),{pos:[.33,.5,.1],rot:[0,0,-.34]}),11121862)),i.push(it($(Ht(.13,.026,.03),{pos:[.28,.37,.1],rot:[0,0,-.34]}),7031338)),i.push(it($(Ht(.03,.08,.03),{pos:[.27,.33,.1],rot:[0,0,-.34]}),4206620)),i.push(it($(Ht(.012,.2,.018),{pos:[.35,.52,.108],rot:[0,0,-.34]}),10478847));for(const n of[-1,1]){const s=new Se;s.setAttribute("position",new ee([0,0,0,n*.16,-.44,-.08,0,-.5,-.02],3)),s.computeVertexNormals(),i.push(it($(s,{pos:[0,.72,-.09]}),3811914))}return Rn(i)}function C1(){const i=[];i.push(Ae($(br(.44,0),{pos:[0,.56,0],scale:[1.05,1.15,.9]}),7766170,3093570)),i.push(Ae($(br(.19,0),{pos:[0,1,.04]}),9081772,3883088));for(const e of[-1,1])i.push(Ae($(Ct(.2,8,6),{pos:[e*.4,.83,0],scale:[1,.9,1]}),9147822,3883088)),i.push(Ae($(new ke(.1,.13,.42,6),{pos:[e*.46,.55,.02],rot:[.08,0,e*.14]}),7897754,3356742)),i.push(Ae($(br(.16,0),{pos:[e*.5,.28,.04],scale:[1.1,.95,1.1]}),8555684,3093570)),i.push(Ae($(Ht(.2,.24,.22),{pos:[e*.17,.14,0]}),7173772,2764346)),i.push(it($(Ct(.045,5,4),{pos:[e*.08,1.01,.17]}),16765788));i.push(it($(Ct(.14,8,6),{pos:[0,.58,.32],scale:[1.1,1,.6]}),16751164)),i.push(it($(Ct(.075,6,5),{pos:[0,.58,.37],scale:[1,.8,.5]}),16769184));const t=[[.02,.62,.33,.03,.26,Math.PI*.06],[-.14,.5,.3,.03,.22,Math.PI*.22],[.17,.46,.28,.028,.2,-Math.PI*.18],[0,.36,.26,.026,.2,Math.PI*.1]];for(const[e,n,s,r,a,o]of t)i.push(it($(Ht(r,a,.03),{pos:[e,n,s],rot:[0,0,o]}),16742958));i.push(it($(Ht(.02,.14,.03),{pos:[.42,.86,.1],rot:[0,0,.5]}),16747054)),i.push(it($(Ht(.02,.12,.03),{pos:[-.44,.82,.08],rot:[0,0,-.4]}),16747054)),i.push(it($(Ct(.09,6,5),{pos:[.18,.92,.16],scale:[1.6,.4,1.2]}),4156218)),i.push(it($(Ct(.07,6,5),{pos:[-.2,.72,.24],scale:[1.3,.4,1]}),3496239));for(let e=0;e<3;e++){const n=e/3*Math.PI*2+.4;i.push(it($(qt(.07,.2,3),{pos:[Math.cos(n)*.55,1.1+Math.sin(e)*.08,Math.sin(n)*.35],rot:[Math.sin(n)*.6,n,Math.cos(n)*.5]}),9081772))}return Rn(i)}function R1(){const i=[];i.push(Ae($(Ct(.2,10,8),{pos:[0,.4,0],scale:[1,1.06,.9]}),16742986,8002584)),i.push(it($(Ct(.11,8,6),{pos:[0,.36,.14],scale:[1,1.1,.6]}),16761962)),i.push(Ae($(Ct(.19,11,9),{pos:[0,.66,.02],scale:[1,.95,1]}),16747100,9053208));for(const t of[-1,1])i.push(it($(qt(.05,.22,5),{pos:[t*.12,.82,-.02],rot:[.3,0,t*.35]}),2759204)),i.push(it($(qt(.04,.14,4),{pos:[t*.19,.66,0],rot:[0,0,t*1.3]}),14178868)),i.push(it($(Ct(.045,7,6),{pos:[t*.075,.68,.16]}),16769357)),i.push(it($(Ct(.022,5,4),{pos:[t*.075,.68,.19]}),2754050)),i.push(it($(qt(.012,.045,4),{pos:[t*.035,.58,.16],rot:[Math.PI,0,0]}),16773858));for(const t of[-1,1]){const e=new Se;e.setAttribute("position",new ee([0,0,0,t*.38,.16,-.04,t*.25,-.07,.04,0,0,0,t*.25,-.07,.04,t*.08,-.15,.03],3)),e.computeVertexNormals(),i.push(Ae($(e,{pos:[t*.14,.5,-.06]}),14178884,6034452))}for(const t of[-1,1])i.push(it($(xn(.035,.16,3,5),{pos:[t*.2,.42,.03],rot:[0,0,t*.5]}),14704700)),i.push(it($(Ct(.05,6,5),{pos:[t*.26,.3,.08]}),11549220)),i.push(it($(xn(.04,.1,3,5),{pos:[t*.09,.12,0]}),9054748));return i.push(it($(Ct(.075,8,6),{pos:[.27,.34,.12]}),16754236)),i.push(it($(Ct(.04,6,5),{pos:[.27,.36,.16]}),16771232)),i.push(it($(qt(.04,.28,4),{pos:[0,.34,-.2],rot:[-1.1,0,0]}),12075564)),Rn(i)}function P1(){const i=[];i.push(Ae($(Ct(.3,10,8),{pos:[0,.62,0],scale:[1.12,1,.86]}),8227418,3095076)),i.push(Ae($(Ct(.22,10,8),{pos:[0,.98,.03],scale:[1,.95,1]}),9740394,3819048)),i.push(it($(Ht(.34,.08,.1),{pos:[0,1.04,.15],rot:[.15,0,0]}),6056506)),i.push(it($(Ht(.26,.1,.16),{pos:[0,.86,.13]}),7305802));for(const t of[-1,1])i.push(it($(qt(.03,.12,4),{pos:[t*.09,.92,.16]}),16774366)),i.push(it($(Ct(.04,6,5),{pos:[t*.08,.99,.18]}),16734780)),i.push(it($(Ct(.018,5,4),{pos:[t*.08,.99,.2]}),1704962)),i.push(it($(qt(.05,.2,4),{pos:[t*.21,1,0],rot:[0,0,t*1.25]}),8227418));i.push(it($(qt(.05,.18,5),{pos:[0,1.2,0]}),1841684));for(const t of[-1,1])i.push(it($(Ct(.13,8,6),{pos:[t*.3,.82,0],scale:[1.1,.8,1]}),9075290)),i.push(it($(xn(.07,.24,3,6),{pos:[t*.34,.62,.02],rot:[0,0,t*.25]}),7305802)),i.push(it($(Ct(.09,6,5),{pos:[t*.38,.4,.05],scale:[1.1,.9,1.1]}),6056506)),i.push(it($(xn(.07,.2,3,6),{pos:[t*.12,.2,0]}),6056506)),i.push(it($(Ct(.07,6,5),{pos:[t*.12,.08,.04],scale:[1.1,.7,1.4]}),3818536));return i.push(it($(Ht(.4,.08,.3),{pos:[0,.42,0]}),4861976)),i.push(it($(Ht(.22,.2,.03),{pos:[0,.32,.15]}),7031338)),i.push(it($(Ht(.05,.66,.05),{pos:[.46,.72,.12],rot:[0,0,-.2]}),7031338)),i.push(it($(Ht(.26,.2,.05),{pos:[.56,1.02,.12],rot:[0,0,-.2]}),12108496)),i.push(it($(Ht(.2,.16,.04),{pos:[.37,1,.12],rot:[0,0,-.2]}),9410985)),Rn(i)}function L1(){const i=[];i.push(Ae($(qt(.24,.62,8),{pos:[0,.46,0],rot:[Math.PI,0,0]}),15268863,4165572)),i.push(it($(Ct(.15,9,7),{pos:[0,.52,0]}),10479871)),i.push(it($(Ct(.08,7,6),{pos:[0,.52,.02]}),16777215)),i.push(Ae($(Ct(.17,10,8),{pos:[0,.74,.01]}),15924735,7321816)),i.push(it($(Ct(.13,8,6),{pos:[0,.72,.06],scale:[1,1.05,.6]}),793648));for(const t of[-1,1])i.push(it($(Ct(.028,6,5),{pos:[t*.05,.74,.14]}),11990271)),i.push(it($(qt(.035,.18,4),{pos:[t*.1,.86,-.01],rot:[.2,0,t*.4]}),14678271)),i.push(it($(qt(.04,.2,4),{pos:[t*.18,.5,.03],rot:[0,0,t*1.4]}),12578559));for(let t=0;t<3;t++){const e=t/3*Math.PI*2;i.push(it($(br(.06,0),{pos:[Math.cos(e)*.26,.42+Math.sin(t*2)*.12,Math.sin(e)*.26]}),14219519))}return Rn(i)}function I1(){const i=[];i.push(Ae($(Ct(.26,10,8),{pos:[0,.44,0],scale:[1,.9,1.1]}),10130608,3025476)),i.push(Ae($(Ct(.18,10,8),{pos:[0,.66,.12]}),11248834,3485772)),i.push(it($(qt(.05,.16,4),{pos:[0,.64,.28],rot:[Math.PI/2.2,0,0]}),7301256));for(const t of[-1,1])i.push(it($(qt(.05,.24,4),{pos:[t*.1,.8,.04],rot:[-.2,0,t*.5]}),8024978)),i.push(it($(Ht(.12,.05,.08),{pos:[t*.07,.72,.24],rot:[0,0,t*-.2]}),7301256)),i.push(it($(Ct(.035,6,5),{pos:[t*.06,.69,.25]}),16756813)),i.push(it($(qt(.012,.05,4),{pos:[t*.035,.6,.24],rot:[Math.PI,0,0]}),16773858)),i.push(it($(xn(.05,.2,3,5),{pos:[t*.17,.24,.1]}),8682908)),i.push(it($(Ct(.06,6,5),{pos:[t*.18,.1,.16],scale:[1,.7,1.3]}),6051444));for(const t of[-1,1]){const e=new Se;e.setAttribute("position",new ee([0,0,0,t*.58,.22,-.08,t*.42,-.12,.04,0,0,0,t*.42,-.12,.04,t*.2,-.28,.02,0,0,0,t*.3,.26,-.02,t*.58,.22,-.08],3)),e.computeVertexNormals(),i.push(Ae($(e,{pos:[t*.18,.55,-.08]}),10130608,3485772))}return i.push(it($(qt(.05,.4,4),{pos:[0,.34,-.28],rot:[-1.2,0,0]}),7301256)),Rn(i)}function D1(){const i=[];i.push(Ae($(Ht(.34,.34,.24),{pos:[0,.66,0]}),11844560,4870246)),i.push(it($(Ht(.38,.08,.26),{pos:[0,.5,0]}),5594226)),i.push(it($(Ht(.2,.12,.03),{pos:[0,.7,.13]}),16765788)),i.push(Ae($(Ct(.17,10,8),{pos:[0,.96,.01],scale:[1,1.05,1]}),13160418,4870246)),i.push(it($(Ht(.26,.05,.08),{pos:[0,.94,.13]}),1316382)),i.push(it($(Ht(.2,.018,.02),{pos:[0,.95,.17]}),16738890)),i.push(it($(Ht(.05,.2,.05),{pos:[0,1.06,0],rot:[0,0,0]}),14178876));for(const s of[-1,1])i.push(Ae($(Ct(.11,8,6),{pos:[s*.24,.82,0],scale:[1.1,.8,1]}),13160418,4870246)),i.push(it($(xn(.055,.2,3,6),{pos:[s*.26,.62,.02]}),9410221)),i.push(it($(Ht(.1,.09,.11),{pos:[s*.27,.46,.03]}),5594226)),i.push(it($(Ht(.14,.3,.16),{pos:[s*.1,.22,0]}),9410221)),i.push(it($(Ht(.15,.09,.22),{pos:[s*.1,.06,.03]}),5594226));i.push(it($(Ht(.06,.42,.3),{pos:[-.38,.55,.06]}),4151946)),i.push(it($(Ht(.02,.3,.2),{pos:[-.42,.55,.06]}),16765788)),i.push(it($(Ht(.05,.5,.05),{pos:[.4,.62,.12],rot:[0,0,-.12]}),5916208)),i.push(it($(br(.14,0),{pos:[.42,.94,.12]}),9410221));for(let s=0;s<4;s++){const r=s/4*Math.PI*2;i.push(it($(qt(.04,.12,4),{pos:[.42+Math.cos(r)*.13,.94+Math.sin(r)*.13,.12],rot:[0,0,-r]}),7041672))}return Rn(i)}function N1(i){const t=new ue,e=new Gt({color:16756838,emissive:16738834,emissiveIntensity:2.1,roughness:.35,metalness:.1,toneMapped:!1}),n=new Gt({color:2892856,roughness:.7,metalness:.3,flatShading:!0}),s=new Gt({color:7038072,roughness:.8,metalness:.15,flatShading:!0,emissive:1378836,emissiveIntensity:1}),r=new Gt({color:5985648,roughness:.42,metalness:.6,flatShading:!0}),a=new Gt({color:16765788,roughness:.22,metalness:.95});if(i==="goblin-king"){const o=new Gt({color:9091151,roughness:.62,metalness:.05,flatShading:!0}),l=new Gt({color:7313982,roughness:.66,flatShading:!0}),c=new U(new re(.7,14,10),o);c.scale.set(1,1.2,.9),c.position.y=1.2,t.add(c);const h=new U(new re(.45,12,9),new Gt({color:11061610,roughness:.7,flatShading:!0}));h.scale.set(1,1.05,.55),h.position.set(0,1.05,.42),t.add(h);const d=new U(new re(.5,14,10),new Gt({color:10406236,roughness:.58,flatShading:!0}));d.position.y=2,t.add(d);const f=new U(new re(.34,10,8),l);f.scale.set(1.1,.7,.9),f.position.set(0,1.74,.16),t.add(f);for(const S of[-1,1]){const _=new U(qt(.16,.75,4),new Gt({color:8366410,flatShading:!0}));_.position.set(S*.55,2.08,-.02),_.rotation.z=S*1.05,_.rotation.x=-.2,t.add(_);const y=new U(new re(.095,8,6),e);y.position.set(S*.2,2.06,.4),t.add(y);const b=new U(new Ee(.26,.07,.1),l);b.position.set(S*.2,2.18,.36),b.rotation.z=S*-.22,t.add(b);const M=new U(qt(.055,.24,4),new Gt({color:16774368,roughness:.4,flatShading:!0}));M.position.set(S*.14,1.66,.44),M.rotation.x=Math.PI,t.add(M);const w=new U(new re(.3,10,8),r);w.scale.set(1.1,.7,1.1),w.position.set(S*.72,1.62,0),t.add(w);const C=new U(qt(.09,.34,4),s);C.position.set(S*.82,1.85,0),C.rotation.z=S*.35,t.add(C);const T=new U(new On(.17,.55,4,6),o);T.position.set(S*.78,1.14,.05),T.rotation.z=S*.18,t.add(T);const I=new U(new On(.2,.4,4,6),l);I.position.set(S*.28,.42,0),t.add(I)}const u=new U(new ke(.42,.44,.14,12,1,!0),a);u.position.y=2.42,t.add(u);for(let S=0;S<8;S++){const _=S/8*Math.PI*2,y=new U(qt(.075,.36,4),a);if(y.position.set(Math.cos(_)*.4,2.6,Math.sin(_)*.4),t.add(y),S%2===0){const b=new U(new re(.045,6,5),new Gt({color:16731540,emissive:13638238,emissiveIntensity:1.6,toneMapped:!1}));b.position.set(Math.cos(_)*.43,2.44,Math.sin(_)*.43),t.add(b)}}const p=new ue;p.position.set(.82,1.55,.05),t.add(p);const v=new U(new ke(.1,.17,1.6,6),new Gt({color:7031338,roughness:.8,flatShading:!0}));v.position.set(.23,-.33,.05),v.rotation.z=.55,p.add(v);const m=new U(new io(.28,0),s);m.position.set(.6,.23,.05),p.add(m);for(let S=0;S<5;S++){const _=S/5*Math.PI*2,y=new U(qt(.06,.2,4),r);y.position.set(.6+Math.cos(_)*.22,.23+Math.sin(_)*.22,.05),y.rotation.z=-_,p.add(y)}const g=new U(new pn(1.25,1.5,1,3),new Gt({color:4857658,roughness:.9,side:Ce,flatShading:!0}));g.position.set(0,1.15,-.42),g.rotation.x=.1,t.add(g);const x=new U(new He(.95,.055,6,28),new Yt({color:16756813,transparent:!0,opacity:.55,blending:te,depthWrite:!1,toneMapped:!1}));x.rotation.x=Math.PI/2,x.position.y=.1,t.add(x),t.userData.parts={clubArm:p,headClub:m,aura:x,head:d,body:c}}else if(i==="bone-knight"){const o=new U(new Ee(.95,1,.62),n);o.position.y=1.5,t.add(o);const l=new U(new Ee(.7,.5,.2),r);l.position.set(0,1.62,.32),t.add(l);for(let g=0;g<3;g++){const x=new U(new Ee(.32-g*.06,.05,.03),new Gt({color:6742271,emissive:3394815,emissiveIntensity:1.8,toneMapped:!1}));x.position.set(0,1.78-g*.14,.43),t.add(x)}const c=new U(new re(.42,14,10),new Gt({color:16184038,roughness:.45,flatShading:!0}));c.position.y=2.3,t.add(c);const h=new U(new Ee(.34,.16,.3),new Gt({color:14999504,roughness:.5,flatShading:!0}));h.position.set(0,2,.16),t.add(h);for(const g of[-1,1]){const x=new U(new re(.1,8,6),new Gt({color:10483199,emissive:3394815,emissiveIntensity:2.4,toneMapped:!1}));x.position.set(g*.16,2.34,.34),t.add(x);const S=new U(new re(.145,8,6),new Gt({color:656914,roughness:.9}));S.position.set(g*.16,2.34,.3),t.add(S);const _=new U(qt(.1,.6,5),n);_.position.set(g*.33,2.6,-.02),_.rotation.z=g*.55,t.add(_);const y=new U(new re(.26,10,8),r);y.scale.set(1,.8,1.1),y.position.set(g*.66,1.92,0),t.add(y);const b=new U(new On(.12,.5,4,6),n);b.position.set(g*.7,1.5,0),t.add(b);const M=new U(new On(.15,.5,4,6),n);M.position.set(g*.24,.6,0),t.add(M);const w=new U(new Ee(.3,.16,.45),r);w.position.set(g*.24,.2,.06),t.add(w)}const d=new ue;d.position.set(.68,1.62,.08),t.add(d);const f=new U(new Ee(.16,1.9,.07),new Gt({color:13161704,metalness:.9,roughness:.18}));f.position.set(.2,-.12,.1),f.rotation.z=-.22,d.add(f);const u=new U(new Ee(.03,1.8,.02),new Gt({color:10478847,emissive:3394815,emissiveIntensity:1.2,toneMapped:!1}));u.position.set(.26,-.12,.14),u.rotation.z=-.22,d.add(u);const p=new U(new Ee(.55,.1,.14),r);p.position.set(.02,-1,.06),p.rotation.z=-.22,d.add(p);const v=new U(new He(.85,.05,6,28),new Yt({color:6742271,transparent:!0,opacity:.6,blending:te,depthWrite:!1,toneMapped:!1}));v.rotation.x=Math.PI/2,v.position.y=.9,t.add(v);const m=new U(new pn(1.45,1.7,1,3),new Gt({color:1911622,roughness:.95,side:Ce,flatShading:!0}));m.position.set(0,1.3,-.44),m.rotation.x=.1,t.add(m),t.userData.parts={aura:v,blade:f,swordArm:d,skull:c}}else if(i==="storm-wyvern"){const o=new Gt({color:5982854,roughness:.55,metalness:.25,flatShading:!0}),l=new Gt({color:3549784,roughness:.7,flatShading:!0}),c=new Gt({color:12574975,emissive:8019199,emissiveIntensity:2.2,toneMapped:!1}),h=new U(new re(.62,12,10),o);h.scale.set(.9,.85,1.7),h.position.y=1.7,t.add(h);for(let _=0;_<3;_++){const y=new U(new re(.42-_*.08,10,8),o);y.position.set(0,1.72+_*.12,.7+_*.34),t.add(y)}const d=new ue;d.position.set(0,2.15,1.75),t.add(d);const f=new U(new re(.4,12,10),o);f.scale.set(.95,.85,1.25),d.add(f);const u=new U(new Ee(.34,.24,.5),l);u.position.set(0,-.06,.42),d.add(u);for(const _ of[-1,1]){const y=new U(qt(.1,.8,5),l);y.position.set(_*.26,.22,-.18),y.rotation.set(-.9,0,_*.4),d.add(y);const b=new U(new re(.075,7,6),c);b.position.set(_*.22,.08,.34),d.add(b);const M=new U(qt(.035,.16,4),new Gt({color:16774374,flatShading:!0}));M.position.set(_*.13,-.2,.56),M.rotation.x=Math.PI,d.add(M)}const p=_=>{const y=new ue;y.position.set(_*.5,1.95,.2),t.add(y);const b=new U(new ke(.05,.07,1.5,4),l);b.rotation.z=_*Math.PI*.42,b.position.set(_*.62,.1,0),y.add(b);const M=new Se;M.setAttribute("position",new ee([0,0,0,_*1.35,.35,-.2,_*1,-.35,.15,0,0,0,_*1,-.35,.15,_*.55,-.55,.1,0,0,0,_*.55,-.55,.1,_*.2,-.3,.05],3)),M.computeVertexNormals();const w=new U(M,new Gt({color:6969504,roughness:.6,side:Ce,flatShading:!0,transparent:!0,opacity:.92}));y.add(w);const C=new U(qt(.06,.24,4),c);return C.position.set(_*1.36,.4,-.2),C.rotation.z=_*-.5,y.add(C),y},v=p(-1),m=p(1),g=new ue;g.position.set(0,1.6,-1),t.add(g);for(let _=0;_<4;_++){const y=new U(new tn(.2-_*.035,.55,5),o);y.position.set(0,-_*.06,-_*.42),y.rotation.x=Math.PI/2,g.add(y)}const x=new U(qt(.11,.5,4),c);x.position.set(0,0,-1.75),x.rotation.x=-Math.PI/2,g.add(x);for(let _=0;_<3;_++){const y=new U(qt(.07,.3,4),c);y.position.set(0,2.25-_*.05,.5-_*.4),y.rotation.x=-.3,t.add(y)}const S=new U(new He(1.15,.05,6,30),new Yt({color:11570431,transparent:!0,opacity:.55,blending:te,depthWrite:!1,toneMapped:!1}));S.rotation.x=Math.PI/2,S.position.y=.4,t.add(S),t.userData.parts={wingL:v,wingR:m,tail:g,head:d,aura:S}}else if(i==="frost-lich"){const o=new Gt({color:2375786,roughness:.75,metalness:.1,flatShading:!0}),l=new Gt({color:1319480,roughness:.85,flatShading:!0}),c=new Gt({color:10478847,emissive:3119824,emissiveIntensity:1.4,roughness:.2,metalness:.3,toneMapped:!1}),h=new U(new tn(.95,1.7,9),o);h.position.y=.85,t.add(h);const d=new U(new ke(.98,1.05,.16,9),l);d.position.y=.08,t.add(d);const f=new U(new Ee(1.05,.12,.16),c);f.position.set(0,1.2,.42),t.add(f);const u=new U(new re(.42,12,8),l);u.scale.set(1.35,.5,.9),u.position.y=1.55,t.add(u);const p=new U(new tn(.4,.7,8),o);p.position.y=2,t.add(p);const v=new U(new re(.24,12,9),new Gt({color:15793151,roughness:.35,flatShading:!0}));v.position.set(0,1.93,.16),t.add(v);const m=new U(new Ee(.2,.1,.14),new Gt({color:13166836,flatShading:!0}));m.position.set(0,1.79,.24),t.add(m);for(const w of[-1,1]){const C=new U(new re(.06,7,6),c);C.position.set(w*.09,1.95,.33),t.add(C);const T=new U(qt(.035,.22,4),c);T.position.set(w*.3,2.3,0),T.rotation.z=w*.5,t.add(T);const I=new U(new On(.11,.5,4,6),o);I.position.set(w*.42,1.28,.05),I.rotation.z=w*.3,t.add(I);const k=new U(new re(.1,7,6),new Gt({color:14677247,flatShading:!0}));k.position.set(w*.5,.98,.16),t.add(k)}const g=new ue;g.position.set(.52,1.5,.1),t.add(g);const x=new U(new ke(.045,.055,2.1,6),l);x.position.set(.12,-.5,.1),x.rotation.z=-.14,g.add(x);const S=new U(new kn(.26,0),c);S.position.set(.28,.6,.12),g.add(S);const _=new U(new kn(.12,0),new Yt({color:16777215,toneMapped:!1}));_.position.set(.28,.6,.12),g.add(_);const y=[];for(let w=0;w<5;w++){const C=w/5*Math.PI*2,T=new U(new kn(.16,0),c);T.position.set(Math.cos(C)*1.05,1.4+Math.sin(w*2)*.35,Math.sin(C)*1.05),t.add(T),y.push(T)}const b=new U(new He(1.25,.05,6,32),new Yt({color:9430783,transparent:!0,opacity:.5,blending:te,depthWrite:!1,toneMapped:!1}));b.rotation.x=Math.PI/2,b.position.y=.1,t.add(b);const M=new U(new bn(1.6,24),new Yt({color:5224152,transparent:!0,opacity:.18,blending:te,depthWrite:!1,toneMapped:!1}));M.rotation.x=-Math.PI/2,M.position.y=.05,t.add(M),t.userData.parts={staffArm:g,crown:S,crownCore:_,shards:y,aura:b,pool:M}}else if(i==="abyss-hydra"){const o=new Gt({color:2062952,roughness:.58,metalness:.15,flatShading:!0}),l=new Gt({color:1002048,roughness:.74,flatShading:!0}),c=new Gt({color:8191968,emissive:1755290,emissiveIntensity:2.4,toneMapped:!1}),h=new U(Ct(.9,14,11),o);h.scale.set(1.08,.66,1.24),h.position.y=.8,t.add(h);const d=new U(Ct(.72,12,9),new Gt({color:3582096,roughness:.7,flatShading:!0}));d.scale.set(1.1,.6,.8),d.position.set(0,.6,.5),t.add(d);const f=(_,y,b)=>{const M=new ue;M.position.set(_*b,.95,-.05),t.add(M);const w=new U(new ke(.2,.32,1.75,7),o);w.position.set(_*.26,.78,.06),w.rotation.z=-_*.52,M.add(w);for(let B=0;B<3;B++){const P=new U(qt(.09,.3,4),l);P.position.set(_*(.1+B*.06),.35+B*.34,-.06),P.rotation.x=-.35,M.add(P)}const C=new ue;C.position.set(_*.66,1.6+y,.18),M.add(C);const T=new U(Ct(.34,12,9),o);T.scale.set(.92,.88,1.3),C.add(T);const I=new U(Ht(.32,.2,.5),l);I.position.set(0,-.06,.4),C.add(I);const k=new U(Ht(.24,.1,.4),new Gt({color:14221298,roughness:.45,flatShading:!0}));k.position.set(0,-.2,.36),C.add(k);for(const B of[-1,1]){const P=new U(Ct(.075,7,6),c);P.position.set(B*.18,.1,.26),C.add(P);const X=new U(qt(.075,.42,5),l);X.position.set(B*.22,.3,-.16),X.rotation.set(-.9,0,B*.35),C.add(X)}for(let B=-1;B<=1;B++){const P=new U(qt(.06,.42,4),c);P.position.set(B*.2,.2,-.24),P.rotation.set(-.55,0,B*.4),C.add(P)}return M},u=f(-1,.02,.78),p=f(1,.02,.78),v=f(0,.5,0);for(let _=0;_<5;_++){const y=new U(qt(.13,.5-_*.04,4),c);y.position.set(0,1.42-_*.04,.3-_*.42),y.rotation.x=-.3,t.add(y)}const m=new ue;m.position.set(0,.8,-1.05),t.add(m);for(let _=0;_<4;_++){const y=new U(qt(.22-_*.04,.62,5),o);y.position.set(0,-.02-_*.05,-_*.44),y.rotation.x=-Math.PI/2.3,m.add(y)}const g=[];for(let _=0;_<6;_++){const y=_/6*Math.PI*2,b=new U(new ke(.08,.16,1,5),l);b.position.set(Math.cos(y)*.95,.38,Math.sin(y)*.95),b.rotation.z=Math.cos(y)*.6,b.rotation.x=Math.sin(y)*.6,t.add(b),g.push(b)}const x=new U(new He(1.35,.07,6,30),new Yt({color:5232800,transparent:!0,opacity:.6,blending:te,depthWrite:!1,toneMapped:!1}));x.rotation.x=Math.PI/2,x.position.y=.08,t.add(x);const S=new U(new bn(2,24),new Yt({color:3123343,transparent:!0,opacity:.2,blending:te,depthWrite:!1,toneMapped:!1}));S.rotation.x=-Math.PI/2,S.position.y=.05,t.add(S),t.userData.parts={neckL:u,neckR:p,neckC:v,tail:m,tentacles:g,aura:x,pool:S}}else if(i==="dune-scorpion"){const o=new Gt({color:13669701,roughness:.5,metalness:.3,flatShading:!0}),l=new Gt({color:9067042,roughness:.68,flatShading:!0}),c=new Gt({color:16773280,emissive:13666842,emissiveIntensity:2.2,toneMapped:!1}),h=new U(Ct(.85,14,10),o);h.scale.set(1.3,.6,1.4),h.position.y=.8,t.add(h);for(let y=0;y<3;y++){const b=new U(Ht(1.25-y*.2,.18,.46),l);b.position.set(0,1.12+y*.03,.4-y*.36),b.rotation.x=.12,t.add(b)}const d=new U(Ht(.16,.1,1.5),c);d.position.set(0,1.18,-.1),t.add(d);for(const y of[-1,1]){const b=new U(Ct(.085,7,6),c);b.position.set(y*.24,.96,.8),t.add(b)}const f=y=>{const b=new ue;b.position.set(y*.78,.85,.5),t.add(b);const M=new U(xn(.15,.62,3,6),o);M.position.set(y*.38,.02,.28),M.rotation.z=y*1,b.add(M);const w=new ue;w.position.set(y*.74,-.02,.62),b.add(w);const C=new U(Ct(.34,10,8),l);C.scale.set(1.2,.7,1.2),w.add(C);for(const T of[-1,1]){const I=new U(qt(.11,.62,4),o);I.position.set(T*.2,.06,.38),I.rotation.set(Math.PI/2.1,0,T*.3),w.add(I);const k=new U(qt(.05,.2,4),c);k.position.set(T*.24,.06,.66),k.rotation.set(Math.PI/2.1,0,T*.3),w.add(k)}return b},u=f(-1),p=f(1),v=new ue;v.position.set(0,.98,-.85),t.add(v);let m=0,g=0;for(let y=0;y<6;y++){const b=new U(Ct(.3-y*.03,9,7),y%2?l:o);m+=.34-y*.03,g-=.14-y*.02,b.position.set(0,m,g),v.add(b)}const x=new U(qt(.2,.8,5),c);x.position.set(0,1.92,-.5),x.rotation.x=Math.PI*.66,v.add(x);for(const y of[-1,1])for(let b=0;b<3;b++){const M=new U(xn(.08,.7,3,5),l);M.position.set(y*.85,.5,.55-b*.5),M.rotation.z=y*1,M.rotation.x=-.2+b*.18,t.add(M)}const S=new U(new He(1.3,.06,6,28),new Yt({color:16761962,transparent:!0,opacity:.55,blending:te,depthWrite:!1,toneMapped:!1}));S.rotation.x=Math.PI/2,S.position.y=.07,t.add(S);const _=new U(new bn(1.9,24),new Yt({color:14198880,transparent:!0,opacity:.22,blending:te,depthWrite:!1,toneMapped:!1}));_.rotation.x=-Math.PI/2,_.position.y=.05,t.add(_),t.userData.parts={clawL:u,clawR:p,tail:v,aura:S,pool:_}}else if(i==="thunder-griffin"){const o=new Gt({color:9076656,roughness:.6,metalness:.15,flatShading:!0}),l=new Gt({color:5918848,roughness:.72,flatShading:!0}),c=new Gt({color:14209264,roughness:.45,flatShading:!0,side:Ce}),h=new Gt({color:14216447,emissive:6986495,emissiveIntensity:2.3,toneMapped:!1}),d=new U(Ct(.86,14,10),o);d.scale.set(1,.9,1.45),d.position.y=1.45,t.add(d);const f=new U(Ct(.5,12,9),c);f.scale.set(1,.85,.7),f.position.set(0,1.35,.65),t.add(f);const u=new ue;u.position.set(0,2.15,1),t.add(u);const p=new U(Ct(.36,12,9),c);p.scale.set(.95,.95,1.1),u.add(p);const v=new U(qt(.15,.44,5),new Gt({color:16762957,roughness:.35,metalness:.4,flatShading:!0}));v.position.set(0,-.05,.5),v.rotation.x=Math.PI/2,u.add(v);for(const y of[-1,1]){const b=new U(Ct(.07,7,6),h);b.position.set(y*.17,.1,.28),u.add(b);const M=new U(qt(.07,.42,4),h);M.position.set(y*.2,.32,-.08),M.rotation.z=-y*.5,u.add(M)}const m=y=>{const b=new ue;b.position.set(y*.5,1.9,.2),t.add(b);const M=new U(new ke(.06,.09,1.5,4),l);M.position.set(y*.72,.1,.08),M.rotation.z=y*1.45,b.add(M);const w=new Se;w.setAttribute("position",new ee([0,0,0,y*1.5,.16,.28,y*1.15,-.02,.95,0,0,0,y*1.15,-.02,.95,y*.6,-.02,1,0,0,0,y*.6,-.02,1,y*.18,0,.55],3)),w.computeVertexNormals(),b.add(new U(w,c));for(let C=0;C<4;C++){const T=new U(qt(.05,.4,4),C===0?h:c);T.position.set(y*(1.28-C*.3),.06,.55+C*.16),T.rotation.set(Math.PI/2.1,0,y*-.5),b.add(T)}return b},g=m(-1),x=m(1);for(const y of[-1,1]){const b=new U(xn(.11,.5,3,6),c);b.position.set(y*.38,.72,.85),t.add(b);for(let w=0;w<3;w++){const C=new U(qt(.04,.2,4),new Gt({color:3024704,flatShading:!0}));C.position.set(y*.38+(w-1)*.11,.42,1.02),C.rotation.x=Math.PI,t.add(C)}const M=new U(xn(.14,.55,3,6),l);M.position.set(y*.42,.7,-.55),t.add(M)}const S=new ue;S.position.set(0,1.55,-1.2),t.add(S);for(let y=0;y<5;y++){const b=new U(qt(.09,.7,4),h);b.position.set((y-2)*.12,-.1-Math.abs(y-2)*.05,-.3),b.rotation.x=-Math.PI/2.4,b.rotation.z=(y-2)*.12,S.add(b)}const _=new U(new He(1.15,.06,6,30),new Yt({color:10930431,transparent:!0,opacity:.55,blending:te,depthWrite:!1,toneMapped:!1}));_.rotation.x=Math.PI/2,_.position.y=.08,t.add(_),t.userData.parts={wingL:g,wingR:x,head:u,tail:S,aura:_}}else if(i==="iron-titan"){const o=new Gt({color:6976648,roughness:.35,metalness:.85,flatShading:!0}),l=new Gt({color:3817552,roughness:.5,metalness:.7,flatShading:!0}),c=new Gt({color:16756813,emissive:16730650,emissiveIntensity:2.2,toneMapped:!1}),h=new U(Ht(1.35,1.3,.95),o);h.position.y=1.9,t.add(h);const d=new U(Ht(.9,.7,.14),l);d.position.set(0,1.98,.52),t.add(d);const f=new U(Ct(.22,10,8),c);f.position.set(0,1.95,.6),t.add(f);const u=new U(new He(.36,.06,6,20),l);u.position.set(0,1.95,.6),t.add(u);const p=new U(Ht(.62,.5,.58),o);p.position.y=2.86,t.add(p);const v=new U(Ht(.46,.1,.06),c);v.position.set(0,2.9,.31),t.add(v);const m=new U(Ht(.1,.46,.5),l);m.position.set(0,3.2,-.05),t.add(m);const g=b=>{const M=new ue;M.position.set(b*.95,2.28,.02),t.add(M);const w=new U(Ht(.5,.5,.66),l);w.position.set(b*.08,.02,0),M.add(w);const C=new U(Ht(.26,.66,.3),o);C.position.set(b*.14,-.5,.06),M.add(C);const T=new U(new ke(.13,.16,.9,8),l);T.position.set(b*.14,-.95,.34),T.rotation.x=Math.PI/2,M.add(T);const I=new U(new He(.1,.035,5,12),c);return I.position.set(b*.14,-.95,.8),M.add(I),M},x=g(-1),S=g(1);for(const b of[-1,1]){const M=new U(Ht(.4,.4,.5),l);M.position.set(b*.4,1.2,0),t.add(M);const w=new U(Ht(.44,1,.52),o);w.position.set(b*.4,.62,0),t.add(w);const C=new U(Ht(.52,.2,.72),l);C.position.set(b*.4,.1,.06),t.add(C)}const _=new U(new He(1.5,.07,6,30),new Yt({color:16738876,transparent:!0,opacity:.6,blending:te,depthWrite:!1,toneMapped:!1}));_.rotation.x=Math.PI/2,_.position.y=.1,t.add(_);const y=new U(new bn(2,24),new Yt({color:16734762,transparent:!0,opacity:.16,blending:te,depthWrite:!1,toneMapped:!1}));y.rotation.x=-Math.PI/2,y.position.y=.05,t.add(y),t.userData.parts={armL:x,armR:S,head:p,core:f,ring:_,pool:y}}else if(i==="void-dragon"){const o=new Gt({color:3810392,roughness:.5,metalness:.35,flatShading:!0}),l=new Gt({color:1970740,roughness:.7,flatShading:!0}),c=new Gt({color:13667583,emissive:9054975,emissiveIntensity:2.4,toneMapped:!1}),h=new U(Ct(.9,14,11),o);h.scale.set(1,.88,1.7),h.position.y=1.75,t.add(h);const d=new U(new ke(.3,.44,1.1,7),o);d.position.set(0,2.25,1),d.rotation.x=-.6,t.add(d);const f=new ue;f.position.set(0,2.62,1.55),t.add(f);const u=new U(Ct(.34,12,9),o);u.scale.set(1,.9,1.35),f.add(u);const p=new U(Ht(.3,.2,.5),l);p.position.set(0,-.04,.4),f.add(p);for(const C of[-1,1]){const T=new U(qt(.09,.7,5),l);T.position.set(C*.22,.3,-.1),T.rotation.set(-.8,0,C*.35),f.add(T);const I=new U(Ct(.07,7,6),c);I.position.set(C*.18,.08,.3),f.add(I)}const v=C=>{const T=new ue;T.position.set(C*.45,1.98,.2),t.add(T);const I=new U(new ke(.07,.1,1.75,4),l);I.position.set(C*.82,.12,.02),I.rotation.z=C*1.45,T.add(I);const k=new Se;k.setAttribute("position",new ee([0,0,0,C*1.75,.2,.3,C*1.35,-.02,1.1,0,0,0,C*1.35,-.02,1.1,C*.72,-.02,1.2,0,0,0,C*.72,-.02,1.2,C*.22,0,.65],3)),k.computeVertexNormals(),T.add(new U(k,new Gt({color:6961824,roughness:.55,side:Ce,flatShading:!0,transparent:!0,opacity:.95,emissive:2755140,emissiveIntensity:.8})));for(let B=0;B<3;B++){const P=new U(qt(.06,.5,4),c);P.position.set(C*(1.6-B*.42),.12,.35+B*.3),P.rotation.set(Math.PI/2.1,0,C*-.5),T.add(P)}return T},m=v(-1),g=v(1),x=new ue;x.position.set(0,1.55,-1.35),t.add(x);for(let C=0;C<5;C++){const T=new U(Ct(.24-C*.035,8,6),o);T.position.set(0,-C*.06,-C*.42),x.add(T)}const S=new U(new kn(.18,0),c);S.position.set(0,-.32,-2.25),x.add(S);const _=new U(Ct(.3,12,9),new Gt({color:656406,roughness:.3,metalness:.6}));_.position.set(0,1.85,.72),t.add(_);const y=new U(new He(.4,.04,6,24),c);y.position.set(0,1.85,.72),t.add(y);const b=[];for(let C=0;C<5;C++){const T=C/5*Math.PI*2,I=new U(new kn(.14,0),c);I.position.set(Math.cos(T)*1.2,1.6+Math.sin(C*2)*.4,Math.sin(T)*1.2),t.add(I),b.push(I)}const M=new U(new He(1.35,.06,6,32),new Yt({color:13134847,transparent:!0,opacity:.55,blending:te,depthWrite:!1,toneMapped:!1}));M.rotation.x=Math.PI/2,M.position.y=.08,t.add(M);const w=new U(new bn(1.9,24),new Yt({color:9054975,transparent:!0,opacity:.2,blending:te,depthWrite:!1,toneMapped:!1}));w.rotation.x=-Math.PI/2,w.position.y=.05,t.add(w),t.userData.parts={wingL:m,wingR:g,head:f,tail:x,core:y,shards:b,aura:M,pool:w}}else{const o=new U(new Ws(1.1,1),s);o.position.y=1.5,t.add(o);const l=new U(new re(.42,10,8),e);l.position.set(0,1.95,.7),t.add(l);const c=new U(new re(.2,8,6),new Yt({color:16773312,toneMapped:!1}));c.position.set(0,1.98,.85),t.add(c);for(let m=0;m<3;m++){const g=m/3*Math.PI*2+.5,x=new U(new Ee(.07,.06,.6),new Yt({color:16752704,toneMapped:!1}));x.position.set(Math.cos(g)*.45,2.25,Math.sin(g)*.35+.15),x.rotation.y=g,t.add(x)}const h=[];for(let m=0;m<9;m++){const g=m/9*Math.PI*2,x=new U(new tn(.19,.8,4),s);x.position.set(Math.cos(g)*1,1.5+Math.sin(m*2)*.45,Math.sin(g)*1),x.rotation.set(Math.sin(g)*.6,g,Math.cos(g)*.6),t.add(x),h.push(x)}const d=m=>{const g=new ue;g.position.set(m*1.3,1.62,.05),t.add(g);const x=new U(new ke(.26,.3,.75,6),s);x.position.set(0,-.3,.06),g.add(x);const S=new U(new Ee(.78,.68,.78),s);S.position.set(0,-.7,.2),g.add(S);const _=new U(new re(.12,6,5),e);_.position.set(0,-.45,.56),g.add(_);const y=new U(new Ee(.05,.4,.05),new Yt({color:16752704,toneMapped:!1}));return y.position.set(0,-.5,.62),y.rotation.z=m*.3,g.add(y),g},f=d(-1),u=d(1);for(const m of[-1,1]){const g=new U(new re(.12,6,5),e);g.position.set(m*.34,2.1,.8),t.add(g)}const p=new U(new He(1.45,.07,6,32),new Yt({color:16738846,transparent:!0,opacity:.6,blending:te,depthWrite:!1,toneMapped:!1}));p.rotation.x=Math.PI/2,p.position.y=.12,t.add(p);const v=new U(new bn(1.9,24),new Yt({color:16734738,transparent:!0,opacity:.2,blending:te,depthWrite:!1,toneMapped:!1}));v.rotation.x=-Math.PI/2,v.position.y=.06,t.add(v),t.userData.parts={shards:h,heart:l,ring:p,pool:v,armL:f,armR:u}}return t}const Vi={slime:{name:"슬라임",geo:S1,hp:18,speed:1.5,dmg:7,xp:1,gold:1,radius:.42,cap:70,y:0},goblin:{name:"고블린",geo:E1,hp:30,speed:2.2,dmg:9,xp:2,gold:2,radius:.38,cap:64,y:0},bat:{name:"박쥐",geo:A1,hp:16,speed:3.1,dmg:6,xp:1,gold:1,radius:.3,cap:56,y:1.1,fly:!0},skeleton:{name:"해골 병사",geo:T1,hp:46,speed:1.9,dmg:11,xp:3,gold:3,radius:.36,cap:56,y:0},imp:{name:"화염 임프",geo:R1,hp:30,speed:2.5,dmg:8,xp:2,gold:2,radius:.3,cap:40,y:0,ranged:{range:5.4,cd:1.9,speed:7.2,dmg:9,color:16747068,r:.2}},orc:{name:"오크 광전사",geo:P1,hp:82,speed:2.35,dmg:14,xp:4,gold:4,radius:.44,cap:44,y:0},wisp:{name:"서리 정령",geo:L1,hp:34,speed:1.7,dmg:9,xp:3,gold:3,radius:.3,cap:40,y:.8,fly:!0,ranged:{range:5.8,cd:2.3,speed:6.4,dmg:11,color:9430783,r:.22}},gargoyle:{name:"가고일",geo:I1,hp:70,speed:2.9,dmg:13,xp:4,gold:4,radius:.38,cap:40,y:1,fly:!0},knight:{name:"갑옷 기사",geo:D1,hp:160,speed:1.6,dmg:18,xp:7,gold:7,radius:.5,cap:32,y:0,armor:.25},golem:{name:"엘리트 골렘",geo:C1,hp:190,speed:1.15,dmg:17,xp:9,gold:9,radius:.62,cap:22,y:0,elite:!0}},Pu={"goblin-king":{name:"고블린 대왕",hpMul:9,dmg:18,radius:1.15,xp:60,gold:60,height:2.6,flyH:0},"bone-knight":{name:"해골 기사",hpMul:13,dmg:22,radius:1.2,xp:90,gold:90,height:2.8,flyH:0},"magma-golem":{name:"용암 골렘",hpMul:18,dmg:26,radius:1.5,xp:140,gold:140,height:3,flyH:0},"storm-wyvern":{name:"폭풍 와이번",hpMul:16,dmg:24,radius:1.3,xp:130,gold:130,height:2.6,flyH:.85,fly:!0},"frost-lich":{name:"서리 리치",hpMul:20,dmg:28,radius:1.25,xp:170,gold:170,height:2.7,flyH:.35,fly:!0},"abyss-hydra":{name:"심연의 히드라",hpMul:24,dmg:30,radius:1.45,xp:210,gold:210,height:3,flyH:0},"dune-scorpion":{name:"사막 스콜피온 킹",hpMul:26,dmg:32,radius:1.4,xp:240,gold:240,height:2.8,flyH:0},"thunder-griffin":{name:"천둥 그리핀",hpMul:28,dmg:34,radius:1.35,xp:270,gold:270,height:2.9,flyH:.9,fly:!0},"iron-titan":{name:"강철 타이탄",hpMul:34,dmg:36,radius:1.6,xp:320,gold:320,height:3.3,flyH:0},"void-dragon":{name:"공허 드래곤 로드",hpMul:40,dmg:40,radius:1.55,xp:380,gold:380,height:3.1,flyH:.3,fly:!0}},Ka=new Map;function U1(i="slime"){let t=Ka.get(i);if(t)return t;switch(i){case"slime":t=new mn({vertexColors:!0,transparent:!0,opacity:.72,depthWrite:!1,shininess:95,specular:14221284,emissive:1919524,side:$n});break;case"goblin":t=new mn({vertexColors:!0,shininess:26,specular:6969914,emissive:659974});break;case"bat":t=new mn({vertexColors:!0,shininess:40,specular:11571424,emissive:1575460,side:Ce});break;case"skeleton":t=new mn({vertexColors:!0,shininess:55,specular:16777215,emissive:658452});break;case"imp":t=new mn({vertexColors:!0,shininess:42,specular:16756880,emissive:3803654,flatShading:!0});break;case"orc":t=new mn({vertexColors:!0,shininess:18,specular:6974026,emissive:658952});break;case"wisp":t=new mn({vertexColors:!0,shininess:120,specular:16777215,emissive:2779792,transparent:!0,opacity:.9});break;case"gargoyle":t=new mn({vertexColors:!0,flatShading:!0,shininess:12,specular:3814996,emissive:789016});break;case"knight":t=new mn({vertexColors:!0,shininess:90,specular:14673654,emissive:1316382});break;default:t=new mn({vertexColors:!0,flatShading:!0,shininess:8,specular:2760752,emissive:1705988});break}return Ka.set(i,t),t}let Wi=null,Xi=null;function F1(){return Wi||(Wi=b1()),Xi||(Xi=new Yt({vertexColors:!0,transparent:!1,toneMapped:!1,side:$n})),{geometry:Wi,material:Xi}}let $i=null,qi=null;function O1(){return $i||($i=w1()),qi||(qi=new Yt({vertexColors:!0,transparent:!0,opacity:1,depthWrite:!0,toneMapped:!1,side:$n})),{geometry:$i,material:qi}}const wr=new Map;function k1(i){return wr.has(i)||wr.set(i,Vi[i].geo()),wr.get(i)}function B1(){Ka.forEach(i=>i.dispose()),Ka.clear(),wr.forEach(i=>i.dispose()),wr.clear(),Wi==null||Wi.dispose(),Wi=null,Xi==null||Xi.dispose(),Xi=null,$i==null||$i.dispose(),$i=null,qi==null||qi.dispose(),qi=null}const je=Math.PI*2;function Ii(i,t=i){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function ur(i,t,e,n,s){for(let r=-1;r<=1;r++)for(let a=-1;a<=1;a++){const o=t+r*i,l=e+a*i;o<-n||o>i+n||l<-n||l>i+n||s(o,l)}}function Zs(i,t=4,e=!0){const n=new Fd(i);return n.colorSpace=e?gn:Qn,n.wrapS=n.wrapT=Lr,n.anisotropy=t,n.minFilter=jn,n.magFilter=on,n}function z1(i=4){const e=Ii(1024),n=e.getContext("2d"),s=(p,v)=>p+Math.random()*(v-p);n.fillStyle="#15122a",n.fillRect(0,0,1024,1024);for(let p=0;p<26;p++){const v=90+Math.random()*240,m=Math.random()*1024,g=Math.random()*1024,x=p%3===0?"96,76,152":p%3===1?"44,62,84":"22,16,44";ur(1024,m,g,v,(S,_)=>{const y=n.createRadialGradient(S,_,0,S,_,v);y.addColorStop(0,`rgba(${x},0.12)`),y.addColorStop(1,`rgba(${x},0)`),n.fillStyle=y,n.beginPath(),n.arc(S,_,v,0,je),n.fill()})}const r=7,a=1024/r,o=[],l=[];for(let p=0;p<r;p++){o[p]=[],l[p]=[];for(let v=0;v<r;v++)o[p][v]=s(-.24,.24)*a,l[p][v]=s(-.24,.24)*a}const c=(p,v)=>{const m=p%r,g=v%r;return[p*a+o[m][g],v*a+l[m][g]]},h=[];for(let p=0;p<r;p++)for(let v=0;v<r;v++){const m=[c(p,v),c(p+1,v),c(p+1,v+1),c(p,v+1)],g=Math.random(),x=g<.04?3:g<.14?2:g<.24?4:0,S=x===3,_=x===2,y=x===4;let b=s(42,50),M=s(39,47),w=s(70,82);S&&(b=s(58,66),M=s(52,60),w=s(58,66)),_&&(b=s(35,41),M=s(53,60),w=s(74,84)),y&&(b=s(32,37),M=s(29,34),w=s(52,60));const C=s(10,18),T=Math.min(m[0][0],m[1][0],m[2][0],m[3][0]),I=Math.min(m[0][1],m[1][1],m[2][1],m[3][1]),k=Math.max(m[0][0],m[1][0],m[2][0],m[3][0]),B=Math.max(m[0][1],m[1][1],m[2][1],m[3][1]),P=Math.abs((k-T)*(B-I)),X=[],W=18+Math.floor(P/700);for(let q=0;q<W;q++)X.push({x:T+Math.random()*(k-T),y:I+Math.random()*(B-I),r:.5+Math.random()*1.8,a:.02+Math.random()*.06,lit:Math.random()>.5});let z=null;Math.random()>.6&&(z={x:T+10+Math.random()*Math.max(1,k-T-20),y:I+10+Math.random()*Math.max(1,B-I-20),r:8+Math.random()*18});let rt=null;if(Math.random()>.68){let q=T+6+Math.random()*Math.max(1,k-T-12),et=I+6,st=Math.PI/2+(Math.random()-.5)*.6;rt=[[q,et]];for(let Rt=0;Rt<3;Rt++)st+=(Math.random()-.5)*1,q=Math.min(k-5,Math.max(T+5,q+Math.cos(st)*(6+Math.random()*14))),et=Math.min(B-5,Math.max(I+5,et+Math.sin(st)*(6+Math.random()*14))),rt.push([q,et])}h.push({quad:m,r0:b,g0:M,b0:w,lift:C,grain:X,hollow:z,crack:rt,bevel:s(.1,.18)})}const d=(p,v,m)=>{const g=p.quad.map(([W,z])=>[W+v,z+m]),[x,S,_,y]=g,b=Math.min(x[0],S[0],_[0],y[0]),M=Math.min(x[1],S[1],_[1],y[1]),w=Math.max(x[0],S[0],_[0],y[0]),C=Math.max(x[1],S[1],_[1],y[1]),{r0:T,g0:I,b0:k,lift:B}=p,P=n.createLinearGradient(b,M,w,C);P.addColorStop(0,`rgb(${Math.round(T+B)},${Math.round(I+B)},${Math.round(k+B*1.1)})`),P.addColorStop(.6,`rgb(${Math.round(T)},${Math.round(I)},${Math.round(k)})`),P.addColorStop(1,`rgb(${Math.round(T-6)},${Math.round(I-6)},${Math.round(k-9)})`);const X=()=>{n.beginPath(),n.moveTo(x[0],x[1]),n.lineTo(S[0],S[1]),n.lineTo(_[0],_[1]),n.lineTo(y[0],y[1]),n.closePath()};X(),n.fillStyle=P,n.fill(),n.strokeStyle="rgba(4,2,12,0.55)",n.lineWidth=2,n.lineJoin="round",X(),n.stroke(),n.strokeStyle=`rgba(206,200,255,${p.bevel})`,n.lineWidth=1.6,n.beginPath(),n.moveTo(y[0],y[1]),n.lineTo(x[0],x[1]),n.lineTo(S[0],S[1]),n.stroke(),n.strokeStyle="rgba(2,1,8,0.35)",n.lineWidth=2.2,n.beginPath(),n.moveTo(S[0],S[1]),n.lineTo(_[0],_[1]),n.lineTo(y[0],y[1]),n.stroke();for(const W of p.grain)n.fillStyle=W.lit?`rgba(200,192,255,${W.a})`:`rgba(4,2,12,${W.a})`,n.beginPath(),n.arc(W.x+v,W.y+m,W.r,0,je),n.fill();if(p.hollow){const W=p.hollow,z=n.createRadialGradient(W.x+v,W.y+m,0,W.x+v,W.y+m,W.r);z.addColorStop(0,"rgba(4,2,12,0.22)"),z.addColorStop(1,"rgba(4,2,12,0)"),n.fillStyle=z,n.beginPath(),n.arc(W.x+v,W.y+m,W.r,0,je),n.fill()}p.crack&&(n.strokeStyle="rgba(3,2,9,0.5)",n.lineWidth=1.4,n.beginPath(),p.crack.forEach(([W,z],rt)=>{rt===0?n.moveTo(W+v,z+m):n.lineTo(W+v,z+m)}),n.stroke())},f=[];for(const p of h)for(const v of[-1024,0,1024])for(const m of[-1024,0,1024]){const g=Math.min(...p.quad.map(y=>y[0]))+v,x=Math.max(...p.quad.map(y=>y[0]))+v,S=Math.min(...p.quad.map(y=>y[1]))+m,_=Math.max(...p.quad.map(y=>y[1]))+m;x<-4||g>1028||_<-4||S>1028||(d(p,v,m),f.push(p.quad.map(([y,b])=>[y+v,b+m])))}for(let p=0;p<30;p++){const v=Math.random()*1024,m=Math.random()*1024,g=18+Math.random()*60,x=Math.random()>.55;ur(1024,v,m,g,(S,_)=>{const y=n.createRadialGradient(S,_,0,S,_,g);y.addColorStop(0,x?"rgba(62,124,84,0.13)":"rgba(60,76,140,0.11)"),y.addColorStop(1,x?"rgba(62,124,84,0)":"rgba(60,76,140,0)"),n.fillStyle=y,n.beginPath(),n.arc(S,_,g,0,je),n.fill()})}for(let p=0;p<420;p++){const v=Math.random()*1024,m=Math.random()*1024,g=.6+Math.random()*1.4,x=.03+Math.random()*.06,S=Math.random()>.45;ur(1024,v,m,3,(_,y)=>{n.fillStyle=S?`rgba(196,186,240,${x})`:`rgba(6,4,16,${x})`,n.beginPath(),n.arc(_,y,g,0,je),n.fill()})}for(let p=0;p<14;p++){const v=Math.random()*1024,m=Math.random()*1024,g=90+Math.random()*190;ur(1024,v,m,g,(x,S)=>{const _=n.createRadialGradient(x,S,0,x,S,g),y=Math.random()>.5;_.addColorStop(0,y?"rgba(6,4,16,0.16)":"rgba(150,140,220,0.05)"),_.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=_,n.beginPath(),n.arc(x,S,g,0,je),n.fill()})}for(let p=0;p<2600;p++){const v=Math.random()*1024,m=Math.random()*1024,g=.4+Math.random()*1.1,x=.015+Math.random()*.045,S=Math.random()>.5?`rgba(210,200,255,${x})`:`rgba(3,2,10,${x})`;ur(1024,v,m,2,(_,y)=>{n.fillStyle=S,n.beginPath(),n.arc(_,y,g,0,je),n.fill()})}const u=Zs(e,i);return u.repeat.set(21,21),{map:u,normalMap:G1(f),quads:f.length}}function G1(i,t=512,e=4.2){const n=t/1024,s=Ii(t),r=s.getContext("2d");r.fillStyle="#101010",r.fillRect(0,0,t,t);const a=u=>{r.beginPath(),u.forEach(([p,v],m)=>m?r.lineTo(p*n,v*n):r.moveTo(p*n,v*n)),r.closePath()};r.fillStyle="#e2e2e2";for(const u of i)a(u),r.fill();r.save();for(const u of i)a(u),r.clip(),r.lineJoin="round",r.lineWidth=7,r.strokeStyle="#f2f2f2",r.save(),r.translate(-2,-2),a(u),r.stroke(),r.restore(),r.strokeStyle="#8a8a8a",r.save(),r.translate(2.5,2.5),a(u),r.stroke(),r.restore(),r.restore();const l=Ii(t).getContext("2d");try{l.filter="blur(2.5px)"}catch{}for(let u=-1;u<=1;u++)for(let p=-1;p<=1;p++)l.drawImage(s,u*t,p*t);const c=l.getImageData(0,0,t,t).data,h=new Uint8Array(t*t*4),d=(u,p)=>c[((p+t)%t*t+(u+t)%t)*4]/255;for(let u=0;u<t;u++)for(let p=0;p<t;p++){const v=d(p+1,u)-d(p-1,u),m=d(p,u+1)-d(p,u-1);let g=-v*e,x=-m*e,S=1;const _=Math.hypot(g,x,S)||1;g/=_,x/=_,S/=_;const y=(u*t+p)*4;h[y]=Math.round((g*.5+.5)*255),h[y+1]=Math.round((x*.5+.5)*255),h[y+2]=Math.round((S*.5+.5)*255),h[y+3]=255}const f=new Ec(h,t,t,Vn);return f.wrapS=f.wrapT=Lr,f.repeat.set(21,21),f.magFilter=on,f.minFilter=jn,f.generateMipmaps=!0,f.colorSpace=Qn,f.needsUpdate=!0,f}function H1(){const t=Ii(512),e=t.getContext("2d"),n=512/2,s=512/2;e.translate(n,s),e.lineCap="round";const r=(l,c,h,d=0)=>{e.beginPath(),e.strokeStyle=`rgba(255,255,255,${h})`,e.lineWidth=c,e.shadowColor=`rgba(255,255,255,${d})`,e.shadowBlur=d?12:0,e.arc(0,0,l,0,je),e.stroke(),e.shadowBlur=0};r(512*.47,3,.85),r(512*.44,1.2,.4),r(512*.34,2.2,.55),r(512*.3,1,.3),r(512*.16,1.6,.5),r(512*.05,2,.7);for(let l=0;l<48;l++){const c=l/48*je,h=l%4===0,d=512*.44,f=512*(h?.415:.428);e.strokeStyle=`rgba(255,255,255,${h?.7:.34})`,e.lineWidth=h?2.4:1.3,e.beginPath(),e.moveTo(Math.cos(c)*d,Math.sin(c)*d),e.lineTo(Math.cos(c)*f,Math.sin(c)*f),e.stroke()}for(let l=0;l<24;l++){const c=l/24*je,h=512*.318;e.save(),e.rotate(c),e.translate(h,0),e.rotate(Math.PI/2),e.strokeStyle="rgba(255,255,255,0.42)",e.lineWidth=1.7;const d=2+l%3;for(let f=0;f<d;f++)e.beginPath(),e.moveTo((Math.random()-.5)*8,(Math.random()-.5)*10),e.lineTo((Math.random()-.5)*8,(Math.random()-.5)*10),e.stroke();e.restore()}e.strokeStyle="rgba(255,255,255,0.45)",e.lineWidth=1.8;const a=7;for(let l=0;l<2;l++){e.beginPath();for(let c=0;c<=a;c++){const h=c/a*je+l*.45,d=512*.29,f=Math.cos(h)*d,u=Math.sin(h)*d;c===0?e.moveTo(f,u):e.lineTo(f,u)}e.stroke()}const o=e.createRadialGradient(0,0,0,0,0,512*.2);return o.addColorStop(0,"rgba(255,255,255,0.5)"),o.addColorStop(.45,"rgba(255,255,255,0.12)"),o.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=o,e.beginPath(),e.arc(0,0,512*.2,0,je),e.fill(),Zs(t,4)}function V1(){const t=Ii(256),e=t.getContext("2d"),n=256/2,s=256/2,r=e.createRadialGradient(n,s,256*.2,n,s,256*.5);r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.5,"rgba(255,255,255,0.05)"),r.addColorStop(.72,"rgba(255,255,255,0.20)"),r.addColorStop(.845,"rgba(255,255,255,0.62)"),r.addColorStop(.905,"rgba(255,255,255,0.95)"),r.addColorStop(.945,"rgba(255,255,255,0.42)"),r.addColorStop(.985,"rgba(255,255,255,0.06)"),r.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=r,e.beginPath(),e.arc(n,s,256*.5,0,je),e.fill();for(let a=0;a<54;a++){const o=a/54*je+Math.random()*.05,l=.02+Math.random()*.05,c=256*(.62+Math.random()*.16),h=256*(.9+Math.random()*.06),d=.1+Math.random()*.34;e.strokeStyle=`rgba(255,255,255,${d})`,e.lineWidth=1+Math.random()*2.6,e.beginPath(),e.arc(n,s,(c+h)*.5,o-l,o+l),e.stroke()}for(let a=0;a<14;a++){const o=Math.random()*je,l=256*.9,c=n+Math.cos(o)*l,h=s+Math.sin(o)*l,d=e.createRadialGradient(c,h,0,c,h,7);d.addColorStop(0,"rgba(255,255,255,0.95)"),d.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=d,e.beginPath(),e.arc(c,h,7,0,je),e.fill()}return Zs(t,2)}function W1(){const t=Ii(128),e=t.getContext("2d"),n=e.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);n.addColorStop(0,"rgba(255,255,255,0.9)"),n.addColorStop(.35,"rgba(255,255,255,0.34)"),n.addColorStop(.7,"rgba(255,255,255,0.08)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,128,128);const s=Zs(t,2);return s.wrapS=s.wrapT=Gn,s}function X1(){const t=Ii(128),e=t.getContext("2d"),n=128/2,s=128/2,r=e.createRadialGradient(n,s,0,n,s,128*.24);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.5,"rgba(255,255,255,0.45)"),r.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=r,e.beginPath(),e.arc(n,s,128*.24,0,je),e.fill(),e.globalCompositeOperation="lighter";for(const a of[0,Math.PI/2]){e.save(),e.translate(n,s),e.rotate(a);const o=e.createLinearGradient(-128*.5,0,128*.5,0);o.addColorStop(0,"rgba(255,255,255,0)"),o.addColorStop(.5,"rgba(255,255,255,0.85)"),o.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=o,e.fillRect(-128*.5,-2.2,128,4.4),e.restore()}return Zs(t,2)}function Er(){const t=Ii(64),e=t.getContext("2d"),n=e.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.4,"rgba(255,255,255,0.55)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64);const s=Zs(t,2);return s.wrapS=s.wrapT=Gn,s}const Hi=Math.PI*2;function Lu(i,t,e){i.computeBoundingBox();const n=i.boundingBox,s=Math.max(1e-4,n.max.y-n.min.y),r=new kt(t),a=new kt(e),o=new kt,l=i.attributes.position,c=new Float32Array(l.count*3);for(let h=0;h<l.count;h++){const d=Math.min(1,Math.max(0,(l.getY(h)-n.min.y)/s));o.copy(a).lerp(r,Math.pow(d,.9)),c[h*3]=o.r,c[h*3+1]=o.g,c[h*3+2]=o.b}return i.setAttribute("color",new Ve(c,3)),i}function $1({renderer:i,scene:t,rng:e=Math.random}){var Ze,Ne;const n=new ue;n.name="terrain",t.add(n);const s=Math.min(8,((Ne=(Ze=i==null?void 0:i.capabilities)==null?void 0:Ze.getMaxAnisotropy)==null?void 0:Ne.call(Ze))||4),r=[],a=new pn(160,160),o=z1(s),l=new mn({map:o.map,normalMap:o.normalMap,normalScale:new bt(1.5,1.5),color:16777215,specular:1840944,shininess:7,emissive:525850}),c=new U(a,l);c.rotation.x=-Math.PI/2,c.receiveShadow=!1,n.add(c),r.push(a,l,o.normalMap);const h=H1(),d=new Yt({map:h,transparent:!0,opacity:.12,color:9137407,blending:te,depthWrite:!1,toneMapped:!1,side:Ce}),f=new pn(1,1),u=9,p=new Qe(f,d,u);p.frustumCulled=!1;const v=[9137407,7297760,10124287,6258400,9137407,8019148,10451686,6969544,9401584],m=new Ie,g=[[0,0,17,0],[18,-24,8,.6],[-26,14,7,1.9],[34,28,6,3.1],[-38,-30,7.5,.9],[6,-46,6.5,2.4],[-10,44,7,4.2],[46,-8,5.5,5.1],[-50,34,6,2.9]];for(let Z=0;Z<u;Z++){const[at,Lt,L,Bt]=g[Z];m.position.set(at,.045,Lt),m.rotation.set(-Math.PI/2,0,Bt),m.scale.setScalar(L),m.updateMatrix(),p.setMatrixAt(Z,m.matrix);const Vt=new kt(v[Z%v.length]);p.setColorAt&&p.setColorAt(Z,Vt)}p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0),n.add(p),r.push(f,d);const x=(Z,at)=>Z+e()*(at-Z),S=(Z,at)=>{const Lt=e()*Hi,L=x(Z,at);return[Math.cos(Lt)*L,Math.sin(Lt)*L]},_=new io(1,0);Lu(_,9077684,2761796);const y=new mn({color:16777215,vertexColors:!0,specular:2761792,shininess:8,flatShading:!0}),b=230,M=new Qe(_,y,b);M.frustumCulled=!1;const w=[14209778,12564196,15260912,11116748,15787775];for(let Z=0;Z<b;Z++){const[at,Lt]=S(2.4,74),L=Z%17===0?x(.24,.38):x(.05,.18);m.position.set(at,L*x(.05,.16),Lt),m.rotation.set(e()*.4,e()*Hi,e()*.4),m.scale.set(L*x(1,1.5),L*x(.45,.8),L*x(1,1.5)),m.updateMatrix(),M.setMatrixAt(Z,m.matrix);const Bt=new kt(w[Z%w.length]);Bt.offsetHSL(x(-.03,.03),0,x(-.05,.05)),M.setColorAt&&M.setColorAt(Z,Bt)}M.instanceMatrix.needsUpdate=!0,M.instanceColor&&(M.instanceColor.needsUpdate=!0),n.add(M),r.push(_,y);const C=new bn(1,10),T=new Yt({color:328460,transparent:!0,opacity:.22,depthWrite:!1}),I=new Qe(C,T,b);I.frustumCulled=!1;for(let Z=0;Z<b;Z++){M.getMatrixAt(Z,m.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale);const at=Math.max(m.scale.x,m.scale.z)||.1;m.position.y=.025,m.rotation.set(-Math.PI/2,0,0),m.scale.setScalar(at*.95),m.updateMatrix(),I.setMatrixAt(Z,m.matrix)}I.instanceMatrix.needsUpdate=!0,n.add(I),r.push(C,T);const k=new kn(1,0),B=(Z,at,Lt)=>{const L=new mn({color:at,specular:16777215,shininess:90,emissive:Lt,transparent:!0,opacity:.92,flatShading:!0}),Bt=new Qe(k,L,Z);Bt.frustumCulled=!1;for(let Vt=0;Vt<Z;Vt++){const[oe,ut]=S(4,68),Kt=x(.4,1.1);m.position.set(oe,Kt*.32,ut),m.rotation.set(x(-.25,.25),e()*Hi,x(-.25,.25)),m.scale.set(x(.13,.26),Kt,x(.13,.26)),m.updateMatrix(),Bt.setMatrixAt(Vt,m.matrix)}return Bt.instanceMatrix.needsUpdate=!0,n.add(Bt),r.push(L),Bt};B(26,8018646,3085928),B(14,5224152,1327710);const P=new ke(.17,.26,1,6,1,!1);Lu(P,8024726,1183266);const X=new mn({color:16777215,vertexColors:!0,specular:1709608,shininess:6,flatShading:!0}),W=18,z=new Qe(P,X,W);z.frustumCulled=!1;for(let Z=0;Z<W;Z++){const[at,Lt]=S(16,72),L=x(.5,1.5);m.position.set(at,L*.5-.06,Lt),m.rotation.set(x(-.06,.06),e()*Hi,x(-.06,.06)),m.scale.set(x(.85,1.2),L,x(.85,1.2)),m.updateMatrix(),z.setMatrixAt(Z,m.matrix)}z.instanceMatrix.needsUpdate=!0,n.add(z),r.push(P,X);const rt=new re(1,6,5),q=new Yt({color:8057040,transparent:!0,opacity:.5,blending:te,depthWrite:!1,toneMapped:!1}),et=26,st=new Qe(rt,q,et);st.frustumCulled=!1;for(let Z=0;Z<et;Z++){const[at,Lt]=S(3,62),L=x(.09,.2);m.position.set(at,x(.04,.2),Lt),m.rotation.set(0,0,0),m.scale.set(L*x(1,1.8),L*x(.6,1.2),L*x(1,1.8)),m.updateMatrix(),st.setMatrixAt(Z,m.matrix)}st.instanceMatrix.needsUpdate=!0,n.add(st),r.push(rt,q);const Rt=Er(),$t=20,J=new pn(1,1),ft=new Yt({map:Rt,color:16777215,transparent:!0,opacity:.16,blending:te,depthWrite:!1,toneMapped:!1,side:Ce}),wt=new Qe(J,ft,$t);wt.frustumCulled=!1,wt.renderOrder=1;const zt=[];for(let Z=0;Z<$t;Z++){const[at,Lt]=S(0,52),L=x(2.2,5.5),Bt=new kt(e()>.55?9403391:7317759);Bt.multiplyScalar(x(.25,.6)),wt.setColorAt(Z,Bt),zt.push({x:at,z:Lt,size:L,phase:e()*Hi,speed:x(.04,.12),rot:e()*Hi}),m.position.set(at,.16,Lt),m.rotation.set(-Math.PI/2,0,e()*Hi),m.scale.setScalar(L),m.updateMatrix(),wt.setMatrixAt(Z,m.matrix)}wt.instanceMatrix.needsUpdate=!0,wt.instanceColor&&(wt.instanceColor.needsUpdate=!0),n.add(wt),r.push(J,ft);const pt=150,Ft=new Float32Array(pt*3),_e=new Float32Array(pt*3),Ut=new Float32Array(pt*3);for(let Z=0;Z<pt;Z++){const[at,Lt]=S(0,34);Ft[Z*3]=at,Ft[Z*3+1]=x(.1,3.2),Ft[Z*3+2]=Lt,Ut[Z*3]=x(-.06,.06),Ut[Z*3+1]=x(.03,.14),Ut[Z*3+2]=x(-.06,.06);const L=new kt(e()>.5?14208255:11069695);L.multiplyScalar(x(.3,.8)),_e[Z*3]=L.r,_e[Z*3+1]=L.g,_e[Z*3+2]=L.b}const se=new Se;se.setAttribute("position",new Ve(Ft,3)),se.setAttribute("color",new Ve(_e,3));const he=new no({size:.11,map:Rt,vertexColors:!0,transparent:!0,opacity:.75,blending:te,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}),ne=new Tc(se,he);ne.frustumCulled=!1,n.add(ne),r.push(se,he);let ie=0;function Re(Z,at){ie+=Z;for(let Bt=0;Bt<$t;Bt++){const Vt=zt[Bt],oe=Vt.x+Math.sin(ie*Vt.speed+Vt.phase)*3.2,ut=Vt.z+Math.cos(ie*Vt.speed*.8+Vt.phase)*2.6;m.position.set(oe,.16+Math.sin(ie*Vt.speed*1.6+Vt.phase)*.05,ut),m.rotation.set(-Math.PI/2,0,Vt.rot+ie*Vt.speed*.4);const Kt=1+Math.sin(ie*Vt.speed*2.2+Vt.phase)*.12;m.scale.setScalar(Vt.size*Kt),m.updateMatrix(),wt.setMatrixAt(Bt,m.matrix)}wt.instanceMatrix.needsUpdate=!0;const Lt=at?at.position.x:0,L=at?at.position.z:0;for(let Bt=0;Bt<pt;Bt++)Ft[Bt*3]+=Ut[Bt*3]*Z,Ft[Bt*3+1]+=Ut[Bt*3+1]*Z,Ft[Bt*3+2]+=Ut[Bt*3+2]*Z,Ft[Bt*3+1]>3.4&&(Ft[Bt*3]=Lt+(e()-.5)*26,Ft[Bt*3+1]=.06,Ft[Bt*3+2]=L+(e()-.5)*26);se.attributes.position.needsUpdate=!0}function Te(){r.forEach(Z=>{var at;return(at=Z.dispose)==null?void 0:at.call(Z)}),J.dispose(),ft.dispose(),se.dispose(),he.dispose(),n.removeFromParent()}function Pe(Z){var at,Lt;Z&&(l.color.setHex((at=Z.floor)!=null?at:16777215),d.color.setHex((Lt=Z.sigil)!=null?Lt:9137407))}return{group:n,floor:c,update:Re,dispose:Te,tint:Pe}}const uf=Math.PI*2;class Iu{constructor(t,{count:e=240,texture:n=null,size:s=1}={}){const r=new pn(s,s),a=new Yt({map:n||Er(),transparent:!0,opacity:1,blending:te,depthWrite:!1,depthTest:!0,toneMapped:!1,side:Ce});this.mesh=new Qe(r,a,e),this.mesh.instanceMatrix.setUsage(An),this.mesh.frustumCulled=!1,this.mesh.count=0,this.mesh.instanceColor=new di(new Float32Array(e*3),3),this.mesh.instanceColor.setUsage(An),this.mesh.renderOrder=3,t.add(this.mesh),this.count=e,this.nodes=Array.from({length:e},()=>({life:0,max:1,x:0,y:0,z:0,size:1,r:1,g:1,b:1,spin:0,rot:0})),this.cursor=0,this._dummy=new Ie}emit(t,e,n,s,r,a=.25,o=0){const l=this.nodes[this.cursor];this.cursor=(this.cursor+1)%this.count;const c=Ic(r);return l.life=a,l.max=a,l.x=t,l.y=e,l.z=n,l.size=s,l.r=c.r,l.g=c.g,l.b=c.b,l.spin=o,l.rot=Math.random()*uf,l}update(t,e){const n=this._dummy;let s=0;const r=e.quaternion;for(let a=0;a<this.count;a++){const o=this.nodes[a];if(o.life<=0||(o.life-=t,o.life<=0))continue;const l=o.life/o.max,c=o.spin?1+(1-l)*1.2:l,h=o.size*(.35+.65*(o.spin?1:Math.pow(l,.55)));n.position.set(o.x,o.y,o.z),n.quaternion.copy(r),o.spin&&n.rotateZ(o.rot+(1-l)*1.6),n.scale.setScalar(Math.max(1e-4,h*(o.spin?c:1))),n.updateMatrix(),this.mesh.setMatrixAt(s,n.matrix);const d=o.spin?l:Math.pow(l,1.35);this.mesh.instanceColor.setXYZ(s,o.r*d,o.g*d,o.b*d),s++}this.mesh.count=s,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}clear(){this.nodes.forEach(t=>t.life=0),this.mesh.count=0}}class q1{constructor(t,{slots:e=10}={}){const n=new pn(1,1),s=V1(),r=W1();this.slots=[];for(let a=0;a<e;a++){const o=new ue;o.rotation.x=-Math.PI/2,o.visible=!1,o.renderOrder=2;const l=(f,u)=>{const p=new U(n,new Yt({map:f,transparent:!0,opacity:u,blending:te,depthWrite:!1,depthTest:!0,toneMapped:!1,side:Ce}));return o.add(p),p},c=l(r,0),h=l(s,0),d=l(s,0);t.add(o),this.slots.push({group:o,wake:c,rim:h,echo:d,life:0,max:1,from:.3,to:1,radius:1,width:.4})}this.ringGeo=n,this.ringTex=s,this.discTex=r}spawn(t,e,n,s,r,a=.4){const o=this.slots.find(c=>c.life<=0)||this.slots[0];o.life=s,o.max=s,o.radius=r,o.width=a,o.group.visible=!0,o.group.position.set(t,.05,e),o.group.rotation.z=Math.random()*uf;const l=Ic(n);return o.rim.material.color.copy(l),o.echo.material.color.copy(l).multiplyScalar(.72),o.wake.material.color.copy(l).multiplyScalar(.5),o.rim.material.opacity=.9,o.echo.material.opacity=.6,o.wake.material.opacity=.35,o.group.scale.setScalar(.001),o}update(t){for(const e of this.slots){if(e.life<=0)continue;if(e.life-=t,e.life<=0){e.group.visible=!1;continue}const n=1-e.life/e.max,s=Math.pow(n,.58),r=e.from+(e.radius-e.from)*s;e.group.scale.setScalar(r),e.group.rotation.z+=t*.35;const a=Math.pow(1-n,1.35);e.rim.material.opacity=.95*a,e.echo.material.opacity=.55*Math.pow(1-Math.min(1,n*1.6),1.2),e.echo.scale.setScalar(.72+n*.1),e.wake.material.opacity=.32*Math.pow(1-n,2.2)}}dispose(){for(const t of this.slots)t.rim.material.dispose(),t.echo.material.dispose(),t.wake.material.dispose();this.ringGeo.dispose(),this.ringTex.dispose(),this.discTex.dispose()}}class Y1{constructor(t,{slots:e=8}={}){this.geoCache=new Map,this.slots=[];for(let n=0;n<e;n++){const s=new ue;s.visible=!1,s.renderOrder=2;const r=l=>{const c=new U(l,new Yt({color:16738876,transparent:!0,opacity:0,blending:te,depthWrite:!1,depthTest:!0,toneMapped:!1,side:Ce}));return c.rotation.x=Math.PI/2,s.add(c),c},a=r(this._circleGeo(Math.PI*2)),o=r(this._ringGeo(Math.PI*2));t.add(s),this.slots.push({root:s,fill:a,outline:o,life:0,max:1,mode:"circle",radius:1})}}_circleGeo(t){const e=`c${t.toFixed(3)}`;let n=this.geoCache.get(e);return n||(n=new bn(1,Math.max(12,Math.ceil(t*14)),Math.PI/2-t/2,t),this.geoCache.set(e,n)),n}_ringGeo(t){const e=`r${t.toFixed(3)}`;let n=this.geoCache.get(e);return n||(n=new Vr(.93,1,Math.max(16,Math.ceil(t*20)),1,Math.PI/2-t/2,t),this.geoCache.set(e,n)),n}spawn(t){var s;const e=this.slots.find(r=>r.life<=0)||this.slots[0],n=Ic((s=t.color)!=null?s:16738876);if(e.life=e.max=Math.max(.15,t.dur||.8),e.mode=t.shape||"circle",e.radius=t.radius||1,e.root.visible=!0,e.root.position.set(t.x,.06,t.z),e.root.rotation.set(0,t.angle||0,0),e.fill.material.color.copy(n),e.outline.material.color.copy(n),e.fill.material.opacity=.08,e.outline.material.opacity=.4,e.mode==="line"){const r=t.length||8,a=t.width||1.6;e.fill.geometry=this._lineGeo(),e.fill.scale.set(a,r,1),e.fill.position.set(0,r/2,0),e.outline.geometry=this._lineGeo(),e.outline.scale.set(a*.16,r,1),e.outline.position.set(0,r/2,0)}else if(e.mode==="cone"){const r=Math.max(.2,Math.min(Math.PI*2,t.arc||1.2));e.fill.geometry=this._circleGeo(r),e.fill.scale.setScalar(e.radius),e.fill.position.set(0,0,0),e.outline.geometry=this._ringGeo(r),e.outline.scale.setScalar(e.radius),e.outline.position.set(0,0,0)}else e.fill.geometry=this._circleGeo(Math.PI*2),e.fill.scale.setScalar(e.radius),e.fill.position.set(0,0,0),e.outline.geometry=this._ringGeo(Math.PI*2),e.outline.scale.setScalar(e.radius),e.outline.position.set(0,0,0);return e}_lineGeo(){let t=this.geoCache.get("line");return t||(t=new pn(1,1),this.geoCache.set("line",t)),t}update(t){for(const e of this.slots){if(e.life<=0)continue;if(e.life-=t,e.life<=0){e.root.visible=!1;continue}const n=1-e.life/e.max,s=e.mode==="circle"?1+Math.sin(n*Math.PI)*.02:1;e.root.scale.setScalar(s),e.fill.material.opacity=.07+Math.pow(n,.8)*.3,e.outline.material.opacity=.32+n*.55+Math.sin(n*18)*.06}}clear(){for(const t of this.slots)t.life=0,t.root.visible=!1}dispose(){for(const t of this.slots)t.fill.material.dispose(),t.outline.material.dispose(),t.root.removeFromParent();this.geoCache.forEach(t=>t.dispose()),this.geoCache.clear()}}const Du=new Map;function Ic(i){typeof i!="number"&&(i=16777215);let t=Du.get(i);return t||(t=new kt(i),Du.set(i,t)),t}const Dc=9999,Z1=10,K1=1.5,J1=4,Q1=.22,j1=.12,tM=.1,Ja=["goblin-king","bone-knight","magma-golem","storm-wyvern","frost-lich","abyss-hydra","dune-scorpion","thunder-griffin","iron-titan","void-dragon"],Nc={"goblin-king":"고블린 대왕","bone-knight":"해골 기사","magma-golem":"용암 골렘","storm-wyvern":"폭풍 와이번","frost-lich":"서리 리치","abyss-hydra":"심연의 히드라","dune-scorpion":"사막 스콜피온 킹","thunder-griffin":"천둥 그리핀","iron-titan":"강철 타이탄","void-dragon":"공허 드래곤 로드"},Nu=[{id:"ruins",ko:"고대 폐허",sky:1183786,fog:1183786,hemiSky:12562687,hemiGround:1709360,key:16773344,rim:8019199,floor:16777215,sigil:9137407,accent:"#8b6cff",accentHex:9137407},{id:"ember",ko:"불의 협곡",sky:1772562,fog:1772562,hemiSky:16760976,hemiGround:2756108,key:16767408,rim:16738876,floor:16767432,sigil:16742972,accent:"#ff8a4c",accentHex:16742972},{id:"frost",ko:"서리 왕국",sky:857896,fog:857896,hemiSky:14085375,hemiGround:1055790,key:15398655,rim:5224152,floor:14479615,sigil:8050943,accent:"#7ad8ff",accentHex:8050943},{id:"storm",ko:"뇌운 고원",sky:1314854,fog:1314854,hemiSky:13681919,hemiGround:1314858,key:15788287,rim:10119935,floor:15129855,sigil:11570431,accent:"#b08cff",accentHex:11570431},{id:"abyss",ko:"심연 회랑",sky:528408,fog:528408,hemiSky:10471640,hemiGround:397338,key:13166847,rim:3116943,floor:13164776,sigil:5232832,accent:"#4fd8c0",accentHex:5232832},{id:"void",ko:"공허의 왕좌",sky:656402,fog:656402,hemiSky:16754896,hemiGround:1311759,key:16767212,rim:16727183,floor:16767210,sigil:16731540,accent:"#ff4d94",accentHex:16731540}],eM=["고대의 문","무너진 광장","이끼 낀 회랑","폐허의 제단","폐허의 군주","불씨 협곡","용암 굽이","재의 계단","화염 성채","불의 왕좌","서리 관문","얼어붙은 호수","빙결의 탑","눈보라 성채","서리의 여왕","뇌운 고원","번개 협로","폭풍의 첨탑","천둥 신전","폭풍의 군주","심연 회랑","가라앉은 성","그림자 미궁","심연의 제단","심해의 왕좌","공허의 입구","부서진 차원","종말의 계단","공허의 성좌","드래곤의 왕좌"],nM={slime:i=>Math.max(2.2,7-i*.16),bat:i=>i>=1?2+Math.min(2,i*.07):0,goblin:i=>i>=2?2.6+Math.min(1.4,(i-2)*.06):0,imp:i=>i>=4?1.6+Math.min(2.2,(i-4)*.1):0,skeleton:i=>i>=6?2.4:0,orc:i=>i>=9?2+Math.min(1.6,(i-9)*.09):0,wisp:i=>i>=11?1.6+Math.min(1.8,(i-11)*.1):0,gargoyle:i=>i>=13?1.8+Math.min(1,(i-13)*.08):0,knight:i=>i>=16?1.4+Math.min(1.6,(i-16)*.1):0,golem:i=>i>=18?.2+Math.min(.8,(i-18)*.06):0},iM=["slime","bat","goblin","imp","skeleton","orc","wisp","gargoyle","knight","golem"];function sM(i,t){if(!t.length)return null;const e=t.filter(([r])=>r!=="slime"),n=e.length?e:t;return{type:n[(i*5+1)%n.length][0],mult:1.9}}function rM(i){const t=iM.map(n=>[n,nM[n](i)]).filter(([,n])=>n>0),e=sM(i,t);if(e)for(const n of t)n[0]===e.type&&(n[1]*=e.mult);return{pool:t,flavor:e}}function df(i){const t=Math.max(1,Math.floor(Number(i)||1));return Ja[(t-1)%Ja.length]}function Uc(i){const t=Math.max(1,Math.floor(Number(i)||1));return Math.floor((t-1)/Z1)}function sc(i){return Math.pow(K1,Uc(i))}function ff(i){return Math.min(J1,sc(i))}function aM(i){if(Uc(i)<=0)return"";const e=ff(i);return`거대화 ×${String(Number(e.toFixed(3)))}`}function oM(i){const t=df(i),e=i<=3?1:i<=6?2:i<=12?3:4,n={1:[.72],2:[.42,.88],3:[.36,.62,.9],4:[.3,.52,.74,.95]}[e],s=Ja.filter(o=>o!==t),r=[],a=e-1;for(let o=0;o<a;o++)r.push({kind:s[(i+o*3)%s.length],frac:n[o]});return r.push({kind:t,frac:n[e-1]}),r}const lM=(i,t,e)=>i<t?t:i>e?e:i,el=new Map;function cM(i){const t=lM(Math.round(Number(i)||1),1,Dc);if(el.has(t))return el.get(t);const e=Nu[Math.min(Nu.length-1,Math.floor((t-1)/5))],{pool:n,flavor:s}=rM(t),r=oM(t),a=Math.round(60+Math.min(60,(t-1)*1.5)),o=df(t),l=Uc(t),c=ff(t),h=(1+(t-1)*.2)*(1+(sc(t)-1)*.7),d={n:t,level:t,name:eM[t-1]||`${e.ko} ${Math.floor((t-1)/5)+1}장`,theme:e,duration:a,waveCount:5+Math.floor(t/2),pool:n,flavor:s?s.type:null,bossPlan:r,bossTimes:r.map(f=>Math.round(a*f.frac)),bossKind:o,bossCycle:l,bossScale:c,bossScaleRaw:sc(t),bossCycleLabel:aM(t),hpMul:1+(t-1)*Q1,dmgMul:1+Math.min(8,(t-1)*j1),speedMul:1+Math.min(.32,(t-1)*.008),bossHpMul:h,bossDmgMul:1+Math.min(8,(t-1)*tM),maxEnemies:Math.min(420,110+t*7),batch:Math.min(12,3+Math.floor(t/3)),spawnInterval:Math.max(.16,.62-t*.012),goldMul:1+(t-1)*.18,gemMul:1+(t-1)*.12,firstClearGems:12+t*3};return d.bossNames=r.map(f=>Nc[f.kind]),d.desc=`${e.ko} · ${a}초 · 보스 ${r.length} · 군단 ${d.batch}기 동시 습격`,el.set(t,d),d}const Cn=cM,Uu={"goblin-king":[{id:"slam",name:"철퇴 내려찍기",shape:"circle",radius:3,windup:.95,active:.24,recover:.55,cd:3.4,dmgMul:1.3,effect:"slam",range:8,color:16756813},{id:"leap",name:"분노의 도약",shape:"circle",radius:3.4,windup:.8,active:.52,recover:.62,cd:5.2,dmgMul:1.55,effect:"leap",range:22,color:16747068},{id:"summon",name:"부하 소환",shape:"none",windup:1.05,active:.2,recover:.5,cd:8,effect:"summon",minions:[["goblin",3],["bat",2]],range:99,color:9355861}],"bone-knight":[{id:"sweep",name:"대검 휘두르기",shape:"cone",arc:2,radius:3.6,windup:.72,active:.28,recover:.5,cd:2.9,dmgMul:1.2,effect:"sweep",range:6,color:6742271},{id:"dash",name:"돌진 베기",shape:"line",length:10,width:1.7,windup:.75,active:.42,recover:.55,cd:4.8,dmgMul:1.45,effect:"dash",range:18,color:10478847},{id:"wave",name:"원거리 검기",shape:"cone",arc:1.1,radius:9,windup:.9,active:.25,recover:.5,cd:5.4,dmgMul:.62,effect:"volley",shots:5,spread:.5,bulletSpeed:6.6,range:16,color:6742271}],"magma-golem":[{id:"dualslam",name:"양팔 내려찍기",shape:"circle",radius:2.7,windup:1,active:.3,recover:.6,cd:3.1,dmgMul:1.35,effect:"dualslam",range:7,color:16734738},{id:"eruption",name:"용암 폭발",shape:"multi",radius:2,windup:1.2,active:.6,recover:.6,cd:6,dmgMul:.9,effect:"eruption",strikes:5,range:16,color:16742958},{id:"spin",name:"회전 화염탄",shape:"none",windup:.85,active:1.5,recover:.6,cd:5.6,dmgMul:.5,effect:"spiral",shots:14,bulletSpeed:5.2,range:99,color:16752704}],"storm-wyvern":[{id:"dive",name:"급강하",shape:"line",length:13,width:2.1,windup:.85,active:.45,recover:.65,cd:3.8,dmgMul:1.5,effect:"dash",range:20,color:11570431},{id:"bolts",name:"번개 낙뢰",shape:"multi",radius:1.9,windup:.95,active:.5,recover:.6,cd:4.8,dmgMul:1.05,effect:"eruption",strikes:3,range:16,color:10119935},{id:"gale",name:"폭풍 깃털",shape:"none",windup:.9,active:1.2,recover:.6,cd:5.8,dmgMul:.48,effect:"spiral",shots:16,bulletSpeed:6.2,range:99,color:13215487}],"frost-lich":[{id:"nova",name:"서리 폭발",shape:"circle",radius:5.2,windup:1.15,active:.32,recover:.7,cd:4.4,dmgMul:1.25,effect:"nova",range:99,color:9430783},{id:"spears",name:"빙창 세례",shape:"multi",radius:2,windup:.9,active:.38,recover:.6,cd:3.9,dmgMul:1.25,effect:"eruption",strikes:4,range:14,color:8050943},{id:"blink",name:"순간이동 참격",shape:"cone",arc:1.5,radius:4.2,windup:.8,active:.3,recover:.55,cd:6.2,dmgMul:1.15,effect:"blink",range:99,color:10938623}],"abyss-hydra":[{id:"breath3",name:"삼두 브레스",shape:"cone",arc:1.25,radius:7.5,windup:1,active:.5,recover:.55,cd:3.6,dmgMul:.78,effect:"breath3",shots:3,spread:.5,bulletSpeed:6.4,range:15,color:3790512},{id:"poisonpool",name:"독 웅덩이",shape:"none",windup:1.15,active:.2,recover:.55,cd:6.2,dmgMul:.5,effect:"zone",pools:3,radius:2.2,life:4.2,slow:.6,range:99,color:5232800},{id:"tentacles",name:"촉수 강타",shape:"none",windup:1,active:.3,recover:.6,cd:5.4,dmgMul:1,effect:"ringstrikes",strikes:8,radius:1.6,ring:4.4,range:99,color:3123343}],"dune-scorpion":[{id:"pincer",name:"집게 협공",shape:"cone",arc:2.2,radius:3.4,windup:.7,active:.3,recover:.5,cd:3,dmgMul:1.2,effect:"sweep",range:6,color:16758349},{id:"stingchain",name:"모래 추적 침",shape:"none",windup:.85,active:.2,recover:.55,cd:4.6,dmgMul:.9,effect:"chain",links:4,radius:1.7,gap:.32,range:20,color:16765562},{id:"sinkhole",name:"모래 늪",shape:"none",windup:1.25,active:.2,recover:.6,cd:6.4,dmgMul:.42,effect:"zone",pools:2,radius:3,life:5,slow:.45,range:99,color:14723168}],"thunder-griffin":[{id:"divebomb",name:"낙뢰 강하",shape:"line",length:13,width:2,windup:.8,active:.42,recover:.6,cd:3.5,dmgMul:1.5,effect:"dash",range:22,color:10470655},{id:"chainbolt",name:"연쇄 번개",shape:"none",windup:.9,active:.2,recover:.55,cd:4.4,dmgMul:.85,effect:"chain",links:5,radius:1.6,gap:.24,range:99,color:10930431},{id:"cyclone",name:"회오리 깃털",shape:"none",windup:.9,active:1.4,recover:.6,cd:5.6,dmgMul:.46,effect:"spiral",shots:18,bulletSpeed:6.4,range:99,color:13690111}],"iron-titan":[{id:"stomp",name:"지진 발구르기",shape:"circle",radius:4.4,windup:1,active:.3,recover:.65,cd:3.8,dmgMul:1.15,effect:"shockwave",waves:2,range:99,color:10466504},{id:"lasersweep",name:"회전 레이저",shape:"laser",length:15,width:.9,windup:1,active:2.2,recover:.7,cd:6,dmgMul:.8,effect:"laser",turnRate:1.35,range:99,color:16734794},{id:"missiles",name:"유도 미사일",shape:"none",windup:1,active:.3,recover:.6,cd:5.2,dmgMul:.95,effect:"eruption",strikes:6,radius:1.8,range:99,color:16753229}],"void-dragon":[{id:"voidbreath",name:"공허 브레스",shape:"cone",arc:1.55,radius:8.5,windup:1.05,active:.55,recover:.6,cd:3.9,dmgMul:.82,effect:"breath3",shots:3,spread:.52,bulletSpeed:6.8,range:16,color:13134847},{id:"singularity",name:"특이점",shape:"circle",radius:4,windup:1.2,active:1.4,recover:.7,cd:7,dmgMul:1.4,effect:"pull",pull:6.5,range:99,color:10112511},{id:"rifts",name:"차원 균열",shape:"none",windup:1.05,active:.3,recover:.6,cd:5.8,dmgMul:1,effect:"rift",rifts:5,radius:2,range:99,color:13659135}]};function pf(i){return Uu[i]||Uu["goblin-king"]}const mf=[{id:"atk",icon:"⚔️",title:"예리한 발톱",desc:"공격력 +22%",max:8,tier:"atk"},{id:"aspd",icon:"💨",title:"폭풍의 날갯짓",desc:"공격속도 +15%",max:8,tier:"speed"},{id:"proj",icon:"🎯",title:"분열하는 숨결",desc:"기본 공격 투사체 +1",max:4,tier:"atk"},{id:"move",icon:"👣",title:"가벼운 발놀림",desc:"이동속도 +12%",max:5,tier:"speed"},{id:"crit",icon:"💥",title:"치명적인 일격",desc:"치명타 확률 +7%",max:5,tier:"crit"},{id:"magnet",icon:"🧲",title:"탐욕의 자석",desc:"경험치 획득 범위 +35%",max:4,tier:"util"},{id:"skill",icon:"✨",title:"속성 각성",desc:"속성 스킬 피해 +25%",max:6,tier:"skill"},{id:"skillSize",icon:"🌊",title:"확산하는 기운",desc:"속성 스킬 범위 +18%",max:4,tier:"skill"},{id:"maxhp",icon:"❤️",title:"굳건한 심장",desc:"최대 체력 +18% · 즉시 회복",max:6,tier:"hp"},{id:"regen",icon:"🌱",title:"재생하는 비늘",desc:"초당 체력 회복 +0.7%",max:4,tier:"hp"},{id:"pierce",icon:"➡️",title:"꿰뚫는 송곳니",desc:"기본 공격 관통 +1",max:3,tier:"atk"},{id:"cdr",icon:"⏱️",title:"가속하는 마나",desc:"속성 스킬 쿨타임 -8%",max:4,tier:"skill"},{id:"gold",icon:"💰",title:"황금의 눈",desc:"골드 +25% · 경험치 +10%",max:4,tier:"util"},{id:"evolve",icon:"🐲",title:"드래곤 각성",desc:"속성 스킬이 진화합니다 (1회)",max:1,minLevel:5,tier:"evolve"}],gf=Object.fromEntries(mf.map(i=>[i.id,i]));function hM(i,t,e=Math.random,n=3){const s=mf.filter(l=>!((i[l.id]||0)>=l.max||l.minLevel&&t<l.minLevel)),r=[],a=s.find(l=>l.id==="evolve");a&&(r.push(a),s.splice(s.indexOf(a),1));const o=s.slice();for(;r.length<n&&o.length;){const l=Math.floor(e()*o.length);r.push(o.splice(l,1)[0])}for(;r.length<n;)r.push(gf.gold);return r.slice(0,n)}function Fu(i){return Math.round(10+Math.pow(i,1.42)*8)}const Ou=45,uM=76,dM=9.2,fM=15,Cs=.62,nl=.55,Pa=.62,Sn=.5,Ge=Math.PI*2,ui=(i,t,e)=>i<t?t:i>e?e:i,dr=(i,t,e)=>i+(t-i)*e,Nn=(i,t,e,n)=>{const s=i-e,r=t-n;return s*s+r*r},ku=340,Bu={fire:{speed:13,radius:.34,color:16742958,pierce:1,dmg:1,burn:1},ice:{speed:15,radius:.28,color:9430783,pierce:0,dmg:.72,spread:3,slow:.45},thunder:{speed:24,radius:.22,color:13215487,pierce:0,dmg:.85},forest:{speed:14,radius:.26,color:10933118,pierce:1,dmg:.9,homing:6},gold:{speed:9,radius:.5,color:16765788,pierce:2,dmg:1.5},diamond:{speed:27,radius:.2,color:14676991,pierce:2,dmg:1.05,crit:.15},white:{speed:19,radius:.26,color:16770754,pierce:0,dmg:.9,push:2.2},spotted:{speed:16,radius:.3,color:10483164,pierce:0,dmg:.9,bounces:3}};class pM{constructor(t,e,n={}){this.canvas=t,this.overlay=e,this.octx=e.getContext("2d"),this.dragon=n.dragon,this.meta=n.meta,this.sfx=n.sfx,this.perms=n.perms||(this.meta?this.meta.perms:{}),this.onLevelUp=n.onLevelUp||(()=>{}),this.onEnd=n.onEnd||(()=>{}),this.onHud=n.onHud||(()=>{}),this.onEvent=n.onEvent||(()=>{}),this.timeScale=1,this.ok=!1,this.raf=0,this.last=0,this.hudT=0,this.paused=!1,this.ended=!1,this.levelupOpen=!1,this.ready=!1,this.damageNumbers=[],this.pendingLevels=0,this.rng=xM(2654435769);try{this.renderer=new g1({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.setClearColor(1183786,1),this.renderer.outputColorSpace=gn,this.ok=!0}catch(o){this.ok=!1,this.glError=o;return}this.scene=new S0,this.scene.background=new kt(1183786),this.scene.fog=new bc(1183786,60,140),this.camera=new Fn(Ou,1,.1,200),this.camOffset=new F(0,13,10),this.camZoom=1,this.camLook=new F,this.camShake=0;const s=new _m(12562687,1709360,1.45);this.scene.add(s),this.hemi=s;const r=new ru(16773344,1.85);r.position.set(9,18,7),this.scene.add(r),this.keyLight=r;const a=new ru(8019199,.9);a.position.set(-8,10,-10),this.scene.add(a),this.rimLight=a,this.stage=n.stage||Cn(1),this.terrain=$1({renderer:this.renderer,scene:this.scene,rng:this.rng}),this.ground=this.terrain.floor,this.applyTheme(this.stage.theme),this.buildHero(),this.buildPools(),this.resetState(),this._boundResize=()=>this.resize(),window.addEventListener("resize",this._boundResize),this.resize(),this.ready=!0}applyTheme(t){var e,n,s;t&&(this.theme=t,this.scene.background&&this.scene.background.setHex(t.sky),this.scene.fog&&this.scene.fog.color.setHex(t.fog),this.hemi&&(this.hemi.color.setHex(t.hemiSky),this.hemi.groundColor.setHex(t.hemiGround)),this.keyLight&&this.keyLight.color.setHex(t.key),this.rimLight&&this.rimLight.color.setHex(t.rim),(e=this.renderer)==null||e.setClearColor(t.sky,1),(s=(n=this.terrain)==null?void 0:n.tint)==null||s.call(n,t))}setStage(t){this.stage=t||this.stage||Cn(1),this.applyTheme(this.stage.theme);const e=this.stage.bossScale||1;return this.camZoom=1+Math.min(.45,(e-1)*.18),this.ok&&this.resize(),this.stage}get boss(){return this.bosses.find(t=>t.alive)||this.bosses[0]||null}buildHero(){this.hero3d=_1(this.dragon,{scale:1.12*Cs}),this.scene.add(this.hero3d.group),this.hero={x:0,z:0,vx:0,vz:0,aim:0,invuln:0,hurtFlash:0,contactCd:0};const t=new U(new bn(.62,20),new Yt({color:0,transparent:!0,opacity:.38,depthWrite:!1}));t.rotation.x=-Math.PI/2,t.position.y=.02,t.scale.setScalar(Cs),this.heroShadow=t,this.scene.add(t);const e=new U(new pn(2.6,2.6),new Yt({map:Sr(),color:16777215,transparent:!0,opacity:.28,blending:te,depthWrite:!1,toneMapped:!1}));e.rotation.x=-Math.PI/2,e.position.y=.03,this.heroGlow=e,this.scene.add(e);const n=new U(new Vr(.86,1,56),new Yt({color:16777215,transparent:!0,opacity:0,blending:te,side:Ce,depthWrite:!1,toneMapped:!1}));n.rotation.x=-Math.PI/2,n.position.y=.04,this.auraRing=n,this.scene.add(n),this.shieldMesh=new U(new re(1.15,16,12),new Yt({color:16765788,transparent:!0,opacity:0,blending:te,depthWrite:!1,toneMapped:!1,side:Ce})),this.shieldMesh.position.y=1*Cs,this.shieldMesh.scale.setScalar(Cs),this.scene.add(this.shieldMesh)}buildPools(){this.enemyMeshes={};for(const[u,p]of Object.entries(Vi)){const v=new Qe(k1(u),U1(u),p.cap);v.instanceMatrix.setUsage(An),v.frustumCulled=!1,v.count=0;const m=new Float32Array(p.cap*3).fill(1);v.instanceColor=new di(m,3),v.instanceColor.setUsage(An),this.scene.add(v),this.enemyMeshes[u]=v}const t=F1();this.slimeCoreMesh=new Qe(t.geometry,t.material,Vi.slime.cap),this.slimeCoreMesh.instanceMatrix.setUsage(An),this.slimeCoreMesh.frustumCulled=!1,this.slimeCoreMesh.count=0,this.scene.add(this.slimeCoreMesh);const e=O1();this.slimeFaceMesh=new Qe(e.geometry,e.material,Vi.slime.cap),this.slimeFaceMesh.instanceMatrix.setUsage(An),this.slimeFaceMesh.frustumCulled=!1,this.slimeFaceMesh.count=0,this.slimeFaceMesh.renderOrder=5,this.scene.add(this.slimeFaceMesh);const n=new Yt({color:0,transparent:!0,opacity:.24,depthWrite:!1});this.shadowMesh=new Qe(new bn(.5,12),n,ku+8),this.shadowMesh.instanceMatrix.setUsage(An),this.shadowMesh.frustumCulled=!1,this.shadowMesh.count=0,this.scene.add(this.shadowMesh);const s=new Ws(1,1),r=new Yt({color:16777215,transparent:!0,opacity:.95,blending:te,depthWrite:!1,toneMapped:!1});this.projMesh=new Qe(s,r,180),this.projMesh.instanceMatrix.setUsage(An),this.projMesh.frustumCulled=!1,this.projMesh.count=0,this.projMesh.instanceColor=new di(new Float32Array(540).fill(1),3),this.scene.add(this.projMesh);const a=new Yt({map:Er(),color:16777215,transparent:!0,opacity:.55,blending:te,depthWrite:!1,toneMapped:!1,side:Ce});this.projGlow=new Qe(new pn(1,1),a,180),this.projGlow.instanceMatrix.setUsage(An),this.projGlow.frustumCulled=!1,this.projGlow.count=0,this.projGlow.instanceColor=new di(new Float32Array(540).fill(1),3),this.projGlow.renderOrder=2,this.scene.add(this.projGlow),this.bulletMesh=new Qe(new Ws(1,0),new Yt({color:16777215,transparent:!0,opacity:.95,blending:te,depthWrite:!1,toneMapped:!1}),180),this.bulletMesh.instanceMatrix.setUsage(An),this.bulletMesh.frustumCulled=!1,this.bulletMesh.count=0,this.bulletMesh.instanceColor=new di(new Float32Array(540).fill(1),3),this.scene.add(this.bulletMesh),this.gemMesh=new Qe(new kn(1,1),new Yt({color:16777215,transparent:!0,opacity:.95,blending:te,depthWrite:!1,toneMapped:!1}),320),this.gemMesh.instanceMatrix.setUsage(An),this.gemMesh.frustumCulled=!1,this.gemMesh.count=0,this.gemMesh.instanceColor=new di(new Float32Array(320*3).fill(1),3),this.scene.add(this.gemMesh),this.gemGlow=new Qe(new pn(1,1),new Yt({map:Er(),color:16777215,transparent:!0,opacity:.4,blending:te,depthWrite:!1,toneMapped:!1,side:Ce}),320),this.gemGlow.instanceMatrix.setUsage(An),this.gemGlow.frustumCulled=!1,this.gemGlow.count=0,this.gemGlow.instanceColor=new di(new Float32Array(320*3).fill(1),3),this.gemGlow.renderOrder=2,this.scene.add(this.gemGlow),this.trail=new Iu(this.scene,{count:380,texture:Er(),size:1}),this.flare=new Iu(this.scene,{count:90,texture:X1(),size:1});const o=420,l=new Float32Array(o*3),c=new Float32Array(o*3);for(let u=0;u<o;u++)l[u*3+1]=-999;const h=new Se;h.setAttribute("position",new Ve(l,3)),h.setAttribute("color",new Ve(c,3));const d=new no({size:.22,map:Sr(),vertexColors:!0,transparent:!0,opacity:1,blending:te,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1});this.points=new Tc(h,d),this.points.frustumCulled=!1,this.scene.add(this.points),this.particleGeo=h,this.particleMat=d,this.particles=Array.from({length:o},()=>({life:0,max:1,x:0,y:-999,z:0,vx:0,vy:0,vz:0,r:1,g:1,b:1,grav:0})),this.particleCursor=0,this.rings=new q1(this.scene,{slots:10}),this.boltGeo=new Se;const f=64;this.boltPos=new Float32Array(f*3),this.boltGeo.setAttribute("position",new Ve(this.boltPos,3)),this.bolts=new N0(this.boltGeo,new Nd({color:14205695,transparent:!0,opacity:0,blending:te,depthWrite:!1,toneMapped:!1})),this.bolts.frustumCulled=!1,this.bolts.visible=!1,this.boltLife=0,this.scene.add(this.bolts),this.beams=new ue,this.scene.add(this.beams);for(let u=0;u<10;u++){const p=new U(new Ee(.12,.06,1),new Yt({color:14676991,transparent:!0,opacity:0,blending:te,depthWrite:!1,toneMapped:!1}));p.visible=!1,this.beams.add(p)}this.telegraph=new Y1(this.scene,{slots:10}),this.bosses=[]}resetState(){var t;this.stage=this.stage||Cn(1),this.stats=Ds(this.dragon,{perms:this.perms,run:{levels:{}}}),this.levels={},this.time=0,this.wave=1,this.kills=0,this.goldEarned=0,this.gemsEarned=0,this.level=1,this.xp=0,this.xpNeed=Fu(1),this.hp=this.stats.maxHp,this.maxHp=this.stats.maxHp,this.shield=0,this.hasteT=0,this.hero.invuln=0,this.hero.hurtFlash=0,this.hero.contactCd=0,this.attackCd=.35,this.skillCd=1.2,this.spawnCd=.4,this.bossIndex=0,this.bossSpawned=0,this.bossesSpawned=0,this.dmgDone=0;for(const e of this.bosses||[])this.removeBossBody(e);this.bosses=[],this.strikes=[],this.chains=[],this.shockwaves=[],this.lasers=[],this.pulls=[],this.clearHazards(),this.hero.slowT=0,(t=this.telegraph)==null||t.clear(),this.enemies=[],this.projectiles=[],this.bullets=[],this.gems=[],this.damageNumbers.length=0,this.pendingLevels=0,this.ended=!1,this.paused=!1,this.levelupOpen=!1,this.moveX=0,this.moveZ=0,this.attackPulse=0,this.keys=new Set,this.gameOverReason=null,this.startedAt=performance.now(),this.auraRing.material.color.setHex(parseInt(this.stats.elementMeta.color.slice(1),16)),this.lastHud=null}resize(){if(!this.ok)return;const t=this.canvas.getBoundingClientRect(),e=Math.max(1,Math.round(t.width||window.innerWidth)),n=Math.max(1,Math.round(t.height||window.innerHeight));this.renderer.setSize(e,n,!1),this.camera.aspect=e/n;const r=Math.max(dM,fM*this.camera.aspect)*(this.camZoom||1)/(2*Math.tan(Ou*Math.PI/360)*this.camera.aspect),a=uM*Math.PI/180;this.camOffset.set(0,Math.sin(a)*r,Math.cos(a)*r),this.camera.updateProjectionMatrix();const o=Math.min(window.devicePixelRatio||1,2);this.overlay.width=Math.round(e*o),this.overlay.height=Math.round(n*o),this.overlay.style.width=`${e}px`,this.overlay.style.height=`${n}px`,this.vw=e,this.vh=n,this.odpr=o;const l=this.octx;if(l){const c=l.createRadialGradient(e/2,n*.46,Math.min(e,n)*.34,e/2,n*.5,Math.max(e,n)*.74);c.addColorStop(0,"rgba(4,2,12,0)"),c.addColorStop(.68,"rgba(4,2,12,0.18)"),c.addColorStop(1,"rgba(3,1,10,0.72)"),this._vignette=c}this.placeCamera()}placeCamera(){if(!this.ok)return;const t=this.hero||{x:0,z:0};this.camera.position.set(t.x+this.camOffset.x,this.camOffset.y,t.z+this.camOffset.z),this.camLook.set(t.x,0,t.z),this.camera.lookAt(this.camLook),this.camera.updateMatrixWorld()}viewBounds(t=0){const e=this.camera,n=e.position;let s=1/0,r=-1/0,a=1/0,o=-1/0;const l=new F;for(let c=0;c<9;c++){l.set(c%3-1,Math.floor(c/3)-1,.5).unproject(e);const h=l.y-n.y;if(h>-1e-4)continue;const d=-n.y/h,f=n.x+(l.x-n.x)*d,u=n.z+(l.z-n.z)*d;f<s&&(s=f),f>r&&(r=f),u<a&&(a=u),u>o&&(o=u)}return{minX:s-t,maxX:r+t,minZ:a-t,maxZ:o+t,cx:(s+r)/2,cz:(a+o)/2,w:r-s,h:o-a}}ndcOf(t,e,n){return new F(t,e,n).project(this.camera)}offscreenPoint(t=.8,e=2.2){const n=this.viewBounds(),s=Math.max(.001,n.maxX-n.minX),r=Math.max(.001,n.maxZ-n.minZ);let a=this.rng()*2*(s+r);const o=t+this.rng()*e;return a<s?{x:n.minX+a,z:n.minZ-o}:(a-=s,a<s?{x:n.minX+a,z:n.maxZ+o}:(a-=s,a<r?{x:n.maxX+o,z:n.minZ+a}:(a-=r,{x:n.minX-o,z:n.minZ+Math.min(a,r)})))}bindInput(){const t=this.canvas.parentElement||this.canvas;this.pointer={active:!1,id:null,ox:0,oy:0,x:0,y:0};const e=n=>{const s=this.canvas.getBoundingClientRect();return{x:n.clientX-s.left,y:n.clientY-s.top}};this._onDown=n=>{if(this.paused||this.ended)return;const s=e(n);if(this.pointer.active=!0,this.pointer.id=n.pointerId,this.pointer.ox=s.x,this.pointer.oy=s.y,this.pointer.x=s.x,this.pointer.y=s.y,t.setPointerCapture)try{t.setPointerCapture(n.pointerId)}catch{}this.onEvent&&this.onEvent("joystick")},this._onMove=n=>{if(!this.pointer.active)return;const s=e(n);this.pointer.x=s.x,this.pointer.y=s.y;const r=s.x-this.pointer.ox,a=s.y-this.pointer.oy,o=Math.hypot(r,a),l=8,c=62;if(o>l){const h=Math.min(1,(o-l)/(c-l));this.moveX=r/o*h,this.moveZ=a/o*h}else this.moveX=0,this.moveZ=0},this._onUp=n=>{this.pointer&&n.pointerId!==this.pointer.id||(this.pointer.active=!1,this.moveX=0,this.moveZ=0)},this._onKey=n=>{const s=n.key.toLowerCase();["arrowup","arrowdown","arrowleft","arrowright","w","a","s","d"].includes(s)&&(this.keys.add(s),n.preventDefault(),this.syncKeys())},this._onKeyUp=n=>{const s=n.key.toLowerCase();this.keys.delete(s)&&this.syncKeys()},t.addEventListener("pointerdown",this._onDown),t.addEventListener("pointermove",this._onMove),t.addEventListener("pointerup",this._onUp),t.addEventListener("pointercancel",this._onUp),window.addEventListener("keydown",this._onKey),window.addEventListener("keyup",this._onKeyUp),this._el=t}syncKeys(){const t=this.keys;let e=0,n=0;(t.has("a")||t.has("arrowleft"))&&(e-=1),(t.has("d")||t.has("arrowright"))&&(e+=1),(t.has("w")||t.has("arrowup"))&&(n-=1),(t.has("s")||t.has("arrowdown"))&&(n+=1);const s=Math.hypot(e,n)||1;e||n?(this.moveX=e/s,this.moveZ=n/s,this.keyboardActive=!0):this.keyboardActive&&(this.keyboardActive=!1,this.moveX=0,this.moveZ=0)}unbindInput(){const t=this._el;t&&(t.removeEventListener("pointerdown",this._onDown),t.removeEventListener("pointermove",this._onMove),t.removeEventListener("pointerup",this._onUp),t.removeEventListener("pointercancel",this._onUp),window.removeEventListener("keydown",this._onKey),window.removeEventListener("keyup",this._onKeyUp))}start(){var e,n;if(!this.ok)return;this.stop(),this.resetState(),this.bindInput(),(n=(e=this.renderer).compile)==null||n.call(e,this.scene,this.camera),this.last=performance.now(),this.running=!0;const t=s=>{if(!this.running)return;this.raf=requestAnimationFrame(t);const r=(s-this.last)/1e3;this.last=s;const a=Math.min(.05,r)*this.timeScale;!this.paused&&!this.ended&&this.update(a),this.render(a)};this.raf=requestAnimationFrame(t)}stop(){this.running=!1,cancelAnimationFrame(this.raf),this.unbindInput()}dispose(){var t,e,n,s,r,a;this.stop(),window.removeEventListener("resize",this._boundResize);for(const o of this.bosses||[])this.removeBossBody(o);this.bosses=[],this.clearHazards(),(e=(t=this.telegraph)==null?void 0:t.dispose)==null||e.call(t),this.hero3d&&this.hero3d.dispose(),(n=this.terrain)==null||n.dispose(),(r=(s=this.rings)==null?void 0:s.dispose)==null||r.call(s),(a=this.scene)==null||a.traverse(o=>{o.geometry&&o.geometry.dispose(),o.material&&(Array.isArray(o.material)?o.material:[o.material]).forEach(c=>c.dispose())}),this.renderer&&this.renderer.dispose(),B1()}update(t){this.time+=t;const e=this.stage||(this.stage=Cn(1)),n=e.duration/Math.max(1,e.waveCount);this.wave=Math.min(e.waveCount,Math.floor(this.time/n)+1),this.hero.slowT>0&&(this.hero.slowT=Math.max(0,this.hero.slowT-t));const s=this.stats.speed*(this.hasteT>0?1.55:1)*(this.hero.slowT>0?.55:1),r=Math.hypot(this.moveX,this.moveZ);if(r>.02){const u=this.moveX/Math.max(1,r),p=this.moveZ/Math.max(1,r);this.hero.x+=u*s*t*Math.min(1,r),this.hero.z+=p*s*t*Math.min(1,r),this.hero.aim=Math.atan2(u,p)}const a=55;this.hero.x=ui(this.hero.x,-a,a),this.hero.z=ui(this.hero.z,-a,a),this.hasteT>0&&(this.hasteT-=t),this.hero.invuln>0&&(this.hero.invuln-=t),this.hero.contactCd>0&&(this.hero.contactCd=Math.max(0,this.hero.contactCd-t)),this.hero.hurtFlash>0&&(this.hero.hurtFlash-=t);const o=this.stats.regen+(this.stats.element==="forest"?this.stats.skill.regen:0);o>0&&this.hp>0&&(this.hp=Math.min(this.maxHp,this.hp+this.maxHp*o*t));const l=this.nearestEnemy(this.hero.x,this.hero.z,13);l&&(this.hero.aim=Math.atan2(l.x-this.hero.x,l.z-this.hero.z)),this.attackCd-=t;const c=this.stats.aspd*(this.hasteT>0?1.35:1);this.attackCd<=0&&l&&(this.fireBasic(l),this.attackCd=1/Math.max(.15,c)),this.skillCd-=t,this.skillCd<=0&&(this.castSkill(),this.skillCd=Math.max(.5,this.stats.skill.cd*this.stats.skillCd));const h=this.bosses.some(u=>u.alive);if(this.time<e.duration||h){this.spawnCd-=t;const u=Math.min(1,this.time/e.duration);let p=ui(e.spawnInterval*(1-u*.4),.12,.7);this.time>e.duration&&(p*=2.2),this.spawnCd<=0&&(this.spawnWave(),this.spawnCd=p)}for(;this.bossIndex<e.bossTimes.length&&this.time>=e.bossTimes[this.bossIndex];)this.spawnBoss(e.bossPlan[this.bossIndex].kind),this.bossIndex++;this.updateEnemies(t),this.updateProjectiles(t),this.updateBullets(t),this.updateGems(t),this.updateParticles(t),this.updateRings(t),this.updateBosses(t),this.updateStrikes(t),this.updateChains(t),this.updateZones(t),this.updateShockwaves(t),this.updateLasers(t),this.updatePulls(t),this.telegraph.update(t),this.hero3d.group.position.set(this.hero.x,0,this.hero.z),this.heroShadow.position.set(this.hero.x,.02,this.hero.z),this.heroGlow.position.set(this.hero.x,.03,this.hero.z),this.heroGlow.material.color.setHex(parseInt(this.stats.elementMeta.color.slice(1),16));const d=Math.min(1,Math.hypot(this.moveX,this.moveZ));if(this.hero3d.update(t,{moving:d,aim:this.hero.aim,attack:this.attackPulse>0,hurt:this.hero.hurtFlash>0?1:0,haste:this.hasteT>0?1:0}),this.attackPulse>0&&(this.attackPulse-=t*4),this.stats.element,["aura","blizzard","spores"].includes(this.stats.skill.kind)){const u=Math.max(1.2,this.stats.skill.radius*this.stats.skillRadius);this.auraRing.position.set(this.hero.x,.04,this.hero.z),this.auraRing.scale.setScalar(u),this.auraRing.material.opacity=.16+Math.sin(this.time*4)*.05}else this.auraRing.material.opacity=0;if(this.shieldMesh.position.set(this.hero.x,1*Cs,this.hero.z),this.shieldMesh.material.opacity=this.shield>0?.16+Math.sin(this.time*6)*.05:0,this.shieldMesh.material.color.setHex(parseInt(this.stats.elementMeta.color.slice(1),16)),this.hudT+=t,this.hudT>.08){this.hudT=0;const u=this.hudState(),p=`${Math.round(u.hp)}|${u.level}|${u.kills}|${u.gold}|${u.gems}|${u.wave}|${Math.floor(u.time)}|${u.bosses.map(v=>`${v.kind}:${v.hpPct.toFixed(2)}`).join(",")}`;p!==this.lastHud&&(this.lastHud=p,this.onHud(u))}this.hp<=0&&!this.ended&&this.finish(!1,"hp"),this.checkStageClear()}nearestEnemy(t,e,n=999){let s=null,r=n*n;for(const a of this.enemies){if(!a.active)continue;const o=Nn(t,e,a.x,a.z);o<r&&(r=o,s=a)}for(const a of this.bosses){if(!a.alive)continue;const o=Nn(t,e,a.x,a.z);o>n*n||(o<r*6.25||o<12.25)&&(r=o,s=a)}return s}fireBasic(t){var c,h;const e=this.stats.element,n=Bu[e]||Bu.white,s=(n.spread||1)+Math.max(0,this.stats.projectiles-1),r=Math.atan2(t.x-this.hero.x,t.z-this.hero.z),a=this.stats.crit+(n.crit||0);for(let d=0;d<s;d++){const f=s>1?(d-(s-1)/2)*.14:0,u=r+f,p=this.rng()<a;let v=this.stats.atk*(n.dmg||1)*(.9+this.rng()*.2);p&&(v*=this.stats.critMul),this.projectiles.push({x:this.hero.x+Math.sin(u)*.6,z:this.hero.z+Math.cos(u)*.6,y:1.15,vx:Math.sin(u)*n.speed,vz:Math.cos(u)*n.speed,life:1.35,r:n.radius,dmg:v,crit:p,pierce:(n.pierce||0)+this.stats.pierce,hits:new Set,kind:e,color:n.color,burn:n.burn,slow:n.slow,push:n.push,homing:n.homing,bounces:n.bounces,trailT:0})}this.attackPulse=1;const o=this.hero.x+Math.sin(r)*.55,l=this.hero.z+Math.cos(r)*.55;this.flare.emit(o,1.1,l,.55,n.color,.15,1),this.trail.emit(o,1.1,l,.5,n.color,.18),(h=(c=this.sfx)==null?void 0:c.shoot)==null||h.call(c,e)}castSkill(){var c,h,d,f;const t=this.stats.skill,e=this.stats.skillMult*(this.stats.evolved?1.8:1),n=t.radius*this.stats.skillRadius*(this.stats.evolved?1.25:1),s=this.stats.atk,r=this.stats.element,a=parseInt(this.stats.elementMeta.color.slice(1),16),o=this.hero.x,l=this.hero.z;switch((h=(c=this.sfx)==null?void 0:c.skill)==null||h.call(c,r),t.kind){case"aura":{this.spawnRing(o,l,a,.4,n,.45);const u=s*t.mult*e;this.damageArea(o,l,n,u,{burn:1.2}),this.burst(o,l,.6,a,8);break}case"blizzard":{this.spawnRing(o,l,9430783,.6,n,1.6);const u=s*t.mult*e;this.damageArea(o,l,n,u,{slow:t.slow}),this.burst(o,l,1,9430783,12);break}case"chain":{let u={x:o,z:l};const p=new Set;let v=this.nearestEnemy(o,l,n);const m=[];for(let g=0;g<t.jumps&&v;g++){const x=s*t.mult*e*Math.pow(.85,g);this.hitEnemy(v,x,{crit:!1,element:r}),m.push([u.x,1.1,u.z],[v.x,1,v.z]),p.add(v),u={x:v.x,z:v.z},v=this.nearestEnemyExcluding(v.x,v.z,n,p)}m.length&&this.drawBolts(m,.28);break}case"spores":{this.spawnRing(o,l,10933118,.5,n,.9);const u=s*t.mult*e;this.damageArea(o,l,n,u,{poison:2}),this.burst(o,l,.8,10933118,7);break}case"shield":{const u=this.maxHp*(t.shield*(this.stats.evolved?1.6:1));this.shield=Math.min(this.maxHp*.8,this.shield+u),this.spawnRing(o,l,16765788,.5,n,.8),this.damageArea(o,l,n,s*t.mult*e,{push:2.5}),this.burst(o,l,1,16765788,10);break}case"starburst":{const u=t.rays;for(let p=0;p<u;p++){const v=p/u*Ge+this.time;this.spawnBeam(o,l,v,n,.45),this.damageRay(o,l,v,n,.55,s*t.mult*e)}(f=(d=this.sfx)==null?void 0:d.zap)==null||f.call(d);break}case"shockwave":{this.spawnRing(o,l,16770754,.3,n,.6),this.damageArea(o,l,n,s*t.mult*e,{push:t.push*(this.stats.evolved?1.6:1)}),this.burst(o,l,.5,16770754,14);break}case"haste":{this.hasteT=2.5*(this.stats.evolved?1.6:1),this.spawnRing(o,l,10483164,.3,n*1.3,.5),this.damageArea(o,l,n,s*t.mult*e,{}),this.burst(o,l,.7,10483164,10);break}}}damageArea(t,e,n,s,r={}){const a=n*n;for(const o of this.enemies)o.active&&Nn(t,e,o.x,o.z)<=a&&(this.hitEnemy(o,s,{element:this.stats.element}),r.slow&&(o.slowT=Math.max(o.slowT,1.6)),r.burn&&(o.burnT=Math.max(o.burnT,r.burn)),r.poison&&(o.poisonT=Math.max(o.poisonT,r.poison)),r.push&&this.pushEnemy(o,t,e,r.push));for(const o of this.bosses)o.alive&&Nn(t,e,o.x,o.z)<=(n+o.radius)**2&&(this.hitEnemy(o,s,{element:this.stats.element}),r.slow&&(o.slowT=Math.max(o.slowT,1.6)),r.burn&&(o.burnT=Math.max(o.burnT,r.burn)),r.poison&&(o.poisonT=Math.max(o.poisonT,r.poison)))}damageRay(t,e,n,s,r,a){const o=Math.sin(n),l=Math.cos(n);for(const c of this.enemies){if(!c.active)continue;const h=c.x-t,d=c.z-e,f=h*o+d*l;if(f<0||f>s)continue;Math.abs(h*l-d*o)<r+c.radius&&this.hitEnemy(c,a,{element:this.stats.element})}for(const c of this.bosses){if(!c.alive)continue;const h=c.x-t,d=c.z-e,f=h*o+d*l;f>0&&f<s&&Math.abs(h*l-d*o)<r+c.radius&&this.hitEnemy(c,a,{element:this.stats.element})}}pushEnemy(t,e,n,s){const r=t.x-e,a=t.z-n,o=Math.hypot(r,a)||1;t.kx=r/o*s,t.kz=a/o*s}hitEnemy(t,e,n={}){var l;if(!t||t.dead)return;const s=t.armor||0;s>0&&(e*=1-s),t.hp-=e,t.flash=.12,t.flashEl=n.element||this.stats.element,this.dmgDone+=e;const r=!!n.crit||e>this.stats.atk*1.6,a=(t.fly?1.6:1)+(t.height||0)*.5;this.addDamageNumber(t.x,a,t.z,Math.round(e),r,t.flashEl),this.rng()<.5&&this.spark(t.x,a,t.z,n.element,r?6:3);const o=((l=zn[t.flashEl])==null?void 0:l.color)||"#ffffff";r?(this.flare.emit(t.x,a,t.z,.8,o,.3,1),this.flare.emit(t.x,a,t.z,.5,16777215,.16,1)):this.rng()<.35&&this.flare.emit(t.x,a,t.z,.42,o,.18,1),t.hp<=0&&this.killEnemy(t)}killEnemy(t){var o,l;if(t.dead)return;t.dead=!0,t.active=!1,this.kills++;const e=t.type?Vi[t.type]:Pu[t.kind],n=Math.round((e.gold||0)*this.stats.goldMul);this.goldEarned+=n;const s=t.boss?16747054:t.elite?9425151:12298495;this.burst(t.x,t.z,t.boss?2.4:t.elite?1.4:.9,s,t.boss?46:t.elite?16:8),this.flare.emit(t.x,t.fly?1.5:.9,t.z,t.boss?2.6:.8,s,t.boss?.6:.26,1),(t.boss||t.elite)&&(this.spawnRing(t.x,t.z,s,t.boss?.7:.45,t.boss?6:2.2,.5),this.trail.emit(t.x,.6,t.z,t.boss?3.4:1.4,s,.5));const r=e.xp||1,a=t.boss?8:t.elite?2:1;for(let c=0;c<a;c++){const h=this.rng()*Ge,d=t.boss?1.8+this.rng()*2:.2+this.rng()*.5;this.gems.push({x:t.x+Math.cos(h)*d,z:t.z+Math.sin(h)*d,y:.4,vx:0,vz:0,value:Math.max(1,Math.round(r/a)),t:this.rng()*6})}if(t.boss?this.gemsEarned+=12:t.elite?this.gemsEarned+=2:this.rng()<.03&&(this.gemsEarned+=1),t.boss){this.onEvent("bossKilled",{name:t.name,kind:t.kind}),this.removeBossBody(t);const c=this.bosses.indexOf(t);c>=0&&this.bosses.splice(c,1),this.checkStageClear()}(l=(o=this.sfx)==null?void 0:o.kill)==null||l.call(o)}removeBossBody(t){!t||!t.group||(this.scene.remove(t.group),t.group.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(n=>n.dispose())}),t.group=null)}checkStageClear(){if(this.ended)return!1;const t=this.stage;return!t||this.bossIndex<t.bossTimes.length||this.bosses.some(e=>e.alive)?!1:(this.finish(!0,"victory"),!0)}spawnWave(){const t=this.stage;if(!t)return;const e=t.pool,n=e.reduce((r,a)=>r+a[1],0),s=t.batch+(this.rng()<.4?1:0);for(let r=0;r<s;r++){let a=this.rng()*n,o=e[0][0];for(const[l,c]of e)if(a-=c,a<0){o=l;break}this.spawnEnemy(o)}}spawnEnemy(t,e={}){const n=Vi[t];if(!n)return null;const s=this.stage,r=s?s.maxEnemies:ku,a=this.enemies.reduce((p,v)=>p+(v.active?1:0),0)+this.bosses.length;if(e.x===void 0&&a>=r)return null;const o=s?s.hpMul:1,l=s?s.dmgMul:1,c=s?s.speedMul:1,h=s?Math.min(1,this.time/s.duration):0;let d;e.x!==void 0?d={x:e.x,z:e.z}:(this.placeCamera(),d=this.offscreenPoint(.9,2.4));const f=this.enemies.find(p=>!p.active),u=f||{};return u.active=!0,u.dead=!1,u.type=t,u.elite=!!n.elite,u.boss=!1,u.fly=!!n.fly,u.x=d.x,u.z=d.z,u.y=n.y||0,u.hp=n.hp*o*(1+h*.8)*(n.elite?1+this.time/120:1),u.maxHp=u.hp,u.speed=n.speed*c,u.dmg=n.dmg*l,u.radius=n.radius*nl,u.armor=n.armor||0,u.ranged=n.ranged?{...n.ranged,dmg:n.ranged.dmg*l}:null,u.fireCd=n.ranged?.7+this.rng()*n.ranged.cd:0,u.flash=0,u.slowT=0,u.burnT=0,u.poisonT=0,u.kx=0,u.kz=0,u.bob=this.rng()*Ge,u.height=0,u.scale=(n.elite?1.25:.92)+this.rng()*.12,f||this.enemies.push(u),u}spawnBoss(t,e={},n){var v,m;const s=Pu[t];if(!s)return null;typeof e=="number"&&(e={x:e,z:n!=null?n:0});const r=N1(t);let a;e.x!==void 0?a={x:e.x,z:e.z}:(this.placeCamera(),a=this.offscreenPoint(2.5,3.5));const o=s.flyH||0,l=this.stage,c=Math.max(.5,Number(e.scaleMul)||(l?l.bossScale:1)||1);r.scale.setScalar(Pa*c),r.position.set(a.x,o,a.z),this.scene.add(r);const h=l?Math.min(1,this.time/l.duration):0,d=l?l.bossPlan.length:1,f=1/(1+.3*Math.max(0,d-1)),u=48*s.hpMul*(l?l.bossHpMul:1)*(1+h*.35)*f,p={boss:!0,kind:t,type:null,group:r,parts:r.userData.parts||{},x:a.x,z:a.z,homeY:o,hp:u,maxHp:u,speed:1.25*(s.fly?1.15:1)/(1+(c-1)*.22),dmg:s.dmg*(l?l.bossDmgMul:1),radius:s.radius*Pa*c,height:s.height*Pa*c,scaleMul:c,flash:0,slowT:0,burnT:0,poisonT:0,dotT:0,kx:0,kz:0,alive:!0,dead:!1,name:s.name,fly:!!s.fly,facing:0,state:"walk",t:0,animP:0,pose:0,atkCd:1.5+this.rng()*1.2,cds:{},lastMoveId:null,move:null,tx:a.x,tz:a.z,dashing:null,spiraling:null,touchCd:0,bob:this.rng()*Ge,telegraph:null};return this.bosses.push(p),this.bossesSpawned=(this.bossesSpawned||0)+1,this.onEvent("bossSpawn",{name:s.name,kind:t}),(m=(v=this.sfx)==null?void 0:v.boss)==null||m.call(v),p}updateEnemies(t){const e=this.hero.x,n=this.hero.z,s={};for(const c of this.enemies){if(!c.active)continue;s[c.type]=(s[c.type]||0)+1;const h=e-c.x,d=n-c.z,f=Math.hypot(h,d)||1;let u=c.speed;if(c.slowT>0&&(c.slowT-=t,u*=.5),c.poisonT>0||c.burnT>0){const m=c.burnT>0?"fire":"forest";if(c.poisonT=Math.max(0,c.poisonT-t),c.burnT=Math.max(0,c.burnT-t),c.dotT=(c.dotT||0)+t,c.dotT>.4&&(c.dotT=0,this.hitEnemy(c,this.stats.atk*.16,{element:m}),c.dead))continue}const p=c.radius+Sn;let v=!1;c.ranged&&(c.fireCd-=t,f<=c.ranged.range&&f>p&&(v=!0,c.fireCd<=0&&this.hp>0&&this.hero.invuln<=0&&(c.fireCd=c.ranged.cd,this.fireEnemyBullet(c.x,c.z,Math.atan2(h,d),c.ranged.speed,c.ranged.dmg,c.ranged.color,c.ranged.r)))),v?this.hp>0&&this.hero.contactCd<=0&&f<=p&&(this.hero.contactCd=.36+this.rng()*.12,this.damageHero(c.dmg,.3),this.pushEnemy(c,e,n,1.8)):f>p?(c.x+=h/f*u*t,c.z+=d/f*u*t):this.hp>0&&this.hero.contactCd<=0&&(this.hero.contactCd=.36+this.rng()*.12,this.damageHero(c.dmg,.3),this.pushEnemy(c,e,n,1.8)),(c.kx||c.kz)&&(c.x+=c.kx*t,c.z+=c.kz*t,c.kx*=.86,c.kz*=.86,Math.abs(c.kx)<.02&&(c.kx=0),Math.abs(c.kz)<.02&&(c.kz=0));for(const m of this.bosses){if(!m.alive)continue;const g=m.radius+c.radius+.9,x=c.x-m.x,S=c.z-m.z,_=Math.hypot(x,S);if(_>.001&&_<g){const y=(g-_)*Math.min(.6,t*14);c.x+=x/_*y,c.z+=S/_*y}}c.bob+=t*(c.fly?9:4),c.height=c.fly?Math.sin(c.bob)*.12:0,c.flash>0&&(c.flash-=t)}const r=new Ie,a={};for(const c of Object.keys(this.enemyMeshes))a[c]=[];for(const c of this.enemies)!c.active||!a[c.type]||a[c.type].push(c);let o=0;const l=this.shadowMesh.instanceMatrix.count;for(const[c,h]of Object.entries(this.enemyMeshes)){const d=a[c].slice(0,Vi[c].cap);h.count=d.length,c==="slime"&&(this.slimeCoreMesh.count=Math.min(d.length,this.slimeCoreMesh.instanceMatrix.count),this.slimeFaceMesh.count=Math.min(d.length,this.slimeFaceMesh.instanceMatrix.count)),d.forEach((f,u)=>{const p=f.bob;let v=1,m=1,g=0,x=0;if(c==="slime"){const b=Math.sin(p*2);v=1+b*.15,m=1-b*.11,g=Math.max(0,b)*.06}else if(c==="bat"){const b=Math.sin(p);x=b*.3,v=1+Math.sin(p*2)*.05,g=b*.05}else if(c==="goblin"){const b=Math.sin(p);v=1+Math.abs(b)*.05,g=Math.abs(b)*.035,x=b*.07}else if(c==="skeleton"){const b=Math.sin(p);v=1+Math.abs(b)*.035,g=Math.abs(b)*.02,x=b*.05}else{const b=Math.sin(p*.5);v=1+b*.03,m=1-b*.02,x=b*.03}const S=f.fly?(.9+Math.sin(p)*.12)*nl:0;r.position.set(f.x,S+g,f.z),r.rotation.set(0,Math.atan2(this.hero.x-f.x,this.hero.z-f.z),x);const _=f.flash>0?1.1:1,y=f.scale*nl;if(r.scale.set(y*_*m,y/_*v,y*_*m),r.updateMatrix(),h.setMatrixAt(u,r.matrix),f.flash>0){const b=Math.min(1,f.flash/.12),M=mM(f.flashEl);h.instanceColor.setXYZ(u,1+(M.r*2.6-1)*b,1+(M.g*2.6-1)*b,1+(M.b*2.6-1)*b)}else{const b=f.elite?1.06:1;h.instanceColor.setXYZ(u,b,b,b)}c==="slime"&&u<this.slimeCoreMesh.count&&(r.position.set(f.x,S+g,f.z),r.rotation.set(0,Math.atan2(this.hero.x-f.x,this.hero.z-f.z),0),r.scale.set(y*.92*m,y*.92*v,y*.92*m),r.updateMatrix(),this.slimeCoreMesh.setMatrixAt(u,r.matrix),this.slimeFaceMesh.setMatrixAt(u,r.matrix)),o<l&&(r.position.set(f.x,.02,f.z),r.rotation.set(-Math.PI/2,0,0),r.scale.setScalar(f.radius*1.55*(f.fly?.65:1)),r.updateMatrix(),this.shadowMesh.setMatrixAt(o,r.matrix),o++)}),h.instanceMatrix.needsUpdate=!0,h.instanceColor&&(h.instanceColor.needsUpdate=!0),c==="slime"&&(this.slimeCoreMesh.count=d.length,this.slimeCoreMesh.instanceMatrix.needsUpdate=!0,this.slimeFaceMesh.count=d.length,this.slimeFaceMesh.instanceMatrix.needsUpdate=!0)}o<l&&(r.position.set(this.hero.x,.02,this.hero.z),r.rotation.set(-Math.PI/2,0,0),r.scale.setScalar(1.1*Cs),r.updateMatrix(),this.shadowMesh.setMatrixAt(o,r.matrix),o++);for(const c of this.bosses)!c.alive||o>=l||(r.position.set(c.x,.025,c.z),r.rotation.set(-Math.PI/2,0,0),r.scale.setScalar(c.radius*2.1),r.updateMatrix(),this.shadowMesh.setMatrixAt(o,r.matrix),o++);this.shadowMesh.count=o,this.shadowMesh.instanceMatrix.needsUpdate=!0}damageHero(t,e=.75){var s,r;if(this.hero.invuln>0)return;let n=t;if(this.shield>0){const a=Math.min(this.shield,n);this.shield-=a,n-=a,this.burst(this.hero.x,this.hero.z,.8,16765788,6)}n>0&&(this.hp=Math.max(0,this.hp-n)),this.hero.invuln=Math.max(this.hero.invuln,e),this.hero.hurtFlash=.4,this.camShake=Math.min(.5,this.camShake+.28),(r=(s=this.sfx)==null?void 0:s.hurt)==null||r.call(s)}updateProjectiles(t){const e=[];for(const a of this.projectiles)if(a.life-=t,!(a.life<=0)){if(a.homing){const o=this.nearestEnemy(a.x,a.z,9);if(o){const l=Math.atan2(o.x-a.x,o.z-a.z),c=Math.hypot(a.vx,a.vz),h=Math.atan2(a.vx,a.vz);let d=l-h;for(;d>Math.PI;)d-=Ge;for(;d<-Math.PI;)d+=Ge;const f=ui(d,-a.homing*t,a.homing*t),u=h+f;a.vx=Math.sin(u)*c,a.vz=Math.cos(u)*c}}a.x+=a.vx*t,a.z+=a.vz*t,a.trailT=(a.trailT||0)+t,a.trailT>.03&&(a.trailT=0,this.trail.emit(a.x,a.y,a.z,a.r*3.4,a.color,.2),this.rng()<.35&&this.spark(a.x,a.y,a.z,a.kind,1));for(const o of this.enemies){if(!o.active||a.hits.has(o))continue;const l=(o.radius+a.r)**2;if(Nn(a.x,a.z,o.x,o.z)<l){if(a.hits.add(o),this.hitEnemy(o,a.dmg,{crit:a.crit,element:a.kind}),a.burn&&(o.burnT=Math.max(o.burnT,2.2)),a.slow&&(o.slowT=Math.max(o.slowT,1.4)),a.push&&this.pushEnemy(o,a.x,a.z,a.push),a.bounces&&a.bounces>0){const c=this.nearestEnemyExcluding(a.x,a.z,8,a.hits);if(c){const h=Math.atan2(c.x-a.x,c.z-a.z),d=Math.hypot(a.vx,a.vz);a.vx=Math.sin(h)*d,a.vz=Math.cos(h)*d,a.bounces--,a.life=Math.max(a.life,.6),a.hits=new Set(a.hits);continue}}if(a.pierce>0)a.pierce--;else{a.life=0;break}}}if(!(a.life<=0)){for(const o of this.bosses)if(!(!o.alive||a.hits.has(o))&&Nn(a.x,a.z,o.x,o.z)<(o.radius+a.r)**2)if(a.hits.add(o),this.hitEnemy(o,a.dmg,{crit:a.crit,element:a.kind}),a.burn&&(o.burnT=Math.max(o.burnT,2.2)),a.slow&&(o.slowT=Math.max(o.slowT,1.4)),a.pierce>0)a.pierce--;else{a.life=0;break}a.life>0&&e.push(a)}}this.projectiles=e;const n=new Ie,s=this.camera.quaternion,r=Math.min(this.projectiles.length,180);this.projMesh.count=r,this.projGlow.count=r;for(let a=0;a<r;a++){const o=this.projectiles[a],l=1+Math.sin(this.time*22+a)*.12,c=il(o.color);n.position.set(o.x,o.y,o.z),n.rotation.set(0,Math.atan2(o.vx,o.vz),0),n.scale.set(o.r*.85*l,o.r*.85*l,o.r*2.2*l),n.updateMatrix(),this.projMesh.setMatrixAt(a,n.matrix),this.projMesh.instanceColor.setXYZ(a,.85+c.r*.5,.85+c.g*.5,.85+c.b*.5),n.position.set(o.x,o.y,o.z),n.quaternion.copy(s),n.scale.setScalar(o.r*4.2*l),n.updateMatrix(),this.projGlow.setMatrixAt(a,n.matrix),this.projGlow.instanceColor.setXYZ(a,c.r,c.g,c.b)}this.projMesh.instanceMatrix.needsUpdate=!0,this.projMesh.instanceColor.needsUpdate=!0,this.projGlow.instanceMatrix.needsUpdate=!0,this.projGlow.instanceColor.needsUpdate=!0}nearestEnemyExcluding(t,e,n,s){let r=null,a=n*n;for(const o of this.enemies){if(!o.active||s.has(o))continue;const l=Nn(t,e,o.x,o.z);l<a&&(a=l,r=o)}return r}updateBosses(t){for(const e of[...this.bosses])e.alive&&this.updateBoss(e,t)}updateBoss(t,e){t.flash=Math.max(0,t.flash-e),t.slowT>0&&(t.slowT-=e);const n=this.hero.x,s=this.hero.z,r=n-t.x,a=s-t.z,o=Math.hypot(r,a)||1;if(t.burnT>0||t.poisonT>0){const l=t.burnT>0?"fire":"forest";if(t.burnT=Math.max(0,t.burnT-e),t.poisonT=Math.max(0,t.poisonT-e),t.dotT=(t.dotT||0)+e,t.dotT>.4&&(t.dotT=0,this.hitEnemy(t,this.stats.atk*.16,{element:l}),!t.alive))return}if(t.state==="walk"){const l=t.fly?3:.2,c=t.radius+Sn+l;if(t.facing=Math.atan2(r,a),o>c){const h=t.speed*(t.slowT>0?.5:1);t.x+=r/o*h*e,t.z+=a/o*h*e}t.touchCd=Math.max(0,(t.touchCd||0)-e),o<t.radius+Sn+.3&&t.touchCd<=0&&this.hero.invuln<=0&&this.hp>0&&(this.damageHero(t.dmg*.55),t.touchCd=1.2),t.pose=0,t.atkCd-=e,t.atkCd<=0&&o<=14&&this.startBossMove(t,o)}else if(t.state==="windup"){t.t-=e;const l=t.move.windup>0?ui(1-t.t/t.move.windup,0,1):1;t.pose=-l,t.t<=0&&(t.state="strike",t.t=t.move.active,t.pose=1,this.strikeBossMove(t))}else t.state==="strike"?(t.t-=e,t.pose=1,t.dashing&&this.updateBossDash(t,e),t.spiraling&&this.updateBossSpiral(t,e),t.t<=0&&(t.state="recover",t.t=t.move.recover)):t.state==="recover"&&(t.t-=e,t.pose=ui(t.t/Math.max(.001,t.move.recover),0,1),t.t<=0&&(t.state="walk",t.pose=0,t.atkCd=.5+this.rng()*.5));(t.kx||t.kz)&&(t.x+=t.kx*e,t.z+=t.kz*e,t.kx*=.85,t.kz*=.85,Math.abs(t.kx)<.02&&(t.kx=0),Math.abs(t.kz)<.02&&(t.kz=0));for(const l of Object.keys(t.cds))t.cds[l]>0&&(t.cds[l]=Math.max(0,t.cds[l]-e));if(this.separateBossFromHero(t),t.group){const l=t.homeY+Math.sin(this.time*2+t.bob)*(t.fly?.16:.05);t.group.position.set(t.x,t.dashing&&t.dashing.arc?t.group.position.y:l,t.z),t.group.rotation.y=t.facing}this.applyBossPose(t)}separateBossFromHero(t){const e=t.radius+Sn+.2,n=t.x-this.hero.x,s=t.z-this.hero.z,r=Math.hypot(n,s);if(r>=e)return;const a=r>.001?n/r:Math.sin(t.facing||0),o=r>.001?s/r:Math.cos(t.facing||0);t.x=this.hero.x+a*e,t.z=this.hero.z+o*e}startBossMove(t,e,n=null){var l,c,h;const s=pf(t.kind),r=n?s.filter(d=>d.id===n):s.filter(d=>(t.cds[d.id]||0)<=0&&e<=d.range);if(!r.length){t.atkCd=.45;return}const a=r.find(d=>d.id!==t.lastMoveId)||r[0];t.move=a,t.lastMoveId=a.id,t.state="windup",t.t=a.windup,t.pose=0,t.facing=Math.atan2(this.hero.x-t.x,this.hero.z-t.z),t.tx=this.hero.x,t.tz=this.hero.z;const o=(l=a.color)!=null?l:16738876;if(a.shape==="circle"||a.shape==="cone"||a.shape==="line"||a.shape==="laser"){const d=a.shape==="cone"||a.shape==="line"||a.shape==="laser";t.telegraph=this.telegraph.spawn({shape:a.shape,x:d?t.x:t.tx,z:d?t.z:t.tz,angle:t.facing,radius:a.radius||2.5,arc:a.arc||Ge,length:a.length||8,width:a.width||1.6,dur:a.windup,color:o})}this.onEvent("bossAttack",{name:t.name,move:a.name}),(h=(c=this.sfx)==null?void 0:c.boss)==null||h.call(c)}strikeBossMove(t){var r;const e=t.move;if(!e)return;const n=t.dmg*(e.dmgMul||1),s=(r=e.color)!=null?r:16738876;switch(t.telegraph&&t.telegraph.life>0&&(t.telegraph.life=Math.min(t.telegraph.life,.09)),e.effect){case"slam":this.bossStrikeCircle(t.tx,t.tz,e.radius,n,s);break;case"dualslam":this.bossStrikeCircle(t.x+Math.sin(t.facing)*1.7,t.z+Math.cos(t.facing)*1.7,e.radius*.8,n*.85,s),this.bossStrikeCircle(t.tx,t.tz,e.radius,n,s);break;case"leap":t.dashing={fromX:t.x,fromZ:t.z,toX:t.tx,toZ:t.tz,t:0,dur:e.active,radius:e.radius,dmg:n,color:s,arc:!0,hit:!1};{const a=t.tx-t.x,o=t.tz-t.z,l=Math.hypot(a,o);if(l>.01){const c=t.radius+Sn+.5;t.dashing.toX=t.tx-a/l*c,t.dashing.toZ=t.tz-o/l*c}}break;case"summon":{const a=e.minions||[["goblin",3]];for(const[o,l]of a)for(let c=0;c<l;c++){const h=this.rng()*Ge,d=1.5+this.rng()*1.8,f=this.spawnEnemy(o,{x:t.x+Math.cos(h)*d,z:t.z+Math.sin(h)*d});f&&this.burst(f.x,f.z,.6,s,6)}this.spawnRing(t.x,t.z,s,.55,3,.6),this.burst(t.x,t.z,1.6,s,18);break}case"sweep":{this.bossConeHit(t,e.arc,e.radius,n),this.spawnRing(t.x,t.z,s,.4,e.radius,.6);for(let a=0;a<10;a++){const o=t.facing+(this.rng()-.5)*e.arc,l=e.radius*(.55+this.rng()*.45);this.burst(t.x+Math.sin(o)*l,t.z+Math.cos(o)*l,.8,s,3)}this.camShake=Math.min(.7,this.camShake+.22);break}case"dash":{t.dashing={fromX:t.x,fromZ:t.z,toX:t.x+Math.sin(t.facing)*e.length,toZ:t.z+Math.cos(t.facing)*e.length,t:0,dur:e.active,width:e.width,dmg:n,color:s,line:!0,hit:!1},this.trail.emit(t.x,1.2,t.z,2.4,s,.4);break}case"volley":{const a=e.shots||5,o=e.spread||.5;for(let l=0;l<a;l++){const c=t.facing+(a>1?(l-(a-1)/2)*(o/(a-1)):0);this.fireEnemyBullet(t.x+Math.sin(c)*.8,t.z+Math.cos(c)*.8,c,e.bulletSpeed||6,n,s,.26)}this.spawnRing(t.x,t.z,s,.35,2,.5);break}case"eruption":{const a=e.strikes||4;for(let o=0;o<a;o++){const l=o/a*Ge+this.rng()*.6,c=o===0?0:1.4+this.rng()*2.4,h=this.hero.x+Math.sin(l)*c,d=this.hero.z+Math.cos(l)*c;this.spawnStrike(h,d,e.radius,n,s,.45+o*.16)}break}case"spiral":t.spiraling={t:0,dur:e.active,interval:e.active/Math.max(1,e.shots||12),acc:0,fired:0,shots:e.shots||12,dmg:n,speed:e.bulletSpeed||5.2,color:s};break;case"nova":{this.bossStrikeCircle(t.x,t.z,e.radius,n,s),this.spawnRing(t.x,t.z,16777215,.5,e.radius*.75,.5);break}case"spears":{const a=e.strikes||3;for(let o=0;o<a;o++){const l=t.facing+(o-(a-1)/2)*.7;this.spawnStrike(this.hero.x+Math.sin(l)*1.6,this.hero.z+Math.cos(l)*1.6,e.radius,n,s,.4+o*.18)}break}case"blink":{const a=t.x,o=t.z,l=Math.atan2(this.hero.x-t.x,this.hero.z-t.z)+(this.rng()<.5?1:-1)*1.9;t.x=ui(this.hero.x+Math.sin(l)*2.8,-55,55),t.z=ui(this.hero.z+Math.cos(l)*2.8,-55,55),t.facing=Math.atan2(this.hero.x-t.x,this.hero.z-t.z),this.spawnRing(a,o,s,.4,2.2,.5),this.spawnRing(t.x,t.z,s,.4,2.2,.5),this.burst(t.x,t.z,1.2,s,12),this.bossConeHit(t,e.arc,e.radius,n);break}case"breath3":{const a=Math.max(1,e.shots||3),o=e.spread||.5,l=e.bulletSpeed||6.4;for(let c=0;c<a;c++){const h=t.facing+(c-(a-1)/2)*o*.62;this.fireEnemyBullet(t.x+Math.sin(h)*.9,t.z+Math.cos(h)*.9,h,l,n,s,.32)}for(let c=0;c<a;c++){const h=t.facing+(c-(a-1)/2)*o;this.fireEnemyBullet(t.x+Math.sin(h)*1.4,t.z+Math.cos(h)*1.4,h,l*.82,n*.75,s,.3)}this.spawnRing(t.x,t.z,s,.55,2.2,.45);break}case"zone":{const a=Math.max(1,e.pools||2);for(let o=0;o<a;o++){const l=o/a*Ge+this.rng()*.5,c=o===0?0:1.8+this.rng()*2.2;this.spawnZone(this.hero.x+Math.sin(l)*c,this.hero.z+Math.cos(l)*c,e.radius||2.2,n,s,e.life||4,e.slow||0,.55+o*.12)}this.spawnRing(t.x,t.z,s,.3,2,.5);break}case"chain":{this.chains.push({links:Math.max(1,e.links||4),fired:0,acc:0,gap:e.gap||.3,radius:e.radius||1.6,dmg:n,color:s});break}case"ringstrikes":{const a=Math.max(3,e.strikes||8),o=e.ring||4.2;for(let l=0;l<a;l++){const c=l/a*Ge+this.rng()*.18;this.spawnStrike(t.x+Math.sin(c)*o,t.z+Math.cos(c)*o,e.radius||1.6,n,s,.4+l*.055)}this.spawnRing(t.x,t.z,s,.5,o,.6);break}case"shockwave":{const a=Math.max(1,e.waves||1);for(let o=0;o<a;o++)this.spawnShockwave(t.x,t.z,e.radius*1.9+o*2.4,n,s,8.5,o*.42);this.spawnRing(t.x,t.z,s,.4,e.radius,.5),this.camShake=Math.min(.9,this.camShake+.25);break}case"laser":{this.spawnLaser(t,e,n,s);break}case"pull":{this.spawnPull(t,e,n,s);break}case"rift":{const a=Math.max(2,e.rifts||5);this.spawnStrike(this.hero.x,this.hero.z,e.radius*1.2,n,s,.5);for(let o=0;o<a-1;o++){const l=o/(a-1)*Ge+this.rng()*.4,c=2+this.rng()*3.6;this.spawnStrike(this.hero.x+Math.sin(l)*c,this.hero.z+Math.cos(l)*c,e.radius,n,s,.75+o*.1)}this.spawnRing(t.x,t.z,s,.6,2.4,.6);break}}t.cds[e.id]=e.cd}updateBossDash(t,e){const n=t.dashing;n.t+=e;const s=Math.min(1,n.t/n.dur);t.x=dr(n.fromX,n.toX,s),t.z=dr(n.fromZ,n.toZ,s),n.arc&&t.group&&(t.group.position.y=t.homeY+Math.sin(s*Math.PI)*1.5),n.hit||(n.line?this.pointNearSegment(this.hero.x,this.hero.z,n.fromX,n.fromZ,n.toX,n.toZ)<n.width+Sn&&(n.hit=!0,this.damageHero(n.dmg)):Nn(t.x,t.z,this.hero.x,this.hero.z)<(n.radius+Sn)**2&&(n.hit=!0,this.damageHero(n.dmg))),s>=1&&(n.arc?this.bossStrikeCircle(t.x,t.z,n.radius,n.dmg*.8,n.color):n.line&&this.burst(t.x,t.z,1.4,n.color,12),t.dashing=null)}updateBossSpiral(t,e){const n=t.spiraling;for(n.t+=e,n.acc+=e;n.fired<n.shots&&n.acc>=n.interval;){n.acc-=n.interval;const s=n.fired*.85+this.rng()*.2;this.fireEnemyBullet(t.x+Math.sin(s)*.9,t.z+Math.cos(s)*.9,s,n.speed,n.dmg,n.color,.24),n.fired++}n.t>=n.dur&&(t.spiraling=null)}spawnStrike(t,e,n,s,r,a){this.strikes.push({x:t,z:e,radius:n,dmg:s,color:r,t:a,telegraph:this.telegraph.spawn({shape:"circle",x:t,z:e,radius:n,dur:a,color:r})})}updateStrikes(t){if(!this.strikes.length)return;const e=[];for(const n of this.strikes)n.t-=t,n.t<=0?this.bossStrikeCircle(n.x,n.z,n.radius,n.dmg,n.color):e.push(n);this.strikes=e}spawnZone(t,e,n,s,r,a=4,o=0,l=.5){if(this.zones.length>24)return null;this.telegraph.spawn({shape:"circle",x:t,z:e,radius:n,dur:l,color:r});const c=new U(new bn(1,28),new Yt({color:r,transparent:!0,opacity:0,blending:te,depthWrite:!1,toneMapped:!1}));c.rotation.x=-Math.PI/2,c.position.set(t,.055,e),c.scale.setScalar(n),this.scene.add(c);const h={x:t,z:e,radius:n,dmg:s,color:r,life:a,t:-l,slow:o,mesh:c,tick:0};return this.zones.push(h),h}updateZones(t){if(!this.zones.length)return;const e=[];for(const n of this.zones){if(n.t+=t,n.t<0){e.push(n);continue}if(n.t>=n.life){this.scene.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material.dispose();continue}n.mesh.material.opacity=.14+Math.min(.12,n.t*.1)+Math.sin(this.time*3.4)*.04,n.mesh.rotation.z+=t*.35;const s=Nn(n.x,n.z,this.hero.x,this.hero.z)<(n.radius+Sn)**2;s&&n.slow&&(this.hero.slowT=Math.max(this.hero.slowT,.2)),n.tick-=t,s&&n.tick<=0&&this.hp>0&&(n.tick=.55,this.damageHero(n.dmg),this.flare.emit(this.hero.x,.5,this.hero.z,n.radius*.5,n.color,.2,1)),e.push(n)}this.zones=e}clearZones(){var t;for(const e of this.zones||[])(t=this.scene)==null||t.remove(e.mesh),e.mesh.geometry.dispose(),e.mesh.material.dispose();this.zones=[]}clearHazards(){var t,e,n;this.clearZones();for(const s of this.lasers||[])(t=this.scene)==null||t.remove(s.mesh),s.mesh.geometry.dispose(),s.mesh.material.dispose();for(const s of this.pulls||[])(e=this.scene)==null||e.remove(s.mesh),(n=this.scene)==null||n.remove(s.core),s.mesh.geometry.dispose(),s.mesh.material.dispose(),s.core.geometry.dispose(),s.core.material.dispose();this.zones=[],this.lasers=[],this.pulls=[],this.shockwaves=[],this.chains=[]}spawnShockwave(t,e,n,s,r,a=8.5,o=0){this.shockwaves.push({x:t,z:e,r:0,maxR:n,dmg:s,color:r,speed:a,delay:o,hit:!1,emit:0}),this.spawnRing(t,e,r,.35,Math.max(1.2,n*.35),.4)}updateShockwaves(t){if(!this.shockwaves.length)return;const e=[];for(const n of this.shockwaves){if(n.delay>0){n.delay-=t,e.push(n);continue}n.r+=n.speed*t,n.emit-=t,n.emit<=0&&(n.emit=.07,this.spawnRing(n.x,n.z,n.color,.28,n.r,.22));const s=Math.hypot(this.hero.x-n.x,this.hero.z-n.z);!n.hit&&Math.abs(s-n.r)<.55+Sn&&(n.hit=!0,this.damageHero(n.dmg),this.camShake=Math.min(.9,this.camShake+.18)),n.r<n.maxR&&e.push(n)}this.shockwaves=e}updateChains(t){if(!this.chains.length)return;const e=[];for(const n of this.chains){for(n.acc+=t;n.fired<n.links&&n.acc>=n.fired*n.gap;)this.spawnStrike(this.hero.x,this.hero.z,n.radius,n.dmg,n.color,.4),this.spawnRing(this.hero.x,this.hero.z,n.color,.25,n.radius*.7,.4),n.fired++;n.fired<n.links&&e.push(n)}this.chains=e}spawnLaser(t,e,n,s){var l;const r=e.length||14,a=e.width||.9,o=new U(new Ee(1,1,1),new Yt({color:s,transparent:!0,opacity:.7,blending:te,depthWrite:!1,toneMapped:!1}));o.scale.set(a*1.5,.045,r),o.position.y=.12,this.scene.add(o),this.lasers.push({boss:t,mesh:o,angle:t.facing,rate:e.turnRate||1.2,t:0,dur:e.active||2,length:r,width:a,dmg:n,color:s,hitCd:0}),(l=this.onEvent)==null||l.call(this,"bossAttack",{name:t.name,move:e.name})}updateLasers(t){if(!this.lasers.length)return;const e=[];for(const n of this.lasers){const s=n.boss;if(!s||!s.alive){this.scene.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material.dispose();continue}n.t+=t,n.angle+=n.rate*t,n.mesh.position.set(s.x+Math.sin(n.angle)*n.length*.5,.12,s.z+Math.cos(n.angle)*n.length*.5),n.mesh.rotation.y=n.angle,n.mesh.material.opacity=.45+Math.sin(n.t*18)*.2,n.hitCd-=t,n.hitCd<=0&&this.pointNearSegment(this.hero.x,this.hero.z,s.x,s.z,s.x+Math.sin(n.angle)*n.length,s.z+Math.cos(n.angle)*n.length)<n.width+Sn&&(n.hitCd=.34,this.damageHero(n.dmg),this.burst(this.hero.x,this.hero.z,.5,n.color,4)),n.t<n.dur?e.push(n):(this.scene.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material.dispose())}this.lasers=e}spawnPull(t,e,n,s){const r=new U(new He(1,.08,6,30),new Yt({color:s,transparent:!0,opacity:.7,blending:te,depthWrite:!1,toneMapped:!1}));r.rotation.x=-Math.PI/2,r.position.set(t.x,.1,t.z),r.scale.setScalar(e.radius||4),this.scene.add(r);const a=new U(new re(.5,12,10),new Yt({color:328204,toneMapped:!1}));a.position.set(t.x,1,t.z),this.scene.add(a),this.pulls.push({x:t.x,z:t.z,radius:e.radius||4,strength:e.pull||5,t:0,dur:e.active||1.2,dmg:n,color:s,mesh:r,core:a})}updatePulls(t){if(!this.pulls.length)return;const e=[];for(const n of this.pulls){n.t+=t;const s=n.x-this.hero.x,r=n.z-this.hero.z,a=Math.hypot(s,r);if(a>.4&&a<n.radius*2.6){const o=n.strength*.6*t/a;this.hero.x+=s*o,this.hero.z+=r*o}n.mesh.rotation.z+=t*2.4,n.mesh.scale.setScalar(n.radius*(.7+Math.sin(n.t*5)*.1+n.t*.12)),n.core.scale.setScalar(1+Math.sin(n.t*9)*.18),n.t>=n.dur?(this.bossStrikeCircle(n.x,n.z,n.radius,n.dmg,n.color),this.scene.remove(n.mesh),this.scene.remove(n.core),n.mesh.geometry.dispose(),n.mesh.material.dispose(),n.core.geometry.dispose(),n.core.material.dispose()):e.push(n)}this.pulls=e}bossStrikeCircle(t,e,n,s,r){var a,o;this.hp>0&&Nn(t,e,this.hero.x,this.hero.z)<(n+Sn)**2&&this.damageHero(s),this.flare.emit(t,.9,e,n*1.7,16777215,.2,1),this.spawnRing(t,e,16777215,.24,n*1.02,.9),this.spawnRing(t,e,r,.5,n,.7),this.flare.emit(t,.7,e,n*.85,r,.3,1),this.burst(t,e,Math.min(2.2,.5+n*.4),r,Math.round(8+n*3)),this.camShake=Math.min(.9,this.camShake+.2+n*.03),(o=(a=this.sfx)==null?void 0:a.zap)==null||o.call(a)}bossConeHit(t,e,n,s){const r=this.hero.x-t.x,a=this.hero.z-t.z;if(Math.hypot(r,a)>n+Sn)return!1;let l=Math.atan2(r,a)-t.facing;for(;l>Math.PI;)l-=Ge;for(;l<-Math.PI;)l+=Ge;return Math.abs(l)>e/2+.1?!1:(this.damageHero(s),!0)}pointNearSegment(t,e,n,s,r,a){const o=r-n,l=a-s,c=o*o+l*l||1,h=ui(((t-n)*o+(e-s)*l)/c,0,1),d=n+o*h,f=s+l*h;return Math.hypot(t-d,e-f)}applyBossPose(t){const e=t.parts||{};if(!t.group)return;const n=Pa*(t.scaleMul||1),s=this.time,r=t.pose||0,a=Math.max(0,-r),o=Math.max(0,r),l=t.fly?o*.05:o*.12;switch(t.group.scale.set(n*(1+o*.06),n*(1-l+a*.03),n*(1+o*.06)),t.kind){case"goblin-king":e.clubArm&&(e.clubArm.rotation.y=-1.3*a+1.25*o,e.clubArm.rotation.x=-.2-a*.45+o*.35),e.headClub&&(e.headClub.rotation.y=s*1.2),t.group.rotation.x=o*.16,t.group.position.y+=o*.02;break;case"bone-knight":e.swordArm&&(e.swordArm.rotation.y=-1.1*a+1.25*o,e.swordArm.rotation.x=a*.55+o*.25),t.group.rotation.x=o*.14;break;case"magma-golem":e.armL&&(e.armL.rotation.x=-.1-a*1.2+o*1.05),e.armR&&(e.armR.rotation.x=-.1-a*1.2+o*1.05),t.group.rotation.x=o*.1;break;case"storm-wyvern":e.wingL&&(e.wingL.rotation.z=.15+Math.sin(s*5.5)*.35-a*.5+o*.7,e.wingL.rotation.x=-a*.3),e.wingR&&(e.wingR.rotation.z=-.15-Math.sin(s*5.5)*.35+a*.5-o*.7,e.wingR.rotation.x=-a*.3),e.tail&&(e.tail.rotation.y=Math.sin(s*1.6)*.3),t.group.rotation.x=a*.35-o*.3;break;case"frost-lich":e.staffArm&&(e.staffArm.rotation.x=-.1-a*1+o*.85,e.staffArm.rotation.z=-a*.12),e.crown&&(e.crown.rotation.y=s*2.2),t.group.rotation.x=o*.08;break;case"abyss-hydra":e.neckC&&(e.neckC.rotation.x=-a*.55-o*.35),e.neckL&&(e.neckL.rotation.x=-a*.4+o*.3,e.neckL.rotation.y=Math.sin(s*1.8)*.12),e.neckR&&(e.neckR.rotation.x=-a*.4+o*.3,e.neckR.rotation.y=-Math.sin(s*1.8)*.12),e.tail&&(e.tail.rotation.y=Math.sin(s*1.4)*.28),t.group.rotation.x=o*.08;break;case"dune-scorpion":e.clawL&&(e.clawL.rotation.y=-a*.7+o*.9),e.clawR&&(e.clawR.rotation.y=a*.7-o*.9),e.tail&&(e.tail.rotation.x=-a*.45+o*.55,e.tail.rotation.y=Math.sin(s*1.5)*.2),t.group.rotation.x=o*.1;break;case"thunder-griffin":e.wingL&&(e.wingL.rotation.z=.12+Math.sin(s*6)*.3-a*.55+o*.75,e.wingL.rotation.x=-a*.25),e.wingR&&(e.wingR.rotation.z=-.12-Math.sin(s*6)*.3+a*.55-o*.75,e.wingR.rotation.x=-a*.25),e.head&&(e.head.rotation.x=-a*.35+o*.45),t.group.rotation.x=a*.25-o*.22;break;case"iron-titan":e.armL&&(e.armL.rotation.x=-a*.5+o*.9),e.armR&&(e.armR.rotation.x=-a*.5+o*.9),e.head&&(e.head.rotation.y=Math.sin(s*.9)*.15),t.group.rotation.x=o*.09;break;case"void-dragon":e.wingL&&(e.wingL.rotation.z=.1+Math.sin(s*5)*.28-a*.5+o*.65,e.wingL.rotation.x=-a*.28),e.wingR&&(e.wingR.rotation.z=-.1-Math.sin(s*5)*.28+a*.5-o*.65,e.wingR.rotation.x=-a*.28),e.head&&(e.head.rotation.x=-a*.3+o*.4),e.tail&&(e.tail.rotation.y=Math.sin(s*1.5)*.25),t.group.rotation.x=a*.18-o*.2;break}e.aura&&(e.aura.rotation.z=s*.8,e.aura.scale.setScalar(1+Math.sin(s*3)*.07+o*.12)),e.ring&&(e.ring.rotation.z=s*.6),e.heart&&e.heart.scale.setScalar(1+Math.sin(s*4)*.08+o*.15),e.shards&&e.shards.forEach((c,h)=>{c.rotation.y=s*.7+h,c.rotation.x=Math.sin(s*.9+h)*.4,c.position.y=c.position.y||0}),e.pool&&(e.pool.material.opacity=.16+Math.sin(s*2.4)*.06+o*.1),t.telegraph&&t.state==="windup"&&t.telegraph.root.visible&&(t.telegraph.root.rotation.y=t.facing)}fireEnemyBullet(t,e,n,s,r,a,o=.22){if(this.bullets.length>170)return null;const l={x:t,z:e,vx:Math.sin(n)*s,vz:Math.cos(n)*s,life:2.9,dmg:r,r:o,color:a!=null?a:16731501,t:0};return this.bullets.push(l),this.flare.emit(t,.8,e,.45,l.color,.16,1),l}updateBullets(t){var r,a,o;const e=[];for(const l of this.bullets)l.life-=t,l.x+=l.vx*t,l.z+=l.vz*t,l.t=(l.t||0)+t,l.t>.05&&(l.t=0,this.trail.emit(l.x,.7,l.z,.7,(r=l.color)!=null?r:16731501,.22)),Nn(l.x,l.z,this.hero.x,this.hero.z)<(l.r+Sn)**2&&(this.damageHero(l.dmg),this.flare.emit(l.x,.6,l.z,.7,(a=l.color)!=null?a:16734842,.24,1),l.life=0),l.life>0&&e.push(l);this.bullets=e;const n=new Ie,s=Math.min(this.bullets.length,180);this.bulletMesh.count=s;for(let l=0;l<s;l++){const c=this.bullets[l];n.position.set(c.x,.72,c.z);const h=1+Math.sin(this.time*18+l)*.14;n.scale.setScalar(c.r*1.7*h),n.rotation.set(0,this.time*8+l,0),n.updateMatrix(),this.bulletMesh.setMatrixAt(l,n.matrix);const d=il((o=c.color)!=null?o:16731501);this.bulletMesh.instanceColor.setXYZ(l,d.r*1.6,d.g*1.6,d.b*1.6)}this.bulletMesh.instanceMatrix.needsUpdate=!0,this.bulletMesh.instanceColor.needsUpdate=!0}updateGems(t){var a,o;const e=this.stats.magnet,n=[],s=new Ie;let r=0;for(const l of this.gems){l.t+=t;const c=this.hero.x-l.x,h=this.hero.z-l.z,d=Math.hypot(c,h)||1;if(d<e){const f=6+(1-d/e)*26;l.x+=c/d*f*t,l.z+=h/d*f*t}if(d<.45){this.addXp(l.value),this.spark(l.x,.8,l.z,this.stats.element,2),(o=(a=this.sfx)==null?void 0:a.pickup)==null||o.call(a);continue}if(r<320){s.position.set(l.x,.34+Math.sin(l.t*4+l.x)*.06,l.z),s.rotation.set(0,l.t*2.4,0),s.scale.setScalar(l.value>=5?.17:l.value>=2?.13:.1),s.updateMatrix(),this.gemMesh.setMatrixAt(r,s.matrix);const f=l.value>=5?16765788:l.value>=2?9430783:10483164,u=il(f);this.gemMesh.instanceColor.setXYZ(r,u.r,u.g,u.b),s.position.set(l.x,.18,l.z),s.quaternion.copy(this.camera.quaternion),s.scale.setScalar(l.value>=5?1:.7),s.updateMatrix(),this.gemGlow.setMatrixAt(r,s.matrix),this.gemGlow.instanceColor.setXYZ(r,u.r,u.g,u.b),r++}l.t<90&&n.push(l)}this.gems=n,this.gemMesh.count=r,this.gemGlow.count=r,this.gemMesh.instanceMatrix.needsUpdate=!0,this.gemGlow.instanceMatrix.needsUpdate=!0,this.gemGlow.instanceColor.needsUpdate=!0,this.gemMesh.instanceColor&&(this.gemMesh.instanceColor.needsUpdate=!0)}addXp(t){for(this.xp+=t*this.stats.xpMul;this.xp>=this.xpNeed;)this.xp-=this.xpNeed,this.level++,this.xpNeed=Fu(this.level),this.pendingLevels++;this.pendingLevels>0&&!this.levelupOpen&&this.openLevelUp()}openLevelUp(){var e,n;this.levelupOpen=!0,this.paused=!0,(n=(e=this.sfx)==null?void 0:e.levelup)==null||n.call(e);const t=hM(this.levels,this.level,this.rng,3);this.onLevelUp(t,this.level)}takeUpgrade(t){if(gf[t]){if(this.levels[t]=(this.levels[t]||0)+1,t==="maxhp"){const n=this.maxHp;this.stats=Ds(this.dragon,{perms:this.perms,run:{levels:this.levels}}),this.maxHp=this.stats.maxHp,this.hp=Math.min(this.maxHp,this.hp+(this.maxHp-n)+this.maxHp*.1)}else this.stats=Ds(this.dragon,{perms:this.perms,run:{levels:this.levels}}),this.maxHp=this.stats.maxHp;this.pendingLevels=Math.max(0,this.pendingLevels-1),this.levelupOpen=!1,this.pendingLevels>0?setTimeout(()=>{!this.levelupOpen&&!this.ended&&this.openLevelUp()},260):(this.paused=!1,this.last=performance.now())}}spark(t,e,n,s,r=1){var l;const a=typeof s=="string"&&((l=zn[s])==null?void 0:l.color)||"#ffffff",o=new kt(a);for(let c=0;c<r;c++){const h=this.particles[this.particleCursor];this.particleCursor=(this.particleCursor+1)%this.particles.length,h.x=t+(this.rng()-.5)*.3,h.y=e+(this.rng()-.5)*.3,h.z=n+(this.rng()-.5)*.3,h.vx=(this.rng()-.5)*3.2,h.vy=this.rng()*2.4+.4,h.vz=(this.rng()-.5)*3.2,h.life=.35+this.rng()*.3,h.max=h.life,h.r=o.r,h.g=o.g,h.b=o.b,h.grav=-5}}burst(t,e,n,s,r=10){const a=new kt(s);for(let o=0;o<r;o++){const l=this.particles[this.particleCursor];this.particleCursor=(this.particleCursor+1)%this.particles.length;const c=this.rng()*Ge,h=(1.5+this.rng()*5)*n;l.x=t,l.y=.5+this.rng()*.7,l.z=e,l.vx=Math.cos(c)*h,l.vy=1+this.rng()*3.5*n,l.vz=Math.sin(c)*h,l.life=.3+this.rng()*.45,l.max=l.life,l.r=a.r,l.g=a.g,l.b=a.b,l.grav=-7}}updateParticles(t){const e=this.particleGeo.attributes.position.array,n=this.particleGeo.attributes.color.array;for(let s=0;s<this.particles.length;s++){const r=this.particles[s];if(r.life>0){r.life-=t,r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t,r.vy+=r.grav*t;const a=Math.max(0,r.life/r.max);e[s*3]=r.x,e[s*3+1]=r.y,e[s*3+2]=r.z,n[s*3]=r.r*a,n[s*3+1]=r.g*a,n[s*3+2]=r.b*a,r.life<=0&&(e[s*3+1]=-999,n[s*3]=n[s*3+1]=n[s*3+2]=0)}}this.particleGeo.attributes.position.needsUpdate=!0,this.particleGeo.attributes.color.needsUpdate=!0}spawnRing(t,e,n,s,r,a=.4){this.rings.spawn(t,e,n,s,r,a)}updateRings(t){this.rings.update(t),this.boltLife>0&&(this.boltLife-=t,this.bolts.material.opacity=Math.max(0,this.boltLife/.28)*.9,this.boltLife<=0&&(this.bolts.visible=!1));for(const e of this.beams.children){if(!e.visible)continue;e.userData.life-=t;const n=Math.max(0,e.userData.life/e.userData.max);e.material.opacity=n*.9,e.scale.z=e.userData.len*(1-n*.3),e.userData.life<=0&&(e.visible=!1)}}drawBolts(t,e){let n=0;for(let s=0;s<t.length;s+=2){const r=t[s],a=t[s+1],o=4;let l=r[0],c=r[1],h=r[2];for(let d=1;d<=o;d++){const f=d/o,u=d===o?0:.35,p=dr(r[0],a[0],f)+(this.rng()-.5)*u,v=dr(r[1],a[1],f)+(this.rng()-.5)*u,m=dr(r[2],a[2],f)+(this.rng()-.5)*u;n+5<this.boltPos.length&&(this.boltPos[n++]=l,this.boltPos[n++]=c,this.boltPos[n++]=h,this.boltPos[n++]=p,this.boltPos[n++]=v,this.boltPos[n++]=m),l=p,c=v,h=m}}for(;n<this.boltPos.length;n++)this.boltPos[n]=0;this.boltGeo.attributes.position.needsUpdate=!0,this.bolts.visible=!0,this.bolts.material.opacity=.9,this.boltLife=e}spawnBeam(t,e,n,s,r){const a=this.beams.children.find(o=>!o.visible)||this.beams.children[0];a.visible=!0,a.position.set(t+Math.sin(n)*s*.5,1,e+Math.cos(n)*s*.5),a.rotation.set(0,n,0),a.scale.set(1,1,s),a.userData={life:r,max:r,len:s},a.material.color.setHex(parseInt(this.stats.elementMeta.color.slice(1),16)),a.material.opacity=.9}addDamageNumber(t,e,n,s,r,a){this.damageNumbers.length>40&&this.damageNumbers.shift(),this.damageNumbers.push({x:t+(this.rng()-.5)*.55,z:n+(this.rng()-.5)*.42,y:e,value:s,crit:r,el:a||this.stats.element,t:0,life:r?.95:.78,vx:(this.rng()-.5)*.7,vz:(this.rng()-.5)*.3})}revive(t=3){var e,n,s;if(!this.ok)return!1;this.ended=!1,this.paused=!1,this.levelupOpen=!1,this.gameOverReason=null,this.hp=this.maxHp,this.shield=0,this.hero.invuln=Math.max(this.hero.invuln||0,t),this.hero.hurtFlash=0,this.camShake=0,this.hasteT=Math.max(this.hasteT||0,1.2);for(const r of this.enemies)r.active&&this.pushEnemy(r,this.hero.x,this.hero.z,7);for(const r of this.bosses)r.alive&&this.pushEnemy(r,this.hero.x,this.hero.z,5);for(const r of this.bullets)r.life=0;return this.strikes=[],this.telegraph.clear(),this.burst(this.hero.x,this.hero.z,2.4,16765788,22),this.burst(this.hero.x,this.hero.z,1.2,10286847,14),this.last=performance.now(),(n=(e=this.sfx)==null?void 0:e.levelup)==null||n.call(e),(s=this.onHud)==null||s.call(this,this.hudState()),!0}finish(t,e){var s,r,a,o;if(this.ended)return;this.ended=!0,this.paused=!0,this.gameOverReason=e,this.telegraph.clear();const n={win:t,time:this.time,wave:this.wave,stage:this.stage?this.stage.n:1,stageName:this.stage?this.stage.name:"",waveCount:this.stage?this.stage.waveCount:1,kills:this.kills,level:this.level,gold:this.goldEarned,gems:this.gemsEarned,dragon:this.dragon,element:this.stats.element,reason:e};t?(r=(s=this.sfx)==null?void 0:s.victory)==null||r.call(s):(o=(a=this.sfx)==null?void 0:a.defeat)==null||o.call(a),this.onEnd(n)}hudState(){const t=this.bosses.filter(e=>e.alive).map(e=>({kind:e.kind,name:e.name,hp:Math.max(0,e.hp),maxHp:e.maxHp,hpPct:Math.max(0,e.hp/e.maxHp),dist:Math.hypot(e.x-this.hero.x,e.z-this.hero.z),state:e.state})).sort((e,n)=>e.dist-n.dist);return{hp:this.hp,maxHp:this.maxHp,shield:this.shield,xp:this.xp,xpNeed:this.xpNeed,level:this.level,time:this.time,wave:this.wave,stage:this.stage?this.stage.n:1,stageName:this.stage?this.stage.name:"",stageDuration:this.stage?this.stage.duration:0,kills:this.kills,gold:this.goldEarned,gems:this.gemsEarned,enemies:this.enemies.filter(e=>e.active).length,projectiles:this.projectiles.length,gemsOnGround:this.gems.length,bosses:t,bossName:t[0]?t[0].name:null,bossHpPct:t[0]?t[0].hpPct:0,haste:this.hasteT>0?this.hasteT:0,paused:this.paused}}render(t=.016){if(!this.ok)return;const e=this.camShake;if(e>0&&(this.camShake=Math.max(0,e-t*1.6)),this.placeCamera(),e>0){const n=(this.rng()-.5)*e*1,s=(this.rng()-.5)*e*1;this.camera.position.x+=n,this.camera.position.z+=s}this.trail.update(Math.min(t,.05),this.camera),this.flare.update(Math.min(t,.05),this.camera),this.terrain.update(Math.min(t,.05),this.camera),this.renderer.render(this.scene,this.camera),this.renderOverlay(t)}renderOverlay(t){const e=this.octx;if(!e)return;const n=this.odpr||1;e.setTransform(n,0,0,n,0,0),e.clearRect(0,0,this.vw,this.vh);const s=this.camera,r=new F;if(e.textAlign="center",e.textBaseline="middle",e.lineJoin="round",this._vignette&&(e.fillStyle=this._vignette,e.fillRect(0,0,this.vw,this.vh)),this.hero&&this.hero.hurtFlash>0){const a=Math.min(1,this.hero.hurtFlash/.4);e.fillStyle=`rgba(255,40,70,${.2*a})`,e.fillRect(0,0,this.vw,this.vh)}for(const a of this.damageNumbers){a.t+=t;const o=a.t/a.life;if(o>=1)continue;const l=Math.pow(o,.62)*1.35;if(r.set(a.x+a.vx*o,a.y+l,a.z).project(s),r.z>1)continue;const c=(r.x*.5+.5)*this.vw,h=(-r.y*.5+.5)*this.vh;if(!Number.isFinite(c)||!Number.isFinite(h))continue;const d=o<.62?1:1-(o-.62)/.38,f=a.crit?1+.9*Math.exp(-a.t*18):1+.45*Math.exp(-a.t*22),u=(a.crit?26:17)*f*(1-o*.2),p=Number.isFinite(u)&&u>4?u:16,v=zn[a.el]||zn.white,m=a.crit?"#ffd35c":(v==null?void 0:v.color)||"#ffffff",g=`${a.value}`;e.globalAlpha=d,e.font=`900 ${p.toFixed(1)}px 'Pretendard', system-ui, sans-serif`,e.lineWidth=Math.max(2.2,p*.18),e.strokeStyle="rgba(8,4,18,0.95)",e.strokeText(g,c,h),a.crit&&(e.lineWidth=Math.max(1.5,p*.11),e.strokeStyle="rgba(255,190,80,0.55)",e.strokeText(g,c,h));const x=e.createLinearGradient(c,h-p*.7,c,h+p*.45);if(x.addColorStop(0,"#ffffff"),x.addColorStop(.45,a.crit?"#ffeaa6":gM(m,.6)),x.addColorStop(1,m),e.fillStyle=x,e.fillText(g,c,h),a.crit&&o<.42){const S=.85*(1-o/.42),_=p*.72*f;e.strokeStyle=`rgba(255,214,92,${S})`,e.lineWidth=2.2;for(let y=0;y<4;y++){const b=y*Math.PI/2+a.t*3.2;e.beginPath(),e.moveTo(c+Math.cos(b)*_*.55,h+Math.sin(b)*_*.45),e.lineTo(c+Math.cos(b)*_,h+Math.sin(b)*_*.85),e.stroke()}}}if(e.globalAlpha=1,this.damageNumbers=this.damageNumbers.filter(a=>a.t<a.life),this.pointer&&this.pointer.active&&!this.ended){const{ox:a,oy:o,x:l,y:c}=this.pointer,h=l-a,d=c-o,f=Math.hypot(h,d),u=62,p=Math.min(1,f/u),v=u-34,m=f?a+h/f*v*p:a,g=f?o+d/f*v*p:o,x=this.stats.elementMeta.color;if(e.beginPath(),e.arc(a,o,u+6,0,Ge),e.fillStyle="rgba(10,5,22,0.42)",e.fill(),e.beginPath(),e.arc(a,o,u,0,Ge),e.strokeStyle="rgba(190,170,255,0.55)",e.lineWidth=2.5,e.stroke(),e.beginPath(),e.arc(a,o,u-10,0,Ge),e.strokeStyle="rgba(150,120,255,0.16)",e.lineWidth=1.5,e.stroke(),p>.05){const _=Math.atan2(g-o,m-a);e.beginPath(),e.moveTo(a,o),e.arc(a,o,u-4,_-.28,_+.28),e.closePath(),e.fillStyle="rgba(190,160,255,0.16)",e.fill()}e.beginPath(),e.arc(m,g,27,0,Ge);const S=e.createRadialGradient(m-6,g-8,2,m,g,27);S.addColorStop(0,"rgba(255,255,255,0.98)"),S.addColorStop(.45,"rgba(215,195,255,0.9)"),S.addColorStop(1,x),e.fillStyle=S,e.shadowColor=x,e.shadowBlur=18,e.fill(),e.shadowBlur=0,e.strokeStyle="rgba(255,255,255,0.75)",e.lineWidth=2,e.stroke()}}}const Qa=new Map;function il(i){let t=Qa.get(i);return t||(t=new kt(i),Qa.set(i,t)),t}function mM(i){var n;const t=((n=zn[i])==null?void 0:n.color)||"#ffffff";let e=Qa.get(t);return e||(e=new kt(t),Qa.set(t,e)),e}const zu=new Map;function gM(i,t){const e=`${i}|${t}`;let n=zu.get(e);return n||(n=`#${new kt(i).lerp(new kt(16777215),t).getHexString()}`,zu.set(e,n),n)}function xM(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const vM="modulepreload",_M=function(i,t){return new URL(i,t).href},Gu={},xf=function(t,e,n){let s=Promise.resolve();if(e&&e.length>0){let c=function(h){return Promise.all(h.map(d=>Promise.resolve(d).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));s=c(e.map(h=>{if(h=_M(h,n),h in Gu)return;Gu[h]=!0;const d=h.endsWith(".css"),f=d?'[rel="stylesheet"]':"";if(n)for(let p=a.length-1;p>=0;p--){const v=a[p];if(v.href===h&&(!d||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${f}`))return;const u=document.createElement("link");if(u.rel=d?"stylesheet":vM,d||(u.as="script"),u.crossOrigin="",u.href=h,l&&u.setAttribute("nonce",l),document.head.appendChild(u),d)return new Promise((p,v)=>{u.addEventListener("load",p),u.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return t().catch(r)})},MM={VITE_AIT_REWARDED_AD_ID:"ait.v2.live.9690959050234026"},yM="ait-ad-test-rewarded-id",SM=4e3,bM=3e4,wM=import.meta&&MM||{},EM=String(wM.VITE_AIT_REWARDED_AD_ID||"").trim()||yM;function Hu(i){try{return!!(i&&typeof i.isSupported=="function"&&i.isSupported()===!0)}catch{return!1}}function AM(){try{return typeof window!="undefined"&&window.ReactNativeWebView!=null}catch{return!1}}class TM{constructor(t=EM){this.adGroupId=t,this.sdk=null,this.loadFn=null,this.showFn=null,this.supported=!1,this.loaded=!1,this.loading=!1,this.showing=!1,this.lastError=null,this.hooks={onStart:null,onEnd:null},this._inAd=!1,this._initPromise=null,this._cleanupLoad=null,this._loadWaiters=[]}init(t={}){return this.hooks={onStart:t.onStart||null,onEnd:t.onEnd||null},this._initPromise?this._initPromise:(this._initPromise=(async()=>{var e,n;if(!AM())return this.supported=!1,!1;try{this.sdk=await xf(()=>import("./dist-CXbuxBcb.js"),[],import.meta.url)}catch{this.sdk=null}return this.loadFn=((e=this.sdk)==null?void 0:e.loadFullScreenAd)||null,this.showFn=((n=this.sdk)==null?void 0:n.showFullScreenAd)||null,this.supported=Hu(this.loadFn)&&Hu(this.showFn),this.supported&&this.preload(),this.supported})(),this._initPromise)}ready(){return this._initPromise||this.init()}preload(){if(!(!this.supported||this.loading||this.loaded)){this.loading=!0;try{this._dropLoadListener(),this._cleanupLoad=this.loadFn({options:{adGroupId:this.adGroupId},onEvent:t=>{(t==null?void 0:t.type)==="loaded"&&(this.loaded=!0,this.loading=!1,this._flushLoadWaiters(!0))},onError:t=>{this.lastError=t,this.loading=!1,this.loaded=!1,this._flushLoadWaiters(!1)}})||null}catch(t){this.lastError=t,this.loading=!1,this.loaded=!1,this._flushLoadWaiters(!1)}}}async showRewarded(){return!this.supported&&(this._initPromise||await this.init(),!this.supported)?{status:"unsupported"}:this.showing?{status:"failed",reason:"busy"}:(this.loaded||(this.preload(),await this._waitForLoad(SM)),this.loaded?(this.showing=!0,new Promise(t=>{let e=!1,n=!1,s=null,r=0;const a=(o,l)=>{if(!e){e=!0,clearTimeout(r),this.showing=!1,this.loaded=!1;try{s==null||s()}catch{}this._notifyEnd(),this.preload(),t(l?{status:o,reason:l}:{status:o})}};this._notifyStart();try{s=this.showFn({options:{adGroupId:this.adGroupId},onEvent:o=>{switch(o==null?void 0:o.type){case"show":this._notifyStart();break;case"userEarnedReward":n=!0,clearTimeout(r),r=setTimeout(()=>a("rewarded","reward_timeout"),bM);break;case"dismissed":a(n?"rewarded":"dismissed");break;case"failedToShow":a("failed","failed_to_show");break;default:break}},onError:o=>{this.lastError=o,a("failed","error")}})||null}catch(o){this.lastError=o,a("failed","error")}})):{status:"failed",reason:"not_loaded"})}_notifyStart(){var t,e;if(!this._inAd){this._inAd=!0;try{(e=(t=this.hooks).onStart)==null||e.call(t)}catch{}}}_notifyEnd(){var t,e;if(this._inAd){this._inAd=!1;try{(e=(t=this.hooks).onEnd)==null||e.call(t)}catch{}}}_dropLoadListener(){var t;try{(t=this._cleanupLoad)==null||t.call(this)}catch{}this._cleanupLoad=null}_waitForLoad(t){return this.loaded?Promise.resolve(!0):new Promise(e=>{const n=r=>{clearTimeout(s),this._loadWaiters=this._loadWaiters.filter(a=>a!==n),e(r)},s=setTimeout(()=>n(!1),t);this._loadWaiters.push(n)})}_flushLoadWaiters(t){const e=this._loadWaiters;this._loadWaiters=[];for(const n of e)n(t)}}const Xn=new TM,CM=52;function RM(){try{return typeof window!="undefined"&&window.ReactNativeWebView!=null}catch{return!1}}function Vu(i){if(!i)return;const t=document.documentElement,e=Number(i.top)||0,n=Number(i.bottom)||0,s=Number(i.left)||0,r=Number(i.right)||0;t.style.setProperty("--safe-t",`${e}px`),t.style.setProperty("--safe-b",`${n}px`),t.style.setProperty("--safe-l",`${s}px`),t.style.setProperty("--safe-r",`${r}px`)}async function PM(){var t,e;const i=document.documentElement;if(!RM())return i.style.setProperty("--capsule-top","0px"),!1;i.classList.add("in-toss"),i.style.setProperty("--capsule-top",`${CM}px`);try{const n=await xf(()=>import("./dist-CXbuxBcb.js"),[],import.meta.url),s=n.SafeArea||n.SafeAreaInsets;Vu((t=s==null?void 0:s.get)==null?void 0:t.call(s)),(e=s==null?void 0:s.subscribe)==null||e.call(s,{onEvent:Vu})}catch{}return!0}const Ks="./",ht=i=>document.querySelector(i),ao=i=>String(i).padStart(3,"0"),Is=i=>new Promise(t=>setTimeout(t,i)),ln=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),oo=i=>{const t=Math.max(0,Math.floor(i));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},$s=i=>{const t=Math.round(i);return t>=1e6?`${(t/1e6).toFixed(1)}M`:t>=1e4?`${Math.round(t/1e3)}K`:String(t)},St=new ep,ye=new Vf,D={app:ht("#app"),screens:ht("#screens"),tabbar:ht("#tabbar"),goldNum:ht("#goldNum"),gemNum:ht("#gemNum"),soundBtn:ht("#soundBtn"),heroCard:ht("#heroCard"),heroName:ht("#heroName"),heroSub:ht("#heroSub"),heroStats:ht("#heroStats"),skillName:ht("#skillName"),skillTag:ht("#skillTag"),skillDesc:ht("#skillDesc"),partBonus:ht("#partBonus"),bestTime:ht("#bestTime"),bestWave:ht("#bestWave"),bestKills:ht("#bestKills"),battleBtn:ht("#battleBtn"),ctaSub:ht("#ctaSub"),upList:ht("#upList"),upNote:ht("#upNote"),roulette:ht("#roulette"),track:ht("#track"),centerFrame:ht("#centerFrame"),hatchCue:ht("#hatchCue"),oddsLine:ht("#oddsLine"),pull1:ht("#pull1"),pull5:ht("#pull5"),adPull1:ht("#adPull1"),gachaHint:ht("#gachaHint"),recentStrip:ht("#recentStrip"),recentCount:ht("#recentCount"),dragonGrid:ht("#dragonGrid"),dragonEmpty:ht("#dragonEmpty"),dexSummary:ht("#dexSummary"),battle:ht("#battle"),arena:ht("#arena"),overlay:ht("#arena2d"),hpFill:ht("#hpFill"),hpText:ht("#hpText"),xpFill:ht("#xpFill"),lvNum:ht("#lvNum"),timer:ht("#timer"),waveChip:ht("#waveChip"),killChip:ht("#killChip"),runGold:ht("#runGold"),pauseBtn:ht("#pauseBtn"),bossGroup:ht("#bossGroup"),stageStrip:ht("#stageStrip"),stageTag:ht("#stageTag"),stageDesc:ht("#stageDesc"),joyHint:ht("#joyHint"),levelup:ht("#levelup"),luCards:ht("#luCards"),pauseMenu:ht("#pauseMenu"),pauseStats:ht("#pauseStats"),resumeBtn:ht("#resumeBtn"),quitBtn:ht("#quitBtn"),result:ht("#result"),resEyebrow:ht("#resEyebrow"),resTitle:ht("#resTitle"),resSub:ht("#resSub"),resTime:ht("#resTime"),resWave:ht("#resWave"),resKills:ht("#resKills"),resLevel:ht("#resLevel"),resGold:ht("#resGold"),resGem:ht("#resGem"),resNote:ht("#resNote"),againBtn:ht("#againBtn"),homeBtn:ht("#homeBtn"),reviveAdBtn:ht("#reviveAdBtn"),hatch:ht("#hatch"),hatchStage:ht("#hatchStage"),hatchStep:ht("#hatchStep"),hatchTitle:ht("#hatchTitle"),hatchSub:ht("#hatchSub"),hatchBtn:ht("#hatchBtn"),eggWrap:ht("#eggWrap"),hatchEggImg:ht("#hatchEggImg"),hatchClose:ht("#hatchClose"),revealWrap:ht("#revealWrap"),revealCard:ht("#revealCard"),nextHatch:ht("#nextHatch"),nextHatchSub:ht("#nextHatchSub"),equipNew:ht("#equipNew"),revealClose:ht("#revealClose"),detail:ht("#detail"),detailBox:ht("#detailBox"),toast:ht("#toast")};let ja="home",Ar=!1,rc=[],sl=!1,lt=null,Xr=!1,lo=!1,mi=null,Fs=!1,ac="";const Os=new Xf({el:D.roulette,track:D.track,frame:D.centerFrame,onTick:i=>ye.tick(i)});function qn(i,t=1800){D.toast.textContent=i,D.toast.classList.add("show"),clearTimeout(qn._t),qn._t=setTimeout(()=>D.toast.classList.remove("show"),t)}function Bn(){D.goldNum.textContent=$s(St.gold),D.gemNum.textContent=$s(St.gems)}function co(i){ja=i;for(const t of D.screens.querySelectorAll(".screen")){const e=t.dataset.screen===i;t.classList.toggle("is-on",e),t.hidden=!e,e&&(t.scrollTop=0)}for(const t of D.tabbar.querySelectorAll(".tab"))t.classList.toggle("is-on",t.dataset.tab===i);i==="home"&&gi(),i==="upgrade"&&zr(),i==="dex"&&ji(),i==="gacha"&&(Xn.preload(),BM(),requestAnimationFrame(()=>{Os._measure(),Os.render(Os.p)}),D.gachaHint.textContent=St.pending.length>0?`부화 대기 중인 알 ${St.pending.length}개 — [알 깨기]를 눌러 주세요!`:"전투에서 젬을 모아 전설의 드래곤을 노려보세요."),ho()}function Fc(i){return zn[xi(i)]||zn.white}async function LM(i,t){if(!i||!i.getContext)return;const e=xi(t);let n=null;try{n=await _p(t,Ks)}catch{n=null}i.isConnected&&lp(i,{element:e,profile:n,seed:uc(`${t.id}:${e}`)})}function Oc(i){for(const t of i.querySelectorAll("img.dc-canvas[data-dragon]")){const e=St.findDragon(t.dataset.dragon);if(!e)continue;const n=t.parentElement?t.parentElement.clientWidth:320,s=t.parentElement?t.parentElement.querySelector("canvas.dc-aura"):null;LM(s,e);const r=Math.round(Math.min(560,Math.max(300,n*Math.min(2,window.devicePixelRatio||1))));vp(e,Ks,r).then(a=>{!a||!t.isConnected||(t.onload=()=>t.classList.add("ready"),t.src=a,t.complete&&t.naturalWidth&&t.classList.add("ready"))}).catch(()=>{})}}function IM(i){return`<img class="dc-canvas" data-dragon="${i.id}" alt="" draggable="false" decoding="async" />
    <canvas class="dc-aura" data-aura="${xi(i)}" aria-hidden="true"></canvas>`}function DM(i,t=["wings","body","eyes","horns","acc","bg"]){return t.map(e=>{const n=lc(i,Ks).find(r=>r.layer===e);if(!n)return"";const s=Pi[n.rarity].color;return`<li class="dc-trait" title="${ln(n.layerKo)} · ${ln(n.part.name)} (${Pi[n.rarity].label})">
        <span class="k">${ln(n.layerKo)}</span>
        <span class="v">${ln(n.part.name)}</span>
        <span class="dot" style="--c:${s}"></span>
      </li>`}).join("")}function kc(i,{isNew:t=!1,showTraits:e=!0}={}){const n=cc(i),s=Fc(i),r=Zi[i.egg];return`<article class="dc" data-rarity="${i.rarity}" style="--rar:${n.color}">
    <div class="dc-art">
      ${IM(i)}
      ${t?'<span class="dc-ribbon">NEW</span>':""}
      <div class="dc-badges">
        <span class="dc-badge">${n.label}</span>
        <span class="dc-badge ghost">${s.icon} ${s.ko}</span>
      </div>
      <div class="dc-shine"></div>
    </div>
    <div class="dc-meta">
      <div>
        <h3 class="dc-name">${ln(Bs(i))}</h3>
        <p class="dc-origin">🥚 ${ln(r.name)} · 친화 ${Math.round((i.affinity||1)*100)}%</p>
      </div>
      <span class="dc-serial">#${ao(i.serial)}</span>
    </div>
    ${e?`<ul class="dc-traits">${DM(i)}</ul>`:""}
  </article>`}const NM=[["atk","ATK","공격력"],["spd","SPD","공격속도"],["hp","HP","체력"],["crit","CRIT","치명타"],["mov","MOV","이동"],["mag","MAG","자석"]];function vf(i){const t=[Math.round(i.atk),`${i.aspd.toFixed(2)}/s`,$s(i.maxHp),`${Math.round(i.crit*100)}%`,i.speed.toFixed(1),`${i.magnet.toFixed(1)}m`];return NM.map(([e,n,s],r)=>`<li class="${r<4?"big":"small"}"><i class="sic sic-${e}">${n}</i><span>${s}</span><b>${t[r]}</b></li>`).join("")}function gi(){const i=St.activeDragon();if(!i)return;const t=Ds(i,{perms:St.perms}),e=cc(i),n=Fc(i);qs(D.heroCard),D.heroCard.innerHTML=kc(i,{showTraits:!1}),Oc(D.heroCard),D.heroName.textContent=Bs(i),D.heroSub.innerHTML=`<span class="pill" style="--c:${e.color}">${e.label}</span>
    <span class="pill ghost">${n.icon} ${n.ko}</span>
    <span class="serial">#${ao(i.serial)}</span>`,D.heroStats.innerHTML=vf(t),D.skillName.textContent=n.skillName,D.skillTag.textContent=`${n.ko} 속성`,D.skillDesc.textContent=n.skillDesc,D.partBonus.innerHTML=sd(i).map(s=>`<li><span class="bk">${ln(s.slotKo)}</span>
        <span class="bv">${ln(s.name)}</span>
        <span class="bp">+${s.pct}% ${s.label}</span></li>`).join(""),D.bestTime.textContent=oo(St.best.time),D.bestWave.textContent=String(St.best.wave),D.bestKills.textContent=$s(St.best.kills),Br(),kr()}function kr(){const i=Cn(St.progress.selected),t=D.battleBtn.querySelector(".cta-main");t&&(t.textContent=`스테이지 ${i.n} 출격`);const e=i.bossCycleLabel?` · ${i.bossCycleLabel}`:"";D.ctaSub.textContent=`${i.name} · 보스 ${i.bossPlan.length} · ${i.duration}초 생존${e}`}function UM(i){return(Nc[i]||i).replace(/^사막 /,"")}function Br(){const i=St.progress.cleared,t=St.progress.selected,e=Math.max(1,i+1),n=Math.min(Dc,Math.max(12,e+4));D.stageTag.textContent=`${i} / ∞`,D.stageStrip.innerHTML=Array.from({length:n},(o,l)=>{const c=l+1,h=Cn(c),d=St.stageUnlocked(c),f=St.stageCleared(c),u=c===t,p=h.bossCycleLabel?`×${String(Number(h.bossScale.toFixed(3)))}`:"👑";return`<button type="button" role="option" aria-selected="${u}" data-stage="${c}"
      class="stage${u?" is-on":""}${f?" is-done":""}${d?"":" is-locked"}"
      ${d?"":"disabled"} title="S${c} ${ln(h.name)} · ${ln(h.bossNames.join(" / "))}${h.bossCycleLabel?" · "+ln(h.bossCycleLabel):""}">
      <span class="stage-no">${c}</span>
      <span class="stage-name">${ln(UM(h.bossKind))}</span>
      <span class="stage-boss${h.bossCycleLabel?" is-cycle":""}">${f?"✓":d?p:"🔒"}</span>
    </button>`}).join("");const s=Cn(t);D.stageDesc.textContent=`S${t} ${s.name} · ${s.theme.ko} · 보스 ${s.bossNames.join(" / ")}${s.bossCycleLabel?` · ${s.bossCycleLabel}`:""}`;const r=Math.max(0,t-1),a=62;D.stageStrip.clientWidth>0&&(D.stageStrip.scrollLeft=Math.max(0,r*a-D.stageStrip.clientWidth/2+a/2))}function zr(){D.upList.innerHTML=hc.map(i=>{const t=St.permLevel(i.id),e=t>=i.max,n=St.permNextCost(i.id),s=!e&&St.gold>=n;return`<li class="up${e?" maxed":""}" data-id="${i.id}">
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
        ${e?"MAX":`💰 ${$s(n)}`}
      </button>
    </li>`}).join(""),D.upNote.textContent=`보유 골드 💰 ${$s(St.gold)} · 골드는 전투에서 획득합니다.`}function ho(){const i=St.pending.length;D.hatchCue.hidden=i===0,i>0&&(D.hatchCue.querySelector(".hc-text").textContent=i>1?`${i}개 부화`:"알 깨기!")}function FM(){if(rc.length){const i=rc.shift();if(Zi[i])return Zi[i]}return $u()}function OM(i){const t=i===1?100:450,e=i===1?900:4e3;return St.gems>=t?(St.spend(0,t),!0):St.gold>=e?(St.spend(e,0),!0):(qn(`젬이 부족해요 · 💎 ${t} 또는 💰 ${e.toLocaleString()} 필요`),!1)}async function uo(i=1,{free:t=!1}={}){if(Ar||!t&&!OM(i))return null;Ar=!0,Bn(),ye.unlock(),D.pull1.disabled=!0,D.pull5.disabled=!0,D.adPull1&&(D.adPull1.disabled=!0),D.gachaHint.textContent=t?"무료 알이 굴러가는 중…":"알이 굴러가는 중…";const e=[];for(let s=0;s<i;s++)e.push(FM());const n=[];for(let s=0;s<i;s++){const r=i===1?3600:s===0?2200:760,a=i===1?rl(30,34):s===0?rl(22,25):rl(5,7);await Os.spinTo(e[s].id,{duration:r,distance:a});const o=Pi[e[s].rarity];Os.setFrameColor(o.color,o.glow),ye.reveal(o.rank),St.pulls++,St.addPending(e[s].id),n.push(e[s].id),s<i-1&&await Is(280)}return St.save(),Ar=!1,D.pull1.disabled=!1,D.pull5.disabled=!1,D.adPull1&&(D.adPull1.disabled=!1),ho(),D.gachaHint.textContent=St.pending.length>0?`알 ${St.pending.length}개가 부화를 기다려요 — [알 깨기]를 눌러 주세요!`:"한 번 더 돌려볼까요?",St.pending.length&&Bc(),n}function rl(i,t){return i+Math.random()*(t-i)}function Wu(){const i=!!Xn.supported;D.app.classList.toggle("has-ads",i),D.adPull1&&(D.adPull1.hidden=!i,D.adPull1.disabled=!1)}function _f(i,t){return i.status==="unsupported"?"지금은 광고를 볼 수 없어요":i.status==="failed"?"광고를 불러오지 못했어요 · 잠시 후 다시 시도해 주세요":`광고를 끝까지 봐야 ${t} 받을 수 있어요`}async function Mf(){if(Ar||Fs)return;Fs=!0,D.adPull1&&(D.adPull1.disabled=!0);const i=await Xn.showRewarded();if(D.adPull1&&(D.adPull1.disabled=!1),Fs=!1,i.status!=="rewarded"){qn(_f(i,"무료 뽑기를"),2200);return}await uo(1,{free:!0})}function Bc(){if(!St.pending.length)return;const i=St.pending[0],t=Zi[i.egg];D.hatchEggImg.src=t.img,D.hatchEggImg.alt=t.name,D.hatch.classList.add("open"),D.hatch.setAttribute("aria-hidden","false"),zc(),Gc(),ye.click()}function fo(){qs(D.revealCard),ed(6),D.hatch.classList.remove("open"),D.hatch.setAttribute("aria-hidden","true"),zc(),ho(),ja==="home"&&gi(),ja==="dex"&&ji()}function zc(){qs(D.revealCard),D.hatchStage.hidden=!1,D.revealWrap.hidden=!0,D.revealCard.innerHTML="",D.eggWrap.classList.remove("shake","cracking","bursting"),D.eggWrap.style.opacity="",D.hatchBtn.hidden=!1,D.hatchBtn.disabled=!1,D.hatchTitle.textContent="알이 흔들리고 있어요…",D.hatchSub.textContent="톡톡 두드리면 곧 부화해요"}function Gc(){const i=St.pending.length;D.hatchStep.textContent=i?`부화 대기 ${i}개`:"";const t=i>0&&!D.revealWrap.hidden;D.nextHatch.hidden=!t,t&&(D.nextHatchSub.textContent=`${i}개 남음`)}async function $r(){if(sl)return null;const i=St.pending[0];if(!i)return null;const t=Zi[i.egg];if(sl=!0,D.hatchBtn.disabled=!0,D.hatchTitle.textContent="흔들… 흔들…",D.hatchSub.textContent="금이 가고 있어요!",D.eggWrap.classList.remove("cracking","bursting"),D.eggWrap.classList.add("shake"),ye.crack(.35),await Is(180),ye.crack(.55),await Is(190),D.eggWrap.classList.remove("shake"),D.eggWrap.classList.add("cracking"),ye.crack(1),navigator.vibrate)try{navigator.vibrate([10,30,14])}catch{}await Is(420),D.eggWrap.classList.add("bursting"),D.hatchTitle.textContent="쩍—!";const e=oc(t.id),n=St.addDragon(e);return St.takePending(0),St.save(),Bn(),await up(n,Ks).catch(()=>{}),ye.burst(ll(n.rarity)),await Is(200),kM(n),sl=!1,D.hatchBtn.disabled=!1,n}function kM(i){const t=cc(i);qs(D.revealCard),D.hatchStage.hidden=!0,D.revealWrap.hidden=!1,D.revealCard.innerHTML=kc(i,{isNew:!0}),Oc(D.revealCard);const e=D.revealCard.querySelector(".dc");requestAnimationFrame(()=>e&&e.classList.add("pop")),ye.reveal(Math.max(1,t.rank)),D.equipNew.dataset.id=i.id,D.equipNew.classList.toggle("is-equipped",St.activeId===i.id),Gc()}function Hc(i){const t=St.setActive(i);return t?(Bn(),ye.click(),t):null}function BM(){const i=St.dragons.slice(0,4);if(D.recentCount.textContent=`${St.dragons.length}마리`,!i.length){D.recentStrip.innerHTML='<p class="recent-empty">아직 부화한 드래곤이 없어요</p>';return}D.recentStrip.innerHTML=i.map(n=>`<button class="recent-item" type="button" data-id="${n.id}" style="--rar:${Pi[n.rarity].color}" aria-label="${ln(Bs(n))} 상세">
        <img alt="" data-thumb="${n.id}" src="${nd}" />
        <span>#${ao(n.serial)}</span>
      </button>`).join(""),D.recentStrip.querySelectorAll(".recent-item").forEach(n=>{const s=n.dataset.id;n.addEventListener("click",()=>Vc(s))});const t=new Map(i.map(n=>[n.id,n]));let e=Promise.resolve();for(const n of D.recentStrip.querySelectorAll("img[data-thumb]")){const s=t.get(n.dataset.thumb);s&&(e=e.then(()=>id(s,Ks,200)).then(r=>{r&&n.isConnected&&(n.src=r)}).catch(()=>{}))}}function ji(){const i=St.dragons;D.dragonEmpty.hidden=i.length>0,D.dexSummary.textContent=`부화 ${i.length}마리 · 6파츠 조합 · 80% 속성 친화`,D.dragonGrid.innerHTML=i.slice(0,48).map(s=>{const r=Pi[s.rarity],a=s.id===St.activeId;return`<button class="dg${a?" is-active":""}" type="button" data-id="${s.id}" data-rarity="${s.rarity}" style="--rar:${r.color}"
        aria-label="${ln(Bs(s))} #${s.serial} 상세 보기">
        <span class="dg-art"><img alt="" draggable="false" data-thumb="${s.id}" src="${nd}" /></span>
        <span class="dg-name">${ln(Bs(s))}</span>
        <span class="dg-sub"><i>#${ao(s.serial)}</i><span>${r.label}</span></span>
        ${a?'<span class="dg-active">출격 중</span>':""}
      </button>`}).join("");const t=new Map(i.map(s=>[s.id,s])),e=[...D.dragonGrid.querySelectorAll("img[data-thumb]")];let n=Promise.resolve();for(const s of e){const r=t.get(s.dataset.thumb);r&&(n=n.then(()=>id(r,Ks,220)).then(a=>{a&&s.isConnected&&(s.src=a)}).catch(()=>{}))}}function Vc(i){const t=St.findDragon(i);if(!t)return;const e=Ds(t,{perms:St.perms}),n=Fc(t),s=St.activeId===t.id;qs(D.detailBox),D.detailBox.innerHTML=`
    ${kc(t)}
    <div class="detail-stats">
      ${vf(e)}
    </div>
    <div class="panel detail-skill">
      <div class="panel-head"><h3>⚡ ${n.skillName}</h3><span class="panel-tag">${n.ko}</span></div>
      <p class="skill-desc">${n.basicDesc} ${n.skillDesc}</p>
    </div>
    <button class="btn btn-primary" type="button" id="detailEquip" ${s?"disabled":""}>
      <span class="btn-label">${s?"출격 중인 드래곤":"출격 드래곤으로 설정"}</span>
    </button>
    <button class="btn btn-ghost wide" type="button" id="detailClose"><span class="btn-label">닫기</span></button>`,Oc(D.detailBox),D.detail.classList.add("open"),D.detail.setAttribute("aria-hidden","false"),D.detailBox.querySelector("#detailClose").addEventListener("click",Gr);const r=D.detailBox.querySelector("#detailEquip");r&&!s&&r.addEventListener("click",()=>{Hc(t.id),Gr(),ji(),gi(),qn(`${Bs(t)} 출격 준비 완료!`)})}function Gr(){qs(D.detailBox),D.detail.classList.remove("open"),D.detail.setAttribute("aria-hidden","true")}function zM(){const i=St.activeDragon();if(!i)return null;if(lt&&lt.dragon&&lt.dragon.id===i.id)return lt;if(lt){lt.dispose(),lt=null;const t=D.arena,e=document.createElement("canvas");e.id="arena",e.className="arena-canvas",t.replaceWith(e),D.arena=e}return lt=new pM(D.arena,D.overlay,{dragon:i,meta:St,sfx:ye,perms:St.perms,stage:Cn(St.progress.selected),onHud:Xc,onLevelUp:GM,onEnd:VM,onEvent:HM}),lt.ok?lt:(qn("이 브라우저에서 3D를 시작할 수 없어요 (WebGL 필요)"),null)}function Wc(){var t;Xn.preload(),lo=!1;const i=zM();i&&(i.setStage(Cn(St.progress.selected)),co("home"),D.battle.hidden=!1,D.battle.setAttribute("aria-hidden","false"),document.body.classList.add("in-battle"),D.joyHint.classList.add("show"),setTimeout(()=>D.joyHint.classList.remove("show"),2600),D.bossGroup.hidden=!0,D.bossGroup.innerHTML="",ac="",Xc(i.hudState()),i.start(),Xr=!0,D.luCards.innerHTML="",D.levelup.classList.remove("open"),D.pauseMenu.classList.remove("open"),D.result.classList.remove("open"),requestAnimationFrame(()=>i.resize()),ye.unlock(),(t=ye.battleStart)==null||t.call(ye))}function yf(){Xr=!1,D.battle.hidden=!0,D.battle.setAttribute("aria-hidden","true"),document.body.classList.remove("in-battle"),D.levelup.classList.remove("open"),D.pauseMenu.classList.remove("open"),D.result.classList.remove("open"),lt&&(lt.paused=!0,lt.stop())}function Xc(i){if(!i)return;const t=Math.max(0,Math.min(1,i.hp/Math.max(1,i.maxHp)));D.hpFill.style.width=`${t*100}%`,D.hpFill.classList.toggle("low",t<.3);const e=Math.ceil(Math.min(i.hp,i.maxHp));D.hpText.textContent=i.shield>0?`${e} / ${i.maxHp}  +${Math.ceil(i.shield)}`:`${e} / ${i.maxHp}`,D.xpFill.style.width=`${Math.min(100,i.xp/Math.max(1,i.xpNeed)*100)}%`,D.lvNum.textContent=String(i.level),D.timer.textContent=oo(i.time),D.waveChip.textContent=`S${i.stage} · 웨이브 ${i.wave}`,D.killChip.textContent=`☠ ${i.kills}`,D.runGold.textContent=`💰 ${i.gold}  💎 ${i.gems}`;const n=i.bosses&&i.bosses.length>0,s=n?i.bosses.map(r=>`${r.kind}:${r.name}`).join("|"):"";if(s!==ac&&(ac=s,D.bossGroup.hidden=!n,D.bossGroup.classList.toggle("multi",n&&i.bosses.length>1),D.bossGroup.innerHTML=n?i.bosses.map(r=>`<div class="bossbar" data-kind="${r.kind}">
              <span>${ln(r.name)}</span>
              <div class="bossbar-track"><i style="width:${Math.max(0,r.hpPct*100)}%"></i></div>
            </div>`).join(""):""),n){const r=D.bossGroup.querySelectorAll(".bossbar");i.bosses.forEach((a,o)=>{const l=r[o]&&r[o].querySelector(".bossbar-track i");l&&(l.style.width=`${Math.max(0,a.hpPct*100)}%`)})}}function GM(i,t){D.levelup.classList.add("open"),D.levelup.setAttribute("aria-hidden","false"),D.luCards.innerHTML=i.map((n,s)=>`<button class="lucard tier-${n.tier}" type="button" data-id="${n.id}" style="--i:${s}">
        <span class="lu-icon">${n.icon}</span>
        <span class="lu-card-title">${n.title}</span>
        <span class="lu-card-desc">${n.desc}</span>
        <span class="lu-lv">${n.id==="evolve"?"각성":`Lv ${((lt==null?void 0:lt.levels[n.id])||0)+1}/${n.max}`}</span>
      </button>`).join("");const e=D.levelup.querySelector(".lu-sub");e&&(e.textContent=`일시정지 · Lv.${t} · 3장 중 1장을 고르세요`)}function Sf(i){lt&&(D.levelup.classList.remove("open"),D.levelup.setAttribute("aria-hidden","true"),lt.takeUpgrade(i),ye.click(),lt.pendingLevels>0)}function HM(i,t){i==="bossSpawn"&&qn(`⚠️ ${(t==null?void 0:t.name)||"보스"} 등장!`,2200)}function VM(i){Xn.preload();const t=!i.win&&i.reason==="hp"&&!lo&&!!Xn.supported;D.levelup.classList.remove("open"),D.pauseMenu.classList.remove("open"),t?mi=i:(mi=null,bf(i)),D.reviveAdBtn&&(D.reviveAdBtn.hidden=!t),WM(i),D.result.classList.add("open"),D.result.setAttribute("aria-hidden","false")}function bf(i){if(!i||i.claimed)return;i.claimed=!0;const t=Cn(i.stage||1),e=i.win&&!St.stageCleared(i.stage||1);i.goldReward=Math.round((i.gold+i.time*2)*t.goldMul),i.gemReward=Math.round((i.gems+8+i.kills/25+(i.win?45:0)+(i.wave-1)*2)*t.gemMul+(e?t.firstClearGems:0)),St.addGold(i.goldReward),St.addGems(i.gemReward),St.recordRun({time:i.time,wave:i.wave,kills:i.kills,level:i.level,win:i.win}),i.win&&(i.unlocked=St.completeStage(i.stage||1),i.firstClear=e),St.save(),Bn(),Br(),kr()}function wf(){mi&&(bf(mi),mi=null)}function WM(i){const t=i.stage||1,e=Cn(t);D.resEyebrow.textContent=i.win?`STAGE ${t} CLEAR`:`STAGE ${t} FAILED`,D.resEyebrow.className=`res-eyebrow ${i.win?"win":""}`,D.resTitle.textContent=i.win?`${e.name} 정리 완료!`:"쓰러졌습니다",D.resSub.textContent=i.win?i.unlocked?`스테이지 ${i.unlocked} 해금! 바로 다음 전장에 도전할 수 있어요.`:"이미 정리한 전장입니다 · 더 높은 스테이지에 도전해 보세요.":i.reason==="quit"?"전장에서 후퇴했습니다.":"더 강해져서 다시 도전해 보세요.",D.resTime.textContent=oo(i.time),D.resWave.textContent=`${i.wave}/${i.waveCount||i.wave}`,D.resKills.textContent=String(i.kills),D.resLevel.textContent=String(i.level),D.resGold.textContent=i.claimed?`+${i.goldReward}`:"—",D.resGem.textContent=i.claimed?`+${i.gemReward}`:"—",D.resNote.textContent=i.claimed?`전투 골드 ${i.gold} + 생존 보너스${i.firstClear?" + 첫 클리어 젬 보너스":""} · 다음 판 영구 강화에 쓰세요`:"광고를 끝까지 보면 그 자리에서 부활해 이번 판을 이어갈 수 있어요"}async function XM(){if(!mi||Fs)return;Fs=!0,D.reviveAdBtn&&(D.reviveAdBtn.disabled=!0);const i=await Xn.showRewarded();if(D.reviveAdBtn&&(D.reviveAdBtn.disabled=!1),Fs=!1,i.status!=="rewarded"){qn(_f(i,"부활을"),2200);return}Ef()}function Ef(){var i;return!mi||(mi=null,lo=!0,D.reviveAdBtn&&(D.reviveAdBtn.hidden=!0),D.result.classList.remove("open"),D.result.setAttribute("aria-hidden","true"),!lt||!lt.revive())?!1:(Xr=!0,Xc(lt.hudState()),qn("부활했습니다! 잠시 무적이에요",2400),(i=ye.levelup)==null||i.call(ye),!0)}D.tabbar.addEventListener("click",i=>{const t=i.target.closest(".tab");t&&co(t.dataset.tab)});D.soundBtn.addEventListener("click",()=>{ye.unlock();const i=ye.toggle();D.soundBtn.setAttribute("aria-pressed",String(i)),D.soundBtn.setAttribute("aria-label",i?"소리 끄기":"소리 켜기"),D.app.classList.toggle("muted",!i),i&&ye.click()});D.battleBtn.addEventListener("click",Wc);D.stageStrip.addEventListener("click",i=>{const t=i.target.closest(".stage");if(!t||t.disabled)return;const e=Number(t.dataset.stage);St.selectStage(e)&&(ye.click(),Br(),kr())});D.upList.addEventListener("click",i=>{var s;const t=i.target.closest("[data-buy]");if(!t)return;const e=t.dataset.buy,n=St.permNextCost(e);if(Number.isFinite(n)){if(St.gold<n){qn("골드가 부족해요 · 전투에서 골드를 모아보세요");return}St.buyPerm(e)&&((s=ye.upgrade)==null||s.call(ye),Bn(),zr(),gi())}});D.pull1.addEventListener("click",()=>uo(1));D.pull5.addEventListener("click",()=>uo(5));D.adPull1&&D.adPull1.addEventListener("click",Mf);D.reviveAdBtn&&D.reviveAdBtn.addEventListener("click",XM);D.hatchCue.addEventListener("click",Bc);D.dragonGrid.addEventListener("click",i=>{const t=i.target.closest(".dg");t&&Vc(t.dataset.id)});D.detail.addEventListener("click",i=>{i.target===D.detail&&Gr()});D.hatchClose.addEventListener("click",fo);D.hatchBtn.addEventListener("click",$r);D.eggWrap.addEventListener("click",$r);D.eggWrap.addEventListener("keydown",i=>{(i.key==="Enter"||i.key===" ")&&(i.preventDefault(),$r())});D.nextHatch.addEventListener("click",async()=>{zc(),Gc(),await Is(60),$r()});D.equipNew.addEventListener("click",()=>{const i=D.equipNew.dataset.id;i&&(Hc(i),qn("출격 드래곤을 교체했어요!"),D.equipNew.classList.add("is-equipped"),D.equipNew.querySelector(".btn-label").textContent="출격 중",gi(),ji())});D.revealClose.addEventListener("click",fo);D.pauseBtn.addEventListener("click",()=>{if(!lt||!Xr||lt.ended)return;lt.paused=!0;const i=lt.hudState();D.pauseStats.innerHTML=`<span>⏱ ${oo(i.time)}</span><span>🌊 웨이브 ${i.wave}</span><span>☠ ${i.kills}</span><span>Lv.${i.level}</span>`,D.pauseMenu.classList.add("open")});D.resumeBtn.addEventListener("click",()=>{D.pauseMenu.classList.remove("open"),lt&&(lt.paused=!1,lt.last=performance.now())});D.quitBtn.addEventListener("click",()=>{D.pauseMenu.classList.remove("open"),lt&&!lt.ended&&lt.finish(!1,"quit")});D.againBtn.addEventListener("click",()=>{wf(),D.result.classList.remove("open"),Wc()});D.homeBtn.addEventListener("click",()=>{wf(),D.result.classList.remove("open"),yf(),co("home"),gi()});D.luCards.addEventListener("click",i=>{const t=i.target.closest(".lucard");t&&Sf(t.dataset.id)});document.addEventListener("keydown",i=>{if(i.key==="Escape"){if(D.detail.classList.contains("open"))return Gr();if(D.hatch.classList.contains("open"))return fo();if(D.pauseMenu.classList.contains("open")&&lt&&!lt.ended){D.pauseMenu.classList.remove("open"),lt.paused=!1;return}Xr&&lt&&!lt.ended&&(lt.paused=!0,D.pauseMenu.classList.add("open"))}});const Af=()=>{try{ye.unlock()}catch{}window.removeEventListener("pointerdown",Af)};window.addEventListener("pointerdown",Af,{once:!0});D.oddsLine.textContent=`8종의 알 · ${Hf()}`;D.soundBtn.setAttribute("aria-pressed",String(ye.enabled));D.app.classList.toggle("muted",!ye.enabled);Os.setFrameColor("#ff4dd2","rgba(255,77,210,.7)");gi();zr();ji();Bn();ho();PM();Xn.init({onStart:()=>ye.pauseForAd(),onEnd:()=>ye.resumeFromAd()}).then(()=>Wu()).catch(()=>Wu());const $M=Promise.all(Yi.map(i=>new Promise(t=>{const e=new Image;e.onload=t,e.onerror=t,e.src=i.img})));function qM(){if(!lt)return null;const i=lt.hudState();return{...i,enemyCount:i.enemies,projectileCount:i.projectiles,gemCount:i.gemsOnGround,levelupOpen:lt.levelupOpen,pendingLevels:lt.pendingLevels,ended:lt.ended,paused:lt.paused,levels:{...lt.levels},stats:{atk:lt.stats.atk,aspd:lt.stats.aspd,maxHp:lt.stats.maxHp,crit:lt.stats.crit,element:lt.stats.element},ok:lt.ok}}window.__dragonSurvivor={ready:!1,meta:St,ads:Xn,get arena(){return lt},state:()=>({tab:ja,gold:St.gold,gems:St.gems,busy:Ar,activeId:St.activeId,dragons:St.dragons.length,pending:St.pending.length,hatchOpen:D.hatch.classList.contains("open"),detailOpen:D.detail.classList.contains("open"),battleOpen:!D.battle.hidden,battle:qM(),perms:{...St.perms},best:{...St.best},stage:St.progress.selected,progress:{...St.progress},stages:Dc,infinite:!0,levels:lt?{...lt.levels}:{},elapsed:lt?lt.time:0,ads:{supported:!!Xn.supported,groupId:Xn.adGroupId,reviveOffered:!!mi,reviveUsed:lo,reviveVisible:!!(D.reviveAdBtn&&!D.reviveAdBtn.hidden),freePullVisible:!!(D.adPull1&&!D.adPull1.hidden)}}),startBattle:Wc,leaveBattle:yf,setTab:co,pull:uo,queue:i=>{rc=[...i]},openHatch:Bc,hatchCurrent:$r,closeHatch:fo,equipDragon:Hc,openDetail:Vc,closeDetail:Gr,buyUpgrade:i=>{const t=St.buyPerm(i);return t&&(Bn(),zr(),gi()),t},pickLevelUp:Sf,dev:{setTossFrame:i=>{const t=document.documentElement;return t.classList.toggle("in-toss",!!i),t.style.setProperty("--capsule-top",i?"52px":"0px"),!0},setTimeScale:i=>{lt&&(lt.timeScale=i)},setTime:i=>{lt&&(lt.time=i)},spawnEnemyAt:(i,t,e)=>{if(!lt)return null;const n=lt.spawnEnemy(i);return n&&(n.x=lt.hero.x+(t||2),n.z=lt.hero.z+(e||0)),!!n},hatch:i=>{const t=St.addDragon(oc(i||"white"));return Bn(),ji(),t.id},spawnBoss:(i,t,e)=>lt?(lt.spawnBoss(i||"goblin-king",t===void 0?{}:{x:t,z:e}),!0):!1,bossInfo:()=>lt?lt.bosses.map(i=>({kind:i.kind,name:i.name,hp:i.hp,maxHp:i.maxHp,x:i.x,z:i.z,state:i.state,move:i.move?i.move.id:null,pose:i.pose,alive:i.alive})):[],forceBossMove:i=>{if(!lt)return!1;const t=lt.bosses.find(e=>e.alive);return t?(t.cds={},lt.startBossMove(t,1,i),t.move?t.move.id:null):!1},forceBossMoveAll:i=>{if(!lt)return!1;for(const t of lt.bosses)t.alive&&(t.cds={},lt.startBossMove(t,1,i));return!0},selectStage:i=>{const t=St.selectStage(i);return t&&(Br(),kr()),t},clearStage:i=>{const t=St.completeStage(i);return Br(),kr(),t},stageInfo:i=>{const t=Cn(i||St.progress.selected);return{n:t.n,name:t.name,theme:t.theme.ko,duration:t.duration,waveCount:t.waveCount,bossTimes:t.bossTimes,bossKinds:t.bossPlan.map(e=>e.kind),bossKind:t.bossKind,bossCycle:t.bossCycle,bossScale:t.bossScale,bossCycleLabel:t.bossCycleLabel,bossHpMul:t.bossHpMul,pool:t.pool.map(([e,n])=>[e,Math.round(n*100)/100]),maxEnemies:t.maxEnemies,batch:t.batch,hpMul:t.hpMul,dmgMul:t.dmgMul,bossDmgMul:t.bossDmgMul,goldMul:t.goldMul}},bossCatalog:()=>Ja.map((i,t)=>({index:t,kind:i,name:Nc[i],moves:pf(i).map(e=>({id:e.id,name:e.name,effect:e.effect,shape:e.shape}))})),spawnBossScaled:(i,t,e,n)=>lt?(lt.spawnBoss(i,{x:e,z:n,scaleMul:t}),!0):!1,hazardInfo:()=>lt?{zones:lt.zones.length,shockwaves:lt.shockwaves.length,lasers:lt.lasers.length,pulls:lt.pulls.length,chains:lt.chains.length,strikes:lt.strikes.length,bullets:lt.bullets.length}:null,seamStats:()=>{if(!lt)return null;const i=lt.terrain.floor.material,e=i.map.image,n=e.width,s=e.height,r=document.createElement("canvas");r.width=n,r.height=s;const a=r.getContext("2d");a.drawImage(e,0,0);const o=a.getImageData(0,0,n,s).data,l=(d,f)=>{let u=0;for(let p=0;p<s;p++){const v=(p*n+d)*4,m=(p*n+f)*4;u+=Math.abs(o[v]-o[m])+Math.abs(o[v+1]-o[m+1])+Math.abs(o[v+2]-o[m+2])}return u/(s*3)},c=i.normalMap;let h=null;if(c&&c.image&&c.image.data){const d=c.image.width,f=c.image.data,u=(p,v)=>{let m=0;for(let g=0;g<d;g++){const x=(g*d+p)*4,S=(g*d+v)*4;m+=Math.abs(f[x]-f[S])+Math.abs(f[x+1]-f[S+1])}return m/(d*2)};h={edge:u(0,d-1),inner:u(d>>1,(d>>1)+1)}}return{width:n,edge:l(0,n-1),inner:l(n>>1,(n>>1)+1),rowEdge:(()=>{let d=0;for(let f=0;f<n;f++){const u=f*4,p=((s-1)*n+f)*4;d+=Math.abs(o[u]-o[p])+Math.abs(o[u+1]-o[p+1])+Math.abs(o[u+2]-o[p+2])}return d/(n*3)})(),normal:h}},damageHero:i=>{lt&&lt.damageHero(i)},setHp:i=>{lt&&(lt.hp=i)},grantXp:i=>{lt&&lt.addXp(i)},killBoss:i=>{if(!lt)return!1;const t=i?lt.bosses.filter(e=>e.kind===i):[...lt.bosses];for(const e of t)lt.hitEnemy(e,1e12,{});return!0},finish:i=>{lt&&lt.finish(!!i,"dev")},reviveNow:()=>Ef(),adPull:()=>Mf(),addGold:i=>{St.addGold(i),Bn()},addGems:i=>{St.addGems(i),Bn()},resetSave:()=>{St.reset(),Bn(),gi(),ji(),zr()},auraStats:cp,statsApi:{computeStats:Ds},partCount:ks.reduce((i,t)=>i+t.parts.length,0),elements:Object.keys(zn),elementMeta:i=>zn[i],signatureTrait:Qf,dragonElement:i=>{const t=St.findDragon(i||St.activeId);return t?xi(t):null}}};$M.then(()=>{window.__dragonSurvivor.ready=!0,D.app.classList.add("ready")});
