(function(){'use strict';
var ga=document.getElementById('ga'),gb=document.getElementById('gb');if(!ga)return;
var gs=document.getElementById('gs'),gt=document.getElementById('gt'),score=0,left=30,tm,sp,C=['#E23B3B','#F2B632','#2a6bff','#22a35a','#e8479b'];
function B(e,g){return '<span class="en">'+e+'</span><span class="gu" lang="gu">'+g+'</span>'}
ga.innerHTML='<p>'+B('Press Start and pop the kites!','શરૂ દબાવો અને પતંગ ફોડો!')+'</p>';
function kite(){var k=document.createElement('button'),c=C[Math.floor(Math.random()*C.length)];k.type='button';k.className='kt';k.setAttribute('aria-label','Pop kite');k.style.left=Math.random()*(ga.clientWidth-60)+'px';k.style.animationDuration=(3+Math.random()*2.5)+'s';k.innerHTML='<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 2 36 16 20 38 4 16z" fill="'+c+'"/><path d="M20 2v36M4 16h32" stroke="#fff" stroke-width="1.5"/></svg>';k.addEventListener('click',function(){if(k.classList.contains('pop'))return;score++;gs.textContent=score;k.classList.add('pop');setTimeout(function(){k.remove()},250)});k.addEventListener('animationend',function(){k.remove()});ga.appendChild(k)}
function end(){clearInterval(tm);clearInterval(sp);ga.innerHTML='<p>'+B('Well done! Final score: '+score,'શાબાશ! અંતિમ સ્કોર: '+score)+'</p>';gb.disabled=false}
gb.addEventListener('click',function(){score=0;left=30;gs.textContent=0;gt.textContent=30;ga.innerHTML='';gb.disabled=true;sp=setInterval(kite,650);tm=setInterval(function(){left--;gt.textContent=left;if(left<=0)end()},1000)});
})();
