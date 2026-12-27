{
  const els=document.querySelectorAll('.r');
  if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{rootMargin:'0px 0px -60px'});els.forEach(e=>io.observe(e))}
  else els.forEach(e=>e.classList.add('on'));
  const v=document.querySelector('.card video');
  if(v){if(matchMedia('(prefers-reduced-motion:reduce)').matches)v.pause();else{const p=v.play();if(p)p.catch(()=>{})}}
}
