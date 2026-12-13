/* AGI'ye Az Kaldı — görseller: Fluent Emoji 3D (Microsoft, MIT) + küçük SVG grafikler */
'use strict';
let uid=0;
const esc=x=>String(x==null?'':x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const IMGP='img/';
const im=(k,cls,alt)=>`<img class="${cls||'e3'}" src="${IMGP}${k}.webp" alt="${esc(alt||'')}" draggable="false" decoding="async">`;

/* kurucu görünümü: p = kalıp (f1..f6), t = ten (0..5) */
const LOOKS=[['f1','Kod yazan'],['f2','Kod yazan'],['f3','Takım elbiseli'],['f4','Takım elbiseli'],['f5','Okulu bırakan'],['f6','Sakallı vizyoner']];
const PORT_BG={hala:'#ffd9a8',defne:'#bcd2ff',kerem:'#d7dbe6',zeynep:'#ffd0dc',bora:'#ffe08a',ultman:'#fff1b8',jen:'#c9f2d6',elron:'#cfd8e8',masa:'#ffe3a3',marc:'#ffd6c4',burrito:'#ffe6b3',deepsink:'#c7d6ff',macro:'#cde8ff',gen1:'#d9f5c9',gen2:'#e3ead3',gen3:'#fff0c2',gen4:'#d6e6ff',board:'#e6e1f0',kaan:'#d4e2ff',ayla:'#d6f3e0',mert:'#ffeccc',lin:'#d9dcf7',priya:'#ffd8c2',hans:'#d6e6ff',elif:'#e3d7ff'};
function moodBadge(m){return m==='sad'?'<i class="md">'+im('sad')+'</i>':m==='grin'?'<i class="md">'+im('grin')+'</i>':m==='shock'?'<i class="md">'+im('shock')+'</i>':''}
function avatar(L,o){
 o=o||{};L=L||{p:'f1',t:0};
 const k=(L.p||'f1')+'_'+(L.t||0);
 return `<span class="por" style="--pc:${L.bg||'#ffd36e'}">${im(k,'e3 pe')}${o.logo?`<i class="lb2">${logoInner(o.logo)}</i>`:''}${moodBadge(o.mood)}</span>`;
}
function P(id,s,mood){
 if(id==='nar'||!id)return '';
 if(id==='sen')return avatar(s&&s.f?s.f.look:null,{mood,logo:s&&s.co?s.co.logo:null});
 const k=PORT_BG[id]?id:'gen1';
 return `<span class="por" style="--pc:${PORT_BG[k]}">${im(k,'e3 pe')}${moodBadge(mood)}</span>`;
}
/* logo: sy = simge, c1 = renk */
const LOGO_SY=[['l_brain','Beyin'],['l_ball','Kristal küre'],['l_swirl','Girdap'],['l_bolt','Şimşek'],['l_uni','Tek boynuz'],['l_octo','Ahtapot'],['l_rocket','Roket'],['l_planet','Gezegen']];
const LOGO_C=['#ff5a3c','#2f5bff','#16a34a','#f59e0b','#7c3aed','#ec4899','#0ea5e9','#1d1a24'];
function logoInner(lg){lg=lg||{};const c=lg.c1||'#ff5a3c';return `<span class="lgo" style="--lc:${c}">${im(lg.sy||'l_brain','e3')}</span>`}
function logo(lg,name){return logoInner(lg)}

/* ikonlar */
const ICK={res:'R',ann:'ann',lobby:'lobby',price:'price',undo:'time',team:'team',press:'press',ypost:'ypost',math:'R',eng:'E',sales:'S',mkt:'M',law:'L'};
function ICON(k){return im(ICK[k]||k,'e3 ic3')}

/* sahne: t = 0 garaj, 1 ofis, 2 kampüs, 3 gigavat, 4 çöl, 5 yörünge; popped = ayılma sonrası (solgun) */
const SC_TXT=['Garaj','Ofis katı','Kampüs','Gigavat tesisi','Çöl üssü','Yörünge'];
function scene(t,name,lg,popped){
 t=Math.max(0,Math.min(5,t|0));
 const fl=popped?['down','sad','fly']:[['fly','chip','bolt'],['fly','chip','hype'],['fly','bolt','hype'],['bolt','fly','rocket'],['bolt','fly','crown'],['rocket','bolt','fly']][t];
 return `<div class="scn s${t}${popped?' pop':''}"><div class="sky"></div>${t===5?im('sc_night','e3 nig'):''}<div class="gnd"></div>
 ${im('sc'+t,'e3 mainb')}${fl.map((k,i)=>im(k,'e3 fl f'+i)).join('')}
 <div class="sgn">${logoInner(lg)}<b>${esc(name)}</b></div>${popped?'<div class="kira">KİRALIK</div>':''}<span class="sct">${SC_TXT[t]}</span></div>`;
}
function spark(arr,col,w=120,h=32,zero){
 const a=(arr||[]).slice(-24);if(a.length<2)return `<svg viewBox="0 0 ${w} ${h}" class="spark"></svg>`;
 let mn=Math.min(...a),mx=Math.max(...a);if(zero){mn=Math.min(0,mn);mx=Math.max(0,mx)}if(mx===mn)mx=mn+1;
 const X=i=>(i/(a.length-1)*(w-4)+2).toFixed(1),Y=v=>(h-3-(v-mn)/(mx-mn)*(h-6)).toFixed(1);
 const d=a.map((v,i)=>(i?'L':'M')+X(i)+' '+Y(v)).join('');
 const z=zero&&mn<0?`<path d="M2 ${Y(0)}H${w-2}" stroke="currentColor" stroke-opacity=".3" stroke-dasharray="3 3"/>`:'';
 return `<svg viewBox="0 0 ${w} ${h}" class="spark" aria-hidden="true">${z}<path d="${d}" fill="none" stroke="${col}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${X(a.length-1)}" cy="${Y(a[a.length-1])}" r="3" fill="${col}"/></svg>`;
}
function bars2(a,b,ca,cb,w=300,h=90){
 a=(a||[]).slice(-18);b=(b||[]).slice(-18);const n=Math.max(a.length,b.length);if(!n)return '';
 const mx=Math.max(1,...a,...b),bw=(w-8)/n;let s='';
 for(let i=0;i<n;i++){const x=4+i*bw,ha=(a[i]||0)/mx*(h-14),hb=(b[i]||0)/mx*(h-14);
  s+=`<rect x="${(x+1).toFixed(1)}" y="${(h-ha).toFixed(1)}" width="${(bw/2-1.5).toFixed(1)}" height="${ha.toFixed(1)}" rx="1.5" fill="${ca}"/><rect x="${(x+bw/2).toFixed(1)}" y="${(h-hb).toFixed(1)}" width="${(bw/2-1.5).toFixed(1)}" height="${hb.toFixed(1)}" rx="1.5" fill="${cb}"/>`}
 return `<svg viewBox="0 0 ${w} ${h}" class="bars" aria-hidden="true">${s}</svg>`;
}
/* piyasa ateşi göstergesi */
function heat(v){
 v=Math.max(0,Math.min(1,v));const a=Math.PI*(1-v);const x=50+38*Math.cos(a),y=52-38*Math.sin(a);
 return `<svg viewBox="0 0 100 60" aria-hidden="true"><defs><linearGradient id="hg" x1="0" x2="1"><stop offset="0" stop-color="#36c26b"/><stop offset=".55" stop-color="#ffc23c"/><stop offset="1" stop-color="#e8452c"/></linearGradient></defs><path d="M12 52 A38 38 0 0 1 88 52" fill="none" stroke="url(#hg)" stroke-width="10" stroke-linecap="round"/><path d="M50 52 L${x.toFixed(1)} ${y.toFixed(1)}" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><circle cx="50" cy="52" r="5" fill="currentColor"/></svg>`;
}
