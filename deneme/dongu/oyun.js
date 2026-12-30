/* "Bir hafta daha" — ekran. Kural burada yok, hepsi motor.js'te. */
{
const $=q=>document.querySelector(q),nf=(v,n=1)=>v.toLocaleString('tr-TR',{minimumFractionDigits:n,maximumFractionDigits:n});
const aS=v=>nf(v,v<20?1:0),kS=v=>Math.round(v*10).toLocaleString('tr-TR'),pS=v=>{const a=Math.abs(v);return(v<0?'−':'')+(a<1?Math.round(a*100)*10+' $':nf(a,a<20?1:0)+' bin $')},pI=v=>(v<0?'':'+')+pS(v);
const sec=L=>L[Math.floor(Math.random()*L.length)],bekle=ms=>new Promise(r=>setTimeout(r,ms/hizi)),kb=x=>`<span class="kom${KOMBO[x].kotu?' kt':''}">${KOMBO[x].ad}</span>`;
let s,hizi=1,mesgul=false,sesli=true,son=null,yuz=null,gor={},rekor=0;const DK='dongu-1';let bul={};try{const d=JSON.parse(localStorage.getItem(DK));bul=d&&d.bul||{};rekor=d&&d.rekor||0}catch(e){}
const yazK=()=>{try{localStorage.setItem(DK,JSON.stringify({bul,rekor}))}catch(e){}};
let ac;const Ses={ac(){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch(e){}},
 n(f,b,d,g=.08,tip='triangle',f2){if(!ac||!sesli)return;const t=ac.currentTime+b,o=ac.createOscillator(),v=ac.createGain();o.type=tip;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);v.gain.setValueAtTime(.0001,t);v.gain.linearRampToValueAtTime(g,t+.012);v.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(v);v.connect(ac.destination);o.start(t);o.stop(t+d+.05)}};

/* ---- çizim ---- */
const PIP={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
const zarC=(n,k)=>{const z=$('#zar');z.innerHTML=Array.from({length:9},(_,i)=>`<i class="${PIP[n].includes(i)?'v':''}"></i>`).join('');z.classList.toggle('kir',n<=k)};
const yuzC=(k,vur)=>{$('#yuz').innerHTML=[1,2,3,4,5,6].map(i=>`<i class="${i<=k?'r':''}${i===vur?' vur':''}">${i}</i>`).join('')};
function kafaC(t,yz){const kat={};let T=0;t.sira.forEach(k=>{const v=Math.max(1,OKU[k].q);kat[k]=(kat[k]||0)+v;T+=v});let y=46,h='';const dol=Math.min(1,t.q/(Math.max(s.dunya*1.7,s.canli?s.canli.q*1.5:0)))*38;
 for(const k in kat){const b=kat[k]/T*dol;y-=b;h+=`<rect x="14" y="${y.toFixed(1)}" width="52" height="${(b+.6).toFixed(1)}" fill="${RENK[k]}"/>`}
 const en=Object.entries(kat).sort((a,b)=>b[1]-a[1])[0],kis=en&&en[0]!=='elle'&&en[1]/T>=.42?en[0]:null;
 return `<svg viewBox="4 0 72 102" aria-hidden="true"><defs><clipPath id="kc"><path d="M17 47V27Q17 8 40 8t23 19v20Z"/></clipPath></defs><path d="M17 47V27Q17 8 40 8t23 19v20Z" fill="#dff1fb"/><g clip-path="url(#kc)">${h}</g><path d="M17 47V27Q17 8 40 8t23 19v20Z" fill="none" stroke="#2b2140" stroke-width="3"/><path d="M24 31q0-10 8-14" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round"/><rect x="12" y="46" width="56" height="35" rx="11" fill="${yz==='deli'?'#ff9a86':'#eef1f7'}" stroke="#2b2140" stroke-width="3"/><path d="M8 58v10m64-10v10" stroke="#2b2140" stroke-width="4" stroke-linecap="round"/><path d="M26 82h28l5 18H21Z" fill="${RENK[kis]||'#cfd6e4'}" stroke="#2b2140" stroke-width="3" stroke-linejoin="round"/><g fill="none" stroke="#2b2140" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round">${YUZ[yz||kis||(t.sira.length?'yok':'bos')]}</g></svg>`}
const YER=['Garaj','Kadıköy','Maslak','Kampüs'],yerNo=()=>s.al.sunucu<2?0:s.al.sunucu<4?1:s.al.sunucu<7?2:3;
function sehirC(){const n=4+s.al.sunucu*2;let h='',r=7;for(let i=0;i<n;i++){r=(r*73+41)%997;const w=400/n,b=22+(r%60)+(i%3===1?s.al.sunucu*5:0);h+=`<rect x="${(i*w+2).toFixed(1)}" y="${160-b}" width="${(w-4).toFixed(1)}" height="${b}" fill="#0f1c36"/>`}$('#sehir').innerHTML=h}
const por=k=>`<span class="por">${toonSVG(TOONS[k]||TOONS.kaan)}</span>`;
function laf(k,m){$('#laf').innerHTML=por(k)+'<p></p>';$('#laf p').textContent=m;$('#laf').classList.add('var')}
const sus=()=>$('#laf').classList.remove('var');
function ust(){const g=gelir(s);$('#hKasa b').textContent=pS(s.kasa);$('#hKasa span').textContent=s.eksi?AYAR.sus-s.eksi+' hf kaldı':pI(g.net)+'/hf';$('#hKasa').classList.toggle('eksi',s.kasa<0||g.net<0&&s.kasa/-g.net<4);
 $('#hKul').hidden=!s.canli;$('#hKul b').innerHTML=I('kisi')+' '+kS(s.kul);const f=gor.kul==null?0:s.kul-gor.kul;$('#hKul span').textContent=(f<0?'−':'+')+kS(Math.abs(f))+'/hf';$('#hKul').classList.toggle('eksi',f<0);
 $('#hf').textContent=s.w+1+'. hafta';$('#yer').textContent=YER[yerNo()];$('#sah').className='y'+yerNo()}
function model(){const t=s.t;$('#kafa').innerHTML=kafaC(t,yuz);$('#kafa').classList.toggle('tit',t.k>=2&&!yuz);
 $('#akl').innerHTML=`<small>${adi(s.no+1)}</small><b>${I('beyin')} ${aS(t.q)}</b>${s.canli?`<small class="once">yayında ${aS(s.canli.q)}</small>`:''}<div id="kmb">${Object.keys(t.olan).map(kb).join('')}</div>`;yuzC(t.k)}
function masa(){const M=$('#masa');M.style.setProperty('--n',s.masa.length);M.className=s.masa.length>3?'n4':'';M.innerHTML='';
 s.masa.forEach((k,i)=>{const e=document.createElement('button'),y=kirmizi(s,k),c=komboBul([...s.t.sira,k]),b=c&&s.t.olan[c]==null&&bul[c];e.className='ok';e.style.setProperty('--r',RENK[k]);
  e.innerHTML=`<span class="us"><span class="ic">${I(k)}</span><em>+${aS(akil(s,k))}</em></span><b>${OAD[k]}</b>${b?kb(c):''}<span class="mini">${[1,2,3,4,5,6].map(j=>`<i class="${j<=y?(j>s.t.k?'y':'r'):j<=s.t.k?'s':''}"></i>`).join('')}</span>`;e.setAttribute('aria-label',`${OAD[k]}, akıl +${aS(akil(s,k))}, ${y} kırmızı yüz`);e.onclick=()=>okut(i,e);M.append(e)})}
function alt(){$('#yanis small').textContent='+'+pS(isPara(s));$('#yayinla').disabled=s.t.q<=0;$('#yayinla small').innerHTML=s.t.q>0?I('beyin')+' '+aS(s.t.q):'';$('#sirket').hidden=!s.no;$('#alt').style.gridTemplateColumns=s.no?'':'1fr 1.4fr';const v=ALS.some(k=>alinir(s,k));$('#sirket').classList.toggle('isik',v);$('#sirket small').textContent=s.al.sunucu+1+' sunucu'}
function ekipC(){$('#sir').innerHTML=(s.al.defne?por('defne'):'')+(s.al.ozan?por('mert'):'')+(s.al.usta&&gor.usta?`<span class="por" style="padding:2px;background:#dff1fb">${gor.usta}</span>`:'')}
function ciz(){ust();model();masa();alt();sehirC();ekipC()}
function ucur(m,q,c){const a=$('#app').getBoundingClientRect(),r=$(q).getBoundingClientRect(),e=document.createElement('div');e.className='uc '+c;e.textContent=m;e.style.left=r.x-a.x+'px';e.style.top=(q==='#hKasa'?r.bottom-a.y+4:Math.max(6,r.y-a.y-20))+'px';$('#app').append(e);e.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none',offset:.2},{opacity:1,offset:.7},{opacity:0,transform:'translateY(-26px)'}],1300).onfinish=()=>e.remove()}
function sars(){const a=$('#app');a.classList.remove('sars');void a.offsetWidth;a.classList.add('sars');if(navigator.vibrate)try{navigator.vibrate(80)}catch(e){}}

/* ---- levha ---- */
const levha=(h,d='Devam')=>new Promise(r=>{$('#lev').innerHTML=h+`<div class="dgs"><button class="dev">${d}</button></div>`;$('#lev').scrollTop=0;$('#perde').classList.add('var');$('#lev .dev').onclick=()=>{Ses.ac();$('#perde').classList.remove('var');r()}});
const mes=v=>{mesgul=v;$('#app').classList.toggle('mesgul',v)};

/* ---- bir hafta ---- */
const DELI=['"Ben aslında bir tostum" dedi. Isıtmamızı istedi.','Bütün cevapları "kira" oldu. Haklı ama işe yaramaz.','Kendine e-posta attı. Kendini işten çıkardı.','Aynaya baktı, "rakip" diye bağırdı.','Üç gündür aynı fıkrayı anlatıyor. Sonunu unutmuş.','Adını sordum. "Hangisi?" dedi.','Yedinin renk olduğunda ısrar ediyor.'];
async function okut(i,el){if(mesgul||s.bitti)return;mes(true);Ses.ac();el.classList.add('sec');sus();gor.kul=s.kul;const tq=s.t.q;oku(s,i);const O=s.olay;s.olay=[];
 let q=tq,k=0,sr=null;const Z=O.find(o=>o.tur==='zar'),yeniK=[];
 for(const o of O.filter(o=>o.tur==='oku')){q+=o.q+o.ek;Ses.n(o.kim?390:520,0,.1);ucur('+'+aS(o.q+o.ek),'#akl','art');if(o.kom&&KOMBO[o.kom]){const y=!bul[o.kom];yeniK.push([o.kom,y]);bul[o.kom]=1;yazK()}
  $('#akl b').innerHTML=I('beyin')+' '+aS(q);if(o.kim)laf('kaan',`Eski modelin de ${OAD[o.k].toLocaleLowerCase('tr')} okuttu.`);await bekle(o.kim?600:320)}
 const sonO=O.find(o=>o.tur==='deli');
 if(Z){yuzC(Z.k);const z=$('#zar');z.classList.add('don');const n=5+Z.k*2;for(let j=0;j<n;j++){zarC(1+(j*5+Z.z+3)%6,0);Ses.n(200+j*18,0,.04,.05,'square');await bekle(60+j*9)}
  if(Z.k>=2)await bekle(180);z.classList.remove('don');z.classList.add('kon');zarC(Z.z,Z.k);yuzC(Z.k,Z.z);setTimeout(()=>z.classList.remove('kon'),300)}
 if(sonO){sars();Ses.n(330,0,.5,.16,'sawtooth',60);Ses.n(120,.1,.6,.14,'sawtooth',40);yuz='deli';$('#kafa').innerHTML=kafaC({q,sira:[],olan:{},k:0},'deli');$('#kmb').innerHTML='';ucur('−'+aS(sonO.once-sonO.kalan),'#akl','dus');$('#akl b').innerHTML=I('beyin')+' '+aS(sonO.kalan);gor.deli=(gor.deli??Math.floor(Math.random()*7))+1;laf('kaan',DELI[gor.deli%DELI.length]);await bekle(1700);yuz=null}
 else{if(Z&&Z.k>=1){Ses.n(660,0,.12);Ses.n(880,.09,.2)}
  if(yeniK.length){const [c,y]=yeniK[yeniK.length-1];[523,659,784].forEach((f,j)=>Ses.n(f,j*.08,.25));laf('kaan',`${KOMBO[c].ad}! ${KOMBO[c].n}`);await bekle(y?900:350)}
  else{const ip=ipucu(s.t.sira,bul,s.masa);if(ip&&Math.random()<.7)laf('kaan',ip.m)}
  await bekle(Z?420:160)}
 await gecti(O)}
async function gecti(O){
 for(const o of O){if(o.tur==='rakip'){sars();Ses.n(110,0,1,.18,'sawtooth',50);await levha(`<h1>${RAKIP[o.i]} çıktı</h1><p>${['Kahvede herkes ona fal baktırıyor.','Ana haberde çıktı. Hava durumundan önce.','Berberin de fikri var. Bu sefer haklı.'][o.i]}</p>${o.i===0?`<p><b>Cevapları ortada duruyor. İstersen okutursun.</b></p>`:''}`)}
  if(o.tur==='dip')await levha(`<h1>Kasa boş</h1><p>${AYAR.sus} hafta içinde artıya geçmezsen kilit değişir.</p>`);
  if(o.tur==='bitti')return bitir(o)}
 ciz();mes(false);ders()}
async function yanis(){if(mesgul||s.bitti)return;mes(true);Ses.ac();sus();gor.kul=s.kul;const k=s.t.k;yanIs(s);const O=s.olay;s.olay=[];ucur('+'+pS(O[0].p),'#hKasa','art');Ses.n(660,0,.1);Ses.n(880,.08,.16);laf('kaan',k?'Kafasını dinledi. Sen yoruldun.':sec(['Bir dişçiye internet sitesi yaptın. Arkada diş sesi var.','Düğün davetiyesine yapay zekâ koydun. İstemişlerdi.','Kuyumcunun yazıcısını tamir ettin. Yazılımcısın ya.']));ust();yuzC(s.t.k);await bekle(520);await gecti(O)}
const ELES=['Tekno Dede','Komşu Nermin','Kod Kemal','Bakkal'];
async function yayin(){if(mesgul||s.t.q<=0)return;mes(true);Ses.ac();sus();const kafa=kafaC(s.t),ad=adi(s.no+1),sr=[...s.t.sira];yayinla(s);const o=s.olay.find(x=>x.tur==='yayin');s.olay=[];gor.usta=kafa.replaceAll('kc','kc'+s.no);
 const say={};sr.forEach(k=>say[k]=(say[k]||0)+OKU[k].q);const top=Object.entries(say).sort((a,b)=>b[1]-a[1]).map(x=>x[0]).filter(k=>YORUM[k]),H=[...(YORUM[top[0]]||YORUM.yok)].sort(()=>Math.random()-.5),L=[H[0],o.puan<4?sec(YORUM.kotu):H[1],Object.keys(o.olan)[0]?KOMBO[Object.keys(o.olan)[0]].n:sec(o.puan<5?YORUM.eh:YORUM.yok)];
 const p=levha(`<h2>${ad} yayında</h2>${L.map((m,i)=>`<div class="yr"><p>${m}<br><small>${ELES[(s.no+i)%4]}</small></p><b></b></div>`).join('')}<div class="pu"><b class="${o.puan>=7?'art':o.puan<4?'dus':''}">${nf(o.puan)}</b><div>${o.rekor&&o.on?'<span class="rek">En iyisi</span>':''}<p>${I('beyin')} ${o.on?aS(o.on)+' → ':''}<b>${aS(o.q)}</b></p></div></div>`,o.puan>=7?'Oh be':'Yenisine başla');
 const R=[...document.querySelectorAll('#lev .yr')],bb=$('#lev .dev');bb.style.visibility='hidden';for(const [i,e] of R.entries()){await bekle(i?750:450);e.classList.add('var');const n=Math.max(1,Math.min(10,Math.round(o.puan+[.6,-.8,.2][i])));await bekle(420);e.querySelector('b').textContent=n;e.querySelector('b').className=n>=7?'art':n<4?'dus':'';Ses.n(330+n*50,0,.14)}
 await bekle(800);$('#lev .pu').classList.add('var');$('#lev').scrollTop=9999;if(o.puan>=7)[523,659,784,1047].forEach((f,i)=>Ses.n(f,i*.09,.3));else if(o.puan<4){Ses.n(330,0,.3);Ses.n(247,.2,.5)}else Ses.n(523,0,.3);await bekle(250);bb.style.visibility='';await p;ciz();mes(false);ders()}
const ALT={sunucu:[()=>I('beyin'),'Sunucu','Okuduğu her şey %45 daha çok akıl verir'],defne:[()=>toonSVG(TOONS.defne),'Defne','Her hafta zardan bir kırmızı siler'],ozan:[()=>toonSVG(TOONS.mert),'Kuzen Ozan','Masaya dördüncü seçeneği getirir'],usta:[()=>gor.usta||I('beyin'),'Eski modelin','Her hafta o da bir şey okutur. Ne okutacağını o seçer'],yedek:[()=>I('kopya'),'Yedek disk','Kafayı yerse yarısı kalır']};
function sirket(){if(mesgul)return;Ses.ac();const kur=()=>{$('#lev .lis').innerHTML=ALS.filter(k=>k!=='usta'||s.no>=2).map(k=>{const [c,a,d]=ALT[k],dol=s.al[k]>=AL[k].mx,f=AL[k].f(s);return `<div class="sat"><span class="por">${c()}</span><div><b>${a}${k==='sunucu'?' ×'+(s.al.sunucu+1):''}</b><p>${d}</p></div><button data-k="${k}" ${alinir(s,k)?'':'disabled'}>${dol?'Var':pS(f)}${dol?'':`<small>−${pS(AL[k].bak(s))}/hf</small>`}</button></div>`}).join('');$('#lev h2 span').textContent=pS(s.kasa);
  document.querySelectorAll('#lev [data-k]').forEach(b=>b.onclick=()=>{if(al(s,b.dataset.k)){Ses.n(520,0,.1);Ses.n(780,.08,.2);kur();ciz()}})};
 levha('<h2>Şirket · <span></span></h2><div class="lis"></div>','Kapat').then(()=>{ciz();ders()});kur()}
async function bitir(o){ciz();if(s.en>rekor){rekor=s.en;yazK()}await bekle(400);Ses.n(o&&s.bitti==='ayakta'?784:200,0,.6);
 await levha(`<h1>${s.bitti==='ayakta'?'Ayaktasın':'Garaj boşaldı'}</h1><p>${s.bitti==='ayakta'?'Üç rakip geldi geçti. Sen hâlâ "bir tane daha okutsam" diyorsun.':'Baban arabayı geri koydu. "Yeri dar geliyormuş zaten" dedi.'}</p><div class="ist"><div><b>${kS(s.en)}</b><span>en çok kullanıcı</span></div><div><b>${s.w}</b><span>hafta</span></div><div><b>${s.no}</b><span>model</span></div><div><b>${s.deli}</b><span>kez kafayı yedi</span></div><div><b>${kS(rekor)}</b><span>rekorun</span></div></div>`,'Yeniden');basla((Date.now()%1e6)|0)}
/* Kaan yalnız yeni olan şeyi bir kez söyler */
const DERS=[['bas',()=>s.w===0,'Bir şey okut. Kırmızılı olan çok öğretir ama zar attırır.'],['kir',()=>s.t.k>0,'Kırmızı duruyor. Her okumada zar atılır, kırmızı gelirse kafayı yer.'],['yay',()=>!s.no&&s.t.q>3.4,'Yayınlarsan bu akıl senin. Okutursan artar ya da gider.'],['para',()=>!s.no&&s.kasa<3.5,'Kira yiyor. Yan iş para getirir, kafası da dinlenir.'],['sir',()=>s.no>0&&ALS.some(k=>alinir(s,k)),'Para birikti. Şirket düğmesine bak.'],['eski',()=>s.canli&&gor.kul>s.kul+1&&s.w-s.canli.w>3,'Kullanıcılar gidiyor. Dünya ilerledi, bizimki aynı.']];
function ders(){for(const [k,f,m] of DERS)if(!gor['d'+k]&&f()){gor['d'+k]=1;laf('kaan',m);return}}
function basla(t){const d=Object.fromEntries(Object.entries(gor).filter(([k])=>k[0]==='d'));s=yeniOyun(t);gor=d;yuz=null;son=null;zarC(6,0);ciz();mes(false);ders()}
$('#yanis').onclick=yanis;$('#yayinla').onclick=yayin;$('#sirket').onclick=sirket;
basla(+new URLSearchParams(location.search).get('t')||(Date.now()%1e6)|0);
window.__d={get s(){return s},get mesgul(){return mesgul},hiz:h=>hizi=h};
}
