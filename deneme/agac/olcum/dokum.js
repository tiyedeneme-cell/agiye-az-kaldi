/* Ekrandaki döküm doğru mu: akıl + pulların payı = gerçek değişim. Para payı da öyle. İkili tek, üçlü en çok iki ödül verir. */
const {oyna,B,M}=require('./bot.js');let n=0,kotu=0,enk=0;
for(const b of ['duruma göre','kişiliğe bakmaz','rastgele','kombo bilmez'])for(let i=0;i<150;i++){const {s}=oyna(i*11+2,B[b]);for(const o of s.gun){if(o.tur==='yayin'){n++;const f=Math.abs(o.once+o.akil+o.dok.reduce((a,d)=>a+d.kul,0)-o.kul);enk=Math.max(enk,f);if(f>1e-6||!isFinite(o.kul)||o.kul<0)kotu++;const p=o.kul*M.AYAR.ucret,u=o.pul.reduce((v,q)=>v*M.etP(q,'ucret',o.dok.find(d=>d.p===q).n),1);if(Math.abs(p*(u-1)-o.dok.reduce((a,d)=>a+d.para,0))>1e-6)kotu++}
 if(o.kalkan&&(o.ham-(o.kayip??o.n)<-1e-9))kotu++}}
for(const k of KIDS){const K=KOMBO[k],od=Object.entries(K.et).filter(([e,v])=>e==='kayip'?v<1:v>1).length+(K.q?1:0)+Object.values(K.iz||{}).filter(v=>v<0).length;if(!K.kotu&&od>(K.a.length===3?2:1)||!K.kotu&&!od){kotu++;console.log('ödül sayısı',k,od)}}
console.log(n,'yayın · hatalı',kotu,'· en büyük fark',enk);process.exit(kotu?1:0);
