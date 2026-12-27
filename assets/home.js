// The stage: choose a project, see its 3D model, turn it with a finger.
{
  const $=(q,r=document)=>[...r.querySelectorAll(q)],stage=document.getElementById('stage'),bar=document.querySelector('meta[name=theme-color]');
  const files={},load=u=>files[u]||(files[u]=new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=no;document.head.append(s)}));
  const room='kitchen/room3d.js?v=3',none=()=>{};
  const make={
    turf:async(h,f)=>{await load(room);await load('turf/scene.js?v=1');return TurfGround(h,{clear:true,onFrame:f})},
    lab:async(h,f)=>{await load('computer-lab/lab3d.js?v=4');return Lab3D(h,{spots:[],view:[-.62,.62,12.4,3.1,.7,3.1],onSelect:none,clear:true,onFrame:f})},
    kit:async(h,f)=>{await load(room);await load('kitchen/scene.js?v=1');return KitchenRoom(h,{views:{all:[-.5,.6,14.8,4.1,.45,3.7]},clear:true,onFrame:f})}};
  const made={};
  // the picture stays until the live model has drawn its first frame, and for good where 3D is not available
  const wake=p=>{if(made[p])return;made[p]=1;const h=stage.querySelector(`.model[data-p=${p}]`);make[p](h,()=>h.classList.add('live')).then(a=>a?a.power(true):h.classList.add('nogl')).catch(()=>h.classList.add('nogl'))};
  const show=p=>{stage.dataset.p=p;$('.model,.info',stage).forEach(e=>e.hidden=e.dataset.p!=p);$('.picks button',stage).forEach(b=>b.setAttribute('aria-pressed',b.dataset.p==p));if(bar)bar.content=getComputedStyle(stage).getPropertyValue('--stage').trim();wake(p)};
  $('.picks button',stage).forEach(b=>b.addEventListener('click',()=>show(b.dataset.p)));
  const start=()=>wake(stage.dataset.p);document.readyState=='complete'?start():addEventListener('load',start);
}
