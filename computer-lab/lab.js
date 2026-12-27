{
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,go=p=>{if(p)p.catch(()=>{})};
const SP=[
['pc','15 കമ്പ്യൂട്ടറുകൾ',1,[2.6,1.0,2.75],[-.95,.45,3.6,2.5,.9,2.9],'','പ്രായോഗിക ക്ലാസുകളിൽ രണ്ട് കുട്ടികൾക്ക് ഒരു കമ്പ്യൂട്ടർ. ലിനക്സ് അധിഷ്ഠിത ഓപ്പൺ സോഴ്സ് IT@School ആണ് ഉപയോഗിക്കുന്നത്.'],
['seat','ഫർണിച്ചർ',1,[1.0,.5,3.35],[-.25,.7,3.8,1.1,.4,3.3],'','കമ്പ്യൂട്ടർ ഡെസ്കുകളും കുട്ടികൾക്ക് സുഖമായി ഇരിക്കാവുന്ന എർഗണോമിക് ഇരിപ്പിടങ്ങളും.'],
['tv','സ്മാർട്ട് ബോർഡ്',0,[2.95,1.95,.1],[0,.1,3.1,2.95,1.6,.1],'N','ലാബിലെ എല്ലാവർക്കും കാണാവുന്ന 65-ഇഞ്ച് ഇന്ററാക്ടീവ് ഫ്ലാറ്റ് പാനൽ. സയൻസ് പരീക്ഷണങ്ങൾ കാണിക്കാനും കമ്പ്യൂട്ടർ പഠനത്തിനും ഒരുപോലെ ഉപയോഗിക്കാം.',['സ്ലൈഡ് മാറ്റുക','slide']],
['net','പ്രിന്റർ, നെറ്റ്‌വർക്ക്',1,[3.24,1.05,5.1],[-.35,.55,2.7,3.2,.75,5.0],'','ഹൈ-സ്പീഡ് ഇന്റർനെറ്റ്, ലാൻ നെറ്റ്‌വർക്കിംഗ്, എല്ലാ കമ്പ്യൂട്ടറുകൾക്കും പൊതുവായ പ്രിന്റർ.'],
['ups','5 kVA UPS',0,[5.55,.9,5.58],[-1.1,.42,2.9,5.45,.55,5.3],'','വൈദ്യുതി പോയാലും ക്ലാസ് മുടങ്ങാതിരിക്കാൻ ബാറ്ററി ബാക്കപ്പുള്ള UPS.'],
['bench','വർക്ക് ടേബിളും സിങ്കും',2,[5.6,.98,1.42],[-1.2,.5,3,5.4,.9,1.6],'','പരീക്ഷണങ്ങൾക്കായി കെമിക്കൽ റെസിസ്റ്റന്റ് ടോപ്പുള്ള ടേബിൾ. ടോയ്ലറ്റിനോട് ചേർന്ന ഭിത്തിയായതിനാൽ പ്ലംബിംഗ് എളുപ്പം. ചോർച്ച തടയാൻ ഭിത്തിയിൽ വാട്ടർപ്രൂഫിംഗ് നൽകും.'],
['kit','സയൻസ് കിറ്റുകൾ',2,[5.6,1.12,2.85],[-1.25,.4,2.2,5.5,1.0,2.85],'','ഫ്ലാസ്കുകൾ, ടെസ്റ്റ് ട്യൂബുകൾ തുടങ്ങിയ ഗ്ലാസ് വെയറുകളും പരീക്ഷണ കിറ്റുകളും.'],
['micro','ഡിജിറ്റൽ മൈക്രോസ്കോപ്പ്',2,[5.6,1.42,4.03],[-1.2,.35,2,5.5,1.1,4.0],'','കണ്ണുകൊണ്ട് കാണാനാകാത്ത സൂക്ഷ്മലോകം കുട്ടികൾക്ക് നേരിട്ട് കാണാം.',['മൈക്രോസ്കോപ്പിലൂടെ നോക്കുക','scope']],
['vr','VR ഹെഡ്സെറ്റ്',2,[5.6,1.08,4.67],[-1.15,.4,1.9,5.5,1.0,4.6],'','സയൻസ് പഠനത്തിന് വെർച്വൽ റിയാലിറ്റി ഹെഡ്സെറ്റ്.'],
['cab','സ്റ്റോറേജ് കബോർഡുകൾ',2,[5.75,2.0,2.05],[-1.45,.12,3.1,5.6,1.65,2.1],'E','സയൻസ് ഉപകരണങ്ങൾ സുരക്ഷിതമായി സൂക്ഷിക്കാനുള്ള ഭിത്തി കബോർഡുകൾ.'],
['exh','എക്സ്ഹോസ്റ്റ് ഫാൻ',2,[5.93,2.2,4.35],[-1.35,.1,2.7,5.7,1.9,4.2],'E','പരീക്ഷണങ്ങൾക്കിടെ ഉണ്ടാകുന്ന പുക പുറന്തള്ളാൻ.'],
['ac','എയർ കണ്ടീഷണർ',0,[1.1,2.45,.2],[.15,.12,3,1.25,2.05,.1],'N','2 ടൺ എയർ കണ്ടീഷനിംഗ്. എൽഇഡി ലൈറ്റിംഗും ആന്റി-സ്റ്റാറ്റിക് ഫ്ലോറിംഗും മുറിയിലുണ്ട്.'],
['aid','ഫസ്റ്റ് എയ്ഡ് കിറ്റ്',0,[5.9,1.5,5.42],[-1.2,.18,2.5,5.7,1.35,5.3],'E','പരീക്ഷണങ്ങൾക്കിടെ ഉണ്ടാകാൻ സാധ്യതയുള്ള അപകടങ്ങൾക്കായി മികച്ച മെഡിക്കൽ കിറ്റ്.'],
['fire','ഫയർ എക്സ്റ്റിംഗുഷർ',0,[5.88,1.12,5.78],[-1.15,.2,2.4,5.6,1.05,5.5],'E','ലാബിൽ നിർബന്ധമായും സ്ഥാപിക്കുന്ന അഗ്നിശമന ഉപകരണം.']
].map(([id,name,zone,at,view,wall,text,act],i)=>({id,name,zone,at,view,wall,text,act,n:i+1}));
const model=$('model'),stage=$('stage'),info=$('info'),chips=$('chips'),dots=$('dots'),vb=[...document.querySelectorAll('.views [data-v]')],ZN=['പൊതുസൗകര്യം','IT സോൺ','സയൻസ് സോൺ'];let api=null,tour=0;
const make=(p,s,t)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.addEventListener('click',()=>{endTour();api&&api.select(s.id)});p.append(b);return b};
for(const s of SP){s.el=make(dots,s,s.n);s.el.setAttribute('aria-label',s.name);s.el.tabIndex=-1;s.chip=make(chips,s,`${s.n}. ${s.name}`)}
const toModel=()=>{if(!model.classList.contains('big'))model.scrollIntoView({block:'start',behavior:calm?'auto':'smooth'})};
const show=s=>{for(const q of SP)q.chip.classList.toggle('cur',q===s);info.textContent='';if(!s)return;vb.forEach(b=>b.classList.remove('cur'));
  const add=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;e.textContent=x;info.append(e);return e};add('small','',ZN[s.zone]);add('h3','',s.name);add('p','',s.text);
  if(s.act)add('button','btn',s.act[0]).addEventListener('click',()=>{if(s.act[1]=='slide')api.slide();else{big(false);endTour();$('scope').scrollIntoView({behavior:calm?'auto':'smooth'})}});
  const c=add('button','x','×');c.setAttribute('aria-label','അടയ്ക്കുക');c.addEventListener('click',()=>{endTour();view('all')});
  if(innerWidth<821&&!model.classList.contains('big'))requestAnimationFrame(()=>{const r=stage.getBoundingClientRect();if(r.top<56||info.getBoundingClientRect().bottom>innerHeight)scrollTo({top:scrollY+r.top-64,behavior:calm?'auto':'smooth'})});
  const k=s.chip;chips.scrollTo({left:k.offsetLeft-chips.clientWidth/2+k.offsetWidth/2,behavior:calm?'auto':'smooth'})};
try{api=window.Lab3D&&Lab3D(stage,{spots:SP,onSelect:show})}catch(e){console.error(e)}
if(!api)stage.classList.add('nogl');
const view=v=>{vb.forEach(b=>b.classList.toggle('cur',b.dataset.v==v));api&&api.view(v)};
const tb=$('tour'),endTour=()=>{if(tour){clearInterval(tour);tour=0;tb.textContent='ടൂർ തുടങ്ങുക'}};
tb.addEventListener('click',()=>{if(tour){endTour();view('all');return}if(!api)return;let i=0;tb.textContent='ടൂർ നിർത്തുക';const nx=()=>{if(i>=SP.length){endTour();view('all');return}api.select(SP[i++].id)};nx();tour=setInterval(nx,5200)});
vb.forEach(b=>b.addEventListener('click',()=>{endTour();view(b.dataset.v)}));
document.querySelectorAll('[data-z]').forEach(b=>b.addEventListener('click',()=>api&&api.zoom(+b.dataset.z)));
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>{endTour();toModel();view(b.dataset.go)}));
document.querySelectorAll('[data-pick]').forEach(b=>b.addEventListener('click',()=>{endTour();toModel();api&&api.select(b.dataset.pick)}));
const big=on=>{model.classList.toggle('big',on);stage.classList.toggle('full',on);document.body.classList.toggle('shut',on);$('full').setAttribute('aria-pressed',on);api&&api.resize()};
$('full').addEventListener('click',()=>big(!model.classList.contains('big')));addEventListener('keydown',e=>{if(e.key=='Escape'&&model.classList.contains('big'))big(false)});
const tog=(b,f)=>b.addEventListener('click',()=>{const v=b.getAttribute('aria-pressed')!='true';b.setAttribute('aria-pressed',v);api&&f(v)});tog($('night'),v=>api.night(v));tog($('power'),v=>api.power(v));
setInterval(()=>{if(api&&!document.hidden&&!calm)api.slide()},7000);
// music and cover
const mus=$('mus'),snd=$('snd'),mark=()=>snd.setAttribute('aria-pressed',String(!mus.paused));mus.volume=.45;mus.addEventListener('play',mark);mus.addEventListener('pause',mark);snd.addEventListener('click',()=>mus.paused?go(mus.play()):mus.pause());document.addEventListener('visibilitychange',()=>{if(document.hidden)mus.pause()});
$('go').addEventListener('click',()=>{$('cover').classList.add('open');document.body.classList.remove('shut');go(mus.play());setTimeout(()=>api&&api.power(true),900);setTimeout(()=>$('cover').classList.add('gone'),1900)},{once:true});
// microscope: onion skin cells
const cc=$('cells'),x=cc.getContext('2d'),mg=$('mag'),rnd=(a,b)=>{const v=Math.sin(a*127.1+b*311.7)*43758.5453;return v-Math.floor(v)};
const cells=()=>{const z=+mg.value/100,W=720;$('magv').textContent=mg.value+'×';x.setTransform(1,0,0,1,0,0);x.fillStyle='#e9f3cf';x.fillRect(0,0,W,W);x.translate(W/2,W/2);x.rotate(-.22);x.scale(z,z);const w=150,h=46,R=W/z*.75,P=(c,r)=>[c*w+(r&1)*w/2+(rnd(c,r)-.5)*34,r*h+(rnd(r,c+9)-.5)*12];
  for(let r=-Math.ceil(R/h)-1;r<=R/h+1;r++)for(let c=-Math.ceil(R/w)-1;c<=R/w+1;c++){const a=P(c,r),b=P(c+1,r),d=P(c+1,r+1),e=P(c,r+1),o=r&1?0:0;x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.lineTo(d[0]-(r&1?w/2:-w/2)*0,d[1]);x.lineTo(e[0],e[1]);x.closePath();
    const mx=(a[0]+b[0]+d[0]+e[0])/4,my=(a[1]+b[1]+d[1]+e[1])/4,g=x.createLinearGradient(0,my-24,0,my+24);g.addColorStop(0,'#cfe39a');g.addColorStop(.5,`hsl(${72+rnd(c,r)*16} 62% ${80+rnd(r,c)*7}%)`);g.addColorStop(1,'#c5dc8c');x.fillStyle=g;x.fill();x.strokeStyle='#5f8a35';x.lineWidth=3.4;x.stroke();x.strokeStyle='#eaf5c8';x.lineWidth=1;x.stroke();
    const nx=mx+(rnd(c+3,r)-.5)*70,ny=my+(rnd(c,r+5)-.5)*14;x.fillStyle='#8a5b9bcc';x.beginPath();x.ellipse(nx,ny,7.5,5.6,.3,0,7);x.fill();x.fillStyle='#4e2a63';x.beginPath();x.arc(nx+1.5,ny-.6,1.9,0,7);x.fill();if(z>1.6){x.fillStyle='#7d9c4a88';for(let k=0;k<12;k++){x.beginPath();x.arc(mx+(rnd(c+k,r)-.5)*120,my+(rnd(r+k,c)-.5)*30,1.1,0,7);x.fill()}}}
  x.setTransform(1,0,0,1,0,0);const v=x.createRadialGradient(W/2,W/2,W*.3,W/2,W/2,W*.5);v.addColorStop(0,'#0000');v.addColorStop(1,'#0a1f1099');x.fillStyle=v;x.fillRect(0,0,W,W)};
mg.addEventListener('input',cells);cells();
}
