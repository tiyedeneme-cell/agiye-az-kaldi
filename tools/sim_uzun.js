// sim_uzun: sim_ekonomi + life, mgmt, dünya motoru ve ikinci bölüm (Deney 17). Kullanım: node tools/sim_uzun.js ozet <hafta> | F=<önek> node tools/sim_ekonomi.js ozet 208 | node tools/sim_ekonomi.js '<strateji>' <hafta> <tohum> [x]
// Uzun oyun ekonomisi: botlar 2–4 yıl oynar; para kaynakları (model+kira, yan iş+teşvik+yatırım, olay) ayrı sayılır. Deney 13.
const fs=require('fs'),vm=require('vm');const ROOT=require('path').join(__dirname,'..','js')+'/';
function run(seed,strat){
 const ctx={console,Math:Object.create(Math)};ctx.globalThis=ctx;
 let x=seed;ctx.Math.random=()=>{x=(x*1103515245+12345)%2147483648;return x/2147483648};
 vm.createContext(ctx);vm.runInContext('var TOONS={},PORT_BG={},VOICE={},SCN_WHO={};',ctx);
 for(const f of ['data.js','d7.js','d8.js','core.js','story.js','hafta.js','life.js','mgmt.js','dunya_veri.js','dunya.js','perde2.js','meclis.js','deney18.js'])vm.runInContext(fs.readFileSync(ROOT+f,'utf8'),ctx,{filename:f});
 vm.runInContext("var DY_FE=s=>fiyatEndeks(s).toFixed(2);var nm=id=>(NPC[id]?NPC[id].n:id);",ctx);ctx.STRAT=strat;ctx.SEED=seed;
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
  const cb=s.cash;if(c&&c.fx)try{c.fx(s)}catch(e){console.error(id,e.message)}const dc=Math.round(s.cash-cb);if(dc)(log.para=log.para||[]).push('w'+s.w+' '+id+':'+c.t.slice(0,22)+' '+dc)};
 {const _gd=gigDone;gigDone=function(s,R,g,l){const c=s.cash;const r=_gd(s,R,g,l);const d=s.cash-c;(log.gp=log.gp||{});const k=g.id;log.gp[k]=log.gp[k]||[0,0,99,0];log.gp[k][0]++;log.gp[k][1]+=d;log.gp[k][2]=Math.min(log.gp[k][2],s.w);log.gp[k][3]=gigDef(g.id).wk;return r}}
 const NC={},YC={};{const _an=addNews;addNews=function(s,t){NC[t]=(NC[t]||0)+1;_an(s,t)};const _py=postY;postY=function(s,w,t,g){const y=_py(s,w,t,g);YC[y.t]=(YC[y.t]||0)+1;return y}}
 ev('intro');
 if(st.hala){s.hala=1;s.cash+=halaAmt(s)}
 const act=()=>{
  /* Deney 6: eğitim bitince 💡 dolunca (ya da SohbetGPT günü yaklaşınca) yayınla */
  if(s.mp&&s.mp.phase==='cila')mRelease(s);
  let p;while((p=readyP(s))){const first=p.kind==='model'&&s.models.length===0;const pr=st.fiyat==='rnd'?['free','frem','paid'][Math.floor(rnd()*3)]:(st.fiyat||'frem');release(s,p,pr);if(first)ev('flop')}
  if(st.uzun){
   /* ürün: model varsa ve ürün yoksa rastgele tür, boy, odak */
   if(s.model&&!s.pp){const T=PTYPES.filter(t=>!ptLock(s,t)),Z=PSIZE.filter(z=>s.staff.length>=z.minStaff),F=focList(s);
    if(T.length&&F.length){const t=st.odak?(T.find(x=>x.id==='chat')||T[0]):T[Math.floor(rnd()*T.length)],z=st.odak?Z[Z.length-1]:Z[Math.floor(rnd()*Z.length)];let f1=F[Math.floor(rnd()*F.length)];if(st.odak&&F.includes(bestFocus(t.id)))f1=bestFocus(t.id);const f2=f2Open(s)?F.filter(f=>f!==f1)[0]:null;startProd(s,t.id,z.id,f1,f2)}}
   /* ürün güncelle: eski ürün varsa ara sıra */
   if(s.model&&!s.pp&&rnd()<.1){const q=s.prods.filter(x=>x.type!=='api');if(q.length)startUpd(s,q[Math.floor(rnd()*q.length)].id)}
   if(st.odak)for(const r of ROUNDS)if(!s.rounds[r.id]){let ok=false;try{ok=r.req(s)}catch(e){}if(ok)takeRound(s,r)}
   if(st.odak&&s.mp==null&&false){}
   /* işe al: yer varsa ve 6 aylık maaşa yetecek para varsa */
   const c=s.cands[0];if(c&&s.staff.length<OFFICES[s.office].cap&&s.cash>(monthCost(s).total+c.sal)*6)hire(s,c.id);
   /* taşın: ofis dolu ve para bolsa */
   const n=OFFICES[s.office+1];if(n&&s.staff.length>=OFFICES[s.office].cap&&s.cash>n.move+n.rent*12)moveOffice(s);
   /* makine: yer varsa ve para bolsa */
   if(typeof yerBos==='function'&&yerBos(s)>0&&!s.deliv.length){const h=HW.filter(h=>h.p&&hwAvail(s,h)).sort((a,b)=>b.tf/b.p-a.tf/a.p)[0];if(h&&s.cash>hwPrice(s,h)*(st.odak?1.5:3))buyHW(s,h.id,Math.max(1,Math.min(yerBos(s),st.odak?Math.floor(s.cash/hwPrice(s,h)/2):1)))}
   if(st.odak){const n2=OFFICES[s.office+1];if(n2&&yerBos(s)===0&&s.cash>n2.move+n2.rent*6)moveOffice(s)}
  }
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
 const p2act=()=>{if(st.bulut!==0&&s.models.length&&svc(s)<.97){const n=Math.min(cloudNeed(s),Math.floor((s.cash-monthCost(s).total*2)/CLOUD.p));if(n>0)s.cloud+=n}else if(s.cloud>0&&idleTF(s)>CLOUD.tf*3)s.cloud-=Math.floor(idleTF(s)/CLOUD.tf/2);
  const A=s.a2;if(!A)return;
  if(!A.site)p2SiteSec(s,['konya','karadeniz','yorunge'][Math.floor(rnd()*3)]);
  if(A.site&&A.ast<4&&!A.aw&&s.cash>p2AsamaFiyat(s)*1.4)p2Insa(s);
  const r=monthRev(s);A.gb=s.cash>r*6?2:s.cash>r*2?1:0;
  if(st.vergi)A.vp=st.vergi;if(A.borc>0&&s.cash>A.borc*3)p2BorcOde(s);
  if(p2OzerkHazir(s)&&rnd()<.5)p2OzerkIlan(s);if(A.ast>=4&&!A.gw&&s.cash>p2GenFiyat(s)*1.3)p2Genislet(s);
  if(A.halk<40&&s.cash>p2KampanyaFiyat(s)*5)p2Kampanya(s)};
 const _act0=act;
 const yl=[];let lastY=-1,errs=0,nanW=null;
 act();let a1=null;
 const W=STRAT.W||24;s.ekon=[];let c0=s.cash,gig=0,evk=0;
 let ayEv=0,ayDiger=0,topEv=0,topDiger=0,topNet=0;const evd=()=>(log.para||[]).reduce((a,x)=>a+(+x.split(' ').pop()),0);
 while(s.w<W&&!s.ended){const cb=s.cash,e0=evd();let R;try{R=weekTick(s)}catch(e){errs++;if(errs<4)console.error('weekTick',s.w,e.stack.split('\n').slice(0,3).join(' | '));R={notes:[],ev:[],stop:[]}}
  if(!isFinite(s.cash)&&nanW==null)nanW=s.w;
  if(s.w<=20){log.stW=log.stW||{n:0,r:{}};if(R.stop&&R.stop.length){log.stW.n++;for(const x of R.stop)log.stW.r[x]=(log.stW.r[x]||0)+1;for(const x of R.ev||[])log.stW.r['ev:'+x]=(log.stW.r['ev:'+x]||0)+1}}
  {const y=yearOf(s.w);if(y!==lastY){lastY=y;const D=s.dny||{};yl.push({y,cash:Math.round(s.cash),q:s.model?Math.round(s.model.q):0,u:users(s),off:s.office,st:s.staff.length,ex:'sv'+Math.round(svc(s)*100)+' e'+(s.a2?s.a2.emb:0)+' fe'+(DY_FE(s)),mev:D.mev||'',news:s.news.length,fc:D.fc||0,a2:s.a2?('g'+Math.round(s.a2.guv)+'d'+Math.round(s.a2.dev)+'h'+Math.round(s.a2.halk)+'y'+s.a2.ast+(s.a2.ozerk?'Ö':'')+'t'+s.a2.tanin+'L'+(s.a2.gl||0)+'s'+(s.a2.nK||0)+'/'+(s.a2.nS||0)+'b'+Math.round(s.a2.borc)):'',rev:Math.round(s.lastRev||0),cost:Math.round(s.lastCost||0),br:JSON.stringify(s.lastBr||{}),pr:s.prods.map(p=>p.type+':'+Math.round(p.users/1000)+'k@'+p.price+'/'+Math.round(prodRev(s,p)/1000)+'k').join(' ')})}}
  for(const n of R.notes||[]){const m=/Yan iş bitti.*\+([\d.,]+)/.exec(n);}
  for(const n of R.notes||[])if(/[+−-]\s?[\d.,]+ (bin )?\$|\$/.test(n)&&/💼|🏛️|💸|kira|Kira/.test(n))(log.not=log.not||[]).push('w'+s.w+' '+n.slice(0,70));
  const mn=R.mon?s.lastRev-s.lastCost:0;const e1=evd();
  /* olay farkı sonra eklenecek (ev() döngüsü) */ s._wk={cb,e0,mn,mon:R.mon};
  if(false){s.ekon.push({w:s.w,cash:Math.round(s.cash),rev:Math.round(s.lastRev),sal:c.sal,live:c.live,rent:c.rent,host:c.host,cloud:c.cloud,loan:c.loan,u:users(s),q:s.model?s.model.q:0,hw:hwCount(s),kira:kiraOn(s)?s.kira.tf*s.kira.rate:0,off:s.office,staff:s.staff.length,prods:s.prods.length})}
  for(const k in log.min)log.min[k]=Math.min(log.min[k],Math.round(s.m4[k]));
  while(s.evQ.length&&!s.ended)ev(s.evQ.shift());
  {const k=s._wk,ed=evd()-k.e0,top=s.cash-k.cb;const ca=s.cash;act();p2act();const al=s.cash-ca;ayEv+=ed;ayDiger+=top-ed-k.mn;s.alim=(s.alim||0)+al;topEv+=ed;topDiger+=top-ed-k.mn;topNet+=k.mn;
   if(k.mon){const c=s.lastBr||{};s.ekon.push({w:s.w,cash:Math.round(s.cash),rev:Math.round(s.lastRev),cost:Math.round(s.lastCost),ev:Math.round(ayEv),dig:Math.round(ayDiger),alim:Math.round(s.alim),u:users(s),q:s.model?s.model.q:0,hw:hwCount(s),kira:kiraOn(s)?s.kira.tf*s.kira.rate:0});ayEv=0;ayDiger=0;s.alim=0}}if(s.a1&&!a1)a1=s.a1
  if(st.iz){const m=s.mp;console.log('w'+s.w,'🗂️'+s.vsets.map(x=>x.n).join('+')+(s.vjob?'['+Math.round(s.vjob.prog)+'/'+s.vjob.need+(s.vjob.off?'⏸':'')+']':''),(m?m.size+'/'+m.phase+(m.phase==='egitim'?' '+Math.round(m.work)+'/'+Math.round(workOf(s,byId(MSIZE,m.size))):''):'-').padEnd(18),'$'+Math.round(s.cash),'🕐'+(s.isim||'-'),'🏠'+Math.round(s.m4.aile),'🔥'+Math.round(s.m4.inc),'el:'+asilItems(s).map(x=>x.k).join(''),s.gig?s.gig.id:'',kiraOn(s)?'KİRA':'',R.stop.join(','),log.ev.slice(-2).join(' '))}}
 return {stW:log.stW,NC,YC,yl,errs,nanW,a2:s.a2?1:0,evs:log.ev,newsT:s.news.map(n=>n.t),sc:s.prods.map(p=>+p.score.toFixed(1)+'|'+Math.round(p.users)+'|'+p.price+'|'+(p.size||'')).join(' '),aw:+s.aware.toFixed(1),seg:(typeof segSize==='function'?Math.round(segSize(s,'genel')):0),gp:log.gp||{},w:s.w,revTop:s.ekon.reduce((a,e)=>a+e.rev,0),uMax:Math.max(0,...s.ekon.map(e=>e.u)),qMax:Math.max(0,...s.models.map(m=>m.q||0)),top:{ev:topEv,dig:topDiger,net:topNet},para:log.para||[],not:log.not||[],ekon:s.ekon,a1,depo:s.vsets.length,ended:s.ended,cash:Math.round(s.cash),q:s.model?s.model.q:0,models:s.models.length,m4:s.m4,gpu:hwCount(s),...log};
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
 'Odaklı: sohbet, doğru odak, ücretli, yatırımcı':{gpu:2,gpuBuf:0,hala:1,a:'hep',dl:'rnd',uzun:1,fiyat:'paid',odak:1},
 'Odaklı, ücretsiz+Pro':{gpu:2,gpuBuf:0,hala:1,a:'hep',dl:'rnd',uzun:1,fiyat:'frem',odak:1},
 'Rastgele her şey':{gpu:1,gpuBuf:1500,a:'hep',dl:'rnd',uzun:1,fiyat:'rnd'},
 'Rastgele, hep ücretli':{gpu:1,gpuBuf:1500,a:'hep',dl:'rnd',uzun:1,fiyat:'paid'},
 'Rastgele, hep ücretsiz+Pro':{gpu:1,gpuBuf:1500,a:'hep',dl:'rnd',uzun:1,fiyat:'frem'},
 'Rastgele, yan iş yok':{gpu:1,gpuBuf:1500,dl:'rnd',uzun:1,fiyat:'rnd'},
};

if(process.argv[2]==='tempo'){const N=+process.argv[3]||100;const k=process.env.ST||'Rastgele her şey';let tot=0;const R={};for(let sd=1;sd<=N;sd++){const r=run(sd,Object.assign({},S[k],{W:21}));const z=r.stW||{n:0,r:{}};tot+=z.n;for(const [a,b] of Object.entries(z.r))R[a]=(R[a]||0)+b}
 console.log('duran hafta (1-20) ort',(tot/N).toFixed(2));console.log(Object.entries(R).sort((a,b)=>b[1]-a[1]).slice(0,30).map(([a,b])=>a+' '+(b/N).toFixed(2)).join('\n'));process.exit(0)}
if(process.argv[2]==='yil'){const W=+process.argv[3]||780;const SE=(process.env.SE||'1,7,42').split(',').map(Number);const k=process.env.ST||'Odaklı: sohbet, doğru odak, ücretli, yatırımcı';
 for(const sd of SE){const t0=Date.now();const r=run(sd,Object.assign({},S[k],{W,vergi:process.env.VG}));console.log(`== tohum ${sd} · ${k} · son ${r.ended||'-'} hafta ${r.w} · hata ${r.errs} · NaN ${r.nanW} · ${((Date.now()-t0)/1000).toFixed(0)} sn`);
  for(const y of r.yl)console.log(`${y.y} 💰${String(y.cash).padStart(11)} gelir ${String(y.rev).padStart(10)} gider ${String(y.cost).padStart(10)} 🧠${y.q} 👥${y.u} ofis${y.off} kişi${y.st} ${y.ex} ${y.mev} akış${y.fc} ${y.a2}`+(process.env.BR?'\n    '+y.br+' '+y.pr:''));
  const rep=o=>{const v=Object.values(o),tot=v.reduce((a,b)=>a+b,0);const top=Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([t,n])=>n+'× '+t.slice(0,50));return `${Object.keys(o).length} farklı / ${tot} toplam · en çok: ${top.join(' | ')}`};console.log('haber',rep(r.NC));console.log('Y',rep(r.YC));const cnt={};for(const e of r.evs)if(/^(p2|cem|agi|meclis|mc_|yeniden|komsu)/.test(e))cnt[e]=(cnt[e]||0)+1;console.log('olaylar',JSON.stringify(cnt))}
 process.exit(0)}
if(process.argv[2]==='ozet'){const W=+process.argv[3]||104;const SE=[1,7,42,99,2024,5,13,77,3,11,21,31];
 for(const [k,st0] of Object.entries(S)){if(process.env.F&&!k.startsWith(process.env.F))continue;const rs=SE.map(sd=>run(sd,Object.assign({},st0,{W})));const av=f=>rs.reduce((a,r)=>a+f(r),0)/rs.length;
  const ifl=rs.filter(r=>r.ended==='iflas');if(process.argv[4]&&k===process.argv[4]){const T={};for(const r of rs)for(const [g,v] of Object.entries(r.gp)){T[g]=T[g]||[0,0,99,v[3]];T[g][0]+=v[0]/12;T[g][1]+=v[1]/12;T[g][2]=Math.min(T[g][2],v[2])}console.log(JSON.stringify(Object.fromEntries(Object.entries(T).map(([g,v])=>[g,{adet:+v[0].toFixed(1),para:Math.round(v[1]),ilkHf:v[2],sure:v[3]}]))))}
  console.log(k.padEnd(40),`iflas ${ifl.length}/12 (ort. ay ${ifl.length?Math.round(ifl.reduce((a,r)=>a+r.w,0)/ifl.length/4.33):'-'}) | son 💰 ${Math.round(av(r=>r.cash))} | 2 yılda: model+kira ${Math.round(av(r=>r.revTop))} yan iş+teşvik ${Math.round(av(r=>r.top.dig))} olay ${Math.round(av(r=>r.top.ev))} | 👥max ${Math.round(av(r=>r.uMax))} 🧠max ${av(r=>r.qMax).toFixed(1)}`)}
 process.exit(0)}
const st=Object.assign({},S[process.argv[2]],{W:+process.argv[3]||104});const sd=+process.argv[4]||1;
const r=run(sd,st);console.log('ürünler puan|👥|fiyat:',r.sc,'bilinirlik %',r.aw,'genel pazar',r.seg);if(process.argv[5])console.log(r.para.join('\n')+'\n--\n'+r.not.join('\n'));console.log('son:',r.ended||'-','kasa',r.cash,'modeller',r.models);
for(const e of r.ekon)console.log(`ay${String(Math.round(e.w/4.33)).padStart(2)} 💰${String(e.cash).padStart(7)} | model+kira gelir ${String(e.rev).padStart(6)} gider ${String(e.cost).padStart(6)} | olay ${String(e.ev).padStart(6)} yan iş/teşvik ${String(e.dig).padStart(6)} alım ${String(e.alim).padStart(6)} | 👥${e.u} 🧠${e.q} makine ${e.hw} kira ${e.kira}`);console.log('TOPLAM',JSON.stringify(r.top));
