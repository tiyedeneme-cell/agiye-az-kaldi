/* AGI'ye Az Kaldı v0.10 — akış: akan zaman, olaylar, proje kurma, yayın ve eleştiriler, kutlamalar */
'use strict';

/* ---------- modallar ---------- */
/* keep: aynı modalı yeniden çizerken kaydırma yerini koru (odak seçerken yukarı zıplamasın) */
function modal(html,cls,keep){const m=$('#modal'),mb=m.querySelector('.mb');const y=keep&&!m.hidden?mb.scrollTop:0;m.className=cls||'';mb.innerHTML=html;m.hidden=false;mb.scrollTop=y;if(!keep)sfx('page')}
function closeModal(){$('#modal').hidden=true;const n=MNEXT;MNEXT=null;if(n)n()}
let MNEXT=null;
function modalThen(html,cls,next){modal(html,cls);MNEXT=next}

/* ---------- diyalog motoru ---------- */
let DQ=null;
function resolveWho(w,s){return w==='cof'?cofW(s):w}
function showEvent(id,done){
 const s=S,e=EV[id];if(!e){done();return}
 s.seen[id]=s.w;s.curEv=id;if(e.pre)e.pre(s);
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
  box.innerHTML=`<div class="dh"><span>${esc(d.e.t)}</span><em>${d.i+1}/${d.lines.length}</em></div>`+cutStage(d,s,w==='nar'?'nar':v,lineMood(txt,v))+(w==='nar'?`<div class="cbx nar"><p id="dt"></p></div>`:`<div class="cbx ${d.cast&&d.cast[1]===v?'rt':''}" style="--cc:${PORT_BG[v]||'#ffc23c'}"><b>${esc(nm(v))}<small>${esc(rl(v))}</small></b><p id="dt"></p></div>`)+`<button class="b pri wide" data-a="dnext">Devam</button>`;
  $('#dlg').classList.add('cut');typeInto($('#dt'),txt,w);return;
 }
 if(d.phase==='choice'){
  const e=d.e,w=resolveWho(e.who||'nar',s);const txt=e.txt?(typeof e.txt==='function'?e.txt(s):e.txt):'';
  const chs=(e.ch||[{t:'Devam',fx:()=>''}]).filter(c=>{try{return !c.req||c.req(s)}catch(x){return false}});d.chs=chs;
  if(chs.length===1&&!txt&&d.lines.length){box.innerHTML=box.innerHTML.replace(/<button class="b pri wide" data-a="dnext">Devam<\/button>/,'')+`<button class="b pri wide" data-a="dch" data-v="0">${esc(chs[0].t)}</button>`;return}
  const v=dispWho(w);$('#dlg').classList.add('cut');
  box.innerHTML=`<div class="dh"><span>${esc(e.t)}</span></div>`+cutStage(d,s,txt?(w==='nar'?'nar':v):'sen',txt?lineMood(txt,v):'n')+(txt?(w==='nar'?`<div class="cbx nar"><p>${esc(txt)}</p></div>`:`<div class="cbx ${d.cast&&d.cast[1]===v?'rt':''}" style="--cc:${PORT_BG[v]||'#ffc23c'}"><b>${esc(nm(v))}<small>${esc(rl(v))}</small></b><p>${esc(txt)}</p></div>`):'')+
  `<div class="chs">${chs.map((c,i)=>{const dd=typeof c.d==='function'?c.d(s):c.d;let lk=null;try{lk=c.lock?c.lock(s):null}catch(x){}return lk?`<button class="ch lk" disabled><b>🔒 ${esc(c.t)}</b><small>${esc(lk)}</small></button>`:`<button class="ch" data-a="dch" data-v="${i}"><b>${esc(c.t)}</b>${dd?`<small>${esc(dd)}</small>`:''}</button>`}).join('')}</div>`;
  return;
 }
 if(d.phase==='result'){
  box.innerHTML=`<div class="dh"><span>${esc(d.e.t)}</span></div>${d.key?cutStage(d,s,'sen',d.zar?'n':/kaybett|ödedin|düştü|gitti|-\d/.test(d.res)||(d.m0&&s.m4&&['aile','itb','inc'].reduce((t,k)=>t+Math.round(s.m4[k])-(d.m0[k]||0),0)<0)?'sad':'grin'):''}<div class="cbx nar"><p>${esc(d.res)}</p></div><button class="b pri wide" data-a="dnext">Tamam</button>`;
 }
}
function doChoice(i){
 const d=DQ,s=S;if(!d||d.phase!=='choice'||!d.chs)return;const c=d.chs[i];if(!c||(c.lock&&c.lock(s)))return;d.phase='busy';let r='';
 try{r=c.fx(s)||''}catch(x){console.error(x);r=''}
 s.curEv=null;
 sfx('tap');
 if(r&&!s.ended){d.phase='result';d.res=r;stepDlg()}else finishEvent();
}
function finishEvent(){const d=DQ;DQ=null;if(S)S.curEv=null;$('#dlg').hidden=true;$('#dlg').classList.remove('cut');d.done()}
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
function startTime(){if(!S||S.ended)return;if(readyP(S)){toast('Önce bekleyen projeye yayın onayı ver.');ACT.relOpen();return}S.run=true;renderPlay();clearInterval(TIMER);TIMER=setInterval(loop,Math.round(700/(CFG.speed||1)));sfx('tap')}
function stopTime(){if(S)S.run=false;clearInterval(TIMER);TIMER=null;if(S)renderPlay()}
G.startTime=startTime;G.stopTime=stopTime;
function loop(){if(!S||!S.run){stopTime();return}if(blocked())return;stepWeek()}
function stepWeek(){
 const s=S,R=weekTick(s);
 if(R.mon){sfx('month');if(R.rep)repBanner(R.rep)}
 if(R.notes.length&&!(R.mon&&R.rep)){toast(R.notes[R.notes.length-1]+(R.notes.length>1?` (+${R.notes.length-1} kayıt, ay raporunda)`:''),'good');if(R.stop.includes('teslimat'))sfx('cash');else sfx('coin')}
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
   else if(R.stop.includes('olay')||R.stop.includes('tesvik')||R.stop.includes('gig')||R.stop.includes('teslimat')||R.stop.includes('arastirma'))pointAdvice(true)});
  return;
 }
 render();save();
}
G.stepWeek=stepWeek;
function pointAdvice(soft){if(!S||CFG.kaanMute)return;const a=advice(S);if(a&&a.sel&&(!soft||S.tut))point(a.tab,a.sel,a.t)}

/* ---------- ay raporu: dokunuşu engellemeyen şerit ---------- */
let RBT=null;
function repBanner(r){
 let e=$('#repb');if(!e){e=document.createElement('div');e.id='repb';document.body.appendChild(e)}
 e.innerHTML=`<div><b>📊 ${esc(monName(r.m))} raporu</b><span>Gelir <i class="pos">${money(r.rev)}</i> · Gider <i class="neg">${money(r.cost)}</i> · Net <i class="${r.net>=0?'pos':'neg'}">${sgn(r.net)}</i></span></div><button class="b sm" data-a="repOpen" data-v="0">Ayrıntı</button><button class="x" data-a="repX" aria-label="Kapat">✕</button>`;
 e.className='on';clearTimeout(RBT);RBT=setTimeout(()=>{e.className=''},6500);
}
function repModal(i){const s=S,r=s.reps[+i||0];if(!r)return;$('#repb')&&($('#repb').className='');modal(`<h2>📊 ${esc(monName(r.m))} raporu</h2>${repHTML(s,r)}<div class="mrow">${btn('repOpen',(+i||0)+1,'‹ Önceki ay','ghost',!s.reps[(+i||0)+1])}${btn('close',null,'Kapat','pri')}</div>`,'pm')}

/* ---------- araştırma ağacı: sekmeler, önce seç sonra başlat ---------- */
let RTAB=null,RSEL=null;
function resWk(s,n){const pts=Math.max(.1,out(s).R*.6);const have=s.res.cur===n.id?s.res.acc:Math.min(n.c,s.res.bank+(s.res.cur?s.res.acc:0));return Math.max(1,Math.ceil((n.c-have)/pts))}
function resModal(){
 const s=S,r=s.res,cur=r.cur&&rNode(r.cur);
 if(!RTAB)RTAB=cur?cur.b:(RTREE.find(n=>rAvail(s,n))||RTREE[0]).b;
 const tabs=`<div class="seg s4 rtab">${Object.keys(RBRANCH).map(b=>{const nAv=RTREE.filter(n=>n.b===b&&rAvail(s,n)).length;return `<button class="${RTAB===b?'on':''}" data-a="resTab" data-v="${b}">${RBRANCH[b].ic}<small>${RBRANCH[b].n}${nAv?' •':''}</small></button>`}).join('')}</div>`;
 const L=RTREE.filter(n=>n.b===RTAB).map(n=>{
  const done=r.done[n.id]!=null,av=rAvail(s,n),vis=rVisible(s,n),on=r.cur===n.id,sel=RSEL===n.id;
  if(!vis)return `<div class="rn lk"><b>❓ ???</b></div>`;
  let h=`<button class="rn ${done?'ok':on?'on':''} ${sel?'sel':''}" data-a="resSel" data-v="${n.id}"><b>${done?'✅':on?'🔬':av?'○':'🔒'} ${esc(n.n)}</b><em>${done?'':on?`${Math.round(r.acc)}/${n.c}`:'~'+resWk(s,n)+' hf'}</em></button>`;
  if(sel)h+=`<div class="rdet"><p>${esc(n.d)}</p>${done?'':on?bar(r.acc,n.c,'var(--bl)','lg'):av?btn('resGo',n.id,cur?'Buna geç':'Araştır','pri wide'):`<p class="mut">Önce: ${n.req.map(x=>esc(rNode(x).n)).join(' + ')}</p>`}</div>`;
  return h}).join('');
 modal(`<h2>🔬 Araştırma</h2>${cur?`<div class="rcur"><b>${esc(cur.n)}</b>${bar(r.acc,cur.c,'var(--bl)','lg')}<small>~${resWk(s,cur)} hafta</small></div>`:''}${tabs}<div class="rlist">${L}</div>${btn('close',null,'Kapat','ghost wide')}`,'pm',RES_KEEP);RES_KEEP=false;
}
let RES_KEEP=false;

/* ---------- yeni model ---------- */
let NM=null;
function modelModal(keep){
 const s=S;if(!NM)NM={size:MSIZE.filter(z=>canModel(s,z)).slice(-1)[0].id,data:'wiki'};
 const tot=totalTF(s);
 const Z=byId(MSIZE,NM.size);
 const wk=Z.dw+Math.ceil(workOf(s,Z)/Math.max(.01,tot*s.share))+testWk(s,{kind:'model',size:Z.id});
 const cost=NM.data==='lic'?Z.lic:0;
 const nOk=MSIZE.filter(z=>canModel(s,z)).length,nxt=MSIZE[nOk];
 modal(`<h2>🧠 Model eğit</h2>
 <div class="kaan">${P('kaan',s,'grin')}<p>${s.models.length?'Daha büyük model daha akıllıdır ama daha çok güç ister. Eğitimi bilgisayar yapar, bu sırada ekip ürün geliştirebilir.':'Eğitim üç aşamadır: <b>veri hazırlığı</b>, <b>eğitim</b> (bilgisayar veriyi okuyup öğrenir) ve <b>test</b>. Senin tek ekran kartın var, o yüzden sadece "Minik" model açık. Bu ilk model kötü olacak. Herkesinki öyle.'}</p></div>
 <h4>Boyut <small>sende ${num(tot)} TF güç var</small></h4>
 ${MSIZE.slice(0,nOk).map(z=>`<button class="pick ${NM.size===z.id?'on':''}" data-a="nmSet" data-v="size|${z.id}"><b>${esc(z.n)} <em>${esc(z.par)}</em></b><small>En fazla ${z.cap} puan</small></button>`).join('')}
 ${nxt?`<button class="pick" disabled><b>❓ Daha büyük bir model</b><small>🔒 En az ${num(nxt.minTF)} TF güç gerekir. Sunucu sekmesinden GPU al.</small></button>`:''}
 <h4>Veri</h4>
 <div class="opts">${DATA.map(x=>`<button class="opt ${NM.data===x.id?'on':''}" data-a="nmSet" data-v="data|${x.id}"><b>${esc(x.n)}${x.id==='lic'?` · ${money(Z.lic)}`:''}</b><small>${esc(x.d)}</small></button>`).join('')}</div>
 ${s.shady.bench?'<p class="tag warn">🤫 Bu modele test kopyası uygulanacak.</p>':''}
 <div class="kv"><div><span>Tahmini süre</span><b>~${wk} hafta</b></div><div><span>Maliyet</span><b>${money(cost)}</b></div></div>
 <div class="mrow">${btn('close',null,'Vazgeç','ghost')}${btn('nmGo',null,'Eğitime başla','pri',s.cash<cost)}</div>`,'pm',keep);
}
/* ---------- yeni ürün ---------- */
let NP=null;
const STARS=v=>v==null?'':v===0?'✕':'★'.repeat(v);
function prodModal(keep){
 const s=S;
 const open=PTYPES.filter(t=>!ptLock(s,t));
 if(!NP)NP={type:(open[0]||PTYPES[0]).id,size:'s',f1:null,f2:null};
 const T=byId(PTYPES,NP.type),kn=s.know[NP.type]||{};
 const first=!s.prods.some(p=>p.type!=='api');
 const types=PTYPES.map(t=>{const lk=ptLock(s,t);
  if(!lk)return `<button class="pick ${NP.type===t.id?'on':''}" data-a="npSet" data-v="type|${t.id}"><b>${t.ic} ${esc(t.n)}${trendMul(s,t.id)>1?' <em>📈 trend</em>':''}</b><small>${esc(t.d)}</small>${NP.type===t.id?`<em>Hedef: ${t.seg.map(g=>{const x=byId(SEGS,g);return x.ic+' '+x.n}).join(', ')}</em>`:''}</button>`;
  if(lk.startsWith('res:')){const n=rNode(lk.slice(4));if(!rVisible(s,n))return `<button class="pick" disabled><b>❓ Gizli ürün</b><small>Araştırma ilerledikçe ortaya çıkacak.</small></button>`;return `<button class="pick" disabled><b>${t.ic} ${esc(t.n)}</b><small>🔒 Araştırma gerekir: ${esc(n.n)}</small></button>`}
  if(lk==='comm')return `<button class="pick" disabled><b>❓ Gizli ürün</b><small>Kitlesi henüz ortaya çıkmadı.</small></button>`;
  return `<button class="pick" disabled><b>${t.ic} ${esc(t.n)}</b><small>🔒 Model puanın en az ${t.minQ} olmalı (şu an ${s.model.q}).</small></button>`}).join('');
 const Z=byId(PSIZE,NP.size),need=prodNeed(s,Z),wk=Math.ceil(need/prodRate(s))+testWk(s,{kind:'prod'});
 const f2o=f2Open(s),nLock=Object.keys(FOCI).length-focList(s).length;
 const fbtn=focList(s).map(f=>{const k=NP.f1===f?1:NP.f2===f?2:0;return `<button class="fo ${k?'on':''}" data-a="npFoc" data-v="${f}">${k?`<u>${k===1?'Ana':'Yan'}</u>`:''}<i>${FOC_IC[f]}</i><b>${esc(FOCI[f].n)}</b><small>${STARS(kn[f])}</small></button>`}).join('')+(nLock?`<div class="fo lk"><i>🔒</i><b>+${nLock}</b><small>ilerledikçe</small></div>`:'');
 modal(`<h2>📦 Ürün geliştir</h2>
 ${first?`<div class="kaan">${P('kaan',s,'grin')}<p>Ne yapacağını seç, sonra neye odaklanacağını. Doğru odak, mutlu kullanıcı.</p></div>`:''}
 <h4>Ne yapalım?</h4>${types}
 <h4>Büyüklük</h4>
 <div class="opts">${PSIZE.map(z=>`<button class="opt ${NP.size===z.id?'on':''}" data-a="npSet" data-v="size|${z.id}" ${s.staff.length>=z.minStaff?'':'disabled'}><b>${esc(z.n)}</b><small>${s.staff.length>=z.minStaff?'':`🔒 ${z.minStaff} çalışan`}</small></button>`).join('')}</div>
 <h4>Odak <small>${f2o?'1. dokunuş ana, 2. dokunuş yan odak':'bir tane seç'}</small></h4><div class="fos">${fbtn}</div>
 <p class="eta">⏱️ ~${wk} hafta</p>
 <div class="mrow">${btn('close',null,'Vazgeç','ghost')}${btn('npGo',null,'Geliştirmeye başla','pri',!NP.f1||(f2o&&!NP.f2))}</div>`,'pm',keep);
}
function updModal(){
 const s=S,L=s.prods.filter(p=>p.type!=='api');
 modal(`<h2>🔧 Hangi ürünü güncelleyelim?</h2><p class="mut">Ürün yeni modele (${esc(s.model.n)}) taşınır, eskiyen ürün kullanıcı kazanır. İşi ekip yapar.</p>${L.map(p=>`<button class="pick" data-a="upGo" data-v="${p.id}"><b>${esc(p.n)}</b><small>Puan ${sc1(p.score)} · ${num(p.users)} kullanıcı · model v${p.mv}${p.mv===s.model.v?' (zaten en yeni modelde)':''}</small></button>`).join('')}${btn('close',null,'Vazgeç','ghost wide')}`,'pm');
}

/* ---------- yayın onayı ve eleştiriler ---------- */
let RP=null;
function relModal(keep){
 const s=S,p=RP&&RP.p&&RP.p.phase==='hazir'?RP.p:readyP(s);if(!p)return;
 if(!RP||RP.p!==p)RP={p,price:p.kind==='prod'&&p.type==='hukuk'?'paid':'frem',name:''};
 const isP=p.kind==='prod';
 const bg=p.lastBugs!=null?`önceki ${pct(p.lastBugs,1)} → şimdi <b>${pct(p.bugs,1)}</b>`:`<b>${pct(p.bugs,1)}</b>`;
 modal(`<h2>Yayın onayı</h2><h3>${esc(projName(s,p))}</h3>
 <p class="mut">${p.kind==='model'?'Model yayınlanınca API olarak satışa çıkar ve herkes dener. Eleştirmenler puan verecek.':'Ürün yayınlanınca topluluklar dener, eleştirmenler puan verir.'} Hazır değil diyorsan biraz daha test edebilirsin: hata her hafta azalır.</p>
 ${isP?`<label class="fl">Ürün adı<input data-in="pname" maxlength="24" value="${esc(RP.name)}" placeholder="${esc(s.co.name+' '+byId(PTYPES,p.type).n.split(' ')[0])}" autocomplete="off"></label>
 <h4>Fiyat</h4><div class="seg s3">${Object.keys(PRICE).map(k=>`<button class="${RP.price===k?'on':''}" data-a="rpSet" data-v="${k}">${esc(PRICE[k].n)}<small>${esc(PRICE[k].d)}</small></button>`).join('')}</div>`:''}
 <p class="mut">Kalan hata oranı: ${bg}</p>
 <div class="mrow">${btn('relTest',null,'2 hafta daha test','ghost')}${btn('relGo',null,'Yayınla!','pri')}</div>${btn('close',null,'Sonra karar ver','ghost sm wide')}`,'pm',keep);
}
function reviewScreen(rep,next){
 const s=S,avg=rep.score;
 const cards=rep.reviews.map((r,i)=>{const g=byId(SEGS,r.g)||HATERS;return `<div class="rvw" style="animation-delay:${.35+i*.55}s"><div class="rvh"><span>${g.ic}</span><b>${esc(r.who)}</b><i class="${r.sc>=7?'hi':r.sc<=4?'lo':''}">${r.sc}/10</i></div><p>"${esc(r.t)}"</p></div>`}).join('');
 const ys=(rep.ys||[]).map(y=>`<div class="yp"><div class="pp">${P(y.who,s)}</div><div><b>${esc(nm(y.who))}</b><p>${esc(y.t)}</p></div></div>`).join('');
 const tone=avg>=7?'hi':avg<4.5?'lo':'';
 modalThen(`<div class="rel"><span class="tag">${rep.kind==='model'?'Model yayınlandı':rep.kind==='upd'?'Güncelleme yayında':'Ürün yayınlandı'}</span><h2>${esc(rep.n)}</h2>
 ${rep.kind==='model'?`<p class="mut">Model puanı <b>${rep.q}</b>${rep.prevQ?` (önceki ${rep.prevQ})`:''} · En iyi rakip ${rep.topN?esc(rep.topN.model)+' ':''}${Math.round(rep.top)}<br>🔌 Model API olarak satışta: başka şirketler kullandıkça para kazanırsın.</p>`:''}
 ${rep.kind==='prod'?`<p class="lrn">🎓 ${FOC_IC[rep.f1]} ${esc(FOCI[rep.f1].n)} ${STARS(IMP[rep.type][rep.f1])||'✕'}${rep.f2?` · ${FOC_IC[rep.f2]} ${esc(FOCI[rep.f2].n)} ${STARS(IMP[rep.type][rep.f2])||'✕'}`:''}</p>`:''}
 ${rep.unl&&rep.unl.length||rep.f2new?`<p class="unl">🔓 ${[rep.f2new?'Yan odak':'',...(rep.unl||[]).map(f=>FOC_IC[f]+' '+FOCI[f].n)].filter(Boolean).join(' · ')} açıldı</p>`:''}
 <div class="rvs">${cards}</div>
 <div class="avg ${tone}" style="animation-delay:${.4+rep.reviews.length*.55}s"><span>Oyun puanı</span><b>${sc1(avg)}<i class="of"> / 10</i></b><small>${avg>=8?'Muhteşem!':avg>=7?'Çok iyi!':avg>=5.5?'Fena değil':avg>=4?'Zayıf':'Rezalet'}</small></div>
 ${rep.reviews.length?`<p class="mut ravg">Yorum ortalaması <b>${sc1(rep.reviews.reduce((t,r)=>t+r.sc,0)/rep.reviews.length)}</b> · Oyun puanı yorumlardan ayrı hesaplanır: model kalitesi ve rakipler de sayılır.</p>`:''}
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
 newModel:()=>{if(S.mp)return;NM=null;modelModal()},
 nmSet:v=>{const [k,x]=v.split('|');NM[k]=x;sfx('tap');modelModal(true)},
 nmGo:()=>{if(startModel(S,NM.size,NM.data)){closeModal();sfx('buy');toast('Model eğitimi başladı: önce veri hazırlığı.');render();if(S.tut)pointAdvice()}},
 newProd:()=>{if(S.pp||!S.model)return;NP=null;prodModal()},
 npSet:v=>{const [k,x]=v.split('|');NP[k]=x;sfx('tap');prodModal(true)},
 npFoc:f=>{if(NP.f1===f){NP.f1=NP.f2;NP.f2=null}else if(NP.f2===f)NP.f2=null;else if(!NP.f1)NP.f1=f;else if(f2Open(S))NP.f2=f;else NP.f1=f;sfx('tap');prodModal(true)},
 npGo:()=>{if(startProd(S,NP.type,NP.size,NP.f1,NP.f2)){closeModal();sfx('buy');toast('Geliştirme başladı.');render();if(S.tut)pointAdvice()}else{sfx('no');toast('Bu ürünü şu an başlatamazsın.')}},
 newUpd:()=>{if(S.pp)return;updModal()},
 upGo:v=>{if(startUpd(S,v)){closeModal();sfx('buy');render()}},
 relOpen:v=>{stopTime();const s=S;const p=v==='m'?s.mp:v==='p'?s.pp:readyP(s);RP=p&&p.phase==='hazir'?{p,price:p.kind==='prod'&&p.type==='hukuk'?'paid':'frem',name:''}:null;relModal()},
 rpSet:v=>{RP.price=v;sfx('tap');relModal(true)},
 relTest:()=>{const p=RP&&RP.p;if(!p)return;p.lastBugs=p.bugs;moreTest(S,p);closeModal();toast('2 hafta daha test. Hata azalacak.');render();startTime()},
 relGo:()=>{const s=S,p=RP&&RP.p;if(!p)return;const first=s.models.length===0&&p.kind==='model';const rep=release(s,p,RP.price,RP.name);if(!rep)return;RP=null;
  if(first){s.unl.sunucu=1;s.unl.dunya=1;s.unl.ekip=1}
  if(rep.kind==='prod'&&s.tut){s.tut=0}
  if(!G.HFT&&rep.kind==='model'&&rep.q>=95&&hasR(s,'m_self')&&!s.ended){s.flags.agiQ=1}
  $('#modal').hidden=true;save();
  reviewScreen(rep,()=>{render();if(first){BUSY=true;showEvent('flop',()=>{BUSY=false;render();save();pointAdvice()})}else if(s.flags.agiQ){s.ended='agi';showEnding()}else if(s.evQ.includes('agiIlan')){BUSY=true;runQueue(()=>{BUSY=false;save();render()})}else pointAdvice(true)})},
 hire:v=>{const r=hire(S,+v);if(r==='ok'){sfx('buy');confetti(20);toast('Hoş geldin! Ofiste yeni bir masa var.');if(S.seen.ilkIs==null){S.evQ.push('ilkIs');BUSY=true;runQueue(()=>{BUSY=false;render()})}}else{sfx('no');toast(r==='dolu'?'Ofis dolu. Önce taşın.':'Aday gitmiş.')}render()},
 fire:v=>{const p=S.staff.find(x=>x.id===+v);if(!p)return;modal(`<h2>${esc(p.n)} çıkarılsın mı?</h2><p>Ekip morali düşer. Maaşı (${money(p.sal)}/ay) artık ödenmez.</p><div class="mrow">${btn('close',null,'Vazgeç','ghost')}${btn('fireGo',p.id,'Çıkar','pri')}</div>`)},
 fireGo:v=>{fire(S,+v);closeModal();sfx('no');render()},
 move:()=>{if(moveOffice(S)){sfx('cash');confetti(60);toast('Taşındın: '+OFFICES[S.office].n);save()}render()},
 share:v=>{S.share=+v;sfx('tap');render()},
 buy:v=>{const [id,n]=v.split(':');if(buyHW(S,id,+n)){sfx('buy');toast(`🚚 ${n} × ${byId(HW,id).n} sipariş edildi. Kargo yolda.`);save()}else{sfx('no');toast('Para yetmiyor.')}render()},
 cloud:v=>{const s=S;if(v==='yet'){const n=Math.min(G.cloudNeed?cloudNeed(s):1,Math.floor(s.cash/CLOUD.p));if(n<=0){sfx('no');return}s.cloud+=n;toast(`☁️ ${n} bulut paketi kiralandı.`)}else if(+v>0){const n=Math.min(+v,Math.floor(s.cash/CLOUD.p));if(n<=0){sfx('no');return}s.cloud+=n}else s.cloud=Math.max(0,s.cloud+Math.min(-1,+v||-1));sfx('tap');render()},
 rentOut:()=>{S.rentOut=!S.rentOut;sfx('tap');render()},
 gig:v=>{if(startGig(S,v)){sfx('buy');toast('Yan iş başladı.');render();if(!S.run&&S.tut)pointAdvice()}},
 halaAsk:()=>{if(S.hala)return;S.hala=1;const z=halaAmt(S);S.cash+=z;sfx('cash');toast(`Hala ${money(z)} gönderdi. Bir de dolma.`);render()},
 tfApply:()=>{S.grants.tf={wait:8};sfx('sign');toast('TEKNOFON başvurusu yapıldı. 8 hafta sürer.');render()},
 loan:()=>{const c=loanCap(S);if(c<=0)return;S.loan+=c;S.cash+=c;sfx('coin');toast(money(c)+' kredi çekildi. Faiz aylık %3.');render()},
 repay:()=>{if(S.cash<S.loan)return;S.cash-=S.loan;S.loan=0;sfx('cash');render()},
 pitch:v=>pitch(v),
 dpop:()=>popToggle('d'),
 kaanMute:()=>{CFG.kaanMute=!CFG.kaanMute;saveCfg();if(CFG.kaanMute){unpoint();if(S)S.tut=0;toast('Kaan Hoca sustu. Menüden ya da Ofis\'ten konuşturabilirsin.')}else toast('Kaan Hoca geri döndü.');if($('#modal')&&!$('#modal').hidden&&$('#modal .mn'))showMenu();render()},
 repOpen:v=>repModal(v),
 repAll:()=>{REPALL=!REPALL;sfx('tap');render()},
 repX:()=>{const e=$('#repb');if(e)e.className=''},
 cal:()=>{const s=S,b=billInfo(s),n=netM(s);modal(`<h2>📅 Ödeme takvimi</h2><p class="mut">Gelir ve giderler haftalık birikir, ay sonunda hesap kesilir.</p>${calHTML(s)}<div class="card sub">${ln('Kasa',money(s.cash))}${ln('Aylık fark',`${n>=0?'+':'−'}${money(Math.abs(n))}`,n>=0?'pos':'neg')}${ln('Kasa ne kadar yeter',rwWeeks(s)>=99?'kârdasın':rwWeeks(s)+' hafta',rwWeeks(s)<6?'neg':'')}${ln(`Hesap kesimi (${b.k} hafta sonra)`,`+${money(b.rev)} / −${money(b.cost)}`)}${ln('Hesap kesiminden sonra kasa',money(b.after),b.after<0?'neg':'pos')}</div>${b.after<0?'<p class="tag warn">Bu gidişle bir sonraki hesap kesiminde kasa eksiye düşer. Yan iş al, gider kıs ya da kredi çek.</p>':''}<div class="mrow">${btn('close',null,'Kapat','ghost')}${btn('calPara',null,'Para sekmesi','pri')}</div>`)},
 calPara:()=>{closeModal();ACT.tab('para')},
 execHire:k=>{if(hireExec(S,k)){sfx('buy');confetti(25);toast(`${EXEC[k].k} atandı: ${S.exec[k].n}`);render()}else{sfx('no');toast('Bu koltuk henüz açılmadı.')}},
 execFire:k=>{fireExec(S,k);sfx('no');render()},
 hrPol:v=>{S.hrPol=v;sfx('tap');render()},
 resOpen:()=>{RSEL=null;RTAB=null;POP=null;popDraw();resModal()},
 resTab:v=>{RTAB=v;RSEL=null;sfx('tap');RES_KEEP=true;resModal()},
 resSel:v=>{RSEL=RSEL===v?null:v;sfx('tap');RES_KEEP=true;resModal()},
 resGo:v=>{if(setResearch(S,v)){sfx('buy');toast('Araştırma başladı: '+rNode(v).n);RES_KEEP=true;resModal();render()}},
 rpop:()=>popToggle('r'),
 inf:v=>{INF.has(v)?INF.delete(v):INF.add(v);sfx('tap');render()},
 pace:v=>{S.pace=+v;S.flags.paceU=1;sfx('tap');render()},
 hype:()=>{const s=S,g=buyHype(s);if(g){sfx('coin');toast(`Fenomenler paylaştı. Bilinirlik +${sc1(g)}. Umarım kimse sözleşmeyi görmez.`);render()}else{sfx('no');toast('Para yetmiyor.')}},
 veri:()=>{const s=S;if(s.shady.veri){s.shady.veri=0;toast('Veri satışı durduruldu.')}else{if(s.shady.veriBan>s.w)return;s.shady.veri=1;s.shady.cnt++;toast('Veri satışı açıldı. Her ay para gelir. Her ay risk de.')}sfx('tap');render()},
 bench:()=>{const s=S;s.shady.bench=s.shady.bench?0:1;if(s.shady.bench)s.shady.cnt++;toast(s.shady.bench?'Sıradaki model test sorularıyla eğitilecek.':'Vazgeçtin. İyi karar.');sfx('tap');render()},
 pAcc:v=>{const r=byId(ROUNDS,v);takeRound(S,r);closeModal();sfx('sign');confetti(80);setTimeout(()=>sfx('win'),300);toast(`${r.n}: ${money(r.cash)} hesabında!`);save();render()},
 /* menü */
 mus:()=>{CFG.mus=!CFG.mus;A.mus=CFG.mus;setVol();saveCfg();showMenu()},
 sfxT:()=>{CFG.sfx=!CFG.sfx;A.sfx=CFG.sfx;setVol();saveCfg();showMenu()},
 spd:()=>{CFG.speed=CFG.speed===1?2:CFG.speed===2?.5:1;saveCfg();showMenu()},
 help:()=>showHelp(),
 shop:()=>showShop(),
 guideOn:()=>{if(S){S.tut=1;CFG.kaanMute=false;saveCfg();closeModal();pointAdvice()}},
 toTitle:()=>{save();closeModal();showTitle()},
 newConfirm:()=>modal(`<h2>Yeni oyun?</h2><p>Bu şirket silinecek. Geri dönüşü yok.</p><div class="mrow">${btn('menu',null,'Vazgeç','ghost')}${btn('newGo',null,'Sil ve baştan kur','pri')}</div>`),
 newGo:()=>{ls(KEY,null);S=null;closeModal();startCreate()},
 iap:v=>{if(v==='noads'){CFG.noAds=true;saveCfg();toast('Reklamsız açıldı (deneme: ödeme yok).')}showShop()},
 tContinue:()=>{const g=loadGame();if(!g)return;S=g;G.S=S;S.run=false;hideScreen();setAct(1);TAB='ofis';
  if(S.curEv&&!S.evQ.includes(S.curEv)){S.evQ.unshift(S.curEv);S.seen[S.curEv]=undefined}S.curEv=null;render();
  if(S.evQ.length){BUSY=true;runQueue(()=>{BUSY=false;save();render()})}else setTimeout(()=>pointAdvice(true),400)},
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
 <div class="mn">${btn('mus',null,'Müzik: '+(CFG.mus?'açık':'kapalı'),'ghost')}${btn('sfxT',null,'Efektler: '+(CFG.sfx?'açık':'kapalı'),'ghost')}${btn('spd',null,'Oyun hızı: '+(CFG.speed===2?'hızlı':CFG.speed===.5?'yavaş':'normal'),'ghost')}${btn('kaanMute',null,'Kaan Hoca: '+(CFG.kaanMute?'susturuldu':'konuşuyor'),'ghost')}${S&&!CFG.kaanMute?btn('guideOn',null,'Kaan Hoca bana yol göstersin','ghost'):''}${btn('help',null,'Nasıl oynanır','ghost')}${btn('shop',null,'Mağaza','ghost')}${btn('toTitle',null,'Kaydet ve ana menüye dön','ghost')}${btn('newConfirm',null,'Yeni oyun','ghost')}</div>
 <p class="mut">Oyun her ay sonunda bu cihaza kaydedilir.</p>${btn('close',null,'Kapat','pri wide')}`);
}
function showHelp(){
 modal(`<h2>Nasıl oynanır</h2><div class="help">
 <p><b>Amaç:</b> babanın garajında tek başına başla, bir yapay zekâ şirketi büyüt. Rakiplerin ClosedAI, Gugıl ve Y-Zekâ.</p>
 <p><b>Zaman akar:</b> alttaki ▶ düğmesine dokun. Haftalar akar, önemli bir şey olunca oyun kendi durur.</p>
 <p><b>Model eğit:</b> veri hazırlığı, eğitim, test. Eğitimi bilgisayar yapar, büyük model için çok GPU gerekir. Yayınlanan model API olarak satılır.</p>
 <p><b>Ürün yap:</b> modelin üstüne ürün yap. Ürünü ekip yapar, bu yüzden model eğitilirken aynı anda ürün geliştirebilirsin. ${f2Open(S)?'İki odak seç':'Bir odak seç'}: hangisinin önemli olduğunu ürün çıkınca öğrenirsin.</p>
 <p><b>Araştırma:</b> araştırmacılar ağacı ilerletir. Yeni ürünler ve güçler açılır.</p>
 <p><b>Dünya:</b> rakipler 2022'den itibaren gerçek takvime benzer şekilde model çıkarır. Onların iyi modeli senin ürünlerinden kullanıcı çalar.</p>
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
 <p class="mut ft">Hiciv. Tüm karakterler parodidir. v0.12.2</p></div>`,'title');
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
const PATH_END={open:'Ağırlıkları açtın; dünyanın yarısı senin modelinin bir kopyasını çalıştırıyor.',closed:'Modelini kasada tuttun; API faturaların efsane oldu.',cons:'Herkes için yaptın; teyzen bile kullanıyor.',b2b:'Şirketlere sattın; kimse adını bilmiyor ama herkes faturanı ödüyor.',safe:'Güvenliği seçtin; skandalsız tek şirket olarak anıldın.',fast:'Hızı seçtin; her çeyrek bir ürün, her ay bir özür.'};
function endPath(s){const L=['a','b','c'].map(k=>s.path&&s.path[k]).filter(Boolean).map(k=>PATH_END[k]);return (L.length?' '+L.join(' '):'')+(s.shady&&s.shady.cnt?` Gölge işlere ${s.shady.cnt} kez el attın.`:'')}
function showEnding(){
 const s=S,E=ENDS[s.ended]||ENDS.zombi;stopTime();
 ls(KEY,null);setAct(E.st>=3?2:5);
 sfx(E.st>=3?'win':'lose');if(E.st>=4)setTimeout(()=>confetti(100),300);
 const stars=[...Array(5)].map((_,i)=>`<i class="${i<E.st?'on':''}">★</i>`).join('');
 const best=Math.max(0,...s.models.map(m=>m.q));
 const txt=`${s.co.name} · ${E.t}\n${dateStr(s.w)} · ${Math.floor(s.w/4)} ay\nEn iyi model: ${best||'yok'} puan\nEn iyi ürün: ${sc1(bestScore(s))}\nKullanıcı: ${num(users(s))}\nAGI'ye Az Kaldı`;
 showScreen(`<div class="end"><div class="pp big">${avatar(s.f.look,{mood:E.mood,logo:s.co.logo})}</div><span class="tag">${dateStr(s.w)} · ${Math.floor(s.w/4)}. ay</span><h1>${esc(E.t)}</h1><div class="stars">${stars}</div><p>${esc(E.x(s)+endPath(s))}</p>
 <div class="kv"><div><span>En iyi model</span><b>${best||'yok'}</b></div><div><span>En iyi ürün</span><b>${sc1(bestScore(s))}</b></div><div><span>Kullanıcı</span><b>${num(users(s))}</b></div><div><span>Ekip</span><b>${s.staff.length+1}</b></div></div>
 <pre id="endTxt">${esc(txt)}</pre><div class="mrow">${btn('copyEnd',null,'Sonucu kopyala','ghost')}${btn('again',null,'Yeniden kur','pri')}</div>${btn('home',null,'Ana menü','ghost wide')}</div>`,'ending');
}

/* ---------- başlat ---------- */
function boot(){
 loadCfg();
 /* v0.10: aynı düğmeye hızlı çift dokunuş işlemi iki kez yapmaz; her işlemden sonra oyun kaydedilir (yenileyince para ve borç kaybolmaz) */
let LASTA={k:'',t:0};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;initAudio();const f=ACT[b.dataset.a];if(!f)return;e.preventDefault();
 const k=b.dataset.a+'|'+(b.dataset.v||''),t=Date.now();if(LASTA.k===k&&t-LASTA.t<(G.TAPGUARD??450)&&!['dnext','close','inf','tab','nmSet','npSet','npFoc','cSet','rpSet','resTab','resSel','share','pace'].includes(b.dataset.a))return;LASTA={k,t};
 f(b.dataset.v,b);if(S&&!S.ended)save()});
addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&S)save()});addEventListener('pagehide',()=>{if(S)save()});
 document.addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.in;if(!k)return;
  if(k==='pname'&&RP){RP.name=e.target.value;return}
  if(NEW&&['fname','cname'].includes(k)){NEW[k]=e.target.value;const nx=document.querySelector('.cnav [data-a="cNext"]');if(nx)nx.disabled=!cValid();if(k==='cname'){const p=document.querySelector('.lgp b');if(p)p.textContent=NEW.cname||'Şirket adı';const g=document.querySelector('[data-a="cGo"]');if(g)g.disabled=!cValid()}}});
 $('#dlg').addEventListener('click',e=>{if(e.target===$('#dlg')||e.target.closest('.db')&&!e.target.closest('button')&&DQ&&DQ.phase==='lines')dNext()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&S&&S.run){stopTime();save()}});
 showTitle();
}
document.addEventListener('DOMContentLoaded',boot);
