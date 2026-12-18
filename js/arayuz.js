/* AGI'ye Az Kaldı · Deney 16 · arayüz taslağı birebir (AGI-Arayuz.html).
 * Tiyee isteği (18.12): taslaktaki ekranlar, açık renkler, garaj/ofis sahnesi ana görüntü. Sunucu kendi sekmesinde.
 * Oyun mekaniği Siyabend'in Deney katmanından gelir; bu dosya ekranların düzenini ve görünümünü taslağa göre kurar.
 * taslak.js'ten sonra yüklenir. ?eski=1 ile eski görünüm. */
'use strict';
if(G.TASLAK&&G.HFT){
/* taslaktaki yüz çizimleri (AGI-Arayuz.html, portrait) */
const TKP={baba:['Baba','#ffd294','#b5653c','#8a7571',1],anne:['Anne','#ffcfcf','#248375','#613636',2],ozan:['Ozan','#addec6','#fa733f','#3d293e',3],kaan:['Kaan Hoca','#d2c8fe','#534695','#343150',4],hala:['Nermin Hala','#f5bfc4','#86518b','#884233',2],eniste:['Enişte','#ffdfae','#49587d','#514055',1],cem:['Cem','#baeadf','#306966','#3d2537',0],gen1:['Mehmet Abi','#f8d5a4','#445779','#382432',1],gazete:['Selin','#fed8ab','#4f7867','#804435',4],gen2:['Derya','#c7dbff','#3752b3','#3b253d',2],sen:['Deniz','#cabfff','#6756e8','#302641',0]}
const tkPor=(id='sen',size=44,mood=0)=>{
const [name,bg,coat,hair,h]=TKP[id]||TKP.sen;return `<svg width="${size}" height="${size}" viewBox="0 0 80 80" role="img" aria-label="${name}" style="border-radius:50%;background:${bg}"><g stroke="#2d243c" stroke-width="2.4" stroke-linejoin="round">
${h===2?`<path fill="${hair}" d="M13 57Q8 0 40 7T66 60Z"/>`:''}
<path d="M5 86q0-26 35-26t35 26" fill="${coat}"/><rect x="33" y="53" width="14" height="16" rx="7" fill="#dd875e"/>
<path d="M20 35q-13-6-8 9 2 5 9 4m38-13q13-6 8 9-2 5-9 4" fill="#f7b182"/>
<rect x="17" y="12" width="46" height="50" rx="21" fill="#ffc296"/>
<path fill="${hair}" d="${h===1?'M18 39Q9 16 23 11 45-3 60 17L66 15Q69 34 61 36L57 24Q34 29 24 22Z':h===2?'M18 42Q4 5 39 5T62 40Q59 24 38 17Q34 28 21 31Z':h===3?'M18 41Q3 15 37 7T62 40L55 22Q43 32 22 27Z':'M18 39Q2 27 14 17 13 7 26 9 32-2 43 7 54-1 59 10 78 14 62 36L57 23Q48 30 39 22Q28 32 23 25Z'}"/>
${h===3?'<path d="M13 24Q17-2 44 5Q58 6 65 21L72 26 15 27Z" fill="#5852d8"/>':''}
<g stroke="none" fill="#322742"><ellipse cx="31" cy="39" rx="2.5" ry="3.5"/><ellipse cx="50" cy="39" rx="2.5" ry="3.5"/></g>
<path d="m41 41 2 5-4 1" fill="none" stroke="#ce704c" stroke-linecap="round"/>
${h===4||id==='sen'||id==='hala'?'<g fill="none"><circle cx="30" cy="39" r="9"/><circle cx="51" cy="39" r="9"/><path d="M39 38h3"/></g>':''}
${h===1?`<path fill="${hair}" d="M25 52Q31 43 40 47 50 44 56 52L45 54 40 51 34 54Z"/>`:`<path d="M34 51q6 ${mood?-4:6} 12 0" fill="none" stroke-linecap="round"/>`}
</g></svg>`}
const P2=(id,sz)=>TKP[id]?tkPor(id,sz):`<span class="tkpp" style="width:${sz}px;height:${sz}px">${P(id,S)}</span>`;
const pathsA={home:'M3 10l9-7 9 7v10H3z M9 20v-7h6v7',lab:'M9 3h6M10 3v6L4 19q0 2 2 2h12q2 0 2-2l-6-10V3M7.5 14h9',team:'M14 21v-2q0-5-6-5t-6 5v2 M8 4a4 4 0 1 1 0 8 4 4 0 1 1 0-8 M16 5q6 3 0 7m1 3q5 0 5 6',money:'M20 8H5Q1 8 4 5L17 3v5M3 7v12q0 2 2 2h15V8 M21 12h-5a2 2 0 0 0 0 4h5z',right:'m9 5 7 7-7 7',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2',cpu:'M5 5h14v14H5z M9 9h6v6H9z M9 2v3m6-3v3m-6 14v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',ok:'m4 12 5 5 11-11',plus:'M5 12h14M12 5v14',light:'M12 1 3 14h8l-1 9 11-14h-9z',calendar:'M3 5h18v16H3zM3 10h18M8 3v4m8-4v4',chat:'M21 11q0 8-9 8H8l-5 3 1-7Q-1 3 12 3q9 0 9 8M8 10h8m-8 4h4'};
const ic=(k,w=20)=>`<svg aria-hidden="true" width="${w}" height="${w}" viewBox="0 0 24 24" fill="${['play','light','heart','star','fire'].includes(k)?'currentColor':'none'}" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9"><path d="${pathsA[k]}"/></svg>`;
/* taslaktaki küçük yapı taşları: box, kv, row, chip, tile, title */
const box=(x,cls='')=>`<section class="box ${cls}">${x}</section>`;
const kv=(a,b)=>`<div class="kv"><span>${a}</span><b>${b}</b></div>`;
const row=(a,b)=>`<div class="row tkr">${a}${b}</div>`;
const chip=(t,cls='')=>`<span class="badge ${cls}">${t}</span>`;
const act=(a,v)=>`data-a="${a}"${v!=null?` data-v="${esc(v)}"`:''}`;
const tile=(a,v,ico,title,sub,right='',cls='',dis=false)=>`<button ${act(a,v)} class="tile ${cls}"${dis?' disabled':''}><span class="em">${ic(ico,21)}</span><span class="fill">${title}<small>${sub}</small></span>${right||ic('right',16)}</button>`;
const goTo=(tab,sel,t)=>JSON.stringify({tab,sel,t:t||''});
const title=(x,t)=>`<div class="heading"><div class="cap">${x}</div><h1>${t}</h1></div>`;
const strip=t=>String(t).replace(/^(\p{Extended_Pictographic}|\p{Emoji_Presentation}|[\u200d\uFE0F])+\s*/u,'');
const netM2=s=>Math.round(monthRev(s)-monthCost(s).total);
const runTxt=(s,extra=0)=>{const n=netM2(s)+extra;return n>=0?'Kârdasın':Math.max(0,Math.floor(s.cash*WPM/(-n)))+' hafta'};
const ago=(s,w)=>w==null||s.w-w<1?'Bu hafta':(s.w-w)+' hf önce';
const FAM=['baba','anne','hala','eniste','ozan','cem'];

/* garaj ya da ofis: taslaktaki sahne. Garajda taslağın gün batımı çizimi, sonraki ofislerde oyunun ofis çizimi aynı çerçevede */
function hero(s){const O=OFFICES[s.office]||{n:'Garaj'};
 const art=s.office===0?TKSTUDIO():(G.ofisSahne?G.ofisSahne(s):`<div class="tkoff">${office(s)}</div>`);
 const ppl=s.staff.length?` · ${s.staff.length+1} kişi`:'';
 return `<div class="pic">${art}<span class="loc">${esc(s.office===0?'Babanın garajı':O.n)}${ppl}</span>${G.ofisYonetim?G.ofisYonetim(s):''}</div>`}
/* proje kutusu: taslaktaki "İlk modelin · Kıvılcım v1" kutusu, oyunun gerçek projesiyle */
function step(done,label,val){return done?`<span class="step">${ic('ok',16)} ${label}</span>`:`<span class="step todo">${label}${val?' '+val:''}</span>`}
const detay=`<button data-a="tab" data-v="proje" class="badge" style="padding:4px 10px">Ayrıntı</button>`;
function pBox(s,p){
 if(!p)return '';const first=!(s.models||[]).length,nmz=esc(projName(s,p));
 if(p.kind==='model'&&['egitim','bekle','cila'].includes(p.phase)){
  const R=recipe(s,p),w=Math.min(R.w,p.work*MK),cila=p.phase==='cila',mDone=p.phase!=='egitim';
  const kalan=[!mDone,p.r<p.R,p.e<p.E].filter(Boolean).length;
  const ch=cila?chip('Hazır','ok'):mDone?chip(ic('clock',15)+' '+kalan+' iş kaldı'):chip(ic('clock',15)+' '+weeksLeft(s,p)+' hafta');
  return box(`${row(`<div><div class="cap">${first?'İlk modelin':'Yeni sürüm'}</div><h2>${nmz}</h2></div>`,ch)}
<div class="progress"><i style="width:${Math.min(100,100*w/Math.max(1,R.w)).toFixed(1)}%"></i></div>
${row(`<span class="sub">Makine eğitimi</span>`,`<b>${num(w)} / ${num(R.w)} işlem</b>`)}<div class="rule"></div>${row(`<span class="tksteps">${step(p.r>=p.R,'Araştırma',`${Math.round(p.r)}/${p.R}`)}${step(p.e>=p.E,'Mühendislik',`${Math.round(p.e)}/${p.E}`)}</span>`,cila?`<button data-a="mRel" class="badge ok" style="padding:4px 10px">${ic('light',15)} Yayınla</button>`:detay)}`,'tkproj')}
 if(p.phase==='hazir')return box(`${row(`<div><div class="cap">Yayına hazır</div><h2>${nmz}</h2></div>`,chip('Hazır','ok'))}<p class="sub" style="margin:10px 0 14px">Sen onay vermeden yayınlanmaz.</p><button data-a="relOpen" data-v="${p.kind==='model'?'m':'p'}" class="mini hot full">${ic('light',17)} Yayın onayı ver</button>`,'tkproj');
 const pr=projProg(s,p),phases=p.kind==='model'?['veri','egitim','test']:['gelistir','test'],ix=phases.indexOf(p.phase);
 return box(`${row(`<div><div class="cap">${p.kind==='model'?'Model':p.kind==='upd'?'Güncelleme':'Ürün'}</div><h2>${nmz}</h2></div>`,chip(ic('clock',15)+' '+weeksLeft(s,p)+' hafta'))}
<div class="progress"><i style="width:${Math.min(100,100*pr).toFixed(1)}%"></i></div>
${row(`<span class="sub">${esc(PHN[p.phase]||'')}</span>`,`<b>%${Math.round(pr*100)}</b>`)}<div class="rule"></div>${row(`<span class="tksteps">${phases.map((x,i)=>step(i<ix,PHN[x])).join('')}</span>`,detay)}`,'tkproj')}
function vBox(s){const j=s.vjob;if(!j)return '';const D=DSRC[j.src]||{n:'Veri'},Pl=plan(s,1),first=!(s.models||[]).length;
 return box(`${row(`<div><div class="cap">${first?'İlk modelin':'Yeni sürüm'}</div><h2>Veri seti</h2></div>`,chip(ic('clock',15)+' '+(Pl.vDone!=null?Pl.vDone:'?')+' hafta'))}
<div class="progress"><i style="width:${Math.min(100,100*j.prog/Math.max(1,j.need)).toFixed(1)}%"></i></div>
${row(`<span class="sub">Senin işin · ${esc(D.n)}</span>`,`<b>${Math.round(j.prog)} / ${j.need} saat</b>`)}<div class="rule"></div>${row(`<span class="tksteps">${step(false,'Veri seti')}${step(false,'Makine eğitimi')}</span>`,detay)}`,'tkproj')}
function startBox(s){const first=!(s.models||[]).length,has=(s.vsets||[]).length>0;
 return box(`${row(`<div><div class="cap">${first?'İlk modelin':'Sıradaki proje'}</div><h2>${first?'Henüz başlamadın':'Yeni bir proje seç'}</h2></div>`,'')}
<p class="sub" style="margin:10px 0 14px">${has?'Veri setin hazır. Makineye ver, eğitim başlasın.':'Model veriyle eğitilir. Önce bir veri seti hazırla.'}</p>${has?`<button data-a="newModel" class="mini hot full">Model eğit</button>`:`<button data-a="dsNew" class="mini hot full">Veri seti hazırla</button>`}`,'tkproj')}
function projBoxes(s){let h='';if(s.mp)h+=pBox(s,s.mp);else if(s.vjob)h+=vBox(s);if(s.pp)h+=pBox(s,s.pp);if(!s.mp&&!s.pp&&!s.vjob)h+=startBox(s);return h}
/* yan kutu: kurucunun şu anki işi ya da boş saati */
function side(s){const J=curJob(s);
 if(J)return tile('tab',J.k==='g'?'para':'proje','clock',esc(strip(J.n)),`${fSaat(s)} saatin bu işte · +${isGucu(s,J.k)}/hf ilerler`,chip('Sürüyor'));
 const yan=acildi(s,'yanis');
 return yan?tile('goTo',goTo('para','[data-a="gig"]'),'clock',`Bu hafta ${fSaat(s)} saatin var`,'Makine çalışırken yan iş al.',ic('plus',19))
  :s.vjob?tile('tab','proje','clock',`Bu hafta ${fSaat(s)} saatin var`,'Bir iş seç.',ic('plus',19))
  :tile('dsNew',null,'clock',`Bu hafta ${fSaat(s)} saatin var`,'Veri seti hazırlarsan saatin işe gider.',ic('plus',19))}
function queueBox(s){const Q=queue(s);if(Q.length<2)return '';
 return box(`<div class="cap">Sırada · biri bitince sıradaki başlar</div><div class="tight">${Q.slice(1).map((x,i)=>row(`<span>${i+2}. ${esc(strip(x.n))}</span>`,`<button data-a="isSec" data-v="${x.k}" class="badge" style="padding:4px 10px">Şimdi</button>`)).join('')}</div>`,'tkq')}
function machineTile(s){if(!acildi(s,'kira'))return '';const m=s.mp,tr=m&&m.phase==='egitim';
 if(kiraOn(s)){const k=s.kira;return tile('tab','sunucu','cpu','Makinen kirada',`${Math.ceil((k.until-s.w)/WPM)} ay kaldı · +${money(k.tf*k.rate)}/ay`,chip('Kirada','ok'))}
 if(!tr&&kiraTF(s)>0)return tile('tab','sunucu','cpu','Makinen boşta','Kiraya verirsen ayda para getirir.');return ''}
/* takvim: taslaktaki "Önündeki dört hafta" */
function diary(s){return box('<div class="cap">Önündeki dört hafta</div><div class="schedule">'+calWeeks(s).slice(0,4).map(x=>{const t=x.it.map(strip);return `<div class="${t.length?'marked':''}"><b>${esc(dateStr(x.w).split(' ')[0].slice(0,3))} · ${x.w%WPM+1}</b><br>${esc(t.join(' / ')||'Serbest')}</div>`}).join('')+'</div>','wideonly')}
/* sağ sütun */
function famNote(s){const L=(s.aileMsg||[]).filter(m=>m&&m.t);const m=L[0];
 if(!m)return `<div class="note story">${P2('anne',42)}<div class="fill"><div class="cap">Aile grubu</div><p>Grup sessiz. Annen “son görülme”ne bakıyor.</p></div></div>`;
 return `<div class="note story">${P2(m.who,42)}<div class="fill"><div class="cap">${esc(nm(m.who))}  ·  ${ago(s,m.w)}</div><p>${esc(m.t)}</p></div></div>`}
function note(s,m,story){return `<div class="note ${story?'story':''}">${P2(m.who,42)}<div class="fill"><div class="cap">${esc(nm(m.who))}  ·  ${ago(s,m.w)}</div><p>${esc(m.t)}</p></div></div>`}
function speedpick(s){const on=acildi(s,'tempo');
 return `<div class="select" role="group" aria-label="Çalışma tempon">${Object.keys(TEMPO).map(k=>{const x=TEMPO[k],a=(on?s.tempo||'n':'n')===k;return `<button data-a="tempo" data-v="${k}" class="${a?'active':''}" aria-pressed="${a}"${on||k==='n'?'':' disabled'}>${x.n}<br><small>${x.h} sa · ${x.aile>0?'+'+x.aile:x.aile<0?'−'+(-x.aile):'0'} aile</small></button>`}).join('')}</div>${on?'':'<p class="sub" style="margin-top:8px">Tempo seçimi ilk modelinden sonra açılır.</p>'}`}
function coachText(s){const a=G.advice?G.advice(s):null;if(a&&a.t)return a;
 const J=curJob(s),m=s.mp,u=users(s);
 if(m&&m.phase==='egitim')return {t:`Eğitim arkada sürüyor, yaklaşık ${weeksLeft(s,m)} hafta. Kurucunun zamanı ve makinenin zamanı ayrı.${J?'':' Bu arada bir yan iş alabilirsin.'}`};
 if(u)return {t:`Şu an ${num(Math.round(u*svc(s)))} kişiye hizmet veriyorsun. Yeni ekip üyesi almadan kapasiteyi kontrol et.`};
 return {t:'Kurucunun zamanı ve makinenin zamanı ayrı. Makine çalışırken sen de bir iş yap.'}}
function coach(s){if(CFG.kaanMute)return '';const a=coachText(s);
 return box(`<div class="cap">Kaan Hoca’nın notu</div><div class="flex">${P2('kaan',48)}<p>${esc(a.t)}</p></div>${a.sel?`<button data-a="goTo" data-v="${esc(goTo(a.tab,a.sel,a.t))}" class="mini" style="margin-top:10px">Göster</button>`:''}`,'wideonly coach')}

/* ---------- OFİS: taslaktaki ana ekran ---------- */
G.tOfis=tOfis=function(){const s=S;hInit(s);
 const A=hero(s)+'<div id="tkMeterSlot"></div>'+projBoxes(s)+side(s)+queueBox(s)+machineTile(s)+diary(s);
 const B=famNote(s)+box(`<div class="cap">Çalışma tempon</div>${speedpick(s)}`)+tile('tab','para','money','Nakit planı','Mevcut bütçeyle · '+runTxt(s))+coach(s);
 return CL(1)+A+CL(2)+B};

/* ---------- PROJE: taslaktaki "Atölye · Projeler" ---------- */
{const _t=tProje;G.tProje=tProje=function(){const s=S,J=curJob(s);
 return title('Atölye','Projeler')+tile('tab','ekip','clock','Kurucu takvimi',J?`${esc(strip(J.n))} · +${isGucu(s,J.k)}/hf`:`${fSaat(s)} saat boş · Bir iş seç`)+_t()}}

/* ---------- SUNUCU: taslaktaki sunucu kutusu, kendi sekmesinde ---------- */
{const _t=tSunucu;G.tSunucu=tSunucu=function(){const s=S,u=users(s),sv=svc(s),srv=Math.round(u*sv),cap=needTF(s)>0?Math.round(u*serveTF(s)/needTF(s)):Math.max(u,Math.round(serveTF(s)*2000));
 const own=HW.filter(x=>s.hw[x.id]);const top=own.length?own[own.length-1].n:'Oyuncu bilgisayarı';
 const b=box(`<div class="cap">Sunucu</div><h2>${esc(top)}</h2>${kv('Eğitim hızı',num(mkRate(s))+' işlem / hf')}${kv('Haftalık kullanıcı talebi',num(u))}${kv('Hizmet alan',num(srv))}${kv('Kapasite',num(cap))}<div class="progress"><i style="width:${Math.min(100,u*100/Math.max(1,cap)).toFixed(1)}%${u>cap?';background:var(--warn)':''}"></i></div><small>${u>cap?`${num(u-srv)} kişiye hizmet veremiyorsun. `:''}Gelir yalnızca hizmet alan kullanıcıdan gelir.</small>`,'tksrv');
 return title('Makine','Sunucu')+b+_t()}}

/* ---------- EKİP: taslaktaki "Kurucu ve ekip · Kim ne yapıyor?" ---------- */
{const _t=tEkip;G.tEkip=tEkip=function(){const s=S,U=ust(s);
 const us=acildi(s,'ust')?`<div class="rule"></div><div class="ustr">${Object.keys(CAT).map(c=>{const u=U[c],k=CAT[c];return `<div class="ust" style="--cc:${k.c}"><b>${k.ic} ${u.l}</b><i><i style="width:${(100*u.x/ustNeed(u.l)).toFixed(0)}%"></i></i></div>`}).join('')}</div>`:'';
 const f=box(`<div class="flex">${P2('sen',52)}<div><h3>${esc(s.f.name)}</h3><small>Kurucu · ${fSaat(s)} saat bu hafta</small></div></div><div class="rule"></div>${speedpick(s)}${us}`,'tkfounder');
 return title('Kurucu ve ekip','Kim ne yapıyor?')+f+side(s)+_t()}}

/* ---------- KASA: taslaktaki "Aylık görünüm · Kasa" ---------- */
{const _t=tPara;G.tPara=tPara=function(){const s=S,net=netM2(s),c=monthCost(s),r=monthRev(s),bi=billInfo(s);
 const H=(s.hist||[]).slice(-5).map(x=>({c:x.cash,m:x.m})).concat([{c:s.cash,m:null}]),mx=Math.max(1,...H.map(x=>Math.abs(x.c)));
 const lg=`<div class="ledger">${H.map(x=>`<div><i style="height:${Math.max(2,Math.round(62*Math.max(0,x.c)/mx))}px"></i>${x.m==null?'Şimdi':esc(AYLAR[x.m%12].slice(0,3))}</div>`).join('')}</div>`;
 const neg=v=>'−'+money(Math.abs(v));
 const a=box(`<div class="cap">Kullanılabilir para</div>${row(`<span class="metric">${money(s.cash)}</span>`,chip(runTxt(s),net>=0?'ok':''))}${lg}<div class="rule"></div>${kv('Gelir',money(r))}${kv('Yaşam gideri',neg(c.live))}${c.sal?kv('Maaş',neg(c.sal)):''}${c.rent?kv('Ofis kirası',neg(c.rent)):''}${c.host?kv('Barındırma ve elektrik',neg(c.host)):''}${c.cloud?kv('Bulut',neg(c.cloud)):''}${c.loan?kv('Kredi faizi',neg(c.loan)):''}${c.olcek?kv('Destek ve altyapı',neg(c.olcek)):''}${c.reg?kv('Düzenleme harcı',neg(c.reg)):''}${c.pay?kv('Yatırımcı payı',neg(c.pay)):''}${c.guv?kv('Güvenlik',neg(c.guv)):''}${c.vergi?kv('Vergi',neg(c.vergi)):''}${c.faiz?kv('Vergi borcu faizi',neg(c.faiz)):''}${c.ord?kv('Yerleşke hizmetleri',neg(c.ord)):''}${c.taksit?kv('Ayrılık taksiti',neg(c.taksit)):''}${c.vergiErt?kv('Ertelenen vergi (borca yazılır)',money(c.vergiErt)):''}${kv('Aylık fark',`<span class="${net<0?'minus':'plus'}">${net<0?'−':'+'}${money(Math.abs(net))}</span>`)}`,'tkcash');
 const b=box(`<div class="cap">Sonraki hesap kesimi</div><h2>${bi.k} hafta sonra</h2>${kv('Beklenen kasa',money(Math.round(bi.after)))}<div class="rule"></div><p class="sub">Düzenli gelir ve giderler sabit varsayıldı. Yan iş teslimi ve tek seferlik alımlar hariç.</p>`,'tkcut');
 const o=_t().replace(/<div class="msum">(?:<div>[\s\S]*?<\/div>){3}<\/div>/,'');
 return title('Aylık görünüm','Kasa')+a+CL(2)+b+side(s)+tile('tab','ekip','team','İşe alımın etkisi','Maaş ve kalan süreyi karşılaştır.')+o}}

/* ---------- DÜNYA: taslaktaki "Kararlar ve haberler · Dünya" ve gelen kutusu ---------- */
{const _t=tDunya;G.tDunya=tDunya=function(){const s=S;
 const L=[...(s.inbox||[]).map(m=>({...m,f:0})),...(s.aileMsg||[]).map(m=>({...m,f:1}))].filter(m=>m&&m.t).sort((a,b)=>(b.w||0)-(a.w||0));
 const inb=`<div class="row tkr tkinh"><h2>Gelen kutusu</h2>${chip(L.length+' kayıt')}</div>`+(L.length?L.slice(0,6).map((m,i)=>note(s,m,m.f||FAM.includes(m.who))).join(''):'<p class="sub">Henüz mesaj yok.</p>');
 const o=_t().replace(/<section class="card inbox"[\s\S]*?<\/section>/,'');
 return title('Kararlar ve haberler','Dünya')+CL(2)+inb+o}}

/* ölçüler: taslakta yalnız Ofis'te, sahnenin altında. Diğer sekmelerde gizli */
const kp=$('#kpis'),app=$('#app');
const _rn=render;
G.render=render=function(){const k=$('#kpis');if(k&&k.closest('#main')){app.insertBefore(k,$('#main'))}const mm=$('#mmenu');if(mm&&mm.closest('#main'))mm.remove();
 _rn();if(!S)return;const ofis=TAB==='ofis';document.body.classList.toggle('tko',ofis);
 const slot=$('#tkMeterSlot'),k2=$('#kpis'),mm2=$('#mmenu');if(ofis&&slot&&k2){slot.replaceWith(k2);if(mm2)k2.after(mm2)}else if(mm2)mm2.hidden=true};
/* stil: taslağın CSS'i (AGI-Arayuz.html) birebir, oyunun içinde body.tk altında. Her zaman açık renk */
const CSS16=`
:root:has(body.tk){color-scheme:light}
body.tk{color-scheme:light;--paper:#f6f5fa;--p:#5543d6;--ink:#252039;--sub:#68647b;--t:#e7e5ef;--pos:#087657;--warn:#ad461f;--card:white;
 --bg:#f6f5fa;--bg2:#efedff;--sf:#ffffff;--sf2:#f4f2fc;--mut:#68647b;--ln:#e7e5ef;--neg:#ad461f;
 background:var(--paper);color:var(--ink);font:14px/1.45 Inter,Arial,sans-serif;letter-spacing:-.25px;font-variant-numeric:tabular-nums}
body.tk #app,body.tk #main{background:var(--paper)}
body.tk:not(.tko) #kpis{display:none!important}
body.tk #main .heading{padding:8px 0 3px}
body.tk #main h1{font:700 25px/1.2 "Space Grotesk",Inter,sans-serif;letter-spacing:-.8px;margin:0}
body.tk #main .box{border-radius:20px;background:var(--card);border:1px solid var(--t);padding:16px;box-shadow:0 3px 5px #26214904;margin:0}
body.tk #main .box h2{font:700 20px/1.2 "Space Grotesk",Inter,sans-serif;letter-spacing:-.8px;margin:0;text-transform:none;color:var(--ink)}
body.tk #main .box h3{font:700 17px/1.2 "Space Grotesk",Inter,sans-serif;letter-spacing:-.8px;margin:0}
body.tk #main .box p{margin:0}
body.tk #main .box .cap{margin-bottom:5px}
body.tk #main .box small,body.tk #main .sub{color:var(--sub);font-size:12px;line-height:1.45}
body.tk #main .flex{display:flex;align-items:center;gap:10px}
body.tk #main .row.tkr{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:0;border:0}
body.tk #main .row.tkr>*{min-width:0}
body.tk #main .pic{position:relative;overflow:hidden;border-radius:19px;background:#675578;isolation:isolate}
body.tk #main .pic .studio{display:block;width:100%;height:auto}
body.tk #main .pic .tkoff{display:block}
body.tk #main .pic .tkoff>*{border-radius:0;margin:0}
body.tk #main .loc{position:absolute;top:10px;left:10px;display:flex;gap:6px;align-items:center;color:white;font-size:11px;font-weight:700;background:#231936d9;border:1px solid #ffffff29;padding:5px 9px;border-radius:30px;z-index:3}
body.tk #main .loc:before{content:'';width:6px;height:6px;border-radius:50%;background:#7ef2b9}
body.tk #main #kpis.meter{margin:0}
body.tk #main .badge{display:inline-flex;align-items:center;gap:5px;padding:5px 9px;background:#efedff;color:#5140bf;border-radius:9px;font-size:12px;font-weight:700;border:0;white-space:nowrap}
body.tk #main button.badge{min-height:44px;cursor:pointer}
body.tk #main .badge.ok{color:var(--pos);background:#e1f6eb}
body.tk #main .progress{height:9px;border-radius:30px;background:#e9e7f4;overflow:hidden;margin:13px 0 9px}
body.tk #main .progress>i{display:block;min-width:6px;height:100%;border-radius:10px;background:var(--p);transition:width .35s}
body.tk #main .rule{background:var(--t);height:1px;margin:14px 0}
body.tk #main .tight{display:grid;gap:8px}
body.tk #main .step{color:var(--pos);font-size:12px;font-weight:700;display:flex;gap:4px;align-items:center}
body.tk #main .step.todo{color:var(--sub)}
body.tk #main .tksteps{display:flex;gap:10px;flex-wrap:wrap}
body.tk #app .mini{display:flex;align-items:center;justify-content:center;gap:5px;font-size:13px;font-weight:700;background:#f0eefa;color:#4d3bc7;border-radius:13px;padding:8px 12px;min-height:44px;border:0;min-width:0;cursor:pointer}
body.tk #app .mini.hot{background:var(--p);color:white}
body.tk #app .full{width:100%;min-height:49px}
body.tk #main .tile{border:1px solid var(--t);border-radius:15px;padding:12px;display:flex;text-align:left;align-items:center;gap:10px;background:var(--card);width:100%;line-height:1.35;aspect-ratio:auto;box-shadow:none;transform:none;min-height:44px;color:var(--ink);font-weight:700;cursor:pointer}
body.tk #main .tile small{display:block;font-weight:400;margin-top:3px;color:var(--sub);font-size:12px}
body.tk #main .tile.hot{background:#fff0e5;border-color:#ffe4cf}
body.tk #main .tile>svg{color:var(--sub)}
body.tk #main .em{display:grid;place-items:center;min-width:39px;height:39px;color:var(--p);background:#eeeaff;border-radius:13px}
body.tk #main .note{background:#f4f2fc;border:1px solid #e4dff8;display:flex;align-items:center;gap:10px;padding:12px;border-radius:16px}
body.tk #main .note.story{background:#fff3e6;border-color:#f4dfc7}
body.tk #main .note p{font-size:13px;margin:0}
body.tk #main .note.story .cap{color:#954625;margin:0 0 3px}
body.tk #main .note .cap{margin:0 0 3px}
body.tk #main .note svg,body.tk #main .flex>svg{flex:none}
body.tk #main .tkpp{display:block;flex:none;border-radius:50%;overflow:hidden}
body.tk #main .kv{border-bottom:1px solid var(--t);padding:12px 0;display:flex;justify-content:space-between;gap:8px;margin:0;grid-template-columns:none;background:none}
body.tk #main .box .kv:last-child,body.tk #main .box .kv:has(+.progress),body.tk #main .box .kv:has(+.rule){border:none;padding-bottom:0}
body.tk #main .kv>span{color:var(--ink);font-size:14px}
body.tk #main .select{display:flex;background:#ebe9f4;border-radius:15px;padding:3px;gap:3px}
body.tk #main .select button{flex:1;border-radius:12px;font-size:13px;line-height:1.2;font-weight:700;min-height:44px;border:0;background:none;color:var(--ink);padding:4px 2px}
body.tk #main .select .active{background:white;color:var(--p);box-shadow:0 1px 4px #25203916}
body.tk #main .select small{font-size:11px;font-weight:400;color:var(--sub)}
body.tk #main .metric{font:700 29px "Space Grotesk";line-height:1.15;letter-spacing:-1px}
body.tk #main .ledger{display:flex;align-items:flex-end;gap:6px;height:84px;padding-top:6px;margin:0}
body.tk #main .wideonly{display:none}
body.tk #main .coach .flex{margin-top:10px}
body.tk #main .coach p{font-size:14px}
body.tk #main .schedule{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;margin-top:10px}
body.tk #main .schedule>div{background:var(--paper);color:var(--sub);border-radius:12px;padding:10px 4px;text-align:center;font-size:12px;letter-spacing:-.15px;overflow-wrap:anywhere}
body.tk #main .schedule .marked{color:#392996;background:#efedff}
body.tk #main .schedule>div:last-child.marked{color:#8b381b;background:#ffeedd}
body.tk #main .schedule b{display:inline-block;margin-bottom:3px}
body.tk #main .tkinh h2{font:700 20px/1.2 "Space Grotesk",Inter,sans-serif;letter-spacing:-.8px;margin:0}
body.tk #main .plus{color:var(--pos)}body.tk #main .minus{color:var(--warn)}
body.tk #main .ustr{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px}
body.tk #main .tkq .row.tkr span{font-size:13px}
@media(min-width:620px) and (min-height:506px){body.tk #main .wideonly{display:block}}
@media(min-width:620px){body.tk #main .box{padding:18px}body.tk #main .pic .studio{min-height:175px;object-fit:cover}body.tk .mw.tk2>.col{gap:16px}}
@media(min-width:1000px){
 body.tk #app{grid-template-columns:157px minmax(0,1.5fr) minmax(0,1fr)}
 body.tk #top.top{grid-column:1/4}
 body.tk #main{grid-column:2/4}
 body.tk #endBtn.mainbtn{grid-column:3;grid-row:3;align-self:start;justify-self:stretch;width:auto;margin:0;z-index:4}
 body.tk.tko .mw.tk2>.col[data-c="1"]{padding-top:74px}
 body.tk:not(.tko) #endBtn.mainbtn{grid-row:4;margin:10px 0 16px}
 body.tk #main .box{padding:21px}body.tk #main .pic{border-radius:24px}body.tk #main .cap{font-size:11px}
 body.tk #main .box h2,body.tk #main .tkinh h2{font-size:23px}body.tk #main .tile{padding:15px}
 body.tk #main .box small,body.tk #main .sub,body.tk #main .tile small{font-size:13px}body.tk #main .note p{font-size:14px}
 body.tk #main #kpis .stat{min-height:50px}
}
@media(max-width:690px) and (min-width:620px){body.tk #main .step{font-size:10px;gap:2px}body.tk #main .box{padding:12px}body.tk #main .schedule>div{font-size:11px}}
@media(max-width:359px){body.tk #main .box{padding:13px}body.tk #app .mini{padding:7px 8px}}
@media(max-height:620px) and (orientation:portrait){body.tk #main .pic{max-height:95px}body.tk #main .pic .studio{margin-top:-6%}body.tk #main .rule{margin:9px 0}body.tk #main .step{font-size:11px}}
@media(max-height:505px) and (orientation:landscape){body.tk #main .pic{max-height:99px}body.tk #main .pic .studio{min-height:0;margin-top:-9%}body.tk #main .loc{display:none}body.tk #main .box{padding:12px}body.tk #main .note{padding:8px}}
`;
const st=document.createElement('style');st.id='arayuz16';st.textContent=CSS16;document.head.appendChild(st);
new MutationObserver(()=>{if(document.head.lastElementChild!==st)document.head.appendChild(st)}).observe(document.head,{childList:true});
{const m=document.querySelector('meta[name="color-scheme"]');if(m)m.content='light';document.documentElement.style.colorScheme='light'}
if(S)render();
}
