/* AGI'ye Az Kaldı — karikatür karakterler: elle yazılmış SVG, dış dosya yok.
   Her karakter bir tarif: ten, kafa, saç, kıyafet, aksesuar. P() ve avatar() buradan çizilir. */
'use strict';
const OL='#2b2140';
const SKIN=['#ffe1c8','#f7c9a1','#e6aa7c','#c88a5a','#9c6540','#6b4428'];
function hx(c){c=c.replace('#','');if(c.length===3)c=c.split('').map(x=>x+x).join('');return [0,2,4].map(i=>parseInt(c.slice(i,i+2),16))}
function mix(a,b,t){const A=hx(a),B=hx(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')}
const dk=(c,t)=>mix(c,'#1a1020',t||.22),lt=(c,t)=>mix(c,'#ffffff',t||.3);

/* tarifler */
const TOONS={
 ultman:{sk:1,hd:'round',hr:'messy',hc:'#7a4e2c',of:'sweater',oc:'#a7b0bb',ex:'earnest'},
 jen:{sk:1,hd:'round',hr:'spiky',hc:'#2e2c33',hs:'#a9a8b3',of:'jacket',oc:'#1f1f26',ex:'grin'},
 elron:{sk:0,hd:'square',hr:'slick',hc:'#3d2b20',of:'tee',oc:'#17171c',logo:'Y',ex:'smirk',bags:1},
 masa:{sk:1,hd:'round',hr:'bald',of:'suit',oc:'#2b3550',tc:'#c0392b',ex:'calm'},
 marc:{sk:0,hd:'egg',hr:'bald',of:'vest',oc:'#24304d',sc:'#9cc3ee',ex:'intense'},
 macro:{sk:3,hd:'round',hr:'bald',bd:'full',hc:'#6d6a70',gl:'round',of:'zip',oc:'#26324a',ex:'calm'},
 burrito:{sk:0,hd:'round',hr:'wild',hc:'#5a3a26',gl:'square',of:'hoodie',oc:'#6d7380',ex:'smirk'},
 hala:{sk:1,hd:'round',hr:'bun',hc:'#c4c3cc',gl:'round',of:'cardigan',oc:'#9b2d4a',sc:'#f3e6d6',pearls:1,ex:'grin'},
 defne:{sk:1,hd:'round',hr:'bob',hc:'#2a1d17',gl:'square',of:'hoodie',oc:'#6c4cff',ex:'n'},
 kerem:{sk:2,hd:'square',hr:'side',hc:'#1d1715',bd:'stubble',of:'blazer',oc:'#3d4a5c',sc:'#e9eef5',ex:'n'},
 zeynep:{sk:2,hd:'round',hr:'long',hc:'#8a3b22',of:'blazer',oc:'#e2497a',sc:'#fff3f7',ear:1,ex:'grin'},
 bora:{sk:1,hd:'round',hr:'curly',hc:'#3a2618',bd:'full',gl:'sun',of:'tee',oc:'#ff8a3c',ex:'grin'},
 gen1:{sk:2,hd:'round',hr:'cap',hc:'#24242c',cc:'#ff4f8b',of:'hoodie',oc:'#9be15d',ex:'shock',phone:1},
 gen2:{sk:0,hd:'square',hr:'slick',hc:'#22201f',gl:'sun',of:'suit',oc:'#4b5160',tc:'#d6283a',ex:'smirk'},
 gen3:{sk:3,hd:'round',hr:'buzz',hc:'#1c1716',bd:'goatee',gl:'sun',of:'suit',oc:'#f4efe2',tc:'#d4a017',ex:'calm',gold:1},
 gen4:{sk:4,hd:'round',hr:'side',hc:'#1f1a18',hs:'#8f8a90',of:'zip',oc:'#5c6b7a',ex:'n'},
 board:{sk:0,hd:'round',hr:'bald',side:'#cfcfd6',mu:1,hc:'#cfcfd6',gl:'square',of:'suit',oc:'#565a66',tc:'#2f5bff',ex:'frown'},
 kaan:{sk:2,hd:'round',hr:'messy',hc:'#1b1410',gl:'round',of:'tee',oc:'#2f5bff',logo:'∑',bd:'stubble',ex:'n'},
 ayla:{sk:1,hd:'round',hr:'pony',hc:'#4a2c1c',gl:'round',of:'cardigan',oc:'#2a9d8f',sc:'#fff',ex:'calm'},
 mert:{sk:1,hd:'round',hr:'side',hc:'#2b1d14',of:'turtle',oc:'#111',ex:'grin'},
 lin:{sk:1,hd:'round',hr:'bob',hc:'#121014',gl:'square',of:'hoodie',oc:'#4d6bfe',ex:'calm'},
 priya:{sk:3,hd:'round',hr:'long',hc:'#1a1210',of:'blazer',oc:'#7c3aed',sc:'#f5f0ff',ear:1,ex:'grin'},
 hans:{sk:0,hd:'square',hr:'buzz',hc:'#d9b26a',bd:'full',of:'tee',oc:'#566b3a',ex:'n',wrench:1},
 elif:{sk:2,hd:'round',hr:'bun',hc:'#2a1a12',gl:'round',of:'lab',oc:'#ffffff',sc:'#8fd3ff',ex:'n'},
 ann:{sk:0,hd:'round',hr:'long',hc:'#e0b45a',of:'suit',oc:'#2b3550',tc:'#ffc23c',ear:1,ex:'grin',mic:1}
};
/* kurucu kalıpları: p = f1..f6, t = ten */
const FOUNDER={
 f1:{hd:'round',hr:'messy',hc:'#3a2618',of:'hoodie',oc:'#ff5a3c'},
 f2:{hd:'round',hr:'pony',hc:'#2a1a14',gl:'round',of:'hoodie',oc:'#5b4bff'},
 f3:{hd:'square',hr:'side',hc:'#1f1712',of:'suit',oc:'#2b3550',tc:'#ff5a3c'},
 f4:{hd:'round',hr:'long',hc:'#6b3a1f',of:'blazer',oc:'#16a34a',sc:'#fff',ear:1},
 f5:{hd:'round',hr:'buzz',hc:'#1d1715',gl:'round',of:'turtle',oc:'#141418'},
 f6:{hd:'round',hr:'curly',hc:'#2e1d12',bd:'full',of:'vest',oc:'#0ea5e9',sc:'#e9eef5'}
};
G.TOONS=TOONS;G.FOUNDER=FOUNDER;

/* ---------- parçalar ---------- */
function tBody(c){
 const o=c.oc||'#888',d=dk(o),sh='M22 202 C24 168 50 150 100 150 C150 150 176 168 178 202 Z';
 let s='';
 const base=f=>`<path d="${sh}" fill="${f}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>`;
 switch(c.of){
  case 'jacket':s=base(o)+`<path d="M86 151 L100 200 L114 151 Z" fill="#2c2c34"/><path d="M84 150 L70 158 L92 196 L100 172 Z M116 150 L130 158 L108 196 L100 172 Z" fill="#34343e" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M40 176 Q50 160 66 156 M160 176 Q150 160 134 156" stroke="#fff" stroke-opacity=".28" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M64 192 l10 -2 M136 192 l-10 -2" stroke="#9aa" stroke-width="3" stroke-linecap="round"/>`;break;
  case 'suit':s=base(o)+`<path d="M84 150 L100 182 L116 150 Z" fill="#fff" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M96 158 L104 158 L107 188 L100 197 L93 188 Z" fill="${c.tc||'#c0392b'}" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/><path d="M84 150 L72 160 L94 200 M116 150 L128 160 L106 200" fill="none" stroke="${d}" stroke-width="4" stroke-linejoin="round"/>`+(c.gold?`<path d="M60 170 L70 166 M140 170 L130 166" stroke="#d4a017" stroke-width="4" stroke-linecap="round"/>`:'');break;
  case 'blazer':s=base(o)+`<path d="M84 151 L100 176 L116 151 Z" fill="${c.sc||'#fff'}" stroke="${OL}" stroke-width="3"/><path d="M84 150 L72 162 L96 200 M116 150 L128 162 L104 200" fill="none" stroke="${d}" stroke-width="4"/><circle cx="100" cy="190" r="3" fill="${d}"/>`;break;
  case 'vest':s=base(c.sc||'#cfe0f5')+`<path d="M46 202 C48 176 64 158 84 152 L100 172 L116 152 C136 158 152 176 154 202 Z" fill="${o}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><path d="M100 172 V202" stroke="${dk(o,.4)}" stroke-width="3"/><path d="M84 152 L100 168 L116 152" fill="${c.sc||'#cfe0f5'}" stroke="${OL}" stroke-width="3"/>`;break;
  case 'hoodie':s=base(o)+`<path d="M66 158 C70 142 130 142 134 158 C124 166 76 166 66 158 Z" fill="${d}" stroke="${OL}" stroke-width="3"/><path d="M92 164 L90 186 M108 164 L110 186" stroke="${lt(o,.5)}" stroke-width="3" stroke-linecap="round"/><circle cx="90" cy="188" r="3" fill="${lt(o,.5)}"/><circle cx="110" cy="188" r="3" fill="${lt(o,.5)}"/><path d="M70 202 Q100 192 130 202" fill="${d}" opacity=".5"/>`;break;
  case 'zip':s=base(o)+`<path d="M86 150 L100 164 L114 150 L114 158 L100 170 L86 158 Z" fill="${d}" stroke="${OL}" stroke-width="3"/><path d="M100 168 V202" stroke="${lt(o,.4)}" stroke-width="3"/><rect x="97" y="168" width="6" height="9" rx="2" fill="#ccc"/>`;break;
  case 'cardigan':s=base(o)+`<path d="M82 151 L100 190 L118 151 Z" fill="${c.sc||'#fff'}" stroke="${OL}" stroke-width="3"/><circle cx="96" cy="194" r="2.6" fill="${lt(o)}"/><circle cx="104" cy="194" r="2.6" fill="${lt(o)}"/>`+(c.pearls?[0,1,2,3,4,5,6].map(i=>`<circle cx="${84+i*5.3}" cy="${154+Math.sin(i/6*Math.PI)*9}" r="3" fill="#fff" stroke="#b9b2c6" stroke-width="1"/>`).join(''):'');break;
  case 'lab':s=base('#fbfbff')+`<path d="M84 151 L100 178 L116 151 Z" fill="${c.sc||'#8fd3ff'}" stroke="${OL}" stroke-width="3"/><path d="M84 150 L72 164 L96 202 M116 150 L128 164 L104 202" fill="none" stroke="#cfd3e0" stroke-width="4"/><rect x="128" y="176" width="16" height="12" rx="2" fill="none" stroke="#cfd3e0" stroke-width="3"/><path d="M134 170 V180" stroke="#2f5bff" stroke-width="3" stroke-linecap="round"/>`;break;
  case 'turtle':s=base(o)+`<rect x="80" y="136" width="40" height="24" rx="10" fill="${lt(o,.12)}" stroke="${OL}" stroke-width="3.5"/><path d="M84 146 H116 M84 152 H116" stroke="${lt(o,.25)}" stroke-width="2"/>`;break;
  default:s=base(o)+`<path d="M82 151 Q100 166 118 151" fill="none" stroke="${d}" stroke-width="5" stroke-linecap="round"/>`+(c.logo?`<text x="100" y="191" text-anchor="middle" font-family="Space Grotesk,Inter,sans-serif" font-weight="800" font-size="24" fill="${lt(o,.85)}">${esc(c.logo)}</text>`:'');
 }
 if(c.wrench)s+=`<g transform="translate(140 168) rotate(-30)"><rect x="-4" y="0" width="8" height="28" rx="3" fill="#9aa3ad" stroke="${OL}" stroke-width="2.5"/><path d="M-10 0 a10 10 0 1 1 20 0 l-5 3 v-7 h-10 v7 z" fill="#9aa3ad" stroke="${OL}" stroke-width="2.5"/></g>`;
 if(c.mic)s+=`<g transform="translate(128 170)"><rect x="-3" y="2" width="6" height="26" rx="3" fill="#333"/><circle r="8" fill="#555" stroke="${OL}" stroke-width="2.5"/></g>`;
 if(c.phone)s+=`<g transform="translate(134 164) rotate(12)"><rect x="-10" y="-4" width="20" height="34" rx="4" fill="#1d1d24" stroke="${OL}" stroke-width="2.5"/><rect x="-7" y="0" width="14" height="24" rx="2" fill="#8fd3ff"/></g>`;
 return s;
}
function headPath(h){
 if(h==='egg')return 'M100 26 C138 26 152 62 151 94 C150 126 128 144 100 144 C72 144 50 126 49 94 C48 62 62 26 100 26 Z';
 if(h==='square')return 'M53 82 C53 50 74 36 100 36 C126 36 147 50 147 82 L147 106 C147 128 128 144 100 144 C72 144 53 128 53 106 Z';
 return 'M100 38 C130 38 150 60 150 90 C150 122 128 144 100 144 C72 144 50 122 50 90 C50 60 70 38 100 38 Z';
}
function hairBack(c){
 const h=c.hc||'#333',st=`fill="${h}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"`;
 switch(c.hr){
  case 'long':return `<path d="M44 92 C40 48 68 28 100 28 C132 28 160 48 156 92 L164 168 C150 176 132 172 126 160 L128 112 L72 112 L74 160 C68 172 50 176 36 168 Z" ${st}/>`;
  case 'bob':return `<path d="M42 96 C38 50 66 30 100 30 C134 30 162 50 158 96 L160 128 C150 138 136 136 130 128 L70 128 C64 136 50 138 40 128 Z" ${st}/>`;
  case 'bun':return `<circle cx="100" cy="30" r="19" ${st}/>`;
  case 'pony':return `<path d="M138 60 C170 64 176 110 160 140 C156 120 150 100 136 84 Z" ${st}/>`;
  case 'curly':return [[52,70,17],[62,48,18],[84,34,19],[110,32,19],[134,42,18],[148,64,17],[150,88,14],[50,92,14]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}" ${st}/>`).join('');
  case 'wild':return `<path d="M40 96 L30 74 L46 70 L36 48 L58 52 L56 30 L76 40 L84 20 L98 36 L112 18 L120 38 L140 26 L140 48 L162 46 L152 66 L170 74 L156 88 L162 104 L146 98 Z" ${st}/>`;
  default:return '';
 }
}
function hairFront(c){
 const h=c.hc||'#333',hs=c.hs,st=`fill="${h}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"`;
 let s='';
 switch(c.hr){
  case 'messy':s=`<path d="M50 94 C44 52 70 30 100 30 C132 30 158 52 150 94 C146 80 140 72 132 68 C128 78 116 80 108 72 C102 82 90 84 82 74 C76 84 64 84 60 78 C56 84 52 90 50 94 Z" ${st}/><path d="M76 44 Q90 38 104 42 M112 40 Q126 42 136 52" stroke="${lt(h,.35)}" stroke-width="3" fill="none" stroke-linecap="round"/>`;break;
  case 'spiky':s=`<path d="M52 88 C48 56 66 40 82 38 L76 22 L94 32 L98 14 L110 30 L124 18 L124 36 L142 32 L136 48 C146 56 150 70 148 88 C142 74 132 64 118 60 C100 56 76 62 52 88 Z" ${st}/>`+(hs?`<path d="M100 30 L106 18 L112 32 C118 40 122 48 124 56" stroke="${hs}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M58 76 C64 66 72 60 80 56" stroke="${hs}" stroke-width="4" fill="none" stroke-linecap="round"/>`:'');break;
  case 'slick':s=`<path d="M52 92 C46 54 72 32 104 32 C134 32 154 54 148 92 C146 72 136 60 120 56 C104 52 86 60 72 54 C62 62 56 76 52 92 Z" ${st}/><path d="M70 50 Q96 40 128 46" stroke="${lt(h,.3)}" stroke-width="3" fill="none" stroke-linecap="round"/>`;break;
  case 'side':s=`<path d="M52 92 C48 54 72 34 100 34 C130 34 152 54 148 92 C144 74 132 62 112 58 L106 46 C94 58 74 60 58 66 C54 74 52 82 52 92 Z" ${st}/>`+(hs?`<path d="M54 86 C56 74 60 68 66 64 M146 86 C144 74 140 68 134 64" stroke="${hs}" stroke-width="5" fill="none" stroke-linecap="round"/>`:'');break;
  case 'bob':case 'pony':s=`<path d="M50 90 C48 52 72 34 100 34 C128 34 152 52 150 90 C138 76 118 66 102 58 C90 72 70 82 50 90 Z" ${st}/>`;if(c.hr==='pony')s+=`<rect x="134" y="62" width="12" height="10" rx="4" fill="${c.oc||'#ff5a3c'}" stroke="${OL}" stroke-width="2.5"/>`;break;
  case 'long':s=`<path d="M50 96 C46 54 72 32 100 32 C130 32 154 54 150 96 C144 70 126 58 108 54 C92 66 70 70 56 80 C54 86 52 90 50 96 Z" ${st}/>`;break;
  case 'bun':s=`<path d="M52 90 C50 56 72 40 100 40 C128 40 150 56 148 90 C140 68 122 58 100 58 C78 58 60 68 52 90 Z" ${st}/><path d="M66 60 Q80 48 98 48 M106 48 Q122 50 134 62" stroke="${lt(h,.4)}" stroke-width="3" fill="none"/>`;break;
  case 'curly':s=[[64,58,14],[82,46,15],[102,42,15],[122,46,15],[138,60,13],[56,76,12],[146,80,11]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}" ${st}/>`).join('');break;
  case 'buzz':s=`<path d="M54 86 C52 54 74 38 100 38 C126 38 148 54 146 86 C140 66 122 54 100 54 C78 54 60 66 54 86 Z" fill="${h}" stroke="${OL}" stroke-width="3.5"/>`;break;
  case 'wild':s=`<path d="M52 86 C50 60 62 46 76 44 L72 58 L86 48 L88 62 L100 50 L104 64 L116 50 L118 64 L130 54 L130 70 C140 72 148 80 148 86 C134 70 110 64 52 86 Z" ${st}/>`;break;
  case 'cap':s=`<path d="M50 84 C48 50 72 32 100 32 C128 32 152 50 150 84 Z" fill="${c.cc||'#f45'}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><path d="M40 82 C60 74 140 74 160 82 C150 90 50 90 40 82 Z" fill="${dk(c.cc||'#f45')}" stroke="${OL}" stroke-width="3.5"/><circle cx="100" cy="34" r="4" fill="${dk(c.cc||'#f45')}"/><path d="M70 50 Q100 40 130 50" stroke="#fff" stroke-opacity=".4" stroke-width="4" fill="none"/>`;break;
  case 'bald':s=`<ellipse cx="86" cy="50" rx="14" ry="7" fill="#fff" opacity=".45" transform="rotate(-18 86 50)"/>`+(c.side?`<path d="M50 96 C48 84 50 76 54 70 M150 96 C152 84 150 76 146 70" stroke="${c.side}" stroke-width="9" fill="none" stroke-linecap="round"/>`:'');break;
 }
 return s;
}
function tFace(c,mood){
 const sk=SKIN[c.sk||0],ex=mood||c.ex||'n',hc=dk(c.hc||'#3a2a20',.25);
 let s='';
 /* göz altı halkası */
 if(c.bags)s+=`<path d="M72 106 Q82 112 92 106 M108 106 Q118 112 128 106" stroke="${dk(sk,.25)}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
 /* gözler */
 const E=(x,y)=>{
  if(ex==='grin')return `<path d="M${x-9} ${y+3} Q${x} ${y-8} ${x+9} ${y+3}" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  if(ex==='calm')return `<path d="M${x-8} ${y} Q${x} ${y+6} ${x+8} ${y}" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  const big=ex==='shock'||ex==='earnest',rx=big?11:8.5,ry=big?12:10,pr=ex==='shock'?3.2:big?6.5:5.2,py=ex==='sad'?3:ex==='smirk'?1:1;
  const lid=ex==='smirk'||ex==='frown'?`<path d="M${x-rx-1} ${y-2} Q${x} ${y-ry-2} ${x+rx+1} ${y-2} L${x+rx+1} ${y-ry-3} L${x-rx-1} ${y-ry-3}Z" fill="${sk}"/><path d="M${x-rx} ${y-2} H${x+rx}" stroke="${OL}" stroke-width="3"/>`:'';
  return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" stroke="${OL}" stroke-width="3"/><circle cx="${x+1}" cy="${y+py}" r="${pr}" fill="${OL}"/><circle cx="${x+3}" cy="${y+py-3}" r="${pr>4?2.2:1.2}" fill="#fff"/>`+lid;
 };
 s+=E(82,94)+E(118,94);
 /* kaşlar */
 const br={n:['M72 78 Q82 74 92 78','M108 78 Q118 74 128 78'],grin:['M72 76 Q82 70 92 76','M108 76 Q118 70 128 76'],sad:['M72 80 Q82 78 92 72','M108 72 Q118 78 128 80'],shock:['M72 72 Q82 64 92 72','M108 72 Q118 64 128 72'],smirk:['M72 80 Q82 78 92 80','M108 74 Q118 66 128 72'],earnest:['M72 78 Q82 72 92 74','M108 74 Q118 72 128 78'],calm:['M72 80 Q82 76 92 80','M108 80 Q118 76 128 80'],intense:['M70 76 L92 82','M108 82 L130 76'],frown:['M72 76 L92 82','M108 82 L128 76']}[ex]||['M72 78 Q82 74 92 78','M108 78 Q118 74 128 78'];
 s+=br.map(d=>`<path d="${d}" stroke="${hc}" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('');
 /* burun ve yanak */
 s+=`<path d="M99 102 Q104 108 98 112" stroke="${dk(sk,.3)}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
 s+=`<ellipse cx="70" cy="112" rx="8" ry="4.5" fill="#ff6b81" opacity=".3"/><ellipse cx="130" cy="112" rx="8" ry="4.5" fill="#ff6b81" opacity=".3"/>`;
 /* sakal */
 if(c.bd==='full')s+=`<path d="M54 100 C56 132 78 150 100 150 C122 150 144 132 146 100 C138 118 124 122 112 120 Q100 128 88 120 C76 122 62 118 54 100 Z" fill="${c.hc}" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/>`;
 else if(c.bd==='stubble')s+=`<path d="M58 106 C62 130 80 142 100 142 C120 142 138 130 142 106 C132 122 120 126 100 126 C80 126 68 122 58 106 Z" fill="${c.hc}" opacity=".22"/>`;
 else if(c.bd==='goatee')s+=`<path d="M88 128 Q100 146 112 128 Q100 134 88 128 Z" fill="${c.hc}" stroke="${OL}" stroke-width="2.5"/>`;
 if(c.mu||c.bd==='goatee')s+=`<path d="M84 115 Q92 108 100 113 Q108 108 116 115 Q108 119 100 116 Q92 119 84 115 Z" fill="${c.mu?c.side||c.hc:c.hc}" stroke="${OL}" stroke-width="2.5"/>`;
 /* ağız */
 const M={n:'<path d="M88 120 Q100 128 112 120" stroke="OL" stroke-width="4" fill="none" stroke-linecap="round"/>',
  grin:'<path d="M84 116 Q100 140 116 116 Z" fill="#7a2335" stroke="OL" stroke-width="3.5" stroke-linejoin="round"/><path d="M87 118 H113 L111 123 H89 Z" fill="#fff"/><path d="M92 130 Q100 126 108 130" fill="#ff7a8a"/>',
  sad:'<path d="M88 126 Q100 116 112 126" stroke="OL" stroke-width="4" fill="none" stroke-linecap="round"/>',
  shock:'<ellipse cx="100" cy="124" rx="7" ry="9" fill="#7a2335" stroke="OL" stroke-width="3.5"/>',
  smirk:'<path d="M88 122 Q104 126 116 114" stroke="OL" stroke-width="4" fill="none" stroke-linecap="round"/>',
  earnest:'<path d="M90 120 Q100 125 110 120" stroke="OL" stroke-width="4" fill="none" stroke-linecap="round"/>',
  calm:'<path d="M88 120 Q100 127 112 120" stroke="OL" stroke-width="4" fill="none" stroke-linecap="round"/>',
  intense:'<path d="M86 122 H114" stroke="OL" stroke-width="4" stroke-linecap="round"/>',
  frown:'<path d="M88 124 Q100 118 112 124" stroke="OL" stroke-width="4" fill="none" stroke-linecap="round"/>'};
 s+=(M[ex]||M.n).replace(/"OL"/g,'"'+OL+'"');
 if(ex==='sad')s+=`<path d="M128 104 Q132 112 128 116 Q124 112 128 104 Z" fill="#7cc4ff" stroke="${OL}" stroke-width="2"/>`;
 /* gözlük */
 if(c.gl==='round')s+=`<circle cx="82" cy="94" r="14" fill="#fff" fill-opacity=".12" stroke="${OL}" stroke-width="3.5"/><circle cx="118" cy="94" r="14" fill="#fff" fill-opacity=".12" stroke="${OL}" stroke-width="3.5"/><path d="M96 92 Q100 88 104 92 M68 90 L54 86 M132 90 L146 86" stroke="${OL}" stroke-width="3.5" fill="none"/>`;
 else if(c.gl==='square')s+=`<rect x="66" y="82" width="32" height="24" rx="6" fill="#fff" fill-opacity=".12" stroke="${OL}" stroke-width="4"/><rect x="102" y="82" width="32" height="24" rx="6" fill="#fff" fill-opacity=".12" stroke="${OL}" stroke-width="4"/><path d="M98 92 H102 M66 88 L54 86 M134 88 L146 86" stroke="${OL}" stroke-width="4"/>`;
 else if(c.gl==='sun')s+=`<path d="M64 84 H98 L95 102 Q82 108 68 102 Z M102 84 H136 L132 102 Q118 108 105 102 Z" fill="#1d1d26" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/><path d="M70 88 L78 88 M108 88 L116 88" stroke="#fff" stroke-opacity=".7" stroke-width="3" stroke-linecap="round"/><path d="M98 88 H102 M64 86 L54 84 M136 86 L146 84" stroke="${OL}" stroke-width="3.5"/>`;
 return s;
}
/* ana çizim: tam portre (göğüs hizası) */
function toonSVG(c,mood,o){
 o=o||{};const sk=SKIN[c.sk||0],id='t'+(++uid);
 let s=`<svg viewBox="12 14 176 186" class="toon" aria-hidden="true">`;
 s+=hairBack(c);
 s+=tBody(c);
 s+=`<path d="M86 126 H114 V156 Q100 164 86 156 Z" fill="${dk(sk,.12)}" stroke="${OL}" stroke-width="3.5"/>`;
 s+=`<circle cx="52" cy="98" r="11" fill="${sk}" stroke="${OL}" stroke-width="3.5"/><circle cx="148" cy="98" r="11" fill="${sk}" stroke="${OL}" stroke-width="3.5"/>`;
 if(c.ear)s+=`<circle cx="50" cy="112" r="4" fill="#ffd34d" stroke="${OL}" stroke-width="2"/><circle cx="150" cy="112" r="4" fill="#ffd34d" stroke="${OL}" stroke-width="2"/>`;
 s+=`<path d="${headPath(c.hd)}" fill="${sk}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>`;
 s+=`<path d="M60 112 C66 134 84 142 100 142 C84 136 70 126 64 108 Z" fill="${dk(sk,.1)}" opacity=".6"/>`;
 s+=tFace(c,mood);
 s+=hairFront(c);
 s+=`</svg>`;
 return s;
}
/* DeepSink: bir balina */
function whaleSVG(mood){
 const b='#4d6bfe',d=dk(b,.25);
 return `<svg viewBox="12 14 176 186" class="toon" aria-hidden="true"><path d="M100 30 C96 46 92 52 84 56 M100 30 C104 46 108 52 116 56 M100 30 V50" stroke="#7cc4ff" stroke-width="6" stroke-linecap="round" fill="none"/><circle cx="84" cy="22" r="5" fill="#7cc4ff"/><circle cx="116" cy="24" r="4" fill="#7cc4ff"/>
 <path d="M30 120 C30 74 64 56 104 56 C150 56 176 86 172 126 C170 150 150 168 116 170 L70 170 C44 168 30 148 30 120 Z" fill="${b}" stroke="${OL}" stroke-width="4"/>
 <path d="M40 136 C60 160 130 166 166 136 C160 160 140 170 110 170 L72 170 C54 168 44 156 40 136 Z" fill="#dbe4ff" stroke="${OL}" stroke-width="3"/>
 <path d="M164 104 C182 86 196 92 192 104 C196 118 182 122 166 116" fill="${d}" stroke="${OL}" stroke-width="3.5"/>
 <ellipse cx="78" cy="104" rx="10" ry="12" fill="#fff" stroke="${OL}" stroke-width="3"/><circle cx="80" cy="106" r="${mood==='shock'?3:6}" fill="${OL}"/><circle cx="82" cy="102" r="2" fill="#fff"/>
 <path d="M${mood==='sad'?'66 134 Q84 124 102 134':'62 128 Q84 146 106 128'}" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/>
 <ellipse cx="62" cy="120" rx="8" ry="4" fill="#ff6b81" opacity=".35"/>
 <path d="M60 70 L100 62 L140 70 L100 78 Z" fill="#1d1d26" stroke="${OL}" stroke-width="3"/><path d="M128 72 V86" stroke="#ffc23c" stroke-width="3"/><circle cx="128" cy="88" r="3" fill="#ffc23c"/></svg>`;
}
function toonOf(id,s){
 if(id==='sen'){const L=(s&&s.f&&s.f.look)||{p:'f1',t:0};return Object.assign({sk:L.t||0},FOUNDER[L.p]||FOUNDER.f1)}
 return TOONS[id]||TOONS.gen1;
}
function avatar(L,o){
 o=o||{};L=L||{p:'f1',t:0};const c=Object.assign({sk:L.t||0},FOUNDER[L.p]||FOUNDER.f1);
 return `<span class="por" style="--pc:${L.bg||'#ffd36e'}">${toonSVG(c,o.mood==='n'?undefined:o.mood)}${o.logo?`<i class="lb2">${logoInner(o.logo)}</i>`:''}</span>`;
}
function P(id,s,mood){
 if(id==='nar'||!id)return '';
 if(id==='sen')return avatar(s&&s.f?s.f.look:null,{mood,logo:s&&s.co?s.co.logo:null});
 const bg=PORT_BG[id]||'#e3ead3';
 if(id==='deepsink')return `<span class="por" style="--pc:${bg}">${whaleSVG(mood)}</span>`;
 return `<span class="por" style="--pc:${bg}">${toonSVG(toonOf(id,s),mood==='n'?undefined:mood)}</span>`;
}
/* ofis çalışanları için rastgele ama sabit tarif */
function workerCfg(i){
 const r=k=>{const x=Math.sin((i+1)*12.9898+k*78.233)*43758.5453;return x-Math.floor(x)};
 const hrs=['messy','bob','side','long','buzz','curly','pony','bun','slick','cap'];
 const ocs=['#ff5a3c','#2f5bff','#16a34a','#f59e0b','#7c3aed','#ec4899','#0ea5e9','#64748b','#14b8a6','#111827'];
 const hcs=['#1d1715','#3a2618','#6b3a1f','#c99a4e','#2a1d17','#8a3b22','#4a4a55'];
 return {sk:Math.floor(r(1)*6),hd:r(2)<.25?'square':'round',hr:hrs[Math.floor(r(3)*hrs.length)],hc:hcs[Math.floor(r(4)*hcs.length)],cc:ocs[Math.floor(r(9)*ocs.length)],of:['hoodie','tee','zip','tee','hoodie'][Math.floor(r(5)*5)],oc:ocs[Math.floor(r(6)*ocs.length)],gl:r(7)<.3?(r(8)<.5?'round':'square'):null,bd:r(10)<.15?'stubble':null};
}
G.toonSVG=toonSVG;G.toonOf=toonOf;G.workerCfg=workerCfg;G.whaleSVG=whaleSVG;
PORT_BG.ann='#ffe6f0';
