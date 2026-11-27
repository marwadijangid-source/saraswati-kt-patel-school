(function(){'use strict';
var items=[].slice.call(document.querySelectorAll('.gi')),lb=document.getElementById('lb'),li=document.getElementById('li'),cap=document.getElementById('lcap'),vis=[],idx=0,last=null;
document.querySelectorAll('.chip').forEach(function(c){c.addEventListener('click',function(){var f=c.dataset.f,n=0;document.querySelectorAll('.chip').forEach(function(x){x.setAttribute('aria-pressed',x===c)});items.forEach(function(g){var s=f==='all'||g.dataset.cat===f;g.hidden=!s;if(s)n++});document.getElementById('gem').hidden=n>0})});
function show(i){vis=items.filter(function(g){return !g.hidden});idx=(i+vis.length)%vis.length;var g=vis[idx];li.src=g.dataset.full;li.width=g.dataset.w;li.height=g.dataset.h;var t=document.documentElement.lang==='gu'?g.dataset.gu:g.dataset.en;li.alt=t;cap.textContent=t}
items.forEach(function(g){g.addEventListener('click',function(){last=g;vis=items.filter(function(x){return !x.hidden});show(vis.indexOf(g));lb.showModal()})});
document.getElementById('lx').addEventListener('click',function(){lb.close()});document.getElementById('lpv').addEventListener('click',function(){show(idx-1)});document.getElementById('lnx').addEventListener('click',function(){show(idx+1)});
lb.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')show(idx-1);if(e.key==='ArrowRight')show(idx+1)});lb.addEventListener('click',function(e){if(e.target===lb)lb.close()});lb.addEventListener('close',function(){if(last)last.focus()});
})();
