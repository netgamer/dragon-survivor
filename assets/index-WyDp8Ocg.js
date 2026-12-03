var ap=Object.defineProperty;var op=(i,t,e)=>t in i?ap(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var Eh=(i,t,e)=>op(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const lp=""+new URL("white-egg-BYvHLeYs.webp",import.meta.url).href,cp=""+new URL("spotted-egg-DFDnlvji.webp",import.meta.url).href,hp=""+new URL("forest-egg-Dw_IZfLQ.webp",import.meta.url).href,dp=""+new URL("fire-egg-ChZnWZ4f.webp",import.meta.url).href,up=""+new URL("ice-egg-BEFVn_Qz.webp",import.meta.url).href,fp=""+new URL("thunder-egg-CMRwvceS.webp",import.meta.url).href,pp=""+new URL("golden-egg-xaoK80yb.webp",import.meta.url).href,mp=""+new URL("diamond-egg-QIeFIyTJ.webp",import.meta.url).href,Oi={common:{key:"common",label:"일반",color:"#a9b8cf",glow:"rgba(170,186,210,0.55)",rank:0},rare:{key:"rare",label:"희귀",color:"#3fc8ff",glow:"rgba(63,200,255,0.65)",rank:1},epic:{key:"epic",label:"영웅",color:"#b673ff",glow:"rgba(182,115,255,0.7)",rank:2},legendary:{key:"legendary",label:"전설",color:"#ffd24d",glow:"rgba(255,210,77,0.75)",rank:3,rainbow:!0}},rs=[{id:"white",name:"하얀 알",rarity:"common",weight:30,img:lp,banner:"🥚 하얀 알 획득!",desc:"어디서나 만날 수 있는 평범한 알. 그래도 첫 알은 언제나 두근거린다."},{id:"spotted",name:"점박이 알",rarity:"common",weight:26,img:cp,banner:"🔵 점박이 알 획득!",desc:"민트빛 껍질에 동그란 점이 옹기종기. 톡톡 두드리면 웃음이 난다."},{id:"forest",name:"숲의 알",rarity:"common",weight:20,img:hp,banner:"🌿 숲의 알 획득!",desc:"이끼와 작은 잎사귀가 감싼 알. 귀를 대면 숲의 숨소리가 들린다."},{id:"fire",name:"불꽃 알",rarity:"rare",weight:11,img:dp,banner:"🔥 불꽃 알 획득!",desc:"흑요석 껍질 사이로 마그마가 흐른다. 만지면 따끈따끈."},{id:"ice",name:"얼음 알",rarity:"rare",weight:8,img:up,banner:"❄️ 얼음 알 획득!",desc:"사파이어빛 얼음 결정으로 빚은 알. 주위에 서리가 내린다."},{id:"thunder",name:"번개 알",rarity:"epic",weight:3.2,img:fp,banner:"⚡ 번개 알 강림!!",desc:"보랏빛 플라스마가 감돈다. 손끝이 찌릿, 하늘이 노려보는 기분."},{id:"golden",name:"황금알",rarity:"epic",weight:1.4,img:pp,banner:"⚡ 황금 번개!!",desc:"24K 순금에 용의 비늘이 새겨진 알. 만지는 순간 부자가 된 기분."},{id:"diamond",name:"다이아몬드알",rarity:"legendary",weight:.4,img:mp,banner:"🌈 무지개 번개!!!",desc:"무지개 빛을 갈라 품은 전설의 알. 세상에 단 하나뿐인 빛."}],as=Object.fromEntries(rs.map(i=>[i.id,i])),gu=rs.reduce((i,t)=>i+t.weight,0);function xu(i=Math.random){let t=i()*gu;for(const e of rs)if(t-=e.weight,t<0)return e;return rs[rs.length-1]}function Th(i=Math.random){return xu(i).id}function gp(){const i={};for(const e of rs)i[e.rarity]=(i[e.rarity]||0)+e.weight;const t=e=>{const n=Math.round(e/gu*1e3)/10;return Number.isInteger(n)?`${n}%`:`${n.toFixed(1)}%`};return["common","rare","epic","legendary"].filter(e=>i[e]).map(e=>`${Oi[e].label} ${t(i[e])}`).join(" · ")}const Ah="dragon-survivor.sound";class xp{constructor(){this.enabled=!0,this.ctx=null,this.master=null,this.noiseBuf=null,this.lastTick=0,this.adPaused=!1;try{localStorage.getItem(Ah)==="off"&&(this.enabled=!1)}catch{}}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return!1;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.enabled?.9:0,this.master.connect(this.ctx.destination),this.noiseBuf=this._noiseBuffer()}return this.ctx.state==="suspended"&&this.ctx.resume(),!0}setEnabled(t){this.enabled=!!t,this.master&&(this.master.gain.cancelScheduledValues(this.ctx.currentTime),this.master.gain.setTargetAtTime(this.enabled?.9:0,this.ctx.currentTime,.02));try{localStorage.setItem(Ah,this.enabled?"on":"off")}catch{}}toggle(){return this.setEnabled(!this.enabled),this.enabled}get ready(){return!!this.ctx&&this.ctx.state==="running"&&this.enabled}pauseForAd(){if(this.adPaused=!0,this.ctx&&this.ctx.state==="running")try{this.ctx.suspend()}catch{}}resumeFromAd(){if(this.adPaused=!1,this.ctx&&this.ctx.state==="suspended")try{this.ctx.resume()}catch{}}_noiseBuffer(){const t=Math.floor(this.ctx.sampleRate*1.2),e=this.ctx.createBuffer(1,t,this.ctx.sampleRate),n=e.getChannelData(0);for(let s=0;s<t;s++)n[s]=Math.random()*2-1;return e}_tone({freq:t,to:e,dur:n=.18,type:s="sine",vol:r=.18,at:a=0,attack:o=.006}){if(!this.ready)return;const l=this.ctx.currentTime+a,c=this.ctx.createOscillator(),h=this.ctx.createGain();c.type=s,c.frequency.setValueAtTime(t,l),e&&c.frequency.exponentialRampToValueAtTime(Math.max(20,e),l+n),h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(r,l+o),h.gain.exponentialRampToValueAtTime(1e-4,l+n),c.connect(h).connect(this.master),c.start(l),c.stop(l+n+.02)}_noise({dur:t=.5,vol:e=.25,at:n=0,from:s=6e3,to:r=200,type:a="lowpass",q:o=1}){if(!this.ready||!this.noiseBuf)return;const l=this.ctx.currentTime+n,c=this.ctx.createBufferSource();c.buffer=this.noiseBuf;const h=this.ctx.createBiquadFilter();h.type=a,h.Q.value=o,h.frequency.setValueAtTime(s,l),h.frequency.exponentialRampToValueAtTime(Math.max(60,r),l+t);const d=this.ctx.createGain();d.gain.setValueAtTime(1e-4,l),d.gain.exponentialRampToValueAtTime(e,l+.01),d.gain.exponentialRampToValueAtTime(1e-4,l+t),c.connect(h).connect(d).connect(this.master),c.start(l),c.stop(l+t+.02)}tick(t=1){if(!this.ready)return;const e=this.ctx.currentTime;if(e-this.lastTick<.022)return;this.lastTick=e;const n=Math.max(0,Math.min(1,t));this._tone({freq:620+520*n,to:430+260*n,dur:.055,type:"triangle",vol:.055}),this._tone({freq:1800+900*n,dur:.02,type:"square",vol:.012})}click(){this.ready&&this._tone({freq:660,to:990,dur:.07,type:"triangle",vol:.06})}crack(t=1){if(!this.ready)return;const e=Math.max(.1,Math.min(1,t));this._noise({dur:.07+.1*e,vol:.05+.16*e,from:9e3,to:1800,type:"highpass",q:2}),this._tone({freq:150-30*e,to:55,dur:.1+.06*e,type:"square",vol:.04+.05*e})}burst(t=1){if(!this.ready)return;this._noise({dur:.5,vol:.24,from:7e3,to:250,type:"lowpass",q:.8}),this._tone({freq:180,to:46,dur:.4,type:"sine",vol:.3}),this._tone({freq:90,to:40,dur:.55,type:"triangle",vol:.18,at:.02}),[523.25,659.25,783.99,1046.5,1318.5,1567.98].slice(0,3+t).forEach((n,s)=>this._tone({freq:n,dur:.34,type:"triangle",vol:.1,at:.1+s*.07})),this._noise({dur:.9,vol:.07,at:.2,from:12e3,to:5e3,type:"highpass"})}reveal(t=0){if(!this.ready)return;if(t<=0){this._tone({freq:523.25,dur:.22,type:"sine",vol:.16}),this._tone({freq:783.99,dur:.34,type:"sine",vol:.13,at:.09});return}if(t===1){[523.25,659.25,783.99,1046.5].forEach((n,s)=>this._tone({freq:n,dur:.26,type:"triangle",vol:.14,at:s*.065})),this._noise({dur:.3,vol:.05,at:.05,from:9e3,to:3e3,type:"highpass"});return}if(t===2){this._noise({dur:.55,vol:.2,at:0,from:7e3,to:300}),this._tone({freq:90,to:42,dur:.5,type:"sine",vol:.3}),[659.25,830.61,987.77,1318.5].forEach((n,s)=>this._tone({freq:n,dur:.3,type:"sawtooth",vol:.075,at:.05+s*.07})),this._tone({freq:1567.98,dur:.6,type:"sine",vol:.1,at:.36});return}this._noise({dur:.9,vol:.28,at:0,from:9e3,to:200}),this._tone({freq:70,to:30,dur:.9,type:"sine",vol:.4});const e=[523.25,659.25,783.99,1046.5,1318.5,1567.98,2093];e.forEach((n,s)=>this._tone({freq:n,dur:.42,type:"triangle",vol:.12,at:.06+s*.062})),e.forEach((n,s)=>this._tone({freq:n*2,dur:.5,type:"sine",vol:.05,at:.2+s*.062})),this._tone({freq:2093,dur:1.1,type:"sine",vol:.1,at:.55}),this._tone({freq:2637,dur:1.1,type:"sine",vol:.07,at:.66}),this._noise({dur:1.2,vol:.07,at:.5,from:12e3,to:6e3,type:"highpass"})}shoot(t="white"){if(!this.ready)return;const e=this.ctx.currentTime;if(this._lastShot&&e-this._lastShot<.045)return;this._lastShot=e;const n={fire:[420,180,"sawtooth",.05],ice:[880,1320,"triangle",.045],thunder:[1200,2400,"square",.03],forest:[520,760,"sine",.045],gold:[220,110,"sawtooth",.05],diamond:[1600,2600,"triangle",.035],white:[760,1180,"sine",.04],spotted:[640,980,"triangle",.04]},[s,r,a,o]=n[t]||n.white;this._tone({freq:s,to:r,dur:.09,type:a,vol:o})}skill(t="white"){if(!this.ready)return;const e={fire:180,ice:720,thunder:900,forest:420,gold:140,diamond:1400,white:620,spotted:520}[t]||460;this._noise({dur:.36,vol:.07,from:5e3,to:900,type:"lowpass",q:.9}),this._tone({freq:e,to:e*2.2,dur:.3,type:"triangle",vol:.1}),this._tone({freq:e*.5,to:e,dur:.35,type:"sine",vol:.08,at:.02})}zap(){this.ready&&(this._noise({dur:.18,vol:.1,from:11e3,to:3e3,type:"highpass",q:3}),this._tone({freq:2200,to:600,dur:.16,type:"sawtooth",vol:.05}))}kill(){if(!this.ready)return;const t=this.ctx.currentTime;this._lastKill&&t-this._lastKill<.06||(this._lastKill=t,this._tone({freq:240,to:90,dur:.08,type:"square",vol:.03}))}hurt(){this.ready&&(this._noise({dur:.24,vol:.13,from:1800,to:200,type:"lowpass",q:1.2}),this._tone({freq:140,to:60,dur:.26,type:"sawtooth",vol:.12}))}pickup(){if(!this.ready)return;const t=this.ctx.currentTime;this._lastPick&&t-this._lastPick<.07||(this._lastPick=t,this._tone({freq:1180,to:1720,dur:.06,type:"sine",vol:.03}))}levelup(){this.ready&&([523.25,659.25,783.99,1046.5,1318.5].forEach((t,e)=>this._tone({freq:t,dur:.3,type:"triangle",vol:.11,at:e*.06})),this._noise({dur:.5,vol:.05,from:9e3,to:4e3,type:"highpass"}))}upgrade(){this.ready&&[680,880,1180].forEach((t,e)=>this._tone({freq:t,dur:.16,type:"triangle",vol:.08,at:e*.05}))}boss(){this.ready&&(this._tone({freq:70,to:42,dur:1.1,type:"sawtooth",vol:.18}),this._tone({freq:105,to:62,dur:1,type:"square",vol:.07,at:.05}),this._noise({dur:1.2,vol:.06,from:900,to:120,type:"lowpass",q:1}))}battleStart(){this.ready&&[392,523.25,659.25].forEach((t,e)=>this._tone({freq:t,dur:.32,type:"triangle",vol:.09,at:e*.07}))}victory(){if(!this.ready)return;[523.25,659.25,783.99,1046.5,1318.5,1567.98,2093].forEach((e,n)=>this._tone({freq:e,dur:.4,type:"triangle",vol:.12,at:n*.09})),this._noise({dur:1.1,vol:.06,at:.2,from:12e3,to:6e3,type:"highpass"})}defeat(){this.ready&&([392,349.23,293.66,220].forEach((t,e)=>this._tone({freq:t,dur:.42,type:"triangle",vol:.1,at:e*.13})),this._tone({freq:110,to:55,dur:.9,type:"sine",vol:.12,at:.3}))}}const xs=(i,t,e)=>i<t?t:i>e?e:i,vp=i=>1-Math.pow(1-i,3.2);class _p{constructor({el:t,track:e,frame:n,onTick:s}){for(this.el=t,this.track=e,this.frame=n,this.onTick=s||(()=>{}),this.items=[],this.cards=new Map,this.p=0,this.cardW=220,this.cardH=272,this.pitch=202,this.spinning=!1,this.winIndex=-1;this.items.length<60;)this.items.push(Th());this.render(this.p),this._measure(),this.render(this.p),window.addEventListener("resize",()=>{this._measure(),this.render(this.p)})}_measure(){const t=this.cards.get(Math.round(this.p))||this.cards.values().next().value;if(!t)return;const e=t.offsetWidth,n=t.offsetHeight;e>0&&(this.cardW=e,this.cardH=n,this.pitch=e*.8)}_fill(t){for(;this.items.length<=t;)this.items.push(Th())}_makeCard(t){const e=document.createElement("div");return e.className="card",e.dataset.index=String(t),e.innerHTML='<div class="card-art"><img alt="" draggable="false" decoding="async" /></div><div class="card-veil"></div><div class="card-name"></div>',this.track.appendChild(e),this._paintCard(e,this.items[t]),e}_paintCard(t,e){var r;const n=as[e]||as.white;t.dataset.egg=e,t.dataset.rarity=n.rarity,t.dataset.rank=String((r={common:0,rare:1,epic:2,legendary:3}[n.rarity])!=null?r:0);const s=t.querySelector("img");s.getAttribute("src")!==n.img&&(s.src=n.img,s.alt=n.name),t.querySelector(".card-name").textContent=n.name}render(t){const e=Math.floor(t)-5,n=Math.ceil(t)+5;for(const[s,r]of this.cards)(s<e-1||s>n+1)&&(r.remove(),this.cards.delete(s));for(let s=e;s<=n;s++){let r=this.cards.get(s);r?r.dataset.egg!==this.items[s]&&this._paintCard(r,this.items[s]):(r=this._makeCard(s),this.cards.set(s,r));const a=s-t,o=xs(a,-5,5),l=xs(-o*30,-66,66),c=a*this.pitch,h=-Math.abs(o)*this.cardW*.72,d=1/(1+Math.abs(o)*.05),u=xs(1-Math.abs(o)*.24,.05,1);r.style.transform=`translate3d(${c.toFixed(1)}px, 0, ${h.toFixed(1)}px) rotateY(${l.toFixed(1)}deg) scale(${d.toFixed(3)})`,r.style.opacity=u.toFixed(3),r.style.zIndex=String(400-Math.round(Math.abs(o)*10)),r.classList.toggle("is-center",Math.abs(a)<.5),r.classList.toggle("is-win",s===this.winIndex&&Math.abs(a)<.5),r.querySelector(".card-veil").style.opacity=xs(Math.abs(o)*.38,0,.86).toFixed(3)}}spinTo(t,{duration:e=4200,distance:n=38}={}){if(this.spinning)return Promise.resolve(null);this.spinning=!0,this.el.classList.add("spinning");const s=this.p,r=Math.round(s+n);return this._fill(r+12),this.items[r]=t,this.winIndex=-1,new Promise(a=>{const o=performance.now();let l=Math.round(s);const c=h=>{const d=xs((h-o)/e,0,1);let u=s+(r-s)*vp(d);if(d>.8){const p=(d-.8)/.2;u+=Math.sin(p*Math.PI*2.6)*(1-p)*(1-p)*.45}this.p=u,this.render(u);const f=Math.round(u);if(f!==l){l=f;const p=xs((r-u)/10,0,1);this.onTick(p,Math.max(0,r-u))}d<1?requestAnimationFrame(c):(this.p=r,this.winIndex=r,this.render(r),this.spinning=!1,this.el.classList.remove("spinning"),a(this.items[r]))};requestAnimationFrame(c)})}setFrameColor(t,e){this.el.style.setProperty("--rar",t),this.el.style.setProperty("--rar-glow",e||t)}centerRect(){return this.frame.getBoundingClientRect()}}const Js=[{id:"bg",ko:"배경",parts:[{id:"ivory",name:"상아빛 배경",element:"white",rarity:"common",img:"parts/bg/ivory.webp",thumb:"parts/thumb/bg/ivory.webp"},{id:"spotted",name:"점박이 배경",element:"spotted",rarity:"common",img:"parts/bg/spotted.webp",thumb:"parts/thumb/bg/spotted.webp"},{id:"moss",name:"이끼빛 배경",element:"forest",rarity:"common",img:"parts/bg/moss.webp",thumb:"parts/thumb/bg/moss.webp"},{id:"sandstone",name:"사암빛 배경",element:"white",rarity:"common",img:"parts/bg/sandstone.webp",thumb:"parts/thumb/bg/sandstone.webp"},{id:"magma",name:"용암 배경",element:"fire",rarity:"rare",img:"parts/bg/magma.webp",thumb:"parts/thumb/bg/magma.webp"},{id:"frost",name:"빙하 배경",element:"ice",rarity:"rare",img:"parts/bg/frost.webp",thumb:"parts/thumb/bg/frost.webp"},{id:"pearl",name:"진주 배경",element:"ice",rarity:"rare",img:"parts/bg/pearl.webp",thumb:"parts/thumb/bg/pearl.webp"},{id:"storm",name:"뇌광 배경",element:"thunder",rarity:"epic",img:"parts/bg/storm.webp",thumb:"parts/thumb/bg/storm.webp"},{id:"gilded",name:"황금 배경",element:"gold",rarity:"epic",img:"parts/bg/gilded.webp",thumb:"parts/thumb/bg/gilded.webp"},{id:"tempest",name:"폭풍 배경",element:"thunder",rarity:"epic",img:"parts/bg/tempest.webp",thumb:"parts/thumb/bg/tempest.webp"},{id:"prism",name:"다이아 배경",element:"diamond",rarity:"legendary",img:"parts/bg/prism.webp",thumb:"parts/thumb/bg/prism.webp"},{id:"opal",name:"오팔 배경",element:"diamond",rarity:"legendary",img:"parts/bg/opal.webp",thumb:"parts/thumb/bg/opal.webp"}]},{id:"wings",ko:"날개",parts:[{id:"ivory",name:"상아빛 날개",element:"white",rarity:"common",img:"parts/wings/ivory.webp",thumb:"parts/thumb/wings/ivory.webp"},{id:"spotted",name:"점박이 날개",element:"spotted",rarity:"common",img:"parts/wings/spotted.webp",thumb:"parts/thumb/wings/spotted.webp"},{id:"moss",name:"이끼빛 날개",element:"forest",rarity:"common",img:"parts/wings/moss.webp",thumb:"parts/thumb/wings/moss.webp"},{id:"sandstone",name:"사암빛 날개",element:"white",rarity:"common",img:"parts/wings/sandstone.webp",thumb:"parts/thumb/wings/sandstone.webp"},{id:"magma",name:"용암 날개",element:"fire",rarity:"rare",img:"parts/wings/magma.webp",thumb:"parts/thumb/wings/magma.webp"},{id:"frost",name:"빙하 날개",element:"ice",rarity:"rare",img:"parts/wings/frost.webp",thumb:"parts/thumb/wings/frost.webp"},{id:"pearl",name:"진주 날개",element:"ice",rarity:"rare",img:"parts/wings/pearl.webp",thumb:"parts/thumb/wings/pearl.webp"},{id:"storm",name:"뇌광 날개",element:"thunder",rarity:"epic",img:"parts/wings/storm.webp",thumb:"parts/thumb/wings/storm.webp"},{id:"gilded",name:"황금 날개",element:"gold",rarity:"epic",img:"parts/wings/gilded.webp",thumb:"parts/thumb/wings/gilded.webp"},{id:"tempest",name:"폭풍 날개",element:"thunder",rarity:"epic",img:"parts/wings/tempest.webp",thumb:"parts/thumb/wings/tempest.webp"},{id:"prism",name:"다이아 날개",element:"diamond",rarity:"legendary",img:"parts/wings/prism.webp",thumb:"parts/thumb/wings/prism.webp"},{id:"opal",name:"오팔 날개",element:"diamond",rarity:"legendary",img:"parts/wings/opal.webp",thumb:"parts/thumb/wings/opal.webp"}]},{id:"body",ko:"몸",parts:[{id:"ivory",name:"상아빛 비늘",element:"white",rarity:"common",img:"parts/body/ivory.webp",thumb:"parts/thumb/body/ivory.webp"},{id:"spotted",name:"점박이 비늘",element:"spotted",rarity:"common",img:"parts/body/spotted.webp",thumb:"parts/thumb/body/spotted.webp"},{id:"moss",name:"이끼빛 비늘",element:"forest",rarity:"common",img:"parts/body/moss.webp",thumb:"parts/thumb/body/moss.webp"},{id:"sandstone",name:"사암빛 비늘",element:"white",rarity:"common",img:"parts/body/sandstone.webp",thumb:"parts/thumb/body/sandstone.webp"},{id:"magma",name:"용암 비늘",element:"fire",rarity:"rare",img:"parts/body/magma.webp",thumb:"parts/thumb/body/magma.webp"},{id:"frost",name:"빙하 비늘",element:"ice",rarity:"rare",img:"parts/body/frost.webp",thumb:"parts/thumb/body/frost.webp"},{id:"pearl",name:"진주 비늘",element:"ice",rarity:"rare",img:"parts/body/pearl.webp",thumb:"parts/thumb/body/pearl.webp"},{id:"storm",name:"뇌광 비늘",element:"thunder",rarity:"epic",img:"parts/body/storm.webp",thumb:"parts/thumb/body/storm.webp"},{id:"gilded",name:"황금 비늘",element:"gold",rarity:"epic",img:"parts/body/gilded.webp",thumb:"parts/thumb/body/gilded.webp"},{id:"tempest",name:"폭풍 비늘",element:"thunder",rarity:"epic",img:"parts/body/tempest.webp",thumb:"parts/thumb/body/tempest.webp"},{id:"prism",name:"다이아 비늘",element:"diamond",rarity:"legendary",img:"parts/body/prism.webp",thumb:"parts/thumb/body/prism.webp"},{id:"opal",name:"오팔 비늘",element:"diamond",rarity:"legendary",img:"parts/body/opal.webp",thumb:"parts/thumb/body/opal.webp"}]},{id:"eyes",ko:"눈",parts:[{id:"ivory",name:"상아빛 눈",element:"white",rarity:"common",img:"parts/eyes/ivory.webp",thumb:"parts/thumb/eyes/ivory.webp"},{id:"spotted",name:"점박이 눈",element:"spotted",rarity:"common",img:"parts/eyes/spotted.webp",thumb:"parts/thumb/eyes/spotted.webp"},{id:"moss",name:"이끼빛 눈",element:"forest",rarity:"common",img:"parts/eyes/moss.webp",thumb:"parts/thumb/eyes/moss.webp"},{id:"sandstone",name:"사암빛 눈",element:"white",rarity:"common",img:"parts/eyes/sandstone.webp",thumb:"parts/thumb/eyes/sandstone.webp"},{id:"magma",name:"용암 눈",element:"fire",rarity:"rare",img:"parts/eyes/magma.webp",thumb:"parts/thumb/eyes/magma.webp"},{id:"frost",name:"빙하 눈",element:"ice",rarity:"rare",img:"parts/eyes/frost.webp",thumb:"parts/thumb/eyes/frost.webp"},{id:"pearl",name:"진주 눈",element:"ice",rarity:"rare",img:"parts/eyes/pearl.webp",thumb:"parts/thumb/eyes/pearl.webp"},{id:"storm",name:"뇌광 눈",element:"thunder",rarity:"epic",img:"parts/eyes/storm.webp",thumb:"parts/thumb/eyes/storm.webp"},{id:"gilded",name:"황금 눈",element:"gold",rarity:"epic",img:"parts/eyes/gilded.webp",thumb:"parts/thumb/eyes/gilded.webp"},{id:"tempest",name:"폭풍 눈",element:"thunder",rarity:"epic",img:"parts/eyes/tempest.webp",thumb:"parts/thumb/eyes/tempest.webp"},{id:"prism",name:"다이아 눈",element:"diamond",rarity:"legendary",img:"parts/eyes/prism.webp",thumb:"parts/thumb/eyes/prism.webp"},{id:"opal",name:"오팔 눈",element:"diamond",rarity:"legendary",img:"parts/eyes/opal.webp",thumb:"parts/thumb/eyes/opal.webp"}]},{id:"horns",ko:"뿔",parts:[{id:"ivory",name:"상아빛 뿔",element:"white",rarity:"common",img:"parts/horns/ivory.webp",thumb:"parts/thumb/horns/ivory.webp"},{id:"spotted",name:"점박이 뿔",element:"spotted",rarity:"common",img:"parts/horns/spotted.webp",thumb:"parts/thumb/horns/spotted.webp"},{id:"moss",name:"이끼빛 뿔",element:"forest",rarity:"common",img:"parts/horns/moss.webp",thumb:"parts/thumb/horns/moss.webp"},{id:"sandstone",name:"사암빛 뿔",element:"white",rarity:"common",img:"parts/horns/sandstone.webp",thumb:"parts/thumb/horns/sandstone.webp"},{id:"magma",name:"용암 뿔",element:"fire",rarity:"rare",img:"parts/horns/magma.webp",thumb:"parts/thumb/horns/magma.webp"},{id:"frost",name:"빙하 뿔",element:"ice",rarity:"rare",img:"parts/horns/frost.webp",thumb:"parts/thumb/horns/frost.webp"},{id:"pearl",name:"진주 뿔",element:"ice",rarity:"rare",img:"parts/horns/pearl.webp",thumb:"parts/thumb/horns/pearl.webp"},{id:"storm",name:"뇌광 뿔",element:"thunder",rarity:"epic",img:"parts/horns/storm.webp",thumb:"parts/thumb/horns/storm.webp"},{id:"gilded",name:"황금 뿔",element:"gold",rarity:"epic",img:"parts/horns/gilded.webp",thumb:"parts/thumb/horns/gilded.webp"},{id:"tempest",name:"폭풍 뿔",element:"thunder",rarity:"epic",img:"parts/horns/tempest.webp",thumb:"parts/thumb/horns/tempest.webp"},{id:"prism",name:"다이아 뿔",element:"diamond",rarity:"legendary",img:"parts/horns/prism.webp",thumb:"parts/thumb/horns/prism.webp"},{id:"opal",name:"오팔 뿔",element:"diamond",rarity:"legendary",img:"parts/horns/opal.webp",thumb:"parts/thumb/horns/opal.webp"}]},{id:"acc",ko:"장식",parts:[{id:"ivory",name:"상아빛 목걸이",element:"white",rarity:"common",img:"parts/acc/ivory.webp",thumb:"parts/thumb/acc/ivory.webp"},{id:"spotted",name:"점박이 목걸이",element:"spotted",rarity:"common",img:"parts/acc/spotted.webp",thumb:"parts/thumb/acc/spotted.webp"},{id:"moss",name:"이끼빛 목걸이",element:"forest",rarity:"common",img:"parts/acc/moss.webp",thumb:"parts/thumb/acc/moss.webp"},{id:"sandstone",name:"사암빛 목걸이",element:"white",rarity:"common",img:"parts/acc/sandstone.webp",thumb:"parts/thumb/acc/sandstone.webp"},{id:"magma",name:"용암 목걸이",element:"fire",rarity:"rare",img:"parts/acc/magma.webp",thumb:"parts/thumb/acc/magma.webp"},{id:"frost",name:"빙하 목걸이",element:"ice",rarity:"rare",img:"parts/acc/frost.webp",thumb:"parts/thumb/acc/frost.webp"},{id:"pearl",name:"진주 목걸이",element:"ice",rarity:"rare",img:"parts/acc/pearl.webp",thumb:"parts/thumb/acc/pearl.webp"},{id:"storm",name:"뇌광 목걸이",element:"thunder",rarity:"epic",img:"parts/acc/storm.webp",thumb:"parts/thumb/acc/storm.webp"},{id:"gilded",name:"황금 목걸이",element:"gold",rarity:"epic",img:"parts/acc/gilded.webp",thumb:"parts/thumb/acc/gilded.webp"},{id:"tempest",name:"폭풍 목걸이",element:"thunder",rarity:"epic",img:"parts/acc/tempest.webp",thumb:"parts/thumb/acc/tempest.webp"},{id:"prism",name:"다이아 목걸이",element:"diamond",rarity:"legendary",img:"parts/acc/prism.webp",thumb:"parts/thumb/acc/prism.webp"},{id:"opal",name:"오팔 목걸이",element:"diamond",rarity:"legendary",img:"parts/acc/opal.webp",thumb:"parts/thumb/acc/opal.webp"}]}],ni=Object.fromEntries(Js.flatMap(i=>i.parts.map(t=>[`${i.id}:${t.id}`,t]))),Mp=.8,yp={white:["white","spotted"],spotted:["spotted","white","forest"],forest:["forest","spotted"],fire:["fire","gold"],ice:["ice","white"],thunder:["thunder","gold"],golden:["gold","fire"],gold:["gold","fire"],diamond:["diamond","thunder"]},Co={white:{ko:"하양",adj:"상아빛",color:"#FFF0D2",glow:"rgba(255,232,184,.6)",icon:"🤍"},spotted:{ko:"점박이",adj:"점무늬",color:"#A8EFDA",glow:"rgba(140,255,224,.55)",icon:"🩵"},forest:{ko:"숲",adj:"이끼빛",color:"#A6D37E",glow:"rgba(155,255,122,.55)",icon:"🌿"},fire:{ko:"불꽃",adj:"화염",color:"#FF9251",glow:"rgba(255,122,49,.65)",icon:"🔥"},ice:{ko:"얼음",adj:"서리",color:"#A6E4FF",glow:"rgba(122,230,255,.6)",icon:"❄️"},thunder:{ko:"번개",adj:"뇌광",color:"#BB8CFF",glow:"rgba(196,155,255,.6)",icon:"⚡"},gold:{ko:"황금",adj:"황금",color:"#FFD35C",glow:"rgba(255,198,58,.6)",icon:"👑"},golden:{ko:"황금",adj:"황금",color:"#FFD35C",glow:"rgba(255,198,58,.6)",icon:"👑"},diamond:{ko:"다이아",adj:"다이아",color:"#DFF3FF",glow:"rgba(198,245,255,.7)",icon:"💎"}},Ch={common:50,rare:30,epic:15,legendary:5},Ml={common:0,rare:1,epic:2,legendary:3},Sp=["common","rare","epic","legendary"],bp=Object.fromEntries(Js.map(i=>[i.id,i.parts]));function vu(i,t){return(yp[t]||[t]).includes(i)}function wp(i,t){const e=i.reduce((s,r)=>s+Ch[r.rarity],0);let n=t()*e;for(const s of i)if(n-=Ch[s.rarity],n<0)return s;return i[i.length-1]}function Ep(i,t,e=Math.random){const n=bp[i],s=e()<Mp;let r=n.filter(a=>vu(a.element,t)===s);return r.length||(r=n),wp(r,e)}function wc(i,t=Math.random){const e={};let n=0,s=0;for(const r of Js){const a=Ep(r.id,i,t);e[r.id]=a.id,n=Math.max(n,Ml[a.rarity]),vu(a.element,i)&&s++}return{egg:i,parts:e,rarity:Sp[n],affinity:s/Js.length}}function Ec(i,t){return Js.map(e=>{const n=ni[`${e.id}:${i.parts[e.id]}`];return{layer:e.id,layerKo:e.ko,part:n,url:t+n.img,rarity:n.rarity}})}function Ya(i){return Oi[i.rarity]||Oi.common}function Si(i){const t=ni[`body:${i.parts.body}`];return t&&t.element||i.egg}function zi(i){return`${(Co[Si(i)]||Co[i.egg]||Co.white).adj} 드래곤`}function Tp(i){const t=Ec(i,"");return t.reduce((e,n)=>Ml[n.rarity]>Ml[e.rarity]?n:e,t[0])}const Ro="dragon-survivor.save.v1",sa=240,Rh=320,Ph=260,Zr=[{id:"atk",name:"공격력",icon:"⚔️",unit:.06,max:25,base:80,growth:1.26,desc:i=>`모든 공격 피해 +${Math.round(i*6)}%`},{id:"aspd",name:"공격속도",icon:"💨",unit:.04,max:20,base:120,growth:1.3,desc:i=>`기본 공격 속도 +${Math.round(i*4)}%`},{id:"hp",name:"최대 체력",icon:"❤️",unit:.05,max:25,base:90,growth:1.26,desc:i=>`최대 체력 +${Math.round(i*5)}%`},{id:"move",name:"이동속도",icon:"👣",unit:.03,max:15,base:140,growth:1.3,desc:i=>`이동 속도 +${Math.round(i*3)}%`},{id:"magnet",name:"획득 범위",icon:"🧲",unit:.09,max:15,base:100,growth:1.28,desc:i=>`경험치 자석 범위 +${Math.round(i*9)}%`},{id:"gold",name:"골드 보너스",icon:"💰",unit:.05,max:20,base:130,growth:1.3,desc:i=>`골드 획득 +${Math.round(i*5)}%`},{id:"skillPower",name:"속성 스킬 위력",icon:"✨",unit:.06,max:20,base:150,growth:1.28,desc:i=>`속성 스킬 피해 +${Math.round(i*6)}%`},{id:"skillSize",name:"속성 스킬 범위",icon:"🌊",unit:.04,max:12,base:160,growth:1.3,desc:i=>`속성 스킬 범위 +${Math.round(i*4)}%`},{id:"skillCd",name:"스킬 쿨타임 감소",icon:"⏱️",unit:.03,max:12,base:180,growth:1.32,desc:i=>`속성 스킬 쿨타임 -${Math.round(i*3)}%`}],yl=Object.fromEntries(Zr.map(i=>[i.id,i]));function Lh(i,t){const e=i.base*Math.pow(i.growth,t);return Math.round(e/10)*10}const Sl=30,Ap=120,Cp=1.22,Rp=.012;function Ih(i){const t=Math.max(1,Math.floor(Number(i)||1));return Math.round(Ap*Math.pow(Cp,t-1))}function bl(i){return Math.max(0,Math.floor(Number(i&&i.xp)||0))}function os(i){let t=1,e=bl(i),n=Ih(1);for(;t<Sl&&e>=n;)e-=n,t+=1,n=Ih(t);const s=t>=Sl;return{level:t,xp:bl(i),into:s?0:e,need:s?0:n,pct:s?1:Math.min(1,e/n),maxed:s}}function wl(i){return os(i).level}function _u(i){return 1+Math.max(0,Math.floor(Number(i)||1)-1)*Rp}function Pp({kills:i=0,time:t=0,wave:e=1,win:n=!1}={}){const s=(Number(i)||0)+(Number(t)||0)/2+(Number(e)||1)*4+(n?80:0);return Math.max(1,Math.round(s))}function Mu(i,t){if(!i)return{before:1,after:1,gained:0,leveled:!1};const e=wl(i),n=Math.max(0,Math.round(Number(t)||0));i.xp=bl(i)+n;const s=wl(i);return{before:e,after:s,gained:n,leveled:s>e}}const Lp=Object.freeze({});function Dh(i){if(!i||typeof i!="object")return null;const t={};for(const e of Zr){const n=zs(i[e.id],e.max);n>0&&(t[e.id]=n)}return Object.keys(t).length?t:null}function Ip(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const zs=(i,t)=>Math.max(0,Math.min(t,Math.floor(Number(i)||0)));class Dp{constructor(){this.gold=Rh,this.gems=Ph,this.dragonUpgrades={},this.dragons=[],this.nextSerial=1,this.activeId=null,this.best={time:0,wave:1,kills:0,level:1},this.runs=0,this.wins=0,this.pulls=0,this.pending=[],this.progress={cleared:0,selected:1},this.created=0,this.load()}load(){let t=null;try{const e=localStorage.getItem(Ro);e&&(t=JSON.parse(e))}catch{t=null}if(t&&typeof t=="object"){this.gold=Math.max(0,Math.floor(Number(t.gold)||0)),this.gems=Math.max(0,Math.floor(Number(t.gems)||0)),this.dragons=Array.isArray(t.dragons)?t.dragons.filter(n=>n&&n.parts&&n.egg).slice(0,sa).map(n=>({...n,xp:Math.max(0,Math.floor(Number(n.xp)||0))})):[],this.nextSerial=Math.max(1,Math.floor(Number(t.nextSerial)||this.dragons.length+1)),this.activeId=t.activeId||null,this.best={...this.best,...t.best||{}},this.runs=zs(t.runs,1e9),this.wins=zs(t.wins,1e9),this.pulls=zs(t.pulls,1e9),this.pending=Array.isArray(t.pending)?t.pending.filter(n=>n&&n.uid&&n.egg):[];const e=t.progress&&typeof t.progress=="object"?t.progress:{};this.progress={cleared:zs(e.cleared,9999),selected:Math.max(1,zs(e.selected,9999)||1)},this.created=Number(t.created)||0}if(this.progress.selected>this.progress.cleared+1&&(this.progress.selected=Math.max(1,this.progress.cleared+1)),this.dragons.length||this.seedStarter(),!this.findDragon(this.activeId)){const e=this.dragons.reduce((n,s)=>El(s.rarity)>El(n.rarity)?s:n,this.dragons[0]);this.activeId=e?e.id:null}this.loadUpgrades(t),this.save()}loadUpgrades(t){this.dragonUpgrades={};const e=t&&t.dragonUpgrades;if(e&&typeof e=="object"){for(const r of this.dragons){const a=Dh(e[r.id]);a&&(this.dragonUpgrades[r.id]=a)}return}const n=this.activeDragon()||this.dragons[0],s=Dh(t&&t.perms);n&&s&&(this.dragonUpgrades[n.id]=s)}get perms(){return this.upgradesOf(this.activeId)}save(){try{localStorage.setItem(Ro,JSON.stringify({v:2,gold:this.gold,gems:this.gems,dragonUpgrades:this.dragonUpgrades,dragons:this.dragons.slice(0,sa),nextSerial:this.nextSerial,activeId:this.activeId,best:this.best,runs:this.runs,wins:this.wins,pulls:this.pulls,pending:this.pending,progress:this.progress,created:this.created||Date.now()}))}catch{}}seedStarter(){const t=Ip(7),e=wc("spotted",t);e.rarity="common";const n=this.addDragon(e);this.activeId=n.id}addDragon(t){const e=this.nextSerial++,n={id:`d${e.toString(36)}${Date.now().toString(36)}`,serial:e,egg:t.egg,parts:{...t.parts},rarity:t.rarity,affinity:typeof t.affinity=="number"?t.affinity:1,xp:0,ts:Date.now()};return this.dragons.unshift(n),this.dragons.length>sa&&(this.dragons.length=sa),this.save(),n}findDragon(t){return this.dragons.find(e=>e.id===t)||null}activeDragon(){return this.findDragon(this.activeId)||this.dragons[0]||null}setActive(t){return this.findDragon(t)?(this.activeId=t,this.save(),this.findDragon(t)):null}addPending(t){const e=`p${Date.now().toString(36)}${Math.random().toString(36).slice(2,7)}`;return this.pending.push({uid:e,egg:t,ts:Date.now()}),this.save(),e}takePending(t=0){if(!this.pending.length)return null;const[e]=this.pending.splice(t,1);return this.save(),e||null}addGold(t){const e=Math.max(0,Math.round(Number(t)||0));return this.gold+=e,this.save(),this.gold}addGems(t){const e=Math.max(0,Math.round(Number(t)||0));return this.gems+=e,this.save(),this.gems}canAfford(t=0,e=0){return this.gold>=t&&this.gems>=e}spend(t=0,e=0){return this.canAfford(t,e)?(this.gold-=t,this.gems-=e,this.save(),!0):!1}upgradesOf(t){return t&&this.dragonUpgrades[t]||Lp}upgradeTotal(t=this.activeId){const e=this.upgradesOf(t);return Zr.reduce((n,s)=>n+(e[s.id]||0),0)}permLevel(t,e=this.activeId){return this.upgradesOf(e)[t]||0}permNextCost(t,e=this.activeId){const n=yl[t];if(!n)return 1/0;const s=this.permLevel(t,e);return s>=n.max?1/0:Lh(n,s)}buyPerm(t,e=this.activeId){const n=yl[t],s=this.findDragon(e);if(!n||!s)return!1;const r=this.permLevel(t,s.id);if(r>=n.max)return!1;const a=Lh(n,r);if(this.gold<a)return!1;this.gold-=a;const o=this.dragonUpgrades[s.id]||(this.dragonUpgrades[s.id]={});return o[t]=r+1,this.save(),!0}stageCleared(t){return Number(t)<=this.progress.cleared}stageUnlocked(t){return Number(t)<=Math.max(1,this.progress.cleared+1)}selectStage(t){const e=Math.max(1,Math.floor(Number(t)||1));return this.stageUnlocked(e)?(this.progress.selected=e,this.save(),!0):!1}completeStage(t){const e=Math.max(1,Math.floor(Number(t)||1));let n=null;return e>this.progress.cleared&&(this.progress.cleared=e,n=e+1),this.progress.selected<=e&&(this.progress.selected=e+1),this.save(),n}recordRun({time:t=0,wave:e=1,kills:n=0,level:s=1,win:r=!1}={}){this.runs+=1,r&&(this.wins+=1),this.best.time=Math.max(this.best.time,Math.floor(t)),this.best.wave=Math.max(this.best.wave,Math.floor(e)),this.best.kills=Math.max(this.best.kills,Math.floor(n)),this.best.level=Math.max(this.best.level,Math.floor(s)),this.save()}reset(){try{localStorage.removeItem(Ro)}catch{}this.gold=Rh,this.gems=Ph,this.dragonUpgrades={},this.dragons=[],this.nextSerial=1,this.activeId=null,this.best={time:0,wave:1,kills:0,level:1},this.runs=0,this.wins=0,this.pulls=0,this.pending=[],this.progress={cleared:0,selected:1},this.seedStarter(),this.save()}}function El(i){var t;return(t={common:0,rare:1,epic:2,legendary:3}[i])!=null?t:0}const Ti=Math.PI*2,Tr={fire:{ko:"불꽃",accent:"#ff7a2e",rgb:"255,132,52",hot:"255,236,176"},ice:{ko:"얼음",accent:"#8fe6ff",rgb:"150,228,255",hot:"245,253,255"},forest:{ko:"숲",accent:"#ffd85e",rgb:"255,214,112",hot:"255,248,208",leaf:"150,227,106"},thunder:{ko:"번개",accent:"#b48cff",rgb:"180,140,255",hot:"246,238,255"},gold:{ko:"황금",accent:"#ffcf4d",rgb:"255,206,80",hot:"255,247,206"},diamond:{ko:"다이아",accent:"#a9ecff",rgb:"172,236,255",hot:"255,255,255"},white:{ko:"하양",accent:"#ffe6c2",rgb:"255,232,198",hot:"255,255,255"},spotted:{ko:"점박이",accent:"#9ff5dc",rgb:"160,245,222",hot:"255,255,255"}};function Vi(i,t){const e=document.createElement("canvas");return e.width=Math.max(1,Math.round(i)),e.height=Math.max(1,Math.round(t)),e}function Np(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Tc(i){let t=2166136261;for(let e=0;e<i.length;e++)t^=i.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}const vs=(i,t,e)=>i<t?t:i>e?e:i;function yu(i,t=40){if(!i)return null;let e;try{e=i.getContext("2d",{willReadFrequently:!0}).getImageData(0,0,i.width,i.height).data}catch{return null}const n=i.width,s=i.height;let r=0,a=0,o=0;for(let l=0;l<s;l++)for(let c=0;c<n;c++)e[(l*n+c)*4+3]<t||(r+=c,a+=l,o++);return o<6?null:{x:r/o/n,y:a/o/s}}function Su(i){const t=i.width,e=i.height;let n;try{n=i.getContext("2d",{willReadFrequently:!0}).getImageData(0,0,t,e).data}catch{return null}const s=new Float32Array(t).fill(1),r=new Float32Array(t).fill(0),a=new Float32Array(e).fill(0),o=new Float32Array(e).fill(1);let l=0,c=.5,h=1;for(let f=0;f<e;f++){const p=f/e;for(let v=0;v<t;v++){if(n[(f*t+v)*4+3]<26)continue;l++;const g=v/t;p<s[v]&&(s[v]=p),p>r[v]&&(r[v]=p),g>a[f]&&(a[f]=g),g<o[f]&&(o[f]=g),p<h&&(h=p,c=g)}}if(!l)return null;const d=[];for(let f=0;f<t;f+=2)s[f]<.94&&r[f]>0&&d.push({x:f/t,y:s[f]});const u=[];for(let f=0;f<e;f+=2)a[f]>.03&&u.push({x:a[f],y:f/e});return{crest:d,back:u,head:{x:c,y:h}}}const cr=new Map;function ds(i,t){let e=cr.get(i);if(!e)for(e=t(),cr.set(i,e);cr.size>24;)cr.delete(cr.keys().next().value);return e}function Tl(i){return ds(`glow:${i}`,()=>{const e=Vi(96,96),n=e.getContext("2d"),s=n.createRadialGradient(96/2,96/2,0,96/2,96/2,96/2);return s.addColorStop(0,"rgba(255,255,255,0.95)"),s.addColorStop(.16,`rgba(${i},0.92)`),s.addColorStop(.48,`rgba(${i},0.34)`),s.addColorStop(1,`rgba(${i},0)`),n.fillStyle=s,n.fillRect(0,0,96,96),e})}function bu(i){return ds(`dot:${i}`,()=>{const e=Vi(64,64),n=e.getContext("2d"),s=n.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);return s.addColorStop(0,`rgba(${i},0.95)`),s.addColorStop(.4,`rgba(${i},0.55)`),s.addColorStop(1,`rgba(${i},0)`),n.fillStyle=s,n.fillRect(0,0,64,64),e})}function Al(i){return ds(`star:${i}`,()=>{const e=Vi(96,96),n=e.getContext("2d"),s=96/2,r=n.createRadialGradient(s,s,0,s,s,s);r.addColorStop(0,"rgba(255,255,255,0.8)"),r.addColorStop(.22,`rgba(${i},0.32)`),r.addColorStop(1,`rgba(${i},0)`),n.fillStyle=r,n.fillRect(0,0,96,96),n.globalCompositeOperation="lighter",n.fillStyle=`rgba(${i},0.95)`,n.beginPath();for(let a=0;a<8;a++){const o=-Math.PI/2+a*Math.PI/4,l=a%2===0?s*.96:s*.16,c=s+Math.cos(o)*l,h=s+Math.sin(o)*l;a===0?n.moveTo(c,h):n.lineTo(c,h)}return n.closePath(),n.fill(),e})}function Up(i){return ds(`shaft:${i}`,()=>{const n=Vi(192,448),s=n.getContext("2d"),r=s.createLinearGradient(0,0,192,0);r.addColorStop(0,`rgba(${i},0)`),r.addColorStop(.16,`rgba(${i},0.08)`),r.addColorStop(.3,`rgba(${i},0.3)`),r.addColorStop(.42,`rgba(${i},0.62)`),r.addColorStop(.5,`rgba(${i},0.72)`),r.addColorStop(.58,`rgba(${i},0.62)`),r.addColorStop(.7,`rgba(${i},0.3)`),r.addColorStop(.84,`rgba(${i},0.08)`),r.addColorStop(1,`rgba(${i},0)`),s.fillStyle=r,s.fillRect(0,0,192,448);const a=s.createLinearGradient(0,0,0,448);return a.addColorStop(0,"rgba(0,0,0,0.95)"),a.addColorStop(.4,"rgba(0,0,0,0.55)"),a.addColorStop(.8,"rgba(0,0,0,0.12)"),a.addColorStop(1,"rgba(0,0,0,0)"),s.globalCompositeOperation="destination-in",s.fillStyle=a,s.fillRect(0,0,192,448),s.globalCompositeOperation="source-over",n})}function Fp(i){return ds(`beam:${i}`,()=>{const n=Vi(128,320),s=n.getContext("2d"),r=s.createLinearGradient(0,0,0,320);r.addColorStop(0,`rgba(${i},0.9)`),r.addColorStop(.55,`rgba(${i},0.4)`),r.addColorStop(1,`rgba(${i},0)`),s.fillStyle=r,s.fillRect(0,0,128,320);const a=s.createLinearGradient(0,0,128,0);return a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(.34,"rgba(0,0,0,0.45)"),a.addColorStop(.5,"rgba(0,0,0,1)"),a.addColorStop(.66,"rgba(0,0,0,0.45)"),a.addColorStop(1,"rgba(0,0,0,0)"),s.globalCompositeOperation="destination-in",s.fillStyle=a,s.fillRect(0,0,128,320),n})}function wu(){return ds("snowflake",()=>{const t=Vi(64,64),e=t.getContext("2d"),n=e.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.24,"rgba(240,248,255,0.92)"),n.addColorStop(.45,"rgba(198,222,242,0.8)"),n.addColorStop(.68,"rgba(160,190,215,0.42)"),n.addColorStop(.88,"rgba(140,172,200,0.14)"),n.addColorStop(1,"rgba(130,165,195,0)"),e.fillStyle=n,e.fillRect(0,0,64,64),t})}function Eu(i){return ds(`mist:${i}`,()=>{const e=Vi(256,256),n=e.getContext("2d"),s=n.createRadialGradient(256/2,256/2,0,256/2,256/2,256/2);return s.addColorStop(0,`rgba(${i},0.55)`),s.addColorStop(.45,`rgba(${i},0.26)`),s.addColorStop(1,`rgba(${i},0)`),n.fillStyle=s,n.fillRect(0,0,256,256),e})}function en(i,t){return i==="dot"?bu(t):i==="snow"?wu():i==="star"?Al(t):i==="beam"?Fp(t):i==="shaft"?Up(t):i==="mist"?Eu(t):Tl(t)}const Ui=new Set,kp=3;let Po=null;function Op(i){Po||(Po=Vi(16,20));const t=Po.getContext("2d",{willReadFrequently:!0});t.clearRect(0,0,16,20);try{t.drawImage(i,0,0,16,20)}catch{return 0}const e=t.getImageData(0,0,16,20).data;let n=0;for(let s=0;s<e.length;s+=4)n+=e[s+3]*(1+s%11)+e[s];return n}class zp{constructor(t,{element:e="white",profile:n=null,seed:s=1}={}){Eh(this,"_loop",t=>{if(!this.running)return;if(!this.canvas.isConnected){this.stop();return}this.last||(this.last=t);let e=(t-this.last)/1e3;this.last=t,e>0||(e=0),e=Math.min(.05,e),this.t+=e,this.frames%30===29&&this._fit()&&this._init(),this.draw(e),this.frames++,this.raf=requestAnimationFrame(this._loop)});this.canvas=t,this.ctx=t.getContext("2d"),this.element=Tr[e]||Tr[e==="golden"?"gold":"white"],this.key=Tr[e]?e:"white",this.profile=n,this.rand=Np(s||1),this.reduce=!1;try{this.reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{}this.frames=0,this.t=0,this.running=!1,this.raf=0,this.last=0,this.W=0,this.H=0,this.k=1,this.parts=[],this.sparks=[],this.embers=[],this.flakes=[],this.puffs=[],this.motes=[],this.arcs=[],this.beams=[],this.mist=[],this.spawnAcc=0,this.nextBolt=.4,this._fit(),this._init()}_fit(){const t=this.canvas.getBoundingClientRect(),e=t.width||this.canvas.clientWidth||320,n=t.height||e*1.25;let s=1;try{s=Math.min(window.devicePixelRatio||1,2)}catch{s=1}const r=Math.min(s,520/Math.max(1,e)),a=Math.round(e*r),o=Math.round(n*r);if(a===this.W&&o===this.H)return!1;let l=!1;return this.W&&Math.abs(a/o-this.W/this.H)>.02&&(l=!0),this.W=a,this.H=o,this.canvas.width=a,this.canvas.height=o,this.k=Math.max(.55,a/360),l}_r(){return this.rand()}_edge(){const t=this.profile;return!t||!t.crest.length?null:t}_edgePick(t=.5){const e=this._edge();if(!e)return{x:.5,y:.4};let s=this._r()<t||!e.back.length?e.crest:e.back;if(this.key==="fire"||this.key==="thunder"||this.key==="gold"){const r=s.filter(a=>a.y<.82);r.length&&(s=r)}return s[Math.floor(this._r()*s.length)%s.length]}_init(){const t=this.W,e=this.H,n=this.k,s=()=>this._r();if(this.parts=[],this.sparks=[],this.embers=[],this.arcs=[],this.spawnAcc=0,this.nextBolt=.3+s()*.5,this.flakes=[],this.puffs=[],this.key==="ice"){const l=t*e,c=Math.round(vs(l/2400,60,170)),h=Math.round(vs(l/5200,30,76)),d=Math.round(vs(l/34e3,7,14));for(let u=0;u<c;u++)this.flakes.push(this._newSnow(0,!0));for(let u=0;u<h;u++)this.flakes.push(this._newSnow(1,!0));for(let u=0;u<d;u++)this.puffs.push(this._newSnow(2,!0))}this.motes=[];const r=this.key==="white"||this.key==="spotted"?20:26;for(let l=0;l<r;l++)this.motes.push(this._newMote(!0));if(this.beams=[],this.key==="forest")for(let l=0;l<4;l++)this.beams.push({x:t*(.55+s()*.5),y:-e*(.04+s()*.06),w:(74+s()*74)*n,len:e*(1.1+s()*.45),a:.06+s()*.05,ang:.62+(s()-.5)*.2,ph:s()*Ti});this.mist=[];const a=this.key==="ice",o=a?8:3;for(let l=0;l<o;l++)this.mist.push({x:s()*t,y:e*(a?.42+s()*.6:.45+s()*.5),r:(a?92+s()*108:110+s()*120)*n,sx:a?1.9+s()*1.3:1,sy:a?.4+s()*.26:1,a:a?.07+s()*.06:.03+s()*.05,sp:(a?24+s()*32:6+s()*14)*n,ph:s()*Ti})}_newSnow(t,e=!1){const n=this.W,s=this.H,r=this.k,a=()=>this._r(),o=t===0?{r:(1.6+a()*2)*r,vy:(30+a()*40)*r,vx:-(5+a()*12)*r,sway:(9+a()*16)*r,a:.42+a()*.3}:t===1?{r:(5+a()*4)*r,vy:(40+a()*50)*r,vx:-(7+a()*16)*r,sway:(12+a()*24)*r,a:.55+a()*.3}:{r:(12+a()*13)*r,vy:(54+a()*50)*r,vx:-(18+a()*26)*r,sway:(22+a()*34)*r,a:.1+a()*.08};return{tier:t,x:e?a()*n:a()*n*1.15,y:e?a()*s:-30*r-a()*s*.25,...o,sw:1.05+a()*1.9,ph:a()*Ti,tw:.5+a()*1.6}}_newMote(t=!1){const e=this.W,n=this.H,s=this.k,r=this.key!=="ice"&&this.key!=="forest",a=this._edgePick(.6);return{x:t?this._r()*e:(a.x+(this._r()-.5)*.1)*e,y:t?this._r()*n:a.y*n+(this._r()-.5)*n*.1,vx:(this._r()-.5)*10*s,vy:(r?-1:1)*(8+this._r()*22)*s,r:(1.6+this._r()*3.4)*s,ph:this._r()*Ti,tw:.6+this._r()*1.8}}start(){return this.running?this:((!this.W||!this.H)&&this._fit(),this.reduce?(this._prewarm(),this.draw(1/60),this.frames=1,this):(this.running=!0,this.last=0,this.raf=requestAnimationFrame(this._loop),this))}stop(){return this.running=!1,this.raf&&cancelAnimationFrame(this.raf),this.raf=0,Ui.delete(this),this}_prewarm(){for(let t=0;t<60;t++)this.t+=1/30,this._step(1/30)}_step(t){const e=this.W,n=this.H,s=this.k,r=()=>this._r();if(this.key==="fire"){for(this.spawnAcc+=t*(70+90*s);this.spawnAcc>=1;){this.spawnAcc-=1;const a=this._edgePick(.62);this.parts.push({x:a.x*e+(r()-.5)*6*s,y:a.y*n+(r()-.5)*4*s,vx:(r()-.5)*26*s,vy:-(38+r()*62)*s,life:0,ttl:.34+r()*.5,w:(10+r()*15)*s,h:(20+r()*30)*s,ph:r()*Ti})}for(let a=this.parts.length-1;a>=0;a--){const o=this.parts[a];if(o.life+=t,o.life>=o.ttl){this.parts.splice(a,1);continue}o.x+=(o.vx+Math.sin(this.t*7+o.ph)*20*s)*t,o.y+=o.vy*t,o.vy*=1-1.1*t}if(r()<t*16){const a=this._edgePick(.6);a.y<.86&&this.embers.push({x:a.x*e,y:a.y*n,vx:(r()-.5)*16*s,vy:-(26+r()*46)*s,life:0,ttl:1.4+r()*1.6,r:(1.3+r()*2.2)*s,ph:r()*Ti})}for(let a=this.embers.length-1;a>=0;a--){const o=this.embers[a];if(o.life+=t,o.life>=o.ttl){this.embers.splice(a,1);continue}o.x+=(o.vx+Math.sin(this.t*2.4+o.ph)*12*s)*t,o.y+=o.vy*t}}if(this.key==="ice"){const a=Math.sin(this.t*.42)*.62+Math.sin(this.t*1.17+.8)*.38,o=l=>{const c=(l.tier===0?30:l.tier===1?22:15)*s*a;l.x+=(l.vx+c+Math.sin(this.t*l.sw+l.ph)*l.sway)*t,l.y+=l.vy*t};for(const l of this.flakes){o(l);const c=l.r*4+26*s;if(l.y>n+c||l.x<-c||l.x>e+c){const h=this._newSnow(l.tier,!1);l.x=h.x,l.y=-c,l.vx=h.vx,l.vy=h.vy,l.sway=h.sway,l.r=h.r,l.a=h.a,l.sw=h.sw,l.ph=h.ph,l.tw=h.tw}}for(const l of this.puffs){o(l);const c=l.r*3+40*s;if(l.y>n+c||l.x<-c||l.x>e+c){const h=this._newSnow(2,!1);l.x=h.x,l.y=-c,l.vx=h.vx,l.vy=h.vy,l.sway=h.sway,l.r=h.r,l.a=h.a,l.sw=h.sw,l.ph=h.ph}}}if(this.key==="thunder"){if(this.nextBolt-=t,this.nextBolt<=0){this.nextBolt=.24+r()*.85;for(let a=0;a<(r()<.35?2:1);a++){const o=this._edgePick(.5),l={x:o.x*e,y:o.y*n},c=-1.1+r()*2.2,h=[l];let{x:d,y:u}=l;const f=6+Math.floor(r()*5);for(let p=0;p<f;p++){const v=(5+r()*9)*s,m=c+(r()-.5)*1.9;d+=Math.cos(m)*v,u+=Math.sin(m)*v*.85+v*.25,h.push({x:d,y:u})}this.arcs.push({pts:h,life:0,ttl:.16+r()*.2,flick:r()*Ti});for(let p=0;p<6;p++){const v=r()*Ti,m=(50+r()*150)*s;this.sparks.push({x:d,y:u,vx:Math.cos(v)*m,vy:Math.sin(v)*m,life:0,ttl:.24+r()*.36,r:(.8+r()*1.6)*s})}}}for(let a=this.arcs.length-1;a>=0;a--)this.arcs[a].life+=t,this.arcs[a].life>=this.arcs[a].ttl&&this.arcs.splice(a,1);for(let a=this.sparks.length-1;a>=0;a--){const o=this.sparks[a];if(o.life+=t,o.life>=o.ttl){this.sparks.splice(a,1);continue}o.x+=o.vx*t,o.y+=o.vy*t,o.vx*=1-2.4*t,o.vy*=1-2.4*t}}if(this.key==="diamond"){if(r()<t*5.2){const a=this._edgePick(.55);this.arcs.push({x:a.x*e+(r()-.5)*26*s,y:a.y*n+(r()-.5)*26*s,s:(3+r()*7)*s,life:0,ttl:.34+r()*.42,hue:r()*360,rot:r()*.5})}for(let a=this.arcs.length-1;a>=0;a--)this.arcs[a].life+=t,this.arcs[a].life>=this.arcs[a].ttl&&this.arcs.splice(a,1)}if(this.key==="gold"){if(r()<t*3.2){const a=this._edgePick(.6);this.arcs.push({x:a.x*e+(r()-.5)*40*s,y:a.y*n+(r()-.5)*30*s,s:(6+r()*16)*s,life:0,ttl:.5+r()*.7})}for(let a=this.arcs.length-1;a>=0;a--)this.arcs[a].life+=t,this.arcs[a].life>=this.arcs[a].ttl&&this.arcs.splice(a,1)}for(const a of this.motes)if(a.x+=(a.vx+Math.sin(this.t*.9+a.ph)*7*s)*t,a.y+=a.vy*t,a.y<-20*s||a.y>n+20*s||a.x<-20*s||a.x>e+20*s){const o=this._newMote(!1);a.x=o.x,a.y=this.key==="ice"?-8*s:o.y,a.vx=o.vx,a.vy=o.vy,a.r=o.r,a.ph=o.ph,a.tw=o.tw}for(const a of this.mist)a.x+=a.sp*t,a.x-a.r*(a.sx||1)>e&&(a.x=-a.r*(a.sx||1))}draw(t){this._step(t);const e=this.ctx,n=this.W,s=this.H,r=this.k,a=this.element;e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.globalCompositeOperation="source-over",e.clearRect(0,0,n,s),e.imageSmoothingQuality="high";const o=Tl(a.rgb),l=bu(a.rgb),c=Tl(a.hot),h=this._edge();if(h){const d=Math.max(1,Math.floor(h.crest.length/16));e.globalCompositeOperation="lighter";for(let u=0;u<h.crest.length;u+=d){const f=h.crest[u],p=u*.7,v=(this.key==="fire"?.16:.1)+(this.key==="fire"?.09:.05)*Math.sin(this.t*3.4+p)+.03*Math.sin(this.t*8.1+p*1.7);e.globalAlpha=Math.max(0,v);const m=(this.key==="fire"?34:26)*r;e.drawImage(o,f.x*n-m,f.y*s-m,m*2,m*2)}}if(this.key==="fire"?this._paintFire(e,o,c,r):this.key==="ice"?this._paintIce(e,l,r):this.key==="forest"?this._paintForest(e,l,r):this.key==="thunder"?this._paintThunder(e,o,c,r):this.key==="gold"?this._paintGold(e,o,l,r):this.key==="diamond"?this._paintDiamond(e,o,r):this._paintMist(e,l,r),this.key!=="fire"&&this.key!=="forest"){e.globalCompositeOperation="source-over";const d=Eu(a.rgb);for(const u of this.mist){const f=u.r*(u.sx||1),p=u.r*(u.sy||1);e.globalAlpha=u.a*(.8+.2*Math.sin(this.t*.5+u.ph)),e.drawImage(d,u.x-f,u.y-p,f*2,p*2)}}e.globalAlpha=1,e.globalCompositeOperation="source-over"}_paintFire(t,e,n,s){t.globalAlpha=1,this.W;for(const r of this.parts){const a=r.life/r.ttl,o=Math.sin(Math.PI*Math.min(1,a))**.7,l=r.h*(.55+.6*(1-a)),c=r.w*(.75+.4*(1-a)),h=Math.sin(this.t*6.4+r.ph)*c*.34,d=r.x,u=r.y+l;t.globalCompositeOperation="lighter",t.globalAlpha=.5*o,t.drawImage(e,d-c*.95,u-l*1.05,c*1.9,l*1.4),t.globalCompositeOperation="source-over",t.fillStyle=`rgba(255,116,28,${.42*o})`,t.beginPath(),t.moveTo(d-c*.5,u),t.bezierCurveTo(d-c*.46,u-l*.45,d-c*.16+h*.5,u-l*.78,d+h*.7,u-l),t.bezierCurveTo(d+c*.24+h*.5,u-l*.7,d+c*.48,u-l*.34,d+c*.5,u),t.closePath(),t.fill(),t.globalCompositeOperation="lighter",t.globalAlpha=.5*o;const f=c*.42;t.drawImage(n,d-f*.5,u-l*.62,f,l*.62)}t.globalCompositeOperation="lighter";for(const r of this.embers){const a=r.life/r.ttl,o=Math.sin(Math.PI*Math.min(1,a))*(.55+.45*Math.sin(this.t*9+r.ph));t.globalAlpha=vs(o,0,1)*.85;const l=r.r*3.2;t.drawImage(e,r.x-l,r.y-l,l*2,l*2)}t.globalAlpha=1,t.globalCompositeOperation="source-over"}_paintIce(t,e,n){const s=this._faceZone(),r=wu();t.globalCompositeOperation="source-over";for(const a of this.puffs){let o=a.a*(.74+.26*Math.sin(this.t*.7+a.ph));s&&(o*=this._faceFade(a.x,a.y,s,.7)),t.globalAlpha=o;const l=a.r*2.2;t.save(),t.translate(a.x,a.y),t.rotate(-.3),t.drawImage(r,-l*.72,-l*.52,l*1.44,l*1.04),t.restore()}for(const a of this.flakes){let o=a.a*(.76+.24*Math.sin(this.t*a.tw+a.ph));a.tier===1&&s&&(o*=this._faceFade(a.x,a.y,s,.3)),t.globalAlpha=o;const l=a.r*2.4;a.tier===1?(t.save(),t.translate(a.x,a.y),t.rotate(-.3+Math.sin(this.t*.4+a.ph)*.08),t.drawImage(r,-l*.6,-l*.5,l*1.2,l),t.restore()):t.drawImage(r,a.x-l*.5,a.y-l*.5,l,l)}t.globalCompositeOperation="lighter",t.globalAlpha=.16;for(const a of this.flakes){if(a.tier!==1)continue;const o=a.r*1.7;t.drawImage(e,a.x-o*.5,a.y-o*.5,o,o)}t.globalAlpha=1,t.globalCompositeOperation="source-over"}_paintForest(t,e,n){t.globalAlpha=1;const s=this.W,r=this.H;t.globalCompositeOperation="lighter";const a=t.createRadialGradient(s*.97,-r*.1,0,s*.97,-r*.1,Math.max(s,r)*.95);a.addColorStop(0,"rgba(255,240,190,0.32)"),a.addColorStop(.3,"rgba(255,232,166,0.15)"),a.addColorStop(.66,"rgba(255,224,148,0.04)"),a.addColorStop(1,"rgba(255,216,136,0)"),t.fillStyle=a,t.fillRect(0,0,s,r);const o=en("shaft","255,234,176");for(const l of this.beams){const c=l.a*(.72+.28*Math.sin(this.t*.5+l.ph));t.save(),t.translate(l.x,l.y),t.rotate(l.ang+Math.sin(this.t*.35+l.ph)*.02),t.globalAlpha=c,t.drawImage(o,-l.w/2,0,l.w,l.len),t.restore()}this._carveFace(t,.6);for(const l of this.motes){const c=.35+.65*Math.abs(Math.sin(this.t*1.1+l.ph));t.globalAlpha=.42*c;const h=l.r*2.4;t.drawImage(e,l.x-h*.5,l.y-h*.5,h,h)}t.globalAlpha=1,t.globalCompositeOperation="source-over"}_faceZone(){const t=this.profile;return t?t.face?{x:t.face.x,y:t.face.y,rx:.3,ry:.24}:t.head?{x:vs(t.head.x+.03,.1,.9),y:vs(t.head.y+.14,.06,.92),rx:.3,ry:.24}:null:null}_faceFade(t,e,n,s=.7){const r=(t-n.x*this.W)/(n.rx*this.W),a=(e-n.y*this.H)/(n.ry*this.H),o=Math.min(1,Math.sqrt(r*r+a*a));return 1-s*.5*(1+Math.cos(Math.PI*o))}_carveFace(t,e=.55){const n=this._faceZone();if(!n)return;t.save(),t.globalCompositeOperation="destination-out",t.translate(n.x*this.W,n.y*this.H),t.scale(n.rx*this.W,n.ry*this.H);const s=t.createRadialGradient(0,0,0,0,0,1);s.addColorStop(0,`rgba(0,0,0,${e})`),s.addColorStop(.5,`rgba(0,0,0,${e*.72})`),s.addColorStop(.82,`rgba(0,0,0,${e*.22})`),s.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=s,t.fillRect(-1,-1,2,2),t.restore()}_paintThunder(t,e,n,s){t.globalAlpha=1;for(const r of this.arcs){const a=r.life/r.ttl,o=.62+.38*Math.abs(Math.sin(this.t*26+r.flick)),l=(1-a)**1.5*o,c=r.pts;t.globalCompositeOperation="lighter",t.lineJoin="round",t.lineCap="round",t.globalAlpha=l*.45,t.strokeStyle="rgba(150,102,255,0.9)",t.lineWidth=5.5*s,t.beginPath(),t.moveTo(c[0].x,c[0].y);for(let h=1;h<c.length;h++)t.lineTo(c[h].x,c[h].y);t.stroke(),t.globalAlpha=l,t.strokeStyle="rgba(250,246,255,0.95)",t.lineWidth=1.15*s,t.stroke()}t.globalCompositeOperation="lighter";for(const r of this.sparks){const a=r.life/r.ttl;t.globalAlpha=(1-a)*.85;const o=r.r*3;t.drawImage(n,r.x-o,r.y-o,o*2,o*2)}t.globalAlpha=1,t.globalCompositeOperation="source-over"}_paintGold(t,e,n,s){t.globalAlpha=1,this.W,this.H,t.globalCompositeOperation="lighter";for(const a of this.motes){const o=.3+.7*Math.abs(Math.sin(this.t*1.6+a.ph));t.globalAlpha=.5*o;const l=a.r*2.6;t.drawImage(n,a.x-l,a.y-l,l*2,l*2)}const r=Al("255,214,120");for(const a of this.arcs){const o=a.life/a.ttl,l=Math.sin(Math.PI*Math.min(1,o));t.globalAlpha=l*.9,t.drawImage(r,a.x-a.s,a.y-a.s,a.s*2,a.s*2)}t.globalAlpha=1,t.globalCompositeOperation="source-over"}_paintDiamond(t,e,n){t.globalAlpha=1;const s=Al("205,245,255");t.globalCompositeOperation="lighter";for(const r of this.arcs){const a=r.life/r.ttl,o=Math.sin(Math.PI*Math.min(1,a));t.save(),t.translate(r.x,r.y),t.rotate(r.rot+a*1.1);const l=r.s*(.55+.6*o);t.globalAlpha=o*.7,t.drawImage(s,-l,-l,l*2,l*2),t.restore();const c=(r.hue+a*140)%360;t.globalAlpha=o*.3,t.strokeStyle=`hsla(${c}, 100%, 86%, 0.9)`,t.lineWidth=.6*n,t.beginPath(),t.moveTo(r.x,r.y-r.s*.6),t.lineTo(r.x+r.s*.6,r.y),t.lineTo(r.x,r.y+r.s*.6),t.lineTo(r.x-r.s*.6,r.y),t.closePath(),t.stroke()}t.globalAlpha=1,t.globalCompositeOperation="source-over"}_paintMist(t,e,n){t.globalAlpha=1,t.globalCompositeOperation="source-over";for(const s of this.motes){const r=.3+.7*Math.abs(Math.sin(this.t*.9+s.ph));t.globalAlpha=.4*r;const a=s.r*2.6;t.drawImage(e,s.x-a,s.y-a,a*2,a*2)}t.globalAlpha=1}}function Bp(i,t={}){if(!i||!i.getContext)return null;if(Ui.size>=kp){const n=Ui.values().next().value;n&&(n.stop(),Ui.delete(n))}const e=new zp(i,t);return Ui.add(e),e.start(),e}function rr(i){for(const t of[...Ui])(!i||i.contains(t.canvas))&&(t.stop(),Ui.delete(t))}function Gp(){return[...Ui].map(i=>({element:i.key,running:i.running,frames:i.frames,reduced:i.reduce,size:[i.W,i.H],flakes:i.flakes.length,puffs:i.puffs.length,checksum:Op(i.canvas)}))}const Hp=18,Bn=new Map,Fr=(()=>{try{const i=document.createElement("canvas").getContext("2d");return i.filter="blur(1px)",String(i.filter).indexOf("blur")===0}catch{return!1}})();function kr(i,t){const e=document.createElement("canvas");return e.width=Math.max(1,Math.round(i)),e.height=Math.max(1,Math.round(t)),e}const hr=new Map;function yn(i,t,e){const n=`${i}@${Math.round(t)}x${Math.round(e)}`;let s=hr.get(n);if(!s||s.width!==Math.round(t)||s.height!==Math.round(e))for(s=kr(t,e),hr.set(n,s);hr.size>24;)hr.delete(hr.keys().next().value);else s.getContext("2d").clearRect(0,0,s.width,s.height);return s}function Cl(i){if(Bn.has(i)){const e=Bn.get(i);return Bn.delete(i),Bn.set(i,e),e}const t=new Promise(e=>{const n=new Image;n.decoding="async",n.onload=()=>e(n),n.onerror=()=>e(null),n.src=i});for(Bn.set(i,t);Bn.size>Hp;){const e=Bn.keys().next().value;Bn.delete(e)}return t}async function Ac(i,t,{small:e=!1}={}){const n=Ec(i,t),s=[];for(const r of n){const a=e&&r.part.thumb?r.part.thumb:r.part.img,o=await Cl(t+a);if(!o)return null;s.push({slot:r.layer,img:o})}return s}function Vp(i,t){return Ac(i,t).then(()=>!0)}function Rl(i,t,e,n,s="blur"){const r=yn(s,t,e),a=r.getContext("2d");return Fr&&(a.filter=`blur(${n}px)`),a.imageSmoothingQuality="high",a.drawImage(i,0,0,t,e),r}function Ba(i,t,e,n=0,s="alpha"){const r=yn(s,t,e),a=r.getContext("2d");return n&&Fr&&(a.filter=`blur(${n}px)`),a.drawImage(i,0,0,t,e),a.filter="none",a.globalCompositeOperation="source-in",a.fillStyle="#fff",a.fillRect(0,0,t,e),a.globalCompositeOperation="source-over",r}function Nh(i,t,e="masked"){const n=yn(e,i.width,i.height),s=n.getContext("2d");return s.drawImage(i,0,0),s.globalCompositeOperation="destination-in",s.drawImage(t,0,0),n}function Tu(i,t,e="sub"){const n=yn(e,i.width,i.height),s=n.getContext("2d");return s.drawImage(i,0,0),s.globalCompositeOperation="destination-out",s.drawImage(t,0,0),n}function Wp(i){const e=kr(12,15).getContext("2d",{willReadFrequently:!0});e.drawImage(i,0,0,12,15);const n=e.getImageData(0,0,12,15).data;let s=0;for(let r=0;r<n.length;r+=4)s+=(n[r]*.3+n[r+1]*.59+n[r+2]*.11)/255;return s/(n.length/4)}let Lo=null;function Xp(i,t){if(!Lo){const r=kr(128,128),a=r.getContext("2d"),o=a.createImageData(128,128);for(let l=0;l<o.data.length;l+=4){const c=118+Math.random()*20;o.data[l]=o.data[l+1]=o.data[l+2]=c,o.data[l+3]=255}a.putImageData(o,0,0),Lo=r}const e=yn("grain",i,t),n=e.getContext("2d"),s=n.createPattern(Lo,"repeat");return n.fillStyle=s,n.fillRect(0,0,i,t),e}function $p(i,t,e){const n=yn(e,i.width,i.height),s=n.getContext("2d");return s.drawImage(i,0,0),s.globalCompositeOperation="source-in",s.fillStyle=`rgb(${t})`,s.fillRect(0,0,n.width,n.height),s.globalCompositeOperation="source-over",n}function qp(i){let t=i>>>0||1;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Yp(i,t,e,n,s,r,a){const o=Tr[s]||Tr.white,l=qp(r),c=Math.min(t,e)/100,h=Ba(n.body,t,e,0,"auraMask");let d=null;if(a){const v=Rl(h,t,e,Math.max(2,t*.022),"auraSoft");d=Tu(v,h,"auraBand"),Bs(i,$p(d,o.rgb,"auraTint"),"screen",s==="fire"?.5:.36)}const u=(()=>{const v=yn("auraProf",80,100),m=v.getContext("2d",{willReadFrequently:!0});m.clearRect(0,0,80,100);for(const g of["body","horns","acc"])n[g]&&m.drawImage(n[g],0,0,80,100);return Su(v)})(),f=(()=>{if(n.eyes){const v=yn("auraFace",80,100),m=v.getContext("2d",{willReadFrequently:!0});m.clearRect(0,0,80,100),m.drawImage(n.eyes,0,0,80,100);const g=yu(v);if(g)return{x:g.x,y:g.y,rx:.3,ry:.24}}return u&&u.head?{x:u.head.x+.03,y:Math.min(.92,u.head.y+.14),rx:.3,ry:.24}:null})(),p=(v,m,g)=>{if(!f)return 1;const x=(v-f.x*t)/(f.rx*t),y=(m-f.y*e)/(f.ry*e),_=Math.min(1,Math.sqrt(x*x+y*y));return 1-g*.5*(1+Math.cos(Math.PI*_))};if(i.save(),i.globalCompositeOperation="lighter",s==="fire"){const v=en("glow",o.rgb),m=en("glow",o.hot);if(u){const x=Math.max(1,Math.floor(u.crest.length/14));for(let y=0;y<u.crest.length;y+=x){const _=u.crest[y];if(_.y>.86)continue;const S=13*c*(.7+l()*.7),w=30*c*(.7+l()*.8);i.globalAlpha=.34+l()*.16,i.drawImage(v,_.x*t-S/2,_.y*e-w*.72,S,w)}for(let y=0;y<9;y++){const _=u.crest[Math.floor(l()*u.crest.length)];if(!_||_.y>.88)continue;const S=_.x*t,w=_.y*e+2*c,M=(2.5+l()*4)*c,b=(6+l()*10)*c,C=(l()-.5)*M*.8;i.globalAlpha=.4+l()*.25,i.fillStyle="rgba(255,124,34,1)",i.beginPath(),i.moveTo(S-M*.5,w),i.bezierCurveTo(S-M*.42,w-b*.45,S-M*.1+C,w-b*.8,S+C,w-b),i.bezierCurveTo(S+M*.2+C,w-b*.66,S+M*.44,w-b*.3,S+M*.5,w),i.closePath(),i.fill(),i.globalAlpha=.5+l()*.3,i.drawImage(m,S-M*.22,w-b*.62,M*.44,b*.58)}}const g=i.createLinearGradient(0,0,t*.75,e*.7);g.addColorStop(0,"rgba(255,150,60,0.16)"),g.addColorStop(.55,"rgba(255,110,40,0.05)"),g.addColorStop(1,"rgba(255,90,30,0)"),i.globalAlpha=1,i.fillStyle=g,i.fillRect(0,0,t,e)}else if(s==="ice"){const v=en("dot",o.rgb),m=en("snow",o.rgb),g=en("mist",o.rgb);i.globalCompositeOperation="source-over";for(let x=0;x<5;x++){const y=(60+l()*80)*c,_=y*(.2+l()*.16);i.globalAlpha=.05+l()*.05,i.drawImage(g,l()*t-y*.5,e*(.45+l()*.6)-_*.5,y,_)}for(let x=0;x<90;x++){const y=l(),_=y>.93,S=y>.55&&!_,w=_?(6+l()*8)*c:S?(2.2+l()*2.4)*c:(1+l()*1.6)*c,M=l()*t,b=l()*e;let C=_?.07+l()*.06:S?.34+l()*.34:.26+l()*.3;(_||S)&&(C*=p(M,b,_?.72:.4)),i.globalAlpha=C;const A=w*(_?2.6:3.1);i.drawImage(m,M-A*.5,b-A*.5,A,A)}i.globalCompositeOperation="lighter";for(let x=0;x<16;x++){const y=(1.4+l()*2)*c,_=l()*t,S=l()*e;i.globalAlpha=(.2+l()*.25)*p(_,S,.5),i.drawImage(v,_-y*1.6,S-y*1.6,y*3.2,y*3.2)}}else if(s==="forest"){const v=en("dot",o.rgb),m=en("mist","255,236,182"),g=yn("auraLight",t,e),x=g.getContext("2d");x.clearRect(0,0,t,e);const y=t*.93,_=-e*.06,S=Math.max(t,e)*.95,w=x.createRadialGradient(y,_,0,y,_,S);w.addColorStop(0,"rgba(255,242,196,0.34)"),w.addColorStop(.28,"rgba(255,234,172,0.16)"),w.addColorStop(.6,"rgba(255,226,150,0.055)"),w.addColorStop(1,"rgba(255,216,132,0)"),x.fillStyle=w,x.fillRect(0,0,t,e);const M=x.createRadialGradient(t*.74,e*.05,0,t*.74,e*.05,S*.55);if(M.addColorStop(0,"rgba(255,238,178,0.1)"),M.addColorStop(.55,"rgba(255,228,150,0.04)"),M.addColorStop(1,"rgba(255,220,140,0)"),x.fillStyle=M,x.fillRect(0,0,t,e),f){x.save(),x.globalCompositeOperation="destination-out",x.translate(f.x*t,f.y*e),x.scale(f.rx*t*1.1,f.ry*e*1.15);const b=x.createRadialGradient(0,0,0,0,0,1);b.addColorStop(0,"rgba(0,0,0,0.82)"),b.addColorStop(.55,"rgba(0,0,0,0.5)"),b.addColorStop(1,"rgba(0,0,0,0)"),x.fillStyle=b,x.fillRect(-1,-1,2,2),x.restore()}i.globalAlpha=1,i.drawImage(g,0,0);for(let b=0;b<26;b++){const C=(1.2+l()*2.2)*c,A=l()*t,I=l()*e;i.globalAlpha=(.18+l()*.3)*p(A,I,.6),i.drawImage(v,A-C*1.6,I-C*1.6,C*3.2,C*3.2)}for(let b=0;b<3;b++){const C=(26+l()*34)*c,A=C*(.5+l()*.3);i.globalAlpha=.045+l()*.035,i.drawImage(m,l()*t-C*.5,e*(.3+l()*.55)-A*.5,C,A)}}else if(s==="thunder"){const v=en("glow",o.hot),m=en("glow",o.rgb);if(u){const g=Math.max(1,Math.floor(u.crest.length/10));for(let x=0;x<u.crest.length;x+=g){const y=u.crest[x],_=(16+l()*12)*c;i.globalAlpha=.16+l()*.12,i.drawImage(m,y.x*t-_,y.y*e-_,_*2,_*2)}}for(let g=0;g<14;g++){const x=(1.4+l()*2.6)*c;i.globalAlpha=.4+l()*.5,i.drawImage(v,l()*t-x,l()*e-x,x*2,x*2)}}else if(s==="gold"){const v=en("glow",o.rgb),m=en("star","255,216,120"),g=u?u.head:{x:.35,y:.22},x=96*c;i.globalAlpha=.22,i.drawImage(v,g.x*t-x,g.y*e-x,x*2,x*2);for(let _=0;_<7;_++){const S=(2.5+l()*6)*c,w=l()*t,M=l()*e*.9;i.globalAlpha=.45+l()*.45,i.drawImage(m,w-S,M-S,S*2,S*2)}const y=en("dot",o.rgb);for(let _=0;_<20;_++){const S=(1.6+l()*3.6)*c;i.globalAlpha=.35+l()*.45,i.drawImage(y,l()*t-S,l()*e-S,S*2,S*2)}}else if(s==="diamond"){const v=en("star","210,245,255"),m=en("dot",o.rgb);for(let g=0;g<6;g++){const x=(1.1+l()*2)*c;i.globalAlpha=.3+l()*.2,i.drawImage(v,l()*t-x,l()*e*.9-x,x*2,x*2)}for(let g=0;g<10;g++){const x=(1.2+l()*2.6)*c;i.globalAlpha=.25+l()*.3,i.drawImage(m,l()*t-x,l()*e*.92-x,x*2,x*2)}}else{const v=en("mist",o.rgb);for(let g=0;g<3;g++){const x=(50+l()*60)*c;i.globalAlpha=.1+l()*.08,i.drawImage(v,l()*t-x,e*(.55+l()*.35)-x,x*2,x*2)}const m=en("dot",o.rgb);for(let g=0;g<14;g++){const x=(1.6+l()*3.2)*c;i.globalAlpha=.25+l()*.35,i.drawImage(m,l()*t-x,l()*e*.92-x,x*2,x*2)}}return i.restore(),d}function Bs(i,t,e,n){i.save(),i.globalCompositeOperation=e,i.globalAlpha=n,i.drawImage(t,0,0),i.restore()}function Zp(i,t,{finish:e=!0,grain:n=!0,element:s=null,seed:r=0}={}){const a=i.width,o=i.height,l=i.getContext("2d"),c={};for(const M of t)c[M.slot]=M.img;if(l.clearRect(0,0,a,o),l.imageSmoothingQuality="high",!c.bg)return!1;l.drawImage(c.bg,0,0,a,o);for(const M of["wings","body","eyes","horns","acc"]){const b=c[M];b&&l.drawImage(b,0,0,a,o)}if(s&&s!=="none"&&c.body&&Yp(l,a,o,c,s,r,Fr),!e||!Fr||!c.body)return!0;const h=Rl(c.bg,a,o,Math.max(2,a*.03),"env"),d=Ba(c.body,a,o,0,"bodyCrisp"),u=Ba(c.body,a,o,Math.max(1.5,a*.006),"bodySoft"),f=Tu(u,d,"band"),p=Nh(h,f,"rim");Bs(l,p,"screen",.42);const v=(()=>{const M=yn("wrapMask",a,o),b=M.getContext("2d");return b.fillStyle="#fff",b.fillRect(0,0,a,o),b.globalCompositeOperation="destination-out",b.drawImage(Rl(Ba(c.body,a,o,0,"bodyCrisp2"),a,o,Math.max(2,a*.012),"bodyBlur"),0,0),b.globalCompositeOperation="destination-in",b.drawImage(d,0,0),M})();Bs(l,Nh(h,v,"wrap"),"lighter",.34);const m=Wp(h),g=yn("tone",a,o),x=g.getContext("2d");x.filter=`brightness(${Math.min(2.4,1/Math.max(.2,m))})`,x.drawImage(h,0,0),Bs(l,g,"multiply",.3);const y=yn("bloom",a,o),_=y.getContext("2d");_.filter=`brightness(1.55) contrast(1.85) blur(${Math.max(2,a*.018)}px)`,_.drawImage(i,0,0),Bs(l,y,"screen",.28);const S=l.createLinearGradient(0,o*.8,0,o);S.addColorStop(0,"rgba(255,255,255,1)"),S.addColorStop(1,"rgba(96,96,104,1)"),l.save(),l.globalCompositeOperation="multiply",l.fillStyle=S,l.fillRect(0,o*.8,a,o*.2),l.restore(),n&&Bs(l,Xp(a,o),"overlay",.055);const w=l.createRadialGradient(a*.5,o*.44,Math.min(a,o)*.18,a*.5,o*.44,Math.max(a,o)*.78);return w.addColorStop(0,"rgba(255,255,255,1)"),w.addColorStop(.55,"rgba(238,238,238,1)"),w.addColorStop(1,"rgba(150,150,154,1)"),l.save(),l.globalCompositeOperation="multiply",l.fillStyle=w,l.fillRect(0,0,a,o),l.restore(),!0}function Au(i,t,e,n={}){const s=yn("work",t,e);if(!Zp(s,i,n))return"";const a=yn("out",t,e),o=a.getContext("2d");Fr&&(o.filter="contrast(1.03) saturate(1.04)"),o.drawImage(s,0,0);try{const l=a.toDataURL("image/webp",.9);return l&&l.length>64?l:a.toDataURL("image/png")}catch{return""}}const _s=new Map;async function Kp(i,t,e=480){const n=`${i.id}@${e}`;if(_s.has(n))return _s.get(n);const s=await Ac(i,t);if(!s)return"";const r=Math.round(Math.min(640,Math.max(320,e))),a=Si(i),o=Au(s,r,Math.round(r*5/4),{grain:!0,element:a,seed:Tc(`${i.parts.body}|${i.parts.horns}|${i.parts.acc}`)});if(Cu(6),o)for(_s.set(n,o);_s.size>6;)_s.delete(_s.keys().next().value);return o}const Ms=new Map;async function Jp(i,t){const e=`${i.parts.body}|${i.parts.horns}|${i.parts.acc}`;if(Ms.has(e))return Ms.get(e);const n=kr(80,100),s=n.getContext("2d",{willReadFrequently:!0});let r=!1;for(const o of["body","horns","acc"]){const l=ni[`${o}:${i.parts[o]}`];if(!l)continue;const c=await Cl(t+l.img);c&&(s.drawImage(c,0,0,80,100),r=!0)}const a=r?Su(n):null;if(a){const o=ni[`eyes:${i.parts.eyes}`];if(o){const l=await Cl(t+o.img);if(l){const c=kr(80,100);c.getContext("2d",{willReadFrequently:!0}).drawImage(l,0,0,80,100);const d=yu(c);d&&(a.face=d)}}for(Ms.set(e,a);Ms.size>24;)Ms.delete(Ms.keys().next().value)}return a}function Cu(i=6){for(;Bn.size>i;)Bn.delete(Bn.keys().next().value)}const Io=new Map,Za="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";async function Cc(i,t,e=240){const n=`${i.id}@${e}`;if(Io.has(n))return Io.get(n);const s=await Ac(i,t,{small:e<=256});if(!s)return"";const r=Au(s,e,Math.round(e*5/4),{grain:e>256,element:Si(i),seed:Tc(`${i.parts.body}|${i.parts.horns}|${i.parts.acc}`)});return r&&Io.set(n,r),r}const Qp={common:1,rare:1.18,epic:1.42,legendary:1.75},Xn={fire:{ko:"불꽃",icon:"🔥",color:"#ff8a3c",glow:"rgba(255,138,60,.65)",basicName:"관통 화염구",basicDesc:"가장 가까운 적을 향해 꿰뚫는 화염구를 쏘고, 명중한 적을 불태웁니다.",skillName:"작열의 오라",skillDesc:"드래곤 주위가 불타는 고리로 덮여, 닿는 모든 적에게 지속 피해를 줍니다.",base:{hp:108,atk:14,aspd:1.12,crit:.05,speed:5},skill:{kind:"aura",cd:.8,radius:3.1,mult:.5,label:"화상"}},ice:{ko:"얼음",icon:"❄️",color:"#8fe6ff",glow:"rgba(143,230,255,.6)",basicName:"서리 파편",basicDesc:"부채꼴로 얼음 파편 3개를 흩뿌려 적을 느려지게 합니다.",skillName:"빙결의 회오리",skillDesc:"넓은 냉기 고리가 퍼지며 적을 얼려 이동 속도를 크게 떨어뜨립니다.",base:{hp:116,atk:11.5,aspd:1.2,crit:.05,speed:4.9},skill:{kind:"blizzard",cd:1.1,radius:4.4,mult:.42,slow:.5,label:"빙결"}},thunder:{ko:"번개",icon:"⚡",color:"#bb8cff",glow:"rgba(187,140,255,.65)",basicName:"뇌광 탄환",basicDesc:"매우 빠른 번개 탄을 연사합니다.",skillName:"연쇄 번개",skillDesc:"번개가 적들 사이를 튕기며 최대 4명에게 연쇄 피해를 줍니다.",base:{hp:100,atk:12,aspd:1.42,crit:.06,speed:5.3},skill:{kind:"chain",cd:3,radius:6.5,mult:.95,jumps:4,label:"감전"}},forest:{ko:"숲",icon:"🌿",color:"#a6d37e",glow:"rgba(166,211,126,.6)",basicName:"가시 잎사귀",basicDesc:"적을 추적하는 가시 잎을 날려 보냅니다.",skillName:"독 포자 & 재생",skillDesc:"독 포자를 퍼뜨려 지속 피해를 주고, 드래곤은 매초 체력을 회복합니다.",base:{hp:132,atk:10.5,aspd:1.15,crit:.04,speed:4.8},skill:{kind:"spores",cd:1,radius:3.4,mult:.3,regen:.018,label:"독"}},gold:{ko:"황금",icon:"👑",color:"#ffd35c",glow:"rgba(255,211,92,.65)",basicName:"황금 파동",basicDesc:"무겁고 느리지만 강력한 황금 구체를 발사합니다.",skillName:"황금 방패",skillDesc:"보호막을 얻고, 황금 충격파로 주변을 밀쳐내며 골드를 더 얻습니다.",base:{hp:128,atk:16.5,aspd:.92,crit:.05,speed:4.7},skill:{kind:"shield",cd:4.2,radius:3.8,mult:.75,shield:.22,gold:.12,label:"보호막"}},diamond:{ko:"다이아",icon:"💎",color:"#dff3ff",glow:"rgba(223,243,255,.7)",basicName:"프리즘 랜스",basicDesc:"관통력 높은 프리즘 창을 발사하며 치명타 확률이 높습니다.",skillName:"스타버스트",skillDesc:"여덟 갈래 프리즘 광선이 사방으로 뻗어 적을 꿰뚫습니다.",base:{hp:96,atk:13,aspd:1.18,crit:.12,speed:5.1},skill:{kind:"starburst",cd:3.2,radius:7,mult:.72,rays:8,label:"관통"}},white:{ko:"하양",icon:"🤍",color:"#ffe6c2",glow:"rgba(255,230,194,.6)",basicName:"빛의 깃털",basicDesc:"빠른 빛의 깃털을 쏘아 적을 밀쳐냅니다.",skillName:"성스러운 파동",skillDesc:"충격파가 퍼지며 주변 적을 강하게 밀어내고 피해를 줍니다.",base:{hp:112,atk:11,aspd:1.34,crit:.05,speed:5.2},skill:{kind:"shockwave",cd:2.6,radius:4.6,mult:.66,push:5.5,label:"밀치기"}},spotted:{ko:"점박이",icon:"🩵",color:"#9ff5dc",glow:"rgba(159,245,220,.6)",basicName:"튕기는 구슬",basicDesc:"적에 부딪히면 튕겨 나가는 에너지 구슬을 발사합니다.",skillName:"질풍 가속",skillDesc:"순간적으로 이동·공격 속도가 폭발하고, 회전 구슬이 주변을 지킵니다.",base:{hp:104,atk:11,aspd:1.26,crit:.05,speed:5.6},skill:{kind:"haste",cd:5,radius:2.6,mult:.5,haste:.55,label:"가속"}}},jp={bg:{key:"move",label:"이동속도",unit:.03},wings:{key:"aspd",label:"공격속도",unit:.05},body:{key:"hp",label:"최대 체력",unit:.06},eyes:{key:"crit",label:"치명타",unit:.03},horns:{key:"skill",label:"스킬 피해",unit:.08},acc:{key:"gold",label:"골드 획득",unit:.06}},t0={common:1,rare:1.4,epic:1.9,legendary:2.5},e0={bg:"배경",wings:"날개",body:"몸",eyes:"눈",horns:"뿔",acc:"장식"};function Ru(i){return["wings","body","eyes","horns","acc","bg"].map(t=>{const e=ni[`${t}:${i.parts[t]}`],n=jp[t],s=t0[e?e.rarity:"common"]||1,r=n.unit*s*100;return{slot:t,slotKo:e0[t],name:e?e.name:"-",element:e?e.element:"white",rarity:e?e.rarity:"common",key:n.key,label:n.label,pct:Math.round(r*10)/10}})}function n0(i){return i.reduce((t,e)=>t+e.pct,0)/100}function ts(i,{perms:t={},run:e=null}={}){const n=Si(i),s=Xn[n]||Xn.white,r=Qp[i.rarity]||1,a=Ru(i),o=wl(i),l=_u(o),c=M=>n0(a.filter(b=>b.key===M)),h=(M,b)=>(t[M]||0)*b,d=e||{},u=M=>d.levels&&d.levels[M]||0,f=c("hp")+h("hp",ui.hp)+u("maxhp")*.18,p=h("atk",ui.atk)+u("atk")*.22+(d.skillBoost||0)*0,v=c("aspd")+h("aspd",ui.aspd)+u("aspd")*.15+(d.haste||0),m=c("move")+h("move",ui.move)+u("move")*.12,g=c("crit")+u("crit")*.07,x=1+u("skillLv"),y=c("skill")+u("skill")*.25+h("skillPower",ui.skillPower),_=c("gold")+h("gold",ui.gold)+u("gold")*.25,S=s.base.hp*r*(1+f)*l;return{element:n,elementMeta:s,rarity:i.rarity,rarityMult:r,parts:a,level:o,levelMul:l,maxHp:Math.round(S),atk:s.base.atk*r*(1+p)*l,aspd:s.base.aspd*(1+v),crit:Math.min(.85,s.base.crit+g),critMul:1.9+(i.rarity==="legendary"?.25:0),speed:s.base.speed*(1+m),magnet:4.2*(1+h("magnet",ui.magnet)+u("magnet")*.35),skillMult:(1+y)*(1+.28*(x-1))*l,skillRadius:(1+u("skillSize")*.18+h("skillSize",ui.skillSize))*(1+.1*(x-1)),skillCd:Math.max(.4,(1-u("cdr")*.08)*(1-h("skillCd",ui.skillCd))*(1-.06*(x-1))),skillLevel:x,goldMul:1+_,xpMul:1+u("gold")*.1,pierce:u("pierce"),projectiles:1+u("proj"),regen:u("regen")*.007,evolved:u("evolve")>0,attackRange:13,skill:s.skill,skillJumps:(s.skill.jumps||0)+Math.round((x-1)*1),skillRays:(s.skill.rays||0)+(x-1),basicName:s.basicName,skillName:s.skillName}}const ui=Object.fromEntries(Object.values(yl).map(i=>[i.id,i.unit]));const Rc="187",i0=0,Uh=1,s0=2,Ga=1,r0=2,br=3,Jn=0,Sn=1,Se=2,Ws=0,Ar=1,Qt=2,Fh=3,kh=4,a0=5,Gs=100,o0=101,l0=102,c0=103,h0=104,d0=200,u0=201,f0=202,p0=203,Pu=204,Lu=205,m0=206,g0=207,x0=208,v0=209,_0=210,M0=211,y0=212,S0=213,b0=214,Pl=0,Ll=1,Il=2,Or=3,Dl=4,Nl=5,Ul=6,Fl=7,Pc=0,w0=1,E0=2,_i=0,Iu=1,Du=2,Nu=3,Uu=4,Fu=5,ku=6,Ou=7,zu=300,Qs=301,zr=302,Do=303,No=304,Br=1e3,Ln=1001,kl=1002,rn=1003,T0=1004,ra=1005,hn=1006,Uo=1007,si=1008,Cn=1009,Bu=1010,Gu=1011,Gr=1012,Lc=1013,oi=1014,$n=1015,li=1016,Ic=1017,Dc=1018,js=1020,Hu=35902,Vu=35899,Wu=1021,Xu=1022,qn=1023,Bi=1026,Fi=1027,Nc=1028,Uc=1029,ls=1030,Fc=1031,kc=1033,Ha=33776,Va=33777,Wa=33778,Xa=33779,Ol=35840,zl=35841,Bl=35842,Gl=35843,Hl=36196,Vl=37492,Wl=37496,Xl=37488,$l=37489,Ka=37490,ql=37491,Yl=37808,Zl=37809,Kl=37810,Jl=37811,Ql=37812,jl=37813,tc=37814,ec=37815,nc=37816,ic=37817,sc=37818,rc=37819,ac=37820,oc=37821,lc=36492,cc=36494,hc=36495,dc=36283,uc=36284,Ja=36285,fc=36286,A0=3200,Qa=0,C0=1,ii="",xn="srgb",ja="srgb-linear",to="linear",Ee="srgb",Fo=7680,R0=519,P0=512,L0=513,I0=514,$u=515,D0=516,N0=517,qu=518,Yu=519,Zu=35044,Tn=35048,Oh="300 es",Yn=2e3,Hr=2001;function U0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function eo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function F0(){const i=eo("canvas");return i.style.display="block",i}const zh={};function no(...i){const t="THREE."+i.shift();console.log(t,...i)}function Ku(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Zt(...i){i=Ku(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ve(...i){i=Ku(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function $a(...i){const t=i.join(" ");t in zh||(zh[t]=!0,Zt(...i))}function k0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const O0={[Pl]:Pl,[Il]:Ul,[Dl]:Dl,[Or]:Nl,[Ll]:Ll,[Ul]:Il,[Fl]:Fl,[Nl]:Or};class us{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ko=Math.PI/180,pc=180/Math.PI;function Wi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function ue(i,t,e){return Math.max(t,Math.min(e,i))}function z0(i,t){return(i%t+t)%t}function Oo(i,t,e){return(1-e)*i+e*t}function B0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function fo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ju(i,t){if(t.constructor===Float32Array)return i;const e=fo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Qu(i,t){if(t.constructor===Float32Array)return i;const e=fo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const hh=class hh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};hh.prototype.isVector2=!0;let bt=hh;class fs{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(d!==v||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*v;m<0&&(u=-u,f=-f,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){const x=Math.acos(m),y=Math.sin(x);g=Math.sin(g*x)/y,o=Math.sin(o*x)/y,l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+v*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+v*o;const x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-o*f,t[e+2]=c*p+h*f+o*u-l*d,t[e+3]=h*p-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const dh=class dh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return zo.copy(this).projectOnVector(t),this.sub(zo)}reflect(t){return this.sub(zo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};dh.prototype.isVector3=!0;let F=dh;const zo=new F,Bh=new fs,uh=class uh{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],v=s[0],m=s[3],g=s[6],x=s[1],y=s[4],_=s[7],S=s[2],w=s[5],M=s[8];return r[0]=a*v+o*x+l*S,r[3]=a*m+o*y+l*w,r[6]=a*g+o*_+l*M,r[1]=c*v+h*x+d*S,r[4]=c*m+h*y+d*w,r[7]=c*g+h*_+d*M,r[2]=u*v+f*x+p*S,r[5]=u*m+f*y+p*w,r[8]=u*g+f*_+p*M,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=e*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=d*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return $a("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bo.makeScale(t,e)),this}rotate(t){return $a("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bo.makeRotation(-t)),this}translate(t,e){return $a("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};uh.prototype.isMatrix3=!0;let jt=uh;const Bo=new jt,Gh=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hh=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function G0(){const i={enabled:!0,workingColorSpace:ja,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ee&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ee&&(s.r=Xs(s.r),s.g=Xs(s.g),s.b=Xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ii?to:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ja]:{primaries:t,whitePoint:n,transfer:to,toXYZ:Gh,fromXYZ:Hh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:Gh,fromXYZ:Hh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),i}const me=G0();function Mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ys;class H0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ys===void 0&&(ys=eo("canvas")),ys.width=t.width,ys.height=t.height;const s=ys.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ys}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){const e=eo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Mi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Mi(e[n]/255)*255):e[n]=Mi(e[n]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let V0=0;class Oc{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=Wi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Go(s[a].image)):r.push(Go(s[a]))}else r=Go(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Go(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?H0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}let W0=0;const Ho=new F;class dn extends us{constructor(t=dn.DEFAULT_IMAGE,e=dn.DEFAULT_MAPPING,n=Ln,s=Ln,r=hn,a=si,o=qn,l=Cn,c=dn.DEFAULT_ANISOTROPY,h=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=Wi(),this.name="",this.source=new Oc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ho).x}get height(){return this.source.getSize(Ho).y}get depth(){return this.source.getSize(Ho).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Br:t.x=t.x-Math.floor(t.x);break;case Ln:t.x=t.x<0?0:1;break;case kl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Br:t.y=t.y-Math.floor(t.y);break;case Ln:t.y=t.y<0?0:1;break;case kl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=zu;dn.DEFAULT_ANISOTROPY=1;const fh=class fh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,_=(f+1)/2,S=(g+1)/2,w=(h+u)/4,M=(d+v)/4,b=(p+m)/4;return y>_&&y>S?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=M/n):_>S?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=b/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=M/r,s=b/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-p)*(m-p)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(d-v)/x,this.z=(u-h)/x,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};fh.prototype.isVector4=!0;let ke=fh;class X0 extends us{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new dn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Oc(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ai extends X0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ju extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class $0 extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const uo=class uo{constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,p,v,m)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,p,v,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new uo().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/Ss.setFromMatrixColumn(t,0).length(),r=1/Ss.setFromMatrixColumn(t,1).length(),a=1/Ss.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=a*h,f=a*d,p=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,p=c*h,v=c*d;e[0]=u+v*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,p=c*h,v=c*d;e[0]=u-v*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,f=a*d,p=o*h,v=o*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,f=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=v-u*d,e[8]=p*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-v*d}else if(t.order==="XZY"){const u=a*l,f=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=a*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(q0,t,Y0)}lookAt(t,e,n){const s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Ai.crossVectors(n,bn),Ai.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Ai.crossVectors(n,bn)),Ai.normalize(),aa.crossVectors(bn,Ai),s[0]=Ai.x,s[4]=aa.x,s[8]=bn.x,s[1]=Ai.y,s[5]=aa.y,s[9]=bn.y,s[2]=Ai.z,s[6]=aa.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],v=n[6],m=n[10],g=n[14],x=n[3],y=n[7],_=n[11],S=n[15],w=s[0],M=s[4],b=s[8],C=s[12],A=s[1],I=s[5],k=s[9],B=s[13],L=s[2],G=s[6],W=s[10],z=s[14],at=s[3],$=s[7],et=s[11],rt=s[15];return r[0]=a*w+o*A+l*L+c*at,r[4]=a*M+o*I+l*G+c*$,r[8]=a*b+o*k+l*W+c*et,r[12]=a*C+o*B+l*z+c*rt,r[1]=h*w+d*A+u*L+f*at,r[5]=h*M+d*I+u*G+f*$,r[9]=h*b+d*k+u*W+f*et,r[13]=h*C+d*B+u*z+f*rt,r[2]=p*w+v*A+m*L+g*at,r[6]=p*M+v*I+m*G+g*$,r[10]=p*b+v*k+m*W+g*et,r[14]=p*C+v*B+m*z+g*rt,r[3]=x*w+y*A+_*L+S*at,r[7]=x*M+y*I+_*G+S*$,r[11]=x*b+y*k+_*W+S*et,r[15]=x*C+y*B+_*z+S*rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],v=t[7],m=t[11],g=t[15],x=l*f-c*u,y=o*f-c*d,_=o*u-l*d,S=a*f-c*h,w=a*u-l*h,M=a*d-o*h;return e*(v*x-m*y+g*_)-n*(p*x-m*S+g*w)+s*(p*y-v*S+g*M)-r*(p*_-v*w+m*M)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],v=t[13],m=t[14],g=t[15],x=e*o-n*a,y=e*l-s*a,_=e*c-r*a,S=n*l-s*o,w=n*c-r*o,M=s*c-r*l,b=h*v-d*p,C=h*m-u*p,A=h*g-f*p,I=d*m-u*v,k=d*g-f*v,B=u*g-f*m,L=x*B-y*k+_*I+S*A-w*C+M*b;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/L;return t[0]=(o*B-l*k+c*I)*G,t[1]=(s*k-n*B-r*I)*G,t[2]=(v*M-m*w+g*S)*G,t[3]=(u*w-d*M-f*S)*G,t[4]=(l*A-a*B-c*C)*G,t[5]=(e*B-s*A+r*C)*G,t[6]=(m*_-p*M-g*y)*G,t[7]=(h*M-u*_+f*y)*G,t[8]=(a*k-o*A+c*b)*G,t[9]=(n*A-e*k-r*b)*G,t[10]=(p*w-v*_+g*x)*G,t[11]=(d*_-h*w-f*x)*G,t[12]=(o*C-a*I-l*b)*G,t[13]=(e*I-n*C+s*b)*G,t[14]=(v*y-p*S-m*x)*G,t[15]=(h*S-d*y+u*x)*G,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,v=a*h,m=a*d,g=o*d,x=l*c,y=l*h,_=l*d,S=n.x,w=n.y,M=n.z;return s[0]=(1-(v+g))*S,s[1]=(f+_)*S,s[2]=(p-y)*S,s[3]=0,s[4]=(f-_)*w,s[5]=(1-(u+g))*w,s[6]=(m+x)*w,s[7]=0,s[8]=(p+y)*M,s[9]=(m-x)*M,s[10]=(1-(u+v))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ss.set(s[0],s[1],s[2]).length();const o=Ss.set(s[4],s[5],s[6]).length(),l=Ss.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Fn.copy(this);const c=1/a,h=1/o,d=1/l;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=d,Fn.elements[9]*=d,Fn.elements[10]*=d,e.setFromRotationMatrix(Fn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Yn,l=!1){const c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===Yn)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Hr)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Yn,l=!1){const c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s);let p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===Yn)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===Hr)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};uo.prototype.isMatrix4=!0;let ge=uo;const Ss=new F,Fn=new ge,q0=new F(0,0,0),Y0=new F(1,1,1),Ai=new F,aa=new F,bn=new F,Vh=new ge,Wh=new fs;class ci{constructor(t=0,e=0,n=0,s=ci.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ue(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wh.setFromEuler(this),this.setFromQuaternion(Wh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ci.DEFAULT_ORDER="XYZ";class tf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Z0=0;const Xh=new F,bs=new fs,fi=new ge,oa=new F,dr=new F,K0=new F,J0=new fs,$h=new F(1,0,0),qh=new F(0,1,0),Yh=new F(0,0,1),Zh={type:"added"},Q0={type:"removed"},ws={type:"childadded",child:null},Vo={type:"childremoved",child:null};class Re extends us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=Wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Re.DEFAULT_UP.clone();const t=new F,e=new ci,n=new fs,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new jt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=Re.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis($h,t)}rotateY(t){return this.rotateOnAxis(qh,t)}rotateZ(t){return this.rotateOnAxis(Yh,t)}translateOnAxis(t,e){return Xh.copy(t).applyQuaternion(this.quaternion),this.position.add(Xh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($h,t)}translateY(t){return this.translateOnAxis(qh,t)}translateZ(t){return this.translateOnAxis(Yh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?oa.copy(t):oa.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(dr,oa,this.up):fi.lookAt(oa,dr,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(fi),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ve("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zh),ws.child=t,this.dispatchEvent(ws),ws.child=null):ve("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Q0),Vo.child=t,this.dispatchEvent(Vo),Vo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zh),ws.child=t,this.dispatchEvent(ws),ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,t,K0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,J0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Re.DEFAULT_UP=new F(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class oe extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}}const j0={type:"move"};class Wo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(j0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},la={h:0,s:0,l:0};function Xo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ot{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=z0(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Xo(a,r,t+1/3),this.g=Xo(a,r,t),this.b=Xo(a,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=xn){function n(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xn){const n=ef[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mi(t.r),this.g=Mi(t.g),this.b=Mi(t.b),this}copyLinearToSRGB(t){return this.r=Xs(t.r),this.g=Xs(t.g),this.b=Xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xn){return me.workingToColorSpace(cn.copy(this),t),Math.round(ue(cn.r*255,0,255))*65536+Math.round(ue(cn.g*255,0,255))*256+Math.round(ue(cn.b*255,0,255))}getHexString(t=xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(cn.copy(this),e);const n=cn.r,s=cn.g,r=cn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=xn){me.workingToColorSpace(cn.copy(this),t);const e=cn.r,n=cn.g,s=cn.b;return t!==xn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ci),this.setHSL(Ci.h+t,Ci.s+e,Ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ci),t.getHSL(la);const n=Oo(Ci.h,la.h,e),s=Oo(Ci.s,la.s,e),r=Oo(Ci.l,la.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const cn=new Ot;Ot.NAMES=ef;class zc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ot(t),this.near=e,this.far=n}clone(){return new zc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class tm extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const kn=new F,pi=new F,$o=new F,mi=new F,Es=new F,Ts=new F,Kh=new F,qo=new F,Yo=new F,Zo=new F,Ko=new ke,Jo=new ke,Qo=new ke;class Pn{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),kn.subVectors(t,e),s.cross(kn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){kn.subVectors(s,e),pi.subVectors(n,e),$o.subVectors(t,e);const a=kn.dot(kn),o=kn.dot(pi),l=kn.dot($o),c=pi.dot(pi),h=pi.dot($o),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(a,mi.y),l.addScaledVector(o,mi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ko.setScalar(0),Jo.setScalar(0),Qo.setScalar(0),Ko.fromBufferAttribute(t,e),Jo.fromBufferAttribute(t,n),Qo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ko,r.x),a.addScaledVector(Jo,r.y),a.addScaledVector(Qo,r.z),a}static isFrontFacing(t,e,n,s){return kn.subVectors(n,e),pi.subVectors(t,e),kn.cross(pi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),kn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Pn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Pn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Pn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Pn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Pn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Es.subVectors(s,n),Ts.subVectors(r,n),qo.subVectors(t,n);const l=Es.dot(qo),c=Ts.dot(qo);if(l<=0&&c<=0)return e.copy(n);Yo.subVectors(t,s);const h=Es.dot(Yo),d=Ts.dot(Yo);if(h>=0&&d<=h)return e.copy(s);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Es,a);Zo.subVectors(t,r);const f=Es.dot(Zo),p=Ts.dot(Zo);if(p>=0&&f<=p)return e.copy(r);const v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Ts,o);const m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return Kh.subVectors(r,s),o=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(Kh,o);const g=1/(m+v+u);return a=v*g,o=u*g,e.copy(n).addScaledVector(Es,a).addScaledVector(Ts,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class ps{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,On):On.fromBufferAttribute(r,a),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ca.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)),ca.applyMatrix4(t.matrixWorld),this.union(ca)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ur),ha.subVectors(this.max,ur),As.subVectors(t.a,ur),Cs.subVectors(t.b,ur),Rs.subVectors(t.c,ur),Ri.subVectors(Cs,As),Pi.subVectors(Rs,Cs),Yi.subVectors(As,Rs);let e=[0,-Ri.z,Ri.y,0,-Pi.z,Pi.y,0,-Yi.z,Yi.y,Ri.z,0,-Ri.x,Pi.z,0,-Pi.x,Yi.z,0,-Yi.x,-Ri.y,Ri.x,0,-Pi.y,Pi.x,0,-Yi.y,Yi.x,0];return!jo(e,As,Cs,Rs,ha)||(e=[1,0,0,0,1,0,0,0,1],!jo(e,As,Cs,Rs,ha))?!1:(da.crossVectors(Ri,Pi),e=[da.x,da.y,da.z],jo(e,As,Cs,Rs,ha))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const gi=[new F,new F,new F,new F,new F,new F,new F,new F],On=new F,ca=new ps,As=new F,Cs=new F,Rs=new F,Ri=new F,Pi=new F,Yi=new F,ur=new F,ha=new F,da=new F,Zi=new F;function jo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Zi.fromArray(i,r);const o=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),l=t.dot(Zi),c=e.dot(Zi),h=n.dot(Zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Ge=new F,ua=new bt;let em=0;class Xe extends us{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:em++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Zu,this.updateRanges=[],this.gpuType=$n,this.version=0,this._normalizationScale=t!==void 0?fo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ua.fromBufferAttribute(this,e),ua.applyMatrix3(t),this.setXY(e,ua.x,ua.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ju(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Qu(t,this.array)}}class nf extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class sf extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ne extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}}const nm=new ps,fr=new F,tl=new F;class ms{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):nm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fr.subVectors(t,this.center);const e=fr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(fr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(tl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fr.copy(t.center).add(tl)),this.expandByPoint(fr.copy(t.center).sub(tl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let im=0;const Rn=new ge,el=new Re,Ps=new F,wn=new ps,pr=new ps,Ke=new F;class be extends us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(U0(t)?sf:nf)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Rn.makeRotationFromQuaternion(t),this.applyMatrix4(Rn),this}rotateX(t){return Rn.makeRotationX(t),this.applyMatrix4(Rn),this}rotateY(t){return Rn.makeRotationY(t),this.applyMatrix4(Rn),this}rotateZ(t){return Rn.makeRotationZ(t),this.applyMatrix4(Rn),this}translate(t,e,n){return Rn.makeTranslation(t,e,n),this.applyMatrix4(Rn),this}scale(t,e,n){return Rn.makeScale(t,e,n),this.applyMatrix4(Rn),this}lookAt(t){return el.lookAt(t),el.updateMatrix(),this.applyMatrix4(el.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ne(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ps);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ms);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];pr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ke.addVectors(wn.min,pr.min),wn.expandByPoint(Ke),Ke.addVectors(wn.max,pr.max),wn.expandByPoint(Ke)):(wn.expandByPoint(pr.min),wn.expandByPoint(pr.max))}wn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ke));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ke.fromBufferAttribute(o,c),l&&(Ps.fromBufferAttribute(t,c),Ke.add(Ps)),s=Math.max(s,n.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Xe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new F,l[C]=new F;const h=new F,d=new F,u=new F,f=new bt,p=new bt,v=new bt,m=new F,g=new F;function x(C,A,I){c[C]=c[A]=c[I]=1,h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,A),u.fromBufferAttribute(n,I),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,A),v.fromBufferAttribute(r,I),d.sub(h),u.sub(h),p.sub(f),v.sub(f);const k=1/(p.x*v.y-v.x*p.y);isFinite(k)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(k),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(k),o[C].add(m),o[A].add(m),o[I].add(m),l[C].add(g),l[A].add(g),l[I].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,A=y.length;C<A;++C){const I=y[C],k=I.start,B=I.count;for(let L=k,G=k+B;L<G;L+=3)x(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const _=new F,S=new F,w=new F,M=new F;function b(C){w.fromBufferAttribute(s,C),M.copy(w);const A=o[C];_.copy(A),_.sub(w.multiplyScalar(w.dot(A))).normalize(),S.crossVectors(M,A);const k=S.dot(l[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,k)}for(let C=0,A=n.count;C<A;++C)c[C]&&b(C);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,d=new F;if(t)for(let u=0,f=t.count;u<f;u+=3){const p=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let f=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new Xe(u,h,d)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new be,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class sm{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Zu,this.updateRanges=[],this.version=0,this.uuid=Wi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Jh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Jh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Jh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Wi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const pn=new F;class io{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?fo(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){no("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new io(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){no("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ju(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Qu(t,this.data.array)}}const nl=new F,rm=new F,am=new jt;class Ni{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=nl.subVectors(n,e).cross(rm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(nl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||am.getNormalMatrix(t),s=this.coplanarPoint(nl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let om=0;class bi extends us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Wi(),this.name="",this.type="Material",this.blending=Ar,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pu,this.blendDst=Lu,this.blendEquation=Gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=R0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fo,this.stencilZFail=Fo,this.stencilZPass=Fo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ot().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ni().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class mc extends bi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ls;const mr=new F,Is=new F,Ds=new F,Ns=new bt,gr=new bt,rf=new ge,fa=new F,xr=new F,pa=new F,Qh=new bt,il=new bt,jh=new bt;class td extends Re{constructor(t=new mc){if(super(),this.isSprite=!0,this.type="Sprite",Ls===void 0){Ls=new be;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new sm(e,5);Ls.setIndex([0,1,2,0,2,3]),Ls.setAttribute("position",new io(n,3,0,!1)),Ls.setAttribute("uv",new io(n,2,3,!1))}this.geometry=Ls,this.material=t,this.center=new bt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ve('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Is.setFromMatrixScale(this.matrixWorld),rf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ds.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Is.multiplyScalar(-Ds.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;ma(fa.set(-.5,-.5,0),Ds,a,Is,s,r),ma(xr.set(.5,-.5,0),Ds,a,Is,s,r),ma(pa.set(.5,.5,0),Ds,a,Is,s,r),Qh.set(0,0),il.set(1,0),jh.set(1,1);let o=t.ray.intersectTriangle(fa,xr,pa,!1,mr);if(o===null&&(ma(xr.set(-.5,.5,0),Ds,a,Is,s,r),il.set(0,1),o=t.ray.intersectTriangle(fa,pa,xr,!1,mr),o===null))return;const l=t.ray.origin.distanceTo(mr);l<t.near||l>t.far||e.push({distance:l,point:mr.clone(),uv:Pn.getInterpolation(mr,fa,xr,pa,Qh,il,jh,new bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function ma(i,t,e,n,s,r){Ns.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(gr.x=r*Ns.x-s*Ns.y,gr.y=s*Ns.x+r*Ns.y):gr.copy(Ns),i.copy(t),i.x+=gr.x,i.y+=gr.y,i.applyMatrix4(rf)}const xi=new F,sl=new F,ga=new F,xa=new F;class Bc{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){sl.copy(t).add(e).multiplyScalar(.5),ga.copy(e).sub(t).normalize(),xa.copy(this.origin).sub(sl);const r=t.distanceTo(e)*.5,a=-this.direction.dot(ga),o=xa.dot(this.direction),l=-xa.dot(ga),c=xa.lengthSq(),h=Math.abs(1-a*a);let d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){const v=1/h;d*=v,u*=v,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(sl).addScaledVector(ga,u),f}intersectSphere(t,e){if(t.radius<0)return null;xi.subVectors(t.center,this.origin);const n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,e,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,p=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=n.x-a.x,x=n.y-a.y,y=n.z-a.z,_=Math.abs(l),S=Math.abs(c),w=Math.abs(h);let M,b,C,A,I,k,B,L,G,W,z,at;if(_>=S&&_>=w?(C=l,k=d,G=p,at=g,l>=0?(M=c,b=h,A=u,I=f,B=v,L=m,W=x,z=y):(M=h,b=c,A=f,I=u,B=m,L=v,W=y,z=x)):S>=w?(C=c,k=u,G=v,at=x,c>=0?(M=h,b=l,A=f,I=d,B=m,L=p,W=y,z=g):(M=l,b=h,A=d,I=f,B=p,L=m,W=g,z=y)):(C=h,k=f,G=m,at=y,h>=0?(M=l,b=c,A=d,I=u,B=p,L=v,W=g,z=x):(M=c,b=l,A=u,I=d,B=v,L=p,W=x,z=g)),C===0)return null;const $=M/C,et=b/C,rt=1/C,Rt=A-$*k,qt=I-et*k,J=B-$*G,pt=L-et*G,wt=W-$*at,Bt=z-et*at,mt=wt*pt-Bt*J,Ft=Rt*Bt-qt*wt,Me=J*qt-pt*Rt;if(s){if(mt<0||Ft<0||Me<0)return null}else if((mt<0||Ft<0||Me<0)&&(mt>0||Ft>0||Me>0))return null;const Ut=mt+Ft+Me;if(Ut===0)return null;const re=rt*(mt*k+Ft*G+Me*at);return(Ut>0?re<0:re>0)?null:this.at(re/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $t extends bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=Pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ed=new ge,Ki=new Bc,va=new ms,nd=new F,_a=new F,Ma=new F,ya=new F,rl=new F,Sa=new F,id=new F,ba=new F;class N extends Re{constructor(t=new be,e=new $t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Sa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(rl.fromBufferAttribute(d,t),a?Sa.addScaledVector(rl,h):Sa.addScaledVector(rl.sub(e),h))}e.add(Sa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(r),Ki.copy(t.ray).recast(t.near),!(va.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(va,nd)===null||Ki.origin.distanceToSquared(nd)>(t.far-t.near)**2))&&(ed.copy(r).invert(),Ki.copy(t.ray).applyMatrix4(ed),!(n.boundingBox!==null&&Ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ki)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){const m=u[p],g=a[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=x,S=y;_<S;_+=3){const w=o.getX(_),M=o.getX(_+1),b=o.getX(_+2);s=wa(this,g,t,n,c,h,d,w,M,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){const x=o.getX(m),y=o.getX(m+1),_=o.getX(m+2);s=wa(this,a,t,n,c,h,d,x,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){const m=u[p],g=a[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=x,S=y;_<S;_+=3){const w=_,M=_+1,b=_+2;s=wa(this,g,t,n,c,h,d,w,M,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){const x=m,y=m+1,_=m+2;s=wa(this,a,t,n,c,h,d,x,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function lm(i,t,e,n,s,r,a,o){let l;if(t.side===Sn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Jn,o),l===null)return null;ba.copy(o),ba.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(ba);return c<e.near||c>e.far?null:{distance:c,point:ba.clone(),object:i}}function wa(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,_a),i.getVertexPosition(l,Ma),i.getVertexPosition(c,ya);const h=lm(i,t,e,n,_a,Ma,ya,id);if(h){const d=new F;Pn.getBarycoord(id,_a,Ma,ya,d),s&&(h.uv=Pn.getInterpolatedAttribute(s,o,l,c,d,new bt)),r&&(h.uv1=Pn.getInterpolatedAttribute(r,o,l,c,d,new bt)),a&&(h.normal=Pn.getInterpolatedAttribute(a,o,l,c,d,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new F,materialIndex:0};Pn.getNormal(_a,Ma,ya,u.normal),h.face=u,h.barycoord=d}return h}class Gc extends dn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=rn,h=rn,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vi extends Xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Us=new ge,sd=new ge,Ea=[],rd=new ps,cm=new ge,vr=new N,_r=new ms;class Je extends N{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,cm)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ps),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Us),rd.copy(t.boundingBox).applyMatrix4(Us),this.boundingBox.union(rd)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ms),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Us),_r.copy(t.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(_r)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(vr.geometry=this.geometry,vr.material=this.material,vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_r.copy(this.boundingSphere),_r.applyMatrix4(n),t.ray.intersectsSphere(_r)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Us),sd.multiplyMatrices(n,Us),vr.matrixWorld=sd,vr.raycast(t,Ea);for(let a=0,o=Ea.length;a<o;a++){const l=Ea[a];l.instanceId=r,l.object=this,e.push(l)}Ea.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new vi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gc(new Float32Array(s*this.count),s,this.count,Nc,$n));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ji=new ms,hm=new bt(.5,.5),Ta=new F;class Vr{constructor(t=new Ni,e=new Ni,n=new Ni,s=new Ni,r=new Ni,a=new Ni){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],v=r[9],m=r[10],g=r[11],x=r[12],y=r[13],_=r[14],S=r[15];if(s[0].setComponents(c-a,f-h,g-p,S-x).normalize(),s[1].setComponents(c+a,f+h,g+p,S+x).normalize(),s[2].setComponents(c+o,f+d,g+v,S+y).normalize(),s[3].setComponents(c-o,f-d,g-v,S-y).normalize(),n)s[4].setComponents(l,u,m,_).normalize(),s[5].setComponents(c-l,f-u,g-m,S-_).normalize();else if(s[4].setComponents(c-l,f-u,g-m,S-_).normalize(),e===Yn)s[5].setComponents(c+l,f+u,g+m,S+_).normalize();else if(e===Hr)s[5].setComponents(l,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(t){Ji.center.set(0,0,0);const e=hm.distanceTo(t.center);return Ji.radius=.7071067811865476+e,Ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Ta.x=s.normal.x>0?t.max.x:t.min.x,Ta.y=s.normal.y>0?t.max.y:t.min.y,Ta.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ta)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const ad=new ge;class Hc{constructor(){this.coordinateSystem=Yn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];ad.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Vr),n[s].setFromProjectionMatrix(ad,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Vr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new Hc().copy(this)}}class af extends bi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const so=new F,ro=new F,od=new ge,Mr=new Bc,Aa=new ms,al=new F,ld=new F;class dm extends Re{constructor(t=new be,e=new af){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)so.fromBufferAttribute(e,s-1),ro.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=so.distanceTo(ro);t.setAttribute("lineDistance",new ne(n,1))}else Zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(s),Aa.radius+=r,t.ray.intersectsSphere(Aa)===!1)return;od.copy(s).invert(),Mr.copy(t.ray).applyMatrix4(od);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=f,m=p-1;v<m;v+=c){const g=h.getX(v),x=h.getX(v+1),y=Ca(this,t,Mr,l,g,x,v);y&&e.push(y)}if(this.isLineLoop){const v=h.getX(p-1),m=h.getX(f),g=Ca(this,t,Mr,l,v,m,p-1);g&&e.push(g)}}else{const f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let v=f,m=p-1;v<m;v+=c){const g=Ca(this,t,Mr,l,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){const v=Ca(this,t,Mr,l,p-1,f,p-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ca(i,t,e,n,s,r,a){const o=i.geometry.attributes.position;if(so.fromBufferAttribute(o,s),ro.fromBufferAttribute(o,r),e.distanceSqToSegment(so,ro,al,ld)>n)return;al.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(al);if(!(c<t.near||c>t.far))return{distance:c,point:ld.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const cd=new F,hd=new F;class um extends dm{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)cd.fromBufferAttribute(e,s),hd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+cd.distanceTo(hd);t.setAttribute("lineDistance",new ne(n,1))}else Zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class po extends bi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const dd=new ge,gc=new Bc,Ra=new ms,Pa=new F;class Vc extends Re{constructor(t=new be,e=new po){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(s),Ra.radius+=r,t.ray.intersectsSphere(Ra)===!1)return;dd.copy(s).invert(),gc.copy(t.ray).applyMatrix4(dd);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=u,v=f;p<v;p++){const m=c.getX(p);Pa.fromBufferAttribute(d,m),ud(Pa,m,l,s,t,e,this)}}else{const u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=u,v=f;p<v;p++)Pa.fromBufferAttribute(d,p),ud(Pa,p,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ud(i,t,e,n,s,r,a){const o=gc.distanceSqToPoint(i);if(o<e){const l=new F;gc.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class of extends dn{constructor(t=[],e=Qs,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Wc extends dn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class tr extends dn{constructor(t,e,n=oi,s,r,a,o=rn,l=rn,c,h=Bi,d=1){if(h!==Bi&&h!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Oc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class lf extends tr{constructor(t,e=oi,n=Qs,s,r,a=rn,o=rn,l,c=Bi){const h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class cf extends dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Te extends be{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(d,2));function p(v,m,g,x,y,_,S,w,M,b,C){const A=_/M,I=S/b,k=_/2,B=S/2,L=w/2,G=M+1,W=b+1;let z=0,at=0;const $=new F;for(let et=0;et<W;et++){const rt=et*I-B;for(let Rt=0;Rt<G;Rt++){const qt=Rt*A-k;$[v]=qt*x,$[m]=rt*y,$[g]=L,c.push($.x,$.y,$.z),$[v]=0,$[m]=0,$[g]=w>0?1:-1,h.push($.x,$.y,$.z),d.push(Rt/M),d.push(1-et/b),z+=1}}for(let et=0;et<b;et++)for(let rt=0;rt<M;rt++){const Rt=u+rt+G*et,qt=u+rt+G*(et+1),J=u+(rt+1)+G*(et+1),pt=u+(rt+1)+G*et;l.push(Rt,qt,pt),l.push(qt,J,pt),at+=6}o.addGroup(f,at,C),f+=at,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Te(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Hn extends be{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,p=n*2+r,v=s+1,m=new F,g=new F;for(let x=0;x<=p;x++){let y=0,_=0,S=0,w=0;if(x<=n){const C=x/n,A=C*Math.PI/2;_=-h-t*Math.cos(A),S=t*Math.sin(A),w=-t*Math.cos(A),y=C*d}else if(x<=n+r){const C=(x-n)/r;_=-h+C*e,S=t,w=0,y=d+C*u}else{const C=(x-n-r)/n,A=C*Math.PI/2;_=h+t*Math.sin(A),S=t*Math.cos(A),w=t*Math.sin(A),y=d+u+C*d}const M=Math.max(0,Math.min(1,y/f));let b=0;x===0?b=.5/s:x===p&&(b=-.5/s);for(let C=0;C<=s;C++){const A=C/s,I=A*Math.PI*2,k=Math.sin(I),B=Math.cos(I);g.x=-S*B,g.y=_,g.z=S*k,o.push(g.x,g.y,g.z),m.set(-S*B,w,S*k),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+b,M)}if(x>0){const C=(x-1)*v;for(let A=0;A<s;A++){const I=C+A,k=C+A+1,B=x*v+A,L=x*v+A+1;a.push(I,k,B),a.push(k,L,B)}}}this.setIndex(a),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hn(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class An extends be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new F,h=new bt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(o,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new An(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ze extends be{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],f=[];let p=0;const v=[],m=n/2;let g=0;x(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ne(d,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(f,2));function x(){const _=new F,S=new F;let w=0;const M=(e-t)/n;for(let b=0;b<=r;b++){const C=[],A=b/r,I=A*(e-t)+t;for(let k=0;k<=s;k++){const B=k/s,L=B*l+o,G=Math.sin(L),W=Math.cos(L);S.x=I*G,S.y=-A*n+m,S.z=I*W,d.push(S.x,S.y,S.z),_.set(G,M,W).normalize(),u.push(_.x,_.y,_.z),f.push(B,1-A),C.push(p++)}v.push(C)}for(let b=0;b<s;b++)for(let C=0;C<r;C++){const A=v[C][b],I=v[C+1][b],k=v[C+1][b+1],B=v[C][b+1];(t>0||C!==0)&&(h.push(A,I,B),w+=3),(e>0||C!==r-1)&&(h.push(I,k,B),w+=3)}c.addGroup(g,w,0),g+=w}function y(_){const S=p,w=new bt,M=new F;let b=0;const C=_===!0?t:e,A=_===!0?1:-1;for(let k=1;k<=s;k++)d.push(0,m*A,0),u.push(0,A,0),f.push(.5,.5),p++;const I=p;for(let k=0;k<=s;k++){const L=k/s*l+o,G=Math.cos(L),W=Math.sin(L);M.x=C*W,M.y=m*A,M.z=C*G,d.push(M.x,M.y,M.z),u.push(0,A,0),w.x=G*.5+.5,w.y=W*.5*A+.5,f.push(w.x,w.y),p++}for(let k=0;k<s;k++){const B=S+k,L=I+k;_===!0?h.push(L,L+1,B):h.push(L+1,L,B),b+=3}c.addGroup(g,b,_===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ze(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ve extends ze{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Ve(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Kr extends be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const y=new F,_=new F,S=new F;for(let w=0;w<e.length;w+=3)f(e[w+0],y),f(e[w+1],_),f(e[w+2],S),l(y,_,S,x)}function l(x,y,_,S){const w=S+1,M=[];for(let b=0;b<=w;b++){M[b]=[];const C=x.clone().lerp(_,b/w),A=y.clone().lerp(_,b/w),I=w-b;for(let k=0;k<=I;k++)k===0&&b===w?M[b][k]=C:M[b][k]=C.clone().lerp(A,k/I)}for(let b=0;b<w;b++)for(let C=0;C<2*(w-b)-1;C++){const A=Math.floor(C/2);C%2===0?(u(M[b][A+1]),u(M[b+1][A]),u(M[b][A])):(u(M[b][A+1]),u(M[b+1][A+1]),u(M[b+1][A]))}}function c(x){const y=new F;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(x),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){const x=new F;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];const _=m(x)/2/Math.PI+.5,S=g(x)/Math.PI+.5;a.push(_,1-S)}p(),d()}function d(){for(let x=0;x<a.length;x+=6){const y=a[x+0],_=a[x+2],S=a[x+4],w=Math.max(y,_,S),M=Math.min(y,_,S);w>.9&&M<.1&&(y<.2&&(a[x+0]+=1),_<.2&&(a[x+2]+=1),S<.2&&(a[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function f(x,y){const _=x*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function p(){const x=new F,y=new F,_=new F,S=new F,w=new bt,M=new bt,b=new bt;for(let C=0,A=0;C<r.length;C+=9,A+=6){x.set(r[C+0],r[C+1],r[C+2]),y.set(r[C+3],r[C+4],r[C+5]),_.set(r[C+6],r[C+7],r[C+8]),w.set(a[A+0],a[A+1]),M.set(a[A+2],a[A+3]),b.set(a[A+4],a[A+5]),S.copy(x).add(y).add(_).divideScalar(3);const I=m(S);v(w,A+0,x,I),v(M,A+2,y,I),v(b,A+4,_,I)}}function v(x,y,_,S){S<0&&x.x===1&&(a[y]=x.x-1),_.x===0&&_.z===0&&(a[y]=S/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kr(t.vertices,t.indices,t.radius,t.detail)}}class mo extends Kr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new mo(t.radius,t.detail)}}class hi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new bt:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new F,s=[],r=[],a=[],o=new F,l=new ge;for(let f=0;f<=t;f++){const p=f/t;s[f]=this.getTangentAt(p,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(ue(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ue(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Xc extends hi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new bt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class fm extends Xc{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function $c(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const fd=new F,pd=new F,ol=new $c,ll=new $c,cl=new $c;class hf extends hi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(pd.subVectors(s[0],s[1]).add(s[0]),c=pd);const d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(fd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=fd),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),ol.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,v,m),ll.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,v,m),cl.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(ol.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),ll.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),cl.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(ol.calc(l),ll.calc(l),cl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function md(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function pm(i,t){const e=1-i;return e*e*t}function mm(i,t){return 2*(1-i)*i*t}function gm(i,t){return i*i*t}function Cr(i,t,e,n){return pm(i,t)+mm(i,e)+gm(i,n)}function xm(i,t){const e=1-i;return e*e*e*t}function vm(i,t){const e=1-i;return 3*e*e*i*t}function _m(i,t){return 3*(1-i)*i*i*t}function Mm(i,t){return i*i*i*t}function Rr(i,t,e,n,s){return xm(i,t)+vm(i,e)+_m(i,n)+Mm(i,s)}class df extends hi{constructor(t=new bt,e=new bt,n=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new bt){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Rr(t,s.x,r.x,a.x,o.x),Rr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ym extends hi{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Rr(t,s.x,r.x,a.x,o.x),Rr(t,s.y,r.y,a.y,o.y),Rr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class uf extends hi{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sm extends hi{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ff extends hi{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Cr(t,s.x,r.x,a.x),Cr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bm extends hi{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Cr(t,s.x,r.x,a.x),Cr(t,s.y,r.y,a.y),Cr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class pf extends hi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(md(o,l.x,c.x,h.x,d.x),md(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new bt().fromArray(s))}return this}}var gd=Object.freeze({__proto__:null,ArcCurve:fm,CatmullRomCurve3:hf,CubicBezierCurve:df,CubicBezierCurve3:ym,EllipseCurve:Xc,LineCurve:uf,LineCurve3:Sm,QuadraticBezierCurve:ff,QuadraticBezierCurve3:bm,SplineCurve:pf});class wm extends hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gd[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new gd[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class xd extends wm{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new uf(this.currentPoint.clone(),new bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new ff(this.currentPoint.clone(),new bt(t,e),new bt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new df(this.currentPoint.clone(),new bt(t,e),new bt(n,s),new bt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new pf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new Xc(t,e,n,s,r,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class mf extends xd{constructor(t){super(t),this.uuid=Wi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new xd().fromJSON(s))}return this}}function Em(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=gf(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Pm(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let u=e;u<s;u+=e){const f=i[u],p=i[u+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Wr(r,a,e,o,l,c,0),a}function gf(i,t,e,n,s){let r;if(s===Gm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=vd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=vd(a/n|0,i[a],i[a+1],r);return r&&er(r,r.next)&&($r(r),r=r.next),r}function cs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(er(e,e.next)||Oe(e.prev,e,e.next)===0)){if($r(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Wr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Um(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Am(i,n,s,r):Tm(i)){t.push(l.i,i.i,c.i),$r(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Cm(cs(i),t),Wr(i,t,e,n,s,r,2)):a===2&&Rm(i,t,e,n,s,r):Wr(cs(i),t,e,n,s,r,1);break}}}function Tm(i){const t=i.prev,e=i,n=i.next;if(Oe(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&wr(s,o,r,l,a,c,p.x,p.y)&&Oe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Am(i,t,e,n){const s=i.prev,r=i,a=i.next;if(Oe(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),p=Math.min(h,d,u),v=Math.max(o,l,c),m=Math.max(h,d,u),g=xc(f,p,t,e,n),x=xc(v,m,t,e,n);let y=i.prevZ,_=i.nextZ;for(;y&&y.z>=g&&_&&_.z<=x;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&wr(o,h,l,d,c,u,y.x,y.y)&&Oe(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=v&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&wr(o,h,l,d,c,u,_.x,_.y)&&Oe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=g;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&wr(o,h,l,d,c,u,y.x,y.y)&&Oe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=x;){if(_.x>=f&&_.x<=v&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&wr(o,h,l,d,c,u,_.x,_.y)&&Oe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Cm(i,t){let e=i;do{const n=e.prev,s=e.next.next;!er(n,s)&&vf(n,e,e.next,s)&&Xr(n,s)&&Xr(s,n)&&(t.push(n.i,e.i,s.i),$r(e),$r(e.next),e=i=s),e=e.next}while(e!==i);return cs(e)}function Rm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Om(a,o)){let l=_f(a,o);a=cs(a,a.next),l=cs(l,l.next),Wr(a,t,e,n,s,r,0),Wr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Pm(i,t,e,n){const s=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=gf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(km(c))}s.sort(Lm);for(let r=0;r<s.length;r++)e=Im(s[r],e);return e}function Lm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Im(i,t){const e=Dm(i,t);if(!e)return t;const n=_f(e,i);return cs(n,n.next),cs(e,e.next)}function Dm(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,a;if(er(i,e))return e;do{if(er(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&xf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const d=Math.abs(s-e.y)/(n-e.x);Xr(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Nm(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Nm(i,t){return Oe(i.prev,i,t.prev)<0&&Oe(t.next,i,i.next)<0}function Um(i,t,e,n){let s=i;do s.z===0&&(s.z=xc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Fm(s)}function Fm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function xc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function km(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function xf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function wr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&xf(i,t,e,n,s,r,a,o)}function Om(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!zm(i,t)&&(Xr(i,t)&&Xr(t,i)&&Bm(i,t)&&(Oe(i.prev,i,t.prev)||Oe(i,t.prev,t))||er(i,t)&&Oe(i.prev,i,i.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function er(i,t){return i.x===t.x&&i.y===t.y}function vf(i,t,e,n){const s=Ia(Oe(i,t,e)),r=Ia(Oe(i,t,n)),a=Ia(Oe(e,n,i)),o=Ia(Oe(e,n,t));return!!(s!==r&&a!==o||s===0&&La(i,e,t)||r===0&&La(i,n,t)||a===0&&La(e,i,n)||o===0&&La(e,t,n))}function La(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ia(i){return i>0?1:i<0?-1:0}function zm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&vf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Xr(i,t){return Oe(i.prev,i,i.next)<0?Oe(i,t,i.next)>=0&&Oe(i,i.prev,t)>=0:Oe(i,t,i.prev)<0||Oe(i,i.next,t)<0}function Bm(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function _f(i,t){const e=vc(i.i,i.x,i.y),n=vc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function vd(i,t,e,n){const s=vc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function $r(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function vc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Hm{static triangulate(t,e,n=2){return Em(t,e,n)}}class Pr{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Pr.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];_d(t),Md(n,t);let a=t.length;e.forEach(_d);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Md(n,e[l]);const o=Hm.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function _d(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Md(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class nr extends Kr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new nr(t.radius,t.detail)}}class Vn extends Kr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Vn(t.radius,t.detail)}}class un extends be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],p=[],v=[],m=[];for(let g=0;g<h;g++){const x=g*u-a;for(let y=0;y<c;y++){const _=y*d-r;p.push(_,-x,0),v.push(0,0,1),m.push(y/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){const y=x+c*g,_=x+c*(g+1),S=x+1+c*(g+1),w=x+1+c*g;f.push(y,_,w),f.push(_,S,w)}this.setIndex(f),this.setAttribute("position",new ne(p,3)),this.setAttribute("normal",new ne(v,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new un(t.width,t.height,t.widthSegments,t.heightSegments)}}class Jr extends be{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let d=t;const u=(e-t)/s,f=new F,p=new bt;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const g=r+m/n*a;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}d+=u}for(let v=0;v<s;v++){const m=v*(n+1);for(let g=0;g<n;g++){const x=g+m,y=x,_=x+n+1,S=x+n+2,w=x+1;o.push(y,_,w),o.push(_,S,w)}}this.setIndex(o),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class qc extends be{constructor(t=new mf([new bt(0,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],a=[];let o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ne(s,3)),this.setAttribute("normal",new ne(r,3)),this.setAttribute("uv",new ne(a,2));function c(h){const d=s.length/3,u=h.extractPoints(e);let f=u.shape;const p=u.holes;Pr.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){const x=p[m];Pr.isClockWise(x)===!0&&(p[m]=x.reverse())}const v=Pr.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){const x=p[m];f=f.concat(x)}for(let m=0,g=f.length;m<g;m++){const x=f[m];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let m=0,g=v.length;m<g;m++){const x=v[m],y=x[0]+d,_=x[1]+d,S=x[2]+d;n.push(y,_,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Vm(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}return new qc(n,t.curveSegments)}}function Vm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class ee extends be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new F,u=new F,f=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){const x=[],y=g/n,_=a+y*o,S=t*Math.cos(_),w=Math.sqrt(t*t-S*S);let M=0;g===0&&a===0?M=.5/e:g===n&&l===Math.PI&&(M=-.5/e);for(let b=0;b<=e;b++){const C=b/e,A=s+C*r;d.x=-w*Math.cos(A),d.y=S,d.z=w*Math.sin(A),p.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(C+M,1-y),x.push(c++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<e;x++){const y=h[g][x+1],_=h[g][x],S=h[g+1][x],w=h[g+1][x+1];(g!==0||a>0)&&f.push(y,_,w),(g!==n-1||l<Math.PI)&&f.push(_,S,w)}this.setIndex(f),this.setAttribute("position",new ne(p,3)),this.setAttribute("normal",new ne(v,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ee(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class He extends be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],h=[],d=[],u=new F,f=new F,p=new F;for(let v=0;v<=n;v++){const m=a+v/n*o;for(let g=0;g<=s;g++){const x=g/s*r;f.x=(t+e*Math.cos(m))*Math.cos(x),f.y=(t+e*Math.cos(m))*Math.sin(x),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(g/s),d.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){const g=(s+1)*v+m-1,x=(s+1)*(v-1)+m-1,y=(s+1)*(v-1)+m,_=(s+1)*v+m;l.push(g,x,_),l.push(x,y,_)}this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new He(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function ir(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(yd(s))s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(yd(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function mn(i){const t={};for(let e=0;e<i.length;e++){const n=ir(i[e]);for(const s in n)t[s]=n[s]}return t}function yd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Wm(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Mf(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}const Xm={clone:ir,merge:mn};var $m=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hs extends bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$m,this.fragmentShader=qm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ir(t.uniforms),this.uniformsGroups=Wm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ot().setHex(s.value);break;case"v2":this.uniforms[n].value=new bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ke().fromArray(s.value);break;case"m3":this.uniforms[n].value=new jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Ym extends hs{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Gt extends bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qa,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class _n extends bi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ot(16777215),this.specular=new Ot(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qa,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=Pc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Zm extends bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=A0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Km extends bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class yf extends Re{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Jm extends yf{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const hl=new ge,Sd=new F,bd=new F;class Qm{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vr,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Sd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sd),bd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){hl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(hl,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Hr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(hl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Da=new F,Na=new fs,Qn=new F;class Sf extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Da,Na,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Da,Na,Qn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Da,Na,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Da,Na,Qn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Li=new F,wd=new bt,Ed=new bt;class Gn extends Sf{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=pc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ko*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return pc*2*Math.atan(Math.tan(ko*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Li.x,Li.y).multiplyScalar(-t/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-t/Li.z)}getViewSize(t,e){return this.getViewBounds(t,wd,Ed),e.subVectors(Ed,wd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ko*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class bf extends Sf{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class jm extends Qm{constructor(){super(new bf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Td extends yf{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new jm}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Fs=-90,ks=1;class _c extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Gn(Fs,ks,t,e);s.layers=this.layers,this.add(s);const r=new Gn(Fs,ks,t,e);r.layers=this.layers,this.add(r);const a=new Gn(Fs,ks,t,e);a.layers=this.layers,this.add(a);const o=new Gn(Fs,ks,t,e);o.layers=this.layers,this.add(o);const l=new Gn(Fs,ks,t,e);l.layers=this.layers,this.add(l);const c=new Gn(Fs,ks,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class tg extends Gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function Ad(i,t,e,n){const s=eg(n);switch(e){case Wu:return i*t;case Nc:return i*t/s.components*s.byteLength;case Uc:return i*t/s.components*s.byteLength;case ls:return i*t*2/s.components*s.byteLength;case Fc:return i*t*2/s.components*s.byteLength;case Xu:return i*t*3/s.components*s.byteLength;case qn:return i*t*4/s.components*s.byteLength;case kc:return i*t*4/s.components*s.byteLength;case Ha:case Va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zl:case Gl:return Math.max(i,16)*Math.max(t,8)/4;case Ol:case Bl:return Math.max(i,8)*Math.max(t,8)/2;case Hl:case Vl:case Xl:case $l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wl:case Ka:case ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Kl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case jl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case tc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ec:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case nc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ic:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case sc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case rc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ac:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case oc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case lc:case cc:case hc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case dc:case uc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ja:case fc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function eg(i){switch(i){case Cn:case Bu:return{byteLength:1,components:1};case Gr:case Gu:case li:return{byteLength:2,components:1};case Ic:case Dc:return{byteLength:2,components:4};case oi:case Lc:case $n:return{byteLength:4,components:1};case Hu:case Vu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Rc}}));typeof window!="undefined"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Rc);function wf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ng(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){const p=d[u],v=d[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){const v=d[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ig=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sg=`#ifdef USE_ALPHAHASH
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
#endif`,rg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ag=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,og=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cg=`#ifdef USE_AOMAP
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
#endif`,hg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dg=`#ifdef USE_BATCHING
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
#endif`,ug=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gg=`#ifdef USE_IRIDESCENCE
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
#endif`,xg=`#ifdef USE_BUMPMAP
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
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Tg=`#define PI 3.141592653589793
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
} // validated`,Ag=`vec3 transformedNormal = objectNormal;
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
#endif`,Cg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ig="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ng=`#ifdef USE_ENVMAP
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
#endif`,Ug=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Fg=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Og=`#ifdef USE_ENVMAP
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
#endif`,zg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vg=`#ifdef USE_GRADIENTMAP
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
}`,Wg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Yg=`#ifdef USE_ENVMAP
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
#endif`,Zg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jg=`PhysicalMaterial material;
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
#endif`,tx=`uniform sampler2D dfgLUT;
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
}`,ex=`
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
#endif`,nx=`#if defined( RE_IndirectDiffuse )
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
#endif`,ix=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,rx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ax=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ox=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ux=`#if defined( USE_POINTS_UV )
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
#endif`,fx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,px=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gx=`#if defined( USE_MORPHCOLORS )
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
#endif`,xx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vx=`#ifdef USE_MORPHTARGETS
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
#endif`,_x=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ex=`#ifdef USE_NORMALMAP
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
#endif`,Tx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ax=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Px=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ix=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ux=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gx=`float getShadowMask() {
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
}`,Hx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vx=`#ifdef USE_SKINNING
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
#endif`,Wx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xx=`#ifdef USE_SKINNING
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
#endif`,$x=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kx=`#ifdef USE_TRANSMISSION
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
#endif`,Jx=`#ifdef USE_TRANSMISSION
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
#endif`,Qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ev=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const nv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iv=`uniform sampler2D t2D;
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
}`,sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rv=`uniform float backgroundBlurriness;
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
}`,av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ov=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lv=`#include <common>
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
}`,cv=`#if DEPTH_PACKING == 3200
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
}`,hv=`#define DISTANCE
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
}`,dv=`#define DISTANCE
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
}`,uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pv=`uniform float scale;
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
}`,mv=`uniform vec3 diffuse;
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
}`,gv=`#include <common>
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
}`,xv=`uniform vec3 diffuse;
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
}`,vv=`#define LAMBERT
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
}`,_v=`#define LAMBERT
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
}`,Mv=`#define MATCAP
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
}`,yv=`#define MATCAP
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
}`,Sv=`#define NORMAL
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
}`,bv=`#define NORMAL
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
}`,wv=`#define PHONG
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
}`,Ev=`#define PHONG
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
}`,Tv=`#define STANDARD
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
}`,Av=`#define STANDARD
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
}`,Cv=`#define TOON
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
}`,Rv=`#define TOON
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
}`,Pv=`uniform float size;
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
}`,Lv=`uniform vec3 diffuse;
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
}`,Iv=`#include <common>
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
}`,Dv=`uniform vec3 color;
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
}`,Nv=`uniform float rotation;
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
}`,Uv=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:ig,alphahash_pars_fragment:sg,alphamap_fragment:rg,alphamap_pars_fragment:ag,alphatest_fragment:og,alphatest_pars_fragment:lg,aomap_fragment:cg,aomap_pars_fragment:hg,batching_pars_vertex:dg,batching_vertex:ug,begin_vertex:fg,beginnormal_vertex:pg,bsdfs:mg,iridescence_fragment:gg,bumpmap_pars_fragment:xg,clipping_planes_fragment:vg,clipping_planes_pars_fragment:_g,clipping_planes_pars_vertex:Mg,clipping_planes_vertex:yg,color_fragment:Sg,color_pars_fragment:bg,color_pars_vertex:wg,color_vertex:Eg,common:Tg,defaultnormal_vertex:Ag,displacementmap_pars_vertex:Cg,displacementmap_vertex:Rg,emissivemap_fragment:Pg,emissivemap_pars_fragment:Lg,colorspace_fragment:Ig,colorspace_pars_fragment:Dg,envmap_fragment:Ng,envmap_common_pars_fragment:Ug,envmap_pars_fragment:Fg,envmap_pars_vertex:kg,envmap_physical_pars_fragment:Yg,envmap_vertex:Og,fog_vertex:zg,fog_pars_vertex:Bg,fog_fragment:Gg,fog_pars_fragment:Hg,gradientmap_pars_fragment:Vg,lightmap_pars_fragment:Wg,lights_lambert_fragment:Xg,lights_lambert_pars_fragment:$g,lights_pars_begin:qg,lights_toon_fragment:Zg,lights_toon_pars_fragment:Kg,lights_phong_fragment:Jg,lights_phong_pars_fragment:Qg,lights_physical_fragment:jg,lights_physical_pars_fragment:tx,lights_fragment_begin:ex,lights_fragment_maps:nx,lights_fragment_end:ix,lightprobes_pars_fragment:sx,logdepthbuf_fragment:rx,logdepthbuf_pars_fragment:ax,logdepthbuf_pars_vertex:ox,logdepthbuf_vertex:lx,map_fragment:cx,map_pars_fragment:hx,map_particle_fragment:dx,map_particle_pars_fragment:ux,metalnessmap_fragment:fx,metalnessmap_pars_fragment:px,morphinstance_vertex:mx,morphcolor_vertex:gx,morphnormal_vertex:xx,morphtarget_pars_vertex:vx,morphtarget_vertex:_x,normal_fragment_begin:Mx,normal_fragment_maps:yx,normal_pars_fragment:Sx,normal_pars_vertex:bx,normal_vertex:wx,normalmap_pars_fragment:Ex,clearcoat_normal_fragment_begin:Tx,clearcoat_normal_fragment_maps:Ax,clearcoat_pars_fragment:Cx,iridescence_pars_fragment:Rx,opaque_fragment:Px,packing:Lx,premultiplied_alpha_fragment:Ix,project_vertex:Dx,dithering_fragment:Nx,dithering_pars_fragment:Ux,roughnessmap_fragment:Fx,roughnessmap_pars_fragment:kx,shadowmap_pars_fragment:Ox,shadowmap_pars_vertex:zx,shadowmap_vertex:Bx,shadowmask_pars_fragment:Gx,skinbase_vertex:Hx,skinning_pars_vertex:Vx,skinning_vertex:Wx,skinnormal_vertex:Xx,specularmap_fragment:$x,specularmap_pars_fragment:qx,tonemapping_fragment:Yx,tonemapping_pars_fragment:Zx,transmission_fragment:Kx,transmission_pars_fragment:Jx,uv_pars_fragment:Qx,uv_pars_vertex:jx,uv_vertex:tv,worldpos_vertex:ev,background_vert:nv,background_frag:iv,backgroundCube_vert:sv,backgroundCube_frag:rv,cube_vert:av,cube_frag:ov,depth_vert:lv,depth_frag:cv,distance_vert:hv,distance_frag:dv,equirect_vert:uv,equirect_frag:fv,linedashed_vert:pv,linedashed_frag:mv,meshbasic_vert:gv,meshbasic_frag:xv,meshlambert_vert:vv,meshlambert_frag:_v,meshmatcap_vert:Mv,meshmatcap_frag:yv,meshnormal_vert:Sv,meshnormal_frag:bv,meshphong_vert:wv,meshphong_frag:Ev,meshphysical_vert:Tv,meshphysical_frag:Av,meshtoon_vert:Cv,meshtoon_frag:Rv,points_vert:Pv,points_frag:Lv,shadow_vert:Iv,shadow_frag:Dv,sprite_vert:Nv,sprite_frag:Uv},Tt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},ei={basic:{uniforms:mn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:mn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Ot(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:mn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:mn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:mn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:mn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:mn([Tt.points,Tt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:mn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:mn([Tt.common,Tt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:mn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:mn([Tt.sprite,Tt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:mn([Tt.common,Tt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:mn([Tt.lights,Tt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};ei.physical={uniforms:mn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};const Ua={r:0,b:0,g:0},Fv=new ge,Ef=new jt;Ef.set(-1,0,0,0,1,0,0,0,1);function kv(i,t,e,n,s,r){const a=new Ot(0);let o=s===!0?0:1,l,c,h=null,d=0,u=null;function f(x){let y=x.isScene===!0?x.background:null;if(y&&y.isTexture){const _=x.backgroundBlurriness>0;y=t.get(y,_)}return y}function p(x){let y=!1;const _=f(x);_===null?m(a,o):_&&_.isColor&&(m(_,1),y=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(x,y){const _=f(y);_&&_.isCubeTexture?(c===void 0&&(c=new N(new Te(1,1,1),new hs({name:"BackgroundCubeMaterial",uniforms:ir(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,w,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Fv.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ef),c.material.toneMapped=me.getTransfer(_.colorSpace)!==Ee,(h!==_||d!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new N(new un(2,2),new hs({name:"BackgroundMaterial",uniforms:ir(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=me.getTransfer(_.colorSpace)!==Ee,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,y){x.getRGB(Ua,Mf(i)),e.buffers.color.setClear(Ua.r,Ua.g,Ua.b,y,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),o=y,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:p,addToRenderList:v,dispose:g}}function Ov(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(I,k,B,L,G){let W=!1;const z=d(I,L,B,k);r!==z&&(r=z,c(r.object)),W=f(I,L,B,G),W&&p(I,L,B,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,_(I,k,B,L),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function d(I,k,B,L){const G=L.wireframe===!0;let W=n[k.id];W===void 0&&(W={},n[k.id]=W);const z=I.isInstancedMesh===!0?I.id:0;let at=W[z];at===void 0&&(at={},W[z]=at);let $=at[B.id];$===void 0&&($={},at[B.id]=$);let et=$[G];return et===void 0&&(et=u(l()),$[G]=et),et}function u(I){const k=[],B=[],L=[];for(let G=0;G<e;G++)k[G]=0,B[G]=0,L[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:B,attributeDivisors:L,object:I,attributes:{},index:null}}function f(I,k,B,L){const G=r.attributes,W=k.attributes;let z=0;const at=B.getAttributes();for(const $ in at)if(at[$].location>=0){const rt=G[$];let Rt=W[$];if(Rt===void 0&&($==="instanceMatrix"&&I.instanceMatrix&&(Rt=I.instanceMatrix),$==="instanceColor"&&I.instanceColor&&(Rt=I.instanceColor)),rt===void 0||rt.attribute!==Rt||Rt&&rt.data!==Rt.data)return!0;z++}return r.attributesNum!==z||r.index!==L}function p(I,k,B,L){const G={},W=k.attributes;let z=0;const at=B.getAttributes();for(const $ in at)if(at[$].location>=0){let rt=W[$];rt===void 0&&($==="instanceMatrix"&&I.instanceMatrix&&(rt=I.instanceMatrix),$==="instanceColor"&&I.instanceColor&&(rt=I.instanceColor));const Rt={};Rt.attribute=rt,rt&&rt.data&&(Rt.data=rt.data),G[$]=Rt,z++}r.attributes=G,r.attributesNum=z,r.index=L}function v(){const I=r.newAttributes;for(let k=0,B=I.length;k<B;k++)I[k]=0}function m(I){g(I,0)}function g(I,k){const B=r.newAttributes,L=r.enabledAttributes,G=r.attributeDivisors;B[I]=1,L[I]===0&&(i.enableVertexAttribArray(I),L[I]=1),G[I]!==k&&(i.vertexAttribDivisor(I,k),G[I]=k)}function x(){const I=r.newAttributes,k=r.enabledAttributes;for(let B=0,L=k.length;B<L;B++)k[B]!==I[B]&&(i.disableVertexAttribArray(B),k[B]=0)}function y(I,k,B,L,G,W,z){z===!0?i.vertexAttribIPointer(I,k,B,G,W):i.vertexAttribPointer(I,k,B,L,G,W)}function _(I,k,B,L){v();const G=L.attributes,W=B.getAttributes(),z=k.defaultAttributeValues;for(const at in W){const $=W[at];if($.location>=0){let et=G[at];if(et===void 0&&(at==="instanceMatrix"&&I.instanceMatrix&&(et=I.instanceMatrix),at==="instanceColor"&&I.instanceColor&&(et=I.instanceColor)),et!==void 0){const rt=et.normalized,Rt=et.itemSize,qt=t.get(et);if(qt===void 0)continue;const J=qt.buffer,pt=qt.type,wt=qt.bytesPerElement,Bt=pt===i.INT||pt===i.UNSIGNED_INT||et.gpuType===Lc;if(et.isInterleavedBufferAttribute){const mt=et.data,Ft=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,Me=et.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Ut=0;Ut<$.locationSize;Ut++)g($.location+Ut,mt.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Ut=0;Ut<$.locationSize;Ut++)m($.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Ut=0;Ut<$.locationSize;Ut++)y($.location+Ut,Rt/$.locationSize,pt,rt,Ft*wt,(Me+Rt/$.locationSize*Ut)*wt,Bt)}else{if(et.isInstancedBufferAttribute){for(let mt=0;mt<$.locationSize;mt++)g($.location+mt,et.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let mt=0;mt<$.locationSize;mt++)m($.location+mt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let mt=0;mt<$.locationSize;mt++)y($.location+mt,Rt/$.locationSize,pt,rt,Rt*wt,Rt/$.locationSize*mt*wt,Bt)}}else if(z!==void 0){const rt=z[at];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv($.location,rt);break;case 3:i.vertexAttrib3fv($.location,rt);break;case 4:i.vertexAttrib4fv($.location,rt);break;default:i.vertexAttrib1fv($.location,rt)}}}}x()}function S(){C();for(const I in n){const k=n[I];for(const B in k){const L=k[B];for(const G in L){const W=L[G];for(const z in W)h(W[z].object),delete W[z];delete L[G]}}delete n[I]}}function w(I){if(n[I.id]===void 0)return;const k=n[I.id];for(const B in k){const L=k[B];for(const G in L){const W=L[G];for(const z in W)h(W[z].object),delete W[z];delete L[G]}}delete n[I.id]}function M(I){for(const k in n){const B=n[k];for(const L in B){const G=B[L];if(G[I.id]===void 0)continue;const W=G[I.id];for(const z in W)h(W[z].object),delete W[z];delete G[I.id]}}}function b(I){for(const k in n){const B=n[k],L=I.isInstancedMesh===!0?I.id:0,G=B[L];if(G!==void 0){for(const W in G){const z=G[W];for(const at in z)h(z[at].object),delete z[at];delete G[W]}delete B[L],Object.keys(B).length===0&&delete n[k]}}}function C(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:M,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function zv(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Bv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(M){return!(M!==qn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){const b=M===li&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==Cn&&M!==$n&&!b&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:_,maxSamples:S,samples:w}}function Gv(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Ni,o=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const p=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{const x=r?0:n,y=x*4;let _=g.clippingState||null;l.value=_,_=h(p,u,y,f);for(let S=0;S!==y;++S)_[S]=e[S];g.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,p!==!0||m===null){const g=f+v*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,_=f;y!==v;++y,_+=4)a.copy(d[y]).applyMatrix4(x,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}class Yc extends ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new of(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Te(5,5,5),r=new hs({name:"CubemapFromEquirect",uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:Ws});r.uniforms.tEquirect.value=e;const a=new N(s,r),o=e.minFilter;return e.minFilter===si&&(e.minFilter=hn),new _c(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const Cd=256,Hv=3,Vv=20,Tf=256,Af=16,Wv=3,Xv=new F,$v=new Ot;class ao{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new _c(1,10,null),this._boxMesh=new N(new Te(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=Xv}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor($v));const m=new _c(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ld(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Cd,B0(t))}_fromTexture(t,e){t.mapping===Qs||t.mapping===zr?this._setSize(t.image.length===0?Cd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=Rd(t,!1,!1),n=Math.log2(t)-Hv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Rd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Qs||t.mapping===zr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ld()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=qv(),this._integrationMaterial=Yv());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Af);for(let a=0;a<=n;a++){const o=ao.lodToRoughness(a,n);if(a>n-Wv)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(Tf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Zv());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}}function Rd(i,t,e){return new Yc(i,{minFilter:si,generateMipmaps:t,type:li,colorSpace:ja,depthBuffer:e})}function Qr(i,t,e){return new hs({name:i,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:Sn,blending:Ws,depthTest:!1,depthWrite:!1})}function qv(){return Qr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Tf}u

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
	`)}function Yv(){return Qr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Af}},`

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
	`)}function Zv(){return Qr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Vv}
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
	`)}function Pd(){return Qr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ld(){return Qr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Kv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){const f=u.mapping;if(f===Do||f===No)if(t.has(u)){const p=t.get(u).texture;return o(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const v=new Yc(p.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,p=f===Do||f===No,v=f===Qs||f===zr;if(p||v){let m=e.get(u);const g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new ao(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{const x=u.image;return p&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new ao(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===Do?u.mapping=Qs:f===No&&(u.mapping=zr),u}function l(u){let f=0;const p=6;for(let v=0;v<p;v++)u[v]!==void 0&&f++;return f===p}function c(u){const f=u.target;f.removeEventListener("dispose",c);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Jv(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&$a("WebGLRenderer: "+n+" extension not supported."),s}}}function Qv(i,t,e,n){const s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(const m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);const v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(p){const v=p.attributes;for(const m in v)t.update(v[m],i.ARRAY_BUFFER)}function d(p){const v=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const x=v!==null?v.array.length:m.array.length/3-1,y=m.count>=65535?sf:nf,_=new y(Math.ceil(x/3)*6,1),S=_.array;if(v!==null){const M=v.array;g=v.version;for(let b=0,C=0;b<x;b+=3){const A=M[b+0],I=M[b+1],k=M[b+2];S[C++]=A,S[C++]=I,S[C++]=I,S[C++]=k,S[C++]=k,S[C++]=A}}else{g=m.version;for(let M=0,b=0;M<x;M+=3){const C=M+0,A=M+1,I=M+2;S[b++]=C,S[b++]=A,S[b++]=A,S[b++]=I,S[b++]=I,S[b++]=C}}_.version=g;const w=r.get(p);w&&t.remove(w),r.set(p,_)}function u(p){const v=r.get(p);if(v){const m=p.index;m!==null&&v.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(const p in s){const v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function jv(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let v=0;for(let m=0;m<f;m++)v+=u[m];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function t1(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ve("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function e1(i,t,e){const n=new WeakMap,s=new ke;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let C=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();const f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let y=0;f===!0&&(y=1),p===!0&&(y=2),v===!0&&(y=3);let _=o.attributes.position.count*y,S=1;_>t.maxTextureSize&&(S=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const w=new Float32Array(_*S*4*d),M=new ju(w,_,S,d);M.type=$n,M.needsUpdate=!0;const b=y*4;for(let A=0;A<d;A++){const I=m[A],k=g[A],B=x[A],L=_*S*4*A;for(let G=0;G<I.count;G++){const W=G*b;f===!0&&(s.fromBufferAttribute(I,G),w[L+W+0]=s.x,w[L+W+1]=s.y,w[L+W+2]=s.z,w[L+W+3]=0),p===!0&&(s.fromBufferAttribute(k,G),w[L+W+4]=s.x,w[L+W+5]=s.y,w[L+W+6]=s.z,w[L+W+7]=0),v===!0&&(s.fromBufferAttribute(B,G),w[L+W+8]=s.x,w[L+W+9]=s.y,w[L+W+10]=s.z,w[L+W+11]=B.itemSize===4?s.w:1)}}u={count:d,texture:M,size:new bt(_,S)},n.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];const p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function n1(i,t,e,n,s){let r=new WeakMap;function a(c){const h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const i1={[Iu]:"LINEAR_TONE_MAPPING",[Du]:"REINHARD_TONE_MAPPING",[Nu]:"CINEON_TONE_MAPPING",[Uu]:"ACES_FILMIC_TONE_MAPPING",[ku]:"AGX_TONE_MAPPING",[Ou]:"NEUTRAL_TONE_MAPPING",[Fu]:"CUSTOM_TONE_MAPPING"};function s1(i,t,e,n,s,r){const a=new ai(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new be;h.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ne([0,2,0,0,2,0],2));const d=new Ym({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new N(h,d),f=new bf(-1,1,1,-1,0,1);let p=null,v=null,m=!1,g,x=null,y=[],_=!1;this.setSize=function(S,w){a.setSize(S,w),o!==null&&o.setSize(S,w),l!==null&&l.setSize(S,w);for(let M=0;M<y.length;M++){const b=y[M];b.setSize&&b.setSize(S,w)}},this.setEffects=function(S){y=S,_=y.length>0&&y[0].isRenderPass===!0;const w=a.width,M=a.height;y.length>0&&o===null&&(o=new ai(w,M,{type:li,depthBuffer:!1,stencilBuffer:!1}),l=new ai(w,M,{type:li,depthBuffer:!1,stencilBuffer:!1}));const b=s===!0&&y.some(C=>C.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new tr(w,M),r===!0&&(c.format=Fi,c.type=js)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let C=0;C<y.length;C++){const A=y[C];A.setSize&&A.setSize(w,M),b&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(S,w){if(m||S.toneMapping===_i&&y.length===0)return!1;if(x=w,w!==null){const M=w.width,b=w.height;(a.width!==M||a.height!==b)&&this.setSize(M,b)}return _===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=_i,!0},this.hasRenderPass=function(){return _},this.end=function(S,w){S.toneMapping=g,m=!0;let M=a,b=o;for(let C=0;C<y.length;C++){const A=y[C];A.enabled!==!1&&(A.render(S,b,M,w),A.needsSwap!==!1&&(M=b,b=b===o?l:o))}if(p!==S.outputColorSpace||v!==S.toneMapping){p=S.outputColorSpace,v=S.toneMapping,d.defines={},me.getTransfer(p)===Ee&&(d.defines.SRGB_TRANSFER="");const C=i1[v];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=M.texture,S.setRenderTarget(x),S.render(u,f),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}const Cf=new dn,Rf=new tr(1,1),Pf=new lf(1),Lf=new ju,If=new $0,Df=new of,Id=[],Dd=[],Nd=new Float32Array(16),Ud=new Float32Array(9),Fd=new Float32Array(4);function ar(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Id[s];if(r===void 0&&(r=new Float32Array(s),Id[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function $e(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function go(i,t){let e=Dd[t];e===void 0&&(e=new Int32Array(t),Dd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function r1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function a1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2fv(this.addr,t),qe(e,t)}}function o1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;i.uniform3fv(this.addr,t),qe(e,t)}}function l1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4fv(this.addr,t),qe(e,t)}}function c1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if($e(e,n))return;Fd.set(n),i.uniformMatrix2fv(this.addr,!1,Fd),qe(e,n)}}function h1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if($e(e,n))return;Ud.set(n),i.uniformMatrix3fv(this.addr,!1,Ud),qe(e,n)}}function d1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if($e(e,n))return;Nd.set(n),i.uniformMatrix4fv(this.addr,!1,Nd),qe(e,n)}}function u1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function f1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2iv(this.addr,t),qe(e,t)}}function p1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3iv(this.addr,t),qe(e,t)}}function m1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4iv(this.addr,t),qe(e,t)}}function g1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function x1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2uiv(this.addr,t),qe(e,t)}}function v1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3uiv(this.addr,t),qe(e,t)}}function _1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4uiv(this.addr,t),qe(e,t)}}function xo(i){return i.version===0&&(i.compareFunction=Yu,i.needsUpdate=!0),i}function M1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=xo(Rf):r=Cf,e.setTexture2D(t||r,s)}function y1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||If,s)}function S1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=xo(Pf):r=Df,e.setTextureCube(t||r,s)}function b1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Lf,s)}function w1(i){switch(i){case 5126:return r1;case 35664:return a1;case 35665:return o1;case 35666:return l1;case 35674:return c1;case 35675:return h1;case 35676:return d1;case 5124:case 35670:return u1;case 35667:case 35671:return f1;case 35668:case 35672:return p1;case 35669:case 35673:return m1;case 5125:return g1;case 36294:return x1;case 36295:return v1;case 36296:return _1;case 35678:case 36198:case 36298:case 36306:case 35682:return M1;case 35679:case 36299:case 36307:return y1;case 35680:case 36300:case 36308:case 36293:return S1;case 36289:case 36303:case 36311:case 36292:return b1}}function E1(i,t){i.uniform1fv(this.addr,t)}function T1(i,t){const e=ar(t,this.size,2);i.uniform2fv(this.addr,e)}function A1(i,t){const e=ar(t,this.size,3);i.uniform3fv(this.addr,e)}function C1(i,t){const e=ar(t,this.size,4);i.uniform4fv(this.addr,e)}function R1(i,t){const e=ar(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function P1(i,t){const e=ar(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function L1(i,t){const e=ar(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function I1(i,t){i.uniform1iv(this.addr,t)}function D1(i,t){i.uniform2iv(this.addr,t)}function N1(i,t){i.uniform3iv(this.addr,t)}function U1(i,t){i.uniform4iv(this.addr,t)}function F1(i,t){i.uniform1uiv(this.addr,t)}function k1(i,t){i.uniform2uiv(this.addr,t)}function O1(i,t){i.uniform3uiv(this.addr,t)}function z1(i,t){i.uniform4uiv(this.addr,t)}function B1(i,t,e){const n=this.cache,s=t.length,r=go(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=xo(Rf):a=Cf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function G1(i,t,e){const n=this.cache,s=t.length,r=go(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||If,r[a])}function H1(i,t,e){const n=this.cache,s=t.length,r=go(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=xo(Pf):a=Df;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function V1(i,t,e){const n=this.cache,s=t.length,r=go(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Lf,r[a])}function W1(i){switch(i){case 5126:return E1;case 35664:return T1;case 35665:return A1;case 35666:return C1;case 35674:return R1;case 35675:return P1;case 35676:return L1;case 5124:case 35670:return I1;case 35667:case 35671:return D1;case 35668:case 35672:return N1;case 35669:case 35673:return U1;case 5125:return F1;case 36294:return k1;case 36295:return O1;case 36296:return z1;case 35678:case 36198:case 36298:case 36306:case 35682:return B1;case 35679:case 36299:case 36307:return G1;case 35680:case 36300:case 36308:case 36293:return H1;case 36289:case 36303:case 36311:case 36292:return V1}}class X1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=w1(e.type)}}class $1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=W1(e.type)}}class q1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const dl=/(\w+)(\])?(\[|\.)?/g;function kd(i,t){i.seq.push(t),i.map[t.id]=t}function Y1(i,t,e){const n=i.name,s=n.length;for(dl.lastIndex=0;;){const r=dl.exec(n),a=dl.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){kd(e,c===void 0?new X1(o,i,t):new $1(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new q1(o),kd(e,d)),e=d}}}class qa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Y1(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Od(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Z1=37297;let K1=0;function J1(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const zd=new jt;function Q1(i){me._getMatrix(zd,me.workingColorSpace,i);const t=`mat3( ${zd.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case to:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Bd(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+J1(i.getShaderSource(t),o)}else return r}function j1(i,t){const e=Q1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const t_={[Iu]:"Linear",[Du]:"Reinhard",[Nu]:"Cineon",[Uu]:"ACESFilmic",[ku]:"AgX",[Ou]:"Neutral",[Fu]:"Custom"};function e_(i,t){const e=t_[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Fa=new F;function n_(){me.getLuminanceCoefficients(Fa);const i=Fa.x.toFixed(4),t=Fa.y.toFixed(4),e=Fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Er).join(`
`)}function s_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function r_(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Er(i){return i!==""}function Gd(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Hd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const a_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mc(i){return i.replace(a_,o_)}function o_(i,t){const e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Mc(e)}const l_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vd(i){return i.replace(l_,c_)}function c_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const h_={[Ga]:"SHADOWMAP_TYPE_PCF",[br]:"SHADOWMAP_TYPE_VSM"};function d_(i){return h_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const u_={[zr]:"ENVMAP_MODE_REFRACTION"};function f_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":u_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const p_={[Pc]:"ENVMAP_BLENDING_MULTIPLY",[w0]:"ENVMAP_BLENDING_MIX",[E0]:"ENVMAP_BLENDING_ADD"};function m_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":p_[i.combine]||"ENVMAP_BLENDING_NONE"}function g_(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=d_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=f_(e),d=m_(e),u=i_(e),f=s_(r),p=s.createProgram();let v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Er).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Er).join(`
`),m.length>0&&(m+=`
`)):(v=[Wd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Er).join(`
`),m=[Wd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?he.tonemapping_pars_fragment:"",e.toneMapping!==_i?e_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,j1("linearToOutputTexel",e.outputColorSpace),n_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Er).join(`
`)),a=Mc(a),a=Gd(a,e),a=Hd(a,e),o=Mc(o),o=Gd(o,e),o=Hd(o,e),a=Vd(a),o=Vd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=g+v+a,y=g+m+o,_=Od(s,s.VERTEX_SHADER,x),S=Od(s,s.FRAGMENT_SHADER,y);s.attachShader(p,_),s.attachShader(p,S),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(A){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(p)||"",k=s.getShaderInfoLog(_)||"",B=s.getShaderInfoLog(S)||"",L=I.trim(),G=k.trim(),W=B.trim();let z=!0,at=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,_,S);else{const $=Bd(s,_,"vertex"),et=Bd(s,S,"fragment");ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+$+`
`+et)}else L!==""?Zt("WebGLProgram: Program Info Log:",L):(G===""||W==="")&&(at=!1);at&&(A.diagnostics={runnable:z,programLog:L,vertexShader:{log:G,prefix:v},fragmentShader:{log:W,prefix:m}})}s.deleteShader(_),s.deleteShader(S),M=new qa(s,p),b=r_(s,p)}let M;this.getUniforms=function(){return M===void 0&&w(this),M};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,Z1)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=K1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=S,this}let x_=0;class v_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new __(t),e.set(t,n)),n}}class __{constructor(t){this.id=x_++,this.code=t,this.usedTimes=0}}function M_(i){return i===ls||i===Ka||i===Ja}function y_(i,t,e,n,s,r){const a=new tf,o=new v_,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,b,C,A,I,k){const B=A.fog,L=I.geometry,G=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?A.environment:null,W=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,z=t.get(M.envMap||G,W),at=u[M.type];let $=n.precision;M.precision!==null&&($=n.getMaxPrecision(M.precision),$!==M.precision&&Zt("WebGLProgram.getParameters:",M.precision,"not supported, using",$,"instead."));const et=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,rt=et!==void 0?et.length:0;let Rt=0;L.morphAttributes.position!==void 0&&(Rt=1),L.morphAttributes.normal!==void 0&&(Rt=2),L.morphAttributes.color!==void 0&&(Rt=3);let qt,J,pt,wt;if(at){const Et=ei[at];qt=Et.vertexShader,J=Et.fragmentShader}else{qt=M.vertexShader,J=M.fragmentShader;const Et=o.getVertexShaderStage(M),we=o.getFragmentShaderStage(M);o.update(M,Et,we),pt=Et.id,wt=we.id}const Bt=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),Ft=I.isInstancedMesh===!0,Me=I.isBatchedMesh===!0,Ut=!!M.map,re=!!M.matcap,de=!!z,ie=de&&z.isPMREMTexture===!0,se=!!M.aoMap,Pe=!!M.lightMap,Ce=!!M.bumpMap&&M.wireframe===!1,Le=!!M.normalMap,je=!!M.displacementMap,Ne=!!M.emissiveMap,Z=!!M.metalnessMap,lt=!!M.roughnessMap,Lt=M.anisotropy>0,D=M.clearcoat>0,zt=M.diffuseRoughness>0,Vt=M.dispersion>0,le=M.retroreflectivity>0,ut=M.iridescence>0,Kt=M.sheen>0,Pt=M.transmission>0,Jt=Lt&&!!M.anisotropyMap,R=D&&!!M.clearcoatMap,E=D&&!!M.clearcoatNormalMap,H=D&&!!M.clearcoatRoughnessMap,ct=zt&&!!M.diffuseRoughnessMap,it=ut&&!!M.iridescenceMap,gt=ut&&!!M.iridescenceThicknessMap,yt=Kt&&!!M.sheenColorMap,Q=Kt&&!!M.sheenRoughnessMap,tt=!!M.specularMap,vt=!!M.specularColorMap,U=!!M.specularIntensityMap,nt=Pt&&!!M.transmissionMap,K=Pt&&!!M.thicknessMap,_t=!!M.gradientMap,ft=!!M.alphaMap,xt=M.alphaTest>0,Wt=!!M.alphaHash,ce=!!M.extensions;let dt=_i;M.toneMapped&&(Bt===null||Bt.isXRRenderTarget===!0)&&(dt=i.toneMapping);const Xt=ie?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,ae={shaderID:at,shaderType:M.type,shaderName:M.name,vertexShader:qt,fragmentShader:J,defines:M.defines,customVertexShaderID:pt,customFragmentShaderID:wt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:$,batching:Me,batchingColor:Me&&I._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&I.instanceColor!==null,instancingMorph:Ft&&I.morphTexture!==null,outputColorSpace:Bt===null?i.outputColorSpace:Bt.isXRRenderTarget===!0?Bt.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Ut,matcap:re,envMap:de,envMapMode:de&&z.mapping,envMapPMREM:ie,envMapMaxLod:ie?Xt.length-1:null,envMapSize:ie?Xt[0].width:null,aoMap:se,lightMap:Pe,bumpMap:Ce,normalMap:Le,displacementMap:je,emissiveMap:Ne,normalMapObjectSpace:Le&&M.normalMapType===C0,normalMapTangentSpace:Le&&M.normalMapType===Qa,packedNormalMap:Le&&M.normalMapType===Qa&&M_(M.normalMap.format),metalnessMap:Z,roughnessMap:lt,anisotropy:Lt,anisotropyMap:Jt,clearcoat:D,clearcoatMap:R,clearcoatNormalMap:E,clearcoatRoughnessMap:H,diffuseRoughness:zt,diffuseRoughnessMap:ct,dispersion:Vt,retroreflection:le,iridescence:ut,iridescenceMap:it,iridescenceThicknessMap:gt,sheen:Kt,sheenColorMap:yt,sheenRoughnessMap:Q,specularMap:tt,specularColorMap:vt,specularIntensityMap:U,transmission:Pt,transmissionMap:nt,thicknessMap:K,gradientMap:_t,opaque:M.transparent===!1&&M.blending===Ar&&M.alphaToCoverage===!1,alphaMap:ft,alphaTest:xt,alphaHash:Wt,combine:M.combine,mapUv:Ut&&f(M.map.channel),aoMapUv:se&&f(M.aoMap.channel),lightMapUv:Pe&&f(M.lightMap.channel),bumpMapUv:Ce&&f(M.bumpMap.channel),normalMapUv:Le&&f(M.normalMap.channel),displacementMapUv:je&&f(M.displacementMap.channel),emissiveMapUv:Ne&&f(M.emissiveMap.channel),metalnessMapUv:Z&&f(M.metalnessMap.channel),roughnessMapUv:lt&&f(M.roughnessMap.channel),anisotropyMapUv:Jt&&f(M.anisotropyMap.channel),clearcoatMapUv:R&&f(M.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&f(M.diffuseRoughnessMap.channel),iridescenceMapUv:it&&f(M.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&f(M.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&f(M.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(M.sheenRoughnessMap.channel),specularMapUv:tt&&f(M.specularMap.channel),specularColorMapUv:vt&&f(M.specularColorMap.channel),specularIntensityMapUv:U&&f(M.specularIntensityMap.channel),transmissionMapUv:nt&&f(M.transmissionMap.channel),thicknessMapUv:K&&f(M.thicknessMap.channel),alphaMapUv:ft&&f(M.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Le||Lt),vertexNormals:!!L.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(Ut||ft),fog:!!B,useFog:M.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||L.attributes.normal===void 0&&Le===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:mt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:Rt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:k.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:dt,decodeVideoTexture:Ut&&M.map.isVideoTexture===!0&&me.getTransfer(M.map.colorSpace)===Ee,decodeVideoTextureEmissive:Ne&&M.emissiveMap.isVideoTexture===!0&&me.getTransfer(M.emissiveMap.colorSpace)===Ee,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Se,flipSided:M.side===Sn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ce&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&M.extensions.multiDraw===!0||Me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ae.vertexUv1s=l.has(1),ae.vertexUv2s=l.has(2),ae.vertexUv3s=l.has(3),l.clear(),ae}function v(M){const b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(const C in M.defines)b.push(C),b.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(m(b,M),g(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function m(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapPMREM),M.push(b.envMapMaxLod),M.push(b.envMapSize),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.diffuseRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.numSunLights),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numSunLightShadows),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.numLightProbeGrids),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function g(M,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),M.push(a.mask)}function x(M){const b=u[M.type];let C;if(b){const A=ei[b];C=Xm.clone(A.uniforms)}else C=M.uniforms;return C}function y(M,b){let C=h.get(b);return C!==void 0?++C.usedTimes:(C=new g_(i,b,M,s),c.push(C),h.set(b,C)),C}function _(M){if(--M.usedTimes===0){const b=c.indexOf(M);c[b]=c[c.length-1],c.pop(),h.delete(M.cacheKey),M.destroy()}}function S(M){o.remove(M)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:x,acquireProgram:y,releaseProgram:_,releaseShaderCache:S,programs:c,dispose:w}}function S_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function b_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Xd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function $d(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,v,m,g){let x=i[t];return x===void 0?(x={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:g},i[t]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=p,x.materialVariant=a(u),x.groupOrder=v,x.renderOrder=u.renderOrder,x.z=m,x.group=g),t++,x}function l(u,f,p,v,m,g,x){x.reversedDepth===!0&&(m=-m);const y=o(u,f,p,v,m,g);p.transmission>0?n.push(y):p.transparent===!0?s.push(y):e.push(y)}function c(u,f,p,v,m,g){const x=o(u,f,p,v,m,g);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function h(u,f){e.length>1&&e.sort(u||b_),n.length>1&&n.sort(f||Xd),s.length>1&&s.sort(f||Xd)}function d(){for(let u=t,f=i.length;u<f;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function w_(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new $d,i.set(n,[a])):s>=r.length?(a=new $d,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function E_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Ot};break;case"SpotLight":e={position:new F,direction:new F,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function T_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let A_=0;function C_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function R_(i){const t=new E_,e=T_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);const s=new F,r=new ge,a=new ge;function o(c){let h=0,d=0,u=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let f=0,p=0,v=0,m=0,g=0,x=0,y=0,_=0,S=0,w=0,M=0,b=0,C=0,A=0;c.sort(C_);for(let k=0,B=c.length;k<B;k++){const L=c[k],G=L.color,W=L.intensity,z=L.distance;let at=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ls?at=L.shadow.map.texture:at=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=G.r*W,d+=G.g*W,u+=G.b*W;else if(L.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(L.sh.coefficients[$],W);A++}else if(L.isSunLight){const $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const et=L.shadow,rt=e.get(L);rt.shadowIntensity=et.intensity,rt.shadowBias=et.bias,rt.shadowNormalBias=et.normalBias,rt.shadowRadius=et.radius,rt.shadowMapSize.copy(et.mapSize).multiply(et.getFrameExtents()),n.sunShadow[p]=rt,n.sunShadowMap[p]=at;const Rt=et.getViewportCount();for(let qt=0;qt<Rt;qt++)n.sunShadowMatrix[v+qt]=et.getMatrix(qt),n.sunShadowCascade[v+qt]=et._cascadeData[qt];v+=Rt,p++}n.sun[f]=$,f++}else if(L.isDirectionalLight){const $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const et=L.shadow,rt=e.get(L);rt.shadowIntensity=et.intensity,rt.shadowBias=et.bias,rt.shadowNormalBias=et.normalBias,rt.shadowRadius=et.radius,rt.shadowMapSize=et.mapSize,n.directionalShadow[m]=rt,n.directionalShadowMap[m]=at,n.directionalShadowMatrix[m]=L.shadow.matrix,S++}n.directional[m]=$,m++}else if(L.isSpotLight){const $=t.get(L);$.position.setFromMatrixPosition(L.matrixWorld),$.color.copy(G).multiplyScalar(W),$.distance=z,$.coneCos=Math.cos(L.angle),$.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),$.decay=L.decay,n.spot[x]=$;const et=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,et.updateMatrices(L),L.castShadow&&C++),n.spotLightMatrix[x]=et.matrix,L.castShadow){const rt=e.get(L);rt.shadowIntensity=et.intensity,rt.shadowBias=et.bias,rt.shadowNormalBias=et.normalBias,rt.shadowRadius=et.radius,rt.shadowMapSize=et.mapSize,n.spotShadow[x]=rt,n.spotShadowMap[x]=at,M++}x++}else if(L.isRectAreaLight){const $=t.get(L);$.color.copy(G).multiplyScalar(W),$.halfWidth.set(L.width*.5,0,0),$.halfHeight.set(0,L.height*.5,0),n.rectArea[y]=$,y++}else if(L.isPointLight){const $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),$.distance=L.distance,$.decay=L.decay,L.castShadow){const et=L.shadow,rt=e.get(L);rt.shadowIntensity=et.intensity,rt.shadowBias=et.bias,rt.shadowNormalBias=et.normalBias,rt.shadowRadius=et.radius,rt.shadowMapSize=et.mapSize,rt.shadowCameraNear=et.camera.near,rt.shadowCameraFar=et.camera.far,n.pointShadow[g]=rt,n.pointShadowMap[g]=at,n.pointShadowMatrix[g]=L.shadow.matrix,w++}n.point[g]=$,g++}else if(L.isHemisphereLight){const $=t.get(L);$.skyColor.copy(L.color).multiplyScalar(W),$.groundColor.copy(L.groundColor).multiplyScalar(W),n.hemi[_]=$,_++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const I=n.hash;(I.sunLength!==f||I.directionalLength!==m||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==y||I.hemiLength!==_||I.numSunShadows!==p||I.numDirectionalShadows!==S||I.numPointShadows!==w||I.numSpotShadows!==M||I.numSpotMaps!==b||I.numLightProbes!==A)&&(n.sun.length=f,n.directional.length=m,n.spot.length=x,n.rectArea.length=y,n.point.length=g,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+b-C,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=A,I.sunLength=f,I.directionalLength=m,I.pointLength=g,I.spotLength=x,I.rectAreaLength=y,I.hemiLength=_,I.numSunShadows=p,I.numDirectionalShadows=S,I.numPointShadows=w,I.numSpotShadows=M,I.numSpotMaps=b,I.numLightProbes=A,n.version=A_++)}function l(c,h){let d=0,u=0,f=0,p=0,v=0,m=0;const g=h.matrixWorldInverse;for(let x=0,y=c.length;x<y;x++){const _=c[x];if(_.isSunLight){const S=n.sun[d];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(g),d++}else if(_.isDirectionalLight){const S=n.directional[u];S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),u++}else if(_.isSpotLight){const S=n.spot[p];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),p++}else if(_.isRectAreaLight){const S=n.rectArea[v];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),v++}else if(_.isPointLight){const S=n.point[f];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){const S=n.hemi[m];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function qd(i){const t=new R_(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function P_(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new qd(i),t.set(s,[o])):r>=a.length?(o=new qd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const L_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I_=`uniform sampler2D shadow_pass;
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
}`,D_=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],N_=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Yd=new ge,yr=new F,ul=new F;function U_(i,t,e){let n=new Vr;const s=new bt,r=new bt,a=new ke,o=new Zm,l=new Km,c={},h=e.maxTextureSize,d={[Jn]:Sn,[Sn]:Jn,[Se]:Se},u=new hs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:L_,fragmentShader:I_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const p=new be;p.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new N(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ga;let g=this.type;this.render=function(w,M,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===r0&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ga);const C=i.getRenderTarget(),A=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Ws),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const B=g!==this.type;B&&M.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(G=>G.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,G=w.length;L<G;L++){const W=w[L],z=W.shadow;if(z===void 0){Zt("WebGLShadowMap:",W,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const at=z.getFrameExtents();s.multiply(at),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/at.x),s.x=r.x*at.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/at.y),s.y=r.y*at.y,z.mapSize.y=r.y));const $=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=$,z.map===null||B===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===br){if(W.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new ai(s.x,s.y,{format:ls,type:li,minFilter:hn,magFilter:hn,generateMipmaps:!1}),z.map.texture.name=W.name+".shadowMap",z.map.depthTexture=new tr(s.x,s.y,$n),z.map.depthTexture.name=W.name+".shadowMapDepth",z.map.depthTexture.format=Bi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=rn,z.map.depthTexture.magFilter=rn}else W.isPointLight?(z.map=new Yc(s.x),z.map.depthTexture=new lf(s.x,oi)):(z.map=new ai(s.x,s.y),z.map.depthTexture=new tr(s.x,s.y,oi)),z.map.depthTexture.name=W.name+".shadowMap",z.map.depthTexture.format=Bi,this.type===Ga?(z.map.depthTexture.compareFunction=$?qu:$u,z.map.depthTexture.minFilter=hn,z.map.depthTexture.magFilter=hn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=rn,z.map.depthTexture.magFilter=rn);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);const et=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();W.isPointLight!==!0&&z.updateMatrices(W,b);const rt=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let Rt=0;Rt<et;Rt++){const qt=z.getCamera(Rt);if(W.isPointLight){const J=z.camera,pt=z.matrix,wt=W.distance||J.far;wt!==J.far&&(J.far=wt,J.updateProjectionMatrix()),yr.setFromMatrixPosition(W.matrixWorld),J.position.copy(yr),ul.copy(J.position),ul.add(D_[Rt]),J.up.copy(N_[Rt]),J.lookAt(ul),J.updateMatrixWorld(),pt.makeTranslation(-yr.x,-yr.y,-yr.z),Yd.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Yd,J.coordinateSystem,J.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,Rt),i.clear();else{Rt===0&&(i.setRenderTarget(z.map),i.clear());const J=z.getViewport(Rt);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),k.viewport(a)}n=z.getFrustum(Rt),_(M,b,qt,W,rt,this.type)}z.isPointLightShadow!==!0&&this.type===br&&x(z,b),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(C,A,I)};function x(w,M){const b=t.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new ai(s.x,s.y,{format:ls,type:li}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(M,null,b,u,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(M,null,b,f,v,null)}function y(w,M,b,C){let A=null;const I=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)A=I;else if(A=b.isPointLight===!0?l:o,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const k=A.uuid,B=M.uuid;let L=c[k];L===void 0&&(L={},c[k]=L);let G=L[B];G===void 0&&(G=A.clone(),L[B]=G,M.addEventListener("dispose",S)),A=G}if(A.visible=M.visible,A.wireframe=M.wireframe,C===br?A.side=M.shadowSide!==null?M.shadowSide:M.side:A.side=M.shadowSide!==null?M.shadowSide:d[M.side],A.alphaMap=M.alphaMap,A.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,A.map=M.map,A.clipShadows=M.clipShadows,A.clippingPlanes=M.clippingPlanes,A.clipIntersection=M.clipIntersection,A.displacementMap=M.displacementMap,A.displacementScale=M.displacementScale,A.displacementBias=M.displacementBias,A.wireframeLinewidth=M.wireframeLinewidth,A.linewidth=M.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const k=i.properties.get(A);k.light=b}return A}function _(w,M,b,C,A,I){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===br)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);const L=t.update(w),G=w.material;if(Array.isArray(G)){const W=L.groups;for(let z=0,at=W.length;z<at;z++){const $=W[z],et=G[$.materialIndex];if(et&&et.visible){const rt=y(w,et,C,I);w.onBeforeShadow(i,w,M,b,L,rt,$),i.renderBufferDirect(b,null,L,rt,w,$),w.onAfterShadow(i,w,M,b,L,rt,$)}}}else if(G.visible){const W=y(w,G,C,I);w.onBeforeShadow(i,w,M,b,L,W,null),i.renderBufferDirect(b,null,L,W,w,null),w.onAfterShadow(i,w,M,b,L,W,null)}}const B=w.children;for(let L=0,G=B.length;L<G;L++)_(B[L],M,b,C,A,I)}function S(w){w.target.removeEventListener("dispose",S);for(const b in c){const C=c[b],A=w.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function F_(i,t){function e(){let U=!1;const nt=new ke;let K=null;const _t=new ke(0,0,0,0);return{setMask:function(ft){K!==ft&&!U&&(i.colorMask(ft,ft,ft,ft),K=ft)},setLocked:function(ft){U=ft},setClear:function(ft,xt,Wt,ce,dt){dt===!0&&(ft*=ce,xt*=ce,Wt*=ce),nt.set(ft,xt,Wt,ce),_t.equals(nt)===!1&&(i.clearColor(ft,xt,Wt,ce),_t.copy(nt))},reset:function(){U=!1,K=null,_t.set(-1,0,0,0)}}}function n(){let U=!1,nt=!1,K=null,_t=null,ft=null;return{setReversed:function(xt){if(nt!==xt){const Wt=t.get("EXT_clip_control");xt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),nt=xt;const ce=ft;ft=null,this.setClear(ce)}},getReversed:function(){return nt},setTest:function(xt){xt?mt(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(xt){K!==xt&&!U&&(i.depthMask(xt),K=xt)},setFunc:function(xt){if(nt&&(xt=O0[xt]),_t!==xt){switch(xt){case Pl:i.depthFunc(i.NEVER);break;case Ll:i.depthFunc(i.ALWAYS);break;case Il:i.depthFunc(i.LESS);break;case Or:i.depthFunc(i.LEQUAL);break;case Dl:i.depthFunc(i.EQUAL);break;case Nl:i.depthFunc(i.GEQUAL);break;case Ul:i.depthFunc(i.GREATER);break;case Fl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=xt}},setLocked:function(xt){U=xt},setClear:function(xt){ft!==xt&&(ft=xt,nt&&(xt=1-xt),i.clearDepth(xt))},reset:function(){U=!1,K=null,_t=null,ft=null,nt=!1}}}function s(){let U=!1,nt=null,K=null,_t=null,ft=null,xt=null,Wt=null,ce=null,dt=null;return{setTest:function(Xt){U||(Xt?mt(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(Xt){nt!==Xt&&!U&&(i.stencilMask(Xt),nt=Xt)},setFunc:function(Xt,ae,Et){(K!==Xt||_t!==ae||ft!==Et)&&(i.stencilFunc(Xt,ae,Et),K=Xt,_t=ae,ft=Et)},setOp:function(Xt,ae,Et){(xt!==Xt||Wt!==ae||ce!==Et)&&(i.stencilOp(Xt,ae,Et),xt=Xt,Wt=ae,ce=Et)},setLocked:function(Xt){U=Xt},setClear:function(Xt){dt!==Xt&&(i.clearStencil(Xt),dt=Xt)},reset:function(){U=!1,nt=null,K=null,_t=null,ft=null,xt=null,Wt=null,ce=null,dt=null}}}const r=new e,a=new n,o=new s;let l={};const c=new WeakMap;let h={},d={},u={},f=new WeakMap,p=[],v=null,m=!1,g=null,x=null,y=null,_=null,S=null,w=null,M=null,b=new Ot(0,0,0),C=0,A=!1,I=null,k=null,B=null,L=null,G=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,at=0;const $=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec($)[1]),z=at>=1):$.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),z=at>=2);let et=null,rt={};const Rt=i.getParameter(i.SCISSOR_BOX),qt=i.getParameter(i.VIEWPORT),J=new ke().fromArray(Rt),pt=new ke().fromArray(qt);function wt(U,nt,K,_t){const ft=new Uint8Array(4),xt=i.createTexture();i.bindTexture(U,xt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<K;Wt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(nt+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return xt}const Bt={};Bt[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Bt[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Bt[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Bt[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(i.DEPTH_TEST),a.setFunc(Or),Ce(!1),Le(Uh),mt(i.CULL_FACE),se(Ws);function mt(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Ft(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Me(U,nt){return u[U]!==nt?(i.bindFramebuffer(U,nt),u[U]=nt,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=nt),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=nt),!0):!1}function Ut(U,nt){let K=p,_t=!1;if(U){K=f.get(nt),K===void 0&&(K=[],f.set(nt,K));const ft=U.textures;if(K.length!==ft.length||K[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,Wt=ft.length;xt<Wt;xt++)K[xt]=i.COLOR_ATTACHMENT0+xt;K.length=ft.length,_t=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,_t=!0);_t&&i.drawBuffers(K)}function re(U){return v!==U?(i.useProgram(U),v=U,!0):!1}const de={[Gs]:i.FUNC_ADD,[o0]:i.FUNC_SUBTRACT,[l0]:i.FUNC_REVERSE_SUBTRACT};de[c0]=i.MIN,de[h0]=i.MAX;const ie={[d0]:i.ZERO,[u0]:i.ONE,[f0]:i.SRC_COLOR,[Pu]:i.SRC_ALPHA,[_0]:i.SRC_ALPHA_SATURATE,[x0]:i.DST_COLOR,[m0]:i.DST_ALPHA,[p0]:i.ONE_MINUS_SRC_COLOR,[Lu]:i.ONE_MINUS_SRC_ALPHA,[v0]:i.ONE_MINUS_DST_COLOR,[g0]:i.ONE_MINUS_DST_ALPHA,[M0]:i.CONSTANT_COLOR,[y0]:i.ONE_MINUS_CONSTANT_COLOR,[S0]:i.CONSTANT_ALPHA,[b0]:i.ONE_MINUS_CONSTANT_ALPHA};function se(U,nt,K,_t,ft,xt,Wt,ce,dt,Xt){if(U===Ws){m===!0&&(Ft(i.BLEND),m=!1);return}if(m===!1&&(mt(i.BLEND),m=!0),U!==a0){if(U!==g||Xt!==A){if((x!==Gs||S!==Gs)&&(i.blendEquation(i.FUNC_ADD),x=Gs,S=Gs),Xt)switch(U){case Ar:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qt:i.blendFunc(i.ONE,i.ONE);break;case Fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ve("WebGLState: Invalid blending: ",U);break}else switch(U){case Ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qt:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fh:ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kh:ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ve("WebGLState: Invalid blending: ",U);break}y=null,_=null,w=null,M=null,b.set(0,0,0),C=0,g=U,A=Xt}return}ft=ft||nt,xt=xt||K,Wt=Wt||_t,(nt!==x||ft!==S)&&(i.blendEquationSeparate(de[nt],de[ft]),x=nt,S=ft),(K!==y||_t!==_||xt!==w||Wt!==M)&&(i.blendFuncSeparate(ie[K],ie[_t],ie[xt],ie[Wt]),y=K,_=_t,w=xt,M=Wt),(ce.equals(b)===!1||dt!==C)&&(i.blendColor(ce.r,ce.g,ce.b,dt),b.copy(ce),C=dt),g=U,A=!1}function Pe(U,nt){U.side===Se?Ft(i.CULL_FACE):mt(i.CULL_FACE);let K=U.side===Sn;nt&&(K=!K),Ce(K),U.blending===Ar&&U.transparent===!1?se(Ws):se(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const _t=U.stencilWrite;o.setTest(_t),_t&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ne(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(U){I!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),I=U)}function Le(U){U!==i0?(mt(i.CULL_FACE),U!==k&&(U===Uh?i.cullFace(i.BACK):U===s0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),k=U}function je(U){U!==B&&(z&&i.lineWidth(U),B=U)}function Ne(U,nt,K){U?(mt(i.POLYGON_OFFSET_FILL),(L!==nt||G!==K)&&(L=nt,G=K,a.getReversed()&&(nt=-nt,K=-K),i.polygonOffset(nt,K))):Ft(i.POLYGON_OFFSET_FILL)}function Z(U){U?mt(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function lt(U){U===void 0&&(U=i.TEXTURE0+W-1),et!==U&&(i.activeTexture(U),et=U)}function Lt(U,nt,K){K===void 0&&(et===null?K=i.TEXTURE0+W-1:K=et);let _t=rt[K];_t===void 0&&(_t={type:void 0,texture:void 0},rt[K]=_t),(_t.type!==U||_t.texture!==nt)&&(et!==K&&(i.activeTexture(K),et=K),i.bindTexture(U,nt||Bt[U]),_t.type=U,_t.texture=nt)}function D(){const U=rt[et];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function zt(){try{i.compressedTexImage2D(...arguments)}catch(U){ve("WebGLState:",U)}}function Vt(){try{i.compressedTexImage3D(...arguments)}catch(U){ve("WebGLState:",U)}}function le(){try{i.texSubImage2D(...arguments)}catch(U){ve("WebGLState:",U)}}function ut(){try{i.texSubImage3D(...arguments)}catch(U){ve("WebGLState:",U)}}function Kt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){ve("WebGLState:",U)}}function Pt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){ve("WebGLState:",U)}}function Jt(){try{i.texStorage2D(...arguments)}catch(U){ve("WebGLState:",U)}}function R(){try{i.texStorage3D(...arguments)}catch(U){ve("WebGLState:",U)}}function E(){try{i.texImage2D(...arguments)}catch(U){ve("WebGLState:",U)}}function H(){try{i.texImage3D(...arguments)}catch(U){ve("WebGLState:",U)}}function ct(U){return d[U]!==void 0?d[U]:i.getParameter(U)}function it(U,nt){d[U]!==nt&&(i.pixelStorei(U,nt),d[U]=nt)}function gt(U){J.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),J.copy(U))}function yt(U){pt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),pt.copy(U))}function Q(U,nt){let K=c.get(nt);K===void 0&&(K=new WeakMap,c.set(nt,K));let _t=K.get(U);_t===void 0&&(_t=i.getUniformBlockIndex(nt,U.name),i.uniformBlockBinding(nt,_t,_t),K.set(U,_t))}function tt(U,nt,K){const ft=c.get(nt).get(U);l[ft]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,ft,K),l[ft]=K)}function vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},et=null,rt={},u={},l={},f=new WeakMap,p=[],v=null,m=!1,g=null,x=null,y=null,_=null,S=null,w=null,M=null,b=new Ot(0,0,0),C=0,A=!1,I=null,k=null,B=null,L=null,G=null,J.set(0,0,i.canvas.width,i.canvas.height),pt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:Ft,bindFramebuffer:Me,drawBuffers:Ut,useProgram:re,setBlending:se,setMaterial:Pe,setFlipSided:Ce,setCullFace:Le,setLineWidth:je,setPolygonOffset:Ne,setScissorTest:Z,activeTexture:lt,bindTexture:Lt,unbindTexture:D,compressedTexImage2D:zt,compressedTexImage3D:Vt,texImage2D:E,texImage3D:H,pixelStorei:it,getParameter:ct,updateUBOMapping:Q,uniformBlockBinding:tt,texStorage2D:Jt,texStorage3D:R,texSubImage2D:le,texSubImage3D:ut,compressedTexSubImage2D:Kt,compressedTexSubImage3D:Pt,scissor:gt,viewport:yt,reset:vt}}function k_(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,h=new WeakMap,d=new Set;let u;const f=new WeakMap,p=new Set,v=new FinalizationRegistry(R=>p.delete(R));let m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,E){return m?new OffscreenCanvas(R,E):eo("canvas")}function x(R,E,H){let ct=1;const it=Jt(R);if((it.width>H||it.height>H)&&(ct=H/Math.max(it.width,it.height)),ct<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){const gt=Math.floor(ct*it.width),yt=Math.floor(ct*it.height);u===void 0&&(u=g(gt,yt));const Q=E?g(gt,yt):u;return Q.width=gt,Q.height=yt,Q.getContext("2d").drawImage(R,0,0,gt,yt),Zt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+gt+"x"+yt+")."),Q}else return"data"in R&&Zt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),R;return R}function y(R){return R.generateMipmaps}function _(R){i.generateMipmap(R)}function S(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(R,E,H,ct,it,gt=!1){if(R!==null){if(i[R]!==void 0)return i[R];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let yt;ct&&(yt=t.get("EXT_texture_norm16"),yt||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=E;if(E===i.RED&&(H===i.FLOAT&&(Q=i.R32F),H===i.HALF_FLOAT&&(Q=i.R16F),H===i.UNSIGNED_BYTE&&(Q=i.R8),H===i.UNSIGNED_SHORT&&yt&&(Q=yt.R16_EXT),H===i.SHORT&&yt&&(Q=yt.R16_SNORM_EXT)),E===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.R8UI),H===i.UNSIGNED_SHORT&&(Q=i.R16UI),H===i.UNSIGNED_INT&&(Q=i.R32UI),H===i.BYTE&&(Q=i.R8I),H===i.SHORT&&(Q=i.R16I),H===i.INT&&(Q=i.R32I)),E===i.RG&&(H===i.FLOAT&&(Q=i.RG32F),H===i.HALF_FLOAT&&(Q=i.RG16F),H===i.UNSIGNED_BYTE&&(Q=i.RG8),H===i.UNSIGNED_SHORT&&yt&&(Q=yt.RG16_EXT),H===i.SHORT&&yt&&(Q=yt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RG8UI),H===i.UNSIGNED_SHORT&&(Q=i.RG16UI),H===i.UNSIGNED_INT&&(Q=i.RG32UI),H===i.BYTE&&(Q=i.RG8I),H===i.SHORT&&(Q=i.RG16I),H===i.INT&&(Q=i.RG32I)),E===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),H===i.UNSIGNED_INT&&(Q=i.RGB32UI),H===i.BYTE&&(Q=i.RGB8I),H===i.SHORT&&(Q=i.RGB16I),H===i.INT&&(Q=i.RGB32I)),E===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),H===i.UNSIGNED_INT&&(Q=i.RGBA32UI),H===i.BYTE&&(Q=i.RGBA8I),H===i.SHORT&&(Q=i.RGBA16I),H===i.INT&&(Q=i.RGBA32I)),E===i.RGB&&(H===i.UNSIGNED_SHORT&&yt&&(Q=yt.RGB16_EXT),H===i.SHORT&&yt&&(Q=yt.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),E===i.RGBA){const tt=gt?to:me.getTransfer(it);H===i.FLOAT&&(Q=i.RGBA32F),H===i.HALF_FLOAT&&(Q=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Q=tt===Ee?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&yt&&(Q=yt.RGBA16_EXT),H===i.SHORT&&yt&&(Q=yt.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function M(R,E){let H;return R?E===null||E===oi||E===js?H=i.DEPTH24_STENCIL8:E===$n?H=i.DEPTH32F_STENCIL8:E===Gr&&(H=i.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===oi||E===js?H=i.DEPTH_COMPONENT24:E===$n?H=i.DEPTH_COMPONENT32F:E===Gr&&(H=i.DEPTH_COMPONENT16),H}function b(R,E){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==rn&&R.minFilter!==hn?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function C(R){const E=new WeakRef(R);n.get(R).__ref=E,p.add(E),v.register(R,E,E)}function A(R){const E=n.get(R).__ref;E!==void 0&&(p.delete(E),v.unregister(E))}function I(R){B(R.target)}function k(R){L(R.target)}function B(R){R.removeEventListener("dispose",I),A(R),W(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function L(R){R.removeEventListener("dispose",k),A(R),at(R)}function G(){for(const R of p){const E=R.deref();E!==void 0&&(E.isRenderTarget===!0?L(E):B(E))}p.clear(),d.clear()}function W(R){const E=n.get(R);if(E.__webglInit===void 0)return;const H=R.source,ct=f.get(H);if(ct){const it=ct[E.__cacheKey];it.usedTimes--,it.usedTimes===0&&z(R),Object.keys(ct).length===0&&f.delete(H)}n.remove(R)}function z(R){const E=n.get(R);i.deleteTexture(E.__webglTexture);const H=R.source,ct=f.get(H);delete ct[E.__cacheKey],a.memory.textures--}function at(R){const E=n.get(R);E.__depthDisposeCallback&&E.__depthDisposeCallback();const H=R.depthTexture;if(H&&H.renderTarget===R&&B(H),R.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(E.__webglFramebuffer[it]))for(let gt=0;gt<E.__webglFramebuffer[it].length;gt++)i.deleteFramebuffer(E.__webglFramebuffer[it][gt]);else i.deleteFramebuffer(E.__webglFramebuffer[it]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[it])}else{if(Array.isArray(E.__webglFramebuffer))for(let it=0;it<E.__webglFramebuffer.length;it++)i.deleteFramebuffer(E.__webglFramebuffer[it]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let it=0;it<E.__webglColorRenderbuffer.length;it++)E.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[it]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const ct=R.textures;for(let it=0,gt=ct.length;it<gt;it++){const yt=n.get(ct[it]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),a.memory.textures--),n.remove(ct[it])}n.remove(R)}let $=0;function et(){$=0}function rt(){return $}function Rt(R){$=R}function qt(){const R=$;return R>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,R}function J(R){const E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.mipmapsAutoUpdate),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function pt(R,E){const H=n.get(R);if(R.isVideoTexture&&Kt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){const ct=R.image;if(ct===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{Pe(H,R,E);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+E)}function wt(R,E){const H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){Pe(H,R,E);return}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+E)}function Bt(R,E){const H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){Pe(H,R,E);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+E)}function mt(R,E){const H=n.get(R);if(R.version>0&&H.__version!==R.version){Ce(H,R,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+E)}const Ft={[Br]:i.REPEAT,[Ln]:i.CLAMP_TO_EDGE,[kl]:i.MIRRORED_REPEAT},Me={[rn]:i.NEAREST,[T0]:i.NEAREST_MIPMAP_NEAREST,[ra]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[Uo]:i.LINEAR_MIPMAP_NEAREST,[si]:i.LINEAR_MIPMAP_LINEAR},Ut={[P0]:i.NEVER,[Yu]:i.ALWAYS,[L0]:i.LESS,[$u]:i.LEQUAL,[I0]:i.EQUAL,[qu]:i.GEQUAL,[D0]:i.GREATER,[N0]:i.NOTEQUAL};function re(R,E){if(E.type===$n&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===hn||E.magFilter===Uo||E.magFilter===ra||E.magFilter===si||E.minFilter===hn||E.minFilter===Uo||E.minFilter===ra||E.minFilter===si)&&Zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Ft[E.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Ft[E.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Ft[E.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Me[E.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Me[E.minFilter]),E.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ut[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===rn||E.minFilter!==ra&&E.minFilter!==si||E.type===$n&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function de(R,E){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",I),C(E));const ct=E.source;let it=f.get(ct);it===void 0&&(it={},f.set(ct,it));const gt=J(E);if(gt!==R.__cacheKey){it[gt]===void 0&&(it[gt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),it[gt].usedTimes++;const yt=it[R.__cacheKey];yt!==void 0&&(it[R.__cacheKey].usedTimes--,yt.usedTimes===0&&z(E)),R.__cacheKey=gt,R.__webglTexture=it[gt].texture}return H}function ie(R,E,H){return Math.floor(Math.floor(R/H)/E)}function se(R,E,H,ct){const gt=R.updateRanges;if(gt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,H,ct,E.data);else{gt.sort((U,nt)=>U.start-nt.start);let yt=0;for(let U=1;U<gt.length;U++){const nt=gt[yt],K=gt[U],_t=nt.start+nt.count,ft=ie(K.start,E.width,4),xt=ie(nt.start,E.width,4);K.start<=_t+1&&ft===xt&&ie(K.start+K.count-1,E.width,4)===ft?nt.count=Math.max(nt.count,K.start+K.count-nt.start):(++yt,gt[yt]=K)}gt.length=yt+1;const Q=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let U=0,nt=gt.length;U<nt;U++){const K=gt[U],_t=Math.floor(K.start/4),ft=Math.ceil(K.count/4),xt=_t%E.width,Wt=Math.floor(_t/E.width),ce=ft,dt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Wt),e.texSubImage2D(i.TEXTURE_2D,0,xt,Wt,ce,dt,H,ct,E.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function Pe(R,E,H){let ct=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ct=i.TEXTURE_3D);const it=de(R,E),gt=E.source;e.bindTexture(ct,R.__webglTexture,i.TEXTURE0+H);const yt=n.get(gt);if(gt.version!==yt.__version||it===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap!="undefined"&&E.image instanceof ImageBitmap)===!1){const dt=me.getPrimaries(me.workingColorSpace),Xt=E.colorSpace===ii?null:me.getPrimaries(E.colorSpace),ae=E.colorSpace===ii||dt===Xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let tt=x(E.image,!1,s.maxTextureSize);tt=Pt(E,tt);const vt=r.convert(E.format,E.colorSpace),U=r.convert(E.type);let nt=w(E.internalFormat,vt,U,E.normalized,E.colorSpace,E.isVideoTexture);re(ct,E);let K;const _t=E.mipmaps,ft=E.isVideoTexture!==!0,xt=yt.__version===void 0||it===!0,Wt=gt.dataReady,ce=b(E,tt);if(E.isDepthTexture)nt=M(E.format===Fi,E.type),xt&&(ft?e.texStorage2D(i.TEXTURE_2D,1,nt,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,nt,tt.width,tt.height,0,vt,U,null));else if(E.isDataTexture)if(_t.length>0){ft&&xt&&e.texStorage2D(i.TEXTURE_2D,ce,nt,_t[0].width,_t[0].height);for(let dt=0,Xt=_t.length;dt<Xt;dt++)K=_t[dt],ft?Wt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,K.width,K.height,vt,U,K.data):e.texImage2D(i.TEXTURE_2D,dt,nt,K.width,K.height,0,vt,U,K.data);E.generateMipmaps=!1}else ft?(xt&&e.texStorage2D(i.TEXTURE_2D,ce,nt,tt.width,tt.height),Wt&&se(E,tt,vt,U)):e.texImage2D(i.TEXTURE_2D,0,nt,tt.width,tt.height,0,vt,U,tt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ft&&xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ce,nt,_t[0].width,_t[0].height,tt.depth);for(let dt=0,Xt=_t.length;dt<Xt;dt++)if(K=_t[dt],E.format!==qn)if(vt!==null)if(ft){if(Wt)if(E.layerUpdates.size>0){const ae=Ad(K.width,K.height,E.format,E.type);for(const Et of E.layerUpdates){const we=K.data.subarray(Et*ae/K.data.BYTES_PER_ELEMENT,(Et+1)*ae/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,Et,K.width,K.height,1,vt,we)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,K.width,K.height,tt.depth,vt,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,nt,K.width,K.height,tt.depth,0,K.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?Wt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,K.width,K.height,tt.depth,vt,U,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,nt,K.width,K.height,tt.depth,0,vt,U,K.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ft&&xt&&e.texStorage2D(i.TEXTURE_2D,ce,nt,_t[0].width,_t[0].height);for(let dt=0,Xt=_t.length;dt<Xt;dt++)K=_t[dt],E.format!==qn?vt!==null?ft?Wt&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,K.width,K.height,vt,K.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,nt,K.width,K.height,0,K.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?Wt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,K.width,K.height,vt,U,K.data):e.texImage2D(i.TEXTURE_2D,dt,nt,K.width,K.height,0,vt,U,K.data)}else if(E.isDataArrayTexture)if(ft){if(xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ce,nt,tt.width,tt.height,tt.depth),Wt)if(E.layerUpdates.size>0){const dt=Ad(tt.width,tt.height,E.format,E.type);for(const Xt of E.layerUpdates){const ae=tt.data.subarray(Xt*dt/tt.data.BYTES_PER_ELEMENT,(Xt+1)*dt/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xt,tt.width,tt.height,1,vt,U,ae)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,vt,U,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,nt,tt.width,tt.height,tt.depth,0,vt,U,tt.data);else if(E.isData3DTexture)ft?(xt&&e.texStorage3D(i.TEXTURE_3D,ce,nt,tt.width,tt.height,tt.depth),Wt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,vt,U,tt.data)):e.texImage3D(i.TEXTURE_3D,0,nt,tt.width,tt.height,tt.depth,0,vt,U,tt.data);else if(E.isFramebufferTexture){if(xt)if(ft)e.texStorage2D(i.TEXTURE_2D,ce,nt,tt.width,tt.height);else{let dt=tt.width,Xt=tt.height;for(let ae=0;ae<ce;ae++)e.texImage2D(i.TEXTURE_2D,ae,nt,dt,Xt,0,vt,U,null),dt>>=1,Xt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){const dt=i.canvas;if(dt.hasAttribute("layoutsubtree")||dt.setAttribute("layoutsubtree","true"),tt.parentNode!==dt){dt.appendChild(tt),d.add(E),dt.onpaint=Xt=>{const ae=Xt.changedElements;for(const Et of d)ae.includes(Et.image)&&(Et.needsUpdate=!0)},dt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,tt);else{const ae=i.RGBA,Et=i.RGBA,we=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ae,Et,we,tt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_t.length>0){if(ft&&xt){const dt=Jt(_t[0]);e.texStorage2D(i.TEXTURE_2D,ce,nt,dt.width,dt.height)}for(let dt=0,Xt=_t.length;dt<Xt;dt++)K=_t[dt],ft?Wt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,vt,U,K):e.texImage2D(i.TEXTURE_2D,dt,nt,vt,U,K);E.generateMipmaps=!1}else if(ft){if(xt){const dt=Jt(tt);e.texStorage2D(i.TEXTURE_2D,ce,nt,dt.width,dt.height)}Wt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,U,tt)}else e.texImage2D(i.TEXTURE_2D,0,nt,vt,U,tt);y(E)&&E.mipmapsAutoUpdate===!0&&_(ct),yt.__version=gt.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Ce(R,E,H){if(E.image.length!==6)return;const ct=de(R,E),it=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+H);const gt=n.get(it);if(it.version!==gt.__version||ct===!0){e.activeTexture(i.TEXTURE0+H);const yt=me.getPrimaries(me.workingColorSpace),Q=E.colorSpace===ii?null:me.getPrimaries(E.colorSpace),tt=E.colorSpace===ii||yt===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);const vt=E.isCompressedTexture||E.image[0].isCompressedTexture,U=E.image[0]&&E.image[0].isDataTexture,nt=[];for(let Et=0;Et<6;Et++)!vt&&!U?nt[Et]=x(E.image[Et],!0,s.maxCubemapSize):nt[Et]=U?E.image[Et].image:E.image[Et],nt[Et]=Pt(E,nt[Et]);const K=nt[0],_t=r.convert(E.format,E.colorSpace),ft=r.convert(E.type);let xt=w(E.internalFormat,_t,ft,E.normalized,E.colorSpace);const Wt=E.isVideoTexture!==!0,ce=gt.__version===void 0||ct===!0,dt=it.dataReady;let Xt=b(E,K);re(i.TEXTURE_CUBE_MAP,E);let ae;if(E.isDepthTexture){if(xt=M(E.format===Fi,E.type),ce)if(Wt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,xt,K.width,K.height);else for(let Et=0;Et<6;Et++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,xt,K.width,K.height,0,_t,ft,null)}else if(vt){Wt&&ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,xt,K.width,K.height);for(let Et=0;Et<6;Et++){ae=nt[Et].mipmaps;for(let we=0;we<ae.length;we++){const Ye=ae[we];E.format!==qn?_t!==null?Wt?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,we,0,0,Ye.width,Ye.height,_t,Ye.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,we,xt,Ye.width,Ye.height,0,Ye.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,we,0,0,Ye.width,Ye.height,_t,ft,Ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,we,xt,Ye.width,Ye.height,0,_t,ft,Ye.data)}}}else{if(ae=E.mipmaps,Wt&&ce){ae.length>0&&Xt++;const Et=Jt(nt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,xt,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(U){Wt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,nt[Et].width,nt[Et].height,_t,ft,nt[Et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,xt,nt[Et].width,nt[Et].height,0,_t,ft,nt[Et].data);for(let we=0;we<ae.length;we++){const wi=ae[we].image[Et].image;Wt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,we+1,0,0,wi.width,wi.height,_t,ft,wi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,we+1,xt,wi.width,wi.height,0,_t,ft,wi.data)}}else{Wt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,_t,ft,nt[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,xt,_t,ft,nt[Et]);for(let we=0;we<ae.length;we++){const Ye=ae[we];Wt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,we+1,0,0,_t,ft,Ye.image[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,we+1,xt,_t,ft,Ye.image[Et])}}}y(E)&&E.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),gt.__version=it.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Le(R,E,H,ct,it,gt){const yt=r.convert(H.format,H.colorSpace),Q=r.convert(H.type),tt=w(H.internalFormat,yt,Q,H.normalized,H.colorSpace),vt=n.get(E),U=n.get(H);if(U.__renderTarget=E,!vt.__hasExternalTextures){const nt=Math.max(1,E.width>>gt),K=Math.max(1,E.height>>gt);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,gt,tt,nt,K,E.depth,0,yt,Q,null):e.texImage2D(it,gt,tt,nt,K,0,yt,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),ut(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,it,U.__webglTexture,0,le(E)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,it,U.__webglTexture,gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function je(R,E,H){if(i.bindRenderbuffer(i.RENDERBUFFER,R),E.depthBuffer){const ct=E.depthTexture,it=ct&&ct.isDepthTexture?ct.type:null,gt=M(E.stencilBuffer,it),yt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ut(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(E),gt,E.width,E.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(E),gt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,gt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,R)}else{const ct=E.textures;for(let it=0;it<ct.length;it++){const gt=ct[it],yt=r.convert(gt.format,gt.colorSpace),Q=r.convert(gt.type),tt=w(gt.internalFormat,yt,Q,gt.normalized,gt.colorSpace);ut(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(E),tt,E.width,E.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(E),tt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,tt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ne(R,E,H){const ct=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const it=n.get(E.depthTexture);it.__renderTarget=E;const gt=ct?E.depthTexture.image[0]:E.depthTexture.image;(!it.__webglTexture||gt.width!==E.width||gt.height!==E.height)&&(gt.width=E.width,gt.height=E.height,E.depthTexture.needsUpdate=!0),ct?mt(E.depthTexture,0):pt(E.depthTexture,0);const yt=it.__webglTexture,Q=le(E),tt=ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,vt=E.depthTexture.format===Fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Bi)ut(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,tt,yt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,vt,tt,yt,0);else if(E.depthTexture.format===Fi)ut(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,tt,yt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,vt,tt,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Z(R){const E=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){const ct=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ct){const it=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ct.removeEventListener("dispose",it)};ct.addEventListener("dispose",it),E.__depthDisposeCallback=it}E.__boundDepthTexture=ct}if(R.depthTexture&&!E.__autoAllocateDepthBuffer)if(H)for(let ct=0;ct<6;ct++)Ne(E.__webglFramebuffer[ct],R,ct);else R.texture.mipmaps.length>0?Ne(E.__webglFramebuffer[0],R,0):Ne(E.__webglFramebuffer,R,0);else if(H){E.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ct]),E.__webglDepthbuffer[ct]===void 0)E.__webglDepthbuffer[ct]=i.createRenderbuffer(),je(E.__webglDepthbuffer[ct],R,!1);else{const it=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=E.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,gt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),je(E.__webglDepthbuffer,R,!1);else{const it=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(R,E,H){const ct=n.get(R);E!==void 0&&Le(ct.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Z(R)}function Lt(R){const E=R.texture,H=n.get(R),ct=n.get(E);R.addEventListener("dispose",k),C(R);const it=R.textures,gt=R.isWebGLCubeRenderTarget===!0,yt=it.length>1;if(yt||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=E.version,a.memory.textures++),gt){H.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0){H.__webglFramebuffer[Q]=[];for(let tt=0;tt<E.mipmaps.length;tt++)H.__webglFramebuffer[Q][tt]=i.createFramebuffer()}else H.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(E.mipmaps.length>0){H.__webglFramebuffer=[];for(let Q=0;Q<E.mipmaps.length;Q++)H.__webglFramebuffer[Q]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(yt)for(let Q=0,tt=it.length;Q<tt;Q++){const vt=n.get(it[Q]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&ut(R)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Q=0;Q<it.length;Q++){const tt=it[Q];H.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[Q]);const vt=r.convert(tt.format,tt.colorSpace),U=r.convert(tt.type),nt=w(tt.internalFormat,vt,U,tt.normalized,tt.colorSpace,R.isXRRenderTarget===!0),K=le(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,nt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,H.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),je(H.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(gt){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),re(i.TEXTURE_CUBE_MAP,E);for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0)for(let tt=0;tt<E.mipmaps.length;tt++)Le(H.__webglFramebuffer[Q][tt],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,tt);else Le(H.__webglFramebuffer[Q],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);y(E)?_(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let Q=0,tt=it.length;Q<tt;Q++){const vt=it[Q],U=n.get(vt);let nt=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(nt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,U.__webglTexture),re(nt,vt),Le(H.__webglFramebuffer,R,vt,i.COLOR_ATTACHMENT0+Q,nt,0),y(vt)&&_(nt)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,ct.__webglTexture),re(Q,E),E.mipmaps.length>0)for(let tt=0;tt<E.mipmaps.length;tt++)Le(H.__webglFramebuffer[tt],R,E,i.COLOR_ATTACHMENT0,Q,tt);else Le(H.__webglFramebuffer,R,E,i.COLOR_ATTACHMENT0,Q,0);y(E)?_(Q):E.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Z(R)}function D(R){const E=R.textures;for(let H=0,ct=E.length;H<ct;H++){const it=E[H];if(y(it)&&it.mipmapsAutoUpdate===!0){const gt=S(R),yt=n.get(it).__webglTexture;e.bindTexture(gt,yt),_(gt),e.unbindTexture()}}}const zt=[];function Vt(R){if(R.samples>0){if(ut(R)===!1){const E=R.textures,H=R.width,ct=R.height;let it=i.COLOR_BUFFER_BIT;const gt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(R),Q=E.length>1;if(Q)for(let vt=0;vt<E.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let vt=0;vt<E.length;vt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[vt]);const U=n.get(E[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,H,ct,0,0,H,ct,it,i.NEAREST),l===!0&&(zt.length=0,zt.push(i.COLOR_ATTACHMENT0+vt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&zt.push(gt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,zt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let vt=0;vt<E.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,yt.__webglColorRenderbuffer[vt]);const U=n.get(E[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,U,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const E=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function le(R){return Math.min(s.maxSamples,R.samples)}function ut(R){const E=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Kt(R){const E=a.render.frame;h.get(R)!==E&&(h.set(R,E),R.update())}function Pt(R,E){const H=R.colorSpace,ct=R.format,it=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==ja&&H!==ii&&(me.getTransfer(H)===Ee?(ct!==qn||it!==Cn)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ve("WebGLTextures: Unsupported texture color space:",H)),E}function Jt(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=qt,this.resetTextureUnits=et,this.getTextureUnits=rt,this.setTextureUnits=Rt,this.setTexture2D=pt,this.setTexture2DArray=wt,this.setTexture3D=Bt,this.setTextureCube=mt,this.rebindTextures=lt,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=Z,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=ut,this.dispose=G}function O_(i,t){function e(n,s=ii){let r;const a=me.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===Ic)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bu)return i.BYTE;if(n===Gu)return i.SHORT;if(n===Gr)return i.UNSIGNED_SHORT;if(n===Lc)return i.INT;if(n===oi)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===li)return i.HALF_FLOAT;if(n===Wu)return i.ALPHA;if(n===Xu)return i.RGB;if(n===qn)return i.RGBA;if(n===Bi)return i.DEPTH_COMPONENT;if(n===Fi)return i.DEPTH_STENCIL;if(n===Nc)return i.RED;if(n===Uc)return i.RED_INTEGER;if(n===ls)return i.RG;if(n===Fc)return i.RG_INTEGER;if(n===kc)return i.RGBA_INTEGER;if(n===Ha||n===Va||n===Wa||n===Xa)if(a===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ol||n===zl||n===Bl||n===Gl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Hl||n===Vl||n===Wl||n===Xl||n===$l||n===Ka||n===ql)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Hl||n===Vl)return a===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xl)return r.COMPRESSED_R11_EAC;if(n===$l)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ka)return r.COMPRESSED_RG11_EAC;if(n===ql)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yl||n===Zl||n===Kl||n===Jl||n===Ql||n===jl||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Kl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ql)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ec)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ic)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ac)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lc||n===cc||n===hc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===lc)return a===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dc||n===uc||n===Ja||n===fc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===dc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const z_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B_=`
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

}`;class G_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new cf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new hs({vertexShader:z_,fragmentShader:B_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new N(new un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class H_ extends us{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null;const v=typeof XRWebGLBinding!="undefined",m=new G_,g={},x=e.getContextAttributes();let y=null,_=null;const S=[],w=[],M=new bt;let b=null,C=null;const A=new Gn;A.viewport=new ke;const I=new Gn;I.viewport=new ke;const k=[A,I],B=new tg;let L=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let pt=S[J];return pt===void 0&&(pt=new Wo,S[J]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(J){let pt=S[J];return pt===void 0&&(pt=new Wo,S[J]=pt),pt.getGripSpace()},this.getHand=function(J){let pt=S[J];return pt===void 0&&(pt=new Wo,S[J]=pt),pt.getHandSpace()};function W(J){const pt=w.indexOf(J.inputSource);if(pt===-1)return;const wt=S[pt];wt!==void 0&&(wt.update(J.inputSource,J.frame,c||a),wt.dispatchEvent({type:J.type,data:J.inputSource}))}function z(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",at);for(let J=0;J<S.length;J++){const pt=w[J];pt!==null&&(w[J]=null,S[J].disconnect(pt))}L=null,G=null,m.reset();for(const J in g)delete g[J];if(t.setRenderTarget(y),f=null,u=null,d=null,s=null,_=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(M.width,M.height,!1),C!==null){const J=C.camera;J.fov=C.fov,J.zoom=C.zoom,J.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",z),s.addEventListener("inputsourceschange",at),x.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(M),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Bt=null,mt=null;x.depth&&(mt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=x.stencil?Fi:Bi,Bt=x.stencil?js:oi);const Ft={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ft),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new ai(u.textureWidth,u.textureHeight,{format:qn,type:Cn,depthTexture:new tr(u.textureWidth,u.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const wt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new ai(f.framebufferWidth,f.framebufferHeight,{format:qn,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),qt.setContext(s),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function at(J){for(let pt=0;pt<J.removed.length;pt++){const wt=J.removed[pt],Bt=w.indexOf(wt);Bt>=0&&(w[Bt]=null,S[Bt].disconnect(wt))}for(let pt=0;pt<J.added.length;pt++){const wt=J.added[pt];let Bt=w.indexOf(wt);if(Bt===-1){for(let Ft=0;Ft<S.length;Ft++)if(Ft>=w.length){w.push(wt),Bt=Ft;break}else if(w[Ft]===null){w[Ft]=wt,Bt=Ft;break}if(Bt===-1)break}const mt=S[Bt];mt&&mt.connect(wt)}}function $(J,pt){pt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(pt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let pt=J.near,wt=J.far;m.texture!==null&&(m.depthNear>0&&(pt=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),B.near=I.near=A.near=pt,B.far=I.far=A.far=wt,(L!==B.near||G!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),L=B.near,G=B.far),B.layers.mask=J.layers.mask|6,A.layers.mask=B.layers.mask&-5,I.layers.mask=B.layers.mask&-3;const Bt=J.parent,mt=B.cameras;$(B,Bt);for(let Ft=0;Ft<mt.length;Ft++)$(mt[Ft],Bt);B.projectionMatrix.copy(A.projectionMatrix),B.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&J.isPerspectiveCamera&&(C={camera:J,fov:J.fov,zoom:J.zoom}),et(J,B,Bt)};function et(J,pt,wt){wt===null?J.matrix.copy(pt.matrixWorld):(J.matrix.copy(wt.matrixWorld),J.matrix.invert(),J.matrix.multiply(pt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(pt.projectionMatrix),J.projectionMatrixInverse.copy(pt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=pc*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(J){return g[J]};let rt=null;function Rt(J,pt){if(h=pt.getViewerPose(c||a),p=pt,h!==null){const wt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Bt=!1;wt.length!==B.cameras.length&&(B.cameras.length=0,Bt=!0);for(let Ut=0;Ut<wt.length;Ut++){const re=wt[Ut];let de=null;if(f!==null)de=f.getViewport(re);else{const se=d.getViewSubImage(u,re);de=se.viewport,Ut===0&&(t.setRenderTargetTextures(_,se.colorTexture,se.depthStencilTexture),t.setRenderTarget(_))}let ie=k[Ut];ie===void 0&&(ie=new Gn,ie.layers.enable(Ut),ie.viewport=new ke,k[Ut]=ie),ie.matrix.fromArray(re.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(re.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(de.x,de.y,de.width,de.height),Ut===0&&(B.matrix.copy(ie.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Bt===!0&&B.cameras.push(ie)}const mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();const Ut=d.getDepthInformation(wt[0]);Ut&&Ut.isValid&&Ut.texture&&m.init(Ut,s.renderState)}if(mt&&mt.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let Ut=0;Ut<wt.length;Ut++){const re=wt[Ut].camera;if(re){let de=g[re];de||(de=new cf,g[re]=de);const ie=d.getCameraImage(re);de.sourceTexture=ie}}}}for(let wt=0;wt<S.length;wt++){const Bt=w[wt],mt=S[wt];Bt!==null&&mt!==void 0&&mt.update(Bt,pt,c||a)}rt&&rt(J,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),p=null}const qt=new wf;qt.setAnimationLoop(Rt),this.setAnimationLoop=function(J){rt=J},this.dispose=function(){}}}const V_=new ge,Nf=new jt;Nf.set(-1,0,0,0,1,0,0,0,1);function W_(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Mf(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,y,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,x,y):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Sn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Sn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const x=t.get(g),y=x.envMap,_=x.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(V_.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Nf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=y*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Sn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const x=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function X_(i,t,e,n){let s={},r={};function a(x,y){const _=y.program;n.uniformBlockBinding(x,_,s[x.id])}function o(x,y){let _=s[x.id];_===void 0&&(p(x),_=l(x),s[x.id]=_,x.addEventListener("dispose",m));const S=y.program;n.updateUBOMapping(x,S);const w=t.render.frame;r[x.id]!==w&&(c(x),r[x.id]=w)}function l(x){const y=i.createBuffer(),_=x.__size,S=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,_,S),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(x){const y=s[x.id],_=x.uniforms,S=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,M=_.length;w<M;w++){const b=_[w];if(Array.isArray(b))for(let C=0,A=b.length;C<A;C++)h(b[C],w,C,S);else h(b,w,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,y,_,S){if(u(x,y,_,S)===!0){const w=x.__offset,M=x.value;if(Array.isArray(M)){let b=0;for(let C=0;C<M.length;C++){const A=M[C],I=v(A,!0);d(A,x.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(M,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,x.__data)}}function d(x,y,_){typeof x=="number"||typeof x=="boolean"?y[_]=x:x.isMatrix3?(y[_]=x.elements[0],y[_+1]=x.elements[1],y[_+2]=x.elements[2],y[_+3]=0,y[_+4]=x.elements[3],y[_+5]=x.elements[4],y[_+6]=x.elements[5],y[_+7]=0,y[_+8]=x.elements[6],y[_+9]=x.elements[7],y[_+10]=x.elements[8],y[_+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-_),_):x.toArray(y,_)}function u(x,y,_,S){const w=x.value,M=y+"_"+_;if(Array.isArray(w)){S[M]===void 0&&(S[M]=[]);const b=S[M];let C=!1;for(let A=0;A<w.length;A++)f(w[A],b,A)===!0&&(C=!0);return C}return f(w,S,M)}function f(x,y,_){if(y[_]===void 0)return typeof x=="number"||typeof x=="boolean"?y[_]=x:ArrayBuffer.isView(x)?y[_]=x.slice():y[_]=x.clone(),!0;{const S=y[_];if(typeof x=="number"||typeof x=="boolean"){if(S!==x)return y[_]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(S.equals(x)===!1)return S.copy(x),!0}}return!1}function p(x){const y=x.uniforms;let _=0;const S=16;for(let M=0,b=y.length;M<b;M++){const C=Array.isArray(y[M])?y[M]:[y[M]];for(let A=0,I=C.length;A<I;A++){const k=C[A],B=Array.isArray(k.value)?k.value:[k.value],L=Array.isArray(y[M])||Array.isArray(k.value);let G=_;for(let z=0,at=B.length;z<at;z++){const $=B[z],et=v($,L),rt=_%S,Rt=rt%et.boundary,qt=rt+Rt;_+=Rt,qt!==0&&S-qt<et.storage&&(_+=S-qt),z===0&&(G=_),_+=et.storage}const W=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new W((_-G)/Float32Array.BYTES_PER_ELEMENT),k.__offset=G}}const w=_%S;return w>0&&(_+=S-w),x.__size=_,x.__cache={},this}function v(x,y){const _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=16,_.storage=48):x.isMatrix4?(_.boundary=16,_.storage=64):x.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(_.boundary=16,_.storage=x.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(x){const y=x.target;y.removeEventListener("dispose",m),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(const x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:g}}const $_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let jn=null;function q_(){return jn===null&&(jn=new Gc($_,16,16,ls,li),jn.name="DFG_LUT",jn.minFilter=hn,jn.magFilter=hn,jn.wrapS=Ln,jn.wrapT=Ln,jn.generateMipmaps=!1,jn.needsUpdate=!0),jn}class Y_{constructor(t={}){const{canvas:e=F0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Cn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const v=f,m=new Set([kc,Fc,Uc]),g=new Set([Cn,oi,Gr,js,Ic,Dc]),x=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]};let S=null,w=null;const M=[],b=[];let C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let I=!1,k=null,B=null,L=null,G=null;this._outputColorSpace=xn;let W=0,z=0,at=null,$=-1,et=null;const rt=new ke,Rt=new ke;let qt=null;const J=new Ot(0);let pt=0,wt=e.width,Bt=e.height,mt=1,Ft=null,Me=null;const Ut=new ke(0,0,wt,Bt),re=new ke(0,0,wt,Bt);let de=!1;const ie=new Vr,se=new Hc;let Pe=!1,Ce=!1;const Le=new ge,je=new F,Ne=new ke,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let lt=!1;function Lt(){return at===null?mt:1}let D=n;function zt(T,O){return e.getContext(T,O)}let Vt,le,ut,Kt,Pt,Jt,R,E,H,ct,it,gt,yt,Q,tt,vt,U,nt,K,_t,ft,xt,Wt;try{const T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Rc}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",ae,!1),e.addEventListener("webglcontextcreationerror",Et,!1),D===null){const O="webgl2";if(D=zt(O,T),D===null)throw zt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ce()}catch(T){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),ve("WebGLRenderer: "+T.message),T}function ce(){Vt=new Jv(D),Vt.init(),ft=new O_(D,Vt),le=new Bv(D,Vt,t,ft),ut=new F_(D,Vt),le.reversedDepthBuffer&&u&&ut.buffers.depth.setReversed(!0),B=D.createFramebuffer(),L=D.createFramebuffer(),G=D.createFramebuffer(),Kt=new t1(D),Pt=new S_,Jt=new k_(D,Vt,ut,Pt,le,ft,Kt),R=new Kv(A),E=new ng(D),xt=new Ov(D,E),H=new Qv(D,E,Kt,xt),ct=new n1(D,H,E,xt,Kt),nt=new e1(D,le,Jt),tt=new Gv(Pt),it=new y_(A,R,Vt,le,xt,tt),gt=new W_(A,Pt),yt=new w_,Q=new P_(Vt),U=new kv(A,R,ut,ct,p,l),vt=new U_(A,ct,le),Wt=new X_(D,Kt,le,ut),K=new zv(D,Vt,Kt),_t=new jv(D,Vt,Kt),Kt.programs=it.programs,A.capabilities=le,A.extensions=Vt,A.properties=Pt,A.renderLists=yt,A.shadowMap=vt,A.state=ut,A.info=Kt}v!==Cn&&(C=new s1(v,e.width,e.height,o,s,r));const dt=new H_(A,D);this.xr=dt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const T=Vt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Vt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(T){T!==void 0&&(mt=T,this.setSize(wt,Bt,!1))},this.getSize=function(T){return T.set(wt,Bt)},this.setSize=function(T,O,Y=!0){if(dt.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=T,Bt=O,e.width=Math.floor(T*mt),e.height=Math.floor(O*mt),Y===!0&&(e.style.width=T+"px",e.style.height=O+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(wt*mt,Bt*mt).floor()},this.setDrawingBufferSize=function(T,O,Y){wt=T,Bt=O,mt=Y,e.width=Math.floor(T*Y),e.height=Math.floor(O*Y),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(v===Cn){ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(rt)},this.getViewport=function(T){return T.copy(Ut)},this.setViewport=function(T,O,Y,V){T.isVector4?Ut.set(T.x,T.y,T.z,T.w):Ut.set(T,O,Y,V),ut.viewport(rt.copy(Ut).multiplyScalar(Lt()).round())},this.getScissor=function(T){return T.copy(re)},this.setScissor=function(T,O,Y,V){T.isVector4?re.set(T.x,T.y,T.z,T.w):re.set(T,O,Y,V),ut.scissor(Rt.copy(re).multiplyScalar(Lt()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(T){ut.setScissorTest(de=T)},this.setOpaqueSort=function(T){Ft=T},this.setTransparentSort=function(T){Me=T},this.getClearColor=function(T){return T.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,Y=!0){let V=0;if(T){let X=!1;if(at!==null){const St=at.texture.format;X=m.has(St)}if(X){const St=at.texture.type,It=g.has(St),Mt=U.getClearColor(),At=U.getClearAlpha(),kt=Mt.r,te=Mt.g,fe=Mt.b;It?(x[0]=kt,x[1]=te,x[2]=fe,x[3]=At,D.clearBufferuiv(D.COLOR,0,x)):(y[0]=kt,y[1]=te,y[2]=fe,y[3]=At,D.clearBufferiv(D.COLOR,0,y))}else V|=D.COLOR_BUFFER_BIT}O&&(V|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&D.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),k=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),U.dispose(),yt.dispose(),Q.dispose(),Jt.dispose(),Pt.dispose(),R.dispose(),ct.dispose(),H.dispose(),xt.dispose(),Wt.dispose(),it.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",mh),dt.removeEventListener("sessionend",gh),Xi.stop()};function Xt(T){T.preventDefault(),no("WebGLRenderer: Context Lost."),I=!0}function ae(){no("WebGLRenderer: Context Restored."),I=!1;const T=Kt.autoReset,O=vt.enabled,Y=vt.autoUpdate,V=vt.needsUpdate,X=vt.type;ce(),Kt.autoReset=T,vt.enabled=O,vt.autoUpdate=Y,vt.needsUpdate=V,vt.type=X}function Et(T){ve("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function we(T){const O=T.target;O.removeEventListener("dispose",we),Ye(O)}function Ye(T){wi(T),Pt.remove(T)}function wi(T){const O=Pt.get(T).programs;O!==void 0&&(O.forEach(function(Y){it.releaseProgram(Y)}),T.isShaderMaterial&&it.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,Y,V,X,St){O===null&&(O=Z);const It=X.isMesh&&X.matrixWorld.determinantAffine()<0,Mt=ip(T,O,Y,V,X);ut.setMaterial(V,It);let At=Y.index,kt=1;if(V.wireframe===!0){if(At=H.getWireframeAttribute(Y),At===void 0)return;kt=2}const te=Y.drawRange,fe=Y.attributes.position;let Dt=te.start*kt,pe=(te.start+te.count)*kt;St!==null&&(Dt=Math.max(Dt,St.start*kt),pe=Math.min(pe,(St.start+St.count)*kt)),At!==null?(Dt=Math.max(Dt,0),pe=Math.min(pe,At.count)):fe!=null&&(Dt=Math.max(Dt,0),pe=Math.min(pe,fe.count));const Be=pe-Dt;if(Be<0||Be===1/0)return;xt.setup(X,V,Mt,Y,At);let De,Ie=K;if(At!==null&&(De=E.get(At),Ie=_t,Ie.setIndex(De)),X.isMesh)V.wireframe===!0?(ut.setLineWidth(V.wireframeLinewidth*Lt()),Ie.setMode(D.LINES)):Ie.setMode(D.TRIANGLES);else if(X.isLine){let an=V.linewidth;an===void 0&&(an=1),ut.setLineWidth(an*Lt()),X.isLineSegments?Ie.setMode(D.LINES):X.isLineLoop?Ie.setMode(D.LINE_LOOP):Ie.setMode(D.LINE_STRIP)}else X.isPoints?Ie.setMode(D.POINTS):X.isSprite&&Ie.setMode(D.TRIANGLES);if(X.isBatchedMesh)if(Vt.get("WEBGL_multi_draw"))Ie.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const an=X._multiDrawStarts,Nt=X._multiDrawCounts,fn=X._multiDrawCount,ye=At?E.get(At).bytesPerElement:1,$i=Pt.get(V).currentProgram.getUniforms();for(let on=0;on<fn;on++)$i.setValue(D,"_gl_DrawID",on),Ie.render(an[on]/ye,Nt[on])}else if(X.isInstancedMesh)Ie.renderInstances(Dt,Be,X.count);else if(Y.isInstancedBufferGeometry){const an=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Nt=Math.min(Y.instanceCount,an);Ie.renderInstances(Dt,Be,Nt)}else Ie.render(Dt,Be)};function ph(T,O,Y,V){k!==null&&T.isNodeMaterial&&k.setObject(V,T),Pe===!0&&tt.setState(T,Y,!1),T.transparent===!0&&T.side===Se&&T.forceSinglePass===!1?(T.side=Sn,T.needsUpdate=!0,lr(T,O,V),T.side=Jn,T.needsUpdate=!0,lr(T,O,V),T.side=Se):lr(T,O,V)}this.compile=function(T,O,Y=null){Y===null&&(Y=T),k!==null&&k.renderStart(T,O,Y),w=Q.get(Y),w.init(O),b.push(w),Y.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),T!==Y&&T.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),w.setupLights(),k!==null&&k.updateLights(w.state.lightsArray),Ce=this.localClippingEnabled,Pe=tt.init(this.clippingPlanes,Ce),Pe===!0&&tt.setGlobalState(this.clippingPlanes,O),k!==null&&vt.render(w.state.shadowsArray,Y,O);const V=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const St=X.material;if(St)if(Array.isArray(St))for(let It=0;It<St.length;It++){const Mt=St[It];ph(Mt,Y,O,X),V.add(Mt)}else ph(St,Y,O,X),V.add(St)}),w=b.pop(),k!==null&&k.renderEnd(),V},this.compileAsync=function(T,O,Y=null){const V=this.compile(T,O,Y);return new Promise(X=>{function St(){if(V.forEach(function(It){const At=Pt.get(It).currentProgram;(At===void 0||At.isReady())&&V.delete(It)}),V.size===0){X(T);return}setTimeout(St,10)}Vt.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let To=null;function ep(T){To&&To(T)}function mh(){Xi.stop()}function gh(){Xi.start()}const Xi=new wf;Xi.setAnimationLoop(ep),typeof self!="undefined"&&Xi.setContext(self),this.setAnimationLoop=function(T){To=T,dt.setAnimationLoop(T),T===null?Xi.stop():Xi.start()},dt.addEventListener("sessionstart",mh),dt.addEventListener("sessionend",gh),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;k!==null&&k.renderStart(T,O);const Y=dt.enabled===!0&&dt.isPresenting===!0,V=C!==null&&(at===null||Y)&&C.begin(A,at);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(O),O=dt.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,O,at),w=Q.get(T,b.length),w.init(O),w.state.textureUnits=Jt.getTextureUnits(),b.push(w),Le.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?se.setFromArrayCamera(O):ie.setFromProjectionMatrix(Le,Yn,O.reversedDepth),Ce=this.localClippingEnabled,Pe=tt.init(this.clippingPlanes,Ce),S=yt.get(T,M.length),S.init(),M.push(S),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){const It=A.xr.getDepthSensingMesh();It!==null&&Ao(It,O,-1/0,A.sortObjects)}Ao(T,O,0,A.sortObjects),S.finish(),k!==null&&k.updateLights(w.state.lightsArray),A.sortObjects===!0&&S.sort(Ft,Me),lt=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,lt&&U.addToRenderList(S,T),this.info.autoReset===!0&&this.info.reset(),Pe===!0&&tt.beginShadows();const X=w.state.shadowsArray;if(vt.render(X,T,O),Pe===!0&&tt.endShadows(),(V&&C.hasRenderPass())===!1){const It=S.opaque,Mt=S.transmissive;if(w.setupLights(),O.isArrayCamera){const At=O.cameras;if(Mt.length>0)for(let kt=0,te=At.length;kt<te;kt++){const fe=At[kt];vh(It,Mt,T,fe)}lt&&U.render(T);for(let kt=0,te=At.length;kt<te;kt++){const fe=At[kt];xh(S,T,fe,fe.viewport)}}else Mt.length>0&&vh(It,Mt,T,O),lt&&U.render(T),xh(S,T,O)}at!==null&&z===0&&(Jt.updateMultisampleRenderTarget(at),Jt.updateRenderTargetMipmap(at)),V&&C.end(A),T.isScene===!0&&T.onAfterRender(A,T,O),xt.resetDefaultState(),$=-1,et=null,b.pop(),b.length>0?(w=b[b.length-1],Jt.setTextureUnits(w.state.textureUnits),Pe===!0&&tt.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,M.pop(),M.length>0?S=M[M.length-1]:S=null,k!==null&&k.renderEnd()};function Ao(T,O,Y,V){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){const It=O.isArrayCamera?se:ie;if(!T.frustumCulled||T.intersectsFrustum(It)){V&&Ne.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Le);const Mt=ct.update(T),At=T.material;At.visible&&S.push(T,Mt,At,Y,Ne.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){const It=O.isArrayCamera?se:ie;if(!T.frustumCulled||T.intersectsFrustum(It)){const Mt=ct.update(T),At=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ne.copy(T.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Ne.copy(Mt.boundingSphere.center)),Ne.applyMatrix4(T.matrixWorld).applyMatrix4(Le)),Array.isArray(At)){const kt=Mt.groups;for(let te=0,fe=kt.length;te<fe;te++){const Dt=kt[te],pe=At[Dt.materialIndex];pe&&pe.visible&&S.push(T,Mt,pe,Y,Ne.z,Dt,O)}}else At.visible&&S.push(T,Mt,At,Y,Ne.z,null,O)}}}const St=T.children;for(let It=0,Mt=St.length;It<Mt;It++)Ao(St[It],O,Y,V)}function xh(T,O,Y,V){const{opaque:X,transmissive:St,transparent:It}=T;w.setupLightsView(Y),Pe===!0&&tt.setGlobalState(A.clippingPlanes,Y),V&&ut.viewport(rt.copy(V)),X.length>0&&na(X,O,Y),St.length>0&&na(St,O,Y),It.length>0&&na(It,O,Y),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function vh(T,O,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[V.id]===void 0){const Dt=Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[V.id]=new ai(1,1,{generateMipmaps:!0,type:Dt?li:Cn,minFilter:si,samples:Math.max(4,le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}const St=w.state.transmissionRenderTarget[V.id],It=V.viewport||rt;St.setSize(It.z*A.transmissionResolutionScale,It.w*A.transmissionResolutionScale);const Mt=A.getRenderTarget(),At=A.getActiveCubeFace(),kt=A.getActiveMipmapLevel();A.setRenderTarget(St),A.getClearColor(J),pt=A.getClearAlpha(),pt<1&&A.setClearColor(16777215,.5),A.clear(),lt&&U.render(Y);const te=A.toneMapping;A.toneMapping=_i;const fe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),w.setupLightsView(V),Pe===!0&&tt.setGlobalState(A.clippingPlanes,V),na(T,Y,V),Jt.updateMultisampleRenderTarget(St),Jt.updateRenderTargetMipmap(St),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let pe=0,Be=O.length;pe<Be;pe++){const De=O[pe],{object:Ie,geometry:an,material:Nt,group:fn}=De;if(Nt.side===Se&&Ie.layers.test(V.layers)){const ye=Nt.side;Nt.side=Sn,Nt.needsUpdate=!0,_h(Ie,Y,V,an,Nt,fn),Nt.side=ye,Nt.needsUpdate=!0,Dt=!0}}Dt===!0&&(Jt.updateMultisampleRenderTarget(St),Jt.updateRenderTargetMipmap(St))}A.setRenderTarget(Mt,At,kt),A.setClearColor(J,pt),fe!==void 0&&(V.viewport=fe),A.toneMapping=te}function na(T,O,Y){const V=O.isScene===!0?O.overrideMaterial:null;for(let X=0,St=T.length;X<St;X++){const It=T[X],{object:Mt,geometry:At,group:kt}=It;let te=It.material;te.allowOverride===!0&&V!==null&&(te=V),Mt.layers.test(Y.layers)&&_h(Mt,O,Y,At,te,kt)}}function _h(T,O,Y,V,X,St){k!==null&&X.isNodeMaterial&&k.setObject(T,X),T.onBeforeRender(A,O,Y,V,X,St),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(A,O,Y,V,T,St),X.transparent===!0&&X.side===Se&&X.forceSinglePass===!1?(X.side=Sn,X.needsUpdate=!0,A.renderBufferDirect(Y,O,V,X,T,St),X.side=Jn,X.needsUpdate=!0,A.renderBufferDirect(Y,O,V,X,T,St),X.side=Se):A.renderBufferDirect(Y,O,V,X,T,St),T.onAfterRender(A,O,Y,V,X,St)}function Mh(T){let O=0;for(const Y of T)Y.texture!==null&&O++;return O}function lr(T,O,Y){O.isScene!==!0&&(O=Z);const V=Pt.get(T),X=w.state.lights,St=w.state.shadowsArray,It=X.state.version,Mt=it.getParameters(T,X.state,St,O,Y,w.state.lightProbeGridArray),At=it.getProgramCacheKey(Mt);let kt=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,V.fog=O.fog;const te=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=R.get(T.envMap||V.environment,te),V.envMapRotation=V.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,kt===void 0&&(T.addEventListener("dispose",we),kt=new Map,V.programs=kt,V.programVariants=new Map);let fe=kt.get(At);if(fe!==void 0){if(V.currentProgram===fe&&V.lightsStateVersion===It)return Sh(T,Mt),fe}else Mt.uniforms=it.getUniforms(T),k!==null&&T.isNodeMaterial&&k.build(T,Y,Mt),T.onBeforeCompile(Mt,A),fe=it.acquireProgram(Mt,At),kt.set(At,fe),V.uniforms=Mt.uniforms;const Dt=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Dt.clippingPlanes=tt.uniform),Sh(T,Mt),V.needsLights=rp(T),V.lightsStateVersion=It,V.needsLights&&(Dt.ambientLightColor.value=X.state.ambient,Dt.lightProbe.value=X.state.probe,Dt.sunLights.value=X.state.sun,Dt.sunLightShadows.value=X.state.sunShadow,Dt.directionalLights.value=X.state.directional,Dt.directionalLightShadows.value=X.state.directionalShadow,Dt.spotLights.value=X.state.spot,Dt.spotLightShadows.value=X.state.spotShadow,Dt.rectAreaLights.value=X.state.rectArea,Dt.ltc_1.value=X.state.rectAreaLTC1,Dt.ltc_2.value=X.state.rectAreaLTC2,Dt.pointLights.value=X.state.point,Dt.pointLightShadows.value=X.state.pointShadow,Dt.hemisphereLights.value=X.state.hemi,Dt.sunShadowMatrix.value=X.state.sunShadowMatrix,Dt.sunShadowCascade.value=X.state.sunShadowCascade,Dt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Dt.spotLightMatrix.value=X.state.spotLightMatrix,Dt.spotLightMap.value=X.state.spotLightMap,Dt.pointShadowMatrix.value=X.state.pointShadowMatrix),V.numLightProbeGrids=Mh(w.state.lightProbeGridArray),V.currentProgram=fe,V.uniformsList=null,fe}function np(T,O,Y,V,X){const St=Pt.get(T),It=St.currentProgram.id+","+V+","+X;let Mt=St.programVariants.get(It);return Mt===void 0?(Mt=lr(T,O,Y),St.programVariants.set(It,Mt)):(St.currentProgram=Mt,St.uniformsList=null,St.outputColorSpace=V,St.toneMapping=X),Mt}function yh(T){if(T.uniformsList===null){const O=T.currentProgram.getUniforms();T.uniformsList=qa.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Sh(T,O){const Y=Pt.get(T);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function ip(T,O,Y,V,X){O.isScene!==!0&&(O=Z),Jt.resetTextureUnits();const St=O.fog,It=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?O.environment:null,Mt=at===null?A.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:me.workingColorSpace,At=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,kt=R.get(V.envMap||It,At),te=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,fe=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Dt=!!Y.morphAttributes.position,pe=!!Y.morphAttributes.normal,Be=!!Y.morphAttributes.color;let De=_i;V.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(De=A.toneMapping);const Ie=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,an=Ie!==void 0?Ie.length:0,Nt=Pt.get(V),fn=w.state.lights;if(Pe===!0&&(Ce===!0||T!==et)){const Fe=T===et&&V.id===$;tt.setState(V,T,Fe)}let ye=!1,$i=!1;V.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==fn.state.version||X.isBatchedMesh&&Nt.batching===!1||!X.isBatchedMesh&&Nt.batching===!0||X.isBatchedMesh&&Nt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Nt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Nt.instancing===!1||!X.isInstancedMesh&&Nt.instancing===!0||X.isSkinnedMesh&&Nt.skinning===!1||!X.isSkinnedMesh&&Nt.skinning===!0||X.isInstancedMesh&&Nt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Nt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Nt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Nt.instancingMorph===!1&&X.morphTexture!==null||Nt.envMap!==kt||V.fog===!0&&Nt.fog!==St||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==tt.numPlanes||Nt.numIntersection!==tt.numIntersection)||Nt.vertexAlphas!==te||Nt.vertexTangents!==fe||Nt.morphTargets!==Dt||Nt.morphNormals!==pe||Nt.morphColors!==Be||Nt.morphTargetsCount!==an||Nt.numLightProbeGrids!==Mh(w.state.lightProbeGridArray)?ye=!0:(Nt.outputColorSpace!==Mt||Nt.toneMapping!==De)&&($i=!0):(ye=!0,Nt.__version=V.version);let on=Nt.currentProgram;(ye===!0||$i===!0)&&(on=$i===!0?np(V,O,X,Mt,De):lr(V,O,X),k&&V.isNodeMaterial&&k.onUpdateProgram(V,on,Nt));let ia=!1,Ei=!1,qi=!1;const xe=on.getUniforms(),tn=Nt.uniforms;if(ut.useProgram(on.program)&&(ia=!0,Ei=!0,qi=!0),V.id!==$&&($=V.id,Ei=!0),ia||et!==T){ut.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),xe.setValue(D,"projectionMatrix",T.projectionMatrix),xe.setValue(D,"viewMatrix",T.matrixWorldInverse);const Ze=xe.map.cameraPosition;Ze!==void 0&&Ze.setValue(D,je.setFromMatrixPosition(T.matrixWorld)),le.logarithmicDepthBuffer&&xe.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&xe.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),et!==T&&(et=T,Ei=!0,qi=!0)}if(Nt.needsLights&&(fn.state.sunShadowMap.length>0&&xe.setValue(D,"sunShadowMap",fn.state.sunShadowMap,Jt),fn.state.directionalShadowMap.length>0&&xe.setValue(D,"directionalShadowMap",fn.state.directionalShadowMap,Jt),fn.state.spotShadowMap.length>0&&xe.setValue(D,"spotShadowMap",fn.state.spotShadowMap,Jt),fn.state.pointShadowMap.length>0&&xe.setValue(D,"pointShadowMap",fn.state.pointShadowMap,Jt)),X.isSkinnedMesh){xe.setOptional(D,X,"bindMatrix"),xe.setOptional(D,X,"bindMatrixInverse");const Fe=X.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),xe.setValue(D,"boneTexture",Fe.boneTexture,Jt))}X.isBatchedMesh&&(xe.setOptional(D,X,"batchingTexture"),xe.setValue(D,"batchingTexture",X._matricesTexture,Jt),xe.setOptional(D,X,"batchingIdTexture"),xe.setValue(D,"batchingIdTexture",X._indirectTexture,Jt),xe.setOptional(D,X,"batchingColorTexture"),X._colorsTexture!==null&&xe.setValue(D,"batchingColorTexture",X._colorsTexture,Jt));const Un=Y.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&nt.update(X,Y,on),(Ei||Nt.receiveShadow!==X.receiveShadow)&&(Nt.receiveShadow=X.receiveShadow,xe.setValue(D,"receiveShadow",X.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&O.environment!==null&&(tn.envMapIntensity.value=O.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=q_()),Ei){if(xe.setValue(D,"toneMappingExposure",A.toneMappingExposure),Nt.needsLights&&sp(tn,qi),St&&V.fog===!0&&gt.refreshFogUniforms(tn,St),gt.refreshMaterialUniforms(tn,V,mt,Bt,w.state.transmissionRenderTarget[T.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){const Fe=_;let Ze=0;for(const di of w.state.lightProbeGridArray)di.texture!==null&&(Fe.textures[Ze]=di.texture,Fe.min[Ze]=di.boundingBox.min,Fe.max[Ze]=di.boundingBox.max,Fe.resolution[Ze]=di.resolution,Ze++);for(const di in Fe)Fe[di].length=Ze;tn.probesSH.value=Fe.textures,tn.probesMin.value=Fe.min,tn.probesMax.value=Fe.max,tn.probesResolution.value=Fe.resolution}qa.upload(D,yh(Nt),tn,Jt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(qa.upload(D,yh(Nt),tn,Jt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&xe.setValue(D,"center",X.center),xe.setValue(D,"modelViewMatrix",X.modelViewMatrix),xe.setValue(D,"normalMatrix",X.normalMatrix),xe.setValue(D,"modelMatrix",X.matrixWorld),V.uniformsGroups!==void 0){const Fe=V.uniformsGroups;for(let Ze=0,di=Fe.length;Ze<di;Ze++){const wh=Fe[Ze];Wt.update(wh,on),Wt.bind(wh,on)}}return on}function sp(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function rp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return at},this.setRenderTargetTextures=function(T,O,Y){const V=Pt.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Pt.get(T.texture).__webglTexture=O,Pt.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){const Y=Pt.get(T);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,Y=0){at=T,W=O,z=Y;let V=null,X=!1,St=!1;if(T){const Mt=Pt.get(T);if(Mt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(D.FRAMEBUFFER,Mt.__webglFramebuffer),rt.copy(T.viewport),Rt.copy(T.scissor),qt=T.scissorTest,ut.viewport(rt),ut.scissor(Rt),ut.setScissorTest(qt),$=-1;return}else if(Mt.__webglFramebuffer===void 0)Jt.setupRenderTarget(T);else if(Mt.__hasExternalTextures)Jt.rebindTextures(T,Pt.get(T.texture).__webglTexture,Pt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const te=T.depthTexture;if(Mt.__boundDepthTexture!==te){if(te!==null&&Pt.has(te)&&(T.width!==te.image.width||T.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(T)}}const At=T.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(St=!0);const kt=Pt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(kt[O])?V=kt[O][Y]:V=kt[O],X=!0):T.samples>0&&Jt.useMultisampledRTT(T)===!1?V=Pt.get(T).__webglMultisampledFramebuffer:Array.isArray(kt)?V=kt[Y]:V=kt,rt.copy(T.viewport),Rt.copy(T.scissor),qt=T.scissorTest}else rt.copy(Ut).multiplyScalar(mt).floor(),Rt.copy(re).multiplyScalar(mt).floor(),qt=de;if(Y!==0&&(V=B),ut.bindFramebuffer(D.FRAMEBUFFER,V)&&ut.drawBuffers(T,V),ut.viewport(rt),ut.scissor(Rt),ut.setScissorTest(qt),X){const Mt=Pt.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,Mt.__webglTexture,Y)}else if(St){const Mt=O;for(let At=0;At<T.textures.length;At++){const kt=Pt.get(T.textures[At]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+At,kt.__webglTexture,Y,Mt)}}else if(T!==null&&Y!==0){const Mt=Pt.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Mt.__webglTexture,Y)}$=-1};function bh(T){const O=Pt.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=le.textureFormatReadable(T.format),O.__typeReadable=le.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,Y,V,X,St,It,Mt=0){if(!(T&&T.isWebGLRenderTarget)){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Pt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&It!==void 0&&(At=At[It],Array.isArray(At)&&(At=At[0])),At){ut.bindFramebuffer(D.FRAMEBUFFER,At);try{const kt=T.textures[Mt],te=kt.format,fe=kt.type;T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Mt);const Dt=bh(kt);if(Dt.__formatReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Dt.__typeReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-V&&Y>=0&&Y<=T.height-X&&D.readPixels(O,Y,V,X,ft.convert(te),ft.convert(fe),St)}finally{const kt=at!==null?Pt.get(at).__webglFramebuffer:null;ut.bindFramebuffer(D.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(T,O,Y,V,X,St,It,Mt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Pt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&It!==void 0&&(At=At[It],Array.isArray(At)&&(At=At[0])),At)if(O>=0&&O<=T.width-V&&Y>=0&&Y<=T.height-X){ut.bindFramebuffer(D.FRAMEBUFFER,At);const kt=T.textures[Mt],te=kt.format,fe=kt.type;T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Mt);const Dt=bh(kt);if(Dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const pe=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,pe),D.bufferData(D.PIXEL_PACK_BUFFER,St.byteLength,D.STREAM_READ),D.readPixels(O,Y,V,X,ft.convert(te),ft.convert(fe),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);const Be=at!==null?Pt.get(at).__webglFramebuffer:null;ut.bindFramebuffer(D.FRAMEBUFFER,Be);const De=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await k0(D,De,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,pe),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,St),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(pe),D.deleteSync(De),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,Y=0){const V=Math.pow(2,-Y),X=Math.floor(T.image.width*V),St=Math.floor(T.image.height*V),It=O!==null?O.x:0,Mt=O!==null?O.y:0;Jt.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,Y,0,0,It,Mt,X,St),ut.unbindTexture()},this.copyTextureToTexture=function(T,O,Y=null,V=null,X=0,St=0){let It,Mt,At,kt,te,fe,Dt,pe,Be;const De=T.isCompressedTexture?T.mipmaps[St]:T.image;if(Y!==null)It=Y.max.x-Y.min.x,Mt=Y.max.y-Y.min.y,At=Y.isBox3?Y.max.z-Y.min.z:1,kt=Y.min.x,te=Y.min.y,fe=Y.isBox3?Y.min.z:0;else{const xe=Math.pow(2,-X);It=Math.floor(De.width*xe),Mt=Math.floor(De.height*xe),T.isDataArrayTexture?At=De.depth:T.isData3DTexture?At=Math.floor(De.depth*xe):At=1,kt=0,te=0,fe=0}V!==null?(Dt=V.x,pe=V.y,Be=V.z):(Dt=0,pe=0,Be=0);const Ie=ft.convert(O.format),an=ft.convert(O.type);let Nt;O.isData3DTexture?(Jt.setTexture3D(O,0),Nt=D.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Jt.setTexture2DArray(O,0),Nt=D.TEXTURE_2D_ARRAY):(Jt.setTexture2D(O,0),Nt=D.TEXTURE_2D),ut.activeTexture(D.TEXTURE0),ut.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),ut.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ut.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);const fn=ut.getParameter(D.UNPACK_ROW_LENGTH),ye=ut.getParameter(D.UNPACK_IMAGE_HEIGHT),$i=ut.getParameter(D.UNPACK_SKIP_PIXELS),on=ut.getParameter(D.UNPACK_SKIP_ROWS),ia=ut.getParameter(D.UNPACK_SKIP_IMAGES);ut.pixelStorei(D.UNPACK_ROW_LENGTH,De.width),ut.pixelStorei(D.UNPACK_IMAGE_HEIGHT,De.height),ut.pixelStorei(D.UNPACK_SKIP_PIXELS,kt),ut.pixelStorei(D.UNPACK_SKIP_ROWS,te),ut.pixelStorei(D.UNPACK_SKIP_IMAGES,fe);const Ei=T.isDataArrayTexture||T.isData3DTexture,qi=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){const xe=Pt.get(T),tn=Pt.get(O),Un=Pt.get(xe.__renderTarget),Fe=Pt.get(tn.__renderTarget);ut.bindFramebuffer(D.READ_FRAMEBUFFER,Un.__webglFramebuffer),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Ze=0;Ze<At;Ze++)Ei&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Pt.get(T).__webglTexture,X,fe+Ze),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Pt.get(O).__webglTexture,St,Be+Ze)),D.blitFramebuffer(kt,te,kt+It,te+Mt,Dt,pe,Dt+It,pe+Mt,D.DEPTH_BUFFER_BIT,D.NEAREST);ut.bindFramebuffer(D.READ_FRAMEBUFFER,null),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||Pt.has(T)){const xe=Pt.get(T),tn=Pt.get(O);ut.bindFramebuffer(D.READ_FRAMEBUFFER,L),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,G);for(let Un=0;Un<At;Un++)Ei?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,xe.__webglTexture,X,fe+Un):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,xe.__webglTexture,X),qi?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,tn.__webglTexture,St,Be+Un):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,tn.__webglTexture,St),X!==0?D.blitFramebuffer(kt,te,kt+It,te+Mt,Dt,pe,Dt+It,pe+Mt,D.COLOR_BUFFER_BIT,D.NEAREST):qi?D.copyTexSubImage3D(Nt,St,Dt,pe,Be+Un,kt,te,It,Mt):D.copyTexSubImage2D(Nt,St,Dt,pe,kt,te,It,Mt);ut.bindFramebuffer(D.READ_FRAMEBUFFER,null),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else qi?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(Nt,St,Dt,pe,Be,It,Mt,At,Ie,an,De.data):O.isCompressedArrayTexture?D.compressedTexSubImage3D(Nt,St,Dt,pe,Be,It,Mt,At,Ie,De.data):D.texSubImage3D(Nt,St,Dt,pe,Be,It,Mt,At,Ie,an,De):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,St,Dt,pe,It,Mt,Ie,an,De.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,St,Dt,pe,De.width,De.height,Ie,De.data):D.texSubImage2D(D.TEXTURE_2D,St,Dt,pe,It,Mt,Ie,an,De);ut.pixelStorei(D.UNPACK_ROW_LENGTH,fn),ut.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ye),ut.pixelStorei(D.UNPACK_SKIP_PIXELS,$i),ut.pixelStorei(D.UNPACK_SKIP_ROWS,on),ut.pixelStorei(D.UNPACK_SKIP_IMAGES,ia),St===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&D.generateMipmap(Nt),ut.unbindTexture()},this.initRenderTarget=function(T){Pt.get(T).__webglFramebuffer===void 0&&Jt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Jt.setTextureCube(T,0):T.isData3DTexture?Jt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Jt.setTexture2DArray(T,0):Jt.setTexture2D(T,0),ut.unbindTexture()},this.resetState=function(){W=0,z=0,at=null,ut.reset(),xt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}}const Lr={fire:{body:3805712,crest:9054738,belly:16742958,glow:16731402,eye:16757575,horn:16767408,membrane:12071450,metal:.18,rough:.5,aura:16747068,trim:16756838,vein:16734738},ice:{body:12446203,crest:8835048,belly:15399679,glow:6740223,eye:8382719,horn:14677759,membrane:13497087,metal:.1,rough:.18,aura:9430783,trim:11136255,vein:6740223},thunder:{body:2760530,crest:4928399,belly:11046143,glow:9067775,eye:13215487,horn:15787775,membrane:8019199,metal:.3,rough:.4,aura:12291327,trim:14204159,vein:10120191},forest:{body:2046492,crest:4156207,belly:10933118,glow:9429098,eye:14090127,horn:13624224,membrane:7315274,metal:.08,rough:.72,aura:10933118,trim:14217384,vein:9429098},gold:{body:8014352,crest:16761405,belly:16770979,glow:16756766,eye:16765788,horn:16773304,membrane:16766826,metal:.95,rough:.24,aura:16765788,trim:16771494,vein:16761405},diamond:{body:1316143,crest:3092324,belly:14676991,glow:11136255,eye:16748512,horn:16777215,membrane:13235711,metal:.6,rough:.14,aura:14676991,trim:16777215,vein:10478847},white:{body:15918802,crest:14470067,belly:16775920,glow:16770754,eye:16766874,horn:16774886,membrane:16775404,metal:.12,rough:.45,aura:16770754,trim:16774108,vein:16767400},spotted:{body:3123354,crest:1933175,belly:11071712,glow:7336148,eye:10483164,horn:14286838,membrane:9431256,metal:.22,rough:.4,aura:10483164,trim:14286838,vein:7336148}};function ka(i){return Lr[i]||Lr.white}const Z_={common:0,rare:1,epic:2,legendary:3};function Hs(i,t,e,n=16,s=8){const r=new hf(i.map(f=>new F(...f))),a=r.computeFrenetFrames(n,!1),o=[],l=[],c=[],h=new F,d=new F;for(let f=0;f<=n;f++){const p=f/n;r.getPoint(p,h);const v=t+(e-t)*p,m=a.normals[Math.min(f,a.normals.length-1)],g=a.binormals[Math.min(f,a.binormals.length-1)];for(let x=0;x<=s;x++){const y=x/s*Math.PI*2;d.set(Math.cos(y)*m.x+Math.sin(y)*g.x,Math.cos(y)*m.y+Math.sin(y)*g.y,Math.cos(y)*m.z+Math.sin(y)*g.z).normalize(),o.push(h.x+d.x*v,h.y+d.y*v,h.z+d.z*v),l.push(d.x,d.y,d.z)}}for(let f=0;f<n;f++)for(let p=0;p<s;p++){const v=f*(s+1)+p,m=v+s+1;c.push(v,m,v+1,m,m+1,v+1)}const u=new be;return u.setAttribute("position",new ne(o,3)),u.setAttribute("normal",new ne(l,3)),u.setIndex(c),u}function vn(i,t={}){var e,n,s,r,a,o;return new Gt({color:i,flatShading:t.flat!==!1,metalness:(e=t.metal)!=null?e:.2,roughness:(n=t.rough)!=null?n:.5,emissive:(s=t.emissive)!=null?s:0,emissiveIntensity:(r=t.emissiveIntensity)!=null?r:.6,transparent:!!t.transparent,opacity:(a=t.opacity)!=null?a:1,side:(o=t.side)!=null?o:Jn,depthWrite:t.depthWrite!==!1})}function Oa(i,t){const e=new mf(i.map(([r,a])=>new bt(r,a))),n=new qc(e,8),s=new N(n,t);return s.rotation.x=-Math.PI/2,s}function Zd(i,t,e){const n=new oe,s=.35+e*.24,r=vn(t.membrane,{flat:!1,metal:t.metal*.6,rough:t.rough,emissive:t.glow,emissiveIntensity:.12+e*.1,transparent:!0,opacity:.94,side:Se}),a=vn(t.horn,{metal:.25,rough:.45,emissive:t.glow,emissiveIntensity:.1}),o=(d,u,f=.028)=>{const p=new F(u[0]-d[0],u[1]-d[1],u[2]-d[2]),v=p.length(),m=new ze(f*.55,f,v,6),g=new N(m,a);return g.position.set((d[0]+u[0])/2,(d[1]+u[1])/2,(d[2]+u[2])/2),g.quaternion.setFromUnitVectors(new F(0,1,0),p.normalize()),n.add(g),g};if(i==="ice"||i==="diamond"){const d=vn(i==="ice"?14219007:16777215,{metal:.5,rough:.08,emissive:t.glow,emissiveIntensity:.35+e*.12,transparent:!0,opacity:.92}),u=[[1.15,.1,-.16,.36],[.95,.24,-.42,.29],[.78,.02,-.66,.24],[.5,.36,-.5,.18]];for(const[f,p,v,m]of u){const g=new Ve(m,f,4,1),x=new N(g,d);x.position.set(f*.48,p+.1,v*.5),x.rotation.z=-Math.PI/2+.22,x.rotation.x=v*.9,x.rotation.y=Math.PI/4,n.add(x)}return o([.05,.1,0],[.85,.16,-.18],.035),n}if(i==="forest"){const d=vn(t.membrane,{flat:!1,rough:.62,metal:.05,emissive:t.glow,emissiveIntensity:.16,side:Se});for(const[u,f]of[[0,1.05,.46,.2],[-.34,.92,.38,.16],[.34,.86,.34,.14]].entries()){const[p,v,m,g]=f,x=Oa([[0,0],[v*.45,m],[v,.02],[v*.45,-m]],d);x.position.set(.06,g+.12+u*.02,p),x.rotation.z=-.06*u,n.add(x),o([.02,g+.12,p],[v*.92,g+.14,p],.018)}return n}if(i==="white"||i==="gold"){const d=vn(i==="gold"?16769162:t.membrane,{flat:!1,metal:i==="gold"?.85:.1,rough:i==="gold"?.3:.55,emissive:t.glow,emissiveIntensity:.16+e*.08,side:Se});for(let u=0;u<6;u++){const f=.55+u*.14,p=Oa([[0,0],[f*.5,.17],[f,.05],[f*.5,-.15]],d);p.position.set(.05,.14+u*.035,-.05-u*.1),p.rotation.z=-.12+u*.1,p.rotation.y=-.12*u,n.add(p)}return o([.02,.12,0],[.95,.3,-.42],.03),n}if(i==="spotted"){const d=Oa([[0,0],[.55,.36],[1.05,.2],[1,-.28],[.5,-.4],[.06,-.16]],r);d.position.set(.04,.12,-.06),n.add(d);const u=vn(16777215,{emissive:t.glow,emissiveIntensity:.9,rough:.3}),f=[[.4,-.02],[.62,.16],[.78,-.16],[.9,.04]];for(const[p,v]of f){const m=new N(new ee(.045,6,5),u);m.position.set(p,.2,v-.02),n.add(m)}return o([.03,.14,0],[.92,.2,-.08],.03),n}const l=i==="thunder"?.06:.03,c=Oa([[0,0],[.3,-.18],[.82,-.2],[1.32,-.04],[1.16,.24+l],[1.24,.46+l],[.96,.36],[1,.66+l],[.72,.5],[.74,.82+l],[.46,.6],[.4,.9+l],[.16,.62],[.02,.68]],r);c.position.set(.02,.12,-.02),n.add(c),o([.02,.12,0],[.46,.12,-.14]),o([.46,.12,-.14],[1.3,.12,-.04],.022),o([.46,.12,-.14],[.72,.1,.5],.016),o([.02,.12,0],[.16,.1,.62],.02);const h=new N(new Ve(.055,.22,5),vn(t.trim,{emissive:t.glow,emissiveIntensity:.7+s*.4,metal:.6,rough:.2}));return h.position.set(1.34,.16,-.04),h.rotation.z=-Math.PI/2+.3,n.add(h),n}function K_(i,t,e,n){const s=new oe,r=vn(t.horn,{metal:i==="gold"?.9:.25,rough:i==="gold"?.25:.42,emissive:t.glow,emissiveIntensity:i==="gold"?.2:.08+e*.05}),a=n;if(i==="forest")return s.add(new N(Hs([[0,0,0],[a*.08,.16,-.04],[a*.14,.34,-.14]],.05,.022),r)),s.add(new N(Hs([[a*.08,.16,-.04],[a*.2,.28,-.02],[a*.26,.38,.04]],.028,.008),r)),s.add(new N(Hs([[a*.12,.26,-.1],[a*.05,.4,-.16],[a*.02,.5,-.24]],.022,.007),r)),s;if(i==="ice"||i==="diamond"){const l=[[0,.26,-.02,.075,.16],[a*.1,.2,-.08,.06,-.5],[a*.02,.18,-.14,.05,1]];for(const[c,h,d,u,f]of l){const p=new N(new Ve(u,h,5),vn(i==="ice"?14677759:16777215,{metal:.4,rough:.1,emissive:t.glow,emissiveIntensity:.4,transparent:!0,opacity:.95}));p.position.set(c,h*.4,d),p.rotation.z=f*.4+a*.25,p.rotation.x=-.3,s.add(p)}return s}if(i==="thunder"){const l=[[0,0,0],[a*.1,.14,-.02],[a*.02,.24,-.1],[a*.16,.36,-.14],[a*.06,.46,-.22]];return s.add(new N(Hs(l,.06,.006,18,6),r)),s}if(i==="gold"){const l=new N(new Ve(.09,.3,6),r);l.position.set(a*.09,.2,0),l.rotation.z=a*.25,s.add(l);const c=new N(new Vn(.045,0),vn(16731501,{emissive:16723285,emissiveIntensity:1.2,metal:.8,rough:.15}));return c.position.set(a*.09,.12,.05),s.add(c),s}if(i==="spotted"){const l=new N(new Hn(.06,.1,4,8),r);return l.position.set(a*.11,.1,-.02),l.rotation.z=a*.3,s.add(l),s}const o=[[0,0,0],[a*.1,.16,-.05],[a*.18,.3,-.18],[a*.2,.36,-.34]];return s.add(new N(Hs(o,.07,.008,18,7),r)),s}function J_(i,t={}){var Ne;const e=Si(i),n=ka(e),s=Z_[i.rarity]||0,r=(ni[`wings:${i.parts.wings}`]||{}).element||e,a=(ni[`horns:${i.parts.horns}`]||{}).element||e,o=(ni[`eyes:${i.parts.eyes}`]||{}).element||e,l=(ni[`acc:${i.parts.acc}`]||{}).element||e,c=(ni[`bg:${i.parts.bg}`]||{}).element||e,h=new oe,d=new oe;h.add(d);const u=((Ne=t.scale)!=null?Ne:1)*(.98+s*.06);h.scale.setScalar(u);const f=vn(n.body,{metal:n.metal+s*.04,rough:n.rough,emissive:n.vein,emissiveIntensity:.06+s*.05}),p=vn(n.crest,{metal:n.metal*.8,rough:n.rough*.9,emissive:n.glow,emissiveIntensity:.1+s*.06}),v=vn(n.belly,{metal:n.metal*.4,rough:Math.max(.2,n.rough*.8),emissive:n.glow,emissiveIntensity:.12+s*.08}),m=new N(new ee(.38,14,10),f);m.scale.set(1,.84,1.34),m.position.set(0,.98,-.12),d.add(m);const g=new N(new ee(.33,12,9),f);g.scale.set(.94,.86,1.02),g.position.set(0,.9,-.52),d.add(g);const x=new N(new ee(.29,12,9),f);x.scale.set(.95,.98,.92),x.position.set(0,1.08,.26),d.add(x);const y=new N(new ee(.24,12,9),v);y.scale.set(.66,.92,.46),y.position.set(0,.84,.44),d.add(y);for(let Z=0;Z<3;Z++){const lt=new N(new Te(.26-Z*.05,.03,.1),p);lt.position.set(0,.72+Z*.12,.5-Z*.015),lt.rotation.x=.3,d.add(lt)}for(let Z=0;Z<5;Z++){const lt=new N(new Ve(.05-Z*.005,.2-Z*.02,5),p);lt.position.set(0,1.28-Z*.045,.02-Z*.18),lt.rotation.x=-.4-Z*.1,d.add(lt)}const _=vn(n.horn,{metal:.4,rough:.35}),S=[],w=(Z,lt,Lt)=>{const D=new oe,zt=new N(new Hn(.125,.2,4,8),f);zt.position.y=-.02,Lt||zt.scale.set(1.15,1,1.1),D.add(zt);const Vt=new N(new Hn(.085,.24,4,8),f);Vt.position.set(0,-.26,Lt?.02:-.02),D.add(Vt);const le=new N(new Te(.17,.07,.24),f);le.position.set(0,-.42,.06),D.add(le);for(let ut=-1;ut<=1;ut++){const Kt=new N(new Ve(.022,.08,4),_);Kt.position.set(ut*.055,-.43,.19),Kt.rotation.x=Math.PI/2.1,D.add(Kt)}return D.position.set(Z,.5,lt),D.rotation.z=Z>0?-.08:.08,d.add(D),S.push(D),D};w(.24,.26,!0),w(-.24,.26,!0),w(.28,-.42,!1),w(-.28,-.42,!1);const M=new N(Hs([[0,1.16,.28],[0,1.36,.4],[0,1.52,.5]],.145,.095,10,9),f);d.add(M);const b=new oe;b.position.set(0,1.66,.58),d.add(b);const C=new N(new ee(.165,12,10),f);C.scale.set(1,.95,1.15),b.add(C);for(const Z of[-1,1]){const lt=new N(new Te(.1,.045,.14),p);lt.position.set(Z*.085,.085,.07),lt.rotation.z=Z*.3,lt.rotation.x=.1,b.add(lt)}const A=new N(new ze(.052,.082,.24,8),f);A.rotation.x=Math.PI/2,A.position.set(0,-.045,.18),b.add(A);const I=new N(new ee(.055,8,6),f);I.scale.set(1,.82,.8),I.position.set(0,-.045,.3),b.add(I);for(const Z of[-1,1]){const lt=new N(new ee(.016,5,4),new $t({color:1182228}));lt.position.set(Z*.024,-.025,.335),b.add(lt)}const k=new N(new Te(.1,.038,.2),v);k.position.set(0,-.1,.17),b.add(k);const B=new N(new Te(.095,.012,.15),new $t({color:1707288}));B.position.set(0,-.08,.19),b.add(B);for(const Z of[-1,1]){const lt=new N(new Ve(.028,.13,4),p);lt.position.set(Z*.18,-.02,-.01),lt.rotation.z=Z*-1.5,lt.rotation.y=Z*.4,b.add(lt)}const L=Lr[o]||n,G=new Gt({color:L.eye,emissive:L.eye,emissiveIntensity:2.4+s*.4,roughness:.15,metalness:.1,toneMapped:!1}),W=new $t({color:656912,toneMapped:!1});for(const Z of[-1,1]){const lt=new N(new ee(.062,10,8),G);lt.position.set(Z*.105,.03,.095),lt.scale.set(.55,1,.85),lt.rotation.z=Z*.3,lt.rotation.y=Z*-.3,b.add(lt);const Lt=new N(new Te(.013,.07,.02),W);Lt.position.set(Z*.128,.03,.115),Lt.rotation.z=Z*.3,b.add(Lt);const D=new td(new mc({map:Ir(),color:L.eye,blending:Qt,transparent:!0,depthWrite:!1,opacity:.5,toneMapped:!1}));D.scale.setScalar(.3),D.position.set(Z*.12,.03,.12),b.add(D)}for(const Z of[-1,1]){const lt=K_(a,ka(a),s,Z);lt.position.set(Z*.085,.085,-.05),lt.rotation.x=-.22,lt.scale.setScalar(.92),b.add(lt)}const z=new oe,at=new oe;z.rotation.x=-.3,at.rotation.x=-.3,z.position.set(-.24,.96,-.24),at.position.set(.24,.96,-.24),z.scale.setScalar(.82),at.scale.setScalar(.82),z.add(Zd(r,ka(r),s));const $=Zd(r,ka(r),s);$.scale.x=-1,at.add($),d.add(z,at);const et=[],rt=new oe;rt.position.set(0,.84,-.74),d.add(rt);let Rt=rt,qt=.12;for(let Z=0;Z<6;Z++){const lt=new oe,Lt=.2-Z*.015,D=new N(new Ve(qt,Lt+.06,7),Z%2?p:f);D.rotation.x=Math.PI/2,D.position.z=-Lt/2-.02,lt.add(D);const zt=new N(new Ve(.025,.09,4),p);zt.position.set(0,qt*.85,-Lt*.5),zt.rotation.x=-.4,lt.add(zt),lt.position.z=Z===0?0:-.16,Rt.add(lt),Rt=lt,et.push(lt),qt*=.78}const J=new N(new Ve(.085,.24,5),p);J.rotation.x=-Math.PI/2,J.position.z=-.18,Rt.add(J);const pt=Lr[l]||n,wt=vn(s>=2?16769162:pt.trim,{metal:.9,rough:.28,emissive:pt.glow,emissiveIntensity:.3}),Bt=new N(new He(.18,.03,6,18),wt);Bt.position.set(0,1.2,.34),Bt.rotation.x=Math.PI/2-.4,d.add(Bt);const mt=new N(new Vn(.075,0),new Gt({color:pt.trim,emissive:pt.glow,emissiveIntensity:1.3,metalness:.7,roughness:.15,toneMapped:!1}));mt.position.set(0,1.03,.46),d.add(mt);const Ft=new td(new mc({map:Ir(),color:pt.glow,blending:Qt,transparent:!0,depthWrite:!1,opacity:.6,toneMapped:!1}));Ft.scale.setScalar(.34),Ft.position.copy(mt.position),d.add(Ft);const Me=new N(new He(.52,.01,4,48),new $t({color:(Lr[c]||n).aura,transparent:!0,opacity:.5+s*.1,blending:Qt,depthWrite:!1,toneMapped:!1}));Me.position.set(0,1.14,-.66),Me.rotation.x=.12,d.add(Me);const Ut=new N(new Jr(.6,.74,40),new $t({color:Q_(i.rarity),transparent:!0,opacity:.34+s*.14,blending:Qt,side:Se,depthWrite:!1,toneMapped:!1}));Ut.rotation.x=-Math.PI/2,Ut.position.y=.03,h.add(Ut);let re=null,de=null;if(t.aura!==!1){const lt=new Float32Array(210),Lt=new Float32Array(210);for(let Vt=0;Vt<70;Vt++)Lt[Vt*3]=Math.random()*Math.PI*2,Lt[Vt*3+1]=.5+Math.random()*1.5,Lt[Vt*3+2]=.4+Math.random()*.62,lt[Vt*3+1]=Math.random()*2;const D=new be;D.setAttribute("position",new Xe(lt,3));const zt=new po({size:.15+s*.015,map:Ir(),color:n.aura,transparent:!0,depthWrite:!1,blending:Qt,opacity:.9,sizeAttenuation:!0,toneMapped:!1});re=new Vc(D,zt),re.frustumCulled=!1,h.add(re),de={arr:lt,seeds:Lt,count:70,geo:D}}const ie=new Re;ie.position.set(0,-.03,.34),b.add(ie);let se=Math.random()*10,Pe=0;const Ce={moving:0,hurt:0};function Le(Z,lt={}){var ut;if(se+=Z,Ce.moving+=(((ut=lt.moving)!=null?ut:0)-Ce.moving)*Math.min(1,Z*8),lt.aim!==void 0){let Kt=lt.aim-h.rotation.y;for(;Kt>Math.PI;)Kt-=Math.PI*2;for(;Kt<-Math.PI;)Kt+=Math.PI*2;h.rotation.y+=Kt*Math.min(1,Z*12)}lt.hurt&&(Ce.hurt=Math.min(1,Ce.hurt+lt.hurt));const Lt=Ce.moving,D=lt.haste||0,zt=7+Lt*5+D*6,Vt=.42+Lt*.26+D*.22;z.rotation.z=.36+Math.sin(se*zt)*Vt*.45,at.rotation.z=-.36-Math.sin(se*zt)*Vt*.45,z.rotation.y=.2+Math.sin(se*zt+.6)*.07,at.rotation.y=-.2-Math.sin(se*zt+.6)*.07,d.position.y=Math.sin(se*2.1)*.022+Math.abs(Math.sin(se*9))*.05*Lt,d.rotation.x=-Lt*.09+Math.sin(se*2.1)*.01,d.rotation.z=Math.sin(se*4.2)*.018*(.4+Lt),S.forEach((Kt,Pt)=>{Kt.rotation.x=Math.sin(se*12+(Pt%2?Math.PI:0))*.42*Lt}),et.forEach((Kt,Pt)=>{Kt.rotation.y=Math.sin(se*3.2-Pt*.55)*(.1+Lt*.08)+(Pt===0?-(lt.turnLag||0):0),Kt.rotation.x=Math.sin(se*2.4-Pt*.4)*.04});let le=0;if(lt.aim!==void 0){for(le=lt.aim-h.rotation.y;le>Math.PI;)le-=Math.PI*2;for(;le<-Math.PI;)le+=Math.PI*2;le=Math.max(-.45,Math.min(.45,le))}if(b.rotation.y+=(le*.55-b.rotation.y)*Math.min(1,Z*6),b.rotation.x=Math.sin(se*2.3)*.03,lt.attack&&(Pe=1),Pe>0){Pe=Math.max(0,Pe-Z*6);const Kt=Math.sin(Pe*Math.PI);b.position.z=.64+Kt*.06,k.scale.y=1+Kt*2.2,k.position.y=-.105-Kt*.025}else b.position.z=.64,k.scale.y=1,k.position.y=-.105;if(Ce.hurt>0&&(Ce.hurt=Math.max(0,Ce.hurt-Z*4),f.emissiveIntensity=.06+Ce.hurt*1.5,f.emissive.setHex(Ce.hurt>.02?16723789:n.vein)),Me.rotation.z+=Z*.5,Me.material.opacity=.26+Math.sin(se*2)*.09+s*.07,mt.rotation.y+=Z*1.4,Ft.material.opacity=.42+Math.sin(se*3)*.16,Ut.material.opacity=.22+Math.sin(se*1.7)*.06+s*.08,Ut.rotation.z+=Z*.25,re){const Kt=de.arr;for(let Pt=0;Pt<de.count;Pt++){const Jt=de.seeds[Pt*3],R=de.seeds[Pt*3+1],E=de.seeds[Pt*3+2],H=.35+Pt%5*.06;let ct=Kt[Pt*3+1]+Z*H;ct>R&&(ct=.05),Kt[Pt*3+1]=ct;const it=Jt+se*(.5+Pt%3*.2);Kt[Pt*3]=Math.cos(it)*(E+.12)*(.6+ct*.35),Kt[Pt*3+2]=Math.sin(it)*(E+.12)*(.6+ct*.35)}de.geo.attributes.position.needsUpdate=!0,re.material.opacity=.55+Math.sin(se*2.4)*.15+D*.3}}function je(){h.traverse(Z=>{Z.geometry&&Z.geometry.dispose(),Z.material&&(Array.isArray(Z.material)?Z.material:[Z.material]).forEach(Lt=>{Lt.map&&Lt.map.dispose&&Lt.map.dispose(),Lt.dispose()})})}return{group:h,update:Le,dispose:je,mouth:ie,headG:b,bodyG:d,state:Ce}}function Q_(i){return{common:11122895,rare:4180223,epic:11957247,legendary:16765517}[i]||11122895}function Ir(){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25,"rgba(255,255,255,0.85)"),n.addColorStop(.55,"rgba(255,255,255,0.25)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64);const s=new Wc(t);return s.needsUpdate=!0,s}function j_(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new be;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){const d=i[h];let u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0;const d=[];for(let u=0;u<i.length;++u){const f=i[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(const h in r){const d=Kd(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in a){const d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let v=0;v<a[h].length;++v)f.push(a[h][v][u]);const p=Kd(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Kd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new Xe(a,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const d=l/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){const v=h.getComponent(u,p);o.setComponent(u+d,p,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}function st(i,t){const e=new Ot(t),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)s[r*3]=e.r,s[r*3+1]=e.g,s[r*3+2]=e.b;return i.setAttribute("color",new Xe(s,3)),i}function Ae(i,t,e,n=.85){i.computeBoundingBox();const s=i.boundingBox,r=s.min.y,a=Math.max(1e-4,s.max.y-r),o=new Ot(t),l=new Ot(e),c=new Ot,h=i.attributes.position,d=h.count,u=new Float32Array(d*3);for(let f=0;f<d;f++){const p=Math.pow(Math.min(1,Math.max(0,(h.getY(f)-r)/a)),n);c.copy(l).lerp(o,p),u[f*3]=c.r,u[f*3+1]=c.g,u[f*3+2]=c.b}return i.setAttribute("color",new Xe(u,3)),i}function Nn(i){const t=i.map(n=>(n.attributes.normal||n.computeVertexNormals(),n.deleteAttribute("uv"),n.index?n.toNonIndexed():n)),e=j_(t,!1);return e||console.error("[enemies3d] merge failed"),e}function q(i,{pos:t=[0,0,0],rot:e=[0,0,0],scale:n=[1,1,1]}={}){const s=new ge,r=new fs().setFromEuler(new ci(e[0],e[1],e[2]));return s.compose(new F(t[0],t[1],t[2]),r,new F(n[0],n[1],n[2])),i.applyMatrix4(s),i}const Ht=(i,t,e)=>new Te(i,t,e),Ct=(i,t=10,e=8)=>new ee(i,t,e),Yt=(i,t,e=5)=>new Ve(i,t,e),Mn=(i,t,e=4,n=6)=>new Hn(i,t,e,n),Dr=(i,t=0)=>new nr(i,t);function tM(){const i=[],t=new ee(.42,14,10);t.applyMatrix4(new ge().makeScale(1,.82,1)),i.push(Ae(q(t,{pos:[0,.31,0]}),11141010,2783804));const e=new ee(.45,14,6);return e.applyMatrix4(new ge().makeScale(1,.3,1)),i.push(Ae(q(e,{pos:[0,.13,0]}),7659644,2056494)),Nn(i)}function eM(){const i=[];i.push(Ae(q(Ct(.18,10,8),{pos:[0,.27,0]}),10354566,3116869,1.5));for(let t=0;t<3;t++){const e=t*2.1;i.push(st(q(Ct(.045,6,5),{pos:[Math.sin(e)*.09,.21+t*.06,Math.cos(e)*.09]}),15794140))}return Nn(i)}function nM(){const i=[],t=new ee(.075,8,6);t.applyMatrix4(new ge().makeScale(1.5,.55,.9)),i.push(st(q(t,{pos:[-.15,.45,.32],rot:[.35,0,.3]}),16056304));for(let n=0;n<3;n++){const s=-.6+n*.6;i.push(st(q(Ct(.045-n*.006,6,5),{pos:[Math.sin(s)*.31,.2+n*.08,Math.cos(s)*.31]}),15007702))}for(const n of[-1,1])i.push(st(q(Ct(.095,8,6),{pos:[n*.145,.35,.345]}),16646141)),i.push(st(q(Ct(.058,7,6),{pos:[n*.148,.345,.405]}),397578)),i.push(st(q(Ct(.024,5,4),{pos:[n*.122,.382,.442]}),16777215));const e=new ee(.055,8,6);e.applyMatrix4(new ge().makeScale(1.3,.42,.32)),i.push(st(q(e,{pos:[0,.235,.395]}),997914));for(let n=0;n<4;n++){const s=-1.1+n*.72;i.push(st(q(Ct(.07-n*.008,6,5),{pos:[Math.sin(s)*.36,.08,Math.cos(s)*.34]}),5882472))}return Nn(i)}function iM(){const i=[];i.push(Ae(q(Ct(.26,10,8),{pos:[0,.5,0],scale:[1,1.12,.86]}),9355861,4023591)),i.push(Ae(q(Ct(.17,8,6),{pos:[0,.63,-.12]}),8368711,4023591)),i.push(Ae(q(Ct(.24,11,9),{pos:[0,.86,.01],scale:[1,1.02,1]}),11065706,5541935)),i.push(st(q(Ht(.3,.055,.14),{pos:[0,.95,.13],rot:[.18,0,0]}),6529082)),i.push(st(q(Yt(.055,.14,5),{pos:[0,.86,.22],rot:[Math.PI/2.4,0,0]}),10930542));for(const t of[-1,1])i.push(st(q(Yt(.075,.36,4),{pos:[t*.26,.92,-.01],rot:[0,0,t*1.18]}),8629580)),i.push(st(q(Yt(.035,.22,4),{pos:[t*.27,.92,.03],rot:[0,0,t*1.18]}),5143086));for(const t of[-1,1])i.push(st(q(Ct(.052,7,6),{pos:[t*.095,.9,.2]}),16769357)),i.push(st(q(Ct(.026,6,5),{pos:[t*.095,.9,.235]}),2755082)),i.push(st(q(Yt(.016,.06,4),{pos:[t*.05,.79,.21],rot:[Math.PI,0,0]}),16774880));i.push(st(q(Ct(.12,8,6),{pos:[.22,.64,.02],scale:[1,.8,1]}),9067051)),i.push(st(q(Ht(.32,.075,.25),{pos:[0,.37,0]}),5913114)),i.push(st(q(Ht(.07,.07,.02),{pos:[0,.37,.13]}),16765788)),i.push(st(q(Ht(.2,.17,.025),{pos:[0,.27,.13]}),9067051));for(const t of[-1,1])i.push(st(q(Mn(.055,.19,3,6),{pos:[t*.25,.53,.02],rot:[0,0,t*.42]}),7907398)),i.push(st(q(Mn(.06,.15,3,6),{pos:[t*.11,.19,0]}),5537839)),i.push(st(q(Ct(.06,6,5),{pos:[t*.11,.09,.03],scale:[1.1,.7,1.3]}),4154662));return i.push(st(q(Ht(.035,.3,.014),{pos:[.33,.62,.11],rot:[0,0,-.38]}),14345714)),i.push(st(q(Ht(.11,.024,.026),{pos:[.27,.48,.11],rot:[0,0,-.38]}),7031338)),i.push(st(q(Ht(.03,.09,.03),{pos:[.25,.44,.11],rot:[0,0,-.38]}),4861976)),i.push(st(q(Ht(.012,.13,.02),{pos:[.355,.64,.12],rot:[0,0,-.38]}),10483164)),Nn(i)}function sM(){const i=[];i.push(Ae(q(Ct(.18,10,8),{pos:[0,.5,0],scale:[1,1.05,.95]}),9593040,3809116)),i.push(Ae(q(Ct(.135,9,7),{pos:[0,.66,.02]}),11040992,4860528));for(const t of[-1,1])i.push(st(q(Yt(.055,.22,4),{pos:[t*.09,.79,-.01],rot:[0,0,t*.24]}),8015028)),i.push(st(q(Yt(.028,.13,4),{pos:[t*.09,.78,.01],rot:[0,0,t*.24]}),3808082));for(const t of[-1,1])i.push(st(q(Ct(.038,6,5),{pos:[t*.058,.67,.115]}),16748480)),i.push(st(q(Ct(.018,5,4),{pos:[t*.058,.67,.14]}),3473423)),i.push(st(q(Yt(.012,.05,4),{pos:[t*.03,.585,.13],rot:[Math.PI,0,0]}),16774376));for(const t of[-1,1]){const e=new be;e.setAttribute("position",new ne([0,0,0,t*.58,.12,-.06,t*.4,-.16,.06,0,0,0,t*.4,-.16,.06,t*.14,-.3,.05,0,0,0,t*.3,.22,.03,t*.58,.12,-.06],3)),e.computeVertexNormals(),i.push(Ae(q(e,{pos:[t*.11,.55,-.01]}),10514144,4924528))}for(const t of[-1,1])i.push(st(q(Ct(.035,5,4),{pos:[t*.06,.36,.05]}),4860528));return Nn(i)}function rM(){const i=[];i.push(st(q(Ht(.24,.1,.16),{pos:[0,.42,0]}),14209730));for(let n=0;n<3;n++){i.push(st(q(Ht(.055,.07,.05),{pos:[0,.47+n*.075,-.03]}),12564646));const s=new He(.135-n*.008,.021,4,10,Math.PI*1.15);i.push(st(q(s,{pos:[0,.5+n*.075,.01],rot:[Math.PI/2,0,-Math.PI*.075]}),15130832))}i.push(st(q(Ht(.38,.06,.14),{pos:[0,.74,0]}),14472902)),i.push(Ae(q(Ct(.17,11,9),{pos:[0,.88,.02],scale:[.92,1,1.04]}),16184038,12433060)),i.push(st(q(Ht(.13,.06,.1),{pos:[0,.79,.11]}),14999504));for(const n of[-1,1])i.push(st(q(Ct(.05,6,5),{pos:[n*.07,.885,.135]}),1182744)),i.push(st(q(Ct(.03,5,4),{pos:[n*.07,.885,.16]}),6742271)),i.push(st(q(Ht(.03,.04,.02),{pos:[n*.035,.775,.155]}),16775920));const t=new ze(.185,.19,.06,10);i.push(st(q(t,{pos:[0,.945,.01]}),6972536)),i.push(st(q(Ht(.05,.12,.04),{pos:[0,.89,.19]}),6051432)),i.push(st(q(Yt(.045,.1,4),{pos:[0,1,.01]}),8025232));for(const n of[-1,1])i.push(st(q(Mn(.036,.2,3,5),{pos:[n*.21,.55,.02],rot:[0,0,n*.28]}),14736073)),i.push(st(q(Mn(.042,.18,3,5),{pos:[n*.11,.22,0]}),14736073)),i.push(st(q(Ht(.09,.05,.09),{pos:[n*.11,.09,.02]}),7038037));const e=new ze(.17,.17,.035,10);i.push(st(q(e,{pos:[-.31,.55,.1],rot:[Math.PI/2,0,.1]}),7031338)),i.push(st(q(Ct(.055,6,5),{pos:[-.31,.55,.135],scale:[1,1,.6]}),10134452)),i.push(st(q(Ht(.045,.34,.016),{pos:[.33,.5,.1],rot:[0,0,-.34]}),11121862)),i.push(st(q(Ht(.13,.026,.03),{pos:[.28,.37,.1],rot:[0,0,-.34]}),7031338)),i.push(st(q(Ht(.03,.08,.03),{pos:[.27,.33,.1],rot:[0,0,-.34]}),4206620)),i.push(st(q(Ht(.012,.2,.018),{pos:[.35,.52,.108],rot:[0,0,-.34]}),10478847));for(const n of[-1,1]){const s=new be;s.setAttribute("position",new ne([0,0,0,n*.16,-.44,-.08,0,-.5,-.02],3)),s.computeVertexNormals(),i.push(st(q(s,{pos:[0,.72,-.09]}),3811914))}return Nn(i)}function aM(){const i=[];i.push(Ae(q(Dr(.44,0),{pos:[0,.56,0],scale:[1.05,1.15,.9]}),7766170,3093570)),i.push(Ae(q(Dr(.19,0),{pos:[0,1,.04]}),9081772,3883088));for(const e of[-1,1])i.push(Ae(q(Ct(.2,8,6),{pos:[e*.4,.83,0],scale:[1,.9,1]}),9147822,3883088)),i.push(Ae(q(new ze(.1,.13,.42,6),{pos:[e*.46,.55,.02],rot:[.08,0,e*.14]}),7897754,3356742)),i.push(Ae(q(Dr(.16,0),{pos:[e*.5,.28,.04],scale:[1.1,.95,1.1]}),8555684,3093570)),i.push(Ae(q(Ht(.2,.24,.22),{pos:[e*.17,.14,0]}),7173772,2764346)),i.push(st(q(Ct(.045,5,4),{pos:[e*.08,1.01,.17]}),16765788));i.push(st(q(Ct(.14,8,6),{pos:[0,.58,.32],scale:[1.1,1,.6]}),16751164)),i.push(st(q(Ct(.075,6,5),{pos:[0,.58,.37],scale:[1,.8,.5]}),16769184));const t=[[.02,.62,.33,.03,.26,Math.PI*.06],[-.14,.5,.3,.03,.22,Math.PI*.22],[.17,.46,.28,.028,.2,-Math.PI*.18],[0,.36,.26,.026,.2,Math.PI*.1]];for(const[e,n,s,r,a,o]of t)i.push(st(q(Ht(r,a,.03),{pos:[e,n,s],rot:[0,0,o]}),16742958));i.push(st(q(Ht(.02,.14,.03),{pos:[.42,.86,.1],rot:[0,0,.5]}),16747054)),i.push(st(q(Ht(.02,.12,.03),{pos:[-.44,.82,.08],rot:[0,0,-.4]}),16747054)),i.push(st(q(Ct(.09,6,5),{pos:[.18,.92,.16],scale:[1.6,.4,1.2]}),4156218)),i.push(st(q(Ct(.07,6,5),{pos:[-.2,.72,.24],scale:[1.3,.4,1]}),3496239));for(let e=0;e<3;e++){const n=e/3*Math.PI*2+.4;i.push(st(q(Yt(.07,.2,3),{pos:[Math.cos(n)*.55,1.1+Math.sin(e)*.08,Math.sin(n)*.35],rot:[Math.sin(n)*.6,n,Math.cos(n)*.5]}),9081772))}return Nn(i)}function oM(){const i=[];i.push(Ae(q(Ct(.2,10,8),{pos:[0,.4,0],scale:[1,1.06,.9]}),16742986,8002584)),i.push(st(q(Ct(.11,8,6),{pos:[0,.36,.14],scale:[1,1.1,.6]}),16761962)),i.push(Ae(q(Ct(.19,11,9),{pos:[0,.66,.02],scale:[1,.95,1]}),16747100,9053208));for(const t of[-1,1])i.push(st(q(Yt(.05,.22,5),{pos:[t*.12,.82,-.02],rot:[.3,0,t*.35]}),2759204)),i.push(st(q(Yt(.04,.14,4),{pos:[t*.19,.66,0],rot:[0,0,t*1.3]}),14178868)),i.push(st(q(Ct(.045,7,6),{pos:[t*.075,.68,.16]}),16769357)),i.push(st(q(Ct(.022,5,4),{pos:[t*.075,.68,.19]}),2754050)),i.push(st(q(Yt(.012,.045,4),{pos:[t*.035,.58,.16],rot:[Math.PI,0,0]}),16773858));for(const t of[-1,1]){const e=new be;e.setAttribute("position",new ne([0,0,0,t*.38,.16,-.04,t*.25,-.07,.04,0,0,0,t*.25,-.07,.04,t*.08,-.15,.03],3)),e.computeVertexNormals(),i.push(Ae(q(e,{pos:[t*.14,.5,-.06]}),14178884,6034452))}for(const t of[-1,1])i.push(st(q(Mn(.035,.16,3,5),{pos:[t*.2,.42,.03],rot:[0,0,t*.5]}),14704700)),i.push(st(q(Ct(.05,6,5),{pos:[t*.26,.3,.08]}),11549220)),i.push(st(q(Mn(.04,.1,3,5),{pos:[t*.09,.12,0]}),9054748));return i.push(st(q(Ct(.075,8,6),{pos:[.27,.34,.12]}),16754236)),i.push(st(q(Ct(.04,6,5),{pos:[.27,.36,.16]}),16771232)),i.push(st(q(Yt(.04,.28,4),{pos:[0,.34,-.2],rot:[-1.1,0,0]}),12075564)),Nn(i)}function lM(){const i=[];i.push(Ae(q(Ct(.3,10,8),{pos:[0,.62,0],scale:[1.12,1,.86]}),8227418,3095076)),i.push(Ae(q(Ct(.22,10,8),{pos:[0,.98,.03],scale:[1,.95,1]}),9740394,3819048)),i.push(st(q(Ht(.34,.08,.1),{pos:[0,1.04,.15],rot:[.15,0,0]}),6056506)),i.push(st(q(Ht(.26,.1,.16),{pos:[0,.86,.13]}),7305802));for(const t of[-1,1])i.push(st(q(Yt(.03,.12,4),{pos:[t*.09,.92,.16]}),16774366)),i.push(st(q(Ct(.04,6,5),{pos:[t*.08,.99,.18]}),16734780)),i.push(st(q(Ct(.018,5,4),{pos:[t*.08,.99,.2]}),1704962)),i.push(st(q(Yt(.05,.2,4),{pos:[t*.21,1,0],rot:[0,0,t*1.25]}),8227418));i.push(st(q(Yt(.05,.18,5),{pos:[0,1.2,0]}),1841684));for(const t of[-1,1])i.push(st(q(Ct(.13,8,6),{pos:[t*.3,.82,0],scale:[1.1,.8,1]}),9075290)),i.push(st(q(Mn(.07,.24,3,6),{pos:[t*.34,.62,.02],rot:[0,0,t*.25]}),7305802)),i.push(st(q(Ct(.09,6,5),{pos:[t*.38,.4,.05],scale:[1.1,.9,1.1]}),6056506)),i.push(st(q(Mn(.07,.2,3,6),{pos:[t*.12,.2,0]}),6056506)),i.push(st(q(Ct(.07,6,5),{pos:[t*.12,.08,.04],scale:[1.1,.7,1.4]}),3818536));return i.push(st(q(Ht(.4,.08,.3),{pos:[0,.42,0]}),4861976)),i.push(st(q(Ht(.22,.2,.03),{pos:[0,.32,.15]}),7031338)),i.push(st(q(Ht(.05,.66,.05),{pos:[.46,.72,.12],rot:[0,0,-.2]}),7031338)),i.push(st(q(Ht(.26,.2,.05),{pos:[.56,1.02,.12],rot:[0,0,-.2]}),12108496)),i.push(st(q(Ht(.2,.16,.04),{pos:[.37,1,.12],rot:[0,0,-.2]}),9410985)),Nn(i)}function cM(){const i=[];i.push(Ae(q(Yt(.24,.62,8),{pos:[0,.46,0],rot:[Math.PI,0,0]}),15268863,4165572)),i.push(st(q(Ct(.15,9,7),{pos:[0,.52,0]}),10479871)),i.push(st(q(Ct(.08,7,6),{pos:[0,.52,.02]}),16777215)),i.push(Ae(q(Ct(.17,10,8),{pos:[0,.74,.01]}),15924735,7321816)),i.push(st(q(Ct(.13,8,6),{pos:[0,.72,.06],scale:[1,1.05,.6]}),793648));for(const t of[-1,1])i.push(st(q(Ct(.028,6,5),{pos:[t*.05,.74,.14]}),11990271)),i.push(st(q(Yt(.035,.18,4),{pos:[t*.1,.86,-.01],rot:[.2,0,t*.4]}),14678271)),i.push(st(q(Yt(.04,.2,4),{pos:[t*.18,.5,.03],rot:[0,0,t*1.4]}),12578559));for(let t=0;t<3;t++){const e=t/3*Math.PI*2;i.push(st(q(Dr(.06,0),{pos:[Math.cos(e)*.26,.42+Math.sin(t*2)*.12,Math.sin(e)*.26]}),14219519))}return Nn(i)}function hM(){const i=[];i.push(Ae(q(Ct(.26,10,8),{pos:[0,.44,0],scale:[1,.9,1.1]}),10130608,3025476)),i.push(Ae(q(Ct(.18,10,8),{pos:[0,.66,.12]}),11248834,3485772)),i.push(st(q(Yt(.05,.16,4),{pos:[0,.64,.28],rot:[Math.PI/2.2,0,0]}),7301256));for(const t of[-1,1])i.push(st(q(Yt(.05,.24,4),{pos:[t*.1,.8,.04],rot:[-.2,0,t*.5]}),8024978)),i.push(st(q(Ht(.12,.05,.08),{pos:[t*.07,.72,.24],rot:[0,0,t*-.2]}),7301256)),i.push(st(q(Ct(.035,6,5),{pos:[t*.06,.69,.25]}),16756813)),i.push(st(q(Yt(.012,.05,4),{pos:[t*.035,.6,.24],rot:[Math.PI,0,0]}),16773858)),i.push(st(q(Mn(.05,.2,3,5),{pos:[t*.17,.24,.1]}),8682908)),i.push(st(q(Ct(.06,6,5),{pos:[t*.18,.1,.16],scale:[1,.7,1.3]}),6051444));for(const t of[-1,1]){const e=new be;e.setAttribute("position",new ne([0,0,0,t*.58,.22,-.08,t*.42,-.12,.04,0,0,0,t*.42,-.12,.04,t*.2,-.28,.02,0,0,0,t*.3,.26,-.02,t*.58,.22,-.08],3)),e.computeVertexNormals(),i.push(Ae(q(e,{pos:[t*.18,.55,-.08]}),10130608,3485772))}return i.push(st(q(Yt(.05,.4,4),{pos:[0,.34,-.28],rot:[-1.2,0,0]}),7301256)),Nn(i)}function dM(){const i=[];i.push(Ae(q(Ht(.34,.34,.24),{pos:[0,.66,0]}),11844560,4870246)),i.push(st(q(Ht(.38,.08,.26),{pos:[0,.5,0]}),5594226)),i.push(st(q(Ht(.2,.12,.03),{pos:[0,.7,.13]}),16765788)),i.push(Ae(q(Ct(.17,10,8),{pos:[0,.96,.01],scale:[1,1.05,1]}),13160418,4870246)),i.push(st(q(Ht(.26,.05,.08),{pos:[0,.94,.13]}),1316382)),i.push(st(q(Ht(.2,.018,.02),{pos:[0,.95,.17]}),16738890)),i.push(st(q(Ht(.05,.2,.05),{pos:[0,1.06,0],rot:[0,0,0]}),14178876));for(const s of[-1,1])i.push(Ae(q(Ct(.11,8,6),{pos:[s*.24,.82,0],scale:[1.1,.8,1]}),13160418,4870246)),i.push(st(q(Mn(.055,.2,3,6),{pos:[s*.26,.62,.02]}),9410221)),i.push(st(q(Ht(.1,.09,.11),{pos:[s*.27,.46,.03]}),5594226)),i.push(st(q(Ht(.14,.3,.16),{pos:[s*.1,.22,0]}),9410221)),i.push(st(q(Ht(.15,.09,.22),{pos:[s*.1,.06,.03]}),5594226));i.push(st(q(Ht(.06,.42,.3),{pos:[-.38,.55,.06]}),4151946)),i.push(st(q(Ht(.02,.3,.2),{pos:[-.42,.55,.06]}),16765788)),i.push(st(q(Ht(.05,.5,.05),{pos:[.4,.62,.12],rot:[0,0,-.12]}),5916208)),i.push(st(q(Dr(.14,0),{pos:[.42,.94,.12]}),9410221));for(let s=0;s<4;s++){const r=s/4*Math.PI*2;i.push(st(q(Yt(.04,.12,4),{pos:[.42+Math.cos(r)*.13,.94+Math.sin(r)*.13,.12],rot:[0,0,-r]}),7041672))}return Nn(i)}function uM(i){const t=new oe,e=new Gt({color:16756838,emissive:16738834,emissiveIntensity:2.1,roughness:.35,metalness:.1,toneMapped:!1}),n=new Gt({color:2892856,roughness:.7,metalness:.3,flatShading:!0}),s=new Gt({color:7038072,roughness:.8,metalness:.15,flatShading:!0,emissive:1378836,emissiveIntensity:1}),r=new Gt({color:5985648,roughness:.42,metalness:.6,flatShading:!0}),a=new Gt({color:16765788,roughness:.22,metalness:.95});if(i==="goblin-king"){const o=new Gt({color:9091151,roughness:.62,metalness:.05,flatShading:!0}),l=new Gt({color:7313982,roughness:.66,flatShading:!0}),c=new N(new ee(.7,14,10),o);c.scale.set(1,1.2,.9),c.position.y=1.2,t.add(c);const h=new N(new ee(.45,12,9),new Gt({color:11061610,roughness:.7,flatShading:!0}));h.scale.set(1,1.05,.55),h.position.set(0,1.05,.42),t.add(h);const d=new N(new ee(.5,14,10),new Gt({color:10406236,roughness:.58,flatShading:!0}));d.position.y=2,t.add(d);const u=new N(new ee(.34,10,8),l);u.scale.set(1.1,.7,.9),u.position.set(0,1.74,.16),t.add(u);for(const y of[-1,1]){const _=new N(Yt(.16,.75,4),new Gt({color:8366410,flatShading:!0}));_.position.set(y*.55,2.08,-.02),_.rotation.z=y*1.05,_.rotation.x=-.2,t.add(_);const S=new N(new ee(.095,8,6),e);S.position.set(y*.2,2.06,.4),t.add(S);const w=new N(new Te(.26,.07,.1),l);w.position.set(y*.2,2.18,.36),w.rotation.z=y*-.22,t.add(w);const M=new N(Yt(.055,.24,4),new Gt({color:16774368,roughness:.4,flatShading:!0}));M.position.set(y*.14,1.66,.44),M.rotation.x=Math.PI,t.add(M);const b=new N(new ee(.3,10,8),r);b.scale.set(1.1,.7,1.1),b.position.set(y*.72,1.62,0),t.add(b);const C=new N(Yt(.09,.34,4),s);C.position.set(y*.82,1.85,0),C.rotation.z=y*.35,t.add(C);const A=new N(new Hn(.17,.55,4,6),o);A.position.set(y*.78,1.14,.05),A.rotation.z=y*.18,t.add(A);const I=new N(new Hn(.2,.4,4,6),l);I.position.set(y*.28,.42,0),t.add(I)}const f=new N(new ze(.42,.44,.14,12,1,!0),a);f.position.y=2.42,t.add(f);for(let y=0;y<8;y++){const _=y/8*Math.PI*2,S=new N(Yt(.075,.36,4),a);if(S.position.set(Math.cos(_)*.4,2.6,Math.sin(_)*.4),t.add(S),y%2===0){const w=new N(new ee(.045,6,5),new Gt({color:16731540,emissive:13638238,emissiveIntensity:1.6,toneMapped:!1}));w.position.set(Math.cos(_)*.43,2.44,Math.sin(_)*.43),t.add(w)}}const p=new oe;p.position.set(.82,1.55,.05),t.add(p);const v=new N(new ze(.1,.17,1.6,6),new Gt({color:7031338,roughness:.8,flatShading:!0}));v.position.set(.23,-.33,.05),v.rotation.z=.55,p.add(v);const m=new N(new mo(.28,0),s);m.position.set(.6,.23,.05),p.add(m);for(let y=0;y<5;y++){const _=y/5*Math.PI*2,S=new N(Yt(.06,.2,4),r);S.position.set(.6+Math.cos(_)*.22,.23+Math.sin(_)*.22,.05),S.rotation.z=-_,p.add(S)}const g=new N(new un(1.25,1.5,1,3),new Gt({color:4857658,roughness:.9,side:Se,flatShading:!0}));g.position.set(0,1.15,-.42),g.rotation.x=.1,t.add(g);const x=new N(new He(.95,.055,6,28),new $t({color:16756813,transparent:!0,opacity:.55,blending:Qt,depthWrite:!1,toneMapped:!1}));x.rotation.x=Math.PI/2,x.position.y=.1,t.add(x),t.userData.parts={clubArm:p,headClub:m,aura:x,head:d,body:c}}else if(i==="bone-knight"){const o=new N(new Te(.95,1,.62),n);o.position.y=1.5,t.add(o);const l=new N(new Te(.7,.5,.2),r);l.position.set(0,1.62,.32),t.add(l);for(let g=0;g<3;g++){const x=new N(new Te(.32-g*.06,.05,.03),new Gt({color:6742271,emissive:3394815,emissiveIntensity:1.8,toneMapped:!1}));x.position.set(0,1.78-g*.14,.43),t.add(x)}const c=new N(new ee(.42,14,10),new Gt({color:16184038,roughness:.45,flatShading:!0}));c.position.y=2.3,t.add(c);const h=new N(new Te(.34,.16,.3),new Gt({color:14999504,roughness:.5,flatShading:!0}));h.position.set(0,2,.16),t.add(h);for(const g of[-1,1]){const x=new N(new ee(.1,8,6),new Gt({color:10483199,emissive:3394815,emissiveIntensity:2.4,toneMapped:!1}));x.position.set(g*.16,2.34,.34),t.add(x);const y=new N(new ee(.145,8,6),new Gt({color:656914,roughness:.9}));y.position.set(g*.16,2.34,.3),t.add(y);const _=new N(Yt(.1,.6,5),n);_.position.set(g*.33,2.6,-.02),_.rotation.z=g*.55,t.add(_);const S=new N(new ee(.26,10,8),r);S.scale.set(1,.8,1.1),S.position.set(g*.66,1.92,0),t.add(S);const w=new N(new Hn(.12,.5,4,6),n);w.position.set(g*.7,1.5,0),t.add(w);const M=new N(new Hn(.15,.5,4,6),n);M.position.set(g*.24,.6,0),t.add(M);const b=new N(new Te(.3,.16,.45),r);b.position.set(g*.24,.2,.06),t.add(b)}const d=new oe;d.position.set(.68,1.62,.08),t.add(d);const u=new N(new Te(.16,1.9,.07),new Gt({color:13161704,metalness:.9,roughness:.18}));u.position.set(.2,-.12,.1),u.rotation.z=-.22,d.add(u);const f=new N(new Te(.03,1.8,.02),new Gt({color:10478847,emissive:3394815,emissiveIntensity:1.2,toneMapped:!1}));f.position.set(.26,-.12,.14),f.rotation.z=-.22,d.add(f);const p=new N(new Te(.55,.1,.14),r);p.position.set(.02,-1,.06),p.rotation.z=-.22,d.add(p);const v=new N(new He(.85,.05,6,28),new $t({color:6742271,transparent:!0,opacity:.6,blending:Qt,depthWrite:!1,toneMapped:!1}));v.rotation.x=Math.PI/2,v.position.y=.9,t.add(v);const m=new N(new un(1.45,1.7,1,3),new Gt({color:1911622,roughness:.95,side:Se,flatShading:!0}));m.position.set(0,1.3,-.44),m.rotation.x=.1,t.add(m),t.userData.parts={aura:v,blade:u,swordArm:d,skull:c}}else if(i==="storm-wyvern"){const o=new Gt({color:5982854,roughness:.55,metalness:.25,flatShading:!0}),l=new Gt({color:3549784,roughness:.7,flatShading:!0}),c=new Gt({color:12574975,emissive:8019199,emissiveIntensity:2.2,toneMapped:!1}),h=new N(new ee(.62,12,10),o);h.scale.set(.9,.85,1.7),h.position.y=1.7,t.add(h);for(let _=0;_<3;_++){const S=new N(new ee(.42-_*.08,10,8),o);S.position.set(0,1.72+_*.12,.7+_*.34),t.add(S)}const d=new oe;d.position.set(0,2.15,1.75),t.add(d);const u=new N(new ee(.4,12,10),o);u.scale.set(.95,.85,1.25),d.add(u);const f=new N(new Te(.34,.24,.5),l);f.position.set(0,-.06,.42),d.add(f);for(const _ of[-1,1]){const S=new N(Yt(.1,.8,5),l);S.position.set(_*.26,.22,-.18),S.rotation.set(-.9,0,_*.4),d.add(S);const w=new N(new ee(.075,7,6),c);w.position.set(_*.22,.08,.34),d.add(w);const M=new N(Yt(.035,.16,4),new Gt({color:16774374,flatShading:!0}));M.position.set(_*.13,-.2,.56),M.rotation.x=Math.PI,d.add(M)}const p=_=>{const S=new oe;S.position.set(_*.5,1.95,.2),t.add(S);const w=new N(new ze(.05,.07,1.5,4),l);w.rotation.z=_*Math.PI*.42,w.position.set(_*.62,.1,0),S.add(w);const M=new be;M.setAttribute("position",new ne([0,0,0,_*1.35,.35,-.2,_*1,-.35,.15,0,0,0,_*1,-.35,.15,_*.55,-.55,.1,0,0,0,_*.55,-.55,.1,_*.2,-.3,.05],3)),M.computeVertexNormals();const b=new N(M,new Gt({color:6969504,roughness:.6,side:Se,flatShading:!0,transparent:!0,opacity:.92}));S.add(b);const C=new N(Yt(.06,.24,4),c);return C.position.set(_*1.36,.4,-.2),C.rotation.z=_*-.5,S.add(C),S},v=p(-1),m=p(1),g=new oe;g.position.set(0,1.6,-1),t.add(g);for(let _=0;_<4;_++){const S=new N(new Ve(.2-_*.035,.55,5),o);S.position.set(0,-_*.06,-_*.42),S.rotation.x=Math.PI/2,g.add(S)}const x=new N(Yt(.11,.5,4),c);x.position.set(0,0,-1.75),x.rotation.x=-Math.PI/2,g.add(x);for(let _=0;_<3;_++){const S=new N(Yt(.07,.3,4),c);S.position.set(0,2.25-_*.05,.5-_*.4),S.rotation.x=-.3,t.add(S)}const y=new N(new He(1.15,.05,6,30),new $t({color:11570431,transparent:!0,opacity:.55,blending:Qt,depthWrite:!1,toneMapped:!1}));y.rotation.x=Math.PI/2,y.position.y=.4,t.add(y),t.userData.parts={wingL:v,wingR:m,tail:g,head:d,aura:y}}else if(i==="frost-lich"){const o=new Gt({color:2375786,roughness:.75,metalness:.1,flatShading:!0}),l=new Gt({color:1319480,roughness:.85,flatShading:!0}),c=new Gt({color:10478847,emissive:3119824,emissiveIntensity:1.4,roughness:.2,metalness:.3,toneMapped:!1}),h=new N(new Ve(.95,1.7,9),o);h.position.y=.85,t.add(h);const d=new N(new ze(.98,1.05,.16,9),l);d.position.y=.08,t.add(d);const u=new N(new Te(1.05,.12,.16),c);u.position.set(0,1.2,.42),t.add(u);const f=new N(new ee(.42,12,8),l);f.scale.set(1.35,.5,.9),f.position.y=1.55,t.add(f);const p=new N(new Ve(.4,.7,8),o);p.position.y=2,t.add(p);const v=new N(new ee(.24,12,9),new Gt({color:15793151,roughness:.35,flatShading:!0}));v.position.set(0,1.93,.16),t.add(v);const m=new N(new Te(.2,.1,.14),new Gt({color:13166836,flatShading:!0}));m.position.set(0,1.79,.24),t.add(m);for(const b of[-1,1]){const C=new N(new ee(.06,7,6),c);C.position.set(b*.09,1.95,.33),t.add(C);const A=new N(Yt(.035,.22,4),c);A.position.set(b*.3,2.3,0),A.rotation.z=b*.5,t.add(A);const I=new N(new Hn(.11,.5,4,6),o);I.position.set(b*.42,1.28,.05),I.rotation.z=b*.3,t.add(I);const k=new N(new ee(.1,7,6),new Gt({color:14677247,flatShading:!0}));k.position.set(b*.5,.98,.16),t.add(k)}const g=new oe;g.position.set(.52,1.5,.1),t.add(g);const x=new N(new ze(.045,.055,2.1,6),l);x.position.set(.12,-.5,.1),x.rotation.z=-.14,g.add(x);const y=new N(new Vn(.26,0),c);y.position.set(.28,.6,.12),g.add(y);const _=new N(new Vn(.12,0),new $t({color:16777215,toneMapped:!1}));_.position.set(.28,.6,.12),g.add(_);const S=[];for(let b=0;b<5;b++){const C=b/5*Math.PI*2,A=new N(new Vn(.16,0),c);A.position.set(Math.cos(C)*1.05,1.4+Math.sin(b*2)*.35,Math.sin(C)*1.05),t.add(A),S.push(A)}const w=new N(new He(1.25,.05,6,32),new $t({color:9430783,transparent:!0,opacity:.5,blending:Qt,depthWrite:!1,toneMapped:!1}));w.rotation.x=Math.PI/2,w.position.y=.1,t.add(w);const M=new N(new An(1.6,24),new $t({color:5224152,transparent:!0,opacity:.18,blending:Qt,depthWrite:!1,toneMapped:!1}));M.rotation.x=-Math.PI/2,M.position.y=.05,t.add(M),t.userData.parts={staffArm:g,crown:y,crownCore:_,shards:S,aura:w,pool:M}}else if(i==="abyss-hydra"){const o=new Gt({color:2062952,roughness:.58,metalness:.15,flatShading:!0}),l=new Gt({color:1002048,roughness:.74,flatShading:!0}),c=new Gt({color:8191968,emissive:1755290,emissiveIntensity:2.4,toneMapped:!1}),h=new N(Ct(.9,14,11),o);h.scale.set(1.08,.66,1.24),h.position.y=.8,t.add(h);const d=new N(Ct(.72,12,9),new Gt({color:3582096,roughness:.7,flatShading:!0}));d.scale.set(1.1,.6,.8),d.position.set(0,.6,.5),t.add(d);const u=(_,S,w)=>{const M=new oe;M.position.set(_*w,.95,-.05),t.add(M);const b=new N(new ze(.2,.32,1.75,7),o);b.position.set(_*.26,.78,.06),b.rotation.z=-_*.52,M.add(b);for(let B=0;B<3;B++){const L=new N(Yt(.09,.3,4),l);L.position.set(_*(.1+B*.06),.35+B*.34,-.06),L.rotation.x=-.35,M.add(L)}const C=new oe;C.position.set(_*.66,1.6+S,.18),M.add(C);const A=new N(Ct(.34,12,9),o);A.scale.set(.92,.88,1.3),C.add(A);const I=new N(Ht(.32,.2,.5),l);I.position.set(0,-.06,.4),C.add(I);const k=new N(Ht(.24,.1,.4),new Gt({color:14221298,roughness:.45,flatShading:!0}));k.position.set(0,-.2,.36),C.add(k);for(const B of[-1,1]){const L=new N(Ct(.075,7,6),c);L.position.set(B*.18,.1,.26),C.add(L);const G=new N(Yt(.075,.42,5),l);G.position.set(B*.22,.3,-.16),G.rotation.set(-.9,0,B*.35),C.add(G)}for(let B=-1;B<=1;B++){const L=new N(Yt(.06,.42,4),c);L.position.set(B*.2,.2,-.24),L.rotation.set(-.55,0,B*.4),C.add(L)}return M},f=u(-1,.02,.78),p=u(1,.02,.78),v=u(0,.5,0);for(let _=0;_<5;_++){const S=new N(Yt(.13,.5-_*.04,4),c);S.position.set(0,1.42-_*.04,.3-_*.42),S.rotation.x=-.3,t.add(S)}const m=new oe;m.position.set(0,.8,-1.05),t.add(m);for(let _=0;_<4;_++){const S=new N(Yt(.22-_*.04,.62,5),o);S.position.set(0,-.02-_*.05,-_*.44),S.rotation.x=-Math.PI/2.3,m.add(S)}const g=[];for(let _=0;_<6;_++){const S=_/6*Math.PI*2,w=new N(new ze(.08,.16,1,5),l);w.position.set(Math.cos(S)*.95,.38,Math.sin(S)*.95),w.rotation.z=Math.cos(S)*.6,w.rotation.x=Math.sin(S)*.6,t.add(w),g.push(w)}const x=new N(new He(1.35,.07,6,30),new $t({color:5232800,transparent:!0,opacity:.6,blending:Qt,depthWrite:!1,toneMapped:!1}));x.rotation.x=Math.PI/2,x.position.y=.08,t.add(x);const y=new N(new An(2,24),new $t({color:3123343,transparent:!0,opacity:.2,blending:Qt,depthWrite:!1,toneMapped:!1}));y.rotation.x=-Math.PI/2,y.position.y=.05,t.add(y),t.userData.parts={neckL:f,neckR:p,neckC:v,tail:m,tentacles:g,aura:x,pool:y}}else if(i==="dune-scorpion"){const o=new Gt({color:13669701,roughness:.5,metalness:.3,flatShading:!0}),l=new Gt({color:9067042,roughness:.68,flatShading:!0}),c=new Gt({color:16773280,emissive:13666842,emissiveIntensity:2.2,toneMapped:!1}),h=new N(Ct(.85,14,10),o);h.scale.set(1.3,.6,1.4),h.position.y=.8,t.add(h);for(let S=0;S<3;S++){const w=new N(Ht(1.25-S*.2,.18,.46),l);w.position.set(0,1.12+S*.03,.4-S*.36),w.rotation.x=.12,t.add(w)}const d=new N(Ht(.16,.1,1.5),c);d.position.set(0,1.18,-.1),t.add(d);for(const S of[-1,1]){const w=new N(Ct(.085,7,6),c);w.position.set(S*.24,.96,.8),t.add(w)}const u=S=>{const w=new oe;w.position.set(S*.78,.85,.5),t.add(w);const M=new N(Mn(.15,.62,3,6),o);M.position.set(S*.38,.02,.28),M.rotation.z=S*1,w.add(M);const b=new oe;b.position.set(S*.74,-.02,.62),w.add(b);const C=new N(Ct(.34,10,8),l);C.scale.set(1.2,.7,1.2),b.add(C);for(const A of[-1,1]){const I=new N(Yt(.11,.62,4),o);I.position.set(A*.2,.06,.38),I.rotation.set(Math.PI/2.1,0,A*.3),b.add(I);const k=new N(Yt(.05,.2,4),c);k.position.set(A*.24,.06,.66),k.rotation.set(Math.PI/2.1,0,A*.3),b.add(k)}return w},f=u(-1),p=u(1),v=new oe;v.position.set(0,.98,-.85),t.add(v);let m=0,g=0;for(let S=0;S<6;S++){const w=new N(Ct(.3-S*.03,9,7),S%2?l:o);m+=.34-S*.03,g-=.14-S*.02,w.position.set(0,m,g),v.add(w)}const x=new N(Yt(.2,.8,5),c);x.position.set(0,1.92,-.5),x.rotation.x=Math.PI*.66,v.add(x);for(const S of[-1,1])for(let w=0;w<3;w++){const M=new N(Mn(.08,.7,3,5),l);M.position.set(S*.85,.5,.55-w*.5),M.rotation.z=S*1,M.rotation.x=-.2+w*.18,t.add(M)}const y=new N(new He(1.3,.06,6,28),new $t({color:16761962,transparent:!0,opacity:.55,blending:Qt,depthWrite:!1,toneMapped:!1}));y.rotation.x=Math.PI/2,y.position.y=.07,t.add(y);const _=new N(new An(1.9,24),new $t({color:14198880,transparent:!0,opacity:.22,blending:Qt,depthWrite:!1,toneMapped:!1}));_.rotation.x=-Math.PI/2,_.position.y=.05,t.add(_),t.userData.parts={clawL:f,clawR:p,tail:v,aura:y,pool:_}}else if(i==="thunder-griffin"){const o=new Gt({color:9076656,roughness:.6,metalness:.15,flatShading:!0}),l=new Gt({color:5918848,roughness:.72,flatShading:!0}),c=new Gt({color:14209264,roughness:.45,flatShading:!0,side:Se}),h=new Gt({color:14216447,emissive:6986495,emissiveIntensity:2.3,toneMapped:!1}),d=new N(Ct(.86,14,10),o);d.scale.set(1,.9,1.45),d.position.y=1.45,t.add(d);const u=new N(Ct(.5,12,9),c);u.scale.set(1,.85,.7),u.position.set(0,1.35,.65),t.add(u);const f=new oe;f.position.set(0,2.15,1),t.add(f);const p=new N(Ct(.36,12,9),c);p.scale.set(.95,.95,1.1),f.add(p);const v=new N(Yt(.15,.44,5),new Gt({color:16762957,roughness:.35,metalness:.4,flatShading:!0}));v.position.set(0,-.05,.5),v.rotation.x=Math.PI/2,f.add(v);for(const S of[-1,1]){const w=new N(Ct(.07,7,6),h);w.position.set(S*.17,.1,.28),f.add(w);const M=new N(Yt(.07,.42,4),h);M.position.set(S*.2,.32,-.08),M.rotation.z=-S*.5,f.add(M)}const m=S=>{const w=new oe;w.position.set(S*.5,1.9,.2),t.add(w);const M=new N(new ze(.06,.09,1.5,4),l);M.position.set(S*.72,.1,.08),M.rotation.z=S*1.45,w.add(M);const b=new be;b.setAttribute("position",new ne([0,0,0,S*1.5,.16,.28,S*1.15,-.02,.95,0,0,0,S*1.15,-.02,.95,S*.6,-.02,1,0,0,0,S*.6,-.02,1,S*.18,0,.55],3)),b.computeVertexNormals(),w.add(new N(b,c));for(let C=0;C<4;C++){const A=new N(Yt(.05,.4,4),C===0?h:c);A.position.set(S*(1.28-C*.3),.06,.55+C*.16),A.rotation.set(Math.PI/2.1,0,S*-.5),w.add(A)}return w},g=m(-1),x=m(1);for(const S of[-1,1]){const w=new N(Mn(.11,.5,3,6),c);w.position.set(S*.38,.72,.85),t.add(w);for(let b=0;b<3;b++){const C=new N(Yt(.04,.2,4),new Gt({color:3024704,flatShading:!0}));C.position.set(S*.38+(b-1)*.11,.42,1.02),C.rotation.x=Math.PI,t.add(C)}const M=new N(Mn(.14,.55,3,6),l);M.position.set(S*.42,.7,-.55),t.add(M)}const y=new oe;y.position.set(0,1.55,-1.2),t.add(y);for(let S=0;S<5;S++){const w=new N(Yt(.09,.7,4),h);w.position.set((S-2)*.12,-.1-Math.abs(S-2)*.05,-.3),w.rotation.x=-Math.PI/2.4,w.rotation.z=(S-2)*.12,y.add(w)}const _=new N(new He(1.15,.06,6,30),new $t({color:10930431,transparent:!0,opacity:.55,blending:Qt,depthWrite:!1,toneMapped:!1}));_.rotation.x=Math.PI/2,_.position.y=.08,t.add(_),t.userData.parts={wingL:g,wingR:x,head:f,tail:y,aura:_}}else if(i==="iron-titan"){const o=new Gt({color:6976648,roughness:.35,metalness:.85,flatShading:!0}),l=new Gt({color:3817552,roughness:.5,metalness:.7,flatShading:!0}),c=new Gt({color:16756813,emissive:16730650,emissiveIntensity:2.2,toneMapped:!1}),h=new N(Ht(1.35,1.3,.95),o);h.position.y=1.9,t.add(h);const d=new N(Ht(.9,.7,.14),l);d.position.set(0,1.98,.52),t.add(d);const u=new N(Ct(.22,10,8),c);u.position.set(0,1.95,.6),t.add(u);const f=new N(new He(.36,.06,6,20),l);f.position.set(0,1.95,.6),t.add(f);const p=new N(Ht(.62,.5,.58),o);p.position.y=2.86,t.add(p);const v=new N(Ht(.46,.1,.06),c);v.position.set(0,2.9,.31),t.add(v);const m=new N(Ht(.1,.46,.5),l);m.position.set(0,3.2,-.05),t.add(m);const g=w=>{const M=new oe;M.position.set(w*.95,2.28,.02),t.add(M);const b=new N(Ht(.5,.5,.66),l);b.position.set(w*.08,.02,0),M.add(b);const C=new N(Ht(.26,.66,.3),o);C.position.set(w*.14,-.5,.06),M.add(C);const A=new N(new ze(.13,.16,.9,8),l);A.position.set(w*.14,-.95,.34),A.rotation.x=Math.PI/2,M.add(A);const I=new N(new He(.1,.035,5,12),c);return I.position.set(w*.14,-.95,.8),M.add(I),M},x=g(-1),y=g(1);for(const w of[-1,1]){const M=new N(Ht(.4,.4,.5),l);M.position.set(w*.4,1.2,0),t.add(M);const b=new N(Ht(.44,1,.52),o);b.position.set(w*.4,.62,0),t.add(b);const C=new N(Ht(.52,.2,.72),l);C.position.set(w*.4,.1,.06),t.add(C)}const _=new N(new He(1.5,.07,6,30),new $t({color:16738876,transparent:!0,opacity:.6,blending:Qt,depthWrite:!1,toneMapped:!1}));_.rotation.x=Math.PI/2,_.position.y=.1,t.add(_);const S=new N(new An(2,24),new $t({color:16734762,transparent:!0,opacity:.16,blending:Qt,depthWrite:!1,toneMapped:!1}));S.rotation.x=-Math.PI/2,S.position.y=.05,t.add(S),t.userData.parts={armL:x,armR:y,head:p,core:u,ring:_,pool:S}}else if(i==="void-dragon"){const o=new Gt({color:3810392,roughness:.5,metalness:.35,flatShading:!0}),l=new Gt({color:1970740,roughness:.7,flatShading:!0}),c=new Gt({color:13667583,emissive:9054975,emissiveIntensity:2.4,toneMapped:!1}),h=new N(Ct(.9,14,11),o);h.scale.set(1,.88,1.7),h.position.y=1.75,t.add(h);const d=new N(new ze(.3,.44,1.1,7),o);d.position.set(0,2.25,1),d.rotation.x=-.6,t.add(d);const u=new oe;u.position.set(0,2.62,1.55),t.add(u);const f=new N(Ct(.34,12,9),o);f.scale.set(1,.9,1.35),u.add(f);const p=new N(Ht(.3,.2,.5),l);p.position.set(0,-.04,.4),u.add(p);for(const C of[-1,1]){const A=new N(Yt(.09,.7,5),l);A.position.set(C*.22,.3,-.1),A.rotation.set(-.8,0,C*.35),u.add(A);const I=new N(Ct(.07,7,6),c);I.position.set(C*.18,.08,.3),u.add(I)}const v=C=>{const A=new oe;A.position.set(C*.45,1.98,.2),t.add(A);const I=new N(new ze(.07,.1,1.75,4),l);I.position.set(C*.82,.12,.02),I.rotation.z=C*1.45,A.add(I);const k=new be;k.setAttribute("position",new ne([0,0,0,C*1.75,.2,.3,C*1.35,-.02,1.1,0,0,0,C*1.35,-.02,1.1,C*.72,-.02,1.2,0,0,0,C*.72,-.02,1.2,C*.22,0,.65],3)),k.computeVertexNormals(),A.add(new N(k,new Gt({color:6961824,roughness:.55,side:Se,flatShading:!0,transparent:!0,opacity:.95,emissive:2755140,emissiveIntensity:.8})));for(let B=0;B<3;B++){const L=new N(Yt(.06,.5,4),c);L.position.set(C*(1.6-B*.42),.12,.35+B*.3),L.rotation.set(Math.PI/2.1,0,C*-.5),A.add(L)}return A},m=v(-1),g=v(1),x=new oe;x.position.set(0,1.55,-1.35),t.add(x);for(let C=0;C<5;C++){const A=new N(Ct(.24-C*.035,8,6),o);A.position.set(0,-C*.06,-C*.42),x.add(A)}const y=new N(new Vn(.18,0),c);y.position.set(0,-.32,-2.25),x.add(y);const _=new N(Ct(.3,12,9),new Gt({color:656406,roughness:.3,metalness:.6}));_.position.set(0,1.85,.72),t.add(_);const S=new N(new He(.4,.04,6,24),c);S.position.set(0,1.85,.72),t.add(S);const w=[];for(let C=0;C<5;C++){const A=C/5*Math.PI*2,I=new N(new Vn(.14,0),c);I.position.set(Math.cos(A)*1.2,1.6+Math.sin(C*2)*.4,Math.sin(A)*1.2),t.add(I),w.push(I)}const M=new N(new He(1.35,.06,6,32),new $t({color:13134847,transparent:!0,opacity:.55,blending:Qt,depthWrite:!1,toneMapped:!1}));M.rotation.x=Math.PI/2,M.position.y=.08,t.add(M);const b=new N(new An(1.9,24),new $t({color:9054975,transparent:!0,opacity:.2,blending:Qt,depthWrite:!1,toneMapped:!1}));b.rotation.x=-Math.PI/2,b.position.y=.05,t.add(b),t.userData.parts={wingL:m,wingR:g,head:u,tail:x,core:S,shards:w,aura:M,pool:b}}else{const o=new N(new nr(1.1,1),s);o.position.y=1.5,t.add(o);const l=new N(new ee(.42,10,8),e);l.position.set(0,1.95,.7),t.add(l);const c=new N(new ee(.2,8,6),new $t({color:16773312,toneMapped:!1}));c.position.set(0,1.98,.85),t.add(c);for(let m=0;m<3;m++){const g=m/3*Math.PI*2+.5,x=new N(new Te(.07,.06,.6),new $t({color:16752704,toneMapped:!1}));x.position.set(Math.cos(g)*.45,2.25,Math.sin(g)*.35+.15),x.rotation.y=g,t.add(x)}const h=[];for(let m=0;m<9;m++){const g=m/9*Math.PI*2,x=new N(new Ve(.19,.8,4),s);x.position.set(Math.cos(g)*1,1.5+Math.sin(m*2)*.45,Math.sin(g)*1),x.rotation.set(Math.sin(g)*.6,g,Math.cos(g)*.6),t.add(x),h.push(x)}const d=m=>{const g=new oe;g.position.set(m*1.3,1.62,.05),t.add(g);const x=new N(new ze(.26,.3,.75,6),s);x.position.set(0,-.3,.06),g.add(x);const y=new N(new Te(.78,.68,.78),s);y.position.set(0,-.7,.2),g.add(y);const _=new N(new ee(.12,6,5),e);_.position.set(0,-.45,.56),g.add(_);const S=new N(new Te(.05,.4,.05),new $t({color:16752704,toneMapped:!1}));return S.position.set(0,-.5,.62),S.rotation.z=m*.3,g.add(S),g},u=d(-1),f=d(1);for(const m of[-1,1]){const g=new N(new ee(.12,6,5),e);g.position.set(m*.34,2.1,.8),t.add(g)}const p=new N(new He(1.45,.07,6,32),new $t({color:16738846,transparent:!0,opacity:.6,blending:Qt,depthWrite:!1,toneMapped:!1}));p.rotation.x=Math.PI/2,p.position.y=.12,t.add(p);const v=new N(new An(1.9,24),new $t({color:16734738,transparent:!0,opacity:.2,blending:Qt,depthWrite:!1,toneMapped:!1}));v.rotation.x=-Math.PI/2,v.position.y=.06,t.add(v),t.userData.parts={shards:h,heart:l,ring:p,pool:v,armL:u,armR:f}}return t}const ji={slime:{name:"슬라임",geo:tM,hp:18,speed:1.5,dmg:7,xp:1,gold:1,radius:.42,cap:70,y:0},goblin:{name:"고블린",geo:iM,hp:30,speed:2.2,dmg:9,xp:2,gold:2,radius:.38,cap:64,y:0},bat:{name:"박쥐",geo:sM,hp:16,speed:3.1,dmg:6,xp:1,gold:1,radius:.3,cap:56,y:1.1,fly:!0},skeleton:{name:"해골 병사",geo:rM,hp:46,speed:1.9,dmg:11,xp:3,gold:3,radius:.36,cap:56,y:0},imp:{name:"화염 임프",geo:oM,hp:30,speed:2.5,dmg:8,xp:2,gold:2,radius:.3,cap:40,y:0,ranged:{range:5.4,cd:1.9,speed:7.2,dmg:9,color:16747068,r:.2}},orc:{name:"오크 광전사",geo:lM,hp:82,speed:2.35,dmg:14,xp:4,gold:4,radius:.44,cap:44,y:0},wisp:{name:"서리 정령",geo:cM,hp:34,speed:1.7,dmg:9,xp:3,gold:3,radius:.3,cap:40,y:.8,fly:!0,ranged:{range:5.8,cd:2.3,speed:6.4,dmg:11,color:9430783,r:.22}},gargoyle:{name:"가고일",geo:hM,hp:70,speed:2.9,dmg:13,xp:4,gold:4,radius:.38,cap:40,y:1,fly:!0},knight:{name:"갑옷 기사",geo:dM,hp:160,speed:1.6,dmg:18,xp:7,gold:7,radius:.5,cap:32,y:0,armor:.25},golem:{name:"엘리트 골렘",geo:aM,hp:190,speed:1.15,dmg:17,xp:9,gold:9,radius:.62,cap:22,y:0,elite:!0}},Jd={"goblin-king":{name:"고블린 대왕",hpMul:9,dmg:18,radius:1.15,xp:60,gold:60,height:2.6,flyH:0},"bone-knight":{name:"해골 기사",hpMul:13,dmg:22,radius:1.2,xp:90,gold:90,height:2.8,flyH:0},"magma-golem":{name:"용암 골렘",hpMul:18,dmg:26,radius:1.5,xp:140,gold:140,height:3,flyH:0},"storm-wyvern":{name:"폭풍 와이번",hpMul:16,dmg:24,radius:1.3,xp:130,gold:130,height:2.6,flyH:.85,fly:!0},"frost-lich":{name:"서리 리치",hpMul:20,dmg:28,radius:1.25,xp:170,gold:170,height:2.7,flyH:.35,fly:!0},"abyss-hydra":{name:"심연의 히드라",hpMul:24,dmg:30,radius:1.45,xp:210,gold:210,height:3,flyH:0},"dune-scorpion":{name:"사막 스콜피온 킹",hpMul:26,dmg:32,radius:1.4,xp:240,gold:240,height:2.8,flyH:0},"thunder-griffin":{name:"천둥 그리핀",hpMul:28,dmg:34,radius:1.35,xp:270,gold:270,height:2.9,flyH:.9,fly:!0},"iron-titan":{name:"강철 타이탄",hpMul:34,dmg:36,radius:1.6,xp:320,gold:320,height:3.3,flyH:0},"void-dragon":{name:"공허 드래곤 로드",hpMul:40,dmg:40,radius:1.55,xp:380,gold:380,height:3.1,flyH:.3,fly:!0}},oo=new Map;function fM(i="slime"){let t=oo.get(i);if(t)return t;switch(i){case"slime":t=new _n({vertexColors:!0,transparent:!0,opacity:.72,depthWrite:!1,shininess:95,specular:14221284,emissive:1919524,side:Jn});break;case"goblin":t=new _n({vertexColors:!0,shininess:26,specular:6969914,emissive:659974});break;case"bat":t=new _n({vertexColors:!0,shininess:40,specular:11571424,emissive:1575460,side:Se});break;case"skeleton":t=new _n({vertexColors:!0,shininess:55,specular:16777215,emissive:658452});break;case"imp":t=new _n({vertexColors:!0,shininess:42,specular:16756880,emissive:3803654,flatShading:!0});break;case"orc":t=new _n({vertexColors:!0,shininess:18,specular:6974026,emissive:658952});break;case"wisp":t=new _n({vertexColors:!0,shininess:120,specular:16777215,emissive:2779792,transparent:!0,opacity:.9});break;case"gargoyle":t=new _n({vertexColors:!0,flatShading:!0,shininess:12,specular:3814996,emissive:789016});break;case"knight":t=new _n({vertexColors:!0,shininess:90,specular:14673654,emissive:1316382});break;default:t=new _n({vertexColors:!0,flatShading:!0,shininess:8,specular:2760752,emissive:1705988});break}return oo.set(i,t),t}let es=null,ns=null;function pM(){return es||(es=eM()),ns||(ns=new $t({vertexColors:!0,transparent:!1,toneMapped:!1,side:Jn})),{geometry:es,material:ns}}let is=null,ss=null;function mM(){return is||(is=nM()),ss||(ss=new $t({vertexColors:!0,transparent:!0,opacity:1,depthWrite:!0,toneMapped:!1,side:Jn})),{geometry:is,material:ss}}const Nr=new Map;function gM(i){return Nr.has(i)||Nr.set(i,ji[i].geo()),Nr.get(i)}function xM(){oo.forEach(i=>i.dispose()),oo.clear(),Nr.forEach(i=>i.dispose()),Nr.clear(),es==null||es.dispose(),es=null,ns==null||ns.dispose(),ns=null,is==null||is.dispose(),is=null,ss==null||ss.dispose(),ss=null}const nn=Math.PI*2;function Gi(i,t=i){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function Sr(i,t,e,n,s){for(let r=-1;r<=1;r++)for(let a=-1;a<=1;a++){const o=t+r*i,l=e+a*i;o<-n||o>i+n||l<-n||l>i+n||s(o,l)}}function or(i,t=4,e=!0){const n=new Wc(i);return n.colorSpace=e?xn:ii,n.wrapS=n.wrapT=Br,n.anisotropy=t,n.minFilter=si,n.magFilter=hn,n}function vM(i=4){const e=Gi(1024),n=e.getContext("2d"),s=(p,v)=>p+Math.random()*(v-p);n.fillStyle="#15122a",n.fillRect(0,0,1024,1024);for(let p=0;p<26;p++){const v=90+Math.random()*240,m=Math.random()*1024,g=Math.random()*1024,x=p%3===0?"96,76,152":p%3===1?"44,62,84":"22,16,44";Sr(1024,m,g,v,(y,_)=>{const S=n.createRadialGradient(y,_,0,y,_,v);S.addColorStop(0,`rgba(${x},0.12)`),S.addColorStop(1,`rgba(${x},0)`),n.fillStyle=S,n.beginPath(),n.arc(y,_,v,0,nn),n.fill()})}const r=7,a=1024/r,o=[],l=[];for(let p=0;p<r;p++){o[p]=[],l[p]=[];for(let v=0;v<r;v++)o[p][v]=s(-.24,.24)*a,l[p][v]=s(-.24,.24)*a}const c=(p,v)=>{const m=p%r,g=v%r;return[p*a+o[m][g],v*a+l[m][g]]},h=[];for(let p=0;p<r;p++)for(let v=0;v<r;v++){const m=[c(p,v),c(p+1,v),c(p+1,v+1),c(p,v+1)],g=Math.random(),x=g<.04?3:g<.14?2:g<.24?4:0,y=x===3,_=x===2,S=x===4;let w=s(42,50),M=s(39,47),b=s(70,82);y&&(w=s(58,66),M=s(52,60),b=s(58,66)),_&&(w=s(35,41),M=s(53,60),b=s(74,84)),S&&(w=s(32,37),M=s(29,34),b=s(52,60));const C=s(10,18),A=Math.min(m[0][0],m[1][0],m[2][0],m[3][0]),I=Math.min(m[0][1],m[1][1],m[2][1],m[3][1]),k=Math.max(m[0][0],m[1][0],m[2][0],m[3][0]),B=Math.max(m[0][1],m[1][1],m[2][1],m[3][1]),L=Math.abs((k-A)*(B-I)),G=[],W=18+Math.floor(L/700);for(let $=0;$<W;$++)G.push({x:A+Math.random()*(k-A),y:I+Math.random()*(B-I),r:.5+Math.random()*1.8,a:.02+Math.random()*.06,lit:Math.random()>.5});let z=null;Math.random()>.6&&(z={x:A+10+Math.random()*Math.max(1,k-A-20),y:I+10+Math.random()*Math.max(1,B-I-20),r:8+Math.random()*18});let at=null;if(Math.random()>.68){let $=A+6+Math.random()*Math.max(1,k-A-12),et=I+6,rt=Math.PI/2+(Math.random()-.5)*.6;at=[[$,et]];for(let Rt=0;Rt<3;Rt++)rt+=(Math.random()-.5)*1,$=Math.min(k-5,Math.max(A+5,$+Math.cos(rt)*(6+Math.random()*14))),et=Math.min(B-5,Math.max(I+5,et+Math.sin(rt)*(6+Math.random()*14))),at.push([$,et])}h.push({quad:m,r0:w,g0:M,b0:b,lift:C,grain:G,hollow:z,crack:at,bevel:s(.1,.18)})}const d=(p,v,m)=>{const g=p.quad.map(([W,z])=>[W+v,z+m]),[x,y,_,S]=g,w=Math.min(x[0],y[0],_[0],S[0]),M=Math.min(x[1],y[1],_[1],S[1]),b=Math.max(x[0],y[0],_[0],S[0]),C=Math.max(x[1],y[1],_[1],S[1]),{r0:A,g0:I,b0:k,lift:B}=p,L=n.createLinearGradient(w,M,b,C);L.addColorStop(0,`rgb(${Math.round(A+B)},${Math.round(I+B)},${Math.round(k+B*1.1)})`),L.addColorStop(.6,`rgb(${Math.round(A)},${Math.round(I)},${Math.round(k)})`),L.addColorStop(1,`rgb(${Math.round(A-6)},${Math.round(I-6)},${Math.round(k-9)})`);const G=()=>{n.beginPath(),n.moveTo(x[0],x[1]),n.lineTo(y[0],y[1]),n.lineTo(_[0],_[1]),n.lineTo(S[0],S[1]),n.closePath()};G(),n.fillStyle=L,n.fill(),n.strokeStyle="rgba(4,2,12,0.55)",n.lineWidth=2,n.lineJoin="round",G(),n.stroke(),n.strokeStyle=`rgba(206,200,255,${p.bevel})`,n.lineWidth=1.6,n.beginPath(),n.moveTo(S[0],S[1]),n.lineTo(x[0],x[1]),n.lineTo(y[0],y[1]),n.stroke(),n.strokeStyle="rgba(2,1,8,0.35)",n.lineWidth=2.2,n.beginPath(),n.moveTo(y[0],y[1]),n.lineTo(_[0],_[1]),n.lineTo(S[0],S[1]),n.stroke();for(const W of p.grain)n.fillStyle=W.lit?`rgba(200,192,255,${W.a})`:`rgba(4,2,12,${W.a})`,n.beginPath(),n.arc(W.x+v,W.y+m,W.r,0,nn),n.fill();if(p.hollow){const W=p.hollow,z=n.createRadialGradient(W.x+v,W.y+m,0,W.x+v,W.y+m,W.r);z.addColorStop(0,"rgba(4,2,12,0.22)"),z.addColorStop(1,"rgba(4,2,12,0)"),n.fillStyle=z,n.beginPath(),n.arc(W.x+v,W.y+m,W.r,0,nn),n.fill()}p.crack&&(n.strokeStyle="rgba(3,2,9,0.5)",n.lineWidth=1.4,n.beginPath(),p.crack.forEach(([W,z],at)=>{at===0?n.moveTo(W+v,z+m):n.lineTo(W+v,z+m)}),n.stroke())},u=[];for(const p of h)for(const v of[-1024,0,1024])for(const m of[-1024,0,1024]){const g=Math.min(...p.quad.map(S=>S[0]))+v,x=Math.max(...p.quad.map(S=>S[0]))+v,y=Math.min(...p.quad.map(S=>S[1]))+m,_=Math.max(...p.quad.map(S=>S[1]))+m;x<-4||g>1028||_<-4||y>1028||(d(p,v,m),u.push(p.quad.map(([S,w])=>[S+v,w+m])))}for(let p=0;p<30;p++){const v=Math.random()*1024,m=Math.random()*1024,g=18+Math.random()*60,x=Math.random()>.55;Sr(1024,v,m,g,(y,_)=>{const S=n.createRadialGradient(y,_,0,y,_,g);S.addColorStop(0,x?"rgba(62,124,84,0.13)":"rgba(60,76,140,0.11)"),S.addColorStop(1,x?"rgba(62,124,84,0)":"rgba(60,76,140,0)"),n.fillStyle=S,n.beginPath(),n.arc(y,_,g,0,nn),n.fill()})}for(let p=0;p<420;p++){const v=Math.random()*1024,m=Math.random()*1024,g=.6+Math.random()*1.4,x=.03+Math.random()*.06,y=Math.random()>.45;Sr(1024,v,m,3,(_,S)=>{n.fillStyle=y?`rgba(196,186,240,${x})`:`rgba(6,4,16,${x})`,n.beginPath(),n.arc(_,S,g,0,nn),n.fill()})}for(let p=0;p<14;p++){const v=Math.random()*1024,m=Math.random()*1024,g=90+Math.random()*190;Sr(1024,v,m,g,(x,y)=>{const _=n.createRadialGradient(x,y,0,x,y,g),S=Math.random()>.5;_.addColorStop(0,S?"rgba(6,4,16,0.16)":"rgba(150,140,220,0.05)"),_.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=_,n.beginPath(),n.arc(x,y,g,0,nn),n.fill()})}for(let p=0;p<2600;p++){const v=Math.random()*1024,m=Math.random()*1024,g=.4+Math.random()*1.1,x=.015+Math.random()*.045,y=Math.random()>.5?`rgba(210,200,255,${x})`:`rgba(3,2,10,${x})`;Sr(1024,v,m,2,(_,S)=>{n.fillStyle=y,n.beginPath(),n.arc(_,S,g,0,nn),n.fill()})}const f=or(e,i);return f.repeat.set(21,21),{map:f,normalMap:_M(u),quads:u.length}}function _M(i,t=512,e=4.2){const n=t/1024,s=Gi(t),r=s.getContext("2d");r.fillStyle="#101010",r.fillRect(0,0,t,t);const a=f=>{r.beginPath(),f.forEach(([p,v],m)=>m?r.lineTo(p*n,v*n):r.moveTo(p*n,v*n)),r.closePath()};r.fillStyle="#e2e2e2";for(const f of i)a(f),r.fill();r.save();for(const f of i)a(f),r.clip(),r.lineJoin="round",r.lineWidth=7,r.strokeStyle="#f2f2f2",r.save(),r.translate(-2,-2),a(f),r.stroke(),r.restore(),r.strokeStyle="#8a8a8a",r.save(),r.translate(2.5,2.5),a(f),r.stroke(),r.restore(),r.restore();const l=Gi(t).getContext("2d");try{l.filter="blur(2.5px)"}catch{}for(let f=-1;f<=1;f++)for(let p=-1;p<=1;p++)l.drawImage(s,f*t,p*t);const c=l.getImageData(0,0,t,t).data,h=new Uint8Array(t*t*4),d=(f,p)=>c[((p+t)%t*t+(f+t)%t)*4]/255;for(let f=0;f<t;f++)for(let p=0;p<t;p++){const v=d(p+1,f)-d(p-1,f),m=d(p,f+1)-d(p,f-1);let g=-v*e,x=-m*e,y=1;const _=Math.hypot(g,x,y)||1;g/=_,x/=_,y/=_;const S=(f*t+p)*4;h[S]=Math.round((g*.5+.5)*255),h[S+1]=Math.round((x*.5+.5)*255),h[S+2]=Math.round((y*.5+.5)*255),h[S+3]=255}const u=new Gc(h,t,t,qn);return u.wrapS=u.wrapT=Br,u.repeat.set(21,21),u.magFilter=hn,u.minFilter=si,u.generateMipmaps=!0,u.colorSpace=ii,u.needsUpdate=!0,u}function Uf(){const t=Gi(512),e=t.getContext("2d"),n=512/2,s=512/2;e.translate(n,s),e.lineCap="round";const r=(l,c,h,d=0)=>{e.beginPath(),e.strokeStyle=`rgba(255,255,255,${h})`,e.lineWidth=c,e.shadowColor=`rgba(255,255,255,${d})`,e.shadowBlur=d?12:0,e.arc(0,0,l,0,nn),e.stroke(),e.shadowBlur=0};r(512*.47,3,.85),r(512*.44,1.2,.4),r(512*.34,2.2,.55),r(512*.3,1,.3),r(512*.16,1.6,.5),r(512*.05,2,.7);for(let l=0;l<48;l++){const c=l/48*nn,h=l%4===0,d=512*.44,u=512*(h?.415:.428);e.strokeStyle=`rgba(255,255,255,${h?.7:.34})`,e.lineWidth=h?2.4:1.3,e.beginPath(),e.moveTo(Math.cos(c)*d,Math.sin(c)*d),e.lineTo(Math.cos(c)*u,Math.sin(c)*u),e.stroke()}for(let l=0;l<24;l++){const c=l/24*nn,h=512*.318;e.save(),e.rotate(c),e.translate(h,0),e.rotate(Math.PI/2),e.strokeStyle="rgba(255,255,255,0.42)",e.lineWidth=1.7;const d=2+l%3;for(let u=0;u<d;u++)e.beginPath(),e.moveTo((Math.random()-.5)*8,(Math.random()-.5)*10),e.lineTo((Math.random()-.5)*8,(Math.random()-.5)*10),e.stroke();e.restore()}e.strokeStyle="rgba(255,255,255,0.45)",e.lineWidth=1.8;const a=7;for(let l=0;l<2;l++){e.beginPath();for(let c=0;c<=a;c++){const h=c/a*nn+l*.45,d=512*.29,u=Math.cos(h)*d,f=Math.sin(h)*d;c===0?e.moveTo(u,f):e.lineTo(u,f)}e.stroke()}const o=e.createRadialGradient(0,0,0,0,0,512*.2);return o.addColorStop(0,"rgba(255,255,255,0.5)"),o.addColorStop(.45,"rgba(255,255,255,0.12)"),o.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=o,e.beginPath(),e.arc(0,0,512*.2,0,nn),e.fill(),or(t,4)}function Ff(){const t=Gi(256),e=t.getContext("2d"),n=256/2,s=256/2,r=e.createRadialGradient(n,s,256*.2,n,s,256*.5);r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.5,"rgba(255,255,255,0.05)"),r.addColorStop(.72,"rgba(255,255,255,0.20)"),r.addColorStop(.845,"rgba(255,255,255,0.62)"),r.addColorStop(.905,"rgba(255,255,255,0.95)"),r.addColorStop(.945,"rgba(255,255,255,0.42)"),r.addColorStop(.985,"rgba(255,255,255,0.06)"),r.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=r,e.beginPath(),e.arc(n,s,256*.5,0,nn),e.fill();for(let a=0;a<54;a++){const o=a/54*nn+Math.random()*.05,l=.02+Math.random()*.05,c=256*(.62+Math.random()*.16),h=256*(.9+Math.random()*.06),d=.1+Math.random()*.34;e.strokeStyle=`rgba(255,255,255,${d})`,e.lineWidth=1+Math.random()*2.6,e.beginPath(),e.arc(n,s,(c+h)*.5,o-l,o+l),e.stroke()}for(let a=0;a<14;a++){const o=Math.random()*nn,l=256*.9,c=n+Math.cos(o)*l,h=s+Math.sin(o)*l,d=e.createRadialGradient(c,h,0,c,h,7);d.addColorStop(0,"rgba(255,255,255,0.95)"),d.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=d,e.beginPath(),e.arc(c,h,7,0,nn),e.fill()}return or(t,2)}function kf(){const t=Gi(128),e=t.getContext("2d"),n=e.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);n.addColorStop(0,"rgba(255,255,255,0.9)"),n.addColorStop(.35,"rgba(255,255,255,0.34)"),n.addColorStop(.7,"rgba(255,255,255,0.08)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,128,128);const s=or(t,2);return s.wrapS=s.wrapT=Ln,s}function MM(){const t=Gi(128),e=t.getContext("2d"),n=128/2,s=128/2,r=e.createRadialGradient(n,s,0,n,s,128*.24);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.5,"rgba(255,255,255,0.45)"),r.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=r,e.beginPath(),e.arc(n,s,128*.24,0,nn),e.fill(),e.globalCompositeOperation="lighter";for(const a of[0,Math.PI/2]){e.save(),e.translate(n,s),e.rotate(a);const o=e.createLinearGradient(-128*.5,0,128*.5,0);o.addColorStop(0,"rgba(255,255,255,0)"),o.addColorStop(.5,"rgba(255,255,255,0.85)"),o.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=o,e.fillRect(-128*.5,-2.2,128,4.4),e.restore()}return or(t,2)}function $s(){const t=Gi(64),e=t.getContext("2d"),n=e.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.4,"rgba(255,255,255,0.55)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64);const s=or(t,2);return s.wrapS=s.wrapT=Ln,s}const Qi=Math.PI*2;function Qd(i,t,e){i.computeBoundingBox();const n=i.boundingBox,s=Math.max(1e-4,n.max.y-n.min.y),r=new Ot(t),a=new Ot(e),o=new Ot,l=i.attributes.position,c=new Float32Array(l.count*3);for(let h=0;h<l.count;h++){const d=Math.min(1,Math.max(0,(l.getY(h)-n.min.y)/s));o.copy(a).lerp(r,Math.pow(d,.9)),c[h*3]=o.r,c[h*3+1]=o.g,c[h*3+2]=o.b}return i.setAttribute("color",new Xe(c,3)),i}function yM({renderer:i,scene:t,rng:e=Math.random}){var je,Ne;const n=new oe;n.name="terrain",t.add(n);const s=Math.min(8,((Ne=(je=i==null?void 0:i.capabilities)==null?void 0:je.getMaxAnisotropy)==null?void 0:Ne.call(je))||4),r=[],a=new un(160,160),o=vM(s),l=new _n({map:o.map,normalMap:o.normalMap,normalScale:new bt(1.5,1.5),color:16777215,specular:1840944,shininess:7,emissive:525850}),c=new N(a,l);c.rotation.x=-Math.PI/2,c.receiveShadow=!1,n.add(c),r.push(a,l,o.normalMap);const h=Uf(),d=new $t({map:h,transparent:!0,opacity:.12,color:9137407,blending:Qt,depthWrite:!1,toneMapped:!1,side:Se}),u=new un(1,1),f=9,p=new Je(u,d,f);p.frustumCulled=!1;const v=[9137407,7297760,10124287,6258400,9137407,8019148,10451686,6969544,9401584],m=new Re,g=[[0,0,17,0],[18,-24,8,.6],[-26,14,7,1.9],[34,28,6,3.1],[-38,-30,7.5,.9],[6,-46,6.5,2.4],[-10,44,7,4.2],[46,-8,5.5,5.1],[-50,34,6,2.9]];for(let Z=0;Z<f;Z++){const[lt,Lt,D,zt]=g[Z];m.position.set(lt,.045,Lt),m.rotation.set(-Math.PI/2,0,zt),m.scale.setScalar(D),m.updateMatrix(),p.setMatrixAt(Z,m.matrix);const Vt=new Ot(v[Z%v.length]);p.setColorAt&&p.setColorAt(Z,Vt)}p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0),n.add(p),r.push(u,d);const x=(Z,lt)=>Z+e()*(lt-Z),y=(Z,lt)=>{const Lt=e()*Qi,D=x(Z,lt);return[Math.cos(Lt)*D,Math.sin(Lt)*D]},_=new mo(1,0);Qd(_,9077684,2761796);const S=new _n({color:16777215,vertexColors:!0,specular:2761792,shininess:8,flatShading:!0}),w=230,M=new Je(_,S,w);M.frustumCulled=!1;const b=[14209778,12564196,15260912,11116748,15787775];for(let Z=0;Z<w;Z++){const[lt,Lt]=y(2.4,74),D=Z%17===0?x(.24,.38):x(.05,.18);m.position.set(lt,D*x(.05,.16),Lt),m.rotation.set(e()*.4,e()*Qi,e()*.4),m.scale.set(D*x(1,1.5),D*x(.45,.8),D*x(1,1.5)),m.updateMatrix(),M.setMatrixAt(Z,m.matrix);const zt=new Ot(b[Z%b.length]);zt.offsetHSL(x(-.03,.03),0,x(-.05,.05)),M.setColorAt&&M.setColorAt(Z,zt)}M.instanceMatrix.needsUpdate=!0,M.instanceColor&&(M.instanceColor.needsUpdate=!0),n.add(M),r.push(_,S);const C=new An(1,10),A=new $t({color:328460,transparent:!0,opacity:.22,depthWrite:!1}),I=new Je(C,A,w);I.frustumCulled=!1;for(let Z=0;Z<w;Z++){M.getMatrixAt(Z,m.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale);const lt=Math.max(m.scale.x,m.scale.z)||.1;m.position.y=.025,m.rotation.set(-Math.PI/2,0,0),m.scale.setScalar(lt*.95),m.updateMatrix(),I.setMatrixAt(Z,m.matrix)}I.instanceMatrix.needsUpdate=!0,n.add(I),r.push(C,A);const k=new Vn(1,0),B=(Z,lt,Lt)=>{const D=new _n({color:lt,specular:16777215,shininess:90,emissive:Lt,transparent:!0,opacity:.92,flatShading:!0}),zt=new Je(k,D,Z);zt.frustumCulled=!1;for(let Vt=0;Vt<Z;Vt++){const[le,ut]=y(4,68),Kt=x(.4,1.1);m.position.set(le,Kt*.32,ut),m.rotation.set(x(-.25,.25),e()*Qi,x(-.25,.25)),m.scale.set(x(.13,.26),Kt,x(.13,.26)),m.updateMatrix(),zt.setMatrixAt(Vt,m.matrix)}return zt.instanceMatrix.needsUpdate=!0,n.add(zt),r.push(D),zt};B(26,8018646,3085928),B(14,5224152,1327710);const L=new ze(.17,.26,1,6,1,!1);Qd(L,8024726,1183266);const G=new _n({color:16777215,vertexColors:!0,specular:1709608,shininess:6,flatShading:!0}),W=18,z=new Je(L,G,W);z.frustumCulled=!1;for(let Z=0;Z<W;Z++){const[lt,Lt]=y(16,72),D=x(.5,1.5);m.position.set(lt,D*.5-.06,Lt),m.rotation.set(x(-.06,.06),e()*Qi,x(-.06,.06)),m.scale.set(x(.85,1.2),D,x(.85,1.2)),m.updateMatrix(),z.setMatrixAt(Z,m.matrix)}z.instanceMatrix.needsUpdate=!0,n.add(z),r.push(L,G);const at=new ee(1,6,5),$=new $t({color:8057040,transparent:!0,opacity:.5,blending:Qt,depthWrite:!1,toneMapped:!1}),et=26,rt=new Je(at,$,et);rt.frustumCulled=!1;for(let Z=0;Z<et;Z++){const[lt,Lt]=y(3,62),D=x(.09,.2);m.position.set(lt,x(.04,.2),Lt),m.rotation.set(0,0,0),m.scale.set(D*x(1,1.8),D*x(.6,1.2),D*x(1,1.8)),m.updateMatrix(),rt.setMatrixAt(Z,m.matrix)}rt.instanceMatrix.needsUpdate=!0,n.add(rt),r.push(at,$);const Rt=$s(),qt=20,J=new un(1,1),pt=new $t({map:Rt,color:16777215,transparent:!0,opacity:.16,blending:Qt,depthWrite:!1,toneMapped:!1,side:Se}),wt=new Je(J,pt,qt);wt.frustumCulled=!1,wt.renderOrder=1;const Bt=[];for(let Z=0;Z<qt;Z++){const[lt,Lt]=y(0,52),D=x(2.2,5.5),zt=new Ot(e()>.55?9403391:7317759);zt.multiplyScalar(x(.25,.6)),wt.setColorAt(Z,zt),Bt.push({x:lt,z:Lt,size:D,phase:e()*Qi,speed:x(.04,.12),rot:e()*Qi}),m.position.set(lt,.16,Lt),m.rotation.set(-Math.PI/2,0,e()*Qi),m.scale.setScalar(D),m.updateMatrix(),wt.setMatrixAt(Z,m.matrix)}wt.instanceMatrix.needsUpdate=!0,wt.instanceColor&&(wt.instanceColor.needsUpdate=!0),n.add(wt),r.push(J,pt);const mt=150,Ft=new Float32Array(mt*3),Me=new Float32Array(mt*3),Ut=new Float32Array(mt*3);for(let Z=0;Z<mt;Z++){const[lt,Lt]=y(0,34);Ft[Z*3]=lt,Ft[Z*3+1]=x(.1,3.2),Ft[Z*3+2]=Lt,Ut[Z*3]=x(-.06,.06),Ut[Z*3+1]=x(.03,.14),Ut[Z*3+2]=x(-.06,.06);const D=new Ot(e()>.5?14208255:11069695);D.multiplyScalar(x(.3,.8)),Me[Z*3]=D.r,Me[Z*3+1]=D.g,Me[Z*3+2]=D.b}const re=new be;re.setAttribute("position",new Xe(Ft,3)),re.setAttribute("color",new Xe(Me,3));const de=new po({size:.11,map:Rt,vertexColors:!0,transparent:!0,opacity:.75,blending:Qt,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}),ie=new Vc(re,de);ie.frustumCulled=!1,n.add(ie),r.push(re,de);let se=0;function Pe(Z,lt){se+=Z;for(let zt=0;zt<qt;zt++){const Vt=Bt[zt],le=Vt.x+Math.sin(se*Vt.speed+Vt.phase)*3.2,ut=Vt.z+Math.cos(se*Vt.speed*.8+Vt.phase)*2.6;m.position.set(le,.16+Math.sin(se*Vt.speed*1.6+Vt.phase)*.05,ut),m.rotation.set(-Math.PI/2,0,Vt.rot+se*Vt.speed*.4);const Kt=1+Math.sin(se*Vt.speed*2.2+Vt.phase)*.12;m.scale.setScalar(Vt.size*Kt),m.updateMatrix(),wt.setMatrixAt(zt,m.matrix)}wt.instanceMatrix.needsUpdate=!0;const Lt=lt?lt.position.x:0,D=lt?lt.position.z:0;for(let zt=0;zt<mt;zt++)Ft[zt*3]+=Ut[zt*3]*Z,Ft[zt*3+1]+=Ut[zt*3+1]*Z,Ft[zt*3+2]+=Ut[zt*3+2]*Z,Ft[zt*3+1]>3.4&&(Ft[zt*3]=Lt+(e()-.5)*26,Ft[zt*3+1]=.06,Ft[zt*3+2]=D+(e()-.5)*26);re.attributes.position.needsUpdate=!0}function Ce(){r.forEach(Z=>{var lt;return(lt=Z.dispose)==null?void 0:lt.call(Z)}),J.dispose(),pt.dispose(),re.dispose(),de.dispose(),n.removeFromParent()}function Le(Z){var lt,Lt;Z&&(l.color.setHex((lt=Z.floor)!=null?lt:16777215),d.color.setHex((Lt=Z.sigil)!=null?Lt:9137407))}return{group:n,floor:c,update:Pe,dispose:Ce,tint:Le}}const Of=Math.PI*2;class jd{constructor(t,{count:e=240,texture:n=null,size:s=1}={}){const r=new un(s,s),a=new $t({map:n||$s(),transparent:!0,opacity:1,blending:Qt,depthWrite:!1,depthTest:!0,toneMapped:!1,side:Se});this.mesh=new Je(r,a,e),this.mesh.instanceMatrix.setUsage(Tn),this.mesh.frustumCulled=!1,this.mesh.count=0,this.mesh.instanceColor=new vi(new Float32Array(e*3),3),this.mesh.instanceColor.setUsage(Tn),this.mesh.renderOrder=3,t.add(this.mesh),this.count=e,this.nodes=Array.from({length:e},()=>({life:0,max:1,x:0,y:0,z:0,size:1,r:1,g:1,b:1,spin:0,rot:0})),this.cursor=0,this._dummy=new Re}emit(t,e,n,s,r,a=.25,o=0){const l=this.nodes[this.cursor];this.cursor=(this.cursor+1)%this.count;const c=Zc(r);return l.life=a,l.max=a,l.x=t,l.y=e,l.z=n,l.size=s,l.r=c.r,l.g=c.g,l.b=c.b,l.spin=o,l.rot=Math.random()*Of,l}update(t,e){const n=this._dummy;let s=0;const r=e.quaternion;for(let a=0;a<this.count;a++){const o=this.nodes[a];if(o.life<=0||(o.life-=t,o.life<=0))continue;const l=o.life/o.max,c=o.spin?1+(1-l)*1.2:l,h=o.size*(.35+.65*(o.spin?1:Math.pow(l,.55)));n.position.set(o.x,o.y,o.z),n.quaternion.copy(r),o.spin&&n.rotateZ(o.rot+(1-l)*1.6),n.scale.setScalar(Math.max(1e-4,h*(o.spin?c:1))),n.updateMatrix(),this.mesh.setMatrixAt(s,n.matrix);const d=o.spin?l:Math.pow(l,1.35);this.mesh.instanceColor.setXYZ(s,o.r*d,o.g*d,o.b*d),s++}this.mesh.count=s,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}clear(){this.nodes.forEach(t=>t.life=0),this.mesh.count=0}}class SM{constructor(t,{slots:e=10}={}){const n=new un(1,1),s=Ff(),r=kf();this.slots=[];for(let a=0;a<e;a++){const o=new oe;o.rotation.x=-Math.PI/2,o.visible=!1,o.renderOrder=2;const l=(u,f)=>{const p=new N(n,new $t({map:u,transparent:!0,opacity:f,blending:Qt,depthWrite:!1,depthTest:!0,toneMapped:!1,side:Se}));return o.add(p),p},c=l(r,0),h=l(s,0),d=l(s,0);t.add(o),this.slots.push({group:o,wake:c,rim:h,echo:d,life:0,max:1,from:.3,to:1,radius:1,width:.4})}this.ringGeo=n,this.ringTex=s,this.discTex=r}spawn(t,e,n,s,r,a=.4){const o=this.slots.find(c=>c.life<=0)||this.slots[0];o.life=s,o.max=s,o.radius=r,o.width=a,o.group.visible=!0,o.group.position.set(t,.05,e),o.group.rotation.z=Math.random()*Of;const l=Zc(n);return o.rim.material.color.copy(l),o.echo.material.color.copy(l).multiplyScalar(.72),o.wake.material.color.copy(l).multiplyScalar(.5),o.rim.material.opacity=.9,o.echo.material.opacity=.6,o.wake.material.opacity=.35,o.group.scale.setScalar(.001),o}update(t){for(const e of this.slots){if(e.life<=0)continue;if(e.life-=t,e.life<=0){e.group.visible=!1;continue}const n=1-e.life/e.max,s=Math.pow(n,.58),r=e.from+(e.radius-e.from)*s;e.group.scale.setScalar(r),e.group.rotation.z+=t*.35;const a=Math.pow(1-n,1.35);e.rim.material.opacity=.95*a,e.echo.material.opacity=.55*Math.pow(1-Math.min(1,n*1.6),1.2),e.echo.scale.setScalar(.72+n*.1),e.wake.material.opacity=.32*Math.pow(1-n,2.2)}}dispose(){for(const t of this.slots)t.rim.material.dispose(),t.echo.material.dispose(),t.wake.material.dispose();this.ringGeo.dispose(),this.ringTex.dispose(),this.discTex.dispose()}}class bM{constructor(t,{slots:e=8}={}){this.geoCache=new Map,this.slots=[];for(let n=0;n<e;n++){const s=new oe;s.visible=!1,s.renderOrder=2;const r=l=>{const c=new N(l,new $t({color:16738876,transparent:!0,opacity:0,blending:Qt,depthWrite:!1,depthTest:!0,toneMapped:!1,side:Se}));return c.rotation.x=Math.PI/2,s.add(c),c},a=r(this._circleGeo(Math.PI*2)),o=r(this._ringGeo(Math.PI*2));t.add(s),this.slots.push({root:s,fill:a,outline:o,life:0,max:1,mode:"circle",radius:1})}}_circleGeo(t){const e=`c${t.toFixed(3)}`;let n=this.geoCache.get(e);return n||(n=new An(1,Math.max(12,Math.ceil(t*14)),Math.PI/2-t/2,t),this.geoCache.set(e,n)),n}_ringGeo(t){const e=`r${t.toFixed(3)}`;let n=this.geoCache.get(e);return n||(n=new Jr(.93,1,Math.max(16,Math.ceil(t*20)),1,Math.PI/2-t/2,t),this.geoCache.set(e,n)),n}spawn(t){var s;const e=this.slots.find(r=>r.life<=0)||this.slots[0],n=Zc((s=t.color)!=null?s:16738876);if(e.life=e.max=Math.max(.15,t.dur||.8),e.mode=t.shape||"circle",e.radius=t.radius||1,e.root.visible=!0,e.root.position.set(t.x,.06,t.z),e.root.rotation.set(0,t.angle||0,0),e.fill.material.color.copy(n),e.outline.material.color.copy(n),e.fill.material.opacity=.08,e.outline.material.opacity=.4,e.mode==="line"){const r=t.length||8,a=t.width||1.6;e.fill.geometry=this._lineGeo(),e.fill.scale.set(a,r,1),e.fill.position.set(0,r/2,0),e.outline.geometry=this._lineGeo(),e.outline.scale.set(a*.16,r,1),e.outline.position.set(0,r/2,0)}else if(e.mode==="cone"){const r=Math.max(.2,Math.min(Math.PI*2,t.arc||1.2));e.fill.geometry=this._circleGeo(r),e.fill.scale.setScalar(e.radius),e.fill.position.set(0,0,0),e.outline.geometry=this._ringGeo(r),e.outline.scale.setScalar(e.radius),e.outline.position.set(0,0,0)}else e.fill.geometry=this._circleGeo(Math.PI*2),e.fill.scale.setScalar(e.radius),e.fill.position.set(0,0,0),e.outline.geometry=this._ringGeo(Math.PI*2),e.outline.scale.setScalar(e.radius),e.outline.position.set(0,0,0);return e}_lineGeo(){let t=this.geoCache.get("line");return t||(t=new un(1,1),this.geoCache.set("line",t)),t}update(t){for(const e of this.slots){if(e.life<=0)continue;if(e.life-=t,e.life<=0){e.root.visible=!1;continue}const n=1-e.life/e.max,s=e.mode==="circle"?1+Math.sin(n*Math.PI)*.02:1;e.root.scale.setScalar(s),e.fill.material.opacity=.07+Math.pow(n,.8)*.3,e.outline.material.opacity=.32+n*.55+Math.sin(n*18)*.06}}clear(){for(const t of this.slots)t.life=0,t.root.visible=!1}dispose(){for(const t of this.slots)t.fill.material.dispose(),t.outline.material.dispose(),t.root.removeFromParent();this.geoCache.forEach(t=>t.dispose()),this.geoCache.clear()}}const tu=new Map;function Zc(i){typeof i!="number"&&(i=16777215);let t=tu.get(i);return t||(t=new Ot(i),tu.set(i,t)),t}const sn=Math.PI*2,gn=(i,t,e)=>i<t?t:i>e?e:i,eu={fire:{main:16734736,hot:16761933,deep:9376256,ground:16742958},ice:{main:3982591,hot:14088191,deep:1000888,ground:8379647},thunder:{main:9389567,hot:14863615,deep:3476136,ground:11633663},forest:{main:6541110,hot:14221194,deep:1333792,ground:9099866},gold:{main:16756736,hot:16771466,deep:9064960,ground:16761402},diamond:{main:7325951,hot:15924223,deep:2060224,ground:13496063},white:{main:16763002,hot:16774882,deep:12085788,ground:16770754},spotted:{main:2285748,hot:14221302,deep:752226,ground:9433820}};function zf(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Kc(i,t,e){const n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);const s=new Wc(n);return s.colorSpace=xn,s.wrapS=s.wrapT=Ln,s}function wM(){return Kc(8,128,i=>{const t=i.createLinearGradient(0,128,0,0);t.addColorStop(0,"rgba(255,255,255,0.98)"),t.addColorStop(.22,"rgba(255,255,255,0.72)"),t.addColorStop(.62,"rgba(255,255,255,0.22)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,8,128)})}function EM(){return Kc(512,512,t=>{t.translate(256,256),t.lineCap="round",t.globalCompositeOperation="lighter";const n=22;for(let r=0;r<n;r++){const a=r/n*sn+(r%2?.05:-.03),o=512*(.34+.14*(r*37%11)/11),l=r%3===0?34:18,c=t.createLinearGradient(Math.cos(a)*512*.03,Math.sin(a)*512*.03,Math.cos(a)*o,Math.sin(a)*o);c.addColorStop(0,"rgba(255,255,255,0.35)"),c.addColorStop(.5,"rgba(255,255,255,0.95)"),c.addColorStop(1,"rgba(255,255,255,0)"),t.strokeStyle=c,t.lineWidth=l,t.beginPath(),t.moveTo(Math.cos(a)*512*.03,Math.sin(a)*512*.03),t.lineTo(Math.cos(a)*o,Math.sin(a)*o),t.stroke()}const s=t.createRadialGradient(0,0,0,0,0,512*.26);s.addColorStop(0,"rgba(255,255,255,0.95)"),s.addColorStop(.38,"rgba(255,255,255,0.32)"),s.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=s,t.beginPath(),t.arc(0,0,512*.26,0,sn),t.fill()})}function TM(){return Kc(512,512,t=>{t.translate(256,256),t.lineCap="round";const n=zf(1234);for(let r=0;r<16;r++){const a=r/16*sn+n()*.2;let o=512*.12,l=Math.cos(a)*o,c=Math.sin(a)*o;t.beginPath(),t.moveTo(l,c);for(let h=0;h<6;h++){o+=512*(.05+n()*.035);const d=(n()-.5)*.5;l=Math.cos(a+d)*o,c=Math.sin(a+d)*o,t.lineTo(l,c)}t.strokeStyle=`rgba(255,255,255,${.5-r*.01})`,t.lineWidth=4,t.stroke()}const s=t.createRadialGradient(0,0,512*.05,0,0,512*.34);s.addColorStop(0,"rgba(255,255,255,0.32)"),s.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=s,t.beginPath(),t.arc(0,0,512*.34,0,sn),t.fill()})}const Ue=i=>1-Math.pow(1-gn(i,0,1),2.2);function AM(i,t,e,n){const s=new oe;s.visible=!1,s.renderOrder=4,i.add(s);const r=x=>new $t({transparent:!0,opacity:0,blending:Qt,depthWrite:!1,depthTest:!0,toneMapped:!1,side:Se,...x}),a=new N(t.plane,r({map:e.rune,color:n.main}));a.rotation.x=-Math.PI/2,a.position.y=.075,s.add(a);const o=new N(t.plane,r({map:e.ray,color:n.main}));o.rotation.x=-Math.PI/2,o.position.y=.09,s.add(o);const l=new N(t.plane,r({map:e.disc,color:n.main}));l.rotation.x=-Math.PI/2,l.position.y=.05,s.add(l);const c=new N(t.plane,r({map:e.crack,color:n.hot}));c.rotation.x=-Math.PI/2,c.position.y=.06,s.add(c);const h=[];for(let x=0;x<4;x++){const y=new N(t.torus,r({color:n.main}));y.rotation.x=Math.PI/2,y.position.y=.12,s.add(y),h.push(y)}const d=[];for(let x=0;x<6;x++){const y=new N(t.flame,r({map:e.pillar,color:n.main}));y.position.y=.5,s.add(y),d.push(y)}const u=[];for(let x=0;x<7;x++){const y=new N(t.spike,r({color:n.hot}));y.visible=!1,s.add(y);const _={angle:0,tilt:0,radius:.2,height:1,delay:0,width:.11,axis:new F(0,0,1)};y.userData=_,u.push(y)}const f=new Je(t.shard,r({color:n.hot}),40);f.frustumCulled=!1,f.count=0,f.instanceMatrix.setUsage(Tn),s.add(f);const p=new N(t.sphere,r({map:e.dot,color:n.hot}));s.add(p);const v=new N(t.dome,r({color:n.main}));s.add(v);const m=new Re,g=Array.from({length:40},()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,s:1,rot:0,spin:0,tilt:0,grav:-9}));return{group:s,rune:a,rays:o,disc:l,crack:c,rings:h,pillars:d,spikes:u,shards:f,core:p,dome:v,dummy:m,shardData:g,kind:null,t:0,dur:0,radius:2,power:1,evolved:0,shardCount:0,ringCount:0,pillarCount:0,spikeCount:0,seed:0,x:0,z:0}}function CM(i,t,e,n){const s=c=>new $t({transparent:!0,opacity:0,blending:Qt,depthWrite:!1,depthTest:!0,toneMapped:!1,side:Se,...c}),r=new oe;r.visible=!1,i.add(r);const a=new N(t.column,s({map:e.pillar,color:n.main}));a.position.y=5,a.scale.set(.2,12,.2),r.add(a);const o=new N(t.torus,s({color:n.main}));o.rotation.x=Math.PI/2,o.position.y=.08,r.add(o);const l=new N(t.sphere,s({map:e.dot,color:n.hot}));return l.scale.setScalar(.5),r.add(l),{group:r,column:a,ring:o,spark:l,t:1,delay:0,dur:.5,radius:1.6,width:.2,height:12,x:0,z:0}}function RM(i,t,e,n){const s=new $t({map:e.rune,color:n.main,transparent:!0,opacity:0,blending:Qt,depthWrite:!1,depthTest:!0,toneMapped:!1,side:Se}),r=new N(t.plane,s);return r.rotation.x=-Math.PI/2,r.position.y=.03,r.visible=!1,i.add(r),{mesh:r,mat:s,t:0,life:0,radius:1,spin:0,kind:null}}class PM{constructor(t,e){this.scene=t,this.element=e,this.pal=eu[e]||eu.white,this.rnd=zf(5370791),this.time=0,this.casts=0,this.tex={rune:Uf(),ring:Ff(),disc:kf(),dot:$s(),pillar:wM(),ray:EM(),crack:TM()},this.geo={plane:new un(1,1),torus:new He(1,.028,6,64),column:new ze(.34,1,1,16,1,!0),flame:new Ve(1,1,12),spike:new Ve(1,1,6),shard:new Ve(.13,.52,5),sphere:new ee(1,14,10),dome:new ee(1,22,12,0,sn,0,Math.PI/2)},this.rigs=Array.from({length:9},()=>AM(t,this.geo,this.tex,this.pal)),this.strikes=Array.from({length:10},()=>CM(t,this.geo,this.tex,this.pal)),this.decals=Array.from({length:14},()=>RM(t,this.geo,this.tex,this.pal)),this.cursor=0}cast(t,e,n,s={}){const r=this.rigs.find(o=>o.t>=o.dur)||this.rigs[this.cursor++%this.rigs.length];this.resetRig(r),this.casts++,r.kind=t,r.x=e,r.z=n,r.t=0,r.radius=s.radius||3,r.power=gn(s.level||1,1,6),r.evolved=s.evolved?1:0;const a=r.power+r.evolved;switch(r.group.position.set(e,0,n),r.group.visible=!0,r.seed=this.rnd()*sn,r.rays.material.color.setHex(this.pal.main),r.crack.material.color.setHex(this.pal.deep),t){case"aura":r.dur=.95,r.ringCount=2,r.pillarCount=Math.min(6,2+a),r.spikeCount=Math.min(7,3+a),this.placeSpikes(r,{radius:.4,height:3.4,tilt:.5,jitter:.5,width:.14}),this.seedShards(r,16+a*4,{speed:3.4+a*.5,up:5,spread:.9,scale:1.15});break;case"blizzard":r.dur=1.3,r.ringCount=4,r.pillarCount=Math.min(6,2+Math.floor(a/2)),r.spikeCount=Math.min(7,4+a),this.placeSpikes(r,{radius:.55,height:4.2,tilt:.62,jitter:.3,width:.13}),this.seedShards(r,20+a*4,{speed:6.2+a*.7,up:2.6,spread:.35,scale:1.35});break;case"chain":r.dur=.62,r.ringCount=2,r.pillarCount=1,r.spikeCount=0,this.seedShards(r,12+a*3,{speed:4.2,up:6.5,spread:.6,scale:.9});for(const[o,l]of s.targets||[])this.strike(o,l,{delay:.05,height:12,width:.15,radius:.62+a*.04});break;case"spores":r.dur=1.6,r.ringCount=2,r.pillarCount=Math.min(6,3+a),r.spikeCount=Math.min(7,2+a),this.placeSpikes(r,{radius:.5,height:2.4,tilt:.55,jitter:.5,width:.11}),this.seedShards(r,14+a*3,{speed:1.7,up:1.2,spread:.55,scale:.9,grav:-.4});break;case"shield":r.dur=1.1,r.ringCount=2,r.pillarCount=Math.min(6,2+a),r.spikeCount=0,this.seedShards(r,14+a*3,{speed:5.2,up:2.8,spread:.45,scale:1});break;case"starburst":r.dur=1,r.ringCount=3,r.pillarCount=Math.min(6,1+Math.floor(a/2)),r.spikeCount=Math.min(7,3+a),this.placeSpikes(r,{radius:.48,height:3.6,tilt:.55,jitter:.35,width:.12}),this.seedShards(r,20+a*4,{speed:8+a*.7,up:2,spread:.25,scale:1.5});break;case"shockwave":r.dur=1.35,r.ringCount=4,r.pillarCount=Math.min(6,3+a),r.spikeCount=0,this.seedShards(r,14+a*3,{speed:3.6,up:3.6,spread:.6,scale:.9,grav:-1.6});break;case"haste":r.dur=1.6,r.ringCount=4,r.pillarCount=2,r.spikeCount=0,this.seedShards(r,16+a*4,{speed:.2,up:.1,spread:0,scale:.95});break;default:r.dur=.6,r.ringCount=2,this.seedShards(r,12,{speed:3,up:2,spread:.5,scale:1});break}return this.setPalette(r),r}setPalette(t){const{main:e,hot:n,deep:s}=this.pal;t.rune.material.color.setHex(e),t.rays.material.color.setHex(e),t.disc.material.color.setHex(e),t.disc.material.color.setHex(e),t.crack.material.color.setHex(s),t.core.material.color.setHex(n),t.dome.material.color.setHex(e);for(const r of t.rings)r.material.color.setHex(e);for(const r of t.pillars)r.material.color.setHex(e);for(const r of t.spikes)r.material.color.setHex(e);t.shards.material.color.setHex(t.kind==="spores"?e:n)}placeSpikes(t,e){const n=t.radius;for(let s=0;s<t.spikes.length;s++){const a=t.spikes[s].userData,o=s/Math.max(1,t.spikes.length)*sn+this.rnd()*e.jitter;a.angle=o,a.radius=n*(e.radius+(this.rnd()-.5)*.18),a.height=e.height*(.7+this.rnd()*.7),a.tilt=e.tilt*(.7+this.rnd()*.6),a.width=e.width||.11,a.delay=this.rnd()*.12,a.axis.set(-Math.sin(o),0,Math.cos(o)).normalize()}}seedShards(t,e,n){var a;const s=Math.min(t.shardData.length,Math.round(e));t.shardCount=s;const r=t.radius;for(let o=0;o<s;o++){const l=t.shardData[o],c=o/s*sn+this.rnd()*.5,h=n.spread?r*(.22+this.rnd()*n.spread):r*.55;l.x=Math.cos(c)*h,l.z=Math.sin(c)*h,l.y=.35+this.rnd()*.5,l.vx=Math.cos(c)*n.speed*(.6+this.rnd()*.8),l.vz=Math.sin(c)*n.speed*(.6+this.rnd()*.8),l.vy=n.up*(.5+this.rnd()*.9),l.s=n.scale*(.75+this.rnd()*.6),l.rot=this.rnd()*sn,l.spin=(this.rnd()-.5)*12,l.tilt=this.rnd()*sn,l.grav=(a=n.grav)!=null?a:-9}}strike(t,e,n={}){const s=this.strikes.find(r=>r.t>=r.dur)||this.strikes[this.cursor++%this.strikes.length];return s.t=0,s.delay=n.delay||0,s.dur=n.dur||.55,s.radius=n.radius||1.6,s.x=t,s.z=e,s.group.position.set(t,0,e),s.group.visible=!0,s.width=n.width||.22,s.height=n.height||14,s.column.scale.set(s.width,s.height,s.width),s.column.position.y=s.height/2,s.column.material.color.setHex(this.pal.main),s.ring.material.color.setHex(this.pal.main),s.spark.material.color.setHex(this.pal.hot),s}decal(t,e,n,s,r=2){const a=this.decals.find(l=>l.t>=l.life)||this.decals[this.cursor++%this.decals.length];a.kind=t,a.t=0,a.life=r,a.radius=s,a.spin=t==="poison"?.5:.22,a.mesh.position.set(e,.03,n),a.mesh.rotation.z=this.rnd()*sn,a.mesh.scale.setScalar(s*2),a.mesh.visible=!0;const o=t==="poison"?8839258:t==="frost"?10479871:t==="holy"?16773336:t==="shadow"?9067775:this.pal.ground;return a.mat.color.setHex(o),a.mat.map=t==="poison"?this.tex.ray:this.tex.rune,a.mat.needsUpdate=!0,a}resetRig(t){t.group.visible=!1,t.rune.material.opacity=0,t.rune.scale.setScalar(.001),t.rays.material.opacity=0,t.rays.scale.setScalar(.001),t.disc.material.opacity=0,t.disc.scale.setScalar(.001),t.crack.material.opacity=0,t.crack.scale.setScalar(.001);for(const e of t.rings)e.material.opacity=0,e.scale.setScalar(.001),e.rotation.set(Math.PI/2,0,0),e.position.set(0,.12,0);for(const e of t.pillars)e.material.opacity=0,e.scale.set(.001,.001,.001),e.position.set(0,.5,0),e.rotation.set(0,0,0);for(const e of t.spikes)e.visible=!1,e.material.opacity=0;t.core.material.opacity=0,t.core.scale.setScalar(.001),t.dome.material.opacity=0,t.dome.scale.setScalar(.001),t.shards.count=0,t.shardCount=0,t.ringCount=0,t.pillarCount=0,t.spikeCount=0}update(t){this.time+=t;for(const e of this.rigs){if(e.t>=e.dur){e.group.visible&&(e.group.visible=!1,e.shards.count=0);continue}e.t+=t;const n=gn(e.t/e.dur,0,1);(nu[e.kind]||nu.aura)(this,e,n,t),this.updateSpikes(e,n),this.updateShards(e,t,n)}for(const e of this.strikes){if(e.t>=e.dur){e.group.visible&&(e.group.visible=!1);continue}e.t+=t;const n=e.t-e.delay;if(n<0)continue;const s=gn(n/(e.dur-e.delay),0,1),r=Math.exp(-n*10);e.column.material.opacity=.9*r+.1*(1-s);const a=e.height*(.5+.5*Ue(s)),o=e.width*(1+(1-s)*.7);e.column.scale.set(o,a,o),e.column.position.y=a/2,e.ring.material.opacity=.95*(1-s),e.ring.scale.setScalar(e.radius*(.35+Ue(s)*.9)),e.ring.rotation.z+=t*2.4,e.spark.material.opacity=Math.exp(-n*12),e.spark.scale.setScalar(e.radius*(.22+r*.45))}for(const e of this.decals){if(e.t>=e.life){e.mesh.visible&&(e.mesh.visible=!1);continue}e.t+=t;const n=e.t/e.life,s=Math.min(1,e.t/.15)*(1-Math.pow(n,3));e.mat.opacity=.5*s*(.85+Math.sin(this.time*(e.kind==="poison"?6:3))*.15),e.mesh.rotation.z+=t*e.spin}}updateSpikes(t,e){for(let n=0;n<t.spikeCount;n++){const s=t.spikes[n],r=s.userData,a=gn((e-r.delay)/.32,0,1);if(a<=0){s.visible=!1;continue}s.visible=!0;const o=Math.sin(Math.PI*Math.min(1,a*1.6))*.6+.4,l=r.height*Ue(a)*(1-e*.15),c=Math.max(.04,r.radius*(r.width||.11));s.position.set(Math.cos(r.angle)*r.radius,l/2*Math.cos(r.tilt),Math.sin(r.angle)*r.radius),s.scale.set(c*o,Math.max(.001,l),c*o),s.quaternion.setFromAxisAngle(r.axis,r.tilt),s.material.opacity=.95*Math.pow(1-e,1.15)}}updateShards(t,e,n){var o;if(!t.shardCount){t.shards.count=0;return}const s=t.dummy,r=1-Math.pow(n,2);let a=0;for(let l=0;l<t.shardCount;l++){const c=t.shardData[l];if(t.kind==="haste"){const d=c.rot+this.time*8,u=t.radius*(.6+l%3*.16);c.x=Math.cos(d)*u,c.z=Math.sin(d)*u,c.y=.4+l%5*.5+n*1.8}else c.x+=c.vx*e,c.z+=c.vz*e,c.y+=c.vy*e,c.vy+=((o=c.grav)!=null?o:-9)*e,c.y<.1&&(c.y=.1,c.vy=0,c.vx*=.86,c.vz*=.86);s.position.set(c.x,c.y,c.z),s.rotation.set(c.tilt+this.time*c.spin,c.rot+this.time*c.spin*.7,0);const h=c.s*(.55+r*.6);s.scale.setScalar(Math.max(1e-4,h)),s.updateMatrix(),t.shards.setMatrixAt(a++,s.matrix)}t.shards.count=a,t.shards.instanceMatrix.needsUpdate=!0}clear(){for(const t of this.rigs)t.t=t.dur,t.group.visible=!1,t.shards.count=0;for(const t of this.strikes)t.t=t.dur,t.group.visible=!1;for(const t of this.decals)t.t=t.life,t.mesh.visible=!1}info(){return{element:this.element,casts:this.casts,rigs:this.rigs.filter(t=>t.t<t.dur&&t.group.visible).length,strikes:this.strikes.filter(t=>t.t<t.dur&&t.group.visible).length,decals:this.decals.filter(t=>t.t<t.life&&t.mesh.visible).length,shards:this.rigs.reduce((t,e)=>t+(e.t<e.dur?e.shardCount:0),0),spikes:this.rigs.reduce((t,e)=>t+(e.t<e.dur?e.spikeCount:0),0),kinds:this.rigs.filter(t=>t.t<t.dur).map(t=>t.kind)}}dispose(){for(const t of this.rigs){t.group.removeFromParent(),t.rune.material.dispose(),t.rays.material.dispose(),t.disc.material.dispose(),t.crack.material.dispose();for(const e of t.rings)e.material.dispose();for(const e of t.pillars)e.material.dispose();for(const e of t.spikes)e.material.dispose();t.shards.material.dispose(),t.core.material.dispose(),t.dome.material.dispose()}for(const t of this.strikes)t.group.removeFromParent(),t.column.material.dispose(),t.ring.material.dispose(),t.spark.material.dispose();for(const t of this.decals)t.mesh.removeFromParent(),t.mat.dispose();Object.values(this.geo).forEach(t=>t.dispose()),Object.values(this.tex).forEach(t=>{var e;return(e=t.dispose)==null?void 0:e.call(t)})}}function Ii(i,t,e,n=1.15,s=.6){const r=gn(t/.78,0,1);i.rays.material.opacity=.95*Math.pow(1-r,1.5),i.rays.scale.setScalar(i.radius*(.4+Ue(r)*n)),i.rays.rotation.z+=s*e,i.disc.material.opacity=.34*Math.min(1,t/.08)*Math.pow(1-t,1.6),i.disc.scale.setScalar(i.radius*(1+.35*Ue(t))),i.crack.material.opacity=.55*Math.min(1,t/.1)*Math.pow(1-t,1.7),i.crack.scale.setScalar(i.radius*(.7+.55*Ue(t)))}const nu={aura(i,t,e,n){const s=t.radius;Ii(t,e,n,1.1,1.4),t.rune.material.opacity=.55*Math.min(1,e/.1)*Math.pow(1-e,1.3),t.rune.scale.setScalar(s*(1.05+.3*e)),t.rune.rotation.z+=n*1.1;for(let r=0;r<4;r++){const a=gn((e-r*.09)/.85,0,1),o=t.rings[r];o.material.opacity=r<t.ringCount?.7*Math.pow(1-a,1.2):0,o.scale.setScalar(s*(.3+.95*Ue(a))),o.position.y=.1+a*.9,o.rotation.x=Math.PI/2-.08+a*.12}for(let r=0;r<t.pillarCount;r++){const a=t.pillars[r],o=t.seed+r/t.pillarCount*sn,l=s*(.3+r*37%100/240),c=Math.min(1,e/.18),h=(5.5+r%3*1.6)*c*(1-e*.3);a.position.set(Math.cos(o)*l,h/2,Math.sin(o)*l),a.scale.set(s*.07,h,s*.07),a.material.opacity=.8*c*Math.pow(1-e,1.05),a.rotation.y+=n*(2+r*.4)}t.core.material.opacity=Math.exp(-e*9),t.core.position.set(0,.7,0),t.core.scale.setScalar(s*(.32+e*.6)),t.dome.material.opacity=0},blizzard(i,t,e,n){const s=t.radius;Ii(t,e,n,1.2,.5),t.rune.material.opacity=.6*Math.min(1,e/.12)*Math.pow(1-e,1.1),t.rune.scale.setScalar(s*(.95+.4*Ue(e))),t.rune.rotation.z-=n*.6;for(let r=0;r<4;r++){const a=gn((e-r*.12)/.82,0,1),o=t.rings[r];o.material.opacity=r<t.ringCount?.75*Math.pow(1-a,1.35):0,o.scale.setScalar(s*(.25+1.1*Ue(a))),o.position.y=.12+a*.22,o.rotation.x=Math.PI/2}for(let r=0;r<t.pillarCount;r++){const a=t.pillars[r],o=t.seed+r/t.pillarCount*sn+.6,l=Math.min(1,e/.16);a.position.set(Math.cos(o)*s*.62,3,Math.sin(o)*s*.62),a.scale.set(s*.06,6*l*(1-e*.35),s*.06),a.material.opacity=.65*l*Math.pow(1-e,1.4)}t.dome.material.opacity=.24*Math.pow(1-e,1.7),t.dome.scale.setScalar(s*(.35+Ue(e)*.9)),t.core.material.opacity=.85*Math.exp(-e*9),t.core.position.set(0,.5,0),t.core.scale.setScalar(s*(.3+e*.45))},chain(i,t,e,n){const s=t.radius;Ii(t,e,n,.9,5.5),t.rune.material.opacity=.85*Math.exp(-e*4.5),t.rune.scale.setScalar(s*(.45+Ue(e)*.6)),t.rune.rotation.z+=n*4;for(let o=0;o<4;o++){const l=gn((e-o*.07)/.7,0,1),c=t.rings[o];c.material.opacity=o<t.ringCount?.9*Math.pow(1-l,1.6):0,c.scale.setScalar(s*(.28+.82*Ue(l))),c.position.y=.12+l*.55}const r=t.pillars[0],a=16*Math.min(1,e/.1);r.position.set(0,a/2,0),r.scale.set(s*.13,a,s*.13),r.material.opacity=.95*Math.exp(-e*7),t.core.material.opacity=Math.exp(-e*10),t.core.position.set(0,1,0),t.core.scale.setScalar(s*(.3+e*.7)),t.dome.material.opacity=0},spores(i,t,e,n){const s=t.radius;Ii(t,e,n,1.15,.35),t.rune.material.opacity=.5*Math.min(1,e/.15)*Math.pow(1-e,.9),t.rune.scale.setScalar(s*(1+.32*e)),t.rune.rotation.z+=n*.4;for(let r=0;r<4;r++){const a=gn((e-r*.16)/.86,0,1),o=t.rings[r];o.material.opacity=r<t.ringCount?.6*Math.pow(1-a,1.2):0,o.scale.setScalar(s*(.32+1*Ue(a))),o.position.y=.1+a*.28}for(let r=0;r<t.pillarCount;r++){const a=t.pillars[r],o=t.seed+r/t.pillarCount*sn,l=s*(.22+r*53%100/210),c=Math.min(1,e/.32);a.position.set(Math.cos(o)*l,1.7,Math.sin(o)*l),a.scale.set(s*.09,3.4*c*(1-e*.25),s*.09),a.material.opacity=.42*c*Math.pow(1-e,1.15)}t.core.material.opacity=.55*Math.sin(Math.PI*Math.min(1,e*1.4)),t.core.position.set(0,.6,0),t.core.scale.setScalar(s*(.45+e*.4)),t.dome.material.opacity=0},shield(i,t,e,n){const s=t.radius;Ii(t,e,n,1,1.2),t.rune.material.opacity=.62*Math.min(1,e/.1)*Math.pow(1-e,1.2),t.rune.scale.setScalar(s*(.85+.4*Ue(e))),t.rune.rotation.z-=n*1.3;for(let r=0;r<4;r++){const a=gn((e-r*.11)/.76,0,1),o=t.rings[r];o.material.opacity=r<t.ringCount?.85*Math.pow(1-a,1.25):0,o.scale.setScalar(s*(.4+.82*Ue(a))),o.position.y=.12+a*.45}t.dome.material.opacity=.34*Math.sin(Math.PI*Math.min(1,e*1.1)),t.dome.scale.setScalar(s*(.5+Ue(e)*.6));for(let r=0;r<t.pillarCount;r++){const a=t.pillars[r],o=t.seed+r/Math.max(1,t.pillarCount)*sn+e*1.5,l=Math.min(1,e/.18),c=12*l*(1-e*.3);a.position.set(Math.cos(o)*s*.42,c/2,Math.sin(o)*s*.42),a.scale.set(s*.07,c,s*.07),a.material.opacity=.7*l*Math.pow(1-e,1.15)}t.core.material.opacity=.9*Math.exp(-e*7),t.core.position.set(0,.8,0),t.core.scale.setScalar(s*(.35+e*.45))},starburst(i,t,e,n){const s=t.radius;Ii(t,e,n,1.25,3.2),t.rune.material.opacity=.7*Math.min(1,e/.08)*Math.pow(1-e,1.1),t.rune.scale.setScalar(s*(.8+.5*Ue(e))),t.rune.rotation.z+=n*3;for(let r=0;r<4;r++){const a=gn((e-r*.08)/.76,0,1),o=t.rings[r];o.material.opacity=r<t.ringCount?.8*Math.pow(1-a,1.3):0,o.scale.setScalar(s*(.25+.95*Ue(a))),o.position.y=.12+a*.6}for(let r=0;r<t.pillarCount;r++){const a=t.pillars[r],o=t.seed+r/t.pillarCount*sn,l=Math.min(1,e/.14),c=9*l*(1-e*.45);a.position.set(Math.cos(o)*s*.5,c/2,Math.sin(o)*s*.5),a.scale.set(s*.06,c,s*.06),a.material.opacity=.7*l*Math.pow(1-e,1.25)}t.dome.material.opacity=.18*Math.exp(-e*5),t.dome.scale.setScalar(s*(.55+Ue(e)*.5)),t.core.material.opacity=Math.exp(-e*8),t.core.position.set(0,.9,0),t.core.scale.setScalar(s*(.3+e*.75))},shockwave(i,t,e,n){const s=t.radius;Ii(t,e,n,1.2,.9),t.rune.material.opacity=.65*Math.min(1,e/.12)*Math.pow(1-e,1.1),t.rune.scale.setScalar(s*(.85+.45*Ue(e))),t.rune.rotation.z+=n*.9;for(let r=0;r<4;r++){const a=gn((e-r*.12)/.82,0,1),o=t.rings[r];o.material.opacity=r<t.ringCount?.8*Math.pow(1-a,1.4):0,o.scale.setScalar(s*(.3+1.05*Ue(a))),o.position.y=.12+a*.32}for(let r=0;r<t.pillarCount;r++){const a=t.pillars[r],o=t.seed+r/t.pillarCount*sn,l=r*.05,c=gn((e-l)/.5,0,1),h=18*Math.min(1,c*2.4)*(1-c*.15);a.position.set(Math.cos(o)*s*.68,h/2,Math.sin(o)*s*.68),a.scale.set(s*.075,h,s*.075),a.material.opacity=.85*Math.pow(1-c,1.1)}t.dome.material.opacity=.22*Math.pow(1-e,1.5),t.dome.scale.setScalar(s*(.4+Ue(e)*.95)),t.core.material.opacity=Math.exp(-e*7),t.core.position.set(0,.8,0),t.core.scale.setScalar(s*(.35+e*.5))},haste(i,t,e,n){const s=t.radius;Ii(t,e,n,.95,4.2),t.rune.material.opacity=.55*Math.min(1,e/.1)*Math.pow(1-e,1.2),t.rune.scale.setScalar(s*(.85+.5*Ue(e))),t.rune.rotation.z+=n*4;for(let r=0;r<4;r++){const a=t.rings[r],o=gn((e-r*.12)/.86,0,1),l=s*(.45+.6*Ue(o))*(1-r*.1);a.scale.setScalar(l),a.position.y=.25+r*.5+e*2.6,a.rotation.x=Math.PI/2-.26+Math.sin(i.time*3.2+r)*.07,a.rotation.z=i.time*(2.6+r*.7),a.material.opacity=.72*Math.pow(1-o,1.1)}for(let r=0;r<t.pillarCount;r++){const a=t.pillars[r],o=t.seed+e*5+r*Math.PI,l=4*(1-e*.4);a.position.set(Math.cos(o)*s*.55,l/2,Math.sin(o)*s*.55),a.scale.set(s*.06,l,s*.06),a.material.opacity=.5*Math.pow(1-e,1.2)}t.core.material.opacity=.45*Math.sin(Math.PI*Math.min(1,e*2)),t.core.position.set(0,.7,0),t.core.scale.setScalar(s*(.3+e*.4)),t.dome.material.opacity=0}},Jc=9999,LM=10,IM=1.5,DM=4,NM=.22,UM=.12,FM=.1,lo=["goblin-king","bone-knight","magma-golem","storm-wyvern","frost-lich","abyss-hydra","dune-scorpion","thunder-griffin","iron-titan","void-dragon"],Qc={"goblin-king":"고블린 대왕","bone-knight":"해골 기사","magma-golem":"용암 골렘","storm-wyvern":"폭풍 와이번","frost-lich":"서리 리치","abyss-hydra":"심연의 히드라","dune-scorpion":"사막 스콜피온 킹","thunder-griffin":"천둥 그리핀","iron-titan":"강철 타이탄","void-dragon":"공허 드래곤 로드"},iu=[{id:"ruins",ko:"고대 폐허",sky:1183786,fog:1183786,hemiSky:12562687,hemiGround:1709360,key:16773344,rim:8019199,floor:16777215,sigil:9137407,accent:"#8b6cff",accentHex:9137407},{id:"ember",ko:"불의 협곡",sky:1772562,fog:1772562,hemiSky:16760976,hemiGround:2756108,key:16767408,rim:16738876,floor:16767432,sigil:16742972,accent:"#ff8a4c",accentHex:16742972},{id:"frost",ko:"서리 왕국",sky:857896,fog:857896,hemiSky:14085375,hemiGround:1055790,key:15398655,rim:5224152,floor:14479615,sigil:8050943,accent:"#7ad8ff",accentHex:8050943},{id:"storm",ko:"뇌운 고원",sky:1314854,fog:1314854,hemiSky:13681919,hemiGround:1314858,key:15788287,rim:10119935,floor:15129855,sigil:11570431,accent:"#b08cff",accentHex:11570431},{id:"abyss",ko:"심연 회랑",sky:528408,fog:528408,hemiSky:10471640,hemiGround:397338,key:13166847,rim:3116943,floor:13164776,sigil:5232832,accent:"#4fd8c0",accentHex:5232832},{id:"void",ko:"공허의 왕좌",sky:656402,fog:656402,hemiSky:16754896,hemiGround:1311759,key:16767212,rim:16727183,floor:16767210,sigil:16731540,accent:"#ff4d94",accentHex:16731540}],kM=["고대의 문","무너진 광장","이끼 낀 회랑","폐허의 제단","폐허의 군주","불씨 협곡","용암 굽이","재의 계단","화염 성채","불의 왕좌","서리 관문","얼어붙은 호수","빙결의 탑","눈보라 성채","서리의 여왕","뇌운 고원","번개 협로","폭풍의 첨탑","천둥 신전","폭풍의 군주","심연 회랑","가라앉은 성","그림자 미궁","심연의 제단","심해의 왕좌","공허의 입구","부서진 차원","종말의 계단","공허의 성좌","드래곤의 왕좌"],OM={slime:i=>Math.max(2.2,7-i*.16),bat:i=>i>=1?2+Math.min(2,i*.07):0,goblin:i=>i>=2?2.6+Math.min(1.4,(i-2)*.06):0,imp:i=>i>=4?1.6+Math.min(2.2,(i-4)*.1):0,skeleton:i=>i>=6?2.4:0,orc:i=>i>=9?2+Math.min(1.6,(i-9)*.09):0,wisp:i=>i>=11?1.6+Math.min(1.8,(i-11)*.1):0,gargoyle:i=>i>=13?1.8+Math.min(1,(i-13)*.08):0,knight:i=>i>=16?1.4+Math.min(1.6,(i-16)*.1):0,golem:i=>i>=18?.2+Math.min(.8,(i-18)*.06):0},zM=["slime","bat","goblin","imp","skeleton","orc","wisp","gargoyle","knight","golem"];function BM(i,t){if(!t.length)return null;const e=t.filter(([r])=>r!=="slime"),n=e.length?e:t;return{type:n[(i*5+1)%n.length][0],mult:1.9}}function GM(i){const t=zM.map(n=>[n,OM[n](i)]).filter(([,n])=>n>0),e=BM(i,t);if(e)for(const n of t)n[0]===e.type&&(n[1]*=e.mult);return{pool:t,flavor:e}}function Bf(i){const t=Math.max(1,Math.floor(Number(i)||1));return lo[(t-1)%lo.length]}function jc(i){const t=Math.max(1,Math.floor(Number(i)||1));return Math.floor((t-1)/LM)}function yc(i){return Math.pow(IM,jc(i))}function Gf(i){return Math.min(DM,yc(i))}function HM(i){if(jc(i)<=0)return"";const e=Gf(i);return`거대화 ×${String(Number(e.toFixed(3)))}`}function VM(i){const t=Bf(i),e=i<=3?1:i<=6?2:i<=12?3:4,n={1:[.72],2:[.42,.88],3:[.36,.62,.9],4:[.3,.52,.74,.95]}[e],s=lo.filter(o=>o!==t),r=[],a=e-1;for(let o=0;o<a;o++)r.push({kind:s[(i+o*3)%s.length],frac:n[o]});return r.push({kind:t,frac:n[e-1]}),r}const WM=(i,t,e)=>i<t?t:i>e?e:i,fl=new Map;function XM(i){const t=WM(Math.round(Number(i)||1),1,Jc);if(fl.has(t))return fl.get(t);const e=iu[Math.min(iu.length-1,Math.floor((t-1)/5))],{pool:n,flavor:s}=GM(t),r=VM(t),a=Math.round(60+Math.min(60,(t-1)*1.5)),o=Bf(t),l=jc(t),c=Gf(t),h=(1+(t-1)*.2)*(1+(yc(t)-1)*.7),d={n:t,level:t,name:kM[t-1]||`${e.ko} ${Math.floor((t-1)/5)+1}장`,theme:e,duration:a,waveCount:5+Math.floor(t/2),pool:n,flavor:s?s.type:null,bossPlan:r,bossTimes:r.map(u=>Math.round(a*u.frac)),bossKind:o,bossCycle:l,bossScale:c,bossScaleRaw:yc(t),bossCycleLabel:HM(t),hpMul:1+(t-1)*NM,dmgMul:1+Math.min(8,(t-1)*UM),speedMul:1+Math.min(.32,(t-1)*.008),bossHpMul:h,bossDmgMul:1+Math.min(8,(t-1)*FM),maxEnemies:Math.min(420,110+t*7),batch:Math.min(12,3+Math.floor(t/3)),spawnInterval:Math.max(.16,.62-t*.012),goldMul:1+(t-1)*.18,gemMul:1+(t-1)*.12,firstClearGems:12+t*3};return d.bossNames=r.map(u=>Qc[u.kind]),d.desc=`${e.ko} · ${a}초 · 보스 ${r.length} · 군단 ${d.batch}기 동시 습격`,fl.set(t,d),d}const In=XM,su={"goblin-king":[{id:"slam",name:"철퇴 내려찍기",shape:"circle",radius:3,windup:.95,active:.24,recover:.55,cd:3.4,dmgMul:1.3,effect:"slam",range:8,color:16756813},{id:"leap",name:"분노의 도약",shape:"circle",radius:3.4,windup:.8,active:.52,recover:.62,cd:5.2,dmgMul:1.55,effect:"leap",range:22,color:16747068},{id:"summon",name:"부하 소환",shape:"none",windup:1.05,active:.2,recover:.5,cd:8,effect:"summon",minions:[["goblin",3],["bat",2]],range:99,color:9355861}],"bone-knight":[{id:"sweep",name:"대검 휘두르기",shape:"cone",arc:2,radius:3.6,windup:.72,active:.28,recover:.5,cd:2.9,dmgMul:1.2,effect:"sweep",range:6,color:6742271},{id:"dash",name:"돌진 베기",shape:"line",length:10,width:1.7,windup:.75,active:.42,recover:.55,cd:4.8,dmgMul:1.45,effect:"dash",range:18,color:10478847},{id:"wave",name:"원거리 검기",shape:"cone",arc:1.1,radius:9,windup:.9,active:.25,recover:.5,cd:5.4,dmgMul:.62,effect:"volley",shots:5,spread:.5,bulletSpeed:6.6,range:16,color:6742271}],"magma-golem":[{id:"dualslam",name:"양팔 내려찍기",shape:"circle",radius:2.7,windup:1,active:.3,recover:.6,cd:3.1,dmgMul:1.35,effect:"dualslam",range:7,color:16734738},{id:"eruption",name:"용암 폭발",shape:"multi",radius:2,windup:1.2,active:.6,recover:.6,cd:6,dmgMul:.9,effect:"eruption",strikes:5,range:16,color:16742958},{id:"spin",name:"회전 화염탄",shape:"none",windup:.85,active:1.5,recover:.6,cd:5.6,dmgMul:.5,effect:"spiral",shots:14,bulletSpeed:5.2,range:99,color:16752704}],"storm-wyvern":[{id:"dive",name:"급강하",shape:"line",length:13,width:2.1,windup:.85,active:.45,recover:.65,cd:3.8,dmgMul:1.5,effect:"dash",range:20,color:11570431},{id:"bolts",name:"번개 낙뢰",shape:"multi",radius:1.9,windup:.95,active:.5,recover:.6,cd:4.8,dmgMul:1.05,effect:"eruption",strikes:3,range:16,color:10119935},{id:"gale",name:"폭풍 깃털",shape:"none",windup:.9,active:1.2,recover:.6,cd:5.8,dmgMul:.48,effect:"spiral",shots:16,bulletSpeed:6.2,range:99,color:13215487}],"frost-lich":[{id:"nova",name:"서리 폭발",shape:"circle",radius:5.2,windup:1.15,active:.32,recover:.7,cd:4.4,dmgMul:1.25,effect:"nova",range:99,color:9430783},{id:"spears",name:"빙창 세례",shape:"multi",radius:2,windup:.9,active:.38,recover:.6,cd:3.9,dmgMul:1.25,effect:"eruption",strikes:4,range:14,color:8050943},{id:"blink",name:"순간이동 참격",shape:"cone",arc:1.5,radius:4.2,windup:.8,active:.3,recover:.55,cd:6.2,dmgMul:1.15,effect:"blink",range:99,color:10938623}],"abyss-hydra":[{id:"breath3",name:"삼두 브레스",shape:"cone",arc:1.25,radius:7.5,windup:1,active:.5,recover:.55,cd:3.6,dmgMul:.78,effect:"breath3",shots:3,spread:.5,bulletSpeed:6.4,range:15,color:3790512},{id:"poisonpool",name:"독 웅덩이",shape:"none",windup:1.15,active:.2,recover:.55,cd:6.2,dmgMul:.5,effect:"zone",pools:3,radius:2.2,life:4.2,slow:.6,range:99,color:5232800},{id:"tentacles",name:"촉수 강타",shape:"none",windup:1,active:.3,recover:.6,cd:5.4,dmgMul:1,effect:"ringstrikes",strikes:8,radius:1.6,ring:4.4,range:99,color:3123343}],"dune-scorpion":[{id:"pincer",name:"집게 협공",shape:"cone",arc:2.2,radius:3.4,windup:.7,active:.3,recover:.5,cd:3,dmgMul:1.2,effect:"sweep",range:6,color:16758349},{id:"stingchain",name:"모래 추적 침",shape:"none",windup:.85,active:.2,recover:.55,cd:4.6,dmgMul:.9,effect:"chain",links:4,radius:1.7,gap:.32,range:20,color:16765562},{id:"sinkhole",name:"모래 늪",shape:"none",windup:1.25,active:.2,recover:.6,cd:6.4,dmgMul:.42,effect:"zone",pools:2,radius:3,life:5,slow:.45,range:99,color:14723168}],"thunder-griffin":[{id:"divebomb",name:"낙뢰 강하",shape:"line",length:13,width:2,windup:.8,active:.42,recover:.6,cd:3.5,dmgMul:1.5,effect:"dash",range:22,color:10470655},{id:"chainbolt",name:"연쇄 번개",shape:"none",windup:.9,active:.2,recover:.55,cd:4.4,dmgMul:.85,effect:"chain",links:5,radius:1.6,gap:.24,range:99,color:10930431},{id:"cyclone",name:"회오리 깃털",shape:"none",windup:.9,active:1.4,recover:.6,cd:5.6,dmgMul:.46,effect:"spiral",shots:18,bulletSpeed:6.4,range:99,color:13690111}],"iron-titan":[{id:"stomp",name:"지진 발구르기",shape:"circle",radius:4.4,windup:1,active:.3,recover:.65,cd:3.8,dmgMul:1.15,effect:"shockwave",waves:2,range:99,color:10466504},{id:"lasersweep",name:"회전 레이저",shape:"laser",length:15,width:.9,windup:1,active:2.2,recover:.7,cd:6,dmgMul:.8,effect:"laser",turnRate:1.35,range:99,color:16734794},{id:"missiles",name:"유도 미사일",shape:"none",windup:1,active:.3,recover:.6,cd:5.2,dmgMul:.95,effect:"eruption",strikes:6,radius:1.8,range:99,color:16753229}],"void-dragon":[{id:"voidbreath",name:"공허 브레스",shape:"cone",arc:1.55,radius:8.5,windup:1.05,active:.55,recover:.6,cd:3.9,dmgMul:.82,effect:"breath3",shots:3,spread:.52,bulletSpeed:6.8,range:16,color:13134847},{id:"singularity",name:"특이점",shape:"circle",radius:4,windup:1.2,active:1.4,recover:.7,cd:7,dmgMul:1.4,effect:"pull",pull:6.5,range:99,color:10112511},{id:"rifts",name:"차원 균열",shape:"none",windup:1.05,active:.3,recover:.6,cd:5.8,dmgMul:1,effect:"rift",rifts:5,radius:2,range:99,color:13659135}]};function Hf(i){return su[i]||su["goblin-king"]}const Vf=[{id:"atk",icon:"⚔️",title:"예리한 발톱",desc:"공격력 +22%",max:8,tier:"atk"},{id:"aspd",icon:"💨",title:"폭풍의 날갯짓",desc:"공격속도 +15%",max:8,tier:"speed"},{id:"proj",icon:"🎯",title:"분열하는 숨결",desc:"기본 공격 투사체 +1",max:4,tier:"atk"},{id:"move",icon:"👣",title:"가벼운 발놀림",desc:"이동속도 +12%",max:5,tier:"speed"},{id:"crit",icon:"💥",title:"치명적인 일격",desc:"치명타 확률 +7%",max:5,tier:"crit"},{id:"magnet",icon:"🧲",title:"탐욕의 자석",desc:"경험치 획득 범위 +35%",max:4,tier:"util"},{id:"skill",icon:"✨",title:"속성 각성",desc:"속성 스킬 피해 +25%",max:6,tier:"skill"},{id:"skillSize",icon:"🌊",title:"확산하는 기운",desc:"속성 스킬 범위 +18%",max:4,tier:"skill"},{id:"maxhp",icon:"❤️",title:"굳건한 심장",desc:"최대 체력 +18% · 즉시 회복",max:6,tier:"hp"},{id:"regen",icon:"🌱",title:"재생하는 비늘",desc:"초당 체력 회복 +0.7%",max:4,tier:"hp"},{id:"pierce",icon:"➡️",title:"꿰뚫는 송곳니",desc:"기본 공격 관통 +1",max:3,tier:"atk"},{id:"cdr",icon:"⏱️",title:"가속하는 마나",desc:"속성 스킬 쿨타임 -8%",max:4,tier:"skill"},{id:"gold",icon:"💰",title:"황금의 눈",desc:"골드 +25% · 경험치 +10%",max:4,tier:"util"},{id:"evolve",icon:"🐲",title:"드래곤 각성",desc:"속성 스킬이 진화합니다 (1회)",max:1,minLevel:5,tier:"evolve"}],Wf=Object.fromEntries(Vf.map(i=>[i.id,i])),co=5,$M={aura:"위력 +28% · 범위 +10% · 불기둥 +1",blizzard:"위력 +28% · 범위 +10% · 얼음 파편 +4",chain:"위력 +28% · 연쇄 +1 · 범위 +10%",spores:"위력 +28% · 범위 +10% · 포자 +3",shield:"보호막 +15% · 위력 +28% · 범위 +10%",starburst:"위력 +28% · 광선 +1 · 범위 +10%",shockwave:"위력 +28% · 밀치기 +8% · 범위 +10%",haste:"가속 지속 +0.4초 · 위력 +28% · 범위 +10%"};function qM(i,t){var s;const e=Math.min(co,t+1),n=(s=i==null?void 0:i.skill)==null?void 0:s.kind;return{id:"skillLv",icon:(i==null?void 0:i.icon)||"✨",title:(i==null?void 0:i.skillName)||"속성 스킬",desc:$M[n]||"위력 +28% · 범위 +10%",lvLabel:`Lv.${t} → ${e}`,tag:i?`${i.ko} 속성`:"속성 스킬",color:(i==null?void 0:i.color)||"#ffd35c",max:co,tier:"element",element:!0}}function YM(i,t,e=Math.random,n=3,s={}){const r=Vf.filter(c=>!((i[c.id]||0)>=c.max||c.minLevel&&t<c.minLevel)),a=[];if(s.elementMeta){const c=1+(i.skillLv||0);c<co&&a.push(qM(s.elementMeta,c))}const o=r.find(c=>c.id==="evolve");o&&(a.push(o),r.splice(r.indexOf(o),1));const l=r.slice();for(;a.length<n&&l.length;){const c=Math.floor(e()*l.length);a.push(l.splice(c,1)[0])}for(;a.length<n;)a.push(Wf.gold);return a.slice(0,n)}function ru(i){return Math.round(10+Math.pow(i,1.42)*8)}const ZM={},au=45,KM=76,JM=9.2,QM=15,Os=.62,pl=.55,za=.62,En=.5,We=Math.PI*2,ti=(i,t,e)=>i<t?t:i>e?e:i,Di=(i,t,e)=>i+(t-i)*e,zn=(i,t,e,n)=>{const s=i-e,r=t-n;return s*s+r*r},ou=340,lu={fire:{speed:13,radius:.34,color:16742958,pierce:1,dmg:1,burn:1},ice:{speed:15,radius:.28,color:9430783,pierce:0,dmg:.72,spread:3,slow:.45},thunder:{speed:24,radius:.22,color:13215487,pierce:0,dmg:.85},forest:{speed:14,radius:.26,color:10933118,pierce:1,dmg:.9,homing:6},gold:{speed:9,radius:.5,color:16765788,pierce:2,dmg:1.5},diamond:{speed:27,radius:.2,color:14676991,pierce:2,dmg:1.05,crit:.15},white:{speed:19,radius:.26,color:16770754,pierce:0,dmg:.9,push:2.2},spotted:{speed:16,radius:.3,color:10483164,pierce:0,dmg:.9,bounces:3}};class jM{constructor(t,e,n={}){this.canvas=t,this.overlay=e,this.octx=e.getContext("2d"),this.dragon=n.dragon,this.meta=n.meta,this.sfx=n.sfx,this.perms=n.perms||(this.meta?this.meta.perms:{}),this.onLevelUp=n.onLevelUp||(()=>{}),this.onEnd=n.onEnd||(()=>{}),this.onHud=n.onHud||(()=>{}),this.onEvent=n.onEvent||(()=>{}),this.timeScale=1,this.ok=!1,this.raf=0,this.last=0,this.hudT=0,this.paused=!1,this.ended=!1,this.levelupOpen=!1,this.ready=!1,this.damageNumbers=[],this.pendingLevels=0,this.rng=ny(2654435769);try{this.renderer=new Y_({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.setClearColor(1183786,1),this.renderer.outputColorSpace=xn,this.ok=!0}catch(o){this.ok=!1,this.glError=o;return}this.scene=new tm,this.scene.background=new Ot(1183786),this.scene.fog=new zc(1183786,60,140),this.camera=new Gn(au,1,.1,200),this.camOffset=new F(0,13,10),this.camZoom=1,this.camLook=new F,this.camShake=0;const s=new Jm(12562687,1709360,1.45);this.scene.add(s),this.hemi=s;const r=new Td(16773344,1.85);r.position.set(9,18,7),this.scene.add(r),this.keyLight=r;const a=new Td(8019199,.9);a.position.set(-8,10,-10),this.scene.add(a),this.rimLight=a,this.stage=n.stage||In(1),this.terrain=yM({renderer:this.renderer,scene:this.scene,rng:this.rng}),this.ground=this.terrain.floor,this.applyTheme(this.stage.theme),this.buildHero(),this.buildPools(),this.resetState(),this._boundResize=()=>this.resize(),window.addEventListener("resize",this._boundResize),this.resize(),this.ready=!0}applyTheme(t){var e,n,s;t&&(this.theme=t,this.scene.background&&this.scene.background.setHex(t.sky),this.scene.fog&&this.scene.fog.color.setHex(t.fog),this.hemi&&(this.hemi.color.setHex(t.hemiSky),this.hemi.groundColor.setHex(t.hemiGround)),this.keyLight&&this.keyLight.color.setHex(t.key),this.rimLight&&this.rimLight.color.setHex(t.rim),(e=this.renderer)==null||e.setClearColor(t.sky,1),(s=(n=this.terrain)==null?void 0:n.tint)==null||s.call(n,t))}setStage(t){this.stage=t||this.stage||In(1),this.applyTheme(this.stage.theme);const e=this.stage.bossScale||1;return this.camZoom=1+Math.min(.45,(e-1)*.18),this.ok&&this.resize(),this.stage}get boss(){return this.bosses.find(t=>t.alive)||this.bosses[0]||null}buildHero(){this.hero3d=J_(this.dragon,{scale:1.12*Os}),this.scene.add(this.hero3d.group),this.hero={x:0,z:0,vx:0,vz:0,aim:0,invuln:0,hurtFlash:0,contactCd:0};const t=new N(new An(.62,20),new $t({color:0,transparent:!0,opacity:.38,depthWrite:!1}));t.rotation.x=-Math.PI/2,t.position.y=.02,t.scale.setScalar(Os),this.heroShadow=t,this.scene.add(t);const e=new N(new un(2.6,2.6),new $t({map:Ir(),color:16777215,transparent:!0,opacity:.28,blending:Qt,depthWrite:!1,toneMapped:!1}));e.rotation.x=-Math.PI/2,e.position.y=.03,this.heroGlow=e,this.scene.add(e);const n=new N(new Jr(.86,1,56),new $t({color:16777215,transparent:!0,opacity:0,blending:Qt,side:Se,depthWrite:!1,toneMapped:!1}));n.rotation.x=-Math.PI/2,n.position.y=.04,this.auraRing=n,this.scene.add(n),this.shieldMesh=new N(new ee(1.15,16,12),new $t({color:16765788,transparent:!0,opacity:0,blending:Qt,depthWrite:!1,toneMapped:!1,side:Se})),this.shieldMesh.position.y=1*Os,this.shieldMesh.scale.setScalar(Os),this.scene.add(this.shieldMesh)}buildPools(){this.enemyMeshes={};for(const[f,p]of Object.entries(ji)){const v=new Je(gM(f),fM(f),p.cap);v.instanceMatrix.setUsage(Tn),v.frustumCulled=!1,v.count=0;const m=new Float32Array(p.cap*3).fill(1);v.instanceColor=new vi(m,3),v.instanceColor.setUsage(Tn),this.scene.add(v),this.enemyMeshes[f]=v}const t=pM();this.slimeCoreMesh=new Je(t.geometry,t.material,ji.slime.cap),this.slimeCoreMesh.instanceMatrix.setUsage(Tn),this.slimeCoreMesh.frustumCulled=!1,this.slimeCoreMesh.count=0,this.scene.add(this.slimeCoreMesh);const e=mM();this.slimeFaceMesh=new Je(e.geometry,e.material,ji.slime.cap),this.slimeFaceMesh.instanceMatrix.setUsage(Tn),this.slimeFaceMesh.frustumCulled=!1,this.slimeFaceMesh.count=0,this.slimeFaceMesh.renderOrder=5,this.scene.add(this.slimeFaceMesh);const n=new $t({color:0,transparent:!0,opacity:.24,depthWrite:!1});this.shadowMesh=new Je(new An(.5,12),n,ou+8),this.shadowMesh.instanceMatrix.setUsage(Tn),this.shadowMesh.frustumCulled=!1,this.shadowMesh.count=0,this.scene.add(this.shadowMesh);const s=new nr(1,1),r=new $t({color:16777215,transparent:!0,opacity:.95,blending:Qt,depthWrite:!1,toneMapped:!1});this.projMesh=new Je(s,r,180),this.projMesh.instanceMatrix.setUsage(Tn),this.projMesh.frustumCulled=!1,this.projMesh.count=0,this.projMesh.instanceColor=new vi(new Float32Array(540).fill(1),3),this.scene.add(this.projMesh);const a=new $t({map:$s(),color:16777215,transparent:!0,opacity:.55,blending:Qt,depthWrite:!1,toneMapped:!1,side:Se});this.projGlow=new Je(new un(1,1),a,180),this.projGlow.instanceMatrix.setUsage(Tn),this.projGlow.frustumCulled=!1,this.projGlow.count=0,this.projGlow.instanceColor=new vi(new Float32Array(540).fill(1),3),this.projGlow.renderOrder=2,this.scene.add(this.projGlow),this.bulletMesh=new Je(new nr(1,0),new $t({color:16777215,transparent:!0,opacity:.95,blending:Qt,depthWrite:!1,toneMapped:!1}),180),this.bulletMesh.instanceMatrix.setUsage(Tn),this.bulletMesh.frustumCulled=!1,this.bulletMesh.count=0,this.bulletMesh.instanceColor=new vi(new Float32Array(540).fill(1),3),this.scene.add(this.bulletMesh),this.gemMesh=new Je(new Vn(1,1),new $t({color:16777215,transparent:!0,opacity:.95,blending:Qt,depthWrite:!1,toneMapped:!1}),320),this.gemMesh.instanceMatrix.setUsage(Tn),this.gemMesh.frustumCulled=!1,this.gemMesh.count=0,this.gemMesh.instanceColor=new vi(new Float32Array(320*3).fill(1),3),this.scene.add(this.gemMesh),this.gemGlow=new Je(new un(1,1),new $t({map:$s(),color:16777215,transparent:!0,opacity:.4,blending:Qt,depthWrite:!1,toneMapped:!1,side:Se}),320),this.gemGlow.instanceMatrix.setUsage(Tn),this.gemGlow.frustumCulled=!1,this.gemGlow.count=0,this.gemGlow.instanceColor=new vi(new Float32Array(320*3).fill(1),3),this.gemGlow.renderOrder=2,this.scene.add(this.gemGlow),this.trail=new jd(this.scene,{count:380,texture:$s(),size:1}),this.flare=new jd(this.scene,{count:90,texture:MM(),size:1});const o=420,l=new Float32Array(o*3),c=new Float32Array(o*3);for(let f=0;f<o;f++)l[f*3+1]=-999;const h=new be;h.setAttribute("position",new Xe(l,3)),h.setAttribute("color",new Xe(c,3));const d=new po({size:.22,map:Ir(),vertexColors:!0,transparent:!0,opacity:1,blending:Qt,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1});this.points=new Vc(h,d),this.points.frustumCulled=!1,this.scene.add(this.points),this.particleGeo=h,this.particleMat=d,this.particles=Array.from({length:o},()=>({life:0,max:1,x:0,y:-999,z:0,vx:0,vy:0,vz:0,r:1,g:1,b:1,grav:0})),this.particleCursor=0,this.rings=new SM(this.scene,{slots:10}),this.boltGeo=new be;const u=360;this.boltPos=new Float32Array(u*3),this.boltGeo.setAttribute("position",new Xe(this.boltPos,3)),this.bolts=new um(this.boltGeo,new af({color:14205695,transparent:!0,opacity:0,blending:Qt,depthWrite:!1,toneMapped:!1})),this.bolts.frustumCulled=!1,this.bolts.visible=!1,this.boltLife=0,this.scene.add(this.bolts),this.beams=new oe,this.scene.add(this.beams);for(let f=0;f<16;f++){const p=new N(new Te(.12,.06,1),new $t({color:14676991,transparent:!0,opacity:0,blending:Qt,depthWrite:!1,toneMapped:!1}));p.visible=!1,this.beams.add(p)}this.telegraph=new bM(this.scene,{slots:10}),this.bosses=[]}resetState(){var t,e;this.stage=this.stage||In(1),this.stats=ts(this.dragon,{perms:this.perms,run:{levels:{}}}),(!this.skillfx||this.skillfx.element!==this.stats.element)&&((t=this.skillfx)==null||t.dispose(),this.skillfx=new PM(this.scene,this.stats.element)),this.skillfx.clear(),this.skillCasts=0,this.skillFlash=null,this.levels={},this.time=0,this.wave=1,this.kills=0,this.goldEarned=0,this.gemsEarned=0,this.level=1,this.xp=0,this.xpNeed=ru(1),this.hp=this.stats.maxHp,this.maxHp=this.stats.maxHp,this.shield=0,this.hasteT=0,this.hero.invuln=0,this.hero.hurtFlash=0,this.hero.contactCd=0,this.attackCd=.35,this.skillCd=1.2,this.spawnCd=.4,this.bossIndex=0,this.bossSpawned=0,this.bossesSpawned=0,this.dmgDone=0;for(const n of this.bosses||[])this.removeBossBody(n);this.bosses=[],this.strikes=[],this.chains=[],this.shockwaves=[],this.lasers=[],this.pulls=[],this.clearHazards(),this.hero.slowT=0,(e=this.telegraph)==null||e.clear(),this.enemies=[],this.projectiles=[],this.bullets=[],this.gems=[],this.damageNumbers.length=0,this.pendingLevels=0,this.ended=!1,this.paused=!1,this.levelupOpen=!1,this.moveX=0,this.moveZ=0,this.attackPulse=0,this.keys=new Set,this.gameOverReason=null,this.startedAt=performance.now(),this.auraRing.material.color.setHex(parseInt(this.stats.elementMeta.color.slice(1),16)),this.lastHud=null}resize(){if(!this.ok)return;const t=this.canvas.getBoundingClientRect(),e=Math.max(1,Math.round(t.width||window.innerWidth)),n=Math.max(1,Math.round(t.height||window.innerHeight));this.renderer.setSize(e,n,!1),this.camera.aspect=e/n;const r=Math.max(JM,QM*this.camera.aspect)*(this.camZoom||1)/(2*Math.tan(au*Math.PI/360)*this.camera.aspect),a=KM*Math.PI/180;this.camOffset.set(0,Math.sin(a)*r,Math.cos(a)*r),this.camera.updateProjectionMatrix();const o=Math.min(window.devicePixelRatio||1,2);this.overlay.width=Math.round(e*o),this.overlay.height=Math.round(n*o),this.overlay.style.width=`${e}px`,this.overlay.style.height=`${n}px`,this.vw=e,this.vh=n,this.odpr=o;const l=this.octx;if(l){const c=l.createRadialGradient(e/2,n*.46,Math.min(e,n)*.34,e/2,n*.5,Math.max(e,n)*.74);c.addColorStop(0,"rgba(4,2,12,0)"),c.addColorStop(.68,"rgba(4,2,12,0.18)"),c.addColorStop(1,"rgba(3,1,10,0.72)"),this._vignette=c}this.placeCamera()}placeCamera(){if(!this.ok)return;const t=this.hero||{x:0,z:0};this.camera.position.set(t.x+this.camOffset.x,this.camOffset.y,t.z+this.camOffset.z),this.camLook.set(t.x,0,t.z),this.camera.lookAt(this.camLook),this.camera.updateMatrixWorld()}viewBounds(t=0){const e=this.camera,n=e.position;let s=1/0,r=-1/0,a=1/0,o=-1/0;const l=new F;for(let c=0;c<9;c++){l.set(c%3-1,Math.floor(c/3)-1,.5).unproject(e);const h=l.y-n.y;if(h>-1e-4)continue;const d=-n.y/h,u=n.x+(l.x-n.x)*d,f=n.z+(l.z-n.z)*d;u<s&&(s=u),u>r&&(r=u),f<a&&(a=f),f>o&&(o=f)}return{minX:s-t,maxX:r+t,minZ:a-t,maxZ:o+t,cx:(s+r)/2,cz:(a+o)/2,w:r-s,h:o-a}}ndcOf(t,e,n){return new F(t,e,n).project(this.camera)}offscreenPoint(t=.8,e=2.2){const n=this.viewBounds(),s=Math.max(.001,n.maxX-n.minX),r=Math.max(.001,n.maxZ-n.minZ);let a=this.rng()*2*(s+r);const o=t+this.rng()*e;return a<s?{x:n.minX+a,z:n.minZ-o}:(a-=s,a<s?{x:n.minX+a,z:n.maxZ+o}:(a-=s,a<r?{x:n.maxX+o,z:n.minZ+a}:(a-=r,{x:n.minX-o,z:n.minZ+Math.min(a,r)})))}bindInput(){const t=this.canvas.parentElement||this.canvas;this.pointer={active:!1,id:null,ox:0,oy:0,x:0,y:0};const e=n=>{const s=this.canvas.getBoundingClientRect();return{x:n.clientX-s.left,y:n.clientY-s.top}};this._onDown=n=>{if(this.paused||this.ended)return;const s=e(n);if(this.pointer.active=!0,this.pointer.id=n.pointerId,this.pointer.ox=s.x,this.pointer.oy=s.y,this.pointer.x=s.x,this.pointer.y=s.y,t.setPointerCapture)try{t.setPointerCapture(n.pointerId)}catch{}this.onEvent&&this.onEvent("joystick")},this._onMove=n=>{if(!this.pointer.active)return;const s=e(n);this.pointer.x=s.x,this.pointer.y=s.y;const r=s.x-this.pointer.ox,a=s.y-this.pointer.oy,o=Math.hypot(r,a),l=8,c=62;if(o>l){const h=Math.min(1,(o-l)/(c-l));this.moveX=r/o*h,this.moveZ=a/o*h}else this.moveX=0,this.moveZ=0},this._onUp=n=>{this.pointer&&n.pointerId!==this.pointer.id||(this.pointer.active=!1,this.moveX=0,this.moveZ=0)},this._onKey=n=>{const s=n.key.toLowerCase();["arrowup","arrowdown","arrowleft","arrowright","w","a","s","d"].includes(s)&&(this.keys.add(s),n.preventDefault(),this.syncKeys())},this._onKeyUp=n=>{const s=n.key.toLowerCase();this.keys.delete(s)&&this.syncKeys()},t.addEventListener("pointerdown",this._onDown),t.addEventListener("pointermove",this._onMove),t.addEventListener("pointerup",this._onUp),t.addEventListener("pointercancel",this._onUp),window.addEventListener("keydown",this._onKey),window.addEventListener("keyup",this._onKeyUp),this._el=t}syncKeys(){const t=this.keys;let e=0,n=0;(t.has("a")||t.has("arrowleft"))&&(e-=1),(t.has("d")||t.has("arrowright"))&&(e+=1),(t.has("w")||t.has("arrowup"))&&(n-=1),(t.has("s")||t.has("arrowdown"))&&(n+=1);const s=Math.hypot(e,n)||1;e||n?(this.moveX=e/s,this.moveZ=n/s,this.keyboardActive=!0):this.keyboardActive&&(this.keyboardActive=!1,this.moveX=0,this.moveZ=0)}unbindInput(){const t=this._el;t&&(t.removeEventListener("pointerdown",this._onDown),t.removeEventListener("pointermove",this._onMove),t.removeEventListener("pointerup",this._onUp),t.removeEventListener("pointercancel",this._onUp),window.removeEventListener("keydown",this._onKey),window.removeEventListener("keyup",this._onKeyUp))}start(){var e,n;if(!this.ok)return;this.stop(),this.resetState(),this.bindInput(),(n=(e=this.renderer).compile)==null||n.call(e,this.scene,this.camera),this.last=performance.now(),this.running=!0;const t=s=>{if(!this.running)return;this.raf=requestAnimationFrame(t);const r=(s-this.last)/1e3;this.last=s;const a=Math.min(.05,r)*this.timeScale;!this.paused&&!this.ended&&this.update(a),this.render(a)};this.raf=requestAnimationFrame(t)}stop(){this.running=!1,cancelAnimationFrame(this.raf),this.unbindInput()}dispose(){var t,e,n,s,r,a,o,l;this.stop(),window.removeEventListener("resize",this._boundResize);for(const c of this.bosses||[])this.removeBossBody(c);this.bosses=[],this.clearHazards(),(e=(t=this.telegraph)==null?void 0:t.dispose)==null||e.call(t),(s=(n=this.skillfx)==null?void 0:n.dispose)==null||s.call(n),this.skillfx=null,this.hero3d&&this.hero3d.dispose(),(r=this.terrain)==null||r.dispose(),(o=(a=this.rings)==null?void 0:a.dispose)==null||o.call(a),(l=this.scene)==null||l.traverse(c=>{c.geometry&&c.geometry.dispose(),c.material&&(Array.isArray(c.material)?c.material:[c.material]).forEach(d=>d.dispose())}),this.renderer&&this.renderer.dispose(),xM()}update(t){var f;this.time+=t;const e=this.stage||(this.stage=In(1)),n=e.duration/Math.max(1,e.waveCount);this.wave=Math.min(e.waveCount,Math.floor(this.time/n)+1),this.hero.slowT>0&&(this.hero.slowT=Math.max(0,this.hero.slowT-t));const s=this.stats.speed*(this.hasteT>0?1.55:1)*(this.hero.slowT>0?.55:1),r=Math.hypot(this.moveX,this.moveZ);if(r>.02){const p=this.moveX/Math.max(1,r),v=this.moveZ/Math.max(1,r);this.hero.x+=p*s*t*Math.min(1,r),this.hero.z+=v*s*t*Math.min(1,r),this.hero.aim=Math.atan2(p,v)}const a=55;this.hero.x=ti(this.hero.x,-a,a),this.hero.z=ti(this.hero.z,-a,a),this.hasteT>0&&(this.hasteT-=t),this.hero.invuln>0&&(this.hero.invuln-=t),this.hero.contactCd>0&&(this.hero.contactCd=Math.max(0,this.hero.contactCd-t)),this.hero.hurtFlash>0&&(this.hero.hurtFlash-=t);const o=this.stats.regen+(this.stats.element==="forest"?this.stats.skill.regen:0);o>0&&this.hp>0&&(this.hp=Math.min(this.maxHp,this.hp+this.maxHp*o*t));const l=this.nearestEnemy(this.hero.x,this.hero.z,13);l&&(this.hero.aim=Math.atan2(l.x-this.hero.x,l.z-this.hero.z)),this.attackCd-=t;const c=this.stats.aspd*(this.hasteT>0?1.35:1);this.attackCd<=0&&l&&(this.fireBasic(l),this.attackCd=1/Math.max(.15,c)),this.skillCd-=t,this.skillCd<=0&&(this.castSkill(),this.skillCd=Math.max(.5,this.stats.skill.cd*this.stats.skillCd));const h=this.bosses.some(p=>p.alive);if(this.time<e.duration||h){this.spawnCd-=t;const p=Math.min(1,this.time/e.duration);let v=ti(e.spawnInterval*(1-p*.4),.12,.7);this.time>e.duration&&(v*=2.2),this.spawnCd<=0&&(this.spawnWave(),this.spawnCd=v)}for(;this.bossIndex<e.bossTimes.length&&this.time>=e.bossTimes[this.bossIndex];)this.spawnBoss(e.bossPlan[this.bossIndex].kind),this.bossIndex++;this.updateEnemies(t),this.updateProjectiles(t),this.updateBullets(t),this.updateGems(t),this.updateParticles(t),this.updateRings(t),this.updateBosses(t),this.updateStrikes(t),this.updateChains(t),this.updateZones(t),this.updateShockwaves(t),this.updateLasers(t),this.updatePulls(t),this.telegraph.update(t),(f=this.skillfx)==null||f.update(t),this.skillFlash&&(this.skillFlash.t+=t,this.skillFlash.t>=this.skillFlash.dur&&(this.skillFlash=null)),this.hero3d.group.position.set(this.hero.x,0,this.hero.z),this.heroShadow.position.set(this.hero.x,.02,this.hero.z),this.heroGlow.position.set(this.hero.x,.03,this.hero.z),this.heroGlow.material.color.setHex(parseInt(this.stats.elementMeta.color.slice(1),16));const d=Math.min(1,Math.hypot(this.moveX,this.moveZ));if(this.hero3d.update(t,{moving:d,aim:this.hero.aim,attack:this.attackPulse>0,hurt:this.hero.hurtFlash>0?1:0,haste:this.hasteT>0?1:0}),this.attackPulse>0&&(this.attackPulse-=t*4),this.stats.element,["aura","blizzard","spores"].includes(this.stats.skill.kind)){const p=Math.max(1.2,this.stats.skill.radius*this.stats.skillRadius);this.auraRing.position.set(this.hero.x,.04,this.hero.z),this.auraRing.scale.setScalar(p),this.auraRing.material.opacity=.16+Math.sin(this.time*4)*.05}else this.auraRing.material.opacity=0;if(this.shieldMesh.position.set(this.hero.x,1*Os,this.hero.z),this.shieldMesh.material.opacity=this.shield>0?.16+Math.sin(this.time*6)*.05:0,this.shieldMesh.material.color.setHex(parseInt(this.stats.elementMeta.color.slice(1),16)),this.hudT+=t,this.hudT>.08){this.hudT=0;const p=this.hudState(),v=`${Math.round(p.hp)}|${p.level}|${p.kills}|${p.gold}|${p.gems}|${p.wave}|${Math.floor(p.time)}|${p.skillLevel}|${p.bosses.map(m=>`${m.kind}:${m.hpPct.toFixed(2)}`).join(",")}`;v!==this.lastHud&&(this.lastHud=v,this.onHud(p))}this.hp<=0&&!this.ended&&this.finish(!1,"hp"),this.checkStageClear()}nearestEnemy(t,e,n=999){let s=null,r=n*n;for(const a of this.enemies){if(!a.active)continue;const o=zn(t,e,a.x,a.z);o<r&&(r=o,s=a)}for(const a of this.bosses){if(!a.alive)continue;const o=zn(t,e,a.x,a.z);o>n*n||(o<r*6.25||o<12.25)&&(r=o,s=a)}return s}fireBasic(t){var c,h;const e=this.stats.element,n=lu[e]||lu.white,s=(n.spread||1)+Math.max(0,this.stats.projectiles-1),r=Math.atan2(t.x-this.hero.x,t.z-this.hero.z),a=this.stats.crit+(n.crit||0);for(let d=0;d<s;d++){const u=s>1?(d-(s-1)/2)*.14:0,f=r+u,p=this.rng()<a;let v=this.stats.atk*(n.dmg||1)*(.9+this.rng()*.2);p&&(v*=this.stats.critMul),this.projectiles.push({x:this.hero.x+Math.sin(f)*.6,z:this.hero.z+Math.cos(f)*.6,y:1.15,vx:Math.sin(f)*n.speed,vz:Math.cos(f)*n.speed,life:1.35,r:n.radius,dmg:v,crit:p,pierce:(n.pierce||0)+this.stats.pierce,hits:new Set,kind:e,color:n.color,burn:n.burn,slow:n.slow,push:n.push,homing:n.homing,bounces:n.bounces,trailT:0})}this.attackPulse=1;const o=this.hero.x+Math.sin(r)*.55,l=this.hero.z+Math.cos(r)*.55;this.flare.emit(o,1.1,l,.55,n.color,.15,1),this.trail.emit(o,1.1,l,.5,n.color,.18),(h=(c=this.sfx)==null?void 0:c.shoot)==null||h.call(c,e)}castSkill(){var d,u,f,p,v,m,g,x,y,_,S,w,M,b,C,A,I,k,B,L;const t=this.stats.skill,e=this.stats.skillMult*(this.stats.evolved?1.8:1),n=t.radius*this.stats.skillRadius*(this.stats.evolved?1.25:1),s=this.stats.atk,r=this.stats.element,a=parseInt(this.stats.elementMeta.color.slice(1),16),o=this.hero.x,l=this.hero.z,c=this.stats.skillLevel,h={radius:n,level:c,evolved:this.stats.evolved};switch(this.skillCasts=(this.skillCasts||0)+1,this.skillFlash={t:0,dur:.32,color:a},(u=(d=this.sfx)==null?void 0:d.skill)==null||u.call(d,r),t.kind){case"aura":{this.spawnRing(o,l,a,.45,n*.92,.3);const G=s*t.mult*e;this.damageArea(o,l,n,G,{burn:1.2}),this.burst(o,l,.6,a,8+c*2),(f=this.skillfx)==null||f.cast("aura",o,l,h),(p=this.skillfx)==null||p.decal("scorch",o,l,n*.85,1.5),this.camShake=Math.min(.6,this.camShake+.05);break}case"blizzard":{this.spawnRing(o,l,9430783,.6,n*.96,.35);const G=s*t.mult*e;this.damageArea(o,l,n,G,{slow:t.slow+.03*(c-1)}),this.burst(o,l,1,9430783,12+c*2),(v=this.skillfx)==null||v.cast("blizzard",o,l,h),(m=this.skillfx)==null||m.decal("frost",o,l,n*1.02,2.4);break}case"chain":{let G={x:o,z:l};const W=new Set;let z=this.nearestEnemy(o,l,n);const at=[],$=[],et=this.stats.skillJumps||t.jumps;for(let rt=0;rt<et&&z;rt++){const Rt=s*t.mult*e*Math.pow(.88,rt);this.hitEnemy(z,Rt,{crit:!1,element:r}),at.push([G.x,1.1,G.z],[z.x,1,z.z]),$.push([z.x,z.z]),W.add(z),G={x:z.x,z:z.z},z=this.nearestEnemyExcluding(z.x,z.z,n,W)}at.length&&this.drawBolts(at,.3),(g=this.skillfx)==null||g.cast("chain",o,l,{...h,targets:$}),(x=this.skillfx)==null||x.decal("shadow",o,l,n*.32,1.1),this.camShake=Math.min(.6,this.camShake+.08);break}case"spores":{this.spawnRing(o,l,10933118,.5,n*.9,.26);const G=s*t.mult*e;this.damageArea(o,l,n,G,{poison:2+c*.25}),this.burst(o,l,.8,10933118,7+c*2),(y=this.skillfx)==null||y.cast("spores",o,l,h),(_=this.skillfx)==null||_.decal("poison",o,l,n*.95,2.8);break}case"shield":{const G=this.maxHp*(t.shield*(1+.15*(c-1))*(this.stats.evolved?1.6:1));this.shield=Math.min(this.maxHp*.8,this.shield+G),this.spawnRing(o,l,16765788,.5,n*.9,.3),this.damageArea(o,l,n,s*t.mult*e,{push:2.5}),this.burst(o,l,1,16765788,10+c*2),(S=this.skillfx)==null||S.cast("shield",o,l,h),(w=this.skillfx)==null||w.decal("holy",o,l,n*.8,1.2);break}case"starburst":{const G=this.stats.skillRays||t.rays;for(let W=0;W<G;W++){const z=W/G*We+this.time;this.spawnBeam(o,l,z,n,.5,2.4),this.damageRay(o,l,z,n,.55+.03*(c-1),s*t.mult*e)}(b=(M=this.sfx)==null?void 0:M.zap)==null||b.call(M),(C=this.skillfx)==null||C.cast("starburst",o,l,h),(A=this.skillfx)==null||A.decal("holy",o,l,n*.6,.9),this.camShake=Math.min(.6,this.camShake+.05);break}case"shockwave":{this.spawnRing(o,l,16770754,.35,n*.95,.36),this.damageArea(o,l,n,s*t.mult*e,{push:t.push*(1+.08*(c-1))*(this.stats.evolved?1.6:1)}),this.burst(o,l,.5,16770754,14+c*2),(I=this.skillfx)==null||I.cast("shockwave",o,l,h),(k=this.skillfx)==null||k.decal("holy",o,l,n*.9,1.4);break}case"haste":{this.hasteT=(2.5+.4*(c-1))*(this.stats.evolved?1.6:1),this.spawnRing(o,l,10483164,.35,n*1.15,.3),this.damageArea(o,l,n,s*t.mult*e,{}),this.burst(o,l,.7,10483164,10+c*2),(B=this.skillfx)==null||B.cast("haste",o,l,h),(L=this.skillfx)==null||L.decal("wind",o,l,n*.95,1.3);break}}}damageArea(t,e,n,s,r={}){const a=n*n;for(const o of this.enemies)o.active&&zn(t,e,o.x,o.z)<=a&&(this.hitEnemy(o,s,{element:this.stats.element}),r.slow&&(o.slowT=Math.max(o.slowT,1.6)),r.burn&&(o.burnT=Math.max(o.burnT,r.burn)),r.poison&&(o.poisonT=Math.max(o.poisonT,r.poison)),r.push&&this.pushEnemy(o,t,e,r.push));for(const o of this.bosses)o.alive&&zn(t,e,o.x,o.z)<=(n+o.radius)**2&&(this.hitEnemy(o,s,{element:this.stats.element}),r.slow&&(o.slowT=Math.max(o.slowT,1.6)),r.burn&&(o.burnT=Math.max(o.burnT,r.burn)),r.poison&&(o.poisonT=Math.max(o.poisonT,r.poison)))}damageRay(t,e,n,s,r,a){const o=Math.sin(n),l=Math.cos(n);for(const c of this.enemies){if(!c.active)continue;const h=c.x-t,d=c.z-e,u=h*o+d*l;if(u<0||u>s)continue;Math.abs(h*l-d*o)<r+c.radius&&this.hitEnemy(c,a,{element:this.stats.element})}for(const c of this.bosses){if(!c.alive)continue;const h=c.x-t,d=c.z-e,u=h*o+d*l;u>0&&u<s&&Math.abs(h*l-d*o)<r+c.radius&&this.hitEnemy(c,a,{element:this.stats.element})}}pushEnemy(t,e,n,s){const r=t.x-e,a=t.z-n,o=Math.hypot(r,a)||1;t.kx=r/o*s,t.kz=a/o*s}hitEnemy(t,e,n={}){var l;if(!t||t.dead)return;const s=t.armor||0;s>0&&(e*=1-s),t.hp-=e,t.flash=.12,t.flashEl=n.element||this.stats.element,this.dmgDone+=e;const r=!!n.crit||e>this.stats.atk*1.6,a=(t.fly?1.6:1)+(t.height||0)*.5;this.addDamageNumber(t.x,a,t.z,Math.round(e),r,t.flashEl),this.rng()<.5&&this.spark(t.x,a,t.z,n.element,r?6:3);const o=((l=Xn[t.flashEl])==null?void 0:l.color)||"#ffffff";r?(this.flare.emit(t.x,a,t.z,.8,o,.3,1),this.flare.emit(t.x,a,t.z,.5,16777215,.16,1)):this.rng()<.35&&this.flare.emit(t.x,a,t.z,.42,o,.18,1),t.hp<=0&&this.killEnemy(t)}killEnemy(t){var o,l;if(t.dead)return;t.dead=!0,t.active=!1,this.kills++;const e=t.type?ji[t.type]:Jd[t.kind],n=Math.round((e.gold||0)*this.stats.goldMul);this.goldEarned+=n;const s=t.boss?16747054:t.elite?9425151:12298495;this.burst(t.x,t.z,t.boss?2.4:t.elite?1.4:.9,s,t.boss?46:t.elite?16:8),this.flare.emit(t.x,t.fly?1.5:.9,t.z,t.boss?2.6:.8,s,t.boss?.6:.26,1),(t.boss||t.elite)&&(this.spawnRing(t.x,t.z,s,t.boss?.7:.45,t.boss?6:2.2,.5),this.trail.emit(t.x,.6,t.z,t.boss?3.4:1.4,s,.5));const r=e.xp||1,a=t.boss?8:t.elite?2:1;for(let c=0;c<a;c++){const h=this.rng()*We,d=t.boss?1.8+this.rng()*2:.2+this.rng()*.5;this.gems.push({x:t.x+Math.cos(h)*d,z:t.z+Math.sin(h)*d,y:.4,vx:0,vz:0,value:Math.max(1,Math.round(r/a)),t:this.rng()*6})}if(t.boss?this.gemsEarned+=12:t.elite?this.gemsEarned+=2:this.rng()<.03&&(this.gemsEarned+=1),t.boss){this.onEvent("bossKilled",{name:t.name,kind:t.kind}),this.removeBossBody(t);const c=this.bosses.indexOf(t);c>=0&&this.bosses.splice(c,1),this.checkStageClear()}(l=(o=this.sfx)==null?void 0:o.kill)==null||l.call(o)}removeBossBody(t){!t||!t.group||(this.scene.remove(t.group),t.group.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(n=>n.dispose())}),t.group=null)}checkStageClear(){if(this.ended)return!1;const t=this.stage;return!t||this.bossIndex<t.bossTimes.length||this.bosses.some(e=>e.alive)?!1:(this.finish(!0,"victory"),!0)}spawnWave(){const t=this.stage;if(!t)return;const e=t.pool,n=e.reduce((r,a)=>r+a[1],0),s=t.batch+(this.rng()<.4?1:0);for(let r=0;r<s;r++){let a=this.rng()*n,o=e[0][0];for(const[l,c]of e)if(a-=c,a<0){o=l;break}this.spawnEnemy(o)}}spawnEnemy(t,e={}){const n=ji[t];if(!n)return null;const s=this.stage,r=s?s.maxEnemies:ou,a=this.enemies.reduce((p,v)=>p+(v.active?1:0),0)+this.bosses.length;if(e.x===void 0&&a>=r)return null;const o=s?s.hpMul:1,l=s?s.dmgMul:1,c=s?s.speedMul:1,h=s?Math.min(1,this.time/s.duration):0;let d;e.x!==void 0?d={x:e.x,z:e.z}:(this.placeCamera(),d=this.offscreenPoint(.9,2.4));const u=this.enemies.find(p=>!p.active),f=u||{};return f.active=!0,f.dead=!1,f.type=t,f.elite=!!n.elite,f.boss=!1,f.fly=!!n.fly,f.x=d.x,f.z=d.z,f.y=n.y||0,f.hp=n.hp*o*(1+h*.8)*(n.elite?1+this.time/120:1),f.maxHp=f.hp,f.speed=n.speed*c,f.dmg=n.dmg*l,f.radius=n.radius*pl,f.armor=n.armor||0,f.ranged=n.ranged?{...n.ranged,dmg:n.ranged.dmg*l}:null,f.fireCd=n.ranged?.7+this.rng()*n.ranged.cd:0,f.flash=0,f.slowT=0,f.burnT=0,f.poisonT=0,f.kx=0,f.kz=0,f.bob=this.rng()*We,f.height=0,f.scale=(n.elite?1.25:.92)+this.rng()*.12,u||this.enemies.push(f),f}spawnBoss(t,e={},n){var v,m;const s=Jd[t];if(!s)return null;typeof e=="number"&&(e={x:e,z:n!=null?n:0});const r=uM(t);let a;e.x!==void 0?a={x:e.x,z:e.z}:(this.placeCamera(),a=this.offscreenPoint(2.5,3.5));const o=s.flyH||0,l=this.stage,c=Math.max(.5,Number(e.scaleMul)||(l?l.bossScale:1)||1);r.scale.setScalar(za*c),r.position.set(a.x,o,a.z),this.scene.add(r);const h=l?Math.min(1,this.time/l.duration):0,d=l?l.bossPlan.length:1,u=1/(1+.3*Math.max(0,d-1)),f=48*s.hpMul*(l?l.bossHpMul:1)*(1+h*.35)*u,p={boss:!0,kind:t,type:null,group:r,parts:r.userData.parts||{},x:a.x,z:a.z,homeY:o,hp:f,maxHp:f,speed:1.25*(s.fly?1.15:1)/(1+(c-1)*.22),dmg:s.dmg*(l?l.bossDmgMul:1),radius:s.radius*za*c,height:s.height*za*c,scaleMul:c,flash:0,slowT:0,burnT:0,poisonT:0,dotT:0,kx:0,kz:0,alive:!0,dead:!1,name:s.name,fly:!!s.fly,facing:0,state:"walk",t:0,animP:0,pose:0,atkCd:1.5+this.rng()*1.2,cds:{},lastMoveId:null,move:null,tx:a.x,tz:a.z,dashing:null,spiraling:null,touchCd:0,bob:this.rng()*We,telegraph:null};return this.bosses.push(p),this.bossesSpawned=(this.bossesSpawned||0)+1,this.onEvent("bossSpawn",{name:s.name,kind:t}),(m=(v=this.sfx)==null?void 0:v.boss)==null||m.call(v),p}updateEnemies(t){const e=this.hero.x,n=this.hero.z,s={};for(const c of this.enemies){if(!c.active)continue;s[c.type]=(s[c.type]||0)+1;const h=e-c.x,d=n-c.z,u=Math.hypot(h,d)||1;let f=c.speed;if(c.slowT>0&&(c.slowT-=t,f*=.5),c.poisonT>0||c.burnT>0){const m=c.burnT>0?"fire":"forest";if(c.poisonT=Math.max(0,c.poisonT-t),c.burnT=Math.max(0,c.burnT-t),c.dotT=(c.dotT||0)+t,c.dotT>.4&&(c.dotT=0,this.hitEnemy(c,this.stats.atk*.16,{element:m}),c.dead))continue}const p=c.radius+En;let v=!1;c.ranged&&(c.fireCd-=t,u<=c.ranged.range&&u>p&&(v=!0,c.fireCd<=0&&this.hp>0&&this.hero.invuln<=0&&(c.fireCd=c.ranged.cd,this.fireEnemyBullet(c.x,c.z,Math.atan2(h,d),c.ranged.speed,c.ranged.dmg,c.ranged.color,c.ranged.r)))),v?this.hp>0&&this.hero.contactCd<=0&&u<=p&&(this.hero.contactCd=.36+this.rng()*.12,this.damageHero(c.dmg,.3),this.pushEnemy(c,e,n,1.8)):u>p?(c.x+=h/u*f*t,c.z+=d/u*f*t):this.hp>0&&this.hero.contactCd<=0&&(this.hero.contactCd=.36+this.rng()*.12,this.damageHero(c.dmg,.3),this.pushEnemy(c,e,n,1.8)),(c.kx||c.kz)&&(c.x+=c.kx*t,c.z+=c.kz*t,c.kx*=.86,c.kz*=.86,Math.abs(c.kx)<.02&&(c.kx=0),Math.abs(c.kz)<.02&&(c.kz=0));for(const m of this.bosses){if(!m.alive)continue;const g=m.radius+c.radius+.9,x=c.x-m.x,y=c.z-m.z,_=Math.hypot(x,y);if(_>.001&&_<g){const S=(g-_)*Math.min(.6,t*14);c.x+=x/_*S,c.z+=y/_*S}}c.bob+=t*(c.fly?9:4),c.height=c.fly?Math.sin(c.bob)*.12:0,c.flash>0&&(c.flash-=t)}const r=new Re,a={};for(const c of Object.keys(this.enemyMeshes))a[c]=[];for(const c of this.enemies)!c.active||!a[c.type]||a[c.type].push(c);let o=0;const l=this.shadowMesh.instanceMatrix.count;for(const[c,h]of Object.entries(this.enemyMeshes)){const d=a[c].slice(0,ji[c].cap);h.count=d.length,c==="slime"&&(this.slimeCoreMesh.count=Math.min(d.length,this.slimeCoreMesh.instanceMatrix.count),this.slimeFaceMesh.count=Math.min(d.length,this.slimeFaceMesh.instanceMatrix.count)),d.forEach((u,f)=>{const p=u.bob;let v=1,m=1,g=0,x=0;if(c==="slime"){const w=Math.sin(p*2);v=1+w*.15,m=1-w*.11,g=Math.max(0,w)*.06}else if(c==="bat"){const w=Math.sin(p);x=w*.3,v=1+Math.sin(p*2)*.05,g=w*.05}else if(c==="goblin"){const w=Math.sin(p);v=1+Math.abs(w)*.05,g=Math.abs(w)*.035,x=w*.07}else if(c==="skeleton"){const w=Math.sin(p);v=1+Math.abs(w)*.035,g=Math.abs(w)*.02,x=w*.05}else{const w=Math.sin(p*.5);v=1+w*.03,m=1-w*.02,x=w*.03}const y=u.fly?(.9+Math.sin(p)*.12)*pl:0;r.position.set(u.x,y+g,u.z),r.rotation.set(0,Math.atan2(this.hero.x-u.x,this.hero.z-u.z),x);const _=u.flash>0?1.1:1,S=u.scale*pl;if(r.scale.set(S*_*m,S/_*v,S*_*m),r.updateMatrix(),h.setMatrixAt(f,r.matrix),u.flash>0){const w=Math.min(1,u.flash/.12),M=ty(u.flashEl);h.instanceColor.setXYZ(f,1+(M.r*2.6-1)*w,1+(M.g*2.6-1)*w,1+(M.b*2.6-1)*w)}else{const w=u.elite?1.06:1;h.instanceColor.setXYZ(f,w,w,w)}c==="slime"&&f<this.slimeCoreMesh.count&&(r.position.set(u.x,y+g,u.z),r.rotation.set(0,Math.atan2(this.hero.x-u.x,this.hero.z-u.z),0),r.scale.set(S*.92*m,S*.92*v,S*.92*m),r.updateMatrix(),this.slimeCoreMesh.setMatrixAt(f,r.matrix),this.slimeFaceMesh.setMatrixAt(f,r.matrix)),o<l&&(r.position.set(u.x,.02,u.z),r.rotation.set(-Math.PI/2,0,0),r.scale.setScalar(u.radius*1.55*(u.fly?.65:1)),r.updateMatrix(),this.shadowMesh.setMatrixAt(o,r.matrix),o++)}),h.instanceMatrix.needsUpdate=!0,h.instanceColor&&(h.instanceColor.needsUpdate=!0),c==="slime"&&(this.slimeCoreMesh.count=d.length,this.slimeCoreMesh.instanceMatrix.needsUpdate=!0,this.slimeFaceMesh.count=d.length,this.slimeFaceMesh.instanceMatrix.needsUpdate=!0)}o<l&&(r.position.set(this.hero.x,.02,this.hero.z),r.rotation.set(-Math.PI/2,0,0),r.scale.setScalar(1.1*Os),r.updateMatrix(),this.shadowMesh.setMatrixAt(o,r.matrix),o++);for(const c of this.bosses)!c.alive||o>=l||(r.position.set(c.x,.025,c.z),r.rotation.set(-Math.PI/2,0,0),r.scale.setScalar(c.radius*2.1),r.updateMatrix(),this.shadowMesh.setMatrixAt(o,r.matrix),o++);this.shadowMesh.count=o,this.shadowMesh.instanceMatrix.needsUpdate=!0}damageHero(t,e=.75){var s,r;if(this.hero.invuln>0)return;let n=t;if(this.shield>0){const a=Math.min(this.shield,n);this.shield-=a,n-=a,this.burst(this.hero.x,this.hero.z,.8,16765788,6)}n>0&&(this.hp=Math.max(0,this.hp-n)),this.hero.invuln=Math.max(this.hero.invuln,e),this.hero.hurtFlash=.4,this.camShake=Math.min(.5,this.camShake+.28),(r=(s=this.sfx)==null?void 0:s.hurt)==null||r.call(s)}updateProjectiles(t){const e=[];for(const a of this.projectiles)if(a.life-=t,!(a.life<=0)){if(a.homing){const o=this.nearestEnemy(a.x,a.z,9);if(o){const l=Math.atan2(o.x-a.x,o.z-a.z),c=Math.hypot(a.vx,a.vz),h=Math.atan2(a.vx,a.vz);let d=l-h;for(;d>Math.PI;)d-=We;for(;d<-Math.PI;)d+=We;const u=ti(d,-a.homing*t,a.homing*t),f=h+u;a.vx=Math.sin(f)*c,a.vz=Math.cos(f)*c}}a.x+=a.vx*t,a.z+=a.vz*t,a.trailT=(a.trailT||0)+t,a.trailT>.03&&(a.trailT=0,this.trail.emit(a.x,a.y,a.z,a.r*3.4,a.color,.2),this.rng()<.35&&this.spark(a.x,a.y,a.z,a.kind,1));for(const o of this.enemies){if(!o.active||a.hits.has(o))continue;const l=(o.radius+a.r)**2;if(zn(a.x,a.z,o.x,o.z)<l){if(a.hits.add(o),this.hitEnemy(o,a.dmg,{crit:a.crit,element:a.kind}),a.burn&&(o.burnT=Math.max(o.burnT,2.2)),a.slow&&(o.slowT=Math.max(o.slowT,1.4)),a.push&&this.pushEnemy(o,a.x,a.z,a.push),a.bounces&&a.bounces>0){const c=this.nearestEnemyExcluding(a.x,a.z,8,a.hits);if(c){const h=Math.atan2(c.x-a.x,c.z-a.z),d=Math.hypot(a.vx,a.vz);a.vx=Math.sin(h)*d,a.vz=Math.cos(h)*d,a.bounces--,a.life=Math.max(a.life,.6),a.hits=new Set(a.hits);continue}}if(a.pierce>0)a.pierce--;else{a.life=0;break}}}if(!(a.life<=0)){for(const o of this.bosses)if(!(!o.alive||a.hits.has(o))&&zn(a.x,a.z,o.x,o.z)<(o.radius+a.r)**2)if(a.hits.add(o),this.hitEnemy(o,a.dmg,{crit:a.crit,element:a.kind}),a.burn&&(o.burnT=Math.max(o.burnT,2.2)),a.slow&&(o.slowT=Math.max(o.slowT,1.4)),a.pierce>0)a.pierce--;else{a.life=0;break}a.life>0&&e.push(a)}}this.projectiles=e;const n=new Re,s=this.camera.quaternion,r=Math.min(this.projectiles.length,180);this.projMesh.count=r,this.projGlow.count=r;for(let a=0;a<r;a++){const o=this.projectiles[a],l=1+Math.sin(this.time*22+a)*.12,c=ml(o.color);n.position.set(o.x,o.y,o.z),n.rotation.set(0,Math.atan2(o.vx,o.vz),0),n.scale.set(o.r*.85*l,o.r*.85*l,o.r*2.2*l),n.updateMatrix(),this.projMesh.setMatrixAt(a,n.matrix),this.projMesh.instanceColor.setXYZ(a,.85+c.r*.5,.85+c.g*.5,.85+c.b*.5),n.position.set(o.x,o.y,o.z),n.quaternion.copy(s),n.scale.setScalar(o.r*4.2*l),n.updateMatrix(),this.projGlow.setMatrixAt(a,n.matrix),this.projGlow.instanceColor.setXYZ(a,c.r,c.g,c.b)}this.projMesh.instanceMatrix.needsUpdate=!0,this.projMesh.instanceColor.needsUpdate=!0,this.projGlow.instanceMatrix.needsUpdate=!0,this.projGlow.instanceColor.needsUpdate=!0}nearestEnemyExcluding(t,e,n,s){let r=null,a=n*n;for(const o of this.enemies){if(!o.active||s.has(o))continue;const l=zn(t,e,o.x,o.z);l<a&&(a=l,r=o)}return r}updateBosses(t){for(const e of[...this.bosses])e.alive&&this.updateBoss(e,t)}updateBoss(t,e){t.flash=Math.max(0,t.flash-e),t.slowT>0&&(t.slowT-=e);const n=this.hero.x,s=this.hero.z,r=n-t.x,a=s-t.z,o=Math.hypot(r,a)||1;if(t.burnT>0||t.poisonT>0){const l=t.burnT>0?"fire":"forest";if(t.burnT=Math.max(0,t.burnT-e),t.poisonT=Math.max(0,t.poisonT-e),t.dotT=(t.dotT||0)+e,t.dotT>.4&&(t.dotT=0,this.hitEnemy(t,this.stats.atk*.16,{element:l}),!t.alive))return}if(t.state==="walk"){const l=t.fly?3:.2,c=t.radius+En+l;if(t.facing=Math.atan2(r,a),o>c){const h=t.speed*(t.slowT>0?.5:1);t.x+=r/o*h*e,t.z+=a/o*h*e}t.touchCd=Math.max(0,(t.touchCd||0)-e),o<t.radius+En+.3&&t.touchCd<=0&&this.hero.invuln<=0&&this.hp>0&&(this.damageHero(t.dmg*.55),t.touchCd=1.2),t.pose=0,t.atkCd-=e,t.atkCd<=0&&o<=14&&this.startBossMove(t,o)}else if(t.state==="windup"){t.t-=e;const l=t.move.windup>0?ti(1-t.t/t.move.windup,0,1):1;t.pose=-l,t.t<=0&&(t.state="strike",t.t=t.move.active,t.pose=1,this.strikeBossMove(t))}else t.state==="strike"?(t.t-=e,t.pose=1,t.dashing&&this.updateBossDash(t,e),t.spiraling&&this.updateBossSpiral(t,e),t.t<=0&&(t.state="recover",t.t=t.move.recover)):t.state==="recover"&&(t.t-=e,t.pose=ti(t.t/Math.max(.001,t.move.recover),0,1),t.t<=0&&(t.state="walk",t.pose=0,t.atkCd=.5+this.rng()*.5));(t.kx||t.kz)&&(t.x+=t.kx*e,t.z+=t.kz*e,t.kx*=.85,t.kz*=.85,Math.abs(t.kx)<.02&&(t.kx=0),Math.abs(t.kz)<.02&&(t.kz=0));for(const l of Object.keys(t.cds))t.cds[l]>0&&(t.cds[l]=Math.max(0,t.cds[l]-e));if(this.separateBossFromHero(t),t.group){const l=t.homeY+Math.sin(this.time*2+t.bob)*(t.fly?.16:.05);t.group.position.set(t.x,t.dashing&&t.dashing.arc?t.group.position.y:l,t.z),t.group.rotation.y=t.facing}this.applyBossPose(t)}separateBossFromHero(t){const e=t.radius+En+.2,n=t.x-this.hero.x,s=t.z-this.hero.z,r=Math.hypot(n,s);if(r>=e)return;const a=r>.001?n/r:Math.sin(t.facing||0),o=r>.001?s/r:Math.cos(t.facing||0);t.x=this.hero.x+a*e,t.z=this.hero.z+o*e}startBossMove(t,e,n=null){var l,c,h;const s=Hf(t.kind),r=n?s.filter(d=>d.id===n):s.filter(d=>(t.cds[d.id]||0)<=0&&e<=d.range);if(!r.length){t.atkCd=.45;return}const a=r.find(d=>d.id!==t.lastMoveId)||r[0];t.move=a,t.lastMoveId=a.id,t.state="windup",t.t=a.windup,t.pose=0,t.facing=Math.atan2(this.hero.x-t.x,this.hero.z-t.z),t.tx=this.hero.x,t.tz=this.hero.z;const o=(l=a.color)!=null?l:16738876;if(a.shape==="circle"||a.shape==="cone"||a.shape==="line"||a.shape==="laser"){const d=a.shape==="cone"||a.shape==="line"||a.shape==="laser";t.telegraph=this.telegraph.spawn({shape:a.shape,x:d?t.x:t.tx,z:d?t.z:t.tz,angle:t.facing,radius:a.radius||2.5,arc:a.arc||We,length:a.length||8,width:a.width||1.6,dur:a.windup,color:o})}this.onEvent("bossAttack",{name:t.name,move:a.name}),(h=(c=this.sfx)==null?void 0:c.boss)==null||h.call(c)}strikeBossMove(t){var r;const e=t.move;if(!e)return;const n=t.dmg*(e.dmgMul||1),s=(r=e.color)!=null?r:16738876;switch(t.telegraph&&t.telegraph.life>0&&(t.telegraph.life=Math.min(t.telegraph.life,.09)),e.effect){case"slam":this.bossStrikeCircle(t.tx,t.tz,e.radius,n,s);break;case"dualslam":this.bossStrikeCircle(t.x+Math.sin(t.facing)*1.7,t.z+Math.cos(t.facing)*1.7,e.radius*.8,n*.85,s),this.bossStrikeCircle(t.tx,t.tz,e.radius,n,s);break;case"leap":t.dashing={fromX:t.x,fromZ:t.z,toX:t.tx,toZ:t.tz,t:0,dur:e.active,radius:e.radius,dmg:n,color:s,arc:!0,hit:!1};{const a=t.tx-t.x,o=t.tz-t.z,l=Math.hypot(a,o);if(l>.01){const c=t.radius+En+.5;t.dashing.toX=t.tx-a/l*c,t.dashing.toZ=t.tz-o/l*c}}break;case"summon":{const a=e.minions||[["goblin",3]];for(const[o,l]of a)for(let c=0;c<l;c++){const h=this.rng()*We,d=1.5+this.rng()*1.8,u=this.spawnEnemy(o,{x:t.x+Math.cos(h)*d,z:t.z+Math.sin(h)*d});u&&this.burst(u.x,u.z,.6,s,6)}this.spawnRing(t.x,t.z,s,.55,3,.6),this.burst(t.x,t.z,1.6,s,18);break}case"sweep":{this.bossConeHit(t,e.arc,e.radius,n),this.spawnRing(t.x,t.z,s,.4,e.radius,.6);for(let a=0;a<10;a++){const o=t.facing+(this.rng()-.5)*e.arc,l=e.radius*(.55+this.rng()*.45);this.burst(t.x+Math.sin(o)*l,t.z+Math.cos(o)*l,.8,s,3)}this.camShake=Math.min(.7,this.camShake+.22);break}case"dash":{t.dashing={fromX:t.x,fromZ:t.z,toX:t.x+Math.sin(t.facing)*e.length,toZ:t.z+Math.cos(t.facing)*e.length,t:0,dur:e.active,width:e.width,dmg:n,color:s,line:!0,hit:!1},this.trail.emit(t.x,1.2,t.z,2.4,s,.4);break}case"volley":{const a=e.shots||5,o=e.spread||.5;for(let l=0;l<a;l++){const c=t.facing+(a>1?(l-(a-1)/2)*(o/(a-1)):0);this.fireEnemyBullet(t.x+Math.sin(c)*.8,t.z+Math.cos(c)*.8,c,e.bulletSpeed||6,n,s,.26)}this.spawnRing(t.x,t.z,s,.35,2,.5);break}case"eruption":{const a=e.strikes||4;for(let o=0;o<a;o++){const l=o/a*We+this.rng()*.6,c=o===0?0:1.4+this.rng()*2.4,h=this.hero.x+Math.sin(l)*c,d=this.hero.z+Math.cos(l)*c;this.spawnStrike(h,d,e.radius,n,s,.45+o*.16)}break}case"spiral":t.spiraling={t:0,dur:e.active,interval:e.active/Math.max(1,e.shots||12),acc:0,fired:0,shots:e.shots||12,dmg:n,speed:e.bulletSpeed||5.2,color:s};break;case"nova":{this.bossStrikeCircle(t.x,t.z,e.radius,n,s),this.spawnRing(t.x,t.z,16777215,.5,e.radius*.75,.5);break}case"spears":{const a=e.strikes||3;for(let o=0;o<a;o++){const l=t.facing+(o-(a-1)/2)*.7;this.spawnStrike(this.hero.x+Math.sin(l)*1.6,this.hero.z+Math.cos(l)*1.6,e.radius,n,s,.4+o*.18)}break}case"blink":{const a=t.x,o=t.z,l=Math.atan2(this.hero.x-t.x,this.hero.z-t.z)+(this.rng()<.5?1:-1)*1.9;t.x=ti(this.hero.x+Math.sin(l)*2.8,-55,55),t.z=ti(this.hero.z+Math.cos(l)*2.8,-55,55),t.facing=Math.atan2(this.hero.x-t.x,this.hero.z-t.z),this.spawnRing(a,o,s,.4,2.2,.5),this.spawnRing(t.x,t.z,s,.4,2.2,.5),this.burst(t.x,t.z,1.2,s,12),this.bossConeHit(t,e.arc,e.radius,n);break}case"breath3":{const a=Math.max(1,e.shots||3),o=e.spread||.5,l=e.bulletSpeed||6.4;for(let c=0;c<a;c++){const h=t.facing+(c-(a-1)/2)*o*.62;this.fireEnemyBullet(t.x+Math.sin(h)*.9,t.z+Math.cos(h)*.9,h,l,n,s,.32)}for(let c=0;c<a;c++){const h=t.facing+(c-(a-1)/2)*o;this.fireEnemyBullet(t.x+Math.sin(h)*1.4,t.z+Math.cos(h)*1.4,h,l*.82,n*.75,s,.3)}this.spawnRing(t.x,t.z,s,.55,2.2,.45);break}case"zone":{const a=Math.max(1,e.pools||2);for(let o=0;o<a;o++){const l=o/a*We+this.rng()*.5,c=o===0?0:1.8+this.rng()*2.2;this.spawnZone(this.hero.x+Math.sin(l)*c,this.hero.z+Math.cos(l)*c,e.radius||2.2,n,s,e.life||4,e.slow||0,.55+o*.12)}this.spawnRing(t.x,t.z,s,.3,2,.5);break}case"chain":{this.chains.push({links:Math.max(1,e.links||4),fired:0,acc:0,gap:e.gap||.3,radius:e.radius||1.6,dmg:n,color:s});break}case"ringstrikes":{const a=Math.max(3,e.strikes||8),o=e.ring||4.2;for(let l=0;l<a;l++){const c=l/a*We+this.rng()*.18;this.spawnStrike(t.x+Math.sin(c)*o,t.z+Math.cos(c)*o,e.radius||1.6,n,s,.4+l*.055)}this.spawnRing(t.x,t.z,s,.5,o,.6);break}case"shockwave":{const a=Math.max(1,e.waves||1);for(let o=0;o<a;o++)this.spawnShockwave(t.x,t.z,e.radius*1.9+o*2.4,n,s,8.5,o*.42);this.spawnRing(t.x,t.z,s,.4,e.radius,.5),this.camShake=Math.min(.9,this.camShake+.25);break}case"laser":{this.spawnLaser(t,e,n,s);break}case"pull":{this.spawnPull(t,e,n,s);break}case"rift":{const a=Math.max(2,e.rifts||5);this.spawnStrike(this.hero.x,this.hero.z,e.radius*1.2,n,s,.5);for(let o=0;o<a-1;o++){const l=o/(a-1)*We+this.rng()*.4,c=2+this.rng()*3.6;this.spawnStrike(this.hero.x+Math.sin(l)*c,this.hero.z+Math.cos(l)*c,e.radius,n,s,.75+o*.1)}this.spawnRing(t.x,t.z,s,.6,2.4,.6);break}}t.cds[e.id]=e.cd}updateBossDash(t,e){const n=t.dashing;n.t+=e;const s=Math.min(1,n.t/n.dur);t.x=Di(n.fromX,n.toX,s),t.z=Di(n.fromZ,n.toZ,s),n.arc&&t.group&&(t.group.position.y=t.homeY+Math.sin(s*Math.PI)*1.5),n.hit||(n.line?this.pointNearSegment(this.hero.x,this.hero.z,n.fromX,n.fromZ,n.toX,n.toZ)<n.width+En&&(n.hit=!0,this.damageHero(n.dmg)):zn(t.x,t.z,this.hero.x,this.hero.z)<(n.radius+En)**2&&(n.hit=!0,this.damageHero(n.dmg))),s>=1&&(n.arc?this.bossStrikeCircle(t.x,t.z,n.radius,n.dmg*.8,n.color):n.line&&this.burst(t.x,t.z,1.4,n.color,12),t.dashing=null)}updateBossSpiral(t,e){const n=t.spiraling;for(n.t+=e,n.acc+=e;n.fired<n.shots&&n.acc>=n.interval;){n.acc-=n.interval;const s=n.fired*.85+this.rng()*.2;this.fireEnemyBullet(t.x+Math.sin(s)*.9,t.z+Math.cos(s)*.9,s,n.speed,n.dmg,n.color,.24),n.fired++}n.t>=n.dur&&(t.spiraling=null)}spawnStrike(t,e,n,s,r,a){this.strikes.push({x:t,z:e,radius:n,dmg:s,color:r,t:a,telegraph:this.telegraph.spawn({shape:"circle",x:t,z:e,radius:n,dur:a,color:r})})}updateStrikes(t){if(!this.strikes.length)return;const e=[];for(const n of this.strikes)n.t-=t,n.t<=0?this.bossStrikeCircle(n.x,n.z,n.radius,n.dmg,n.color):e.push(n);this.strikes=e}spawnZone(t,e,n,s,r,a=4,o=0,l=.5){if(this.zones.length>24)return null;this.telegraph.spawn({shape:"circle",x:t,z:e,radius:n,dur:l,color:r});const c=new N(new An(1,28),new $t({color:r,transparent:!0,opacity:0,blending:Qt,depthWrite:!1,toneMapped:!1}));c.rotation.x=-Math.PI/2,c.position.set(t,.055,e),c.scale.setScalar(n),this.scene.add(c);const h={x:t,z:e,radius:n,dmg:s,color:r,life:a,t:-l,slow:o,mesh:c,tick:0};return this.zones.push(h),h}updateZones(t){if(!this.zones.length)return;const e=[];for(const n of this.zones){if(n.t+=t,n.t<0){e.push(n);continue}if(n.t>=n.life){this.scene.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material.dispose();continue}n.mesh.material.opacity=.14+Math.min(.12,n.t*.1)+Math.sin(this.time*3.4)*.04,n.mesh.rotation.z+=t*.35;const s=zn(n.x,n.z,this.hero.x,this.hero.z)<(n.radius+En)**2;s&&n.slow&&(this.hero.slowT=Math.max(this.hero.slowT,.2)),n.tick-=t,s&&n.tick<=0&&this.hp>0&&(n.tick=.55,this.damageHero(n.dmg),this.flare.emit(this.hero.x,.5,this.hero.z,n.radius*.5,n.color,.2,1)),e.push(n)}this.zones=e}clearZones(){var t;for(const e of this.zones||[])(t=this.scene)==null||t.remove(e.mesh),e.mesh.geometry.dispose(),e.mesh.material.dispose();this.zones=[]}clearHazards(){var t,e,n;this.clearZones();for(const s of this.lasers||[])(t=this.scene)==null||t.remove(s.mesh),s.mesh.geometry.dispose(),s.mesh.material.dispose();for(const s of this.pulls||[])(e=this.scene)==null||e.remove(s.mesh),(n=this.scene)==null||n.remove(s.core),s.mesh.geometry.dispose(),s.mesh.material.dispose(),s.core.geometry.dispose(),s.core.material.dispose();this.zones=[],this.lasers=[],this.pulls=[],this.shockwaves=[],this.chains=[]}spawnShockwave(t,e,n,s,r,a=8.5,o=0){this.shockwaves.push({x:t,z:e,r:0,maxR:n,dmg:s,color:r,speed:a,delay:o,hit:!1,emit:0}),this.spawnRing(t,e,r,.35,Math.max(1.2,n*.35),.4)}updateShockwaves(t){if(!this.shockwaves.length)return;const e=[];for(const n of this.shockwaves){if(n.delay>0){n.delay-=t,e.push(n);continue}n.r+=n.speed*t,n.emit-=t,n.emit<=0&&(n.emit=.07,this.spawnRing(n.x,n.z,n.color,.28,n.r,.22));const s=Math.hypot(this.hero.x-n.x,this.hero.z-n.z);!n.hit&&Math.abs(s-n.r)<.55+En&&(n.hit=!0,this.damageHero(n.dmg),this.camShake=Math.min(.9,this.camShake+.18)),n.r<n.maxR&&e.push(n)}this.shockwaves=e}updateChains(t){if(!this.chains.length)return;const e=[];for(const n of this.chains){for(n.acc+=t;n.fired<n.links&&n.acc>=n.fired*n.gap;)this.spawnStrike(this.hero.x,this.hero.z,n.radius,n.dmg,n.color,.4),this.spawnRing(this.hero.x,this.hero.z,n.color,.25,n.radius*.7,.4),n.fired++;n.fired<n.links&&e.push(n)}this.chains=e}spawnLaser(t,e,n,s){var l;const r=e.length||14,a=e.width||.9,o=new N(new Te(1,1,1),new $t({color:s,transparent:!0,opacity:.7,blending:Qt,depthWrite:!1,toneMapped:!1}));o.scale.set(a*1.5,.045,r),o.position.y=.12,this.scene.add(o),this.lasers.push({boss:t,mesh:o,angle:t.facing,rate:e.turnRate||1.2,t:0,dur:e.active||2,length:r,width:a,dmg:n,color:s,hitCd:0}),(l=this.onEvent)==null||l.call(this,"bossAttack",{name:t.name,move:e.name})}updateLasers(t){if(!this.lasers.length)return;const e=[];for(const n of this.lasers){const s=n.boss;if(!s||!s.alive){this.scene.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material.dispose();continue}n.t+=t,n.angle+=n.rate*t,n.mesh.position.set(s.x+Math.sin(n.angle)*n.length*.5,.12,s.z+Math.cos(n.angle)*n.length*.5),n.mesh.rotation.y=n.angle,n.mesh.material.opacity=.45+Math.sin(n.t*18)*.2,n.hitCd-=t,n.hitCd<=0&&this.pointNearSegment(this.hero.x,this.hero.z,s.x,s.z,s.x+Math.sin(n.angle)*n.length,s.z+Math.cos(n.angle)*n.length)<n.width+En&&(n.hitCd=.34,this.damageHero(n.dmg),this.burst(this.hero.x,this.hero.z,.5,n.color,4)),n.t<n.dur?e.push(n):(this.scene.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material.dispose())}this.lasers=e}spawnPull(t,e,n,s){const r=new N(new He(1,.08,6,30),new $t({color:s,transparent:!0,opacity:.7,blending:Qt,depthWrite:!1,toneMapped:!1}));r.rotation.x=-Math.PI/2,r.position.set(t.x,.1,t.z),r.scale.setScalar(e.radius||4),this.scene.add(r);const a=new N(new ee(.5,12,10),new $t({color:328204,toneMapped:!1}));a.position.set(t.x,1,t.z),this.scene.add(a),this.pulls.push({x:t.x,z:t.z,radius:e.radius||4,strength:e.pull||5,t:0,dur:e.active||1.2,dmg:n,color:s,mesh:r,core:a})}updatePulls(t){if(!this.pulls.length)return;const e=[];for(const n of this.pulls){n.t+=t;const s=n.x-this.hero.x,r=n.z-this.hero.z,a=Math.hypot(s,r);if(a>.4&&a<n.radius*2.6){const o=n.strength*.6*t/a;this.hero.x+=s*o,this.hero.z+=r*o}n.mesh.rotation.z+=t*2.4,n.mesh.scale.setScalar(n.radius*(.7+Math.sin(n.t*5)*.1+n.t*.12)),n.core.scale.setScalar(1+Math.sin(n.t*9)*.18),n.t>=n.dur?(this.bossStrikeCircle(n.x,n.z,n.radius,n.dmg,n.color),this.scene.remove(n.mesh),this.scene.remove(n.core),n.mesh.geometry.dispose(),n.mesh.material.dispose(),n.core.geometry.dispose(),n.core.material.dispose()):e.push(n)}this.pulls=e}bossStrikeCircle(t,e,n,s,r){var a,o;this.hp>0&&zn(t,e,this.hero.x,this.hero.z)<(n+En)**2&&this.damageHero(s),this.flare.emit(t,.9,e,n*1.7,16777215,.2,1),this.spawnRing(t,e,16777215,.24,n*1.02,.9),this.spawnRing(t,e,r,.5,n,.7),this.flare.emit(t,.7,e,n*.85,r,.3,1),this.burst(t,e,Math.min(2.2,.5+n*.4),r,Math.round(8+n*3)),this.camShake=Math.min(.9,this.camShake+.2+n*.03),(o=(a=this.sfx)==null?void 0:a.zap)==null||o.call(a)}bossConeHit(t,e,n,s){const r=this.hero.x-t.x,a=this.hero.z-t.z;if(Math.hypot(r,a)>n+En)return!1;let l=Math.atan2(r,a)-t.facing;for(;l>Math.PI;)l-=We;for(;l<-Math.PI;)l+=We;return Math.abs(l)>e/2+.1?!1:(this.damageHero(s),!0)}pointNearSegment(t,e,n,s,r,a){const o=r-n,l=a-s,c=o*o+l*l||1,h=ti(((t-n)*o+(e-s)*l)/c,0,1),d=n+o*h,u=s+l*h;return Math.hypot(t-d,e-u)}applyBossPose(t){const e=t.parts||{};if(!t.group)return;const n=za*(t.scaleMul||1),s=this.time,r=t.pose||0,a=Math.max(0,-r),o=Math.max(0,r),l=t.fly?o*.05:o*.12;switch(t.group.scale.set(n*(1+o*.06),n*(1-l+a*.03),n*(1+o*.06)),t.kind){case"goblin-king":e.clubArm&&(e.clubArm.rotation.y=-1.3*a+1.25*o,e.clubArm.rotation.x=-.2-a*.45+o*.35),e.headClub&&(e.headClub.rotation.y=s*1.2),t.group.rotation.x=o*.16,t.group.position.y+=o*.02;break;case"bone-knight":e.swordArm&&(e.swordArm.rotation.y=-1.1*a+1.25*o,e.swordArm.rotation.x=a*.55+o*.25),t.group.rotation.x=o*.14;break;case"magma-golem":e.armL&&(e.armL.rotation.x=-.1-a*1.2+o*1.05),e.armR&&(e.armR.rotation.x=-.1-a*1.2+o*1.05),t.group.rotation.x=o*.1;break;case"storm-wyvern":e.wingL&&(e.wingL.rotation.z=.15+Math.sin(s*5.5)*.35-a*.5+o*.7,e.wingL.rotation.x=-a*.3),e.wingR&&(e.wingR.rotation.z=-.15-Math.sin(s*5.5)*.35+a*.5-o*.7,e.wingR.rotation.x=-a*.3),e.tail&&(e.tail.rotation.y=Math.sin(s*1.6)*.3),t.group.rotation.x=a*.35-o*.3;break;case"frost-lich":e.staffArm&&(e.staffArm.rotation.x=-.1-a*1+o*.85,e.staffArm.rotation.z=-a*.12),e.crown&&(e.crown.rotation.y=s*2.2),t.group.rotation.x=o*.08;break;case"abyss-hydra":e.neckC&&(e.neckC.rotation.x=-a*.55-o*.35),e.neckL&&(e.neckL.rotation.x=-a*.4+o*.3,e.neckL.rotation.y=Math.sin(s*1.8)*.12),e.neckR&&(e.neckR.rotation.x=-a*.4+o*.3,e.neckR.rotation.y=-Math.sin(s*1.8)*.12),e.tail&&(e.tail.rotation.y=Math.sin(s*1.4)*.28),t.group.rotation.x=o*.08;break;case"dune-scorpion":e.clawL&&(e.clawL.rotation.y=-a*.7+o*.9),e.clawR&&(e.clawR.rotation.y=a*.7-o*.9),e.tail&&(e.tail.rotation.x=-a*.45+o*.55,e.tail.rotation.y=Math.sin(s*1.5)*.2),t.group.rotation.x=o*.1;break;case"thunder-griffin":e.wingL&&(e.wingL.rotation.z=.12+Math.sin(s*6)*.3-a*.55+o*.75,e.wingL.rotation.x=-a*.25),e.wingR&&(e.wingR.rotation.z=-.12-Math.sin(s*6)*.3+a*.55-o*.75,e.wingR.rotation.x=-a*.25),e.head&&(e.head.rotation.x=-a*.35+o*.45),t.group.rotation.x=a*.25-o*.22;break;case"iron-titan":e.armL&&(e.armL.rotation.x=-a*.5+o*.9),e.armR&&(e.armR.rotation.x=-a*.5+o*.9),e.head&&(e.head.rotation.y=Math.sin(s*.9)*.15),t.group.rotation.x=o*.09;break;case"void-dragon":e.wingL&&(e.wingL.rotation.z=.1+Math.sin(s*5)*.28-a*.5+o*.65,e.wingL.rotation.x=-a*.28),e.wingR&&(e.wingR.rotation.z=-.1-Math.sin(s*5)*.28+a*.5-o*.65,e.wingR.rotation.x=-a*.28),e.head&&(e.head.rotation.x=-a*.3+o*.4),e.tail&&(e.tail.rotation.y=Math.sin(s*1.5)*.25),t.group.rotation.x=a*.18-o*.2;break}e.aura&&(e.aura.rotation.z=s*.8,e.aura.scale.setScalar(1+Math.sin(s*3)*.07+o*.12)),e.ring&&(e.ring.rotation.z=s*.6),e.heart&&e.heart.scale.setScalar(1+Math.sin(s*4)*.08+o*.15),e.shards&&e.shards.forEach((c,h)=>{c.rotation.y=s*.7+h,c.rotation.x=Math.sin(s*.9+h)*.4,c.position.y=c.position.y||0}),e.pool&&(e.pool.material.opacity=.16+Math.sin(s*2.4)*.06+o*.1),t.telegraph&&t.state==="windup"&&t.telegraph.root.visible&&(t.telegraph.root.rotation.y=t.facing)}fireEnemyBullet(t,e,n,s,r,a,o=.22){if(this.bullets.length>170)return null;const l={x:t,z:e,vx:Math.sin(n)*s,vz:Math.cos(n)*s,life:2.9,dmg:r,r:o,color:a!=null?a:16731501,t:0};return this.bullets.push(l),this.flare.emit(t,.8,e,.45,l.color,.16,1),l}updateBullets(t){var r,a,o;const e=[];for(const l of this.bullets)l.life-=t,l.x+=l.vx*t,l.z+=l.vz*t,l.t=(l.t||0)+t,l.t>.05&&(l.t=0,this.trail.emit(l.x,.7,l.z,.7,(r=l.color)!=null?r:16731501,.22)),zn(l.x,l.z,this.hero.x,this.hero.z)<(l.r+En)**2&&(this.damageHero(l.dmg),this.flare.emit(l.x,.6,l.z,.7,(a=l.color)!=null?a:16734842,.24,1),l.life=0),l.life>0&&e.push(l);this.bullets=e;const n=new Re,s=Math.min(this.bullets.length,180);this.bulletMesh.count=s;for(let l=0;l<s;l++){const c=this.bullets[l];n.position.set(c.x,.72,c.z);const h=1+Math.sin(this.time*18+l)*.14;n.scale.setScalar(c.r*1.7*h),n.rotation.set(0,this.time*8+l,0),n.updateMatrix(),this.bulletMesh.setMatrixAt(l,n.matrix);const d=ml((o=c.color)!=null?o:16731501);this.bulletMesh.instanceColor.setXYZ(l,d.r*1.6,d.g*1.6,d.b*1.6)}this.bulletMesh.instanceMatrix.needsUpdate=!0,this.bulletMesh.instanceColor.needsUpdate=!0}updateGems(t){var a,o;const e=this.stats.magnet,n=[],s=new Re;let r=0;for(const l of this.gems){l.t+=t;const c=this.hero.x-l.x,h=this.hero.z-l.z,d=Math.hypot(c,h)||1;if(d<e){const u=6+(1-d/e)*26;l.x+=c/d*u*t,l.z+=h/d*u*t}if(d<.45){this.addXp(l.value),this.spark(l.x,.8,l.z,this.stats.element,2),(o=(a=this.sfx)==null?void 0:a.pickup)==null||o.call(a);continue}if(r<320){s.position.set(l.x,.34+Math.sin(l.t*4+l.x)*.06,l.z),s.rotation.set(0,l.t*2.4,0),s.scale.setScalar(l.value>=5?.17:l.value>=2?.13:.1),s.updateMatrix(),this.gemMesh.setMatrixAt(r,s.matrix);const u=l.value>=5?16765788:l.value>=2?9430783:10483164,f=ml(u);this.gemMesh.instanceColor.setXYZ(r,f.r,f.g,f.b),s.position.set(l.x,.18,l.z),s.quaternion.copy(this.camera.quaternion),s.scale.setScalar(l.value>=5?1:.7),s.updateMatrix(),this.gemGlow.setMatrixAt(r,s.matrix),this.gemGlow.instanceColor.setXYZ(r,f.r,f.g,f.b),r++}l.t<90&&n.push(l)}this.gems=n,this.gemMesh.count=r,this.gemGlow.count=r,this.gemMesh.instanceMatrix.needsUpdate=!0,this.gemGlow.instanceMatrix.needsUpdate=!0,this.gemGlow.instanceColor.needsUpdate=!0,this.gemMesh.instanceColor&&(this.gemMesh.instanceColor.needsUpdate=!0)}addXp(t){for(this.xp+=t*this.stats.xpMul;this.xp>=this.xpNeed;)this.xp-=this.xpNeed,this.level++,this.xpNeed=ru(this.level),this.pendingLevels++;this.pendingLevels>0&&!this.levelupOpen&&this.openLevelUp()}openLevelUp(){var e,n;this.levelupOpen=!0,this.paused=!0,(n=(e=this.sfx)==null?void 0:e.levelup)==null||n.call(e);const t=YM(this.levels,this.level,this.rng,3,{elementMeta:this.stats.elementMeta});this.onLevelUp(t,this.level)}takeUpgrade(t){if(t==="skillLv"?ZM:Wf[t]){if(this.levels[t]=(this.levels[t]||0)+1,t==="maxhp"){const n=this.maxHp;this.stats=ts(this.dragon,{perms:this.perms,run:{levels:this.levels}}),this.maxHp=this.stats.maxHp,this.hp=Math.min(this.maxHp,this.hp+(this.maxHp-n)+this.maxHp*.1)}else this.stats=ts(this.dragon,{perms:this.perms,run:{levels:this.levels}}),this.maxHp=this.stats.maxHp;this.pendingLevels=Math.max(0,this.pendingLevels-1),this.levelupOpen=!1,this.pendingLevels>0?setTimeout(()=>{!this.levelupOpen&&!this.ended&&this.openLevelUp()},260):(this.paused=!1,this.last=performance.now())}}stepSkillFx(t=.2){var n;const e=Math.max(0,Math.round(t*60));for(let s=0;s<e;s++)(n=this.skillfx)==null||n.update(1/60);return this.paused=!0,!0}setSkillLevel(t){return this.levels.skillLv=ti(Math.round(Number(t)||1)-1,0,co-1),this.stats=ts(this.dragon,{perms:this.perms,run:{levels:this.levels}}),this.maxHp=this.stats.maxHp,this.stats.skillLevel}spark(t,e,n,s,r=1){var l;const a=typeof s=="string"&&((l=Xn[s])==null?void 0:l.color)||"#ffffff",o=new Ot(a);for(let c=0;c<r;c++){const h=this.particles[this.particleCursor];this.particleCursor=(this.particleCursor+1)%this.particles.length,h.x=t+(this.rng()-.5)*.3,h.y=e+(this.rng()-.5)*.3,h.z=n+(this.rng()-.5)*.3,h.vx=(this.rng()-.5)*3.2,h.vy=this.rng()*2.4+.4,h.vz=(this.rng()-.5)*3.2,h.life=.35+this.rng()*.3,h.max=h.life,h.r=o.r,h.g=o.g,h.b=o.b,h.grav=-5}}burst(t,e,n,s,r=10){const a=new Ot(s);for(let o=0;o<r;o++){const l=this.particles[this.particleCursor];this.particleCursor=(this.particleCursor+1)%this.particles.length;const c=this.rng()*We,h=(1.5+this.rng()*5)*n;l.x=t,l.y=.5+this.rng()*.7,l.z=e,l.vx=Math.cos(c)*h,l.vy=1+this.rng()*3.5*n,l.vz=Math.sin(c)*h,l.life=.3+this.rng()*.45,l.max=l.life,l.r=a.r,l.g=a.g,l.b=a.b,l.grav=-7}}updateParticles(t){const e=this.particleGeo.attributes.position.array,n=this.particleGeo.attributes.color.array;for(let s=0;s<this.particles.length;s++){const r=this.particles[s];if(r.life>0){r.life-=t,r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t,r.vy+=r.grav*t;const a=Math.max(0,r.life/r.max);e[s*3]=r.x,e[s*3+1]=r.y,e[s*3+2]=r.z,n[s*3]=r.r*a,n[s*3+1]=r.g*a,n[s*3+2]=r.b*a,r.life<=0&&(e[s*3+1]=-999,n[s*3]=n[s*3+1]=n[s*3+2]=0)}}this.particleGeo.attributes.position.needsUpdate=!0,this.particleGeo.attributes.color.needsUpdate=!0}spawnRing(t,e,n,s,r,a=.4){this.rings.spawn(t,e,n,s,r,a)}updateRings(t){this.rings.update(t),this.boltLife>0&&(this.boltLife-=t,this.bolts.material.opacity=Math.max(0,this.boltLife/.28)*.9,this.boltLife<=0&&(this.bolts.visible=!1));for(const e of this.beams.children){if(!e.visible)continue;e.userData.life-=t;const n=Math.max(0,e.userData.life/e.userData.max);e.material.opacity=n*.9,e.scale.z=e.userData.len*(1-n*.3),e.userData.life<=0&&(e.visible=!1)}}drawBolts(t,e){let n=0;for(let s=0;s<t.length;s+=2){const r=t[s],a=t[s+1],o=4;let l=r[0],c=r[1],h=r[2];for(let d=1;d<=o;d++){const u=d/o,f=d===o?0:.45,p=Di(r[0],a[0],u)+(this.rng()-.5)*f,v=Di(r[1],a[1],u)+(this.rng()-.5)*f,m=Di(r[2],a[2],u)+(this.rng()-.5)*f;for(let g=-1;g<=1;g++){const x=g*.09,y=g*.05;n+5<this.boltPos.length&&(this.boltPos[n++]=l+x,this.boltPos[n++]=c+g*.05,this.boltPos[n++]=h+y,this.boltPos[n++]=p+x,this.boltPos[n++]=v+g*.05,this.boltPos[n++]=m+y)}l=p,c=v,h=m}}for(;n<this.boltPos.length;n++)this.boltPos[n]=0;this.boltGeo.attributes.position.needsUpdate=!0,this.bolts.visible=!0,this.bolts.material.color.setHex(parseInt(this.stats.elementMeta.color.slice(1),16)),this.bolts.material.opacity=.95,this.boltLife=e;for(let s=0;s<t.length;s+=2){const r=t[s],a=t[s+1];for(let o=1;o<4;o++){const l=o/4;this.flare.emit(Di(r[0],a[0],l),Di(r[1],a[1],l),Di(r[2],a[2],l),1.15,parseInt(this.stats.elementMeta.color.slice(1),16),.26,1)}}}spawnBeam(t,e,n,s,r,a=1){const o=this.beams.children.find(l=>!l.visible)||this.beams.children[0];o.visible=!0,o.position.set(t+Math.sin(n)*s*.5,1,e+Math.cos(n)*s*.5),o.rotation.set(0,n,0),o.scale.set(a,a*.9,s),o.userData={life:r,max:r,len:s},o.material.color.setHex(parseInt(this.stats.elementMeta.color.slice(1),16)),o.material.opacity=.9}addDamageNumber(t,e,n,s,r,a){this.damageNumbers.length>40&&this.damageNumbers.shift(),this.damageNumbers.push({x:t+(this.rng()-.5)*.55,z:n+(this.rng()-.5)*.42,y:e,value:s,crit:r,el:a||this.stats.element,t:0,life:r?.95:.78,vx:(this.rng()-.5)*.7,vz:(this.rng()-.5)*.3})}revive(t=3){var e,n,s;if(!this.ok)return!1;this.ended=!1,this.paused=!1,this.levelupOpen=!1,this.gameOverReason=null,this.hp=this.maxHp,this.shield=0,this.hero.invuln=Math.max(this.hero.invuln||0,t),this.hero.hurtFlash=0,this.camShake=0,this.hasteT=Math.max(this.hasteT||0,1.2);for(const r of this.enemies)r.active&&this.pushEnemy(r,this.hero.x,this.hero.z,7);for(const r of this.bosses)r.alive&&this.pushEnemy(r,this.hero.x,this.hero.z,5);for(const r of this.bullets)r.life=0;return this.strikes=[],this.telegraph.clear(),this.burst(this.hero.x,this.hero.z,2.4,16765788,22),this.burst(this.hero.x,this.hero.z,1.2,10286847,14),this.last=performance.now(),(n=(e=this.sfx)==null?void 0:e.levelup)==null||n.call(e),(s=this.onHud)==null||s.call(this,this.hudState()),!0}finish(t,e){var s,r,a,o;if(this.ended)return;this.ended=!0,this.paused=!0,this.gameOverReason=e,this.telegraph.clear();const n={win:t,time:this.time,wave:this.wave,stage:this.stage?this.stage.n:1,stageName:this.stage?this.stage.name:"",waveCount:this.stage?this.stage.waveCount:1,kills:this.kills,level:this.level,gold:this.goldEarned,gems:this.gemsEarned,dragon:this.dragon,element:this.stats.element,reason:e};t?(r=(s=this.sfx)==null?void 0:s.victory)==null||r.call(s):(o=(a=this.sfx)==null?void 0:a.defeat)==null||o.call(a),this.onEnd(n)}hudState(){const t=this.bosses.filter(e=>e.alive).map(e=>({kind:e.kind,name:e.name,hp:Math.max(0,e.hp),maxHp:e.maxHp,hpPct:Math.max(0,e.hp/e.maxHp),dist:Math.hypot(e.x-this.hero.x,e.z-this.hero.z),state:e.state})).sort((e,n)=>e.dist-n.dist);return{hp:this.hp,maxHp:this.maxHp,shield:this.shield,xp:this.xp,xpNeed:this.xpNeed,level:this.level,time:this.time,wave:this.wave,stage:this.stage?this.stage.n:1,stageName:this.stage?this.stage.name:"",stageDuration:this.stage?this.stage.duration:0,kills:this.kills,gold:this.goldEarned,gems:this.gemsEarned,enemies:this.enemies.filter(e=>e.active).length,projectiles:this.projectiles.length,gemsOnGround:this.gems.length,bosses:t,bossName:t[0]?t[0].name:null,bossHpPct:t[0]?t[0].hpPct:0,haste:this.hasteT>0?this.hasteT:0,paused:this.paused,skillName:this.stats.skillName,skillIcon:this.stats.elementMeta.icon,skillLevel:this.stats.skillLevel,skillCasts:this.skillCasts||0,skillKind:this.stats.skill.kind,skillColor:this.stats.elementMeta.color}}render(t=.016){if(!this.ok)return;const e=this.camShake;if(e>0&&(this.camShake=Math.max(0,e-t*1.6)),this.placeCamera(),e>0){const n=(this.rng()-.5)*e*1,s=(this.rng()-.5)*e*1;this.camera.position.x+=n,this.camera.position.z+=s}this.trail.update(Math.min(t,.05),this.camera),this.flare.update(Math.min(t,.05),this.camera),this.terrain.update(Math.min(t,.05),this.camera),this.renderer.render(this.scene,this.camera),this.renderOverlay(t)}renderOverlay(t){const e=this.octx;if(!e)return;const n=this.odpr||1;e.setTransform(n,0,0,n,0,0),e.clearRect(0,0,this.vw,this.vh);const s=this.camera,r=new F;if(e.textAlign="center",e.textBaseline="middle",e.lineJoin="round",this._vignette&&(e.fillStyle=this._vignette,e.fillRect(0,0,this.vw,this.vh)),this.hero&&this.hero.hurtFlash>0){const a=Math.min(1,this.hero.hurtFlash/.4);e.fillStyle=`rgba(255,40,70,${.2*a})`,e.fillRect(0,0,this.vw,this.vh)}if(this.skillFlash){const a=Math.max(0,1-this.skillFlash.t/this.skillFlash.dur),o=this.stats.elementMeta.color,l=this.vw*.5,c=this.vh*.52,h=e.createRadialGradient(l,c,0,l,c,Math.max(this.vw,this.vh)*.62);h.addColorStop(0,gl(o,0)),h.addColorStop(.62,gl(o,.045*a)),h.addColorStop(1,gl(o,.3*a*a)),e.fillStyle=h,e.fillRect(0,0,this.vw,this.vh)}for(const a of this.damageNumbers){a.t+=t;const o=a.t/a.life;if(o>=1)continue;const l=Math.pow(o,.62)*1.35;if(r.set(a.x+a.vx*o,a.y+l,a.z).project(s),r.z>1)continue;const c=(r.x*.5+.5)*this.vw,h=(-r.y*.5+.5)*this.vh;if(!Number.isFinite(c)||!Number.isFinite(h))continue;const d=o<.62?1:1-(o-.62)/.38,u=a.crit?1+.9*Math.exp(-a.t*18):1+.45*Math.exp(-a.t*22),f=(a.crit?26:17)*u*(1-o*.2),p=Number.isFinite(f)&&f>4?f:16,v=Xn[a.el]||Xn.white,m=a.crit?"#ffd35c":(v==null?void 0:v.color)||"#ffffff",g=`${a.value}`;e.globalAlpha=d,e.font=`900 ${p.toFixed(1)}px 'Pretendard', system-ui, sans-serif`,e.lineWidth=Math.max(2.2,p*.18),e.strokeStyle="rgba(8,4,18,0.95)",e.strokeText(g,c,h),a.crit&&(e.lineWidth=Math.max(1.5,p*.11),e.strokeStyle="rgba(255,190,80,0.55)",e.strokeText(g,c,h));const x=e.createLinearGradient(c,h-p*.7,c,h+p*.45);if(x.addColorStop(0,"#ffffff"),x.addColorStop(.45,a.crit?"#ffeaa6":ey(m,.6)),x.addColorStop(1,m),e.fillStyle=x,e.fillText(g,c,h),a.crit&&o<.42){const y=.85*(1-o/.42),_=p*.72*u;e.strokeStyle=`rgba(255,214,92,${y})`,e.lineWidth=2.2;for(let S=0;S<4;S++){const w=S*Math.PI/2+a.t*3.2;e.beginPath(),e.moveTo(c+Math.cos(w)*_*.55,h+Math.sin(w)*_*.45),e.lineTo(c+Math.cos(w)*_,h+Math.sin(w)*_*.85),e.stroke()}}}if(e.globalAlpha=1,this.damageNumbers=this.damageNumbers.filter(a=>a.t<a.life),this.pointer&&this.pointer.active&&!this.ended){const{ox:a,oy:o,x:l,y:c}=this.pointer,h=l-a,d=c-o,u=Math.hypot(h,d),f=62,p=Math.min(1,u/f),v=f-34,m=u?a+h/u*v*p:a,g=u?o+d/u*v*p:o,x=this.stats.elementMeta.color;if(e.beginPath(),e.arc(a,o,f+6,0,We),e.fillStyle="rgba(10,5,22,0.42)",e.fill(),e.beginPath(),e.arc(a,o,f,0,We),e.strokeStyle="rgba(190,170,255,0.55)",e.lineWidth=2.5,e.stroke(),e.beginPath(),e.arc(a,o,f-10,0,We),e.strokeStyle="rgba(150,120,255,0.16)",e.lineWidth=1.5,e.stroke(),p>.05){const _=Math.atan2(g-o,m-a);e.beginPath(),e.moveTo(a,o),e.arc(a,o,f-4,_-.28,_+.28),e.closePath(),e.fillStyle="rgba(190,160,255,0.16)",e.fill()}e.beginPath(),e.arc(m,g,27,0,We);const y=e.createRadialGradient(m-6,g-8,2,m,g,27);y.addColorStop(0,"rgba(255,255,255,0.98)"),y.addColorStop(.45,"rgba(215,195,255,0.9)"),y.addColorStop(1,x),e.fillStyle=y,e.shadowColor=x,e.shadowBlur=18,e.fill(),e.shadowBlur=0,e.strokeStyle="rgba(255,255,255,0.75)",e.lineWidth=2,e.stroke()}}}const ho=new Map;function ml(i){let t=ho.get(i);return t||(t=new Ot(i),ho.set(i,t)),t}function ty(i){var n;const t=((n=Xn[i])==null?void 0:n.color)||"#ffffff";let e=ho.get(t);return e||(e=new Ot(t),ho.set(t,e)),e}const cu=new Map;function ey(i,t){const e=`${i}|${t}`;let n=cu.get(e);return n||(n=`#${new Ot(i).lerp(new Ot(16777215),t).getHexString()}`,cu.set(e,n),n)}function gl(i,t){const e=parseInt(i.slice(1),16);return`rgba(${e>>16&255},${e>>8&255},${e&255},${t})`}function ny(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const iy="modulepreload",sy=function(i,t){return new URL(i,t).href},hu={},Xf=function(t,e,n){let s=Promise.resolve();if(e&&e.length>0){let c=function(h){return Promise.all(h.map(d=>Promise.resolve(d).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));s=c(e.map(h=>{if(h=sy(h,n),h in hu)return;hu[h]=!0;const d=h.endsWith(".css"),u=d?'[rel="stylesheet"]':"";if(n)for(let p=a.length-1;p>=0;p--){const v=a[p];if(v.href===h&&(!d||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${u}`))return;const f=document.createElement("link");if(f.rel=d?"stylesheet":iy,d||(f.as="script"),f.crossOrigin="",f.href=h,l&&f.setAttribute("nonce",l),document.head.appendChild(f),d)return new Promise((p,v)=>{f.addEventListener("load",p),f.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return t().catch(r)})},ry={VITE_AIT_REWARDED_AD_ID:"ait.v2.live.9690959050234026"},ay="ait-ad-test-rewarded-id",oy=4e3,ly=3e4,cy=import.meta&&ry||{},hy=String(cy.VITE_AIT_REWARDED_AD_ID||"").trim()||ay;function du(i){try{return!!(i&&typeof i.isSupported=="function"&&i.isSupported()===!0)}catch{return!1}}function dy(){try{return typeof window!="undefined"&&window.ReactNativeWebView!=null}catch{return!1}}class uy{constructor(t=hy){this.adGroupId=t,this.sdk=null,this.loadFn=null,this.showFn=null,this.supported=!1,this.loaded=!1,this.loading=!1,this.showing=!1,this.lastError=null,this.hooks={onStart:null,onEnd:null},this._inAd=!1,this._initPromise=null,this._cleanupLoad=null,this._loadWaiters=[]}init(t={}){return this.hooks={onStart:t.onStart||null,onEnd:t.onEnd||null},this._initPromise?this._initPromise:(this._initPromise=(async()=>{var e,n;if(!dy())return this.supported=!1,!1;try{this.sdk=await Xf(()=>import("./dist-CXbuxBcb.js"),[],import.meta.url)}catch{this.sdk=null}return this.loadFn=((e=this.sdk)==null?void 0:e.loadFullScreenAd)||null,this.showFn=((n=this.sdk)==null?void 0:n.showFullScreenAd)||null,this.supported=du(this.loadFn)&&du(this.showFn),this.supported&&this.preload(),this.supported})(),this._initPromise)}ready(){return this._initPromise||this.init()}preload(){if(!(!this.supported||this.loading||this.loaded)){this.loading=!0;try{this._dropLoadListener(),this._cleanupLoad=this.loadFn({options:{adGroupId:this.adGroupId},onEvent:t=>{(t==null?void 0:t.type)==="loaded"&&(this.loaded=!0,this.loading=!1,this._flushLoadWaiters(!0))},onError:t=>{this.lastError=t,this.loading=!1,this.loaded=!1,this._flushLoadWaiters(!1)}})||null}catch(t){this.lastError=t,this.loading=!1,this.loaded=!1,this._flushLoadWaiters(!1)}}}async showRewarded(){return!this.supported&&(this._initPromise||await this.init(),!this.supported)?{status:"unsupported"}:this.showing?{status:"failed",reason:"busy"}:(this.loaded||(this.preload(),await this._waitForLoad(oy)),this.loaded?(this.showing=!0,new Promise(t=>{let e=!1,n=!1,s=null,r=0;const a=(o,l)=>{if(!e){e=!0,clearTimeout(r),this.showing=!1,this.loaded=!1;try{s==null||s()}catch{}this._notifyEnd(),this.preload(),t(l?{status:o,reason:l}:{status:o})}};this._notifyStart();try{s=this.showFn({options:{adGroupId:this.adGroupId},onEvent:o=>{switch(o==null?void 0:o.type){case"show":this._notifyStart();break;case"userEarnedReward":n=!0,clearTimeout(r),r=setTimeout(()=>a("rewarded","reward_timeout"),ly);break;case"dismissed":a(n?"rewarded":"dismissed");break;case"failedToShow":a("failed","failed_to_show");break;default:break}},onError:o=>{this.lastError=o,a("failed","error")}})||null}catch(o){this.lastError=o,a("failed","error")}})):{status:"failed",reason:"not_loaded"})}_notifyStart(){var t,e;if(!this._inAd){this._inAd=!0;try{(e=(t=this.hooks).onStart)==null||e.call(t)}catch{}}}_notifyEnd(){var t,e;if(this._inAd){this._inAd=!1;try{(e=(t=this.hooks).onEnd)==null||e.call(t)}catch{}}}_dropLoadListener(){var t;try{(t=this._cleanupLoad)==null||t.call(this)}catch{}this._cleanupLoad=null}_waitForLoad(t){return this.loaded?Promise.resolve(!0):new Promise(e=>{const n=r=>{clearTimeout(s),this._loadWaiters=this._loadWaiters.filter(a=>a!==n),e(r)},s=setTimeout(()=>n(!1),t);this._loadWaiters.push(n)})}_flushLoadWaiters(t){const e=this._loadWaiters;this._loadWaiters=[];for(const n of e)n(t)}}const Zn=new uy,fy=52;function py(){try{return typeof window!="undefined"&&window.ReactNativeWebView!=null}catch{return!1}}function uu(i){if(!i)return;const t=document.documentElement,e=Number(i.top)||0,n=Number(i.bottom)||0,s=Number(i.left)||0,r=Number(i.right)||0;t.style.setProperty("--safe-t",`${e}px`),t.style.setProperty("--safe-b",`${n}px`),t.style.setProperty("--safe-l",`${s}px`),t.style.setProperty("--safe-r",`${r}px`)}async function my(){var t,e;const i=document.documentElement;if(!py())return i.style.setProperty("--capsule-top","0px"),!1;i.classList.add("in-toss"),i.style.setProperty("--capsule-top",`${fy}px`);try{const n=await Xf(()=>import("./dist-CXbuxBcb.js"),[],import.meta.url),s=n.SafeArea||n.SafeAreaInsets;uu((t=s==null?void 0:s.get)==null?void 0:t.call(s)),(e=s==null?void 0:s.subscribe)==null||e.call(s,{onEvent:uu})}catch{}return!0}const gs="./",ht=i=>document.querySelector(i),vo=i=>String(i).padStart(3,"0"),Vs=i=>new Promise(t=>setTimeout(t,i)),Qe=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),_o=i=>{const t=Math.max(0,Math.floor(i));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},sr=i=>{const t=Math.round(i);return t>=1e6?`${(t/1e6).toFixed(1)}M`:t>=1e4?`${Math.round(t/1e3)}K`:String(t)},ot=new Dp,_e=new xp,P={app:ht("#app"),screens:ht("#screens"),tabbar:ht("#tabbar"),goldNum:ht("#goldNum"),gemNum:ht("#gemNum"),soundBtn:ht("#soundBtn"),heroCard:ht("#heroCard"),heroName:ht("#heroName"),heroSub:ht("#heroSub"),heroStats:ht("#heroStats"),skillName:ht("#skillName"),skillTag:ht("#skillTag"),skillDesc:ht("#skillDesc"),partBonus:ht("#partBonus"),bestTime:ht("#bestTime"),bestWave:ht("#bestWave"),bestKills:ht("#bestKills"),battleBtn:ht("#battleBtn"),ctaSub:ht("#ctaSub"),upList:ht("#upList"),upNote:ht("#upNote"),upTarget:ht("#upTarget"),upPicker:ht("#upPicker"),heroGrowth:ht("#heroGrowth"),roulette:ht("#roulette"),track:ht("#track"),centerFrame:ht("#centerFrame"),hatchCue:ht("#hatchCue"),oddsLine:ht("#oddsLine"),pull1:ht("#pull1"),pull5:ht("#pull5"),adPull1:ht("#adPull1"),gachaHint:ht("#gachaHint"),recentStrip:ht("#recentStrip"),recentCount:ht("#recentCount"),dragonGrid:ht("#dragonGrid"),dragonEmpty:ht("#dragonEmpty"),dexSummary:ht("#dexSummary"),battle:ht("#battle"),arena:ht("#arena"),overlay:ht("#arena2d"),hpFill:ht("#hpFill"),hpText:ht("#hpText"),xpFill:ht("#xpFill"),lvNum:ht("#lvNum"),timer:ht("#timer"),waveChip:ht("#waveChip"),killChip:ht("#killChip"),runGold:ht("#runGold"),pauseBtn:ht("#pauseBtn"),bossGroup:ht("#bossGroup"),skillChip:ht("#skillChip"),hudSkillIcon:ht("#hudSkillIcon"),hudSkillName:ht("#hudSkillName"),hudSkillLv:ht("#hudSkillLv"),stageStrip:ht("#stageStrip"),stageTag:ht("#stageTag"),stageDesc:ht("#stageDesc"),joyHint:ht("#joyHint"),levelup:ht("#levelup"),luCards:ht("#luCards"),pauseMenu:ht("#pauseMenu"),pauseStats:ht("#pauseStats"),resumeBtn:ht("#resumeBtn"),quitBtn:ht("#quitBtn"),result:ht("#result"),resEyebrow:ht("#resEyebrow"),resTitle:ht("#resTitle"),resSub:ht("#resSub"),resTime:ht("#resTime"),resWave:ht("#resWave"),resKills:ht("#resKills"),resLevel:ht("#resLevel"),resGold:ht("#resGold"),resGem:ht("#resGem"),resNote:ht("#resNote"),againBtn:ht("#againBtn"),homeBtn:ht("#homeBtn"),reviveAdBtn:ht("#reviveAdBtn"),hatch:ht("#hatch"),hatchStage:ht("#hatchStage"),hatchStep:ht("#hatchStep"),hatchTitle:ht("#hatchTitle"),hatchSub:ht("#hatchSub"),hatchBtn:ht("#hatchBtn"),eggWrap:ht("#eggWrap"),hatchEggImg:ht("#hatchEggImg"),hatchClose:ht("#hatchClose"),revealWrap:ht("#revealWrap"),revealCard:ht("#revealCard"),nextHatch:ht("#nextHatch"),nextHatchSub:ht("#nextHatchSub"),equipNew:ht("#equipNew"),revealClose:ht("#revealClose"),detail:ht("#detail"),detailBox:ht("#detailBox"),toast:ht("#toast")};let qs="home",Ur=!1,Sc=[],xl=!1,j=null,jr=!1,ki=null,Mo=!1,yi=null,Ys=!1,bc="";const Zs=new _p({el:P.roulette,track:P.track,frame:P.centerFrame,onTick:i=>_e.tick(i)});function Dn(i,t=1800){P.toast.textContent=i,P.toast.classList.add("show"),clearTimeout(Dn._t),Dn._t=setTimeout(()=>P.toast.classList.remove("show"),t)}function Wn(){P.goldNum.textContent=sr(ot.gold),P.gemNum.textContent=sr(ot.gems)}function ta(i){qs=i;for(const t of P.screens.querySelectorAll(".screen")){const e=t.dataset.screen===i;t.classList.toggle("is-on",e),t.hidden=!e,e&&(t.scrollTop=0)}for(const t of P.tabbar.querySelectorAll(".tab"))t.classList.toggle("is-on",t.dataset.tab===i);i==="home"&&Kn(),i==="upgrade"&&ri(),i==="dex"&&Hi(),i==="gacha"&&(Zn.preload(),wy(),requestAnimationFrame(()=>{Zs._measure(),Zs.render(Zs.p)}),P.gachaHint.textContent=ot.pending.length>0?`부화 대기 중인 알 ${ot.pending.length}개 — [알 깨기]를 눌러 주세요!`:"전투에서 젬을 모아 전설의 드래곤을 노려보세요."),So()}function yo(i){return Xn[Si(i)]||Xn.white}function th(){let i=ot.findDragon(ki);return i||(i=ot.activeDragon(),ki=i?i.id:null),i}function vl(i){return Object.fromEntries(Zr.map(t=>[t.id,ot.permLevel(t.id,i)]))}function eh(i,{bare:t=!1}={}){const e=os(i),n=ot.upgradeTotal(i.id),s=(e.pct*100).toFixed(1);return`<div class="growth${t?" growth-bare":""}">
    <span class="growth-lv">Lv.<b>${e.level}</b><i>/${Sl}</i></span>
    <span class="growth-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${e.need||1}" aria-valuenow="${e.into}" aria-label="다음 레벨까지 경험치"><i style="width:${s}%"></i></span>
    <span class="growth-xp">${e.maxed?"MAX":`${e.into} / ${e.need} XP`}</span>
    <span class="growth-upg">강화 +${n}</span>
  </div>`}function fu(i,t=160){let e=Promise.resolve();for(const n of i.querySelectorAll("img[data-thumb]")){const s=ot.findDragon(n.dataset.thumb);s&&(e=e.then(()=>Cc(s,gs,t)).then(r=>{r&&n.isConnected&&(n.src=r)}).catch(()=>{}))}return e}async function gy(i,t){if(!i||!i.getContext)return;const e=Si(t);let n=null;try{n=await Jp(t,gs)}catch{n=null}i.isConnected&&Bp(i,{element:e,profile:n,seed:Tc(`${t.id}:${e}`)})}function nh(i){for(const t of i.querySelectorAll("img.dc-canvas[data-dragon]")){const e=ot.findDragon(t.dataset.dragon);if(!e)continue;const n=t.parentElement?t.parentElement.clientWidth:320,s=t.parentElement?t.parentElement.querySelector("canvas.dc-aura"):null;gy(s,e);const r=Math.round(Math.min(560,Math.max(300,n*Math.min(2,window.devicePixelRatio||1))));Kp(e,gs,r).then(a=>{!a||!t.isConnected||(t.onload=()=>t.classList.add("ready"),t.src=a,t.complete&&t.naturalWidth&&t.classList.add("ready"))}).catch(()=>{})}}function xy(i){return`<img class="dc-canvas" data-dragon="${i.id}" alt="" draggable="false" decoding="async" />
    <canvas class="dc-aura" data-aura="${Si(i)}" aria-hidden="true"></canvas>`}function vy(i,t=["wings","body","eyes","horns","acc","bg"]){return t.map(e=>{const n=Ec(i,gs).find(r=>r.layer===e);if(!n)return"";const s=Oi[n.rarity].color;return`<li class="dc-trait" title="${Qe(n.layerKo)} · ${Qe(n.part.name)} (${Oi[n.rarity].label})">
        <span class="k">${Qe(n.layerKo)}</span>
        <span class="v">${Qe(n.part.name)}</span>
        <span class="dot" style="--c:${s}"></span>
      </li>`}).join("")}function ih(i,{isNew:t=!1,showTraits:e=!0}={}){const n=Ya(i),s=yo(i),r=as[i.egg],a=os(i),o=ot.upgradeTotal(i.id);return`<article class="dc" data-rarity="${i.rarity}" style="--rar:${n.color}">
    <div class="dc-art">
      ${xy(i)}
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
        <h3 class="dc-name">${Qe(zi(i))}</h3>
        <p class="dc-origin">🥚 ${Qe(r.name)} · 친화 ${Math.round((i.affinity||1)*100)}%</p>
      </div>
      <span class="dc-serial">#${vo(i.serial)}</span>
    </div>
    ${e?`<ul class="dc-traits">${vy(i)}</ul>`:""}
  </article>`}const _y=[["atk","ATK","공격력"],["spd","SPD","공격속도"],["hp","HP","체력"],["crit","CRIT","치명타"],["mov","MOV","이동"],["mag","MAG","자석"]];function $f(i){const t=[Math.round(i.atk),`${i.aspd.toFixed(2)}/s`,sr(i.maxHp),`${Math.round(i.crit*100)}%`,i.speed.toFixed(1),`${i.magnet.toFixed(1)}m`];return _y.map(([e,n,s],r)=>`<li class="${r<4?"big":"small"}"><i class="sic sic-${e}">${n}</i><span>${s}</span><b>${t[r]}</b></li>`).join("")}function Kn(){const i=ot.activeDragon();if(!i)return;const t=ts(i,{perms:ot.upgradesOf(i.id)}),e=yo(i);rr(P.heroCard),P.heroCard.innerHTML=ih(i,{showTraits:!1}),nh(P.heroCard),P.heroName.textContent=zi(i),P.heroSub.innerHTML=`<span class="pill lvl">Lv.${t.level}</span>
    <span class="pill upg">강화 +${ot.upgradeTotal(i.id)}</span>
    <span class="pill ghost">${e.icon} ${e.ko}</span>
    <span class="serial">#${vo(i.serial)}</span>`,P.heroGrowth&&(P.heroGrowth.innerHTML=eh(i)),P.heroStats.innerHTML=$f(t),P.skillName.textContent=e.skillName,P.skillTag.textContent=`${e.ko} 속성`,P.skillDesc.textContent=e.skillDesc,P.partBonus.innerHTML=Ru(i).map(n=>`<li><span class="bk">${Qe(n.slotKo)}</span>
        <span class="bv">${Qe(n.name)}</span>
        <span class="bp">+${n.pct}% ${n.label}</span></li>`).join(""),P.bestTime.textContent=_o(ot.best.time),P.bestWave.textContent=String(ot.best.wave),P.bestKills.textContent=sr(ot.best.kills),Yr(),qr()}function qr(){const i=In(ot.progress.selected),t=P.battleBtn.querySelector(".cta-main");t&&(t.textContent=`스테이지 ${i.n} 출격`);const e=i.bossCycleLabel?` · ${i.bossCycleLabel}`:"";P.ctaSub.textContent=`${i.name} · 보스 ${i.bossPlan.length} · ${i.duration}초 생존${e}`}function My(i){return(Qc[i]||i).replace(/^사막 /,"")}function Yr(){const i=ot.progress.cleared,t=ot.progress.selected,e=Math.max(1,i+1),n=Math.min(Jc,Math.max(12,e+4));P.stageTag.textContent=`${i} / ∞`,P.stageStrip.innerHTML=Array.from({length:n},(o,l)=>{const c=l+1,h=In(c),d=ot.stageUnlocked(c),u=ot.stageCleared(c),f=c===t,p=h.bossCycleLabel?`×${String(Number(h.bossScale.toFixed(3)))}`:"👑";return`<button type="button" role="option" aria-selected="${f}" data-stage="${c}"
      class="stage${f?" is-on":""}${u?" is-done":""}${d?"":" is-locked"}"
      ${d?"":"disabled"} title="S${c} ${Qe(h.name)} · ${Qe(h.bossNames.join(" / "))}${h.bossCycleLabel?" · "+Qe(h.bossCycleLabel):""}">
      <span class="stage-no">${c}</span>
      <span class="stage-name">${Qe(My(h.bossKind))}</span>
      <span class="stage-boss${h.bossCycleLabel?" is-cycle":""}">${u?"✓":d?p:"🔒"}</span>
    </button>`}).join("");const s=In(t);P.stageDesc.textContent=`S${t} ${s.name} · ${s.theme.ko} · 보스 ${s.bossNames.join(" / ")}${s.bossCycleLabel?` · ${s.bossCycleLabel}`:""}`;const r=Math.max(0,t-1),a=62;P.stageStrip.clientWidth>0&&(P.stageStrip.scrollLeft=Math.max(0,r*a-P.stageStrip.clientWidth/2+a/2))}function ri(){const i=th();if(!i)return;const t=Ya(i),e=yo(i),n=ot.activeId===i.id;P.upTarget.innerHTML=`
    <div class="up-target-art"><img alt="" data-thumb="${i.id}" src="${Za}" /></div>
    <div class="up-target-body">
      <div class="up-target-name">
        <h3>${Qe(zi(i))}</h3>
        <span class="pill" style="--c:${t.color}">${t.label}</span>
        <span class="pill ghost">${e.icon} ${e.ko}</span>
      </div>
      ${eh(i)}
      <p class="up-target-note">${n?"지금 출격 중":"대기 중"} · 강화는 이 드래곤에만 적용됩니다</p>
    </div>
    <button class="up-equip${n?" is-on":""}" type="button" data-equip-target="${i.id}" ${n?"disabled":""}>
      ${n?"출격 중":"출격시키기"}
    </button>`,fu(P.upTarget,160),P.upPicker.innerHTML=ot.dragons.map(s=>{const r=os(s),a=ot.upgradeTotal(s.id),o=s.id===i.id;return`<button class="uppick${o?" is-on":""}" type="button" role="option" aria-selected="${o}"
        data-pick="${s.id}" data-rarity="${s.rarity}" style="--rar:${Ya(s).color}"
        title="${Qe(zi(s))} · Lv.${r.level} · 강화 +${a}">
        <img alt="" data-thumb="${s.id}" src="${Za}" draggable="false" />
        <span class="uppick-lv">Lv.${r.level}</span>
        ${a>0?`<span class="uppick-upg">+${a}</span>`:""}
        ${ot.activeId===s.id?'<span class="uppick-fight" aria-label="출격 중">⚔</span>':""}
      </button>`}).join(""),fu(P.upPicker,120),P.upList.innerHTML=Zr.map(s=>{const r=ot.permLevel(s.id,i.id),a=r>=s.max,o=ot.permNextCost(s.id,i.id),l=!a&&ot.gold>=o;return`<li class="up${a?" maxed":""}" data-id="${s.id}">
      <span class="up-icon">${s.icon}</span>
      <div class="up-body">
        <div class="up-head">
          <b>${s.name}</b>
          <span class="up-lv">Lv.${r}<i>/${s.max}</i></span>
        </div>
        <p class="up-desc">${s.desc(r)}${r<s.max?` <em>→ ${s.desc(r+1)}</em>`:""}</p>
        <div class="up-dots">${Array.from({length:s.max}).map((c,h)=>`<i class="${h<r?"on":""}"></i>`).join("")}</div>
      </div>
      <button class="up-buy ${l?"":"off"}" type="button" ${a?"disabled":""} data-buy="${s.id}">
        ${a?"MAX":`💰 ${sr(o)}`}
      </button>
    </li>`}).join(""),P.upNote.textContent=`보유 골드 💰 ${sr(ot.gold)} · 강화는 드래곤마다 따로 쌓입니다.`}function So(){const i=ot.pending.length;P.hatchCue.hidden=i===0,i>0&&(P.hatchCue.querySelector(".hc-text").textContent=i>1?`${i}개 부화`:"알 깨기!")}function yy(){if(Sc.length){const i=Sc.shift();if(as[i])return as[i]}return xu()}function Sy(i){const t=i===1?100:450,e=i===1?900:4e3;return ot.gems>=t?(ot.spend(0,t),!0):ot.gold>=e?(ot.spend(e,0),!0):(Dn(`젬이 부족해요 · 💎 ${t} 또는 💰 ${e.toLocaleString()} 필요`),!1)}async function bo(i=1,{free:t=!1}={}){if(Ur||!t&&!Sy(i))return null;Ur=!0,Wn(),_e.unlock(),P.pull1.disabled=!0,P.pull5.disabled=!0,P.adPull1&&(P.adPull1.disabled=!0),P.gachaHint.textContent=t?"무료 알이 굴러가는 중…":"알이 굴러가는 중…";const e=[];for(let s=0;s<i;s++)e.push(yy());const n=[];for(let s=0;s<i;s++){const r=i===1?3600:s===0?2200:760,a=i===1?_l(30,34):s===0?_l(22,25):_l(5,7);await Zs.spinTo(e[s].id,{duration:r,distance:a});const o=Oi[e[s].rarity];Zs.setFrameColor(o.color,o.glow),_e.reveal(o.rank),ot.pulls++,ot.addPending(e[s].id),n.push(e[s].id),s<i-1&&await Vs(280)}return ot.save(),Ur=!1,P.pull1.disabled=!1,P.pull5.disabled=!1,P.adPull1&&(P.adPull1.disabled=!1),So(),P.gachaHint.textContent=ot.pending.length>0?`알 ${ot.pending.length}개가 부화를 기다려요 — [알 깨기]를 눌러 주세요!`:"한 번 더 돌려볼까요?",ot.pending.length&&sh(),n}function _l(i,t){return i+Math.random()*(t-i)}function pu(){const i=!!Zn.supported;P.app.classList.toggle("has-ads",i),P.adPull1&&(P.adPull1.hidden=!i,P.adPull1.disabled=!1)}function qf(i,t){return i.status==="unsupported"?"지금은 광고를 볼 수 없어요":i.status==="failed"?"광고를 불러오지 못했어요 · 잠시 후 다시 시도해 주세요":`광고를 끝까지 봐야 ${t} 받을 수 있어요`}async function Yf(){if(Ur||Ys)return;Ys=!0,P.adPull1&&(P.adPull1.disabled=!0);const i=await Zn.showRewarded();if(P.adPull1&&(P.adPull1.disabled=!1),Ys=!1,i.status!=="rewarded"){Dn(qf(i,"무료 뽑기를"),2200);return}await bo(1,{free:!0})}function sh(){if(!ot.pending.length)return;const i=ot.pending[0],t=as[i.egg];P.hatchEggImg.src=t.img,P.hatchEggImg.alt=t.name,P.hatch.classList.add("open"),P.hatch.setAttribute("aria-hidden","false"),rh(),ah(),_e.click()}function wo(){rr(P.revealCard),Cu(6),P.hatch.classList.remove("open"),P.hatch.setAttribute("aria-hidden","true"),rh(),So(),qs==="home"&&Kn(),qs==="dex"&&Hi()}function rh(){rr(P.revealCard),P.hatchStage.hidden=!1,P.revealWrap.hidden=!0,P.revealCard.innerHTML="",P.eggWrap.classList.remove("shake","cracking","bursting"),P.eggWrap.style.opacity="",P.hatchBtn.hidden=!1,P.hatchBtn.disabled=!1,P.hatchTitle.textContent="알이 흔들리고 있어요…",P.hatchSub.textContent="톡톡 두드리면 곧 부화해요"}function ah(){const i=ot.pending.length;P.hatchStep.textContent=i?`부화 대기 ${i}개`:"";const t=i>0&&!P.revealWrap.hidden;P.nextHatch.hidden=!t,t&&(P.nextHatchSub.textContent=`${i}개 남음`)}async function ea(){if(xl)return null;const i=ot.pending[0];if(!i)return null;const t=as[i.egg];if(xl=!0,P.hatchBtn.disabled=!0,P.hatchTitle.textContent="흔들… 흔들…",P.hatchSub.textContent="금이 가고 있어요!",P.eggWrap.classList.remove("cracking","bursting"),P.eggWrap.classList.add("shake"),_e.crack(.35),await Vs(180),_e.crack(.55),await Vs(190),P.eggWrap.classList.remove("shake"),P.eggWrap.classList.add("cracking"),_e.crack(1),navigator.vibrate)try{navigator.vibrate([10,30,14])}catch{}await Vs(420),P.eggWrap.classList.add("bursting"),P.hatchTitle.textContent="쩍—!";const e=wc(t.id),n=ot.addDragon(e);return ot.takePending(0),ot.save(),Wn(),await Vp(n,gs).catch(()=>{}),_e.burst(El(n.rarity)),await Vs(200),by(n),xl=!1,P.hatchBtn.disabled=!1,n}function by(i){const t=Ya(i);rr(P.revealCard),P.hatchStage.hidden=!0,P.revealWrap.hidden=!1,P.revealCard.innerHTML=ih(i,{isNew:!0}),nh(P.revealCard);const e=P.revealCard.querySelector(".dc");requestAnimationFrame(()=>e&&e.classList.add("pop")),_e.reveal(Math.max(1,t.rank)),P.equipNew.dataset.id=i.id,P.equipNew.classList.toggle("is-equipped",ot.activeId===i.id),ah()}function Eo(i){const t=ot.setActive(i);return t?(Wn(),_e.click(),t):null}function wy(){const i=ot.dragons.slice(0,4);if(P.recentCount.textContent=`${ot.dragons.length}마리`,!i.length){P.recentStrip.innerHTML='<p class="recent-empty">아직 부화한 드래곤이 없어요</p>';return}P.recentStrip.innerHTML=i.map(n=>`<button class="recent-item" type="button" data-id="${n.id}" style="--rar:${Oi[n.rarity].color}" aria-label="${Qe(zi(n))} 상세">
        <img alt="" data-thumb="${n.id}" src="${Za}" />
        <span>#${vo(n.serial)}</span>
      </button>`).join(""),P.recentStrip.querySelectorAll(".recent-item").forEach(n=>{const s=n.dataset.id;n.addEventListener("click",()=>oh(s))});const t=new Map(i.map(n=>[n.id,n]));let e=Promise.resolve();for(const n of P.recentStrip.querySelectorAll("img[data-thumb]")){const s=t.get(n.dataset.thumb);s&&(e=e.then(()=>Cc(s,gs,200)).then(r=>{r&&n.isConnected&&(n.src=r)}).catch(()=>{}))}}function Hi(){const i=ot.dragons;P.dragonEmpty.hidden=i.length>0,P.dexSummary.textContent=`부화 ${i.length}마리 · 6파츠 조합 · 80% 속성 친화`,P.dragonGrid.innerHTML=i.slice(0,48).map(s=>{const r=Oi[s.rarity],a=s.id===ot.activeId,o=os(s),l=ot.upgradeTotal(s.id);return`<button class="dg${a?" is-active":""}" type="button" data-id="${s.id}" data-rarity="${s.rarity}" style="--rar:${r.color}"
        aria-label="${Qe(zi(s))} #${s.serial} Lv.${o.level} 강화 +${l} 상세 보기">
        <span class="dg-art"><img alt="" draggable="false" data-thumb="${s.id}" src="${Za}" />
          <span class="dg-upg">강화 +${l}</span>
        </span>
        <span class="dg-name">${Qe(zi(s))}</span>
        <span class="dg-sub"><i>#${vo(s.serial)}</i><span class="dg-lv">Lv.${o.level}</span></span>
        ${a?'<span class="dg-active">출격 중</span>':""}
      </button>`}).join("");const t=new Map(i.map(s=>[s.id,s])),e=[...P.dragonGrid.querySelectorAll("img[data-thumb]")];let n=Promise.resolve();for(const s of e){const r=t.get(s.dataset.thumb);r&&(n=n.then(()=>Cc(r,gs,220)).then(a=>{a&&s.isConnected&&(s.src=a)}).catch(()=>{}))}}function oh(i){const t=ot.findDragon(i);if(!t)return;const e=ts(t,{perms:ot.upgradesOf(t.id)}),n=yo(t),s=ot.activeId===t.id;rr(P.detailBox),P.detailBox.innerHTML=`
    ${ih(t)}
    ${eh(t)}
    <div class="detail-stats">
      <ul class="statlist">${$f(e)}</ul>
    </div>
    <div class="panel detail-skill">
      <div class="panel-head"><h3>⚡ ${n.skillName}</h3><span class="panel-tag">${n.ko}</span></div>
      <p class="skill-desc">${n.basicDesc} ${n.skillDesc}</p>
    </div>
    <button class="btn btn-primary" type="button" id="detailEquip" ${s?"disabled":""}>
      <span class="btn-label">${s?"출격 중인 드래곤":"출격 드래곤으로 설정"}</span>
    </button>
    <button class="btn btn-ghost wide" type="button" id="detailUpgrade">
      <span class="btn-label">이 드래곤 강화하기</span>
      <span class="btn-sub">Lv.${e.level} · 강화 +${ot.upgradeTotal(t.id)}</span>
    </button>
    <button class="btn btn-ghost wide" type="button" id="detailClose"><span class="btn-label">닫기</span></button>`,nh(P.detailBox),P.detail.classList.add("open"),P.detail.setAttribute("aria-hidden","false"),P.detailBox.querySelector("#detailClose").addEventListener("click",Ks),P.detailBox.querySelector("#detailUpgrade").addEventListener("click",()=>{ki=t.id,Ks(),ta("upgrade")});const r=P.detailBox.querySelector("#detailEquip");r&&!s&&r.addEventListener("click",()=>{Eo(t.id),Ks(),Hi(),Kn(),ri(),Dn(`${zi(t)} 출격 준비 완료!`)})}function Ks(){rr(P.detailBox),P.detail.classList.remove("open"),P.detail.setAttribute("aria-hidden","true")}function Ey(){const i=ot.activeDragon();if(!i)return null;if(j&&j.dragon&&j.dragon.id===i.id)return j;if(j){j.dispose(),j=null;const t=P.arena,e=document.createElement("canvas");e.id="arena",e.className="arena-canvas",t.replaceWith(e),P.arena=e}return j=new jM(P.arena,P.overlay,{dragon:i,meta:ot,sfx:_e,perms:ot.upgradesOf(i.id),stage:In(ot.progress.selected),onHud:ch,onLevelUp:Ty,onEnd:Cy,onEvent:Ay}),j.ok?j:(Dn("이 브라우저에서 3D를 시작할 수 없어요 (WebGL 필요)"),null)}function lh(){var t;Zn.preload(),Mo=!1;const i=Ey();i&&(i.setStage(In(ot.progress.selected)),ta("home"),P.battle.hidden=!1,P.battle.setAttribute("aria-hidden","false"),document.body.classList.add("in-battle"),P.joyHint.classList.add("show"),setTimeout(()=>P.joyHint.classList.remove("show"),2600),P.bossGroup.hidden=!0,P.bossGroup.innerHTML="",bc="",ch(i.hudState()),i.start(),jr=!0,P.luCards.innerHTML="",P.levelup.classList.remove("open"),P.pauseMenu.classList.remove("open"),P.result.classList.remove("open"),requestAnimationFrame(()=>i.resize()),_e.unlock(),(t=_e.battleStart)==null||t.call(_e))}function Zf(){jr=!1,P.battle.hidden=!0,P.battle.setAttribute("aria-hidden","true"),document.body.classList.remove("in-battle"),P.levelup.classList.remove("open"),P.pauseMenu.classList.remove("open"),P.result.classList.remove("open"),j&&(j.paused=!0,j.stop())}let mu=-1;function ch(i){if(!i)return;const t=Math.max(0,Math.min(1,i.hp/Math.max(1,i.maxHp)));P.hpFill.style.width=`${t*100}%`,P.hpFill.classList.toggle("low",t<.3);const e=Math.ceil(Math.min(i.hp,i.maxHp));P.hpText.textContent=i.shield>0?`${e} / ${i.maxHp}  +${Math.ceil(i.shield)}`:`${e} / ${i.maxHp}`,P.xpFill.style.width=`${Math.min(100,i.xp/Math.max(1,i.xpNeed)*100)}%`,P.lvNum.textContent=String(i.level),P.timer.textContent=_o(i.time),P.waveChip.textContent=`S${i.stage} · 웨이브 ${i.wave}`,P.killChip.textContent=`☠ ${i.kills}`,P.runGold.textContent=`💰 ${i.gold}  💎 ${i.gems}`,P.skillChip&&i.skillName&&(P.skillChip.style.setProperty("--el",i.skillColor||"#ffd35c"),P.hudSkillIcon&&(P.hudSkillIcon.textContent=i.skillIcon||"✨"),P.hudSkillName&&(P.hudSkillName.textContent=i.skillName),P.hudSkillLv&&(P.hudSkillLv.textContent=`Lv.${i.skillLevel||1}`),i.skillCasts!==void 0&&i.skillCasts!==mu&&(mu=i.skillCasts,P.skillChip.classList.remove("cast"),P.skillChip.offsetWidth,P.skillChip.classList.add("cast")));const n=i.bosses&&i.bosses.length>0,s=n?i.bosses.map(r=>`${r.kind}:${r.name}`).join("|"):"";if(s!==bc&&(bc=s,P.bossGroup.hidden=!n,P.bossGroup.classList.toggle("multi",n&&i.bosses.length>1),P.bossGroup.innerHTML=n?i.bosses.map(r=>`<div class="bossbar" data-kind="${r.kind}">
              <span>${Qe(r.name)}</span>
              <div class="bossbar-track"><i style="width:${Math.max(0,r.hpPct*100)}%"></i></div>
            </div>`).join(""):""),n){const r=P.bossGroup.querySelectorAll(".bossbar");i.bosses.forEach((a,o)=>{const l=r[o]&&r[o].querySelector(".bossbar-track i");l&&(l.style.width=`${Math.max(0,a.hpPct*100)}%`)})}}function Ty(i,t){P.levelup.classList.add("open"),P.levelup.setAttribute("aria-hidden","false"),P.luCards.innerHTML=i.map((n,s)=>`<button class="lucard tier-${n.tier}" type="button" data-id="${n.id}" style="--i:${s}${n.color?`;--el:${n.color}`:""}">
        <span class="lu-icon">${n.icon}</span>
        <span class="lu-card-title">${n.title}</span>
        <span class="lu-card-desc">${n.desc}</span>
        <span class="lu-lv">${n.lvLabel||(n.id==="evolve"?"각성":`Lv ${((j==null?void 0:j.levels[n.id])||0)+1}/${n.max}`)}</span>
      </button>`).join("");const e=P.levelup.querySelector(".lu-sub");e&&(e.textContent=`일시정지 · Lv.${t} · 3장 중 1장을 고르세요`)}function Kf(i){j&&(P.levelup.classList.remove("open"),P.levelup.setAttribute("aria-hidden","true"),j.takeUpgrade(i),_e.click(),j.pendingLevels>0)}function Ay(i,t){i==="bossSpawn"&&Dn(`⚠️ ${(t==null?void 0:t.name)||"보스"} 등장!`,2200)}function Cy(i){Zn.preload();const t=!i.win&&i.reason==="hp"&&!Mo&&!!Zn.supported;P.levelup.classList.remove("open"),P.pauseMenu.classList.remove("open"),t?yi=i:(yi=null,Jf(i)),P.reviveAdBtn&&(P.reviveAdBtn.hidden=!t),Ry(i),P.result.classList.add("open"),P.result.setAttribute("aria-hidden","false")}function Jf(i){if(!i||i.claimed)return;i.claimed=!0;const t=In(i.stage||1),e=i.win&&!ot.stageCleared(i.stage||1);i.goldReward=Math.round((i.gold+i.time*2)*t.goldMul),i.gemReward=Math.round((i.gems+8+i.kills/25+(i.win?45:0)+(i.wave-1)*2)*t.gemMul+(e?t.firstClearGems:0)),ot.addGold(i.goldReward),ot.addGems(i.gemReward),ot.recordRun({time:i.time,wave:i.wave,kills:i.kills,level:i.level,win:i.win}),i.win&&(i.unlocked=ot.completeStage(i.stage||1),i.firstClear=e);const n=i.dragon?ot.findDragon(i.dragon.id):ot.activeDragon();if(n){const s=Pp({...i,win:!!i.win}),r=Mu(n,s);i.dragonId=n.id,i.dragonLevel=r.after,i.dragonXp=r.gained,i.dragonLeveled=r.leveled}ot.save(),Wn(),Yr(),qr()}function Qf(){yi&&(Jf(yi),yi=null)}function Ry(i){const t=i.stage||1,e=In(t);P.resEyebrow.textContent=i.win?`STAGE ${t} CLEAR`:`STAGE ${t} FAILED`,P.resEyebrow.className=`res-eyebrow ${i.win?"win":""}`,P.resTitle.textContent=i.win?`${e.name} 정리 완료!`:"쓰러졌습니다",P.resSub.textContent=i.win?i.unlocked?`스테이지 ${i.unlocked} 해금! 바로 다음 전장에 도전할 수 있어요.`:"이미 정리한 전장입니다 · 더 높은 스테이지에 도전해 보세요.":i.reason==="quit"?"전장에서 후퇴했습니다.":"더 강해져서 다시 도전해 보세요.",P.resTime.textContent=_o(i.time),P.resWave.textContent=`${i.wave}/${i.waveCount||i.wave}`,P.resKills.textContent=String(i.kills),P.resLevel.textContent=String(i.level),P.resGold.textContent=i.claimed?`+${i.goldReward}`:"—",P.resGem.textContent=i.claimed?`+${i.gemReward}`:"—";const n=i.claimed&&i.dragonXp?i.dragonLeveled?` · 🐲 Lv.${i.dragonLevel} 달성!`:` · 🐲 ${i.dragonXp} XP`:"";P.resNote.textContent=i.claimed?`전투 골드 ${i.gold} + 생존 보너스${i.firstClear?" + 첫 클리어 젬 보너스":""}${n} · 이 드래곤만 성장합니다`:"광고를 끝까지 보면 그 자리에서 부활해 이번 판을 이어갈 수 있어요"}async function Py(){if(!yi||Ys)return;Ys=!0,P.reviveAdBtn&&(P.reviveAdBtn.disabled=!0);const i=await Zn.showRewarded();if(P.reviveAdBtn&&(P.reviveAdBtn.disabled=!1),Ys=!1,i.status!=="rewarded"){Dn(qf(i,"부활을"),2200);return}jf()}function jf(){var i;return!yi||(yi=null,Mo=!0,P.reviveAdBtn&&(P.reviveAdBtn.hidden=!0),P.result.classList.remove("open"),P.result.setAttribute("aria-hidden","true"),!j||!j.revive())?!1:(jr=!0,ch(j.hudState()),Dn("부활했습니다! 잠시 무적이에요",2400),(i=_e.levelup)==null||i.call(_e),!0)}P.tabbar.addEventListener("click",i=>{const t=i.target.closest(".tab");t&&ta(t.dataset.tab)});P.soundBtn.addEventListener("click",()=>{_e.unlock();const i=_e.toggle();P.soundBtn.setAttribute("aria-pressed",String(i)),P.soundBtn.setAttribute("aria-label",i?"소리 끄기":"소리 켜기"),P.app.classList.toggle("muted",!i),i&&_e.click()});P.battleBtn.addEventListener("click",lh);P.stageStrip.addEventListener("click",i=>{const t=i.target.closest(".stage");if(!t||t.disabled)return;const e=Number(t.dataset.stage);ot.selectStage(e)&&(_e.click(),Yr(),qr())});P.upList.addEventListener("click",i=>{var r;const t=i.target.closest("[data-buy]");if(!t)return;const e=th();if(!e)return;const n=t.dataset.buy,s=ot.permNextCost(n,e.id);if(Number.isFinite(s)){if(ot.gold<s){Dn("골드가 부족해요 · 전투에서 골드를 모아보세요");return}ot.buyPerm(n,e.id)&&((r=_e.upgrade)==null||r.call(_e),Wn(),ri(),Kn())}});P.upPicker.addEventListener("click",i=>{const t=i.target.closest("[data-pick]");t&&t.dataset.pick!==ki&&(ki=t.dataset.pick,_e.click(),ri())});P.upTarget.addEventListener("click",i=>{const t=i.target.closest("[data-equip-target]");!t||t.disabled||(Eo(t.dataset.equipTarget),ri(),Kn(),Hi(),Dn("출격 드래곤을 바꿨어요"))});P.pull1.addEventListener("click",()=>bo(1));P.pull5.addEventListener("click",()=>bo(5));P.adPull1&&P.adPull1.addEventListener("click",Yf);P.reviveAdBtn&&P.reviveAdBtn.addEventListener("click",Py);P.hatchCue.addEventListener("click",sh);P.dragonGrid.addEventListener("click",i=>{const t=i.target.closest(".dg");t&&oh(t.dataset.id)});P.detail.addEventListener("click",i=>{i.target===P.detail&&Ks()});P.hatchClose.addEventListener("click",wo);P.hatchBtn.addEventListener("click",ea);P.eggWrap.addEventListener("click",ea);P.eggWrap.addEventListener("keydown",i=>{(i.key==="Enter"||i.key===" ")&&(i.preventDefault(),ea())});P.nextHatch.addEventListener("click",async()=>{rh(),ah(),await Vs(60),ea()});P.equipNew.addEventListener("click",()=>{const i=P.equipNew.dataset.id;i&&(Eo(i),Dn("출격 드래곤을 교체했어요!"),P.equipNew.classList.add("is-equipped"),P.equipNew.querySelector(".btn-label").textContent="출격 중",Kn(),Hi())});P.revealClose.addEventListener("click",wo);P.pauseBtn.addEventListener("click",()=>{if(!j||!jr||j.ended)return;j.paused=!0;const i=j.hudState();P.pauseStats.innerHTML=`<span>⏱ ${_o(i.time)}</span><span>🌊 웨이브 ${i.wave}</span><span>☠ ${i.kills}</span><span>Lv.${i.level}</span>`,P.pauseMenu.classList.add("open")});P.resumeBtn.addEventListener("click",()=>{P.pauseMenu.classList.remove("open"),j&&(j.paused=!1,j.last=performance.now())});P.quitBtn.addEventListener("click",()=>{P.pauseMenu.classList.remove("open"),j&&!j.ended&&j.finish(!1,"quit")});P.againBtn.addEventListener("click",()=>{Qf(),P.result.classList.remove("open"),lh()});P.homeBtn.addEventListener("click",()=>{Qf(),P.result.classList.remove("open"),Zf(),ta("home"),Kn()});P.luCards.addEventListener("click",i=>{const t=i.target.closest(".lucard");t&&Kf(t.dataset.id)});document.addEventListener("keydown",i=>{if(i.key==="Escape"){if(P.detail.classList.contains("open"))return Ks();if(P.hatch.classList.contains("open"))return wo();if(P.pauseMenu.classList.contains("open")&&j&&!j.ended){P.pauseMenu.classList.remove("open"),j.paused=!1;return}jr&&j&&!j.ended&&(j.paused=!0,P.pauseMenu.classList.add("open"))}});const tp=()=>{try{_e.unlock()}catch{}window.removeEventListener("pointerdown",tp)};window.addEventListener("pointerdown",tp,{once:!0});P.oddsLine.textContent=`8종의 알 · ${gp()}`;P.soundBtn.setAttribute("aria-pressed",String(_e.enabled));P.app.classList.toggle("muted",!_e.enabled);Zs.setFrameColor("#ff4dd2","rgba(255,77,210,.7)");Kn();ri();Hi();Wn();So();my();Zn.init({onStart:()=>_e.pauseForAd(),onEnd:()=>_e.resumeFromAd()}).then(()=>pu()).catch(()=>pu());const Ly=Promise.all(rs.map(i=>new Promise(t=>{const e=new Image;e.onload=t,e.onerror=t,e.src=i.img})));function Iy(){if(!j)return null;const i=j.hudState();return{...i,enemyCount:i.enemies,projectileCount:i.projectiles,gemCount:i.gemsOnGround,levelupOpen:j.levelupOpen,pendingLevels:j.pendingLevels,ended:j.ended,paused:j.paused,levels:{...j.levels},stats:{atk:j.stats.atk,aspd:j.stats.aspd,maxHp:j.stats.maxHp,crit:j.stats.crit,element:j.stats.element,skillLevel:j.stats.skillLevel,skillMult:j.stats.skillMult,skillRadius:j.stats.skillRadius,skillCd:j.stats.skillCd},skillCasts:j.skillCasts||0,ok:j.ok}}window.__dragonSurvivor={ready:!1,meta:ot,ads:Zn,get arena(){return j},state:()=>({tab:qs,gold:ot.gold,gems:ot.gems,busy:Ur,activeId:ot.activeId,dragons:ot.dragons.length,pending:ot.pending.length,hatchOpen:P.hatch.classList.contains("open"),detailOpen:P.detail.classList.contains("open"),battleOpen:!P.battle.hidden,battle:Iy(),perms:vl(ot.activeId),dragonUpgrades:JSON.parse(JSON.stringify(ot.dragonUpgrades)),upgradeTarget:ki,growth:ot.dragons.slice(0,48).map(i=>{const t=os(i);return{id:i.id,serial:i.serial,level:t.level,xp:t.xp,into:t.into,need:t.need,upgrades:ot.upgradeTotal(i.id),perms:vl(i.id)}}),best:{...ot.best},stage:ot.progress.selected,progress:{...ot.progress},stages:Jc,infinite:!0,levels:j?{...j.levels}:{},elapsed:j?j.time:0,ads:{supported:!!Zn.supported,groupId:Zn.adGroupId,reviveOffered:!!yi,reviveUsed:Mo,reviveVisible:!!(P.reviveAdBtn&&!P.reviveAdBtn.hidden),freePullVisible:!!(P.adPull1&&!P.adPull1.hidden)}}),startBattle:lh,leaveBattle:Zf,setTab:ta,pull:bo,queue:i=>{Sc=[...i]},openHatch:sh,hatchCurrent:ea,closeHatch:wo,equipDragon:Eo,openDetail:oh,closeDetail:Ks,buyUpgrade:(i,t)=>{const e=ot.findDragon(t)||th(),n=e?ot.buyPerm(i,e.id):!1;return n&&(Wn(),ri(),Kn()),n},setUpgradeTarget:i=>(ki=i,qs==="upgrade"&&ri(),ki),pickLevelUp:Kf,dev:{setTossFrame:i=>{const t=document.documentElement;return t.classList.toggle("in-toss",!!i),t.style.setProperty("--capsule-top",i?"52px":"0px"),!0},setTimeScale:i=>{j&&(j.timeScale=i)},setTime:i=>{j&&(j.time=i)},spawnEnemyAt:(i,t,e)=>{if(!j)return null;const n=j.spawnEnemy(i);return n&&(n.x=j.hero.x+(t||2),n.z=j.hero.z+(e||0)),!!n},hatch:i=>{const t=ot.addDragon(wc(i||"white"));return Wn(),Hi(),t.id},spawnBoss:(i,t,e)=>j?(j.spawnBoss(i||"goblin-king",t===void 0?{}:{x:t,z:e}),!0):!1,bossInfo:()=>j?j.bosses.map(i=>({kind:i.kind,name:i.name,hp:i.hp,maxHp:i.maxHp,x:i.x,z:i.z,state:i.state,move:i.move?i.move.id:null,pose:i.pose,alive:i.alive})):[],forceBossMove:i=>{if(!j)return!1;const t=j.bosses.find(e=>e.alive);return t?(t.cds={},j.startBossMove(t,1,i),t.move?t.move.id:null):!1},forceBossMoveAll:i=>{if(!j)return!1;for(const t of j.bosses)t.alive&&(t.cds={},j.startBossMove(t,1,i));return!0},selectStage:i=>{const t=ot.selectStage(i);return t&&(Yr(),qr()),t},clearStage:i=>{const t=ot.completeStage(i);return Yr(),qr(),t},stageInfo:i=>{const t=In(i||ot.progress.selected);return{n:t.n,name:t.name,theme:t.theme.ko,duration:t.duration,waveCount:t.waveCount,bossTimes:t.bossTimes,bossKinds:t.bossPlan.map(e=>e.kind),bossKind:t.bossKind,bossCycle:t.bossCycle,bossScale:t.bossScale,bossCycleLabel:t.bossCycleLabel,bossHpMul:t.bossHpMul,pool:t.pool.map(([e,n])=>[e,Math.round(n*100)/100]),maxEnemies:t.maxEnemies,batch:t.batch,hpMul:t.hpMul,dmgMul:t.dmgMul,bossDmgMul:t.bossDmgMul,goldMul:t.goldMul}},bossCatalog:()=>lo.map((i,t)=>({index:t,kind:i,name:Qc[i],moves:Hf(i).map(e=>({id:e.id,name:e.name,effect:e.effect,shape:e.shape}))})),spawnBossScaled:(i,t,e,n)=>j?(j.spawnBoss(i,{x:e,z:n,scaleMul:t}),!0):!1,hazardInfo:()=>j?{zones:j.zones.length,shockwaves:j.shockwaves.length,lasers:j.lasers.length,pulls:j.pulls.length,chains:j.chains.length,strikes:j.strikes.length,bullets:j.bullets.length}:null,seamStats:()=>{if(!j)return null;const i=j.terrain.floor.material,e=i.map.image,n=e.width,s=e.height,r=document.createElement("canvas");r.width=n,r.height=s;const a=r.getContext("2d");a.drawImage(e,0,0);const o=a.getImageData(0,0,n,s).data,l=(d,u)=>{let f=0;for(let p=0;p<s;p++){const v=(p*n+d)*4,m=(p*n+u)*4;f+=Math.abs(o[v]-o[m])+Math.abs(o[v+1]-o[m+1])+Math.abs(o[v+2]-o[m+2])}return f/(s*3)},c=i.normalMap;let h=null;if(c&&c.image&&c.image.data){const d=c.image.width,u=c.image.data,f=(p,v)=>{let m=0;for(let g=0;g<d;g++){const x=(g*d+p)*4,y=(g*d+v)*4;m+=Math.abs(u[x]-u[y])+Math.abs(u[x+1]-u[y+1])}return m/(d*2)};h={edge:f(0,d-1),inner:f(d>>1,(d>>1)+1)}}return{width:n,edge:l(0,n-1),inner:l(n>>1,(n>>1)+1),rowEdge:(()=>{let d=0;for(let u=0;u<n;u++){const f=u*4,p=((s-1)*n+u)*4;d+=Math.abs(o[f]-o[p])+Math.abs(o[f+1]-o[p+1])+Math.abs(o[f+2]-o[p+2])}return d/(n*3)})(),normal:h}},damageHero:i=>{j&&j.damageHero(i)},setHp:i=>{j&&(j.hp=i)},grantXp:i=>{j&&j.addXp(i)},killBoss:i=>{if(!j)return!1;const t=i?j.bosses.filter(e=>e.kind===i):[...j.bosses];for(const e of t)j.hitEnemy(e,1e12,{});return!0},castSkillNow:()=>j?(j.castSkill(),!0):!1,setSkillLevel:i=>j?j.setSkillLevel(i):0,stepSkillFx:i=>j?j.stepSkillFx(i):!1,resumeBattle:()=>(j&&(j.paused=!1,j.last=performance.now()),!0),skillFx:()=>j!=null&&j.skillfx?j.skillfx.info():null,skillInfo:()=>j?{name:j.stats.skillName,kind:j.stats.skill.kind,level:j.stats.skillLevel,mult:j.stats.skillMult,radius:j.stats.skill.radius*j.stats.skillRadius,cd:j.stats.skill.cd*j.stats.skillCd,jumps:j.stats.skillJumps,rays:j.stats.skillRays}:null,finish:i=>{j&&j.finish(!!i,"dev")},reviveNow:()=>jf(),adPull:()=>Yf(),addGold:i=>{ot.addGold(i),Wn()},addGems:i=>{ot.addGems(i),Wn()},resetSave:()=>{ot.reset(),Wn(),Kn(),Hi(),ri()},auraStats:Gp,statsApi:{computeStats:ts},dragonGrowth:i=>{const t=ot.findDragon(i||ot.activeId);if(!t)return null;const e=os(t);return{id:t.id,level:e.level,xp:e.xp,into:e.into,need:e.need,pct:e.pct,upgrades:ot.upgradeTotal(t.id),perms:vl(t.id),levelMul:_u(e.level)}},addDragonXp:(i,t)=>{const e=ot.findDragon(i||ot.activeId);if(!e)return null;const n=Mu(e,t);return ot.save(),Kn(),qs==="upgrade"&&ri(),n},partCount:Js.reduce((i,t)=>i+t.parts.length,0),elements:Object.keys(Xn),elementMeta:i=>Xn[i],signatureTrait:Tp,dragonElement:i=>{const t=ot.findDragon(i||ot.activeId);return t?Si(t):null}}};Ly.then(()=>{window.__dragonSurvivor.ready=!0,P.app.classList.add("ready")});
