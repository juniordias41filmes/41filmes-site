(function(){
  var top=document.querySelector('.top');
  function onScroll(){ if(top) top.classList.toggle('solid', window.scrollY>40 || !document.body.classList.contains('home')); }
  onScroll(); window.addEventListener('scroll', onScroll, {passive:true});
  if(!('IntersectionObserver' in window)) return;
  var els=document.querySelectorAll('.card,.sala,.sh,.next');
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
