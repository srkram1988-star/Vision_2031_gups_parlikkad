// Small WebGL2 engine for the 3D scenes of the kitchen page. No libraries.
// Metres: x runs west to east, z north to south, y up.
window.Room3D=function(host,O){
const cv=host.querySelector('canvas'),gl=cv.getContext('webgl2',{antialias:true,alpha:!!O.clear,powerPreference:'high-performance'});
if(!gl)return null;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,spots=O.spots||[],PART=[''].concat(O.parts||[]),[X0,X1,Z0,Z1]=O.bounds,CX=(X0+X1)/2,CZ=(Z0+Z1)/2;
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
const is=n=>{ID=Math.max(0,PART.indexOf(n))};
O.build({at,quad,box,cyl,sph,pic,is,hex});
// ---------- WebGL
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o},prog=(v,f)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));['p','n','c','u','k'].forEach((a,i)=>gl.bindAttribLocation(p,i,a));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const U={};return{p,u:n=>U[n]===undefined?U[n]=gl.getUniformLocation(p,n):U[n]}};
const P1=prog(`#version 300 es
in vec3 p,n,c;in vec2 u,k;uniform mat4 V,S,M;out vec3 w,N,C;out vec2 t;out vec4 s;flat out vec2 K;
void main(){vec4 q=M*vec4(p,1.);w=q.xyz;N=mat3(M)*n;C=c;t=u;K=k;s=S*vec4(q.xyz+N*.02,1.);gl_Position=V*q;}`,`#version 300 es
precision highp float;precision highp sampler2DShadow;in vec3 w,N,C;in vec2 t;in vec4 s;flat in vec2 K;uniform sampler2D A;uniform sampler2DShadow D;uniform vec3 L,E;uniform vec4 B,R;uniform float night,sel,pulse,zone,lift;out vec4 o;
float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
float grid(vec2 p,float g){vec2 f=fract(p);return smoothstep(0.,g,f.x)*smoothstep(0.,g,f.y);}
void main(){vec3 n=normalize(N),a=C,I=normalize(w-E),r=reflect(I,n);int m=int(K.x+.5);float gloss=0.,steel=0.;
 if(m==3){vec2 q=w.xz/.45;a*=mix(.74,1.,grid(q,.035))*(.95+.07*h(floor(q)));vec2 d=fract(w.xz/.075)-.5;a*=1.-.07*step(length(d),.2);gloss=.3;}
 if(m==7){vec2 q=vec2(w.x+w.z,w.y)/vec2(.3,.15);q.x+=.5*mod(floor(q.y),2.);a*=mix(.84,1.,grid(q,.05))*(.97+.04*h(floor(q)));gloss=.22;}
 if(m==6)steel=1.;
 vec3 col;
 if(m==1)col=texture(A,t).rgb;
 else if(m==5)col=a*mix(1.,.92,night);
 else{ if(m==2)a=texture(A,t).rgb;
  vec3 q=s.xyz/s.w*.5+.5;float v=0.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)v+=texture(D,vec3(q.xy+vec2(x,y)/1100.,q.z-.0018));v/=9.;if(q.x<0.||q.x>1.||q.y<0.||q.y>1.)v=1.;
  float d=max(dot(n,L),0.)*v;vec3 sky=mix(vec3(.66,.71,.80),vec3(.20,.24,.40),night),gr=mix(vec3(.52,.48,.45),vec3(.14,.13,.17),night);
  vec3 l=mix(gr,sky,n.y*.5+.5)+d*mix(vec3(.90,.84,.74),vec3(.30,.30,.34),night);
  vec3 lamp=vec3(0.);for(int i=0;i<4;i++){vec3 r=vec3(i%2==0?mix(B.x,B.y,.27):mix(B.x,B.y,.73),2.8,i<2?mix(B.z,B.w,.27):mix(B.z,B.w,.73))-w;float z=dot(r,r);lamp+=vec3(1.,.88,.68)*max(dot(n,r/sqrt(z)),0.)/(1.+z*.42);}l+=lamp*night;
  l*=.78+.22*smoothstep(0.,.55,w.y+step(.5,n.y)*.3);col=a*l;
  if(steel>0.){float e=r.y*.5+.5;float b=.56+.42*smoothstep(.3,.9,e)+.22*smoothstep(.04,.0,abs(e-.56))+.10*sin(r.x*5.+r.z*4.);b*=mix(1.,.62,night);col=mix(col,a*b*(.66+.5*l),.6);col+=pow(max(dot(r,L),0.),40.)*v*.55*(1.-night*.6);}
  col+=gloss*pow(max(dot(r,L),0.),28.)*v*(1.-night*.7);}
 if(sel>0.&&abs(K.y-sel)<.5)col=mix(col,vec3(1.,.86,.12),.24+.2*pulse);
 if(zone>0.){vec2 g=smoothstep(R.xz-.12,R.xz+.12,w.xz)*(1.-smoothstep(R.yw-.12,R.yw+.12,w.xz));float e=1.-g.x*g.y;col=mix(col,vec3(dot(col,vec3(.3,.6,.1)))*.44+vec3(.03),e*.8*zone);}
 col=col*1.03/(1.+max(col-.78,0.)*.55);o=vec4(col,1.);}`);
const P2=prog(`#version 300 es
in vec3 p,n,c;in vec2 u,k;uniform mat4 S,M;void main(){gl_Position=S*M*vec4(p,1.);}`,`#version 300 es
precision mediump float;void main(){}`);
const P3=prog(`#version 300 es
in vec3 p,n,c;in vec2 u,k;uniform mat4 V;uniform float t,sz;out float a;void main(){float l=fract(t*.24+u.x),z=sin(t*1.3+u.y*40.);vec3 q=p+vec3(z*.07*l+(u.y-.5)*.34,l*n.y,(fract(u.y*7.3)-.5)*.3-l*n.z);gl_Position=V*vec4(q,1.);gl_PointSize=sz*(.16+l*.42)/gl_Position.w;a=smoothstep(0.,.18,l)*(1.-l);}`,`#version 300 es
precision mediump float;in float a;uniform float on,night;out vec4 o;void main(){float d=length(gl_PointCoord-.5)*2.;o=vec4(vec3(1.-.25*night),smoothstep(1.,.0,d)*a*.42*on);}`);
const mesh=d=>{const a=gl.createVertexArray();gl.bindVertexArray(a);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(d),gl.STATIC_DRAW);[[3,0],[3,3],[3,6],[2,9],[2,11]].forEach(([s,o],i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,s,gl.FLOAT,false,52,o*4)});return{a,n:d.length/13}};
const R={};for(const g in G)R[g]=mesh(G[g]);
const puff=(O.steam||[]).flatMap(([x,y,z,rise,back])=>Array.from({length:26},(_,i)=>[x,y,z,0,rise,back,0,0,0,i/26,(i*.618)%1,0,0])).flat(),SV=puff.length?mesh(puff):null;
// matrices (column major)
const mul=(a,b)=>{const r=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++)r[j*4+i]=a[i]*b[j*4]+a[4+i]*b[j*4+1]+a[8+i]*b[j*4+2]+a[12+i]*b[j*4+3];return r},sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],norm=a=>{const l=Math.hypot(...a);return a.map(x=>x/l)},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const look=(e,t,up=[0,1,0])=>{const z=norm(sub(e,t)),x=norm(cross(up,z)),y=cross(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,e),-dot(y,e),-dot(z,e),1])},persp=(f,a,n,r)=>{const t=1/Math.tan(f/2);return new Float32Array([t/a,0,0,0,0,t,0,0,0,0,(r+n)/(n-r),-1,0,0,2*r*n/(n-r),0])};
const I=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]),SUN=norm(O.sun||[-.42,1,.42]),sr=O.reach||6;
const SM=mul(new Float32Array([1/sr,0,0,0,0,1/sr,0,0,0,0,-1/10,0,0,0,-1,1]),look([CX+SUN[0]*10,.8+SUN[1]*10,CZ+SUN[2]*10],[CX,.8,CZ]));
let fb,stale=true;{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,2048,2048,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL]])gl.texParameteri(gl.TEXTURE_2D,k,v);fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,t,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);gl.bindFramebuffer(gl.FRAMEBUFFER,null)}
// what to draw now: [group, matrix, casts a shadow]
const ST={on:0,open:0,obj:O.first||''},DR=()=>O.draw({t,st:ST,vis,I,calm});
const shadow=()=>{gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,2048,2048);gl.enable(gl.DEPTH_TEST);gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(P2.p);gl.uniformMatrix4fv(P2.u('S'),false,SM);for(const[g,m,c]of DR())if(c){gl.uniformMatrix4fv(P2.u('M'),false,m);gl.bindVertexArray(R[g].a);gl.drawArrays(gl.TRIANGLES,0,R[g].n)}gl.bindFramebuffer(gl.FRAMEBUFFER,null);stale=false};
const at2=document.createElement('canvas');at2.width=at2.height=1024;const tex=gl.createTexture();
const paint=()=>{if(O.paint)O.paint(at2.getContext('2d'));gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,at2);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);const e=gl.getExtension('EXT_texture_filter_anisotropic');if(e)gl.texParameteri(gl.TEXTURE_2D,e.TEXTURE_MAX_ANISOTROPY_EXT,8);kick()};
// ---------- camera
const VIEW=O.views,H0=VIEW.all,DMIN=O.near||2.4,DMAX=O.far||16;let cur=[...H0],goal=[...H0],sel=0,zone=0,zoneG=0,rect=[0,0,0,0],night=0,nightG=0,onG=0,openG=0,auto=!calm,seen=false,run=false,last=0,t=0,W=1,Hh=1,vis={},mvp=I,eye=[0,0,0],big=1;cur[2]*=1.2;
const kick=()=>{if(!run&&seen){run=true;last=0;requestAnimationFrame(frame)}};
const size=()=>{const r=host.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,r.width<700?1.75:2);W=Math.max(1,r.width);Hh=Math.max(1,r.height);cv.width=W*d;cv.height=Hh*d;big=Math.max(1,1.42/(W/Hh));if(!run&&!O.clear){const b=O.bg||[.90,.925,.935];gl.clearColor(...b,1);gl.clear(gl.COLOR_BUFFER_BIT)}kick()};
const place=()=>{for(const s of spots){const p=s.at,v=[0,1,3].map(i=>mvp[i]*p[0]+mvp[4+i]*p[1]+mvp[8+i]*p[2]+mvp[12+i]),X=(v[0]/v[2]*.5+.5)*W,Y=(-v[1]/v[2]*.5+.5)*Hh,z=zoneG>0,ok=v[2]>0&&X>6&&X<W-6&&Y>6&&Y<Hh-6&&(!s.wall||vis[s.wall])&&(!z||(p[0]>rect[0]&&p[0]<rect[1]&&p[2]>rect[2]&&p[2]<rect[3]));s.el.style.transform=`translate(${X}px,${Y}px) translate(-50%,-50%)`;s.el.style.visibility=ok?'visible':'hidden'}};
const frame=now=>{if(!seen){run=false;return}const dt=last?Math.min((now-last)/1000,.05):.016;last=now;t+=dt;const k=calm?1:1-Math.exp(-dt*4);
 if(auto&&!sel){if(O.spin)goal[0]+=dt*.35;else goal[0]=H0[0]+Math.sin(t*.22)*.5}
 for(let i=0;i<6;i++)cur[i]+=(goal[i]-cur[i])*k;night+=(nightG-night)*k;zone+=(zoneG-zone)*k;ST.on+=(onG-ST.on)*Math.min(1,dt*(calm?60:1.4));if(Math.abs(openG-ST.open)>.001){ST.open+=(openG-ST.open)*k;stale=true}
 const D=cur[2]*(1+(big-1)*(O.fit||.6)),cp=Math.cos(cur[1]);eye=[cur[3]+D*cp*Math.sin(cur[0]),cur[4]+D*Math.sin(cur[1]),cur[5]+D*cp*Math.cos(cur[0])];mvp=mul(persp(.72,W/Hh,.15,60),look(eye,[cur[3],cur[4],cur[5]]));
 vis={N:eye[2]>Z0,S:eye[2]<Z1,W:eye[0]>X0,E:eye[0]<X1};if(stale)shadow();
 const b=night,bg=O.bg||[.90,.925,.935];gl.viewport(0,0,cv.width,cv.height);O.clear?gl.clearColor(0,0,0,0):gl.clearColor(bg[0]*(1-b)+.07*b,bg[1]*(1-b)+.055*b,bg[2]*(1-b)+.075*b,1);gl.enable(gl.DEPTH_TEST);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(P1.p);const u=P1.u;gl.uniformMatrix4fv(u('V'),false,mvp);gl.uniformMatrix4fv(u('S'),false,SM);gl.uniform1i(u('A'),0);gl.uniform1i(u('D'),1);gl.uniform3fv(u('L'),SUN);gl.uniform3fv(u('E'),eye);gl.uniform4f(u('B'),X0,X1,Z0,Z1);gl.uniform4f(u('R'),...rect);gl.uniform1f(u('night'),night);gl.uniform1f(u('sel'),sel);gl.uniform1f(u('pulse'),Math.sin(t*4)*.5+.5);gl.uniform1f(u('zone'),zone);
 for(const[g,m]of DR()){gl.uniformMatrix4fv(u('M'),false,m);gl.bindVertexArray(R[g].a);gl.drawArrays(gl.TRIANGLES,0,R[g].n)}
 if(SV&&ST.on>.02&&(!O.steamIf||O.steamIf(ST))){gl.useProgram(P3.p);gl.uniformMatrix4fv(P3.u('V'),false,mvp);gl.uniform1f(P3.u('t'),calm?3:t);gl.uniform1f(P3.u('sz'),cv.height*1.32);gl.uniform1f(P3.u('on'),ST.on*(O.steamAmt?O.steamAmt(ST):1));gl.uniform1f(P3.u('night'),night);gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.bindVertexArray(SV.a);gl.drawArrays(gl.POINTS,0,SV.n);gl.depthMask(true);gl.disable(gl.BLEND)}
 place();if(O.onFrame){O.onFrame();O.onFrame=null}requestAnimationFrame(frame)};
// ---------- touch, mouse, keys
const pts=new Map();let moved=0,pinch=0;const manual=()=>{auto=false;host.classList.add('used')};
cv.addEventListener('pointerdown',e=>{pts.set(e.pointerId,[e.clientX,e.clientY]);cv.setPointerCapture(e.pointerId);if(pts.size==1)moved=0;pinch=0});
cv.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY;if(pts.size==2){const[a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)goal[2]=Math.max(DMIN,Math.min(DMAX,goal[2]*pinch/d));pinch=d;moved=99;manual();return}moved+=Math.abs(dx)+Math.abs(dy);if(moved>5){manual();goal[0]-=dx/W*4.2;goal[1]=Math.max(.05,Math.min(1.5,goal[1]+dy/Hh*2.4))}});
const pickAt=(X,Y)=>{ // nearest label point to the tap, within reach
 let best=null,bd=64;for(const s of spots){if(s.el.style.visibility=='hidden')continue;const r=s.el.getBoundingClientRect(),d=Math.hypot(r.left+r.width/2-X,r.top+r.height/2-Y);if(d<bd){bd=d;best=s}}return best};
const up=e=>{if(pts.delete(e.pointerId)&&e.type=='pointerup'&&moved<6){const s=pickAt(e.clientX,e.clientY);if(s)api.select(s.id);else if(sel)api.select(null)}pinch=0};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('wheel',e=>{if(!e.ctrlKey&&!host.classList.contains('full'))return;e.preventDefault();manual();api.zoom(e.deltaY>0?1.1:.9)},{passive:false});
cv.addEventListener('keydown',e=>{const k={ArrowLeft:[0,-.2],ArrowRight:[0,.2],ArrowUp:[1,.12],ArrowDown:[1,-.12]}[e.key];if(k){e.preventDefault();manual();goal[k[0]]+=k[1];goal[1]=Math.max(.08,Math.min(1.5,goal[1]))}else if(e.key=='+'||e.key=='=')api.zoom(.88);else if(e.key=='-')api.zoom(1.14)});
const mark=s=>{for(const q of spots)q.el.classList.toggle('cur',q===s)};
const api={select(id){const s=spots.find(q=>q.id===id);sel=s?PART.indexOf(id):0;mark(s);if(s){manual();zoneG=0;goal=[...s.view];while(goal[0]-cur[0]>3.2)cur[0]+=6.2832;while(cur[0]-goal[0]>3.2)cur[0]-=6.2832}if(O.onSelect)O.onSelect(s||null);kick()},
 view(v){manual();sel=0;mark();const z=(O.zones||{})[v];zoneG=z?1:0;if(z)rect=z;goal=[...VIEW[v]];if(v=='all'&&!calm){auto=true;t=0}if(O.onSelect)O.onSelect(null);kick()},
 zoom(f){manual();goal[2]=Math.max(DMIN,Math.min(DMAX,goal[2]*f));kick()},night(b){nightG=b?1:0;kick()},power(b){onG=b?1:0;kick()},open(v){openG=+v;kick()},object(n){ST.obj=n;openG=0;ST.open=0;stale=true;api.front();kick()},front(){const n=Math.round((cur[0]-H0[0])/6.2832);goal=[...H0];goal[0]+=n*6.2832;auto=false},resize:size,
 snap(v,b,n){auto=false;goal=[...(VIEW[v]||v)];cur=[...goal];ST.on=onG=b===undefined?1:+b;night=nightG=n?1:0;zone=zoneG=0;sel=0}};
if('IntersectionObserver' in window)new IntersectionObserver(e=>{seen=e[0].isIntersecting;kick()},{rootMargin:'250px'}).observe(host);else seen=true;
addEventListener('resize',size);if('ResizeObserver' in window)new ResizeObserver(size).observe(host);
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();host.classList.add('nogl')});
paint();size();if(document.fonts)document.fonts.load(`800 60px "Anek Malayalam"`,'കിച്ചൺ').then(paint).catch(()=>{});
return api};
