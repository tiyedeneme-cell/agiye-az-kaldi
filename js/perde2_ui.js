/* AGI'ye Az Kaldı v0.11 (Deney 17) — İkinci bölümün ekranı. AGI ilan edilince menü ve renkler tamamen değişir.
   Tiyee (18.12): "oyunun 2. parkında AGI'yi geliştirdikten sonra orda menü UI tamam değişsin, tamamen orası ap ayrı bir kısım".
   Sekmeler: Merkez · Güvenlik · Devlet · Yerleşke · Şirket · Dünya. Eski ekranlar (ofis, proje, ekip, sunucu, kasa) Şirket'in içinden açılır.
   Motor: js/perde2.js. ?perde2=1 adresiyle doğrudan ikinci bölüme geçilir (deneme için). */
'use strict';
if(G.TASLAK&&G.HFT){
let P2T=null,P2ESKI=0;     /* ikinci bölüm sekmesi; null ise eski ekranlardan biri açık. P2ESKI: Şirket'ten eski Ofis ekranı açıldı */
const IP={merkez:'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18M12 8a4 4 0 1 0 0 8 4 4 0 1 0 0-8M12 3v2m0 14v2M3 12h2m14 0h2',
 guvenlik:'M12 3l8 3v6q0 6-8 9-8-3-8-9V6zM9 12l2 2 4-4',devlet:'M3 21h18M5 10h14M12 3l9 5H3zM6 10v8m4-8v8m4-8v8m4-8v8',
 yerleske:'M3 21V9l6-4v16M9 21V3l12 6v12M3 21h18M13 11h4m-4 4h4',sirket:'M4 7h16v13H4zM9 7V4h6v3M4 12h16',dunya:'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18M3 12h18M12 3q-5 9 0 18M12 3q5 9 0 18'};
const icn=(k,w=21)=>`<svg aria-hidden="true" width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${IP[k]}"/></svg>`;
const TABS2=[['merkez','Merkez'],['guvenlik','Güvenlik'],['devlet','Devlet'],['yerleske','Yerleşke'],['sirket','Şirket'],['dunya','Dünya']];
const bx=(x,cls='')=>`<section class="box p2b ${cls}">${x}</section>`;
const rw=(a,b)=>`<div class="row tkr">${a}${b}</div>`;
const bdg=(t,cls='')=>`<span class="badge ${cls}">${t}</span>`;
const btn=(a,v,t,cls='',dis)=>`<button class="mini ${cls}" data-a="${a}"${v!=null?` data-v="${esc(v)}"`:''}${dis?' disabled':''}>${t}</button>`;
const hf=n=>n<=0?'bu hafta':n+' hafta';
function bar(ad,v,ic,not){const t=v<30?'lo':v<55?'mid':'hi';
 return `<div class="p2bar ${t}"><div class="p2bt"><span>${ic} ${ad}</span><b>${Math.round(v)}</b></div><div class="p2bg"><i style="width:${Math.max(3,Math.min(100,v))}%"></i></div>${not?`<small>${not}</small>`:''}</div>`}
const A_=()=>S&&S.a2;
function br(s){return s.lastBr||{}}

/* ---------- AGI çekirdeği: merkez ekranın kahramanı ---------- */
function cekirdek(s){const A=s.a2,q=Math.round((s.model&&s.model.q)||0),yil=Math.max(0,yearOf(s.w)-A.yil);
 const halka=[0,1,2].map(i=>`<circle cx="320" cy="150" r="${62+i*30}" fill="none" stroke="#7fe7ff" stroke-opacity="${.55-i*.15}" stroke-width="${3-i*.6}" stroke-dasharray="${i===1?'6 10':i===2?'2 12':'none'}"><animateTransform attributeName="transform" type="rotate" from="${i%2?360:0} 320 150" to="${i%2?0:360} 320 150" dur="${18+i*10}s" repeatCount="indefinite"/></circle>`).join('');
 const nokta=[...Array(26)].map((_,i)=>{const a=i*2.4,r=40+((i*37)%120);return `<circle cx="${(320+Math.cos(a)*r*1.9).toFixed(0)}" cy="${(150+Math.sin(a)*r*.75).toFixed(0)}" r="${1.5+(i%3)}" fill="#bff4ff" opacity="${.25+(i%4)*.15}"/>`}).join('');
 return `<div class="pic p2pic"><svg class="studio" viewBox="0 0 640 296" role="img" aria-label="AGI çekirdeği" xmlns="http://www.w3.org/2000/svg">
 <defs><radialGradient id="p2c" cx=".5" cy=".5" r=".6"><stop stop-color="#163c5a"/><stop offset="1" stop-color="#081626"/></radialGradient>
 <radialGradient id="p2k"><stop stop-color="#ffffff"/><stop offset=".35" stop-color="#9ff0ff"/><stop offset="1" stop-color="#1bb8d9" stop-opacity="0"/></radialGradient></defs>
 <rect width="640" height="296" fill="url(#p2c)"/>${nokta}
 <path d="M0 250h640M0 270h640" stroke="#7fe7ff" stroke-opacity=".12"/>${[...Array(12)].map((_,i)=>`<path d="M${i*60} 296L320 210" stroke="#7fe7ff" stroke-opacity=".07"/>`).join('')}
 ${halka}<circle cx="320" cy="150" r="74" fill="url(#p2k)"><animate attributeName="r" values="70;78;70" dur="4s" repeatCount="indefinite"/></circle>
 <circle cx="320" cy="150" r="34" fill="#e9fdff" stroke="#0a3550" stroke-width="4"/>
 <g fill="#0a3550"><ellipse cx="308" cy="146" rx="4" ry="6"/><ellipse cx="332" cy="146" rx="4" ry="6"/></g><path d="M308 162q12 8 24 0" fill="none" stroke="#0a3550" stroke-width="3.5" stroke-linecap="round"/>
 <text x="320" y="40" text-anchor="middle" font-family="Inter,Arial" font-size="15" font-weight="700" fill="#9ff0ff" letter-spacing="3">${A.ozerk?'ÖZERK AGI':'AGI ÇEVRİMİÇİ'}</text>
 <text x="320" y="282" text-anchor="middle" font-family="Inter,Arial" font-size="13" fill="#bfe9f5">${esc((s.model&&s.model.n)||'AGI')} · puan ${q} · AGI'nin ${yil?yil+'. yılı':'ilk yılı'}</text></svg>
 <span class="loc">${esc(s.co.name)} · ${A.site?esc(P2_SITE[A.site].n):'yerleşke yok'}</span></div>`}

function sonraki(s){const A=s.a2;
 if(!A.site)return ['Yerleşke yerini seç','AGI garajda ya da plazada güvende değil. Kendi yerini kur.','yerleske'];
 if(A.ast<4&&!A.aw)return [`Yerleşke: ${P2_ASAMA[A.ast].n}`,`Sıradaki aşama ${money(p2AsamaFiyat(s))}.`,'yerleske'];
 if(A.borc>0)return ['Vergi borcunu kapat',`Borç ${money(A.borc)}. Haciz riski devlet ilişkisi 25'in altına düşünce başlar.`,'devlet'];
 if(A.guv<A.gb*30+20&&A.gb<2)return ['Güvenliği artır','Rakipler AGI\'nin ağırlıklarını istiyor.','guvenlik'];
 if(p2OzerkHazir(s))return ['Özerklik ilan edebilirsin','Şartların hepsi tamam. Karar senin.','devlet'];
 if(A.ast>=4&&!A.gw)return ['Yerleşkeyi büyüt',`${p2GenSira(s).n}: ${money(p2GenFiyat(s))}.`,'yerleske'];
 return null}

function tMerkez(s){const A=s.a2,n=sonraki(s),r=monthRev(s),c=monthCost(s).total;
 let h=cekirdek(s);
 h+=bx(`<div class="cap">Üç denge</div>${bar('Güvenlik',A.guv,'🛡️',`Hedef ${P2_GUV[A.gb].hedef}, bütçe: ${P2_GUV[A.gb].n}`)}${bar('Devletle ilişki',A.dev,'🏛️',A.ozerk?'Özerksin. Devlet seni artık komşu ülke gibi görüyor.':A.dev<25?'Haciz riski var.':'')}${bar('Halk desteği',A.halk,'🙋',A.halk<50&&!A.ozerk?'Özerklik için en az 50 gerekir.':'')}`);
 if(n)h+=bx(`${rw(`<div><div class="cap">Sıradaki karar</div><h2>${esc(n[0])}</h2></div>`,btn('p2t',n[2],'Aç','hot'))}<p class="sub">${esc(n[1])}</p>`,'p2next');
 h+='\u00012';
 h+=bx(`<div class="cap">Ay</div>${rw('<span class="sub">Gelir</span>',`<b class="plus">${money(r)}</b>`)}${rw('<span class="sub">Gider</span>',`<b>${money(c)}</b>`)}${rw('<span class="sub">Kasa</span>',`<b>${money(s.cash)}</b>`)}${A.emb>0?`<p class="p2warn">⛔ Ambargo sürüyor: ${A.emb} ay daha. Donanım %50 pahalı, gelir %18 düşük.</p>`:''}${btn('p2t','sirket','Şirketi yönet','full')}`);
 {const C=A.mc;if(C&&C.hist&&C.hist.length)h+=bx(`<div class="cap">Meclis tutanakları</div><div class="p2log">${C.hist.slice(0,5).map(x=>`<p><small>${s.w-x.w<1?'bu hafta':(s.w-x.w)+' hf önce'}</small>${esc(x.t)}</p>`).join('')}</div><small class="sub">Her kararın sonucu sekiz hafta sonra mesaj olarak gelir.</small>`);
  else h+=bx(`<div class="cap">Meclis</div><p class="sub">Birkaç haftada bir yerleşke meclisi toplanır: bakanlık, güvenlik, ailen, AGI ve mahalle. Her kararın bedeli önceden yazar, sonucu sekiz hafta sonra gelir.</p>`)}
 h+=bx(`<div class="cap">Günlük</div><div class="p2log">${(A.log||[]).slice(0,9).map(x=>`<p><small>${s.w-x.w<1?'bu hafta':(s.w-x.w)+' hf önce'}</small>${esc(x.t)}</p>`).join('')||'<p class="sub">Henüz bir şey olmadı.</p>'}</div>`);
 return h}

function tGuvenlik(s){const A=s.a2,r=monthRev(s),sb=A.site?P2_SITE[A.site].guv:0;
 let h=bx(`<div class="cap">Güvenlik</div>${bar('Güvenlik',A.guv,'🛡️',`Saldırıyı püskürtme şansın yaklaşık %${Math.min(99,Math.round(A.guv+sb))}${sb?` (yerleşke +${sb})`:''}.`)}<p class="sub">Güvenlik her ay seçtiğin bütçenin hedefine doğru kayar. Rakipler AGI'nin ağırlıklarını, mühendislerini ve itibarını istiyor.</p>`);
 const simdiki=Math.round(r*P2_GUV[A.gb].p+P2_GUV[A.gb].f);
 /* Deney 18 (yeniden test, sayfa 11): seçimin bütçeye etkisi kartta yazar; iki ay kalede kaldıysan ve güvenlik hedefe vardıysa kademe düşürmeyi önerir */
 if(A.gb===2&&s.w-(A.gbW||A.w0)>=8&&A.guv>=85)h+=bx(`<p class="p2warn">🛡️ İki aydır kaledesin ve güvenlik ${Math.round(A.guv)}. Orta'ya inersen ayda ${money(simdiki-Math.round(r*P2_GUV[1].p+P2_GUV[1].f))} kalır.</p>`);
 h+=P2_GUV.map((g,i)=>{const c=Math.round(r*g.p+g.f),d=c-simdiki;return bx(`${rw(`<div><h2>${esc(g.n)}</h2><small class="sub">${esc(g.d)}</small></div>`,A.gb===i?bdg('Seçili','ok'):btn('p2Guv',i,'Seç'))}${rw('<span class="sub">Aylık</span>',`<b>${money(c)}</b>`)}${rw('<span class="sub">Hedef</span>',`<b>${g.hedef}</b>`)}${A.gb===i?'':`<p class="sub">${d>0?`Bu ay bütçen ${money(d)} azalır.`:`Bu ay bütçende ${money(-d)} kalır.`}</p>`}`,A.gb===i?'p2sel':'')}).join('');
 h+='\u00012';
 const L=A.son;
 h+=bx(`<div class="cap">Son saldırı</div>${L?`<h2>${L.ok?'🛡️ Püskürtüldü':'💥 Kayıp'}</h2><p>${esc(L.t)}</p><p class="${L.ok?'plus':'minus'}">${esc(L.sonuc)}</p><small class="sub">${s.w-L.w<1?'Bu hafta':(s.w-L.w)+' hafta önce'} · zar ${L.zar} / savunma ${L.sav}</small>`:'<p class="sub">Henüz saldırı olmadı. Olacak.</p>'}`);
 h+=bx(`<div class="cap">Sayaç</div>${rw('<span class="sub">Saldırı</span>',`<b>${A.nS||0}</b>`)}${rw('<span class="sub">Kayıp</span>',`<b>${A.nK||0}</b>`)}${rw('<span class="sub">Püskürtülen</span>',`<b>${(A.nS||0)-(A.nK||0)}</b>`)}`);
 return h}

/* Deney 18 (yeniden test, sayfa 09): oyuncu verginin nereye gittiğini görsün. Bu ayarlar kalırsa ay sonunda beklenen nakit */
function fatura(s){const A=s.a2,r=monthRev(s),c=monthCost(s),g=c.guv||0,v=c.vergi||0,diger=c.total-g-v,net=r-c.total;
 return `<div class="ykbill"><small>Bu ay beklenen nakit</small><strong>${net<0?'−':'+'}${money(Math.abs(net))}</strong><small>${money(r)} gelirden</small>
 <div class="ykparts"><span>Güvenlik<b>${money(g)}</b></span><span>${A.ozerk?'Vergi':A.vp==='ertele'?'Vergi (borca)':'Vergi'}<b>${A.ozerk?'yok':money(A.vp==='ertele'?(c.vergiErt||0):v)}</b></span><span>Diğer gider<b>${money(diger)}</b></span></div>
 <small>${A.ozerk?'Özerk yerleşke vergi ödemez; yol, su, okul giderleri diğer giderin içinde.':A.vp==='ertele'?'Ertelenen vergi kasadan çıkmaz, ay sonunda borca yazılır. Faizi %5.':'Vergi her hafta kârın %24\'ü olarak birikir. Güvenlik gideri vergiyi düşürmez.'}</small></div>`}
function ozerkTahmin(s){const A=s.a2,r=monthRev(s),c=monthCost(s);const guvO=x=>Math.round(x*P2_GUV[A.gb].p+P2_GUV[A.gb].f),ord=x=>Math.round(40000+x*.03);
 const simdi=r-c.total,taban=c.total-(c.vergi||0)-(c.faiz||0)-(c.guv||0);
 const ozerk=r-taban-guvO(r)-ord(r),r2=r*.82,emb=r2-taban-guvO(r2)-ord(r2);
 const kol=(a,v)=>`<span>${a}<b class="${v<0?'minus':'plus'}">${v<0?'−':'+'}${money(Math.abs(v*3))}</b></span>`;
 return `<div class="ykbill"><small>Üç aylık nakit tahmini</small><div class="ykparts">${kol('Bugünkü gibi',simdi)}${kol('Özerk, ambargosuz',ozerk)}${kol('Özerk, ambargolu',emb)}</div><small>Özerklikte vergi biter ama yerleşkenin yolu, suyu, okulu senin olur (ayda ${money(ord(r))}). Ambargoda gelir %18 düşer.</small></div>`}
function tDevlet(s){const A=s.a2,B=br(s);
 let h=fatura(s);
 if(!A.ozerk){
  h+=bx(`<div class="cap">Vergi</div><p class="sub">Devlet kârının %24'ünü istiyor. Geçen ay vergi: <b>${money(B.vergi||0)}</b>.</p>`+
   Object.entries(P2_VERGI).map(([k,v])=>`<div class="p2opt${A.vp===k?' on':''}">${rw(`<div><b>${esc(v.n)}</b><small class="sub">${esc(v.d)}</small></div>`,A.vp===k?bdg('Seçili','ok'):btn('p2Vergi',k,'Seç'))}</div>`).join('')+
   (A.vp==='pazar'?`<p class="sub">Bu ayki pazarlık: ${A.pz<1?'indirim kaptın':'tam vergi'}.</p>`:''));
  h+=bx(`<div class="cap">Vergi borcu</div>${rw('<span class="sub">Borç</span>',`<b class="${A.borc>0?'minus':''}">${money(A.borc||0)}</b>`)}${rw('<span class="sub">Faiz (geçen ay)</span>',`<b>${money(B.faiz||0)}</b>`)}${btn('p2Borc',null,A.borc>0?'Borcu öde':'Borç yok','full',!(A.borc>0)||s.cash<=0)}`);
  h+=bx(`${rw(`<div><div class="cap">Bakanlığa bağış</div><small class="sub">Devlet ilişkisi biraz düzelir. Bakan bir teşekkür paylaşır.</small></div>`,btn('p2Bagis',null,money(p2BagisFiyat(s)),'',s.cash<p2BagisFiyat(s)))}`)}
 else h+=bx(`<div class="cap">Özerk yerleşke</div><h2>🏳️ ${esc(s.co.name)} Özerk Bölgesi</h2><p class="sub">Vergi ödemiyorsun. Ama yerleşkenin yolu, suyu, okulu artık senin işin: geçen ay <b>${money(B.ord||0)}</b>.</p>${rw('<span class="sub">Seni tanıyan ülke</span>',`<b>${A.tanin||0}</b>`)}${rw('<span class="sub">Ambargo</span>',`<b>${A.emb>0?A.emb+' ay':'yok'}</b>`)}`);
 h+='\u00012';
 if(!A.ozerk){const T=[[A.site&&A.ast>=4,'Yerleşke bitti',`${A.ast||0}/4 aşama`],[A.guv>=70,'Güvenlik en az 70',Math.round(A.guv)],[A.halk>=50,'Halk desteği en az 50',Math.round(A.halk)]];
  h+=bx(`<div class="cap">Özerklik</div><p class="sub">Kendi kurallarınla yaşayan bir yerleşke. Vergi biter, ambargo ve saldırı riski artar. Geri dönüşü yok.${A.borc>0?` Vergi borcun (${money(A.borc)}) silinmez, ayrılık anlaşmasıyla 6 ayda ödenir.`:''}</p>${ozerkTahmin(s)}<ul class="p2chk">${T.map(([ok,a,b])=>`<li class="${ok?'ok':''}">${ok?'✓':'○'} ${a} <small>${b}</small></li>`).join('')}</ul>${btn('p2Ozerk',null,'Özerklik ilan et','hot full',!p2OzerkHazir(s))}`)}
 h+=bx(`${rw(`<div><div class="cap">Halkla ilişkiler</div><small class="sub">Reklam, açık gün, AGI'yle sohbet etkinliği. Halk desteği artar.</small></div>`,btn('p2Kamp',null,money(p2KampanyaFiyat(s)),'',s.cash<p2KampanyaFiyat(s)))}`);
 h+=bx(`<div class="flex akgh">${P('bakan',S)}<div class="fill"><b>${esc(nm('bakan'))}</b><p class="sub">${A.ozerk?'"Komşumuz olarak sizi izliyoruz. Dostça."':A.dev>=60?'"Örnek bir vergi mükellefi. Keşke herkes böyle olsa."':A.dev>=35?'"Gözümüz üzerinizde. Şefkatle."':'"Denetçilerimiz yolda. Çay hazırlayın."'}</p></div></div>`);
 return h}

/* ---------- yerleşke çizimi: yer ve aşamaya göre ---------- */
function yerSahne(s){const A=s.a2,site=A.site,st=A.ast||0,gl=A.gl||0;
 const gok=site==='yorunge'?['#050a1c','#16234a']:site==='konya'?['#ffb36b','#ffe3a8']:['#6fa8dc','#cfe8f6'];
 const zemin=site==='yorunge'?'':site==='konya'?`<path d="M0 220q160-26 320 0t320 0v76H0z" fill="#e7b66e"/><path d="M0 246q200-16 640 6v44H0z" fill="#d79f57"/>`:`<path d="M0 214h640v82H0z" fill="#2d6fa8"/><path d="M0 226q80-8 160 0t160 0 160 0 160 0" stroke="#a9d6f2" stroke-width="3" fill="none"/>`;
 let v=`<rect width="640" height="296" fill="url(#ys)"/>`;
 if(site==='yorunge')v+=[...Array(40)].map((_,i)=>`<circle cx="${(i*97)%640}" cy="${(i*53)%296}" r="${1+(i%3)*.6}" fill="#fff" opacity="${.3+(i%4)*.15}"/>`).join('')+`<circle cx="560" cy="330" r="160" fill="#2f6fd0"/><path d="M420 290q80-60 220-40" stroke="#7fc0ff" stroke-width="8" fill="none" opacity=".5"/>`;
 else v+=`<circle cx="${site==='konya'?520:90}" cy="60" r="28" fill="${site==='konya'?'#fff2b0':'#fff8d8'}"/>`;
 v+=zemin;
 const K='#1f2a44',bx0=site==='yorunge'?220:170,by=site==='yorunge'?150:214;
 if(st===0)v+=`<g stroke="${K}" stroke-width="3"><path d="M${bx0+40} ${by}v-40" /><rect x="${bx0+10}" y="${by-72}" width="80" height="34" rx="4" fill="#fff"/></g><text x="${bx0+50}" y="${by-50}" text-anchor="middle" font-size="12" font-weight="700" font-family="Inter,Arial" fill="#1f2a44">ARSA</text>`;
 if(st>=1)v+=`<rect x="${bx0}" y="${by-10}" width="300" height="14" rx="3" fill="#8c96ab" stroke="${K}" stroke-width="3"/>`;
 if(st>=2)v+=`<g stroke="${K}" stroke-width="3.5"><rect x="${bx0+20}" y="${by-110}" width="120" height="100" rx="6" fill="#e9f3f8"/><rect x="${bx0+150}" y="${by-150}" width="130" height="140" rx="6" fill="#d8ebf4"/></g>${[...Array(12)].map((_,i)=>`<rect x="${bx0+30+(i%3)*36}" y="${by-96+Math.floor(i/3)*22}" width="24" height="12" rx="2" fill="${st>=4?'#ffe28a':'#9fb7c8'}"/>`).join('')}${[...Array(15)].map((_,i)=>`<rect x="${bx0+162+(i%3)*38}" y="${by-136+Math.floor(i/3)*24}" width="26" height="13" rx="2" fill="${st>=4?'#9ff0ff':'#9fb7c8'}"/>`).join('')}`;
 else if(st===1)v+=`<g stroke="#e8a24a" stroke-width="5"><path d="M${bx0+200} ${by-10}V${by-170}h-110M${bx0+200} ${by-170}h40"/><path d="M${bx0+120} ${by-170}v30" stroke-width="2.5"/></g>`;
 if(st>=3)v+=`<g stroke="${K}" stroke-width="3">${[0,1,2].map(i=>`<path d="M${bx0+300+i*0} ${by-20-i*26}l60-14v10l-60 14z" fill="#3a6fd8"/>`).join('')}<rect x="${bx0-60}" y="${by-60}" width="50" height="50" rx="25" fill="#cfe1ea"/></g><path d="M${bx0-46} ${by-35}h22" stroke="#7fe7ff" stroke-width="4"/>`;
 if(st>=4)v+=`<circle cx="${bx0+215}" cy="${by-160}" r="16" fill="#9ff0ff" stroke="${K}" stroke-width="3"><animate attributeName="opacity" values="1;.5;1" dur="2.4s" repeatCount="indefinite"/></circle><text x="${bx0+150}" y="${by+38}" text-anchor="middle" font-size="14" font-weight="700" font-family="Inter,Arial" fill="${site==='yorunge'?'#bfe9f5':'#1f2a44'}">${esc(s.co.name.toUpperCase())}${A.ozerk?' · ÖZERK':''}</text>`;
 for(let i=0;i<Math.min(gl,8);i++){const x=20+i*30+(i>3?440:0),y=site==='yorunge'?250:by-6;v+=`<path d="M${x} ${y}a14 14 0 0 1 28 0z" fill="${['#34ad80','#ffb25f','#5ab0e8','#e5609a'][i%4]}" stroke="${K}" stroke-width="2.5"/>`}
 if(gl>8)v+=`<text x="620" y="40" text-anchor="end" font-size="14" font-weight="700" font-family="Inter,Arial" fill="#fff">+${gl-8} tesis</text>`;
 return `<div class="pic p2pic"><svg class="studio" viewBox="0 0 640 296" role="img" aria-label="Yerleşke" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="ys" x2="0" y2="1"><stop stop-color="${gok[0]}"/><stop offset="1" stop-color="${gok[1]}"/></linearGradient></defs>${v}</svg><span class="loc">${esc(P2_SITE[site].ic+' '+P2_SITE[site].n)}</span></div>`}

function tYerleske(s){const A=s.a2;let h='';
 if(!A.site){h+=bx(`<div class="cap">Yerleşke</div><h2>AGI'ye bir ev lazım</h2><p class="sub">Plazada rakiplerin casusları asansörde, sunucular kiralık binada. Kendi yerleşkeni kur. Bir kere seçilir.</p>`);
  h+=Object.entries(P2_SITE).map(([k,x])=>bx(`${rw(`<div><h2>${x.ic} ${esc(x.n)}</h2><small class="sub">${esc(x.d)}</small></div>`,btn('p2Site',k,'Burası'))}<div class="p2tags">${bdg('Maliyet ×'+String(x.k).replace('.',','))}${x.guv?bdg('Güvenlik +'+x.guv,'ok'):''}${x.halk?bdg('Halk '+(x.halk>0?'+':'')+x.halk,x.halk>0?'ok':'bad'):''}${x.dev?bdg('Devlet '+(x.dev>0?'+':'')+x.dev,x.dev>0?'ok':'bad'):''}</div>`)).join('');
  return h}
 h+=yerSahne(s);
 h+=bx(`<div class="cap">Aşamalar</div><ol class="p2st">${P2_ASAMA.map((x,i)=>`<li class="${i<A.ast?'ok':i===A.ast?'now':''}">${i<A.ast?'✓':i===A.ast&&A.aw?'⏳':'○'} ${esc(x.n)}${i===A.ast&&A.aw?` <small>${hf(A.aw-s.w)} kaldı</small>`:''}</li>`).join('')}</ol>${A.ast<4?(A.aw?`<p class="sub">İnşaat sürüyor.</p>`:btn('p2Insa',null,`${esc(P2_ASAMA[A.ast].n)} başlat · ${money(p2AsamaFiyat(s))}`,'hot full',s.cash<p2AsamaFiyat(s))):'<p class="plus">Yerleşke tamam. AGI evinde.</p>'}`);
 h+='\u00012';
 if(A.ast>=4){const X=p2GenSira(s);
  h+=bx(`<div class="cap">Büyüme · ${A.gl||0} tesis açıldı</div>${A.gw?`<h2>⏳ ${esc(X.ic+' '+X.n)}</h2><p class="sub">${esc(X.d)}</p><p class="sub">Bitmesine ${hf(A.gw-s.w)}.</p>`:`<h2>${esc(X.ic+' '+X.n)}</h2><p class="sub">${esc(X.d)}</p><p class="sub">Süre ${X.wk} hafta.</p>${btn('p2Gen',null,'Başlat · '+money(p2GenFiyat(s)),'hot full',s.cash<p2GenFiyat(s))}`}`);
  const bitti=[];for(let i=0;i<(A.gl||0)&&i<12;i++){const Y=P2_GEN[i%P2_GEN.length];bitti.push(`<span class="badge ok">${Y.ic} ${esc(Y.n)}</span>`)}
  if(bitti.length)h+=bx(`<div class="cap">Açılanlar</div><div class="p2tags">${bitti.join('')}${(A.gl||0)>12?bdg('+'+(A.gl-12)):''}</div>`)}
 else h+=bx(`<div class="cap">Sonra</div><p class="sub">Yerleşke bitince büyüme başlar: okul, santral, liman, uydu ağı, uzay asansörü. Liste bitince yeni evreler gelir. Bu kısım bitmez.</p>`);
 return h}

function tSirket(s){const T=[['ofis','Ofis',`${(OFFICES[s.office]||{n:'Garaj'}).n} · ${s.staff.length+1} kişi`],['proje','Proje',s.mp?esc(projName(s,s.mp)):s.pp?esc(projName(s,s.pp)):'Yeni proje başlat'],['ekip','Ekip',`${s.staff.length} çalışan · ${Object.keys(s.exec||{}).length} yönetici`],['sunucu','Sunucu',`Hizmet %${Math.round(svc(s)*100)}`],['para','Kasa',money(s.cash)]];
 let h=bx(`<div class="cap">Şirket</div><p class="sub">Eski günlerin ekranları burada. Model, ürün, ekip ve sunucular hâlâ senin işin.</p><div class="p2tiles">${T.map(([k,n,d])=>`<button data-a="tab" data-v="${k}"><b>${n}</b><small>${d}</small></button>`).join('')}</div>`);
 h+='\u00012';
 if(G.ofisSahne&&s.office>0)h+=`<div class="pic">${ofisSahne(s)}${G.ofisYonetim?ofisYonetim(s):''}</div>`;
 return h}

/* ---------- ekranı bağla ---------- */
const P2SET=new Set(['merkez','guvenlik','devlet','yerleske','sirket']);
{const _o=tOfis;G.tOfis=tOfis=function(){const s=S;if(s&&s.a2&&P2T&&P2SET.has(P2T)){try{return ({merkez:tMerkez,guvenlik:tGuvenlik,devlet:tDevlet,yerleske:tYerleske,sirket:tSirket})[P2T](s)}catch(e){console.error(e);P2T=null}}return _o.apply(this,arguments)}}
function navKur(s){const nv=$('#nav');if(!nv)return;const mod=s&&s.a2?'p2':'p1';
 if(nv.dataset.mod!==mod){nv.dataset.mod=mod;
  if(mod==='p2')nv.innerHTML=TABS2.map(([k,n])=>`<button data-a="${k==='dunya'?'tab':'p2t'}" data-v="${k}">${icn(k)}<span>${n}</span></button>`).join('');
  else if(nv.dataset.p1)nv.innerHTML=nv.dataset.p1}
 if(mod==='p2'){const cur=P2T||(TAB==='dunya'?'dunya':'sirket');nv.querySelectorAll('button').forEach(b=>{const on=b.dataset.v===cur;b.classList.toggle('on',on);b.classList.toggle('active',on);b.classList.remove('lk','nw')})}}
{const nv=$('#nav');if(nv)nv.dataset.p1=nv.innerHTML}
function giris(s){const A=s.a2;if(A.seen.splash)return;const m=$('#modal'),d=$('#dlg');if((m&&!m.hidden)||(d&&!d.hidden))return;A.seen.splash=1;P2T='merkez';
 modal(`<div class="p2splash"><div class="p2sk">İKİNCİ BÖLÜM</div><h2>AGI'den sonra</h2><p>${esc(s.co.name)} yapay genel zekâya ulaştı. Oyun bitmedi, yeni başlıyor.</p>
 <ul><li>🛡️ <b>Güvenlik:</b> rakipler AGI'yi çalmak istiyor.</li><li>🏛️ <b>Devlet:</b> vergi ödemek zorundasın. Ya da özerklik ilan edersin.</li><li>🏗️ <b>Yerleşke:</b> AGI'ye kendi evini kur, sonra büyüt. Bu kısım bitmez.</li></ul>
 <p class="sub">Menü değişti. Eski ekranlar Şirket sekmesinde.</p><button class="mini hot full" data-a="close">Başla</button></div>`,'p2m')}
{const _r=render;G.render=render=function(){const s=S;
 if(s&&!s.a2&&/[?&]perde2=1/.test(location.search||'')&&!G.P2DBG&&s.flags){G.P2DBG=1;try{p2Debug(s)}catch(e){console.error(e)}}
 if(s&&!s.a2)P2T=null;
 if(s&&s.a2&&s.unl)for(const k of ['ofis','proje','ekip','sunucu','para','dunya'])s.unl[k]=1;
 if(s&&s.a2&&TAB==='ofis'&&P2T==null&&!P2ESKI)P2T='merkez';
 document.body.classList.toggle('p2',!!(s&&s.a2));
 _r.apply(this,arguments);navKur(s);if(s&&s.a2)giris(s)}}
{const _t=ACT.tab;ACT.tab=v=>{if(S&&S.a2){P2T=null;P2ESKI=v==='ofis'?1:0}return _t(v)}}
ACT.p2t=v=>{if(!S||!S.a2)return;if(v==='dunya'){P2T=null;return ACT.tab('dunya')}P2T=v;P2ESKI=0;TAB='ofis';render();const m=$('#main');if(m){m.scrollTop=0;m.querySelectorAll('.col').forEach(c=>c.scrollTop=0)}sfx('tap')};
const yap=(f,ok,bad)=>{const r=f();if(r===false||r==='para'||r==='yok'){if(bad)toast(bad);sfx('no')}else{if(ok)toast(ok);sfx('coin')}render()};
ACT.p2Guv=v=>yap(()=>p2Guv(S,+v),'Güvenlik bütçesi değişti.');
ACT.p2Vergi=v=>yap(()=>p2VergiSec(S,v),'Vergi tavrın değişti.');
ACT.p2Borc=()=>yap(()=>p2BorcOde(S),'Borcun bir kısmı ya da tamamı ödendi.','Kasada para yok.');
ACT.p2Bagis=()=>yap(()=>p2Bagis(S),'Bağış yapıldı. Bakan teşekkür etti.','Kasa yetmiyor.');
ACT.p2Kamp=()=>yap(()=>p2Kampanya(S),'Kampanya başladı.','Kasa yetmiyor.');
ACT.p2Site=v=>yap(()=>p2SiteSec(S,v),'Yerleşkenin yeri belli oldu.');
ACT.p2Insa=()=>yap(()=>p2Insa(S),'İnşaat başladı.','Kasa yetmiyor.');
ACT.p2Gen=()=>yap(()=>p2Genislet(S),'Yeni tesis başladı.','Kasa yetmiyor.');
ACT.p2Ozerk=()=>{if(!S||!p2OzerkHazir(S)){toast('Şartlar henüz tamam değil.');sfx('no');return}p2OzerkIlan(S);if(typeof runQueue==='function')runQueue(()=>render());else render()};

const CSSP2=`
body.tk.p2{--paper:#eef6fa;--p:#0a8fb0;--bg:#eef6fa;--bg2:#dcf1f7;--sf2:#eff8fb;--t:#d5e7ee;--ln:#d5e7ee;--ink:#10263a;--sub:#53687a;--mut:#53687a}
body.tk.p2 #app,body.tk.p2{background:var(--bg)}
body.tk.p2 #nav button.active,body.tk.p2 #nav button.on{background:#d6f3fa;color:#087a96}
body.tk.p2 #top .logo{background:#0a8fb0}
body.tk.p2 #main .em{background:#dcf4fa;color:#087a96}
body.tk.p2 #main .p2pic{background:#081626}
body.tk.p2 #main .p2b h2{font-size:17px;margin:2px 0}
body.tk.p2 #main .p2b p{margin:6px 0}
body.tk.p2 #main .p2bar{margin:10px 0}
body.tk.p2 #main .p2bt{display:flex;justify-content:space-between;font-size:13px;font-weight:600}
body.tk.p2 #main .p2bg{height:9px;border-radius:9px;background:#dceaf0;overflow:hidden;margin-top:5px}
body.tk.p2 #main .p2bg i{display:block;height:100%;border-radius:9px;background:#18b3d4;transition:width .4s}
body.tk.p2 #main .p2bar.mid .p2bg i{background:#e7a43c}
body.tk.p2 #main .p2bar.lo .p2bg i{background:#d9533b}
body.tk.p2 #main .p2bar small{display:block;color:var(--sub);font-size:11.5px;margin-top:3px}
body.tk.p2 #main .p2next{border:2px solid #18b3d4}
body.tk.p2 #main .p2sel{border:2px solid #18b3d4}
body.tk.p2 #main .p2warn{background:#fff0e8;color:#9a3b16;border-radius:10px;padding:8px 10px;font-size:13px}
body.tk.p2 #main .p2log p{display:flex;gap:8px;font-size:13px;margin:6px 0}
body.tk.p2 #main .p2log small{flex:none;width:72px;color:var(--sub)}
body.tk.p2 #main .p2opt{border-top:1px solid var(--t);padding:8px 0}
body.tk.p2 #main .p2opt small{display:block}
body.tk.p2 #main .p2chk{list-style:none;padding:0;margin:8px 0 12px}
body.tk.p2 #main .p2chk li{padding:5px 0;color:var(--sub)}
body.tk.p2 #main .p2chk li.ok{color:#087657;font-weight:600}
body.tk.p2 #main .p2chk small{color:var(--sub);font-weight:400}
body.tk.p2 #main .p2st{list-style:none;padding:0;margin:8px 0 12px}
body.tk.p2 #main .p2st li{padding:6px 0;border-bottom:1px solid var(--t);color:var(--sub)}
body.tk.p2 #main .p2st li.ok{color:#087657}
body.tk.p2 #main .p2st li.now{color:var(--ink);font-weight:700}
body.tk.p2 #main .p2tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
body.tk.p2 #main .p2tiles{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}
body.tk.p2 #main .p2tiles button{display:flex;flex-direction:column;align-items:flex-start;gap:3px;text-align:left;background:var(--sf2);border:1px solid var(--t);border-radius:14px;padding:12px;min-height:64px;color:var(--ink)}
body.tk.p2 #main .p2tiles small{color:var(--sub);font-size:12px}
body.tk.p2 #main .mini[disabled]{opacity:.45}
#modal.p2m .mb{background:#081626;color:#e6f7fc}
#modal.p2m .p2splash{text-align:left}
#modal.p2m .p2sk{letter-spacing:4px;font-size:12px;font-weight:800;color:#7fe7ff}
#modal.p2m h2{font-size:26px;margin:6px 0 10px;color:#fff}
#modal.p2m ul{list-style:none;padding:0;margin:12px 0}
#modal.p2m li{padding:7px 0;border-bottom:1px solid #ffffff1a}
#modal.p2m .sub{color:#a9c6d2}
#modal.p2m .mini.hot{background:#18b3d4;color:#04121e;font-weight:800}
`;
const st=document.getElementById('arayuz16');if(st)st.textContent+=CSSP2;
}
