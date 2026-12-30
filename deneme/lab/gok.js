/* Gökyüzü: yol, hava, şehir. Noktalı yol hazırlanan veridir; dolu çizgi modelin yürüdüğü kısımdır, taralı bant şüphelidir. Pencereler kullanıcıyla yanar, fırtına gerçekten gelir. */
const Gok=(()=>{
 const cv=document.getElementById('cv'),x=cv.getContext('2d');let W=0,H=0,D=1,hava=0,simsek=0,t=0,bin=[];
 const az=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const kar=(a,b,k)=>`rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*k)).join()})`;
 const rs=n=>{const q=Math.sin(n*127.1+311.7)*43758.5453;return q-Math.floor(q)};
 function kur(){const r=cv.getBoundingClientRect();if(!r.width)return;D=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*D;cv.height=H*D;
  bin=[];let X=-6,i=0;while(X<W){const g=26+rs(i)*34,h=26+rs(i+50)*Math.min(64,H*.2);bin.push({X,g,h,tip:rs(i+9)});X+=g+1+(rs(i+3)<.2?8:0);i++}
  let n=0;for(const b of bin){b.p=[];for(let yy=9;yy<b.h-8;yy+=11)for(let xx=6;xx<b.g-8;xx+=10)b.p.push({xx,yy,s:rs(n++*3.3)})}}
 const ro=new ResizeObserver(kur);ro.observe(cv);
 function bulut(cx,cy,r,renk){x.fillStyle=renk;x.beginPath();x.arc(cx,cy,r,0,7);x.arc(cx+r*1.1,cy-r*.45,r*1.15,0,7);x.arc(cx+r*2.4,cy-r*.1,r*.95,0,7);x.rect(cx,cy,r*2.4,r*.98);x.fill()}
 const nf=v=>v.toFixed(1).replace('.',',');
 function yaz(s,X,Y,b,al,kon){x.font=`700 ${b}px "Space Grotesk",Inter,sans-serif`;x.textAlign=al||'left';x.lineJoin='round';x.strokeStyle=kon||'#143a63';x.lineWidth=4;x.strokeText(s,X,Y);x.fillStyle='#fff';x.fillText(s,X,Y)}
 function ciz(s,dt,ara,golge){
  if(!W){kur();if(!W)return}t+=dt;
  const f=s.firt.find(q=>q.d===1);let hed=f?Math.min(.72,.2+(s.w-f.soz)*.07):0;if(s.ilgi>0)hed=Math.max(hed,s.ilgi>2.5?1:s.ilgi/2.5);
  hava+=(hed-hava)*Math.min(1,dt*1.4);simsek=Math.max(0,simsek-dt*2.2);
  x.setTransform(D,0,0,D,0,0);
  const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,kar([38,112,178],[24,29,50],hava));g.addColorStop(1,kar([146,206,236],[92,101,130],hava));x.fillStyle=g;x.fillRect(0,0,W,H);
  if(simsek>.55){x.fillStyle=`rgba(255,255,255,${(simsek-.5)*.9})`;x.fillRect(0,0,W,H)}
  /* güneş, bulutlar */
  if(hava<.8){x.globalAlpha=1-hava/.8;x.fillStyle='#ffdf7e';x.beginPath();x.arc(W*.86,H*.34,20,0,7);x.fill();x.globalAlpha=1}
  const n=3+Math.round(hava*9);for(let i=0;i<n;i++){const r=13+rs(i)*15+hava*13,v=az?0:t*(2+rs(i+5)*3)*(1+hava*3),X=((rs(i+20)*(W+200)+v)%(W+220))-120,Y=H*(.14+rs(i+30)*.24);x.globalAlpha=.5+hava*.35;bulut(X,Y,r,kar([190,226,244],[50,57,84],hava))}x.globalAlpha=1;
  /* şehir */
  const yer=H,yan=1-Math.exp(-s.kul/230);
  for(const b of bin){x.fillStyle=kar([42,96,146],[27,33,55],hava);x.fillRect(b.X,yer-b.h,b.g,b.h);if(b.tip<.3){x.fillRect(b.X+b.g*.3,yer-b.h-8,2,8)}else if(b.tip>.75){x.beginPath();x.moveTo(b.X,yer-b.h);x.lineTo(b.X+b.g/2,yer-b.h-11);x.lineTo(b.X+b.g,yer-b.h);x.fill()}
   for(const p of b.p){const a=p.s<yan&&!(s.kapali>0);x.fillStyle=a?'#ffd968':kar([58,115,166],[40,47,74],hava);x.fillRect(b.X+p.xx,yer-b.h+p.yy,5,6)}}
  /* yağmur */
  if(hava>.8&&!az){x.strokeStyle='rgba(205,220,245,.5)';x.lineWidth=1.4;x.beginPath();for(let i=0;i<90;i++){const X=((rs(i)*W*1.3-t*90)%(W*1.3)+W*1.3)%(W*1.3),Y=(rs(i+400)*H+t*(520+rs(i)*160))%H;x.moveTo(X,Y);x.lineTo(X-3,Y+13)}x.stroke()}
  /* yol: hazırlanan veri */
  const T=s.taslak,lab=s.evre==='lab',N=12,yolP=[[0,0,null]],bon=[];
  const ekle=(p,son)=>{for(let i=1;i<=N;i++){const k=i/N*son;yolP.push([p.x0+p.L*k,p.q0+egri(p,k),p.k])}if(p.kom&&son>=1)bon.push([p.x0+p.L,p.q0+p.g+p.sic,p.kom])};
  for(const p of T.yol)ekle(p,1);const u=T.su;if(u)ekle({k:u.k,L:OKU[u.k].yol*T.boy,x0:T.uz,q0:T.tav,g:u.g,sic:u.sic},Math.min(1,(u.x+(ara||0)*AYAR.dt)/u.hf));
  const iz=T.cizgi,n3=Math.min(3,iz.length-1),yer3=iz.length-1-n3+n3*Math.min(1,ara),i3=Math.min(iz.length-1,Math.floor(yer3)),z0=iz[i3],z1=iz[i3+1]||z0,uc=lab?z0.map((v,i)=>v+(z1[i]-v)*(yer3-i3)):yolP[yolP.length-1],ysn=yolP[yolP.length-1];
  const gs=golge&&golge.cizgi[golge.cizgi.length-1],xm=Math.max(4.4*T.boy,ysn[0]*1.1,lab?uc[0]*1.12:0,gs?gs[0]*1.02:0),mx=Math.max(7,ysn[1]*1.15,uc[1]*1.15,golge?golge.q*1.25:0);
  const ust=Math.min(118,H*.5),alt=H-(H>300?72:30),PX=h=>22+h/xm*(W-70),PY=q=>alt-q/mx*(alt-ust);
  const ciz_=(L)=>{x.beginPath();L.forEach((p,i)=>i?x.lineTo(PX(p[0]),PY(p[1])):x.moveTo(PX(p[0]),PY(p[1])))};
  x.lineJoin=x.lineCap='round';
  if(golge){ciz_(golge.cizgi);x.strokeStyle='rgba(255,255,255,.4)';x.lineWidth=2.5;x.setLineDash([2,6]);x.stroke();x.setLineDash([]);const gx=PX(gs[0]),gy=PY(golge.q);x.fillStyle='#fff';x.beginPath();x.arc(gx,gy,4,0,7);x.fill();const sag=gx>105;if(Math.hypot(gx-PX(uc[0]),gy-PY(uc[1]))>95)yaz(golge.ad+' '+nf(golge.q),sag?gx-8:gx+9,gy+(sag?-9:5),13,sag?'right':'left')}
  /* hazırlanan yol noktalı durur */
  if(yolP.length>1){if(!lab){ciz_(yolP);x.lineTo(PX(ysn[0]),alt+6);x.lineTo(PX(0),alt+6);x.closePath();x.fillStyle='rgba(255,255,255,.1)';x.fill()}
   ciz_(yolP);x.strokeStyle='#143a63';x.lineWidth=11;x.globalAlpha=lab?.45:.9;x.stroke();x.globalAlpha=1;
   x.setLineDash([.1,10]);for(const p of [...T.yol.map(p=>p.k).filter((k,i,a)=>a.indexOf(k)===i),...(u?[u.k]:[])]){x.strokeStyle=RENK[p];x.lineWidth=6.5;x.beginPath();for(let a=1;a<yolP.length;a++)if(yolP[a][2]===p){x.moveTo(PX(yolP[a-1][0]),PY(yolP[a-1][1]));x.lineTo(PX(yolP[a][0]),PY(yolP[a][1]))}x.stroke()}x.setLineDash([])}
  /* yürünen kısım */
  if(lab&&iz.length>1){const L=[...iz.slice(0,i3+1),uc];
   ciz_(L);x.lineTo(PX(uc[0]),alt+6);x.lineTo(PX(0),alt+6);x.closePath();x.fillStyle='rgba(255,255,255,.2)';x.fill();
   ciz_(L);x.strokeStyle='#143a63';x.lineWidth=13;x.stroke();
   for(let a=1;a<L.length;a++){const p=L[a-1],q=L[a],b=T.yol.find(y=>q[0]<=y.x0+y.L+1e-6);x.beginPath();x.moveTo(PX(p[0]),PY(p[1]));x.lineTo(PX(q[0]),PY(q[1]));x.strokeStyle=b?RENK[b.k]:RENK.gizli;x.lineWidth=8;x.stroke()}
   if(uc[2]>.05){ciz_(L);for(const p of [...L].reverse())x.lineTo(PX(p[0]),PY(p[1]-p[2]));x.closePath();x.save();x.clip();x.fillStyle='rgba(229,69,47,.5)';x.fillRect(0,0,W,H);x.strokeStyle='#ffd0c4';x.lineWidth=2;x.beginPath();for(let k=-H;k<W+H;k+=8){x.moveTo(k,H);x.lineTo(k+H,0)}x.stroke();x.restore()}}
  /* birleşen iki parça: yolun üstünde düğüm */
  const sira=bon.find(b=>!lab||b[0]>uc[0]+1e-3);
  for(const b of bon){const g=lab&&b[0]<=uc[0]+1e-3,X=PX(b[0]),Y=PY(b[1]),r=b===sira&&!az?8+Math.sin(t*4)*1.2:7;x.beginPath();x.arc(X,Y,r,0,7);x.fillStyle=g?'#8ff0bd':'#fff';x.fill();x.lineWidth=3.5;x.strokeStyle='#143a63';x.stroke();if(lab&&b===sira&&X-PX(uc[0])>34){const w=X>W-90;yaz(KOMBO[b[2]].ad,w?X+6:X,Y-15,14,w?'right':'center')}}
  if(lab&&s.kalanHf!=null)yaz(Math.max(1,Math.ceil(s.kalanHf))+' hf',Math.min(W-10,PX(ysn[0])+8),PY(ysn[1])+25,17,'right');
  const hx=PX(uc[0]),hy=PY(uc[1]);x.fillStyle=lab?'#ffcf4a':'#fff';x.strokeStyle='#143a63';x.lineWidth=3;x.beginPath();x.arc(hx,hy,lab?10:7,0,7);x.fill();x.stroke();
  if(yolP.length>1||lab)yaz(nf(uc[1]),Math.min(W-26,Math.max(26,hx)),hy-18,24,'center');
 }
 return{ciz,cak(){simsek=1}};
})();
