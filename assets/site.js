(function(){
  var top=document.querySelector('.top');
  function onScroll(){ if(top) top.classList.toggle('solid', window.scrollY>40 || !document.body.classList.contains('home')); }
  onScroll(); window.addEventListener('scroll', onScroll, {passive:true});
  if(!('IntersectionObserver' in window)) return;
  var els=document.querySelectorAll('.card,.sala,.sh,.next,.row,.diario blockquote');
  var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }); },{rootMargin:'0px 0px -8% 0px'});
  els.forEach(function(el){ el.classList.add('rv'); io.observe(el); });
})();
(function(){
  document.querySelectorAll('[data-modal]').forEach(function(b){
    var m=document.getElementById(b.getAttribute('data-modal')); if(!m) return;
    var v=m.querySelector('video');
    function close(){ m.classList.remove('on'); document.body.classList.remove('lock'); if(v) v.pause(); }
    b.addEventListener('click',function(){ if(v && !v.getAttribute('src')) v.setAttribute('src', v.getAttribute('data-src')); m.classList.add('on'); document.body.classList.add('lock'); if(v){ var p=v.play(); if(p&&p.catch) p.catch(function(){}); } });
    m.querySelector('.mx').addEventListener('click',close);
    m.addEventListener('click',function(e){ if(e.target===m) close(); });
    document.addEventListener('keydown',function(e){ if(e.key==='Escape' && m.classList.contains('on')) close(); });
  });
})();

(function(){
  function T(t){var f=Math.floor((t%1)*24);return['00',String(Math.floor(t/60)).padStart(2,'0'),String(Math.floor(t%60)).padStart(2,'0'),String(f).padStart(2,'0')].join(':');}
  var fr=document.getElementById('fr'),cur=document.getElementById('cur');
  if(fr){ var v=fr.querySelector('video'),tc=document.getElementById('tc');
    setTimeout(function(){fr.classList.add('open');},200);
    setInterval(function(){ if(tc&&v) tc.textContent=T(v.currentTime); },41);
    if(cur&&matchMedia('(hover:hover)').matches){
      fr.addEventListener('mousemove',function(e){cur.style.left=e.clientX+'px';cur.style.top=e.clientY+'px';cur.classList.add('on');});
      fr.addEventListener('mouseleave',function(){cur.classList.remove('on');});
    }
  }
  document.querySelectorAll('.row').forEach(function(r){
    var x=r.querySelector('video'),b=r.querySelector('.tc'),iv;
    r.addEventListener('mouseenter',function(){ if(x){ if(!x.getAttribute('src')) x.setAttribute('src',x.getAttribute('data-src')); var p=x.play(); if(p&&p.catch)p.catch(function(){}); }
      var t0=performance.now(); iv=setInterval(function(){ if(b) b.textContent=T(x?x.currentTime:(performance.now()-t0)/1000); },41); });
    r.addEventListener('mouseleave',function(){ if(x) x.pause(); clearInterval(iv); });
  });
})();
