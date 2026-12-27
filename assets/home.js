(()=>{const R=JSON.parse(document.getElementById('dados').textContent),il=document.getElementById('ilha'),tl=document.getElementById('tl'),N=R.f.length;
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;let cs=[],visivel=true,pega=null;
const quantas=()=>Math.max(1,Math.min(5,Math.round(il.clientWidth/il.clientHeight/.5625)));
function cabe(c){const L=c.el.parentElement.clientWidth/cs.length-(c.i?34:tl.offsetLeft+14);c.b.style.fontSize='100px';const r=document.createRange();r.selectNodeContents(c.b);
 c.b.style.fontSize=Math.min(innerHeight*.17,100*L/r.getBoundingClientRect().width*.98)+'px'}
function mostra(c,t){let i=R.f.findIndex(f=>t<f.b-.001);if(i<0)i=N-1;c.ag.style.transform='translateX('+t/R.dur*tl.clientWidth+'px)';
 if(i!==c.at){c.at=i;const o=cs.find(o=>o!==c&&o.at===i);if(o)for(let k=0;k<N;k++){const j=(i+(N>>1)+k)%N;if(!cs.some(q=>q.at===j)){vai(o,R.f[j].a+.02);break}}const f=R.f[i];c.b.textContent=f.c;c.s.textContent=f.s;c.el.href='/'+f.slug+'/';c.el.setAttribute('aria-label',f.c+', '+f.s);cabe(c);
  [...tl.querySelectorAll('.clip')].forEach((k,n)=>k.classList.toggle('on',cs.some(c=>c.at===n)))}}
const toca=c=>{if(!calmo&&visivel&&c!==pega)c.v.play().catch(()=>{})};
function vai(c,t){c.alvo=Math.max(0,Math.min(R.dur-.05,t));mostra(c,c.alvo);if(!c.v.seeking)c.v.currentTime=c.alvo}
function monta(){const n=quantas();if(n===cs.length)return cs.forEach(cabe);
 cs.forEach(c=>{c.v.removeAttribute('src');c.v.load();c.el.remove();c.ag.remove()});cs=[];
 for(let i=0;i<n;i++){const f=R.f[Math.round(i*N/n)%N],el=document.createElement('a');el.className='col';el.draggable=false;
  el.innerHTML='<video muted loop playsinline preload="auto"></video><div><b></b><span></span></div>';
  const ag=document.createElement('i');ag.className='ag';tl.append(ag);il.insertBefore(el,tl);
  const v=el.firstChild,c={i,el,v,ag,b:el.querySelector('b'),s:el.querySelector('span'),at:-1,alvo:f.a+.02};cs.push(c);
  v.muted=true;v.poster='/img/loop/'+f.k+'.jpg';v.src='/video/reel.mp4';
  v.addEventListener('loadedmetadata',()=>{if(c.alvo!==null)v.currentTime=c.alvo;toca(c)});
  v.addEventListener('seeked',()=>{if(c.alvo!==null&&Math.abs(v.currentTime-c.alvo)>.05)v.currentTime=c.alvo;else if(c!==pega)c.alvo=null})}
 cs.forEach(c=>mostra(c,c.alvo))}
(function q(){cs.forEach(c=>{if(c.alvo===null)mostra(c,c.v.currentTime)});requestAnimationFrame(q)})();
const px=e=>{const r=tl.getBoundingClientRect();return(e.clientX-r.left)/r.width*R.dur};
const tempo=c=>c.alvo??c.v.currentTime;
function solta(){if(!pega)return;const c=pega;pega=null;if(!c.v.seeking)c.alvo=null;toca(c)}
function agarra(e){const t=px(e);if(!pega){pega=cs.reduce((a,b)=>Math.abs(tempo(b)-t)<Math.abs(tempo(a)-t)?b:a);pega.v.pause()}vai(pega,t)}
tl.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')tl.setPointerCapture(e.pointerId);agarra(e)});
tl.addEventListener('pointermove',e=>{if(pega||e.pointerType==='mouse')agarra(e)});
tl.addEventListener('pointerleave',solta);tl.addEventListener('pointercancel',solta);tl.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')solta()});
addEventListener('resize',monta);document.fonts.load('600 100px Switzer').then(()=>cs.forEach(cabe));monta();
new IntersectionObserver(([e])=>{visivel=e.isIntersecting;cs.forEach(c=>visivel?toca(c):c.v.pause())}).observe(il);
const io=new IntersectionObserver(es=>es.forEach(({target:v,isIntersecting:d})=>{if(d){if(!v.src)v.src=v.dataset.src;if(!calmo)v.play().catch(()=>{})}else v.pause()}),{rootMargin:'15%'});
document.querySelectorAll('#parede video').forEach(v=>io.observe(v));
})();
