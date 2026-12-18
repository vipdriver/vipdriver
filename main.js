(function(){
'use strict';
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
/* header */
var header=$('.header'),totop=$('.totop');
function onScroll(){var y=window.scrollY;header&&header.classList.toggle('scrolled',y>10);totop&&totop.classList.toggle('show',y>600)}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
totop&&totop.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});
/* mobile menu */
var burger=$('.burger'),menu=$('.menu');
if(burger){burger.addEventListener('click',function(){var o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
$$('.menu a').forEach(function(a){a.addEventListener('click',function(){menu.classList.remove('open');burger.setAttribute('aria-expanded',false)})});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){menu.classList.remove('open');burger.setAttribute('aria-expanded',false)}})}
/* reveal */
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});$$('.reveal').forEach(function(el){io.observe(el)})}else{$$('.reveal').forEach(function(el){el.classList.add('in')})}
/* counters */
function count(el){var t=+el.dataset.count,s=el.dataset.suffix||'',d=1400,st=null;
function f(ts){if(!st)st=ts;var p=Math.min((ts-st)/d,1),v=Math.floor((1-Math.pow(1-p,3))*t);el.textContent=v+s;if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
if('IntersectionObserver' in window){var co=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){count(e.target);co.unobserve(e.target)}})},{threshold:.5});$$('[data-count]').forEach(function(el){co.observe(el)})}else{$$('[data-count]').forEach(function(el){el.textContent=el.dataset.count+(el.dataset.suffix||'')})}
/* project filters */
var chips=$$('.chip');
chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});var f=c.dataset.filter;$$('.project').forEach(function(p){p.hidden=!(f==='all'||p.dataset.cat===f)})})});
/* contact form */
var form=$('#contact-form');
if(form){
var msg=$('.form-msg');
function setErr(el,t){var e=el.parentNode.querySelector('.err');if(e)e.textContent=t||'';el.setAttribute('aria-invalid',t?'true':'false')}
function validate(el){var v=el.value.trim();
if(el.required&&!v&&el.type!=='checkbox'){setErr(el,'Ce champ est obligatoire.');return false}
if(el.type==='email'&&v&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)){setErr(el,'Adresse e-mail invalide.');return false}
if(el.name==='message'&&v.length<15){setErr(el,'Merci de détailler un peu (15 caractères min.).');return false}
if(el.type==='checkbox'&&el.required&&!el.checked){setErr(el,'Veuillez accepter pour continuer.');return false}
setErr(el);return true}
$$('input,textarea,select',form).forEach(function(el){el.addEventListener('blur',function(){validate(el)})});
form.addEventListener('submit',function(e){e.preventDefault();
var ok=true;$$('input,textarea,select',form).forEach(function(el){if(el.name!=='website'&&!validate(el))ok=false});
if(!ok){var b=$('[aria-invalid=true]',form);b&&b.focus();return}
if($('[name=website]',form).value)return; /* anti-spam honeypot */
var d=new FormData(form),action=form.getAttribute('action');
var btn=$('button[type=submit]',form);btn.disabled=true;btn.textContent='Envoi…';
function done(){msg.hidden=false;msg.textContent='Merci ! Votre message a bien été envoyé. Nous vous répondons sous 24 h ouvrées.';form.reset();btn.disabled=false;btn.textContent='Envoyer le message';msg.scrollIntoView({behavior:'smooth',block:'center'})}
if(action&&action.indexOf('http')===0){fetch(action,{method:'POST',body:d,headers:{Accept:'application/json'}}).then(function(r){if(!r.ok)throw 0;done()}).catch(function(){btn.disabled=false;btn.textContent='Envoyer le message';msg.hidden=false;msg.style.background='#fdecea';msg.style.color='#a12a1c';msg.textContent='Une erreur est survenue. Écrivez-nous à contact@nexa-conseil.fr.'})}
else{/* Mode démo / mailto : remplacez l'attribut action du formulaire par votre endpoint (Formspree, Netlify Forms…) */
var body='Nom : '+d.get('name')+'\nSociété : '+d.get('company')+'\nTéléphone : '+d.get('phone')+'\n\n'+d.get('message');
window.location.href='mailto:contact@nexa-conseil.fr?subject='+encodeURIComponent('[Site] '+d.get('subject'))+'&body='+encodeURIComponent(body);setTimeout(done,600)}
})}
/* newsletter */
$$('.news').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var i=$('input',f);if(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(i.value)){f.innerHTML='<p style="color:#7fd6a6">Merci, vous êtes inscrit(e) !</p>'}else{i.setAttribute('aria-invalid','true');i.focus()}})});
/* cookie banner */
var cb=$('.cookie');
try{if(cb&&!localStorage.getItem('nexa-consent'))setTimeout(function(){cb.classList.add('show')},900)}catch(e){}
$$('[data-consent]').forEach(function(b){b.addEventListener('click',function(){try{localStorage.setItem('nexa-consent',b.dataset.consent)}catch(e){}cb.classList.remove('show')})});
var y=$('#year');if(y)y.textContent=new Date().getFullYear();
})();
