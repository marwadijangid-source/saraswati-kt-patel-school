(function(){'use strict';
var b=document.getElementById('burger'),m=document.getElementById('menu');if(!b||!m)return;
function syncSchoolMenu(openMenu){
  if(window.innerWidth>900)return;
  m.querySelectorAll('.dd').forEach(function(d){
    var btn=d.querySelector('button');
    if(openMenu){
      d.classList.remove('collapsed');
      d.classList.add('open');
      if(btn)btn.setAttribute('aria-expanded','true');
    }else{
      d.classList.remove('open');
      if(btn)btn.setAttribute('aria-expanded','false');
    }
  });
}
function set(o){
  m.classList.toggle('open',o);
  b.setAttribute('aria-expanded',String(o));
  document.body.style.overflow=o?'hidden':'';
  document.body.classList.toggle('menu-locked',o);
  syncSchoolMenu(o);
}
b.addEventListener('click',function(){set(!m.classList.contains('open'))});
document.addEventListener('keydown',function(e){
  if(e.key==='Escape'){
    set(false);
    document.querySelectorAll('.dd.open').forEach(function(d){
      d.classList.remove('open');
      var btn=d.querySelector('button');
      if(btn)btn.setAttribute('aria-expanded','false');
    });
  }
});
m.querySelectorAll('.dd > button').forEach(function(x){
  x.addEventListener('click',function(e){
    e.preventDefault();
    var d=x.parentNode,o=!d.classList.contains('open');
    d.classList.toggle('open',o);
    d.classList.toggle('collapsed',!o);
    x.setAttribute('aria-expanded',String(o));
  });
});
m.querySelectorAll('a').forEach(function(l){l.addEventListener('click',function(){set(false)})});
window.addEventListener('resize',function(){if(window.innerWidth>900)set(false)},{passive:true});
})();
