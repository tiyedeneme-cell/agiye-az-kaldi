/* AGI'ye Az Kaldı — ara sahneler: sahne arka planı, büyük karakterler, altyazı kutusu */
'use strict';
NPC.ann={n:'Pelin Manşet',r:'Akşam haberleri, her gün 19.00'};

/* olayın sahnesi */
const SCN_WHO={gen1:'tv',ann:'tv',gen2:'board',gen3:'board',board:'board',marc:'board',masa:'board',macro:'board',ultman:'stage',jen:'stage',elron:'stage',burrito:'tv',deepsink:'stage',gen4:'stage',hala:'garage'};
function cutKey(e,w,s){
 if(e.scene)return typeof e.scene==='function'?e.scene(s):e.scene;
 const k=SCN_WHO[w];if(k)return k;
 return tierOf(s)===0?'garage':'office';
}
const STAGE_TXT={stage:['İNSANLIĞI DEĞİŞTİRECEĞİZ','GELECEK BURADA*','*BAZI KOŞULLAR GEÇERLİDİR','AGI: 2 HAFTA'],dinner:[''],cage:['']};
function stageBG(k,s,e){
 const O='#2b2140';
 let v=`<svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" class="csv" aria-hidden="true">`;
 switch(k){
  case 'stage':{const tx=(e&&e.stageTxt)||STAGE_TXT.stage[(s.w+((e&&e.id)||'').length)%4];
   v+=`<rect width="400" height="200" fill="#120f2a"/><rect x="60" y="14" width="280" height="92" rx="6" fill="#1f1a4a" stroke="#4b3fa8" stroke-width="3"/><rect x="66" y="20" width="268" height="80" rx="4" fill="url(#cg1)"/><defs><linearGradient id="cg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5b4bff"/><stop offset="1" stop-color="#ff5a8a"/></linearGradient><radialGradient id="cg2"><stop offset="0" stop-color="#fff8c8" stop-opacity=".55"/><stop offset="1" stop-color="#fff8c8" stop-opacity="0"/></radialGradient></defs><text x="200" y="68" text-anchor="middle" font-family="Space Grotesk,Inter,sans-serif" font-weight="800" font-size="15" fill="#fff" textLength="${Math.min(250,tx.length*11)}" lengthAdjust="spacingAndGlyphs">${esc(tx)}</text>`;
   v+=`<path d="M70 0 L20 200 H140 Z M330 0 L260 200 H380 Z" fill="url(#cg2)"/><rect y="150" width="400" height="50" fill="#2a2150"/><rect y="148" width="400" height="5" fill="#8a7bff" opacity=".6"/>`+[...Array(16)].map((_,i)=>`<circle cx="${12+i*25}" cy="${196-(i%3)*3}" r="9" fill="#0b0920"/>`).join('');break}
  case 'tv':
   v+=`<rect width="400" height="200" fill="#0f2a5c"/><rect width="400" height="200" fill="url(#cg3)"/><defs><linearGradient id="cg3" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2f5bff" stop-opacity=".55"/><stop offset="1" stop-color="#0b1a3a" stop-opacity="0"/></linearGradient></defs>`+[...Array(9)].map((_,i)=>`<path d="M${i*50} 0 L${i*50+80} 200" stroke="#fff" stroke-opacity=".05" stroke-width="18"/>`).join('')+`<circle cx="330" cy="70" r="46" fill="none" stroke="#7cc4ff" stroke-opacity=".35" stroke-width="3"/><path d="M290 70 H370 M330 24 V116 M298 46 Q330 62 362 46 M298 94 Q330 78 362 94" stroke="#7cc4ff" stroke-opacity=".3" stroke-width="2" fill="none"/><rect y="150" width="400" height="50" fill="#0a1736"/><path d="M0 150 H400" stroke="#ffc23c" stroke-width="3"/>`;break;
  case 'board':
   v+=`<rect width="400" height="200" fill="#5b3a2a"/>`+[...Array(9)].map((_,i)=>`<rect x="${i*46}" y="0" width="42" height="150" fill="#6b4532"/>`).join('')+`<rect x="150" y="18" width="100" height="62" fill="#f4efe2" stroke="#c9a227" stroke-width="5"/><path d="M162 70 L182 56 L198 62 L216 38 L238 30" stroke="#16a34a" stroke-width="4" fill="none"/><path d="M228 28 L240 29 L236 40" stroke="#16a34a" stroke-width="4" fill="none"/><text x="200" y="94" text-anchor="middle" font-size="7" fill="#e8d7b0" font-family="Inter,sans-serif">"Büyüme" · yağlıboya · 2024</text><rect y="146" width="400" height="54" fill="#3b2418"/><path d="M-10 160 H410 L400 200 H0 Z" fill="#7a4a2c" stroke="${O}" stroke-width="3"/><path d="M0 166 H400" stroke="#a5683f" stroke-width="2"/>`+[70,330].map(x=>`<rect x="${x-6}" y="148" width="12" height="16" rx="3" fill="#cfe6ff" stroke="${O}" stroke-width="2"/>`).join('');break;
  case 'garage':
   v+=`<rect width="400" height="200" fill="#9d978c"/>`+[...Array(10)].map((_,i)=>`<rect x="0" y="${i*16}" width="400" height="2" fill="#857f74" opacity=".7"/>`).join('')+`<path d="M200 0 V30" stroke="${O}" stroke-width="2"/><path d="M188 30 H212 L206 40 H194 Z" fill="#3a3340"/><circle cx="200" cy="46" r="8" fill="#fff3b0"/><circle cx="200" cy="46" r="40" fill="#fff3b0" opacity=".12"/><rect x="290" y="40" width="70" height="44" fill="#fff" stroke="${O}" stroke-width="3" transform="rotate(4 325 62)"/><text x="325" y="62" text-anchor="middle" font-size="9" font-weight="800" fill="#e8452c" font-family="Inter,sans-serif" transform="rotate(4 325 62)">AGI: 2 HAFTA</text><text x="325" y="74" text-anchor="middle" font-size="6" fill="#2f5bff" font-family="Inter,sans-serif" transform="rotate(4 325 62)">dolma: hala getirecek</text><rect y="150" width="400" height="50" fill="#7d7a74"/><path d="M30 186 q30 -12 60 2 t70 -4" stroke="#ff8a3c" stroke-width="4" fill="none"/>`;break;
  case 'dinner':
   v+=`<rect width="400" height="200" fill="#1c1430"/><rect x="40" y="16" width="120" height="90" rx="4" fill="#0b0a20" stroke="#c9a227" stroke-width="4"/><rect x="240" y="16" width="120" height="90" rx="4" fill="#0b0a20" stroke="#c9a227" stroke-width="4"/>`+[...Array(12)].map((_,i)=>`<circle cx="${50+((i*53)%300)+(i%2?200:0)%300}" cy="${30+((i*31)%70)}" r="1.4" fill="#fff"/>`).join('')+`<path d="M60 106 V60 h12 v46 M86 106 V40 h14 v66 M110 106 V70 h10 v36 M260 106 V50 h14 v56 M290 106 V64 h12 v42 M316 106 V34 h16 v72" fill="#2b2a55"/><rect y="148" width="400" height="52" fill="#3b1f2a"/><path d="M-10 156 H410 L400 200 H0 Z" fill="#f4efe2" stroke="${O}" stroke-width="3"/><rect x="194" y="128" width="12" height="28" fill="#fff8e1" stroke="${O}" stroke-width="2"/><path d="M200 116 q6 6 0 12 q-6 -6 0 -12 Z" fill="#ffc23c"/><circle cx="200" cy="122" r="16" fill="#ffc23c" opacity=".2"/>`;break;
  case 'cage':
   v+=`<rect width="400" height="200" fill="#16121f"/><radialGradient id="cg4"><stop offset="0" stop-color="#ff5a3c" stop-opacity=".35"/><stop offset="1" stop-color="#ff5a3c" stop-opacity="0"/></radialGradient><ellipse cx="200" cy="70" rx="220" ry="90" fill="url(#cg4)"/>`+[...Array(21)].map((_,i)=>`<path d="M${i*20} 30 L${i*20+60} 150 M${i*20+60} 30 L${i*20} 150" stroke="#9aa3ad" stroke-opacity=".35" stroke-width="1.5"/>`).join('')+`<rect y="28" width="400" height="6" fill="#2b2140"/><rect y="146" width="400" height="54" fill="#2f2a3d"/><text x="200" y="20" text-anchor="middle" font-family="Space Grotesk,Inter,sans-serif" font-weight="800" font-size="12" fill="#ffc23c">KAFES DÖVÜŞÜ · SADECE TWEETLE</text>`;break;
  case 'doc':
   v+=`<rect width="400" height="200" fill="#e9eef5"/><rect x="20" y="20" width="140" height="70" rx="4" fill="#a9dcff" stroke="${O}" stroke-width="3"/><path d="M90 20 V90 M20 55 H160" stroke="${O}" stroke-width="3"/><rect x="250" y="20" width="120" height="40" rx="6" fill="#ffc23c" stroke="${O}" stroke-width="3"/><text x="310" y="45" text-anchor="middle" font-size="10" font-weight="800" fill="${O}" font-family="Inter,sans-serif">● KAYITTA</text><rect y="146" width="400" height="54" fill="#d9c7a4"/><g transform="translate(176 104)"><rect width="48" height="30" rx="5" fill="#2b2140"/><circle cx="24" cy="15" r="10" fill="#38bdf8" stroke="#fff" stroke-width="2"/><rect x="48" y="8" width="12" height="14" fill="#2b2140"/><path d="M20 30 L8 60 M28 30 L40 60 M24 30 V60" stroke="#2b2140" stroke-width="3"/></g>`;break;
  default:
   v+=`<rect width="400" height="200" fill="#e9eef5"/><rect x="20" y="22" width="150" height="74" rx="4" fill="#a9dcff" stroke="${O}" stroke-width="3"/>`+[...Array(6)].map((_,i)=>`<rect x="${26+i*24}" y="${96-20-(i*17)%34}" width="18" height="${20+(i*17)%34}" fill="#7d8fb3"/>`).join('')+`<path d="M95 22 V96 M20 59 H170" stroke="${O}" stroke-width="3"/><path d="M200 10 H390 L386 19 L390 28 H200 L204 19 Z" fill="#ffc23c" stroke="${O}" stroke-width="2.5"/><text x="295" y="23" text-anchor="middle" font-size="8.5" font-weight="800" fill="${O}" font-family="Inter,sans-serif" textLength="170" lengthAdjust="spacingAndGlyphs">İNSANLIĞI DEĞİŞTİRİYORUZ</text><rect x="240" y="40" width="110" height="60" rx="3" fill="#fff" stroke="${O}" stroke-width="3"/><text x="295" y="62" text-anchor="middle" font-size="11" font-weight="800" fill="#e8452c" font-family="Inter,sans-serif">AGI: 2 HAFTA</text><text x="295" y="80" text-anchor="middle" font-size="7.5" fill="#2f5bff" font-family="Inter,sans-serif">(her zaman 2 hafta)</text><rect y="146" width="400" height="54" fill="#d9c7a4"/>`;
 }
 return v+`</svg>`;
}
function bigToon(id,s,mood){
 if(id==='deepsink')return whaleSVG(mood);
 return toonSVG(toonOf(id,s),mood==='n'?undefined:mood);
}
function lineMood(txt,id){
 if(/\?!|!\?|ne\?|nasıl yani|hayır!/i.test(txt))return 'shock';
 if(/😂|harika|müthiş|devrim|insanlığı|!\s*$/i.test(txt))return 'grin';
 if(/maalesef|üzgün|kaybett|iflas|kovul/i.test(txt))return 'sad';
 return id==='ultman'?'earnest':'n';
}
/* sahnedeki iki kişi */
function castOf(d,s){
 if(d.cast)return d.cast;
 const e=d.e,ids=[];
 const add=x=>{x=resolveWho(x,s);if(x==='gen1')x='ann';if(x&&x!=='nar'&&!ids.includes(x))ids.push(x)};
 for(const l of d.lines)add(l[0]);add(e.who||'nar');
 let c=ids.filter(x=>x!=='sen').slice(0,2);
 if(c.length<2||ids.includes('sen'))c=['sen'].concat(ids.filter(x=>x!=='sen')).slice(0,2);
 if(c.length===1)c.push(null);
 d.cast=c;return c;
}
/* v0.8: konuşan kişi her zaman sahnede. Sağda konuşan, solda "sen" ya da bir önceki konuşan */
function castFor(d,s,active){
 const c=castOf(d,s).slice();
 if(active&&active!=='nar'&&!c.includes(active)){
  const prev=d.prevSp&&d.prevSp!==active?d.prevSp:null;
  if(active==='sen'){c[0]='sen';c[1]=prev||c[1]||c[0]}
  else{c[0]=c.includes('sen')?'sen':(prev||c[0]||c[1]);c[1]=active}
  if(c[0]===c[1])c[0]=null;
  d.cast=c;
 }
 if(active&&active!=='nar')d.prevSp=active;
 return d.cast||c;
}
function cutStage(d,s,active,mood,cap){
 const e=d.e,w0=resolveWho(e.who||'nar',s);
 const key=d.key||(d.key=cutKey(e,w0==='gen1'?'gen1':w0,s));
 const [L,R]=castFor(d,s,active);
 const slot=(id,side)=>{if(!id)return '';const on=active===id,m=on?mood:(active==='nar'||!active?'n':(id==='sen'&&mood==='shock'?'shock':'n'));
  return `<div class="cc ${side}${on?' on':''}${active&&!on?' off':''}">${bigToon(id,s,m)}</div>`};
 const tv=key==='tv'?`<div class="clt"><b>SON DAKİKA</b><span>${esc(e.t)}</span></div>`:'';
 return `<div class="cst k-${key}">${stageBG(key,s,e)}${slot(L,'l')}${slot(R,'r')}${tv}${cap?`<div class="ccap">${esc(cap)}</div>`:''}</div>`;
}
function dispWho(w){return w==='gen1'?'ann':w}
G.cutStage=cutStage;G.castFor=castFor;G.dispWho=dispWho;G.stageBG=stageBG;
