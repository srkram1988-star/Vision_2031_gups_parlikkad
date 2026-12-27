// Interactive 3D model of the 6 x 6 m Science & IT hub. Plain WebGL2, no libraries.
// Metres: x runs west to east, z north (TV wall) to south, y up.
window.Lab3D=function(host,{info,spots,onSelect,clear,onFrame,view}){
const cv=host.querySelector('canvas'),gl=cv.getContext('webgl2',{antialias:true,alpha:!!clear,powerPreference:'high-performance'});
if(!gl)return null;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// ---------- geometry
const G={};let T=[0,0,1,0],ID=0;
const buf=g=>G[g]||(G[g]=[]),at=(x,z,deg=0)=>{const a=deg*Math.PI/180;T=[x,z,Math.round(Math.cos(a)*1e6)/1e6,Math.round(Math.sin(a)*1e6)/1e6]};
const tp=(x,z)=>[T[0]+T[2]*x+T[3]*z,T[1]-T[3]*x+T[2]*z],hex=c=>[(c>>16&255)/255,(c>>8&255)/255,(c&255)/255];
const vtx=(b,p,n,c,u,m)=>{const q=tp(p[0],p[2]),k=[T[2]*n[0]+T[3]*n[2],-T[3]*n[0]+T[2]*n[2]];b.push(q[0],p[1],q[1],k[0],n[1],k[1],c[0],c[1],c[2],u[0],u[1],m,ID)};
const quad=(g,a,b,c,d,n,col,uv=[[0,0],[0,0],[0,0],[0,0]],m=0)=>{const o=buf(g);for(const i of[0,1,2,0,2,3])vtx(o,[a,b,c,d][i],n,col,uv[i],m)};
const box=(g,x,y,z,w,h,d,color,m=0)=>{const c=hex(color),X=x-w/2,x2=x+w/2,Y=y,y2=y+h,Z=z-d/2,z2=z+d/2,U=undefined;
  quad(g,[X,Y,z2],[x2,Y,z2],[x2,y2,z2],[X,y2,z2],[0,0,1],c,U,m);quad(g,[x2,Y,Z],[X,Y,Z],[X,y2,Z],[x2,y2,Z],[0,0,-1],c,U,m);
  quad(g,[x2,Y,z2],[x2,Y,Z],[x2,y2,Z],[x2,y2,z2],[1,0,0],c,U,m);quad(g,[X,Y,Z],[X,Y,z2],[X,y2,z2],[X,y2,Z],[-1,0,0],c,U,m);
  quad(g,[X,y2,z2],[x2,y2,z2],[x2,y2,Z],[X,y2,Z],[0,1,0],c,U,m);quad(g,[X,Y,Z],[x2,Y,Z],[x2,Y,z2],[X,Y,z2],[0,-1,0],c,U,m)};
const cyl=(g,x,y,z,r1,r2,h,color,n=14,m=0)=>{const c=hex(color);for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832,p=(r,t,Y)=>[x+r*Math.cos(t),Y,z+r*Math.sin(t)],o=buf(g),na=[Math.cos(a),0,Math.sin(a)],nb=[Math.cos(b),0,Math.sin(b)],V=[[p(r1,a,y),na],[p(r1,b,y),nb],[p(r2,b,y+h),nb],[p(r2,a,y+h),na]];for(const k of[0,1,2,0,2,3])vtx(o,V[k][0],V[k][1],c,[0,0],m);
  for(const k of[[x,y+h,z],p(r2,a,y+h),p(r2,b,y+h)])vtx(o,k,[0,1,0],c,[0,0],m)}};
const sph=(g,x,y,z,r,color,s=1,from=0,m=0)=>{const c=hex(color),N=12,M=8,o=buf(g),P=(i,j)=>{const a=i/N*6.2832,b=from+(1-from)*(j/M*2-1),f=Math.asin(Math.max(-1,Math.min(1,b)));return[Math.cos(f)*Math.cos(a),Math.sin(f),Math.cos(f)*Math.sin(a)]};for(let i=0;i<N;i++)for(let j=0;j<M;j++)for(const[k,l]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){const n=P(i+k,j+l);vtx(o,[x+n[0]*r,y+n[1]*r*s,z+n[2]*r],n,c,[0,0],m)}};
const pic=(g,x,y,z,w,h,r,m,c=[1,1,1])=>quad(g,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z],[0,0,1],c,[[r[0],r[3]],[r[2],r[3]],[r[2],r[1]],[r[0],r[1]]].map(u=>[u[0]/1024,u[1]/1024]),m);
const PART=['','pc','seat','tv','ups','net','bench','micro','kit','cab','exh','ac','fire','aid','vr'],is=n=>{ID=PART.indexOf(n)};
const A={mon:[2,2,510,286],per:[514,2,1022,286],tv:[2,290,1022,862],pos:[2,868,510,1022],saf:[514,868,1022,1022]};
// floor: wood in the IT zone, tiles in the science zone
at(0,0);is('');box('base',3,-.12,3,6.24,.12,6.24,0x8d99ad);quad('base',[0,.002,6],[4.35,.002,6],[4.35,.002,0],[0,.002,0],[0,1,0],hex(0xd8a86c),undefined,3);quad('base',[4.35,.002,6],[6,.002,6],[6,.002,0],[4.35,.002,0],[0,1,0],hex(0xb4d0d0),undefined,4);
box('base',-.06,0,3,.12,.1,6.24,0x5d6d8a);box('base',6.06,0,3,.12,.1,6.24,0x5d6d8a);box('base',3,0,-.06,6.24,.1,.12,0x5d6d8a);box('base',3,0,6.06,6.24,.1,.12,0x5d6d8a);
// walls
const WC=0xf4efe4,H=2.75;
box('N',2.45,.1,-.06,4.9,H-.1,.12,WC);box('N',5.88,.1,-.06,.36,H-.1,.12,WC);box('N',5.3,2.12,-.06,.82,H-2.12,.12,WC);box('N',5.3,.1,-.07,.8,2.02,.06,0x8a5a34);box('N',5.3,.5,-.035,.5,.6,.02,0x9c6a40);box('N',5.3,1.25,-.035,.5,.6,.02,0x9c6a40);sph('N',5.02,1.02,-.02,.035,0xe7c15a);
box('S',3,.1,6.06,6.24,H-.1,.12,WC);
box('E',6.06,.1,3,.12,H-.1,6,0xe3f1ef);
box('W',-.06,.1,3,.12,.9,6,WC);box('W',-.06,2.2,3,.12,H-2.2,6,WC);for(const[z,d]of[[.35,.7],[3,.9],[5.65,.7]])box('W',-.06,1,z,.12,1.2,d,WC);
for(const z of[1.625,4.375]){box('W',-.06,1,z,.03,1.2,1.85,0xbfe6f7,5);for(const k of[-.92,0,.92])box('W',-.05,1,z+k,.07,1.2,.05,0xffffff);box('W',-.05,1.58,z,.07,.04,1.85,0xffffff);box('W',.03,2.1,z,.09,.14,1.95,0x33538f)}
// smart TV, periodic table, poster, AC
is('tv');box('N',2.95,1.12,.03,1.62,.96,.06,0x10151f);pic('N',2.95,1.15,.064,1.55,.89,A.tv,1,[-1,0,0]);is('');pic('N',1.12,1.2,.012,1.25,.72,A.per,2);pic('N',4.35,1.35,.012,.85,.27,A.pos,2);
is('ac');box('N',1.1,2.28,.12,.95,.29,.23,0xffffff);box('N',1.1,2.31,.24,.85,.04,.015,0x9fb0c4);
// teacher's table
is('');at(2.95,.85);box('base',0,.72,0,1.15,.05,.55,0xc98f52);box('base',0,.1,-.2,1.05,.62,.03,0xb27a40);for(const x of[-.52,.52])box('base',x,0,0,.05,.72,.5,0x4a5468);box('base',.1,.77,0,.34,.02,.24,0x2b3446);box('base',.1,.79,.12,.34,.22,.02,0x2b3446);
// computers
let n=0;const student=(x,z,h)=>{const s=0xf6f8fb,nv=0x24386b,sk=0x8a5a3c;box('base',x,.46,z-.12,.27,.13,.36,nv);for(const k of[-.075,.075]){box('base',x+k,.05,z-.3,.1,.44,.1,nv)}cyl('base',x,.52,z+.02,.15,.12,.4,s);for(const k of[-.17,.17])box('base',x+k,.74,z-.1,.07,.08,.3,sk);cyl('base',x,.9,z+.02,.05,.05,.08,sk);sph('base',x,1.08,z+.01,.115,sk,1.1);sph('base',x,1.1,z+.028,.122,0x17120f,1.08,.05);if(h){box('base',x,.86,z+.13,.05,.2,.04,0x17120f)}};
const pc=(x,z,deg,w,who)=>{at(x,z,deg);const i=n++;is('seat');box('base',0,.7,0,w-.02,.045,.6,0xdca765);box('base',0,.32,-.27,w-.06,.38,.02,0xb98549);for(const k of[-1,1])box('base',k*(w/2-.05),0,0,.04,.7,.52,0x3b465c);
  for(const k of[-.2,.2]){cyl('base',k,.42,.55,.15,.15,.05,0x2f62d9,16);cyl('base',k,.03,.55,.025,.025,.4,0x59657a,8);cyl('base',k,0,.55,.14,.1,.03,0x3b465c,12)}
  is('pc');box('base',-.05,.745,-.12,.2,.015,.14,0x20283a);box('base',-.05,.75,-.16,.04,.14,.03,0x20283a);box('base',-.05,.86,-.13,.5,.31,.03,0x161c29);pic('base',-.05,.875,-.113,.47,.28,A.mon,1,[(i+.5)/15,0,0]);box('base',-.05,.745,.12,.38,.018,.13,0x2a3347);box('base',.21,.745,.13,.06,.02,.09,0x2a3347);box('base',w/2-.13,.03,-.08,.17,.4,.4,0x232b3d);box('base',w/2-.13,.36,.125,.06,.015,.005,0xb4ec1e,5);
  is('');if(who&1)student(-.2,.55,who&4);if(who&2)student(.2,.55,who&8)};
for(let i=0;i<6;i++)pc(.34,.75+i*.92,90,.9,[3,0,6,1,0,11][i]);
for(let i=0;i<5;i++)pc(2.62,1.95+i*.8,-90,.8,[0,7,0,2,0][i]);
for(let i=0;i<4;i++)pc(3.24,1.95+i*.8,90,.8,[1,0,10,0][i]);
// printer + network cabinet at the island end
at(3.24,5.15);is('net');box('base',0,0,0,.6,.7,.76,0xcfd8e6);box('base',0,.7,0,.46,.2,.4,0xf5f7fa);box('base',0,.9,0,.4,.05,.34,0x39445a);box('base',0,.8,.22,.3,.012,.16,0xffffff);box('base',.0,.95,-.28,.3,.05,.14,0x20283a);for(const k of[-.1,.1])cyl('base',k,1,-.31,.008,.008,.2,0x20283a,6);for(const k of[-.08,-.03,.02])box('base',k,.965,-.207,.02,.015,.004,0xb4ec1e,5);
// ---------- science side (east wall)
at(5.66,2.75,-90);// local x runs along the wall, +z faces into the room
is('bench');box('base',0,0,-.02,4.5,.1,.56,0x6e7f92);for(let i=0;i<6;i++){box('base',-1.875+i*.75,.1,0,.735,.76,.6,0xf3f8f8);box('base',-1.875+i*.75,.74,.305,.24,.02,.015,0x54708a)}box('base',0,.86,0,4.54,.05,.66,0x1d2530);
for(const x of[-1.7,-.95]){box('base',x,.895,.02,.5,.018,.38,0xc9d3dc);box('base',x,.9,.02,.42,.016,.3,0x6b7885);cyl('base',x,.91,-.22,.02,.02,.26,0xdfe7ee,8);box('base',x,1.15,-.13,.03,.03,.2,0xdfe7ee)}
is('kit');const flask=(x,z,c,s=1)=>{cyl('base',x,.91,z,.075*s,.075*s,.03,c,14);cyl('base',x,.94,z,.075*s,.025*s,.11*s,c,14);cyl('base',x,.94+.11*s,z,.024*s,.024*s,.07,0xe6f4fa,10)};
flask(-.35,.08,0x2fb7c9);flask(-.15,-.1,0xf08a24,.9);flask(.05,.1,0xa94fd0,.8);box('base',.32,.91,-.05,.34,.02,.1,0x9b6a3c);box('base',.32,1.0,-.05,.34,.02,.1,0x9b6a3c);for(const k of[-.14,.14])box('base',.32+k,.91,-.05,.02,.11,.1,0x9b6a3c);[0xe8432e,0x3aa845,0x2f62d9,0xf0c020].forEach((c,i)=>cyl('base',.215+i*.07,.93,-.05,.018,.018,.16,c,8));
cyl('base',.68,.91,0,.06,.05,.02,0x3b465c,12);cyl('base',.68,.93,0,.018,.018,.13,0xc9a24a,10);
is('micro');const mic=x=>{box('base',x,.91,0,.18,.03,.24,0xe9eef4);box('base',x,.94,-.09,.05,.24,.05,0xe9eef4);box('base',x,1.0,.02,.14,.015,.13,0x20283a);box('base',x,1.15,-.03,.05,.05,.15,0xe9eef4);cyl('base',x,1.04,.03,.016,.026,.11,0x20283a,10);cyl('base',x,1.2,.03,.024,.024,.1,0x20283a,10);box('base',x,1.3,.03,.1,.07,.05,0x20283a)};mic(1.12);mic(1.45);
is('vr');box('base',1.92,.91,.05,.22,.12,.13,0xf5f7fa);box('base',1.92,.925,.12,.2,.09,.02,0x20283a);box('base',1.92,.95,-.1,.2,.04,.16,0x59657a);
is('cab');for(let i=0;i<4;i++){const x=-1.75+i*.72;box('E',x,1.55,-.17,.7,.78,.33,0xf7fafb);box('E',x,1.6,.0,.6,.68,.012,0xa9dbe6,5);for(let k=0;k<3;k++)cyl('E',x-.18+k*.18,1.65,-.0,.03,.03,.14,[0x2fb7c9,0xf08a24,0x3aa845][(i+k)%3],8);box('E',x,1.93,.008,.6,.015,.01,0x8aa0b0);box('E',x+.27,1.86,.02,.015,.16,.02,0x54708a)}
is('exh');box('E',1.6,1.95,-.3,.52,.52,.06,0xdfe6ee);cyl('E',1.6,2.2,-.27,.001,.001,.001,0,3);
is('');at(6,3.0,-90);
is('aid');box('E',2.42,1.35,.05,.32,.28,.1,0xffffff);box('E',2.42,1.4,.105,.05,.18,.006,0xd8262c);box('E',2.42,1.465,.106,.18,.05,.006,0xd8262c);
is('fire');cyl('E',2.78,.72,.1,.075,.075,.4,0xd8262c,16);sph('E',2.78,1.12,.1,.075,0xd8262c,.7);box('E',2.78,1.16,.1,.05,.07,.05,0x20283a);box('E',2.84,.95,.17,.02,.24,.02,0x20283a);is('');pic('E',2.42,1.82,.012,.95,.3,A.saf,2);
// UPS
at(5.62,5.58,-90);is('ups');box('base',0,0,0,.62,.86,.55,0x20293b);box('base',-.13,.5,.278,.28,.2,.006,0x0b2d1a);box('base',-.13,.56,.283,.2,.07,.004,0xb4ec1e,5);for(let i=0;i<5;i++)box('base',0,.1+i*.06,.278,.46,.02,.006,0x59657a);box('base',.18,.62,.28,.08,.08,.01,0x3aa845);
// people on the science side and the teacher
at(4.72,2.2,-90);const stand=(x,z,saree,face=-1)=>{const sk=0x8a5a3c;if(saree){cyl('base',x,0,z,.23,.15,.85,0x1f8a5b,16);cyl('base',x,.82,z,.15,.15,.42,0x1f8a5b,16);box('base',x+.02,.75,z+.1,.16,.5,.12,0xe9b93c)}else{for(const k of[-.08,.08])cyl('base',x+k,0,z,.06,.07,.68,0x24386b,10);cyl('base',x,.66,z,.15,.12,.42,0xf6f8fb,14)}const y=saree?1.24:1.08;for(const k of[-.18,.18])box('base',x+k,y-.24,z+face*.12,.07,.07,.32,sk);cyl('base',x,y,z,.05,.05,.07,sk,10);sph('base',x,y+.17,z,.115,sk,1.1);sph('base',x,y+.19,z-face*.018,.122,0x17120f,1.08,.05)};
stand(-.65,.0);stand(.75,0);at(3.75,.55);stand(0,0,1,1);
// moving bits
at(0,0);ID=PART.indexOf('exh');for(let i=0;i<5;i++){const a=i*1.2566,c=Math.cos(a),s=Math.sin(a),p=(r,w)=>[r*c-w*s,r*s+w*c],q=[p(.04,-.03),p(.21,-.075),p(.21,.05),p(.04,.03)].map(k=>[0,k[1],k[0]]);quad('fan',...q,[-1,0,0],hex(0x54708a))}
ID=PART.indexOf('kit');cyl('flame',0,0,0,.022,.001,.13,0x3aa0ff,10,5);cyl('flame',0,.01,0,.01,.001,.07,0xffffff,8,5);
// ---------- WebGL
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o},prog=(v,f)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));['p','n','c','u','k'].forEach((a,i)=>gl.bindAttribLocation(p,i,a));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const U={};return{p,u:n=>U[n]===undefined?U[n]=gl.getUniformLocation(p,n):U[n]}};
const P1=prog(`#version 300 es
in vec3 p,n,c;in vec2 u,k;uniform mat4 V,S,M;out vec3 w,N,C;out vec2 t;out vec4 s;flat out vec2 K;
void main(){vec4 q=M*vec4(p,1.);w=q.xyz;N=mat3(M)*n;C=c;t=u;K=k;s=S*vec4(q.xyz+N*.02,1.);gl_Position=V*q;}`,`#version 300 es
precision highp float;precision highp sampler2DShadow;in vec3 w,N,C;in vec2 t;in vec4 s;flat in vec2 K;uniform sampler2D A;uniform sampler2DShadow D;uniform vec3 L,E;uniform float night,on,sel,pulse,zone;out vec4 o;
float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
void main(){vec3 n=normalize(N),a=C;int m=int(K.x+.5);float gloss=0.;
 if(m==3){vec2 g=vec2(w.x/.16,w.z/1.3+h(vec2(floor(w.x/.16),1.))*3.);vec2 f=fract(g);a*=.88+.2*h(floor(g))+.03*sin(w.z*40.+h(floor(g))*9.);a*=smoothstep(0.,.05,f.x)*.18+.82;gloss=.25;}
 if(m==4){vec2 f=fract(w.xz/.4);float e=smoothstep(0.,.03,f.x)*smoothstep(0.,.03,f.y);a*=mix(.8,1.,e)*(.96+.06*h(floor(w.xz/.4)));gloss=.35;}
 vec3 col;
 if(m==1){float i=C.r;float lit=i<0.?1.:smoothstep(0.,.04,on-i);col=mix(vec3(.015,.02,.035),texture(A,t).rgb*1.08,lit);}
 else if(m==5){col=a*mix(1.,.9,night);if(C.b>.9&&C.r<.8)col=mix(a*1.02,vec3(.05,.08,.18),night*step(.5,w.y)*step(w.x,.1));}
 else{ if(m==2)a=texture(A,t).rgb;
  vec3 q=s.xyz/s.w*.5+.5;float v=0.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)v+=texture(D,vec3(q.xy+vec2(x,y)/1100.,q.z-.0016));v/=9.;if(q.x<0.||q.x>1.||q.y<0.||q.y>1.)v=1.;
  float d=max(dot(n,L),0.)*v;vec3 sky=mix(vec3(.62,.70,.84),vec3(.20,.25,.42),night),gr=mix(vec3(.50,.45,.40),vec3(.13,.13,.18),night);
  vec3 l=mix(gr,sky,n.y*.5+.5)+d*mix(vec3(.98,.90,.76),vec3(.34,.33,.36),night);
  vec3 lamp=vec3(0.);for(int i=0;i<4;i++){vec3 r=vec3(i%2==0?1.6:4.4,2.7,i<2?1.6:4.4)-w;float z=dot(r,r);lamp+=vec3(1.,.86,.62)*max(dot(n,r/sqrt(z)),0.)/(1.+z*.55);}l+=lamp*night*.9;
  l*=.78+.22*smoothstep(0.,.55,w.y+step(.5,n.y)*.3);col=a*l;vec3 r=reflect(normalize(w-E),n);col+=gloss*pow(max(dot(r,L),0.),24.)*v*(1.-night*.7);}
 if(sel>0.&&abs(K.y-sel)<.5)col=mix(col,vec3(.72,1.,.12),.22+.2*pulse);
 if(zone>0.){float e=smoothstep(4.25,4.45,w.x);if(zone>1.5)e=1.-e;if(abs(K.y-3.)>.5)col=mix(col,vec3(dot(col,vec3(.3,.6,.1)))*.42+vec3(.02,.03,.07),e*.8);}
 col=col*1.04/(1.+max(col-0.78,0.)*.55);o=vec4(pow(col,vec3(1.02)),1.);}`);
const P2=prog(`#version 300 es
in vec3 p,n,c;in vec2 u,k;uniform mat4 S;void main(){gl_Position=S*vec4(p,1.);}`,`#version 300 es
precision mediump float;void main(){}`);
const R={};for(const g in G){const a=gl.createVertexArray(),d=new Float32Array(G[g]);gl.bindVertexArray(a);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);[[3,0],[3,3],[3,6],[2,9],[2,11]].forEach(([s,o],i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,s,gl.FLOAT,false,52,o*4)});R[g]={a,n:d.length/13}}
// matrices (column major)
const mul=(a,b)=>{const r=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++)r[j*4+i]=a[i]*b[j*4]+a[4+i]*b[j*4+1]+a[8+i]*b[j*4+2]+a[12+i]*b[j*4+3];return r},sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],norm=a=>{const l=Math.hypot(...a);return a.map(x=>x/l)},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const look=(e,t,up=[0,1,0])=>{const z=norm(sub(e,t)),x=norm(cross(up,z)),y=cross(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,e),-dot(y,e),-dot(z,e),1])},persp=(f,a,n,r)=>{const t=1/Math.tan(f/2);return new Float32Array([t/a,0,0,0,0,t,0,0,0,0,(r+n)/(n-r),-1,0,0,2*r*n/(n-r),0])};
const I=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]),SUN=norm([-.42,1,.34]);
const SM=mul(new Float32Array([1/5.2,0,0,0,0,1/5.2,0,0,0,0,-1/9,0,0,0,-1,1]),look([3+SUN[0]*9,1+SUN[1]*9,3+SUN[2]*9],[3,1,3]));
{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,2048,2048,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL]])gl.texParameteri(gl.TEXTURE_2D,k,v);
 const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,t,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);gl.viewport(0,0,2048,2048);gl.enable(gl.DEPTH_TEST);gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(P2.p);gl.uniformMatrix4fv(P2.u('S'),false,SM);gl.bindVertexArray(R.base.a);gl.drawArrays(gl.TRIANGLES,0,R.base.n);gl.bindFramebuffer(gl.FRAMEBUFFER,null)}
// ---------- pictures on screens and walls
const at2=document.createElement('canvas');at2.width=at2.height=1024;const x=at2.getContext('2d'),tex=gl.createTexture(),FN='"Anek Malayalam","Noto Sans Malayalam","Nirmala UI",sans-serif';let slide=0;
const grad=(r,...c)=>{const g=x.createLinearGradient(r[0],r[1],r[2],r[3]);c.forEach((k,i)=>g.addColorStop(i/(c.length-1),k));x.fillStyle=g;x.fillRect(r[0]-2,r[1]-2,r[2]-r[0]+4,r[3]-r[1]+4)},txt=(s,X,Y,z,c='#fff',w=800,W)=>{x.font=`${w} ${z}px ${FN}`;x.textAlign='center';x.textBaseline='middle';x.fillStyle=c;x.fillText(s,X,Y,W)};
const paint=()=>{grad(A.mon,'#0c5bd6','#7a35d8','#e2438f');txt('വിഷൻ',256,96,84);txt('2031',256,190,112,'#fff');
 x.fillStyle='#fff';x.fillRect(512,0,512,288);const C=['#f28b82','#fbcf5c','#8fd694','#7fb8f5','#c79bea'];for(let r=0;r<7;r++)for(let c=0;c<18;c++){if((r==0&&c>0&&c<17)||((r==1||r==2)&&c>1&&c<12))continue;x.fillStyle=C[c<1?0:c<2?1:c<12?3:c<17?2:4];x.fillRect(524+c*27,46+r*27,24,24)}for(let r=0;r<2;r++)for(let c=0;c<14;c++){x.fillStyle=C[r?0:4];x.fillRect(605+c*27,240+r*22,24,19)}txt('PERIODIC TABLE',768,24,26,'#13264a',700);
 const V=A.tv,cx=512,cy=576;if(slide==0){grad(V,'#0a2f86','#1d63d8','#8d3fd0');txt('വിഷൻ 2031',cx,cy-60,170,'#fff',800,940);txt('സയൻസ് & IT ഹബ്ബ്',cx,cy+110,86,'#b4ec1e',700,900)}
 else if(slide==1){grad(V,'#dff4ff','#eaf9d8');x.fillStyle='#ffc62e';x.beginPath();x.arc(170,430,72,0,7);x.fill();x.strokeStyle='#ffc62e';x.lineWidth=12;for(let i=0;i<8;i++){const a=i*.785;x.beginPath();x.moveTo(170+92*Math.cos(a),430+92*Math.sin(a));x.lineTo(170+122*Math.cos(a),430+122*Math.sin(a));x.stroke()}x.fillStyle='#8a5a34';x.fillRect(300,780,420,84);x.strokeStyle='#2c8f3c';x.lineWidth=20;x.beginPath();x.moveTo(512,790);x.lineTo(512,520);x.stroke();x.fillStyle='#36a94a';for(const[a,b,s]of[[430,620,-1],[594,560,1],[440,500,-1],[584,450,1]]){x.beginPath();x.ellipse(a,b,92,40,s*-.5,0,7);x.fill()}txt('പ്രകാശസംശ്ലേഷണം',cx,350,72,'#13264a',800,640);txt('CO₂',820,560,64,'#13264a');txt('O₂',850,700,64,'#1c7a34')}
 else{grad(V,'#0b1a38','#122c5e');txt('കോഡിംഗ് പഠിക്കാം',cx,352,74,'#b4ec1e',800,900);[['#ffb02e','തുടങ്ങുക',150,440,330],['#4c8dff','10 ചുവട് നീങ്ങുക',190,520,470],['#4c8dff','90° തിരിയുക',190,600,400],['#e2438f','4 തവണ ആവർത്തിക്കുക',150,680,520]].forEach(([c,s,X,Y,w])=>{x.fillStyle=c;x.fillRect(X,Y,w,66);x.font=`700 40px ${FN}`;x.textAlign='left';x.fillStyle='#fff';x.fillText(s,X+20,Y+36,w-34)});x.strokeStyle='#b4ec1e';x.lineWidth=10;x.strokeRect(740,480,190,190);txt('🐢',740,670,70)}
 grad(A.pos,'#13264a','#1d49b8');txt('സയൻസ് & IT ഹബ്ബ്',256,945,58,'#fff',800,480);x.fillStyle='#ffd426';x.fillRect(512,864,512,160);txt('⚠ സുരക്ഷ ആദ്യം',768,945,62,'#1a1a1a',800,480);
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,at2);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);const e=gl.getExtension('EXT_texture_filter_anisotropic');if(e)gl.texParameteri(gl.TEXTURE_2D,e.TEXTURE_MAX_ANISOTROPY_EXT,8);kick()};
// ---------- camera
const VIEW={all:view||[-.62,.62,10.6,3,.75,3.05],it:[-.5,.62,7.2,2,.8,3.3],sci:[-1.25,.42,5.6,5.35,1.05,2.8],top:[0,1.5,10.6,3,0,3],door:[-.28,.2,4.6,3.35,1.15,2.6]};
let cur=[...VIEW.all],goal=[...VIEW.all],sel=0,zone=0,night=0,nightG=0,on=0,onG=0,auto=!calm,seen=false,run=false,last=0,t=0,W=1,Hh=1,vis={},mvp=I,eye=[0,0,0],big=1;
cur[2]*=1.25;
const kick=()=>{if(!run&&seen){run=true;last=0;requestAnimationFrame(frame)}};
const size=()=>{const r=host.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,r.width<700?1.75:2);W=Math.max(1,r.width);Hh=Math.max(1,r.height);cv.width=W*d;cv.height=Hh*d;big=Math.max(1,1.42/(W/Hh));kick()};
const place=()=>{for(const s of spots){const p=s.at,v=[0,1,3].map(i=>mvp[i]*p[0]+mvp[4+i]*p[1]+mvp[8+i]*p[2]+mvp[12+i]),X=(v[0]/v[2]*.5+.5)*W,Y=(-v[1]/v[2]*.5+.5)*Hh,ok=v[2]>0&&X>6&&X<W-6&&Y>6&&Y<Hh-6&&(!s.wall||vis[s.wall])&&(!zone||s.zone===zone||!s.zone);s.el.style.transform=`translate(${X}px,${Y}px) translate(-50%,-50%)`;s.el.style.visibility=ok?'visible':'hidden'}};
const frame=now=>{if(!seen){run=false;return}const dt=last?Math.min((now-last)/1000,.05):.016;last=now;t+=dt;const k=calm?1:1-Math.exp(-dt*4.2);
 if(auto&&!sel)goal[0]=-.62+Math.sin(t*.22)*.55;let moving=auto;for(let i=0;i<6;i++){const d=goal[i]-cur[i];cur[i]+=d*k;if(Math.abs(d)>.0008)moving=true}night+=(nightG-night)*k;on+=(onG-on)*Math.min(1,dt*(calm?60:1.1));
 const D=cur[2]*(big>1?1+(big-1)*.6:1),cp=Math.cos(cur[1]);eye=[cur[3]+D*cp*Math.sin(cur[0]),cur[4]+D*Math.sin(cur[1]),cur[5]+D*cp*Math.cos(cur[0])];const tg=[cur[3],cur[4],cur[5]];mvp=mul(persp(.72,W/Hh,.15,60),look(eye,tg));
 vis={N:eye[2]>0,S:eye[2]<6,W:eye[0]>0,E:eye[0]<6};
 gl.viewport(0,0,cv.width,cv.height);const b=night;clear?gl.clearColor(0,0,0,0):gl.clearColor(.86*(1-b)+.045*b,.91*(1-b)+.07*b,.97*(1-b)+.15*b,1);gl.enable(gl.DEPTH_TEST);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(P1.p);const u=P1.u;gl.uniformMatrix4fv(u('V'),false,mvp);gl.uniformMatrix4fv(u('S'),false,SM);gl.uniform1i(u('A'),0);gl.uniform1i(u('D'),1);gl.uniform3fv(u('L'),SUN);gl.uniform3fv(u('E'),eye);gl.uniform1f(u('night'),night);gl.uniform1f(u('on'),on*1.1);gl.uniform1f(u('sel'),sel);gl.uniform1f(u('pulse'),Math.sin(t*4)*.5+.5);gl.uniform1f(u('zone'),zone);
 const dr=(g,m)=>{gl.uniformMatrix4fv(u('M'),false,m);gl.bindVertexArray(R[g].a);gl.drawArrays(gl.TRIANGLES,0,R[g].n)};dr('base',I);for(const g of'NSWE')if(vis[g])dr(g,I);
 const a=calm?0:t*7,c=Math.cos(a),s=Math.sin(a);if(vis.E)dr('fan',new Float32Array([1,0,0,0,0,c,s,0,0,-s,c,0,5.915,2.21,4.35,1]));const f=1+(calm?0:.16*Math.sin(t*17)+.08*Math.sin(t*29));dr('flame',new Float32Array([1,0,0,0,0,f,0,0,0,0,1,0,5.66,1.06,3.43,1]));
 place();if(onFrame){onFrame();onFrame=null}requestAnimationFrame(frame)};
// ---------- touch, mouse, keys
const pts=new Map();let moved=0,pinch=0;const manual=()=>{auto=false;host.classList.add('used')};
cv.addEventListener('pointerdown',e=>{pts.set(e.pointerId,[e.clientX,e.clientY]);cv.setPointerCapture(e.pointerId);if(pts.size==1)moved=0;pinch=0});
cv.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY;if(pts.size==2){const[a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)goal[2]=Math.max(2.4,Math.min(14,goal[2]*pinch/d));pinch=d;moved=99;manual();return}moved+=Math.abs(dx)+Math.abs(dy);if(moved>5){manual();goal[0]-=dx/W*4.2;goal[1]=Math.max(.08,Math.min(1.5,goal[1]+dy/Hh*2.4))}});
const pickAt=(X,Y)=>{ // nearest label point to the tap, within reach
 let best=null,bd=64;for(const s of spots){if(s.el.style.visibility=='hidden')continue;const r=s.el.getBoundingClientRect(),d=Math.hypot(r.left+r.width/2-X,r.top+r.height/2-Y);if(d<bd){bd=d;best=s}}return best};
const up=e=>{if(pts.delete(e.pointerId)&&e.type=='pointerup'&&moved<6){const s=pickAt(e.clientX,e.clientY);if(s)api.select(s.id);else if(sel)api.select(null)}pinch=0};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('wheel',e=>{if(!e.ctrlKey&&!host.classList.contains('full'))return;e.preventDefault();manual();api.zoom(e.deltaY>0?1.1:.9)},{passive:false});
cv.addEventListener('keydown',e=>{const k={ArrowLeft:[0,-.2],ArrowRight:[0,.2],ArrowUp:[1,.12],ArrowDown:[1,-.12]}[e.key];if(k){e.preventDefault();manual();goal[k[0]]+=k[1];goal[1]=Math.max(.08,Math.min(1.5,goal[1]))}else if(e.key=='+'||e.key=='=')api.zoom(.88);else if(e.key=='-')api.zoom(1.14)});
const api={select(id){const s=spots.find(q=>q.id===id);sel=s?PART.indexOf(id):0;for(const q of spots)q.el.classList.toggle('cur',q===s);if(s){manual();if(zone&&s.zone&&s.zone!==zone)zone=0;goal=[...s.view]}onSelect(s||null);kick()},
 view(v){manual();sel=0;for(const q of spots)q.el.classList.remove('cur');zone=v=='it'?1:v=='sci'?2:0;goal=[...VIEW[v]];if(v=='all'&&!calm){auto=true;t=0}onSelect(null);kick()},
 zoom(f){manual();goal[2]=Math.max(2.4,Math.min(14,goal[2]*f));kick()},night(b){nightG=b?1:0},power(b){onG=b?1:0},slide(){slide=(slide+1)%3;paint()},resize:size,
 snap(v,b){auto=false;goal=v?[...(VIEW[v]||v)]:goal;cur=[...goal];on=onG=1;night=nightG=b?1:0;zone=0;sel=0}};
if('IntersectionObserver' in window)new IntersectionObserver(e=>{seen=e[0].isIntersecting;kick()},{rootMargin:'60px'}).observe(host);else seen=true;
addEventListener('resize',size);if('ResizeObserver' in window)new ResizeObserver(size).observe(host);
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();host.classList.add('nogl')});
paint();size();if(document.fonts)document.fonts.load(`800 60px "Anek Malayalam"`,'വിഷൻ').then(paint).catch(()=>{});
return api};
