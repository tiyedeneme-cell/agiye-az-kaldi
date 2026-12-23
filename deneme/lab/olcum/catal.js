/* node catal.js — aynı anda farklı ekipler kurulsa: hangisi ne kadar sık en iyi çıkıyor. Ölçü: 5 hafta sonra (kullanıcı değeri + kasa) */
const M=require('../motor.js'),{KOMBO}=require('../kombo.js');const {B}=require('./bot.js');
const S={az:.34,goz:1,cok:1.8,hep:99},say={},dur={firtina:{},sakin:{}},kar={},karN={};let N=0;
function oku(s){let i=0;while(i<4){const L=s.raf.filter(k=>M.okunur(s,k)).sort((a,b)=>M.kazanc(s,b)-M.kazanc(s,a)+(Math.random()-.5)*.8);if(!L.length)break;M.okut(s,L[0]);while(s.taslak.su&&!s.bitti){if(s.dava)M.davaBitir(s,s.kasa>s.dava.ceza*1.5);M.adim(s)}i++;if(s.bitti)return}}
function bitir(s,p,m){for(const x of s.mod)s.ekip[x.no]=0;if(s.mod.length)M.ekipK(s,m||s.mod[s.mod.length-1].no,Math.min(s.sun,Math.max(1,Math.round(s.ins*3*p))));let g=0;while(!s.bitti&&g++<200){if(s.dava)M.davaBitir(s,s.kasa>s.dava.ceza*1.5);if(M.yolBitti(s))break;M.adim(s)}if(!s.bitti)M.yayinla(s)}
const deger=(s,w)=>{while(s.w<w&&!s.bitti){if(s.dava)M.davaBitir(s,s.kasa>s.dava.ceza*1.5);M.adim(s)}return s.bitti==='iflas'?-50:s.kul*M.AYAR.ucret*12+s.kasa};
for(let t=0;t<50;t++){const s=M.yeniOyun(5000+t*31);while(!s.bitti){if(s.surum)for(let i=0;i<6;i++){const ih=Math.ceil(s.kul*1.3/50)+s.ins*3;if(s.kasa<4+M.sunFiyat(s))break;if(s.sun<ih)M.sunAl(s);else if(M.gelir(s).net>.6&&s.ins<6)M.insAl(s);else break}
  oku(s);if(s.bitti||!M.labGir(s))break;
  if(s.mod.length){const w=s.w+14;let b=null,bv=-1e9;for(const k in S){const c=structuredClone(s);bitir(c,S[k]);const v=deger(c,w);if(v>bv+.05){bv=v;b=k}}N++;say[b]=(say[b]||0)+1;const f=s.firt.some(f=>f.d===1)||s.ilgi>0?'firtina':'sakin';dur[f][b]=(dur[f][b]||0)+1;
   if(s.mod.length>1){let bm=null,mv=-1e9;for(const m of s.mod){const c=structuredClone(s);bitir(c,1,m.no);const v=deger(c,w);if(v>mv){mv=v;bm=m}}const eski=s.mod.indexOf(bm)<s.mod.length-1?'eski':'yeni';kar[eski]=(kar[eski]||0)+1;karN[bm.kisi]=(karN[bm.kisi]||0)+1}}
  bitir(s,[.34,1,1.8][t%3])}}
console.log('karar',N,say,dur,'en iyi agent',kar,karN);
