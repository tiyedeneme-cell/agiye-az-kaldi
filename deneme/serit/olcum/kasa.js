/* Ekonomi: her modelde gelir / gider, kasa, puan. İnsan gibi elini kullanan oyuncu da var.
   MK=kay node olcum/kasa.js [N] "el,tartar,sayi,rastgele,f,v,d,k"  (harf = o renge kuran, elini kullanan oyuncu) */
const { M, oyna } = require('./bot.js'), N = +process.argv[2] || 6, MX = +(process.env.MX || 14);
const T = { el: { tek: 'tartar', el: 1 }, tartar: { tek: 'tartar' }, sayi: { tek: 'sayi' }, rastgele: { tek: 'rastgele' }, yok: { tek: 'para', al: 'yok' } };
for (const r of M.RENKLER) { T[r] = { tek: 'tartar', el: 1, renk: r }; T[r + '0'] = { tek: 'tartar', renk: r }; }
const md = L => { L = L.slice().sort((a, b) => a - b); return L.length ? L[L.length >> 1] : NaN }, ub = L => Math.max(...L), y = v => isNaN(v) ? '-' : Math.abs(v) >= 1e6 ? (v / 1e6).toFixed(1) + 'mr' : Math.abs(v) >= 1e3 ? (v / 1e3).toFixed(1) + 'mn' : v.toFixed(v < 20 ? 1 : 0);
for (const k of (process.argv[3] || 'el,tartar,sayi,rastgele').split(',')) {
  const S = Array.from({ length: N }, (_, i) => oyna(i * 31 + 7, T[k], null, MX)), I = [0, 1, 2, 3, 4, 5, 6, 7, 9, 11, 13], al = f => I.map(i => { const L = S.filter(s => s.modeller[i]).map(s => f(s.modeller[i])); return L }), sat = (ad, f, g = y) => console.log('  ' + ad.padEnd(14), al(f).map(L => g(md(L)).padStart(7)).join(''));
  console.log(k, 'model', (S.reduce((a, s) => a + s.no, 0) / N).toFixed(1), 'batan', S.filter(s => s.bitti).length + '/' + N);
  sat('gelir', m => m.p); sat('gelir/gider', m => m.p / m.g, v => isNaN(v) ? '-' : v.toFixed(1)); console.log('  ' + 'en iyi gelir'.padEnd(14), al(m => m.p).map(L => (L.length ? y(ub(L)) : '-').padStart(7)).join(''));
  sat('akıl', m => m.q, v => isNaN(v) ? '-' : v >= 1e6 ? (v / 1e6).toFixed(1) + 'M' : v >= 1e4 ? (v / 1e3).toFixed(0) + 'b' : String(v)); sat('puan', m => m.puan, v => isNaN(v) ? '-' : v.toFixed(1)); sat('bütçe dolu %', m => 100 * m.p / m.bt, v => isNaN(v) ? '-' : v.toFixed(0)); sat('müşteri boyu', m => m.mb, v => isNaN(v) ? '-' : String(v)); sat('boncuk', m => m.n, v => isNaN(v) ? '-' : String(v));
}
