/* AGI'ye Az Kaldı v0.10.1 — yönetim kademesi: sen CEO'sun, altında direktörler ve insan kaynakları.
   Direktörler kendi ekiplerini güçlendirir ve bazı işleri senin yerine yapar: İK işe alır, CTO araştırma seçer, COO sunucuları ayarlar. */
'use strict';
const EXEC={
 ik:{n:'İnsan Kaynakları Müdürü',k:'İK',ic:'🧑‍💼',sal:2800,req:s=>s.staff.length>=2,lk:'2 çalışanın olunca açılır',team:'İşe alım',
  d:'Boş masaları senin yerine doldurur. Her ay seçtiğin plana göre en uygun adayı bulup işe alır, paran yetmeyecekse almaz. İstifa edenlerin yerini de doldurur.'},
 cto:{n:'Teknik Direktör',k:'CTO',ic:'🛠️',sal:5500,req:s=>s.staff.length>=3,lk:'3 çalışanın olunca açılır',team:'Mühendis ve araştırmacılar',roles:['muh','ars'],
  d:'Mühendis ve araştırmacıları yönetir: teknik ve araştırma gücü %15 artar. Araştırma boşta kalınca sıradakini kendisi başlatır.'},
 coo:{n:'Operasyon Direktörü',k:'COO',ic:'🖥️',sal:4000,req:s=>s.staff.length>=3&&s.models.length>0,lk:'3 çalışanın ve yayında bir modelin olunca açılır',team:'Sunucular',
  d:'Sunucuları izler: hizmet kalitesi düşünce bulut kiralar, güç boşta kalınca bırakır.'},
 cpo:{n:'Ürün Direktörü',k:'CPO',ic:'🎨',sal:5000,req:s=>s.staff.length>=4,lk:'4 çalışanın olunca açılır',team:'Tasarımcılar',roles:['tas'],
  d:'Tasarımcıları yönetir: tasarım gücü %15 artar, yayındaki ürünlerin bakımı ekibin %20 daha az zamanını alır.'},
 cmo:{n:'Pazarlama Direktörü',k:'CMO',ic:'📣',sal:4500,req:s=>s.staff.length>=4,lk:'4 çalışanın olunca açılır',team:'Pazarlamacılar',roles:['paz'],
  d:'Pazarlamacıları yönetir: tanıtım gücü %25 artar.'}
};
const HRPOL={denge:{n:'Dengeli',t:{muh:.35,tas:.25,ars:.25,paz:.15}},teknik:{n:'Teknik',t:{muh:.45,ars:.35,tas:.15,paz:.05}},urun:{n:'Ürün',t:{tas:.4,muh:.35,paz:.15,ars:.1}},pazar:{n:'Pazarlama',t:{paz:.35,muh:.3,tas:.25,ars:.1}},kapali:{n:'Durdur',t:null}};
G.EXEC=EXEC;G.HRPOL=HRPOL;
function ex(s,k){return !!(s.exec&&s.exec[k])}
function execSal(s){let t=0;if(s.exec)for(const k in s.exec)t+=s.exec[k].sal;return t}
G.hasExec=ex;G.execSal=execSal;
function hireExec(s,k){const E=EXEC[k];if(!E||ex(s,k)||!E.req(s))return false;s.exec=s.exec||{};
 s.exec[k]={n:pick(FNAMES),look:Math.floor(Math.random()*9999),sal:Math.round(E.sal*(1+s.w/260)/50)*50,w:s.w};s.morale=clamp(s.morale+3,0,100);return true}
function fireExec(s,k){if(!ex(s,k))return;delete s.exec[k];s.morale=clamp(s.morale-5,0,100)}
G.hireExec=hireExec;G.fireExec=fireExec;
/* İK: hangi rol eksik, kim alınır */
function hrNeed(s){const P=HRPOL[s.hrPol||'denge'];if(!P||!P.t)return null;const n=s.staff.length+1,c={};for(const p of s.staff)c[p.role]=(c[p.role]||0)+1;
 let best=null,bv=-1e9;for(const r in P.t){const v=P.t[r]*n-(c[r]||0);if(v>bv){bv=v;best=r}}return best}
function hrAfford(s,sal){const net=monthRev(s)-monthCost(s).total-sal;return net>=0||s.cash/(-net)>=6}
G.hrNeed=hrNeed;G.hrAfford=hrAfford;
function execMonth(s,R){
 if(!ex(s,'ik')||(s.hrPol||'denge')==='kapali')return;
 const cap=OFFICES[s.office].cap;let free=cap-s.staff.length,n=0;const max=free>=3?2:1;
 while(free>0&&n<max){const role=hrNeed(s);if(!role)break;
  let c=s.cands.filter(x=>x.role===role).sort((a,b)=>b.sk-a.sk)[0];
  if(!c){const top=Math.min(10,6+s.w/60),sk=Math.round(rnd(3,top));c={id:s.nid++,n:pick(FNAMES),role,sk,sal:Math.round((850+sk*sk*45+sk*180)*(1+s.w/260)/50)*50,q:pick(QUIRKS),look:Math.floor(Math.random()*9999)};s.cands.push(c)}
  if(!hrAfford(s,c.sal)){if(!s.flags.hrWarnM||s.flags.hrWarnM!==s.w){s.flags.hrWarnM=s.w;R.notes.push(`👔 İK: ${ROLES[role].n} almak istedi ama para 6 ay yetmeyecekti, almadı.`)}break}
  if(hire(s,c.id)!=='ok')break;R.notes.push(`👔 İK işe aldı: ${c.n} (${ROLES[role].n}, yetenek ${c.sk}/10, ${money(c.sal)}/ay)`);free--;n++;
 }
}
/* hizmeti %100'e çıkarmak için gereken bulut paketi (Deney 17: milyonlarca kullanıcıda tek tek +1 yetmiyordu) */
function cloudNeed(s){return Math.max(0,Math.ceil((needTF(s)*1.02-serveTF(s))/CLOUD.tf))}
G.cloudNeed=cloudNeed;
function execWeek(s,R){
 if(!s.exec)return;
 if(ex(s,'cto')&&!s.res.cur&&s.models.length&&(typeof a1ok!=='function'||a1ok(s))){const n=RTREE.filter(x=>rAvail(s,x)).sort((a,b)=>a.c-b.c)[0];if(n&&setResearch(s,n.id))R.notes.push(`🛠️ CTO ${s.exec.cto.n} yeni araştırmayı başlattı: ${n.n}`)}
 if(ex(s,'coo')){const sv=svc(s);
  if(sv<.95&&users(s)>100&&s.cash>CLOUD.p*2){const n=Math.max(1,Math.min(cloudNeed(s),Math.floor(s.cash/CLOUD.p/3)));s.cloud+=n;R.notes.push(`🖥️ COO ${n>1?n+' bulut paketi':'bir bulut sunucusu'} kiraladı (hizmet ${pct(sv)}).`)}
  else if(s.cloud>0&&idleTF(s)>CLOUD.tf*1.3){s.cloud=Math.max(0,s.cloud-Math.max(1,Math.floor(idleTF(s)/CLOUD.tf/2)));R.notes.push('🖥️ COO boşta kalan bir bulut sunucusunu bıraktı.')}}
}
G.execMonth=execMonth;G.execWeek=execWeek;
