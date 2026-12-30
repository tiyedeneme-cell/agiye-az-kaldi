/* Gökyüzü: eğitim eğrisi, hava, şehir. Pencereler kullanıcıyla yanar, fırtına gerçekten gelir. */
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
 function bocek(px,py,a,b){x.save();x.translate(px,py);x.rotate(a);x.scale(b,b);x.strokeStyle='#2b2140';x.lineWidth=1.3;const k=az?0:Math.sin(t*14+px)*1.3;x.beginPath();for(const u of[-2.6,0,2.6]){x.moveTo(u,-2);x.lineTo(u+k*.5,-6);x.moveTo(u,2);x.lineTo(u-k*.5,6)}x.stroke();x.fillStyle='#ff6b4f';x.beginPath();x.ellipse(0,0,5,3.6,0,0,7);x.fill();x.stroke();x.fillStyle='#2b2140';x.beginPath();x.arc(4.6,0,2,0,7);x.fill();x.restore()}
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
  /* eğri */
  const T=s.taslak,iz=T.iz,son=iz[iz.length-1],on=iz[iz.length-2]||son,uc=[on[0]+(son[0]-on[0])*ara,on[1]+(son[1]-on[1])*ara];
  const ust=Math.min(96,H*.46),alt=H-(H>300?72:34),hf=Math.max(9,uc[0]*1.3,golge?golge.iz[golge.iz.length-1][0]*1.02:0),mx=Math.max(7,uc[1]*1.18,golge?golge.q*1.3:0),
   PX=h=>22+h/hf*(W-74),PY=q=>alt-q/mx*(alt-ust);
  const yol=(L,b)=>{x.beginPath();L.forEach((p,i)=>i?x.lineTo(PX(p[0]),PY(p[1])):x.moveTo(PX(p[0]),PY(p[1])));if(b)x.lineTo(PX(b[0]),PY(b[1]))};
  x.lineJoin=x.lineCap='round';
  if(golge){yol(golge.iz);x.strokeStyle='rgba(255,255,255,.42)';x.lineWidth=2.5;x.setLineDash([2,6]);x.stroke();x.setLineDash([]);const u=golge.iz[golge.iz.length-1],gx=PX(u[0]),gy=PY(golge.q);x.fillStyle='#fff';x.beginPath();x.arc(gx,gy,4,0,7);x.fill();const sag=gx>W-120;yaz(golge.ad+' '+nf(golge.q),sag?gx-8:gx+9,gy+(Math.abs(gy-PY(uc[1]))<30&&Math.abs(gx-PX(uc[0]))<190?26:5),13,sag?'right':'left')}
  if(iz.length>1){const g2=iz.slice(0,-1);
   yol(g2,uc);x.lineTo(PX(uc[0]),alt+6);x.lineTo(PX(0),alt+6);x.closePath();x.fillStyle='rgba(255,255,255,.13)';x.fill();
   yol(g2,uc);x.strokeStyle='#143a63';x.lineWidth=9;x.stroke();yol(g2,uc);x.strokeStyle='#fff';x.lineWidth=5;x.stroke()}
  /* taslaktaki böcekler eğrinin üstünde gezer */
  const nb=Math.min(16,Math.round(T.bug));for(let i=0;i<nb&&iz.length>3;i++){const k=(rs(i+7)*.92+(az?0:t*.012*(i%2?1:-1)))%1,kk=(k+1)%1*(iz.length-2),j=Math.floor(kk),a=iz[j],b=iz[j+1],u=kk-j;const X=PX(a[0]+(b[0]-a[0])*u),Y=PY(a[1]+(b[1]-a[1])*u),ac=Math.atan2(PY(b[1])-PY(a[1]),PX(b[0])-PX(a[0]));bocek(X,Y-6,ac,1)}
  const hx=PX(uc[0]),hy=PY(uc[1]);x.fillStyle='#ffcf4a';x.strokeStyle='#143a63';x.lineWidth=3;x.beginPath();x.arc(hx,hy,8,0,7);x.fill();x.stroke();
  yaz(nf(uc[1]),hx,hy-16,24,'center');
 }
 return{ciz,cak(){simsek=1},bocek};
})();
