/* Analytics + ads tags (same IDs as the old site). Live host only.
   Loads unless the visitor chose "רק הכרחיות" (stored as kd_ck=necessary). */
(function(){
 if(!/(^|\.)kidum\.digital$/.test(location.hostname))return;
 var GTM='GTM-WBTRNJW',GA='G-TL65631CJX',PX='566788331617599',CLARITY='',on=false; /* CLARITY: Microsoft Clarity project ID (heatmaps + recordings) */
 function choice(){try{return localStorage.getItem('kd_ck')}catch(e){return null}}
 function path(){return location.pathname+(location.hash?location.hash.replace('#','').replace(/^/,location.pathname==='/'?'':'/'):'')}
 function start(){if(on)return;on=true;
  window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
  gtag('js',new Date());gtag('config',GA,{send_page_view:false});
  dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});
  var s=document.createElement('script');s.async=1;s.src='https://www.googletagmanager.com/gtm.js?id='+GTM;document.head.appendChild(s);
  var g=document.createElement('script');g.async=1;g.src='https://www.googletagmanager.com/gtag/js?id='+GA;document.head.appendChild(g);
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init',PX);
  if(CLARITY){(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src='https://www.clarity.ms/tag/'+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,'clarity','script',CLARITY)}
  pv()}
 var last='';function pv(){if(!on)return;var p='/'+(location.hash.replace('#','')||'');if(p===last)return;last=p;
  gtag('event','page_view',{page_path:p,page_location:location.origin+p,page_title:document.title});fbq('track','PageView')}
 addEventListener('hashchange',function(){setTimeout(pv,600)});
 addEventListener('kd:lead',function(){if(!on)return;gtag('event','generate_lead');dataLayer.push({event:'generate_lead'});fbq('track','Lead')});
 addEventListener('kd:consent',function(e){if(e.detail==='all')start()});
 if(choice()!=='necessary')start();
})();
