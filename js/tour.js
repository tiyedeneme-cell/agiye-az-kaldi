/* AGI'ye Az Kaldı — açılış turu: her ekranı ve seçeneği tek tek gösterir */
'use strict';
const TOUR=[
 {sel:'#top',t:'Şirketin burada',x:'Sol üstte logon ve adın. Sağdaki kutu kasadaki para ve kaç aylık paran kaldığı. Para biterse şirket de biter. Basit ama acımasız.'},
 {sel:'#kpis',t:'Göstergeler',x:'Kullanıcı, hype, güven, moral ve stres. Hype yatırımcıyı, güven kullanıcıyı, moral ekibi tutar. Stres ise seni yer.'},
 {tab:'merkez',sel:'#main',t:'Merkez',x:'Her ay sınırlı kurucu zamanın var. Sunum yap, duyuru yap, basına çık ya da dinlen. Ofisini ve çalışanlarını da burada görürsün.'},
 {tab:'ekip',sel:'#main',t:'Ekip',x:'Araştırmacı modeli zekileştirir, mühendis eğitimi ve testi hızlandırır, satışçı para getirir, hukukçu davaları savuşturur. Yıldız transferleri de burada.'},
 {tab:'model',sel:'#main',t:'Model',x:'Asıl iş burada: 1) Eğitim başlat. 2) Model %100 test edilsin. 3) Yayınla. Her yeni model bir sürüm: v1, v2, v3. GPU ve araştırma arttıkça her şey hızlanır.'},
 {tab:'altyapi',sel:'#main',t:'Altyapı',x:'GPU al, bulut kirala, veri merkezi kur. Ne kadar hesaplama gücün varsa modelin o kadar büyük ve hızlı olur. Elektrik faturası da o kadar büyük olur.'},
 {tab:'finans',sel:'#main',t:'Finans',x:'Yatırımcılara sunum yap, pazarlık et, kurulu idare et. Her yatırım şirketin bir parçasını götürür. Nermin Hala dolma da getirir.'},
 {tab:'dunya',sel:'#main',t:'Dünya',x:'Rakipler, haberler ve Y akışı. Ultman küçük harfle yazar, Elron gece üçte yazar, Jen ceketini değiştirmez.'},
 {tab:'merkez',sel:'#endBtn',t:'Ayı bitir',x:'Kararlarını verince ayı bitir. İlk tavsiyem: Model sekmesinden kısa bir eğitim başlat, sonra Finans\'tan para bul. Bol şans, insanlığı değiştir. Ya da en azından kirayı öde.'}
];
let TI=-1;
function tourStart(){TI=0;tourShow()}
function tourOk(st){return !st.tab||!S||U(S,st.tab)}
function tourEnd(){TI=-1;const o=$('#tour');if(o)o.remove();CFG.tour=true;saveCfg();TAB='merkez';render()}
function tourShow(){
 while(TOUR[TI]&&!tourOk(TOUR[TI]))TI++;const st=TOUR[TI];if(!st){tourEnd();return}
 if(st.tab&&TAB!==st.tab){TAB=st.tab;render();$('#main').scrollTop=0}
 let o=$('#tour');if(!o){o=document.createElement('div');o.id='tour';document.body.appendChild(o)}
 const el=$(st.sel),r=el?el.getBoundingClientRect():{left:20,top:80,width:300,height:200};
 const H=window.innerHeight||700,pad=6;
 const top=Math.max(4,r.top-pad),h=Math.min(H-top-4,r.height+pad*2);
 const below=top+h<H*.55;
 const w=S?resolveWho('cof',S):'hala';
 o.innerHTML=`<div class="thole" style="left:${Math.max(4,r.left-pad)}px;top:${top}px;width:${r.width+pad*2}px;height:${h}px"></div>
 <div class="tbox ${below?'dn2':'up2'}" style="${below?`top:${Math.min(H-230,top+h+10)}px`:`bottom:${Math.max(10,H-top+10)}px`}">
  <div class="tpp pp">${S?P(w,S,'grin'):''}</div>
  <div class="ttx"><span>${TOUR.filter(tourOk).indexOf(st)+1}/${TOUR.filter(tourOk).length}</span><b>${esc(st.t)}</b><p>${esc(st.x)}</p>
  <div class="tbt">${btn('tourSkip',null,'Turu geç','sm ghost')}${btn('tourNext',null,TI<TOUR.length-1?'İleri':'Başla','sm pri')}</div></div></div>`;
 sfx('page');
}
ACT.tourNext=()=>{TI++;tourShow()};
ACT.tourSkip=()=>tourEnd();
ACT.tour=()=>{closeModal();tourStart()};
window.addEventListener('resize',()=>{if(TI>=0)tourShow()});
G.tourStart=tourStart;
