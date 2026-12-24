/* Bütün 3 ve 4 okumalık tarifler: hep aynı tarifi yapan oyuncu ne kadar iyi? */
const {M,temel}=require('./bot.js');const pay=+process.argv[2]||0,kac=+process.argv[3]||1,N=process.argv[2]==='don'?40:+process.argv[4]||10;
const F=['viki','forum','dizi','kitap','elle','rakip'],T=[];for(const a of F)for(const b of F)for(const c of F){T.push([a,b,c]);for(const d of F)T.push([a,b,c,d])}
/* birden çok tarif verilirse sırayla döner: node olcum/tarif.js don "elle forum viki dizi" "rakip elle forum kitap" */
const DON=process.argv[2]==='don'?process.argv.slice(3).map(x=>x.split(' ')):null;if(DON)T.length=1;
const O=[];T.forEach((t,i)=>{if(!DON&&i%kac!==pay)return;let p=0,a=0;for(let g=0;g<N;g++){const s=M.yeniOyun(g*17+3);let n=0;while(!s.bitti&&n++<4000){if(s.dava){M.davaBitir(s,temel.ode(s))||M.davaBitir(s,false);continue}
 if(!s.taslak.su){if(DON)t=DON[s.surum%DON.length];const y=s.taslak.yeni+(s.atla||0);if(s.canli?y>=t.length&&s.taslak.yeni:s.taslak.yeni>=2){M.yayinla(s);s.atla=0;continue}const k=s.canli?t[y]:['viki','forum'][y];if(!k||!M.okut(s,k)){s.atla=(s.atla||0)+1;if(y>=t.length&&!s.taslak.yeni){s.atla=0;M.okut(s,'viki')}continue}}
 M.adim(s);s.olay=[]}p+=s.bitti==='iflas'?0:s.kul;a+=s.bitti==='ayakta'}O.push([DON?DON.map(x=>x.join(' ')).join(' ⟳ '):t.join(' '),Math.round(p/N),Math.round(a/N*100)])});
console.log(JSON.stringify(O));
