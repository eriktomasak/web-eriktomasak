/* Zavádzač (2. 1. 2027). Celý kód webu je v app.js. Tento súbor sa nemení, prehliadač si ho pamätá 7 dní.
   app.js sa pýta s pečiatkou hodiny, takže návštevník dostane novú verziu najneskôr do hodiny.
   Keď sa súbor nenačíta, skúsi sa druhá adresa jsDelivr. */
(function(){
var W=window,D=document,Z=W.ETZ||{},H=Math.floor(Date.now()/36e5),i=0,A=['cdn','fastly'],G='.jsdelivr.net/gh/eriktomasak/web-eriktomasak@main/app.js?h=';
if(W.__etZav||Z.app===0)return;W.__etZav=1;
function daj(){if(i>=A.length)return;var s=D.createElement('script');s.async=true;s.src='https://'+A[i++]+G+H;s.onerror=function(){s.remove();daj()};D.head.appendChild(s)}
daj();
})();
