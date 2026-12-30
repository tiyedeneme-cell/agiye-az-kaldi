/* "Nesil" — his: ses, parçacık, sarsıntı. Oyunun kuralını bilmez.
   Üç kademe: 1 küçük (boncuk yendi), 2 orta (biri zıpladı), 3 büyük (sayı patladı, puan indi). */
const AZ=matchMedia('(prefers-reduced-motion:reduce)').matches;
let sesli=true;try{sesli=localStorage.getItem('nesil-ses')!=='0'}catch(e){}
let ac,cikis,gur;
const Ses={
 ac(){try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();cikis=ac.createDynamicsCompressor();const g=ac.createGain();g.gain.value=.9;cikis.connect(g);g.connect(ac.destination);gur=ac.createBuffer(1,ac.sampleRate*.4,ac.sampleRate);const d=gur.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}if(ac.state==='suspended')ac.resume()}catch(e){}},
 n(f,b=0,d=.1,g=.07,tip='triangle',f2){if(!ac||!sesli)return;const t=ac.currentTime+b,o=ac.createOscillator(),v=ac.createGain();o.type=tip;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);v.gain.setValueAtTime(.0001,t);v.gain.linearRampToValueAtTime(g,t+.008);v.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(v);v.connect(cikis);o.start(t);o.stop(t+d+.05)},
 /* gürültü: çıtırtı ve patlama */
 g(b,d,g,f,q=1){if(!ac||!sesli)return;const t=ac.currentTime+b,o=ac.createBufferSource(),v=ac.createGain(),s=ac.createBiquadFilter();o.buffer=gur;s.type='bandpass';s.frequency.value=f;s.Q.value=q;v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(s);s.connect(v);v.connect(cikis);o.start(t,Math.random()*.1);o.stop(t+d+.02)},
 lokma(p){this.g(0,.05,.16,1500+p*260,1.4);this.n(170+p*22,0,.07,.07,'sine',110)},
 /* biri zıpladı: nota zincirle yükselir */
 can(f){this.n(f,0,.22,.1);this.n(f*2,0,.12,.035,'sine');this.g(0,.03,.08,4200,2)},
 kut(g=.3){this.n(150,0,.28,g,'sine',42);this.g(0,.12,g*.5,500,.7)},
 para(b=0,p=0){this.n(1180+p*60,b,.05,.05,'square');this.n(1570+p*60,b+.05,.14,.045,'square')},
 cal(L,a=.09,d=.3,g=.08){L.forEach((f,i)=>this.n(f,i*a,d,g))}
};
const tit=ms=>{if(navigator.vibrate&&sesli)try{navigator.vibrate(ms)}catch(e){}};

/* ---- parçacık ---- */
const His={P:[],don:0,son:0,tr:0,
 kur(){this.c=document.querySelector('#tuv');this.x=this.c.getContext('2d');this.boyut();addEventListener('resize',()=>this.boyut())},
 boyut(){const r=this.c.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);this.w=r.width;this.h=r.height;this.c.width=r.width*d;this.c.height=r.height*d;this.x.setTransform(d,0,0,d,0,0)},
 yer(e){const a=this.c.getBoundingClientRect(),r=e.getBoundingClientRect();return[r.x-a.x+r.width/2,r.y-a.y+r.height/2]},
 uyan(){if(!this.don){this.son=performance.now();this.don=requestAnimationFrame(t=>this.kare(t))}},
 /* kırıntı: her yöne saçılır */
 sac(x,y,renk,n,g=1,yon=-Math.PI/2,ac=Math.PI*2){if(AZ)return;for(let i=0;i<n&&this.P.length<420;i++){const a=yon+(Math.random()-.5)*ac,h=(60+Math.random()*170)*g;this.P.push({x:x+Math.cos(a)*17,y:y+Math.sin(a)*17,vx:Math.cos(a)*h,vy:Math.sin(a)*h,r:(2+Math.random()*3.6)*Math.sqrt(g),c:Array.isArray(renk)?renk[i%renk.length]:renk,o:.45+Math.random()*.4,t:0,g:520})}this.uyan()},
 halka(x,y,renk,r=60){if(AZ)return;this.P.push({h:1,x,y,r,c:renk,o:.34,t:0});this.uyan()},
 konfeti(L,n=70){if(AZ)return;for(let i=0;i<n;i++)this.P.push({k:1,x:Math.random()*this.w,y:-10-Math.random()*90,vx:(Math.random()-.5)*70,vy:90+Math.random()*150,r:4+Math.random()*4,c:L[i%L.length],o:2.1+Math.random(),t:0,g:60,a:Math.random()*6,va:(Math.random()-.5)*12});this.uyan()},
 kare(t){const dt=Math.max(0,Math.min(.04,(t-this.son)/1000)),x=this.x;this.son=t;x.clearRect(0,0,this.w,this.h);
  this.P=this.P.filter(p=>(p.t+=dt)<p.o);for(const p of this.P){const k=1-p.t/p.o;x.globalAlpha=p.k?Math.min(1,k*3):k;
   if(p.h){x.strokeStyle=p.c;x.lineWidth=7*k;x.beginPath();x.arc(p.x,p.y,10+p.r*(1-k*k),0,7);x.stroke();continue}
   p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;x.fillStyle=p.c;if(p.k){p.a+=p.va*dt;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillRect(-p.r,-p.r/2,p.r*2,p.r);x.restore()}else{x.beginPath();x.arc(p.x,p.y,p.r*(.4+.6*k),0,7);x.fill()}}
  x.globalAlpha=1;
  /* sarsıntı: birikir, kare kare söner, hep yerine döner */
  this.tr=Math.max(0,this.tr-1.9*dt);const e=document.querySelector('#ic'),q=this.tr*this.tr;e.style.transform=q>.002?`translate(${(Math.sin(t*.051)*15*q).toFixed(1)}px,${(Math.sin(t*.069)*11*q).toFixed(1)}px) rotate(${(Math.sin(t*.043)*1.3*q).toFixed(2)}deg)`:'';
  if(this.P.length||this.tr>0)this.don=requestAnimationFrame(t=>this.kare(t));else this.don=0},
 sars(v){if(AZ)return;this.tr=Math.min(1,this.tr+v);if(v>.4)tit(Math.round(v*70));this.uyan()}
};
