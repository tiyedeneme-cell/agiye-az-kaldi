/* Aynı oyuncu, aynı şans; yalnız üç olaydaki seçimi değişiyor. Sonuç ne kadar başka? */
const {oyna}=require('./bot.js'),N=+process.argv[2]||24,o={};
for(const y of ['a','b']){const S=Array.from({length:N},(_,i)=>oyna(i*31+7,{tek:'tartar',olay:y})),r={},e={};let t=0;S.forEach(s=>{s.modeller.forEach(m=>{r[m.k]=(r[m.k]||0)+1;t++});Object.keys(s.ekip).forEach(k=>e[k]=(e[k]||0)+1)});
 console.log(y==='a'?'köy, korsan, sattı ':'çalıştı, sildi, tuttu','model',(S.reduce((a,s)=>a+s.no,0)/N).toFixed(1),'karakter',Object.entries(r).map(([k,v])=>k+' %'+Math.round(100*v/t)).join(' '),'ekip',Object.entries(e).sort((a,b)=>b[1]-a[1]).map(([k,v])=>k+' %'+Math.round(100*v/N)).join(' '))}
