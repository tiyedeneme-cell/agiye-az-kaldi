/* Duruma göre seçmek gerçekten kazandırıyor mu? En iyi okuma 5 gelecekte seçilir, BAŞKA 5 gelecekte tartılır. */
const {temel,M,oynaDevam}=require('./bot.js');const bas=+process.argv[2]||0,N=+process.argv[3]||12;
const deger=s=>s.bitti==='iflas'?0:s.kul+25*Math.max(0,s.kasa)**.75,kop=(s,i)=>{const c=structuredClone(s);c.rs=s.rs+i*7919|0;return c};
const D=[];for(let g=bas;g<bas+N;g++){const s=M.yeniOyun(g*31+3);s.tit={};while(!s.bitti){const t=s.taslak;
 if(!t.su&&!s.dava&&s.canli&&s.w<62&&t.yeni<=1){const o={};for(const k of ['viki','forum','dizi','kitap'])if(M.kazanc(s,k)>.12&&s.acik.includes(k)){o[k]=[0,0];for(let i=0;i<10;i++){const c=kop(s,i);M.okut(c,k);oynaDevam(c,temel,c.w+16);o[k][i%2]+=deger(c)/5}}if(Object.keys(o).length===4)D.push(o)}
 if(t.yeni&&!t.su&&temel.cik(s))M.yayinla(s);else oynaDevam(s,temel,s.w+.25)}}
console.log(JSON.stringify(D));
