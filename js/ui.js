/* AGI'ye Az Kaldı v0.7 — arayüz: sade üst kısım ve altı sekme */
'use strict';
const $=q=>document.querySelector(q);
const KEY='agi_v7',CKEY='agi_v3_cfg';
let S=null,TAB='ofis',BUSY=false;
const CFG={mus:true,sfx:true,noAds:false,speed:1};
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){return null}}
function save(){if(S&&!S.ended)ls(KEY,JSON.stringify(Object.assign({},S,{run:false})));else if(S&&S.ended)ls(KEY,null)}
function saveCfg(){ls(CKEY,JSON.stringify(CFG))}
function loadCfg(){try{Object.assign(CFG,JSON.parse(ls(CKEY)||'{}'))}catch(e){}A.mus=CFG.mus;A.sfx=CFG.sfx}
function loadGame(){try{const x=JSON.parse(ls(KEY)||'null');if(x&&x.v===7&&!x.ended)return x}catch(e){}return null}

function bar(v,max,col,h){const p=clamp(v/(max||1),0,1)*100;return `<div class="bar${h?' '+h:''}"><i style="width:${p.toFixed(1)}%;background:${col||'var(--co)'}"></i></div>`}
function btn(a,v,t,cls,dis,title){return `<button class="b ${cls||''}" data-a="${a}"${v!==undefined&&v!==null?` data-v="${esc(v)}"`:''}${dis?' disabled':''}${title?` aria-label="${esc(title)}"`:''}>${t}</button>`}
function card(h,body,cls,id){return `<section class="card ${cls||''}"${id?` id="${id}"`:''}>${h?`<h2>${h}</h2>`:''}${body}</section>`}
function row(ic,t,d,right,cls){return `<div class="row ${cls||''}">${ic?`<div class="ic">${ic}</div>`:''}<div class="rt"><h3>${t}</h3>${d?`<p>${d}</p>`:''}</div>${right?`<div class="rr">${right}</div>`:''}</div>`}
function ln(a,b,cls){return `<div class="ln"><span>${a}</span><b class="${cls||''}">${b}</b></div>`}
let tt;function toast(m,tone){const e=$('#toast');e.textContent=m;e.className='on '+(tone||'');clearTimeout(tt);tt=setTimeout(()=>e.className='',3000)}
function confetti(n){const fx=$('#fx');const w=innerWidth;for(let i=0;i<(n||50);i++){const e=document.createElement('i');e.className='conf';e.style.left=Math.random()*w+'px';e.style.background=['#ff5a3c','#ffc23c','#2f5bff','#36c26b','#fff','#ec4899'][i%6];e.style.animationDelay=Math.random()*.7+'s';fx.appendChild(e);setTimeout(()=>e.remove(),2800)}}
const sc1=x=>(Math.round(x*10)/10).toFixed(1).replace('.',',');
function months(x){if(x>=99)return 'kârdasın';if(x>=24)return '2 yıldan fazla';return (x<1?'1 aydan az':Math.floor(x)+' ay')}
function staffToon(p,cls){return `<span class="por ${cls||''}" style="--pc:${['#ffd9a8','#cfe3ff','#d9f2df','#ffe0ec','#ece4ff'][p.look%5]}">${toonSVG(workerCfg(p.look),'grin')}</span>`}
G.staffToon=staffToon;

/* ---------- üst kısım: dört gösterge, yatay kaydırma yok ---------- */
function renderTop(){
 const s=S,dl=s.deliv.reduce((a,d)=>a+d.n,0),nx=s.deliv.slice().sort((a,b)=>a.left-b.left)[0];
 const rw=runway(s);
 $('#top').innerHTML=`<div class="lg">${logo(s.co.logo,s.co.name)}</div><div class="tn"><b>${esc(s.co.name)}</b><span>${weekStr(s.w)}</span></div>
 ${dl?`<i class="truck" title="Yoldaki teslimat">🚚<em>${num(dl)}</em><small>${nx.left} hf</small></i>`:''}<div class="tc ${s.cash<0?'neg':''}" id="cashBox"><b>${money(s.cash)}</b><span class="${rw<3?'warn':''}">${rw>=99?'kârdasın':'paran '+months(rw)+' yeter'}</span></div>
 <button class="b ico" data-a="menu" aria-label="Menü"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>`;
 const u=users(s);
 $('#kpis').innerHTML=`<div class="pill"><i>👥</i><b>${num(u)}</b><span>Kullanıcı</span></div><div class="pill"><i>⭐</i><b>${s.aware<10?sc1(s.aware):Math.round(s.aware)}</b><span>Bilinirlik</span></div><div class="pill ${s.model&&s.model.q<rivalTop(s)*.6?'lo':''}"><i>🧠</i><b>${s.model?s.model.q:'–'}<small>/${Math.round(rivalTop(s))}</small></b><span>Model puanı</span></div>`;
 renderPlay();
 document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===TAB));
 const al=alerts(s).filter(a=>a.tone==='bad').length;const nb=document.querySelector('#nav [data-v="ofis"] em');if(nb)nb.textContent=al?al:'';
 renderNavLocks();
}
function renderPlay(){
 const s=S;if(!s)return;const e=$('#endBtn');
 e.classList.toggle('run',!!s.run);
 e.innerHTML=s.run?`<span>⏸ Durdur</span><small>Zaman akıyor · ${weekStr(s.w)}</small>`:`<span>▶ Zamanı başlat</span><small>${s.proj?esc(PHN[s.proj.phase])+' sürüyor':'Ekip bekliyor'} · ${weekStr(s.w)}</small>`;
}
G.renderPlay=renderPlay;
const TABS={ofis:'Ofis',proje:'Proje',ekip:'Ekip',sunucu:'Sunucu',para:'Para',dunya:'Dünya'};
const LOCKMSG={ekip:'Ekip, ilk modelini yayınlayınca açılır.',sunucu:'Sunucu, ilk modelini yayınlayınca açılır.',para:'Para birazdan açılacak.',dunya:'Dünya, ilk modelini yayınlayınca açılır. Şu an dünya seni tanımıyor.'};
function U(s,k){return !s||!s.unl||!!s.unl[k]}
G.U=U;
function renderNavLocks(){const s=S;if(!s)return;
 document.querySelectorAll('#nav button').forEach(b=>{const k=b.dataset.v;const lk=!U(s,k);b.classList.toggle('lk',lk);b.classList.toggle('nw',!lk&&!(s.tabSeen&&s.tabSeen[k])&&k!=='ofis'&&k!=='proje')})}
function render(){if(!S)return;renderTop();const sc=$('#main').scrollTop;$('#main').innerHTML='<div class="mw">'+({ofis:tOfis,proje:tProje,ekip:tEkip,sunucu:tSunucu,para:tPara,dunya:tDunya})[TAB]()+'</div>';$('#main').scrollTop=sc;S.tabSeen[TAB]=1;renderPlay();renderNavLocks();document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===TAB))}

/* ---------- alarmlar ve Kaan Hoca'nın önerisi ---------- */
function alerts(s){
 const L=[],a=(tone,t,tab,sel,id)=>L.push({tone,t,tab,sel,id});
 const rw=runway(s),sv=svc(s),u=users(s);
 if(s.proj&&s.proj.phase==='hazir')a('good',`${projName(s)} hazır! Yayınlamak için onayını bekliyor.`,'proje','[data-a="relOpen"]','hazir');
 if(u>300&&sv<.97)a('bad',`Kullanıcılar gidiyor! Sunucular yetmiyor (hizmet ${pct(sv)}). Hemen GPU ya da bulut al.`,'sunucu',s.deliv.length?'[data-a="cloud"][data-v="1"]':'[data-a="buy"]','sunucu');
 if(s.cash<0)a('bad','Kasa ekside! 3 ay böyle giderse şirket kapanır. Yan iş al ya da kredi çek.','para','[data-a="gig"]','kasa');
 else if(rw<2.5&&s.w>2)a('bad',`Paran yaklaşık ${months(rw)} sonra bitiyor. Yan iş al ya da gider kıs.`,'para',s.gig?'#main':'[data-a="gig"]','para');
 if(!s.proj&&s.w>0)a('warn','Ekip boşta. Yeni bir proje başlat: model eğit ya da ürün geliştir.','proje','[data-a="newModel"],[data-a="newProd"]','bos');
 for(const p of s.prods)if(p.type!=='demo'&&p.appeal<.55&&!s.proj)a('warn',`${p.n} eskiyor, kullanıcı kaybediyor. Güncelleme yap.`,'proje','[data-a="newUpd"]','eski');
 if(s.staff.length>=OFFICES[s.office].cap&&OFFICES[s.office+1]&&s.cash>OFFICES[s.office+1].move*3)a('tip','Ofis doldu. Daha büyük bir ofise taşınırsan daha çok kişi alabilirsin.','ekip','[data-a="move"]','ofis');
 return L;
}
G.alerts=alerts;
function advice(s){
 const al=alerts(s).find(x=>x.tone==='bad'||x.id==='hazir');if(al)return al;
 if(!s.model&&!s.proj)return {t:'İlk işimiz: bir model eğitmek. Proje sekmesinde "Model eğit"e dokun.',tab:'proje',sel:'[data-a="newModel"]'};
 if(s.proj&&!s.run)return {t:'Proje hazır, şimdi zamanı başlat. Ben önemli bir şey olunca durdururum.',tab:null,sel:'#endBtn'};
 if(s.model&&!s.prods.some(p=>p.type!=='demo')&&!s.proj)return {t:'Modelin var. Şimdi üstüne bir ürün yap: Proje → "Ürün geliştir".',tab:'proje',sel:'[data-a="newProd"]'};
 if(!s.proj)return {t:'Ekip boşta. Yeni bir proje başlat.',tab:'proje',sel:'[data-a="newModel"],[data-a="newProd"]'};
 if(s.unl.ekip&&s.staff.length===0&&s.cash>9000)return {t:'Tek başına yavaşsın. İlk çalışanını al.',tab:'ekip',sel:'[data-a="hire"]'};
 if(runway(s)<4&&!s.gig)return {t:'Para azalıyor. Proje sürerken yan iş alabilirsin.',tab:'para',sel:'[data-a="gig"]'};
 const r=nextRound(s);if(r&&pitchOk(s,r)&&s.w-s.pitchW>=8)return {t:`${r.n} için şartları sağladın. Para sekmesinden sunum yap.`,tab:'para',sel:'[data-a="pitch"]'};
 if(s.proj&&s.proj.kind==='model'&&s.proj.phase==='egitim')return {t:`Eğitim sürüyor. Gücünün ${pct(s.share)} kadarı eğitimde. Kalan süre yaklaşık ${weeksLeft(s)} hafta.`,tab:null,sel:null};
 return {t:'Her şey yolunda. Zaman aksın.',tab:null,sel:null};
}
G.advice=advice;
function alertHTML(L){return L.map(x=>`<button class="al ${x.tone}" data-a="goTo" data-v="${esc(JSON.stringify({tab:x.tab,sel:x.sel,t:x.t}))}"><i></i><p>${esc(x.t)}</p><span class="go">Göster ›</span></button>`).join('')}

/* ---------- OFİS ---------- */
function tOfis(){
 const s=S,al=alerts(s),ad=advice(s),O=OFFICES[s.office],c=monthCost(s),r=monthRev(s);
 let h='';
 h+=`<section class="adv">${P('kaan',s,'grin')}<div><b>Kaan Hoca</b><p>${esc(ad.t)}</p>${ad.sel?btn('goTo',JSON.stringify({tab:ad.tab,sel:ad.sel,t:ad.t}),'Göster 👆','sm pri'):''}</div></section>`;
 if(al.length)h+=card('',alertHTML(al),'alc');
 h+=`<div class="hero">${office(s)}</div>`;
 h+=`<p class="ofn"><b>${esc(O.n)}</b> · ${s.staff.length+1} kişi (sen + ${s.staff.length}) · ${s.staff.length}/${O.cap} masa dolu</p>`;
 h+=projCard(s);
 if(s.gig){const g=byId(GIGS,s.gig.id)||{n:'Teşvik evrakı',pay:0,wk:3};h+=card('💼 Yan iş',`${row('','',`${esc(g.n)}: ${s.gig.left} hafta kaldı${g.pay?` · ${money(g.pay)} gelecek`:''}. Bu sürede ${s.gig.staff?'ekip biraz yavaş':'sen yarı hızdasın'}.`)}`)}
 h+=card('Bu ay para',`${ln('Gelir (tahmini)',money(r),'pos')}${ln('Gider (tahmini)',money(c.total),'neg')}<div class="tot"><span>Net</span><b class="${r-c.total>=0?'pos':'neg'}">${r-c.total>=0?'+':''}${money(r-c.total)}</b></div>${btn('tab','para','Ayrıntı','ghost sm wide')}`);
 return h;
}
function projCard(s){
 const p=s.proj;
 if(!p)return card('Proje',`<p class="mut">Şu an bir proje yok. Ekip ve bilgisayar boşta bekliyor.</p>${btn('tab','proje','Yeni proje başlat','pri wide')}`,'hl');
 const pr=projProg(s);
 const phases=p.kind==='model'?['veri','egitim','test']:['gelistir','test'];
 const st=phases.map(x=>`<span class="${x===p.phase?'on':phases.indexOf(x)<phases.indexOf(p.phase)||p.phase==='hazir'?'ok':''}">${PHN[x]}</span>`).join('');
 let det='';
 if(p.kind==='model'){if(p.phase==='egitim')det=`Eğitime giden güç: <b>${num(trainTF(s))} TF</b> (${pct(s.share)}).`;else if(p.phase==='veri')det='Veri toplanıyor, temizleniyor. Araştırmacılar burada fark yaratır.';else if(p.phase==='test')det='Model test ediliyor. Ne kadar uzun test, o kadar az saçmalık.'}
 else det=`Teknik puan <b>${Math.round(p.T)}</b> · Tasarım puanı <b>${Math.round(p.D)}</b>`;
 if(p.phase==='hazir')return card('🎉 Yayına hazır',`<h3>${esc(projName(s))}</h3><p class="mut">Hazır. Sen onay vermeden yayınlanmaz.</p>${btn('relOpen',null,'Yayın onayı ver','pri wide big')}`,'hl rdy');
 return card('Proje',`<h3>${esc(projName(s))}</h3><div class="phs">${st}</div>${bar(pr,1,'var(--co)','lg')}<p class="mut">${det}<br>Kalan: yaklaşık ${weeksLeft(s)} hafta</p>`,'hl');
}

/* ---------- PROJE ---------- */
function tProje(){
 const s=S;let h='';
 if(s.proj)h+=projCard(s);
 else{
  h+=card('Yeni proje',`<p class="lead">Ne yapalım?</p>
  <button class="pick" data-a="newModel"><b>🧠 Model eğit</b><small>Yapay zekânın beynini büyüt. Daha büyük model = daha akıllı ürünler. Çok güç ister.</small></button>
  <button class="pick" data-a="newProd" ${s.model?'':'disabled'}><b>📦 Ürün geliştir</b><small>${s.model?'Modelinin üstüne belli bir kesime ürün yap: avukatlar, yazılımcılar, öğrenciler.':'Önce bir model eğitmelisin.'}</small></button>
  ${s.prods.some(p=>p.type!=='demo')?`<button class="pick" data-a="newUpd"><b>🔧 Ürünü güncelle</b><small>Eski ürünü yeni modele taşı, kullanıcıyı geri kazan. 5 hafta.</small></button>`:''}`,'hl');
 }
 if(s.models.length)h+=card('Modellerin',s.models.slice().reverse().map(m=>row(`<span class="big">🧠</span>`,`${esc(m.n)}${s.model===m||s.model&&s.model.v===m.v?' <em>kullanımda</em>':''}`,`${byId(MSIZE,m.size).n} · ${dateStr(m.w)}`,`<b class="scr">${m.q}</b>`)).join('')+`<p class="mut">Model puanı: en iyi rakip ${Math.round(rivalTop(s))} (${esc(s.rivals.slice().sort((a,b)=>b.q-a.q)[0].n)}).</p>`);
 const ps=s.prods.filter(p=>p.users>0||p.type!=='demo');
 if(ps.length)h+=card('Ürünlerin',ps.map(p=>{const T=byId(PTYPES,p.type)||{ic:'💬',n:'Açık demo'};return row(`<span class="big">${T.ic}</span>`,esc(p.n),`${esc(T.n)} · ${num(p.users)} kullanıcı · ${money(prodRev(s,p))}/ay${p.appeal<.6?' · <span class="warn">eskiyor</span>':''}`,`<b class="scr ${p.score>=7?'pos':p.score<4.5?'neg':''}">${sc1(p.score)}</b>`)}).join(''));
 return h;
}

/* ---------- EKİP ---------- */
function tEkip(){
 const s=S,O=OFFICES[s.office],nx=OFFICES[s.office+1];let h='';
 h+=card(`Ekip <small>${s.staff.length}/${O.cap} masa</small>`,row(avatar(s.f.look,{mood:'grin'}),esc(s.f.name)+' <em>kurucu</em>','Sen: her işi biraz yaparsın. Maaş yok, sadece geçim: 1.200 $/ay.','')+
  s.staff.map(p=>row(staffToon(p),`${esc(p.n)} <em>${ROLES[p.role].n}</em>`,`Yetenek ${p.sk}/10 · ${money(p.sal)}/ay · ${esc(p.q)}`,btn('fire',p.id,'Çıkar','sm ghost'))).join('')+
  (s.staff.length?`<div class="tot"><span>Toplam maaş</span><b>${money(salaries(s))}/ay</b></div>`:''));
 h+=card('İş başvuruları',`<p class="mut">Her ay yeni adaylar gelir. Maaşlar her ay sonunda kasadan çıkar.</p>`+s.cands.map(c=>row(staffToon(c),`${esc(c.n)} <em>${ROLES[c.role].n}</em>`,`Yetenek ${c.sk}/10 · ${money(c.sal)}/ay<br>${esc(ROLES[c.role].d)}`,btn('hire',c.id,'İşe al','sm',s.staff.length>=O.cap))).join('')+(s.staff.length>=O.cap?`<p class="tag warn">Ofis dolu. Daha çok kişi için taşın.</p>`:''),'',"hireCard");
 h+=card('Ofis',row(ICON('door'),esc(O.n),`${esc(O.d)}<br>Kira: ${money(O.rent)}/ay · ${O.cap} masa`,'')+(nx?row(ICON('rocket'),'Taşın: '+esc(nx.n),`${esc(nx.d)}<br>Kira ${money(nx.rent)}/ay · ${nx.cap} masa · Taşınma ve depozito ${money(nx.move)}`,btn('move',null,'Taşın','sm',s.cash<nx.move)):''));
 return h;
}

/* ---------- SUNUCU ---------- */
function tSunucu(){
 const s=S,tot=totalTF(s),need=needTF(s),sv=svc(s);let h='';
 h+=card('Hesaplama gücü',`<div class="kv"><div><span>Toplam güç</span><b>${num(tot)} TF</b></div><div><span>Kullanıcıların ihtiyacı</span><b>${num(need)} TF</b></div></div>
 <p class="mut">1 TF yaklaşık 2.000 kullanıcıya cevap verir. Güç yetmezse site yavaşlar, kullanıcı gider.</p>
 ${ln('Kullanıcılara giden',num(serveTF(s))+' TF')}${ln('Hizmet kalitesi',pct(sv),sv<.97?'neg':'pos')}${bar(sv,1,sv<.97?'var(--rd)':'var(--gr)','lg')}`,sv<.97&&users(s)>300?'hl':'');
 h+=card('Sunucu payı',`<p class="mut">Eğitim sürerken gücün ne kadarı eğitime gitsin? Kalanı kullanıcılara cevap verir. Eğitim yokken gücün tamamı kullanıcılara gider.</p><div class="seg s3">${SHARES.map(x=>`<button class="${s.share===x.v?'on':''}" data-a="share" data-v="${x.v}">${x.n}<small>${x.d}</small></button>`).join('')}</div>`);
 h+=card('GPU satın al',`<p class="mut">GPU kalıcıdır ama kargo ile gelir. Her GPU ayda barındırma ve elektrik parası ister.</p>`+hwAvail(s).map(x=>{const pr=hwPrice(s,x);const ns=BUYN.filter(n=>n*pr<=Math.max(s.cash,pr)).slice(-3);return row(ICON('gpu'),esc(x.n),`${x.tf} TF · ${money(pr)} · kargo ~${x.wk} hafta · ${money(x.host)}/ay barındırma`,`<div class="stp wrap">${ns.map(n=>btn('buy',x.id+':'+n,'+'+n,'sm',s.cash<n*pr)).join('')}</div>`)}).join('')+
  (s.deliv.length?`<h4>🚚 Yoldaki kargolar</h4>`+s.deliv.map(d=>ln(`${d.n} × ${byId(HW,d.id).n}`,`${d.left} hafta`)).join(''):''),'',"buyCard");
 h+=card('Bulut kirala',`<p class="mut">Hemen gelir, ay ay ödenir, istediğin an bırakırsın. Ama pahalı.</p>${row(ICON('cloud'),'Bulut paketi',`${CLOUD.tf} TF · ${money(CLOUD.p)}/ay · Şu an ${s.cloud} paket`,`<div class="stp">${btn('cloud','-1','−','sm ghost',s.cloud<=0)}${btn('cloud','1','+1','sm',s.cash<CLOUD.p)}</div>`)}`);
 h+=card('Boştaki gücü kirala',row(ICON('cash'),'Boş GPU\'ları kiraya ver',`Kullanıcıya ve eğitime gitmeyen güç başka şirketlere kiralanır: ${money(RENT_TF)}/TF/ay. Şu an boşta ~${num(idleTF(s))} TF.`,btn('rentOut',null,s.rentOut?'Açık':'Kapalı','sm '+(s.rentOut?'':'ghost'))));
 const own=HW.filter(x=>s.hw[x.id]).map(x=>ln(esc(x.n),`${num(s.hw[x.id])} adet · ${num(s.hw[x.id]*x.tf)} TF`)).join('');
 h+=card('Sahip olduğun donanım',own+ln('Barındırma ve elektrik',money(hostCost(s))+'/ay'));
 return h;
}

/* ---------- PARA ---------- */
function tPara(){
 const s=S,c=monthCost(s),r=monthRev(s);let h='';
 const rv=s.prods.filter(p=>p.users>0).map(p=>ln(esc(p.n),money(prodRev(s,p)))).join('')+(s.rentOut?ln('GPU kirası',money(idleTF(s)*RENT_TF)):'')+(s.grants.tf&&s.grants.tf.on?ln('TEKNOFON desteği',money(4000)):'');
 h+=card('Aylık hesap',`<h4>Gelir</h4>${rv||'<p class="mut">Henüz gelir yok.</p>'}<h4>Gider</h4>${ln('Geçimin',money(c.live))}${c.sal?ln(`Maaşlar (${s.staff.length} kişi)`,money(c.sal)):''}${c.rent?ln('Ofis kirası',money(c.rent)):''}${c.host?ln('GPU barındırma ve elektrik',money(c.host)):''}${c.cloud?ln('Bulut',money(c.cloud)):''}${c.loan?ln('Kredi faizi',money(c.loan)):''}
 <div class="tot"><span>Net</span><b class="${r-c.total>=0?'pos':'neg'}">${r-c.total>=0?'+':''}${money(r-c.total)}/ay</b></div><p class="mut">Kasa ${money(s.cash)} · ${runway(s)>=99?'kârdasın':'paran yaklaşık '+months(runway(s))+' yeter'}</p>`);
 h+=card('💼 Yan işler',`<p class="mut">Projeler sürerken ek iş alıp para kazanabilirsin. Aynı anda bir yan iş.</p>`+(s.gig?`<p class="tag">${esc((byId(GIGS,s.gig.id)||{n:'Evrak işi'}).n)}: ${s.gig.left} hafta kaldı</p>`:'')+s.gigs.map(id=>{const g=byId(GIGS,id);return row(ICON('pitch'),esc(g.n),`${esc(g.d)}<br><b>${money(g.pay)}</b> · ${g.wk} hafta · ${g.minStaff?'bir çalışanın gider':'sen yaparsın, hızın yarıya düşer'}`,btn('gig',id,'Al','sm',!!s.gig))}).join(''),'',"gigCard");
 /* destek ve yatırım */
 let f='';
 f+=row(P('hala',s),'Nermin Hala',s.hala?'Hala bir kez yardım etti. Bir daha istemek ayıp.':'Bir kez, 8 bin $. Karşılığında her ay arayacaksın.',btn('halaAsk',null,'İste','sm ghost',!!s.hala||!s.seen.intro));
 if(s.seen.tesvik!=null)f+=row(ICON('lobby'),'Yerli YZ Hamlesi',s.grants.yzh?(s.grants.yzh.wait>0?`Başvuru değerlendiriliyor: ${s.grants.yzh.wait} hafta`:'Teşvik alındı. Şart: 6 ayda en az 1 çalışan.'):'Başvurmadın.','');
 f+=row(ICON('lobby'),'TEKNOFON Ar-Ge desteği','12 ay boyunca ayda 4 bin $. Şart: en az 1 çalışan ve 6 aylık şirket.',s.grants.tf?`<span class="tag">${s.grants.tf.wait>0?s.grants.tf.wait+' hf':s.grants.tf.on?s.grants.tf.left+' ay':'bitti'}</span>`:btn('tfApply',null,'Başvur','sm',s.staff.length<1||s.w<24));
 f+=row(ICON('loan'),'Banka kredisi',`Aylık %3 faiz. Borç: ${money(s.loan)}. Çekebileceğin: ${money(loanCap(s))}`,`<div class="stp">${btn('loan',null,'Çek','sm ghost',loanCap(s)<=0)}${btn('repay',null,'Öde','sm ghost',s.loan<=0||s.cash<s.loan)}</div>`);
 h+=card('Destek ve kredi',f);
 const nr=nextRound(s);
 h+=card('Yatırımcılar',`<p class="mut">Şirketinin bir parçasını verip para alırsın. Payın: <b>%${Math.round(s.own*100)}</b></p>`+(nr?row(P(nr.who,s),esc(nr.n),`${money(nr.cash)} karşılığında %${Math.round(nr.eq*100)} pay.<br>Şart: ${esc(nr.reqT)} ${nr.req(s)?'✅':'❌'}`,btn('pitch',nr.id,'Sunum yap','sm',!pitchOk(s,nr)||s.w-s.pitchW<8)):'<p>Tüm turları tamamladın.</p>')+(s.flags.bubble?'<p class="tag warn">Piyasa çöktü: yatırımcılar kimseye para vermiyor.</p>':'')+(s.w-s.pitchW<8?`<p class="mut">Yeni sunum için ${8-(s.w-s.pitchW)} hafta bekle.</p>`:''));
 return h;
}

/* ---------- DÜNYA ---------- */
function tDunya(){
 const s=S,su=segUsers(s);let h='';
 const segs=SEGS.map(g=>{const sz=segSize(s,g.id),u=su[g.id]||0;return `<div class="sgr"><i>${g.ic}</i><div><b>${esc(g.n)}</b><small>${num(u)} kullanıcın / ${num(sz)} kişi · İstedikleri: ${esc(FOCI[g.pref].n)}</small>${bar(u,sz,'var(--bl)','sm')}</div></div>`}).join('');
 h+=card('Topluluklar',`<p class="mut">Hangi kesim seni kullanıyor? Her topluluk farklı bir şeye önem verir.</p>${segs}<div class="sgr hate"><i>${HATERS.ic}</i><div><b>${HATERS.n}</b><small>${num(haters(s))} kişi · ${esc(HATERS.d)}</small>${bar(s.impact,100,'var(--rd)','sm')}</div></div>`);
 h+=card('Y akışı',s.yp.slice(0,8).map(y=>`<div class="yp"><div class="pp">${P(y.who,s)}</div><div><b>${esc(nm(y.who))}</b><p>${esc(y.t)}</p></div></div>`).join('')||'<p class="mut">Kimse senden bahsetmiyor. Henüz.</p>');
 h+=card('Rakipler',s.rivals.slice().sort((a,b)=>b.q-a.q).map(r=>row(rivalLogo(r.id,'rlg'),esc(r.n),`${esc(nm(r.ceo))} · model: ${esc(r.model)}`,`<b class="scr">${Math.round(r.q)}</b>`)).join('')+(s.model?row(logo(s.co.logo),esc(s.co.name)+' <em>sen</em>',`model: ${esc(s.model.n)}`,`<b class="scr">${s.model.q}</b>`):''));
 h+=card('Haberler',s.news.slice(0,8).map(n=>`<div class="nwi"><small>${dateStr(n.w)}</small><p>${esc(n.t)}</p></div>`).join('')||'<p class="mut">Henüz haber yok.</p>');
 return h;
}
const nm=id=>id==='sen'?(S?S.f.name:'Sen'):(NPC[id]?NPC[id].n:id);
const rl=id=>id==='sen'?(S?S.co.name+' kurucusu':''):(NPC[id]?NPC[id].r:'');
G.nm=nm;G.rl=rl;
