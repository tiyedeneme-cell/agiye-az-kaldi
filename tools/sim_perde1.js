// Kullanım: node tools/sim_perde1.js  (oyunun çekirdeğini tarayıcısız çalıştırır, botlarla Perde 1'i oynatır)
// Deney 7: kurucunun haftada 🕐 40 saati var, aynı anda tek işte çalışır. Eğitim makinede (⚙️), model puanı araştırma saatinden. Botlar farklı stratejilerle oynar: SohbetGPT gününde elde ne var?
const fs=require('fs'),vm=require('vm');const ROOT=require('path').join(__dirname,'..','js')+'/';
function run(seed,strat){
 const ctx={console,Math:Object.create(Math)};ctx.globalThis=ctx;
 let x=seed;ctx.Math.random=()=>{x=(x*1103515245+12345)%2147483648;return x/2147483648};
 vm.createContext(ctx);vm.runInContext('var TOONS={},PORT_BG={},VOICE={},SCN_WHO={};',ctx);
 for(const f of ['data.js','d7.js','d8.js','core.js','story.js','hafta.js'])vm.runInContext(fs.readFileSync(ROOT+f,'utf8'),ctx,{filename:f});
 ctx.STRAT=strat;ctx.SEED=seed;
 return vm.runInContext(`(${bot.toString()})()`,ctx);
}
function bot(){
 const st=STRAT,s=newGame({fname:'Deniz',cname:'Kivilcim',look:0,logo:0});
 let r=SEED*7+3;const rnd=()=>{r=(r*48271)%2147483647;return r/2147483647};
 const log={crash:0,tuk:0,baba:0,itbDip:0,dip:0,dl:0,locked:0,ds:[],gigA:0,gigK:0,min:{aile:100,itb:100,inc:100},ev:[]};
 const ev=id=>{log.ev.push(id);if(id==='cokme')log.crash++;if(id==='tukenme')log.tuk++;if(id==='baba')log.baba++;if(id==='itbDip')log.itbDip++;if(id==='dip')log.dip++;if(id.startsWith('d_'))log.dl++;
  const E=EV[id];if(!E)return;s.seen[id]=s.w;try{if(typeof E.lines==='function')E.lines(s)}catch(e){}
  const ch=(E.ch||[]).filter(c=>{try{if(c.req&&!c.req(s))return false}catch(e){return false}let lk=null;try{lk=c.lock?c.lock(s):null}catch(e){}if(lk)log.locked++;return !lk});
  let c=ch[0];
  if(id==='dip')c=ch.find(c=>!/Kabul/.test(c.t))||c;
  else if(st.dl==='rnd'&&ch.length)c=ch[Math.floor(rnd()*ch.length)];
  if(c&&c.fx)try{c.fx(s)}catch(e){console.error(id,e.message)}};
 ev('intro');
 if(st.hala){s.hala=1;s.cash+=halaAmt(s)}
 const act=()=>{
  /* Deney 6: eğitim bitince 💡 dolunca (ya da SohbetGPT günü yaklaşınca) yayınla */
  if(s.mp&&s.mp.phase==='cila')mRelease(s);
  let p;while((p=readyP(s))){const first=p.kind==='model'&&s.models.length===0;release(s,p,'frem');if(first)ev('flop')}
  if(!s.mp&&!(st.wait&&(s.deliv.length||(s.hw.rig||0)<st.gpu))){for(let i=MSIZE.length-1;i>=0;i--){const z=MSIZE[i];if(canModel(s,z)&&canData(s,z.id)&&(!st.hedef||z.id===st.hedef||!canModel(s,byId(MSIZE,st.hedef))||(st.minikOnce&&!s.models.length&&!canData(s,st.hedef)))){startModel(s,z.id,'wiki',-1,st.ozYok?[]:featOpen(s));break}}}
  if(st.kira&&!s.kiraDone&&kiraTF(s)>0&&!s.deliv.length&&(s.hw.rig||0)>=st.gpu){if(kiraStart(s,st.kira))s.kiraDone=1}
  if(st.gpu&&!s.deliv.length&&(s.hw.rig||0)<st.gpu){const pr=hwPrice(s,byId(HW,'rig')),n=Math.min(st.gpu-(s.hw.rig||0),Math.floor((s.cash-st.gpuBuf)/pr));if(n>0)buyHW(s,'rig',n)}
  /* sıradaki model için veri seti: elde uygun set yoksa başlat */
  if(!s.vjob){const L=dsSizes(s),N=MSIZE.filter(z=>canModel(s,z));let w=L[L.length-1];if(st.hedef&&dNeed(w.id)>dNeed(st.hedef))w=byId(MSIZE,st.hedef);
   /* makine boştaysa önce bugün eğitilebilecek boyut */
   const nw=N[N.length-1];if(!s.mp&&!canData(s,nw.id)&&!canData(s,w.id)&&st.minikOnce)w=nw;
   if(!canData(s,w.id)){const n=dNeed(w.id),src=st.kaynak&&dNeed(w.id)<=DSRC[st.kaynak].max&&dsOpen(s,st.kaynak)?st.kaynak:n<=60?'wiki':'forum';if(dsStart(s,src,n))log.ds.push(src[0]+n)}}
  /* makul oyuncu: test sırasında ve yan işteyken veri setini durdurur, eller bölünmesin */
  /* Deney 7: tek iş. Sıra stratejiye göre: yan iş (para), model araştırması (puan), veri seti */
  /* araştırma ağacı: boşta düğüm varsa ilkini başlat */
  if(!st.agacYok&&!tree(s).job){const n=treeOpen(s)[0];if(n)treeStart(s,n.id)}
  {const O=openJobs(s).map(x=>x.k),ord=st.sira||['me','mr','g','v','r'];const k=ord.find(x=>O.includes(x));if(k)setJob(s,k)}
  s.tempo=st.mesai&&s.m4.aile>st.mesai?'m':st.rahat&&s.m4.aile<st.rahat?'r':'n';
  const offs=s.gigs.map(id=>byId(GIGS,id)).filter(g=>g&&!g.minStaff).sort((a,b)=>b.pay-a.pay);
  const train=s.mp&&s.mp.phase==='egitim';
  const trW=train?(workOf(s,byId(MSIZE,s.mp.size))-s.mp.work)/Math.max(.01,totalTF(s)*s.share):0;
  if(st.a&&!s.gig){const g=offs.find(g=>laneOf(g.id)==='a'&&(st.a==='hep'||g.wk<=trW+.5));if(g&&(st.a==='hep'||train)&&startGig(s,g.id))log.gigA++}
  if(st.k&&!s.kgig&&!(s.kBan>s.w)&&(st.k==='hep'||s.m4.aile>=st.k)){const g=offs.find(g=>laneOf(g.id)==='k');if(g&&startGig(s,g.id))log.gigK++}
 };
 act();let a1=null;
 while(s.w<24&&!s.ended){const R=weekTick(s);
  for(const k in log.min)log.min[k]=Math.min(log.min[k],Math.round(s.m4[k]));
  while(s.evQ.length&&!s.ended)ev(s.evQ.shift());act();if(s.a1&&!a1)a1=s.a1
  if(st.iz){const m=s.mp;console.log('w'+s.w,'🗂️'+s.vsets.map(x=>x.n).join('+')+(s.vjob?'['+Math.round(s.vjob.prog)+'/'+s.vjob.need+(s.vjob.off?'⏸':'')+']':''),(m?m.size+'/'+m.phase+(m.phase==='egitim'?' '+Math.round(m.work)+'/'+Math.round(workOf(s,byId(MSIZE,m.size))):''):'-').padEnd(18),'$'+Math.round(s.cash),'🕐'+(s.isim||'-'),'🏠'+Math.round(s.m4.aile),'🔥'+Math.round(s.m4.inc),'el:'+asilItems(s).map(x=>x.k).join(''),s.gig?s.gig.id:'',kiraOn(s)?'KİRA':'',R.stop.join(','),log.ev.slice(-2).join(' '))}}
 return {a1,depo:s.vsets.length,ended:s.ended,cash:Math.round(s.cash),q:s.model?s.model.q:0,models:s.models.length,m4:s.m4,gpu:hwCount(s),...log};
}
const S={
 'Vikipedi, iş yok':{gpu:0,dl:'rnd'},
 'Vikipedi + eğitimde iş':{gpu:0,a:'egitim',dl:'rnd'},
 'Vikipedi + her iş':{gpu:0,a:'hep',dl:'rnd'},
 '1 kasa, eğitimde iş':{gpu:1,gpuBuf:1500,a:'egitim',dl:'rnd'},
 'Hala + 2 kasa → Küçük':{gpu:2,gpuBuf:0,hala:1,a:'egitim',hedef:'m2',dl:'rnd'},
 'Hala + 2 kasa → önce Minik, sonra Küçük':{gpu:2,gpuBuf:0,hala:1,a:'egitim',hedef:'m2',minikOnce:1,dl:'rnd'},
 'Hala + 2 kasa → Küçük, lisanslı':{gpu:2,gpuBuf:0,hala:1,a:'egitim',hedef:'m2',kaynak:'lic',dl:'rnd'},
 'Hala + 2 kasa → Küçük, forum':{gpu:2,gpuBuf:0,hala:1,a:'egitim',hedef:'m2',kaynak:'forum',dl:'rnd'},
 'Hala + 2 kasa, beklerken 1 ay kira':{gpu:2,gpuBuf:0,hala:1,a:'egitim',hedef:'m2',kira:1,dl:'rnd'},
 'Hala + 2 kasa, 6 ay kira':{gpu:2,gpuBuf:0,hala:1,a:'egitim',kira:6,dl:'rnd'},
 'Hala + 2 kasa, iş yok':{gpu:2,gpuBuf:0,hala:1,hedef:'m2',dl:'rnd'},
 'Vikipedi + mesai (🏠>40)':{gpu:0,a:'egitim',mesai:40,dl:'rnd'},
 'Hala + 2 kasa → Küçük, 🏠<40 rahat':{gpu:2,gpuBuf:0,hala:1,a:'egitim',hedef:'m2',rahat:40,dl:'rnd'},
 'Hala + 2 kasa → Küçük, önce ağaç':{gpu:2,gpuBuf:0,hala:1,a:'egitim',hedef:'m2',sira:['r','me','mr','g','v'],dl:'rnd'},
 'Hala + 2 kasa → Küçük, önce yan iş':{gpu:2,gpuBuf:0,hala:1,a:'egitim',hedef:'m2',sira:['g','me','mr','v','r'],dl:'rnd'},
 'Hala + 2 kasa → Küçük, ağaç yok':{gpu:2,gpuBuf:0,hala:1,a:'egitim',hedef:'m2',agacYok:1,dl:'rnd'},
 'Hep ilk seçenek':{gpu:1,gpuBuf:1500,a:'egitim',dl:'ilk'},
};
const SEEDS=[1,7,42,99,2024,5,13,77,3,11,21,31];
if(!process.argv[2])for(const [k,st] of Object.entries(S)){const rs=SEEDS.map(sd=>run(sd,st));
 const avg=f=>(rs.reduce((a,r)=>a+f(r),0)/rs.length),A=f=>avg(r=>r.a1?f(r.a1):0);
 const sg=rs.filter(r=>r.a1);
 console.log(k.padEnd(30),`SG: q ${A(a=>a.q).toFixed(1)} model# ${avg(r=>r.models).toFixed(1)} set ${avg(r=>r.depo).toFixed(1)} kasa# ${A(a=>a.gpu).toFixed(1)} kasa ${Math.round(A(a=>a.cash))} 🏠${Math.round(A(a=>a.m4.aile))} 🗣️${Math.round(A(a=>a.m4.itb))} 🔥${Math.round(A(a=>a.m4.inc))} | min 🏠${Math.round(avg(r=>r.min.aile))} 🔥${Math.round(avg(r=>r.min.inc))} | iş ${avg(r=>r.gigA).toFixed(1)} ikilem ${avg(r=>r.dl).toFixed(1)} kilit ${avg(r=>r.locked).toFixed(1)} | çökme ${avg(r=>r.crash).toFixed(1)} tük ${avg(r=>r.tuk).toFixed(1)} baba ${avg(r=>r.baba).toFixed(1)} itbDip ${avg(r=>r.itbDip).toFixed(1)} dip ${avg(r=>r.dip).toFixed(1)} | son ${rs.filter(r=>r.ended).map(r=>r.ended).join(',')||'-'} SG ${sg.length}/${rs.length}`)}
if(process.argv[2]==='iz'){const st=Object.assign({},S[process.argv[4]],{iz:1});run(+process.argv[3]||1,st)}
if(process.argv[2]==='ev'){const r=run(+process.argv[3]||1,S[process.argv[4]||'Akıllı: eğitimde + aile≥40']);console.log(r.ev.join(' '),r.m4)}
