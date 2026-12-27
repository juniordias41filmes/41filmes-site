(()=>{const R=JSON.parse(document.getElementById('reel').textContent);
const $=i=>document.getElementById(i),v=$('v'),tl=$('tl'),ag=$('ag'),nb=$('nome').firstElementChild,ns=$('nome').lastElementChild,cl=[...tl.querySelectorAll('.clip')];
const pe=matchMedia('(max-aspect-ratio:4/5)').matches,o=pe?'v':'h',calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
v.poster='/img/reel/poster_'+o+'.jpg';v.src='/video/reel_'+o+'.mp4';
let at=-1,arr=false,alvo=null;
function cabe(){nb.style.fontSize='100px';const w=nb.parentElement.clientWidth,r=document.createRange();r.selectNodeContents(nb);
 const lim=pe?innerWidth*.25:Math.min(innerWidth*.15,innerHeight*.3);nb.style.fontSize=Math.min(lim,100*w/r.getBoundingClientRect().width*.99)+'px'}
function mostra(t){let i=R.f.findIndex(f=>t<f.b-.001);if(i<0)i=R.f.length-1;
 ag.style.transform='translateX('+(t/R.dur*tl.clientWidth)+'px)';
 if(i!==at){at=i;const f=R.f[i];nb.textContent=f.c;ns.textContent=f.s;$('tela').href='/'+f.slug+'/';$('tela').setAttribute('aria-label',f.c+', '+f.s);cl.forEach((c,k)=>c.classList.toggle('on',k===i));cabe()}}
function vai(t){alvo=Math.max(0,Math.min(R.dur-.05,t));mostra(alvo);if(!v.seeking){v.currentTime=alvo}}
v.addEventListener('seeked',()=>{if(alvo!==null&&Math.abs(v.currentTime-alvo)>.03)v.currentTime=alvo;else if(!arr)alvo=null});
(function q(){if(!arr&&alvo===null)mostra(v.currentTime);requestAnimationFrame(q)})();
const px=e=>{const r=tl.getBoundingClientRect();return(e.clientX-r.left)/r.width*R.dur};
const toca=()=>{if(!calmo)v.play().catch(()=>{})},solta=()=>{if(!arr)return;arr=false;if(!v.seeking)alvo=null;toca()};
tl.addEventListener('pointerdown',e=>{arr=true;v.pause();if(e.pointerType!=='mouse')tl.setPointerCapture(e.pointerId);vai(px(e))});
tl.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!arr){arr=true;v.pause()}if(arr)vai(px(e))});
tl.addEventListener('pointerleave',solta);tl.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')solta()});tl.addEventListener('pointercancel',solta);
let x0=0;tl.addEventListener('pointerdown',e=>x0=e.clientX);
tl.addEventListener('click',e=>{if(e.detail&&(pe||Math.abs(e.clientX-x0)>4))e.preventDefault()});tl.addEventListener('dragstart',e=>e.preventDefault());
cl.forEach((c,i)=>c.addEventListener('focus',()=>{if(c.matches(':focus-visible'))vai(R.f[i].a+.02)}));
addEventListener('keydown',e=>{if(scrollY>innerHeight*.5)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const n=R.f.length;vai(R.f[(at+(e.key==='ArrowRight'?1:n-1))%n].a+.02)}});
addEventListener('resize',cabe);document.fonts.ready.then(cabe);document.fonts.load('600 100px Switzer').then(cabe);
new IntersectionObserver(([e])=>{if(e.isIntersecting)toca();else v.pause()}).observe($('ilha'));
/* muro de nomes: o nome acende o filme na tela toda */
const mu=$('muro'),fu=$('fundo'),fi=fu.firstElementChild,ns2=[...mu.querySelectorAll('p a')];let cur=null;
function acende(a){if(a===cur)return;cur&&cur.classList.remove('on');cur=a;mu.classList.toggle('tem',!!a);fu.classList.toggle('on',!!a);if(a){a.classList.add('on');fi.src=a.dataset.bg}}
if(matchMedia('(hover:hover)').matches){ns2.forEach(a=>{a.addEventListener('mouseenter',()=>acende(a))});mu.addEventListener('mouseleave',()=>acende(null))}
let ly=0;addEventListener('scroll',()=>{ly=scrollY;
 if(!matchMedia('(hover:hover)').matches||innerWidth<761){const m=mu.getBoundingClientRect(),c=innerHeight*.45;if(m.top>c||m.bottom<c)return acende(null);
  const p=(c-m.top)/m.height;acende(ns2[Math.min(ns2.length-1,Math.max(0,Math.floor(p*ns2.length)))])}},{passive:true});
ns2.forEach(a=>a.addEventListener('focus',()=>{if(a.matches(':focus-visible'))acende(a)}));
const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){ns2.forEach(a=>{new Image().src=a.dataset.bg});io.disconnect()}},{rootMargin:'300px'});io.observe(mu);
})();
