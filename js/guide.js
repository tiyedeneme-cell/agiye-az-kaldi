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
  if(s.gskip){for(const k of g.unl||[])s.unl[k]=1;s.gdone[id]=1;s.gq.shift();s.gi=0;s.gst=0;continue}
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
 const first=!GD||GD.el!==cur.el||GD.st!==cur.st;GD=cur;gDraw(first);
}
function gDraw(first){
 if(!GD)return;
 const {st,el}=GD;
 let o=$('#guide');if(!o){o=document.createElement('div');o.id='guide';document.body.appendChild(o)}
 o.hidden=false;
 document.querySelectorAll('.g-on').forEach(e=>{if(e!==el)e.classList.remove('g-on')});
 el.classList.add('g-on');
 const H=window.innerHeight||700,W=window.innerWidth||400;
 let r=el.getBoundingClientRect();
 /* sadece adım ilk çizildiğinde kaydır; kullanıcı sonra serbestçe kaydırabilsin */
 if(first&&!st.nav&&el.scrollIntoView&&(r.top<70||r.bottom>H-150)){el.scrollIntoView({block:r.height>H*.5?'start':'center'});r=el.getBoundingClientRect()}
 const pad=6,top=Math.max(4,r.top-pad),bot=Math.min(H-4,r.bottom+pad),h=Math.max(20,bot-top);
 const left=Math.max(4,r.left-pad),wd=Math.min(W-8,r.width+pad*2);
 const sa=top,sb=H-bot;/* üstte ve altta kalan boşluk */
 const w=resolveWho('cof',S);
 const fing=st.ok?'':(sb>=sa?`<div class="gfing" style="left:${r.left+r.width/2-18}px;top:${Math.min(H-50,bot-6)}px">👆</div>`:`<div class="gfing" style="left:${r.left+r.width/2-18}px;top:${Math.max(4,top-40)}px">👇</div>`);
 o.innerHTML=`<div class="ghole" style="left:${left}px;top:${top}px;width:${wd}px;height:${h}px"></div>${fing}
 <div class="gbox"><div class="tpp pp">${P(w,S,'grin')}</div><div class="ttx"><p>${esc(st.x)}</p><div class="tbt">${btn('gSkip',null,'Rehberi kapat','sm ghost')}${st.ok?btn('gOk',null,'Tamam','sm pri'):''}</div></div></div>`;
 gPlace();
}
/* konuşma kutusunu her zaman ekranın içinde tut: boşluk neredeyse oraya, yoksa altta sabit */
function gPlace(){
 const o=$('#guide');if(!o||o.hidden||!GD)return;
 const b=o.querySelector('.gbox'),hole=o.querySelector('.ghole');if(!b||!hole)return;
 const H=window.innerHeight||700,bh=b.offsetHeight||130;
 const top=parseFloat(hole.style.top)||0,bot=top+(parseFloat(hole.style.height)||0);
 const gap=GD.st.ok?10:44;
 let y;
 if(H-bot>=bh+gap+8)y=bot+gap;
 else if(top>=bh+gap+8)y=top-gap-bh;
 else y=H-bh-12-((S&&$('#nav'))?($('#nav').offsetHeight||0):0);
 y=Math.max(8,Math.min(H-bh-8,y));
 b.style.top=y+'px';b.style.bottom='auto';
}
function gRedraw(){if(!GD)return;const o=$('#guide');if(!o||o.hidden)return;
 const r=GD.el.getBoundingClientRect(),H=window.innerHeight||700,W=window.innerWidth||400,pad=6;
 const top=Math.max(4,r.top-pad),bot=Math.min(H-4,r.bottom+pad);
 const hole=o.querySelector('.ghole');if(hole){Object.assign(hole.style,{left:Math.max(4,r.left-pad)+'px',top:top+'px',width:Math.min(W-8,r.width+pad*2)+'px',height:Math.max(20,bot-top)+'px'})}
 const f=o.querySelector('.gfing');if(f)f.style.display=(r.bottom<0||r.top>H)?'none':'';
 gPlace()}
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
 /* bilgi adımında ekrana dokunmak = Tamam */
 if(GD.st.ok){ACT.gOk();return}
 const b=o.querySelector('.gbox');if(b){b.classList.remove('shk');void b.offsetWidth;b.classList.add('shk')}
 sfx('no');
},true);
ACT.gOk=()=>{if(!S)return;S.gi++;GD=null;guideTick()};
ACT.gSkip=()=>{if(!S)return;S.gskip=1;gStep(S);gHide();toast('Rehber kapandı. Yeni şeyler yine açılacak, YENİ etiketiyle.');save()};
/* her çizimden sonra rehberi güncelle */
const _render=render;render=function(){_render();if(S){if(!S.tabSeen)S.tabSeen={};S.tabSeen[TAB]=1}guideTick()};
const _close=closeModal;closeModal=function(){_close();setTimeout(guideTick,30)};
const _tab=ACT.tab;ACT.tab=v=>{if(S&&!U(S,v)){toast(LOCKMSG[v]||'Henüz kilitli.');sfx('no');return}_tab(v)};
window.addEventListener('resize',()=>{if(GD)gRedraw()});
document.addEventListener('scroll',()=>{if(GD)gRedraw()},true);
G.guideTick=guideTick;
/* bir pencere açılınca ya da kapanınca rehberi hemen gizle/yeniden çiz */
if(window.MutationObserver){const mo=new MutationObserver(()=>{if(gBlocked())gHide();else setTimeout(guideTick,30)});
 ['#dlg','#modal','#screen'].forEach(id=>{const e=$(id);if(e)mo.observe(e,{attributes:true,attributeFilter:['hidden']})});
 mo.observe(document.body,{childList:true})}
