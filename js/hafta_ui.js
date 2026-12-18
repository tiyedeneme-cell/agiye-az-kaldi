/* AGI'ye Az Kaldı — Deney 4-5 arayüzü: dört çubuk, enerjin ve makinen, veri deposu, model tarifi, kira. */
'use strict';
if(G.HFT){

/* ---------- üst şerit: dört çubuk ---------- */
let LASTM=null;
const mCol=v=>v<25?'var(--rd)':v<50?'var(--ye)':'var(--gr)';
function metPills(s){
 hInit(s);const M=s.m4,D=s.mD||{},prev=LASTM;LASTM=Object.assign({},M);
 return MET.map(x=>{const v=Math.round(M[x.id]),d=Math.round(D[x.id]||0),pv=prev?Math.round(prev[x.id]):v;
  const fl=pv!==v?(v>pv?' fu':' fd'):'';
  return `<button class="pill mt${v<25?' lo':''}${fl}" data-a="mInfo" data-v="${x.id}" aria-label="${esc(x.n)}">${pv!==v?`<i class="mpop ${v>pv?'pos':'neg'}">${v>pv?'+':'−'}${Math.abs(v-pv)}</i>`:''}<span class="chv" aria-hidden="true">▾</span><span class="mh"><i>${x.ic}</i><b>${v}</b>${d&&v<100?`<em class="${d>0?'pos':'neg'}">${d>0?'▲':'▼'}${Math.abs(d)}</em>`:''}</span><span class="mn">${x.n}</span>${bar(v,100,mCol(v),'sm')}</button>`}).join('');
}
/* iş kartının alt satırı: bu işte kim çalışıyor, haftada kaç saat. Kişileri işlere buradan atarsın */
const LASTJ={};
function jFlow(s,key,val,kind){
 const p=LASTJ[key];LASTJ[key]=val;
 const pop=p!=null&&val>p+.5?`<i class="jpop">+${Math.round(val-p)}</i>`:'';
 const on=(curJob(s)||{}).k===kind;
 return on?`${pop}<span class="jfl" style="--cc:${CAT[jobCat(s,kind)].c}">+${isGucu(s,kind)}/hf</span>`:pop;
}
/* iş kartının kenar rengi: kategorisi */
const catCls=(s,k)=>' cat-'+jobCat(s,k);
function jWho(s,kind){
 const on=(curJob(s)||{}).k===kind;
 const c=CAT[jobCat(s,kind)];
 const pos=queue(s).findIndex(x=>x.k===kind)+1;
 return `<div class="jwho">${on?`<span class="jme">👤 Şimdi bu işte <b style="color:${c.c}">${c.ic} +${isGucu(s,kind)}/hf</b></span>`:`<span class="mut">👤 Sırada ${pos}.</span>${btn('isSec',kind,'↑ Şimdi','sm')}`}</div>`;
}
G.jWho=jWho;
/* yeni iş: şimdi mi başladı, sıraya mı girdi */
function qToast(s,k){const Q=queue(s),i=Q.findIndex(x=>x.k===k),x=Q[i];if(!x)return;toast(i===0?`👤 Şimdi: ${x.ic} ${x.n}`:`📋 Sıraya girdi: ${x.ic} ${x.n} (${i+1}.)`)}
G.jFlow=jFlow;
const _renderTop=renderTop;
/* zamanı başlat düğmesinin alt yazısı: garajda 'Ekip bekliyor' değil, şu an ne yaptığın */
const _renderPlay=renderPlay;
renderPlay=G.renderPlay=function(){_renderPlay();const s=S;if(!s||s.run)return;const sm=$('#endBtn small');if(sm){const J=curJob(s);sm.textContent=`${J?J.ic+' '+J.n:'Boştasın'} · ${weekStr(s.w)}`}};
/* saat kutusu: para gibi bir kaynak, para kutusunun yanında. Dokununca saatin ne olduğu anlatılır */
function saatBox(s){const J=curJob(s);return `<button class="tc hb" id="saatBox" data-a="saatInfo" aria-label="Saat" style="box-shadow:inset 0 -4px 0 ${J?CAT[J.cat].c:'var(--rd)'},var(--sh1)"><b>🕐 ${fSaat(s)}/hf</b><span>${acildi(s,'tempo')?tempo(s).n:'saat'}</span></button>`}
G.renderTop=renderTop=function(){_renderTop();const k=$('#kpis');if(k&&S){k.classList.add('m4k');k.innerHTML=metPills(S);if(MOPEN)mMenu()}
 const cb=$('#cashBox');if(cb&&S&&!$('#saatBox'))cb.insertAdjacentHTML('beforebegin',saatBox(S));
 /* para kutusu: kaç ay yeteceği değil, haftada ne kadar gittiği */
 const c=$('#cashBox span');if(c&&S){const n=Math.round((monthRev(S)-monthCost(S).total)/WPM);c.textContent=`${n>=0?'+':'−'}${money(Math.abs(n))}/hf`;c.className=n<0&&runway(S)<3?'warn':''}};

/* ---------- sen ve makinen: haftanın iki gücü. İnsan işi 🕐 saatle, makine işi ⚙️ ile ---------- */
function nextSize(s){const L=MSIZE.filter(z=>canModel(s,z));return (L.length?L[L.length-1]:MSIZE[0]).id}
function ellerCard(s){
 hInit(s);const J=curJob(s),O=openJobs(s),m=s.mp,tr=m&&m.phase==='egitim';
 const er=(ic,n,v,right,cls)=>`<div class="er${cls?' '+cls:''}"><i>${ic}</i><b>${n}</b><span>${v}</span>${right||''}</div>`;
 const U=ust(s);
 let h=`<div class="ecap"><b>Sen</b><span>🕐 ${fSaat(s)}/hf</span></div>`;
 if(acildi(s,'ust'))h+=`<div class="ustr">${Object.keys(CAT).map(c=>{const u=U[c],k=CAT[c];return `<div class="ust" style="--cc:${k.c}"><b>${k.ic} ${u.l}</b><i><i style="width:${(100*u.x/ustNeed(u.l)).toFixed(0)}%"></i></i></div>`}).join('')}</div>`;
 const Q=queue(s),D=plan(s,1).done||{},eta=k=>D[k]!=null?` · ~${D[k]} hf`:'';
 if(!J)h+=er('🙌','Boştasın','<span class="neg">saatlerin boşa gidiyor</span>','','bos');
 else h+=`<div class="qh">Şimdi</div>`+er(CAT[J.cat].ic,esc(J.n),`<span style="color:${CAT[J.cat].c}">+${isGucu(s,J.k)}/hf</span>${eta(J.k)}`,'','on');
 if(Q.length>1)h+=`<div class="qh">Sırada · biri bitince sıradaki başlar</div>`+Q.slice(1).map((x,i)=>er(`<span class="qn">${i+2}</span>`,`${CAT[x.cat].ic} ${esc(x.n)}`,`<span class="mut">${eta(x.k).replace(' · ','')}</span>`,btn('isSec',x.k,'↑ Şimdi','sm ghost'),'bos')).join('');
 if(acildi(s,'tempo'))h+=`<div class="tmp" role="group" aria-label="Tempo">${Object.keys(TEMPO).map(k=>{const x=TEMPO[k];return `<button class="${s.tempo===k?'on':''}" data-a="tempo" data-v="${k}" aria-pressed="${s.tempo===k}"><b>${x.n}</b><small>🕐 ${x.h} · 🏠 ${x.aile>0?'+':'−'}${Math.abs(x.aile)}</small></button>`}).join('')}</div>`;
 h+=`<div class="ecap"><b>Makinen</b><span>⚙️ ${num(Math.round(totalTF(s)*s.share*MK))}/hf</span></div>`;
 const mk=num(mkRate(s)),ko=kiraOn(s);
 if(ko){const k=s.kira;h+=er('⚙️','Makine',`🔑 ${Math.ceil((k.until-s.w)/WPM)} ay · +${money(k.tf*k.rate)}/ay`,'','kir')}
 if(tr)h+=er('⚙️','Makine',`+${mk} ⚙️`,'','on')+bar(m.work*MK,recipe(s,m).w,'var(--bl)','sm');
 else if(!ko)h+=er('⚙️','Makine',`<span class="neg">boşta</span>`,kiraTF(s)>0&&acildi(s,'kira')?btn('tab','sunucu','💸 Kirala','sm ghost'):'');
 return card('',h,'eller','eller');
}
function aileCard(s){
 hInit(s);const L=s.aileMsg.slice(0,5);
 const body=L.length?L.map(m=>`<div class="yp aw"><div class="pp">${P(m.who,s)}</div><div><b>${esc(nm(m.who))}</b><p>${esc(m.t)}</p></div></div>`).join(''):'<p class="mut">Grup sessiz. Annen "son görülme"ne bakıyor.</p>';
 return card('👨‍👩‍👧 Aile grubu',body,'aileg');
}
G.ellerCard=ellerCard;G.aileCard=aileCard;
/* yayın onayı (model): test yok, hata oranı yok. Puan ve araştırma görünür */
const _relModal=relModal;
relModal=G.relModal=function(keep){
 const s=S,p=readyP(s);
 if(!p||p.kind!=='model')return _relModal(keep);
 RP={p,price:'frem',name:''};
 const Z=byId(MSIZE,p.size),P=qParts(s,p);
 modal(`<h2>🚀 Yayınla</h2><h3>${esc(projName(s,p))}${P.F.length?` ${P.F.map(f=>f.ic).join('')}`:''}</h3>
 <p class="mq">🧠 <b>${qSee(s)?qPred(s,p)+'</b>/'+Z.cap:'?</b>'}</p>
 <div class="mrow">${btn('relBack',null,'Vazgeç','ghost')}${btn('relGo',null,'Yayınla!','pri')}</div>`,'pm',keep);
};
ACT.relBack=()=>{const s=S,p=readyP(s);if(p&&p.kind==='model')p.phase='cila';RP=null;closeModal();render()};
ACT.isSec=v=>{const s=S;if(setJob(s,v)){sfx('tap');const j=curJob(s);toast(`👤 Sen → ${j.ic} ${j.n}`);render()}};
function tempoBtns(s){return `<div class="tmp">${Object.keys(TEMPO).map(k=>{const x=TEMPO[k];return `<button class="${s.tempo===k?'on':''}" data-a="tempo" data-v="${k}"><b>${x.n}</b><small>🕐 ${x.h} · 🏠 ${x.aile>0?'+':'−'}${Math.abs(x.aile)}</small></button>`}).join('')}</div>`}
ACT.saatInfo=()=>{const s=S,J=curJob(s);
 modal(`<h2>🕐 Saatin</h2>
 <p class="sbig"><b>${fSaat(s)}</b> saat bu hafta${J?` → ${J.ic} ${esc(J.n)}`:''}</p>
 <ul class="sli">
 <li>Her iş saatle ölçülür: <b>🗂️ Veri seti 80 saat</b>, yani normal tempoda 2 hafta.</li>
 <li>Aynı anda tek işte çalışırsın. Saatlerin o işe gider, diğer işler bekler.</li>
 <li>Olaylar saat alır ya da verir: <b>🕐 −8</b>.</li>
 ${acildi(s,'tempo')?'<li>Tempoyu sen seçersin. Çok çalışırsan evdekiler seni göremez.</li>':''}</ul>
 ${acildi(s,'tempo')?tempoBtns(s):''}
 ${btn('close',null,'Tamam','pri wide')}`)};
ACT.tempo=v=>{const s=S;if(!TEMPO[v])return;s.tempo=v;delete s.mesai;sfx('tap');const x=TEMPO[v];toast(`${x.n}: 🕐 ${x.h} · 🏠 ${x.aile>0?'+':'−'}${Math.abs(x.aile)}/hf`);render();if($('#modal:not([hidden]) .sli'))ACT.saatInfo()};
ACT.mRel=()=>{const s=S;if(mRelease(s)){sfx('tap');ACT.relOpen('m')}};

/* makineni kiraya ver: fiyat imzada sabitlenir */
function kiraCard(s){
 if(!acildi(s,'kira'))return '';
 if(kiraOn(s)){const k=s.kira,ay=Math.ceil((k.until-s.w)/WPM);
  return card('⚙️ Makinen kirada',row(ICON('cash'),`${MKH(k.tf)} · ${money(k.tf*k.rate)}/ay`,`${ay} ay kaldı`,btn('kiraBoz',null,`Boz (−${money(2*k.tf*k.rate)})`,'sm ghost')))}
 const tf=kiraTF(s);
 return card('⚙️ Makineni kirala',tf>0?[1,6].map(ay=>row(ICON('cash'),`${ay} ay`,`<b>${money(tf*kiraRate(s,ay))}/ay</b> · ${MKH(tf)}`,btn('kira',ay,'Kirala','sm'))).join(''):'<p class="mut">Kiralanacak kart yok.</p>');
}
G.kiraCard=kiraCard;
ACT.kira=v=>{if(kiraStart(S,+v)){sfx('cash');toast('⚙️ Makinen kirada');render()}else sfx('no')};
ACT.kiraBoz=()=>{const c=kiraBoz(S);if(c){sfx('no');toast('Sözleşme bozuldu −'+money(c));render()}};

/* model kartı: ⚙️ makine eğitir, sen 🔬 araştırma saati biriktirirsin. Puan araştırmadan çıkar */
const _projCard=projCard;
/* model kartı üç soruya cevap verir:
   1) yayınlanınca kaç puan alır, bu boyutta en fazla kaç olur  2) puan nereden geliyor  3) hazır olması için ne bekliyor */
G.projCard=projCard=function(s,p){
 if(p.kind!=='model'||!(p.phase==='egitim'||p.phase==='bekle'||p.phase==='cila'))return _projCard(s,p);
 const R=recipe(s,p),w=Math.min(R.w,p.work*MK),Z=byId(MSIZE,p.size),q=qPred(s,p),P=qParts(s,p),cila=p.phase==='cila',mDone=p.phase!=='egitim';
 const src=[`📐 ${esc(Z.n)} ${P.boy}`,`${P.D.ic} ${esc(P.D.n)} +${P.veri}`,...P.F.map(f=>`${f.ic} ${esc(f.n)} +${Math.round(P.cap*f.q)}`)].join(' · ');
 const step=(ic,ad,pr,val,done,who)=>`<div class="ms${done?' ok':''}"><span class="msi">${done?'✓':ic}</span><span class="msn">${ad}</span><div class="tb"><i style="width:${(100*Math.min(1,pr)).toFixed(1)}%"></i></div><b class="msv">${val}</b>${who||''}</div>`;
 const who=(k,cat,done)=>{if(done)return '';const on=(curJob(s)||{}).k===k,pos=queue(s).findIndex(x=>x.k===k)+1;return on?`<span class="msw" style="color:${CAT[cat].c}">👤 +${isGucu(s,k)}/hf</span>`:`<span class="msq">${pos}.</span>${btn('isSec',k,'↑','sm')}`};
 const kalan=[!mDone,p.r<p.R,p.e<p.E].filter(Boolean).length;
 const see=qSee(s),src2=see?src:[`📐 ${esc(Z.n)}`,`${P.D.ic} ${esc(P.D.n)}`,...P.F.map(f=>`${f.ic} ${esc(f.n)}`)].join(' · ');
 return card('🧠 Model',`<h3>${esc(projName(s,p))}</h3>
 ${see?`<div class="mhd"><div><small>Yayınlanınca</small><b>🧠 ${q}</b></div><div class="mcap"><small>${esc(Z.n)} model en fazla</small><b>${P.cap}</b></div></div>`:`<div class="mhd"><div><small>Yayınlanınca</small><b>🧠 ?</b></div></div>`}
 <p class="msrc">${src2}</p>
 <div class="mlist"><small>Hazır olması için</small>
 ${step('⚙️','Makine eğitimi',w/R.w,mDone?'':`${weeksLeft(s,p)} hf`,mDone)}
 ${step('🔬','Araştırma',p.r/p.R,`${Math.round(p.r)}/${p.R}`,p.r>=p.R,who('mr','ars',p.r>=p.R))}
 ${step('🛠️','Mühendislik',p.e/p.E,`${Math.round(p.e)}/${p.E}`,p.e>=p.E,who('me','muh',p.e>=p.E))}</div>
 ${cila?btn('mRel',null,see?`🚀 Yayınla · 🧠 ${q}`:'🚀 Yayınla','pri wide'):`<button class="b wide" disabled>🚀 ${kalan} iş kaldı</button>`}`,'hl'+(cila?' rdy':''));
};
/* ---------- araştırma ağacı: her düğüm bir 🔬 işi; bitince modellerine eklenebilecek bir özellik açar ---------- */
function treeCard(s){
 const T=tree(s),O=treeOpen(s),D=T.done.map(id=>TREE.find(n=>n.id===id));
 const gain=n=>n.feat?`${FEAT[n.feat].ic} ${FEAT[n.feat].n}`:n.etki;
 let h='';
 if(T.job){const n=TREE.find(x=>x.id===T.job.id);h+=`<h3>🧪 ${esc(n.n)} <span class="mut">→ ${gain(n)}</span></h3>${bar(T.job.prog,T.job.boy,CAT.ars.c,'lg')}<p class="eta">🔬 ${Math.round(T.job.prog)}/${T.job.boy} ${jFlow(s,'r',T.job.prog,'r')}</p>${jWho(s,'r')}`}
 if(!T.job)h+=O.length?O.map(n=>row(`<span class="big">🧪</span>`,esc(n.n),`🔬 ${n.boy} → ${gain(n)}`,btn('trStart',n.id,'Başla','sm'))).join(''):'<p class="mut">Şimdilik açık bir konu yok.</p>';
 if(D.length)h+=`<div class="tdone">${D.map(n=>`<span>✓ ${n.feat?FEAT[n.feat].ic:'⚙️'} ${esc(n.n)}</span>`).join('')}</div>`;
 return card('🔬 Araştırma',h,'cat-ars','treeCard');
}
G.treeCard=treeCard;
ACT.trStart=v=>{const s=S;if(treeStart(s,v)){sfx('buy');qToast(s,'r');render()}else sfx('no')};
/* ---------- veri seti: kaynak + boyut = iş ---------- */
const stars=n=>'⭐'.repeat(n);
const dsChip=(x,on,act,i)=>`<button class="dsc${on?' on':''}"${act?` data-a="${act}" data-v="${i}"`:' disabled'}><i>${DSRC[x.src].ic}</i><b>🗂️ ${x.n}</b><small>${stars(DSRC[x.src].st)}</small></button>`;
function dsCard(s,ofis){
 hInit(s);const j=s.vjob;
 if(j){const D=DSRC[j.src],P=plan(s,1);
  return card('🗂️ Veri seti',`<h3>${D.ic} ${D.n} · 🗂️ ${j.n}</h3>${bar(j.prog,j.need,'var(--co)','lg')}<p class="eta">🛠️ ${Math.round(j.prog)}/${j.need} ${jFlow(s,'v',j.prog,'v')}${P.vDone!=null?` · ⏱️ ~${P.vDone} hafta`:''}</p>${jWho(s,'v')}`,'hl job cat-muh','dsCard')}
 if(ofis||!s.vsets.length)return '';
 return card('🗂️ Veri setlerin',`<div class="dsl">${s.vsets.map(x=>dsChip(x)).join('')}</div>`,'','dsCard');
}
/* yeni proje: veri seti hazırlamak senin işin (🕐), model eğitmek makinenin (⚙️) */
const _tProje=tProje;
G.tProje=tProje=function(){const s=S,h=_tProje();if(s.vjob)return h;const k='<button class="pick"',i=h.indexOf(k);
 const b=`<button class="pick" data-a="dsNew"><b>🗂️ Veri seti hazırla</b><small>🕐 Sen çalışırsın</small></button>`;
 return i<0?h:h.slice(0,i)+b+h.slice(i)};
G.dsCard=dsCard;
const _projCards=projCards;
G.projCards=projCards=function(s,ofis){return dsCard(s,ofis)+_projCards(s,ofis)+(ofis||!acildi(s,'agac')?'':treeCard(s))};
let NDS=null;
function dsModal(keep){
 const s=S;hInit(s);const Zs=dsSizes(s),nk=Zs.filter(z=>canModel(s,z));
 if(!NDS)NDS={src:'wiki',size:(nk.length?nk[nk.length-1]:Zs[0]).id};
 if(!Zs.some(z=>z.id===NDS.size))NDS.size=Zs[Zs.length-1].id;
 if(!dsOpen(s,NDS.src))NDS.src='wiki';
 const D=DSRC[NDS.src],n=dNeed(NDS.size),c=dsCost(s,NDS.src,n),fit=n<=D.max,ok=fit&&s.cash>=c.usd;
 modal(`<h2>🗂️ Veri seti hazırla</h2>
 <div class="opts ${acildi(s,'forum')?'o3':''}">${Object.keys(DSRC).filter(k=>k==='wiki'||acildi(s,'forum')).map(k=>{const x=DSRC[k],cc=dsCost(s,k,n),no=n>x.max,lk=!dsOpen(s,k);return `<button class="opt ${NDS.src===k?'on':''}" data-a="dsSet" data-v="src|${k}"${lk?' disabled':''}><b>${x.ic} ${x.n}</b><small>${stars(x.st)}</small>${lk?`<small>🔒 🗣️ ${x.itb}</small>`:no?`<small class="neg">🗂️ en çok ${x.max}</small>`:`<small><b>🕐 ${cc.el}</b></small>${cc.usd?`<small>💸 ${money(cc.usd)}</small>`:''}${x.risk?'<small>⚖️ dava riski</small>':''}`}</button>`}).join('')}</div>
 ${Zs.map((z,i)=>{const nn=dNeed(z.id);return `<button class="pick ${NDS.size===z.id?'on':''}" data-a="dsSet" data-v="size|${z.id}"><b>🗂️ ${nn}</b><small>${canModel(s,z)?'':'🚚 '}🧠 ${esc(z.n)} model için</small></button>`}).join('')}
 <div class="mrow">${btn('close',null,'Vazgeç','ghost')}${btn('dsGo',null,'Başla','pri',!ok)}</div>`,'pm',keep);
}
G.dsModal=dsModal;
/* ne kadar sürer: senin saatinle kaç hafta, şu an yaptığın iş beklerse onu da söyle */
function enLine(s,cost){const h=Math.max(1,tempo(s).h),w=Math.ceil(cost/h),J=curJob(s);
 return `<p class="enl"><b>🕐 ${cost}</b> → <b>~${w} hf</b>${J?` <small>${J.ic} ${esc(J.n)} bekler</small>`:''}</p>`}
G.enLine=enLine;
ACT.dsNew=()=>{if(S.vjob)return;NDS=null;dsModal()};
ACT.dsSet=v=>{const [k,x]=v.split('|');NDS[k]=x;dsModal(true)};
ACT.dsGo=()=>{const s=S;if(dsStart(s,NDS.src,dNeed(NDS.size))){closeModal();sfx('buy');qToast(s,'v');render();if(s.tut)pointAdvice()}else sfx('no')};

/* model aç: veri seti senden, güç makineden */
modelModal=G.modelModal=function(keep){
 const s=S;hInit(s);if(!NM)NM={size:nextSize(s),data:'wiki',set:-1,feat:featOpen(s).slice()};if(!NM.feat)NM.feat=[];
 const FO=featOpen(s);
 const nOk=MSIZE.filter(z=>canModel(s,z)).length,nxt=MSIZE[nOk],nd=dNeed(NM.size);
 if(NM.set<0||!s.vsets[NM.set]||s.vsets[NM.set].n<nd)NM.set=dsFit(s,NM.size);
 const ok=NM.set>=0;
 modal(`<h2>🧠 Model eğit</h2>
 ${MSIZE.slice(0,nOk).map(z=>{const R=recipe(s,{kind:'model',size:z.id});return `<button class="pick ${NM.size===z.id?'on':''}" data-a="nmSet" data-v="size|${z.id}"><b>${esc(z.n)}${qSee(s)?` <em>en fazla ${z.cap} puan</em>`:''}</b><small class="rcp"><span class="${canData(s,z.id)?'pos':'neg'}">🗂️ ${R.v}</span> · ⚙️ ${num(R.w)} · 🔬 ${R.R+NM.feat.reduce((a,f)=>a+FEAT[f].ars,0)} · 🛠️ ${R.E+NM.feat.reduce((a,f)=>a+FEAT[f].muh,0)}</small></button>`}).join('')}
 ${nxt?`<button class="pick" disabled><b>🔒 ${esc(nxt.n)}</b><small>⚙️ ${num(nxt.minTF*MK)}/hf güç gerekir</small></button>`:''}
 <div class="dsl">${s.vsets.length?s.vsets.map((x,i)=>x.n>=nd?dsChip(x,i===NM.set,'nmSet','set|'+i):dsChip(x)).join(''):''}</div>
 ${FO.length?`<div class="fsel">${FO.map(f=>{const x=FEAT[f],on=NM.feat.includes(f);return `<button class="${on?'on':''}" data-a="nmFeat" data-v="${f}" aria-pressed="${on}"><b>${x.ic} ${x.n}</b><small>${x.ars?`🔬 +${x.ars}`:''}${x.ars&&x.muh?' · ':''}${x.muh?`🛠️ +${x.muh}`:''}${x.q?(qSee(s)?` · 🧠 +${Math.round(byId(MSIZE,NM.size).cap*x.q)}`:' · 🧠 ↑'):''}</small></button>`}).join('')}</div>`:''}
 ${ok?'':`<p class="dep2"><span class="neg">🗂️ ${nd} lazım</span></p>`}
 <div class="mrow">${btn('close',null,'Vazgeç','ghost')}${ok?btn('nmGo',null,'Eğitime başla','pri'):btn('nmDs',null,'🗂️ Veri seti hazırla','pri',!!s.vjob)}</div>`,'pm',keep);
};
ACT.nmSet=v=>{const [k,x]=v.split('|');if(k==='set')NM.set=+x;else NM[k]=x;modelModal(true)};
ACT.nmFeat=v=>{const i=NM.feat.indexOf(v);if(i<0)NM.feat.push(v);else NM.feat.splice(i,1);sfx('tap');modelModal(true)};
ACT.nmGo=()=>{if(startModel(S,NM.size,NM.data,NM.set,NM.feat)){NM=null;closeModal();sfx('buy');toast('⚙️ Makine eğitmeye başladı');render();if(!S.seen.tutModel){S.seen.tutModel=S.w;BUSY=true;showEvent('tutModel',()=>{BUSY=false;render();if(S.tut)pointAdvice()})}else if(S.tut)pointAdvice()}else sfx('no')};
ACT.nmDs=()=>{closeModal();NDS={src:'wiki',size:NM.size};if(dNeed(NM.size)>DSRC.wiki.max)NDS.src='forum';dsModal()};

/* Ofis: sen ve makinen ikinci sütunun başına, aile grubu en sona */
const _tOfis=tOfis;
G.tOfis=tOfis=function(){const s=S;hInit(s);const h=_tOfis().replace(/<section class="adv">[\s\S]*?<\/section>/,'').replace(/<p class="mut kmute">[\s\S]*?<\/p>/,''),k=CL(2),i=h.indexOf(k);
 return (i<0?ellerCard(s)+h:h.slice(0,i)+k+ellerCard(s)+h.slice(i+k.length))+aileCard(s)};

/* ---------- yan işler ---------- */
const _gigCard=gigCard;
G.gigCard=gigCard=function(s){
 if(!s.gig||s.gig.staff)return s.gig?_gigCard(s):'';
 const g=s.gig,D=gigDef(g.id);
 return card('💼 Yan iş',`<h3>${esc(D.n)}</h3>${bar(g.prog||0,D.wk,'var(--co)','lg')}<p class="eta">${CAT[jobCat(s,'g')].ic} ${Math.round((g.prog||0)*SAAT)}/${D.wk*SAAT} ${jFlow(s,'g'+g.id,(g.prog||0)*SAAT,'g')} · ⏱️ ~${g.left} hafta${D.pay?` · 💰 ${money(gigPay(s,D))}`:''}</p>${jWho(s,'g')}`,'hl job'+catCls(s,'g'));
};
function gigList(s){
 const busy=!!s.gig||s.kBan>s.w;
 const rows=s.gigs.map(id=>{const D=byId(GIGS,id);if(!D)return '';const rw=GRW[id]||{};
  const ex=(rw.itb?` · 🗣️ +${rw.itb}`:'')+(rw.inc?` · 🔥 +${rw.inc}`:'')+(rw.veri?' · ⭐':'');
  if(D.minStaff)return row(ICON('pitch'),esc(D.n),`💰 ${money(gigPay(s,D))} · 👤 ${D.wk} hf`,btn('gig',id,'Al','sm',!!s.gig));
  const c=CAT[GCAT[id]||'muh'];return row(`<span class="big">${c.ic}</span>`,esc(D.n),`💰 ${D.pay?money(gigPay(s,D)):'0'} · ${c.ic} ${D.wk*SAAT}${ex}`,btn('gig',id,'Al','sm',busy))}).join('');
 if(!acildi(s,'yanis'))return ellerCard(s);
 return ellerCard(s)+card('💼 Yan işler',(rows||'<p class="mut">Ay sonunda yeni teklifler gelir.</p>'),'','gigCard');
}
G.gigList=gigList;
ACT.gig=v=>{const s=S;if(!startGig(s,v)){sfx('no');return}
 sfx('buy');qToast(s,'g');render();if(!s.run&&s.tut)pointAdvice()};
/* çubuğa dokununca: yalnızca o çubuğu şu an ne etkiliyor. Her hafta olanlar üstte, son değişenler altta */
function mDrivers(s,k){const L=[];
 if(k==='aile'){const T=tempo(s);L.push([`🕐 Tempo: ${T.n}`,T.aile]);if(s.flags.garajKira)L.push(['🏠 Garaja kira ödüyorsun',0]);if(s.kBan>s.w)L.push([`🤝 Akşamların evde (${s.kBan-s.w} hf)`,0])}
 if(k==='inc'){if(!s.office)L.push(['⏳ Garajda bir hafta daha',-1]);if(runway(s)<2&&s.cash<4000)L.push(['💸 Para bitiyor',-2])}
 return L}
let MOPEN=null;
function mMenu(){
 let el=$('#mmenu');if(!el){el=document.createElement('div');el.id='mmenu';const k=$('#kpis');k.parentNode.insertBefore(el,k.nextSibling)}
 const s=S,k=MOPEN;if(!k||!s){el.hidden=true;el.innerHTML='';document.querySelectorAll('#kpis .pill.mt').forEach(b=>b.classList.remove('open'));return}
 const x=MET.find(m=>m.id===k),D=mDrivers(s,k),H=(s.mH||[]).filter(h=>h.k===k).slice(0,5);
 const sg=v=>v===0?'':`<b class="${v>0?'pos':'neg'}">${v>0?'+':'−'}${num(Math.abs(Math.round(v)))}</b>`;
 el.innerHTML=`<div class="mmh"><i>${x.ic}</i><b>${x.n}</b><em>${Math.round(s.m4[k])}</em></div>
 ${D.length?`<div class="mms">Her hafta</div>${D.map(d=>`<div class="mmr"><span>${esc(d[0])}</span>${d[1]?`<em>${sg(d[1])}<small>/hf</small></em>`:''}</div>`).join('')}`:''}
 ${H.length?`<div class="mms">Son değişenler</div>${H.map(h=>`<div class="mmr"><span>${esc(h.why)} <small>${h.w+1}. hf</small></span><em>${sg(h.v)}</em></div>`).join('')}`:''}
 ${!D.length&&!H.length?'<div class="mmr mut">Şu an hiçbir şey etkilemiyor.</div>':''}`;
 el.hidden=false;document.querySelectorAll('#kpis .pill.mt').forEach(b=>b.classList.toggle('open',b.dataset.v===k));
}
ACT.mInfo=v=>{MOPEN=MOPEN===v?null:v;sfx('tap');mMenu()};
document.addEventListener('click',e=>{if(MOPEN&&!e.target.closest('#mmenu')&&!e.target.closest('[data-a="mInfo"]')){MOPEN=null;mMenu()}},true);

/* ---------- başlangıçta karakter: geçmişin ustalığını belirler ---------- */
G.BGS={
 yaz:{ic:'💻',n:'Yazılımcı',ust:{muh:3,ars:1,tan:1}},
 aka:{ic:'🎓',n:'Akademisyen',ust:{muh:1,ars:3,tan:1}},
 sat:{ic:'🤝',n:'Satışçı',ust:{muh:1,ars:1,tan:3}}
};
/* ilk oyunda karakter yok: herkes Yazılımcı başlar. Oyunu bir kez bitirince (herhangi bir son) seçim açılır */
{const _rc=renderCreate;renderCreate=G.renderCreate=function(keep){_rc(keep);const N=NEW;if(!N||N.step!==0)return;if(!N.bg)N.bg='yaz';if(!CFG.karakter)return;
 const r=document.querySelector('#screen [data-a="cRand"]');if(!r)return;
 r.insertAdjacentHTML('beforebegin',`<h4>Geçmişin</h4><div class="bgs">${Object.keys(BGS).map(k=>{const b=BGS[k];return `<button class="${N.bg===k?'on':''}" data-a="cSet" data-v="bg|${k}" aria-pressed="${N.bg===k}"><b>${b.ic} ${b.n}</b><small>${Object.keys(CAT).map(c=>`${CAT[c].ic} ${b.ust[c]}`).join(' · ')}</small></button>`}).join('')}</div>`)}}
{const _se=showEnding;showEnding=G.showEnding=function(...x){const r=_se(...x);if(!CFG.karakter){CFG.karakter=1;saveCfg();setTimeout(()=>toast('🎭 Yeni oyunda geçmişini seçebilirsin: 💻 🎓 🤝'),600)}return r}}
{const _l=launch;launch=G.launch=function(){const bg=CFG.karakter&&NEW&&NEW.bg||'yaz';_l();if(!S)return;const U=ust(S),B=BGS[bg];for(const c in B.ust)U[c].l=B.ust[c];S.bg=bg;render()}}
/* ---------- Kaan Hoca: anlatır, oynamaz ---------- */
/* Parmak yalnız ilk turda: veri seti → zaman → makine → yayın. Her adım bir kez gösterilir, sonra bir daha söylenmez.
   İlk model yayınlanınca parmak biter; Kaan bundan sonra yalnız yeni açılan şeyi bir kez anlatır (ac_* olayları). */
const KAAN1=s=>{
 if((s.models||[]).length)return null;
 if(s.mp)return s.mp.phase==='cila'?{id:'yayin',t:'Model hazır. Yayınla: yayında olmayan modeli kimse kullanamaz.',tab:'proje',sel:'[data-a="mRel"]'}:null;
 if(canData(s,nextSize(s)))return {id:'makine',t:'Veri seti hazır. Makineye ver: modelin eğitimi başlar.',tab:'proje',sel:'[data-a="newModel"]'};
 if(s.vjob)return s.run?null:{id:'zaman',t:'Zamanı başlat: haftalar akar, saatin işe gider.',tab:null,sel:'#endBtn'};
 return {id:'veri',t:'Model veriyle eğitilir. Önce bir veri seti hazırla.',tab:'proje',sel:'[data-a="dsNew"]'};
};
G.advice=advice=function(s){hInit(s);return KAAN1(s)||{t:'',tab:null,sel:null}};
pointAdvice=G.pointAdvice=function(){const s=S;if(!s||CFG.kaanMute||!s.tut||s.ended||gBlocked())return;const a=KAAN1(s);if(!a)return;s.seen=s.seen||{};if(s.seen['k_'+a.id])return;s.seen['k_'+a.id]=s.w||1;point(a.tab,a.sel,a.t);if(GP)GP.adv=a.id};
/* durum değişince: eski adımın parmağı kalkar, görülmemiş yeni adım varsa bir kez gösterilir */
{const _r=render;render=G.render=function(){_r();if(!S)return;if(GP&&GP.adv){const a=KAAN1(S);if(!a||a.id!==GP.adv)unpoint()}if(!GP)pointAdvice()}}
/* Ofis'te kalıcı Kaan kutusu ve uyarı kartları yok: çubuklar ve para üst şeritte, krizler olay olarak gelir */
G.alerts=alerts=function(){return []};

/* ---------- olaylar: seçenek ne yapar, sembolle göster ---------- */
/* seçeneği oyunun kopyasında birkaç kez dener, farkı sembol + sayı olarak yazar. Şansa bağlıysa 🎲 */
/* zar mekaniğin kendisi: f yüzü gelince olaydaki her Math.random() aynı değeri verir; yüksek yüz = küçük sayı = genelde iyi sonuç */
const zarR=f=>()=>(6-f+.5)/6;
function fxTry(c){
 const keep={TAB:typeof TAB!=='undefined'?TAB:null},stub=['toast','sfx','render','renderTop','pointAdvice','blip'],old={};
 for(const k of stub)if(typeof G[k]==='function'){old[k]=G[k];G[k]=()=>{}}
 const runs=[];
 try{for(let i=0;i<6;i++){let k;try{k=structuredClone(S)}catch(e){break}
  const R0=Math.random;Math.random=zarR(6-i);try{c.fx(k)}catch(e){}finally{Math.random=R0}k.__y=6-i;runs.push(k)}}
 finally{for(const k in old)G[k]=old[k];if(keep.TAB!=null)TAB=keep.TAB}
 return runs;
}
function fxDiff(a,b){
 const o={};hInit(b);
 for(const k of ['aile','itb','inc'])o[k]=Math.round(b.m4[k]-a.m4[k]);
 o.saat=Math.round((b.hh||0)-(a.hh||0));
 o.kasa=Math.round(b.cash-a.cash);
 /* işlerin saati: veri seti, yan iş, model araştırması ayrı ayrı */
 const jv=x=>x.vjob?x.vjob.prog:0,jg=x=>x.gig&&!x.gig.staff?(x.gig.prog||0)*SAAT:0;
 o.fk=a.mp&&b.mp?Math.round((b.mp.r||0)-(a.mp.r||0)):0;o.jv=Math.round(jv(b)-jv(a));o.jg=a.gig&&b.gig&&a.gig.id===b.gig.id?Math.round(jg(b)-jg(a)):0;
 o.q=a.mp&&b.mp?Math.round((b.mp.bq||0)-(a.mp.bq||0)):0;
 o.mk=a.mp&&b.mp&&a.mp.phase==='egitim'?Math.round((b.mp.work-a.mp.work)*MK):0;
 o.gig=!a.gig&&b.gig&&!b.gig.staff?b.gig.id:null;
 o.ban=(b.kBan||0)>Math.max(a.kBan||0,a.w)?b.kBan-a.w:0;
 o.kira=(b.flags.garajKira||0)-(a.flags.garajKira||0);
 /* Deney 18: ikinci bölümde güvenlik, devlet ve halk değişimi de önizlemede */
 if(a.a2&&b.a2)for(const k of ['guv','dev','halk'])o['p2'+k]=Math.round((b.a2[k]||0)-(a.a2[k]||0));
 return o;
}
const sg=v=>v===0?'0':(v>0?'+':'−')+num(Math.abs(v));
/* tek bir sonucun çipleri */
function fxOne(d){const out=[],ch=(k,ic,f)=>{const v=d[k];if(v)out.push(`<i class="fxc ${v>0?'pos':'neg'}">${ic} ${f(v)}</i>`)};
 if(d.saat)out.push(`<i class="fxc ${d.saat>0?'pos':'neg'}">🕐 ${sg(d.saat)}</i>`);
 for(const m of MET)ch(m.id,m.ic,sg);
 ch('kasa','💰',v=>(v>0?'+':'−')+money(Math.abs(v)));
 ch('fk','🔬',sg);ch('jv','🗂️',sg);ch('jg','💼',sg);ch('mk','⚙️',sg);ch('q','🧠',sg);
 ch('p2halk','👥',sg);ch('p2guv','🛡️',sg);ch('p2dev','🏛️',sg);
 return out.join('')}
const fxKey=d=>['saat','aile','itb','inc','kasa','fk','jv','jg','mk','q'].map(k=>d[k]||0).join(',');
/* şansa bağlı seçenek: ihtimaller ayrı ayrı, oranıyla. Aynı sonuçlar birleşir */
const fxPuan=d=>['aile','itb','inc'].reduce((a,k)=>a+(d[k]||0),0)+(d.kasa||0)/500+(d.saat||0)/4;
function fxZar(D,Y){const G0={};D.forEach((d,i)=>{const k=fxKey(d);(G0[k]=G0[k]||{d,y:[],key:k}).y.push(Y[i])});
 const L=Object.values(G0);L.forEach(g=>g.y.sort((a,b)=>a-b));return L.sort((a,b)=>b.y[b.y.length-1]-a.y[a.y.length-1])}
/* yüzler: ⚀ ⚁ ya da ardışık 3+ ise ⚀–⚃ */
const zMini=f=>zYuz(f-1).replace('class="zy"','class="zy m"');
function zYuzler(y){const ard=y.length>=3&&y.every((v,i)=>!i||v===y[i-1]+1);return ard?zMini(y[0])+'<em>–</em>'+zMini(y[y.length-1]):y.map(zMini).join('')}
function fxChips(c){
 const runs=fxTry(c);if(!runs.length)return null;
 const D=runs.map(r=>fxDiff(S,r)),Y=runs.map(r=>r.__y),out=[];
 const g=D.find(d=>d.gig);if(g){const Dg=gigDef(g.gig);const rw=GRW[g.gig]||{};out.push(`<i class="fxc">💼 🕐 ${Dg.wk*SAAT}${Dg.pay?' · 💰 '+money(gigPay(S,Dg)):''}${rw.itb?' · 🗣️ +'+rw.itb:''}${rw.inc?' · 🔥 +'+rw.inc:''}</i>`)}
 const Z=fxZar(D,Y);c.__zar=Z.length>1?Z:null;
 if(Z.length>1)out.push(`<span class="zarL">${Z.map(z=>`<span class="zarG"><span class="zyz">${zYuzler(z.y)}</span><em class="zok">→</em>${fxOne(z.d)||'<i class="fxc">—</i>'}</span>`).join('')}</span>`);
 else out.push(fxOne(D[0]));
 const b=D.find(d=>d.ban);if(b)out.push(`<i class="fxc neg">🚫💼 ${b.ban} hf</i>`);
 const k=D.find(d=>d.kira);if(k)out.push(`<i class="fxc neg">💸 ${money(k.kira)}/ay</i>`);
 return out.join('');
}
G.fxChips=fxChips;
const _stepDlg=stepDlg;
stepDlg=G.stepDlg=function(){
 _stepDlg();const d=DQ;if(!d)return;
 if(d.phase==='choice'&&d.chs){
  document.querySelectorAll('#dlg .ch[data-a="dch"]').forEach(el=>{const c=d.chs[+el.dataset.v];if(!c||!c.fx)return;
   const h=fxChips(c);if(h==null)return;let sm=el.querySelector('small');
   /* etkisi sayıya dökülmeyen seçenekte çizgi değil, seçeneğin kendi kısa açıklaması kalsın */
   if(!h){if(sm&&sm.textContent.trim()&&sm.textContent.trim()!=='—')return;const dd=typeof c.d==='function'?c.d(S):c.d;if(!dd){if(sm)sm.remove();return}if(!sm){sm=document.createElement('small');el.appendChild(sm)}sm.className='fxs';sm.innerHTML=`<i class="fxc">${esc(dd)}</i>`;return}
   if(!sm){sm=document.createElement('small');el.appendChild(sm)}
   sm.className='fxs';sm.innerHTML=h});
  /* ilk zarlı seçimde Kaan bir kez söyler */
  const zc=d.chs.some(c=>c&&c.__zar);S.seen=S.seen||{};
  if(zc&&!S.seen.k_zar){S.seen.k_zar=S.w||1;const ilk=document.querySelector('#dlg .ch[data-a="dch"]');
   if(ilk)ilk.insertAdjacentHTML('beforebegin',`<div class="kaan zarK">${P('kaan',S,'grin')}<p>🎲 Bazı seçimlerde zar atılır. Gelen yüz hangi satırdaysa o olur.</p></div>`)}
 }
 if(d.phase==='result'&&d.res){const p=document.querySelector('#dlg .cbx.nar p');const i=d.res.lastIndexOf(' → ');
  if(p&&i>=0){p.textContent=d.res.slice(0,i);const parts=d.res.slice(i+3).split(' · ');
   p.insertAdjacentHTML('afterend',`<div class="fxr">${parts.map((x,j)=>`<i class="fxc ${/[−-]/.test(x)?'neg':'pos'}" style="animation-delay:${.15+j*.12}s">${esc(x)}</i>`).join('')}</div>`)}}
};
/* seçim yapılınca çubuklar hemen oynasın */
const _doChoice=doChoice;
doChoice=G.doChoice=function(i){const d=DQ;G.mWhy=d&&d.e&&d.e.t?d.e.t:'Olay';
 const c=d&&d.chs&&d.chs[i],Z=c&&c.__zar;let once=null,f=0,f0=null;
 if(Z){try{once=structuredClone(S)}catch(e){}f=1+Math.floor(Math.random()*6);f0=c.fx;c.fx=s=>{const R0=Math.random;Math.random=zarR(f);try{return f0(s)}finally{Math.random=R0}}}
 if(d)d.zar=null;
 try{_doChoice(i)}finally{G.mWhy=null;if(f0)c.fx=f0}
 if(Z&&once&&DQ===d&&d.phase==='result'){const k=fxKey(fxDiff(once,S));let hit=Z.findIndex(z=>z.key===k);if(hit<0)hit=Z.findIndex(z=>z.y.includes(f));d.zar={Z,hit,f:Z[hit]&&Z[hit].y.includes(f)?f:(Z[hit]?Z[hit].y[0]:f)};stepDlg()}
 renderTop()};
/* zar: yüzler döner, durur; sonra çıkan ihtimal ve sonucu */
/* zar: noktalı 3B zar takla atar, ışık sonuçlar arasında gezip yavaşlayarak birinde durur; anlatı zar durunca gelir */
const ZPIP=[[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]];
const zYuz=n=>`<span class="zy">${[...Array(9)].map((_,i)=>`<i${ZPIP[n].includes(i)?' class="on"':''}></i>`).join('')}</span>`;
function zarAt(d){const box=document.querySelector('#dlg .db');if(!box)return;
 const z=d.zar,Z=z.Z,hit=z.hit,nar=box.querySelector('.cbx.nar'),fx=box.querySelector('.fxr'),btn=box.querySelector('[data-a="dnext"]');
 const h=Z[hit],iyi=h?fxPuan(h.d)>=0:true;
 const el=document.createElement('div');el.className='zarA';
 el.innerHTML=`<div class="zsah"><span class="die">${zYuz(0)}</span><span class="zgol"></span></div><div class="zsec">${Z.map((o,i)=>`<div class="zo" data-i="${i}"><span class="zyz">${zYuzler(o.y)}</span><em class="zok">→</em>${fxOne(o.d)||'<i class="fxc">—</i>'}</div>`).join('')}</div>`;
 const tp=nar&&nar.querySelector('p');if(nar)nar.prepend(el);else btn.before(el);[tp,fx].forEach(x=>x&&x.classList.add('gizli'));if(btn)btn.classList.add('bekle');
 const die=el.querySelector('.die'),rows=[...el.querySelectorAll('.zo')],yak=i=>rows.forEach((r,j)=>r.classList.toggle('yan',j===i));
 let bitti=false;const tm=[];
 const son=()=>{if(bitti||!el.isConnected)return;bitti=true;tm.forEach(clearTimeout);
  die.classList.remove('roll');die.innerHTML=zYuz(z.f-1);el.classList.add(iyi?'iyi':'kotu');
  rows.forEach((r,j)=>{r.classList.remove('yan');r.classList.add(j===hit?'kaz':'son')});
  sfx(iyi?'coin':'no');if(!h&&fx)fx.classList.remove('gizli');
  tm.push(setTimeout(()=>{if(tp)tp.classList.remove('gizli');if(btn)btn.classList.remove('bekle')},450))};
 if(hit<0||(matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)){son();return}
 /* yavaşlayan tıklar; son tık isabetli sonuçta biter */
 const N=Z.length>1?16:10,L=Z.length;let t=0;
 die.classList.add('roll');el.addEventListener('click',son);
 for(let k=0;k<N;k++){t+=40*Math.pow(1.13,k);const i=((hit-(N-1-k))%L+L)%L;
  tm.push(setTimeout(()=>{if(!el.isConnected)return;const yy=Z[i].y;die.innerHTML=zYuz(yy[(Math.random()*yy.length)|0]-1);if(L>1)yak(i);sfx('tap')},t))}
 tm.push(setTimeout(son,t+380))}
{const _sd=stepDlg;stepDlg=G.stepDlg=function(){_sd();const d=DQ;if(d&&d.phase==='result'&&d.zar&&!d.zarOk){d.zarOk=1;zarAt(d)}}}
/* olay açıkken üst şerit bulanmasın, kutu onun altında kalsın */
(function(){const dl=$('#dlg');if(!dl)return;
 const upd=()=>{const on=!dl.hidden;document.body.classList.toggle('dlgOn',on);
  if(on){const a=$('#top'),b=$('#kpis');const h=(a?a.offsetHeight:0)+(b?b.offsetHeight:0);document.documentElement.style.setProperty('--hdrH',h+'px')}};
 new MutationObserver(upd).observe(dl,{attributes:true,attributeFilter:['hidden']});upd()})();

/* ---------- gece balkon: itibar dibe vurunca dertleşme sahnesi ---------- */
function balkonSVG(){
 const O='#2b2140';
 const stars=[...Array(18)].map((_,i)=>{const x=(i*67)%400,y=8+(i*29)%60,d=(1.5+(i%5)*.6).toFixed(1);return `<circle cx="${x}" cy="${y}" r="${i%4?1.2:1.8}" fill="#fff"><animate attributeName="opacity" values="1;.2;1" dur="${d}s" repeatCount="indefinite"/></circle>`}).join('');
 const bld=[[0,110,46],[44,92,38],[80,120,30],[108,84,44],[150,104,34],[182,96,40],[220,116,30],[248,88,46],[292,108,36],[326,94,42],[366,112,34]];
 const city=bld.map(([x,y,w],i)=>`<rect x="${x}" y="${y}" width="${w}" height="${200-y}" fill="${i%2?'#1d1840':'#231d4b'}"/>`+[...Array(6)].map((_,j)=>{const wx=x+5+(j%3)*(w/3.2),wy=y+8+Math.floor(j/3)*14;return (i*7+j)%3?`<rect x="${wx.toFixed(0)}" y="${wy}" width="5" height="6" fill="#ffd36e" opacity=".75">${(i+j)%5===0?`<animate attributeName="opacity" values=".75;.1;.75" dur="${3+j}s" repeatCount="indefinite"/>`:''}</rect>`:''}).join('')).join('');
 const glass=x=>`<path d="M${x} 150 C${x-6} 140 ${x-5} 132 ${x-2} 128 H${x+10} C${x+13} 132 ${x+14} 140 ${x+8} 150 Z" fill="#c2410c" fill-opacity=".85" stroke="${O}" stroke-width="2"/><ellipse cx="${x+4}" cy="152" rx="10" ry="3" fill="#e9e3d6" stroke="${O}" stroke-width="1.5"/>`+
  `<path d="M${x+4} 124 q-4 -8 0 -14 q4 -6 0 -12" stroke="#fff" stroke-opacity=".5" stroke-width="2" fill="none"><animate attributeName="d" values="M${x+4} 124 q-4 -8 0 -14 q4 -6 0 -12;M${x+4} 124 q4 -8 0 -14 q-4 -6 0 -12;M${x+4} 124 q-4 -8 0 -14 q4 -6 0 -12" dur="3s" repeatCount="indefinite"/><animate attributeName="stroke-opacity" values=".5;.1;.5" dur="3s" repeatCount="indefinite"/></path>`;
 return `<svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" class="csv" aria-hidden="true"><defs><linearGradient id="bk1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b0820"/><stop offset="1" stop-color="#33265e"/></linearGradient><radialGradient id="bk2"><stop offset="0" stop-color="#fff6c8" stop-opacity=".55"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></radialGradient></defs>
 <rect width="400" height="200" fill="url(#bk1)"/>${stars}<circle cx="330" cy="40" r="40" fill="url(#bk2)"/><circle cx="330" cy="40" r="15" fill="#fff3c4"/><circle cx="336" cy="36" r="13" fill="#0f0b28" opacity=".9"/>
 ${city}
 <rect x="0" y="158" width="400" height="42" fill="#3a2f55"/><path d="M0 158 H400" stroke="#8b7bb8" stroke-width="4"/>${[...Array(21)].map((_,i)=>`<path d="M${i*20} 158 V200" stroke="#5a4c80" stroke-width="3"/>`).join('')}
 <rect x="172" y="152" width="56" height="6" rx="2" fill="#6b4532" stroke="${O}" stroke-width="2"/><path d="M180 158 V190 M220 158 V190" stroke="#6b4532" stroke-width="4"/>${glass(182)}${glass(206)}</svg>`;
}
const _stageBG=stageBG;
stageBG=G.stageBG=function(k,s,e){return k==='balkon'?balkonSVG():_stageBG(k,s,e)};
const _lineMood=lineMood;
lineMood=G.lineMood=function(txt,id){return /♪|bulabild|unutmadı|tanımıyor/.test(txt||'')?'sad':_lineMood(txt,id)};
/* hüzünlü, uydurma bir hicaz cümlesi: titreşimli üçgen dalga, yankıyla */
function arabesk(){
 if(!A.ctx||!A.sfx)return;const c=A.ctx,t0=c.currentTime+.05;
 const N=[[69,.5],[70,.35],[66,.35],[67,.7],[66,.35],[63,.35],[62,1.4]];let t=t0;
 for(const [m,d] of N){const o=c.createOscillator(),v=c.createGain(),l=c.createOscillator(),lg=c.createGain();
  o.type='triangle';o.frequency.setValueAtTime(mtof(m),t);l.frequency.value=5.5;lg.gain.value=6;l.connect(lg);lg.connect(o.frequency);
  v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(.16,t+.06);v.gain.exponentialRampToValueAtTime(.001,t+d*1.1);
  o.connect(v);v.connect(A.fx);if(A.echo)v.connect(A.echo);o.start(t);l.start(t);o.stop(t+d*1.2);l.stop(t+d*1.2);t+=d}
}
G.arabesk=arabesk;
const _stepDlg2=stepDlg;
stepDlg=G.stepDlg=function(){
 _stepDlg2();const d=DQ;if(!d||d.phase!=='lines')return;
 const st=document.querySelector('#dlg .cst');if(st&&st.classList.contains('k-balkon')&&!st.querySelector('.rain'))st.insertAdjacentHTML('beforeend','<i class="rain"></i>');
 const ln=d.lines[d.i];if(!ln||!/^♪/.test(ln[1]))return;
 const bx=document.querySelector('#dlg .cbx');if(bx)bx.classList.add('lyr');
 if(st)st.insertAdjacentHTML('beforeend',['♪','♫','♪'].map((n,i)=>`<i class="nota" style="left:${30+i*18}%;animation-delay:${i*.4}s">${n}</i>`).join(''));
 if(!d.sung)d.sung={};if(!d.sung[d.i]){d.sung[d.i]=1;if(d.i===d.lines.findIndex(l=>/^♪/.test(l[1])))arabesk()}
};

/* ---------- stil ---------- */
const st=document.createElement('style');
st.textContent=`
#kpis.m4k{grid-template-columns:repeat(3,minmax(0,1fr))}
#top .tc.hb{text-align:center}#top .tc.hb b{color:var(--ink)}
.pill.mt.sp .mn.neg{color:var(--neg)}
#kpis .pill.mt{border:2px solid transparent;transition:border-color .15s}#kpis .pill.mt:hover,#kpis .pill.mt.open{border-color:var(--co)}
.pill.mt .chv{position:absolute;right:6px;top:4px;font-size:10px;color:var(--mut);line-height:1}.pill.mt.open .chv{transform:rotate(180deg);color:var(--co)}
#mmenu{margin:0 14px 10px;background:var(--sf);border-radius:16px;box-shadow:var(--sh1);padding:10px 14px;border:2px solid var(--co)}
#mmenu .mmh{display:flex;align-items:baseline;gap:8px;margin-bottom:4px}#mmenu .mmh i{font-style:normal;font-size:20px}#mmenu .mmh b{flex:1;font-size:16px}#mmenu .mmh em{font-style:normal;font-family:"Space Grotesk",sans-serif;font-weight:700;font-size:18px}
#mmenu .mms{font-size:11px;font-weight:800;color:var(--mut);text-transform:uppercase;letter-spacing:.05em;margin-top:8px}
#mmenu .mmr{display:flex;justify-content:space-between;gap:10px;align-items:baseline;padding:5px 0;border-top:1px solid var(--ln);font-size:14.5px}
#mmenu .mmr span{flex:1}#mmenu small{display:inline}#mmenu .mmr em{font-style:normal;white-space:nowrap}#mmenu .mmr small{color:var(--mut);font-size:12px;margin-left:4px;white-space:nowrap}#mmenu .mmr b{white-space:nowrap}#mmenu .pos{color:var(--pos)}#mmenu .neg{color:var(--neg)}
.sbig{font-size:16px;margin:4px 0 10px}.sbig b{font-family:"Space Grotesk",sans-serif;font-size:28px}
.sli{margin:0 0 12px;padding-left:20px;display:grid;gap:6px;font-size:15px}
#kpis .pill.mt{display:flex;flex-direction:column;align-items:stretch;gap:1px;border:0;font:inherit;color:inherit;cursor:pointer;text-align:left;padding:6px 8px}
.pill.mt .mh{display:flex;align-items:baseline;gap:4px;min-width:0}.pill.mt .mh i{font-style:normal;font-size:15px}
.pill.mt .mh b{font-family:"Space Grotesk",sans-serif;font-size:14px}.pill.mt .mh em{font-style:normal;font-size:10px;font-weight:800}
.pill.mt .mh em.pos{color:var(--pos)}.pill.mt .mh em.neg{color:var(--neg)}
.pill.mt .mn{font-size:9.5px}.pill.mt .bar{margin-top:3px}
.pill.mt.fu{animation:mfu .9s ease-out}.pill.mt.fd{animation:mfd .9s ease-out}
@keyframes mfu{0%{box-shadow:0 0 0 3px var(--gr)}100%{box-shadow:var(--sh1)}}
@keyframes mfd{0%{box-shadow:0 0 0 3px var(--rd);transform:translateX(-2px)}30%{transform:translateX(2px)}100%{box-shadow:var(--sh1);transform:none}}
.mrw{background:var(--sf2);border-radius:14px;padding:8px 12px;margin:8px 0;border:2px solid transparent}.mrw.on{border-color:var(--co)}
.mrw .mh{display:flex;gap:8px;align-items:center}.mrw .mh i{font-style:normal;font-size:20px}.mrw .mh b{flex:1}.mrw .mh em{font-style:normal;font-family:"Space Grotesk",sans-serif;font-weight:700}
.mrw p{margin:6px 0 2px;font-size:13px}.mrw small{font-size:12px}.mrw .bar{margin-top:4px}
.card.eller{padding:10px 12px}
.els{display:flex;gap:8px}
.el{flex:1;display:flex;align-items:center;gap:10px;background:color-mix(in srgb,var(--co) 16%,var(--sf));border:2px solid color-mix(in srgb,var(--co) 45%,transparent);border-radius:16px;padding:10px 12px;position:relative;min-width:0;transition:all .25s}
.el i{font-style:normal;font-size:26px;line-height:1}.el b{font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.el.bos{background:var(--sf2);border:2px dashed var(--ln);color:var(--mut)}
.el.yar{background:repeating-linear-gradient(45deg,color-mix(in srgb,var(--rd) 18%,var(--sf)) 0 8px,color-mix(in srgb,var(--rd) 9%,var(--sf)) 8px 16px);border-color:color-mix(in srgb,var(--rd) 55%,transparent);animation:yar 1.6s ease-in-out infinite}
.el.yar i{font-size:20px}.el.yar b{font-size:12.5px}
.el em{position:absolute;top:-8px;right:-6px;background:var(--rd);color:#fff;font-style:normal;font-weight:800;font-size:11px;border-radius:9px;padding:1px 6px}
@keyframes yar{50%{transform:translateY(-1px) rotate(-.4deg)}}
.er{display:flex;align-items:center;gap:10px;padding:7px 0;border-top:1px solid var(--ln)}.er:first-child{border-top:0}
.er i{font-style:normal;font-size:22px;width:28px;text-align:center;flex:none}.er b{font-size:14px;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.er span{font-weight:800;font-size:13.5px;white-space:nowrap}.er span em{font-style:normal;background:var(--rd);color:#fff;border-radius:8px;padding:0 5px;font-size:11px}
.er.enr b{color:var(--ink)}.er.enr span.neg{color:var(--neg)}.er.enr span.pos{color:var(--pos)}
.mrr{display:flex;align-items:center;gap:8px;margin:6px 0}.mrr i{font-style:normal;font-size:18px;width:24px;text-align:center}.mrr .bar,.mrr>div{flex:1}.mrr span{font-weight:800;font-size:13px;white-space:nowrap}.mq{font-size:15px;margin:6px 0}.mq b{font-size:20px}
.tmp{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:8px 0 4px}.tmp button{display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 4px;border-radius:12px;background:var(--sf2);border:2px solid transparent;min-height:52px}.tmp button.on{border-color:var(--co);background:var(--sf)}.tmp small{font-size:12px;color:var(--mut);white-space:nowrap}
.fts{font-size:16px;margin-left:4px}
.qh{font-size:12px;font-weight:800;color:var(--mut);margin:8px 0 0}.qn{display:inline-grid;place-items:center;width:24px;height:24px;border-radius:50%;background:var(--sf2);font-size:13px;font-weight:800;font-style:normal}.msq{font-size:13px;font-weight:800;color:var(--mut)}
.mhd{display:flex;align-items:flex-end;justify-content:space-between;gap:10px;margin:6px 0 2px}.mhd small{display:block;font-size:12.5px;color:var(--mut);font-weight:700}.mhd b{font:800 34px/1.05 "Space Grotesk",sans-serif}.mhd .mcap{text-align:right}.mhd .mcap b{font-size:20px;color:var(--mut)}
.msrc{font-size:13.5px;color:var(--mut);margin:4px 0 12px}
.mlist{background:var(--sf2);border-radius:14px;padding:8px 12px;margin-bottom:12px}.mlist>small{display:block;font-size:12.5px;color:var(--mut);font-weight:700;margin-bottom:2px}
.ms{display:grid;grid-template-columns:24px 112px minmax(0,1fr) auto auto;align-items:center;gap:8px;padding:7px 0;border-top:1px solid var(--ln)}.ms:first-of-type{border-top:0}
.ms .msi{font-size:17px;text-align:center}.ms.ok .msi{color:var(--pos);font-weight:800}.ms .msn{font-size:14px;font-weight:700}.ms.ok .msn{color:var(--mut)}
.ms .tb{height:10px;border-radius:5px;background:var(--sf);overflow:hidden}.ms .tb i{display:block;height:100%;background:var(--bl)}.ms:nth-of-type(2) .tb i{background:#d9468f}.ms:nth-of-type(3) .tb i{background:#3d6bff}.ms.ok .tb i{background:var(--pos)}
.ms .msv{font-size:13px;white-space:nowrap}.ms .msw{font-size:13px;font-weight:800;white-space:nowrap}.ms .b{min-height:36px;padding:4px 10px;font-size:13px}
.bgs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:6px 0 12px}.bgs button{display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 4px;border-radius:14px;background:var(--sf2);border:2px solid transparent}.bgs button.on{border-color:var(--co);background:var(--sf)}.bgs small{font-size:12px;color:var(--mut);white-space:nowrap}
.mw2{display:flex;align-items:center;gap:8px;margin-top:10px}.mw2 .mwi{font-size:18px;width:24px;text-align:center}.mw2 .tb{flex:1;height:12px;border-radius:6px;background:var(--sf2);overflow:hidden}.mw2 .tb i{display:block;height:100%}.mw2>b{font-size:13.5px;white-space:nowrap}.mw2 .b{min-height:38px;padding:4px 10px}
.fsel{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;margin:10px 0}.fsel button{display:flex;flex-direction:column;align-items:flex-start;gap:2px;padding:8px 10px;border-radius:12px;background:var(--sf2);border:2px solid transparent;text-align:left}.fsel button.on{border-color:var(--co);background:var(--sf)}.fsel small{font-size:12.5px;color:var(--mut)}
.tdone{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.tdone span{background:var(--sf2);border-radius:10px;padding:3px 9px;font-size:13.5px;color:var(--pos);font-weight:700}
.qbig{display:flex;align-items:flex-end;gap:10px;margin:4px 0 8px}.qbig b{font:800 44px/1 "Space Grotesk",sans-serif}.qbig em{font:700 18px "Space Grotesk",sans-serif;color:var(--pos);font-style:normal}.qbig small{display:inline;margin-left:auto;color:var(--mut);font-size:16px}
.qb{height:38px;border-radius:12px;background:var(--sf2);display:flex;overflow:hidden}
.qb i{display:grid;place-items:center;font-style:normal;font-size:18px;height:100%}
.qb .s1{background:#c9c2e3}.qb .s2{background:#7aa7ff}.qb .s3{background:#ffc531}.qb .s4{background:repeating-linear-gradient(45deg,#ffe7a6 0 6px,#fff6d8 6px 12px);box-shadow:inset 0 0 0 2px #e0a100}
.trk{display:flex;align-items:center;gap:8px;margin-top:16px}.trk>i{font-style:normal;font-size:20px}
.trk .tb{flex:1;height:12px;border-radius:6px;background:var(--sf2);overflow:hidden}.trk .tb i{display:block;height:100%;background:var(--bl)}
.trk b{font-size:14px;white-space:nowrap}
.trk .rk{width:46px;height:46px;min-height:46px;padding:0;border-radius:50%;font-size:22px;background:var(--sf2);border:0}.trk .rk:disabled{opacity:.45}
.trk .rk.on{background:var(--co);box-shadow:0 3px 0 #c9452c;animation:rkp 1.4s ease-in-out infinite}
@keyframes rkp{50%{box-shadow:0 3px 0 #c9452c,0 0 0 8px rgba(255,106,77,.25)}}@media(prefers-reduced-motion:reduce){.trk .rk.on{animation:none}}
.qw{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:12px;padding-top:10px;border-top:1px dashed var(--ln);font-size:15px}.qw .jme{background:#fff1ec;border-radius:10px;padding:4px 10px;font-weight:700}

.fsa{font-size:14px;margin:4px 0 6px;padding:6px 10px;background:var(--sf2);border-radius:10px}.fsa b{font-size:17px}
.jwho{display:flex;align-items:center;gap:10px;justify-content:space-between;margin-top:8px;padding-top:8px;border-top:1px dashed var(--ln);font-size:14px}.jme{font-weight:700}
.card.cat-muh{border-left:6px solid #3d6bff}.card.cat-ars{border-left:6px solid #d9468f}.card.cat-tan{border-left:6px solid #f08a24}
.ustr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:6px 0 8px}.ust{background:var(--sf2);border-radius:10px;padding:5px 8px}.ust b{display:block;font-size:15px}.ust>i{display:block;height:4px;border-radius:2px;background:var(--ln);margin-top:3px;overflow:hidden}.ust>i>i{display:block;height:100%;background:var(--cc)}
.jfl{display:inline-block;font-size:12px;font-weight:800;color:var(--cc,var(--pos));background:color-mix(in srgb,var(--cc,#16a34a) 14%,transparent);border-radius:8px;padding:0 6px;margin-left:4px}.jfl.off{color:var(--mut);background:var(--sf2)}
.jpop{font-style:normal;font-weight:900;color:var(--pos);display:inline-block;margin-left:4px;animation:jpop 1.6s ease-out forwards}@keyframes jpop{0%{opacity:0;transform:translateY(6px) scale(.8)}20%{opacity:1;transform:scale(1.4)}80%{opacity:1}100%{opacity:0;transform:translateY(-10px)}}
.enl{display:flex;align-items:baseline;gap:8px;justify-content:center;font-size:17px;margin:10px 0 2px}.enl .neg{color:var(--neg)}.enl .pos{color:var(--pos)}.enl .mid{color:#c98a00}.enl small{font-size:12.5px;color:var(--mut)}
.er .b{flex:none}.er.yar b{color:var(--neg)}.er.bos b,.er.bos span{color:var(--mut)}.er.on span{color:var(--bl)}.er.kir span{color:var(--pos)}
.card.eller .bar{margin:0 0 4px 38px}
.ecap{display:flex;justify-content:space-between;align-items:baseline;margin:6px 0 2px;font-size:12px;font-weight:800;color:var(--mut);text-transform:uppercase;letter-spacing:.05em}.ecap:first-child{margin-top:0}.ecap span{font-size:14px;color:var(--ink);text-transform:none;letter-spacing:0}
.card.eller{padding:12px 14px}
.ln1,.ln2{display:flex;align-items:center;gap:8px;min-height:52px}.ln2{margin-top:6px;border-top:1px dashed var(--ln);padding-top:8px}
.hands{display:flex;gap:6px;flex:none}
.tok{position:relative;width:48px;height:48px;border-radius:16px;border:2px solid color-mix(in srgb,var(--co) 50%,transparent);background:color-mix(in srgb,var(--co) 16%,var(--sf));display:grid;place-items:center;padding:0;cursor:pointer;font:inherit}
.tok i{font-style:normal;font-size:24px;line-height:1}
.tok.yar{border-color:var(--rd);background:repeating-linear-gradient(45deg,color-mix(in srgb,var(--rd) 20%,var(--sf)) 0 6px,color-mix(in srgb,var(--rd) 8%,var(--sf)) 6px 12px);animation:yar 1.2s ease-in-out infinite}
.tok em{position:absolute;top:-7px;right:-7px;background:var(--rd);color:#fff;font-style:normal;font-weight:800;font-size:10px;border-radius:8px;padding:1px 5px}
.tok.bos{border:2px dashed var(--ln);background:var(--sf2);cursor:default}.tok.bos i{opacity:.7}
.tok sup{position:absolute;top:-6px;right:-4px;font-size:13px;font-weight:800}
.tok.bos sup{animation:zz 2s ease-in-out infinite}
.tok.add{border:2px dashed color-mix(in srgb,var(--co) 60%,transparent);background:none}.tok.add i{opacity:.45}.tok.add sup{color:var(--co)}
@keyframes zz{50%{transform:translate(3px,-4px);opacity:.4}}
.fl{flex:1;position:relative;height:10px;min-width:30px;overflow:hidden}
.fl b{position:absolute;top:2px;width:7px;height:7px;border-radius:50%;left:-10px;animation:fl 1.5s linear infinite}
.fl b:nth-child(2){animation-delay:.5s}.fl b:nth-child(3){animation-delay:1s}
.fl.or b{background:var(--co)}.fl.bl b{background:var(--bl)}
@keyframes fl{to{left:100%}}
.stk{display:flex;flex:none;gap:2px;justify-content:flex-end}
.stk i{font-style:normal;font-size:16px;line-height:1}.stk i.vg{opacity:.22;filter:grayscale(1)}.stk small{font-weight:800;font-size:11px;align-self:center}
.stk i.vp{-webkit-mask:linear-gradient(to top,#000 var(--p),rgba(0,0,0,.25) var(--p));mask:linear-gradient(to top,#000 var(--p),rgba(0,0,0,.25) var(--p))}
.gear{position:relative;width:48px;height:48px;border-radius:16px;background:var(--sf2);display:grid;place-items:center;flex:none}
.gear i{font-style:normal;font-size:26px;filter:grayscale(1);opacity:.55}
.gear.on{background:color-mix(in srgb,var(--bl) 18%,var(--sf))}.gear.on i{filter:none;opacity:1;animation:spin 2s linear infinite}
.gear.kir{background:color-mix(in srgb,var(--gr) 18%,var(--sf))}.gear.kir i{filter:none;opacity:1;animation:spin 3.5s linear infinite}
.gear sup{position:absolute;top:-6px;right:-6px;font-size:15px}
.tgt{font-size:22px}
.ev{flex:1;position:relative;height:40px}
.ev b{position:absolute;bottom:0;width:7px;height:7px;border-radius:50%;background:var(--bl);opacity:0;animation:ev 2.4s ease-out infinite}
.ev b:nth-child(1){left:8%}.ev b:nth-child(2){left:30%;animation-delay:.6s}.ev b:nth-child(3){left:52%;animation-delay:1.2s}.ev b:nth-child(4){left:74%;animation-delay:1.8s}
@keyframes ev{0%{opacity:.9;transform:translateY(0) scale(1)}100%{opacity:0;transform:translateY(-34px) scale(.3)}}
.kchip{flex:none;width:40px;height:40px;border-radius:14px;border:2px dashed var(--gr);background:none;font-size:20px;cursor:pointer;padding:0}
.mon{flex:1;letter-spacing:3px;color:var(--gr);font-size:14px}.coin{font-size:20px;animation:coin 2s ease-in-out infinite}
@keyframes coin{50%{transform:translateY(-4px)}}
.hl2{font-size:11px;font-weight:800;color:var(--mut);text-transform:uppercase;letter-spacing:.06em;margin:10px 0 6px}.hl2:first-child{margin-top:0}
.el small{margin-left:auto;font-weight:800;color:var(--co2,var(--co));font-size:12px;white-space:nowrap}
.el .b.x{position:absolute;top:-8px;left:-6px;min-width:22px;min-height:22px;padding:0;border-radius:11px;font-size:11px;line-height:22px;background:var(--sf);box-shadow:var(--sh1)}
.els{flex-wrap:wrap}.el.yar{flex-basis:40%}
.dep{display:flex;align-items:center;gap:8px;margin-top:8px;font-size:12.5px;font-weight:700}.dep i{font-style:normal;font-size:16px}.dep span{white-space:nowrap}.dep .bar{flex:1}
.mak{display:flex;align-items:center;gap:8px;font-size:12.5px;color:var(--mut);font-weight:700;margin-top:4px}.mak i{font-style:normal;font-size:16px}.mak.on i{animation:spin 2.4s linear infinite}.mak .bar{flex:1}.mak span{white-space:nowrap}
.mak.bos{color:var(--neg)}.mak.bos .b{margin-left:auto}.mak.kir{color:var(--pos)}
.trf{display:flex;gap:4px;height:16px;margin:8px 0 4px}.trf .sg{min-width:28px;border-radius:8px;background:var(--sf2);overflow:hidden}.trf .sg i{display:block;height:100%;border-radius:8px}
.trf .sw i{background:var(--bl)}.trf .st i{background:var(--co)}
.trl{display:flex;gap:4px;font-size:11.5px;font-weight:700;color:var(--mut)}.trl span{min-width:28px;white-space:nowrap}
.rcp span.pos{color:var(--pos)}.rcp span.neg{color:var(--neg)}.dep2{font-size:13px;margin:8px 0 0}
.opts.o3{grid-template-columns:repeat(3,minmax(0,1fr));margin-bottom:8px}.opts.o3 .opt{padding:8px}.opts.o3 .opt small{display:block;font-size:11px;line-height:1.3}
.fxs{display:flex!important;flex-wrap:wrap;gap:4px;margin-top:5px}.fxc{font-style:normal;font-weight:800;font-size:13px;line-height:1.2;padding:3px 8px;border-radius:10px;background:rgba(127,127,160,.12);white-space:nowrap}.fxc.neg{color:var(--neg)}.fxc.pos{color:var(--pos)}
.fxr{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 2px}.fxr .fxc{font-size:17px;padding:5px 11px;animation:fxin .55s both}
@keyframes fxin{0%{opacity:0;transform:translateY(10px) scale(.7)}60%{opacity:1;transform:scale(1.15)}100%{opacity:1;transform:none}}
#kpis .pill.mt{position:relative;overflow:visible}.mpop{position:absolute;right:6px;top:-17px;font-style:normal;font-weight:900;font-size:16px;pointer-events:none;animation:mpop 1.8s ease-out forwards;text-shadow:0 1px 0 #fff}.mpop.neg{color:var(--rd)}.mpop.pos{color:var(--gr)}
@keyframes mpop{0%{opacity:0;transform:translateY(8px) scale(.8)}15%{opacity:1;transform:translateY(0) scale(1.35)}75%{opacity:1;transform:translateY(-6px)}100%{opacity:0;transform:translateY(-16px)}}
body.dlgOn #dlg{top:var(--hdrH,0px);border-radius:0}body.dlgOn #dlg.cut .db{max-height:calc(100dvh - var(--hdrH,0px) - 6px)}
.cst.k-balkon{animation:bkzoom 14s ease-out both}.cst.k-balkon .csv{filter:saturate(.9)}
@keyframes bkzoom{0%{transform:scale(1)}100%{transform:scale(1.04)}}
.cst.k-balkon .cc{animation:bksway 4s ease-in-out infinite;transform-origin:50% 100%}.cst.k-balkon .cc.r{animation-delay:-2s}
@keyframes bksway{0%,100%{transform:rotate(-1.5deg)}50%{transform:rotate(1.5deg)}}
.cst .rain{position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(105deg,transparent 0 14px,rgba(190,200,255,.18) 14px 15px);background-size:60px 60px;animation:rain .45s linear infinite;mix-blend-mode:screen}
@keyframes rain{to{background-position:-16px 60px}}
.cst .nota{position:absolute;bottom:40%;font-style:normal;font-size:26px;color:#ffd36e;text-shadow:0 0 8px rgba(255,211,110,.7);pointer-events:none;animation:nota 3s ease-out infinite}
@keyframes nota{0%{opacity:0;transform:translate(0,10px) rotate(-10deg)}20%{opacity:1}100%{opacity:0;transform:translate(24px,-90px) rotate(15deg)}}
.cbx.lyr p{font-style:italic;font-size:1.2em;font-weight:800;letter-spacing:.01em;animation:lyr 1.2s ease-out both}
@keyframes lyr{0%{opacity:0;letter-spacing:.2em}100%{opacity:1;letter-spacing:.01em}}
.dsl{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 8px}.dsc{display:flex;align-items:center;gap:5px;border:2px solid var(--ln);background:var(--sf);border-radius:12px;padding:5px 9px;font:inherit;color:inherit}.dsc[disabled]{opacity:1}.dsc.on{border-color:var(--co)}.dsc i{font-style:normal}.dsc small{font-size:10px}
@keyframes spin{to{transform:rotate(360deg)}}
.ofr{background:var(--sf2);border-radius:14px;padding:6px 12px}.ofr p{margin:6px 0;font-size:13.5px}
.ch.lk{opacity:.55;cursor:not-allowed}
.aileg .yp.aw .pp{width:36px;height:36px}
.aileg .yp p{background:color-mix(in srgb,var(--gr) 14%,var(--sf));border-radius:4px 14px 14px 14px;padding:6px 10px;margin-top:3px}
@media (max-width:400px){#kpis .pill.mt{padding:5px 6px}.pill.mt .mh b{font-size:12.5px}}
`;
document.head.appendChild(st);
}

/* ---------- Sunucu: tek birim ⚙️/hf ---------- */
/* güç her yerde ⚙️/hf (1 TF = haftada 10 ⚙️). Yer 🗄️ kullanılan/toplam. Yer ya da para yetmeyen sipariş düğmesi kapalı */
const MKH=tf=>`⚙️ ${num(Math.round(tf*MK))}/hf`;
G.MKH=MKH;
{const _ts=tSunucu;G.tSunucu=tSunucu=function(){const s=S;if(!G.HFT)return _ts();
 const bos=yerBos(s),u=users(s),need=needTF(s),sv=svc(s);let h='';
 /* güç */
 let g=`<div class="kv"><div><span>Toplam</span><b>${MKH(totalTF(s))}</b></div>${u?`<div><span>👥 ${num(u)}</span><b>${MKH(need)}</b></div>`:''}</div>`;
 if(u)g+=bar(sv,1,sv<.97?'var(--rd)':'var(--gr)','lg');
 if(s.models&&s.models.length)g+=`<div class="seg s3">${SHARES.map(x=>`<button class="${s.share===x.v?'on':''}" data-a="share" data-v="${x.v}">🧠 %${Math.round(x.v*100)}<small>👥 %${Math.round((1-x.v)*100)}</small></button>`).join('')}</div>`;
 h+=CL(1)+card('⚙️ Güç',g,sv<.97&&u>300?'hl':'');
 /* yer */
 const O=OFFICES[s.office],parca=[`${esc(O.n)} ${yerOfis(s)}`];
 if(s.kabin)parca.push(`🗄️ Kabin ×${s.kabin} ${s.kabin*KABIN.yer}`);
 for(const id of s.vmD||[]){const v=byId(VMK,id);parca.push(`🏭 ${esc(v.n)} ${v.yer}`)}
 h+=CL(2)+card('',`<div class="yerb"><b>🗄️ ${yerKul(s)}/${yerTop(s)}</b><span>${parca.join(' · ')}</span></div>`,'yerc');
 /* makine al */
 h+=card('🖥️ Makine al',hwAvail(s).map(x=>{const pr=hwPrice(s,x),ns=BUYN.filter(n=>n*pr<=Math.max(s.cash,pr)&&n<=Math.max(bos,1)).slice(-3);
  return row(ICON('gpu'),esc(x.n),`${MKH(x.tf)} · ${money(pr)} · 🚚 ${dlvWk(s,x,1)} hf · ${money(x.host)}/ay`,`<div class="stp wrap">${ns.map(n=>btn('buy',x.id+':'+n,'+'+n,'sm',s.cash<n*pr||n>bos)).join('')}</div>`)}).join('')+
  (s.deliv.length?s.deliv.map(d=>ln(`🚚 ${d.n} × ${esc(byId(HW,d.id).n)}`,`${d.left} hf`)).join(''):''),'','buyCard');
 /* bulut: yer tutmaz, ay ay ödenir */
 h+=card('☁️ Bulut',row(ICON('cloud'),`${MKH(CLOUD.tf)}`,`${money(CLOUD.p)}/ay · ×${s.cloud}`,`<div class="stp">${btn('cloud','-1','−','sm ghost',s.cloud<=0)}${btn('cloud','1','+1','sm',s.cash<CLOUD.p)}${btn('cloud','10','+10','sm',s.cash<CLOUD.p*10)}${G.cloudNeed&&cloudNeed(s)>1?btn('cloud','yet','Yetecek kadar ('+cloudNeed(s)+')','sm pri',s.cash<CLOUD.p):''}</div>`));
 h+=CL(3)+kiraCard(s);
 /* sahip olduğun */
 const own=HW.filter(x=>s.hw[x.id]).map(x=>ln(`${esc(x.n)} ×${num(s.hw[x.id])}`,MKH(s.hw[x.id]*x.tf))).join('');
 h+=card('Makinelerin',own+ln('Barındırma ve elektrik',money(monthCost(s).host)+'/ay'));
 if(acildi(s,'vm')){
  const kab=row('🗄️','Kolokasyon kabini',`🗄️ +${KABIN.yer} · ${money(KABIN.p)}/ay · ×${s.kabin||0}`,`<div class="stp">${btn('kabin','-1','−','sm ghost',!(s.kabin>0)||yerTop(s)-KABIN.yer<yerKul(s))}${btn('kabin','1','+1','sm',s.cash<KABIN.p)}</div>`);
  const vm=VMK.map(v=>{const ok=(s.vmD||[]).includes(v.id),j=s.vmJ&&s.vmJ.id===v.id;
   return row('🏭',esc(v.n),`🗄️ +${v.yer} · ${money(v.p)} · ⏱️ ${v.wk} hf`,ok?'<b class="pos">✓</b>':j?`<span class="mut">${s.vmJ.until-s.w} hf</span>`:btn('vmKur',v.id,'Kur','sm',!!s.vmJ||s.cash<v.p))}).join('');
  h+=card('🏭 Veri merkezi',kab+vm);
 }
 return h}}
ACT.buy=v=>{const s=S,[id,n]=v.split(':');if(+n>yerBos(s)){sfx('no');toast(`🗄️ Yer yok: ${yerKul(s)}/${yerTop(s)}`);return}
 if(buyHW(s,id,+n)){sfx('buy');toast(`🚚 ${n} × ${byId(HW,id).n} sipariş edildi. Kargo yolda.`);save()}else{sfx('no');toast('Para yetmiyor.')}render()};
ACT.kabin=v=>{if(kabinAl(S,+v)){sfx('tap');render()}else sfx('no')};
ACT.vmKur=v=>{if(vmKur(S,v)){sfx('buy');toast('🏭 İnşaat başladı');render()}else sfx('no')};
{const st=document.createElement('style');st.textContent=`.yerc{padding:12px 16px}.yerb{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap}.yerb b{font-size:20px}.yerb span{color:var(--mut,#777);font-size:13px}`;document.head.appendChild(st)}
{const st=document.createElement('style');st.textContent=`
.zarL{display:flex;flex-direction:column;align-items:flex-start;gap:5px;width:100%}
.zok{font-style:normal;opacity:.55;font-weight:800;margin:0 2px}
.zarK{margin:0 0 8px}
.zyz{display:inline-flex;align-items:center;gap:2px;margin-right:2px}.zyz em{font-style:normal;opacity:.6;font-size:11px}
.zy.m{width:17px;height:17px;padding:3px;gap:1px;border-radius:4px;box-shadow:inset 0 -1.5px 0 #d9d4e8,0 0 0 1px rgba(43,33,64,.25)}
.zarG{display:inline-flex;align-items:center;gap:3px;padding:2px 4px 2px 6px;border-radius:12px;background:rgba(127,127,160,.08)}
.zarA{display:flex;flex-direction:column;align-items:center;gap:12px;margin:4px 0 10px;cursor:pointer}
.zarA .zsah{perspective:300px;height:74px;display:flex;align-items:flex-end}
.zarA .die{display:inline-block;filter:drop-shadow(0 6px 8px rgba(0,0,0,.35))}
.zy{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;width:54px;height:54px;padding:8px;box-sizing:border-box;background:#fff;border-radius:12px;box-shadow:inset 0 -4px 0 #d9d4e8}
.zy i{border-radius:50%}.zy i.on{background:#2b2140}
.zarA .die.roll{animation:zarTakla .42s cubic-bezier(.3,.6,.4,1) infinite}
.zarA.iyi .die{animation:zarDur .55s cubic-bezier(.2,1.6,.4,1) both}.zarA.kotu .die{animation:zarDur .55s cubic-bezier(.2,1.6,.4,1) both,zarSars .35s .5s}
.zarA.iyi .die .zy{box-shadow:inset 0 -4px 0 #d9d4e8,0 0 0 4px var(--pos),0 0 22px var(--pos)}.zarA.kotu .die .zy{box-shadow:inset 0 -4px 0 #d9d4e8,0 0 0 4px var(--neg),0 0 22px var(--neg)}
.zarA.iyi .die .zy i.on{background:var(--pos)}.zarA.kotu .die .zy i.on{background:var(--neg)}
.zarA .zsec{display:flex;flex-direction:column;align-items:center;gap:6px}
.zarA .zo{display:flex;align-items:center;gap:5px;padding:6px 10px;border-radius:14px;border:2px dashed rgba(255,255,255,.25);transition:transform .12s,opacity .3s,border-color .12s,background .12s}
.zarA .zo.yan{border:2px solid #ffc23c;background:rgba(255,194,60,.16);transform:scale(1.06)}
.zarA .zo.kaz{border:2px solid #ffc23c;background:rgba(255,194,60,.22);animation:zarKaz .5s cubic-bezier(.2,1.6,.4,1) both}
.zarA .zo.son{opacity:.28;transform:scale(.92);filter:grayscale(1)}
.bekle{visibility:hidden}.gizli{display:none!important}.zarA~p,[data-a="dnext"]{animation:zarGel .35s ease-out}
@keyframes zarTakla{0%{transform:translateY(0) rotateX(0) rotateZ(0)}30%{transform:translateY(-26px) rotateX(160deg) rotateZ(40deg)}60%{transform:translateY(-8px) rotateX(300deg) rotateZ(80deg)}100%{transform:translateY(0) rotateX(360deg) rotateZ(90deg)}}
@keyframes zarDur{0%{transform:translateY(-20px) scale(1.25) rotate(-20deg)}55%{transform:translateY(0) scale(.9) rotate(6deg)}100%{transform:none}}
@keyframes zarSars{0%,100%{translate:0}25%{translate:-6px}50%{translate:5px}75%{translate:-3px}}
@keyframes zarKaz{0%{transform:scale(1)}50%{transform:scale(1.18)}100%{transform:scale(1.1)}}
@keyframes zarGel{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
`;document.head.appendChild(st)}

/* ---------- iPhone şakası: iPhone'dan oynayana 6. aydan sonra bir ay sonunda bir kez sahte iflas ekranı, sonra "şaka" ---------- */
G.IPHONE=typeof navigator!=='undefined'&&/iPhone|iPod/.test(navigator.userAgent||'');
function sakaIflas(){const s=S,E=ENDS.iflas;stopTime();setAct(5);sfx('lose');
 const stars=[...Array(5)].map(()=>'<i>★</i>').join('');
 showScreen(`<div class="end"><div class="pp big">${avatar(s.f.look,{mood:'sad',logo:s.co.logo})}</div><span class="tag">${dateStr(s.w)} · ${Math.floor(s.w/4)}. ay</span><h1>${esc(E.t)}</h1><div class="stars">${stars}</div><p>${esc(E.x(s))}</p>
 <div class="kv"><div><span>En iyi model</span><b>${Math.max(0,...s.models.map(m=>m.q))||'yok'}</b></div><div><span>Kullanıcı</span><b>${num(users(s))}</b></div><div><span>Ekip</span><b>${s.staff.length+1}</b></div></div>
 <div class="mrow">${btn('sakaBit',null,'Sonucu kopyala','ghost')}${btn('sakaBit',null,'Yeniden kur','pri')}</div>${btn('sakaBit',null,'Ana menü','ghost wide')}</div>`,'ending')}
ACT.sakaBit=()=>{sfx('win');if(typeof confetti==='function')confetti(80);
 showScreen(`<div class="end"><div class="pp big">${avatar(S.f.look,{mood:'grin',logo:S.co.logo})}</div><h1>📱 Şaka!</h1><p>iPhone'dan oynayanlara özel. Şirketin yerinde, kasan yerinde.</p>
 <div class="kv"><div><span>Kasa</span><b>💰 ${money(S.cash)}</b></div><div><span>Hafta</span><b>${S.w}</b></div></div>${btn('sakaDevam',null,'Devam','pri wide')}</div>`,'ending')};
ACT.sakaDevam=()=>{hideScreen();setAct(1);render();save()};
/* hafta bitince sırada olay ya da pencere varsa onlar kapanana kadar bekler */
{const bos=()=>!BUSY&&$('#dlg').hidden&&$('#screen').hidden&&(!$('#modal')||$('#modal').hidden);
 const bekle=s=>{if(S!==s||s.ended)return;if(!bos())return setTimeout(()=>bekle(s),400);stopTime();save();sakaIflas()};
 const _sw=stepWeek;G.stepWeek=stepWeek=function(){_sw();const s=S;
 if(G.IPHONE&&s&&!s.ended&&s.w>=26&&s.w%WPM===0&&!(s.flags&&s.flags.ifSaka)){s.flags.ifSaka=1;stopTime();setTimeout(()=>bekle(s),300)}}}
