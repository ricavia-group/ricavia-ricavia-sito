/* Banner del consenso cookie: il pixel di Meta (Cloudflare Zaraz, finalità "zudj") parte solo dopo "Accetta".
   La scelta la salva Zaraz; il banner ricompare dal link "Preferenze cookie" (data-ck-open) */
(function(){
  var P='zudj',b=document.getElementById('ckBar');if(!b)return;
  function show(){b.hidden=false;requestAnimationFrame(function(){b.classList.add('on')})}
  function hide(){b.classList.remove('on');setTimeout(function(){b.hidden=true},400)}
  /* Zaraz risponde false anche prima di una scelta: la scelta fatta si riconosce dal cookie zaraz-consent */
  function scelto(){var m=document.cookie.match(/(?:^|;\s*)zaraz-consent=([^;]*)/);if(!m)return false;try{return P in JSON.parse(decodeURIComponent(m[1]))}catch(e){return false}}
  function init(){if(!scelto())setTimeout(show,900)}
  init();
  b.addEventListener('click',function(e){
    var t=e.target.closest('button[data-c]');if(!t)return;
    var o={};o[P]=t.getAttribute('data-c')==='1';
    try{zaraz.consent.set(o);if(o[P])zaraz.consent.sendQueuedEvents()}catch(err){}
    hide();
  });
  document.addEventListener('click',function(e){
    var a=e.target.closest('[data-ck-open]');if(!a)return;
    e.preventDefault();e.stopPropagation();show();
  },true);
})();
