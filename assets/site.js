(function(){var t=document.querySelector('.top'),l=0,h=document.body.classList.contains('hm');if(!t)return;
addEventListener('scroll',function(){var y=scrollY;t.classList.toggle('some',y>l&&y>innerHeight*.6);if(h)t.classList.toggle('fora',y>innerHeight*.9);l=y},{passive:true})})();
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
