/* AGI'ye Az Kaldı v0.11 (Deney 17) — ofis sahneleri: Kadıköy, Maslak, Teknopark, Kampüs.
   Garajdaki taslak çiziminin (AGI-Arayuz.html, taslak.js studio) düz illüstrasyon dilinde. Masalar çalışan sayısıyla dolar,
   sunucu ışıkları makine sayısıyla yanar, tahtadaki yazı çağa göre değişir. Yönetim koltukları sahnenin altında: CEO sensin, CTO Cem olabilir.
   arayuz.js'ten sonra yüklenir. */
'use strict';
if(G.TASLAK&&G.HFT){
const K='#3a2a47';
const SKIN=['#ffc296','#f7b182','#e0a070','#c98a5c','#a86f48','#ffd8b8'];
const HAIR=['#342846','#5a3825','#2b2233','#8a5a3c','#c9a66b','#1d1a24','#b24a3a'];
const SHIRT=['#7c6af0','#ff7749','#34ad80','#ffb25f','#5ab0e8','#e5609a','#4d6bfe','#9b7bd8'];
const pickL=(A,n)=>A[Math.abs(n|0)%A.length];
/* oturan biri ve masası: x masanın ortası, y masa üstü, k ölçek */
function masa(x,y,k,L,bos){const sk=pickL(SKIN,L),hr=pickL(HAIR,L>>3),sh=pickL(SHIRT,L>>6),hs=(L>>9)%3;
 let v=`<g transform="translate(${x} ${y}) scale(${k})" stroke="${K}" stroke-width="3.2" stroke-linejoin="round">`;
 if(!bos){v+=`<path d="M8 2q-2-24 18-27h14q18 3 17 27z" fill="${sh}"/><circle cx="33" cy="-38" r="12" fill="${sk}"/>`+
  (hs===0?`<path d="M21-40q-1-16 13-16 13 0 12 15-5-7-13-6-7 0-12 7z" fill="${hr}"/>`:hs===1?`<path d="M20-36q-4-20 14-21 16 0 14 22l-3-9q-10 3-22-1z" fill="${hr}"/><path d="M20-38q-3 14 3 18" fill="none" stroke="${hr}" stroke-width="5"/>`:`<path d="M21-42q4-14 15-13 11 2 10 13z" fill="${hr}"/>`)}
 else v+=`<path d="M14 2v-22q0-6 8-6h20q8 0 8 6V2" fill="#5b4a73" opacity=".55"/>`;
 v+=`<rect x="-42" y="-30" width="40" height="26" rx="4" fill="#3e345a"/><rect x="-38" y="-26" width="32" height="18" rx="2" fill="#202343"/>`+
  `<path d="M-34-21h10m3 0h9m-22 5h17" stroke="${bos?'#4a4570':'#70e7c2'}" stroke-width="2.2"/><path d="M-22-4v4" stroke-width="4"/>`+
  `<rect x="-52" y="0" width="104" height="8" rx="3" fill="#e88c56"/><path d="M-44 8v24M44 8v24" stroke="#654366" stroke-width="6"/></g>`;
 return v}
function sunucu(x,y,n,max,h=86){let v=`<g stroke="${K}" stroke-width="3.5"><rect x="${x}" y="${y}" width="58" height="${h}" rx="6" fill="#493a61"/><rect x="${x+6}" y="${y+6}" width="46" height="${h-12}" rx="3" fill="#282342"/></g>`;
 const rows=Math.floor((h-16)/9);for(let i=0;i<rows*3;i++){const on=i<Math.round(n/Math.max(1,max)*rows*3);const cx=x+15+(i%3)*14,cy=y+13+Math.floor(i/3)*9;v+=`<rect x="${cx-4}" y="${cy-2}" width="9" height="4" rx="2" fill="${on?(i%5===0?'#ffd06e':'#7be4cb'):'#3d3657'}"/>`}
 return v}
const TAHTA=['AGI ≈ 2 HAFTA','AGI ≈ 2 HAFTA','HER ŞEY SOHBET','AJANLAR İŞBAŞI','UYUM BELGESİ?','BALON DEĞİL!','ELEKTRİK %300','AGI ≈ 2 GÜN','AGI ≈ ŞİMDİ'];
function tahta(x,y,s,rot=-3,w=150){const c=G.cagOf?cagOf(s):0,t=s.a2?'AGI: BİZDE':TAHTA[c];
 return `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="3" y="5" width="${w}" height="70" rx="5" fill="#584362"/><rect width="${w}" height="69" rx="5" fill="#fff4dc" stroke="${K}" stroke-width="4.5"/>
 <path d="M14 53l17-8 21 6 18-10 11 6 ${w-100} -13" fill="none" stroke="#008574" stroke-width="3.5" stroke-linejoin="round"/>
 <text x="${w/2}" y="27" text-anchor="middle" font-size="${t.length>12?15:17}" font-weight="700" font-family="Inter,Arial" fill="#dc4e35">${t}</text></g>`}
function kedi(x,y){return `<g stroke="${K}" stroke-width="3" stroke-linejoin="round"><path d="M${x} ${y}q29-20 39-10l2-17 9 9 15-7-3 18q2 13-20 14h-40z" fill="#ffa559"/><path d="M${x+4} ${y+3}q-28 4-20-10" fill="none" stroke="#f39756" stroke-width="6" stroke-linecap="round"/></g>`}
function bitki(x,y,k=1){return `<g transform="translate(${x} ${y}) scale(${k})" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"><path d="M7 2q-21-45-4-32 11 8 11 21-1-43 13-32 6 8-6 34 15-23 22-13 4 11-26 25" stroke="#1d554d" fill="#34ad80"/><path d="M0 0h34l-6 22H6z" fill="#da7356"/></g>`}
function cerceve(id,bg,body){return `<svg class="studio ofsc of${id}" viewBox="0 0 640 296" role="img" aria-label="${esc((OFFICES[id]||{}).n||'Ofis')}" xmlns="http://www.w3.org/2000/svg">${bg}${body}</svg>`}
const ZEMIN=(a,b)=>`<defs><linearGradient id="oz${a.slice(1)}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><path fill="url(#oz${a.slice(1)})" d="M0 239h640v57H0z"/><path d="M0 253h640M0 277h640M60 239l-30 57m164-57-11 57m248-57 14 57m115-57 28 57" stroke="#00000018" stroke-width="2"/>`;
function insanlar(s,slots){const st=s.staff||[];let v='';const L=slots.slice().sort((a,b)=>a[1]-b[1]);
 /* önce arka sıra, sonra ön */
 L.forEach(([x,y,k],i)=>{const p=st[i];v+=masa(x,y,k,p?(p.look||p.id*997+13):0,!p)});
 const fazla=st.length-slots.length;if(fazla>0)v+=`<g><rect x="560" y="20" width="66" height="34" rx="17" fill="#231936d9"/><text x="593" y="43" text-anchor="middle" font-size="16" font-weight="700" font-family="Inter,Arial" fill="#fff">+${fazla}</text></g>`;
 return v}

/* ---------- 1 · Kadıköy: kiralık küçük ofis, tuğla duvar, vapur manzarası ---------- */
function kadikoy(s){
 const bg=`<defs><linearGradient id="kd_w" x2="0" y2="1"><stop stop-color="#b3604a"/><stop offset="1" stop-color="#e09a78"/></linearGradient><linearGradient id="kd_s" x2="0" y2="1"><stop stop-color="#7fb8e6"/><stop offset=".6" stop-color="#bfe0f2"/><stop offset="1" stop-color="#ffe2b0"/></linearGradient></defs>
 <path fill="url(#kd_w)" d="M0 0h640v250H0z"/>${[...Array(9)].map((_,i)=>`<path d="M0 ${24+i*24}h640" stroke="#9c4f3c" stroke-width="2" opacity=".45"/>`).join('')}${[...Array(18)].map((_,i)=>`<path d="M${(i*40+(i%2)*20)%640} ${24+(i%9)*24}v24" stroke="#9c4f3c" stroke-width="2" opacity=".35"/>`).join('')}
 <rect x="26" y="26" width="214" height="140" rx="5" fill="#4a3346"/><path fill="url(#kd_s)" d="M34 33h198v125H34z"/>
 <path d="M34 120h198v38H34z" fill="#4f8fc6"/><path d="M34 128q50-6 99 0t99 0" stroke="#bfe0f2" stroke-width="3" fill="none"/>
 <g stroke="${K}" stroke-width="2.6" stroke-linejoin="round"><path d="M70 118h70l-8 10H78z" fill="#fff"/><path d="M84 108h40v10H84z" fill="#fff"/><path d="M100 98h8v10h-8z" fill="#e8553f"/></g>
 <path d="M160 120V84h8V70l6-8 6 8v14h18V70l6-8 6 8v14h8v36z" fill="#c9a07a" stroke="${K}" stroke-width="2.4"/>
 <path stroke="#3d2b3f" stroke-width="7" d="M133 30v131M31 92h205"/><path fill="#ffb07e" d="M20 160h226v9H20z"/>
 <circle cx="70" cy="60" r="16" fill="#fff3c0"/>
 <g stroke="${K}" stroke-width="3.5"><path d="M268 0v38" /><path d="M248 38h40l-6 20h-28z" fill="#34ad80"/><path d="M252 58q-12 22 4 34m24-34q12 22-4 34" fill="none" stroke="#1d554d" stroke-width="4"/></g>
 ${ZEMIN('#7a4a52','#5a3842')}`;
 const body=tahta(440,40,s)+`<g stroke="${K}" stroke-width="3.5"><rect x="590" y="150" width="34" height="62" rx="5" fill="#d7c3a5"/><path d="M596 150v-14h22v14" fill="#c43c2c"/><rect x="598" y="172" width="18" height="12" rx="2" fill="#fff8"/></g>`+
  `<text x="607" y="232" text-anchor="middle" font-size="11" font-family="Inter,Arial" fill="#fff" opacity=".85">çay</text>`+
  insanlar(s,[[330,200,.95],[470,200,.95],[260,250,1.05],[470,252,1.05]])+kedi(560,262);
 return cerceve(1,bg,body)}

/* ---------- 2 · Maslak: plaza katı, cam cephe, gökdelenler ---------- */
function maslak(s){
 const bg=`<defs><linearGradient id="ms_w" x2="0" y2="1"><stop stop-color="#dfe6f2"/><stop offset="1" stop-color="#c9d3e6"/></linearGradient><linearGradient id="ms_s" x2="0" y2="1"><stop stop-color="#9fb3e8"/><stop offset="1" stop-color="#f6d7c2"/></linearGradient></defs>
 <path fill="url(#ms_w)" d="M0 0h640v250H0z"/><path fill="url(#ms_s)" d="M20 18h600v160H20z"/>
 ${[[40,70,46],[96,40,38],[140,90,50],[200,30,42],[250,64,56],[318,20,40],[364,80,48],[420,46,44],[470,96,52],[530,36,46],[580,70,40]].map(([x,y,w],i)=>`<rect x="${x}" y="${y}" width="${w}" height="${178-y}" fill="${i%2?'#8794c4':'#a4aedb'}"/>${[...Array(Math.floor((178-y)/14))].map((_,j)=>`<path d="M${x+6} ${y+10+j*14}h${w-12}" stroke="#d8def5" stroke-width="3" stroke-dasharray="5 4" opacity=".7"/>`).join('')}`).join('')}
 <path d="M20 18h600v160H20z" fill="none" stroke="#4b5675" stroke-width="6"/>${[120,220,320,420,520].map(x=>`<path d="M${x} 18v160" stroke="#4b5675" stroke-width="5"/>`).join('')}<path d="M20 98h600" stroke="#4b5675" stroke-width="4"/>
 <path fill="#b8c2d8" d="M0 178h640v12H0z"/>${ZEMIN('#9aa3bd','#7f88a6')}`;
 const body=`<g stroke="${K}" stroke-width="3.5"><rect x="512" y="196" width="104" height="10" rx="3" fill="#2f8f6a"/><path d="M564 196v-12" /><path d="M524 206v30m80-30v30" stroke-width="5"/><circle cx="540" cy="190" r="5" fill="#fff"/></g>`+
  tahta(250,26,s,-2,140)+insanlar(s,[[120,198,.85],[250,198,.85],[380,198,.85],[90,252,1],[240,252,1],[400,252,1]])+bitki(586,224,.9);
 return cerceve(2,bg,body)}

/* ---------- 3 · Teknopark: geniş açık ofis, camlı sunucu odası ---------- */
function teknopark(s){const n=hwCount(s);
 const bg=`<defs><linearGradient id="tp_w" x2="0" y2="1"><stop stop-color="#3a3d66"/><stop offset="1" stop-color="#5b5a8c"/></linearGradient></defs>
 <path fill="url(#tp_w)" d="M0 0h640v250H0z"/>
 <rect x="410" y="22" width="216" height="200" rx="8" fill="#21223a"/><rect x="418" y="30" width="200" height="186" rx="4" fill="#2c2f52"/>
 <path d="M418 30h200v186H418z" fill="#9fd8ff" opacity=".08"/><path d="M436 40l40 170M520 40l40 170" stroke="#fff" stroke-width="5" opacity=".07"/>
 <rect x="18" y="20" width="370" height="34" rx="8" fill="#ff7749" stroke="${K}" stroke-width="4"/>
 <text x="203" y="43" text-anchor="middle" font-size="15" font-weight="700" font-family="Inter,Arial" fill="#fff">İNSANLIĞI DEĞİŞTİRİYORUZ · ÖĞLE 12:30</text>
 ${ZEMIN('#45466e','#33345a')}`;
 const body=sunucu(428,48,n,36,160)+sunucu(494,48,n-12,36,160)+sunucu(560,48,n-24,36,160)+
  `<text x="518" y="236" text-anchor="middle" font-size="12" font-weight="700" font-family="Inter,Arial" fill="#c8c6f0">SUNUCU ODASI · ${n} makine</text>`+
  tahta(30,70,s,-3,130)+insanlar(s,[[220,190,.8],[330,190,.8],[110,206,.85],[60,252,1],[180,252,1],[300,252,1],[420,256,1],[540,256,1]]);
 return cerceve(3,bg,body)}

/* ---------- 4 · Kampüs: avlulu bina, asma kat, LED duvar ---------- */
function kampus(s){const n=hwCount(s);
 const bg=`<defs><linearGradient id="kp_w" x2="0" y2="1"><stop stop-color="#f3dcae"/><stop offset="1" stop-color="#f8ecd4"/></linearGradient><linearGradient id="kp_s" x2="0" y2="1"><stop stop-color="#8ad0ee"/><stop offset="1" stop-color="#d9f2e2"/></linearGradient></defs>
 <path fill="url(#kp_w)" d="M0 0h640v250H0z"/>
 <path d="M30 150V70q0-50 80-50t80 50v80z" fill="url(#kp_s)" stroke="${K}" stroke-width="5"/><path d="M110 20v130M30 84h160" stroke="${K}" stroke-width="4"/>
 ${[[60,128],[96,118],[150,126]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="16" fill="#3fae7c" stroke="#1d554d" stroke-width="3"/><path d="M${x} ${y+14}v10" stroke="#6b4a3a" stroke-width="4"/>`).join('')}
 <path d="M0 96h640" stroke="#c99a64" stroke-width="6"/><path d="M200 96h440v8H200z" fill="#e3b77e" stroke="${K}" stroke-width="3"/>${[...Array(22)].map((_,i)=>`<path d="M${206+i*20} 74v22" stroke="${K}" stroke-width="2.5"/>`).join('')}<path d="M200 74h440" stroke="${K}" stroke-width="3"/>
 ${[250,330,410,520].map((x,i)=>`<circle cx="${x}" cy="62" r="7" fill="${pickL(SKIN,i)}" stroke="${K}" stroke-width="2.5"/><path d="M${x-8} 76q0-8 8-8t8 8" fill="${pickL(SHIRT,i+2)}" stroke="${K}" stroke-width="2.5"/>`).join('')}
 <rect x="222" y="116" width="190" height="96" rx="8" fill="#1f2340" stroke="${K}" stroke-width="5"/>
 <path d="M236 192l26-18 24 8 26-22 22 10 30-26 30 6" fill="none" stroke="#7be4cb" stroke-width="4" stroke-linejoin="round"/><text x="317" y="140" text-anchor="middle" font-size="14" font-weight="700" font-family="Inter,Arial" fill="#ffd06e">${G.cagOf&&cagOf(s)>=7?'AGI İLERLEME %'+Math.min(99,Math.round((s.model&&s.model.q)||0)):'KULLANICI ↑'}</text>
 ${ZEMIN('#d6b58a','#c29d72')}`;
 const body=sunucu(560,118,n,60,100)+tahta(430,120,s,-2,110)+
  `<g stroke="${K}" stroke-width="3.5"><rect x="22" y="196" width="30" height="40" rx="8" fill="#e8eef8"/><circle cx="37" cy="186" r="12" fill="#e8eef8"/><rect x="30" y="181" width="14" height="6" rx="3" fill="#5ab0e8"/></g>`+
  insanlar(s,[[120,200,.8],[230,200,.8],[340,200,.8],[80,254,1],[200,254,1],[320,254,1],[440,256,1],[560,256,1]])+bitki(600,226,.9);
 return cerceve(4,bg,body)}

G.ofisSahne=function(s){const o=s.office|0;return o===1?kadikoy(s):o===2?maslak(s):o===3?teknopark(s):o>=4?kampus(s):''};
/* yönetim koltukları: CEO sen; diğerleri işe alındıysa dolu */
G.ofisYonetim=function(s){if(!s.office&&!(s.exec&&Object.keys(s.exec).length))return '';
 const sira=['cto','coo','cpo','cmo','ik'];const E=G.EXEC||{};
 const kol=(etiket,ad,yuz,bos,cls='')=>`<span class="ofk${bos?' bos':''} ${cls}"><span class="ofky">${yuz}</span><span><b>${etiket}</b><small>${esc(ad)}</small></span></span>`;
 let h=kol('CEO','Sen',avatar(s.f.look,{logo:s.co.logo}),false,'ceo');
 for(const k of sira){if(!E[k])continue;const x=s.exec&&s.exec[k];if(x)h+=kol(E[k].k,x.n,x.cem?P('cem',s):avatar(x.look),false,x.cem?'cem':'');else if(E[k].req(s))h+=kol(E[k].k,'boş koltuk','<i>+</i>',true)}
 return `<div class="ofyon" aria-label="Yönetim">${h}</div>`};
const CSSOF=`
body.tk #main .pic .ofsc{display:block;width:100%;height:auto}
body.tk #main .ofyon{position:absolute;left:8px;right:8px;bottom:8px;display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;z-index:3}
body.tk #main .ofyon::-webkit-scrollbar{display:none}
body.tk #main .ofk{flex:none;display:flex;align-items:center;gap:6px;background:#231936e0;border:1px solid #ffffff29;color:#fff;border-radius:30px;padding:3px 10px 3px 3px;font-size:11px;line-height:1.15}
body.tk #main .ofk b{display:block;font-size:11px}
body.tk #main .ofk small{display:block;font-size:10px;color:#d8d2ee;max-width:84px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
body.tk #main .ofky{width:26px;height:26px;border-radius:50%;overflow:hidden;display:grid;place-items:center;background:#ffffff22;flex:none}
body.tk #main .ofky svg,body.tk #main .ofky .por{width:100%;height:100%;display:block}
body.tk #main .ofky i{font-style:normal;font-weight:700;color:#fff}
body.tk #main .ofk.bos{background:#23193699;border-style:dashed}
body.tk #main .ofk.ceo{background:#5543d6e8}
body.tk #main .ofk.cem{background:#306966e8}
@media(max-height:620px) and (orientation:portrait),(max-height:505px) and (orientation:landscape){body.tk #main .ofyon{display:none}}
`;
const st=document.getElementById('arayuz16');if(st)st.textContent+=CSSOF;
}
