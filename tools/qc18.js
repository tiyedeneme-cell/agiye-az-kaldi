/* v0.12 Deney 18 kontrolleri (GROOT=/home/user/g6) */
const boot=require(process.env.BOOT||'/home/user/g6tools/boot');
const {w,d,q,click,S,vis,errs}=boot();
const tick=(ms=5)=>new Promise(r=>setTimeout(r,ms));const L=(...a)=>console.log(...a);
const E=x=>w.eval(x);let fails=0;const ok=(n,c,x='')=>{if(!c)fails++;L((c?'OK  ':'FAIL')+' '+n,x===''?'':x)};
const typeIn=(sel,v)=>{const e=q(sel);e.value=v;e.dispatchEvent(new w.Event('input',{bubbles:true}))};
(async()=>{try{await tick(40);w.TAPGUARD=0;if(!w.structuredClone)w.structuredClone=x=>JSON.parse(JSON.stringify(x));
 ok('load errors 0',errs.length===0,errs.slice(0,2).join('\n'));
 // kurulum
 E('showTitle()');await tick(5);
 ok('title: new splash',!!q('#screen .yk .yksplash')&&/Arabayı nereye park edeyim/.test(q('#screen').textContent));
 click('#screen [data-a="tNew"]');await tick(5);if(vis('#modal')&&q('#modal [data-a="newGo"]')){click('#modal [data-a="newGo"]');await tick(5)}
 ok('step 1: name input visible',!!q('#screen .yk input[data-in="fname"]'));
 ok('6 faces, 6 tones',d.querySelectorAll('#screen .ykfaces .ykopt').length===6&&d.querySelectorAll('#screen .yktones .ykopt').length===6);
 click('#screen .ykfaces .ykopt[data-v="look.p|f4"]');await tick(5);click('#screen .yktones .ykopt[data-v="look.t|2"]');await tick(5);
 typeIn('#screen input[data-in="fname"]','Deniz');await tick(5);
 ok('next enabled after name',!q('#screen .ykfoot .ykgo').disabled);
 click('#screen .ykfoot .ykgo');await tick(5);
 ok('step 2: company input + 8 colors + 8 logos',!!q('#screen input[data-in="cname"]')&&d.querySelectorAll('#screen .ykcolors .ykopt').length===8&&d.querySelectorAll('#screen .yklogos .ykopt').length===8);
 const c3=q('#screen .ykcolors .ykopt:nth-child(5)').dataset.v;click(`#screen .ykcolors .ykopt[data-v="${c3}"]`);await tick(5);
 click('#screen [data-a="cBack"]');await tick(5);
 ok('back keeps face f4 & tone 3',q('#screen .ykfaces .ykopt[data-v="look.p|f4"]').getAttribute('aria-pressed')==='true'&&q('#screen .yktones .ykopt[data-v="look.t|2"]').getAttribute('aria-pressed')==='true'&&q('#screen input[data-in="fname"]').value==='Deniz');
 click('#screen .ykfoot .ykgo');await tick(5);ok('color kept after back',q(`#screen .ykcolors .ykopt[data-v="${c3}"]`).getAttribute('aria-pressed')==='true');
 typeIn('#screen input[data-in="cname"]','Kıvılcım AI');await tick(5);click('#screen .ykfoot .ykgo');await tick(30);
 ok('game launched with choices',E('!!S&&S.f.look.p==="f4"&&S.f.look.t===2&&S.co.name==="Kıvılcım AI"&&S.co.logo.c1==='+JSON.stringify(c3.split('|')[1])),E('S&&[S.f.look.p,S.f.look.t,S.co.name,S.co.logo.c1]'));
 // intro kısa
 ok('intro 2 lines, short',E('EV.intro.lines(S).length')===2&&E('EV.intro.lines(S).map(x=>x[1]).join("").length')<=140,E('EV.intro.lines(S).map(x=>x[1]).join("").length'));
 E('closeModal&&closeModal();document.getElementById("dlg").hidden=true;BUSY=false');
 const mk=()=>E(`(()=>{const s=newGame({fname:'Bot',look:{p:'f1',t:0},cname:'Bot AI',logo:{sy:'l_brain',c1:'#f00'}});S=s;hInit(s);s.seen.intro=0;s.evQ=[];return s})()`);
 // görev kartı
 mk();E('gorevEkle(S,"tutSira");TAB="ofis";render()');ok('tutorial card on Ofis',/Yeni açılanlar/.test(q('#main').textContent));
 click('#main [data-a="gorevAc"]');await tick(5);ok('card opens Kaan talk',vis('#dlg'));for(let i=0;i<5&&vis('#dlg');i++){const b=q('#dlg [data-a="dnext"]')||q('#dlg [data-a="dch"]');if(b)b.click();await tick(5);const c=q('#dlg [data-a="dclose"]')||q('#dlg [data-a="dok"]');if(c)c.click();await tick(5)}
 // sunucu 4 cümle
 mk();E('S.unl.sunucu=1;S.prods.push({id:99,type:"chat",n:"X",users:5000,score:5,price:"free",appeal:1,w:0});S.uHaft=[6000,5000,3100];TAB="sunucu";render()');
 ok('server four sentences',/Her 100 isteğin 62/.test(q('#main').textContent)&&/1 bin kişi ayrıldı|1.000 kişi ayrıldı|1000 kişi ayrıldı/.test(q('#main').textContent),q('#main .hzk')&&q('#main .hzk').textContent.slice(0,160));
 // vergi: öde ve ertele aynı anapara
 const vergi=seq=>{mk();E('S.flags.sgDone=1;p2Debug(S);S.evQ=[];S.evB=[];S.a2.borc=0;S.a2.site=null');E('window._MR=window._MR||monthRev;monthRev=s=>100000');
  while(E('S.w%WPM')!==0)E('S.evQ=[];weekTick(S)');const b0=E('S.a2.borc');let paid=0;
  for(let i=0;i<4;i++){E(`S.a2.vp=${JSON.stringify(seq[i]==='Ö'?'ode':'ertele')}`);E('S.evQ=[];weekTick(S)')}
  paid=E('Math.round((S.lastBr&&S.lastBr.vergi)||0)');const r=[paid,E('Math.round(S.a2.borc)')-b0];E('monthRev=window._MR');return r};
 const R1=vergi('ÖÖÖÖ'),R2=vergi('EEEÖ'),R3=vergi('ÖEEE'),R4=vergi('EEEE');
 const tot=r=>r[0]+r[1];ok('tax principal same for any order',Math.abs(tot(R1)-tot(R2))<=4&&Math.abs(tot(R1)-tot(R3))<=4&&Math.abs(tot(R1)-tot(R4))<=4,JSON.stringify([R1,R2,R3,R4]));
 // inşaat haftalık
 mk();E('S.flags.sgDone=1;p2Debug(S);S.evQ=[];S.cash=1e9;p2SiteSec(S,"konya");p2Insa(S)');const aw=E('S.a2.aw');while(E('S.w')<aw)E('S.evQ=[];weekTick(S)');ok('stage finishes on its week',E('S.a2.ast')===1&&E('S.w')===aw,E('[S.w,aw,S.a2.ast]'.replace('aw',aw)));
 // özerklik borcu
 mk();E('S.flags.sgDone=1;p2Debug(S);S.evQ=[];S.a2.borc=500000');E('EV.p2ozerk.ch[0].fx(S)');ok('autonomy debt becomes 6 instalments',E('S.a2.borc')===0&&E('S.a2.ayr&&S.a2.ayr.top')===500000&&E('monthCost(S).taksit')>0,E('[S.a2.borc,S.a2.ayr,monthCost(S).taksit]'));
 // yeniden başlama
 mk();E('S.flags.sgDone=1;p2Debug(S);S.evQ=[];p2SiteSec(S,"konya");S.a2.ast=4;S.a2.ozerk=S.w');E('restartEra(S)');
 ok('restart drops old base costs',E('!S.a2&&S.cash===4800&&!monthCost(S).ord&&!monthCost(S).guv&&!!S.komsu'),E('[!!S.a2,S.cash,monthCost(S).total,S.komsu&&S.komsu.ad]'));
 E('S.era=1;S.cash=-1e7;S.negM=2;S.evQ=[]');for(let i=0;i<5&&!E('S.evQ.includes("yeniden2")');i++)E('weekTick(S)');
 ok('second bankruptcy offers new company',!E('S.ended')&&E('S.evQ.includes("yeniden2")'),E('[S.ended,S.evQ]'));
 E('const _n=S.co.name;EV.yeniden2.ch[0].fx(S)');ok('new company, archive kept',E('S.arsiv.length')===1&&E('S.co.name')!==E('S.arsiv[0].ad')&&E('S.cash')===4800,E('[S.co.name,S.arsiv[0]]'));
 // meclis
 mk();E('S.flags.sgDone=1;p2Debug(S);S.evQ=[];S.evB=[]');let got=false;for(let i=0;i<40&&!got;i++){E('weekTick(S)');got=E('S.evQ.includes("meclis")');if(!got)E('S.evQ=S.evQ.filter(x=>x==="meclis")')}
 ok('meclis comes in act 2',got);E('S.evQ=[]');E('showEvent("meclis",()=>{window.__mc=1})');await tick(5);for(let i=0;i<4&&!q('#dlg .ch[data-a="dch"]');i++){const n=q('#dlg [data-a="dnext"]');if(n)n.click();await tick(5)}
 const chs=[...d.querySelectorAll('#dlg .ch[data-a="dch"]')];ok('meclis 3 choices with visible cost',chs.length===3&&chs.filter(c=>/💸|💰/.test(c.textContent)).length>=2&&chs.every(c=>/👥/.test(c.textContent)),chs.map(c=>c.textContent).join(' / '));
 const p0=E('S.lq.pend.length');if(chs[0])chs[0].click();await tick(5);ok('meclis recorded, result in 8 weeks',E('S.a2.mc.hist.length')===1&&E('S.lq.pend.length')===p0+1&&E('S.lq.pend[S.lq.pend.length-1].at-S.w')===8);
 E('document.getElementById("dlg").hidden=true;BUSY=false;ACT.p2t("merkez")');ok('merkez shows meclis log',/Meclis tutanakları/.test(q('#main').textContent));
 ACT=null;E('ACT.p2t("devlet")');ok('devlet bill card',!!q('#main .ykbill')&&/beklenen nakit/.test(q('#main').textContent));
 // AGI temkinli cevap
 mk();E('S.flags.sgDone=1;S.evQ=[];EV.agiIlan.ch[1].fx(S)');ok('cautious answer: no act 2 yet',!E('S.a2')&&E('S.flags.agiTest')>0);for(let i=0;i<5;i++)E('weekTick(S)');ok('test ends after 4 weeks',E('S.evQ.includes("agiTestSon")'));
 // tempo: 20 hafta
 mk();let dur=0;for(let i=0;i<20;i++){const R=E('(()=>{const R=weekTick(S);while(S.evQ.length){const id=S.evQ.shift();S.seen[id]=S.w}return R})()');if(R.stop.length)dur++}
 ok('first 20 weeks stop count (idle bot)',dur<=12,dur);
}catch(e){fails++;L('FAIL',e.stack)}
L('errs',errs.length,errs.slice(0,3).join('\n'),' fails',fails);process.exit(fails?1:0)})();
