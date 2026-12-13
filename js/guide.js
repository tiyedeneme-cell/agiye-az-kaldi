/* AGI'ye Az Kaldı — adım adım rehber: başta her şey kilitli, oyun ilerledikçe açılır.
   Her adımda tek bir şey parlar; sadece ona dokunulabilir. */
'use strict';
const TABN={merkez:'Merkez',ekip:'Ekip',model:'Model',altyapi:'Altyapı',finans:'Finans',dunya:'Dünya'};
const LOCKMSG={ekip:'Ekip birazdan açılacak.',model:'Model, ilk çalışanını alınca açılır.',altyapi:'Altyapı, ilk eğitim bitince ya da 4. ayda açılır.',finans:'Finans 2. ayda açılır. Önce biraz çalış.',dunya:'Dünya, ilk modelini yayınlayınca açılır. Şu an dünya seni tanımıyor.'};
/* hedefler: her biri birkaç adım. nav = o sekmeye dokun; sel = şu düğmeye dokun; ok = bilgi, "Tamam" ile geçilir */
const GOALS={
 ekip:{unl:['ekip'],steps:[
  {nav:'ekip',x:'Önce bir ekip lazım. Aşağıda parlayan Ekip düğmesine dokun.'},
  {sel:'[data-a="hire"][data-v="R:1"]',x:'Bir araştırmacı al. Araştırmacılar modeli akıllandırır. Ve kahveyi bitirir.'}]},
 model:{unl:['model'],steps:[
  {nav:'model',x:'Şimdi asıl iş. Model düğmesine dokun.'},
  {sel:'[data-a="train"]:not([disabled])',x:'İlk modelini eğit. En üstteki küçük model en hızlısı. Dokun, başlasın.'}]},
 end:{steps:[
  {sel:'#endBtn',x:'Bu ay için bu kadar. Ayı bitir düğmesine dokun. Zaman ilerlesin, eğitim de.'}]},
 kpis:{unl:['kpis'],steps:[
  {sel:'#kpis',ok:1,x:'Yeni: göstergeler açıldı. Kullanıcı, hype, güven, moral, stres. Sağa kaydırınca hepsini görürsün.'}]},
 agenda:{unl:['agenda'],steps:[
  {nav:'merkez',x:'Merkez\'de yeni bir şey var. Merkez düğmesine dokun.'},
  {sel:'.card.agc',ok:1,x:'Yeni: kurucu zamanı. Her ay birkaç hakkın var. Duyuru yap, basına çık ya da dinlen. Stresin artarsa dinlen.'}]},
 finans:{unl:['finans'],steps:[
  {nav:'finans',x:'Para azalıyor. Yeni: Finans açıldı. Dokun.'},
  {sel:'[data-a="pitch"]:not([disabled])',x:'Bir yatırımcıya sunum yap. Parlayan düğmeye dokun. Gülümse. "Devrim" de.'}]},
 altyapi:{unl:['altyapi','altpower'],steps:[
  {nav:'altyapi',x:'Yeni: Altyapı açıldı. GPU almanın zamanı geldi. Dokun.'},
  {sel:'[data-a="gpu"]:not([disabled])',x:'GPU al. Ne kadar çok GPU, o kadar hızlı eğitim. Teslimat birkaç ay sürer.'},
  {sel:'[data-a="colo"][data-v="1"]:not([disabled])',x:'GPU\'lar elektrik ve yer ister. 1 MW raf kirala ki fişe takılacak bir yer olsun.'}]},
 release:{steps:[
  {nav:'model',x:'Testler bitti! Model düğmesine dokun.'},
  {sel:'[data-a="release"]',x:'Yayınla düğmesine dokun. Dünyaya ilk modelini göster. Elleri titreyen ilk kurucu sen değilsin.'}]},
 dunya:{unl:['dunya','arena','modelfull','sales'],steps:[
  {nav:'dunya',x:'Artık dünya seni tanıyor. Yeni: Dünya açıldı. Dokun.'},
  {sel:'#main',ok:1,x:'Rakiplerin, haberler ve Y akışı burada. Ultman seni izliyor. Ayrıca Model\'de arena, araştırma ve fiyat; Ekip\'te satış ve pazarlama açıldı.'}]},
 act2:{unl:['law','stars','heat','finfull','dc'],steps:[
  {sel:'#nav',ok:1,x:'Yarış başladı. Yeni: yıldız transferleri, hukuk ekibi, veri merkezleri, yönetim kurulu, borç ve halka arz açıldı. Hepsini kullanmak zorunda değilsin.'}]},
 finfull:{unl:['finfull'],steps:[
  {sel:'#nav [data-v="finans"]',ok:1,x:'İlk yatırımı aldın. Yeni: Finans\'ta yönetim kurulu ve ortaklık tablosu açıldı. Artık sana patron gibi bakan insanlar var.'}]}
};
function U(s,k){return !s||!s.unl||!!s.unl[k]}
G.U=U;
function gq(s,id){if(!s.gq)return;if(s.gdone[id]||s.gq.includes(id))return;s.gq.push(id)}
function checkUnl(s){
 if(!s||!s.gq)return;
 if(s.m>=1)gq(s,'kpis');
 if(s.m>=2)gq(s,'finans');
 if(s.m>=2)gq(s,'agenda');
 if(s.ver>=1||s.test||s.m>=4)gq(s,'altyapi');
 if(s.qReady>s.q&&!s.modelRel)gq(s,'release');
 if(s.modelRel)gq(s,'dunya');
 if(s.round>=1&&s.act<2)gq(s,'finfull');
 if(s.act>=2){gq(s,'act2');for(const k of ['ekip','model','finans','altyapi','altpower','kpis','agenda','dunya','arena','modelfull','sales'])s.unl[k]=1}
}
G.checkUnl=checkUnl;
let GD=null;/* o an gösterilen adım */
function gHide(){const o=$('#guide');if(o)o.hidden=true;document.querySelectorAll('.g-on').forEach(e=>e.classList.remove('g-on'));GD=null}
function gStep(s){
 while(s.gq.length){
  const id=s.gq[0],g=GOALS[id];
  if(!g||s.gdone[id]){s.gq.shift();s.gi=0;continue}
  if(s.gi===0&&!s.gst){s.gst=1;for(const k of g.unl||[])s.unl[k]=1}
  const st=g.steps[s.gi];
  if(!st){s.gdone[id]=1;s.gq.shift();s.gi=0;s.gst=0;continue}
  if(st.nav&&TAB===st.nav){s.gi++;continue}
  const el=st.nav?$(`#nav [data-v="${st.nav}"]`):$(st.sel);
  if(!el||el.disabled){s.gi++;continue}
  return {id,st,el};
 }
 return null;
}
function gBlocked(){const v=id=>{const e=$(id);return e&&!e.hidden};return v('#dlg')||v('#modal')||v('#screen')||!!$('#tour')||BUSY||G.GUIDE_OFF}
function guideTick(){
 const s=S;
 if(!s||!s.gq||s.ended){gHide();return}
 checkUnl(s);
 if(gBlocked()){gHide();return}
 const cur=gStep(s);
 renderNavLocks();
 if(!cur){gHide();return}
 GD=cur;gDraw();
}
function gDraw(){
 if(!GD)return;
 const {st,el}=GD;
 let o=$('#guide');if(!o){o=document.createElement('div');o.id='guide';document.body.appendChild(o)}
 o.hidden=false;
 document.querySelectorAll('.g-on').forEach(e=>{if(e!==el)e.classList.remove('g-on')});
 el.classList.add('g-on');
 let r=el.getBoundingClientRect();const H=window.innerHeight||700;
 if(!st.nav&&(r.top<60||r.bottom>H-140)&&el.scrollIntoView){el.scrollIntoView({block:'center'});r=el.getBoundingClientRect()}
 const pad=6,top=Math.max(4,r.top-pad),h=Math.min(H-top-4,r.height+pad*2);
 const below=top+h<H*.5;
 const w=resolveWho('cof',S);
 o.innerHTML=`<div class="ghole" style="left:${Math.max(4,r.left-pad)}px;top:${top}px;width:${r.width+pad*2}px;height:${h}px"></div>
 ${st.ok?'':`<div class="gfing" style="left:${r.left+r.width/2-18}px;top:${below?top+h-6:top-40}px">${below?'👆':'👇'}</div>`}
 <div class="gbox" style="${below?`top:${Math.min(H-200,top+h+(st.ok?10:34))}px`:`bottom:${Math.max(10,H-top+(st.ok?10:34))}px`}">
  <div class="tpp pp">${P(w,S,'grin')}</div><div class="ttx"><p>${esc(st.x)}</p>${st.ok?`<div class="tbt">${btn('gOk',null,'Tamam','sm pri')}</div>`:''}</div>
 </div>`;
}
function renderNavLocks(){
 const s=S;if(!s)return;
 document.querySelectorAll('#nav button').forEach(b=>{const k=b.dataset.v;const lk=k!=='merkez'&&!U(s,k);b.classList.toggle('lk',lk);b.classList.toggle('nw',!lk&&!!s.unl&&!!s.unl[k]&&!(s.tabSeen&&s.tabSeen[k])&&k!=='merkez')});
 const kp=$('#kpis');if(kp)kp.style.display=U(s,'kpis')?'':'none';
}
G.renderNavLocks=renderNavLocks;
/* sadece parlayan şeye dokunulabilir */
document.addEventListener('click',e=>{
 if(!GD||!S)return;
 const o=$('#guide');if(!o||o.hidden)return;
 if(gBlocked()){gHide();return}
 if(e.target.closest('#guide .gbox')||e.target.closest('#tour'))return;
 if(GD.el.contains(e.target)&&!GD.st.ok){S.gi++;gHide();setTimeout(guideTick,30);return}
 e.stopPropagation();e.preventDefault();
 const b=o.querySelector('.gbox');if(b){b.classList.remove('shk');void b.offsetWidth;b.classList.add('shk')}
 sfx('no');
},true);
ACT.gOk=()=>{if(!S)return;S.gi++;GD=null;guideTick()};
/* her çizimden sonra rehberi güncelle */
const _render=render;render=function(){_render();if(S){if(!S.tabSeen)S.tabSeen={};S.tabSeen[TAB]=1}guideTick()};
const _close=closeModal;closeModal=function(){_close();setTimeout(guideTick,30)};
const _tab=ACT.tab;ACT.tab=v=>{if(S&&!U(S,v)){toast(LOCKMSG[v]||'Henüz kilitli.');sfx('no');return}_tab(v)};
window.addEventListener('resize',()=>{if(GD)gDraw()});
document.addEventListener('scroll',()=>{if(GD)gDraw()},true);
G.guideTick=guideTick;
/* bir pencere açılınca ya da kapanınca rehberi hemen gizle/yeniden çiz */
if(window.MutationObserver){const mo=new MutationObserver(()=>{if(gBlocked())gHide();else setTimeout(guideTick,30)});
 ['#dlg','#modal','#screen'].forEach(id=>{const e=$(id);if(e)mo.observe(e,{attributes:true,attributeFilter:['hidden']})});
 mo.observe(document.body,{childList:true})}
