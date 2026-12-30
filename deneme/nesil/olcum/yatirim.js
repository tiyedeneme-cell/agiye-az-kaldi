/* yatırımı ne zaman almalı: hiç istemeden (yalnız kasa boşalınca), 2. nesilde n tane peşin. node yatirim.js [oyun] */
const {N,oz}=require('./bot.js');const {kos}=require('./arama.js');const P={xg:.45,xt:.24,xh:.75,xb:.5,yg:1.2,yt:.6,yb:1.5,Wa:12,Wd:26,fk:2,k:3,kt:4};
const T=[...Array(+process.argv[2]||400)].map((_,i)=>50001+i*7717),h0=N.hafta;
for(const n of [0,1,2,4]){N.hafta=s=>{if(s.f>=2)while(s.yat<n)N.yatirim(s);return h0(s)};oz('peşin '+n,T.map(t=>kos(P,t)))}
N.hafta=s=>{if(s.f>=2&&N.dolu(s)&&N.YER[s.yer+1]&&s.kasa<N.YER[s.yer+1].p&&s.kasa+N.yatT(s)>=N.YER[s.yer+1].p+N.giderT(s)*4)N.yatirim(s);return h0(s)};oz('taşınmak için',T.map(t=>kos(P,t)));

for(const n of [1,2]){N.hafta=s=>{if(s.f>=2&&s.yat<n&&s.tek&&s.w-s.mw>=3&&s.w-s.mw<=8&&N.gelir(s)>N.giderT(s)*2)N.yatirim(s);return h0(s)};oz('zirvede '+n,T.map(t=>kos(P,t)))}
