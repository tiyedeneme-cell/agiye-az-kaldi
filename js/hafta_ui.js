/* AGI'ye Az Kaldı — Deney 2 arayüzü: dört çubuk, takvim, yan iş teklif kartı, aile grubu. */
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

/* ---------- takvim: önümüzdeki 8 hafta, üç şerit. Yazı az, resim çok ---------- */
const LBL={veri:'🧹',test:'🧪',urun:'📦',gig:'💼'};
function takvimCard(s){
 hInit(s);const P8=plan(s,8),W=P8.wk,L=asilItems(s);
 const c=(t,cls)=>`<i class="${cls||''}">${t||''}</i>`;
 let g=`<div class="tkv"><span></span>${W.map((_,i)=>`<i class="th">${i?'+'+i:'şimdi'}</i>`).join('')}`;
 g+=`<span>⚙️ Makine</span>${W.map(w=>w.M?c('⚙️','tm'):c()).join('')}`;
 g+=`<span>☀️ Gündüz</span>${W.map(w=>w.A.length>=2?c(w.A.map(a=>LBL[a]).join(''),'cf'):w.A.length?c(LBL[w.A[0]],'t'+w.A[0]):c()).join('')}`;
 g+=`<span>🌙 Akşam</span>${W.map(w=>w.K?c('💼','tk'):c()).join('')}</div>`;
 const ln=resting(s)?'😴 Bu hafta dinleniyorsun.':L.length>=2?'<span class="warn">⚠️ Üst üste iki iş: ikisi de yarı hızda.</span>':s.mp&&s.mp.phase==='egitim'&&!s.gig?'⚙️ Makine çalışıyor, sen boştasın.':'';
 const mr=s.mp?(s.mp.phase==='hazir'?'🧠 hazır':P8.mReady!=null?`🧠 ~${P8.mReady} hf`:'🧠 8+ hf'):'';
 const nOf=s.gigs.filter(id=>{const D=byId(GIGS,id);return D&&!D.minStaff}).length;
 let h=it('tkv','Veri ve testi sen yaparsın, eğitimi makine. Aynı satıra iki iş düşerse ikisi de yarı hızda gider. Akşam işi aileni azaltır.')+g+(ln?`<p class="tkl">${ln}</p>`:'');
 if(nOf)h+=btn('tab','para',`💼 ${nOf} yan iş teklifi`,'sm ghost wide');
 return card(`🗓️ Takvim${mr?` <small>${mr}</small>`:''}`+ib('tkv'),h,'hl takvim','takvim');
}
function aileCard(s){
 hInit(s);const L=s.aileMsg.slice(0,5);
 const body=L.length?L.map(m=>`<div class="yp aw"><div class="pp">${P(m.who,s)}</div><div><b>${esc(nm(m.who))}</b><p>${esc(m.t)}</p></div></div>`).join(''):'<p class="mut">Grup sessiz. Annen "son görülme"ne bakıyor.</p>';
 return card('👨‍👩‍👧 Aile grubu',body,'aileg');
}
G.takvimCard=takvimCard;G.aileCard=aileCard;

/* Ofis: aile grubu ilk sütunun sonuna, takvim ikinci sütunun başına */
const _tOfis=tOfis;
G.tOfis=tOfis=function(){const s=S;hInit(s);const h=_tOfis(),k=CL(2),i=h.indexOf(k);
 return i<0?h+takvimCard(s)+aileCard(s):h.slice(0,i)+aileCard(s)+k+takvimCard(s)+h.slice(i+k.length)};

/* ---------- yan işler ---------- */
const _gigCard=gigCard;
G.gigCard=gigCard=function(s){
 if(s.gig&&s.gig.staff&&!s.kgig)return _gigCard(s);
 const one=(g,ln)=>{const D=gigDef(g.id),done=g.prog||0,left=ln==='a'?(g.left!=null?g.left:D.wk):Math.max(0,Math.ceil(D.wk-done));
  return `<h3>${esc(D.n)}</h3><div class="phs"><span class="on">${ln==='a'?'☀️ Gündüz':'🌙 Akşam'}</span><span>${D.pay?money(gigPay(s,D)):'ödemesiz'}</span></div>${bar(done,D.wk,'var(--co)','lg')}<p class="eta">⏱️ ~${left} hafta${ln==='a'&&asilItems(s).length>=2?' · <span class="warn">yarı hızda</span>':''}${ln==='k'?' · 🏠 azalıyor':''}</p>`};
 let h='';if(s.gig&&!s.gig.staff)h+=one(s.gig,'a');if(s.gig&&s.gig.staff)h+=_gigCard(s);if(s.kgig)h+=one(s.kgig,'k');
 return card('💼 Yan işin',h,'hl job');
};
/* teklifin bedeli tek etiket: model gecikir mi, akşamın mı gider? */
function gigTag(s,id){
 if(laneOf(id)==='k'){if(s.kgig)return {t:'akşamın dolu',x:1};if(s.kBan>s.w)return {t:'babana söz verdin',x:1};return {t:'🌙 akşamlarını alır · 🏠 azalır',c:'warn'}}
 if(s.gig)return {t:'elinde iş var',x:1};
 const b=plan(s,8),w=plan(s,8,id),dm=s.mp&&b.mReady!=null&&w.mReady!=null?w.mReady-b.mReady:0;
 return dm>0?{t:`☀️ gündüzünü alır · 🧠 ${dm} hf gecikir`,c:'neg'}:{t:'☀️ gündüzünü alır · 🧠 etkilenmez',c:'pos'};
}
function gigList(s){
 const rows=s.gigs.map(id=>{const D=byId(GIGS,id);if(!D)return '';const rw=GRW[id]||{};
  const ex=(rw.itb?' 🗣️+':'')+(rw.inc?' 🔥+':'')+(rw.veri?' 🧠+':'');
  if(D.minStaff)return row(ICON('pitch'),esc(D.n),`<b>${money(gigPay(s,D))}</b> · ${D.wk} hf · bir çalışan gider`,btn('gig',id,'Al','sm',!!s.gig));
  const g=gigTag(s,id);
  return row(ICON('pitch'),esc(D.n)+ex,`<b>${D.pay?money(gigPay(s,D)):'ödemesiz'}</b> · ${D.wk} hf · <span class="${g.c||'mut'}">${g.t}</span>`,btn('gig',id,'Al','sm',!!g.x))}).join('');
 return card('💼 Yan işler'+ib('gig'),it('gig','Gündüz işi modelinle çakışabilir. Akşam işi modeli etkilemez ama aileni azaltır.')+(rows||'<p class="mut">Ay sonunda yeni teklifler gelir.</p>'),'','gigCard');
}
G.gigList=gigList;
ACT.gig=v=>{const s=S;if(startGig(s,v)){sfx('buy');toast('Takvimine yazıldı.');render();if(!s.run&&s.tut)pointAdvice()}else sfx('no')};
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
 const M=s.m4,a=(tone,t,id)=>L.push({tone,t,tab:'ofis',sel:'#takvim',id});
 if(M.en<25)a('bad','⚡ Tükenmek üzeresin.','en');
 if(M.aile<25)a('warn','🏠 Ailen bıkmak üzere.','aile');
 if(M.inc<25)a('warn','🔥 İnancın azalıyor.','inc');
 if(M.itb<10)a('warn','🗣️ Kimse senden bahsetmiyor.','itb');
 if(asilItems(s).length>=2&&!resting(s))a('tip','Üst üste iki iş: ikisi de yarı hızda.','cf');
 return L;
};

/* ---------- Kaan Hoca'nın önerisi ---------- */
const _advice=advice;
G.advice=advice=function(s){
 hInit(s);const a=_advice(s);
 if(a&&(a.tone==='bad'||a.id==='hazir'))return a;
 if(s.mp&&!s.flags.tkU){if(s.flags.tk0==null)s.flags.tk0=s.w;if(s.w-s.flags.tk0<3)return {t:'Eğitimi makine yapar, sen boşta kalırsın. Yan işi o zaman al.',tab:'ofis',sel:'#takvim'};s.flags.tkU=1}
 if(!a1ok(s)&&a&&a.sel&&/newProd|resOpen|newUpd|hire/.test(a.sel)){
  if(!s.mp)return {t:'Yeni bir model eğitelim. Her model bir öncekinden biraz daha iyi olur.',tab:'proje',sel:'[data-a="newModel"]'};
  const rg=byId(HW,'rig');
  if(!hwCount(s)&&s.cash>=hwPrice(s,rg)+3000)return {t:'Kripto çöktü, madenciler kartlarını yok pahasına satıyor. Bir madenci kasası bilgisayarından 8 kat güçlü. Ama kasadaki paranın çoğu gider. Karar senin.',tab:'sunucu',sel:'[data-a="buy"]'};
  if(s.mp.phase==='egitim'&&!s.gig&&s.gigs.some(id=>laneOf(id)==='a'))return {t:'Makine çalışıyor, sen boştasın. Yan iş zamanı.',tab:'para',sel:'[data-a="gig"]'};
  return {t:'Bir şeyler oluyor, hissediyorum. O gün geldiğinde elimizde iyi bir model, biraz para ve bizi tanıyan birkaç kişi olsun. Ama sen de ayakta ol.',tab:'ofis',sel:'#takvim'};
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
.tkv{display:grid;grid-template-columns:74px repeat(8,minmax(0,1fr));gap:3px;align-items:center;margin:4px 0 8px}
.tkv>span{font-size:10.5px;font-weight:700;color:var(--mut);line-height:1.1;white-space:nowrap}
.tkv>i{height:28px;border-radius:7px;background:var(--sf2);display:grid;place-items:center;font-style:normal;font-size:13px;letter-spacing:-3px}
.tkv>i.th{height:auto;background:none;font-size:9.5px;font-weight:700;color:var(--mut);letter-spacing:0;white-space:nowrap}
.tkv>i.tm{background:color-mix(in srgb,var(--bl) 22%,var(--sf))}
.tkv>i.tveri,.tkv>i.ttest{background:color-mix(in srgb,#14b8a6 26%,var(--sf))}
.tkv>i.turun{background:color-mix(in srgb,var(--gr) 26%,var(--sf))}
.tkv>i.tgig{background:color-mix(in srgb,var(--co) 26%,var(--sf))}
.tkv>i.tk{background:color-mix(in srgb,var(--ye) 30%,var(--sf))}
.tkv>i.cf{background:repeating-linear-gradient(45deg,color-mix(in srgb,var(--rd) 35%,var(--sf)) 0 5px,color-mix(in srgb,var(--rd) 18%,var(--sf)) 5px 10px);box-shadow:inset 0 0 0 2px var(--rd)}
.tkl{margin:4px 0 8px;font-size:13px}.card.takvim h2 small{font-size:12px;color:var(--mut);font-weight:700}
.ofr{background:var(--sf2);border-radius:14px;padding:6px 12px}.ofr p{margin:6px 0;font-size:13.5px}
.ch.lk{opacity:.55;cursor:not-allowed}
.aileg .yp.aw .pp{width:36px;height:36px}
.aileg .yp p{background:color-mix(in srgb,var(--gr) 14%,var(--sf));border-radius:4px 14px 14px 14px;padding:6px 10px;margin-top:3px}
@media (max-width:400px){.tkv{grid-template-columns:62px repeat(8,minmax(0,1fr));gap:2px}.tkv>i{height:24px;font-size:11px}#kpis .pill.mt{padding:5px 6px}.pill.mt .mh b{font-size:12.5px}}
`;
document.head.appendChild(st);
}
