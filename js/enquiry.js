(function(){'use strict';
var d=document;function $(i){return d.getElementById(i)}
function B(e,g){return '<span class="en">'+e+'</span><span class="gu" lang="gu">'+g+'</span>'}
var MOBRE=/^[6-9][0-9]{9}$/;
function err(f,id,e,g){var s=f.querySelector('[data-for="'+id+'"]'),i=$(id);if(s)s.innerHTML=e?B(e,g):'';if(i)i.setAttribute('aria-invalid',e?'true':'false');return !e}
function digits(i){i.addEventListener('input',function(){i.value=i.value.replace(/\D/g,'').slice(0,10)})}
['mb','cm'].forEach(function(id){if($(id))digits($(id))});
var q=new URLSearchParams(location.search).get('class'),cl=$('cl');if(q&&cl){for(var i=0;i<cl.options.length;i++){if(cl.options[i].value===q)cl.selectedIndex=i}}
function chk(f,id,min,e,g){var v=$(id).value.trim();return err(f,id,v.length<min?e:'',g)}
function mob(f,id){var v=$(id).value.trim();return err(f,id,v?(MOBRE.test(v)?'':'Enter a valid 10-digit mobile number starting with 6, 7, 8 or 9.'):'Mobile number is required.',v?'૬, ૭, ૮ કે ૯ થી શરૂ થતો સાચો ૧૦ આંકડાનો મોબાઇલ નંબર લખો.':'મોબાઇલ નંબર જરૂરી છે.')}
function sel(f,id){return err(f,id,$(id).value?'':'Please select an option.','કૃપા કરી વિકલ્પ પસંદ કરો.')}
var f=$('enq');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var ok=true,v=function(i){return $(i).value.trim()};
ok=chk(f,'sn',2,"Please enter the student's full name.",'વિદ્યાર્થીનું પૂરું નામ લખો.')&ok;ok=chk(f,'pn',2,'Please enter the parent or guardian name.','વાલીનું નામ લખો.')&ok;ok=mob(f,'mb')&ok;
ok=err(f,'em',v('em')&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('em'))?'Enter a valid email address.':'','સાચું ઇમેઇલ સરનામું લખો.')&ok;ok=sel(f,'cl')&ok;ok=sel(f,'md')&ok;ok=sel(f,'sc')&ok;
var s=$('enqs');if(!ok){s.innerHTML=B('Please correct the highlighted fields.','કૃપા કરી ચિહ્નિત ફીલ્ડ સુધારો.');var b=f.querySelector('[aria-invalid=true]');if(b)b.focus();return}
var num=v('sc'),sch=$('sc').options[$('sc').selectedIndex].text;
var msg='Respected Sir/Madam,\n\nI would like to enquire about admission at Saraswati & K.T. Patel School.\n\nStudent Name: '+v('sn')+'\nParent/Guardian Name: '+v('pn')+'\nMobile Number: '+v('mb')+'\nApplying For: '+v('cl')+'\nPreferred Medium: '+v('md')+'\nSchool: '+sch+'\n\nAdditional Message:\n'+(v('ms')||'-')+'\n\nKindly share the admission process, available seats, fee structure and other necessary details.\n\nThank you.';
var url='https://wa.me/'+num+'?text='+encodeURIComponent(msg),w=window.open(url,'_blank','noopener');
s.innerHTML=w?B('WhatsApp should now open with your message ready. Press Send there; nothing is sent until you do.','વોટ્સએપ તમારા સંદેશ સાથે ખૂલશે. ત્યાં Send દબાવો; તમે દબાવો નહીં ત્યાં સુધી કશું મોકલાતું નથી.'):B('WhatsApp could not be opened automatically. Use the options below.','વોટ્સએપ આપમેળે ખૂલી શક્યું નથી. નીચેના વિકલ્પો વાપરો.');
$('enqm').value=msg;$('enql').href=url;$('enqf').hidden=false});
if($('cpy'))$('cpy').addEventListener('click',function(){var t=$('enqm');t.select();(navigator.clipboard?navigator.clipboard.writeText(t.value):Promise.reject()).catch(function(){d.execCommand('copy')}).then(function(){$('enqs').innerHTML=B('Message copied.','સંદેશ કૉપિ થયો.')})});
var c=$('cf');
if(c)c.addEventListener('submit',function(e){e.preventDefault();var ok=true,v=function(i){return $(i).value.trim()};
ok=chk(c,'cn',2,'Please enter your name.','તમારું નામ લખો.')&ok;ok=mob(c,'cm')&ok;ok=sel(c,'cs')&ok;ok=chk(c,'cg',5,'Please write your message.','તમારો સંદેશ લખો.')&ok;
if(!ok){$('cfs').innerHTML=B('Please correct the highlighted fields.','કૃપા કરી ચિહ્નિત ફીલ્ડ સુધારો.');return}
location.href='mailto:'+v('cs')+'?subject='+encodeURIComponent('Website enquiry from '+v('cn'))+'&body='+encodeURIComponent(v('cg')+'\n\nName: '+v('cn')+'\nMobile: +91 '+v('cm'));
$('cfs').innerHTML=B('Your email app should open with the message ready. Press Send there.','તમારી ઇમેઇલ એપ સંદેશ સાથે ખૂલશે. ત્યાં Send દબાવો.')});
})();
