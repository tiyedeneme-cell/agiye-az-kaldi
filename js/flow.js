/* AGI'ye Az Kaldı — akış: yaratma ekranı, eylemler, ay sonu, olaylar, sonlar, mağaza */
'use strict';

/* ---------- modallar ---------- */
function modal(html,cls){const m=$('#modal');m.className=cls||'';m.querySelector('.mb').innerHTML=html;m.hidden=false;m.querySelector('.mb').scrollTop=0;sfx('page')}
function closeModal(){$('#modal').hidden=true}

/* ---------- diyalog ve olay motoru ---------- */
let DQ=null;
function resolveWho(w,s){return w==='cof'?cofW(s):w}
function showEvent(id,done){
 const s=S,e=EV[id];if(!e){done();return}
 s.seen[id]=s.m;if(e.pre)e.pre(s);
 const lines=e.lines?e.lines(s):[];
 DQ={e,lines,i:0,done,phase:lines.length?'lines':'choice'};
 $('#dlg').hidden=false;
 if(e.force||['act2','act3','act4','pop','final','agiEnd'].includes(id))sfx('alert');else sfx('whoosh');
 stepDlg();
}
let typing=null;
function typeInto(el,txt,who){clearInterval(typing);el.textContent='';let i=0;el.classList.add('typ');typing=setInterval(()=>{i+=2;el.textContent=txt.slice(0,i);if(who&&who!=='nar'){if(i%8===0&&txt[i-1]!==' ')blip(who)}else if(i%6===0)sfx('type');if(i>=txt.length){clearInterval(typing);typing=null;el.classList.remove('typ')}},16)}
function stepDlg(){
 const d=DQ,s=S,box=$('#dlg .db');
 if(d.phase==='lines'){
  const [who,txt]=d.lines[d.i];const w=resolveWho(who,s);
  const v=dispWho(w);
  box.innerHTML=`<div class="dh"><span>${esc(d.e.t)}</span><em>${d.i+1}/${d.lines.length}</em></div>`+cutStage(d,s,w==='nar'?'nar':v,lineMood(txt,v))+(w==='nar'?`<div class="cbx nar"><p id="dt"></p></div>`:`<div class="cbx ${d.cast&&d.cast[1]===v?'rt':''}"><b>${esc(nm(v))}<small>${esc(rl(v))}</small></b><p id="dt"></p></div>`)+`<button class="b pri wide" data-a="dnext">Devam</button>`;
  $('#dlg').classList.add('cut');typeInto($('#dt'),txt,w);return;
 }
 if(d.phase==='choice'){
  const e=d.e,w=resolveWho(e.who||'nar',s);const txt=e.txt?(typeof e.txt==='function'?e.txt(s):e.txt):'';
  const chs=e.ch.filter(c=>{try{return !c.req||c.req(s)}catch(x){return false}});d.chs=chs;
  const single=chs.length===1&&chs[0].t==='Devam'&&!txt;
  if(single&&d.lines.length){d.pick=0;doChoice(0);return}
  const v=dispWho(w);$('#dlg').classList.add('cut');
  box.innerHTML=`<div class="dh"><span>${esc(e.t)}</span></div>`+cutStage(d,s,txt?(w==='nar'?'nar':v):'sen',txt?lineMood(txt,v):'n')+(txt?(w==='nar'?`<div class="cbx nar"><p>${esc(txt)}</p></div>`:`<div class="cbx ${d.cast&&d.cast[1]===v?'rt':''}"><b>${esc(nm(v))}<small>${esc(rl(v))}</small></b><p>${esc(txt)}</p></div>`):'')+
  `<div class="chs">${chs.map((c,i)=>{const dd=typeof c.d==='function'?c.d(s):c.d;return `<button class="ch" data-a="dch" data-v="${i}"><b>${esc(c.t)}</b>${dd?`<small>${esc(dd)}</small>`:''}</button>`}).join('')}</div>`;
  return;
 }
 if(d.phase==='result'){
  box.innerHTML=`<div class="dh"><span>${esc(d.e.t)}</span></div>${d.key?cutStage(d,s,'sen',/kaybett|ödedin|düştü|-\d/.test(d.res)?'sad':'grin'):''}<div class="cbx nar"><p>${esc(d.res)}</p></div><button class="b pri wide" data-a="dnext">Tamam</button>`;if(d.res&&d.res.length>40&&Math.random()<.3)setTimeout(()=>sfx('rim'),350);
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
function runQueue(ids,done){
 const q=ids.slice();
 const next=()=>{if(S.ended){done();return}const id=q.shift();if(!id){done();return}showEvent(id,()=>{renderTop();next()})};
 next();
}

/* ---------- ay sonu ---------- */
function endMonthUI(){
 if(BUSY||!S||S.ended)return;
 BUSY=true;
 UNDO=JSON.stringify(S);
 const act0=S.act,pop0=S.popped;
 const n0=S.news[0];
 const R=endMonth(S);
 R.tv=[];for(const x of S.news){if(x===n0)break;R.tv.push(x.t)}
 sfx('month');
 const after=()=>{
  setAct(S.popped?5:S.act);
  const go=()=>runQueue(S.evQ,()=>{S.evQ=[];BUSY=false;if(S.ended){showEnding();return}save();render()});
  if((S.act!==act0||S.popped!==pop0)&&!S.noAds&&!CFG.noAds&&S.m>3)adBreak(go);else go();
 };
 showReport(R,after);
}
function showReport(R,next){
 const s=S,co=R.cost;
 const du=s.users-R.users0;
 const notes=R.notes.concat(s.log.splice(0));
 const rows=[['Abonelik',R.rev.sub],['Kurumsal',R.rev.ent]].map(x=>`<div class="ln"><span>${x[0]}</span><b>${money(x[1])}</b></div>`).join('');
 const crow=[['Maaşlar',co.pay],['Genel',co.ovh],['Bulut',co.cloud-co.creditUsed],['Elektrik',co.pow],['Raf',co.colo],['Pazarlama',co.mkt],['Faiz',co.int],['Taahhüt',co.com],['Macrosoft payı',co.share],['Halka arz',co.ipo]].filter(x=>x[1]>0).map(x=>`<div class="ln"><span>${x[0]}</span><b>${money(x[1])}</b></div>`).join('');
 const canUndo=UNDO&&s.tokens>=10;
 modal(`<h2>${dateStr(R.m)} raporu</h2>
 <div class="rep big"><div><span>Gelir</span><b>${money(R.rev.total)}</b></div><div><span>Gider</span><b>${money(co.total)}</b></div><div><span>Net</span><b class="${R.net>=0?'pos':'neg'}">${R.net>=0?'+':''}${money(R.net)}</b></div></div>
 <div class="kv"><div><span>Kasa</span><b class="${s.cash<0?'neg':''}">${money(s.cash)}</b></div><div><span>Kullanıcı</span><b>${num(s.users)} <small class="${du>=0?'pos':'neg'}">${du>=0?'+':''}${num(du)}</small></b></div><div><span>Değerleme</span><b>${money(R.val)}</b></div><div><span>Kalan süre</span><b>${months(runway(s))}</b></div></div>
 ${tvNews(s,R.tv)}
 ${notes.length?`<ul class="notes">${notes.map(n=>`<li>${esc(n)}</li>`).join('')}</ul>`:''}
 <details><summary>Ayrıntılar</summary><h4>Gelir</h4>${rows}<h4>Gider</h4>${crow}</details>
 <div class="mrow">${btn('undo',null,`Ayı geri al · 10 jeton (${s.tokens})`,'ghost sm',!canUndo)}${btn('repOk',null,'Devam','pri')}</div>`,'rep');
 REPNEXT=next;
}
let REPNEXT=null;

/* ---------- reklam yer tutucuları ---------- */
function adBreak(next){
 let n=3;
 modal(`<div class="ad"><span class="tag">Yer tutucu reklam</span><h2>Burada geçiş reklamı olacak</h2><p class="mut">Mağaza sürümünde perde geçişlerinde kısa bir reklam gösterilir. Reklamsız paket alan oyuncular bunu görmez. Şu an gerçek reklam yok.</p><button class="b pri wide" data-a="adSkip" id="adSkip" disabled>Geç (${n})</button></div>`,'adm');
 ADNEXT=next;const t=setInterval(()=>{n--;const b=$('#adSkip');if(!b){clearInterval(t);return}if(n<=0){clearInterval(t);b.disabled=false;b.textContent='Geç'}else b.textContent=`Geç (${n})`},1000);
}
let ADNEXT=null;

/* ---------- yatırımcı görüşmesi ---------- */
const PL={
 hala:{ok:['Al yavrum. Ama bana her ay yazacaksın. Bir de şu yapay zekân bana dolma tarifi versin.'],no:['']},
 melek:{ok:['Podcast\'çi: "Bu hikâyeyi bölüm yaparım." Kripto zengini: "Token var mı?" Emekli CEO: "Ben varım."','Üçü de aynı anda telefonlarına baktı. Sonra çek defterlerine.'],no:['"Çok ilginç. Bizi gelişmelerden haberdar et." Bu, hayır demenin en kibar yolu.','Podcast\'çi bölümü yayınladı. Başlık: "Neden bu şirkete yatırım yapmadım."']},
 a17z:{ok:['Marc: "Rakamlara bakmadım. Manifestonuz bana Roma İmparatorluğu\'nu hatırlattı. Varız."'],no:['Marc: "Yeterince cüretkâr değil. Mars\'tan bahsetmedin bile."','Marc yarım saat boyunca kendi manifestosunu okudu. Sonra hayır dedi.']},
 sekoya:{ok:['Kıdemli ortak: "Gelir eğrin dürüst görünüyor. Bu günlerde nadir."'],no:['"Elli yıldır bu işteyiz. Bu tabloyu daha önce gördük. 2000 yılında."']},
 macro:{ok:['Bay Bulut: "Paranın yarısı bulut kredisi. Diğer yarısı da sonunda bize dönecek zaten."'],no:['Bay Bulut: "Kendi modelimizi eğitiyoruz. Belki. Şimdilik hayır."']},
 green:{ok:['Jen Hong deri ceketini düzeltti: "Ben size para veriyorum, siz bana GPU parası veriyorsunuz. Mükemmel bir çember."'],no:['Jen Hong: "Şu an çok meşgulüm. Herkes GPU istiyor. Herkes."']},
 hard:{ok:['Masa Gün: "Değerlemeni ikiye katlayalım. Neden mi? Çünkü 300 yıllık planım bunu söylüyor."'],no:['Masa Gün gözlerini kapattı, uzun süre düşündü. "Henüz yeterince büyük değil. Rüyamda daha büyüktün."']},
 col:{ok:['Fon müdürü: "Enerji bizden. Para bizden. Sizden sadece biraz... minnettarlık."'],no:['Fon müdürü: "Washington şu an bizi izliyor. Gelecek yıl tekrar konuşalım."']}
};
let OFFER=null;
function pitch(id){
 const s=S,inv=byId(INVS,id);
 if(!canPitch(s,inv)){toast('Bu yatırımcı şu an görüşmüyor.');return}
 if(!spendAP(s)){toast('Bu ay kurucu zamanın kalmadı.','bad');sfx('no');return}
 s.pitched[id]=s.m;
 const p=pitchChance(s,inv);const ok=Math.random()<p;
 if(!ok){pitchFail(s,inv);sfx('no');save();render();
  modal(`<div class="pitch"><div class="pp big">${P(inv.who,s,'sad')}</div><h2>${esc(inv.n)}: hayır</h2><p>${esc(pick(PL[id].no))}</p><p class="mut">Şans ${pct(p)} idi. Üç ay sonra tekrar deneyebilirsin. Art arda gelen retler sonraki sunumları zorlaştırır.</p>${btn('close',null,'Tamam','pri wide')}</div>`);return}
 sfx('ping');
 OFFER={id,sizes:{k:makeOffer(s,inv,'k'),o:makeOffer(s,inv,'o'),b:makeOffer(s,inv,'b')},sel:'o',negDone:false};
 if(id==='hala'){OFFER.sel='o';}
 showOffer(pick(PL[id].ok));
}
function showOffer(line){
 const s=S,inv=byId(INVS,OFFER.id),o=OFFER.sizes[OFFER.sel];
 const deal=o.deal==='macro'?'Paranın yarısı bulut kredisi olarak gelir; gelirinin %20\'sini Macrosoft\'a ödersin.':o.deal==='green'?'Karşılığında 18 ay boyunca bu paranın 1,5 katı GPU almayı taahhüt edersin.':o.deal==='col'?'Ucuz enerji anlaşması gelir (büyük veri merkezleri açılır). Güven -8, düzenleme +10.':'';
 const tgt=o.target?TARGETS[o.target].n:'';
 modal(`<div class="pitch"><div class="pp big">${P(inv.who,s,'grin')}</div><h2>${esc(inv.n)} teklif verdi</h2>${line?`<p class="q">${esc(line)}</p>`:''}
 ${OFFER.id!=='hala'?`<div class="seg">${[['k','Küçük tur'],['o','Orta tur'],['b','Büyük tur']].map(x=>`<button class="${OFFER.sel===x[0]?'on':''}" data-a="osize" data-v="${x[0]}"${OFFER.negDone?' disabled':''}>${x[1]}</button>`).join('')}</div>`:''}
 <div class="kv"><div><span>Yatırım</span><b>${money(o.cash)}</b></div><div><span>Şirket değeri (yatırım öncesi)</span><b>${money(o.pre)}</b></div><div><span>Vereceğin hisse</span><b>${pct(o.d,1)}</b></div><div><span>Senin payın sonra</span><b>${pct(s.f.pct*(1-o.d),1)}</b></div></div>
 ${o.seat?'<p class="neg">Yönetim kurulunda bir koltuk alır.</p>':''}${tgt?`<p class="warn">Şart: ${esc(tgt)}. Tutmazsa kurul çok kızar.</p>`:''}${deal?`<p class="mut">${deal}</p>`:''}${s.co.np&&OFFER.id!=='hala'&&OFFER.id!=='melek'?'<p class="mut">Kâr amacı gütmediğin için yatırımcı parasının yarısını veriyor.</p>':''}
 <div class="mrow">${btn('oreject',null,'Reddet','ghost')}${OFFER.id!=='hala'?btn('oneg',null,'Pazarlık et','ghost',OFFER.negDone):''}${btn('oaccept',null,'Kabul et','pri')}</div></div>`);
}

/* ---------- eylem tablosu ---------- */
const ACT={
 tab:v=>{TAB=v;render();$('#main').scrollTop=0;sfx('tap')},
 menu:()=>showMenu(),
 close:()=>closeModal(),
 report:()=>{if(S.rep){const R=S.rep;modal(`<h2>${dateStr(R.m)} raporu</h2><div class="rep big"><div><span>Gelir</span><b>${money(R.rev.total)}</b></div><div><span>Gider</span><b>${money(R.cost.total)}</b></div><div><span>Net</span><b class="${R.net>=0?'pos':'neg'}">${money(R.net)}</b></div></div>${R.notes.length?`<ul class="notes">${R.notes.map(n=>`<li>${esc(n)}</li>`).join('')}</ul>`:''}${btn('close',null,'Kapat','pri wide')}`)}},
 end:()=>endMonthUI(),
 repOk:()=>{closeModal();const n=REPNEXT;REPNEXT=null;UNDO=null;if(n)n()},
 undo:()=>{if(!UNDO||S.tokens<10)return;const t=S.tokens-10;S=JSON.parse(UNDO);G.S=S;S.tokens=t;UNDO=null;REPNEXT=null;BUSY=false;closeModal();save();render();toast('Ay geri alındı. Bu sefer daha iyisini yap.');sfx('whoosh')},
 adSkip:()=>{closeModal();const n=ADNEXT;ADNEXT=null;if(n)n()},
 dnext:()=>dNext(),
 dch:v=>doChoice(+v),
 agenda:v=>agenda(v),
 hire:v=>{const [d,n]=v.split(':');const k=hire(S,d,+n);if(!k){toast('Bu ay daha fazla kişi alamazsın.');sfx('no')}else sfx('buy');render()},
 fire:v=>{const [d,n]=v.split(':');fire(S,d,+n);sfx('no');render()},
 star:v=>{const s=S,x=byId(STARS,v),c=starCost(s,x);if(s.cash<c||!spendAP(s))return;s.cash-=c*.2;if(Math.random()<starChance(s,x)){s.cash-=c*.8;s.stars.push(x.id);if(x.fx==='trust')s.trust=clamp(s.trust+x.v,0,100);s.morale=clamp(s.morale+3,0,100);sfx('win');modal(`<div class="pitch"><div class="pp big">${P(x.id,s,'grin')}</div><h2>${esc(x.n)} ekibe katıldı</h2><p>${esc(x.d)}</p>${btn('close',null,'Harika','pri wide')}</div>`)}else{s.cool['st_'+x.id]=s.m+4;sfx('no');modal(`<div class="pitch"><div class="pp big">${P(x.id,s,'sad')}</div><h2>${esc(x.n)} reddetti</h2><p>"ClosedAI daha fazla teklif etti. Bir de ofislerinde uyku kapsülü var."</p><p class="mut">Görüşme masrafı olarak ${money(c*.2)} harcandı. Dört ay sonra tekrar deneyebilirsin.</p>${btn('close',null,'Tamam','pri wide')}</div>`)}render()},
 train:v=>{if(startTrain(S,+v)){sfx('buy');toast(TRAINS[+v].n+' başladı.')}render()},
 release:()=>{if(release(S)){sfx('win');confetti();toast(`${S.co.name} v${S.relV} yayında!`)}render()},
 res:v=>{S.resCur=v;sfx('tap');render()},
 price:v=>{S.price=v;sfx('tap');render()},
 scrape:()=>{S.data.scrape=!S.data.scrape;if(S.data.scrape)toast('Robotların interneti tarıyor. Avukatların da seni.');render()},
 lic:()=>{const c=licCost(S);if(S.cash<c||S.data.lic>=4)return;S.cash-=c;S.data.lic++;sfx('buy');render()},
 gpu:v=>{const [g,n]=v.split(':');if(buyGPU(S,g,+n)){sfx('buy');toast(`${num(+n)} GPU sipariş edildi.`)}else{sfx('no');toast('Para ya da kota yetmiyor.')}render()},
 colo:v=>{const s=S;if(v==='fit'){const need=ownedMW(s)+s.deliv.reduce((a,d)=>a+d.n*byId(GPUS,d.g).kw/1000,0);setColo(s,s.colo+Math.max(0,need-hostMW(s))+.1)}else setColo(s,s.colo+(+v));sfx('tap');render()},
 cloud:v=>{const s=S;if(v==='-0.5')setCloud(s,Math.floor(s.cloud/2));else setCloud(s,s.cloud+(+v));sfx('tap');render()},
 dc:v=>{if(buildDC(S,v)){sfx('buy');toast('İnşaat başladı.')}render()},
 mkt:v=>{S.mkt=+v;sfx('tap');render()},
 pitch:v=>pitch(v),
 recall:v=>{if(S.tokens<5)return;S.tokens-=5;delete S.cool[v];sfx('coin');render()},
 osize:v=>{OFFER.sel=v;showOffer()},
 oneg:()=>{const r=negotiate(S,OFFER.sizes[OFFER.sel]);OFFER.negDone=true;if(r==='walk'){sfx('no');OFFER=null;modal(`<h2>Masadan kalktılar</h2><p>Fazla zorladın. Dört ay boyunca seninle görüşmeyecekler.</p>${btn('close',null,'Tamam','pri wide')}`);render();return}if(r==='ok'){sfx('coin');showOffer('Pazarlık işe yaradı: değerleme %20 arttı.')}else{sfx('no');showOffer('Hoşlanmadılar. Teklif biraz düştü.')}},
 oaccept:()=>{const o=OFFER.sizes[OFFER.sel];acceptOffer(S,o);OFFER=null;sfx('sign');setTimeout(()=>sfx('cash'),300);confetti();closeModal();toast(`Anlaşma imzalandı: ${money(o.cash)} gelecek ay hesapta.`);save();render()},
 oreject:()=>{OFFER=null;closeModal();toast('Teklifi reddettin.');render()},
 borrow:v=>{const x=borrow(S,loanCap(S)*(+v));if(x){sfx('coin');toast(money(x)+' borç alındı.')}render()},
 repay:()=>{repay(S,S.loans);render()},
 repayBr:()=>{repayBridge(S);render()},
 secondary:()=>{const v=secondary(S);S.flags.secM=S.m;sfx('coin');toast(`Cebine ${money(v)} girdi.`);render()},
 ipo:()=>{modal(`<h2>Halka arz başvurusu</h2><p>50 Mn $ başvuru ücreti, üç ay hazırlık ve aylık 15 Mn $ danışman ücreti. Üç ay sonra zili çalarsın. Piyasa o gün nasılsa hisse de öyle açılır.</p><div class="mrow">${btn('close',null,'Vazgeç','ghost')}${btn('ipoGo',null,'Başvur','pri')}</div>`)},
 ipoGo:()=>{fileIPO(S);closeModal();sfx('sign');toast('Halka arz süreci başladı.');render()},
 np:()=>{modal(`<h2>Kâr amaçlı şirkete dönüş</h2><p>Güven -12. Elron dava açabilir. Ama yatırımcılar artık paranın tamamını verir.</p><div class="mrow">${btn('close',null,'Vazgeç','ghost')}${btn('npGo',null,'Dönüştür','pri')}</div>`)},
 npGo:()=>{convertNP(S);closeModal();sfx('sign');render()},
 /* menü ve ayarlar */
 mus:()=>{CFG.mus=!CFG.mus;A.mus=CFG.mus;setVol();saveCfg();showMenu()},
 sfxT:()=>{CFG.sfx=!CFG.sfx;A.sfx=CFG.sfx;setVol();saveCfg();showMenu()},
 help:()=>showHelp(),
 shop:()=>showShop(),
 toTitle:()=>{save();closeModal();showTitle()},
 newConfirm:()=>modal(`<h2>Yeni oyun?</h2><p>Bu şirket silinecek. Geri dönüşü yok.</p><div class="mrow">${btn('menu',null,'Vazgeç','ghost')}${btn('newGo',null,'Sil ve baştan başla','pri')}</div>`),
 newGo:()=>{ls(KEY,null);S=null;closeModal();startCreate()},
 /* mağaza (yer tutucu) */
 rew:()=>{const s=S;if(!s||s.adM===s.m)return;closeModal();adBreak(()=>{s.adM=s.m;s.ap++;toast('+1 kurucu zamanı');sfx('coin');save();render()})},
 iap:v=>{const n={j1:50,j2:150,j3:500}[v];if(v==='noads'){CFG.noAds=true;saveCfg();toast('Reklamsız açıldı (deneme: ödeme yok).')}else if(S){S.tokens+=n;save();toast(`+${n} jeton (deneme: ödeme yok).`)}sfx('coin');showShop();render()},
 /* başlık ve yaratma */
 tContinue:()=>{const g=loadGame();if(!g)return;S=g;G.S=S;hideScreen();setAct(S.popped?5:S.act);render()},
 tNew:()=>{if(loadGame())modal(`<h2>Kayıtlı şirket var</h2><p>Yeni oyun başlatırsan kayıtlı şirketin silinir.</p><div class="mrow">${btn('close',null,'Vazgeç','ghost')}${btn('newGo',null,'Yeni oyun','pri')}</div>`);else startCreate()},
 cNext:()=>cStep(1),cBack:()=>cStep(-1),
 cSet:v=>{const [k,x]=v.split('|');cSet(k,x)},
 cRand:()=>{NEW.look=randLook();NEW.fname=NEW.fname||pick(['Deniz','Ece','Kaan','Mert','Selin','Arda','Elif','Can']);sfx('coin');renderCreate()},
 cName:()=>{NEW.cname=pick(NAMEIDEA)+' '+pick(['AI','Labs','Zekâ','Yapay Zekâ','Teknoloji']);renderCreate()},
  cGo:()=>launch(),
 again:()=>{hideScreen();ls(KEY,null);S=null;startCreate()},
 copyEnd:()=>{const t=$('#endTxt');if(!t)return;const txt=t.textContent;const ok=()=>toast('Kopyalandı.');if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(ok,()=>selectText(t));else selectText(t)},
 home:()=>{hideScreen();showTitle()}
};
function selectText(el){const r=document.createRange();r.selectNodeContents(el);const sel=getSelection();sel.removeAllRanges();sel.addRange(r);toast('Metni seçtim, kopyalayabilirsin.')}

/* ---------- kurucu ajandası ---------- */
function agenda(v){
 const s=S;
 if(v==='pitch'){ACT.tab('finans');return}
 if(v==='ann'){if(!s.ap){toast('Kurucu zamanın kalmadı.');return}
  modal(`<h2>Duyuru yap</h2><p class="mut">1 kurucu zamanı harcar.</p>`+ANNS.filter(a=>!a.req||a.req(s)).map(a=>`<button class="ch" data-a="annGo" data-v="${a.id}"><b>${esc(a.n)}</b><small>${esc(a.d)}</small></button>`).join('')+btn('close',null,'Vazgeç','ghost wide'));return}
 if(v==='ypost'){if(s.flags.yM===s.m){toast('Bu ay yeterince paylaştın.');return}s.flags.yM=s.m;if(Math.random()<.18){hurt(s,'trust',6);sfx('alert');toast('Gaf yaptın. Ekran görüntüsü her yerde. Güven düştü.','bad')}else{s.hype=clamp(s.hype+4,0,100);sfx('chirp');toast('Paylaşımın tuttu. Hype +4.')}render();return}
 if(!spendAP(s)){toast('Bu ay kurucu zamanın kalmadı.');sfx('no');return}
 let r='';
 if(v==='team'){s.morale=clamp(s.morale+8,0,100);if(s.cof)s.cof.loy=clamp(s.cof.loy+6,0,100);r='Pizza söyledin, yol haritasını anlattın. Ekip biraz daha inanıyor.'}
 else if(v==='press'){s.hype=clamp(s.hype+8*focOf(s).hy,0,100);s.aware=clamp(s.aware+.02,0,1);s.f.stress=clamp(s.f.stress+8,0,100);r=pick(['Üç saatlik bir podcast\'te "bilinç" kelimesini 41 kez kullandın.','Bir sunucu sana "AGI ne zaman?" diye sordu. "Çok yakında" dedin. Herkes alkışladı.','Podcast klibin viral oldu. Yanlış bir cümle yüzünden ama olsun.'])}
 else if(v==='lobby'){const c=lobbyCost(s);if(s.cash<c){s.ap++;s.apUsed--;toast('Lobi için paran yetmiyor.');return}s.cash-=c;s.reg=clamp(s.reg-12,0,100);s.trust=clamp(s.trust-2,0,100);r='Senatörlerle kahvaltı ettin. Hepsi yapay zekâdan korkuyor, ama senin yapay zekândan biraz daha az.'}
 else if(v==='rest'){s.f.stress=clamp(s.f.stress-30,0,100);r=pick(['Telefonu kapattın, denize baktın. Dönünce 400 e-posta vardı ama iyi uyudun.','Bir gün boyunca hiçbir şey yapmadın. Model de bir şey yapmadı. Dengeli.'])}
 sfx('tap');render();if(r)toast(r);
}
ACT.annGo=v=>{if(!spendAP(S))return;const r=announce(S,v);closeModal();sfx('ping');toast(r);render()};

/* ---------- menü, yardım, mağaza ---------- */
function showMenu(){
 modal(`<h2>Menü</h2>
 <div class="mn">${btn('mus',null,'Müzik: '+(CFG.mus?'açık':'kapalı'),'ghost')}${btn('sfxT',null,'Efektler: '+(CFG.sfx?'açık':'kapalı'),'ghost')}${btn('tour',null,'Oyun turu','ghost')}${btn('help',null,'Nasıl oynanır','ghost')}${btn('shop',null,'Mağaza','ghost')}${btn('toTitle',null,'Kaydet ve ana menüye dön','ghost')}${btn('newConfirm',null,'Yeni oyun','ghost')}</div>
 <p class="mut">Oyun her ayın sonunda bu cihaza kaydedilir.</p>${btn('close',null,'Kapat','pri wide')}`);
}
function showHelp(){
 modal(`<h2>Nasıl oynanır</h2><div class="help">
 <p><b>Amaç:</b> bir yapay zekâ şirketi kur, büyüt ve piyasa ayıldığında ayakta kal. Büyük Ayılma'dan on iki ay sonra şirketinin durumu sonunu belirler.</p>
 <p><b>Her ay bir tur:</b> kararlarını ver, sonra "Ayı bitir"e bas. Ay sonunda gelir girer, giderler düşer, olaylar yaşanır.</p>
 <p><b>Kurucu zamanı:</b> her ay sınırlı. Yatırımcı sunumu, duyuru, lobi, yıldız transferi ve dinlenmek zaman harcar. Çok çalışırsan stres artar; 100 olursa tükenirsin.</p>
 <p><b>Model:</b> hesaplama gücünü sunucu ile eğitim arasında böl. Eğitim biter, modeli yayınlarsın; arenada rakiplerden iyiysen kullanıcılar sana gelir. Kullanıcı arttıkça daha çok sunucu gerekir.</p>
 <p><b>Altyapı:</b> GPU al (her ay sınırlı kota, teslimat birkaç ay), onlara yer ve elektrik bul (kiralık raf ya da kendi veri merkezin), gerekirse bulut kirala.</p>
 <p><b>Para:</b> her yatırım turu hisseni sulandırır ve bazen kurulda koltuk, bazen zor hedefler getirir. Kurulda yatırımcılar çoğunluktaysa ve güvenlerini kaybedersen seni kovarlar.</p>
 <p><b>Piyasanın ateşi:</b> ateş yükseldikçe para kolay bulunur, maaşlar ve GPU fiyatları şişer. Bir gün ateş düşer. O gün kârda mısın, borcun ne kadar, kime ne söz verdin: hepsi hesaba katılır.</p>
 <p><b>Sonlar:</b> iflas, kovulma, tükenme, satılma, zombi şirket, devlet kurtarması, zamanında kaçış, gerçek bir şirket ve gizli bir son.</p>
 <p class="mut">Bu bir hiciv. Karakterler ve şirketler hayal ürünüdür; gerçek kişi ve şirketlerle benzerlik tesadüf değil ama parodidir.</p></div>${btn(S?'menu':'close',null,'Geri','pri wide')}`);
}
function showShop(){
 const s=S;
 modal(`<h2>Mağaza</h2><p class="tag warn">Yer tutucu: gerçek ödeme yok. Mağaza sürümünde bu düğmeler uygulama içi satın almaya bağlanacak.</p>
 <div class="kv"><div><span>Jeton</span><b>${s?s.tokens:0}</b></div><div><span>Reklamsız</span><b>${CFG.noAds?'açık':'kapalı'}</b></div></div>
 ${row(ICON('ad'),'Reklam izle: +1 kurucu zamanı','Ayda bir kez. Ödüllü reklam yer tutucusu.',btn('rew',null,'İzle','sm',!s||s.adM===s.m))}
 ${row(ICON('tok'),'50 jeton','Ayı geri almak ya da yatırımcıyı tekrar aramak için.',btn('iap','j1','Deneme ekle','sm ghost'))}
 ${row(ICON('tok'),'150 jeton','En çok tercih edilen paket olacak.',btn('iap','j2','Deneme ekle','sm ghost'))}
 ${row(ICON('tok'),'500 jeton','Jen Hong bile bu kadar çip görmedi.',btn('iap','j3','Deneme ekle','sm ghost'))}
 ${row(ICON('noads'),'Reklamsız paket','Geçiş reklamlarını kaldırır. Ödüllü reklamlar isteğe bağlı kalır.',btn('iap','noads','Deneme aç','sm ghost',CFG.noAds))}
 ${btn(S?'menu':'close',null,'Geri','pri wide')}`);
}

/* ---------- başlık ekranı ---------- */
function showScreen(h,cls){const e=$('#screen');e.className=cls||'';e.innerHTML=h;e.hidden=false;e.scrollTop=0}
function hideScreen(){$('#screen').hidden=true}
function showTitle(){
 setAct(0);const g=loadGame();
 showScreen(`<div class="ttl"><div class="tsc">${scene(0,'AGI\'YE AZ KALDI',{sy:'l_brain',c1:'#ff5a3c'})}</div>
 <h1>AGI'ye<br>Az Kaldı</h1><p class="sub">Halanın garajında bir yapay zekâ girişimi kur. Yatırımcıları ikna et, GPU kap, Ultman'ı geç. Piyasa ayılmadan önce.</p>
 <div class="tb">${g?btn('tContinue',null,`Devam et<small>${esc(g.co.name)} · ${dateStr(g.m)}</small>`,'pri wide'):''}${btn('tNew',null,'Yeni şirket kur',g?'wide':'pri wide')}${btn('help',null,'Nasıl oynanır','ghost wide')}</div>
 <p class="mut ft">Hiciv. Tüm karakterler parodidir. Müzik ve sesler oyun içinde üretilir.</p></div>`,'title');
}

/* ---------- yaratma ---------- */
let NEW=null;
const LOOK_BG={f1:'#ffd36e',f2:'#bcd2ff',f3:'#c9f2d6',f4:'#ffd0dc',f5:'#e3d7ff',f6:'#ffe0b8'};
function randLook(){const p=pick(LOOKS)[0];return {p,t:Math.floor(Math.random()*6),bg:LOOK_BG[p]}}
function startCreate(){
 NEW={step:0,fname:'',look:{p:'f1',t:0,bg:LOOK_BG.f1},bg:'dropout',cof:'defne',cname:'',logo:{sy:'l_brain',c1:LOGO_C[0]},city:'istanbul',diff:'normal'};
 setAct(0);renderCreate();
}
const STEPS=['Sen','Geçmişin','Ortağın','Şirketin'];
function cSet(k,x){
 const N=NEW;
 if(k==='look.p'){N.look.p=x;N.look.bg=LOOK_BG[x]}
 else if(k==='look.t')N.look.t=+x;
 else if(k.startsWith('logo.'))N.logo[k.split('.')[1]]=x;
 else N[k]=x;
 sfx('tap');renderCreate(true);
}
function stat(n,v){return `<div class="st"><span>${n}</span>${bar(v,10,'var(--co)','sm')}<b>${v}</b></div>`}
function renderCreate(keep){
 const N=NEW,st=N.step;let h='';
 if(st===0){h=`<div class="av">${avatar(N.look,{mood:'grin'})}</div>
  <label class="fl">Adın<input data-in="fname" maxlength="18" value="${esc(N.fname)}" placeholder="Örneğin Deniz" autocomplete="off"></label>
  <div class="grid3">${LOOKS.map(l=>`<button class="tile ${N.look.p===l[0]?'on':''}" data-a="cSet" data-v="look.p|${l[0]}" aria-label="${esc(l[1])}">${im(l[0]+'_'+N.look.t,'e3')}</button>`).join('')}</div>
  <div class="tones">${[0,1,2,3,4,5].map(t=>`<button class="tone ${N.look.t===t?'on':''}" data-a="cSet" data-v="look.t|${t}" aria-label="Görünüm ${t+1}">${im(N.look.p+'_'+t,'e3')}</button>`).join('')}</div>
  ${btn('cRand',null,'Zar at','ghost wide')}`}
 if(st===1){h=`<p class="lead">Nereden geldin? Bu, kimin kapını açacağını belirler.</p>`+BG_PICK.map(id=>{const b=byId(BGS,id);return `<button class="pick ${N.bg===b.id?'on':''}" data-a="cSet" data-v="bg|${b.id}"><b>${esc(b.n)}</b><small>${esc(b.d)}</small>${N.bg===b.id?`<div class="sts">${stat('Teknik',b.st.tek)}${stat('Karizma',b.st.kar)}${stat('Bağlantı',b.st.bag)}${stat('Dayanıklılık',b.st.day)}</div><div class="tgs">${b.traits.map(t=>`<span class="tag acc">${esc(byId(TRAITS,t).n)}</span>`).join('')}<span class="tag">${money(b.cash)} ile başlarsın</span></div><em>${esc(b.perk)}</em>`:''}</button>`}).join('')}
 if(st===2){h=`<p class="lead">Ortak yükü paylaşır, hissenin %40'ını alır. Bir gün sana karşı da dönebilir.</p>`+COF_PICK.map(id=>{const c=byId(COFS,id);return `<button class="pick row2 ${N.cof===c.id?'on':''}" data-a="cSet" data-v="cof|${c.id}"><div class="pp">${c.look?P(c.id,null):avatar(N.look,{})}</div><div><b>${esc(c.n)} <em>${esc(c.r)}</em></b><small>${esc(c.d)}</small>${N.cof===c.id?`<em>${esc(c.perk)}</em>`:''}</div></button>`}).join('')}
 if(st===3){const c=byId(CITIES,N.city);h=`<div class="lgp">${logo(N.logo)}<div><b>${esc(N.cname||'Şirket adı')}</b><small>${esc(c.n)} · ${esc(byId(DIFFS,N.diff).n)}</small></div></div>
  <label class="fl">Şirket adı<input data-in="cname" maxlength="20" value="${esc(N.cname)}" placeholder="Örneğin Kıvılcım AI" autocomplete="off"></label>${btn('cName',null,'İsim öner','ghost sm')}
  <h4>Logo</h4><div class="grid4">${LOGO_SY.map(l=>`<button class="tile sm ${N.logo.sy===l[0]?'on':''}" data-a="cSet" data-v="logo.sy|${l[0]}" aria-label="${esc(l[1])}"><span class="lgo" style="--lc:${N.logo.c1}">${im(l[0],'e3')}</span></button>`).join('')}</div>
  <div class="sw">${LOGO_C.map(x=>`<button class="dot ${N.logo.c1===x?'on':''}" style="background:${x}" data-a="cSet" data-v="logo.c1|${x}" aria-label="renk"></button>`).join('')}</div>
  <h4>Merkez</h4><div class="seg s4">${CITY_PICK.map(id=>`<button class="${N.city===id?'on':''}" data-a="cSet" data-v="city|${id}">${esc(byId(CITIES,id).n)}</button>`).join('')}</div><p class="mut">${esc(c.d)}</p>
  <h4>Zorluk</h4><div class="seg">${DIFFS.map(d=>`<button class="${N.diff===d.id?'on':''}" data-a="cSet" data-v="diff|${d.id}">${esc(d.n)}</button>`).join('')}</div><p class="mut">${esc(byId(DIFFS,N.diff).d)}</p>
  ${btn('cGo',null,'Şirketi kur','pri wide big',!N.cname.trim())}`}
 const top=`<div class="cst"><span>${st+1}/${STEPS.length}</span><b>${STEPS[st]}</b><div class="pr">${STEPS.map((_,i)=>`<i class="${i<=st?'on':''}"></i>`).join('')}</div></div>`;
 const nav=`<div class="cnav">${btn('cBack',null,'Geri','ghost',st===0)}${st<3?btn('cNext',null,'İleri','pri',!cValid()):''}</div>`;
 const sc=keep?$('#screen').scrollTop:0;
 showScreen(top+`<div class="cb">${h}</div>`+nav,'create');
 $('#screen').scrollTop=sc;
}
function cValid(){const N=NEW;if(N.step===0)return N.fname.trim().length>0;if(N.step===3)return N.cname.trim().length>0;return true}
function cStep(d){if(d>0&&!cValid())return;NEW.step=clamp(NEW.step+d,0,3);sfx('page');renderCreate()}
function launch(){
 const N=NEW;if(!N.cname.trim())return;
 const b=byId(BGS,N.bg);
 S=newGame({fname:N.fname.trim(),look:N.look,bg:N.bg,traits:b.traits.slice(),cof:N.cof,split:.6,cname:N.cname.trim(),logo:N.logo,slogan:pick(SLOGANS),np:false,city:N.city,focus:'chat',diff:N.diff});
 G.S=S;hideScreen();TAB='merkez';setAct(1);render();sfx('win');
 BUSY=true;showEvent('intro',()=>{BUSY=false;save();render()});
}

/* ---------- sonlar ---------- */
const ENDS={
 iflas:{t:'İflas',st:0,mood:'sad',x:s=>`${s.co.name} ${dateStr(s.m)} ayında kapandı. GPU'lar açık artırmada kilo fiyatına satıldı. Alıcı bir kripto madencisiydi. LinkedIn profiline "girişimci, başarısızlıktan çok şey öğrendim" yazdın. 4.000 beğeni.`},
 kovuldun:{t:'Kendi şirketinden kovuldun',st:1,mood:'shock',x:s=>`Bir cuma öğleden sonra, bir video görüşmesinde. Şirketin hâlâ ${money(valuation(s))} değerinde ve senin payın ${pct(s.f.pct,1)}. Belki bir hafta sonra geri çağırırlar. Bazen öyle oluyor.`},
 tukenmis:{t:'Tükendin',st:1,mood:'sad',x:s=>`İkinci kez yıkıldığında bıraktın. ${s.co.name} başka birinin elinde devam ediyor. Sen artık Ayvalık'ta zeytin yetiştiriyorsun. Zeytinler AGI sormuyor, sadece su istiyor.`},
 satildi:{t:'Satıldın',st:3,mood:'n',x:s=>`${s.co.name}, ${money(s.flags.salePrice||0)} karşılığında satıldı. Yeni sahibin seni "Yapay Zekâ Vizyonu Kıdemli Başkan Yardımcısı" yaptı. Unvan uzun, masa küçük, otopark uzak.`},
 gercek:{t:'Gerçek bir şirket',st:5,mood:'grin',x:s=>`Piyasa ayıldı, toz yere indi ve ${s.co.name} hâlâ ayakta. Üstelik kârda. Yatırımcılar "sıkıcı ama sağlam" diyor. Bu sektörde duyabileceğin en büyük iltifat. Hala dolma getirdi.`},
 zamaninda:{t:'Zamanında kaçtın',st:4,mood:'grin',x:s=>`Şirket zor durumda ama sen değilsin. Cebinde ${money(s.f.wealth)} var. Yatların en büyüğü değil ama Hala'ya söz verdiğin evi aldın.`},
 zombi:{t:'Zombi şirket',st:2,mood:'n',x:s=>`${s.co.name} yaşıyor. Teknik olarak. Her ay zarar ediyor, her çeyrek "yeni bir strateji" açıklıyor. Ofiste kombucha makinesi bozuk. Kimse tamir ettirmiyor, çünkü kimse kalmadı.`},
 kurtarma:{t:'Devlet seni kurtardı',st:3,mood:'n',x:s=>`"Çökemeyecek kadar büyük" ilan edildin. Vergi mükellefleri şirketini kurtardı. Bir bakan sana "bir daha yapma" dedi. Gülümsedin, çünkü ikiniz de yapacağını biliyorsunuz.`},
 agi:{t:'AGI (galiba)',st:5,mood:'grin',x:s=>`${s.co.name} genel zekâya ulaştığını ilan etti. Model her soruya mükemmel cevap veriyor ve her cevabın sonunda biraz daha GPU istiyor. Jen Hong'un ceketi artık altın. Ultman küçük harflerle "tebrikler" yazdı ve ağladı.`}
};
function showEnding(){
 const s=S,E=ENDS[s.ended]||ENDS.zombi;
 ls(KEY,null);
 setAct(['gercek','agi','zamaninda'].includes(s.ended)?2:5);
 sfx(E.st>=3?'win':'lose');if(E.st>=4)setTimeout(confetti,300);
 const stars=[...Array(5)].map((_,i)=>`<i class="${i<E.st?'on':''}">★</i>`).join('');
 const best=Math.max(0,...s.models.map(m=>m.q));
 const txt=`${s.co.name} · ${E.t}\n${dateStr(s.m)} · ${s.m} ay\nEn yüksek değerleme: ${money(s.flags.peakVal||0)}\nCebimde kalan: ${money(s.f.wealth)}\nEn iyi model: ${best||'yok'}\nAGI'ye Az Kaldı`;
 showScreen(`<div class="end"><div class="pp big">${avatar(s.f.look,{mood:E.mood,logo:s.co.logo})}</div><span class="tag">${dateStr(s.m)} · ${s.m}. ay</span><h1>${esc(E.t)}</h1><div class="stars">${stars}</div><p>${esc(E.x(s))}</p>
 <div class="kv"><div><span>En yüksek değerleme</span><b>${money(s.flags.peakVal||0)}</b></div><div><span>Cebinde kalan</span><b>${money(s.f.wealth)}</b></div><div><span>Kâğıt üstündeki payın</span><b>${money(paperWorth(s))}</b></div><div><span>En iyi model</span><b>${best||'yok'}</b></div><div><span>Kullanıcı</span><b>${num(s.users)}</b></div><div><span>Ekip</span><b>${heads(s)}</b></div></div>
 <pre id="endTxt">${esc(txt)}</pre><div class="mrow">${btn('copyEnd',null,'Sonucu kopyala','ghost')}${btn('again',null,'Yeniden kur','pri')}</div>${btn('home',null,'Ana menü','ghost wide')}</div>`,'ending');
}

/* ---------- başlat ---------- */
function boot(){
 loadCfg();
 document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;initAudio();const f=ACT[b.dataset.a];if(f){e.preventDefault();f(b.dataset.v,b)}});
 document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('[role="button"][data-a]')){e.preventDefault();e.target.click()}});
 document.addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.in;if(!k)return;
  if(k==='serve'&&S){S.serve=(+e.target.value)/100;const l=e.target.previousElementSibling;if(l)l.innerHTML=`Sunucuya ayrılan pay: <b>${pct(S.serve)}</b> · eğitime: <b>${pct(1-S.serve)}</b>`;return}
  if(NEW&&['fname','cname','slogan'].includes(k)){NEW[k]=e.target.value;const nx=document.querySelector('.cnav [data-a="cNext"]');if(nx)nx.disabled=!cValid();if(k==='cname'){const p=document.querySelector('.lgp b');if(p)p.textContent=NEW.cname||'Şirket adı';const g=document.querySelector('[data-a="cGo"]');if(g)g.disabled=!cValid()}}});
 document.addEventListener('change',e=>{if(e.target.dataset&&e.target.dataset.in==='serve'&&S){save();render()}});
 $('#dlg').addEventListener('click',e=>{if(e.target===$('#dlg')||e.target.closest('.db')&&!e.target.closest('button')&&DQ&&DQ.phase==='lines')dNext()});
 showTitle();
}
document.addEventListener('DOMContentLoaded',boot);
