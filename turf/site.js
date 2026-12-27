{
  const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const go=p=>{if(p)p.catch(()=>{})};
  const cover=$('cover'),mus=$('mus'),snd=$('snd'),vid=$('vid'),bg=$('bg');
  // background music
  const mark=()=>snd.setAttribute('aria-pressed',String(!mus.paused));
  mus.volume=.6;mus.addEventListener('play',mark);mus.addEventListener('pause',mark);
  snd.addEventListener('click',()=>{if(mus.paused){vid.pause();go(mus.play())}else mus.pause()});
  let resume=false;
  vid.addEventListener('play',()=>{if(!mus.paused){resume=true;mus.pause()}});
  vid.addEventListener('ended',()=>{if(resume){resume=false;go(mus.play())}});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)mus.pause()});
  if(calm)bg.pause();else go(bg.play());
  // confetti, once, when the cover opens
  const confetti=()=>{if(calm)return;const c=$('conf'),x=c.getContext('2d'),W=c.width=innerWidth,H=c.height=innerHeight,C=['#b4ec1e','#ffffff','#3f9b1f','#ffb52e'];c.style.display='block';
    const P=Array.from({length:110},()=>({x:W/2,y:H*.45,u:(Math.random()-.5)*W*.022,v:-Math.random()*H*.021-3,s:5+Math.random()*7,a:Math.random()*6,w:(Math.random()-.5)*.3,c:C[Math.random()*4|0]}));const t0=performance.now();
    const f=t=>{x.clearRect(0,0,W,H);const k=(t-t0)/2600;if(k>1){c.style.display='none';return}x.globalAlpha=Math.min(1,(1-k)*2.5);for(const p of P){p.x+=p.u;p.y+=p.v;p.v+=.32;p.u*=.988;p.a+=p.w;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/3,p.s,p.s*.66);x.restore()}requestAnimationFrame(f)};requestAnimationFrame(f)};
  $('go').addEventListener('click',()=>{cover.classList.add('open');document.body.classList.remove('shut');go(mus.play());go(bg.play());setTimeout(confetti,700);setTimeout(()=>cover.classList.add('gone'),1900)},{once:true});
  $('watch').addEventListener('click',e=>{e.preventDefault();$('video').scrollIntoView();vid.muted=false;go(vid.play())});
  // reveal on scroll, reading progress, current section
  const els=document.querySelectorAll('.r');
  if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{rootMargin:'0px 0px -70px'});els.forEach(e=>io.observe(e))}else els.forEach(e=>e.classList.add('on'));
  const links=[...document.querySelectorAll('nav a[href^="#"]')],secs=links.map(a=>document.querySelector(a.getAttribute('href')));let cur=null,tick=false;
  let ly=scrollY;
  const scr=()=>{tick=false;if(Math.abs(scrollY-ly)>8){snd.classList.toggle('away',scrollY>ly&&scrollY>innerHeight*.6);ly=scrollY}const d=document.documentElement;$('prog').style.transform=`scaleX(${d.scrollTop/Math.max(1,d.scrollHeight-innerHeight)})`;
    let k=-1;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.4)k=i});const n=links[k]||null;if(n!==cur){if(cur)cur.classList.remove('cur');cur=n;if(n){n.classList.add('cur');const b=n.parentElement;b.scrollTo({left:n.offsetLeft-b.clientWidth/2+n.offsetWidth/2,behavior:calm?'auto':'smooth'})}}};
  addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(scr)}},{passive:true});scr();
  // turn-around viewer
  const N=60,cv=$('cv'),cx=cv.getContext('2d'),ang=$('ang'),st=cv.parentElement,F=[];let pos=0,shown=-1,seen=false,auto=!calm,drag=null,started=false;
  const draw=()=>{const w=((Math.round(pos)%N)+N)%N;let b=null;for(let d=0;d<=N/2&&!b;d++)for(const k of[(w+d)%N,(w-d+N)%N])if(F[k]&&F[k].ok){b=k;b=F[k];break}if(b&&b!==shown){cx.drawImage(b,0,0,cv.width,cv.height);shown=b}ang.value=w};
  const load=()=>{if(started)return;started=true;const o=[];for(const s of[8,4,2,1])for(let i=0;i<N;i+=s)if(!o.includes(i))o.push(i);let q=0;const nx=()=>{if(q>=o.length)return;const i=o[q++],m=new Image();F[i]=m;m.onload=()=>{m.ok=true;draw();nx()};m.onerror=nx;m.src=`img/spin/${String(i).padStart(2,'0')}.jpg`};for(let i=0;i<5;i++)nx()};
  const stop=()=>{auto=false;$('hint').style.opacity=0};
  let last=0;const spin=t=>{if(!seen||!auto)return;if(last)pos+=Math.min(t-last,100)/1000*4;last=t;draw();requestAnimationFrame(spin)};
  if('IntersectionObserver' in window){new IntersectionObserver(e=>{if(e[0].isIntersecting)load()},{rootMargin:'900px'}).observe(st);new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen&&auto){last=0;requestAnimationFrame(spin)}},{threshold:.3}).observe(st)}else load();
  st.addEventListener('pointerdown',e=>{drag={x:e.clientX,p:pos};st.setPointerCapture(e.pointerId);stop()});
  st.addEventListener('pointermove',e=>{if(drag){pos=drag.p-(e.clientX-drag.x)/st.clientWidth*N*.8;draw()}});
  for(const k of['pointerup','pointercancel'])st.addEventListener(k,()=>drag=null);
  ang.addEventListener('input',()=>{const v=+ang.value;stop();pos=v;draw()});
}
