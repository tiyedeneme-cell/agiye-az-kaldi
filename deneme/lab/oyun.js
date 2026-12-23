/* "Veri ve laboratuvar" denemesi — ekran. Kural burada yok, hepsi motor.js'te. */
{
const $=q=>document.querySelector(q),KAT=10,HAFTA={veri:2.4,lab:3.4};
const S={hiz:'<path d="M13 3 5 13.500h6L10.500 21 19 10h-6.500Z" fill="currentColor"/>',goz:'<path d="M2.500 12q9.500-13 19 0-9.500 13-19 0Z"/><circle cx="12" cy="12" r="3" fill="currentColor"/>',veri:'<ellipse cx="12" cy="6" rx="7.500" ry="3"/><path d="M4.500 6v12c0 1.700 3.400 3 7.500 3s7.500-1.300 7.500-3V6M4.500 12c0 1.700 3.400 3 7.500 3s7.500-1.300 7.500-3"/>',sun:'<rect x="4" y="4" width="16" height="7" rx="2"/><rect x="4" y="13" width="16" height="7" rx="2"/><path d="M8 7.500h.01M8 16.500h.01" stroke-width="3"/>',beyin:'<path d="M9 4a3 3 0 0 0-3 3 3.2 3.2 0 0 0-2 5 3.2 3.2 0 0 0 2 5 3 3 0 0 0 6 1V6a2.6 2.6 0 0 0-3-2Zm6 0a3 3 0 0 1 3 3 3.2 3.2 0 0 1 2 5 3.2 3.2 0 0 1-2 5 3 3 0 0 1-6 1V6a2.6 2.6 0 0 1 3-2Z"/>',
 kisi:'<circle cx="12" cy="8" r="4"/><path d="M4.5 20c.6-4.5 3.6-6.5 7.5-6.5s6.9 2 7.5 6.5"/>',
 para:'<circle cx="12" cy="12" r="8.5"/><path d="M14.8 9.2c-.6-1-1.7-1.4-2.8-1.4-1.5 0-2.7.8-2.7 2.1 0 2.900 5.500 1.300 5.500 4.300 0 1.300-1.300 2.100-2.800 2.100-1.200 0-2.400-.5-3-1.500M12 6v12"/>',
 oyna:'<path d="M8 5v14l11-7Z" fill="currentColor"/>',dur:'<path d="M8 5v14M16 5v14" stroke-width="3.5"/>',
 ses:'<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500Z" fill="currentColor"/><path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>',sus:'<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500Z" fill="currentColor"/><path d="m16 9.500 5 5m0-5-5 5"/>',
 kaba:'<path d="M4 5h16v11h-8l-5 4v-4H4Z"/><path d="m8.500 8.500 2.500 1.500-2.500 1.500m7-3L13 10l2.500 1.500"/>',dava:'<path d="M12 4v16m-4 0h8M5 7h14M5 7l-2.500 6a3 3 0 0 0 5 0Zm14 0-2.500 6a3 3 0 0 0 5 0Z"/>',kopya:'<rect x="8" y="8" width="12" height="12" rx="2.500"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
 kalp:'<path d="M12 20C5 15 3 11.500 3 8.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 9 1.500C21 11.500 19 15 12 20Z"/>',
 defter:'<path d="M6 3h11a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6Zm0 0v18M3.500 7.500H8M3.500 12H8m-4.500 4.500H8M11.500 8h4m-4 4h4"/>',
 viki:'<path d="M12 6c-2-1.500-5-2-8-1.500v13c3-.5 6 0 8 1.500 2-1.500 5-2 8-1.500v-13C17 4 14 4.500 12 6Zm0 0v13"/>',forum:'<path d="M3 5h13v9H9l-4 3.500V14H3Zm16 4h2v8h-2v3l-3.500-3H11"/>',dizi:'<rect x="3" y="6" width="18" height="12" rx="2.500"/><path d="M6.500 14.500h5m2 0h4M8 3l4 3 4-3"/>',kitap:'<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3Zm0 13a3 3 0 0 1 3-3h11"/><path d="M9.500 8h5"/>',rakip:'<path d="M3 8c3-2 15-2 18 0 0 5-2 8-5 8-2 0-3-2-4-2s-2 2-4 2c-3 0-5-3-5-8Z"/><path d="M7.500 11h2m5 0h2"/>',elle:'<path d="m5 19 1-4L16 5l3 3L9 18Zm9-12 3 3"/>',
 aile:'<path d="M4 11 12 4l8 7v9H4Zm8 7c-3-2-3.500-3-3.500-4.200a1.800 1.800 0 0 1 3.500-.8 1.800 1.800 0 0 1 3.500.8c0 1.200-.5 2.200-3.500 4.200Z"/>',sor:'<path d="M7 11v9H4v-9Zm0 0 4-7q3 0 2 4v2h6q2 0 1.500 2l-2 6.500q-.5 1.500-2 1.500H7"/>',video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 11 5-3v8l-5-3"/>',lic:'<path d="M5 4h14v16H5Zm4 4.500h6"/><path d="m9 14 2 2 4-4"/>',
 agac:'<circle cx="12" cy="5" r="2.500"/><circle cx="5" cy="18" r="2.500"/><circle cx="19" cy="18" r="2.500"/><circle cx="12" cy="18" r="2.500"/><path d="M12 7.500v8M5 15.500V12h14v3.500"/>',yan:'<rect x="3" y="8" width="18" height="11" rx="2"/><path d="M9 8V5h6v3M3 13h18"/>',
 bench:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9Zm-.5 9 2.500 2.500L16 11"/>',uzun:'<circle cx="5" cy="12" r="2.500"/><circle cx="12" cy="12" r="2.500"/><circle cx="19" cy="12" r="2.500"/><path d="M7.500 12h2m5 0h2"/>',geri:'<path d="M8 5 4 9l4 4M4 9h10a5.500 5.500 0 0 1 0 11H9"/>',self:'<path d="M5 12a7 7 0 0 1 12-5l2 2m0-5v5h-5M19 12a7 7 0 0 1-12 5l-2-2m0 5v-5h5"/>',
 yama:'<rect x="2.500" y="8" width="19" height="8" rx="4" transform="rotate(-40 12 12)"/><path d="M12 10v4m-2-2h4"/>',damit:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7.500 15h9"/>',cift:'<rect x="3" y="7" width="8" height="11" rx="2.500"/><rect x="13" y="7" width="8" height="11" rx="2.500"/><path d="M7 4v3m10-3v3M5.500 12h3m7 0h3"/>',depo:'<path d="M4 9h16v11H4Zm0 0 2-5h12l2 5M9.500 13h5"/>'};
const I=k=>`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${S[k]}</svg>`;
const nf=(v,n=1)=>v.toLocaleString('tr-TR',{minimumFractionDigits:n,maximumFractionDigits:n});
const kulS=v=>Math.round(v*KAT).toLocaleString('tr-TR'),paraS=v=>Math.abs(v)<1?(v<0?'−':'')+Math.round(Math.abs(v)*100)*10+' $':nf(v).replace('-','−')+' bin $',paraI=v=>(v<0?'−':'+')+paraS(Math.abs(v));
const sec=L=>L[Math.floor(Math.random()*L.length)];
let s,oynar=false,hizi=1,birik=0,golge=null,gor={},once=0,lafZ=0,kayit=[],kuyruk=[],sesli=true,sonKul=0;
/* Kaan'ın defteri: bulunan kombolar ve ipuçları oyunlar arasında kalır */
const DK='lab-defter-1';let def={bul:{},ip:{}};try{const d=JSON.parse(localStorage.getItem(DK));if(d&&d.bul&&d.ip)def=d}catch(e){}
const defYaz=()=>{try{localStorage.setItem(DK,JSON.stringify(def))}catch(e){}};let okunmadi=0,yeniK=0;

/* ---- ses ---- */
let ac;const Ses={ac(){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch(e){}},
 n(f,b,d,g=.08,tip='triangle',f2){if(!ac||!sesli)return;const t=ac.currentTime+b,o=ac.createOscillator(),v=ac.createGain();o.type=tip;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);v.gain.setValueAtTime(.0001,t);v.gain.linearRampToValueAtTime(g,t+.012);v.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(v);v.connect(ac.destination);o.start(t);o.stop(t+d+.05)},
 g(b,d,g,f){if(!ac||!sesli)return;const n=ac.createBuffer(1,ac.sampleRate*d,ac.sampleRate),a=n.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*Math.pow(1-i/a.length,2);const q=ac.createBufferSource(),l=ac.createBiquadFilter(),v=ac.createGain();q.buffer=n;l.type='lowpass';l.frequency.value=f;v.gain.value=g;q.connect(l);l.connect(v);v.connect(ac.destination);q.start(ac.currentTime+b)},
 tik(y){this.n(y?520:390,0,.07,.07)},al(){this.n(440,0,.1);this.n(660,.08,.14)},iyi(k){[523,659,784,1047,1319].slice(0,k).forEach((f,i)=>this.n(f,.35+i*.1,.3,.08))},kotu(){this.n(330,.35,.3,.08);this.n(247,.55,.5,.08)},pat(){this.g(0,.7,.5,420);this.n(120,0,.5,.16,'sawtooth',45)},gok(){this.g(0,2.2,.7,190);this.g(.5,1.8,.4,120)}};

/* ---- söz: aynı anda bir kişi konuşur ---- */
function laf(k,m,sn=5.5){const c=TOONS[k]||k;$('#laf').innerHTML=`<span class="por" style="--pc:${{hala:'#ffd9a8',jen:'#c9f2d6',kaan:'#bcd2ff'}[k]||'#ffd36e'}">${toonSVG(c)}</span><p></p>`;$('#laf p').textContent=m;$('#laf').classList.add('var');lafZ=sn}
const der=(t,i)=>{const L=LAF[t];if(!L)return;gor['l'+t]=(gor['l'+t]??-1)+1;const [k,m]=L[(i??gor['l'+t])%L.length];laf(k,m)};
const bir=(k,f)=>{if(!gor[k]){gor[k]=1;f();return true}};

/* ---- levha: zamanı durdurur. Birden çok düğme olabilir ---- */
let levAc=false;
function levha(h,...dug){oynat(false);$('#lev').innerHTML=h+'<div class="dgs"></div>';$('#lev').scrollTop=0;$('#perde').classList.add('var');levAc=true;
 for(const [t,f,kap] of dug){const b=document.createElement('button');b.className='dev';b.innerHTML=t;b.disabled=!!kap;b.onclick=()=>{Ses.ac();levAc=false;if(f)f();if(!levAc)kapat()};$('#lev .dgs').append(b)}
 $('#lev').focus({preventScroll:true})}
const ac2=f=>levAc?kuyruk.push(f):f();
const sur=()=>{ciz();oynat(akiyor(s));dersBak()}; // okuyacak bir şey yoksa zaman seni bekler
function oynat(v){const A=akiyor(s),B=s.evre==='lab'&&!s.taslak.bas;oynar=v&&!s.bitti&&A&&!B;$('#dur').innerHTML=I(oynar||!A?'dur':'oyna');$('#dur').disabled=!A;$('#app').classList.toggle('calis',oynar);$('#dur').classList.toggle('bekliyor',!oynar&&A&&!levAc)}

/* gözetenler: sırayla işe girerler */
const CALISAN=['mert','kaan','defne','zeynep','kerem','elif','bora','lin'].map(k=>TOONS[k]);
/* ---- modelin kafası: cam kavanoz, okuduklarının rengiyle katman katman dolar ---- */
const YUZ={
 viki:'<path d="M24 60h9m14 0h9" stroke-width="3.500"/><path d="M34 71h12"/><path d="m40 82-5 6 5 10 5-10Z" fill="#3b6ea8"/>',
 forum:'<path d="M20 55h40v4q-2 8-10 8t-10-7q-2 7-10 7t-10-8Z" fill="#2b2140"/><path d="M33 73q8 3 14-3"/>',
 dizi:'<circle cx="29" cy="60" r="4.500" fill="#2b2140"/><circle cx="51" cy="60" r="4.500" fill="#2b2140"/><path d="m22 53 9-3m27 3-9-3M35 74q5-4 10 0"/><path d="M54 66q5 7 0 9-5-2 0-9Z" fill="#7cc8ff" stroke-width="1.800"/>',
 kitap:'<circle cx="29" cy="60" r="7" fill="#fff"/><circle cx="51" cy="60" r="7" fill="#fff"/><path d="M36 60h8"/><circle cx="29" cy="60" r="2" fill="#2b2140"/><circle cx="51" cy="60" r="2" fill="#2b2140"/><path d="M29 72q5-4 11 0 6-4 11 0-5 5-11 2-6 3-11-2Z" fill="#2b2140"/>',
 rakip:'<path d="M20 55q20-6 40 0-1 11-10 11-6 0-10-6-4 6-10 6-9 0-10-11Z" fill="#2b2140"/><circle cx="30" cy="59" r="2" fill="#fff" stroke="none"/><circle cx="50" cy="59" r="2" fill="#fff" stroke="none"/><path d="M35 74h10"/>',
 aile:'<path d="M24 61q5-6 10 0m12 0q5-6 10 0M31 69q9 9 18 0"/><circle cx="22" cy="68" r="3" fill="#ff9c9c" stroke="none"/><circle cx="58" cy="68" r="3" fill="#ff9c9c" stroke="none"/>',
 sor:'<path d="M29 65c-7-5-6-10-2.500-10q2 0 2.500 2.500.5-2.500 2.500-2.500c3.500 0 4.500 5-2.500 10Zm22 0c-7-5-6-10-2.500-10q2 0 2.500 2.500.5-2.500 2.500-2.500c3.500 0 4.500 5-2.500 10Z" fill="#ff5a6e" stroke-width="1.800"/><path d="M31 71q9 8 18 0Z" fill="#2b2140"/>',
 video:'<circle cx="40" cy="61" r="10" fill="#7cc8ff"/><circle cx="40" cy="61" r="4" fill="#2b2140"/><path d="M34 76h12"/>',
 yok:'<circle cx="29" cy="60" r="3.500" fill="#2b2140"/><circle cx="51" cy="60" r="3.500" fill="#2b2140"/><path d="M33 71q7 5 14 0"/>',
 bos:'<path d="M25 60h8m14 0h8"/><path d="M36 72h8"/>'};
function kafa(m,q,kis){let y=46,h='';const top=Object.values(m.kat).reduce((a,b)=>a+b,0)||1,su=m.su,can=su?Math.max(0,m.q-su.q0):0,dol=m.q/m.kafa*38;
 const L=Object.entries(m.kat).map(([k,v])=>[k,v]);if(su)L.push([su.k,can]);const t2=L.reduce((a,b)=>a+b[1],0)||1;
 for(const [k,v] of L){const b=v/t2*dol;y-=b;h+=`<rect x="14" y="${y.toFixed(1)}" width="52" height="${(b+.6).toFixed(1)}" fill="${RENK[k]}"/>`}
 return `<svg viewBox="4 0 72 102" aria-hidden="true"><defs><clipPath id="${q}"><path d="M17 47V27Q17 8 40 8t23 19v20Z"/></clipPath></defs><path d="M17 47V27Q17 8 40 8t23 19v20Z" fill="#dff1fb"/><g clip-path="url(#${q})">${m.tav?`<rect x="14" y="${(46-m.tav/m.kafa*38).toFixed(1)}" width="52" height="60" fill="#fff"/><path d="M14 ${(46-m.tav/m.kafa*38).toFixed(1)}h52" stroke="#2b2140" stroke-width="1.500" stroke-dasharray="3 3"/>`:""}<g${m.hay?' opacity=".4"':""}>${h}</g></g><path d="M17 47V27Q17 8 40 8t23 19v20Z" fill="none" stroke="#2b2140" stroke-width="3"/><path d="M24 31q0-10 8-14" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round"/><rect x="12" y="46" width="56" height="35" rx="11" fill="#eef1f7" stroke="#2b2140" stroke-width="3"/><path d="M8 58v10m64-10v10" stroke="#2b2140" stroke-width="4" stroke-linecap="round"/><path d="M26 82h28l5 18H21Z" fill="${RENK[kis]||'#cfd6e4'}" stroke="#2b2140" stroke-width="3" stroke-linejoin="round"/><g fill="none" stroke="#2b2140" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round">${YUZ[kis||(m.q>.2?'yok':'bos')]}</g></svg>`}

/* ---- agent yüzü: sunucunun içinden bakar ---- */
const yuz=k=>`<svg viewBox="9 43 62 42" aria-hidden="true"><rect x="12" y="46" width="56" height="36" rx="11" fill="${RENK[k]||'#dfe5f0'}" stroke="#2b2140" stroke-width="4"/><g fill="none" stroke="#2b2140" stroke-width="3.200" stroke-linecap="round" stroke-linejoin="round">${YUZ[k||'yok'].replace(/<path d="m40 82[^>]*>/,'')}</g></svg>`;
/* kafada görünen: veride soluk (daha okumadı, yalnız hazır), laboratuvarda gerçek */
const goruntu=t=>{if(s.evre==='lab')return{kat:t.kat,q:Math.max(0,t.q),kafa:t.kafa,tav:t.tav};const kat={};for(const p of t.yol)kat[p.k]=(kat[p.k]||0)+p.g+p.sic;const u=t.su;return{kat,q:t.tav+(u?(u.g+u.sic)*u.x/u.hf:0),kafa:t.kafa,su:u?{k:u.k,q0:t.tav}:null,hay:1}};
const veriSerit=()=>{const t=s.taslak,L=s.evre==='lab'?Object.keys(t.olan):Object.keys(t.komV);return L.length?`<span class="srt">${L.map(pulIc).join('')}<b>${KOMBO[L[L.length-1]].ad}</b></span>`:''};

/* ---- çizim ---- */
const izS={forum:'kaba',kitap:'dava',rakip:'kopya'};
function ciz(){const V=s.evre==='veri';$('#raf').hidden=!V;$('#isler').hidden=!V||!s.surum;$('#lab').hidden=V;$('#app').classList.toggle('lab',!V);V?rafCiz():labCiz();yaz()}
function rafCiz(){const R=$('#raf'),t=s.taslak,b=!t.su;
 for(const e of [...R.children])if(!s.raf.includes(e.dataset.k))e.remove();R.classList.toggle('dort',s.raf.length>6);
 for(const k of s.raf){let e=R.querySelector(`[data-k=${k}]`);if(!e){e=document.createElement('button');e.dataset.k=k;e.className='ok';e.style.setProperty('--r',RENK[k]);e.onclick=()=>sec2(k);if(s.w>0)e.classList.add('yeni')}R.append(e);
  const O=OKU[k],su=t.su&&t.su.k===k,bos=kazanc(s,k)<.12,kom=b&&komboBul([...t.sira,k],0),kb=kom&&s.bilinen[kom]&&!t.komV[kom],by=s.bayat[k]>=2;
  e.disabled=!okunur(s,k);e.classList.toggle('su',!!su);e.classList.toggle('bos',bos&&!su);
  e.innerHTML=`<u></u><span class="ic">${I(k)}</span><b>${OAD[k]}</b>${kb?`<small class="kom${KOMBO[kom].kotu?' kt':''}">${KOMBO[kom].ad}</small>`:`<small>${nf(O.hf,O.hf%1?1:0)} hf${O.para?` · −${paraS(O.para)}`:by?' · bayat':''}</small>`}<em>${su?'':s.son[k]!=null?'+'+nf(Math.max(0,kazanc(s,k))):'?'}</em><span class="iz">${izS[k]?I(izS[k]):k==='elle'?`<s>${I('kaba')}</s>`:''}</span>`}
 R.classList.toggle('bekle',b&&!levAc);
 const B=$('#buyB');B.disabled=!b;const dar=s.kul>s.sun*AYAR.kap;B.classList.toggle('var',dar);B.innerHTML=`${I('sun')}<b>${s.sun} sunucu, ${s.ins} kişi</b><small>${dar?kulS(s.kul-s.sun*AYAR.kap)+' kullanıcı sunucu bekliyor':'Sunucu al ya da birini işe al'}</small>`}
function sec2(k){if(levAc||!okut(s,k))return;Ses.ac();Ses.tik(1);const O=OKU[k];if(O.para)ucur('−'+paraS(O.para),'#hKasa','dus');sussun();ciz();oynat(true)}
const sussun=()=>{$('#laf').classList.remove('var');lafZ=0};
/* laboratuvar: iki oda. Her kutu bir sunucu, içindeki yüz orada çalışan kopya */
const boyu=(n,w,h)=>{for(let b=72;b>14;b--)if(Math.floor((w+2.5)/(b+4))*Math.floor((h+3)/(b*.86+4))>=n)return b;return 14};
function kutular(el,L){const b=boyu(Math.max(L.length,3),el.clientWidth,el.clientHeight);el.style.setProperty('--b',b+'px');
 while(el.children.length>L.length)el.lastChild.remove();
 L.forEach((x,i)=>{let e=el.children[i];if(!e){e=document.createElement('i');el.append(e)}const h=x.k==='bos'?'':x.k==='sun'?`<span>${I('sun')}</span>`:yuz(x.k);if(e.dataset.k!==x.k+''){e.innerHTML=h+'<u></u>';e.dataset.k=x.k}e.className=x.c||''})}
function labCiz(){const t=s.taslak,ilk=!s.mod.length,bb=basibos(s),g=gozVar(s),is=gozIs(s);$('#lab').classList.toggle('ilk',ilk);
 const PR=$('#oLab h3 .pors');if(PR.children.length!==s.ins)PR.innerHTML=Array.from({length:s.ins},(_,i)=>`<span class="pr">${toonSVG(CALISAN[i%CALISAN.length])}</span>`).join('');
 const lab=[];if(ilk)for(let i=0;i<s.sun;i++)lab.push({k:'sun'});else{for(const m of s.mod)for(let i=0;i<(s.ekip[m.no]||0);i++)lab.push({k:m.kisi||'yok',g:gozu(m),z:labK(m).uy||1});
  let kal=bb;for(const x of [...lab].sort((a,b)=>b.z-a.z))if(kal>0&&x.g){x.c='bos';kal-=x.g}lab.sort((a,b)=>(a.c?1:0)-(b.c?1:0))}
 kutular($('#oLab .rf'),lab);
 $('#oLab p').innerHTML=ilk?'Bu ilk model. Onu sen eğitiyorsun.':!lab.length?(t.sup>.02?`${I('goz')} Kontrol ediliyor`:'Kimse çalışmıyor'):bb>0?`<b class="kz">${lab.filter(x=>x.c).length} agent başıboş</b>`:g>is&&t.sup>.02?`${I('goz')} Kontrol ediliyor`:`${I('goz')} Hepsi gözetiliyor`;
 if(!ilk){const mu=musteri(s),kp=kapasite(s),L=Array.from({length:mu},()=>({k:s.canli.kisi||'yok'}));kutular($('#oMus .rf'),L);
  const dis=Math.max(0,s.kul-kp);$('#oMus p').innerHTML=dis>1?`<b class="kz">${kulS(dis)} kişi sırada</b>`:`${I('kisi')} ${kulS(s.kul)}, yer var`;
  /* satırlar bir kez kurulur, sonra yalnız sayıları değişir: dokunuş boşa gitmesin */
  const E=$('#ekip'),an=s.mod.map(m=>m.no).join();if(E.dataset.n!==an){E.dataset.n=an;E.innerHTML=[...s.mod].reverse().map(m=>`<div class="aj" data-no="${m.no}"><span class="yz">${yuz(m.kisi)}</span><div><b><span>${adi(m.no)}</span><em></em></b><small>${LABT[m.kisi||'yok']}</small></div><button data-m="${m.no}" data-n="-1" aria-label="${adi(m.no)} azalt">−</button><output></output><button data-m="${m.no}" data-n="1" aria-label="${adi(m.no)} artır">+</button></div>`).join('')}
  for(const m of s.mod){const e=E.querySelector(`[data-no="${m.no}"]`),n=s.ekip[m.no]||0,B=e.querySelectorAll('button');e.classList.toggle('var',n>0);e.querySelector('em').innerHTML=I('hiz')+nf(hizi1(s,m)*2);e.querySelector('output').textContent=n;B[0].disabled=!n;B[1].disabled=labda(s)>=s.sun}}}
$('#ekip').onclick=e=>{const b=e.target.closest('button');if(!b||levAc)return;Ses.ac();if(!ekipK(s,+b.dataset.m,+b.dataset.n))return;Ses.tik(+b.dataset.n>0);ciz();if(!akiyor(s))oynat(false);else $('#dur').disabled=false;
 if(basibos(s)>0)bir('bosta',()=>laf('kaan','Üçünden fazlasına yetişemem. Kalanı başıboş, ne yaptığını sonra öğreniriz.',7))};
function kalanHf(){const t=s.taslak,v=hizLab(s);return v>0?(t.uz-t.x)/v:null}
function yaz(){const g=gelir(s),t=s.taslak,V=s.evre==='veri',G=goruntu(t),k=V?kisilik({kat:G.kat}):kisilik(t);
 $('#hKasa b').textContent=paraS(s.kasa);$('#hKasa span').textContent=s.eksi?Math.max(1,Math.ceil(AYAR.sus-s.eksi))+' hf kaldı':paraI(g.net)+'/hf';$('#hKasa').classList.toggle('eksi',s.kasa<0||g.net<0&&s.kasa/-g.net<4);
 $('#hKul').hidden=!s.canli;if(s.canli){$('#hKul b').innerHTML=I('kisi')+' '+kulS(s.kul);$('#hKul span').textContent=(sonKul<0?'−':'+')+kulS(Math.abs(sonKul))+'/hf'}
 $('#kafa').innerHTML=kafa(G,'kf',V?null:k);s.kalanHf=V||yolBitti(s)?null:kalanHf();
 const no=veriSerit()||adi(s.surum+1);if(gor.no!==no){gor.no=no;$('#yay .no').innerHTML=no}
 $('#defter').hidden=!!hedef||!Object.keys(def.bul).length&&!Object.keys(def.ip).length;$('#defter i').textContent=okunmadi||'';$('#defter i').hidden=!okunmadi;
 const izV={kaba:0,dava:0,kopya:0};if(V)for(const p of t.yol)if(OKU[p.k].iz)izV[OKU[p.k].iz]+=OKU[p.k].n;const iz=['kaba','dava','kopya'].filter(z=>(V?izV:t.iz)[z]>.4).map(z=>`<b class="z">${I(z)}${z==='kopya'?'':' '+Math.round((V?izV:t.iz)[z])}</b>`).join('');
 $('#yay .olc').innerHTML=V?`<b>${I('veri')} ${nf(G.q)}</b>${iz}`:`<b>${I('beyin')} ${nf(Math.max(0,t.q))}</b>${t.sup>.05?`<b class="sp">? ${nf(t.sup)}</b>`:''}`;
 const Y=$('#yayinla');Y.textContent=V?'Eğitime geç':t.bas?'Yayınla':'Başlat';Y.disabled=V?!t.yol.length||!!t.su:t.bas?!yayinOlur(s):!akiyor(s);Y.classList.toggle('yes',!V&&!t.bas);
 if(t.su){const e=$(`#raf [data-k=${t.su.k}] u`);if(e)e.style.width=t.su.x/t.su.hf*100+'%'}}
function ucur(m,q,sinif){const a=$('#app').getBoundingClientRect(),r=$(q).getBoundingClientRect(),e=document.createElement('div');e.className='uc '+sinif;e.textContent=m;const ol=q==='#yay .olc';e.style.left=Math.max(6,r.x-a.x+(ol?($(q).lastElementChild||$(q)).getBoundingClientRect().right-r.x+10:8))+'px';e.style.top=(ol?r.y-a.y+2:r.bottom-a.y+2)+'px';if(ol)e.classList.add('ko');$('#app').append(e);const n=e.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none',offset:.15},{opacity:1,offset:.7},{opacity:0,transform:'translateY(-30px)'}],1500);n.onfinish=()=>e.remove()}
function sars(){const a=$('#app');a.classList.remove('sars');void a.offsetWidth;a.classList.add('sars');if(navigator.vibrate)try{navigator.vibrate(60)}catch(e){}}

/* ---- ilk tur: parmak bir yeri gösterir, bir cümle söylenir. Her adım bir kez. ---- */
let ders=0,hedef=null;
const V_=()=>s.evre==='veri'&&!s.taslak.su,DERS=[
 {ne:()=>s.w===0&&V_(),q:'#raf',m:'Önce veri hazırlıyoruz. Ne seçersen modelin yolu o olur.'},
 {ne:()=>V_()&&s.taslak.yol.length===1,q:'#raf',m:'Bir tane daha. Peş peşe gelen iki şey bazen birleşir.'},
 {ne:()=>V_()&&s.taslak.yol.length===2,q:'#yayinla',m:'Yol hazır. Şimdi laboratuvara girip modeli bu yolda yürüteceğiz.'},
 {ne:()=>s.evre==='lab'&&!s.taslak.bas,q:'#yayinla',m:'Sunucular okutacak, biz başında duracağız.'},
 {ne:()=>s.evre==='lab'&&!s.mod.length&&yolBitti(s),q:'#yayinla',m:'Veri bitti. Bu yoldan daha fazlası çıkmaz.'},
 {ne:()=>s.surum===1&&V_(),q:'#raf',m:'Sıra ikincisinde. Bu sefer laboratuvarda yalnız olmayacağız.'},
 {ne:()=>s.surum===1&&s.evre==='lab'&&!s.taslak.bas,q:'#ekip [data-n="1"]',m:'Bir kopya daha ver. Eğitim hızlanır ama müşteriye bakan bir eksilir.'}];
function dersBak(){if(hedef||levAc||ders>=DERS.length||s.bitti)return;const d=DERS[ders];if(!d.ne())return;hedef=d;ders++;$('#defter').hidden=true;laf('kaan',d.m,1e9);
 const e=$(d.q),a=$('#app').getBoundingClientRect(),k=(e.querySelector('.ok:not(:disabled)')||e).getBoundingClientRect(),p=$('#parmak');$('#app').classList.add('ders');e.classList.add('hedef');p.removeAttribute('hidden');p.style.left=Math.min(a.width-50,k.x-a.x+k.width*.5)+'px';p.style.top=Math.min(a.height-64,k.y-a.y+k.height*.5)+'px'}
document.addEventListener('click',e=>{if(!hedef||!e.target.closest(hedef.q==='#raf'?'#raf button':hedef.q))return;hedef=null;sussun();$('#app').classList.remove('ders');document.querySelectorAll('.hedef').forEach(x=>x.classList.remove('hedef'));$('#parmak').setAttribute('hidden','')},true);

/* ---- iki evre arası ---- */
function ileri(){if(levAc)return;Ses.ac();const t=s.taslak;
 if(s.evre==='veri'){if(!labGir(s))return;s.olay=[];Ses.gok();sussun();oynat(false);
  $('#app').classList.add('gec');setTimeout(()=>$('#app').classList.remove('gec'),700);ciz();
  if(s.surum===1&&!gor.ajan){gor.ajan=1;const m=s.mod[0];return levha(`<div class="ust2"><div class="kf2">${kafa(m,'lk',m.kisi)}</div><div><h2>${adi(1)} artık burada çalışıyor</h2><p>${adi(2)} modelini o geliştirecek.</p></div></div>
   <div class="kur"><div>${yuz(m.kisi)}<p>Her kopyası bir sunucu yer. Ya müşteriye bakar ya laboratuvarda çalışır.</p></div><div>${`<span class="pr">${toonSVG(CALISAN[0])}</span>`}<p>Bir insan üç kopyayı gözetir. Başıboş kalanın yaptığı şüphelidir.</p></div></div><div class="yeniO" style="--r:${RENK[m.kisi]||'#dfe5f0'}">${I('hiz')} ${LABT[m.kisi||'yok']}</div>`,['Ekibi kur'])}
  return dersBak()}
 if(!t.bas){t.bas=1;Ses.iyi(3);ciz();return oynat(true)}
 bas()}

/* ---- motorun duyurduklarını göster ---- */
const den=(...a)=>`<div class="den">${a.map(q=>`<span>${q}</span>`).join('')}</div>`;
function duyur(o){const ad=s.canli?adi(s.canli.no):'';
 if(o.tur==='okudu'){Ses.al();setTimeout(()=>ucur('+'+nf(o.g+o.sic),'#yay .olc','art'),40);
  if(o.kom){def.bul[o.kom]=1;if(def.ip[o.kom]&&okunmadi)okunmadi--;delete def.ip[o.kom];defYaz();if(o.yeni){yeniK++;ac2(()=>komboAc(o))}else{KOMBO[o.kom].kotu?Ses.kotu():Ses.iyi(4);zipla();const n=tekrar(s,o.kom);laf('kaan',KOMBO[o.kom].ad+(n?', ama insanlar alıştı. ':'. ')+odT(o.kom,n),4.5)}}
  else if(o.ip&&gor.ipw!==s.surum){gor.ipw=s.surum;if(!def.ip[o.ip.k]){okunmadi++;def.ip[o.ip.k]={v:o.ip.var_,m:o.ip.m};defYaz()}laf('kaan',o.ip.m,9)}
  oynat(akiyor(s))}
 else if(o.tur==='dugum'){Ses.iyi(4);zipla()}
 else if(o.tur==='yolBitti'){oynat(false);Ses.al();if(o.ajan)laf('kaan',s.taslak.sup>s.taslak.q*.08?'Veri bitti. Yayınla ya da agentları çek, şüphelilere bakalım.':'Veri bitti. Yayınla ya da bırak kendi yazdığını okusun. Orası hep şüpheli.',8)}
 else if(o.tur==='sira'){sars();laf('kaan',`${kulS(o.n)} kişi sırada bekliyor. Bekleyen gidiyor.`,5)}
 else if(o.tur==='lisans')ac2(()=>levha(`<h2>Yayınevleri barıştı</h2><p>Parayı alınca sesleri değişti. Bundan sonra faturalı okuyabilirsin.</p><div class="yeniO" style="--r:${RENK.lic}">${I('lic')} Lisanslı kitap. Korsanın yerine geçer, dava açtırmaz.</div>`,['Devam']));
 else if(o.tur==='soylenti')der('soylenti',o.n);
 else if(o.tur==='firtina'){Gok.cak();Ses.gok();sars();setTimeout(()=>Gok.cak(),420);
  ac2(()=>levha(`<h2>${RAKIP[o.n]} çıktı</h2>${o.kayip?`<div class="net">${I('kisi')} <b class="dus">−${kulS(o.kayip)}</b> bir gecede</div>${tuttu(o)}`:s.canli?'<p>Seninkinden iyi değil. Şimdilik.</p>':''}<p>${o.kopya?'Aslı çıkınca kopyasına kimse bakmadı.':['Kahvede herkes ona fal baktırıyor.','Ana haberde çıktı. Hava durumundan önce.','Berberin de fikri var. Bu sefer haklı.'][o.n]}</p>${o.n===0?`<div class="yeniO" style="--r:${RENK.rakip}">${I('rakip')} Cevapları ortada duruyor. İstersen okutursun.</div>`:''}`,['Devam']))}
 else if(o.tur==='rezalet'){Ses.pat();sars();ucur('−'+kulS(o.n),'#hKul','dus');if(!bir('rez',()=>ac2(()=>levha(`<h2>${ad} birine sövdü</h2>${den(I('kaba')+' '+Math.max(1,Math.round(o.iz)),'×',I('kisi')+' '+kulS(o.kul),'→',`<span class="dus">${I('kisi')} −${kulS(o.n)}</span>`)}${tuttu(o)}<p>Öğrendiğini unutmuyor. Kalabalık büyüdükçe birine denk geliyor.</p>`,['Devam']))))der('rezalet')}
 else if(o.tur==='dava'){Ses.kotu();sars();const D=s.dava;ac2(()=>levha(`<h2>Yayınevleri dava açtı</h2><p>${ad}, bir romanı ezbere okumuş. Yazarı da dinliyormuş.</p>`,
   [`Öde <span>−${paraS(D.ceza)}</span>`,()=>davaBitir(s,true),s.kasa<D.ceza],[`Kitapları unuttur <span>${I('beyin')} −${nf(D.akil)}</span>`,()=>{davaBitir(s,false)}]))}
 else if(o.tur==='dip'){sars();Ses.kotu();const k=paraS(s.kasa);ac2(()=>levha(`<h2>Kasa boş</h2>${den(I('para')+' '+k,'→',AYAR.sus+' hf')}<p>Ev sahibi dört hafta bekler. Beşinci hafta kilit değişir.</p>`,['Devam']))}
 else if(o.tur==='iflas'||o.tur==='ayakta')setTimeout(()=>ac2(()=>sonuc(o.tur)),600);
 else if(o.tur==='eskidi')der('eskidi');
}
/* ---- ödül dili: her şey "10 yerine kaç" diye söylenir ---- */
const on=v=>Math.round(v*10),IZA={kaba:'Küfür riski',dava:'Dava riski',kopya:'Kopya izi'};
const TI={buyu:'kisi',kayip:'kalp',ucret:'para'};
const turler=K=>[...Object.keys(K.et).filter(k=>TI[k]).map(k=>TI[k]),...(K.q?['beyin']:[]),...Object.keys(K.iz||{})];
const cum={buyu:v=>`10 yerine ${v} kişi gelir`,kayip:v=>`kötü günde 10 yerine ${v} kişi gider`,ucret:v=>`10 $ yerine ${v} $ kazandırır`,isi:v=>`küfür ve dava riski 10 yerine ${v}`};
const bas1=m=>m[0].toLocaleUpperCase('tr-TR')+m.slice(1);
const izT=(z,n)=>n<-5?`${IZA[z]} silinir`:`${IZA[z]} +${n}`;
/* düz yazı: Kaan söylerken */
const odT=(k,n=0)=>{const K=KOMBO[k],L=[...Object.keys(K.et).map(e=>cum[e](on(etP(k,e,n)))),...(K.q?['daha akıllı olur']:[]),...Object.entries(K.iz||{}).map(([z,v])=>izT(z,v))];return L.length?bas1(L.join(', '))+'.':''};
/* defterde ve satırda: simge ve sayı */
const odK=(p,n=0)=>{const e=PUL(p),K=KOMBO[p]||{};return[...Object.keys(e).map(k=>`<span>${I(TI[k]||'kaba')} ${k==='kayip'?'giden ':k==='isi'?'risk ':''}10 → ${on(etP(p,k,n))}${k==='ucret'?' $':''}</span>`),...(K.q?[`<span>${I('beyin')} artar</span>`]:[]),...Object.entries(K.iz||{}).map(([z,v])=>`<span>${I(z)} ${izT(z,v).toLocaleLowerCase('tr-TR')}</span>`)].join('')};
/* bulunduğu an: on kişilik sıra, fazlası gözünün önünde eklenir */
const sira=(ik,v,kal)=>{const n=on(v),t=Math.max(10,n);return`<div class="on">${Array.from({length:t},(_,i)=>`<i class="${i>=n?(kal?'kaldi':'gitti'):i>=10?'art2':''}" style="--g:${(i>=Math.min(10,n)?.45+(i-Math.min(10,n))*.09:0).toFixed(2)}s">${I(ik)}</i>`).join('')}</div>`};
function odB(o){const K=KOMBO[o.kom],L=Object.entries(K.et).map(([k,v])=>`<div class="odul${(k==="kayip"?v>1:v<1)?" kt":""}">${sira(k==='ucret'?'para':'kisi',v,k==='kayip')}<p>${bas1(cum[k](`<b>${on(v)}</b>`))}</p></div>`);
 if(o.sic>.05)L.push(`<div class="odul"><div class="buy">${I('beyin')} ${nf(o.tav-o.sic)} <s>→</s> <b>${nf(o.tav)}</b></div></div>`);
 for(const z in K.iz||{})L.push(`<div class="odul${K.iz[z]>0?' kt':''}"><div class="buy">${I(z)} ${izT(z,K.iz[z])}</div></div>`);
 return L.join('')}
const pulAd=p=>p[0]==='@'?KAD[p.slice(1)]:KOMBO[p].ad;
const pulIc=p=>p[0]==='@'?`<span class="tk" style="--r:${RENK[p.slice(1)]}">${I(p.slice(1))}</span>`:`<span class="tk${KOMBO[p].kotu?' kt':''}">${I(turler(KOMBO[p])[0]||'beyin')}</span>`;
/* fırtınada ve rezalette kalkanların tuttuğu */
const tuttu=o=>{const n=o.ham-(o.kayip??o.n);return o.kalkan&&o.kalkan.length&&n*KAT>=1?`<div class="dok"><div class="var">${o.kalkan.map(pulIc).join('')}<b>${o.kalkan.map(pulAd).join(', ')}</b><em class="art">${kulS(n)} kişi kaldı</em></div></div>`:''};
const zipla=()=>$('#kafa').animate([{transform:'none'},{transform:'scale(1.3) rotate(-6deg)'},{transform:'none'}],420);
const pul=k=>k?`<span class="pul" style="--r:${RENK[k]}">${I(k)}</span>`:'<span class="pul bos">?</span>';
function komboAc(o){const K=KOMBO[o.kom];K.kotu?Ses.kotu():Ses.iyi(5);zipla();gor.kn=(gor.kn||0)+1;
 levha(`<div class="kbl">${K.a.map(pul).join('<b>+</b>')}</div><h1 class="kad">${K.ad}</h1><p>${K.n}</p>${odB(o)}${gor.kn<3?'<p class="kn">Eğitimde yolun bu noktasını geçince modele işler.</p>':''}`,[K.kotu?'Bir daha yapmayalım':'Deftere yaz'])}
/* ---- büyüt: yalnız veri hazırlarken ---- */
function buyutAc(){if(levAc||s.taslak.su||hedef)return;Ses.ac();
 const h=()=>{const f=sunFiyat(s),sat=(ic,ad,alt,n,a,b,ak,bk)=>`<div class="aj var"><span class="yz">${ic}</span><div><b>${ad}</b><small>${alt}</small></div><button data-f="${a}" aria-label="${ad} azalt"${ak?'':' disabled'}>−</button><output>${n}</output><button data-f="${b}" aria-label="${ad} artır"${bk?'':' disabled'}>+</button></div>`;
  return`<h2>Büyüt</h2><div class="net">${I('para')} <b>${paraS(s.kasa)}</b> <span>${paraI(gelir(s).net)}/hf</span></div>${sat(I('sun'),'Sunucu',`${paraS(f)}. ${kulS(AYAR.kap)} kullanıcıya bakar ya da bir agent çalıştırır.`,s.sun,'sunSat','sunAl',s.sun>1,s.kasa>=f&&s.sun<36)}${sat(`<span class="pr">${toonSVG(CALISAN[Math.min(s.ins,CALISAN.length-1)])}</span>`,'İnsan',`${paraS(AYAR.maas)}/hf. ${AYAR.goz} agent gözetir.`,s.ins,'insCik','insAl',s.ins>1,s.kasa>=AYAR.maas*2&&s.ins<8)}<div class="yeniO" style="--r:${s.kul>s.sun*AYAR.kap?'#ffd0c4':'#e4f3ea'}">${I('kisi')} ${kulS(s.kul)} kullanıcın ${Math.ceil(s.kul/AYAR.kap)} sunucu istiyor.</div>`};
 levha(`<div id="buy">${h()}</div>`,['Tamam']);$('#buy').onclick=e=>{const b=e.target.closest('button');if(!b)return;if({sunAl,sunSat,insAl,insCik}[b.dataset.f](s)){Ses.tik(/Al$/.test(b.dataset.f));$('#buy').innerHTML=h()}}}
$('#buyB').onclick=buyutAc;
/* yayın: önce şüpheli kısım açılır, sonra akıl ve her pul kendi payını öder */
function bas(){if(!yayinOlur(s)||levAc)return;sussun();
 const o=yayinla(s);s.olay=[];sonKul=0;golge={cizgi:o.cizgi,q:o.q,ad:adi(o.no)};const kis=o.kisi||'yok',ilk=o.no===1;
 const h=ilk?'İlk kullanıcıların geldi':{bomba:'Bunu herkes konuşuyor',iyi:'Beğendiler',eh:'Omuz silktiler',kotu:'Hayal kırıklığı'}[o.sonuc],d=o.kul-o.once;
 const y=[sec(YORUM[kis]),sec(o.sonuc==='kotu'?YORUM.kotu:o.sonuc==='eh'&&!ilk?YORUM.eh:YORUM[kis])];if(y[0]===y[1])y.pop();
 const mx=Math.max(o.q,o.cita)*1.08,cub=(a,v,c)=>`<span>${a}</span><i><u style="background:${c}" data-w="${v/mx*100}"></u></i><b>${nf(v)}</b>`;kayit.push([s.w,o.once],[s.w,o.kul]);
 const isr=v=>(v<0?'−':'+')+kulS(Math.abs(v)),rek=d>0&&o.no>2&&def.rek&&d>def.rek;if(d>(def.rek||0)){def.rek=d;defYaz()}
 const sat=o.dok.map(x=>{const a=Math.abs(x.kul*KAT)>=1?`<em class="${x.kul<0?'dus':'art'}">${isr(x.kul)}</em>`:'',b=Math.abs(x.para)>=.005?`<em class="${x.para<0?'dus':'par'}">${paraI(x.para)}/hf</em>`:'';
  return[x.kul,`<div>${pulIc(x.p)}<b>${pulAd(x.p)}${x.n?'<small>alıştılar</small>':''}</b>${a+b||(x.q>.05?`<em class="art">${I('beyin')} +${nf(x.q)}</em>`:'')||`<span class="ods">${odK(x.p,x.n)}</span>`}</div>`]});
 const yk=o.yk;
 levha(`<div class="ust2"><div class="kf2">${kafa(s.canli,'k2',o.kisi)}</div><div><h2>${h}</h2><div class="net">${I('kisi')} <b class="top">+0</b>${rek?'<span class="rek" hidden>Rekor</span>':''}</div></div></div>
 ${o.sup>.1?`<div class="acik"><div>Başıboş yapılan <b>${nf(o.sup)}</b></div><i><u data-w="${(1-o.bos/o.sup)*100}"></u></i><div><span class="art">${nf(o.sup-o.bos)} gerçek</span><span class="dus">${nf(o.bos)} boş çıktı</span></div></div>`:''}
 <div class="dok"><div><span class="tk ak">${I('beyin')}</span><b>Akıl ${nf(o.q)}${o.ilgi&&d>0?'<small>herkes bakıyor ×2,2</small>':''}</b><em class="${o.akil<0?'dus':'art'}">${isr(o.akil)}</em></div>${sat.map(x=>x[1]).join('')}</div>
 ${ilk?'':`<div class="kar">${cub('Seninki',o.q,'var(--gun)')}${cub('Beklenen',o.cita,'#8aa3bf')}</div>`}<ul class="yor"></ul>
 <div class="yeniO yz_" style="--r:#e3e9f5">${yuz(o.kisi)}<span><b>${adi(o.no)} laboratuvara girdi</b>${LABT[kis]}${o.usta?` ${adi(o.usta)} gibi olmuş, ustasına çekmiş.`:''}</span></div>
 ${o.sira*KAT>=10?`<div class="yeniO" style="--r:#ffd0c4">${I('sun')} ${kulS(o.sira)} kişi sunucu bekliyor.</div>`:''}
 ${yk?`<div class="yeniO" style="--r:${RENK[yk]}">${I(yk)} ${GELEN[yk]}</div>`:''}`,['Yenisine başla']);
 for(const m of y){const l=document.createElement('li');l.textContent=m;$('#lev .yor').append(l)}
 requestAnimationFrame(()=>requestAnimationFrame(()=>document.querySelectorAll('#lev .kar u,#lev .acik u').forEach(u=>u.style.width=u.dataset.w+'%')));
 o.sonuc==='kotu'?Ses.kotu():Ses.iyi(1);ciz();dokum([o.akil,...sat.map(x=>x[0])],isr,()=>{const e=$('#lev .rek');if(e){e.hidden=false;Ses.iyi(5)}else if(d>0&&o.sonuc!=='eh')Ses.iyi(3)})}
function dokum(L,isr,son){const R=[...document.querySelectorAll('#lev .dok>div')],T=$('#lev .top'),az=matchMedia('(prefers-reduced-motion:reduce)').matches;let i=0,a=0,z=0,bit=0;
 const yazT=v=>{T.textContent=isr(v);T.className='top '+(v<0?'dus':'art')},kapa=()=>{if(bit)return;bit=1;clearTimeout(z);R.forEach(e=>e.classList.add('var'));yazT(L.reduce((x,y)=>x+y,0));son()};
 const adimla=()=>{if(bit||!T.isConnected||!levAc)return;if(i>=R.length)return kapa();const b=a,v=L[i];R[i].classList.add('var');Ses.n(392*Math.pow(1.122,i*2),0,.16,.09);a+=v;const t0=performance.now(),say=t=>{if(bit||!T.isConnected)return;const k=Math.min(1,(t-t0)/320);yazT(b+v*(1-(1-k)**3));if(k<1)requestAnimationFrame(say)};requestAnimationFrame(say);
  T.animate([{transform:'none'},{transform:`scale(${1.12+.05*Math.min(4,i)})`},{transform:'none'}],260);i++;z=setTimeout(adimla,i<2?620:520)};
 if(az)return kapa();$('#lev').addEventListener('pointerdown',e=>{if(!e.target.closest('.dev'))kapa()},{once:true});z=setTimeout(adimla,380)}
const ipS=(p)=>`<div>${p.v.map(pul).join('')}${pul()}<p>${p.m}</p></div>`;
const acikIp=()=>Object.entries(def.ip).filter(([k])=>KOMBO[k]&&!def.bul[k]);
function defterAc(){if(levAc||hedef)return;okunmadi=0;const B=Object.keys(def.bul).filter(k=>KOMBO[k]),P=acikIp();
 levha(`<h2>Kaan'ın defteri <small>${B.length}/${KIDS.length}</small></h2><div class="dam">${KIDS.map((_,i)=>B[i]?`<i style="background:linear-gradient(135deg,${KOMBO[B[i]].a.map((a,j,L)=>`${RENK[a]} ${j/L.length*100}% ${(j+1)/L.length*100}%`).join(',')})"></i>`:'<i class="yok">?</i>').join('')}</div>${P.length?`<div class="dl">${P.map(([,p])=>ipS(p)).join('')}</div>`:''}${B.length?`<div class="dl bl">${B.map(k=>`<div class="${KOMBO[k].kotu?'kt':''}">${KOMBO[k].a.map(pul).join('')}<p><b>${KOMBO[k].ad}</b><span class="ods">${odK(k)}</span></p></div>`).join('')}</div>`:''}<p class="kn">Peş peşe okuduğu şeyler kafasında birleşir. Aynısını sık çıkarırsan insanlar alışır, ödülü yarıya iner.</p>`,['Kapat'])}
$('#defter').innerHTML=I('defter')+'<i hidden></i>';$('#defter').onclick=defterAc;
function kapat(){$('#perde').classList.remove('var');levAc=false;if(kuyruk.length)kuyruk.shift()();else sur()}
function sonuc(tur){const L=s.gun.filter(o=>o.tur==='yayin'),en=Math.max(0,...kayit.map(k=>k[1])),rek=def.en&&en>def.en;if(en>(def.en||0)){def.en=en;defYaz()}
 const P=acikIp().slice(-1)[0];
 levha(`<h1>${tur==='iflas'?'Garaj boşaldı':'Ayaktasın'}</h1><p>${tur==='iflas'?'Baban arabayı geri koydu. "Yeri dar geliyormuş zaten" dedi.':'Üç büyük rakip çıktı, sen hâlâ buradasın. Laboratuvarda en son ne zaman bir insan konuştu, hatırlamıyorsun.'}</p>
 <div class="aile">${L.slice(-5).map((o,i)=>`<div>${kafa({kat:o.kat,q:o.q,kafa:o.kafa},'s'+i,o.kisi)}<b>${nf(o.q)}</b></div>`).join('')}</div>
 <div class="ist"><div><b>${kulS(en)}</b><span>en çok kullanıcı${rek?' <span class="rek">Rekor</span>':''}</span></div><div><b>${Math.floor(s.w)}</b><span>hafta</span></div><div><b>${L.length}</b><span>model</span></div><div><b>${s.sun}</b><span>sunucu</span></div></div>
 ${P?`<h3>Yarım kaldı</h3><div class="dl">${ipS(P[1])}</div>`:''}`,['Yeniden',()=>basla()])}

/* ---- döngü ---- */
function dongu(z){const dt=Math.min(.1,(z-once)/1000||0);once=z;const A=HAFTA[s.evre]*AYAR.dt;
 if(oynar){birik+=dt*hizi;while(birik>=A&&oynar){birik-=A;const k=s.kul;adim(s);if(!s.olay.some(o=>o.kayip||o.tur==='rezalet'))sonKul=(s.kul-k)*4;if(!(Math.round(s.w*4)%4))kayit.push([s.w,s.kul]);const L=s.olay;s.olay=[];L.forEach(duyur);
   if(L.length){ciz();if(!levAc)dersBak()}else{if(s.evre==='lab')labCiz();yaz()}
   if(oynar&&!akiyor(s)){oynat(false);if(s.evre==='lab'&&!yolBitti(s)&&s.mod.length)laf('kaan',LABLAF.bos[0],4)}
   if(oynar&&s.evre==='lab'&&basibos(s)>0&&lafZ<=0&&Math.random()<.05)laf('kaan',sec(LABLAF.bosta),4)}}
 if(lafZ>0&&!levAc&&(lafZ-=dt)<=0)$('#laf').classList.remove('var');
 Gok.ciz(s,dt,oynar?Math.min(1,birik/A):1,golge);requestAnimationFrame(dongu)}
function basla(t){if(ders)ders=DERS.length;s=yeniOyun(t??Math.floor(Math.random()*1e9));for(const k in def.bul)if(KOMBO[k])s.bilinen[k]=1;golge=null;yeniK=0;gor={};kayit=[];kuyruk=[];birik=0;sonKul=0;sussun();$('#raf').replaceChildren();$('#ekip').replaceChildren();delete $('#ekip').dataset.n;ciz();oynat(false)}
$('#yayinla').onclick=ileri;$('#dur').onclick=()=>{Ses.ac();if(levAc)return;if(s.evre==='lab')s.taslak.bas=1;oynat(!oynar);ciz()};$('#hiz').onclick=()=>{hizi=hizi===1?2:1;$('#hiz').textContent=hizi+'×'};
const sesC=()=>$('#ses').innerHTML=I(sesli?'ses':'sus');sesC();$('#ses').onclick=()=>{sesli=!sesli;Ses.ac();sesC()};
addEventListener('resize',()=>{if(s.evre==='lab')labCiz()});
addEventListener('keydown',e=>{if(e.target.tagName==='BUTTON')return;if(levAc&&e.key==='Enter'){e.preventDefault();$('#lev .dgs .dev:not(:disabled)').click()}else if(!levAc&&e.key===' '){e.preventDefault();$('#dur').click()}else if(!levAc&&!hedef&&s.evre==='veri'&&/^[1-8]$/.test(e.key)){const b=$('#raf').children[e.key-1];if(b)b.click()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!levAc)oynat(false)});
const q0=new URLSearchParams(location.search).get('t');basla(q0?+q0:undefined);
levha(`<div id="acl"><span class="kf2">${kafa({kat:{viki:3,forum:2.5,dizi:2},q:7.5,kafa:10},'ka','forum')}</span><h1>Veri ve laboratuvar</h1><p>Önce veriyi hazırlarsın, sonra modeli laboratuvarda eğitirsin. İlkinden sonra her modeli, bir önceki modellerin geliştirir. Paran bitmesin.</p></div>`,['Başla']);
requestAnimationFrame(dongu);
window.__d={get s(){return s},hiz:v=>hizi=v,get lev(){return levAc},get oynar(){return oynar},get ders(){return hedef&&hedef.q},get def(){return def}};
}
