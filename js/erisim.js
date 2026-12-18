/* AGI'ye Az Kaldı v0.11 (Deney 17) — tasarım belgesinden bekleyen küçük kurallar (AGI-Arayuz PDF, sayfa 7 ve 10).
   1) Duygusal sahne açıkken puan sesi ve kutlama yok (sayfa 7: "Duygusal mesaj açıldığında puan sesi ve kutlama yok").
   2) Pencere kapanınca odak, pencereyi açan düğmeye döner (sayfa 10).
   3) Boşluk tuşu haftayı yalnız pencere ve konuşma kapalıyken ilerletir; Esc pencereyi kapatır (sayfa 10). */
'use strict';
{
const duyguId=id=>{if(!id)return false;if(id==='cemCto')return true;if(id.startsWith('ms_')&&G.LROWS){const r=LROWS.find(x=>'ms_'+x[0]===id);return !!(r&&r[2]==='duygu')}return false};
const acik=()=>{const d=document.getElementById('dlg');return !!(d&&!d.hidden&&S&&duyguId(S.curEv))};
{const _s=sfx;G.sfx=sfx=function(k){if(['win','coin','cash','buy','lvl','yay'].includes(k)&&acik())return;return _s.apply(this,arguments)}}
{const _c=confetti;G.confetti=confetti=function(){if(acik())return;return _c.apply(this,arguments)}}
/* odak dönüşü */
let ODAK=null;
const secici=el=>{if(!el||!el.dataset)return null;const a=el.dataset.a,v=el.dataset.v;if(el.id)return '#'+el.id;if(!a)return null;return `[data-a="${a}"]`+(v!=null?`[data-v="${String(v).replace(/"/g,'\\"')}"]`:'')};
{const _m=modal;G.modal=modal=function(){const m=$('#modal');if(m&&m.hidden){const a=document.activeElement;if(a&&a!==document.body&&!m.contains(a))ODAK={el:a,sel:secici(a)}}const r=_m.apply(this,arguments);
  setTimeout(()=>{const b=m&&!m.hidden&&m.querySelector('button,[href],input,select,textarea');if(b&&!m.contains(document.activeElement))try{b.focus({preventScroll:true})}catch(e){}},0);return r}}
{const _c=closeModal;G.closeModal=closeModal=function(){const r=_c.apply(this,arguments);const m=$('#modal');if(ODAK&&m&&m.hidden){const o=ODAK;ODAK=null;
  setTimeout(()=>{let el=o.el&&o.el.isConnected?o.el:(o.sel?document.querySelector(o.sel):null);if(el&&!el.disabled)try{el.focus({preventScroll:true})}catch(e){}},0)}return r}}
/* klavye */
document.addEventListener('keydown',e=>{if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey)return;
 const m=$('#modal'),d=$('#dlg'),a=document.activeElement,yaz=a&&(/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)||a.isContentEditable);
 if(e.key==='Escape'&&m&&!m.hidden&&m.querySelector('[data-a="close"]')){e.preventDefault();closeModal();return}
 if((e.key===' '||e.code==='Space')&&!yaz&&(!a||a===document.body)&&(!m||m.hidden)&&(!d||d.hidden)){const b=$('#endBtn');if(b&&!b.disabled){e.preventDefault();b.click()}}});
}
