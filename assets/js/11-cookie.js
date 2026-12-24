/* Banner del consenso cookie (Cloudflare Zaraz). Due finalità: Statistiche (Google Analytics 4) e Marketing (pixel di Meta).
   Nessuna parte prima della scelta. La scelta la salva Zaraz, con una copia nel browser (rk_consenso); il banner si riapre, con le due caselle, dai link "Preferenze cookie" (data-ck-open) */
(function(){
  /* gli ID delle finalità sono quelli di Cloudflare: con un ID che Zaraz non conosce la scelta non si salva.
     Con il segnaposto ancora presente tools/build.py si ferma */
  var STAT='rCbT',MKT='zudj',b=document.getElementById('ckBar');if(!b)return;
  var pref=b.querySelector('.ck-p'),salva=b.querySelector('[data-c="s"]'),apri=b.querySelector('[data-ck-open]'),
      cs=b.querySelector('[name=ck-stat]'),cm=b.querySelector('[name=ck-mkt]'),t;
  function show(){clearTimeout(t);b.hidden=false;requestAnimationFrame(function(){b.classList.add('on')})}
  function hide(){b.classList.remove('on');t=setTimeout(function(){b.hidden=true},400)}
  /* chi ha scelto quando c'era solo Meta non ha la finalità Statistiche nel cookie: rivede il banner */
  function completa(s){return STAT in s&&MKT in s}
  /* Zaraz risponde false anche prima di una scelta: la scelta fatta si legge dal cookie zaraz-consent */
  function daZaraz(){var m=document.cookie.match(/(?:^|;\s*)zaraz-consent=([^;]*)/);if(!m)return {};try{return JSON.parse(decodeURIComponent(m[1]))||{}}catch(e){return {}}}
  /* copia della scelta per chi blocca Zaraz con un'estensione: senza, il banner tornerebbe a ogni pagina. Vale 365 giorni come il cookie di Zaraz */
  function copia(){try{var s=JSON.parse(localStorage.getItem('rk_consenso'));return s.t>Date.now()-31536e6?s:{}}catch(e){return {}}}
  function scelta(){var s=copia();return completa(s)?s:daZaraz()}
  function scelto(){return completa(scelta())}
  function preferenze(si){
    pref.hidden=salva.hidden=!si;apri.hidden=si;
    /* caselle vuote per chi non ha ancora scelto; chi riapre le preferenze ritrova la propria scelta */
    var s=scelto()?scelta():{};cs.checked=s[STAT]===true;cm.checked=s[MKT]===true;
  }
  /* una finalità per volta: se una non è configurata in Zaraz, il rifiuto dell'altra si salva comunque */
  function imposta(id,si){try{var o={};o[id]=si;zaraz.consent.set(o)}catch(e){console.error('Consenso non salvato:',id,e)}}
  function applica(s){
    imposta(STAT,s[STAT]);imposta(MKT,s[MKT]);
    if(s[STAT]||s[MKT])try{zaraz.consent.sendQueuedEvents()}catch(err){}
  }
  /* scelta fatta o cambiata con Zaraz bloccato o non ancora pronto: gli si passa appena risponde, vale sempre l'ultima */
  function allinea(){var s=copia(),z=daZaraz();if(completa(s)&&(z[STAT]!==s[STAT]||z[MKT]!==s[MKT]))applica(s)}
  if(window.zaraz&&zaraz.consent&&zaraz.consent.APIReady)allinea();else document.addEventListener('zarazConsentAPIReady',allinea);
  if(!scelto())setTimeout(show,900);
  b.addEventListener('click',function(e){
    var k=e.target.closest('button[data-c]');if(!k)return;
    var c=k.getAttribute('data-c'),s={t:Date.now()};
    s[STAT]=c==='s'?cs.checked:c==='1';s[MKT]=c==='s'?cm.checked:c==='1';
    try{localStorage.setItem('rk_consenso',JSON.stringify(s))}catch(err){}
    if(window.zaraz&&zaraz.consent)applica(s);
    /* Zaraz bloccato: si aggiorna il suo cookie, altrimenti la prima pagina dopo lo sblocco partirebbe con la scelta vecchia */
    else{var z={};z[STAT]=s[STAT];z[MKT]=s[MKT];document.cookie='zaraz-consent='+encodeURIComponent(JSON.stringify(z))+';domain=ricavia.com;path=/;max-age=31536000;secure;samesite=lax'}
    /* i cookie già salvati della finalità rifiutata li cancella il server (worker/index.js): sono HttpOnly */
    var no=[];if(!s[STAT])no.push('stat');if(!s[MKT])no.push('mkt');
    if(no.length)fetch('/consenso/revoca?'+no.join('&'),{method:'POST',keepalive:true}).catch(function(){});
    hide();
  });
  document.addEventListener('click',function(e){
    var a=e.target.closest('[data-ck-open]');if(!a)return;
    e.preventDefault();e.stopPropagation();preferenze(true);show();cs.focus({preventScroll:true});
  },true);
})();
