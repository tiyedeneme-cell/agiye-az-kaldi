/* AGI'ye Az Kaldı · Deney 15 · arayüz taslağı görünümü. Siyabend'in Deney katmanının üstüne, en son yüklenir. */
{
/* arayüz taslağından: çizgi simgeler ve garaj sahnesi */
const paths={
home:'M3 10l9-7 9 7v10H3z M9 20v-7h6v7',lab:'M9 3h6M10 3v6L4 19q0 2 2 2h12q2 0 2-2l-6-10V3M7.5 14h9',team:'M14 21v-2q0-5-6-5t-6 5v2 M8 4a4 4 0 1 1 0 8 4 4 0 1 1 0-8 M16 5q6 3 0 7m1 3q5 0 5 6',money:'M20 8H5Q1 8 4 5L17 3v5M3 7v12q0 2 2 2h15V8 M21 12h-5a2 2 0 0 0 0 4h5z',world:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M3 12h18M12 3c-6 5-6 13 0 18 6-5 6-13 0-18',bell:'M4 18h16l-2-4V9a6 6 0 0 0-12 0v5zM10 21h4M12 2v1',arrow:'M5 12h14m-6-6 6 6-6 6',right:'m9 5 7 7-7 7',close:'m6 6 12 12M18 6 6 18',play:'M6 3v18l14-9z',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2',heart:'M12 21 3 12C-2 5 7-1 12 6c5-7 14-1 9 6z',star:'m12 2 3.2 6.5 7.2 1-5.2 5 1.2 7.2-6.4-3.4-6.4 3.4 1.2-7.2-5.2-5 7.2-1z',fire:'M12 22C2 22 2 11 7 8c0 3 2 3 2 3s5-5 3-9c7 5 13 18 0 20Z',cpu:'M5 5h14v14H5z M9 9h6v6H9z M9 2v3m6-3v3m-6 14v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',ok:'m4 12 5 5 11-11',plus:'M5 12h14M12 5v14',redo:'M4 10a8 8 0 1 1 2 8M4 4v6h6',dots:'M5 12h.1M12 12h.1M19 12h.1',moon:'M21 15A10 10 0 0 1 9 3a9.5 9.5 0 1 0 12 12',light:'M12 1 3 14h8l-1 9 11-14h-9z',chat:'M21 11q0 8-9 8H8l-5 3 1-7Q-1 3 12 3q9 0 9 8M8 10h8m-8 4h4',calendar:'M3 5h18v16H3zM3 10h18M8 3v4m8-4v4',info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v6m0-10v.1'}
const ic=(k,w=20)=>`<svg aria-hidden="true" width="${w}" height="${w}" viewBox="0 0 24 24" fill="${['play','light','heart','star','fire'].includes(k)?'currentColor':'none'}" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="${k==='dots'?4:1.9}"><path d="${paths[k]}"/></svg>`;
const studio=()=>`<svg class="studio" viewBox="0 0 640 296" aria-label="İstanbul’da gün batımında, çalışma masası ve turuncu kedisiyle garaj" role="img" xmlns="http://www.w3.org/2000/svg">
<defs>
<linearGradient id="tk_wall" x2="0" y2="1"><stop stop-color="#716094"/><stop offset="1" stop-color="#c48b92"/></linearGradient>
<linearGradient id="tk_sky" x2="0" y2="1"><stop stop-color="#8275dc"/><stop offset=".55" stop-color="#ff9780"/><stop offset="1" stop-color="#ffd486"/></linearGradient>
<linearGradient id="tk_floor" x2="0" y2="1"><stop stop-color="#645077"/><stop offset="1" stop-color="#473d63"/></linearGradient>
<radialGradient id="tk_lit"><stop stop-color="#ffe799" stop-opacity=".88"/><stop offset="1" stop-color="#ffd181" stop-opacity="0"/></radialGradient>
<linearGradient id="tk_beam" x2="0" y2="1"><stop stop-color="#fff4bb" stop-opacity=".5"/><stop offset="1" stop-color="#ffe897" stop-opacity="0"/></linearGradient>
</defs>
<path fill="url(#tk_wall)" d="M0 0h640v250H0z"/>
<path fill="#594777" d="M0 0h640v16H0zM0 16h18v235H0zM621 16h19v235h-19z"/>
<path fill="#44385d" d="M0 0h640v9H0zM0 224h640v20H0z"/>
<path fill="url(#tk_floor)" d="M0 239h640v57H0z"/>
<path d="M0 253h640M0 277h640M60 239l-30 57m164-57-11 57m248-57 14 57m115-57 28 57" stroke="#3f3659" opacity=".5" stroke-width="2"/>
<path fill="#ffdb85" opacity=".23" d="M33 161h186l266 135H196z"/>
<rect x="30" y="29" width="197" height="141" rx="4" fill="#473755"/>
<path fill="url(#tk_sky)" d="M38 36h181v123H38z"/>
<circle cx="143" cy="105" r="28" fill="#ffe69a"/><circle cx="143" cy="105" r="34" fill="#ffe69a" opacity=".2"/>
<path d="M40 78h70m61-13h45M93 93h21" stroke="#ffdaba" stroke-width="5" opacity=".61" stroke-linecap="round"/>
<path d="M45 66q5-2 9 4 3-7 9-6m90-7q4-1 7 3 2-6 8-5m-3 23q4-1 6 4 3-5 7-5" stroke="#6a487f" stroke-width="2.7" fill="none" stroke-linecap="round"/>
<path fill="#995882" d="M38 113h26V94l16 4v16h20v-4h14v14h13v-6h34v-7h11v-8h25v15h22v34H38Z"/>
<path fill="#58416e" d="M38 132l14-8 10 3 7-8 14 8h6V96h-4l14-27 14 27h-4v31h12l10 9h18v-6l20-8 6 4h9v-13h19v15l16-1v32H38Z"/>
<path d="M99 70V56M87 103h24" stroke="#493961" stroke-width="3"/><path stroke="#ffd57c" stroke-width="5" stroke-dasharray="4 5" d="M41 139h31m18-28h18m35 30h52m-33-8h12"/>
<path stroke="#352c4a" stroke-width="7" d="M124 34v129M37 90h183"/><path fill="#ffb07e" d="M23 162h210v9H23z"/>
<path fill="#d28e7e" d="M37 35h5v122h-5z"/>
<ellipse cx="355" cy="141" rx="191" ry="156" fill="url(#tk_lit)"/>
<path d="M231 8Q337 69 452 21T640 24" fill="none" stroke="#392a4f" stroke-width="3"/>
${[[250,18],[294,33],[340,38],[387,37],[432,28],[474,12],[577,11],[615,18]].map(([x,y])=>`<path stroke="#493757" stroke-width="3" d="M${x} ${y}v7"/><circle cx="${x}" cy="${y+9}" r="4.8" fill="#ffe6a1"/><circle cx="${x}" cy="${y+9}" r="11" fill="#ffe8a0" opacity=".14"/>`).join('')}
<path d="M359 0v55" stroke="#312c43" stroke-width="4"/><path d="m336 74-103 153h252L379 74Z" fill="url(#tk_beam)"/>
<ellipse cx="358" cy="72" rx="19" ry="10" fill="#fffaaf"/><path d="M328 71q5-25 31-25t31 25z" fill="#343154" stroke="#292644" stroke-width="4"/><path d="M330 71h58" stroke="#ffb25f" stroke-width="5" stroke-linecap="round"/>
<g transform="translate(456 44) rotate(4)"><rect x="3" y="5" width="132" height="78" rx="5" fill="#584362"/><rect width="132" height="77" rx="5" fill="#fff4dc" stroke="#392d46" stroke-width="5"/>
<path d="M15 59l17-9 21 7 18-11 11 7 32-14" fill="none" stroke="#008574" stroke-width="4" stroke-linejoin="round"/>
<text x="65" y="30" text-anchor="middle" font-size="19" font-weight="700" font-family="Inter,Arial" fill="#dc4e35">AGI ≈ 2 HAFTA</text>
<path d="M82 73h30" stroke-linecap="round" stroke="#f27942" stroke-width="6"/></g>
<g stroke="#3a2a47" stroke-width="4" stroke-linejoin="round">
<path fill="#ff7749" d="M-29 257v-39l59-8q13-30 39-31h41q14 0 31 31l30 4q13 3 13 25v15z"/>
<path d="M41 209q9-22 28-22h12v22zm47 0v-22h18q11 0 24 22z" fill="#68577e"/>
<path stroke="#ffbd7b" d="M10 220h127"/><path d="M155 225h23v12h-23z" fill="#ffe692"/>
${[20,136].map(x=>`<circle cx="${x}" cy="251" r="21" fill="#292441"/><circle cx="${x}" cy="251" r="10" fill="#a294ad"/>`).join('')}
<rect x="203" y="187" width="292" height="13" rx="4" fill="#e88c56"/><path fill="#654366" d="M215 201h14v59h-14zm245 0h16v59h-16z"/>
<rect x="253" y="116" width="111" height="65" rx="7" fill="#3e345a"/><rect x="258" y="121" width="101" height="55" rx="4" fill="#202343"/>
<path d="M307 182v5m-13 0h26" stroke-width="6"/>
<path d="M266 131h14m4 0h27m-39 9h11m4 0h29m-44 9h23m-28 9h38" stroke="#70e7c2" stroke-width="3"/>
<path d="M289 140h13m-29 9h12m-8 9h16" stroke="#ff996d" stroke-width="3"/>
<path d="M320 157l8-13 7 4 7-14 9 6" fill="none" stroke="#a090ff" stroke-width="3"/>
<path d="m369 181 8-34h57l-7 34" fill="#a698bf"/><circle cx="402" cy="164" r="4" fill="#fff" stroke="none"/><path d="M358 184h76"/>
<rect x="233" y="165" width="18" height="21" rx="5" fill="#ffdd84"/><path d="M232 170q-11-1-6 8l7 2" fill="none"/>
<path d="M445 166q-21-45-4-32 11 8 11 21-1-43 13-32 6 8-6 34 15-23 22-13 4 11-26 25" stroke="#1d554d" fill="#34ad80"/>
<path d="M438 164h34l-6 22h-22z" fill="#da7356"/>
<rect x="513" y="155" width="75" height="98" rx="7" fill="#493a61"/><rect x="520" y="161" width="48" height="85" rx="4" fill="#282342"/>
<g fill="none" stroke-width="5" stroke="#7be4cb"><circle cx="544" cy="184" r="15"/><circle cx="544" cy="224" r="15"/></g>
<path d="M576 168h5m-5 9h5" stroke="#fc9470"/>
<path d="M480 251Q485 273 511 259T564 266" fill="none"/>
<path d="M283 194q-4-23 31-33l28-3q36 0 46 34l-26 13 5 32h-71z" fill="#7c6af0"/>
<path d="M315 162q-14-4-13-26l4-24 48-8 5 23q14 0 7 14l-7 3-11 21-15 6z" fill="#feb98d"/>
<path d="M310 154q-17-4-11-21-11-9 0-20-3-13 12-13 7-17 23-6 11-12 23 2 20 2 10 18l-17 2q-3 16-16 18l-5 19z" fill="#342846"/>
<path d="M348 126h18l-3 9q-4 7-12 1z" fill="#634c72"/><path d="m350 127-13-4"/>
<path d="M302 169q0 11 26 14t24-18" fill="none" stroke="#5141aa"/>
<rect x="274" y="181" width="78" height="60" rx="14" fill="#393650"/><rect x="281" y="187" width="64" height="40" rx="10" fill="#524b72" stroke="none"/><path d="M314 241v26m-30 1h61" stroke-width="8"/><circle cx="286" cy="274" r="4"/><circle cx="342" cy="274" r="4"/>
<path d="M395 255q29-20 39-10l2-17 9 9 15-7-3 18q2 13-20 14h-40z" fill="#ffa559"/><path d="M399 258q-28 4-20-10" fill="none" stroke="#f39756" stroke-width="7" stroke-linecap="round"/><path d="m441 246 3 1m7-1 3-1" stroke-width="2"/>
</g></svg>`;

G.TKSTUDIO=studio;
const TKCSS=`
body.tk{--p:#5543d6;--t:light-dark(#e7e5ef,#36314f);--sub:var(--mut);--co:#5543d6;--co2:#6a5ae6;--ye:#5543d6;--paper:var(--bg);
 background:var(--bg);color:var(--ink);font:14px/1.45 Inter,Arial,sans-serif;letter-spacing:-.25px;font-variant-numeric:tabular-nums}
body.tk button{font-family:inherit;letter-spacing:inherit}
body.tk h1,body.tk h2,body.tk h3,body.tk .title{font-family:"Space Grotesk",Inter,sans-serif;font-weight:700;letter-spacing:-.8px;line-height:1.2}
body.tk h1{font-size:25px}body.tk h2{font-size:20px}body.tk h3{font-size:17px}
body.tk .cap{color:var(--sub);font-size:10px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;font-family:Inter,sans-serif;line-height:1.3}
body.tk .plus,body.tk .pos{color:var(--pos)}body.tk .minus,body.tk .neg{color:var(--warn)}
body.tk svg{flex:none}
body.tk .fill{flex:1;min-width:0}
body.tk .row{display:flex;align-items:center;justify-content:space-between;gap:10px}
body.tk .tight{display:grid;gap:8px}
body.tk .sub{color:var(--sub);font-size:12px}
/* uygulama iskeleti */
body.tk #app{max-width:1180px;background:var(--bg);box-shadow:none}
body.tk #top.top{display:flex;align-items:center;gap:6px;padding:calc(var(--top) + 12px) 16px 11px;flex-wrap:nowrap;overflow:visible;row-gap:0}
body.tk #top .brand{display:flex;align-items:center;gap:9px;text-align:left;background:none;border:0;padding:0;min-height:44px;color:inherit;min-width:0;cursor:pointer}
body.tk #top .brand .bt{display:grid;min-width:0}
body.tk #top .brand b{font:700 19px/1.2 "Space Grotesk",Arial;letter-spacing:-.7px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
body.tk #top .brand small{color:var(--sub);font-size:12px;white-space:nowrap}
body.tk #top .logo{width:39px;height:39px;flex:none;border-radius:13px;background:var(--p);color:#ffdc85;transform:rotate(-5deg);display:grid;place-items:center}
body.tk #top .cash{display:grid;text-align:right;padding:0 6px;background:none;border:0;min-height:44px;color:inherit;cursor:pointer;box-shadow:none;flex:none}
body.tk #top .cash b{font:700 18px "Space Grotesk";letter-spacing:-.45px;white-space:nowrap}
body.tk #top .cash.neg b{color:var(--warn)}
body.tk #top .cash small{display:block;font-size:11.5px;white-space:nowrap}
body.tk .icon{width:44px;height:44px;min-height:44px;flex:none;border:1px solid var(--t);background:var(--sf);border-radius:15px;display:grid;place-items:center;position:relative;color:var(--ink);padding:0;cursor:pointer;font-size:17px}
body.tk .icon em{position:absolute;bottom:-5px;right:-4px;background:var(--p);color:#fff;font:700 10px Inter;font-style:normal;border-radius:8px;padding:1px 5px;line-height:14px}
body.tk .icon small{display:none}
body.tk .dot{position:absolute;width:10px;height:10px;background:#fa754b;border:2px solid #fff;top:6px;right:7px;border-radius:50%}
/* üç değer şeridi */
body.tk #kpis.meter{display:flex;margin:0 16px 12px;border:1px solid var(--t);border-radius:16px;background:var(--sf);padding:3px;gap:0;overflow:visible;max-width:none;width:auto;grid-template-columns:none}
body.tk #kpis .stat{flex:1;display:flex;align-items:center;justify-content:center;gap:5px;font-size:13px;font-weight:700;background:none;border:0;border-radius:13px;min-height:44px;padding:0 4px;box-shadow:none;color:var(--ink);position:relative;cursor:pointer;min-width:0}
body.tk #kpis .stat span{color:var(--sub);font-size:12px;font-weight:400;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
body.tk #kpis .stat b{font-size:13px}
body.tk #kpis .stat .si{display:grid;font-style:normal}
body.tk #kpis .stat+.stat:before{content:'';position:absolute;left:0;top:13px;height:18px;width:1px;background:var(--t)}
body.tk #kpis .stat.lo b{color:var(--warn)}
body.tk #kpis .stat.open,body.tk #kpis .stat:hover{background:#efedff}
body.tk #kpis .stat .mpop{top:-14px;right:8px}
/* içerik */
body.tk #main{padding:0 16px 12px}
body.tk .mw.tk1{display:grid;gap:12px;align-content:start}
body.tk .mw.tk2{height:100%;min-height:0;display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);grid-template-rows:minmax(0,1fr);gap:18px;max-width:none;margin:0}
body.tk .mw.tk2>.col{display:grid;gap:12px;align-content:start;min-width:0;min-height:0;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;touch-action:pan-y;padding:2px 2px 24px;scrollbar-width:thin}
body.tk .mw.tk2>.col>*,body.tk .mw.tk1>*{margin-top:0;margin-bottom:0;max-width:100%}
@media (min-width:620px){body.tk #main{overflow:hidden;display:flex;flex-direction:column;padding:0 22px}body.tk #main>.mw{flex:1 1 auto}}
body.tk .card{border-radius:20px;background:var(--sf);border:1px solid var(--t);padding:16px;box-shadow:0 3px 5px #26214904;margin:0}
body.tk .card>h2.cap{margin:0 0 8px;font-size:10px}
body.tk .card>h2.cap .ib,body.tk .card>h2.cap button{text-transform:none;letter-spacing:0}
body.tk .card h3{font-size:19px;margin:2px 0 6px}
body.tk .card.hl{border-color:var(--t);box-shadow:0 3px 5px #26214904;background:var(--sf)}
body.tk .card.hl.rdy{background:#efedff;border-color:#d9d3ff}
body.tk .mut{color:var(--sub)}
body.tk .bar{height:9px;border-radius:30px;background:#e9e7f4;overflow:hidden}
body.tk .bar>i{border-radius:10px;min-width:6px}
body.tk .bar.lg{height:9px;margin:13px 0 9px}
body.tk .phs span{border-radius:9px;font-size:12px}
body.tk .phs span.on{background:#efedff;color:#5140bf}
body.tk .phs span.ok{color:var(--pos)}
body.tk .eta{color:var(--sub);font-size:12px}
/* düğmeler */
body.tk .b{background:#f0eefa;color:#4d3bc7;border-radius:13px;box-shadow:none;font-weight:700;border:0}
body.tk .b.pri{background:var(--p);color:#fff;box-shadow:0 3px 0 #3d2fb1}
body.tk .b.pri:disabled{box-shadow:none}
body.tk .b.ghost{background:var(--sf);color:var(--ink);border:1px solid var(--t);box-shadow:none}
body.tk .b.big{min-height:52px;border-radius:16px;font-size:15px}
body.tk .b:focus-visible,body.tk button:focus-visible{outline:3px solid #e9682e;outline-offset:2px}
body.tk .seg,body.tk .pace .seg{background:#ebe9f4;border-radius:15px;padding:3px;gap:3px}
body.tk .seg button{border-radius:12px;font-size:13px;color:var(--sub)}
body.tk .seg button.on{background:var(--sf);color:var(--p);box-shadow:0 1px 4px #25203916}
body.tk .pace{background:var(--sf);border:1px solid var(--t);border-radius:20px;padding:16px;margin:0}
body.tk .kv>div{background:var(--bg);border-radius:12px}
body.tk .msum{border:1px solid var(--t);box-shadow:none;border-radius:20px;margin:0;padding:14px 10px}
body.tk .msum span{color:var(--sub);font-size:12px}
body.tk .msum b{font:700 17px "Space Grotesk";letter-spacing:-.4px}
/* ofis sahnesi */
body.tk .hero.pic{position:relative;overflow:hidden;border-radius:19px;background:#675578;isolation:isolate;margin:0;box-shadow:none}
body.tk .hero.pic .studio{display:block;width:100%;height:auto}
body.tk .loc{position:absolute;top:10px;left:10px;display:flex;gap:6px;align-items:center;color:#fff;font-size:11px;font-weight:700;background:#231936d9;border:1px solid #ffffff29;padding:5px 9px;border-radius:30px;z-index:3;pointer-events:none}
body.tk .loc:before{content:'';width:6px;height:6px;border-radius:50%;background:#7ef2b9}
body.tk .ofn{color:var(--sub);font-size:12px;margin:0}
/* mesajlar, Kaan'ın notu */
body.tk .note,body.tk .msg,body.tk .yp{background:#f4f2fc;border:1px solid #e4dff8;display:flex;align-items:center;gap:10px;padding:12px;border-radius:16px}
body.tk .note.story,body.tk .msg.fam,body.tk .yp.aw{background:#fff3e6;border-color:#f4dfc7}
body.tk .note p,body.tk .msg p,body.tk .yp p{font-size:13px;margin:0}
body.tk .note .pp,body.tk .msg .pp,body.tk .note>svg,body.tk .note>img,body.tk .note>span:first-child{width:42px;height:42px;flex:none;border-radius:50%;overflow:hidden}
body.tk .aileg .yp+.yp,body.tk .inbox .msg+.msg{margin-top:8px}
body.tk .adv{background:#252039;color:#fff;border:0;border-radius:17px;padding:14px 15px}
body.tk .adv p{color:#d7d3eb}body.tk .adv b{color:#ffe1a8}
body.tk .alc{background:#fff0e5;border-color:#ffe4cf}
/* ana düğme ve sekmeler */
body.tk #endBtn.mainbtn{display:flex;flex-direction:row;flex-wrap:wrap;align-items:center;justify-content:center;gap:2px 8px;margin:6px 16px 9px;width:auto;min-height:52px;height:auto;border-radius:16px;padding:8px 16px;background:var(--p);color:#fff;box-shadow:0 3px 0 #3d2fb1;border:0}
body.tk #endBtn.mainbtn span{display:flex;align-items:center;gap:8px;font:700 15px Inter,sans-serif;letter-spacing:-.25px}
body.tk #endBtn.mainbtn small{font-size:12px;opacity:.88;font-weight:400}
body.tk #endBtn.mainbtn.run{background:#252039;box-shadow:0 3px 0 #120d24}
body.tk #nav{display:flex;gap:3px;background:var(--sf);border-top:1px solid var(--t);border-radius:0;box-shadow:none;padding:6px 6px calc(6px + var(--bot));grid-template-columns:none;max-width:none;width:auto;margin:0}
body.tk #nav button{flex:1;display:flex;align-items:center;justify-content:center;gap:4px;flex-direction:column;font-size:11.5px;font-weight:700;color:var(--sub);border-radius:13px;height:58px;min-height:58px;line-height:1.2;padding:0}
body.tk #nav button.active{background:#ece9ff;color:var(--p)}
body.tk #nav button.lk{opacity:.45}
body.tk #nav button.nw::after{top:2px;right:6px;background:#fa754b}
body.tk #nav em{right:calc(50% - 24px);top:3px;background:#fa754b}
/* karar ve pencereler: taslaktaki alt sayfa */
body.tk #dlg,body.tk #modal{background:#1b1236a8;backdrop-filter:blur(3px)}
body.tk .db{background:var(--sf);border-radius:27px 27px 0 0;padding:19px 20px calc(24px + var(--bot));max-width:468px}
body.tk .mb{background:var(--sf);border-radius:27px;padding:19px 20px 22px;max-width:468px}
body.tk .dh span{color:var(--p);font:700 10px Inter;letter-spacing:1.2px;text-transform:uppercase}
body.tk .srt{position:sticky;top:-19px;z-index:6;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px 8px;margin:-6px -20px 8px;padding:6px 20px 8px;background:var(--sf)}
body.tk .sr{position:relative;display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:3px 5px;padding:5px 8px 6px;border-radius:11px;background:#f7f6fc;color:var(--ink);transition:background .3s}
body.tk .sr .si{display:grid;font-style:normal;font-size:12px}
body.tk .sr span{font-size:12px;color:var(--sub);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
body.tk .sr b{font:700 14px Inter,sans-serif;font-variant-numeric:tabular-nums}
body.tk .sr.lo b{color:var(--warn)}
#hisK{position:fixed;inset:0;z-index:90;pointer-events:none;overflow:hidden}
#hisK>i{position:absolute;left:0;top:0;font-style:normal;font-size:15px;line-height:0;will-change:transform,opacity}
.hsay{font:700 22px/1 "Space Grotesk",Inter,sans-serif;letter-spacing:-.5px;-webkit-text-stroke:5px #fff;paint-order:stroke fill}.hsay.by{font-size:30px}.hsay.pos{color:#0b7f57}.hsay.neg{color:#c8351f}
body.tk .sr u{position:relative}body.tk .sr u s{position:absolute;left:0;top:0;height:100%;border-radius:4px;background:#e4472f;transition:width .55s cubic-bezier(.5,0,.3,1)}body.tk .sr u i{position:relative}
body.tk .ch:active:not([disabled]){transform:scale(.975)}body.tk .ch{transition:transform .1s,border-color .15s}
body.tk #kpis .stat .mpop{animation-duration:1.5s;animation-delay:var(--g);z-index:3;font-size:18px;-webkit-text-stroke:4px #fff;paint-order:stroke fill;text-shadow:none}
body.tk #kpis .stat.jart{animation:jart .55s var(--g) both}body.tk #kpis .stat.jaza{animation:jaza .5s var(--g) both}
@keyframes jart{0%{transform:none;background:#fff}30%{transform:scale(1.09);background:#d4f1e3}100%{transform:none}}
@keyframes jaza{0%{transform:none;background:#ffd9d1}15%{transform:translateX(-5px)}35%{transform:translateX(4px)}55%{transform:translateX(-3px)}75%{transform:translateX(2px)}100%{transform:none}}
body.tk .sr u{grid-column:1/-1;height:4px;border-radius:4px;background:#e6e3f2;overflow:hidden;text-decoration:none}
body.tk .sr u i{display:block;height:100%;border-radius:4px;background:var(--c);transition:width .16s ease-out}
body.tk .sr.art{background:#e3f4ec}body.tk .sr.art b{color:var(--pos)}
body.tk .sr.aza{background:#fdeae6}body.tk .sr.aza b{color:var(--neg)}
body.tk .fxs .zy i{padding:0;border-radius:50%;background:none}body.tk .fxs .zy i.on{background:#2b2140}
body.tk .cbx b small{color:#cfc8e6;opacity:1}
@media (max-height:480px){body.tk #dlg .cst{aspect-ratio:auto;height:112px}body.tk #dlg .cst .cc{width:auto;height:118%}}
body.tk .fxc .si,body.tk .ch.lk .si{display:inline-block;vertical-align:-2px;line-height:0}
body.tk .cbx{border-radius:16px;border-width:1px;box-shadow:none}
body.tk .cbx p{font-size:17px;line-height:1.5;letter-spacing:-.35px}
body.tk .ch{display:grid;gap:6px;text-align:left;width:100%;padding:15px;border-radius:16px;background:#f7f6fc;border:1px solid #e6e3f2;box-shadow:none;margin:8px 0;color:var(--ink);min-height:44px}
body.tk .ch:hover{border-color:var(--p)}
body.tk .ch b{font-size:15px}
body.tk .ch small{display:flex;gap:8px;flex-wrap:wrap}
body.tk .fxs b,body.tk .fxs i{background:var(--sf);padding:4px 7px;border-radius:7px;font-style:normal}
body.tk .cst,body.tk .stage{border-radius:19px;overflow:hidden}
body.tk .sheet{display:grid;gap:14px}
body.tk .sheet .row .icon{width:40px;height:40px;min-height:40px}
body.tk .quote{font-size:17px;line-height:1.5;letter-spacing:-.35px;margin:0}
body.tk .bighead{font-size:24px;letter-spacing:-1px;margin:0}
body.tk .mainbtn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;border-radius:16px;min-height:52px;padding:10px 16px;font-size:15px;font-weight:700;background:var(--p);color:#fff;border:0;box-shadow:0 3px 0 #3d2fb1}
body.tk #toast{background:#252039;color:#fff;border-radius:16px}
body.tk #screen{background:var(--bg)}
/* tablet: ana düğme ortada, sekmeler altta */
@media (min-width:620px){
 body.tk #top.top{padding:19px 22px}
 body.tk #top .brand b{font-size:22px}
 body.tk #top .cash{display:flex;align-items:center;gap:10px}
 body.tk #top .cash small{font-size:14px}
 body.tk #kpis.meter{margin:0 22px 14px}
 body.tk .card{padding:18px}
 body.tk #endBtn.mainbtn{width:430px;max-width:calc(100% - 44px);align-self:center;margin:8px auto 10px}
 body.tk #nav{padding-inline:10%}
 body.tk .db{border-radius:27px;margin-bottom:auto;margin-top:auto}
 body.tk #dlg{align-items:center}
}
/* geniş ekran: sekmeler solda dikey, taslaktaki masaüstü düzeni */
@media (min-width:1000px){
 body.tk #app{display:grid;grid-template-columns:157px minmax(0,1fr);grid-template-rows:auto auto minmax(0,1fr) auto;column-gap:24px;padding:0 24px}
 body.tk #top.top{grid-column:1/3;grid-row:1;padding:26px 0}
 body.tk #top .brand{margin-right:auto;gap:14px}
 body.tk #top .brand b{font-size:24px}
 body.tk #top .logo{width:46px;height:46px}
 body.tk #top .cash{padding-right:22px;gap:14px}
 body.tk #top .cash b{font-size:23px}
 body.tk #kpis.meter{grid-column:2;grid-row:2;margin:0 0 16px}
 body.tk #kpis .stat{min-height:50px;font-size:15px}body.tk #kpis .stat span{font-size:14px}body.tk #kpis .stat b{font-size:15px}
 body.tk #main{grid-column:2;grid-row:3;padding:0}
 body.tk .mw.tk2{grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:24px}
 body.tk .card{padding:21px}
 body.tk .card>h2.cap{font-size:11px}
 body.tk #endBtn.mainbtn{grid-column:2;grid-row:4;min-height:58px;width:430px;margin:10px 0 16px auto}
 body.tk #nav{grid-column:1;grid-row:2/5;display:grid;align-content:start;gap:6px;background:none;border:0;padding:0}
 body.tk #nav button{flex-direction:row;justify-content:flex-start;gap:14px;font-size:15px;padding:0 14px;height:53px;min-height:53px}
 body.tk #nav em{right:8px;top:8px}
}
@media (max-width:359px){
 body.tk #top.top{padding-inline:11px}body.tk #top .brand b{font-size:16px}body.tk #top .logo{width:32px;height:34px}
 body.tk #top .brand{gap:6px}body.tk #top .cash small,body.tk #top .brand small{font-size:10px}body.tk #top .cash b{font-size:15px}
 body.tk #kpis .stat{gap:4px;font-size:12px}body.tk #kpis .stat span{font-size:11px}body.tk .card{padding:13px}body.tk #main{padding-inline:11px}
}
/* dar telefon: üst çubuk sığmazsa kasa ikinci satıra iner (P1-11) */
@media (max-width:419px){
 body.tk #top.top{flex-wrap:wrap;row-gap:4px}
 body.tk #top .brand{flex:1 1 0}
 body.tk #top .fill{display:none}
 body.tk #top .cash{order:9;flex:1 1 100%;display:flex;justify-content:space-between;align-items:baseline;padding:0 2px;min-height:30px;text-align:left}
}
@media (max-height:505px) and (orientation:landscape){
 body.tk #top.top{padding-block:6px}body.tk #kpis.meter{margin-bottom:6px}body.tk #kpis .stat{min-height:36px}
 body.tk #nav button{height:46px;min-height:46px;font-size:10.5px}body.tk #endBtn.mainbtn{min-height:44px;margin-block:4px}
}
body.tk .metric{font:700 29px "Space Grotesk";line-height:1.15;letter-spacing:-1px}
body.tk .badge{display:inline-flex;align-items:center;gap:5px;padding:5px 9px;background:#efedff;color:#5140bf;border-radius:9px;font-size:12px;font-weight:700;white-space:nowrap}
body.tk .badge.ok{color:var(--pos);background:#e1f6eb}
body.tk .ledger{display:flex;align-items:flex-end;gap:6px;height:84px;padding-top:6px;margin-top:6px}
body.tk .ledger div{flex:1;display:grid;justify-items:center;align-content:end;gap:6px;font-size:11px;color:var(--sub)}
body.tk .ledger i{background:#cec7fa;width:90%;border-radius:6px 6px 2px 2px;display:block}
body.tk .ledger div:last-child i{background:var(--p)}
body.tk .ravg{margin:8px 0 0;text-align:center;font-size:12.5px}
body.tk .avg .of{font-style:normal;font-size:.5em;opacity:.7}
/* yatay telefon: menü solda, hafta düğmesi sağ üstte (rapor sayfa 11) */
@media (max-height:505px) and (orientation:landscape){
 body.tk #app{display:grid;grid-template-columns:80px minmax(0,1fr) auto;grid-template-rows:auto auto minmax(0,1fr);column-gap:10px;max-width:none;padding:0 var(--rgt) 0 var(--lft)}
 body.tk #top.top{grid-column:2;grid-row:1;padding:6px 0;flex-wrap:nowrap}
 body.tk #top .cash{order:0;flex:none;display:grid;text-align:right}
 body.tk #top .fill{display:block}
 body.tk #endBtn.mainbtn{grid-column:3;grid-row:1;width:auto;margin:6px 10px 0 0;min-height:44px;padding:4px 14px}
 body.tk #endBtn.mainbtn small{display:none}
 body.tk #kpis.meter{grid-column:2/4;grid-row:2;margin:0 10px 6px 0}
 body.tk #main{grid-column:2/4;grid-row:3;padding:0 10px 0 0}
 body.tk #nav{grid-column:1;grid-row:1/4;display:grid;align-content:start;gap:2px;padding:6px 2px;border:0;border-right:1px solid var(--t);overflow-y:auto}
 body.tk #nav button{height:46px;min-height:46px;font-size:10.5px;gap:2px}
}
body.tk #mmenu{position:absolute;z-index:20;margin:0;border:1px solid var(--t);box-shadow:0 14px 34px rgba(40,20,90,.16);border-radius:16px}
@media (prefers-reduced-motion:reduce){body.tk *{transition:none!important;animation:none!important}}
`;


/* ---------- Deney 15: arayüz taslağı (AGI-Arayuz.html) oyunun görünümü oldu ----------
 * Oyun mekaniği, hikâye ve metinler Siyabend'in Deney katmanından geliyor. Bu dosya yalnız görünümü değiştirir:
 * üst çubuk, üç değer şeridi, kartlar, sekmeler, ana düğme, karar ekranları. ?eski=1 ile eski görünüm. */
G.TASLAK=!/[?&]eski=1/.test(location.search||'');
if(G.TASLAK){
document.body.classList.add('tk');
const TKC={aile:'#dd5c59',itb:'#c6860a',inc:'#7454da'},TKI={aile:'heart',itb:'star',inc:'fire'};
Object.assign(paths,{task:paths.clock,server:paths.cpu});
/* sekmeler: altı sekme. Tiyee isteği (18.12): Sunucu yine kendi ekranında */
const TABS=[['ofis','home','Ofis'],['proje','lab','Proje'],['ekip','team','Ekip'],['sunucu','server','Sunucu'],['para','money','Kasa'],['dunya','world','Dünya']];
{const nv=$('#nav');if(nv){nv.setAttribute('aria-label','Ana sekmeler');nv.innerHTML=TABS.map(([k,i,n])=>`<button data-a="tab" data-v="${k}"${k==='ofis'?' class="on"':''}>${ic(i,21)}<span>${n}</span>${k==='ofis'?'<em></em>':''}</button>`).join('')}}
const fixTab=t=>t;
{const _tab=ACT.tab;ACT.tab=v=>_tab(fixTab(v));const _go=ACT.goTo;ACT.goTo=v=>{try{const o=JSON.parse(v);if(o.tab)o.tab=fixTab(o.tab);v=JSON.stringify(o)}catch(e){}return _go(v)}}
{const _pt=point;G.point=point=function(tab,sel,t){return _pt(tab?fixTab(tab):tab,sel,t)}}
/* iki sütun: telefonda tek sütun, 620 px üstünde taslaktaki 1.15 / 1 düzeni. Sütunlar kendi içinde kayar, içerik sütun değiştirmez */
G.layoutTab=layoutTab=function(h){
 const parts=h.split('\u0001');const cols=['','',''];let c=0;
 parts.forEach((x,i)=>{if(i>0){c=Math.min(2,Math.max(0,(+x[0]||1)-1));x=x.slice(1)}cols[c]+=x});
 const A=cols[0],B=cols[1]+cols[2];
 if(innerWidth<620)return `<div class="mw tk1">${A}${B}</div>`;
 return `<div class="mw tk2"><div class="col" data-c="0">${A}</div><div class="col" data-c="1">${B}</div></div>`};
/* üst çubuk: marka ve tarih, kasa ve aylık fark, zil */
const seenKey=s=>(s.inbox||[]).length+(s.aileMsg||[]).length;
function tkUnread(s){return seenKey(s)>(s.tkSeen||0)}
/* Ofis şeridinin hissi: değişim ancak şerit görünürken gösterilir (başka sekmedeysen dönünce). Ekran yeniden çizilse de
   animasyon kaldığı yerden sürer (--g). Karar penceresindeki değişim orada oynadı, burada tekrar etmez */
const HIS={},HISMS=1500;let hisS=null,hisV=null;
function ofisHis(s){const now={};for(const x of MET)now[x.id]=Math.round(s.m4[x.id]);
 if(hisS!==s||!hisV||!$('#dlg').hidden){hisS=s;hisV=now;for(const k in HIS)delete HIS[k];return}
 if(TAB!=='ofis'||!$('#screen').hidden)return;
 for(const x of MET){const d=now[x.id]-hisV[x.id];if(!d)continue;HIS[x.id]={d,t:performance.now()};
  if(Math.abs(d)>=5)setTimeout(()=>{const el=document.querySelector(`#kpis .stat[data-v="${x.id}"]`);if(el&&el.offsetWidth&&$('#dlg').hidden)sacil(el,x.id,d)},60)}
 hisV=now}
const _rt=renderTop;
G.renderTop=renderTop=function(){_rt();const s=S,t=$('#top');if(!s||!t)return;
 const n=Math.round(monthRev(s)-monthCost(s).total),rsc=t.querySelector('.rsc'),dlv=t.querySelector('.dlv');
 if(rsc)rsc.className='icon rsc';if(dlv)dlv.className='icon dlv';
 t.className='top';
 t.innerHTML=`<button class="brand" data-a="menu" aria-label="Menü"><span class="logo">${ic('light',22)}</span><span class="bt"><b>${esc(s.co.name)}</b><small>${dateStr(s.w)} · ${s.w%WPM+1}. hafta</small></span></button><div class="fill"></div>${rsc?rsc.outerHTML:''}${dlv?dlv.outerHTML:''}<button class="cash${s.cash<0?' neg':''}" id="cashBox" data-a="cal" aria-label="Kasa ve ödeme takvimi"><b>${money(s.cash)}</b><small class="${n<0?'minus':'plus'}">${n<0?'−':'+'}${money(Math.abs(n))}/ay</small></button><button class="icon bell" data-a="inbox" aria-label="Gelen kutusu${tkUnread(s)?', okunmamış mesaj var':''}">${ic('bell')}${tkUnread(s)?'<i class="dot"></i>':''}</button>`;
 const k=$('#kpis');if(k){k.className='meter';ofisHis(s);
  k.innerHTML=MET.map(x=>{const v=Math.round(s.m4[x.id]),h=HIS[x.id],g=h?performance.now()-h.t:0,on=h&&g<HISMS,d=on?h.d:0,bk=Math.abs(d)>=3;
   return `<button class="stat pill mt${v<25?' lo':''}${bk?d>0?' jart':' jaza':''}" data-a="mInfo" data-v="${x.id}" style="--g:-${Math.round(g)}ms" aria-label="${esc(x.n)} ${v}">${on?`<i class="mpop ${d>0?'pos':'neg'}">${d>0?'+':'−'}${Math.abs(d)}</i>`:''}<i class="si" style="color:${TKC[x.id]}">${ic(TKI[x.id],16)}</i><span>${esc(x.n)}</span><b>${v}</b></button>`}).join('');
  if(typeof MOPEN!=='undefined'&&MOPEN&&typeof mMenu==='function')mMenu()}
 document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('active',b.dataset.v===fixTab(TAB)));
};
/* ana düğme: taslaktaki mor "Haftayı ilerlet" düğmesi. Oyunda zaman akar, düğme başlatır ve durdurur */
const _rp=renderPlay;
G.renderPlay=renderPlay=function(){_rp();const e=$('#endBtn');if(!e||!S)return;e.classList.add('mainbtn');
 const sp=e.querySelector('span');if(sp){const tx=sp.textContent.replace(/^[▶⏸🚀]\uFE0F?\s*/u,'');const k=/^🚀/u.test(sp.textContent)?'light':S.run?'pause':'play';sp.innerHTML=(k==='pause'?`<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>`:ic(k,17))+esc(tx)}};
/* kart başlıkları taslaktaki gibi küçük üst başlık; ofis sahnesi garajdayken taslağın gün batımı çizimi */
const strip=t=>t.replace(/^(\p{Extended_Pictographic}|\p{Emoji_Presentation}|[\u200d\uFE0F])+\s*/u,'');
function tkPost(m){
 m.querySelectorAll('section.card>h2').forEach(h=>{if(h.dataset.tk)return;h.dataset.tk=1;const f=h.firstChild;if(f&&f.nodeType===3)f.textContent=strip(f.textContent);h.classList.add('cap')});
 const hero=m.querySelector('.hero');if(hero&&!hero.dataset.tk){hero.dataset.tk=1;hero.classList.add('pic');const s=S,O=OFFICES[s.office]||{n:'Garaj'};
  if(s.office===0&&!s.staff.length)hero.innerHTML=studio();
  hero.insertAdjacentHTML('beforeend',`<span class="loc">${esc(s.office===0?'Babanın garajı':O.n)}</span>`)}
}
/* Ofis: taslaktaki akış. Solda sahne, proje, saatin ve dört hafta; sağda mesajlar, tempo, nakit planı */
function ofisOrder(m){
 const mw=m.querySelector('.mw');if(!mw)return;const all=[...mw.querySelectorAll(':scope>.col>*, :scope>*:not(.col)')];
 const left=all.filter(e=>e.matches('.hero,.ofn,section.card.hl,section.card.eller,section.card.calc,section.card.job'));
 const right=all.filter(e=>!left.includes(e));
 if(mw.classList.contains('tk2')){const [c0,c1]=mw.querySelectorAll(':scope>.col');left.forEach(e=>c0.appendChild(e));right.forEach(e=>c1.appendChild(e))}
 else{left.concat(right).forEach(e=>mw.appendChild(e))}
}
const _rn=render;
G.render=render=function(){if(S)TAB=fixTab(TAB);_rn();const m=$('#main');if(m&&S)tkPost(m)};
/* Kasa, Sunucu ve Ofis ekranları Deney 16'da arayuz.js'te taslağa göre kuruluyor */
/* değer açıklaması: şeridin altında açılan küçük pencere, yerleşimi bozmaz */
if(typeof mMenu==='function'){const _mm=mMenu;G.mMenu=mMenu=function(){_mm();const el=$('#mmenu'),k=$('#kpis'),a=$('#app');if(!el||!k||!a||el.hidden)return;
 const r=k.getBoundingClientRect(),ar=a.getBoundingClientRect();el.style.top=(r.bottom-ar.top+6)+'px';el.style.left=(r.left-ar.left)+'px';el.style.width=r.width+'px'}}
/* zil: gelen kutusu ve aile grubu tek yerde */
ACT.inbox=()=>{const s=S;if(!s)return;s.tkSeen=seenKey(s);
 const I=(s.inbox||[]).slice(0,10),A=(s.aileMsg||[]).slice(0,10);
 const row=(who,t,w)=>`<div class="note${['baba','anne','hala','eniste','ozan'].includes(who)?' story':''}">${P(who,s)}<div class="fill"><div class="cap">${esc(nm(who))}${w!=null?`  ·  ${s.w-w<1?'Bu hafta':(s.w-w)+' hf önce'}`:''}</div><p>${esc(t)}</p></div></div>`;
 modal(`<div class="sheet"><div class="row"><div class="cap" style="color:var(--p)">Gelen kutusu</div><button class="icon" data-a="close" aria-label="Kapat">${ic('close')}</button></div>
 ${A.length?`<h3>Aile grubu</h3><div class="tight">${A.map(x=>row(x.who,x.t,x.w)).join('')}</div>`:''}
 ${I.length?`<h3>Mesajlar</h3><div class="tight">${I.map(x=>row(x.who,x.t,x.w)).join('')}</div>`:''}
 ${!A.length&&!I.length?'<p class="sub">Henüz mesaj yok. Annen “son görülme”ne bakıyor.</p>':''}</div>`,'tks');renderTop()};
/* karar şeridi: olay açıkken Aile, İtibar, İnanç pencerenin içinde durur, seçim yapılınca orada oynar.
   Çipler de şeritle aynı simgeyi kullanır. İkinci bölümde Güvenlik, Devlet, Halk ikinci satırdır */
const SRT=()=>[...MET.map(x=>({id:x.id,n:x.n,i:`<i class="si" style="color:${TKC[x.id]}">${ic(TKI[x.id],15)}</i>`,c:TKC[x.id],v:s=>s.m4[x.id]})),
 ...(S.a2?[['guv','Güvenlik','🛡️'],['dev','Devlet','🏛️'],['halk','Halk','👥']].map(([k,n,e])=>({id:'p2'+k,n,i:`<i class="si">${e}</i>`,c:'var(--p)',v:s=>s.a2?s.a2[k]:0})):[])];
const srtDeger=()=>Object.fromEntries(SRT().map(x=>[x.id,Math.round(x.v(S)||0)]));
const SIM={'🏠':'aile','🗣️':'itb','🔥':'inc'};
const simge=el=>{el.innerHTML=el.innerHTML.replace(/(🏠|🗣️|🔥)(?=\s*[+−-]?\d)/gu,(m,e)=>`<span class="si" data-m="${SIM[e]}" style="color:${TKC[SIM[e]]}">${ic(TKI[SIM[e]],14)}</span>`)};
function seritKur(d){const box=document.querySelector('#dlg .db');if(!box||!S||!S.m4)return;
 const eski=box.querySelector('.srt');if(eski)eski.remove();
 const now=srtDeger();if(d.phase!=='result'||!d.m0)d.m0=now;
 box.querySelectorAll('.fxc,.ch.lk small').forEach(simge);
 const degisti=Object.keys(now).some(k=>now[k]!==d.m0[k]);
 if(!((d.e.ch||[]).length>1||degisti||box.querySelector('.fxc .si')))return;
 const dh=box.querySelector('.dh');if(!dh)return;
 dh.insertAdjacentHTML('afterend',`<div class="srt">${SRT().map(x=>{const v=d.m0[x.id]!=null?d.m0[x.id]:now[x.id];return `<div class="sr${v<25?' lo':''}" data-k="${x.id}" style="--c:${x.c}">${x.i}<span>${esc(x.n)}</span><b>${v}</b><u><i style="width:${clamp(v,0,100)}%"></i></u></div>`}).join('')}</div>`);
 if(d.phase==='result'&&degisti&&(!d.zar||d.zarBit))seritOyna(d)}
/* --- his --- kazanç: simgeler sonuçtaki "+10"dan çubuğa uçar, her varışta sayı artar ve ses incelir.
   kayıp: tek darbe, çubuk titrer, kaybedilen kısım kırmızı iz bırakıp erir. Etki büyüdükçe his büyür.
   Duygusal sahnede ses ve uçuşan simge yok, çubuk yine oynar */
const azHis=()=>!!(G.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
const simgeH=(k,n)=>{const x=SRT().find(y=>y.id===k);return TKI[k]?`<span style="color:${TKC[k]}">${ic(TKI[k],n)}</span>`:x?x.i:''};
function katman(){let l=document.getElementById('hisK');if(!l){l=document.createElement('div');l.id='hisK';l.setAttribute('aria-hidden','true');document.body.appendChild(l)}return l}
const orta=el=>{const r=el.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2,w:r.width,h:r.height,t:r.top}};
function parca(html,kf,o,bit){const e=document.createElement('i');e.innerHTML=html;katman().appendChild(e);const a=e.animate(kf,Object.assign({fill:'both'},o));a.onfinish=()=>{e.remove();if(bit)bit()};return a}
/* sesler: çubuk başına bir taban nota, varışlar beşli dizide yükselir */
const NOTA={aile:392,itb:523,inc:440},DIZI=[0,2,4,7,9,12,14,16,19];
function hisSes(tur,k,i,b){if(typeof A==='undefined'||!A.ctx||!A.sfx)return;const t=A.ctx.currentTime,F=A.fx,f=NOTA[k]||466;
 if(tur==='var'){const n=f*Math.pow(2,DIZI[Math.min(i,8)]/12);tone(n,t,.13,'triangle',.13,F);tone(n*2,t,.06,'sine',.04,F)}
 else if(tur==='tam'){[0,4,7].forEach((x,j)=>tone(f*2*Math.pow(2,x/12),t+j*.03,.32,'sine',.08,F))}
 else if(tur==='vur'){const o=tone(b?170:210,t,b?.38:.2,'triangle',b?.34:.2,F,.004);if(o&&o.frequency)o.frequency.exponentialRampToValueAtTime(b?48:95,t+(b?.32:.17));noise(t,b?.22:.1,b?.2:.1,F,'lowpass',b?1500:900,120)}
 else if(tur==='dus'){tone(330,t,.2,'triangle',.12,F);tone(247,t+.13,.3,'triangle',.12,F)}}
const titret=p=>{try{if(CFG.sfx&&navigator.vibrate)navigator.vibrate(p)}catch(e){}};
function ucanSayi(el,d,b){const c=orta(el);parca(`<b class="hsay ${d>0?'pos':'neg'}${b?' by':''}">${d>0?'+':'−'}${Math.abs(d)}</b>`,
 d>0?[{transform:`translate(${c.x}px,${c.t+6}px) translate(-50%,-50%) scale(.4)`,opacity:0},{transform:`translate(${c.x}px,${c.t-12}px) translate(-50%,-50%) scale(1.25)`,opacity:1,offset:.22},{transform:`translate(${c.x}px,${c.t-16}px) translate(-50%,-50%) scale(1)`,opacity:1,offset:.7},{transform:`translate(${c.x}px,${c.t-34}px) translate(-50%,-50%) scale(.9)`,opacity:0}]
  :[{transform:`translate(${c.x}px,${c.t-14}px) translate(-50%,-50%) scale(2)`,opacity:0},{transform:`translate(${c.x}px,${c.t-10}px) translate(-50%,-50%) scale(1)`,opacity:1,offset:.14},{transform:`translate(${c.x}px,${c.t-8}px) translate(-50%,-50%) scale(1)`,opacity:1,offset:.68},{transform:`translate(${c.x}px,${c.t+14}px) translate(-50%,-50%) scale(.9)`,opacity:0}],{duration:1150,easing:'ease-out'})}
/* çubuktan saçılma: kazançta yukarı, kayıpta aşağı dökülür */
function sacil(el,k,d){if(azHis())return;const c=orta(el),n=Math.max(3,Math.min(9,Math.round(Math.abs(d)/2)));
 for(let i=0;i<n;i++){const u=(i+.5)/n-.5,dx=u*c.w*1.1+(Math.random()-.5)*14,x=c.x+u*c.w*.6,yu=d>0?-(26+Math.random()*26):-(6+Math.random()*12),as=d>0?-(34+Math.random()*30):46+Math.random()*40;
  parca(simgeH(k,d>0?15:13),[{transform:`translate(${x}px,${c.y}px) translate(-50%,-50%) scale(.5)`,opacity:1},{transform:`translate(${x+dx*.5}px,${c.y+yu}px) translate(-50%,-50%) scale(1) rotate(${u*40}deg)`,opacity:1,offset:.4},{transform:`translate(${x+dx}px,${c.y+as}px) translate(-50%,-50%) scale(.6) rotate(${u*160}deg)`,opacity:0}],{duration:650+Math.random()*250,easing:'cubic-bezier(.2,.7,.5,1)'})}}
const kaynak=k=>{const z=document.querySelector('#dlg .zo.kaz'),R=z||document.querySelector('#dlg .fxr');if(R){const m=R.querySelector(`[data-m="${k}"]`);if(m)return m;
  const e={p2guv:'🛡️',p2dev:'🏛️',p2halk:'👥'}[k];if(e){const f=[...R.querySelectorAll('.fxc')].find(x=>x.textContent.includes(e));if(f)return f}}
 return document.querySelector('#dlg .cbx')};
function kazan(el,k,a,z,sessiz){const d=z-a,b=el.querySelector('b'),u=el.querySelector('u i'),by=d>=10,N=sessiz?1:Math.max(3,Math.min(9,Math.round(d/2)));let v=0;
 const yaz=x=>{b.textContent=x;u.style.width=clamp(x,0,100)+'%'};
 const var1=()=>{if(!el.isConnected)return;v++;yaz(Math.round(a+d*v/N));el.classList.add('art');
  el.animate([{transform:'scale(1)'},{transform:`scale(${by?1.11:1.07})`},{transform:'scale(1)'}],{duration:170,easing:'ease-out'});if(!sessiz)hisSes('var',k,v-1);
  if(v<N)return;el.classList.toggle('lo',z<25);ucanSayi(el,d,by);
  el.animate([{boxShadow:'0 0 0 0 var(--c)'},{boxShadow:`0 0 0 ${by?9:5}px transparent`}],{duration:520,easing:'ease-out'});
  b.animate([{transform:'scale(1)'},{transform:`scale(${by?1.6:1.35})`},{transform:'scale(1)'}],{duration:380,easing:'cubic-bezier(.2,.9,.3,1.3)'});
  if(!sessiz){hisSes('tam',k);if(by)sacil(el,k,d)}};
 if(sessiz){var1();return}
 const q=kaynak(k),A0=q?orta(q):orta(el);if(q)q.animate([{transform:'scale(1)'},{transform:'scale(1.35)'},{transform:'scale(1)'}],{duration:260});
 for(let i=0;i<N;i++){const c=orta(el.querySelector('.si')),yon=i%2?1:-1,mx=clamp((A0.x+c.x)/2+yon*(26+Math.random()*44),16,innerWidth-16),my=(A0.y+c.y)/2+(Math.random()-.5)*36,sx=A0.x+(Math.random()-.5)*22,sy=A0.y+(Math.random()-.5)*12;
  parca(simgeH(k,17),[{transform:`translate(${A0.x}px,${A0.y}px) translate(-50%,-50%) scale(.3)`,opacity:0},{transform:`translate(${sx}px,${sy-14}px) translate(-50%,-50%) scale(1.25)`,opacity:1,offset:.2},{transform:`translate(${mx}px,${my}px) translate(-50%,-50%) scale(1.1) rotate(${yon*25}deg)`,opacity:1,offset:.58},{transform:`translate(${c.x}px,${c.y}px) translate(-50%,-50%) scale(.75)`,opacity:1}],{duration:430,delay:i*55,easing:'cubic-bezier(.45,.05,.7,.95)'},var1)}}
function kaybet(el,k,a,z,sessiz){const d=z-a,b=el.querySelector('b'),u=el.querySelector('u i'),by=d<=-10,g=document.createElement('s');
 g.style.width=clamp(a,0,100)+'%';u.before(g);u.style.transition='none';u.style.width=clamp(z,0,100)+'%';b.textContent=z;el.classList.add('aza');el.classList.toggle('lo',z<25);
 setTimeout(()=>{g.style.width=clamp(z,0,100)+'%'},380);ucanSayi(el,d,by);
 const m=by?6:Math.min(4,1.5+Math.abs(d)/3);el.animate([0,-1,.9,-.7,.5,-.25,0].map(x=>({transform:`translateX(${x*m}px)`})),{duration:by?420:300});
 b.animate([{transform:`scale(${by?1.8:1.4})`},{transform:'scale(1)'}],{duration:340,easing:'ease-out'});
 if(sessiz)return;hisSes('vur',k,0,by);sacil(el,k,d);titret(by?[45,30,60]:25);
 if(by){const x=document.querySelector('#dlg .db');if(x)x.animate([0,-7,6,-5,3,-1,0].map((v,i)=>({transform:`translate(${v}px,${i%2?2:0}px)`})),{duration:380})}
 if(a>=25&&z<25)setTimeout(()=>{if(!el.isConnected)return;hisSes('dus',k);el.animate([{boxShadow:'0 0 0 0 var(--neg)'},{boxShadow:'0 0 0 4px var(--neg)'},{boxShadow:'0 0 0 0 var(--neg)'}],{duration:420,iterations:3})},520)}
/* çubuklar sırayla oynar; zarlı seçimde zar durunca başlar */
G.seritOyna=function(d){const now=srtDeger(),az=azHis(),sessiz=!!d.duygu;let t=d.zar?540:420;
 document.querySelectorAll('#dlg .sr').forEach(el=>{const k=el.dataset.k,a=d.m0[k],z=now[k];if(a==null||a===z||el.dataset.ok)return;el.dataset.ok=1;
  if(az){el.querySelector('b').textContent=z;el.querySelector('u i').style.width=clamp(z,0,100)+'%';el.classList.add(z>a?'art':'aza');el.classList.toggle('lo',z<25);return}
  setTimeout(()=>{if(el.isConnected)(z>a?kazan:kaybet)(el,k,a,z,sessiz)},t);t+=z>a?430+55*Math.min(9,Math.max(3,Math.round((z-a)/2))):480})};
{const _sd=stepDlg;G.stepDlg=stepDlg=function(){_sd();if(DQ)seritKur(DQ)}}
/* stil: taslağın renkleri, yazı tipleri, kutuları ve yerleşimi */
const st=document.createElement('style');st.id='taslak';st.textContent=TKCSS;document.head.appendChild(st);
/* sonradan eklenen stiller taslağı ezmesin */
new MutationObserver(()=>{const l=document.head.lastElementChild;if(l!==st&&!(l&&l.id==='arayuz16'))document.head.appendChild(st)}).observe(document.head,{childList:true});
if(S)render();
}

}
