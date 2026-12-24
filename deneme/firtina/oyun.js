/* Fırtına denemesi — ekran. Kural burada yok, hepsi motor.js'te. */
{
const $=q=>document.querySelector(q),KAT=10,HAFTA=2.8; // KAT: ekranda bir birim = 10 kullanıcı; HAFTA: bir haftanın saniyesi
const S={beyin:'<path d="M9 4a3 3 0 0 0-3 3 3.2 3.2 0 0 0-2 5 3.2 3.2 0 0 0 2 5 3 3 0 0 0 6 1V6a2.6 2.6 0 0 0-3-2Zm6 0a3 3 0 0 1 3 3 3.2 3.2 0 0 1 2 5 3.2 3.2 0 0 1-2 5 3 3 0 0 1-6 1V6a2.6 2.6 0 0 1 3-2Z"/>',
 bocek:'<path d="M12 7c3 0 4.5 2.4 4.5 6S15 20 12 20s-4.5-3.4-4.5-7S9 7 12 7Zm0 0V20M9.5 7.5a2.5 2.5 0 0 1 5 0M7.5 11 4 9m3.5 5H3.5M8 17l-3 2.5M16.5 11 20 9m-3.5 5h4M16 17l3 2.5"/>',
 kisi:'<circle cx="12" cy="8" r="4"/><path d="M4.5 20c.6-4.5 3.6-6.5 7.5-6.5s6.9 2 7.5 6.5"/>',
 makine:'<rect x="4" y="4" width="16" height="7" rx="2"/><rect x="4" y="13" width="16" height="7" rx="2"/><path d="M8 7.5h.1M8 16.5h.1M12 7.5h4M12 16.5h4"/>',
 ev:'<path d="m3.5 11.5 8.5-7.5 8.5 7.5M6 10v10h12V10M10 20v-5h4v5"/>',para:'<circle cx="12" cy="12" r="8.5"/><path d="M14.8 9.2c-.6-1-1.7-1.4-2.8-1.4-1.5 0-2.7.8-2.7 2.1 0 2.9 5.5 1.3 5.5 4.3 0 1.3-1.3 2.1-2.8 2.1-1.2 0-2.4-.5-3-1.5M12 6v12"/>',
 oyna:'<path d="M8 5v14l11-7Z" fill="currentColor"/>',dur:'<path d="M8 5v14M16 5v14" stroke-width="3.5"/>',sag:'<path d="M5 12h13M13 6l6 6-6 6" stroke-width="3"/>',sol:'<path d="M19 12H6M11 6l-6 6 6 6" stroke-width="3"/>',
 ses:'<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5Z" fill="currentColor"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>',sus:'<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5Z" fill="currentColor"/><path d="m16 9.5 5 5m0-5-5 5"/>',bulut:'<path d="M7 18a4 4 0 0 1-.3-8 5.5 5.5 0 0 1 10.6 1.2A3.5 3.5 0 0 1 17 18Z"/>'};
const I=k=>`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${S[k]}</svg>`;
const nf=(v,n=1)=>v.toLocaleString('tr-TR',{minimumFractionDigits:n,maximumFractionDigits:n}),isr=(v,n)=>(v<0?'−':'+')+nf(Math.abs(v),n);
const kulS=v=>Math.round(v*KAT).toLocaleString('tr-TR'),paraS=v=>Math.abs(v)<1?(v<0?'−':'')+Math.round(Math.abs(v)*100)*10+' $':nf(v).replace('-','−')+' bin $',paraI=v=>(v<0?'−':'+')+paraS(Math.abs(v));
const sec=L=>L[Math.floor(Math.random()*L.length)];
let s,oynar=false,hizi=1,birik=0,golge=null,gor={},once=0,lafZ=0,kayit=[],kuyruk=[],sesli=true,sonKul=0;

/* ---- ses ---- */
let ac;const Ses={ac(){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch(e){}},
 n(f,b,d,g=.08,tip='triangle',f2){if(!ac||!sesli)return;const t=ac.currentTime+b,o=ac.createOscillator(),v=ac.createGain();o.type=tip;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);v.gain.setValueAtTime(.0001,t);v.gain.linearRampToValueAtTime(g,t+.012);v.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(v);v.connect(ac.destination);o.start(t);o.stop(t+d+.05)},
 g(b,d,g,f){if(!ac||!sesli)return;const n=ac.createBuffer(1,ac.sampleRate*d,ac.sampleRate),a=n.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*Math.pow(1-i/a.length,2);const q=ac.createBufferSource(),l=ac.createBiquadFilter(),v=ac.createGain();q.buffer=n;l.type='lowpass';l.frequency.value=f;v.gain.value=g;q.connect(l);l.connect(v);v.connect(ac.destination);q.start(ac.currentTime+b)},
 tik(y){this.n(y?520:390,0,.07,.07)},al(){this.n(440,0,.1);this.n(660,.08,.14)},iyi(k){[523,659,784,1047,1319].slice(0,k).forEach((f,i)=>this.n(f,.35+i*.1,.3,.08))},kotu(){this.n(330,.35,.3,.08);this.n(247,.55,.5,.08)},pat(){this.g(0,.7,.5,420);this.n(120,0,.5,.16,'sawtooth',45)},gok(){this.g(0,2.2,.7,190);this.g(.5,1.8,.4,120)}};

/* ---- söz: aynı anda bir kişi konuşur ---- */
function laf(k,m,sn=5.5){const c=TOONS[k]||k;$('#laf').innerHTML=`<span class="por" style="--pc:${{hala:'#ffd9a8',jen:'#c9f2d6',kaan:'#bcd2ff'}[k]||'#ffd36e'}">${toonSVG(c)}</span><p></p>`;$('#laf p').textContent=m;$('#laf').classList.add('var');lafZ=sn}
const der=(t,i)=>{const L=LAF[t];if(!L)return;gor['l'+t]=(gor['l'+t]??-1)+1;const [k,m]=L[(i??gor['l'+t])%L.length];laf(k,m)};
const bir=(k,f)=>{if(!gor[k]){gor[k]=1;f();return true}};

/* ---- levha: zamanı durdurur ---- */
let levK=null,levAc=false;
function levha(h,dug,son){oynat(false);$('#lev').innerHTML=h+`<button class="dev">${dug}</button>`;$('#lev').scrollTop=0;$('#perde').classList.add('var');levAc=true;levK=son;const b=$('#lev .dev');b.onclick=()=>{Ses.ac();$('#perde').classList.remove('var');levAc=false;const f=levK;levK=null;if(f)f();if(kuyruk.length){oynat(false);kuyruk.shift()()}};$('#lev').focus({preventScroll:true})}
const ac2=f=>levAc?kuyruk.push(f):f();
function oynat(v){oynar=v&&!s.bitti;$('#dur').innerHTML=I(oynar?'dur':'oyna');$('#dur').classList.toggle('bekliyor',!oynar)}

/* ---- taşlar ---- */
const El=new WeakMap();
const makS=`<svg viewBox="0 0 28 28"><rect x="2" y="2" width="24" height="24" rx="5" fill="#fbfcff" stroke="#2b2140" stroke-width="2.4"/><path d="M2.5 14h23" stroke="#2b2140" stroke-width="2"/><circle class="l" cx="8" cy="8.3" r="2.2" fill="#0f9d6b"/><circle class="l" cx="8" cy="19.7" r="2.2" fill="#2f7fc1"/><path d="M13.5 8.3h7.5M13.5 19.7h7.5" stroke="#2b2140" stroke-width="2.2" stroke-linecap="round"/></svg>`;
function el(o,tip){let e=El.get(o);if(e)return e;e=document.createElement('button');
 if(tip==='m'){e.className='m';e.innerHTML=makS;e.setAttribute('aria-label','Makine');e.onclick=()=>{if(gor.hiz)gec(o)}}
 else{e.className='p';const c=o.id==='sen'?FOUNDER.f1:workerCfg(+o.id.slice(1)*7+s.seed%13);e.innerHTML=toonSVG(c);if(o.id!=='sen')e.style.background=['#bfe3ff','#ffc9d6','#d3f0c4','#e4d4ff','#ffe3a3','#c9efe9'][+o.id.slice(1)%6];e.setAttribute('aria-label',o.id==='sen'?'Sen':'Çalışan');e.onclick=()=>gec(o)}
 El.set(o,e);return e}
function gec(o){const c={egit:'hiz',hiz:'egit',temiz:'is',is:'temiz'};if(s.bitti||o.id==='sen'&&s.uzak>0)return;o.y=c[o.y];Ses.ac();Ses.tik(o.y==='hiz'||o.y==='is');const ilk=!gor.el&&s.canli&&o.y==='hiz';if(o.y==='hiz')gor.el=1;ciz();if(ilk&&!oynar&&!levAc)oynat(true)}
function yer(L,q){const K=$(q+' .yer');let i=0;for(const [o,t] of L){const e=el(o,t);if(K.children[i]!==e)K.insertBefore(e,K.children[i]||null);i++}while(K.children.length>i)K.lastChild.remove()}
function tasi(f){const L=[...document.querySelectorAll('.m,.p')],b=new Map(L.map(e=>[e,e.getBoundingClientRect()]));f();if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;for(const [e,r] of b){if(!e.isConnected)continue;const n=e.getBoundingClientRect(),dx=r.x-n.x,dy=r.y-n.y;if(Math.abs(dx)+Math.abs(dy)>2)e.animate([{transform:`translate(${dx}px,${dy}px)`},{transform:`translate(${dx*.4}px,${dy*.4-10}px)`,offset:.6},{transform:'none'}],{duration:210,easing:'ease-out'})}}
function ciz(){tasi(()=>{
  for(const y of ['egit','hiz'])yer(s.mak.filter(m=>m.y===y).map(m=>[m,'m']),y==='egit'?'#oEgit':'#oHiz');
  const v=s.kisi.filter(p=>p.id!=='sen'||s.uzak<=0);for(const y of ['temiz','is'])yer(v.filter(p=>p.y===y).map(p=>[p,'p']),y==='temiz'?'#oTemiz':'#oIs');
  $('#mak').classList.toggle('cok',s.mak.length>14);$('#kis').classList.toggle('kala',s.kisi.length>4&&innerWidth<820)});yaz()}

/* ---- sayılar ---- */
function yaz(){
 const g=gelir(s),T=s.taslak;
 $('#hKasa b').textContent=paraS(s.kasa);$('#hKasa span').innerHTML=s.eksi?`${I('para')} ${Math.max(1,Math.ceil(AYAR.sus-s.eksi))} hf`:paraI(g.net)+'/hf';$('#hKasa').classList.toggle('eksi',s.kasa<0||g.net<0&&s.kasa/-g.net<4);
 if(s.canli){$('#hKul b').innerHTML=I('kisi')+' '+kulS(s.kul);const d=sonKul;$('#hKul span').textContent=(d<0?'−':'+')+kulS(Math.abs(d)).replace('-','')+'/hf'}
 $('#yay .no').textContent=adi(s.surum+1);$('#yay .olc').innerHTML=`<b>${I('beyin')} ${nf(T.q)}<small>akıl</small></b><b>${I('bocek')} ${Math.round(T.bug)}<small>hata</small></b>`;$('#yayinla').disabled=T.has<1||!!s.bitti;
 $('#oEgit').classList.toggle('durdu',!oynar);$('#oEgit header b').textContent=s.mak.length>5||gor.hiz?say(s.mak,'egit'):'';
 const kp=g.sv*AYAR.kisi;$('#oHiz header b').innerHTML=s.kapali>0?'kapalı':s.kul*KAT>=1e4||kp*KAT>=1e4?`${nf(s.kul*KAT/1e3)}/${nf(kp*KAT/1e3,kp*KAT%1e3?1:0)} bin`:`${kulS(s.kul)}/${kulS(kp)}`;$('#oHiz').classList.toggle('dolu',!!s.canli&&(s.kul>kp+.5||s.kapali>0));$('#oHiz').classList.toggle('kapali',s.kapali>0);
 let te=0,is=0;for(const p of s.kisi){const k=guc(s,p);if(p.y==='temiz')te+=k*(p.id==='sen'?AYAR.temizSen:AYAR.temizEl);else is+=k*(p.id==='sen'?AYAR.isSen:AYAR.isEl)}
 $('#oTemiz header b').innerHTML=te?`${I('bocek')} −${nf(te)}/hf`:'';$('#oIs header b').textContent=is?`+${paraS(is)}/hf`:'';
 $('#aMak div').innerHTML=`<b>${I('makine')} ${s.mak.length}</b>${paraS(makFiyat(s))}`;$('#aMak button:last-child').disabled=s.kasa<makFiyat(s);$('#aMak button').disabled=s.mak.length<2;
 $('#aKis div').innerHTML=`<b>${I('kisi')} ${s.kisi.length}</b>−${paraS(AYAR.maas)}/hf`;$('#aKis button:last-child').disabled=s.kasa<AYAR.maas*2||s.kisi.length>=7;$('#aKis button').disabled=s.kisi.length<2;
 const h=$('#hs');h.innerHTML=I('ev')+`<span>${s.uzak>0?Math.ceil(s.uzak)+' hf evde':s.hs?'Hafta sonu iş':'Hafta sonu ev'}<i><u style="width:${s.ev}%"></u></i></span>`;h.classList.toggle('acik',s.hs);h.classList.toggle('az',s.ev<AYAR.evYorgun);h.setAttribute('aria-pressed',s.hs);
 const e=El.get(s.kisi[0]);if(e)e.classList.toggle('yor',s.ev<AYAR.evYorgun);
 $('#saga').classList.toggle('vur',!!s.canli&&!gor.el);
}
function ucur(m,q,sinif){const a=$('#app').getBoundingClientRect(),r=$(q).getBoundingClientRect(),e=document.createElement('div');e.className='uc '+sinif;e.textContent=m;e.style.left=Math.max(6,r.x-a.x+8)+'px';e.style.top=r.bottom-a.y+2+'px';$('#app').append(e);const n=e.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none',offset:.15},{opacity:1,offset:.7},{opacity:0,transform:'translateY(-30px)'}],1500);n.onfinish=()=>e.remove()}
function sars(){const a=$('#app');a.classList.remove('sars');void a.offsetWidth;a.classList.add('sars');if(navigator.vibrate)try{navigator.vibrate(60)}catch(e){}}

/* ---- ilk tur: zaman durur, parmak bir yeri gösterir, bir cümle söylenir. Her adım bir kez. ---- */
let ders=0,hedef=null;
const DERS=[
 {ne:()=>s.w>=1,q:null,m:'Bu çizgi, makinelerin eğittiği yapay zekânın aklı. Yükseldikçe akıllanıyor.'},
 {ne:()=>s.w>=1.75,q:'.p',m:'Bu sensin. Kira işliyor, para biterse batarız. Kendine dokun, yan işe geç.'},
 {ne:()=>!s.canli&&s.taslak.x>=s.taslak.evre[0].a1,q:'#yayinla',m:'Çizgi durdu, şimdilik bu kadar akıllı. Yayınla, insanlar kullansın.'},
 {ne:()=>s.canli&&!levAc,q:'#saga',m:()=>kulS(s.kul)+' kişi geldi ama bakacak makine yok. Bir makineyi onlara ver, para gelsin.'},
 {ne:()=>s.canli&&s.w>=s.canli.w+1,q:null,m:'Kalan makineler daha akıllısını eğitiyor. Onu ne zaman çıkaracağın sana kalmış.'}];
function dersBak(){
 if(hedef||levAc||ders>=DERS.length||s.bitti)return;const d=DERS[ders];if(!d.ne())return;
 hedef=d;ders++;oynat(false);ciz();laf('kaan',typeof d.m==='function'?d.m():d.m,1e9);
 $('#app').classList.add('ders');const e=d.q&&$(d.q),a=$('#app').getBoundingClientRect(),p=$('#parmak');p.removeAttribute('hidden');if(!d.q)$('#laf p').insertAdjacentHTML('beforeend','<b class="dvm">Devam</b>');
 if(e)e.classList.add('hedef');const k=(e||$('.dvm')).getBoundingClientRect();
 p.style.left=k.x-a.x+k.width*(e?.55:.8)+'px';p.style.top=Math.min(a.height-60,k.y-a.y+k.height*.55)+'px'}
document.addEventListener('click',e=>{if(!hedef)return;if(hedef.q&&!e.target.closest(hedef.q))return;const h=hedef;setTimeout(()=>{hedef=null;$('#app').classList.remove('ders');document.querySelectorAll('.hedef').forEach(x=>x.classList.remove('hedef'));$('#parmak').setAttribute('hidden','');lafZ=0;$('#laf').classList.remove('var');if(!levAc)oynat(true)},0)},true);

/* ---- açılış sırası: bir şey ancak lazım olunca görünür ---- */
function acilis(){
 if(s.canli&&s.w>s.canli.w+2.5&&s.canli.bug+s.taslak.bug>1.5)bir('kisiL',()=>laf('kaan','Kırmızı böcekler hata. Kullanıcı arttıkça siteyi çökertirler. Temizliğe geçen onları azaltır.',9));
 if(s.canli&&!gor.hiz){gor.hiz=1;$('#mak').classList.remove('tek');$('#oHiz').hidden=false;$('#mak .ok').hidden=false;$('#hKul').hidden=false}
 if(s.canli&&s.w>s.canli.w+1.5&&s.kasa>makFiyat(s)*.7)bir('alt',()=>{$('#alt').hidden=false;laf('kaan','Bir makine daha alabiliriz. Elektriğini de biz öderiz.')});
 if(gor.alt&&s.canli&&(s.canli.bug>2.5||s.w>17)&&s.w>gor.altW+2)bir('kisi',()=>{$('#aKis').hidden=false;laf('kaan','Birini işe alabilirsin. Haftalığı var ama iki eli de var.')});
 if(gor.alt&&!gor.altW)gor.altW=s.w;
 if(gor.kisi&&!gor.kisiW)gor.kisiW=s.w;
 if(gor.kisi&&s.w>gor.kisiW+3)bir('hs',()=>{$('#hs').hidden=false;laf('hala','Hafta sonu gelecek misin? Gelmezsen de olur. Olmaz ama olur.')});
 if(s.w>30)bir('kira',()=>der('kira'));
 /* sıçrama: oyuncu gördükten SONRA konuşulur */
 const T=s.taslak;if(T.tit>.5)gor.t=1;else if(gor.t){gor.t=0;gor.tx=T.q;gor.tw=T.has}
 if(gor.tw!=null){if(T.has<gor.tw)gor.tw=null;else if(T.has>gor.tw+1.2){if(T.q>gor.tx+.5)bir('sic',()=>der('sicrama'));else bir('sah',()=>der('sahte'));gor.tw=null}}
}

/* ---- motorun duyurduklarını göster ---- */
const den=(...a)=>`<div class="den">${a.map(q=>`<span>${q}</span>`).join('')}</div>`;
function duyur(o){
 const kasa=paraS(s.kasa),ad=s.canli?adi(s.canli.no):'';
 if(o.tur==='soylenti')der('soylenti',o.n);
 else if(o.tur==='firtina'){Gok.cak();Ses.gok();sars();setTimeout(()=>Gok.cak(),420);
  ac2(()=>levha(`<h2>${RAKIP[o.n]} çıktı</h2>${o.kayip?`<div class="net">${I('kisi')} <b class="dus">−${kulS(o.kayip)}</b> bir gecede</div>`:s.canli?'<p>Seninkinden iyi değil. Şimdilik.</p>':''}<p>${s.canli?['Kahvede herkes ona fal baktırıyor.','Ana haberde çıktı. Hava durumundan önce.','Berberin de fikri var. Bu sefer haklı.'][o.n]:'Herkes yapay zekâ konuşuyor. Seninki hâlâ garajda.'}</p>`,'Devam',()=>oynat(true)))}
 else if(o.tur==='patladi'){Ses.pat();sars();ucur('−'+kulS(o.n),'#hKul','dus');
  if(!bir('pat',()=>ac2(()=>levha(`<h2>${ad} çöktü</h2>${den(I('bocek')+' '+Math.round(o.bug),'×',I('kisi')+' '+kulS(o.kul),'→',`<span class="dus">${I('kisi')} −${kulS(o.n)}</span>`)}<p>Bir hafta kapalı. Az kişi varken böcekler kimseyi rahatsız etmiyordu.</p>`,'Devam',()=>oynat(true)))))der('patladi')}
 else if(o.tur==='gitti')ac2(()=>levha(`<h2>Eve gittin</h2>${den(I('ev')+' 0','→',I('kisi')+' sen 4 hf yoksun')}<p>Annen telefonunu buzdolabının üstüne koydu.</p>`,'Devam',()=>oynat(true)));
 else if(o.tur==='dip'){sars();Ses.kotu();if(!bir('dip',()=>{$('#alt').hidden=false;gor.alt=1;ac2(()=>levha(`<h2>Kasa boş</h2>${den(I('para')+' '+kasa,'→',AYAR.sus+' hf')}<p>Ev sahibi dört hafta bekler. Makine satmak ayıp değil.</p>`,'Devam',()=>oynat(true)))}))laf('kaan','Kasa yine eksi. Dört haftamız var.')}
 else if(o.tur==='iflas'||o.tur==='ayakta')setTimeout(()=>ac2(()=>sonuc(o.tur)),700);
 else if(o.tur==='yorgun'||o.tur==='dondu'||o.tur==='sira'||o.tur==='eskidi'){if(o.tur!=='sira'||gor.alt||s.surum>1)der(o.tur)}
}
function bas(){
 if(s.taslak.has<1||s.bitti||levAc)return;Ses.ac();
 const once=golge,o=yayinla(s);s.olay=s.olay.filter(q=>q!==o);sonKul=0;golge={iz:o.iz,q:o.q,ad:adi(o.no)};
 const kirli=o.kir>3.4,ilk=o.no===1,h={bomba:'Bunu herkes konuşuyor',iyi:ilk?'İlk kullanıcıların geldi':'Beğendiler',eh:'Omuz silktiler',kotu:'Hayal kırıklığı'}[o.sonuc];
 const y=[sec(ilk&&o.sonuc!=='kotu'?YORUM.ilk:o.kendi&&o.sonuc!=='iyi'&&o.sonuc!=='bomba'?YORUM.kendi:YORUM[o.sonuc]),kirli?sec(YORUM.kirli):sec(YORUM[o.sonuc].filter(Boolean))];if(y[0]===y[1])y.pop();
 const mx=Math.max(o.q,o.cita)*1.08,d=o.kul-o.once,cub=(a,v,c)=>`<span>${a}</span><i><u style="background:${c}" data-w="${v/mx*100}"></u></i><b>${nf(v)}</b>`;kayit.push([s.w,o.once],[s.w,o.kul]);
 levha(`<h2>${h}</h2><div class="kar">${cub(adi(o.no),o.q,"var(--gun)")}${once?cub(once.ad,once.q,"#d9d2c3"):""}${cub("Beklenen",o.cita,"#8aa3bf")}</div>
 <div class="net">${I('kisi')} <b class="${d<0?'dus':'art'}">${(d<0?'−':'+')+kulS(Math.abs(d))}</b>${o.ilgi&&d>0?` ${I('bulut')} herkes bakıyor ×2,2`:''}${kirli?` <span class="dus">${I('bocek')} ${Math.round(o.kir)} içinde kaldı</span>`:''}</div><ul class="yor"></ul>`,'Devam',()=>{acilis();ciz();oynat(true);dersBak()});
 for(const m of y){const l=document.createElement('li');l.textContent=m;$('#lev .yor').append(l)}
 requestAnimationFrame(()=>requestAnimationFrame(()=>document.querySelectorAll('#lev .kar u').forEach(u=>u.style.width=u.dataset.w+'%')));
 o.sonuc==='kotu'?Ses.kotu():Ses.iyi({bomba:5,iyi:3,eh:1}[o.sonuc]);ciz();
}
function sonuc(tur){
 const say2=t=>s.gun.filter(o=>o.tur===t).length,en=Math.max(0,...kayit.map(k=>k[1]));
 levha(`<h1>${tur==='iflas'?'Garaj boşaldı':'Ayaktasın'}</h1><p>${tur==='iflas'?'Baban arabayı geri koydu. "Yeri dar geliyormuş zaten" dedi.':'Üç büyük rakip çıktı, sen hâlâ buradasın. Ev sahibi selam söyledi, bir de zam.'}</p><canvas id="ozet"></canvas>
 <div class="ist"><div><b>${Math.floor(s.w)}</b><span>hafta</span></div><div><b>${kulS(en)}</b><span>en çok kullanıcı</span></div><div><b>${say2('yayin')}</b><span>yayın</span></div><div><b>${say2('patladi')}</b><span>çökme</span></div></div>`,'Yeniden',()=>basla());
 const c=$('#ozet'),x=c.getContext('2d'),D=Math.min(2,devicePixelRatio||1),W=c.clientWidth,H=150;c.width=W*D;c.height=H*D;x.scale(D,D);const PX=w=>4+w/s.w*(W-8),PY=k=>H-24-k/Math.max(1,en)*(H-52);
 for(const o of s.gun)if(o.tur==='firtina'){x.fillStyle='#cdd3e2';x.fillRect(PX(o.w)-1,14,Math.max(8,PX(o.w+3)-PX(o.w)),H-38)}
 x.beginPath();x.moveTo(PX(0),H-24);for(const k of kayit)x.lineTo(PX(k[0]),PY(k[1]));x.lineTo(PX(s.w),H-24);x.fillStyle='#ffcf4a';x.fill();
 x.font='600 13px Inter,sans-serif';x.textAlign='center';for(const o of s.gun){if(o.tur==='yayin'){x.fillStyle='#1c2338';x.beginPath();x.arc(PX(o.w),PY(o.kul),4.5,0,7);x.fill()}if(o.tur==='patladi')kir(x,PX(o.w),PY(o.kul))}
 x.fillStyle='#1c2338';x.textAlign='left';let X=2;const et=(f,m)=>{f(X+6);x.fillStyle='#1c2338';x.fillText(m,X+16,H-5);X+=30+x.measureText(m).width};
 et(a=>{x.beginPath();x.arc(a,H-10,4.5,0,7);x.fill()},'yayın');et(a=>kir(x,a,H-10),'çökme');et(a=>{x.fillStyle='#cdd3e2';x.fillRect(a-5,H-16,11,12)},'fırtına');
}
function kir(x,a,b){x.strokeStyle='#e5452f';x.lineWidth=3;x.beginPath();x.moveTo(a-4,b-4);x.lineTo(a+4,b+4);x.moveTo(a+4,b-4);x.lineTo(a-4,b+4);x.stroke()}

/* ---- döngü ---- */
function dongu(z){
 const dt=Math.min(.1,(z-once)/1000||0);once=z;const A=HAFTA*AYAR.dt;
 if(oynar){birik+=dt*hizi;while(birik>=A&&oynar){birik-=A;const k=s.kul;adim(s);if(!s.olay.some(o=>o.kayip||o.tur==='patladi'))sonKul=(s.kul-k)*4;if(!(Math.round(s.w*4)%4))kayit.push([s.w,s.kul]);const L=s.olay;s.olay=[];const git=s.uzak;L.forEach(duyur);acilis();if(L.length||s.mak.length+s.kisi.length!==gor.n||(git>0)!==gor.u){gor.n=s.mak.length+s.kisi.length;gor.u=git>0;ciz()}else yaz();dersBak()}
  }
 if(lafZ>0&&!levAc&&(lafZ-=dt)<=0)$('#laf').classList.remove('var');
 Gok.ciz(s,dt,oynar?Math.min(1,birik/A):1,golge);requestAnimationFrame(dongu);
}
function basla(tohum){
 if(ders)ders=DERS.length;
 s=yeniOyun(tohum??Math.floor(Math.random()*1e9));golge=null;gor={};kayit=[];kuyruk=[];birik=0;sonKul=0;lafZ=0;$('#laf').classList.remove('var');
 $('#mak').className='sira tek';$('#oHiz').hidden=true;$('#mak .ok').hidden=true;$('#hKul').hidden=true;$('#alt').hidden=true;$('#aKis').hidden=true;$('#hs').hidden=true;
 document.querySelectorAll('.yer').forEach(e=>e.replaceChildren());ciz();oynat(false);
}
function acil(){levha(`<div id="acl"><span class="por">${toonSVG(TOONS.kaan)}</span><h1>Garajda bir yapay zekâ şirketin var</h1><p>Yapay zekâ eğit, yayınla, insanlar kullansın. Paran bitmesin.</p></div>`,'Zamanı başlat',()=>oynat(true))}
/* basılı tutunca devam eden düğme */
function tut(b,f){let z;const bit=()=>{clearTimeout(z);z=0};b.addEventListener('pointerdown',e=>{if(e.button)return;Ses.ac();f();let a=380;const d=()=>{f();a=90;z=setTimeout(d,a)};z=setTimeout(d,a)});for(const n of ['pointerup','pointerleave','pointercancel'])b.addEventListener(n,bit);b.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();f()}});b.addEventListener('contextmenu',e=>e.preventDefault())}
$('#saga').innerHTML=I('sag');$('#sola').innerHTML=I('sol');
tut($('#saga'),()=>{const o=s.mak.findLast(m=>m.y==='egit');if(o)gec(o)});tut($('#sola'),()=>{const o=s.mak.findLast(m=>m.y==='hiz');if(o)gec(o)});
$('#yayinla').onclick=bas;$('#dur').onclick=()=>{Ses.ac();if(!levAc)oynat(!oynar),yaz()};
$('#hiz').onclick=()=>{hizi=hizi===1?2:1;$('#hiz').textContent=hizi+'×'};
const sesC=()=>$('#ses').innerHTML=I(sesli?'ses':'sus');sesC();$('#ses').onclick=()=>{sesli=!sesli;Ses.ac();sesC()};
const [mS,mA]=$('#aMak').querySelectorAll('button'),[kS,kA]=$('#aKis').querySelectorAll('button');
mA.onclick=()=>{const f=makFiyat(s);if(makineAl(s)){Ses.ac();Ses.al();ucur('−'+paraS(f),'#hKasa','dus');ciz()}};
mS.onclick=()=>{const f=makSatis(s);if(makineSat(s)){Ses.ac();Ses.tik();ucur('+'+paraS(f),'#hKasa','art');ciz()}};
kA.onclick=()=>{if(kisiAl(s)){Ses.ac();Ses.al();const p=s.kisi[s.kisi.length-1];ciz();const i=s.sayac-1;if(i<LAF.alinan.length)laf(workerCfg(+p.id.slice(1)*7+s.seed%13),LAF.alinan[i])}};
kS.onclick=()=>{if(kisiCikar(s)){Ses.tik();ucur('−'+paraS(AYAR.maas*2),'#hKasa','dus');ciz()}};
$('#hs').onclick=()=>{if(s.uzak>0)return;s.hs=!s.hs;Ses.ac();Ses.tik(s.hs);yaz()};
addEventListener('keydown',e=>{if(levAc&&e.key==='Enter'&&e.target.tagName!=='BUTTON'){e.preventDefault();$('#lev .dev').click();return}if(e.key===' '&&!levAc&&e.target.tagName!=='BUTTON'){e.preventDefault();$('#dur').click()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!levAc)oynat(false)});
const q=new URLSearchParams(location.search).get('t');basla(q?+q:undefined);acil();requestAnimationFrame(dongu);
window.__d={get s(){return s},bas,oynat,ciz,hiz:v=>hizi=v,get lev(){return levAc},get oy(){return oynar},get ders(){return hedef&&(hedef.q||'#app')}};
}
