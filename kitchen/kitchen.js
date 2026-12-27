{
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,go=p=>{if(p)p.catch(()=>{})};
const SP=[
['freezer','ഡീപ് ഫ്രീസർ',0,[7.25,2.0,1.05],[-1.2,.3,4.2,7.4,1.1,1.1],'','പച്ചക്കറികളും മറ്റ് സാധനങ്ങളും കേടുകൂടാതെ സൂക്ഷിക്കുന്ന ഇടം. ഊണിന്റെ യാത്ര ഇവിടെ തുടങ്ങുന്നു.',['ഫ്രീസർ തുറന്നു നോക്കുക','freezer']],
['dry','ഡ്രൈ സ്റ്റോറേജ്',0,[7.5,1.75,4.35],[-1.2,.28,4.2,7.5,1.05,4.35],'','അരിയും പയറും മറ്റ് ധാന്യങ്ങളും സൂക്ഷിക്കാൻ ഈർപ്പരഹിതമായ ഏരിയ.'],
['ro','RO വാട്ടർ പ്ലാന്റ്',1,[.6,1.72,.75],[.75,.3,3.9,.7,.95,.7],'','പാചകത്തിനും കുടിക്കാനും ഉപയോഗിക്കുന്ന വെള്ളം പൂർണ്ണമായും ശുദ്ധീകരിക്കുന്ന ഇൻഡസ്ട്രിയൽ ഗ്രേഡ് പ്ലാന്റ്.',['RO പ്ലാന്റ് അടുത്ത് കാണുക','ro']],
['sink','സ്റ്റീൽ സിങ്കുകൾ',1,[.45,1.05,3.35],[1.0,.5,4.3,.6,.85,3.3],'','പച്ചക്കറികൾ കഴുകാൻ സ്റ്റെയിൻലെസ്സ് സ്റ്റീൽ സിങ്കുകൾ.'],
['steel','വർക്ക് ടേബിളുകൾ',1,[4.05,1.0,2.45],[-.35,.62,4.6,4.05,.8,2.9],'','അരിയാനും ഒരുക്കാനും പൂർണ്ണമായും സ്റ്റെയിൻലെസ്സ് സ്റ്റീൽ (Grade 304) ടേബിളുകൾ. കഴുകി വൃത്തിയാക്കാൻ എളുപ്പം, ഏറ്റവും ഉയർന്ന ശുചിത്വം.'],
['steam','സ്റ്റീം കുക്കർ',2,[4.11,1.3,.7],[-.2,.3,3.9,3.7,.95,.6],'','വലിയ അളവിൽ ഭക്ഷണം കുറഞ്ഞ സമയത്തിനുള്ളിൽ പാകം ചെയ്യാൻ സുരക്ഷിതമായ സ്റ്റീം കുക്കിംഗ് യൂണിറ്റുകൾ.',['കുക്കർ തുറന്നു നോക്കുക','cooker']],
['gas','ഗ്യാസ് യൂണിറ്റ്',2,[6.12,1.3,.6],[-.3,.36,3,6.0,1,.6],'','സ്റ്റീം കുക്കിംഗിനൊപ്പം ഉപയോഗിക്കാൻ ഗ്യാസ് യൂണിറ്റും.'],
['hood','ചിമ്മിനിയും ഹുഡും',2,[4.15,2.35,1.0],[-.25,.16,6.2,4.1,1.8,.6],'N','പാചകം ചെയ്യുമ്പോൾ ഉണ്ടാകുന്ന പുകയും ചൂടും പുറന്തള്ളുന്നു. അടുക്കള പുകരഹിതമായിരിക്കും.'],
['serve','വിളമ്പുന്ന കൗണ്ടർ',3,[4.15,1.42,5.75],[-.3,.38,5.2,4.1,.85,5.7],'','ചൂടുള്ള, പോഷകസമ്പന്നമായ ഊണ് കുട്ടികളുടെ പാത്രത്തിലേക്ക്. യാത്ര ഇവിടെ പൂർത്തിയാകുന്നു.'],
['grease','ഗ്രീസ് ട്രാപ്പ്',4,[1.32,.12,5.2],[.15,.85,3.6,1.25,.1,4.7],'','അടുക്കളയിലെ മലിനജലം ശാസ്ത്രീയമായി പുറന്തള്ളാനുള്ള ഡ്രെയിനേജിന്റെ ഭാഗം.',['പ്രവർത്തനം കാണുക','trap']],
['tile','ആന്റി-സ്കിഡ് ടൈലുകൾ',4,[2.2,.05,4.7],[-.1,.9,4.6,2.6,.1,4.0],'','തെന്നിവീഴാതിരിക്കാനും എളുപ്പത്തിൽ കഴുകി വൃത്തിയാക്കാനും തറയിലും ഭിത്തിയിലും സെറാമിക് ടൈലുകൾ.'],
['leak','ഗ്യാസ് ലീക്കേജ് ഡിറ്റക്ടർ',4,[6.95,.86,.12],[.1,.3,2.6,6.8,.65,.1],'N','ഗ്യാസ് ചോർന്നാൽ ഉടൻ മുന്നറിയിപ്പ് നൽകും. പാചകവാതകം താഴേക്ക് അടിയുന്നതിനാൽ താഴ്ന്ന നിലയിലാണ് ഇത് വെക്കുന്നത്.'],
['fire','ഫയർ എക്സ്റ്റിംഗുഷർ',4,[7.9,1.2,5.82],[-1.0,.2,3.1,7.6,1.05,5.4],'E','അടിയന്തര ഘട്ടത്തിൽ തീ അണയ്ക്കാൻ കൈയെത്തും ദൂരത്ത്.']
].map(([id,name,zone,at,view,wall,text,act],i)=>({id,name,zone,at,view,wall,text,act,n:i+1}));
const model=$('model'),stage=$('stage'),info=$('info'),chips=$('chips'),dots=$('dots'),vb=[...document.querySelectorAll('.views [data-v]')],ZN=['സ്റ്റോറേജ്','കഴുകലും ഒരുക്കലും','പാചകം','വിളമ്പൽ','ശുചിത്വവും സുരക്ഷയും'];let api=null,tour=0;
const make=(p,s,t)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.addEventListener('click',()=>{endTour();api&&api.select(s.id)});p.append(b);return b};
for(const s of SP){s.el=make(dots,s,s.n);s.el.setAttribute('aria-label',s.name);s.el.tabIndex=-1;s.chip=make(chips,s,`${s.n}. ${s.name}`)}
const toModel=()=>{if(!model.classList.contains('big'))model.scrollIntoView({block:'start',behavior:calm?'auto':'smooth'})};
const show=s=>{for(const q of SP)q.chip.classList.toggle('cur',q===s);info.textContent='';if(!s)return;vb.forEach(b=>b.classList.remove('cur'));
  const add=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;e.textContent=x;info.append(e);return e};add('small','',ZN[s.zone]);add('h3','',s.name);add('p','',s.text);
  if(s.act)add('button','btn',s.act[0]).addEventListener('click',()=>{big(false);endTour();const to=s.act[1]=='trap'?$('trap'):$('mach');to.scrollIntoView({behavior:calm?'auto':'smooth'});if(s.act[1]=='trap')pour();else{pick(s.act[1]);setTimeout(()=>setOpen(true),900)}});
  const c=add('button','x','×');c.setAttribute('aria-label','അടയ്ക്കുക');c.addEventListener('click',()=>{endTour();view('all')});
  if(innerWidth<821&&!model.classList.contains('big'))requestAnimationFrame(()=>{const r=stage.getBoundingClientRect();if(r.top<56||info.getBoundingClientRect().bottom>innerHeight)scrollTo({top:scrollY+r.top-64,behavior:calm?'auto':'smooth'})});
  const k=s.chip;chips.scrollTo({left:k.offsetLeft-chips.clientWidth/2+k.offsetWidth/2,behavior:calm?'auto':'smooth'})};
try{api=window.KitchenRoom&&KitchenRoom(stage,{spots:SP,onSelect:show})}catch(e){console.error(e)}
if(!api)stage.classList.add('nogl');
const view=v=>{vb.forEach(b=>b.classList.toggle('cur',b.dataset.v==v));api&&api.view(v)};
const tb=$('tour'),endTour=()=>{if(tour){clearInterval(tour);tour=0;tb.textContent='ഊണിന്റെ യാത്ര കാണുക'}};
tb.addEventListener('click',()=>{if(tour){endTour();view('all');return}if(!api)return;let i=0;tb.textContent='യാത്ര നിർത്തുക';const nx=()=>{if(i>=SP.length){endTour();view('all');return}api.select(SP[i++].id)};nx();tour=setInterval(nx,5200)});
vb.forEach(b=>b.addEventListener('click',()=>{endTour();view(b.dataset.v)}));
document.querySelectorAll('[data-z]').forEach(b=>b.addEventListener('click',()=>api&&api.zoom(+b.dataset.z)));
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>{endTour();toModel();view(b.dataset.go)}));
document.querySelectorAll('[data-pick]').forEach(b=>b.addEventListener('click',()=>{endTour();toModel();api&&api.select(b.dataset.pick)}));
const big=on=>{model.classList.toggle('big',on);stage.classList.toggle('full',on);document.body.classList.toggle('shut',on);$('full').setAttribute('aria-pressed',on);api&&api.resize()};
$('full').addEventListener('click',()=>big(!model.classList.contains('big')));addEventListener('resize',()=>grun||trap());addEventListener('keydown',e=>{if(e.key=='Escape'&&model.classList.contains('big'))big(false)});
const tog=(b,f)=>b.addEventListener('click',()=>{const v=b.getAttribute('aria-pressed')!='true';b.setAttribute('aria-pressed',v);api&&f(v)});tog($('night'),v=>api.night(v));tog($('power'),v=>api.power(v));
// music and cover
const mus=$('mus'),snd=$('snd'),mark=()=>snd.setAttribute('aria-pressed',String(!mus.paused));mus.volume=.45;mus.addEventListener('play',mark);mus.addEventListener('pause',mark);snd.addEventListener('click',()=>mus.paused?go(mus.play()):mus.pause());document.addEventListener('visibilitychange',()=>{if(document.hidden)mus.pause()});
$('go').addEventListener('click',()=>{$('cover').classList.add('open');document.body.classList.remove('shut');go(mus.play());setTimeout(()=>api&&api.power(true),900);setTimeout(()=>$('cover').classList.add('gone'),1900)},{once:true});
// machines
const MT={cooker:['സ്റ്റീം കുക്കർ','ആവിയുടെ ചൂടിൽ ചോറും കറികളും ഒരുമിച്ച് വലിയ അളവിൽ വേവും. വിറകും പുകയും വേണ്ട, തീ നേരിട്ട് തൊടാത്തതിനാൽ കൂടുതൽ സുരക്ഷിതം.','മൂടി തുറക്കുക','മൂടി അടയ്ക്കുക'],freezer:['ഡീപ് ഫ്രീസർ','പച്ചക്കറികളും മറ്റ് സാധനങ്ങളും തട്ടുകളായി തരംതിരിച്ച് കേടുകൂടാതെ സൂക്ഷിക്കാം.','വാതിൽ തുറക്കുക','വാതിൽ അടയ്ക്കുക'],ro:['RO വാട്ടർ പ്ലാന്റ്','പല ഘട്ടങ്ങളിലുള്ള ഫിൽട്ടറുകളിലൂടെ കടന്നുപോകുമ്പോൾ വെള്ളത്തിലെ അഴുക്കും ലവണങ്ങളും നീങ്ങി ശുദ്ധജലം കിട്ടും.','വെള്ളം എടുക്കുക','ടാപ്പ് അടയ്ക്കുക']};
let M=null,mcur='cooker';try{M=window.KitchenMachine&&KitchenMachine($('mstage'),{});M&&M.power(true)}catch(e){console.error(e)}if(!M)$('mach').style.display='none';
const setOpen=v=>{$('mo').setAttribute('aria-pressed',v);$('mo').textContent=MT[mcur][v?3:2];if(M){if(v)M.front();M.open(v)}},pick=m=>{mcur=m;document.querySelectorAll('[data-m]').forEach(b=>b.classList.toggle('cur',b.dataset.m==m));$('mn').textContent=MT[m][0];$('mp').textContent=MT[m][1];M&&M.object(m);setOpen(false)};
document.querySelectorAll('[data-m]').forEach(b=>b.addEventListener('click',()=>pick(b.dataset.m)));$('mo').addEventListener('click',()=>setOpen($('mo').getAttribute('aria-pressed')!='true'));
{const m=mcur;$('mn').textContent=MT[m][0];$('mp').textContent=MT[m][1];$('mo').textContent=MT[m][2]}
// grease trap
const gt=$('gt'),x=gt.getContext('2d'),FN='"Anek Malayalam","Noto Sans Malayalam","Nirmala UI",sans-serif',PT=[[-20,122],[150,122],[190,250],[400,372],[560,372],[760,360],[905,250],[930,142],[1130,142]];let P=[],fat=0,sol=0,left=0,grun=false,gl0=0;
const along=u=>{const n=PT.length-1,i=Math.min(n-1,Math.floor(u*n)),f=u*n-i,a=PT[i],b=PT[i+1];return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]};
const trap=()=>{const W=1100,H=520;x.fillStyle='#d8c0a4';x.fillRect(0,0,W,H);x.fillStyle='#c3a684';for(let i=0;i<60;i++){x.beginPath();x.arc((i*197)%W,(i*113)%H,3+(i%4),0,7);x.fill()}x.fillStyle='#8a979e';x.fillRect(100,60,900,400);x.fillRect(0,98,110,50);x.fillRect(990,118,110,50);x.fillStyle='#fff';x.fillRect(116,76,868,368);x.fillStyle='#a9d5ea';x.fillRect(116,150,868,294);x.fillStyle='#b9dff0';x.fillRect(0,106,116,34);x.fillRect(984,126,116,34);x.fillStyle='#cfeaf6';x.fillRect(690,150,294,294);
  const f=Math.min(44,fat*.5);x.fillStyle='#f0b429';x.beginPath();x.moveTo(116,150);for(let X=116;X<=652;X+=12)x.lineTo(X,150-f*.25+Math.sin(X*.05+performance.now()/500)*2.4);x.lineTo(652,150+f);x.lineTo(116,150+f);x.fill();const s=Math.min(46,sol*.9);x.fillStyle='#7a5230';x.beginPath();x.moveTo(116,444);for(let X=116;X<=652;X+=12)x.lineTo(X,444-s*Math.exp(-((X-330)**2)/42000));x.lineTo(652,444);x.fill();
  x.fillStyle='#6d7a81';x.fillRect(652,76,22,262);x.fillRect(230,76,16,120);x.fillRect(860,230,16,214);for(const p of P){x.fillStyle=p.k==1?'#f0b429':p.k==2?'#7a5230':'#3f9fd0';x.beginPath();x.arc(p.x,p.y,p.k==1?7:p.k==2?6:5,0,7);x.fill()}
  const big=gt.clientWidth<620,q=big?31:23,T=(t,X,Y,c,z=big?44:30)=>{x.font=`700 ${z}px ${FN}`;x.textAlign='center';x.textBaseline='middle';const w=x.measureText(t).width+28;X=Math.max(w/2+8,Math.min(1092-w/2,X));x.fillStyle=c;x.beginPath();x.roundRect?x.roundRect(X-w/2,Y-q,w,q*2,q):x.rect(X-w/2,Y-q,w,q*2);x.fill();x.fillStyle='#fff';x.fillText(t,X,Y+3)};T('അടുക്കളയിലെ വെള്ളം',big?222:170,big?34:36,'#43150e');T('എണ്ണയും കൊഴുപ്പും',450,big?108:112,'#8a5a00');T('അവശിഷ്ടങ്ങൾ',400,486,'#5a3a1e');T('തെളിഞ്ഞ വെള്ളം',big?920:935,big?34:36,'#125a86')};
const gstep=n=>{const dt=Math.min(.04,gl0?(n-gl0)/1000:.016);gl0=n;if(left>0&&Math.random()<dt*46){left--;P.push({u:0,k:[0,0,1,1,2][Math.random()*5|0],o:(Math.random()-.5)*26,w:.25+Math.random()*.2,x:-20,y:120})}
  for(const p of P){if(p.f){if(p.k==1){p.y-=dt*90;p.x+=dt*22}else{p.y+=dt*80;p.x+=dt*18}if(p.k==1&&p.y<158){p.d=1;fat++}if(p.k==2&&p.y>432){p.d=1;sol++}continue}p.u+=dt*.16;const q=along(Math.min(.999,p.u));p.x=q[0];p.y=q[1]+p.o;if(p.k&&p.u>p.w)p.f=1;if(p.u>=1)p.d=1}P=P.filter(p=>!p.d);trap();if(left>0||P.length)requestAnimationFrame(gstep);else{grun=false;gl0=0}};
const pour=()=>{left=calm?0:150;fat=sol=0;P=[];if(calm){fat=60;sol=30;trap();return}if(!grun){grun=true;requestAnimationFrame(gstep)}};$('pour').addEventListener('click',pour);trap();if(document.fonts)document.fonts.load('700 30px "Anek Malayalam"','എണ്ണ').then(()=>grun||trap()).catch(()=>{});
if('IntersectionObserver' in window){const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){io.disconnect();pour()}},{threshold:.6});io.observe(gt)}
}
