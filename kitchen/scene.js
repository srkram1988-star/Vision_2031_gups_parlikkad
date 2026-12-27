// The modern school kitchen, and three machines that can be turned round and opened.
{
const ST=0xd3dade,DK=0x2a3034,WH=0xf6f8f8,TOM=0xc0341d,LEM=0xffd93b;
const SK=0x8a5a3c;
// ---------- shared machines, drawn around the current origin
const kettle=(k,g,lid,s=1)=>{const{cyl,box,sph}=k;for(const a of[.7,2.3,3.85,5.4])cyl(g,Math.cos(a)*.27*s,0,Math.sin(a)*.27*s,.025*s,.025*s,.42*s,0x9aa5ab,8,6);
  cyl(g,0,.3*s,0,.2*s,.39*s,.16*s,ST,28,6);cyl(g,0,.46*s,0,.39*s,.39*s,.42*s,ST,28,6);cyl(g,0,.86*s,0,.415*s,.415*s,.035*s,0xe6ebee,28,6);cyl(g,0,.62*s,0,.397*s,.397*s,.02*s,0xaab4b9,28,6);
  box(g,0,.36*s,.43*s,.09*s,.07*s,.14*s,0xaab4b9,6);cyl(g,0,.31*s,.49*s,.022*s,.022*s,.09*s,0x9aa5ab,8,6);box(g,.3*s,.56*s,.3*s,.13*s,.17*s,.08*s,DK);cyl(g,.3*s,.66*s,.345*s,.001,.001,.001,0,3);box(g,.3*s,.66*s,.343*s,.05*s,.04*s,.006*s,LEM,5);box(g,.3*s,.6*s,.343*s,.05*s,.03*s,.006*s,0x3aa845,5);
  if(lid)dome(k,lid,0,.895*s,0,s)};
const dome=(k,g,x,y,z,s)=>{const{cyl,sph}=k;cyl(g,x,y,z,.4*s,.36*s,.05*s,0xe6ebee,28,6);cyl(g,x,y+.05*s,z,.36*s,.24*s,.07*s,ST,28,6);cyl(g,x,y+.12*s,z,.24*s,.06*s,.035*s,ST,28,6);cyl(g,x,y+.15*s,z,.02*s,.02*s,.05*s,DK,8);cyl(g,x,y+.2*s,z,.06*s,.06*s,.025*s,DK,14)};
const roPlant=(k,g)=>{const{cyl,box}=k;box(g,0,0,0,1.2,.08,.62,0x53616a);for(const x of[-.55,.55])for(const z of[-.26,.26])box(g,x,.08,z,.05,1.55,.05,0x53616a);box(g,0,1.6,0,1.2,.05,.62,0x53616a);box(g,0,.9,-.27,1.1,.05,.03,0x53616a);
  for(const x of[-.4,-.18,.04]){cyl(g,x,.42,.12,.085,.085,.95,WH,18);cyl(g,x,1.37,.12,.095,.095,.06,0x2f7fd0,18);cyl(g,x,.36,.12,.095,.095,.06,0x2f7fd0,18);box(g,x,1.44,.12,.03,.09,.03,0x2f7fd0)}box(g,-.18,1.5,.12,.5,.035,.035,0x2f7fd0);
  for(const x of[-.36,-.14]){cyl(g,x,.5,-.14,.07,.07,.42,0x4aa3e8,14);cyl(g,x,.92,-.14,.08,.08,.07,DK,14)}box(g,.36,.85,.2,.32,.6,.2,WH);box(g,.36,1.2,.305,.22,.14,.008,0x103a2a);box(g,.36,1.24,.312,.15,.05,.004,0x6ff0b0,5);for(const[i,c]of[[0,0x3aa845],[1,0xffd93b],[2,0xd8262c]])cyl(g,.28+i*.08,1.05,.31,.018,.018,.012,c,10,5);
  cyl(g,.2,.08,-.05,.11,.11,.26,0x2f7fd0,16);cyl(g,.2,.34,-.05,.07,.07,.1,DK,14);box(g,.45,.08,-.05,.22,.2,.22,0x53616a)};
const veg=(k,g,x,y,z,c,n=6,r=.045)=>{for(let i=0;i<n;i++)k.sph(g,x+((i*37)%11-5)*.018,y+r*.8+(i>3?r:0),z+((i*53)%9-4)*.018,r,c)};
window.KitchenRoom=(host,opt)=>Room3D(host,Object.assign({bounds:[0,8,0,6],reach:6.1,far:17,sun:[-.4,1,.5],
parts:['steel','steam','gas','hood','freezer','dry','ro','sink','grease','tile','leak','fire','serve'],
views:{all:[-.52,.6,12.6,4,.55,3.35],cook:[-.12,.36,5.6,3.9,1.15,.7],store:[-1.15,.42,5.8,7.1,.95,3.0],wash:[1.1,.45,5.4,.8,.8,2.6],serve:[-.3,.42,5.4,4,.9,5.6],top:[0,1.5,13,4,0,3.5]},
zones:{cook:[1.6,6.9,-1,1.75],store:[6.3,9,-1,6.1],wash:[-1,1.7,-1,6.1],serve:[1.6,6.5,4.95,8]},
build(k){const{at,quad,box,cyl,sph,pic,is,hex}=k,H=2.9;at(0,0);
 // floor, veranda, plinths
 is('');box('base',4,-.14,3,8.28,.13,6.28,0x8f989c);box('base',4,-.2,6.95,8.28,.14,1.65,0xa9b2b6);quad('base',[.0,-.055,7.75],[8,-.055,7.75],[8,-.055,6.12],[0,-.055,6.12],[0,1,0],hex(0xd9c3ac),undefined,3);
 is('tile');quad('base',[0,.002,6],[8,.002,6],[8,.002,0],[0,.002,0],[0,1,0],hex(0xc9d2d3),undefined,3);is('');for(const[x,z,w,d]of[[-.07,3,.14,6.28],[8.07,3,.14,6.28],[4,-.07,8.28,.14]])box('base',x,0,z,w,.1,d,0x7a868b);box('base',1,0,6.07,2,.1,.14,0x7a868b);box('base',7.15,0,6.07,1.7,.1,.14,0x7a868b);
 // walls: tiled below, painted above
 const wall=(g,x,z,w,d,y0,y1)=>{const m=1.65;is('');if(y0<m)box(g,x,y0,z,w,Math.min(m,y1)-y0,d,0xf3f6f6,7);if(y1>m)box(g,x,Math.max(m,y0),z,w,y1-Math.max(m,y0),d,0xf8f4ec)};
 wall('N',4,-.07,8.28,.14,.1,H);wall('E',8.07,3,.14,6,.1,H);wall('W',-.07,3,.14,6,.1,1.2);wall('W',-.07,3,.14,6,2.25,H);for(const[z,d]of[[.45,.9],[3.1,.3],[5.5,1]])wall('W',-.07,z,.14,d,1.2,2.25);
 for(const z of[1.925,4.125]){box('W',-.07,1.2,z,.03,1.05,2.05,0xbfe9d8,5);for(const q of[-1,-.34,.34,1])box('W',-.05,1.2,z+q,.07,1.05,.05,0xffffff);box('W',-.02,1.17,z,.16,.04,2.15,0xffffff)}
 for(const[x,w]of[[1,2],[7.15,1.7]])wall('S',x,6.07,w,.14,.1,H);wall('S',4.15,6.07,4.3,.14,2.2,H);box('S',4.15,2.14,6.07,4.3,.07,.2,TOM);
 for(let i=0;i<9;i++)box('N',4+(i-4)*.9,1.63,.005,.88,.05,.02,i&1?LEM:TOM);
 pic('N',.95,1.85,.012,1.5,.8,[2,2,510,274],2);pic('N',7.35,2.0,.012,1.1,.59,[514,2,1022,274],2);
 at(8,3.1,-90);pic('E',1.55,1.95,.012,1.5,.8,[2,280,510,552],2);
 // hood and chimney above the cooking line
 at(0,0);is('hood');const a=1.75,b=6.55,s=hex(ST),q=(...v)=>quad('N',...v);q([a,1.98,1.2],[b,1.98,1.2],[b,2.12,1.2],[a,2.12,1.2],[0,0,1],s,undefined,6);q([a,2.12,1.2],[b,2.12,1.2],[b-.35,2.62,.62],[a+.35,2.62,.62],[0,.757,.653],s,undefined,6);q([a+.35,2.62,.62],[b-.35,2.62,.62],[b-.35,2.62,.02],[a+.35,2.62,.02],[0,1,0],s,undefined,6);
 for(const[x,n,o]of[[a,-1,.35],[b,1,-.35]]){q([x,1.98,.02],[x,1.98,1.2],[x,2.12,1.2],[x,2.12,.02],[n,0,0],s,undefined,6);q([x,2.12,.02],[x,2.12,1.2],[x+o,2.62,.62],[x+o,2.62,.02],[n*.82,.57,0],s,undefined,6)}q([a,1.985,.02],[b,1.985,.02],[b,1.985,1.2],[a,1.985,1.2],[0,-1,0],hex(0x6c777c));for(let i=0;i<6;i++)box('N',2.25+i*.76,1.975,.62,.66,.012,.8,0xaab4b9,6);
 cyl('N',4.15,2.6,.33,.21,.21,.9,ST,20,6);cyl('N',4.15,3.5,.33,.32,.05,.16,0xaab4b9,20,6);for(const x of[2.7,5.6])box('N',x,1.968,.62,.5,.01,.1,0xfff3c8,5);
 // steam cookers and gas range
 for(let i=0;i<4;i++){at(2.25+i*.93,.62);is('steam');kettle(k,'base',i==1?null:'base')}at(0,0);box('base',3.65,1.32,.09,3.6,.05,.05,0xaab4b9,6);for(let i=0;i<4;i++)box('base',2.25+i*.93,.9,.1,.035,.44,.035,0xaab4b9,6);at(3.18,.62);cyl('base',0,.8,0,.38,.38,.012,0xf7efd9,26);
 at(6.12,.56);is('gas');box('base',0,.12,0,.86,.72,.8,ST,6);box('base',0,.84,0,.88,.04,.82,DK);for(const x of[-.21,.21])for(const z of[-.19,.19]){cyl('base',x,.88,z,.13,.13,.02,0x4b555a,16);cyl('base',x,.9,z,.05,.05,.015,0x1a1e20,12)}box('base',0,.68,.405,.8,.12,.012,0x3a4348);for(let i=0;i<4;i++)cyl('base',-.27+i*.18,.72,.42,.028,.028,.02,LEM,12);box('base',0,.2,.405,.7,.42,.012,0x20272a);box('base',0,.6,.43,.6,.025,.03,0xe6ebee,6);cyl('base',-.21,.92,.19,.17,.19,.2,ST,20,6);cyl('base',-.21,1.115,.19,.175,.175,.006,0xd98a2b,18);
 // gas leak detector, low on the wall because cooking gas sinks
 at(0,0);is('leak');box('N',6.95,.42,.04,.24,.3,.07,WH);cyl('N',6.95,.55,.075,.001,.001,.001,0,3);box('N',6.95,.6,.078,.13,.05,.005,0x103a2a);box('N',6.9,.5,.078,.03,.03,.006,0x3aa845,5);box('N',7.0,.5,.078,.03,.03,.006,0xd8262c,5);
 // water purifier and tank
 at(.42,.72,90);is('ro');roPlant(k,'base');at(1.22,.48);cyl('base',0,.12,0,.29,.29,1.15,ST,24,6);cyl('base',0,1.27,0,.29,.1,.12,0xe6ebee,24,6);for(const r of[.45,.85])cyl('base',0,r,0,.296,.296,.025,0xaab4b9,24,6);for(const x of[-.18,.18])box('base',x,0,0,.05,.14,.3,0x7a868b);
 // three-bowl sink along the west wall
 at(.4,3.35,90);is('sink');box('base',0,.82,0,3,.06,.74,ST,6);box('base',0,.88,-.36,3,.16,.03,ST,6);for(const x of[-1.44,-.48,.48,1.44])for(const z of[-.3,.3])cyl('base',x,0,z,.025,.025,.82,0x9aa5ab,8,6);box('base',0,.22,0,2.9,.03,.62,0xbcc6cb,6);for(const x of[-.95,0,.95]){box('base',x,.5,.02,.78,.32,.52,0xbcc6cb,6);box('base',x,.878,.02,.74,.008,.5,0x55636a);box('base',x,.884,.02,.68,.004,.44,0x7fb9cf);cyl('base',x,.9,-.27,.018,.018,.32,0xe6ebee,8,6);box('base',x,1.2,-.14,.03,.03,.28,0xe6ebee,6);cyl('base',x,1.13,-.01,.014,.014,.08,0xe6ebee,8,6)}veg(k,'base',-.95,.87,.05,0x3f9b3a,8,.05);veg(k,'base',0,.87,.05,0xd8432b,8,.05);for(const x of[-1.1,-.7,.9])cyl('base',x,.25,0,.14,.17,.14,ST,16,6);
 // drain and grease trap
 at(0,0);is('grease');box('base',1.02,.002,3.35,.18,.008,2.9,0x4b555a);for(let i=0;i<24;i++)box('base',1.02,.009,1.95+i*.122,.15,.006,.03,0xb8c2c7,6);box('base',1.32,.002,5.2,.74,.02,.62,0xaab4b9,6);box('base',1.32,.02,5.2,.62,.012,.5,0xd3dade,6);for(const x of[1.12,1.52])box('base',x,.03,5.2,.1,.012,.03,DK);
 // steel work tables
 const table=(x,z,w)=>{at(x,z);is('steel');box('base',0,.84,0,w,.05,.86,ST,6);box('base',0,.24,0,w-.1,.03,.74,0xbcc6cb,6);for(const p of[-1,1])for(const r of[-.36,.36])cyl('base',p*(w/2-.07),0,r,.028,.028,.84,0x9aa5ab,8,6)};
 table(4.05,2.45,2.9);is('');box('base',-.85,.89,.1,.5,.025,.34,0xe8c48a);veg(k,'base',-.9,.91,.1,0xe8862c,6,.038);box('base',-.72,.92,.2,.2,.012,.03,0xe6ebee,6);box('base',-.05,.89,.12,.5,.025,.34,0xe8c48a);veg(k,'base',-.05,.91,.1,0x3f9b3a,7,.045);for(const[x,c]of[[.6,0xd8432b],[1.02,0x7a3f8c]]){cyl('base',x,.89,-.1,.13,.18,.1,ST,18,6);veg(k,'base',x,.95,-.1,c,8,.045)}for(const x of[-1,-.5,.1,.8])cyl('base',x,.27,0,.17,.2,.2,ST,18,6);
 table(4.05,3.85,2.9);is('');for(let i=0;i<3;i++)cyl('base',-1.05+i*.05,.89+i*.035,0,.2,.2,.03,ST,20,6);for(let i=0;i<4;i++){box('base',-.35+i*.42,.89,.05,.36,.1,.5,ST,6);box('base',-.35+i*.42,.985,.05,.31,.012,.44,[0xf7efd9,0xe3a22c,0x8fbf4d,0xd9582b][i])}for(const x of[-.9,0,.9])box('base',x,.27,0,.6,.22,.5,[TOM,0x3f8f4a,0x2f6fb5][(x+.9)/.9|0]);
 // deep freezers
 for(const z of[.55,1.55]){at(7.58,z,-90);is('freezer');box('base',0,.1,0,.94,1.95,.78,ST,6);box('base',0,0,0,.86,.1,.7,DK);for(const x of[-.235,.235]){box('base',x,.16,.4,.45,1.6,.03,0xe6ebee,6);box('base',x+(x<0?.17:-.17),.75,.43,.03,.5,.035,DK)}box('base',0,1.82,.395,.9,.18,.02,0x3a4348);box('base',0,1.87,.408,.2,.08,.006,0x8fe3ff,5)}
 at(7.55,2.5,-90);box('base',0,.06,0,.86,.78,.8,WH);box('base',0,.84,0,.9,.06,.84,0xdfe7ea);box('base',0,.82,.43,.3,.03,.04,DK);
 // dry storage behind a low divider
 at(0,0);is('dry');box('base',7.15,0,3.08,1.7,1.05,.08,0xf3f6f6,7);box('base',7.15,1.05,3.08,1.74,.03,.12,0xaab4b9,6);for(const z of[3.75,4.95]){at(7.68,z,-90);for(const x of[-.55,.55])for(const r of[-.24,.24])box('base',x,0,r,.035,1.95,.035,0x9aa5ab,6);for(let l=0;l<4;l++){const y=.18+l*.55;box('base',0,y,0,1.14,.03,.52,0xbcc6cb,6);if(l==0)for(const x of[-.32,.02,.34]){cyl('base',x,y+.03,0,.15,.17,.3,0xe2cfa2,14);cyl('base',x,y+.33,0,.17,.06,.1,0xe2cfa2,14)}else if(l==3)for(const x of[-.3,.25])box('base',x,y+.03,0,.4,.22,.36,x<0?0xc99a5a:0xb98549);else for(let i=0;i<5;i++){const c=[0xd8932b,0xf0e0b0,0x9c4a2a,0x6f8f3a,0xe8c04a][(i+l*2+(z>4?1:0))%5];cyl('base',-.42+i*.21,y+.03,.02,.085,.085,.24,c,14);cyl('base',-.42+i*.21,y+.27,.02,.088,.088,.05,l&1?TOM:0x2f6fb5,14)}}}
 // fire extinguisher
 at(8,3.1,-90);is('fire');cyl('E',2.72,.72,.1,.078,.078,.42,0xd8262c,16);sph('E',2.72,1.14,.1,.078,0xd8262c,.7);box('E',2.72,1.18,.1,.05,.07,.05,DK);box('E',2.79,.95,.17,.02,.26,.02,DK);pic('E',2.55,1.32,.012,.62,.33,[514,280,1022,552],2);
 // serving counter facing the veranda
 at(4.15,5.62);is('serve');box('base',0,.05,0,4,.8,.62,WH);box('base',0,.05,.315,4,.8,.015,TOM);box('base',0,.38,.325,4,.12,.01,LEM);box('base',0,.85,0,4.1,.04,.76,ST,6);box('base',0,.72,.5,4,.03,.24,ST,6);for(let i=0;i<6;i++){const x=-1.62+i*.55;box('base',x,.885,-.04,.48,.02,.44,0xaab4b9,6);box('base',x,.9,-.04,.42,.012,.38,[0xf7efd9,0xf7efd9,0xe3a22c,0x8fbf4d,0xd9582b,0xf1d9a0][i])}for(const x of[-1.95,-.6,.75,1.95])box('base',x,.89,.2,.025,.42,.025,0x9aa5ab,6);box('base',0,1.3,.12,3.95,.02,.26,0xe3f3f6,5);for(let i=0;i<6;i++)cyl('base',1.75,.89+i*.022,0,.15,.16,.018,ST,20,6);
 // people
 is('');const cook=(x,z,deg,c=TOM)=>{at(x,z,deg);for(const p of[-.085,.085])cyl('base',p,0,0,.065,.075,.72,0x3a4348,10);cyl('base',0,.7,0,.17,.14,.5,WH,16);box('base',0,.55,.125,.27,.55,.05,c);for(const p of[-.2,.2])box('base',p,.98,.17,.075,.075,.34,SK);cyl('base',0,1.19,0,.05,.05,.07,SK,10);sph('base',0,1.36,0,.12,SK,1.08);cyl('base',0,1.4,-.005,.125,.13,.07,WH,16);sph('base',0,1.49,-.005,.15,WH,.6)};
 cook(3.2,1.45,180);cook(3.55,3.12,180);cook(4.6,3.12,180,0x3f8f4a);cook(1.32,3.2,-90);cook(3.4,4.95,0);cook(4.8,4.95,0,0x3f8f4a);
 const kid=(x,z,deg,g)=>{at(x,z,deg);const y=-.06;for(const p of[-.07,.07])cyl('base',p,y,0,.05,.06,.5,g?SK:0x24386b,10);if(g)cyl('base',0,y+.36,0,.19,.13,.28,0x24386b,16);cyl('base',0,y+.56,0,.135,.11,.36,WH,14);for(const p of[-.16,.16])box('base',p,y+.76,.13,.06,.06,.26,SK);cyl('base',0,y+.92,0,.04,.04,.06,SK,8);sph('base',0,y+1.05,0,.108,SK,1.08);sph('base',0,y+1.07,-.018,.115,0x17120f,1.08,.05);if(g)box('base',0,y+.82,-.125,.05,.22,.04,0x17120f);cyl('base',0,y+.775,.27,.13,.14,.018,ST,18,6)};
 kid(2.7,6.6,180,1);kid(3.6,6.6,180);kid(4.5,6.62,180,1);kid(5.5,6.75,-90);kid(6.15,6.75,-90,1);kid(6.8,6.75,-90);
 // moving parts
 at(0,0);is('steam');dome(k,'lid',0,0,0,1);is('gas');cyl('flame',0,0,0,.075,.04,.05,0x3aa0ff,12,5);
},
draw({t,st,vis,I,calm}){const o=[['base',I,1]];for(const g of'NSWE')if(vis[g])o.push([g,I]);const l=st.on*(calm?.12:.12+.02*Math.sin(t*9)),M=(x,y,z,s=1,r=0)=>new Float32Array([Math.cos(r),Math.sin(r),0,0,-Math.sin(r)*s,Math.cos(r)*s,0,0,0,0,1,0,x,y,z,1]);o.push(['lid',M(3.18+.44*st.on,.895+l*1.2,.62,1,-.5*st.on)]);if(st.on>.1)for(const[x,z]of[[-.21,.19],[.21,-.19],[.21,.19]])o.push(['flame',M(6.12+x,.91,.56+z,st.on*(calm?1:1+.2*Math.sin(t*19+x*9)))]);return o},
steam:[[2.25,1.05,.62,1.0,.12],[3.18,.86,.62,1.2,.12],[4.11,1.05,.62,1.0,.12],[5.04,1.05,.62,1.0,.12],[5.91,1.1,.75,.9,.12]],
paint(x){const F='"Anek Malayalam","Noto Sans Malayalam","Nirmala UI",sans-serif',T=(s,X,Y,z,c,W=460)=>{x.font=`800 ${z}px ${F}`;x.textAlign='center';x.textBaseline='middle';x.fillStyle=c;x.fillText(s,X,Y,W)};x.fillStyle='#c0341d';x.fillRect(0,0,512,276);T('മോഡേൺ',256,92,96,'#fff');T('ഹൈടെക് കിച്ചൺ',256,192,70,'#ffd93b');
 x.fillStyle='#1f6b3a';x.fillRect(512,0,512,276);T('ശുചിത്വം',768,96,92,'#fff');T('ആരോഗ്യത്തിന്റെ താക്കോൽ',768,190,48,'#d9f7a6');x.fillStyle='#fff';x.fillRect(0,276,512,280);T('ഇന്നത്തെ മെനു',256,322,56,'#c0341d');x.save();x.fillStyle='#d8262c';x.fillRect(512,276,512,280);x.fillStyle='#ffd93b';x.beginPath();x.moveTo(610,510);x.bezierCurveTo(530,450,600,400,600,320);x.bezierCurveTo(650,350,660,390,655,410);x.bezierCurveTo(675,400,672,385,672,375);x.bezierCurveTo(720,430,700,490,610,510);x.fill();T('അഗ്നി',850,375,86,'#fff',300);T('സുരക്ഷ',850,470,86,'#fff',300);x.restore();[['ചോറ്','#e8c04a'],['സാമ്പാർ','#d9582b'],['തോരൻ','#4f9b3a'],['മോര്','#4a9bd0']].forEach(([s,c],i)=>{const X=135+(i&1)*245,Y=402+(i>>1)*84;x.fillStyle=c;x.beginPath();x.arc(X-88,Y-4,17,0,7);x.fill();x.font=`700 46px ${F}`;x.textAlign='left';x.fillStyle='#2a1512';x.fillText(s,X-58,Y,170)})}
},opt));
// ---------- machines on a turntable

window.KitchenMachine=(host,opt)=>Room3D(host,Object.assign({bounds:[-1.2,1.2,-1.2,1.2],reach:2.3,near:1.8,far:6,fit:.35,spin:true,first:'cooker',sun:[-.45,1,.8],bg:[.93,.945,.95],
views:{all:[.5,.3,5,0,.92,0]},
build(k){const{at,box,cyl,sph,quad,hex}=k;at(0,0);cyl('disc',0,-.1,0,1.3,1.25,.1,0xe3e8ea,56);cyl('disc',0,-.004,0,1.12,1.12,.006,0xffffff,56);
 kettle(k,'cooker',null,1.5);cyl('cooker',0,1.12,0,.575,.575,.012,0xf7efd9,30);for(let i=0;i<34;i++){const a=i*2.4,r=.52*Math.sqrt(i/34);cyl('cooker',Math.cos(a)*r,1.13,Math.sin(a)*r,.02,.012,.016,0xfffaf0,6)}dome(k,'lid',0,0,.6,1.5);
 G2(k);
 at(0,0);roPlant(k,'ro');cyl('water',0,0,0,.014,.02,.3,0x7fd0f5,10,5);cyl('glass',0,0,0,.05,.065,.17,0xd9f3fc,16,5);
},
draw({t,st,I,calm}){const e=st.open,X=(y,z,a)=>new Float32Array([1,0,0,0,0,Math.cos(a),Math.sin(a),0,0,-Math.sin(a),Math.cos(a),0,0,y,z,1]),Y=(x,z,a)=>new Float32Array([Math.cos(a),0,-Math.sin(a),0,0,1,0,0,Math.sin(a),0,Math.cos(a),0,x,0,z,1]),P=(x,y,z,s=1)=>new Float32Array([1,0,0,0,0,s,0,0,0,0,1,0,x,y,z,1]),o=[['disc',I,0]];
 if(st.obj=='cooker')o.push(['cooker',I,1],['lid',X(1.342,-.6,-1.3*e),1]);else if(st.obj=='freezer')o.push(['cabinet',I,1],['doorL',Y(-.67,.42,-1.9*e),1],['doorR',Y(.67,.42,1.9*e),1]);else{o.push(['ro',I,1],['glass',P(.62,.06,.38),1]);if(e>.05)o.push(['water',P(.62,.1,.38,2.2*e)])}return o},
steam:[[0,1.2,0,1.1,0],[.15,1.2,.1,1.0,0],[-.15,1.2,-.05,1.15,0]],steamIf:s=>s.obj=='cooker'&&s.open>.05,steamAmt:s=>s.open*1.5},opt));
function G2(k){const{at,box,cyl,sph}=k;at(0,0);const g='cabinet';box(g,0,0,0,1.24,.12,.74,DK);box(g,0,.12,-.38,1.36,1.72,.05,ST,6);for(const x of[-.66,.66])box(g,x,.12,0,.05,1.72,.8,ST,6);box(g,0,.12,0,1.3,.04,.78,ST,6);box(g,0,1.8,0,1.36,.24,.82,ST,6);box(g,0,1.86,.415,.34,.11,.006,0x12303c);box(g,0,1.89,.42,.2,.05,.004,0x8fe3ff,5);box(g,0,.16,-.345,1.27,1.64,.01,0xf2f9fc);
 for(let l=0;l<4;l++){const y=.2+l*.4;box(g,0,y,0,1.27,.02,.66,0xbcc6cb,6);for(let i=0;i<4;i++){const x=-.46+i*.31;if(l==3)cyl(g,x,y+.02,0,.1,.1,.24,[0xffffff,0x9fd6ee][i&1],16);else{box(g,x,y+.02,.02,.27,.16,.46,[0x2f8fd0,0xe8862c,0x3f9b3a,TOM][(i+l)%4]);veg(k,g,x,y+.13,.03,[0x5fb84a,0xd8432b,0xe8862c,0x7a3f8c][(i*3+l)%4],7,.045)}}}
 for(const[n,s]of[['doorL',1],['doorR',-1]]){box(n,s*.325,.16,.02,.64,1.62,.05,0xe6ebee,6);box(n,s*.325,.2,-.012,.56,1.54,.02,0xf6fafb);box(n,s*.58,.75,.075,.035,.55,.05,DK)}}

}
