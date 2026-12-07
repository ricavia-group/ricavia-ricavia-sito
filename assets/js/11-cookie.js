/* Banner del consenso cookie: il pixel di Meta (Cloudflare Zaraz, finalità "zudj") parte solo dopo "Accetta".
   La scelta la salva Zaraz; il banner ricompare dal link "Preferenze cookie" (data-ck-open) */
(function(){
  var P='zudj',b=document.getElementById('ckBar');if(!b)return;
  function show(){b.hidden=false;requestAnimationFrame(function(){b.classList.add('on')})}
  function hide(){b.classList.remove('on');setTimeout(function(){b.hidden=true},400)}
  function ready(){return window.zaraz&&zaraz.consent&&zaraz.consent.APIReady}
  function init(){var v;try{v=zaraz.consent.get(P)}catch(e){}if(v===undefined)setTimeout(show,900)}
  if(ready())init();else document.addEventListener('zarazConsentAPIReady',init);
  b.addEventListener('click',function(e){
    var t=e.target.closest('button[data-c]');if(!t)return;
    var o={};o[P]=t.getAttribute('data-c')==='1';
    try{zaraz.consent.set(o)}catch(err){}
    hide();
  });
  document.addEventListener('click',function(e){
    var a=e.target.closest('[data-ck-open]');if(!a)return;
    e.preventDefault();e.stopPropagation();show();
  },true);
})();
