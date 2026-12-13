/* AGI'ye Az Kaldı v0.8 — Kaan Hoca'nın parmağı: bir düğmeyi gösterir, hiçbir dokunuşu engellemez. */
'use strict';
let GP=null;/* {tab,sel,t,el} */
function gBlocked(){const v=id=>{const e=$(id);return e&&!e.hidden};return v('#dlg')||v('#modal')||v('#screen')||BUSY}
function gHide(){const o=$('#guide');if(o){o.hidden=true;o.innerHTML=''}document.querySelectorAll('.g-on').forEach(e=>e.classList.remove('g-on'))}
function unpoint(){GP=null;gHide()}
function gFind(sel){if(!sel)return null;return [...document.querySelectorAll(sel)].find(e=>!e.disabled)||document.querySelector(sel)}
/* tab: hangi sekmede; sel: hangi düğme; t: Kaan'ın sözü */
function point(tab,sel,t){
 if(!S||CFG.kaanMute)return;GP={tab:tab||null,sel:sel||null,t:t||'',first:1};gTick();
}
G.point=point;G.unpoint=unpoint;
function gTarget(){
 if(!GP)return null;
 if(GP.tab&&TAB!==GP.tab){const b=$(`#nav [data-v="${GP.tab}"]`);return b?{el:b,nav:1}:null}
 if(!GP.sel)return null;const el=gFind(GP.sel);return el?{el}:null;
}
function gTick(){
 if(!GP||!S||S.ended||gBlocked()){gHide();return}
 const tg=gTarget();
 let o=$('#guide');if(!o){o=document.createElement('div');o.id='guide';document.body.appendChild(o)}
 o.hidden=false;
 document.querySelectorAll('.g-on').forEach(e=>{if(!tg||e!==tg.el)e.classList.remove('g-on')});
 const txt=tg&&tg.nav?`${TABS[GP.tab]} sekmesine dokun. ${GP.t}`:GP.t;
 if(!tg){o.innerHTML=gBox(txt);gPlaceBox(null);GP.first=0;return}
 const el=tg.el;el.classList.add('g-on');
 const H=innerHeight||700;let r=el.getBoundingClientRect();
 /* sadece ilk gösterişte bir kez kaydır; sonra kullanıcı serbest */
 if(GP.first&&!tg.nav&&el.scrollIntoView&&(r.top<70||r.bottom>H-160)){el.scrollIntoView({block:'center',behavior:'smooth'});GP.first=0;setTimeout(gRedraw,450)}
 GP.first=0;
 o.innerHTML=`<div class="gring"></div><div class="gfing">👆</div>`+gBox(txt);
 gRedraw();
}
function gBox(t){return `<div class="gbox"><div class="tpp pp">${P('kaan',S,'grin')}</div><div class="ttx"><p>${esc(t)}</p>${btn('gClose',null,'Kapat','sm ghost')}</div></div>`}
function gRedraw(){
 const o=$('#guide');if(!o||o.hidden||!GP)return;const tg=gTarget();if(!tg){gPlaceBox(null);return}
 const r=tg.el.getBoundingClientRect(),H=innerHeight||700,W=innerWidth||400,pad=6;
 const ring=o.querySelector('.gring'),f=o.querySelector('.gfing');
 const vis=r.bottom>0&&r.top<H&&r.width>0;
 if(ring){ring.style.display=vis?'':'none';Object.assign(ring.style,{left:Math.max(2,r.left-pad)+'px',top:Math.max(2,r.top-pad)+'px',width:Math.min(W-4,r.width+pad*2)+'px',height:(r.height+pad*2)+'px'})}
 if(f){f.style.display=vis?'':'none';const below=r.top<H*.55;f.textContent=below?'👆':'👇';f.style.left=(r.left+r.width/2-18)+'px';f.style.top=(below?r.bottom+2:r.top-44)+'px'}
 gPlaceBox(vis?r:null);
}
/* konuşma kutusu: hedefin olmadığı yarıda; ekran dışına taşmaz */
function gPlaceBox(r){
 const o=$('#guide'),b=o&&o.querySelector('.gbox');if(!b)return;
 const H=innerHeight||700,nav=$('#nav'),nh=(nav&&nav.offsetHeight)||64,bh=b.offsetHeight||110;
 let y;if(!r)y=H-nh-bh-90;else if(r.top>H*.5)y=Math.max(70,r.top-bh-60);else y=Math.min(H-nh-bh-80,r.bottom+60);
 b.style.top=Math.max(64,Math.min(H-bh-8,y))+'px';
}
ACT.gClose=()=>{unpoint();if(S)S.tut=0;toast('Parmak kapandı. Kaan Hoca\'yı tamamen susturmak için Ofis\'teki 🔇 düğmesine dokun.')};
/* hedefe dokununca parmak kaybolur; dokunuş asla engellenmez */
document.addEventListener('click',e=>{
 if(!GP)return;const b=e.target.closest('[data-a]');if(!b)return;
 if(b.closest('#guide'))return;
 const tg=gTarget();
 if(tg&&tg.el.contains(e.target)){if(tg.nav){setTimeout(gTick,40);return}unpoint();return}
 /* başka bir sekmeye geçti: parmağı bırak, ekranı sıkıştırma */
 if(b.dataset.a==='tab'&&GP.tab&&b.dataset.v!==GP.tab)unpoint();
},true);
/* her çizimden sonra parmağı yenile */
const _render=render;render=function(){_render();setTimeout(gTick,0)};G.render=render;
window.addEventListener('resize',()=>{if(GP)gRedraw()});
document.addEventListener('scroll',()=>{if(GP)gRedraw()},true);
if(window.MutationObserver){const mo=new MutationObserver(()=>{if(gBlocked())gHide();else setTimeout(gTick,30)});
 ['#dlg','#modal','#screen'].forEach(id=>{const e=$(id);if(e)mo.observe(e,{attributes:true,attributeFilter:['hidden']})})}
