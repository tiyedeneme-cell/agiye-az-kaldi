/* AGI'ye Az Kaldı v0.9 — arayüz: sade üst kısım ve altı sekme */
'use strict';
const $=q=>document.querySelector(q);
const KEY='agi_v9',CKEY='agi_v3_cfg';
let S=null,TAB='ofis',BUSY=false;
const CFG={mus:true,sfx:true,noAds:false,speed:1,kaanMute:false};
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){return null}}
function save(){if(S&&!S.ended)ls(KEY,JSON.stringify(Object.assign({},S,{run:false})));else if(S&&S.ended)ls(KEY,null)}
function saveCfg(){ls(CKEY,JSON.stringify(CFG))}
function loadCfg(){try{Object.assign(CFG,JSON.parse(ls(CKEY)||'{}'))}catch(e){}A.mus=CFG.mus;A.sfx=CFG.sfx}
function loadGame(){try{const x=JSON.parse(ls(KEY)||'null');if(x&&x.v===9&&!x.ended){if(G.lifeInit)G.lifeInit(x);return x}}catch(e){}return null}

function bar(v,max,col,h){const p=clamp(v/(max||1),0,1)*100;return `<div class="bar${h?' '+h:''}"><i style="width:${p.toFixed(1)}%;background:${col||'var(--co)'}"></i></div>`}
function btn(a,v,t,cls,dis,title){return `<button class="b ${cls||''}" data-a="${a}"${v!==undefined&&v!==null?` data-v="${esc(v)}"`:''}${dis?' disabled':''}${title?` aria-label="${esc(title)}"`:''}>${t}</button>`}
const CL=n=>'\u0001'+n;
function card(h,body,cls,id){return `<section class="card ${cls||''}"${id?` id="${id}"`:''}>${h?`<h2>${h}</h2>`:''}${body}</section>`}
function row(ic,t,d,right,cls){return `<div class="row ${cls||''}">${ic?`<div class="ic">${ic}</div>`:''}<div class="rt"><h3>${t}</h3>${d?`<p>${d}</p>`:''}</div>${right?`<div class="rr">${right}</div>`:''}</div>`}
function ln(a,b,cls){return `<div class="ln"><span>${a}</span><b class="${cls||''}">${b}</b></div>`}
/* v0.10: tek seferde tek bildirim. Ay raporu şeridi açıkken bildirim sırada bekler, üst üste binmez */
let tt,TQ=[];function toast(m,tone){TQ.push([m,tone]);if(TQ.length>2)TQ.splice(0,TQ.length-2);if(!tt)toastNext()}
function toastNext(){const e=$('#toast');if(!e)return;const rb=document.getElementById('repb');if(rb&&rb.className==='on'){tt=setTimeout(toastNext,600);return}
 const x=TQ.shift();if(!x){tt=null;e.className='';return}e.textContent=x[0];e.className='on '+(x[1]||'');tt=setTimeout(()=>{e.className='';tt=setTimeout(toastNext,250)},2600)}
function confetti(n){const fx=$('#fx');const w=innerWidth;for(let i=0;i<(n||50);i++){const e=document.createElement('i');e.className='conf';e.style.left=Math.random()*w+'px';e.style.background=['#ff5a3c','#ffc23c','#2f5bff','#36c26b','#fff','#ec4899'][i%6];e.style.animationDelay=Math.random()*.7+'s';fx.appendChild(e);setTimeout(()=>e.remove(),2800)}}
const sc1=x=>(Math.round(x*10)/10).toFixed(1).replace('.',',');
const sgn=x=>(x>=0?'+':'')+money(x);
function months(x){if(x>=99)return 'kârdasın';if(x>=24)return '2 yıldan fazla';return (x<1?'1 aydan az':Math.floor(x)+' ay')}
/* v0.10: kasa satırı: aylık fark ve kaç hafta yeteceği. hafta = kasa × 4 ÷ aylık açık */
function netM(s){return monthRev(s)-monthCost(s).total}
function rwWeeks(s){const n=netM(s);return n>=0?99:Math.max(0,Math.floor(Math.max(0,s.cash)*WPM/(-n)))}
function cashLine(s){const n=netM(s),k=rwWeeks(s);return `${n>=0?'+':'−'}${money(Math.abs(n))}/ay · ${k>=99?'kârdasın':k+' hafta'}`}
/* önündeki dört hafta: neyin ne zaman biteceği, hesap kesimi */
function calWeeks(s){const L=[];
 for(let i=1;i<=WPM;i++){const it=[];
  for(const d of s.deliv)if(d.left===i)it.push(`🚚 ${d.n} × ${byId(HW,d.id).n}`);
  if(s.gig&&s.gig.left===i){const g=byId(GIGS,s.gig.id);it.push('💼 Yan iş biter'+(g&&g.pay?' · +'+money(gigPay(s,g)):''))}
  for(const p of [s.mp,s.pp])if(p&&p.phase!=='hazir'&&weeksLeft(s,p)===i)it.push(p.kind==='model'?'🧠 Model hazır':'📦 Ürün hazır');
  const rc=s.res.cur&&rNode(s.res.cur);if(rc&&resWk(s,rc)===i)it.push('🔬 Araştırma biter');
  for(const k in s.grants){const g=s.grants[k];if(g.wait===i)it.push('🏛️ Destek kararı')}
  if((s.w+i)%WPM===0)it.push('🧾 Hesap kesimi');
  L.push({w:s.w+i,it})}
 return L}
function billInfo(s){const k=WPM-s.w%WPM,a=s.acc||{rev:0,br:{total:0}},r=monthRev(s),c=monthCost(s).total;
 const rev=a.rev+k*r/WPM,cost=(a.br.total||0)+k*c/WPM;return {k,rev,cost,after:s.cash+rev-cost}}
function calHTML(s){return `<div class="sched">${calWeeks(s).map(x=>`<div class="${x.it.length?'mk':''} ${x.it.some(t=>t.startsWith('🧾'))?'bill':''}"><b>${esc(dateStr(x.w).split(' ')[0].slice(0,3))} · ${x.w%WPM+1}. hf</b>${x.it.length?x.it.map(t=>`<span>${esc(t)}</span>`).join(''):'<span class="mut">Serbest</span>'}</div>`).join('')}</div>`}
G.netM=netM;G.rwWeeks=rwWeeks;G.calWeeks=calWeeks;G.billInfo=billInfo;
/* aile, itibar, inanç */
function inboxCard(s,n){const I=(s.inbox||[]).slice(0,n);if(!I.length)return '';return card('💬 Mesajlar',I.map(m=>`<div class="msg ${['baba','anne','hala','ozan','cem'].includes(m.who)?'fam':''}">${P(m.who,s)}<div><b>${esc(nm(m.who))} <small>${s.w-m.w<1?'bu hafta':(s.w-m.w)+' hf önce'}</small></b><p>${esc(m.t)}</p>${m.d?`<small class="pos">${esc(m.d)}</small>`:''}</div></div>`).join(''),'inbox')}
G.inboxCard=inboxCard;
function staffToon(p,cls){return `<span class="por ${cls||''}" style="--pc:${['#ffd9a8','#cfe3ff','#d9f2df','#ffe0ec','#ece4ff'][p.look%5]}">${toonSVG(workerCfg(p.look),'grin')}</span>`}
G.staffToon=staffToon;
const awTxt=a=>'%'+(a<10?sc1(a):Math.round(a));
G.awTxt=awTxt;

/* ---------- üst kısım ---------- */
function renderTop(){
 const s=S,dl=s.deliv.reduce((a,d)=>a+d.n,0),nx=s.deliv.slice().sort((a,b)=>a.left-b.left)[0];
 const rw=runway(s);
 $('#top').innerHTML=`<div class="lg">${logo(s.co.logo,s.co.name)}</div><div class="tn"><b>${esc(s.co.name)}</b><span>${weekStr(s.w)}</span></div>
 ${s.models.length&&a1ok(s)?`<button class="truck rsc" data-a="rpop" aria-label="Araştırma">🔬<em>${s.res.cur?pct(s.res.acc/rNode(s.res.cur).c):'!'}</em></button>`:''}${dl?`<button class="truck dlv" data-a="dpop" aria-label="Yoldaki kargolar">🚚<em>${num(dl)}</em><small>${nx.left} hf</small></button>`:''}<button class="tc ${s.cash<0?'neg':''}" id="cashBox" data-a="cal" aria-label="Ödeme takvimi"><b>${money(s.cash)}</b><span class="${rw<3?'warn':''}">${rw>=99?'kârdasın':'paran '+months(rw)+' yeter'}</span></button>
 <button class="b ico" data-a="menu" aria-label="Menü"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>`;
 const u=users(s);
 $('#kpis').innerHTML=`<div class="pill"><i>👥</i><b>${num(u)}</b><span>Kullanıcı</span></div><div class="pill"><i>⭐</i><b>${awTxt(s.aware)}</b><span>Bilinirlik</span></div><div class="pill ${s.model&&s.model.q<rivalTop(s)*.6?'lo':''}"><i>🧠</i><b>${s.model?s.model.q:'–'}<small>/${Math.round(rivalTop(s))}</small></b><span>Model puanı</span></div>`;
 renderPlay();
 document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===TAB));
 const al=alerts(s).filter(a=>a.tone==='bad').length;const nb=document.querySelector('#nav [data-v="ofis"] em');if(nb)nb.textContent=al?al:'';
 renderNavLocks();
 if(POP)popDraw();
}
/* üst çubuk açılır kutuları: kargo (d) ve araştırma (r). Tıklayınca açılır, tekrar tıklayınca ya da dışarı dokununca kapanır */
let POP=null;
function popDraw(){
 let e=$('#dpop');const s=S;
 if(POP==='d'&&(!s||!s.deliv.length))POP=null;
 if(!POP||!s){POP=null;if(e)e.remove();return}
 if(!e){e=document.createElement('div');e.id='dpop';document.body.appendChild(e)}
 const tr=$(POP==='d'?'#top .dlv':'#top .rsc');const r=tr?tr.getBoundingClientRect():{left:innerWidth-200,bottom:60};
 if(POP==='d')e.innerHTML=`<b>🚚 Yoldaki kargolar</b>`+s.deliv.slice().sort((a,b)=>a.left-b.left).map(d=>`<div class="ln"><span>${d.n} × ${esc(byId(HW,d.id).n)}</span><b>${d.left} hafta</b></div>`).join('');
 else{const c=s.res.cur&&rNode(s.res.cur);e.innerHTML=c?`<b>🔬 ${esc(c.n)}</b>${bar(s.res.acc,c.c,'var(--bl)','lg')}<div class="ln"><span>${Math.round(s.res.acc)}/${c.c}</span><b>~${resWk(s,c)} hafta</b></div>${btn('resOpen',null,'Ağaç','sm ghost wide')}`:`<b>🔬 Araştırma yok</b>${btn('resOpen',null,'Seç','sm pri wide')}`}
 const W=innerWidth||400,w=Math.min(260,W-16);e.style.width=w+'px';e.style.left=clamp(r.left+(r.width||0)/2-w/2,8,W-w-8)+'px';e.style.top=(r.bottom+6)+'px';
}
G.popDraw=popDraw;
function popToggle(k){POP=POP===k?null:k;popDraw()}
G.popToggle=popToggle;G.dpopToggle=()=>popToggle('d');
document.addEventListener('click',e=>{if(POP&&!e.target.closest('#dpop')&&!e.target.closest('[data-a="dpop"]')&&!e.target.closest('[data-a="rpop"]')){POP=null;popDraw()}},true);
/* ⓘ bilgi düğmesi: açıklamalar gizli, istenince açılır */
const INF=new Set();let REPALL=false;
function ib(id){return `<button class="ib ${INF.has(id)?'on':''}" data-a="inf" data-v="${id}" aria-label="Bilgi">ⓘ</button>`}
function it(id,txt){return INF.has(id)?`<p class="mut inf">${txt}</p>`:''}
G.INF=INF;
/* ekip temposu ve moral */
const MOOD=m=>m>=75?'😀':m>=55?'🙂':m>=35?'😐':m>=20?'😓':'😫';
function paceCtl(s){return `<div class="pace"><div class="seg s3">${PACE.map((p,i)=>`<button class="${s.pace===i?'on':''}" data-a="pace" data-v="${i}">${p.ic} ${p.n}</button>`).join('')}</div><div class="mor"><span>${MOOD(s.morale)} Moral</span>${bar(s.morale,100,s.morale<35?'var(--rd)':s.morale<55?'var(--ye)':'var(--gr)','sm')}</div></div>`}
function paceOn(s){return s.staff.length>0||s.flags.paceU}
G.paceCtl=paceCtl;
function renderPlay(){
 const s=S;if(!s)return;const e=$('#endBtn');
 e.classList.toggle('run',!!s.run);
 const P2=projs(s).filter(p=>p.phase!=='hazir');
 const st=P2.length?P2.map(p=>(p.kind==='model'?'Model':'Ürün')+': '+PHN[p.phase].toLowerCase()+' ~'+weeksLeft(s,p)+' hf').join(' · '):'Ekip bekliyor';
 const rp=!s.run&&readyP(s);if(rp){e.innerHTML=`<span>🚀 Yayın onayı ver</span><small>${esc(projName(s,rp))} hazır · ${weekStr(s.w)}</small>`;return}
 e.innerHTML=s.run?`<span>⏸ Durdur</span><small>Zaman akıyor · ${weekStr(s.w)}</small>`:`<span>▶ Zamanı başlat</span><small>${esc(st)} · ${weekStr(s.w)}</small>`;
}
G.renderPlay=renderPlay;
const TABS={ofis:'Ofis',proje:'Proje',ekip:'Ekip',sunucu:'Sunucu',para:'Para',dunya:'Dünya'};
const LOCKMSG={ekip:'Ekip, ilk modelini yayınlayınca açılır.',sunucu:'Sunucu, ilk modelini yayınlayınca açılır.',para:'Para birazdan açılacak.',dunya:'Dünya, ilk modelini yayınlayınca açılır. Şu an dünya seni tanımıyor.'};
function U(s,k){return !s||!s.unl||!!s.unl[k]}
G.U=U;
function renderNavLocks(){const s=S;if(!s)return;
 document.querySelectorAll('#nav button').forEach(b=>{const k=b.dataset.v;const lk=!U(s,k);b.classList.toggle('lk',lk);b.classList.toggle('nw',!lk&&!(s.tabSeen&&s.tabSeen[k])&&k!=='ofis'&&k!=='proje')})}
/* v0.9.1: geniş ekranda 3 sabit sütun. Her sütunun görevi sabit, her biri kendi içinde kayar; içerik sütunlar arasında asla akmaz. */
const WIDE=()=>innerWidth>=900,MID=()=>innerWidth>=620&&innerWidth<900;let COLSC={};
function layoutTab(h){
 const parts=h.split('\u0001');const cols=['','',''];let c=0;
 parts.forEach((x,i)=>{if(i>0){c=Math.min(2,Math.max(0,(+x[0]||1)-1));x=x.slice(1)}cols[c]+=x});
 if(MID())return '<div class="mw cols c2">'+[cols[0]+cols[2],cols[1]].map((x,i)=>`<div class="col" data-c="${i}">${x}</div>`).join('')+'</div>';
 if(!WIDE())return '<div class="mw">'+cols.join('')+'</div>';
 return '<div class="mw cols">'+cols.map((x,i)=>`<div class="col" data-c="${i}">${x}</div>`).join('')+'</div>';
}
function render(){if(!S)return;renderTop();const m=$('#main'),sc=m.scrollTop;
 const old=m.querySelectorAll('.col');if(old.length&&COLSC.tab===TAB)old.forEach((e,i)=>COLSC[i]=e.scrollTop);else if(COLSC.tab!==TAB)COLSC={tab:TAB};
 m.innerHTML=layoutTab(({ofis:tOfis,proje:tProje,ekip:tEkip,sunucu:tSunucu,para:tPara,dunya:tDunya})[TAB]());
 const nw=m.querySelectorAll('.col');if(nw.length)nw.forEach((e,i)=>e.scrollTop=COLSC[i]||0);else m.scrollTop=sc;S.tabSeen[TAB]=1;renderPlay();renderNavLocks();document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===TAB))}

/* ---------- alarmlar ve Kaan Hoca'nın önerisi ---------- */
function alerts(s){
 const L=[],a=(tone,t,tab,sel,id)=>L.push({tone,t,tab,sel,id});
 const rw=runway(s),sv=svc(s),u=users(s),ld=load(s);
 const rp=readyP(s);if(rp)a('good',`${projName(s,rp)} hazır! Yayınlamak için onayını bekliyor.`,'proje','[data-a="relOpen"]','hazir');
 if(u>300&&sv<.97)a('bad',`Kullanıcılar gidiyor! Sunucular yetmiyor (hizmet ${pct(sv)}). Hemen GPU ya da bulut al.`,'sunucu',s.deliv.length?'[data-a="cloud"][data-v="1"]':'[data-a="buy"]','sunucu');
 const gt=s.gig?`Yan iş sürüyor, ${s.gig.left} hafta sonra ödemesi gelir.`:'';
 if(s.cash<0)a('bad',`Kasa ekside! 3 ay böyle giderse şirket kapanır. ${s.gig?gt+' Gerekirse kredi çek ya da gider kıs.':'Yan iş al ya da kredi çek.'}`,'para',s.gig?'[data-a="loan"]':'[data-a="gig"]','kasa');
 else if(rw<2.5&&s.w>2)a('bad',`Paran yaklaşık ${months(rw)} sonra bitiyor. ${s.gig?gt+' Yetmezse kredi çek ya da gider kıs.':'Yan iş al ya da gider kıs.'}`,'para',s.gig?'[data-a="loan"]':'[data-a="gig"]','para');
 if(!s.mp&&!s.pp&&s.w>0)a('warn','Ekip boşta. Yeni bir proje başlat: model eğit ya da ürün geliştir.','proje','[data-a="newModel"],[data-a="newProd"]','bos');
 else if(s.model&&s.mp&&!s.pp&&s.mp.phase!=='hazir')a('tip','Model eğitilirken ekip boşta. Aynı anda bir ürün geliştirebilirsin.','proje','[data-a="newProd"]','paralel');
 if(ld.short&&s.prods.length>1)a('warn','Ekip, yayındaki ürünlere bakmaya yetmiyor. Ürünler yavaş yavaş eskiyor. Çalışan al.','ekip','[data-a="hire"]','yuk');
 for(const p of s.prods)if(p.type!=='api'&&p.appeal<.55&&!s.pp)a('warn',`${p.n} eskiyor, kullanıcı kaybediyor. Güncelleme yap.`,'proje','[data-a="newUpd"]','eski');
 if(s.staff.length&&s.morale<35)a(s.pace===2?'bad':'warn',s.pace===2?'Ekip tükeniyor. Tempoyu düşür, yoksa istifalar başlar.':'Moral düşük. Rahat tempo morali toplar.','ekip','[data-a="pace"]','moral');
 if(s.models.length&&!s.res.cur&&RTREE.some(n=>rAvail(s,n)))a('tip','Araştırma boşta. Yeni bir araştırma seç: yeni ürünler ve güçler açar.','proje','[data-a="resOpen"]','arastirma');
 if(s.staff.length>=OFFICES[s.office].cap&&OFFICES[s.office+1]&&s.cash>OFFICES[s.office+1].move*3)a('tip','Ofis doldu. Daha büyük bir ofise taşınırsan daha çok kişi alabilirsin.','ekip','[data-a="move"]','ofis');
 return L;
}
G.alerts=alerts;
let LASTW=null;addEventListener('resize',()=>{const w=WIDE()?2:MID()?1:0;if(LASTW!==null&&w!==LASTW&&S)render();LASTW=w});
function advice(s){
 const al=alerts(s).find(x=>x.tone==='bad'||x.id==='hazir');if(al)return al;
 if(!s.model&&!s.mp)return {t:'İlk işimiz: bir model eğitmek. Proje sekmesinde "Model eğit"e dokun.',tab:'proje',sel:'[data-a="newModel"]'};
 if((s.mp||s.pp)&&!s.run&&!s.model)return {t:'Proje hazır, şimdi zamanı başlat. Ben önemli bir şey olunca durdururum.',tab:null,sel:'#endBtn'};
 if(s.model&&!s.prods.some(p=>p.type!=='api')&&!s.pp)return {t:'Modelin API olarak satışta ama az kazandırır. Üstüne bir ürün yap: Proje → "Ürün geliştir".',tab:'proje',sel:'[data-a="newProd"]'};
 if(!s.mp&&!s.pp)return {t:'Ekip boşta. Yeni bir proje başlat.',tab:'proje',sel:'[data-a="newModel"],[data-a="newProd"]'};
 if(s.unl.ekip&&s.staff.length===0&&s.cash>9000)return {t:'Tek başına yavaşsın. İlk çalışanını al.',tab:'ekip',sel:'[data-a="hire"]'};
 if(runway(s)<4&&!s.gig)return {t:'Para azalıyor. Proje sürerken yan iş alabilirsin.',tab:'para',sel:'[data-a="gig"]'};
 const r=nextRound(s);if(r&&pitchOk(s,r)&&s.w-s.pitchW>=8)return {t:`${r.n} için şartları sağladın. Para sekmesinden sunum yap.`,tab:'para',sel:'[data-a="pitch"]'};
 const tip=alerts(s).find(x=>x.tone==='tip');if(tip)return tip;
 if(!s.run)return {t:'Her şey hazır. Zamanı başlat.',tab:null,sel:'#endBtn'};
 if(s.mp&&s.mp.phase==='egitim')return {t:`Eğitim sürüyor. Gücünün ${pct(s.share)} kadarı eğitimde. Kalan süre yaklaşık ${weeksLeft(s,s.mp)} hafta.`,tab:null,sel:null};
 return {t:'Her şey yolunda. Zaman aksın.',tab:null,sel:null};
}
G.advice=advice;
function alertHTML(L){return L.map(x=>`<button class="al ${x.tone}" data-a="goTo" data-v="${esc(JSON.stringify({tab:x.tab,sel:x.sel,t:x.t}))}"><i></i><p>${esc(x.t)}</p><span class="go">Göster ›</span></button>`).join('')}
/* gelir, gider, net: büyük ve tek bakışta */
function moneySum(s,link){
 const r=monthRev(s),c=monthCost(s).total,n=r-c;
 return `<${link?'button data-a="tab" data-v="para"':'div'} class="msum"><div><span>Aylık gelir</span><b class="pos">${money(r)}</b></div><div><span>Aylık gider</span><b class="neg">${money(c)}</b></div><div><span>Net</span><b class="${n>=0?'pos':'neg'}">${sgn(n)}</b></div></${link?'button':'div'}>`;
}
G.moneySum=moneySum;

/* ---------- OFİS ---------- */
function tOfis(){
 const s=S,al=alerts(s),ad=advice(s),O=OFFICES[s.office];
 let h='';
 h+=CL(3);if(!CFG.kaanMute)h+=`<section class="adv">${P('kaan',s,'grin')}<div><b>Kaan Hoca <button class="mute" data-a="kaanMute" aria-label="Kaan Hoca'yı sustur">🔇 Sustur</button></b><p>${esc(ad.t)}</p>${ad.sel?btn('goTo',JSON.stringify({tab:ad.tab,sel:ad.sel,t:ad.t}),'Göster 👆','sm pri'):''}</div></section>`;
 else h+=`<p class="mut kmute">Kaan Hoca susturuldu. ${btn('kaanMute',null,'🔊 Konuşsun','sm ghost')}</p>`;
 {let tp=0;const al2=al.filter(x=>x.tone!=='tip'||!tp++);if(al2.length)h+=card('',alertHTML(al2),'alc')}
 h+=moneySum(s,1);
 h+=inboxCard(s,2);
 h+=CL(1)+`<div class="hero">${office(s)}</div>`;
 h+=`<p class="ofn"><b>${esc(O.n)}</b> · ${s.staff.length+1} kişi${s.exec&&Object.keys(s.exec).length?' · '+Object.keys(s.exec).length+' yönetici':''} · ${MOOD(s.morale)}</p>`;
 if(paceOn(s))h+=paceCtl(s);
 h+=card('📅 Önündeki dört hafta',calHTML(s),'calc');
 h+=CL(2)+projCards(s,true);
 return h;
}
function projCard(s,p){
 const pr=projProg(s,p),nm=projName(s,p);
 const phases=p.kind==='model'?['veri','egitim','test']:['gelistir','test'];
 const st=phases.map(x=>`<span class="${x===p.phase?'on':phases.indexOf(x)<phases.indexOf(p.phase)||p.phase==='hazir'?'ok':''}">${PHN[x]}</span>`).join('');
 const ic=p.kind==='model'?'🧠':p.kind==='upd'?'🔧':byId(PTYPES,p.type).ic;
 if(p.phase==='hazir')return card('🎉 Yayına hazır',`<h3>${ic} ${esc(nm)}</h3><p class="mut">Hazır. Sen onay vermeden yayınlanmaz.</p>${btn('relOpen',p.kind==='model'?'m':'p','Yayın onayı ver','pri wide big')}`,'hl rdy');
 const det=p.phase==='test'?` · 🐞 ${pct(p.bugs,1)}`:p.kind==='model'&&p.phase==='egitim'?` · ⚡ ${num(trainTF(s))} TF`:'';
 return card(`${ic} ${p.kind==='model'?'Model':'Ürün'} projesi`,`<h3>${esc(nm)}</h3><div class="phs">${st}</div>${bar(pr,1,'var(--co)','lg')}<p class="eta">⏱️ ~${weeksLeft(s,p)} hafta${det}</p>`,'hl');
}
function gigCard(s){
 const g=byId(GIGS,s.gig.id)||{n:'Teşvik evrakı',pay:0,wk:3},tot=Math.max(s.gig.left,g.wk||s.gig.left);
 return card('💼 Yan iş',`<h3>${esc(g.n)}</h3><div class="phs"><span class="on">Çalışılıyor</span><span>Ödeme</span></div>${bar(tot-s.gig.left,tot,'var(--co)','lg')}<p class="eta">⏱️ ~${s.gig.left} hafta${g.pay?` · 💰 ${money(gigPay(s,g))}`:''} · ${s.gig.staff?'bir çalışan gider':'sen yarı hızdasın'}</p>`,'hl job');
}
function projCards(s,ofis){
 let h='';
 if(s.mp)h+=projCard(s,s.mp);
 if(s.pp)h+=projCard(s,s.pp);
 if(s.gig||(G.HFT&&s.kgig))h+=gigCard(s);
 if(ofis&&!s.mp&&!s.pp)h+=card('Proje',`<p class="mut">Şu an bir proje yok. Ekip ve bilgisayar boşta bekliyor.</p>${btn('tab','proje','Yeni proje başlat','pri wide')}`,'hl');
 return h;
}

/* ---------- PROJE ---------- */
function tProje(){
 const s=S;let h='';
 h+=CL(2)+projCards(s,false);
 const picks=[];
 if(!s.mp)picks.push(`<button class="pick" data-a="newModel"><b>🧠 Model eğit</b><small>Bilgisayar çalışır</small></button>`);
 if(!s.pp){picks.push(!a1ok(s)?`<button class="pick" disabled><b>📦 Ürün geliştir</b><small>🔒 Şimdilik kimse yapay zekâ ürünü almıyor. Dünya bir gün değişecek.</small></button>`:`<button class="pick" data-a="newProd" ${s.model?'':'disabled'}><b>📦 Ürün geliştir</b><small>${s.model?'Ekip çalışır':'🔒 Önce bir model'}</small></button>`);
  if(s.prods.some(p=>p.type!=='api'))picks.push(`<button class="pick" data-a="newUpd"><b>🔧 Ürünü güncelle</b><small>Yeni modele taşı</small></button>`)}
 h+=CL(1);if(picks.length)h+=card((s.mp||s.pp?'Bir proje daha':'Yeni proje')+ib('par'),`${it('par','Model eğitimi ve ürün geliştirme aynı anda sürebilir: modeli bilgisayar eğitir, ürünü ekip yapar.')}${picks.join('')}`,s.mp||s.pp?'':'hl');
 /* araştırma */
 const r=s.res,cur=r.cur&&rNode(r.cur);
 h+=CL(3);if(s.models.length&&a1ok(s))h+=card('🔬 Araştırma',(cur?`<h3>${RBRANCH[cur.b].ic} ${esc(cur.n)}</h3>${bar(r.acc,cur.c,'var(--bl)','lg')}<p class="eta">⏱️ ~${resWk(s,cur)} hafta</p>`:`<p class="mut">Araştırma seçilmedi.</p>`)+btn('resOpen',null,cur?'Ağaç':'Araştırma seç',cur?'ghost wide':'pri wide'));
 h+=CL(1);if(s.models.length){const tr=topRival(s);h+=card('Modellerin',s.models.slice().reverse().map(m=>row(`<span class="big">🧠</span>`,`${esc(m.n)}${s.model&&s.model.v===m.v?' <em>kullanımda</em>':''}`,`${byId(MSIZE,m.size).n} · ${dateStr(m.w)}`,`<b class="scr">${m.q}</b>`)).join('')+`<p class="mut">En iyi rakip: ${esc(tr.n)} ${esc(tr.model)} (${Math.round(tr.q)}).</p>`)}
 const ps=s.prods;
 h+=CL(3);if(ps.length)h+=card('Ürünlerin'+ib('urn'),it('urn','Model tek başına para kazanmaz: API ile başka şirketlere satılır ya da üstüne ürün yaparsın. Her ürün yapıldığı modelle çalışır, güncelleyince yeni modele geçer.')+ps.map(p=>{const T=ptOf(p);return row(`<span class="big">${T.ic}</span>`,esc(p.n),`👥 ${num(p.users)} · ${money(prodRev(s,p))}/ay${p.appeal<.6?' · <span class="warn">eskiyor</span>':''}`,`<b class="scr ${p.score>=7?'pos':p.score<4.5?'neg':''}">${sc1(p.score)}</b>`)}).join(''));
 return h;
}

/* ---------- EKİP ---------- */
function workCard(s){
 const l=load(s),o=l.o,u=l.u,tot=o.T+o.D,bk=Math.min(tot,u.T+u.D);
 let h=`<div class="cap"><i class="bk" style="width:${(bk/Math.max(.1,tot)*100).toFixed(1)}%"></i><i class="pj" style="width:${(100-bk/Math.max(.1,tot)*100).toFixed(1)}%"></i></div><div class="capl"><span><i class="bk"></i>Bakım</span><span><i class="pj"></i>Yeni iş</span></div>`;
 if(l.short)h+=`<p class="tag warn">Bakıma güç yetmiyor, ürünler eskiyor.</p>`;
 h+=paceCtl(s);
 return card('⚙️ Ekip gücü'+ib('wrk'),h+it('wrk','Yayındaki her ürün ekibin bir kısmını bakımda tutar. Mesai işi hızlandırır ama moral düşer; moral biterse insanlar istifa eder. Rahat tempo morali toplar ve daha az hata yapılır.'),'','workCard');
}
/* v0.10: yönetim şeması. Sen CEO'sun; direktörler ekipleri yönetir, İK işe alımı yapar */
function bossOf(s,role){for(const k in EXEC)if(EXEC[k].roles&&EXEC[k].roles.includes(role)&&s.exec&&s.exec[k])return `${EXEC[k].k} ${esc(s.exec[k].n)}'a bağlı · `;return ''}
function orgCard(s){
 const seat=k=>{const E=EXEC[k],x=s.exec&&s.exec[k];const tm=E.roles?s.staff.filter(p=>E.roles.includes(p.role)).length:0;
  if(x)return `<div class="seat on"><div class="st">${staffToon(x)}<div><b>${E.k} · ${esc(x.n)}</b><small>${esc(E.n)} · ${money(x.sal)}/ay${E.roles?` · ${tm} kişi`:''}</small></div></div><p class="mut">${esc(E.d)}</p>${k==='ik'?`<div class="seg s5 hrp">${Object.keys(HRPOL).map(h=>`<button class="${(s.hrPol||'denge')===h?'on':''}" data-a="hrPol" data-v="${h}">${HRPOL[h].n}</button>`).join('')}</div>`:''}${btn('execFire',k,'Görevden al','sm ghost')}</div>`;
  const ok=E.req(s);return `<div class="seat ${ok?'':'lk'}"><div class="st"><span class="por eic">${E.ic}</span><div><b>${E.k} · boş koltuk</b><small>${esc(E.n)} · ~${money(Math.round(E.sal*(1+s.w/260)/50)*50)}/ay</small></div></div><p class="mut">${esc(ok?E.d:'🔒 '+E.lk)}</p>${ok?btn('execHire',k,'Ata','sm pri'):''}</div>`};
 const n=s.exec?Object.keys(s.exec).length:0;
 return card('🏢 Yönetim'+ib('org'),it('org','Sen CEO\'sun. Direktörler kendi ekiplerini güçlendirir ve bazı işleri senin yerine yapar: İK boş masalara işe alım yapar, CTO araştırma seçer, COO sunucuları ayarlar. Maaşları aylık gidere eklenir.')+
  `<div class="org"><div class="seat ceo"><div class="st">${avatar(s.f.look,{mood:'grin'})}<div><b>CEO · ${esc(s.f.name)}</b><small>Kurucu · ${n?n+' direktör sana bağlı':'Şimdilik her işi sen yapıyorsun'}</small></div></div></div><div class="seats">${Object.keys(EXEC).map(seat).join('')}</div></div>`,'','orgCard');
}
G.orgCard=orgCard;
function tEkip(){
 const s=S,O=OFFICES[s.office],nx=OFFICES[s.office+1];let h='';
 h+=CL(1)+orgCard(s)+workCard(s);
 h+=CL(2)+card(`Ekip <small>${s.staff.length}/${O.cap} masa</small>`,row(avatar(s.f.look,{mood:'grin'}),esc(s.f.name)+' <em>kurucu</em>','Sen: her işi biraz yaparsın. Maaş yok, sadece geçim: 1.200 $/ay.','')+
  s.staff.map(p=>row(staffToon(p),`${esc(p.n)} <em>${ROLES[p.role].n}</em>`,`${bossOf(s,p.role)}Yetenek ${p.sk}/10 · ${money(p.sal)}/ay · ${esc(p.q)}`,btn('fire',p.id,'Çıkar','sm ghost'))).join('')+
  (s.staff.length?`<div class="tot"><span>Toplam maaş</span><b>${money(salaries(s))}/ay</b></div>`:''));
 const gain=c=>{const k=c.sk*.8*(.7+.5*s.morale/100);return c.role==='muh'?`+${sc1(k)} teknik`:c.role==='tas'?`+${sc1(k)} tasarım`:c.role==='ars'?`+${sc1(k*.6)} araştırma`:`+${sc1(k)} tanıtım`};
 h+=CL(3)+card('İş başvuruları'+ib('cand'),it('cand','Her ay yeni adaylar gelir. Maaşlar ay sonunda kasadan çıkar.')+s.cands.map(c=>row(staffToon(c),`${esc(c.n)} <em>${ROLES[c.role].n}</em>`,`⭐ ${c.sk}/10 · ${money(c.sal)}/ay · ${gain(c)}`,btn('hire',c.id,'İşe al','sm',s.staff.length>=O.cap))).join('')+(s.staff.length>=O.cap?`<p class="tag warn">Ofis dolu. Daha çok kişi için taşın.</p>`:''),'',"hireCard");
 h+=card('Ofis',row(ICON('door'),esc(O.n),`${esc(O.d)}<br>Kira: ${money(O.rent)}/ay · ${O.cap} masa`,'')+(nx?row(ICON('rocket'),'Taşın: '+esc(nx.n),`${esc(nx.d)}<br>Kira ${money(nx.rent)}/ay · ${nx.cap} masa · Taşınma ve depozito ${money(nx.move)}`,btn('move',null,'Taşın','sm',s.cash<nx.move)):''));
 return h;
}

/* ---------- SUNUCU ---------- */
function tSunucu(){
 const s=S,tot=totalTF(s),need=needTF(s),sv=svc(s);let h='';
 h+=CL(1)+card('Hesaplama gücü'+ib('hes'),`<div class="kv"><div><span>Toplam güç</span><b>${num(tot)} TF</b></div><div><span>Kullanıcıların ihtiyacı</span><b>${num(need)} TF</b></div></div>
 ${it('hes','1 TF yaklaşık 2.000 kullanıcıya cevap verir. Güç yetmezse site yavaşlar, kullanıcı gider.')}
 ${ln('Kullanıcılara giden',num(serveTF(s))+' TF')}${ln('Hizmet kalitesi',pct(sv),sv<.97?'neg':'pos')}${bar(sv,1,sv<.97?'var(--rd)':'var(--gr)','lg')}`,sv<.97&&users(s)>300?'hl':'');
 h+=card('Sunucu payı'+ib('pay'),`${it('pay','Eğitim sürerken gücün ne kadarı eğitime gitsin? Kalanı kullanıcılara cevap verir. Eğitim yokken gücün tamamı kullanıcılara gider.')}<div class="seg s3">${SHARES.map(x=>`<button class="${s.share===x.v?'on':''}" data-a="share" data-v="${x.v}">${x.n}<small>${x.d}</small></button>`).join('')}</div>`);
 h+=CL(2)+card('GPU satın al'+ib('gpu'),it('gpu','GPU kalıcıdır ama kargo ile gelir. Her GPU ayda barındırma ve elektrik parası ister.')+hwAvail(s).map(x=>{const pr=hwPrice(s,x);const ns=BUYN.filter(n=>n*pr<=Math.max(s.cash,pr)).slice(-3);return row(ICON('gpu'),esc(x.n),`${x.tf} TF · ${money(pr)} · kargo ${(()=>{const a=dlvWk(s,x,ns[0]||1),b=dlvWk(s,x,ns[ns.length-1]||1);return a===b?a:a+'–'+b})()} hafta · ${money(x.host)}/ay barındırma`,`<div class="stp wrap">${ns.map(n=>btn('buy',x.id+':'+n,'+'+n,'sm',s.cash<n*pr)).join('')}</div>`)}).join('')+
  (s.deliv.length?`<h4>🚚 Yoldaki kargolar</h4>`+s.deliv.map(d=>ln(`${d.n} × ${byId(HW,d.id).n}`,`${d.left} hafta`)).join(''):''),'',"buyCard");
 h+=card('Bulut kirala'+ib('bul'),`${it('bul','Hemen gelir, ay ay ödenir, istediğin an bırakırsın. Ama pahalı.')}${row(ICON('cloud'),'Bulut paketi',`${CLOUD.tf} TF · ${money(CLOUD.p)}/ay · Şu an ${s.cloud} paket`,`<div class="stp">${btn('cloud','-1','−','sm ghost',s.cloud<=0)}${btn('cloud','1','+1','sm',s.cash<CLOUD.p)}</div>`)}`);
 h+=CL(3)+(G.HFT?kiraCard(s):'')+(G.HFT?'':card('Boştaki gücü kirala',row(ICON('cash'),'Boş GPU\'ları kiraya ver',`Kullanıcıya ve eğitime gitmeyen güç başka şirketlere kiralanır: ${money(RENT_TF)}/TF/ay. Şu an boşta ~${num(idleTF(s))} TF.`,btn('rentOut',null,s.rentOut?'Açık':'Kapalı','sm '+(s.rentOut?'':'ghost')))));
 const own=HW.filter(x=>s.hw[x.id]).map(x=>ln(esc(x.n),`${num(s.hw[x.id])} adet · ${num(s.hw[x.id]*x.tf)} TF`)).join('');
 h+=card('Sahip olduğun donanım',own+ln('Barındırma ve elektrik',money(hostCost(s))+'/ay'));
 return h;
}

/* ---------- PARA ---------- */
function repHTML(s,r){
 const lines=(r.revL||[]).map(x=>ln(esc(x[0]),money(x[1]))).join('');
 const b=r.br||{};
 return `<div class="kv k3"><div><span>Gelir</span><b class="pos">${money(r.rev)}</b></div><div><span>Gider</span><b class="neg">${money(r.cost)}</b></div><div><span>Net</span><b class="${r.net>=0?'pos':'neg'}">${sgn(r.net)}</b></div></div>
 ${lines?`<h4>Gelir nereden geldi</h4>${lines}`:''}<h4>Gider</h4>${b.sal?ln('Maaşlar',money(b.sal)):''}${ln('Geçimin',money(b.live||1200))}${b.rent?ln('Ofis kirası',money(b.rent)):''}${b.host?ln('GPU barındırma',money(b.host)):''}${b.cloud?ln('Bulut',money(b.cloud)):''}${b.loan?ln('Kredi faizi',money(b.loan)):''}
 <h4>Ay boyunca</h4>${ln('Kullanıcı',`${num(r.u)} (${r.du>=0?'+':''}${num(r.du)})`)}${ln('Bilinirlik',`${awTxt(r.aw)} (${r.da>=0?'+':''}${sc1(r.da)})`)}${ln('Ay sonu kasa',money(r.cash),r.cash<0?'neg':'')}
 ${(r.notes||[]).length?`<h4>Olanlar</h4><ul class="rnot">${r.notes.map(n=>`<li>${esc(n)}</li>`).join('')}</ul>`:''}`;
}
G.repHTML=repHTML;
function tPara(){
 const s=S,c=monthCost(s),r=monthRev(s);let h='';
 h+=CL(1)+moneySum(s,0);
 const rv=s.prods.filter(p=>p.users>0).map(p=>ln(esc(p.n),money(prodRev(s,p)))).join('')+(s.rentOut?ln('GPU kirası',money(idleTF(s)*RENT_TF)):'')+(s.grants.tf&&s.grants.tf.on?ln('TEKNOFON desteği',money(4000)):'')+(s.shady.veri?ln('Veri satışı 🤫',money(veriIncome(s))):'');
 h+=card('Bu ayın hesabı',`<h4>Gelir</h4>${rv||'<p class="mut">Henüz gelir yok.</p>'}<h4>Gider</h4>${ln('Geçimin',money(c.live))}${c.sal?ln(`Maaşlar (${s.staff.length} kişi)`,money(c.sal)):''}${c.rent?ln('Ofis kirası',money(c.rent)):''}${c.host?ln('GPU barındırma ve elektrik',money(c.host)):''}${c.cloud?ln('Bulut',money(c.cloud)):''}${c.loan?ln('Kredi faizi',money(c.loan)):''}
 `);
 h+=CL(2)+(s.gig||(G.HFT&&s.kgig)?gigCard(s):'')+(G.HFT?gigList(s):card('💼 Yan işler'+ib('gig'),it('gig','Projeler sürerken ek iş alıp para kazanabilirsin. Aynı anda bir yan iş.')+s.gigs.map(id=>{const g=byId(GIGS,id);return row(ICON('pitch'),esc(g.n),`<b>${money(gigPay(s,g))}</b> · ${g.wk} hafta · ${g.minStaff?'bir çalışan gider':'sen yarı hızdasın'}`,btn('gig',id,'Al','sm',!!s.gig))}).join(''),'',"gigCard"));
 if(s.prods.some(p=>p.type!=='api'))h+=shadyCard(s);
 let f='';
 f+=row(P('hala',s),'Nermin Hala',s.hala?'Hala bir kez yardım etti. Bir daha istemek ayıp.':`Bir kez, ${money(halaAmt(s))}${G.HFT?' (ailenle aran ne kadar iyiyse o kadar)':''}. Karşılığında her ay arayacaksın.${G.HFT&&s.m4&&s.m4.aile<25&&!s.hala?' 🔒 Ailenle aran kötü, halan da duydu.':''}`,btn('halaAsk',null,'İste','sm ghost',!!s.hala||s.seen.intro==null||(G.HFT&&s.m4&&s.m4.aile<25)));
 if(s.seen.tesvik!=null)f+=row(ICON('lobby'),'Yerli YZ Hamlesi',s.grants.yzh?(s.grants.yzh.wait>0?`Başvuru değerlendiriliyor: ${s.grants.yzh.wait} hafta`:'Teşvik alındı. Şart: 6 ayda en az 1 çalışan.'):'Başvurmadın.','');
 f+=row(ICON('lobby'),'TEKNOFON Ar-Ge desteği','12 ay boyunca ayda 4 bin $. Şart: en az 1 çalışan ve 6 aylık şirket.',s.grants.tf?`<span class="tag">${s.grants.tf.wait>0?s.grants.tf.wait+' hf':s.grants.tf.on?s.grants.tf.left+' ay':'bitti'}</span>`:btn('tfApply',null,'Başvur','sm',s.staff.length<1||s.w<24));
 f+=row(ICON('loan'),'Banka kredisi',`Aylık %3 faiz. Borç: ${money(s.loan)}. Çekebileceğin: ${money(loanCap(s))}`,`<div class="stp">${btn('loan',null,'Çek','sm ghost',loanCap(s)<=0)}${btn('repay',null,'Öde','sm ghost',s.loan<=0||s.cash<s.loan)}</div>`);
 h+=CL(3)+card('Destek ve kredi',f);
 const nr=nextRound(s);
 h+=card('Yatırımcılar',`<p class="mut">Şirketinin bir parçasını verip para alırsın. Payın: <b>%${Math.round(s.own*100)}</b></p>`+(nr?row(P(nr.who,s),esc(nr.n),`${money(nr.cash)} karşılığında %${Math.round(nr.eq*100)} pay.<br>Şart: ${esc(nr.reqT)} ${nr.req(s)?'✅':'❌'}`,btn('pitch',nr.id,'Sunum yap','sm',!pitchOk(s,nr)||s.w-s.pitchW<8)):'<p>Tüm turları tamamladın.</p>')+(s.flags.bubble?'<p class="tag warn">Piyasa çöktü: yatırımcılar kimseye para vermiyor.</p>':'')+(s.flags.pitchBan>s.w?'<p class="tag warn">Veri skandalından sonra yatırımcılar seni bir süre aramıyor.</p>':'')+(s.w-s.pitchW<8?`<p class="mut">Yeni sunum için ${8-(s.w-s.pitchW)} hafta bekle.</p>`:''));
 if(s.reps.length){const n=REPALL?Math.min(24,s.reps.length):3;h+=card('📊 Geçmiş raporlar',s.reps.slice(0,n).map((x,i)=>`<button class="rph" data-a="repOpen" data-v="${i}"><span>${esc(monName(x.m))}</span><b class="${x.net>=0?'pos':'neg'}">${sgn(x.net)}</b></button>`).join('')+(s.reps.length>3?btn('repAll',null,REPALL?'Daha az göster':'Eskileri göster','ghost sm wide'):''))}
 return h;
}
function shadyCard(s){
 const sh=s.shady,co=s.co.name;let h=it('shd',`Herkes yapıyor diyorlar. Ortaya çıkarsa bedeli ağır olur. Risk: ${riskMul(s)<1?'düşük':riskMul(s)>1?'yüksek':'normal'}.`);
 h+=row(SHADY.hype.ic,SHADY.hype.n,`${esc(SHADY.hype.d.replace('{co}',co))}${sh.hype.length?`<br><b>Son 6 ayda ${sh.hype.length} kez aldın.</b>`:''}`,btn('hype',null,money(hypeCost(s)),'sm ghost',s.cash<hypeCost(s)));
 h+=row(SHADY.veri.ic,SHADY.veri.n,`${esc(SHADY.veri.d)}${sh.veri?`<br><b>Açık: ayda ${money(veriIncome(s))}</b>`:''}${sh.veriBan>s.w?'<br>Kurul yasakladı.':''}`,btn('veri',null,sh.veri?'Kapat':'Aç','sm '+(sh.veri?'':'ghost'),sh.veriBan>s.w&&!sh.veri));
 h+=row(SHADY.bench.ic,SHADY.bench.n,`${esc(SHADY.bench.d)}${sh.bench?'<br><b>Sıradaki modele uygulanacak.</b>':''}`,btn('bench',null,sh.bench?'Vazgeç':'Yap','sm '+(sh.bench?'':'ghost')));
 return card('🤫 Gölge işler'+ib('shd'),h,'shady');
}

/* ---------- DÜNYA ---------- */
function tDunya(){
 const s=S,su=segUsers(s);let h='';
 const wa=worldAI(s.w),u=users(s),tr=trendNow(s);
 h+=CL(1)+card('🌍 Dünyada yapay zekâ'+ib('dun'),`<div class="kv"><div><span>Kullanan kişi</span><b>${num(wa)}</b></div><div><span>Senin payın</span><b>${u?(u/wa*100<.01?'%0,01 altı':'%'+sc1(u/wa*100)):'–'}</b></div></div>${tr?`<p><b>📈 Trend: ${esc(tr.n)}</b><br><span class="mut">${tr.types.map(t=>ptOf({type:t}).ic).join(' ')} ${esc(tr.d)}</span></p>`:'<p class="mut">Yapay zekâyı henüz sadece meraklılar biliyor. Büyük patlama yakında.</p>'}
 ${it('dun',`Bilinirlik ${awTxt(s.aware)} / %100: dünyada seni duymuş olanların payı. Ürün çıkardıkça ve pazarlamayla artar, zamanla unutulur.`)}`);
 if(s.tags.length)h+=card('# Gündem',`<div class="tags">${s.tags.slice(0,8).map(t=>`<span class="tg ${t.k==='hate'||t.k==='down'||t.k==='hype'||t.k==='veri'||t.k==='bench'||t.k==='flop'?'bad':''}">${esc(t.t)} <small>${num(t.n)}</small></span>`).join('')}</div>`);
 const SG=SEGS.filter(g=>hasC(s,g.id)),hid=SEGS.length-SG.length+(hasC(s,'nefret')?0:1);
 const segs=SG.map(g=>{const sz=segSize(s,g.id),uu=su[g.id]||0;return `<div class="sgr"><i>${g.ic}</i><div><b>${esc(g.n)}</b><small><b>${num(uu)}</b> senin kullanıcın · toplam ${num(sz)} kişi</small>${bar(uu,sz,'var(--bl)','sm')}</div></div>`}).join('');
 h+=card('Topluluklar'+ib('top'),it('top','Topluluklar dünyada olan olaylarla ortaya çıkar. Her topluluk farklı bir şeye önem verir; ne istediklerini ürün çıkarıp yorumlardan öğrenirsin.')+segs+(hid?`<p class="mut">❓ ${hid} topluluk henüz ortaya çıkmadı.</p>`:''));
 if(hasC(s,'nefret'))h+=card(`${HATERS.ic} ${HATERS.n}`,`<div class="hatb"><b>${num(haters(s))}</b><span>kişi toplumda yapay zekâya karşı. Seni kullanmıyorlar ama her ürününe yorum yapıyorlar.</span></div><div class="mor"><span>Öfke</span>${bar(s.impact,100,'var(--rd)','sm')}</div>`,'hate');
 h+=inboxCard(s,8);
 h+=CL(2)+card('Y akışı',s.yp.slice(0,8).map(y=>`<div class="yp"><div class="pp">${P(y.who,s)}</div><div><b>${esc(nm(y.who))}</b><p>${esc(y.t)}</p></div></div>`).join('')||'<p class="mut">Kimse senden bahsetmiyor. Henüz.</p>');
 h+=CL(3)+card('Rakipler'+ib('rak'),liveRivals(s).sort((a,b)=>b.q-a.q).map(r=>{const lr=s.rrel.find(x=>x.r===r.id);return row(rivalLogo(r.id,'rlg'),esc(r.n),`${esc(nm(r.ceo))} · son model: ${esc(r.model)}${lr?' ('+dateStr(lr.w)+')':''}`,`<b class="scr">${Math.round(r.q)}</b>`)}).join('')+(s.model?row(logo(s.co.logo),esc(s.co.name)+' <em>sen</em>',`model: ${esc(s.model.n)}`,`<b class="scr">${s.model.q}</b>`):'')+it('rak','Rakipler yeni model çıkarınca senin aynı alandaki ürünlerin biraz kullanıcı kaybeder.'));
 h+=card('Haberler',s.news.slice(0,8).map(n=>`<div class="nwi"><small>${dateStr(n.w)}</small><p>${esc(n.t)}</p></div>`).join('')||'<p class="mut">Henüz haber yok.</p>');
 return h;
}
const nm=id=>id==='sen'?(S?S.f.name:'Sen'):(NPC[id]?NPC[id].n:id);
const rl=id=>id==='sen'?(S?S.co.name+' kurucusu':''):(NPC[id]?NPC[id].r:'');
G.nm=nm;G.rl=rl;
