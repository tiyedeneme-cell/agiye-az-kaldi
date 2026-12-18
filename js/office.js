/* AGI'ye Az Kaldı — absürt ofis sahnesi, rakip logoları, televizyon haberleri */
'use strict';

/* ---------- rakip logoları (parodi) ---------- */
function rivalLogo(id,cls){
 const W=`<svg viewBox="0 0 64 64" class="${cls||'rlg'}" aria-hidden="true">`;
 switch(id){
  case 'closed':return W+`<rect x="2" y="2" width="60" height="60" rx="16" fill="#111"/>${[0,60,120].map(a=>`<ellipse cx="32" cy="32" rx="20" ry="9" fill="none" stroke="#fff" stroke-width="4.5" transform="rotate(${a} 32 32)"/>`).join('')}<rect x="25" y="30" width="14" height="12" rx="2.5" fill="#ffc23c" stroke="#111" stroke-width="2"/><path d="M28 30 v-4 a4 4 0 0 1 8 0 v4" fill="none" stroke="#ffc23c" stroke-width="3"/></svg>`;
  case 'gugil':return W+`<rect x="2" y="2" width="60" height="60" rx="16" fill="#fff" stroke="#e5e7eb" stroke-width="2"/><path d="M47 22 A18 18 0 0 0 16 24" stroke="#ea4335" stroke-width="8" fill="none"/><path d="M16 24 A18 18 0 0 0 16 40" stroke="#fbbc05" stroke-width="8" fill="none"/><path d="M16 40 A18 18 0 0 0 47 43" stroke="#34a853" stroke-width="8" fill="none"/><path d="M47 43 A18 18 0 0 0 50 32 H33" stroke="#4285f4" stroke-width="8" fill="none"/><circle cx="52" cy="14" r="3.5" fill="#4285f4" opacity=".0"/></svg>`;
  case 'ydeka':return W+`<rect x="2" y="2" width="60" height="60" rx="16" fill="#0b0b0f"/><path d="M14 12 L32 34 L50 12 M32 34 V54" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="square"/><path d="M12 14 L30 36 M48 50 L54 52" stroke="#ff2d55" stroke-width="2.5" opacity=".9"/><path d="M18 10 L34 30" stroke="#00e5ff" stroke-width="2" opacity=".8"/></svg>`;
  case 'deep':return W+`<rect x="2" y="2" width="60" height="60" rx="16" fill="#4d6bfe"/><path d="M12 34 C12 24 22 20 32 20 C44 20 52 26 51 36 C50 44 42 48 32 48 C20 48 12 44 12 34 Z" fill="#fff"/><path d="M50 32 C56 26 60 28 59 32 C60 37 56 38 50 37" fill="#fff"/><circle cx="23" cy="32" r="2.6" fill="#4d6bfe"/><path d="M18 40 Q26 44 34 40" stroke="#4d6bfe" stroke-width="2.4" fill="none"/><path d="M30 18 L32 10 L34 18" stroke="#bcd0ff" stroke-width="2.5" fill="none"/><path d="M28 56 L32 51 L36 56" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
 }
 return '';
}
G.rivalLogo=rivalLogo;

/* ---------- ofis ---------- */
const OFC_BG=[['#a8a39a','#8b867d'],['#c86b4a','#a95a3e'],['#e9eef5','#cfd8e6'],['#26283a','#1a1b28'],['#f1d6a6','#d8b57c'],['#141327','#0c0b1a']];
const BOARD_TXT=[['AGI: 2 HAFTA','(geçen ay da 2 hafta)'],['AGI: 2 HAFTA','KÂR: ???'],['AGI: 2 HAFTA','toplantı > iş'],['AGI: 2 HAFTA','GPU GPU GPU'],['AGI: 2 HAFTA','kum = gelecek'],['AGI: 2 HAFTA','yerçekimi: opsiyonel']];
const BANNER=['DÜNYAYI DEĞİŞTİRECEĞİZ (KİRAYI ÖDEYİNCE)','İNSANLIĞI DEĞİŞTİRİYORUZ','İNSANLIĞI DEĞİŞTİRİYORUZ · ÖĞLE YEMEĞİ 12:30','İNSANLIĞI DEĞİŞTİRİYORUZ (ÇEYREK SONUNA KADAR)','İNSANLIĞI DEĞİŞTİRİYORUZ · KUM YASAK','İNSANLIĞI YÖRÜNGEDEN DEĞİŞTİRİYORUZ'];

function nested(svg,x,y,w){return svg.replace(/^<svg viewBox="([^"]+)"[^>]*>/,`<svg x="${x}" y="${y}" width="${w}" height="${w}" viewBox="$1">`)}
function svgImg(k,x,y,w,cls){return `<image href="${IMGP}${k}.webp" x="${x}" y="${y}" width="${w}" height="${w}"${cls?` class="${cls}"`:''}/>`}

function office(s,o){
 o=o||{};
 const t=Math.max(0,Math.min(5,(o.tier!=null?o.tier:tierOf(s))|0)),popped=!!s.popped;
 const hc=heads(s),gpu=gpuCount(s),mor=s.morale==null?70:s.morale;
 const bg=OFC_BG[t],lc=(s.co.logo&&s.co.logo.c1)||'#ff5a3c';
 let v=`<svg viewBox="0 0 400 250" class="ofsv" preserveAspectRatio="xMidYMid slice" aria-hidden="true">`;
 /* duvar */
 v+=`<rect width="400" height="250" fill="${bg[0]}"/>`;
 if(t===0)v+=[...Array(9)].map((_,i)=>`<rect x="0" y="${i*18}" width="400" height="2" fill="${bg[1]}" opacity=".6"/>`).join('');
 if(t===1)v+=[...Array(10)].map((_,r)=>[...Array(14)].map((_,c)=>`<rect x="${c*30+(r%2?15:0)-15}" y="${r*16}" width="28" height="14" rx="1.5" fill="${r*7%3?bg[1]:'#b9624a'}" opacity=".55"/>`).join('')).join('');
 if(t===3||t===5)v+=`<rect y="0" width="400" height="160" fill="url(#ofg${t})"/><defs><linearGradient id="ofg${t}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2d7a"/><stop offset="1" stop-color="${bg[0]}"/></linearGradient></defs>`;
 /* pencere / dış görünüm */
 if(t>=1){
  const wx=t===2?18:24,ww=t===2?150:110;
  v+=`<rect x="${wx}" y="30" width="${ww}" height="72" rx="4" fill="${t===5?'#06051a':t===4?'#ffd79a':'#a9dcff'}" stroke="#2b2140" stroke-width="3"/>`;
  if(t===5)v+=[...Array(14)].map((_,i)=>`<circle cx="${wx+8+((i*37)%(ww-10))}" cy="${36+((i*23)%60)}" r="${i%3?1:1.8}" fill="#fff"/>`).join('')+`<circle cx="${wx+ww-26}" cy="72" r="20" fill="#4d8bff"/><path d="M${wx+ww-40} 68 q8 -8 16 0 t12 4" stroke="#7fd36a" stroke-width="5" fill="none"/>`;
  else if(t===4)v+=`<path d="M${wx} 102 q30 -26 60 -8 t50 -10 V102Z" fill="#e8b46a"/><circle cx="${wx+86}" cy="48" r="10" fill="#fff3b0"/>`;
  else v+=[...Array(7)].map((_,i)=>{const h=18+((i*29)%38);return `<rect x="${wx+4+i*(ww/7)}" y="${102-h}" width="${ww/7-4}" height="${h}" fill="#7d8fb3"/>`+[0,1,2].map(j=>`<rect x="${wx+8+i*(ww/7)}" y="${106-h+j*9}" width="4" height="4" fill="#fff6c9"/>`).join('')}).join('');
  v+=`<path d="M${wx+ww/2} 30 V102 M${wx} 66 H${wx+ww}" stroke="#2b2140" stroke-width="3"/>`;
 }else{
  /* garaj kapısı ve araba */
  v+=`<rect x="14" y="26" width="150" height="110" rx="4" fill="#cfcac0" stroke="#2b2140" stroke-width="3"/>`+[...Array(7)].map((_,i)=>`<path d="M14 ${40+i*14} H164" stroke="#a39d90" stroke-width="2"/>`).join('');
  v+=`<g transform="translate(30 96)"><path d="M0 30 C0 14 16 4 40 4 C62 4 74 12 86 22 L110 26 C120 28 124 34 122 42 H0 Z" fill="#e8452c" stroke="#2b2140" stroke-width="3"/><path d="M44 8 L74 22 H40 Z" fill="#bde3ff" stroke="#2b2140" stroke-width="2"/><circle cx="24" cy="42" r="10" fill="#333" stroke="#2b2140" stroke-width="3"/><circle cx="96" cy="42" r="10" fill="#333" stroke="#2b2140" stroke-width="3"/><text x="60" y="38" font-size="8" font-weight="700" fill="#fff" text-anchor="middle">SATILIK</text></g>`;
 }
 /* logo + isim */
 const lx=t===2?192:t===0?196:150;
 v+=`<g transform="translate(${lx} 28)"><rect width="${t===0?100:110}" height="34" rx="9" fill="#fff" stroke="#2b2140" stroke-width="3"/><circle cx="17" cy="17" r="13" fill="${lc}"/>${svgImg((s.co.logo&&s.co.logo.sy)||'l_brain',6,6,22)}<text x="36" y="22" font-family="Space Grotesk,Inter,sans-serif" font-weight="800" font-size="10" fill="#1b1733" textLength="${t===0?58:68}" lengthAdjust="spacingAndGlyphs">${esc(s.co.name.slice(0,16))}</text></g>`;
 /* beyaz tahta */
 const bt=BOARD_TXT[t];
 v+=`<g transform="translate(${t===0?204:150} 70) rotate(-2)"><rect width="88" height="56" rx="3" fill="#fff" stroke="#2b2140" stroke-width="3"/><text x="44" y="20" font-size="11" font-weight="800" fill="#e8452c" text-anchor="middle" font-family="Inter,sans-serif">${bt[0]}</text><text x="44" y="36" font-size="7.5" fill="#2f5bff" text-anchor="middle" font-family="Inter,sans-serif">${bt[1]}</text><path d="M10 50 l14 -3 l10 2 l16 -5 l10 2 l18 -7" stroke="#16a34a" stroke-width="2" fill="none"/></g>`;
 /* pankart */
 const bn=popped?'SATILIK: TECRÜBELİ PUF':BANNER[t];
 v+=`<g transform="translate(8 3)"><path d="M0 0 H${t===0?178:280} L${t===0?174:276} 9 L${t===0?178:280} 18 H0 L4 9 Z" fill="${popped?'#888':'#ffc23c'}" stroke="#2b2140" stroke-width="2.5"/><text x="${t===0?89:140}" y="12.5" font-size="${t===0?6.6:7.6}" font-weight="800" fill="#2b2140" text-anchor="middle" font-family="Inter,sans-serif" textLength="${t===0?164:262}" lengthAdjust="spacingAndGlyphs">${bn}</text></g>`;
 /* televizyon */
 v+=`<g transform="translate(300 28)"><rect x="-3" y="-3" width="92" height="60" rx="7" fill="#1a1a22" stroke="#2b2140" stroke-width="3"/><rect x="3" y="3" width="80" height="48" rx="3" fill="#0f2a5c"/><path d="M36 57 L30 66 M50 57 L56 66" stroke="#2b2140" stroke-width="3"/><circle cx="80" cy="0" r="2" fill="#e8452c" class="ofled"/></g>`;
 /* zemin */
 v+=`<rect y="160" width="400" height="90" fill="${t===0?'#8d8a84':t===1?'#9b6b45':t===2?'#d9c7a4':t===3?'#3b3e52':t===4?'#e4c48e':'#2e2b4f'}"/>`;
 if(t===1||t===2)v+=[...Array(8)].map((_,i)=>`<path d="M${i*55} 160 L${i*55-30} 250" stroke="#000" stroke-opacity=".08" stroke-width="2"/>`).join('');
 v+=`<rect y="158" width="400" height="5" fill="#2b2140" opacity=".25"/>`;
 /* sunucu rafı */
 if(gpu>0){
  const nr=Math.min(3,1+Math.floor(Math.log10(Math.max(1,gpu))/1.5));
  for(let r=0;r<nr;r++){const x=360-r*26;v+=`<g transform="translate(${x} 96)"><rect width="22" height="84" rx="3" fill="#2a2d3a" stroke="#2b2140" stroke-width="2.5"/>${[...Array(8)].map((_,i)=>`<rect x="3" y="${5+i*10}" width="16" height="6" rx="1" fill="#3c4152"/><circle cx="16" cy="${8+i*10}" r="1.6" fill="${i%3?'#36c26b':'#38bdf8'}" class="ofled" style="animation-delay:-${(i*.37+r*.21).toFixed(2)}s"/>`).join('')}</g>`}
  if(gpu>2000)v+=`<text x="330" y="92" font-size="7" fill="#fff" font-family="Inter,sans-serif" text-anchor="middle" opacity=".8">sıcak · dokunma</text>`;
 }
 /* aksesuarlar */
 if(t===0){v+=`<g transform="translate(176 172)"><rect width="46" height="6" rx="2" fill="#7a5130"/><path d="M6 6 V32 M40 6 V32" stroke="#5a3a20" stroke-width="4"/>${svgImg('dolma',8,-26,30)}</g><path d="M40 232 q20 -10 40 4 t40 -2" stroke="#ff8a3c" stroke-width="4" fill="none"/><text x="60" y="246" font-size="7" fill="#2b2140" font-family="Inter,sans-serif">uzatma kablosu ×7</text>`}
 if(t>=1&&!popped)v+=`<g transform="translate(20 168)"><rect width="22" height="34" rx="4" fill="#d9e6f2" stroke="#2b2140" stroke-width="2.5"/><rect x="4" y="5" width="14" height="10" rx="2" fill="#2b2140"/><text x="11" y="28" font-size="5" text-anchor="middle" fill="#2b2140" font-family="Inter,sans-serif" font-weight="700">KAHVE</text></g>`;
 if(t>=2&&!popped)v+=`<ellipse cx="36" cy="234" rx="22" ry="12" fill="#ff5a8a" stroke="#2b2140" stroke-width="2.5"/><g transform="translate(330 222)"><rect width="56" height="26" rx="3" fill="#16a34a" stroke="#2b2140" stroke-width="2.5"/><path d="M28 0 V26" stroke="#fff" stroke-width="2"/><circle cx="12" cy="-6" r="3" fill="#fff" stroke="#2b2140" stroke-width="1.5"/></g>`;
 if(t>=3&&!popped)v+=`<g transform="translate(240 176)"><rect width="18" height="30" rx="8" fill="#c7f0d8" stroke="#2b2140" stroke-width="2.5"/><text x="9" y="20" font-size="4.6" text-anchor="middle" fill="#2b2140" font-family="Inter,sans-serif" font-weight="700">KOMBU</text></g>`;
 /* çalışanlar */
 /* çalışanlar: sen + gerçekten işe aldıkların, her biri kendi masasında */
 const slots=t===0?[[250,188],[316,188],[200,214]]:[[110,186],[176,186],[242,186],[308,186],[78,216],[144,216],[210,216],[276,216]];
 const crew=[{me:1}].concat((s.staff||[]).map(p=>({p})));
 const nw=Math.min(slots.length,crew.length);
 const sleepers=mor<40?3:mor<60?1:0;
 let tags='';
 for(let i=0;i<nw;i++){
  const [x,y]=slots[i],c=crew[i],zz=!c.me&&i<=sleepers&&!popped;
  const cfg=c.me?toonOf('sen',s):workerCfg(c.p.look);
  v+=`<g class="ofw${zz?' slp':''}" style="animation-delay:-${(i*.6).toFixed(1)}s">${nested(toonSVG(cfg,zz?'calm':i%3===1?'grin':undefined),x-26,y-48,50)}</g>`;
  v+=`<g transform="translate(${x-28} ${y})"><rect width="56" height="8" rx="2" fill="${t===0?'#7a5130':'#f4f4f6'}" stroke="#2b2140" stroke-width="2.5"/><path d="M5 8 V30 M51 8 V30" stroke="#2b2140" stroke-width="3"/><rect x="30" y="-15" width="22" height="14" rx="2" fill="#1d1d26" stroke="#2b2140" stroke-width="2"/><rect x="32" y="-13" width="18" height="10" fill="${i%2?'#38bdf8':'#a78bfa'}" class="ofscr"/><path d="M41 -1 V1" stroke="#2b2140" stroke-width="2"/></g>`;
  const lb=c.me?'SEN':(c.p.n||'').toUpperCase().slice(0,8);
  tags+=`<g transform="translate(${x} ${y+21})"><rect x="-20" y="-7" width="40" height="11" rx="5" fill="${c.me?'#ff5a3c':'#fff'}" stroke="#2b2140" stroke-width="1.5"/><text y="1.5" font-size="6.5" font-weight="800" text-anchor="middle" fill="${c.me?'#fff':'#2b2140'}" font-family="Inter,sans-serif">${esc(lb)}</text></g>`;
  if(zz)v+=`<text x="${x-2}" y="${y-44}" font-size="9" font-weight="800" fill="#5b4bff" class="ofz" font-family="Inter,sans-serif">Zzz</text>`;
 }
 v+=tags;
 if(crew.length>nw)v+=`<g transform="translate(352 210)"><circle r="18" fill="#5b4bff" stroke="#2b2140" stroke-width="2.5"/><text y="5" font-size="13" font-weight="800" text-anchor="middle" fill="#fff" font-family="Inter,sans-serif">+${crew.length-nw}</text></g>`;
 if(popped)v+=`<g transform="translate(250 188)"><rect width="34" height="26" fill="#d8b27a" stroke="#2b2140" stroke-width="2.5"/><path d="M0 8 H34" stroke="#2b2140" stroke-width="2"/><rect x="40" y="6" width="30" height="20" fill="#d8b27a" stroke="#2b2140" stroke-width="2.5"/></g>`;
 v+=`</svg>`;
 /* televizyon yazısı (HTML, kayar haber) */
 const nw2=(s.news||[]).slice(0,4).map(x=>x.t);
 const tick=nw2.length?nw2.join('  •  '):'Kimse senden bahsetmiyor. Şimdilik.';
 const rv=(s.rivals||[]).slice().sort((a,b)=>b.hype-a.hype)[0];
 return `<div class="ofc t${t}${popped?' pop':''}">${v}<div class="otv"><div class="otl">${rv?rivalLogo(rv.id,'otr'):''}<b>CANLI</b></div><div class="otk"><span>${esc(tick)}</span></div></div>${popped?'<div class="kira">KİRALIK</div>':''}<span class="sct">${SC_TXT[t]}</span></div>`;
}
G.office=office;

/* ---------- ay sonu: akşam haberleri ---------- */
function tvNews(s,items){
 const it=(items||[]).slice(0,3);
 if(!it.length)return '';
 return `<div class="tvn"><div class="tvs"><div class="tva">${P('ann',s,'grin')}</div><div class="tvh"><span>AKŞAM HABERLERİ</span><b>${esc(it[0])}</b></div><div class="tvb">SON DAKİKA</div></div>${it.length>1?`<ul>${it.slice(1).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}</div>`;
}
G.tvNews=tvNews;
