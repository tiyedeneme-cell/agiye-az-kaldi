/* AGI'ye Az Kaldı — Deney 3 arayüzü: dört çubuk, ellerin, yan işler, aile grubu. */
'use strict';
if(G.HFT){

/* ---------- üst şerit: dört çubuk ---------- */
let LASTM=null;
const mCol=v=>v<25?'var(--rd)':v<50?'var(--ye)':'var(--gr)';
function metPills(s){
 hInit(s);const M=s.m4,D=s.mD||{},prev=LASTM;LASTM=Object.assign({},M);
 return MET.map(x=>{const v=Math.round(M[x.id]),d=Math.round(D[x.id]||0),pv=prev?Math.round(prev[x.id]):v;
  const fl=pv!==v?(v>pv?' fu':' fd'):'';
  return `<button class="pill mt${v<25?' lo':''}${fl}" data-a="mInfo" data-v="${x.id}" aria-label="${esc(x.n)}"><span class="mh"><i>${x.ic}</i><b>${v}</b>${d?`<em class="${d>0?'pos':'neg'}">${d>0?'▲':'▼'}${Math.abs(d)}</em>`:''}</span><span class="mn">${x.n}</span>${bar(v,100,mCol(v),'sm')}</button>`}).join('');
}
const _renderTop=renderTop;
G.renderTop=renderTop=function(){_renderTop();const k=$('#kpis');if(k&&S){k.classList.add('m4k');k.innerHTML=metPills(S)}};

/* ---------- ellerin: kurucunun bir çift eli var ---------- */
function ellerCard(s){
 hInit(s);const L=asilItems(s),m=s.mp,tr=m&&m.phase==='egitim';
 const sl=(x,h)=>`<div class="el${x?'':' bos'}${h?' yar':''}"><i>${x?x.ic:'🙌'}</i><b>${x?esc(x.n):'Boş'}</b>${h?'<em>½</em>':''}</div>`;
 let h=resting(s)?`<div class="els"><div class="el bos"><i>😴</i><b>Dinleniyorsun</b></div></div>`:
  L.length>=2?`<div class="els">${sl(L[0],1)}${sl(L[1],1)}</div>`:`<div class="els">${sl(L[0]||null)}</div>`;
 if(tr)h+=`<div class="mak"><i>⚙️</i><span>Makine eğitiyor</span>${bar(m.work,workOf(s,byId(MSIZE,m.size)),'var(--bl)','sm')}</div>`;
 return card('',h,'eller','eller');
}
function aileCard(s){
 hInit(s);const L=s.aileMsg.slice(0,5);
 const body=L.length?L.map(m=>`<div class="yp aw"><div class="pp">${P(m.who,s)}</div><div><b>${esc(nm(m.who))}</b><p>${esc(m.t)}</p></div></div>`).join(''):'<p class="mut">Grup sessiz. Annen "son görülme"ne bakıyor.</p>';
 return card('👨‍👩‍👧 Aile grubu',body,'aileg');
}
G.ellerCard=ellerCard;G.aileCard=aileCard;
/* makineni kiraya ver: fiyat imzada sabitlenir */
function kiraCard(s){
 if(kiraOn(s)){const k=s.kira,ay=Math.ceil((k.until-s.w)/WPM);
  return card('⚙️ Makinen kirada',row(ICON('cash'),`${num(k.tf)} TF · ${money(k.tf*k.rate)}/ay`,`${ay} ay kaldı`,btn('kiraBoz',null,`Boz (−${money(2*k.tf*k.rate)})`,'sm ghost')))}
 const tf=kiraTF(s);
 return card('⚙️ Makineni kirala',tf>0?[1,6].map(ay=>row(ICON('cash'),`${ay} ay`,`<b>${money(tf*kiraRate(s,ay))}/ay</b> · ${num(tf)} TF`,btn('kira',ay,'Kirala','sm'))).join(''):'<p class="mut">Kiralanacak kart yok.</p>');
}
G.kiraCard=kiraCard;
ACT.kira=v=>{if(kiraStart(S,+v)){sfx('cash');toast('⚙️ Makinen kirada');render()}else sfx('no')};
ACT.kiraBoz=()=>{const c=kiraBoz(S);if(c){sfx('no');toast('Sözleşme bozuldu −'+money(c));render()}};

/* Ofis: ellerin ikinci sütunun başına, aile grubu en sona */
const _tOfis=tOfis;
G.tOfis=tOfis=function(){const s=S;hInit(s);const h=_tOfis(),k=CL(2),i=h.indexOf(k);
 return (i<0?ellerCard(s)+h:h.slice(0,i)+k+ellerCard(s)+h.slice(i+k.length))+aileCard(s)};

/* ---------- yan işler ---------- */
const _gigCard=gigCard;
G.gigCard=gigCard=function(s){
 if(!s.gig||s.gig.staff)return s.gig?_gigCard(s):'';
 const g=s.gig,D=gigDef(g.id),y=asilItems(s).length>=2;
 return card('💼 Yan iş',`<h3>${esc(D.n)}</h3>${bar(g.prog||0,D.wk,'var(--co)','lg')}<p class="eta">⏱️ ~${g.left} hafta${D.pay?` · 💰 ${money(gigPay(s,D))}`:''}${y?' · ½':''}</p>`,'hl job');
};
function gigList(s){
 const busy=!!s.gig||s.kBan>s.w;
 const rows=s.gigs.map(id=>{const D=byId(GIGS,id);if(!D)return '';const rw=GRW[id]||{};
  const ex=(rw.itb?' 🗣️':'')+(rw.inc?' 🔥':'')+(rw.veri?' 🧠':'');
  return row(ICON('pitch'),esc(D.n),`<b>${D.pay?money(gigPay(s,D)):'ödemesiz'}</b> · ${D.minStaff?'👤':'✋'} ${D.wk} hf${ex?' · +'+ex.trim():''}`,btn('gig',id,'Al','sm',D.minStaff?!!s.gig:busy))}).join('');
 return ellerCard(s)+card('💼 Yan işler',(rows||'<p class="mut">Ay sonunda yeni teklifler gelir.</p>'),'','gigCard');
}
G.gigList=gigList;
ACT.gig=v=>{const s=S;if(!startGig(s,v)){sfx('no');return}
 sfx('buy');toast(asilItems(s).length>=2?'✋✋ Ellerin ikiye bölündü':'🙌 İş başladı');render();if(!s.run&&s.tut)pointAdvice()};
ACT.mInfo=v=>{const s=S;hInit(s);
 modal(`<h2>Dört çubuk</h2><p class="mut">Sıfıra inen çubuk bir kriz getirir.</p>
 ${MET.map(x=>{const n=Math.round(s.m4[x.id]);return `<div class="mrw${x.id===v?' on':''}"><div class="mh"><i>${x.ic}</i><b>${x.n}</b><em>${n}</em></div>${bar(n,100,mCol(n),'sm')}<small class="mut">${esc(x.z)}</small></div>`}).join('')}
 ${btn('close',null,'Tamam','pri wide')}`);
};

/* ---------- uyarılar ---------- */
const _alerts=alerts;
G.alerts=alerts=function(s){
 hInit(s);let L=_alerts(s);
 if(!a1ok(s))L=L.filter(a=>a.id!=='paralel'&&a.id!=='arastirma');
 const M=s.m4,a=(tone,t,id)=>L.push({tone,t,tab:'ofis',sel:'#eller',id});
 if(M.en<25)a('bad','⚡ Tükenmek üzeresin.','en');
 if(M.aile<25)a('warn','🏠 Ailen bıkmak üzere.','aile');
 if(M.inc<25)a('warn','🔥 İnancın azalıyor.','inc');
 if(M.itb<10)a('warn','🗣️ Kimse senden bahsetmiyor.','itb');
 return L;
};

/* ---------- Kaan Hoca'nın önerisi ---------- */
const _advice=advice;
G.advice=advice=function(s){
 hInit(s);const a=_advice(s);
 if(a&&(a.tone==='bad'||a.id==='hazir'))return a;
 if(!a1ok(s)&&a&&a.sel&&/newProd|resOpen|newUpd|hire/.test(a.sel)){
  if(!s.mp)return {t:'Yeni bir model eğitelim. Her model bir öncekinden biraz daha iyi olur.',tab:'proje',sel:'[data-a="newModel"]'};
  const rg=byId(HW,'rig');
  if(!hwCount(s)&&s.cash>=hwPrice(s,rg)+3000)return {t:'Kripto çöktü, madenciler kartlarını yok pahasına satıyor. Bir madenci kasası bilgisayarından 8 kat güçlü. Ama kasadaki paranın çoğu gider. Karar senin.',tab:'sunucu',sel:'[data-a="buy"]'};
  if(s.mp.phase==='egitim'&&!s.gig&&s.gigs.some(id=>laneOf(id)==='a'))return {t:'Makine çalışıyor, ellerin boş.',tab:'para',sel:'[data-a="gig"]'};
  return {t:'Bir şeyler oluyor, hissediyorum. O gün geldiğinde elimizde iyi bir model, biraz para ve bizi tanıyan birkaç kişi olsun. Ama sen de ayakta ol.',tab:'ofis',sel:'#eller'};
 }
 return a;
};

/* ---------- stil ---------- */
const st=document.createElement('style');
st.textContent=`
#kpis.m4k{grid-template-columns:repeat(4,minmax(0,1fr))}
#kpis .pill.mt{display:flex;flex-direction:column;align-items:stretch;gap:1px;border:0;font:inherit;color:inherit;cursor:pointer;text-align:left;padding:6px 8px}
.pill.mt .mh{display:flex;align-items:baseline;gap:4px;min-width:0}.pill.mt .mh i{font-style:normal;font-size:15px}
.pill.mt .mh b{font-family:Unbounded,sans-serif;font-size:14px}.pill.mt .mh em{font-style:normal;font-size:10px;font-weight:800}
.pill.mt .mh em.pos{color:var(--pos)}.pill.mt .mh em.neg{color:var(--neg)}
.pill.mt .mn{font-size:9.5px}.pill.mt .bar{margin-top:3px}
.pill.mt.fu{animation:mfu .9s ease-out}.pill.mt.fd{animation:mfd .9s ease-out}
@keyframes mfu{0%{box-shadow:0 0 0 3px var(--gr)}100%{box-shadow:var(--sh1)}}
@keyframes mfd{0%{box-shadow:0 0 0 3px var(--rd);transform:translateX(-2px)}30%{transform:translateX(2px)}100%{box-shadow:var(--sh1);transform:none}}
.mrw{background:var(--sf2);border-radius:14px;padding:8px 12px;margin:8px 0;border:2px solid transparent}.mrw.on{border-color:var(--co)}
.mrw .mh{display:flex;gap:8px;align-items:center}.mrw .mh i{font-style:normal;font-size:20px}.mrw .mh b{flex:1}.mrw .mh em{font-style:normal;font-family:Unbounded,sans-serif;font-weight:700}
.mrw p{margin:6px 0 2px;font-size:13px}.mrw small{font-size:12px}.mrw .bar{margin-top:4px}
.card.eller{padding:10px 12px}
.els{display:flex;gap:8px}
.el{flex:1;display:flex;align-items:center;gap:10px;background:color-mix(in srgb,var(--co) 16%,var(--sf));border:2px solid color-mix(in srgb,var(--co) 45%,transparent);border-radius:16px;padding:10px 12px;position:relative;min-width:0;transition:all .25s}
.el i{font-style:normal;font-size:26px;line-height:1}.el b{font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.el.bos{background:var(--sf2);border:2px dashed var(--ln);color:var(--mut)}
.el.yar{background:repeating-linear-gradient(45deg,color-mix(in srgb,var(--rd) 18%,var(--sf)) 0 8px,color-mix(in srgb,var(--rd) 9%,var(--sf)) 8px 16px);border-color:color-mix(in srgb,var(--rd) 55%,transparent);animation:yar 1.6s ease-in-out infinite}
.el.yar i{font-size:20px}.el.yar b{font-size:12.5px}
.el em{position:absolute;top:-8px;right:-6px;background:var(--rd);color:#fff;font-style:normal;font-weight:800;font-size:11px;border-radius:9px;padding:1px 6px}
@keyframes yar{50%{transform:translateY(-1px) rotate(-.4deg)}}
.mak{display:flex;align-items:center;gap:8px;margin-top:8px;font-size:12.5px;color:var(--mut);font-weight:700}.mak i{font-style:normal;font-size:16px;animation:spin 2.4s linear infinite}.mak .bar{flex:1}
@keyframes spin{to{transform:rotate(360deg)}}
.ofr{background:var(--sf2);border-radius:14px;padding:6px 12px}.ofr p{margin:6px 0;font-size:13.5px}
.ch.lk{opacity:.55;cursor:not-allowed}
.aileg .yp.aw .pp{width:36px;height:36px}
.aileg .yp p{background:color-mix(in srgb,var(--gr) 14%,var(--sf));border-radius:4px 14px 14px 14px;padding:6px 10px;margin-top:3px}
@media (max-width:400px){#kpis .pill.mt{padding:5px 6px}.pill.mt .mh b{font-size:12.5px}}
`;
document.head.appendChild(st);
}
