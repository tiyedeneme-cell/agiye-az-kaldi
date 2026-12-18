/* AGI'ye Az Kaldı v0.11 (Deney 17) — akış ekranı: haberler, Y paylaşımları, aile ve mesajlar tek akışta; kişi kartları; zil.
   Tiyee (18.12): "karakterlerin yorumları haberler vs detaylı … karakterler ve haberler ve bildirimler üzerine hem UI hem gerçek karakterlere benzeyen karakterler".
   arayuz.js'ten sonra yüklenir; v0.10.3 görünümünü (body.tk) korur. */
'use strict';
if(G.TASLAK&&G.HFT){
const CAG_AD=['Sessizlik','Ateş','Para yağmuru','Ajanlar','Fren','Balon mu?','Elektrik','AGI ilanı','Sonsuz mevsimler'];
G.CAG_AD=CAG_AD;
let AKF='hepsi',AKN=24;
const icX=(w=20)=>`<svg aria-hidden="true" width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>`;
const FAMA=['baba','anne','hala','eniste','ozan','cem','teyze'];
const agoA=(s,w)=>w==null||s.w-w<1?'bu hafta':s.w-w<WPM*3?(s.w-w)+' hf':Math.round((s.w-w)/WPM)+' ay';
const kisi=id=>(G.KISI&&KISI[id])||null;
const hnd=id=>{const k=kisi(id);return k&&k.h?k.h:id==='sen'?'@'+(S.f.name||'sen').toLowerCase():'@'+String(id)};
const por=(id,sz=40)=>`<button class="akp" data-a="kisi" data-v="${esc(id)}" style="width:${sz}px;height:${sz}px" aria-label="${esc(nm(id))} profili">${P(id,S)}</button>`;
const kNum=n=>n>=1e6?(n/1e6).toFixed(1).replace('.',',')+' Mn':n>=1e3?(n/1e3).toFixed(n>=1e4?0:1).replace('.',',')+' B':String(n||0);
function feed(s){
 const L=[];
 for(const n of s.news||[])L.push({k:'haber',w:n.w,t:n.t});
 for(const y of s.yp||[])L.push({k:'y',w:y.w,t:y.t,who:y.who,lk:y.lk,rt:y.rt,me:y.me||String(y.t).includes(s.co.name)});
 for(const m of s.aileMsg||[])if(m&&m.t)L.push({k:'aile',w:m.w,t:m.t,who:m.who});
 for(const m of s.inbox||[])if(m&&m.t)L.push({k:'mesaj',w:m.w,t:m.t,who:m.who,d:m.d});
 /* aynı hafta içinde sıra: aile, mesaj, Y, haber */
 const o={aile:0,mesaj:1,y:2,haber:3};
 return L.sort((a,b)=>(b.w||0)-(a.w||0)||o[a.k]-o[b.k])}
function item(s,x){
 if(x.k==='haber'){const ic=(/^(\p{Extended_Pictographic}|\p{Emoji_Presentation})/u.exec(x.t)||['📰'])[0];
  return `<article class="fd nw"><span class="fdi">${ic}</span><div class="fill"><div class="fdh"><b>Haber</b><span>${agoA(s,x.w)}</span></div><p>${esc(String(x.t).replace(/^(\p{Extended_Pictographic}|\p{Emoji_Presentation}|[\u200d\uFE0F])+\s*/u,''))}</p></div></article>`}
 if(x.k==='y')return `<article class="fd yy${x.me?' me':''}">${por(x.who,40)}<div class="fill"><div class="fdh"><b>${esc(nm(x.who))}</b><span>${esc(hnd(x.who))} · ${agoA(s,x.w)}</span></div><p>${esc(x.t)}</p><div class="fdf"><span>♥ ${kNum(x.lk)}</span><span>↻ ${kNum(x.rt)}</span>${x.me?'<span class="men">Senden bahsediyor</span>':''}</div></div></article>`;
 if(x.k==='aile')return `<article class="fd fam">${por(x.who,40)}<div class="fill"><div class="fdh"><b>${esc(nm(x.who))}</b><span>Aile grubu · ${agoA(s,x.w)}</span></div><p>${esc(x.t)}</p></div></article>`;
 return `<article class="fd msg">${por(x.who,40)}<div class="fill"><div class="fdh"><b>${esc(nm(x.who))}</b><span>Mesaj · ${agoA(s,x.w)}</span></div><p>${esc(x.t)}</p>${x.d?`<small class="plus">${esc(x.d)}</small>`:''}</div></article>`}
const filt=(L,k)=>k==='hepsi'?L:k==='sen'?L.filter(x=>x.me||x.k==='mesaj'):L.filter(x=>x.k===k);
function cagChip(s){const c=G.cagOf?cagOf(s):0,M=G.mevsim?mevsim(s):null;return `${yearOf(s.w)} · ${CAG_AD[c]}${M?' · '+M.ic+' '+M.n:''}`}
function gundem(s){const n=(s.news||[])[0];
 return `<section class="box akg"><div class="row tkr"><div class="cap">Akşam bülteni</div><span class="badge">${esc(cagChip(s))}</span></div>
 <div class="flex akgh">${por('ann',54)}<div class="fill"><b>Pelin Manşet</b><small>${n?agoA(s,n.w):''}</small><p class="akgt">${n?esc(String(n.t).replace(/^(\p{Extended_Pictographic}|\p{Emoji_Presentation}|[\u200d\uFE0F])+\s*/u,'')):'Bu akşam gündem sakin. Herkes yapay zekâ diyor ama kimse ne olduğunu bilmiyor.'}</p></div></div></section>`}
function chips(s,L){const C=[['hepsi','Hepsi'],['haber','Haberler'],['y','Y'],['aile','Aile'],['mesaj','Mesajlar'],['sen','Sen']];
 return `<div class="akc" role="tablist" aria-label="Akışı süz">${C.map(([k,n])=>`<button role="tab" aria-selected="${AKF===k}" class="${AKF===k?'on':''}" data-a="akF" data-v="${k}">${n} <small>${filt(L,k).length}</small></button>`).join('')}</div>`}
function kimler(s){const seen=[],L=[...(s.yp||[])].map(y=>y.who);for(const id of L)if(!seen.includes(id)&&id!=='sen'&&kisi(id))seen.push(id);
 for(const id of ['ultman','elron','jen','ann','kaan','cem'])if(!seen.includes(id)&&kisi(id))seen.push(id);
 return `<section class="box"><div class="cap">Kim kimdir</div><div class="akk">${seen.slice(0,12).map(id=>`<button data-a="kisi" data-v="${esc(id)}"><span class="akp" style="width:52px;height:52px">${P(id,S)}</span><small>${esc(nm(id).split(' ')[0])}</small></button>`).join('')}</div></section>`}
function trend(s){if(!(s.tags||[]).length)return '';return `<section class="box"><div class="cap">Gündemdeki etiketler</div><div class="aktg">${s.tags.slice(0,8).map(t=>`<span class="badge${/hate|down|flop|veri|hype|bench/.test(t.k)?' bad':''}">${esc(t.t)} <small>${num(t.n)}</small></span>`).join('')}</div></section>`}

/* ---------- Dünya sekmesi ---------- */
{const _t=tDunya;G.tDunya=tDunya=function(){const s=S;const L=feed(s),F=filt(L,AKF);
 const list=F.slice(0,AKN).map(x=>item(s,x)).join('')||'<p class="sub">Bu süzgeçte henüz bir şey yok.</p>';
 const more=F.length>AKN?`<button class="mini full" data-a="akMore">Daha eski ${Math.min(24,F.length-AKN)} kayıt</button>`:'';
 /* eski ekrandan kalanlar: dünya, topluluklar, nefret, rakipler. Mesajlar, Y ve haberler artık akışta */
 const o=(_t().match(/<section class="card[^"]*"[^>]*>[\s\S]*?<\/section>/g)||[]).filter(x=>!/<h2[^>]*>[^<]*(Y akışı|Haberler|Mesajlar|# Gündem|Gündem)/.test(x)&&!/class="card inbox"/.test(x)).join('');
 return `<div class="heading"><div class="cap">Haberler, Y ve mesajlar</div><h1>Dünya</h1></div>`+CL(1)+gundem(s)+chips(s,L)+`<div class="akl">${list}</div>`+more+CL(2)+kimler(s)+trend(s)+o}}
ACT.akF=v=>{AKF=v;AKN=24;render()};
ACT.akMore=()=>{AKN+=24;render()};

/* ---------- kişi kartı ---------- */
ACT.kisi=id=>{const s=S;if(!s||!id||id==='nar')return;const k=kisi(id)||{},N=NPC[id]||{};
 const posts=(s.yp||[]).filter(y=>y.who===id).slice(0,4);
 modal(`<div class="sheet akprof"><div class="row"><div class="cap" style="color:var(--p)">Profil</div><button class="icon" data-a="close" aria-label="Kapat">${icX()}</button></div>
 <div class="akph"><span class="akp" style="width:84px;height:84px">${P(id,s)}</span><div><h2>${esc(nm(id))}</h2><small>${esc(k.h||'')}${N.r?' · '+esc(N.r):''}</small></div></div>
 ${k.bio?`<p>${esc(k.bio)}</p>`:''}${k.tr?`<div class="aktg">${k.tr.map(t=>`<span class="badge">${esc(t)}</span>`).join('')}</div>`:''}
 ${k.soz?`<blockquote>“${esc(k.soz)}”</blockquote>`:''}
 ${posts.length?`<h3>Son paylaşımlar</h3><div class="tight">${posts.map(y=>`<div class="note"><div class="fill"><div class="cap">${agoA(s,y.w)} · ♥ ${kNum(y.lk)}</div><p>${esc(y.t)}</p></div></div>`).join('')}</div>`:''}
 <p class="sub">Karakterler hayalîdir; gerçek kişilerle benzerlikleri parodidir.</p></div>`,'tks')};

/* ---------- zil: okunmamış sayısı akış sayacından ---------- */
const unread=s=>{const D=s.dny;if(!D)return 0;if(s.tkSeenF==null)s.tkSeenF=D.fc;return Math.max(0,D.fc-s.tkSeenF)};
{const _rt=renderTop;G.renderTop=renderTop=function(){_rt();const s=S;if(!s)return;const b=$('#top .bell');if(!b)return;const n=unread(s);
 b.querySelectorAll('.dot,.akn').forEach(e=>e.remove());if(n)b.insertAdjacentHTML('beforeend',`<i class="akn">${n>99?'99+':n}</i>`);b.setAttribute('aria-label','Bildirimler'+(n?`, ${n} yeni`:''))}}
ACT.inbox=()=>{const s=S;if(!s)return;const D=s.dny||{fc:0};const yeni=unread(s);s.tkSeenF=D.fc;s.tkSeen=(s.inbox||[]).length+(s.aileMsg||[]).length;
 const L=feed(s).filter(x=>x.k!=='haber'||/^(🚨|💥|🏳️|🚫|📺)/u.test(x.t)).filter(x=>x.k!=='y'||x.me);
 modal(`<div class="sheet akbell"><div class="row"><div class="cap" style="color:var(--p)">Gelen kutusu${yeni?` · ${yeni} yeni`:''}</div><button class="icon" data-a="close" aria-label="Kapat">${icX()}</button></div>
 <p class="sub">Aile grubu, mesajlar, senden bahseden paylaşımlar ve önemli haberler.</p>
 <div class="akl">${L.slice(0,20).map((x,i)=>item(s,x).replace('<article class="fd',`<article class="fd${i<yeni?' yeni':''}`)).join('')||'<p class="sub">Henüz bildirim yok. Annen “son görülme”ne bakıyor.</p>'}</div>
 <button class="mini full" data-a="akDunya">Bütün akış: Dünya</button></div>`,'tks');renderTop()};
ACT.akDunya=()=>{closeModal();AKF='hepsi';ACT.tab('dunya')};

/* ---------- senden bahseden paylaşım: küçük bildirim ---------- */
{const _r=render;G.render=render=function(){_r();const s=S;if(!s||!s.dny||!s.dny.tq||!s.dny.tq.length)return;const x=s.dny.tq.shift();toast(`💬 ${nm(x.who)}: ${String(x.t).slice(0,110)}`)}}

/* ---------- Ofis: sağ sütunda kısa gündem ---------- */
{const _o=tOfis;G.tOfis=tOfis=function(){const s=S,h=_o();if(!s.flags||!s.flags.sgDone)return h;const y=(s.yp||[]).slice(0,2),n=(s.news||[])[0];if(!n&&!y.length)return h;
 return h+CL(2)+`<section class="box akog"><div class="row tkr"><div class="cap">Gündem</div><span class="badge">${esc(cagChip(s))}</span></div>${n?`<p class="akogn">${esc(n.t)}</p>`:''}<div class="tight">${y.map(x=>item(s,{k:'y',w:x.w,t:x.t,who:x.who,lk:x.lk,rt:x.rt,me:x.me})).join('')}</div><button class="mini full" data-a="tab" data-v="dunya">Dünya akışı${unread(s)?' · '+unread(s)+' yeni':''}</button></section>`}}

const CSS17=`
body.tk .bell{position:relative}
body.tk .bell .akn{position:absolute;top:2px;right:0;min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:#e5484d;color:#fff;font:700 11px/18px Inter,sans-serif;font-style:normal;text-align:center;box-shadow:0 0 0 2px var(--paper)}
body.tk #main .akp,body.tk .sheet .akp{display:block;flex:none;border-radius:50%;overflow:hidden;padding:0;border:0;background:none;cursor:pointer;min-height:0}
body.tk #main .akp .por,body.tk .sheet .akp .por,body.tk #main .akp svg,body.tk .sheet .akp svg{width:100%;height:100%;display:block}
body.tk #main .akg{background:linear-gradient(135deg,#fff 0%,#f3f0ff 100%)}
body.tk #main .akgh{align-items:flex-start;margin-top:8px}
body.tk #main .akgh small{color:var(--sub);margin-left:6px}
body.tk #main .akgt{font:700 17px/1.35 "Space Grotesk",Inter,sans-serif;letter-spacing:-.4px;margin-top:4px!important}
body.tk #main .akc{display:flex;gap:6px;overflow-x:auto;padding:2px 0;scrollbar-width:none}
body.tk #main .akc::-webkit-scrollbar{display:none}
body.tk #main .akc button{flex:none;border:1px solid var(--t);background:var(--card);color:var(--ink);border-radius:30px;padding:8px 13px;font-weight:700;font-size:13px;min-height:40px;cursor:pointer}
body.tk #main .akc button small{color:var(--sub);font-weight:400;margin-left:3px}
body.tk #main .akc button.on{background:var(--ink);color:#fff;border-color:var(--ink)}
body.tk #main .akc button.on small{color:#d6d2e6}
body.tk .akl{display:grid;gap:8px}
body.tk .fd{display:flex;gap:10px;align-items:flex-start;background:var(--card);border:1px solid var(--t);border-radius:16px;padding:12px}
body.tk .fd .fill{min-width:0;flex:1}
body.tk .fd p{margin:2px 0 0;font-size:14px;line-height:1.45;overflow-wrap:anywhere}
body.tk .fdh{display:flex;gap:6px;align-items:baseline;flex-wrap:wrap}
body.tk .fdh b{font-size:14px}
body.tk .fdh span{color:var(--sub);font-size:12px}
body.tk .fdf{display:flex;gap:14px;margin-top:6px;color:var(--sub);font-size:12px;align-items:center}
body.tk .fdf .men{color:#5140bf;background:#efedff;border-radius:8px;padding:2px 7px;font-weight:700}
body.tk .fd.me{border-color:#cfc6ff;background:#faf8ff}
body.tk .fd.fam{background:#fff3e6;border-color:#f4dfc7}
body.tk .fd.fam .fdh span{color:#954625}
body.tk .fd.msg{background:#f4f2fc;border-color:#e4dff8}
body.tk .fd.nw{background:#fbfbfd}
body.tk .fd.yeni{box-shadow:inset 3px 0 0 #e5484d}
body.tk .fdi{display:grid;place-items:center;width:40px;height:40px;flex:none;border-radius:12px;background:#efedff;font-size:19px}
body.tk #main .akk{display:flex;gap:10px;overflow-x:auto;padding:4px 0 2px;scrollbar-width:none}
body.tk #main .akk::-webkit-scrollbar{display:none}
body.tk #main .akk button{flex:none;display:grid;justify-items:center;gap:4px;background:none;border:0;padding:0;cursor:pointer;color:var(--ink);min-height:44px}
body.tk #main .akk small{font-size:11px;color:var(--sub);max-width:60px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
body.tk .aktg{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}
body.tk .aktg .badge.bad{background:#ffeedd;color:#8b381b}
body.tk #main .akog .akogn{font-weight:700;margin:4px 0 10px!important}
body.tk #main .akog .tight{margin-bottom:10px}
body.tk .sheet .akph{display:flex;gap:14px;align-items:center;margin:8px 0 10px}
body.tk .sheet .akph h2{margin:0;font:700 22px/1.2 "Space Grotesk",Inter,sans-serif;letter-spacing:-.6px}
body.tk .sheet .akph small{color:var(--sub)}
body.tk .sheet.akprof blockquote{margin:12px 0;padding:10px 14px;border-left:3px solid var(--p);background:#f4f2fc;border-radius:0 12px 12px 0;font-style:italic}
body.tk .sheet.akprof h3,body.tk .sheet.akbell h3{margin:14px 0 8px}
body.tk .sheet.akbell .akl{margin:10px 0 12px;max-height:62vh;overflow-y:auto}
@media(min-width:1000px){body.tk #main .akgt{font-size:19px}}
`;
const st=document.getElementById('arayuz16');if(st)st.textContent+=CSS17;
if(S)render();
}
