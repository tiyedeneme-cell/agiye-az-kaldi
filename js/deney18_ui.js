/* AGI'ye Az Kaldı v0.12 (Deney 18) — yeniden test raporunun ekran tarafı (19.12.2026).
   - Yeni açılanlar kartı: öğretici notlar zamanı durdurmaz, Ofis'te kart olarak bekler (sayfa 06).
   - Bildirim: aynı konudaki not 4 hafta içinde tekrar açılır pencere olmaz; karar penceresi açılırken sıradan not gösterilmez,
     pencere kapanınca en fazla bir özet gelir (sayfa 07).
   - Ses: yazı tek seferde gelir, harf başına bip yok. Seçim 494 Hz, sahne girişi 587 ve 880 Hz, uyarı 330 ve 247 Hz.
     Duygusal sahnede müzik kısılır, okuma bitince geri gelir; ses hiçbir şeyin koşulu değil (sayfa 08).
   - Sunucu: büyüme ile gerçek hizmet arasındaki farkı oyuncuya dört cümleyle söyler (sayfa 13).
   erisim.js'ten sonra, kurulum.js'ten önce yüklenir. */
'use strict';
if(G.TASLAK&&G.HFT){
const bx=(x,cls='')=>`<section class="box ${cls}">${x}</section>`;
/* ---------- yeni açılanlar kartı ---------- */
function gorevKart(s){const L=s.gorev||[];if(!L.length)return '';
 return bx(`<div class="row tkr"><div class="cap">Yeni açılanlar</div><button class="badge" data-a="gorevTamam">Hepsini kapat</button></div>
 <div class="gvl">${L.slice(0,4).map(g=>`<button class="gvb" data-a="gorevAc" data-v="${esc(g.id)}"><b>${esc(g.t)}</b><small>Kaan Hoca anlatıyor · ${s.w-g.w<1?'bu hafta':(s.w-g.w)+' hf önce'}</small></button>`).join('')}</div>`,'gvk')}
{const _o=tOfis;G.tOfis=tOfis=function(){const s=S,h=_o.apply(this,arguments);if(!s||s.a2)return h;const k=gorevKart(s);if(!k)return h;
 const i=h.indexOf('\u00012');return i>=0?h.slice(0,i+2)+k+h.slice(i+2):h+'\u00012'+k}}
ACT.gorevAc=v=>{const s=S;if(!s||!EV[v])return;stopTime();s.gorev=(s.gorev||[]).filter(g=>g.id!==v);BUSY=true;showEvent(v,()=>{BUSY=false;render();save()})};
ACT.gorevTamam=()=>{if(!S)return;S.gorev=[];render();save()};

/* ---------- sunucu: dört cümle ---------- */
{const _t=tSunucu;G.tSunucu=tSunucu=function(){const s=S,h=_t.apply(this,arguments);if(!s)return h;const u=users(s);if(u<100)return h;
 const [u0,u1,srv]=s.uHaft||[u,u,Math.round(u*svc(s))],yuz=Math.round(Math.min(1,u1?srv/u1:1)*100),kayip=Math.max(0,Math.round(u0-u1)),net=monthRev(s)-monthCost(s).total;
 const sat=(a,b,c)=>`<div class="hzs"><b>${a}</b><span>${b}</span>${c||''}</div>`;
 const k=bx(`<div class="cap">Bu hafta</div>
  ${sat('Talep',`${num(u1)} kişi hizmet istedi.`)}
  ${sat('Hizmet',`Her 100 isteğin ${yuz}'üne yetiştik.`,yuz<97?`<button class="badge" data-a="cloud" data-v="yet">Kapasite kirala</button>`:'')}
  ${sat('Kayıp',kayip?`${num(kayip)} kişi ayrıldı.`:'Bu hafta ayrılan yok.')}
  ${sat('İşletme',net>=0?'Satışlar gideri karşılıyor.':'Satışlar gideri karşılamıyor.',net<0?`<button class="badge" data-a="tab" data-v="ofis">Yan iş bul</button>`:'')}`,'hzk');
 const i=h.indexOf('<section class="box tksrv"');return i>=0?h.slice(0,i)+k+h.slice(i):k+h}}

/* ---------- bildirimler ---------- */
const konu=t=>{const m=/^(\p{Extended_Pictographic}|\p{Emoji_Presentation})+/u.exec(String(t));return (m?m[0]:'')+'|'+String(t).replace(/^\S+\s*/,'').split(/[\s:.,]/)[0]};
let BEKLEYEN=[];
const _toast=toast;
function notGoster(s,L){if(!L.length)return;const yeni=L.filter(t=>{const k=konu(t);s.notK=s.notK||{};const w=s.notK[k];s.notK[k]=s.w;return w==null||s.w-w>=4});
 if(!yeni.length)return;_toast(yeni[yeni.length-1]+(yeni.length>1?` (+${yeni.length-1} kayıt, ay raporunda)`:''),'good')}
G.stepWeek=stepWeek=function(){
 const s=S,R=weekTick(s);
 if(R.mon){sfx('month');if(R.rep)repBanner(R.rep)}
 const kritik=R.stop.length>0;
 if(R.notes.length&&!(R.mon&&R.rep)){if(kritik)BEKLEYEN.push(...R.notes);else notGoster(s,R.notes);if(R.stop.includes('teslimat'))sfx('cash');else if(!kritik)sfx('coin')}
 if(R.phase&&s.models.length===0)sfx('ping');
 if(s.ended){stopTime();render();setTimeout(showEnding,300);return}
 if(R.stop.length){
  stopTime();if(R.stop.includes('haber'))s.evQ.push('haber');render();save();BUSY=true;
  runQueue(()=>{BUSY=false;if(S.ended){showEnding();return}save();render();
   if(BEKLEYEN.length){const L=BEKLEYEN;BEKLEYEN=[];const yeni=L.filter(t=>{const k=konu(t);const w=(S.notK||{})[k];return w==null||S.w-w>=4});if(yeni.length)_toast(yeni.length>1?`Sen karar verirken ${yeni.length} gelişme oldu. Sonuncusu: ${yeni[yeni.length-1]}`:yeni[0],'good');for(const t of L){S.notK=S.notK||{};S.notK[konu(t)]=S.w}}
   if(R.stop.includes('hazir')){sfx('win');pointAdvice()}
   else if(R.stop.includes('sunucu')){sfx('alert');pointAdvice()}
   else if(R.stop.some(x=>['olay','tesvik','gig','arastirma'].includes(x)))pointAdvice(true)});
  return}
 render();save()};

/* ---------- ses ---------- */
{const _s=sfx;G.sfx=sfx=function(k){
 if(typeof A!=='undefined'&&A.ctx&&A.sfx){const t=A.ctx.currentTime,F=A.fx;
  if(k==='secim'){tone(494,t,.085,'triangle',.16,F);return}
  if(k==='whoosh'||k==='sahne'){tone(587,t,.22,'sine',.12,F);tone(880,t+.11,.3,'sine',.1,F);return}
  if(k==='uyari'){tone(330,t,.28,'triangle',.14,F);tone(247,t+.16,.36,'triangle',.14,F);return}
  if(k==='type')return}
 return _s.apply(this,arguments)}}
/* yazı tek seferde: konuşmayı okurken ikinci efekt yok, satır başına tek kısa ses */
G.typeInto=typeInto=function(el,txt,who){if(typeof typing!=='undefined'&&typing){clearInterval(typing)}el.classList.remove('typ');el.textContent=txt;if(who&&who!=='nar'&&typeof blip==='function')blip(who)};
{const _d=ACT.dch;if(_d)ACT.dch=v=>{sfx('secim');return _d(v)}}
/* duygusal sahne: müzik kısılır, pencere kapanınca geri gelir */
const duygu=id=>{if(!id)return false;if(id==='cemCto'||id==='yeniden'||id==='yeniden2')return true;if(id.startsWith('ms_')&&G.LROWS){const r=LROWS.find(x=>'ms_'+x[0]===id);return !!(r&&r[2]==='duygu')}const E=EV[id];return !!(E&&['anne','baba'].includes(E.who)&&E.major)};
{const _se=showEvent;G.showEvent=showEvent=function(id,done){const kis=duygu(id)&&typeof A!=='undefined'&&A.ctx&&A.musG;
 if(kis)try{A.musG.gain.setTargetAtTime(A.mus?.08:0,A.ctx.currentTime,.3)}catch(e){}
 const R=_se(id,function(){if(kis)try{A.musG.gain.setTargetAtTime(A.mus?.3:0,A.ctx.currentTime,.6)}catch(e){}if(done)return done.apply(this,arguments)});if(typeof DQ!=='undefined'&&DQ)DQ.duygu=duygu(id);return R}}

const CSS18=`
body.tk #main .gvl{display:grid;gap:8px;margin-top:10px}
body.tk #main .gvb{display:flex;flex-direction:column;align-items:flex-start;gap:2px;text-align:left;background:var(--sf2);border:1px solid var(--t);border-radius:14px;padding:10px 12px;min-height:48px;color:var(--ink);width:100%}
body.tk #main .gvb small{color:var(--sub);font-size:12px}
body.tk #main .hzs{display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--t);font-size:14px}
body.tk #main .hzs:last-child{border-bottom:0}
body.tk #main .hzs b{flex:none;width:64px;font-size:12px;color:var(--sub)}
body.tk #main .hzs span{flex:1;min-width:0}
body.tk #main .hzs .badge{flex:none}
`;
const st=document.getElementById('arayuz16');if(st)st.textContent+=CSS18;
}
