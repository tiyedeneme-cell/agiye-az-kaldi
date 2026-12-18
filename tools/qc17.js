/* v0.11 Deney 17 kontrolleri (GROOT=/home/user/g6) */
const boot=require(process.env.BOOT||'/home/user/g6tools/boot');
const {w,d,q,click,S,vis,errs}=boot();
const tick=(ms=5)=>new Promise(r=>setTimeout(r,ms));const L=(...a)=>console.log(...a);
const E=x=>w.eval(x);let fails=0;const ok=(n,c,x='')=>{if(!c)fails++;L((c?'OK  ':'FAIL')+' '+n,x===''?'':x)};
const svgOk=src=>{const doc=new w.DOMParser().parseFromString(src,'image/svg+xml');return !doc.getElementsByTagName('parsererror').length};
(async()=>{try{await tick(30);w.TAPGUARD=0;if(!w.structuredClone)w.structuredClone=x=>JSON.parse(JSON.stringify(x));
 ok('load errors 0',errs.length===0,errs.slice(0,2).join('\n'));
 const mk=()=>E(`(()=>{const s=newGame({fname:'Bot',look:{p:'f1',t:0},cname:'Bot AI',logo:{sy:'l_brain',c1:'#f00'}});S=s;hInit(s);s.seen.intro=0;s.evQ=[];return s})()`);
 mk();E('TAB="ofis";render();renderTop()');await tick(10);
 ok('garage scene still mockup',!!q('#main .pic .studio')&&!q('#main .pic .ofsc'));
 // ofisler
 E(`S.flags.sgDone=1;S.w=200;S.cash=5e6;S.unl.ekip=1;S.office=4;for(let i=0;i<14;i++){refreshCands(S);hire(S,S.cands[0].id)}`);
 for(const o of [1,2,3,4]){E(`S.office=${o};render()`);const src=E('ofisSahne(S)');ok(`office ${o} scene`,!!q(`#main .pic svg.ofsc.of${o}`)&&svgOk(src),src.length);}
 ok('office +N bubble',/\+\d+<\/text>/.test(E('S.office=1;ofisSahne(S)')));
 ok('whiteboard era text',/AGI|AJAN|BALON|ELEKTR|UYUM|SOHBET/.test(E('ofisSahne(S)')));
 E(`S.office=2;S.exec={};S.exec.cto={n:'Cem',cem:1,look:5,sal:9000,w:100};S.exec.coo={n:'Deniz',look:77,sal:9000,w:100};render()`);
 ok('exec chips: CEO, Cem CTO, COO',!!q('#main .ofyon .ofk.ceo')&&!!q('#main .ofyon .ofk.cem')&&/Deniz/.test(q('#main .ofyon').textContent),q('#main .ofyon')&&q('#main .ofyon').textContent);
 // dünya akışı
 E(`for(let i=0;i<40;i++){S.evQ=[];weekTick(S)}TAB='dunya';render()`);await tick(5);
 ok('feed items',d.querySelectorAll('#main article.fd').length>=5,d.querySelectorAll('#main article.fd').length);
 ok('filter chips',d.querySelectorAll('#main .akc button').length===6);
 const kb=q('#main [data-a="kisi"]');ok('portrait button',!!kb);if(kb){kb.click();await tick(5);ok('profile sheet',vis('#modal')&&/parodi/i.test(q('#modal').textContent),q('#modal').textContent.slice(0,80));E('closeModal()')}
 click('#main .akc [data-v="y"]');await tick(5);ok('Y filter',[...d.querySelectorAll('#main article.fd')].every(a=>a.classList.contains('yy')));
 click('#top [data-a="inbox"]');await tick(5);ok('bell drawer',vis('#modal'));E('closeModal()');
 // ikinci bölüm
 mk();E('S.flags.sgDone=1;p2Debug(S);TAB="ofis";render()');await tick(5);
 ok('p2 started',E('!!S.a2'));ok('body.p2',d.body.classList.contains('p2'));
 ok('nav changed',[...d.querySelectorAll('#nav button')].map(b=>b.textContent).join(',')==='Merkez,Güvenlik,Devlet,Yerleşke,Şirket,Dünya',[...d.querySelectorAll('#nav button')].map(b=>b.textContent).join(','));
 ok('splash',vis('#modal')&&/İKİNCİ BÖLÜM/.test(q('#modal').textContent));click('#modal [data-a="close"]');await tick(5);
 ok('merkez screen',/Üç denge/.test(q('#main').textContent)&&!!q('#main .p2pic svg'));
 ok('merkez nav active',q('#nav [data-v="merkez"]').classList.contains('active'));
 for(const [t,re] of [['guvenlik',/Son saldırı/],['devlet',/Özerklik/],['yerleske',/AGI'ye bir ev lazım/],['sirket',/Eski günlerin/]]){click(`#nav [data-v="${t}"]`);await tick(5);ok('p2 '+t,re.test(q('#main').textContent)&&q(`#nav [data-v="${t}"]`).classList.contains('active'))}
 click('#main .p2tiles [data-v="proje"]');await tick(5);ok('tile opens old Proje, nav on Şirket',E('TAB')==='proje'&&q('#nav [data-v="sirket"]').classList.contains('active'));
 click('#nav [data-v="sirket"]');await tick(5);click('#main .p2tiles [data-v="ofis"]');await tick(5);ok('old office from Şirket stays',!/Üç denge/.test(q('#main').textContent));E('render()');ok('old office sticky on rerender',!/Üç denge/.test(q('#main').textContent));
 click('#nav [data-v="yerleske"]');await tick(5);click('#main [data-a="p2Site"][data-v="konya"]');await tick(5);ok('site chosen',E('S.a2.site')==='konya'&&!!q('#main .p2pic svg'));
 E('S.cash=1e9;render()');click('#main [data-a="p2Insa"]');await tick(5);ok('build started',E('S.a2.aw')>0);
 const src=E('(()=>{const m=document.querySelector("#main .p2pic svg");return m.outerHTML})()');ok('site svg well formed',svgOk(src));
 E('S.a2.ast=4;S.a2.aw=0;render()');ok('expansion box',/Büyüme/.test(q('#main').textContent));click('#main [data-a="p2Gen"]');await tick(5);ok('expansion started',E('S.a2.gw')>0);
 click('#nav [data-v="guvenlik"]');await tick(5);click('#main [data-a="p2Guv"][data-v="2"]');await tick(5);ok('security Kale',E('S.a2.gb')===2);
 click('#nav [data-v="devlet"]');await tick(5);click('#main [data-a="p2Vergi"][data-v="pazar"]');await tick(5);ok('tax pazar',E('S.a2.vp')==='pazar');
 E('S.a2.guv=80;S.a2.halk=60;render()');ok('autonomy button enabled',!q('#main [data-a="p2Ozerk"]').disabled);
 click('#nav [data-v="dunya"]');await tick(5);ok('dunya in p2',E('TAB')==='dunya'&&q('#nav [data-v="dunya"]').classList.contains('active'));
 // haftalar
 E('window.__e=null');for(let i=0;i<120;i++){E('S.evQ=[];try{weekTick(S)}catch(e){window.__e=e.stack}')}ok('120 p2 weeks run',!E('window.__e'),E('window.__e'));
 for(const t of ['merkez','guvenlik','devlet','yerleske','sirket']){E(`ACT.p2t('${t}')`);await tick(2)}ok('screens after weeks',/Günlük|Şirket/.test(q('#main').textContent));
 // erişim: odak dönüşü, boşluk, duygusal sessizlik
 mk();E('TAB="ofis";render()');{const b=q('#cashBox');b.focus();b.click();await tick(5);ok('modal opened',vis('#modal'));d.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Escape',bubbles:true}));await tick(5);ok('Esc closes',q('#modal').hidden||!q('#modal [data-a="close"]'));E('closeModal()');await tick(5);ok('focus back to opener',d.activeElement&&d.activeElement.id==='cashBox',d.activeElement&&d.activeElement.outerHTML.slice(0,60))}
 E('window.__snd=[];const _o=window.__so||(window.__so=null);');
 E(`S.curEv='ms_cay';document.getElementById('dlg').hidden=false;window.__cf=0;const c0=document.getElementById('fx').childElementCount;confetti(30);window.__cf=document.getElementById('fx').childElementCount-c0`);ok('no confetti in emotional scene',E('window.__cf')===0);
 E(`S.curEv='x';document.getElementById('dlg').hidden=true`);
 // eski kayıt
 E('save()');{const o=JSON.parse(w.localStorage.getItem('agi_v9'));delete o.dny;delete o.a2;w.localStorage.setItem('agi_v9',JSON.stringify(o))}
 E('S=loadGame();TAB="ofis";render()');ok('old save without dny/a2 renders',!d.body.classList.contains('p2')&&[...d.querySelectorAll('#nav button')].length===6&&/Ofis/.test(q('#nav').textContent));
}catch(e){fails++;L('FAIL',e.stack)}
L('errs',errs.length,errs.slice(0,3).join('\n'),' fails',fails);process.exit(fails?1:0)})();
