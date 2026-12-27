// The 5s football turf as a small 3D model, drawn at quarter scale (20 x 30 m pitch).
window.TurfGround=(host,opt)=>{
const WH=0xffffff,PALM=0x4f8f3a,SK=0x8a5a3c,X0=.75,X1=8.25,Z0=.5,Z1=5.5,CX=4.5,CZ=3;
const kid=(k,g,shirt,sit)=>{const{box,cyl,sph}=k;if(sit){box(g,0,.02,.09,.13,.05,.2,0x24365e);cyl(g,0,.05,0,.06,.065,.17,shirt,10);sph(g,0,.29,0,.062,SK);sph(g,0,.302,-.008,.066,0x1c1512,1,.05);return}
 cyl(g,0,.006,0,.11,.11,.002,0x2c7030,16);for(const s of[-1,1]){box(g,s*.04,.01,s*.045,.045,.2,.05,SK);box(g,s*.04,.008,s*.045+.02,.05,.03,.09,0x1a1e20)}box(g,0,.18,0,.14,.09,.1,0x24365e);cyl(g,0,.26,0,.068,.08,.19,shirt,12);for(const s of[-1,1])box(g,s*.1,.29,s*-.03,.035,.15,.04,SK);sph(g,0,.525,0,.068,SK);sph(g,0,.538,-.008,.072,0x1c1512,1,.05)};
return Room3D(host,Object.assign({bounds:[0,9,-1.3,6],reach:7.2,far:20,fit:.62,sun:[-.5,1,.45],views:{all:[-.5,.52,14.2,4.5,.35,2.55]},
build(k){const{at,quad,box,cyl,sph,pic,hex}=k,B='base';at(0,0);
 box(B,CX,-.42,2.35,9.2,.3,7.5,0x9c4f31);box(B,CX,-.12,2.35,9.2,.12,7.5,0xd8d2c4);
 box(B,CX,0,CZ,8.1,.004,5.6,0x2f7f36);for(let i=0;i<10;i++)box(B,X0+.375+i*.75,.004,CZ,.75,.003,5,i&1?0x47a544:0x3b943b);
 const L=(x,z,w,d)=>box(B,x,.007,z,w,.003,d,WH),t=.035;L(CX,Z0,7.5,t);L(CX,Z1,7.5,t);L(X0,CZ,t,5);L(X1,CZ,t,5);L(CX,CZ,t,5);cyl(B,CX,.007,CZ,.05,.05,.003,WH,14);
 const arc=(x,z,r,a,b)=>{const n=26;for(let i=0;i<n;i++){const p=a+(b-a)*i/n,q=a+(b-a)*(i+1)/n,v=(R,T)=>[x+R*Math.cos(T),.0105,z+R*Math.sin(T)];quad(B,v(r-t/2,p),v(r-t/2,q),v(r+t/2,q),v(r+t/2,p),[0,1,0],hex(WH))}};
 arc(CX,CZ,.75,0,6.2832);arc(X0,CZ,1.25,-1.5708,1.5708);arc(X1,CZ,1.25,1.5708,4.7124);
 for(const[x,s]of[[X0,-1],[X1,1]]){for(const z of[-.45,.45]){cyl(B,x,0,CZ+z,.026,.026,.56,WH,10);box(B,x+s*.28,0,CZ+z,.012,.34,.012,WH);box(B,x+s*.14,.02,CZ+z,.28,.012,.012,WH)}box(B,x,.54,CZ,.05,.05,.95,WH);
  for(let i=0;i<=9;i++){const z=CZ-.45+i*.1;quad(B,[x,.55,z-.004],[x,.55,z+.004],[x+s*.29,.02,z+.004],[x+s*.29,.02,z-.004],[s,.5,0],[.94,.96,.97])}for(let i=1;i<6;i++)box(B,x+s*(.29-i*.05),i*.09,CZ,.007,.007,.9,0xf2f5f6)}
 // fence and floodlights
 const F=0x2b4a63,fx=[.35,8.65],fz=[.12,5.88];for(let i=0;i<=9;i++)for(const z of fz)cyl(B,.35+i*8.3/9,0,z,.018,.018,.95,F,6);for(let i=1;i<6;i++)for(const x of fx)cyl(B,x,0,.12+i*.96,.018,.018,.95,F,6);
 for(let i=0;i<8;i++){const y=.05+i*.127,h=i==7?.022:.006,c=i==7?F:0x7f97a8;for(const z of fz)box(B,CX,y,z,8.3,h,h,c);for(const x of fx)box(B,x,y,CZ,h,h,5.76,c)}
 for(const[x,z]of[[.12,-.05],[8.88,-.05],[.12,6],[8.88,6]]){cyl(B,x,0,z,.07,.07,.06,0x8f989c,12);cyl(B,x,0,z,.035,.022,2.7,0xe6ebee,10);const d=z>3?180:0;at(x,z,d+(x<4?35:-35)*(d?-1:1));box(B,0,2.62,.03,.6,.3,.05,0x2a3034);for(let i=0;i<6;i++)box(B,-.2+(i%3)*.2,2.66+(i/3|0)*.125,.058,.15,.09,.012,0xfffbe0,5);at(0,0)}
 // gallery with children, and the name board behind it
 for(let i=0;i<3;i++)box(B,CX,0,-.28-i*.27,5.2,.15+i*.15,.27,[0xe9e6dd,0xdfdbd0,0xd5d0c3][i]);box(B,CX,0,-.98,5.3,1.15,.08,0xf4f3ee);pic(B,CX,.56,-.935,3,.5,[0,0,1024,170],2);
 const T=[0xffffff,0x9fc8f0,0xffd93b,0xffffff];[[-2.2,0],[-1.6,1],[-1.25,0],[-.5,1],[.2,0],[.55,0],[1.1,1],[1.5,0],[2.1,1],[-2,2],[-.9,2],[.1,2],[.75,2],[1.9,2]].forEach(([x,r],i)=>{at(CX+x,-.26-r*.27);const u=(...a)=>k,y=.15+r*.15,up={...k,box:(g,X,Y,Z,...q)=>box(g,X,Y+y,Z,...q),cyl:(g,X,Y,Z,...q)=>cyl(g,X,Y+y,Z,...q),sph:(g,X,Y,Z,...q)=>sph(g,X,Y+y,Z,...q)};kid(up,B,T[i%4],1)});
 // coconut palms and shrubs
 const palm=(x,z,h,a)=>{at(x,z,a);for(let i=0;i<8;i++)cyl(B,.05*i*i*.07,h*i/8,0,.075-.004*i,.07-.004*i,h/8+.01,i&1?0x9a7c5c:0x8a6d4e,9);const X=.05*64*.07;for(let j=0;j<11;j++){const q=j*.571,c=Math.cos(q),s=Math.sin(q),P=[[0,h],[.42,h+.2],[.8,h+.08],[1.08,h-.26]];for(let i=0;i<3;i++){const w=[.05,.15,.12,.01],v=(n,e)=>[X+c*P[n][0]-s*w[n]*e,P[n][1]-(e?.03:0),s*P[n][0]+c*w[n]*e],col=hex(j%3?PALM:0x69a746);for(const e of[-1,1])quad(B,v(i,0),v(i,e),v(i+1,e),v(i+1,0),[c*.2-s*e*.35,.9,s*.2+c*e*.35],col)}}for(let i=0;i<4;i++)sph(B,X+.09*Math.cos(i*1.6),h-.06,.09*Math.sin(i*1.6),.065,0x7fae3a);at(0,0)};
 palm(.75,-.8,2.7,20);palm(8.2,-.85,3.0,170);for(const[x,z,r]of[[1.35,-.95,.2],[1.62,-.8,.15],[7.65,-.85,.19],[7.4,-1,.14]])sph(B,x,r*.6,z,r,0x4b8d3a);
 at(0,0);kid(k,'a',0xb4ec1e);kid(k,'b',0xffffff);kid(k,'g',0xf08a1c);sph('ball',0,.05,0,.05,WH);cyl('ball',0,.006,0,.055,.055,.002,0x2c7030,14)},
paint(x){x.fillStyle='#13264a';x.fillRect(0,0,1024,170);x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.font='800 104px "Anek Malayalam","Noto Sans Malayalam","Nirmala UI",sans-serif';x.fillText('വിഷൻ 2031',512,94)},
draw({t,I}){const M=(x,z,a)=>{const c=Math.cos(a),s=Math.sin(a);return new Float32Array([c,0,-s,0,0,1,0,0,s,0,c,0,x,0,z,1])},o=[['base',I,1]];
 // the ball is passed round these points; every player turns towards it
 const P=[[3.1,1.7],[4.9,2.5],[6.3,1.5],[6.9,3.7],[5.2,4.4],[3.4,4.0]],T=t*.42,i=Math.floor(T)%6,f=T%1,e=f*f*(3-2*f),q=P[(i+1)%6],bx=P[i][0]+(q[0]-P[i][0])*e,bz=P[i][1]+(q[1]-P[i][1])*e;
 const put=(g,x,z,s)=>{x+=.12*Math.sin(t*.9+s);z+=.12*Math.cos(t*.7+s*2);o.push([g,M(x,z,Math.atan2(bx-x,bz-z)),0])};P.forEach((p,j)=>put(j&1?'b':'a',p[0]-.16,p[1]-.1,j));put('b',4.3,3.4,8);put('a',5.8,3.0,9);put('g',1.05,3+(bz-3)*.2,1);put('g',7.95,3+(bz-3)*.2,4);o.push(['ball',M(bx,bz,0),0]);return o}},opt))};
