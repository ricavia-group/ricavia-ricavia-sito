/* Banner del consenso cookie (Cloudflare Zaraz). Due finalità: Statistiche (Google Analytics 4) e Marketing (pixel di Meta).
   Nessuna parte prima della scelta. La scelta la salva Zaraz; il banner si riapre, con le due caselle, dai link "Preferenze cookie" (data-ck-open) */
(function(){
  /* gli ID delle finalità sono quelli di Cloudflare: con un ID che Zaraz non conosce la scelta non si salva.
     Con il segnaposto ancora presente tools/build.py si ferma */
  var STAT='rCbT',MKT='zudj',b=document.getElementById('ckBar');if(!b)return;
  var pref=b.querySelector('.ck-p'),salva=b.querySelector('[data-c="s"]'),apri=b.querySelector('[data-ck-open]'),
      cs=b.querySelector('[name=ck-stat]'),cm=b.querySelector('[name=ck-mkt]'),t;
  function show(){clearTimeout(t);b.hidden=false;requestAnimationFrame(function(){b.classList.add('on')})}
  function hide(){b.classList.remove('on');t=setTimeout(function(){b.hidden=true},400)}
  /* Zaraz risponde false anche prima di una scelta: la scelta fatta si legge dal cookie zaraz-consent */
  function scelta(){var m=document.cookie.match(/(?:^|;\s*)zaraz-consent=([^;]*)/);if(!m)return {};try{return JSON.parse(decodeURIComponent(m[1]))||{}}catch(e){return {}}}
  /* chi ha scelto quando c'era solo Meta non ha la finalità Statistiche nel cookie: rivede il banner */
  function scelto(){var s=scelta();return STAT in s&&MKT in s}
  function preferenze(si){
    pref.hidden=salva.hidden=!si;apri.hidden=si;
    /* caselle vuote per chi non ha ancora scelto; chi riapre le preferenze ritrova la propria scelta */
    var s=scelto()?scelta():{};cs.checked=s[STAT]===true;cm.checked=s[MKT]===true;
  }
  /* una finalità per volta: se una non è configurata in Zaraz, il rifiuto dell'altra si salva comunque */
  function imposta(id,si){try{var o={};o[id]=si;zaraz.consent.set(o)}catch(e){console.error('Consenso non salvato:',id,e)}}
  if(!scelto())setTimeout(show,900);
  b.addEventListener('click',function(e){
    var k=e.target.closest('button[data-c]');if(!k)return;
    var c=k.getAttribute('data-c'),s=c==='s'?cs.checked:c==='1',m=c==='s'?cm.checked:c==='1';
    imposta(STAT,s);imposta(MKT,m);
    if(s||m)try{zaraz.consent.sendQueuedEvents()}catch(err){}
    hide();
  });
  document.addEventListener('click',function(e){
    var a=e.target.closest('[data-ck-open]');if(!a)return;
    e.preventDefault();e.stopPropagation();preferenze(true);show();cs.focus({preventScroll:true});
  },true);
})();
