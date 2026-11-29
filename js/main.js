(function(){'use strict';
/* Announcement: set text to show a notice on every page; '' hides it. */
var ANNOUNCEMENT='';
var d=document,h=d.documentElement;h.classList.add('js');
function apply(){var g=h.lang==='gu';d.querySelectorAll('[data-en]').forEach(function(e){e.textContent=g?e.dataset.gu:e.dataset.en});var b=d.getElementById('lang');if(b)b.textContent=g?'English':'ગુજરાતી'}
apply();var lb=d.getElementById('lang');if(lb)lb.addEventListener('click',function(){h.lang=h.lang==='gu'?'en':'gu';try{localStorage.setItem('lang',h.lang)}catch(e){}apply();d.dispatchEvent(new Event('langchange'))});
var a=d.getElementById('ann');if(a&&ANNOUNCEMENT){d.getElementById('annt').textContent=ANNOUNCEMENT;a.hidden=false}
var t=d.getElementById('top'),p=d.getElementById('prog');
addEventListener('scroll',function(){
  var sy=scrollY||pageYOffset||0;
  var maxScroll=Math.max(h.scrollHeight-innerHeight,1);
  if(t)t.hidden=sy<700;
  if(p)p.style.width=(sy/maxScroll*100)+'%';
},{passive:true});
if(t)t.addEventListener('click',function(){scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})});
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches,isMobileView=matchMedia('(max-width:900px)').matches;
if('IntersectionObserver' in window&&!rm&&!isMobileView){
  var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{rootMargin:'0px 0px -8%'});
  d.querySelectorAll('main section:not(.hero) .wrap > *, .g3 > *, .stats > *').forEach(function(el,i){el.style.setProperty('--d',(i%4)*.08+'s');el.classList.add('rv');io.observe(el)});
}else{
  d.querySelectorAll('main section:not(.hero) .wrap > *, .g3 > *, .stats > *').forEach(function(el){el.classList.add('in')});
}
var co=new IntersectionObserver(function(e){e.forEach(function(x){if(!x.isIntersecting)return;co.unobserve(x.target);var n=+x.target.dataset.count,s=performance.now();(function f(now){var k=Math.min((now-s)/1400,1);x.target.textContent=Math.round(n*(1-Math.pow(1-k,3)));if(k<1&&!rm)requestAnimationFrame(f);else x.target.textContent=n})(s)})});d.querySelectorAll('[data-count]').forEach(function(c){co.observe(c)});
if(fine&&!rm){d.querySelectorAll('.tilt').forEach(function(el){el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,yy=(e.clientY-r.top)/r.height-.5;el.style.setProperty('--ty',x*12+'deg');el.style.setProperty('--tx',-yy*12+'deg')});el.addEventListener('pointerleave',function(){el.style.setProperty('--ty','0deg');el.style.setProperty('--tx','0deg')})});
var sc=d.getElementById('scene'),st=d.getElementById('stack');if(sc&&st)sc.addEventListener('pointermove',function(e){var r=sc.getBoundingClientRect();st.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*30+'deg');st.style.setProperty('--rx',-((e.clientY-r.top)/r.height-.5)*22+'deg')})}
})();
