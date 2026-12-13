/* AGI'ye Az Kaldı — ses: hepsi Web Audio ile anlık üretiliyor, dış ses dosyası yok */
const A={ctx:null,act:0,mus:true,sfx:true,tense:0};
const mtof=m=>440*Math.pow(2,(m-69)/12);
function initAudio(){
 if(A.ctx){if(A.ctx.state==='suspended')A.ctx.resume();return}
 const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
 try{
  const c=new C();A.ctx=c;
  A.out=c.createDynamicsCompressor();A.out.connect(c.destination);
  A.musG=c.createGain();A.musG.gain.value=A.mus?.3:0;A.musG.connect(A.out);
  A.fx=c.createGain();A.fx.gain.value=A.sfx?.55:0;A.fx.connect(A.out);
  const d=c.createDelay(1);d.delayTime.value=.33;const fb=c.createGain();fb.gain.value=.3;const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1600;
  d.connect(lp);lp.connect(fb);fb.connect(d);lp.connect(A.musG);A.echo=c.createGain();A.echo.gain.value=.55;A.echo.connect(d);
  A.padF=c.createBiquadFilter();A.padF.type='lowpass';A.padF.frequency.value=900;A.padF.connect(A.musG);
  const b=c.createBuffer(1,c.sampleRate,c.sampleRate),ch=b.getChannelData(0);for(let i=0;i<ch.length;i++)ch[i]=Math.random()*2-1;A.noise=b;
  A.next=c.currentTime+.1;A.step=0;
  setInterval(sched,60);
 }catch(e){A.ctx=null}
}
function tone(f,t,d,type,g,dest,a=.006,det=0){const c=A.ctx,o=c.createOscillator(),v=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(det)o.detune.setValueAtTime(det,t);v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g,t+a);v.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(v);v.connect(dest);o.start(t);o.stop(t+d+.05);return o}
function noise(t,d,g,dest,ft='highpass',ff=6000,ff2){const c=A.ctx,s=c.createBufferSource(),f=c.createBiquadFilter(),v=c.createGain();s.buffer=A.noise;f.type=ft;f.frequency.setValueAtTime(ff,t);if(ff2)f.frequency.exponentialRampToValueAtTime(ff2,t+d);v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(v);v.connect(dest);s.start(t);s.stop(t+d+.02)}
/* perde başına akor dizileri: 0 başlık, 1 garaj umudu, 2 hype, 3 çılgınlık, 4 zirve (gerilimli), 5 patlama sonrası (hüzünlü) */
const PROG={
 0:[[57,60,64,67],[53,57,60,64],[50,53,57,60],[52,55,59,62]],
 1:[[60,64,67,71],[57,60,64,67],[53,57,60,64],[55,59,62,66]],
 2:[[62,66,69,73],[59,62,66,69],[55,59,62,66],[57,61,64,67]],
 3:[[57,60,64,67],[53,57,60,64],[48,52,55,59],[52,56,59,62]],
 4:[[57,60,64,71],[56,59,62,65],[53,57,60,63],[52,55,58,62]],
 5:[[50,53,57,60],[46,50,53,57],[43,46,50,53],[45,49,52,55]]};
const BPM={0:76,1:86,2:96,3:108,4:116,5:68};
function sched(){
 const c=A.ctx;if(!c||c.state!=='running')return;
 const spb=60/BPM[A.act||0]/4;
 while(A.next<c.currentTime+.2){if(A.mus)step(A.step,A.next,spb);A.next+=spb;A.step++}
}
function step(i,t,spb){
 const act=A.act||0,P=PROG[act],bar=Math.floor(i/16)%4,s=i%16,ch=P[bar],root=ch[0];
 const wob=act===4?(Math.random()*70-35):act===5?(Math.random()*30-15):0;
 if(s===0)for(const n of ch){tone(mtof(n),t,spb*16,'triangle',.05,A.padF,.25,-6);tone(mtof(n),t,spb*16,'sine',.04,A.padF,.3,7)}
 if(act===0){if(s%4===0)tone(mtof(ch[(s/4)%4]+12),t,spb*3.5,'sine',.05,A.echo,.02);return}
 if([0,6,8,11,14].includes(s))tone(mtof(root-24),t,spb*2.2,'sine',act===5?.16:.22,A.musG,.01);
 if(s%2===0&&!(act===5&&s%4)){const pat=[0,2,1,3,2,1,3,2],n=ch[pat[(s/2)%8]]+12;tone(mtof(n),t,spb*1.6,act>=3&&act<5?'sawtooth':'square',act>=3?.022:.03,A.echo,.004,wob);tone(mtof(n),t,spb*1.6,'triangle',.04,A.musG,.004,wob)}
 if(act!==5&&(s===0||s===8||(act>=2&&(s===4||s===12)&&Math.random()<.4))){const o=A.ctx.createOscillator(),v=A.ctx.createGain();o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(42,t+.18);v.gain.setValueAtTime(.4,t);v.gain.exponentialRampToValueAtTime(.001,t+.25);o.connect(v);v.connect(A.musG);o.start(t);o.stop(t+.3)}
 if(act>=2&&act<5&&s%4===2)noise(t,.05,.06,A.musG);
 if(act>=3&&act<5&&(s===4||s===12))noise(t,.18,.09,A.musG,'bandpass',1800);
 if(act===4&&s===15)tone(mtof(root+24),t,spb*.8,'square',.02,A.echo,.002,wob*2);
 if(act>=1&&act<=4&&Math.floor(i/64)%2===1){const M={1:[0,-1,4,-1,2,-1,-1,1,3,-1,2,-1,0,-1,-1,-1],2:[0,2,-1,4,-1,3,2,-1,0,-1,3,-1,4,-1,-1,-1],3:[4,-1,3,-1,2,-1,0,-1,1,-1,2,3,-1,-1,0,-1],4:[3,-1,-1,2,-1,-1,1,-1,0,-1,1,-1,2,-1,3,-1]}[act],n=M[s];if(n>=0){const sc=[ch[0],ch[1],ch[2],ch[3],ch[1]+12];tone(mtof(sc[n]+24),t,spb*2.4,'sine',.035,A.echo,.01,wob);tone(mtof(sc[n]+12),t,spb*2,'triangle',.02,A.musG,.01,wob)}}
 if(A.tense&&s%8===4)tone(mtof(root+13),t,spb*2,'sine',.03,A.echo,.01);
}
function sfx(k,x=0){
 if(!A.ctx||!A.sfx)return;const t=A.ctx.currentTime,F=A.fx;
 if(k==='tap'){tone(520+x*28,t,.07,'triangle',.18,F);tone(1040+x*56,t,.04,'sine',.05,F)}
 else if(k==='coin'){tone(988,t,.09,'square',.1,F);tone(1319,t+.08,.25,'square',.1,F)}
 else if(k==='buy'){[523,659,784,1047].forEach((f,i)=>tone(f,t+i*.06,.18,'triangle',.2,F))}
 else if(k==='ping'){tone(880,t,.15,'sine',.25,F);tone(1320,t+.1,.3,'sine',.2,F)}
 else if(k==='type'){noise(t,.022,.05,F,'bandpass',3200)}
 else if(k==='alert'){const o=tone(330,t,.5,'sawtooth',.1,F);o.frequency.linearRampToValueAtTime(660,t+.25);o.frequency.linearRampToValueAtTime(440,t+.5);noise(t,.4,.07,F,'bandpass',800,4000)}
 else if(k==='crash'){noise(t,1.4,.4,F,'lowpass',3000,80);const o=tone(160,t,1.2,'sawtooth',.18,F,.01);o.frequency.exponentialRampToValueAtTime(30,t+1.2)}
 else if(k==='whoosh'){noise(t,.5,.18,F,'bandpass',400,5000)}
 else if(k==='no'){tone(200,t,.12,'square',.08,F);tone(150,t+.1,.15,'square',.08,F)}
 else if(k==='page'){noise(t,.12,.08,F,'bandpass',1200,3000)}
 else if(k==='month'){[392,523,659].forEach((f,i)=>tone(f,t+i*.09,.3,'sine',.18,F));noise(t,.3,.05,F,'bandpass',600,2400)}
 else if(k==='win'){[523,659,784,1047,1319].forEach((f,i)=>{tone(f,t+i*.08,.5,'triangle',.18,F);tone(f*2,t+i*.08,.3,'sine',.05,F)})}
 else if(k==='lose'){[392,370,349,330].forEach((f,i)=>tone(f,t+i*.22,.5,'triangle',.16,F,.01,-20))}
 else if(k==='pop'){noise(t,.08,.6,F,'highpass',1200);const o=tone(900,t,.25,'sine',.25,F);o.frequency.exponentialRampToValueAtTime(80,t+.25);noise(t+.05,1.2,.25,F,'lowpass',2000,100)}
 else if(k==='rim'){const k1=(tt,f)=>{const o=tone(f,tt,.12,'sine',.3,F,.002);o.frequency.exponentialRampToValueAtTime(f*.6,tt+.12);noise(tt,.06,.12,F,'bandpass',1500)};k1(t,220);k1(t+.14,180);noise(t+.3,.9,.18,F,'highpass',7000)}
 else if(k==='chirp'){[0,.09].forEach(d=>{const o=tone(2200,t+d,.08,'sine',.12,F,.003);o.frequency.exponentialRampToValueAtTime(3400,t+d+.06)})}
 else if(k==='cash'){noise(t,.05,.2,F,'highpass',3000);[1568,2093].forEach((f,i)=>tone(f,t+.05+i*.07,.35,'triangle',.12,F));noise(t+.18,.25,.06,F,'bandpass',5000)}
 else if(k==='sign'){noise(t,.25,.12,F,'bandpass',2500,900);tone(660,t+.2,.2,'sine',.15,F)}
}

/* konuşma sesi: her karakterin kendi "bip" tonu, yazı akarken çalar */
const VOICE={hala:[330,'triangle'],defne:[620,'sine'],kerem:[300,'square'],zeynep:[700,'triangle'],bora:[260,'sawtooth'],marc:[240,'square'],ultman:[520,'sine'],jen:[200,'sawtooth'],elron:[440,'square'],masa:[280,'triangle'],macro:[360,'sine'],burrito:[180,'square'],deepsink:[900,'square'],gen1:[560,'triangle'],gen2:[220,'square'],gen3:[250,'sawtooth'],gen4:[480,'triangle'],board:[160,'square'],sen:[400,'triangle']};
function blip(who){
 if(!A.ctx||!A.sfx)return;const v=VOICE[who]||[420,'triangle'],t=A.ctx.currentTime,f=v[0]*(1+(Math.random()*.24-.12));
 tone(f,t,.055,v[1],v[1]==='sine'?.09:.045,A.fx,.004);
}
function setAct(a){A.act=a}
function setVol(){if(!A.ctx)return;A.musG.gain.setTargetAtTime(A.mus?.3:0,A.ctx.currentTime,.1);A.fx.gain.setTargetAtTime(A.sfx?.55:0,A.ctx.currentTime,.05)}
