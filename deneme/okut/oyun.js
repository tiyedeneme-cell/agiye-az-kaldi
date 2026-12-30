/* "Ne okutalım?" denemesi — ekran. Kural burada yok, hepsi motor.js'te. */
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
 viki:'<path d="M12 6c-2-1.500-5-2-8-1.500v13c3-.5 6 0 8 1.500 2-1.500 5-2 8-1.500v-13C17 4 14 4.500 12 6Zm0 0v13"/>',forum:'<path d="M3 5h13v9H9l-4 3.500V14H3Zm16 4h2v8h-2v3l-3.500-3H11"/>',dizi:'<rect x="3" y="6" width="18" height="12" rx="2.500"/><path d="M6.500 14.500h5m2 0h4M8 3l4 3 4-3"/>',kitap:'<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3Zm0 13a3 3 0 0 1 3-3h11"/><path d="M9.500 8h5"/>',rakip:'<path d="M3 8c3-2 15-2 18 0 0 5-2 8-5 8-2 0-3-2-4-2s-2 2-4 2c-3 0-5-3-5-8Z"/><path d="M7.500 11h2m5 0h2"/>',elle:'<path d="m5 19 1-4L16 5l3 3L9 18Zm9-12 3 3"/>'};
const I=k=>`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${S[k]}</svg>`;
const nf=(v,n=1)=>v.toLocaleString('tr-TR',{minimumFractionDigits:n,maximumFractionDigits:n});
const kulS=v=>Math.round(v*KAT).toLocaleString('tr-TR'),paraS=v=>Math.abs(v)<1?(v<0?'−':'')+Math.round(Math.abs(v)*100)*10+' $':nf(v).replace('-','−')+' bin $',paraI=v=>(v<0?'−':'+')+paraS(Math.abs(v));
const sec=L=>L[Math.floor(Math.random()*L.length)];
let s,oynar=false,hizi=1,birik=0,golge=null,gor={},once=0,lafZ=0,kayit=[],kuyruk=[],sesli=true,sonKul=0;
/* Kaan'ın defteri: bulunan kombolar ve ipuçları oyunlar arasında kalır */
const DK='okut-defter-1';let def={bul:{},ip:{}};try{const d=JSON.parse(localStorage.getItem(DK));if(d&&d.bul&&d.ip)def=d}catch(e){}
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
 for(const [t,f,kap] of dug){const b=document.createElement('button');b.className='dev';b.innerHTML=t;b.disabled=!!kap;b.onclick=()=>{Ses.ac();$('#perde').classList.remove('var');levAc=false;if(f)f();if(kuyruk.length)kuyruk.shift()();else sur()};$('#lev .dgs').append(b)}
 $('#lev').focus({preventScroll:true})}
const ac2=f=>levAc?kuyruk.push(f):f();
const sur=()=>{ciz();oynat(!!s.taslak.su);dersBak()}; // okuyacak bir şey yoksa zaman seni bekler
function oynat(v){oynar=v&&!s.bitti&&!!s.taslak.su;$('#dur').innerHTML=I(oynar||!s.taslak.su?'dur':'oyna');$('#dur').disabled=!s.taslak.su;$('#dur').classList.toggle('bekliyor',!oynar&&!!s.taslak.su&&!levAc)}

/* ---- modelin kafası: cam kavanoz, okuduklarının rengiyle katman katman dolar ---- */
const YUZ={
 viki:'<path d="M24 60h9m14 0h9" stroke-width="3.500"/><path d="M34 71h12"/><path d="m40 82-5 6 5 10 5-10Z" fill="#3b6ea8"/>',
 forum:'<path d="M20 55h40v4q-2 8-10 8t-10-7q-2 7-10 7t-10-8Z" fill="#2b2140"/><path d="M33 73q8 3 14-3"/>',
 dizi:'<circle cx="29" cy="60" r="4.500" fill="#2b2140"/><circle cx="51" cy="60" r="4.500" fill="#2b2140"/><path d="m22 53 9-3m27 3-9-3M35 74q5-4 10 0"/><path d="M54 66q5 7 0 9-5-2 0-9Z" fill="#7cc8ff" stroke-width="1.800"/>',
 kitap:'<circle cx="29" cy="60" r="7" fill="#fff"/><circle cx="51" cy="60" r="7" fill="#fff"/><path d="M36 60h8"/><circle cx="29" cy="60" r="2" fill="#2b2140"/><circle cx="51" cy="60" r="2" fill="#2b2140"/><path d="M29 72q5-4 11 0 6-4 11 0-5 5-11 2-6 3-11-2Z" fill="#2b2140"/>',
 rakip:'<path d="M20 55q20-6 40 0-1 11-10 11-6 0-10-6-4 6-10 6-9 0-10-11Z" fill="#2b2140"/><circle cx="30" cy="59" r="2" fill="#fff" stroke="none"/><circle cx="50" cy="59" r="2" fill="#fff" stroke="none"/><path d="M35 74h10"/>',
 yok:'<circle cx="29" cy="60" r="3.500" fill="#2b2140"/><circle cx="51" cy="60" r="3.500" fill="#2b2140"/><path d="M33 71q7 5 14 0"/>',
 bos:'<path d="M25 60h8m14 0h8"/><path d="M36 72h8"/>'};
function kafa(m,q,kis){let y=46,h='';const top=Object.values(m.kat).reduce((a,b)=>a+b,0)||1,su=m.su,can=su?Math.max(0,m.q-su.q0):0,dol=m.q/m.kafa*38;
 const L=Object.entries(m.kat).map(([k,v])=>[k,v]);if(su)L.push([su.k,can]);const t2=L.reduce((a,b)=>a+b[1],0)||1;
 for(const [k,v] of L){const b=v/t2*dol;y-=b;h+=`<rect x="14" y="${y.toFixed(1)}" width="52" height="${(b+.6).toFixed(1)}" fill="${RENK[k]}"/>`}
 return `<svg viewBox="4 0 72 102" aria-hidden="true"><defs><clipPath id="${q}"><path d="M17 47V27Q17 8 40 8t23 19v20Z"/></clipPath></defs><path d="M17 47V27Q17 8 40 8t23 19v20Z" fill="#dff1fb"/><g clip-path="url(#${q})">${h}</g><path d="M17 47V27Q17 8 40 8t23 19v20Z" fill="none" stroke="#2b2140" stroke-width="3"/><path d="M24 31q0-10 8-14" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round"/><rect x="12" y="46" width="56" height="35" rx="11" fill="#eef1f7" stroke="#2b2140" stroke-width="3"/><path d="M8 58v10m64-10v10" stroke="#2b2140" stroke-width="4" stroke-linecap="round"/><path d="M26 82h28l5 18H21Z" fill="${RENK[kis]||'#cfd6e4'}" stroke="#2b2140" stroke-width="3" stroke-linejoin="round"/><g fill="none" stroke="#2b2140" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round">${YUZ[kis||(m.q>.2?'yok':'bos')]}</g></svg>`}

/* ---- raf ---- */
const izS={forum:'kaba',kitap:'dava',rakip:'kopya'};
function ciz(){const R=$('#raf'),t=s.taslak;
 for(const k of IDS){let e=R.querySelector(`[data-k=${k}]`);const var_=s.acik.includes(k);if(!e){if(!var_)continue;e=document.createElement('button');e.dataset.k=k;e.className='ok';e.style.setProperty('--r',RENK[k]);e.onclick=()=>sec2(k);R.append(e);if(s.w>0)e.classList.add('yeni')}
  const O=OKU[k],su=t.su&&t.su.k===k,n=t.oku[k]||0,bos=kazanc(s,k)<.12,az=O.para&&s.kasa<O.para,kom=!t.su&&komboBul([...t.sira,k]),kb=kom&&s.bilinen[kom];
  e.disabled=!!t.su||bos||!!az||!!s.bitti;e.classList.toggle('su',!!su);e.classList.toggle('bos',bos&&!su);
  e.innerHTML=`<u></u><span class="ic">${I(k)}</span><b>${OAD[k]}</b>${kb?`<small class="kom${KOMBO[kom].kotu?' kt':''}">${KOMBO[kom].ad}${turler(KOMBO[kom]).map(x=>I(x)).join('')}</small>`:`<small>${O.hf} hf${O.para?` · −${paraS(O.para)}`:''}</small>`}<em>${s.son[k]!=null?'+'+nf(s.son[k]):'?'}</em><span class="iz">${izS[k]?I(izS[k]):k==='elle'?`<s>${I('kaba')}</s>`:''}</span>`;}
 R.classList.toggle('bekle',!t.su&&!levAc);yaz()}
function sec2(k){if(levAc||!okut(s,k))return;Ses.ac();Ses.tik(1);const O=OKU[k];if(O.para)ucur('−'+paraS(O.para),'#hKasa','dus');$('#laf').classList.remove('var');lafZ=0;ciz();oynat(true)}
function yaz(){const g=gelir(s),t=s.taslak,k=kisilik(t);
 $('#hKasa b').textContent=paraS(s.kasa);$('#hKasa span').textContent=s.eksi?Math.max(1,Math.ceil(AYAR.sus-s.eksi))+' hf kaldı':paraI(g.net)+'/hf';$('#hKasa').classList.toggle('eksi',s.kasa<0||g.net<0&&s.kasa/-g.net<4);
 $('#hKul').hidden=!s.canli;if(s.canli){$('#hKul b').innerHTML=I('kisi')+' '+kulS(s.kul);$('#hKul span').textContent=(sonKul<0?'−':'+')+kulS(Math.abs(sonKul))+'/hf'}
 $('#kafa').innerHTML=kafa(t,'kf',k);$('#yay .no').innerHTML=pulSerit(t)||adi(s.surum+1);$('#defter').hidden=!!hedef||!Object.keys(def.bul).length&&!Object.keys(def.ip).length;$('#defter i').textContent=okunmadi||'';$('#defter i').hidden=!okunmadi;
 const iz=['kaba','dava','kopya'].filter(z=>t.iz[z]>.4).map(z=>`<b class="z">${I(z)}${z==='kopya'?'':' '+Math.round(t.iz[z])}</b>`).join('');
 $('#yay .olc').innerHTML=`<b>${I('beyin')} ${nf(Math.max(0,t.q))}</b>${iz}`;$('#yayinla').disabled=!t.yeni||!!s.bitti;
 const e=t.su&&$(`#raf [data-k=${t.su.k}] u`);if(e)e.style.width=t.su.x/t.su.hf*100+'%'}
function ucur(m,q,sinif){const a=$('#app').getBoundingClientRect(),r=$(q).getBoundingClientRect(),e=document.createElement('div');e.className='uc '+sinif;e.textContent=m;e.style.left=Math.max(6,r.x-a.x+8)+'px';e.style.top=(q==='#kafa'?r.y-a.y-26:r.bottom-a.y+2)+'px';$('#app').append(e);const n=e.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none',offset:.15},{opacity:1,offset:.7},{opacity:0,transform:'translateY(-30px)'}],1500);n.onfinish=()=>e.remove()}
function sars(){const a=$('#app');a.classList.remove('sars');void a.offsetWidth;a.classList.add('sars');if(navigator.vibrate)try{navigator.vibrate(60)}catch(e){}}

/* ---- ilk tur: parmak bir yeri gösterir, bir cümle söylenir. Her adım bir kez. ---- */
let ders=0,hedef=null;
const DERS=[
 {ne:()=>s.w===0,q:'#raf',m:'Kafası bomboş. Bir şey okut, ona dönüşsün.'},
 {ne:()=>s.taslak.yeni===1&&!s.taslak.su,q:'#raf',m:'Kafasına doldu. Yer var, bir tane daha okut.'},
 {ne:()=>s.taslak.yeni===2&&!s.taslak.su,q:'#yayinla',m:'Şimdilik yeter. Yayınla, bakalım insanlar ne diyecek.'},
 {ne:()=>s.surum===1&&!s.taslak.su,q:'#raf',m:'Kira işliyor, dünya da ilerliyor. Yenisine ne okutalım?'}];
function dersBak(){if(hedef||levAc||ders>=DERS.length||s.bitti)return;const d=DERS[ders];if(!d.ne())return;hedef=d;ders++;$("#defter").hidden=true;const ipm=ders===2&&lafZ>0&&$('#laf p').textContent;laf('kaan',ipm?ipm+' Bir şey daha okut.':d.m,1e9);
 const e=$(d.q),a=$('#app').getBoundingClientRect(),k=(e.querySelector('.ok:not(:disabled)')||e).getBoundingClientRect(),p=$('#parmak');$('#app').classList.add('ders');e.classList.add('hedef');p.removeAttribute('hidden');p.style.left=k.x-a.x+k.width*.5+'px';p.style.top=Math.min(a.height-64,k.y-a.y+k.height*.5)+'px'}
document.addEventListener('click',e=>{if(!hedef||!e.target.closest(hedef.q+' button,'+hedef.q+'#yayinla'))return;hedef=null;lafZ=0;$('#laf').classList.remove('var');$('#app').classList.remove('ders');document.querySelectorAll('.hedef').forEach(x=>x.classList.remove('hedef'));$('#parmak').setAttribute('hidden','')},true);

/* ---- motorun duyurduklarını göster ---- */
const den=(...a)=>`<div class="den">${a.map(q=>`<span>${q}</span>`).join('')}</div>`;
function duyur(o){const ad=s.canli?adi(s.canli.no):'';
 if(o.tur==='okudu'){Ses.al();ucur('+'+nf(o.g+o.sic),'#kafa','art');
  if(o.kom){def.bul[o.kom]=1;if(def.ip[o.kom]&&okunmadi)okunmadi--;delete def.ip[o.kom];defYaz();if(o.yeni){yeniK++;ac2(()=>komboAc(o))}else if(o.ilk){KOMBO[o.kom].kotu?Ses.kotu():Ses.iyi(4);zipla();const n=tekrar(s,o.kom);laf('kaan',KOMBO[o.kom].ad+(n?', ama insanlar alıştı. ':'. ')+odT(o.kom,n),4.5)}}
  else if(o.ip&&gor.ipw!==s.surum){gor.ipw=s.surum;if(!def.ip[o.ip.k]){okunmadi++;def.ip[o.ip.k]={v:o.ip.var_,m:o.ip.m};defYaz()}laf('kaan',o.ip.m,9)}
  oynat(false)}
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
 if(o.sic>.05)L.push(`<div class="odul"><div class="buy">${I('beyin')} ${nf(s.taslak.q-o.sic)} <s>→</s> <b>${nf(s.taslak.q)}</b></div></div>`);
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
function bas(){if(!s.taslak.yeni||s.bitti||levAc)return;Ses.ac();
 const eski=golge,ks=s.canli?s.canli.q:0,o=yayinla(s);s.olay=[];sonKul=0;golge={cizgi:o.cizgi,q:o.q,ad:adi(o.no)};const kis=o.kisi||'yok',ilk=o.no===1;
 const h=ilk?'İlk kullanıcıların geldi':{bomba:'Bunu herkes konuşuyor',iyi:'Beğendiler',eh:'Omuz silktiler',kotu:'Hayal kırıklığı'}[o.sonuc],d=o.kul-o.once;
 const y=[sec(YORUM[kis]),sec(o.sonuc==='kotu'?YORUM.kotu:o.sonuc==='eh'&&!ilk?YORUM.eh:YORUM[kis])];if(y[0]===y[1])y.pop();
 const mx=Math.max(o.q,o.cita)*1.08,cub=(a,v,c)=>`<span>${a}</span><i><u style="background:${c}" data-w="${v/mx*100}"></u></i><b>${nf(v)}</b>`;kayit.push([s.w,o.once],[s.w,o.kul]);
 const yeniler=[ilk&&'kitap',o.no===2&&'elle'].filter(Boolean),isr=v=>(v<0?'−':'+')+kulS(Math.abs(v)),rek=d>0&&o.no>2&&def.rek&&d>def.rek;if(d>(def.rek||0)){def.rek=d;defYaz()}
 const sat=o.dok.map(x=>{const a=Math.abs(x.kul*KAT)>=1?`<em class="${x.kul<0?'dus':'art'}">${isr(x.kul)}</em>`:'',b=Math.abs(x.para)>=.005?`<em class="${x.para<0?'dus':'par'}">${paraI(x.para)}/hf</em>`:'';
  return[x.kul,`<div>${pulIc(x.p)}<b>${pulAd(x.p)}${x.n?'<small>alıştılar</small>':''}</b>${a+b||(x.q>.05?`<em class="art">${I('beyin')} +${nf(x.q)}</em>`:'')||`<span class="ods">${odK(x.p,x.n)}</span>`}</div>`]});
 levha(`<div class="ust2"><div class="kf2">${kafa(s.canli,'k2',o.kisi)}</div><div><h2>${h}</h2><div class="net">${I('kisi')} <b class="top">+0</b>${rek?'<span class="rek" hidden>Rekor</span>':''}</div></div></div>
 <div class="dok"><div><span class="tk ak">${I('beyin')}</span><b>Akıl ${nf(o.q)}${o.ilgi&&d>0?'<small>herkes bakıyor ×2,2</small>':''}</b><em class="${o.akil<0?'dus':'art'}">${isr(o.akil)}</em></div>${sat.map(x=>x[1]).join('')}</div>
 ${ilk?'':`<div class="kar">${cub('Seninki',o.q,'var(--gun)')}${cub('Beklenen',o.cita,'#8aa3bf')}</div>`}<ul class="yor"></ul>
 ${yeniler.map(k=>`<div class="yeniO" style="--r:${RENK[k]}">${I(k)} ${k==='kitap'?'Biri bir disk bıraktı. İçinde bütün kitaplar var. Sorma.':'Kuzen Ozan cevapları elle düzeltebilir. Kebabı senden.'}</div>`).join('')}`,['Yenisine başla']);
 for(const m of y){const l=document.createElement('li');l.textContent=m;$('#lev .yor').append(l)}
 requestAnimationFrame(()=>requestAnimationFrame(()=>document.querySelectorAll('#lev .kar u').forEach(u=>u.style.width=u.dataset.w+'%')));
 o.sonuc==='kotu'?Ses.kotu():Ses.iyi(1);ciz();dokum([o.akil,...sat.map(x=>x[0])],isr,()=>{const e=$('#lev .rek');if(e){e.hidden=false;Ses.iyi(5)}else if(d>0&&o.sonuc!=='eh')Ses.iyi(3)})}
function dokum(L,isr,son){const R=[...document.querySelectorAll('#lev .dok>div')],T=$('#lev .top'),az=matchMedia('(prefers-reduced-motion:reduce)').matches;let i=0,a=0,z=0,bit=0;
 const yazT=v=>{T.textContent=isr(v);T.className='top '+(v<0?'dus':'art')},kapa=()=>{if(bit)return;bit=1;clearTimeout(z);R.forEach(e=>e.classList.add('var'));yazT(L.reduce((x,y)=>x+y,0));son()};
 const adimla=()=>{if(bit||!T.isConnected||!levAc)return;if(i>=R.length)return kapa();const b=a,v=L[i];R[i].classList.add('var');Ses.n(392*Math.pow(1.122,i*2),0,.16,.09);a+=v;const t0=performance.now(),say=t=>{if(bit||!T.isConnected)return;const k=Math.min(1,(t-t0)/320);yazT(b+v*(1-(1-k)**3));if(k<1)requestAnimationFrame(say)};requestAnimationFrame(say);
  T.animate([{transform:'none'},{transform:`scale(${1.12+.05*Math.min(4,i)})`},{transform:'none'}],260);i++;z=setTimeout(adimla,i<2?620:520)};
 if(az)return kapa();$('#lev').addEventListener('pointerdown',e=>{if(!e.target.closest('.dev'))kapa()},{once:true});z=setTimeout(adimla,380)}
function sonuc(tur){const L=s.gun.filter(o=>o.tur==='yayin'),en=Math.max(0,...kayit.map(k=>k[1])),rek=def.en&&en>def.en;if(en>(def.en||0)){def.en=en;defYaz()}
 const kz={};for(const o of s.gun){if(o.tur==='yayin')for(const x of o.dok)kz[x.p]=(kz[x.p]||0)+x.kul;else if(o.kalkan)for(const p of o.kalkan)kz[p]=(kz[p]||0)+(o.ham-(o.kayip??o.n))/o.kalkan.length}
 const E=Object.entries(kz).filter(x=>x[0][0]!=='@').sort((a,b)=>b[1]-a[1])[0],P=acikIp().slice(-1)[0];
 levha(`<h1>${tur==='iflas'?'Garaj boşaldı':'Ayaktasın'}</h1><p>${tur==='iflas'?'Baban arabayı geri koydu. "Yeri dar geliyormuş zaten" dedi.':'Üç büyük rakip çıktı, sen hâlâ buradasın. Ev sahibi selam söyledi, bir de zam.'}</p>
 <div class="aile">${L.slice(-5).map((o,i)=>`<div>${kafa({kat:o.kat,q:o.q,kafa:o.kafa},'s'+i,o.kisi)}<b>${nf(o.q)}</b></div>`).join('')}</div>
 <div class="ist"><div><b>${kulS(en)}</b><span>en çok kullanıcı${rek?' <span class="rek">Rekor</span>':''}</span></div><div><b>${Math.floor(s.w)}</b><span>hafta</span></div><div><b>${Object.keys(def.bul).length}/${KIDS.length}</b><span>kombo${yeniK?`, ${yeniK} yeni`:''}</span></div></div>
 ${E&&E[1]*KAT>=1?`<div class="dok"><div class="var">${pulIc(E[0])}<b>En çok kazandıran: ${pulAd(E[0])}</b><em class="art">+${kulS(E[1])}</em></div></div>`:''}${P?`<h3>Yarım kaldı</h3><div class="dl">${ipS(P[1])}</div>`:''}`,['Yeniden',()=>{basla();const H=acikIp().reverse().find(([k])=>KOMBO[k].a.every(a=>s.acik.includes(a)));if(H)laf('kaan','Geçen sefer yarım kaldı. '+H[1].m,9)}])}

/* ---- döngü ---- */
function dongu(z){const dt=Math.min(.1,(z-once)/1000||0);once=z;const A=HAFTA*AYAR.dt;
 if(oynar){birik+=dt*hizi;while(birik>=A&&oynar){birik-=A;const k=s.kul;adim(s);if(!s.olay.some(o=>o.kayip||o.tur==='rezalet'))sonKul=(s.kul-k)*4;if(!(Math.round(s.w*4)%4))kayit.push([s.w,s.kul]);const L=s.olay;s.olay=[];L.forEach(duyur);if(L.length){ciz();if(!levAc)dersBak()}else yaz()}}
 if(lafZ>0&&!levAc&&(lafZ-=dt)<=0)$('#laf').classList.remove('var');
 Gok.ciz(s,dt,oynar?Math.min(1,birik/A):1,golge);requestAnimationFrame(dongu)}
function basla(t){if(ders)ders=DERS.length;s=yeniOyun(t??Math.floor(Math.random()*1e9));for(const k in def.bul)if(KOMBO[k])s.bilinen[k]=1;golge=null;yeniK=0;gor={};kayit=[];kuyruk=[];birik=0;sonKul=0;lafZ=0;$('#laf').classList.remove('var');$('#raf').replaceChildren();ciz();oynat(false)}
$('#yayinla').onclick=bas;$('#dur').onclick=()=>{Ses.ac();if(!levAc)oynat(!oynar)};$('#hiz').onclick=()=>{hizi=hizi===1?2:1;$('#hiz').textContent=hizi+'×'};
const sesC=()=>$('#ses').innerHTML=I(sesli?'ses':'sus');sesC();$('#ses').onclick=()=>{sesli=!sesli;Ses.ac();sesC()};
addEventListener('keydown',e=>{if(e.target.tagName==='BUTTON')return;if(levAc&&e.key==='Enter'){e.preventDefault();$('#lev .dev:not(:disabled)').click()}else if(!levAc&&e.key===' '){e.preventDefault();$('#dur').click()}else if(!levAc&&!hedef&&/^[1-6]$/.test(e.key)){const b=$('#raf').children[e.key-1];if(b)b.click()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!levAc)oynat(false)});
const q0=new URLSearchParams(location.search).get('t');basla(q0?+q0:undefined);
levha(`<div id="acl"><span class="kf2">${kafa({kat:{viki:3,forum:2.5,dizi:2},q:7.5,kafa:10},'ka','forum')}</span><h1>Ne okursa o olur</h1><p>Garajda yapay zekâ yapıyorsun. Ne okutacağını sen seç, yayınla, insanlar kullansın. Paran bitmesin.</p></div>`,['Başla']);
requestAnimationFrame(dongu);
window.__d={get s(){return s},hiz:v=>hizi=v,get lev(){return levAc},get ders(){return hedef&&hedef.q},get def(){return def}};
}
