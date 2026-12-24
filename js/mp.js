/* Píxel de Meta + aviso de cookies (solo páginas del curso).
   EDITA AQUÍ: pon el identificador del píxel entre las comillas. Vacío = no se carga nada ni sale aviso. */
(function(){
var ID='1775245457275434';
window.mpTrack=function(ev){if(window.fbq&&localStorage.getItem('mp_ok')=='1')fbq('track',ev)};
if(!ID)return;
var en=document.documentElement.lang=='en';
var T=en?{t:'I use Meta cookies only to know which ads work. Nothing else.',a:'Accept',r:'Decline',m:'More info',u:'/privacidad/'}
        :{t:'Uso cookies de Meta solo para saber qué anuncios funcionan. Nada más.',a:'Aceptar',r:'Rechazar',m:'Más info',u:'/privacidad/'};
function load(){
 !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
 fbq('init',ID);fbq('track','PageView');if(window.MP_EVENT)fbq('track',window.MP_EVENT);
}
var c=null;try{c=localStorage.getItem('mp_ok')}catch(e){}
if(c=='1'){load();return}
if(c=='0')return;
function banner(){
 var d=document.createElement('div');d.id='ck';
 d.innerHTML='<p>'+T.t+' <a href="'+T.u+'">'+T.m+'</a></p><div><button id="ckr">'+T.r+'</button><button id="cka">'+T.a+'</button></div>';
 var st=document.createElement('style');
 st.textContent='#ck{position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;max-width:560px;margin:auto;background:#161a17;color:#e9ece9;padding:16px 18px;font:300 14px/1.5 Jost,system-ui,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.35);display:flex;gap:14px;align-items:center;flex-wrap:wrap}#ck p{margin:0;flex:1 1 240px}#ck a{color:#e0b66d}#ck div{display:flex;gap:8px}#ck button{font:500 12px Jost,sans-serif;letter-spacing:.16em;text-transform:uppercase;padding:10px 16px;border:1px solid #e9ece9;background:none;color:#e9ece9;cursor:pointer}#ck #cka{background:#9c6518;border-color:#9c6518;color:#fff}@media(max-width:760px){#ck{bottom:84px;padding:10px 12px;gap:8px;font-size:12.5px}#ck p{flex-basis:100%}#ck button{padding:7px 12px;font-size:11px}}';
 document.head.appendChild(st);document.body.appendChild(d);
 function close(v){try{localStorage.setItem('mp_ok',v)}catch(e){}d.remove();if(v=='1')load()}
 document.getElementById('cka').onclick=function(){close('1')};
 document.getElementById('ckr').onclick=function(){close('0')};
}
if(document.body)banner();else document.addEventListener('DOMContentLoaded',banner);
})();
