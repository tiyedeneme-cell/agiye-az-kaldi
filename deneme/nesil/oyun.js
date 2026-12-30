/* "Nesil" — ekran. Kural burada yok, hepsi motor.js'te. */
{
const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)],nf=(v,n=0)=>v.toLocaleString('tr-TR',{minimumFractionDigits:n,maximumFractionDigits:n});
const pS=v=>{const a=Math.abs(v),e=v<0?'−':'';if(a>=999.5)return e+nf(a/1000,a<1e4?1:0)+' mn $';if(a>=1)return e+nf(a,a<20?1:0)+' bin $';return e+nf(Math.round(a*100)*10)+' $'};
const kS=K=>{const v=K*100;return v>=1e6?nf(v/1e6,1)+' mn':v>=1e4?nf(v/1e3)+' bin':nf(Math.round(v/10)*10)};
const rs=L=>L[Math.floor(Math.random()*L.length)],bekle=ms=>new Promise(r=>setTimeout(r,ms/ivme));
const DO='nesil-ogrendi',RN=x=>RAK[x]?RAK[x].n:'';const {A,YER,RAK,YOL}=N;
const GOK=['#3a6fb8','#3a6fb8','#4b57a8','#7a3f8f','#b4486b','#c45a2c','#26717a','#40307c','#0f1c36'];
let s,hiz=1,ivme=1,durdu=false,acikLev=0,sozSon=-1,bilir={},kuyruk=[],isaret=null,ilkEl=0,soruNo=0;
try{bilir=JSON.parse(localStorage.getItem(DO)||'{}')}catch(e){}
const ogren=k=>{bilir[k]=1;try{localStorage.setItem(DO,JSON.stringify(bilir))}catch(e){}};

/* ---- Kaan: her şeyi bir kez söyler ---- */
function kaan(k,m,el){if(bilir[k]||kuyruk.some(q=>q.k===k))return;kuyruk.push({k,m,el});if(kuyruk.length===1)kaanGos()}
function kaanGos(){const q=kuyruk[0],e=$('#kaan');isaretKoy(null);if(!q||acikLev){e.hidden=true;return}
 e.hidden=false;e.innerHTML=por('kaan')+`<p>${q.m}</p><em>Tamam</em>`;e.style.animation='none';void e.offsetWidth;e.style.animation='';
 /* gösterdiği şeyi örtmesin */
 const h=$(q.el||'#rT'),r=h?h.getBoundingClientRect():null,ap=$('#app').getBoundingClientRect(),ust=r&&r.top-ap.top>ap.height*.55;e.style.top=e.style.bottom='';
 if(ust)e.style.bottom=(ap.bottom-r.top+22)+'px';else if(r)e.style.top=Math.min(ap.height-110,r.bottom-ap.top+ (r.height>90?-20:26))+'px';if(q.el)isaretKoy(q.el);Ses.cal([520,660],.07,.12,.04)}
function kaanKapat(){const q=kuyruk.shift();if(q)ogren(q.k);kaanGos()}
function isaretKoy(q){if(isaret)isaret.classList.remove('isa');isaret=q?$(q):null;if(isaret)isaret.classList.add('isa')}

/* ---- sahne ---- */
function sehirC(){const n=6+s.yer*4;let h='',r=7;for(let i=0;i<n;i++){r=(r*73+41)%997;const w=400/n,b=24+(r%50)+s.yer*22*(i%3?0.5:1);h+=`<rect x="${(i*w+2).toFixed(1)}" y="${160-b}" width="${(w-4).toFixed(1)}" height="${b}" fill="#0f1c36"/>${b>44?[0,1,2,3].map(j=>`<rect x="${(i*w+2+(j%2?.58:.2)*(w-4)).toFixed(1)}" y="${168-b+(j>>1)*14}" width="${((w-4)*.2).toFixed(1)}" height="6" fill="#ffe9a3" opacity="${(i*3+j)%4?.9:0}"/>`).join(''):''}`}$('#sehir').innerHTML=h}
const RKK=['#ff8a4c','#7cc4ff','#9be15d','#ff8fae','#ffd84f','#c79bff','#5fd6cf','#fff'];
let kisiler=[];
function kalabalik(){const T=N.talep(s.f)*1.7,n=Math.round(Math.min(1,s.K/T)*34),kp=$('#kal'),w=kp.clientWidth;
 while(kisiler.length<n){const i=kisiler.length,e=document.createElement('span');e.className='in';const x=((i*61.8+7)%100)/100*(w-34),y=(i*37%5)*6;e.style.cssText=`left:${x}px;bottom:${y-6}px;z-index:${9-y/6|0}`;e.innerHTML=`<svg viewBox="0 0 26 34"><circle cx="13" cy="9" r="7" fill="${['#ffe1c8','#e6aa7c','#9c6540','#f7c9a1'][i%4]}" stroke="#2b2140" stroke-width="2.500"/><path d="M2 34c0-12 4-16 11-16s11 4 11 16" fill="${RKK[i*5%8]}" stroke="#2b2140" stroke-width="2.500"/></svg>`;kp.append(e);if(!AZ)e.animate([{transform:'translateY(36px)'},{transform:'translateY(-9px)'},{transform:'none'}],{duration:340,easing:'ease-out'});kisiler.push(e)}
 while(kisiler.length>n){const e=kisiler.pop();if(AZ){e.remove();continue}e.animate([{transform:'none',opacity:1},{transform:`translate(${w*.8+60}px,-8px) rotate(9deg)`,opacity:1,offset:.9},{transform:`translate(${w+80}px,0)`,opacity:0}],{duration:900+Math.random()*500,easing:'ease-in',delay:Math.random()*250}).onfinish=()=>e.remove()}}
function rakipC(){$('#kos').innerHTML=Object.keys(RAK).map(k=>`<div class="ra ${s.rg[k]>s.m?'on':''} ${s.rg[k]?'':'yok'}" data-r="${k}" aria-label="${RN(k)} ${s.rg[k]}. nesil">${por(k)}<i>${s.rg[k]}</i></div>`).join('')}
function senC(){$('#sen').innerHTML=kafa(s.m,s.q/10,s.q>=8.5?4:s.q>=6.5?3:s.q>=4.5?2:1);$('#sah').style.background=GOK[s.f]}
function duyur(kim,m,ad){const e=$('#duy');e.querySelector('p').innerHTML=`<b>${ad}</b> ${m}`;e.classList.add('var');clearTimeout(e._z);e._z=setTimeout(()=>e.classList.remove('var'),Math.max(3600,m.length*75));const r=$(`.ra[data-r=${kim}]`);if(r&&!AZ)r.animate([{transform:'none'},{transform:'translateY(-7px) rotate(-6deg)'},{transform:'none'},{transform:'translateY(-4px)'},{transform:'none'}],{duration:520});Ses.n(kim==='elron'?300:420,0,.09,.04,'square',kim==='elron'?380:360)}

/* ---- raflar ---- */
const els=new Map();
function boyut(){document.documentElement.style.setProperty('--ks',$('#sah').clientHeight>300?1.4:1);const n=s.mk.length;const kis=innerHeight<=700;document.documentElement.style.setProperty('--mk',(n<=5?(kis?50:innerHeight>800?72:62):n<=9?(kis?44:innerHeight>800?60:52):n<=13?(kis?44:48):44)+'px')}
function raflar(anim){boyut();const eski=new Map();if(anim&&!AZ)for(const [id,e] of els)eski.set(id,e.getBoundingClientRect());
 for(const [id,e] of els)if(!s.mk.some(m=>m.id===id)){e.remove();els.delete(id)}
 for(const m of s.mk){let e=els.get(m.id);if(!e){e=document.createElement('button');e.className='mk';e.dataset.id=m.id;els.set(m.id,e);e._yeni=1}
  if(e._t!==m.t){const y=e._t;e._t=m.t;e.innerHTML=rafC(m.t)+'<span class="db"><i></i></span>';if(y&&!AZ){e.animate([{transform:'rotateY(90deg) scale(1.2)'},{transform:'none'}],{duration:350})}}
  const k=m.is==='h'?'#rH .ts':'#rT .ts';if(!e.parentNode||e.parentNode!==$(k))$(k).append(e);e.setAttribute('aria-label',`${m.t}. nesil makine, ${m.is==='h'?'müşteride':'eğitimde'}`)}
 $$('.yr').forEach(e=>e.remove());for(const k of ['#rH .ts','#rT .ts'])if(!$(k+' .mk')){const e=document.createElement('div');e.className='yr';$(k).append(e)}
 for(const [id,e] of els){const r0=eski.get(id);if(e._yeni){e._yeni=0;if(anim&&!AZ)e.animate([{transform:'translateY(-70px) scale(1.3)',opacity:0},{transform:'translateY(5px) scale(1.08,.9)',opacity:1,offset:.7},{transform:'none'}],{duration:380,easing:'ease-in'})}else if(r0){const r=e.getBoundingClientRect(),dx=r0.x-r.x,dy=r0.y-r.y;if(Math.abs(dx)+Math.abs(dy)>3)e.animate([{transform:`translate(${dx}px,${dy}px)`,zIndex:6},{transform:`translate(${dx*.4}px,${dy*.4-18}px) rotate(-7deg)`,zIndex:6},{transform:'none',zIndex:6}],{duration:260,easing:'cubic-bezier(.3,.9,.4,1.1)'})}}
 dolum()}
/* müşteri soldan başlayarak makineleri doldurur; dolmayan boş durur */
function dolum(){let kl=s.K;const y=n=>n/(N.kap(s)/Math.max(1e-9,N.topla(s,'h')));for(const m of s.mk){const e=els.get(m.id);if(!e)continue;const h=m.is==='h';e.classList.toggle('h',h);e.classList.toggle('t',!h);e.classList.toggle('kur',!!m.b);if(!h||m.b){e.classList.remove('bos');e._d=0;continue}const c=N.guc(s,m)/Math.max(1e-9,N.topla(s,'h'))*N.kap(s),d=Math.max(0,Math.min(1,kl/c));kl-=c;e._d=d;e.classList.toggle('bos',d<.04);e.querySelector('.db i').style.width=(d*100).toFixed(0)+'%'}return kl}
function dokun(id){const m=s.mk.find(x=>x.id===id);if(!m||s.son)return;Ses.ac();N.cevir(s,m);if(!bilir.dokun){ogren('dokun');if(kuyruk[0]&&kuyruk[0].k==='ilk')kaanKapat()}
 raflar(1);yaz();const h=m.is==='h';Ses.n(h?620:330,0,.12,.09,'triangle',h?830:250);Ses.g(0,.05,.12,1800,1.2);const e=els.get(id);setTimeout(()=>{const [x,y]=His.yer(e);His.sac(x,y,h?'#ffcf4a':'#7d8cf0',7,.6)},200)}

/* ---- sayılar ---- */
let gKasa=null;
function yaz(){const g=N.gelir(s),c=N.giderT(s),net=g-c,top=N.kap(s),dis=s.K-top;
 $('#kasa b').textContent=pS(s.kasa);$('#kasa').classList.toggle('ek',s.kasa<c*4&&net<0);$('#net').textContent=(net>=0?'+':'')+pS(net)+'/hf';$('#net').classList.toggle('ek',net<0);
 $('#yer').innerHTML=`${YER[s.yer].n} · ${s.w+1}. hafta`;
 $('#bil').innerHTML=`<b>${AD[s.m]} ${s.m}</b><span class="y">${I('yildiz')}${nf(s.q,1)}</span>${s.tek?`<span class="t">${I('tac')} Yalnız sende var</span>`:s.m<s.f?`<span class="g">${s.f}. nesil çıktı, eskidi</span>`:''}`;
 $('#mus').innerHTML=`${I('kisi')} ${kS(s.K)}`;$('#kap').textContent=dis>s.K*.04&&dis>1?`${kS(dis)} kişi bekliyor`:'';$('#gel').textContent='+'+pS(g)+'/hf';
 const t=N.topla(s,'t');$('#egA').textContent=t>0||s.p>0?'':'Boş';$('#ogr').classList.toggle('cal',t>0&&!durdu);
 const r=N.oran(s),h=N.cikar(s),b=$('#cik');b.disabled=!h;b.querySelector('i').style.transform=`scaleX(${Math.min(1,r/N.enAz(s))})`;b.querySelector('span').textContent=h?`${AD[N.hedefN(s)]} ${N.hedefN(s)}'${EK[N.hedefN(s)]} çıkar`:t>0?'Eğitiliyor':'Eğitim durdu';if(h&&!b._h){b.classList.remove('yeni');void b.offsetWidth;b.classList.add('yeni')}b._h=h;
 sozC(r);dugme();dolum()}
const EK={2:'yi',3:'ü',4:'ü',5:'i',6:'yı',7:'yi',8:'i'};
function sozC(r){const g=N.hedefN(s),d=r<.05?-1:r<.35?0:r<.7?1:r<1.1?2:r<1.6?3:r<2.2?4:5,an=g+'/'+d;if(an===sozSon)return;const ilk=sozSon===-1;sozSon=an;
 $('#ogr').innerHTML=kafa(g,Math.min(1,r/N.enAz(s))*.94,d<=0?0:d===1?0:d===2?1:d===3?2:d===4?3:4);$('#soz small').textContent=SORU[g][0];$('#soz p').textContent=d<0?'…':SORU[g][1][d];
 if(!ilk&&d>=0){if(!AZ)$('#soz p').animate([{transform:'scale(1.06)'},{transform:'none'}],{duration:260});Ses.n(260+d*90,0,.1,.05,'triangle',300+d*110)}}
function dugme(){const f=N.mFiyat(s),a=$('#bAl'),t=$('#bTas'),y=$('#bYat'),yn=YER[s.yer+1],dl=N.dolu(s),al=N.alinir(s);
 const v1=!bilir.al&&s.kasa<f&&s.w<3;a.style.visibility=v1?'hidden':'';a.disabled=!al||s.kasa<f;a.innerHTML=dl?(al?`Makine yenile<small>${pS(f)}</small>`:`Yer dolu<small>${s.mk.length}/${YER[s.yer].yer} makine</small>`):`+1 makine<small>${pS(f)}</small>`;
 const tv=yn&&(dl||s.kasa>yn.p*.6||s.yer>0);t.style.visibility=tv?'':'hidden';if(yn){t.disabled=s.kasa<yn.p;t.innerHTML=`${yn.n}<small>${yn.yer} makinelik yer</small><small>${pS(yn.p)}</small>`}
 y.style.visibility=s.f>=2&&s.yat<A.yatMax?'':'hidden';y.innerHTML=`Yatırım al<small class="art">+${pS(N.yatT(s))}</small><small class="dus">gelir hep −%${Math.round(A.yatP*100)}</small>`}

/* ---- pencereler ---- */
function lev(h){acikLev=1;$('#kaan').hidden=true;isaretKoy(null);$('#lev').innerHTML=h;$('#lev').scrollTop=0;$('#perde').classList.add('var');$('#lev').focus({preventScroll:true});return new Promise(c=>{$('#lev').onclick=e=>{const b=e.target.closest('[data-c]');if(b&&!b.disabled){$('#lev').onclick=null;c(b.dataset.c)}}})}
function levKapa(){$('#perde').classList.remove('var');acikLev=0;yaz();setTimeout(()=>{if(!acikLev)kaanGos()},250)}
const dev=(m='Devam')=>`<div class="dgs"><button class="dev" data-c="1">${m}</button></div>`,yuz=b=>por(b);
function supur(r){if(AZ)return;const e=$('#tara');e.style.setProperty('--r',r);e.animate([{transform:'translateX(-110%)'},{transform:'translateX(110%)'}],{duration:620,easing:'ease-in-out'})}
/* model çıkışı: üç yorumcu tek tek, sonra puan */
async function cikarSahne(){if(acikLev||!N.cikar(s))return;kuyruk=[];Ses.ac();const g0=N.gelir(s),K0=s.K,o=N.yayinla(s);if(!o)return;ilkEl=1;ogren('hazir');
 Ses.kut(.4);His.sars(.55);supur(NR[o.g]);const bd=o.q<5?0:o.q<7?1:o.q<8.6?2:3,Y=[...YORUM[bd]].sort(()=>Math.random()-.5).slice(0,3),mr=Math.min(1.1,10-o.q,o.q-1),d1=(Math.random()*2-1)*mr,d2=(Math.random()*2-1)*mr*.5,P=[o.q+d1,o.q+d2-d1/2,o.q-d2-d1/2].map(v=>Math.max(1,Math.min(10,v)));
 const bit=lev(`<div class="bas"><span class="rb">${kafa(o.g,.96,o.q>=8.5?4:o.q>=6.5?3:o.q>=4.5?2:1)}</span><div><h1>${AD[o.g]} ${o.g}</h1><p>${o.ilk?'Bu nesli ilk sen çıkardın.':RN(s.kim)+' çıkarmıştı, yetiştin.'}</p></div></div>${Y.map((y,i)=>`<div class="yo">${yuz(y[0])}<p>${y[1]}</p><b data-p="${i}"></b></div>`).join('')}<div class="pu"><b></b><p></p></div><div class="dgs" style="visibility:hidden"><button class="dev" data-c="1">Devam</button></div>`);
 let atla=0;bit.then(()=>atla=1);const L=$('#lev');L.addEventListener('pointerdown',()=>ivme=3,{once:true});await bekle(650);
 for(let i=0;i<3;i++){L.querySelectorAll('.yo')[i].classList.add('var');Ses.g(0,.04,.1,2200,1.4);await bekle(420);const b=L.querySelector(`[data-p="${i}"]`);for(let k=1;k<=9;k++){b.textContent=nf(P[i]*k/9,1);if(k%2)Ses.n(300+P[i]*k*9,0,.04,.03,'square');await bekle(34)}Ses.n(330+P[i]*55,0,.2,.09);await bekle(300)}
 await bekle(360);const pu=L.querySelector('.pu');pu.querySelector('b').textContent=nf(o.q,1);pu.querySelector('p').innerHTML=(o.ilk&&s.son!=='agi'?`<span class="art">${I('tac')} Rakipler yetişene kadar müşteri ×${nf(A.tek,1)}</span><br>`:'')+(['Bu para etmez.','İdare eder.','Herkes bundan konuşuyor.','Yılın modeli.'][bd]);pu.classList.add('var');
 const [x,y]=His.yer(pu.querySelector('b'));if(o.q>=7){His.sac(x,y,['#ffcf4a','#ff8a00',NR[o.g]],26,1.5);His.halka(x,y,'#ffcf4a',150);His.konfeti(['#ffcf4a','#ff8fae','#7cc4ff','#9be15d'],o.q>=8.6?110:55);Ses.cal(o.q>=8.6?[392,494,587,784,988]:[392,494,587],.08,.32,.1);His.sars(.5)}else{Ses.cal([330,277,220],.13,.3,.08);His.sars(.25)}
 ivme=1;L.querySelector('.dgs').style.visibility='';await bit;ivme=1;sozSon=-1;senC();rakipC();
 if(s.son)return sonuc();
 await kartSec();levKapa();raflar(1);kalabalik();const [a,b]=His.yer($('#sen'));His.halka(a,b,NR[s.m],140);His.sac(a,b,NR[s.m],16,1.2);
 if(o.ilk)kaan('tek','Bu nesil şimdilik yalnız sende. Müşteri kapıya yığılır, makine ayır. Rakipler yetişince azalır.','#rH .bs');else kaan('ilgi','Yeni model ilk haftalarda çok ilgi görür, sonra söner. Kazan, ama yarını da besle.','#rH .bs')}
async function kartSec(){const L=N.teklif(s);if(!L.length)return;const c=await lev(`<h2>Nasıl bir şirket olalım?</h2><p>Birini seç. Geri dönüşü yok.</p><div class="krt">${L.map(k=>`<button data-c="${k}"><span class="ik">${I(YOL[k].i)}</span><b>${YOL[k].n}</b><span class="ku">${YOL[k].e.map((e,i)=>`<span class="${i?'dus':'art'}">${YET[e[0]]} ${e[1]}</span>`).join('')}</span></button>`).join('')}</div>`);s.yol.push(c);Ses.kut(.25);Ses.cal([392,523],.08,.2,.08);His.sars(.2)}
async function nesilSahne(k,f){kuyruk=[];supur('#e5452f');His.sars(.7);Ses.kut(.5);Ses.cal([392,311,233],.13,.4,.09);rakipC();senC();const son=f>=A.SON;
 const cz=N.fark(s);await lev(`<div class="bas">${por(k)}<div><h2>${RN(k)}, ${f}. nesli çıkardı</h2><p>${rs(SOZLER.cikar[k])}</p></div></div><ul class="sa"><li>${AD[s.m]} ${s.m} artık ${cz>1?'çok eski':'eski'}<b class="dus">müşteri ×${nf(A.pay[cz]??0,A.pay[cz]<.1?2:1)}</b></li>${son?'':`<li>Yolu açtılar, yetişmek kolaylaştı<b class="art">iş −%${Math.round((1-A.kopya*(s.yol.includes('kopyaci')?.5:1))*100)}</b></li>`}</ul>${dev(son?'Nasıl yani?':'Devam')}`);
 if(s.son)return sonuc();sozSon=-1;levKapa();setTimeout(kalabalik,200);if(!bilir.gec)kaan('gec','Her yeni nesil eskisini öldürür. Kimin ne zaman çıkaracağını kimse bilmez, sadece konuşurlar.','#kos')}
async function dipSahne(){Ses.cal([294,247,196],.14,.35,.09);His.sars(.4);const h=N.satHes(s),y=s.yat<A.yatMax;const c=await lev(`<h2>Kasa boş</h2><p>Maaş günü. İki yol var.</p><div class="krt"><button data-c="y" ${y?'':'disabled'}><span class="ik">${por('marc')}</span><b>Yatırımcı al</b><span class="ku"><span class="art">+${pS(N.yatT(s))}</span><span class="dus">Gelirin %${Math.round(A.yatP*100)}'i hep onun</span></span></button><button data-c="s" ${h?'':'disabled'}><span class="ik">${I('raf')}</span><b>Makine sat</b><span class="ku">${h?`<span class="art">+${pS(h.p)}</span><span class="dus">${h.n} makine gider</span>`:'<span>Satacak makine yok</span>'}</span></button></div>`);if(c==='y')N.yatirim(s);else N.sat(s);Ses.para();levKapa();raflar(1)}
function grafik(){const L=s.ist,mx=Math.max(...L,1),mn=Math.min(0,...L),w=340,X=i=>i/(L.length-1||1)*w,Y=v=>86-(Math.sqrt(Math.max(0,v-mn))/Math.sqrt(mx-mn))*76;return `<svg class="gr" viewBox="0 0 340 92" preserveAspectRatio="none" role="img" aria-label="Kasanın seyri">${s.gec.map(g=>`<path d="M${X(g.w).toFixed(1)} 0V92" stroke="${g.ilk?'#0c7a52':'#1c233844'}" stroke-width="2" vector-effect="non-scaling-stroke"/>`).join('')}<polyline points="${L.map((v,i)=>X(i).toFixed(1)+','+Y(v).toFixed(1)).join(' ')}" fill="none" stroke="#1d3557" stroke-width="3" vector-effect="non-scaling-stroke"/></svg>`}
async function sonuc(){const k=s.son;if(k==='agi'){His.konfeti(['#ffcf4a','#ff8fae','#7cc4ff','#9be15d','#fff'],200);Ses.cal([392,494,587,784,988,1175],.1,.5,.1)}else Ses.cal([294,247,196,147],.18,.5,.09);
 const B={agi:['AGI\'yi sen yaptın','Uyandı, etrafına baktı ve "çay var mı" dedi.'],gec:[`AGI'yi ${RN(s.kim)} yaptı`,'Seni de işe almak istiyorlar. Stajyer olarak.'],iflas:['Battın','Makineleri taşırken biri hâlâ cevap veriyordu.']}[k];
 await lev(`<div class="bas">${k==='gec'?por(s.kim):`<span class="rb">${kafa(k==='agi'?8:s.m,k==='agi'?1:.3,k==='agi'?4:0)}</span>`}<div><h1>${B[0]}</h1><p>${B[1]}</p></div></div>${s.ist.length>2?grafik():''}<ul class="sa"><li>Süre<b>${s.w} hafta</b></li><li>İlk senin çıkardığın nesil<b>${s.ilk}</b></li><li>En iyi puan<b>${nf(Math.max(6,...s.gec.map(g=>g.q)),1)}</b></li><li>Kasa<b>${pS(s.kasa)}</b></li></ul>${s.yol.length?`<div class="yol">${s.yol.map(y=>`<span>${I(YOL[y].i)}${YOL[y].n}</span>`).join('')}</div>`:''}${dev('Baştan')}`);basla()}

/* ---- zaman ---- */
let kala=0,son=0;const HF=1150;
function tik(t){const dt=Math.min(80,t-son);son=t;if(!durdu&&!acikLev&&!kuyruk.length&&!s.son&&!document.hidden){kala+=dt*hiz;if(kala>=HF){kala=0;gec()}}requestAnimationFrame(tik)}
function gec(){const O=N.hafta(s);
 for(const m of s.mk){const e=els.get(m.id);if(e&&m.is==='h'&&!m.b&&e._d>.1&&Math.random()<Math.min(1,6/s.mk.length)){const [x,y]=His.yer(e);His.sac(x,y-10,'#ffcf4a',1+Math.round(e._d*2),.55,-Math.PI/2,1)}}
 yaz();kalabalik();if(O.some(e=>e.e!=='hazir'&&e.e!=='soz'))raflar();
 for(const e of O){
  if(e.e==='soz'){if(e.kim==='cem')duyur(e.o,SOZLER.cem[{ultman:0,elron:1,deepsink:2}[e.o]],'İçeriden biri');else duyur(e.kim,e.kim==='elron'?rs(SOZLER.elron):rs(e.d?SOZLER.ultman1:SOZLER.ultman0),e.kim==='elron'?'Elron':'Ultman')}
  if(e.e==='yetisti'){rakipC();duyur(e.kim,rs(SOZLER.yetis[e.kim]),RN(e.kim));Ses.cal([440,349],.1,.22,.07);kaan('yetisti','Artık tek değilsin, fazladan müşteri gitti. Sıradaki nesli düşünme vakti.','#rT .bs')}
  if(e.e==='hazir'){Ses.cal([523,659,784],.08,.22,.07);kaan('hazir','Çıkarabilirsin. Beklersen cevapları düzelir, puanı artar. Ama başkası önce çıkarabilir.','#cik')}
  if(e.e==='nesil')return nesilSahne(e.kim,e.f);if(e.e==='dip')return dipSahne();if(e.e==='son')return sonuc()}
 if(s.w===3)kaan('al','Paran birikti. Yeni makine daha çok müşteri ya da daha hızlı eğitim demek.','#bAl');
 if(!bilir.bos&&s.w>5&&s.mk.some(m=>m.is==='h'&&!m.b&&els.get(m.id)._d<.04))kaan('bos','Şu makinenin müşterisi kalmadı, boşuna elektrik yakıyor. Eğitime ver.',`.mk.bos`);
 else if(!bilir.bek&&bilir.hazir&&s.K>N.kap(s)*1.25&&s.K>30)kaan('bek','Müşteri var, bakacak makine yok. Bekleyen gider.','#kap')}

/* ---- düğmeler ---- */
document.addEventListener('pointerdown',()=>Ses.ac());
$('#ic').addEventListener('click',e=>{const m=e.target.closest('.mk');if(m&&!acikLev)dokun(+m.dataset.id)});
$('#kaan').onclick=kaanKapat;$('#cik').onclick=()=>{isaretKoy(null);cikarSahne()};
$('#bAl').onclick=()=>{const r=N.al(s,'t');if(!r)return;ogren('al');if(kuyruk[0]&&kuyruk[0].k==='al')kaanKapat();raflar(1);yaz();Ses.kut(.28);Ses.para(.12);His.sars(.16);const e=els.get(r.m.id);setTimeout(()=>{const [x,y]=His.yer(e);His.sac(x,y+16,'#cfc6b0',9,.6)},260)};
$('#bTas').onclick=()=>{if(!N.tasin(s))return;supur('#ffcf4a');sehirC();yaz();His.sars(.45);Ses.kut(.4);Ses.cal([330,392,494,659],.09,.3,.08);kaan('tas','Burada daha çok makine sığar. Kirası da daha çok.','#bAl')};
$('#bYat').onclick=()=>{const p=N.yatirim(s);if(!p)return;yaz();Ses.para();Ses.para(.16,3);His.sars(.2);const [x,y]=His.yer($('#kasa'));His.sac(x,y,'#ffcf4a',18,1)};
const dgC=()=>{$('#dur').innerHTML=I(durdu?'oyna':'dur');$('#dur').classList.toggle('on',durdu);$('#dur').setAttribute('aria-label',durdu?'Oynat':'Duraklat');$('#hiz').innerHTML=I('hizli');$('#hiz').classList.toggle('on',hiz>1);$('#ses').innerHTML=I(sesli?'ses':'sus');document.body.classList.toggle('dur',durdu)};
$('#dur').onclick=()=>{durdu=!durdu;dgC();yaz()};$('#hiz').onclick=()=>{hiz=hiz>1?1:2.5;dgC()};$('#ses').onclick=()=>{sesli=!sesli;try{localStorage.setItem('nesil-ses',sesli?1:0)}catch(e){}dgC()};
addEventListener('keydown',e=>{if(e.code==='Space'&&e.target===document.body){e.preventDefault();$('#dur').click()}});
addEventListener('resize',()=>{boyut();if(!acikLev)kaanGos()});

function basla(){const t=+new URLSearchParams(location.search).get('t');N.tohum(t||null);if(!t)N.tohumla(null);s=N.yeni();for(const e of els.values())e.remove();els.clear();kisiler.forEach(e=>e.remove());kisiler=[];kuyruk=[];sozSon=-1;durdu=false;kala=0;$('#duy').classList.remove('var');
 levKapa();dgC();sehirC();senC();rakipC();raflar();yaz();kalabalik();
 if(!bilir.ilk){kaan('ilk','Üsttekiler bugünün parasını kazanır, alttaki yarının modelini eğitir. Makineye dokun, yer değiştirsin.','#rH .mk');kaanGos()}}
His.kur();basla();requestAnimationFrame(t=>{son=t;tik(t)});
window.__d={get s(){return s},hiz:h=>{hiz=h},get lev(){return acikLev},kaan:()=>kuyruk.length};
}
