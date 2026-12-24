/* Basit oyuncular ve anı kopyalayan ölçüm.  node olcum/bot.js [oyun] · node olcum/bot.js karar [bas] [n] */
const M=require('../motor.js');if(process.env.A)eval('Object.assign(M.AYAR,'+process.env.A+')');
const deger=s=>s.bitti==='iflas'?s.w*.3:20+s.kasa+3.2*s.al.sunucu*2+s.kul*.22;
const komb=(s,k)=>{const c=komboBul([...s.t.sira,k]);if(!c||s.t.olan[c]!=null)return 0;const K=KOMBO[c],e=K.et,y=Math.pow(.5,M.tekrar(s,c));return((e.buyu||1)-1+(e.ucret||1)-1+(1-(e.kayip||1))*.7+(K.q||0)*1.5)*y};
/* tek ayar: en çok kaç kırmızıya kadar okutur */
const esik=(T,o={})=>({al(s){for(const k of o.sira||['sunucu','defne','usta','ozan','yedek'])if(M.alinir(s,k)&&s.kasa-M.AL[k].f(s)>1.2+(s.canli?0:2)&&M.gelir(s).net-M.AL[k].bak(s)>-1.3)M.al(s,k)},
 yap(s){const t=s.t,n=M.gelir(s).net;let b=-1,v=-1e9;s.masa.forEach((k,i)=>{const r=M.kirmizi(s,k)+(s.al.usta?1:0);if(r>T)return;const x=M.akil(s,k)*(1+(o.kombo===0?0:komb(s,k)*1.2))+(t.q)*(o.kombo===0?0:komb(s,k)*.5)-(o.kork||0)*r*t.q/6;if(x>v){v=x;b=i}});
  const iste=(s.canli?s.canli.q*(o.kat||1.3):s.dunya*.8);
  if(s.kasa<(o.kasa??1.5)&&n<0&&t.q<iste)return M.yanIs(s);
  if(t.q>=iste&&(b<0||o.cik||t.q>=iste*1.35))return M.yayinla(s);
  if(b<0)return t.q>s.dunya*.9&&(!s.canli||t.q>s.canli.q)?M.yayinla(s):M.yanIs(s);
  return M.oku(s,b)}});
const B={};for(let T=0;T<=5;T++)B['en çok '+T+' kırmızı']=esik(T);
Object.assign(B,{'kombosuz 2':esik(2,{kombo:0}),'tartan 3':esik(3,{kork:1.5}),'tartan 4':esik(4,{kork:1.5}),'sabırlı 2':esik(2,{kat:1.9}),'aceleci 2':esik(2,{kat:1.05,cik:1}),
 'hiç almaz 2':{al(){},yap:esik(2).yap},
 'gözü kapalı':{al:esik(2).al,yap(s){return s.t.sira.length>=3?M.yayinla(s):M.oku(s,0)}},
 'rastgele':{al:esik(2).al,yap(s){const r=Math.random();return r<.2&&s.t.q?M.yayinla(s):r<.4?M.yanIs(s):M.oku(s,Math.floor(Math.random()*3))}}});
const sur=(s,b,son)=>{let g=0;while(!s.bitti&&s.w<son&&g++<400){b.al(s);if(!b.yap(s))M.yanIs(s);s.olay=[]}return s};
module.exports={B,sur,esik,deger,M};
if(require.main===module&&process.argv[2]!=='karar'){const N=+process.argv[2]||400;console.log('oyuncu'.padEnd(18),'ayakta  kişi  kasa  sunucu yayın deli hf');
 const SEC=process.argv[3]?process.argv[3].split(','):Object.keys(B);for(const n of SEC){let a=0,k=0,c=0,y=0,d=0,w=0,v=0;for(let i=0;i<N;i++){const s=sur(M.yeniOyun(i*17+1),B[n],999);a+=s.bitti==='ayakta';k+=s.kul;c+=s.kasa;y+=s.no;d+=s.deli;w+=s.w;v+=s.al.sunucu}
  console.log(n.padEnd(18),('%'+Math.round(a/N*100)).padStart(5),(k/N*10).toFixed(0).padStart(6),(c/N).toFixed(0).padStart(5),(v/N).toFixed(1).padStart(6),(y/N).toFixed(1).padStart(6),(d/N).toFixed(1).padStart(5),(w/N).toFixed(0).padStart(4))}}
if(process.argv[2]==='karar'){const bas=+process.argv[3]||0,N=+process.argv[4]||10,b=B['tartan 3'],kop=(s,i)=>{const c=structuredClone(s);c.rs=s.rs+i*7919|0;c.olay=[];return c},R={};
 for(let g=bas;g<bas+N;g++){const s=M.yeniOyun(g*31+7);while(!s.bitti&&s.w<50){b.al(s);if(s.t.q>0){const dn=f=>{let v=0;for(let i=0;i<24;i++){const c=kop(s,i);f(c);sur(c,b,s.w+14);v+=deger(c)/24}return v};
   const v={yayinla:dn(c=>M.yayinla(c)),yanis:dn(c=>M.yanIs(c))};s.masa.forEach((k,i)=>v['oku'+M.kirmizi(s,k)]=Math.max(v['oku'+M.kirmizi(s,k)]??-1e9,dn(c=>M.oku(c,i))));
   const L=Object.entries(v).sort((x,y)=>y[1]-x[1]),o=L[0][0].slice(0,3)==='oku'?'oku':L[0][0],ik=L.find(x=>(x[0].slice(0,3)==='oku'?'oku':x[0])!==o),yak=(L[0][1]-ik[1])/Math.abs(L[0][1]),kk=s.t.k;const z=R[kk]=R[kk]||{n:0,oku:0,yayinla:0,yanis:0,yakin:0};z.n++;z[o]++;if(yak<.07)z.yakin++}
  if(!b.yap(s))M.yanIs(s);s.olay=[]}}console.log(JSON.stringify(R))}
