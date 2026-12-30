// Çatal deneyi: aynı anda "şimdi çıkar" ve "bekle" — hangisi daha iyi bitiyor?
const {bot,M}=require('./bot.js');const b=bot();
const kop=s=>{const c=structuredClone({...s,r:0});return c};
const bitir=(s,seed)=>{let k=seed;s.r=()=>{k=(k*1103515245+12345)&0x7fffffff;return k/0x7fffffff};return s};
const deger=s=>s.bitti==='iflas'?0:s.kul+s.kasa*4;
function son(s,W){const bas=s.w;while(!s.bitti&&s.w<bas+W){b(s);M.adim(s)}return deger(s)}
const T={};const ekle=(ad,d)=>{(T[ad]=T[ad]||[]).push(d)};
for(let i=1;i<=250;i++){const s=M.yeniOyun(i);let bekle=0;while(!s.bitti){
  const t=s.taslak,iz=t.iz,g=iz.length>10?t.q-iz[iz.length-11][1]:9,C=s.canli?s.canli.q:0;
  if(s.canli&&s.w-bekle>2&&t.has>2.5&&g<.3&&t.q>C+.3){bekle=s.w;
   const tit=t.tit>.5,soz=s.firt.some(f=>f.d===1),fark=t.q-C;
   for(let j=0;j<3;j++){const a=bitir(kop(s),i*97+j),c=bitir(kop(s),i*97+j);
    // titreme gizli bilgisi değil: kopyada evre aynı, sonrası rastgele
    M.yayinla(a);const va=son(a,16);
    const q0=c.taslak.q;let n=0;while(!c.bitti&&n<6*4){const y=M.yayinla;const k0=c.surum;const sakla=c.taslak; // bekle: en çok 6 hf ya da +1,2
      const L=c.taslak;b2(c);M.adim(c);n++;if(c.taslak.q>q0+1.6&&c.taslak.tit<.1&&c.taslak.q-c.taslak.iz[Math.max(0,c.taslak.iz.length-5)][1]<.15)break}
    if(!c.bitti)M.yayinla(c);const vb=son(c,16-n/4);
    const d=vb/Math.max(1,va);ekle(tit?'titriyor':'düz',d);ekle((soz?'söylenti var':'sakin'),d);ekle(fark<1.2?'fark küçük':'fark büyük',d);ekle('k '+(tit?'titriyor':'düz')+' / '+(soz?'söylenti':'sakin'),d)}}
  b(s);M.adim(s)}}
function b2(s){const y=s.taslak;const eski=y.has;const h=bot({sabir:999});h(s)}
for(const k in T){const v=T[k].sort((a,b)=>a-b);console.log(k.padEnd(26),'n',String(v.length).padStart(5),'beklemek daha iyi %'+Math.round(v.filter(x=>x>1.03).length/v.length*100),'| kötü %'+Math.round(v.filter(x=>x<.97).length/v.length*100),'| ortanca oran',v[v.length>>1].toFixed(2),'| uçlar',v[v.length*.1|0].toFixed(2),v[v.length*.9|0].toFixed(2))}
