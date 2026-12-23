/* "Ağaç ve kombolar" denemesi — ekran. Kural burada yok, hepsi motor.js'te. */
{
const $=q=>document.querySelector(q),KAT=10,HAFTA=2.6;
const S={beyin:'<path d="M9 4a3 3 0 0 0-3 3 3.2 3.2 0 0 0-2 5 3.2 3.2 0 0 0 2 5 3 3 0 0 0 6 1V6a2.6 2.6 0 0 0-3-2Zm6 0a3 3 0 0 1 3 3 3.2 3.2 0 0 1 2 5 3.2 3.2 0 0 1-2 5 3 3 0 0 1-6 1V6a2.6 2.6 0 0 1 3-2Z"/>',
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
let s,oynar=false,hizi=1,birik=0,golge=null,gor={},once=0,lafZ=0,kayit=[],kuyruk=[],sesli=true,sonKul=0,kime=-1;
/* kime okutuyorum: -1 yeni model, 0 yayındaki, 1 ikinci yayındaki */
const hedefM=()=>kime<0?s.taslak:canlilar(s)[kime]||s.taslak;
/* Kaan'ın defteri: bulunan kombolar ve ipuçları oyunlar arasında kalır */
const DK='agac-defter-1';let def={bul:{},ip:{}};try{const d=JSON.parse(localStorage.getItem(DK));if(d&&d.bul&&d.ip)def=d}catch(e){}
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
function oynat(v){const A=akiyor(s);oynar=v&&!s.bitti&&A;$('#dur').innerHTML=I(oynar||!A?'dur':'oyna');$('#dur').disabled=!A;$('#dur').classList.toggle('bekliyor',!oynar&&A&&!levAc)}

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
function kafa(m,q,kis){let y=46,h='';if(m.gizli){m={gizli:1,kat:{gizli:1},q:m.q,kafa:m.kafa};kis=null}const top=Object.values(m.kat).reduce((a,b)=>a+b,0)||1,su=m.su,can=su?Math.max(0,m.q-su.q0):0,dol=m.q/m.kafa*38;
 const L=Object.entries(m.kat).map(([k,v])=>[k,v]);if(su)L.push([su.k,can]);const t2=L.reduce((a,b)=>a+b[1],0)||1;
 for(const [k,v] of L){const b=v/t2*dol;y-=b;h+=`<rect x="14" y="${y.toFixed(1)}" width="52" height="${(b+.6).toFixed(1)}" fill="${RENK[k]}"/>`}
 return `<svg viewBox="4 0 72 102" aria-hidden="true"><defs><clipPath id="${q}"><path d="M17 47V27Q17 8 40 8t23 19v20Z"/></clipPath></defs><path d="M17 47V27Q17 8 40 8t23 19v20Z" fill="#dff1fb"/><g clip-path="url(#${q})">${h}</g><path d="M17 47V27Q17 8 40 8t23 19v20Z" fill="none" stroke="#2b2140" stroke-width="3"/><path d="M24 31q0-10 8-14" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round"/><rect x="12" y="46" width="56" height="35" rx="11" fill="#eef1f7" stroke="#2b2140" stroke-width="3"/><path d="M8 58v10m64-10v10" stroke="#2b2140" stroke-width="4" stroke-linecap="round"/><path d="M26 82h28l5 18H21Z" fill="${RENK[kis]||'#cfd6e4'}" stroke="#2b2140" stroke-width="3" stroke-linejoin="round"/><g fill="none" stroke="#2b2140" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round">${YUZ[kis||(m.q>.2?'yok':'bos')]}</g></svg>`}

/* ---- raf ---- */
const izS={forum:'kaba',kitap:'dava',rakip:'kopya'};
function ciz(){const R=$('#raf'),m=hedefM(),bos_=!mesgul(s);
 for(const e of [...R.children])if(!s.raf.includes(e.dataset.k))e.remove();
 for(const k of s.raf){let e=R.querySelector(`[data-k=${k}]`);if(!e){e=document.createElement('button');e.dataset.k=k;e.className='ok';e.style.setProperty('--r',RENK[k]);e.onclick=()=>sec2(k);if(s.w>0)e.classList.add('yeni')}R.append(e);
  const O=OKU[k],su=[s.taslak,...canlilar(s)].some(x=>x.su&&!x.su.oto&&x.su.k===k),bos=kazanc(s,k,m)<.12,kom=bos_&&!m.su&&komboBul([...m.sira,k],s.ag.uzun),kb=kom&&s.bilinen[kom],by=s.bayat[k]>=2;
  e.disabled=!okunur(s,k,m);e.classList.toggle('su',!!su);e.classList.toggle('bos',bos&&!su);
  e.innerHTML=`<u></u><span class="ic">${I(k)}</span><b>${OAD[k]}</b>${kb?`<small class="kom${KOMBO[kom].kotu?' kt':''}">${KOMBO[kom].ad}${KOMBO[kom].ad.length<11?turler(KOMBO[kom]).map(x=>I(x)).join(''):''}</small>`:`<small>${O.hf} hf${O.para?` · −${paraS(O.para)}`:by?' · bayatladı':''}</small>`}<em>${su?'':s.son[k]!=null?'+'+nf(Math.max(0,kazanc(s,k,m))):'?'}</em><span class="iz">${izS[k]?I(izS[k]):k==='elle'?`<s>${I('kaba')}</s>`:''}</span>`}
 R.classList.toggle('bekle',bos_&&!levAc&&!(s.oto&&kime<0));
 /* yayındakine de okutabiliyorsan: kime */
 const C=canlilar(s),K=$('#kime');K.hidden=!s.ag.yama||!C.length;if(!K.hidden){K.innerHTML=[-1,...C.keys()].map(i=>`<button data-i="${i}" class="${kime===i?'sec':''}"${bos_||kime===i?'':' disabled'}><span>${i<0?kafa(s.taslak,'m'+i,kisilik(s.taslak)):kafa(C[i],'m'+i,C[i].kisi)}</span><b>${i<0?'Yeni model':adi(C[i].no)}</b></button>`).join('')}
 isler();yaz()}
/* ağaç, yan iş ve duruma göre üçüncü düğme */
function isler(){const j=s.is,b=bosta(s),A=$('#agacB'),Y=$('#yanB'),U=$('#ucB'),n=konular(s).length;$('#isler').hidden=!s.agAcik&&!s.yanAcik;
 A.hidden=!s.agAcik;A.disabled=!b&&!(j&&j.tur==='ars');A.classList.toggle('su',!!j&&j.tur==='ars');A.classList.toggle('var',b&&n>0);A.innerHTML=`<u></u>${I('agac')}<b>${j&&j.tur==='ars'?KONU[j.k].ad:'Ağaç'}</b>`;
 Y.hidden=!s.yanAcik;Y.disabled=!b;Y.classList.toggle('su',!!j&&j.tur==='yan');Y.innerHTML=`<u></u>${I('yan')}<b>${j&&j.tur==='yan'?YANAD[j.n%YANAD.length]:'Yan iş'}</b>${j&&j.tur==='yan'?'':`<small>${YAN.hf} hf · +${paraS(YAN.para)}</small>`}`;
 const g=geriOlur(s)&&s.taslak.sira.length,d=!g&&s.acik.length>RAF&&!s.taslak.yeni&&!s.taslak.su;U.hidden=!g&&!d;U.disabled=!b;U.innerHTML=g?`${I('geri')}<b>Unuttur</b>`:`${I('depo')}<b>Rafı kur</b>`;U.onclick=g?unuttur:()=>rafAc()}
function unuttur(){const k=s.taslak.sira.slice(-1)[0];if(levAc||!geri(s))return;Ses.ac();Ses.kotu();zipla();laf('kaan',`${OAD[k]} aklından çıktı. Geçen haftalar geri gelmedi.`,4);ciz()}
function sec2(k){if(levAc||!okut(s,k,hedefM()))return;Ses.ac();Ses.tik(1);const O=OKU[k];if(O.para)ucur('−'+paraS(O.para),'#hKasa','dus');$('#laf').classList.remove('var');lafZ=0;ciz();oynat(true)}
function yaz(){const g=gelir(s),t=s.taslak,k=kisilik(t);
 $('#hKasa b').textContent=paraS(s.kasa);$('#hKasa span').textContent=s.eksi?Math.max(1,Math.ceil(AYAR.sus-s.eksi))+' hf kaldı':paraI(g.net)+'/hf';$('#hKasa').classList.toggle('eksi',s.kasa<0||g.net<0&&s.kasa/-g.net<4);
 $('#hKul').hidden=!s.canli;if(s.canli){$('#hKul b').innerHTML=I('kisi')+' '+kulS(toplam(s));$('#hKul span').textContent=(sonKul<0?'−':'+')+kulS(Math.abs(sonKul))+'/hf'}
 $('#kafa').innerHTML=kafa(t,'kf',k);$('#yay .no').innerHTML=t.gizli?'Kendi okuyor':pulSerit(t)||adi(s.surum+1);$('#defter').hidden=!!hedef||!Object.keys(def.bul).length&&!Object.keys(def.ip).length;$('#defter i').textContent=okunmadi||'';$('#defter i').hidden=!okunmadi;
 const iz=['kaba','dava','kopya'].filter(z=>!t.gizli&&t.iz[z]>.4).map(z=>`<b class="z">${I(z)}${z==='kopya'?'':' '+Math.round(t.iz[z])}</b>`).join('');
 $('#yay .olc').innerHTML=`<b>${I('beyin')} ${nf(Math.max(0,t.q))}</b>${iz}`;$('#yayinla').disabled=!yayinOlur(s);
 const th=s.ag.bench&&yayinOlur(s)?tahmin(s):null;$('#yayinla').innerHTML='Yayınla'+(th==null?'':`<small class="${th<0?'dus':''}">${I('kisi')} ${th<0?'−':'+'}${kulS(Math.abs(th))}</small>`);
 for(const m of [t,...canlilar(s)])if(m.su&&!m.su.oto){const e=$(`#raf [data-k=${m.su.k}] u`);if(e)e.style.width=m.su.x/m.su.hf*100+'%'}
 if(s.is){const e=$(s.is.tur==='ars'?'#agacB u':'#yanB u');if(e)e.style.width=s.is.x/s.is.hf*100+'%'}}
function ucur(m,q,sinif){const a=$('#app').getBoundingClientRect(),r=$(q).getBoundingClientRect(),e=document.createElement('div');e.className='uc '+sinif;e.textContent=m;const ol=q==='#yay .olc';e.style.left=Math.max(6,r.x-a.x+(ol?($(q).lastElementChild||$(q)).getBoundingClientRect().right-r.x+10:8))+'px';e.style.top=(ol?r.y-a.y+2:r.bottom-a.y+2)+'px';if(ol)e.classList.add('ko');$('#app').append(e);const n=e.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none',offset:.15},{opacity:1,offset:.7},{opacity:0,transform:'translateY(-30px)'}],1500);n.onfinish=()=>e.remove()}
function sars(){const a=$('#app');a.classList.remove('sars');void a.offsetWidth;a.classList.add('sars');if(navigator.vibrate)try{navigator.vibrate(60)}catch(e){}}

/* ---- ilk tur: parmak bir yeri gösterir, bir cümle söylenir. Her adım bir kez. ---- */
let ders=0,hedef=null;
const DERS=[
 {ne:()=>s.w===0,q:'#raf',m:'Kafası bomboş. Bir şey okut, ona dönüşsün.'},
 {ne:()=>s.taslak.yeni===1&&!s.taslak.su,q:'#raf',m:'Kafasına doldu. Yer var, bir tane daha okut.'},
 {ne:()=>s.taslak.yeni===2&&!s.taslak.su,q:'#yayinla',m:'Şimdilik yeter. Yayınla, bakalım insanlar ne diyecek.'},
 {ne:()=>s.surum===1&&!s.taslak.su,q:'#raf',m:'Kira işliyor, dünya da ilerliyor. Yenisine ne okutalım?'},
 {ne:()=>s.agAcik&&!s.taslak.yeni&&bosta(s),q:'#agacB',m:'Bir haftayı da ağaca verebiliriz. O sırada model aç kalır ama yeni bir numara öğreniriz.'}];
function dersBak(){if(hedef||levAc||ders>=DERS.length||s.bitti)return;const d=DERS[ders];if(!d.ne())return;hedef=d;ders++;$("#defter").hidden=true;const ipm=ders===2&&lafZ>0&&$('#laf p').textContent;laf('kaan',ipm?ipm+' Bir şey daha okut.':d.m,1e9);
 const e=$(d.q),a=$('#app').getBoundingClientRect(),k=(e.querySelector('.ok:not(:disabled)')||e).getBoundingClientRect(),p=$('#parmak');$('#app').classList.add('ders');e.classList.add('hedef');p.removeAttribute('hidden');p.style.left=k.x-a.x+k.width*.5+'px';p.style.top=Math.min(a.height-64,k.y-a.y+k.height*.5)+'px'}
document.addEventListener('click',e=>{if(!hedef||!e.target.closest(hedef.q+' button,'+hedef.q+'#yayinla,'+hedef.q+'#agacB'))return;hedef=null;lafZ=0;$('#laf').classList.remove('var');$('#app').classList.remove('ders');document.querySelectorAll('.hedef').forEach(x=>x.classList.remove('hedef'));$('#parmak').setAttribute('hidden','')},true);

/* ---- motorun duyurduklarını göster ---- */
const den=(...a)=>`<div class="den">${a.map(q=>`<span>${q}</span>`).join('')}</div>`;
function duyur(o){const ad=s.canli?adi(s.canli.no):'';
 if(o.tur==='okudu'){Ses.al();ucur('+'+nf(o.g+o.sic),o.yay?'#kime':'#yay .olc','art');if(o.yay){kime=-1;if(!o.kom)laf('kaan',o.q>s.dunya?`${adi(o.yay)} canlı canlı akıllandı. Kimse fark etmedi, iyi.`:`${adi(o.yay)} biraz toparladı ama dünya hâlâ önde.`,4)}
  if(o.kom){def.bul[o.kom]=1;if(def.ip[o.kom]&&okunmadi)okunmadi--;delete def.ip[o.kom];defYaz();if(o.yeni){yeniK++;ac2(()=>komboAc(o))}else if(o.ilk){KOMBO[o.kom].kotu?Ses.kotu():Ses.iyi(4);zipla();const n=tekrar(s,o.kom);laf('kaan',KOMBO[o.kom].ad+(n?', ama insanlar alıştı. ':'. ')+odT(o.kom,n),4.5)}}
  else if(o.ip&&!o.yay&&gor.ipw!==s.surum){gor.ipw=s.surum;if(!def.ip[o.ip.k]){okunmadi++;def.ip[o.ip.k]={v:o.ip.var_,m:o.ip.m};defYaz()}laf('kaan',o.ip.m,9)}
  oynat(akiyor(s))}
 else if(o.tur==='konu')konuBitti(o);
 else if(o.tur==='yanBitti'){Ses.al();ucur('+'+paraS(YAN.para),'#hKasa','art');oynat(akiyor(s))}
 else if(o.tur==='yanAcik'){sars();laf('kaan','Kasa inceldi. Yan iş var, üç hafta. Dünya o sırada bizi beklemez.',9)}
 else if(o.tur==='lisans')ac2(()=>levha(`<h2>${o.odedi?'Yayınevleri barıştı':'Yayınevi aradı'}</h2><p>${o.odedi?'Parayı alınca sesleri değişti. Bundan sonra faturalı okuyabilirsin.':'Artık seni tanıyorlar. Aynı kitaplar, bu sefer faturalı.'}</p><div class="yeniO" style="--r:${RENK.lic}">${I('lic')} Lisanslı kitap. Korsanla aynı komboları yapar, dava açtırmaz.</div>`,['Devam']));
 else if(o.tur==='soylenti')der('soylenti',o.n);
 else if(o.tur==='firtina'){Gok.cak();Ses.gok();sars();setTimeout(()=>Gok.cak(),420);
  ac2(()=>levha(`<h2>${RAKIP[o.n]} çıktı</h2>${o.kayip?`<div class="net">${I('kisi')} <b class="dus">−${kulS(o.kayip)}</b> bir gecede</div>${tuttu(o)}`:s.canli?'<p>Seninkinden iyi değil. Şimdilik.</p>':''}<p>${o.kopya?'Aslı çıkınca kopyasına kimse bakmadı.':s.canli&&s.canli.kisi==='dizi'&&o.kayip?'Çoğu kaldı. "Onu bu hâlde bırakamam" diyorlar.':['Kahvede herkes ona fal baktırıyor.','Ana haberde çıktı. Hava durumundan önce.','Berberin de fikri var. Bu sefer haklı.'][o.n]}</p>${o.n===0?`<div class="yeniO" style="--r:${RENK.rakip}">${I('rakip')} Cevapları ortada duruyor. İstersen okutursun.</div>`:''}`,['Devam']))}
 else if(o.tur==='rezalet'){Ses.pat();sars();ucur('−'+kulS(o.n),'#hKul','dus');if(!bir('rez',()=>ac2(()=>levha(`<h2>${ad} birine sövdü</h2>${den(I('kaba')+' '+Math.round(o.iz),'×',I('kisi')+' '+kulS(o.kul),'→',`<span class="dus">${I('kisi')} −${kulS(o.n)}</span>`)}${tuttu(o)}<p>Forumda öğrendiğini unutmuyor. Kalabalık büyüdükçe birine denk geliyor.</p>`,['Devam']))))der('rezalet')}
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
 if(o.sic>.05)L.push(`<div class="odul"><div class="buy">${I('beyin')} ${nf(o.q-o.sic)} <s>→</s> <b>${nf(o.q)}</b></div></div>`);
 for(const z in K.iz||{}){const a=o.izO[z],b=o.izS[z];L.push(`<div class="odul${b>a?' kt':''}"><div class="buy">${I(z)} ${IZA[z]} ${z==='kopya'?'<b>silindi</b>':`${Math.round(a)} <s>→</s> <b>${Math.round(b)}</b>`}</div></div>`)}
 return L.join('')}
const pulAd=p=>p[0]==='@'?KAD[p.slice(1)]:KOMBO[p].ad;
const pulIc=p=>p[0]==='@'?`<span class="tk" style="--r:${RENK[p.slice(1)]}">${I(p.slice(1))}</span>`:`<span class="tk${KOMBO[p].kotu?' kt':''}">${I(turler(KOMBO[p])[0]||'beyin')}</span>`;
const pulSerit=t=>{const L=Object.keys(t.olan);return L.length?`<span class="srt">${L.map(pulIc).join('')}<b>${KOMBO[L[L.length-1]].ad}</b></span>`:''};
/* fırtınada ve rezalette kalkanların tuttuğu */
const tuttu=o=>{const n=o.ham-(o.kayip??o.n);return o.kalkan&&o.kalkan.length&&n*KAT>=1?`<div class="dok"><div class="var">${o.kalkan.map(pulIc).join('')}<b>${o.kalkan.map(pulAd).join(', ')}</b><em class="art">${kulS(n)} kişi kaldı</em></div></div>`:''};
const zipla=()=>$('#kafa').animate([{transform:'none'},{transform:'scale(1.3) rotate(-6deg)'},{transform:'none'}],420);
const pul=k=>k?`<span class="pul" style="--r:${RENK[k]}">${I(k)}</span>`:'<span class="pul bos">?</span>';
function komboAc(o){const K=KOMBO[o.kom];K.kotu?Ses.kotu():Ses.iyi(5);zipla();
 levha(`<div class="kbl">${K.a.map(pul).join('<b>+</b>')}</div><h1 class="kad">${K.ad}</h1><p>${K.n}</p>${odB(o)}`,[K.kotu?'Bir daha yapmayalım':'Deftere yaz'])}
const ipS=(p)=>`<div>${p.v.map(pul).join('')}${pul()}<p>${p.m}</p></div>`;
const acikIp=()=>Object.entries(def.ip).filter(([k])=>KOMBO[k]&&!def.bul[k]);
function defterAc(){if(levAc||hedef)return;okunmadi=0;const B=Object.keys(def.bul).filter(k=>KOMBO[k]),P=acikIp();
 levha(`<h2>Kaan'ın defteri <small>${B.length}/${KIDS.length}</small></h2><div class="dam">${KIDS.map((_,i)=>B[i]?`<i style="background:linear-gradient(135deg,${KOMBO[B[i]].a.map((a,j,L)=>`${RENK[a]} ${j/L.length*100}% ${(j+1)/L.length*100}%`).join(',')})"></i>`:'<i class="yok">?</i>').join('')}</div>${P.length?`<div class="dl">${P.map(([,p])=>ipS(p)).join('')}</div>`:''}${B.length?`<div class="dl bl">${B.map(k=>`<div class="${KOMBO[k].kotu?'kt':''}">${KOMBO[k].a.map(pul).join('')}<p><b>${KOMBO[k].ad}</b><span class="ods">${odK(k)}</span></p></div>`).join('')}</div>`:''}<p class="kn">Peş peşe okuduğu şeyler kafasında birleşir. Aynısını sık çıkarırsan insanlar alışır, ödülü yarıya iner.</p>`,['Kapat'])}
$('#defter').innerHTML=I('defter')+'<i hidden></i>';$('#defter').onclick=defterAc;
/* yayın: önce akıl öder, sonra her pul kendi payını. Toplam gözünün önünde birikir. Dokununca hepsi birden açılır. */
function bas(){if(!yayinOlur(s)||levAc)return;Ses.ac();kime=-1;
 const eskiAd=s.canli?adi(s.canli.no):'',o=yayinla(s);s.olay=[];sonKul=0;golge={cizgi:o.cizgi,q:o.q,ad:adi(o.no)};const kis=o.kisi||'yok',ilk=o.no===1;
 const h=ilk?'İlk kullanıcıların geldi':{bomba:'Bunu herkes konuşuyor',iyi:'Beğendiler',eh:'Omuz silktiler',kotu:'Hayal kırıklığı'}[o.sonuc],d=o.kul-o.once;
 const y=[sec(YORUM[kis]),sec(o.sonuc==='kotu'?YORUM.kotu:o.sonuc==='eh'&&!ilk?YORUM.eh:YORUM[kis])];if(y[0]===y[1])y.pop();
 const mx=Math.max(o.q,o.cita)*1.08,cub=(a,v,c)=>`<span>${a}</span><i><u style="background:${c}" data-w="${v/mx*100}"></u></i><b>${nf(v)}</b>`;kayit.push([s.w,o.once],[s.w,o.kul]);
 const yeniler=[ilk&&'kitap'].filter(Boolean),isr=v=>(v<0?'−':'+')+kulS(Math.abs(v)),rek=d>0&&o.no>2&&def.rek&&d>def.rek;if(d>(def.rek||0)){def.rek=d;defYaz()}
 const sat=o.dok.map(x=>{const a=Math.abs(x.kul*KAT)>=1?`<em class="${x.kul<0?'dus':'art'}">${isr(x.kul)}</em>`:'',b=Math.abs(x.para)>=.005?`<em class="${x.para<0?'dus':'par'}">${paraI(x.para)}/hf</em>`:'';
  return[x.kul,`<div>${pulIc(x.p)}<b>${pulAd(x.p)}${x.p===o.mir?'<small>miras</small>':x.n?'<small>alıştılar</small>':''}</b>${a+b||(x.q>.05?`<em class="art">${I('beyin')} +${nf(x.q)}</em>`:'')||`<span class="ods">${odK(x.p,x.n)}</span>`}</div>`]});
 if(o.kalan>.1)sat.push([o.kalan,`<div><span class="tk" style="--r:#fff">${I('cift')}</span><b>${eskiAd} yayında kaldı</b><em class="art">${isr(o.kalan)}</em></div>`]);
 levha(`<div class="ust2"><div class="kf2">${kafa(s.canli,'k2',o.kisi)}</div><div><h2>${h}</h2><div class="net">${I('kisi')} <b class="top">+0</b>${rek?'<span class="rek" hidden>Rekor</span>':''}</div></div></div>
 <div class="dok"><div><span class="tk ak">${I('beyin')}</span><b>Akıl ${nf(o.q)}${o.ilgi&&d>0?'<small>herkes bakıyor ×2,2</small>':''}</b><em class="${o.akil<0?'dus':'art'}">${isr(o.akil)}</em></div>${sat.map(x=>x[1]).join('')}</div>
 ${o.gizli?`<div class="oku"><b>Meğer bunları okumuş</b><div>${o.sira.map(pul).join('')}</div></div>`:''}${ilk?'':`<div class="kar">${cub('Seninki',o.q,'var(--gun)')}${cub('Beklenen',o.cita,'#8aa3bf')}</div>`}<ul class="yor"></ul>
 ${yeniler.map(k=>`<div class="yeniO" style="--r:${RENK[k]}">${I(k)} Biri bir disk bıraktı. İçinde bütün kitaplar var. Sorma.</div>`).join('')}`,['Yenisine başla']);
 if(s.secim)kuyruk.push(secimAc);if(s.miras)kuyruk.push(mirasAc);if(s.acik.length>RAF&&!gor.raf)kuyruk.push(()=>rafAc(1));
 for(const m of y){const l=document.createElement('li');l.textContent=m;$('#lev .yor').append(l)}
 requestAnimationFrame(()=>requestAnimationFrame(()=>document.querySelectorAll('#lev .kar u').forEach(u=>u.style.width=u.dataset.w+'%')));
 o.sonuc==='kotu'?Ses.kotu():Ses.iyi(1);ciz();dokum([o.akil,...sat.map(x=>x[0])],isr,()=>{const e=$('#lev .rek');if(e){e.hidden=false;Ses.iyi(5)}else if(d>0&&o.sonuc!=='eh')Ses.iyi(3)})}
function dokum(L,isr,son){const R=[...document.querySelectorAll('#lev .dok>div')],T=$('#lev .top'),az=matchMedia('(prefers-reduced-motion:reduce)').matches;let i=0,a=0,z=0,bit=0;
 const yazT=v=>{T.textContent=isr(v);T.className='top '+(v<0?'dus':'art')},kapa=()=>{if(bit)return;bit=1;clearTimeout(z);R.forEach(e=>e.classList.add('var'));yazT(L.reduce((x,y)=>x+y,0));son()};
 const adimla=()=>{if(bit||!T.isConnected||!levAc)return;if(i>=R.length)return kapa();const b=a,v=L[i];R[i].classList.add('var');Ses.n(392*Math.pow(1.122,i*2),0,.16,.09);a+=v;const t0=performance.now(),say=t=>{if(bit||!T.isConnected)return;const k=Math.min(1,(t-t0)/320);yazT(b+v*(1-(1-k)**3));if(k<1)requestAnimationFrame(say)};requestAnimationFrame(say);
  T.animate([{transform:'none'},{transform:`scale(${1.12+.05*Math.min(4,i)})`},{transform:'none'}],260);i++;z=setTimeout(adimla,i<2?620:520)};
 if(az)return kapa();$('#lev').addEventListener('pointerdown',e=>{if(!e.target.closest('.dev'))kapa()},{once:true});z=setTimeout(adimla,380)}
/* ---- ağaç: yalnız çalışılmış ve çalışılabilecek konular görünür ---- */
const DAL=['Yeni okuma','Yeni kafa','Yeni hamle'];
function agacAc(se){const kay=levAc?$('#lev').scrollTop:0;if(levAc&&se===undefined||hedef)return;const L=konular(s),b=bosta(s);if(!se&&L.length)se=L.includes(gor.agS)?gor.agS:L[0];if(se)gor.agS=se;
 const dug=k=>{const A=AGAC[k],ok=s.ag[k];return ok||L.includes(k)?`<button class="kn_${ok?' ac':''}${k===se?' sec':''}" data-k="${k}" style="grid-column:${A.dal+1}"${A.on?' data-u':''}>${I(KONU[k].ic)}${KONU[k].ad}</button>`:`<i style="grid-column:${A.dal+1}"></i>`};
 const sira=[0,1,2,3].flatMap(n=>[0,1,2].map(d=>Object.keys(AGAC).filter(k=>AGAC[k].dal===d)[n])).filter(Boolean),K=KONU[se],acik=se&&!s.ag[se];
 const D=[];if(acik)D.push([`Çalış <span>${AGAC[se].hf} hf</span>`,()=>{if(arastir(s,se)){Ses.tik(1);laf('kaan',sec(['Model bekliyor, biz çalışıyoruz.','Kahve koydum. İkimize de.','Dünya durmadı, ben söyleyeyim.']),3)}},!b]);if(se==='self'&&s.ag.self&&!s.oto)D.push(['İzin ver',izin]);D.push(['Kapat']);
 levha(`<h2>Ağaç</h2>${K?`<div class="agd">${AGAC[se].ver?`<span class="pul" style="--r:${RENK[AGAC[se].ver]}">${I(K.ic)}</span>`:`<span class="pul" style="--r:var(--gun)">${I(K.ic)}</span>`}<p><b>${K.ad}</b>${K.d}</p></div>`:'<p>Ağaçta çalışılacak bir şey kalmadı.</p>'}<div class="agc">${DAL.map((d,i)=>`<small style="grid-column:${i+1}">${d}</small>`).join('')}${sira.map(dug).join('')}</div>`,...D);
 $('#lev .dgs').lastChild.classList.add('iki');$('#lev .dgs').classList.add('yan');$('#lev').scrollTop=kay;
 $('#lev .agc').onclick=e=>{const q=e.target.closest('.kn_');if(q){Ses.tik();agacAc(q.dataset.k)}}}
function konuBitti(o){const K=KONU[o.k],v=AGAC[o.k].ver;Ses.iyi(4);
 ac2(()=>levha(`<div class="kbl"><span class="pul" style="--r:${v?RENK[v]:'var(--gun)'}">${I(K.ic)}</span></div><h1 class="kad">${K.ad}</h1><p>${K.s}</p>${v?`<div class="yeniO" style="--r:${RENK[v]}">${I(v)} <span><b>${OAD[v]}</b> ${o.raf?'rafta. Neyle birleştiğini sen bul.':'depoda. Raf dolu, yeni modelde seçersin.'}</span></div>`:`<div class="yeniO" style="--r:#ffe9a8">${I(K.ic)} ${K.d}</div>`}`,...(o.k==='self'?[['İzin ver',izin],['Kararı ben veririm']]:[['Devam']])))}
function izin(){if(!izinVer(s))return;Ses.gok();zipla();laf('kaan','Artık durmuyor. Ne okuduğunu yayınlayınca öğreneceğiz.',7)}
/* damıtma ve iki model: yayından hemen sonra birer seçim */
function mirasAc(){if(!s.miras)return;const L=s.miras;levha(`<h2>Hangisi miras kalsın?</h2><p>Yeni model bununla doğar. Buna kimse alışmış sayılmaz.</p><div class="mrs">${L.map(k=>`<button data-k="${k}">${pulIc(k)}<b>${KOMBO[k].ad}</b><span class="ods">${odK(k)}</span></button>`).join('')}</div>`);
 $('#lev .mrs').onclick=e=>{const b=e.target.closest('button');if(!b)return;mirasAl(s,b.dataset.k);Ses.iyi(3);kapat()}}
function secimAc(){if(!s.secim)return;const L=s.secim;levha(`<h2>Yanında hangisi kalsın?</h2><p>Öbürü emekli olur, kullanıcısı dağılır.</p><div class="mrs">${L.map((x,i)=>`<button data-k="${i}"><span class="kf3">${kafa(x.m,'sc'+i,x.m.kisi)}</span><b>${adi(x.m.no)}<small>${x.m.pul.map(pulAd).join(', ')||'Karışık bir tip'}</small></b><em>${I('kisi')} ${kulS(x.kul)}</em></button>`).join('')}</div>`);
 $('#lev .mrs').onclick=e=>{const b=e.target.closest('button');if(!b)return;kalsin(s,+b.dataset.k);Ses.al();kapat()}}
/* raf altı kart alır: fazlası depoda bekler, yeni model başlarken değişir */
function rafAc(ilk){if(levAc&&!ilk||s.taslak.yeni||s.taslak.su)return;gor.raf=1;let L=[...s.raf];
 levha(`<h2>Bu modele ne okutacaksın?</h2><p>Rafa altı kart sığar. Kalanı depoda dinlenir.</p><div class="rfk">${s.acik.map(k=>`<button data-k="${k}" style="--r:${RENK[k]}">${I(k)}<b>${OAD[k]}</b>${s.bayat[k]>=2?'<small>bayatladı</small>':''}</button>`).join('')}</div>`,['Tamam',()=>{rafKur(s,L)}]);
 const y=()=>{document.querySelectorAll('#lev .rfk button').forEach(b=>{b.classList.toggle('sec',L.includes(b.dataset.k));b.setAttribute('aria-pressed',L.includes(b.dataset.k))});const d=$('#lev .dev');d.disabled=L.length!==RAF;d.textContent=L.length===RAF?'Tamam':`${L.length}/${RAF}`};y();
 $('#lev .rfk').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;if(L.includes(k))L=L.filter(x=>x!==k);else if(L.length<RAF)L.push(k);else{b.animate([{transform:'none'},{transform:'translateX(-5px)'},{transform:'translateX(5px)'},{transform:'none'}],200);return}Ses.tik();y()}}
function kapat(){$('#perde').classList.remove('var');levAc=false;if(kuyruk.length)kuyruk.shift()();else sur()}
function sonuc(tur){const L=s.gun.filter(o=>o.tur==='yayin'),en=Math.max(0,...kayit.map(k=>k[1])),rek=def.en&&en>def.en;if(en>(def.en||0)){def.en=en;defYaz()}
 const kz={};for(const o of s.gun){if(o.tur==='yayin')for(const x of o.dok)kz[x.p]=(kz[x.p]||0)+x.kul;else if(o.kalkan)for(const p of o.kalkan)kz[p]=(kz[p]||0)+(o.ham-(o.kayip??o.n))/o.kalkan.length}
 const E=Object.entries(kz).filter(x=>x[0][0]!=='@').sort((a,b)=>b[1]-a[1])[0],P=acikIp().slice(-1)[0];
 levha(`<h1>${tur==='iflas'?'Garaj boşaldı':'Ayaktasın'}</h1><p>${tur==='iflas'?'Baban arabayı geri koydu. "Yeri dar geliyormuş zaten" dedi.':s.oto?'Üç büyük rakip çıktı, sen hâlâ buradasın. Ne yapacağını artık o söylüyor.':'Üç büyük rakip çıktı, sen hâlâ buradasın. Ev sahibi selam söyledi, bir de zam.'}</p>
 <div class="aile">${L.slice(-5).map((o,i)=>`<div>${kafa({kat:o.kat,q:o.q,kafa:o.kafa},'s'+i,o.kisi)}<b>${nf(o.q)}</b></div>`).join('')}</div>
 <div class="ist"><div><b>${kulS(en)}</b><span>en çok kullanıcı${rek?' <span class="rek">Rekor</span>':''}</span></div><div><b>${Math.floor(s.w)}</b><span>hafta</span></div><div><b>${Object.keys(s.ag).length}</b><span>konu</span></div><div><b>${Object.keys(def.bul).length}/${KIDS.length}</b><span>kombo${yeniK?`, ${yeniK} yeni`:''}</span></div></div>
 ${E&&E[1]*KAT>=1?`<div class="dok"><div class="var">${pulIc(E[0])}<b>En çok kazandıran: ${pulAd(E[0])}</b><em class="art">+${kulS(E[1])}</em></div></div>`:''}${P?`<h3>Yarım kaldı</h3><div class="dl">${ipS(P[1])}</div>`:''}`,['Yeniden',()=>{basla();const H=acikIp().reverse().find(([k])=>KOMBO[k].a.every(a=>s.acik.includes(a)));if(H)laf('kaan','Geçen sefer yarım kaldı. '+H[1].m,9)}])}

/* ---- döngü ---- */
function dongu(z){const dt=Math.min(.1,(z-once)/1000||0);once=z;const A=HAFTA*AYAR.dt;
 if(oynar){birik+=dt*hizi;while(birik>=A&&oynar){birik-=A;const k=toplam(s);adim(s);if(!s.olay.some(o=>o.kayip||o.tur==='rezalet'))sonKul=(toplam(s)-k)*4;if(!(Math.round(s.w*4)%4))kayit.push([s.w,toplam(s)]);const L=s.olay;s.olay=[];L.forEach(duyur);if(L.length){ciz();if(!levAc)dersBak()}else yaz()}}
 if(lafZ>0&&!levAc&&(lafZ-=dt)<=0)$('#laf').classList.remove('var');
 Gok.ciz(s,dt,oynar?Math.min(1,birik/A):1,golge);requestAnimationFrame(dongu)}
function basla(t){if(ders)ders=DERS.length;s=yeniOyun(t??Math.floor(Math.random()*1e9));for(const k in def.bul)if(KOMBO[k])s.bilinen[k]=1;golge=null;yeniK=0;kime=-1;gor={};kayit=[];kuyruk=[];birik=0;sonKul=0;lafZ=0;$('#laf').classList.remove('var');$('#raf').replaceChildren();ciz();oynat(false)}
$('#yayinla').onclick=bas;$('#agacB').onclick=()=>{Ses.ac();agacAc()};$('#yanB').onclick=()=>{if(levAc||!yanIs(s))return;Ses.ac();Ses.tik(1);$('#laf').classList.remove('var');lafZ=0;ciz();oynat(true)};
$('#kime').onclick=e=>{const b=e.target.closest('button');if(!b||levAc||mesgul(s))return;kime=+b.dataset.i;Ses.tik();ciz()};$('#dur').onclick=()=>{Ses.ac();if(!levAc)oynat(!oynar)};$('#hiz').onclick=()=>{hizi=hizi===1?2:1;$('#hiz').textContent=hizi+'×'};
const sesC=()=>$('#ses').innerHTML=I(sesli?'ses':'sus');sesC();$('#ses').onclick=()=>{sesli=!sesli;Ses.ac();sesC()};
addEventListener('keydown',e=>{if(e.target.tagName==='BUTTON')return;if(levAc&&e.key==='Enter'){e.preventDefault();$('#lev .dev:not(:disabled)').click()}else if(!levAc&&e.key===' '){e.preventDefault();$('#dur').click()}else if(!levAc&&!hedef&&/^[1-6]$/.test(e.key)){const b=$('#raf').children[e.key-1];if(b)b.click()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!levAc)oynat(false)});
const q0=new URLSearchParams(location.search).get('t');basla(q0?+q0:undefined);
levha(`<div id="acl"><span class="kf2">${kafa({kat:{viki:3,forum:2.5,dizi:2},q:7.5,kafa:10},'ka','forum')}</span><h1>Ağaç ve kombolar</h1><p>Garajda yapay zekâ yapıyorsun. Her hafta tek iş: ya modele okutursun ya ağaca çalışırsın. Paran bitmesin.</p></div>`,['Başla']);
requestAnimationFrame(dongu);
window.__d={K:{mesgul,akiyor,konular},get kime(){return kime},get s(){return s},hiz:v=>hizi=v,get lev(){return levAc},get ders(){return hedef&&hedef.q},get def(){return def}};
}
