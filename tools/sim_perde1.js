// Kullanım: node tools/sim_perde1.js  (oyunun çekirdeğini tarayıcısız çalıştırır, botlarla Perde 1'i oynatır)
// Deney 2: dört çubuk, asıl iş ve kenar. Botlar farklı stratejilerle oynar: SohbetGPT gününde elde ne var?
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
 const log={crash:0,tuk:0,baba:0,itbDip:0,dip:0,dl:0,locked:0,gigA:0,gigK:0,min:{en:100,aile:100,itb:100,inc:100},ev:[]};
 const ev=id=>{log.ev.push(id);if(id==='cokme')log.crash++;if(id==='tukenme')log.tuk++;if(id==='baba')log.baba++;if(id==='itbDip')log.itbDip++;if(id==='dip')log.dip++;if(id.startsWith('d_'))log.dl++;
  const E=EV[id];if(!E)return;s.seen[id]=s.w;try{if(typeof E.lines==='function')E.lines(s)}catch(e){}
  const ch=(E.ch||[]).filter(c=>{let lk=null;try{lk=c.lock?c.lock(s):null}catch(e){}if(lk)log.locked++;return !lk});
  let c=ch[0];
  if(id==='dip')c=ch.find(c=>!/Kabul/.test(c.t))||c;
  else if(st.dl==='rnd'&&ch.length)c=ch[Math.floor(rnd()*ch.length)];
  if(c&&c.fx)try{c.fx(s)}catch(e){console.error(id,e.message)}};
 ev('intro');
 if(st.hala){s.hala=1;s.cash+=halaAmt(s)}
 const act=()=>{
  let p;while((p=readyP(s))){const first=p.kind==='model'&&s.models.length===0;release(s,p,'frem');if(first)ev('flop')}
  if(!s.mp&&!(st.wait&&(s.deliv.length||(s.hw.rig||0)<st.gpu)&&s.models.length)){for(let i=MSIZE.length-1;i>=0;i--){const z=MSIZE[i];if(canModel(s,z)){startModel(s,z.id,'wiki');break}}}
  if(st.gpu&&!s.deliv.length&&(s.hw.rig||0)<st.gpu&&s.cash>=hwPrice(s,byId(HW,'rig'))+st.gpuBuf)buyHW(s,'rig',1);
  const offs=s.gigs.map(id=>byId(GIGS,id)).filter(g=>g&&!g.minStaff).sort((a,b)=>b.pay-a.pay);
  const train=s.mp&&s.mp.phase==='egitim';
  if(st.a&&!s.gig){const g=offs.find(g=>laneOf(g.id)==='a');if(g&&(st.a==='hep'||train||!s.mp)&&startGig(s,g.id))log.gigA++}
  if(st.k&&!s.kgig&&!(s.kBan>s.w)&&(st.k==='hep'||s.m4.aile>=st.k)){const g=offs.find(g=>laneOf(g.id)==='k');if(g&&startGig(s,g.id))log.gigK++}
 };
 act();let a1=null;
 while(s.w<24&&!s.ended){const R=weekTick(s);
  for(const k in log.min)log.min[k]=Math.min(log.min[k],Math.round(s.m4[k]));
  while(s.evQ.length&&!s.ended)ev(s.evQ.shift());act();if(s.a1&&!a1)a1=s.a1}
 return {a1,ended:s.ended,cash:Math.round(s.cash),q:s.model?s.model.q:0,models:s.models.length,m4:s.m4,gpu:hwCount(s),...log};
}
const S={
 'Sadece model, kasa al':{gpu:1,gpuBuf:1500,dl:'rnd'},
 'Her işi al':{gpu:1,gpuBuf:1500,a:'hep',k:'hep',dl:'rnd'},
 'Asıl iş eğitimde, kenar hep':{gpu:1,gpuBuf:1500,a:'egitim',k:'hep',dl:'rnd'},
 'Akıllı: eğitimde + aile≥40':{gpu:1,gpuBuf:1500,a:'egitim',k:40,dl:'rnd'},
 'Akıllı, kasa yok':{gpu:0,a:'egitim',k:40,dl:'rnd'},
 'Hala + 2 kasa + m2, akıllı':{gpu:2,gpuBuf:0,hala:1,wait:1,a:'egitim',k:40,dl:'rnd'},
 'Hala + 2 kasa + m2, iş yok':{gpu:2,gpuBuf:0,hala:1,wait:1,dl:'rnd'},
 '2 kasa + m2, her işi al':{gpu:2,gpuBuf:0,wait:1,a:'hep',k:'hep',dl:'rnd'},
 'Hep ilk seçenek':{gpu:1,gpuBuf:1500,a:'egitim',k:40,dl:'ilk'},
 'Hiç dokunmadan':{gpu:0,dl:'ilk'},
};
const SEEDS=[1,7,42,99,2024,5,13,77,3,11,21,31];
for(const [k,st] of Object.entries(S)){const rs=SEEDS.map(sd=>run(sd,st));
 const avg=f=>(rs.reduce((a,r)=>a+f(r),0)/rs.length),A=f=>avg(r=>r.a1?f(r.a1):0);
 const sg=rs.filter(r=>r.a1);
 console.log(k.padEnd(30),`SG: q ${A(a=>a.q).toFixed(1)} kasa# ${A(a=>a.gpu).toFixed(1)} kasa ${Math.round(A(a=>a.cash))} ⚡${Math.round(A(a=>a.m4.en))} 🏠${Math.round(A(a=>a.m4.aile))} 🗣️${Math.round(A(a=>a.m4.itb))} 🔥${Math.round(A(a=>a.m4.inc))} | min ⚡${Math.round(avg(r=>r.min.en))} 🏠${Math.round(avg(r=>r.min.aile))} 🔥${Math.round(avg(r=>r.min.inc))} | işA ${avg(r=>r.gigA).toFixed(1)} işK ${avg(r=>r.gigK).toFixed(1)} ikilem ${avg(r=>r.dl).toFixed(1)} kilit ${avg(r=>r.locked).toFixed(1)} | çökme ${avg(r=>r.crash).toFixed(1)} tük ${avg(r=>r.tuk).toFixed(1)} baba ${avg(r=>r.baba).toFixed(1)} itbDip ${avg(r=>r.itbDip).toFixed(1)} dip ${avg(r=>r.dip).toFixed(1)} | son ${rs.filter(r=>r.ended).map(r=>r.ended).join(',')||'-'} SG ${sg.length}/${rs.length}`)}
if(process.argv[2]==='ev'){const r=run(+process.argv[3]||1,S[process.argv[4]||'Akıllı: eğitimde + aile≥40']);console.log(r.ev.join(' '),r.m4)}
