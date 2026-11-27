(function(){'use strict';
var b=document.getElementById('burger'),m=document.getElementById('menu');if(!b||!m)return;
function set(o){m.classList.toggle('open',o);b.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''}
b.addEventListener('click',function(){set(!m.classList.contains('open'))});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){set(false);document.querySelectorAll('.dd.open').forEach(function(d){d.classList.remove('open');d.firstChild.setAttribute('aria-expanded','false')})}});
m.querySelectorAll('.dd > button').forEach(function(x){x.addEventListener('click',function(){var d=x.parentNode,o=!d.classList.contains('open');d.classList.toggle('open',o);x.setAttribute('aria-expanded',o)})});
m.querySelectorAll('a').forEach(function(l){l.addEventListener('click',function(){set(false)})});
})();
