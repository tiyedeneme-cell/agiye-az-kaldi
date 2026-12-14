/* AGI'ye Az Kaldı — deney arayüzü: "Haftan" kartı, aile grubu, Kaan Hoca'nın yeni önerileri. */
'use strict';
if(G.HFT){

/* ---------- Haftan kartı ---------- */
function blkEff(s,k){
 const v=bv(s,k),m=s.mp,p=s.pp;
 if(k==='gel'){
  if(m&&m.phase==='veri'){const Z=byId(MSIZE,m.size),need=Z.dw*blkF(2),r=Math.max(.1,v);return `Veri hazırlığı ~${Math.ceil(Math.max(0,need-(m.vp||0))/r)} hafta${v<=0?' · <span class="warn">blok yok, neredeyse durdu</span>':''}`}
  if(m&&m.phase==='egitim')return `GPU verimi %${Math.round(trainEff(s)*100)} · çökme riski haftada %${(crashRisk(s)*100).toFixed(1).replace('.',',')}`;
  if(m&&m.phase==='test')return 'Testte hatalar daha hızlı azalır';
  if(p&&p.phase==='gelistir')return 'Ürün daha hızlı ilerler';
  return m||p?'Proje yayın onayı bekliyor':'Şu an proje yok, bloklar boşa gider';
 }
 if(k==='yan'){
  if(s.gig&&!s.gig.staff){gigInit(s);const g=byId(GIGS,s.gig.id)||{n:'Teşvik evrakı'};return v>0?`${esc(g.n)}: ~${Math.ceil(Math.max(0,s.gig.need-s.gig.prog)/v)} hafta`:`<span class="warn">${esc(g.n)} ilerlemiyor</span>`}
  return v>0?`Yan iş yok. Ufak işler: ~${money(Math.round(v*UFAK))}/hafta`:'Yan iş yok. Para sekmesinden iş alabilirsin.';
 }
 if(k==='tan')return v>0?`Bilinirlik +${(tanD(s)).toFixed(2).replace('.',',')} puan/hafta`:'Kimse seni tanımıyor. Tanıtmazsan tanımayacak.';
 const sd=stresD(s),ad=aileD(s);
 return `Stres ${sd>=0?'+':''}${sd.toFixed(1).replace('.',',')} · Aile ${ad>=0?'+':''}${ad.toFixed(1).replace('.',',')} /hafta`;
}
function haftaCard(s){
 hInit(s);const tot=blkTot(s),used=blkUsed(s),free=tot-used,rest=resting(s);
 let h=it('hft','Haftada 5 bloğun var, hafta sonu çalışırsan 7. Her bloğu bir işe verirsin. Aynı işe verilen her yeni blok bir öncekinden biraz daha az getirir. Ayarladığın plan her hafta tekrar eder; değiştirmek istediğinde buraya gel.');
 if(rest)h+=`<p class="tag warn">😴 Bu hafta dinleniyorsun. Hiçbir iş ilerlemiyor.</p>`;
 h+=BLK.map(b=>{const n=s.blk[b.id]||0;
  return `<div class="blk"><div class="bi">${b.ic}</div><div class="bt"><b>${b.n}</b><small>${blkEff(s,b.id)}</small></div><div class="bs">${btn('blk',b.id+':-1','−','sm ghost',n<=0)}<span class="bn">${n}</span>${btn('blk',b.id+':1','+','sm',free<=0)}</div></div>`}).join('');
 if(free>0)h+=`<p class="mut">${free} bloğun boşta. Boş blok ne iş yapar ne dinlendirir.</p>`;
 const ban=s.hsBan>s.w;
 h+=`<div class="hsr">${btn('hsT',null,s.hs?'🔥 Hafta sonu çalışıyorsun (+2 blok)':'Hafta sonu da çalış (+2 blok)','sm wide '+(s.hs?'':'ghost'),ban)}${ban?`<small class="mut">Babana söz verdin: ${s.hsBan-s.w} hafta daha hafta sonları evdesin.</small>`:s.hs?'<small class="mut">Stres daha hızlı artar, ailenin sabrı her hafta 3 puan azalır.</small>':''}</div>`;
 const sc=s.stres>=70?'var(--rd)':s.stres>=50?'var(--ye)':'var(--gr)',ac=s.aile<35?'var(--rd)':s.aile<55?'var(--ye)':'var(--gr)';
 h+=`<div class="mor"><span>😮‍💨 Stres ${Math.round(s.stres)}</span>${bar(s.stres,100,sc,'sm')}</div><div class="mor"><span>🏠 Ailenin sabrı ${Math.round(s.aile)}</span>${bar(s.aile,100,ac,'sm')}</div>`;
 if(s.stres>60)h+=`<p class="mut">Stres 60'ı geçti: bütün işlerin yavaşlıyor. 90'da tükenirsin.</p>`;
 return card(`🗓️ Haftan <small>${used}/${tot} blok</small>`+ib('hft'),h,'hl hafta','haftaCard');
}
function aileCard(s){
 hInit(s);const L=s.aileMsg.slice(0,5);
 const body=L.length?L.map(m=>`<div class="yp aw"><div class="pp">${P(m.who,s)}</div><div><b>${esc(nm(m.who))}</b><p>${esc(m.t)}</p></div></div>`).join(''):'<p class="mut">Grup sessiz. Annen "son görülme"ne bakıyor.</p>';
 return card('👨‍👩‍👧 Aile grubu',body,'aileg');
}
G.haftaCard=haftaCard;G.aileCard=aileCard;

/* Ofis sekmesine iki kart ekle: aile grubu ilk sütunun sonuna, haftan ikinci sütunun başına */
const _tOfis=tOfis;
G.tOfis=tOfis=function(){const s=S;hInit(s);const h=_tOfis(),k=CL(2),i=h.indexOf(k);
 return i<0?h+haftaCard(s)+aileCard(s):h.slice(0,i)+aileCard(s)+k+haftaCard(s)+h.slice(i+k.length)};

/* ---------- uyarılar ---------- */
const _alerts=alerts;
G.alerts=alerts=function(s){
 hInit(s);let L=_alerts(s);
 if(!a1ok(s))L=L.filter(a=>a.id!=='paralel'&&a.id!=='arastirma');
 const a=(tone,t,id)=>L.push({tone,t,tab:'ofis',sel:'#haftaCard',id});
 if(s.stres>=75)a('bad',`Stres ${Math.round(s.stres)}. 90'ı geçerse tükenirsin ve bir hafta hiçbir şey yapamazsın. Aile ve dinlenmeye blok ver.`,'stres');
 if(s.aile<35)a('warn','Ailenin sabrı azalıyor. Baban garaja bakıp iç çekiyor.','aile');
 if(s.mp&&(s.mp.phase==='veri'||s.mp.phase==='egitim')&&!(s.blk.gel>0)&&!resting(s))a('warn',s.mp.phase==='veri'?'Model projesi var ama Geliştirme\'ye blok yok. Veriyi kimse hazırlamıyor.':'Eğitimin başında kimse yok. Çökme riski yüksek.','gelyok');
 if(s.gig&&!s.gig.staff&&!(s.blk.yan>0)&&!resting(s))a('warn','Yan iş aldın ama ona blok vermedin. İş ilerlemiyor, teslim tarihi yaklaşıyor.','yanyok');
 const free=blkTot(s)-blkUsed(s);if(free>0&&!resting(s))a('tip',`${free} bloğun boşta. Haftanı planla.`,'bosblk');
 return L;
};

/* ---------- Kaan Hoca'nın önerisi ---------- */
const _advice=advice;
G.advice=advice=function(s){
 hInit(s);const a=_advice(s);
 if(a&&(a.tone==='bad'||a.id==='hazir'))return a;
 if(!s.flags.blkU&&(s.mp||s.models.length))return {t:'Zamanın sınırlı. Haftada 5 bloğun var ve her bloğu bir işe verirsin. Veriyi de sen hazırlayacaksın: Geliştirme\'ye blok vermezsen model ilerlemez. Yan iş de para da tanınmak da bloklardan çıkar.',tab:'ofis',sel:'#haftaCard'};
 if(!a1ok(s)){
  if(a&&a.sel&&/newProd|resOpen|newUpd|hire/.test(a.sel)){
   if(!s.mp)return {t:'Yeni bir model eğitelim. Her model bir öncekinden biraz daha iyi olur.',tab:'proje',sel:'[data-a="newModel"]'};
   const rg=byId(HW,'rig');
   if(!hwCount(s)&&s.cash>=hwPrice(s,rg)+3000)return {t:'Kripto çöktü, madenciler kartlarını yok pahasına satıyor. Bir madenci kasası bilgisayarından 8 kat güçlü. Ama kasadaki paranın çoğu gider. Karar senin.',tab:'sunucu',sel:'[data-a="buy"]'};
   return {t:'Bir şeyler oluyor, hissediyorum. Ne olursa olsun, o gün geldiğinde elimizde iyi bir model, biraz para ve bizi tanıyan birkaç kişi olsun. Hepsine birden yetişemezsin, seç.',tab:'ofis',sel:'#haftaCard'};
  }
 }
 return a;
};

/* ---------- eylemler ---------- */
ACT.blk=v=>{const s=S,[k,d]=v.split(':'),n=+d;hInit(s);
 if(n>0&&blkUsed(s)>=blkTot(s)){sfx('no');return}
 s.blk[k]=clamp((s.blk[k]||0)+n,0,blkTot(s));s.flags.blkU=1;sfx('tap');render()};
ACT.hsT=()=>{const s=S;hInit(s);if(s.hsBan>s.w){sfx('no');return}
 s.hs=!s.hs;if(s.hs){s.flags.blkU=1;toast('Hafta sonu da çalışıyorsun: 2 blok daha. Annen börek fotoğrafı atmaya başlayacak.')}else trimBlk(s);sfx('tap');render()};

/* ---------- stil ---------- */
const st=document.createElement('style');
st.textContent=`
.blk{display:flex;align-items:center;gap:10px;padding:8px 0;border-top:1px solid var(--ln)}
.blk:first-of-type{border-top:0}
.blk .bi{font-size:22px;width:30px;text-align:center;flex:none}
.blk .bt{flex:1;min-width:0}.blk .bt b{display:block;font-size:14px}.blk .bt small{display:block;color:var(--mut);font-size:12px;line-height:1.3}
.blk .bs{display:flex;align-items:center;gap:6px;flex:none}.blk .bs .b{min-width:40px;min-height:40px;padding:4px 10px}
.blk .bn{font-family:Unbounded,sans-serif;font-weight:700;font-size:18px;min-width:18px;text-align:center}
.hsr{margin:10px 0 6px}.hsr small{display:block;margin-top:4px;font-size:12px}
.card.hafta .mor{margin-top:6px}
.aileg .yp.aw .pp{width:36px;height:36px}
.aileg .yp p{background:color-mix(in srgb,var(--gr) 14%,var(--sf));border-radius:4px 14px 14px 14px;padding:6px 10px;margin-top:3px}
`;
document.head.appendChild(st);
}
