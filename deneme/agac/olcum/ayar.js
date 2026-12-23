/* Ayar taraması: node ayar.js '<js>' N — js, M içinde AYAR/OKU/AGAC/YAN/KISI değiştirir. */
const {B,oyna,M}=require('./bot.js'),N=+process.argv[3]||60;new Function('A','O','G','Y','KS',process.argv[2]||'')(M.AYAR,M.OKU,M.AGAC,M.YAN,M.KISI);
const L=(process.argv[4]||'kişiliğe bakmaz,ağaç: okuma,ağaç: kafa,ağaç: hamle,ağaç: karma,ağaç: hepsi,kendi seçsin,kendi, izin yok').split(/,(?! )/);
console.log('## '+process.argv[2]+'\n'+L.map(n=>{let a=0,e=0,c=0,g=0,y=0;for(let i=0;i<N;i++){const {s,en}=oyna(i*7+1,B[n]);a+=s.bitti==='ayakta';e+=en;c+=s.kasa;g+=Object.keys(s.ag).length;y+=s.yanN}return n.padEnd(20)+'%'+Math.round(a/N*100)+' en👥'+Math.round(e/N)+' kasa'+Math.round(c/N)+' konu'+(g/N).toFixed(1)+' yan'+(y/N).toFixed(1)}).join('\n'))
