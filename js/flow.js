/* AGI'ye Az Kaldı v0.7 — akış: akan zaman, olaylar, proje kurma, yayın ve eleştiriler, kutlamalar */
'use strict';

/* ---------- modallar ---------- */
function modal(html,cls){const m=$('#modal');m.className=cls||'';m.querySelector('.mb').innerHTML=html;m.hidden=false;m.querySelector('.mb').scrollTop=0;sfx('page')}
function closeModal(){$('#modal').hidden=true;const n=MNEXT;MNEXT=null;if(n)n()}
let MNEXT=null;
function modalThen(html,cls,next){modal(html,cls);MNEXT=next}

/* ---------- diyalog motoru ---------- */
let DQ=null;
function resolveWho(w,s){return w==='cof'?cofW(s):w}
function showEvent(id,done){
 const s=S,e=EV[id];if(!e){done();return}
 s.seen[id]=s.w;if(e.pre)e.pre(s);
 const lines=e.lines?e.lines(s):[];
 DQ={e,lines,i:0,done,phase:lines.length?'lines':'choice'};
 $('#dlg').hidden=false;
 sfx(e.major?'alert':'whoosh');
 stepDlg();
}
let typing=null;
function typeInto(el,txt,who){clearInterval(typing);el.textContent='';let i=0;el.classList.add('typ');typing=setInterval(()=>{i+=2;el.textContent=txt.slice(0,i);if(who&&who!=='nar'){if(i%8===0&&txt[i-1]!==' ')blip(who)}else if(i%6===0)sfx('type');if(i>=txt.length){clearInterval(typing);typing=null;el.classList.remove('typ')}},16)}
function stepDlg(){
 const d=DQ,s=S,box=$('#dlg .db');
 if(d.phase==='lines'){
  const [who,txt]=d.lines[d.i];const w=resolveWho(who,s);const v=dispWho(w);
  box.innerHTML=`<div class="dh"><span>${esc(d.e.t)}</span><em>${d.i+1}/${d.lines.length}</em></div>`+cutStage(d,s,w==='nar'?'nar':v,lineMood(txt,v))+(w==='nar'?`<div class="cbx nar"><p id="dt"></p></div>`:`<div class="cbx ${d.cast&&d.cast[1]===v?'rt':''}"><b>${esc(nm(v))}<small>${esc(rl(v))}</small></b><p id="dt"></p></div>`)+`<button class="b pri wide" data-a="dnext">Devam</button>`;
  $('#dlg').classList.add('cut');typeInto($('#dt'),txt,w);return;
 }
 if(d.phase==='choice'){
  const e=d.e,w=resolveWho(e.who||'nar',s);const txt=e.txt?(typeof e.txt==='function'?e.txt(s):e.txt):'';
  const chs=(e.ch||[{t:'Devam',fx:()=>''}]).filter(c=>{try{return !c.req||c.req(s)}catch(x){return false}});d.chs=chs;
  if(chs.length===1&&!txt&&d.lines.length){box.innerHTML=box.innerHTML.replace(/<button class="b pri wide" data-a="dnext">Devam<\/button>/,'')+`<button class="b pri wide" data-a="dch" data-v="0">${esc(chs[0].t)}</button>`;return}
  const v=dispWho(w);$('#dlg').classList.add('cut');
  box.innerHTML=`<div class="dh"><span>${esc(e.t)}</span></div>`+cutStage(d,s,txt?(w==='nar'?'nar':v):'sen',txt?lineMood(txt,v):'n')+(txt?(w==='nar'?`<div class="cbx nar"><p>${esc(txt)}</p></div>`:`<div class="cbx ${d.cast&&d.cast[1]===v?'rt':''}"><b>${esc(nm(v))}<small>${esc(rl(v))}</small></b><p>${esc(txt)}</p></div>`):'')+
  `<div class="chs">${chs.map((c,i)=>{const dd=typeof c.d==='function'?c.d(s):c.d;return `<button class="ch" data-a="dch" data-v="${i}"><b>${esc(c.t)}</b>${dd?`<small>${esc(dd)}</small>`:''}</button>`}).join('')}</div>`;
  return;
 }
 if(d.phase==='result'){
  box.innerHTML=`<div class="dh"><span>${esc(d.e.t)}</span></div>${d.key?cutStage(d,s,'sen',/kaybett|ödedin|düştü|gitti|-\d/.test(d.res)?'sad':'grin'):''}<div class="cbx nar"><p>${esc(d.res)}</p></div><button class="b pri wide" data-a="dnext">Tamam</button>`;
 }
}
function doChoice(i){
 const d=DQ,s=S,c=d.chs[i];let r='';
 try{r=c.fx(s)||''}catch(x){console.error(x);r=''}
 sfx('tap');
 if(r&&!s.ended){d.phase='result';d.res=r;stepDlg()}else finishEvent();
}
function finishEvent(){const d=DQ;DQ=null;$('#dlg').hidden=true;$('#dlg').classList.remove('cut');d.done()}
function dNext(){
 const d=DQ;if(!d)return;
 if(typing){clearInterval(typing);typing=null;const el=$('#dt');if(el){el.textContent=d.lines[d.i][1];el.classList.remove('typ')}return}
 if(d.phase==='lines'){d.i++;if(d.i>=d.lines.length)d.phase='choice';stepDlg();return}
 if(d.phase==='result')finishEvent();
}
/* olay kuyruğu: hikâye olayları ve kutlamalar */
function runQueue(done){
 const next=()=>{if(!S||S.ended){done();return}const id=S.evQ.shift();if(!id){done();return}
  if(id.startsWith('kutla:')){kutla(+id.split(':')[1],next);return}
  if(id==='haber'){eveningNews(next);return}
  showEvent(id,()=>{render();next()})};
 next();
}

/* ---------- akan zaman ---------- */
let TIMER=null;
function blocked(){const v=q=>{const e=$(q);return e&&!e.hidden};return v('#dlg')||v('#modal')||v('#screen')||BUSY}
function startTime(){if(!S||S.ended)return;if(S.proj&&S.proj.phase==='hazir'){toast('Önce bekleyen projeye yayın onayı ver.');ACT.relOpen();return}S.run=true;renderPlay();clearInterval(TIMER);TIMER=setInterval(loop,Math.round(700/(CFG.speed||1)));sfx('tap')}
function stopTime(){if(S)S.run=false;clearInterval(TIMER);TIMER=null;if(S)renderPlay()}
G.startTime=startTime;G.stopTime=stopTime;
function loop(){if(!S||!S.run){stopTime();return}if(blocked())return;stepWeek()}
function stepWeek(){
 const s=S,R=weekTick(s);
 if(R.mon){sfx('month');const h=s.hist[s.hist.length-1];if(h&&!R.notes.length)toast(`${AYLAR[h.m%12]} bitti · gelir ${money(h.rev)} · gider ${money(h.cost)}`)}
 if(R.notes.length){toast(R.notes[R.notes.length-1],'good');if(R.stop.includes('teslimat'))sfx('cash');else sfx('coin')}
 if(R.phase&&s.models.length===0)sfx('ping');
 if(s.ended){stopTime();render();setTimeout(showEnding,300);return}
 if(R.stop.length){
  stopTime();
  if(R.stop.includes('haber'))s.evQ.push('haber');
  render();save();
  BUSY=true;
  runQueue(()=>{BUSY=false;if(S.ended){showEnding();return}save();render();
   if(R.stop.includes('hazir')){sfx('win');pointAdvice()}
   else if(R.stop.includes('sunucu')){sfx('alert');pointAdvice()}
   else if(R.stop.includes('olay')||R.stop.includes('tesvik')||R.stop.includes('gig')||R.stop.includes('teslimat'))pointAdvice(true)});
  return;
 }
 render();if(R.mon)save();
}
G.stepWeek=stepWeek;
function pointAdvice(soft){if(!S)return;const a=advice(S);if(a&&a.sel&&(!soft||S.tut))point(a.tab,a.sel,a.t)}

/* ---------- yeni model ---------- */
let NM=null;
function modelModal(){
 const s=S;if(!NM)NM={size:MSIZE.filter(z=>canModel(s,z)).slice(-1)[0].id,data:'wiki'};
 const tot=totalTF(s);
 const Z=byId(MSIZE,NM.size),D=byId(DATA,NM.data);
 const wk=Z.dw+Math.ceil(Z.work/Math.max(.01,tot*s.share))+2+MSIZE.indexOf(Z);
 const cost=NM.data==='lic'?Z.lic:0;
 modal(`<h2>🧠 Model eğit</h2>
 <div class="kaan">${P('kaan',s,'grin')}<p>${s.models.length?'Daha büyük model daha akıllıdır ama daha çok güç ister. Gücün yetmeyen boyları açmak için GPU al.':'Eğitim üç aşamadır: <b>veri hazırlığı</b>, <b>eğitim</b> (bilgisayar veriyi okuyup öğrenir) ve <b>test</b>. Senin tek ekran kartın var, o yüzden sadece "Minik" model açık. Bu ilk model kötü olacak. Herkesinki öyle.'}</p></div>
 <h4>Boyut <small>sende ${num(tot)} TF güç var</small></h4>
 ${MSIZE.slice(0,Math.min(MSIZE.length,MSIZE.findIndex(z=>!canModel(s,z))+1||MSIZE.length)).map(z=>{const ok=canModel(s,z);return `<button class="pick ${NM.size===z.id?'on':''}" data-a="nmSet" data-v="size|${z.id}" ${ok?'':'disabled'}><b>${esc(z.n)} <em>${esc(z.par)}</em></b><small>${ok?`En fazla ${z.cap} puan`:`🔒 En az ${num(z.minTF)} TF gerekir. Sunucu sekmesinden GPU al.`}</small></button>`}).join('')}
 <h4>Veri</h4>
 <div class="opts">${DATA.map(x=>`<button class="opt ${NM.data===x.id?'on':''}" data-a="nmSet" data-v="data|${x.id}"><b>${esc(x.n)}${x.id==='lic'?` · ${money(Z.lic)}`:''}</b><small>${esc(x.d)}</small></button>`).join('')}</div>
 <div class="kv"><div><span>Tahmini süre</span><b>~${wk} hafta</b></div><div><span>Maliyet</span><b>${money(cost)}</b></div></div>
 <div class="mrow">${btn('close',null,'Vazgeç','ghost')}${btn('nmGo',null,'Eğitime başla','pri',s.cash<cost)}</div>`,'pm');
}
/* ---------- yeni ürün ---------- */
let NP=null;
function prodModal(){
 const s=S;if(!NP)NP={type:'chat',size:'s',focus:null};
 const T=byId(PTYPES,NP.type);if(!NP.focus||!T.foci.includes(NP.focus))NP.focus=T.foci[0];
 const first=!s.prods.some(p=>p.type!=='demo');
 modal(`<h2>📦 Ürün geliştir</h2>
 ${first?`<div class="kaan">${P('kaan',s,'grin')}<p>Bir ürün seç, kime yaptığını ve neye odaklanacağını belirle. Her topluluk farklı bir şeyi önemser. Eleştirmenler sonra ne eksik olduğunu söyler, oradan öğrenirsin.</p></div>`:''}
 <h4>Ne yapalım?</h4>
 ${PTYPES.map(t=>{const ok=s.model.q>=t.minQ;return `<button class="pick ${NP.type===t.id?'on':''}" data-a="npSet" data-v="type|${t.id}" ${ok?'':'disabled'}><b>${t.ic} ${esc(t.n)}</b><small>${ok?esc(t.d):`🔒 Model puanın en az ${t.minQ} olmalı (şu an ${s.model.q}).`}</small>${NP.type===t.id?`<em>Hedef: ${t.seg.map(g=>{const x=byId(SEGS,g);return x.ic+' '+x.n+' ('+FOCI[x.pref].n.toLowerCase()+' ister)'}).join(', ')}</em>`:''}</button>`}).join('')}
 <h4>Büyüklük</h4>
 <div class="opts">${PSIZE.map(z=>`<button class="opt ${NP.size===z.id?'on':''}" data-a="npSet" data-v="size|${z.id}" ${s.staff.length>=z.minStaff?'':'disabled'}><b>${esc(z.n)}</b><small>${esc(z.d)}</small></button>`).join('')}</div>
 <h4>Odak</h4>
 <div class="seg s3">${T.foci.map(f=>`<button class="${NP.focus===f?'on':''}" data-a="npSet" data-v="focus|${f}">${esc(FOCI[f].n)}<small>${esc(FOCI[f].d)}</small></button>`).join('')}</div>
 <div class="mrow">${btn('close',null,'Vazgeç','ghost')}${btn('npGo',null,'Geliştirmeye başla','pri')}</div>`,'pm');
}
function updModal(){
 const s=S,L=s.prods.filter(p=>p.type!=='demo');
 modal(`<h2>🔧 Hangi ürünü güncelleyelim?</h2><p class="mut">Güncelleme 5 hafta sürer. Ürün yeni modele (${esc(s.model.n)}) taşınır, eskiyen ürün kullanıcı kazanır.</p>${L.map(p=>`<button class="pick" data-a="upGo" data-v="${p.id}"><b>${esc(p.n)}</b><small>Puan ${sc1(p.score)} · ${num(p.users)} kullanıcı · model v${p.mv}</small></button>`).join('')}${btn('close',null,'Vazgeç','ghost wide')}`,'pm');
}

/* ---------- yayın onayı ve eleştiriler ---------- */
let RP=null;
function relModal(){
 const s=S,p=s.proj;if(!p||p.phase!=='hazir')return;
 if(!RP)RP={price:p.kind==='prod'&&p.type==='hukuk'?'paid':'frem',name:''};
 const isP=p.kind==='prod';
 modal(`<h2>Yayın onayı</h2><h3>${esc(projName(s))}</h3>
 <p class="mut">${p.kind==='model'?'Model yayınlanınca herkes açık demoda deneyebilir. Eleştirmenler puan verecek.':'Ürün yayınlanınca topluluklar dener, eleştirmenler puan verir.'} Hazır değil diyorsan biraz daha test edebilirsin: hata azalır.</p>
 ${isP?`<label class="fl">Ürün adı<input data-in="pname" maxlength="24" value="${esc(RP.name)}" placeholder="${esc(s.co.name+' '+byId(PTYPES,p.type).n.split(' ')[0])}" autocomplete="off"></label>
 <h4>Fiyat</h4><div class="seg s3">${Object.keys(PRICE).map(k=>`<button class="${RP.price===k?'on':''}" data-a="rpSet" data-v="${k}">${esc(PRICE[k].n)}<small>${esc(PRICE[k].d)}</small></button>`).join('')}</div>`:''}
 <p class="mut">Kalan hata oranı: <b>${pct(p.bugs)}</b></p>
 <div class="mrow">${btn('relTest',null,'2 hafta daha test','ghost')}${btn('relGo',null,'Yayınla!','pri')}</div>${btn('close',null,'Sonra karar ver','ghost sm wide')}`,'pm');
}
function reviewScreen(rep,next){
 const s=S,avg=rep.score;
 const cards=rep.reviews.map((r,i)=>{const g=byId(SEGS,r.g)||HATERS;return `<div class="rvw" style="animation-delay:${.35+i*.55}s"><div class="rvh"><span>${g.ic}</span><b>${esc(r.who)}</b><i class="${r.sc>=7?'hi':r.sc<=4?'lo':''}">${r.sc}/10</i></div><p>"${esc(r.t)}"</p></div>`}).join('');
 const ys=(rep.ys||[]).map(y=>`<div class="yp"><div class="pp">${P(y.who,s)}</div><div><b>${esc(nm(y.who))}</b><p>${esc(y.t)}</p></div></div>`).join('');
 const tone=avg>=7?'hi':avg<4.5?'lo':'';
 modalThen(`<div class="rel"><span class="tag">${rep.kind==='model'?'Model yayınlandı':rep.kind==='upd'?'Güncelleme yayında':'Ürün yayınlandı'}</span><h2>${esc(rep.n)}</h2>
 ${rep.kind==='model'?`<p class="mut">Model puanı <b>${rep.q}</b>${rep.prevQ?` (önceki ${rep.prevQ})`:''} · En iyi rakip ${Math.round(rep.top)}</p>`:''}
 <div class="rvs">${cards}</div>
 <div class="avg ${tone}" style="animation-delay:${.4+rep.reviews.length*.55}s"><span>Ortalama</span><b>${sc1(avg)}</b><small>${avg>=8?'Muhteşem!':avg>=7?'Çok iyi!':avg>=5.5?'Fena değil':avg>=4?'Zayıf':'Rezalet'}</small></div>
 ${rep.hint?`<div class="kaan" style="animation-delay:${.6+rep.reviews.length*.55}s">${P('kaan',s,avg>=7?'grin':'n')}<p>${esc(rep.hint)}</p></div>`:''}
 ${ys?`<h4>Y'de tepkiler</h4>${ys}`:''}
 ${btn('close',null,'Devam','pri wide')}</div>`,'relm',next);
 setTimeout(()=>sfx('ping'),400);
 setTimeout(()=>{if(avg>=7){sfx('win');confetti(70)}else if(avg<4.5)sfx('lose');else sfx('coin')},600+rep.reviews.length*550);
}
/* ---------- kutlama ---------- */
function kutla(n,next){
 const s=S;sfx('win');confetti(90);
 const t={1000:'İlk bin kullanıcı! Annen de aralarında, iki hesapla.',10000:'10 bin kullanıcı! Artık bir topluluğun var. Ve şikâyet e-postaların.',100000:'100 bin kullanıcı! Y\'de "bu ne?" diye soranlar çoğaldı.',1000000:'1 milyon kullanıcı! Büyük şirketler adını telaffuz etmeye başladı.',10000000:'10 milyon kullanıcı! Ultman seni takip etti. Küçük harfle.',100000000:'100 milyon kullanıcı! Ülkede bilmeyen kalmadı.'}[n]||'';
 modalThen(`<div class="kut"><div class="kn">🎉</div><h2>${num(n)} kullanıcı</h2><p>${esc(t)}</p><div class="pp big">${avatar(s.f.look,{mood:'grin',logo:s.co.logo})}</div>${btn('close',null,'Harika!','pri wide big')}</div>`,'kutm',next);
}
function eveningNews(next){
 const s=S,it=s.news.slice(0,3).map(x=>x.t);
 modalThen(`<h2>📺 Akşam haberleri</h2>${tvNews(s,it)}${s.yp[0]?`<h4>Y'de gündem</h4><div class="yp"><div class="pp">${P(s.yp[0].who,s)}</div><div><b>${esc(nm(s.yp[0].who))}</b><p>${esc(s.yp[0].t)}</p></div></div>`:''}${btn('close',null,'Devam','pri wide')}`,'',next);
}

/* ---------- eylemler ---------- */
const ACT={
 tab:v=>{if(S&&!U(S,v)){toast(LOCKMSG[v]||'Henüz kilitli.');sfx('no');return}TAB=v;render();$('#main').scrollTop=0;sfx('tap')},
 menu:()=>{stopTime();showMenu()},
 close:()=>closeModal(),
 end:()=>{if(!S)return;if(S.run)stopTime();else startTime()},
 dnext:()=>dNext(),
 dch:v=>doChoice(+v),
 goTo:v=>{let o={};try{o=JSON.parse(v)}catch(e){}if($('#modal')&&!$('#modal').hidden)$('#modal').hidden=true;if(o.tab&&!U(S,o.tab)){S.unl[o.tab]=1}if(o.tab&&TAB!==o.tab){TAB=o.tab;render();$('#main').scrollTop=0}point(null,o.sel,o.t)},
 newModel:()=>{if(S.proj)return;NM=null;modelModal()},
 nmSet:v=>{const [k,x]=v.split('|');NM[k]=x;sfx('tap');modelModal()},
 nmGo:()=>{if(startModel(S,NM.size,NM.data)){closeModal();sfx('buy');toast('Model eğitimi başladı: önce veri hazırlığı.');render();if(S.tut)pointAdvice()}},
 newProd:()=>{if(S.proj||!S.model)return;NP=null;prodModal()},
 npSet:v=>{const [k,x]=v.split('|');NP[k]=x;sfx('tap');prodModal()},
 npGo:()=>{if(startProd(S,NP.type,NP.size,NP.focus)){closeModal();sfx('buy');toast('Geliştirme başladı.');render();if(S.tut)pointAdvice()}else{sfx('no');toast('Bu ürünü şu an başlatamazsın.')}},
 newUpd:()=>{if(S.proj)return;updModal()},
 upGo:v=>{if(startUpd(S,v)){closeModal();sfx('buy');render()}},
 relOpen:()=>{stopTime();RP=null;relModal()},
 rpSet:v=>{RP.price=v;sfx('tap');relModal()},
 relTest:()=>{moreTest(S);closeModal();toast('2 hafta daha test. Hata azalacak.');render();startTime()},
 relGo:()=>{const s=S,p=s.proj;const first=s.models.length===0&&p.kind==='model';const rep=release(s,RP&&RP.price,RP&&RP.name);if(!rep)return;
  if(first){s.unl.sunucu=1;s.unl.dunya=1;s.unl.ekip=1}
  if(rep.kind==='prod'&&s.tut&&s.prods.filter(x=>x.type!=='demo').length>=1){s.tut=0}
  if(rep.kind==='model'&&rep.q>=95&&!s.ended){s.flags.agiQ=1}
  $('#modal').hidden=true;save();
  reviewScreen(rep,()=>{render();if(first){BUSY=true;showEvent('flop',()=>{BUSY=false;render();save();pointAdvice()})}else if(s.flags.agiQ){s.ended='agi';showEnding()}else pointAdvice(true)})},
 hire:v=>{const r=hire(S,+v);if(r==='ok'){sfx('buy');confetti(20);toast('Hoş geldin! Ofiste yeni bir masa var.');if(!S.seen.ilkIs){S.evQ.push('ilkIs');BUSY=true;runQueue(()=>{BUSY=false;render()})}}else{sfx('no');toast(r==='dolu'?'Ofis dolu. Önce taşın.':'Aday gitmiş.')}render()},
 fire:v=>{const p=S.staff.find(x=>x.id===+v);if(!p)return;modal(`<h2>${esc(p.n)} çıkarılsın mı?</h2><p>Ekip morali düşer. Maaşı (${money(p.sal)}/ay) artık ödenmez.</p><div class="mrow">${btn('close',null,'Vazgeç','ghost')}${btn('fireGo',p.id,'Çıkar','pri')}</div>`)},
 fireGo:v=>{fire(S,+v);closeModal();sfx('no');render()},
 move:()=>{if(moveOffice(S)){sfx('cash');confetti(60);toast('Taşındın: '+OFFICES[S.office].n);save()}render()},
 share:v=>{S.share=+v;sfx('tap');render()},
 buy:v=>{const [id,n]=v.split(':');if(buyHW(S,id,+n)){sfx('buy');toast(`🚚 ${n} × ${byId(HW,id).n} sipariş edildi. Kargo yolda.`);save()}else{sfx('no');toast('Para yetmiyor.')}render()},
 cloud:v=>{const s=S;if(+v>0){if(s.cash<CLOUD.p){sfx('no');return}s.cloud++;}else s.cloud=Math.max(0,s.cloud-1);sfx('tap');render()},
 rentOut:()=>{S.rentOut=!S.rentOut;sfx('tap');render()},
 gig:v=>{if(startGig(S,v)){sfx('buy');toast('Yan iş başladı.');render();if(!S.run&&S.tut)pointAdvice()}},
 halaAsk:()=>{if(S.hala)return;S.hala=1;S.cash+=8000;sfx('cash');toast('Hala 8 bin $ gönderdi. Bir de dolma.');render()},
 tfApply:()=>{S.grants.tf={wait:8};sfx('sign');toast('TEKNOFON başvurusu yapıldı. 8 hafta sürer.');render()},
 loan:()=>{const c=loanCap(S);if(c<=0)return;S.loan+=c;S.cash+=c;sfx('coin');toast(money(c)+' kredi çekildi. Faiz aylık %3.');render()},
 repay:()=>{if(S.cash<S.loan)return;S.cash-=S.loan;S.loan=0;sfx('cash');render()},
 pitch:v=>pitch(v),
 pAcc:v=>{const r=byId(ROUNDS,v);takeRound(S,r);closeModal();sfx('sign');confetti(80);setTimeout(()=>sfx('win'),300);toast(`${r.n}: ${money(r.cash)} hesabında!`);save();render()},
 /* menü */
 mus:()=>{CFG.mus=!CFG.mus;A.mus=CFG.mus;setVol();saveCfg();showMenu()},
 sfxT:()=>{CFG.sfx=!CFG.sfx;A.sfx=CFG.sfx;setVol();saveCfg();showMenu()},
 spd:()=>{CFG.speed=CFG.speed===1?2:CFG.speed===2?.5:1;saveCfg();showMenu()},
 help:()=>showHelp(),
 shop:()=>showShop(),
 guideOn:()=>{if(S){S.tut=1;closeModal();pointAdvice()}},
 toTitle:()=>{save();closeModal();showTitle()},
 newConfirm:()=>modal(`<h2>Yeni oyun?</h2><p>Bu şirket silinecek. Geri dönüşü yok.</p><div class="mrow">${btn('menu',null,'Vazgeç','ghost')}${btn('newGo',null,'Sil ve baştan kur','pri')}</div>`),
 newGo:()=>{ls(KEY,null);S=null;closeModal();startCreate()},
 iap:v=>{if(v==='noads'){CFG.noAds=true;saveCfg();toast('Reklamsız açıldı (deneme: ödeme yok).')}showShop()},
 tContinue:()=>{const g=loadGame();if(!g)return;S=g;G.S=S;S.run=false;hideScreen();setAct(1);TAB='ofis';render();setTimeout(()=>pointAdvice(true),400)},
 tNew:()=>{if(loadGame())modal(`<h2>Kayıtlı şirket var</h2><p>Yeni oyun başlatırsan kayıtlı şirketin silinir.</p><div class="mrow">${btn('close',null,'Vazgeç','ghost')}${btn('newGo',null,'Yeni oyun','pri')}</div>`);else startCreate()},
 cNext:()=>cStep(1),cBack:()=>cStep(-1),
 cSet:v=>{const [k,x]=v.split('|');cSet(k,x)},
 cRand:()=>{NEW.look=randLook();NEW.fname=NEW.fname||pick(['Deniz','Ece','Kaan','Mert','Selin','Arda','Elif','Can']);sfx('coin');renderCreate()},
 cName:()=>{NEW.cname=pick(NAMEIDEA)+' '+pick(['AI','Labs','Zekâ','Yapay Zekâ','Teknoloji']);renderCreate()},
 cGo:()=>launch(),
 again:()=>{hideScreen();ls(KEY,null);S=null;startCreate()},
 copyEnd:()=>{const t=$('#endTxt');if(!t)return;const txt=t.textContent;const ok=()=>toast('Kopyalandı.');if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(ok,()=>{});else ok()},
 home:()=>{hideScreen();showTitle()}
};
G.ACT=ACT;

/* ---------- yatırımcı sunumu ---------- */
function pitch(id){
 const s=S,r=byId(ROUNDS,id);if(!r||!pitchOk(s,r)||s.w-s.pitchW<8)return;
 stopTime();s.pitchW=s.w;
 if(Math.random()<pitchChance(s,r)){
  modal(`<div class="pitch">${P(r.who,s,'grin')}<h2>${esc(r.n)}: teklif geldi!</h2><p>${esc(nm(r.who))}: "${esc(pick(['Bu ekibe inanıyorum. Ekibe değil aslında, grafiğe. Ama grafik de ekibin.','Değerlemeyi konuşmayalım, hissini konuşalım. His iyi.','Benim tek şartım var: her sunumda "insanlık" kelimesi geçsin.']))}"</p>
  <div class="kv"><div><span>Para</span><b>${money(r.cash)}</b></div><div><span>Verdiğin pay</span><b>%${Math.round(r.eq*100)}</b></div></div><p class="mut">Payın %${Math.round(s.own*100)} → %${Math.round(s.own*(1-r.eq)*100)}</p>
  <div class="mrow">${btn('close',null,'Reddet','ghost')}${btn('pAcc',r.id,'Kabul et','pri')}</div></div>`);
 }else{
  sfx('no');modal(`<div class="pitch">${P(r.who,s,'n')}<h2>Olmadı</h2><p>${esc(nm(r.who))}: "${esc(pick(['Çok ilginç. Bizim tezimize uymuyor. Tezimiz geçen hafta değişti.','Biraz daha büyüyün, sonra konuşalım. Ama çok büyümeyin, o zaman pahalı olursunuz.','Rakibiniz ClosedAI. Ben ClosedAI\'ye yatırım yaptım. Anlarsınız.']))}"</p><p class="mut">8 hafta sonra tekrar deneyebilirsin. Bilinirlik ve iyi ürünler şansını artırır.</p>${btn('close',null,'Tamam','pri wide')}</div>`);
 }
 render();
}

/* ---------- menü, yardım, mağaza ---------- */
function showMenu(){
 modal(`<h2>Menü</h2>
 <div class="mn">${btn('mus',null,'Müzik: '+(CFG.mus?'açık':'kapalı'),'ghost')}${btn('sfxT',null,'Efektler: '+(CFG.sfx?'açık':'kapalı'),'ghost')}${btn('spd',null,'Oyun hızı: '+(CFG.speed===2?'hızlı':CFG.speed===.5?'yavaş':'normal'),'ghost')}${S?btn('guideOn',null,'Kaan Hoca bana yol göstersin','ghost'):''}${btn('help',null,'Nasıl oynanır','ghost')}${btn('shop',null,'Mağaza','ghost')}${btn('toTitle',null,'Kaydet ve ana menüye dön','ghost')}${btn('newConfirm',null,'Yeni oyun','ghost')}</div>
 <p class="mut">Oyun her ay sonunda bu cihaza kaydedilir.</p>${btn('close',null,'Kapat','pri wide')}`);
}
function showHelp(){
 modal(`<h2>Nasıl oynanır</h2><div class="help">
 <p><b>Amaç:</b> babanın garajında tek başına başla, bir yapay zekâ şirketi büyüt. Rakiplerin ClosedAI, Gugıl ve Y-Zekâ.</p>
 <p><b>Zaman akar:</b> alttaki ▶ düğmesine dokun. Haftalar akar, önemli bir şey olunca oyun kendi durur.</p>
 <p><b>Model eğit:</b> veri hazırlığı, eğitim, test. Büyük model için çok GPU gerekir.</p>
 <p><b>Ürün yap:</b> modelin üstüne avukatlar, yazılımcılar ya da öğrenciler için ürün yap. Yayın senin onayınla olur, sonra eleştirmenler puan verir.</p>
 <p><b>Sunucu:</b> kullanıcı arttıkça sunucu gerekir. Yetmezse kullanıcılar gider. GPU kargo ile gelir, bulut hemen gelir ama pahalıdır.</p>
 <p><b>Para:</b> her ay maaş, kira, sunucu parası çıkar. Para biterse yan iş al, kredi çek ya da yatırımcıya git.</p>
 <p><b>Kaan Hoca:</b> Ofis sekmesinin en üstünde ne yapman gerektiğini söyler. "Göster" düğmesi parmakla gösterir.</p>
 <p class="mut">Bu bir hiciv. Karakterler ve şirketler parodidir.</p></div>${btn(S?'menu':'close',null,'Geri','pri wide')}`);
}
function showShop(){
 modal(`<h2>Mağaza</h2><p class="tag warn">Yer tutucu: gerçek ödeme yok. Mağaza sürümünde bu düğmeler uygulama içi satın almaya bağlanacak.</p>
 ${row(ICON('noads'),'Reklamsız paket','Mağaza sürümünde geçiş reklamlarını kaldırır.',btn('iap','noads','Deneme aç','sm ghost',CFG.noAds))}
 ${btn(S?'menu':'close',null,'Geri','pri wide')}`);
}

/* ---------- başlık ve kurulum ---------- */
function showScreen(h,cls){const e=$('#screen');e.className=cls||'';e.innerHTML=h;e.hidden=false;e.scrollTop=0}
function hideScreen(){$('#screen').hidden=true}
function showTitle(){
 stopTime();setAct(0);const g=loadGame();
 showScreen(`<div class="ttl"><div class="tsc">${scene(0,'AGI\'YE AZ KALDI',{sy:'l_brain',c1:'#ff5a3c'})}</div>
 <h1>AGI'ye<br>Az Kaldı</h1><p class="sub">Babanın garajında, tek bir ekran kartıyla bir yapay zekâ şirketi kur. Model eğit, ürün çıkar, Ultman'ı geç.</p>
 <div class="tb">${g?btn('tContinue',null,`Devam et<small>${esc(g.co.name)} · ${dateStr(g.w)}</small>`,'pri wide'):''}${btn('tNew',null,'Yeni şirket kur',g?'wide':'pri wide')}${btn('help',null,'Nasıl oynanır','ghost wide')}</div>
 <p class="mut ft">Hiciv. Tüm karakterler parodidir. v0.7</p></div>`,'title');
}
let NEW=null;
const LOOK_BG={f1:'#ffd36e',f2:'#bcd2ff',f3:'#c9f2d6',f4:'#ffd0dc',f5:'#e3d7ff',f6:'#ffe0b8'};
function randLook(){const p=pick(LOOKS)[0];return {p,t:Math.floor(Math.random()*6),bg:LOOK_BG[p]}}
function startCreate(){NEW={step:0,fname:'',look:{p:'f1',t:0,bg:LOOK_BG.f1},cname:'',logo:{sy:'l_brain',c1:LOGO_C[0]}};setAct(0);renderCreate()}
const STEPS=['Sen','Şirketin'];
function cSet(k,x){const N=NEW;if(k==='look.p'){N.look.p=x;N.look.bg=LOOK_BG[x]}else if(k==='look.t')N.look.t=+x;else if(k.startsWith('logo.'))N.logo[k.split('.')[1]]=x;else N[k]=x;sfx('tap');renderCreate(true)}
function renderCreate(keep){
 const N=NEW,st=N.step;let h='';
 if(st===0){h=`<div class="av">${avatar(N.look,{mood:'grin'})}</div>
  <label class="fl">Adın<input data-in="fname" maxlength="18" value="${esc(N.fname)}" placeholder="Örneğin Deniz" autocomplete="off"></label>
  <div class="grid3">${LOOKS.map(l=>`<button class="tile ${N.look.p===l[0]?'on':''}" data-a="cSet" data-v="look.p|${l[0]}" aria-label="${esc(l[1])}">${im(l[0]+'_'+N.look.t,'e3')}</button>`).join('')}</div>
  <div class="tones">${[0,1,2,3,4,5].map(t=>`<button class="tone ${N.look.t===t?'on':''}" data-a="cSet" data-v="look.t|${t}" aria-label="Görünüm ${t+1}">${im(N.look.p+'_'+t,'e3')}</button>`).join('')}</div>
  ${btn('cRand',null,'Zar at','ghost wide')}`}
 if(st===1){h=`<div class="lgp">${logo(N.logo)}<div><b>${esc(N.cname||'Şirket adı')}</b><small>Babanın garajı, İstanbul</small></div></div>
  <label class="fl">Şirket adı<input data-in="cname" maxlength="20" value="${esc(N.cname)}" placeholder="Örneğin Kıvılcım AI" autocomplete="off"></label>${btn('cName',null,'İsim öner','ghost sm')}
  <h4>Logo</h4><div class="grid4">${LOGO_SY.map(l=>`<button class="tile sm ${N.logo.sy===l[0]?'on':''}" data-a="cSet" data-v="logo.sy|${l[0]}" aria-label="${esc(l[1])}"><span class="lgo" style="--lc:${N.logo.c1}">${im(l[0],'e3')}</span></button>`).join('')}</div>
  <div class="sw">${LOGO_C.map(x=>`<button class="dot ${N.logo.c1===x?'on':''}" style="background:${x}" data-a="cSet" data-v="logo.c1|${x}" aria-label="renk"></button>`).join('')}</div>
  <p class="mut">Tek başına başlıyorsun. Kasada 6 bin $, garajda bir oyuncu bilgisayarı var.</p>
  ${btn('cGo',null,'Şirketi kur','pri wide big',!N.cname.trim())}`}
 const top=`<div class="cst"><span>${st+1}/${STEPS.length}</span><b>${STEPS[st]}</b><div class="pr">${STEPS.map((_,i)=>`<i class="${i<=st?'on':''}"></i>`).join('')}</div></div>`;
 const nav=`<div class="cnav">${btn('cBack',null,'Geri','ghost',st===0)}${st<1?btn('cNext',null,'İleri','pri',!cValid()):''}</div>`;
 const sc=keep?$('#screen').scrollTop:0;
 showScreen(top+`<div class="cb">${h}</div>`+nav,'create');$('#screen').scrollTop=sc;
}
function cValid(){const N=NEW;if(N.step===0)return N.fname.trim().length>0;return N.cname.trim().length>0}
function cStep(d){if(d>0&&!cValid())return;NEW.step=clamp(NEW.step+d,0,1);sfx('page');renderCreate()}
function launch(){
 const N=NEW;if(!N.cname.trim())return;
 S=newGame({fname:N.fname.trim(),look:N.look,cname:N.cname.trim(),logo:N.logo});
 G.S=S;hideScreen();TAB='ofis';setAct(1);render();sfx('win');
 BUSY=true;showEvent('intro',()=>{BUSY=false;save();render();setTimeout(pointAdvice,200)});
}

/* ---------- sonlar ---------- */
const ENDS={
 iflas:{t:'İflas',st:0,mood:'sad',x:s=>`${s.co.name} ${dateStr(s.w)} ayında kapandı. Üç ay boyunca maaş ödenemedi. GPU'lar kilo fiyatına satıldı. LinkedIn'e "başarısızlıktan çok şey öğrendim" yazdın. 4.000 beğeni.`},
 satildi:{t:'Satıldın',st:3,mood:'n',x:s=>`${s.co.name}, ${money(s.flags.salePrice||0)} karşılığında satıldı. Payın: ${money((s.flags.salePrice||0)*s.own)}. Yeni unvanın "YZ Vizyonu Kıdemli Başkan Yardımcısı". Unvan uzun, masa küçük.`},
 gercek:{t:'Gerçek bir şirket',st:5,mood:'grin',x:s=>`Sekiz yıl geçti. Çılgınlık geldi, geçti. ${s.co.name} hâlâ ayakta ve kârda. Yatırımcılar "sıkıcı ama sağlam" diyor. Bu sektörde en büyük iltifat. Hala dolma getirdi.`},
 zombi:{t:'Zombi şirket',st:2,mood:'n',x:s=>`Sekiz yıl geçti. ${s.co.name} yaşıyor. Teknik olarak. Her ay zarar ediyor, her çeyrek "yeni bir strateji" açıklıyor.`},
 agi:{t:'AGI (galiba)',st:5,mood:'grin',x:s=>`${s.co.name} genel zekâya ulaştığını ilan etti. Model her soruya mükemmel cevap veriyor ve her cevabın sonunda biraz daha GPU istiyor. Jen Hong'un ceketi artık altın. Ultman küçük harflerle "tebrikler" yazdı.`}
};
function showEnding(){
 const s=S,E=ENDS[s.ended]||ENDS.zombi;stopTime();
 ls(KEY,null);setAct(E.st>=3?2:5);
 sfx(E.st>=3?'win':'lose');if(E.st>=4)setTimeout(()=>confetti(100),300);
 const stars=[...Array(5)].map((_,i)=>`<i class="${i<E.st?'on':''}">★</i>`).join('');
 const best=Math.max(0,...s.models.map(m=>m.q));
 const txt=`${s.co.name} · ${E.t}\n${dateStr(s.w)} · ${Math.floor(s.w/4)} ay\nEn iyi model: ${best||'yok'} puan\nEn iyi ürün: ${sc1(bestScore(s))}\nKullanıcı: ${num(users(s))}\nAGI'ye Az Kaldı`;
 showScreen(`<div class="end"><div class="pp big">${avatar(s.f.look,{mood:E.mood,logo:s.co.logo})}</div><span class="tag">${dateStr(s.w)} · ${Math.floor(s.w/4)}. ay</span><h1>${esc(E.t)}</h1><div class="stars">${stars}</div><p>${esc(E.x(s))}</p>
 <div class="kv"><div><span>En iyi model</span><b>${best||'yok'}</b></div><div><span>En iyi ürün</span><b>${sc1(bestScore(s))}</b></div><div><span>Kullanıcı</span><b>${num(users(s))}</b></div><div><span>Ekip</span><b>${s.staff.length+1}</b></div></div>
 <pre id="endTxt">${esc(txt)}</pre><div class="mrow">${btn('copyEnd',null,'Sonucu kopyala','ghost')}${btn('again',null,'Yeniden kur','pri')}</div>${btn('home',null,'Ana menü','ghost wide')}</div>`,'ending');
}

/* ---------- başlat ---------- */
function boot(){
 loadCfg();
 document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;initAudio();const f=ACT[b.dataset.a];if(f){e.preventDefault();f(b.dataset.v,b)}});
 document.addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.in;if(!k)return;
  if(k==='pname'&&RP){RP.name=e.target.value;return}
  if(NEW&&['fname','cname'].includes(k)){NEW[k]=e.target.value;const nx=document.querySelector('.cnav [data-a="cNext"]');if(nx)nx.disabled=!cValid();if(k==='cname'){const p=document.querySelector('.lgp b');if(p)p.textContent=NEW.cname||'Şirket adı';const g=document.querySelector('[data-a="cGo"]');if(g)g.disabled=!cValid()}}});
 $('#dlg').addEventListener('click',e=>{if(e.target===$('#dlg')||e.target.closest('.db')&&!e.target.closest('button')&&DQ&&DQ.phase==='lines')dNext()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&S&&S.run){stopTime();save()}});
 showTitle();
}
document.addEventListener('DOMContentLoaded',boot);
