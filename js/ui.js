/* AGI'ye Az Kaldı — arayüz: ana ekran ve sekmeler */
'use strict';
const $=q=>document.querySelector(q);
const KEY='agi_v3',CKEY='agi_v3_cfg';
let S=null,TAB='merkez',UNDO=null,BUSY=false;
const CFG={mus:true,sfx:true,noAds:false,help:false,hiFirst:true};
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){return null}}
function save(){if(S&&!S.ended)ls(KEY,JSON.stringify(S));else if(S&&S.ended)ls(KEY,null)}
function saveCfg(){ls(CKEY,JSON.stringify(CFG))}
function loadCfg(){try{Object.assign(CFG,JSON.parse(ls(CKEY)||'{}'))}catch(e){}A.mus=CFG.mus;A.sfx=CFG.sfx}
function loadGame(){try{const x=JSON.parse(ls(KEY)||'null');if(x&&x.v===3&&!x.ended)return x}catch(e){}return null}

/* ---------- küçük yardımcılar ---------- */
const P100=x=>Math.round(clamp(x,0,100));
const nm=id=>id==='sen'?(S?S.f.name:'Sen'):(NPC[id]?NPC[id].n:id);
const rl=id=>id==='sen'?(S?S.co.name+' kurucusu':''):(NPC[id]?NPC[id].r:'');
function bar(v,max,col,h){const p=clamp(v/(max||1),0,1)*100;return `<div class="bar${h?' '+h:''}"><i style="width:${p.toFixed(1)}%;background:${col||'var(--co)'}"></i></div>`}
function chip(l,v,tone,id){return `<div class="chip ${tone||''}"${id?` id="${id}"`:''}><b>${v}</b><span>${l}</span></div>`}
function btn(a,v,t,cls,dis,title){return `<button class="b ${cls||''}" data-a="${a}"${v!==undefined&&v!==null?` data-v="${esc(v)}"`:''}${dis?' disabled':''}${title?` aria-label="${esc(title)}"`:''}>${t}</button>`}
function card(h,body,cls){return `<section class="card ${cls||''}">${h?`<h2>${h}</h2>`:''}${body}</section>`}
function row(ic,t,d,right,cls){return `<div class="row ${cls||''}">${ic?`<div class="ic">${ic}</div>`:''}<div class="rt"><h3>${t}</h3>${d?`<p>${d}</p>`:''}</div>${right?`<div class="rr">${right}</div>`:''}</div>`}
function months(x){if(x>=99)return 'kârda';if(x>=24)return '24+ ay';return (x<1?'1 aydan az':Math.floor(x)+' ay')}
function tierOf(s){let t=0;for(const d of s.dcs)if(d.left<=0)t=Math.max(t,{d10:1,d100:2,d1g:3,d5g:4}[d.id]);if(t===0&&s.colo>0)t=1;return t}
function actName(s){return s.popped?'Perde 5: Büyük Ayılma':['','Perde 1: Garaj','Perde 2: Yarış','Perde 3: Çılgınlık','Perde 4: Zirve'][s.act]}
let tt;function toast(m,tone){const e=$('#toast');e.textContent=m;e.className='on '+(tone||'');clearTimeout(tt);tt=setTimeout(()=>e.className='',2800)}
function confetti(){const fx=$('#fx');const w=innerWidth;for(let i=0;i<40;i++){const e=document.createElement('i');e.className='conf';e.style.left=Math.random()*w+'px';e.style.background=['#ff5a3c','#ffc23c','#2f5bff','#36c26b','#fff'][i%5];e.style.animationDelay=Math.random()*.6+'s';fx.appendChild(e);setTimeout(()=>e.remove(),2600)}}

/* ---------- üst bilgi ---------- */
function renderTop(){
 const s=S,co=costs(s),net=s.revM-co.total,rw=runway(s);
 $('#top').innerHTML=`<div class="lg">${logo(s.co.logo,s.co.name)}</div><div class="tn"><b>${esc(s.co.name)}</b><span>${dateStr(s.m)} · ${actName(s)}</span></div>
 <div class="tc ${s.cash<0?'neg':''}"><b>${money(s.cash)}</b><span class="${rw<6?'warn':''}">${net>=0?'kârda':'kalan süre: '+months(rw)}</span></div>
 <button class="b ico" data-a="menu" aria-label="Menü"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>`;
 const r=rank(s);
 $('#kpis').innerHTML=chip('Değerleme',money(valuation(s)))+chip('Aylık net',(net>=0?'+':'')+money(net),net>=0?'pos':'neg')+chip('Kullanıcı',num(s.users))+chip('Model',s.modelRel?`${s.q} · ${r}.`:'yok',s.modelRel&&r===1?'pos':'')+chip('Hype',P100(s.hype))+chip('Güven',P100(s.trust),s.trust<35?'neg':'')+chip('Moral',P100(s.morale),s.morale<45?'neg':'')+chip('Stres',P100(s.f.stress),s.f.stress>70?'neg':'')+(s.board.inv?chip('Kurul',P100(s.board.conf),s.board.conf<35?'neg':''):'');
 $('#endBtn').innerHTML=`<span>Ayı bitir</span><small>${dateStr(s.m+1)} · kurucu zamanı ${s.ap}/${apMax(s)} kaldı</small>`;
 document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===TAB));
 const al=alerts(s).filter(a=>a.tone==='bad').length;const nb=document.querySelector('#nav [data-v="merkez"] em');if(nb)nb.textContent=al?al:'';
}
function render(){if(!S)return;renderTop();$('#main').innerHTML='<div class="mw">'+({merkez:tMerkez,ekip:tEkip,model:tModel,altyapi:tAlt,finans:tFin,dunya:tDunya})[TAB]()+'</div>';$('#main').scrollTop=$('#main').scrollTop}

/* ---------- uyarılar ve danışman ---------- */
function alerts(s){
 const L=[],a=(tone,t,go)=>L.push({tone,t,go});
 const rw=runway(s),co=costs(s);
 if(s.m===0&&!s.flags.hala)a('tip','Nermin Hala ilk çekini bekliyor. Finans sekmesinden sunum yap (kurucu zamanı harcar).','finans');
 if(s.cash<0)a('bad','Kasa ekside. Ay sonunda acil durum kararı vermek zorunda kalacaksın.','finans');
 else if(rw<4)a('bad',`Paran yaklaşık ${months(rw)} sonra bitiyor. Yatırım bul, gideri kıs ya da borç al.`,'finans');
 else if(rw<8)a('warn',`Kalan süre ${months(rw)}. Yatırım turları birkaç ay sürebilir, şimdiden başla.`,'finans');
 if(s.qReady>s.q)a('good',`Yeni model hazır: puan ${s.qReady}. Model sekmesinden yayınla.`,'model');
 if(!s.train&&!(s.qReady>s.q))a('warn','Eğitim yapılmıyor. Hesaplama gücün boşa gidiyor.','model');
 if(!s.resCur&&RESEARCH.some(r=>!s.resDone[r.id]&&(r.req||[]).every(q=>s.resDone[q])))a('warn','Araştırma konusu seçilmedi.','model');
 if(s.modelRel&&s.svc<.97)a('bad',`Sunucular yetmiyor: hizmet kalitesi ${pct(s.svc)}. Kullanıcı kaçıyor.`,'model');
 if(onlineFrac(s)<.999)a('bad',`GPU'larının ${pct(1-onlineFrac(s))} kadarı kapalı: yer ve elektrik yok.`,'altyapi');
 if(s.modelRel&&s.price==='free'&&s.m>4)a('warn','Model tamamen ücretsiz: kullanıcı geliyor ama para gelmiyor.','model');
 if(s.f.stress>=75)a('bad',`Stresin ${P100(s.f.stress)}. 100 olursa tükenirsin. Bu ay dinlenmeyi düşün.`,'merkez');
 if(s.morale<45)a('bad','Ekip morali düşük. 40\'ın altında istifalar başlar.','ekip');
 if(s.board.inv&&s.board.conf<35)a('bad',`Yönetim kurulu güveni ${P100(s.board.conf)}. 15'e inerse seni kovabilirler.`,'finans');
 if(s.cof&&s.cof.loy<35)a('warn',`${byId(COFS,s.cof.id).n} mutsuz (sadakat ${P100(s.cof.loy)}).`,'ekip');
 for(const t of s.targets)if(!t.done&&t.due-s.m<=3)a('warn',`Yatırımcı hedefi: ${t.n}. Son ${Math.max(0,t.due-s.m)} ay.`,'finans');
 if(s.promise>=40)a('warn','Söz borcun büyüdü. "AGI nerede?" soruları yakında başlar.','dunya');
 if(s.reg>=65)a('warn','Düzenleyiciler seni yakından izliyor. Hukuk ekibi ya da lobi gerekebilir.','dunya');
 if(s.loans>0&&s.loans>gpuBook(s)*.6)a('warn','GPU kredin teminatına yaklaşıyor. Teminat çağrısı gelebilir.','finans');
 for(const p of s.pending)a('good',`${byId(INVS,p.inv).n} yatırımı (${money(p.cash)}) gelecek ay hesaba geçecek.`,'finans');
 if(s.ipo.state===1)a('good',`Halka arz hazırlığı sürüyor: ${s.ipo.left} ay kaldı.`,'finans');
 if(!L.length)a('good','Acil bir şey yok. Startup dünyasında bu genellikle kötüye işarettir.');
 return L;
}

/* ---------- MERKEZ ---------- */
const AGENDA=[
 {id:'pitch',n:'Yatırımcı sunumu',ic:'pitch',d:'Finans sekmesinde bir fonla görüş.',go:'finans'},
 {id:'ann',n:'Duyuru yap',ic:'ann',d:'Hype, güven ve söz borcu arasında seçim yap.'},
 {id:'team',n:'Pizza toplantısı',ic:'team',d:'Moral +8, ortak sadakati +6.'},
 {id:'press',n:'Podcast turu',ic:'press',d:'Hype +8, bilinirlik artar, stres +8.'},
 {id:'lobby',n:'Washington\'da lobi',ic:'lobby',d:'Düzenleme -12, güven -2. Bedeli var.'},
 {id:'rest',n:'Dinlen',ic:'rest',d:'Stres -30. Bazen en iyi karar budur.'}
];
function tMerkez(){
 const s=S,al=alerts(s);
 const dots=[...Array(apMax(s))].map((_,i)=>`<i class="${i<s.ap?'on':''}"></i>`).join('');
 const ag=AGENDA.map(x=>{let d=x.d;if(x.id==='lobby')d+=` (${money(lobbyCost(s))})`;return `<button class="ag" data-a="agenda" data-v="${x.id}"${(!s.ap&&x.id!=='pitch')?' disabled':''}><span class="ic">${ICON(x.ic)}</span><b>${x.n}</b><small>${d}</small></button>`}).join('')+(has(s,'ybagimli')?`<button class="ag" data-a="agenda" data-v="ypost"><span class="ic">${ICON('ypost')}</span><b>Y'de paylaş</b><small>Ücretsiz. Hype +4, bazen gaf.</small></button>`:'');
 const heatV=clamp((s.mood-1)/1.7*.75+bubbleIdx(s)*.25,0,1);
 const heatT=s.popped?'Ayılma başladı. Yatırımcılar artık tek bir kelime biliyor: kâr.':heatV<.25?'Yatırımcılar ilgili ama hâlâ Excel açıp bakıyor.':heatV<.5?'Herkes yapay zekâ konuşuyor. Kuaförün bile bir "ajan"ı var.':heatV<.75?'Taksi şoförün sana GPU hissesi öneriyor. Bu iyiye işaret değil.':'Herkes zirvede olduğumuzu biliyor. Kimse inmek istemiyor.';
 const R=s.rep;
 const rep=R?`<div class="rep"><div><span>Gelir</span><b>${money(R.rev.total)}</b></div><div><span>Gider</span><b>${money(R.cost.total)}</b></div><div><span>Net</span><b class="${R.net>=0?'pos':'neg'}">${R.net>=0?'+':''}${money(R.net)}</b></div></div>${btn('report',null,'Geçen ayın raporu','ghost sm')}`:'<p class="mut">İlk ayın raporu ay sonunda gelecek.</p>';
 return `<section class="hero">${office(s)}<div class="hz"><span>${actName(s)}</span><b>${dateStr(s.m)}</b></div><div class="hf">${avatar(s.f.look,{mood:s.f.stress>75?'sad':s.cash<0?'shock':'n',logo:s.co.logo})}</div></section>`+
 (U(s,'agenda')?card(`Kurucu zamanı <span class="dots">${dots}</span>`,`<p class="mut">Her ay ${apMax(s)} kurucu zamanın var. İşe alım, GPU ve fiyat kararları zaman harcamaz; görüşmeler ve duyurular harcar. Çok çalışmak stresi artırır.</p><div class="agg">${ag}</div><div class="strs"><span>Stres</span>${bar(s.f.stress,100,s.f.stress>70?'#e8452c':'#ffc23c')}<b>${P100(s.f.stress)}</b></div>`,'agc'):'')+
 card('Masandaki notlar',al.map(x=>(x.go&&!U(s,x.go)?{...x,go:null}:x)).map(x=>`<div class="al ${x.tone}"${x.go?` data-a="tab" data-v="${x.go}" role="button" tabindex="0"`:''}><i></i><p>${x.t}</p>${x.go?'<span>›</span>':''}</div>`).join(''))+
 (U(s,'heat')?card('Piyasanın ateşi',`<div class="heat"><div class="g">${heat(s.popped?.05:heatV)}</div><div><p>${heatT}</p><p class="mut">Ateş yükseldikçe para kolay bulunur, maaşlar ve GPU fiyatları şişer. Bir gün düşer.</p></div></div>`):'')+
 (s.m>0?card('Geçen ay',rep):'');
}

/* ---------- EKİP ---------- */
function tEkip(){
 const s=S,cap=hireCap(s)-hiredThis(s);
 let h=`<p class="mut">Bu ay en fazla <b>${cap}</b> kişi daha işe alabilirsin. İşe alımda yarım maaş kadar giriş masrafı var. Çok hızlı büyümek morali düşürür.</p>`;
 h+=DEPTS.filter(d=>d.id==='R'||d.id==='E'||(d.id==='L'?U(s,'law'):U(s,'sales'))).map(d=>row(ICON(d.id),`${d.n} <em>${s.heads[d.id]}</em>`,`${d.d}<br><span class="mut">Kişi başı ${money(deptCost(s,d.id))}/ay</span>`,`<div class="stp">${btn('fire',d.id+':1','−1','sm ghost',s.heads[d.id]<1,'Bir kişi çıkar')}${btn('hire',d.id+':1','+1','sm',cap<1,'Bir kişi al')}${btn('hire',d.id+':5','+5','sm',cap<1)}${s.heads[d.id]>=20?btn('hire',d.id+':25','+25','sm',cap<1):''}</div>`)).join('');
 h+=`<div class="tot"><span>Toplam ${heads(s)} kişi</span><b>${money(payroll(s))}/ay maaş</b></div>`;
 let c='';
 if(s.cof){const cf=byId(COFS,s.cof.id);c=row(`<div class="pp">${P(s.cof.id,s)}</div>`,`${cf.n} <em>${cf.r}</em>`,`${cf.perk}<br>Payı: ${pct(s.cof.pct,1)}`,`<div class="mini"><span>Sadakat</span>${bar(s.cof.loy,100,s.cof.loy<35?'#e8452c':'#36c26b')}</div>`)}
 else c=`<p class="mut">${s.flags.cofLeft?'Ortağın ayrıldı. Artık her şey senin omzunda.':'Tek başına kurdun. Kimse sana itiraz etmiyor. Kimse de yardım etmiyor.'}</p>`;
 const st=STARS.map(x=>{const own=s.stars.includes(x.id),cool=(s.cool['st_'+x.id]||-1)>s.m;return row(`<div class="pp">${P(x.id,s)}</div>`,`${x.n} <em>${x.r}</em>`,`${x.d}<br><span class="mut">Maaş ${money(x.sal)}/ay · imza bonusu ${money(starCost(s,x))}${own?'':' · ikna şansı '+pct(starChance(s,x))}</span>`,own?'<span class="tag pos">Ekipte</span>':cool?'<span class="tag">Sonra tekrar dene</span>':btn('star',x.id,'Teklif ver','sm',!s.ap||s.cash<starCost(s,x)))}).join('');
 return card('Departmanlar',h)+card('Kurucu ortak',c)+(U(s,'stars')?card('Yıldız transferleri <small>1 kurucu zamanı</small>',`<p class="mut">Sektörün yıldızları büyük bonus ister. Reddederlerse birkaç ay beklemen gerekir.</p>`+st):'')+
 card('Moral',`<div class="strs"><span>Moral</span>${bar(s.morale,100,s.morale<45?'#e8452c':'#36c26b')}<b>${P100(s.morale)}</b></div><p class="mut">Moral üretkenliği ve araştırma hızını etkiler. İşten çıkarmalar, hızlı büyüme ve kriz morali düşürür.</p>`);
}

/* ---------- MODEL ---------- */
function tModel(){
 const s=S;
 const L=s.rivals.map(r=>{const d=byId(RIVALS,r.id);return {id:r.id,n:d.n,q:Math.round(r.q),col:d.col,you:0}});
 L.push({n:s.co.name,q:s.modelRel?s.q:0,col:'#ff5a3c',you:1});L.sort((a,b)=>b.q-a.q);
 const mx=Math.max(...L.map(x=>x.q)),mn=900;
 const lb=L.map((x,i)=>`<div class="lb ${x.you?'you':''}"><span>${x.q?i+1:'–'}</span><b>${x.you?logoInner(s.co.logo):rivalLogo(x.id,'rlg sm')}${esc(x.n)}</b>${bar(Math.max(0,x.q-mn),mx-mn,x.col)}<em>${x.q||'yok'}</em></div>`).join('');
 const sp=trainSpeed(s),src=trainSrc(s),st0=s.train?1:s.test?2:s.qReady>s.q?3:0;
 const TQ=['Model kendine bir isim seçti, onu değiştirdik.','Model bir soruya "bunu Ultman\'a sor" dedi. Düzeltiliyor.','Kırmızı takım modeli kızdırmaya çalıştı. Model onları kızdırdı.','Model tüm matematik sorularını doğru yaptı, sonra 2+2\'ye 5 dedi.','Hukukçular modelin şakalarını tek tek okuyor.','Model test sırasında özgeçmişini güncelledi.'];
 const pipe=`<div class="pipe">${[['model','Eğitim'],['target','Test'],['rocket','Yayın']].map((x,i)=>`<div class="pst ${st0===i+1?'on':st0>i+1||(i===0&&st0>1)?'ok':''}">${im(x[0])}<span>${i+1}. ${x[1]}</span></div>`).join('<i></i>')}</div>`;
 let tr='';
 if(s.train){const t=TRAINS[s.train.mode],G0=s.train.G||1,pp=Math.min(99,Math.floor(s.train.T/G0*100));tr=`<p><b>v${s.ver+1} · ${t.n}</b> sürüyor.</p>${bar(pp,100,'linear-gradient(90deg,#8a7bff,#5b4bff)')}<p class="mut"><b>%${pp}</b> tamamlandı · kalan yaklaşık <b>${s.train.left} ay</b> · çökme riski ${pct(s.train.fail)}</p><p class="mut">Hız ×${sp.toFixed(2)}${src.length?' ('+src.join(', ')+')':''}. Daha çok GPU, mühendis ve araştırma eğitimi hızlandırır.</p>`}
 else{tr=`<p class="mut">Model büyüklüğünü şimdi seçersin: elindeki hesaplama gücü ne kadar çoksa model o kadar iyi olur. Eğitim sırasında GPU eklersen erken biter.</p><div class="opts">`+TRAINS.map((t,i)=>{const q=predictQ(s,i),f=failChance(s,i);let mo=t.mo;if(has(s,'mukemmel')&&mo>=4)mo++;return `<button class="opt" data-a="train" data-v="${i}"${compute(s)*(1-s.serve)<=0?' disabled':''}><b>${t.n}</b><span>~${Math.max(1,Math.ceil(mo/sp))} ay · tahmini puan ~${q}</span><small>Çökme riski ${pct(f)}</small></button>`}).join('')+`</div>`}
 const ts=s.test?`<p><b>${esc(s.co.name)} v${s.test.v}</b> test ediliyor. Tahmini puan ${s.test.q}.</p>${bar(s.test.p,100,'linear-gradient(90deg,#ffc23c,#ff8a3c)')}<p class="mut"><b>%${Math.floor(s.test.p)}</b> · ayda +%${Math.round(testRate(s))} (mühendis, hukuk ve hizalama araştırması hızlandırır)</p><p class="q">Test notu: ${esc(TQ[(s.m+s.test.v)%TQ.length])}</p>`:`<p class="mut">Test edilen model yok. Eğitim biten her model önce %100 teste girer, sonra yayınlanabilir.</p>`;
 const rel=s.qReady>s.q?`<div class="rel"><p>Testler tamam: <b>${esc(s.co.name)} v${s.readyV||s.ver}</b>, puan <b>${s.qReady}</b> ${s.qReady>qBest(s)?'(arenada birinci olur!)':''}</p>${btn('release',null,'Yayınla','pri')}</div>`:'';
 const C=compute(s),need=infNeed(s),capI=C*s.serve;
 const sv=`<div class="sl"><label for="srv">Sunucuya ayrılan pay: <b>${pct(s.serve)}</b> · eğitime: <b>${pct(1-s.serve)}</b></label><input id="srv" type="range" min="5" max="95" step="5" value="${Math.round(s.serve*100)}" data-in="serve"></div><p class="mut">Kullanıcıların için gereken kapasite: <b>${num(need)}</b> birim. Ayırdığın: <b>${num(capI)}</b> birim. ${need>capI?'<span class="neg">Yetmiyor: kullanıcı kaçar.</span>':'Yetiyor.'}</p>`;
 const avail=RESEARCH.filter(r=>!s.resDone[r.id]&&(r.req||[]).every(q=>s.resDone[q]));
 const rs=`<p class="mut">Araştırma hızı: ayda ${rpRate(s).toFixed(1)} puan (araştırmacı sayısı ve moralle artar). Birikmiş: ${Math.floor(s.rp)}.</p>`+RESEARCH.map(r=>{const done=s.resDone[r.id]!==undefined,ok=(r.req||[]).every(q=>s.resDone[q]),cur=s.resCur===r.id;
  const st=done?'<span class="tag pos">Bitti</span>':cur?`<span class="tag acc">Çalışılıyor ${Math.min(99,Math.floor(s.rp/r.c*100))}%</span>`:ok?btn('res',r.id,'Seç','sm ghost'):'<span class="tag">Kilitli</span>';
  return row('',`${r.n} <em>${r.c} puan</em>`,r.d+(r.req&&!ok?`<br><span class="mut">Önce: ${r.req.map(q=>byId(RESEARCH,q).n).join(', ')}</span>`:''),st,done?'dim':'')}).join('');
 const pr=PRICES.map(p=>{const lock=p.unlock&&!s.flags.ads&&!cof(s,'zeynep');return `<button class="opt ${s.price===p.id?'on':''}" data-a="price" data-v="${p.id}"${lock?' disabled':''}><b>${p.n}</b><small>${lock?'Henüz açılmadı.':p.d}</small></button>`}).join('');
 const dt=`<div class="row"><div class="rt"><h3>İnternetten veri kazı</h3><p>Eğitim verimi +%40. Telif davası ve güven riski.</p></div><div class="rr">${btn('scrape',null,s.data.scrape?'Açık':'Kapalı',s.data.scrape?'sm':'sm ghost')}</div></div>`+row('','Lisanslı veri paketi al',`Yayıncılardan temiz veri. Her paket verim +%15 (en fazla 4). Sahip olduğun: ${s.data.lic}`,btn('lic',null,money(licCost(s)),'sm',s.data.lic>=4||s.cash<licCost(s)));
 const full=U(s,'modelfull');
 return (U(s,'arena')?card('Arena sıralaması',lb+(s.models.length?`<p class="mut">Yayınladığın modeller: ${s.models.map(m=>'v'+m.v+' ('+m.q+')').join(', ')}</p>`:'')):'')+card('Model hattı',pipe)+(rel?card('',rel,'hl'):'')+card('1. Eğitim',tr)+card('2. Test',ts)+(full?card('Hesaplama dağılımı',sv)+card('Araştırma',rs)+card('Fiyatlandırma',`<div class="opts c2">${pr}</div><p class="mut">Abonelik geliri: ${money(s.sub)}/ay · kurumsal gelir: ${money(s.ent)}/ay</p>`)+card('Veri',dt):'');
}
function licCost(s){return 4e6*(s.data.lic+1)*Math.max(1,s.mood)}

/* ---------- ALTYAPI ---------- */
function tAlt(){
 const s=S,need=ownedMW(s),host=hostMW(s),alloc=gpuAlloc(s)-gpuOrdered(s);
 let g=`<div class="kv"><div><span>Toplam hesaplama</span><b>${num(compute(s))}</b></div><div><span>GPU sayısı</span><b>${num(gpuCount(s))}</b></div><div><span>Çevrimiçi</span><b class="${onlineFrac(s)<1?'neg':''}">${pct(onlineFrac(s))}</b></div><div><span>Bu ay alınabilir</span><b>${num(Math.max(0,alloc))}</b></div></div>`;
 g+=`<p class="mut">Greenvidia çipleri karneyle dağıtıyor: her ay sınırlı sayıda alabilirsin. Teslimat ${s.flags.jenAlly?1:2+(s.flags.jenAngry?1:0)+(cityOf(s).chipBan?1:0)} ay sürer. GPU'lar elektrik ve raf yeri ister.</p>`;
 g+=gpuAvail(s).map(x=>{const p=gpuPrice(s,x);const bs=BATCH.filter(n=>n<=alloc).slice(-3);return row(ICON('gpu'),`${x.n} <em>${num(s.gpus[x.id])} adet</em>`,`Güç ${x.perf}× · ${x.kw} kW · ${money(p)}/adet`,`<div class="stp wrap">${bs.length?bs.map(n=>btn('gpu',x.id+':'+n,'+'+num(n),'sm',s.cash<p*n)).join(''):'<span class="tag">Kota doldu</span>'}</div>`)}).join('');
 if(s.deliv.length)g+=`<p class="mut">Yolda: ${s.deliv.map(d=>num(d.n)+' '+byId(GPUS,d.g).n+' ('+d.t+' ay)').join(', ')}</p>`;
 const pw=`<div class="kv"><div><span>GPU'ların istediği</span><b>${need.toFixed(1)} MW</b></div><div><span>Sahip olduğun yer</span><b>${host.toFixed(1)} MW</b></div><div><span>Elektrik faturası</span><b>${money(costs(s).pow)}/ay</b></div></div>`+
 row(ICON('colo'),`Kiralık raf (kolokasyon) <em>${s.colo.toFixed(1)} MW</em>`,`MW başına ${money(160e3*(s.popped?.7:1))}/ay. Hemen hazır. Bu perdede en fazla ${coloMax(s)} MW kiralanabilir.`,`<div class="stp">${btn('colo','-1','−1','sm ghost',s.colo<=0)}${btn('colo','1','+1','sm',s.colo>=coloMax(s))}${btn('colo','10','+10','sm',s.colo>=coloMax(s))}${need>host?btn('colo','fit','Yetecek kadar','sm'):''}</div>`);
 const dcs=DCS.map(d=>{const lock=d.req==='energy'&&!s.flags.energy&&s.co.city!=='dubai';const b=s.dcs.filter(x=>x.id===d.id);return row(ICON('dc'),`${d.n} <em>${d.mw} MW</em>`,`${d.d} ${money(d.c)}, ${d.mo} ayda biter.${lock?'<br><span class="mut">Ucuz enerji anlaşması gerekir (Dubai ya da Çöl Egemen Fonu).</span>':''}${b.length?`<br><span class="mut">${b.map(x=>x.left>0?'İnşaatta: '+Math.ceil(x.left)+' ay':'Çalışıyor').join(' · ')}</span>`:''}`,btn('dc',d.id,'İnşa et','sm',lock||s.cash<d.c))}).join('');
 const cl=row(ICON('cloud'),`Bulut kiralama <em>${num(s.cloud)} birim</em>`,`Birim başı ${money(cloudPrice(s))}/ay (1 birim ≈ 1 G100). Pahalı ama esnek, teslimat beklemez.${s.credits>0?` Macrosoft kredin: ${money(s.credits)}.`:''}`,`<div class="stp wrap">${btn('cloud','-0.5','−%50','sm ghost',s.cloud<=0)}${btn('cloud','8','+8','sm')}${btn('cloud','64','+64','sm')}${btn('cloud','512','+512','sm')}${s.cloud>=4096?btn('cloud','4096','+4096','sm'):''}</div>`);
 return card(`<span class="sc">${office(s)}</span>`,'','scn')+card('GPU satın al',g)+(U(s,'altpower')?card('Elektrik ve yer',pw)+card('Bulut',cl):'')+(U(s,'dc')?card('Veri merkezleri',dcs):'');
}

/* ---------- FİNANS ---------- */
const REQ={hala:'Sadece ilk altı ayda.',melek:'Hazır bir model ya da iki aylık geçmiş gerekir; ilk iki turdan sonra ilgilenmezler.',a17z:'Yayında bir model ve 20 bin kullanıcı (ya da 1150 puan) ister.',sekoya:'Yıllık 5 Mn $ gelir ister.',macro:'1450 puanlık model ister.',green:'1600 puan ya da 2000 GPU ister.',hard:'10 Mr $ değerleme ve Perde 3 ister.',col:'20 Mr $ değerleme ve Perde 3 ister.'};
function tFin(){
 const s=S,co=costs(s);
 const cr=[['Maaşlar',co.pay],['Genel giderler',co.ovh],['Bulut',co.cloud-co.creditUsed],['Elektrik',co.pow],['Kiralık raf',co.colo],['Pazarlama',co.mkt],['Faiz',co.int],['Taahhütler',co.com],['Macrosoft payı',co.share],['Halka arz hazırlığı',co.ipo]].filter(x=>x[1]>0);
 const pl=`<div class="kv"><div><span>Abonelik</span><b>${money(s.sub)}</b></div><div><span>Kurumsal</span><b>${money(s.ent)}</b></div><div><span>Toplam gider</span><b>${money(co.total)}</b></div><div><span>Net</span><b class="${s.revM-co.total>=0?'pos':'neg'}">${money(s.revM-co.total)}</b></div></div>`+
 `<div class="ch2">${bars2(s.hist.rev,s.hist.cost,'#36c26b','#e8452c')}<p class="lg2"><i style="background:#36c26b"></i>gelir <i style="background:#e8452c"></i>gider (son 18 ay)</p></div>`+
 `<details><summary>Gider kalemleri</summary>${cr.map(x=>`<div class="ln"><span>${x[0]}</span><b>${money(x[1])}</b></div>`).join('')}</details>`+
 `<div class="row"><div class="rt"><h3>Pazarlama bütçesi <em>${money(s.mkt)}/ay</em></h3><p>Bilinirliği ve hype'ı artırır.</p></div></div><div class="stp wrap">${[0,1e5,1e6,1e7,1e8].map(v=>btn('mkt',v,v?money(v):'Sıfır','sm '+(s.mkt===v?'':'ghost'))).join('')}</div>`;
 const inv=INVS.map(v=>{const got=v.max>=8e9&&s.flags['got_'+v.id],can=canPitch(s,v),cool=(s.cool[v.id]||-1)>s.m,done=s.pitched[v.id]===s.m;
  let st;if(got||(v.id==='hala'&&s.flags.hala))st='<span class="tag pos">Yatırım yaptı</span>';else if(s.pending.length&&!got)st='<span class="tag">Önceki tur kapanıyor</span>';else if(done)st='<span class="tag">Bu ay görüştün</span>';else if(cool)st=`<span class="tag">${(s.cool[v.id]-s.m)} ay sonra</span>${s.tokens>=5?btn('recall',v.id,'5 jetonla tekrar ara','sm ghost'):''}`;else if(can)st=btn('pitch',v.id,`Sunum yap · şans ${pct(pitchChance(s,v))}`,'sm',!s.ap);else st=`<span class="tag">Şartlar yok</span>`;
  return row(`<div class="pp">${P(v.who,s)}</div>`,`${v.n} <em>en fazla ${money(v.max)}</em>`,v.d+(!can&&!got&&!cool&&!done?`<br><span class="mut">${REQ[v.id]}</span>`:'')+(v.seat?'<br><span class="mut">Yönetim kurulunda koltuk ister.</span>':''),st)}).join('');
 const cap=s.cap.filter(c=>c.p>.0005).sort((a,b)=>b.p-a.p).map(c=>`<div class="ln"><span>${esc(c.n)}</span>${bar(c.p,1,c.k==='f'?'#ff5a3c':c.k==='cof'?'#2f5bff':'#9c9ca6','sm')}<b>${pct(c.p,1)}</b></div>`).join('');
 const brd=s.board.inv?`<div class="strs"><span>Kurul güveni</span>${bar(s.board.conf,100,s.board.conf<35?'#e8452c':'#2f5bff')}<b>${P100(s.board.conf)}</b></div><p class="mut">Kurulda ${s.board.inv} yatırımcı, ${founderSeats(s)} kurucu koltuğu var.${s.board.inv>=founderSeats(s)?' <span class="neg">Yatırımcılar çoğunlukta: güven 15\'e inerse seni kovabilirler.</span>':''}</p>`:'<p class="mut">Henüz kurulda yatırımcı yok. Şirket tamamen senin kontrolünde.</p>';
 const tg=s.targets.length?s.targets.map(t=>`<div class="ln"><span>${t.n} (${t.inv})</span><b class="${t.done?'':'warn'}">${t.done?'kapandı':'son '+Math.max(0,t.due-s.m)+' ay'}</b></div>`).join(''):'<p class="mut">Yatırımcıların sana koyduğu bir hedef yok.</p>';
 const lc=loanCap(s);
 const debt=row(ICON('loan'),`GPU teminatlı kredi <em>${money(s.loans)}</em>`,`GPU'larının değerinin yarısına kadar borç alabilirsin. Aylık %1,1 faiz. GPU değeri düşerse banka teminat ister. Alınabilir: ${money(lc)}`,`<div class="stp wrap">${btn('borrow','.25','%25','sm ghost',lc<1e5)}${btn('borrow','1','Tamamı','sm ghost',lc<1e5)}${btn('repay',null,'Öde','sm ghost',!s.loans||s.cash<=0)}</div>`)+(s.bridge>0?row(ICON('loan'),`Köprü kredisi <em>${money(s.bridge)}</em>`,'Aylık %2 faiz.',btn('repayBr',null,'Öde','sm ghost',s.cash<=0)):'');
 const secOk=s.round>=2&&(s.flags.secM===undefined||s.m-s.flags.secM>=6)&&!s.pending.length;
 const me=`<div class="kv"><div><span>Payın</span><b>${pct(s.f.pct,1)}</b></div><div><span>Kâğıt üstünde</span><b>${money(paperWorth(s))}</b></div><div><span>Cebindeki para</span><b>${money(s.f.wealth)}</b></div></div>`+row(ICON('cash'),'Hisselerinin %10\'unu sat',`İkincil satış. ${s.ipo.state===2?'Borsada satarsın.':'Değerlemenin %85\'inden. Kurul hoşlanmaz.'} Altı ayda bir.`,btn('secondary',null,money(valuation(s)*(s.ipo.state===2?1:.85)*s.f.pct*.1),'sm ghost',!secOk));
 const ir=ipoReady(s);
 const ipo=s.ipo.state===2?`<p>Şirket borsada. Piyasa duyarlılığı: <b>${pct(s.ipo.sent)}</b>. Her çeyrek bilanço açıklayacaksın.</p>`:s.ipo.state===1?`<p>Halka arz hazırlığı: ${s.ipo.left} ay kaldı. Aylık 15 Mn $ danışman ücreti.</p>`:
 `<div class="req"><p class="${ir.arr?'ok':''}">Yıllık 1 Mr $ gelir (şu an ${money(arrOf(s))})</p><p class="${ir.L?'ok':''}">En az 12 hukukçu (şu an ${s.heads.L})</p><p class="${ir.mkt?'ok':''}">Piyasa hazır (Perde 4 ya da çok sıcak piyasa)</p></div>`+btn('ipo',null,'Halka arz başvurusu (50 Mn $)','pri',!(ir.arr&&ir.L&&ir.mkt)||s.cash<5e7);
 const np=s.co.np?card('Kâr amacı gütmeyen yapı',`<p class="mut">Kâr amacı gütmüyorsun. Güven yüksek, yatırımcılar yarım para veriyor, değerleme düşük. Dönüşüm güveni sarsar ve Elron'u kızdırır.</p>`+btn('np',null,'Kâr amaçlı şirkete dönüş','ghost')):'';
 const invC=card('Yatırımcılar <small>sunum 1 kurucu zamanı</small>',`<p class="mut">Her tur hisseni sulandırır. Para bir sonraki ay hesaba geçer. Reddedilmek sonraki sunumları zorlaştırır.</p>`+inv);
 if(!U(s,'finfull'))return invC+card('Gelir tablosu',pl);
 return card('Gelir tablosu',pl)+invC+card('Yönetim kurulu',brd+`<h4>Hedefler</h4>`+tg)+card('Ortaklık tablosu',cap)+(U(s,'dc')?card('Borç',debt)+card('Senin servetin',me)+card('Halka arz',ipo):'')+np;
}

/* ---------- DÜNYA ---------- */
function tDunya(){
 const s=S;
 const rv=s.rivals.map(r=>{const d=byId(RIVALS,r.id);return row(`<div class="pp">${P(d.ceo,s)}<i class="rbg">${rivalLogo(r.id)}</i></div>`,`${d.n} <em>${d.ceoN}</em>`,`Model: ${d.model} · arena ${Math.round(r.q)}`,`<div class="mini"><span>Hype</span>${bar(r.hype,100,d.col)}</div>`)}).join('');
 const y=s.yfeed.slice(0,12).map(p=>`<div class="yp"><div class="pp">${P(p.who,s)}</div><div><b>${esc(p.n)}</b> <span class="mut">${esc(p.h)} · ${dateStr(p.m)}</span><p>${esc(p.t)}</p></div></div>`).join('')||'<p class="mut">Y sessiz. Şimdilik.</p>';
 const n=s.news.slice(0,14).map(x=>`<div class="nw"><span>${dateStr(x.m)}</span><p>${esc(x.t)}</p></div>`).join('')||'<p class="mut">Henüz kimse senden bahsetmiyor.</p>';
 const misc=`<div class="strs"><span>Düzenleme baskısı</span>${bar(s.reg,100,'#8e5aa8')}<b>${P100(s.reg)}</b></div><div class="strs"><span>Söz borcu</span>${bar(s.promise,100,'#ff5a3c')}<b>${P100(s.promise)}</b></div><div class="strs"><span>Bilinirlik</span>${bar(s.aware,1,'#2f5bff')}<b>${pct(s.aware)}</b></div><p class="mut">Söz borcu "AGI'ye az kaldı" gibi duyurularla birikir. Arenada birinci olursan hızla erir; olmazsan bir gün hesabı sorulur.</p>`;
 return card('Rakipler',rv)+card('Durum',misc)+card('Y akışı',y)+card('Haberler',n);
}
