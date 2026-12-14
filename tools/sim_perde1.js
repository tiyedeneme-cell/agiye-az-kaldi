// Kullanım: node tools/sim_perde1.js  (oyunun çekirdeğini tarayıcısız çalıştırır, botlarla Perde 1'i oynatır)
// Perde 1 (ilk ~24 hafta) farklı stratejilerle: SohbetGPT gününde elde ne var?
const fs=require('fs'),vm=require('vm');const ROOT=require('path').join(__dirname,'..','js')+'/';
function run(seed,strat){
 const ctx={console,Math:Object.create(Math)};ctx.globalThis=ctx;
 let x=seed;ctx.Math.random=()=>{x=(x*1103515245+12345)%2147483648;return x/2147483648};
 vm.createContext(ctx);vm.runInContext('var TOONS={},PORT_BG={},VOICE={},SCN_WHO={};',ctx);
 for(const f of ['data.js','d7.js','d8.js','core.js','story.js','hafta.js'])vm.runInContext(fs.readFileSync(ROOT+f,'utf8'),ctx,{filename:f});
 ctx.STRAT=strat;
 return vm.runInContext(`(${bot.toString()})()`,ctx);
}
function bot(){
 const st=STRAT,s=newGame({fname:'Deniz',cname:'Kivilcim',look:0,logo:0});
 s.blk=Object.assign({},st.blk);s.hs=!!st.hs;
 const log={crash:0,tuk:0,baba:0,ev:[]};
 const ev=id=>{log.ev.push(id);if(id==='tukenme')log.tuk++;if(id==='baba')log.baba++;const E=EV[id];if(!E)return;s.seen[id]=s.w;try{if(E.lines)E.lines(s)}catch(e){}
  const ch=E.ch||[];let c=ch[0];if(id==='baba'&&st.baba!=null)c=ch[st.baba];if(c&&c.fx)try{c.fx(s)}catch(e){console.error(id,e.message)}};
 ev('intro');
 if(st.halaFirst){s.hala=1;s.cash+=halaAmt(s)}
 const act=()=>{
  let p;while((p=readyP(s))){const first=p.kind==='model'&&s.models.length===0;release(s,p,'frem');if(first)ev('flop')}
  if(st.gpu&&st.wait&&((s.hw.rig||0)<st.gpu||s.deliv.length)&&!s.models.length){}else if(!s.mp){for(let i=MSIZE.length-1;i>=0;i--){const z=MSIZE[i];if(canModel(s,z)){startModel(s,z.id,'wiki');break}}}
  if(st.gpu&&!s.deliv.length&&(s.hw.rig||0)<st.gpu&&s.cash>=hwPrice(s,byId(HW,'rig'))+st.gpuBuf)buyHW(s,'rig',1);
  if(st.gig&&!s.gig&&s.gigs.length){const L=s.gigs.map(id=>byId(GIGS,id)).filter(g=>!g.minStaff);if(L.length)startGig(s,L.sort((a,b)=>b.pay-a.pay)[0].id)}
  if(st.restAt&&s.stres>=st.restAt&&s.blk.aile<2){if(s.blk.tan>0)s.blk.tan--;else if(s.blk.yan>0)s.blk.yan--;else s.blk.gel--;s.blk.aile++}
 };
 act();let a1=null;
 while(s.w<24&&!s.ended){const R=weekTick(s);if(R.stop.includes('cokme'))log.crash++;
  while(s.evQ.length)ev(s.evQ.shift());act();if(s.a1&&!a1)a1=s.a1}
 return {a1,ended:s.ended,cash:Math.round(s.cash),q:s.model?s.model.q:0,models:s.models.length,stres:Math.round(s.stres),aile:Math.round(s.aile),aw:+s.aware.toFixed(1),gpu:gpuCount(s),...log,ev:undefined};
}
const S={
 'Model ağırlıklı':{blk:{gel:4,yan:1,tan:0,aile:0},gpu:2,gpuBuf:1500,gig:1},
 'Model, hafta sonu dahil':{blk:{gel:4,yan:3,tan:0,aile:0},hs:1,gpu:2,gpuBuf:1500,gig:1},
 'Hala + 2 kasa + model':{blk:{gel:4,yan:1,tan:0,aile:0},gpu:2,gpuBuf:0,gig:1,halaFirst:1,wait:1},
 'Para ağırlıklı':{blk:{gel:2,yan:3,tan:0,aile:0},gpu:0,gig:1},
 'Dengeli':{blk:{gel:2,yan:2,tan:1,aile:0},gpu:1,gpuBuf:4000,gig:1},
 'Tanıtım':{blk:{gel:2,yan:1,tan:2,aile:0},gpu:0,gig:1},
 'Hepsi + hafta sonu':{blk:{gel:3,yan:2,tan:2,aile:0},hs:1,gpu:1,gpuBuf:2000,gig:1},
 'Dengeli + dinlenme':{blk:{gel:2,yan:2,tan:0,aile:1},gpu:1,gpuBuf:4000,gig:1,restAt:55},
 'Varsayılan, hiç dokunmadan':{blk:{gel:3,yan:1,tan:1,aile:0},gpu:0,gig:0},
};
for(const [k,st] of Object.entries(S)){const rs=[1,7,42,99,2024,5,13,77].map(sd=>run(sd,st));
 const avg=f=>(rs.reduce((a,r)=>a+f(r),0)/rs.length);
 const sg=rs.filter(r=>r.a1);
 console.log(k.padEnd(28),`SG'de: q ${avg(r=>r.a1?r.a1.q:0).toFixed(1)} | kasa ${Math.round(avg(r=>r.a1?r.a1.cash:0))} | kasa(donanım) ${avg(r=>r.a1?r.a1.gpu:0).toFixed(2)} | bilinirlik ${avg(r=>r.a1?r.a1.aware:0).toFixed(1)} | aile ${Math.round(avg(r=>r.a1?r.a1.aile:0))} | stres ${Math.round(avg(r=>r.a1?r.a1.stres:0))} || çökme ${avg(r=>r.crash).toFixed(1)} tükenme ${avg(r=>r.tuk).toFixed(1)} baba ${avg(r=>r.baba).toFixed(1)} model ${avg(r=>r.models).toFixed(1)} iflas ${rs.filter(r=>r.ended).length} SG ${sg.length}/8`)}
