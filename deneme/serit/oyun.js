/* "Şerit" — ekran. Kural burada yok, hepsi motor.js'te. */
{
const $=q=>document.querySelector(q),nf=(v,n=0)=>v.toLocaleString('tr-TR',{minimumFractionDigits:n,maximumFractionDigits:n});
const pS=v=>{const a=Math.abs(v),e=v<0?'−':'';if(a>=1000)return e+nf(a/1000,a<1e4?1:0)+' mn $';if(a>=1)return e+nf(a,a<20?1:0)+' bin $';const d=a*1000;return e+(d>=20?nf(Math.round(d/10)*10):nf(d,d<10?1:0))+' $'};
const aS=v=>v>=1e6?nf(v/1e6,1)+' mn':v>=1e4?nf(v/1e3,v<1e5?1:0)+' bin':nf(Math.round(v));
const rs=L=>L[Math.floor(Math.random()*L.length)];
let s,hizi=1,ivme=1,mesgul=false,sec2=[],mus=null,secili=null,gor={},no0=0,rekor=0,izli=null;const DK='serit-1';try{rekor=+localStorage.getItem(DK)||0}catch(e){}
const bekle=ms=>new Promise(r=>setTimeout(r,ms/hizi/ivme));
let ac;const Ses={ac(){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch(e){}},
 n(f,b,d,g=.07,tip='triangle',f2){if(!ac)return;const t=ac.currentTime+b,o=ac.createOscillator(),v=ac.createGain();o.type=tip;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);v.gain.setValueAtTime(.0001,t);v.gain.linearRampToValueAtTime(g,t+.01);v.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(v);v.connect(ac.destination);o.start(t);o.stop(t+d+.05)}};
const GAM=[0,2,4,7,9,12,14,16,19,21,24,26,28],nota=i=>262*Math.pow(2,GAM[Math.min(12,i)]/12);

/* ---- simgeler ---- */
const bn=(k,t='')=>`<i class="bn" style="--r:${k==='?'?'#d9d5ca':RENK[k]}">${t}</i>`,ok='<u>→</u>';
const por=k=>k==='usta'?`<span class="por ust">${s.usta?kafaC(s.usta.renk||{[s.usta.k]:1},1,s.usta.k,'u'+(++no0)):''}</span>`:k==='korsan'?`<span class="por">${I('kopya')}</span>`:`<span class="por">${toonSVG(TOONS[{ozan:'mert',avukat:'gen2'}[k]||k])}</span>`;
const AD2={ozan:'Kuzen Ozan',defne:'Defne',elif:'Elif',zeynep:'Zeynep',bora:'Bora',hans:'Hans',lin:'Lin',usta:'Eski modelin',kaan:'Kaan Hoca',hala:'Babaannen',korsan:'Arşiv',avukat:'Avukat'};
const KURAL={ozan:n=>bn('f')+bn('f')+bn('f')+ok+'+'+bn('k').repeat(n),defne:n=>bn('k')+ok+bn('?','×'+(2+n)),elif:n=>bn('v')+ok+'5'+bn('v','+'+n),zeynep:n=>bn('d')+bn('?')+ok+bn('d','×'+(1+n)),bora:n=>`<i class="bn uc3"></i><i class="bn uc3"></i>`+`<i class="bn uc3">×${1+n}</i>`,hans:n=>'8.'+ok+bn('?','×'+(2+2*n)),lin:n=>(7-n)+'.'+ok+bn('?')+bn('?'),usta:n=>'8.'+ok+'+'+bn(s.usta?s.usta.k:'?',s.usta?Math.max(2,Math.round(Math.cbrt(s.usta.q)*.25*n)):'')};
const SOZ={ozan:'Üç turuncuda bir mor ekler',defne:'Mordan sonra geleni katlar',elif:'Her mavi, sıradaki mavileri büyütür',zeynep:'Pembeden sonra geleni pembe yapar, katlar',bora:'Üst üste üç aynı renkte üçüncüyü katlar',hans:'Her sekizinciyi katlar',lin:'Arada bir boncuğu bir daha okutur',usta:'Araya kendi renginden katar'};
const kac=(k)=>(s.ekip[k]||0)+(s.T&&s.T.ek[k]||0);

function kafaC(renk,dol,yz,id){const T=Object.values(renk).reduce((a,b)=>a+b,0)||1;let y=46,h='';for(const k in renk){const b=renk[k]/T*dol*38;y-=b;h+=`<rect x="14" y="${y.toFixed(1)}" width="52" height="${(b+.6).toFixed(1)}" fill="${RENK[k]}"/>`}
 return `<svg viewBox="4 0 72 102" aria-hidden="true"><defs><clipPath id="${id}"><path d="M17 47V27Q17 8 40 8t23 19v20Z"/></clipPath></defs><path d="M17 47V27Q17 8 40 8t23 19v20Z" fill="#dff1fb"/><g clip-path="url(#${id})">${h}</g><path d="M17 47V27Q17 8 40 8t23 19v20Z" fill="none" stroke="#2b2140" stroke-width="3"/><path d="M24 31q0-10 8-14" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><rect x="12" y="46" width="56" height="35" rx="11" fill="#eef1f7" stroke="#2b2140" stroke-width="3"/><path d="M8 58v10m64-10v10" stroke="#2b2140" stroke-width="4" stroke-linecap="round"/><path d="M26 82h28l5 18H21Z" fill="${RENK[yz]||'#cfd6e4'}" stroke="#2b2140" stroke-width="3" stroke-linejoin="round"/><g fill="none" stroke="#2b2140" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${YUZ[yz?AN[yz]:'bos']}</g></svg>`}
const YER=['Garaj','Kadıköy','Maslak','Kampüs'],yerNo=()=>s.sunucu<2?0:s.sunucu<4?1:s.sunucu<6?2:3;
function sehirC(){const n=4+s.sunucu*2;let h='',r=7;for(let i=0;i<n;i++){r=(r*73+41)%997;const w=400/n,b=30+(r%60)+(i%3===1?s.sunucu*7:0);h+=`<rect x="${(i*w+2).toFixed(1)}" y="${160-b}" width="${(w-4).toFixed(1)}" height="${b}" fill="#0f1c36"/>`}$('#sehir').innerHTML=h}
function ust(){$('#hKasa b').textContent=pS(s.kasa);$('#hKasa span').textContent='−'+pS(gider(s))+'/model';$('#hKasa').classList.toggle('eksi',s.kasa<gider(s));$('#hItb').hidden=!s.no;$('#hItb b').textContent=s.itb;$('#hf').textContent=s.no+1+'. model';$('#yer').textContent=YER[yerNo()];$('#sah').className='y'+yerNo()}
let sonLid=null;
function karin(T,anim){const t=T?RENKLER.reduce((a,k)=>a+T.renk[k],0):0,l=t?lider(T):null;$('#kafa').innerHTML=kafaC(T?T.renk:{},T?Math.min(1,.12+T.akil/(T.akil+30*Math.pow(1.7,s.no))):0,l,'kc');
 $('#akl small').textContent=adi(s.no+1);$('#akl b').textContent=aS(T?T.akil:0);
 const m=T?s.mus[T.m]:mus!=null?s.mus[mus]:null;$('#hedef').innerHTML=m&&T?bn(m.k)+` <b>${aS(T.renk[m.k])}</b> <span>${pS(odeme(s))}</span>`:'';
 $('#huy').textContent=l?KAD[l]:'';$('#huy').style.background=l?RENK[l]:'transparent';if(anim&&l&&sonLid&&l!==sonLid){$('#huy').animate([{transform:'scale(1.5)'},{transform:'none'}],260);Ses.n(520,0,.12,.06,'square',760)}sonLid=l}
function kalanC(T,once){const e=$('#kal');if(!T||!T.kalan.length){e.innerHTML='';return}const N={};T.kalan.forEach(b=>N[b.k]=(N[b.k]||0)+b.v);const O={};if(once)once.kalan.forEach(b=>O[b.k]=(O[b.k]||0)+b.v);const top=Object.values(N).reduce((a,b)=>a+b,0);
 e.innerHTML=[...RENKLER,'s'].filter(k=>N[k]||O[k]).map(k=>{const f=once?(N[k]||0)-(O[k]||0):0;return `<span style="--r:${RENK[k]};flex:${Math.max(N[k]||0,top*.09)} 1 0">${aS(N[k]||0)}${f?`<em class="${f>0?'art':'dus'}">${f>0?'+':'−'}${aS(Math.abs(f))}</em>`:''}</span>`}).join('')}
/* şerit: yalnız görünen boncuklar DOM'da, id ile takip edilir */
let nid=1,els=new Map();const ARA=40;
function seritC(L,dogus){const kap=$('#serit'),g=kap.clientWidth,mx=Math.ceil(g/ARA)+1,var_=new Set();
 L.slice(0,mx).forEach((b,i)=>{if(!b.id||var_.has(b.id))b.id='b'+nid++;var_.add(b.id);let e=els.get(b.id);const x=8+i*ARA;if(!e){e=document.createElement('i');e.className='bon';const d=dogus&&b.ek?dogus:[x+(dogus===undefined?60:0),0];e.style.transform=`translate(${d[0]}px,${d[1]}px) scale(${b.ek?.3:1})`;kap.append(e);els.set(b.id,e);void e.offsetWidth}
  e.style.setProperty('--r',RENK[b.k]);if(e.textContent!==String(Math.round(b.v))){e.textContent=Math.round(b.v);if(e.dataset.v){e.classList.remove('buyu');void e.offsetWidth;e.classList.add('buyu')}}e.dataset.v=1;e.classList.toggle('uzun',b.v>=100);e.style.transform=`translate(${x}px,0)`});
 for(const [id,e] of els)if(!var_.has(id)&&!e.dataset.git){e.remove();els.delete(id)}
 $('#kacT').textContent=L.length?L.length:''}
function ekipC(){const K=Object.keys(s.ekip);$('#ekip').innerHTML=K.map(k=>`<button class="ki" data-k="${k}">${por(k)}<span class="ku">${KURAL[k](kac(k))}</span></button>`).join('');$('#ekip').classList.toggle('cok',K.length>4);document.querySelectorAll('.ki').forEach(b=>b.onclick=()=>laf(b.dataset.k,SOZ[b.dataset.k]+'.'))}
let lafT;function laf(k,m,sure=5200){$('#laf').innerHTML=por(k)+'<p></p>';$('#laf p').textContent=m;$('#laf').classList.add('var');clearTimeout(lafT);lafT=setTimeout(()=>$('#laf').classList.remove('var'),sure)}
function sars(){const a=$('#app');a.classList.remove('sars');void a.offsetWidth;a.classList.add('sars');if(navigator.vibrate)try{navigator.vibrate(60)}catch(e){}}
function ucur(m,q,c){const a=$('#app').getBoundingClientRect(),el=typeof q==='string'?$(q):q;if(!el)return;const r=el.getBoundingClientRect(),e=document.createElement('div');e.className='uc '+c;e.textContent=m;e.style.left=r.x-a.x+r.width/2+'px';e.style.top=r.y-a.y-14+'px';$('#app').append(e);e.animate([{opacity:0,transform:'translate(-50%,8px) scale(.7)'},{opacity:1,transform:'translate(-50%,0) scale(1.15)',offset:.25},{opacity:1,transform:'translate(-50%,-4px)',offset:.7},{opacity:0,transform:'translate(-50%,-20px)'}],850/Math.min(2,hizi)).onfinish=()=>e.remove()}
const levha=(h,d='Devam')=>new Promise(r=>{$('#lev').innerHTML=h+(d?`<div class="dgs"><button class="dev">${d}</button></div>`:'');$('#lev').scrollTop=0;$('#perde').classList.add('var');const kap=v=>{Ses.ac();$('#perde').classList.remove('var');r(v)};if(d)$('#lev .dev').onclick=()=>kap();document.querySelectorAll('#lev [data-s]').forEach(b=>b.onclick=()=>kap(b.dataset.s))});
const ders=(k,m)=>{if(gor[k])return;gor[k]=1;laf('kaan',m,9000)};

/* ---- olaylar ---- */
const OL2={bayram:{h:'Bayram geldi',p:'Annen herkesi köye topluyor. Demo da o hafta.',a:['Köye git',()=>`${por('ozan')}<span>${bn('s')} tarif defteri</span>`],b:['Kal, çalış',()=>`${por('defne')}<span>+3 bin $</span>`]},
 torrent:{h:'Kaan Hoca link attı',p:'"40 bin kitap. Kimse fark etmez."',a:['İndir',()=>`${bn('k','2')}${ok}${bn('k','3')}<span>hepsi korsan</span>`],b:['Sil',()=>`${por('elif')}<span>"Dürüst yer arıyordum."</span>`]},
 sat:{h:'Eski modeline alıcı çıktı',p:'SohbetGPT istiyor. "Söküp içine bakacağız" dediler.',a:['Sat',()=>`<span>+${pS(Math.round(s.modeller.at(-1).q*birim(s)*AYAR.satK+6))}</span>`],b:['Kalsın, işe yarasın',()=>{const m=s.modeller.reduce((x,y)=>y.q>x.q?y:x);return `<span class="por ust">${kafaC(m.renk,1,m.k,'ols')}</span><span>yenisini o da okutur</span>`}]}};
async function olayBak(){const o=olay(s);if(!o)return;const d=OL2[o.id],y=await levha(`<h2>${d.h}</h2><p>${d.p}</p><div class="iki">${['a','b'].map(k=>`<button data-s="${k}"><b>${d[k][0]}</b><div class="so">${d[k][1]()}</div></button>`).join('')}</div>`,null);
 olaySec(s,o,y);if(s.usta&&!s.usta.renk){const m=s.modeller.reduce((x,z)=>z.q>x.q?z:x);s.usta.renk=m.renk}Ses.n(392,0,.12);Ses.n(587,.1,.2);
 const c={bayrama:['ozan','Köyde canım sıkılıyordu. Ben de geleyim mi?'],bayramb:['defne','Ben de gitmemiştim. Ne yapıyoruz?'],torrenta:['kaan','İndi. Kimseye söyleme. Ben söyledim ama sen söyleme.'],torrentb:['elif','CV bıraktım. Korsan yoksa gelirim.'],satb:['usta','Ona her şeyi öğreteceğim. Yanlışlarımı da.'],sata:['kaan','Giderken el salladı. Eli yoktu ama hissettim.']}[o.id+y];ciz();if(c)laf(c[0],c[1])}

/* ---- hazırlık ---- */
function ciz(){ust();sehirC();ekipC();karin(s.T);kalanC(s.T);if(!s.T)seritC([])}
function hazirlik(){$('#panel').className='haz';const M=s.mus.map((m,i)=>`<button class="mu${mus===i?' sec':''}" data-m="${i}" style="--r:${RENK[m.k]}"><b>${MAD[m.k][m.ad]}</b><span>${bn(m.k)}<em>${pS(birim(s)*kat(s)*m.c)}</em></span></button>`).join(''),V=RENKLER.map(k=>{const i=sec2.indexOf(k);return `<button class="ve${i>=0?' sec':''}" data-v="${k}" style="--r:${RENK[k]}"><span class="ic">${I(AN[k])}</span><b>${OAD[k].split(' ')[0]}</b><span>${bn(k,deger(s,k))}${k==='f'?bn(k,1):''}</span>${i>=0?`<u>${i+1}</u>`:''}</button>`}).join('');
 const al=alabilir();$('#panel').innerHTML=`<h3>Kim için?</h3><div class="ms">${M}</div><h3>Ne okusun?</h3><div class="vs">${V}</div><div class="alt"><button id="sirket" class="${al?'isik':''}">Şirket<small>${boy(s)} boncuk</small></button><button id="egit" ${mus!=null&&sec2.length===2?'':'disabled'}>Eğit</button></div>`;
 document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{Ses.ac();Ses.n(440,0,.07);mus=+b.dataset.m;hazirlik();ders('veri','İki şey okut. Birincisi daha çok yer kaplar.')});
 document.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{Ses.ac();Ses.n(494,0,.07);const k=b.dataset.v,i=sec2.indexOf(k);if(i>=0)sec2.splice(i,1);else{if(sec2.length>1)sec2.pop();sec2.push(k)}hazirlik()});
 $('#sirket').onclick=sirket;$('#egit').onclick=egit}
const alabilir=()=>s.no>0&&(s.kasa-sunF(s)>gider(s)||s.aday.some(k=>!dolu(s)&&s.kasa-alF(s,k)>gider(s)));

/* ---- şirket ---- */
function sirket(){Ses.ac();const kur=()=>{const K=Object.keys(s.ekip),n=K.filter(k=>k!=='usta').length,b2=boy(s)+AYAR.boyB,c2={...s,sunucu:s.sunucu+1};
 $('#lev .lis').innerHTML=`<div class="sat"><span class="por">${I('beyin')}</span><div><b>Sunucu</b><p>Şerit ${boy(s)} ${ok} ${b2}${koltuk(c2)>koltuk(s)?` · masa ${koltuk(s)} ${ok} ${koltuk(c2)}`:''}</p></div><button data-a="sun" ${s.kasa<sunF(s)?'disabled':''}>${pS(sunF(s))}</button></div>`+
 K.map(k=>{const mx=s.ekip[k]>=EKIP[k].mx;return `<div class="sat">${por(k)}<div><b>${AD2[k]}</b><p class="ku">${KURAL[k](s.ekip[k])}${mx?'':`</p><p class="ku"><u class="sv">zamla</u>${KURAL[k](s.ekip[k]+1)}`}</p>${dolu(s)&&k!=='usta'&&s.aday.length?`<button class="cik" data-a="cik" data-k="${k}">Yolla</button>`:''}</div><button data-a="zam" data-k="${k}" ${mx||s.kasa<zamF(s,k)?'disabled':''}>${mx?'En üst':pS(zamF(s,k))}</button></div>`}).join('')+
 (s.aday.length?`<h3>İş arayanlar <span>masa ${n}/${koltuk(s)}</span></h3>`:'')+s.aday.map(k=>`<div class="sat">${por(k)}<div><b>${AD2[k]}</b><p class="ku">${KURAL[k](1)}</p><p>${SOZ[k]}</p></div><button data-a="al" data-k="${k}" ${dolu(s)||s.kasa<alF(s,k)?'disabled':''}>${dolu(s)?'Masa yok':pS(alF(s,k))}</button></div>`).join('');$('#lev h2 span').textContent=pS(s.kasa);
 document.querySelectorAll('#lev [data-a]').forEach(b=>b.onclick=()=>{const a=b.dataset.a,k=b.dataset.k;let v=1;if(a==='sun')v=sunucuAl(s);if(a==='zam')v=zam(s,k);if(a==='al')v=iseAl(s,k);if(a==='cik')cikar(s,k);if(v){Ses.n(523,0,.1);Ses.n(784,.08,.2);kur();ciz()}})};
 levha('<h2>Şirket · <span></span></h2><div class="lis"></div>','Kapat').then(()=>{ciz();hazirlik()});kur()}

/* ---- eğitim ---- */
let zincir=0;
async function egit(){if(mesgul)return;mesgul=true;Ses.ac();basla(s,sec2[0],sec2[1],mus);sonLid=null;ivme=1;zincir=0;$('#laf').classList.remove('var');ciz();seritC(s.T.kalan);akisP();await bekle(700);await akis()}
function akisP(){const m=s.mus[s.T.m];$('#panel').className='aki';$('#panel').innerHTML=`<div class="is" style="--r:${RENK[m.k]}"><b>${MAD[m.k][m.ad]}</b><span>${bn(m.k)} başına ${pS(birim(s)*kat(s)*m.c)}</span></div><div id="kat"></div><button id="hizli">Hızlan</button>`;$('#hizli').onclick=()=>{ivme=ivme>1?1:3.2;$('#hizli').classList.toggle('acik',ivme>1)};$('#hizli').classList.toggle('acik',ivme>1);katC()}
/* kim ne kadar akıl getirdi */
function katC(){const e=$('#kat'),T=s.T;if(!e||!T)return;const L=Object.keys(s.ekip).map(k=>[k,T.katki[k]||0]).sort((a,b)=>b[1]-a[1]),mx=Math.max(1,L.length?L[0][1]:1),ad=L.map(x=>x[0]).join();
 if(e.dataset.k!==ad){e.dataset.k=ad;e.innerHTML=L.map(([k])=>`<div data-kt="${k}"><span>${k==='usta'?'Eskisi':AD2[k].split(' ').pop()}</span><i></i><b></b></div>`).join('')}
 for(const [k,v] of L){const r=e.querySelector(`[data-kt="${k}"]`);r.querySelector('i').style.width=Math.max(2,v/mx*56)+'%';r.querySelector('b').textContent=v?'+'+aS(v):''}}
const kiEl=k=>$(`.ki[data-k="${k}"]`);
function zipla(k,t){const e=kiEl(k);if(!e)return;e.querySelector('.por').animate([{transform:'none'},{transform:'translateY(-16px) rotate(-7deg) scale(1.12)',offset:.35},{transform:'none'}],{duration:300,easing:'cubic-bezier(.3,.8,.4,1)'});e.classList.add('yan');setTimeout(()=>e.classList.remove('yan'),260);ucur(t,e,'zip');Ses.n(nota(zincir),0,.16,.09);zincir++}
async function akis(){const T=s.T;while(T.kalan.length){const top=T.n+T.kalan.length,d=Math.max(40,Math.min(330,7200/top+38))*Math.max(.55,1-T.n/top*.4),v0=Math.round(T.kalan[0].v),e=els.get(T.kalan[0].id),{b,z}=ye(s),once=z.filter(x=>x[1][0]==='×'),sonra=z.filter(x=>x[1][0]!=='×');
  if(!z.length)zincir=Math.max(0,zincir-1);
  if(once.length&&e){for(const x of once){zipla(x[0],x[1])}e.style.setProperty('--r',RENK[b.k]);e.textContent=aS(b.v);e.classList.add('carp');e.classList.toggle('uzun',b.v>=100);if(b.v>=v0*12)sars();await bekle(Math.min(300,d*1.1+60*once.length))}
  if(e){e.dataset.git=1;e.classList.add('git');const x=e;els.delete(b.id);setTimeout(()=>x.remove(),190)}
  if(!once.length)Ses.n({f:196,v:247,d:294,k:220,s:392}[b.k],0,.05,.035);
  karin(T,1);if(z.length||b.kim)katC();const kb=$('#akl b');if(b.v>=T.akil*.06)kb.animate([{transform:`scale(${1.12+Math.min(.4,b.v/T.akil)})`},{transform:'none'}],220);
  $('#kafa').animate([{transform:'none'},{transform:'scale(1.05,.95)'},{transform:'none'}],Math.min(200,d));
  if(sonra.length){let yer=[60,70];for(const x of sonra){zipla(x[0],x[1]);const k=kiEl(x[0]);if(k){const a=k.getBoundingClientRect(),q=$('#serit').getBoundingClientRect();yer=[a.x-q.x+a.width/2-17,a.y-q.y]}}seritC(T.kalan,yer);kalanC(T);await bekle(d+90)}
  else{seritC(T.kalan);kalanC(T);await bekle(d)}
  if(durakMi(T))await durak()}
 await bekle(500);await yayin()}

/* ---- durak ---- */
const guC=()=>guc(s);
const TS={bedava:T=>['Bunları çöpe atmışlar, aldım.',`+${cok(T)} ${bn(T.bed,deger(s,T.bed)+1+guC())}`],fikile:()=>['Herkes üçer kere okusun.',bn('f')+ok+bn('f')+bn('f')+bn('f')],pembe:T=>['Yeni sezon çıkmış!',`+${cok(T)} ${bn('d',2+guC())}`],mavi:T=>['Eksik ciltleri buldum.',`+${cok(T)} ${bn('v',2+guC())}`],arsiv:T=>['Arşivin devamı burada.',`+${cok(T)} ${bn('k',deger(s,'k')+1+guC())}`],benzet:T=>['Bana benzesin.',`ilk ${cok(T)+3} ${ok} ${bn(s.usta.k,'+'+(2+guC()))}`],
 temiz:T=>['Bulaşanları atalım.',RENKLER.filter(k=>k!==T.a&&k!==T.b).map(k=>`<s>${bn(k)}</s>`).join('')+' '+bn('?','+1')],fsil:()=>['Küfürlüleri sildim.',`<s>${bn('f')}</s> ${bn('k','+'+(2+guC()))}`],maviye:()=>['Hepsini düzgünce yazdım.',bn('f')+bn('d')+ok+bn('v')],pembeye:()=>['Biraz duygu katalım.',bn('f')+bn('v')+ok+bn('d')],tekrenk:T=>['Aynı olsun, marka olur.',`ilk ${cok(T)+3} ${ok} ${bn(T.kalan[0].k==='s'?lider(T):T.kalan[0].k)}`],
 on:()=>['Baştakileri iyi okusun.',`ilk 5 ${bn('?','×3')}`],son:()=>['Finali güçlü yapalım.',`son 4 ${bn('?','×4')}`],diz:()=>['Renk renk dizdim.',RENKLER.slice(0,3).map(k=>bn(k)+bn(k)).join('')],yari:()=>['Yarısını kaybettim. Kalanı sağlam.',`<s>yarısı</s> ${bn('?','×3')}`],dgaz:()=>['Kahve içtim. Bugün başkayım.',bn('k')+ok+bn('?','×'+(5+kac('defne')))],hgaz:()=>['Fanı söktüm, daha hızlı.','8.'+ok+bn('?','×'+(6+2*kac('hans')))],uzat:T=>['Sunucu biraz daha kaldırır.',`+${cok(T)+2} ${bn(T.a)}${bn(T.b)}`],ucle:()=>['Şu dördü güzelmiş.',`ilk 4 ${ok} ${bn('?')}${bn('?')}${bn('?')}`],defter:()=>['Defterimi yolladım. Okusun da adam olsun.',`+4 ${bn('s',deger(s,'s'))}`],
 davasil:()=>['Kitaplar silinsin.',`<s>${bn('k')}</s>`],davaode:()=>['Ya da ödeyin.','−'+pS(davaF(s))]};
function durak(){return new Promise(r=>{const T=s.T,C=teklif(s),dv=C[0]==='davasil';ivme=1;zincir=0;Ses.n(330,0,.1);Ses.n(440,.1,.18);let q=null;$('#panel').className='dur';if(dv){sars();laf('avukat','Müvekkilim kitaplarını sizin robotun ağzından duymuş.',9000)}
 $('#panel').innerHTML=`<div class="ts" style="--n:${C.length}">${C.map(k=>{const [m,h]=TS[k](T);return `<button class="te" data-t="${k}">${por(TEK[k].kim)}<b>${AD2[TEK[k].kim]}</b><span class="ku">${h}</span><p>${m}</p></button>`}).join('')}</div><button id="olsun" disabled>${dv?'Seç':'Birini seç'}</button>`;
 document.querySelectorAll('.te').forEach(b=>b.onclick=()=>{if(q===b.dataset.t)return;q=b.dataset.t;Ses.n(587,0,.08);document.querySelectorAll('.te').forEach(x=>x.classList.toggle('sec',x===b));const c=dene(s,q);seritC(c.T.kalan,null);kalanC(c.T,T);$('#olsun').disabled=false;$('#olsun').textContent='Olsun'});
 $('#olsun').onclick=()=>{Ses.ac();TEK[q].y(s,T);Ses.n(523,0,.1);Ses.n(784,.09,.22);ust();ekipC();seritC(T.kalan,null);kalanC(T);akisP();$('#laf').classList.remove('var');setTimeout(r,280/hizi)};
 ders('durak','Dokun, şeride ne olacağını gör. Beğenirsen "Olsun" de.')})}

/* ---- yayın ---- */
const ELES=['Tekno Dede','Komşu Nermin','Kod Kemal','Bakkal'];
async function yayin(){const T=s.T,m=s.mus[T.m],l=lider(T),ad=adi(s.no+1),on=s.modeller.at(-1),pk=pay(T,m.k),Y=[...YORUM[AN[l]]].sort(()=>Math.random()-.5),kafa=kafaC(T.renk,1,l,'yk'),mt=T.renk[m.k],o=yayinla(s),p2=o.puan;if(s.usta&&s.iz.usta)s.usta.renk=T.renk;if(s.modeller.at(-1).q>rekor){rekor=s.modeller.at(-1).q;try{localStorage.setItem(DK,rekor)}catch(e){}}
 const L=[Y[0],p2<4?rs(YORUM.kotu):Y[1],pk>.65?rs(['Tam bizim aradığımız tip.','Personeli çıkardık, bunu masaya koyduk.']):pk>.35?'Yarısı bizlik, yarısı başka âlem.':'Biz bunu istememiştik ama konuşuyor.'];
 const pr=levha(`<div class="bas"><span class="por ust">${kafa}</span><h2>${ad}<small style="background:${RENK[l]}">${KAD[l]}</small></h2></div>${L.map((t,i)=>`<div class="yr"><p>${t}<br><small>${i===2?MAD[m.k][m.ad]:ELES[(s.no+i)%4]}</small></p><b></b></div>`).join('')}<div class="pu"><b class="${p2>=7?'art':p2<4?'dus':''}">${nf(p2,1)}</b><p>${on?aS(on.q)+' '+ok+' ':''}<strong>${I('beyin')} ${aS(s.modeller.at(-1).q)}</strong></p></div><div class="he"><div><span>${bn(m.k)} ${aS(mt)}</span><b class="art">+${pS(o.p)}</b></div><div><span>Kira, maaş</span><b class="dus">−${pS(o.g)}</b></div><div><span>İtibar</span><b class="${o.d<0?'dus':'art'}">${o.d<0?'−':'+'}${Math.abs(o.d)}</b></div></div>`,'Devam');
 const bb=$('#lev .dev');bb.style.visibility='hidden';for(const [i,e] of [...document.querySelectorAll('#lev .yr')].entries()){await bekle(i?650:450);e.classList.add('var');const n=Math.max(1,Math.min(10,Math.round(i===2?(p2+pk*10)/2:p2+[.6,-.7][i])));await bekle(380);const q=e.querySelector('b');q.textContent=n;q.className=n>=7?'art':n<4?'dus':'';Ses.n(330+n*50,0,.14)}
 await bekle(700);$('#lev .pu').classList.add('var');if(p2>=7)[523,659,784,1047].forEach((f,i)=>Ses.n(f,i*.09,.3));else if(p2<4){Ses.n(330,0,.3);Ses.n(247,.2,.5)}else Ses.n(523,0,.3);await bekle(500);$('#lev .he').classList.add('var');$('#lev').scrollTop=9999;Ses.n(784,0,.08);Ses.n(988,.07,.2);bb.style.visibility='';await pr;
 if(s.bitti)return bitir();if(s.kasa<0)await levha('<h2>Kasa ekside</h2><p>Bir model daha böyle giderse kilit değişir.</p>');
 mus=null;mesgul=false;ciz();await olayBak();hazirlik();if(!olaydan&&alabilir())ders('sir','Para var. Şirket\'e bak, şerit orada uzar.');else if(s.no===1)ders('itb','Bütün akıl itibara gider. İtibarın varsa müşteri çok verir.');olaydan=false}
let olaydan=false;
async function bitir(){const iz=[s.iz.koy?'Köye gittin':'Bayramda çalıştın',s.iz.o_torrent&&(s.iz.korsan?'korsan kitabı indirdin':'korsan kitabı sildin'),s.iz.o_sat&&(s.iz.o_sat==='a'?'eski modelini sattın':'eski modelini tuttun')].filter(Boolean).join(', ');Ses.n(220,0,.7);
 await levha(`<h1>Kilit değişti</h1><p>${iz}.</p><div class="alb">${s.modeller.map((m,i)=>`<div>${kafaC(m.renk,1,m.k,'al'+i)}<b>${aS(m.q)}</b></div>`).join('')}</div><div class="ist"><div><b>${s.no}</b><span>model</span></div><div><b>${aS(Math.max(...s.modeller.map(m=>m.q)))}</b><span>en akıllısı</span></div><div><b>${aS(rekor)}</b><span>rekorun</span></div></div>`,'Yeniden, bu sefer başka');yeni((Date.now()%1e6)|0)}
async function yeni(t){s=yeniOyun(t);mus=null;sec2=[];mesgul=false;izli=null;els.forEach(e=>e.remove());els.clear();$('#panel').innerHTML='';ciz();await olayBak();hazirlik();ders('bas','Müşterini seç. Her biri tek rengin parasını verir.')}
yeni(+new URLSearchParams(location.search).get('t')||(Date.now()%1e6)|0);
window.__d={get s(){return s},get mesgul(){return mesgul},hiz:h=>hizi=h};
}
